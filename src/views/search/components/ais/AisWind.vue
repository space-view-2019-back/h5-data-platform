<template>
  <div class="wind">
    <n-tooltip trigger="hover" placement="left">
      <template #trigger>
        <n-button
          quaternary
          circle
          :focusable="false"
          :class="isWind ? 'wind-active' : ''"
          @click="toggleShowWind"
        >
          <n-icon size="24" color="#fff">
            <wind />
          </n-icon>
        </n-button>
      </template>
      <span>显示/关闭风场</span>
    </n-tooltip>
  </div>
</template>

<script>
import { computed, onMounted, reactive, ref, toRefs, toRaw } from "vue";
import { useStore } from 'vuex'
import { NTooltip, NButton, NIcon } from "naive-ui";
import { Wind } from '@vicons/tabler'
import http from '@/utils/http'
import * as L from "leaflet";

export default {
  components: { NTooltip, NButton, NIcon, Wind },
  name: "AisWind",
  setup() {
    const store = useStore()
    let loading = ref(false)
    const state = reactive({
      map: null,
      shipLayer: null,
    })
    let isWind = ref(false)
    let velocityLayer = reactive({})
    const toggleShowWind = () => {
      if (isWind.value) {
        //删除风场
        isWind.value = false
        velocityLayer.remove()
      } else {
        //添加风场
        initMap()
        addWind()
        isWind.value = true
      }
    }
    //初始化地图配置
    function initMap() {
      state.map = computed(() => store.state.mapOptions.map)
    }
    //加载船只
    async function addWind() {
      let windData = await http.get('wind-global.json');
      console.log(windData);
      velocityLayer = L.velocityLayer({
        displayValues: true,
        displayOptions: {
          velocityType: "GBR Wind",// "GBR Water", "Global Wind",
          position: "bottomleft",
          emptyString: "No wind data",
          showCardinal: true
        },
        data: windData,
        maxVelocity: 10,
      });
      velocityLayer.addTo(toRaw(state.map))
    }
    onMounted(() => {
    });
    return {
      loading,
      ...toRefs(state),
      isWind,
      velocityLayer,
      toggleShowWind
    };
  },
};
</script>

<style lang="scss" scoped>
.wind {
  margin: 5px 0;
}
.wind-active {
  background-color: #00bfbf;
}
.n-button:hover {
  background-color: #00caca;
}
</style>
