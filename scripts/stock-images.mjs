// Curated, reusable Unsplash photo pools. The downloaded files live in
// public/products/stock and are deliberately independent of the demo generator.
export const STOCK_POOLS = {
  "men:clothes": [
    "d54wbtjedog", "hNoSCxPWYII", "bE6OvxczIc8", "XsTE4j4itz4",
    "YiEmZvliwKk", "bOy7c8mla8Q", "qvmH5BhcDq0", "IAhc3_3lftE",
    "VUDXe1EhOtk", "RHQ2VuSMaU8", "KFgOdK_-W_U", "3BpS522vCbM",
    "TrejndM6S-o",
  ],
  "women:clothes": [
    "9jgTeleisjg", "p7I07kuPSyU", "n2C2D3X3hA4", "_MrdhhuR26Q",
    "_c56tTiztfA", "bY_kGm8ZDpI", "EoVzkcclFqs", "ydT30WRWeEc",
    "7DUSkuGgLyM", "upepKTbwm3A",
  ],
  "men:shoes:sneakers": [
    "dwKiHoqqxk8", "jLEGurepDco", "t4g1gctAaKk", "q7lul0zB0Lg",
    "ksrsdzqxCPg",
  ],
  "men:shoes:formal-shoes": [
    "OSG5rYIWod0", "DJax2Hpe2tU", "GeXsUpTSYFg", "Y8_JIgWPxDg",
    "2nST4hbvTkc",
  ],
  "men:shoes:boots": [
    "esxf7PJmExQ", "WlB8TsI_th0", "JZHhNDAjz_M", "hBUeu-TIBaE",
    "AwhukWqsfSs",
  ],
  "men:shoes:sandals": [
    "b_k6k7McqcE", "PC64QkzyNZ4", "YOWQdIQ80lg", "-JM9hYDw8iY",
    "PtGLCo5353k",
  ],
  "women:shoes:heels": [
    "9x91x_fbP80", "II0C5gsfxlc", "aTNcFxR3M10", "Ik8sOshA4Bs",
    "RBvTAH3msE4",
  ],
  "women:shoes:flats": [
    "Rlw0qCwY4eI", "iKfPUxpG2po", "To59LL9f4fo", "lQp50s8GRek",
    "b5DoQuZx0vY",
  ],
  "women:shoes:sandals": [
    "b3b1UfKGIBQ", "DfQSEG0N_tw", "YOWQdIQ80lg", "ezksCtMZeGs",
    "-kHcPoLsEMY",
  ],
  "women:shoes:sneakers": [
    "jvoZ-Aux9aw", "dwKiHoqqxk8", "A8HaTLON5Gg", "7Uwh8QXYdXQ",
    "ksrsdzqxCPg",
  ],
};

export const STOCK_PHOTO_IDS = [
  ...new Set(Object.values(STOCK_POOLS).flat()),
];
