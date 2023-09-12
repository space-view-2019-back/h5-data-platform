import { useStore } from "vuex";
import { computed, toRaw, reactive, ref } from "vue";
import { sleep } from "@/utils/asyncUtils";
import L, { Map } from "leaflet";

interface ShipCheckType {
  label: string;
  value: number;
}

export const useMarkerCanvas = () => {
  const store = useStore();
  const hasShip = computed(() => store.state.aisOptions.hasShip); //是否已经加载了船舶数据
  const mode = ref<"add" | "del">("add"); // 当前模式
  const loading = ref<boolean>(false);

  const initMarkersCanvas = (map: Map) => {
    let newAisShipLayer = new (L as any).MarkersCanvas();
    newAisShipLayer.addTo(map);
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

  const deleteAllShip = () => {
    if (!hasShip.value) return;
    window.aisShipLayer?.removeMarkers(window.markers);
    window.aisShipLayer?.remove();
    window.aisShipLayer = null;
    window.markers = [];
    store.commit("aisOptions/setHasShip", false);
    store.commit("aisOptions/setTotalShip", null);
    // window.map?.flyTo([23.024, 114.506], 4);
  };

  return {
    hasShip,
    mode,
    loading,
    shipTypeOptions,
    initMarkersCanvas,
    deleteAllShip,
  };
};
