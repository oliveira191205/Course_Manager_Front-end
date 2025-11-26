<template>
  <div class="container" id="login-wrapper">
    <div class="content first-content">
      <div class="first-column">
        <img class="logo" src="../assets/img/logo-eficaz.svg" />
        <h2 class="title title-primary">Bem vindo de volta!</h2>
        <p class="description description-primary">Insira suas informações de</p>
        <p class="description description-primary">login para acessar sua conta</p>
        <button id="signin" class="btn btn-primary">Entrar</button>
        <router-link to="/login">
          <button class="btn btn-primary">Aluno</button>
        </router-link>
      </div>

      <div class="second-column">
        <h2 class="title title-second">Criar Conta</h2>
        <p class="description description-second">Use seu email para cadastro:</p>

        <form class="form" @submit.prevent="registrarProfessor">
          <label class="label-input">
            <i class="far fa-user icon-modify"></i>
            <input
              class="input-icon usuario"
              type="text"
              placeholder="Nome"
              v-model="novoProfessor.nome"
              required
            />
          </label>

          <label class="label-input">
            <i class="far fa-envelope icon-modify"></i>
            <input
              class="input-icon email"
              type="email"
              placeholder="Email"
              v-model="novoProfessor.email"
              required
            />
          </label>

          <label class="label-input">
            <i class="far fa-id-card icon-modify"></i>
            <input
              class="input-icon cpf"
              type="text"
              placeholder="CPF"
              v-model="novoProfessor.cpf"
              required
              maxlength="14"
            />
          </label>

          <label class="label-input">
            <i class="fas fa-lock icon-modify"></i>
            <input
              class="input-icon senha"
              type="password"
              placeholder="Senha"
              v-model="novoProfessor.senha"
              required
            />
          </label>

          <button class="btn btn-second">Criar</button>
        </form>
      </div>
    </div>

    <div class="content second-content">
      <div class="first-column">
        <img class="logo" src="../assets/img/logo-eficaz.svg" />
        <h2 class="title title-primary">Olá!</h2>
        <p class="description description-primary">Insira seus dados pessoais</p>
        <p class="description description-primary">e crie uma conta no site!</p>
        <button id="signup" class="btn btn-primary">Criar</button>
      </div>

      <div class="second-column">
        <h2 class="title title-second">Acessar conta</h2>
        <p class="description description-second">Use seu email para acessar:</p>

        <form class="form" @submit.prevent="fazerLoginProfessor">
          <label class="label-input">
            <i class="far fa-envelope icon-modify"></i>
            <input
              class="input-icon email"
              type="email"
              placeholder="Email"
              v-model="professor.email"
              required
            />
          </label>

          <label class="label-input">
            <i class="fas fa-lock icon-modify"></i>
            <input
              class="input-icon senha"
              type="password"
              placeholder="Senha"
              v-model="professor.password"
              required
            />
          </label>

          <a class="password" href="#">Esqueci a Senha</a>
          <button class="btn btn-second">Entrar</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import authService from "@/services/authService";
import professorService from "@/services/professorService";

export default {
  name: "InstrutorView",
  data() {
    return {
      professor: {
        email: "",
        password: "",
      },
      novoProfessor: {
        nome: "",
        email: "",
        cpf: "",
        senha: "",
      },
    };
  },
  mounted() {
    const btnSignin = document.querySelector("#signin");
    const btnSignup = document.querySelector("#signup");
    const body = document.querySelector("body");

    if (btnSignin && btnSignup) {
      btnSignin.addEventListener("click", () => {
        body.className = "sign-in-js";
      });

      btnSignup.addEventListener("click", () => {
        body.className = "sign-up-js";
      });
    }
  },
  methods: {
    async fazerLoginProfessor() {
      try {
        const response = await authService.login(this.professor);

        const userData = {
          ...response.data,
          type: "professor",
        };

        authService.handleLoginSuccess(userData);

        this.$router.push("/");
      } catch (error) {
        console.error("Erro no login do professor:", error);
        alert("Falha ao fazer login. Verifique suas credenciais e tente novamente.");
      }
    },

    async registrarProfessor() {
      try {
        if (!this.novoProfessor.nome || !this.novoProfessor.email || 
            !this.novoProfessor.cpf || !this.novoProfessor.senha) {
          alert("Preencha todos os campos!");
          return;
        }

        const professorData = {
          name: this.novoProfessor.nome,
          email: this.novoProfessor.email,
          cpf: this.novoProfessor.cpf,
          password: this.novoProfessor.senha,
        };

        const response = await professorService.addProfessor(professorData);
        console.log("Professor cadastrado:", response.data);

        alert("Cadastro realizado com sucesso! Faça login para continuar.");
        document.body.className = "sign-in-js";

        this.novoProfessor = { nome: "", email: "", cpf: "", senha: "" };
      } catch (error) {
        console.error("Erro no cadastro do professor:", error);

        if (error.response) {
          const message = error.response.data.message || JSON.stringify(error.response.data);
          alert(`Erro: ${message}`);
        } else if (error.request) {
          alert("Sem resposta do servidor. Verifique se o backend está rodando.");
        } else {
          alert("Erro: " + error.message);
        }
      }
    },
  },
};
</script>

<style scoped>
@import "../assets/css/Login.css";
</style>