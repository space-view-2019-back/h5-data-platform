<template>
  <div :class="isLargeDisplay ? 'container-pc' : 'container-mobile'">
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
            <h3 class="data-product-title">免费遥感数据</h3>
            <p class="data-product-content1">汇集全球各遥感卫星最新存档数据，提供免费下载</p>
            <p class="data-product-content2">包括Serinel系列、AMD系列</p>
            <div class="data-product-download">
              <n-button color="#2080F0" @click="downloadFreeProducts">查看&下载</n-button>
            </div>
          </div>
        </template>
        <template #right>
          <div class="data-storage">
            <img src="@/assets/img/storage.png" alt />
            <div class="data-storage-content">
              <span class="data-storage-content-span1">存档数据总量</span>
              <span class="data-storage-content-span2">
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
            <h3 class="data-product-title">商业遥感数据</h3>
            <p class="data-product-content1">整合国内外各遥感卫星资源，结合自有卫星，提供高度自由定制</p>
            <p class="data-product-content2">包括Digital Globe系列、Planet系列、高分系列等</p>
            <div class="data-product-download">
              <n-button color="#2080F0" @click="downloadFreeProducts">查看&下载</n-button>
            </div>
          </div>
        </template>
      </index-body>
      <index-body>
        <template #left>
          <div class="data-product-3">
            <h3 class="data-product-title">需求与项目对接</h3>
            <p class="data-product-content1">有项目需求？有技术能力？</p>
            <p class="data-product-content2">供需对接，专业项目经理助您轻松实现</p>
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

<script setup lang="ts">
import { defineComponent, ref, reactive } from "vue";
import { NCarousel, NButton } from "naive-ui";
import IndexBody from "@/components/IndexBody/Index.vue";
import router from '@/router'
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay'
const { isLargeDisplay } = useIsLargeDisplay();
const downloadFreeProducts = () => {
  router.push({ path: '/search' })
}
const goProject = () => {
  router.push({ path: '/project' })
}
</script>

<style scoped lang="scss">
//pc
.container-pc {
  .banner {
    margin-bottom: 6px;
    .carousel-img {
      width: 100%;
      height: 320px;
      object-fit: cover;
    }
  }

  .index-body {
    .data-product {
      &-title {
        font-size: 32px;
      }
      &-content1 {
        font-size: 18px;
        font-weight: bold;
      }
      &-content2 {
        font-size: 14px;
      }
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
    .data-storage {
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
        &-span1 {
          font-size: 20px;
          display: block;
        }
        &-span2 {
          font-size: 48px;
          display: block;
          sup {
            font-size: 20px;
          }
        }
      }
    }
    .data-bg {
      position: relative;
      img {
        width: 100%;
        height: 600px;
        object-fit: cover;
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
          img {
            width: 100%;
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
//mobile
.container-mobile {
  .banner {
    margin-bottom: 2px;
    .carousel-img {
      width: 100%;
      height: 150px;
      object-fit: cover;
    }
  }

  .index-body {
    .data-product {
      &-title {
        font-size: 16px;
      }
      &-content1 {
        font-size: 14px;
        line-height: 16px;
      }
      &-content2 {
        font-size: 12px;
        line-height: 16px;
        color: #777;
      }
      &-1,
      &-3 {
        margin: 10px 6px 0 10px;
      }
      &-2 {
        margin: 10px 10px 0 4px;
        text-align: right;
      }
      &-download {
        margin: 10px 20px;
        .n-button {
          width: 66px;
          height: 22px;
          font-size: 12px;
        }
      }
    }
    .data-storage {
      position: relative;
      img {
        width: 100%;
        height: 160px;
        object-fit: cover;
      }
      &-content {
        position: absolute;
        top: 50px;
        left: 50%;
        width: 150px;
        transform: translateX(-50%);
        color: #fff;
        text-align: center;
        text-shadow: 1px 1px #666;
        z-index: 9;
        &-span1 {
          font-size: 16px;
          display: block;
        }
        &-span2 {
          font-size: 22px;
          sup {
            font-size: 12px;
          }
        }
      }
    }
    .data-bg {
      position: relative;
      img {
        width: 100%;
        height: 160px;
        object-fit: cover;
      }
    }
    .index-item {
      .title {
        margin: 10px 0;
        font-size: 18px;
        text-align: center;
      }
      .index-item-info {
        display: flex;
        justify-content: space-between;
        align-items: center;
        // background-color: pink;
        margin: 0 2px;
        .item-info {
          width: calc(25% - 2px);
          img {
            width: 100%;
          }
        }
      }
      .index-item-info-btn {
        margin: 5px 0;
        text-align: center;
      }
    }
    .cooperative-bottom {
      margin: 0 10px;
      background-color: #f2f2f2;
      .title {
        padding: 10px 0;
        font-size: 18px;
        text-align: center;
      }
      .cooperative-box {
        .cooperative-item {
          position: relative;
          width: 30%;
          height: 30px;
          margin: 5px 10px;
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
