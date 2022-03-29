<template>
  <div class="single-ship">
    <div class="single-ship-type">
      <h3>检索类型</h3>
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

<script>
import { reactive, computed, toRaw, ref } from "vue";
import { useStore } from "vuex";
import {
  NInput,
  NButton,
  NRadioGroup,
  NSpace,
  NRadio,
  NIcon
} from "naive-ui";
import { Search } from '@vicons/ionicons5'
import { getSingleShip } from '@/api/ais'
import { addSingleShip } from '@/utils/aisUtils'
import { sleep } from "@/utils/asyncUtils";
import shipImgPath from '@/assets/img/ship.png'

export default {
  name: "SingleShipSearch",
  components: {
    NInput,
    NButton,
    Search,
    NRadioGroup,
    NSpace,
    NRadio,
    NIcon
  },
  setup(props) {
    const store = useStore();
    const searchTypeOptions = reactive([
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
    let searchTypeSelected = ref('mmsi')//已选船舶类型，默认全选
    let searchValue = ref('')//输入框值
    let map = null//地图对象
    let markers = []//点图层集合
    let shipList = []//请求的船舶数据
    let loading = ref(false)//加载状态
    let hasShip = ref(false)//船只操作事件
    //响应式方法集合
    const methods = {
      //更新过滤查询结果
      async updateQuery() {
        loading.value = true
        if (hasShip.value) {
          await methods.deleteShip()
        }
        const params = {
          mmsi: '',
          callSign: '',
          imo: '',
          name: '',
        }
        params[searchTypeSelected.value] = searchValue.value.trim()
        const { records, total } = await getSingleShipList(params)//请求数据
        if (total === 0) {
          window.$message.info('暂没有符合条件的船只')
          loading.value = false
          return
        }
        shipList = records || []
        addShip(total)//绘制船只
        hasShip.value = true
        await sleep(100)
        loading.value = false
      },
      //删除船舶
      async deleteShip() {
        if (markers.length === 0)
          loading.value = true
        await sleep(100)
        try {
          markers.forEach((item, index) => {
            item.remove()
          })
          markers = []
          hasShip.value = false
        } catch (error) {
          console.log(error);
        } finally {
          loading.value = false
        }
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
      markers = addSingleShip(toRaw(map.value), shipList, Options)
      if (markers.length === 0) {
        window.$message.warning('该船舶无经纬度信息，无法添加到地图')
      } else {

      }
    }
    //初始化地图配置
    function initMap() {
      if (!map) {
        map = computed(() => store.state.mapOptions.map)
      }
    }
    //请求船舶数据
    function getSingleShipList(params) {
      return new Promise((resolve) => {
        const getShipListPromise = getSingleShip(params);
        getShipListPromise.then(res => {
          const { code, data } = res
          if (code !== 200) {
            loading.value = false
            window.$message.console('数据查询失败')
            return
          };
          const { records, total } = data
          console.log({ records, total })
          resolve({ records, total })
        }).catch(e => console.log(e))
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
};
</script>

<style lang="scss" scoped>
.single-ship {
  .single-ship-type {
    background-color: #fff;
    color: #333;
    padding: 15px 25px;
    cursor: pointer;
    h3 {
      margin-bottom: 10px;
    }
    .n-input {
      margin: 10px 0;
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
