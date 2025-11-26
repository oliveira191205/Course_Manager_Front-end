<template>
  <div>
    <main class="container">
      <h2 class="titulo-cursos">Cursos Disponíveis</h2>

      <div v-if="loading" class="loading">Carregando cursos...</div>
      <div v-else-if="erro" class="erro">{{ erro }}</div>

      <div v-else class="cards">
        <div v-for="curso in cursos" :key="curso.id" class="card" @click="irParaCurso(curso.id)">
          <h3>{{ curso.nome }}</h3>
          <p class="desc">{{ curso.descricao }}</p>
          <p class="cargaHoraria">Carga horária:{{ curso.cargaHoraria }}h</p>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import courseService from '../services/courseService'
import { useRouter } from 'vue-router'

const cursos = ref([])
const loading = ref(true)
const erro = ref(null)
const router = useRouter()

function irParaCurso(id) {
  router.push(`/curso/${id}`)
}

onMounted(async () => {
  try {
    const response = await courseService.getCourses()
    cursos.value = response.data
  } catch (err) {
    erro.value = 'Erro ao carregar cursos.'
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
@import '../assets/css/Curso.css' 
</style>

