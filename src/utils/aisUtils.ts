import * as L from "leaflet";
import { ShipListType } from "@/views/ais/components/typing";

/**
 * 加载船只
 */
interface Options {
  iconUrls?: { [key: string]: string };
  iconSize?: [number, number];
  iconAnchor?: [number, number];
}
export const addAisShip = function (
  map: L.Map,
  shipList: ShipListType[],
  aisShipLayer: any,
  options: Options
) {
  const markers: L.Marker<any>[] = [];
  shipList.forEach((item) => {
    let html = `
    <h3>船只详情:</h3>
    <table border="1" cellspacing="0" width="500px" height="240px">
      <tr>
        <td class="title">船名</td>
        <td>${item.shipName || "-"}</td>
        <td class="title">中文船名</td>
        <td>-</td>
      </tr>
      <tr>
        <td class="title">呼号</td>
        <td>${item.callSign || "-"}</td>
        <td class="title">MMSI</td>
        <td>${item.mmsi || "-"}</td>
      </tr>
      <tr>
        <td class="title">IMO</td>
        <td>${item.imo || "-"}</td>
        <td class="title">类型</td>
        <td>${item.shipTypeDesc || "-"}</td>
      </tr>
      <tr>
        <td class="title">状态</td>
        <td>${item.shipStatusDesc || "-"}</td>
        <td class="title">长宽吃水</td>
        <td>${item.length || "-"}m x ${item.width || "-"}m x ${
      item.draught || "-"
    }m</td>
      </tr>
      <tr>
        <td class="title">经度</td>
        <td>${
          item.longitude === undefined
            ? "-"
            : item.longitude > 0
            ? item.longitude + "°E"
            : Math.abs(item.longitude) + "°W"
        }</td>
        <td class="title">纬度</td>
        <td>${
          item.latitude === undefined
            ? "-"
            : item.latitude > 0
            ? item.latitude + "°N"
            : Math.abs(item.latitude) + "°S"
        }</td>
      </tr>
      <tr>
        <td class="title">船首向</td>
        <td>${
          item.bowDirection === 0
            ? "0°"
            : item.bowDirection || item.bowDirection + "°"
        }</td>
        <td class="title">航迹向</td>
        <td>${item.trackDirection ? item.trackDirection + "°" : "-"}</td>
      </tr>
      <tr>
        <td class="title">航速</td>
        <td>${item.shipSpeed}节</td>
        <td class="title">目的地</td>
        <td>${item.destination || "-"}</td>
      </tr>
      <tr>
        <td class="title">预到时间</td>
        <td>${item.eta || "-"}</td>
        <td class="title">更新时间</td>
        <td>${item.timestamp || "-"}</td>
      </tr>
    </table>
    `;
    if (item.latitude && item.longitude) {
      const itemImgUrl = item.shipSpeed
        ? (options.iconUrls?.movingShipImgPath as string)
        : (options.iconUrls?.staticShipImgPath as string);
      let marker = L.marker([item.latitude, item.longitude], {
        icon: L.icon({
          iconUrl: itemImgUrl,
          iconSize: options.iconSize || [14, 14],
          iconAnchor: options.iconAnchor || [7, 7],
        }),
        // draggable: true,
      }).bindPopup(html);
      markers.push(marker);
    }
  });
  if (markers.length > 0) {
    aisShipLayer.addMarkers(markers);
    let bounds = aisShipLayer.getBounds();
    map.fitBounds(bounds, {
      maxZoom: 10,
      animate: true,
    });
  }
  return markers;
};

/**
 * 船舶归类
 * 输入[10,30,40] => 输出[10,11,...19,...30...49,]
 * 不可用船（0）归到其他（90）
 */
export const shipReclass = function (shipTypeSelected: number[]): number[] {
  let shipArr = new Array();
  shipTypeSelected.forEach((item) => {
    if (item === 90) {
      shipArr.push(0);
    }
    for (let i = 0; i < 10; i++) {
      shipArr.push(item + i);
    }
  });
  return shipArr;
};
