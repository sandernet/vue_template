<template>
  <input v-model="text" placeholder="Пишите тут" />
  <p>{{ text }}</p>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const text = ref<string>('');

function onInput(e: Event): void {
  const target = e.target as HTMLInputElement;
  text.value = target.value;
}
</script>
