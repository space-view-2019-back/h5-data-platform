<template>
  <div class="filter-panel">
    <div class="filter-content">
      <div class="ship-type">
        <span class="ship-type-title">船舶类型</span>
        <div>
          <n-checkbox-group v-model:value="shipTypeSelected">
            <n-space item-style="display: flex;" align="center">
              <n-checkbox
                v-for="item in shipTypeOptions"
                :key="item.value"
                :value="item.value"
                :label="item.label"
              />
            </n-space>
          </n-checkbox-group>
        </div>
      </div>
      <n-divider />
      <div class="ship-length">
        <span class="ship-type-title">船舶长度</span>
        <div>
          <n-space justify="space-between" align="center">
            <span>最小值:</span>
            <n-input-number v-model:value="shipLengthRange[0]" :min="0" :max="500" size="small" />
            <span>最大值:</span>
            <n-input-number v-model:value="shipLengthRange[1]" :min="0" :max="500" size="small" />
          </n-space>
          <n-slider v-model:value="shipLengthRange" :step="1" range :min="0" :max="500" />
        </div>
      </div>
      <n-divider />
      <div class="ship-status">
        <span class="ship-type-title">船舶状态</span>
        <div>
          <n-checkbox-group v-model:value="shipStatusSelected">
            <n-space item-style="display: flex;" align="center">
              <n-checkbox value="staticShip" label="静止" />
              <n-checkbox value="movingShip" label="在航" />
            </n-space>
          </n-checkbox-group>
        </div>
      </div>
    </div>
    <div class="filter-footer">
      <n-button @click="deleteAllFilterShip" :disabled="!hasShip">删除数据</n-button>
      <n-button type="info" @click="updateQuery" :disabled="loading">开始过滤</n-button>
    </div>
  </div>
  <n-modal v-model:show="loading" :mask-closable="false">
    <n-card
      style="width: 200px"
      size="small"
      :bordered="false"
      role="dialog"
      aria-modal="true"
    >数据{{ hasShip ? '删除' : '加载' }}中,请稍后...</n-card>
  </n-modal>
</template>

<script lang="ts">
import { defineComponent, reactive, onBeforeMount, onBeforeUnmount, computed, toRaw, ref } from "vue";
import { useStore } from "vuex";
import {
  NIcon,
  NSlider,
  NInputNumber,
  NButton,
  NCheckboxGroup,
  NSpace,
  NCheckbox,
  NModal,
  NCard,
  NDivider,
} from "naive-ui";
import { getShipList } from '@/api/ais'
import { addAisShip, shipReclass } from '@/utils/aisUtils'
import bus from "@/utils/bus";
import { sleep } from "@/utils/asyncUtils";
import shipImgPath from '@/assets/img/ship.png'
import { ShipListType } from './typing'

//船舶类型
interface ShipCheckType {
  label: string;
  value: number;
}
//请求参数类型
interface ParamsType {
  shipType: number[];
  shipLength: number[];
  shipStatus: string[];
}
export default defineComponent({
  name: "FilterShip",
  components: {
    NIcon,
    NSlider,
    NInputNumber,
    NButton,
    NCheckboxGroup,
    NSpace,
    NCheckbox,
    NModal,
    NCard,
    NDivider
  },
  setup() {
    const store = useStore();
    const map = computed(() => store.state.mapOptions.map);
    const aisShipLayer = computed(() => store.state.aisOptions.aisShipLayer);
    const shipTypeOptions = reactive<ShipCheckType[]>([
      {
        label: '地翼',
        value: 20
      }, {
        label: '渔船',
        value: 30
      },
      {
        label: '快艇',
        value: 40
      },
      {
        label: '引航船',
        value: 50
      },
      {
        label: '客船',
        value: 60
      },
      {
        label: '货船',
        value: 70
      },
      {
        label: '油轮',
        value: 80
      },
      {
        label: '其他',
        value: 90
      }
    ]);
    //已选船舶类型，默认全选
    let shipTypeSelected = ref(shipTypeOptions.map(item => item.value))
    //已选船舶状态，默认全选
    let shipStatusSelected = ref<string[]>(['staticShip', 'movingShip'])
    //已选船舶尺寸范围，默认全选
    let shipLengthRange = ref<number[]>([0, 500])
    //请求的船舶数据
    let shipList: ShipListType[]
    //加载状态
    let loading = ref<boolean>(false)
    //当前场景中是否存在船只
    let hasShip = ref<boolean>(false)
    //响应式方法集合
    const methods = {
      //更新过滤查询结果
      async updateQuery() {
        loading.value = true
        methods.deleteAllFilterShip()
        const shipTypeReclass = shipReclass(toRaw(shipTypeSelected.value))
        const params: ParamsType = {
          shipType: shipTypeReclass,
          shipLength: toRaw(shipLengthRange.value),
          shipStatus: toRaw(shipStatusSelected.value)
        }
        const records: any = await getFilterShipList(params)//请求数据
        let total = records?.length || 0
        if (total < 1) {
          window.$message.info('暂没有符合条件的船只')
          loading.value = false
          return
        }
        bus.$emit('deleteAllShip')//请求到数据之后，删除之前所有船舶
        shipList = records || []
        console.log(shipList);
        await sleep(100)
        addShip()
        hasShip.value = true
        loading.value = false
      },
      //删除船舶
      deleteAllFilterShip() {
        if (!hasShip.value) return;
        aisShipLayer.value?.clear()
        store.commit('aisOptions/setTotalShip', null)
        hasShip.value = false
      }
    };
    //加载船只
    function addShip() {
      const Options = {
        iconUrl: shipImgPath
      }
      const markers = addAisShip(toRaw(map.value), shipList, toRaw(aisShipLayer.value), Options)
      let totalShip = markers?.length
      store.commit('aisOptions/setTotalShip', totalShip)
      window.$message.success(`船舶过滤成功`)
    }
    //过滤船舶数据
    function getFilterShipList(params: ParamsType) {
      return new Promise((resolve) => {
        const getShipListPromise = getShipList(params)
        getShipListPromise.then(res => {
          if (!res || res.success !== true) {
            loading.value = false
            window.$message.error('API接口请求失败')
            return
          };
          const { info } = res
          resolve(info)
        }).catch(e => {
          window.$message.error('API接口请求失败')
          console.log(e)
        })
      })
    }
    onBeforeMount(() => {
      bus.$on('deleteFilterShip', methods.deleteAllFilterShip)
    });
    onBeforeUnmount(() => {
      bus.$off('deleteFilterShip', methods.deleteAllFilterShip)
    });
    return {
      loading,
      hasShip,
      shipTypeOptions,
      shipTypeSelected,
      shipStatusSelected,
      shipLengthRange,
      ...methods,
    };
  },
});
</script>

<style lang="scss" scoped>
.filter-content {
  background-color: #fff;
  padding: 0px 15px;
  color: #333;
  padding: 15px 30px 10px 20px;

  .ship-type,
  .ship-length,
  .ship-status {
    .ship-type-title {
      display: block;
      margin-bottom: 8px;
      font-weight: 700;
    }
    cursor: pointer;
    .n-slider {
      margin-top: 8px;
      width: 100%;
    }
    .n-input-number {
      width: 86px;
    }
  }
  .n-divider {
    margin: 14px 0;
  }
  .n-slider {
    --fill-color: #00bfbf !important;
    --dot-border-active: #00bfbf !important;
    --fill-color-hover: #00bfbf !important;
  }
}
.filter-footer {
  display: flex;
  justify-content: space-around;
  align-items: center;
  background-color: #fff;
  height: 48px;
  padding: 10px 60px;
}
</style>
