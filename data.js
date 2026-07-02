var APP_DATA = {
  "scenes": [
    {
      "id": "0-estar-comedor-cocina",
      "name": "Estar-Comedor-Cocina",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.4468293376855854,
          "pitch": 0.14493190613168316,
          "rotation": 0,
          "target": "2-pasillo"
        },
        {
          "yaw": 0.32155590250250654,
          "pitch": 0.028647723511518564,
          "rotation": 0,
          "target": "1-balcon"
        },
        {
          "yaw": 1.2872329347939786,
          "pitch": 0.102202222937116,
          "rotation": 0,
          "target": "1-balcon"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-balcon",
      "name": "Balcon",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.2071191998048203,
          "pitch": 0.1822080982503138,
          "rotation": 0,
          "target": "0-estar-comedor-cocina"
        },
        {
          "yaw": -2.6951355341260808,
          "pitch": 0.25544414388918746,
          "rotation": 0,
          "target": "0-estar-comedor-cocina"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-pasillo",
      "name": "Pasillo",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.014744495701441096,
          "pitch": 0.19852054142546116,
          "rotation": 0,
          "target": "0-estar-comedor-cocina"
        },
        {
          "yaw": 3.093238582540705,
          "pitch": 0.2859687892208136,
          "rotation": 0,
          "target": "3-dormitorio"
        },
        {
          "yaw": -1.7753424108319038,
          "pitch": 0.3135233004823057,
          "rotation": 0,
          "target": "4-dormitorio-en-suite"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-dormitorio",
      "name": "Dormitorio",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.904101795534391,
          "pitch": 0.2623724962978464,
          "rotation": 0,
          "target": "2-pasillo"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-dormitorio-en-suite",
      "name": "Dormitorio en Suite",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.861555576504329,
          "pitch": 0.18659510461755957,
          "rotation": 0,
          "target": "2-pasillo"
        },
        {
          "yaw": 1.9633082226052103,
          "pitch": 0.17232129767760185,
          "rotation": 0,
          "target": "5-bao"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-bao",
      "name": "Baño",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.5295736459120626,
          "pitch": 0.29392463774336797,
          "rotation": 0,
          "target": "4-dormitorio-en-suite"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "TIPOLOGIA 1 CHAQUIES",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
