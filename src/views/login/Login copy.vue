<template>
  <div id="login-page">
    <div class="backgroung-img">
      <img :src="leftImgUrl" />
    </div>
    <n-modal :mask-closable="false" :show="true">
      <n-card class="login-page__card">
        <h3 class="login-page__title">手机登录</h3>
        <!-- 手机登录 -->
        <n-form :model="loginForm" :rules="validateRules" ref="formRef" v-if="!isName">
          <n-form-item path="mobile">
            <n-input v-model:value="loginForm.mobile" size="large" placeholder="手机号" clearable>
              <template #prefix>
                <n-icon>
                  <PhonePortraitOutline />
                </n-icon>
              </template>
            </n-input>
          </n-form-item>
          <n-form-item path="verifyCode" ref="smsField">
            <n-input v-model:value="loginForm.verifyCode" size="large" placeholder="验证码" clearable></n-input>
            <n-button class="sms-button" @click="getVerificationCode" :disabled="isCodeSent">
              <span v-if="isCodeSent">{{ count }}s后重新获取</span>
              <span v-else>获取验证码</span>
            </n-button>
          </n-form-item>
          <div class="footer-button">
            <n-button class="register-button" @click="toRegister">注册</n-button>
            <n-button class="login-button" @click="loginBySms" color="#00BFBF">登录</n-button>
          </div>
        </n-form>
        <!-- 用户名登录 -->
        <n-form :model="loginForm" :rules="validateRules" ref="formRef" v-else>
          <n-form-item path="mobile">
            <n-input v-model:value="loginForm.mobile" size="large" placeholder="手机号" clearable>
              <template #prefix>
                <n-icon>
                  <PhonePortraitOutline />
                </n-icon>
              </template>
            </n-input>
          </n-form-item>
          <n-form-item path="verifyCode" ref="smsField">
            <n-input v-model:value="loginForm.verifyCode" size="large" placeholder="验证码" clearable></n-input>
            <n-button class="sms-button" @click="getVerificationCode" :disabled="isCodeSent">
              <span v-if="isCodeSent">{{ count }}s后重新获取</span>
              <span v-else>获取验证码</span>
            </n-button>
          </n-form-item>
          <div class="footer-button">
            <n-button class="register-button" @click="toRegister">注册</n-button>
            <n-button class="login-button" @click="loginBySms" color="#00BFBF">登录</n-button>
          </div>
        </n-form>
        <!-- <div v-if="isLogin">
          <n-button type="text" @click="changTab">{{ isName ? "使用手机登陆" : "使用用户名登陆" }}</n-button>
        </div>-->
      </n-card>
    </n-modal>
  </div>
</template>

<script>
import { reactive, toRefs } from "vue";
import { NForm, NFormItem, NInput, NButton, NIcon, NModal, NCard } from "naive-ui";
import backgroundImage from '@/assets/img/GEOEYE.jpg'
import { PhonePortraitOutline, LockClosed } from '@vicons/ionicons5'
import { validateRules } from '@/utils/validate.ts'


export default {
  name: "Login",
  components: { NForm, NFormItem, NInput, NButton, NIcon, PhonePortraitOutline, LockClosed, NModal, NCard },
  setup() {
    const state = reactive({
      isCodeSent: false,
      count: "",
      timer: null,
      leftImgUrl: backgroundImage,
      loginForm: {
        mobile: '',
        verifyCode: '',
      },
      validateRules,//表单验证对象
      isName: false, // 是否使用用户名注册
      isShowPwd: false,
      isLogin: true,// 是否在登陆
      registerForm: {},
    })
    const methods = {
      /**
      * 发送验证码
      */
      async getVerificationCode() {
        const { mobile } = state.loginForm;
        const res = await sendSms({ mobile, smsType: "1" });
        try {
          if (res.status) {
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
          } else {
          }
        } catch (error) {
          console.log(error);
        }
      },
      /**
       * 验证码登录
       */
      async loginBySms() {
        const { mobile } = this.loginForm;
        try {
          const res = await doSmsLogin({
            mobile,
            verificationCode: this.loginForm.verifyCode,
          });

          if (!res.status) {
            window.$message.warning(res.msg);
            return;
          } else {
            window.$message.success("登录成功");
            window.localStorage.userInfo = JSON.stringify(res.info);
            router.push({ path: '/' })
          }
        } catch (error) {
          window.$message.error("验证码有误，请重新输入");
        }
      },
      register() {
        window.$message.warning("暂未开放对外注册");
      },

      changTab() {
        state.loginForm = {};
        state.$refs.loginForm?.resetFields();
        state.isName = !state.isName;
      },
      reset() {
        state.$refs.loginForm?.resetFields();
      },
      resetRegister() {
        state.$refs.registerForm?.resetFields();
      },
      // 用户名登陆
      loginFun() {
        this.$refs.loginForm.validate(async (valid) => {
          if (valid) {
            const res = await login(this.loginForm);
            if (res?.status) {
              window.localStorage.userInfo = JSON.stringify(res.info);
              this.$router.push("/");
            } else {
              this.$message.error(res?.msg);
            }
          } else return false;
        });
      },
      toRegister() {
        this.$message.warning({
          message: "暂未开放对外注册",
          type: "warning",
        });
        // 注册
        // this.isLogin = false;
        // this.resetRegister();
      },
    };
    return {
      ...toRefs(state),
      ...methods,
    };
  },
};
</script>

<style lang="scss" scoped>
#login-page {
  width: 100%;
  height: 100vh;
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
  padding: 10px 50px 0;
  width: 500px;
  height: 315px;
  box-shadow: 0 2px 12px 0 rgb(0 0 0 / 10%);
  background-color: #f2f2f2;
  .login-page__title {
    text-align: center;
    font-size: 22px;
    font-weight: bold;
  }
  .sms-button {
    height: 40px;
    margin-left: 10px;
  }
  .footer-button {
    margin-top: 40px;
    display: flex;
    align-items: center;
    justify-content: space-around;
    .register-button {
      width: 45%;
      height: 40px;
    }
    .login-button {
      width: 45%;
      height: 40px;
    }
  }
}
</style>
