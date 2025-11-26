<template>
  <div class="curso-conteudo">
    <div class="conteudo-wrapper">
      
      <aside class="menu-modulos">
        <div class="voltar-container">
          <button class="btn-voltar" @click="voltarParaDetalhes">
            Voltar ao Curso
          </button>
        </div>

        <h3>Módulos</h3>
        <ul>
          <li
            v-for="(mod, index) in modulos"
            :key="mod.id"
            :class="{
              ativo: moduloAtivo?.id === mod.id,
              bloqueado: !mod.liberado,
            }"
            @click="abrirModulo(mod, index)"
          >
            {{ mod.nome }}
            <i v-if="mod.concluido" class="fas fa-check-circle" style="float: right; color: #4caf50;"></i>
          </li>
        </ul>
      </aside>

      <main class="painel">
        <section v-if="moduloAtivo">
          <h2>{{ moduloAtivo.nome }}</h2>
          
          <p v-if="atividades.length === 0" class="aviso-vazio">
            Nenhuma atividade cadastrada neste módulo.
          </p>

          <div v-else class="lista-atividades">
            <div v-for="(atividade, idx) in atividades" :key="atividade.id" class="atividade-card" :class="getClasseFeedback(atividade.id)">
              
              <div class="cabecalho-questao">
                <h4>Questão {{ idx + 1 }}</h4>
                <p class="titulo-questao">{{ atividade.title }}</p>
                <p class="enunciado">{{ atividade.statement }}</p>
              </div>

              <div class="alternativas" v-if="atividade.alternatives && atividade.alternatives.length">
                <div 
                  v-for="alt in atividade.alternatives" 
                  :key="alt.id" 
                  class="opcao"
                  :class="{ selecionada: respostasSelecionadas[atividade.id] === alt.id }"
                >
                  <label :for="alt.id">
                    <input 
                      type="radio" 
                      :name="'questao-' + atividade.id" 
                      :id="alt.id"
                      :value="alt.id"
                      v-model="respostasSelecionadas[atividade.id]"
                      :disabled="enviouRespostas && correcao?.passed" 
                    >
                    <span class="texto-opcao">{{ alt.text }}</span>
                  </label>
                </div>
              </div>
              <p v-else style="color: #aaa; font-style: italic;">(Sem alternativas cadastradas)</p>

            </div>
          </div>

          <div class="navegacao-botoes">
            <button 
              v-if="atividades.length > 0 && (!correcao || !correcao.passed)"
              class="btn-enviar" 
              @click="enviarRespostas"
            >
              Enviar Respostas
            </button>

            <button
              v-else
              class="btn-proximo"
              @click="liberarProximoModulo"
            >
              {{ textoBotao }}
            </button>
          </div>
        </section>

        <section v-else class="selecione-modulo">
          <h2>Selecione um módulo à esquerda para começar</h2>
        </section>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import courseService from "@/services/courseService";
import questionService from "@/services/questionService";
import authService from "@/services/authService";
import studentCourseService from "@/services/studentCourseService";
import moduleService from "@/services/moduleService"; // Para submitAnswers

const route = useRoute();
const router = useRouter();
const cursoId = ref(route.params.id);

const curso = ref({});
const modulos = ref([]);
const moduloAtivo = ref(null);
const atividades = ref([]);
const indiceAtual = ref(0);
const respostasSelecionadas = ref({});
const correcao = ref(null);
const enviouRespostas = ref(false);

const voltarParaDetalhes = () => {
  router.push(`/curso/${cursoId.value}`);
};

const carregarCurso = async () => {
  try {
    const { data } = await courseService.getCourseById(cursoId.value);
    curso.value = data;
  } catch (err) {
    console.error("Erro ao carregar curso:", err);
  }
};

const carregarModulos = async () => {
  try {
    const { data } = await courseService.getCourseModules(cursoId.value);
    const listaModulos = data;

    let progressoAtual = 0;
    const user = authService.getUser();
    if (user && user.id) {
      try {
        const progressoResponse = await studentCourseService.getProgress(user.id, cursoId.value);
        progressoAtual = progressoResponse.data.progressPercent ?? progressoResponse.data ?? 0;
      } catch (e) { console.warn("Novo aluno, sem progresso."); }
    }

    const totalModulos = listaModulos.length;
    const modulosConcluidosCount = Math.round((progressoAtual / 100) * totalModulos);

    modulos.value = listaModulos.map((m, i) => {
      const estaConcluido = i < modulosConcluidosCount;
      const estaLiberado = estaConcluido || i === modulosConcluidosCount || i === 0;
      return { ...m, concluido: estaConcluido, liberado: estaLiberado };
    });

    let indiceParaAbrir = modulosConcluidosCount;
    if (indiceParaAbrir >= totalModulos) indiceParaAbrir = totalModulos - 1;
    
    if (modulos.value.length > 0) {
      abrirModulo(modulos.value[indiceParaAbrir], indiceParaAbrir);
    }
  } catch (err) {
    console.error("Erro ao carregar módulos:", err);
  }
};

const abrirModulo = async (mod, index) => {
  if (!mod.liberado) return;

  moduloAtivo.value = mod;
  indiceAtual.value = index;
  
  atividades.value = [];
  respostasSelecionadas.value = {};
  correcao.value = null;
  enviouRespostas.value = false;

  try {
    const response = await questionService.getQuestionsByModuleId(mod.id);
    atividades.value = response.data;
  } catch (err) {
    console.error("Erro ao carregar atividades:", err);
  }
};

const textoBotao = computed(() => {
  if (modulos.value.length === 0) return "Próximo";
  if (indiceAtual.value === modulos.value.length - 1) return "Concluir Curso";
  return "Próximo Módulo »";
});

const enviarRespostas = async () => {
  if (Object.keys(respostasSelecionadas.value).length < atividades.value.length) {
    alert("Responda todas as questões antes de enviar.");
    return;
  }

  const user = authService.getUser();
  if (!user || !user.id) return;

  const answersPayload = Object.keys(respostasSelecionadas.value).map(qId => ({
    QuestionId: qId,
    SelectedAlternativeId: respostasSelecionadas.value[qId]
  }));

  try {
    const { data } = await moduleService.submitAnswers(moduloAtivo.value.id, user.id, answersPayload);
    correcao.value = data;
    enviouRespostas.value = true;

    if (data.passed) {
      alert(`Parabéns! Nota: ${data.score.toFixed(0)}%. Próximo módulo liberado.`);
      salvarProgressoNoBackend(); // Salva automaticamente ao passar
    } else {
      alert(`Nota: ${data.score.toFixed(0)}%. Você precisa de 70% para avançar.`);
    }
  } catch (err) {
    console.error("Erro ao corrigir:", err);
    alert("Erro ao enviar respostas.");
  }
};

const salvarProgressoNoBackend = async () => {
  const user = authService.getUser();
  if (!user || !user.id) return;

  if (modulos.value[indiceAtual.value]) {
    modulos.value[indiceAtual.value].concluido = true;
  }

  const totalModulos = modulos.value.length;
  const modulosConcluidos = indiceAtual.value + 1;
  const porcentagem = Math.round((modulosConcluidos / totalModulos) * 100);

  try {
    await studentCourseService.updateProgress(user.id, cursoId.value, porcentagem);
    console.log(`Progresso salvo: ${porcentagem}%`);
  } catch (err) {
    console.error("Erro ao salvar progresso:", err);
  }
};

const liberarProximoModulo = () => {
  if (atividades.value.length === 0) {
      salvarProgressoNoBackend();
  }

  const proximoIndex = indiceAtual.value + 1;
  if (proximoIndex < modulos.value.length) {
    modulos.value[proximoIndex].liberado = true;
    abrirModulo(modulos.value[proximoIndex], proximoIndex);
  } else {
    alert("Parabéns! Você concluiu o curso.");
    voltarParaDetalhes();
  }
};

const getClasseFeedback = (questaoId) => {
  if (!correcao.value) return '';
  const feedback = correcao.value.feedback.find(f => f.questionId === questaoId);
  if (!feedback) return '';
  return feedback.isCorrect ? 'card-correto' : 'card-errado';
};

onMounted(() => {
  carregarCurso();
  carregarModulos();
});

watch(() => route.params.id, (novoId) => {
  cursoId.value = novoId;
  carregarCurso();
  carregarModulos();
});
</script>

<style scoped>
@import '../assets/css/CursoConteudo.css';
</style>