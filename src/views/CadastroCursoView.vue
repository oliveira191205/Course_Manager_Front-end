<template>
  <main class="cadastro-container">
    <h2>Cadastro de cursos</h2>

    <form class="form-cadastro" @submit.prevent="salvarCurso">
      <div class="lado-esquerdo">
        <label>
          <span>Título</span>
          <input v-model="curso.titulo" type="text" placeholder="Digite o título" required />
        </label>

        <label>
          <span>Carga Horária</span>
          <input v-model="curso.cargaHoraria" type="number" placeholder="Ex: 20" min="1" required />
        </label>

        <label>
          <span>Categoria</span>
          <select v-model="curso.category" required>
            <option value="" disabled>Selecione</option>
            <option v-for="cat in categories" :key="cat" :value="cat">
              {{ cat }}
            </option>
          </select>
        </label>
      </div>

      <div class="lado-direito">

        <label>
          <span>Descrição</span>
          <textarea
            v-model="curso.descricao"
            rows="5"
            placeholder="Descreva o curso..."
          ></textarea>
        </label>
      </div>

      <div class="botoes">
        <button type="button" class="cancelar" @click="voltar">Cancelar</button>
        <button type="submit" class="salvar">Salvar</button>
      </div>
    </form>
  </main>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import courseService from "@/services/courseService";

const router = useRouter();
const curso = ref({
  titulo: "",
  cargaHoraria: "",
  category: "", 
  descricao: "",
});
const arquivo = ref(null);
const categories = ["Banco de Dados", "Programação", "Inteligência Artificial", "Arquitetura de Software", "Teste de Qualidade"];

const handleFileChange = (event) => {
  arquivo.value = event.target.files[0];
};
const handleDrop = (event) => {
  arquivo.value = event.dataTransfer.files[0];
};

const salvarCurso = async () => {
  try {
    const user = JSON.parse(localStorage.getItem("authUser")); 

    if (!user || user.type !== 'professor' || !user.id) {
      alert("Você precisa estar logado como professor para criar um curso.");
      return;
    }

    const courseData = {
      Name: curso.value.titulo,
      Description: curso.value.descricao,
      Workload: parseInt(curso.value.cargaHoraria) || 0,
      Category: curso.value.category,
      ProfessorId: user.id      
    };

    await courseService.createCourse(courseData);

    alert("Curso cadastrado com sucesso!");
    router.push("/gerenciar-cursos");

  } catch (error) {
    console.error("Erro ao salvar curso:", error);
    const errorMsg = error.response?.data?.message || "Erro ao cadastrar o curso.";
    alert(errorMsg);
  }
};

const voltar = () => router.push("/gerenciar-cursos");
</script>

<style lang="css" scoped>
 @import "../assets/css/CadastroCurso.css";
</style>


