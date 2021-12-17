<template>
  <div class="filter-panel">
    <div class="filter-content">
      <div class="product-type">
        <span>数据类型选择</span>
        <div>
          <n-cascader
            v-model:value="productType"
            placeholder="数据类型选择"
            expand-trigger="click"
            :options="productOptions"
            @update:value="handleProductType"
            :multiple="false"
          />
        </div>
      </div>
      <div class="image-type">
        <span>影像类型选择</span>
        <div>
          <n-cascader
            v-model:value="imageType"
            placeholder="影像类型选择"
            expand-trigger="click"
            :options="imageOptions"
            @update:value="handleImageType"
            :multiple="true"
          />
        </div>
      </div>
      <div class="max-gsd">
        <span>分辨率选择</span>
        <div>
          <n-cascader
            v-model:value="gsdType"
            placeholder="分辨率选择"
            expand-trigger="click"
            :options="gsdOptions"
            @update:value="handleGsdType"
            :multiple="false"
          />
        </div>
      </div>
      <div class="date-range">
        <label for="">日期范围</label>
        <div>
          <n-date-picker v-model:value="dateRange" type="daterange" clearable />
        </div>
      </div>
      <div class="cloud-cover">
        <span>云覆盖率： &lt;{{ cloudCover }}%</span>
        <div>
          <n-slider v-model:value="cloudCover" :step="1" />
        </div>
      </div>
      <div class="area-off-nadir">
        <span>Area Off Nadir： &lt;{{ nadirValue }}°</span>
        <div>
          <n-slider v-model:value="nadirValue" :step="1" :max="90" />
        </div>
      </div>
      <div class="sun-elevation">
        <span>太阳高度角:>{{ sunElevation }}°</span>
        <div>
          <n-slider v-model:value="sunElevation" :step="1" :max="90" />
        </div>
      </div>
      <div class="auto-selection">
        <span>自动选择</span>
        <div>
          <div>
            <n-radio
              :checked="checkedValue === 'bestCurrent'"
              @change="handleAutoChange"
              value="bestCurrent"
              name="auto-select"
            >
              最新影像
            </n-radio>
            <div class="tooltip">
              <n-tooltip trigger="hover">
                <template #trigger>
                  <n-icon size="20">
                    <svg
                      t="1639634702300"
                      class="icon"
                      viewBox="0 0 1024 1024"
                      version="1.1"
                      xmlns="http://www.w3.org/2000/svg"
                      p-id="2272"
                      width="200"
                      height="200"
                    >
                      <path
                        d="M512 0C229.2 0 0 229.2 0 512s229.2 512 512 512 512-229.2 512-512S794.8 0 512 0z m316.8 828.8c-41.2 41.2-89.1 73.5-142.4 96C631.2 948.2 572.5 960 512 960s-119.2-11.8-174.4-35.2c-53.3-22.6-101.3-54.9-142.4-96-41.2-41.2-73.5-89.1-96-142.4C75.8 631.2 64 572.5 64 512s11.8-119.2 35.2-174.4c22.6-53.3 54.9-101.3 96-142.4 41.2-41.2 89.1-73.5 142.4-96C392.8 75.8 451.5 64 512 64s119.2 11.8 174.4 35.2c53.3 22.6 101.3 54.9 142.4 96 41.2 41.2 73.5 89.1 96 142.4C948.2 392.8 960 451.5 960 512s-11.8 119.2-35.2 174.4c-22.5 53.3-54.8 101.2-96 142.4z"
                        p-id="2273"
                        fill="#707070"
                      ></path>
                      <path
                        d="M512 321c-17.7 0-32 14.3-32 32v416c0 17.7 14.3 32 32 32s32-14.3 32-32V353c0-17.7-14.3-32-32-32zM512 192.5c-17.7 0-32 14.3-32 32v1c0 17.7 14.3 32 32 32s32-14.3 32-32v-1c0-17.7-14.3-32-32-32z"
                        p-id="2274"
                        fill="#707070"
                      ></path>
                    </svg>
                  </n-icon>
                </template>
                选择为感兴趣区域提供唯一覆盖范围的最新图像
              </n-tooltip>
            </div>
          </div>
          <div>
            <n-radio
              :checked="checkedValue === 'bestCover'"
              @change="handleAutoChange"
              value="bestCover"
              name="auto-select"
            >
              最少覆盖
            </n-radio>
            <div class="tooltip">
              <n-tooltip trigger="hover">
                <template #trigger>
                  <n-icon size="20">
                    <svg
                      t="1639634702300"
                      class="icon"
                      viewBox="0 0 1024 1024"
                      version="1.1"
                      xmlns="http://www.w3.org/2000/svg"
                      p-id="2272"
                      width="200"
                      height="200"
                    >
                      <path
                        d="M512 0C229.2 0 0 229.2 0 512s229.2 512 512 512 512-229.2 512-512S794.8 0 512 0z m316.8 828.8c-41.2 41.2-89.1 73.5-142.4 96C631.2 948.2 572.5 960 512 960s-119.2-11.8-174.4-35.2c-53.3-22.6-101.3-54.9-142.4-96-41.2-41.2-73.5-89.1-96-142.4C75.8 631.2 64 572.5 64 512s11.8-119.2 35.2-174.4c22.6-53.3 54.9-101.3 96-142.4 41.2-41.2 89.1-73.5 142.4-96C392.8 75.8 451.5 64 512 64s119.2 11.8 174.4 35.2c53.3 22.6 101.3 54.9 142.4 96 41.2 41.2 73.5 89.1 96 142.4C948.2 392.8 960 451.5 960 512s-11.8 119.2-35.2 174.4c-22.5 53.3-54.8 101.2-96 142.4z"
                        p-id="2273"
                        fill="#707070"
                      ></path>
                      <path
                        d="M512 321c-17.7 0-32 14.3-32 32v416c0 17.7 14.3 32 32 32s32-14.3 32-32V353c0-17.7-14.3-32-32-32zM512 192.5c-17.7 0-32 14.3-32 32v1c0 17.7 14.3 32 32 32s32-14.3 32-32v-1c0-17.7-14.3-32-32-32z"
                        p-id="2274"
                        fill="#707070"
                      ></path>
                    </svg>
                  </n-icon>
                </template>
                选择要覆盖感兴趣区域的最少数量的图像
              </n-tooltip>
            </div>
          </div>
          <div>
            <n-radio
              :checked="checkedValue === 'keepCurrent'"
              @change="handleAutoChange"
              value="keepCurrent"
              name="auto-select"
            >
              保持当前条件
            </n-radio>
            <div class="tooltip">
              <n-tooltip trigger="hover">
                <template #trigger>
                  <n-icon size="20">
                    <svg
                      t="1639634702300"
                      class="icon"
                      viewBox="0 0 1024 1024"
                      version="1.1"
                      xmlns="http://www.w3.org/2000/svg"
                      p-id="2272"
                      width="200"
                      height="200"
                    >
                      <path
                        d="M512 0C229.2 0 0 229.2 0 512s229.2 512 512 512 512-229.2 512-512S794.8 0 512 0z m316.8 828.8c-41.2 41.2-89.1 73.5-142.4 96C631.2 948.2 572.5 960 512 960s-119.2-11.8-174.4-35.2c-53.3-22.6-101.3-54.9-142.4-96-41.2-41.2-73.5-89.1-96-142.4C75.8 631.2 64 572.5 64 512s11.8-119.2 35.2-174.4c22.6-53.3 54.9-101.3 96-142.4 41.2-41.2 89.1-73.5 142.4-96C392.8 75.8 451.5 64 512 64s119.2 11.8 174.4 35.2c53.3 22.6 101.3 54.9 142.4 96 41.2 41.2 73.5 89.1 96 142.4C948.2 392.8 960 451.5 960 512s-11.8 119.2-35.2 174.4c-22.5 53.3-54.8 101.2-96 142.4z"
                        p-id="2273"
                        fill="#707070"
                      ></path>
                      <path
                        d="M512 321c-17.7 0-32 14.3-32 32v416c0 17.7 14.3 32 32 32s32-14.3 32-32V353c0-17.7-14.3-32-32-32zM512 192.5c-17.7 0-32 14.3-32 32v1c0 17.7 14.3 32 32 32s32-14.3 32-32v-1c0-17.7-14.3-32-32-32z"
                        p-id="2274"
                        fill="#707070"
                      ></path>
                    </svg>
                  </n-icon>
                </template>
                保持当前过滤条件不变
              </n-tooltip>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="filter-footer">
      <n-button strong secondary round type="primary">更新查询结果</n-button>
    </div>
  </div>
</template>

<script>
import { reactive, onMounted, toRefs } from "vue";
import {
  NIcon,
  NInput,
  NDatePicker,
  NCascader,
  NSlider,
  NRadio,
  NTooltip,
  NButton,
} from "naive-ui";

export default {
  name: "FilterPanel",
  components: {
    NIcon,
    NInput,
    NDatePicker,
    NCascader,
    NSlider,
    NRadio,
    NTooltip,
    NButton,
  },
  setup(props) {
    const state = reactive({
      dataType: "",
      productType: "",
      imageType: "",
      gsdType: "any",
      productOptions: [
        {
          value: "coreImagery",
          label: "Core Imagery",
          disabled: false,
        },
        {
          value: "inTrackStereo",
          label: "In Track Stereo",
          disabled: false,
        },
        {
          value: "mosaicProducts",
          label: "Mosaic Products",
          disabled: false,
        },
      ],
      imageOptions: [
        {
          value: "pan",
          label: "PAN",
          disabled: false,
        },
        {
          value: "bands4",
          label: "4-BANDS",
          disabled: false,
        },
        {
          value: "bands8",
          label: "8-BANDS",
          disabled: false,
        },
      ],
      gsdOptions: [
        {
          value: "any",
          label: "任意分辨率",
          disabled: false,
        },
        {
          value: "lt40",
          label: "小于0.4米",
          disabled: false,
        },
        {
          value: "lt60",
          label: "小于0.6米",
          disabled: false,
        },
      ],
      dateRange: [1183135260000, Date.now()],
      cloudCover: 30,
      nadirValue: 35,
      sunElevation: 0,
      checkedValue: "keepCurrent",
    });
    const methods = {
      handleProductType(args) {
        console.log(args);
      },
      handleImageType(args) {
        console.log(args);
      },
      handleGsdType(args) {
        console.log(args);
      },
      handleAutoChange(e) {
        state.checkedValue = e.target.value;
        console.log(state.checkedValue);
      },
    };
    onMounted(() => {});
    return {
      ...toRefs(state),
      ...methods,
    };
  },
};
</script>

<style lang="less" scoped>
.filter-content {
  background-color: #fff;
  padding: 18px 15px;
  .product-type,
  .image-type,
  .max-gsd,
  .date-range {
    padding: 0px 0px;
    cursor: pointer;
    height: 60px;
  }
  .cloud-cover,
  .area-off-nadir,
  .sun-elevation {
    padding: 5px 0px;
    cursor: pointer;
    height: 50px;
  }
  .auto-selection {
    div {
      position: relative;
      cursor: pointer;
      padding: 5px 0 0 0;
    }
    .tooltip {
      display: inline-block;
      position: absolute;
      right: 20px;
      bottom: 0;
    }
  }
}
.filter-footer {
  height: 48px;
  background-color: rgba(0, 0, 0, 0.719);
  display: flex;
  justify-content: center;
  align-items: center;
  .n-button {
    color: #fff;
    font-size: 16px;
    width: 200px;
    background-color: rgb(56, 56, 56);
  }
  .n-button:hover {
    width: 200px;
    background-color: rgb(29, 29, 29);
  }
}
</style>
