<template>
  <div class="pagina-categorias">
    <CategoryMenu @categoriaSelecionada="filtrarPorCategoria" />

    <main class="conteudo">
      <h2 class="titulo">Cursos</h2>

      <div v-if="loading" class="loading">Carregando cursos...</div>
      <div v-else-if="erro" class="erro">{{ erro }}</div>

      <div v-else class="grade-cursos">
        <div
          v-for="curso in cursosFiltrados"
          :key="curso.id"
          class="curso-card"
          @click="irParaCurso(curso.id)"
        >
          <h3>{{ curso.nome }}</h3>
          <p class="desc">{{ curso.descricao }}</p>
          <p class="cargaHoraria">Carga horária:{{ curso.cargaHoraria }}h</p>
          <p class="categoria">Categoria: {{ curso.category }}</p>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import CategoryMenu from '../components/CategoryMenuComponent.vue'
import courseService from '@/services/courseService'
import { useRouter, useRoute } from 'vue-router'

const cursos = ref([])
const categoriaSelecionada = ref(null)
const loading = ref(true)
const erro = ref(null)
const router = useRouter()
const route = useRoute()


function irParaCurso(id) {
  router.push(`/curso/${id}`)
}

onMounted(async () => {
  try {
    const response = await courseService.getCourses()
    cursos.value = response.data  

    if (route.params.categoriaNome) {
      const catNome = decodeURIComponent(route.params.categoriaNome);
      
      categoriaSelecionada.value = catNome;
    }

  } catch (err) {
    erro.value = 'Erro ao carregar cursos.'
  } finally {
    loading.value = false
  }
})

function filtrarPorCategoria(cat) {
  categoriaSelecionada.value = cat
}

const cursosFiltrados = computed(() => {
  if (!categoriaSelecionada.value) return cursos.value
  return cursos.value.filter(c => c.category === categoriaSelecionada.value)
})
</script>

<style scoped>
@import '../assets/css/Category.css' 
</style>

