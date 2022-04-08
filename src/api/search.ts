import http from "@/utils/http";
import qs from "qs";
import globalVariable from "@/utils/globalVariable";

export const baseUrl = "http://192.168.10.106:7896/search/datasets";

//请求影像数据集
export function getImageRecords(params: string) {
  return http.post(
    `${globalVariable.baseUrl.dataPlatform}/search/datasets/search`,
    params
  );
}

/* 请求下载地址 */
interface ImgDownload {
  id: string;
}
export function getloadImgUrl(params: ImgDownload) {
  return http.post(
    `${
      globalVariable.baseUrl.dataPlatform
    }/search/datasets/downloadUrl?${qs.stringify(params)}`
  );
}

//请求数据集列表
export function getDataList() {
  return http.get(
    `${globalVariable.baseUrl.dataPlatform}/search/datasets/list`
  );
}

//下载影像
export function downloadImageByUrl(params: any) {
  return http.get(
    `${
      globalVariable.baseUrl.dataPlatform
    }/search/datasets/downloadZip?${qs.stringify(params)}`
  );
}

//请求地址列表
export function getAddressList(keyWord: string) {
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
    tk: globalVariable.key.tdkKey,
  };
  return http.get(globalVariable.baseUrl.tdk, params);
}
