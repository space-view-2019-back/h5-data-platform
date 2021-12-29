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
      <div @click = "isShowBufferBox = true">
        <n-icon size="28" color="#4c4c4c">
          <Earth/>
        </n-icon>
        <span>点生成缓冲区</span>
      </div>
      <n-modal v-model:show="isShowBufferBox">
        <n-card style="width: 400px;" :bordered="false" >
          <div class="bufferTitle">
            输入缓冲区参数
          </div>
          <div class="coor-input">
            <div class="lng">
              <span>经度:</span>
              <n-input type="number" v-model:value="lng" placeholder="格式如:114.421" @input="bufferValid($event,'lng')" clearable />
            </div>
            <div>
              <span>纬度:</span>
              <n-input type="number" v-model:value="lat" placeholder="格式如:25.253"  @input="bufferValid($event,'lat')" clearable />
            </div>
            <div>
              <span>缓冲半径(单位Km):</span>
              <n-input type="number" v-model:value="radius" placeholder="格式如:2.25"  @input="bufferValid($event,'radius')" clearable />
            </div>
          </div>
          <div class="bufferFooter">
            <n-button @click="isShowBufferBox = false">取消</n-button>
            <n-button color="#666" @click="drawPointBuffer">确定</n-button>
          </div>
        </n-card>
      </n-modal>
    </div>
    <div class="upload" @click = "uploadClick">
      <n-icon size="28" color="#4c4c4c">
        <cloud-upload/>
      </n-icon>
      <n-upload :on-change = "handleFileSelect" accept=".zip,.kml" :max="1" :file-list="[]">
        <span>上传shp/kml <i class="tip">(shp请压缩成zip上传)</i></span>
      </n-upload>
    </div>
    <!-- <div class="session">
      <n-icon size="28" color="#4c4c4c">
       <Download/>
      </n-icon>
      <n-upload>
        <span>Import Session</span>
      </n-upload>
    </div> -->
    <div class="imageID">
      <div @click = "isShowImageSearchBox = true">
        <n-icon size="28" color="#4c4c4c">
          <Search/>
        </n-icon>
        <span>根据影像ID查询</span>
      </div>
      <n-modal v-model:show="isShowImageSearchBox">
        <n-card style="width: 400px;" :bordered="false" >
          <div class="searchIDTitle">
            根据影像ID查询
          </div>
          <div class="coor-input">
            <div class="lng">
              <n-input type="text" v-model:value="imageID" placeholder="输入影像ID编号，点确定按钮搜索" autofocus clearable />
            </div>
          </div>
          <div class="bufferFooter">
            <n-button @click="isShowImageSearchBox = false">取消</n-button>
            <n-button color="#666" @click="searchImageByID">确定</n-button>
          </div>
        </n-card>
      </n-modal>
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
import { NIcon, NUpload, NModal, NCard, NInput, NButton } from "naive-ui";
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
    NModal,
    NCard,
    NInput,
    NButton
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
      isShowBufferBox: false,
      lng:null,
      lat:null,
      radius:null,
      lngValid:false,
      latValid:false,
      radiusValid:false,
      isShowImageSearchBox:false,
      imageID:''
    });
    const methods = {
      //绘制多边形
      drawPoly() {
        mapUtils.drawPolygon(state.map);
        window.$message.info("点击开始绘制，双击结束绘制");
      },
      //绘制矩形
      drawRect() {
        window.$message.info("点击拖拽完成矩形绘制");
        mapUtils.drawRectangle(state.map);
      },
      //绘制点的缓冲区
      drawPointBuffer(){
        methods.delAoi();
        state.isShowBufferBox = false;
        let isValid = state.lngValid && state.latValid && state.radiusValid 
        if(isValid){
          mapUtils.drawMark(state.lng, state.lat, state.map)
          mapUtils.pointBuffer(state.lng, state.lat, state.radius, state.map)
        }else {
          window.$message.error("输入不合法");
        }
      },
      //删除所有图形
      delAoi() {
        mapUtils.removeDrawLayer(state.map);
      },
      //导入kml或shp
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
      //校验经纬度和半径输入合法性
      bufferValid(val,index){
        let intPart = Number(val.split('.')[0])
        switch (index) {
          case 'lng':
            if(intPart>=180 || intPart<= -180){
              window.$message.error("经度值范围需满足:(-180,180)");
              state.lngValid = false;
            }else{
              state.lngValid = true;
            }
            break;
          case 'lat':
            if(intPart>=90 || intPart<= -90){
              window.$message.error("纬度值范围需满足:(-90,90)");
              state.latValid = false;
            }else{
              state.latValid = true;
            }
            break;
          case 'radius':
            if(intPart>=300 || intPart<= 0){
              window.$message.error("半径不合法，阈值(0,300)");
              state.radiusValid = false;
            }else{
              state.radiusValid = true;
            }
            break;
          default:
            break;
        }
      },
      //根据ID编号搜索影像
      searchImageByID(){
        state.isShowImageSearchBox = false;
        console.log(state.imageID);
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
  .coor-input{
    span{
      display: inline-block;
      width: 200px;
      background-color: #000;
    }
  }
  .bufferTitle {
    height: 32px;
    color: #fff;
    background-color: rgb(17, 17, 17) !important;
  }
  /deep/ .n-button{
    // background-color: #000 !important;
    // float: right;
    width: 200px;
  }
}
</style>
