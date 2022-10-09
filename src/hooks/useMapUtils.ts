import { useStore } from "vuex";
import { computed, toRaw, reactive, ref } from "vue";
import { sleep } from "@/utils/asyncUtils";

interface ShipCheckType {
  label: string;
  value: number;
}
export const useMarkerCanvas = () => {
  const store = useStore();
  const map = computed(() => store.state.mapOptions.map);
  const hasShip = computed(() => store.state.aisOptions.hasShip); //是否已经加载了船舶数据
  const mode = ref<"add" | "del">("add"); // 当前模式
  const loading = ref<boolean>(false);
  const aisShipLayer = computed(() => store.state.aisOptions.aisShipLayer);
  const markers = computed(() => store.state.aisOptions.markers);

  const initMarkersCanvas = () => {
    let newAisShipLayer = new L.MarkersCanvas();
    newAisShipLayer.addTo(toRaw(map.value));
    return newAisShipLayer;
  };

  const shipTypeOptions = reactive<ShipCheckType[]>([
    {
      label: "地翼",
      value: 20,
    },
    {
      label: "渔船",
      value: 30,
    },
    {
      label: "快艇",
      value: 40,
    },
    {
      label: "引航船",
      value: 50,
    },
    {
      label: "客船",
      value: 60,
    },
    {
      label: "货船",
      value: 70,
    },
    {
      label: "油轮",
      value: 80,
    },
    {
      label: "其他",
      value: 90,
    },
  ]);

  const deleteAllShip = async () => {
    if (!hasShip.value) return;
    mode.value = "del";
    loading.value = true;
    await sleep(60);
    aisShipLayer.value?.removeMarkers(markers.value);
    aisShipLayer.value?.clear();
    aisShipLayer.value?.remove();
    store.commit("aisOptions/setAisShipLayer", null);
    store.commit("aisOptions/setHasShip", false);
    store.commit("aisOptions/setTotalShip", null);
    loading.value = false;
  };

  return {
    hasShip,
    mode,
    loading,
    aisShipLayer,
    markers,
    shipTypeOptions,
    initMarkersCanvas,
    deleteAllShip,
  };
};
