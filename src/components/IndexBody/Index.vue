<script setup lang="ts">
import { defineComponent, ref, reactive } from "vue";
</script>
<template>
  <div class="index-body">
    <div class="index-body-left">
      <slot name="left"></slot>
    </div>
    <div class="index-body-right">
      <slot name="right"></slot>
    </div>
  </div>
</template>
