/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-prepositions-of-place",
 "grade": 6,
 "group": "10+",
 "module": "Module 2 · Here we are!",
 "topic": "Prepositions of place",
 "title": "Prepositions of place: next to, behind, opposite, between",
 "memo": {
  "rule": "Чтобы сказать, *где* что-то находится, ставим предлог места перед предметом: The cat is {b:under} the bed. Некоторые предлоги состоят из двух-трёх слов — их говорим целиком.",
  "table": {
   "head": [
    "Предлог",
    "По-русски",
    "Пример"
   ],
   "rows": [
    [
     "{b:in}",
     "в, внутри",
     "The milk is {b:in} the fridge.\nМолоко в холодильнике."
    ],
    [
     "{b:on}",
     "на",
     "The vase is {b:on} the table.\nВаза на столе."
    ],
    [
     "{b:under}",
     "под",
     "The cat is {b:under} the bed.\nКошка под кроватью."
    ],
    [
     "{b:next to}\n{b:beside}",
     "рядом с,\nвплотную",
     "The lamp is {b:next to} the sofa.\nЛампа рядом с диваном."
    ],
    [
     "{b:near}",
     "недалеко от,\nпоблизости",
     "Our school is {b:near} the park.\nНаша школа недалеко от парка."
    ],
    [
     "{b:in front of}",
     "перед",
     "The car is {b:in front of} the house.\nМашина перед домом."
    ],
    [
     "{b:behind}",
     "за, позади",
     "The garden is {b:behind} the house.\nСад за домом."
    ],
    [
     "{b:opposite}",
     "напротив,\nчерез дорогу",
     "The café is {b:opposite} the bank.\nКафе напротив банка."
    ],
    [
     "{b:between}",
     "между (двумя)",
     "The bank is {b:between} the café {o:and} the chemist's.\nБанк между кафе и аптекой."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "next the sofa",
    "good": "next to the sofa",
    "why": "Не теряй *to*: next to."
   },
   {
    "bad": "in front the house",
    "good": "in front of the house",
    "why": "Не теряй *of*: in front of."
   },
   {
    "bad": "opposite of the bank",
    "good": "opposite the bank",
    "why": "После opposite *of* не нужен."
   }
  ],
  "remember": "{b:in front of} — прямо перед, а {b:opposite} — напротив, на другой стороне улицы. {b:between} — всегда между двумя: between the café {o:and} the bank.",
  "note": "*beside* значит то же, что *next to*: The lamp is beside the sofa. *near* — «недалеко», не обязательно вплотную.",
  "examples": [
   {
    "en": "There's a big tree in front of our house.",
    "ru": "Перед нашим домом большое дерево."
   },
   {
    "en": "The chemist's is opposite the cinema.",
    "ru": "Аптека напротив кинотеатра."
   },
   {
    "en": "My desk is between the bed and the wardrobe.",
    "ru": "Мой письменный стол между кроватью и шкафом."
   },
   {
    "en": "Is there a post office near here?",
    "ru": "Здесь поблизости есть почта?"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что значит предлог?",
   "say": "Соедини предлог с переводом.",
   "hint": "in — в, on — на, under — под, next to / beside — рядом, near — недалеко, in front of — перед, behind — за, opposite — напротив, between … and … — между.",
   "items": [
    {
     "pairs": [
      {
       "l": "in front of",
       "r": "перед",
       "why": "*in front of* — перед, прямо перед чем-то."
      },
      {
       "l": "behind",
       "r": "за, позади",
       "why": "*behind* — за, позади."
      },
      {
       "l": "opposite",
       "r": "напротив",
       "why": "*opposite* — напротив, на другой стороне."
      },
      {
       "l": "between",
       "r": "между",
       "why": "*between* — между двумя предметами."
      },
      {
       "l": "near",
       "r": "недалеко от",
       "why": "*near* — недалеко, поблизости."
      },
      {
       "l": "under",
       "r": "под",
       "why": "*under* — под."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "next to",
        "r": "рядом с",
        "why": "*next to* (= beside) — рядом, вплотную."
       },
       {
        "l": "on",
        "r": "на",
        "why": "*on* — на поверхности."
       },
       {
        "l": "in",
        "r": "внутри",
        "why": "*in* — в, внутри."
       },
       {
        "l": "near",
        "r": "поблизости",
        "why": "*near* — недалеко, поблизости."
       },
       {
        "l": "in front of",
        "r": "перед",
        "why": "*in front of* — перед."
       },
       {
        "l": "opposite",
        "r": "напротив",
        "why": "*opposite* — напротив, через дорогу."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери предлог",
   "hint": "Два места через and — *between*. Через дорогу — *opposite*. «За» — *behind*.",
   "items": [
    {
     "q": "The bank is ___ the café and the chemist's.",
     "opts": [
      {
       "t": "between",
       "ok": true,
       "why": "Два места, соединённые *and*, — банк *между* ними: between."
      },
      {
       "t": "next to",
       "why": "*next to* — рядом с одним предметом. Здесь два места (… and …) — нужно *between*."
      },
      {
       "t": "opposite",
       "why": "*opposite* — напротив одного места. Когда два места через and — *between*."
      }
     ],
     "retry": {
      "q": "The library is ___ the school and the park.",
      "opts": [
       {
        "t": "between",
        "ok": true,
        "why": "Два места, соединённые *and*, — библиотека *между* ними: between."
       },
       {
        "t": "next to",
        "why": "*next to* — рядом с одним предметом. Здесь два места (… and …) — нужно *between*."
       },
       {
        "t": "opposite",
        "why": "*opposite* — напротив одного места. Когда два места через and — *between*."
       }
      ]
     }
    },
    {
     "q": "The post office is ___ the bank. (напротив банка, через дорогу)",
     "opts": [
      {
       "t": "opposite",
       "ok": true,
       "why": "Напротив, на другой стороне улицы — *opposite*."
      },
      {
       "t": "in front of",
       "why": "*in front of* — прямо перед чем-то, на той же стороне. Через дорогу — *opposite*."
      },
      {
       "t": "behind",
       "why": "*behind* — за, позади. Напротив — *opposite*."
      }
     ],
     "retry": {
      "q": "The bus stop is ___ the cinema. (напротив кинотеатра, через дорогу)",
      "opts": [
       {
        "t": "opposite",
        "ok": true,
        "why": "Напротив, на другой стороне улицы — *opposite*."
       },
       {
        "t": "in front of",
        "why": "*in front of* — прямо перед чем-то, на той же стороне. Через дорогу — *opposite*."
       },
       {
        "t": "behind",
        "why": "*behind* — за, позади. Напротив — *opposite*."
       }
      ]
     }
    },
    {
     "q": "My bike is ___ the house. (за домом)",
     "opts": [
      {
       "t": "behind",
       "ok": true,
       "why": "«За, позади» — *behind*."
      },
      {
       "t": "in front of",
       "why": "*in front of* — «перед». «За» — *behind*."
      },
      {
       "t": "under",
       "why": "*under* — «под». «За» — *behind*."
      }
     ],
     "retry": {
      "q": "The car park is ___ the supermarket. (за супермаркетом)",
      "opts": [
       {
        "t": "behind",
        "ok": true,
        "why": "«За, позади» — *behind*."
       },
       {
        "t": "in front of",
        "why": "*in front of* — «перед». «За» — *behind*."
       },
       {
        "t": "under",
        "why": "*under* — «под». «За» — *behind*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где это?",
   "hint": "in — в, on — на, under — под, next to / beside — рядом, near — недалеко, in front of — перед, behind — за, opposite — напротив, between … and … — между.",
   "items": [
    {
     "names": [
      "Sophie",
      "Jack"
     ],
     "scene": "Софи только что переехала и спрашивает соседа Джека, где что находится.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Jack! Is there a chemist's ___ here?",
       "opts": [
        {
         "t": "near",
         "ok": true,
         "why": "*near here* — «поблизости, недалеко отсюда»."
        },
        {
         "t": "between",
         "why": "*between* нужны два места: between A and B. «Поблизости» — *near*."
        },
        {
         "t": "under",
         "why": "*under* — «под». «Поблизости» — *near*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, there is. It's in Park Street, ___ the bank and the baker's.",
       "opts": [
        {
         "t": "between",
         "ok": true,
         "why": "Два места через *and* — *between*."
        },
        {
         "t": "next to",
         "why": "*next to* — рядом с одним местом. Здесь два (… and …) — *between*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! And where's the post office?"
      },
      {
       "who": 1,
       "t": "It's ___ the chemist's, on the other side of the street.",
       "opts": [
        {
         "t": "opposite",
         "ok": true,
         "why": "На другой стороне улицы — *opposite*, напротив."
        },
        {
         "t": "behind",
         "why": "*behind* — за, позади. На другой стороне улицы — *opposite*."
        },
        {
         "t": "in",
         "why": "*in* — внутри. Почта не внутри аптеки, а напротив — *opposite*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Thanks! Is there a park too?"
      },
      {
       "who": 1,
       "t": "Yes, ___ our school. Just walk round the school and you can see it.",
       "opts": [
        {
         "t": "behind",
         "ok": true,
         "why": "Надо обойти школу — значит парк *за* ней: behind."
        },
        {
         "t": "in front of",
         "why": "Если бы парк был перед школой, его не надо было бы обходить. Здесь — *behind*."
        },
        {
         "t": "under",
         "why": "*under* — «под». Парк за школой — *behind*."
        }
       ]
      }
     ],
     "why": "near here — поблизости, between … and … — между, opposite — напротив, behind — за.",
     "retry": {
      "names": [
       "Ann",
       "Tim"
      ],
      "scene": "Аня собирается в школу и не может найти свои вещи. Брат Тим подсказывает.",
      "lines": [
       {
        "who": 0,
        "t": "Tim, where's my phone?"
       },
       {
        "who": 1,
        "t": "It's ___ your bed. Look down!",
        "opts": [
         {
          "t": "under",
          "ok": true,
          "why": "«Посмотри вниз» — телефон *под* кроватью: under."
         },
         {
          "t": "on",
          "why": "*on* — «на». Но Тим говорит «посмотри вниз» — значит *under*."
         },
         {
          "t": "opposite",
          "why": "*opposite* — «напротив». «Посмотри вниз» — значит *under*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Got it! And my school bag?"
       },
       {
        "who": 1,
        "t": "It's ___ the desk and the wardrobe.",
        "opts": [
         {
          "t": "between",
          "ok": true,
          "why": "Два предмета через *and* — *between*."
         },
         {
          "t": "next to",
          "why": "*next to* — рядом с одним предметом. Здесь два (… and …) — *between*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And my jacket?"
       },
       {
        "who": 1,
        "t": "It's ___ the wardrobe. Open the door!",
        "opts": [
         {
          "t": "in",
          "ok": true,
          "why": "«Открой дверцу» — куртка *в* шкафу: in."
         },
         {
          "t": "on",
          "why": "*on* — «на». Чтобы найти куртку, надо открыть дверцу — она *in* the wardrobe."
         },
         {
          "t": "behind",
          "why": "*behind* — «за». Чтобы найти куртку, надо открыть дверцу — она *in* the wardrobe."
         }
        ]
       }
      ],
      "why": "under — под, between … and … — между, in — внутри."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши предлог",
   "say": "Впиши предлог по подсказке в скобках.",
   "hint": "in — в, on — на, under — под, next to / beside — рядом, near — недалеко, in front of — перед, behind — за, opposite — напротив, between … and … — между.",
   "items": [
    {
     "q": "The cat is hiding ___ the sofa. (за диваном)",
     "answers": [
      "behind"
     ],
     "why": "«За, позади» — *behind*.",
     "wrong": [
      {
       "a": [
        "in front of"
       ],
       "why": "*in front of* — «перед». «За» — *behind*."
      },
      {
       "a": [
        "under"
       ],
       "why": "*under* — «под». «За» — *behind*."
      }
     ],
     "other": "«За» — behind.",
     "retry": {
      "q": "My trainers are ___ the door. (за дверью)",
      "answers": [
       "behind"
      ],
      "why": "«За, позади» — *behind*.",
      "wrong": [
       {
        "a": [
         "in front of"
        ],
        "why": "*in front of* — «перед». «За» — *behind*."
       },
       {
        "a": [
         "under"
        ],
        "why": "*under* — «под». «За» — *behind*."
       }
      ],
      "other": "«За» — behind."
     }
    },
    {
     "q": "There's a bus stop ___ our school. (перед школой)",
     "answers": [
      "in front of"
     ],
     "why": "«Перед» — *in front of*.",
     "wrong": [
      {
       "a": [
        "in front"
       ],
       "why": "Не теряй *of*: in front of."
      },
      {
       "a": [
        "opposite"
       ],
       "why": "*opposite* — напротив, через дорогу. «Перед» — *in front of*."
      },
      {
       "a": [
        "behind"
       ],
       "why": "*behind* — «за». «Перед» — *in front of*."
      }
     ],
     "other": "«Перед» — три слова: in front of.",
     "retry": {
      "q": "Dad's car is ___ the garage. (перед гаражом)",
      "answers": [
       "in front of"
      ],
      "why": "«Перед» — *in front of*.",
      "wrong": [
       {
        "a": [
         "in front"
        ],
        "why": "Не теряй *of*: in front of."
       },
       {
        "a": [
         "opposite"
        ],
        "why": "*opposite* — напротив, через дорогу. «Перед» — *in front of*."
       },
       {
        "a": [
         "behind"
        ],
        "why": "*behind* — «за». «Перед» — *in front of*."
       }
      ],
      "other": "«Перед» — три слова: in front of."
     }
    },
    {
     "q": "The lamp is ___ the bed. (рядом с кроватью, вплотную)",
     "answers": [
      "next to",
      "beside"
     ],
     "why": "«Рядом, вплотную» — *next to* или *beside*.",
     "wrong": [
      {
       "a": [
        "next"
       ],
       "why": "Не теряй *to*: next to."
      },
      {
       "a": [
        "beside to"
       ],
       "why": "*beside* — без to: beside the bed. Или next to."
      }
     ],
     "other": "«Рядом, вплотную» — next to или beside.",
     "retry": {
      "q": "There's a small table ___ the armchair. (рядом с креслом, вплотную)",
      "answers": [
       "next to",
       "beside"
      ],
      "why": "«Рядом, вплотную» — *next to* или *beside*.",
      "wrong": [
       {
        "a": [
         "next"
        ],
        "why": "Не теряй *to*: next to."
       },
       {
        "a": [
         "beside to"
        ],
        "why": "*beside* — без to: beside the armchair. Или next to."
       }
      ],
      "other": "«Рядом, вплотную» — next to или beside."
     }
    },
    {
     "q": "We live ___ the river. It's a five-minute walk. (недалеко от реки)",
     "answers": [
      "near"
     ],
     "why": "«Недалеко» — *near*: пять минут пешком.",
     "wrong": [
      {
       "a": [
        "next to",
        "beside"
       ],
       "why": "*next to / beside* — вплотную. А до реки ещё пять минут идти — это *near*."
      },
      {
       "a": [
        "near to"
       ],
       "why": "Говорим просто *near* the river, без to."
      }
     ],
     "other": "«Недалеко от» — near.",
     "retry": {
      "q": "My granny lives ___ the park, so we often go for walks there. (недалеко от парка)",
      "answers": [
       "near"
      ],
      "why": "«Недалеко» — *near*.",
      "wrong": [
       {
        "a": [
         "next to",
         "beside"
        ],
        "why": "*next to / beside* — вплотную. «Недалеко» — *near*."
       },
       {
        "a": [
         "near to"
        ],
        "why": "Говорим просто *near* the park, без to."
       }
      ],
      "other": "«Недалеко от» — near."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "in front of или opposite?",
   "say": "Как сказать по-английски — in front of или opposite?",
   "hint": "in front of — прямо перед чем-то (на той же стороне). opposite — напротив, лицом к лицу, обычно через дорогу.",
   "items": [
    {
     "cols": [
      "in front of",
      "opposite"
     ],
     "why": "in front of — прямо перед чем-то (на той же стороне). opposite — напротив, лицом к лицу, обычно через дорогу.",
     "cards": [
      {
       "t": "Машина стоит прямо перед домом.",
       "c": 0,
       "why": "Прямо перед — *in front of* the house."
      },
      {
       "t": "Кафе через дорогу от банка.",
       "c": 1,
       "why": "Через дорогу — *opposite* the bank."
      },
      {
       "t": "Учитель стоит перед классом.",
       "c": 0,
       "why": "Прямо перед учениками — *in front of* the class."
      },
      {
       "t": "Наш дом напротив парка, через улицу.",
       "c": 1,
       "why": "Через улицу — *opposite* the park."
      },
      {
       "t": "Я сижу перед телевизором.",
       "c": 0,
       "why": "Прямо перед — *in front of* the TV."
      },
      {
       "t": "Почта на другой стороне улицы от школы.",
       "c": 1,
       "why": "На другой стороне улицы — *opposite* the school."
      }
     ],
     "retry": {
      "cols": [
       "in front of",
       "opposite"
      ],
      "why": "in front of — прямо перед чем-то (на той же стороне). opposite — напротив, лицом к лицу, обычно через дорогу.",
      "cards": [
       {
        "t": "Перед школой стоит автобус.",
        "c": 0,
        "why": "Прямо перед — *in front of* the school."
       },
       {
        "t": "Аптека через дорогу от кинотеатра.",
        "c": 1,
        "why": "Через дорогу — *opposite* the cinema."
       },
       {
        "t": "Собака сидит перед дверью.",
        "c": 0,
        "why": "Прямо перед — *in front of* the door."
       },
       {
        "t": "Магазин напротив нашего дома, через улицу.",
        "c": 1,
        "why": "Через улицу — *opposite* our house."
       },
       {
        "t": "Перед домом растёт дерево.",
        "c": 0,
        "why": "Прямо перед — *in front of* the house."
       },
       {
        "t": "Библиотека на другой стороне улицы от парка.",
        "c": 1,
        "why": "На другой стороне улицы — *opposite* the park."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди предлоги места",
   "hint": "Предлог места стоит перед предметом и отвечает на вопрос «где?»: under the window, on the desk.",
   "items": [
    {
     "task": "Нажми на все предлоги места. У next to отметь оба слова.",
     "text": "This is my room. My desk is under the window, and my computer is on the desk. There's a lamp next to the computer. My cat sleeps between the bed and the wardrobe.",
     "ok": [
      7,
      14,
      20,
      21,
      27
     ],
     "notes": {
      "7": "*under* the window — под окном.",
      "14": "*on* the desk — на столе.",
      "20": "*next to* — «рядом с»: два слова, отмечаем оба.",
      "21": "*to* — вторая часть next to.",
      "27": "*between* the bed and the wardrobe — между кроватью и шкафом."
     },
     "why": "Предлоги места: under, on, next to, between. Они стоят перед предметом и отвечают на вопрос «где?».",
     "retry": {
      "task": "Нажми на все предлоги места. У in front of отметь все три слова.",
      "text": "I love our street. There's a café opposite our house and a small park behind it. The bus stop is in front of the café. My school is near the park.",
      "ok": [
       7,
       14,
       20,
       21,
       22,
       28
      ],
      "notes": {
       "7": "*opposite* our house — напротив нашего дома.",
       "14": "*behind* it — за ним.",
       "20": "*in front of* — «перед»: три слова, отмечаем все.",
       "21": "*front* — часть in front of.",
       "22": "*of* — часть in front of.",
       "28": "*near* the park — недалеко от парка."
      },
      "why": "Предлоги места: opposite, behind, in front of, near. Они стоят перед предметом и отвечают на вопрос «где?»."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Где это?",
   "hint": "in — в, on — на, under — под, next to / beside — рядом, near — недалеко, in front of — перед, behind — за, opposite — напротив, between … and … — между.",
   "items": [
    {
     "src": "Where's the cat? (под столом — the table)",
     "answers": [
      "The cat is under the table.",
      "It's under the table.",
      "It is under the table.",
      "The cat's under the table."
     ],
     "why": "«Под» — *under*: The cat is under the table.",
     "wrong": [
      {
       "a": [
        "The cat is on the table.",
        "It's on the table.",
        "It is on the table."
       ],
       "why": "*on* — «на». «Под» — *under*."
      },
      {
       "a": [
        "The cat is in the table.",
        "It's in the table."
       ],
       "why": "*in* — «внутри». «Под» — *under*."
      }
     ],
     "other": "Начни так: The cat is … или It's …",
     "retry": {
      "src": "Where's the ball? (за диваном — the sofa)",
      "answers": [
       "The ball is behind the sofa.",
       "It's behind the sofa.",
       "It is behind the sofa.",
       "The ball's behind the sofa."
      ],
      "why": "«За» — *behind*: The ball is behind the sofa.",
      "wrong": [
       {
        "a": [
         "The ball is in front of the sofa.",
         "It's in front of the sofa.",
         "It is in front of the sofa."
        ],
        "why": "*in front of* — «перед». «За» — *behind*."
       },
       {
        "a": [
         "The ball is under the sofa.",
         "It's under the sofa."
        ],
        "why": "*under* — «под». «За» — *behind*."
       }
      ],
      "other": "Начни так: The ball is … или It's …",
      "task": "Ответь полным предложением по подсказке в скобках."
     },
     "task": "Ответь полным предложением по подсказке в скобках."
    },
    {
     "src": "Where's the post office? (между банком и кафе — the bank, the café)",
     "answers": [
      "The post office is between the bank and the café.",
      "It's between the bank and the café.",
      "It is between the bank and the café.",
      "The post office is between the café and the bank.",
      "It's between the café and the bank.",
      "It is between the café and the bank."
     ],
     "why": "«Между» двумя местами — *between … and …*.",
     "wrong": [
      {
       "a": [
        "The post office is between the bank or the café.",
        "It's between the bank or the café."
       ],
       "why": "После between два места соединяем словом *and*, а не or."
      },
      {
       "a": [
        "The post office is next to the bank and the café.",
        "It's next to the bank and the café."
       ],
       "why": "*next to* — рядом. «Между» — *between*."
      }
     ],
     "other": "Начни так: The post office is between … and …",
     "retry": {
      "src": "Where's the bank? (между почтой и аптекой — the post office, the chemist's)",
      "answers": [
       "The bank is between the post office and the chemist's.",
       "It's between the post office and the chemist's.",
       "It is between the post office and the chemist's.",
       "The bank is between the chemist's and the post office.",
       "It's between the chemist's and the post office.",
       "It is between the chemist's and the post office."
      ],
      "why": "«Между» двумя местами — *between … and …*.",
      "wrong": [
       {
        "a": [
         "The bank is between the post office or the chemist's.",
         "It's between the post office or the chemist's."
        ],
        "why": "После between два места соединяем словом *and*, а не or."
       },
       {
        "a": [
         "The bank is next to the post office and the chemist's.",
         "It's next to the post office and the chemist's."
        ],
        "why": "*next to* — рядом. «Между» — *between*."
       }
      ],
      "other": "Начни так: The bank is between … and …",
      "task": "Ответь полным предложением по подсказке в скобках."
     },
     "task": "Ответь полным предложением по подсказке в скобках."
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "«Перед» — in front of, «за» — behind, «напротив» — opposite (без of).",
   "items": [
    {
     "ru": "Аптека напротив кинотеатра.",
     "words": [
      "The",
      "chemist's",
      "is",
      "opposite",
      "the",
      "cinema"
     ],
     "extra": [
      "of"
     ],
     "answer": "The chemist's is opposite the cinema.",
     "why": "«Напротив» — *opposite*, без of.",
     "extraWhy": {
      "of": "После *opposite* of не нужен: opposite the cinema."
     },
     "other": "Начни с The chemist's is…",
     "retry": {
      "ru": "Супермаркет напротив школы.",
      "words": [
       "The",
       "supermarket",
       "is",
       "opposite",
       "the",
       "school"
      ],
      "extra": [
       "of"
      ],
      "answer": "The supermarket is opposite the school.",
      "why": "«Напротив» — *opposite*, без of.",
      "extraWhy": {
       "of": "После *opposite* of не нужен: opposite the school."
      },
      "other": "Начни с The supermarket is…"
     }
    },
    {
     "ru": "Перед нашим домом большое дерево.",
     "words": [
      "There",
      "is",
      "a",
      "big",
      "tree",
      "in",
      "front",
      "of",
      "our",
      "house"
     ],
     "extra": [
      "opposite"
     ],
     "answer": "There is a big tree in front of our house.",
     "why": "«Перед» — *in front of*.",
     "extraWhy": {
      "opposite": "*opposite* — напротив, через дорогу. «Перед» — *in front of*."
     },
     "other": "Начни с There is a big tree…",
     "retry": {
      "ru": "За школой есть спортивная площадка.",
      "words": [
       "There",
       "is",
       "a",
       "sports",
       "ground",
       "behind",
       "the",
       "school"
      ],
      "extra": [
       "opposite"
      ],
      "answer": "There is a sports ground behind the school.",
      "why": "«За, позади» — *behind*.",
      "extraWhy": {
       "opposite": "*opposite* — напротив. «За» — *behind*."
      },
      "other": "Начни с There is a sports ground…"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "between … *and* …, next *to*, in front *of*.",
   "items": [
    {
     "s": "The bank is between the café or the chemist's.",
     "bad": 6,
     "fix": [
      "and"
     ],
     "why": "*between* … *and* …: between the café and the chemist's.",
     "wrong": [
      {
       "a": [
        "with"
       ],
       "why": "После between два места соединяем словом *and*."
      }
     ],
     "retry": {
      "s": "My desk is between the bed or the wardrobe.",
      "bad": 6,
      "fix": [
       "and"
      ],
      "why": "*between* … *and* …: between the bed and the wardrobe.",
      "wrong": [
       {
        "a": [
         "with"
        ],
        "why": "После between два предмета соединяем словом *and*."
       }
      ]
     }
    },
    {
     "s": "The bus stop is in front to the school.",
     "bad": 6,
     "fix": [
      "of"
     ],
     "why": "«Перед» — *in front of*.",
     "wrong": [
      {
       "a": [
        "at"
       ],
       "why": "Здесь нужно *of*: in front of."
      }
     ],
     "retry": {
      "s": "There's a tall tree next of my window.",
      "bad": 5,
      "fix": [
       "to"
      ],
      "why": "«Рядом с» — *next to*.",
      "wrong": [
       {
        "a": [
         "at"
        ],
        "why": "Здесь нужно *to*: next to."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Читаем карту",
   "hint": "between … and … — между (и рядом с обоими), opposite — через дорогу, in front of — перед, near — недалеко.",
   "items": [
    {
     "q": "Прочитай про улицу Джека и реши, верно ли.\n*Jack's house is between the baker's and the bank. The park is opposite Jack's house. There's a big tree in front of the bank.*",
     "rows": [
      {
       "s": "The baker's is next to Jack's house.",
       "ok": true,
       "why": "Дом Джека *между* пекарней и банком — значит, пекарня рядом с ним.",
       "brief": "between → пекарня рядом с домом."
      },
      {
       "s": "The park is on the other side of the street.",
       "ok": true,
       "why": "*opposite* — напротив, на другой стороне улицы.",
       "brief": "opposite — через дорогу."
      },
      {
       "s": "Jack's house is next to the park.",
       "ok": false,
       "why": "Парк *напротив* дома (opposite), через дорогу, а не вплотную рядом.",
       "brief": "Парк напротив, а не рядом."
      },
      {
       "s": "The tree is behind the bank.",
       "ok": false,
       "why": "Дерево *перед* банком (in front of), а не за ним (behind).",
       "brief": "in front of — перед, а не за."
      },
      {
       "s": "The bank is next to Jack's house.",
       "ok": true,
       "why": "Дом Джека *между* пекарней и банком — значит, банк рядом с ним.",
       "brief": "between → банк рядом с домом."
      }
     ],
     "why": "between … and … — между (и рядом с обоими), opposite — через дорогу, in front of — перед.",
     "retry": {
      "q": "Прочитай про школу Анны и реши, верно ли.\n*Ann's school is between the library and the sports centre. The café is opposite the school. There's a bus stop near the café.*",
      "rows": [
       {
        "s": "The library is next to the school.",
        "ok": true,
        "why": "Школа *между* библиотекой и спортцентром — значит, библиотека рядом с ней.",
        "brief": "between → библиотека рядом."
       },
       {
        "s": "The café is between the library and the sports centre.",
        "ok": false,
        "why": "Между ними *школа*, а кафе — напротив школы (opposite).",
        "brief": "Между ними — школа."
       },
       {
        "s": "The café is on the other side of the street from the school.",
        "ok": true,
        "why": "*opposite* — напротив, через дорогу.",
        "brief": "opposite — через дорогу."
       },
       {
        "s": "The bus stop is far from the café.",
        "ok": false,
        "why": "*near* — «недалеко»: остановка близко к кафе.",
        "brief": "near — недалеко."
       },
       {
        "s": "The sports centre is next to the school.",
        "ok": true,
        "why": "Школа *между* библиотекой и спортцентром — значит, спортцентр рядом с ней.",
        "brief": "between → спортцентр рядом."
       }
      ],
      "why": "between … and … — между (и рядом с обоими), opposite — через дорогу, near — недалеко."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "next *to*, in front *of*, а opposite, beside, behind — без лишних слов.",
   "items": [
    {
     "q": "Четыре выражения правильные. Какое — с ошибкой?",
     "cards": [
      {
       "t": "next to the window",
       "why": "Верно: *next to* — с to."
      },
      {
       "t": "in front of the school",
       "why": "Верно: *in front of* — с of."
      },
      {
       "t": "opposite the bank",
       "why": "Верно: после *opposite* ничего не нужно."
      },
      {
       "t": "beside to the lamp",
       "ok": true,
       "why": "*beside* — без to: beside the lamp. Или next to the lamp."
      },
      {
       "t": "between the café and the park",
       "why": "Верно: *between … and …*."
      }
     ],
     "why": "next to — с to, in front of — с of, а beside и opposite — без лишних слов.",
     "retry": {
      "q": "Четыре выражения правильные. Какое — с ошибкой?",
      "cards": [
       {
        "t": "beside the sofa",
        "why": "Верно: *beside* — без to."
       },
       {
        "t": "opposite of the park",
        "ok": true,
        "why": "После *opposite* of не нужен: opposite the park."
       },
       {
        "t": "next to the door",
        "why": "Верно: *next to* — с to."
       },
       {
        "t": "in front of the TV",
        "why": "Верно: *in front of* — с of."
       },
       {
        "t": "behind the house",
        "why": "Верно: *behind* — без лишних слов."
       }
      ],
      "why": "next to — с to, in front of — с of, а opposite, beside и behind — без лишних слов."
     }
    }
   ]
  }
 ]
};
