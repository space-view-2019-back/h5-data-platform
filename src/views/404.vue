<script setup lang="ts">
import { useRouter } from "vue-router";
import { NButton } from "naive-ui";
const router = useRouter();
const goHome = () => {
  router.push("/");
};
</script>
<template>
  <div class="no-router">
    <div class="center">
      <div>
        <img src="../assets/img/404.png" alt="" />
      </div>
      <span>抱歉，您访问的页面不存在。</span>
    </div>
    <div class="center btn">
      <n-button @click="goHome">回到首页</n-button>
    </div>
  </div>
</template>

<style scoped>
.no-router {
  margin-top: 50px;
}
.btn {
  margin: 20px 0;
}
</style>
