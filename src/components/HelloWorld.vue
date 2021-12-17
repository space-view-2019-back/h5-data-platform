<script setup lang="ts">
// 响应式本地存储
import { useStorage } from "@vueuse/core";
const state = useStorage("vue-use-locale-storage", {
  name: "Banana",
  color: "Yellow",
  size: "Medium",
});
const text = state.value;
</script>

<template>
  <div class="hello">
    <input v-model="state.name" type="text" />
    <input v-model="state.color" type="text" />
    <input v-model="state.size" type="text" />

    <pre lang="json">{{ text }}</pre>
  </div>
</template>

<style lang="scss">
.hello {
  display: flex;
  flex-direction: column;
  margin: 50px;
  input {
    margin: 10px 0;
    width: 180px;
    padding: 5px;
  }
}
</style>
