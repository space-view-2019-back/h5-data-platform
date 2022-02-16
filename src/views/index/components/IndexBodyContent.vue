<template>
  <div :class="isLargeDisplay ? 'body-pc' : 'body-mobile'">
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
  </div>
</template>

<script setup lang="ts">
import { NButton } from "naive-ui";
import IndexBody from "@/components/IndexBody/Index.vue";
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay';
import router from '@/router';

const { isLargeDisplay } = useIsLargeDisplay();
const downloadFreeProducts = () => {
  router.push({ path: '/search' })
}
const goProject = () => {
  router.push({ path: '/project' })
}
</script>

<style lang="scss" scoped>
//pc
.body-pc {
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
}
//mobile
.body-mobile {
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
}
</style>