import * as L from "leaflet";
import bus from "@/utils/bus.js";
import "proj4leaflet";
import { cloneDeep } from "lodash";
import markImgPath from "@/assets/img/mark.png";
import errorImg from "@/assets/img/fallback.png";
import { SearchCircleSharp } from "@vicons/ionicons5";
import { sleep } from "@/utils/asyncUtils";

/**
 * 初始化绘制
 * @param {Object} map
 */
const initDraw = function (map) {
  map.off("click");
  map.off("mousedown");
  map.off("mouseup");
  map.off("mousemove");
  bus.$emit("getLonlat");
  L.DomUtil.removeClass(map._container, "leaflet-cursor-pointer");
};

/**
 * 添加标注
 * @param {Object} map
 */
const drawMark = function (_lng, _lat, map) {
  return new Promise(function (resolve) {
    let lng = Number(_lng);
    let lat = Number(_lat);
    const myIcon = L.icon({
      iconUrl: markImgPath,
      iconSize: [30, 30],
      iconAnchor: [15, 30],
    });
    const markLayerObj = new L.Marker(
      { lng, lat },
      {
        icon: myIcon,
      }
    ); // 添加标注
    resolve(markLayerObj);
    markLayerObj.addTo(map);
    map.flyTo({ lng, lat }, 14, { duration: 1 });
  });
};
/**
 * 添加标注
 * @param {{
 *  timestamp: string,
 *  latitude: number,
 *  longitude: number,
 *  distanceFromStartingPoint: string
 *  mmsi: string,
 *  shipName: string,
 *  shipSpeed: number
 *  trackDirection: number
 * }} trackNodes
 * @param {Object} map
 * @param {{imgPath?:string,iconSize?:[number,number],iconAnchor?:[number,number]}} options
 */
const drawCustomMark = function (trackNodes, map, options) {
  return new Promise(function (resolve) {
    let lng = Number(trackNodes.longitude);
    let lat = Number(trackNodes.latitude);
    const myIcon = L.icon({
      iconUrl: options.imgPath || markImgPath,
      iconSize: options.iconSize || [14, 14],
      iconAnchor: options.iconAnchor || [7, 7],
    });
    const markLayer = new L.Marker([lat, lng], {
      icon: myIcon,
    }); // 添加标注
    const html = `
    <div class="custom-mark-table">
      <div>船名：${trackNodes.shipName || "-"}</div>
      <div>MMSI：${trackNodes.mmsi || "-"}</div>
      <div>速度：${trackNodes.shipSpeed || "-"} 节</div>
      <div>航迹向：${trackNodes.trackDirection || "-"} 度</div>
      <div>时间：${trackNodes.timestamp || "-"}</div>
      <div>距离起点距离：${trackNodes.distanceFromStartingPoint}</div>
    </div>
    `;
    markLayer.bindTooltip(html, {
      className: "custom-mark",
    });
    markLayer.addTo(map);
    resolve(markLayer);
  });
};

/**
 * 添加点
 * @param {Object} map
 */
const drawPoint = function (_lng, _lat, map, options) {
  let lng = Number(_lng);
  let lat = Number(_lat);
  let point = L.circle([lat, lng], {
    weight: 205,
    color: options.color || "#00FF00",
    fillColor: options.fillColor || "#00FF00",
    fillOpacity: options.fillOpacity || 1,
  });
  point.addTo(map);
};

/**
 * 添加文字标注
 * @param {Object} map
 * @param {String} text
 * @param {Number} lat
 * @param {Number} lat
 */
const drawTextMarker = function (map, text, lat, lng) {
  return new Promise((resolve) => {
    let textMarker = L.divIcon({
      html: `<p>${text}</p>`, //marker标注
      className: "my-text-icon",
      iconSize: [120, 18], //marker宽高
      iconAnchor: [0, 0], //文字标注相对位置
    });
    let textLayer = L.marker([lat, lng], { icon: textMarker }).addTo(map);
    resolve(textLayer);
  });
};

/**
 * 点缓冲区，返回圆
 * @param {Object} map
 */
// const pointBuffer = function (_lng, _lat, _radius, map) {
//   return new Promise(function (resolve) {
//     initDraw(map)
//     let lng = Number(_lng);
//     let lat = Number(_lat);
//     let radius = Number(_radius);
//     const bufferstyle = {
//       fillColor: "#0000FF",
//       fillOpacity: 0.2,
//       stroke: true,
//       fill: true,
//       color: "#0000FF",
//       opacity: 1,
//       weight: 2,
//     };
//     const point = turf.point([lng, lat])
//     const buffered = turf.buffer(point, radius, { units: 'kilometers' })
//     let points = buffered.geometry.coordinates[0]
//     const drawLayerObj = L.Proj.geoJson(buffered, {
//       style: bufferstyle,
//     });
//     let area = calArea(points);
//     reverseLatlng(points) //反转经纬度为纬经度
//     resolve({ points, drawLayerObj, area });
//     const bounds = drawLayerObj.getBounds();
//     map.fitBounds(bounds);
//     drawLayerObj.addTo(map);
//   });
// }

/**
 * 墨卡托算法，面积在赤道比较准，两级依次减小
 * 点缓冲区，返回矩形map, lng, lat, width, height
 * @param {Object} map
 * @param {number} lng
 * @param {number} lat
 * @param {number} width
 * @param {number} height
 */
const pointRectBuffer2 = function (map, lng, lat, width, height) {
  return new Promise(function (resolve) {
    initDraw(map);
    let latlngs;
    let xy = lonLat2WebMercator2(114, 23);
    console.log(xy);
    let ll = webMercator2lonLat(xy.x, xy.y);
    console.log(ll);
    let { x, y } = lonLat2WebMercator2(Number(lng), Number(lat));
    console.log(x, y);
    width = width * 1000; //单位转换，Km转成m
    height = height * 1000;
    //计算左上角经纬度
    let latlng0 = webMercator2lonLat(x - width / 2, y + height / 2);
    //计算右下角经纬度
    let latlng1 = webMercator2lonLat(x + width / 2, y - height / 2);
    latlngs = [latlng0, latlng1];
    const drawLayerObj = L.rectangle(latlngs, {
      color: "#3388ff",
      fillOpacity: 0.2,
      weight: 2.5,
    });
    drawLayerObj.addTo(map);

    let points = latlngsToCoordinates(drawLayerObj._latlngs[0]);
    reverseLatlng(points);
    points.push(points[0]);
    let area = calArea(points);
    let bounds = drawLayerObj.getBounds();
    map.fitBounds(bounds);
    resolve({ points, drawLayerObj, area });
  });
};

/**
 * 一般算法，面积在任何地方都相等
 * 点缓冲区，返回矩形map, lng, lat, width, height
 * @param {Object} map
 */
const pointRectBuffer = function (map, { lng, lat, width, height }) {
  return new Promise(function (resolve) {
    initDraw(map);
    let latlngs;
    let drawLayerObjsNew = [];
    //在经线上，纬度每差1度,实地距离大约为111.32千米。即距离差1km，纬度相差1/111.32度
    //在纬线上，经度每差1度,实际距离为111.32×cosθ千米。即经度差1km，纬度差1/(111.32*cosθ),θ代表纬度
    let diffLat = height / 111.32;
    let diffLng = Math.abs(width / (111.32 * Math.cos((lat / 180) * Math.PI)));
    //计算左上角经纬度
    let latlng0 = [Number(lat) + diffLat / 2, Number(lng) - diffLng / 2];
    //计算右下角经纬度
    let latlng1 = [Number(lat) - diffLat / 2, Number(lng) + diffLng / 2];
    latlngs = [latlng0, latlng1];
    let rectangle = L.rectangle(latlngs, {
      color: "#3388ff",
      fillOpacity: 0.2,
      weight: 2.5,
    });
    rectangle.addTo(map);
    drawLayerObjsNew.push(rectangle);
    let points = latlngsToCoordinates(rectangle._latlngs[0]);
    let pointsReverse = cloneDeep(points);
    reverseLatlng(pointsReverse);
    points.push(points[0]);
    let area = calArea(pointsReverse);
    let bounds = rectangle.getBounds();
    map.fitBounds(bounds);
    resolve({ points, drawLayerObjsNew, area });
  });
};

/**
 * 绘制折线
 * @param {Object} map
 * @param {[lat,lng][]} pointsArr
 * @param {{color?:string,weight?:number}} options
 */
const drawPolyline = function (map, pointsArr, options) {
  return new Promise((resolve) => {
    let polylineLayer = L.polyline(pointsArr, {
      color: options.color || "#5298ff",
      weight: options.weight || 7,
    });
    resolve(polylineLayer);
    polylineLayer.addTo(map);
    let bounds = polylineLayer.getBounds();
    map.fitBounds(bounds, {
      maxZoom: 10,
    });
  });
};

/**
 * 折线加箭头
 * @param {Object} map
 * @param {Object} polyline
 */
const drawPolylineDecorator = function (map, polyline) {
  return new Promise((resolve) => {
    let polylineDecoratorLayer = L.polylineDecorator(polyline, {
      patterns: [
        {
          offset: 30, // 箭头起始位置距离线条两端的距离
          repeat: 60, // 箭头重复的间隔
          symbol: L.Symbol.arrowHead({
            pixelSize: 3, // 箭头大小
            headAngle: 75, // 角度
            polygon: false,
            pathOptions: { stroke: true, weight: 2, color: "#fff" },
          }),
        },
      ],
    }).addTo(map);
    resolve(polylineDecoratorLayer);
  });
};

/**
 * 独立封装画多边形
 * @param {Object} map
 */
const drawPolygon = function (map) {
  return new Promise(function (resolve) {
    initDraw(map);
    L.DomUtil.addClass(map._container, "leaflet-cursor-pointer"); //画图时，修改鼠标样式为自定义的图片样式
    let drawLayerObjsNew = [];
    let points = [];
    let tempPolygon; //临时多边形
    let lines = new L.polyline([], {
      weight: 2,
      interactive: false,
    });
    let tempLines = new L.polygon([], {
      interactive: false,
    });
    let ls = [];
    map.on("click", onClick); //点击地图
    map.on("dblclick", onDoubleClick); //双击完成
    map.on("mousemove", onMove);

    function onClick(e) {
      if (typeof tempPolygon != "undefined") {
        tempPolygon.remove();
      }
      points.push([e.latlng.lat, e.latlng.lng]);
      lines.addLatLng(e.latlng);
      map.addLayer(lines);
      let pointLayer = L.circle(e.latlng, {
        color: "#ff0000",
        fillColor: "ff0000",
        fillOpacity: 1,
        interactive: false,
      });
      drawLayerObjsNew.push(pointLayer);
      map.addLayer(pointLayer);
    }

    function onMove(e) {
      if (typeof tempPolygon != "undefined") {
        tempPolygon.remove();
      }
      if (points.length > 0) {
        ls = [points[points.length - 1], [e.latlng.lat, e.latlng.lng]];
        tempLines.setLatLngs(ls);
        map.addLayer(tempLines);
      }
      if (points.length > 1) {
        tempPolygon = L.polygon([...points, [e.latlng.lat, e.latlng.lng]], {
          interactive: false,
        }).addTo(map);
      }
    }

    function onDoubleClick(e) {
      if (typeof tempPolygon != "undefined") {
        tempPolygon.remove();
      }
      let drawLayerObj = L.polygon([points], {
        interactive: false,
      }).addTo(map);
      drawLayerObjsNew.push(lines, tempLines, drawLayerObj);
      let lastPoint = cloneDeep(points.pop());
      points.unshift(lastPoint);
      let area = calArea(points);
      reverseLatlng(points); //反转经纬度为纬经度
      resolve({ points, drawLayerObjsNew, area });
      points = [];
      lines = new L.polyline([]);
      map.off("click"); //点击地图
      map.off("dblclick"); //双击完成
      L.DomUtil.removeClass(map._container, "leaflet-cursor-pointer");
    }
  });
};

/**
 * 画矩形,点击拖动完成
 * @param {Object} map
 */
// const drawRectangle = function (mapv) {
//   let map = mapv;
//   initDraw(map)
//   let rectangle
//   let tmprec
//   let tmprect
//   const latlngs = []
//   map.on('mousedown', onClick);
//   map.on('mouseup', onDoubleClick);

//   //map.off(....) 关闭该事件
//   function onClick(e) {
//     // debugger
//     if (typeof tmprec != 'undefined') {
//       tmprec.remove()
//     }
//     //左上角坐标
//     latlngs[0] = [e.latlng.lat, e.latlng.lng]
//     //开始绘制，监听鼠标移动事件
//     map.on('mousemove', onMove)

//   }

//   function onMove(e) {
//     // debugger
//     map.dragging.disable();
//     latlngs[1] = [e.latlng.lat, e.latlng.lng]
//     //删除临时矩形
//     if (typeof tmprect != 'undefined') {
//       tmprect.remove()
//     }
//     //添加临时矩形
//     tmprect = L.rectangle(latlngs, { dashArray: 5 }).addTo(map)
//   }

//   function onDoubleClick(e) {
//     //矩形绘制完成，移除临时矩形，并停止监听鼠标移动事件
//     tmprect ? tmprect.remove() : ''
//     map.off('mousemove')
//     //立即开启坐标监听事件
//     bus.$emit('getLonlat')
//     //右下角坐标
//     latlngs[1] = [e.latlng.lat, e.latlng.lng]
//     rectangle = L.rectangle(latlngs, {
//       color: '#3388ff',
//       fillOpacity: 0.2,
//       weight: 2.5
//     })
//     rectangle.addTo(map)
//     console.log(rectangle._latlngs[0]);
//     // const bounds = rectangle.getBounds();
//     // map.fitBounds(bounds);
//     map.off('mousedown', onClick);
//     map.off('mouseup', onDoubleClick);
//     map.dragging.enable()
//     //调整view范围
//     // map.fitBounds(latlngs)
//   }

// }

/**
 * 画矩形,两次点击完成
 * @param {Object} map
 */
const drawRectangle = function (mapv) {
  return new Promise(function (resolve) {
    const map = mapv;
    initDraw(map);
    let drawLayerObjsNew = [];
    L.DomUtil.addClass(map._container, "leaflet-cursor-pointer");
    let rectangle;
    let tmprec;
    let tmprect;
    const latlngs = [];
    map.on("click", onClick);
    map.on("mousemove", onMove);

    //map.off(....) 关闭该事件
    function onClick(e) {
      if (typeof tmprec != "undefined") {
        tmprec.remove();
      }
      //左上角坐标
      latlngs[0] = [e.latlng.lat, e.latlng.lng];
      //开始绘制，监听鼠标移动事件
      map.off("click"); //点击地图
    }

    function onMove(e) {
      latlngs[1] = [e.latlng.lat, e.latlng.lng];
      //删除临时矩形
      if (typeof tmprect != "undefined") {
        tmprect.remove();
      }
      //添加临时矩形
      tmprect = L.rectangle(latlngs, {
        dashArray: 5,
        interactive: false,
      }).addTo(map);
      map.on("click", onDoubleClick);
    }

    function onDoubleClick(e) {
      //矩形绘制完成，移除临时矩形，并停止监听鼠标移动事件
      tmprect ? tmprect.remove() : "";
      map.off("mousemove");
      //立即开启坐标监听事件
      bus.$emit("getLonlat");
      //右下角坐标
      latlngs[1] = [e.latlng.lat, e.latlng.lng];
      rectangle = L.rectangle(latlngs, {
        color: "#3388ff",
        fillOpacity: 0.2,
        weight: 2.5,
      });
      drawLayerObjsNew.push(rectangle);
      rectangle.addTo(map);
      map.off("click"); //点击地图
      map.off("dblclick"); //双击完成
      let points = latlngsToCoordinates(rectangle._latlngs[0]);
      // reverseLatlng(points) //反转经纬度为纬经度
      points.push(cloneDeep(points[0]));
      L.DomUtil.removeClass(map._container, "leaflet-cursor-pointer");
      let tempPoints = cloneDeep(points);
      reverseLatlng(tempPoints);
      let area = calArea(tempPoints);
      resolve({ points, drawLayerObjsNew, area });
      //调整view范围
      // map.fitBounds(latlngs)
    }
  });
};

/**
 * 删除所有图形,底图满足layer._container.tagName === 'DIV'
 * 点线面满足layer._container = undefined
 * wms满足layer.wmsParams != undefined
 * @param {Object} map
 */
const removeAll = function (map) {
  map.eachLayer(function (layer) {
    if (!layer._container || layer._container.tagName !== "DIV" || layer.wmsParams) {
      layer.remove();
    }
  });
};

/**
 * 删除绘制的图形，可以选择删除drawLayerObjs数组,或jsonLayerObjs对象
 * @param {Object} map
 * @param {Array | Object} drawLayerObjs
 */
const removeDrawLayer = function (map, layerObjs) {
  if (Array.isArray(layerObjs)) {
    layerObjs.forEach((layer) => {
      layer ? map.removeLayer(layer) : "";
    });
  } else {
    for (let i in layerObjs) {
      layerObjs[i] ? map.removeLayer(layerObjs[i]) : "";
    }
  }
};

/**
 * 过滤影像外边框轮廓
 * @param {Object} map
 * @param {Object} jsonLayerObjs
 * @param {Object} jsonLayerObjsByFilter
 * @param {Array} imageRecordsByFilter
 */
const filterJsonLayer = function (
  map,
  jsonLayerObjs,
  jsonLayerObjsByFilter,
  imageRecordsByFilter
) {
  //上次被过滤掉的图层，先全部加进来
  for (let i in jsonLayerObjsByFilter) {
    map.addLayer(jsonLayerObjsByFilter[i]);
  }
  let jsonLayerByRemove = {}; //存储本次被过滤掉的图层
  let filterKeys = []; //存储所有的过滤后的影像的key值
  imageRecordsByFilter.forEach((imageRecord) => {
    filterKeys.push(imageRecord.key);
  });
  for (let i in jsonLayerObjs) {
    if (!filterKeys.includes(i)) {
      map.removeLayer(jsonLayerObjs[i]);
      jsonLayerByRemove[i] = jsonLayerObjs[i];
    }
  }
  return jsonLayerByRemove;
};

/**
 * 加载本地kml文件
 * @param {Object} file
 * @param {Object} map
 */
const addKml = function (file, map) {
  return new Promise(function (resolve) {
    let drawLayerObjsNew = [];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      fetch(reader.result)
        .then((res) => res.text())
        .then((kmltext) => {
          const parser = new DOMParser();
          const kml = parser.parseFromString(kmltext, "text/xml");
          const track = new L.KML(kml);
          let points = latlngsToCoordinates(track.latLngs);
          drawLayerObjsNew.push(track);
          let multiPolygon = splitPolygon(points);
          let pointsReverse = cloneDeep(points);
          reverseLatlng(pointsReverse);
          let multiPolygonReverse = splitPolygon(pointsReverse);
          let area = calMultiPolygonArea(multiPolygonReverse);
          resolve({ points: multiPolygon, drawLayerObjsNew, area });
          map.addLayer(track);
          const bounds = track.getBounds();
          map.fitBounds(bounds);
        });
    };
    reader.onerror = (e) => console.log(e);
  });
};

/**
 * 加载本地shp数据(需要压缩成zip格式上传)
 * @param {Object} file
 * @param {Object} map
 */
const addShapefile = function (file, map) {
  return new Promise(function (resolve) {
    let drawLayerObjsNew = [];
    const reader = new FileReader();
    reader.onload = function (e) {
      let shpfile = new L.Shapefile(e.target.result, { isArrayBufer: true });
      drawLayerObjsNew.push(shpfile);
      setTimeout(() => {
        for (let key in shpfile._layers) {
          let points = shpfile._layers[key].feature.geometry.coordinates[0];
          let pointsReverse = cloneDeep(points);
          reverseLatlng(pointsReverse);
          let area = calArea(points);
          resolve({ points, drawLayerObjsNew, area });
          return;
        }
      }, 0);
      shpfile.on("data:loaded", function (e) {
        map.fitBounds(shpfile.getBounds());
      });
      shpfile.addTo(map);
    };
    reader.onerror = (e) => console.log(e);
    reader.readAsArrayBuffer(file);
  });
};

/**
 * 加载imageRecords下的所有的geoJson数据
 * @param {Array} imageRecords
 * @param {Object} map
 */
const addGeoJSON = function (imageRecords, map) {
  let geoJsonLayers = {};
  imageRecords.forEach((imageRecord) => {
    let geoJson = JSON.parse(imageRecord.geometry);
    // geoJson.coordinates[0][2] = geoJson.coordinates[0].splice(
    //   3,
    //   1,
    //   geoJson.coordinates[0][2]
    // )[0]; //index的2和3互换
    geoJsonLayers[imageRecord.key] = L.geoJSON(geoJson, {
      style: {
        color: "#ff000055",
        fillColor: "#ff000000",
        weight: 2,
      },
      onEachFeature: myonEachFeature,
    })
      .on("click", function (e) {
        // console.log(e);
      })
      .addTo(map);

    function myonEachFeature(feature, layer) {
      let popupContent = `
      <h3>影像详情:</h3>
      <table border="1" cellspacing="0" width="500px" height="240px">
        <tr>
            <td class="title"  style="height:52px; width:65px">预览数据</td>
            <td style="height:52px;line-height: 48px">
              <div style="height:48px;backgroundColor:#f00">
                <img src="${imageRecord.imageThumbPath || "-"}" height="98%"/>
                <a href="${imageRecord.imagePath || errorImg}"  target="_blank">预览</a>
              </div>
            </td>
            <td class="title"  style="height:52px; width:65px">数据名</td>
            <td  style="height:52px;width:180px;word-break:break-all">
              ${imageRecord.imageName || "-"}
            </td>
        </tr>
        <tr>
          <td class="title">数据ID</td>
          <td>${imageRecord.id || "-"}</td>
          <td class="title">数据集</td>
          <td>${imageRecord.satelliteCnName || "-"}</td>
        </tr>
        <tr>
          <td class="title">时间</td>
          <td>${imageRecord.imageDate || "-"}</td>
          <td class="title">云量</td>
          <td>${imageRecord.cloudPercent || "0 "}%</td>
        </tr>
        <tr>
          <td class="title">卫星高度角</td>
          <td>${imageRecord.satelliteElevation || 0}°</td>
          <td class="title">太阳高度角</td>
          <td>${imageRecord.solarElevation || 0}°</td>
        </tr>
        <tr>
          <td class="title">中心点经度</td>
          <td>${imageRecord.centerLongitude || 0}°</td>
          <td class="title">中心点纬度</td>
          <td>${imageRecord.centerLatitude || 0}°</td>
        </tr>
        <tr>
          <td class="title">传感器</td>
          <td>${imageRecord.sensor || "-"}</td>
          <td class="title">分辨率</td>
          <td>${imageRecord.imageGsd || "- "}m</td>
        </tr>
        <tr>
          <td class="title">是否升轨</td>
          <td>${
            typeof imageRecord.isAsc === "boolean"
              ? imageRecord.isAsc
                ? "是"
                : "否"
              : "-"
          }</td>
          <td class="title">左右视</td>
          <td>${imageRecord.watchType || "-"}</td>
        </tr>
      </table>
      `;
      layer.bindPopup(popupContent);
    }
  });
  return geoJsonLayers;
};

/**
 * 鼠标在表格中onmouseover时激活的图层的geoJson数据
 * @param {JSON|string} json
 * @param {Object} map
 */
const addCurrentGeoJSON = function (json, map) {
  let geoJson = JSON.parse(json);
  // console.log(geoJson);
  // geoJson.coordinates[0].forEach((coordinate) => {
  //   // coordinate.reverse();
  // });
  // geoJson.coordinates[0][2] = geoJson.coordinates[0].splice(
  //   3,
  //   1,
  //   geoJson.coordinates[0][2]
  // )[0]; //index的2和3互换
  let layer = L.geoJSON(geoJson, {
    style: {
      color: "#00FF00",
      fillColor: "#ff000000",
      weight: 2,
    },
  }).addTo(map);
  return layer;
};

/**
 * 添加wms服务图层，并返回存储的图层对象
 * @param {Array} imageRecords
 * @param {Object} layerObjs
 * @param {Object} map
 * http://192.168.10.106:8080/geoserver/WORK-XMU1/wms?service=WMS&version=1.1.0&request=GetMap&layers=WORK-XMU1:XMU1_0A_20220218_100729_013_B02
 */
const addWmsLayers = function (imageRecords, map) {
  let layerObjs = {};
  imageRecords.forEach((image) => {
    if (!image.previewUrl) return;
    let url = image.previewUrl.split("?")[0] + "?";
    let layers = str.split("?")[1].split("&");
    layers = layers[3].split("=")[1];
    layerObjs[image.key] = L.tileLayer.wms(url, {
      layers: layers, //需要加载的图层WORK-XMU1:XMU1_0A_20220218_100729_013_B02
      format: "image/png", //返回的数据格式
      transparent: true,
    });
    layerObjs[image.key].addTo(map);
  });
  return layerObjs;
};

/**
 * 添加wms服务图层，并返回存储的图层对象
 * @param {Object} image
 * @param {Object} map
 */
const addWmsLayer = function (image, map) {
  if (!image.previewUrl || !image.previewUrl.includes("?")) return;
  let url = image.previewUrl.split("?")[0] + "?";
  let layers = image.previewUrl?.split("?")[1]?.split("&");
  if (!layers) return;
  layers = layers[3].split("=")[1];
  let tempLayer = L.tileLayer.wms(url, {
    layers: layers, //需要加载的图层
    format: "image/png", //返回的数据格式
    transparent: true,
  });
  tempLayer.addTo(map);
  return tempLayer;
};

/**
 * 根据点数组计算面积,[纬度，经度][]
 * @param {Array<Array<number>>} points
 */
function calArea(points) {
  let pointsCount = points.length,
    area = 0.0,
    d2r = Math.PI / 180,
    p1,
    p2;
  if (pointsCount > 2) {
    for (var i = 0; i < pointsCount; i++) {
      p1 = points[i];
      p2 = points[(i + 1) % pointsCount];
      area += (p2[1] - p1[1]) * d2r * (2 + Math.sin(p1[0] * d2r) + Math.sin(p2[0] * d2r));
    }
    area = (area * 6378137.0 * 6378137.0) / 2.0;
  }
  return Math.abs(area);
}
/**
 * 根据点数组计算多个多边形的面积
 * @param {Array} points
 */
function calMultiPolygonArea(points) {
  if (isNaN(points[0][0])) {
    //多个多边形
    let areas = 0.0;
    points.forEach((polygon) => {
      areas += calArea(polygon);
    });
    return areas;
  } else {
    //单个多边形
    return calArea(points);
  }
}

/**
 * latlngs 转成 coordinates，即[{lat:32,lng:120},{lat:22,lng:125}]转成[[120,32],[125,22]]
 */
function latlngsToCoordinates(latlngs) {
  let coordinates = [];
  latlngs.forEach((latlng) => {
    coordinates.push([latlng.lng, latlng.lat]);
  });
  return coordinates;
}

/**
 * 经纬度反转，即[[32,120],[22,125]]转成[[120,32],[125,22]]
 */
function reverseLatlng(coordinates) {
  for (let i = 0; i < coordinates.length; i++) {
    coordinates[i].reverse();
  }
}

/**
 * 经纬度转web墨卡托
 * [114.32894, 30.585748] => [12727039.383734727, 3579066.6894065146]
 */
function lonLat2WebMercator(lng, lat) {
  let earthRad = 6378137.0;
  let x = ((lng * Math.PI) / 180) * earthRad;
  let a = (lat * Math.PI) / 180;
  let y = (earthRad / 2) * Math.log((1.0 + Math.sin(a)) / (1.0 - Math.sin(a)));
  return { x, y };
}

function lonLat2WebMercator2(lng, lat) {
  var x = (Number(lng) * 20037508.34) / 180;
  var y = Math.log(Math.tan(((90 + lat) * Math.PI) / 360)) / (Math.PI / 180);
  y = (y * 20037508.34) / 180;
  return { x, y };
}

/**
 * web墨卡托转经纬度
 */
function webMercator2lonLat(x, y) {
  let lng = (x / 20037508.34) * 180;
  let lat = (y / 20037508.34) * 180;
  lat = (180 / Math.PI) * (2 * Math.atan(Math.exp((lat * Math.PI) / 180)) - Math.PI / 2);
  return [lat, lng];
}

/**
 * 坐标点组是否包含多个多边形判定,[ [A],[B],[C],[A],[1],[2],[3],[1] ] 转 [ [[A],[B],[C],[A]], [[1],[2],[3],[1]]]
 */
function splitPolygon(coordinates) {
  let multiPolygon = [];
  let firstLat = coordinates[0][0];
  let startIndex = 0;
  for (let i = 1; i < coordinates.length; i++) {
    if (firstLat === coordinates[i][0]) {
      let tempArr = coordinates.slice(startIndex, i + 1);
      multiPolygon.push(tempArr);
      if (i < coordinates.length - 1) {
        startIndex = i + 1;
        firstLat = coordinates[i + 1][0];
        i++;
      }
    }
  }
  return multiPolygon;
}

/**
 * 计算两坐标之间距离
 */
function getFlatternDistance(lat1, lng1, lat2, lng2) {
  let EARTH_RADIUS = 6378137.0; //单位M
  let f = (((lat1 + lat2) / 2) * Math.PI) / 180.0;
  let g = (((lat1 - lat2) / 2) * Math.PI) / 180.0;
  let l = (((lng1 - lng2) / 2) * Math.PI) / 180.0;
  let sg = Math.sin(g);
  let sl = Math.sin(l);
  let sf = Math.sin(f);
  let s, c, w, r, d, h1, h2;
  let a = EARTH_RADIUS;
  let fl = 1 / 298.257;
  sg = sg * sg;
  sl = sl * sl;
  sf = sf * sf;
  s = sg * (1 - sl) + (1 - sf) * sl;
  c = (1 - sg) * (1 - sl) + sf * sl;
  w = Math.atan(Math.sqrt(s / c));
  r = Math.sqrt(s * c) / w;
  d = 2 * w * a;
  h1 = (3 * r - 1) / 2 / c;
  h2 = (3 * r + 1) / 2 / s;
  return d * (1 + fl * (h1 * sf * (1 - sg) - h2 * (1 - sf) * sg));
}

/**
 * 根据二维数组计算包围盒，并缩放至包围盒
 * @param {[Number, Number][]} pointsArr
 */
function fitToBounds(pointsArr = [], map) {
  let lngArr = [];
  let latArr = [];
  if (pointsArr.length <= 2) return;
  pointsArr.forEach((e) => {
    lngArr.push(e[0]);
    latArr.push(e[1]);
  });
  let bounds = [
    [Math.max(...latArr), Math.max(...lngArr)],
    [Math.min(...latArr), Math.min(...lngArr)],
  ];
  map.flyToBounds(bounds, {
    maxZoom: 10,
    duration: 0.5,
    paddingTopLeft: [200, 200],
    paddingBottomRight: [200, 200],
  });
}

export default {
  drawMark,
  drawCustomMark,
  drawPoint,
  drawTextMarker,
  pointRectBuffer,
  drawPolyline,
  drawPolylineDecorator,
  drawPolygon,
  drawRectangle,
  removeAll,
  removeDrawLayer,
  addKml,
  addShapefile,
  addWmsLayers,
  addWmsLayer,
  addGeoJSON,
  filterJsonLayer,
  addCurrentGeoJSON,
  getFlatternDistance,
  fitToBounds,
};
