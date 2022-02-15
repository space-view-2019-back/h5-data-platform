<template>
  <div :class="isLargeDisplay ? 'introduction-main-pc' : 'introduction-main-mobile'">
    <span class="introduction-title">平台简介</span>
    <div class="tag">
      <NSpace>
        <NTag>爱在西元前</NTag>
        <NTag>不该</NTag>
        <NTag>超人不会飞</NTag>
        <NTag>手写的从前</NTag>
        <NTag>哪里都是你</NTag>
      </NSpace>
    </div>
    <div>
      <p class="content">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        Aenean euismod bibendum laoreet. Proin gravida dolor sit amet
        lacus accumsan et viverra justo commodo. Proin sodales
        pulvinar tempor. Cum sociis natoque penatibus et magnis dis
        parturient montes, nascetur ridiculus mus. Nam fermentum,
        nulla luctus pharetra
      </p>
    </div>
    <div class="detail">
      <span class="introduction-text-active">林东东</span> 发布在
      <span class="introduction-text-active">design.alipay.com</span>
      <span class="introduction-text-time">2017-10-01 18:00</span>
    </div>
    <div class="introduction-footer">
      <div class="align flex border introduction-icon-item">
        <NIcon size="16">
          <StarOutlined />
        </NIcon>
        <span>156</span>
      </div>
      <div class="align flex border introduction-icon-item">
        <NIcon size="16">
          <LikeOutlined />
        </NIcon>
        <span>156</span>
      </div>
      <div class="align flex introduction-icon-item">
        <NIcon size="16">
          <MessageOutlined />
        </NIcon>
        <span>1</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { NSpace, NTag, NIcon } from "naive-ui";
import { StarOutlined, LikeOutlined, MessageOutlined } from "@vicons/antd";
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay';

const { isLargeDisplay } = useIsLargeDisplay();
</script>

<style scoped lang="scss">
//pc
.introduction-main-pc {
  border-bottom: 1px solid #ccc;
  padding-bottom: 15px;
  .introduction-title {
    display: block;
    line-height: 64px;
    font-weight: bold;
    font-size: 20px;
  }
  .tag {
    :deep(.n-tag) {
      border-radius: 3px;
    }
    :deep(.n-tag__content) {
      color: #000000a5;
    }
  }
  .content {
    font-size: 14px;
    margin-top: 10px;
    color: #000000a5;
  }
  .detail {
    line-height: 48px;
    .introduction-text-active {
      color: #1890ff;
    }
    .introduction-text-time {
      color: #0000003f;
      margin-left: 10px;
    }
  }

  .introduction-footer {
    display: flex;
    align-items: center;
  }
  .border {
    border-right: 2px solid #ccc;
  }
  .introduction-icon-item {
    margin-right: 20px;
    padding-right: 20px;
    color: #00000072;
  }
}
//mobile
.introduction-main-mobile {
  border-bottom: 1px solid #ccc;
  padding-bottom: 10px;
  .introduction-title {
    display: block;
    margin: 5px 0;
    text-align: center;
    font-weight: bold;
    font-size: 16px;
  }
  .tag {
    :deep(.n-tag) {
      height: 24px;
      border-radius: 3px;
    }
    :deep(.n-tag__content) {
      font-size: 12px;
      color: #000000a5;
    }
  }
  .content {
    margin-right: 4px;
    font-size: 14px;
    margin: 10px 0;
    color: #000000a5;
  }
  .detail {
    margin: 4px 4px 0;
    padding-top: 4px;
    border-top: 1px solid #eee;
    font-size: 12px;
    .introduction-text-active {
      color: #1890ff;
    }
    .introduction-text-time {
      display: block;
      text-align: right;
      font-size: 8px;
      color: #0000003f;
    }
  }

  .introduction-footer {
    display: flex;
    align-items: center;
  }

  .introduction-icon-item {
    margin-right: 10px;
    padding-right: 10px;
    color: #00000072;
  }
}
</style>
