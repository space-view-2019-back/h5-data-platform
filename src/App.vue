<template>
  <n-message-provider>
    <MessageApi />
  </n-message-provider>

  <n-config-provider :locale="zhCN">
    <router-view />
  </n-config-provider>
</template>

<script>
import { onMounted } from 'vue'
import MessageApi from "@/components/message-api.vue";
import { NConfigProvider, NMessageProvider, zhCN } from "naive-ui";
import { useStore } from "vuex";


export default {
  name: "App",
  components: { NConfigProvider, MessageApi, NMessageProvider },
  setup() {
    const store = useStore();
    onMounted(() => {
      let dislpayWidth = document.body.offsetWidth
      if (dislpayWidth >= 1024) {
        store.commit('setLargeDisplay', true);//存储感兴趣区域的图层信息
      } else {
        store.commit('setLargeDisplay', false);//存储感兴趣区域的图层信息
      }
    });
    return {
      zhCN
    }
  },
};
</script>

<style>
* {
  margin: 0;
  padding: 0;
}
</style>
