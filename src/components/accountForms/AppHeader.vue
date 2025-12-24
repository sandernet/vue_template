<template>
  <n-space align="center" :size="[30, 8]">
    <h2>Учетные записи</h2>

    <n-button @click="addAccount">+</n-button>
  </n-space>
  <p>
    Для указания нескольких меток для одной пары логин/пароль используйте
    разделитель ;
  </p>
</template>

<script setup lang="ts">
// import { computed } from "vue";
import { useAccountsStore } from '@/stores/accounts';
import { Account } from '@/types/types';

// Инициализация store
const store = useAccountsStore();

// Вычисляемое свойство для получения списка аккаунтов
// const accounts = computed(() => store.accounts);

// Метод для добавления новой учетной записи
const addAccount = () => {
  const newAccount: Account = {
    id: generateUniqueId(),
    label: [],
    type: 'Локальная',
    login: '',
    password: '',
  };
  store.addAccount(newAccount);
};

// Генерация уникального ID
const generateUniqueId = (): number => {
  return Math.max(...store.accounts.map((acc) => acc.id), 0) + 1;
};
</script>
