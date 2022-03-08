<template>
  <div class="header">
    <div class="header-title">
      <!-- <router-link to="/index" class="header-title-text">
        <n-icon size="28">
          <home-outline />
        </n-icon>
      </router-link>-->
      <div class="header-title-text" @click="goHomePosition">
        <n-icon size="28">
          <home-outline />
        </n-icon>
      </div>
    </div>
    <div class="header-help">
      <span class="header-help-item">反馈</span>
      <span>|</span>
      <span class="header-help-item">帮助</span>
    </div>
  </div>
</template>

<script>
import { computed } from "vue";
import { useStore } from "vuex";
import { HomeOutline } from '@vicons/ionicons5'
import { NIcon } from "naive-ui";
import router from '@/router';

export default {
  name: "NavBar",
  components: {
    NIcon,
    HomeOutline
  },
  setup(props) {
    const store = useStore();
    //跳转到起始点
    const goHomePosition = () => {
      let map = computed(() => store.state.mapOptions.map);
      map.value.flyTo([23.024, 114.506], 4, { duration: 1 })
    }
    const login = () => {
      router.push({ path: '/login' })
    }
    return {
      login,
      goHomePosition
    };
  },
};
</script>

<style lang="scss" scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 5px 20px;
  height: 38px;
  &-title {
    cursor: pointer;
    margin-top: 6px;
    &-text {
      color: #fff;
    }
  }
  .header-help {
    display: flex;
    justify-content: space-between;
    color: #fff;
    width: 80px;
    &-item {
      color: #fff;
      font-size: 14px;
      cursor: pointer;
      &:hover {
        color: #ddd;
      }
    }
  }
}
</style>
