const formatImageRecords = function (imageRecords) {
  imageRecords.forEach(image => {
    image.key = image.id;
    image.date = image.produceTime.split(" ")[0];
    image.satelliteElevation = image.satelliteElevation.toFixed(2) + '°';
    image.metadata = [];
    image.metadata.push({ name: '任务ID', value: image.taskId });
    image.metadata.push({ name: '数据名', value: image.imageName });
    image.metadata.push({ name: '拍摄时间', value: image.produceTime });
    image.metadata.push({ name: '中心点经度', value: image.centerLongitude.toFixed(5) + '°' });
    image.metadata.push({ name: '中心点纬度', value: image.centerLatitude.toFixed(5) + '°' });
    image.metadata.push({ name: '卫星方位角', value: image.satelliteAzimuth.toFixed(5) + '°' });
    image.metadata.push({ name: '传感器', value: image.sensor });
  })
  return imageRecords
}

export default {
  formatImageRecords
}