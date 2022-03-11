import http from "@/utils/http";
import qs from "qs";

export const baseUrl = "http://192.168.10.106:7896/search/datasets";
//请求影像数据集
export function getImageRecords(params) {
  return http.post(`${baseUrl}/search`, params);
}
// 请求下载地址
export function getloadImgUrl(params) {
  return http.post(`${baseUrl}/downloadUrl?${qs.stringify(params)}`);
}

//请求数据集列表
export function getDataList() {
  return http.get(`${baseUrl}/list`);
}

//下载影像
export function downloadImageByUrl(params) {
  return http.get(`${baseUrl}/downloadZip?${qs.stringify(params)}`);
}

//请求地址列表
export function getAddressList(keyWord) {
  const params = {
    type: "query",
    postStr: {
      keyWord,
      queryType: 7,
      start: 0,
      mapBound: "-180,-90,180,90",
      level: 18,
      count: 5,
      specify: 156330100,
    },
    tk: "d5bfee021b7bd548a4c24cd3fe22031c",
  };
  return http.get("https://api.tianditu.gov.cn/v2/search", params);
}
