/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-present-continuous-future",
 "grade": 7,
 "group": "10+",
 "module": "Module 1 · Lifestyles",
 "topic": "Present Continuous",
 "title": "Present Continuous: I'm meeting Tom tonight",
 "video": "10+/10+/Your schedule + Present Continuous for future meaning/Your schedule + Present Continuous for future meaning.mp4",
 "memo": {
  "rule": "Present Continuous бывает и о *будущем* — когда мы уже *договорились* и всё запланировано: время назначено, билеты куплены. Слово о времени (tonight, tomorrow, next week) называем обязательно.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Сейчас",
     "He {b:is} play{o:ing} tennis {p:now}.\nОн сейчас играет в теннис."
    ],
    [
     "Будущее —\nуже договорились",
     "He {b:is} play{o:ing} tennis {p:this afternoon}.\nСегодня днём он играет в теннис."
    ],
    [
     "Спросить\nо планах",
     "What {b:are} you do{o:ing} {p:at the weekend}?\nЧто ты делаешь в выходные?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Слова о будущем",
    "head": [
     "",
     "Слова"
    ],
    "rows": [
     [
      "Когда",
      "{p:tonight} · {p:tomorrow} · {p:this afternoon / evening} · {p:at the weekend}"
     ],
     [
      "Дни и даты",
      "{p:on Saturday} · {p:next week / month} · {p:in July} · {p:at 5 o'clock}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I meet Tom tonight.",
    "good": "I'm meeting Tom tonight.",
    "why": "Договорились о встрече — Present Continuous."
   },
   {
    "bad": "We flying to Spain on Monday.",
    "good": "We're flying to Spain on Monday.",
    "why": "Без *am / is / are* не обойтись."
   },
   {
    "bad": "What do you do tomorrow?",
    "good": "What are you doing tomorrow?",
    "why": "Спрашиваем о планах — Present Continuous."
   }
  ],
  "remember": "Уже договорились + слово о будущем (tonight, tomorrow, next week) — {b:am / is / are} + глагол с {o:-ing}. По-русски тоже говорим в настоящем: «Завтра я играю в теннис».",
  "note": "Без слова о времени непонятно, сейчас это или потом: I'm meeting Tom — «Я встречаюсь с Томом» (сейчас? завтра?). Поэтому время называем.",
  "examples": [
   {
    "en": "I'm visiting my grandparents on Saturday.",
    "ru": "В субботу я еду к бабушке с дедушкой."
   },
   {
    "en": "We're flying to Paris next Friday. We've got the tickets!",
    "ru": "В следующую пятницу мы летим в Париж. Билеты уже есть!"
   },
   {
    "en": "What are you doing this evening?",
    "ru": "Что ты делаешь сегодня вечером?"
   },
   {
    "en": "My cousins are coming to stay next week.",
    "ru": "На следующей неделе к нам приезжают двоюродные братья."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Уже договорились, и есть слово о будущем — am / is / are + -ing. В вопросе am / is / are стоит перед тем, кто делает.",
   "items": [
    {
     "q": "I can't come to your party on Saturday. I ___ my grandparents.",
     "opts": [
      {
       "t": "am visiting",
       "ok": true,
       "why": "О поездке в субботу уже договорились — запланированное будущее: *am visiting*."
      },
      {
       "t": "visit",
       "why": "*visit* — «навещаю обычно». А здесь договорённость на конкретную субботу: *am visiting*."
      },
      {
       "t": "visiting",
       "why": "Без *am* не обойтись: *am visiting*."
      }
     ],
     "retry": {
      "q": "Sorry, I'm busy tomorrow. I ___ the dentist at 4.",
      "opts": [
       {
        "t": "am seeing",
        "ok": true,
        "why": "Запись к стоматологу на завтра уже есть — запланированное будущее: *am seeing*."
       },
       {
        "t": "see",
        "why": "*see* — «вижу, хожу обычно». А здесь договорённость на завтра в 4: *am seeing*."
       },
       {
        "t": "seeing",
        "why": "Без *am* не обойтись: *am seeing*."
       }
      ]
     }
    },
    {
     "q": "We ___ to Paris next Friday. We've got the tickets!",
     "opts": [
      {
       "t": "are flying",
       "ok": true,
       "why": "Билеты куплены — всё запланировано: *are flying*."
      },
      {
       "t": "fly",
       "why": "*fly* — «летаем обычно». А здесь договорённость: билеты уже есть — *are flying*."
      },
      {
       "t": "is flying",
       "why": "We — «мы»: нужно *are*, а не is."
      }
     ],
     "retry": {
      "q": "My parents ___ a new car next week. They've already chosen it.",
      "opts": [
       {
        "t": "are buying",
        "ok": true,
        "why": "Машину уже выбрали — покупка запланирована: *are buying*."
       },
       {
        "t": "buy",
        "why": "*buy* — «покупают обычно». А здесь договорённость на следующую неделю: *are buying*."
       },
       {
        "t": "is buying",
        "why": "My parents — «они»: нужно *are*, а не is."
       }
      ]
     }
    },
    {
     "q": "What ___ this evening?",
     "opts": [
      {
       "t": "are you doing",
       "ok": true,
       "why": "Спрашиваем о планах на вечер: *are you doing*."
      },
      {
       "t": "do you do",
       "why": "*do you do* — «что ты делаешь обычно». О планах на этот вечер — *are you doing*."
      },
      {
       "t": "you are doing",
       "why": "В вопросе *are* ставим перед you: What *are you doing*?"
      }
     ],
     "retry": {
      "q": "Where ___ on holiday this summer?",
      "opts": [
       {
        "t": "are you going",
        "ok": true,
        "why": "Спрашиваем о планах на лето: *are you going*."
       },
       {
        "t": "do you go",
        "why": "*do you go* — «куда ты ездишь обычно». О планах на это лето — *are you going*."
       },
       {
        "t": "you are going",
        "why": "В вопросе *are* ставим перед you: Where *are you going*?"
       }
      ]
     }
    },
    {
     "q": "Tom ___ football with his friends after school today.",
     "opts": [
      {
       "t": "is playing",
       "ok": true,
       "why": "Сегодня после школы — уже договорились: *is playing*."
      },
      {
       "t": "plays",
       "why": "*plays* — «играет обычно». А здесь договорённость на сегодня: *is playing*."
      },
      {
       "t": "are playing",
       "why": "Tom — «он»: нужно *is*, а не are."
      }
     ],
     "retry": {
      "q": "Kate ___ a party on Saturday. Are you coming?",
      "opts": [
       {
        "t": "is having",
        "ok": true,
        "why": "Вечеринка уже назначена на субботу: *is having*."
       },
       {
        "t": "has",
        "why": "*has* — «бывает обычно» или «у неё есть». А здесь договорённость на субботу: *is having*."
       },
       {
        "t": "are having",
        "why": "Kate — «она»: нужно *is*, а не are."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Сейчас или в будущем?",
   "say": "Все предложения — в Present Continuous. Разложи их по смыслу.",
   "hint": "Смотри на слово о времени: now, Look!, Shh! — сейчас. tonight, tomorrow, on Sunday, next week — будущее.",
   "items": [
    {
     "cols": [
      "Прямо сейчас",
      "Будущее (уже договорились)"
     ],
     "why": "Форма одна — am / is / are + -ing. Что это: сейчас или план, — подсказывает слово о времени.",
     "cards": [
      {
       "t": "I'm doing my homework now.",
       "c": 0,
       "why": "*now* — прямо сейчас."
      },
      {
       "t": "I'm meeting Lucy at the cinema tonight.",
       "c": 1,
       "why": "*tonight* — сегодня вечером, уже договорились."
      },
      {
       "t": "Look! Dad is washing the car.",
       "c": 0,
       "why": "*Look!* — прямо сейчас."
      },
      {
       "t": "We're having a picnic on Sunday.",
       "c": 1,
       "why": "*on Sunday* — план на воскресенье."
      },
      {
       "t": "Shh! Grandma is sleeping.",
       "c": 0,
       "why": "*Shh!* — прямо сейчас."
      },
      {
       "t": "My cousins are coming to stay next week.",
       "c": 1,
       "why": "*next week* — план на следующую неделю."
      }
     ],
     "retry": {
      "cols": [
       "Прямо сейчас",
       "Будущее (уже договорились)"
      ],
      "why": "Форма одна — am / is / are + -ing. Что это: сейчас или план, — подсказывает слово о времени.",
      "cards": [
       {
        "t": "Listen! Someone is playing the guitar.",
        "c": 0,
        "why": "*Listen!* — прямо сейчас."
       },
       {
        "t": "Mum is flying to London tomorrow.",
        "c": 1,
        "why": "*tomorrow* — план на завтра."
       },
       {
        "t": "Be quiet! I'm watching a film.",
        "c": 0,
        "why": "*Be quiet!* — прямо сейчас."
       },
       {
        "t": "We're moving to a new flat next month.",
        "c": 1,
        "why": "*next month* — план на следующий месяц."
       },
       {
        "t": "Hurry up! The taxi is waiting.",
        "c": 0,
        "why": "*Hurry up!* — такси ждёт прямо сейчас."
       },
       {
        "t": "Ben is playing in a concert on Friday evening.",
        "c": 1,
        "why": "*on Friday evening* — план на пятницу."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Планы на выходные",
   "hint": "О договорённостях и в вопросах о планах — am / is / are + -ing.",
   "items": [
    {
     "names": [
      "Mia",
      "Leo"
     ],
     "scene": "Мия и Лео выходят из школы в пятницу и обсуждают планы на выходные.",
     "lines": [
      {
       "who": 0,
       "t": "Hi Leo! What ___ at the weekend?",
       "opts": [
        {
         "t": "are you doing",
         "ok": true,
         "why": "Спрашиваем о планах: *are you doing*."
        },
        {
         "t": "do you do",
         "why": "*do you do* — «что ты делаешь обычно». О планах на эти выходные — *are you doing*."
        },
        {
         "t": "you are doing",
         "why": "В вопросе *are* стоит перед you: *are you doing*."
        }
       ]
      },
      {
       "who": 1,
       "t": "On Saturday morning I ___ tennis with my dad. We've booked a court.",
       "opts": [
        {
         "t": "am playing",
         "ok": true,
         "why": "Корт забронирован — уже договорились: *am playing*."
        },
        {
         "t": "play",
         "why": "*play* — «играю обычно». А тут договорённость на субботу: *am playing*."
        },
        {
         "t": "is playing",
         "why": "С *I* — *am*: am playing."
        }
       ]
      },
      {
       "who": 0,
       "t": "And in the afternoon?"
      },
      {
       "who": 1,
       "t": "My cousins ___ from Moscow. Mum is meeting them at the station at 3.",
       "opts": [
        {
         "t": "are arriving",
         "ok": true,
         "why": "Их встречают в 3 — приезд запланирован: *are arriving*."
        },
        {
         "t": "arrive",
         "why": "*arrive* — «приезжают обычно». А это конкретный приезд в субботу: *are arriving*."
        },
        {
         "t": "is arriving",
         "why": "My cousins — «они»: нужно *are*, а не is."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! I ___ a party on Sunday. Do you want to come?",
       "opts": [
        {
         "t": "am having",
         "ok": true,
         "why": "Праздник уже назначен на воскресенье: *am having*."
        },
        {
         "t": "have",
         "why": "*have* — «устраиваю обычно». А вечеринка назначена на это воскресенье: *am having*."
        },
        {
         "t": "are having",
         "why": "С *I* — *am*: am having."
        }
       ]
      },
      {
       "who": 1,
       "t": "I'd love to! Thanks!"
      }
     ],
     "why": "Мия и Лео говорят о том, о чём уже договорились на выходные, — Present Continuous со словом о будущем.",
     "retry": {
      "names": [
       "Dan",
       "Sophie"
      ],
      "scene": "Дэн хочет позвать Софи в новый спортивный центр.",
      "lines": [
       {
        "who": 0,
        "t": "Sophie, are you free tomorrow evening?"
       },
       {
        "who": 1,
        "t": "Sorry, I ___ my grandma. It's her birthday.",
        "opts": [
         {
          "t": "am visiting",
          "ok": true,
          "why": "День рождения бабушки — поездка уже запланирована: *am visiting*."
         },
         {
          "t": "visit",
          "why": "*visit* — «навещаю обычно». А здесь договорённость на завтра: *am visiting*."
         },
         {
          "t": "visiting",
          "why": "Без *am* не обойтись: *am visiting*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What about Friday? We ___ to the new sports centre. Do you want to come?",
        "opts": [
         {
          "t": "are going",
          "ok": true,
          "why": "Поход в пятницу уже запланирован: *are going*."
         },
         {
          "t": "go",
          "why": "*go* — «ходим обычно». А здесь план на эту пятницу: *are going*."
         },
         {
          "t": "is going",
          "why": "We — «мы»: нужно *are*, а не is."
         }
        ]
       },
       {
        "who": 1,
        "t": "Friday is OK. What time ___?",
        "opts": [
         {
          "t": "are you leaving",
          "ok": true,
          "why": "Спрашиваем о планах: *are you leaving*."
         },
         {
          "t": "do you leave",
          "why": "*do you leave* — «во сколько вы выходите обычно». О планах на пятницу — *are you leaving*."
         },
         {
          "t": "you are leaving",
          "why": "В вопросе *are* стоит перед you: *are you leaving*."
         }
        ]
       },
       {
        "who": 0,
        "t": "At 5. My dad ___ us there in his car.",
        "opts": [
         {
          "t": "is driving",
          "ok": true,
          "why": "Папа уже согласился отвезти — договорённость: *is driving*."
         },
         {
          "t": "drives",
          "why": "*drives* — «возит обычно». А здесь договорённость на пятницу: *is driving*."
         },
         {
          "t": "are driving",
          "why": "My dad — «он»: нужно *is*, а не are."
         }
        ]
       }
      ],
      "why": "Дэн и Софи говорят о том, о чём уже договорились, — Present Continuous со словом о будущем."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Всё уже запланировано. Впиши глагол в Present Continuous. Сокращения (isn't, aren't) тоже засчитаем.",
   "hint": "am / is / are + глагол с -ing. I — am, he / she / it — is, you / we / they — are.",
   "items": [
    {
     "q": "We ___ (have) a barbecue on Saturday. Can you come?",
     "answers": [
      "are having"
     ],
     "why": "Барбекю назначено на субботу: *are having*.",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "*have* — «устраиваем обычно». А это план на субботу: *are having*."
      },
      {
       "a": [
        "is having"
       ],
       "why": "We — «мы»: нужно *are*, а не is."
      },
      {
       "a": [
        "are haveing"
       ],
       "why": "Перед -ing немое e уходит: have → *having*."
      }
     ],
     "other": "Нужно are + глагол с -ing.",
     "retry": {
      "q": "My sister ___ (get) married next month!",
      "answers": [
       "is getting"
      ],
      "why": "Свадьба назначена на следующий месяц: *is getting*.",
      "wrong": [
       {
        "a": [
         "gets"
        ],
        "why": "*gets* — так говорят о том, что бывает регулярно. А свадьба — план на следующий месяц: *is getting*."
       },
       {
        "a": [
         "are getting"
        ],
        "why": "My sister — «она»: нужно *is*, а не are."
       },
       {
        "a": [
         "is geting"
        ],
        "why": "У get перед -ing буква t удваивается: *getting*."
       }
      ],
      "other": "Нужно is + глагол с -ing."
     }
    },
    {
     "q": "I ___ (meet) Lucy at the station at 6 tonight.",
     "answers": [
      "am meeting",
      "'m meeting"
     ],
     "why": "Встреча назначена на 6 вечера: *am meeting*.",
     "wrong": [
      {
       "a": [
        "meet"
       ],
       "why": "*meet* — «встречаю обычно». А это договорённость на сегодня: *am meeting*."
      },
      {
       "a": [
        "is meeting"
       ],
       "why": "С *I* — *am*: am meeting."
      }
     ],
     "other": "Нужно am + глагол с -ing.",
     "retry": {
      "q": "I ___ (go) to the dentist tomorrow morning.",
      "answers": [
       "am going",
       "'m going"
      ],
      "why": "Запись к стоматологу на завтра: *am going*.",
      "wrong": [
       {
        "a": [
         "go"
        ],
        "why": "*go* — «хожу обычно». А это договорённость на завтра: *am going*."
       },
       {
        "a": [
         "is going"
        ],
        "why": "С *I* — *am*: am going."
       }
      ],
      "other": "Нужно am + глагол с -ing."
     }
    },
    {
     "q": "Our teacher ___ (not / come) to school tomorrow — she's ill.",
     "answers": [
      "isn't coming",
      "is not coming"
     ],
     "why": "Учительница завтра не придёт — это уже известно: *isn't coming*.",
     "wrong": [
      {
       "a": [
        "doesn't come",
        "does not come"
       ],
       "why": "*doesn't come* — «не приходит вообще». А здесь о завтра: *isn't coming*."
      },
      {
       "a": [
        "aren't coming",
        "are not coming"
       ],
       "why": "Our teacher — «она»: нужно *isn't*, а не aren't."
      }
     ],
     "other": "Нужно isn't + глагол с -ing.",
     "retry": {
      "q": "We ___ (not / go) to the seaside this weekend — the weather is terrible.",
      "answers": [
       "aren't going",
       "are not going"
      ],
      "why": "Поездку на эти выходные уже отменили: *aren't going*.",
      "wrong": [
       {
        "a": [
         "don't go",
         "do not go"
        ],
        "why": "*don't go* — «не ездим вообще». А здесь об этих выходных: *aren't going*."
       },
       {
        "a": [
         "isn't going",
         "is not going"
        ],
        "why": "We — «мы»: нужно *aren't*, а не isn't."
       }
      ],
      "other": "Нужно aren't + глагол с -ing."
     }
    },
    {
     "q": "My parents ___ (fly) to Rome on Friday.",
     "answers": [
      "are flying"
     ],
     "why": "Полёт в пятницу запланирован: *are flying*.",
     "wrong": [
      {
       "a": [
        "fly"
       ],
       "why": "*fly* — «летают обычно». А это план на пятницу: *are flying*."
      },
      {
       "a": [
        "is flying"
       ],
       "why": "My parents — «они»: нужно *are*, а не is."
      }
     ],
     "other": "Нужно are + глагол с -ing.",
     "retry": {
      "q": "Tom and Ann ___ (play) in the school concert tomorrow.",
      "answers": [
       "are playing"
      ],
      "why": "Концерт завтра, они уже записаны: *are playing*.",
      "wrong": [
       {
        "a": [
         "play"
        ],
        "why": "*play* — «играют обычно». А это план на завтра: *are playing*."
       },
       {
        "a": [
         "is playing"
        ],
        "why": "Tom and Ann — «они»: нужно *are*, а не is."
       }
      ],
      "other": "Нужно are + глагол с -ing."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос и ответ",
   "say": "Подбери ответ к каждому вопросу о планах.",
   "hint": "Смотри на вопросительное слово: What — что, Where — куда, When — когда, Who — кто, кого, с кем, Are you…? — да или нет.",
   "items": [
    {
     "pairs": [
      {
       "l": "What are you doing tonight?",
       "r": "I'm going to the cinema with Kate.",
       "why": "What — «что делаешь»: иду в кино."
      },
      {
       "l": "Where are you going on holiday?",
       "r": "We're flying to Spain.",
       "why": "Where — «куда»: в Испанию."
      },
      {
       "l": "When are your cousins arriving?",
       "r": "On Friday morning.",
       "why": "When — «когда»: в пятницу утром."
      },
      {
       "l": "Who are you meeting after school?",
       "r": "My best friend, Sam.",
       "why": "Who — «с кем»: с лучшим другом."
      },
      {
       "l": "Are you coming to my party?",
       "r": "Sorry, I'm visiting my grandma.",
       "why": "Вопрос «да или нет»: нет, уже есть другие планы."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "What are you doing on Saturday?",
        "r": "I'm playing football in the park.",
        "why": "What — «что делаешь»: играю в футбол."
       },
       {
        "l": "Where is your dad going tomorrow?",
        "r": "He's going to London on business.",
        "why": "Where — «куда»: в Лондон."
       },
       {
        "l": "When are you leaving?",
        "r": "At 7 am.",
        "why": "When — «когда»: в 7 утра."
       },
       {
        "l": "Who is Lucy inviting to her party?",
        "r": "All her classmates.",
        "why": "Who — «кого»: всех одноклассников."
       },
       {
        "l": "Are you having lunch with us?",
        "r": "No, I'm eating at school today.",
        "why": "Вопрос «да или нет»: нет, обедаю в школе."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи о планах",
   "say": "Перепиши запись из ежедневника полным предложением в Present Continuous. Сокращения (I'm, we're) тоже засчитаем.",
   "hint": "Кто + am / is / are + глагол с -ing + когда. В вопросе am / is / are — перед тем, кто делает.",
   "items": [
    {
     "src": "Kate's diary: Saturday — visit Grandma",
     "task": "Напиши о планах Кейт: Kate …",
     "answers": [
      "Kate is visiting her grandma on Saturday.",
      "Kate's visiting her grandma on Saturday.",
      "On Saturday Kate is visiting her grandma.",
      "On Saturday Kate's visiting her grandma.",
      "Kate is visiting Grandma on Saturday.",
      "Kate's visiting Grandma on Saturday.",
      "On Saturday Kate is visiting Grandma.",
      "On Saturday Kate's visiting Grandma."
     ],
     "why": "План на субботу: Kate *is visiting* her grandma on Saturday.",
     "wrong": [
      {
       "a": [
        "Kate visits her grandma on Saturday.",
        "Kate visits Grandma on Saturday."
       ],
       "why": "*visits* — «навещает обычно». Это договорённость: *is visiting*."
      },
      {
       "a": [
        "Kate visiting her grandma on Saturday.",
        "Kate visiting Grandma on Saturday."
       ],
       "why": "Без *is* не обойтись: Kate *is visiting*."
      }
     ],
     "other": "Схема: Kate + is + visiting + her grandma + on Saturday.",
     "retry": {
      "src": "Dan's diary: Friday — meet Sam at the café",
      "task": "Напиши о планах Дэна: Dan …",
      "answers": [
       "Dan is meeting Sam at the café on Friday.",
       "Dan's meeting Sam at the café on Friday.",
       "On Friday Dan is meeting Sam at the café.",
       "On Friday Dan's meeting Sam at the café."
      ],
      "why": "План на пятницу: Dan *is meeting* Sam at the café on Friday.",
      "wrong": [
       {
        "a": [
         "Dan meets Sam at the café on Friday."
        ],
        "why": "*meets* — «встречает обычно». Это договорённость: *is meeting*."
       },
       {
        "a": [
         "Dan meeting Sam at the café on Friday."
        ],
        "why": "Без *is* не обойтись: Dan *is meeting*."
       }
      ],
      "other": "Схема: Dan + is + meeting + Sam at the café + on Friday."
     }
    },
    {
     "src": "Our plans: Sunday — have a picnic",
     "task": "Напиши о ваших планах: We …",
     "answers": [
      "We are having a picnic on Sunday.",
      "We're having a picnic on Sunday.",
      "On Sunday we are having a picnic.",
      "On Sunday we're having a picnic."
     ],
     "why": "План на воскресенье: We *are having* a picnic on Sunday.",
     "wrong": [
      {
       "a": [
        "We have a picnic on Sunday."
       ],
       "why": "*have* — «устраиваем обычно». Это договорённость: *are having*."
      },
      {
       "a": [
        "We are have a picnic on Sunday."
       ],
       "why": "После are нужен глагол с -ing: *having*."
      }
     ],
     "other": "Схема: We + are + having + a picnic + on Sunday.",
     "retry": {
      "src": "Our plans: next week — move to a new flat",
      "task": "Напиши о ваших планах: We …",
      "answers": [
       "We are moving to a new flat next week.",
       "We're moving to a new flat next week.",
       "Next week we are moving to a new flat.",
       "Next week we're moving to a new flat."
      ],
      "why": "План на следующую неделю: We *are moving* to a new flat next week.",
      "wrong": [
       {
        "a": [
         "We move to a new flat next week."
        ],
        "why": "*move* — «переезжаем обычно». Это договорённость: *are moving*."
       },
       {
        "a": [
         "We are moveing to a new flat next week."
        ],
        "why": "Перед -ing немое e уходит: move → *moving*."
       }
      ],
      "other": "Схема: We + are + moving + to a new flat + next week."
     }
    },
    {
     "src": "Спроси Тома, что он делает сегодня вечером. (what / do / tonight)",
     "task": "Напиши вопрос: What …",
     "answers": [
      "What are you doing tonight?"
     ],
     "why": "Вопрос о планах: What *are you doing* tonight?",
     "wrong": [
      {
       "a": [
        "What do you do tonight?"
       ],
       "why": "*do you do* — «что ты делаешь обычно». О планах на вечер — *are you doing*."
      },
      {
       "a": [
        "What you are doing tonight?"
       ],
       "why": "В вопросе *are* ставим перед you: What *are you* doing?"
      }
     ],
     "other": "Схема: What + are + you + doing + tonight?",
     "retry": {
      "src": "Спроси Энн, куда она едет на выходных. (where / go / at the weekend)",
      "task": "Напиши вопрос: Where …",
      "answers": [
       "Where are you going at the weekend?"
      ],
      "why": "Вопрос о планах: Where *are you going* at the weekend?",
      "wrong": [
       {
        "a": [
         "Where do you go at the weekend?"
        ],
        "why": "*do you go* — «куда ты ездишь обычно». О планах на эти выходные — *are you going*."
       },
       {
        "a": [
         "Where you are going at the weekend?"
        ],
        "why": "В вопросе *are* ставим перед you: Where *are you* going?"
       }
      ],
      "other": "Схема: Where + are + you + going + at the weekend?"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Сейчас или потом?",
   "hint": "Смотри на слово о времени рядом с глаголом: now, right now, Listen — сейчас; tomorrow, tonight, on Saturday — будущее.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые говорят о *планах на будущее* (а не о том, что идёт сейчас).",
     "why": "Форма одна — am / is / are + -ing. О будущем говорят слова tomorrow, tonight, on Saturday, on Sunday.",
     "text": "I'm sitting in my room now and I'm packing my bag. Tomorrow I'm flying to Scotland! On Saturday my uncle is taking me to the mountains. On Sunday we're having a big family lunch. Oh, Mum is calling me for dinner!",
     "ok": [
      13,
      21,
      29
     ],
     "notes": {
      "13": "*Tomorrow I'm flying* — завтра лечу: план.",
      "21": "*On Saturday… is taking* — в субботу повезёт: план.",
      "29": "*On Sunday we're having* — в воскресенье будет обед: план.",
      "1": "*now* — сижу прямо сейчас, это не план.",
      "8": "Собираю сумку прямо сейчас — это не план.",
      "37": "Мама зовёт прямо сейчас — это не план."
     },
     "retry": {
      "task": "Нажми на все глаголы, которые говорят о *планах на будущее* (а не о том, что идёт сейчас).",
      "why": "Форма одна — am / is / are + -ing. О будущем говорят слова tomorrow, tonight, on Saturday, on Sunday.",
      "text": "Right now I'm doing my homework and listening to music. Tonight I'm meeting Anna at the cinema. Tomorrow we're playing tennis. On Sunday Dad is cooking a special dinner. Listen, my phone is ringing!",
      "ok": [
       12,
       19,
       25
      ],
      "notes": {
       "12": "*Tonight I'm meeting* — сегодня вечером встречаюсь: план.",
       "19": "*Tomorrow we're playing* — завтра играем: план.",
       "25": "*On Sunday… is cooking* — в воскресенье приготовит: план.",
       "3": "*Right now* — делаю уроки прямо сейчас, это не план.",
       "7": "Слушаю музыку прямо сейчас — это не план.",
       "33": "*Listen* — телефон звонит прямо сейчас, это не план."
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное (можно два слова).",
   "hint": "Договорённость — am / is / are + глагол с -ing. Проверь, есть ли am / is / are, подходит ли оно и есть ли -ing.",
   "items": [
    {
     "s": "I meet my friends at the café tomorrow at 5.",
     "bad": 1,
     "fix": [
      "am meeting"
     ],
     "why": "Встреча назначена на завтра — договорённость: I *am meeting*.",
     "wrong": [
      {
       "a": [
        "meeting"
       ],
       "why": "Без *am* не обойтись: I *am meeting*."
      },
      {
       "a": [
        "is meeting"
       ],
       "why": "С *I* — *am*: I *am meeting*."
      }
     ],
     "pick": {
      "7": "*tomorrow* здесь к месту: это план на завтра. Ошибка в глаголе."
     },
     "retry": {
      "s": "We go to the theatre on Friday evening. We've got tickets!",
      "bad": 1,
      "fix": [
       "are going"
      ],
      "why": "Билеты куплены — договорённость: We *are going*.",
      "wrong": [
       {
        "a": [
         "going"
        ],
        "why": "Без *are* не обойтись: We *are going*."
       },
       {
        "a": [
         "is going"
        ],
        "why": "We — «мы»: *are going*."
       }
      ],
      "pick": {
       "6": "*on Friday* здесь к месту: это план на пятницу. Ошибка в глаголе."
      }
     }
    },
    {
     "s": "My brother are starting a new job next week.",
     "bad": 2,
     "fix": [
      "is"
     ],
     "why": "My brother — «он»: *is* starting.",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "*am* — только с I. My brother — «он»: *is*."
      }
     ],
     "retry": {
      "s": "Our neighbours is moving to Canada next month.",
      "bad": 2,
      "fix": [
       "are"
      ],
      "why": "Our neighbours — «они»: *are* moving.",
      "wrong": [
       {
        "a": [
         "am"
        ],
        "why": "*am* — только с I. Our neighbours — «они»: *are*."
       }
      ]
     }
    },
    {
     "s": "What do you doing this evening?",
     "bad": 1,
     "fix": [
      "are"
     ],
     "why": "Вопрос о планах: What *are* you doing?",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "С *you* — *are*: What are you doing?"
      }
     ],
     "pick": {
      "3": "*doing* стоит верно. Ошибка в слове перед you."
     },
     "retry": {
      "s": "Where do you going on Saturday?",
      "bad": 1,
      "fix": [
       "are"
      ],
      "why": "Вопрос о планах: Where *are* you going?",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "С *you* — *are*: Where are you going?"
       }
      ],
      "pick": {
       "3": "*going* стоит верно. Ошибка в слове перед you."
      }
     }
    },
    {
     "s": "Mum is cook a special dinner tonight.",
     "bad": 2,
     "fix": [
      "cooking"
     ],
     "why": "После is нужен глагол с -ing: *cooking*.",
     "wrong": [
      {
       "a": [
        "cooks"
       ],
       "why": "После is нужен глагол с -ing: *cooking*."
      }
     ],
     "pick": {
      "1": "*is* стоит верно: Mum — «она». Ошибка в другом слове."
     },
     "retry": {
      "s": "They are fly to Spain on Monday.",
      "bad": 2,
      "fix": [
       "flying"
      ],
      "why": "После are нужен глагол с -ing: *flying*.",
      "wrong": [
       {
        "a": [
         "flies"
        ],
        "why": "После are нужен глагол с -ing: *flying*."
       }
      ],
      "pick": {
       "1": "*are* стоит верно: they — «они». Ошибка в другом слове."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "План или прямо сейчас?",
   "hint": "Слова о будущем (tomorrow, on Saturday, next week) — план. Look!, Listen!, now — прямо сейчас.",
   "items": [
    {
     "q": "Все предложения — в Present Continuous. Это план на будущее или то, что идёт прямо сейчас?",
     "labels": [
      "План на будущее",
      "Прямо сейчас"
     ],
     "rows": [
      {
       "s": "I'm meeting Sam tomorrow.",
       "ok": true,
       "why": "*tomorrow* — завтра: это план.",
       "brief": "tomorrow — план."
      },
      {
       "s": "Look! Sam is waving at us.",
       "ok": false,
       "why": "*Look!* — Сэм машет прямо сейчас, это не план.",
       "brief": "Look! — сейчас."
      },
      {
       "s": "We're going to the zoo on Sunday.",
       "ok": true,
       "why": "*on Sunday* — в воскресенье: это план.",
       "brief": "on Sunday — план."
      },
      {
       "s": "Shh! I'm listening to the news.",
       "ok": false,
       "why": "*Shh!* — слушаю прямо сейчас, это не план.",
       "brief": "Shh! — сейчас."
      },
      {
       "s": "Dad is picking us up at 6 this evening.",
       "ok": true,
       "why": "*at 6 this evening* — сегодня в 6 вечера: договорённость.",
       "brief": "this evening — план."
      },
      {
       "s": "The kids are playing in the garden right now.",
       "ok": false,
       "why": "*right now* — прямо сейчас, это не план.",
       "brief": "right now — сейчас."
      }
     ],
     "why": "Форма одна — am / is / are + -ing. Что это: план или «сейчас», — подсказывает слово о времени.",
     "retry": {
      "q": "Все предложения — в Present Continuous. Это план на будущее или то, что идёт прямо сейчас?",
      "labels": [
       "План на будущее",
       "Прямо сейчас"
      ],
      "rows": [
       {
        "s": "My aunt is coming to stay next week.",
        "ok": true,
        "why": "*next week* — на следующей неделе: это план.",
        "brief": "next week — план."
       },
       {
        "s": "Listen! The baby is crying.",
        "ok": false,
        "why": "*Listen!* — плачет прямо сейчас, это не план.",
        "brief": "Listen! — сейчас."
       },
       {
        "s": "I'm having a party on Saturday.",
        "ok": true,
        "why": "*on Saturday* — в субботу: это план.",
        "brief": "on Saturday — план."
       },
       {
        "s": "Hurry up! Everyone is waiting for us.",
        "ok": false,
        "why": "*Hurry up!* — ждут прямо сейчас, это не план.",
        "brief": "Hurry up! — сейчас."
       },
       {
        "s": "We're flying to Spain in July.",
        "ok": true,
        "why": "*in July* — в июле: это план.",
        "brief": "in July — план."
       },
       {
        "s": "Mum is reading in the garden at the moment.",
        "ok": false,
        "why": "*at the moment* — прямо сейчас, это не план.",
        "brief": "at the moment — сейчас."
       }
      ],
      "why": "Форма одна — am / is / are + -ing. Что это: план или «сейчас», — подсказывает слово о времени."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Кто + am / is / are + глагол с -ing + когда. В вопросе: What / Where + are + you + глагол с -ing?",
   "items": [
    {
     "ru": "В субботу мы едем на пикник.",
     "words": [
      "We",
      "are",
      "going",
      "on",
      "a",
      "picnic",
      "on",
      "Saturday"
     ],
     "extra": [
      "go"
     ],
     "answer": "We are going on a picnic on Saturday.",
     "alt": [
      "On Saturday we are going on a picnic."
     ],
     "why": "План на субботу: We *are going*.",
     "extraWhy": {
      "go": "*go* — «ездим обычно». Для плана нужно *are going*."
     },
     "other": "Схема: We + are + going + on a picnic + on Saturday.",
     "retry": {
      "ru": "Сегодня вечером я встречаюсь с Анной.",
      "words": [
       "I",
       "am",
       "meeting",
       "Anna",
       "tonight"
      ],
      "extra": [
       "meet"
      ],
      "answer": "I am meeting Anna tonight.",
      "alt": [
       "Tonight I am meeting Anna."
      ],
      "why": "Договорённость на вечер: I *am meeting*.",
      "extraWhy": {
       "meet": "*meet* — «встречаю обычно». Для договорённости нужно *am meeting*."
      },
      "other": "Схема: I + am + meeting + Anna + tonight."
     }
    },
    {
     "ru": "Что ты делаешь завтра?",
     "words": [
      "What",
      "are",
      "you",
      "doing",
      "tomorrow?"
     ],
     "extra": [
      "do"
     ],
     "answer": "What are you doing tomorrow?",
     "why": "Вопрос о планах: What *are you doing*?",
     "extraWhy": {
      "do": "*do* здесь не нужно: о планах спрашиваем *are you doing*."
     },
     "other": "Схема: What + are + you + doing + tomorrow?",
     "retry": {
      "ru": "Куда вы едете этим летом?",
      "words": [
       "Where",
       "are",
       "you",
       "going",
       "this",
       "summer?"
      ],
      "extra": [
       "do"
      ],
      "answer": "Where are you going this summer?",
      "why": "Вопрос о планах: Where *are you going*?",
      "extraWhy": {
       "do": "*do* здесь не нужно: о планах спрашиваем *are you going*."
      },
      "other": "Схема: Where + are + you + going + this summer?"
     }
    }
   ]
  }
 ]
};
