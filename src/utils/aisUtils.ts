import * as L from "leaflet";

/**
 * 加载船只
 */
interface Options {
  iconUrl?: string;
  iconSize?: [number, number];
  iconAnchor?: [number, number];
}
export const addAisShip = function (
  map: any,
  shipList: any[],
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
        <td>${item.shipType || "-"}</td>
      </tr>
      <tr>
        <td class="title">状态</td>
        <td>${item.shipStatus || "-"}</td>
        <td class="title">长宽吃水</td>
        <td>${item.length || "-"}m x ${item.width || "-"}m x ${
      item.draught || "-"
    }m</td>
      </tr>
      <tr>
        <td class="title">经度</td>
        <td>${item.longitude || "-"}°</td>
        <td class="title">纬度</td>
        <td>${item.latitude || "-"}°</td>
      </tr>
      <tr>
        <td class="title">船首向</td>
        <td>${item.bowDirection ? item.bowDirection + "°" : "-"}</td>
        <td class="title">航迹向</td>
        <td>${item.trackDirection ? item.trackDirection + "°" : "-"}</td>
      </tr>
      <tr>
        <td class="title">航速</td>
        <td>${item.shipSpeed || "-"}节</td>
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
      let marker = L.marker([item.latitude, item.longitude], {
        icon: L.icon({
          iconUrl: options.iconUrl || "src/assets/img/ship-direction.png",
          iconSize: options.iconSize || [14, 14],
          iconAnchor: options.iconAnchor || [7, 7],
        }),
        draggable: true,
      }).bindPopup(html);
      markers.push(marker);
    }
  });
  if (markers.length > 0) {
    aisShipLayer.addMarkers(markers);
    let bounds = aisShipLayer.getBounds();
    map.fitBounds(bounds);
  }
  return markers;
};

/**
 * 加载单船（一般是一个，兼容多个几个）
 */
interface Options {
  iconUrl?: string;
  iconSize?: [number, number];
  iconAnchor?: [number, number];
}
export const addSingleShip = function (
  map: any,
  shipList: any[],
  options: Options
) {
  let markers: L.Marker<any>[] = [];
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
        <td>${item.shipType || "-"}</td>
      </tr>
      <tr>
        <td class="title">状态</td>
        <td>${item.shipStatus || "-"}</td>
        <td class="title">长宽吃水</td>
        <td>${item.length || "-"}m x ${item.width || "-"}m x ${
      item.draught || "-"
    }m</td>
      </tr>
      <tr>
        <td class="title">经度</td>
        <td>${item.longitude || "-"}°</td>
        <td class="title">纬度</td>
        <td>${item.latitude || "-"}°</td>
      </tr>
      <tr>
      <td class="title">船首向</td>
      <td>${item.bowDirection ? item.bowDirection + "°" : "-"}</td>
      <td class="title">航迹向</td>
      <td>${item.trackDirection ? item.trackDirection + "°" : "-"}</td>
      </tr>
      <tr>
        <td class="title">航速</td>
        <td>${item.shipSpeed || "-"}节</td>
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
      let marker = L.marker([item.latitude, item.longitude], {
        icon: L.icon({
          iconUrl: options.iconUrl || "src/assets/img/ship-direction.png",
          iconSize: options.iconSize || [14, 14],
          iconAnchor: options.iconAnchor || [7, 7],
        }),
      }).bindPopup(html);
      marker.addTo(map);
      markers.push(marker);
      // map.flyTo([shipList[0].latitude, shipList[0].longitude], 10, {
      //   duration: 0.2,
      // });
    }
  });
  return markers;
};

/**
 * 船舶归类
 * 输入[10,30,40] => 输出[10,11,...19,...30...49,]
 * 不可用船（0）归到其他（90）
 */
export const shipReclass = function (shipTypeSelected: number[]) {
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
