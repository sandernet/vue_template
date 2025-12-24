<template>
  <n-config-provider>
    <n-layout style="height: 100vh; padding: 24px">
      <!-- Основной контейнер -->
      <AppHeader />
      <FormAccount />
      <AppFooter />
    </n-layout>
  </n-config-provider>
</template>

<script setup lang="ts">
import AppHeader from './components/accountForms/AppHeader.vue';
import FormAccount from './components/accountForms/FormAccount.vue';
import AppFooter from './components/accountForms/AppFooter.vue';

import { onMounted } from 'vue';
import { useAccountsStore } from './stores/accounts';

const accountsStore = useAccountsStore();

// При монтировании компонента загружаем данные из SessionStorage
onMounted(() => {
  accountsStore.loadFromSessionStorage(); // Загружаем данные из sessionStorage
});
</script>

<style scoped>
h1 {
  margin: 0; /* Убираем стандартные отступы у заголовка */
}
</style>
