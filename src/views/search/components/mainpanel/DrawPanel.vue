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
        <n-card style="width: 400px" :bordered="false">
          <div class="bufferTitle">输入矩形参数</div>
          <n-form
            :label-width="80"
            :model="buffer"
            :rules="pointBufferRules"
            ref="formRef"
          >
            <n-form-item label="感兴趣区中心点经度" path="lng">
              <n-input
                v-model:value="buffer.lng"
                placeholder="输入经度,格式如:114.2655"
                clearable
              />
            </n-form-item>
            <n-form-item label="感兴趣区中心点纬度" path="lat">
              <n-input
                v-model:value="buffer.lat"
                placeholder="输入纬度,格式如:23.2214"
                clearable
              />
            </n-form-item>
            <n-form-item label="感兴趣区长度(单位Km)" path="width">
              <n-input
                v-model:value="buffer.width"
                placeholder="输入长度,格式如:20.15"
                clearable
              />
            </n-form-item>
            <n-form-item label="感兴趣区高度(单位Km)" path="height">
              <n-input
                v-model:value="buffer.height"
                placeholder="输入高度,格式如:20.15"
                clearable
              />
            </n-form-item>
            <n-form-item class="bufferFooter">
              <n-button @click="isShowBufferBox = false">取消</n-button>
              <n-button color="#00BFBF" @click="drawPointRectBuffer"
                >确定</n-button
              >
            </n-form-item>
          </n-form>
        </n-card>
      </n-modal>
    </div>
    <div class="upload" @click.once="uploadClick">
      <n-icon size="28" color="#4c4c4c">
        <cloud-upload />
      </n-icon>
      <n-upload
        :on-change="handleFileSelect"
        accept=".zip, .kml"
        :max="1"
        :file-list="[]"
      >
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
    <div
      :class="[removable ? 'active-delete' : 'deactive-delete']"
      @click="delAll"
    >
      <n-icon size="28" color="#4c4c4c">
        <trash-outline />
      </n-icon>
      <span>重置</span>
    </div>
    <div class="active-search">
      <n-button
        :disabled="!hasPolygon"
        strong
        secondary
        round
        type="primary"
        @click="query"
        >查询</n-button
      >
    </div>
  </div>
  <!-- 点的缓冲区绘制模态框 -->
  <n-modal
    class="aoi-error-tip"
    v-model:show="isShowModal"
    :mask-closable="false"
  >
    <n-card style="width: 400px; height: 180px" :bordered="false">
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

<script lang="ts" setup>
import { reactive, ref, computed, toRaw } from "vue";
import {
  NIcon,
  NUpload,
  NModal,
  NCard,
  NInput,
  NButton,
  NForm,
  NFormItem,
  NSpin,
  FormInst,
} from "naive-ui";
import type { UploadFileInfo } from "naive-ui";
import { Hexagon, Rectangle, CloudUpload, Download } from "@vicons/tabler";
import { Earth, Search, TrashOutline, WarningOutline } from "@vicons/ionicons5";
import { useStore } from "vuex";
import mapUtils from "@/utils/mapUtils";
import { pointBufferRules } from "@/utils/validate";
import { formatImageRecords, ImageRecordItem } from "@/utils/formatData";
import bus from "@/utils/bus";
import { getImageRecords } from "@/api/search";
interface BufferType {
  lng: string;
  lat: string;
  width: string;
  height: string;
}

const store = useStore();
const map = computed(() => store.state.mapOptions.map);
const geometryQueryParms = computed(
  () => store.getters["mapOptions/geometryQueryParms"]
); //集合查询参数
const drawLayerObjs = computed(() => store.state.mapOptions.drawLayerObjs); //手工绘制图层
const layerObjs = computed(() => store.state.mapOptions.layerObjs); //添加到leaflet中的影像瓦片图层对象{}
const jsonLayerObjs = computed(() => store.state.mapOptions.jsonLayerObjs); //添加到leaflet中的image图层轮廓对象{}
const removable = computed(() => {
  return drawLayerObjs.value.length || Object.keys(layerObjs.value).length;
}); //重置按钮是否激活
const hasSatelliteId = computed(() => {
  return (
    store.state.mapOptions.satelliteId.length > 0 ||
    store.state.mapOptions.satelliteId > 0
  );
}); //重置按钮是否激活
const hasPolygon = computed(() => store.state.mapOptions.polygon.length > 0);
const isShowModal = ref<boolean>(false);
const isShowBufferBox = ref<boolean>(false);
const isLoading = ref<boolean>(false); //是否显示加载进度条
const formRef = ref<FormInst | null>(null);
const MAX_AREA = 10000000000000; //感兴趣区域最大面积m²,不限制
const MAX_VERTIVES = 500; //感兴趣区域最大节点数
//缓冲区参数
const buffer = reactive<BufferType>({
  lng: "",
  lat: "",
  width: "",
  height: "",
});
const drawPolygon = async () => {
  window.$message.info("点击开始绘制，双击结束绘制");
  mapUtils.removeDrawLayer(toRaw(map.value), drawLayerObjs.value); //删除已经绘制的图层
  let { points, drawLayerObjsNew, area } = await mapUtils.drawPolygon(
    toRaw(map.value)
  ); //绘制图形
  if (area > MAX_AREA || points.length > MAX_VERTIVES) {
    isShowModal.value = true; //显示警告信息
    store.commit("mapOptions/addDrawLayerObj", drawLayerObjsNew); //存储感兴趣区域的图层信息
    delAllLayers();
  } else if (area >= 0 && points.length <= MAX_VERTIVES) {
    store.dispatch("mapOptions/addRoiResult", {
      points,
      drawLayerObjsNew,
      area,
    });
  }
};
//绘制矩形
const drawRectangle = async () => {
  window.$message.info("点击拖拽完成矩形绘制");
  mapUtils.removeDrawLayer(toRaw(map.value), toRaw(drawLayerObjs.value));
  let { points, drawLayerObjsNew, area } = await mapUtils.drawRectangle(
    toRaw(map.value)
  );
  if (area > MAX_AREA || points.length > MAX_VERTIVES) {
    isShowModal.value = true; //显示警告信息
    store.commit("mapOptions/addDrawLayerObj", drawLayerObjsNew); //存储感兴趣区域的图层信息
    delAllLayers();
  } else if (area >= 0 && points.length <= MAX_VERTIVES) {
    store.dispatch("mapOptions/addRoiResult", {
      points,
      drawLayerObjsNew,
      area,
    });
  }
};
//绘制点的缓冲区
const drawPointRectBuffer = () => {
  formRef.value?.validate((errors) => {
    if (!errors) {
      isShowBufferBox.value = false;
      mapUtils.removeDrawLayer(toRaw(map.value), drawLayerObjs.value);
      let bufferPromise = mapUtils.pointRectBuffer(toRaw(map.value), buffer);
      bufferPromise.then((res) => {
        if (res.area > MAX_AREA || res.points.length > MAX_VERTIVES) {
          isShowModal.value = true; //显示警告信息
          store.commit("mapOptions/addDrawLayerObj", res.drawLayerObjs); //存储感兴趣区域的图层信息
          delAllLayers();
        } else if (res.area >= 0 && res.points.length <= MAX_VERTIVES) {
          store.dispatch("mapOptions/addRoiResult", {
            points: res.points,
            drawLayerObjsNew: res.drawLayerObjsNew,
            area: res.area,
          });
        }
      });
    } else {
      window.$message.error("输入不合法");
    }
  });
};
//重置，删除所有图形和wms图层
const delAll = () => {
  delAllLayers();
  store.commit("mapOptions/deleteAll"); //清空vuex中保存的相关数据
  bus.$emit("updateDateRange"); //更新默认日期范围
  bus.$emit("resetProductOptions"); //更新卫星多选状态
};
//导入kml或shp
const uploadClick = () => {
  window.$message.info("仅支持单个多边形");
};
//导入kml或shp
const handleFileSelect = async (data: { fileList: UploadFileInfo[] }) => {
  let file = data.fileList[0].file;
  if (file) {
    let fileFormat = file.name.split(".")[1];
    mapUtils.removeDrawLayer(toRaw(map.value), drawLayerObjs.value);
    if (fileFormat === "kml") {
      loadKML(file);
    } else if (fileFormat === "zip") {
      loadShipfile(file);
    }
  }
};
//执行查询
const query = async () => {
  if (!hasPolygon.value) return;
  if (!hasSatelliteId.value) {
    window.$message.warning("请在查询条件中选择卫星数据集");
    return;
  }
  store.commit("mapOptions/hiddenShowDrawPanel", false); //隐藏绘制面板
  isLoading.value = true;
  try {
    mapUtils.removeDrawLayer(toRaw(map.value), jsonLayerObjs.value); //移除边框数据
    mapUtils.removeDrawLayer(toRaw(map.value), layerObjs.value); //移除wms图层
    store.commit("mapOptions/initQuery"); //初始化查询，清空vuex中保存的相关数据
    console.log(geometryQueryParms.value);
    const res: ResType = await getImageRecords(geometryQueryParms.value);
    console.log(res);
    const flag = checkRes(res);
    if (!flag) return;
    const formatImages = formatImageRecords(res.info.records); //格式化数据
    let jsonLayerObjsNew = mapUtils.addGeoJSON(formatImages, toRaw(map.value)); //加载影像外边框
    store.dispatch("mapOptions/addImageResult", {
      formatImages,
      imageTotal: res.info.total,
      jsonLayerObjsNew,
      isShowResult: true,
    });
    isLoading.value = false;
    window.$message.success("数据获取成功");
  } catch (error) {
    window.$message.error("数据获取失败，请重试！");
    isLoading.value = false;
  }
};
//判断请求返回值
interface ResType {
  info: {
    current: number;
    records: ImageRecordItem[];
    total: number;
    [key: string]: any;
  };
  success: boolean;
}
function checkRes(res: ResType) {
  if (!res.success) {
    window.$message.error("数据获取失败，请重试！");
    isLoading.value = false;
    return false;
  } else if (res.info.total === 0) {
    window.$message.info("该区域无数据，请选中其它区域。");
    isLoading.value = false;
    return false;
  } else if (!!res.info.total) {
    return true;
  }
}
//处理kml文件
async function loadKML(file: File) {
  let { points, drawLayerObjsNew, area } = await mapUtils.addKml(
    file,
    toRaw(map.value)
  );
  if (area > MAX_AREA || points.length > MAX_VERTIVES) {
    isShowModal.value = true; //显示警告信息
    store.commit("mapOptions/addDrawLayerObj", drawLayerObjsNew); //存储感兴趣区域的图层信息
    delAllLayers(); //删除所有图形和影像服务
  } else if (area >= 0 && points.length <= MAX_VERTIVES) {
    store.dispatch("mapOptions/addRoiResult", {
      points,
      drawLayerObjsNew,
      area,
    });
  }
}
//处理shp文件
async function loadShipfile(file: File) {
  let { points, drawLayerObjsNew, area } = await mapUtils.addShapefile(
    file,
    toRaw(map.value)
  );
  if (area > MAX_AREA || points.length > MAX_VERTIVES) {
    isShowModal.value = true; //显示警告信息
    store.commit("mapOptions/addDrawLayerObj", drawLayerObjsNew); //存储感兴趣区域的图层信息
    delAllLayers(); //删除所有图形和影像服务
  } else if (area >= 0 && points.length <= MAX_VERTIVES) {
    store.dispatch("mapOptions/addRoiResult", {
      points,
      drawLayerObjsNew,
      area,
    });
  }
}
//删除所有已加载图层
function delAllLayers() {
  mapUtils.removeDrawLayer(toRaw(map.value), drawLayerObjs.value); //删除已经绘制的图层
  mapUtils.removeDrawLayer(toRaw(map.value), jsonLayerObjs.value); //删除影像外轮廓
  mapUtils.removeDrawLayer(toRaw(map.value), layerObjs.value); //删除影像图层对象
}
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
