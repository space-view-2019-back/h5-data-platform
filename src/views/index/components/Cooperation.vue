<template>
  <div :class="isLargeDisplay ? 'cooperative-pc' : 'cooperative-mobile'">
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
</template>

<script setup lang="ts">
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay';

const { isLargeDisplay } = useIsLargeDisplay();

</script>

<style lang="scss" scoped>
//pc
.cooperative-pc {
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
//mobile
.cooperative-mobile {
  margin: 0 6px;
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
</style>