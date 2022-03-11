import { checkUser, checkMobile } from "@/api/login";

//点的缓冲区，表单验证
const pointBufferRules = {
  lng: {
    required: true,
    validator(rule: any, value: any) {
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
    validator(rule: any, value: any) {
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
    validator(rule: any, value: any) {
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
    validator(rule: any, value: any) {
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
};

//用户登录表单验证
const userRules = {
  username: {
    required: true,
    validator(rule: any, value: any) {
      value = value.trim();
      const uPattern = /^[a-zA-Z0-9_-]{6,16}$/;
      if (uPattern.test(value)) {
        return true;
      } else {
        return new Error("用户名要求6到16位，字母、数字、下划线或减号");
      }
    },
    trigger: ["blur"],
  },
  password: {
    required: true,
    validator(rule: any, value: any) {
      const uPattern = /^[a-zA-Z0-9_-]{6,16}$/;
      if (uPattern.test(value)) {
        return true;
      } else {
        return new Error("密码要求6到16位，字母、数字、下划线或减号");
      }
    },
    trigger: ["blur"],
  },
};

//手机登录表单验证
const phoneRules = {
  mobile: {
    required: true,
    trigger: ["blur"],
    validator: (rule: any, value: any) => {
      value = value.trim();
      console.log(value);
      if (!value) {
        return new Error("手机号码不能为空");
      } else if (!/^1[3456789]\d{9}$/.test(value)) {
        return new Error("手机号码有误，请重填");
      } else {
        return true;
      }
    },
  },
  smsCode: {
    required: true,
    trigger: ["blur"],
    validator: (rule: any, value: any) => {
      if (!value) {
        return new Error("验证码不能为空");
      } else {
        return true;
      }
    },
  },
};

//用户注册表单验证
const registerRules = {
  username: {
    required: true,
    trigger: ["blur"],
    validator: (rule: any, value: any) => {
      return new Promise<void>((resolve, reject) => {
        const uPattern = /^[a-zA-Z0-9_-]{6,16}$/;
        if (uPattern.test(value)) {
          checkUser({ username: value }).then((res) => {
            if (res?.success) {
              resolve();
            } else {
              reject(Error(res.msg));
            }
          });
        } else {
          reject(Error("用户名要求6到16位，字母、数字、下划线或减号"));
        }
      });
    },
  },
  password: {
    required: true,
    validator: (rule: any, value: any) => {
      const uPattern = /^[a-zA-Z0-9_-]{6,16}$/;
      if (uPattern.test(value)) {
        return true;
      } else {
        return new Error("密码要求6到16位，字母、数字、下划线或减号");
      }
    },
    trigger: ["blur"],
  },
  mobile: {
    required: true,
    trigger: ["blur"],
    validator: (rule: any, value: any) => {
      return new Promise<void>((resolve, reject) => {
        if (!value) {
          reject(Error("手机号码不能为空"));
        } else if (!/^1[3456789]\d{9}$/.test(value)) {
          reject(Error("手机号码有误，请重填"));
        } else {
          checkMobile({ mobile: value }).then((res) => {
            if (res?.success) {
              resolve();
            } else {
              reject(Error(res.msg));
            }
          });
        }
      });
    },
  },
  smsCode: {
    required: true,
    trigger: ["blur"],
    validator: (rule: any, value: any) => {
      if (!value) {
        return new Error("验证码不能为空");
      } else {
        return true;
      }
    },
  },
};

export { pointBufferRules, userRules, phoneRules, registerRules };
