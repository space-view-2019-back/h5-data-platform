<template>
  <div class="header">
    <div class="header-title">
      <n-dropdown :options="menuOptions" :on-select="toggleMenu" size="small">
        <n-button text class="dropdown-item">
          <n-icon size="28" color="#fff">
            <Menu />
          </n-icon>
          <span>菜单</span>
        </n-button>
      </n-dropdown>
    </div>
    <div class="header-help">
      <span v-if="!isLogin" @click="login">登录/注册</span>
      <n-dropdown
        :options="userOptions"
        v-else
        :on-select="logout"
        size="small"
      >
        <n-button text class="dropdown-item">
          <n-icon size="20">
            <PersonSharp />
          </n-icon>
        </n-button>
      </n-dropdown>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref, h } from "vue";
import { Menu, PersonSharp, Pencil } from "@vicons/ionicons5";
import { NIcon, NButton, NDropdown } from "naive-ui";
import router from "@/router";
import { getToken, removeToken } from "@/utils/auth";

interface DropdownItemType {
  label: string;
  key: string | number;
  disabled?: true;
  icon?: () => void;
}

const menuOptions = ref<DropdownItemType[]>([
  {
    label: "遥感数据检索",
    key: "search",
  },
  {
    label: "AIS船舶检索",
    key: "ais",
  },
  {
    label: "风场",
    key: "wind",
    disabled: true,
  },
]);
const userOptions = ref<DropdownItemType[]>([
  {
    label: "用户编辑",
    key: "search",
    disabled: true,
    icon: () => {
      return h(NIcon, null, {
        default: () => h(Pencil),
      });
    },
  },
  {
    label: "退出登录",
    key: "logout",
    icon: () => {
      return h(NIcon, null, {
        default: () => h(PersonSharp),
      });
    },
  },
]);
//菜单切换
const toggleMenu = async (e: string) => {
  switch (e) {
    case "search":
      await router.push({ path: "/search" });
      break;
    case "ais":
      await router.push({ path: "/ais" });
      break;
    case "wind":
      await router.push({ path: "/wind" });
      break;
    default:
      break;
  }
};
const isLogin = ref<boolean>(false);
//登录切换菜单
const logout = async () => {
  //清除登录token
  removeToken();
  isLogin.value = false;
  await router.push({ path: "/login" });
};
const login = async () => {
  await router.push({ path: "/login" });
};
onMounted(() => {
  const tokenStr = getToken();
  if (tokenStr) {
    isLogin.value = true;
  } else {
    isLogin.value = false;
  }
});
</script>

<style lang="scss" scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #00bfbf;
  padding: 5px 25px;
  height: 38px;
  .dropdown-item {
    color: #fff;
    height: 20px;
  }
  .header-title {
    display: flex;
    align-items: center;
    cursor: pointer;
    margin-top: 2px;
    span {
      color: #fff;
      font-size: 16px;
    }
    &:hover {
      color: #002dbf !important;
    }
  }
  .header-help {
    display: flex;
    justify-content: space-between;
    color: #fff;
    cursor: pointer;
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
