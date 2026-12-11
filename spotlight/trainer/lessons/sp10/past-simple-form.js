/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-past-simple-form",
 "grade": 10,
 "group": "10+",
 "module": "Module 5 · Holidays",
 "topic": "Past Simple",
 "title": "Past Simple: правильные (-ed) и неправильные глаголы",
 "video": "10+/10+/Past Tenses Review + travel and holidays/25.09 Webinar 10+ Past Tenses review + travel, holidays.mp4",
 "memo": {
  "rule": "Past Simple — что *было и закончилось* в прошлом. *Правильные* глаголы получают {o:-ed}, у *неправильных* — своя вторая форма ({p:V2}), её берём из таблицы и запоминаем.",
  "table": {
   "head": [
    "Глаголы",
    "Пример"
   ],
   "rows": [
    [
     "*Правильные*\n+ {o:-ed}\n(на -e: + {o:-d})",
     "We visit{o:ed} the castle.\nМы побывали в замке.\nThe bus arrive{o:d} late.\nАвтобус пришёл поздно."
    ],
    [
     "*Неправильные*\nсвоя форма {p:V2},\nбез -ed",
     "We {p:went} to the beach.\nМы ходили на пляж."
    ]
   ]
  },
  "tables": [
   {
    "title": "Неправильные глаголы для каникул",
    "head": [
     "Глагол",
     "Past Simple",
     "По-русски"
    ],
    "rows": [
     [
      "go",
      "{p:went}",
      "идти, ехать"
     ],
     [
      "see",
      "{p:saw}",
      "видеть"
     ],
     [
      "take",
      "{p:took}",
      "брать; фотографировать"
     ],
     [
      "buy",
      "{p:bought}",
      "покупать"
     ],
     [
      "fly",
      "{p:flew}",
      "лететь"
     ],
     [
      "swim",
      "{p:swam}",
      "плавать"
     ],
     [
      "eat",
      "{p:ate}",
      "есть"
     ],
     [
      "sleep",
      "{p:slept}",
      "спать"
     ],
     [
      "catch",
      "{p:caught}",
      "ловить"
     ],
     [
      "leave",
      "{p:left}",
      "уезжать; оставлять"
     ],
     [
      "lose",
      "{p:lost}",
      "терять"
     ],
     [
      "send",
      "{p:sent}",
      "отправлять"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "We goed to Spain.",
    "good": "We went to Spain.",
    "why": "go — неправильный глагол: *went*, без -ed."
   },
   {
    "bad": "I visit the museum yesterday.",
    "good": "I visited the museum yesterday.",
    "why": "Прошлое — нужен *-ed*: visited."
   },
   {
    "bad": "She buyed a souvenir.",
    "good": "She bought a souvenir.",
    "why": "buy — неправильный: *bought*."
   }
  ],
  "remember": "Глагол есть в таблице неправильных? Бери его {p:V2}: go → {p:went}, buy → {p:bought}. Нет в таблице — просто + {o:-ed}: walk → walk{o:ed}.",
  "note": "Все неправильные глаголы — в таблице Irregular Verbs в конце учебника: вторая колонка — Past Simple.",
  "examples": [
   {
    "en": "Last summer we flew to Greece.",
    "ru": "Прошлым летом мы летали в Грецию."
   },
   {
    "en": "We stayed in a small hotel by the sea.",
    "ru": "Мы жили в маленькой гостинице у моря."
   },
   {
    "en": "I swam every morning and my sister played on the beach.",
    "ru": "Я плавал каждое утро, а сестра играла на пляже."
   },
   {
    "en": "Dad lost his sunglasses on the first day!",
    "ru": "Папа потерял солнечные очки в первый же день!"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "Правильный глагол — + -ed. Неправильный — своя форма из таблицы, без -ed.",
   "items": [
    {
     "q": "Last summer we ___ to Greece.",
     "opts": [
      {
       "t": "went",
       "ok": true,
       "why": "go — неправильный глагол: *went*."
      },
      {
       "t": "goed",
       "why": "go — неправильный: -ed не добавляют. Нужно *went*."
      },
      {
       "t": "go",
       "why": "go — настоящее время. Было прошлым летом → *went*."
      }
     ],
     "retry": {
      "q": "Last night I ___ a really strange dream.",
      "opts": [
       {
        "t": "had",
        "ok": true,
        "why": "have — неправильный глагол: *had*."
       },
       {
        "t": "haved",
        "why": "have — неправильный: -ed не добавляют. Нужно *had*."
       },
       {
        "t": "have",
        "why": "have — настоящее время. Было прошлой ночью → *had*."
       }
      ]
     }
    },
    {
     "q": "On Monday we ___ an old castle.",
     "opts": [
      {
       "t": "visited",
       "ok": true,
       "why": "visit — правильный глагол: + -ed → *visited*."
      },
      {
       "t": "visit",
       "why": "visit — настоящее время. Было в понедельник → *visited*."
      },
      {
       "t": "visitted",
       "why": "В visit t не удваивают: *visited*."
      }
     ],
     "retry": {
      "q": "My brother ___ hundreds of photos on the trip.",
      "opts": [
       {
        "t": "took",
        "ok": true,
        "why": "take — неправильный глагол: *took*."
       },
       {
        "t": "taked",
        "why": "take — неправильный: -ed не добавляют. Нужно *took*."
       },
       {
        "t": "takes",
        "why": "takes — настоящее время. Было в поездке → *took*."
       }
      ]
     }
    },
    {
     "q": "Mum ___ us a postcard from Paris.",
     "opts": [
      {
       "t": "sent",
       "ok": true,
       "why": "send — неправильный глагол: *sent*."
      },
      {
       "t": "sended",
       "why": "send — неправильный: -ed не добавляют. Нужно *sent*."
      },
      {
       "t": "send",
       "why": "send — настоящее время. Открытка уже пришла → *sent*."
      }
     ],
     "retry": {
      "q": "We ___ in a lovely little hotel by the sea.",
      "opts": [
       {
        "t": "stayed",
        "ok": true,
        "why": "stay — правильный глагол: + -ed → *stayed*."
       },
       {
        "t": "stay",
        "why": "stay — настоящее время. Каникулы уже прошли → *stayed*."
       },
       {
        "t": "stood",
        "why": "stood — прошлое от stand («стоять»). А «жили, останавливались» — stay → *stayed*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Правильный или неправильный?",
   "say": "Разложи глаголы в Past Simple: где просто -ed, а где своя форма?",
   "hint": "Видишь на конце -ed (или -d)? Это правильный. Форма совсем другая (go → went) — неправильный.",
   "items": [
    {
     "cols": [
      "Правильный (+ -ed)",
      "Неправильный (своя форма)"
     ],
     "why": "Правильные: visited, walked, arrived — с -ed / -d. Неправильные: flew, bought, ate — своя форма.",
     "cards": [
      {
       "t": "visited",
       "c": 0,
       "why": "visit + ed."
      },
      {
       "t": "flew",
       "c": 1,
       "why": "fly — flew: своя форма."
      },
      {
       "t": "walked",
       "c": 0,
       "why": "walk + ed."
      },
      {
       "t": "bought",
       "c": 1,
       "why": "buy — bought: своя форма."
      },
      {
       "t": "arrived",
       "c": 0,
       "why": "arrive + d (на -e — только d)."
      },
      {
       "t": "ate",
       "c": 1,
       "why": "eat — ate: своя форма."
      }
     ],
     "retry": {
      "cols": [
       "Правильный (+ -ed)",
       "Неправильный (своя форма)"
      ],
      "why": "Правильные: played, booked, packed — с -ed. Неправильные: swam, left, caught — своя форма.",
      "cards": [
       {
        "t": "played",
        "c": 0,
        "why": "play + ed."
       },
       {
        "t": "swam",
        "c": 1,
        "why": "swim — swam: своя форма."
       },
       {
        "t": "booked",
        "c": 0,
        "why": "book + ed."
       },
       {
        "t": "left",
        "c": 1,
        "why": "leave — left: своя форма."
       },
       {
        "t": "packed",
        "c": 0,
        "why": "pack + ed."
       },
       {
        "t": "caught",
        "c": 1,
        "why": "catch — caught: своя форма."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Past Simple.",
   "hint": "Проверь, есть ли глагол в таблице неправильных. Нет — добавь -ed.",
   "items": [
    {
     "q": "We ___ (fly) to Rome last June.",
     "answers": [
      "flew"
     ],
     "why": "fly — неправильный: *flew*.",
     "wrong": [
      {
       "a": [
        "flied",
        "flyed"
       ],
       "why": "fly — неправильный глагол: *flew*, без -ed."
      },
      {
       "a": [
        "fly",
        "flies"
       ],
       "why": "Было в прошлом июне → Past Simple: *flew*."
      }
     ],
     "other": "Нужна вторая форма fly.",
     "retry": {
      "q": "Dad ___ (lose) his sunglasses on the beach.",
      "answers": [
       "lost"
      ],
      "why": "lose — неправильный: *lost*.",
      "wrong": [
       {
        "a": [
         "losed",
         "loosed"
        ],
        "why": "lose — неправильный глагол: *lost*, без -ed."
       },
       {
        "a": [
         "lose",
         "loses"
        ],
        "why": "Это уже случилось → Past Simple: *lost*."
       }
      ],
      "other": "Нужна вторая форма lose."
     }
    },
    {
     "q": "Yesterday evening I ___ (walk) along the river.",
     "answers": [
      "walked"
     ],
     "why": "walk — правильный: + -ed → *walked*.",
     "wrong": [
      {
       "a": [
        "walk",
        "walks"
       ],
       "why": "yesterday — прошлое: + -ed → *walked*."
      },
      {
       "a": [
        "walkt",
        "walkd"
       ],
       "why": "Пишем полностью: walk + *ed* → walked."
      }
     ],
     "other": "walk + -ed.",
     "retry": {
      "q": "The children ___ (watch) the dolphins for an hour.",
      "answers": [
       "watched"
      ],
      "why": "watch — правильный: + -ed → *watched*.",
      "wrong": [
       {
        "a": [
         "watch",
         "watches"
        ],
        "why": "Это было в прошлом → *watched*."
       },
       {
        "a": [
         "watcht",
         "wached"
        ],
        "why": "Пишем полностью: watch + *ed* → watched."
       }
      ],
      "other": "watch + -ed."
     }
    },
    {
     "q": "Emma ___ (buy) a straw hat at the market.",
     "answers": [
      "bought"
     ],
     "why": "buy — неправильный: *bought*.",
     "wrong": [
      {
       "a": [
        "buyed",
        "buied"
       ],
       "why": "buy — неправильный глагол: *bought*, без -ed."
      },
      {
       "a": [
        "brought"
       ],
       "why": "brought — от bring («приносить»). От buy — *bought* (без r)."
      },
      {
       "a": [
        "buy",
        "buys"
       ],
       "why": "Это уже случилось → Past Simple: *bought*."
      }
     ],
     "other": "Нужна вторая форма buy.",
     "retry": {
      "q": "In Italy we ___ (eat) pizza every day.",
      "answers": [
       "ate"
      ],
      "why": "eat — неправильный: *ate*.",
      "wrong": [
       {
        "a": [
         "eated"
        ],
        "why": "eat — неправильный глагол: *ate*, без -ed."
       },
       {
        "a": [
         "eat",
         "eats"
        ],
        "why": "Поездка уже была → Past Simple: *ate*."
       }
      ],
      "other": "Нужна вторая форма eat."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Глагол и его прошлое",
   "say": "Соедини глагол с его формой Past Simple.",
   "hint": "Вспомни таблицу неправильных глаголов в памятке.",
   "items": [
    {
     "pairs": [
      {
       "l": "go",
       "r": "went",
       "why": "go — *went*."
      },
      {
       "l": "see",
       "r": "saw",
       "why": "see — *saw*."
      },
      {
       "l": "take",
       "r": "took",
       "why": "take — *took*."
      },
      {
       "l": "swim",
       "r": "swam",
       "why": "swim — *swam*."
      },
      {
       "l": "catch",
       "r": "caught",
       "why": "catch — *caught*."
      },
      {
       "l": "leave",
       "r": "left",
       "why": "leave — *left*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "buy",
        "r": "bought",
        "why": "buy — *bought*."
       },
       {
        "l": "fly",
        "r": "flew",
        "why": "fly — *flew*."
       },
       {
        "l": "eat",
        "r": "ate",
        "why": "eat — *ate*."
       },
       {
        "l": "find",
        "r": "found",
        "why": "find — *found*."
       },
       {
        "l": "sleep",
        "r": "slept",
        "why": "sleep — *slept*."
       },
       {
        "l": "write",
        "r": "wrote",
        "why": "write — *wrote*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как прошли каникулы?",
   "hint": "Рассказываем о том, что уже было: правильные + -ed, неправильные — своя форма.",
   "items": [
    {
     "names": [
      "Kate",
      "Jack"
     ],
     "scene": "Кейт вернулась из поездки и рассказывает Джеку, как провела каникулы.",
     "lines": [
      {
       "who": 1,
       "t": "Hi, Kate! How was your holiday?"
      },
      {
       "who": 0,
       "t": "Amazing! We ___ to Scotland.",
       "opts": [
        {
         "t": "went",
         "ok": true,
         "why": "go — неправильный: *went*."
        },
        {
         "t": "goed",
         "why": "go — неправильный: -ed не добавляют. Нужно *went*."
        },
        {
         "t": "go",
         "why": "Каникулы уже прошли → Past Simple: *went*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! What did you do there?"
      },
      {
       "who": 0,
       "t": "We ___ a lot of old castles.",
       "opts": [
        {
         "t": "visited",
         "ok": true,
         "why": "visit — правильный: *visited*."
        },
        {
         "t": "visit",
         "why": "Это было на каникулах → *visited*."
        },
        {
         "t": "visitted",
         "why": "В visit t не удваивают: *visited*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And I ___ a real golden eagle!",
       "opts": [
        {
         "t": "saw",
         "ok": true,
         "why": "see — неправильный: *saw*."
        },
        {
         "t": "seed",
         "why": "see — неправильный: -ed не добавляют. Нужно *saw*."
        },
        {
         "t": "see",
         "why": "Это уже было → *saw*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Wow! Did you take any photos?"
      },
      {
       "who": 0,
       "t": "Yes, I ___ hundreds!",
       "opts": [
        {
         "t": "took",
         "ok": true,
         "why": "take — неправильный: *took*."
        },
        {
         "t": "taked",
         "why": "take — неправильный: -ed не добавляют. Нужно *took*."
        },
        {
         "t": "take",
         "why": "Фото уже сделаны → *took*."
        }
       ]
      }
     ],
     "why": "went, saw, took — неправильные глаголы; visited — правильный, с -ed.",
     "retry": {
      "names": [
       "Leo",
       "Anna"
      ],
      "scene": "Лео вернулся из летнего лагеря и рассказывает Анне.",
      "lines": [
       {
        "who": 1,
        "t": "Welcome back, Leo! How was the camp?"
       },
       {
        "who": 0,
        "t": "Great! We ___ in tents by a lake.",
        "opts": [
         {
          "t": "slept",
          "ok": true,
          "why": "sleep — неправильный: *slept*."
         },
         {
          "t": "sleeped",
          "why": "sleep — неправильный: -ed не добавляют. Нужно *slept*."
         },
         {
          "t": "sleep",
          "why": "Лагерь уже закончился → *slept*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Brilliant! Did you go fishing?"
       },
       {
        "who": 0,
        "t": "Yes! I ___ a big fish on the first day.",
        "opts": [
         {
          "t": "caught",
          "ok": true,
          "why": "catch — неправильный: *caught*."
         },
         {
          "t": "catched",
          "why": "catch — неправильный: -ed не добавляют. Нужно *caught*."
         },
         {
          "t": "catch",
          "why": "Это было в первый день → *caught*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Really? What did you do with it?"
       },
       {
        "who": 0,
        "t": "We ___ it for dinner!",
        "opts": [
         {
          "t": "cooked",
          "ok": true,
          "why": "cook — правильный: *cooked*."
         },
         {
          "t": "cook",
          "why": "Это уже было → *cooked*."
         },
         {
          "t": "cookt",
          "why": "Пишем полностью: cook + *ed* → cooked."
         }
        ]
       },
       {
        "who": 0,
        "t": "And on the last night, everyone ___ songs around the fire.",
        "opts": [
         {
          "t": "sang",
          "ok": true,
          "why": "sing — неправильный: *sang*."
         },
         {
          "t": "singed",
          "why": "sing — неправильный: -ed не добавляют. Нужно *sang*."
         },
         {
          "t": "sing",
          "why": "Это было в последний вечер → *sang*."
         }
        ]
       }
      ],
      "why": "slept, caught, sang — неправильные глаголы; cooked — правильный, с -ed."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди прошлое",
   "hint": "Past Simple — с -ed или своя форма (went, swam). Глаголы о сегодняшнем дне не отмечай.",
   "items": [
    {
     "task": "Нажми на все глаголы в Past Simple.",
     "text": "Last August my family went to Cornwall. We stayed in a small cottage near the sea. Every morning I swam and my sister played on the beach. It's a beautiful place and I want to go back!",
     "ok": [
      4,
      8,
      19,
      23
     ],
     "notes": {
      "33": "*want* — настоящее время: хочу сейчас.",
      "35": "*go* после to — начальная форма, не прошлое.",
      "27": "*'s* = is — настоящее время."
     },
     "why": "went, swam — неправильные; stayed, played — правильные. It's, want — настоящее время.",
     "retry": {
      "task": "Нажми на все глаголы в Past Simple.",
      "text": "Two years ago we spent a week in Paris. We climbed the Eiffel Tower and ate lots of croissants. Dad bought a funny hat there. Now he wears it every weekend!",
      "ok": [
       4,
       10,
       15,
       20
      ],
      "notes": {
       "27": "*wears* — настоящее время: носит теперь.",
       "13": "Tower — башня, не глагол."
      },
      "why": "spent, ate, bought — неправильные; climbed — правильный. wears — настоящее время."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "Неправильные глаголы не получают -ed. О прошлом — Past Simple, не настоящее.",
   "items": [
    {
     "s": "On the first day we taked a boat trip around the island.",
     "bad": 5,
     "fix": [
      "took"
     ],
     "why": "take — неправильный: *took*.",
     "wrong": [
      {
       "a": [
        "take",
        "takes"
       ],
       "why": "Это было в первый день → Past Simple: *took*."
      }
     ],
     "pick": {
      "2": "first day — верно.",
      "9": "around the island — верно."
     },
     "retry": {
      "s": "At the airport my cousin meeted a famous actor.",
      "bad": 5,
      "fix": [
       "met"
      ],
      "why": "meet — неправильный: *met*.",
      "wrong": [
       {
        "a": [
         "meet",
         "meets"
        ],
        "why": "Это уже случилось → Past Simple: *met*."
       }
      ],
      "pick": {
       "7": "famous actor — верно."
      }
     }
    },
    {
     "s": "Last night we watch a great film at the hotel.",
     "bad": 3,
     "fix": [
      "watched"
     ],
     "why": "Last night — прошлое: watch + ed → *watched*.",
     "wrong": [
      {
       "a": [
        "watches"
       ],
       "why": "Last night — прошлое: *watched*."
      }
     ],
     "pick": {
      "0": "Last night — верно. Ошибка в глаголе."
     },
     "retry": {
      "s": "Yesterday Ann pack her suitcase for the trip.",
      "bad": 2,
      "fix": [
       "packed"
      ],
      "why": "Yesterday — прошлое: pack + ed → *packed*.",
      "wrong": [
       {
        "a": [
         "packs"
        ],
        "why": "Yesterday — прошлое: *packed*."
       }
      ],
      "pick": {
       "0": "Yesterday — верно. Ошибка в глаголе."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи о прошлом",
   "say": "Перепиши предложение целиком, начиная с данных слов.",
   "hint": "Глагол — в Past Simple: правильные + -ed, неправильные — своя форма.",
   "items": [
    {
     "src": "Every summer we go to the seaside.",
     "task": "Начни с *Last summer*.",
     "answers": [
      "Last summer we went to the seaside."
     ],
     "why": "go — неправильный: *went*.",
     "wrong": [
      {
       "a": [
        "Last summer we go to the seaside."
       ],
       "why": "Last summer — прошлое: go → *went*."
      },
      {
       "a": [
        "Last summer we goed to the seaside."
       ],
       "why": "go — неправильный: *went*, без -ed."
      }
     ],
     "other": "Last summer + we + went + to the seaside.",
     "retry": {
      "src": "We stay at Grandma's house in July.",
      "task": "Начни с *Last year*.",
      "answers": [
       "Last year we stayed at Grandma's house in July."
      ],
      "why": "stay — правильный: + -ed → *stayed*.",
      "wrong": [
       {
        "a": [
         "Last year we stay at Grandma's house in July."
        ],
        "why": "Last year — прошлое: + -ed → *stayed*."
       },
       {
        "a": [
         "Last year we staied at Grandma's house in July."
        ],
        "why": "В stay перед y гласная — просто + ed: *stayed*."
       }
      ],
      "other": "Last year + we + stayed + at Grandma's house in July."
     }
    },
    {
     "src": "Dad makes pancakes for breakfast.",
     "task": "Начни с *Yesterday*.",
     "answers": [
      "Yesterday Dad made pancakes for breakfast."
     ],
     "why": "make — неправильный: *made*.",
     "wrong": [
      {
       "a": [
        "Yesterday Dad makes pancakes for breakfast."
       ],
       "why": "Yesterday — прошлое: make → *made*."
      },
      {
       "a": [
        "Yesterday Dad maked pancakes for breakfast."
       ],
       "why": "make — неправильный: *made*, без -ed."
      }
     ],
     "other": "Yesterday + Dad + made + pancakes for breakfast.",
     "retry": {
      "src": "I see dolphins from the boat.",
      "task": "Начни с *Yesterday*.",
      "answers": [
       "Yesterday I saw dolphins from the boat."
      ],
      "why": "see — неправильный: *saw*.",
      "wrong": [
       {
        "a": [
         "Yesterday I see dolphins from the boat."
        ],
        "why": "Yesterday — прошлое: see → *saw*."
       },
       {
        "a": [
         "Yesterday I seed dolphins from the boat."
        ],
        "why": "see — неправильный: *saw*, без -ed."
       }
      ],
      "other": "Yesterday + I + saw + dolphins from the boat."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или ошибка?",
   "say": "Проверь глагол в каждом предложении.",
   "hint": "Неправильные глаголы — своя форма, без -ed: swim → swam, buy → bought.",
   "items": [
    {
     "q": "Правильная ли форма Past Simple?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "We flew to Spain in May.",
       "ok": true,
       "why": "fly — *flew*. Верно.",
       "brief": "flew — верно."
      },
      {
       "s": "I buyed a T-shirt at the market.",
       "ok": false,
       "why": "buy — неправильный: I *bought* a T-shirt.",
       "brief": "Нужно: bought."
      },
      {
       "s": "They arrived at the hotel late.",
       "ok": true,
       "why": "arrive + d — *arrived*. Верно.",
       "brief": "arrived — верно."
      },
      {
       "s": "She leaved her bag on the bus.",
       "ok": false,
       "why": "leave — неправильный: She *left* her bag.",
       "brief": "Нужно: left."
      },
      {
       "s": "We walked to the old bridge.",
       "ok": true,
       "why": "walk + ed — *walked*. Верно.",
       "brief": "walked — верно."
      }
     ],
     "why": "flew, bought, left — неправильные; arrived, walked — правильные.",
     "retry": {
      "q": "Правильная ли форма Past Simple?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "He found a shell on the beach.",
        "ok": true,
        "why": "find — *found*. Верно.",
        "brief": "found — верно."
       },
       {
        "s": "We swimmed in the sea every day.",
        "ok": false,
        "why": "swim — неправильный: We *swam*.",
        "brief": "Нужно: swam."
       },
       {
        "s": "I liked the food in Italy.",
        "ok": true,
        "why": "like + d — *liked*. Верно.",
        "brief": "liked — верно."
       },
       {
        "s": "Mum drinked coffee at a little café.",
        "ok": false,
        "why": "drink — неправильный: Mum *drank* coffee.",
        "brief": "Нужно: drank."
       },
       {
        "s": "They got up early on Saturday.",
        "ok": true,
        "why": "get — *got*. Верно.",
        "brief": "got — верно."
       }
      ],
      "why": "found, swam, drank, got — неправильные; liked — правильный."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Кто + глагол в Past Simple + что + где / когда.",
   "items": [
    {
     "ru": "Мы купили мороженое на пляже.",
     "words": [
      "we",
      "bought",
      "ice",
      "cream",
      "on",
      "the",
      "beach"
     ],
     "extra": [
      "buyed"
     ],
     "answer": "We bought ice cream on the beach.",
     "why": "buy — неправильный: *bought*.",
     "extraWhy": {
      "buyed": "Такой формы нет: buy — неправильный, нужно *bought*."
     },
     "other": "We + bought + ice cream + on the beach.",
     "retry": {
      "ru": "Мой брат потерял телефон в поезде.",
      "words": [
       "my",
       "brother",
       "lost",
       "his",
       "phone",
       "on",
       "the",
       "train"
      ],
      "extra": [
       "losed"
      ],
      "answer": "My brother lost his phone on the train.",
      "why": "lose — неправильный: *lost*.",
      "extraWhy": {
       "losed": "Такой формы нет: lose — неправильный, нужно *lost*."
      },
      "other": "My brother + lost + his phone + on the train."
     }
    },
    {
     "ru": "Вчера мы ходили в музей.",
     "words": [
      "yesterday",
      "we",
      "visited",
      "the",
      "museum"
     ],
     "extra": [
      "visit"
     ],
     "answer": "Yesterday we visited the museum.",
     "alt": [
      "We visited the museum yesterday."
     ],
     "why": "visit — правильный: *visited*.",
     "extraWhy": {
      "visit": "visit — настоящее время. Yesterday → *visited*."
     },
     "other": "Yesterday + we + visited + the museum.",
     "retry": {
      "ru": "Я написал бабушке письмо.",
      "words": [
       "I",
       "wrote",
       "a",
       "letter",
       "to",
       "Gran"
      ],
      "extra": [
       "writed"
      ],
      "answer": "I wrote a letter to Gran.",
      "why": "write — неправильный: *wrote*.",
      "extraWhy": {
       "writed": "Такой формы нет: write — неправильный, нужно *wrote*."
      },
      "other": "I + wrote + a letter + to Gran."
     }
    }
   ]
  }
 ]
};
