/* 船舶数据类型 */
export interface ShipListType {
  bowDirection: number | undefined;
  callSign: string | undefined;
  destination: string | undefined;
  draught: number | undefined;
  eta: string | undefined;
  imo: string | undefined;
  lat: number | undefined;
  lng: number | undefined;
  latitude: number;
  longitude: number;
  length: number | undefined;
  mmsi: string | undefined;
  shipName: string | undefined;
  shipSpeed: number | undefined;
  shipType: number | undefined;
  shipTypeDesc: string | undefined;
  timestamp: string | undefined;
  td: number | undefined;
  trackDirection: number | undefined;
  width: number | undefined;
  shipStatusDesc: string | undefined;
  source: string | undefined;
}

export interface ShipList {
  mmsi: string;
  lat: number;
  lng: number;
  td: number;
}

/* 船舶符号 */
export interface MarkOptionsType {
  imgPath?: any;
  iconUrls?: any; //可能存入多个图片
  iconSize?: [number, number];
  iconAnchor?: [number, number];
  timestamp?: number;
}

/* 菜单Item类型 */
export interface DropdownItemType {
  label: string;
  key: string | number;
  disabled?: true;
  icon?: () => void;
}
