/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-some-any",
 "grade": 6,
 "group": "10+",
 "module": "Module 2 · Here we are!",
 "topic": "a/an/some/any",
 "title": "some / any: some milk, any eggs?",
 "video": "10+/10+/Food Quantifiers, countables-uncountables/video1675810654.mp4",
 "memo": {
  "rule": "*some* и *any* ставим перед тем, что нельзя посчитать (milk, bread), и перед множественным числом (eggs, books). Какое из двух взять — зависит от того, *утверждение*, *отрицание* или *вопрос*.",
  "table": {
   "head": [
    "",
    "Нельзя посчитать",
    "Много предметов"
   ],
   "rows": [
    [
     "{g:+}\n{b:some}",
     "I've got {b:some} milk.\nУ меня есть молоко.",
     "There are {b:some} eggs.\nЕсть несколько яиц."
    ],
    [
     "{r:−}\n{o:any}",
     "I haven't got {o:any} milk.\nУ меня нет молока.",
     "There aren't {o:any} eggs.\nЯиц нет."
    ],
    [
     "{p:?}\n{o:any}",
     "Have you got {o:any} milk?\nУ тебя есть молоко?",
     "Are there {o:any} eggs?\nЯйца есть?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Один предмет — a/an, а не some",
    "head": [
     "Один",
     "Много или нельзя посчитать"
    ],
    "rows": [
     [
      "{p:an} apple\nяблоко",
      "{b:some} apples\nнесколько яблок"
     ],
     [
      "{p:a} sandwich\nбутерброд",
      "{b:some} bread\nхлеб"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I haven't got some bread.",
    "good": "I haven't got any bread.",
    "why": "В отрицании — *any*."
   },
   {
    "bad": "There is any juice in the fridge.",
    "good": "There is some juice in the fridge.",
    "why": "В утверждении — *some*."
   },
   {
    "bad": "I've got some apple.",
    "good": "I've got an apple. / I've got some apples.",
    "why": "С одним предметом — *a/an*."
   }
  ],
  "remember": "{g:+} утверждение — {b:some}. {r:−} отрицание и {p:?} вопрос — {o:any}.",
  "note": "В просьбах и когда угощаем (Would you like…?) бывает и *some* — это отдельный урок.",
  "examples": [
   {
    "en": "There's some cheese in the fridge, but there aren't any eggs.",
    "ru": "В холодильнике есть сыр, но яиц нет."
   },
   {
    "en": "Are there any shops in your street?",
    "ru": "На твоей улице есть магазины?"
   },
   {
    "en": "We haven't got any bread.",
    "ru": "У нас нет хлеба."
   },
   {
    "en": "I've got some new books.",
    "ru": "У меня есть несколько новых книг."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "some или any?",
   "say": "Разложи предложения по столбикам: какое слово нужно на месте пропуска?",
   "hint": "{g:+} утверждение — *some*. {r:−} отрицание (isn't, aren't, haven't) и {p:?} вопрос — *any*. С одним предметом — a/an.",
   "items": [
    {
     "cols": [
      "some",
      "any"
     ],
     "why": "some — в утверждениях, any — в отрицаниях (isn't, aren't, haven't) и в вопросах.",
     "cards": [
      {
       "t": "There's ___ milk in the fridge.",
       "c": 0,
       "why": "Утверждение — *some*."
      },
      {
       "t": "We haven't got ___ bread.",
       "c": 1,
       "why": "Отрицание (haven't) — *any*."
      },
      {
       "t": "Are there ___ shops near here?",
       "c": 1,
       "why": "Вопрос — *any*."
      },
      {
       "t": "I've got ___ new pens.",
       "c": 0,
       "why": "Утверждение — *some*."
      },
      {
       "t": "There aren't ___ trees in our street.",
       "c": 1,
       "why": "Отрицание (aren't) — *any*."
      },
      {
       "t": "There are ___ apples in the bowl.",
       "c": 0,
       "why": "Утверждение — *some*."
      },
      {
       "t": "Is there ___ juice in the jug?",
       "c": 1,
       "why": "Вопрос — *any*."
      }
     ],
     "retry": {
      "cols": [
       "some",
       "any"
      ],
      "why": "some — в утверждениях, any — в отрицаниях (isn't, aren't, haven't) и в вопросах.",
      "cards": [
       {
        "t": "There are ___ books on the shelf.",
        "c": 0,
        "why": "Утверждение — *some*."
       },
       {
        "t": "I haven't got ___ money.",
        "c": 1,
        "why": "Отрицание (haven't) — *any*."
       },
       {
        "t": "Have you got ___ pets?",
        "c": 1,
        "why": "Вопрос — *any*."
       },
       {
        "t": "There's ___ cheese on the plate.",
        "c": 0,
        "why": "Утверждение — *some*."
       },
       {
        "t": "There isn't ___ sugar in my tea.",
        "c": 1,
        "why": "Отрицание (isn't) — *any*."
       },
       {
        "t": "We've got ___ tomatoes.",
        "c": 0,
        "why": "Утверждение — *some*."
       },
       {
        "t": "Is there ___ water in the bottle?",
        "c": 1,
        "why": "Вопрос — *any*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери слово",
   "hint": "{g:+} утверждение — *some*. {r:−} отрицание (isn't, aren't, haven't) и {p:?} вопрос — *any*. С одним предметом — a/an.",
   "items": [
    {
     "q": "There are ___ pictures on the wall.",
     "opts": [
      {
       "t": "some",
       "ok": true,
       "why": "Утверждение, много предметов — *some*."
      },
      {
       "t": "any",
       "why": "*any* — в отрицаниях и вопросах. Здесь утверждение — *some*."
      },
      {
       "t": "a",
       "why": "*a* — с одним предметом (a picture). pictures — много: *some*."
      }
     ],
     "retry": {
      "q": "I've got ___ sweets in my bag.",
      "opts": [
       {
        "t": "some",
        "ok": true,
        "why": "Утверждение, много предметов — *some*."
       },
       {
        "t": "any",
        "why": "*any* — в отрицаниях и вопросах. Здесь утверждение — *some*."
       },
       {
        "t": "a",
        "why": "*a* — с одним предметом (a sweet). sweets — много: *some*."
       }
      ]
     }
    },
    {
     "q": "Sorry, there isn't ___ cheese.",
     "opts": [
      {
       "t": "any",
       "ok": true,
       "why": "Отрицание (isn't) — *any*."
      },
      {
       "t": "some",
       "why": "*some* — в утверждениях. Здесь отрицание (isn't) — *any*."
      },
      {
       "t": "a",
       "why": "cheese — нельзя посчитать, a с ним не ставим. В отрицании — *any*."
      }
     ],
     "retry": {
      "q": "We haven't got ___ tomatoes.",
      "opts": [
       {
        "t": "any",
        "ok": true,
        "why": "Отрицание (haven't) — *any*."
       },
       {
        "t": "some",
        "why": "*some* — в утверждениях. Здесь отрицание (haven't) — *any*."
       },
       {
        "t": "a",
        "why": "*a* — с одним предметом. tomatoes — много, а в отрицании — *any*."
       }
      ]
     }
    },
    {
     "q": "Is there ___ sugar in the cupboard?",
     "opts": [
      {
       "t": "any",
       "ok": true,
       "why": "Вопрос — *any*."
      },
      {
       "t": "a",
       "why": "sugar — нельзя посчитать, a с ним не ставим. В вопросе — *any*."
      }
     ],
     "retry": {
      "q": "Are there ___ eggs in the fridge?",
      "opts": [
       {
        "t": "any",
        "ok": true,
        "why": "Вопрос — *any*."
       },
       {
        "t": "an",
        "why": "*an* — с одним предметом: an egg. eggs — много, а в вопросе — *any*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что есть дома?",
   "hint": "{g:+} утверждение — *some*. {r:−} отрицание (isn't, aren't, haven't) и {p:?} вопрос — *any*. С одним предметом — a/an.",
   "items": [
    {
     "names": [
      "Mum",
      "Tom"
     ],
     "scene": "Том с мамой хотят испечь блины и проверяют, что есть дома.",
     "lines": [
      {
       "who": 0,
       "t": "Let's make pancakes! Have we got ___ eggs?",
       "opts": [
        {
         "t": "any",
         "ok": true,
         "why": "Вопрос — *any*."
        },
        {
         "t": "an",
         "why": "*an* — с одним предметом (an egg). eggs — много, а в вопросе — *any*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, there are ___ eggs in the fridge.",
       "opts": [
        {
         "t": "some",
         "ok": true,
         "why": "Утверждение — *some*."
        },
        {
         "t": "any",
         "why": "*any* — в отрицаниях и вопросах. Здесь утверждение — *some*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good. And is there ___ milk?",
       "opts": [
        {
         "t": "any",
         "ok": true,
         "why": "Вопрос — *any*."
        },
        {
         "t": "a",
         "why": "milk — нельзя посчитать, a с ним не ставим. В вопросе — *any*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, there isn't ___ milk. Sorry!",
       "opts": [
        {
         "t": "any",
         "ok": true,
         "why": "Отрицание (isn't) — *any*."
        },
        {
         "t": "some",
         "why": "*some* — в утверждениях. Здесь отрицание — *any*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Then I need to go to the shop. What about sugar?"
      },
      {
       "who": 1,
       "t": "There's ___ sugar in the cupboard.",
       "opts": [
        {
         "t": "some",
         "ok": true,
         "why": "Утверждение — *some*."
        },
        {
         "t": "any",
         "why": "*any* — в отрицаниях и вопросах. Здесь утверждение — *some*."
        },
        {
         "t": "a",
         "why": "sugar — нельзя посчитать, a с ним не ставим."
        }
       ]
      }
     ],
     "why": "В вопросах и отрицаниях — any, в утверждениях — some.",
     "retry": {
      "names": [
       "Nick",
       "Anna"
      ],
      "scene": "Анна переехала в новый район. Ник расспрашивает её.",
      "lines": [
       {
        "who": 0,
        "t": "Anna, are there ___ shops in your new street?",
        "opts": [
         {
          "t": "any",
          "ok": true,
          "why": "Вопрос — *any*."
         },
         {
          "t": "a",
          "why": "*a* — с одним предметом (a shop). shops — много, а в вопросе — *any*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, there are ___ nice shops and a café.",
        "opts": [
         {
          "t": "some",
          "ok": true,
          "why": "Утверждение — *some*."
         },
         {
          "t": "any",
          "why": "*any* — в отрицаниях и вопросах. Здесь утверждение — *some*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Is there a park?"
       },
       {
        "who": 1,
        "t": "No, there isn't. And there aren't ___ trees in the street.",
        "opts": [
         {
          "t": "any",
          "ok": true,
          "why": "Отрицание (aren't) — *any*."
         },
         {
          "t": "some",
          "why": "*some* — в утверждениях. Здесь отрицание — *any*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh. Have you got ___ new friends there?",
        "opts": [
         {
          "t": "any",
          "ok": true,
          "why": "Вопрос — *any*."
         },
         {
          "t": "a",
          "why": "*a* — с одним предметом. friends — много, а в вопросе — *any*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I've got ___ friends at my new school!",
        "opts": [
         {
          "t": "some",
          "ok": true,
          "why": "Утверждение — *some*."
         },
         {
          "t": "any",
          "why": "*any* — в отрицаниях и вопросах. Здесь утверждение — *some*."
         }
        ]
       }
      ],
      "why": "В вопросах и отрицаниях — any, в утверждениях — some."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши some или any",
   "hint": "{g:+} утверждение — *some*. {r:−} отрицание (isn't, aren't, haven't) и {p:?} вопрос — *any*. С одним предметом — a/an.",
   "items": [
    {
     "q": "There's ___ orange juice in the bottle.",
     "answers": [
      "some"
     ],
     "why": "В утверждении (+) — *some*.",
     "wrong": [
      {
       "a": [
        "any"
       ],
       "why": "*any* — в отрицаниях и вопросах. Здесь утверждение — *some*."
      },
      {
       "a": [
        "a",
        "an"
       ],
       "why": "juice — нельзя посчитать, a/an с ним не ставим. В утверждении — *some*."
      }
     ],
     "retry": {
      "q": "I've got ___ money in my pocket.",
      "answers": [
       "some"
      ],
      "why": "В утверждении (+) — *some*.",
      "wrong": [
       {
        "a": [
         "any"
        ],
        "why": "*any* — в отрицаниях и вопросах. Здесь утверждение — *some*."
       },
       {
        "a": [
         "a"
        ],
        "why": "money — нельзя посчитать, a с ним не ставим. В утверждении — *some*."
       }
      ]
     }
    },
    {
     "q": "There aren't ___ chairs in the kitchen.",
     "answers": [
      "any"
     ],
     "why": "Отрицание (aren't) — *any*.",
     "wrong": [
      {
       "a": [
        "some"
       ],
       "why": "*some* — в утверждениях. Здесь отрицание (aren't) — *any*."
      }
     ],
     "retry": {
      "q": "Hooray! I haven't got ___ homework today!",
      "answers": [
       "any"
      ],
      "why": "Отрицание (haven't) — *any*.",
      "wrong": [
       {
        "a": [
         "some"
        ],
        "why": "*some* — в утверждениях. Здесь отрицание (haven't) — *any*."
       },
       {
        "a": [
         "a"
        ],
        "why": "homework — нельзя посчитать, a с ним не ставим."
       }
      ]
     }
    },
    {
     "q": "Are there ___ biscuits in the box?",
     "answers": [
      "any"
     ],
     "why": "Вопрос «есть ли?» — *any*.",
     "wrong": [
      {
       "a": [
        "some"
       ],
       "why": "В обычном вопросе «есть ли?» — *any*."
      },
      {
       "a": [
        "a"
       ],
       "why": "*a* — с одним предметом. biscuits — много: *any*."
      }
     ],
     "retry": {
      "q": "Is there ___ bread for breakfast?",
      "answers": [
       "any"
      ],
      "why": "Вопрос «есть ли?» — *any*.",
      "wrong": [
       {
        "a": [
         "some"
        ],
        "why": "В обычном вопросе «есть ли?» — *any*."
       },
       {
        "a": [
         "a"
        ],
        "why": "bread — нельзя посчитать, a с ним не ставим."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "{g:+} утверждение — *some*. {r:−} отрицание (isn't, aren't, haven't) и {p:?} вопрос — *any*. С одним предметом — a/an.",
   "items": [
    {
     "task": "Нажми на все some и any, которые стоят *неправильно*.",
     "text": "Our kitchen is small. There is any milk in the fridge and some apples on the table. But there aren't some eggs! Have we got any bread? No, we haven't got some bread.",
     "ok": [
      6,
      20,
      31
     ],
     "notes": {
      "6": "Ошибка: утверждение — *some* milk.",
      "12": "*some apples* — верно: утверждение.",
      "20": "Ошибка: отрицание (aren't) — *any* eggs.",
      "25": "*any bread* — верно: вопрос.",
      "31": "Ошибка: отрицание (haven't) — *any* bread."
     },
     "why": "В утверждении — some, в отрицании и вопросе — any.",
     "retry": {
      "task": "Нажми на все some и any, которые стоят *неправильно*.",
      "text": "My street is great. There are some nice shops and any cafés. There aren't some big parks, but there are some trees. Are there any trees in your street?",
      "ok": [
       10,
       14
      ],
      "notes": {
       "6": "*some nice shops* — верно: утверждение.",
       "10": "Ошибка: утверждение — *some* cafés.",
       "14": "Ошибка: отрицание (aren't) — *any* big parks.",
       "20": "*some trees* — верно: утверждение.",
       "24": "*any trees* — верно: вопрос."
      },
      "why": "В утверждении — some, в отрицании и вопросе — any."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сделай отрицание или вопрос",
   "hint": "В отрицании и вопросе *some* меняется на *any*.",
   "items": [
    {
     "src": "There is some milk in the jug. (−)",
     "answers": [
      "There isn't any milk in the jug.",
      "There is not any milk in the jug."
     ],
     "why": "В отрицании *some* меняется на *any*: There isn't any milk.",
     "wrong": [
      {
       "a": [
        "There isn't some milk in the jug.",
        "There is not some milk in the jug."
       ],
       "why": "В отрицании *some* меняется на *any*."
      }
     ],
     "other": "Начни так: There isn't …",
     "retry": {
      "src": "I've got some pencils. (−)",
      "answers": [
       "I haven't got any pencils.",
       "I have not got any pencils."
      ],
      "why": "В отрицании *some* меняется на *any*: I haven't got any pencils.",
      "wrong": [
       {
        "a": [
         "I haven't got some pencils.",
         "I have not got some pencils."
        ],
        "why": "В отрицании *some* меняется на *any*."
       }
      ],
      "other": "Начни так: I haven't got …",
      "task": "Сделай отрицание (−) или вопрос (?), как просят в скобках."
     },
     "task": "Сделай отрицание (−) или вопрос (?), как просят в скобках."
    },
    {
     "src": "There are some cafés in this street. (?)",
     "answers": [
      "Are there any cafés in this street?"
     ],
     "why": "В вопросе *some* меняется на *any*, а are встаёт вперёд.",
     "wrong": [
      {
       "a": [
        "Are there some cafés in this street?"
       ],
       "why": "В вопросе «есть ли?» *some* меняется на *any*."
      },
      {
       "a": [
        "There are any cafés in this street?"
       ],
       "why": "В вопросе *are* встаёт перед there: Are there any…?"
      }
     ],
     "other": "Начни так: Are there …",
     "retry": {
      "src": "Kate has got some cousins. (?)",
      "answers": [
       "Has Kate got any cousins?",
       "Does Kate have any cousins?"
      ],
      "why": "В вопросе *some* меняется на *any*, а has встаёт вперёд.",
      "wrong": [
       {
        "a": [
         "Has Kate got some cousins?"
        ],
        "why": "В вопросе «есть ли?» *some* меняется на *any*."
       },
       {
        "a": [
         "Kate has got any cousins?"
        ],
        "why": "В вопросе *has* встаёт перед Kate: Has Kate got any…?"
       }
      ],
      "other": "Начни так: Has Kate got …",
      "task": "Сделай отрицание (−) или вопрос (?), как просят в скобках."
     },
     "task": "Сделай отрицание (−) или вопрос (?), как просят в скобках."
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос и ответ",
   "say": "Подбери ответ к каждому вопросу.",
   "hint": "Смотри, кого спрашивают (you → I, Tom → he) и с чего начинается вопрос (Is there → there is / isn't). В ответе «да» — some, «нет» — any.",
   "items": [
    {
     "pairs": [
      {
       "l": "Is there any milk?",
       "r": "Yes, there is some in the fridge.",
       "why": "*Is there…?* — отвечаем *there is*; в утверждении — *some*."
      },
      {
       "l": "Are there any eggs?",
       "r": "No, there aren't any.",
       "why": "*Are there…?* — отвечаем *there aren't*; в отрицании — *any*."
      },
      {
       "l": "Have you got any money?",
       "r": "Yes, I've got some.",
       "why": "Спросили «у тебя» — отвечаем *I've got*; в утверждении — *some*."
      },
      {
       "l": "Has Tom got any pets?",
       "r": "No, he hasn't got any.",
       "why": "*Has Tom…?* — отвечаем *he hasn't*; в отрицании — *any*."
      },
      {
       "l": "Have your parents got any juice?",
       "r": "No, they haven't got any.",
       "why": "Спросили о родителях — отвечаем *they*; в отрицании — *any*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Is there any cheese?",
        "r": "No, there isn't any.",
        "why": "*Is there…?* — отвечаем *there isn't*; в отрицании — *any*."
       },
       {
        "l": "Are there any apples?",
        "r": "Yes, there are some.",
        "why": "*Are there…?* — отвечаем *there are*; в утверждении — *some*."
       },
       {
        "l": "Have you got any homework?",
        "r": "No, I haven't got any.",
        "why": "Спросили «у тебя» — отвечаем *I haven't*; в отрицании — *any*."
       },
       {
        "l": "Has Kate got any stickers?",
        "r": "Yes, she's got some.",
        "why": "*Has Kate…?* — отвечаем *she's got*; в утверждении — *some*."
       },
       {
        "l": "Have the twins got any bikes?",
        "r": "Yes, they've got some.",
        "why": "Спросили о близнецах — отвечаем *they*; в утверждении — *some*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "{g:+} утверждение — *some*. {r:−} отрицание (isn't, aren't, haven't) и {p:?} вопрос — *any*. С одним предметом — a/an.",
   "items": [
    {
     "ru": "В холодильнике нет яиц.",
     "words": [
      "There",
      "aren't",
      "any",
      "eggs",
      "in",
      "the",
      "fridge"
     ],
     "extra": [
      "some"
     ],
     "answer": "There aren't any eggs in the fridge.",
     "why": "Отрицание — *any*.",
     "extraWhy": {
      "some": "*some* — в утверждениях. В отрицании (aren't) — *any*."
     },
     "other": "Начни с There aren't…",
     "retry": {
      "ru": "У меня нет денег.",
      "words": [
       "I",
       "haven't",
       "got",
       "any",
       "money"
      ],
      "extra": [
       "some"
      ],
      "answer": "I haven't got any money.",
      "why": "Отрицание — *any*.",
      "extraWhy": {
       "some": "*some* — в утверждениях. В отрицании (haven't) — *any*."
      },
      "other": "Начни с I haven't got…"
     }
    },
    {
     "ru": "На твоей улице есть магазины?",
     "words": [
      "Are",
      "there",
      "any",
      "shops",
      "in",
      "your",
      "street"
     ],
     "extra": [
      "some"
     ],
     "answer": "Are there any shops in your street?",
     "why": "Вопрос — *any*.",
     "extraWhy": {
      "some": "В обычном вопросе «есть ли?» — *any*, а не some."
     },
     "other": "Начни с Are there…",
     "retry": {
      "ru": "У вас есть хлеб?",
      "words": [
       "Have",
       "you",
       "got",
       "any",
       "bread"
      ],
      "extra": [
       "a"
      ],
      "answer": "Have you got any bread?",
      "why": "Вопрос — *any*; bread — без a.",
      "extraWhy": {
       "a": "bread — нельзя посчитать, a с ним не ставим."
      },
      "other": "Начни с Have you got…"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "{g:+} утверждение — *some*. {r:−} отрицание (isn't, aren't, haven't) и {p:?} вопрос — *any*. С одним предметом — a/an.",
   "items": [
    {
     "s": "We haven't got some milk.",
     "bad": 3,
     "fix": [
      "any"
     ],
     "why": "В отрицании (−) — *any*.",
     "wrong": [
      {
       "a": [
        "a"
       ],
       "why": "milk — нельзя посчитать, a с ним не ставим. В отрицании — *any*."
      }
     ],
     "retry": {
      "s": "There aren't some books on the shelf.",
      "bad": 2,
      "fix": [
       "any"
      ],
      "why": "В отрицании (−) — *any*.",
      "wrong": [
       {
        "a": [
         "a"
        ],
        "why": "books — много, a не ставим. В отрицании — *any*."
       }
      ]
     }
    },
    {
     "s": "There are any flowers in the garden.",
     "bad": 2,
     "fix": [
      "some"
     ],
     "why": "В утверждении (+) — *some*.",
     "wrong": [
      {
       "a": [
        "a"
       ],
       "why": "flowers — много, a не ставим. В утверждении — *some*."
      }
     ],
     "retry": {
      "s": "Mum bought any bananas at the market.",
      "bad": 2,
      "fix": [
       "some"
      ],
      "why": "В утверждении (+) — *some*.",
      "wrong": [
       {
        "a": [
         "a"
        ],
        "why": "bananas — много, a не ставим. В утверждении — *some*."
       }
      ]
     }
    },
    {
     "s": "I've got a sweets in my bag.",
     "bad": 2,
     "fix": [
      "some"
     ],
     "why": "sweets — много: *some* sweets. *a* — только с одним (a sweet).",
     "wrong": [
      {
       "a": [
        "any"
       ],
       "why": "*any* — в отрицаниях и вопросах. Здесь утверждение — *some*."
      }
     ],
     "retry": {
      "s": "There are a pens on my desk.",
      "bad": 2,
      "fix": [
       "some"
      ],
      "why": "pens — много: *some* pens. *a* — только с одним (a pen).",
      "wrong": [
       {
        "a": [
         "any"
        ],
        "why": "*any* — в отрицаниях и вопросах. Здесь утверждение — *some*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "{g:+} утверждение — *some*. {r:−} отрицание (isn't, aren't, haven't) и {p:?} вопрос — *any*. С одним предметом — a/an.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "There is some water in the glass.",
       "ok": true,
       "why": "Здесь всё верно: утверждение — *some*.",
       "brief": "Утверждение — *some*."
      },
      {
       "s": "I haven't got some friends here.",
       "ok": false,
       "why": "Отрицание — *any*: I haven't got *any* friends here.",
       "brief": "Отрицание — *any*."
      },
      {
       "s": "Are there any good films on TV tonight?",
       "ok": true,
       "why": "Здесь всё верно: вопрос — *any*.",
       "brief": "Вопрос — *any*."
      },
      {
       "s": "There aren't any chairs in the room.",
       "ok": true,
       "why": "Здесь всё верно: отрицание — *any*.",
       "brief": "Отрицание — *any*."
      },
      {
       "s": "We've got any oranges.",
       "ok": false,
       "why": "Утверждение — *some*: We've got *some* oranges.",
       "brief": "Утверждение — *some*."
      }
     ],
     "why": "+ — some; − и ? — any.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "There are some cakes on the plate.",
        "ok": true,
        "why": "Здесь всё верно: утверждение — *some*.",
        "brief": "Утверждение — *some*."
       },
       {
        "s": "Is there any tea in the pot?",
        "ok": true,
        "why": "Здесь всё верно: вопрос — *any*.",
        "brief": "Вопрос — *any*."
       },
       {
        "s": "My dad hasn't got some time today.",
        "ok": false,
        "why": "Отрицание — *any*: My dad hasn't got *any* time today.",
        "brief": "Отрицание — *any*."
       },
       {
        "s": "There are any children in the park.",
        "ok": false,
        "why": "Утверждение — *some*: There are *some* children in the park.",
        "brief": "Утверждение — *some*."
       },
       {
        "s": "I haven't got any sisters.",
        "ok": true,
        "why": "Здесь всё верно: отрицание — *any*.",
        "brief": "Отрицание — *any*."
       }
      ],
      "why": "+ — some; − и ? — any."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "{g:+} утверждение — *some*. {r:−} отрицание (isn't, aren't, haven't) и {p:?} вопрос — *any*. С одним предметом — a/an.",
   "items": [
    {
     "q": "В четыре предложения нужно *any*. Какое лишнее?",
     "cards": [
      {
       "t": "We haven't got ___ cheese.",
       "why": "Отрицание — *any*."
      },
      {
       "t": "Are there ___ eggs?",
       "why": "Вопрос — *any*."
      },
      {
       "t": "There are ___ apples on the table.",
       "ok": true,
       "why": "Это утверждение — нужно *some*, а не any."
      },
      {
       "t": "Is there ___ milk?",
       "why": "Вопрос — *any*."
      },
      {
       "t": "There isn't ___ juice.",
       "why": "Отрицание — *any*."
      }
     ],
     "why": "Отрицания и вопросы — any, а утверждение There are … apples — some.",
     "retry": {
      "q": "В четыре предложения нужно *some*. Какое лишнее?",
      "cards": [
       {
        "t": "I've got ___ sweets.",
        "why": "Утверждение — *some*."
       },
       {
        "t": "There's ___ bread on the plate.",
        "why": "Утверждение — *some*."
       },
       {
        "t": "Have you got ___ pets?",
        "ok": true,
        "why": "Это вопрос — нужно *any*, а не some."
       },
       {
        "t": "Mum bought ___ tomatoes.",
        "why": "Утверждение — *some*."
       },
       {
        "t": "There are ___ boys in the yard.",
        "why": "Утверждение — *some*."
       }
      ],
      "why": "Утверждения — some, а вопрос Have you got … pets? — any."
     }
    }
   ]
  }
 ]
};
