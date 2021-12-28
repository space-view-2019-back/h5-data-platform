<script setup lang="ts">
import { defineComponent, ref, reactive } from "vue";
import { NCarousel, NButton } from "naive-ui";
import IndexBody from "@/components/IndexBody/Index.vue";
</script>
<template>
  <div class="container">
    <div class="banner">
      <n-carousel trigger="hover">
        <img
          class="carousel-img"
          src="https://naive-ui.oss-cn-beijing.aliyuncs.com/carousel-img/carousel1.jpeg"
        />
        <img
          class="carousel-img"
          src="https://naive-ui.oss-cn-beijing.aliyuncs.com/carousel-img/carousel2.jpeg"
        />
        <img
          class="carousel-img"
          src="https://naive-ui.oss-cn-beijing.aliyuncs.com/carousel-img/carousel3.jpeg"
        />
        <img
          class="carousel-img"
          src="https://naive-ui.oss-cn-beijing.aliyuncs.com/carousel-img/carousel4.jpeg"
        />
      </n-carousel>
    </div>
    <div class="index-body">
      <index-body>
        <template #left>
          <div>
            <h3>免费遥感数据</h3>
            <span>汇集全球各遥感卫星最新存档数据，提供免费下载</span>
            <span>包括Serinel系列、AMD系列</span>
            <div>
              <n-button>查看&下载</n-button>
            </div>
          </div>
        </template>
        <template #right>
          <div>
            <span class="f-20px block">存档数据总量</span>
            <span class="f-16px block">66899T</span>
          </div>
        </template>
      </index-body>
      <index-body>
        <template #left>
          <div>
            <h3>免费遥感数据</h3>
          </div>
        </template>
        <template #right>
          <div>
            <h3>免费遥感数据</h3>
            <span>汇集全球各遥感卫星最新存档数据，提供免费下载</span>
            <span>包括Serinel系列、AMD系列</span>
            <div>
              <n-button>查看&下载</n-button>
            </div>
          </div>
        </template>
      </index-body>
      <index-body>
        <template #left>
          <div>
            <h3>免费遥感数据</h3>
            <span>汇集全球各遥感卫星最新存档数据，提供免费下载</span>
            <span>包括Serinel系列、AMD系列</span>
            <div>
              <n-button>即可前往</n-button>
            </div>
          </div>
        </template>
        <template #right>
          <div></div>
        </template>
      </index-body>
      <div class="index-item column m-b-10px">
        <h3>应用案例</h3>
        <div class="index-item-info flex">
          <div class="item-info"></div>
          <div class="item-info"></div>
          <div class="item-info"></div>
          <div class="item-info"></div>
        </div>
        <div class="index-item-info-btn">
          <n-button>查看更多</n-button>
        </div>
      </div>
      <div class="cooperative-bottom column">
        <h3>合作伙伴</h3>
        <div class="cooperative-box flex">
          <div class="cooperative-item"></div>
          <div class="cooperative-item"></div>
          <div class="cooperative-item"></div>
        </div>
        <div class="cooperative-box flex">
          <div class="cooperative-item"></div>
          <div class="cooperative-item"></div>
          <div class="cooperative-item"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.carousel-img {
  width: 100%;
  height: 320px;
  object-fit: cover;
}
.container {
  .index-body {
    .column {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .index-item {
      height: 420px;
      .index-item-info {
        width: 80%;
        height: 320px;
        padding: 10px 0;
        .item-info {
          flex: 1;
          height: 100%;
          background-color: #ccc;
          margin: 0 5px;
        }
      }
    }
    .cooperative-bottom {
      height: 620px;
      .cooperative-box {
        margin-top: 50px;
        height: 120px;
        width: 60%;
        .cooperative-item {
          flex: 1;
          margin: 5px;
          background-color: #ccc;
        }
      }
    }
  }
}
</style>
