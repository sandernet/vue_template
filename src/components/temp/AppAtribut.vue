<template>
  <div class="hello">
    <h1 :class="atributClass">Пример применения class</h1>
    <h2 :id="atributId">Пример применения id</h2>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const atributClass = ref<string>('title');
const atributId = ref<string>('title_2');
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
.title {
  color: rgb(54, 172, 25);
}
#title_2 {
  color: blue;
}
</style>
