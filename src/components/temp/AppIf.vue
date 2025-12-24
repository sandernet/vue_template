<template>
  <button @click="toggle">Переключить</button>
  <h1 v-if="awesome">Vue - это потрясающе!</h1>
  <h1 v-else>О нет 😢</h1>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const awesome = ref<boolean>(true);

function toggle(): void {
  // Меняем значение через .value
  awesome.value = !awesome.value;
}
</script>
