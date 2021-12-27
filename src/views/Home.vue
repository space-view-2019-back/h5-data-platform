<template>
  <router-link to="/"> Home </router-link>
  <hr />
  <router-link to="/about"> About </router-link>
  <hr />
  <router-link to="/search"> Search </router-link>
  <HelloWorld></HelloWorld>
  <Layout />
</template>

<script setup lang="ts">
import HelloWorld from "../components/HelloWorld.vue";
import Layout from "../layout/Layout.vue";
</script>
