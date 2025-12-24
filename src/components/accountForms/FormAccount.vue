<template>
  <n-table
    :style="{ width: '100%' }"
    striped
    :bordered="false"
    :bottom-bordered="false"
    :single-line="true"
  >
    <thead>
      <tr>
        <th :style="{ width: '25%' }">Метка</th>
        <th :style="{ width: '20%' }">Тип записи</th>
        <th>Логин</th>
        <th>Пароль</th>
        <th></th>
      </tr>
    </thead>

    <tbody v-if="accounts.length > 0">
      <tr v-for="account in accounts" :key="account.id">
        <FormAddAccount :index="account.id" :account="account" />
      </tr>
    </tbody>
    <p v-else>Нет учетных записей.</p>
  </n-table>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useAccountsStore } from '@/stores/accounts';
import FormAddAccount from '@/components/accountForms/FormAddAccount.vue';

// Инициализация store
const store = useAccountsStore();

// Вычисляемое свойство для получения списка аккаунтов
const accounts = computed(() => store.accounts);
</script>

<style scoped></style>
