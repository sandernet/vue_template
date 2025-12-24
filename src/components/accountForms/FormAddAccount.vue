<template>
  <n-td>
    <div class="input-container">
      <n-input
        v-model:value="localLabelString"
        placeholder="Значение"
        :status="getFieldStatus('label')"
        @blur="handleBlur('label', 50)"
      />
      <n-text v-if="errors.label" type="error" class="error-message">{{
        errors.label
      }}</n-text>
    </div>
  </n-td>
  <!-- тип записи -->
  <n-td>
    <n-select
      v-model:value="localAccount.type"
      default-value="Локальная"
      :options="options"
      @update:value="handleTypeChange"
    />
  </n-td>
  <!-- Логин -->
  <n-td :colspan="showPasswordField ? 1 : 2">
    <div class="input-container">
      <n-input
        v-model:value="localAccount.login"
        placeholder="Значение"
        :status="getFieldStatus('login')"
        @blur="handleBlur('login', 10)"
      />
      <n-text v-if="errors.login" type="error" class="error-message">{{
        errors.login
      }}</n-text>
    </div>
  </n-td>
  <!-- Пароль -->
  <n-td v-if="showPasswordField">
    <div class="input-container">
      <n-input
        v-model:value="localAccount.password"
        type="password"
        show-password-on="click"
        placeholder="Значение"
        :status="getFieldStatus('password')"
        @blur="handleBlur('password', 10)"
      />
      <n-text v-if="errors.password" type="error" class="error-message">{{
        errors.password
      }}</n-text>
    </div>
  </n-td>
  <n-td>
    <n-button @click="removeAccount">
      <template #icon>
        <n-icon size="25">
          <DeleteIcon />
        </n-icon>
      </template>
    </n-button>
  </n-td>
</template>

<script setup lang="ts">
import { DeleteForeverOutlined as DeleteIcon } from '@vicons/material'; // Импортируем иконку из Material Icons
import { watch, ref, defineProps, reactive } from 'vue';
import { useAccountsStore } from '@/stores/accounts';
import { Account } from '@/types/types';

const options = [
  { label: 'LDAP', value: 'LDAP' },
  { label: 'Локальная', value: 'Локальная' },
];

// Props
const props = defineProps<{
  index: number;
  account: Account;
}>();

const store = useAccountsStore();
const localAccount = ref<Account>({
  ...props.account,
});
// Локальное значение для строки меток
const localLabelString = ref<string>(
  localAccount.value?.label?.join(';') || ''
);

// Состояние ошибок
const errors = reactive<Record<string, string>>({
  label: '',
  login: '',
  password: '',
});

// Флаг для отображения поля пароля
const showPasswordField = ref(localAccount.value.type !== 'LDAP');

// Обработчик потери фокуса
function handleBlur(field: string, maxSize: number) {
  validateField(field, maxSize);

  // Обновляем метки, если поле — label
  if (field === 'label') {
    convertStringToArray();
  }

  // Проверяем, что нет ошибок перед обновлением store
  if (!Object.values(errors).some((error) => error)) {
    updateAccount();
  }
}

// Универсальная функция валидации
function validateField(field: string, maxSize: number) {
  const value =
    field === 'label'
      ? localLabelString.value
      : localAccount.value[field as keyof Account]; // Убедимся, что поле существует

  if (typeof value === 'string' && value.length > maxSize) {
    errors[field] = `Максимальная длина — ${maxSize} символов.`;
  } else {
    errors[field] = '';
  }
}

// Получение статуса поля
function getFieldStatus(field: string): 'success' | 'error' | 'warning' {
  return errors[field] ? 'error' : 'success';
}

// Преобразование строки в массив при обновлении
function convertStringToArray() {
  // Разбиваем строку на массив по разделителю ;
  const labelsArray: string[] = localLabelString.value
    .split(';')
    .map((label: string) => label.trim()) // Убираем лишние пробелы
    .filter((label: string) => label.length > 0); // Убираем пустые значения
  // Обновляем локальный массив меток
  localAccount.value.label = labelsArray;
}

// Удаление аккаунта в store
const removeAccount = () => {
  store.removeAccount(props.index);
};
// Обновляем данные в store
const updateAccount = () => {
  store.updateAccount(props.index, localAccount.value);
};

// слежения за изменением типа аккаунта
watch(
  () => localAccount.value.type,
  (newType) => {
    showPasswordField.value = newType !== 'LDAP';
    if (newType === 'LDAP') {
      localAccount.value.password = null; // Очищаем пароль для LDAP
    }
  }
);

// Обработчик изменения значения в select
function handleTypeChange(value: string) {
  if (value === 'LDAP') {
    showPasswordField.value = false; // Скрываем поле пароля
    localAccount.value.password = null;
  } else {
    showPasswordField.value = true; // Показываем поле пароля
  }
  // Проверяем, что нет ошибок перед обновлением store
  if (!Object.values(errors).some((error) => error)) {
    updateAccount();
  }
}
</script>

<style scoped>
.input-container {
  position: relative; /* Контейнер становится точкой отсчета для абсолютного позиционирования */
}

.error-message {
  position: absolute; /* Абсолютное позиционирование относительно контейнера */
  top: 35px; /* Смещение вверх */
  left: 0; /* Выравнивание по левому краю */
  font-size: 12px; /* Размер шрифта */
  color: red; /* Цвет текста */
  white-space: nowrap; /* Запрет переноса строки */
}
</style>
