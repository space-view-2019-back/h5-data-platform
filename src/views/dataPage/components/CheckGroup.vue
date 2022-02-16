<script setup lang="ts">
// 多选框组 包含全选 反选基本功能
import { ref } from "vue";
import { NSpace, NCheckbox, NCheckboxGroup } from "naive-ui";
// 筛选条件

// 多选框参数
interface checkBoxType {
  value: string | number;
  label?: string | undefined;
}
const screens = ref<(string | number)[]>([]);

const props = defineProps({
  // 多选框选项
  screensItem: {
    type: Array as () => checkBoxType[],
    default: [],
  },
  // 多选框是横向还是纵向排列
  direction: {
    type: Boolean as () => boolean,
    default: false,
  },
});
// 向父组件传递当前值
const emit = defineEmits<{
  (e: "getValue", result: (number | string)[]): void;
}>();
// 是否部分选中
const indeterminate = ref<boolean>(false);
const screensValue = ref<boolean>(false);
const changeScreen = (e: (string | number)[]) => {
  if (e.length === props.screensItem.length) {
    indeterminate.value = false;
    screensValue.value = true;
  } else {
    screensValue.value = false;
    if (e.length > 0) {
      indeterminate.value = true;
    } else {
      indeterminate.value = false;
    }
  }
  emit("getValue", e);
};
// 全选/反选事件
const allCheck = (e: boolean) => {
  indeterminate.value = false;
  if (e) {
    screens.value = props.screensItem.map((v) => v.value);
  } else {
    screens.value = [];
  }
  emit("getValue", screens.value);
};
</script>
<template>
  <n-checkbox
    v-model:checked="screensValue"
    :indeterminate="indeterminate"
    @update:checked="allCheck"
    class="all-select"
  >全选框</n-checkbox>
  <n-checkbox-group v-model:value="screens" @update:value="changeScreen">
    <n-space vertical>
      <template v-for="(item, index) in props.screensItem" :key="index">
        <n-checkbox :value="item.value" :label="item.label" />
      </template>
    </n-space>
  </n-checkbox-group>
</template>
<style lang="scss" scoped>
.all-select {
  margin: 10px;
}
.n-space {
  height: 100px;
}
</style>
