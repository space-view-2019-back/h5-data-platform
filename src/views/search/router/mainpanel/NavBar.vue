<template>
  <div class="navbar">
    <div class="login">
      <span>
        <n-avatar
          round
          size="small"
          src="https://07akioni.oss-cn-beijing.aliyuncs.com/07akioni.jpeg"
        />
        <span class="signin">登录</span>
      </span>
    </div>

    <div class="help">
      <span>反馈</span>
      <span>|</span>
      <span>帮助</span>
    </div>
  </div>
</template>

<script>
import { reactive, onMounted, toRefs } from "vue";
import { NAvatar } from "naive-ui";

export default {
  name: "NavBar",
  components: {
    NAvatar,
  },
  setup(props) {
    const state = reactive({});
    const methods = {};
    onMounted(() => {});
    return {
      ...toRefs(state),
      ...methods,
    };
  },
};
</script>

<style lang="less" scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 5px 20px;
  height: 38px;

  .login {
    padding-top: 10px;
    cursor: pointer;
    .signin {
      position: relative;
      font-size: 14px;
      left: 8px;
      top: -8px;
      color: #fff;
    }
  }

  .help {
    display: flex;
    justify-content: space-between;
    color: #fff;
    width: 80px;
    span {
      color: #fff;
      font-size: 14px;
      cursor: pointer;
    }
  }
}
</style>
