export type CameraPresetId =
  | "overall"
  | "living_out"
  | "suite_out"
  | "terrace"
  | "colonnade"
  | "cantilever"
  | "dining"
  | "topdown";

export interface WalkState {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  zoomIn: boolean;
  zoomOut: boolean;
}

export interface CameraPresetConfig {
  code: string;
  label: string;
  badge: "Exterior" | "Inside → Out" | "Interior" | "Masterplan";
  caption: string;
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
  pinPosition: [number, number, number];
  pinTier: number;
}

export const CAMERA_PRESETS: Record<CameraPresetId, CameraPresetConfig> = {
  overall: {
    code: "01",
    label: "Massing Overview",
    badge: "Exterior",
    caption: "Interlocking travertine and teak volumes anchored across a stepped basalt plinth",
    position: [19, 11.5, 21],
    target: [0, 2.4, -0.5],
    fov: 36,
    pinPosition: [1.5, 4.4, -2.0],
    pinTier: 2,
  },
  living_out: {
    code: "02",
    label: "Living Hall → Pool",
    badge: "Inside → Out",
    caption:
      "Inside the living salon looking out past the sectional sofa across the mirrored infinity pool",
    position: [-0.45, 2.35, -3.45],
    target: [-0.2, 2.15, -2.25],
    fov: 50,
    pinPosition: [-0.4, 2.1, -1.8],
    pinTier: 1,
  },
  suite_out: {
    code: "03",
    label: "Master Suite → Horizon",
    badge: "Inside → Out",
    caption:
      "Inside the cantilevered upper primary suite looking past the glass balcony toward the ridge",
    position: [-3.8, 6.0, -2.75],
    target: [-3.35, 5.82, -1.75],
    fov: 50,
    pinPosition: [-2.0, 6.1, -2.4],
    pinTier: 2,
  },
  terrace: {
    code: "04",
    label: "Poolside Horizon",
    badge: "Exterior",
    caption:
      "Low water-level reflection view skimming across the basalt infinity weir and glowing teak soffits",
    position: [8.8, 1.65, 8.6],
    target: [0.5, 2.5, -1.5],
    fov: 38,
    pinPosition: [3.2, 1.0, 4.1],
    pinTier: 0,
  },
  colonnade: {
    code: "05",
    label: "Colonnade Arrival",
    badge: "Exterior",
    caption:
      "Eye-level arrival walk along floating travertine slabs beside the shaded limestone colonnade",
    position: [-7.0, 2.1, 8.2],
    target: [-7.4, 2.0, -0.8],
    fov: 46,
    pinPosition: [-8.5, 3.8, 1.4],
    pinTier: 2,
  },
  cantilever: {
    code: "06",
    label: "Cantilever Soffit",
    badge: "Exterior",
    caption: "Dramatic upward framing beneath the 4.2m cantilevered upper suite and Burmese teak eaves",
    position: [-8.4, 1.85, 5.8],
    target: [-1.5, 5.8, -1.8],
    fov: 42,
    pinPosition: [-2.2, 8.0, 0.6],
    pinTier: 3,
  },
  dining: {
    code: "07",
    label: "Dining Wing → Terrace",
    badge: "Interior",
    caption:
      "Inside the open-plan kitchen and teak dining wing looking past the hearth out to the pool",
    position: [6.5, 2.3, -3.35],
    target: [5.68, 2.18, -2.46],
    fov: 48,
    pinPosition: [5.3, 2.4, -1.85],
    pinTier: 1,
  },
  topdown: {
    code: "08",
    label: "Aerial Site Plan",
    badge: "Masterplan",
    caption:
      "Overhead spatial diagram illustrating the L-shaped roof massing, pergola louvers, and water courts",
    position: [0.5, 31, 3.5],
    target: [0.5, 0.5, -0.5],
    fov: 35,
    pinPosition: [6.2, 7.6, -1.8],
    pinTier: 3,
  },
};
