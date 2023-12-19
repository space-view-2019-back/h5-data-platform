import * as L from "leaflet";
import { ShipListType, ShipList, MarkOptionsType } from "@/views/ais/components/typing";
import { getSingleShip } from "@/api/ais";
import { BaseIconOptions } from "leaflet";
import bus from "@/utils/bus";

export interface IconOptions extends BaseIconOptions {
  iconUrl: string;
  rotationAngle: number;
}

/**
 * 加载船只
 */
interface Options {
  iconUrls?: any;
  iconSize?: [number, number];
  iconAnchor?: [number, number];
  imgPath?: any;
}
export const addAisShip = function (
  shipList: ShipListType[],
  aisShipLayer: any,
  options: Options
) {
  const markers: L.Marker<any>[] = [];
  shipList.forEach((item) => {
    const htmlTemplate = `
    <h3>船只详情:</h3>
    <table border="1" cellspacing="0" width="500px" height="240px">
      <tr>
        <td class="title">船名</td>
        <td>-</td>
        <td class="title">中文船名</td>
        <td>-</td>
      </tr>
      <tr>
        <td class="title">呼号</td>
        <td>-</td>
        <td class="title">MMSI</td>
        <td>-</td>
      </tr>
      <tr>
        <td class="title">IMO</td>
        <td>-</td>
        <td class="title">类型</td>
        <td>-</td>
      </tr>
      <tr>
        <td class="title">状态</td>
        <td>-</td>
        <td class="title">长宽吃水</td>
        <td>-</td>
      </tr>
      <tr>
        <td class="title">经度</td>
        <td>-</td>
        <td class="title">纬度</td>
        <td>-</td>
      </tr>
      <tr>
        <td class="title">船首向</td>
        <td>-</td>
        <td class="title">航迹向</td>
        <td>-</td>
      </tr>
      <tr>
        <td class="title">航速</td>
        <td>-</td>
        <td class="title">目的地</td>
        <td>-</td>
      </tr>
      <tr>
        <td class="title">预到时间</td>
        <td>-</td>
        <td class="title">更新时间</td>
        <td>-</td>
      </tr>
    </table>
    `;
    if ((item.lat && item.lng) || (item.latitude && item.longitude)) {
      const { movingShipImgPath, shipImgPath, staticShipImgPath } = options.iconUrls;
      let marker = L.marker([item.lat || item.latitude, item.lng || item.longitude], {
        title: item.mmsi,
        icon: L.icon({
          iconUrl: (item.td ? movingShipImgPath : shipImgPath) || staticShipImgPath,
          iconSize: options.iconSize || [14, 14],
          iconAnchor: options.iconAnchor || [7, 7],
          rotationAngle: item.td || 0,
        }),
        // draggable: true,
      }).bindPopup(htmlTemplate);
      marker.on("click", (e) => {
        const mmsi = e.target.options.title;
        if (!mmsi) return;
        getSingleShip({ mmsi }).then((res) => {
          if (res && res.status) {
            const currentItem = res?.info;
            const htmlUpdate = creatHtml(currentItem || {});
            marker.setPopupContent(htmlUpdate);
          } else {
            return;
          }
        });
      });
      markers.push(marker);
    }
  });
  if (markers.length > 0) {
    aisShipLayer.addMarkers(markers);
    let bounds = aisShipLayer.getBounds();
    window.map?.fitBounds(bounds, {
      maxZoom: 10,
      animate: true,
    });
  }
  return markers;
};

/**
 * 加载轨迹点
 */
interface trackNode {
  timestamp: string;
  latitude: number;
  longitude: number;
  distanceFromStartingPoint: string;
  mmsi: string;
  shipName: string;
  shipSpeed: number;
  trackDirection: number;
}
export const drawCanvasCustomMark = function (
  trackNodes: trackNode[],
  aisShipLayer: any,
  options: Options
) {
  const markers: L.Marker<any>[] = [];
  trackNodes.forEach((item) => {
    const html = `
    <div class="custom-mark-table">
      <div>船名：${item.shipName || "-"}</div>
      <div>MMSI：${item.mmsi || "-"}</div>
      <div>速度：${item.shipSpeed || "-"} 节</div>
      <div>航迹向：${item.trackDirection || "-"} 度</div>
      <div>时间：${item.timestamp || "-"}</div>
      <div>距离起点距离：${item.distanceFromStartingPoint}</div>
    </div>
    `;
    if (item.latitude && item.longitude) {
      const { imgPath } = options;
      let marker = L.marker([item.latitude, item.longitude], {
        title: item.mmsi,
        icon: L.icon({
          iconUrl: imgPath,
          iconSize: options.iconSize || [14, 14],
          iconAnchor: options.iconAnchor || [7, 7],
          rotationAngle: 0,
        }),
      }).bindTooltip(html, {
        className: "custom-mark",
      });
      markers.push(marker);
    }
  });
  if (markers.length > 0) {
    aisShipLayer.addMarkers(markers);
    // let bounds = aisShipLayer.getBounds();
    // window.map?.fitBounds(bounds, {
    //   maxZoom: 10,
    //   animate: true,
    // });
  }
  return markers;
};

export const addAisShipWithTrack = function (
  shipList: Array<ShipList | ShipList>,
  aisShipLayer: any,
  options: MarkOptionsType
) {
  const markers: L.Marker<any>[] = [];
  shipList.forEach((item) => {
    if (item?.lat && item?.lng) {
      const { movingShipImgPath, shipImgPath } = options.iconUrls;
      let marker = L.marker([item.lat, item.lng], {
        title: item.mmsi,
        icon: L.icon({
          iconUrl: item.td ? movingShipImgPath : shipImgPath,
          iconSize: options.iconSize || [14, 14],
          iconAnchor: options.iconAnchor || [7, 7],
          rotationAngle: item.td || 0,
        }),
      });
      marker.on("click", () => {
        bus.$emit("addTrack", { ...item, ...options });
      });
      markers.push(marker);
    }
  });
  if (markers.length > 0) {
    aisShipLayer.addMarkers(markers);
  }
  return markers;
};

//创建表格HTML
function creatHtml(item: ShipListType) {
  const html = `
  <h3>船只详情:</h3>
  <table border="1" cellspacing="0" width="500px" height="240px">
    <tr>
      <td class="title">船名</td>
      <td>${item?.shipName || "-"}</td>
      <td class="title">星源</td>
      <td>${item?.source || "-"}</td>
    </tr>
    <tr>
      <td class="title">呼号</td>
      <td>${item?.callSign || "-"}</td>
      <td class="title">MMSI</td>
      <td>${item?.mmsi || "-"}</td>
    </tr>
    <tr>
      <td class="title">IMO</td>
      <td>${item?.imo || "-"}</td>
      <td class="title">类型</td>
      <td>${item?.shipTypeDesc || "-"}</td>
    </tr>
    <tr>
      <td class="title">状态</td>
      <td>${item?.shipStatusDesc || "-"}</td>
      <td class="title">长宽吃水</td>
      <td>长:${item?.length ? item?.length + "m； " : "-； "}
      宽:${item?.width ? item?.width + "m； " : "-； "}
      吃水:${item?.draught ? item?.draught + "m； " : "-； "}
      </td>
    </tr>
    <tr>
      <td class="title">经度</td>
      <td>${
        item.longitude > 0 ? item?.longitude + "°E" : Math.abs(item?.longitude) + "°W"
      }</td>
      <td class="title">纬度</td>
      <td>${
        item.latitude > 0 ? item?.latitude + "°N" : Math.abs(item?.latitude) + "°S"
      }</td>
    </tr>
    <tr>
      <td class="title">船首向</td>
      <td>${item?.bowDirection}°</td>
      <td class="title">航迹向</td>
      <td>${item?.trackDirection}°</td>
    </tr>
    <tr>
      <td class="title">航速</td>
      <td>${item?.shipSpeed || "-"}节</td>
      <td class="title">目的地</td>
      <td>${item?.destination || "-"}</td>
    </tr>
    <tr>
      <td class="title">预到时间</td>
      <td>${item?.eta || "-"}</td>
      <td class="title">更新时间</td>
      <td>${item?.timestamp || "-"}</td>
    </tr>
  </table>
  `;
  return html;
}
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
