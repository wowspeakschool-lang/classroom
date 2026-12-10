/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-prepositions-in-on-under",
 "grade": 2,
 "group": "7-9",
 "module": "Module 1 · My Home!",
 "topic": "Prepositions of place",
 "title": "in, on, under",
 "video": "7+/Homes, rooms+prepositions of place.mp4",
 "memo": {
  "rule": "*Где* предмет? Маленькое слово ставим *перед* местом: {b:on} the table — на столе.",
  "table": {
   "head": [
    "Слово",
    "По-русски",
    "Пример"
   ],
   "rows": [
    [
     "{b:in}",
     "*в*, внутри",
     "{b:in} the box\nв коробке"
    ],
    [
     "{b:on}",
     "*на*",
     "{b:on} the chair\nна стуле"
    ],
    [
     "{b:under}",
     "*под*",
     "{b:under} the bed\nпод кроватью"
    ]
   ]
  },
  "tables": [
   {
    "title": "Комната и сад — всегда {b:in}",
    "head": [
     "По-русски",
     "По-английски"
    ],
    "rows": [
     [
      "{p:на} кухне",
      "{b:in} the kitchen"
     ],
     [
      "в спальне",
      "{b:in} the bedroom"
     ],
     [
      "в ванной",
      "{b:in} the bathroom"
     ],
     [
      "в саду",
      "{b:in} the garden"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Mum is on the kitchen.",
    "good": "Mum is in the kitchen.",
    "why": "Кухня — комната, мы внутри: *in*."
   },
   {
    "bad": "The picture is in the wall.",
    "good": "The picture is on the wall.",
    "why": "Внутрь стены не залезешь — *on*."
   }
  ],
  "remember": "{b:in} — в, {b:on} — на, {b:under} — под. А комната — всегда {b:in}, даже «{p:на} кухне».",
  "note": "Комната — как большая коробка: мы в ней *внутри*.",
  "examples": [
   {
    "en": "Chuckles is in the bath.",
    "ru": "Чаклз в ванне."
   },
   {
    "en": "The teddy bear is on the bed.",
    "ru": "Мишка на кровати."
   },
   {
    "en": "The ball is under the table.",
    "ru": "Мяч под столом."
   },
   {
    "en": "Mum is in the kitchen.",
    "ru": "Мама на кухне."
   },
   {
    "en": "Where's Chuckles? — He's in the garden.",
    "ru": "Где Чаклз? — Он в саду."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Соедини пары",
   "say": "Найди перевод.",
   "hint": "*in* — в, *on* — на, *under* — под. Комната — всегда *in*.",
   "items": [
    {
     "pairs": [
      {
       "l": "in the box",
       "r": "в коробке",
       "why": "*in* — в, внутри: in the box."
      },
      {
       "l": "on the box",
       "r": "на коробке",
       "why": "*on* — на: on the box."
      },
      {
       "l": "under the box",
       "r": "под коробкой",
       "why": "*under* — под: under the box."
      },
      {
       "l": "in the kitchen",
       "r": "на кухне",
       "why": "По-русски «на кухне», а по-английски *in* the kitchen: в комнате мы внутри."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "on the table",
        "r": "на столе",
        "why": "*on* — на: on the table."
       },
       {
        "l": "under the table",
        "r": "под столом",
        "why": "*under* — под: under the table."
       },
       {
        "l": "in the bedroom",
        "r": "в спальне",
        "why": "*in* — в: in the bedroom."
       },
       {
        "l": "on the wall",
        "r": "на стене",
        "why": "*on* — на: on the wall."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где Чаклз?",
   "say": "Прочитай, где кто, и выбери слово.",
   "hint": "*in* — в (и в комнате), *on* — на, *under* — под.",
   "items": [
    {
     "names": [
      "Lulu",
      "Mum"
     ],
     "scene": "Лулу ищет обезьянку Чаклза. Мама его видит: он на кухне, под столом. А на столе — торт!",
     "lines": [
      {
       "who": 0,
       "t": "Mum, where's Chuckles?"
      },
      {
       "who": 1,
       "t": "He's ___ the kitchen.",
       "opts": [
        {
         "t": "in",
         "ok": true,
         "why": "Чаклз в комнате — *in* the kitchen (по-русски «на кухне»)."
        },
        {
         "t": "on",
         "why": "*on* — «на» (на столе, на полу). Комната — как коробка, мы внутри: *in* the kitchen."
        },
        {
         "t": "under",
         "why": "*under the kitchen* — «под кухней», так не бывает. В комнате — *in*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Is he on the table?"
      },
      {
       "who": 1,
       "t": "No, he isn't. He's ___ the table. Look!",
       "opts": [
        {
         "t": "under",
         "ok": true,
         "why": "Чаклз *под* столом — under the table."
        },
        {
         "t": "on",
         "why": "Мама говорит No — Чаклз не *на* столе. Он *под* столом: under the table."
        },
        {
         "t": "in",
         "why": "*in* — «в, внутри». Внутрь стола не залезешь. Чаклз *под* столом: under."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh, Chuckles! The cake is ___ the table!",
       "opts": [
        {
         "t": "on",
         "ok": true,
         "why": "Торт *на* столе — on the table."
        },
        {
         "t": "under",
         "why": "*under* — «под». Под столом сидит Чаклз, а торт *на* столе: on the table."
        }
       ]
      }
     ],
     "why": "*in* — в (in the kitchen), *on* — на (on the table), *under* — под (under the table).",
     "retry": {
      "names": [
       "Larry",
       "Dad"
      ],
      "scene": "Ларри ищет свой мяч. Папа знает: мяч в спальне, под кроватью. А на кровати лежит мишка.",
      "lines": [
       {
        "who": 0,
        "t": "Dad, where's my ball?"
       },
       {
        "who": 1,
        "t": "It's ___ the bedroom.",
        "opts": [
         {
          "t": "in",
          "ok": true,
          "why": "Мяч в комнате — *in* the bedroom."
         },
         {
          "t": "on",
          "why": "*on* — «на». В комнате мы внутри: *in* the bedroom."
         },
         {
          "t": "under",
          "why": "*under the bedroom* — «под спальней», так не бывает. В комнате — *in*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Is it on the bed?"
       },
       {
        "who": 1,
        "t": "No, it isn't. It's ___ the bed.",
        "opts": [
         {
          "t": "under",
          "ok": true,
          "why": "Мяч *под* кроватью — under the bed."
         },
         {
          "t": "on",
          "why": "Папа говорит No — мяч не *на* кровати. Он *под* кроватью: under the bed."
         },
         {
          "t": "in",
          "why": "*in the bed* — «в кровати, под одеялом». А мяч *под* кроватью: under."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh yes! And my teddy bear is ___ the bed!",
        "opts": [
         {
          "t": "on",
          "ok": true,
          "why": "Мишка лежит *на* кровати — on the bed."
         },
         {
          "t": "under",
          "why": "*under* — «под». Под кроватью мяч, а мишка *на* кровати: on the bed."
         }
        ]
       }
      ],
      "why": "*in* — в (in the bedroom), *on* — на (on the bed), *under* — под (under the bed)."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди слово",
   "hint": "*in* — в, *on* — на, *under* — под.",
   "items": [
    {
     "task": "Нажми на все слова, которые значат «на».",
     "text": "Chuckles is in the garden. The cat is on the chair. The ball is under the table. Lulu is on the floor.",
     "ok": [
      8,
      19
     ],
     "notes": {
      "2": "*in* — «в»: в саду.",
      "8": "*on* — «на»: кошка на стуле.",
      "14": "*under* — «под»: мяч под столом.",
      "19": "*on* — «на»: Лулу на полу."
     },
     "why": "«На» — это *on*: on the chair, on the floor. *in* — «в», *under* — «под».",
     "retry": {
      "task": "Нажми на все слова, которые значат «под».",
      "text": "My teddy bear is under the bed. The books are on the shelf. Larry's car is under the chair. Nanny Shine is in the kitchen.",
      "ok": [
       4,
       16
      ],
      "notes": {
       "4": "*under* — «под»: мишка под кроватью.",
       "10": "*on* — «на»: книги на полке.",
       "16": "*under* — «под»: машинка под стулом.",
       "22": "*in* — «в»: Нэнни Шайн на кухне (в комнате — in)."
      },
      "why": "«Под» — это *under*: under the bed, under the chair. *on* — «на», *in* — «в»."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три слова подходят, одно — нет.",
   "hint": "В комнате, в коробке — *in*. На столе, на полу — *on*.",
   "items": [
    {
     "q": "Какое слово НЕ подходит после *in the* …?",
     "cards": [
      {
       "t": "kitchen",
       "why": "*in the kitchen* — в комнате мы внутри. Подходит."
      },
      {
       "t": "bedroom",
       "why": "*in the bedroom* — в спальне. Подходит."
      },
      {
       "t": "garden",
       "why": "*in the garden* — в саду. Подходит."
      },
      {
       "t": "wall",
       "ok": true,
       "why": "Внутрь стены не залезешь! Картинка *на* стене — *on* the wall."
      }
     ],
     "why": "*in* — в: in the kitchen, in the bedroom, in the garden. А на стене — *on* the wall.",
     "retry": {
      "q": "Какое слово НЕ подходит после *on the* …?",
      "cards": [
       {
        "t": "table",
        "why": "*on the table* — на столе. Подходит."
       },
       {
        "t": "floor",
        "why": "*on the floor* — на полу. Подходит."
       },
       {
        "t": "chair",
        "why": "*on the chair* — на стуле. Подходит."
       },
       {
        "t": "bathroom",
        "ok": true,
        "why": "bathroom — ванная комната. В комнате мы внутри — *in* the bathroom."
       }
      ],
      "why": "*on* — на: on the table, on the floor, on the chair. А в комнате — *in* the bathroom."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верный перевод?",
   "hint": "*in* — в (и в комнате), *on* — на, *under* — под.",
   "items": [
    {
     "q": "Правильно ли переведено предложение?",
     "rows": [
      {
       "s": "Мяч под кроватью. — The ball is under the bed.",
       "ok": true,
       "why": "«Под» — *under*: under the bed.",
       "brief": "«Под» — under."
      },
      {
       "s": "Кошка на столе. — The cat is under the table.",
       "ok": false,
       "why": "«На» — *on*: The cat is on the table. *under* — «под».",
       "brief": "«На» — on."
      },
      {
       "s": "Папа в саду. — Dad is in the garden.",
       "ok": true,
       "why": "«В» — *in*: in the garden.",
       "brief": "«В» — in."
      },
      {
       "s": "Мама на кухне. — Mum is on the kitchen.",
       "ok": false,
       "why": "Хоть по-русски «на кухне», в комнате мы внутри — *in*: Mum is in the kitchen.",
       "brief": "Комната — *in*."
      },
      {
       "s": "Мишка в коробке. — The teddy bear is in the box.",
       "ok": true,
       "why": "«В» — *in*: in the box.",
       "brief": "«В» — in."
      }
     ],
     "why": "*in* — в (и в комнате: in the kitchen), *on* — на, *under* — под.",
     "retry": {
      "q": "Правильно ли переведено предложение?",
      "rows": [
       {
        "s": "Кукла на кровати. — The doll is on the bed.",
        "ok": true,
        "why": "«На» — *on*: on the bed.",
        "brief": "«На» — on."
       },
       {
        "s": "Ларри в ванной. — Larry is on the bathroom.",
        "ok": false,
        "why": "Ванная — это комната, а в комнате мы внутри — *in*: Larry is in the bathroom.",
        "brief": "Комната — *in*."
       },
       {
        "s": "Машинка под стулом. — The car is on the chair.",
        "ok": false,
        "why": "«Под» — *under*: The car is under the chair. *on* — «на».",
        "brief": "«Под» — under."
       },
       {
        "s": "Лулу в спальне. — Lulu is in the bedroom.",
        "ok": true,
        "why": "«В» — *in*: in the bedroom.",
        "brief": "«В» — in."
       },
       {
        "s": "Мяч в коробке. — The ball is under the box.",
        "ok": false,
        "why": "«В» — *in*: The ball is in the box. *under* — «под».",
        "brief": "«В» — in."
       }
      ],
      "why": "*in* — в (и в комнате: in the bathroom), *on* — на, *under* — под."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Сначала кто или что, потом *is*, потом *in* / *on* / *under* и место.",
   "items": [
    {
     "ru": "Чаклз под кроватью.",
     "words": [
      "Chuckles",
      "is",
      "under",
      "the",
      "bed"
     ],
     "extra": [
      "on"
     ],
     "answer": "Chuckles is under the bed.",
     "why": "«Под» — *under*: Chuckles is under the bed.",
     "extraWhy": {
      "on": "*on* — «на». А Чаклз *под* кроватью — under."
     },
     "wrong": [
      {
       "a": "is Chuckles under the bed",
       "why": "Когда *is* стоит первым, получается вопрос «Чаклз под кроватью?». А нам надо рассказать: Chuckles *is* under the bed."
      }
     ],
     "retry": {
      "ru": "Бабушка в саду.",
      "words": [
       "Grandma",
       "is",
       "in",
       "the",
       "garden"
      ],
      "extra": [
       "on"
      ],
      "answer": "Grandma is in the garden.",
      "why": "«В» — *in*: Grandma is in the garden.",
      "extraWhy": {
       "on": "*on* — «на». А бабушка *в* саду — in the garden."
      },
      "wrong": [
       {
        "a": "is Grandma in the garden",
        "why": "Когда *is* стоит первым, получается вопрос «Бабушка в саду?». А нам надо рассказать: Grandma *is* in the garden."
       }
      ]
     }
    },
    {
     "ru": "Мишка на стуле.",
     "words": [
      "the",
      "teddy bear",
      "is",
      "on",
      "the",
      "chair"
     ],
     "extra": [
      "in"
     ],
     "answer": "The teddy bear is on the chair.",
     "why": "«На» — *on*: The teddy bear is on the chair.",
     "extraWhy": {
      "in": "*in* — «в, внутри». А мишка *на* стуле — on."
     },
     "wrong": [
      {
       "a": "the chair is on the teddy bear",
       "why": "Так получилось «Стул на мишке»! Сначала тот, *кто* сидит: The teddy bear is on the chair."
      }
     ],
     "retry": {
      "ru": "Мяч под столом.",
      "words": [
       "the",
       "ball",
       "is",
       "under",
       "the",
       "table"
      ],
      "extra": [
       "on"
      ],
      "answer": "The ball is under the table.",
      "why": "«Под» — *under*: The ball is under the table.",
      "extraWhy": {
       "on": "*on* — «на». А мяч *под* столом — under."
      },
      "wrong": [
       {
        "a": "the table is under the ball",
        "why": "Так получилось «Стол под мячом»! Сначала то, *что* лежит: The ball is under the table."
       }
      ]
     }
    }
   ]
  }
 ]
};
