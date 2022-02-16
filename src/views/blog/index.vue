<template>
  <div :class="isLargeDisplay ? 'blog-container-pc' : 'blog-container-mobile'">
    <div class="flex blog-container-box">
      <div class="blog-update">
        <update-log />
      </div>
      <div class="blog-introduction">
        <div class="introduction-content-box">
          <introduction />
          <introduction />
          <div class="load-more">
            <NButton>加载更多...</NButton>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { defineComponent, ref, reactive } from "vue";
import { NButton } from "naive-ui";
import UpdateLog from "./components/UpdateLog.vue";
import Introduction from "./components/Introduction.vue";
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay';
export default {
  components: { NButton, UpdateLog, Introduction },
  setup() {
    const { isLargeDisplay } = useIsLargeDisplay();
    return {
      isLargeDisplay
    }
  },
}
</script>

<style scoped lang="scss">
//pc
.blog-container-pc {
  width: 80%;
  margin: 0 auto;
  .blog-container-box {
    margin-top: 50px;
  }
  .blog-update {
    flex: 2;
    margin-right: 10px;
    border-right: 1px solid #ccc;
  }
  .blog-introduction {
    flex: 5;
    margin-left: 50px;
    .load-more {
      margin: 20px;
      text-align: center;
    }
  }
}
//mobile
.blog-container-mobile {
  margin: 48px 10px 0;
  .blog-container-box {
    margin-top: 20px;
  }
  .blog-update {
    flex: 2;
    border-right: 1px solid #ccc;
  }
  .blog-introduction {
    flex: 5;
    margin-left: 10px;
    .load-more {
      margin: 10px;
      text-align: center;
    }
  }
}
</style>
