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

interface DayTotal {
  satelliteIds: string[];
  startDate: string;
  endDate: string;
}
enum Api {
  GetSingleShip = "/ais/ship/singleShip",
  GetShipTrack = "/ais/ship/searchTrack",
  GetRegionShip = "/ais/ship/regionSearch",
  GetMMSI = "/ais/ship/mmsi",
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

/* 获取卫星列表 */
export function aisSatelliteApi() {
  return http.post(`${globalVariable.baseUrl.dataPlatform}/ais/data/aisSatellite`);
}

/* 区域检索 */
export function dayTotalApi(params: DayTotal) {
  return http.postJson(
    `${globalVariable.baseUrl.dataPlatform}/ais/ship/dayTotal`,
    params
  );
}

/* mmsi模糊检索 */
export function getMMSI(mmsi: string) {
  return http.post(
    `${globalVariable.baseUrl.dataPlatform}${Api.GetMMSI}?` +
      qs.stringify({
        mmsi,
      })
  );
}
