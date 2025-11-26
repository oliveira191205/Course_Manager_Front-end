<template>
  <header class="header">
    <img src="../assets/img/logo-eficaz.svg" class="logo" alt="Logo Eficaz" />

    <nav>
      <router-link to="/">Home</router-link>
      <router-link to="/cursos">Cursos</router-link>
      <router-link to="/categorias">Categorias</router-link>

      <router-link v-if="isProfessor" to="/gerenciar-cursos">
        Gerenciar Cursos
      </router-link>
    </nav>

    <div class="user-area">
      <template v-if="usuario">
        <span class="user-name">
          {{ usuario.name || (isProfessor ? 'Instrutor' : 'Aluno') }}
        </span>
        <button @click="logout" class="btn-sair">Sair</button>
      </template>

      <template v-else>
        <img
          src="../assets/img/usuario.png"
          alt="Login"
          class="user-icon clickable"
          @click="irParaLogin"
        />
      </template>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import authService from "@/services/authService";

const router = useRouter();
const usuario = ref(authService.getAuthenticatedUser());


const isProfessor = computed(() => usuario.value?.type === "professor");


const atualizarUsuario = () => {
  usuario.value = authService.getAuthenticatedUser();
};


onMounted(() => {
  window.addEventListener("auth-change", atualizarUsuario);
  atualizarUsuario();
});

onUnmounted(() => {
  window.removeEventListener("auth-change", atualizarUsuario);
});

const logout = () => {
  authService.logout();
  usuario.value = null;
  router.push("/login");
};

const irParaLogin = () => {
  router.push("/login");
};
</script>

<style scoped>
@import '../assets/css/HeaderComponent.css';
</style>