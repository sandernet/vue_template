<template>
  <n-table striped :bordered="false" :single-line="true">
    <thead>
      <tr>
        <th :style="{ width: '5%' }">id</th>
        <th :style="{ width: '25%' }">label</th>
        <th :style="{ width: '20%' }">type</th>
        <th>login</th>
        <th>password</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="account in accounts" :key="account.id">
        <td>{{ account.id }}</td>
        <td>{{ account.label }}</td>
        <td>{{ account.type }}</td>
        <td>{{ account.login }}</td>
        <td>{{ account.password }}</td>
      </tr>
    </tbody>
  </n-table>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useAccountsStore } from '@/stores/accounts';

// Инициализация store
const store = useAccountsStore();

// Вычисляемое свойство для получения списка аккаунтов
const accounts = computed(() => store.accounts);
</script>
