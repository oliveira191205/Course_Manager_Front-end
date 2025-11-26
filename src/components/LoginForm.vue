<template>
  <div class="login-container">
    <h2>Login</h2>

    <form @submit.prevent="fazerLogin">
      <input v-model="email" type="email" placeholder="Email" required />
      <input v-model="senha" type="password" placeholder="Senha" required />

      <button type="submit">Entrar</button>
    </form>

    <p v-if="erro" class="erro">{{ erro }}</p>
  </div>
</template>

<script>
import api from "../services/api";

export default {
  name: "LoginForm",
  data() {
    return {
      email: "",
      senha: "",
      erro: null,
    };
  },
  methods: {
    async fazerLogin() {
      try {
        const response = await api.post("/api/login", {
          email: this.email,
          senha: this.senha,
        });

        localStorage.setItem("token", response.data.token);

        this.$router.push("/home");
      } catch (err) {
        this.erro = "Usuário ou senha inválidos!";
      }
    },
  },
};
</script>

<style scoped>
@import '../assets/css/LoginFormComponent.css' 
</style>
