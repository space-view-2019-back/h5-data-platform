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
    <div class="upload" @click = "uploadClick">
      <n-icon size="28" color="#4c4c4c">
        <cloud-upload/>
      </n-icon>
      <n-upload :on-change = "handleFileSelect" accept=".zip,.kml" :max="1" :file-list="[]">
        <span>上传shp/kml <i class="tip">(shp请压缩成zip上传)</i></span>
        <!-- <div>上传shp/kml <i class="tip">(shp请压缩成zip上传)</i></div> -->
      </n-upload>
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
    TrashOutline,
  },
  setup(props) {
    const store = useStore();
    const map = computed(() => store.state.mapOptions.map);
    const isDelLayer = computed(() => {
      return state.map
    });
    const state = reactive({
      map,
      isDelLayer,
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
        // console.log(state.map);
        mapUtils.removeDrawLayer(state.map);
      },
      handleFileSelect(evt){
        methods.delAoi();
        if(evt.event){
          let file = evt.fileList[0].file; 
          let fileFormat = file.name.split('.')[1]
          if(fileFormat === 'kml'){
            // methods.addKml(file)
            mapUtils.addKml(file,state.map)
          } else if(fileFormat === 'zip'){
            // methods.addShpfile(file)
            mapUtils.addShapefile(file,state.map)
          }
        }
      },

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
  // padding: 8px 16px;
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
  .tip{
    color: rgb(112, 112, 112);
  }
}
</style>
