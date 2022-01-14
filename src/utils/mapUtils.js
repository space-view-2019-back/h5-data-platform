import * as L from "leaflet";
import "leaflet-draw";
import "leaflet-draw/dist/leaflet.draw.css";
import bus from "@/utils/bus.js";
import * as turf from '@turf/turf'
import 'proj4leaflet';

/**
 * 添加标注
 * @param {Object} map 
 */
const drawMark = function (_lng, _lat, map) {
  let lng = Number(_lng);
  let lat = Number(_lat);
  const myIcon = L.icon({
    iconUrl: 'src/assets/img/mark.png',
    iconSize: [30, 30],
    iconAnchor: [15, 30],
  });
  const marker = new L.Marker({ lng, lat }, {
    icon: myIcon,
  }); // 添加标注
  marker.addTo(map);
  map.flyTo({ lng, lat }, 14, { duration: 1 });
}

/**
 * 添加点
 * @param {Object} map 
 */
const drawPoint = function (_lng, _lat, map) {
  let lng = Number(_lng);
  let lat = Number(_lat);
  let point = L.circle({ lng, lat }, { color: '#FF0000', fillColor: '#FF0000', fillOpacity: 1 });
  point.addTo(map);
}

/**
 * 缓冲区
 * @param {Object} map 
 */
const pointBuffer = function (_lng, _lat, _radius, map) {
  return new Promise(function (resolve) {
    let lng = Number(_lng);
    let lat = Number(_lat);
    let radius = Number(_radius);
    const bufferstyle = {
      fillColor: "#0000FF",
      fillOpacity: 0.2,
      stroke: true,
      fill: true,
      color: "#0000FF",
      opacity: 1,
      weight: 2,
    };
    const point = turf.point([lng, lat])
    const buffered = turf.buffer(point, radius, { units: 'kilometers' })
    resolve(buffered.geometry.coordinates[0]);
    const tempgeojsonLayer = L.Proj.geoJson(buffered, {
      style: bufferstyle,
    });
    const bounds = tempgeojsonLayer.getBounds();
    map.fitBounds(bounds);
    tempgeojsonLayer.addTo(map);
  });
}

/**
 * pm自带画多边形
 * @param {Object} map 
 */
const drawPmPolygon = function (map) {
  map.pm.enableDraw("Polygon", {
    snappable: true,
  });
}

/**
 * 初始化绘制
 * @param {Object} map 
 */
const initDraw = function (map) {
  map.off('mousedown');
  map.off('mouseup');
  removeDrawLayer(map); //清楚所有已绘制图层
  map.dragging.disable(); //关闭拖拽
}


/**
 * 独立封装画多边形
 * @param {Object} map 
 */
const drawPolygon = function (map) {
  return new Promise(function (resolve) {
    initDraw(map)
    var points = []
    var lines = new L.polyline([], { weight: 2 })
    var tempLines = new L.polygon([])
    var ls = []
    map.on('click', onClick); //点击地图
    map.on('dblclick', onDoubleClick); //双击完成
    map.on('mousemove', onMove)

    function onClick(e) {
      points.push([e.latlng.lat, e.latlng.lng])
      lines.addLatLng(e.latlng)
      map.addLayer(lines)
      map.addLayer(L.circle(e.latlng, { color: '#ff0000', fillColor: 'ff0000', fillOpacity: 1 }))
    }

    function onMove(e) {
      if (points.length > 0) {
        ls = [points[points.length - 1],
        [e.latlng.lat, e.latlng.lng]
        ]
        tempLines.setLatLngs(ls)
        map.addLayer(tempLines)
      }
    }

    function onDoubleClick(e) {
      L.polygon([points]).addTo(map)
      reverseLatlng(points) //反转纬经度为经纬度
      resolve(points)
      points = []
      lines = new L.polyline([])
      map.off('click', onClick); //点击地图
      map.off('dblclick', onDoubleClick); //双击完成
      map.dragging.enable()
    }
  });
}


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
    initDraw(map)
    let rectangle
    let tmprec
    let tmprect
    const latlngs = []
    map.on('click', onClick);
    map.on('mousemove', onMove)

    //map.off(....) 关闭该事件
    function onClick(e) {
      if (typeof tmprec != 'undefined') {
        tmprec.remove()
      }
      //左上角坐标
      latlngs[0] = [e.latlng.lat, e.latlng.lng]
      //开始绘制，监听鼠标移动事件
      map.off('click'); //点击地图
    }

    function onMove(e) {
      latlngs[1] = [e.latlng.lat, e.latlng.lng]
      //删除临时矩形
      if (typeof tmprect != 'undefined') {
        tmprect.remove()
      }
      //添加临时矩形
      tmprect = L.rectangle(latlngs, { dashArray: 5 }).addTo(map)
      map.on('click', onDoubleClick);
    }

    function onDoubleClick(e) {
      //矩形绘制完成，移除临时矩形，并停止监听鼠标移动事件
      tmprect ? tmprect.remove() : ''
      map.off('mousemove')
      //立即开启坐标监听事件
      bus.$emit('getLonlat')
      //右下角坐标
      latlngs[1] = [e.latlng.lat, e.latlng.lng]
      rectangle = L.rectangle(latlngs, {
        color: '#3388ff',
        fillOpacity: 0.2,
        weight: 2.5
      })
      rectangle.addTo(map)
      map.off('click'); //点击地图
      map.off('dblclick'); //双击完成
      map.dragging.enable()
      let coordinates = latlngsToCoordinates(rectangle._latlngs[0])
      resolve(coordinates)
      //调整view范围
      // map.fitBounds(latlngs)
    }
  });
}

/**
 * 删除所有图形,底图满足layer._container.tagName === 'DIV'
 * 点线面满足layer._container = undefined
 * wms满足layer.wmsParams != undefined
 * @param {Object} map 
 */
const removeDrawLayer = function (map) {
  map.eachLayer(function (layer) {
    if (!layer._container || layer._container.tagName !== 'DIV' || layer.wmsParams) {
      layer.remove();
    }
  });
}

/**
 * 加载本地kml文件
 * @param {Object} file 
 * @param {Object} map 
 */
const addKml = function (file, map) {
  return new Promise(function (resolve) {
    const reader = new FileReader();
    reader.readAsDataURL(file)
    reader.onload = () => {
      fetch(reader.result)
        .then(res => res.text())
        .then(kmltext => {
          const parser = new DOMParser();
          const kml = parser.parseFromString(kmltext, 'text/xml');
          const track = new L.KML(kml);
          let coordinates = latlngsToCoordinates(track.latLngs)
          resolve(coordinates)
          map.addLayer(track);
          // Adjust map to show the kml
          const bounds = track.getBounds();
          map.fitBounds(bounds);
        });
    }
    reader.onerror = e => console.log(e);
  })
}

/**
 * 加载本地shp数据(需要压缩成zip格式上传)
 * @param {Object} file 
 * @param {Object} map 
 */
const addShapefile = function (file, map) {
  return new Promise(function (resolve) {
    const reader = new FileReader();
    reader.onload = function (e) {
      let shpfile = new L.Shapefile(e.target.result, { isArrayBufer: true });
      setTimeout(() => {
        for (let key in shpfile._layers) {
          let coordinates = shpfile._layers[key].feature.geometry.coordinates[0]
          resolve(coordinates)
          return
        }
      }, 0);
      shpfile.on("data:loaded", function (e) {
        map.fitBounds(shpfile.getBounds());
      });
      shpfile.addTo(map);

    };
    reader.onerror = e => console.log(e);
    reader.readAsArrayBuffer(file);
  });
}

/**
 * latlngs 转成 coordinates，即[{lat:32,lng:120},{lat:22,lng:125}]转成[[120,32],[125,22]]
 */
function latlngsToCoordinates(latlngs) {
  let coordinates = [];
  latlngs.forEach(latlng => {
    coordinates.push([latlng.lng, latlng.lat])
  });
  return coordinates
}

/**
 * 经纬度反转，即[[32,120],[22,125]]转成[[120,32],[125,22]]
 */
function reverseLatlng(coordinates) {
  coordinates.forEach(item => {
    item.reverse()
  })
}


export default {
  drawMark,
  drawPoint,
  pointBuffer,
  drawPmPolygon,
  drawPolygon,
  drawRectangle,
  removeDrawLayer,
  addKml,
  addShapefile
}