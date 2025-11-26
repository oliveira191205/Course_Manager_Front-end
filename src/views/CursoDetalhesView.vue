<template>
  <main class="curso-detalhes" v-if="curso">
    <h1>{{ curso.nome }}</h1>

    <div class="detalhes-container">
      <section class="resumo">
        <h2>Resumo</h2>
        <p>{{ curso.descricao }}</p>

        <div class="info">
          <p><strong>Duração:</strong> {{ curso.cargaHoraria }}h</p>
          <p><strong>Categoria:</strong> {{ curso.category || curso.categoria }}</p>
        </div>

        <div class="botoes-acao">
          
          <button
            class="matricular"
            :class="{ concluido: progresso >= 100, andamento: cursoIniciado && progresso < 100 }"
            @click="iniciarCurso"
            :disabled="progresso >= 100" 
          >
            {{ textoBotao }}
          </button>

          <button
            v-if="progresso >= 100"
            class="btn-certificado"
            @click="baixarCertificado"
          >
            Certificado
          </button>
        
        </div>
      </section>

      <section class="conteudo">
        <h2>Conteúdo</h2>
        <ul v-if="curso.modulos && curso.modulos.length">
          <li v-for="(modulo, i) in curso.modulos" :key="i">
            <strong>Módulo {{ i + 1 }}</strong> — {{ modulo.nome || modulo.title }}
          </li>
        </ul>
        <p v-else>Nenhum módulo disponível.</p>
      </section>
    </div>

    <div class="progresso-container" v-if="cursoIniciado">
      <p>Seu progresso: {{ progresso }}%</p>
      <div class="barra-fundo">
        <div class="barra-preenchida" :style="{ width: progresso + '%' }"></div>
      </div>
    </div>
  </main>

  <div v-else-if="loading" class="carregando-container">
    <p>Carregando detalhes do curso...</p>
  </div>

  <div v-else-if="erro" class="erro-container">
    <p>{{ erro }}</p>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import courseService from '@/services/courseService'
import authService from '@/services/authService'
import studentCourseService from '@/services/studentCourseService'
import certificateService from '@/services/certificateService' 

const route = useRoute()
const router = useRouter()

const curso = ref(null)
const loading = ref(true)
const erro = ref(null)
const cursoIniciado = ref(false)
const progresso = ref(0)

onMounted(async () => {
  try {
    const id = route.params.id
    
    const response = await courseService.getCourseById(id)
    curso.value = response.data

    const modulosResponse = await courseService.getCourseModules(id)
    curso.value.modulos = modulosResponse.data

    const user = authService.getUser()
    if (user && user.id) {
      try {
        const progressoResponse = await studentCourseService.getProgress(user.id, id)
        
        const valorProgresso = Math.round(progressoResponse.data.progressPercent ?? progressoResponse.data ?? 0);
        
        progresso.value = valorProgresso;
        
        if (progresso.value > 0) {
          cursoIniciado.value = true;
        }
      } catch (progressError) {
        progresso.value = 0;
      }
    }
  } catch (err) {
    console.error(err)
    erro.value = 'Erro ao carregar o curso.'
  } finally {
    loading.value = false
  }
})

const textoBotao = computed(() => {
  if (progresso.value >= 100) return 'Concluído'
  if (cursoIniciado.value) return 'Continuar Curso'
  return 'Iniciar Curso'
})

const iniciarCurso = () => {
  const user = authService.getUser()
  if (!user) {
    alert('Você precisa estar logado para iniciar o curso.')
    router.push('/login')
    return
  }
  router.push(`/curso/${curso.value.id}/conteudo`)
}

const baixarCertificado = async () => {
  const user = authService.getUser();
  if (!user || !user.id) return;

  try {
    const response = await certificateService.downloadCertificate(user.id, curso.value.id);
    
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Certificado_${curso.value.nome}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    
  } catch (error) {
    console.error("Erro ao baixar certificado:", error);
    alert("Erro ao gerar certificado. Tente novamente.");
  }
};
</script>

<style scoped>
@import '../assets/css/CursoDetalhes.css';
</style>