/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-present-continuous-future",
 "grade": 9,
 "group": "10+",
 "module": "Module 1 · Celebrations",
 "topic": "Present Continuous",
 "title": "Present Continuous о будущем: We're having a party on Saturday",
 "video": "10+/10+/Your schedule + Present Continuous for future meaning/Your schedule + Present Continuous for future meaning.mp4",
 "memo": {
  "rule": "*Present Continuous* ({b:am / is / are} + {o:-ing}) говорит и о *будущем* — о том, что уже *договорились и запланировали*: известно когда, а часто и где.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{g:Сейчас}\nв эту минуту",
     "Look! Tom {b:is} play{o:ing} the drums.\nСмотри! Том играет на барабанах."
    ],
    [
     "{p:Будущее}\nуже договорились: есть *время* и *место*",
     "Tom {b:is} play{o:ing} at the school concert {p:on Friday}.\nТом выступает на школьном концерте в пятницу."
    ]
   ]
  },
  "tables": [
   {
    "title": "Слова времени — сигнал будущего",
    "head": [
     "Слова",
     "Пример"
    ],
    "rows": [
     [
      "{p:tonight, tomorrow}",
      "I{b:'m} meet{o:ing} Kate {p:tonight}.\nЯ встречаюсь с Кейт сегодня вечером."
     ],
     [
      "{p:on Saturday, at 6 pm}",
      "We{b:'re} hav{o:ing} a party {p:on Saturday}.\nВ субботу у нас вечеринка."
     ],
     [
      "{p:next week, next month, in May}",
      "They{b:'re} gett{o:ing} married {p:in May}.\nОни женятся в мае."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "We visiting Granny on Sunday.",
    "good": "We're visiting Granny on Sunday.",
    "why": "И о будущем нужны обе части: *are* + -ing."
   },
   {
    "bad": "I meet Kate tonight.",
    "good": "I'm meeting Kate tonight.",
    "why": "Договорились о встрече — Present Continuous."
   }
  ],
  "remember": "Есть договорённость и слово времени из будущего (*tonight, tomorrow, on Friday, next week*) — значит, это план: {b:am / is / are} + {o:-ing}.",
  "note": "Без слова времени Present Continuous обычно значит «сейчас»: *I'm having lunch* — я обедаю. А *I'm having lunch with Dad tomorrow* — завтра я обедаю с папой (договорились).",
  "examples": [
   {
    "en": "We're having a fancy dress party on Friday.",
    "ru": "В пятницу у нас костюмированная вечеринка."
   },
   {
    "en": "My sister is getting married next June.",
    "ru": "Моя сестра выходит замуж в июне следующего года."
   },
   {
    "en": "What are you doing on New Year's Eve?",
    "ru": "Что ты делаешь в новогоднюю ночь?"
   },
   {
    "en": "I'm meeting Lily at the cinema at seven.",
    "ru": "В семь я встречаюсь с Лили у кинотеатра."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Сейчас или в будущем?",
   "say": "Разложи предложения по столбикам.",
   "hint": "Ищи слова времени: *tonight, tomorrow, on Saturday, next week* — будущее. *Look! Listen! Shh!* — сейчас.",
   "items": [
    {
     "cols": [
      "Происходит сейчас",
      "Договорились на будущее"
     ],
     "why": "Слово времени из будущего (tonight, on Saturday, next week) — это договорённость, план. Look! Listen! Shh! — это происходит сейчас.",
     "cards": [
      {
       "t": "I'm meeting Lily at the cinema tonight.",
       "c": 1,
       "why": "*tonight* — договорились встретиться сегодня вечером."
      },
      {
       "t": "Look! Lily is waving at us.",
       "c": 0,
       "why": "*Look!* — видим это прямо сейчас."
      },
      {
       "t": "We're flying to Edinburgh on 30th December.",
       "c": 1,
       "why": "*on 30th December* — поездка запланирована, билеты есть."
      },
      {
       "t": "Shh! Grandpa is talking on the phone.",
       "c": 0,
       "why": "*Shh!* — дедушка говорит прямо сейчас."
      },
      {
       "t": "My parents are having a party next Saturday.",
       "c": 1,
       "why": "*next Saturday* — вечеринка уже запланирована."
      },
      {
       "t": "Listen! Mum is singing in the kitchen.",
       "c": 0,
       "why": "*Listen!* — слышим это прямо сейчас."
      }
     ],
     "retry": {
      "cols": [
       "Происходит сейчас",
       "Договорились на будущее"
      ],
      "why": "Слово времени из будущего (tonight, on Saturday, next week) — это договорённость, план. Look! Listen! Shh! — это происходит сейчас.",
      "cards": [
       {
        "t": "The band is playing at our school on Friday.",
        "c": 1,
        "why": "*on Friday* — концерт уже договорён."
       },
       {
        "t": "Listen! The band is playing our song.",
        "c": 0,
        "why": "*Listen!* — слышим это прямо сейчас."
       },
       {
        "t": "My aunt is arriving tomorrow morning.",
        "c": 1,
        "why": "*tomorrow morning* — приезд запланирован."
       },
       {
        "t": "Look! The guests are arriving.",
        "c": 0,
        "why": "*Look!* — видим это прямо сейчас."
       },
       {
        "t": "We're having a barbecue this weekend.",
        "c": 1,
        "why": "*this weekend* — барбекю уже запланировано."
       },
       {
        "t": "Shh! The baby is sleeping.",
        "c": 0,
        "why": "*Shh!* — малыш спит прямо сейчас."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "Договорились на будущее — *am / is / are* + *-ing*. Нужны обе части.",
   "items": [
    {
     "q": "I can't come to the party on Saturday. I ___ my aunt in Leeds — we've already bought the train tickets.",
     "opts": [
      {
       "t": "am visiting",
       "ok": true,
       "why": "Поездка запланирована (билеты уже есть) и есть время — *on Saturday*: *am visiting*."
      },
      {
       "t": "visit",
       "why": "*visit* — «навещаю вообще, обычно». А здесь договорённость на субботу: *am visiting*."
      },
      {
       "t": "visiting",
       "why": "Пропущено *am*: I am visiting."
      }
     ],
     "retry": {
      "q": "Mum ___ her birthday at an Italian restaurant next Sunday — Dad has booked a table.",
      "opts": [
       {
        "t": "is celebrating",
        "ok": true,
        "why": "Столик заказан, есть время — *next Sunday*: договорённость, *is celebrating*."
       },
       {
        "t": "celebrates",
        "why": "*celebrates* — «празднует вообще, каждый год». А здесь план на это воскресенье: *is celebrating*."
       },
       {
        "t": "is celebrate",
        "why": "После *is* нужен глагол с -ing: *is celebrating*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос — ответ",
   "say": "Соедини вопрос с ответом.",
   "hint": "Смотри на вопросительное слово: *When?* — время, *Where?* — место, *How?* — как добраться, *What?* — что делаешь.",
   "items": [
    {
     "pairs": [
      {
       "l": "What are you doing tonight?",
       "r": "We're having a barbecue in the garden.",
       "why": "*What … doing?* — «что делаешь?»: рассказываем про план."
      },
      {
       "l": "When are you leaving for Scotland?",
       "r": "On Friday morning.",
       "why": "*When?* — «когда?»: отвечаем временем."
      },
      {
       "l": "Where are you celebrating your birthday?",
       "r": "At a bowling club in the city centre.",
       "why": "*Where?* — «где?»: отвечаем местом."
      },
      {
       "l": "How are you getting to the festival?",
       "r": "Dad is driving us there.",
       "why": "*How?* — «как?»: как туда доберёмся."
      },
      {
       "l": "Is Ben coming to the party?",
       "r": "No, he's visiting his grandma.",
       "why": "*Is Ben coming?* — да или нет: «Нет, он едет к бабушке»."
      }
     ],
     "why": "Вопрос о планах — What / When / Where / How are you …-ing? Ответ — тоже Present Continuous или просто время и место.",
     "retry": {
      "pairs": [
       {
        "l": "What are you doing on Sunday?",
        "r": "I'm helping Mum with the wedding cake.",
        "why": "*What … doing?* — «что делаешь?»: рассказываем про план."
       },
       {
        "l": "When is your cousin arriving?",
        "r": "Tomorrow at five.",
        "why": "*When?* — «когда?»: отвечаем временем."
       },
       {
        "l": "Where are you meeting Kate?",
        "r": "Outside the cinema.",
        "why": "*Where?* — «где?»: отвечаем местом."
       },
       {
        "l": "How are you getting home after the concert?",
        "r": "We're taking a taxi.",
        "why": "*How?* — «как?»: как доберёмся домой."
       },
       {
        "l": "Are your parents coming to the school fair?",
        "r": "Yes, they're both coming.",
        "why": "*Are your parents coming?* — да или нет: «Да, придут оба»."
       }
      ],
      "why": "Вопрос о планах — What / When / Where / How are you …-ing? Ответ — тоже Present Continuous или просто время и место."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол из скобок в Present Continuous.",
   "hint": "План, договорённость — *am / is / are* + *-ing*. Не забудь правила -ing: have — having, get — getting.",
   "items": [
    {
     "q": "Don't forget! We ___ (have) a fancy dress party on Friday.",
     "answers": [
      "are having",
      "'re having"
     ],
     "why": "Вечеринка уже запланирована на пятницу: *are having* (немое -e убираем).",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "*have* — «устраиваем вообще, обычно». А здесь план на пятницу: *are having*."
      },
      {
       "a": [
        "are haveing"
       ],
       "why": "Немое -e перед -ing убираем: *having*."
      },
      {
       "a": [
        "is having"
       ],
       "why": "*We* — нас много: *are having*."
      }
     ],
     "other": "Нужен Present Continuous: *are* + глагол с -ing.",
     "retry": {
      "q": "My sister ___ (get) married next June.",
      "answers": [
       "is getting",
       "'s getting"
      ],
      "why": "Свадьба уже назначена — договорённость: *is getting* (t удваиваем).",
      "wrong": [
       {
        "a": [
         "gets"
        ],
        "why": "*gets* — Present Simple: так говорят о привычном, регулярном. А свадьба — договорённость, план на июнь: *is getting*."
       },
       {
        "a": [
         "is geting"
        ],
        "why": "get — один слог, гласная + согласная: t удваиваем, *getting*."
       },
       {
        "a": [
         "are getting"
        ],
        "why": "*My sister* — одна (she): *is getting*."
       }
      ],
      "other": "Нужен Present Continuous: *is* + глагол с -ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Планы на выходные",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "О том, что уже договорились, говорим в Present Continuous: *am / is / are* + *-ing*.",
   "items": [
    {
     "names": [
      "Olivia",
      "Max"
     ],
     "scene": "Оливия хочет позвать Макса в гости на выходных.",
     "lines": [
      {
       "who": 0,
       "t": "Max, are you free on Saturday?"
      },
      {
       "who": 1,
       "t": "Sorry, I'm not. I ___ my grandparents in Brighton.",
       "opts": [
        {
         "t": "am visiting",
         "ok": true,
         "why": "Поездка на субботу уже запланирована: *am visiting*."
        },
        {
         "t": "visit",
         "why": "*visit* — «навещаю вообще, обычно». А здесь план на эту субботу: *am visiting*."
        },
        {
         "t": "am visit",
         "why": "После *am* нужен глагол с -ing: *am visiting*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! What about Sunday? My cousins ___ over for a barbecue.",
       "opts": [
        {
         "t": "are coming",
         "ok": true,
         "why": "Двоюродные братья уже договорились приехать: *are coming*."
        },
        {
         "t": "are comeing",
         "why": "Немое -e перед -ing убираем: *coming*."
        },
        {
         "t": "is coming",
         "why": "*My cousins* — их много (they): *are coming*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Sunday sounds great! My dad ___ me home on Saturday evening.",
       "opts": [
        {
         "t": "is driving",
         "ok": true,
         "why": "Уже договорились, что папа привезёт: *is driving*."
        },
        {
         "t": "drives",
         "why": "*drives* — «возит вообще, обычно». А здесь план на субботний вечер: *is driving*."
        },
        {
         "t": "is driveing",
         "why": "Немое -e перед -ing убираем: *driving*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Perfect! See you on Sunday!"
      }
     ],
     "why": "Поездка, приезд гостей, папа заберёт — всё это уже договорено, поэтому Present Continuous.",
     "retry": {
      "names": [
       "Anna",
       "Leo"
      ],
      "scene": "Анна и Лео обсуждают пятничный вечер.",
      "lines": [
       {
        "who": 0,
        "t": "Leo, what are you doing on Friday evening?"
       },
       {
        "who": 1,
        "t": "I ___ my friend Sam at the skate park at five.",
        "opts": [
         {
          "t": "am meeting",
          "ok": true,
          "why": "Встреча договорена — есть время и место: *am meeting*."
         },
         {
          "t": "meet",
          "why": "*meet* — «встречаюсь вообще, обычно». А здесь договорённость на пятницу: *am meeting*."
         },
         {
          "t": "meeting",
          "why": "Пропущено *am*: I am meeting."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh! And after that? We ___ a small party for Kate's birthday.",
        "opts": [
         {
          "t": "are having",
          "ok": true,
          "why": "Вечеринка уже запланирована: *are having*."
         },
         {
          "t": "are haveing",
          "why": "Немое -e перед -ing убираем: *having*."
         },
         {
          "t": "have",
          "why": "*have* — «устраиваем вообще, обычно». А здесь план на пятницу: *are having*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Cool! Sam's mum ___ us there after the skate park.",
        "opts": [
         {
          "t": "is taking",
          "ok": true,
          "why": "Уже договорились, что мама Сэма отвезёт: *is taking*."
         },
         {
          "t": "are taking",
          "why": "*Sam's mum* — одна (she): *is taking*."
         },
         {
          "t": "is takeing",
          "why": "Немое -e перед -ing убираем: *taking*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! See you at Kate's!"
       }
      ],
      "why": "Встреча, вечеринка, мама отвезёт — всё уже договорено, поэтому Present Continuous."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Праздничное путешествие",
   "hint": "Будущее — там, где есть слово времени: *tomorrow, on Friday, on New Year's Day*. *Right now, at the moment* — это сейчас.",
   "items": [
    {
     "task": "Нажми на глаголы, которые говорят о будущем — о том, что уже запланировано.",
     "text": "I'm writing this message on the train. Right now we're passing York! Tomorrow night we're watching the fireworks over Edinburgh Castle, and on New Year's Day we're having lunch with Dad's old friends.",
     "ok": [
      15,
      27
     ],
     "notes": {
      "1": "*I'm writing … on the train* — пишу прямо сейчас, в поезде.",
      "10": "*Right now we're passing* — проезжаем прямо сейчас."
     },
     "why": "О будущем: *Tomorrow night we're watching*, *on New Year's Day we're having*. А *writing* и *passing* — прямо сейчас.",
     "retry": {
      "task": "Нажми на глаголы, которые говорят о будущем — о том, что уже запланировано.",
      "text": "Mum is busy at the moment: she's packing our bags. We're flying to Mexico on Friday! On Saturday we're meeting our cousins, and on Sunday we're watching the Day of the Dead parade.",
      "ok": [
       11,
       19,
       26
      ],
      "notes": {
       "7": "*at the moment … she's packing* — мама собирает вещи прямо сейчас."
      },
      "why": "О будущем: *on Friday … flying*, *On Saturday … meeting*, *on Sunday … watching*. А *packing* — прямо сейчас."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи о плане",
   "say": "Перепиши запись из ежедневника полным предложением.",
   "hint": "План из ежедневника — Present Continuous: *is* + глагол с *-ing*. Начни с дня недели.",
   "items": [
    {
     "src": "Tom's diary. Saturday: play in a concert at school.",
     "task": "Расскажи о плане Тома. Начни так: On Saturday Tom …",
     "answers": [
      "On Saturday Tom is playing in a concert at school.",
      "On Saturday Tom's playing in a concert at school."
     ],
     "why": "План на субботу — Present Continuous: *Tom is playing*.",
     "wrong": [
      {
       "a": [
        "On Saturday Tom plays in a concert at school."
       ],
       "why": "*plays* — «играет вообще, обычно». Это план на субботу: *is playing*."
      },
      {
       "a": [
        "On Saturday Tom is play in a concert at school."
       ],
       "why": "После *is* нужен глагол с -ing: *is playing*."
      },
      {
       "a": [
        "On Saturday Tom playing in a concert at school."
       ],
       "why": "Пропущено *is*: Tom is playing."
      }
     ],
     "other": "On Saturday Tom is + глагол с -ing, дальше без изменений.",
     "retry": {
      "src": "Emma's diary. Sunday: have lunch with Grandma.",
      "task": "Расскажи о плане Эммы. Начни так: On Sunday Emma …",
      "answers": [
       "On Sunday Emma is having lunch with Grandma.",
       "On Sunday Emma's having lunch with Grandma."
      ],
      "why": "План на воскресенье — Present Continuous: *Emma is having*.",
      "wrong": [
       {
        "a": [
         "On Sunday Emma has lunch with Grandma."
        ],
        "why": "*has* — «обедает вообще, обычно». Это план на воскресенье: *is having*."
       },
       {
        "a": [
         "On Sunday Emma is haveing lunch with Grandma."
        ],
        "why": "Немое -e перед -ing убираем: *having*."
       },
       {
        "a": [
         "On Sunday Emma having lunch with Grandma."
        ],
        "why": "Пропущено *is*: Emma is having."
       }
      ],
      "other": "On Sunday Emma is + глагол с -ing, дальше без изменений."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Будущее — если есть слово времени (*on Monday, tomorrow, in May, next week*). Без него Present Continuous обычно значит «сейчас».",
   "items": [
    {
     "q": "Четыре предложения — о планах на будущее. Какое лишнее?",
     "cards": [
      {
       "t": "She's wearing a lovely dress.",
       "ok": true,
       "why": "Здесь нет слова из будущего: она в красивом платье прямо сейчас. Это предложение лишнее."
      },
      {
       "t": "We're leaving on Monday.",
       "why": "*on Monday* — отъезд запланирован на будущее."
      },
      {
       "t": "They're getting married in May.",
       "why": "*in May* — свадьба назначена на будущее."
      },
      {
       "t": "He's starting his new school next week.",
       "why": "*next week* — это будущее, уже решено."
      },
      {
       "t": "I'm having a party tomorrow.",
       "why": "*tomorrow* — вечеринка запланирована на будущее."
      }
     ],
     "retry": {
      "q": "Четыре предложения — о планах на будущее. Какое лишнее?",
      "cards": [
       {
        "t": "Listen! The band is playing our song.",
        "ok": true,
        "why": "*Listen!* — группа играет прямо сейчас. Это предложение лишнее."
       },
       {
        "t": "The band is playing at our school on Friday.",
        "why": "*on Friday* — концерт запланирован на будущее."
       },
       {
        "t": "We're having a barbecue this weekend.",
        "why": "*this weekend* — барбекю запланировано на будущее."
       },
       {
        "t": "My aunt is arriving tonight.",
        "why": "*tonight* — приезд запланирован на будущее."
       },
       {
        "t": "I'm meeting Jack after school tomorrow.",
        "why": "*tomorrow* — встреча договорена на будущее."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Present Continuous о будущем строится так же, как о настоящем: *am / is / are* + глагол с *-ing*.",
   "items": [
    {
     "s": "We are celebrate Mum's birthday at a restaurant on Sunday.",
     "bad": 2,
     "fix": [
      "celebrating"
     ],
     "why": "План на воскресенье — Present Continuous: *are celebrating*.",
     "wrong": [
      {
       "a": [
        "celebrateing"
       ],
       "why": "Немое -e перед -ing убираем: *celebrating*."
      }
     ],
     "pick": {
      "1": "*are* на месте: We — are. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "My friends is coming to my party tomorrow.",
      "bad": 2,
      "fix": [
       "are"
      ],
      "why": "*My friends* — их много (they): *are coming*.",
      "wrong": [
       {
        "a": [
         "am"
        ],
        "why": "*am* — только с I. Друзья — они: *are*."
       }
      ],
      "pick": {
       "3": "*coming* написано верно: немое -e убрали. Ошибка в другом слове."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли?",
   "hint": "План на будущее: *am / is / are* + *-ing* и слово времени. Проверь обе части.",
   "items": [
    {
     "q": "Правильно ли составлено предложение о планах?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I'm meeting Kate at 6 tomorrow.",
       "ok": true,
       "why": "Всё верно: договорились о встрече — Present Continuous.",
       "brief": "Встреча договорена — I'm meeting."
      },
      {
       "s": "We visiting Granny on Sunday.",
       "ok": false,
       "why": "Пропущено *are*: *We're visiting Granny on Sunday.*",
       "brief": "Нужно We're visiting."
      },
      {
       "s": "Are you doing anything on Saturday night?",
       "ok": true,
       "why": "Всё верно: вопрос о планах — Present Continuous.",
       "brief": "Вопрос о планах — Are you doing…?"
      },
      {
       "s": "My parents is flying to Rome next week.",
       "ok": false,
       "why": "*My parents* — они: *are flying*.",
       "brief": "Нужно are flying."
      },
      {
       "s": "Tim's having a party next Friday.",
       "ok": true,
       "why": "Всё верно: *Tim's* = Tim is, вечеринка запланирована.",
       "brief": "Tim's = Tim is having."
      }
     ],
     "why": "О планах: am / is / are + -ing + слово времени из будущего.",
     "retry": {
      "q": "Правильно ли составлено предложение о планах?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "My uncle is arriving tonight.",
        "ok": true,
        "why": "Всё верно: приезд запланирован — Present Continuous.",
        "brief": "План — is arriving."
       },
       {
        "s": "I am meet my friends after school tomorrow.",
        "ok": false,
        "why": "После *am* нужен глагол с -ing: *I am meeting*.",
        "brief": "Нужно am meeting."
       },
       {
        "s": "What are you doing on New Year's Eve?",
        "ok": true,
        "why": "Всё верно: вопрос о планах — Present Continuous.",
        "brief": "Вопрос о планах — What are you doing?"
       },
       {
        "s": "We're geting a new puppy next week.",
        "ok": false,
        "why": "get — один слог, гласная + согласная: t удваиваем, *getting*.",
        "brief": "Нужно getting."
       },
       {
        "s": "Lucy is singing at the school concert on Friday.",
        "ok": true,
        "why": "Всё верно: выступление запланировано — Present Continuous.",
        "brief": "План — is singing."
       }
      ],
      "why": "О планах: am / is / are + -ing + слово времени из будущего."
     }
    }
   ]
  }
 ]
};
