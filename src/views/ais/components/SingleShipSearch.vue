<template>
  <div class="single-ship">
    <div class="single-ship-type">
      <span class="ship-ship-title">检索类型</span>
      <div>
        <n-radio-group v-model:value="searchTypeSelected" name="radiogroup">
          <n-space>
            <n-radio
              v-for="item in searchTypeOptions"
              :key="item.value"
              :value="item.value"
            >{{ item.label }}</n-radio>
          </n-space>
        </n-radio-group>
        <n-input
          type="text"
          :placeholder="searchTypeSelected"
          v-model:value="searchValue"
          clearable
        >
          <template #prefix>
            <n-icon>
              <Search />
            </n-icon>
          </template>
        </n-input>
      </div>
    </div>
    <div class="single-ship-footer">
      <n-button @click="deleteShip" :disabled="!hasShip">删除</n-button>
      <n-button type="info" @click="updateQuery" :disabled="loading">查询</n-button>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, reactive, computed, toRaw, ref } from "vue";
import { useStore } from "vuex";
import { NInput, NButton, NRadioGroup, NSpace, NRadio, NIcon } from "naive-ui";
import { Search } from '@vicons/ionicons5'
import { getSingleShip } from '@/api/ais'
import { addAisShip } from '@/utils/aisUtils'
import { sleep } from "@/utils/asyncUtils";
import shipImgPath from '@/assets/img/ship-selected.png'
import bus from "@/utils/bus";
import { ShipListType } from './typing'

//船舶类型
interface ShipRadioType {
  label: string;
  value: string;
}
interface ParamsType {
  mmsi: string;
  callSign: string;
  imo: string;
  name: string;
  [key: string]: string, // 字段扩展声明
};
interface MarkOptions {
  iconUrl?: string;
  iconSize?: [number, number];
  iconAnchor?: [number, number];
}

export default defineComponent({
  name: "SingleShipSearch",
  components: { NInput, NButton, Search, NRadioGroup, NSpace, NRadio, NIcon },
  setup() {
    const store = useStore();
    const map = computed(() => store.state.mapOptions.map);
    const aisShipLayer = computed(() => store.state.aisOptions.aisShipLayer);
    const searchTypeOptions = reactive<ShipRadioType[]>([
      {
        value: "mmsi",
        label: "MMSI"
      },
      {
        value: "callSign",
        label: "呼号"
      },
      {
        value: "imo",
        label: "IMO"
      },
      {
        value: "name",
        label: "船名"
      }
    ])
    let searchTypeSelected = ref<string>('mmsi')//已选船舶类型，默认全选
    let searchValue = ref<string>('')//输入框值
    let shipList: ShipListType[]//请求的船舶数据
    let loading = ref<boolean>(false)//加载状态
    let hasShip = ref<boolean>(false)//船只操作事件
    //响应式方法集合
    const methods = {
      //更新过滤查询结果
      async updateQuery() {
        if (searchValue.value.trim() === '') {
          window.$message.warning('请输入查询内容后开始！')
          return
        }
        loading.value = true
        if (hasShip.value) {
          methods.deleteShip()
        }

        const params: ParamsType = {
          mmsi: '',
          callSign: '',
          imo: '',
          name: '',
        }
        params[searchTypeSelected.value] = searchValue.value.trim()
        const records: any = await getSingleShipList(params)//请求数据
        let total = records?.length || 0
        if (total < 1) {
          window.$message.info('暂没有符合条件的船只')
          loading.value = false
          return
        }
        bus.$emit('deleteAllShip')//请求到数据之后，删除之前所有船舶
        bus.$emit('deleteFilterShip')//请求到数据之后，删除之前所有船舶
        // bus.$emit('deleteFilterShip')//请求到数据之后，删除之前所有船舶
        shipList = records || []
        addShip()//绘制船只
        hasShip.value = true
        await sleep(100)
        loading.value = false
      },
      //删除船舶
      deleteShip() {
        if (!hasShip.value) return;
        aisShipLayer.value?.clear()
        store.commit('aisOptions/setTotalShip', null)
        hasShip.value = false
      }
    };
    //加载船只
    function addShip() {
      const Options: MarkOptions = {
        iconUrl: shipImgPath,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      }
      const markers = addAisShip(toRaw(map.value), shipList, toRaw(aisShipLayer.value), Options)
      let totalShip = markers?.length
      store.commit('aisOptions/setTotalShip', totalShip)
      window.$message.success(`查询成功`)
    }
    //请求船舶数据
    function getSingleShipList(params: ParamsType) {
      return new Promise((resolve) => {
        const getShipListPromise = getSingleShip(params);
        getShipListPromise.then(res => {
          console.log(res);
          if (!res || res.success !== true) {
            loading.value = false
            window.$message.error('API接口请求失败')
            return
          };
          const { info } = res
          resolve(info)
        }).catch(e => {
          console.log(e)
          window.$message.error('API接口请求失败')
        })
      })
    }
    return {
      loading,
      hasShip,
      searchTypeOptions,
      searchTypeSelected,
      searchValue,
      ...methods,
    };
  },
});
</script>

<style lang="scss" scoped>
.single-ship {
  .single-ship-type {
    background-color: #fff;
    color: #333;
    padding: 10px 25px;
    cursor: pointer;
    .ship-ship-title {
      display: block;
      margin-bottom: 8px;
      font-weight: 700;
    }
    .n-input {
      margin-top: 20px;
    }
  }
  .single-ship-footer {
    display: flex;
    justify-content: space-around;
    align-items: center;
    background-color: #fff;
    height: 48px;
    padding: 10px 60px;
    .n-button {
      width: 84px;
    }
    .filter-footer-delete {
      cursor: pointer;
      color: rgb(51, 255, 0);
    }
  }
}
</style>
