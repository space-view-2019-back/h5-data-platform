import { TileLayer, GeoJSON } from "leaflet";

/* 菜单Item类型 */
export interface DropdownItemType {
  label: string;
  key: string | number;
  disabled?: true;
  icon?: () => void;
}

export interface LayerObjs {
  [key: string]: TileLayer.WMS | TileLayer;
}

export interface JsonLayerObjs {
  [key: string]: GeoJSON;
}
