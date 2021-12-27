/**
 * 加载本地kml文件
 * @param {Object} file 
 * @param {Object} map 
 */
const addKml = function (file, map) {
  const reader = new FileReader();
  reader.readAsDataURL(file)
  reader.onload = () => {
    fetch(reader.result)
      .then(res => res.text())
      .then(kmltext => {
        const parser = new DOMParser();
        const kml = parser.parseFromString(kmltext, 'text/xml');
        const track = new L.KML(kml);
        map.addLayer(track);
        // Adjust map to show the kml
        const bounds = track.getBounds();
        map.fitBounds(bounds);
      });
  }
  reader.onerror = e => console.log(e);
}

/**
 * 加载本地shp数据(需要压缩成zip格式上传)
 * @param {Object} file 
 * @param Object map 
 */
const addShapefile = function (file, map) {
  const reader = new FileReader();
  reader.onload = function (e) {
    let shpfile = new L.Shapefile(e.target.result, { isArrayBufer: true });
    shpfile.on("data:loaded", function (e) {
      map.fitBounds(shpfile.getBounds());
    });
    shpfile.addTo(map);
  };
  reader.onerror = e => console.log(e);
  reader.readAsArrayBuffer(file);
}

export default {
  addKml,
  addShapefile
}