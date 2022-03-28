<template>
  <div class="filter-panel">
    <div class="filter-content">
      <div class="search-type">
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
          />
        </div>
      </div>
    </div>
    <div class="filter-footer">
      <n-button @click="deleteShip" :disabled="!isShip">删除</n-button>
      <n-button type="info" @click="updateQuery" :disabled="loading">查询</n-button>
    </div>
  </div>
</template>

<script>
import { reactive, onBeforeMount, onBeforeUnmount, toRefs, computed, watch, toRaw, ref } from "vue";
import { useStore } from "vuex";
import {
  NIcon,
  NInput,
  NConfigProvider,
  NDatePicker,
  NTreeSelect,
  NCascader,
  NSlider,
  NInputNumber,
  NButton,
  zhCN,
  dateZhCN,
  NRadioGroup,
  NSpace,
  NRadio,
  NModal,
  NCard
} from "naive-ui";
import { InformationCircleOutline } from '@vicons/ionicons5'
import { baseUrl } from '@/api/search'
import mapUtils from "@/utils/mapUtils";
import { getSingleShip } from '@/api/ais'
import { formatImageRecords } from '@/utils/formatData'
import http from '@/utils/http'
import bus from "@/utils/bus";
import shipImgPath from '@/assets/img/ship.png'

export default {
  name: "SingleShipSearch",
  components: {
    NIcon,
    NInput,
    NConfigProvider,
    NDatePicker,
    NTreeSelect,
    NCascader,
    NSlider,
    NInputNumber,
    NButton,
    InformationCircleOutline,
    NRadioGroup,
    NSpace,
    NRadio,
    NModal,
    NCard
  },
  setup(props) {
    const store = useStore();
    let searchTypeOptions = reactive([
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
    //已选船舶类型，默认全选
    let searchTypeSelected = ref('mmsi')
    //输入框值
    let searchValue = ref('')
    //地图对象
    let map = ref(null)
    //渲染到地图上的船舶图层集合
    let markers = reactive([])
    //渲染到地图上的船舶图层集合
    let shipLayer = ref(null)
    //加载状态
    let loading = ref(false)
    //船只操作事件
    const isShip = ref(false)
    const methods = {
      //更新过滤查询结果
      async updateQuery() {
        if (isShip.value) {
          await methods.deleteShip()
        }
        const params = {
          [searchTypeSelected.value]: searchValue.value.trim(),
        }
        console.log(params);
        // const { code, data } = await getSingleShip(params);
        // console.log(code, data);
        // if (code !== 200) {
        //   window.$message.error('数据更新失败,状态码：', code ? code : '未知')
        //   return
        // }
        // shipList.value = data?.records
        initMap()
        // addShip()
        addShip0()
        isShip.value = true
        // bus.$emit('openTableLoading')//显示表格加载状态
        // const url = baseUrl + '/search'
        // try {
        //   store.commit('mapOptions/initPageQuery');//初始化查询，清空vuex中保存的相关数据
        //   const images = await http.post(url, geometryQueryParms.value)
        //   // console.log(images);
        //   store.commit('mapOptions/toggleShowFilterPanel', false);//关闭过滤面板
        //   if (images.info.records.length === 0) {
        //     window.$message.warning('数据更新成功,没有满足过滤条件的数据！')
        //     store.commit('mapOptions/toggleShowResult', false);//关闭查询结果面板
        //   } else {
        //     store.commit('mapOptions/toggleShowResult', true);//显示查询结果面板
        //   }
        //   mapUtils.removeDrawLayer(state.map, jsonLayerObjs.value)//删除已绘制轮廓信息
        //   mapUtils.removeDrawLayer(state.map, layerObjs.value)//删除已加载的瓦片图层
        //   let formatImages = formatImageRecords(images.info.records);//格式化数据
        //   // console.log(formatImages);
        //   let jsonLayerObjsNew = mapUtils.addGeoJSON(formatImages, toRaw(state.map))//加载影像外边框
        //   store.commit('mapOptions/updateImageTotal', images.info.total);//更新影像总数
        //   store.commit('mapOptions/addImageRecords', formatImages);//更新影像存储结果，刷新表格
        //   store.commit('mapOptions/addJsonLayerObjs', jsonLayerObjsNew);//存储影像外边框数据，并显示外边框
        //   bus.$emit('closeTableLoading')
        //   window.$message.success('数据更新成功')
        // } catch (error) {
        //   window.$message.error('数据过滤失败，请重试！')
        //   bus.$emit('closeTableLoading')
        //   store.commit('mapOptions/toggleShowResult', false);//关闭查询结果面板
        // }
      },
      //删除船舶
      async deleteShip() {
        loading.value = true
        await sleep(100)
        try {
          markers.forEach((item, index) => {
            shipLayer.value.removeLayer(item)//removeLayer
          })
        } catch (error) {
          console.log(error);
        } finally {
          loading.value = false
          markers = []
          isShip.value = false
        }
      }
    };
    //初始化地图配置
    function initMap() {
      map = computed(() => store.state.mapOptions.map)
      console.log(map.value);
      shipLayer.value = L.canvasIconLayer({}).addTo(toRaw(map.value));
      // state.shipLayer = L.canvasMarkerLayer({}).addTo(toRaw(state.map));
      // state.shipLayer.addOnClickListener(function (e, data) { console.log(data) });
    }
    //加载船只
    function addShip() {
      console.log(state.shipList);
      state.shipList.forEach(item => {
        let html = `
        <h3>船只详情:</h3>
        <table border="1" cellspacing="0" width="500px" height="240px">
          <tr>
            <td class="title">船名</td>
            <td>${item.shipName || '-'}</td>
            <td class="title">中文船名</td>
            <td>-</td>
          </tr>
          <tr>
            <td class="title">呼号</td>
            <td>${item.callSign || '-'}</td>
            <td class="title">MMSI</td>
            <td>${item.mmsi || '-'}</td>
          </tr>
          <tr>
            <td class="title">IMO</td>
            <td>${item.imo || '-'}</td>
            <td class="title">类型</td>
            <td>${item.shipType || '-'}</td>
          </tr>
          <tr>
            <td class="title">状态</td>
            <td>${item.shipStatus || '-'}</td>
            <td class="title">长宽吃水</td>
            <td>${item.length || '-'}m x ${item.width || '-'}m x ${item.draught || '-'}m</td>
          </tr>
          <tr>
            <td class="title">经度</td>
            <td>${item.longitude || '-'}</td>
            <td class="title">纬度</td>
            <td>${item.latitude || '-'}</td>
          </tr>
          <tr>
            <td class="title">船首向</td>
            <td>${item.trackDirection || '-'}</td>
            <td class="title">航迹向</td>
            <td>${item.trackDirection || '-'}</td>
          </tr>
          <tr>
            <td class="title">航速</td>
            <td>${item.shipSpeed || '-'}</td>
            <td class="title">目的地</td>
            <td>${item.destination || '-'}</td>
          </tr>
          <tr>
            <td class="title">预到时间</td>
            <td>${item.eta || '-'}</td>
            <td class="title">更新时间</td>
            <td>${item.timestamp || '-'}</td>
          </tr>
        </table>
        `;
        let marker = L.marker([item.latitude, item.longitude], {
          icon: L.icon({
            iconUrl: shipImgPath,
            iconSize: [14, 14],
            iconAnchor: [7, 7]
          }),
          rotationAngle: 45,
          draggable: true
        }).bindPopup(html);
        markers.push(marker);
      })
      state.shipLayer.addLayers(markers);
      console.log(state.shipLayer);
    }
    //加载莫模拟船只
    function addShip0() {
      for (var i = 0; i < 1; i++) {
        let html = `
      <h3>船只详情:</h3>
      <table border="1" cellspacing="0" width="500px" height="240px">
        <tr>
          <td class="title">船名</td>
          <td>中远海白羊座</td>
          <td class="title">中文船名</td>
          <td>-</td>
        </tr>
        <tr>
          <td class="title">呼号</td>
          <td>VRNW4</td>
          <td class="title">MMSI</td>
          <td>477585600</td>
        </tr>
        <tr>
          <td class="title">IMO</td>
          <td>9535785</td>
          <td class="title">类型</td>
          <td>其他油船</td>
        </tr>
        <tr>
          <td class="title">状态</td>
          <td>靠泊</td>
          <td class="title">长宽吃水</td>
          <td>330mX60mX20m</td>
        </tr>
        <tr>
          <td class="title">经度</td>
          <td>110º 24.433 E</td>
          <td class="title">纬度</td>
          <td>21º 9.206 N</td>
        </tr>
        <tr>
          <td class="title">船首向</td>
          <td>4度</td>
          <td class="title">航迹向</td>
          <td>213.1度</td>
        </tr>
        <tr>
          <td class="title">航速</td>
          <td>0节</td>
          <td class="title">目的地</td>
          <td>ZHANJH</td>
        </tr>
        <tr>
          <td class="title">预到时间</td>
          <td>2022-03-01 07:00</td>
          <td class="title">更新时间</td>
          <td>2022-03-03 09:38:01</td>
        </tr>
      </table>
      `;
        let marker = new L.marker([0 + 20, 80 + 40], {
          icon: L.icon({
            iconUrl: shipImgPath,
            iconSize: [14, 14],
            iconAnchor: [7, 7]
          }),
          rotationAngle: 45,
          draggable: true
        }).bindPopup(html);
        markers.push(marker);
      }
      shipLayer.value.addLayers(markers);
      map.value.flyTo([20, 120], 10)
    }
    function sleep(time) {
      return new Promise((resolve) => setTimeout(resolve, time))
    }
    onBeforeMount(() => {
    });
    onBeforeUnmount(() => {
    });
    return {
      loading,
      isShip,
      searchTypeOptions,
      searchTypeSelected,
      searchValue,
      zhCN,
      dateZhCN,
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

  .search-type {
    padding: 15px 10px 0 0;
    cursor: pointer;
    h3 {
      margin-bottom: 10px;
    }
    .n-input {
      margin: 10px 0;
    }
  }
  .image-type,
  .max-gsd,
  .ship-length {
    padding: 15px 10px 0 0;
    cursor: pointer;
    h3 {
      margin-bottom: 5px;
    }
    .n-slider {
      margin-top: 8px;
      width: 100%;
    }
    .n-input-number {
      width: 86px;
    }
  }
  .ship-status {
    padding: 15px 10px 15px 0;
    cursor: pointer;
    h3 {
      margin-bottom: 5px;
    }
  }
  .area-off-nadir,
  .sun-elevation {
    cursor: pointer;
    height: 44px;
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
  .n-cascader,
  .n-date-picker {
    margin: 5px;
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
  .n-button {
    width: 84px;
  }
  .filter-footer-delete {
    cursor: pointer;
    color: rgb(51, 255, 0);
  }
}
</style>
