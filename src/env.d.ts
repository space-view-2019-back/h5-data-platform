/// <reference types="vite/client" />
import { Map } from "leaflet";
import { IconOptions } from "leaflet";
declare module "*.vue" {
  import { DefineComponent } from "vue";
  // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/ban-types
  const component: DefineComponent<{}, {}, any>;
  export default component;
}

// declare module 'vue'
declare class L {
  static MarkersCanvas: any;
  static LabelTextCollision: any;
}

declare global {
  interface Window {
    $message: any;
    map: Map | null;
    aisShipLayer: any;
    markers: any[];
  }
}

// declare module "leaflet" {
//   interface IconOptions {
//     rotationAngle?: number;
//   }
// }
