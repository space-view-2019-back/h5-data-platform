<template>
  <div :class="isLargeDisplay ? 'person-list-pc' : 'person-list-mobile'">
    <div class="person-list-box">
      <span class="person-list-title single-text">专业开发人员</span>
    </div>
    <div class="person-list-item">
      <template v-for="item in 6" :key="item">
        <person-list-item></person-list-item>
      </template>
    </div>
    <div class="btn">
      <n-button>更多项目...</n-button>
    </div>
  </div>
</template>

<script>
import { reactive, onMounted, toRefs } from "vue";
import { NButton } from "naive-ui";
import PersonListItem from "./PersonListItem.vue";
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay'

export default {
  name: "PersonList",
  components: { NButton, PersonListItem },
  setup() {
    const { isLargeDisplay } = useIsLargeDisplay();
    const state = reactive({});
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

<style scoped lang="scss">
//pc
.person-list-pc {
  padding: 80px 100px 100px;
  min-width: 900px;
  margin: 0 250px;
  background-color: #f2f2f2;
  .person-list-title {
    display: block;
    font-size: 32px;
    font-weight: bold;
    margin-bottom: 50px;
  }
  .person-list-item {
    display: grid;
    grid-template-columns: repeat(3, auto); //同上
    row-gap: 60px;
    column-gap: 4%;
  }
  .btn {
    margin: 50px 0;
    text-align: center;
    padding-bottom: 10px;
    button {
      width: 140px;
      height: 40px;
      border: 1px solid #797979;
    }
  }
}
//mobile
.person-list-mobile {
  padding: 0 6px;
  background-color: #f2f2f2;
  .person-list-title {
    padding: 10px 0;
    display: block;
    font-size: 20px;
    font-weight: bold;
    text-align: center;
  }
  .person-list-item {
    display: grid;
    grid-template-columns: repeat(2, auto); //同上
    row-gap: 4px;
    column-gap: 4px;
  }
  .btn {
    margin: 10px 0;
    padding-bottom: 10px;
    text-align: center;
    button {
      border: 1px solid #797979;
    }
  }
}
</style>
