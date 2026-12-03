/* Generated from tools/author-focus.cjs; physical reference actions, 037–108. */
(function(root){'use strict';
const levels=[
 {
  "displayNumber": 37,
  "revision": "campaign-216-1",
  "name": "ชามรับแสง",
  "nameTh": "ชามรับแสง",
  "source": {
   "x": 561,
   "y": 280,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 509,
    "y": 280,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "concaveMirror",
    "x": 535,
    "y": 470,
    "a": 4.91238898038469,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 566.3352238826978,
    "y": 399.4760405687825,
    "r": 18,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 14.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 26,
     "minBandEnergy": 26
    }
   }
  ],
  "walls": [],
  "controls": [],
  "requiredTypes": [],
  "limit": 160,
  "hints": [
   "พลิกทางแสงด้วยด้านเว้าของกระจก",
   "หมุนด้านเว้าเข้าหาชุดแสง สังเกตว่าลำริมทั้งสองย้อนมาเจอกันตรงไหน แล้วพาจุดนั้นลงหาเป้า",
   "ลำสะท้อนอย่างน้อยสองลำให้พลังงานถึงเกณฑ์ที่เป้าเขียว"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 535,
    "y": 470,
    "a": 4.91238898038469,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "starts": {
   "curve": {
    "x": 535,
    "y": 470,
    "a": 4.67238898038469,
    "placed": true
   }
  },
  "initialSelection": "curve",
  "lesson": {
   "id": "lesson-037",
   "chapter": "ห้องรวมแสง",
   "focus": "พลิกทางแสงด้วยด้านเว้าของกระจก"
  },
  "objective": "ลำสะท้อนอย่างน้อยสองลำให้พลังงานถึงเกณฑ์ที่เป้าเขียว",
  "description": "ลำสะท้อนอย่างน้อยสองลำให้พลังงานถึงเกณฑ์ที่เป้าเขียว"
 },
 {
  "displayNumber": 38,
  "revision": "campaign-216-1",
  "name": "เงาใต้ระเบียง",
  "nameTh": "เงาใต้ระเบียง",
  "source": {
   "x": 485,
   "y": 374,
   "a": 3.141592653589793,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 485,
    "y": 322,
    "a": 3.141592653589793,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "concaveMirror",
    "x": 295,
    "y": 348,
    "a": 6.033185307179586,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 360.985180730523,
    "y": 309.9176301681171,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 26,
     "minBandEnergy": 26
    }
   }
  ],
  "walls": [
   {
    "id": "balcony",
    "x": 188,
    "y": 145,
    "w": 15,
    "h": 405
   }
  ],
  "controls": [],
  "requiredTypes": [],
  "limit": 160,
  "hints": [
   "พลิกทางแสงด้วยด้านเว้าของกระจก",
   "วางกระจกใต้เป้า หงายด้านเว้ารับแสงแล้วเอียงให้ลำย้อนเฉียงเข้าช่องใต้ระเบียง",
   "เป้าในเว้าผนังรับเขียวครบเกณฑ์"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 295,
    "y": 348,
    "a": 6.033185307179586,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-037",
   "chapter": "ห้องรวมแสง",
   "focus": "พลิกทางแสงด้วยด้านเว้าของกระจก"
  },
  "objective": "เป้าในเว้าผนังรับเขียวครบเกณฑ์",
  "description": "เป้าในเว้าผนังรับเขียวครบเกณฑ์"
 },
 {
  "displayNumber": 39,
  "revision": "campaign-216-1",
  "name": "ริมแอ่ง",
  "nameTh": "ริมแอ่ง",
  "source": {
   "x": 478,
   "y": 415,
   "a": 4.71238898038469,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 542,
    "y": 415,
    "a": 4.71238898038469,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "concaveMirror",
    "x": 510,
    "y": 225,
    "a": 8.073981633974483,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 475.38671589963064,
    "y": 292.8113002932174,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 26,
     "minBandEnergy": 26
    }
   }
  ],
  "walls": [
   {
    "id": "island",
    "shape": "circle",
    "x": 415,
    "y": 393,
    "r": 36
   }
  ],
  "controls": [],
  "requiredTypes": [],
  "limit": 160,
  "hints": [
   "พลิกทางแสงด้วยด้านเว้าของกระจก",
   "ขยับกระจกให้รับทั้งสองลำ แล้วเอียงให้จุดบรรจบพ้นยอดเกาะ",
   "เป้าขวาบนสว่างจากสองลำพร้อมกัน"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 510,
    "y": 225,
    "a": 8.073981633974483,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "starts": {
   "curve": {
    "x": 570,
    "y": 225,
    "a": 8.073981633974483,
    "placed": true
   }
  },
  "initialSelection": "curve",
  "lesson": {
   "id": "lesson-037",
   "chapter": "ห้องรวมแสง",
   "focus": "พลิกทางแสงด้วยด้านเว้าของกระจก"
  },
  "objective": "เป้าขวาบนสว่างจากสองลำพร้อมกัน",
  "description": "เป้าขวาบนสว่างจากสองลำพร้อมกัน"
 },
 {
  "displayNumber": 40,
  "revision": "campaign-216-1",
  "name": "ขีดบนพื้น",
  "nameTh": "ขีดบนพื้น",
  "source": {
   "x": 456,
   "y": 281,
   "a": 1.5707963267948966,
   "bandpass": 590,
   "power": 1
  },
  "extraSources": [
   {
    "x": 404,
    "y": 281,
    "a": 1.5707963267948966,
    "bandpass": 590,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "concaveMirror",
    "x": 430,
    "y": 471,
    "a": 4.83238898038469,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 449.40507155218387,
    "y": 395.1503489862305,
    "r": 14,
    "i": 1,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 26,
     "minBandEnergy": 26
    }
   }
  ],
  "walls": [],
  "controls": [],
  "requiredTypes": [],
  "limit": 160,
  "hints": [
   "กะระยะระหว่างผิวกระจกกับจุดรวมแสง",
   "เลื่อนกระจกตามแนวแสงทีละขีด สังเกตจุดรวมเลื่อนตามผิวกระจก แล้วหยุดเมื่อทับเป้า",
   "แกนเป้าอำพันรับแสงครบเกณฑ์"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 430,
    "y": 471,
    "a": 4.83238898038469,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "starts": {
   "curve": {
    "x": 430,
    "y": 391,
    "a": 4.83238898038469,
    "placed": true
   }
  },
  "initialSelection": "curve",
  "guides": [
   {
    "x": 430,
    "y": 391
   },
   {
    "x": 430,
    "y": 431
   },
   {
    "x": 430,
    "y": 471
   }
  ],
  "lesson": {
   "id": "lesson-040",
   "chapter": "ห้องรวมแสง",
   "focus": "กะระยะระหว่างผิวกระจกกับจุดรวมแสง"
  },
  "objective": "แกนเป้าอำพันรับแสงครบเกณฑ์",
  "description": "แกนเป้าอำพันรับแสงครบเกณฑ์"
 },
 {
  "displayNumber": 41,
  "revision": "campaign-216-1",
  "name": "แอ่งยาว",
  "nameTh": "แอ่งยาว",
  "source": {
   "x": 481.7191643233401,
   "y": 214.4658919104708,
   "a": 1.9207963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 432.87178325527645,
    "y": 196.63520592278732,
    "a": 1.9207963267948966,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "concaveMirror",
    "x": 375,
    "y": 431,
    "a": 4.84238898038469,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 366.5542800580015,
    "y": 354.6616971956461,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 26,
     "minBandEnergy": 26
    }
   }
  ],
  "walls": [
   {
    "id": "long-basin",
    "x": 245,
    "y": 148,
    "w": 15,
    "h": 400
   }
  ],
  "controls": [],
  "requiredTypes": [],
  "limit": 160,
  "hints": [
   "กะระยะระหว่างผิวกระจกกับจุดรวมแสง",
   "วางกระจกเลยเป้าไปตามแนวขาเข้า จากนั้นเลื่อนกลับตามแกนเอียงจนลำริมตกในวงเดียวกัน",
   "เป้ารับลำริมทั้งคู่ได้"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 375,
    "y": 431,
    "a": 4.84238898038469,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-040",
   "chapter": "ห้องรวมแสง",
   "focus": "กะระยะระหว่างผิวกระจกกับจุดรวมแสง"
  },
  "objective": "เป้ารับลำริมทั้งคู่ได้",
  "description": "เป้ารับลำริมทั้งคู่ได้"
 },
 {
  "displayNumber": 42,
  "revision": "campaign-216-1",
  "name": "ปากบ่อ",
  "nameTh": "ปากบ่อ",
  "source": {
   "x": 641,
   "y": 150,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 589,
    "y": 150,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "concaveMirror",
    "x": 345,
    "y": 372,
    "a": 6.483185307179586,
    "placed": true
   }
  ],
  "fixed": [
   {
    "id": "ceiling",
    "type": "mirror",
    "x": 615,
    "y": 372,
    "a": 0.7853981633974483,
    "placed": true,
    "halfLength": 65,
    "mounted": true
   }
  ],
  "targets": [
   {
    "x": 415.5239594312175,
    "y": 403.33522388269785,
    "r": 15,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 12,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 26,
     "minBandEnergy": 26
    }
   }
  ],
  "walls": [],
  "controls": [],
  "requiredTypes": [],
  "limit": 160,
  "hints": [
   "กะระยะระหว่างผิวกระจกกับจุดรวมแสง",
   "อ่านทิศแสงจากกระจกติดฉาก กะระยะจากปากบ่อลงมาแล้วเลื่อนกระจกเว้าให้แสงย้อนขึ้นถึงริมช่อง",
   "เป้าที่ปากบ่อรับพลังงานครบจากด้านล่าง"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 345,
    "y": 372,
    "a": 6.483185307179586,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "starts": {
   "curve": {
    "x": 280,
    "y": 372,
    "a": 6.483185307179586,
    "placed": true
   }
  },
  "initialSelection": "curve",
  "lesson": {
   "id": "lesson-040",
   "chapter": "ห้องรวมแสง",
   "focus": "กะระยะระหว่างผิวกระจกกับจุดรวมแสง"
  },
  "objective": "เป้าที่ปากบ่อรับพลังงานครบจากด้านล่าง",
  "description": "เป้าที่ปากบ่อรับพลังงานครบจากด้านล่าง"
 },
 {
  "displayNumber": 43,
  "revision": "campaign-216-1",
  "name": "พับข้อศอก",
  "nameTh": "พับข้อศอก",
  "source": {
   "x": 504,
   "y": 283,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 492,
    "y": 283,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "fold",
    "type": "mirror",
    "x": 509.7431693371458,
    "y": 445.2201517679555,
    "a": -0.19195348271897794,
    "placed": true,
    "halfLength": 18
   }
  ],
  "fixed": [
   {
    "id": "curve",
    "type": "concaveMirror",
    "x": 498,
    "y": 473,
    "a": 4.91238898038469,
    "placed": true,
    "mounted": true
   }
  ],
  "targets": [
   {
    "x": 475.6741467347036,
    "y": 411.1511291655133,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 25,
     "minBandEnergy": 25
    }
   }
  ],
  "walls": [],
  "controls": [],
  "requiredTypes": [],
  "limit": 160,
  "hints": [
   "พับทางสะท้อนก่อนถึงจุดรวม",
   "วางกระจกแบนขวางชุดแสงสะท้อนก่อนชนผนัง แล้วพับทั้งชุดขึ้นแขนทางเดิน",
   "จุดรวมตกในเป้าปลายแขนบน"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "fold",
    "x": 509.7431693371458,
    "y": 445.2201517679555,
    "a": -0.19195348271897794,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-043",
   "chapter": "ห้องรวมแสง",
   "focus": "พับทางสะท้อนก่อนถึงจุดรวม"
  },
  "objective": "จุดรวมตกในเป้าปลายแขนบน",
  "description": "จุดรวมตกในเป้าปลายแขนบน"
 },
 {
  "displayNumber": 44,
  "revision": "campaign-216-1",
  "name": "ห้องข้างบ่อ",
  "nameTh": "ห้องข้างบ่อ",
  "source": {
   "x": 392,
   "y": 435,
   "a": 4.71238898038469,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 404,
    "y": 435,
    "a": 4.71238898038469,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "fold",
    "type": "mirror",
    "x": 386.2568306628542,
    "y": 272.77984823204457,
    "a": -0.19195348271897877,
    "placed": true,
    "halfLength": 18
   }
  ],
  "fixed": [
   {
    "id": "curve",
    "type": "concaveMirror",
    "x": 398,
    "y": 245,
    "a": 8.053981633974482,
    "placed": true,
    "mounted": true
   }
  ],
  "targets": [
   {
    "x": 420.32585326529664,
    "y": 306.8488708344869,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 25,
     "minBandEnergy": 25
    }
   }
  ],
  "walls": [],
  "controls": [],
  "requiredTypes": [],
  "limit": 160,
  "hints": [
   "พับทางสะท้อนก่อนถึงจุดรวม",
   "เลื่อนกระจกแบนไปใกล้จุดที่ชุดแสงแคบลง แล้วหมุนให้ลำที่รับได้ทั้งหมดเข้าห้องข้าง",
   "เป้าหลังผนังซ้ายรับแสงครบเกณฑ์"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "fold",
    "x": 386.2568306628542,
    "y": 272.77984823204457,
    "a": -0.19195348271897877,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "starts": {
   "fold": {
    "x": 476.2568306628542,
    "y": 272.77984823204457,
    "a": -0.19195348271897877,
    "placed": true
   }
  },
  "initialSelection": "fold",
  "lesson": {
   "id": "lesson-043",
   "chapter": "ห้องรวมแสง",
   "focus": "พับทางสะท้อนก่อนถึงจุดรวม"
  },
  "objective": "เป้าหลังผนังซ้ายรับแสงครบเกณฑ์",
  "description": "เป้าหลังผนังซ้ายรับแสงครบเกณฑ์"
 },
 {
  "displayNumber": 45,
  "revision": "campaign-216-1",
  "name": "พับลงชั้นล่าง",
  "nameTh": "พับลงชั้นล่าง",
  "source": {
   "x": 470,
   "y": 376,
   "a": 3.101592653589793,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 470,
    "y": 364,
    "a": 3.181592653589793,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "concaveMirror",
    "x": 280,
    "y": 370,
    "a": 6.483185307179586,
    "placed": true
   },
   {
    "id": "fold",
    "type": "mirror",
    "x": 326.6159473367004,
    "y": 389.77404915255534,
    "a": -1.7616088855392387,
    "placed": true,
    "halfLength": 18
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 362.7688579726399,
    "y": 353.6211385166159,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 25,
     "minBandEnergy": 25
    }
   }
  ],
  "walls": [],
  "controls": [],
  "requiredTypes": [],
  "limit": 160,
  "hints": [
   "พับทางสะท้อนก่อนถึงจุดรวม",
   "ตั้งกระจกเว้าให้ส่งแสงย้อนเฉียงไปทางช่อง แล้ววางกระจกแบนพับลงพื้นชั้นล่างก่อนลำตัดกัน",
   "ลำที่พับลงไปรวมตรงเป้าชั้นล่าง"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 280,
    "y": 370,
    "a": 6.483185307179586,
    "placed": true
   },
   {
    "kind": "optic",
    "id": "fold",
    "x": 326.6159473367004,
    "y": 389.77404915255534,
    "a": -1.7616088855392387,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-043",
   "chapter": "ห้องรวมแสง",
   "focus": "พับทางสะท้อนก่อนถึงจุดรวม"
  },
  "objective": "ลำที่พับลงไปรวมตรงเป้าชั้นล่าง",
  "description": "ลำที่พับลงไปรวมตรงเป้าชั้นล่าง"
 },
 {
  "displayNumber": 46,
  "revision": "campaign-216-1",
  "name": "หน้าต่างใส",
  "nameTh": "หน้าต่างใส",
  "source": {
   "x": 540,
   "y": 133,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 484,
    "y": 133,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "convexLens",
    "x": 512,
    "y": 323,
    "a": 1.5707963267948966,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 512,
    "y": 434.00199346178954,
    "r": 17,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 13.600000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 26,
     "minBandEnergy": 26
    }
   }
  ],
  "walls": [],
  "controls": [],
  "requiredTypes": [],
  "limit": 160,
  "hints": [
   "ส่งจุดรวมไปอีกด้านด้วยเลนส์นูน",
   "ยกเลนส์ขึ้นให้ลำริมผ่านเนื้อแก้วทั้งสองข้าง สังเกตลำที่วิ่งต่อไปหากันหลังเลนส์",
   "เป้าขวารับพลังงานจากชุดแสงที่รวมกัน"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 512,
    "y": 323,
    "a": 1.5707963267948966,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "starts": {
   "curve": {
    "x": 446,
    "y": 323,
    "a": 1.5707963267948966,
    "placed": true
   }
  },
  "initialSelection": "curve",
  "lesson": {
   "id": "lesson-046",
   "chapter": "ห้องรวมแสง",
   "focus": "ส่งจุดรวมไปอีกด้านด้วยเลนส์นูน"
  },
  "objective": "เป้าขวารับพลังงานจากชุดแสงที่รวมกัน",
  "description": "เป้าขวารับพลังงานจากชุดแสงที่รวมกัน"
 },
 {
  "displayNumber": 47,
  "revision": "campaign-216-1",
  "name": "ฝนสามสาย",
  "nameTh": "ฝนสามสาย",
  "source": {
   "x": 595,
   "y": 381,
   "a": 3.141592653589793,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 595,
    "y": 353,
    "a": 3.141592653589793,
    "bandpass": 530,
    "power": 1
   },
   {
    "x": 595,
    "y": 325,
    "a": 3.141592653589793,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "convexLens",
    "x": 405,
    "y": 353,
    "a": 3.141592653589793,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 293.99800653821035,
    "y": 353,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 43,
     "minBandEnergy": 43
    }
   }
  ],
  "walls": [
   {
    "id": "bridge-a",
    "shape": "polygon",
    "points": [
     {
      "x": 325,
      "y": 173
     },
     {
      "x": 325,
      "y": 328
     },
     {
      "x": 337,
      "y": 328
     },
     {
      "x": 337,
      "y": 173
     }
    ]
   },
   {
    "id": "bridge-b",
    "shape": "polygon",
    "points": [
     {
      "x": 325,
      "y": 378
     },
     {
      "x": 325,
      "y": 533
     },
     {
      "x": 337,
      "y": 533
     },
     {
      "x": 337,
      "y": 378
     }
    ]
   }
  ],
  "controls": [],
  "requiredTypes": [],
  "limit": 160,
  "hints": [
   "ส่งจุดรวมไปอีกด้านด้วยเลนส์นูน",
   "หันแกนเลนส์ตามแนวดิ่ง วางเหนือสะพาน แล้วเลื่อนขึ้นลงหาจุดรวมใต้สะพาน",
   "เป้าล่างได้พลังงานเกินกำลังของสองลำ"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 405,
    "y": 353,
    "a": 3.141592653589793,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-046",
   "chapter": "ห้องรวมแสง",
   "focus": "ส่งจุดรวมไปอีกด้านด้วยเลนส์นูน"
  },
  "objective": "เป้าล่างได้พลังงานเกินกำลังของสองลำ",
  "description": "เป้าล่างได้พลังงานเกินกำลังของสองลำ"
 },
 {
  "displayNumber": 48,
  "revision": "campaign-216-1",
  "name": "หน้าต่างเฉียง",
  "nameTh": "หน้าต่างเฉียง",
  "source": {
   "x": 115,
   "y": 175,
   "a": 0,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 115,
    "y": 225,
    "a": 0,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "convexLens",
    "x": 425,
    "y": 364,
    "a": 1.2207963267948965,
    "placed": true
   }
  ],
  "fixed": [
   {
    "id": "relay",
    "type": "mirror",
    "x": 365,
    "y": 200,
    "a": -0.96076213752155,
    "placed": true,
    "halfLength": 65,
    "mounted": true
   }
  ],
  "targets": [
   {
    "x": 463.8444945799625,
    "y": 470.1718554481975,
    "r": 17,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 13.600000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 25,
     "minBandEnergy": 25
    }
   }
  ],
  "walls": [
   {
    "id": "angled-window-edge",
    "x": 338,
    "y": 445,
    "w": 16,
    "h": 90
   }
  ],
  "controls": [],
  "requiredTypes": [],
  "limit": 160,
  "hints": [
   "ส่งจุดรวมไปอีกด้านด้วยเลนส์นูน",
   "ตามแนวแสงที่ออกจากกระจก วางเลนส์ขวางลำทั้งชุดแล้วตั้งระยะให้จุดรวมอยู่ปลายทางเฉียง",
   "เป้าหลังช่องรับแสงครบเกณฑ์"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 425,
    "y": 364,
    "a": 1.2207963267948965,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-046",
   "chapter": "ห้องรวมแสง",
   "focus": "ส่งจุดรวมไปอีกด้านด้วยเลนส์นูน"
  },
  "objective": "เป้าหลังช่องรับแสงครบเกณฑ์",
  "description": "เป้าหลังช่องรับแสงครบเกณฑ์"
 },
 {
  "displayNumber": 49,
  "revision": "campaign-216-1",
  "name": "รูเข็ม",
  "nameTh": "รูเข็ม",
  "source": {
   "x": 610,
   "y": 135,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 580,
    "y": 135,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   },
   {
    "x": 550,
    "y": 135,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "convexLens",
    "x": 580,
    "y": 325,
    "a": 1.5707963267948966,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 580,
    "y": 434.4542076675776,
    "r": 17,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 13.600000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 43,
     "minBandEnergy": 43
    }
   }
  ],
  "walls": [
   {
    "id": "pinhole-a",
    "shape": "polygon",
    "points": [
     {
      "x": 685,
      "y": 397
     },
     {
      "x": 595.5,
      "y": 397
     },
     {
      "x": 595.5,
      "y": 409
     },
     {
      "x": 685,
      "y": 409
     }
    ]
   },
   {
    "id": "pinhole-b",
    "shape": "polygon",
    "points": [
     {
      "x": 564.5,
      "y": 397
     },
     {
      "x": 475,
      "y": 397
     },
     {
      "x": 475,
      "y": 409
     },
     {
      "x": 564.5,
      "y": 409
     }
    ]
   }
  ],
  "controls": [],
  "requiredTypes": [],
  "limit": 160,
  "hints": [
   "เลือกตำแหน่งที่ลำแสงแคบพอจะผ่านช่อง",
   "เลื่อนเลนส์ให้ช่วงแคบที่สุดของชุดแสงตกที่ช่องก่อนถึงเป้า แล้วดูว่าลำริมพ้นขอบทั้งสอง",
   "เป้ากว้างหลังผนังได้รับครบสามลำ"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 580,
    "y": 325,
    "a": 1.5707963267948966,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "starts": {
   "curve": {
    "x": 580,
    "y": 270,
    "a": 1.5707963267948966,
    "placed": true
   }
  },
  "initialSelection": "curve",
  "lesson": {
   "id": "lesson-049",
   "chapter": "ห้องรวมแสง",
   "focus": "เลือกตำแหน่งที่ลำแสงแคบพอจะผ่านช่อง"
  },
  "objective": "เป้ากว้างหลังผนังได้รับครบสามลำ",
  "description": "เป้ากว้างหลังผนังได้รับครบสามลำ"
 },
 {
  "displayNumber": 50,
  "revision": "campaign-216-1",
  "name": "หน้าต่างแฝด",
  "nameTh": "หน้าต่างแฝด",
  "source": {
   "x": 655,
   "y": 381,
   "a": 3.141592653589793,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 655,
    "y": 323,
    "a": 3.141592653589793,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "convexLens",
    "x": 465,
    "y": 352,
    "a": 3.141592653589793,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 239.7530389679572,
    "y": 352,
    "r": 45,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 36,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 26,
     "minBandEnergy": 26
    }
   }
  ],
  "walls": [
   {
    "id": "twin-first-a",
    "shape": "polygon",
    "points": [
     {
      "x": 372.7530389679572,
      "y": 162
     },
     {
      "x": 372.7530389679572,
      "y": 338
     },
     {
      "x": 384.7530389679572,
      "y": 338
     },
     {
      "x": 384.7530389679572,
      "y": 162
     }
    ]
   },
   {
    "id": "twin-first-b",
    "shape": "polygon",
    "points": [
     {
      "x": 372.7530389679572,
      "y": 366
     },
     {
      "x": 372.7530389679572,
      "y": 542
     },
     {
      "x": 384.7530389679572,
      "y": 542
     },
     {
      "x": 384.7530389679572,
      "y": 366
     }
    ]
   },
   {
    "id": "twin-second-a",
    "shape": "polygon",
    "points": [
     {
      "x": 320.7530389679572,
      "y": 162
     },
     {
      "x": 320.7530389679572,
      "y": 336.5
     },
     {
      "x": 332.7530389679572,
      "y": 336.5
     },
     {
      "x": 332.7530389679572,
      "y": 162
     }
    ]
   },
   {
    "id": "twin-second-b",
    "shape": "polygon",
    "points": [
     {
      "x": 320.7530389679572,
      "y": 367.5
     },
     {
      "x": 320.7530389679572,
      "y": 542
     },
     {
      "x": 332.7530389679572,
      "y": 542
     },
     {
      "x": 332.7530389679572,
      "y": 367.5
     }
    ]
   }
  ],
  "controls": [],
  "requiredTypes": [],
  "limit": 160,
  "hints": [
   "เลือกตำแหน่งที่ลำแสงแคบพอจะผ่านช่อง",
   "เล็งให้จุดรวมอยู่ระหว่างผนัง แบ่งระยะให้ลำริมแคบพอขณะผ่านทั้งช่องแรกและช่องสอง",
   "แสงสองลำริมถึงเป้าพร้อมกัน"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 465,
    "y": 352,
    "a": 3.141592653589793,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-049",
   "chapter": "ห้องรวมแสง",
   "focus": "เลือกตำแหน่งที่ลำแสงแคบพอจะผ่านช่อง"
  },
  "objective": "แสงสองลำริมถึงเป้าพร้อมกัน",
  "description": "แสงสองลำริมถึงเป้าพร้อมกัน"
 },
 {
  "displayNumber": 51,
  "revision": "campaign-216-1",
  "name": "เลื่อนปากช่อง",
  "nameTh": "เลื่อนปากช่อง",
  "source": {
   "x": 115,
   "y": 302,
   "a": 0,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 115,
    "y": 358,
    "a": 0,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "convexLens",
    "x": 305,
    "y": 330,
    "a": 0,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 416.0019934617896,
    "y": 330,
    "r": 21,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 16.8,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 26,
     "minBandEnergy": 26
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "slot-panel",
    "kind": "rail",
    "initial": 0,
    "answer": 1,
    "stops": [
     {
      "x": 368.00199346178965,
      "y": 375
     },
     {
      "x": 368.00199346178965,
      "y": 330
     }
    ],
    "size": {
     "w": 18,
     "h": 118
    },
    "holes": [
     {
      "x": -13,
      "y": -20,
      "w": 26,
      "h": 40
     }
    ]
   }
  ],
  "requiredTypes": [],
  "limit": 160,
  "hints": [
   "เลือกตำแหน่งที่ลำแสงแคบพอจะผ่านช่อง",
   "เลื่อนแผ่นให้ช่องรับกับแกนแสงก่อน แล้วปรับระยะเลนส์ให้ชุดแสงผ่านช่องที่เปิดอยู่",
   "เป้าหลังรางได้แสงเต็มเกณฑ์โดยลำริมทั้งคู่พ้นแผ่น"
  ],
  "actions": [
   {
    "kind": "control",
    "id": "slot-panel",
    "value": 1
   },
   {
    "kind": "optic",
    "id": "curve",
    "x": 305,
    "y": 330,
    "a": 0,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-049",
   "chapter": "ห้องรวมแสง",
   "focus": "เลือกตำแหน่งที่ลำแสงแคบพอจะผ่านช่อง"
  },
  "objective": "เป้าหลังรางได้แสงเต็มเกณฑ์โดยลำริมทั้งคู่พ้นแผ่น",
  "description": "เป้าหลังรางได้แสงเต็มเกณฑ์โดยลำริมทั้งคู่พ้นแผ่น"
 },
 {
  "displayNumber": 52,
  "revision": "campaign-216-1",
  "name": "ระเบียงหันกลับ",
  "nameTh": "ระเบียงหันกลับ",
  "source": {
   "x": 537,
   "y": 125,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 493,
    "y": 125,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "concaveMirror",
    "x": 515,
    "y": 473,
    "a": 5.16238898038469,
    "placed": true
   }
  ],
  "fixed": [
   {
    "id": "entry-lens",
    "type": "convexLens",
    "x": 515,
    "y": 268,
    "a": 1.5707963267948966,
    "placed": true,
    "mounted": true
   }
  ],
  "targets": [
   {
    "x": 787.4136232576097,
    "y": 250.62782542708013,
    "r": 15,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 12,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 24,
     "minBandEnergy": 24
    }
   }
  ],
  "walls": [],
  "controls": [],
  "requiredTypes": [],
  "limit": 160,
  "hints": [
   "อ่านตำแหน่งเป้าเพื่อเลือกสะท้อนกลับหรือส่งทะลุ",
   "สังเกตว่าลำที่ผ่านเลนส์ยังมุ่งออกจากระเบียง รอให้ลำผ่านจุดตัดแล้วตั้งกระจกเว้าพับลำย้อนเฉียงเข้าเป้า",
   "เป้าใต้ระเบียงรับชุดแสงครบ"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 515,
    "y": 473,
    "a": 5.16238898038469,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-052",
   "chapter": "ห้องรวมแสง",
   "focus": "อ่านตำแหน่งเป้าเพื่อเลือกสะท้อนกลับหรือส่งทะลุ"
  },
  "objective": "เป้าใต้ระเบียงรับชุดแสงครบ",
  "description": "เป้าใต้ระเบียงรับชุดแสงครบ"
 },
 {
  "displayNumber": 53,
  "revision": "campaign-216-1",
  "name": "อีกฟากของคาน",
  "nameTh": "อีกฟากของคาน",
  "source": {
   "x": 561,
   "y": 333,
   "a": 0,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 561,
    "y": 387,
    "a": 0,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "convexLens",
    "x": 480,
    "y": 360,
    "a": 3.141592653589793,
    "placed": true
   }
  ],
  "fixed": [
   {
    "id": "return",
    "type": "concaveMirror",
    "x": 690,
    "y": 360,
    "a": 3.141592653589793,
    "placed": true,
    "mounted": true
   }
  ],
  "targets": [
   {
    "x": 106.31732777840125,
    "y": 360,
    "r": 18,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 14.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 23,
     "minBandEnergy": 23
    }
   }
  ],
  "walls": [],
  "controls": [],
  "requiredTypes": [],
  "limit": 160,
  "hints": [
   "อ่านตำแหน่งเป้าเพื่อเลือกสะท้อนกลับหรือส่งทะลุ",
   "ตามแสงขากลับถึงบริเวณที่ลำกาง วางเลนส์ในทางเดินแล้วปรับระยะให้ลำผ่านคานไปพบกันที่เป้า",
   "เป้าฝั่งไกลรับพลังงานครบ"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 480,
    "y": 360,
    "a": 3.141592653589793,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-052",
   "chapter": "ห้องรวมแสง",
   "focus": "อ่านตำแหน่งเป้าเพื่อเลือกสะท้อนกลับหรือส่งทะลุ"
  },
  "objective": "เป้าฝั่งไกลรับพลังงานครบ",
  "description": "เป้าฝั่งไกลรับพลังงานครบ"
 },
 {
  "displayNumber": 54,
  "revision": "campaign-216-1",
  "name": "โถงคู่",
  "nameTh": "โถงคู่",
  "source": {
   "x": 701,
   "y": 276,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 653,
    "y": 276,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   },
   {
    "x": 292,
    "y": 134,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   },
   {
    "x": 238,
    "y": 134,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "concaveMirror",
    "x": 677,
    "y": 466,
    "a": 4.93238898038469,
    "placed": true
   },
   {
    "id": "lens",
    "type": "convexLens",
    "x": 265,
    "y": 324,
    "a": 1.5707963267948966,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 710.9736156491539,
    "y": 396.9063135205406,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 26,
     "minBandEnergy": 26
    }
   },
   {
    "x": 265,
    "y": 435.72076347180297,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 26,
     "minBandEnergy": 26
    }
   }
  ],
  "walls": [
   {
    "id": "two-halls",
    "x": 479,
    "y": 100,
    "w": 16,
    "h": 495
   }
  ],
  "controls": [],
  "requiredTypes": [],
  "limit": 160,
  "hints": [
   "อ่านตำแหน่งเป้าเพื่อเลือกสะท้อนกลับหรือส่งทะลุ",
   "จัดกระจกในโถงบนให้ย้อนกลับ จัดเลนส์ในโถงล่างให้ส่งผ่าน แล้วตรวจทางแสงทั้งสองห้อง",
   "เป้าบนและเป้าล่างสว่างพร้อมกัน"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 677,
    "y": 466,
    "a": 4.93238898038469,
    "placed": true
   },
   {
    "kind": "optic",
    "id": "lens",
    "x": 265,
    "y": 324,
    "a": 1.5707963267948966,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-052",
   "chapter": "ห้องรวมแสง",
   "focus": "อ่านตำแหน่งเป้าเพื่อเลือกสะท้อนกลับหรือส่งทะลุ"
  },
  "objective": "เป้าบนและเป้าล่างสว่างพร้อมกัน",
  "description": "เป้าบนและเป้าล่างสว่างพร้อมกัน"
 },
 {
  "displayNumber": 55,
  "revision": "campaign-216-1",
  "name": "ประตูจำแสง",
  "nameTh": "ประตูจำแสง",
  "source": {
   "x": 415,
   "y": 130,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [],
  "solution": [
   {
    "id": "aim",
    "type": "mirror",
    "x": 415,
    "y": 325,
    "a": -0.24967336084006503,
    "placed": true,
    "halfLength": 36
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 535,
    "y": 545,
    "r": 19,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 15.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 1,
     "minBandEnergy": 1
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "key-1",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 680,
     "y": 325,
     "r": 17,
     "i": 2,
     "minReflections": 0,
     "precision": {
      "coreRadius": 13.600000000000001,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.78,
      "minEnergy": 1,
      "minBandEnergy": 1
     }
    },
    "door": {
     "wall": {
      "id": "key-1-door",
      "x": 461.20000000000005,
      "y": 463.20000000000005,
      "w": 66,
      "h": 14
     },
     "center": {
      "x": 494.20000000000005,
      "y": 470.20000000000005
     }
    }
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "ใช้แสงปลดสลัก แล้วนำลำเดิมไปทำงานต่อ",
   "หมุนกระจกยิงกุญแจจนกลอนถอย จากนั้นหมุนออกจากกุญแจไปหาเป้าที่เพิ่งมองเห็น",
   "กลอนค้างเปิดและเป้าหลังประตูสว่าง"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "aim",
    "x": 415,
    "y": 325,
    "a": -0.7853981633974483,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "optic",
    "id": "aim",
    "x": 415,
    "y": 325,
    "a": -0.24967336084006503,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "starts": {
   "aim": {
    "x": 415,
    "y": 325,
    "a": 0.0003266391599349716,
    "placed": true
   }
  },
  "initialSelection": "aim",
  "lesson": {
   "id": "lesson-055",
   "chapter": "ห้องรวมแสง",
   "focus": "ใช้แสงปลดสลัก แล้วนำลำเดิมไปทำงานต่อ"
  },
  "objective": "กลอนค้างเปิดและเป้าหลังประตูสว่าง",
  "description": "กลอนค้างเปิดและเป้าหลังประตูสว่าง"
 },
 {
  "displayNumber": 56,
  "revision": "campaign-216-1",
  "name": "ส่งกุญแจขึ้นหิ้ง",
  "nameTh": "ส่งกุญแจขึ้นหิ้ง",
  "source": {
   "x": 340,
   "y": 130,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [],
  "solution": [
   {
    "id": "aim",
    "type": "mirror",
    "x": 340,
    "y": 375,
    "a": 0.45163513329733235,
    "placed": true,
    "halfLength": 36
   }
  ],
  "fixed": [
   {
    "id": "relay",
    "type": "mirror",
    "x": 565,
    "y": 243,
    "a": -1.8313584291066198,
    "placed": true,
    "halfLength": 30,
    "mounted": true
   }
  ],
  "targets": [
   {
    "x": 170,
    "y": 509,
    "r": 19,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 15.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 1,
     "minBandEnergy": 1
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "key-1",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 671,
     "y": 244,
     "r": 17,
     "i": 2,
     "minReflections": 0,
     "precision": {
      "coreRadius": 13.600000000000001,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.78,
      "minEnergy": 1,
      "minBandEnergy": 1
     }
    },
    "door": {
     "wall": {
      "id": "key-1-door",
      "x": 220.79999999999995,
      "y": 430.44,
      "w": 14,
      "h": 66
     },
     "center": {
      "x": 227.79999999999995,
      "y": 463.44
     }
    }
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "ใช้แสงปลดสลัก แล้วนำลำเดิมไปทำงานต่อ",
   "ส่งลำขึ้นกระจกติดเพดานให้สะท้อนโดนกุญแจ เมื่อกลอนถอยแล้วนำกระจกชิ้นเดิมมาพับแสงลงประตู",
   "สลักเปิดค้างและเป้าชั้นล่างรับแสง"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "aim",
    "x": 340,
    "y": 375,
    "a": -1.050677106912172,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "optic",
    "id": "aim",
    "x": 340,
    "y": 375,
    "a": 0.45163513329733235,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-055",
   "chapter": "ห้องรวมแสง",
   "focus": "ใช้แสงปลดสลัก แล้วนำลำเดิมไปทำงานต่อ"
  },
  "objective": "สลักเปิดค้างและเป้าชั้นล่างรับแสง",
  "description": "สลักเปิดค้างและเป้าชั้นล่างรับแสง"
 },
 {
  "displayNumber": 57,
  "revision": "campaign-216-1",
  "name": "เลี้ยวกลับหลังไข",
  "nameTh": "เลี้ยวกลับหลังไข",
  "source": {
   "x": 586,
   "y": 250,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 534,
    "y": 250,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "concaveMirror",
    "x": 195,
    "y": 480,
    "a": 5.11238898038469,
    "placed": true
   },
   {
    "id": "lens",
    "type": "convexLens",
    "x": 560,
    "y": 415,
    "a": 1.5707963267948966,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 560,
    "y": 527.4046038927887,
    "r": 17,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 13.600000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 26,
     "minBandEnergy": 26
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "focus-key",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 613.7133045023303,
     "y": 392.2134499697705,
     "r": 16,
     "i": 2,
     "minReflections": 0,
     "precision": {
      "coreRadius": 12.8,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.78,
      "minEnergy": 26,
      "minBandEnergy": 26
     }
    },
    "door": {
     "wall": {
      "id": "focus-key-door",
      "x": 527,
      "y": 492.4046038927887,
      "w": 66,
      "h": 14
     },
     "center": {
      "x": 560,
      "y": 499.4046038927887
     }
    }
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "ใช้แสงปลดสลัก แล้วนำลำเดิมไปทำงานต่อ",
   "ใช้กระจกเว้ารวมแสงย้อนเข้ากุญแจ ย้ายกระจกออกจากทางแล้ววางเลนส์นูนส่งชุดแสงต่อไปยังเป้า",
   "ประตูค้างเปิดและเป้าฝั่งไกลได้พลังงานถึงเกณฑ์"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 560,
    "y": 440,
    "a": 5.11238898038469,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "optic",
    "id": "curve",
    "x": 195,
    "y": 480,
    "a": 5.11238898038469,
    "placed": true
   },
   {
    "kind": "optic",
    "id": "lens",
    "x": 560,
    "y": 415,
    "a": 1.5707963267948966,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-055",
   "chapter": "ห้องรวมแสง",
   "focus": "ใช้แสงปลดสลัก แล้วนำลำเดิมไปทำงานต่อ"
  },
  "objective": "ประตูค้างเปิดและเป้าฝั่งไกลได้พลังงานถึงเกณฑ์",
  "description": "ประตูค้างเปิดและเป้าฝั่งไกลได้พลังงานถึงเกณฑ์"
 },
 {
  "displayNumber": 58,
  "revision": "campaign-216-1",
  "name": "กุญแจหลังบานแรก",
  "nameTh": "กุญแจหลังบานแรก",
  "source": {
   "x": 415,
   "y": 130,
   "a": 1.3838170568759853,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [],
  "solution": [
   {
    "id": "aim",
    "type": "mirror",
    "x": 450,
    "y": 315,
    "a": -0.24317275198813154,
    "placed": true,
    "halfLength": 36
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 525,
    "y": 558,
    "r": 19,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 15.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 1,
     "minBandEnergy": 1
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "key-1",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 693,
     "y": 258,
     "r": 17,
     "i": 2,
     "minReflections": 0,
     "precision": {
      "coreRadius": 13.600000000000001,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.78,
      "minEnergy": 1,
      "minBandEnergy": 1
     }
    },
    "door": {
     "wall": {
      "id": "key-1-door",
      "x": 361.7828454781654,
      "y": 392.6636549211005,
      "w": 70,
      "h": 14
     },
     "center": {
      "x": 396.7828454781654,
      "y": 399.6636549211005
     }
    }
   },
   {
    "id": "key-2",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 340,
     "y": 490,
     "r": 17,
     "i": 2,
     "minReflections": 0,
     "precision": {
      "coreRadius": 13.600000000000001,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.78,
      "minEnergy": 1,
      "minBandEnergy": 1
     }
    },
    "door": {
     "wall": {
      "id": "key-2-door",
      "x": 479.25,
      "y": 509.68999999999994,
      "w": 66,
      "h": 14
     },
     "center": {
      "x": 512.25,
      "y": 516.6899999999999
     }
    }
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "อ่านลำดับของสลักจากสิ่งที่ประตูแต่ละบานบัง",
   "เล็งวงกลมก่อน ตามสายไปดูสามเหลี่ยมที่เพิ่งเผยตัว ยิงสามเหลี่ยมแล้วค่อยหันเข้าหาเป้า",
   "สองกลอนเปิดและเป้าท้ายโถงสว่าง"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "aim",
    "x": 450,
    "y": 315,
    "a": -0.9940890163863347,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "optic",
    "id": "aim",
    "x": 450,
    "y": 315,
    "a": 0.18709207118472054,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "optic",
    "id": "aim",
    "x": 450,
    "y": 315,
    "a": -0.24317275198813154,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-058",
   "chapter": "ห้องรวมแสง",
   "focus": "อ่านลำดับของสลักจากสิ่งที่ประตูแต่ละบานบัง"
  },
  "objective": "สองกลอนเปิดและเป้าท้ายโถงสว่าง",
  "description": "สองกลอนเปิดและเป้าท้ายโถงสว่าง"
 },
 {
  "displayNumber": 59,
  "revision": "campaign-216-1",
  "name": "ข้ามฟากไปไข",
  "nameTh": "ข้ามฟากไปไข",
  "source": {
   "x": 440,
   "y": 138,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [],
  "solution": [
   {
    "id": "aim",
    "type": "mirror",
    "x": 440,
    "y": 340,
    "a": 1.0465069769899666,
    "placed": true,
    "halfLength": 36
   }
  ],
  "fixed": [
   {
    "id": "east-relay",
    "type": "mirror",
    "x": 345,
    "y": 490,
    "a": 0.9264053839967046,
    "placed": true,
    "halfLength": 24,
    "mounted": true
   }
  ],
  "targets": [
   {
    "x": 195,
    "y": 199,
    "r": 19,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 15.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 1,
     "minBandEnergy": 1
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "key-1",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 680,
     "y": 214,
     "r": 17,
     "i": 2,
     "minReflections": 0,
     "precision": {
      "coreRadius": 13.600000000000001,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.78,
      "minEnergy": 1,
      "minBandEnergy": 1
     }
    },
    "door": {
     "wall": {
      "id": "key-1-door",
      "x": 350.49479188156556,
      "y": 417.4819075554228,
      "w": 72,
      "h": 14
     },
     "center": {
      "x": 386.49479188156556,
      "y": 424.4819075554228
     }
    }
   },
   {
    "id": "key-2",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 190,
     "y": 535,
     "r": 17,
     "i": 2,
     "minReflections": 0,
     "precision": {
      "coreRadius": 13.600000000000001,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.78,
      "minEnergy": 1,
      "minBandEnergy": 1
     }
    },
    "door": {
     "wall": {
      "id": "key-2-door",
      "x": 285.6584241992357,
      "y": 218.20341964119282,
      "w": 14,
      "h": 74
     },
     "center": {
      "x": 292.6584241992357,
      "y": 255.20341964119282
     }
    }
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "อ่านลำดับของสลักจากสิ่งที่ประตูแต่ละบานบัง",
   "เปิดขวาด้วยกุญแจซ้าย ส่งแสงผ่านบานขวาไปสะท้อนกระจกติดฉากโดนกุญแจขวา แล้วเล็งทางซ้ายล่าง",
   "เป้าซ้ายล่างติดหลังกลอนทั้งสองเปิด"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "aim",
    "x": 440,
    "y": 340,
    "a": -1.0271216641810479,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "optic",
    "id": "aim",
    "x": 440,
    "y": 340,
    "a": 0.28228469683405,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "optic",
    "id": "aim",
    "x": 440,
    "y": 340,
    "a": 1.0465069769899666,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-058",
   "chapter": "ห้องรวมแสง",
   "focus": "อ่านลำดับของสลักจากสิ่งที่ประตูแต่ละบานบัง"
  },
  "objective": "เป้าซ้ายล่างติดหลังกลอนทั้งสองเปิด",
  "description": "เป้าซ้ายล่างติดหลังกลอนทั้งสองเปิด"
 },
 {
  "displayNumber": 60,
  "revision": "campaign-216-1",
  "name": "อ่านจากปลายทาง",
  "nameTh": "อ่านจากปลายทาง",
  "source": {
   "x": 390,
   "y": 140,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [],
  "solution": [
   {
    "id": "aim",
    "type": "mirror",
    "x": 390,
    "y": 265,
    "a": -0.22184049236442027,
    "placed": true,
    "halfLength": 36
   }
  ],
  "fixed": [
   {
    "id": "relay",
    "type": "mirror",
    "x": 236,
    "y": 481,
    "a": 1.0950846944064048,
    "placed": true,
    "halfLength": 30,
    "mounted": true
   }
  ],
  "targets": [
   {
    "x": 515,
    "y": 528,
    "r": 19,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 15.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 1,
     "minBandEnergy": 1
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "key-1",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 715,
     "y": 265,
     "r": 17,
     "i": 2,
     "minReflections": 0,
     "precision": {
      "coreRadius": 13.600000000000001,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.78,
      "minEnergy": 1,
      "minBandEnergy": 1
     }
    },
    "door": {
     "wall": {
      "id": "key-1-door",
      "x": 313.33702459218114,
      "y": 327.70910836421353,
      "w": 14,
      "h": 70
     },
     "center": {
      "x": 320.33702459218114,
      "y": 362.70910836421353
     }
    }
   },
   {
    "id": "key-2",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 110,
     "y": 481,
     "r": 18,
     "i": 2,
     "minReflections": 0,
     "precision": {
      "coreRadius": 14.4,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.78,
      "minEnergy": 1,
      "minBandEnergy": 1
     }
    },
    "door": {
     "wall": {
      "id": "key-2-door",
      "x": 460.75,
      "y": 476.28999999999996,
      "w": 66,
      "h": 14
     },
     "center": {
      "x": 493.75,
      "y": 483.28999999999996
     }
    }
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "อ่านลำดับของสลักจากสิ่งที่ประตูแต่ละบานบัง",
   "ไล่สายจากเป้าย้อนถึงหยดน้ำ พับแสงขึ้นไปไข แล้วจัดทางสองทอดผ่านซุ้มให้ถึงใบไม้ สุดท้ายหันกลับเข้าเป้า",
   "บานใบไม้เปิดและเป้าในห้องปลายทางสว่าง"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "aim",
    "x": 390,
    "y": 265,
    "a": -0.7853981633974483,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "optic",
    "id": "aim",
    "x": 390,
    "y": 265,
    "a": 0.3096865310089566,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "optic",
    "id": "aim",
    "x": 390,
    "y": 265,
    "a": -0.22184049236442027,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-058",
   "chapter": "ห้องรวมแสง",
   "focus": "อ่านลำดับของสลักจากสิ่งที่ประตูแต่ละบานบัง"
  },
  "objective": "บานใบไม้เปิดและเป้าในห้องปลายทางสว่าง",
  "description": "บานใบไม้เปิดและเป้าในห้องปลายทางสว่าง"
 },
 {
  "displayNumber": 61,
  "revision": "campaign-216-1",
  "name": "เปิดบน จบล่าง",
  "nameTh": "เปิดบน จบล่าง",
  "source": {
   "x": 415,
   "y": 130,
   "a": 1.540131095867948,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [],
  "solution": [
   {
    "id": "aim",
    "type": "mirror",
    "x": 420,
    "y": 293,
    "a": 0.34503749302325926,
    "placed": true,
    "halfLength": 36
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 225,
    "y": 515,
    "r": 19,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 15.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 1,
     "minBandEnergy": 1
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "key-1",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 665,
     "y": 512,
     "r": 17,
     "i": 2,
     "minReflections": 0,
     "precision": {
      "coreRadius": 13.600000000000001,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.78,
      "minEnergy": 1,
      "minBandEnergy": 1
     }
    },
    "door": {
     "wall": {
      "id": "key-1-door",
      "x": 258.29999999999995,
      "y": 432.52,
      "w": 66,
      "h": 14
     },
     "center": {
      "x": 291.29999999999995,
      "y": 439.52
     }
    }
   },
   {
    "id": "shutters",
    "kind": "gate",
    "initial": 1,
    "answer": 1,
    "anchor": {
     "x": 415,
     "y": 372
    },
    "doors": [
     {
      "wall": {
       "id": "shutters-0-door",
       "x": 483.922745880865,
       "y": 372.6370667261609,
       "w": 66,
       "h": 14
      },
      "center": {
       "x": 516.922745880865,
       "y": 379.6370667261609
      }
     },
     {
      "wall": {
       "id": "shutters-1-door",
       "x": 301.20767121722747,
       "y": 383.67126661423333,
       "w": 66,
       "h": 14
      },
      "center": {
       "x": 334.20767121722747,
       "y": 390.67126661423333
      }
     }
    ]
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "สลับบานคู่หลังสลักจำสถานะแล้ว",
   "โยกเปิดบน ส่องกุญแจให้กลอนถอย แล้วโยกกลับเปิดล่างและหมุนกระจกตาม",
   "เป้าล่างสว่างขณะที่กลอนค้างเปิด"
  ],
  "actions": [
   {
    "kind": "control",
    "id": "shutters",
    "value": 0
   },
   {
    "kind": "optic",
    "id": "aim",
    "x": 420,
    "y": 293,
    "a": -0.43601967022526145,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "control",
    "id": "shutters",
    "value": 1
   },
   {
    "kind": "optic",
    "id": "aim",
    "x": 420,
    "y": 293,
    "a": 0.34503749302325926,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-061",
   "chapter": "ห้องรวมแสง",
   "focus": "สลับบานคู่หลังสลักจำสถานะแล้ว"
  },
  "objective": "เป้าล่างสว่างขณะที่กลอนค้างเปิด",
  "description": "เป้าล่างสว่างขณะที่กลอนค้างเปิด"
 },
 {
  "displayNumber": 62,
  "revision": "campaign-216-1",
  "name": "ทางบายพาส",
  "nameTh": "ทางบายพาส",
  "source": {
   "x": 825,
   "y": 350,
   "a": 3.141592653589793,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [],
  "solution": [
   {
    "id": "aim",
    "type": "mirror",
    "x": 585,
    "y": 350,
    "a": 1.3508750353870285,
    "placed": true,
    "halfLength": 36
   }
  ],
  "fixed": [
   {
    "id": "bypass-pin",
    "type": "mirror",
    "x": 375,
    "y": 190,
    "a": 1.8963346875171365,
    "placed": true,
    "halfLength": 25,
    "mounted": true
   }
  ],
  "targets": [
   {
    "x": 245,
    "y": 510,
    "r": 19,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 15.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 1,
     "minBandEnergy": 1
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "key-1",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 175,
     "y": 190,
     "r": 17,
     "i": 2,
     "minReflections": 0,
     "precision": {
      "coreRadius": 13.600000000000001,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.78,
      "minEnergy": 1,
      "minBandEnergy": 1
     }
    },
    "door": {
     "wall": {
      "id": "key-1-door",
      "x": 353.6,
      "y": 422.6,
      "w": 14,
      "h": 66
     },
     "center": {
      "x": 360.6,
      "y": 455.6
     }
    }
   },
   {
    "id": "bypass",
    "kind": "gate",
    "initial": 1,
    "answer": 1,
    "anchor": {
     "x": 437,
     "y": 354
    },
    "doors": [
     {
      "wall": {
       "id": "bypass-0-door",
       "x": 462.6624005952877,
       "y": 229.12373378688585,
       "w": 14,
       "h": 66
      },
      "center": {
       "x": 469.6624005952877,
       "y": 262.12373378688585
      }
     },
     {
      "wall": {
       "id": "bypass-1-door",
       "x": 446.80128818085586,
       "y": 378.74057026783254,
       "w": 14,
       "h": 66
      },
      "center": {
       "x": 453.80128818085586,
       "y": 411.74057026783254
      }
     }
    ]
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "สลับบานคู่หลังสลักจำสถานะแล้ว",
   "เปิดซ้ายแล้วพับแสงเข้ากระจกติดฉาก เมื่อสลักเปิด ย้ายกระจกให้ลำไปทางขวาแล้วสลับคันโยก",
   "เป้าที่ก้นทางขวารับแสงผ่านบานทั้งสอง"
  ],
  "actions": [
   {
    "kind": "control",
    "id": "bypass",
    "value": 0
   },
   {
    "kind": "optic",
    "id": "aim",
    "x": 585,
    "y": 350,
    "a": 1.8963346875171365,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "control",
    "id": "bypass",
    "value": 1
   },
   {
    "kind": "optic",
    "id": "aim",
    "x": 585,
    "y": 350,
    "a": 1.3508750353870285,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-061",
   "chapter": "ห้องรวมแสง",
   "focus": "สลับบานคู่หลังสลักจำสถานะแล้ว"
  },
  "objective": "เป้าที่ก้นทางขวารับแสงผ่านบานทั้งสอง",
  "description": "เป้าที่ก้นทางขวารับแสงผ่านบานทั้งสอง"
 },
 {
  "displayNumber": 63,
  "revision": "campaign-216-1",
  "name": "ยืมเลนส์",
  "nameTh": "ยืมเลนส์",
  "source": {
   "x": 669,
   "y": 120,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 621,
    "y": 120,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   },
   {
    "x": 299,
    "y": 120,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   },
   {
    "x": 251,
    "y": 120,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "convexLens",
    "x": 275,
    "y": 310,
    "a": 1.5707963267948966,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 275,
    "y": 423.6722739113611,
    "r": 16,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 12.8,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 26,
     "minBandEnergy": 26
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "loan-key",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 645,
     "y": 423.67227391136106,
     "r": 17,
     "i": 2,
     "minReflections": 0,
     "precision": {
      "coreRadius": 13.600000000000001,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.78,
      "minEnergy": 25,
      "minBandEnergy": 25
     }
    },
    "door": {
     "wall": {
      "id": "loan-key-door",
      "x": 242,
      "y": 391.6722739113611,
      "w": 66,
      "h": 14
     },
     "center": {
      "x": 275,
      "y": 398.6722739113611
     }
    }
   },
   {
    "id": "loan-shutter",
    "kind": "gate",
    "initial": 1,
    "answer": 1,
    "anchor": {
     "x": 460,
     "y": 170
    },
    "doors": [
     {
      "wall": {
       "id": "loan-shutter-0-door",
       "x": 612,
       "y": 213,
       "w": 66,
       "h": 14
      },
      "center": {
       "x": 645,
       "y": 220
      }
     },
     {
      "wall": {
       "id": "loan-shutter-1-door",
       "x": 242,
       "y": 213,
       "w": 66,
       "h": 14
      },
      "center": {
       "x": 275,
       "y": 220
      }
     }
    ]
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "สลับบานคู่หลังสลักจำสถานะแล้ว",
   "เปิดบนและตั้งเลนส์หน้ากุญแจ รอให้กลอนเปิดค้าง สลับไปช่องล่างแล้วย้ายเลนส์ไปตั้งระยะใหม่ที่เป้า",
   "กลอนเปิดอยู่และเป้าล่างรับแสงเกินกำลังลำเดียว"
  ],
  "actions": [
   {
    "kind": "control",
    "id": "loan-shutter",
    "value": 0
   },
   {
    "kind": "optic",
    "id": "curve",
    "x": 645,
    "y": 310,
    "a": 1.5707963267948966,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "control",
    "id": "loan-shutter",
    "value": 1
   },
   {
    "kind": "optic",
    "id": "curve",
    "x": 275,
    "y": 310,
    "a": 1.5707963267948966,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-061",
   "chapter": "ห้องรวมแสง",
   "focus": "สลับบานคู่หลังสลักจำสถานะแล้ว"
  },
  "objective": "กลอนเปิดอยู่และเป้าล่างรับแสงเกินกำลังลำเดียว",
  "description": "กลอนเปิดอยู่และเป้าล่างรับแสงเกินกำลังลำเดียว"
 },
 {
  "displayNumber": 64,
  "revision": "campaign-216-1",
  "name": "สองฝั่งคลอง",
  "nameTh": "สองฝั่งคลอง",
  "source": {
   "x": 291,
   "y": 160,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 239,
    "y": 160,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   },
   {
    "x": 665,
    "y": 125,
    "a": 1.5707963267948966,
    "bandpass": 590,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "convexLens",
    "x": 265,
    "y": 350,
    "a": 1.5707963267948966,
    "placed": true
   },
   {
    "id": "signal",
    "type": "mirror",
    "x": 665,
    "y": 290,
    "a": -0.7853981633974483,
    "placed": true,
    "halfLength": 30
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 265,
    "y": 462.40460389278894,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 26,
     "minBandEnergy": 26
    }
   }
  ],
  "walls": [
   {
    "id": "canal",
    "x": 502,
    "y": 104,
    "w": 18,
    "h": 490
   }
  ],
  "controls": [
   {
    "id": "canal-key",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 815,
     "y": 290,
     "r": 17,
     "i": 1,
     "minReflections": 0,
     "precision": {
      "coreRadius": 13.600000000000001,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.78,
      "minEnergy": 1,
      "minBandEnergy": 1
     }
    },
    "door": {
     "wall": {
      "id": "canal-key-door",
      "x": 232,
      "y": 425.40460389278894,
      "w": 66,
      "h": 14
     },
     "center": {
      "x": 265,
      "y": 432.40460389278894
     }
    }
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "แยกหน้าที่ของชุดแสงที่ใช้เปิดทางกับชุดที่ใช้จบด่าน",
   "ใช้อำพันฝั่งซ้ายปลดกลอน แล้วรวมเขียวฝั่งขวาเข้าเป้า สังเกตสายไฟข้ามคลอง",
   "กลอนเปิดและเป้าเขียวฝั่งขวาสว่าง"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "signal",
    "x": 665,
    "y": 290,
    "a": -0.7853981633974483,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "optic",
    "id": "curve",
    "x": 265,
    "y": 350,
    "a": 1.5707963267948966,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-064",
   "chapter": "ห้องรวมแสง",
   "focus": "แยกหน้าที่ของชุดแสงที่ใช้เปิดทางกับชุดที่ใช้จบด่าน"
  },
  "objective": "กลอนเปิดและเป้าเขียวฝั่งขวาสว่าง",
  "description": "กลอนเปิดและเป้าเขียวฝั่งขวาสว่าง"
 },
 {
  "displayNumber": 65,
  "revision": "campaign-216-1",
  "name": "ที่ว่างให้ลำใหญ่",
  "nameTh": "ที่ว่างให้ลำใหญ่",
  "source": {
   "x": 346,
   "y": 145,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 294,
    "y": 145,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   },
   {
    "x": 650,
    "y": 125,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "convexLens",
    "x": 320,
    "y": 335,
    "a": 1.5707963267948966,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 320,
    "y": 447.40460389278894,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 26,
     "minBandEnergy": 26
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "upper-key",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 650,
     "y": 530,
     "r": 17,
     "i": 2,
     "minReflections": 0,
     "precision": {
      "coreRadius": 13.600000000000001,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.78,
      "minEnergy": 1,
      "minBandEnergy": 1
     }
    },
    "door": {
     "wall": {
      "id": "upper-key-door",
      "x": 287,
      "y": 410.40460389278894,
      "w": 66,
      "h": 14
     },
     "center": {
      "x": 320,
      "y": 417.40460389278894
     }
    }
   },
   {
    "id": "screen",
    "kind": "rail",
    "initial": 0,
    "answer": 0,
    "stops": [
     {
      "x": 650,
      "y": 220
     },
     {
      "x": 320,
      "y": 220
     }
    ],
    "size": {
     "w": 100,
     "h": 35
    }
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "แยกหน้าที่ของชุดแสงที่ใช้เปิดทางกับชุดที่ใช้จบด่าน",
   "จอดแผ่นไว้ล่างให้แสงบนเปิดสลัก แล้วเลื่อนแผ่นขึ้นเพื่อให้เลนส์รับชุดแสงล่างเต็มหน้า",
   "เป้าหลังสลักได้แสงจากชุดล่างครบเกณฑ์"
  ],
  "actions": [
   {
    "kind": "control",
    "id": "screen",
    "value": 1
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "control",
    "id": "screen",
    "value": 0
   },
   {
    "kind": "optic",
    "id": "curve",
    "x": 320,
    "y": 335,
    "a": 1.5707963267948966,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-064",
   "chapter": "ห้องรวมแสง",
   "focus": "แยกหน้าที่ของชุดแสงที่ใช้เปิดทางกับชุดที่ใช้จบด่าน"
  },
  "objective": "เป้าหลังสลักได้แสงจากชุดล่างครบเกณฑ์",
  "description": "เป้าหลังสลักได้แสงจากชุดล่างครบเกณฑ์"
 },
 {
  "displayNumber": 66,
  "revision": "campaign-216-1",
  "name": "สะท้อนข้าม ส่งผ่านลง",
  "nameTh": "สะท้อนข้าม ส่งผ่านลง",
  "source": {
   "x": 671,
   "y": 280,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 619,
    "y": 280,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   },
   {
    "x": 301,
    "y": 155,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   },
   {
    "x": 249,
    "y": 155,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "concaveMirror",
    "x": 645,
    "y": 470,
    "a": 4.91238898038469,
    "placed": true
   },
   {
    "id": "lens",
    "type": "convexLens",
    "x": 275,
    "y": 345,
    "a": 1.5707963267948966,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 275,
    "y": 457.4046038927888,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 26,
     "minBandEnergy": 26
    }
   }
  ],
  "walls": [
   {
    "id": "floor",
    "x": 466,
    "y": 105,
    "w": 14,
    "h": 490
   }
  ],
  "controls": [
   {
    "id": "upper-focus-key",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 676.3352238826978,
     "y": 399.4760405687824,
     "r": 17,
     "i": 2,
     "minReflections": 0,
     "precision": {
      "coreRadius": 13.600000000000001,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.78,
      "minEnergy": 25,
      "minBandEnergy": 25
     }
    },
    "door": {
     "wall": {
      "id": "upper-focus-key-door",
      "x": 242,
      "y": 420.4046038927888,
      "w": 66,
      "h": 14
     },
     "center": {
      "x": 275,
      "y": 427.4046038927888
     }
    }
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "แยกหน้าที่ของชุดแสงที่ใช้เปิดทางกับชุดที่ใช้จบด่าน",
   "รวมแสงบนย้อนเข้ากุญแจด้วยกระจกเว้า จากนั้นใช้เลนส์รวมแสงล่างผ่านช่องพื้นที่เปิดออก",
   "เป้าใต้พื้นสว่างจากชุดล่างหลังเปิดสลัก"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 645,
    "y": 470,
    "a": 4.91238898038469,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "optic",
    "id": "lens",
    "x": 275,
    "y": 345,
    "a": 1.5707963267948966,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-064",
   "chapter": "ห้องรวมแสง",
   "focus": "แยกหน้าที่ของชุดแสงที่ใช้เปิดทางกับชุดที่ใช้จบด่าน"
  },
  "objective": "เป้าใต้พื้นสว่างจากชุดล่างหลังเปิดสลัก",
  "description": "เป้าใต้พื้นสว่างจากชุดล่างหลังเปิดสลัก"
 },
 {
  "displayNumber": 67,
  "revision": "campaign-216-1",
  "name": "กุญแจริมพัด",
  "nameTh": "กุญแจริมพัด",
  "source": {
   "x": 160.64971157455602,
   "y": 190.64971157455597,
   "a": 0.7853981633974483,
   "power": 1
  },
  "extraSources": [],
  "solution": [
   {
    "id": "red-arm",
    "type": "mirror",
    "x": 528.7585905068551,
    "y": 349.0994018345072,
    "a": -0.4932345996903365,
    "placed": true,
    "halfLength": 16
   }
  ],
  "fixed": [
   {
    "id": "prism",
    "type": "prism",
    "x": 295,
    "y": 325,
    "a": 0.7853981633974483,
    "placed": true,
    "mounted": true
   }
  ],
  "targets": [
   {
    "x": 648.7389139131128,
    "y": 322.87193810978687,
    "r": 12,
    "i": 3,
    "minReflections": 0,
    "precision": {
     "coreRadius": 9.600000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.55,
     "minEnergy": 1,
     "minBandEnergy": 1
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "red-key",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 488.75859050685506,
     "y": 414.0994018345072,
     "r": 14,
     "i": 0,
     "minReflections": 0,
     "precision": {
      "coreRadius": 11.200000000000001,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.55,
      "minEnergy": 1,
      "minBandEnergy": 1
     }
    },
    "door": {
     "wall": {
      "id": "red-key-door",
      "x": 565.8317976040812,
      "y": 318.9182049590272,
      "w": 66,
      "h": 14
     },
     "center": {
      "x": 598.8317976040812,
      "y": 325.9182049590272
     }
    }
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "เลือกกิ่งสีของปริซึมสำหรับเปิดทาง",
   "วางกระจกบนกิ่งแดงหลังสีแยกห่างกันแล้วพับแดงเข้ากุญแจ เว้นทางน้ำเงินไปประตู",
   "กุญแจแดงเปิดสลักและเป้าน้ำเงินสว่าง"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "red-arm",
    "x": 528.7585905068551,
    "y": 349.0994018345072,
    "a": -0.4932345996903365,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-067",
   "chapter": "ห้องรวมแสง",
   "focus": "เลือกกิ่งสีของปริซึมสำหรับเปิดทาง"
  },
  "objective": "กุญแจแดงเปิดสลักและเป้าน้ำเงินสว่าง",
  "description": "กุญแจแดงเปิดสลักและเป้าน้ำเงินสว่าง"
 },
 {
  "displayNumber": 68,
  "revision": "campaign-216-1",
  "name": "ห้องเก็บสี",
  "nameTh": "ห้องเก็บสี",
  "source": {
   "x": 130.64971157455602,
   "y": 190.64971157455597,
   "a": 0.7853981633974483,
   "power": 1
  },
  "extraSources": [],
  "solution": [
   {
    "id": "prism",
    "type": "prism",
    "x": 265,
    "y": 325,
    "a": 0.7853981633974483,
    "placed": true
   },
   {
    "id": "red-turn",
    "type": "mirror",
    "x": 518.7479167658821,
    "y": 349.7527284834138,
    "a": -0.4473115365579678,
    "placed": true,
    "halfLength": 15
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 458.7479167658821,
    "y": 429.7527284834138,
    "r": 13,
    "i": 0,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.55,
     "minEnergy": 1,
     "minBandEnergy": 1
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "violet-key",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 557.0853810833482,
     "y": 305.9612833687037,
     "r": 14,
     "i": 4,
     "minReflections": 0,
     "precision": {
      "coreRadius": 11.200000000000001,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.55,
      "minEnergy": 1,
      "minBandEnergy": 1
     }
    },
    "door": {
     "wall": {
      "id": "violet-key-door",
      "x": 454.54791676588206,
      "y": 384.35272848341384,
      "w": 66,
      "h": 14
     },
     "center": {
      "x": 487.5479167658821,
      "y": 391.35272848341384
     }
    }
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "เลือกกิ่งสีของปริซึมสำหรับเปิดทาง",
   "ตั้งปริซึมให้ม่วงเข้ากุญแจผ่านช่องบน แล้วดักแดงด้วยกระจกผ่านช่องล่างไปหาเป้า",
   "สลักม่วงเปิดค้างและเป้าแดงได้สีตรงเกณฑ์"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "prism",
    "x": 265,
    "y": 325,
    "a": 0.7853981633974483,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "optic",
    "id": "red-turn",
    "x": 518.7479167658821,
    "y": 349.7527284834138,
    "a": -0.4473115365579678,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-067",
   "chapter": "ห้องรวมแสง",
   "focus": "เลือกกิ่งสีของปริซึมสำหรับเปิดทาง"
  },
  "objective": "สลักม่วงเปิดค้างและเป้าแดงได้สีตรงเกณฑ์",
  "description": "สลักม่วงเปิดค้างและเป้าแดงได้สีตรงเกณฑ์"
 },
 {
  "displayNumber": 69,
  "revision": "campaign-216-1",
  "name": "สองสีคนละเวลา",
  "nameTh": "สองสีคนละเวลา",
  "source": {
   "x": 140.64971157455602,
   "y": 205.64971157455597,
   "a": 0.7853981633974483,
   "power": 1
  },
  "extraSources": [],
  "solution": [
   {
    "id": "prism",
    "type": "prism",
    "x": 275,
    "y": 340,
    "a": 0.7583981633974483,
    "placed": true
   },
   {
    "id": "amber-turn",
    "type": "mirror",
    "x": 594.1174812015304,
    "y": 367.33022106236353,
    "a": -0.8126345316214723,
    "placed": true,
    "halfLength": 14
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 609.1174812015304,
    "y": 530,
    "r": 8,
    "i": 1,
    "minReflections": 0,
    "precision": {
     "coreRadius": 6.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.55,
     "minEnergy": 1,
     "minBandEnergy": 1
    }
   }
  ],
  "walls": [
   {
    "id": "shared-color-port-a",
    "shape": "polygon",
    "points": [
     {
      "x": 439,
      "y": 230
     },
     {
      "x": 439,
      "y": 327
     },
     {
      "x": 451,
      "y": 327
     },
     {
      "x": 451,
      "y": 230
     }
    ]
   },
   {
    "id": "shared-color-port-b",
    "shape": "polygon",
    "points": [
     {
      "x": 439,
      "y": 393
     },
     {
      "x": 439,
      "y": 490
     },
     {
      "x": 451,
      "y": 490
     },
     {
      "x": 451,
      "y": 393
     }
    ]
   }
  ],
  "controls": [
   {
    "id": "green-key",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 649.0815022152252,
     "y": 351.91197760728835,
     "r": 7,
     "i": 2,
     "minReflections": 0,
     "precision": {
      "coreRadius": 5.6000000000000005,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.55,
      "minEnergy": 1,
      "minBandEnergy": 1
     }
    },
    "door": {
     "wall": {
      "id": "green-key-door",
      "x": 569.8814431572773,
      "y": 449.9500120283883,
      "w": 65,
      "h": 14
     },
     "center": {
      "x": 602.3814431572773,
      "y": 456.9500120283883
     }
    }
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "เลือกกิ่งสีของปริซึมสำหรับเปิดทาง",
   "เล็งกิ่งเขียวลอดช่องถึงกุญแจ แล้วเปลี่ยนมุมปริซึมส่งอำพันผ่านช่องเดิม วางกระจกหลังช่องเพื่อพับเข้าเป้า",
   "ประตูค้างเปิดและเป้าอำพันรับสีถูกต้อง"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "prism",
    "x": 275,
    "y": 340,
    "a": 0.7853981633974483,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "optic",
    "id": "prism",
    "x": 275,
    "y": 340,
    "a": 0.7583981633974483,
    "placed": true
   },
   {
    "kind": "optic",
    "id": "amber-turn",
    "x": 594.1174812015304,
    "y": 367.33022106236353,
    "a": -0.8126345316214723,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-067",
   "chapter": "ห้องรวมแสง",
   "focus": "เลือกกิ่งสีของปริซึมสำหรับเปิดทาง"
  },
  "objective": "ประตูค้างเปิดและเป้าอำพันรับสีถูกต้อง",
  "description": "ประตูค้างเปิดและเป้าอำพันรับสีถูกต้อง"
 },
 {
  "displayNumber": 70,
  "revision": "campaign-216-1",
  "name": "สองวงหลังกลอน",
  "nameTh": "สองวงหลังกลอน",
  "source": {
   "x": 155.64971157455602,
   "y": 205.64971157455597,
   "a": 0.7853981633974483,
   "power": 1
  },
  "extraSources": [],
  "solution": [
   {
    "id": "prism",
    "type": "prism",
    "x": 290,
    "y": 340,
    "a": 0.7853981633974483,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 658.6865427552876,
    "y": 368.50935671462685,
    "r": 13,
    "i": 0,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.55,
     "minEnergy": 1,
     "minBandEnergy": 1
    }
   },
   {
    "x": 656.3516107691074,
    "y": 310.495762442249,
    "r": 13,
    "i": 4,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.55,
     "minEnergy": 1,
     "minBandEnergy": 1
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "fan-key",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 604.0815022152253,
     "y": 291.91197760728886,
     "r": 7,
     "i": 2,
     "minReflections": 0,
     "precision": {
      "coreRadius": 5.6000000000000005,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.55,
      "minEnergy": 1,
      "minBandEnergy": 1
     }
    },
    "door": {
     "wall": {
      "id": "fan-key-door",
      "x": 548,
      "y": 302.5,
      "w": 14,
      "h": 75
     },
     "center": {
      "x": 555,
      "y": 340
     }
    }
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "วางทางแสงสุดท้ายให้คงอยู่พร้อมกันหลังเปิดสลัก",
   "วางปริซึมใกล้ต้นทางส่งเขียวเปิดกลอน แล้วเลื่อนไปวางที่ระยะซึ่งกิ่งแดงและม่วงทับเป้าทั้งคู่",
   "เป้าแดงและม่วงสว่างพร้อมกันขณะประตูเปิด"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "prism",
    "x": 230,
    "y": 280,
    "a": 0.7853981633974483,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "optic",
    "id": "prism",
    "x": 290,
    "y": 340,
    "a": 0.7853981633974483,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-070",
   "chapter": "ห้องรวมแสง",
   "focus": "วางทางแสงสุดท้ายให้คงอยู่พร้อมกันหลังเปิดสลัก"
  },
  "objective": "เป้าแดงและม่วงสว่างพร้อมกันขณะประตูเปิด",
  "description": "เป้าแดงและม่วงสว่างพร้อมกันขณะประตูเปิด"
 },
 {
  "displayNumber": 71,
  "revision": "campaign-216-1",
  "name": "เก็บทางบนไว้",
  "nameTh": "เก็บทางบนไว้",
  "source": {
   "x": 671,
   "y": 280,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 619,
    "y": 280,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   },
   {
    "x": 296,
    "y": 125,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   },
   {
    "x": 244,
    "y": 125,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "concaveMirror",
    "x": 645,
    "y": 470,
    "a": 5.11238898038469,
    "placed": true
   },
   {
    "id": "lens",
    "type": "convexLens",
    "x": 270,
    "y": 315,
    "a": 1.5707963267948966,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 698.7133045023303,
    "y": 422.2134499697705,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 26,
     "minBandEnergy": 26
    }
   },
   {
    "x": 270,
    "y": 427.4046038927889,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 26,
     "minBandEnergy": 26
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "night-key",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 645,
     "y": 391.07763991650893,
     "r": 17,
     "i": 2,
     "minReflections": 0,
     "precision": {
      "coreRadius": 13.600000000000001,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.78,
      "minEnergy": 25,
      "minBandEnergy": 25
     }
    },
    "door": {
     "wall": {
      "id": "night-key-door",
      "x": 237,
      "y": 390.4046038927889,
      "w": 66,
      "h": 14
     },
     "center": {
      "x": 270,
      "y": 397.4046038927889
     }
    }
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "วางทางแสงสุดท้ายให้คงอยู่พร้อมกันหลังเปิดสลัก",
   "เอียงกระจกเว้าจากโถงบนไปไขกุญแจ แล้วหันกลับเข้าหาเป้าบน วางเลนส์นูนในโถงล่างรวมแสงผ่านบานที่เปิด",
   "เป้าบนและล่างรับพลังงานถึงเกณฑ์พร้อมกัน"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 645,
    "y": 470,
    "a": 4.71238898038469,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "optic",
    "id": "curve",
    "x": 645,
    "y": 470,
    "a": 5.11238898038469,
    "placed": true
   },
   {
    "kind": "optic",
    "id": "lens",
    "x": 270,
    "y": 315,
    "a": 1.5707963267948966,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-070",
   "chapter": "ห้องรวมแสง",
   "focus": "วางทางแสงสุดท้ายให้คงอยู่พร้อมกันหลังเปิดสลัก"
  },
  "objective": "เป้าบนและล่างรับพลังงานถึงเกณฑ์พร้อมกัน",
  "description": "เป้าบนและล่างรับพลังงานถึงเกณฑ์พร้อมกัน"
 },
 {
  "displayNumber": 72,
  "revision": "campaign-216-1",
  "name": "ห้องทำงานกะดึก",
  "nameTh": "ห้องทำงานกะดึก",
  "source": {
   "x": 525,
   "y": 149,
   "a": 0,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 525,
    "y": 201,
    "a": 0,
    "bandpass": 530,
    "power": 1
   },
   {
    "x": 75,
    "y": 235,
    "a": 0.7853981633974483,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "convexLens",
    "x": 660,
    "y": 420,
    "a": 1.5707963267948966,
    "placed": true
   },
   {
    "id": "signal-mirror",
    "type": "mirror",
    "x": 660,
    "y": 175,
    "a": -0.7853981633974483,
    "placed": true,
    "halfLength": 45
   },
   {
    "id": "prism",
    "type": "prism",
    "x": 200,
    "y": 360,
    "a": 0.7853981633974483,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 660,
    "y": 532.4046038927888,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 26,
     "minBandEnergy": 26
    }
   },
   {
    "x": 523.7105586724767,
    "y": 387.039371754587,
    "r": 10,
    "i": 0,
    "minReflections": 0,
    "precision": {
     "coreRadius": 8,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.55,
     "minEnergy": 1,
     "minBandEnergy": 1
    }
   },
   {
    "x": 521.791872957652,
    "y": 336.7750749981218,
    "r": 10,
    "i": 4,
    "minReflections": 0,
    "precision": {
     "coreRadius": 8,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.55,
     "minEnergy": 1,
     "minBandEnergy": 1
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "late-key",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 660,
     "y": 362.4046038927888,
     "r": 17,
     "i": 2,
     "minReflections": 0,
     "precision": {
      "coreRadius": 13.600000000000001,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.78,
      "minEnergy": 25,
      "minBandEnergy": 25
     }
    },
    "door": {
     "wall": {
      "id": "late-key-door",
      "x": 328,
      "y": 192.5,
      "w": 14,
      "h": 185
     },
     "center": {
      "x": 335,
      "y": 285
     }
    }
   },
   {
    "id": "night-screen",
    "kind": "rail",
    "initial": 0,
    "answer": 0,
    "stops": [
     {
      "x": 660,
      "y": 310
     },
     {
      "x": 660,
      "y": 480
     }
    ],
    "size": {
     "w": 40,
     "h": 28
    }
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "วางทางแสงสุดท้ายให้คงอยู่พร้อมกันหลังเปิดสลัก",
   "เปิดทางบน ใช้กระจกแบนพับชุดเขียวหาเลนส์เพื่อรวมเข้ากุญแจ เลื่อนแผ่นเปิดล่างแล้วจัดกระจกกับเลนส์ใหม่ให้เป้าเขียวติด จึงแยกแสงขาวให้แดงกับม่วงตรงเป้าฝั่งขวา",
   "กลอนเปิดและเป้าเขียว แดง ม่วงสว่างพร้อมกัน"
  ],
  "actions": [
   {
    "kind": "control",
    "id": "night-screen",
    "value": 1
   },
   {
    "kind": "optic",
    "id": "signal-mirror",
    "x": 660,
    "y": 175,
    "a": -0.7853981633974483,
    "placed": true
   },
   {
    "kind": "optic",
    "id": "curve",
    "x": 660,
    "y": 250,
    "a": 1.5707963267948966,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "control",
    "id": "night-screen",
    "value": 0
   },
   {
    "kind": "optic",
    "id": "curve",
    "x": 660,
    "y": 420,
    "a": 1.5707963267948966,
    "placed": true
   },
   {
    "kind": "optic",
    "id": "prism",
    "x": 200,
    "y": 360,
    "a": 0.7853981633974483,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-070",
   "chapter": "ห้องรวมแสง",
   "focus": "วางทางแสงสุดท้ายให้คงอยู่พร้อมกันหลังเปิดสลัก"
  },
  "objective": "กลอนเปิดและเป้าเขียว แดง ม่วงสว่างพร้อมกัน",
  "description": "กลอนเปิดและเป้าเขียว แดง ม่วงสว่างพร้อมกัน"
 },
 {
  "displayNumber": 73,
  "revision": "campaign-216-1",
  "name": "พัดแรก",
  "nameTh": "พัดแรก",
  "source": {
   "x": 533,
   "y": 275,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 487,
    "y": 275,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "convexMirror",
    "x": 510,
    "y": 465,
    "a": 4.71238898038469,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 575.6913309443673,
    "y": 322.8130396184141,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 444.30866905563255,
    "y": 322.8130396184142,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [],
  "controls": [],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "ใช้ผิวนูนส่งลำแสงขนานย้อนกลับเป็นพัด",
   "หมุนกระจกจนสองลำชนผิวคนละจุด ดูปลายลำสะท้อนแยกขึ้นและลง",
   "เป้าบนและล่างรับแสงพร้อมกัน"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 510,
    "y": 465,
    "a": 4.71238898038469,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "starts": {
   "curve": {
    "x": 510,
    "y": 465,
    "a": 4.892388980384689,
    "placed": true
   }
  },
  "initialSelection": "curve",
  "lesson": {
   "id": "lesson-073",
   "chapter": "หอสังเกตการณ์",
   "focus": "ใช้ผิวนูนส่งลำแสงขนานย้อนกลับเป็นพัด"
  },
  "objective": "เป้าบนและล่างรับแสงพร้อมกัน",
  "description": "เป้าบนและล่างรับแสงพร้อมกัน"
 },
 {
  "displayNumber": 74,
  "revision": "campaign-216-1",
  "name": "ชายคา",
  "nameTh": "ชายคา",
  "source": {
   "x": 475,
   "y": 375,
   "a": 3.141592653589793,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 475,
    "y": 325,
    "a": 3.141592653589793,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "convexMirror",
    "x": 285,
    "y": 350,
    "a": 6.283185307179586,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 492.3401773865413,
    "y": 442.9210139154855,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 492.34017738654103,
    "y": 257.07898608451416,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [
   {
    "id": "left-awning",
    "x": 545,
    "y": 135,
    "w": 14,
    "h": 110
   },
   {
    "id": "right-awning",
    "x": 545,
    "y": 455,
    "w": 14,
    "h": 110
   }
  ],
  "controls": [],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "ใช้ผิวนูนส่งลำแสงขนานย้อนกลับเป็นพัด",
   "ลากกระจกมารับแสงใต้ชายคา ให้ลำสะท้อนกลับขึ้นไปสอดใต้ขอบทั้งสอง",
   "ไฟใต้ชายคาสองฝั่งติดพร้อมกัน"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 285,
    "y": 350,
    "a": 6.283185307179586,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-073",
   "chapter": "หอสังเกตการณ์",
   "focus": "ใช้ผิวนูนส่งลำแสงขนานย้อนกลับเป็นพัด"
  },
  "objective": "ไฟใต้ชายคาสองฝั่งติดพร้อมกัน",
  "description": "ไฟใต้ชายคาสองฝั่งติดพร้อมกัน"
 },
 {
  "displayNumber": 75,
  "revision": "campaign-216-1",
  "name": "สามที่นั่ง",
  "nameTh": "สามที่นั่ง",
  "source": {
   "x": 415,
   "y": 327,
   "a": 0,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 415,
    "y": 350,
    "a": 0,
    "bandpass": 530,
    "power": 1
   },
   {
    "x": 415,
    "y": 373,
    "a": 0,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "convexMirror",
    "x": 605,
    "y": 350,
    "a": 3.2615926535897932,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 402.7770886896519,
    "y": 204.98065822527167,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 371.8303191367703,
    "y": 292.9394845261663,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 364.1230228654265,
    "y": 384.53720964626206,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [],
  "controls": [],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "ใช้ผิวนูนส่งลำแสงขนานย้อนกลับเป็นพัด",
   "มองเป้ากลางเป็นแนวอ้างอิง วางผิวนูนเหนือชุดเป้าแล้วปรับให้ลำริมกางถึงที่นั่งสองข้าง",
   "เป้ากลางและริมทั้งสองรับแสงพร้อมกัน"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 605,
    "y": 350,
    "a": 3.2615926535897932,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-073",
   "chapter": "หอสังเกตการณ์",
   "focus": "ใช้ผิวนูนส่งลำแสงขนานย้อนกลับเป็นพัด"
  },
  "objective": "เป้ากลางและริมทั้งสองรับแสงพร้อมกัน",
  "description": "เป้ากลางและริมทั้งสองรับแสงพร้อมกัน"
 },
 {
  "displayNumber": 76,
  "revision": "campaign-216-1",
  "name": "ขีดวัด",
  "nameTh": "ขีดวัด",
  "source": {
   "x": 451,
   "y": 290,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 399,
    "y": 290,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "convexMirror",
    "x": 425,
    "y": 480,
    "a": 4.71238898038469,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 524.772497647432,
    "y": 264.2261486500729,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 325.2275023525676,
    "y": 264.22614865007296,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [],
  "controls": [],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "กะความกว้างของพัดสะท้อนจากระยะทาง",
   "คงมุมหน้าเดิมแล้วเลื่อนกระจกหนีเป้า เทียบจุดตกกับขีดบนผนัง",
   "จุดตกสองจุดแยกกว้างถึงเป้าคู่"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 425,
    "y": 480,
    "a": 4.71238898038469,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "starts": {
   "curve": {
    "x": 425,
    "y": 400,
    "a": 4.71238898038469,
    "placed": true
   }
  },
  "initialSelection": "curve",
  "guides": [
   {
    "x": 425,
    "y": 400
   },
   {
    "x": 425,
    "y": 440
   },
   {
    "x": 425,
    "y": 480
   }
  ],
  "lesson": {
   "id": "lesson-076",
   "chapter": "หอสังเกตการณ์",
   "focus": "กะความกว้างของพัดสะท้อนจากระยะทาง"
  },
  "objective": "จุดตกสองจุดแยกกว้างถึงเป้าคู่",
  "description": "จุดตกสองจุดแยกกว้างถึงเป้าคู่"
 },
 {
  "displayNumber": 77,
  "revision": "campaign-216-1",
  "name": "ระเบียงตื้น",
  "nameTh": "ระเบียงตื้น",
  "source": {
   "x": 448,
   "y": 435,
   "a": 4.71238898038469,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 492,
    "y": 435,
    "a": 4.71238898038469,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "convexMirror",
    "x": 470,
    "y": 245,
    "a": 7.853981633974483,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 412.5759424382188,
    "y": 368.61276706026024,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 527.424057561781,
    "y": 368.61276706026024,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [],
  "controls": [],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "กะความกว้างของพัดสะท้อนจากระยะทาง",
   "สังเกตว่าปลายพัดตกเลยเป้าทั้งสองด้าน เลื่อนจุดสะท้อนเข้าหาระเบียงให้พัดแคบลงที่ขอบนั้น",
   "เป้าชิดกันทั้งสองติดพร้อมกัน"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 470,
    "y": 245,
    "a": 7.853981633974483,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "starts": {
   "curve": {
    "x": 470,
    "y": 165,
    "a": 7.853981633974483,
    "placed": true
   }
  },
  "initialSelection": "curve",
  "lesson": {
   "id": "lesson-076",
   "chapter": "หอสังเกตการณ์",
   "focus": "กะความกว้างของพัดสะท้อนจากระยะทาง"
  },
  "objective": "เป้าชิดกันทั้งสองติดพร้อมกัน",
  "description": "เป้าชิดกันทั้งสองติดพร้อมกัน"
 },
 {
  "displayNumber": 78,
  "revision": "campaign-216-1",
  "name": "ท่าน้ำต่างระดับ",
  "nameTh": "ท่าน้ำต่างระดับ",
  "source": {
   "x": 366,
   "y": 430,
   "a": 4.71238898038469,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 414,
    "y": 430,
    "a": 4.71238898038469,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "convexMirror",
    "x": 390,
    "y": 240,
    "a": 7.943981633974483,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 305.4292664534445,
    "y": 351.0594266765882,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 445.8127297645552,
    "y": 503.49204028443404,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [],
  "controls": [],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "กะความกว้างของพัดสะท้อนจากระยะทาง",
   "ลากกระจกตามแกนเพื่อจัดความกว้าง แล้วหมุนเล็กน้อยให้ลำบนตัดท่าใกล้ขณะลำล่างเดินทางต่อ",
   "เป้าคนละระยะติดพร้อมกัน"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 390,
    "y": 240,
    "a": 7.943981633974483,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-076",
   "chapter": "หอสังเกตการณ์",
   "focus": "กะความกว้างของพัดสะท้อนจากระยะทาง"
  },
  "objective": "เป้าคนละระยะติดพร้อมกัน",
  "description": "เป้าคนละระยะติดพร้อมกัน"
 },
 {
  "displayNumber": 79,
  "revision": "campaign-216-1",
  "name": "ปีกขวา",
  "nameTh": "ปีกขวา",
  "source": {
   "x": 435,
   "y": 327,
   "a": 0,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 435,
    "y": 373,
    "a": 0,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "branch",
    "type": "mirror",
    "x": 487.19311774341406,
    "y": 411.4236204201054,
    "a": 1.095607781797269,
    "placed": true,
    "halfLength": 21
   }
  ],
  "fixed": [
   {
    "id": "curve",
    "type": "convexMirror",
    "x": 615,
    "y": 350,
    "a": 3.141592653589793,
    "placed": true,
    "mounted": true
   }
  ],
  "targets": [
   {
    "x": 434.4661646184141,
    "y": 272.92810765760066,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 335,
    "y": 530,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [
   {
    "id": "right-pier",
    "x": 136,
    "y": 472,
    "w": 120,
    "h": 18
   }
  ],
  "controls": [],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "แยกรับเฉพาะขอบของพัดสะท้อน",
   "วางกระจกเฉพาะใต้ปีกขวา สะท้อนอ้อมขอบเสาเข้าสู่เป้าด้านข้าง",
   "เป้าซ้ายเดิมยังสว่างขณะเป้าข้างเสาติด"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "branch",
    "x": 487.19311774341406,
    "y": 411.4236204201054,
    "a": 1.095607781797269,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-079",
   "chapter": "หอสังเกตการณ์",
   "focus": "แยกรับเฉพาะขอบของพัดสะท้อน"
  },
  "objective": "เป้าซ้ายเดิมยังสว่างขณะเป้าข้างเสาติด",
  "description": "เป้าซ้ายเดิมยังสว่างขณะเป้าข้างเสาติด"
 },
 {
  "displayNumber": 80,
  "revision": "campaign-216-1",
  "name": "หอชั้นลอย",
  "nameTh": "หอชั้นลอย",
  "source": {
   "x": 470,
   "y": 373,
   "a": 3.141592653589793,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 470,
    "y": 327,
    "a": 3.141592653589793,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "convexMirror",
    "x": 290,
    "y": 350,
    "a": 6.283185307179586,
    "placed": true
   },
   {
    "id": "branch",
    "type": "mirror",
    "x": 417.8068822565858,
    "y": 411.4236204201053,
    "a": 0.7521821374702768,
    "placed": true,
    "halfLength": 21
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 470.53383538158573,
    "y": 272.9281076576006,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 335,
    "y": 188,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [],
  "controls": [],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "แยกรับเฉพาะขอบของพัดสะท้อน",
   "กระจายแสงให้ปีกขวาย้อนขึ้นถึงเป้าโดยตรง แล้วดักปีกซ้ายเหนือชั้นลอยให้ย้อนลงผ่านทางเข้า",
   "เป้าบนขวากับเป้าชั้นลอยติดพร้อมกัน"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 290,
    "y": 350,
    "a": 6.283185307179586,
    "placed": true
   },
   {
    "kind": "optic",
    "id": "branch",
    "x": 417.8068822565858,
    "y": 411.4236204201053,
    "a": 0.7521821374702768,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-079",
   "chapter": "หอสังเกตการณ์",
   "focus": "แยกรับเฉพาะขอบของพัดสะท้อน"
  },
  "objective": "เป้าบนขวากับเป้าชั้นลอยติดพร้อมกัน",
  "description": "เป้าบนขวากับเป้าชั้นลอยติดพร้อมกัน"
 },
 {
  "displayNumber": 81,
  "revision": "campaign-216-1",
  "name": "ช่องว่างกลางพัด",
  "nameTh": "ช่องว่างกลางพัด",
  "source": {
   "x": 435,
   "y": 417,
   "a": 0,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 435,
    "y": 440,
    "a": 0,
    "bandpass": 530,
    "power": 1
   },
   {
    "x": 435,
    "y": 463,
    "a": 0,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "branch",
    "type": "mirror",
    "x": 520.9097589026652,
    "y": 343.1210599240195,
    "a": 1.533047141660098,
    "placed": true,
    "halfLength": 21
   }
  ],
  "fixed": [
   {
    "id": "curve",
    "type": "convexMirror",
    "x": 615,
    "y": 440,
    "a": 3.541592653589793,
    "placed": true,
    "mounted": true
   }
  ],
  "targets": [
   {
    "x": 545.0087412727783,
    "y": 245.55007654193457,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 440.1632786315991,
    "y": 372.48314711212277,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 365,
    "y": 530,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [
   {
    "id": "ell-wall",
    "x": 285,
    "y": 525,
    "w": 15,
    "h": 75
   }
  ],
  "controls": [],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "แยกรับเฉพาะขอบของพัดสะท้อน",
   "หาตำแหน่งห่างจากผิวนูนที่พัดกว้างพอจะสอดกระจกระหว่างลำริม แล้วพับเฉพาะลำกลางเข้าช่องเว้า",
   "เป้าสามดวงติดโดยลำริมผ่านสองข้างกระจกแบน"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "branch",
    "x": 520.9097589026652,
    "y": 343.1210599240195,
    "a": 1.533047141660098,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-079",
   "chapter": "หอสังเกตการณ์",
   "focus": "แยกรับเฉพาะขอบของพัดสะท้อน"
  },
  "objective": "เป้าสามดวงติดโดยลำริมผ่านสองข้างกระจกแบน",
  "description": "เป้าสามดวงติดโดยลำริมผ่านสองข้างกระจกแบน"
 },
 {
  "displayNumber": 82,
  "revision": "campaign-216-1",
  "name": "หน้าต่างบานแรก",
  "nameTh": "หน้าต่างบานแรก",
  "source": {
   "x": 489,
   "y": 125,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 441,
    "y": 125,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "concaveLens",
    "x": 465,
    "y": 315,
    "a": 1.5707963267948966,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 537.5432295100197,
    "y": 507.5115877416002,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 392.4567704899803,
    "y": 507.5115877416002,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [],
  "controls": [],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "ใช้เลนส์เว้าแผ่ลำแสงทะลุไปข้างหน้า",
   "ลากกลางเลนส์ลงระหว่างลำ สังเกตว่าลำออกจากเลนส์ไปทางขวาและกางออก",
   "เป้าบนผนังฝั่งตรงข้ามต้นแสงติดทั้งคู่"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 465,
    "y": 315,
    "a": 1.5707963267948966,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "starts": {
   "curve": {
    "x": 540,
    "y": 315,
    "a": 1.5707963267948966,
    "placed": true
   }
  },
  "initialSelection": "curve",
  "lesson": {
   "id": "lesson-082",
   "chapter": "หอสังเกตการณ์",
   "focus": "ใช้เลนส์เว้าแผ่ลำแสงทะลุไปข้างหน้า"
  },
  "objective": "เป้าบนผนังฝั่งตรงข้ามต้นแสงติดทั้งคู่",
  "description": "เป้าบนผนังฝั่งตรงข้ามต้นแสงติดทั้งคู่"
 },
 {
  "displayNumber": 83,
  "revision": "campaign-216-1",
  "name": "คร่อมเสา",
  "nameTh": "คร่อมเสา",
  "source": {
   "x": 160,
   "y": 325,
   "a": 0,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 160,
    "y": 375,
    "a": 0,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "concaveLens",
    "x": 350,
    "y": 350,
    "a": 0,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 590.4656104599827,
    "y": 261.0952543886085,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 590.4656104599827,
    "y": 438.9047456113915,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [
   {
    "id": "island",
    "x": 461,
    "y": 325,
    "w": 92,
    "h": 50
   }
  ],
  "controls": [],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "ใช้เลนส์เว้าแผ่ลำแสงทะลุไปข้างหน้า",
   "วางเลนส์ใต้เสา ให้ลำเริ่มแยกทันก่อนถึงฐานเสา",
   "ปลายลำลอดคนละด้านของเสาแล้วชนเป้าคู่"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 350,
    "y": 350,
    "a": 0,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-082",
   "chapter": "หอสังเกตการณ์",
   "focus": "ใช้เลนส์เว้าแผ่ลำแสงทะลุไปข้างหน้า"
  },
  "objective": "ปลายลำลอดคนละด้านของเสาแล้วชนเป้าคู่",
  "description": "ปลายลำลอดคนละด้านของเสาแล้วชนเป้าคู่"
 },
 {
  "displayNumber": 84,
  "revision": "campaign-216-1",
  "name": "บานเกล็ดสามช่อง",
  "nameTh": "บานเกล็ดสามช่อง",
  "source": {
   "x": 488,
   "y": 570,
   "a": 4.71238898038469,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 510,
    "y": 570,
    "a": 4.71238898038469,
    "bandpass": 530,
    "power": 1
   },
   {
    "x": 532,
    "y": 570,
    "a": 4.71238898038469,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "concaveLens",
    "x": 510,
    "y": 380,
    "a": 4.71238898038469,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 441.7503504720536,
    "y": 177.17897016631994,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 509.9999999999998,
    "y": 174.5192361222634,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 578.249649527946,
    "y": 177.17897016631989,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [
   {
    "id": "louvre-0-a",
    "shape": "polygon",
    "points": [
     {
      "x": 485.8134994406345,
      "y": 247
     },
     {
      "x": 477.8134994406345,
      "y": 247
     },
     {
      "x": 477.8134994406345,
      "y": 259
     },
     {
      "x": 485.8134994406345,
      "y": 259
     }
    ]
   },
   {
    "id": "louvre-0-b",
    "shape": "polygon",
    "points": [
     {
      "x": 440.8134994406345,
      "y": 247
     },
     {
      "x": 432.8134994406345,
      "y": 247
     },
     {
      "x": 432.8134994406345,
      "y": 259
     },
     {
      "x": 440.8134994406345,
      "y": 259
     }
    ]
   },
   {
    "id": "louvre-1-a",
    "shape": "polygon",
    "points": [
     {
      "x": 536.4999999999998,
      "y": 247
     },
     {
      "x": 528.4999999999998,
      "y": 247
     },
     {
      "x": 528.4999999999998,
      "y": 259
     },
     {
      "x": 536.4999999999998,
      "y": 259
     }
    ]
   },
   {
    "id": "louvre-1-b",
    "shape": "polygon",
    "points": [
     {
      "x": 491.49999999999983,
      "y": 247
     },
     {
      "x": 483.49999999999983,
      "y": 247
     },
     {
      "x": 483.49999999999983,
      "y": 259
     },
     {
      "x": 491.49999999999983,
      "y": 259
     }
    ]
   },
   {
    "id": "louvre-2-a",
    "shape": "polygon",
    "points": [
     {
      "x": 587.1865005593652,
      "y": 247
     },
     {
      "x": 579.1865005593652,
      "y": 247
     },
     {
      "x": 579.1865005593652,
      "y": 259
     },
     {
      "x": 587.1865005593652,
      "y": 259
     }
    ]
   },
   {
    "id": "louvre-2-b",
    "shape": "polygon",
    "points": [
     {
      "x": 542.1865005593652,
      "y": 247
     },
     {
      "x": 534.1865005593652,
      "y": 247
     },
     {
      "x": 534.1865005593652,
      "y": 259
     },
     {
      "x": 542.1865005593652,
      "y": 259
     }
    ]
   }
  ],
  "controls": [],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "ใช้เลนส์เว้าแผ่ลำแสงทะลุไปข้างหน้า",
   "วางกึ่งกลางเลนส์ทับลำกลาง ปรับระยะให้สองลำนอกหักผ่านช่องริม",
   "ตัวรับหลังบานเกล็ดทั้งสามติดพร้อมกัน"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 510,
    "y": 380,
    "a": 4.71238898038469,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-082",
   "chapter": "หอสังเกตการณ์",
   "focus": "ใช้เลนส์เว้าแผ่ลำแสงทะลุไปข้างหน้า"
  },
  "objective": "ตัวรับหลังบานเกล็ดทั้งสามติดพร้อมกัน",
  "description": "ตัวรับหลังบานเกล็ดทั้งสามติดพร้อมกัน"
 },
 {
  "displayNumber": 85,
  "revision": "campaign-216-1",
  "name": "ทางเดินคับ",
  "nameTh": "ทางเดินคับ",
  "source": {
   "x": 175,
   "y": 337,
   "a": 0,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 175,
    "y": 383,
    "a": 0,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "concaveLens",
    "x": 365,
    "y": 360,
    "a": 0,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 635.5259531950821,
    "y": 271.7854214158334,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 635.5259531950821,
    "y": 448.2145785841666,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [
   {
    "id": "narrow-left",
    "x": 82,
    "y": 272,
    "w": 210,
    "h": 12
   },
   {
    "id": "narrow-right",
    "x": 82,
    "y": 434,
    "w": 210,
    "h": 12
   }
  ],
  "controls": [],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "เลือกตำแหน่งที่พัดทะลุเริ่มกางเทียบกับขอบกำแพง",
   "ตามลำที่ชนผนังแล้วเลื่อนเลนส์ไปปากทางออก ให้พัดเริ่มกางในห้อง",
   "เป้าสองมุมห้องติดพร้อมกัน"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 365,
    "y": 360,
    "a": 0,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "starts": {
   "curve": {
    "x": 235,
    "y": 360,
    "a": 0,
    "placed": true
   }
  },
  "initialSelection": "curve",
  "lesson": {
   "id": "lesson-085",
   "chapter": "หอสังเกตการณ์",
   "focus": "เลือกตำแหน่งที่พัดทะลุเริ่มกางเทียบกับขอบกำแพง"
  },
  "objective": "เป้าสองมุมห้องติดพร้อมกัน",
  "description": "เป้าสองมุมห้องติดพร้อมกัน"
 },
 {
  "displayNumber": 86,
  "revision": "campaign-216-1",
  "name": "ประตูคนละบาน",
  "nameTh": "ประตูคนละบาน",
  "source": {
   "x": 498,
   "y": 90,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 452,
    "y": 90,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "concaveLens",
    "x": 475,
    "y": 280,
    "a": 1.5707963267948966,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 563.2145785841666,
    "y": 550.5259531950821,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 386.7854214158334,
    "y": 550.5259531950821,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [
   {
    "id": "upper-door-a",
    "shape": "polygon",
    "points": [
     {
      "x": 598.4440335940221,
      "y": 484
     },
     {
      "x": 568.4440335940221,
      "y": 484
     },
     {
      "x": 568.4440335940221,
      "y": 496
     },
     {
      "x": 598.4440335940221,
      "y": 496
     }
    ]
   },
   {
    "id": "upper-door-b",
    "shape": "polygon",
    "points": [
     {
      "x": 528.4440335940221,
      "y": 484
     },
     {
      "x": 498.4440335940222,
      "y": 484
     },
     {
      "x": 498.4440335940222,
      "y": 496
     },
     {
      "x": 528.4440335940221,
      "y": 496
     }
    ]
   },
   {
    "id": "lower-door-a",
    "shape": "polygon",
    "points": [
     {
      "x": 451.55596640597787,
      "y": 484
     },
     {
      "x": 421.55596640597787,
      "y": 484
     },
     {
      "x": 421.55596640597787,
      "y": 496
     },
     {
      "x": 451.55596640597787,
      "y": 496
     }
    ]
   },
   {
    "id": "lower-door-b",
    "shape": "polygon",
    "points": [
     {
      "x": 381.55596640597787,
      "y": 484
     },
     {
      "x": 351.55596640597787,
      "y": 484
     },
     {
      "x": 351.55596640597787,
      "y": 496
     },
     {
      "x": 381.55596640597787,
      "y": 496
     }
    ]
   }
  ],
  "controls": [],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "เลือกตำแหน่งที่พัดทะลุเริ่มกางเทียบกับขอบกำแพง",
   "ทดลองวางใกล้กำแพง ดูปลายแสงตกที่ตอม่อกลาง แล้วถอยเลนส์ไปทางต้นแสงให้กางทัน",
   "เป้าหลังประตูแต่ละบานรับคนละลำ"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 475,
    "y": 280,
    "a": 1.5707963267948966,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "starts": {
   "curve": {
    "x": 475,
    "y": 390,
    "a": 1.5707963267948966,
    "placed": true
   }
  },
  "initialSelection": "curve",
  "lesson": {
   "id": "lesson-085",
   "chapter": "หอสังเกตการณ์",
   "focus": "เลือกตำแหน่งที่พัดทะลุเริ่มกางเทียบกับขอบกำแพง"
  },
  "objective": "เป้าหลังประตูแต่ละบานรับคนละลำ",
  "description": "เป้าหลังประตูแต่ละบานรับคนละลำ"
 },
 {
  "displayNumber": 87,
  "revision": "campaign-216-1",
  "name": "คอขวดกับคานคู่",
  "nameTh": "คอขวดกับคานคู่",
  "source": {
   "x": 645,
   "y": 372,
   "a": 3.141592653589793,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 645,
    "y": 328,
    "a": 3.141592653589793,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "concaveLens",
    "x": 455,
    "y": 350,
    "a": 3.141592653589793,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 213.21076637575072,
    "y": 427.2762265833236,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 213.21076637575072,
    "y": 272.72377341667647,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [
   {
    "id": "throat-a",
    "shape": "polygon",
    "points": [
     {
      "x": 539,
      "y": 135
     },
     {
      "x": 539,
      "y": 314
     },
     {
      "x": 551,
      "y": 314
     },
     {
      "x": 551,
      "y": 135
     }
    ]
   },
   {
    "id": "throat-b",
    "shape": "polygon",
    "points": [
     {
      "x": 539,
      "y": 386
     },
     {
      "x": 539,
      "y": 565
     },
     {
      "x": 551,
      "y": 565
     },
     {
      "x": 551,
      "y": 386
     }
    ]
   },
   {
    "id": "beam-slot-0-a",
    "shape": "polygon",
    "points": [
     {
      "x": 299,
      "y": 356.0142101296978
     },
     {
      "x": 299,
      "y": 385.0142101296978
     },
     {
      "x": 311,
      "y": 385.0142101296978
     },
     {
      "x": 311,
      "y": 356.0142101296978
     }
    ]
   },
   {
    "id": "beam-slot-0-b",
    "shape": "polygon",
    "points": [
     {
      "x": 299,
      "y": 427.0142101296978
     },
     {
      "x": 299,
      "y": 456.0142101296978
     },
     {
      "x": 311,
      "y": 456.0142101296978
     },
     {
      "x": 311,
      "y": 427.0142101296978
     }
    ]
   },
   {
    "id": "beam-slot-1-a",
    "shape": "polygon",
    "points": [
     {
      "x": 299,
      "y": 243.98578987030223
     },
     {
      "x": 299,
      "y": 272.98578987030226
     },
     {
      "x": 311,
      "y": 272.98578987030226
     },
     {
      "x": 311,
      "y": 243.98578987030223
     }
    ]
   },
   {
    "id": "beam-slot-1-b",
    "shape": "polygon",
    "points": [
     {
      "x": 299,
      "y": 314.98578987030226
     },
     {
      "x": 299,
      "y": 343.98578987030226
     },
     {
      "x": 311,
      "y": 343.98578987030226
     },
     {
      "x": 311,
      "y": 314.98578987030226
     }
    ]
   }
  ],
  "controls": [],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "เลือกตำแหน่งที่พัดทะลุเริ่มกางเทียบกับขอบกำแพง",
   "ปล่อยสองลำขนานผ่านคอขวด วางเลนส์ในพื้นว่างแล้วเยื้องศูนย์เล็กน้อยให้พัดเข้าคู่ช่อง",
   "เป้าหลังคานสองจุดติดพร้อมกัน"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 455,
    "y": 350,
    "a": 3.141592653589793,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-085",
   "chapter": "หอสังเกตการณ์",
   "focus": "เลือกตำแหน่งที่พัดทะลุเริ่มกางเทียบกับขอบกำแพง"
  },
  "objective": "เป้าหลังคานสองจุดติดพร้อมกัน",
  "description": "เป้าหลังคานสองจุดติดพร้อมกัน"
 },
 {
  "displayNumber": 88,
  "revision": "campaign-216-1",
  "name": "ทางคู่ขนาน",
  "nameTh": "ทางคู่ขนาน",
  "source": {
   "x": 180,
   "y": 320,
   "a": 0,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 180,
    "y": 380,
    "a": 0,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "adjuster",
    "type": "concaveLens",
    "x": 392,
    "y": 350,
    "a": 0,
    "placed": true
   }
  ],
  "fixed": [
   {
    "id": "converger",
    "type": "convexLens",
    "x": 360,
    "y": 350,
    "a": 0,
    "placed": true,
    "mounted": true
   }
  ],
  "targets": [
   {
    "x": 540.0437635843825,
    "y": 331.046887733352,
    "r": 11,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 8.8,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 624.9937361338899,
    "y": 366.03726524769655,
    "r": 11,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 8.8,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [
   {
    "id": "straight-channel-0--1",
    "shape": "polygon",
    "points": [
     {
      "x": 440.49711635811417,
      "y": 316.1232478955346
     },
     {
      "x": 505.4588600724434,
      "y": 318.35301326296803
     },
     {
      "x": 505.6303804853229,
      "y": 313.3559560541735
     },
     {
      "x": 440.6686367709937,
      "y": 311.12619068674
     }
    ]
   },
   {
    "id": "straight-channel-0-1",
    "shape": "polygon",
    "points": [
     {
      "x": 439.536602045989,
      "y": 344.1067682647841
     },
     {
      "x": 504.4983457603182,
      "y": 346.33653363221754
     },
     {
      "x": 504.66986617319776,
      "y": 341.339476423423
     },
     {
      "x": 439.70812245886856,
      "y": 339.1097110559895
     }
    ]
   },
   {
    "id": "straight-channel-1--1",
    "shape": "polygon",
    "points": [
     {
      "x": 439.70812245886856,
      "y": 360.8902889440105
     },
     {
      "x": 589.6198387227053,
      "y": 355.74467655762555
     },
     {
      "x": 589.4483183098257,
      "y": 350.747619348831
     },
     {
      "x": 439.536602045989,
      "y": 355.8932317352159
     }
    ]
   },
   {
    "id": "straight-channel-1-1",
    "shape": "polygon",
    "points": [
     {
      "x": 440.6686367709937,
      "y": 388.87380931326
     },
     {
      "x": 590.5803530348303,
      "y": 383.72819692687506
     },
     {
      "x": 590.4088326219508,
      "y": 378.7311397180805
     },
     {
      "x": 440.49711635811417,
      "y": 383.8767521044654
     }
    ]
   }
  ],
  "controls": [],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "ใช้เลนส์เว้าปรับลำที่กำลังลู่เข้าหากัน",
   "สอดเลนส์เว้าก่อนจุดตัด เลื่อนจนลำออกเกือบขนานและผ่านตลอดทั้งสองช่อง",
   "ตัวรับปลายทางตรงสองช่องสว่าง"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "adjuster",
    "x": 392,
    "y": 350,
    "a": 0,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "starts": {
   "adjuster": {
    "x": 302,
    "y": 350,
    "a": 0,
    "placed": true
   }
  },
  "initialSelection": "adjuster",
  "lesson": {
   "id": "lesson-088",
   "chapter": "หอสังเกตการณ์",
   "focus": "ใช้เลนส์เว้าปรับลำที่กำลังลู่เข้าหากัน"
  },
  "objective": "ตัวรับปลายทางตรงสองช่องสว่าง",
  "description": "ตัวรับปลายทางตรงสองช่องสว่าง"
 },
 {
  "displayNumber": 89,
  "revision": "campaign-216-1",
  "name": "จุดนัดถัดไป",
  "nameTh": "จุดนัดถัดไป",
  "source": {
   "x": 755,
   "y": 378,
   "a": 3.141592653589793,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 755,
    "y": 322,
    "a": 3.141592653589793,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "adjuster",
    "type": "concaveLens",
    "x": 518,
    "y": 350,
    "a": 3.141592653589793,
    "placed": true
   }
  ],
  "fixed": [
   {
    "id": "converger",
    "type": "convexLens",
    "x": 575,
    "y": 350,
    "a": 3.141592653589793,
    "placed": true,
    "mounted": true
   }
  ],
  "targets": [
   {
    "x": 372.0130324918589,
    "y": 350,
    "r": 17,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 13.600000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 24,
     "minBandEnergy": 24
    }
   }
  ],
  "walls": [],
  "controls": [],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "ใช้เลนส์เว้าปรับลำที่กำลังลู่เข้าหากัน",
   "แทรกเลนส์เว้าในช่วงที่ลำยังลู่เข้าหากัน ปรับระยะจนจุดตัดเลื่อนลงไปถึงวงเป้า",
   "เป้าเดียวได้รับพลังจากทั้งสองลำถึงเกณฑ์"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "adjuster",
    "x": 518,
    "y": 350,
    "a": 3.141592653589793,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-088",
   "chapter": "หอสังเกตการณ์",
   "focus": "ใช้เลนส์เว้าปรับลำที่กำลังลู่เข้าหากัน"
  },
  "objective": "เป้าเดียวได้รับพลังจากทั้งสองลำถึงเกณฑ์",
  "description": "เป้าเดียวได้รับพลังจากทั้งสองลำถึงเกณฑ์"
 },
 {
  "displayNumber": 90,
  "revision": "campaign-216-1",
  "name": "ก่อนถึงเกาะ",
  "nameTh": "ก่อนถึงเกาะ",
  "source": {
   "x": 105,
   "y": 320,
   "a": 0,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 105,
    "y": 380,
    "a": 0,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "adjuster",
    "type": "concaveLens",
    "x": 321,
    "y": 350,
    "a": 0,
    "placed": true
   }
  ],
  "fixed": [
   {
    "id": "converger",
    "type": "convexLens",
    "x": 285,
    "y": 350,
    "a": 0,
    "placed": true,
    "mounted": true
   }
  ],
  "targets": [
   {
    "x": 468.68127832561925,
    "y": 334.2722583288852,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 588.5422556949297,
    "y": 359.9531331065772,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [
   {
    "id": "island",
    "x": 357,
    "y": 344,
    "w": 48,
    "h": 12
   }
  ],
  "controls": [],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "ใช้เลนส์เว้าปรับลำที่กำลังลู่เข้าหากัน",
   "จับลำคู่ตั้งแต่ยังห่างกันให้เลนส์เว้าหักลำออกมากพอที่จะเฉียดคนละขอบเกาะ",
   "เป้าหลังเกาะทั้งคู่ติดพร้อมกัน"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "adjuster",
    "x": 321,
    "y": 350,
    "a": 0,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-088",
   "chapter": "หอสังเกตการณ์",
   "focus": "ใช้เลนส์เว้าปรับลำที่กำลังลู่เข้าหากัน"
  },
  "objective": "เป้าหลังเกาะทั้งคู่ติดพร้อมกัน",
  "description": "เป้าหลังเกาะทั้งคู่ติดพร้อมกัน"
 },
 {
  "displayNumber": 91,
  "revision": "campaign-216-1",
  "name": "สะพานขวาง",
  "nameTh": "สะพานขวาง",
  "source": {
   "x": 470,
   "y": 135,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [],
  "solution": [],
  "fixed": [],
  "targets": [
   {
    "x": 470,
    "y": 560,
    "r": 17,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 13.600000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 1,
     "minBandEnergy": 1
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "bridge",
    "kind": "tunnel",
    "initial": 1,
    "answer": 0,
    "anchor": {
     "x": 470,
     "y": 350
    },
    "a": 1.5707963267948966,
    "length": 76,
    "width": 62,
    "aperture": 28
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "จัดอุโมงค์หมุนให้ตรงกับแกนแสง",
   "แตะสะพานหนึ่งครั้งให้ร่องพาดซ้าย–ขวา แล้วตามแสงที่โผล่จากปากอีกฝั่ง",
   "เป้าทางขวารับลำตรงผ่านอุโมงค์"
  ],
  "actions": [
   {
    "kind": "control",
    "id": "bridge",
    "value": 0
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-091",
   "chapter": "หอสังเกตการณ์",
   "focus": "จัดอุโมงค์หมุนให้ตรงกับแกนแสง"
  },
  "objective": "เป้าทางขวารับลำตรงผ่านอุโมงค์",
  "description": "เป้าทางขวารับลำตรงผ่านอุโมงค์"
 },
 {
  "displayNumber": 92,
  "revision": "campaign-216-1",
  "name": "ช่องรับจากฟ้า",
  "nameTh": "ช่องรับจากฟ้า",
  "source": {
   "x": 845,
   "y": 348,
   "a": 3.141592653589793,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [],
  "solution": [
   {
    "id": "m0",
    "type": "mirror",
    "x": 345,
    "y": 348,
    "a": 0.7853981633974483,
    "placed": true,
    "halfLength": 30
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 345,
    "y": 530,
    "r": 17,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 13.600000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 1,
     "minBandEnergy": 1
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "sky-port",
    "kind": "tunnel",
    "initial": 0,
    "answer": 1,
    "anchor": {
     "x": 560,
     "y": 348
    },
    "a": 1.5707963267948966,
    "length": 76,
    "width": 62,
    "aperture": 28
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "จัดอุโมงค์หมุนให้ตรงกับแกนแสง",
   "หมุนอุโมงค์แนวตั้งแล้ววางกระจกที่ปลายทางออกเพื่อเลี้ยวลำเข้าเป้า",
   "ตัวรับขวาล่างติดหลังลำผ่านร่องแนวตั้ง"
  ],
  "actions": [
   {
    "kind": "control",
    "id": "sky-port",
    "value": 1
   },
   {
    "kind": "optic",
    "id": "m0",
    "x": 345,
    "y": 348,
    "a": 0.7853981633974483,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-091",
   "chapter": "หอสังเกตการณ์",
   "focus": "จัดอุโมงค์หมุนให้ตรงกับแกนแสง"
  },
  "objective": "ตัวรับขวาล่างติดหลังลำผ่านร่องแนวตั้ง",
  "description": "ตัวรับขวาล่างติดหลังลำผ่านร่องแนวตั้ง"
 },
 {
  "displayNumber": 93,
  "revision": "campaign-216-1",
  "name": "ทางเข้าผิดมุม",
  "nameTh": "ทางเข้าผิดมุม",
  "source": {
   "x": 185,
   "y": 145,
   "a": 0.4069707853687712,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [],
  "solution": [
   {
    "id": "m0",
    "type": "mirror",
    "x": 475,
    "y": 270,
    "a": -0.5819127707130627,
    "placed": true,
    "halfLength": 30
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 475,
    "y": 555,
    "r": 17,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 13.600000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 1,
     "minBandEnergy": 1
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "entry",
    "kind": "tunnel",
    "initial": 1,
    "answer": 0,
    "anchor": {
     "x": 475,
     "y": 417
    },
    "a": 1.5707963267948966,
    "length": 76,
    "width": 62,
    "aperture": 28
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "จัดอุโมงค์หมุนให้ตรงกับแกนแสง",
   "เลือกแกนจากตำแหน่งเป้า แล้วเลื่อนกระจกขาเข้าจนแสงเฉียงกลายเป็นลำแนวนอนตรงปากร่อง",
   "เป้าขวารับแสงที่ออกจากอุโมงค์"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "m0",
    "x": 475,
    "y": 270,
    "a": -0.5819127707130627,
    "placed": true
   },
   {
    "kind": "control",
    "id": "entry",
    "value": 0
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-091",
   "chapter": "หอสังเกตการณ์",
   "focus": "จัดอุโมงค์หมุนให้ตรงกับแกนแสง"
  },
  "objective": "เป้าขวารับแสงที่ออกจากอุโมงค์",
  "description": "เป้าขวารับแสงที่ออกจากอุโมงค์"
 },
 {
  "displayNumber": 94,
  "revision": "campaign-216-1",
  "name": "พัดพ้นสะพาน",
  "nameTh": "พัดพ้นสะพาน",
  "source": {
   "x": 479,
   "y": 133,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 461,
    "y": 133,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "concaveLens",
    "x": 470,
    "y": 413,
    "a": 1.5707963267948966,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 493.96306217048306,
    "y": 583.2349808557109,
    "r": 10,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 8,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 446.036937829517,
    "y": 583.2349808557109,
    "r": 10,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 8,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "before-fan",
    "kind": "tunnel",
    "initial": 1,
    "answer": 0,
    "anchor": {
     "x": 470,
     "y": 265
    },
    "a": 1.5707963267948966,
    "length": 76,
    "width": 62,
    "aperture": 32
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "เลือกฝั่งของอุโมงค์ที่ใช้กระจายแสง",
   "เปิดร่องแนวนอน ให้ลำคู่ผ่านตรงก่อน แล้ววางเลนส์เว้าฝั่งปลายสะพาน",
   "เป้าขวาบนและขวาล่างรับลำที่กางพ้นสะพาน"
  ],
  "actions": [
   {
    "kind": "control",
    "id": "before-fan",
    "value": 0
   },
   {
    "kind": "optic",
    "id": "curve",
    "x": 470,
    "y": 413,
    "a": 1.5707963267948966,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-094",
   "chapter": "หอสังเกตการณ์",
   "focus": "เลือกฝั่งของอุโมงค์ที่ใช้กระจายแสง"
  },
  "objective": "เป้าขวาบนและขวาล่างรับลำที่กางพ้นสะพาน",
  "description": "เป้าขวาบนและขวาล่างรับลำที่กางพ้นสะพาน"
 },
 {
  "displayNumber": 95,
  "revision": "campaign-216-1",
  "name": "สะท้อนกลับนอกหอ",
  "nameTh": "สะท้อนกลับนอกหอ",
  "source": {
   "x": 195,
   "y": 341,
   "a": 0,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 195,
    "y": 359,
    "a": 0,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "convexMirror",
    "x": 615,
    "y": 350,
    "a": 3.141592653589793,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 426.4059856994714,
    "y": 319.65322661526585,
    "r": 12,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 9.600000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 426.4059856994714,
    "y": 380.34677338473415,
    "r": 12,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 9.600000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "north-port",
    "kind": "tunnel",
    "initial": 0,
    "answer": 1,
    "anchor": {
     "x": 340,
     "y": 350
    },
    "a": 1.5707963267948966,
    "length": 76,
    "width": 62,
    "aperture": 32
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "เลือกฝั่งของอุโมงค์ที่ใช้กระจายแสง",
   "ตั้งร่องแนวตั้ง พาลำไปถึงกระจกนูนในลานเหนือ แล้วหันพัดย้อนลงให้ตกคนละข้างสะพาน",
   "เป้าข้างสะพานบนลานเหนือติดพร้อมกัน"
  ],
  "actions": [
   {
    "kind": "control",
    "id": "north-port",
    "value": 1
   },
   {
    "kind": "optic",
    "id": "curve",
    "x": 615,
    "y": 350,
    "a": 3.141592653589793,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-094",
   "chapter": "หอสังเกตการณ์",
   "focus": "เลือกฝั่งของอุโมงค์ที่ใช้กระจายแสง"
  },
  "objective": "เป้าข้างสะพานบนลานเหนือติดพร้อมกัน",
  "description": "เป้าข้างสะพานบนลานเหนือติดพร้อมกัน"
 },
 {
  "displayNumber": 96,
  "revision": "campaign-216-1",
  "name": "ช่องกลางพัด",
  "nameTh": "ช่องกลางพัด",
  "source": {
   "x": 496,
   "y": 115,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 470,
    "y": 115,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   },
   {
    "x": 444,
    "y": 115,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "concaveLens",
    "x": 470,
    "y": 305,
    "a": 1.5707963267948966,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 520.6551628469781,
    "y": 395.817313421649,
    "r": 11,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 8.8,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 470,
    "y": 500.4807638777366,
    "r": 11,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 8.8,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 419.3448371530219,
    "y": 395.81731342164903,
    "r": 11,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 8.8,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "middle-port",
    "kind": "tunnel",
    "initial": 1,
    "answer": 0,
    "anchor": {
     "x": 470,
     "y": 431
    },
    "a": 1.5707963267948966,
    "length": 76,
    "width": 62,
    "aperture": 28
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "เลือกฝั่งของอุโมงค์ที่ใช้กระจายแสง",
   "กระจายก่อนถึงผนัง ให้ลำกลางคงแนวนอนผ่านร่อง และให้ลำริมกางตกบนเป้าหน้าผนัง",
   "เป้าคนละฟากทั้งสามสว่างพร้อมกัน"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 470,
    "y": 305,
    "a": 1.5707963267948966,
    "placed": true
   },
   {
    "kind": "control",
    "id": "middle-port",
    "value": 0
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-094",
   "chapter": "หอสังเกตการณ์",
   "focus": "เลือกฝั่งของอุโมงค์ที่ใช้กระจายแสง"
  },
  "objective": "เป้าคนละฟากทั้งสามสว่างพร้อมกัน",
  "description": "เป้าคนละฟากทั้งสามสว่างพร้อมกัน"
 },
 {
  "displayNumber": 97,
  "revision": "campaign-216-1",
  "name": "แขนงใต้",
  "nameTh": "แขนงใต้",
  "source": {
   "x": 508,
   "y": 100,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 462,
    "y": 100,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "branch",
    "type": "mirror",
    "x": 428.7911071016478,
    "y": 399.37475768478237,
    "a": 0.905077253323389,
    "placed": true,
    "halfLength": 21
   }
  ],
  "fixed": [
   {
    "id": "curve",
    "type": "concaveLens",
    "x": 485,
    "y": 260,
    "a": 1.5707963267948966,
    "placed": true,
    "mounted": true
   }
  ],
  "targets": [
   {
    "x": 554.2482463259063,
    "y": 452.8067262260156,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 125,
    "y": 399.37475768478237,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "south-port",
    "kind": "tunnel",
    "initial": 0,
    "answer": 1,
    "anchor": {
     "x": 257,
     "y": 399.37475768478237
    },
    "a": 1.5707963267948966,
    "length": 76,
    "width": 62,
    "aperture": 28
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "ดักแขนงเฉียงเพื่อป้อนอุโมงค์ด้วยลำตรง",
   "หาจุดที่ลำล่างตัดแนวกลางอุโมงค์ วางกระจกตรงนั้นให้สะท้อนลง แล้วหมุนร่องรับ",
   "เป้าบนและเป้าใต้อุโมงค์ติดพร้อมกัน"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "branch",
    "x": 428.7911071016478,
    "y": 399.37475768478237,
    "a": 0.905077253323389,
    "placed": true
   },
   {
    "kind": "control",
    "id": "south-port",
    "value": 1
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-097",
   "chapter": "หอสังเกตการณ์",
   "focus": "ดักแขนงเฉียงเพื่อป้อนอุโมงค์ด้วยลำตรง"
  },
  "objective": "เป้าบนและเป้าใต้อุโมงค์ติดพร้อมกัน",
  "description": "เป้าบนและเป้าใต้อุโมงค์ติดพร้อมกัน"
 },
 {
  "displayNumber": 98,
  "revision": "campaign-216-1",
  "name": "ด่านตรวจทิศตะวันตก",
  "nameTh": "ด่านตรวจทิศตะวันตก",
  "source": {
   "x": 468,
   "y": 295,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 422,
    "y": 295,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "branch",
    "type": "mirror",
    "x": 506.4236204201053,
    "y": 347.1931177434141,
    "a": 0.14424973756212123,
    "placed": true,
    "halfLength": 21
   }
  ],
  "fixed": [
   {
    "id": "curve",
    "type": "convexMirror",
    "x": 445,
    "y": 475,
    "a": 4.71238898038469,
    "placed": true,
    "mounted": true
   }
  ],
  "targets": [
   {
    "x": 367.92810765760055,
    "y": 294.46616461841415,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 506.4236204201053,
    "y": 140,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "west-port",
    "kind": "tunnel",
    "initial": 1,
    "answer": 0,
    "anchor": {
     "x": 506.4236204201053,
     "y": 208
    },
    "a": 1.5707963267948966,
    "length": 76,
    "width": 62,
    "aperture": 28
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "ดักแขนงเฉียงเพื่อป้อนอุโมงค์ด้วยลำตรง",
   "ตั้งร่องแนวนอน มองย้อนจากเป้าบนแล้ววางกระจกตรงที่แนวนั้นตัดปีกบนของพัด",
   "เป้าล่างรับแสงเดิมและเป้าบนรับลำลอดกำแพง"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "branch",
    "x": 506.4236204201053,
    "y": 347.1931177434141,
    "a": 0.14424973756212123,
    "placed": true
   },
   {
    "kind": "control",
    "id": "west-port",
    "value": 0
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-097",
   "chapter": "หอสังเกตการณ์",
   "focus": "ดักแขนงเฉียงเพื่อป้อนอุโมงค์ด้วยลำตรง"
  },
  "objective": "เป้าล่างรับแสงเดิมและเป้าบนรับลำลอดกำแพง",
  "description": "เป้าล่างรับแสงเดิมและเป้าบนรับลำลอดกำแพง"
 },
 {
  "displayNumber": 99,
  "revision": "campaign-216-1",
  "name": "สองแกนสองหอ",
  "nameTh": "สองแกนสองหอ",
  "source": {
   "x": 500,
   "y": 130,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 450,
    "y": 130,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "branch-0",
    "type": "mirror",
    "x": 539.1599849802292,
    "y": 408.74485587681056,
    "a": -0.917153253723137,
    "placed": true,
    "halfLength": 22
   },
   {
    "id": "branch-1",
    "type": "mirror",
    "x": 410.84001501977093,
    "y": 408.74485587681056,
    "a": 0.1317550903256886,
    "placed": true,
    "halfLength": 22
   }
  ],
  "fixed": [
   {
    "id": "curve",
    "type": "concaveLens",
    "x": 475,
    "y": 260,
    "a": 1.5707963267948966,
    "placed": true,
    "mounted": true
   }
  ],
  "targets": [
   {
    "x": 765,
    "y": 408.74485587681056,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 410.84001501977093,
    "y": 568,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "tower-0",
    "kind": "tunnel",
    "initial": 0,
    "answer": 1,
    "anchor": {
     "x": 670,
     "y": 408.74485587681056
    },
    "a": 1.5707963267948966,
    "length": 76,
    "width": 62,
    "aperture": 28
   },
   {
    "id": "tower-1",
    "kind": "tunnel",
    "initial": 1,
    "answer": 0,
    "anchor": {
     "x": 410.84001501977093,
     "y": 507
    },
    "a": 1.5707963267948966,
    "length": 76,
    "width": 62,
    "aperture": 28
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "ดักแขนงเฉียงเพื่อป้อนอุโมงค์ด้วยลำตรง",
   "วางกระจกปีกบนใต้แนวหอเหนือให้ส่งตรงขึ้น จากนั้นเลี้ยวปีกล่างไปขวาและตั้งร่องทั้งสอง",
   "ตัวรับปลายหอทั้งสองสว่างพร้อมกัน"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "branch-0",
    "x": 539.1599849802292,
    "y": 408.74485587681056,
    "a": -0.917153253723137,
    "placed": true
   },
   {
    "kind": "control",
    "id": "tower-0",
    "value": 1
   },
   {
    "kind": "optic",
    "id": "branch-1",
    "x": 410.84001501977093,
    "y": 408.74485587681056,
    "a": 0.1317550903256886,
    "placed": true
   },
   {
    "kind": "control",
    "id": "tower-1",
    "value": 0
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-097",
   "chapter": "หอสังเกตการณ์",
   "focus": "ดักแขนงเฉียงเพื่อป้อนอุโมงค์ด้วยลำตรง"
  },
  "objective": "ตัวรับปลายหอทั้งสองสว่างพร้อมกัน",
  "description": "ตัวรับปลายหอทั้งสองสว่างพร้อมกัน"
 },
 {
  "displayNumber": 100,
  "revision": "campaign-216-1",
  "name": "บานรางหน้าโกดัง",
  "nameTh": "บานรางหน้าโกดัง",
  "source": {
   "x": 509,
   "y": 90,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 461,
    "y": 90,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [],
  "fixed": [
   {
    "id": "curve",
    "type": "concaveLens",
    "x": 485,
    "y": 280,
    "a": 1.5707963267948966,
    "placed": true,
    "mounted": true
   }
  ],
  "targets": [
   {
    "x": 402.50972031036997,
    "y": 511.25505419369136,
    "r": 15,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 12,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "screen",
    "kind": "rail",
    "initial": 0,
    "answer": 0,
    "stops": [
     {
      "x": 535.1623666058968,
      "y": 385.338788224395
     },
     {
      "x": 434.8376333941033,
      "y": 385.338788224395
     }
    ],
    "size": {
     "w": 45,
     "h": 35
    }
   },
   {
    "id": "stored-light",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 557.5432295100197,
     "y": 472.5115877416002,
     "r": 16,
     "i": 2,
     "minReflections": 0,
     "precision": {
      "coreRadius": 12.8,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.78,
      "minEnergy": 1,
      "minBandEnergy": 1
     }
    },
    "door": {
     "wall": {
      "id": "stored-light-door",
      "x": 380.7001517624315,
      "y": 460.6686544350888,
      "w": 66,
      "h": 14
     },
     "center": {
      "x": 413.7001517624315,
      "y": 467.6686544350888
     }
    }
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "เลื่อนแผงบังเพื่อสลับจากลำเปิดทางเป็นลำทำคะแนน",
   "เลื่อนแผงไปบังลำล่างเพื่อปลุกเซนเซอร์ พอประตูเปิดค้างจึงเลื่อนกลับให้ปีกล่างผ่าน",
   "ประตูเปิดค้างและเป้าในโกดังรับแสง"
  ],
  "actions": [
   {
    "kind": "control",
    "id": "screen",
    "value": 1
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "control",
    "id": "screen",
    "value": 0
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-100",
   "chapter": "หอสังเกตการณ์",
   "focus": "เลื่อนแผงบังเพื่อสลับจากลำเปิดทางเป็นลำทำคะแนน"
  },
  "objective": "ประตูเปิดค้างและเป้าในโกดังรับแสง",
  "description": "ประตูเปิดค้างและเป้าในโกดังรับแสง"
 },
 {
  "displayNumber": 101,
  "revision": "campaign-216-1",
  "name": "ปากบ่อคู่",
  "nameTh": "ปากบ่อคู่",
  "source": {
   "x": 410,
   "y": 326,
   "a": 0,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 410,
    "y": 374,
    "a": 0,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "convexMirror",
    "x": 600,
    "y": 350,
    "a": 3.141592653589793,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 382.1124905337185,
    "y": 442.2341640597838,
    "r": 15,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 12,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "screen",
    "kind": "rail",
    "initial": 0,
    "answer": 0,
    "stops": [
     {
      "x": 506.2624905337185,
      "y": 296.3245898101223
     },
     {
      "x": 506.2624905337185,
      "y": 403.6754101898777
     }
    ],
    "size": {
     "w": 45,
     "h": 35
    }
   },
   {
    "id": "stored-light",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 420.3124905337185,
     "y": 269.6300679001873,
     "r": 16,
     "i": 2,
     "minReflections": 0,
     "precision": {
      "coreRadius": 12.8,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.78,
      "minEnergy": 1,
      "minBandEnergy": 1
     }
    },
    "door": {
     "wall": {
      "id": "stored-light-door",
      "x": 392.0874905337185,
      "y": 421.8869031048163,
      "w": 66,
      "h": 14
     },
     "center": {
      "x": 425.0874905337185,
      "y": 428.8869031048163
     }
    }
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "เลื่อนแผงบังเพื่อสลับจากลำเปิดทางเป็นลำทำคะแนน",
   "จัดพัดให้ตรงสองปากบ่อ เลื่อนแผงให้บ่อซ้ายรับแสงเปิดประตู แล้วเปิดทางเข้าบ่อขวา",
   "เป้าในบ่อขวาติดขณะประตูยังเปิดค้าง"
  ],
  "actions": [
   {
    "kind": "optic",
    "id": "curve",
    "x": 600,
    "y": 350,
    "a": 3.141592653589793,
    "placed": true
   },
   {
    "kind": "control",
    "id": "screen",
    "value": 1
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "control",
    "id": "screen",
    "value": 0
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-100",
   "chapter": "หอสังเกตการณ์",
   "focus": "เลื่อนแผงบังเพื่อสลับจากลำเปิดทางเป็นลำทำคะแนน"
  },
  "objective": "เป้าในบ่อขวาติดขณะประตูยังเปิดค้าง",
  "description": "เป้าในบ่อขวาติดขณะประตูยังเปิดค้าง"
 },
 {
  "displayNumber": 102,
  "revision": "campaign-216-1",
  "name": "ประตูส่งต่อ",
  "nameTh": "ประตูส่งต่อ",
  "source": {
   "x": 75,
   "y": 210,
   "a": 0.7853981633974483,
   "power": 1
  },
  "extraSources": [],
  "solution": [
   {
    "id": "violet-turn",
    "type": "mirror",
    "x": 576.3026927481578,
    "y": 309.79806104715203,
    "a": -0.8553967315763715,
    "placed": true,
    "halfLength": 15
   }
  ],
  "fixed": [
   {
    "id": "prism",
    "type": "prism",
    "x": 205,
    "y": 340,
    "a": 0.7853981633974483,
    "placed": true,
    "mounted": true
   }
  ],
  "targets": [
   {
    "x": 576.3026927481578,
    "y": 515,
    "r": 14,
    "i": 4,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.55,
     "minEnergy": 1,
     "minBandEnergy": 1
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "color-screen",
    "kind": "rail",
    "initial": 0,
    "answer": 0,
    "stops": [
     {
      "x": 508.7212324134497,
      "y": 366.3860451056804
     },
     {
      "x": 576.302692748157,
      "y": 579.848061047152
     }
    ],
    "size": {
     "w": 30,
     "h": 24
    }
   },
   {
    "id": "red-store",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 668.6358424856661,
     "y": 371.61265829693326,
     "r": 13,
     "i": 0,
     "minReflections": 0,
     "precision": {
      "coreRadius": 10.4,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.55,
      "minEnergy": 1,
      "minBandEnergy": 1
     }
    },
    "door": {
     "wall": {
      "id": "red-store-door",
      "x": 543.8026927481578,
      "y": 478,
      "w": 65,
      "h": 14
     },
     "center": {
      "x": 576.3026927481578,
      "y": 485
     }
    }
   },
   {
    "id": "violet-channel",
    "kind": "tunnel",
    "initial": 1,
    "answer": 0,
    "anchor": {
     "x": 576.3026927481578,
     "y": 435
    },
    "a": 1.5707963267948966,
    "length": 76,
    "width": 62,
    "aperture": 28
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "เลื่อนแผงบังเพื่อสลับจากลำเปิดทางเป็นลำทำคะแนน",
   "ปล่อยแดงเปิดประตูค้าง เลื่อนแผงปล่อยม่วง แล้วพับลำม่วงตรงเข้าแกนอุโมงค์",
   "เป้าสีม่วงหลังอุโมงค์รับสีตรงตามสัญลักษณ์"
  ],
  "actions": [
   {
    "kind": "control",
    "id": "color-screen",
    "value": 1
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "control",
    "id": "color-screen",
    "value": 0
   },
   {
    "kind": "control",
    "id": "violet-channel",
    "value": 0
   },
   {
    "kind": "optic",
    "id": "violet-turn",
    "x": 576.3026927481578,
    "y": 309.79806104715203,
    "a": -0.8553967315763715,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-100",
   "chapter": "หอสังเกตการณ์",
   "focus": "เลื่อนแผงบังเพื่อสลับจากลำเปิดทางเป็นลำทำคะแนน"
  },
  "objective": "เป้าสีม่วงหลังอุโมงค์รับสีตรงตามสัญลักษณ์",
  "description": "เป้าสีม่วงหลังอุโมงค์รับสีตรงตามสัญลักษณ์"
 },
 {
  "displayNumber": 103,
  "revision": "campaign-216-1",
  "name": "สี่แยกแรก",
  "nameTh": "สี่แยกแรก",
  "source": {
   "x": 520,
   "y": 135,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 820,
    "y": 350,
    "a": 3.141592653589793,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [],
  "fixed": [],
  "targets": [
   {
    "x": 140,
    "y": 350,
    "r": 18,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 14.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 1,
     "minBandEnergy": 1
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "crossing",
    "kind": "tunnel",
    "initial": 1,
    "answer": 1,
    "anchor": {
     "x": 520,
     "y": 350
    },
    "a": 1.5707963267948966,
    "length": 76,
    "width": 62,
    "aperture": 28
   },
   {
    "id": "east-key",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 520,
     "y": 560,
     "r": 17,
     "i": 2,
     "minReflections": 0,
     "precision": {
      "coreRadius": 13.600000000000001,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.78,
      "minEnergy": 1,
      "minBandEnergy": 1
     }
    },
    "door": {
     "wall": {
      "id": "east-key-door",
      "x": 283,
      "y": 317,
      "w": 14,
      "h": 66
     },
     "center": {
      "x": 290,
      "y": 350
     }
    }
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "ใช้อุโมงค์เดิมสองทิศในสองช่วงของคำตอบ",
   "เปิดอุโมงค์แนวนอนให้แสงถึงเซนเซอร์ รอประตูเปิดค้างแล้วแตะเปลี่ยนเป็นแนวตั้ง",
   "เป้าล่างติดหลังเซนเซอร์ปลดประตู"
  ],
  "actions": [
   {
    "kind": "control",
    "id": "crossing",
    "value": 0
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "control",
    "id": "crossing",
    "value": 1
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-103",
   "chapter": "หอสังเกตการณ์",
   "focus": "ใช้อุโมงค์เดิมสองทิศในสองช่วงของคำตอบ"
  },
  "objective": "เป้าล่างติดหลังเซนเซอร์ปลดประตู",
  "description": "เป้าล่างติดหลังเซนเซอร์ปลดประตู"
 },
 {
  "displayNumber": 104,
  "revision": "campaign-216-1",
  "name": "ยืมแสงต้นเดียว",
  "nameTh": "ยืมแสงต้นเดียว",
  "source": {
   "x": 195,
   "y": 135,
   "a": 1.5707963267948966,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [],
  "solution": [
   {
    "id": "m0",
    "type": "mirror",
    "x": 195,
    "y": 197,
    "a": -0.7853981633974483,
    "placed": true,
    "halfLength": 30
   }
  ],
  "fixed": [
   {
    "id": "return-relay",
    "type": "mirror",
    "x": 520,
    "y": 197,
    "a": -0.7853981633974483,
    "placed": true,
    "halfLength": 30,
    "mounted": true
   }
  ],
  "targets": [
   {
    "x": 520,
    "y": 557,
    "r": 18,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 14.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 1,
     "minBandEnergy": 1
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "shared-axis",
    "kind": "tunnel",
    "initial": 0,
    "answer": 0,
    "anchor": {
     "x": 520,
     "y": 350
    },
    "a": 1.5707963267948966,
    "length": 76,
    "width": 62,
    "aperture": 28
   },
   {
    "id": "north-key",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 750,
     "y": 350,
     "r": 17,
     "i": 2,
     "minReflections": 0,
     "precision": {
      "coreRadius": 13.600000000000001,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.78,
      "minEnergy": 1,
      "minBandEnergy": 1
     }
    },
    "door": {
     "wall": {
      "id": "north-key-door",
      "x": 487,
      "y": 478,
      "w": 66,
      "h": 14
     },
     "center": {
      "x": 520,
      "y": 485
     }
    }
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "ใช้อุโมงค์เดิมสองทิศในสองช่วงของคำตอบ",
   "ดักลำที่จุดแรกให้สะท้อนขึ้นร่องแนวตั้ง หลังประตูเปิดให้ย้ายกระจกไปอีกจุด พับลำเข้าร่องแนวนอน",
   "เป้าขวารับแสงจากต้นเดิมและประตูค้างเปิด"
  ],
  "actions": [
   {
    "kind": "control",
    "id": "shared-axis",
    "value": 1
   },
   {
    "kind": "optic",
    "id": "m0",
    "x": 195,
    "y": 350,
    "a": -0.7853981633974483,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "optic",
    "id": "m0",
    "x": 195,
    "y": 197,
    "a": -0.7853981633974483,
    "placed": true
   },
   {
    "kind": "control",
    "id": "shared-axis",
    "value": 0
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-103",
   "chapter": "หอสังเกตการณ์",
   "focus": "ใช้อุโมงค์เดิมสองทิศในสองช่วงของคำตอบ"
  },
  "objective": "เป้าขวารับแสงจากต้นเดิมและประตูค้างเปิด",
  "description": "เป้าขวารับแสงจากต้นเดิมและประตูค้างเปิด"
 },
 {
  "displayNumber": 105,
  "revision": "campaign-216-1",
  "name": "กุญแจสีบนหอ",
  "nameTh": "กุญแจสีบนหอ",
  "source": {
   "x": 140.64971157455602,
   "y": 325.64971157455597,
   "a": 0.7853981633974483,
   "power": 1
  },
  "extraSources": [],
  "solution": [],
  "fixed": [
   {
    "id": "prism",
    "type": "prism",
    "x": 275,
    "y": 460,
    "a": 0.7853981633974483,
    "placed": true,
    "mounted": true
   },
   {
    "id": "red-relay",
    "type": "mirror",
    "x": 515,
    "y": 484.30339466026686,
    "a": 0.8017342358402866,
    "placed": true,
    "halfLength": 12,
    "mounted": true
   },
   {
    "id": "violet-relay",
    "type": "mirror",
    "x": 425,
    "y": 460.9838095607962,
    "a": 0.7153995952185249,
    "placed": true,
    "halfLength": 12,
    "mounted": true
   },
   {
    "id": "tower-relay",
    "type": "mirror",
    "x": 425,
    "y": 350,
    "a": 0.7853981633974483,
    "placed": true,
    "halfLength": 15,
    "mounted": true
   }
  ],
  "targets": [
   {
    "x": 765,
    "y": 350,
    "r": 13,
    "i": 4,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.55,
     "minEnergy": 1,
     "minBandEnergy": 1
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "color-crossing",
    "kind": "tunnel",
    "initial": 1,
    "answer": 1,
    "anchor": {
     "x": 515,
     "y": 350
    },
    "a": 1.5707963267948966,
    "length": 76,
    "width": 62,
    "aperture": 28
   },
   {
    "id": "red-key",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 515,
     "y": 140,
     "r": 13,
     "i": 0,
     "minReflections": 0,
     "precision": {
      "coreRadius": 10.4,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.55,
      "minEnergy": 1,
      "minBandEnergy": 1
     }
    },
    "door": {
     "wall": {
      "id": "red-key-door",
      "x": 653,
      "y": 317,
      "w": 14,
      "h": 66
     },
     "center": {
      "x": 660,
      "y": 350
     }
    }
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "ใช้อุโมงค์เดิมสองทิศในสองช่วงของคำตอบ",
   "ตามทางแดงย้อนจากเซนเซอร์เพื่อตั้งแกนแรก พอประตูเปิดจึงเปลี่ยนแกนให้ม่วงผ่านขึ้นหอ",
   "เป้าเหนือหอรับม่วงโดยมีประตูเปิดค้าง"
  ],
  "actions": [
   {
    "kind": "control",
    "id": "color-crossing",
    "value": 0
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "control",
    "id": "color-crossing",
    "value": 1
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-103",
   "chapter": "หอสังเกตการณ์",
   "focus": "ใช้อุโมงค์เดิมสองทิศในสองช่วงของคำตอบ"
  },
  "objective": "เป้าเหนือหอรับม่วงโดยมีประตูเปิดค้าง",
  "description": "เป้าเหนือหอรับม่วงโดยมีประตูเปิดค้าง"
 },
 {
  "displayNumber": 106,
  "revision": "campaign-216-1",
  "name": "สวนหลังประตู",
  "nameTh": "สวนหลังประตู",
  "source": {
   "x": 790,
   "y": 359,
   "a": 3.141592653589793,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 790,
    "y": 341,
    "a": 3.141592653589793,
    "bandpass": 530,
    "power": 1
   },
   {
    "x": 530,
    "y": 135,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "concaveLens",
    "x": 350,
    "y": 350,
    "a": 3.141592653589793,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 149.88311862688101,
    "y": 376.62238942896806,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 149.8831186268809,
    "y": 323.3776105710323,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "garden-shaft",
    "kind": "tunnel",
    "initial": 1,
    "answer": 1,
    "anchor": {
     "x": 530,
     "y": 350
    },
    "a": 1.5707963267948966,
    "length": 76,
    "width": 62,
    "aperture": 32
   },
   {
    "id": "garden-key",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 530,
     "y": 560,
     "r": 17,
     "i": 2,
     "minReflections": 0,
     "precision": {
      "coreRadius": 13.600000000000001,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.78,
      "minEnergy": 1,
      "minBandEnergy": 1
     }
    },
    "door": {
     "wall": {
      "id": "garden-key-door",
      "x": 423,
      "y": 310,
      "w": 14,
      "h": 80
     },
     "center": {
      "x": 430,
      "y": 350
     }
    }
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "วางแผนย้อนจากเป้าหลายดวงเพื่อเลือกว่าช่วงใดต้องเก็บสถานะไว้",
   "อ่านตำแหน่งเป้าว่าต้องกางหลังสะพาน ใช้แกนนอนเปิดประตู เปลี่ยนเป็นแกนตั้งแล้ววางเลนส์ในสวน",
   "เป้าสองมุมสวนติดพร้อมกันหลังประตูเปิด"
  ],
  "actions": [
   {
    "kind": "control",
    "id": "garden-shaft",
    "value": 0
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "control",
    "id": "garden-shaft",
    "value": 1
   },
   {
    "kind": "optic",
    "id": "curve",
    "x": 350,
    "y": 350,
    "a": 3.141592653589793,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-106",
   "chapter": "หอสังเกตการณ์",
   "focus": "วางแผนย้อนจากเป้าหลายดวงเพื่อเลือกว่าช่วงใดต้องเก็บสถานะไว้"
  },
  "objective": "เป้าสองมุมสวนติดพร้อมกันหลังประตูเปิด",
  "description": "เป้าสองมุมสวนติดพร้อมกันหลังประตูเปิด"
 },
 {
  "displayNumber": 107,
  "revision": "campaign-216-1",
  "name": "สองชั้นฝั่งน้ำ",
  "nameTh": "สองชั้นฝั่งน้ำ",
  "source": {
   "x": 125,
   "y": 341,
   "a": 0,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 125,
    "y": 359,
    "a": 0,
    "bandpass": 530,
    "power": 1
   },
   {
    "x": 325,
    "y": 135,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "convexMirror",
    "x": 665,
    "y": 350,
    "a": 3.141592653589793,
    "placed": true
   },
   {
    "id": "branch",
    "type": "mirror",
    "x": 506.21614194947136,
    "y": 376.9771169704115,
    "a": 0.8996713519933017,
    "placed": true,
    "halfLength": 18
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 451.5641888244714,
    "y": 316.8451796033303,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 446.21614194947136,
    "y": 546,
    "r": 14,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 11.200000000000001,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "upper-shaft",
    "kind": "tunnel",
    "initial": 0,
    "answer": 1,
    "anchor": {
     "x": 325,
     "y": 350
    },
    "a": 1.5707963267948966,
    "length": 76,
    "width": 62,
    "aperture": 32
   },
   {
    "id": "upper-key",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 325,
     "y": 560,
     "r": 17,
     "i": 2,
     "minReflections": 0,
     "precision": {
      "coreRadius": 13.600000000000001,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.78,
      "minEnergy": 1,
      "minBandEnergy": 1
     }
    },
    "door": {
     "wall": {
      "id": "upper-key-door",
      "x": 453,
      "y": 310,
      "w": 14,
      "h": 80
     },
     "center": {
      "x": 460,
      "y": 350
     }
    }
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "วางแผนย้อนจากเป้าหลายดวงเพื่อเลือกว่าช่วงใดต้องเก็บสถานะไว้",
   "ใช้แนวนอนเปิดประตูลาน เปลี่ยนเป็นแนวตั้ง กระจายลำย้อนจากปลายลานให้ถึงเป้าซ้าย แล้วดักเฉพาะปีกขวาสะท้อนขึ้นระเบียง",
   "ประตูลานเปิดและเป้าสองชั้นติดพร้อมกัน"
  ],
  "actions": [
   {
    "kind": "control",
    "id": "upper-shaft",
    "value": 0
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "control",
    "id": "upper-shaft",
    "value": 1
   },
   {
    "kind": "optic",
    "id": "curve",
    "x": 665,
    "y": 350,
    "a": 3.141592653589793,
    "placed": true
   },
   {
    "kind": "optic",
    "id": "branch",
    "x": 506.21614194947136,
    "y": 376.9771169704115,
    "a": 0.8996713519933017,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-106",
   "chapter": "หอสังเกตการณ์",
   "focus": "วางแผนย้อนจากเป้าหลายดวงเพื่อเลือกว่าช่วงใดต้องเก็บสถานะไว้"
  },
  "objective": "ประตูลานเปิดและเป้าสองชั้นติดพร้อมกัน",
  "description": "ประตูลานเปิดและเป้าสองชั้นติดพร้อมกัน"
 },
 {
  "displayNumber": 108,
  "revision": "campaign-216-1",
  "name": "คืนแสงให้หอดูดาว",
  "nameTh": "คืนแสงให้หอดูดาว",
  "source": {
   "x": 155,
   "y": 341,
   "a": 0,
   "bandpass": 530,
   "power": 1
  },
  "extraSources": [
   {
    "x": 155,
    "y": 359,
    "a": 0,
    "bandpass": 530,
    "power": 1
   },
   {
    "x": 373,
    "y": 135,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   },
   {
    "x": 319,
    "y": 135,
    "a": 1.5707963267948966,
    "bandpass": 530,
    "power": 1
   }
  ],
  "solution": [
   {
    "id": "curve",
    "type": "concaveLens",
    "x": 595,
    "y": 350,
    "a": 0,
    "placed": true
   }
  ],
  "fixed": [],
  "targets": [
   {
    "x": 780.1759311144149,
    "y": 324.7072742002745,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   },
   {
    "x": 780.1759311144149,
    "y": 375.2927257997255,
    "r": 13,
    "i": 2,
    "minReflections": 0,
    "precision": {
     "coreRadius": 10.4,
     "nominalWindow": 14,
     "centroidTolerance": 12,
     "purity": 0.78,
     "minEnergy": 3,
     "minBandEnergy": 3
    }
   }
  ],
  "walls": [],
  "controls": [
   {
    "id": "observatory-axis",
    "kind": "tunnel",
    "initial": 1,
    "answer": 1,
    "anchor": {
     "x": 346,
     "y": 350
    },
    "a": 1.5707963267948966,
    "length": 76,
    "width": 102,
    "aperture": 70
   },
   {
    "id": "inspection-screen",
    "kind": "rail",
    "initial": 0,
    "answer": 0,
    "stops": [
     {
      "x": 373,
      "y": 225
     },
     {
      "x": 319,
      "y": 225
     }
    ],
    "size": {
     "w": 26,
     "h": 25
    }
   },
   {
    "id": "upper-store",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 373,
     "y": 560,
     "r": 11,
     "i": 2,
     "minReflections": 0,
     "precision": {
      "coreRadius": 8.8,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.78,
      "minEnergy": 1,
      "minBandEnergy": 1
     }
    },
    "door": {
     "wall": {
      "id": "upper-store-door",
      "x": 453,
      "y": 310,
      "w": 14,
      "h": 80
     },
     "center": {
      "x": 460,
      "y": 350
     }
    }
   },
   {
    "id": "lower-store",
    "kind": "latch",
    "initial": 0,
    "answer": 1,
    "sensor": {
     "x": 319,
     "y": 560,
     "r": 11,
     "i": 2,
     "minReflections": 0,
     "precision": {
      "coreRadius": 8.8,
      "nominalWindow": 14,
      "centroidTolerance": 12,
      "purity": 0.78,
      "minEnergy": 1,
      "minBandEnergy": 1
     }
    },
    "door": {
     "wall": {
      "id": "lower-store-door",
      "x": 518,
      "y": 310,
      "w": 14,
      "h": 80
     },
     "center": {
      "x": 525,
      "y": 350
     }
    }
   }
  ],
  "requiredTypes": [],
  "limit": 240,
  "hints": [
   "วางแผนย้อนจากเป้าหลายดวงเพื่อเลือกว่าช่วงใดต้องเก็บสถานะไว้",
   "เปิดร่องแนวนอน เลื่อนแผงให้แต่ละเซนเซอร์เห็นแสงคนละรอบ ตรวจไฟเหนือประตูทั้งคู่แล้วหมุนร่องแนวตั้ง วางเลนส์หลังประตูบานสุดท้ายเพื่อกางลำถึงสองเป้า",
   "ประตูทั้งสองเปิดค้างและเป้าเหนือหอทั้งคู่รับแสงพร้อมกัน"
  ],
  "actions": [
   {
    "kind": "control",
    "id": "observatory-axis",
    "value": 0
   },
   {
    "kind": "control",
    "id": "inspection-screen",
    "value": 1
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "control",
    "id": "inspection-screen",
    "value": 0
   },
   {
    "kind": "wait",
    "duration": 0.5
   },
   {
    "kind": "control",
    "id": "observatory-axis",
    "value": 1
   },
   {
    "kind": "optic",
    "id": "curve",
    "x": 595,
    "y": 350,
    "a": 0,
    "placed": true
   },
   {
    "kind": "wait",
    "duration": 0.5
   }
  ],
  "lesson": {
   "id": "lesson-106",
   "chapter": "หอสังเกตการณ์",
   "focus": "วางแผนย้อนจากเป้าหลายดวงเพื่อเลือกว่าช่วงใดต้องเก็บสถานะไว้"
  },
  "objective": "ประตูทั้งสองเปิดค้างและเป้าเหนือหอทั้งคู่รับแสงพร้อมกัน",
  "description": "ประตูทั้งสองเปิดค้างและเป้าเหนือหอทั้งคู่รับแสงพร้อมกัน"
 }
];
root.LightFocusCampaign=levels;if(typeof module!=='undefined')module.exports=levels;
})(globalThis);
