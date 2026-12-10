/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-used-to",
 "grade": 9,
 "group": "10+",
 "module": "Module 3 · See it to believe it",
 "topic": "used to",
 "title": "used to: как было раньше, а теперь не так",
 "video": "10+/10+/Used to + infinitive + vanished things/14.08 Used to + infinitive + vanished things.mp4",
 "memo": {
  "rule": "Рассказываем, *как было раньше, а теперь не так*? Говорим {o:used to} + {b:глагол} в начальной форме. По-русски — «раньше…», «когда-то…».",
  "table": {
   "head": [
    "Что было раньше",
    "Пример"
   ],
   "rows": [
    [
     "*привычка*, регулярное действие",
     "I {o:used to} {b:sleep} with the light on.\nРаньше я спал со светом."
    ],
    [
     "*состояние*: был, жил, имел, верил",
     "She {o:used to} {b:believe} in ghosts.\nРаньше она верила в привидения."
    ],
    [
     "что-то *было*, а теперь нет",
     "There {o:used to} {b:be} a castle here.\nРаньше здесь был замок."
    ]
   ]
  },
  "tables": [
   {
    "title": "Раньше → теперь",
    "head": [
     "Раньше",
     "Теперь"
    ],
    "rows": [
     [
      "I {o:used to} {b:be} afraid of the dark.\nРаньше я боялся темноты.",
      "Now I {g:sleep} without a light.\nТеперь я сплю без света."
     ],
     [
      "Tom {o:used to} {b:live} in Scotland.\nРаньше Том жил в Шотландии.",
      "Now he {g:lives} in London.\nТеперь он живёт в Лондоне."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I used to believed in ghosts.",
    "good": "I used to believe in ghosts.",
    "why": "После *used to* — глагол в начальной форме."
   },
   {
    "bad": "There used to have a cinema here.",
    "good": "There used to be a cinema here.",
    "why": "«Раньше здесь был…» — *There used to be*."
   },
   {
    "bad": "I am used to play tennis.",
    "good": "I used to play tennis.",
    "why": "Без *am*: *am used to* — это «привык», другое выражение."
   }
  ],
  "remember": "{o:used to} (с -d на конце) — одно для всех: I, she, they *used to*. После него — глагол *без окончаний*: used to {b:live}, used to {b:be}, used to {b:have}.",
  "note": "То же можно сказать и простым прошедшим (Past Simple): I *played* tennis every day. Но *used to* сразу показывает: теперь так уже не бывает.",
  "examples": [
   {
    "en": "People used to believe that the Earth was flat.",
    "ru": "Раньше люди верили, что Земля плоская."
   },
   {
    "en": "My grandma used to tell me scary stories every night.",
    "ru": "Бабушка раньше каждый вечер рассказывала мне страшные истории."
   },
   {
    "en": "There used to be an old castle on this hill.",
    "ru": "Раньше на этом холме был старый замок."
   },
   {
    "en": "I used to be afraid of the dark, but now I'm not.",
    "ru": "Раньше я боялся темноты, а теперь нет."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "*used to* + глагол в начальной форме: used to sleep, used to be. «Раньше был…» — *There used to be*. *is used to* — это «привык», другое выражение.",
   "items": [
    {
     "q": "When I was little, I ___ with the light on.",
     "opts": [
      {
       "t": "used to sleep",
       "ok": true,
       "why": "Раньше была такая привычка, теперь нет: *used to* + начальная форма — used to sleep."
      },
      {
       "t": "used to slept",
       "why": "*slept* — прошедшее. После *used to* — глагол в начальной форме. Правильно: used to sleep."
      },
      {
       "t": "use to sleep",
       "why": "Пишем *used* — с -d на конце: used to."
      }
     ],
     "retry": {
      "q": "When Liam was a child, he ___ under his bed for monsters every night.",
      "opts": [
       {
        "t": "used to look",
        "ok": true,
        "why": "Раньше была такая привычка, теперь нет: *used to* + начальная форма — used to look."
       },
       {
        "t": "used to looked",
        "why": "*looked* — прошедшее. После *used to* — глагол в начальной форме. Правильно: used to look."
       },
       {
        "t": "use to look",
        "why": "Пишем *used* — с -d на конце: used to."
       }
      ]
     }
    },
    {
     "q": "There ___ an old cinema in our street, but now it's a supermarket.",
     "opts": [
      {
       "t": "used to be",
       "ok": true,
       "why": "«Раньше здесь был…» — *There used to be*."
      },
      {
       "t": "used to have",
       "why": "С there говорим *be*: «раньше был» — There used to *be*."
      },
      {
       "t": "use to be",
       "why": "Пишем *used* — с -d на конце: used to."
      }
     ],
     "retry": {
      "q": "There ___ lots of wolves in these forests, but now there aren't any.",
      "opts": [
       {
        "t": "used to be",
        "ok": true,
        "why": "«Раньше здесь было…» — *There used to be*."
       },
       {
        "t": "used to have",
        "why": "С there говорим *be*: «раньше было» — There used to *be*."
       },
       {
        "t": "use to be",
        "why": "Пишем *used* — с -d на конце: used to."
       }
      ]
     }
    },
    {
     "q": "My dad ___ in ghosts, but now he laughs at ghost stories.",
     "opts": [
      {
       "t": "used to believe",
       "ok": true,
       "why": "Раньше верил, теперь нет — состояние в прошлом: *used to believe*."
      },
      {
       "t": "is used to believe",
       "why": "*is used to* — «привык» (и после него -ing). «Раньше верил» — просто *used to believe*."
      },
      {
       "t": "used believe",
       "why": "Пропущено *to*: used *to* believe."
      }
     ],
     "retry": {
      "q": "Emma ___ long hair, but now it's short.",
      "opts": [
       {
        "t": "used to have",
        "ok": true,
        "why": "Раньше были длинные волосы, теперь нет: *used to have*."
       },
       {
        "t": "is used to have",
        "why": "*is used to* — «привыкла» (и после него -ing). «Раньше были» — просто *used to have*."
       },
       {
        "t": "used have",
        "why": "Пропущено *to*: used *to* have."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Раньше и теперь",
   "say": "Соедини «раньше» и «теперь».",
   "hint": "Слева — как было раньше (*used to*), справа — как стало теперь. Подбери по смыслу.",
   "items": [
    {
     "pairs": [
      {
       "l": "I used to be afraid of the dark,",
       "r": "but now I sleep without a light.",
       "why": "Раньше боялся темноты — теперь сплю без света."
      },
      {
       "l": "My grandparents used to live in a village,",
       "r": "but now they live in the city.",
       "why": "Раньше жили в деревне — теперь в городе."
      },
      {
       "l": "People used to think the Earth was flat,",
       "r": "but now we know it's round.",
       "why": "Раньше думали, что Земля плоская, — теперь знаем, что круглая."
      },
      {
       "l": "There used to be a castle on this hill,",
       "r": "but now there are only ruins.",
       "why": "Раньше на холме был замок — теперь только руины."
      },
      {
       "l": "Tom used to play computer games all day,",
       "r": "but now he goes jogging every morning.",
       "why": "Раньше Том целыми днями играл — теперь каждое утро бегает."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Mia used to have long hair,",
        "r": "but now it's short.",
        "why": "Раньше у Мии были длинные волосы — теперь короткие."
       },
       {
        "l": "We used to go to the seaside every summer,",
        "r": "but now we go to the mountains.",
        "why": "Раньше ездили на море — теперь в горы."
       },
       {
        "l": "There used to be a cinema in our street,",
        "r": "but now it's a supermarket.",
        "why": "Раньше был кинотеатр — теперь супермаркет."
       },
       {
        "l": "My brother used to hate vegetables,",
        "r": "but now he eats them every day.",
        "why": "Раньше брат терпеть не мог овощи — теперь ест их каждый день."
       },
       {
        "l": "People used to send letters,",
        "r": "but now they send messages.",
        "why": "Раньше писали письма — теперь отправляют сообщения."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши used to + глагол",
   "say": "Расскажи, как было раньше: used to + глагол из скобок.",
   "hint": "*used to* + глагол в начальной форме, одинаково для всех лиц. «Раньше был…» — *There used to be*.",
   "items": [
    {
     "q": "My grandpa ___ (tell) us ghost stories every winter.",
     "answers": [
      "used to tell"
     ],
     "why": "Раньше была такая привычка: *used to* + начальная форма — used to tell.",
     "wrong": [
      {
       "a": [
        "used to told"
       ],
       "why": "*told* — прошедшее. После *used to* — глагол в начальной форме."
      },
      {
       "a": [
        "use to tell"
       ],
       "why": "Пишем *used* — с -d на конце: used to."
      },
      {
       "a": [
        "told"
       ],
       "why": "В задании нужно *used to*: used to tell — «раньше рассказывал»."
      }
     ],
     "other": "Нужно *used to* + tell.",
     "retry": {
      "q": "We ___ (spend) every summer at the lake.",
      "answers": [
       "used to spend"
      ],
      "why": "Раньше так было каждое лето: *used to* + начальная форма — used to spend.",
      "wrong": [
       {
        "a": [
         "used to spent"
        ],
        "why": "*spent* — прошедшее. После *used to* — глагол в начальной форме."
       },
       {
        "a": [
         "use to spend"
        ],
        "why": "Пишем *used* — с -d на конце: used to."
       },
       {
        "a": [
         "spent"
        ],
        "why": "В задании нужно *used to*: used to spend — «раньше проводили»."
       }
      ],
      "other": "Нужно *used to* + spend."
     }
    },
    {
     "q": "There ___ (be) a haunted house at the end of our street.",
     "answers": [
      "used to be"
     ],
     "why": "«Раньше был» — *There used to be*.",
     "wrong": [
      {
       "a": [
        "used to was"
       ],
       "why": "*was* — прошедшее. После *used to* — глагол в начальной форме. There used to *be*."
      },
      {
       "a": [
        "use to be"
       ],
       "why": "Пишем *used* — с -d на конце: used to."
      },
      {
       "a": [
        "was"
       ],
       "why": "В задании нужно *used to*: There used to be — «раньше был»."
      }
     ],
     "other": "Нужно *used to* + be.",
     "retry": {
      "q": "There ___ (be) lots of bears in these mountains.",
      "answers": [
       "used to be"
      ],
      "why": "«Раньше было» — *There used to be*, даже если речь о многих.",
      "wrong": [
       {
        "a": [
         "used to were"
        ],
        "why": "*were* — прошедшее. После *used to* — глагол в начальной форме. There used to *be*."
       },
       {
        "a": [
         "use to be"
        ],
        "why": "Пишем *used* — с -d на конце: used to."
       },
       {
        "a": [
         "were"
        ],
        "why": "В задании нужно *used to*: There used to be — «раньше было»."
       }
      ],
      "other": "Нужно *used to* + be."
     }
    },
    {
     "q": "Before she moved to London, Kate ___ (live) in a small village in Scotland.",
     "answers": [
      "used to live"
     ],
     "why": "Раньше жила там, теперь нет: *used to live*.",
     "wrong": [
      {
       "a": [
        "used to lived"
       ],
       "why": "*lived* — прошедшее. После *used to* — глагол в начальной форме."
      },
      {
       "a": [
        "use to live"
       ],
       "why": "Пишем *used* — с -d на конце: used to."
      },
      {
       "a": [
        "lived"
       ],
       "why": "В задании нужно *used to*: used to live — «раньше жила»."
      }
     ],
     "other": "Нужно *used to* + live.",
     "retry": {
      "q": "When he was younger, my uncle ___ (work) at the castle as a guide.",
      "answers": [
       "used to work"
      ],
      "why": "Раньше работал там, теперь нет: *used to work*.",
      "wrong": [
       {
        "a": [
         "used to worked"
        ],
        "why": "*worked* — прошедшее. После *used to* — глагол в начальной форме."
       },
       {
        "a": [
         "use to work"
        ],
        "why": "Пишем *used* — с -d на конце: used to."
       },
       {
        "a": [
         "worked"
        ],
        "why": "В задании нужно *used to*: used to work — «раньше работал»."
       }
      ],
      "other": "Нужно *used to* + work."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Как было раньше?",
   "hint": "Ищи *used to* и нажимай на глагол сразу после него. Глаголы о том, что сейчас, не отмечай.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые стоят после used to.",
     "text": "When my mum was a child, she used to live in an old house near a lake. Every evening her grandmother used to tell her stories about a monster in the lake. Mum used to believe every word! Now she laughs at those stories.",
     "ok": [
      9,
      23,
      35
     ],
     "notes": {
      "40": "*laughs* — про то, что сейчас (Present Simple), это не used to.",
      "3": "*was* — просто прошедшее, перед ним нет used to."
     },
     "why": "После *used to* — глагол в начальной форме: used to *live*, used to *tell*, used to *believe*. *laughs* — про сейчас.",
     "retry": {
      "task": "Нажми на все глаголы, которые стоят после used to.",
      "text": "There used to be a small cinema in our town. My friends and I used to go there every Saturday. We used to watch old horror films and scream! Now the cinema is a café.",
      "ok": [
       3,
       16,
       23
      ],
      "notes": {
       "32": "*is* — про то, что сейчас, это не used to."
      },
      "why": "После *used to* — глагол в начальной форме: used to *be*, used to *go*, used to *watch*. *is* — про сейчас."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с used to",
   "say": "Перепиши два предложения одним, с used to.",
   "hint": "Было раньше, а теперь нет — *used to* + глагол в начальной форме. «Раньше был…» — *There used to be*.",
   "items": [
    {
     "src": "When I was five, I believed in fairies. I don't believe in them now.",
     "task": "Начни так: I used to …",
     "answers": [
      "I used to believe in fairies.",
      "I used to believe in fairies when I was five."
     ],
     "why": "Раньше верил, теперь нет: *used to believe*.",
     "wrong": [
      {
       "a": [
        "I used to believed in fairies."
       ],
       "why": "После *used to* — глагол в начальной форме. used to *believe*."
      },
      {
       "a": [
        "I use to believe in fairies."
       ],
       "why": "Пишем *used* — с -d на конце: used to."
      },
      {
       "a": [
        "I am used to believe in fairies."
       ],
       "why": "*am used to* — «привык», другое выражение. Нужно просто *I used to believe*."
      }
     ],
     "other": "I used to + believe in fairies.",
     "retry": {
      "src": "When Ben was little, he was afraid of spiders. He isn't afraid of them now.",
      "task": "Начни так: Ben used to …",
      "answers": [
       "Ben used to be afraid of spiders.",
       "Ben used to be afraid of spiders when he was little."
      ],
      "why": "Раньше боялся, теперь нет: *used to be* afraid.",
      "wrong": [
       {
        "a": [
         "Ben used to was afraid of spiders."
        ],
        "why": "После *used to* — глагол в начальной форме. used to *be*."
       },
       {
        "a": [
         "Ben use to be afraid of spiders."
        ],
        "why": "Пишем *used* — с -d на конце: used to."
       },
       {
        "a": [
         "Ben was used to be afraid of spiders."
        ],
        "why": "*was used to* — «привык», другое выражение. Нужно просто *Ben used to be*."
       }
      ],
      "other": "Ben used to + be afraid of spiders."
     }
    },
    {
     "src": "Many years ago there was a castle on this hill. There is no castle now.",
     "task": "Начни так: There used to …",
     "answers": [
      "There used to be a castle on this hill.",
      "There used to be a castle on this hill many years ago."
     ],
     "why": "Раньше был, теперь нет: *There used to be*.",
     "wrong": [
      {
       "a": [
        "There used to have a castle on this hill."
       ],
       "why": "С there говорим *be*: There used to *be*."
      },
      {
       "a": [
        "There use to be a castle on this hill."
       ],
       "why": "Пишем *used* — с -d на конце: used to."
      },
      {
       "a": [
        "There used to was a castle on this hill."
       ],
       "why": "После *used to* — глагол в начальной форме. There used to *be*."
      }
     ],
     "other": "There used to be + a castle on this hill.",
     "retry": {
      "src": "Long ago there were lots of bears in this forest. There are no bears now.",
      "task": "Начни так: There used to …",
      "answers": [
       "There used to be lots of bears in this forest.",
       "There used to be a lot of bears in this forest.",
       "There used to be lots of bears in this forest long ago."
      ],
      "why": "Раньше были, теперь нет: *There used to be* — даже если речь о многих.",
      "wrong": [
       {
        "a": [
         "There used to were lots of bears in this forest."
        ],
        "why": "После *used to* — глагол в начальной форме. There used to *be*."
       },
       {
        "a": [
         "There used to have lots of bears in this forest."
        ],
        "why": "С there говорим *be*: There used to *be*."
       },
       {
        "a": [
         "There use to be lots of bears in this forest."
        ],
        "why": "Пишем *used* — с -d на конце: used to."
       }
      ],
      "other": "There used to be + lots of bears in this forest."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Старые фотографии",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "*used to* + глагол в начальной форме — так было раньше, а теперь нет. «Раньше был…» — *There used to be*.",
   "items": [
    {
     "names": [
      "Chloe",
      "Grandpa"
     ],
     "scene": "Хлоя с дедушкой смотрят старые фотографии.",
     "lines": [
      {
       "who": 0,
       "t": "Grandpa, is that you? You've got long hair!"
      },
      {
       "who": 1,
       "t": "Yes! I ___ long hair when I was a student.",
       "opts": [
        {
         "t": "used to have",
         "ok": true,
         "why": "Раньше были длинные волосы, теперь нет: *used to have*."
        },
        {
         "t": "used to had",
         "why": "*had* — прошедшее. После *used to* — глагол в начальной форме. used to *have*."
        },
        {
         "t": "am used to have",
         "why": "*am used to* — «привык». «Раньше были» — просто *used to have*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And what's this building?"
      },
      {
       "who": 1,
       "t": "That's the old cinema. There ___ a cinema in our town, but now it's a shopping centre.",
       "opts": [
        {
         "t": "used to be",
         "ok": true,
         "why": "«Раньше был» — *There used to be*."
        },
        {
         "t": "used to have",
         "why": "С there говорим *be*: There used to *be*."
        },
        {
         "t": "use to be",
         "why": "Пишем *used* — с -d на конце: used to."
        }
       ]
      },
      {
       "who": 0,
       "t": "Did you go there a lot?"
      },
      {
       "who": 1,
       "t": "Every Friday! My friends and I ___ scary films and then walk home in the dark.",
       "opts": [
        {
         "t": "used to watch",
         "ok": true,
         "why": "Так было каждую пятницу: *used to watch* — привычка в прошлом."
        },
        {
         "t": "used to watched",
         "why": "*watched* — прошедшее. После *used to* — глагол в начальной форме. used to *watch*."
        },
        {
         "t": "use to watch",
         "why": "Пишем *used* — с -d на конце: used to."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! I'd love a cinema like that."
      }
     ],
     "why": "Раньше было, а теперь нет: *used to* + начальная форма (used to have, used to watch). «Раньше был» — *There used to be*.",
     "retry": {
      "names": [
       "Ryan",
       "Mum"
      ],
      "scene": "Райан спрашивает маму, какой она была в детстве.",
      "lines": [
       {
        "who": 0,
        "t": "Mum, were you scared of anything when you were little?"
       },
       {
        "who": 1,
        "t": "Oh yes! I ___ afraid of the dark.",
        "opts": [
         {
          "t": "used to be",
          "ok": true,
          "why": "Раньше боялась, теперь нет: *used to be* afraid."
         },
         {
          "t": "used to was",
          "why": "*was* — прошедшее. После *used to* — глагол в начальной форме. used to *be*."
         },
         {
          "t": "use to be",
          "why": "Пишем *used* — с -d на конце: used to."
         }
        ]
       },
       {
        "who": 0,
        "t": "Really? What did you do?"
       },
       {
        "who": 1,
        "t": "I ___ with a torch under my pillow every night.",
        "opts": [
         {
          "t": "used to sleep",
          "ok": true,
          "why": "Так было каждую ночь: *used to sleep* — привычка в прошлом."
         },
         {
          "t": "used to slept",
          "why": "*slept* — прошедшее. После *used to* — глагол в начальной форме. used to *sleep*."
         },
         {
          "t": "am used to sleep",
          "why": "*am used to* — «привыкла». «Раньше спала» — просто *used to sleep*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Ha-ha! And where did you live?"
       },
       {
        "who": 1,
        "t": "In a small village. There ___ an old mill near our house, and we thought it was haunted!",
        "opts": [
         {
          "t": "used to be",
          "ok": true,
          "why": "«Раньше была» — *There used to be*."
         },
         {
          "t": "used to have",
          "why": "С there говорим *be*: There used to *be*."
         },
         {
          "t": "used be",
          "why": "Пропущено *to*: There used *to* be."
         }
        ]
       },
       {
        "who": 0,
        "t": "Spooky!"
       }
      ],
      "why": "Раньше было, а теперь нет: *used to* + начальная форма (used to be, used to sleep). «Раньше была» — *There used to be*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*used to* + глагол — «раньше так было». *be used to* + -ing — «привык»: это про то, что сейчас.",
   "items": [
    {
     "q": "Четыре предложения — о том, что было раньше, а теперь нет. Какое лишнее?",
     "cards": [
      {
       "t": "I'm used to getting up early.",
       "ok": true,
       "why": "*I'm used to + -ing* — «я привык». Это про то, что сейчас, а не «раньше было»."
      },
      {
       "t": "I used to live in Paris.",
       "why": "«Раньше жил в Париже» — было, а теперь нет."
      },
      {
       "t": "She used to have a cat.",
       "why": "«Раньше у неё была кошка» — было, а теперь нет."
      },
      {
       "t": "We used to play outside after school.",
       "why": "«Раньше играли на улице» — привычка, которой больше нет."
      },
      {
       "t": "There used to be a park here.",
       "why": "«Раньше здесь был парк» — был, а теперь нет."
      }
     ],
     "why": "*used to* + глагол — «раньше». *I'm used to getting up* — «я привык вставать»: другое выражение, про то, что сейчас.",
     "retry": {
      "q": "Четыре предложения — о том, что было раньше, а теперь нет. Какое лишнее?",
      "cards": [
       {
        "t": "She is used to living in a big city.",
        "ok": true,
        "why": "*is used to + -ing* — «она привыкла». Это про то, что сейчас, а не «раньше было»."
       },
       {
        "t": "My dad used to work at the museum.",
        "why": "«Раньше папа работал в музее» — было, а теперь нет."
       },
       {
        "t": "They used to believe in dragons.",
        "why": "«Раньше верили в драконов» — было, а теперь нет."
       },
       {
        "t": "There used to be a lake here.",
        "why": "«Раньше здесь было озеро» — было, а теперь нет."
       },
       {
        "t": "He used to go fishing on Sundays.",
        "why": "«Раньше ходил на рыбалку» — привычка, которой больше нет."
       }
      ],
      "why": "*used to* + глагол — «раньше». *is used to living* — «привыкла жить»: другое выражение, про то, что сейчас."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "*used to* + глагол в начальной форме. «Раньше был…» — *There used to be*.",
   "items": [
    {
     "ru": "Раньше я верил в привидения.",
     "words": [
      "I",
      "used",
      "to",
      "believe",
      "in",
      "ghosts"
     ],
     "extra": [
      "believed"
     ],
     "extraWhy": {
      "believed": "После *used to* — начальная форма: *believe*."
     },
     "answer": "I used to believe in ghosts.",
     "why": "Раньше верил, теперь нет: *used to believe*.",
     "other": "I used to + глагол …",
     "retry": {
      "ru": "Раньше мой брат боялся собак.",
      "words": [
       "my",
       "brother",
       "used",
       "to",
       "be",
       "afraid",
       "of",
       "dogs"
      ],
      "extra": [
       "was"
      ],
      "extraWhy": {
       "was": "После *used to* — начальная форма: *be*, не was."
      },
      "answer": "My brother used to be afraid of dogs.",
      "why": "Раньше боялся, теперь нет: *used to be* afraid.",
      "other": "My brother used to + глагол …"
     }
    },
    {
     "ru": "Раньше на этом холме был старый замок.",
     "words": [
      "there",
      "used",
      "to",
      "be",
      "an",
      "old",
      "castle",
      "on",
      "this",
      "hill"
     ],
     "extra": [
      "have"
     ],
     "extraWhy": {
      "have": "С there говорим *be*: There used to *be*."
     },
     "answer": "There used to be an old castle on this hill.",
     "why": "«Раньше был» — *There used to be*.",
     "alt": [
      "On this hill there used to be an old castle."
     ],
     "other": "There used to be …",
     "retry": {
      "ru": "Раньше в нашем городе было много кинотеатров.",
      "words": [
       "there",
       "used",
       "to",
       "be",
       "a",
       "lot",
       "of",
       "cinemas",
       "in",
       "our",
       "town"
      ],
      "extra": [
       "were"
      ],
      "extraWhy": {
       "were": "После *used to* — начальная форма: *be*, не were."
      },
      "answer": "There used to be a lot of cinemas in our town.",
      "why": "«Раньше было» — *There used to be*, даже если речь о многих.",
      "alt": [
       "In our town there used to be a lot of cinemas."
      ],
      "other": "There used to be …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь: *used* (с -d), *to*, потом глагол в начальной форме. «Раньше был» — *There used to be*. *am used to* — это «привык».",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "My grandma used to make pancakes every Sunday.",
       "ok": true,
       "why": "Всё верно: *used to make* — привычка в прошлом.",
       "brief": "used to + начальная форма — верно."
      },
      {
       "s": "I used to went to the park after school.",
       "ok": false,
       "why": "После *used to* — глагол в начальной форме. I used to *go*.",
       "brief": "Нужно used to go."
      },
      {
       "s": "There used to be a big tree in our garden.",
       "ok": true,
       "why": "Всё верно: «раньше было» — *There used to be*.",
       "brief": "There used to be — верно."
      },
      {
       "s": "She use to live in Scotland.",
       "ok": false,
       "why": "Пишем *used* — с -d на конце: used to. She *used* to live.",
       "brief": "Нужно used."
      },
      {
       "s": "People used to believe in dragons.",
       "ok": true,
       "why": "Всё верно: *used to believe* — состояние в прошлом.",
       "brief": "used to + начальная форма — верно."
      }
     ],
     "why": "*used to* + начальная форма: used to make, used to believe. Ошибки: *used to went* (нужно go), *use to* (нужно used).",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "We used to spend our holidays in a tent.",
        "ok": true,
        "why": "Всё верно: *used to spend* — привычка в прошлом.",
        "brief": "used to + начальная форма — верно."
       },
       {
        "s": "There used to have a shop on the corner.",
        "ok": false,
        "why": "С there говорим *be*: There used to *be* a shop.",
        "brief": "Нужно There used to be."
       },
       {
        "s": "Tom used to was a very shy boy.",
        "ok": false,
        "why": "После *used to* — глагол в начальной форме. Tom used to *be*.",
        "brief": "Нужно used to be."
       },
       {
        "s": "My parents used to listen to the radio every evening.",
        "ok": true,
        "why": "Всё верно: *used to listen* — привычка в прошлом.",
        "brief": "used to + начальная форма — верно."
       },
       {
        "s": "I am used to play the piano when I was little.",
        "ok": false,
        "why": "*am used to* — «привык». «Раньше играл» — *I used to play*.",
        "brief": "Нужно I used to play."
       }
      ],
      "why": "*used to* + начальная форма: used to spend, used to listen. Ошибки: *There used to have* (нужно be), *used to was* (нужно be), *am used to play* (нужно used to play)."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь: *used* с -d; после *used to* — глагол в начальной форме; «раньше был» — *There used to be*.",
   "items": [
    {
     "s": "When I was little, I used to hid under the blanket during storms.",
     "bad": 7,
     "fix": [
      "hide"
     ],
     "why": "После *used to* — глагол в начальной форме. used to *hide*.",
     "wrong": [
      {
       "a": [
        "hidden"
       ],
       "why": "*hidden* — 3-я форма. После *used to* — глагол в начальной форме. used to *hide*."
      }
     ],
     "pick": {
      "5": "*used* на месте. Ошибка в глаголе после used to."
     },
     "retry": {
      "s": "My cousins used to visited us every summer.",
      "bad": 4,
      "fix": [
       "visit"
      ],
      "why": "После *used to* — глагол в начальной форме. used to *visit*.",
      "wrong": [
       {
        "a": [
         "visiting"
        ],
        "why": "После *used to* не ставим -ing. Нужно used to *visit*."
       }
      ],
      "pick": {
       "2": "*used* на месте. Ошибка в глаголе после used to."
      }
     }
    },
    {
     "s": "There used to have a small museum in this street.",
     "bad": 3,
     "fix": [
      "be"
     ],
     "why": "«Раньше был» — *There used to be*.",
     "wrong": [
      {
       "a": [
        "was"
       ],
       "why": "*was* — прошедшее. После *used to* — глагол в начальной форме. There used to *be*."
      }
     ],
     "pick": {
      "1": "*used* на месте. Ошибка в глаголе после used to."
     },
     "retry": {
      "s": "There used to had a lot of fish in this lake.",
      "bad": 3,
      "fix": [
       "be"
      ],
      "why": "«Раньше было» — *There used to be*.",
      "wrong": [
       {
        "a": [
         "were"
        ],
        "why": "*were* — прошедшее. После *used to* — глагол в начальной форме. There used to *be*."
       }
      ],
      "pick": {
       "1": "*used* на месте. Ошибка в глаголе после used to."
      }
     }
    },
    {
     "s": "She use to go to the cinema every Friday.",
     "bad": 1,
     "fix": [
      "used"
     ],
     "why": "Пишем *used* — с -d на конце: used to. She *used* to go.",
     "wrong": [
      {
       "a": [
        "uses"
       ],
       "why": "*uses* — «использует», это про сейчас. Нужно *used* to go."
      }
     ],
     "pick": {
      "3": "*go* на месте: после used to — начальная форма. Ошибка в другом слове."
     },
     "retry": {
      "s": "My grandparents use to live in a lighthouse.",
      "bad": 2,
      "fix": [
       "used"
      ],
      "why": "Пишем *used* — с -d на конце: used to. They *used* to live.",
      "wrong": [
       {
        "a": [
         "using"
        ],
        "why": "*using* — «используя». Нужно *used* to live."
       }
      ],
      "pick": {
       "4": "*live* на месте: после used to — начальная форма. Ошибка в другом слове."
      }
     }
    }
   ]
  }
 ]
};
