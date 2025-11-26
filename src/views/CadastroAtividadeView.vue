<template>
  <div class="cadastro-atividade">
    <div class="form-container">
      <div class="header">
        <h2>Cadastro de Questão (Atividade)</h2>
      </div>

      <div class="form-content">
        <div class="coluna-esquerda">
          <label for="titulo">Título da Atividade</label>
          <input v-model="titulo" id="titulo" type="text" placeholder="Ex: Atividade 1" />

          <label for="descricao">Descrição</label>
          <textarea v-model="descricao" id="descricao" rows="3" placeholder="Descrição da atividade"></textarea>

          <h3>Questão</h3>

          <label for="tituloQuestao">Título da Questão</label>
          <input v-model="tituloQuestao" id="tituloQuestao" type="text" placeholder="Ex: O que é C#?" />

          <label for="enunciado">Enunciado</label>
          <input v-model="enunciado" id="enunciado" type="text" placeholder="Digite o enunciado completo" />
        </div>

        <div class="coluna-direita">
          <h3>Alternativas</h3>
          <div v-for="(alt, index) in alternativas" :key="index">
            <label>Alternativa {{ index + 1 }}</label>
            <input v-model="alternativas[index]" type="text" :placeholder="'Digite a alternativa ' + (index + 1)" />
          </div>

          <label for="respostaCorreta" style="margin-top: 20px;">Resposta Correta</label>
          <select v-model="respostaCorreta" id="respostaCorreta">
            <option :value="null" disabled>Selecione a correta</option>
            <option v-for="(alt, index) in alternativas" :key="index" :value="index">
              Alternativa {{ index + 1 }}
            </option>
          </select>
        </div>
      </div>

      <div class="botoes">
        <button class="cancelar" @click="voltar">Cancelar</button>
        <button class="salvar" @click="salvarAtividade">Salvar</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import questionService from '@/services/questionService'

const router = useRouter()
const route = useRoute()

const titulo = ref('')
const descricao = ref('')

const tituloQuestao = ref('')
const enunciado = ref('')
const alternativas = ref(['', '', '', '']) 
const respostaCorreta = ref(null) 

const moduloId = route.params.id || route.params.moduloId; 

const selecionarArquivo = (event) => {
  arquivo.value = event.target.files[0]
}

const salvarAtividade = async () => {
  if (!tituloQuestao.value || !enunciado.value || respostaCorreta.value === null) {
    alert('Preencha o Título da Questão, o Enunciado e selecione a Resposta Correta.')
    return
  }
  
  if (alternativas.value.some(a => a.trim() === '')) {
     alert('Preencha todas as 4 alternativas.')
     return
  }

  try {
    const questionData = {
      Title: tituloQuestao.value,  
      Statement: enunciado.value,    
      ModuleId: moduloId,            
      Alternatives: alternativas.value, 
      CorrectAnswerIndex: parseInt(respostaCorreta.value)
    }

    console.log('Enviando:', questionData); 

    await questionService.addQuestion(questionData)

    alert('Questão salva com sucesso!')
    router.push(`/gerenciar-atividades/${moduloId}`)
    
  } catch (error) {
    console.error(error)
    const msg = error.response?.data?.message || 'Erro ao salvar atividade.'
    alert(msg)
  }
}

const voltar = () => router.back()
</script>

<style scoped>
@import '../assets/css/CadastroAtividade.css';
</style>