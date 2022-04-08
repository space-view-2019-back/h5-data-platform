export interface ImageRecordMetadata {
  name: string;
  value: string;
}

export interface ImageRecordItem {
  canDownload: boolean;
  centerLatitude: number;
  centerLongitude: number;
  cloudPercent: number;
  check?: boolean;
  filePath: string;
  geometry: JSON | string;
  id: string;
  imageDate: string;
  imageGsd: string;
  imageName: string;
  imagePath: string;
  imageThumbPath: string;
  imageType: string;
  isAsc: boolean;
  key?: string;
  satelliteCnName: string;
  satelliteElevation: number;
  sensor: string;
  solarElevation: number;
  watchType: string;
  metadata?: ImageRecordMetadata[];
}

export function formatImageRecords(
  imageRecords: ImageRecordItem[]
): ImageRecordItem[] {
  imageRecords.forEach((image) => {
    image.key = image.id;
    image.check = false; //判断是否选定
    image.metadata = [];
    image.metadata.push({ name: "数据ID", value: image.id || "-" });
    image.metadata.push({
      name: "数据集",
      value: image.satelliteCnName || "-",
    });
    image.metadata.push({ name: "数据名", value: image.imageName || "-" });
    image.metadata.push({
      name: "拍摄时间",
      value: image.imageDate || "-",
    });
    image.metadata.push({
      name: "中心点经度",
      value: (image.centerLongitude || 0).toFixed(5) + "°",
    });
    image.metadata.push({
      name: "中心点纬度",
      value: (image.centerLatitude || 0).toFixed(5) + "°",
    });
    image.metadata.push({
      name: "卫星高度角",
      value: (image.satelliteElevation || 0).toFixed(5) + "°",
    });
    image.metadata.push({ name: "传感器", value: image.sensor || "-" });
  });
  return imageRecords;
}

/* 格式化卫星数据集 */
interface ProductOptionsType {
  children?: ProductOptionsType[];
  key: string | number;
  label: string;
  multiple?: boolean;
  disabled?: boolean;
}
export function formatProductOptions(
  productOptions: ProductOptionsType[]
): ProductOptionsType[] {
  productOptions.forEach((item) => {
    item.children?.forEach((itemChild) => {
      itemChild.key = item.key + "-" + item.multiple + "-" + itemChild.key;
    });
  });
  return productOptions;
}
