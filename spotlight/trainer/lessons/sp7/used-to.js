/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-used-to",
 "grade": 7,
 "group": "10+",
 "module": "Module 2 · Tale time",
 "topic": "used to",
 "title": "used to: что было раньше, а теперь нет",
 "video": "10+/10+/Used to + infinitive + vanished things/14.08 Used to + infinitive + vanished things.mp4",
 "memo": {
  "rule": "{b:used to} + глагол — так говорим о том, что *было раньше, а теперь нет*: о привычках и регулярных действиях в прошлом и о том, каким всё было. По-русски — «раньше…».",
  "table": {
   "head": [
    "",
    "Раньше",
    "А теперь"
   ],
   "rows": [
    [
     "*привычка*\nделал регулярно",
     "I {b:used to} *read* comics every day.\nРаньше я каждый день читал комиксы.",
     "Now I read novels.\nТеперь я читаю романы."
    ],
    [
     "*состояние*\nбыло так",
     "He {b:used to} *live* in Spain.\nРаньше он жил в Испании.",
     "Now he lives in Germany.\nТеперь он живёт в Германии."
    ],
    [
     "*состояние*\nбыло так",
     "There {b:used to} *be* a cinema here.\nРаньше здесь был кинотеатр.",
     "Now it's a café.\nТеперь здесь кафе."
    ]
   ]
  },
  "tables": [
   {
    "title": "Одна форма для всех",
    "head": [
     "Кто",
     "used to + глагол"
    ],
    "rows": [
     [
      "I / you / we / they",
      "{b:used to} *play*\nраньше играл(и)"
     ],
     [
      "he / she / it",
      "{b:used to} *play*\nраньше играл(а)"
     ],
     [
      "there",
      "there {b:used to} *be*\nраньше был(а, и)"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I use to play chess.",
    "good": "I used to play chess.",
    "why": "Всегда used — с d на конце."
   },
   {
    "bad": "She used to lives here.",
    "good": "She used to live here.",
    "why": "После used to — начальная форма."
   },
   {
    "bad": "He used to playing football.",
    "good": "He used to play football.",
    "why": "После to — начальная форма, без -ing."
   }
  ],
  "remember": "{b:used to} — одна форма для всех: I, he, she, they {b:used to} play. После него — глагол *в начальной форме*.",
  "note": "О привычках в прошлом можно сказать и в Past Simple, смысл почти тот же: I {b:used to spend} / I spent every summer at the seaside.",
  "examples": [
   {
    "en": "My grandad used to tell me fairy tales every evening.",
    "ru": "Раньше дедушка каждый вечер рассказывал мне сказки."
   },
   {
    "en": "There used to be a castle on this hill.",
    "ru": "Раньше на этом холме стоял замок."
   },
   {
    "en": "I used to be scared of the dark.",
    "ru": "Раньше я боялся темноты."
   },
   {
    "en": "We used to live in a small village.",
    "ru": "Раньше мы жили в маленькой деревне."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Форма одна: used to (с d). После неё — глагол в начальной форме.",
   "items": [
    {
     "q": "When I was five, I ___ believe in dragons.",
     "opts": [
      {
       "t": "used to",
       "ok": true,
       "why": "Раньше верил, а теперь нет — *used to* + believe."
      },
      {
       "t": "use to",
       "why": "Пишется всегда с d: *used to*."
      },
      {
       "t": "usually",
       "why": "usually — «обычно»; с ним глагол стоял бы в прошедшей форме (usually believed). А здесь «раньше, а теперь нет» — *used to*."
      }
     ],
     "retry": {
      "q": "When Dad was a boy, he ___ climb trees.",
      "opts": [
       {
        "t": "used to",
        "ok": true,
        "why": "Раньше лазил, а теперь нет — *used to* + climb."
       },
       {
        "t": "use to",
        "why": "Пишется всегда с d: *used to*."
       },
       {
        "t": "usually",
        "why": "usually — «обычно»; с ним глагол стоял бы в прошедшей форме (usually climbed). А здесь «раньше, а теперь нет» — *used to*."
       }
      ]
     }
    },
    {
     "q": "My granny used to ___ us stories about witches.",
     "opts": [
      {
       "t": "tell",
       "ok": true,
       "why": "После used to — начальная форма: *tell*."
      },
      {
       "t": "told",
       "why": "После used to — начальная форма, не прошедшая: *tell*."
      },
      {
       "t": "telling",
       "why": "После to — начальная форма, без -ing: *tell*."
      }
     ],
     "retry": {
      "q": "Our teacher used to ___ us funny poems.",
      "opts": [
       {
        "t": "read",
        "ok": true,
        "why": "После used to — начальная форма: *read*."
       },
       {
        "t": "reading",
        "why": "После to — начальная форма, без -ing: *read*."
       },
       {
        "t": "reads",
        "why": "После used to — начальная форма, без -s: *read*."
       }
      ]
     }
    },
    {
     "q": "There ___ be a big old tree in our garden.",
     "opts": [
      {
       "t": "used to",
       "ok": true,
       "why": "Раньше было дерево, а теперь нет — There *used to* be."
      },
      {
       "t": "use to",
       "why": "Пишется всегда с d: *used to*."
      },
      {
       "t": "used",
       "why": "Без to нельзя: There *used to* be."
      }
     ],
     "retry": {
      "q": "There ___ be a toy shop in this street.",
      "opts": [
       {
        "t": "used to",
        "ok": true,
        "why": "Раньше был магазин, а теперь нет — There *used to* be."
       },
       {
        "t": "used",
        "why": "Без to нельзя: There *used to* be."
       },
       {
        "t": "use to",
        "why": "Пишется всегда с d: *used to*."
       }
      ]
     }
    },
    {
     "q": "Jim ___ to school by bus, but now he walks.",
     "opts": [
      {
       "t": "used to go",
       "ok": true,
       "why": "used to + начальная форма *go*: раньше ездил, а теперь ходит пешком."
      },
      {
       "t": "use to go",
       "why": "Пишется всегда с d: *used to go*."
      },
      {
       "t": "used to went",
       "why": "После used to — начальная форма: *go*, а не went."
      }
     ],
     "retry": {
      "q": "Sue ___ glasses, but now she wears contact lenses.",
      "opts": [
       {
        "t": "used to wear",
        "ok": true,
        "why": "used to + начальная форма *wear*: раньше носила, а теперь нет."
       },
       {
        "t": "used to wore",
        "why": "После used to — начальная форма: *wear*, а не wore."
       },
       {
        "t": "use to wear",
        "why": "Пишется всегда с d: *used to wear*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Раньше и теперь",
   "say": "Соедини, как было раньше, с тем, как стало теперь.",
   "hint": "used to — так было раньше. Now — как сейчас. Ищи пару по смыслу.",
   "items": [
    {
     "pairs": [
      {
       "l": "Ann used to have long hair.",
       "r": "Now it's short.",
       "why": "Раньше длинные волосы — теперь *короткие*."
      },
      {
       "l": "There used to be a cinema in our street.",
       "r": "Now there's a supermarket.",
       "why": "Раньше на улице был кинотеатр — теперь *супермаркет*."
      },
      {
       "l": "My dad used to play the guitar.",
       "r": "Now he plays the piano.",
       "why": "Раньше гитара — теперь *пианино*."
      },
      {
       "l": "We used to live in a flat.",
       "r": "Now we live in a house.",
       "why": "Раньше квартира — теперь *дом*."
      },
      {
       "l": "Tom used to be afraid of dogs.",
       "r": "Now he's got a puppy!",
       "why": "Раньше боялся собак — теперь у него *щенок*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Kate used to have short hair.",
        "r": "Now it's very long.",
        "why": "Раньше короткие волосы — теперь *длинные*."
       },
       {
        "l": "There used to be a lake here.",
        "r": "Now there's a car park.",
        "why": "Раньше было озеро — теперь *парковка*."
       },
       {
        "l": "Grandad used to ride a horse.",
        "r": "Now he drives a car.",
        "why": "Раньше лошадь — теперь *машина*."
       },
       {
        "l": "We used to go to school on foot.",
        "r": "Now we take the bus.",
        "why": "Раньше пешком — теперь *на автобусе*."
       },
       {
        "l": "Max used to hate vegetables.",
        "r": "Now he loves salads!",
        "why": "Раньше не любил овощи — теперь *любит салаты*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раньше было не так",
   "say": "Впиши used to и глагол из скобок.",
   "hint": "used to + начальная форма глагола. Форма одна для всех.",
   "items": [
    {
     "q": "My mum ___ (work) in a bookshop. Now she's a teacher.",
     "answers": [
      "used to work"
     ],
     "why": "Раньше работала, а теперь нет — *used to work*.",
     "wrong": [
      {
       "a": [
        "worked"
       ],
       "why": "Так тоже можно сказать (Past Simple), но в этом задании нужен used to: *used to work*."
      },
      {
       "a": [
        "use to work"
       ],
       "why": "Пишется всегда с d: *used to work*."
      },
      {
       "a": [
        "used to worked",
        "used to works",
        "used work",
        "used to working"
       ],
       "why": "used to + начальная форма: *used to work*."
      }
     ],
     "other": "Напиши used to и глагол work.",
     "retry": {
      "q": "Mr Lee ___ (sell) newspapers. Now he has a café.",
      "answers": [
       "used to sell"
      ],
      "why": "Раньше продавал, а теперь нет — *used to sell*.",
      "wrong": [
       {
        "a": [
         "sold"
        ],
        "why": "Так тоже можно сказать (Past Simple), но в этом задании нужен used to: *used to sell*."
       },
       {
        "a": [
         "use to sell"
        ],
        "why": "Пишется всегда с d: *used to sell*."
       },
       {
        "a": [
         "used to sold",
         "used to sells",
         "used sell",
         "used to selling"
        ],
        "why": "used to + начальная форма: *used to sell*."
       }
      ],
      "other": "Напиши used to и глагол sell."
     }
    },
    {
     "q": "When I was little, I ___ (have) a pet rabbit.",
     "answers": [
      "used to have"
     ],
     "why": "Раньше был кролик, а теперь нет — *used to have*.",
     "wrong": [
      {
       "a": [
        "had"
       ],
       "why": "Так тоже можно сказать (Past Simple), но в этом задании нужен used to: *used to have*."
      },
      {
       "a": [
        "use to have"
       ],
       "why": "Пишется всегда с d: *used to have*."
      },
      {
       "a": [
        "used to had",
        "used to has",
        "used have"
       ],
       "why": "used to + начальная форма: *used to have*."
      }
     ],
     "other": "Напиши used to и глагол have.",
     "retry": {
      "q": "When we were younger, we ___ (go) camping every summer.",
      "answers": [
       "used to go"
      ],
      "why": "Раньше каждое лето ездили — *used to go*.",
      "wrong": [
       {
        "a": [
         "went"
        ],
        "why": "Так тоже можно сказать (Past Simple), но в этом задании нужен used to: *used to go*."
       },
       {
        "a": [
         "use to go"
        ],
        "why": "Пишется всегда с d: *used to go*."
       },
       {
        "a": [
         "used to went",
         "used to goes",
         "used go"
        ],
        "why": "used to + начальная форма: *used to go*."
       }
      ],
      "other": "Напиши used to и глагол go."
     }
    },
    {
     "q": "There ___ (be) a big park here, but now there are new flats.",
     "answers": [
      "used to be"
     ],
     "why": "Раньше был парк, а теперь нет — There *used to be*.",
     "wrong": [
      {
       "a": [
        "was"
       ],
       "why": "Так тоже можно сказать (Past Simple), но в этом задании нужен used to: *used to be*."
      },
      {
       "a": [
        "use to be"
       ],
       "why": "Пишется всегда с d: *used to be*."
      },
      {
       "a": [
        "used to was",
        "used to is",
        "used to were",
        "used be"
       ],
       "why": "После used to — начальная форма *be*."
      }
     ],
     "other": "Напиши used to и глагол be.",
     "retry": {
      "q": "There ___ (be) an old mill by the river. It isn't there now.",
      "answers": [
       "used to be"
      ],
      "why": "Раньше была мельница, а теперь нет — There *used to be*.",
      "wrong": [
       {
        "a": [
         "was"
        ],
        "why": "Так тоже можно сказать (Past Simple), но в этом задании нужен used to: *used to be*."
       },
       {
        "a": [
         "use to be"
        ],
        "why": "Пишется всегда с d: *used to be*."
       },
       {
        "a": [
         "used to was",
         "used to is",
         "used to were",
         "used be"
        ],
        "why": "После used to — начальная форма *be*."
       }
      ],
      "other": "Напиши used to и глагол be."
     }
    },
    {
     "q": "My brother ___ (watch) cartoons every morning. Now he plays computer games.",
     "answers": [
      "used to watch"
     ],
     "why": "Раньше каждое утро смотрел — *used to watch*.",
     "wrong": [
      {
       "a": [
        "watched"
       ],
       "why": "Так тоже можно сказать (Past Simple), но в этом задании нужен used to: *used to watch*."
      },
      {
       "a": [
        "use to watch"
       ],
       "why": "Пишется всегда с d: *used to watch*."
      },
      {
       "a": [
        "used to watched",
        "used to watches",
        "used watch",
        "used to watching"
       ],
       "why": "used to + начальная форма: *used to watch*."
      }
     ],
     "other": "Напиши used to и глагол watch.",
     "retry": {
      "q": "Lucy ___ (dance) ballet every Saturday. Now she plays tennis.",
      "answers": [
       "used to dance"
      ],
      "why": "Раньше каждую субботу занималась балетом — *used to dance*.",
      "wrong": [
       {
        "a": [
         "danced"
        ],
        "why": "Так тоже можно сказать (Past Simple), но в этом задании нужен used to: *used to dance*."
       },
       {
        "a": [
         "use to dance"
        ],
        "why": "Пишется всегда с d: *used to dance*."
       },
       {
        "a": [
         "used to danced",
         "used to dances",
         "used dance",
         "used to danceing"
        ],
        "why": "used to + начальная форма: *used to dance*."
       }
      ],
      "other": "Напиши used to и глагол dance."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Привычка или состояние?",
   "say": "Нажми на предложение, потом на столбик.",
   "hint": "Привычка — действие, которое повторялось (every day, every summer, often). Состояние — как было: жил, был, имел, любил.",
   "items": [
    {
     "cols": [
      "Привычка: делал(а) регулярно",
      "Состояние: было так"
     ],
     "why": "used to говорит и о повторявшихся действиях (привычках), и о том, каким всё было (состояниях).",
     "cards": [
      {
       "t": "I used to play in the yard every day.",
       "c": 0,
       "why": "every day — действие повторялось: *привычка*."
      },
      {
       "t": "She used to have a pet rabbit.",
       "c": 1,
       "why": "Был кролик — так было: *состояние*."
      },
      {
       "t": "There used to be a castle here.",
       "c": 1,
       "why": "Здесь был замок — так было: *состояние*."
      },
      {
       "t": "We used to go camping every summer.",
       "c": 0,
       "why": "every summer — повторялось: *привычка*."
      },
      {
       "t": "He used to be very shy.",
       "c": 1,
       "why": "Был стеснительным — каким он был: *состояние*."
      },
      {
       "t": "Dad used to cycle to work.",
       "c": 0,
       "why": "Ездил на работу на велосипеде регулярно: *привычка*."
      }
     ],
     "retry": {
      "cols": [
       "Привычка: делал(а) регулярно",
       "Состояние: было так"
      ],
      "why": "used to говорит и о повторявшихся действиях (привычках), и о том, каким всё было (состояниях).",
      "cards": [
       {
        "t": "Mum used to bake bread every Sunday.",
        "c": 0,
        "why": "every Sunday — повторялось: *привычка*."
       },
       {
        "t": "They used to live in Scotland.",
        "c": 1,
        "why": "Жили в Шотландии — так было: *состояние*."
       },
       {
        "t": "There used to be a farm here.",
        "c": 1,
        "why": "Здесь была ферма — так было: *состояние*."
       },
       {
        "t": "I used to read comics in bed.",
        "c": 0,
        "why": "Читал регулярно: *привычка*."
       },
       {
        "t": "Our dog used to be very fat.",
        "c": 1,
        "why": "Был толстым — каким он был: *состояние*."
       },
       {
        "t": "We used to visit Granny on Saturdays.",
        "c": 0,
        "why": "on Saturdays — повторялось: *привычка*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Проверяй две вещи: used с d на конце, а после used to — глагол в начальной форме.",
   "items": [
    {
     "task": "Нажми на все слова с ошибкой.",
     "text": "My grandad used to live in a tiny village. He use to walk five kilometres to school. His family used to has a horse. In the evenings they used to listened to the radio. Now Grandad loves his smartphone!",
     "ok": [
      10,
      21,
      30
     ],
     "notes": {
      "10": "Ошибка: пишется *used* to — всегда с d.",
      "21": "Ошибка: после used to — начальная форма: used to *have*.",
      "30": "Ошибка: после used to — начальная форма: used to *listen*.",
      "4": "Здесь верно: used to *live*.",
      "36": "Здесь верно: Now — это про сейчас, *loves* — настоящее время."
     },
     "why": "Правильно: He *used* to walk, used to *have*, used to *listen*.",
     "retry": {
      "task": "Нажми на все слова с ошибкой.",
      "text": "When my mum was a girl, she used to sing in a choir. She used to plays the violin too. There use to be a music school near her house. She used to practising every day. Now she sings only in the shower!",
      "ok": [
       16,
       21,
       33
      ],
      "notes": {
       "16": "Ошибка: после used to — начальная форма: used to *play*.",
       "21": "Ошибка: пишется *used* to — всегда с d.",
       "33": "Ошибка: после used to — начальная форма, без -ing: used to *practise*.",
       "9": "Здесь верно: used to *sing*.",
       "38": "Здесь верно: Now — это про сейчас, *sings* — настоящее время."
      },
      "why": "Правильно: used to *play*, There *used* to be, used to *practise*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с used to",
   "say": "Скажи то же самое одним предложением с used to.",
   "hint": "used to уже значит «раньше, а теперь нет», поэтому вторая часть (but now… / не сейчас) не нужна.",
   "items": [
    {
     "src": "Tom played the violin when he was little. He doesn't play it now.",
     "task": "Начни с Tom …",
     "answers": [
      "Tom used to play the violin.",
      "Tom used to play the violin when he was little."
     ],
     "why": "*used to play*: раньше играл, а теперь нет.",
     "wrong": [
      {
       "a": [
        "Tom use to play the violin.",
        "Tom use to play the violin when he was little."
       ],
       "why": "Пишется всегда с d: *used to*."
      },
      {
       "a": [
        "Tom used to played the violin.",
        "Tom used to played the violin when he was little."
       ],
       "why": "После used to — начальная форма: *play*."
      }
     ],
     "other": "Начни так: Tom used to …",
     "retry": {
      "src": "Emma had a cat when she was little. She hasn't got a cat now.",
      "task": "Начни с Emma …",
      "answers": [
       "Emma used to have a cat.",
       "Emma used to have a cat when she was little."
      ],
      "why": "*used to have*: раньше была кошка, а теперь нет.",
      "wrong": [
       {
        "a": [
         "Emma use to have a cat.",
         "Emma use to have a cat when she was little."
        ],
        "why": "Пишется всегда с d: *used to*."
       },
       {
        "a": [
         "Emma used to had a cat.",
         "Emma used to has a cat."
        ],
        "why": "После used to — начальная форма: *have*."
       }
      ],
      "other": "Начни так: Emma used to …"
     }
    },
    {
     "src": "There was a bakery on this corner. It isn't there now.",
     "task": "Начни с There …",
     "answers": [
      "There used to be a bakery on this corner."
     ],
     "why": "*There used to be*: раньше была, а теперь нет.",
     "wrong": [
      {
       "a": [
        "There use to be a bakery on this corner."
       ],
       "why": "Пишется всегда с d: *used to*."
      },
      {
       "a": [
        "There used to was a bakery on this corner.",
        "There used to is a bakery on this corner."
       ],
       "why": "После used to — начальная форма *be*."
      }
     ],
     "other": "Начни так: There used to …",
     "retry": {
      "src": "There was a bridge over this river. It isn't there now.",
      "task": "Начни с There …",
      "answers": [
       "There used to be a bridge over this river."
      ],
      "why": "*There used to be*: раньше был, а теперь нет.",
      "wrong": [
       {
        "a": [
         "There use to be a bridge over this river."
        ],
        "why": "Пишется всегда с d: *used to*."
       },
       {
        "a": [
         "There used to was a bridge over this river.",
         "There used to is a bridge over this river."
        ],
        "why": "После used to — начальная форма *be*."
       }
      ],
      "other": "Начни так: There used to …"
     }
    },
    {
     "src": "My parents went to the seaside every summer. They don't go now.",
     "task": "Начни с My parents …",
     "answers": [
      "My parents used to go to the seaside every summer.",
      "My parents used to go to the seaside."
     ],
     "why": "*used to go*: раньше ездили каждое лето, а теперь нет.",
     "wrong": [
      {
       "a": [
        "My parents use to go to the seaside every summer.",
        "My parents use to go to the seaside."
       ],
       "why": "Пишется всегда с d: *used to*."
      },
      {
       "a": [
        "My parents used to went to the seaside every summer.",
        "My parents used to went to the seaside."
       ],
       "why": "После used to — начальная форма: *go*."
      }
     ],
     "other": "Начни так: My parents used to …",
     "retry": {
      "src": "Ben walked his dog every morning. He doesn't do it now.",
      "task": "Начни с Ben …",
      "answers": [
       "Ben used to walk his dog every morning.",
       "Ben used to walk his dog."
      ],
      "why": "*used to walk*: раньше гулял каждое утро, а теперь нет.",
      "wrong": [
       {
        "a": [
         "Ben use to walk his dog every morning.",
         "Ben use to walk his dog."
        ],
        "why": "Пишется всегда с d: *used to*."
       },
       {
        "a": [
         "Ben used to walked his dog every morning.",
         "Ben used to walked his dog."
        ],
        "why": "После used to — начальная форма: *walk*."
       }
      ],
      "other": "Начни так: Ben used to …"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Старый альбом",
   "hint": "used to (с d) + начальная форма глагола.",
   "items": [
    {
     "names": [
      "Mia",
      "Granny"
     ],
     "scene": "Мия нашла у бабушки старый фотоальбом.",
     "lines": [
      {
       "who": 0,
       "t": "Granny, is this you? Your hair is so long!"
      },
      {
       "who": 1,
       "t": "Yes! I ___ long hair when I was your age.",
       "opts": [
        {
         "t": "used to have",
         "ok": true,
         "why": "used to + *have*: раньше были длинные волосы."
        },
        {
         "t": "used to had",
         "why": "После used to — начальная форма: *have*."
        },
        {
         "t": "use to have",
         "why": "Пишется всегда с d: *used to have*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And who is this boy with the bike?"
      },
      {
       "who": 1,
       "t": "That's my brother. He ___ his bike everywhere.",
       "opts": [
        {
         "t": "used to ride",
         "ok": true,
         "why": "used to + *ride*: раньше везде ездил."
        },
        {
         "t": "used to riding",
         "why": "После used to — начальная форма, без -ing: *ride*."
        },
        {
         "t": "use to ride",
         "why": "Пишется всегда с d: *used to ride*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Where is this? I don't know this street."
      },
      {
       "who": 1,
       "t": "It's our street! There ___ a sweet shop there.",
       "opts": [
        {
         "t": "used to be",
         "ok": true,
         "why": "There *used to be* — раньше был."
        },
        {
         "t": "used to was",
         "why": "После used to — начальная форма *be*."
        },
        {
         "t": "used be",
         "why": "Без to нельзя: There *used to be*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Really? Now it's a phone shop!"
      },
      {
       "who": 1,
       "t": "Yes. We ___ there every Saturday.",
       "opts": [
        {
         "t": "used to go",
         "ok": true,
         "why": "used to + *go*: раньше ходили каждую субботу."
        },
        {
         "t": "used to went",
         "why": "После used to — начальная форма: *go*."
        },
        {
         "t": "use to go",
         "why": "Пишется всегда с d: *used to go*."
        }
       ]
      }
     ],
     "why": "О том, что было раньше и чего теперь нет, — used to + начальная форма: used to have, used to ride, used to be, used to go.",
     "retry": {
      "names": [
       "Dan",
       "Mr Price"
      ],
      "scene": "Дэн беседует с соседом, мистером Прайсом, который живёт в городе уже 60 лет.",
      "lines": [
       {
        "who": 0,
        "t": "Mr Price, what was our town like when you were young?"
       },
       {
        "who": 1,
        "t": "Very different! There ___ a lot of trees here.",
        "opts": [
         {
          "t": "used to be",
          "ok": true,
          "why": "There *used to be* — раньше было."
         },
         {
          "t": "used to were",
          "why": "После used to — начальная форма *be*."
         },
         {
          "t": "use to be",
          "why": "Пишется всегда с d: *used to be*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you have a car?"
       },
       {
        "who": 1,
        "t": "No, we didn't. We ___ everywhere.",
        "opts": [
         {
          "t": "used to walk",
          "ok": true,
          "why": "used to + *walk*: раньше везде ходили пешком."
         },
         {
          "t": "used to walked",
          "why": "После used to — начальная форма: *walk*."
         },
         {
          "t": "used to walking",
          "why": "После used to — начальная форма, без -ing: *walk*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What about school?"
       },
       {
        "who": 1,
        "t": "I ___ at a small school by the river.",
        "opts": [
         {
          "t": "used to study",
          "ok": true,
          "why": "used to + *study*: раньше учился там."
         },
         {
          "t": "used to studied",
          "why": "После used to — начальная форма: *study*."
         },
         {
          "t": "use to study",
          "why": "Пишется всегда с d: *used to study*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Is it still a school?"
       },
       {
        "who": 1,
        "t": "No, now it's a museum. But I remember my teacher. She ___ very strict!",
        "opts": [
         {
          "t": "used to be",
          "ok": true,
          "why": "used to + *be*: она была строгой."
         },
         {
          "t": "used to was",
          "why": "После used to — начальная форма *be*."
         },
         {
          "t": "used be",
          "why": "Без to нельзя: *used to be*."
         }
        ]
       }
      ],
      "why": "О том, что было раньше и чего теперь нет, — used to + начальная форма: used to be, used to walk, used to study."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "used — всегда с d. После used to — начальная форма глагола (be, live, play).",
   "items": [
    {
     "s": "We used to living near the sea.",
     "bad": 3,
     "fix": [
      "live"
     ],
     "why": "После used to — начальная форма: *live*.",
     "wrong": [
      {
       "a": [
        "lived",
        "lives"
       ],
       "why": "После used to — только начальная форма: *live*."
      }
     ],
     "retry": {
      "s": "My cousins used to spending summers with us.",
      "bad": 4,
      "fix": [
       "spend"
      ],
      "why": "После used to — начальная форма: *spend*.",
      "wrong": [
       {
        "a": [
         "spent",
         "spends"
        ],
        "why": "После used to — только начальная форма: *spend*."
       }
      ]
     }
    },
    {
     "s": "She use to wear glasses.",
     "bad": 1,
     "fix": [
      "used"
     ],
     "why": "Пишется всегда с d: *used* to.",
     "wrong": [
      {
       "a": [
        "uses",
        "using"
       ],
       "why": "Форма одна: *used* to."
      }
     ],
     "retry": {
      "s": "I use to collect stamps.",
      "bad": 1,
      "fix": [
       "used"
      ],
      "why": "Пишется всегда с d: *used* to.",
      "wrong": [
       {
        "a": [
         "uses",
         "using"
        ],
        "why": "Форма одна: *used* to."
       }
      ]
     }
    },
    {
     "s": "There used to is a park here.",
     "bad": 3,
     "fix": [
      "be"
     ],
     "why": "После used to — начальная форма *be*.",
     "wrong": [
      {
       "a": [
        "was",
        "were",
        "are"
       ],
       "why": "После used to — только *be*."
      }
     ],
     "retry": {
      "s": "There used to are two cafés in our street.",
      "bad": 3,
      "fix": [
       "be"
      ],
      "why": "После used to — начальная форма *be*.",
      "wrong": [
       {
        "a": [
         "were",
         "was",
         "is"
        ],
        "why": "После used to — только *be*."
       }
      ]
     }
    },
    {
     "s": "My dad used to plays football on Sundays.",
     "bad": 4,
     "fix": [
      "play"
     ],
     "why": "После used to — начальная форма, без -s: *play*.",
     "wrong": [
      {
       "a": [
        "played",
        "playing"
       ],
       "why": "После used to — только начальная форма: *play*."
      }
     ],
     "retry": {
      "s": "Our cat used to sleeps on my bed.",
      "bad": 4,
      "fix": [
       "sleep"
      ],
      "why": "После used to — начальная форма, без -s: *sleep*.",
      "wrong": [
       {
        "a": [
         "slept",
         "sleeping"
        ],
        "why": "После used to — только начальная форма: *sleep*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Что это значит?",
   "say": "Прочитай предложение с used to и вывод после стрелки. Верный ли вывод?",
   "hint": "used to — так было раньше, но *теперь уже нет*.",
   "items": [
    {
     "q": "Верный ли вывод?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Ann used to live in York. → Ann doesn't live in York now.",
       "ok": true,
       "why": "used to — раньше жила, а теперь нет. Вывод верный.",
       "brief": "Теперь не живёт."
      },
      {
       "s": "There used to be a cinema here. → There is a cinema here now.",
       "ok": false,
       "why": "used to — раньше был, а теперь *нет*. Кинотеатра здесь уже нет.",
       "brief": "Кинотеатра уже нет."
      },
      {
       "s": "Dad used to drink a lot of coffee. → Dad drinks a lot of coffee now.",
       "ok": false,
       "why": "used to — раньше пил, а теперь *нет*.",
       "brief": "Теперь уже не пьёт."
      },
      {
       "s": "We used to go to the seaside every summer. → We went there many times.",
       "ok": true,
       "why": "used to + every summer — ездили много раз. Вывод верный.",
       "brief": "Ездили много раз."
      },
      {
       "s": "Max used to be shy. → Max was shy in the past.",
       "ok": true,
       "why": "used to be shy — в прошлом был стеснительным. Вывод верный.",
       "brief": "Был стеснительным."
      }
     ],
     "retry": {
      "q": "Верный ли вывод?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Kate used to play the piano. → Kate doesn't play the piano now.",
        "ok": true,
        "why": "used to — раньше играла, а теперь нет. Вывод верный.",
        "brief": "Теперь не играет."
       },
       {
        "s": "There used to be a lake here. → There is a lake here now.",
        "ok": false,
        "why": "used to — раньше было, а теперь *нет*. Озера здесь уже нет.",
        "brief": "Озера уже нет."
       },
       {
        "s": "Tom used to have a dog. → Tom has a dog now.",
        "ok": false,
        "why": "used to — раньше была собака, а теперь *нет*.",
        "brief": "Собаки уже нет."
       },
       {
        "s": "Grandma used to tell us stories every night. → She told us stories many times.",
        "ok": true,
        "why": "used to + every night — рассказывала много раз. Вывод верный.",
        "brief": "Рассказывала много раз."
       },
       {
        "s": "I used to be afraid of the dark. → I was afraid of the dark in the past.",
        "ok": true,
        "why": "used to be afraid — в прошлом боялся. Вывод верный.",
        "brief": "Раньше боялся."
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
   "hint": "Кто + used to + глагол в начальной форме + остальное.",
   "items": [
    {
     "ru": "Раньше здесь была библиотека.",
     "words": [
      "there",
      "used",
      "to",
      "be",
      "a",
      "library",
      "here"
     ],
     "answer": "There used to be a library here.",
     "extra": [
      "use"
     ],
     "extraWhy": {
      "use": "Пишется всегда с d: *used* to."
     },
     "why": "There *used to be*: раньше была, а теперь нет.",
     "wrong": [
      {
       "a": "there used to be here a library",
       "why": "Место (here) ставим в конце: There used to be a library here."
      }
     ],
     "other": "Начни с There used to be …",
     "retry": {
      "ru": "Раньше в нашем городе был зоопарк.",
      "words": [
       "there",
       "used",
       "to",
       "be",
       "a",
       "zoo",
       "in",
       "our",
       "town"
      ],
      "answer": "There used to be a zoo in our town.",
      "extra": [
       "use"
      ],
      "extraWhy": {
       "use": "Пишется всегда с d: *used* to."
      },
      "why": "There *used to be*: раньше был, а теперь нет.",
      "wrong": [
       {
        "a": "there used to be in our town a zoo",
        "why": "Место (in our town) ставим в конце: There used to be a zoo in our town."
       }
      ],
      "other": "Начни с There used to be …",
      "alt": [
       "In our town there used to be a zoo."
      ]
     }
    },
    {
     "ru": "Раньше мой брат боялся пауков.",
     "words": [
      "my",
      "brother",
      "used",
      "to",
      "be",
      "afraid",
      "of",
      "spiders"
     ],
     "answer": "My brother used to be afraid of spiders.",
     "extra": [
      "use"
     ],
     "extraWhy": {
      "use": "Пишется всегда с d: *used* to."
     },
     "why": "*used to be afraid*: раньше боялся, а теперь нет.",
     "other": "Начни с My brother used to …",
     "retry": {
      "ru": "Раньше моя сестра не любила рыбу.",
      "words": [
       "my",
       "sister",
       "used",
       "to",
       "hate",
       "fish"
      ],
      "answer": "My sister used to hate fish.",
      "extra": [
       "use"
      ],
      "extraWhy": {
       "use": "Пишется всегда с d: *used* to."
      },
      "why": "*used to hate*: раньше не любила, а теперь нет. По-английски: «раньше ненавидела».",
      "other": "Начни с My sister used to …"
     }
    },
    {
     "ru": "Раньше мы каждое лето ездили в деревню.",
     "words": [
      "we",
      "used",
      "to",
      "go",
      "to",
      "the",
      "village",
      "every",
      "summer"
     ],
     "answer": "We used to go to the village every summer.",
     "extra": [
      "going"
     ],
     "extraWhy": {
      "going": "После used to — начальная форма *go*, без -ing."
     },
     "why": "*used to go*: раньше ездили каждое лето.",
     "other": "Начни с We used to go …",
     "retry": {
      "ru": "Раньше папа каждый день ездил на работу на велосипеде.",
      "words": [
       "Dad",
       "used",
       "to",
       "cycle",
       "to",
       "work",
       "every",
       "day"
      ],
      "answer": "Dad used to cycle to work every day.",
      "extra": [
       "cycling"
      ],
      "extraWhy": {
       "cycling": "После used to — начальная форма *cycle*, без -ing."
      },
      "why": "*used to cycle*: раньше ездил каждый день.",
      "other": "Начни с Dad used to cycle …",
      "alt": [
       "Every day Dad used to cycle to work."
      ]
     },
     "alt": [
      "Every summer we used to go to the village."
     ]
    }
   ]
  }
 ]
};
