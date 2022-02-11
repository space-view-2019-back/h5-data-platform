<template>
  <div class="person-list">
    <div class="person-list-box">
      <span class="block person-list-title single-text">专业开发人员</span>
    </div>
    <div class="person-list-item">
      <template v-for="item in 6" :key="item">
        <person-item></person-item>
      </template>
    </div>
    <div class="btn center">
      <n-button>更多项目...</n-button>
    </div>
  </div>
</template>

<script>
import { reactive, onMounted, toRefs } from "vue";
import { NButton } from "naive-ui";
import PersonItem from "./PersonItem.vue";



export default {
  name: "PersnList",
  components: { NButton, PersonItem },
  setup() {
    const state = reactive({});
    const methods = {};
    onMounted(() => { });
    return {
      ...toRefs(state),
      ...methods,
    };
  },
};
</script>

<style scoped lang="scss">
.person-list {
  padding: 80px 100px 100px;
  margin: 0 250px;
  // min-width: 1200px;
  background-color: #f2f2f2;
  &-title {
    font-size: 32px;
    font-weight: bold;
    margin-bottom: 50px;
  }
  &-item {
    display: grid;
    grid-template-columns: repeat(3, auto); //同上
    row-gap: 60px;
    column-gap: 4%;
  }
  .btn {
    margin: 50px 0;
    button {
      width: 140px;
      height: 40px;
      border: 1px solid #797979;
    }
  }
}
</style>
