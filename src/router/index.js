import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomeView.vue'
import Cursos from '../views/CursosView.vue'
import Category from '../views/CategoryView.vue'
import CursoDetalhes from '../views/CursoDetalhesView.vue'
import Login from '../views/LoginView.vue'
import CursoConteudo from '../views/CursoConteudoView.vue'
import Instrutor from '../views/InstrutorView.vue'
import GerenciadorCurso from '../views/GerenciadorCursoView.vue'
import GerenciadorModulo from '../views/GerenciadorModuloView.vue'
import GerenciadorAtividade from '../views/GerenciadorAtividadeView.vue'
import CadastroCurso from '../views/CadastroCursoView.vue'
import CadastroModulo from '../views/CadastroModuloView.vue'
import CadastroAtividade from '../views/CadastroAtividadeView.vue'

const routes = [
  {
    path: '/',
    name: 'HomePage',
    component: HomePage
  },
  {
    path: '/cursos',
    name:'Cursos',
    component:Cursos
  },
  {
    path:'/categorias/:categoriaNome?',
    name:'Categorias',
    component: () => import('../views/CategoryView.vue'),
    props: true
  },
  {
  path:'/curso/:id',
  name: 'CursoDetalhes',
  component: CursoDetalhes,
  props: true
  },
  {
  path:'/login',
  name: 'Login',
  component:Login
  },
  {
    path: '/curso/:id/conteudo',
    name: 'CursoConteudo',
    component: CursoConteudo,
    props: true 
  },
  {
  path:'/instrutor',
  name:'Instrutor',
  component: Instrutor
  },
  {
    path: '/gerenciar-cursos',
    name: 'GerenciadorCurso',
    component: GerenciadorCurso,
  },
  {
    path: '/gerenciar-modulos/:id',
    name: 'GerenciadorModulo',
    component: GerenciadorModulo,
    props: true,
  },
  {
    path: '/gerenciar-atividades/:id',
    name: 'GerenciadorAtividade',
    component: GerenciadorAtividade,
    props: true,
  },
  {
    path: '/cadastro-curso',
    name: 'CadastroCurso',
    component: CadastroCurso,
  },
  {
    path: '/cadastro-modulo/:cursoId',
    name: 'CadastroModulo',
    component: CadastroModulo,
    props: true,
  },
  {
    path: '/cadastro-atividade/:moduloId',
    name: 'CadastroAtividade',
    component: CadastroAtividade,
    props: true,
  },
  
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
