/* Hand-authored expansion geometry. Source numbers 217 and up; inserted by puzzle-catalog.js.
 * Each room is calibrated and validated by tools/author-puzzles.cjs against the actual spectral solver.
 */
'use strict';
module.exports = [
  {
    "revision": "cinematic-216-1",
    "displayNumber": 217,
    "name": "The Switchback Window",
    "nameTh": "หน้าต่างทางหักกลับ",
    "limit": 600,
    "puzzleSourceNumber": 217,
    "training": false,
    "walls": [
      {
        "id": "partition-top",
        "x": 495,
        "y": 80,
        "w": 18,
        "h": 65
      },
      {
        "id": "partition-middle",
        "x": 495,
        "y": 245,
        "w": 18,
        "h": 155
      },
      {
        "id": "partition-bottom",
        "x": 495,
        "y": 480,
        "w": 18,
        "h": 140
      },
      {
        "id": "upper-baffle",
        "x": 365,
        "y": 286,
        "w": 90,
        "h": 18
      },
      {
        "id": "right-baffle",
        "x": 600,
        "y": 286,
        "w": 66,
        "h": 18
      }
    ],
    "fixed": [],
    "controls": [
      {
        "id": "cross-shutter",
        "kind": "gate",
        "initial": 0,
        "answer": 1,
        "anchor": {
          "x": 455,
          "y": 340
        },
        "doors": [
          {
            "wall": {
              "id": "upper-shutter",
              "x": 495,
              "y": 145,
              "w": 18,
              "h": 100
            },
            "center": {
              "x": 504,
              "y": 195
            }
          },
          {
            "wall": {
              "id": "lower-shutter",
              "x": 495,
              "y": 400,
              "w": 18,
              "h": 80
            },
            "center": {
              "x": 504,
              "y": 440
            }
          }
        ]
      }
    ],
    "solution": [
      {
        "id": "entry",
        "type": "mirror",
        "x": 320,
        "y": 200,
        "a": -0.7853981633974483,
        "placed": true,
        "halfLength": 42
      },
      {
        "id": "lower",
        "type": "mirror",
        "x": 320,
        "y": 440,
        "a": -0.7853981633974483,
        "placed": true,
        "halfLength": 42
      },
      {
        "id": "exit",
        "type": "mirror",
        "x": 720,
        "y": 440,
        "a": 0.7853981633974483,
        "placed": true,
        "halfLength": 42
      }
    ],
    "targets": [
      {
        "x": 720,
        "y": 165,
        "i": 2,
        "r": 22,
        "minReflections": 3,
        "precision": {
          "coreRadius": 17.6,
          "purity": 0.86,
          "nominalWindow": 14,
          "centroidTolerance": 12,
          "minEnergy": 2,
          "minBandEnergy": 1.3
        }
      }
    ],
    "requiredTypes": [],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "cross-shutter"
    ],
    "designChanges": [
      "curated-physical-puzzle",
      "expansion-220",
      "alternating-apertures-three-reflections"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0
    ],
    "source": {
      "x": 110,
      "y": 200,
      "a": 0,
      "bandpass": 530,
      "power": 1
    },
    "actions": [
      {
        "kind": "optic",
        "id": "entry",
        "x": 320,
        "y": 200,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "lower",
        "x": 320,
        "y": 440,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "control",
        "id": "cross-shutter",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "exit",
        "x": 720,
        "y": 440,
        "a": 0.7853981633974483,
        "placed": true
      }
    ]
  },
  {
    "revision": "cinematic-216-1",
    "displayNumber": 218,
    "name": "A Rainbow Behind the Sliding Shade",
    "nameTh": "รุ้งหลังม่านเลื่อน",
    "limit": 600,
    "puzzleSourceNumber": 218,
    "training": false,
    "walls": [
      {
        "id": "divider",
        "x": 285,
        "y": 365,
        "w": 16,
        "h": 57
      },
      {
        "id": "spectral-bank",
        "x": 375,
        "y": 455,
        "w": 190,
        "h": 18
      }
    ],
    "fixed": [],
    "controls": [
      {
        "id": "shade",
        "kind": "rail",
        "initial": 0,
        "answer": 1,
        "stops": [
          {
            "x": 185,
            "y": 465
          },
          {
            "x": 315,
            "y": 465
          }
        ],
        "size": {
          "w": 78,
          "h": 20
        }
      }
    ],
    "solution": [
      {
        "id": "fork",
        "type": "beamSplitter",
        "x": 185,
        "y": 330,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "id": "glass",
        "type": "prism",
        "x": 480,
        "y": 330,
        "a": 0,
        "placed": true
      }
    ],
    "targets": [
      {
        "x": 185,
        "y": 565,
        "i": 2,
        "r": 20,
        "minReflections": 0,
        "precision": {
          "coreRadius": 15,
          "purity": 0.86,
          "nominalWindow": 14,
          "centroidTolerance": 12,
          "minEnergy": 8,
          "minBandEnergy": 1.3
        },
        "mode": "broadband",
        "minBands": 4
      },
      {
        "x": 715.443519758547,
        "y": 132,
        "i": 0,
        "r": 13,
        "minReflections": 1,
        "precision": {
          "coreRadius": 10,
          "purity": 0.52,
          "nominalWindow": 14,
          "centroidTolerance": 12,
          "minEnergy": 2,
          "minBandEnergy": 1.3
        }
      },
      {
        "x": 656.5092816541264,
        "y": 132,
        "i": 4,
        "r": 13,
        "minReflections": 1,
        "precision": {
          "coreRadius": 10,
          "purity": 0.52,
          "nominalWindow": 14,
          "centroidTolerance": 12,
          "minEnergy": 2,
          "minBandEnergy": 1.3
        }
      }
    ],
    "requiredTypes": [],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "shade"
    ],
    "designChanges": [
      "curated-physical-puzzle",
      "expansion-220",
      "white-branch-spectrum-rail"
    ],
    "physicalBeats": [
      {
        "actionIndex": 1,
        "kind": "receiver-lit",
        "receivers": 2,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      1
    ],
    "source": {
      "x": 185,
      "y": 125,
      "a": 1.5707963267948966,
      "power": 1
    },
    "actions": [
      {
        "kind": "optic",
        "id": "fork",
        "x": 185,
        "y": 330,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "glass",
        "x": 480,
        "y": 330,
        "a": 0,
        "placed": true
      },
      {
        "kind": "control",
        "id": "shade",
        "value": 1
      }
    ]
  },
  {
    "revision": "cinematic-216-1",
    "displayNumber": 219,
    "name": "Three Colors on Separate Lines",
    "nameTh": "สามสีสามทางส่ง",
    "limit": 600,
    "puzzleSourceNumber": 219,
    "training": false,
    "walls": [
      {
        "id": "green-divider",
        "x": 374,
        "y": 110,
        "w": 16,
        "h": 168
      },
      {
        "id": "red-divider",
        "x": 578,
        "y": 422,
        "w": 16,
        "h": 155
      }
    ],
    "fixed": [],
    "controls": [
      {
        "id": "red-wheel",
        "kind": "filter",
        "anchor": {
          "x": 500,
          "y": 465
        },
        "initial": 0,
        "answer": 1,
        "window": {
          "id": "red-window",
          "x": 465,
          "y": 458,
          "w": 70,
          "h": 14
        }
      },
      {
        "id": "blue-wheel",
        "kind": "filter",
        "anchor": {
          "x": 670,
          "y": 350
        },
        "initial": 0,
        "answer": 3,
        "window": {
          "id": "blue-window",
          "x": 663,
          "y": 315,
          "w": 14,
          "h": 70
        }
      }
    ],
    "solution": [
      {
        "id": "green-tap",
        "type": "greenDichroic",
        "x": 300,
        "y": 350,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "id": "fork",
        "type": "beamSplitter",
        "x": 500,
        "y": 350,
        "a": -0.7853981633974483,
        "placed": true
      }
    ],
    "targets": [
      {
        "x": 300,
        "y": 145,
        "i": 2,
        "r": 19,
        "minReflections": 0,
        "precision": {
          "coreRadius": 15.200000000000001,
          "purity": 0.86,
          "nominalWindow": 14,
          "centroidTolerance": 12,
          "minEnergy": 2,
          "minBandEnergy": 1.3
        }
      },
      {
        "x": 500,
        "y": 565,
        "i": 0,
        "r": 19,
        "minReflections": 0,
        "precision": {
          "coreRadius": 15.200000000000001,
          "purity": 0.86,
          "nominalWindow": 14,
          "centroidTolerance": 12,
          "minEnergy": 2,
          "minBandEnergy": 1.3
        }
      },
      {
        "x": 820,
        "y": 350,
        "i": 3,
        "r": 19,
        "minReflections": 0,
        "precision": {
          "coreRadius": 15.200000000000001,
          "purity": 0.86,
          "nominalWindow": 14,
          "centroidTolerance": 12,
          "minEnergy": 2,
          "minBandEnergy": 1.3
        }
      }
    ],
    "requiredTypes": [],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "red-wheel",
      "blue-wheel"
    ],
    "designChanges": [
      "curated-physical-puzzle",
      "expansion-220",
      "dichroic-recovery-and-selective-branches"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": []
      },
      {
        "actionIndex": 2,
        "kind": "receiver-lit",
        "receivers": 2,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      2
    ],
    "source": {
      "x": 100,
      "y": 350,
      "a": 0,
      "bandpass": 650,
      "power": 1
    },
    "extraSources": [
      {
        "x": 100,
        "y": 350,
        "a": 0,
        "bandpass": 530,
        "power": 1
      },
      {
        "x": 100,
        "y": 350,
        "a": 0,
        "bandpass": 470,
        "power": 1
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "green-tap",
        "x": 300,
        "y": 350,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "fork",
        "x": 500,
        "y": 350,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "control",
        "id": "red-wheel",
        "value": 1
      },
      {
        "kind": "control",
        "id": "blue-wheel",
        "value": 3
      }
    ]
  },
  {
    "revision": "cinematic-216-1",
    "displayNumber": 220,
    "name": "The Beacon's Second Shift",
    "nameTh": "เวรสุดท้ายก่อนเปิดไฟ",
    "limit": 600,
    "puzzleSourceNumber": 220,
    "training": false,
    "walls": [
      {
        "id": "upper-wall-a",
        "x": 400,
        "y": 80,
        "w": 16,
        "h": 180
      },
      {
        "id": "upper-wall-b",
        "x": 400,
        "y": 340,
        "w": 16,
        "h": 120
      },
      {
        "id": "lower-wall-b",
        "x": 400,
        "y": 540,
        "w": 16,
        "h": 80
      },
      {
        "id": "floor-divider",
        "x": 450,
        "y": 395,
        "w": 420,
        "h": 16
      }
    ],
    "fixed": [],
    "controls": [
      {
        "id": "emitter",
        "kind": "source",
        "initial": 1,
        "answer": 1,
        "sourceIndex": 0,
        "angles": [
          -1.5707963267948966,
          0
        ],
        "anchor": {
          "x": 120,
          "y": 300
        }
      },
      {
        "id": "key",
        "kind": "latch",
        "initial": 0,
        "answer": 1,
        "sensor": {
          "x": 120,
          "y": 125,
          "i": 2,
          "r": 17,
          "minReflections": 0,
          "precision": {
            "coreRadius": 13.600000000000001,
            "purity": 0.86,
            "nominalWindow": 14,
            "centroidTolerance": 12,
            "minEnergy": 2,
            "minBandEnergy": 1.3
          }
        },
        "door": {
          "wall": {
            "id": "key-door",
            "x": 400,
            "y": 260,
            "w": 16,
            "h": 80
          },
          "center": {
            "x": 408,
            "y": 300
          }
        }
      },
      {
        "id": "weight",
        "kind": "weight",
        "initial": 0,
        "answer": 1,
        "stops": [
          {
            "x": 265,
            "y": 150
          },
          {
            "x": 265,
            "y": 220
          }
        ],
        "plateStop": 1,
        "door": {
          "wall": {
            "id": "lower-door",
            "x": 400,
            "y": 460,
            "w": 16,
            "h": 80
          },
          "center": {
            "x": 408,
            "y": 500
          }
        }
      },
      {
        "id": "blue-wheel",
        "kind": "filter",
        "anchor": {
          "x": 575,
          "y": 500
        },
        "initial": 0,
        "answer": 3,
        "window": {
          "id": "wheel-window",
          "x": 568,
          "y": 465,
          "w": 14,
          "h": 70
        }
      }
    ],
    "solution": [
      {
        "id": "relay-mirror",
        "type": "mirror",
        "x": 600,
        "y": 300,
        "a": 0.7853981633974483,
        "placed": true,
        "halfLength": 42
      }
    ],
    "targets": [
      {
        "x": 600,
        "y": 125,
        "i": 2,
        "r": 19,
        "minReflections": 1,
        "precision": {
          "coreRadius": 15.200000000000001,
          "purity": 0.86,
          "nominalWindow": 14,
          "centroidTolerance": 12,
          "minEnergy": 2,
          "minBandEnergy": 1.3
        }
      },
      {
        "x": 820,
        "y": 500,
        "i": 3,
        "r": 19,
        "minReflections": 0,
        "precision": {
          "coreRadius": 15.200000000000001,
          "purity": 0.86,
          "nominalWindow": 14,
          "centroidTolerance": 12,
          "minEnergy": 2,
          "minBandEnergy": 1.3
        }
      }
    ],
    "requiredTypes": [],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "emitter",
      "key",
      "weight",
      "blue-wheel"
    ],
    "designChanges": [
      "curated-physical-puzzle",
      "expansion-220",
      "latched-handoff-and-independent-color-feed"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "key"
        ]
      },
      {
        "actionIndex": 3,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      3
    ],
    "source": {
      "x": 120,
      "y": 300,
      "a": 0,
      "bandpass": 530,
      "power": 1
    },
    "extraSources": [
      {
        "x": 120,
        "y": 500,
        "a": 0,
        "bandpass": 650,
        "power": 1
      },
      {
        "x": 120,
        "y": 500,
        "a": 0,
        "bandpass": 470,
        "power": 1
      }
    ],
    "actions": [
      {
        "kind": "control",
        "id": "emitter",
        "value": 0
      },
      {
        "kind": "wait",
        "duration": 0.6
      },
      {
        "kind": "control",
        "id": "emitter",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "relay-mirror",
        "x": 600,
        "y": 300,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "control",
        "id": "weight",
        "value": 1
      },
      {
        "kind": "control",
        "id": "blue-wheel",
        "value": 3
      }
    ]
  },
  {
    revision: 'cinematic-216-1', displayNumber: 221, puzzleSourceNumber: 221,
    name: 'The Gate Remembers', nameTh: 'ประตูที่จำแสง', limit: 600, training: false,
    source: {x:110,y:180,a:0,bandpass:530,power:1},
    extraSources: [{x:110,y:340,a:0,bandpass:530,power:1}],
    walls: [
      {id:'divider-top',x:470,y:230,w:18,h:69},
      {id:'divider-bottom',x:470,y:381,w:18,h:239},
      {id:'floor-baffle',x:527,y:434,w:91,h:16}
    ],
    fixed: [],
    controls: [
      {id:'transfer-shade',kind:'rail',initial:0,answer:0,stops:[{x:310,y:180},{x:310,y:340}],size:{w:18,h:78}},
      {id:'remember-key',kind:'latch',initial:0,answer:1,
       sensor:{x:470,y:180,i:2,r:17,precision:{coreRadius:13.6,minEnergy:2,minBandEnergy:1.3}},
       door:{wall:{id:'remember-door',x:470,y:299,w:18,h:82},center:{x:479,y:340}}}
    ],
    solution: [
      {id:'turn-down',type:'mirror',x:660,y:340,a:-Math.PI/4,placed:true,halfLength:42},
      {id:'turn-out',type:'mirror',x:660,y:530,a:-Math.PI/4,placed:true,halfLength:42}
    ],
    targets: [{x:822,y:530,i:2,r:22,minReflections:2,precision:{coreRadius:17.6,minEnergy:2,minBandEnergy:1.3}}],
    requiredTypes: [], requiredFixedIds: [], requiredControlIds: ['transfer-shade','remember-key'],
    designChanges: ['curated-physical-puzzle','rail-latch-handoff-bridge'],
    physicalBeats: [{actionIndex:0,kind:'gate-open',receivers:0,controls:['remember-key']}],
    cinematicTurningPoints: [0],
    actions: [
      {kind:'control',id:'transfer-shade',value:1},
      {kind:'control',id:'transfer-shade',value:0},
      {kind:'optic',id:'turn-down',x:660,y:340,a:-Math.PI/4,placed:true},
      {kind:'optic',id:'turn-out',x:660,y:530,a:-Math.PI/4,placed:true}
    ]
  },
  {
    "revision": "cinematic-216-1",
    "displayNumber": 222,
    "puzzleSourceNumber": 222,
    "name": "Two Colors Open the Door",
    "nameTh": "สองสีเปิดประตู",
    "limit": 600,
    "training": false,
    "source": {
      "x": 205,
      "y": 115,
      "a": 1.5707963267948966,
      "power": 1
    },
    "walls": [
      {
        "id": "divider",
        "x": 305,
        "y": 355,
        "w": 16,
        "h": 57
      },
      {
        "id": "spectral-bank",
        "x": 395,
        "y": 445,
        "w": 190,
        "h": 18
      },
      {
        "id": "lower-divider",
        "x": 390,
        "y": 594,
        "w": 185,
        "h": 16
      }
    ],
    "fixed": [],
    "controls": [
      {
        "id": "shade",
        "kind": "rail",
        "initial": 0,
        "answer": 1,
        "stops": [
          {
            "x": 205,
            "y": 455
          },
          {
            "x": 335,
            "y": 455
          }
        ],
        "size": {
          "w": 78,
          "h": 20
        }
      },
      {
        "id": "spectrum-lock",
        "kind": "dual",
        "initial": 0,
        "answer": 1,
        "sensors": [
          {
            "x": 735.443519758547,
            "y": 122,
            "i": 0,
            "r": 13,
            "minReflections": 1,
            "precision": {
              "coreRadius": 10,
              "purity": 0.52,
              "nominalWindow": 14,
              "centroidTolerance": 12,
              "minEnergy": 2,
              "minBandEnergy": 1.3
            }
          },
          {
            "x": 676.5092816541264,
            "y": 122,
            "i": 4,
            "r": 13,
            "minReflections": 1,
            "precision": {
              "coreRadius": 10,
              "purity": 0.52,
              "nominalWindow": 14,
              "centroidTolerance": 12,
              "minEnergy": 2,
              "minBandEnergy": 1.3
            }
          }
        ],
        "door": {
          "wall": {
            "id": "white-door",
            "x": 175,
            "y": 490,
            "w": 60,
            "h": 14
          },
          "center": {
            "x": 205,
            "y": 497
          }
        }
      }
    ],
    "solution": [
      {
        "id": "fork",
        "type": "beamSplitter",
        "x": 205,
        "y": 320,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "id": "glass",
        "type": "prism",
        "x": 500,
        "y": 320,
        "a": 0,
        "placed": true
      },
      {
        "id": "white-turn",
        "type": "mirror",
        "x": 205,
        "y": 550,
        "a": -0.7853981633974483,
        "placed": true,
        "halfLength": 38
      }
    ],
    "targets": [
      {
        "x": 475,
        "y": 550,
        "i": 2,
        "r": 23,
        "minReflections": 1,
        "precision": {
          "coreRadius": 17.5,
          "minEnergy": 8,
          "minBandEnergy": 1.3
        },
        "mode": "broadband",
        "minBands": 4
      }
    ],
    "requiredTypes": [],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "shade",
      "spectrum-lock"
    ],
    "designChanges": [
      "curated-physical-puzzle",
      "live-two-color-gate-and-white-turn"
    ],
    "physicalBeats": [
      {
        "actionIndex": 1,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "spectrum-lock"
        ]
      }
    ],
    "cinematicTurningPoints": [
      1
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "fork",
        "x": 205,
        "y": 320,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "glass",
        "x": 500,
        "y": 320,
        "a": 0,
        "placed": true
      },
      {
        "kind": "control",
        "id": "shade",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "white-turn",
        "x": 205,
        "y": 550,
        "a": -0.7853981633974483,
        "placed": true
      }
    ]
  },
  {
    "revision": "cinematic-216-1",
    "displayNumber": 223,
    "puzzleSourceNumber": 223,
    "name": "One Plate, Two Doors",
    "nameTh": "แผ่นกดเดียวเปิดสองประตู",
    "limit": 600,
    "training": false,
    "source": {
      "x": 110,
      "y": 225,
      "a": 0,
      "bandpass": 650,
      "power": 1
    },
    "extraSources": [
      {
        "x": 110,
        "y": 455,
        "a": 0,
        "bandpass": 470,
        "power": 1
      }
    ],
    "walls": [
      {
        "id": "wall-cap",
        "x": 420,
        "y": 80,
        "w": 18,
        "h": 105
      },
      {
        "id": "wall-spine",
        "x": 420,
        "y": 265,
        "w": 18,
        "h": 150
      },
      {
        "id": "wall-base",
        "x": 420,
        "y": 495,
        "w": 18,
        "h": 125
      },
      {
        "id": "floor-separator",
        "x": 446,
        "y": 326,
        "w": 370,
        "h": 16
      }
    ],
    "fixed": [],
    "controls": [
      {
        "id": "shared-plate",
        "kind": "weight",
        "initial": 0,
        "answer": 1,
        "stops": [
          {
            "x": 205,
            "y": 535
          },
          {
            "x": 315,
            "y": 535
          }
        ],
        "plates": [
          {
            "stop": 1,
            "door": {
              "wall": {
                "id": "red-door",
                "x": 420,
                "y": 185,
                "w": 18,
                "h": 80
              },
              "center": {
                "x": 429,
                "y": 225
              }
            }
          },
          {
            "stop": 1,
            "door": {
              "wall": {
                "id": "blue-door",
                "x": 420,
                "y": 415,
                "w": 18,
                "h": 80
              },
              "center": {
                "x": 429,
                "y": 455
              }
            }
          }
        ]
      }
    ],
    "solution": [
      {
        "id": "red-up",
        "type": "mirror",
        "x": 620,
        "y": 225,
        "a": 0.7853981633974483,
        "placed": true,
        "halfLength": 42
      },
      {
        "id": "blue-down",
        "type": "mirror",
        "x": 710,
        "y": 455,
        "a": -0.7853981633974483,
        "placed": true,
        "halfLength": 42
      }
    ],
    "targets": [
      {
        "x": 620,
        "y": 112,
        "i": 0,
        "r": 22,
        "minReflections": 1,
        "precision": {
          "coreRadius": 17.6,
          "purity": 0.86,
          "nominalWindow": 14,
          "centroidTolerance": 12,
          "minEnergy": 2,
          "minBandEnergy": 1.3
        }
      },
      {
        "x": 710,
        "y": 576,
        "i": 3,
        "r": 22,
        "minReflections": 1,
        "precision": {
          "coreRadius": 17.6,
          "purity": 0.86,
          "nominalWindow": 14,
          "centroidTolerance": 12,
          "minEnergy": 2,
          "minBandEnergy": 1.3
        }
      }
    ],
    "requiredTypes": [],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "shared-plate"
    ],
    "designChanges": [
      "curated-physical-puzzle",
      "one-weight-powers-two-independent-doors"
    ],
    "physicalBeats": [
      {
        "actionIndex": 1,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      1
    ],
    "actions": [
      {
        "kind": "control",
        "id": "shared-plate",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "red-up",
        "x": 620,
        "y": 225,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "blue-down",
        "x": 710,
        "y": 455,
        "a": -0.7853981633974483,
        "placed": true
      }
    ]
  },
  {
    "revision": "cinematic-216-1",
    "displayNumber": 224,
    "name": "The Staggered Skylights",
    "nameTh": "ช่องแสงสลับแนว",
    "source": {
      "x": 225,
      "y": 125,
      "a": 1.5707963267948966,
      "bandpass": 470,
      "power": 1
    },
    "solution": [
      {
        "id": "split-a",
        "type": "beamSplitter",
        "x": 225,
        "y": 270,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "id": "split-b",
        "type": "beamSplitter",
        "x": 225,
        "y": 455,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "id": "work-return",
        "type": "mirror",
        "x": 550,
        "y": 270,
        "a": -0.9014500824350261,
        "placed": true
      }
    ],
    "targets": [
      {
        "x": 615,
        "y": 545,
        "i": 3,
        "r": 18,
        "minReflections": 1,
        "precision": {
          "coreRadius": 13.68,
          "purity": 0.86,
          "nominalWindow": 14,
          "centroidTolerance": 12,
          "minEnergy": 7,
          "minBandEnergy": 1.3
        }
      },
      {
        "x": 225,
        "y": 560,
        "i": 3,
        "r": 17,
        "minReflections": 0,
        "precision": {
          "coreRadius": 12.92,
          "purity": 0.86,
          "nominalWindow": 14,
          "centroidTolerance": 12,
          "minEnergy": 3.5,
          "minBandEnergy": 1.3
        }
      },
      {
        "x": 515,
        "y": 455,
        "i": 3,
        "r": 17,
        "minReflections": 0,
        "precision": {
          "coreRadius": 12.92,
          "purity": 0.86,
          "nominalWindow": 14,
          "centroidTolerance": 12,
          "minEnergy": 3.5,
          "minBandEnergy": 1.3
        }
      }
    ],
    "walls": [
      {
        "id": "work-pier",
        "x": 544,
        "y": 350,
        "w": 16,
        "h": 160
      },
      {
        "id": "awning-upper-west",
        "x": 480,
        "y": 355,
        "w": 52,
        "h": 10
      },
      {
        "id": "awning-upper-east",
        "x": 582,
        "y": 355,
        "w": 138,
        "h": 10
      },
      {
        "id": "awning-lower-west",
        "x": 500,
        "y": 505,
        "w": 90,
        "h": 10
      },
      {
        "id": "awning-lower-east",
        "x": 653,
        "y": 505,
        "w": 67,
        "h": 10
      }
    ],
    "requiredTypes": [],
    "limit": 600,
    "actions": [
      {
        "kind": "optic",
        "id": "split-a",
        "x": 225,
        "y": 270,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "split-b",
        "x": 225,
        "y": 455,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "work-return",
        "x": 550,
        "y": 270,
        "a": -0.9014500824350261,
        "placed": true
      }
    ],
    "area": 4,
    "fixed": [],
    "controls": [],
    "requiredControlIds": [],
    "requiredFixedIds": [],
    "puzzleSourceNumber": 224,
    "training": false,
    "designChanges": [
      "authored-staggered-skylights",
      "angled-return-between-baffles"
    ],
    "physicalBeats": [
      {
        "actionIndex": 1,
        "kind": "receiver-lit",
        "receivers": 2,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      1
    ]
  },
  {
    "revision": "cinematic-216-1",
    "displayNumber": 225,
    "name": "Turn the Shared Tunnel",
    "nameTh": "อุโมงค์ร่วมของสองลำแสง",
    "source": {
      "x": 365,
      "y": 126,
      "a": 1.5707963267948966,
      "bandpass": 650,
      "power": 1
    },
    "extraSources": [
      {
        "x": 505,
        "y": 126,
        "a": 1.5707963267948966,
        "bandpass": 470,
        "power": 1
      }
    ],
    "solution": [
      {
        "id": "red-return",
        "type": "mirror",
        "x": 365,
        "y": 480,
        "a": 0.9756513519536307,
        "placed": true
      },
      {
        "id": "blue-return",
        "type": "mirror",
        "x": 505,
        "y": 480,
        "a": -0.7853981633974483,
        "placed": true
      }
    ],
    "targets": [
      {
        "x": 165,
        "y": 400,
        "i": 0,
        "r": 20,
        "minReflections": 1,
        "precision": {
          "coreRadius": 15,
          "minEnergy": 5,
          "minBandEnergy": 1.2,
          "centroidTolerance": 12
        }
      },
      {
        "x": 770,
        "y": 480,
        "i": 3,
        "r": 20,
        "minReflections": 1,
        "precision": {
          "coreRadius": 15,
          "minEnergy": 5,
          "minBandEnergy": 1.2,
          "centroidTolerance": 12
        }
      }
    ],
    "walls": [
      {
        "id": "upper-west-wall",
        "x": 90,
        "y": 278,
        "w": 245,
        "h": 18
      },
      {
        "id": "upper-east-wall",
        "x": 535,
        "y": 278,
        "w": 285,
        "h": 18
      },
      {
        "id": "divider",
        "x": 437,
        "y": 400,
        "w": 14,
        "h": 155
      }
    ],
    "requiredTypes": [],
    "limit": 600,
    "actions": [
      {
        "kind": "control",
        "id": "shared-tunnel",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "red-return",
        "x": 365,
        "y": 480,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "blue-return",
        "x": 505,
        "y": 480,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "red-return",
        "x": 365,
        "y": 480,
        "a": 0.9756513519536307,
        "placed": true
      }
    ],
    "area": 8,
    "fixed": [],
    "controls": [
      {
        "id": "shared-tunnel",
        "kind": "tunnel",
        "initial": 0,
        "answer": 1,
        "anchor": {
          "x": 435,
          "y": 292
        },
        "length": 184,
        "width": 200,
        "aperture": 174,
        "a": 0
      },
      {
        "id": "red-key",
        "kind": "latch",
        "initial": 0,
        "answer": 1,
        "sensor": {
          "x": 190,
          "y": 480,
          "i": 0,
          "r": 20,
          "minReflections": 1,
          "precision": {
            "coreRadius": 15,
            "minEnergy": 5,
            "minBandEnergy": 1.2,
            "centroidTolerance": 12
          }
        },
        "door": {
          "wall": {
            "id": "blue-door",
            "x": 640,
            "y": 453,
            "w": 16,
            "h": 54
          }
        }
      }
    ],
    "requiredControlIds": [
      "shared-tunnel",
      "red-key"
    ],
    "requiredFixedIds": [],
    "puzzleSourceNumber": 225,
    "training": false,
    "designChanges": [
      "authored-two-color-shared-tunnel",
      "stored-key-on-reflection-before-retargeting"
    ],
    "physicalBeats": [
      {
        "actionIndex": 1,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "red-key"
        ]
      },
      {
        "actionIndex": 2,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      1,
      2
    ]
  },
  {
    "revision": "cinematic-216-1",
    "displayNumber": 226,
    "puzzleSourceNumber": 226,
    "name": "Clean the Red Signal",
    "nameTh": "กรองสัญญาณแดง",
    "limit": 600,
    "training": false,
    "source": {
      "x": 255,
      "y": 121,
      "a": 1.5707963267948966,
      "power": 1
    },
    "walls": [
      {
        "id": "bank-edge",
        "x": 372,
        "y": 431,
        "w": 260,
        "h": 15
      },
      {
        "id": "low-ceiling",
        "x": 335,
        "y": 535,
        "w": 408,
        "h": 17
      },
      {
        "id": "gate-jamb",
        "x": 305,
        "y": 441,
        "w": 17,
        "h": 25
      }
    ],
    "fixed": [],
    "controls": [
      {
        "id": "color-wheel",
        "kind": "filter",
        "anchor": {
          "x": 635,
          "y": 194
        },
        "window": {
          "id": "wheel-window",
          "x": 627,
          "y": 170,
          "w": 16,
          "h": 48
        },
        "initial": 2,
        "answer": 1
      },
      {
        "id": "spectrum-lock",
        "kind": "dual",
        "initial": 0,
        "answer": 1,
        "sensors": [
          {
            "x": 680.443519758547,
            "y": 152,
            "i": 0,
            "r": 13,
            "minReflections": 1,
            "precision": {
              "coreRadius": 10,
              "purity": 0.52,
              "nominalWindow": 14,
              "centroidTolerance": 12,
              "minEnergy": 2,
              "minBandEnergy": 1.3
            }
          },
          {
            "x": 621.5092816541264,
            "y": 152,
            "i": 4,
            "r": 13,
            "minReflections": 1,
            "precision": {
              "coreRadius": 10,
              "purity": 0.52,
              "nominalWindow": 14,
              "centroidTolerance": 12,
              "minEnergy": 2,
              "minBandEnergy": 1.3
            }
          }
        ],
        "door": {
          "wall": {
            "id": "service-door",
            "x": 225,
            "y": 435,
            "w": 60,
            "h": 14
          },
          "center": {
            "x": 255,
            "y": 442
          }
        }
      }
    ],
    "solution": [
      {
        "id": "fork",
        "type": "beamSplitter",
        "x": 255,
        "y": 350,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "id": "glass",
        "type": "prism",
        "x": 445,
        "y": 350,
        "a": 0,
        "placed": true
      },
      {
        "id": "white-elbow",
        "type": "mirror",
        "x": 255,
        "y": 490,
        "a": -0.7853981633974483,
        "placed": true,
        "halfLength": 36
      },
      {
        "id": "white-drop",
        "type": "mirror",
        "x": 790,
        "y": 490,
        "a": -0.7853981633974483,
        "placed": true,
        "halfLength": 36
      }
    ],
    "targets": [
      {
        "x": 790,
        "y": 591,
        "i": 2,
        "r": 23,
        "minReflections": 2,
        "precision": {
          "coreRadius": 17.5,
          "minEnergy": 8,
          "minBandEnergy": 1.3
        },
        "mode": "broadband",
        "minBands": 4
      }
    ],
    "requiredTypes": [],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "color-wheel",
      "spectrum-lock"
    ],
    "designChanges": [
      "authored-live-purity-wheel",
      "green-stray-light-on-red-eye",
      "double-turn-white-service-route"
    ],
    "physicalBeats": [
      {
        "actionIndex": 2,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "spectrum-lock"
        ]
      }
    ],
    "cinematicTurningPoints": [
      2
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "fork",
        "x": 255,
        "y": 350,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "glass",
        "x": 445,
        "y": 350,
        "a": 0,
        "placed": true
      },
      {
        "kind": "control",
        "id": "color-wheel",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "white-elbow",
        "x": 255,
        "y": 490,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "white-drop",
        "x": 790,
        "y": 490,
        "a": -0.7853981633974483,
        "placed": true
      }
    ],
    "extraSources": [
      {
        "x": 555,
        "y": 269,
        "a": -0.750585484,
        "bandpass": 530,
        "power": 2
      }
    ]
  },
  {
    "revision": "cinematic-216-1",
    "displayNumber": 227,
    "puzzleSourceNumber": 227,
    "name": "Power Through Twin Windows",
    "nameTh": "สองช่องแสงหนึ่งสัญญาณ",
    "limit": 600,
    "training": false,
    "source": {
      "x": 245,
      "y": 118,
      "a": 1.5707963267948966,
      "bandpass": 650,
      "power": 0.55
    },
    "extraSources": [
      {
        "x": 675,
        "y": 118,
        "a": 1.5707963267948966,
        "bandpass": 650,
        "power": 0.55
      }
    ],
    "walls": [
      {
        "id": "upper-divider",
        "x": 320,
        "y": 102,
        "w": 280,
        "h": 142
      },
      {
        "id": "lower-divider",
        "x": 320,
        "y": 297,
        "w": 280,
        "h": 135
      }
    ],
    "fixed": [],
    "solution": [
      {
        "id": "left-return",
        "type": "mirror",
        "x": 245,
        "y": 522,
        "a": -0.7853981633974483,
        "placed": true,
        "halfLength": 40
      },
      {
        "id": "right-return",
        "type": "mirror",
        "x": 675,
        "y": 522,
        "a": 0.7853981633974483,
        "placed": true,
        "halfLength": 40
      }
    ],
    "targets": [
      {
        "x": 460,
        "y": 522,
        "i": 0,
        "r": 22,
        "minReflections": 1,
        "precision": {
          "coreRadius": 16,
          "minEnergy": 16,
          "minBandEnergy": 1.3,
          "purity": 0.86,
          "centroidTolerance": 12
        }
      }
    ],
    "controls": [
      {
        "id": "three-stop-screen",
        "kind": "rail",
        "initial": 2,
        "answer": 1,
        "stops": [
          {
            "x": 410,
            "y": 275
          },
          {
            "x": 460,
            "y": 275
          },
          {
            "x": 555,
            "y": 275
          }
        ],
        "size": {
          "w": 660,
          "h": 22
        },
        "holes": [
          {
            "x": -320,
            "y": -11,
            "w": 20,
            "h": 22
          },
          {
            "x": -225,
            "y": -11,
            "w": 20,
            "h": 22
          },
          {
            "x": 205,
            "y": -11,
            "w": 20,
            "h": 22
          }
        ]
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "left-return",
        "x": 245,
        "y": 522,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "control",
        "id": "three-stop-screen",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "right-return",
        "x": 675,
        "y": 522,
        "a": 0.7853981633974483,
        "placed": true
      }
    ],
    "requiredTypes": [],
    "requiredControlIds": [
      "three-stop-screen"
    ],
    "requiredFixedIds": [],
    "designChanges": [
      "authored-shared-two-window-screen",
      "combine-two-underpowered-red-beams"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0
    ]
  },
  {
    "name": "The Two Gate Relay",
    "source": {
      "x": 110,
      "y": 165,
      "a": 0,
      "bandpass": 470,
      "power": 1
    },
    "extraSources": [
      {
        "x": 220,
        "y": 293,
        "a": -1.5707963267948966,
        "bandpass": 650,
        "power": 1
      },
      {
        "x": 110,
        "y": 335,
        "a": 0,
        "bandpass": 530,
        "power": 1
      },
      {
        "x": 430,
        "y": 520,
        "a": 0,
        "bandpass": 410,
        "power": 1
      },
      {
        "x": 110,
        "y": 460,
        "a": 0,
        "power": 1
      }
    ],
    "walls": [
      {
        "id": "first-upper",
        "x": 360,
        "y": 80,
        "w": 18,
        "h": 220
      },
      {
        "id": "first-lower",
        "x": 360,
        "y": 485,
        "w": 18,
        "h": 135
      },
      {
        "id": "second-upper",
        "x": 615,
        "y": 80,
        "w": 18,
        "h": 340
      },
      {
        "id": "second-lower",
        "x": 615,
        "y": 500,
        "w": 18,
        "h": 120
      }
    ],
    "controls": [
      {
        "id": "first-gate",
        "kind": "dual",
        "initial": 0,
        "answer": 1,
        "sensors": [
          {
            "id": "blue-eye",
            "x": 270,
            "y": 165,
            "i": 3,
            "r": 16,
            "precision": {
              "purity": 0.86,
              "minEnergy": 2,
              "minBandEnergy": 1
            }
          },
          {
            "id": "red-eye",
            "x": 304,
            "y": 225,
            "i": 0,
            "r": 16,
            "precision": {
              "purity": 0.86,
              "minEnergy": 2,
              "minBandEnergy": 1
            }
          }
        ],
        "door": {
          "wall": {
            "id": "first-door",
            "x": 360,
            "y": 300,
            "w": 18,
            "h": 185
          },
          "center": {
            "x": 369,
            "y": 392.5
          }
        },
        "label": "GATE 1"
      },
      {
        "id": "second-gate",
        "kind": "dual",
        "initial": 0,
        "answer": 1,
        "sensors": [
          {
            "id": "violet-eye",
            "x": 552,
            "y": 520,
            "i": 4,
            "r": 16,
            "precision": {
              "purity": 0.86,
              "minEnergy": 2,
              "minBandEnergy": 1
            }
          },
          {
            "id": "green-eye",
            "x": 480,
            "y": 417,
            "i": 2,
            "r": 16,
            "precision": {
              "purity": 0.86,
              "minEnergy": 2,
              "minBandEnergy": 1
            }
          }
        ],
        "door": {
          "wall": {
            "id": "second-door",
            "x": 615,
            "y": 420,
            "w": 18,
            "h": 80
          },
          "center": {
            "x": 624,
            "y": 460
          }
        },
        "label": "GATE 2"
      }
    ],
    "solution": [
      {
        "id": "red-key-turn",
        "type": "mirror",
        "x": 220,
        "y": 225,
        "a": 0.7853981633974483,
        "placed": true,
        "halfLength": 34
      },
      {
        "id": "green-key-turn",
        "type": "mirror",
        "x": 480,
        "y": 335,
        "a": -0.7853981633974483,
        "placed": true,
        "halfLength": 34
      },
      {
        "id": "white-output-turn",
        "type": "mirror",
        "x": 760,
        "y": 460,
        "a": 0.7853981633974483,
        "placed": true,
        "halfLength": 34
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "white-receiver",
        "x": 760,
        "y": 365,
        "i": 2,
        "mode": "broadband",
        "minBands": 4,
        "r": 20,
        "minReflections": 1,
        "precision": {
          "coreRadius": 16,
          "minEnergy": 2,
          "minBandEnergy": 1
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "red-key-turn",
        "x": 220,
        "y": 225,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "green-key-turn",
        "x": 480,
        "y": 335,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "white-output-turn",
        "x": 760,
        "y": 460,
        "a": 0.7853981633974483,
        "placed": true
      }
    ],
    "revision": "cinematic-216-1",
    "displayNumber": 228,
    "puzzleSourceNumber": 228,
    "nameTh": "ส่งต่อประตูแสงสองชั้น",
    "limit": 600,
    "training": false,
    "fixed": [],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "first-gate",
      "second-gate"
    ],
    "designChanges": [
      "authored-two-live-gates-in-series",
      "gate-one-transmits-key-for-gate-two",
      "independent-white-service-beam"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "first-gate"
        ]
      },
      {
        "actionIndex": 1,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "second-gate"
        ]
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ]
  }
,
  {
    "revision": "cinematic-216-1",
    "displayNumber": 229,
    "puzzleSourceNumber": 229,
    "name": "The Shutter Swap",
    "nameTh": "สลับม่านส่งแสง",
    "limit": 600,
    "training": false,
    "source": {
      "x": 100,
      "y": 280,
      "a": 0,
      "bandpass": 530
    },
    "walls": [
      {
        "id": "divider-top",
        "x": 620,
        "y": 80,
        "w": 18,
        "h": 155
      },
      {
        "id": "divider-bottom",
        "x": 620,
        "y": 325,
        "w": 18,
        "h": 285
      },
      {
        "id": "key-baffle",
        "x": 255,
        "y": 185,
        "w": 60,
        "h": 14
      },
      {
        "id": "output-baffle",
        "x": 665,
        "y": 360,
        "w": 65,
        "h": 14
      },
      {
        "id": "output-rim",
        "x": 795,
        "y": 360,
        "w": 55,
        "h": 14
      }
    ],
    "fixed": [],
    "controls": [
      {
        "id": "swap-shade",
        "kind": "rail",
        "stops": [
          {
            "x": 340,
            "y": 215
          },
          {
            "x": 505,
            "y": 280
          }
        ],
        "size": {
          "w": 48,
          "h": 38
        },
        "initial": 0,
        "answer": 0,
        "label": "SHUTTER"
      },
      {
        "id": "green-store",
        "kind": "latch",
        "initial": 0,
        "answer": 1,
        "sensor": {
          "id": "green-key",
          "x": 340,
          "y": 142,
          "i": 2,
          "r": 18,
          "minSplits": 1,
          "precision": {
            "purity": 0.86,
            "minEnergy": 2,
            "minBandEnergy": 1
          }
        },
        "door": {
          "wall": {
            "id": "output-door",
            "x": 620,
            "y": 235,
            "w": 18,
            "h": 90
          },
          "center": {
            "x": 629,
            "y": 280
          }
        },
        "label": "MEMORY GATE"
      }
    ],
    "solution": [
      {
        "id": "split-key",
        "type": "beamSplitter",
        "x": 340,
        "y": 280,
        "a": 0.7853981633974483,
        "placed": true,
        "halfLength": 34
      },
      {
        "id": "turn-output",
        "type": "mirror",
        "x": 760,
        "y": 280,
        "a": -0.7853981633974483,
        "placed": true,
        "halfLength": 34
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "green-output",
        "x": 760,
        "y": 465,
        "i": 2,
        "r": 20,
        "minSplits": 1,
        "minReflections": 1,
        "precision": {
          "coreRadius": 16,
          "purity": 0.88,
          "minEnergy": 2,
          "minBandEnergy": 1
        }
      }
    ],
    "actions": [
      {
        "kind": "control",
        "id": "swap-shade",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "split-key",
        "x": 340,
        "y": 280,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "control",
        "id": "swap-shade",
        "value": 0
      },
      {
        "kind": "optic",
        "id": "turn-output",
        "x": 760,
        "y": 280,
        "a": -0.7853981633974483,
        "placed": true
      }
    ],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "swap-shade",
      "green-store"
    ],
    "designChanges": [
      "one-split-beam-charges-and-feeds",
      "diagonal-shutter-switches-key-and-output",
      "latch-retains-key-after-light-is-redirected"
    ],
    "physicalBeats": [
      {
        "actionIndex": 1,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "green-store"
        ]
      },
      {
        "actionIndex": 2,
        "kind": "route-extended",
        "receivers": 0,
        "controls": [
          "swap-shade"
        ]
      }
    ],
    "cinematicTurningPoints": [
      1,
      2
    ]
  }
,
  {
    "revision": "cinematic-216-1",
    "displayNumber": 230,
    "puzzleSourceNumber": 230,
    "name": "Where the Branches Meet",
    "nameTh": "ปลายทางที่แสงกลับมาพบกัน",
    "limit": 600,
    "training": false,
    "source": {
      "x": 95,
      "y": 260,
      "a": 0,
      "bandpass": 530
    },
    "walls": [
      {
        "id": "separating-beam",
        "x": 360,
        "y": 182,
        "w": 280,
        "h": 27
      },
      {
        "id": "vertical-spine",
        "x": 543,
        "y": 240,
        "w": 21,
        "h": 146
      },
      {
        "id": "receiver-flank",
        "x": 712,
        "y": 350,
        "w": 75,
        "h": 17
      },
      {
        "id": "low-guard",
        "x": 465,
        "y": 480,
        "w": 255,
        "h": 20
      },
      {
        "id": "north-slot",
        "x": 590,
        "y": 87,
        "w": 17,
        "h": 33
      },
      {
        "id": "south-slot",
        "x": 590,
        "y": 161,
        "w": 17,
        "h": 22
      }
    ],
    "fixed": [],
    "controls": [],
    "solution": [
      {
        "id": "fork",
        "type": "beamSplitter",
        "x": 300,
        "y": 260,
        "a": 0.7853981633974483,
        "placed": true,
        "halfLength": 33
      },
      {
        "id": "upper-elbow",
        "type": "mirror",
        "x": 300,
        "y": 140,
        "a": 0.7853981633974483,
        "placed": true,
        "halfLength": 33
      },
      {
        "id": "roof-drop",
        "type": "mirror",
        "x": 690,
        "y": 140,
        "a": -0.7853981633974483,
        "placed": true,
        "halfLength": 33
      },
      {
        "id": "lower-drop",
        "type": "mirror",
        "x": 480,
        "y": 260,
        "a": -0.7853981633974483,
        "placed": true,
        "halfLength": 33
      },
      {
        "id": "lower-elbow",
        "type": "mirror",
        "x": 480,
        "y": 425,
        "a": -0.7853981633974483,
        "placed": true,
        "halfLength": 33
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "shared-green-core",
        "x": 690,
        "y": 425,
        "i": 2,
        "r": 22,
        "minSplits": 1,
        "minReflections": 1,
        "precision": {
          "coreRadius": 16,
          "purity": 0.9,
          "minEnergy": 14,
          "minBandEnergy": 1
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "fork",
        "x": 300,
        "y": 260,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "upper-elbow",
        "x": 300,
        "y": 140,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "roof-drop",
        "x": 690,
        "y": 140,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "lower-drop",
        "x": 480,
        "y": 260,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "lower-elbow",
        "x": 480,
        "y": 425,
        "a": -0.7853981633974483,
        "placed": true
      }
    ],
    "requiredFixedIds": [],
    "requiredControlIds": [],
    "designChanges": [
      "single-emitter-with-two-return-routes",
      "each-branch-alone-below-receiver-threshold"
    ],
    "physicalBeats": [
      {
        "actionIndex": 2,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      2
    ]
  }
,
  {
    "revision": "cinematic-216-1",
    "displayNumber": 231,
    "puzzleSourceNumber": 231,
    "name": "The Three-Way Lamp",
    "nameTh": "โคมไฟสามทิศ",
    "limit": 600,
    "training": false,
    "source": {
      "x": 275,
      "y": 315,
      "a": 0,
      "bandpass": 530
    },
    "walls": [
      {
        "id": "north-first-jamb",
        "x": 570,
        "y": 85,
        "w": 17,
        "h": 180
      },
      {
        "id": "south-first-jamb",
        "x": 570,
        "y": 365,
        "w": 17,
        "h": 240
      },
      {
        "id": "north-second-jamb",
        "x": 657,
        "y": 102,
        "w": 17,
        "h": 163
      },
      {
        "id": "south-second-jamb",
        "x": 657,
        "y": 365,
        "w": 17,
        "h": 220
      },
      {
        "id": "inside-upper-baffle",
        "x": 345,
        "y": 211,
        "w": 170,
        "h": 15
      },
      {
        "id": "inside-lower-baffle",
        "x": 345,
        "y": 388,
        "w": 170,
        "h": 15
      }
    ],
    "fixed": [],
    "controls": [
      {
        "id": "turntable",
        "kind": "source",
        "initial": 0,
        "answer": 0,
        "sourceIndex": 0,
        "angles": [
          0,
          -1.5707963267948966,
          1.5707963267948966
        ],
        "anchor": {
          "x": 195,
          "y": 315
        },
        "label": "LAMP"
      },
      {
        "id": "north-key",
        "kind": "latch",
        "initial": 0,
        "answer": 1,
        "doorLabel": "LOCK A",
        "sensor": {
          "id": "north-key-sensor",
          "x": 490,
          "y": 140,
          "i": 2,
          "r": 17,
          "minReflections": 1,
          "precision": {
            "purity": 0.9,
            "minEnergy": 2,
            "minBandEnergy": 1
          },
          "label": "KEY A"
        },
        "door": {
          "wall": {
            "id": "north-key-door",
            "x": 570,
            "y": 265,
            "w": 17,
            "h": 100
          },
          "center": {
            "x": 578.5,
            "y": 315
          }
        }
      },
      {
        "id": "south-key",
        "kind": "latch",
        "initial": 0,
        "answer": 1,
        "doorLabel": "LOCK B",
        "sensor": {
          "id": "south-key-sensor",
          "x": 490,
          "y": 485,
          "i": 2,
          "r": 17,
          "minReflections": 1,
          "precision": {
            "purity": 0.9,
            "minEnergy": 2,
            "minBandEnergy": 1
          },
          "label": "KEY B"
        },
        "door": {
          "wall": {
            "id": "south-key-door",
            "x": 657,
            "y": 265,
            "w": 17,
            "h": 100
          },
          "center": {
            "x": 665.5,
            "y": 315
          }
        }
      }
    ],
    "solution": [
      {
        "id": "north-mirror",
        "type": "mirror",
        "x": 275,
        "y": 140,
        "a": 0.7853981633974483,
        "placed": true,
        "halfLength": 34
      },
      {
        "id": "south-mirror",
        "type": "mirror",
        "x": 275,
        "y": 485,
        "a": -0.7853981633974483,
        "placed": true,
        "halfLength": 34
      },
      {
        "id": "exit-mirror",
        "type": "mirror",
        "x": 770,
        "y": 315,
        "a": -0.7853981633974483,
        "placed": true,
        "halfLength": 34
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "service-eye",
        "x": 770,
        "y": 481,
        "i": 2,
        "r": 20,
        "minReflections": 1,
        "precision": {
          "coreRadius": 16,
          "purity": 0.9,
          "minEnergy": 2,
          "minBandEnergy": 1
        }
      }
    ],
    "actions": [
      {
        "kind": "control",
        "id": "turntable",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "north-mirror",
        "x": 275,
        "y": 140,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "control",
        "id": "turntable",
        "value": 2
      },
      {
        "kind": "optic",
        "id": "south-mirror",
        "x": 275,
        "y": 485,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "control",
        "id": "turntable",
        "value": 0
      },
      {
        "kind": "optic",
        "id": "exit-mirror",
        "x": 770,
        "y": 315,
        "a": -0.7853981633974483,
        "placed": true
      }
    ],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "turntable",
      "north-key",
      "south-key"
    ],
    "designChanges": [
      "single-emitter-three-distinct-duties",
      "two-stored-keys-keep-two-serial-doors-open"
    ],
    "physicalBeats": [
      {
        "actionIndex": 1,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "north-key"
        ]
      },
      {
        "actionIndex": 3,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "south-key"
        ]
      }
    ],
    "cinematicTurningPoints": [
      1,
      3
    ]
  }
,
  {
    "revision": "cinematic-216-1",
    "displayNumber": 232,
    "puzzleSourceNumber": 232,
    "name": "The Three Color Forks",
    "nameTh": "สามทางแยกสามสี",
    "limit": 600,
    "training": false,
    "source": {
      "x": 100,
      "y": 330,
      "a": 0,
      "power": 1
    },
    "walls": [
      {
        "id": "west-upper-ledge",
        "x": 205,
        "y": 220,
        "w": 80,
        "h": 17
      },
      {
        "id": "central-upper-ledge",
        "x": 335,
        "y": 220,
        "w": 350,
        "h": 17
      },
      {
        "id": "east-upper-ledge",
        "x": 735,
        "y": 220,
        "w": 94,
        "h": 17
      },
      {
        "id": "west-lower-ledge",
        "x": 215,
        "y": 424,
        "w": 270,
        "h": 17
      },
      {
        "id": "east-lower-ledge",
        "x": 535,
        "y": 424,
        "w": 245,
        "h": 17
      },
      {
        "id": "unwanted-colors-stop",
        "x": 831,
        "y": 287,
        "w": 17,
        "h": 88
      }
    ],
    "fixed": [],
    "controls": [],
    "solution": [
      {
        "id": "red-pickoff",
        "type": "redDichroic",
        "x": 310,
        "y": 330,
        "a": 0.7853981633974483,
        "placed": true,
        "halfLength": 34
      },
      {
        "id": "green-pickoff",
        "type": "greenDichroic",
        "x": 510,
        "y": 330,
        "a": -0.7853981633974483,
        "placed": true,
        "halfLength": 34
      },
      {
        "id": "blue-pickoff",
        "type": "blueDichroic",
        "x": 710,
        "y": 330,
        "a": 0.7853981633974483,
        "placed": true,
        "halfLength": 34
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "red-upper",
        "x": 310,
        "y": 147,
        "i": 0,
        "r": 19,
        "minFilters": 1,
        "precision": {
          "coreRadius": 15,
          "purity": 0.9,
          "minEnergy": 3,
          "minBandEnergy": 1
        }
      },
      {
        "id": "green-lower",
        "x": 510,
        "y": 503,
        "i": 2,
        "r": 19,
        "minFilters": 1,
        "precision": {
          "coreRadius": 15,
          "purity": 0.9,
          "minEnergy": 3,
          "minBandEnergy": 1
        }
      },
      {
        "id": "blue-upper",
        "x": 710,
        "y": 155,
        "i": 3,
        "r": 19,
        "minFilters": 1,
        "precision": {
          "coreRadius": 15,
          "purity": 0.9,
          "minEnergy": 3,
          "minBandEnergy": 1
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "red-pickoff",
        "x": 310,
        "y": 330,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "green-pickoff",
        "x": 510,
        "y": 330,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "blue-pickoff",
        "x": 710,
        "y": 330,
        "a": 0.7853981633974483,
        "placed": true
      }
    ],
    "requiredFixedIds": [],
    "requiredControlIds": [],
    "designChanges": [
      "one-white-trunk-with-three-selective-reflections",
      "unselected-wavelengths-end-at-a-beam-stop"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": []
      },
      {
        "actionIndex": 1,
        "kind": "receiver-lit",
        "receivers": 2,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ]
  }
,
  {
    "revision": "cinematic-216-1",
    "displayNumber": 233,
    "puzzleSourceNumber": 233,
    "name": "The Tunnel Changes Jobs",
    "nameTh": "อุโมงค์สลับหน้าที่",
    "limit": 600,
    "training": false,
    "source": {
      "x": 100,
      "y": 340,
      "a": 0,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 438,
        "y": 105,
        "a": 1.5707963267948966,
        "bandpass": 470
      }
    ],
    "walls": [
      {
        "id": "west-blue-baffle",
        "x": 269,
        "y": 216,
        "w": 116,
        "h": 17
      },
      {
        "id": "east-blue-baffle",
        "x": 495,
        "y": 216,
        "w": 100,
        "h": 17
      },
      {
        "id": "upper-exit-jamb",
        "x": 598,
        "y": 391,
        "w": 17,
        "h": 77
      },
      {
        "id": "lower-exit-jamb",
        "x": 598,
        "y": 565,
        "w": 17,
        "h": 54
      },
      {
        "id": "red-stop",
        "x": 752,
        "y": 302,
        "w": 17,
        "h": 75
      }
    ],
    "fixed": [],
    "controls": [
      {
        "id": "exchange-tunnel",
        "kind": "tunnel",
        "anchor": {
          "x": 438,
          "y": 340
        },
        "initial": 0,
        "answer": 0,
        "length": 144,
        "width": 96,
        "aperture": 34,
        "a": 1.5707963267948966
      },
      {
        "id": "red-key",
        "kind": "latch",
        "initial": 0,
        "answer": 1,
        "doorLabel": "EXIT",
        "sensor": {
          "id": "red-tunnel-key",
          "label": "RED KEY",
          "x": 665,
          "y": 186,
          "i": 0,
          "r": 19,
          "minReflections": 1,
          "precision": {
            "purity": 0.9,
            "minEnergy": 2,
            "minBandEnergy": 1
          }
        },
        "door": {
          "wall": {
            "id": "blue-exit-door",
            "x": 598,
            "y": 468,
            "w": 17,
            "h": 97
          },
          "center": {
            "x": 606.5,
            "y": 516.5
          }
        }
      }
    ],
    "solution": [
      {
        "id": "red-key-turn",
        "type": "mirror",
        "x": 665,
        "y": 340,
        "a": 0.7853981633974483,
        "placed": true,
        "halfLength": 34
      },
      {
        "id": "blue-exit-turn",
        "type": "mirror",
        "x": 438,
        "y": 515,
        "a": -0.7853981633974483,
        "placed": true,
        "halfLength": 34
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "blue-exit-receiver",
        "x": 774,
        "y": 515,
        "i": 3,
        "r": 21,
        "minReflections": 1,
        "precision": {
          "coreRadius": 16,
          "purity": 0.9,
          "minEnergy": 2,
          "minBandEnergy": 1
        }
      }
    ],
    "actions": [
      {
        "kind": "control",
        "id": "exchange-tunnel",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "red-key-turn",
        "x": 665,
        "y": 340,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "control",
        "id": "exchange-tunnel",
        "value": 0
      },
      {
        "kind": "optic",
        "id": "blue-exit-turn",
        "x": 438,
        "y": 515,
        "a": -0.7853981633974483,
        "placed": true
      }
    ],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "exchange-tunnel",
      "red-key"
    ],
    "designChanges": [
      "one-tunnel-two-perpendicular-jobs",
      "separate-red-latch-and-blue-output"
    ],
    "physicalBeats": [
      {
        "actionIndex": 1,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "red-key"
        ]
      },
      {
        "actionIndex": 2,
        "kind": "route-extended",
        "receivers": 0,
        "controls": [
          "exchange-tunnel"
        ]
      }
    ],
    "cinematicTurningPoints": [
      1,
      2
    ]
  }
,
  {
    "revision": "cinematic-216-1",
    "displayNumber": 234,
    "puzzleSourceNumber": 234,
    "name": "Focus Twice",
    "nameTh": "รวมแสงสองครั้ง",
    "limit": 600,
    "training": false,
    "source": {
      "x": 103,
      "y": 275,
      "a": 0,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 103,
        "y": 325,
        "a": 0,
        "bandpass": 650
      }
    ],
    "walls": [
      {
        "id": "upper-screen-frame",
        "x": 351,
        "y": 84,
        "w": 13,
        "h": 123
      },
      {
        "id": "lower-screen-frame",
        "x": 351,
        "y": 421,
        "w": 13,
        "h": 170
      },
      {
        "id": "exit-upper-baffle",
        "x": 658,
        "y": 160,
        "w": 16,
        "h": 90
      },
      {
        "id": "exit-lower-baffle",
        "x": 658,
        "y": 350,
        "w": 16,
        "h": 147
      }
    ],
    "fixed": [],
    "controls": [
      {
        "id": "focus-window",
        "kind": "rail",
        "initial": 0,
        "answer": 1,
        "stops": [
          {
            "x": 365,
            "y": 347
          },
          {
            "x": 365,
            "y": 300
          }
        ],
        "size": {
          "w": 28,
          "h": 170
        },
        "holes": [
          {
            "x": -14,
            "y": -8,
            "w": 28,
            "h": 16
          }
        ],
        "label": "WINDOW"
      }
    ],
    "solution": [
      {
        "id": "first-focus",
        "type": "convexLens",
        "x": 240,
        "y": 300,
        "a": 0,
        "placed": true
      },
      {
        "id": "second-focus",
        "type": "convexLens",
        "x": 535,
        "y": 300,
        "a": 0,
        "placed": true
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "far-focus",
        "x": 780,
        "y": 300,
        "i": 0,
        "minReflections": 0,
        "r": 18,
        "precision": {
          "coreRadius": 9,
          "purity": 0.88,
          "minEnergy": 25,
          "minBandEnergy": 20
        }
      }
    ],
    "actions": [
      {
        "kind": "control",
        "id": "focus-window",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "first-focus",
        "x": 240,
        "y": 300,
        "a": 0,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "second-focus",
        "x": 535,
        "y": 300,
        "a": 0,
        "placed": true
      }
    ],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "focus-window"
    ],
    "designChanges": [
      "first-focus-through-a-single-adjustable-aperture",
      "reconverge-the-diverging-bundle-at-a-distant-receiver"
    ],
    "physicalBeats": [
      {
        "actionIndex": 1,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      1
    ]
  }
,
  {
    "revision": "cinematic-216-1",
    "displayNumber": 235,
    "puzzleSourceNumber": 235,
    "name": "Red From Both Sides",
    "nameTh": "แดงจากสองทิศ",
    "limit": 600,
    "training": false,
    "source": {
      "x": 108,
      "y": 294,
      "a": 0
    },
    "extraSources": [
      {
        "x": 760,
        "y": 294,
        "a": 3.141592653589793
      },
      {
        "x": 102,
        "y": 384,
        "a": 0
      }
    ],
    "walls": [
      {
        "id": "upper-west-shelf",
        "x": 125,
        "y": 207,
        "w": 232,
        "h": 16
      },
      {
        "id": "upper-east-shelf",
        "x": 500,
        "y": 207,
        "w": 305,
        "h": 16
      },
      {
        "id": "lower-west-shelf",
        "x": 105,
        "y": 423,
        "w": 237,
        "h": 16
      },
      {
        "id": "lower-east-shelf",
        "x": 500,
        "y": 423,
        "w": 309,
        "h": 16
      },
      {
        "id": "west-color-dump",
        "x": 82,
        "y": 257,
        "w": 14,
        "h": 76
      },
      {
        "id": "east-color-dump",
        "x": 783,
        "y": 257,
        "w": 14,
        "h": 76
      }
    ],
    "fixed": [],
    "controls": [
      {
        "id": "white-shutter",
        "kind": "rail",
        "initial": 0,
        "answer": 1,
        "stops": [
          {
            "x": 280,
            "y": 384
          },
          {
            "x": 280,
            "y": 346
          }
        ],
        "size": {
          "w": 24,
          "h": 52
        },
        "label": "SHUTTER"
      },
      {
        "id": "red-eyes",
        "kind": "dual",
        "initial": 0,
        "answer": 1,
        "sensors": [
          {
            "id": "red-eye-a",
            "x": 187,
            "y": 133,
            "i": 0,
            "r": 17,
            "minReflections": 2,
            "minFilters": 1,
            "precision": {
              "coreRadius": 13,
              "purity": 0.9,
              "minEnergy": 2,
              "minBandEnergy": 1
            }
          },
          {
            "id": "red-eye-b",
            "x": 668,
            "y": 467,
            "i": 0,
            "r": 17,
            "minReflections": 2,
            "minFilters": 1,
            "precision": {
              "coreRadius": 13,
              "purity": 0.9,
              "minEnergy": 2,
              "minBandEnergy": 1
            }
          }
        ],
        "door": {
          "wall": {
            "id": "white-door",
            "x": 600,
            "y": 347,
            "w": 18,
            "h": 76
          },
          "center": {
            "x": 609,
            "y": 384
          }
        }
      }
    ],
    "solution": [
      {
        "id": "red-junction",
        "type": "redDichroic",
        "x": 425,
        "y": 294,
        "a": 0.7853981633974483,
        "placed": true,
        "halfLength": 34
      },
      {
        "id": "top-turn",
        "type": "mirror",
        "x": 425,
        "y": 133,
        "a": -0.7853981633974483,
        "placed": true,
        "halfLength": 34
      },
      {
        "id": "bottom-turn",
        "type": "mirror",
        "x": 425,
        "y": 467,
        "a": -0.7853981633974483,
        "placed": true,
        "halfLength": 34
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "far-white",
        "mode": "broadband",
        "minBands": 4,
        "i": 2,
        "x": 756,
        "y": 384,
        "r": 20,
        "minReflections": 0,
        "precision": {
          "coreRadius": 15,
          "minEnergy": 3,
          "minBandEnergy": 1
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "red-junction",
        "x": 425,
        "y": 294,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "top-turn",
        "x": 425,
        "y": 133,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "bottom-turn",
        "x": 425,
        "y": 467,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "control",
        "id": "white-shutter",
        "value": 1
      }
    ],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "white-shutter",
      "red-eyes"
    ],
    "designChanges": [
      "opposite-white-incidence-shares-one-selective-junction",
      "both-red-eyes-stay-lit-while-independent-white-shutter-reopens"
    ],
    "physicalBeats": [
      {
        "actionIndex": 2,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "red-eyes"
        ]
      }
    ],
    "cinematicTurningPoints": [
      2
    ]
  }
,
  {
    "revision": "cinematic-216-1",
    "displayNumber": 236,
    "puzzleSourceNumber": 236,
    "name": "Cross Your Own Beam",
    "nameTh": "ไขว้แสงกับเส้นเดิม",
    "limit": 600,
    "training": false,
    "source": {
      "x": 110,
      "y": 282,
      "a": 0,
      "bandpass": 530
    },
    "walls": [
      {
        "id": "upper-shelf",
        "x": 332,
        "y": 191,
        "w": 126,
        "h": 19
      },
      {
        "id": "upper-left-post",
        "x": 172,
        "y": 104,
        "w": 18,
        "h": 87
      },
      {
        "id": "upper-right-post",
        "x": 679,
        "y": 107,
        "w": 18,
        "h": 135
      },
      {
        "id": "floor-west",
        "x": 89,
        "y": 371,
        "w": 160,
        "h": 19
      },
      {
        "id": "floor-east",
        "x": 295,
        "y": 371,
        "w": 530,
        "h": 19
      }
    ],
    "fixed": [],
    "controls": [],
    "solution": [
      {
        "id": "split",
        "type": "beamSplitter",
        "x": 520,
        "y": 282,
        "a": 0.7853981633974483,
        "placed": true,
        "halfLength": 34
      },
      {
        "id": "upper-return",
        "type": "mirror",
        "x": 520,
        "y": 137,
        "a": -0.7853981633974483,
        "placed": true,
        "halfLength": 34
      },
      {
        "id": "cross-back",
        "type": "mirror",
        "x": 272,
        "y": 137,
        "a": 0.7853981633974483,
        "placed": true,
        "halfLength": 34
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "straight-receiver",
        "x": 773,
        "y": 282,
        "i": 2,
        "r": 18,
        "minReflections": 0,
        "precision": {
          "coreRadius": 14,
          "purity": 0.9,
          "minEnergy": 3,
          "minBandEnergy": 1
        }
      },
      {
        "id": "crossed-receiver",
        "x": 272,
        "y": 512,
        "i": 2,
        "r": 18,
        "minReflections": 3,
        "precision": {
          "coreRadius": 14,
          "purity": 0.9,
          "minEnergy": 3,
          "minBandEnergy": 1
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "split",
        "x": 520,
        "y": 282,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "upper-return",
        "x": 520,
        "y": 137,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "cross-back",
        "x": 272,
        "y": 137,
        "a": 0.7853981633974483,
        "placed": true
      }
    ],
    "requiredFixedIds": [],
    "requiredControlIds": [],
    "designChanges": [
      "split-keeps-the-straight-receiver-lit",
      "upper-return-crosses-its-own-incoming-beam"
    ],
    "physicalBeats": [
      {
        "actionIndex": 1,
        "kind": "route-extended",
        "receivers": 1,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      1
    ]
  }
,
  {
    "name": "Focus Both for the Green Eye",
    "source": {
      "x": 103,
      "y": 240,
      "a": 0,
      "bandpass": 530,
      "power": 0.8
    },
    "extraSources": [
      {
        "x": 103,
        "y": 290,
        "a": 0,
        "bandpass": 530,
        "power": 0.8
      },
      {
        "x": 100,
        "y": 409,
        "a": 0,
        "bandpass": 650,
        "power": 1
      },
      {
        "x": 95,
        "y": 350,
        "a": 0,
        "bandpass": 590,
        "power": 1
      }
    ],
    "walls": [
      {
        "id": "door-upper",
        "x": 530,
        "y": 80,
        "w": 18,
        "h": 230
      },
      {
        "id": "door-lower",
        "x": 530,
        "y": 390,
        "w": 18,
        "h": 230
      }
    ],
    "controls": [
      {
        "id": "green-shutter",
        "kind": "rail",
        "initial": 0,
        "answer": 1,
        "stops": [
          {
            "x": 190,
            "y": 290
          },
          {
            "x": 190,
            "y": 330
          }
        ],
        "size": {
          "w": 24,
          "h": 16
        },
        "label": "SHUTTER"
      },
      {
        "id": "focus-gate",
        "kind": "dual",
        "initial": 0,
        "answer": 1,
        "label": "DUAL GATE",
        "sensors": [
          {
            "id": "green-eye",
            "x": 425,
            "y": 265,
            "i": 2,
            "r": 18,
            "precision": {
              "coreRadius": 10,
              "purity": 0.9,
              "minEnergy": 22,
              "minBandEnergy": 18
            },
            "label": "GREEN EYE"
          },
          {
            "id": "red-eye",
            "x": 220,
            "y": 515,
            "i": 0,
            "r": 18,
            "minReflections": 1,
            "precision": {
              "purity": 0.9,
              "minEnergy": 4,
              "minBandEnergy": 2
            },
            "label": "RED EYE"
          }
        ],
        "door": {
          "wall": {
            "id": "key-door",
            "x": 530,
            "y": 310,
            "w": 18,
            "h": 80
          },
          "center": {
            "x": 539,
            "y": 350
          }
        }
      }
    ],
    "solution": [
      {
        "id": "green-focus",
        "type": "convexLens",
        "x": 300,
        "y": 265,
        "a": 0,
        "placed": true
      },
      {
        "id": "red-key-turn",
        "type": "mirror",
        "x": 220,
        "y": 409,
        "a": -0.7853981633974483,
        "halfLength": 34,
        "placed": true
      },
      {
        "id": "amber-exit-turn",
        "type": "mirror",
        "x": 735,
        "y": 350,
        "a": 0.7853981633974483,
        "halfLength": 34,
        "placed": true
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "amber-receiver",
        "x": 735,
        "y": 240,
        "i": 1,
        "r": 20,
        "minReflections": 1,
        "precision": {
          "purity": 0.9,
          "minEnergy": 4,
          "minBandEnergy": 2
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "red-key-turn",
        "x": 220,
        "y": 409,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "green-focus",
        "x": 300,
        "y": 265,
        "a": 0,
        "placed": true
      },
      {
        "kind": "control",
        "id": "green-shutter",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "amber-exit-turn",
        "type": "mirror",
        "x": 735,
        "y": 350,
        "a": 0.7853981633974483,
        "halfLength": 34,
        "placed": true
      }
    ],
    "revision": "cinematic-216-1",
    "displayNumber": 237,
    "puzzleSourceNumber": 237,
    "nameTh": "รวมแสงสองสายเปิดตาเขียว",
    "limit": 600,
    "training": false,
    "fixed": [],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "green-shutter",
      "focus-gate"
    ],
    "designChanges": [
      "focus-two-admitted-green-beams-to-power-a-live-eye",
      "separate-amber-route-needs-the-live-door"
    ],
    "physicalBeats": [
      {
        "actionIndex": 2,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "focus-gate"
        ]
      }
    ],
    "cinematicTurningPoints": [
      2
    ]
  }
,
  {
    "name": "Back Through One Slot",
    "source": {
      "x": 125,
      "y": 204,
      "a": 0.3333715032988643,
      "bandpass": 470
    },
    "walls": [
      {
        "id": "upper-wall",
        "x": 374,
        "y": 80,
        "w": 22,
        "h": 199
      },
      {
        "id": "middle-wall",
        "x": 374,
        "y": 320,
        "w": 22,
        "h": 160
      },
      {
        "id": "lower-wall",
        "x": 374,
        "y": 521,
        "w": 22,
        "h": 99
      }
    ],
    "controls": [
      {
        "id": "slot-shutter",
        "kind": "gate",
        "initial": 0,
        "answer": 1,
        "label": "SHUTTER",
        "anchor": {
          "x": 385,
          "y": 405
        },
        "doors": [
          {
            "wall": {
              "id": "lower-slot-wall",
              "x": 374,
              "y": 480,
              "w": 22,
              "h": 41
            },
            "center": {
              "x": 385,
              "y": 500.5
            }
          },
          {
            "wall": {
              "id": "slot-wall",
              "x": 374,
              "y": 279,
              "w": 22,
              "h": 41
            },
            "center": {
              "x": 385,
              "y": 299.5
            }
          }
        ]
      }
    ],
    "solution": [
      {
        "id": "turn-up",
        "type": "mirror",
        "x": 665,
        "y": 391,
        "a": -2.1895087385429126,
        "halfLength": 36,
        "placed": true
      },
      {
        "id": "turn-back",
        "type": "mirror",
        "x": 665,
        "y": 207,
        "a": -0.9630689746055323,
        "halfLength": 36,
        "placed": true
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "x": 153,
        "y": 397,
        "r": 18,
        "i": 3,
        "minReflections": 2,
        "precision": {
          "coreRadius": 12,
          "purity": 0.86,
          "minEnergy": 3,
          "minBandEnergy": 2
        }
      }
    ],
    "actions": [
      {
        "kind": "control",
        "id": "slot-shutter",
        "value": 1
      },
      {
        "id": "turn-up",
        "x": 665,
        "y": 391,
        "a": -2.1895087385429126,
        "kind": "optic",
        "placed": true
      },
      {
        "id": "turn-back",
        "x": 665,
        "y": 207,
        "a": -0.9630689746055323,
        "kind": "optic",
        "placed": true
      }
    ],
    "revision": "cinematic-216-1",
    "displayNumber": 238,
    "puzzleSourceNumber": 238,
    "nameTh": "กลับทางช่องเดิม",
    "limit": 600,
    "training": false,
    "fixed": [],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "slot-shutter"
    ],
    "designChanges": [
      "one-opening-serves-opposite-directions",
      "two-spaced-strokes-in-the-same-slot"
    ],
    "physicalBeats": [
      {
        "actionIndex": 1,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      1
    ]
  }
,
  {
    "name": "Send Blue Aside, Add Green",
    "source": {
      "x": 105,
      "y": 340,
      "a": 0,
      "bandpass": 650,
      "power": 1
    },
    "extraSources": [
      {
        "x": 132,
        "y": 340,
        "a": 0,
        "bandpass": 470,
        "power": 0.85
      },
      {
        "x": 515,
        "y": 163,
        "a": 1.5707963267948966,
        "bandpass": 530,
        "power": 1
      }
    ],
    "walls": [
      {
        "id": "between-blue-and-green",
        "x": 405,
        "y": 80,
        "w": 18,
        "h": 214
      },
      {
        "id": "right-separator",
        "x": 610,
        "y": 425,
        "w": 19,
        "h": 195
      }
    ],
    "solution": [
      {
        "id": "blue-diversion",
        "type": "blueDichroic",
        "x": 330,
        "y": 340,
        "a": 0.7853981633974483,
        "placed": true,
        "halfLength": 38
      },
      {
        "id": "green-injection",
        "type": "greenDichroic",
        "x": 515,
        "y": 340,
        "a": -0.7853981633974483,
        "placed": true,
        "halfLength": 38
      },
      {
        "id": "mix-output-turn",
        "type": "mirror",
        "x": 730,
        "y": 340,
        "a": -0.7853981633974483,
        "placed": true,
        "halfLength": 38
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "blue-output",
        "x": 330,
        "y": 143,
        "i": 3,
        "r": 19,
        "minReflections": 1,
        "precision": {
          "coreRadius": 14,
          "purity": 0.86,
          "minEnergy": 4,
          "minBandEnergy": 3
        }
      },
      {
        "id": "red-green-output",
        "x": 730,
        "y": 528,
        "i": 0,
        "r": 20,
        "minReflections": 1,
        "mode": "mixed",
        "components": [
          {
            "nm": 650,
            "halfWidth": 12,
            "minEnergy": 6
          },
          {
            "nm": 530,
            "halfWidth": 12,
            "minEnergy": 6
          }
        ],
        "ratio": [
          0.82,
          1.22
        ],
        "componentPurity": 0.88,
        "precision": {
          "coreRadius": 15
        }
      }
    ],
    "actions": [
      {
        "id": "mix-output-turn",
        "x": 730,
        "y": 340,
        "a": -0.7853981633974483,
        "kind": "optic",
        "placed": true
      },
      {
        "id": "green-injection",
        "x": 515,
        "y": 340,
        "a": -0.7853981633974483,
        "kind": "optic",
        "placed": true
      },
      {
        "id": "blue-diversion",
        "x": 330,
        "y": 340,
        "a": 0.7853981633974483,
        "kind": "optic",
        "placed": true
      }
    ],
    "revision": "cinematic-216-1",
    "displayNumber": 239,
    "puzzleSourceNumber": 239,
    "nameTh": "แยกน้ำเงินเติมเขียว",
    "limit": 600,
    "training": false,
    "fixed": [],
    "controls": [],
    "requiredFixedIds": [],
    "requiredControlIds": [],
    "designChanges": [
      "green-coating-adds-green-to-the-shared-route",
      "blue-coating-cleans-the-mix-and-lights-a-second-receiver"
    ],
    "physicalBeats": [
      {
        "actionIndex": 1,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      1
    ]
  }
,
  {
    "name": "The Gate Goes Dark",
    "source": {
      "x": 103,
      "y": 215,
      "a": 0,
      "bandpass": 530,
      "power": 1
    },
    "extraSources": [
      {
        "x": 115,
        "y": 323,
        "a": 0,
        "bandpass": 470,
        "power": 1
      },
      {
        "x": 119,
        "y": 403,
        "a": 0,
        "bandpass": 650,
        "power": 1
      },
      {
        "x": 116,
        "y": 497,
        "a": 0,
        "bandpass": 590,
        "power": 1
      }
    ],
    "walls": [
      {
        "id": "wall-a",
        "x": 320,
        "y": 265,
        "w": 185,
        "h": 16
      },
      {
        "id": "wall-b",
        "x": 625,
        "y": 444,
        "w": 187,
        "h": 16
      }
    ],
    "controls": [
      {
        "kind": "rail",
        "id": "signal-shutter",
        "initial": 0,
        "answer": 1,
        "stops": [
          {
            "x": 420,
            "y": 497
          },
          {
            "x": 420,
            "y": 215
          }
        ],
        "size": {
          "w": 22,
          "h": 92
        }
      },
      {
        "kind": "dual",
        "id": "live-eyes",
        "initial": 0,
        "answer": 0,
        "sensors": [
          {
            "x": 738,
            "y": 215,
            "r": 16,
            "i": 2,
            "label": "GREEN EYE"
          },
          {
            "x": 565,
            "y": 139,
            "r": 16,
            "i": 3,
            "minReflections": 1,
            "label": "BLUE EYE"
          }
        ],
        "door": {
          "id": "live-red-door",
          "x": 655,
          "y": 375,
          "w": 18,
          "h": 56
        },
        "doorLabel": "LIVE GATE"
      },
      {
        "kind": "latch",
        "id": "memory-key",
        "initial": 0,
        "answer": 1,
        "sensor": {
          "x": 800,
          "y": 403,
          "r": 16,
          "i": 0,
          "label": "RED KEY"
        },
        "door": {
          "id": "remembered-amber-door",
          "x": 650,
          "y": 465,
          "w": 18,
          "h": 64
        },
        "doorLabel": "LATCH"
      }
    ],
    "solution": [
      {
        "id": "blue-eye-turn",
        "type": "mirror",
        "x": 565,
        "y": 323,
        "a": 0.7853981633974483,
        "placed": true,
        "halfLength": 38
      },
      {
        "id": "amber-down",
        "type": "mirror",
        "x": 725,
        "y": 497,
        "a": -0.7853981633974483,
        "placed": true,
        "halfLength": 38
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "amber-end",
        "x": 725,
        "y": 580,
        "r": 20,
        "i": 1,
        "minReflections": 1,
        "precision": {
          "coreRadius": 15,
          "purity": 0.85,
          "minEnergy": 2,
          "minBandEnergy": 1.3
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "blue-eye-turn",
        "x": 565,
        "y": 323,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "control",
        "id": "signal-shutter",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "amber-down",
        "x": 725,
        "y": 497,
        "a": -0.7853981633974483,
        "placed": true
      }
    ],
    "revision": "cinematic-216-1",
    "displayNumber": 240,
    "puzzleSourceNumber": 240,
    "nameTh": "ประตูหนึ่งดับอีกบานจำแสง",
    "limit": 600,
    "training": false,
    "fixed": [],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "signal-shutter",
      "live-eyes",
      "memory-key"
    ],
    "designChanges": [
      "a-shutter-turns-a-live-gate-off-after-storing-the-key",
      "stored-key-keeps-the-amber-route-open"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "live-eyes",
          "memory-key"
        ]
      },
      {
        "actionIndex": 1,
        "kind": "handoff",
        "receivers": 0,
        "controls": [
          "memory-key"
        ]
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ]
  }
,
  {
    "name": "Spread to Both Eyes",
    "source": {
      "x": 106,
      "y": 315,
      "a": 0,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 106,
        "y": 365,
        "a": 0,
        "bandpass": 470
      },
      {
        "x": 106,
        "y": 550,
        "a": 0,
        "bandpass": 590
      }
    ],
    "walls": [
      {
        "id": "mask-divider",
        "x": 465,
        "y": 328,
        "w": 17,
        "h": 42
      },
      {
        "id": "door-upper-frame",
        "x": 650,
        "y": 492,
        "w": 18,
        "h": 30
      },
      {
        "id": "door-lower-frame",
        "x": 650,
        "y": 578,
        "w": 18,
        "h": 40
      }
    ],
    "controls": [
      {
        "kind": "rail",
        "id": "sliding-mask",
        "initial": 0,
        "answer": 1,
        "label": "WINDOWS",
        "stops": [
          {
            "x": 465,
            "y": 392
          },
          {
            "x": 465,
            "y": 350
          }
        ],
        "size": {
          "w": 24,
          "h": 260
        },
        "holes": [
          {
            "x": -12,
            "y": -122,
            "w": 24,
            "h": 90
          },
          {
            "x": -12,
            "y": 50,
            "w": 24,
            "h": 18
          }
        ]
      },
      {
        "kind": "dual",
        "id": "spread-gate",
        "initial": 0,
        "answer": 1,
        "label": "DUAL GATE",
        "sensors": [
          {
            "id": "red-eye",
            "x": 615,
            "y": 232,
            "i": 0,
            "r": 18,
            "precision": {
              "coreRadius": 12,
              "purity": 0.88,
              "minEnergy": 3,
              "minBandEnergy": 2
            },
            "label": "RED EYE"
          },
          {
            "id": "blue-eye",
            "x": 615,
            "y": 450,
            "i": 3,
            "r": 18,
            "precision": {
              "coreRadius": 12,
              "purity": 0.88,
              "minEnergy": 3,
              "minBandEnergy": 2
            },
            "label": "BLUE EYE"
          }
        ],
        "door": {
          "wall": {
            "id": "amber-door",
            "x": 650,
            "y": 522,
            "w": 18,
            "h": 56
          },
          "center": {
            "x": 659,
            "y": 550
          }
        }
      }
    ],
    "solution": [
      {
        "id": "spread-lens",
        "type": "concaveLens",
        "x": 300,
        "y": 340,
        "a": 0,
        "placed": true
      },
      {
        "id": "amber-turn",
        "type": "mirror",
        "x": 745,
        "y": 550,
        "a": 0.7853981633974483,
        "placed": true,
        "halfLength": 36
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "amber-exit",
        "x": 745,
        "y": 432,
        "i": 1,
        "r": 18,
        "precision": {
          "coreRadius": 12,
          "purity": 0.88,
          "minEnergy": 3,
          "minBandEnergy": 2
        },
        "minReflections": 1
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "spread-lens",
        "x": 300,
        "y": 340,
        "a": 0,
        "placed": true
      },
      {
        "kind": "control",
        "id": "sliding-mask",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "amber-turn",
        "x": 745,
        "y": 550,
        "a": 0.7853981633974483,
        "placed": true
      }
    ],
    "revision": "cinematic-216-1",
    "displayNumber": 241,
    "puzzleSourceNumber": 241,
    "nameTh": "กระจายแสงเข้าตาทั้งสอง",
    "limit": 600,
    "training": false,
    "fixed": [],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "sliding-mask",
      "spread-gate"
    ],
    "designChanges": [
      "diverging-lens-separates-parallel-color-beams",
      "moving-mask-preserves-red-and-adds-blue-to-open-the-gate"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      },
      {
        "actionIndex": 1,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "spread-gate"
        ]
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ]
  }
,
  {
    "name": "Power Is Not Purity",
    "source": {
      "x": 315,
      "y": 315,
      "a": 0,
      "bandpass": 650,
      "power": 0.8
    },
    "extraSources": [
      {
        "x": 315,
        "y": 365,
        "a": 0,
        "bandpass": 650,
        "power": 0.8
      },
      {
        "x": 315,
        "y": 340,
        "a": 0,
        "bandpass": 530,
        "power": 0.72
      }
    ],
    "walls": [
      {
        "id": "upper-baffle",
        "x": 439,
        "y": 194,
        "w": 18,
        "h": 85
      },
      {
        "id": "lower-baffle",
        "x": 438,
        "y": 390,
        "w": 18,
        "h": 100
      }
    ],
    "controls": [
      {
        "kind": "weight",
        "id": "power-plate",
        "initial": 0,
        "answer": 1,
        "stops": [
          {
            "x": 355,
            "y": 441
          },
          {
            "x": 412,
            "y": 441
          }
        ],
        "plateStop": 1,
        "door": {
          "wall": {
            "id": "second-red-door",
            "x": 400,
            "y": 353,
            "w": 15,
            "h": 24
          },
          "center": {
            "x": 407.5,
            "y": 365
          }
        }
      },
      {
        "kind": "filter",
        "id": "clean-window",
        "initial": 0,
        "answer": 1,
        "anchor": {
          "x": 583,
          "y": 340
        },
        "window": {
          "id": "filter-window",
          "x": 577,
          "y": 306,
          "w": 12,
          "h": 68
        }
      }
    ],
    "solution": [
      {
        "id": "red-focus",
        "type": "convexLens",
        "x": 510,
        "y": 340,
        "a": 0,
        "placed": true
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "red-output",
        "x": 635,
        "y": 340,
        "i": 0,
        "r": 18,
        "minReflections": 0,
        "precision": {
          "coreRadius": 10,
          "purity": 0.88,
          "minEnergy": 22,
          "minBandEnergy": 18
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "red-focus",
        "x": 510,
        "y": 340,
        "a": 0,
        "placed": true
      },
      {
        "kind": "control",
        "id": "clean-window",
        "value": 1
      },
      {
        "kind": "control",
        "id": "power-plate",
        "value": 1
      }
    ],
    "revision": "cinematic-216-1",
    "displayNumber": 242,
    "puzzleSourceNumber": 242,
    "nameTh": "พลังแสงไม่ใช่ความบริสุทธิ์",
    "limit": 600,
    "training": false,
    "fixed": [],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "power-plate",
      "clean-window"
    ],
    "designChanges": [
      "focus-two-red-beams-with-a-plate-controlled-second-source",
      "red-filter-removes-green-without-changing-red-power"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ]
  }
,
  {
    "name": "Borrow Green for the Key",
    "source": {
      "x": 114,
      "y": 485,
      "a": 0,
      "bandpass": 530
    },
    "extraSources": [
      {
        "x": 380,
        "y": 370,
        "a": -1.5707963267948966,
        "bandpass": 650
      }
    ],
    "walls": [
      {
        "id": "upper-divider",
        "x": 500,
        "y": 122,
        "w": 18,
        "h": 167
      },
      {
        "id": "lower-divider",
        "x": 505,
        "y": 320,
        "w": 18,
        "h": 101
      }
    ],
    "controls": [
      {
        "kind": "latch",
        "id": "mix-latch",
        "initial": 0,
        "answer": 1,
        "label": "MIX LATCH",
        "sensor": {
          "id": "red-green-key",
          "label": "RED + GREEN KEY",
          "x": 380,
          "y": 220,
          "r": 24,
          "mode": "mixed",
          "i": 0,
          "minReflections": 0,
          "components": [
            {
              "nm": 650,
              "halfWidth": 12,
              "minEnergy": 6
            },
            {
              "nm": 530,
              "halfWidth": 12,
              "minEnergy": 6
            }
          ],
          "ratio": [
            0.8,
            1.25
          ],
          "componentPurity": 0.88,
          "precision": {
            "coreRadius": 20
          }
        },
        "door": {
          "wall": {
            "id": "kept-door",
            "x": 609,
            "y": 333,
            "w": 72,
            "h": 16
          },
          "center": {
            "x": 645,
            "y": 341
          }
        }
      }
    ],
    "solution": [
      {
        "id": "handoff",
        "type": "mirror",
        "x": 645,
        "y": 485,
        "a": 0.7853981633974483,
        "halfLength": 36,
        "placed": true
      },
      {
        "id": "exit-turn",
        "type": "mirror",
        "x": 645,
        "y": 225,
        "a": 0.7853981633974483,
        "halfLength": 36,
        "placed": true
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "green-end",
        "x": 805,
        "y": 225,
        "i": 2,
        "r": 20,
        "minReflections": 2,
        "precision": {
          "coreRadius": 14,
          "purity": 0.88,
          "minEnergy": 3,
          "minBandEnergy": 2
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "handoff",
        "x": 380,
        "y": 485,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "handoff",
        "x": 645,
        "y": 485,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "exit-turn",
        "x": 645,
        "y": 225,
        "a": 0.7853981633974483,
        "placed": true
      }
    ],
    "revision": "cinematic-216-1",
    "displayNumber": 243,
    "puzzleSourceNumber": 243,
    "nameTh": "ยืมแสงเขียวมาเปิดกลอน",
    "limit": 600,
    "training": false,
    "fixed": [],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "mix-latch"
    ],
    "designChanges": [
      "red-and-green-must-balance-at-the-key",
      "the-same-mirror-moves-green-from-the-key-to-the-open-exit"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "mix-latch"
        ]
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ]
  }
,
  {
    "name": "The Mirror Keeps One Beam",
    "source": {
      "x": 456,
      "y": 225,
      "a": 1.5707963267948966,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 504,
        "y": 258,
        "a": 1.5707963267948966,
        "bandpass": 470
      }
    ],
    "walls": [
      {
        "id": "left-rim",
        "x": 335,
        "y": 282,
        "w": 18,
        "h": 177
      },
      {
        "id": "right-divider",
        "x": 640,
        "y": 259,
        "w": 16,
        "h": 234
      },
      {
        "id": "door-top",
        "x": 640,
        "y": 100,
        "w": 16,
        "h": 91
      }
    ],
    "controls": [
      {
        "id": "red-lamp",
        "kind": "source",
        "sourceIndex": 0,
        "anchor": {
          "x": 456,
          "y": 225
        },
        "angles": [
          1.5707963267948966,
          0
        ],
        "initial": 0,
        "answer": 1
      },
      {
        "id": "memory-key",
        "kind": "latch",
        "sensor": {
          "id": "red-key",
          "x": 396,
          "y": 255,
          "i": 0,
          "r": 19,
          "minReflections": 1,
          "precision": {
            "coreRadius": 14,
            "purity": 0.88,
            "minEnergy": 3,
            "minBandEnergy": 2
          },
          "label": "RED KEY"
        },
        "door": {
          "wall": {
            "id": "red-portal",
            "x": 640,
            "y": 191,
            "w": 16,
            "h": 68
          },
          "center": {
            "x": 648,
            "y": 225
          }
        },
        "initial": 0,
        "answer": 1
      }
    ],
    "solution": [
      {
        "id": "curve",
        "type": "convexMirror",
        "x": 480,
        "y": 445,
        "a": -1.5707963267948966,
        "placed": true
      },
      {
        "id": "exit-turn",
        "type": "mirror",
        "x": 765,
        "y": 225,
        "a": 0.7853981633974483,
        "halfLength": 34,
        "placed": true
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "blue-kept",
        "x": 560,
        "y": 267,
        "i": 3,
        "r": 19,
        "minReflections": 1,
        "precision": {
          "coreRadius": 14,
          "purity": 0.88,
          "minEnergy": 3,
          "minBandEnergy": 2
        }
      },
      {
        "id": "red-exit",
        "x": 765,
        "y": 118,
        "i": 0,
        "r": 19,
        "minReflections": 1,
        "precision": {
          "coreRadius": 14,
          "purity": 0.88,
          "minEnergy": 3,
          "minBandEnergy": 2
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "curve",
        "x": 480,
        "y": 445,
        "a": -1.5707963267948966,
        "placed": true
      },
      {
        "kind": "control",
        "id": "red-lamp",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "exit-turn",
        "x": 765,
        "y": 225,
        "a": 0.7853981633974483,
        "placed": true
      }
    ],
    "revision": "cinematic-216-1",
    "displayNumber": 244,
    "puzzleSourceNumber": 244,
    "nameTh": "กระจกที่รักษาลำแสงเดิม",
    "limit": 600,
    "training": false,
    "fixed": [],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "red-lamp",
      "memory-key"
    ],
    "designChanges": [
      "one-curved-mirror-separates-parallel-color-beams",
      "turn-only-red-after-storing-the-key-and-preserve-blue"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "gate-open",
        "receivers": 1,
        "controls": [
          "memory-key"
        ]
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ]
  }
,
  {
    "name": "White First, Colors Second",
    "source": {
      "x": 119,
      "y": 350,
      "a": 0,
      "power": 1
    },
    "walls": [
      {
        "id": "partition",
        "x": 707,
        "y": 252,
        "w": 16,
        "h": 76
      },
      {
        "id": "lower-sill",
        "x": 384,
        "y": 465,
        "w": 298,
        "h": 15
      }
    ],
    "controls": [
      {
        "kind": "latch",
        "id": "white-key-latch",
        "initial": 0,
        "answer": 1,
        "sensor": {
          "id": "white-key",
          "label": "WHITE KEY",
          "x": 780,
          "y": 186,
          "i": 2,
          "r": 19,
          "mode": "broadband",
          "minBands": 4,
          "minReflections": 1,
          "precision": {
            "coreRadius": 14,
            "minEnergy": 12,
            "minBandEnergy": 1.8
          }
        },
        "door": {
          "wall": {
            "id": "violet-door",
            "x": 550,
            "y": 215,
            "w": 43,
            "h": 15
          },
          "center": {
            "x": 571.5,
            "y": 222.5
          }
        }
      },
      {
        "kind": "rail",
        "id": "violet-shutter",
        "initial": 0,
        "answer": 1,
        "label": "VIOLET SHUTTER",
        "stops": [
          {
            "x": 606,
            "y": 175
          },
          {
            "x": 566,
            "y": 175
          }
        ],
        "size": {
          "w": 24,
          "h": 17
        }
      }
    ],
    "solution": [
      {
        "id": "white-key-turn",
        "type": "mirror",
        "x": 780,
        "y": 350,
        "a": 0.7853981633974483,
        "halfLength": 37,
        "placed": true
      },
      {
        "id": "spectral-switch",
        "type": "prism",
        "x": 445,
        "y": 350,
        "a": 0,
        "placed": true
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "red-end",
        "x": 688,
        "y": 145,
        "i": 0,
        "r": 13,
        "minReflections": 0,
        "requiredTypes": [
          "prism"
        ],
        "precision": {
          "coreRadius": 10,
          "purity": 0.52,
          "nominalWindow": 14,
          "centroidTolerance": 10,
          "minEnergy": 2,
          "minBandEnergy": 1.3
        }
      },
      {
        "id": "violet-end",
        "x": 624,
        "y": 145,
        "i": 4,
        "r": 13,
        "minReflections": 0,
        "requiredTypes": [
          "prism"
        ],
        "precision": {
          "coreRadius": 10,
          "purity": 0.52,
          "nominalWindow": 14,
          "centroidTolerance": 10,
          "minEnergy": 2,
          "minBandEnergy": 1.3
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "white-key-turn",
        "x": 780,
        "y": 350,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "spectral-switch",
        "x": 445,
        "y": 350,
        "a": 0,
        "placed": true
      },
      {
        "kind": "control",
        "id": "violet-shutter",
        "value": 1
      }
    ],
    "revision": "cinematic-216-1",
    "displayNumber": 245,
    "puzzleSourceNumber": 245,
    "nameTh": "เปิดด้วยแสงขาว แยกสีทีหลัง",
    "limit": 600,
    "training": false,
    "fixed": [],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "white-key-latch",
      "violet-shutter"
    ],
    "designChanges": [
      "reflect-white-as-a-whole-to-store-the-key",
      "split-the-shared-feed-then-release-violet"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "white-key-latch"
        ]
      },
      {
        "actionIndex": 1,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ]
  }
,
  {
    "name": "Mix at the Crossing",
    "source": {
      "x": 113,
      "y": 380,
      "a": 0,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 470,
        "y": 572,
        "a": -1.5707963267948966,
        "bandpass": 530
      }
    ],
    "walls": [
      {
        "id": "corner-upper",
        "x": 523,
        "y": 212,
        "w": 18,
        "h": 91
      },
      {
        "id": "corner-lower",
        "x": 522,
        "y": 458,
        "w": 18,
        "h": 111
      }
    ],
    "controls": [
      {
        "kind": "tunnel",
        "id": "mix-passage",
        "initial": 0,
        "answer": 1,
        "anchor": {
          "x": 602,
          "y": 380
        },
        "a": 1.5707963267948966,
        "length": 92,
        "width": 62,
        "aperture": 32
      }
    ],
    "solution": [
      {
        "id": "shared-crossing",
        "type": "beamSplitter",
        "x": 470,
        "y": 380,
        "a": 0.7853981633974483,
        "halfLength": 42,
        "placed": true
      },
      {
        "id": "far-fold",
        "type": "mirror",
        "x": 744,
        "y": 380,
        "a": -0.7853981633974483,
        "halfLength": 36,
        "placed": true
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "near-mix",
        "x": 470,
        "y": 157,
        "i": 0,
        "r": 26,
        "minReflections": 0,
        "mode": "mixed",
        "components": [
          {
            "nm": 650,
            "halfWidth": 12,
            "minEnergy": 5
          },
          {
            "nm": 530,
            "halfWidth": 12,
            "minEnergy": 5
          }
        ],
        "ratio": [
          0.84,
          1.2
        ],
        "componentPurity": 0.9,
        "precision": {
          "coreRadius": 21
        }
      },
      {
        "id": "far-mix",
        "x": 744,
        "y": 535,
        "i": 0,
        "r": 26,
        "minReflections": 0,
        "mode": "mixed",
        "components": [
          {
            "nm": 650,
            "halfWidth": 12,
            "minEnergy": 5
          },
          {
            "nm": 530,
            "halfWidth": 12,
            "minEnergy": 5
          }
        ],
        "ratio": [
          0.84,
          1.2
        ],
        "componentPurity": 0.9,
        "precision": {
          "coreRadius": 21
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "shared-crossing",
        "x": 470,
        "y": 380,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "control",
        "id": "mix-passage",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "far-fold",
        "x": 744,
        "y": 380,
        "a": -0.7853981633974483,
        "placed": true
      }
    ],
    "revision": "cinematic-216-1",
    "displayNumber": 246,
    "puzzleSourceNumber": 246,
    "nameTh": "ผสมสองทางที่จุดตัด",
    "limit": 600,
    "training": false,
    "fixed": [],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "mix-passage"
    ],
    "designChanges": [
      "combine-perpendicular-green-and-red-into-identical-mixes",
      "rotate-the-far-passage-without-losing-the-near-recipe"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ]
  }
,
  {
    "name": "Put the Rainbow Back Together",
    "source": {
      "x": 111,
      "y": 350,
      "a": 0,
      "power": 1
    },
    "walls": [
      {
        "id": "straight-stop",
        "x": 654,
        "y": 315,
        "w": 18,
        "h": 95
      },
      {
        "id": "frame-top",
        "x": 597,
        "y": 111,
        "w": 21,
        "h": 68
      }
    ],
    "controls": [],
    "solution": [
      {
        "id": "fan",
        "type": "prism",
        "x": 420,
        "y": 350,
        "a": 0,
        "placed": true
      },
      {
        "id": "straighten",
        "type": "prism",
        "x": 554,
        "y": 260,
        "a": 3.141592653589793,
        "placed": true
      },
      {
        "id": "gather",
        "type": "convexLens",
        "x": 688,
        "y": 256,
        "a": 0,
        "placed": true
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "white-output",
        "x": 814,
        "y": 256,
        "i": 2,
        "r": 20,
        "minReflections": 0,
        "mode": "broadband",
        "minBands": 5,
        "precision": {
          "coreRadius": 12,
          "minEnergy": 35,
          "minBandEnergy": 5
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "fan",
        "x": 420,
        "y": 350,
        "a": 0,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "straighten",
        "x": 554,
        "y": 260,
        "a": 3.141592653589793,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "gather",
        "x": 688,
        "y": 256,
        "a": 0,
        "placed": true
      }
    ],
    "revision": "cinematic-216-1",
    "displayNumber": 247,
    "puzzleSourceNumber": 247,
    "nameTh": "ประกอบรุ้งกลับเป็นแสงขาว",
    "limit": 600,
    "training": false,
    "fixed": [],
    "requiredFixedIds": [],
    "requiredControlIds": [],
    "designChanges": [
      "fan-out-the-full-spectrum",
      "reverse-the-prism-to-align-the-spread-bands",
      "focus-five-bands-onto-one-core"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "route-change",
        "receivers": 0,
        "controls": []
      },
      {
        "actionIndex": 1,
        "kind": "route-change",
        "receivers": 0,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ]
  }
,
  {
    "name": "One Filter, Both Ways",
    "source": {
      "x": 114,
      "y": 265,
      "a": 0,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 124,
        "y": 265,
        "a": 0,
        "bandpass": 530,
        "power": 0.75
      },
      {
        "x": 829,
        "y": 417,
        "a": 3.141592653589793,
        "bandpass": 650
      },
      {
        "x": 818,
        "y": 417,
        "a": 3.141592653589793,
        "bandpass": 470,
        "power": 0.75
      }
    ],
    "walls": [
      {
        "id": "central-island",
        "x": 345,
        "y": 318,
        "w": 285,
        "h": 37
      },
      {
        "id": "upper-pocket",
        "x": 565,
        "y": 134,
        "w": 100,
        "h": 20
      }
    ],
    "controls": [
      {
        "kind": "filter",
        "id": "shared-red-pane",
        "initial": 0,
        "answer": 1,
        "label": "SHARED FILTER",
        "anchor": {
          "x": 479,
          "y": 341
        },
        "window": {
          "id": "filter-pane",
          "x": 472,
          "y": 230,
          "w": 14,
          "h": 220
        }
      },
      {
        "kind": "tunnel",
        "id": "lower-return",
        "initial": 0,
        "answer": 1,
        "label": "RETURN TUNNEL",
        "anchor": {
          "x": 318,
          "y": 417
        },
        "a": 1.5707963267948966,
        "length": 82,
        "width": 64,
        "aperture": 28
      }
    ],
    "solution": [
      {
        "id": "upper-fold",
        "type": "mirror",
        "x": 747,
        "y": 265,
        "a": 0.7853981633974483,
        "halfLength": 34,
        "placed": true
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "upper-red",
        "x": 747,
        "y": 128,
        "i": 0,
        "r": 20,
        "minReflections": 1,
        "precision": {
          "coreRadius": 15,
          "purity": 0.88,
          "minEnergy": 4,
          "minBandEnergy": 2
        }
      },
      {
        "id": "lower-red",
        "x": 130,
        "y": 417,
        "i": 0,
        "r": 20,
        "minReflections": 0,
        "precision": {
          "coreRadius": 15,
          "purity": 0.88,
          "minEnergy": 4,
          "minBandEnergy": 2
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "upper-fold",
        "x": 747,
        "y": 265,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "control",
        "id": "shared-red-pane",
        "value": 1
      },
      {
        "kind": "control",
        "id": "lower-return",
        "value": 1
      }
    ],
    "revision": "cinematic-216-1",
    "displayNumber": 248,
    "puzzleSourceNumber": 248,
    "nameTh": "ตัวกรองเดียวทั้งขาไปและขากลับ",
    "limit": 600,
    "training": false,
    "fixed": [],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "shared-red-pane",
      "lower-return"
    ],
    "designChanges": [
      "filter-outward-and-return-rays-with-one-pane",
      "open-the-return-after-cleaning-both-routes"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      },
      {
        "actionIndex": 1,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ]
  }
,
  {
    "name": "The Windows Disagree",
    "source": {
      "x": 112,
      "y": 255,
      "a": 0,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 850,
        "y": 430,
        "a": 3.141592653589793,
        "bandpass": 470
      }
    ],
    "walls": [
      {
        "id": "center-divider",
        "x": 416,
        "y": 332,
        "w": 140,
        "h": 23
      },
      {
        "id": "roof-left",
        "x": 673,
        "y": 112,
        "w": 20,
        "h": 68
      },
      {
        "id": "floor-wall",
        "x": 385,
        "y": 513,
        "w": 177,
        "h": 16
      }
    ],
    "controls": [
      {
        "id": "blue-panel",
        "label": "BLUE WINDOW",
        "kind": "rail",
        "initial": 0,
        "answer": 1,
        "stops": [
          {
            "x": 360,
            "y": 390
          },
          {
            "x": 360,
            "y": 343
          }
        ],
        "size": {
          "w": 26,
          "h": 310
        },
        "holes": [
          {
            "x": -13,
            "y": -143,
            "w": 26,
            "h": 70
          },
          {
            "x": -13,
            "y": 76,
            "w": 26,
            "h": 22
          }
        ]
      },
      {
        "id": "red-panel",
        "label": "RED WINDOW",
        "kind": "rail",
        "initial": 0,
        "answer": 1,
        "stops": [
          {
            "x": 610,
            "y": 296
          },
          {
            "x": 610,
            "y": 343
          }
        ],
        "size": {
          "w": 26,
          "h": 310
        },
        "holes": [
          {
            "x": -13,
            "y": -99,
            "w": 26,
            "h": 22
          },
          {
            "x": -13,
            "y": 74,
            "w": 26,
            "h": 70
          }
        ]
      }
    ],
    "solution": [
      {
        "id": "red-turn",
        "type": "mirror",
        "x": 774,
        "y": 255,
        "a": 0.7853981633974483,
        "halfLength": 35,
        "placed": true
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "blue-return",
        "x": 132,
        "y": 430,
        "i": 3,
        "r": 20,
        "minReflections": 0,
        "precision": {
          "coreRadius": 14,
          "purity": 0.88,
          "minEnergy": 3,
          "minBandEnergy": 2
        }
      },
      {
        "id": "red-high",
        "x": 774,
        "y": 135,
        "i": 0,
        "r": 20,
        "minReflections": 1,
        "precision": {
          "coreRadius": 14,
          "purity": 0.88,
          "minEnergy": 3,
          "minBandEnergy": 2
        }
      }
    ],
    "actions": [
      {
        "kind": "control",
        "id": "blue-panel",
        "value": 1
      },
      {
        "kind": "control",
        "id": "red-panel",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "red-turn",
        "x": 774,
        "y": 255,
        "a": 0.7853981633974483,
        "placed": true
      }
    ],
    "revision": "cinematic-216-1",
    "displayNumber": 249,
    "puzzleSourceNumber": 249,
    "nameTh": "ช่องแสงคนละระดับ",
    "limit": 600,
    "training": false,
    "fixed": [],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "blue-panel",
      "red-panel"
    ],
    "designChanges": [
      "opposing-colors-traverse-both-independent-panels",
      "blue-direct-and-red-final-reflection"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": []
      },
      {
        "actionIndex": 1,
        "kind": "route-extended",
        "receivers": 1,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ]
  }
,
  {
    "name": "Two Gates Share Green",
    "source": {
      "x": 115,
      "y": 317,
      "a": 0,
      "bandpass": 530
    },
    "extraSources": [
      {
        "x": 112,
        "y": 230,
        "a": 0,
        "bandpass": 650
      },
      {
        "x": 111,
        "y": 386,
        "a": 0,
        "bandpass": 470
      },
      {
        "x": 111,
        "y": 462,
        "a": 0,
        "bandpass": 590
      },
      {
        "x": 114,
        "y": 551,
        "a": 0,
        "bandpass": 410
      }
    ],
    "walls": [
      {
        "id": "gate-rib",
        "x": 664,
        "y": 490,
        "w": 18,
        "h": 33
      },
      {
        "id": "amber-rail",
        "x": 664,
        "y": 420,
        "w": 18,
        "h": 14
      },
      {
        "id": "violet-base",
        "x": 664,
        "y": 579,
        "w": 18,
        "h": 38
      },
      {
        "id": "key-divider",
        "x": 309,
        "y": 130,
        "w": 18,
        "h": 79
      },
      {
        "id": "lower-rail",
        "x": 234,
        "y": 407,
        "w": 170,
        "h": 13
      }
    ],
    "controls": [
      {
        "id": "amber-live",
        "kind": "dual",
        "initial": 0,
        "answer": 1,
        "sensors": [
          {
            "id": "green-up-eye",
            "x": 408,
            "y": 154,
            "i": 2,
            "r": 18,
            "minReflections": 1,
            "precision": {
              "coreRadius": 13,
              "purity": 0.88,
              "minEnergy": 4,
              "minBandEnergy": 3
            }
          },
          {
            "id": "red-eye",
            "x": 255,
            "y": 135,
            "i": 0,
            "r": 18,
            "minReflections": 1,
            "precision": {
              "coreRadius": 13,
              "purity": 0.88,
              "minEnergy": 4,
              "minBandEnergy": 3
            }
          }
        ],
        "door": {
          "wall": {
            "id": "amber-live-door",
            "x": 664,
            "y": 434,
            "w": 18,
            "h": 56
          },
          "center": {
            "x": 673,
            "y": 462
          }
        },
        "label": "AMBER GATE"
      },
      {
        "id": "violet-live",
        "kind": "dual",
        "initial": 0,
        "answer": 1,
        "sensors": [
          {
            "id": "green-straight-eye",
            "x": 568,
            "y": 317,
            "i": 2,
            "r": 18,
            "minReflections": 0,
            "precision": {
              "coreRadius": 13,
              "purity": 0.88,
              "minEnergy": 4,
              "minBandEnergy": 3
            }
          },
          {
            "id": "blue-eye",
            "x": 498,
            "y": 262,
            "i": 3,
            "r": 18,
            "minReflections": 1,
            "precision": {
              "coreRadius": 13,
              "purity": 0.88,
              "minEnergy": 4,
              "minBandEnergy": 3
            }
          }
        ],
        "door": {
          "wall": {
            "id": "violet-live-door",
            "x": 664,
            "y": 523,
            "w": 18,
            "h": 56
          },
          "center": {
            "x": 673,
            "y": 551
          }
        },
        "label": "VIOLET GATE"
      }
    ],
    "solution": [
      {
        "id": "shared-green",
        "type": "beamSplitter",
        "x": 408,
        "y": 317,
        "a": 0.7853981633974483,
        "placed": true,
        "halfLength": 34
      },
      {
        "id": "red-eye-turn",
        "type": "mirror",
        "x": 255,
        "y": 230,
        "a": 0.7853981633974483,
        "placed": true,
        "halfLength": 34
      },
      {
        "id": "blue-eye-turn",
        "type": "mirror",
        "x": 498,
        "y": 386,
        "a": 0.7853981633974483,
        "placed": true,
        "halfLength": 34
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "amber-exit",
        "x": 814,
        "y": 462,
        "i": 1,
        "r": 18,
        "minReflections": 0,
        "precision": {
          "coreRadius": 13,
          "purity": 0.88,
          "minEnergy": 4,
          "minBandEnergy": 3
        }
      },
      {
        "id": "violet-exit",
        "x": 814,
        "y": 551,
        "i": 4,
        "r": 18,
        "minReflections": 0,
        "precision": {
          "coreRadius": 13,
          "purity": 0.88,
          "minEnergy": 4,
          "minBandEnergy": 3
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "shared-green",
        "x": 408,
        "y": 317,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "red-eye-turn",
        "x": 255,
        "y": 230,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "blue-eye-turn",
        "x": 498,
        "y": 386,
        "a": 0.7853981633974483,
        "placed": true
      }
    ],
    "revision": "cinematic-216-1",
    "displayNumber": 250,
    "puzzleSourceNumber": 250,
    "nameTh": "สองประตูแบ่งแสงเขียว",
    "limit": 600,
    "training": false,
    "fixed": [],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "amber-live",
      "violet-live"
    ],
    "designChanges": [
      "one-green-feed-for-two-independent-live-gates",
      "private-red-and-blue-eyes-select-separate-exits"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      },
      {
        "actionIndex": 1,
        "kind": "gate-open",
        "receivers": 1,
        "controls": [
          "amber-live"
        ]
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ]
  }
,
  {
    "name": "Share the Elbow",
    "source": {
      "x": 171,
      "y": 386,
      "a": 0,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 467,
        "y": 183,
        "a": 1.5707963267948966,
        "bandpass": 470
      }
    ],
    "walls": [
      {
        "id": "inside-corner",
        "x": 376,
        "y": 297,
        "w": 42,
        "h": 37
      },
      {
        "id": "outer-sill",
        "x": 368,
        "y": 471,
        "w": 190,
        "h": 15
      },
      {
        "id": "right-baffle",
        "x": 574,
        "y": 214,
        "w": 20,
        "h": 127
      }
    ],
    "controls": [
      {
        "id": "side-tunnel",
        "kind": "tunnel",
        "anchor": {
          "x": 310,
          "y": 400
        },
        "a": 1.5707963267948966,
        "initial": 0,
        "answer": 1,
        "length": 87,
        "width": 75,
        "aperture": 50,
        "label": "SIDE TUNNEL"
      },
      {
        "id": "top-tunnel",
        "kind": "tunnel",
        "anchor": {
          "x": 480,
          "y": 258
        },
        "a": 0,
        "initial": 0,
        "answer": 1,
        "length": 87,
        "width": 75,
        "aperture": 50,
        "label": "TOP TUNNEL"
      }
    ],
    "solution": [
      {
        "id": "shared-elbow",
        "type": "mirror",
        "x": 480,
        "y": 400,
        "a": 0.7853981633974483,
        "halfLength": 38,
        "placed": true
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "blue-left",
        "x": 87,
        "y": 413,
        "i": 3,
        "r": 22,
        "minReflections": 1,
        "precision": {
          "coreRadius": 19,
          "purity": 0.88,
          "minEnergy": 3,
          "minBandEnergy": 2
        }
      },
      {
        "id": "red-top",
        "x": 494,
        "y": 111,
        "i": 0,
        "r": 22,
        "minReflections": 1,
        "precision": {
          "coreRadius": 19,
          "purity": 0.88,
          "minEnergy": 3,
          "minBandEnergy": 2
        }
      }
    ],
    "actions": [
      {
        "kind": "control",
        "id": "side-tunnel",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "shared-elbow",
        "x": 480,
        "y": 400,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "control",
        "id": "top-tunnel",
        "value": 1
      }
    ],
    "revision": "cinematic-216-1",
    "displayNumber": 251,
    "puzzleSourceNumber": 251,
    "nameTh": "สองลำสวนทางผ่านข้อศอกเดียว",
    "limit": 600,
    "training": false,
    "fixed": [],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "side-tunnel",
      "top-tunnel"
    ],
    "designChanges": [
      "counterpropagating-beams-share-both-perpendicular-tunnels",
      "one-mirror-turns-two-parallel-offset-beams"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      },
      {
        "actionIndex": 1,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ]
  }
,
  {
    "name": "Opposite Keys, One Door",
    "source": {
      "x": 120,
      "y": 329,
      "a": 0,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 835,
        "y": 361,
        "a": 3.141592653589793,
        "bandpass": 470
      },
      {
        "x": 115,
        "y": 568,
        "a": 0
      }
    ],
    "walls": [
      {
        "id": "low-divider",
        "x": 670,
        "y": 515,
        "w": 61,
        "h": 16
      },
      {
        "id": "north-divider",
        "x": 558,
        "y": 148,
        "w": 15,
        "h": 135
      },
      {
        "id": "south-divider",
        "x": 402,
        "y": 378,
        "w": 16,
        "h": 149
      },
      {
        "id": "exit-pillar",
        "x": 697,
        "y": 616,
        "w": 20,
        "h": 29
      }
    ],
    "controls": [
      {
        "id": "opposing-lock",
        "label": "RED + BLUE GATE",
        "kind": "dual",
        "initial": 0,
        "answer": 1,
        "sensors": [
          {
            "id": "red-eye",
            "x": 675,
            "y": 492,
            "i": 0,
            "r": 19,
            "minReflections": 1,
            "minSplits": 1,
            "precision": {
              "coreRadius": 14,
              "purity": 0.88,
              "minEnergy": 3,
              "minBandEnergy": 2
            }
          },
          {
            "id": "blue-eye",
            "x": 290,
            "y": 191,
            "i": 3,
            "r": 19,
            "minReflections": 1,
            "minSplits": 1,
            "precision": {
              "coreRadius": 14,
              "purity": 0.88,
              "minEnergy": 3,
              "minBandEnergy": 2
            }
          }
        ],
        "door": {
          "wall": {
            "id": "shared-door",
            "x": 697,
            "y": 540,
            "w": 20,
            "h": 56
          },
          "center": {
            "x": 707,
            "y": 568
          }
        }
      }
    ],
    "solution": [
      {
        "id": "opposing-splitter",
        "type": "beamSplitter",
        "x": 480,
        "y": 345,
        "a": -0.7853981633974483,
        "halfLength": 42,
        "placed": true
      },
      {
        "id": "red-return",
        "type": "mirror",
        "x": 464,
        "y": 492,
        "a": -0.7853981633974483,
        "halfLength": 34,
        "placed": true
      },
      {
        "id": "blue-return",
        "type": "mirror",
        "x": 496,
        "y": 191,
        "a": -0.7853981633974483,
        "halfLength": 34,
        "placed": true
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "white-exit",
        "x": 817,
        "y": 568,
        "i": 2,
        "r": 23,
        "minReflections": 0,
        "mode": "broadband",
        "minBands": 5,
        "precision": {
          "coreRadius": 17,
          "minEnergy": 35,
          "minBandEnergy": 6
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "opposing-splitter",
        "x": 480,
        "y": 345,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "red-return",
        "x": 464,
        "y": 492,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "blue-return",
        "x": 496,
        "y": 191,
        "a": -0.7853981633974483,
        "placed": true
      }
    ],
    "revision": "cinematic-216-1",
    "displayNumber": 252,
    "puzzleSourceNumber": 252,
    "nameTh": "กุญแจสวนทาง ประตูเดียว",
    "limit": 600,
    "training": false,
    "fixed": [],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "opposing-lock"
    ],
    "designChanges": [
      "split-two-counterpropagating-signals-into-opposite-branches",
      "one-live-red-blue-gate-passes-independent-white-route"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      },
      {
        "actionIndex": 1,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ]
  }
,
  {
    "name": "Two Plates, One Shared Route",
    "source": {
      "x": 105,
      "y": 330,
      "a": 0,
      "bandpass": 530
    },
    "extraSources": [
      {
        "x": 107,
        "y": 186,
        "a": 0,
        "bandpass": 650
      },
      {
        "x": 864,
        "y": 512,
        "a": 3.141592653589793,
        "bandpass": 470
      }
    ],
    "walls": [
      {
        "id": "feed-upper-rib",
        "x": 331,
        "y": 275,
        "w": 18,
        "h": 29
      },
      {
        "id": "feed-lower-rib",
        "x": 331,
        "y": 356,
        "w": 18,
        "h": 52
      },
      {
        "id": "exit-left-rib",
        "x": 450,
        "y": 426,
        "w": 53,
        "h": 18
      },
      {
        "id": "exit-right-rib",
        "x": 557,
        "y": 426,
        "w": 45,
        "h": 18
      },
      {
        "id": "straight-green-stop",
        "x": 635,
        "y": 303,
        "w": 19,
        "h": 54
      }
    ],
    "controls": [
      {
        "id": "feed-weight",
        "kind": "weight",
        "stops": [
          {
            "x": 188,
            "y": 256
          },
          {
            "x": 301,
            "y": 256
          }
        ],
        "initial": 0,
        "answer": 1,
        "plates": [
          {
            "stop": 1,
            "door": {
              "wall": {
                "id": "red-door",
                "x": 331,
                "y": 162,
                "w": 18,
                "h": 48
              },
              "center": {
                "x": 340,
                "y": 186
              }
            }
          },
          {
            "stop": 1,
            "door": {
              "wall": {
                "id": "green-feed-door",
                "x": 331,
                "y": 304,
                "w": 18,
                "h": 52
              },
              "center": {
                "x": 340,
                "y": 330
              }
            }
          }
        ],
        "label": "RED PLATE"
      },
      {
        "id": "exit-weight",
        "kind": "weight",
        "stops": [
          {
            "x": 756,
            "y": 438
          },
          {
            "x": 652,
            "y": 438
          }
        ],
        "initial": 0,
        "answer": 1,
        "plates": [
          {
            "stop": 1,
            "door": {
              "wall": {
                "id": "blue-door",
                "x": 760,
                "y": 487,
                "w": 18,
                "h": 50
              },
              "center": {
                "x": 769,
                "y": 512
              }
            }
          },
          {
            "stop": 1,
            "door": {
              "wall": {
                "id": "green-exit-door",
                "x": 503,
                "y": 426,
                "w": 54,
                "h": 18
              },
              "center": {
                "x": 530,
                "y": 435
              }
            }
          }
        ],
        "label": "BLUE PLATE"
      }
    ],
    "solution": [
      {
        "id": "green-turn",
        "type": "mirror",
        "x": 530,
        "y": 330,
        "a": -0.7853981633974483,
        "halfLength": 38,
        "placed": true
      }
    ],
    "requiredTypes": [],
    "requiredControlIds": [
      "feed-weight",
      "exit-weight"
    ],
    "targets": [
      {
        "id": "red-proof",
        "x": 793,
        "y": 186,
        "i": 0,
        "r": 23,
        "minReflections": 0,
        "precision": {
          "coreRadius": 18,
          "purity": 0.88,
          "minEnergy": 3,
          "minBandEnergy": 2
        }
      },
      {
        "id": "blue-proof",
        "x": 655,
        "y": 512,
        "i": 3,
        "r": 23,
        "minReflections": 0,
        "precision": {
          "coreRadius": 18,
          "purity": 0.88,
          "minEnergy": 3,
          "minBandEnergy": 2
        }
      },
      {
        "id": "shared-green",
        "x": 530,
        "y": 564,
        "i": 2,
        "r": 23,
        "minReflections": 1,
        "precision": {
          "coreRadius": 18,
          "purity": 0.88,
          "minEnergy": 3,
          "minBandEnergy": 2
        }
      }
    ],
    "actions": [
      {
        "kind": "control",
        "id": "feed-weight",
        "value": 1
      },
      {
        "kind": "control",
        "id": "exit-weight",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "green-turn",
        "type": "mirror",
        "x": 530,
        "y": 330,
        "a": -0.7853981633974483,
        "halfLength": 38,
        "placed": true
      }
    ],
    "revision": "cinematic-216-1",
    "displayNumber": 253,
    "puzzleSourceNumber": 253,
    "nameTh": "สองแป้นเปิดทางร่วม",
    "limit": 600,
    "training": false,
    "fixed": [],
    "requiredFixedIds": [],
    "designChanges": [
      "one-local-lane-per-weight-plate",
      "both-live-plates-required-for-shared-green-return"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": [
          "feed-weight"
        ]
      },
      {
        "actionIndex": 1,
        "kind": "receiver-lit",
        "receivers": 2,
        "controls": [
          "exit-weight"
        ]
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ]
  }
,
  {
    "name": "Save Red, Then Share It",
    "source": {
      "x": 114,
      "y": 330,
      "a": 0,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 114,
        "y": 204,
        "a": 0,
        "bandpass": 470
      }
    ],
    "walls": [
      {
        "id": "west-divider",
        "x": 228,
        "y": 249,
        "w": 143,
        "h": 17
      },
      {
        "id": "lower-rib",
        "x": 482,
        "y": 407,
        "w": 18,
        "h": 118
      },
      {
        "id": "top-baffle",
        "x": 720,
        "y": 112,
        "w": 17,
        "h": 91
      }
    ],
    "controls": [
      {
        "id": "red-latch",
        "label": "RED KEY",
        "kind": "latch",
        "initial": 0,
        "answer": 1,
        "sensor": {
          "id": "red-key",
          "x": 375,
          "y": 518,
          "i": 0,
          "r": 20,
          "minReflections": 0,
          "minSplits": 1,
          "precision": {
            "coreRadius": 15,
            "purity": 0.88,
            "minEnergy": 4,
            "minBandEnergy": 2
          }
        },
        "door": {
          "wall": {
            "id": "red-gate",
            "x": 596,
            "y": 305,
            "w": 18,
            "h": 50
          },
          "center": {
            "x": 605,
            "y": 330
          }
        }
      }
    ],
    "solution": [
      {
        "id": "red-share",
        "type": "beamSplitter",
        "x": 375,
        "y": 330,
        "a": -0.7853981633974483,
        "halfLength": 38,
        "placed": true
      },
      {
        "id": "blue-drop",
        "type": "mirror",
        "x": 655,
        "y": 204,
        "a": -0.7853981633974483,
        "halfLength": 38,
        "placed": true
      },
      {
        "id": "blue-to-mix",
        "type": "mirror",
        "x": 655,
        "y": 461,
        "a": -1.1223966107683525,
        "halfLength": 38,
        "placed": true
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "red-blue-mix",
        "x": 819,
        "y": 330,
        "i": 0,
        "r": 27,
        "minReflections": 0,
        "mode": "mixed",
        "components": [
          {
            "nm": 650,
            "halfWidth": 12,
            "minEnergy": 5
          },
          {
            "nm": 470,
            "halfWidth": 12,
            "minEnergy": 5
          }
        ],
        "ratio": [
          0.4,
          0.68
        ],
        "componentPurity": 0.9,
        "precision": {
          "coreRadius": 22
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "red-share",
        "x": 375,
        "y": 330,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "blue-drop",
        "x": 655,
        "y": 204,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "blue-to-mix",
        "x": 655,
        "y": 461,
        "a": -1.1223966107683525,
        "placed": true
      }
    ],
    "revision": "cinematic-216-1",
    "displayNumber": 254,
    "puzzleSourceNumber": 254,
    "nameTh": "ฝากแดงไว้แล้วแบ่งแสง",
    "limit": 600,
    "training": false,
    "fixed": [],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "red-latch"
    ],
    "designChanges": [
      "split-red-for-a-key-and-a-weaker-mix-branch",
      "unequal-red-blue-recipe-keeps-the-splitter-relevant-after-the-key"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "red-latch"
        ]
      },
      {
        "actionIndex": 1,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ]
  }
,
  {
    "name": "Two Keys, One Wheel",
    "source": {
      "x": 112,
      "y": 335,
      "a": 0
    },
    "extraSources": [
      {
        "x": 117,
        "y": 568,
        "a": 0,
        "bandpass": 590
      }
    ],
    "walls": [
      {
        "id": "fork-cover",
        "x": 501,
        "y": 381,
        "w": 164,
        "h": 17
      },
      {
        "id": "red-key-rib",
        "x": 336,
        "y": 441,
        "w": 17,
        "h": 100
      },
      {
        "id": "gate-rib",
        "x": 626,
        "y": 599,
        "w": 73,
        "h": 17
      }
    ],
    "controls": [
      {
        "id": "key-wheel",
        "label": "KEY WHEEL",
        "kind": "filter",
        "initial": 2,
        "answer": 3,
        "anchor": {
          "x": 264,
          "y": 335
        },
        "window": {
          "id": "key-filter",
          "x": 257,
          "y": 301,
          "w": 14,
          "h": 68
        }
      },
      {
        "id": "red-lock",
        "label": "RED",
        "kind": "latch",
        "initial": 0,
        "answer": 1,
        "sensor": {
          "id": "red-lock-eye",
          "x": 430,
          "y": 493,
          "i": 0,
          "r": 20,
          "minReflections": 0,
          "minSplits": 1,
          "precision": {
            "coreRadius": 15,
            "purity": 0.88,
            "minEnergy": 3,
            "minBandEnergy": 2
          }
        },
        "door": {
          "wall": {
            "id": "red-lock-door",
            "x": 575,
            "y": 543,
            "w": 18,
            "h": 50
          },
          "center": {
            "x": 584,
            "y": 568
          }
        }
      },
      {
        "id": "blue-lock",
        "label": "BLUE",
        "kind": "latch",
        "initial": 0,
        "answer": 1,
        "sensor": {
          "id": "blue-lock-eye",
          "x": 723,
          "y": 335,
          "i": 3,
          "r": 20,
          "minReflections": 0,
          "minSplits": 1,
          "precision": {
            "coreRadius": 15,
            "purity": 0.88,
            "minEnergy": 3,
            "minBandEnergy": 2
          }
        },
        "door": {
          "wall": {
            "id": "blue-lock-door",
            "x": 699,
            "y": 543,
            "w": 18,
            "h": 50
          },
          "center": {
            "x": 708,
            "y": 568
          }
        }
      }
    ],
    "solution": [
      {
        "id": "key-splitter",
        "type": "beamSplitter",
        "x": 430,
        "y": 335,
        "a": -0.7853981633974483,
        "halfLength": 42,
        "placed": true
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "amber-exit",
        "x": 827,
        "y": 568,
        "i": 1,
        "r": 22,
        "minReflections": 0,
        "precision": {
          "coreRadius": 17,
          "purity": 0.88,
          "minEnergy": 3,
          "minBandEnergy": 2
        }
      }
    ],
    "actions": [
      {
        "kind": "control",
        "id": "key-wheel",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "key-splitter",
        "x": 430,
        "y": 335,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "control",
        "id": "key-wheel",
        "value": 3
      }
    ],
    "revision": "cinematic-216-1",
    "displayNumber": 255,
    "puzzleSourceNumber": 255,
    "nameTh": "สองกุญแจจากวงล้อเดียว",
    "limit": 600,
    "training": false,
    "fixed": [],
    "requiredFixedIds": [],
    "requiredControlIds": [
      "key-wheel",
      "red-lock",
      "blue-lock"
    ],
    "designChanges": [
      "one-filter-stores-opposite-color-keys-sequentially",
      "remembered-keys-release-an-independent-amber-route"
    ],
    "physicalBeats": [
      {
        "actionIndex": 1,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "red-lock"
        ]
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ]
  }
,
  {
    "name": "Keep Both, Mix the Rest",
    "source": {
      "x": 114,
      "y": 329,
      "a": 0,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 846,
        "y": 361,
        "a": 3.141592653589793,
        "bandpass": 470
      }
    ],
    "walls": [
      {
        "id": "upper-guide",
        "x": 396,
        "y": 111,
        "w": 40,
        "h": 15
      },
      {
        "id": "lower-guide",
        "x": 538,
        "y": 562,
        "w": 76,
        "h": 15
      },
      {
        "id": "bottom-seam",
        "x": 741,
        "y": 428,
        "w": 14,
        "h": 72
      },
      {
        "id": "roof-seam",
        "x": 743,
        "y": 197,
        "w": 15,
        "h": 74
      }
    ],
    "controls": [],
    "solution": [
      {
        "id": "crossing-split",
        "type": "beamSplitter",
        "x": 480,
        "y": 345,
        "a": -0.7853981633974483,
        "halfLength": 42,
        "placed": true
      },
      {
        "id": "red-mix",
        "type": "mirror",
        "x": 464,
        "y": 504,
        "a": -1.0103964533424723,
        "halfLength": 33,
        "placed": true
      },
      {
        "id": "blue-mix",
        "type": "mirror",
        "x": 496,
        "y": 171,
        "a": -1.9457723383642633,
        "halfLength": 33,
        "placed": true
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "red-straight",
        "x": 844,
        "y": 329,
        "i": 0,
        "r": 20,
        "minReflections": 0,
        "precision": {
          "coreRadius": 15,
          "purity": 0.88,
          "minEnergy": 3,
          "minBandEnergy": 2
        }
      },
      {
        "id": "blue-straight",
        "x": 120,
        "y": 361,
        "i": 3,
        "r": 20,
        "minReflections": 0,
        "precision": {
          "coreRadius": 15,
          "purity": 0.88,
          "minEnergy": 3,
          "minBandEnergy": 2
        }
      },
      {
        "id": "mixed-side",
        "x": 700,
        "y": 390,
        "r": 18,
        "mode": "mixed",
        "minReflections": 2,
        "minSplits": 1,
        "components": [
          {
            "nm": 650,
            "halfWidth": 12,
            "minEnergy": 5
          },
          {
            "nm": 470,
            "halfWidth": 12,
            "minEnergy": 5
          }
        ],
        "ratio": [
          0.8,
          1.2
        ],
        "componentPurity": 0.9,
        "precision": {
          "coreRadius": 13
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "crossing-split",
        "x": 480,
        "y": 345,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "red-mix",
        "x": 464,
        "y": 504,
        "a": -1.0103964533424723,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "blue-mix",
        "x": 496,
        "y": 171,
        "a": -1.9457723383642633,
        "placed": true
      }
    ],
    "revision": "cinematic-216-1",
    "displayNumber": 256,
    "puzzleSourceNumber": 256,
    "nameTh": "เก็บสองทางตรง ผสมทางแยก",
    "limit": 600,
    "training": false,
    "fixed": [],
    "requiredFixedIds": [],
    "requiredControlIds": [],
    "designChanges": [
      "keep-red-blue-through-branches-while-recombining-both-reflections",
      "use-one-splitter-in-opposite-directions-for-three-outputs"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "route-extended",
        "receivers": 2,
        "controls": []
      },
      {
        "actionIndex": 1,
        "kind": "route-extended",
        "receivers": 2,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ]
  }
,
  {
    "name": "The Screen Must Pass Both",
    "source": {
      "x": 125,
      "y": 275,
      "a": 0,
      "bandpass": 470
    },
    "extraSources": [
      {
        "x": 227,
        "y": 569,
        "a": -1.5707963267948966,
        "bandpass": 650
      }
    ],
    "walls": [
      {
        "id": "far-baffle",
        "x": 741,
        "y": 246,
        "w": 16,
        "h": 71
      },
      {
        "id": "near-baffle",
        "x": 152,
        "y": 419,
        "w": 18,
        "h": 69
      },
      {
        "id": "route-divider",
        "x": 101,
        "y": 347,
        "w": 530,
        "h": 18
      },
      {
        "id": "lower-seam",
        "x": 493,
        "y": 504,
        "w": 82,
        "h": 18
      }
    ],
    "controls": [
      {
        "id": "two-pass-screen",
        "label": "TWO-PASS SCREEN",
        "kind": "rail",
        "initial": 0,
        "answer": 2,
        "stops": [
          {
            "x": 379,
            "y": 340
          },
          {
            "x": 379,
            "y": 375
          },
          {
            "x": 379,
            "y": 420
          }
        ],
        "size": {
          "w": 24,
          "h": 380
        },
        "holes": [
          {
            "x": -12,
            "y": -155,
            "w": 24,
            "h": 20
          },
          {
            "x": -12,
            "y": -75,
            "w": 24,
            "h": 20
          },
          {
            "x": -12,
            "y": 35,
            "w": 24,
            "h": 20
          },
          {
            "x": -12,
            "y": 81,
            "w": 24,
            "h": 18
          }
        ]
      }
    ],
    "solution": [
      {
        "id": "far-bend",
        "type": "mirror",
        "x": 658,
        "y": 275,
        "a": -0.7853981633974483,
        "halfLength": 34,
        "placed": true
      },
      {
        "id": "return-bend",
        "type": "mirror",
        "x": 658,
        "y": 465,
        "a": 0.7853981633974483,
        "halfLength": 34,
        "placed": true
      }
    ],
    "requiredTypes": [],
    "requiredControlIds": [
      "two-pass-screen"
    ],
    "targets": [
      {
        "id": "mix-home",
        "x": 227,
        "y": 465,
        "r": 23,
        "mode": "mixed",
        "minReflections": 0,
        "components": [
          {
            "nm": 650,
            "halfWidth": 12,
            "minEnergy": 8
          },
          {
            "nm": 470,
            "halfWidth": 12,
            "minEnergy": 8
          }
        ],
        "ratio": [
          0.8,
          1.25
        ],
        "componentPurity": 0.9,
        "precision": {
          "coreRadius": 16
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "far-bend",
        "type": "mirror",
        "x": 658,
        "y": 275,
        "a": -0.7853981633974483,
        "halfLength": 34,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "return-bend",
        "type": "mirror",
        "x": 658,
        "y": 465,
        "a": 0.7853981633974483,
        "halfLength": 34,
        "placed": true
      },
      {
        "kind": "control",
        "id": "two-pass-screen",
        "value": 2
      }
    ],
    "revision": "cinematic-216-1",
    "displayNumber": 257,
    "puzzleSourceNumber": 257,
    "nameTh": "ม่านเดียวต้องเปิดทั้งขาไปและกลับ",
    "limit": 600,
    "training": false,
    "fixed": [],
    "requiredFixedIds": [],
    "designChanges": [
      "one-screen-three-detents-two-different-crossings",
      "two-blue-reflections-return-to-an-independent-red-mix"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      },
      {
        "actionIndex": 1,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ]
  }
,
  {
    "name": "Share Green, Keep Two Recipes",
    "source": {
      "x": 111,
      "y": 348,
      "a": 0,
      "bandpass": 530
    },
    "extraSources": [
      {
        "x": 833,
        "y": 193,
        "a": 3.141592653589793,
        "bandpass": 650
      },
      {
        "x": 675,
        "y": 577,
        "a": -1.5707963267948966,
        "bandpass": 470
      }
    ],
    "walls": [
      {
        "id": "north-divider",
        "x": 599,
        "y": 244,
        "w": 99,
        "h": 19
      },
      {
        "id": "center-island",
        "x": 543,
        "y": 405,
        "w": 70,
        "h": 39
      },
      {
        "id": "south-baffle",
        "x": 557,
        "y": 551,
        "w": 18,
        "h": 49
      },
      {
        "id": "east-baffle",
        "x": 792,
        "y": 321,
        "w": 18,
        "h": 56
      }
    ],
    "controls": [],
    "solution": [
      {
        "id": "green-split",
        "type": "beamSplitter",
        "x": 456,
        "y": 348,
        "a": -0.7853981633974483,
        "halfLength": 39,
        "placed": true
      },
      {
        "id": "upper-turn",
        "type": "mirror",
        "x": 740,
        "y": 348,
        "a": 0.7853981633974483,
        "halfLength": 33,
        "placed": true
      },
      {
        "id": "lower-turn",
        "type": "mirror",
        "x": 456,
        "y": 505,
        "a": -0.7853981633974483,
        "halfLength": 33,
        "placed": true
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "red-green",
        "x": 740,
        "y": 193,
        "r": 22,
        "mode": "mixed",
        "minReflections": 0,
        "components": [
          {
            "nm": 650,
            "halfWidth": 12,
            "minEnergy": 8
          },
          {
            "nm": 530,
            "halfWidth": 12,
            "minEnergy": 6
          }
        ],
        "ratio": [
          1.7,
          2.5
        ],
        "componentPurity": 0.9,
        "precision": {
          "coreRadius": 16
        }
      },
      {
        "id": "blue-green",
        "x": 675,
        "y": 505,
        "r": 22,
        "mode": "mixed",
        "minReflections": 0,
        "components": [
          {
            "nm": 470,
            "halfWidth": 12,
            "minEnergy": 8
          },
          {
            "nm": 530,
            "halfWidth": 12,
            "minEnergy": 6
          }
        ],
        "ratio": [
          1.7,
          2.5
        ],
        "componentPurity": 0.9,
        "precision": {
          "coreRadius": 16
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "green-split",
        "x": 456,
        "y": 348,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "upper-turn",
        "x": 740,
        "y": 348,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "lower-turn",
        "x": 456,
        "y": 505,
        "a": -0.7853981633974483,
        "placed": true
      }
    ],
    "revision": "cinematic-216-1",
    "displayNumber": 258,
    "puzzleSourceNumber": 258,
    "nameTh": "แบ่งเขียวผสมสองสูตร",
    "limit": 600,
    "training": false,
    "fixed": [],
    "requiredFixedIds": [],
    "requiredControlIds": [],
    "designChanges": [
      "split-a-shared-green-feed-between-two-different-mixes",
      "preserve-a-two-to-one-color-to-green-ratio-in-both-receivers"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      },
      {
        "actionIndex": 1,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ]
  }
,
  {
    "name": "Remember Red, Hold Blue",
    "source": {
      "x": 126,
      "y": 315,
      "a": 0,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 493,
        "y": 506,
        "a": -1.5707963267948966,
        "bandpass": 470
      },
      {
        "x": 119,
        "y": 586,
        "a": 0,
        "bandpass": 530
      },
      {
        "x": 125,
        "y": 553,
        "a": 0,
        "bandpass": 590
      }
    ],
    "walls": [
      {
        "id": "key-side",
        "x": 394,
        "y": 385,
        "w": 16,
        "h": 99
      },
      {
        "id": "eye-side",
        "x": 594,
        "y": 382,
        "w": 88,
        "h": 16
      },
      {
        "id": "top-seam",
        "x": 459,
        "y": 187,
        "w": 79,
        "h": 17
      },
      {
        "id": "separate-amber",
        "x": 317,
        "y": 523,
        "w": 189,
        "h": 12
      }
    ],
    "controls": [
      {
        "id": "red-memory",
        "label": "RED MEMORY",
        "kind": "latch",
        "initial": 0,
        "answer": 1,
        "sensor": {
          "id": "red-eye",
          "x": 460,
          "y": 454,
          "i": 0,
          "r": 16,
          "minReflections": 1,
          "precision": {
            "coreRadius": 12,
            "purity": 0.9,
            "minEnergy": 3,
            "minBandEnergy": 2
          }
        },
        "door": {
          "wall": {
            "id": "memory-door",
            "x": 563,
            "y": 529,
            "w": 18,
            "h": 82
          },
          "center": {
            "x": 572,
            "y": 570
          }
        }
      },
      {
        "id": "blue-green-live",
        "label": "BLUE + GREEN GATE",
        "kind": "dual",
        "initial": 0,
        "answer": 1,
        "sensors": [
          {
            "id": "blue-eye",
            "x": 733,
            "y": 312,
            "i": 3,
            "r": 16,
            "minReflections": 1,
            "precision": {
              "coreRadius": 12,
              "purity": 0.9,
              "minEnergy": 3,
              "minBandEnergy": 2
            }
          },
          {
            "id": "green-eye",
            "x": 632,
            "y": 586,
            "i": 2,
            "r": 16,
            "minReflections": 0,
            "precision": {
              "coreRadius": 12,
              "purity": 0.9,
              "minEnergy": 3,
              "minBandEnergy": 2
            }
          }
        ],
        "door": {
          "wall": {
            "id": "live-door",
            "x": 686,
            "y": 529,
            "w": 18,
            "h": 77
          },
          "center": {
            "x": 695,
            "y": 567.5
          }
        }
      },
      {
        "id": "amber-screen",
        "label": "AMBER SCREEN",
        "kind": "rail",
        "initial": 0,
        "answer": 1,
        "stops": [
          {
            "x": 755,
            "y": 553
          },
          {
            "x": 755,
            "y": 485
          }
        ],
        "size": {
          "w": 18,
          "h": 47
        }
      }
    ],
    "solution": [
      {
        "id": "handoff-mirror",
        "type": "mirror",
        "x": 475,
        "y": 330,
        "a": 0.7853981633974483,
        "halfLength": 36,
        "placed": true
      }
    ],
    "requiredTypes": [],
    "requiredControlIds": [
      "red-memory",
      "blue-green-live",
      "amber-screen"
    ],
    "targets": [
      {
        "id": "amber-exit",
        "x": 837,
        "y": 553,
        "i": 1,
        "r": 20,
        "minReflections": 0,
        "precision": {
          "coreRadius": 16,
          "purity": 0.9,
          "minEnergy": 3,
          "minBandEnergy": 2
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "handoff-mirror",
        "type": "mirror",
        "x": 475,
        "y": 330,
        "a": -0.7853981633974483,
        "halfLength": 36,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "handoff-mirror",
        "type": "mirror",
        "x": 475,
        "y": 330,
        "a": 0.7853981633974483,
        "halfLength": 36,
        "placed": true
      },
      {
        "kind": "control",
        "id": "amber-screen",
        "value": 1
      }
    ],
    "revision": "cinematic-216-1",
    "displayNumber": 259,
    "puzzleSourceNumber": 259,
    "nameTh": "จำแดงไว้ ให้สีน้ำเงินค้าง",
    "limit": 600,
    "training": false,
    "fixed": [],
    "requiredFixedIds": [],
    "designChanges": [
      "turn-one-mirror-between-a-stored-red-key-and-live-blue-eye",
      "stored-key-releases-green-eye-and-a-separate-amber-lane"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "red-memory"
        ]
      },
      {
        "actionIndex": 1,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "blue-green-live"
        ]
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ]
  }
,
  {
    "name": "Let the Other Color Through",
    "source": {
      "x": 122,
      "y": 287,
      "a": 0,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 846,
        "y": 313,
        "a": 3.141592653589793,
        "bandpass": 470
      }
    ],
    "walls": [
      {
        "id": "left-cap",
        "x": 230,
        "y": 192,
        "w": 18,
        "h": 61
      },
      {
        "id": "red-guide",
        "x": 479,
        "y": 351,
        "w": 17,
        "h": 91
      },
      {
        "id": "far-cap",
        "x": 636,
        "y": 409,
        "w": 74,
        "h": 17
      },
      {
        "id": "lower-cap",
        "x": 339,
        "y": 541,
        "w": 91,
        "h": 17
      }
    ],
    "controls": [],
    "solution": [
      {
        "id": "red-coat",
        "type": "redDichroic",
        "x": 548,
        "y": 287,
        "a": -0.7853981633974483,
        "halfLength": 44,
        "placed": true
      },
      {
        "id": "blue-coat",
        "type": "blueDichroic",
        "x": 350,
        "y": 287,
        "a": -0.7853981633974483,
        "halfLength": 44,
        "placed": true
      },
      {
        "id": "red-return",
        "type": "mirror",
        "x": 548,
        "y": 499,
        "a": 0.7853981633974483,
        "halfLength": 34,
        "placed": true
      }
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "blue-branch",
        "x": 376,
        "y": 152,
        "i": 3,
        "r": 20,
        "minReflections": 1,
        "precision": {
          "coreRadius": 15,
          "purity": 0.9,
          "minEnergy": 3,
          "minBandEnergy": 2
        }
      },
      {
        "id": "red-return-end",
        "x": 232,
        "y": 499,
        "i": 0,
        "r": 20,
        "minReflections": 2,
        "precision": {
          "coreRadius": 15,
          "purity": 0.9,
          "minEnergy": 3,
          "minBandEnergy": 2
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "blue-coat",
        "x": 350,
        "y": 287,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "red-coat",
        "x": 548,
        "y": 287,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "red-return",
        "x": 548,
        "y": 499,
        "a": 0.7853981633974483,
        "placed": true
      }
    ],
    "revision": "cinematic-216-1",
    "displayNumber": 260,
    "puzzleSourceNumber": 260,
    "nameTh": "ให้สีอีกฝั่งผ่านกระจก",
    "limit": 600,
    "training": false,
    "fixed": [],
    "requiredFixedIds": [],
    "requiredControlIds": [],
    "designChanges": [
      "opposed-beams-each-cross-one-coating-and-reflect-from-the-other",
      "return-red-after-a-second-reflection-without-blocking-blue"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": []
      },
      {
        "actionIndex": 1,
        "kind": "route-extended",
        "receivers": 1,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ]
  }
,
  {
    "name": "Both Lamps Stay on Duty",
    "source": {
      "x": 108,
      "y": 212,
      "a": 0,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 857,
        "y": 373,
        "a": 3.141592653589793,
        "bandpass": 470
      },
      {
        "x": 106,
        "y": 540,
        "a": 0,
        "bandpass": 590
      }
    ],
    "walls": [
      {
        "id": "amber-upper",
        "x": 689,
        "y": 454,
        "w": 18,
        "h": 60
      },
      {
        "id": "amber-lower",
        "x": 689,
        "y": 566,
        "w": 18,
        "h": 37
      },
      {
        "id": "red-decoy-stop",
        "x": 285,
        "y": 122,
        "w": 18,
        "h": 52
      },
      {
        "id": "blue-decoy-stop",
        "x": 691,
        "y": 280,
        "w": 18,
        "h": 55
      }
    ],
    "controls": [
      {
        "id": "red-lamp",
        "kind": "source",
        "sourceIndex": 0,
        "angles": [
          -0.32,
          0
        ],
        "initial": 0,
        "answer": 1,
        "label": "RED LAMP"
      },
      {
        "id": "blue-lamp",
        "kind": "source",
        "sourceIndex": 1,
        "angles": [
          3.451592653589793,
          3.141592653589793
        ],
        "initial": 0,
        "answer": 1,
        "label": "BLUE LAMP"
      },
      {
        "id": "shared-live",
        "kind": "dual",
        "initial": 0,
        "answer": 1,
        "door": {
          "wall": {
            "id": "amber-live-door",
            "x": 689,
            "y": 514,
            "w": 18,
            "h": 52
          },
          "center": {
            "x": 698,
            "y": 540
          }
        },
        "sensors": [
          {
            "id": "red-eye",
            "x": 352,
            "y": 310,
            "i": 0,
            "r": 21,
            "minReflections": 1,
            "precision": {
              "coreRadius": 16,
              "purity": 0.86,
              "minEnergy": 3,
              "minBandEnergy": 2
            }
          },
          {
            "id": "blue-eye",
            "x": 567,
            "y": 477,
            "i": 3,
            "r": 21,
            "minReflections": 1,
            "precision": {
              "coreRadius": 16,
              "purity": 0.86,
              "minEnergy": 3,
              "minBandEnergy": 2
            }
          }
        ],
        "label": "RED + BLUE GATE"
      }
    ],
    "solution": [
      {
        "id": "red-branch",
        "type": "beamSplitter",
        "x": 352,
        "y": 212,
        "a": -0.7853981633974483,
        "halfLength": 35,
        "placed": true
      },
      {
        "id": "blue-branch",
        "type": "beamSplitter",
        "x": 567,
        "y": 373,
        "a": 0.7853981633974483,
        "halfLength": 35,
        "placed": true
      }
    ],
    "requiredTypes": [],
    "requiredControlIds": [
      "red-lamp",
      "blue-lamp",
      "shared-live"
    ],
    "targets": [
      {
        "id": "red-through",
        "x": 798,
        "y": 212,
        "i": 0,
        "r": 21,
        "minReflections": 0,
        "precision": {
          "coreRadius": 16,
          "purity": 0.86,
          "minEnergy": 3,
          "minBandEnergy": 2
        }
      },
      {
        "id": "blue-through",
        "x": 173,
        "y": 373,
        "i": 3,
        "r": 21,
        "minReflections": 0,
        "precision": {
          "coreRadius": 16,
          "purity": 0.86,
          "minEnergy": 3,
          "minBandEnergy": 2
        }
      },
      {
        "id": "amber-exit",
        "x": 807,
        "y": 540,
        "i": 1,
        "r": 21,
        "minReflections": 0,
        "precision": {
          "coreRadius": 16,
          "purity": 0.86,
          "minEnergy": 3,
          "minBandEnergy": 2
        }
      }
    ],
    "actions": [
      {
        "kind": "control",
        "id": "red-lamp",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "red-branch",
        "x": 352,
        "y": 212,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "control",
        "id": "blue-lamp",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "blue-branch",
        "x": 567,
        "y": 373,
        "a": 0.7853981633974483,
        "placed": true
      }
    ],
    "displayNumber": 261,
    "puzzleSourceNumber": 261,
    "revision": "cinematic-216-1",
    "nameTh": "โคมทั้งสองต้องทำงานต่อ",
    "limit": 600,
    "training": false,
    "fixed": [],
    "requiredFixedIds": [],
    "designChanges": [
      "aim-two-lamps-to-feed-straight-receivers-and-independent-live-eyes",
      "keep-both-live-eyes-powered-to-release-amber"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": []
      },
      {
        "actionIndex": 2,
        "kind": "receiver-lit",
        "receivers": 2,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      2
    ]
  }
,
  {
    "name": "Two Channels for One Rainbow",
    "source": {
      "x": 65,
      "y": 128,
      "a": 0.7806588623879818
    },
    "controls": [
      {
        "id": "red-channel",
        "kind": "tunnel",
        "anchor": {
          "x": 701,
          "y": 366.29461332439496
        },
        "a": 1.5987063267948967,
        "initial": 0,
        "answer": 1,
        "length": 59,
        "width": 52,
        "aperture": 25,
        "label": "WARM TUNNEL"
      },
      {
        "id": "violet-channel",
        "kind": "tunnel",
        "anchor": {
          "x": 741,
          "y": 292.6535588689207
        },
        "a": 1.4263963267948965,
        "initial": 0,
        "answer": 1,
        "length": 59,
        "width": 52,
        "aperture": 25,
        "label": "VIOLET TUNNEL"
      }
    ],
    "fixed": [
      {
        "id": "fan-prism",
        "type": "prism",
        "x": 277,
        "y": 338,
        "a": 0.7806588623879818,
        "placed": true,
        "mounted": true
      }
    ],
    "solution": [
      {
        "id": "violet-rise",
        "type": "mirror",
        "x": 826,
        "y": 280.2935314176551,
        "a": 0.7131981633974482,
        "halfLength": 34,
        "placed": true
      }
    ],
    "requiredFixedIds": [
      "fan-prism"
    ],
    "requiredControlIds": [
      "red-channel",
      "violet-channel"
    ],
    "requiredTypes": [],
    "walls": [
      {
        "id": "middle-sill",
        "x": 787,
        "y": 317,
        "w": 43,
        "h": 10
      },
      {
        "id": "cool-backstop",
        "x": 879,
        "y": 253,
        "w": 16,
        "h": 54
      }
    ],
    "targets": [
      {
        "id": "red-straight",
        "x": 872,
        "y": 371.0684629476284,
        "i": 0,
        "r": 12,
        "minReflections": 0,
        "precision": {
          "coreRadius": 9,
          "purity": 0.55,
          "nominalWindow": 14,
          "centroidTolerance": 12,
          "minEnergy": 1.2,
          "minBandEnergy": 0.42
        }
      },
      {
        "id": "violet-rise-exit",
        "x": 826,
        "y": 147,
        "i": 4,
        "r": 12,
        "minReflections": 1,
        "precision": {
          "coreRadius": 9,
          "purity": 0.55,
          "nominalWindow": 14,
          "centroidTolerance": 12,
          "minEnergy": 1.2,
          "minBandEnergy": 0.42
        }
      }
    ],
    "actions": [
      {
        "kind": "control",
        "id": "red-channel",
        "value": 1
      },
      {
        "kind": "control",
        "id": "violet-channel",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "violet-rise",
        "x": 826,
        "y": 280.2935314176551,
        "a": 0.7131981633974482,
        "placed": true
      }
    ],
    "displayNumber": 262,
    "puzzleSourceNumber": 262,
    "revision": "cinematic-216-1",
    "nameTh": "สองอุโมงค์จากรุ้งเดียว",
    "limit": 600,
    "training": false,
    "designChanges": [
      "route-two-parts-of-one-fixed-prism-fan-through-independent-turning-tunnels",
      "use-a-separate-turn-to-send-violet-to-a-raised-receiver"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": [
          "red-channel"
        ]
      },
      {
        "actionIndex": 2,
        "kind": "receiver-lit",
        "receivers": 2,
        "controls": [
          "violet-channel"
        ]
      }
    ],
    "cinematicTurningPoints": [
      0,
      2
    ]
  }
,
  {
    "name": "The Weight Has Another Job",
    "source": {
      "x": 102,
      "y": 300,
      "bandpass": 650,
      "a": 0
    },
    "extraSources": [
      {
        "x": 104,
        "y": 508,
        "bandpass": 470,
        "a": 0
      }
    ],
    "walls": [
      {
        "id": "red-key-left-guide",
        "x": 35,
        "y": 212,
        "w": 304,
        "h": 18
      },
      {
        "id": "red-key-right-guide",
        "x": 391,
        "y": 212,
        "w": 534,
        "h": 18
      },
      {
        "id": "red-latch-top",
        "x": 688,
        "y": 227,
        "w": 18,
        "h": 46
      },
      {
        "id": "red-latch-bottom",
        "x": 688,
        "y": 327,
        "w": 18,
        "h": 52
      }
    ],
    "controls": [
      {
        "id": "one-weight",
        "kind": "weight",
        "stops": [
          {
            "x": 188,
            "y": 413
          },
          {
            "x": 289,
            "y": 413
          },
          {
            "x": 388,
            "y": 413
          }
        ],
        "initial": 1,
        "answer": 2,
        "plates": [
          {
            "stop": 0,
            "door": {
              "wall": {
                "id": "key-supply-door",
                "x": 339,
                "y": 212,
                "w": 52,
                "h": 18
              },
              "center": {
                "x": 365,
                "y": 221
              }
            }
          },
          {
            "stop": 2,
            "door": {
              "wall": {
                "id": "blue-plate-door",
                "x": 505,
                "y": 484,
                "w": 18,
                "h": 48
              },
              "center": {
                "x": 514,
                "y": 508
              }
            }
          }
        ],
        "label": "COUNTERWEIGHT"
      },
      {
        "id": "remember-red",
        "kind": "latch",
        "initial": 0,
        "answer": 1,
        "door": {
          "wall": {
            "id": "latched-red-door",
            "x": 688,
            "y": 273,
            "w": 18,
            "h": 54
          },
          "center": {
            "x": 697,
            "y": 300
          }
        },
        "sensor": {
          "id": "red-key",
          "x": 365,
          "y": 152,
          "i": 0,
          "r": 22,
          "minReflections": 1,
          "precision": {
            "coreRadius": 18,
            "purity": 0.88,
            "minEnergy": 3,
            "minBandEnergy": 2
          }
        },
        "label": "RED LATCH"
      },
      {
        "id": "red-window",
        "kind": "rail",
        "stops": [
          {
            "x": 540,
            "y": 300
          },
          {
            "x": 540,
            "y": 363
          }
        ],
        "initial": 0,
        "answer": 1,
        "size": {
          "w": 24,
          "h": 160
        },
        "holes": [
          {
            "x": -12,
            "y": -76,
            "w": 24,
            "h": 26
          }
        ],
        "label": "RED WINDOW"
      }
    ],
    "solution": [
      {
        "id": "return-proof-split",
        "type": "beamSplitter",
        "x": 365,
        "y": 300,
        "a": 0.7853981633974483,
        "halfLength": 34,
        "placed": true
      }
    ],
    "requiredControlIds": [
      "one-weight",
      "remember-red",
      "red-window"
    ],
    "requiredTypes": [],
    "targets": [
      {
        "id": "latched-red-exit",
        "x": 824,
        "y": 300,
        "i": 0,
        "r": 22,
        "minReflections": 0,
        "precision": {
          "coreRadius": 18,
          "purity": 0.88,
          "minEnergy": 3,
          "minBandEnergy": 2
        }
      },
      {
        "id": "blue-exit",
        "x": 805,
        "y": 508,
        "i": 3,
        "r": 22,
        "minReflections": 0,
        "precision": {
          "coreRadius": 18,
          "purity": 0.88,
          "minEnergy": 3,
          "minBandEnergy": 2
        }
      }
    ],
    "actions": [
      {
        "kind": "control",
        "id": "one-weight",
        "value": 0
      },
      {
        "kind": "optic",
        "id": "return-proof-split",
        "x": 365,
        "y": 300,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "control",
        "id": "one-weight",
        "value": 2
      },
      {
        "kind": "control",
        "id": "red-window",
        "value": 1
      }
    ],
    "displayNumber": 263,
    "puzzleSourceNumber": 263,
    "revision": "cinematic-216-1",
    "nameTh": "ตุ้มน้ำหนักทำงานสองหน้าที่",
    "limit": 600,
    "training": false,
    "designChanges": [
      "use-the-red-key-plate-before-reusing-weight-for-blue",
      "open-an-independent-red-shutter-with-no-required-timing"
    ],
    "physicalBeats": [
      {
        "actionIndex": 1,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "remember-red"
        ]
      },
      {
        "actionIndex": 2,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": [
          "one-weight"
        ]
      },
      {
        "actionIndex": 3,
        "kind": "receiver-lit",
        "receivers": 2,
        "controls": [
          "red-window"
        ]
      }
    ],
    "cinematicTurningPoints": [
      1,
      3
    ]
  }
,
  {
    "name": "Cool Keys, Warm Exit",
    "source": {
      "x": 105,
      "y": 305,
      "a": 0
    },
    "extraSources": [
      {
        "x": 641,
        "y": 550,
        "a": -1.5707963267948966,
        "bandpass": 650
      }
    ],
    "walls": [
      {
        "id": "white-backstop",
        "x": 673,
        "y": 258,
        "w": 20,
        "h": 83
      },
      {
        "id": "red-upper-guide",
        "x": 738,
        "y": 340,
        "w": 18,
        "h": 41
      },
      {
        "id": "red-lower-guide",
        "x": 738,
        "y": 429,
        "w": 18,
        "h": 89
      },
      {
        "id": "red-upward-stop",
        "x": 600,
        "y": 347,
        "w": 86,
        "h": 15
      }
    ],
    "controls": [
      {
        "kind": "dual",
        "id": "cool-keys",
        "label": "BLUE + GREEN",
        "initial": 0,
        "answer": 1,
        "door": {
          "wall": {
            "id": "red-exit-door",
            "x": 738,
            "y": 381,
            "w": 18,
            "h": 48
          },
          "center": {
            "x": 747,
            "y": 405
          }
        },
        "sensors": [
          {
            "id": "blue-eye",
            "x": 310,
            "y": 148,
            "i": 3,
            "r": 22,
            "minReflections": 1,
            "precision": {
              "coreRadius": 17,
              "minEnergy": 2,
              "minBandEnergy": 1.4,
              "purity": 0.91
            }
          },
          {
            "id": "green-eye",
            "x": 520,
            "y": 480,
            "i": 2,
            "r": 22,
            "minReflections": 1,
            "precision": {
              "coreRadius": 17,
              "minEnergy": 2,
              "minBandEnergy": 1.4,
              "purity": 0.91
            }
          }
        ]
      }
    ],
    "solution": [
      {
        "id": "blue-picker",
        "type": "blueDichroic",
        "x": 310,
        "y": 305,
        "a": 0.7853981633974483,
        "halfLength": 34,
        "placed": true
      },
      {
        "id": "green-picker",
        "type": "greenDichroic",
        "x": 520,
        "y": 305,
        "a": -0.7853981633974483,
        "halfLength": 34,
        "placed": true
      },
      {
        "id": "red-exit-mirror",
        "type": "mirror",
        "x": 641,
        "y": 405,
        "a": 0.7853981633974483,
        "halfLength": 34,
        "placed": true
      }
    ],
    "targets": [
      {
        "id": "red-exit",
        "x": 844,
        "y": 405,
        "i": 0,
        "r": 22,
        "minReflections": 1,
        "precision": {
          "coreRadius": 17,
          "minEnergy": 2,
          "minBandEnergy": 1.4,
          "purity": 0.91
        }
      }
    ],
    "requiredTypes": [],
    "requiredControlIds": [
      "cool-keys"
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "blue-picker",
        "x": 310,
        "y": 305,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "green-picker",
        "x": 520,
        "y": 305,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "red-exit-mirror",
        "x": 641,
        "y": 405,
        "a": 0.7853981633974483,
        "placed": true
      }
    ],
    "displayNumber": 264,
    "puzzleSourceNumber": 264,
    "revision": "cinematic-216-1",
    "nameTh": "กุญแจสีเย็น ทางออกสีแดง",
    "limit": 600,
    "training": false,
    "designChanges": [
      "extract-blue-and-green-from-one-white-beam-with-coatings",
      "keep-both-cool-eyes-live-for-a-separate-red-exit"
    ],
    "physicalBeats": [
      {
        "actionIndex": 1,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "cool-keys"
        ]
      },
      {
        "actionIndex": 2,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      1,
      2
    ]
  }
,
  {
    "name": "Remember Up, Focus Across",
    "source": {
      "x": 110,
      "y": 325,
      "a": 0,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 110,
        "y": 375,
        "a": 0,
        "bandpass": 650
      },
      {
        "x": 112,
        "y": 512,
        "a": 0,
        "bandpass": 530
      }
    ],
    "walls": [
      {
        "id": "upper-key-guide-left",
        "x": 35,
        "y": 262,
        "w": 487,
        "h": 18
      },
      {
        "id": "upper-key-guide-right",
        "x": 568,
        "y": 262,
        "w": 357,
        "h": 18
      },
      {
        "id": "red-lock-upper",
        "x": 585,
        "y": 302,
        "w": 18,
        "h": 18
      },
      {
        "id": "red-lock-lower",
        "x": 585,
        "y": 380,
        "w": 18,
        "h": 109
      }
    ],
    "controls": [
      {
        "id": "turning-channel",
        "kind": "tunnel",
        "anchor": {
          "x": 545,
          "y": 350
        },
        "initial": 0,
        "answer": 1,
        "length": 76,
        "width": 72,
        "aperture": 46,
        "a": 1.5707963267948966,
        "label": "TURNING TUNNEL"
      },
      {
        "id": "green-store",
        "kind": "latch",
        "initial": 0,
        "answer": 1,
        "sensor": {
          "id": "green-key",
          "x": 545,
          "y": 180,
          "i": 2,
          "r": 24,
          "minReflections": 1,
          "precision": {
            "coreRadius": 21,
            "minEnergy": 3,
            "minBandEnergy": 2,
            "purity": 0.9
          }
        },
        "door": {
          "wall": {
            "id": "red-lock",
            "x": 585,
            "y": 320,
            "w": 18,
            "h": 60
          },
          "center": {
            "x": 594,
            "y": 350
          }
        },
        "label": "GREEN LATCH"
      }
    ],
    "solution": [
      {
        "id": "key-mirror",
        "type": "mirror",
        "x": 545,
        "y": 512,
        "a": 0.7853981633974483,
        "halfLength": 34,
        "placed": true
      },
      {
        "id": "red-lens",
        "type": "convexLens",
        "x": 420,
        "y": 350,
        "a": 0,
        "placed": true
      }
    ],
    "targets": [
      {
        "id": "red-exit",
        "x": 668,
        "y": 350,
        "i": 0,
        "r": 40,
        "minReflections": 0,
        "precision": {
          "coreRadius": 37,
          "minEnergy": 27,
          "minBandEnergy": 24,
          "purity": 0.9
        }
      }
    ],
    "requiredTypes": [],
    "requiredControlIds": [
      "turning-channel",
      "green-store"
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "key-mirror",
        "x": 545,
        "y": 512,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "control",
        "id": "turning-channel",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "red-lens",
        "x": 420,
        "y": 350,
        "a": 0,
        "placed": true
      }
    ],
    "displayNumber": 265,
    "puzzleSourceNumber": 265,
    "revision": "cinematic-216-1",
    "nameTh": "จำกุญแจด้านบน รวมแสงข้ามช่อง",
    "limit": 600,
    "training": false,
    "designChanges": [
      "save-green-through-one-vertical-tunnel-then-rotate-it-across",
      "focus-two-red-beams-through-the-same-aperture"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "green-store"
        ]
      },
      {
        "actionIndex": 2,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      2
    ]
  }
,
  {
    "name": "One Eye Needs Two",
    "source": {
      "x": 110,
      "y": 186,
      "a": 0,
      "bandpass": 470
    },
    "extraSources": [
      {
        "x": 110,
        "y": 244,
        "a": 0,
        "bandpass": 470
      },
      {
        "x": 112,
        "y": 380,
        "a": 0,
        "bandpass": 590
      },
      {
        "x": 640,
        "y": 570,
        "a": -1.5707963267948966,
        "bandpass": 530
      }
    ],
    "walls": [
      {
        "id": "green-upper-guide",
        "x": 733,
        "y": 449,
        "w": 18,
        "h": 29
      },
      {
        "id": "green-lower-guide",
        "x": 733,
        "y": 532,
        "w": 18,
        "h": 62
      },
      {
        "id": "green-backstop",
        "x": 604,
        "y": 439,
        "w": 76,
        "h": 15
      }
    ],
    "controls": [
      {
        "id": "amber-slot",
        "kind": "rail",
        "stops": [
          {
            "x": 380,
            "y": 395
          },
          {
            "x": 380,
            "y": 445
          }
        ],
        "initial": 0,
        "answer": 1,
        "size": {
          "w": 22,
          "h": 180
        },
        "holes": [
          {
            "x": -11,
            "y": -80,
            "w": 22,
            "h": 30
          }
        ],
        "label": "AMBER SHUTTER"
      },
      {
        "id": "two-live-keys",
        "kind": "dual",
        "initial": 0,
        "answer": 1,
        "label": "BLUE + AMBER",
        "door": {
          "wall": {
            "id": "green-door",
            "x": 733,
            "y": 478,
            "w": 18,
            "h": 54
          },
          "center": {
            "x": 742,
            "y": 505
          }
        },
        "sensors": [
          {
            "id": "blue-focus",
            "x": 576,
            "y": 215,
            "i": 3,
            "r": 21,
            "minReflections": 1,
            "precision": {
              "coreRadius": 16,
              "minEnergy": 26,
              "minBandEnergy": 24,
              "purity": 0.9
            }
          },
          {
            "id": "amber-eye",
            "x": 676,
            "y": 380,
            "i": 1,
            "r": 18,
            "minReflections": 0,
            "precision": {
              "coreRadius": 14,
              "minEnergy": 3,
              "minBandEnergy": 2,
              "purity": 0.9
            }
          }
        ]
      }
    ],
    "solution": [
      {
        "id": "blue-return",
        "type": "concaveMirror",
        "x": 652,
        "y": 215,
        "a": 3.141592653589793,
        "placed": true
      },
      {
        "id": "green-turn",
        "type": "mirror",
        "x": 640,
        "y": 505,
        "a": 0.7853981633974483,
        "halfLength": 32,
        "placed": true
      }
    ],
    "targets": [
      {
        "id": "green-exit",
        "x": 850,
        "y": 505,
        "i": 2,
        "r": 21,
        "minReflections": 1,
        "precision": {
          "coreRadius": 16,
          "minEnergy": 3,
          "minBandEnergy": 2,
          "purity": 0.9
        }
      }
    ],
    "requiredTypes": [],
    "requiredControlIds": [
      "amber-slot",
      "two-live-keys"
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "blue-return",
        "x": 652,
        "y": 215,
        "a": 3.141592653589793,
        "placed": true
      },
      {
        "kind": "control",
        "id": "amber-slot",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "green-turn",
        "x": 640,
        "y": 505,
        "a": 0.7853981633974483,
        "placed": true
      }
    ],
    "displayNumber": 266,
    "puzzleSourceNumber": 266,
    "revision": "cinematic-216-1",
    "nameTh": "สองลำแสงเพื่อตาดวงเดียว",
    "limit": 600,
    "training": false,
    "designChanges": [
      "focus-two-blue-beams-to-power-one-live-eye",
      "open-a-separate-amber-route-and-turn-green-through-the-live-gate"
    ],
    "physicalBeats": [
      {
        "actionIndex": 1,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "two-live-keys"
        ]
      },
      {
        "actionIndex": 2,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      1,
      2
    ]
  }
,
  {
    "name": "One Screen, Three Journeys",
    "source": {
      "x": 455,
      "y": 294,
      "a": 0,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 455,
        "y": 331,
        "a": 0,
        "bandpass": 650
      },
      {
        "x": 110,
        "y": 505,
        "a": 0,
        "bandpass": 470
      }
    ],
    "controls": [
      {
        "id": "shared-screen",
        "kind": "rail",
        "initial": 0,
        "answer": 1,
        "stops": [
          {
            "x": 385,
            "y": 317
          },
          {
            "x": 385,
            "y": 365
          }
        ],
        "size": {
          "w": 22,
          "h": 400
        },
        "holes": [
          {
            "x": -11,
            "y": -164,
            "w": 22,
            "h": 44
          },
          {
            "x": -11,
            "y": -109,
            "w": 22,
            "h": 30
          },
          {
            "x": -11,
            "y": -5,
            "w": 22,
            "h": 48
          },
          {
            "x": -11,
            "y": 125,
            "w": 22,
            "h": 30
          }
        ],
        "label": "THREE-LANE SCREEN"
      }
    ],
    "walls": [
      {
        "id": "blue-backstop",
        "x": 550,
        "y": 408,
        "w": 50,
        "h": 15
      }
    ],
    "solution": [
      {
        "id": "red-spread",
        "type": "convexMirror",
        "x": 646,
        "y": 315,
        "a": 3.141592653589793,
        "placed": true
      },
      {
        "id": "blue-fold",
        "type": "mirror",
        "x": 575,
        "y": 505,
        "a": 0.7853981633974483,
        "halfLength": 32,
        "placed": true
      }
    ],
    "targets": [
      {
        "id": "upper-red",
        "x": 205,
        "y": 175,
        "i": 0,
        "r": 32,
        "minReflections": 1,
        "precision": {
          "coreRadius": 26,
          "minEnergy": 3,
          "minBandEnergy": 2,
          "purity": 0.9
        }
      },
      {
        "id": "lower-red",
        "x": 205,
        "y": 421,
        "i": 0,
        "r": 32,
        "minReflections": 1,
        "precision": {
          "coreRadius": 26,
          "minEnergy": 3,
          "minBandEnergy": 2,
          "purity": 0.9
        }
      },
      {
        "id": "blue-end",
        "x": 575,
        "y": 455,
        "i": 3,
        "r": 18,
        "minReflections": 1,
        "precision": {
          "coreRadius": 14,
          "minEnergy": 3,
          "minBandEnergy": 2,
          "purity": 0.9
        }
      }
    ],
    "requiredTypes": [],
    "requiredControlIds": [
      "shared-screen"
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "red-spread",
        "x": 646,
        "y": 315,
        "a": 3.141592653589793,
        "placed": true
      },
      {
        "kind": "control",
        "id": "shared-screen",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "blue-fold",
        "x": 575,
        "y": 505,
        "a": 0.7853981633974483,
        "placed": true
      }
    ],
    "displayNumber": 267,
    "puzzleSourceNumber": 267,
    "revision": "cinematic-216-1",
    "nameTh": "ม่านเดียว สามเส้นทาง",
    "limit": 600,
    "training": false,
    "designChanges": [
      "keep-upper-red-lit-at-either-detent",
      "release-lower-red-and-opposing-blue-at-the-full-detent"
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": []
      },
      {
        "actionIndex": 1,
        "kind": "receiver-lit",
        "receivers": 2,
        "controls": [
          "shared-screen"
        ]
      },
      {
        "actionIndex": 2,
        "kind": "receiver-lit",
        "receivers": 3,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      2
    ]
  }
,
  {
    "name": "Same Colors, Opposite Recipes",
    "source": {
      "x": 118,
      "y": 330,
      "a": 0,
      "bandpass": 650,
      "power": 1
    },
    "extraSources": [
      {
        "x": 420,
        "y": 553,
        "a": -1.5707963267948966,
        "bandpass": 470,
        "power": 1
      },
      {
        "x": 650,
        "y": 549,
        "a": -1.5707963267948966,
        "bandpass": 650,
        "power": 0.5
      },
      {
        "x": 704,
        "y": 202,
        "a": 3.141592653589793,
        "bandpass": 470,
        "power": 0.5
      }
    ],
    "fixed": [],
    "controls": [],
    "walls": [
      {
        "id": "upper-spare-absorber",
        "x": 285,
        "y": 176,
        "w": 24,
        "h": 52
      },
      {
        "id": "right-spare-absorber",
        "x": 628,
        "y": 239,
        "w": 44,
        "h": 17
      }
    ],
    "solution": [
      {
        "id": "base-share",
        "x": 420,
        "y": 330,
        "a": 0.7853981633974483,
        "type": "beamSplitter",
        "placed": true,
        "halfLength": 34
      },
      {
        "id": "red-extra",
        "x": 650,
        "y": 330,
        "a": 0.7853981633974483,
        "type": "beamSplitter",
        "placed": true,
        "halfLength": 34
      },
      {
        "id": "blue-extra",
        "x": 420,
        "y": 202,
        "a": -0.7853981633974483,
        "type": "beamSplitter",
        "placed": true,
        "halfLength": 34
      }
    ],
    "targets": [
      {
        "id": "red-heavy",
        "x": 793,
        "y": 330,
        "r": 29,
        "mode": "mixed",
        "i": 0,
        "minReflections": 0,
        "components": [
          {
            "nm": 650,
            "halfWidth": 12,
            "minEnergy": 3
          },
          {
            "nm": 470,
            "halfWidth": 12,
            "minEnergy": 3
          }
        ],
        "ratio": [
          1.72,
          2.28
        ],
        "componentPurity": 0.91,
        "precision": {
          "coreRadius": 23
        },
        "recipeLabel": "2 RED : 1 BLUE"
      },
      {
        "id": "blue-heavy",
        "x": 420,
        "y": 112,
        "r": 24,
        "mode": "mixed",
        "i": 0,
        "minReflections": 0,
        "components": [
          {
            "nm": 650,
            "halfWidth": 12,
            "minEnergy": 3
          },
          {
            "nm": 470,
            "halfWidth": 12,
            "minEnergy": 3
          }
        ],
        "ratio": [
          0.44,
          0.59
        ],
        "componentPurity": 0.91,
        "precision": {
          "coreRadius": 18
        },
        "recipeLabel": "1 RED : 2 BLUE"
      }
    ],
    "requiredTypes": [],
    "requiredControlIds": [],
    "actions": [
      {
        "id": "base-share",
        "x": 420,
        "y": 330,
        "a": 0.7853981633974483,
        "kind": "optic",
        "placed": true
      },
      {
        "id": "red-extra",
        "x": 650,
        "y": 330,
        "a": 0.7853981633974483,
        "kind": "optic",
        "placed": true
      },
      {
        "id": "blue-extra",
        "x": 420,
        "y": 202,
        "a": -0.7853981633974483,
        "kind": "optic",
        "placed": true
      }
    ],
    "displayNumber": 268,
    "puzzleSourceNumber": 268,
    "revision": "cinematic-216-1",
    "nameTh": "สีเดิม สองสัดส่วน",
    "limit": 600,
    "training": false,
    "designChanges": [
      "Run ordinary splitters in both directions for two opposing ratios."
    ],
    "physicalBeats": [
      {
        "actionIndex": 1,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": []
      },
      {
        "actionIndex": 2,
        "kind": "receiver-lit",
        "receivers": 2,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      1,
      2
    ]
  }
,
  {
    "name": "Choose the Detour",
    "source": {
      "x": 114,
      "y": 300,
      "a": 0,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 829,
        "y": 500,
        "a": 3.141592653589793,
        "bandpass": 470
      }
    ],
    "walls": [
      {
        "id": "red-jamb-north",
        "x": 698,
        "y": 221,
        "w": 18,
        "h": 52
      },
      {
        "id": "red-jamb-south",
        "x": 698,
        "y": 327,
        "w": 18,
        "h": 40
      },
      {
        "id": "red-upper-dump",
        "x": 390,
        "y": 103,
        "w": 70,
        "h": 15
      },
      {
        "id": "end-red-drop",
        "x": 784,
        "y": 337,
        "w": 58,
        "h": 16
      },
      {
        "id": "blue-top-jamb",
        "x": 320,
        "y": 442,
        "w": 18,
        "h": 34
      },
      {
        "id": "blue-bottom-jamb",
        "x": 320,
        "y": 524,
        "w": 18,
        "h": 34
      }
    ],
    "controls": [
      {
        "id": "one-counterweight",
        "kind": "weight",
        "stops": [
          {
            "x": 427,
            "y": 390
          },
          {
            "x": 504,
            "y": 390
          },
          {
            "x": 581,
            "y": 390
          }
        ],
        "initial": 1,
        "answer": 2,
        "plates": [
          {
            "stop": 0,
            "door": {
              "wall": {
                "id": "red-direct-door",
                "x": 698,
                "y": 273,
                "w": 18,
                "h": 54
              },
              "center": {
                "x": 707,
                "y": 300
              }
            },
            "label": "RED"
          },
          {
            "stop": 2,
            "door": {
              "wall": {
                "id": "blue-direct-door",
                "x": 320,
                "y": 476,
                "w": 18,
                "h": 48
              },
              "center": {
                "x": 329,
                "y": 500
              }
            },
            "label": "BLUE"
          }
        ],
        "label": "WEIGHT",
        "stopLabels": ["RED PLATE", "NEUTRAL", "BLUE PLATE"]
      }
    ],
    "solution": [
      {
        "id": "rise",
        "x": 425,
        "y": 300,
        "a": 0.7853981633974483,
        "placed": true,
        "type": "mirror",
        "halfLength": 43
      },
      {
        "id": "overpass",
        "x": 425,
        "y": 167,
        "a": 0.7853981633974483,
        "placed": true,
        "type": "mirror",
        "halfLength": 43
      },
      {
        "id": "return",
        "x": 812,
        "y": 167,
        "a": -0.7853981633974483,
        "placed": true,
        "type": "mirror",
        "halfLength": 43
      }
    ],
    "targets": [
      {
        "id": "red-receiver",
        "x": 812,
        "y": 300,
        "i": 0,
        "r": 30,
        "minReflections": 0,
        "precision": {
          "coreRadius": 25,
          "purity": 0.9,
          "minEnergy": 3,
          "minBandEnergy": 2
        }
      },
      {
        "id": "blue-receiver",
        "x": 169,
        "y": 500,
        "i": 3,
        "r": 30,
        "minReflections": 0,
        "precision": {
          "coreRadius": 25,
          "purity": 0.9,
          "minEnergy": 3,
          "minBandEnergy": 2
        }
      }
    ],
    "requiredTypes": [],
    "requiredControlIds": [
      "one-counterweight"
    ],
    "actions": [
      {
        "kind": "control",
        "id": "one-counterweight",
        "value": 2
      },
      {
        "id": "rise",
        "x": 425,
        "y": 300,
        "a": 0.7853981633974483,
        "kind": "optic",
        "placed": true
      },
      {
        "id": "overpass",
        "x": 425,
        "y": 167,
        "a": 0.7853981633974483,
        "kind": "optic",
        "placed": true
      },
      {
        "id": "return",
        "x": 812,
        "y": 167,
        "a": -0.7853981633974483,
        "kind": "optic",
        "placed": true
      }
    ],
    "displayNumber": 269,
    "puzzleSourceNumber": 269,
    "revision": "cinematic-216-1",
    "nameTh": "เลือกทางอ้อม",
    "limit": 600,
    "training": false,
    "designChanges": [
      "Choose one live plate and use three mirrors to build the other route.",
      "The alternate plate uses spatially distinct placements for the same tool inventory."
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": [
          "one-counterweight"
        ]
      },
      {
        "actionIndex": 3,
        "kind": "receiver-lit",
        "receivers": 2,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      3
    ]
  }
,
  {
    "name": "Release the Mirror After the Mix",
    "nameTh": "ย้ายกระจกหลังผสมแสง",
    "source": {
      "x": 114,
      "y": 323,
      "a": 0,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 849,
        "y": 377,
        "a": 3.141592653589793,
        "bandpass": 470
      }
    ],
    "walls": [
      {
        "id": "west-divider",
        "x": 135,
        "y": 345,
        "w": 65,
        "h": 10
      },
      {
        "id": "east-divider",
        "x": 650,
        "y": 345,
        "w": 102,
        "h": 10
      }
    ],
    "fixed": [],
    "controls": [
      {
        "id": "mixed-memory",
        "kind": "latch",
        "initial": 0,
        "answer": 1,
        "sensor": {
          "id": "shared-mix",
          "x": 487,
          "y": 173,
          "r": 35,
          "i": 0,
          "mode": "mixed",
          "minReflections": 0,
          "minSplits": 1,
          "precision": {
            "coreRadius": 31
          },
          "components": [
            {
              "nm": 650,
              "halfWidth": 12,
              "minEnergy": 5
            },
            {
              "nm": 470,
              "halfWidth": 12,
              "minEnergy": 5
            }
          ],
          "ratio": [
            0.8,
            1.26
          ],
          "componentPurity": 0.91,
          "label": "RED + BLUE KEY"
        },
        "door": {
          "wall": {
            "id": "memory-gate",
            "x": 300,
            "y": 356,
            "w": 17,
            "h": 41
          },
          "center": {
            "x": 308.5,
            "y": 376.5
          }
        },
        "doorLabel": "MIX LATCH"
      }
    ],
    "requiredTypes": [],
    "requiredControlIds": ["mixed-memory"],
    "displayNumber": 270,
    "puzzleSourceNumber": 270,
    "revision": "cinematic-216-1",
    "limit": 600,
    "training": false,
    "designChanges": [
      "Counter-propagating, offset beams share one two-sided splitter without interrupting direct output.",
      "The blue return first completes a two-color latch, then the same mirror moves beyond the gate to turn blue into the exit."
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "new-path",
        "receivers": 2,
        "controls": []
      },
      {
        "actionIndex": 2,
        "kind": "gate-opened",
        "receivers": 1,
        "controls": [
          "mixed-memory"
        ]
      },
      {
        "actionIndex": 3,
        "kind": "receiver-lit",
        "receivers": 2,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      2,
      3
    ],
    "solution": [
      {
        "id": "two-sided",
        "x": 460,
        "y": 350,
        "a": 0.7853981633974483,
        "type": "beamSplitter",
        "halfLength": 54,
        "placed": true
      },
      {
        "id": "blue-turn",
        "x": 433,
        "y": 515,
        "a": 2.356194490192345,
        "type": "mirror",
        "halfLength": 33,
        "placed": true
      },
      {
        "id": "blue-rise",
        "x": 236,
        "y": 377,
        "a": 0.7853981633974483,
        "type": "mirror",
        "halfLength": 36,
        "placed": true
      }
    ],
    "targets": [
      {
        "id": "red-direct",
        "x": 792,
        "y": 323,
        "i": 0,
        "r": 24,
        "minReflections": 0,
        "precision": {
          "coreRadius": 21,
          "minEnergy": 4,
          "minBandEnergy": 3,
          "purity": 0.9
        }
      },
      {
        "id": "blue-exit",
        "x": 236,
        "y": 530,
        "i": 3,
        "r": 24,
        "minReflections": 1,
        "precision": {
          "coreRadius": 21,
          "minEnergy": 4,
          "minBandEnergy": 3,
          "purity": 0.9
        }
      }
    ],
    "actions": [
      {
        "id": "two-sided",
        "x": 460,
        "y": 350,
        "a": 0.7853981633974483,
        "kind": "optic",
        "placed": true
      },
      {
        "id": "blue-turn",
        "x": 433,
        "y": 515,
        "a": 2.356194490192345,
        "kind": "optic",
        "placed": true
      },
      {
        "id": "blue-rise",
        "x": 627,
        "y": 515,
        "a": 0.5911249609616342,
        "kind": "optic",
        "placed": true
      },
      {
        "id": "blue-rise",
        "x": 236,
        "y": 377,
        "a": 0.7853981633974483,
        "kind": "optic",
        "placed": true
      }
    ]
  }
,
  {
    "name": "Use the Extra Green",
    "nameTh": "แบ่งเขียวก่อนรวมแสง",
    "source": {
      "x": 117,
      "y": 313,
      "a": 0,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 117,
        "y": 354,
        "a": 0,
        "bandpass": 530
      },
      {
        "x": 117,
        "y": 389,
        "a": 0,
        "bandpass": 530
      }
    ],
    "walls": [
      {
        "id": "focus-screen-upper",
        "x": 575,
        "y": 255,
        "w": 18,
        "h": 65
      },
      {
        "id": "focus-screen-lower",
        "x": 575,
        "y": 372,
        "w": 18,
        "h": 50
      }
    ],
    "fixed": [],
    "controls": [],
    "requiredTypes": [],
    "requiredControlIds": [],
    "displayNumber": 271,
    "puzzleSourceNumber": 271,
    "revision": "cinematic-216-1",
    "limit": 600,
    "training": false,
    "designChanges": [
      "Two green feeds are too strong for the red–green recipe before the splitter sends half of one feed away.",
      "A single convex lens combines the separate parallel feeds at one detector."
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      },
      {
        "actionIndex": 2,
        "kind": "receiver-lit",
        "receivers": 2,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      2
    ],
    "solution": [
      {
        "id": "focus-lens",
        "x": 413,
        "y": 343,
        "a": 0,
        "type": "convexLens",
        "placed": true
      },
      {
        "id": "green-split",
        "x": 235,
        "y": 389,
        "a": 0.7853981633974483,
        "type": "beamSplitter",
        "halfLength": 29,
        "placed": true
      },
      {
        "id": "side-reflector",
        "x": 235,
        "y": 204,
        "a": 0.7853981633974483,
        "type": "mirror",
        "halfLength": 30,
        "placed": true
      }
    ],
    "targets": [
      {
        "id": "optical-recipe",
        "x": 520,
        "y": 343,
        "r": 31,
        "i": 0,
        "mode": "mixed",
        "recipeLabel": "2 RED : 3 GREEN",
        "minReflections": 0,
        "precision": {
          "coreRadius": 24
        },
        "components": [
          {
            "nm": 650,
            "halfWidth": 12,
            "minEnergy": 9
          },
          {
            "nm": 530,
            "halfWidth": 12,
            "minEnergy": 13
          }
        ],
        "ratio": [
          0.58,
          0.75
        ],
        "componentPurity": 0.92
      },
      {
        "id": "green-branch",
        "x": 578,
        "y": 204,
        "r": 26,
        "i": 2,
        "minReflections": 2,
        "precision": {
          "coreRadius": 23,
          "minEnergy": 4,
          "minBandEnergy": 3,
          "purity": 0.9
        }
      }
    ],
    "actions": [
      {
        "id": "focus-lens",
        "x": 413,
        "y": 343,
        "a": 0,
        "kind": "optic",
        "placed": true
      },
      {
        "id": "green-split",
        "x": 235,
        "y": 389,
        "a": 0.7853981633974483,
        "kind": "optic",
        "placed": true
      },
      {
        "id": "side-reflector",
        "x": 235,
        "y": 204,
        "a": 0.7853981633974483,
        "kind": "optic",
        "placed": true
      }
    ]
  }
,
  {
    "name": "Save the Strong Branch",
    "nameTh": "เก็บลำแรงไว้เปิดประตู",
    "source": {
      "x": 105,
      "y": 335,
      "a": 0,
      "bandpass": 530
    },
    "extraSources": [],
    "walls": [
      {
        "id": "fork-upper-sill",
        "x": 354,
        "y": 229,
        "w": 165,
        "h": 15
      },
      {
        "id": "fork-lower-sill",
        "x": 310,
        "y": 427,
        "w": 154,
        "h": 15
      },
      {
        "id": "gate-top",
        "x": 710,
        "y": 254,
        "w": 18,
        "h": 52
      },
      {
        "id": "gate-bottom",
        "x": 710,
        "y": 364,
        "w": 18,
        "h": 56
      }
    ],
    "fixed": [],
    "requiredTypes": [],
    "requiredControlIds": [
      "quarter-shutter",
      "green-eyes"
    ],
    "displayNumber": 272,
    "puzzleSourceNumber": 272,
    "revision": "cinematic-216-1",
    "limit": 600,
    "training": false,
    "controls": [
      {
        "id": "quarter-shutter",
        "kind": "rail",
        "label": "QUARTER SHUTTER",
        "initial": 0,
        "answer": 1,
        "stops": [
          {
            "x": 554,
            "y": 435
          },
          {
            "x": 646,
            "y": 435
          }
        ],
        "size": {
          "w": 35,
          "h": 22
        }
      },
      {
        "id": "green-eyes",
        "label": "TWO GREEN EYES",
        "kind": "dual",
        "initial": 0,
        "answer": 1,
        "sensors": [
          {
            "id": "strong-eye",
            "label": "STRONG EYE",
            "x": 471,
            "y": 150,
            "i": 2,
            "r": 23,
            "minReflections": 1,
            "minSplits": 1,
            "precision": {
              "coreRadius": 17,
              "purity": 0.86,
              "minEnergy": 7.7,
              "minBandEnergy": 7.7
            }
          },
          {
            "id": "low-eye",
            "label": "SMALL EYE",
            "x": 554,
            "y": 558,
            "i": 2,
            "r": 22,
            "minReflections": 1,
            "minSplits": 2,
            "precision": {
              "coreRadius": 17,
              "purity": 0.86,
              "minEnergy": 3.2,
              "minBandEnergy": 3.2
            }
          }
        ],
        "door": {
          "wall": {
            "id": "two-eyes-door",
            "x": 710,
            "y": 306,
            "w": 18,
            "h": 58
          },
          "center": {
            "x": 719,
            "y": 335
          }
        }
      }
    ],
    "designChanges": [
      "One green beam divides into a half-power key, a quarter-power key and a quarter-power exit.",
      "A moving shutter blocks only the weak key. Both keys must stay lit while the remainder reaches the exit."
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      },
      {
        "actionIndex": 1,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ],
    "solution": [
      {
        "id": "high-branch",
        "type": "beamSplitter",
        "x": 275,
        "y": 335,
        "a": 0.7853981633974483,
        "halfLength": 34,
        "placed": true
      },
      {
        "id": "high-turn",
        "type": "mirror",
        "x": 275,
        "y": 150,
        "a": 0.7853981633974483,
        "halfLength": 34,
        "placed": true
      },
      {
        "id": "low-branch",
        "type": "beamSplitter",
        "x": 554,
        "y": 335,
        "a": -0.7853981633974483,
        "halfLength": 33,
        "placed": true
      }
    ],
    "targets": [
      {
        "id": "quarter-exit",
        "x": 824,
        "y": 335,
        "r": 22,
        "i": 2,
        "minSplits": 2,
        "minReflections": 0,
        "precision": {
          "coreRadius": 17,
          "minEnergy": 3.2,
          "minBandEnergy": 3.2,
          "purity": 0.86
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "high-branch",
        "x": 275,
        "y": 335,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "high-turn",
        "x": 275,
        "y": 150,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "low-branch",
        "x": 554,
        "y": 335,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "control",
        "id": "quarter-shutter",
        "value": 1
      }
    ]
  }
,
  {
    "name": "One Eye Needs a Mix",
    "nameTh": "ตาหนึ่งต้องการสองสี",
    "source": {
      "x": 126,
      "y": 227,
      "a": 0,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 126,
        "y": 460,
        "a": 0,
        "bandpass": 470
      },
      {
        "x": 126,
        "y": 120,
        "a": 0,
        "bandpass": 530
      },
      {
        "x": 126,
        "y": 562,
        "a": 0,
        "bandpass": 590
      }
    ],
    "walls": [
      {
        "id": "upper-mix-post",
        "x": 497,
        "y": 273,
        "w": 19,
        "h": 120
      },
      {
        "id": "lower-mix-post",
        "x": 218,
        "y": 273,
        "w": 19,
        "h": 120
      },
      {
        "id": "amber-door-upper",
        "x": 669,
        "y": 493,
        "w": 18,
        "h": 41
      },
      {
        "id": "amber-door-lower",
        "x": 669,
        "y": 590,
        "w": 18,
        "h": 40
      }
    ],
    "fixed": [],
    "requiredTypes": [],
    "requiredControlIds": [
      "green-shutter",
      "mix-live"
    ],
    "displayNumber": 273,
    "puzzleSourceNumber": 273,
    "revision": "cinematic-216-1",
    "limit": 600,
    "training": false,
    "controls": [
      {
        "id": "green-shutter",
        "kind": "rail",
        "label": "GREEN SHUTTER",
        "initial": 0,
        "answer": 1,
        "stops": [
          {
            "x": 474,
            "y": 120
          },
          {
            "x": 474,
            "y": 167
          }
        ],
        "size": {
          "w": 18,
          "h": 30
        }
      },
      {
        "id": "mix-live",
        "label": "MIX + GREEN GATE",
        "kind": "dual",
        "initial": 0,
        "answer": 1,
        "sensors": [
          {
            "id": "mix-eye",
            "label": "1 RED : 1 BLUE",
            "x": 367,
            "y": 343,
            "r": 29,
            "i": 0,
            "mode": "mixed",
            "minReflections": 1,
            "minSplits": 1,
            "precision": {
              "coreRadius": 23
            },
            "components": [
              {
                "nm": 650,
                "halfWidth": 12,
                "minEnergy": 6
              },
              {
                "nm": 470,
                "halfWidth": 12,
                "minEnergy": 6
              }
            ],
            "ratio": [
              0.8,
              1.25
            ],
            "componentPurity": 0.91
          },
          {
            "id": "green-eye",
            "x": 720,
            "y": 120,
            "r": 21,
            "i": 2,
            "minSplits": 0,
            "minReflections": 0,
            "precision": {
              "coreRadius": 16,
              "minBandEnergy": 3,
              "minEnergy": 4,
              "purity": 0.9
            },
            "label": "GREEN EYE"
          }
        ],
        "door": {
          "wall": {
            "id": "warm-exit-door",
            "x": 669,
            "y": 534,
            "w": 18,
            "h": 56
          },
          "center": {
            "x": 678,
            "y": 562
          }
        }
      }
    ],
    "designChanges": [
      "Two opposing splitter reflections mix red and blue at one live eye while both straight branches remain in service.",
      "The second live eye sees only green and is controlled separately by a shutter. Amber can reach its own exit only while both eyes stay on."
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": []
      },
      {
        "actionIndex": 1,
        "kind": "receiver-lit",
        "receivers": 2,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ],
    "solution": [
      {
        "id": "red-branch",
        "type": "beamSplitter",
        "x": 367,
        "y": 227,
        "a": -0.7853981633974483,
        "halfLength": 34,
        "placed": true
      },
      {
        "id": "blue-branch",
        "type": "beamSplitter",
        "x": 367,
        "y": 460,
        "a": 0.7853981633974483,
        "halfLength": 34,
        "placed": true
      }
    ],
    "targets": [
      {
        "id": "red-exit",
        "x": 810,
        "y": 227,
        "r": 23,
        "i": 0,
        "minSplits": 1,
        "minReflections": 0,
        "precision": {
          "coreRadius": 18,
          "minBandEnergy": 3,
          "minEnergy": 4,
          "purity": 0.9
        }
      },
      {
        "id": "blue-exit",
        "x": 810,
        "y": 460,
        "r": 23,
        "i": 3,
        "minSplits": 1,
        "minReflections": 0,
        "precision": {
          "coreRadius": 18,
          "minBandEnergy": 3,
          "minEnergy": 4,
          "purity": 0.9
        }
      },
      {
        "id": "amber-exit",
        "x": 810,
        "y": 562,
        "r": 23,
        "i": 1,
        "minSplits": 0,
        "minReflections": 0,
        "precision": {
          "coreRadius": 18,
          "minBandEnergy": 3,
          "minEnergy": 4,
          "purity": 0.9
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "red-branch",
        "x": 367,
        "y": 227,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "blue-branch",
        "x": 367,
        "y": 460,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "control",
        "id": "green-shutter",
        "value": 1
      }
    ]
  }
,
  {
    "name": "Separate Before You Mix",
    "nameTh": "แยกทางก่อนผสมแสง",
    "source": {
      "x": 120,
      "y": 314,
      "a": 0,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 120,
        "y": 356,
        "a": 0,
        "bandpass": 470
      }
    ],
    "walls": [
      {
        "id": "slot-divider",
        "x": 377,
        "y": 307,
        "w": 15,
        "h": 56
      },
      {
        "id": "slot-top",
        "x": 377,
        "y": 240,
        "w": 15,
        "h": 47
      },
      {
        "id": "slot-bottom",
        "x": 377,
        "y": 383,
        "w": 15,
        "h": 47
      }
    ],
    "fixed": [],
    "controls": [],
    "requiredTypes": [],
    "requiredControlIds": [],
    "displayNumber": 274,
    "puzzleSourceNumber": 274,
    "revision": "cinematic-216-1",
    "limit": 600,
    "training": false,
    "designChanges": [
      "Straight parallel red and blue feeds are blocked by the center wall. A concave lens separates them through two slots.",
      "A convex lens brings the separated feeds back together. A mirror folds both before they converge at the shared receiver."
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      },
      {
        "actionIndex": 1,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ],
    "solution": [
      {
        "id": "spread",
        "x": 315,
        "y": 335,
        "a": 0,
        "type": "concaveLens",
        "placed": true
      },
      {
        "id": "focus",
        "x": 437,
        "y": 335,
        "a": 0,
        "type": "convexLens",
        "placed": true
      },
      {
        "id": "turn",
        "x": 557,
        "y": 335,
        "a": 0.7853981633974483,
        "type": "mirror",
        "halfLength": 47,
        "placed": true
      }
    ],
    "targets": [
      {
        "id": "folded-mix",
        "x": 557,
        "y": 270,
        "r": 26,
        "i": 0,
        "mode": "mixed",
        "recipeLabel": "1 RED : 1 BLUE",
        "minReflections": 1,
        "precision": {
          "coreRadius": 21
        },
        "components": [
          {
            "nm": 650,
            "halfWidth": 12,
            "minEnergy": 8
          },
          {
            "nm": 470,
            "halfWidth": 12,
            "minEnergy": 8
          }
        ],
        "ratio": [
          0.75,
          1.33
        ],
        "componentPurity": 0.93
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "spread",
        "x": 315,
        "y": 335,
        "a": 0,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "focus",
        "x": 437,
        "y": 335,
        "a": 0,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "turn",
        "x": 557,
        "y": 335,
        "a": 0.7853981633974483,
        "placed": true
      }
    ]
  }
,
  {
    "name": "Keep Green Out of the Mix",
    "nameTh": "แยกเขียวไว้ก่อนผสม",
    "source": {
      "x": 115,
      "y": 335,
      "a": 0,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 115,
        "y": 335,
        "a": 0,
        "bandpass": 470
      },
      {
        "x": 115,
        "y": 335,
        "a": 0,
        "bandpass": 530
      }
    ],
    "walls": [
      {
        "id": "center-sill",
        "x": 352,
        "y": 246,
        "w": 195,
        "h": 14
      },
      {
        "id": "outer-left",
        "x": 215,
        "y": 224,
        "w": 58,
        "h": 17
      },
      {
        "id": "outer-right",
        "x": 640,
        "y": 224,
        "w": 63,
        "h": 17
      }
    ],
    "fixed": [],
    "controls": [],
    "requiredTypes": [],
    "requiredControlIds": [],
    "displayNumber": 275,
    "puzzleSourceNumber": 275,
    "revision": "cinematic-216-1",
    "limit": 600,
    "training": false,
    "designChanges": [
      "Red and blue coatings extract two colors from the same three-color feed, leaving pure green for the straight receiver.",
      "Four reflections join the extracted colors at a separate equal-parts receiver without bringing any green."
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      },
      {
        "actionIndex": 1,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ],
    "solution": [
      {
        "id": "red-pickup",
        "type": "redDichroic",
        "x": 314,
        "y": 335,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "id": "blue-pickup",
        "type": "blueDichroic",
        "x": 609,
        "y": 335,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "id": "red-in",
        "type": "mirror",
        "x": 314,
        "y": 158,
        "a": 0.7853981633974483,
        "halfLength": 32,
        "placed": true
      },
      {
        "id": "blue-in",
        "type": "mirror",
        "x": 609,
        "y": 158,
        "a": -0.7853981633974483,
        "halfLength": 32,
        "placed": true
      }
    ],
    "targets": [
      {
        "id": "clean-green",
        "x": 817,
        "y": 335,
        "r": 23,
        "i": 2,
        "minReflections": 0,
        "precision": {
          "coreRadius": 18,
          "purity": 0.94,
          "minEnergy": 6,
          "minBandEnergy": 6
        }
      },
      {
        "id": "two-color-return",
        "x": 462,
        "y": 158,
        "r": 25,
        "i": 0,
        "mode": "mixed",
        "recipeLabel": "1 RED : 1 BLUE",
        "minReflections": 2,
        "precision": {
          "coreRadius": 19
        },
        "components": [
          {
            "nm": 650,
            "halfWidth": 12,
            "minEnergy": 9
          },
          {
            "nm": 470,
            "halfWidth": 12,
            "minEnergy": 9
          }
        ],
        "ratio": [
          0.8,
          1.25
        ],
        "componentPurity": 0.93
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "red-pickup",
        "x": 314,
        "y": 335,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "blue-pickup",
        "x": 609,
        "y": 335,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "red-in",
        "x": 314,
        "y": 158,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "blue-in",
        "x": 609,
        "y": 158,
        "a": -0.7853981633974483,
        "placed": true
      }
    ]
  }
,
  {
    "name": "Three Jobs for One Mirror",
    "nameTh": "กระจกเดียวทำสามอย่าง",
    "source": {
      "x": 108,
      "y": 218,
      "a": 0,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 108,
        "y": 352,
        "a": 0,
        "bandpass": 470
      },
      {
        "x": 108,
        "y": 545,
        "a": 0,
        "bandpass": 530
      }
    ],
    "walls": [
      {
        "id": "red-bank",
        "x": 385,
        "y": 170,
        "w": 92,
        "h": 15
      },
      {
        "id": "blue-bank",
        "x": 542,
        "y": 403,
        "w": 84,
        "h": 15
      },
      {
        "id": "red-sill",
        "x": 403,
        "y": 474,
        "w": 18,
        "h": 41
      },
      {
        "id": "blue-sill",
        "x": 568,
        "y": 474,
        "w": 18,
        "h": 41
      }
    ],
    "fixed": [],
    "requiredTypes": [],
    "requiredControlIds": [
      "red-memory",
      "blue-memory"
    ],
    "displayNumber": 276,
    "puzzleSourceNumber": 276,
    "revision": "cinematic-216-1",
    "limit": 600,
    "training": false,
    "controls": [
      {
        "id": "red-memory",
        "kind": "latch",
        "label": "RED LATCH",
        "initial": 0,
        "answer": 1,
        "sensor": {
          "id": "red-key",
          "label": "RED KEY",
          "x": 294,
          "y": 123,
          "i": 0,
          "r": 22,
          "minReflections": 1,
          "precision": {
            "coreRadius": 18,
            "purity": 0.89,
            "minEnergy": 4,
            "minBandEnergy": 3
          }
        },
        "door": {
          "wall": {
            "id": "red-route-door",
            "x": 403,
            "y": 515,
            "w": 18,
            "h": 60
          },
          "center": {
            "x": 412,
            "y": 545
          }
        }
      },
      {
        "id": "blue-memory",
        "kind": "latch",
        "label": "BLUE LATCH",
        "initial": 0,
        "answer": 1,
        "sensor": {
          "id": "blue-key",
          "label": "BLUE KEY",
          "x": 507,
          "y": 448,
          "i": 3,
          "r": 22,
          "minReflections": 1,
          "precision": {
            "coreRadius": 18,
            "purity": 0.89,
            "minEnergy": 4,
            "minBandEnergy": 3
          }
        },
        "door": {
          "wall": {
            "id": "blue-route-door",
            "x": 568,
            "y": 515,
            "w": 18,
            "h": 60
          },
          "center": {
            "x": 577,
            "y": 545
          }
        }
      }
    ],
    "designChanges": [
      "One movable mirror alternates between differently colored independent memory keys at separate stations; either key can be stored first.",
      "Once both keys are dark but remembered, move the same mirror again to turn green from behind the two memory doors into its receiver."
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "red-memory"
        ]
      },
      {
        "actionIndex": 1,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "blue-memory"
        ]
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ],
    "solution": [
      {
        "id": "one-mirror",
        "type": "mirror",
        "x": 737,
        "y": 545,
        "a": 0.7853981633974483,
        "halfLength": 38,
        "placed": true
      }
    ],
    "targets": [
      {
        "id": "green-exit",
        "x": 737,
        "y": 425,
        "r": 23,
        "i": 2,
        "minReflections": 1,
        "precision": {
          "coreRadius": 18,
          "purity": 0.89,
          "minEnergy": 4,
          "minBandEnergy": 3
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "one-mirror",
        "x": 294,
        "y": 218,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "one-mirror",
        "x": 507,
        "y": 352,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "one-mirror",
        "x": 737,
        "y": 545,
        "a": 0.7853981633974483,
        "placed": true
      }
    ]
  }
,
  {
    "name": "Red Takes the Round Trip",
    "nameTh": "แดงไปกลับผ่านกระจกเดิม",
    "source": {
      "x": 109,
      "y": 288,
      "a": 0,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 109,
        "y": 288,
        "a": 0,
        "bandpass": 530
      }
    ],
    "walls": [
      {
        "id": "near-divider",
        "x": 91,
        "y": 324,
        "w": 248,
        "h": 13
      },
      {
        "id": "far-divider",
        "x": 510,
        "y": 324,
        "w": 171,
        "h": 13
      },
      {
        "id": "return-stop",
        "x": 124,
        "y": 343,
        "w": 13,
        "h": 58
      }
    ],
    "fixed": [],
    "requiredTypes": [],
    "requiredControlIds": [
      "green-memory"
    ],
    "displayNumber": 277,
    "puzzleSourceNumber": 277,
    "revision": "cinematic-216-1",
    "limit": 600,
    "training": false,
    "controls": [
      {
        "id": "green-memory",
        "kind": "latch",
        "label": "GREEN LATCH",
        "doorLabel": "RETURN",
        "initial": 0,
        "answer": 1,
        "sensor": {
          "id": "green-key",
          "label": "GREEN KEY",
          "x": 465,
          "y": 178,
          "i": 2,
          "r": 25,
          "minReflections": 1,
          "precision": {
            "coreRadius": 20,
            "purity": 0.88,
            "minEnergy": 4,
            "minBandEnergy": 3
          }
        },
        "door": {
          "wall": {
            "id": "return-door",
            "x": 235,
            "y": 338,
            "w": 17,
            "h": 61
          },
          "center": {
            "x": 243,
            "y": 369
          }
        }
      }
    ],
    "designChanges": [
      "The return door blocks the two-mirror U-turn until green reaches its memory key.",
      "A single green dichroic reflects green into the latch and lets red pass through on both the outward and the return legs."
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "green-memory"
        ]
      },
      {
        "actionIndex": 1,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ],
    "solution": [
      {
        "id": "turn-out",
        "type": "mirror",
        "x": 754,
        "y": 288,
        "a": -0.7853981633974483,
        "halfLength": 29,
        "placed": true
      },
      {
        "id": "turn-back",
        "type": "mirror",
        "x": 754,
        "y": 370,
        "a": 0.7853981633974483,
        "halfLength": 29,
        "placed": true
      },
      {
        "id": "green-coating",
        "type": "greenDichroic",
        "x": 424,
        "y": 329,
        "a": 0.7853981633974483,
        "halfLength": 78,
        "placed": true
      }
    ],
    "targets": [
      {
        "id": "red-back",
        "x": 170,
        "y": 370,
        "i": 0,
        "r": 28,
        "minReflections": 2,
        "precision": {
          "coreRadius": 24,
          "purity": 0.88,
          "minEnergy": 4,
          "minBandEnergy": 3
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "green-coating",
        "x": 424,
        "y": 329,
        "a": 0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "turn-out",
        "x": 754,
        "y": 288,
        "a": -0.7853981633974483,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "turn-back",
        "x": 754,
        "y": 370,
        "a": 0.7853981633974483,
        "placed": true
      }
    ]
  }
,
  {
    "name": "One Lens, Two Directions",
    "nameTh": "เลนส์เดียวรวมแสงสองทิศ",
    "source": {
      "x": 110,
      "y": 312,
      "a": 0,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 110,
        "y": 376,
        "a": 0,
        "bandpass": 650
      },
      {
        "x": 838,
        "y": 304,
        "a": 3.141592653589793,
        "bandpass": 470
      },
      {
        "x": 838,
        "y": 384,
        "a": 3.141592653589793,
        "bandpass": 470
      }
    ],
    "walls": [
      {
        "id": "left-lamp-spine",
        "x": 111,
        "y": 334,
        "w": 102,
        "h": 17
      },
      {
        "id": "right-lamp-spine",
        "x": 736,
        "y": 334,
        "w": 102,
        "h": 17
      },
      {
        "id": "left-top-trim",
        "x": 247,
        "y": 253,
        "w": 87,
        "h": 13
      },
      {
        "id": "right-bottom-trim",
        "x": 620,
        "y": 421,
        "w": 89,
        "h": 13
      }
    ],
    "fixed": [],
    "requiredTypes": [],
    "requiredControlIds": [
      "red-feed",
      "blue-feed"
    ],
    "displayNumber": 278,
    "puzzleSourceNumber": 278,
    "revision": "cinematic-216-1",
    "limit": 600,
    "training": false,
    "controls": [
      {
        "id": "red-feed",
        "label": "RED FEED",
        "kind": "rail",
        "initial": 0,
        "answer": 1,
        "stops": [
          {
            "x": 226,
            "y": 312
          },
          {
            "x": 226,
            "y": 223
          }
        ],
        "size": {
          "w": 23,
          "h": 26
        }
      },
      {
        "id": "blue-feed",
        "label": "BLUE FEED",
        "kind": "rail",
        "initial": 0,
        "answer": 1,
        "stops": [
          {
            "x": 770,
            "y": 384
          },
          {
            "x": 770,
            "y": 473
          }
        ],
        "size": {
          "w": 23,
          "h": 26
        }
      }
    ],
    "designChanges": [
      "Red and blue each bring two opposing beams through the same lens from different sides. The single lens focuses them on opposite receivers without mixing.",
      "Each slider frees one additional beam. A focused single beam still falls short at either exit. Players can open either feed first."
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      },
      {
        "actionIndex": 1,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ],
    "solution": [
      {
        "id": "shared-lens",
        "type": "convexLens",
        "x": 475,
        "y": 344,
        "a": 0,
        "placed": true
      }
    ],
    "targets": [
      {
        "id": "red-focus",
        "x": 584,
        "y": 344,
        "r": 23,
        "i": 0,
        "minReflections": 0,
        "precision": {
          "coreRadius": 17,
          "purity": 0.92,
          "minEnergy": 25,
          "minBandEnergy": 22
        }
      },
      {
        "id": "blue-focus",
        "x": 377,
        "y": 344,
        "r": 23,
        "i": 3,
        "minReflections": 0,
        "precision": {
          "coreRadius": 17,
          "purity": 0.92,
          "minEnergy": 25,
          "minBandEnergy": 22
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "shared-lens",
        "type": "convexLens",
        "x": 475,
        "y": 344,
        "a": 0,
        "placed": true
      },
      {
        "kind": "control",
        "id": "red-feed",
        "value": 1
      },
      {
        "kind": "control",
        "id": "blue-feed",
        "value": 1
      }
    ]
  }
,
  {
    "name": "One Slot, Three Stops",
    "nameTh": "ช่องเดียวเลื่อนสามจุด",
    "source": {
      "x": 117,
      "y": 264,
      "a": 0,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 117,
        "y": 344,
        "a": 0,
        "bandpass": 530
      },
      {
        "x": 117,
        "y": 424,
        "a": 0,
        "bandpass": 470
      }
    ],
    "walls": [
      {
        "id": "red-dock-guide",
        "x": 125,
        "y": 285,
        "w": 128,
        "h": 12
      },
      {
        "id": "blue-dock-guide",
        "x": 125,
        "y": 392,
        "w": 128,
        "h": 12
      },
      {
        "id": "exit-bank",
        "x": 808,
        "y": 246,
        "w": 14,
        "h": 133
      }
    ],
    "fixed": [],
    "requiredTypes": [],
    "requiredControlIds": [
      "one-slot",
      "red-memory",
      "blue-memory"
    ],
    "displayNumber": 279,
    "puzzleSourceNumber": 279,
    "revision": "cinematic-216-1",
    "limit": 600,
    "training": false,
    "controls": [
      {
        "id": "one-slot",
        "kind": "rail",
        "label": "LIGHT SLOT",
        "initial": 1,
        "answer": 1,
        "stops": [
          {
            "x": 322,
            "y": 264
          },
          {
            "x": 322,
            "y": 344
          },
          {
            "x": 322,
            "y": 424
          }
        ],
        "size": {
          "w": 22,
          "h": 354
        },
        "holes": [
          {
            "x": -12,
            "y": -19,
            "w": 24,
            "h": 38
          }
        ]
      },
      {
        "id": "red-memory",
        "kind": "latch",
        "label": "RED LATCH",
        "doorLabel": "RED GATE",
        "initial": 0,
        "answer": 1,
        "sensor": {
          "id": "red-key",
          "label": "RED KEY",
          "x": 527,
          "y": 264,
          "r": 23,
          "i": 0,
          "minReflections": 0,
          "precision": {
            "coreRadius": 18,
            "purity": 0.91,
            "minEnergy": 5,
            "minBandEnergy": 4
          }
        },
        "door": {
          "wall": {
            "id": "red-gate",
            "x": 465,
            "y": 316,
            "w": 18,
            "h": 56
          },
          "center": {
            "x": 474,
            "y": 344
          }
        }
      },
      {
        "id": "blue-memory",
        "kind": "latch",
        "label": "BLUE LATCH",
        "doorLabel": "BLUE GATE",
        "initial": 0,
        "answer": 1,
        "sensor": {
          "id": "blue-key",
          "label": "BLUE KEY",
          "x": 655,
          "y": 424,
          "r": 23,
          "i": 3,
          "minReflections": 0,
          "precision": {
            "coreRadius": 18,
            "purity": 0.91,
            "minEnergy": 5,
            "minBandEnergy": 4
          }
        },
        "door": {
          "wall": {
            "id": "blue-gate",
            "x": 617,
            "y": 316,
            "w": 18,
            "h": 56
          },
          "center": {
            "x": 626,
            "y": 344
          }
        }
      }
    ],
    "designChanges": [
      "One tall moving screen exposes exactly one of the three color lanes at each of its three stops.",
      "Red and blue light two independently ordered memory keys. Once both doors remember, move the same opening back to the green lane; the other keys darken as green reaches the exit."
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "red-memory"
        ]
      },
      {
        "actionIndex": 1,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          "blue-memory"
        ]
      },
      {
        "actionIndex": 2,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      1,
      2
    ],
    "solution": [
      {
        "id": "green-bend",
        "type": "mirror",
        "x": 758,
        "y": 344,
        "a": 0.7853981633974483,
        "halfLength": 32,
        "placed": true
      }
    ],
    "targets": [
      {
        "id": "green-exit",
        "x": 758,
        "y": 201,
        "r": 24,
        "i": 2,
        "minReflections": 1,
        "precision": {
          "coreRadius": 18,
          "purity": 0.91,
          "minEnergy": 5,
          "minBandEnergy": 4
        }
      }
    ],
    "actions": [
      {
        "kind": "control",
        "id": "one-slot",
        "value": 0
      },
      {
        "kind": "control",
        "id": "one-slot",
        "value": 2
      },
      {
        "kind": "control",
        "id": "one-slot",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "green-bend",
        "type": "mirror",
        "x": 758,
        "y": 344,
        "a": 0.7853981633974483,
        "halfLength": 32,
        "placed": true
      }
    ]
  }
,
  {
    "name": "Separate Both Live Eyes",
    "nameTh": "แยกสีเลี้ยงตาทั้งสอง",
    "source": {
      "x": 112,
      "y": 359,
      "a": 0,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 112,
        "y": 359,
        "a": 0,
        "bandpass": 470
      },
      {
        "x": 112,
        "y": 528,
        "a": 0,
        "bandpass": 530
      }
    ],
    "walls": [
      {
        "id": "trunk-bank",
        "x": 135,
        "y": 387,
        "w": 163,
        "h": 14
      },
      {
        "id": "red-bank",
        "x": 614,
        "y": 396,
        "w": 163,
        "h": 14
      },
      {
        "id": "blue-bank",
        "x": 298,
        "y": 138,
        "w": 19,
        "h": 171
      },
      {
        "id": "exit-bank",
        "x": 621,
        "y": 458,
        "w": 17,
        "h": 42
      }
    ],
    "fixed": [],
    "requiredTypes": [],
    "requiredControlIds": [
      "red-filter",
      "blue-filter",
      "live-color-pair"
    ],
    "displayNumber": 280,
    "puzzleSourceNumber": 280,
    "revision": "cinematic-216-1",
    "limit": 600,
    "training": false,
    "controls": [
      {
        "id": "red-filter",
        "label": "RED PANE",
        "kind": "filter",
        "initial": 0,
        "answer": 1,
        "anchor": {
          "x": 577,
          "y": 359
        },
        "window": {
          "id": "straight-pane",
          "x": 570,
          "y": 329,
          "w": 14,
          "h": 60
        }
      },
      {
        "id": "blue-filter",
        "label": "BLUE PANE",
        "kind": "filter",
        "initial": 0,
        "answer": 3,
        "anchor": {
          "x": 378.5,
          "y": 250
        },
        "window": {
          "id": "turn-pane",
          "x": 349,
          "y": 243,
          "w": 59,
          "h": 14
        }
      },
      {
        "id": "live-color-pair",
        "kind": "dual",
        "label": "LIVE GATE",
        "initial": 0,
        "answer": 1,
        "sensors": [
          {
            "id": "red-eye",
            "label": "RED EYE",
            "x": 725,
            "y": 359,
            "r": 23,
            "i": 0,
            "minReflections": 0,
            "minSplits": 1,
            "precision": {
              "coreRadius": 17,
              "purity": 0.9,
              "minEnergy": 5,
              "minBandEnergy": 4
            }
          },
          {
            "id": "blue-eye",
            "label": "BLUE EYE",
            "x": 378,
            "y": 176,
            "r": 23,
            "i": 3,
            "minReflections": 0,
            "minSplits": 1,
            "precision": {
              "coreRadius": 17,
              "purity": 0.9,
              "minEnergy": 5,
              "minBandEnergy": 4
            }
          }
        ],
        "door": {
          "wall": {
            "id": "live-door",
            "x": 621,
            "y": 500,
            "w": 17,
            "h": 56
          },
          "center": {
            "x": 630,
            "y": 528
          }
        }
      }
    ],
    "designChanges": [
      "A splitter sends the shared red–blue feed down both paths. Two independent panes remove opposite unwanted colors.",
      "The red and blue eyes must stay lit together for the separate green exit; changing either pane can shut the gate again."
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ],
    "solution": [
      {
        "id": "shared-branch",
        "type": "beamSplitter",
        "x": 378,
        "y": 359,
        "a": 0.7853981633974483,
        "halfLength": 34,
        "placed": true
      }
    ],
    "targets": [
      {
        "id": "green-exit",
        "x": 804,
        "y": 528,
        "r": 24,
        "i": 2,
        "minReflections": 0,
        "precision": {
          "coreRadius": 17,
          "purity": 0.9,
          "minEnergy": 5,
          "minBandEnergy": 4
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "shared-branch",
        "type": "beamSplitter",
        "x": 378,
        "y": 359,
        "a": 0.7853981633974483,
        "halfLength": 34,
        "placed": true
      },
      {
        "kind": "control",
        "id": "red-filter",
        "value": 1
      },
      {
        "kind": "control",
        "id": "blue-filter",
        "value": 3
      }
    ]
  }
,
  {
    "name": "Meet at the Window, Then Split",
    "nameTh": "พบที่หน้าต่างแล้วแยกทาง",
    "source": {
      "x": 111,
      "y": 302,
      "a": 0,
      "bandpass": 470
    },
    "extraSources": [
      {
        "x": 111,
        "y": 378,
        "a": 0,
        "bandpass": 470
      }
    ],
    "walls": [
      {
        "id": "input-divider",
        "x": 133,
        "y": 334,
        "w": 164,
        "h": 12
      },
      {
        "id": "window-cap-top",
        "x": 510,
        "y": 110,
        "w": 19,
        "h": 48
      },
      {
        "id": "window-cap-bottom",
        "x": 510,
        "y": 451,
        "w": 19,
        "h": 84
      },
      {
        "id": "exit-lip",
        "x": 646,
        "y": 126,
        "w": 105,
        "h": 11
      },
      {
        "id": "far-divider",
        "x": 709,
        "y": 332,
        "w": 99,
        "h": 14
      }
    ],
    "fixed": [],
    "requiredTypes": [],
    "requiredControlIds": [
      "focus-slot"
    ],
    "displayNumber": 281,
    "puzzleSourceNumber": 281,
    "revision": "cinematic-216-1",
    "limit": 600,
    "training": false,
    "controls": [
      {
        "id": "focus-slot",
        "kind": "rail",
        "label": "FOCUS SLOT",
        "initial": 0,
        "answer": 1,
        "stops": [
          {
            "x": 519,
            "y": 279
          },
          {
            "x": 519,
            "y": 340
          }
        ],
        "size": {
          "w": 18,
          "h": 224
        },
        "holes": [
          {
            "x": -10,
            "y": -15,
            "w": 20,
            "h": 30
          }
        ]
      }
    ],
    "designChanges": [
      "Two blue rays start apart and cross only near the narrow sliding window. Neither unrefracted source can pass the aligned window.",
      "The same colors separate again after their focal point. One exit uses the diverging path directly; the other folds to a distinct receiver."
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      },
      {
        "actionIndex": 1,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ],
    "solution": [
      {
        "id": "slit-focus",
        "type": "convexLens",
        "x": 414,
        "y": 340,
        "a": 0,
        "placed": true
      },
      {
        "id": "exit-turn",
        "type": "mirror",
        "x": 676,
        "y": 274,
        "a": 0.5903489403335616,
        "halfLength": 31,
        "placed": true
      }
    ],
    "targets": [
      {
        "id": "far-blue",
        "x": 779,
        "y": 449,
        "r": 25,
        "i": 3,
        "minReflections": 0,
        "precision": {
          "coreRadius": 17,
          "purity": 0.9,
          "minEnergy": 5,
          "minBandEnergy": 4
        }
      },
      {
        "id": "folded-blue",
        "x": 676,
        "y": 165,
        "r": 24,
        "i": 3,
        "minReflections": 1,
        "precision": {
          "coreRadius": 17,
          "purity": 0.9,
          "minEnergy": 5,
          "minBandEnergy": 4
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "slit-focus",
        "type": "convexLens",
        "x": 414,
        "y": 340,
        "a": 0,
        "placed": true
      },
      {
        "kind": "control",
        "id": "focus-slot",
        "value": 1
      },
      {
        "kind": "optic",
        "id": "exit-turn",
        "type": "mirror",
        "x": 676,
        "y": 274,
        "a": 0.5903489403335616,
        "halfLength": 31,
        "placed": true
      }
    ]
  }
,
  {
    "name": "Turn In, Pass Each Other",
    "nameTh": "เลี้ยวเข้าช่องแล้วสวนกัน",
    "source": {
      "x": 281,
      "y": 147,
      "a": 1.5707963267948966,
      "bandpass": 650
    },
    "extraSources": [
      {
        "x": 677,
        "y": 531,
        "a": -1.5707963267948966,
        "bandpass": 470
      }
    ],
    "walls": [
      {
        "id": "red-feed-rib",
        "x": 303,
        "y": 149,
        "w": 14,
        "h": 106
      },
      {
        "id": "blue-feed-rib",
        "x": 637,
        "y": 442,
        "w": 14,
        "h": 87
      },
      {
        "id": "central-keel",
        "x": 415,
        "y": 243,
        "w": 149,
        "h": 13
      },
      {
        "id": "central-bank",
        "x": 415,
        "y": 447,
        "w": 149,
        "h": 13
      }
    ],
    "fixed": [],
    "requiredTypes": [],
    "requiredControlIds": [
      "shared-tunnel"
    ],
    "displayNumber": 282,
    "puzzleSourceNumber": 282,
    "revision": "cinematic-216-1",
    "limit": 600,
    "training": false,
    "controls": [
      {
        "id": "shared-tunnel",
        "kind": "tunnel",
        "label": "CROSSING",
        "initial": 0,
        "answer": 1,
        "anchor": {
          "x": 479,
          "y": 350
        },
        "a": 1.5707963267948966,
        "length": 113,
        "width": 84,
        "aperture": 32
      }
    ],
    "designChanges": [
      "Red and blue start on offset cross streets. Each coated mirror reflects its own color into the shared tunnel without obstructing the other arriving color.",
      "Both rays travel through the same narrow tunnel in opposite directions. They continue directly to opposite receivers, each through the other color’s entry mirror."
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      },
      {
        "actionIndex": 1,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ],
    "solution": [
      {
        "id": "red-entry",
        "type": "redDichroic",
        "x": 281,
        "y": 350,
        "a": -0.7853981633974483,
        "halfLength": 39,
        "placed": true
      },
      {
        "id": "blue-entry",
        "type": "blueDichroic",
        "x": 677,
        "y": 350,
        "a": -0.7853981633974483,
        "halfLength": 39,
        "placed": true
      }
    ],
    "targets": [
      {
        "id": "red-arrival",
        "x": 816,
        "y": 350,
        "r": 24,
        "i": 0,
        "minReflections": 1,
        "precision": {
          "coreRadius": 18,
          "purity": 0.92,
          "minEnergy": 5,
          "minBandEnergy": 4
        }
      },
      {
        "id": "blue-arrival",
        "x": 132,
        "y": 350,
        "r": 24,
        "i": 3,
        "minReflections": 1,
        "precision": {
          "coreRadius": 18,
          "purity": 0.92,
          "minEnergy": 5,
          "minBandEnergy": 4
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "red-entry",
        "type": "redDichroic",
        "x": 281,
        "y": 350,
        "a": -0.7853981633974483,
        "halfLength": 39,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "blue-entry",
        "type": "blueDichroic",
        "x": 677,
        "y": 350,
        "a": -0.7853981633974483,
        "halfLength": 39,
        "placed": true
      },
      {
        "kind": "control",
        "id": "shared-tunnel",
        "value": 1
      }
    ]
  }
,
  {
    "name": "Keep Both Recipes Alive",
    "nameTh": "รักษาสองสูตรให้ติดพร้อมกัน",
    "source": {
      "x": 113,
      "y": 336,
      "a": 0,
      "bandpass": 650,
      "power": 1
    },
    "extraSources": [
      {
        "x": 113,
        "y": 336,
        "a": 0,
        "bandpass": 470,
        "power": 1
      },
      {
        "x": 481,
        "y": 336,
        "a": 0,
        "bandpass": 650,
        "power": 0.5
      },
      {
        "x": 363,
        "y": 270,
        "a": -1.5707963267948966,
        "bandpass": 470,
        "power": 0.5
      },
      {
        "x": 112,
        "y": 515,
        "a": 0,
        "bandpass": 590,
        "power": 1
      }
    ],
    "walls": [
      {
        "id": "mix-bank",
        "x": 146,
        "y": 372,
        "w": 154,
        "h": 14
      },
      {
        "id": "blue-feed-bank",
        "x": 268,
        "y": 159,
        "w": 18,
        "h": 98
      },
      {
        "id": "red-feed-shelf",
        "x": 506,
        "y": 394,
        "w": 141,
        "h": 13
      },
      {
        "id": "exit-bank",
        "x": 637,
        "y": 444,
        "w": 18,
        "h": 43
      }
    ],
    "fixed": [],
    "requiredTypes": [],
    "requiredControlIds": [
      "red-dose",
      "blue-dose",
      "recipe-gate"
    ],
    "displayNumber": 283,
    "puzzleSourceNumber": 283,
    "revision": "cinematic-216-1",
    "limit": 600,
    "training": false,
    "controls": [
      {
        "id": "red-dose",
        "label": "RED BOOST",
        "kind": "source",
        "sourceIndex": 2,
        "initial": 0,
        "answer": 1,
        "anchor": {
          "x": 481,
          "y": 336
        },
        "angles": [
          1.5707963267948966,
          0
        ]
      },
      {
        "id": "blue-dose",
        "label": "BLUE BOOST",
        "kind": "source",
        "sourceIndex": 3,
        "initial": 0,
        "answer": 1,
        "anchor": {
          "x": 363,
          "y": 270
        },
        "angles": [
          0,
          -1.5707963267948966
        ]
      },
      {
        "id": "recipe-gate",
        "kind": "dual",
        "label": "RECIPE GATE",
        "initial": 0,
        "answer": 1,
        "sensors": [
          {
            "id": "red-rich-eye",
            "label": "2 RED : 1 BLUE",
            "recipeLabel": "2 RED : 1 BLUE",
            "x": 748,
            "y": 336,
            "r": 26,
            "i": 0,
            "mode": "mixed",
            "minReflections": 0,
            "precision": {
              "coreRadius": 20
            },
            "components": [
              {
                "nm": 650,
                "halfWidth": 12,
                "minEnergy": 7
              },
              {
                "nm": 470,
                "halfWidth": 12,
                "minEnergy": 7
              }
            ],
            "ratio": [
              1.8,
              2.21
            ],
            "componentPurity": 0.94
          },
          {
            "id": "blue-rich-eye",
            "label": "1 RED : 2 BLUE",
            "recipeLabel": "1 RED : 2 BLUE",
            "x": 363,
            "y": 138,
            "r": 26,
            "i": 0,
            "mode": "mixed",
            "minReflections": 0,
            "precision": {
              "coreRadius": 20
            },
            "components": [
              {
                "nm": 650,
                "halfWidth": 12,
                "minEnergy": 7
              },
              {
                "nm": 470,
                "halfWidth": 12,
                "minEnergy": 7
              }
            ],
            "ratio": [
              0.45,
              0.555
            ],
            "componentPurity": 0.94
          }
        ],
        "door": {
          "wall": {
            "id": "recipe-door",
            "x": 637,
            "y": 487,
            "w": 18,
            "h": 56
          },
          "center": {
            "x": 646,
            "y": 515
          }
        }
      }
    ],
    "designChanges": [
      "A shared 1:1 red-blue input feeds both eyes; neither eye accepts the base ratio.",
      "Independent lamps add a matching half-strength color to each branch. Both opposite recipes must stay in range simultaneously to keep the amber exit open."
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "route-extended",
        "receivers": 0,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      1
    ],
    "solution": [
      {
        "id": "common-mix",
        "type": "beamSplitter",
        "x": 363,
        "y": 336,
        "a": 0.7853981633974483,
        "halfLength": 34,
        "placed": true
      }
    ],
    "targets": [
      {
        "id": "amber-exit",
        "x": 808,
        "y": 515,
        "r": 24,
        "i": 1,
        "minReflections": 0,
        "precision": {
          "coreRadius": 18,
          "purity": 0.91,
          "minEnergy": 5,
          "minBandEnergy": 4
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "common-mix",
        "type": "beamSplitter",
        "x": 363,
        "y": 336,
        "a": 0.7853981633974483,
        "halfLength": 34,
        "placed": true
      },
      {
        "kind": "control",
        "id": "red-dose",
        "value": 1
      },
      {
        "kind": "control",
        "id": "blue-dose",
        "value": 1
      }
    ]
  }
,
  {
    "name": "Close the Door After the Key",
    "nameTh": "ปิดทางกุญแจหลังเปิดกลอน",
    "source": {
      "x": 102,
      "y": 337,
      "a": 0,
      "bandpass": 530,
      "power": 1
    },
    "extraSources": [
      {
        "x": 544,
        "y": 337,
        "a": 0,
        "bandpass": 650,
        "power": 1
      }
    ],
    "walls": [
      {
        "id": "west-upper-bank",
        "x": 223,
        "y": 205,
        "w": 18,
        "h": 106
      },
      {
        "id": "west-lower-bank",
        "x": 223,
        "y": 363,
        "w": 18,
        "h": 80
      },
      {
        "id": "red-upper-bank",
        "x": 659,
        "y": 221,
        "w": 18,
        "h": 90
      },
      {
        "id": "red-lower-bank",
        "x": 659,
        "y": 363,
        "w": 18,
        "h": 109
      },
      {
        "id": "under-key-shelf",
        "x": 305,
        "y": 436,
        "w": 226,
        "h": 13
      }
    ],
    "fixed": [],
    "requiredTypes": [],
    "requiredControlIds": [
      "green-weight",
      "green-latch"
    ],
    "displayNumber": 284,
    "puzzleSourceNumber": 284,
    "revision": "cinematic-216-1",
    "limit": 600,
    "training": false,
    "controls": [
      {
        "id": "green-weight",
        "kind": "weight",
        "label": "GREEN FEED",
        "initial": 0,
        "answer": 0,
        "plateStop": 1,
        "stops": [
          {
            "x": 147,
            "y": 505
          },
          {
            "x": 280,
            "y": 505
          }
        ],
        "door": {
          "wall": {
            "id": "green-door",
            "x": 223,
            "y": 311,
            "w": 18,
            "h": 52
          },
          "center": {
            "x": 232,
            "y": 337
          }
        }
      },
      {
        "id": "green-latch",
        "kind": "latch",
        "label": "GREEN KEY",
        "initial": 0,
        "answer": 1,
        "sensor": {
          "id": "green-key",
          "x": 395,
          "y": 141,
          "r": 25,
          "i": 2,
          "minReflections": 1,
          "precision": {
            "coreRadius": 18,
            "minEnergy": 5,
            "minBandEnergy": 4,
            "purity": 0.9
          }
        },
        "door": {
          "wall": {
            "id": "red-door",
            "x": 659,
            "y": 311,
            "w": 18,
            "h": 52
          },
          "center": {
            "x": 668,
            "y": 337
          }
        }
      }
    ],
    "designChanges": [
      "The weight lets green reach a splitter: the reflected branch stores a key while the transmitted branch contaminates red.",
      "Return the weight to park: blocking green clears the red exit without resetting the latch."
    ],
    "physicalBeats": [
      {
        "actionIndex": 1,
        "kind": "gate-open",
        "receivers": 0,
        "controls": [
          1
        ]
      },
      {
        "actionIndex": 3,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": [
          1
        ]
      }
    ],
    "cinematicTurningPoints": [
      1,
      3
    ],
    "solution": [
      {
        "id": "key-split",
        "type": "beamSplitter",
        "x": 395,
        "y": 337,
        "a": 0.7853981633974483,
        "halfLength": 34,
        "placed": true
      }
    ],
    "targets": [
      {
        "id": "clean-red-exit",
        "x": 801,
        "y": 337,
        "r": 23,
        "i": 0,
        "minReflections": 0,
        "precision": {
          "coreRadius": 17,
          "purity": 0.89,
          "minEnergy": 7,
          "minBandEnergy": 6
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "key-split",
        "type": "beamSplitter",
        "x": 395,
        "y": 337,
        "a": 0.7853981633974483,
        "halfLength": 34,
        "placed": true
      },
      {
        "kind": "control",
        "id": "green-weight",
        "value": 1
      },
      {
        "kind": "wait",
        "duration": 1,
        "label": "ดูแสงเขียวที่ปนในทางแดงหลังเปิดกลอน"
      },
      {
        "kind": "control",
        "id": "green-weight",
        "value": 0
      }
    ]
  }
,
  {
    "name": "Red Through, Blue Around",
    "nameTh": "แดงผ่านช่อง น้ำเงินอ้อม",
    "source": {
      "x": 105,
      "y": 337,
      "a": 0,
      "bandpass": 650,
      "power": 1
    },
    "extraSources": [
      {
        "x": 105,
        "y": 337,
        "a": 0,
        "bandpass": 530,
        "power": 1
      },
      {
        "x": 410,
        "y": 132,
        "a": 1.5707963267948966,
        "bandpass": 470,
        "power": 1
      }
    ],
    "walls": [
      {
        "id": "window-upper",
        "x": 482,
        "y": 129,
        "w": 16,
        "h": 157
      },
      {
        "id": "window-lower",
        "x": 482,
        "y": 368,
        "w": 16,
        "h": 89
      },
      {
        "id": "rear-bay",
        "x": 684,
        "y": 401,
        "w": 18,
        "h": 103
      },
      {
        "id": "red-shelf",
        "x": 172,
        "y": 389,
        "w": 152,
        "h": 13
      }
    ],
    "fixed": [],
    "requiredTypes": [],
    "requiredControlIds": [
      "crossing-color-window"
    ],
    "displayNumber": 285,
    "puzzleSourceNumber": 285,
    "revision": "cinematic-216-1",
    "limit": 600,
    "training": false,
    "controls": [
      {
        "id": "crossing-color-window",
        "kind": "filter",
        "label": "CROSSING FILTER",
        "initial": 0,
        "answer": 1,
        "anchor": {
          "x": 310,
          "y": 294
        },
        "window": {
          "id": "cross-window",
          "x": 386,
          "y": 313,
          "w": 48,
          "h": 48
        }
      }
    ],
    "designChanges": [
      "The clear window passes blue to its own receiver but mixes green into red.",
      "Red mode cleans the horizontal signal and blocks straight blue. Two mirrors detour blue outside the shared filter footprint."
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": [
          0
        ]
      },
      {
        "actionIndex": 3,
        "kind": "receiver-lit",
        "receivers": 2,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      3
    ],
    "solution": [
      {
        "id": "blue-out",
        "type": "mirror",
        "x": 410,
        "y": 236,
        "a": -0.37187779214943006,
        "halfLength": 36,
        "placed": true
      },
      {
        "id": "blue-back",
        "type": "mirror",
        "x": 571,
        "y": 411,
        "a": 0.05564857641357834,
        "halfLength": 36,
        "placed": true
      }
    ],
    "targets": [
      {
        "id": "red-exit",
        "x": 805,
        "y": 337,
        "r": 24,
        "i": 0,
        "minReflections": 0,
        "precision": {
          "coreRadius": 17,
          "purity": 0.9,
          "minEnergy": 6,
          "minBandEnergy": 5
        }
      },
      {
        "id": "blue-exit",
        "x": 410,
        "y": 551,
        "r": 27,
        "i": 3,
        "minReflections": 0,
        "precision": {
          "coreRadius": 21,
          "purity": 0.89,
          "minEnergy": 5,
          "minBandEnergy": 4
        }
      }
    ],
    "actions": [
      {
        "kind": "control",
        "id": "crossing-color-window",
        "value": 1
      },
      {
        "kind": "wait",
        "duration": 1,
        "label": "ดูแสงแดงผ่านช่องและตัวรับน้ำเงินดับ"
      },
      {
        "kind": "optic",
        "id": "blue-out",
        "type": "mirror",
        "x": 410,
        "y": 236,
        "a": -0.37187779214943006,
        "halfLength": 36,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "blue-back",
        "type": "mirror",
        "x": 571,
        "y": 411,
        "a": 0.05564857641357834,
        "halfLength": 36,
        "placed": true
      }
    ]
  }
,
  {
    "name": "One Mirror, Two Faces",
    "nameTh": "กระจกบานเดียว สองด้าน",
    "source": {
      "x": 125,
      "y": 291,
      "a": 0,
      "bandpass": 650,
      "power": 1
    },
    "extraSources": [
      {
        "x": 125,
        "y": 379,
        "a": 0,
        "bandpass": 650,
        "power": 1
      },
      {
        "x": 817,
        "y": 308,
        "a": 3.141592653589793,
        "bandpass": 470,
        "power": 1
      },
      {
        "x": 817,
        "y": 362,
        "a": 3.141592653589793,
        "bandpass": 470,
        "power": 1
      }
    ],
    "walls": [
      {
        "id": "left-bank",
        "x": 232,
        "y": 427,
        "w": 176,
        "h": 15
      },
      {
        "id": "upper-feed-frame",
        "x": 683,
        "y": 164,
        "w": 17,
        "h": 47
      },
      {
        "id": "bottom-bay",
        "x": 555,
        "y": 462,
        "w": 121,
        "h": 16
      },
      {
        "id": "pump-platform",
        "x": 251,
        "y": 181,
        "w": 141,
        "h": 17
      }
    ],
    "fixed": [],
    "requiredTypes": [],
    "requiredControlIds": [
      "upper-blue-feed",
      "lower-blue-aim"
    ],
    "displayNumber": 286,
    "puzzleSourceNumber": 286,
    "revision": "cinematic-216-1",
    "limit": 600,
    "training": false,
    "controls": [
      {
        "id": "upper-blue-feed",
        "kind": "gate",
        "label": "BLUE SHUTTER",
        "initial": 0,
        "answer": 1,
        "anchor": {
          "x": 763,
          "y": 285
        },
        "doors": [
          {
            "wall": {
              "id": "upper-shutter-park",
              "x": 683,
              "y": 211,
              "w": 17,
              "h": 23
            },
            "center": {"x": 691.5, "y": 222.5}
          },
          {
            "wall": {
              "id": "upper-shutter-closed",
              "x": 683,
              "y": 290,
              "w": 17,
              "h": 39
            },
            "center": {"x": 691.5, "y": 309.5}
          }
        ]
      },
      {
        "id": "lower-blue-aim",
        "kind": "source",
        "sourceIndex": 3,
        "label": "BLUE LAMP AIM",
        "initial": 0,
        "answer": 1,
        "anchor": {
          "x": 817,
          "y": 362
        },
        "angles": [
          0,
          3.141592653589793
        ]
      }
    ],
    "designChanges": [
      "The inward face combines two red reflections at the near receiver; the reverse face spreads blue toward two outside receivers.",
      "An upper shutter and a lower steerable blue lamp separately enable the two reverse paths."
    ],
    "physicalBeats": [
      {
        "actionIndex": 0,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": []
      },
      {
        "actionIndex": 2,
        "kind": "receiver-lit",
        "receivers": 2,
        "controls": []
      }
    ],
    "cinematicTurningPoints": [
      0,
      2
    ],
    "solution": [
      {
        "id": "two-face",
        "type": "concaveMirror",
        "x": 542,
        "y": 335,
        "a": 3.141592653589793,
        "placed": true
      }
    ],
    "targets": [
      {
        "id": "red-focus",
        "x": 465,
        "y": 335,
        "r": 27,
        "i": 0,
        "minReflections": 1,
        "precision": {
          "coreRadius": 20,
          "purity": 0.92,
          "minEnergy": 30,
          "minBandEnergy": 6
        }
      },
      {
        "id": "blue-high",
        "x": 750,
        "y": 234,
        "r": 26,
        "i": 3,
        "minReflections": 1,
        "precision": {
          "coreRadius": 20,
          "purity": 0.9,
          "minEnergy": 4,
          "minBandEnergy": 3
        }
      },
      {
        "id": "blue-low",
        "x": 750,
        "y": 436,
        "r": 26,
        "i": 3,
        "minReflections": 1,
        "precision": {
          "coreRadius": 20,
          "purity": 0.9,
          "minEnergy": 4,
          "minBandEnergy": 3
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "two-face",
        "type": "concaveMirror",
        "x": 542,
        "y": 335,
        "a": 3.141592653589793,
        "placed": true
      },
      {
        "kind": "wait",
        "duration": 1,
        "label": "ดูแสงแดงรวมกันตรงตัวรับ"
      },
      {
        "kind": "control",
        "id": "upper-blue-feed",
        "value": 1
      },
      {
        "kind": "wait",
        "duration": 0.8,
        "label": "ดูน้ำเงินแยกไปตัวรับด้านแรก"
      },
      {
        "kind": "control",
        "id": "lower-blue-aim",
        "value": 1
      }
    ]
  }
,
  {
    "name": "Send Red Back, Keep the Fan",
    "nameTh": "ส่งแดงย้อนกลับ ให้พัดแสงไปต่อ",
    "source": {
      "x": 110,
      "y": 350,
      "a": 0,
      "power": 1
    },
    "walls": [
      {
        "id": "upper-shelf",
        "x": 211,
        "y": 237,
        "w": 174,
        "h": 14
      },
      {
        "id": "glass-bay-floor",
        "x": 293,
        "y": 445,
        "w": 123,
        "h": 14
      },
      {
        "id": "fan-right-post",
        "x": 675,
        "y": 208,
        "w": 17,
        "h": 143
      },
      {
        "id": "return-foot",
        "x": 153,
        "y": 511,
        "w": 101,
        "h": 14
      }
    ],
    "fixed": [],
    "requiredTypes": [],
    "requiredControlIds": [
      "return-shutter"
    ],
    "displayNumber": 287,
    "puzzleSourceNumber": 287,
    "revision": "cinematic-216-1",
    "limit": 600,
    "training": false,
    "controls": [
      {
        "id": "return-shutter",
        "kind": "gate",
        "label": "RETURN",
        "initial": 0,
        "answer": 1,
        "anchor": {
          "x": 278,
          "y": 515
        },
        "doors": [
          {
            "wall": {
              "id": "return-shutter-park",
              "x": 210,
              "y": 478,
              "w": 18,
              "h": 30
            },
            "center": {
              "x": 219,
              "y": 493
            }
          },
          {
            "wall": {
              "id": "return-shutter-closed",
              "x": 210,
              "y": 365,
              "w": 18,
              "h": 98
            },
            "center": {
              "x": 219,
              "y": 414
            }
          }
        ]
      }
    ],
    "designChanges": [
      "The prism spreads the white lamp. The coated mirror sends red back through the same prism and transmits the rest into the forward receiver.",
      "The red shutter crosses only the return lane. The fan can qualify while red is still stopped."
    ],
    "physicalBeats": [
      {
        "actionIndex": 1,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": []
      },
      {
        "actionIndex": 3,
        "kind": "receiver-lit",
        "receivers": 2,
        "controls": [
          0
        ]
      }
    ],
    "cinematicTurningPoints": [
      1,
      3
    ],
    "solution": [
      {
        "id": "glass",
        "type": "prism",
        "x": 330,
        "y": 320,
        "a": -0.2,
        "placed": true
      },
      {
        "x": 483.733179695257,
        "y": 240.6182033817397,
        "id": "red-return",
        "type": "redDichroic",
        "a": -0.7366070753910234,
        "halfLength": 30,
        "placed": true
      }
    ],
    "targets": [
      {
        "id": "red-return-exit",
        "x": 114.54938966338639,
        "y": 415.7066169145968,
        "i": 0,
        "r": 27,
        "minReflections": 1,
        "requiredTypes": [
          "prism",
          "redDichroic"
        ],
        "precision": {
          "coreRadius": 22,
          "nominalWindow": 18,
          "centroidTolerance": 15,
          "purity": 0.89,
          "minEnergy": 14,
          "minBandEnergy": 4
        }
      },
      {
        "id": "forward-fan",
        "x": 616.742834767038,
        "y": 125,
        "i": 2,
        "r": 33,
        "mode": "broadband",
        "minBands": 3,
        "minReflections": 0,
        "requiredTypes": [
          "prism",
          "redDichroic"
        ],
        "precision": {
          "coreRadius": 27,
          "minEnergy": 15,
          "minBandEnergy": 2.5
        }
      }
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "glass",
        "type": "prism",
        "x": 330,
        "y": 320,
        "a": -0.2,
        "placed": true
      },
      {
        "kind": "optic",
        "x": 483.733179695257,
        "y": 240.6182033817397,
        "id": "red-return",
        "type": "redDichroic",
        "a": -0.7366070753910234,
        "halfLength": 30,
        "placed": true
      },
      {
        "kind": "wait",
        "duration": 1,
        "label": "ดูพัดแสงไปต่อแม้ทางกลับสีแดงยังปิด"
      },
      {
        "kind": "control",
        "id": "return-shutter",
        "value": 1
      }
    ]
  }
,
  {
    "name": "The Shared Slot Test",
    "nameTh": "ทดสอบทีละช่อง แล้วเปิดคู่",
    "source": {
      "x": 110,
      "y": 388,
      "a": 0,
      "bandpass": 530,
      "power": 1
    },
    "walls": [
      {
        "id": "low-floor",
        "x": 172,
        "y": 476,
        "w": 163,
        "h": 15
      },
      {
        "id": "between-routes",
        "x": 372,
        "y": 296,
        "w": 67,
        "h": 17
      },
      {
        "id": "upper-eave",
        "x": 551,
        "y": 122,
        "w": 163,
        "h": 13
      },
      {
        "id": "exit-shelf",
        "x": 564,
        "y": 301,
        "w": 169,
        "h": 15
      }
    ],
    "fixed": [],
    "displayNumber": 288,
    "puzzleSourceNumber": 288,
    "revision": "cinematic-216-1",
    "limit": 600,
    "training": false,
    "requiredTypes": [
      "beamSplitter",
      "mirror"
    ],
    "requiredControlIds": [
      "test-panel"
    ],
    "solution": [
      {
        "id": "divide",
        "type": "beamSplitter",
        "x": 296,
        "y": 388,
        "a": 0.7853981633974483,
        "halfLength": 52,
        "placed": true
      },
      {
        "id": "top-turn",
        "type": "mirror",
        "x": 296,
        "y": 220,
        "a": 0.7853981633974483,
        "halfLength": 48,
        "placed": true
      }
    ],
    "controls": [
      {
        "id": "test-panel",
        "kind": "rail",
        "label": "SLOTS",
        "initial": 0,
        "answer": 1,
        "stops": [
          {
            "x": 490,
            "y": 220
          },
          {
            "x": 490,
            "y": 292
          },
          {
            "x": 490,
            "y": 388
          }
        ],
        "size": {
          "w": 28,
          "h": 390
        },
        "holes": [
          {
            "x": -15,
            "y": -85,
            "w": 30,
            "h": 26
          },
          {
            "x": -15,
            "y": -13,
            "w": 30,
            "h": 26
          },
          {
            "x": -15,
            "y": 83,
            "w": 30,
            "h": 26
          }
        ]
      }
    ],
    "targets": [
      {
        "id": "upper-exit",
        "x": 691,
        "y": 220,
        "r": 24,
        "mode": "band",
        "i": 2,
        "nm": 530,
        "requiredTypes": [
          "beamSplitter"
        ],
        "minReflections": 2,
        "precision": {
          "coreRadius": 15,
          "minEnergy": 8.2,
          "minBandEnergy": 7.38,
          "purity": 0.88
        }
      },
      {
        "id": "lower-exit",
        "x": 661,
        "y": 388,
        "r": 24,
        "mode": "band",
        "i": 2,
        "nm": 530,
        "requiredTypes": [
          "beamSplitter"
        ],
        "minReflections": 0,
        "precision": {
          "coreRadius": 15,
          "minEnergy": 8.5,
          "minBandEnergy": 7.65,
          "purity": 0.88
        }
      }
    ],
    "designChanges": [
      "One panel window can test the upper or lower branch on its own. Its separate pair of windows aligns at the middle stop so both receivers stay on.",
      "The splitter feeds the straight route while the mirror turns the other half into the upper slot."
    ],
    "physicalBeats": [
      {
        "actionIndex": 1,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": [
          0
        ]
      },
      {
        "actionIndex": 5,
        "kind": "receiver-lit",
        "receivers": 2,
        "controls": [
          1
        ]
      }
    ],
    "cinematicTurningPoints": [
      1,
      5
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "divide",
        "type": "beamSplitter",
        "x": 296,
        "y": 388,
        "a": 0.7853981633974483,
        "halfLength": 52,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "top-turn",
        "type": "mirror",
        "x": 296,
        "y": 220,
        "a": 0.7853981633974483,
        "halfLength": 48,
        "placed": true
      },
      {
        "kind": "wait",
        "duration": 1,
        "label": "ทดสอบช่องบน"
      },
      {
        "kind": "control",
        "id": "test-panel",
        "value": 2
      },
      {
        "kind": "wait",
        "duration": 1,
        "label": "สลับมาทดสอบช่องล่าง"
      },
      {
        "kind": "control",
        "id": "test-panel",
        "value": 1
      }
    ]
  }
,
  {
    "name": "Opposite Light, Shared Glass",
    "nameTh": "สวนแสงผ่านกระจกร่วม",
    "source": {
      "id": "white-lamp",
      "x": 109,
      "y": 320,
      "a": 0,
      "power": 1
    },
    "extraSources": [
      {
        "id": "blue-lamp",
        "x": 797,
        "y": 360,
        "a": 3.141592653589793,
        "bandpass": 470,
        "power": 1
      }
    ],
    "fixed": [],
    "walls": [
      {
        "id": "far-blue-corner",
        "x": 291,
        "y": 416,
        "w": 81,
        "h": 16
      },
      {
        "id": "high-red-shelf",
        "x": 354,
        "y": 184,
        "w": 65,
        "h": 15
      },
      {
        "id": "right-divider",
        "x": 564,
        "y": 334,
        "w": 156,
        "h": 12
      },
      {
        "id": "blue-foot",
        "x": 492,
        "y": 503,
        "w": 161,
        "h": 17
      }
    ],
    "requiredTypes": [
      "mirror"
    ],
    "requiredControlIds": [
      "red-wheel"
    ],
    "displayNumber": 289,
    "puzzleSourceNumber": 289,
    "revision": "cinematic-216-1",
    "limit": 600,
    "training": false,
    "controls": [
      {
        "id": "red-wheel",
        "kind": "filter",
        "label": "FILTER",
        "initial": 0,
        "answer": 1,
        "anchor": {
          "x": 460,
          "y": 229
        },
        "window": {
          "id": "red-filter",
          "x": 442,
          "y": 220,
          "w": 36,
          "h": 18
        }
      }
    ],
    "solution": [
      {
        "id": "shared-turn",
        "type": "mirror",
        "x": 440,
        "y": 340,
        "a": 0.7853981633974483,
        "halfLength": 52,
        "placed": true
      },
      {
        "id": "blue-turn",
        "type": "mirror",
        "x": 420,
        "y": 484,
        "a": 0.7853981633974483,
        "halfLength": 52,
        "placed": true
      }
    ],
    "targets": [
      {
        "id": "red-exit",
        "x": 460,
        "y": 145,
        "r": 25,
        "nm": 650,
        "i": 0,
        "minReflections": 1,
        "minFilters": 1,
        "precision": {
          "coreRadius": 16,
          "minEnergy": 9,
          "minBandEnergy": 7,
          "purity": 0.91
        }
      },
      {
        "id": "blue-exit",
        "x": 185,
        "y": 484,
        "r": 23,
        "nm": 470,
        "i": 3,
        "minReflections": 2,
        "precision": {
          "coreRadius": 15,
          "minEnergy": 8,
          "minBandEnergy": 7,
          "purity": 0.92
        }
      }
    ],
    "designChanges": [
      "Opposite rays hit separate points on one plane mirror. Its white branch heads to a color wheel; its blue branch bends the other way and needs a second turn.",
      "Switching the wheel clears contamination from red without dimming the blue receiver."
    ],
    "physicalBeats": [
      {
        "actionIndex": 1,
        "kind": "receiver-lit",
        "receivers": 1,
        "controls": []
      },
      {
        "actionIndex": 3,
        "kind": "receiver-lit",
        "receivers": 2,
        "controls": [
          0
        ]
      }
    ],
    "cinematicTurningPoints": [
      1,
      3
    ],
    "actions": [
      {
        "kind": "optic",
        "id": "shared-turn",
        "type": "mirror",
        "x": 440,
        "y": 340,
        "a": 0.7853981633974483,
        "halfLength": 52,
        "placed": true
      },
      {
        "kind": "optic",
        "id": "blue-turn",
        "type": "mirror",
        "x": 420,
        "y": 484,
        "a": 0.7853981633974483,
        "halfLength": 52,
        "placed": true
      },
      {
        "kind": "wait",
        "duration": 1,
        "label": "ดูน้ำเงินถึงตัวรับแม้ทางแดงยังปนสี"
      },
      {
        "kind": "control",
        "id": "red-wheel",
        "value": 1
      }
    ]
  }
];
