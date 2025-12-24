import { defineStore } from 'pinia';
// import {Account} from '@/types/types'

interface Account {
  id: number;
  label: string[] | null;
  type: 'LDAP' | 'Локальная';
  login: string;
  password: string | null;
}

export const useAccountsStore = defineStore('accounts', {
  state: () => ({
    accounts: [] as Account[], //массив пользователей
  }),

  actions: {
    addAccount(account: Account) {
      this.accounts.push(account);
      this.saveToSessionStorage(); // Обновляем sessionStorage
    },
    removeAccount(index: number) {
      this.accounts = this.accounts.filter((account) => account.id !== index);
      this.saveToSessionStorage(); // Обновляем sessionStorage
    },
    updateAccount(index: number, account: Partial<Account>) {
      const accountFind = this.accounts.find((acc) => acc.id === index);

      if (accountFind) {
        Object.assign(accountFind, account);
      }
      this.saveToSessionStorage(); // Обновляем sessionStorage
    },
    // Сохранение данных в sessionStorage
    saveToSessionStorage() {
      sessionStorage.setItem('accounts', JSON.stringify(this.accounts));
    },
    // Загрузка данных из sessionStorage
    loadFromSessionStorage() {
      const savedAccounts = sessionStorage.getItem('accounts');
      if (savedAccounts) {
        this.accounts = JSON.parse(savedAccounts);
      }
    },
  },
});
