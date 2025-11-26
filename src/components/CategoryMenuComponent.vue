<template>
  <aside class="menu-lateral"> 
    <h3 class="titulo-menu">Categorias</h3>
    <ul>
      <li
        v-for="cat in categorias"
        :key="cat"
        @click="selecionarCategoria(cat)"
        :class="{ ativo: categoriaSelecionada === cat }"
      >
        {{ cat }}
      </li>
    </ul>
  </aside>
</template>

<script setup>
import { ref, onMounted, defineEmits } from 'vue' 
import courseService from '@/services/courseService'

const emit = defineEmits(['categoriaSelecionada'])

const categorias = ref([])
const categoriaSelecionada = ref(null)

onMounted(async () => {
  try {
    const response = await courseService.getCourses()
    const cursos = response.data
    categorias.value = [...new Set(cursos.map(c => c.category))].sort()
  } catch (err) {
    console.error('Erro ao carregar categorias:', err)
  }
})

function selecionarCategoria(cat) {
  categoriaSelecionada.value = cat
  emit('categoriaSelecionada', cat) 
}
</script>

<style scoped>
@import '../assets/css/CategoryMenuComponent.css' 
</style>
