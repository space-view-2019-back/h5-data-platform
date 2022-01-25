const formatImageRecords = function (imageRecords) {
  const defaultCheckedRowKeys = [];
  imageRecords.forEach(image => {
    defaultCheckedRowKeys.push(image.id);//存储所有的id，可用于初始化全选影像
    switch (image.satelliteEnName) {
      case 'HAISI':
        image.satelliteCnName = '海丝一号'
        break;
      case 'XMU':
        image.satelliteCnName = '海丝二号'
        break;
      case 'Susat':
        image.satelliteCnName = '苏丹一号'
        break;
      case 'BUN':
        image.satelliteCnName = '京师一号'
        break;
      case Susat:
        image.satelliteCnName = '苏丹一号'
        break;
      case 'YW':
        image.satelliteCnName = '仰望一号'
        break;
      case 'QX':
        image.satelliteCnName = '无锡号'
        break;
      default:
        image.satelliteCnName = '未知'
        break;
    }
    image.key = image.id;
    image.check = false;//判断是否选定
    image.date = image.produceTime.split(" ")[0];
    image.satelliteElevation2 = image.satelliteElevation.toFixed(2) + '°';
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