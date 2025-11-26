<template>
  <div class="cadastro-modulo">
    <div class="form-container">
      <div class="header">
        <h2>Cadastro de módulo</h2>
      </div>

      <div class="form-content">
        <label for="titulo">Título</label>
        <input
          v-model="titulo"
          type="text"
          id="titulo"
          placeholder="Digite o nome do módulo"
        />

        <div class="botoes">
          <button class="cancelar" @click="voltar">Cancelar</button>
          <button class="salvar" @click="salvarModulo">Salvar</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import moduleService from '@/services/moduleService'

const router = useRouter()
const route = useRoute()

const titulo = ref('')

const cursoId = route.params.cursoId 

const salvarModulo = async () => {
  if (!titulo.value.trim()) {
    alert('Por favor, insira o título do módulo.')
    return
  }

  if (!cursoId) {
    alert('Erro: ID do curso não encontrado.')
    return
  }

  try {
    const moduleData = {
      Name: titulo.value,
      CourseId: cursoId
    }

    await moduleService.createModule(moduleData);

    alert('Módulo cadastrado com sucesso!')
    
    router.push(`/gerenciar-modulos/${cursoId}`)
    
  } catch (error) {
    console.error(error)
    const msg = error.response?.data?.message || 'Erro ao salvar o módulo.'
    alert(msg)
  }
}

const voltar = () => {
  router.back()
}
</script>

<style scoped>
 @import "../assets/css/CadastroModulo.css";
</style>


