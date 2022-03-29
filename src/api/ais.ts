import http from "@/utils/http";
import qs from "qs";

const baseUrl = "http://192.168.10.192:9090/";

//获取船舶数据
interface ShipList {
  shipType: Array<number>;
  shipStatus: Array<string>;
  shipLength: [number, number];
}
export function getShipList(params: ShipList) {
  let paramsJson = JSON.stringify(params);
  return http.post(`${baseUrl}/search/datasets`, paramsJson);
}

//单船检索
interface SingleShip {
  mmsi?: string;
  imo?: string;
  callSign?: string;
  name?: string;
}
export function getSingleShip(params: SingleShip) {
  return http.post(`${baseUrl}search/ship?${qs.stringify(params)}`);
}

//单船轨迹检索
interface SingleShipTrack {
  mmsi: string;
  startDate: number;
  endDate: number;
}
export function getSingleShipTrack(params: SingleShipTrack) {
  // let paramsJson = JSON.stringify(params);
  // return http.post(`${baseUrl}search/track`, paramsJson);
  return http.post(`${baseUrl}search/track?${qs.stringify(params)}`);
}
