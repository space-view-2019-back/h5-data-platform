<template>
  <div class="header">
    <div class="header-title">
      <!-- <router-link to="/index" class="header-title-text">
        <n-icon size="28">
          <home-outline />
        </n-icon>
      </router-link>-->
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
      <!-- <span class="header-help-item">反馈</span>
      <span>|</span>
      <span class="header-help-item">帮助</span>-->
      <span v-if="!isLogin" @click="login">登录/注册</span>
      <n-dropdown :options="userOptions" v-else :on-select="logout" size="small">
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
import { onMounted, reactive, ref, h } from "vue";
import { HomeOutline, LogOutOutline, PersonSharp, Pencil, Menu } from '@vicons/ionicons5'
import { NIcon, NButton, NDropdown } from "naive-ui";
import router from '@/router';
import { getToken, removeToken } from '@/utils/auth'
import { DropdownItemType } from '../typing'

const menuOptions = reactive<DropdownItemType[]>([
  {
    label: '遥感数据检索',
    key: 'search',
    disabled: true,
    // icon: () => {
    //   return h(NIcon, null, {
    //     default: () => h(Search)
    //   })
    // }
  },
  {
    label: "AIS船舶检索",
    key: "ais",
    // icon: () => {
    //   return h(NIcon, null, {
    //     default: () => h(Ship)
    //   })
    // }
  }
])
const userOptions = reactive<DropdownItemType[]>([
  {
    label: '用户编辑',
    key: 'editProfile',
    disabled: true,
    icon: () => {
      return h(NIcon, null, {
        default: () => h(Pencil)
      })
    }
  },
  {
    label: "退出登录",
    key: "logout",
    icon: () => {
      return h(NIcon, null, {
        default: () => h(LogOutOutline)
      })
    }
  }
])
//菜单切换
const toggleMenu = async (e: string) => {
  switch (e) {
    case 'search':
      await router.push({ path: '/search' })
      break;
    case 'ais':
      await router.push({ path: '/ais' })
      break;
    default:
      break;
  }
}
const isLogin = ref<boolean>(false);
const logout = async () => {
  //清除登录token
  removeToken()
  isLogin.value = false;
  await router.push({ path: '/login' })
};
//跳转到起始点
const goHomePosition = async () => {
  // let map = computed(() => store.state.mapOptions.map);
  // map.value.flyTo([23.024, 114.506], 4, { duration: 1 })
  await router.push({ path: '/ais' })
}
const login = async () => {
  await router.push({ path: '/login' })
}
onMounted(() => {
  const tokenStr = getToken();
  if (tokenStr) {
    isLogin.value = true;
  } else {
    isLogin.value = false;
  }
})

</script>

<style lang="scss" scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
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
