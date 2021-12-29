// 更新日志
import { defineComponent } from "vue";
import {
  NTimeline,
  NTimelineItem,
  NSpace,
  NTag,
  NIcon,
  NButton,
  NImage,
} from "naive-ui";
import "./style.less";

// 免费遥感数据列表item
export const SensingDataItem = defineComponent({
  setup() {
    return () => {
      return (
        <div>
          <div>
            <div class="sensing-item-img">
              <NImage
                width="100"
                src="https://07akioni.oss-cn-beijing.aliyuncs.com/07akioni.jpeg"
              />
            </div>
            <div class="sensing-item-title">Landsat-8 OLI</div>
            <div class="sensing-item-detail">卫星描述</div>
            <div class="sensing-item-info">最近更新时间 累计下载次数</div>
          </div>
        </div>
      );
    };
  },
});

// 商业遥感数据列表item
export const Commercial = defineComponent({
  setup() {
    return () => (
      <div class="commercial-content flex">
        <div class="commercial-left flex-1">
          <div class="commercial-title common-flex">京师一号飞行星下点展示</div>
        </div>
        <div class="commercial-right flex-1">
          <div class="commercial-text">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
            euismod bibendum laoreet. Proin gravida dolor sit amet lacus
            accumsan et viverra justo commodo. Proin sodales pulvinar tempor.
            Cum sociis natoque penatibus et
          </div>
          <div class="commercial-btn">
            <NButton>检索/定制</NButton>
          </div>
        </div>
      </div>
    );
  },
});
