<template>
  <div class="header">
    <div class="header-title">
      <!-- <router-link to="/index" class="header-title-text">
        <n-icon size="28">
          <home-outline />
        </n-icon>
      </router-link>-->
      <n-dropdown :options="menuOptions" :on-select="toggleMenu" size="small">
        <n-button type="text" class="dropdown-item">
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
        <n-button type="text" class="dropdown-item">
          <n-icon size="20">
            <PersonSharp />
          </n-icon>
        </n-button>
      </n-dropdown>
    </div>
  </div>
</template>

<script>
import { computed, onMounted, reactive, ref, h } from "vue";
import { useStore } from "vuex";
import { HomeOutline, LogOutOutline, PersonSharp, Pencil, Menu, Search } from '@vicons/ionicons5'
import { NIcon, NButton, NDropdown } from "naive-ui";
import router from '@/router';
import { getToken, removeToken } from '@/utils/auth'
import { Ship } from '@vicons/tabler'

export default {
  name: "NavBar",
  components: {
    NIcon,
    HomeOutline,
    LogOutOutline,
    NButton,
    NDropdown,
    PersonSharp,
    Pencil,
    Menu,
    Search,
    Ship
  },
  setup(props) {
    const store = useStore();
    const menuOptions = reactive([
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
    const userOptions = reactive([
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
    const toggleMenu = (e) => {
      switch (e) {
        case 'search':
          router.push({ path: '/search' })
          break;
        case 'ais':
          router.push({ path: '/ais' })
          break;
        default:
          break;
      }
    }
    const isLogin = ref(false);
    const logout = (e) => {
      //清除登录token
      removeToken()
      isLogin.value = false;
      router.push({ path: '/login' })
    };
    //跳转到起始点
    const goHomePosition = () => {
      // let map = computed(() => store.state.mapOptions.map);
      // map.value.flyTo([23.024, 114.506], 4, { duration: 1 })
      router.push({ path: '/ais' })
    }
    const login = () => {
      router.push({ path: '/login' })
    }
    onMounted(() => {
      const tokenStr = getToken();
      if (tokenStr) {
        isLogin.value = true;
      } else {
        isLogin.value = false;
      }
    })
    return {
      isLogin,
      menuOptions,
      userOptions,
      toggleMenu,
      logout,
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
