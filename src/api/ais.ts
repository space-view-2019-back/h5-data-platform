import http from "@/utils/http";
import qs from "qs";
import globalVariable from "@/utils/globalVariable";

//获取船舶数据
interface ShipList {
  shipType: Array<number>;
  shipStatus: Array<string>;
  shipLength: [number, number];
}
export function getShipList(params: ShipList) {
  let paramsJson = JSON.stringify(params);
  return http.post(
    `${globalVariable.baseUrl.dataPlatform}/ais/ship/datasets`,
    paramsJson
  );
}

//单船检索
interface SingleShip {
  mmsi?: string;
  imo?: string;
  callSign?: string;
  name?: string;
}
export function getSingleShip(params: SingleShip) {
  return http.post(
    `${globalVariable.baseUrl.dataPlatform}/ais/ship/list?${qs.stringify(
      params
    )}`
  );
}

//单船轨迹检索
interface SingleShipTrack {
  mmsi: string;
  startDate: number;
  endDate: number;
}
export function getSingleShipTrack(params: SingleShipTrack) {
  return http.post(
    `${globalVariable.baseUrl.dataPlatform}/ais/ship/track?${qs.stringify(
      params
    )}`
  );
}
