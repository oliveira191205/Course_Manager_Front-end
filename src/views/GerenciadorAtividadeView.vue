<template>
  <main class="gerenciador">
    
    <h2>Gerenciador de Atividades — {{ modulo?.title || modulo?.nome || 'Carregando...' }}</h2>

    <table>
      <thead>
        <tr>
          <th>Título da Questão</th>
          <th>Enunciado</th>
          <th style="width: 100px; text-align: center;">Ações</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="atividade in atividades" :key="atividade.id">
          <td>{{ atividade.title }}</td>
          <td>{{ atividade.statement }}</td>
          <td class="acoes" style="justify-content: center;">
            <button class="btn-acao excluir" @click="excluirAtividade(atividade.id)" title="Excluir">
              <i class="fas fa-trash-alt"></i>
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <div class="rodape-botoes">
      <button class="btn-voltar" @click="voltarParaModulos">
        Voltar
      </button>

      <router-link
        :to="`/cadastro-atividade/${route.params.id}`"
        class="botao-adicionar"
      >
        + Adicionar nova atividade
      </router-link>
    </div>
  </main>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import moduleService from "@/services/moduleService";
import questionService from "@/services/questionService";

const route = useRoute();
const router = useRouter();
const modulo = ref(null);
const atividades = ref([]);

onMounted(async () => {
  const moduloId = route.params.id;
  
  try {
    const modResp = await moduleService.getModuleById(moduloId);
    modulo.value = modResp.data;

    const questionsResp = await questionService.getQuestionsByModuleId(moduloId);
    atividades.value = questionsResp.data;

  } catch (err) {
    console.error("Erro ao carregar dados:", err);
  }
});

const voltarParaModulos = () => {
  if (modulo.value && modulo.value.courseId) {
    router.push(`/gerenciar-modulos/${modulo.value.courseId}`);
  } else {
    router.push('/gerenciar-cursos');
  }
};

const excluirAtividade = async (id) => {
  if (confirm("Deseja realmente excluir esta atividade?")) {
    try {
      await questionService.deleteQuestion(id);
      atividades.value = atividades.value.filter((a) => a.id !== id);
    } catch (error) {
      console.error("Erro ao excluir:", error);
      alert("Erro ao excluir atividade.");
    }
  }
};
</script>

<style scoped>
@import '../assets/css/GerenciadorCurso.css';
</style>