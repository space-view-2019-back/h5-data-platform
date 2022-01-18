<template>
  <div class="draw-panel">
    <div class="polygon" @click="drawPoly">
      <n-icon size="28" color="#4c4c4c">
        <Hexagon />
      </n-icon>
      <span>绘制多边形</span>
    </div>
    <div class="rectangle" @click="drawRect">
      <n-icon size="28" color="#4c4c4c">
        <Rectangle />
      </n-icon>
      <span>绘制矩形</span>
    </div>
    <div class="coordinate">
      <div @click="isShowBufferBox = true">
        <n-icon size="28" color="#4c4c4c">
          <Earth />
        </n-icon>
        <span>点生成缓冲区</span>
      </div>
      <n-modal v-model:show="isShowBufferBox">
        <n-card style="width: 400px;" :bordered="false">
          <div class="bufferTitle">输入缓冲区参数</div>
          <n-form :label-width="80" :model="buffer" :rules="pointBufferRules" ref="formRef">
            <n-form-item label="经度" path="lng">
              <n-input v-model:value="buffer.lng" placeholder="输入经度,格式如:114.2655" clearable />
            </n-form-item>
            <n-form-item label="纬度" path="lat">
              <n-input v-model:value="buffer.lat" placeholder="输入纬度,格式如:23.2214" clearable />
            </n-form-item>
            <n-form-item label="缓冲半径(单位Km)" path="radius">
              <n-input v-model:value="buffer.radius" placeholder="输入缓冲半径,格式如:12.15" clearable />
            </n-form-item>
            <n-form-item class="bufferFooter">
              <n-button @click="isShowBufferBox = false">取消</n-button>
              <n-button color="#00BFBF" @click="drawPointBuffer">确定</n-button>
            </n-form-item>
          </n-form>
        </n-card>
      </n-modal>
    </div>
    <div class="upload" @click="uploadClick">
      <n-icon size="28" color="#4c4c4c">
        <cloud-upload />
      </n-icon>
      <n-upload :on-change="handleFileSelect" accept=".zip, .kml" :max="1" :file-list="[]">
        <span>
          上传shp/kml
          <i class="tip">(shp请压缩成zip上传)</i>
        </span>
      </n-upload>
    </div>
    <!-- <div class="session">
      <n-icon size="28" color="#4c4c4c">
       <Download/>
      </n-icon>
      <n-upload>
        <span>Import Session</span>
      </n-upload>
    </div>-->
    <div class="imageID">
      <div @click="isShowImageSearchBox = true">
        <n-icon size="28" color="#4c4c4c">
          <Search />
        </n-icon>
        <span>根据影像ID查询</span>
      </div>
      <n-modal v-model:show="isShowImageSearchBox">
        <n-card style="width: 400px;" :bordered="false">
          <div class="imageIDTitle">根据影像ID查询</div>
          <div class="imageIDInput">
            <n-input
              type="text"
              v-model:value="imageID"
              placeholder="输入影像ID编号，点确定按钮搜索"
              autofocus
              clearable
            />
          </div>
          <div class="imageIDFooter">
            <n-button @click="isShowImageSearchBox = false">取消</n-button>
            <n-button color="#00BFBF" @click="searchImageByID">确定</n-button>
          </div>
        </n-card>
      </n-modal>
    </div>
    <div class="delAoi" @click="delAoi">
      <n-icon size="28" color="#4c4c4c">
        <trash-outline />
      </n-icon>
      <span>删除已选区域</span>
    </div>
    <div class="search">
      <n-button strong secondary round type="primary" @click="query">查询</n-button>
    </div>
  </div>
</template>

<script>
import { reactive, onMounted, toRefs, computed, toRaw } from "vue";
import { NIcon, NUpload, NModal, NCard, NInput, NButton, NForm, NFormItem } from "naive-ui";
import { Hexagon, Rectangle, CloudUpload, Download } from '@vicons/tabler'
import { Earth, Search, TrashOutline } from '@vicons/ionicons5'
import { DrawPolygon } from '@vicons/fa'
import { useStore } from "vuex";
import mapUtils from "@/utils/mapUtils.js";
import { pointBufferRules } from '@/utils/globalVariable.js'
import http from '@/utils/http'
import formatData from '@/utils/formatData'
import bus from "@/utils/bus.js";

export default {
  name: "DrawPanel",
  components: {
    NIcon,
    NUpload,
    DrawPolygon,
    Hexagon,
    Rectangle,
    Earth,
    CloudUpload,
    Download,
    Search,
    TrashOutline,
    NModal,
    NCard,
    NInput,
    NButton,
    NForm,
    NFormItem
  },
  setup(props) {
    const store = useStore();
    const map = computed(() => store.state.mapOptions.map);
    const isShowResult = store.state.mapOptions.isShowResult;
    const geometryQueryParms = computed(() => store.getters["mapOptions/geometryQueryParms"]);
    const state = reactive({
      map,
      isShowResult,
      geometryQueryParms,//几何查询json参数
      isShowBufferBox: false,
      buffer: {
        lng: "",
        lat: "",
        radius: "",
      },
      isShowImageSearchBox: false,
      imageID: '',
      formRef: null,
    });
    const methods = {
      //绘制多边形
      async drawPoly() {
        window.$message.info("点击开始绘制，双击结束绘制");
        let pointsArr = await mapUtils.drawPolygon(state.map);
        let lastPoint = pointsArr.pop()
        pointsArr.unshift(lastPoint)
        store.commit('mapOptions/addPointsArr', pointsArr);
      },
      //绘制矩形
      async drawRect() {
        window.$message.info("点击拖拽完成矩形绘制");
        let pointsArr = await mapUtils.drawRectangle(state.map);
        pointsArr.push(pointsArr[0])
        store.commit('mapOptions/addPointsArr', pointsArr);
      },
      //绘制点的缓冲区
      drawPointBuffer() {
        state.formRef.validate((errors) => {
          if (!errors) {
            state.isShowBufferBox = false;
            methods.delAoi();
            mapUtils.drawMark(state.buffer.lng, state.buffer.lat, state.map)
            console.log(state.map);
            let pointsArrPromise = mapUtils.pointBuffer(state.buffer.lng, state.buffer.lat, state.buffer.radius, state.map);
            pointsArrPromise.then(pointsArr => {
              store.commit('mapOptions/addPointsArr', pointsArr);
            })
          } else {
            window.$message.error("输入不合法");
          }
        });
      },
      //删除所有图形和wms图层
      delAoi() {
        mapUtils.removeDrawLayer(state.map);
        store.commit('mapOptions/addPointsArr', []);//清除查询参数
        store.commit('mapOptions/addImageRecords', []);//清除影像搜索结果
        store.commit('mapOptions/removeLayerObjs', {});//清除wms图层
        bus.$emit('removeCheckedImageKeys')//清除ResultsPanel.vue的数据选中状态
        store.commit('mapOptions/toggleShowResult', false);//关闭搜索结果面板
      },
      //导入kml或shp
      async handleFileSelect(evt) {
        methods.delAoi();
        if (evt.event) {
          let file = evt.fileList[0].file;
          let fileFormat = file.name.split('.')[1]
          if (fileFormat === 'kml') {
            let pointsArr = await mapUtils.addKml(file, state.map)
            store.commit('mapOptions/addPointsArr', pointsArr);
          } else if (fileFormat === 'zip') {
            let pointsArr = await mapUtils.addShapefile(file, state.map)
            store.commit('mapOptions/addPointsArr', pointsArr);
          }
        }
      },
      //根据ID编号搜索影像
      searchImageByID() {
        state.isShowImageSearchBox = false;
        console.log(state.imageID);
      },
      //执行查询
      async query() {
        console.log(state.geometryQueryParms);
        store.commit('mapOptions/hiddenShowDrawPanel', false);//隐藏绘制面板
        store.commit('mapOptions/hiddenShowLoading', true);//显示加载按钮
        const url = 'http://192.168.10.151:9033/search/datasets/search';
        const images = await http.post(url, {})
        let formatImageRecords = formatData.formatImageRecords(images.info.records);
        console.log(formatImageRecords);
        mapUtils.addGeoJSON(formatImageRecords, toRaw(state.map))//加载影像外边框
        store.commit('mapOptions/addImageRecords', formatImageRecords);//更新查询数据
        store.commit('mapOptions/hiddenShowLoading', false);//关闭加载按钮
        store.commit('mapOptions/toggleShowResult', true);//显示查询结果
      }
    };
    onMounted(() => {
    });
    return {
      ...toRefs(state),
      ...methods,
      pointBufferRules,
    };
  },
};
</script>

<style lang="less" scoped>
.draw-panel > div {
  z-index: 9;
  padding: 8px 16px;
  cursor: pointer;
}
.draw-panel > div:hover {
  // padding: 8px 16px;
  cursor: pointer;
  background-color: #00bfbf15;
}
.draw-panel {
  span {
    position: relative;
    left: 10px;
    bottom: 6px;
  }
  .upload,
  .session {
    padding: 0px 16px;
    display: flex;
    justify-content: center;
    align-items: center;
    span {
      display: inline-block;
      padding: 1px 0px 1px 0;
      height: 40px;
      line-height: 45px;
      width: 280px;
      left: 8px;
      bottom: -4px;
    }
  }
  .tip {
    color: rgb(112, 112, 112);
  }
  .search {
    // height: 48px;
    display: flex;
    justify-content: center;
    align-items: center;
    // background-color: #00BFBF;
    .n-button {
      color: #fff;
      font-size: 16px;
      width: 200px;
      background-color: #00aaaa;
    }
    .n-button:hover {
      width: 200px;
      color: #ddd;
      background-color: #009c9c;
    }
  }
  .search:hover {
    background-color: #fff;
  }
}
</style>
