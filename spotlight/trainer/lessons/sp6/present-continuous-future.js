/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-present-continuous-future",
 "grade": 6,
 "group": "10+",
 "module": "Module 5 · Feasts",
 "topic": "Present Continuous",
 "title": "Present Continuous: планы на будущее",
 "video": "10+/10+/Your schedule + Present Continuous for future meaning/Your schedule + Present Continuous for future meaning.mp4",
 "memo": {
  "rule": "Когда о будущем *уже договорились* (время назначено, билеты куплены, гостей позвали), говорим в *Present Continuous*: am / is / are + глагол с -ing. Что это будущее, а не «сейчас», показывает *слово-время*: tomorrow, tonight, on Saturday.",
  "table": {
   "head": [
    "",
    "*Сейчас*",
    "*План на будущее*"
   ],
   "rows": [
    [
     "Слова-подсказки",
     "{p:now, at the moment, Look!}",
     "{p:tonight, tomorrow, on Saturday, next week}"
    ],
    [
     "Пример",
     "I'm bak{o:ing} a cake {p:now}.\nЯ сейчас пеку торт.",
     "I'm bak{o:ing} a cake {p:tomorrow}.\nЯ завтра пеку торт."
    ],
    [
     "Пример",
     "They're danc{o:ing} {p:at the moment}.\nОни сейчас танцуют.",
     "They're danc{o:ing} {p:on Saturday}.\nВ субботу они танцуют."
    ]
   ]
  },
  "tables": [
   {
    "title": "Да, нет, вопрос — всё как обычно",
    "head": [
     "",
     "*Пример*"
    ],
    "rows": [
     [
      "{g:Да}",
      "We{b:'re} hav{o:ing} a party {p:on Saturday}.\nВ субботу у нас вечеринка."
     ],
     [
      "{r:Нет}",
      "Tom {r:isn't} com{o:ing} {p:tonight}.\nТом сегодня вечером не придёт."
     ],
     [
      "{p:Вопрос}",
      "{p:What are you} do{o:ing} {p:tomorrow}?\nЧто ты делаешь завтра?"
     ],
     [
      "Ответ",
      "Are you com{o:ing}? — {g:Yes, I am.} / {r:No, I'm not.}\nТы придёшь? — Да. / Нет."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I meeting Kate tomorrow.",
    "good": "I'm meeting Kate tomorrow.",
    "why": "Нужны оба: *am* + глагол с -ing."
   },
   {
    "bad": "We are have a party on Saturday.",
    "good": "We're having a party on Saturday.",
    "why": "После am / is / are — глагол с *-ing*."
   },
   {
    "bad": "What you are doing tonight?",
    "good": "What are you doing tonight?",
    "why": "В вопросе *are* стоит перед you."
   }
  ],
  "remember": "Форма та же, что и для «сейчас». Будущее показывает *слово-время*: tonight, tomorrow, on Friday, next week.",
  "note": "Орфография -ing как обычно: have → having, come → coming, swim → swimming.",
  "examples": [
   {
    "en": "I'm playing tennis on Saturday.",
    "ru": "В субботу я играю в теннис."
   },
   {
    "en": "We're having a barbecue tonight.",
    "ru": "Сегодня вечером у нас барбекю."
   },
   {
    "en": "Is your cousin coming to the party tomorrow?",
    "ru": "Твой двоюродный брат придёт завтра на праздник?"
   },
   {
    "en": "Mum isn't working next Monday.",
    "ru": "В следующий понедельник мама не работает."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Сейчас или план?",
   "say": "Разложи предложения: что происходит сейчас, а что запланировано на будущее?",
   "hint": "Форма одна и та же — am / is / are + -ing. Смотри на слово-время: now, at the moment, Look! — сейчас; tonight, tomorrow, on Saturday — план.",
   "items": [
    {
     "cols": [
      "Сейчас",
      "План на будущее"
     ],
     "why": "Сейчас — now, at the moment, Look!; план — tonight, tomorrow, on Saturday, next week.",
     "cards": [
      {
       "t": "I'm decorating the tree now.",
       "c": 0,
       "why": "*now* — прямо сейчас."
      },
      {
       "t": "We're flying to Rome next week.",
       "c": 1,
       "why": "*next week* — на следующей неделе: это план."
      },
      {
       "t": "Look! Dad is lighting the fireworks.",
       "c": 0,
       "why": "*Look!* — это происходит у нас на глазах."
      },
      {
       "t": "Granny is coming on Sunday.",
       "c": 1,
       "why": "*on Sunday* — в воскресенье: договорились заранее."
      },
      {
       "t": "The kids are singing at the moment.",
       "c": 0,
       "why": "*at the moment* — в данный момент."
      },
      {
       "t": "I'm meeting Ann tonight.",
       "c": 1,
       "why": "*tonight* — сегодня вечером: встреча назначена."
      }
     ],
     "retry": {
      "cols": [
       "Сейчас",
       "План на будущее"
      ],
      "why": "Сейчас — now, at the moment, Look!; план — tonight, tomorrow, on Friday, next month.",
      "cards": [
       {
        "t": "Mum is making a cake at the moment.",
        "c": 0,
        "why": "*at the moment* — в данный момент."
       },
       {
        "t": "We're having a party tomorrow.",
        "c": 1,
        "why": "*tomorrow* — завтра: праздник уже назначен."
       },
       {
        "t": "Listen! Tom is playing the guitar.",
        "c": 0,
        "why": "*Listen!* — это слышно прямо сейчас."
       },
       {
        "t": "They're visiting their aunt on Friday.",
        "c": 1,
        "why": "*on Friday* — в пятницу: это план."
       },
       {
        "t": "I'm writing the invitations now.",
        "c": 0,
        "why": "*now* — прямо сейчас."
       },
       {
        "t": "My uncle is getting married next month.",
        "c": 1,
        "why": "*next month* — в следующем месяце: свадьба уже назначена."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "План на будущее — am / is / are + глагол с -ing. Нужны обе части.",
   "items": [
    {
     "q": "Tomorrow we ___ our grandparents in the country.",
     "opts": [
      {
       "t": "are visiting",
       "why": "План на завтра → *are visiting*: are + -ing.",
       "ok": true
      },
      {
       "t": "visiting",
       "why": "Пропущено *are*: we *are visiting*."
      },
      {
       "t": "are visit",
       "why": "После are нужен глагол с *-ing*: are *visiting*."
      }
     ],
     "retry": {
      "q": "On Saturday my sister ___ her birthday at a café.",
      "opts": [
       {
        "t": "is celebrating",
        "why": "План на субботу, she → *is celebrating*.",
        "ok": true
       },
       {
        "t": "celebrating",
        "why": "Пропущено *is*: my sister *is celebrating*."
       },
       {
        "t": "are celebrating",
        "why": "My sister — она, одна → *is*, а не are."
       }
      ]
     }
    },
    {
     "q": "Kate ___ to the party tonight. She's ill.",
     "opts": [
      {
       "t": "isn't coming",
       "why": "Kate — она, и это «нет» → *isn't coming*.",
       "ok": true
      },
      {
       "t": "aren't coming",
       "why": "Kate — одна, она → *isn't*, а не aren't."
      },
      {
       "t": "not coming",
       "why": "Пропущено *is*: Kate *isn't* (is not) *coming*."
      }
     ],
     "retry": {
      "q": "I ___ football on Sunday. I'm going to the theatre.",
      "opts": [
       {
        "t": "am not playing",
        "why": "I → *am not* + -ing: I'm not playing.",
        "ok": true
       },
       {
        "t": "not playing",
        "why": "Пропущено *am*: I *am not playing*."
       },
       {
        "t": "isn't playing",
        "why": "С I — только *am*: I *am not playing*."
       }
      ]
     }
    },
    {
     "q": "___ you doing anything on Friday evening?",
     "opts": [
      {
       "t": "Are",
       "why": "you → *Are* you doing…?",
       "ok": true
      },
      {
       "t": "Is",
       "why": "*Is* — для he, she, it. С you — *Are*."
      },
      {
       "t": "Do",
       "why": "В Present Continuous вопрос начинается с am / is / are: *Are* you doing…?"
      }
     ],
     "retry": {
      "q": "___ your parents coming to the school concert tomorrow?",
      "opts": [
       {
        "t": "Are",
        "why": "your parents — они → *Are* they coming…?",
        "ok": true
       },
       {
        "t": "Is",
        "why": "Родители — их много, они → *Are*."
       },
       {
        "t": "Do",
        "why": "В Present Continuous вопрос начинается с am / is / are: *Are* your parents coming…?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди планы",
   "hint": "Ищи слово-время рядом с глаголом. now, at the moment — это сейчас; tomorrow, tonight, on Sunday — это план.",
   "items": [
    {
     "text": "It's Friday evening. Mum is decorating the cake now. Tomorrow we're having a big party for Granny. Uncle Bob is flying in from Canada tonight. At the moment Dad is cleaning the house.",
     "ok": [
      5,
      11,
      20,
      30
     ],
     "notes": {
      "5": "*now* — сейчас, а не план. Не отмечаем.",
      "11": "*Tomorrow* — это план → we're having.",
      "20": "*tonight* — это план → is flying.",
      "30": "*At the moment* — сейчас, а не план. Не отмечаем."
     },
     "task": "Нажми на глаголы с -ing, которые говорят о *плане на будущее*, а не о том, что происходит сейчас.",
     "why": "План: we're having (tomorrow), is flying (tonight). Сейчас: is decorating (now), is cleaning (at the moment).",
     "retry": {
      "text": "Today is Monday. Lucy is writing invitations at the moment. On Saturday she's having a fancy dress party. Her friends are making costumes now. Next week Lucy is visiting her cousin.",
      "ok": [
       5,
       13,
       21,
       28
      ],
      "notes": {
       "5": "*at the moment* — сейчас. Не отмечаем.",
       "13": "*On Saturday* — это план → she's having.",
       "21": "*now* — сейчас. Не отмечаем.",
       "28": "*Next week* — это план → is visiting."
      },
      "task": "Нажми на глаголы с -ing, которые говорят о *плане на будущее*, а не о том, что происходит сейчас.",
      "why": "План: she's having (on Saturday), is visiting (next week). Сейчас: is writing (at the moment), are making (now)."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол в скобках в Present Continuous — это планы.",
   "hint": "am / is / are + глагол с -ing. Проверь, кто делает: I — am, he / she — is, we / they — are. Можно сокращённо: 're, 's.",
   "items": [
    {
     "q": "We ___ (have) a barbecue on Saturday.",
     "answers": [
      "are having",
      "'re having"
     ],
     "why": "We → *are having*. have → having: -e убираем.",
     "wrong": [
      {
       "a": [
        "are haveing",
        "'re haveing"
       ],
       "why": "have → *having*: немое -e перед -ing убираем."
      },
      {
       "a": [
        "having"
       ],
       "why": "Пропущено *are*: we *are having*."
      },
      {
       "a": [
        "is having"
       ],
       "why": "We — мы → *are*, а не is."
      }
     ],
     "other": "We → are + глагол с -ing.",
     "retry": {
      "q": "They ___ (come) to our party tomorrow.",
      "answers": [
       "are coming",
       "'re coming"
      ],
      "why": "They → *are coming*. come → coming: -e убираем.",
      "wrong": [
       {
        "a": [
         "are comeing",
         "'re comeing"
        ],
        "why": "come → *coming*: немое -e перед -ing убираем."
       },
       {
        "a": [
         "coming"
        ],
        "why": "Пропущено *are*: they *are coming*."
       },
       {
        "a": [
         "is coming"
        ],
        "why": "They — они → *are*, а не is."
       }
      ],
      "other": "They → are + глагол с -ing."
     }
    },
    {
     "q": "My brother ___ (swim) in a competition next week.",
     "answers": [
      "is swimming",
      "'s swimming"
     ],
     "why": "My brother — он → *is swimming*. swim → swimming: m удваивается.",
     "wrong": [
      {
       "a": [
        "is swiming",
        "'s swiming"
       ],
       "why": "swim → *swimming*: короткий слог, согласная удваивается."
      },
      {
       "a": [
        "swimming"
       ],
       "why": "Пропущено *is*: my brother *is swimming*."
      },
      {
       "a": [
        "are swimming"
       ],
       "why": "My brother — один, он → *is*."
      }
     ],
     "other": "He → is + глагол с -ing. Проверь, не нужно ли удвоить букву.",
     "retry": {
      "q": "Dad ___ (get) the turkey from the shop tomorrow morning.",
      "answers": [
       "is getting",
       "'s getting"
      ],
      "why": "Dad — он → *is getting*. get → getting: t удваивается.",
      "wrong": [
       {
        "a": [
         "is geting",
         "'s geting"
        ],
        "why": "get → *getting*: короткий слог, согласная удваивается."
       },
       {
        "a": [
         "getting"
        ],
        "why": "Пропущено *is*: Dad *is getting*."
       },
       {
        "a": [
         "are getting"
        ],
        "why": "Dad — один, он → *is*."
       }
      ],
      "other": "He → is + глагол с -ing. Проверь, не нужно ли удвоить букву."
     }
    },
    {
     "q": "I ___ (not / work) tonight, so let's go to the cinema!",
     "answers": [
      "am not working",
      "'m not working"
     ],
     "why": "I → *am not working*.",
     "wrong": [
      {
       "a": [
        "not working"
       ],
       "why": "Пропущено *am*: I *am not working*."
      },
      {
       "a": [
        "don't work",
        "do not work"
       ],
       "why": "План на сегодня вечером → Present Continuous: I *am not working*."
      },
      {
       "a": [
        "isn't working",
        "is not working"
       ],
       "why": "С I — только *am*: I *am not working*."
      }
     ],
     "other": "I → am not + глагол с -ing.",
     "retry": {
      "q": "Sue ___ (not / go) to the festival on Sunday. She's busy.",
      "answers": [
       "isn't going",
       "is not going",
       "'s not going"
      ],
      "why": "Sue — она → *isn't going*.",
      "wrong": [
       {
        "a": [
         "not going"
        ],
        "why": "Пропущено *is*: Sue *isn't* (is not) *going*."
       },
       {
        "a": [
         "doesn't go",
         "does not go"
        ],
        "why": "План на воскресенье → Present Continuous: Sue *isn't going*."
       },
       {
        "a": [
         "aren't going",
         "are not going"
        ],
        "why": "Sue — одна, она → *isn't*."
       }
      ],
      "other": "She → isn't + глагол с -ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что ты делаешь в выходные?",
   "hint": "Планы — am / is / are + -ing. В вопросе am / is / are стоит перед тем, кто делает.",
   "items": [
    {
     "names": [
      "Emma",
      "Jack"
     ],
     "scene": "Эмма и Джек договариваются о выходных. В городе праздник.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Jack! ___ on Saturday?",
       "opts": [
        {
         "t": "What are you doing",
         "why": "Вопрос о плане: What *are you doing*…? — are перед you.",
         "ok": true
        },
        {
         "t": "What you are doing",
         "why": "В вопросе are стоит перед you: What *are you doing*?"
        },
        {
         "t": "What do you doing",
         "why": "Present Continuous строится с am / is / are, а не с do: What *are you doing*?"
        }
       ]
      },
      {
       "who": 1,
       "t": "In the morning I ___ my uncle at the station. Why?",
       "opts": [
        {
         "t": "'m meeting",
         "why": "План на субботу, I → *'m meeting* (am meeting).",
         "ok": true
        },
        {
         "t": "meeting",
         "why": "Пропущено *am*: I*'m meeting*."
        },
        {
         "t": "'s meeting",
         "why": "*'s* = is — для he, she. С I — *'m*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Because there's a street festival in the afternoon. Anna and I ___ there. Do you want to come?",
       "opts": [
        {
         "t": "are going",
         "why": "Anna and I = we → *are going*.",
         "ok": true
        },
        {
         "t": "is going",
         "why": "Anna and I — это двое, мы → *are*."
        },
        {
         "t": "go",
         "why": "Это план на субботу → Present Continuous: *are going*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, please! What time ___?",
       "opts": [
        {
         "t": "are you leaving",
         "why": "Вопрос о плане: are + you + -ing → *are you leaving*.",
         "ok": true
        },
        {
         "t": "you are leaving",
         "why": "В вопросе are стоит перед you: *are you leaving*?"
        },
        {
         "t": "are you leave",
         "why": "После are нужен глагол с -ing: *leaving*."
        }
       ]
      },
      {
       "who": 0,
       "t": "At two. See you on Saturday!"
      }
     ],
     "why": "Планы на субботу: are you doing, 'm meeting, are going, are you leaving.",
     "retry": {
      "names": [
       "Lily",
       "Max"
      ],
      "scene": "Лили зовёт Макса на праздник по случаю Хэллоуина.",
      "lines": [
       {
        "who": 0,
        "t": "Max, ___ anything on Friday evening?",
        "opts": [
         {
          "t": "are you doing",
          "why": "Вопрос о плане: *are you doing*…? — are перед you.",
          "ok": true
         },
         {
          "t": "you are doing",
          "why": "В вопросе are стоит перед you: *are you doing*?"
         },
         {
          "t": "do you doing",
          "why": "Present Continuous строится с am / is / are: *are you doing*?"
         }
        ]
       },
       {
        "who": 1,
        "t": "No, I'm not. Why?"
       },
       {
        "who": 0,
        "t": "I ___ a Halloween party. Can you come?",
        "opts": [
         {
          "t": "'m having",
          "why": "План на пятницу, I → *'m having*.",
          "ok": true
         },
         {
          "t": "having",
          "why": "Пропущено *am*: I*'m having*."
         },
         {
          "t": "'m have",
          "why": "После am нужен глагол с -ing: *having*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Great! ___ your cousins coming too?",
        "opts": [
         {
          "t": "Are",
          "why": "your cousins — они → *Are*.",
          "ok": true
         },
         {
          "t": "Is",
          "why": "Двоюродные братья — их несколько → *Are*."
         },
         {
          "t": "Do",
          "why": "В Present Continuous вопрос начинается с am / is / are: *Are* your cousins coming?"
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, they are. And my mum ___ a big pumpkin pie!",
        "opts": [
         {
          "t": "is making",
          "why": "Mum — она, план на пятницу → *is making*.",
          "ok": true
         },
         {
          "t": "are making",
          "why": "Mum — одна, она → *is*."
         },
         {
          "t": "makes",
          "why": "Это план на праздник → Present Continuous: *is making*."
         }
        ]
       }
      ],
      "why": "Планы на пятницу: are you doing, 'm having, are your cousins coming, is making."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "hint": "Вопрос о плане: (What) + are / is + кто + глагол с -ing + когда?",
   "items": [
    {
     "ru": "Что вы делаете на Рождество?",
     "words": [
      "what",
      "are",
      "you",
      "doing",
      "for",
      "Christmas"
     ],
     "answer": "What are you doing for Christmas?",
     "extra": [
      "do"
     ],
     "extraWhy": {
      "do": "В Present Continuous вопрос строится с are, *do* не нужно: What are you doing…?"
     },
     "why": "What + *are you doing* + for Christmas?",
     "wrong": [
      {
       "a": "what you are doing for Christmas",
       "why": "В вопросе *are* стоит перед you: What are you doing…?"
      }
     ],
     "other": "Порядок: What + are + you + doing + for Christmas?",
     "retry": {
      "ru": "Твоя сестра придёт на праздник сегодня вечером?",
      "words": [
       "is",
       "your",
       "sister",
       "coming",
       "to",
       "the",
       "party",
       "tonight"
      ],
      "answer": "Is your sister coming to the party tonight?",
      "extra": [
       "does"
      ],
      "extraWhy": {
       "does": "В Present Continuous вопрос строится с is, *does* не нужно: Is your sister coming…?"
      },
      "why": "*Is* + your sister + *coming* + to the party + tonight?",
      "wrong": [
       {
        "a": "your sister is coming to the party tonight",
        "why": "Это утверждение. В вопросе *Is* стоит первым: Is your sister coming…?"
       }
      ],
      "other": "Порядок: Is + your sister + coming + to the party + tonight?"
     }
    },
    {
     "ru": "Мы не едем к бабушке в эти выходные.",
     "words": [
      "we",
      "aren't",
      "going",
      "to",
      "Granny's",
      "this",
      "weekend"
     ],
     "answer": "We aren't going to Granny's this weekend.",
     "alt": [
      "This weekend we aren't going to Granny's."
     ],
     "extra": [
      "don't"
     ],
     "extraWhy": {
      "don't": "Это план → Present Continuous: we *aren't going*, don't не нужно."
     },
     "why": "We + *aren't going* + to Granny's + this weekend.",
     "other": "Порядок: We + aren't + going + to Granny's + this weekend.",
     "retry": {
      "ru": "Папа не работает в следующую пятницу.",
      "words": [
       "Dad",
       "isn't",
       "working",
       "next",
       "Friday"
      ],
      "answer": "Dad isn't working next Friday.",
      "alt": [
       "Next Friday Dad isn't working."
      ],
      "extra": [
       "doesn't"
      ],
      "extraWhy": {
       "doesn't": "Это план → Present Continuous: Dad *isn't working*, doesn't не нужно."
      },
      "why": "Dad + *isn't working* + next Friday.",
      "other": "Порядок: Dad + isn't + working + next Friday."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос — ответ",
   "hint": "Краткий ответ повторяет то же слово, что в вопросе: Are you…? — Yes, I am. Is she…? — No, she isn't.",
   "items": [
    {
     "pairs": [
      {
       "l": "Are you coming to my party on Sunday?",
       "r": "Yes, I am. I'm bringing a cake!",
       "why": "*Are you…?* — Yes, I *am*."
      },
      {
       "l": "Is your dad cooking the turkey this year?",
       "r": "No, he isn't. Mum is cooking it.",
       "why": "*Is your dad…?* — No, he *isn't*."
      },
      {
       "l": "Are your cousins staying with you at Christmas?",
       "r": "Yes, they are. They're arriving on the 23rd.",
       "why": "*Are your cousins…?* — Yes, they *are*."
      },
      {
       "l": "What are you wearing to the fancy dress party?",
       "r": "I'm wearing a pirate costume.",
       "why": "*What are you wearing?* — I'm wearing…"
      },
      {
       "l": "When is Grandpa coming?",
       "r": "He's coming tomorrow morning.",
       "why": "*When?* — когда: tomorrow morning."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Is your sister singing in the concert tomorrow?",
        "r": "Yes, she is. She's singing two songs.",
        "why": "*Is your sister…?* — Yes, she *is*."
       },
       {
        "l": "Are you going to the fireworks tonight?",
        "r": "No, I'm not. I'm staying at home.",
        "why": "*Are you…?* — No, I*'m not*."
       },
       {
        "l": "Are the Browns having a barbecue on Saturday?",
        "r": "Yes, they are. They're inviting all their neighbours.",
        "why": "*Are the Browns…?* — Yes, they *are*."
       },
       {
        "l": "Where are you having your birthday party?",
        "r": "We're having it at a pizza place.",
        "why": "*Where?* — где: at a pizza place."
       },
       {
        "l": "What time is the bus leaving?",
        "r": "It's leaving at 8 o'clock.",
        "why": "*What time?* — во сколько: at 8 o'clock."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай предложение",
   "hint": "Нет: am not / isn't / aren't + -ing. Вопрос: Am / Is / Are ставим в начало, перед тем, кто делает.",
   "items": [
    {
     "src": "Ben is flying to London on Monday.",
     "task": "Задай вопрос: *Is …?*",
     "answers": [
      "Is Ben flying to London on Monday?"
     ],
     "why": "В вопросе *Is* — в начало: Is Ben flying…?",
     "wrong": [
      {
       "a": [
        "Does Ben flying to London on Monday?",
        "Does Ben fly to London on Monday?"
       ],
       "why": "Present Continuous: вопрос с *Is*, а не с does → Is Ben flying…?"
      },
      {
       "a": [
        "Ben is flying to London on Monday?"
       ],
       "why": "*Is* нужно переставить в начало: Is Ben flying…?"
      }
     ],
     "other": "Is + Ben + flying…?",
     "retry": {
      "src": "Your friends are coming to dinner tonight.",
      "task": "Задай вопрос: *Are …?*",
      "answers": [
       "Are your friends coming to dinner tonight?"
      ],
      "why": "В вопросе *Are* — в начало: Are your friends coming…?",
      "wrong": [
       {
        "a": [
         "Do your friends coming to dinner tonight?",
         "Do your friends come to dinner tonight?"
        ],
        "why": "Present Continuous: вопрос с *Are*, а не с do."
       },
       {
        "a": [
         "Your friends are coming to dinner tonight?"
        ],
        "why": "*Are* нужно переставить в начало: Are your friends coming…?"
       }
      ],
      "other": "Are + your friends + coming…?"
     }
    },
    {
     "src": "We're having a picnic tomorrow.",
     "task": "Сделай отрицание: *aren't*.",
     "answers": [
      "We aren't having a picnic tomorrow.",
      "We're not having a picnic tomorrow.",
      "We are not having a picnic tomorrow."
     ],
     "why": "We → *aren't having*.",
     "wrong": [
      {
       "a": [
        "We don't having a picnic tomorrow.",
        "We don't have a picnic tomorrow."
       ],
       "why": "Present Continuous: отрицание через *aren't*, а не don't."
      },
      {
       "a": [
        "We isn't having a picnic tomorrow."
       ],
       "why": "We — мы → *aren't*."
      },
      {
       "a": [
        "We aren't have a picnic tomorrow."
       ],
       "why": "Глагол остаётся с -ing: aren't *having*."
      }
     ],
     "other": "We + aren't + having…",
     "retry": {
      "src": "Mum is baking cookies tonight.",
      "task": "Сделай отрицание: *isn't*.",
      "answers": [
       "Mum isn't baking cookies tonight.",
       "Mum's not baking cookies tonight.",
       "Mum is not baking cookies tonight."
      ],
      "why": "Mum — она → *isn't baking*.",
      "wrong": [
       {
        "a": [
         "Mum doesn't baking cookies tonight.",
         "Mum doesn't bake cookies tonight."
        ],
        "why": "Present Continuous: отрицание через *isn't*, а не doesn't."
       },
       {
        "a": [
         "Mum aren't baking cookies tonight."
        ],
        "why": "Mum — одна, она → *isn't*."
       },
       {
        "a": [
         "Mum isn't bake cookies tonight."
        ],
        "why": "Глагол остаётся с -ing: isn't *baking*."
       }
      ],
      "other": "Mum + isn't + baking…"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь обе части: am / is / are есть? Глагол с -ing? Подходит ли am / is / are к тому, кто делает?",
   "items": [
    {
     "q": "Правильно ли построено предложение о плане?",
     "rows": [
      {
       "s": "We're having a barbecue on Sunday.",
       "ok": true,
       "why": "Всё верно: we + *'re having*.",
       "brief": "we're having — верно."
      },
      {
       "s": "I meeting my friends tonight.",
       "ok": false,
       "why": "Пропущено *am*: I*'m meeting* my friends tonight.",
       "brief": "нужно I'm meeting."
      },
      {
       "s": "Is your brother coming to the concert tomorrow?",
       "ok": true,
       "why": "Всё верно: *Is* + your brother + *coming*.",
       "brief": "Is … coming — верно."
      },
      {
       "s": "They are visit the museum next week.",
       "ok": false,
       "why": "После are нужен глагол с -ing: they are *visiting*.",
       "brief": "нужно are visiting."
      },
      {
       "s": "My parents isn't working on Saturday.",
       "ok": false,
       "why": "My parents — они → *aren't working*.",
       "brief": "нужно aren't."
      },
      {
       "s": "Sam's flying to Spain on Friday.",
       "ok": true,
       "why": "Всё верно: Sam's = Sam *is flying*.",
       "brief": "Sam's flying — верно."
      }
     ],
     "why": "План: am / is / are + глагол с -ing, и am / is / are подходит к тому, кто делает.",
     "retry": {
      "q": "Правильно ли построено предложение о плане?",
      "rows": [
       {
        "s": "I'm going to the dentist tomorrow.",
        "ok": true,
        "why": "Всё верно: I + *'m going*.",
        "brief": "I'm going — верно."
       },
       {
        "s": "She are coming to dinner tonight.",
        "ok": false,
        "why": "She — она → *is coming*.",
        "brief": "нужно is coming."
       },
       {
        "s": "We're not playing football on Monday.",
        "ok": true,
        "why": "Всё верно: we + *'re not playing*.",
        "brief": "we're not playing — верно."
       },
       {
        "s": "What you are doing on Saturday?",
        "ok": false,
        "why": "В вопросе are стоит перед you: What *are you doing*…?",
        "brief": "нужно are you doing."
       },
       {
        "s": "Tom is meet Ann at the cinema tonight.",
        "ok": false,
        "why": "После is нужен глагол с -ing: Tom is *meeting*.",
        "brief": "нужно is meeting."
       },
       {
        "s": "Are your cousins staying with you next week?",
        "ok": true,
        "why": "Всё верно: *Are* + your cousins + *staying*.",
        "brief": "Are … staying — верно."
       }
      ],
      "why": "План: am / is / are + глагол с -ing, и am / is / are подходит к тому, кто делает."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь: am / is / are на месте? Подходит к тому, кто делает? Глагол — с -ing?",
   "items": [
    {
     "s": "We are have a fancy dress party on Saturday.",
     "bad": 2,
     "fix": [
      "having"
     ],
     "opts": [
      "having",
      "has",
      "to have"
     ],
     "why": "После are — глагол с -ing: we are *having*.",
     "wrong": [
      {
       "a": [
        "has"
       ],
       "why": "Нужна форма с -ing: *having*."
      },
      {
       "a": [
        "to have"
       ],
       "why": "После are — глагол с -ing, без to: *having*."
      }
     ],
     "pick": {
      "0": "*We* — на месте.",
      "1": "*are* — на месте: we are."
     },
     "retry": {
      "s": "I am buy a present for Mum tomorrow.",
      "bad": 2,
      "fix": [
       "buying"
      ],
      "opts": [
       "buying",
       "buys",
       "to buy"
      ],
      "why": "После am — глагол с -ing: I am *buying*.",
      "wrong": [
       {
        "a": [
         "buys"
        ],
        "why": "Нужна форма с -ing: *buying*."
       },
       {
        "a": [
         "to buy"
        ],
        "why": "После am — глагол с -ing, без to: *buying*."
       }
      ],
      "pick": {
       "0": "*I* — на месте.",
       "1": "*am* — на месте: I am."
      }
     }
    },
    {
     "s": "My grandparents is arriving next Monday.",
     "bad": 2,
     "fix": [
      "are"
     ],
     "opts": [
      "are",
      "am",
      "be"
     ],
     "why": "My grandparents — они → *are* arriving.",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "*am* — только с I. Grandparents — они → *are*."
      },
      {
       "a": [
        "be"
       ],
       "why": "Нужна форма для «они»: *are*."
      }
     ],
     "pick": {
      "3": "*arriving* — на месте: глагол с -ing."
     },
     "retry": {
      "s": "Lucy are singing at the school concert tonight.",
      "bad": 1,
      "fix": [
       "is"
      ],
      "opts": [
       "is",
       "am",
       "be"
      ],
      "why": "Lucy — она → *is* singing.",
      "wrong": [
       {
        "a": [
         "am"
        ],
        "why": "*am* — только с I. Lucy — она → *is*."
       },
       {
        "a": [
         "be"
        ],
        "why": "Нужна форма для «она»: *is*."
       }
      ],
      "pick": {
       "2": "*singing* — на месте: глагол с -ing."
      }
     }
    }
   ]
  }
 ]
};
