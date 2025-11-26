<template>
  <main class="gerenciador">
    <h2>Gerenciador de Cursos</h2>

    <table v-if="!loading && cursos.length">
      <thead>
        <tr>
          <th>Nome</th>
          <th>Descrição</th>
          <th>Categoria</th>
          <th>Carga Horária</th>
          <th>Ações</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="curso in cursosOrdenados" :key="curso.id">
          <td>{{ curso.nome }}</td>
          <td>{{ curso.descricao }}</td>
          <td>{{ curso.categoria }}</td>
          <td>{{ curso.cargaHoraria }}h</td>
          <td class="acoes">
            <button class="btn-acao editar" @click="editarCurso(curso.id)">
              <i class="fas fa-edit"></i>
            </button>
            <button class="btn-acao excluir" @click="excluirCurso(curso.id)">
              <i class="fas fa-trash-alt"></i>
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <p v-else-if="!loading && !cursos.length" class="sem-curso">
      Nenhum curso encontrado.
    </p>

    <p v-else class="carregando">Carregando cursos...</p>

    <div class="adicionar-curso">
      <router-link to="/cadastro-curso" class="botao-adicionar">
        + Adicionar novo curso
      </router-link>
    </div>
  </main>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useRouter } from "vue-router";
import courseService from "@/services/courseService";
import professorService from "@/services/professorService";

const router = useRouter();
const cursos = ref([]);
const loading = ref(true);

onMounted(async () => {
  try {
    const user = JSON.parse(localStorage.getItem("authUser"));
    if (!user || user.type !== 'professor') {
      alert("Você precisa estar logado como instrutor para acessar esta página.");
      router.push("/instrutor"); 
      return;
    }

    const response = await professorService.getCoursesForProfessor(user.id);

    cursos.value = response.data || [];
  } catch (error) {
    console.error("Erro ao carregar cursos:", error);
    cursos.value = []; 
  } finally {
    loading.value = false;
  }
});

const cursosOrdenados = computed(() =>
  [...cursos.value].sort((a, b) => a.nome.localeCompare(b.nome))
);

const editarCurso = (id) => router.push(`/gerenciar-modulos/${id}`);

const excluirCurso = async (id) => {
  if (confirm("Deseja realmente excluir este curso?")) {
    try {
      await courseService.deleteCourse(id);

      cursos.value = cursos.value.filter((c) => c.id !== id);
      alert("Curso excluído com sucesso!");
    } catch (error) {
      console.error("Erro ao excluir curso:", error);
      alert("Não foi possível excluir o curso.");
    }
  }
};
</script>

<style scoped>
@import '../assets/css/GerenciadorCurso.css' 
</style>