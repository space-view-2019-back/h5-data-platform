<template>
  <div id="mapType">
    <div class="mapTypeCard vectorType" :class="{ '--active': baseMap === 'vector' }">
      <img :src="vector" alt="" @click="changeMap('vector')" />
      <span class="map-bale">地图</span>
    </div>
    <div class="mapTypeCard imgType" :class="{ '--active': baseMap === 'street' }">
      <div class="label">
        <n-checkbox
          size="small"
          :checked="isBingMapLabel"
          :on-update:checked="changeBingLabelStatus"
        >
          标注
        </n-checkbox>
      </div>
      <img :src="street" alt="" @click="changeMap('street')" />
      <span class="map-bale">影像</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { NCheckbox } from "naive-ui";

import street from "@/assets/img/street.png";
import vector from "@/assets/img/vector.png";

defineProps({
  baseMap: {
    type: String,
    default: "vector",
  },
  isBingMapLabel: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["changeMap", "changeBingLabelStatus"]);
const changeMap = (value: "vector" | "street") => {
  emit("changeMap", value);
};

const changeBingLabelStatus = (value: boolean) => {
  emit("changeBingLabelStatus", value);
};
</script>

<style scoped lang="scss">
#mapType {
  width: 106px;
  height: 70px;
  position: absolute;
  bottom: 0px;
  right: 0px;
  z-index: 2;
  cursor: pointer;
  border-radius: 5px;
  transition: width 0.5s, height 0.5s;
  -moz-transition: width 0.5s, height 0.5s, -moz-transform 0.5s; /* Firefox 4 */
  -webkit-transition: width 0.5s, height 0.5s, -webkit-transform 0.5s; /* Safari and Chrome */
  -o-transition: width 0.5s, height 0.5s, -o-transform 0.5s; /* Opera */
}
#mapType:hover {
  width: 194px;
  background: rgba(255, 255, 255, 0.3);
}
#mapType .mapTypeCard {
  position: absolute;
  top: 5px;
  width: 86px;
  height: 60px;
  border-radius: 5px;
  border: solid 1px #fff;
  overflow: hidden;
  img {
    width: 100%;
    height: 100%;
  }
}
#mapType .mapTypeCard span {
  width: 36px;
  height: 16px;
  position: absolute;
  bottom: 1px;
  right: 1px;
  display: inline-block;
  font-size: 12px;
  line-height: 16px;
  text-align: center;
  color: #fff;
  background: #888f88;
  opacity: 0.8;
}
#mapType .vectorType {
  background-color: pink;
  z-index: 3;
  right: 15px;
  transition: right 0.5s;
  -moz-transition: right 0.5s; /* Firefox 4 */
  -webkit-transition: right 0.5s; /* Safari and Chrome */
  -o-transition: right 0.5s; /* Opera */
}
#mapType .imgType {
  z-index: 2;
  right: 10px;
  background-color: rgb(118, 118, 201);
  transition: right 0.5s;
  -moz-transition: right 0.5s; /* Firefox 4 */
  -webkit-transition: right 0.5s; /* Safari and Chrome */
  -o-transition: right 0.5s; /* Opera */
  .label {
    display: none;
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 22px;
    text-align: center;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: 3;
    :deep(.n-checkbox-box) {
      width: 12px !important;
      height: 12px !important;
    }
    :deep(.n-checkbox__label) {
      font-size: 12px;
      margin-top: 2px;
      color: #fff !important;
    }
  }
  &:hover .label {
    display: block;
  }
}
#mapType:hover .vectorType {
  right: 101px;
}
#mapType:hover .imgType {
  right: 5px;
}
#mapType .vectorType:hover,
#mapType .--active {
  border: solid 1px #31a5f7;
}
#mapType .imgType:hover {
  border: solid 1px #31a5f7;
}
#mapType .vectorType:hover span,
#mapType .--active span {
  background: #31a5f7;
}
#mapType .imgType:hover span {
  background: #31a5f7;
}
.map-bale {
  pointer-events: none;
}
</style>
