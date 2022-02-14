<template>
  <n-message-provider>
    <MessageApi />
  </n-message-provider>
  <router-view />
</template>

<script lang="ts">
import { onMounted } from 'vue'
import MessageApi from "@/components/message-api.vue";
import { NMessageProvider } from "naive-ui";
import { useStore } from "vuex";


export default {
  name: "App",
  components: { MessageApi, NMessageProvider },
  setup(props: any) {
    const store = useStore();
    onMounted(() => {
      let dislpayWidth = document.body.offsetWidth
      if (dislpayWidth >= 1024) {
        console.log(dislpayWidth);
        store.commit('setLargeDisplay', true);//存储感兴趣区域的图层信息
      } else {
        console.log(dislpayWidth);
        store.commit('setLargeDisplay', false);//存储感兴趣区域的图层信息
      }
    });
  },
};
</script>

<style>
* {
  margin: 0;
  padding: 0;
}
</style>
