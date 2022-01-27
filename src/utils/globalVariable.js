//点的缓冲区，表单验证
const pointBufferRules = {
  lng: {
    required: true,
    validator(rule, value) {
      if (!value) {
        return new Error("请输入经度");
      } else if (!/^(\-)?\d+(\.\d{0,})?$/.test(value)) {
        return new Error("经度取值范围(-180,180),如114.2655");
      } else if (Number(value) >= 180 || Number(value) <= -180) {
        return new Error("经度取值范围(-180,180)");
      }
      return true;
    },
    trigger: ["input", "blur"],
  },
  lat: {
    required: true,
    validator(rule, value) {
      if (!value) {
        return new Error("请输入纬度");
      } else if (!/^(\-)?\d+(\.\d{0,})?$/.test(value)) {
        return new Error("纬度取值范围(-90,90),如23.2214");
      } else if (Number(value) >= 90 || Number(value) <= -90) {
        return new Error("经度取值范围(-90,90)");
      }
      return true;
    },
    trigger: ["input", "blur"],
  },
  width: {
    required: true,
    validator(rule, value) {
      if (!value) {
        return new Error("请输入长度");
      } else if (!/^\d+(\.\d{0,})?$/.test(value)) {
        return new Error("长度必须是正数,如20.15");
      } else if (Number(value) >= 500 || Number(value) <= 0) {
        return new Error("长度取值范围(0,500)");
      }
      return true;
    },
    trigger: ["input", "blur"],
  },
  height: {
    required: true,
    validator(rule, value) {
      if (!value) {
        return new Error("请输入宽度");
      } else if (!/^\d+(\.\d{0,})?$/.test(value)) {
        return new Error("长度必须是正数,如20.15");
      } else if (Number(value) >= 500 || Number(value) <= 0) {
        return new Error("长度取值范围(0,500)");
      }
      return true;
    },
    trigger: ["input", "blur"],
  },
}

export {
  pointBufferRules
}