/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-past-simple",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Past Simple",
 "title": "Past Simple: правильные и неправильные глаголы (worked, went)",
 "video": "10+/10+/Past Tenses Review + travel and holidays/25.09 Webinar 10+ Past Tenses review + travel, holidays.mp4",
 "memo": {
  "rule": "Past Simple — то, что *было и закончилось*. У правильных глаголов на конце {o:-ed}, неправильные меняются целиком — их форму {p:запоминаем}.",
  "table": {
   "head": [
    "",
    "Как получается",
    "Пример"
   ],
   "rows": [
    [
     "Правильные",
     "глагол + {o:-ed}\n(на -e — только {o:-d})",
     "We talk{o:ed} for hours.\nМы проговорили несколько часов.\nThey move{o:d} to Leeds.\nОни переехали в Лидс."
    ],
    [
     "Неправильные",
     "{p:особая форма} —\n2-я колонка таблицы Irregular Verbs",
     "My aunt {p:came} to stay.\nК нам погостить приехала тётя."
    ]
   ]
  },
  "tables": [
   {
    "title": "Частые неправильные глаголы",
    "head": [
     "Глагол",
     "Past Simple",
     "Перевод"
    ],
    "rows": [
     [
      "go",
      "{p:went}",
      "пошёл, поехал"
     ],
     [
      "meet",
      "{p:met}",
      "встретил, познакомился"
     ],
     [
      "make",
      "{p:made}",
      "сделал"
     ],
     [
      "tell",
      "{p:told}",
      "рассказал"
     ],
     [
      "bring",
      "{p:brought}",
      "принёс"
     ],
     [
      "buy",
      "{p:bought}",
      "купил"
     ],
     [
      "think",
      "{p:thought}",
      "подумал"
     ],
     [
      "feel",
      "{p:felt}",
      "почувствовал"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He goed to the party.",
    "good": "He went to the party.",
    "why": "go — неправильный: *went*, а не + ed."
   },
   {
    "bad": "We meeted at school.",
    "good": "We met at school.",
    "why": "meet → *met*: у неправильных своя форма."
   },
   {
    "bad": "Last night I phone my grandma.",
    "good": "Last night I phoned my grandma.",
    "why": "Было вчера — нужно окончание *-ed*."
   }
  ],
  "remember": "Не уверен, правильный ли глагол? Загляни в таблицу Irregular Verbs в конце учебника: нет его там — добавляй {o:-ed}.",
  "note": "У некоторых глаголов две формы, обе верны: learn → {o:learned} / {p:learnt}, dream → {o:dreamed} / {p:dreamt}, burn → {o:burned} / {p:burnt}.",
  "examples": [
   {
    "en": "I met my best friend at primary school.",
    "ru": "Я познакомился с лучшим другом в начальной школе."
   },
   {
    "en": "We argued a lot when we were little.",
    "ru": "В детстве мы много ссорились."
   },
   {
    "en": "Grandad told us funny stories about his childhood.",
    "ru": "Дедушка рассказывал нам смешные истории о своём детстве."
   },
   {
    "en": "Last Sunday the whole family came to Grandma's birthday.",
    "ru": "В прошлое воскресенье вся семья приехала на день рождения бабушки."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Какая форма?",
   "say": "Все истории — о прошлом. Выбери верную форму глагола.",
   "hint": "Правильный глагол — + ed (на -e — только d). Неправильный — особая форма из таблицы.",
   "items": [
    {
     "q": "Last Sunday the whole family ___ to Grandma's for her 80th birthday.",
     "opts": [
      {
       "t": "came",
       "ok": true,
       "why": "come — неправильный глагол: прошедшая форма *came*."
      },
      {
       "t": "comed",
       "why": "come — неправильный, -ed к нему не добавляют: *came*."
      },
      {
       "t": "come",
       "why": "Это было в прошлое воскресенье — нужна прошедшая форма: *came*."
      }
     ],
     "retry": {
      "q": "For the party my cousin ___ a huge chocolate cake.",
      "opts": [
       {
        "t": "made",
        "ok": true,
        "why": "make — неправильный глагол: *made*."
       },
       {
        "t": "maked",
        "why": "make — неправильный, -ed не добавляем: *made*."
       },
       {
        "t": "make",
        "why": "Праздник уже прошёл — нужна прошедшая форма: *made*."
       }
      ]
     }
    },
    {
     "q": "Before we moved to London, we ___ next door to the Browns.",
     "opts": [
      {
       "t": "lived",
       "ok": true,
       "why": "live — правильный, на -e, поэтому только + d: *lived*."
      },
      {
       "t": "liveed",
       "why": "live кончается на -e — добавляем только d: *lived*."
      },
      {
       "t": "live",
       "why": "Это было до переезда, в прошлом: *lived*."
      }
     ],
     "retry": {
      "q": "When they were little, Ben and his sister ___ about everything.",
      "opts": [
       {
        "t": "argued",
        "ok": true,
        "why": "argue — правильный, на -e, поэтому только + d: *argued*."
       },
       {
        "t": "argueed",
        "why": "argue кончается на -e — добавляем только d: *argued*."
       },
       {
        "t": "argue",
        "why": "Это было в детстве, в прошлом: *argued*."
       }
      ]
     }
    },
    {
     "q": "I ___ my best friend, Kate, at primary school.",
     "opts": [
      {
       "t": "met",
       "ok": true,
       "why": "meet — неправильный глагол: *met*."
      },
      {
       "t": "meeted",
       "why": "meet — неправильный, -ed не добавляем: *met*."
      },
      {
       "t": "meet",
       "why": "Знакомство было в начальной школе, в прошлом: *met*."
      }
     ],
     "retry": {
      "q": "Our grandparents ___ us a puppy for Christmas.",
      "opts": [
       {
        "t": "gave",
        "ok": true,
        "why": "give — неправильный глагол: *gave*."
       },
       {
        "t": "gived",
        "why": "give — неправильный, -ed не добавляем: *gave*."
       },
       {
        "t": "give",
        "why": "Речь о прошлом Рождестве: *gave*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Правильный или неправильный?",
   "say": "Разложи глаголы: какие получают -ed, а какие меняются целиком?",
   "hint": "Вспомни прошедшую форму. Если в ней на конце -ed — глагол правильный.",
   "items": [
    {
     "cols": [
      "Правильный: + ed",
      "Неправильный"
     ],
     "why": "helped, invited, phoned, visited — правильные; told, bought, thought, brought — неправильные.",
     "cards": [
      {
       "t": "help",
       "c": 0,
       "why": "help → *helped*."
      },
      {
       "t": "tell",
       "c": 1,
       "why": "tell → *told*."
      },
      {
       "t": "invite",
       "c": 0,
       "why": "invite → *invited*."
      },
      {
       "t": "buy",
       "c": 1,
       "why": "buy → *bought*."
      },
      {
       "t": "phone",
       "c": 0,
       "why": "phone → *phoned*."
      },
      {
       "t": "think",
       "c": 1,
       "why": "think → *thought*."
      },
      {
       "t": "visit",
       "c": 0,
       "why": "visit → *visited*."
      },
      {
       "t": "bring",
       "c": 1,
       "why": "bring → *brought*."
      }
     ],
     "retry": {
      "cols": [
       "Правильный: + ed",
       "Неправильный"
      ],
      "why": "smiled, married, asked, agreed — правильные; left, felt, taught, fell — неправильные.",
      "cards": [
       {
        "t": "smile",
        "c": 0,
        "why": "smile → *smiled*."
       },
       {
        "t": "leave",
        "c": 1,
        "why": "leave → *left*."
       },
       {
        "t": "marry",
        "c": 0,
        "why": "marry → *married*."
       },
       {
        "t": "feel",
        "c": 1,
        "why": "feel → *felt*."
       },
       {
        "t": "ask",
        "c": 0,
        "why": "ask → *asked*."
       },
       {
        "t": "teach",
        "c": 1,
        "why": "teach → *taught*."
       },
       {
        "t": "agree",
        "c": 0,
        "why": "agree → *agreed*."
       },
       {
        "t": "fall",
        "c": 1,
        "why": "fall → *fell*."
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
   "hint": "Сначала реши: правильный глагол (+ ed) или неправильный (своя форма)?",
   "items": [
    {
     "q": "Grandad ___ us funny stories about his childhood. (tell)",
     "answers": [
      "told"
     ],
     "why": "tell — неправильный: *told*.",
     "wrong": [
      {
       "a": [
        "telled"
       ],
       "why": "tell — неправильный, -ed не добавляем: *told*."
      },
      {
       "a": [
        "tell",
        "tells"
       ],
       "why": "Это было в прошлом — нужна форма *told*."
      }
     ],
     "other": "tell → told.",
     "retry": {
      "q": "Yesterday I ___ my old school friend at the station. (see)",
      "answers": [
       "saw"
      ],
      "why": "see — неправильный: *saw*.",
      "wrong": [
       {
        "a": [
         "seed"
        ],
        "why": "see — неправильный, -ed не добавляем: *saw*."
       },
       {
        "a": [
         "seen"
        ],
        "why": "seen — третья форма, без have её не используют. В Past Simple — *saw*."
       },
       {
        "a": [
         "see",
         "sees"
        ],
        "why": "Это было вчера — нужна форма *saw*."
       }
      ],
      "other": "see → saw."
     }
    },
    {
     "q": "My parents ___ me up to respect other people. (bring)",
     "answers": [
      "brought"
     ],
     "why": "bring — неправильный: *brought* (bring up — воспитывать).",
     "wrong": [
      {
       "a": [
        "bringed",
        "brang"
       ],
       "why": "bring — неправильный: *brought*."
      },
      {
       "a": [
        "bring",
        "brings"
       ],
       "why": "Речь о прошлом — о том, как меня воспитали: *brought*."
      }
     ],
     "other": "bring → brought.",
     "retry": {
      "q": "After the argument, Dan ___ terrible. (feel)",
      "answers": [
       "felt"
      ],
      "why": "feel — неправильный: *felt*.",
      "wrong": [
       {
        "a": [
         "feeled"
        ],
        "why": "feel — неправильный, -ed не добавляем: *felt*."
       },
       {
        "a": [
         "feel",
         "feels"
        ],
        "why": "Это было после ссоры, в прошлом: *felt*."
       }
      ],
      "other": "feel → felt."
     }
    },
    {
     "q": "Mia ___ all her cousins to her birthday party. (invite)",
     "answers": [
      "invited"
     ],
     "why": "invite — правильный, на -e: + d → *invited*.",
     "wrong": [
      {
       "a": [
        "inviteed"
       ],
       "why": "invite кончается на -e — добавляем только d: *invited*."
      },
      {
       "a": [
        "invite",
        "invites"
       ],
       "why": "Праздник был в прошлом: *invited*."
      }
     ],
     "other": "invite + d.",
     "retry": {
      "q": "Last summer Tom ___ his grandparents every weekend. (visit)",
      "answers": [
       "visited"
      ],
      "why": "visit — правильный: + ed → *visited*.",
      "wrong": [
       {
        "a": [
         "visitted"
        ],
        "why": "В visit ударение на первом слоге — t не удваиваем: *visited*."
       },
       {
        "a": [
         "visit",
         "visits"
        ],
        "why": "Это было прошлым летом: *visited*."
       }
      ],
      "other": "visit + ed."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Семейный праздник",
   "hint": "Всё уже произошло. Правильные глаголы — + ed, неправильные — особая форма.",
   "items": [
    {
     "names": [
      "Amy",
      "Jack"
     ],
     "scene": "Эми рассказывает Джеку, как её бабушка с дедушкой отмечали годовщину свадьбы.",
     "lines": [
      {
       "who": 1,
       "t": "How was your grandparents' anniversary party?"
      },
      {
       "who": 0,
       "t": "Brilliant! All our relatives ___ .",
       "opts": [
        {
         "t": "came",
         "ok": true,
         "why": "come — неправильный: *came*."
        },
        {
         "t": "comed",
         "why": "come — неправильный, -ed не добавляем: *came*."
        },
        {
         "t": "come",
         "why": "Праздник уже прошёл: *came*."
        }
       ]
      },
      {
       "who": 1,
       "t": "What about your uncle from Canada?"
      },
      {
       "who": 0,
       "t": "He ___ on Friday, just in time!",
       "opts": [
        {
         "t": "arrived",
         "ok": true,
         "why": "arrive — правильный, на -e: *arrived*."
        },
        {
         "t": "arriveed",
         "why": "На -e добавляем только d: *arrived*."
        },
        {
         "t": "arrive",
         "why": "Это было в пятницу, в прошлом: *arrived*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Then Grandad ___ a lovely speech about their first date.",
       "opts": [
        {
         "t": "made",
         "ok": true,
         "why": "make — неправильный: *made* (make a speech — произнести речь)."
        },
        {
         "t": "maked",
         "why": "make — неправильный, -ed не добавляем: *made*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Aw, that's sweet!"
      },
      {
       "who": 0,
       "t": "It was. And after that we ___ till midnight.",
       "opts": [
        {
         "t": "danced",
         "ok": true,
         "why": "dance — правильный, на -e: *danced*."
        },
        {
         "t": "danceed",
         "why": "На -e добавляем только d: *danced*."
        },
        {
         "t": "dance",
         "why": "Это было на празднике, в прошлом: *danced*."
        }
       ]
      }
     ],
     "why": "came, made — неправильные; arrived, danced — правильные на -e (+ d).",
     "retry": {
      "names": [
       "Sophie",
       "Dan"
      ],
      "scene": "Дэн рассказывает Софи, как помирился с другом.",
      "lines": [
       {
        "who": 0,
        "t": "Are you and Max still angry with each other?"
       },
       {
        "who": 1,
        "t": "No, we ___ things through yesterday.",
        "opts": [
         {
          "t": "talked",
          "ok": true,
          "why": "talk — правильный: *talked*."
         },
         {
          "t": "talkt",
          "why": "Окончание пишем полностью: talk + *ed*."
         },
         {
          "t": "talk",
          "why": "Это было вчера: *talked*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I ___ him first and said sorry.",
        "opts": [
         {
          "t": "phoned",
          "ok": true,
          "why": "phone — правильный, на -e: *phoned*."
         },
         {
          "t": "phoneed",
          "why": "На -e добавляем только d: *phoned*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good for you! And what about Max?"
       },
       {
        "who": 1,
        "t": "He ___ it was his fault too.",
        "opts": [
         {
          "t": "said",
          "ok": true,
          "why": "say — неправильный: *said*."
         },
         {
          "t": "sayed",
          "why": "say — неправильный: *said*."
         },
         {
          "t": "says",
          "why": "Это было вчера — нужна прошедшая форма: *said*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Then we ___ to the cinema together.",
        "opts": [
         {
          "t": "went",
          "ok": true,
          "why": "go — неправильный: *went*."
         },
         {
          "t": "goed",
          "why": "go — неправильный: *went*."
         },
         {
          "t": "gone",
          "why": "gone — третья форма, без have её не используют. В Past Simple — *went*."
         }
        ]
       }
      ],
      "why": "talked, phoned — правильные; said, went — неправильные."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Пары форм",
   "say": "Соедини глагол с его формой Past Simple.",
   "hint": "Все эти глаголы неправильные — вспомни вторую колонку таблицы.",
   "items": [
    {
     "pairs": [
      {
       "l": "go",
       "r": "went",
       "why": "go → *went*."
      },
      {
       "l": "take",
       "r": "took",
       "why": "take → *took*."
      },
      {
       "l": "buy",
       "r": "bought",
       "why": "buy → *bought*."
      },
      {
       "l": "think",
       "r": "thought",
       "why": "think → *thought*."
      },
      {
       "l": "fall",
       "r": "fell",
       "why": "fall → *fell*."
      },
      {
       "l": "leave",
       "r": "left",
       "why": "leave → *left*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "get",
        "r": "got",
        "why": "get → *got*."
       },
       {
        "l": "give",
        "r": "gave",
        "why": "give → *gave*."
       },
       {
        "l": "feel",
        "r": "felt",
        "why": "feel → *felt*."
       },
       {
        "l": "teach",
        "r": "taught",
        "why": "teach → *taught*."
       },
       {
        "l": "write",
        "r": "wrote",
        "why": "write → *wrote*."
       },
       {
        "l": "find",
        "r": "found",
        "why": "find → *found*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "Нажми на слово с ошибкой и впиши его правильно.",
   "hint": "Ошибка в форме глагола: неправильный глагол получил -ed или глагол остался без прошедшей формы.",
   "items": [
    {
     "s": "Yesterday I meeted my cousin in town.",
     "bad": 2,
     "fix": [
      "met"
     ],
     "why": "meet — неправильный: *met*.",
     "wrong": [
      {
       "a": [
        "meet"
       ],
       "why": "Это было вчера — нужна прошедшая форма *met*."
      }
     ],
     "pick": {
      "4": "cousin — верно: «двоюродный брат»."
     },
     "retry": {
      "s": "Last week my sister buyed a present for Mum.",
      "bad": 4,
      "fix": [
       "bought"
      ],
      "why": "buy — неправильный: *bought*.",
      "wrong": [
       {
        "a": [
         "buy"
        ],
        "why": "Это было на прошлой неделе — нужна форма *bought*."
       }
      ],
      "pick": {
       "6": "present — верно: «подарок»."
      }
     }
    },
    {
     "s": "My dad teached me to ride a bike.",
     "bad": 2,
     "fix": [
      "taught"
     ],
     "why": "teach — неправильный: *taught*.",
     "wrong": [
      {
       "a": [
        "teach"
       ],
       "why": "Это было в прошлом — нужна форма *taught*."
      }
     ],
     "pick": {
      "5": "ride — верно: после to глагол в начальной форме."
     },
     "retry": {
      "s": "We feeled really happy at my aunt's wedding.",
      "bad": 1,
      "fix": [
       "felt"
      ],
      "why": "feel — неправильный: *felt*.",
      "wrong": [
       {
        "a": [
         "feel"
        ],
        "why": "Свадьба уже была — нужна форма *felt*."
       }
      ],
      "pick": {
       "7": "wedding — верно: «свадьба»."
      }
     }
    },
    {
     "s": "Last night I phone my grandma.",
     "bad": 3,
     "fix": [
      "phoned"
     ],
     "why": "Было вчера вечером — phone + d: *phoned*.",
     "wrong": [
      {
       "a": [
        "phoneed"
       ],
       "why": "На -e добавляем только d: *phoned*."
      }
     ],
     "pick": {
      "5": "grandma — верно."
     },
     "retry": {
      "s": "On Saturday Ben help his grandad in the garden.",
      "bad": 3,
      "fix": [
       "helped"
      ],
      "why": "Было в субботу — help + ed: *helped*.",
      "wrong": [
       {
        "a": [
         "helps"
        ],
        "why": "Это было в субботу, в прошлом: *helped*."
       }
      ],
      "pick": {
       "5": "grandad — верно."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Неправильные глаголы",
   "hint": "Правильные кончаются на -ed. Остальные формы прошлого — неправильные.",
   "items": [
    {
     "task": "Нажми на все *неправильные* глаголы в прошедшей форме.",
     "text": "Last summer I went to stay with my cousins in Wales. We walked a lot, swam in the sea and played board games. One evening my uncle told us a scary story. I loved every minute and felt sad when I left.",
     "ok": [
      3,
      15,
      27,
      37,
      41
     ],
     "notes": {
      "12": "*walked* — правильный: walk + ed.",
      "20": "*played* — правильный: play + ed.",
      "33": "*loved* — правильный: love + d."
     },
     "why": "Неправильные: went (go), swam (swim), told (tell), felt (feel), left (leave). walked, played, loved — правильные (-ed).",
     "retry": {
      "task": "Нажми на все *неправильные* глаголы в прошедшей форме.",
      "text": "My parents met at university. They studied together and became good friends. One day Dad asked Mum out, and she said yes. They got married two years later.",
      "ok": [
       2,
       9,
       20,
       23
      ],
      "notes": {
       "6": "*studied* — правильный: study → studied.",
       "15": "*asked* — правильный: ask + ed."
      },
      "why": "Неправильные: met (meet), became (become), said (say), got (get). studied, asked — правильные (-ed)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи о прошлом",
   "say": "Перепиши предложение целиком, начиная с данных слов.",
   "hint": "Глагол — в Past Simple: + ed или форма из таблицы неправильных глаголов.",
   "items": [
    {
     "src": "My brother and I share a room.",
     "task": "Начни с *When we were kids,*",
     "answers": [
      "When we were kids, my brother and I shared a room."
     ],
     "why": "share — правильный, на -e: *shared*.",
     "wrong": [
      {
       "a": [
        "When we were kids, my brother and I share a room."
       ],
       "why": "Речь о детстве, о прошлом: *shared*."
      },
      {
       "a": [
        "When we were kids, my brother and I shareed a room."
       ],
       "why": "На -e добавляем только d: *shared*."
      }
     ],
     "other": "When we were kids, my brother and I + shared + a room.",
     "retry": {
      "src": "Our family has dinner together every evening.",
      "task": "Начни с *When I was little,*",
      "answers": [
       "When I was little, our family had dinner together every evening."
      ],
      "why": "have — неправильный: *had*.",
      "wrong": [
       {
        "a": [
         "When I was little, our family has dinner together every evening."
        ],
        "why": "Речь о детстве, о прошлом: *had*."
       },
       {
        "a": [
         "When I was little, our family haved dinner together every evening."
        ],
        "why": "have — неправильный: *had*."
       }
      ],
      "other": "When I was little, our family + had + dinner together every evening."
     }
    },
    {
     "src": "Kate writes to her pen friend in Australia.",
     "task": "Начни с *Last week*",
     "answers": [
      "Last week Kate wrote to her pen friend in Australia.",
      "Last week, Kate wrote to her pen friend in Australia."
     ],
     "why": "write — неправильный: *wrote*.",
     "wrong": [
      {
       "a": [
        "Last week Kate writed to her pen friend in Australia."
       ],
       "why": "write — неправильный: *wrote*."
      },
      {
       "a": [
        "Last week Kate writes to her pen friend in Australia."
       ],
       "why": "Last week — прошлое: *wrote*."
      }
     ],
     "other": "Last week + Kate + wrote + to her pen friend in Australia.",
     "retry": {
      "src": "Uncle Jim brings us presents.",
      "task": "Начни с *Last Christmas*",
      "answers": [
       "Last Christmas Uncle Jim brought us presents.",
       "Last Christmas, Uncle Jim brought us presents."
      ],
      "why": "bring — неправильный: *brought*.",
      "wrong": [
       {
        "a": [
         "Last Christmas Uncle Jim bringed us presents.",
         "Last Christmas Uncle Jim brang us presents."
        ],
        "why": "bring — неправильный: *brought*."
       },
       {
        "a": [
         "Last Christmas Uncle Jim brings us presents."
        ],
        "why": "Last Christmas — прошлое: *brought*."
       }
      ],
      "other": "Last Christmas + Uncle Jim + brought + us presents."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Посмотри, как образована каждая форма: + ed или особая форма?",
   "items": [
    {
     "q": "Четыре глагола правильные, один — неправильный. Найди его.",
     "cards": [
      {
       "t": "invited",
       "why": "invite + d — правильный."
      },
      {
       "t": "helped",
       "why": "help + ed — правильный."
      },
      {
       "t": "thought",
       "ok": true,
       "why": "Лишнее: think → *thought* — неправильный глагол, без -ed."
      },
      {
       "t": "smiled",
       "why": "smile + d — правильный."
      },
      {
       "t": "phoned",
       "why": "phone + d — правильный."
      }
     ],
     "why": "invited, helped, smiled, phoned — правильные. thought — неправильный.",
     "retry": {
      "q": "Четыре глагола неправильные, один — правильный. Найди его.",
      "cards": [
       {
        "t": "went",
        "why": "go → went — неправильный."
       },
       {
        "t": "took",
        "why": "take → took — неправильный."
       },
       {
        "t": "wanted",
        "ok": true,
        "why": "Лишнее: want + ed — правильный глагол."
       },
       {
        "t": "gave",
        "why": "give → gave — неправильный."
       },
       {
        "t": "made",
        "why": "make → made — неправильный."
       }
      ],
      "why": "went, took, gave, made — неправильные. wanted — правильный (+ ed)."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или ошибка?",
   "say": "Проверь форму Past Simple в каждом предложении.",
   "hint": "Неправильные глаголы -ed не получают. Помни: у некоторых глаголов две верные формы (learned / learnt).",
   "items": [
    {
     "q": "Верно ли написан глагол?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "We meeted at a party.",
       "ok": false,
       "why": "meet — неправильный: *met*.",
       "brief": "Нужно: met."
      },
      {
       "s": "She learnt to swim at six.",
       "ok": true,
       "why": "learnt — верная форма (как и learned).",
       "brief": "learnt — верно."
      },
      {
       "s": "They moved to Leeds in 2015.",
       "ok": true,
       "why": "move + d — правильный глагол. Верно.",
       "brief": "moved — верно."
      },
      {
       "s": "He buyed a new phone.",
       "ok": false,
       "why": "buy — неправильный: *bought*.",
       "brief": "Нужно: bought."
      },
      {
       "s": "My parents got married in Spain.",
       "ok": true,
       "why": "get → got. Верно.",
       "brief": "got — верно."
      }
     ],
     "why": "met, bought — неправильные глаголы; learnt (= learned), moved, got — верно.",
     "retry": {
      "q": "Верно ли написан глагол?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "I thinked about you all day.",
        "ok": false,
        "why": "think — неправильный: *thought*.",
        "brief": "Нужно: thought."
       },
       {
        "s": "Grandma dreamt about her old house.",
        "ok": true,
        "why": "dreamt — верная форма (как и dreamed).",
        "brief": "dreamt — верно."
       },
       {
        "s": "We stayed up very late.",
        "ok": true,
        "why": "stay + ed. Верно.",
        "brief": "stayed — верно."
       },
       {
        "s": "He falled off his bike.",
        "ok": false,
        "why": "fall — неправильный: *fell*.",
        "brief": "Нужно: fell."
       },
       {
        "s": "Our neighbours came round for tea.",
        "ok": true,
        "why": "come → came. Верно.",
        "brief": "came — верно."
       }
      ],
      "why": "thought, fell — неправильные глаголы; dreamt (= dreamed), stayed, came — верно."
     }
    }
   ]
  }
 ]
};
