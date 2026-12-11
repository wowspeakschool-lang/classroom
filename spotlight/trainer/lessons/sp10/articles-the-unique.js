/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-articles-the-unique",
 "grade": 10,
 "group": "10+",
 "module": "Module 5 · Holidays",
 "topic": "Articles (a/an/the/zero)",
 "title": "Articles: the sun, the piano, the Thames, Everest",
 "video": "10+/10+/13+/Articles review + travel and holidays/17.08 Articles review + travel and holidays.mp4",
 "memo": {
  "rule": "*the* ставим, когда предмет *один такой на свете*, а ещё перед *музыкальными инструментами* и *историческими событиями*. С географическими названиями всё зависит от того, *что это*: река, море, горная цепь — с {g:the}, страна, город, одна гора — {r:без артикля}.",
  "table": {
   "title": "Всегда с the",
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Один такой\nна свете",
     "{g:the} sun, {g:the} moon, {g:the} sky, {g:the} world\nWe watched {g:the} sun go down.\nМы смотрели, как садится солнце."
    ],
    [
     "Музыкальный\nинструмент",
     "play {g:the} piano, play {g:the} guitar\nMy sister plays {g:the} violin.\nМоя сестра играет на скрипке."
    ],
    [
     "Историческое\nсобытие",
     "{g:the} French Revolution\nФранцузская революция\n{g:the} Second World War\nВторая мировая война"
    ]
   ]
  },
  "tables": [
   {
    "title": "Географические названия",
    "head": [
     "",
     "{g:the}",
     "{r:без артикля}"
    ],
    "rows": [
     [
      "Вода",
      "реки, моря, океаны:\n{g:the} Thames, {g:the} Volga\n{g:the} Black Sea, {g:the} Pacific\nТемза, Волга, Чёрное море, Тихий океан",
      "озеро со словом *Lake*:\nLake Baikal\nозеро Байкал"
     ],
     [
      "Горы",
      "горная цепь:\n{g:the} Alps, {g:the} Urals\nАльпы, Урал",
      "одна гора:\nEverest, Mount Elbrus\nЭверест, гора Эльбрус"
     ],
     [
      "Острова",
      "группа островов:\n{g:the} Canary Islands\n{g:the} Bahamas\nКанары, Багамы",
      "один остров:\nSicily, Malta\nСицилия, Мальта"
     ],
     [
      "Суша",
      "пустыня:\n{g:the} Sahara\nСахара",
      "страна, город, континент:\nItaly, Rome, Africa\nИталия, Рим, Африка\nулица, парк:\nOxford Street, Hyde Park\nОксфорд-стрит, Гайд-парк"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "We sailed down Thames.",
    "good": "We sailed down the Thames.",
    "why": "Река — с *the*."
   },
   {
    "bad": "We climbed the Everest.",
    "good": "We climbed Everest.",
    "why": "Одна гора — без артикля."
   },
   {
    "bad": "My brother plays drums.",
    "good": "My brother plays the drums.",
    "why": "Музыкальный инструмент — с *the*."
   }
  ],
  "remember": "Вода и «наборы» (реки, моря, океаны, горные цепи, группы островов) и пустыни → {g:the}. Одно место на суше (страна, город, одна гора, один остров, континент) и *Lake* + название → {r:без артикля}.",
  "note": "Слово *Lake* «съедает» артикль: *Lake Baikal, Lake Geneva*. Со словами River, Sea, Ocean, Desert the остаётся: *the Volga River, the Pacific Ocean, the Sahara Desert*.",
  "examples": [
   {
    "en": "The sun was shining and the sky was blue.",
    "ru": "Светило солнце, и небо было голубым."
   },
   {
    "en": "Last winter we went skiing in the Alps.",
    "ru": "Прошлой зимой мы катались на лыжах в Альпах."
   },
   {
    "en": "We went on a cruise down the Danube from Vienna to Budapest.",
    "ru": "Мы отправились в круиз по Дунаю из Вены в Будапешт."
   },
   {
    "en": "Lake Baikal is the deepest lake in the world.",
    "ru": "Байкал — самое глубокое озеро в мире."
   },
   {
    "en": "My grandad plays the guitar and tells us stories about the Second World War.",
    "ru": "Дедушка играет на гитаре и рассказывает нам о Второй мировой войне."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "the или без артикля?",
   "say": "Выбери, что нужно поставить в пропуск.",
   "hint": "Один на свете, инструмент, река, море, океан → *the*. Страна, город, одна гора, один остров → без артикля.",
   "items": [
    {
     "q": "Last summer we went sailing on ___ Black Sea.",
     "opts": [
      {
       "t": "the",
       "ok": true,
       "why": "Море — с *the*: *the Black Sea*."
      },
      {
       "t": "без артикля",
       "why": "Перед названием моря артикль нужен: *the Black Sea*.",
       "fill": ""
      },
      {
       "t": "a",
       "why": "*a* перед названиями не ставят. Море — с *the*: *the Black Sea*."
      }
     ],
     "retry": {
      "q": "Our ship crossed ___ Atlantic in six days.",
      "opts": [
       {
        "t": "the",
        "ok": true,
        "why": "Океан — с *the*: *the Atlantic*."
       },
       {
        "t": "без артикля",
        "why": "Перед названием океана артикль нужен: *the Atlantic*.",
        "fill": ""
       },
       {
        "t": "an",
        "why": "*an* перед названиями не ставят. Океан — с *the*: *the Atlantic*."
       }
      ]
     }
    },
    {
     "q": "My cousins live in ___ Canada.",
     "opts": [
      {
       "t": "без артикля",
       "ok": true,
       "why": "Страна — без артикля: *in Canada*.",
       "fill": ""
      },
      {
       "t": "the",
       "why": "Перед названием страны артикль не ставят: *in Canada*."
      },
      {
       "t": "a",
       "why": "*a* перед названием страны не ставят: *in Canada*."
      }
     ],
     "retry": {
      "q": "We spent a week in ___ Rome.",
      "opts": [
       {
        "t": "без артикля",
        "ok": true,
        "why": "Город — без артикля: *in Rome*.",
        "fill": ""
       },
       {
        "t": "the",
        "why": "Перед названием города артикль не ставят: *in Rome*."
       },
       {
        "t": "a",
        "why": "*a* перед названием города не ставят: *in Rome*."
       }
      ]
     }
    },
    {
     "q": "Have you ever looked at ___ moon through a telescope?",
     "opts": [
      {
       "t": "the",
       "ok": true,
       "why": "Луна одна на свете — *the moon*."
      },
      {
       "t": "без артикля",
       "why": "Без артикля нельзя: луна одна на свете — *the moon*.",
       "fill": ""
      },
      {
       "t": "a",
       "why": "*a* — «какая-то одна из многих», а луна у нас одна: *the moon*."
      }
     ],
     "retry": {
      "q": "Don't look straight at ___ sun!",
      "opts": [
       {
        "t": "the",
        "ok": true,
        "why": "Солнце одно на свете — *the sun*."
       },
       {
        "t": "без артикля",
        "why": "Без артикля нельзя: солнце одно на свете — *the sun*.",
        "fill": ""
       },
       {
        "t": "a",
        "why": "*a* — «какое-то одно из многих», а солнце у нас одно: *the sun*."
       }
      ]
     }
    },
    {
     "q": "My little brother is learning to play ___ drums.",
     "opts": [
      {
       "t": "the",
       "ok": true,
       "why": "Музыкальный инструмент — с *the*: *play the drums*."
      },
      {
       "t": "без артикля",
       "why": "Перед музыкальным инструментом нужен *the*: *play the drums*.",
       "fill": ""
      },
      {
       "t": "a",
       "why": "После *play* инструмент идёт с *the*, а не с a: *play the drums*."
      }
     ],
     "retry": {
      "q": "Can you play ___ flute?",
      "opts": [
       {
        "t": "the",
        "ok": true,
        "why": "Музыкальный инструмент — с *the*: *play the flute*."
       },
       {
        "t": "без артикля",
        "why": "Перед музыкальным инструментом нужен *the*: *play the flute*.",
        "fill": ""
       },
       {
        "t": "a",
        "why": "После *play* инструмент идёт с *the*, а не с a: *play the flute*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "С the или без?",
   "say": "Разложи названия по столбикам.",
   "hint": "Река, море, океан, горная цепь, группа островов, пустыня → *the*. Одна гора, один остров, страна, город, континент, Lake… → без артикля.",
   "items": [
    {
     "cols": [
      "С the",
      "Без артикля"
     ],
     "cards": [
      {
       "t": "Volga (река)",
       "c": 0,
       "why": "Река — с the: *the Volga*."
      },
      {
       "t": "Sahara (пустыня)",
       "c": 0,
       "why": "Пустыня — с the: *the Sahara*."
      },
      {
       "t": "Bahamas (острова)",
       "c": 0,
       "why": "Группа островов — с the: *the Bahamas*."
      },
      {
       "t": "Africa (континент)",
       "c": 1,
       "why": "Континент — без артикля: *Africa*."
      },
      {
       "t": "Mount Elbrus (гора)",
       "c": 1,
       "why": "Одна гора — без артикля: *Mount Elbrus*."
      },
      {
       "t": "Lake Ladoga (озеро)",
       "c": 1,
       "why": "Со словом Lake — без артикля: *Lake Ladoga*."
      }
     ],
     "why": "Вода, горные цепи, группы островов, пустыни → *the*. Одно место на суше и Lake + название → без артикля.",
     "retry": {
      "cols": [
       "С the",
       "Без артикля"
      ],
      "cards": [
       {
        "t": "Thames (река)",
        "c": 0,
        "why": "Река — с the: *the Thames*."
       },
       {
        "t": "Pacific (океан)",
        "c": 0,
        "why": "Океан — с the: *the Pacific*."
       },
       {
        "t": "Urals (горы)",
        "c": 0,
        "why": "Горная цепь — с the: *the Urals*."
       },
       {
        "t": "Sicily (остров)",
        "c": 1,
        "why": "Один остров — без артикля: *Sicily*."
       },
       {
        "t": "Hyde Park (парк)",
        "c": 1,
        "why": "Парк — без артикля: *Hyde Park*."
       },
       {
        "t": "Europe (континент)",
        "c": 1,
        "why": "Континент — без артикля: *Europe*."
       }
      ],
      "why": "Вода, горные цепи, группы островов, пустыни → *the*. Одно место на суше → без артикля."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши название",
   "say": "Впиши слова из скобок — с the или без него.",
   "hint": "Горная цепь, историческое событие → *the*. Одна гора, один остров → без артикля.",
   "items": [
    {
     "q": "On the way to Siberia our plane flew over ___ (Urals).",
     "answers": [
      "the Urals",
      "the Ural Mountains"
     ],
     "why": "Горная цепь — с *the*: *the Urals*.",
     "wrong": [
      {
       "a": [
        "Urals"
       ],
       "why": "Без артикля нельзя: Урал — горная цепь, нужно *the Urals*."
      },
      {
       "a": [
        "a Urals"
       ],
       "why": "*a* перед названиями не ставят. Горная цепь — *the Urals*."
      }
     ],
     "other": "Впиши Urals — подумай, нужен ли артикль.",
     "retry": {
      "q": "Last winter we went skiing in ___ (Alps).",
      "answers": [
       "the Alps"
      ],
      "why": "Горная цепь — с *the*: *the Alps*.",
      "wrong": [
       {
        "a": [
         "Alps"
        ],
        "why": "Без артикля нельзя: Альпы — горная цепь, нужно *the Alps*."
       },
       {
        "a": [
         "an Alps"
        ],
        "why": "*an* перед названиями не ставят. Горная цепь — *the Alps*."
       }
      ],
      "other": "Впиши Alps — подумай, нужен ли артикль."
     }
    },
    {
     "q": "Have you ever climbed ___ (Mount Elbrus)?",
     "answers": [
      "Mount Elbrus",
      "Elbrus"
     ],
     "why": "Одна гора — без артикля: *Mount Elbrus*.",
     "wrong": [
      {
       "a": [
        "the Mount Elbrus"
       ],
       "why": "Одна гора — без артикля: *Mount Elbrus*. *the* — для горной цепи (the Alps)."
      }
     ],
     "other": "Впиши Mount Elbrus — подумай, нужен ли артикль.",
     "retry": {
      "q": "Next summer we want to visit ___ (Sicily).",
      "answers": [
       "Sicily"
      ],
      "why": "Один остров — без артикля: *Sicily*.",
      "wrong": [
       {
        "a": [
         "the Sicily"
        ],
        "why": "Один остров — без артикля: *Sicily*. *the* — для группы островов (the Canary Islands)."
       }
      ],
      "other": "Впиши Sicily — подумай, нужен ли артикль."
     }
    },
    {
     "q": "My grandad often tells us about ___ (Second World War).",
     "answers": [
      "the Second World War"
     ],
     "why": "Историческое событие — с *the*: *the Second World War*.",
     "wrong": [
      {
       "a": [
        "Second World War"
       ],
       "why": "Перед историческим событием нужен *the*: *the Second World War*."
      },
      {
       "a": [
        "a Second World War"
       ],
       "why": "*a* тут не подходит: событие одно, известное всем — *the Second World War*."
      }
     ],
     "other": "Впиши Second World War — подумай, нужен ли артикль.",
     "retry": {
      "q": "In our history lesson we learnt about ___ (French Revolution).",
      "answers": [
       "the French Revolution"
      ],
      "why": "Историческое событие — с *the*: *the French Revolution*.",
      "wrong": [
       {
        "a": [
         "French Revolution"
        ],
        "why": "Перед историческим событием нужен *the*: *the French Revolution*."
       },
       {
        "a": [
         "a French Revolution"
        ],
        "why": "*a* тут не подходит: событие одно, известное всем — *the French Revolution*."
       }
      ],
      "other": "Впиши French Revolution — подумай, нужен ли артикль."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В турагентстве",
   "hint": "Группа островов, горная цепь, река, луна, инструмент → *the*. Один остров, Lake + название → без артикля («—»).",
   "items": [
    {
     "names": [
      "Kate",
      "Mr Hill"
     ],
     "scene": "Кейт выбирает, куда поехать летом. Мистер Хилл — турагент.",
     "lines": [
      {
       "who": 0,
       "t": "Hello! We'd like a holiday somewhere warm this summer."
      },
      {
       "who": 1,
       "t": "How about a cruise around ___ Canary Islands?",
       "opts": [
        {
         "t": "the",
         "ok": true,
         "why": "Группа островов — с *the*: *the Canary Islands*."
        },
        {
         "t": "—",
         "why": "Без артикля нельзя: это группа островов — *the Canary Islands*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Hmm, my dad gets seasick. And he loves mountains. He always talks about ___ Alps.",
       "opts": [
        {
         "t": "the",
         "ok": true,
         "why": "Горная цепь — с *the*: *the Alps*."
        },
        {
         "t": "—",
         "why": "Без артикля нельзя: Альпы — горная цепь, *the Alps*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Then there's a lovely hotel near ___ Lake Geneva, with a view of the mountains.",
       "opts": [
        {
         "t": "—",
         "ok": true,
         "why": "Со словом Lake артикль не ставят: *Lake Geneva*."
        },
        {
         "t": "the",
         "why": "Со словом Lake артикль не ставят: *Lake Geneva*, без the."
        }
       ]
      },
      {
       "who": 0,
       "t": "Perfect! At night we can watch ___ moon over the water.",
       "opts": [
        {
         "t": "the",
         "ok": true,
         "why": "Луна одна на свете — *the moon*."
        },
        {
         "t": "a",
         "why": "Луна у нас одна, поэтому *the moon*, а не a moon."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great. I'll book it for you."
      }
     ],
     "why": "the Canary Islands — группа островов, the Alps — горная цепь, the moon — одна на свете; Lake Geneva — со словом Lake без артикля.",
     "retry": {
      "names": [
       "Dan",
       "Ms Reed"
      ],
      "scene": "Дэн выбирает поездку для своей семьи. Мисс Рид — турагент.",
      "lines": [
       {
        "who": 0,
        "t": "Hi! We want to go somewhere hot and sunny."
       },
       {
        "who": 1,
        "t": "What about a trip to ___ Sahara?",
        "opts": [
         {
          "t": "the",
          "ok": true,
          "why": "Пустыня — с *the*: *the Sahara*."
         },
         {
          "t": "—",
          "why": "Без артикля нельзя: это пустыня — *the Sahara*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Too hot for my little sister! Maybe an island, like ___ Malta?",
        "opts": [
         {
          "t": "—",
          "ok": true,
          "why": "Один остров — без артикля: *Malta*."
         },
         {
          "t": "the",
          "why": "Один остров — без артикля: *Malta*, без the."
         }
        ]
       },
       {
        "who": 1,
        "t": "Good idea. Or you could go on a boat trip down ___ Nile in Egypt.",
        "opts": [
         {
          "t": "the",
          "ok": true,
          "why": "Река — с *the*: *the Nile*."
         },
         {
          "t": "—",
          "why": "Без артикля нельзя: Нил — река, *the Nile*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! And in the evenings I can play ___ guitar on the boat!",
        "opts": [
         {
          "t": "the",
          "ok": true,
          "why": "Музыкальный инструмент — с *the*: *play the guitar*."
         },
         {
          "t": "a",
          "why": "После *play* инструмент идёт с *the*: *play the guitar*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Sounds like a perfect holiday!"
       }
      ],
      "why": "the Sahara — пустыня, the Nile — река, the guitar — инструмент; Malta — один остров, без артикля."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где спрятался the?",
   "hint": "the нужен перед тем, что одно на свете, перед инструментами, событиями, группами островов, реками.",
   "items": [
    {
     "task": "Из рассказа убрали все *the*. Нажми на слова, перед которыми он нужен.",
     "text": "Last July we sailed around Canary Islands near Africa. Every day sun was hot and sky was clear. We visited Tenerife and climbed Mount Teide. Every evening Dad played guitar on deck.",
     "ok": [
      5,
      11,
      15,
      29
     ],
     "notes": {
      "8": "Континент — без артикля: *Africa*.",
      "20": "Один остров — без артикля: *Tenerife*.",
      "23": "Одна гора — без артикля: *Mount Teide*."
     },
     "why": "*the Canary Islands* — группа островов, *the sun* и *the sky* — одни на свете, *the guitar* — инструмент.",
     "retry": {
      "task": "Из рассказа убрали все *the*. Нажми на слова, перед которыми он нужен.",
      "text": "Our class went on a boat trip down Volga. We stopped in Kazan and Samara. At night moon was huge and bright. Our guide told us stories about Second World War, and Anna played violin.",
      "ok": [
       8,
       17,
       28,
       34
      ],
      "notes": {
       "12": "Город — без артикля: *Kazan*, *Samara*."
      },
      "why": "*the Volga* — река, *the moon* — одна на свете, *the Second World War* — историческое событие, *the violin* — инструмент."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении пропущен артикль. Нажми на слово, перед которым он нужен, и впиши его вместе с артиклем.",
   "hint": "Море, океан, инструмент — с *the*.",
   "items": [
    {
     "s": "Last year we went sailing on Mediterranean with our friends.",
     "bad": 6,
     "fix": [
      "the Mediterranean",
      "the Mediterranean Sea"
     ],
     "why": "Море — с *the*: *the Mediterranean*.",
     "wrong": [
      {
       "a": [
        "Mediterranean Sea",
        "a Mediterranean"
       ],
       "why": "Перед названием моря нужен *the*: *the Mediterranean*."
      }
     ],
     "pick": {
      "0": "*last year* — без артикля, это верно. Ошибка — в названии моря."
     },
     "retry": {
      "s": "From our hotel window we could see Pacific Ocean.",
      "bad": 7,
      "fix": [
       "the Pacific"
      ],
      "why": "Океан — с *the*: *the Pacific Ocean*.",
      "wrong": [
       {
        "a": [
         "a Pacific"
        ],
        "why": "Перед названием океана нужен *the*: *the Pacific Ocean*."
       }
      ],
      "pick": {
       "0": "*From* на месте. Ошибка — в названии океана: перед ним нужен the."
      }
     }
    },
    {
     "s": "Ben's brother plays piano really well.",
     "bad": 3,
     "fix": [
      "the piano"
     ],
     "why": "Музыкальный инструмент — с *the*: *plays the piano*.",
     "wrong": [
      {
       "a": [
        "a piano"
       ],
       "why": "После *play* инструмент идёт с *the*: *plays the piano*."
      }
     ],
     "pick": {
      "0": "*Ben's* — имя с 's, артикль перед ним не нужен. Ошибка — в инструменте."
     },
     "retry": {
      "s": "Can your sister play saxophone?",
      "bad": 4,
      "fix": [
       "the saxophone"
      ],
      "why": "Музыкальный инструмент — с *the*: *play the saxophone*.",
      "wrong": [
       {
        "a": [
         "a saxophone"
        ],
        "why": "После *play* инструмент идёт с *the*: *play the saxophone*."
       }
      ],
      "pick": {
       "0": "*Can* на месте. Ошибка — в инструменте: перед ним нужен the."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Вспомни, перед чем the не ставят: страна, город, континент, один остров, одна гора.",
   "items": [
    {
     "q": "Какое сочетание составлено неверно?",
     "cards": [
      {
       "t": "the Africa",
       "ok": true,
       "why": "Континент — без артикля: *Africa*. Эта карточка лишняя."
      },
      {
       "t": "the moon",
       "why": "Луна одна на свете — с the. Верно."
      },
      {
       "t": "the guitar",
       "why": "Инструмент — с the. Верно."
      },
      {
       "t": "the Alps",
       "why": "Горная цепь — с the. Верно."
      },
      {
       "t": "the French Revolution",
       "why": "Историческое событие — с the. Верно."
      }
     ],
     "why": "Континенты, страны, города пишутся без артикля: *Africa*.",
     "retry": {
      "q": "Какое сочетание составлено неверно?",
      "cards": [
       {
        "t": "the Malta",
        "ok": true,
        "why": "Один остров — без артикля: *Malta*. Эта карточка лишняя."
       },
       {
        "t": "the sky",
        "why": "Небо одно — с the. Верно."
       },
       {
        "t": "the violin",
        "why": "Инструмент — с the. Верно."
       },
       {
        "t": "the Atlantic",
        "why": "Океан — с the. Верно."
       },
       {
        "t": "the Second World War",
        "why": "Историческое событие — с the. Верно."
       }
      ],
      "why": "Один остров пишется без артикля: *Malta*. С the — группа островов (the Canary Islands)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расставь артикли",
   "say": "Перепиши предложение целиком.",
   "hint": "Горная цепь, группа островов, река, солнце, луна → *the*. Город, один остров, Lake + название → без артикля.",
   "items": [
    {
     "src": "We flew over Alps and landed in Milan.",
     "task": "Поставь *the* там, где он нужен.",
     "answers": [
      "We flew over the Alps and landed in Milan."
     ],
     "why": "*the Alps* — горная цепь; *Milan* — город, без артикля.",
     "wrong": [
      {
       "a": [
        "We flew over the Alps and landed in the Milan."
       ],
       "why": "Перед городом артикль не нужен: *in Milan*."
      },
      {
       "a": [
        "We flew over Alps and landed in the Milan."
       ],
       "why": "Наоборот: горная цепь — *the Alps*, город — без артикля."
      }
     ],
     "other": "Одно название — горная цепь, другое — город.",
     "retry": {
      "src": "Our ship sailed from Malta to Canary Islands.",
      "task": "Поставь *the* там, где он нужен.",
      "answers": [
       "Our ship sailed from Malta to the Canary Islands."
      ],
      "why": "*the Canary Islands* — группа островов; *Malta* — один остров, без артикля.",
      "wrong": [
       {
        "a": [
         "Our ship sailed from the Malta to the Canary Islands."
        ],
        "why": "Один остров — без артикля: *from Malta*."
       },
       {
        "a": [
         "Our ship sailed from the Malta to Canary Islands."
        ],
        "why": "Наоборот: один остров — *Malta*, группа островов — *the Canary Islands*."
       }
      ],
      "other": "Одно название — один остров, другое — группа островов."
     }
    },
    {
     "src": "Sun was shining when we arrived at Lake Geneva.",
     "task": "Поставь *the* там, где он нужен.",
     "answers": [
      "The sun was shining when we arrived at Lake Geneva."
     ],
     "why": "*The sun* — одно на свете; *Lake Geneva* — со словом Lake без артикля.",
     "wrong": [
      {
       "a": [
        "The sun was shining when we arrived at the Lake Geneva."
       ],
       "why": "Со словом Lake артикль не ставят: *at Lake Geneva*."
      },
      {
       "a": [
        "Sun was shining when we arrived at the Lake Geneva."
       ],
       "why": "Наоборот: *the sun* — одно на свете, а *Lake Geneva* — без артикля."
      }
     ],
     "other": "Одно слово — то, что одно на свете, другое — озеро со словом Lake.",
     "retry": {
      "src": "Moon was bright over Volga that night.",
      "task": "Поставь *the* там, где он нужен.",
      "answers": [
       "The moon was bright over the Volga that night."
      ],
      "why": "*The moon* — одна на свете; *the Volga* — река.",
      "wrong": [
       {
        "a": [
         "The moon was bright over Volga that night."
        ],
        "why": "Река — тоже с the: *over the Volga*."
       },
       {
        "a": [
         "Moon was bright over the Volga that night."
        ],
        "why": "Луна одна на свете — *The moon*."
       }
      ],
      "other": "the нужен в двух местах."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь каждое название: что это — река, гора, озеро, остров, страна?",
   "items": [
    {
     "q": "Правильно ли употреблён артикль?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "We went skiing in the Alps.",
       "ok": true,
       "why": "Всё верно: горная цепь — *the Alps*.",
       "brief": "Горная цепь — с the."
      },
      {
       "s": "The Lake Baikal is in Siberia.",
       "ok": false,
       "why": "Со словом Lake артикль не ставят: *Lake Baikal is in Siberia*.",
       "brief": "Lake + название — без the."
      },
      {
       "s": "My sister plays the flute in the school orchestra.",
       "ok": true,
       "why": "Всё верно: инструмент — *the flute*.",
       "brief": "Инструмент — с the."
      },
      {
       "s": "Columbus sailed across Atlantic in 1492.",
       "ok": false,
       "why": "Океан — с the: *across the Atlantic*.",
       "brief": "Океан — с the."
      },
      {
       "s": "The Everest is the highest mountain in the world.",
       "ok": false,
       "why": "Одна гора — без артикля: *Everest is the highest mountain…*",
       "brief": "Одна гора — без the."
      },
      {
       "s": "The sun rises in the east.",
       "ok": true,
       "why": "Всё верно: солнце одно на свете — *the sun*.",
       "brief": "Одно на свете — с the."
      }
     ],
     "why": "Горные цепи, океаны, инструменты, солнце → *the*. Одна гора, Lake + название → без артикля.",
     "retry": {
      "q": "Правильно ли употреблён артикль?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "The Sahara is a hot desert.",
        "ok": true,
        "why": "Всё верно: пустыня — *the Sahara*.",
        "brief": "Пустыня — с the."
       },
       {
        "s": "We spent a week in the Italy.",
        "ok": false,
        "why": "Страна — без артикля: *in Italy*.",
        "brief": "Страна — без the."
       },
       {
        "s": "Can you play the piano?",
        "ok": true,
        "why": "Всё верно: инструмент — *the piano*.",
        "brief": "Инструмент — с the."
       },
       {
        "s": "Volga is the longest river in Europe.",
        "ok": false,
        "why": "Река — с the: *The Volga is the longest river…*",
        "brief": "Река — с the."
       },
       {
        "s": "Have you ever been to Hyde Park?",
        "ok": true,
        "why": "Всё верно: парк — без артикля, *Hyde Park*.",
        "brief": "Парк — без артикля."
       },
       {
        "s": "Look at moon! It's so big tonight.",
        "ok": false,
        "why": "Луна одна на свете — *Look at the moon!*",
        "brief": "Одно на свете — с the."
       }
      ],
      "why": "Пустыни, реки, инструменты, луна → *the*. Страны, парки → без артикля."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Горная цепь и музыкальный инструмент — с *the*.",
   "items": [
    {
     "ru": "Прошлой зимой мы катались на лыжах в Альпах.",
     "words": [
      "Last",
      "winter",
      "we",
      "went",
      "skiing",
      "in",
      "the",
      "Alps"
     ],
     "extra": [
      "a"
     ],
     "answer": "Last winter we went skiing in the Alps.",
     "alt": [
      "We went skiing in the Alps last winter."
     ],
     "why": "Горная цепь — с *the*: *the Alps*.",
     "extraWhy": {
      "a": "Перед названием горной цепи — *the*, а не a: *the Alps*."
     },
     "wrong": [],
     "other": "Начни с Last winter we went skiing…",
     "retry": {
      "ru": "Летом мы ходили в поход по Уралу.",
      "words": [
       "In",
       "summer",
       "we",
       "went",
       "hiking",
       "in",
       "the",
       "Urals"
      ],
      "extra": [
       "a"
      ],
      "answer": "In summer we went hiking in the Urals.",
      "alt": [
       "We went hiking in the Urals in summer."
      ],
      "why": "Горная цепь — с *the*: *the Urals*.",
      "extraWhy": {
       "a": "Перед названием горной цепи — *the*, а не a: *the Urals*."
      },
      "wrong": [],
      "other": "Начни с In summer we went hiking…"
     }
    },
    {
     "ru": "Мой дедушка играет на скрипке.",
     "words": [
      "My",
      "grandad",
      "plays",
      "the",
      "violin"
     ],
     "extra": [
      "a"
     ],
     "answer": "My grandad plays the violin.",
     "why": "Музыкальный инструмент — с *the*: *plays the violin*.",
     "extraWhy": {
      "a": "После *play* инструмент идёт с *the*: *plays the violin*."
     },
     "wrong": [],
     "retry": {
      "ru": "Моя сестра учится играть на флейте.",
      "words": [
       "My",
       "sister",
       "is",
       "learning",
       "to",
       "play",
       "the",
       "flute"
      ],
      "extra": [
       "a"
      ],
      "answer": "My sister is learning to play the flute.",
      "why": "Музыкальный инструмент — с *the*: *play the flute*.",
      "extraWhy": {
       "a": "После *play* инструмент идёт с *the*: *play the flute*."
      },
      "wrong": []
     }
    }
   ]
  }
 ]
};
