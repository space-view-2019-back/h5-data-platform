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

<script>
import { reactive, onBeforeMount, onBeforeUnmount, computed, toRaw, ref } from "vue";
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

export default {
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
    //船舶类型可选列表
    const shipTypeOptions = reactive([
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
    let shipStatusSelected = ref(['staticShip', 'movingShip'])
    //已选船舶尺寸范围，默认全选
    let shipLengthRange = ref([0, 500])
    //请求的船舶数据
    let shipList = []
    //地图对象
    let map = null
    //船舶图层数据
    let aisShipLayer = null
    //加载状态
    let loading = ref(false)
    //船只操作事件
    let hasShip = ref(false)
    //响应式方法集合
    const methods = {
      //更新过滤查询结果
      async updateQuery() {
        loading.value = true
        bus.$emit('deleteAllShip')//删除所有船舶
        methods.deleteAllFilterShip()
        const shipTypeReclass = shipReclass(toRaw(shipTypeSelected.value))
        const params = {
          shipType: shipTypeReclass,
          shipLength: toRaw(shipLengthRange.value),
          shipStatus: toRaw(shipStatusSelected.value)
        }
        console.log(JSON.stringify(params))
        const { records, total } = await getFilterShipList(params)//请求数据
        if (total < 1) {
          window.$message.info('暂没有符合条件的船只')
          loading.value = false
          return
        }
        shipList = records || []
        console.log(shipList);
        await sleep(100)
        addShip(total)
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
      initMap()
      const Options = {
        iconUrl: shipImgPath
      }
      if (shipList.length < 1) {
        window.$message.warning('没有船舶数据')
        loading.value = false
        return
      }
      const markers = addAisShip(toRaw(map.value), shipList, aisShipLayer.value, Options)
      let totalShip = markers?.length
      store.commit('aisOptions/setTotalShip', totalShip)
      window.$message.success(`船舶过滤成功`)
    }
    //初始化地图，加载多次加载数据只执行一次
    function initMap() {
      if (!map) {
        map = computed(() => store.state.mapOptions.map)
        aisShipLayer = computed(() => store.state.aisOptions.aisShipLayer)
      }
    }
    //过滤船舶数据
    function getFilterShipList(params) {
      return new Promise((resolve) => {
        const getShipListPromise = getShipList(params)
        getShipListPromise.then(res => {
          const { code, data } = res
          if (code !== 200) {
            loading.value = false
            window.$message.console('数据更新失败')
            return
          };
          const { records, total } = data
          console.log({ records, total })
          resolve({ records, total })
        }).catch(e => console.log(e))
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
};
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
