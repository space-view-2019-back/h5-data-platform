<template>
  <div class="ship">
    <n-button
      type="text"
      :focusable="false"
      :disabled="isDisabled"
      @click="toggleShowShip"
      :class="{ active: hasShip }"
    >
      <n-icon size="16">
        <ship />
      </n-icon>
      <span>{{ hasShip ? '删除全部' : '全部船舶' }}</span>
    </n-button>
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
import { computed, ref, onBeforeMount, onBeforeUnmount, toRaw } from "vue";
import { useStore } from 'vuex'
import { NButton, NIcon, NModal, NCard } from "naive-ui";
import { Ship } from '@vicons/tabler'
import { getShipList } from '@/api/ais'
import bus from '@/utils/bus'
import { addAisShip } from '@/utils/aisUtils'
import { sleep } from "@/utils/asyncUtils";
import shipImgPath from '@/assets/img/ship.png'

export default {
  components: { NButton, NIcon, Ship, NModal, NCard },
  name: "AisShip",
  setup() {
    const store = useStore()
    let loading = ref(false)//加载状态条
    let isDisabled = ref(true)//数据请求到之前，设置不可点击
    let map = null//地图实例
    let aisShipLayer = null//船舶图层
    let shipList = []//请求的船舶数据
    let totalShip = null//当前船舶总数
    let hasShip = ref(false)//是否已经加载了船舶数据
    //切换显示和隐藏船舶
    const toggleShowShip = async () => {
      if (hasShip.value) {
        //一次性删除
        deleteAllShip()
      } else {
        bus.$emit('deleteFilterShip')//如果过滤船只有数据，先删除
        loading.value = true
        await sleep(100)
        addShip()
        hasShip.value = true
        loading.value = false
      }
    }
    //删除所有船舶
    const deleteAllShip = () => {
      //删除船只
      if (!hasShip.value) return
      aisShipLayer.value?.clear()
      hasShip.value = false
      store.commit('aisOptions/setTotalShip', null)
    }
    //加载所有船舶
    function addShip() {
      initMap()
      const Options = {
        iconUrl: shipImgPath
      }
      if (totalShip < 1) {
        window.$message.warning('没有船舶数据')
        return
      }
      const markers = addAisShip(toRaw(map.value), shipList, aisShipLayer.value, Options)
      totalShip = markers?.length
      store.commit('aisOptions/setTotalShip', totalShip)
    }
    //初始化地图，加载多次加载数据只执行一次
    function initMap() {
      if (!map) {
        map = computed(() => store.state.mapOptions.map)
        aisShipLayer = computed(() => store.state.aisOptions.aisShipLayer);
      }
    }
    //请求船舶数据
    function getAllShipList() {
      const shipTypeArr = Array.from(Array(100), (v, k) => k);
      const params = {
        shipType: shipTypeArr,
        shipStatus: ["staticShip", "movingShip"],
        shipLength: [0, 500],
      }
      const getShipListPromise = getShipList(params);
      getShipListPromise.then(res => {
        console.log(res);
        if (!res) {
          loading.value = false
          return
        };
        const { data } = res
        shipList = data?.records || []
        totalShip = data?.total || 0
        isDisabled.value = false
        console.log(shipList);
      }).catch(e => console.log(e))
    }
    onBeforeMount(() => {
      bus.$on('deleteAllShip', deleteAllShip)
      getAllShipList()
    })
    onBeforeUnmount(() => {
      bus.$off('deleteAllShip', deleteAllShip)
    });
    return {
      loading,
      isDisabled,
      hasShip,
      deleteAllShip,
      toggleShowShip,
    };
  },
};
</script>

<style lang="scss" scoped>
.ship {
  .n-button {
    color: #465a3e;
    padding: 0 5px;
    span {
      margin-left: 2px;
    }
    &:hover {
      color: #2770d4;
    }
  }
  .active {
    color: #2770d4;
  }
}
</style>
