<template>
  <div class="draw-panel">
    <div class="polygon" @click="drawPolygon">
      <n-icon size="28" color="#4c4c4c">
        <Hexagon />
      </n-icon>
      <span>绘制多边形</span>
    </div>
    <div class="rectangle" @click="drawRectangle">
      <n-icon size="28" color="#4c4c4c">
        <Rectangle />
      </n-icon>
      <span>绘制矩形</span>
    </div>
    <div class="coordinate" @click="isShowBufferBox = true">
      <div>
        <n-icon size="28" color="#4c4c4c">
          <Earth />
        </n-icon>
        <span>坐标点输入</span>
      </div>
      <n-modal v-model:show="isShowBufferBox" class="buffer-modal">
        <n-card style="width: 400px;" :bordered="false">
          <div class="bufferTitle">输入矩形参数</div>
          <n-form :label-width="80" :model="buffer" :rules="pointBufferRules" ref="formRef">
            <n-form-item label="感兴趣区中心点经度" path="lng">
              <n-input v-model:value="buffer.lng" placeholder="输入经度,格式如:114.2655" clearable />
            </n-form-item>
            <n-form-item label="感兴趣区中心点纬度" path="lat">
              <n-input v-model:value="buffer.lat" placeholder="输入纬度,格式如:23.2214" clearable />
            </n-form-item>
            <n-form-item label="感兴趣区长度(单位Km)" path="width">
              <n-input v-model:value="buffer.width" placeholder="输入长度,格式如:20.15" clearable />
            </n-form-item>
            <n-form-item label="感兴趣区高度(单位Km)" path="height">
              <n-input v-model:value="buffer.height" placeholder="输入高度,格式如:20.15" clearable />
            </n-form-item>
            <n-form-item class="bufferFooter">
              <n-button @click="isShowBufferBox = false">取消</n-button>
              <n-button color="#00BFBF" @click="drawPointRectBuffer">确定</n-button>
            </n-form-item>
          </n-form>
        </n-card>
      </n-modal>
    </div>
    <div class="upload" @click.once="uploadClick">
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
        <Download />
      </n-icon>
      <n-upload>
        <span>Import Session</span>
      </n-upload>
    </div>-->
    <!-- <div class="imageID">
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
    </div>-->
    <div :class="[removable ? 'active-delete' : 'deactive-delete']" @click="delAll">
      <n-icon size="28" color="#4c4c4c">
        <trash-outline />
      </n-icon>
      <span>重置</span>
    </div>
    <div :class="[isShowQuery ? 'active-search' : 'deactive-search']">
      <n-button strong secondary round type="primary" @click="query">查询</n-button>
    </div>
  </div>
  <!-- 点的缓冲区绘制模态框 -->
  <n-modal class="aoi-error-tip" v-model:show="isShowModal" :mask-closable="false">
    <n-card style="width: 400px;height: 180px;" :bordered="false">
      <h3 class="modal-title">
        <n-icon size="28" color="#4c4c4c">
          <warning-outline />
        </n-icon>
        <span>&nbsp;感兴趣区域规则:</span>
      </h3>
      <div class="modal-content">
        <p>1. 面积必须小于{{ (MAX_AREA / 1000000).toLocaleString() }} Km²</p>
        <p>2. 节点必须小于500个</p>
        <p>3. 必须只有一个多边形</p>
      </div>
      <template #footer>
        <n-button color="#00bfbf" @click="isShowModal = false">关闭</n-button>
      </template>
    </n-card>
  </n-modal>
  <div class="loading-container">
    <n-modal v-model:show="isLoading" :mask-closable="false">
      <n-spin />
    </n-modal>
  </div>
</template>

<script>
import { reactive, toRefs, computed, toRaw } from "vue";
import { NIcon, NUpload, NModal, NCard, NInput, NButton, NForm, NFormItem, NSpin } from "naive-ui";
import { Hexagon, Rectangle, CloudUpload, Download } from '@vicons/tabler'
import { Earth, Search, TrashOutline, WarningOutline } from '@vicons/ionicons5'
import { DrawPolygon } from '@vicons/fa'
import { useStore } from "vuex";
import mapUtils from "@/utils/mapUtils.js";
import { pointBufferRules } from '@/utils/validate.ts'
import http from '@/utils/http'
import { formatImageRecords } from '@/utils/formatData'
import globalVariable from "@/utils/globalVariable";
import bus from "@/utils/bus";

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
    NFormItem,
    WarningOutline,
    NSpin
  },
  setup(props) {
    const store = useStore();
    const map = computed(() => store.state.mapOptions.map);
    const geometryQueryParms = computed(() => store.getters["mapOptions/geometryQueryParms"]);
    const drawLayerObjs = computed(() => store.state.mapOptions.drawLayerObjs);
    const layerObjs = computed(() => store.state.mapOptions.layerObjs);//添加到leaflet中的影像瓦片图层对象{}
    const jsonLayerObjs = computed(() => store.state.mapOptions.jsonLayerObjs);//添加到leaflet中的image图层轮廓对象{}
    const removable = computed(() => {
      return drawLayerObjs.value.length || Object.keys(layerObjs.value).length
    })
    const isShowQuery = computed(() => {
      return store.state.mapOptions.polygon.length > 0
    });
    // const MAX_AREA = 1000000000000;//感兴趣区域最大面积
    const MAX_AREA = 10000000000000;//感兴趣区域最大面积,不限制
    const MAX_VERTIVES = 500;//感兴趣区域最大节点数
    const state = reactive({
      map,
      pointBufferRules,//点的缓冲区表单验证
      geometryQueryParms,//几何查询json参数
      drawLayerObjs,//存储绘制图形的图层信息[]
      removable,//删除按钮是否可点击
      isShowQuery,//是否激活可查询条件
      isShowModal: false,//是否展示多边形条件规则的模态框
      isShowBufferBox: false,//是否显示点的缓冲区模态框
      isLoading: false,//是否显示加载标志
      buffer: {
        lng: "",
        lat: "",
        width: "",
        height: ""
      },
      isShowImageSearchBox: false,
      imageID: '',
      formRef: null,
    });
    const methods = {
      //绘制多边形
      async drawPolygon() {
        window.$message.info("点击开始绘制，双击结束绘制");
        mapUtils.removeDrawLayer(state.map, state.drawLayerObjs)//删除已经绘制的图层
        let { points, drawLayerObjs, area } = await mapUtils.drawPolygon(toRaw(state.map));//绘制图形
        if (area > MAX_AREA || points.length > MAX_VERTIVES) {
          state.isShowModal = true//显示警告信息
          store.commit('mapOptions/addDrawLayerObj', drawLayerObjs);//存储感兴趣区域的图层信息
          methods.delAllLayers()
        } else if (area >= 0 && points.length <= MAX_VERTIVES) {
          store.commit('mapOptions/setArea', area);//存储感兴趣区域面积
          store.commit('mapOptions/addPointsArr', points);//存储感兴趣区域点集合，用于空间查询
          store.commit('mapOptions/addDrawLayerObj', drawLayerObjs);//存储感兴趣区域的图层信息
        }
      },
      //绘制矩形
      async drawRectangle() {
        window.$message.info("点击拖拽完成矩形绘制");
        mapUtils.removeDrawLayer(state.map, state.drawLayerObjs)
        let { points, drawLayerObjs, area } = await mapUtils.drawRectangle(toRaw(state.map));
        if (area > MAX_AREA || points.length > MAX_VERTIVES) {
          state.isShowModal = true//显示警告信息
          store.commit('mapOptions/addDrawLayerObj', drawLayerObjs);//存储感兴趣区域的图层信息
          methods.delAllLayers()
        } else if (area >= 0 && points.length <= MAX_VERTIVES) {
          store.commit('mapOptions/setArea', area);//存储感兴趣区域面积
          store.commit('mapOptions/addPointsArr', points);
          store.commit('mapOptions/addDrawLayerObj', drawLayerObjs);
        }
      },
      //绘制点的缓冲区
      drawPointRectBuffer() {
        state.formRef.validate((errors) => {
          if (!errors) {
            state.isShowBufferBox = false;
            mapUtils.removeDrawLayer(state.map, state.drawLayerObjs)
            let bufferPromise = mapUtils.pointRectBuffer(toRaw(state.map), state.buffer.lng, state.buffer.lat, state.buffer.width, state.buffer.height);
            bufferPromise.then(buffer => {
              if (buffer.area > MAX_AREA || buffer.points.length > MAX_VERTIVES) {
                state.isShowModal = true//显示警告信息
                store.commit('mapOptions/addDrawLayerObj', buffer.drawLayerObjs);//存储感兴趣区域的图层信息
                methods.delAllLayers()
              } else if (buffer.area >= 0 && buffer.points.length <= MAX_VERTIVES) {
                store.commit('mapOptions/setArea', buffer.area);//存储感兴趣区域面积
                store.commit('mapOptions/addPointsArr', buffer.points);
                store.commit('mapOptions/addDrawLayerObj', buffer.drawLayerObjs);
              }
            })
          } else {
            window.$message.error("输入不合法");
          }
        });
      },
      //重置，删除所有图形和wms图层
      delAll() {
        methods.delAllLayers()
        store.commit('mapOptions/deleteAll')//清空vuex中保存的相关数据
        bus.$emit('updateDateRange')//更新默认日期范围
      },
      delAllLayers() {
        mapUtils.removeDrawLayer(state.map, state.drawLayerObjs)//删除已经绘制的图层
        mapUtils.removeDrawLayer(state.map, jsonLayerObjs.value)//删除影像外轮廓
        mapUtils.removeDrawLayer(state.map, layerObjs.value)//删除影像图层对象
      },
      //导入kml或shp
      uploadClick() {
        window.$message.info("仅支持单个多边形");
      },
      //导入kml或shp
      async handleFileSelect(evt) {
        if (evt.event) {
          let file = evt.fileList[0].file;
          let fileFormat = file.name.split('.')[1]
          mapUtils.removeDrawLayer(state.map, state.drawLayerObjs)
          if (fileFormat === 'kml') {
            let { points, drawLayerObjs, area } = await mapUtils.addKml(file, toRaw(state.map))
            if (area > MAX_AREA || points.length > MAX_VERTIVES) {
              state.isShowModal = true//显示警告信息
              store.commit('mapOptions/addDrawLayerObj', drawLayerObjs);//存储感兴趣区域的图层信息
              methods.delAllLayers()//删除所有图形和影像服务
            } else if (area >= 0 && points.length <= MAX_VERTIVES) {
              store.commit('mapOptions/setArea', area);//存储感兴趣区域面积
              store.commit('mapOptions/addPointsArr', points);
              store.commit('mapOptions/addDrawLayerObj', drawLayerObjs);
            }
          } else if (fileFormat === 'zip') {
            let { points, drawLayerObjs, area } = await mapUtils.addShapefile(file, toRaw(state.map))
            if (area > MAX_AREA || points.length > MAX_VERTIVES) {
              state.isShowModal = true//显示警告信息
              store.commit('mapOptions/addDrawLayerObj', drawLayerObjs);//存储感兴趣区域的图层信息
              methods.delAllLayers()//删除所有图形和影像服务
            } else if (area >= 0 && points.length <= MAX_VERTIVES) {
              store.commit('mapOptions/setArea', area);//存储感兴趣区域面积
              store.commit('mapOptions/addPointsArr', points);
              store.commit('mapOptions/addDrawLayerObj', drawLayerObjs);
            }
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
        store.commit('mapOptions/hiddenShowDrawPanel', false);//隐藏绘制面板
        state.isLoading = true;
        const url = globalVariable.baseUrl.dataPlatform + '/search/datasets/search';
        try {
          store.commit('mapOptions/initQuery');//初始化查询，清空vuex中保存的相关数据
          console.log(state.geometryQueryParms);
          const images = await http.post(url, state.geometryQueryParms)
          console.log(images);
          mapUtils.removeDrawLayer(state.map, jsonLayerObjs.value)
          mapUtils.removeDrawLayer(state.map, layerObjs.value)
          let formatImages = formatImageRecords(images.info.records);//格式化数据
          console.log(formatImages);
          if (!formatImages.length) {
            window.$message.warning('该区域无数据，请选中其它区域。')
            state.isLoading = false;
            return
          }
          let jsonLayerObjsNew = mapUtils.addGeoJSON(formatImages, toRaw(state.map))//加载影像外边框
          store.commit('mapOptions/addImageRecords', formatImages);//更新影像存储结果
          store.commit('mapOptions/updateImageTotal', images.info.total);//更新影像总数
          store.commit('mapOptions/addJsonLayerObjs', jsonLayerObjsNew);//存储影像外边框数据
          state.isLoading = false;
          store.commit('mapOptions/toggleShowResult', true);//显示查询结果面板
          window.$message.success('数据获取成功')
        } catch (error) {
          window.$message.error('数据获取失败，请重试！')
          state.isLoading = false;
        }
      }
    };
    return {
      MAX_AREA,
      ...toRefs(state),
      ...methods,
    };
  },
};
</script>

<style lang="scss" scoped>
.draw-panel {
  padding-top: 8px;
  & > div {
    z-index: 9;
    padding: 8px 16px;
    cursor: pointer;
    display: flex;
    align-items: center;
    span {
      margin-left: 8px;
    }
  }
}
.draw-panel > div:hover {
  background-color: #00bfbf15;
}
.draw-panel {
  color: #333;
  .upload,
  .session {
    display: flex;
    align-items: center;
    span {
      position: relative;
      bottom: -5px;
    }
  }
  .tip {
    color: rgb(112, 112, 112);
  }
  .coordinate {
    div {
      display: flex;
      align-items: center;
    }
    .n-modal {
      height: 380px;
    }
  }
  .active-delete {
    pointer-events: auto;
    color: #333;
    .n-icon {
      color: #333 !important;
    }
  }
  .deactive-delete {
    pointer-events: none;
    color: #bbb;
    .n-icon {
      color: #bbb !important;
    }
  }
  .active-search {
    pointer-events: auto;
    display: flex;
    justify-content: center;
    align-items: center;
    .n-button {
      color: #fff;
      font-size: 16px;
      width: 200px;
      background-color: #00aaaa;
      &:hover {
        color: #ddd;
        background-color: #009c9c;
      }
    }
  }
  .deactive-search {
    pointer-events: none;
    display: flex;
    justify-content: center;
    align-items: center;
    .n-button {
      color: #fff;
      font-size: 16px;
      width: 200px;
      background-color: #bde7e7;
    }
  }
}
.aoi-error-tip {
  :deep(.n-card__content) {
    padding: 10px 10px 30px 10px !important;
  }
  .modal-title {
    height: 40px;
    line-height: 40px;
    vertical-align: middle;
    text-align: center;
    background-color: rgb(253, 232, 0);
    margin: 10px 10px;
    .n-icon {
      position: relative;
      top: 5px;
    }
  }
  .modal-content {
    margin-left: 15px;
  }
  .n-button {
    position: absolute;
    margin: 10px;
    right: 10px;
    bottom: 0;
  }
}

.n-modal {
  --box-shadow: none;
  :deep(.n-spin) {
    font-size: 56px;
    color: #00db28;
  }
}
</style>
