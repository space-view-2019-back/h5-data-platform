/* 船舶数据类型 */
export interface ShipListType {
  bowDirection: number | undefined;
  callSign: string | undefined;
  destination: string | undefined;
  draught: number | undefined;
  eta: string | undefined;
  imo: string | undefined;
  latitude: number | undefined;
  length: number | undefined;
  longitude: number | undefined;
  mmsi: string | undefined;
  shipName: string | undefined;
  shipSpeed: number | undefined;
  shipType: number | undefined;
  shipTypeDesc: string | undefined;
  timestamp: string | undefined;
  trackDirection: number | undefined;
  width: number | undefined;
  shipStatusDesc: string | undefined;
  source: string | undefined;
}

/* 船舶符号 */
export interface MarkOptionsType {
  iconUrls?: { [key: string]: string }; //可能存入多个图片
  iconSize?: [number, number];
  iconAnchor?: [number, number];
}

/* 菜单Item类型 */
export interface DropdownItemType {
  label: string;
  key: string | number;
  disabled?: true;
  icon?: () => void;
}
