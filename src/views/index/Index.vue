<script setup lang="ts">
import { defineComponent, ref, reactive } from "vue";
import { NCarousel, NButton } from "naive-ui";
import IndexBody from "@/components/IndexBody/Index.vue";
import router from '@/router'
const downloadFreeProducts = () => {
  router.push({ path: '/search' })
}
const goProject = () => {
  router.push({ path: '/project' })
}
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
          <div class="data-product-1">
            <h3 class="f-32px">免费遥感数据</h3>
            <span class="f-18px block f-weight">汇集全球各遥感卫星最新存档数据，提供免费下载</span>
            <span class="f-14px block">包括Serinel系列、AMD系列</span>
            <div class="data-product-download">
              <n-button color="#2080F0" @click="downloadFreeProducts">查看&下载</n-button>
            </div>
          </div>
        </template>
        <template #right>
          <div class="data-storage">
            <img src="@/assets/img/storage.png" alt />
            <div class="data-storage-content">
              <span class="f-20px block">存档数据总量</span>
              <span class="f-48px">
                683.233
                <sup>T</sup>
              </span>
            </div>
          </div>
        </template>
      </index-body>
      <index-body>
        <template #left>
          <div class="data-bg">
            <img src="@/assets/img/satelite.png" alt />
          </div>
        </template>
        <template #right>
          <div class="data-product-2">
            <h3 class="f-32px">商业遥感数据</h3>
            <span class="f-18px block f-weight">整合国内外各遥感卫星资源，结合自有卫星，提供高度自由定制</span>
            <span class="f-14px block">包括Digital Globe系列、Planet系列、高分系列等</span>
            <div class="data-product-download">
              <n-button color="#2080F0" @click="downloadFreeProducts">查看&下载</n-button>
            </div>
          </div>
        </template>
      </index-body>
      <index-body>
        <template #left>
          <div class="data-product-3">
            <h3 class="f-32px">需求与项目对接</h3>
            <span class="f-18px block f-weight">有项目需求？有技术能力？</span>
            <span class="f-14px block">供需对接，专业项目经理助您轻松实现</span>
            <div class="data-product-download">
              <n-button color="#2080F0" @click="goProject">即刻前往</n-button>
            </div>
          </div>
        </template>
        <template #right>
          <div class="data-bg">
            <img src="@/assets/img/building.png" alt />
          </div>
        </template>
      </index-body>
      <div class="index-item">
        <h3 class="title">应用案例</h3>
        <div class="index-item-info">
          <div class="item-info">
            <img src="@/assets/img/case1.png" alt />
          </div>
          <div class="item-info">
            <img src="@/assets/img/case1.png" alt />
          </div>
          <div class="item-info">
            <img src="@/assets/img/case1.png" alt />
          </div>
          <div class="item-info">
            <img src="@/assets/img/case1.png" alt />
          </div>
        </div>
        <div class="index-item-info-btn">
          <n-button>查看更多</n-button>
        </div>
      </div>
      <div class="cooperative-bottom">
        <h3 class="title">合作伙伴</h3>
        <div class="cooperative-box common-flex">
          <div class="cooperative-item">
            <img src="@/assets/img/cooperation1.png" alt />
          </div>
          <div class="cooperative-item">
            <img src="@/assets/img/cooperation1.png" alt />
          </div>
          <div class="cooperative-item">
            <img src="@/assets/img/cooperation1.png" alt />
          </div>
        </div>
        <div class="cooperative-box common-flex">
          <div class="cooperative-item">
            <img src="@/assets/img/cooperation1.png" alt />
          </div>
          <div class="cooperative-item">
            <img src="@/assets/img/cooperation1.png" alt />
          </div>
          <div class="cooperative-item">
            <img src="@/assets/img/cooperation1.png" alt />
          </div>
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
  .banner {
    margin-bottom: 6px;
  }
  .index-body {
    .data-product {
      &-1,
      &-3 {
        margin: 220px 0 0 130px;
      }
      &-2 {
        margin: 220px 100px 0 0;
        text-align: right;
      }
      &-download {
        margin: 10px 20px;
        .n-button {
          width: 130px;
        }
      }
    }
    .data-storage,
    .data-bg {
      position: relative;
      img {
        width: 100%;
        height: 600px;
        object-fit: cover;
      }
      &-content {
        position: absolute;
        top: 250px;
        left: 50%;
        margin-left: -120px;
        color: #fff;
        width: 260px;
        text-align: center;
        text-shadow: 1px 1px #666;
        z-index: 9;
        sup {
          font-size: 20px;
        }
      }
    }
    .index-item {
      .title {
        margin: 50px 0;
        font-size: 32px;
        text-align: center;
      }
      .index-item-info {
        display: flex;
        justify-content: center;
        align-items: center;
        .item-info {
          margin: 0 40px;
          width: 190px;
          height: 230px;
          background-color: #ccc;
          img {
            width: 100%;
            height: 100%;
          }
        }
      }
      .index-item-info-btn {
        margin: 30px 0;
        text-align: center;
      }
    }
    .cooperative-bottom {
      margin: 0 150px;
      background-color: #f2f2f2;
      .title {
        padding: 50px 0;
        font-size: 32px;
        text-align: center;
      }
      .cooperative-box {
        .cooperative-item {
          position: relative;
          width: 237px;
          height: 78px;
          margin: 40px 30px;
          background-color: #ccc;
          img {
            position: absolute;
            top: 50%;
            margin: -15px 0 0 10px;
            width: 90%;
          }
        }
      }
    }
  }
}
</style>
