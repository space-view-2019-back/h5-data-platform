<script setup lang="ts">
import { ref } from "vue";
import { headerItem } from "@/types/header";
import { SearchOutlined, BellFilled } from "@vicons/antd";
import { NIcon, NAvatar } from "naive-ui";
const headerList: headerItem[] = [
  { name: "数据", path: "" },
  { name: "项目", path: "" },
  { name: "应用", path: "" },
  { name: "博客", path: "" },
];
const activeTab = ref<number>(0);
const changeTab = (index: number) => {
  activeTab.value = index;
};
</script>
<template>
  <header>
    <div class="header-title">
      <span class="header-title-text">千星世界</span>
    </div>
    <div class="header-content">
      <div
        class="header-con-item"
        v-for="(item, index) in headerList"
        @click="changeTab(index)"
      >
        <span
          :key="index"
          :style="{ color: index === activeTab ? '#fff' : '' }"
          >{{ item.name }}</span
        >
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
      <div class="header-tip-item">
        <n-avatar
          round
          size="large"
          src="https://07akioni.oss-cn-beijing.aliyuncs.com/07akioni.jpeg"
        />
      </div>
    </div>
  </header>
</template>

<style scoped lang="less">
header {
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
    width: 320px;
    .header-title-text {
      font-size: 26px;
    }
  }
  .header-content {
    display: flex;
    line-height: 70px;
    flex: 1;
    font-size: 20px;
    color: #d7d7d7;
    height: 100%;
    .header-con-item {
      margin-right: 30px;
      padding: 0 20px;
      height: 100%;
      cursor: pointer;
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
    }
  }
}
</style>
