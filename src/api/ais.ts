import http from "@/utils/http";
import qs from "qs";
import globalVariable from "@/utils/globalVariable";

interface ShipList {
  shipType?: number[];
  shipStatus?: string[];
  shipLength?: number[];
}

interface SingleShip {
  mmsi?: string;
  imo?: string;
  callSign?: string;
  name?: string;
}

interface SingleShipTrack {
  mmsi: string;
  startDate: string;
  endDate: string;
}

interface RegionShip {
  geom: string;
  startDate: string;
  endDate: string;
}

enum Api {
  GetAllShip = "/ais/ship/datasetsAll",
  GetSingleShip = "/ais/ship/singleShip",
  GetShipTrack = "/ais/ship/searchTrack",
  GetRegionShip = "/ais/ship/regionSearch",
}

/* 获取所有船舶 */
export function getAllShipApi() {
  return http.post(`${globalVariable.baseUrl.dataPlatform}` + Api.GetAllShip);
}

/* 获取船舶数据 */
export function getShipListApi(params: ShipList) {
  let paramsJson = JSON.stringify(params);
  return http.post(
    `${globalVariable.baseUrl.dataPlatform}/ais/ship/datasets`,
    paramsJson
  );
}

/* 单船检索 */
export function getSingleShip(params: SingleShip) {
  return http.post(
    `${globalVariable.baseUrl.dataPlatform}${Api.GetSingleShip}?` + qs.stringify(params)
  );
}

/* 单船轨迹检索 */
export function getSingleShipTrack(params: SingleShipTrack) {
  return http.postJson(
    `${globalVariable.baseUrl.dataPlatform}${Api.GetShipTrack}`,
    params
  );
}

/* 区域检索 */
export function getRegionShipApi(params: RegionShip) {
  return http.postJson(
    `${globalVariable.baseUrl.dataPlatform}${Api.GetRegionShip}`,
    params
  );
}
