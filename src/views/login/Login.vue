<template>
  <div id="login-page">
    <div class="backgroung-img">
      <img :src="leftImgUrl" />
    </div>
    <n-modal :mask-closable="false" :show="true">
      <n-card class="login-page__card">
        <div class="login-header">
          <span class="login-title">{{ isName ? "用户名" : "手机" }}登录</span>
          <span class="login-tip">
            没有帐号？
            <n-button type="text" class="zhuce" @click="toRegister">立刻注册</n-button>
          </span>
        </div>
        <!-- 手机登录 -->
        <n-form :model="loginForm" :rules="phoneRules" ref="phoneFormRef" v-if="!isName">
          <n-form-item path="mobile">
            <n-input
              v-model:value="loginForm.mobile"
              size="large"
              placeholder="手机号"
              clearable
            >
              <template #prefix>
                <n-icon>
                  <PhonePortraitOutline />
                </n-icon>
              </template>
            </n-input>
          </n-form-item>
          <n-form-item path="smsCode" ref="smsField">
            <n-input
              v-model:value="loginForm.smsCode"
              size="large"
              placeholder="验证码"
              clearable
            ></n-input>
            <n-button
              class="sms-button"
              @click="getVerificationCode"
              :disabled="isCodeSent"
            >
              <span v-if="isCodeSent">{{ count }}s后重新获取</span>
              <span v-else>获取验证码</span>
            </n-button>
          </n-form-item>
          <div class="footer-button">
            <n-button class="login-button" @click="loginBySms" color="#00BFBF">
              登录
            </n-button>
          </div>
        </n-form>
        <!-- 用户名登录 -->
        <n-form :model="loginForm" :rules="userRules" ref="userFormRef" v-if="isName">
          <n-form-item path="username">
            <n-input
              v-model:value="loginForm.username"
              size="large"
              placeholder="用户名"
              clearable
            >
              <template #prefix>
                <n-icon>
                  <PersonOutline />
                </n-icon>
              </template>
            </n-input>
          </n-form-item>
          <n-form-item path="password">
            <n-input
              v-model:value="loginForm.password"
              type="password"
              show-password-on="mousedown"
              size="large"
              placeholder="密码"
              clearable
            >
              <template #prefix>
                <n-icon>
                  <LockClosed />
                </n-icon>
              </template>
            </n-input>
          </n-form-item>
          <div class="footer-button">
            <n-button class="login-button" @click="loginByUser" color="#00BFBF">
              登录
            </n-button>
          </div>
        </n-form>
        <div class="toggle-login">
          <n-button type="text" @click="changTab">
            <n-icon size="22" color="#6874AD">
              <PhonePortraitOutline v-if="isName" />
              <PersonOutline v-else />
            </n-icon>
            <span class="toggle-login-text">
              {{ isName ? " 使用手机登陆" : " 使用用户名登陆" }}
            </span>
          </n-button>
        </div>
      </n-card>
    </n-modal>
  </div>
</template>

<script>
import { reactive, toRefs, defineComponent, onMounted, onBeforeUnmount } from "vue";
import { NForm, NFormItem, NInput, NButton, NIcon, NModal, NCard } from "naive-ui";
import backgroundImage from "@/assets/img/GEOEYE.jpg";
import { PhonePortraitOutline, LockClosed, PersonOutline } from "@vicons/ionicons5";
import { phoneRules, userRules } from "@/utils/validate";
import { setSessionToken } from "@/utils/auth";
import router from "@/router";
import { sendSms, smsLogin, userLogin } from "@/api/login";

export default defineComponent({
  name: "Login",
  components: {
    NForm,
    NFormItem,
    NInput,
    NButton,
    NIcon,
    PhonePortraitOutline,
    LockClosed,
    NModal,
    NCard,
    PersonOutline,
  },
  setup() {
    const state = reactive({
      isCodeSent: false,
      count: "",
      timer: null,
      leftImgUrl: backgroundImage,
      phoneFormRef: null,
      userFormRef: null,
      loginForm: {
        mobile: "",
        smsCode: "",
        username: "",
        password: "",
      },
      phoneRules, //手机登录表单验证对象
      userRules, //用户名登录表单验证对象
      isName: false, // 是否使用用户名登录
      isShowPwd: false,
      isLogin: false, // 是否在登陆状态
      registerForm: {},
    });
    const methods = {
      /**
       * 发送验证码
       */
      async getVerificationCode() {
        const { mobile } = state.loginForm;
        const res = await sendSms({ mobile, type: "1" });
        try {
          if (res.success) {
            window.$message.success("验证码发送成功");
            if (!state.timer) {
              state.count = 60;
              state.isCodeSent = true;
              state.timer = setInterval(() => {
                if (state.count > 0 && state.count <= 60) {
                  state.count--;
                } else {
                  state.isCodeSent = false;
                  console.log(state.isCodeSent);
                  clearInterval(state.timer);
                  state.timer = null;
                }
              }, 1000);
            }
          } else if (res.code === "99999") {
            window.$message.warning("验证码已发送，请稍后再试");
          }
        } catch (error) {
          window.$message.error("验证码发送失败，请稍后再试");
          console.log(error);
        }
      },
      //验证码登录
      loginBySms() {
        state.phoneFormRef?.validate(async (errors) => {
          if (!errors) {
            try {
              const res = await smsLogin({
                mobile: state.loginForm.mobile.trim(),
                smsCode: state.loginForm.smsCode,
                grant_type: "sms_code",
                client_id: "platform",
                client_secret: "plat_secret",
              });
              if (res.success) {
                window.$message.success("登录成功");
                state.isLogin = true;
                setSessionToken(res.info.token);
                await router.push({ path: "/search" });
              } else {
                window.$message.warning(res?.msg);
              }
            } catch (error) {
              window.$message.error("验证失败，请重试");
            }
          } else {
            window.$message.error("输入不合法！");
          }
        });
      },
      //用户登录
      loginByUser() {
        state.userFormRef?.validate(async (errors) => {
          if (!errors) {
            try {
              const res = await userLogin({
                username: state.loginForm.username.trim(),
                password: state.loginForm.password,
                grant_type: "password",
                client_id: "platform",
                client_secret: "plat_secret",
              });
              if (res.success) {
                window.$message.success("登录成功");
                state.isLogin = true;
                setSessionToken(res.info.token);
                await router.push({ path: "/search" });
              } else {
                window.$message.warning(res?.msg);
              }
            } catch (error) {
              window.$message.error("验证失败，请重试");
            }
          } else {
            window.$message.error("输入不合法！");
          }
        });
      },
      changTab() {
        state.loginForm.mobile = "";
        state.loginForm.smsCode = "";
        state.loginForm.username = "";
        state.loginForm.password = "";
        state.isName = !state.isName;
      },
      toRegister() {
        router.push({ path: "/register" });
      },
      //绑定回车监听事件
      keyDown(e) {
        if (e.keyCode == 13) {
          if (state.isName) {
            methods.loginByUser();
          } else {
            methods.loginBySms();
          }
        }
      },
    };
    onMounted(() => {
      window.addEventListener("keydown", methods.keyDown);
    });
    onBeforeUnmount(() => {
      window.removeEventListener("keydown", methods.keyDown);
    });
    return {
      ...toRefs(state),
      ...methods,
    };
  },
});
</script>

<style lang="scss" scoped>
#login-page {
  width: 100%;
  height: 100vh;
  overflow: hidden;
}
.backgroung-img {
  height: 100%;
  width: 100%;
  img {
    width: 100%;
    height: 100%;
    overflow: hidden;
    object-fit: cover;
  }
}
.login-page__card {
  margin-top: 26vh;
  padding: 10px 40px 0;
  width: 500px;
  height: 360px;
  box-shadow: 0 2px 12px 0 rgb(0 0 0 / 10%);
  .login-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    .login-title {
      font-size: 20px;
      font-weight: bold;
    }
    .zhuce {
      padding: 0;
      color: #6874ad;
      // background-color:#e2e2e2;
    }
  }
  .n-form-item {
    margin-bottom: 5px;
  }
  .sms-button {
    height: 40px;
    margin-left: 10px;
  }
  .footer-button {
    margin-top: 30px;
    // display: flex;
    // align-items: center;
    // justify-content: space-around;
    .register-button {
      width: 100%;
      height: 40px;
    }
    .login-button {
      width: 100%;
      height: 40px;
    }
  }
  .toggle-login {
    margin-top: 20px;
    text-align: center;
    .toggle-login-text {
      color: #6874ad;
    }
  }
}
</style>
