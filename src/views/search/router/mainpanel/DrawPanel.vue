<template>
  <div class="draw-panel">
    <div class="polygon" @click="drawPoly">
      <n-icon size="28" color="#4c4c4c">
        <Hexagon/>
      </n-icon>
      <span>绘制多边形</span>
    </div>
    <div class="rectangle" @click="drawRect">
      <n-icon size="28" color="#4c4c4c">
        <Rectangle/>
      </n-icon>
      <span>绘制矩形</span>
    </div>
    <div class="coordinate">
      <n-icon size="28" color="#4c4c4c">
        <Earth/>
      </n-icon>
      <span>坐标输入</span>
    </div>
    <div class="upload">
      <n-icon size="28" color="#4c4c4c">
        <cloud-upload/>
      </n-icon>
      <n-upload :on-change = "handleFileSelect">
        <span>上传shp文件 <i>(请压缩成zip格式上传)</i></span>
      </n-upload>
      <!-- <input type="file" id="file" @change="handleFileSelect" /> -->
      <!-- <span>上传 shp / kml</span> -->
    </div>
    <div class="session">
      <n-icon size="28" color="#4c4c4c">
       <Download/>
      </n-icon>
      <n-upload
        action="https://www.mocky.io/v2/5e4bafc63100007100d8b70f"
        :headers="{
          'naive-info': 'hello!',
        }"
        :data="{
          'naive-data': 'cool! naive!',
        }"
      >
        <span>Import Session</span>
      </n-upload>
    </div>
    <div class="imageID">
      <n-icon size="28" color="#4c4c4c">
        <Search/>
      </n-icon>
      <span>根据影像ID查询</span>
    </div>
    <div class="delAoi" @click="delAoi">
      <n-icon size="28" color="#4c4c4c">
        <trash-outline/>
      </n-icon>
      <span>删除已选区域</span>
    </div>
  </div>
</template>

<script>
import { reactive, onMounted, toRefs, computed } from "vue";
import { NIcon, NUpload } from "naive-ui";
import { Hexagon, Rectangle, CloudUpload, Download } from '@vicons/tabler'
import { Earth, Search, TrashOutline } from '@vicons/ionicons5'
import { DrawPolygon } from '@vicons/fa'
import { useStore } from "vuex";
import mapUtils from "@/utils/mapUtils.js";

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
    TrashOutline
  },
  setup(props) {
    const store = useStore();
    const map = computed(() => store.state.mapOptions.map);
    const state = reactive({
      map,
    });
    const methods = {
      drawPoly() {
        mapUtils.drawPolygon(state.map);
        window.$message.info("点击开始绘制，双击结束绘制");
      },
      drawRect() {
        window.$message.info("点击拖拽完成矩形绘制");
        mapUtils.drawRectangle(state.map);
        //绘制完成之后，开启坐标监测事件
      },
      delAoi() {
        mapUtils.removeDrawLayer(state.map);
      },
      handleFileSelect(evt){
        methods.delAoi();
        if(evt.event){
          var file = evt.fileList[0].file; // FileList object
          var reader = new FileReader();
          reader.onload = function (e) {
            let shpfile = new L.Shapefile(e.target.result, { isArrayBufer: true });
            // shpfile.on("data:loaded", function (e) {
            //   state.map.fitBounds(shpfile.getBounds());
            // });
            shpfile.addTo(state.map);
          };
          reader.onerror = function (e) {
            console.log(e);
          };
          reader.readAsArrayBuffer(file);
        }
      }
    };
    onMounted(() => {
      
    });
    return {
      ...toRefs(state),
      ...methods,
    };
  },
};
</script>

<style lang="less" scoped>
.draw-panel > div {
  padding: 8px 16px;
  cursor: pointer;
}
.draw-panel > div:hover {
  padding: 8px 16px;
  cursor: pointer;
  background-color: rgba(0, 0, 0, 0.05);
}
.draw-panel {
  span {
    position: relative;
    left: 10px;
    bottom: 6px;
  }
  .upload,
  .session {
    display: flex;
    justify-content: center;
    align-items: center;
    span {
      left: 8px;
      bottom: -6px;
    }
  }
}
</style>
