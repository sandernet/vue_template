<template>
  <button @click="increment">Кнопка с событием {{ count }}</button>
</template>
<script setup lang="ts">
import { ref } from 'vue';

const count = ref<number>(0);
function increment() {
  count.value++;
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
.title {
  color: red;
}
#title_2 {
  color: blue;
}
</style>
