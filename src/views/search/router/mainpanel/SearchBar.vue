<template>
  <div class="search">
    <n-input round placeholder="地址搜索" />
  </div>
</template>

<script>
import { reactive, onMounted, toRefs } from "vue";
import { NInput } from "naive-ui";

export default {
  name: "SearchBar",
  components: { NInput },
  setup(props) {
    const state = reactive({});
    const methods = {};
    onMounted(() => {});
    return {
      ...toRefs(state),
      ...methods,
    };
  },
};
</script>

<style lang="less" scoped>
.search {
  padding: 8px 8px;
  background-color: rgba(0, 0, 0, 0.719);
}
</style>
