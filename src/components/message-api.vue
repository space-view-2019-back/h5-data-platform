<template>
  <div></div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { useMessage } from "naive-ui";

export default defineComponent({
  setup() {
    window.$message = useMessage();
    /* 其他组件内用法如下 */
    // window.$message.success("success message");
    // window.$message.error('error message')
    // window.$message.warning('warning messsage')
    // window.$message.info('info messsage')
  },
});
</script>