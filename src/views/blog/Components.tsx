// 更新日志
import { defineComponent } from "vue";
import { NTimeline, NTimelineItem, NSpace, NTag, NIcon } from "naive-ui";
import { StarOutlined } from "@vicons/antd";
import "./style.less";

// 时间线： 更新日志
export const UpdateLog = defineComponent({
  setup() {
    return () => {
      return (
        <>
          <NTimeline>
            <NTimelineItem content="啊" />
            <NTimelineItem
              type="success"
              title="成功"
              content="哪里成功"
              time="2018-04-03 20:46"
            />
            <NTimelineItem
              type="error"
              content="哪里错误"
              time="2018-04-03 20:46"
            />
            <NTimelineItem
              type="warning"
              title="警告"
              content="哪里警告"
              time="2018-04-03 20:46"
            />
            <NTimelineItem
              type="info"
              title="信息"
              content="是的"
              time="2018-04-03 20:46"
            />
          </NTimeline>
        </>
      );
    };
  },
});

// 平台简介
export const Introduction = defineComponent({
  setup() {
    return () => {
      return (
        <>
          <span class={["introduction-title", "block"]}>平台简介</span>
          <div class={"tag"}>
            <NSpace>
              <NTag> 爱在西元前 </NTag>
              <NTag type="success"> 不该 </NTag>
              <NTag type="warning"> 超人不会飞 </NTag>
              <NTag type="error"> 手写的从前 </NTag>
              <NTag type="info"> 哪里都是你 </NTag>
            </NSpace>
          </div>
          <div>
            <span class={["block", "lh-32px"]}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
              euismod bibendum laoreet. Proin gravida dolor sit amet lacus
              accumsan et viverra justo commodo. Proin sodales pulvinar tempor.
              Cum sociis natoque penatibus et magnis dis parturient montes,
              nascetur ridiculus mus. Nam fermentum, nulla luctus pharetra
            </span>
          </div>
          <div class={"lh-32px"}>
            <span>林东东</span> 发布在 <span>design.alipay.com</span>
            <span>2017-10-01 18:00</span>
          </div>
          <div class={["align", "flex"]}>
            <span class={"block"}>
              <NIcon size="20">
                <StarOutlined />
              </NIcon>
              156
            </span>
            <span class={"block"}>152</span>
            <span class={"block"}>1</span>
          </div>
        </>
      );
    };
  },
});
