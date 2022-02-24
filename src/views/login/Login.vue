<template>
  <n-modal :mask-closable="false" :show="true">
    <n-card class="login-page__card">
      <h3 class="login-page__title">登录</h3>
      <n-form :model="form" :rules="loginRules" ref="formRef">
        <n-form-item path="username">
          <n-input v-model:value="form.username" placeholder="用户名" clearable>
            <template #prefix>
              <n-icon>
                <Person />
              </n-icon>
            </template>
          </n-input>
        </n-form-item>
        <n-form-item path="password">
          <n-input
            v-model:value="form.password"
            placeholder="密码"
            type="password"
            show-password-on="mousedown"
            clearable
          >
            <template #prefix>
              <n-icon>
                <LockClosed />
              </n-icon>
            </template>
          </n-input>
        </n-form-item>
        <n-form-item class="bufferFooter">
          <n-button @click="reset">重置</n-button>
          <n-button color="#00BFBF" @click="submit">登录</n-button>
        </n-form-item>
      </n-form>
    </n-card>
  </n-modal>
</template>

<script>
import { reactive, toRefs } from "vue";
import { NCard, NForm, NFormItem, NInput, NButton, NModal, NIcon } from "naive-ui";
import { Person, LockClosed } from '@vicons/ionicons5'
import { loginRules } from '@/utils/validate.ts'
import router from '@/router';

export default {
  name: "NavBar",
  components: {
    NCard, NForm, NFormItem, NInput, NButton, NModal, Person, NIcon, LockClosed
  },
  setup() {
    const state = reactive({
      form: {
        username: 'admin',
        password: '123456',
      },
      formRef: null,
      loginRules,
    });
    const methods = {
      reset() {
        state.form.username = ''
        state.form.password = ''
      },
      submit() {
        state.formRef.validate((errors) => {
          if (!errors) {
            window.sessionStorage.setItem('token', '测试用户')
            router.push({ path: '/' })
            // window.$message.success("登录成功！");
          } else {
            window.$message.error("输入不合法！");
          }
        });
      }
    };
    return {
      ...toRefs(state),
      ...methods,
    };
  },
};
</script>

<style lang="scss" scoped>
.login-page__card {
  margin-top: 26vh;
  padding: 10px 50px 0;
  width: 500px;
  height: 275px;
  box-shadow: 0 2px 12px 0 rgb(0 0 0 / 10%);
}
.login-page__title {
  text-align: center;
  font-size: 22px;
  font-weight: bold;
}
</style>