<template>
  <main class="gerenciador">
    <h2>Gerenciador de Módulos — {{ curso?.nome || 'Carregando...' }}</h2>

    <table>
      <thead>
        <tr>
          <th>Nome do Módulo</th>
          <th style="width: 100px; text-align: center;">Ações</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="modulo in modulos" :key="modulo.id">
          <td>{{ modulo.nome }}</td> <td class="acoes" style="justify-content: center;">
            <button class="btn-acao editar" @click="editarModulo(modulo.id)" title="Editar Atividades">
              <i class="fas fa-edit"></i>
            </button>
            <button class="btn-acao excluir" @click="excluirModulo(modulo.id)" title="Excluir Módulo">
              <i class="fas fa-trash-alt"></i>
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <div class="adicionar-curso">
      <router-link
        :to="`/cadastro-modulo/${route.params.id}`"
        class="botao-adicionar"
      >
        + Adicionar novo módulo
      </router-link>
    </div>
  </main>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import courseService from "@/services/courseService";
import moduleService from "@/services/moduleService";

const route = useRoute();
const router = useRouter();
const curso = ref(null);
const modulos = ref([]);

onMounted(async () => {
  const cursoId = route.params.id;
  try {
    const cursoResp = await courseService.getCourseById(cursoId);
    curso.value = cursoResp.data;

    const modulosResp = await courseService.getCourseModules(cursoId);
    modulos.value = modulosResp.data;
  } catch (err) {
    console.error("Erro ao carregar módulos:", err);
  }
});

const editarModulo = (id) => router.push(`/gerenciar-atividades/${id}`);

const excluirModulo = async (id) => {
  if (confirm("Deseja excluir este módulo?")) {
    try {
      await moduleService.deleteModule(id); 
      
      modulos.value = modulos.value.filter((m) => m.id !== id);
    } catch (error) {
      console.error("Erro ao excluir módulo:", error);
      alert("Falha ao excluir o módulo.");
    }
  }
};
</script>

<style scoped>
@import '../assets/css/GerenciadorCurso.css';
</style>