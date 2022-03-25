import http from "@/utils/http";
import qs from "qs";

const baseUrl = "http://192.168.10.192:9090/";

export function getShipList({ shipType, shipSpeed, shipLength }) {
  return http.post(
    `${baseUrl}search/datasets?${qs.stringify({
      shipType,
      shipSpeed,
      shipLength,
    })}`
  );
}
