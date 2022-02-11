<template>
  <div class="search">
    <div class="search-item">
      <div class="single-text">项目类型:</div>
      <n-select v-model:value="value" :options="options" />
    </div>
    <div class="search-item">
      <div>项目状态:</div>
      <n-select v-model:value="value" :options="options" />
    </div>
    <div class="search-item">
      <div>发布时间:</div>
      <n-select v-model:value="value" :options="options" />
    </div>
  </div>
</template>

<script>
import { reactive, onMounted, toRefs } from "vue";
import { NSelect } from 'naive-ui'


export default {
  components: { NSelect },
  name: "ProjectListSearch",
  setup() {
    const state = reactive({
      value: null,
      options: [
        {
          label: "Norwegian Wood",
          value: "song2",
        },
        {
          label: "You Won't See",
          value: "song3",
          disabled: true,
        },
        {
          label: "In My Life",
          value: "song11",
        },
      ]
    });
    const methods = {};
    onMounted(() => { });
    return {
      ...toRefs(state),
      ...methods,
    };
  },
};
</script>

<style lang="scss" scoped>
.search {
  display: flex;
  justify-content: space-between;
  margin-bottom: 26px;
  // padding-right: 25px;
  &-item {
    display: flex;
    align-items: center;
    font-size: 16px;
  }
}
.n-select {
  // min-width: 120px;
  width: 212px;
  margin-left: 15px;
}
</style>
