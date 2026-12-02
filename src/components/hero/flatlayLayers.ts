// Otomatik üretildi: hero-bg.png + hero-bg-none.png maskesinden kesilen flat-lay katmanları.
// Konumlar flat-lay tuvaline (3840x2143) göre yüzde. exit.x/y katmanın kendi boyutunun yüzdesi.
export const FLATLAY_ASPECT = 3840 / 2143;

export type FlatlayLayer = {
  id: string;
  src: string;
  w: number;
  h: number;
  left: number;
  top: number;
  width: number;
  height: number;
  exit: { x: number; y: number; rotate: number };
  /** Hero scroll ilerlemesinde (0–1) katmanın hareket ettiği aralık */
  range: [number, number];
};

export const FLATLAY_LAYERS: FlatlayLayer[] = [
  {
    "id": "left-outfit",
    "src": "/hero/layers/left-outfit.webp",
    "w": 931,
    "h": 2143,
    "left": 0,
    "top": 0,
    "width": 24.245,
    "height": 100,
    "exit": {
      "x": -112,
      "y": -10,
      "rotate": -8
    },
    "range": [
      0.2,
      0.9
    ]
  },
  {
    "id": "right-outfit",
    "src": "/hero/layers/right-outfit.webp",
    "w": 913,
    "h": 1535,
    "left": 76.224,
    "top": 0,
    "width": 23.776,
    "height": 71.629,
    "exit": {
      "x": 112,
      "y": -10,
      "rotate": 7
    },
    "range": [
      0.173,
      0.843
    ]
  },
  {
    "id": "jeans",
    "src": "/hero/layers/jeans.webp",
    "w": 1175,
    "h": 507,
    "left": 27.396,
    "top": 76.342,
    "width": 30.599,
    "height": 23.658,
    "exit": {
      "x": -13.5,
      "y": 112,
      "rotate": -10
    },
    "range": [
      0.115,
      0.72
    ]
  },
  {
    "id": "sweater",
    "src": "/hero/layers/sweater.webp",
    "w": 609,
    "h": 667,
    "left": 84.141,
    "top": 68.875,
    "width": 15.859,
    "height": 31.125,
    "exit": {
      "x": 112,
      "y": 18,
      "rotate": 14
    },
    "range": [
      0.114,
      0.718
    ]
  },
  {
    "id": "book",
    "src": "/hero/layers/book.webp",
    "w": 937,
    "h": 536,
    "left": 62.005,
    "top": 74.988,
    "width": 24.401,
    "height": 25.012,
    "exit": {
      "x": 167.7,
      "y": 18,
      "rotate": 9
    },
    "range": [
      0.095,
      0.678
    ]
  },
  {
    "id": "loafers",
    "src": "/hero/layers/loafers.webp",
    "w": 560,
    "h": 743,
    "left": 77.005,
    "top": 48.017,
    "width": 14.583,
    "height": 34.671,
    "exit": {
      "x": 169.7,
      "y": 18,
      "rotate": 18
    },
    "range": [
      0.082,
      0.651
    ]
  },
  {
    "id": "flats",
    "src": "/hero/layers/flats.webp",
    "w": 470,
    "h": 748,
    "left": 8.594,
    "top": 65.096,
    "width": 12.24,
    "height": 34.904,
    "exit": {
      "x": -182.2,
      "y": 18,
      "rotate": -16
    },
    "range": [
      0.078,
      0.643
    ]
  },
  {
    "id": "coffee",
    "src": "/hero/layers/coffee.webp",
    "w": 347,
    "h": 489,
    "left": 55.026,
    "top": 77.182,
    "width": 9.036,
    "height": 22.818,
    "exit": {
      "x": 13.3,
      "y": 112,
      "rotate": 22
    },
    "range": [
      0.052,
      0.587
    ]
  },
  {
    "id": "sunglasses",
    "src": "/hero/layers/sunglasses.webp",
    "w": 422,
    "h": 269,
    "left": 18.75,
    "top": 87.448,
    "width": 10.99,
    "height": 12.552,
    "exit": {
      "x": -282.6,
      "y": 18,
      "rotate": -24
    },
    "range": [
      0.046,
      0.575
    ]
  },
  {
    "id": "gold-watch",
    "src": "/hero/layers/gold-watch.webp",
    "w": 357,
    "h": 547,
    "left": 13.594,
    "top": 57.443,
    "width": 9.297,
    "height": 25.525,
    "exit": {
      "x": -258.2,
      "y": 18,
      "rotate": -20
    },
    "range": [
      0.04,
      0.563
    ]
  },
  {
    "id": "watch",
    "src": "/hero/layers/watch.webp",
    "w": 236,
    "h": 381,
    "left": 88.698,
    "top": 57.583,
    "width": 6.146,
    "height": 17.779,
    "exit": {
      "x": 195.9,
      "y": 18,
      "rotate": 26
    },
    "range": [
      0.038,
      0.558
    ]
  },
  {
    "id": "earrings",
    "src": "/hero/layers/earrings.webp",
    "w": 261,
    "h": 263,
    "left": 19.688,
    "top": 80.168,
    "width": 6.797,
    "height": 12.273,
    "exit": {
      "x": -401.7,
      "y": 18,
      "rotate": 30
    },
    "range": [
      0.032,
      0.545
    ]
  }
];
