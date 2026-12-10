/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-adjectives-order",
 "grade": 8,
 "group": "10+",
 "module": "Module 2 · Food & Shopping",
 "topic": "Adjectives (order)",
 "title": "Order of adjectives: a lovely small old round red striped Italian cotton bag",
 "memo": {
  "rule": "Несколько прилагательных подряд? Сначала {p:мнение} (какой, по-моему), потом {b:факты} — в строгом порядке.",
  "table": {
   "title": "Порядок",
   "head": [
    "",
    "Что",
    "Примеры"
   ],
   "rows": [
    [
     "1",
     "{p:мнение}\nпо-моему",
     "{p:nice}, {p:lovely}, {p:strange}, {p:practical}"
    ],
    [
     "2",
     "{b:размер}",
     "huge, big, small, tiny"
    ],
    [
     "3",
     "{b:возраст}",
     "old, new, modern, ancient"
    ],
    [
     "4",
     "{b:форма}",
     "round, square, oval"
    ],
    [
     "5",
     "{b:цвет}",
     "red, grey, dark pink"
    ],
    [
     "6",
     "{o:узор}",
     "{o:striped} — в полоску\n{o:checked} — в клетку\n{o:floral} — в цветочек"
    ],
    [
     "7",
     "{b:откуда}",
     "Italian, Greek, Russian"
    ],
    [
     "8",
     "{b:материал}",
     "leather, cotton, silver, wooden"
    ]
   ]
  },
  "tables": [
   {
    "title": "Собираем по порядку",
    "head": [
     "Пример"
    ],
    "rows": [
     [
      "a {p:nice} {b:small} {b:black} {o:striped} T-shirt\nсимпатичная маленькая чёрная футболка в полоску"
     ],
     [
      "a {p:strange} {b:old} {b:round} {b:Greek} vase\nстранная старая круглая греческая ваза"
     ],
     [
      "a {b:white} {o:floral} {b:Italian} {b:silk} scarf\nбелый итальянский шёлковый шарф в цветочек"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "a striped red T-shirt",
    "good": "a red striped T-shirt",
    "why": "Узор — сразу после цвета."
   },
   {
    "bad": "an Italian lovely bag",
    "good": "a lovely Italian bag",
    "why": "Мнение — всегда первым. a/an — по первому слову."
   },
   {
    "bad": "a leather brown wallet",
    "good": "a brown leather wallet",
    "why": "Материал — всегда последним."
   }
  ],
  "remember": "{p:Мнение} → размер → возраст → форма → цвет → {o:узор} → откуда → материал.",
  "note": "a или an — по первому прилагательному: {b:an} old bag, но {b:a} big old bag. Два цвета соединяем and: black and white.",
  "examples": [
   {
    "en": "There's a nice small new round black and white striped English cotton cushion on the sofa.",
    "ru": "На диване лежит симпатичная маленькая новая круглая чёрно-белая английская хлопковая подушка в полоску."
   },
   {
    "en": "I bought a lovely red checked scarf.",
    "ru": "Я купила чудесный красный клетчатый шарф."
   },
   {
    "en": "Grandma has got a strange old Chinese teapot.",
    "ru": "У бабушки есть странный старый китайский чайник."
   },
   {
    "en": "He wants a practical black leather wallet.",
    "ru": "Он хочет практичный чёрный кожаный бумажник."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что обозначает слово?",
   "hint": "Мнение — «по-моему», другой может не согласиться. Остальное — факты: размер, возраст, форма, цвет, узор, откуда, материал.",
   "items": [
    {
     "pairs": [
      {
       "l": "lovely",
       "r": "мнение",
       "why": "*lovely* — «прелестный»: это мнение, кому-то может не понравиться."
      },
      {
       "l": "tiny",
       "r": "размер",
       "why": "*tiny* — «крошечный»: размер."
      },
      {
       "l": "ancient",
       "r": "возраст",
       "why": "*ancient* — «древний»: возраст."
      },
      {
       "l": "oval",
       "r": "форма",
       "why": "*oval* — «овальный»: форма."
      },
      {
       "l": "striped",
       "r": "узор",
       "why": "*striped* — «в полоску»: узор."
      },
      {
       "l": "leather",
       "r": "материал",
       "why": "*leather* — «кожаный»: материал."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "strange",
        "r": "мнение",
        "why": "*strange* — «странный»: это мнение."
       },
       {
        "l": "huge",
        "r": "размер",
        "why": "*huge* — «огромный»: размер."
       },
       {
        "l": "modern",
        "r": "возраст",
        "why": "*modern* — «современный»: возраст."
       },
       {
        "l": "square",
        "r": "форма",
        "why": "*square* — «квадратный»: форма."
       },
       {
        "l": "floral",
        "r": "узор",
        "why": "*floral* — «в цветочек»: узор."
       },
       {
        "l": "Greek",
        "r": "откуда",
        "why": "*Greek* — «греческий»: происхождение, откуда."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Какой порядок верный?",
   "hint": "Порядок: мнение – размер – возраст – форма – цвет – *узор* – откуда – материал.",
   "items": [
    {
     "q": "Какой порядок верный?",
     "opts": [
      {
       "t": "a lovely long silk dress",
       "ok": true,
       "why": "Мнение (lovely) → размер (long) → материал (silk). Верно."
      },
      {
       "t": "a silk lovely long dress",
       "why": "Материал (silk) ставим последним, а мнение (lovely) — первым: a lovely long silk dress."
      },
      {
       "t": "a long lovely silk dress",
       "why": "Мнение (lovely) идёт раньше размера (long): a lovely long silk dress."
      }
     ],
     "retry": {
      "q": "Какой порядок верный?",
      "opts": [
       {
        "t": "a big old wooden table",
        "ok": true,
        "why": "Размер (big) → возраст (old) → материал (wooden). Верно."
       },
       {
        "t": "an old big wooden table",
        "why": "Размер (big) идёт раньше возраста (old): a big old wooden table."
       },
       {
        "t": "a wooden big old table",
        "why": "Материал (wooden) ставим последним: a big old wooden table."
       }
      ]
     }
    },
    {
     "q": "Какой порядок верный?",
     "opts": [
      {
       "t": "a blue striped cotton shirt",
       "ok": true,
       "why": "Цвет (blue) → узор (striped) → материал (cotton). Верно."
      },
      {
       "t": "a striped blue cotton shirt",
       "why": "Узор (striped) ставим *после* цвета: a blue striped cotton shirt."
      },
      {
       "t": "a blue cotton striped shirt",
       "why": "Материал (cotton) — последним, узор — раньше него: a blue striped cotton shirt."
      }
     ],
     "retry": {
      "q": "Какой порядок верный?",
      "opts": [
       {
        "t": "a green checked woollen scarf",
        "ok": true,
        "why": "Цвет (green) → узор (checked) → материал (woollen). Верно."
       },
       {
        "t": "a checked green woollen scarf",
        "why": "Узор (checked) ставим *после* цвета: a green checked woollen scarf."
       },
       {
        "t": "a green woollen checked scarf",
        "why": "Материал (woollen) — последним, узор — раньше него: a green checked woollen scarf."
       }
      ]
     }
    },
    {
     "q": "Какой порядок верный?",
     "opts": [
      {
       "t": "a small round Italian mirror",
       "ok": true,
       "why": "Размер (small) → форма (round) → откуда (Italian). Верно."
      },
      {
       "t": "a round small Italian mirror",
       "why": "Размер (small) идёт раньше формы (round): a small round Italian mirror."
      },
      {
       "t": "an Italian small round mirror",
       "why": "Происхождение (Italian) стоит после размера и формы: a small round Italian mirror."
      }
     ],
     "retry": {
      "q": "Какой порядок верный?",
      "opts": [
       {
        "t": "a strange old Russian teapot",
        "ok": true,
        "why": "Мнение (strange) → возраст (old) → откуда (Russian). Верно."
       },
       {
        "t": "an old strange Russian teapot",
        "why": "Мнение (strange) — всегда первым: a strange old Russian teapot."
       },
       {
        "t": "a Russian strange old teapot",
        "why": "Происхождение (Russian) стоит после мнения и возраста: a strange old Russian teapot."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "До цвета или после?",
   "hint": "Порядок: мнение – размер – возраст – форма – *цвет* – узор – откуда – материал. Что левее цвета — ставим перед ним.",
   "items": [
    {
     "cols": [
      "перед цветом",
      "после цвета"
     ],
     "why": "Перед цветом: мнение, размер, возраст, форма. После цвета: узор, откуда, материал.",
     "cards": [
      {
       "t": "lovely",
       "c": 0,
       "why": "*lovely* — мнение, оно всегда первое: a lovely red bag."
      },
      {
       "t": "tiny",
       "c": 0,
       "why": "*tiny* — размер, перед цветом: a tiny red bag."
      },
      {
       "t": "old",
       "c": 0,
       "why": "*old* — возраст, перед цветом: an old red bag."
      },
      {
       "t": "square",
       "c": 0,
       "why": "*square* — форма, перед цветом: a square red bag."
      },
      {
       "t": "striped",
       "c": 1,
       "why": "*striped* — узор, сразу после цвета: a red striped bag."
      },
      {
       "t": "checked",
       "c": 1,
       "why": "*checked* — узор, сразу после цвета: a red checked bag."
      },
      {
       "t": "Italian",
       "c": 1,
       "why": "*Italian* — откуда, после цвета: a red Italian bag."
      },
      {
       "t": "leather",
       "c": 1,
       "why": "*leather* — материал, всегда последний: a red leather bag."
      }
     ],
     "retry": {
      "cols": [
       "перед цветом",
       "после цвета"
      ],
      "why": "Перед цветом: мнение, размер, возраст, форма. После цвета: узор, откуда, материал.",
      "cards": [
       {
        "t": "strange",
        "c": 0,
        "why": "*strange* — мнение, оно всегда первое: a strange blue vase."
       },
       {
        "t": "huge",
        "c": 0,
        "why": "*huge* — размер, перед цветом: a huge blue vase."
       },
       {
        "t": "modern",
        "c": 0,
        "why": "*modern* — возраст, перед цветом: a modern blue vase."
       },
       {
        "t": "oval",
        "c": 0,
        "why": "*oval* — форма, перед цветом: an oval blue vase."
       },
       {
        "t": "floral",
        "c": 1,
        "why": "*floral* — узор, сразу после цвета: a blue floral vase."
       },
       {
        "t": "Greek",
        "c": 1,
        "why": "*Greek* — откуда, после цвета: a blue Greek vase."
       },
       {
        "t": "glass",
        "c": 1,
        "why": "*glass* — материал, всегда последний: a blue glass vase."
       },
       {
        "t": "plastic",
        "c": 1,
        "why": "*plastic* — материал, всегда последний: a blue plastic vase."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Порядок: мнение – размер – возраст – форма – цвет – *узор* – откуда – материал. И a/an — по первому прилагательному.",
   "items": [
    {
     "ru": "Мне нравится эта симпатичная большая синяя клетчатая сумка.",
     "words": [
      "I",
      "like",
      "this",
      "nice",
      "big",
      "blue",
      "checked",
      "bag"
     ],
     "answer": "I like this nice big blue checked bag.",
     "why": "Мнение (nice) → размер (big) → цвет (blue) → узор (checked).",
     "wrong": [
      {
       "a": "I like this nice blue big checked bag",
       "why": "Размер (big) идёт раньше цвета (blue): nice big blue checked."
      },
      {
       "a": "I like this nice big checked blue bag",
       "why": "Узор (checked) — после цвета: blue checked."
      }
     ],
     "other": "Начни с I like this …",
     "retry": {
      "ru": "Мама купила красивую маленькую круглую серебряную шкатулку.",
      "words": [
       "Mum",
       "bought",
       "a",
       "beautiful",
       "small",
       "round",
       "silver",
       "box"
      ],
      "answer": "Mum bought a beautiful small round silver box.",
      "why": "Мнение (beautiful) → размер (small) → форма (round) → материал (silver).",
      "wrong": [
       {
        "a": "Mum bought a small beautiful round silver box",
        "why": "Мнение (beautiful) — всегда первым."
       },
       {
        "a": "Mum bought a beautiful round small silver box",
        "why": "Размер (small) идёт раньше формы (round)."
       }
      ],
      "other": "Начни с Mum bought a …"
     }
    },
    {
     "ru": "У папы есть старая чёрная кожаная куртка.",
     "words": [
      "Dad",
      "has",
      "got",
      "an",
      "old",
      "black",
      "leather",
      "jacket"
     ],
     "extra": [
      "a"
     ],
     "answer": "Dad has got an old black leather jacket.",
     "why": "Возраст (old) → цвет (black) → материал (leather). Перед old — *an*.",
     "wrong": [
      {
       "a": "Dad has got an old leather black jacket",
       "why": "Материал (leather) — последним: old black leather."
      }
     ],
     "extraWhy": {
      "a": "Первое прилагательное *old* начинается с гласного звука — нужно *an*."
     },
     "other": "Начни с Dad has got …",
     "retry": {
      "ru": "На Энн прелестное красное платье в цветочек.",
      "words": [
       "Ann",
       "is",
       "wearing",
       "a",
       "lovely",
       "red",
       "floral",
       "dress"
      ],
      "extra": [
       "an"
      ],
      "answer": "Ann is wearing a lovely red floral dress.",
      "why": "Мнение (lovely) → цвет (red) → узор (floral). Перед lovely — *a*.",
      "wrong": [
       {
        "a": "Ann is wearing a lovely floral red dress",
        "why": "Узор (floral) — после цвета: red floral."
       }
      ],
      "extraWhy": {
       "an": "Первое прилагательное *lovely* начинается с согласного — нужно *a*."
      },
      "other": "Начни с Ann is wearing …"
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Расставь по порядку",
   "hint": "Порядок: мнение – размер – возраст – форма – цвет – *узор* – откуда – материал. Впиши все три слова через пробел.",
   "items": [
    {
     "q": "She bought a ___ jumper. (woollen / pink / lovely)",
     "answers": [
      "lovely pink woollen"
     ],
     "why": "Мнение → цвет → материал: a *lovely pink woollen* jumper.",
     "wrong": [
      {
       "a": [
        "pink lovely woollen",
        "pink woollen lovely",
        "woollen pink lovely",
        "woollen lovely pink"
       ],
       "why": "Мнение (lovely) — всегда первым."
      },
      {
       "a": [
        "lovely woollen pink"
       ],
       "why": "Материал (woollen) — последним: lovely pink woollen."
      }
     ],
     "other": "Нужны все три слова в правильном порядке.",
     "retry": {
      "q": "He always plays with his ___ ball. (leather / old / brown)",
      "answers": [
       "old brown leather"
      ],
      "why": "Возраст → цвет → материал: his *old brown leather* ball.",
      "wrong": [
       {
        "a": [
         "brown old leather"
        ],
        "why": "Возраст (old) идёт раньше цвета (brown)."
       },
       {
        "a": [
         "old leather brown",
         "leather old brown",
         "leather brown old",
         "brown leather old"
        ],
        "why": "Материал (leather) — последним: old brown leather."
       }
      ],
      "other": "Нужны все три слова в правильном порядке."
     }
    },
    {
     "q": "I want a ___ T-shirt. (striped / white / cotton)",
     "answers": [
      "white striped cotton"
     ],
     "why": "Цвет → узор → материал: a *white striped cotton* T-shirt.",
     "wrong": [
      {
       "a": [
        "striped white cotton"
       ],
       "why": "Узор (striped) — сразу *после* цвета: white striped."
      },
      {
       "a": [
        "white cotton striped",
        "cotton white striped",
        "cotton striped white",
        "striped cotton white"
       ],
       "why": "Материал (cotton) — последним: white striped cotton."
      }
     ],
     "other": "Нужны все три слова в правильном порядке.",
     "retry": {
      "q": "Look at this ___ skirt! (checked / short / red)",
      "answers": [
       "short red checked"
      ],
      "why": "Размер → цвет → узор: this *short red checked* skirt.",
      "wrong": [
       {
        "a": [
         "red short checked",
         "red checked short",
         "checked short red",
         "checked red short"
        ],
        "why": "Размер (short) идёт раньше цвета и узора."
       },
       {
        "a": [
         "short checked red"
        ],
        "why": "Узор (checked) — *после* цвета: red checked."
       }
      ],
      "other": "Нужны все три слова в правильном порядке."
     }
    },
    {
     "q": "We had dinner at a ___ table. (Italian / round / beautiful)",
     "answers": [
      "beautiful round Italian"
     ],
     "why": "Мнение → форма → откуда: a *beautiful round Italian* table.",
     "wrong": [
      {
       "a": [
        "round beautiful Italian",
        "round Italian beautiful",
        "Italian round beautiful",
        "Italian beautiful round"
       ],
       "why": "Мнение (beautiful) — всегда первым."
      },
      {
       "a": [
        "beautiful Italian round"
       ],
       "why": "Форма (round) идёт раньше происхождения (Italian)."
      }
     ],
     "other": "Нужны все три слова в правильном порядке.",
     "retry": {
      "q": "My uncle collects ___ coins. (silver / small / ancient)",
      "answers": [
       "small ancient silver"
      ],
      "why": "Размер → возраст → материал: *small ancient silver* coins.",
      "wrong": [
       {
        "a": [
         "ancient small silver"
        ],
        "why": "Размер (small) идёт раньше возраста (ancient)."
       },
       {
        "a": [
         "small silver ancient",
         "silver small ancient",
         "silver ancient small",
         "ancient silver small"
        ],
        "why": "Материал (silver) — последним."
       }
      ],
      "other": "Нужны все три слова в правильном порядке."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Бюро находок",
   "hint": "Порядок: мнение – размер – возраст – форма – цвет – *узор* – откуда – материал.",
   "items": [
    {
     "names": [
      "Mr Hill",
      "Lucy"
     ],
     "scene": "Люси потеряла рюкзак и описывает его в бюро находок.",
     "lines": [
      {
       "who": 0,
       "t": "Good morning. Can I help you?"
      },
      {
       "who": 1,
       "t": "Yes, please. I've lost my rucksack. It's a ___ rucksack.",
       "opts": [
        {
         "t": "big black leather",
         "ok": true,
         "why": "Размер → цвет → материал. Верно."
        },
        {
         "t": "black big leather",
         "why": "Размер (big) идёт раньше цвета (black)."
        },
        {
         "t": "big leather black",
         "why": "Материал (leather) — последним."
        }
       ]
      },
      {
       "who": 0,
       "t": "Was there anything in it?"
      },
      {
       "who": 1,
       "t": "Yes, a ___ scarf from my granny.",
       "opts": [
        {
         "t": "lovely red checked",
         "ok": true,
         "why": "Мнение → цвет → узор. Верно."
        },
        {
         "t": "red lovely checked",
         "why": "Мнение (lovely) — всегда первым."
        },
        {
         "t": "lovely checked red",
         "why": "Узор (checked) — после цвета: red checked."
        }
       ]
      },
      {
       "who": 0,
       "t": "Anything else?"
      },
      {
       "who": 1,
       "t": "My purse. It's a ___ purse.",
       "opts": [
        {
         "t": "small brown Italian",
         "ok": true,
         "why": "Размер → цвет → откуда. Верно."
        },
        {
         "t": "Italian small brown",
         "why": "Происхождение (Italian) — после размера и цвета."
        },
        {
         "t": "small Italian brown",
         "why": "Цвет (brown) идёт раньше происхождения (Italian)."
        }
       ]
      },
      {
       "who": 0,
       "t": "Here you are. Is this your rucksack?"
      },
      {
       "who": 1,
       "t": "Yes, it is! Thank you so much!"
      }
     ],
     "why": "Мнение → размер → возраст → форма → цвет → узор → откуда → материал.",
     "retry": {
      "names": [
       "Emma",
       "Mr Reed"
      ],
      "scene": "Эмма выбирает подарок маме в магазине.",
      "lines": [
       {
        "who": 1,
        "t": "Hello! Can I help you?"
       },
       {
        "who": 0,
        "t": "Yes, I'm looking for a ___ vase for my mum.",
        "opts": [
         {
          "t": "beautiful tall glass",
          "ok": true,
          "why": "Мнение → размер → материал. Верно."
         },
         {
          "t": "tall beautiful glass",
          "why": "Мнение (beautiful) — всегда первым."
         },
         {
          "t": "glass beautiful tall",
          "why": "Материал (glass) — последним."
         }
        ]
       },
       {
        "who": 1,
        "t": "What about this ___ one?",
        "opts": [
         {
          "t": "lovely blue floral",
          "ok": true,
          "why": "Мнение → цвет → узор. Верно."
         },
         {
          "t": "blue lovely floral",
          "why": "Мнение (lovely) — всегда первым."
         },
         {
          "t": "lovely floral blue",
          "why": "Узор (floral) — после цвета: blue floral."
         }
        ]
       },
       {
        "who": 0,
        "t": "It's perfect! Have you got a ___ tablecloth to go with it?",
        "opts": [
         {
          "t": "white checked cotton",
          "ok": true,
          "why": "Цвет → узор → материал. Верно."
         },
         {
          "t": "checked white cotton",
          "why": "Узор (checked) — *после* цвета: white checked."
         },
         {
          "t": "white cotton checked",
          "why": "Материал (cotton) — последним."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, of course. Here you are."
       }
      ],
      "why": "Мнение → размер → возраст → форма → цвет → узор → откуда → материал."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди мнение",
   "hint": "Мнение — «по-моему»: другой человек может не согласиться (lovely, strange). Размер, возраст, цвет, узор, откуда, материал — это факты.",
   "items": [
    {
     "task": "Нажми на все прилагательные-мнения.",
     "text": "Yesterday I went shopping with my sister. She bought a lovely red cotton dress and a practical black bag. I found a strange old Greek vase and some nice striped socks.",
     "ok": [
      10,
      16,
      22,
      28
     ],
     "notes": {
      "11": "*red* — цвет, это факт.",
      "12": "*cotton* — материал, это факт.",
      "17": "*black* — цвет, это факт.",
      "23": "*old* — возраст, это факт.",
      "24": "*Greek* — откуда, это факт.",
      "29": "*striped* — узор, это факт."
     },
     "why": "Мнения: lovely, practical, strange, nice. Остальные прилагательные — факты: red, black (цвет), cotton (материал), old (возраст), Greek (откуда), striped (узор).",
     "retry": {
      "task": "Нажми на все прилагательные-мнения.",
      "text": "Ben's uncle has got a beautiful big house. In the living room there's a horrible green sofa and an amazing round Italian table. On the floor there's a funny old checked rug.",
      "ok": [
       5,
       14,
       19,
       28
      ],
      "notes": {
       "6": "*big* — размер, это факт.",
       "15": "*green* — цвет, это факт.",
       "20": "*round* — форма, это факт.",
       "21": "*Italian* — откуда, это факт.",
       "29": "*old* — возраст, это факт.",
       "30": "*checked* — узор, это факт."
      },
      "why": "Мнения: beautiful, horrible, amazing, funny. Остальные прилагательные — факты: big (размер), green (цвет), round (форма), Italian (откуда), old (возраст), checked (узор)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Добавь ещё одно слово",
   "hint": "Порядок: мнение – размер – возраст – форма – цвет – *узор* – откуда – материал. И проверь a / an: его выбираем по первому прилагательному.",
   "items": [
    {
     "src": "I've got a red T-shirt. (striped)",
     "task": "Вставь слово из скобок на правильное место.",
     "answers": [
      "I've got a red striped T-shirt."
     ],
     "why": "Узор (striped) — сразу после цвета: a red *striped* T-shirt.",
     "wrong": [
      {
       "a": [
        "I've got a striped red T-shirt."
       ],
       "why": "Узор ставим *после* цвета: red striped."
      }
     ],
     "other": "Перепиши предложение целиком.",
     "retry": {
      "src": "She has got a blue dress. (floral)",
      "task": "Вставь слово из скобок на правильное место.",
      "answers": [
       "She has got a blue floral dress."
      ],
      "why": "Узор (floral) — сразу после цвета: a blue *floral* dress.",
      "wrong": [
       {
        "a": [
         "She has got a floral blue dress."
        ],
        "why": "Узор ставим *после* цвета: blue floral."
       }
      ],
      "other": "Перепиши предложение целиком."
     }
    },
    {
     "src": "He bought an Italian bag. (lovely)",
     "task": "Вставь слово из скобок на правильное место.",
     "answers": [
      "He bought a lovely Italian bag."
     ],
     "why": "Мнение (lovely) — первым, и перед ним *a*: a lovely Italian bag.",
     "wrong": [
      {
       "a": [
        "He bought an lovely Italian bag."
       ],
       "why": "Первым теперь стоит lovely — он начинается с согласного, нужно *a*."
      },
      {
       "a": [
        "He bought an Italian lovely bag.",
        "He bought a Italian lovely bag."
       ],
       "why": "Мнение (lovely) — всегда первым: a lovely Italian bag."
      }
     ],
     "other": "Перепиши предложение целиком и проверь a / an.",
     "retry": {
      "src": "We stayed in an old hotel. (small)",
      "task": "Вставь слово из скобок на правильное место.",
      "answers": [
       "We stayed in a small old hotel."
      ],
      "why": "Размер (small) — раньше возраста, и перед ним *a*: a small old hotel.",
      "wrong": [
       {
        "a": [
         "We stayed in an small old hotel."
        ],
        "why": "Первым теперь стоит small — он начинается с согласного, нужно *a*."
       },
       {
        "a": [
         "We stayed in an old small hotel.",
         "We stayed in a old small hotel."
        ],
        "why": "Размер (small) идёт раньше возраста (old): a small old hotel."
       }
      ],
      "other": "Перепиши предложение целиком и проверь a / an."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильный ли порядок?",
   "hint": "Порядок: мнение – размер – возраст – форма – цвет – *узор* – откуда – материал.",
   "items": [
    {
     "q": "Правильный ли порядок прилагательных?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Порядок: мнение – размер – возраст – форма – цвет – *узор* – откуда – материал.",
     "rows": [
      {
       "s": "She's wearing a nice long dress.",
       "ok": true,
       "why": "Мнение (nice) → размер (long). Всё верно.",
       "brief": "Мнение → размер."
      },
      {
       "s": "I bought a checked green shirt.",
       "ok": false,
       "why": "Узор — после цвета: a *green checked* shirt.",
       "brief": "Нужно green checked."
      },
      {
       "s": "It's a huge old wooden house.",
       "ok": true,
       "why": "Размер → возраст → материал. Всё верно.",
       "brief": "Размер → возраст → материал."
      },
      {
       "s": "He has got a leather black jacket.",
       "ok": false,
       "why": "Материал — последним: a *black leather* jacket.",
       "brief": "Нужно black leather."
      },
      {
       "s": "They sell lovely Greek silver jewellery.",
       "ok": true,
       "why": "Мнение → откуда → материал. Всё верно.",
       "brief": "Мнение → откуда → материал."
      }
     ],
     "retry": {
      "q": "Правильный ли порядок прилагательных?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Порядок: мнение – размер – возраст – форма – цвет – *узор* – откуда – материал.",
      "rows": [
       {
        "s": "Look at that beautiful white Italian car!",
        "ok": true,
        "why": "Мнение → цвет → откуда. Всё верно.",
        "brief": "Мнение → цвет → откуда."
       },
       {
        "s": "My sister has got a striped pink jumper.",
        "ok": false,
        "why": "Узор — после цвета: a *pink striped* jumper.",
        "brief": "Нужно pink striped."
       },
       {
        "s": "We have an old round table in the kitchen.",
        "ok": true,
        "why": "Возраст → форма. Всё верно.",
        "brief": "Возраст → форма."
       },
       {
        "s": "He gave me a cotton blue bag.",
        "ok": false,
        "why": "Материал — последним: a *blue cotton* bag.",
        "brief": "Нужно blue cotton."
       },
       {
        "s": "It was a small strange box.",
        "ok": false,
        "why": "Мнение — всегда первым: a *strange small* box.",
        "brief": "Нужно strange small."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Порядок: мнение – размер – возраст – форма – цвет – *узор* – откуда – материал.",
   "items": [
    {
     "q": "В одной фразе прилагательные стоят не по порядку. Найди её.",
     "why": "Узор идёт после цвета: a red striped scarf. В остальных фразах порядок верный.",
     "cards": [
      {
       "t": "a striped red scarf",
       "ok": true,
       "why": "Узор (striped) — *после* цвета: a red striped scarf."
      },
      {
       "t": "a red striped scarf",
       "why": "Цвет → узор — верно."
      },
      {
       "t": "a lovely old scarf",
       "why": "Мнение → возраст — верно."
      },
      {
       "t": "a big woollen scarf",
       "why": "Размер → материал — верно."
      }
     ],
     "retry": {
      "q": "В одной фразе прилагательные стоят не по порядку. Найди её.",
      "why": "Возраст идёт раньше происхождения: a new Italian car. В остальных фразах порядок верный.",
      "cards": [
       {
        "t": "an Italian new car",
        "ok": true,
        "why": "Возраст (new) идёт раньше происхождения (Italian): a new Italian car."
       },
       {
        "t": "a new Italian car",
        "why": "Возраст → откуда — верно."
       },
       {
        "t": "a small old car",
        "why": "Размер → возраст — верно."
       },
       {
        "t": "a nice red car",
        "why": "Мнение → цвет — верно."
       }
      ]
     }
    },
    {
     "q": "Три слова — факты, одно — мнение. Какое лишнее?",
     "why": "round, Italian, checked — факты (форма, откуда, узор); lovely — мнение.",
     "cards": [
      {
       "t": "lovely",
       "ok": true,
       "why": "*lovely* — мнение («по-моему, прелестный»). Оно всегда первое."
      },
      {
       "t": "round",
       "why": "*round* — форма, это факт."
      },
      {
       "t": "Italian",
       "why": "*Italian* — откуда, это факт."
      },
      {
       "t": "checked",
       "why": "*checked* — узор, это факт."
      }
     ],
     "retry": {
      "q": "Три слова — факты, одно — мнение. Какое лишнее?",
      "why": "tiny, leather, floral — факты (размер, материал, узор); strange — мнение.",
      "cards": [
       {
        "t": "strange",
        "ok": true,
        "why": "*strange* — мнение («по-моему, странный»). Оно всегда первое."
       },
       {
        "t": "tiny",
        "why": "*tiny* — размер, это факт."
       },
       {
        "t": "leather",
        "why": "*leather* — материал, это факт."
       },
       {
        "t": "floral",
        "why": "*floral* — узор, это факт."
       }
      ]
     }
    }
   ]
  }
 ]
};
