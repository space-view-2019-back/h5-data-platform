import http from "@/utils/http";

export const baseUrl = "http://192.168.10.106:9033/search/datasets";
//请求影像数据集
export function getImageRecords(params) {
  return http.post(`${baseUrl}/search`, params);
}
// 请求下载地址
export function getloadImgurls(params) {
  return http.get(`${baseUrl}/downloadZip`, params);
}

//下载影像数据
export function downloadImg(url) {
  return http.get(url);
}

//请求数据集列表
export function getDataList() {
  return http.get(`${baseUrl}/list`);
}

//请求地址列表
export function getAddressList(searchValue) {
  const params = {
    type: "query",
    postStr: {
      keyWord: searchValue,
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
