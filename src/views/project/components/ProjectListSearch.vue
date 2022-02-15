<template>
  <div :class="isLargeDisplay ? 'search-pc' : 'search-mobile'">
    <div class="search-item">
      <div>项目类型:</div>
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
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay'


export default {
  components: { NSelect },
  name: "ProjectListSearch",
  setup() {
    const { isLargeDisplay } = useIsLargeDisplay();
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
      isLargeDisplay,
      ...toRefs(state),
      ...methods,
    };
  },
};
</script>

<style lang="scss" scoped>
//pc
.search-pc {
  display: flex;
  justify-content: space-between;
  margin-bottom: 26px;
  // padding-right: 25px;
  .search-item {
    display: flex;
    align-items: center;
    font-size: 16px;
  }
  .n-select {
    width: 212px;
    margin-left: 15px;
  }
}
//mobile
.search-mobile {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 10px;
  .search-item {
    display: flex;
    align-items: center;
    font-size: 14px;
    margin-bottom: 2px;
  }
  .n-select {
    width: 180px;
    margin-left: 10px;
  }
}
</style>
