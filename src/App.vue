<script setup>
import { RouterLink, RouterView } from 'vue-router'
import Header from './components/HeaderComponent.vue'
import Footer from './components/FooterComponent.vue'

</script>
<template>
  <Header />

  <RouterView />
  <Footer />
</template>

<style scoped>
*{
    margin:0;
    padding:0;
    left:0;
}
</style>
