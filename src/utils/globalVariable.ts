/**
 * 用到的接口域名集合
 */
const baseUrl = {
  /**
   * 数据平台URL
   */
  dataPlatform: "http://10.67.206.44:8901",
  // dataPlatform: "https://backend.qxsjcloud.com",
  /**
   * 天地图URL
   */
  tdk: "https://api.tianditu.gov.cn/v2/search",
};

/**
 * 用到的Token集合
 */
const key = {
  /* 高德地图开发者key */
  // amapWebApiKey: "cafb6f8ddc1be4639341d42f6d85adbe",
  /* 天地图key */
  tdkKey: "d5bfee021b7bd548a4c24cd3fe22031c",
};

export default {
  baseUrl,
  key,
};
