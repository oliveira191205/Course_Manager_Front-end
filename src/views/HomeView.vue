<script setup>
import { ref, onMounted } from 'vue'
import courseService from '@/services/courseService'
import { useRouter } from 'vue-router'

const cursos = ref([])
const loading = ref(true)
const erro = ref(null)
const router = useRouter()

function irParaCurso(id) {
  router.push(`/curso/${id}`)
}

function irParaCategoria(nome) {
  router.push({name: 'Categorias', params: { categoriaNome: nome }})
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

<template>
  <main class="main">
    <div class="propaganda">
      <img class="imagem_prop" src="../assets/img/propaganda.png" alt="Propaganda" />
    </div>

    <div class="section-categoria">
      <div class="card-promo" @click="irParaCategoria('Banco de Dados')">
        <img src="../assets/img/bancodedados.png" class="card-img" alt="Banco de Dados">
        <h5 class="card-title">Banco de Dados</h5>
      </div>

      <div class="card-promo" @click="irParaCategoria('Programação')">
        <img src="../assets/img/programação.png" class="card-img" alt="Programação">
        <h5 class="card-title">Programação</h5>
      </div>

      <div class="card-promo" @click="irParaCategoria('Inteligência Artificial')">
        <img src="../assets/img/ia.png" class="card-img" alt="IA">
        <h5 class="card-title">Inteligência Artificial</h5>
      </div>

      <div class="card-promo" @click="irParaCategoria('Arquitetura de Software')">
        <img src="../assets/img/arquitetura.png" class="card-img" alt="Arquitetura">
        <h5 class="card-title">Arquitetura de Software</h5>
      </div>

      <div class="card-promo" @click="irParaCategoria('Teste de Qualidade')">
        <img src="../assets/img/teste.png" class="card-img" alt="Teste de Qualidade">
        <h5 class="card-title">Teste de Qualidade</h5>
      </div>
    </div>    

    <div class="container-cursos">
      <h2 class="titulo-cursos">Cursos Disponíveis</h2>
      <div v-if="loading" class="loading">Carregando cursos...</div>
      <div v-else-if="erro" class="erro">{{ erro }}</div>
      <div v-else class="grade-cursos">
        <div
          v-for="curso in cursos.slice(0, 6)"  
          :key="curso.id"
          class="curso-card"
          @click="irParaCurso(curso.id)"
        >
          <h3>{{ curso.nome }}</h3>
          <p class="desc">{{ curso.descricao }}</p>
          <p class="cargaHoraria">Carga horária:{{ curso.cargaHoraria }}h</p>
        </div>
      </div>
    </div>

    <div class="spacefooter"></div>
  </main>
</template>

<style scoped>
@import '../assets/css/Home.css' 
</style>