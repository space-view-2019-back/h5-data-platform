<template>
  <div id="login-page">
    <div class="backgroung-img">
      <img :src="leftImgUrl" />
    </div>
    <n-modal :mask-closable="false" :show="true">
      <n-card class="login-page__card">
        <div class="login-header">
          <span class="login-title">用户注册</span>
          <span class="login-tip">
            已有账号？
            <n-button type="text" class="zhuce" @click="toLogin">立刻登录</n-button>
          </span>
        </div>
        <n-form :model="registerForm" :rules="registerRules" ref="registerFormRef">
          <n-form-item path="username">
            <n-input v-model:value="registerForm.username" size="large" placeholder="用户名" clearable>
              <template #prefix>
                <n-icon>
                  <Person />
                </n-icon>
              </template>
            </n-input>
          </n-form-item>
          <n-form-item path="mobile">
            <n-input v-model:value="registerForm.mobile" size="large" placeholder="手机号" clearable>
              <template #prefix>
                <n-icon>
                  <PhonePortraitOutline />
                </n-icon>
              </template>
            </n-input>
          </n-form-item>
          <n-form-item path="password">
            <n-input
              v-model:value="registerForm.password"
              type="password"
              show-password-on="mousedown"
              size="large"
              placeholder="密码"
              @input="handlePasswordInput"
              clearable
            >
              <template #prefix>
                <n-icon>
                  <LockClosed />
                </n-icon>
              </template>
            </n-input>
          </n-form-item>
          <n-form-item path="rePassword" ref="rPasswordFormItemRef">
            <n-input
              v-model:value="registerForm.rePassword"
              type="password"
              show-password-on="mousedown"
              size="large"
              placeholder="重复密码"
              clearable
            >
              <template #prefix>
                <n-icon>
                  <LockClosed />
                </n-icon>
              </template>
            </n-input>
          </n-form-item>
          <n-form-item path="smsCode" ref="smsField">
            <n-input v-model:value="registerForm.smsCode" size="large" placeholder="验证码" clearable></n-input>
            <n-button class="sms-button" @click="getVerificationCode" :disabled="isCodeSent">
              <span v-if="isCodeSent">{{ count }}s后重新获取</span>
              <span v-else>获取验证码</span>
            </n-button>
          </n-form-item>
          <div class="footer-button">
            <n-button class="login-button" @click="registerUser" color="#00BFBF">注册</n-button>
          </div>
        </n-form>
      </n-card>
    </n-modal>
  </div>
</template>

<script>
import { reactive, toRefs, ref } from "vue";
import { NForm, NFormItem, NInput, NButton, NIcon, NModal, NCard } from "naive-ui";
import backgroundImage from '@/assets/img/GEOEYE.jpg'
import { PhonePortraitOutline, LockClosed, Person } from '@vicons/ionicons5'
import { registerRules } from '@/utils/validate.ts'
import router from '@/router';
import { sendSms, register } from '@/api/login'

export default {
  name: "Register",
  components: { NForm, NFormItem, NInput, NButton, NIcon, Person, PhonePortraitOutline, LockClosed, NModal, NCard },
  setup() {
    const rPasswordFormItemRef = ref(null);
    const state = reactive({
      registerForm: {
        mobile: '',
        smsCode: '',
        username: '',
        password: '',
        rePassword: '',
      },
      registerFormRef: null,
      isCodeSent: false,
      count: "",
      timer: null,
      leftImgUrl: backgroundImage,
      isShowPwd: false,
      isLogin: true,// 是否在登陆
      registerRules: {
        ...registerRules,
        rePassword: [
          {
            required: true,
            message: "请再次输入密码",
            trigger: ["input", "blur"]
          },
          {
            validator: validatePasswordStartWith,
            message: "两次密码输入不一致",
            trigger: "input"
          },
          {
            validator: validatePasswordSame,
            message: "两次密码输入不一致",
            trigger: ["blur", "password-input"]
          }
        ]
      },
    })
    const methods = {
      //跳转到登录
      toLogin() {
        router.push({ path: '/login' })
      },
      //密码输入事件
      handlePasswordInput() {
        if (state.registerForm.rePassword) {
          rPasswordFormItemRef.value?.validate({ trigger: "password-input" });
        }
      },

      //发送验证码
      async getVerificationCode() {
        const { mobile } = state.registerForm;
        const res = await sendSms({ mobile, type: '2' });
        console.log(res);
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
          } else {
            window.$message.warning(res?.msg);
          }
        } catch (error) {
          window.$message.error("验证码发送失败，请稍后再试");
          console.log(error);
        }
      },
      // 注册
      registerUser() {
        state.registerFormRef?.validate(async (errors) => {
          if (!errors) {
            debugger
            const res = await register(state.registerForm);
            if (res?.status) {
              window.$message.success("注册成功");
              // localStorage.setItem("userInfo", JSON.stringify(res.info));
              setTimeout(() => {
                router.push({ path: '/login' })
              }, 500);
            } else {
              window.$message.error(res?.msg);
            }
          } else {
            window.$message.error("输入不合法！");
          }
        });
      },
      resetForm() {
        state.registerForm.mobile = '';
        state.registerForm.smsCode = '';
        state.registerForm.username = '';
        state.registerForm.password = '';
      },

    };
    function validatePasswordStartWith(rule, value) {
      return !!state.registerForm.password && state.registerForm.password.startsWith(value) && state.registerForm.password.length >= value.length;
    }
    function validatePasswordSame(rule, value) {
      return value === state.registerForm.password;
    }
    return {
      rPasswordFormItemRef,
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
  padding: 10px 40px 0;
  width: 500px;
  height: 500px;
  box-shadow: 0 2px 12px 0 rgb(0 0 0 / 10%);
  .login-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    .login-title {
      font-size: 22px;
      font-weight: bold;
    }
    .zhuce {
      padding: 0;
      color: #6874ad;
    }
  }
  .n-form-item {
    margin-bottom: 2px;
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
  }
}
</style>
