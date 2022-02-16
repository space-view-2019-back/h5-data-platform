<template>
  <header :class="isLargeDisplay ? 'container-pc' : 'container-mobile'">
    <div class="header-title">
      <router-link to="/index" class="header-title-text" @click="changeTab('/index')">千星世界</router-link>
    </div>
    <div class="header-content">
      <div class="header-con-item" v-for="item in headerList" @click="changeTab(item.path)">
        <router-link
          :to="item.path"
          :key="item.path"
          :style="{ color: item.path === activeTab ? '#fff' : '' }"
        >{{ item.name }}</router-link>
      </div>
    </div>
    <div class="header-right-tip">
      <div class="header-tip-item">
        <n-icon size="20">
          <search-outlined />
        </n-icon>
      </div>
      <div class="header-tip-item">
        <n-icon size="20">
          <bell-filled />
        </n-icon>
      </div>
      <div class="header-tip-item" @click="login">
        <n-avatar round src="https://07akioni.oss-cn-beijing.aliyuncs.com/07akioni.jpeg" />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { headerItem } from "@/types/header";
import { SearchOutlined, BellFilled } from "@vicons/antd";
import { NIcon, NAvatar } from "naive-ui";
import router from '@/router';
import { useRoute } from 'vue-router'
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay'
const { isLargeDisplay } = useIsLargeDisplay();

const headerList = ref<headerItem[]>([
  { name: "数据", path: "/data" },
  { name: "项目", path: "/project" },
  { name: "应用", path: "/search" },
  { name: "博客", path: "/blog" },
]);
const activeTab = ref<string | null>('');
const changeTab = (path: string) => {
  activeTab.value = path;
};
const login = () => {
  router.push({ path: '/login' })
};
onMounted(() => {
  const route = useRoute();
  activeTab.value = route.path;
});
</script>

<style scoped lang="scss">
//pc
.container-pc {
  background-color: #00bfbf;
  color: #ffffff;
  display: flex;
  align-items: center;
  height: 70px;
  padding: 0 100px;
  width: 100%;
  font-weight: 400;
  justify-content: space-between;
  .header-title {
    // width: 320px;
    min-width: 110px;
    .header-title-text {
      font-size: 26px;
      color: #fff;
    }
  }
  .header-content {
    display: flex;
    line-height: 70px;
    font-size: 20px;
    color: #d7d7d7;
    height: 100%;
    .header-con-item {
      margin-right: 30px;
      height: 100%;
      cursor: pointer;
      a {
        color: #d7d7d7;
        widows: 2;
        height: 100%;
        display: block;
        padding: 0 20px;
      }
    }
  }
  .header-right-tip {
    width: 320px;
    color: #d7d7d7;
    display: flex;
    align-items: center;
    .header-tip-item {
      margin: 0 10px;
      padding: 0 5px;
      cursor: pointer;
      &:hover {
        color: #fff;
      }
      .n-avatar {
        width: 40px;
        height: 40px;
      }
    }
  }
}
//mobile
.container-mobile {
  position: fixed;
  z-index: 999;
  background-color: #00bfbf;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 48px;
  width: 100%;
  .header-title {
    margin-left: 10px;
    .header-title-text {
      font-size: 16px;
      color: #fff;
    }
  }
  .header-content {
    display: flex;
    align-items: center;
    font-size: 16px;
    color: #d7d7d7;
    height: 100%;
    .header-con-item {
      margin: 0 6px;
      a {
        color: #d7d7d7;
        widows: 2;
        height: 100%;
        display: block;
      }
    }
  }
  .header-right-tip {
    margin-top: 5px;
    color: #d7d7d7;
    display: flex;
    align-items: center;
    margin-right: 10px;
    .header-tip-item {
      &:hover {
        color: #fff;
      }
      .n-icon {
        margin-right: 5px;
      }
      .n-avatar {
        width: 30px;
        height: 30px;
      }
    }
  }
}
</style>
