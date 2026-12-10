/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-articles-names",
 "grade": 8,
 "group": "10+",
 "module": "Module 2 · Food & Shopping",
 "topic": "Articles (a/an/the/zero)",
 "title": "Articles: the Thames, Africa, the Ritz, Victoria Station, the Smiths",
 "memo": {
  "rule": "У названий своё правило: *реки, моря, горные цепи, театры, отели, музеи, газеты* — с {p:the}; *страны, города, улицы, парки, одна гора, озеро с Lake* и названия с именем человека — без артикля.",
  "tables": [
   {
    "title": "География",
    "head": [
     "",
     "{p:the}",
     "без артикля"
    ],
    "rows": [
     [
      "*вода*",
      "реки, моря, океаны:\n{p:the} Thames — Темза\n{p:the} Black Sea — Чёрное море",
      "озёра со словом Lake:\nLake Baikal — озеро Байкал\n(но {p:the} Baikal)"
     ],
     [
      "*горы*",
      "горная цепь:\n{p:the} Alps — Альпы",
      "одна гора:\nEverest — Эверест"
     ],
     [
      "*острова*",
      "группа островов:\n{p:the} Canary Islands — Канарские острова",
      "один остров:\nSicily — Сицилия"
     ],
     [
      "*земля*",
      "пустыни:\n{p:the} Sahara — Сахара",
      "континенты, страны, города, улицы, парки:\nAfrica, Italy, London, Oxford Street, Hyde Park"
     ]
    ]
   },
   {
    "title": "Здания, газеты, люди",
    "head": [
     "",
     "{p:the}",
     "без артикля"
    ],
    "rows": [
     [
      "*здания*",
      "театры, кино, отели, музеи:\n{p:the} Bolshoi Theatre\n{p:the} Ritz — отель «Ритц»\n{p:the} British Museum",
      "есть имя человека или места:\nVictoria Station — вокзал Виктория\nHarrods, McDonald's"
     ],
     [
      "*газеты*",
      "{p:the} Times — газета «Таймс»",
      "—"
     ],
     [
      "*люди*",
      "вся семья: {p:the} Smiths — Смиты\nглава страны: {p:the} President\nвсе такие люди: {p:the} rich — богатые",
      "с именем:\nKing Henry VIII — король Генрих VIII"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "We swam in the Lake Baikal.",
    "good": "We swam in Lake Baikal.",
    "why": "Lake + название — без the."
   },
   {
    "bad": "My uncle lives in the Canada.",
    "good": "My uncle lives in Canada.",
    "why": "Страны — без артикля."
   },
   {
    "bad": "We had tea at Ritz.",
    "good": "We had tea at the Ritz.",
    "why": "Отели — с the."
   }
  ],
  "remember": "Есть в названии *имя человека или места* (Victoria Station, Harrods, McDonald's) — артикля нет. А в *the Black Swan Hotel* имени нет — значит the.",
  "note": "Улицы — без артикля, но есть исключение: the High Street — главная улица города.",
  "examples": [
   {
    "en": "The Volga flows into the Caspian Sea.",
    "ru": "Волга впадает в Каспийское море."
   },
   {
    "en": "Last summer we climbed Elbrus.",
    "ru": "Прошлым летом мы поднялись на Эльбрус."
   },
   {
    "en": "Mum bought me a jacket at Harrods.",
    "ru": "Мама купила мне куртку в «Хэрродс»."
   },
   {
    "en": "The Smiths always read the Guardian at breakfast.",
    "ru": "Смиты всегда читают «Гардиан» за завтраком."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "География: the или нет?",
   "hint": "the — реки, моря, океаны, горные цепи, группы островов, пустыни. Без артикля — страны, города, улицы, парки, одна гора, один остров, континенты, озёра с Lake.",
   "items": [
    {
     "cols": [
      "*the*",
      "*без артикля*"
     ],
     "why": "the — реки, моря, океаны, горные цепи, группы островов, пустыни. Без артикля — страны, города, улицы, парки, одна гора, один остров, континенты, Lake …",
     "cards": [
      {
       "t": "Nile",
       "c": 0,
       "why": "Река → *the Nile*."
      },
      {
       "t": "Atlantic Ocean",
       "c": 0,
       "why": "Океан → *the Atlantic Ocean*."
      },
      {
       "t": "Urals",
       "c": 0,
       "why": "Горная цепь → *the Urals*."
      },
      {
       "t": "Gobi Desert",
       "c": 0,
       "why": "Пустыня → *the Gobi Desert*."
      },
      {
       "t": "Australia",
       "c": 1,
       "why": "Континент → без артикля."
      },
      {
       "t": "Elbrus",
       "c": 1,
       "why": "Одна гора → без артикля."
      },
      {
       "t": "Lake Ladoga",
       "c": 1,
       "why": "Lake + название → без артикля."
      },
      {
       "t": "Baker Street",
       "c": 1,
       "why": "Улица → без артикля."
      }
     ],
     "retry": {
      "cols": [
       "*the*",
       "*без артикля*"
      ],
      "why": "the — реки, моря, океаны, горные цепи, группы островов, пустыни. Без артикля — страны, города, улицы, парки, одна гора, один остров, континенты, Lake …",
      "cards": [
       {
        "t": "Amazon",
        "c": 0,
        "why": "Река → *the Amazon*."
       },
       {
        "t": "Red Sea",
        "c": 0,
        "why": "Море → *the Red Sea*."
       },
       {
        "t": "Andes",
        "c": 0,
        "why": "Горная цепь → *the Andes*."
       },
       {
        "t": "Canary Islands",
        "c": 0,
        "why": "Группа островов → *the Canary Islands*."
       },
       {
        "t": "Asia",
        "c": 1,
        "why": "Континент → без артикля."
       },
       {
        "t": "Ben Nevis",
        "c": 1,
        "why": "Одна гора → без артикля."
       },
       {
        "t": "Madagascar",
        "c": 1,
        "why": "Один остров → без артикля."
       },
       {
        "t": "Hyde Park",
        "c": 1,
        "why": "Парк → без артикля."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Здания, газеты, люди",
   "say": "«Без артикля» — значит ничего не ставим.",
   "hint": "Театры, кино, отели, музеи, газеты, вся семья (the Smiths) → *the*. Есть имя человека или места (Harrods, Victoria Station) → без артикля.",
   "items": [
    {
     "q": "Last night we saw a ballet at ___ Bolshoi Theatre.",
     "opts": [
      {
       "t": "the",
       "ok": true,
       "why": "Театры → с the: *the Bolshoi Theatre*."
      },
      {
       "t": "без артикля",
       "why": "Перед названиями театров ставят *the*: *the Bolshoi Theatre*.",
       "fill": ""
      },
      {
       "t": "a",
       "why": "Большой театр — один, известный, это название → *the Bolshoi Theatre*."
      }
     ],
     "retry": {
      "q": "There's a new exhibition at ___ National Gallery.",
      "opts": [
       {
        "t": "the",
        "ok": true,
        "why": "Музеи и галереи → с the: *the National Gallery*."
       },
       {
        "t": "без артикля",
        "why": "Перед названиями музеев и галерей ставят *the*: *the National Gallery*.",
        "fill": ""
       },
       {
        "t": "a",
        "why": "Это название галереи → *the National Gallery*."
       }
      ]
     }
    },
    {
     "q": "Mum bought me a coat at ___ Harrods.",
     "opts": [
      {
       "t": "без артикля",
       "ok": true,
       "why": "В названии магазина — имя основателя (Harrod) → без артикля: *at Harrods*.",
       "fill": ""
      },
      {
       "t": "the",
       "why": "Магазин назван по фамилии основателя (Harrod) → без артикля: *at Harrods*."
      },
      {
       "t": "a",
       "why": "Harrods — название магазина, а не «какой-то магазин» → без артикля."
      }
     ],
     "retry": {
      "q": "Let's meet outside ___ McDonald's at five.",
      "opts": [
       {
        "t": "без артикля",
        "ok": true,
        "why": "В названии — имя основателя (McDonald's) → без артикля.",
        "fill": ""
       },
       {
        "t": "the",
        "why": "Ресторан назван по фамилии (McDonald's) → без артикля."
       },
       {
        "t": "a",
        "why": "McDonald's — название, а не «какой-то ресторан» → без артикля."
       }
      ]
     }
    },
    {
     "q": "___ Johnsons have just moved into the house next door.",
     "opts": [
      {
       "t": "The",
       "ok": true,
       "why": "Вся семья по фамилии → *the Johnsons* («Джонсоны»)."
      },
      {
       "t": "без артикля",
       "why": "Фамилия во мн. ч. — это вся семья, нужен *the*: *The Johnsons*.",
       "fill": ""
      },
      {
       "t": "A",
       "why": "*a* не ставят перед мн. ч. Вся семья → *The Johnsons*."
      }
     ],
     "retry": {
      "q": "___ Browns are having a barbecue on Saturday.",
      "opts": [
       {
        "t": "The",
        "ok": true,
        "why": "Вся семья по фамилии → *the Browns* («Брауны»)."
       },
       {
        "t": "без артикля",
        "why": "Фамилия во мн. ч. — это вся семья, нужен *the*: *The Browns*.",
        "fill": ""
       },
       {
        "t": "A",
        "why": "*a* не ставят перед мн. ч. Вся семья → *The Browns*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Один день в Лондоне",
   "hint": "Реки, музеи, отели → *the*. Улицы, парки, вокзалы с названием места → без артикля («—»).",
   "items": [
    {
     "names": [
      "Anna",
      "Mark"
     ],
     "scene": "Анна и Марк планируют день в Лондоне.",
     "lines": [
      {
       "who": 0,
       "t": "Let's start at ___ British Museum. I want to see the mummies!",
       "opts": [
        {
         "t": "the",
         "ok": true,
         "why": "Музеи → с the: *the British Museum*."
        },
        {
         "t": "—",
         "why": "Перед названием музея нужен *the*: *the British Museum*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK. Then we can go shopping in ___ Oxford Street.",
       "opts": [
        {
         "t": "—",
         "ok": true,
         "why": "Улицы → без артикля: *Oxford Street*."
        },
        {
         "t": "the",
         "why": "Перед названием улицы артикль не ставят: *Oxford Street*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And after lunch let's take a boat trip on ___ Thames.",
       "opts": [
        {
         "t": "the",
         "ok": true,
         "why": "Реки → с the: *the Thames*."
        },
        {
         "t": "—",
         "why": "Перед названием реки нужен *the*: *the Thames*."
        },
        {
         "t": "a",
         "why": "Темза одна, это название реки → *the Thames*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great! Our train home leaves from ___ Victoria Station at eight.",
       "opts": [
        {
         "t": "—",
         "ok": true,
         "why": "В названии вокзала — имя (Victoria) → без артикля."
        },
        {
         "t": "the",
         "why": "Название из двух слов с именем (Victoria Station) — без артикля."
        }
       ]
      }
     ],
     "why": "the British Museum, the Thames — музей и река с the; Oxford Street, Victoria Station — улица и вокзал с именем без артикля.",
     "retry": {
      "names": [
       "Anna",
       "Mark"
      ],
      "scene": "Анна и Марк вспоминают поездку в Санкт-Петербург.",
      "lines": [
       {
        "who": 1,
        "t": "Do you remember our trip to St Petersburg? We stayed at ___ Astoria.",
        "opts": [
         {
          "t": "the",
          "ok": true,
          "why": "Отели → с the: *the Astoria*."
         },
         {
          "t": "—",
          "why": "Перед названием отеля нужен *the*: *the Astoria*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes! And we walked along ___ Nevsky Prospekt every day.",
        "opts": [
         {
          "t": "—",
          "ok": true,
          "why": "Улицы → без артикля: *Nevsky Prospekt*."
         },
         {
          "t": "the",
          "why": "Перед названием улицы артикль не ставят: *Nevsky Prospekt*."
         }
        ]
       },
       {
        "who": 1,
        "t": "My favourite day was at ___ Hermitage.",
        "opts": [
         {
          "t": "the",
          "ok": true,
          "why": "Музеи → с the: *the Hermitage*."
         },
         {
          "t": "—",
          "why": "Перед названием музея нужен *the*: *the Hermitage*."
         },
         {
          "t": "a",
          "why": "Эрмитаж один, это название музея → *the Hermitage*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Mine was the boat trip on ___ Neva.",
        "opts": [
         {
          "t": "the",
          "ok": true,
          "why": "Реки → с the: *the Neva*."
         },
         {
          "t": "—",
          "why": "Перед названием реки нужен *the*: *the Neva*."
         }
        ]
       }
      ],
      "why": "the Astoria, the Hermitage, the Neva — отель, музей, река с the; Nevsky Prospekt — улица без артикля."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Горные цепи, реки, газеты → *the*. Страны, одна гора, озеро с Lake, имя с титулом (King Henry VIII) → без артикля.",
   "items": [
    {
     "q": "Правильно ли стоят артикли?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "the — горные цепи, реки, газеты, глава страны без имени; без артикля — страны, одна гора, Lake …, титул + имя.",
     "rows": [
      {
       "s": "We went skiing in the Alps.",
       "ok": true,
       "why": "Горная цепь → *the Alps*. Всё верно.",
       "brief": "Горная цепь → the."
      },
      {
       "s": "The King Henry VIII had six wives.",
       "ok": false,
       "why": "Титул + имя → без артикля: *King Henry VIII had six wives.*",
       "brief": "Титул + имя — без the."
      },
      {
       "s": "My dad reads the Times every day.",
       "ok": true,
       "why": "Газеты → с the: *the Times*. Всё верно.",
       "brief": "Газета → the."
      },
      {
       "s": "They live near the Lake Ontario.",
       "ok": false,
       "why": "Lake + название → без артикля: *near Lake Ontario*.",
       "brief": "Lake … — без the."
      },
      {
       "s": "Have you ever been to the Italy?",
       "ok": false,
       "why": "Страны → без артикля: *to Italy*.",
       "brief": "Страна — без the."
      }
     ],
     "retry": {
      "q": "Правильно ли стоят артикли?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "the — моря, пустыни, глава страны без имени; без артикля — города, одна гора, парки, титул + имя.",
      "rows": [
       {
        "s": "The Sahara is very hot.",
        "ok": true,
        "why": "Пустыня → *the Sahara*. Всё верно.",
        "brief": "Пустыня → the."
       },
       {
        "s": "We had a picnic in the Hyde Park.",
        "ok": false,
        "why": "Парки → без артикля: *in Hyde Park*.",
        "brief": "Парк — без the."
       },
       {
        "s": "The President is visiting Moscow.",
        "ok": true,
        "why": "Глава страны без имени → *the President*; город → без артикля. Всё верно.",
        "brief": "the President, Moscow."
       },
       {
        "s": "Climbers want to reach the top of the Everest.",
        "ok": false,
        "why": "Одна гора → без артикля: *the top of Everest*.",
        "brief": "Одна гора — без the."
       },
       {
        "s": "Queen Victoria was born in 1819.",
        "ok": true,
        "why": "Титул + имя → без артикля. Всё верно.",
        "brief": "Титул + имя — без the."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "С the или без?",
   "say": "Впиши название из скобок — с the или без него.",
   "hint": "Газеты, отели, театры → *the*. Один остров, одна гора → без артикля.",
   "items": [
    {
     "q": "Grandad buys ___ (Daily Telegraph) every morning.",
     "answers": [
      "the Daily Telegraph"
     ],
     "why": "Газеты → с the: *the Daily Telegraph*.",
     "wrong": [
      {
       "a": [
        "Daily Telegraph"
       ],
       "why": "Перед названием газеты нужен *the*: *the Daily Telegraph*."
      },
      {
       "a": [
        "a Daily Telegraph"
       ],
       "why": "Это название газеты → *the Daily Telegraph*."
      }
     ],
     "other": "Впиши название газеты — подумай, нужен ли артикль.",
     "retry": {
      "q": "The famous singer is staying at ___ (Savoy).",
      "answers": [
       "the Savoy"
      ],
      "why": "Отели → с the: *the Savoy*.",
      "wrong": [
       {
        "a": [
         "Savoy"
        ],
        "why": "Перед названием отеля нужен *the*: *the Savoy*."
       },
       {
        "a": [
         "a Savoy"
        ],
        "why": "Это название отеля → *the Savoy*."
       }
      ],
      "other": "Впиши название отеля — подумай, нужен ли артикль."
     }
    },
    {
     "q": "Last year we went on holiday to ___ (Sicily).",
     "answers": [
      "Sicily"
     ],
     "why": "Один остров → без артикля: *to Sicily*.",
     "wrong": [
      {
       "a": [
        "the Sicily"
       ],
       "why": "Сицилия — один остров, а не группа островов → без артикля."
      }
     ],
     "other": "Впиши название острова — подумай, нужен ли артикль.",
     "retry": {
      "q": "My cousin dreams of climbing ___ (Kilimanjaro).",
      "answers": [
       "Kilimanjaro"
      ],
      "why": "Одна гора → без артикля: *Kilimanjaro*.",
      "wrong": [
       {
        "a": [
         "the Kilimanjaro"
        ],
        "why": "Килиманджаро — одна гора, а не горная цепь → без артикля."
       }
      ],
      "other": "Впиши название горы — подумай, нужен ли артикль."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Названия без артикля",
   "hint": "Без артикля — континенты, страны, города, озёра со словом Lake. С the — семьи, горные цепи, реки, отели.",
   "items": [
    {
     "task": "Нажми на все слова в названиях, перед которыми *нет* артикля (если название из двух слов — на оба).",
     "text": "Last summer the Browns travelled around Europe. They saw the Alps, swam in Lake Geneva and spent two days in Paris. In Paris they stayed at the Ritz.",
     "ok": [
      6,
      13,
      14,
      20,
      22
     ],
     "notes": {
      "3": "*the Browns* — вся семья, с артиклем the.",
      "10": "*the Alps* — горная цепь, с артиклем the.",
      "27": "*the Ritz* — отель, с артиклем the."
     },
     "why": "Europe — континент, Lake Geneva — озеро со словом Lake, Paris — город: без артикля. the Browns, the Alps, the Ritz — с the.",
     "retry": {
      "task": "Нажми на все слова в названиях, перед которыми *нет* артикля (если название из двух слов — на оба).",
      "text": "My aunt lives in Canada, near Lake Ontario. Last year she sailed down the Mississippi and visited the Rockies. Next spring she wants to fly to Africa.",
      "ok": [
       4,
       6,
       7,
       26
      ],
      "notes": {
       "14": "*the Mississippi* — река, с артиклем the.",
       "18": "*the Rockies* — горная цепь (Скалистые горы), с артиклем the."
      },
      "why": "Canada — страна, Lake Ontario — озеро со словом Lake, Africa — континент: без артикля. the Mississippi, the Rockies — с the."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Исправь артикли",
   "say": "В предложении две ошибки с артиклями. Перепиши его правильно.",
   "hint": "Отели, театры, реки → *the*. Парки, улицы, страны, вокзалы с именем → без артикля.",
   "items": [
    {
     "src": "We stayed at Ritz and walked in the Hyde Park.",
     "task": "Исправь две ошибки.",
     "answers": [
      "We stayed at the Ritz and walked in Hyde Park."
     ],
     "why": "Отель → *the Ritz*; парк → *Hyde Park* без артикля.",
     "wrong": [
      {
       "a": [
        "We stayed at the Ritz and walked in the Hyde Park."
       ],
       "why": "Ritz исправлено верно, но перед парком артикль не нужен: *Hyde Park*."
      },
      {
       "a": [
        "We stayed at Ritz and walked in Hyde Park."
       ],
       "why": "Парк исправлен верно, но перед отелем нужен the: *the Ritz*."
      }
     ],
     "other": "Отели — с the, парки — без артикля.",
     "retry": {
      "src": "Our train leaves from the Waterloo Station and goes along Thames.",
      "task": "Исправь две ошибки.",
      "answers": [
       "Our train leaves from Waterloo Station and goes along the Thames."
      ],
      "why": "Вокзал с названием места → *Waterloo Station* без артикля; река → *the Thames*.",
      "wrong": [
       {
        "a": [
         "Our train leaves from the Waterloo Station and goes along the Thames."
        ],
        "why": "Thames исправлено верно, но перед Waterloo Station артикль не нужен."
       },
       {
        "a": [
         "Our train leaves from Waterloo Station and goes along Thames."
        ],
        "why": "Вокзал исправлен верно, но перед рекой нужен the: *the Thames*."
       }
      ],
      "other": "Вокзалы с названием места — без артикля, реки — с the."
     }
    },
    {
     "src": "The Smiths live in the France, near Alps.",
     "task": "Исправь две ошибки.",
     "answers": [
      "The Smiths live in France, near the Alps."
     ],
     "why": "Страна → *France* без артикля; горная цепь → *the Alps*.",
     "wrong": [
      {
       "a": [
        "The Smiths live in the France, near the Alps."
       ],
       "why": "Alps исправлено верно, но перед страной артикль не нужен: *in France*."
      },
      {
       "a": [
        "The Smiths live in France, near Alps.",
        "Smiths live in France, near the Alps."
       ],
       "why": "Проверь все артикли: семья — *The Smiths*, страна — *France*, горы — *the Alps*."
      }
     ],
     "other": "Страны — без артикля, горные цепи — с the, семья по фамилии — с the.",
     "retry": {
      "src": "The Wilsons spent July in the Spain, near Pyrenees.",
      "task": "Исправь две ошибки.",
      "answers": [
       "The Wilsons spent July in Spain, near the Pyrenees."
      ],
      "why": "Страна → *Spain* без артикля; горная цепь → *the Pyrenees*.",
      "wrong": [
       {
        "a": [
         "The Wilsons spent July in the Spain, near the Pyrenees."
        ],
        "why": "Pyrenees исправлено верно, но перед страной артикль не нужен: *in Spain*."
       },
       {
        "a": [
         "The Wilsons spent July in Spain, near Pyrenees.",
         "Wilsons spent July in Spain, near the Pyrenees."
        ],
        "why": "Проверь все артикли: семья — *The Wilsons*, страна — *Spain*, горы — *the Pyrenees*."
       }
      ],
      "other": "Страны — без артикля, горные цепи — с the, семья по фамилии — с the."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "the — реки, горные цепи, океаны, пустыни. Без артикля — одна гора, континенты, улицы, парки.",
   "items": [
    {
     "q": "Перед тремя названиями нужен the. Перед каким — нет?",
     "why": "the Volga, the Urals, the Pacific — река, горная цепь, океан. Everest — одна гора, без артикля.",
     "cards": [
      {
       "t": "… Everest",
       "ok": true,
       "why": "Одна гора → без артикля: *Everest*. Это лишнее."
      },
      {
       "t": "… Volga",
       "why": "Река → *the Volga*. Подходит."
      },
      {
       "t": "… Urals",
       "why": "Горная цепь → *the Urals*. Подходит."
      },
      {
       "t": "… Pacific Ocean",
       "why": "Океан → *the Pacific Ocean*. Подходит."
      }
     ],
     "retry": {
      "q": "Перед тремя названиями артикль не нужен. Перед каким нужен?",
      "why": "Oxford Street, Hyde Park, Africa — без артикля. the Sahara — пустыня.",
      "cards": [
       {
        "t": "… Sahara",
        "ok": true,
        "why": "Пустыня → *the Sahara*. Это лишнее."
       },
       {
        "t": "… Oxford Street",
        "why": "Улица → без артикля. Подходит."
       },
       {
        "t": "… Hyde Park",
        "why": "Парк → без артикля. Подходит."
       },
       {
        "t": "… Africa",
        "why": "Континент → без артикля. Подходит."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Кто это?",
   "hint": "the + фамилия во мн. ч. — вся семья; the + прилагательное — все такие люди; титул + имя — без артикля.",
   "items": [
    {
     "pairs": [
      {
       "l": "the Smiths",
       "r": "семья Смитов",
       "why": "the + фамилия во мн. ч. = вся семья."
      },
      {
       "l": "the rich",
       "r": "богатые люди",
       "why": "the + прилагательное = все такие люди."
      },
      {
       "l": "the young",
       "r": "молодёжь",
       "why": "the + прилагательное = все молодые люди."
      },
      {
       "l": "the President",
       "r": "президент страны",
       "why": "Глава страны без имени → *the President*."
      },
      {
       "l": "King Henry VIII",
       "r": "король Генрих VIII",
       "why": "Титул + имя → без артикля."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "the Jacksons",
        "r": "семья Джексонов",
        "why": "the + фамилия во мн. ч. = вся семья."
       },
       {
        "l": "the poor",
        "r": "бедные люди",
        "why": "the + прилагательное = все такие люди."
       },
       {
        "l": "the old",
        "r": "пожилые люди",
        "why": "the + прилагательное = все пожилые люди."
       },
       {
        "l": "the Queen",
        "r": "королева страны",
        "why": "Глава страны без имени → *the Queen*."
       },
       {
        "l": "Queen Victoria",
        "r": "королева Виктория",
        "why": "Титул + имя → без артикля."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "the + прилагательное уже значит «люди»: *the rich* — богатые. Парки и города — без артикля.",
   "items": [
    {
     "ru": "Богатые должны помогать бедным.",
     "words": [
      "The",
      "rich",
      "should",
      "help",
      "the",
      "poor"
     ],
     "extra": [
      "people"
     ],
     "answer": "The rich should help the poor.",
     "why": "the + прилагательное = все такие люди: *the rich, the poor*.",
     "extraWhy": {
      "people": "*the rich* уже значит «богатые люди» — слово people не нужно."
     },
     "retry": {
      "ru": "Молодые часто не понимают пожилых.",
      "words": [
       "The",
       "young",
       "often",
       "don't",
       "understand",
       "the",
       "old"
      ],
      "extra": [
       "people"
      ],
      "answer": "The young often don't understand the old.",
      "why": "the + прилагательное = все такие люди: *the young, the old*.",
      "extraWhy": {
       "people": "*the young* уже значит «молодые люди» — слово people не нужно."
      }
     }
    },
    {
     "ru": "Мы живём недалеко от Гайд-парка.",
     "words": [
      "We",
      "live",
      "near",
      "Hyde",
      "Park"
     ],
     "extra": [
      "the"
     ],
     "answer": "We live near Hyde Park.",
     "why": "Парки → без артикля: *Hyde Park*.",
     "extraWhy": {
      "the": "Перед названием парка артикль не ставят."
     },
     "retry": {
      "ru": "Моя тётя работает в Москве.",
      "words": [
       "My",
       "aunt",
       "works",
       "in",
       "Moscow"
      ],
      "extra": [
       "the"
      ],
      "answer": "My aunt works in Moscow.",
      "why": "Города → без артикля: *in Moscow*.",
      "extraWhy": {
       "the": "Перед названием города артикль не ставят."
      }
     }
    }
   ]
  }
 ]
};
