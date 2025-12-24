<template>
  <form @submit.prevent="addTodo">
    <input v-model="newTodo" required placeholder="Новая задача" />
    <button>Добавить задачу</button>
  </form>
  <ul>
    <li v-for="todo in filteredTodos" :key="todo.id">
      <input type="checkbox" v-model="todo.done" />
      <span :class="{ done: todo.done }">{{ todo.text }}</span>
      <button @click="removeTodo(todo.id)">X</button>
    </li>
  </ul>
  <button @click="hideCompleted = !hideCompleted">
    {{ hideCompleted ? 'Показать все' : 'Скрыть выполненные' }}
  </button>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

// Определяем интерфейс для элементов массива todos
interface Todo {
  id: number;
  text: string;
  done: boolean;
}

let id = 0;
// новая задача
const newTodo = ref<string>('');
// отображаем все задачи
const hideCompleted = ref<boolean>(false);

// Массив задач
const todos = ref<Todo[]>([
  { id: id++, text: 'Первый', done: true },
  { id: id++, text: 'Второй', done: false },
  { id: id++, text: 'Третий', done: true },
]);

// Вычисляемое свойство для фильтрации задач
// и передаем его в <li v-for="todo in filteredTodos" :key="todo.id">
const filteredTodos = computed(() => {
  return todos.value.filter((todo) => {
    if (hideCompleted.value) {
      return !todo.done;
    } // Иначе возвращаем все задачи
    return true;
  });
  // возвращает задачи, отфильтрованные по
  // `todos.value` и `hideCompleted.value`
});

// Добавление задачи
function addTodo(): void {
  if (newTodo.value.trim() !== '') {
    // Добавляем новую задачу в массив todos
    todos.value.push({ id: id++, text: newTodo.value, done: false });
    newTodo.value = ''; // Очищаем поле ввода
  }
}
// удление задачи путем фильтрации массива и создание нового
function removeTodo(todoId: number): void {
  // фильтруем массив и убираем из него все id которые передали
  todos.value = todos.value.filter((todo) => todo.id !== todoId);
}
</script>

<style>
/* Зачеркнутый шрифт */
.done {
  text-decoration: line-through;
}
</style>
