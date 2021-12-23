<template>
  <div class="search" >
    <Map />
    <MainPanel class="main-panel" />
    <div class="logo">
      <img src="@/assets/img/qxsj-logo.ace19e7b.png" alt="" />
    </div>
    <div class="test">
      <el-upload
        class="upload-demo"
        ref="upload"
        action=""
        :auto-upload="false"
        :on-change="handleChange"
        :on-remove="handleRemove"
        :limit="1"
      >
        Click to upload
      </el-upload>
    </div>
  </div>
</template>

<script>
import { useMessage, NDialog } from "naive-ui";
import Map from "./router/Map.vue";
import MainPanel from "./router/MainPanel.vue";
import { reactive, onMounted, toRefs } from "vue";

export default {
  components: {
    useMessage,
    NDialog,
    Map,
    MainPanel,
  },
  setup(props) {
    const state = reactive({});
    const methods = {
      handleChange(file){
        console.log(file);
        // let path = methods.getInputURL(file);
        setTimeout(() => {
          let path = methods.getInputURL(file.raw)
          console.log(path);
        }, 3000);
      },
      handleRemove(file){
        console.log(file);
      },
      getInputURL(file) {
        debugger
        var url = null;
        if(window.createObjcectURL != undefined) {
          url = window.createOjcectURL(file);
        } else if(window.URL != undefined) {
          // url = window.URL.createObjectURL(file);
          url = window.URL.createObjectURL(file);
        } else if(window.webkitURL != undefined) {
          url = window.webkitURL.createObjectURL(file);
        }
      return url;
      }
      
    };
    onMounted(() => {});
    return {
      ...toRefs(state),
      ...methods,
    };
  },
};
</script>

<style lang="less" scoped>
.search{
  -moz-user-select:none;/*火狐*/
  -webkit-user-select:none;/*webkit浏览器*/
  -ms-user-select:none;/*IE10*/
  -khtml-user-select:none;/*早期浏览器*/
  user-select:none;
  .main-panel {
    position: absolute;
    left: 7px;
    top: 7px;
    z-index: 9;
  }
  .logo {
    position: absolute;
    right: 20px;
    top: 0px;
    z-index: 9;
    img {
      width: 80px;
      height: 80px;
    }
  }
  .test{
    position: absolute;
    right: 200px;
    top: 0px;
    z-index: 9;
  }

}

</style>
