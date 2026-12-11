/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-future-forms-review",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Future forms (comparison)",
 "title": "Все способы сказать о будущем",
 "video": "10+/10+/Future tenses + school and jobs/11.09 Future tenses + school and jobs.mp4",
 "memo": {
  "rule": "О будущем можно сказать пятью способами. Выбор зависит от того, *что это*: мнение или решение сейчас, план, договорённость, расписание или процесс в какой-то момент будущего.",
  "table": {
   "head": [
    "",
    "Когда и пример"
   ],
   "rows": [
    [
     "{b:will}\n+ глагол",
     "*мнение; решение прямо сейчас*\nI think you{b:'ll} like my aunt.\nДумаю, тебе понравится моя тётя."
    ],
    [
     "{o:going to}\n+ глагол",
     "*план; признаки*\nI{o:'m going to} learn to cook.\nЯ собираюсь научиться готовить."
    ],
    [
     "{g:am / is / are}\n+ глагол\nс -{g:ing}",
     "*договорились: время и место назначены*\nWe{g:'re having} dinner with the Smiths at 7.\nВ 7 мы ужинаем у Смитов."
    ],
    [
     "{p:Present}\n{p:Simple}",
     "*расписание, программа*\nThe train {p:leaves} at 9:15.\nПоезд отходит в 9:15."
    ],
    [
     "*will be*\n+ глагол\nс -*ing*",
     "*будешь в процессе в какой-то момент*\nThis time tomorrow I*'ll be flying* to Rome.\nЗавтра в это время я буду лететь в Рим."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I meet my cousin at 5 tomorrow.",
    "good": "I'm meeting my cousin at 5 tomorrow.",
    "why": "Договорились о встрече — *am / is / are* + глагол-*ing*."
   },
   {
    "bad": "This time tomorrow I'll sit on the plane.",
    "good": "This time tomorrow I'll be sitting on the plane.",
    "why": "Процесс в момент будущего — *will be* + глагол-*ing*."
   },
   {
    "bad": "I'm see the dentist on Monday.",
    "good": "I'm seeing the dentist on Monday.",
    "why": "Договорённость — *am* + глагол с *-ing*."
   }
  ],
  "remember": "Договорился(-ась) с кем-то, есть время и место — {g:am / is / are + -ing}. Решаешь прямо сейчас или думаешь — {b:will}. Решил(а) сам(а) заранее — {o:going to}.",
  "note": "Present Simple о будущем — только расписания и программы: поезда, самолёты, уроки, фильмы, концерты.",
  "examples": [
   {
    "en": "My sister's getting married on 12 June.",
    "ru": "Моя сестра выходит замуж 12 июня."
   },
   {
    "en": "The party starts at 8.",
    "ru": "Вечеринка начинается в 8."
   },
   {
    "en": "This time next week we'll be lying on the beach.",
    "ru": "Через неделю в это время мы будем лежать на пляже."
   },
   {
    "en": "I'm going to buy Mum some flowers.",
    "ru": "Я собираюсь купить маме цветы."
   },
   {
    "en": "Wait, I'll help you with that.",
    "ru": "Подожди, я тебе с этим помогу."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Какой это способ?",
   "say": "Подбери к каждой фразе, о чём она.",
   "hint": "will — решение сейчас; going to — план; am / is / are + -ing — договорённость; Present Simple — расписание; will be + -ing — процесс в момент будущего.",
   "items": [
    {
     "pairs": [
      {
       "l": "I'll help you with that.",
       "r": "решение прямо сейчас",
       "why": "*I'll help* — решаешь прямо сейчас."
      },
      {
       "l": "We're meeting Gran at the station at 6.",
       "r": "договорились заранее",
       "why": "*We're meeting* — время и место назначены, договорились."
      },
      {
       "l": "The concert starts at 8.",
       "r": "расписание",
       "why": "*starts* — Present Simple, это программа концерта."
      },
      {
       "l": "This time tomorrow I'll be flying to Paris.",
       "r": "процесс в момент будущего",
       "why": "*I'll be flying* — в этот момент буду в процессе."
      },
      {
       "l": "I'm going to learn to play the drums.",
       "r": "план, намерение",
       "why": "*I'm going to learn* — решил(а) заранее, план."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "You're cold? I'll close the window.",
        "r": "решение прямо сейчас",
        "why": "*I'll close* — решаешь прямо сейчас."
       },
       {
        "l": "My aunt is coming to dinner on Friday.",
        "r": "договорились заранее",
        "why": "*is coming* — тётя приглашена, договорились."
       },
       {
        "l": "Our plane takes off at 6:40.",
        "r": "расписание",
        "why": "*takes off* — Present Simple, это расписание рейса."
       },
       {
        "l": "At noon tomorrow we'll be sitting our history exam.",
        "r": "процесс в момент будущего",
        "why": "*we'll be sitting* — в этот момент будем в процессе."
       },
       {
        "l": "My brother is going to save money for a car.",
        "r": "план, намерение",
        "why": "*is going to save* — брат так решил, план."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Договорились — am / is / are + -ing. Расписание — Present Simple. В процессе в какой-то момент — will be + -ing.",
   "items": [
    {
     "q": "We ___ our cousins on Saturday — it's all arranged.",
     "opts": [
      {
       "t": "are meeting",
       "ok": true,
       "why": "Договорились — *are meeting*."
      },
      {
       "t": "meet",
       "why": "Present Simple о будущем — только для расписаний. Встреча — договорённость: *are meeting*."
      },
      {
       "t": "will meeting",
       "why": "Так не говорят: после will нет -ing без be. Договорённость — *are meeting*."
      }
     ],
     "retry": {
      "q": "We ___ dinner with our neighbours tomorrow. They invited us last week.",
      "opts": [
       {
        "t": "are having",
        "ok": true,
        "why": "Соседи пригласили — договорились: *are having*."
       },
       {
        "t": "have",
        "why": "Present Simple о будущем — только для расписаний. Здесь договорённость: *are having*."
       },
       {
        "t": "will having",
        "why": "Так не говорят: после will нет -ing без be. Договорённость — *are having*."
       }
      ]
     }
    },
    {
     "q": "Hurry up! The bus ___ at 8:10.",
     "opts": [
      {
       "t": "leaves",
       "ok": true,
       "why": "Расписание автобуса — Present Simple: *leaves*."
      },
      {
       "t": "leave",
       "why": "bus — один (it): нужно окончание -s, *leaves*."
      },
      {
       "t": "is leave",
       "why": "Так не говорят: is + leave. Расписание — *leaves*."
      }
     ],
     "retry": {
      "q": "Our flight to Edinburgh ___ at 6:45 tomorrow morning.",
      "opts": [
       {
        "t": "takes off",
        "ok": true,
        "why": "Расписание рейса — Present Simple: *takes off*."
       },
       {
        "t": "take off",
        "why": "flight — один (it): нужно окончание -s, *takes off*."
       },
       {
        "t": "is take off",
        "why": "Так не говорят: is + take. Расписание — *takes off*."
       }
      ]
     }
    },
    {
     "q": "Don't phone me at 9 tomorrow evening. ___ my aunt's baby.",
     "opts": [
      {
       "t": "I'll be looking after",
       "ok": true,
       "why": "В 9 вечера ты будешь в процессе: *I'll be looking after*."
      },
      {
       "t": "I'll looking after",
       "why": "Не хватает be: *I'll be looking after*."
      },
      {
       "t": "I look after",
       "why": "Present Simple — о том, что бывает обычно. В тот момент ты будешь в процессе: *I'll be looking after*."
      }
     ],
     "retry": {
      "q": "Don't come round at 4 tomorrow. ___ football with Dad.",
      "opts": [
       {
        "t": "I'll be playing",
        "ok": true,
        "why": "В 4 часа ты будешь в процессе: *I'll be playing*."
       },
       {
        "t": "I'll playing",
        "why": "Не хватает be: *I'll be playing*."
       },
       {
        "t": "I play",
        "why": "Present Simple — о том, что бывает обычно. В тот момент ты будешь в процессе: *I'll be playing*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Договариваемся о встрече",
   "hint": "Договорились — am / is / are + -ing. Расписание — Present Simple. Мнение — will. В процессе в момент будущего — will be + -ing.",
   "items": [
    {
     "names": [
      "Chloe",
      "Max"
     ],
     "scene": "Хлоя и Макс договариваются о встрече на выходных.",
     "lines": [
      {
       "who": 0,
       "t": "Are you free on Saturday, Max?"
      },
      {
       "who": 1,
       "t": "Not in the morning. ___ my grandparents — we arranged it last week.",
       "opts": [
        {
         "t": "I'm visiting",
         "ok": true,
         "why": "Договорились заранее — *I'm visiting*."
        },
        {
         "t": "I visit",
         "why": "Present Simple о будущем — только расписания. Здесь договорённость: *I'm visiting*."
        },
        {
         "t": "I'll visiting",
         "why": "Так не говорят: после 'll нет -ing без be. Договорённость — *I'm visiting*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What about the afternoon? There's a new comedy at the cinema."
      },
      {
       "who": 1,
       "t": "Great! What time ___?",
       "opts": [
        {
         "t": "does it start",
         "ok": true,
         "why": "Расписание сеанса — Present Simple, в вопросе с does: *does it start*."
        },
        {
         "t": "it starts",
         "why": "В вопросе нужен does: *does it start*."
        },
        {
         "t": "will it starting",
         "why": "Так не говорят. Расписание — *does it start*."
        }
       ]
      },
      {
       "who": 0,
       "t": "At 4:30. I think ___ it.",
       "opts": [
        {
         "t": "you'll love",
         "ok": true,
         "why": "*I think* — мнение: *you'll love*."
        },
        {
         "t": "you love",
         "why": "*you love* — о том, что вообще. Мнение о будущем — *you'll love*."
        },
        {
         "t": "you're loving",
         "why": "love обычно не ставят в -ing, и это мнение: *you'll love*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool. So at 5 o'clock on Saturday ___ popcorn and laughing!",
       "opts": [
        {
         "t": "we'll be eating",
         "ok": true,
         "why": "В 5 часов будем в процессе: *we'll be eating*."
        },
        {
         "t": "we eat",
         "why": "Present Simple — о том, что бывает обычно. В тот момент — процесс: *we'll be eating*."
        },
        {
         "t": "we'll eating",
         "why": "Не хватает be: *we'll be eating*."
        }
       ]
      }
     ],
     "why": "I'm visiting — договорённость; does it start — расписание; you'll love — мнение; we'll be eating — процесс в момент будущего.",
     "retry": {
      "names": [
       "Ruby",
       "Jake"
      ],
      "scene": "Руби рассказывает Джеку о поездке своей семьи в Шотландию.",
      "lines": [
       {
        "who": 1,
        "t": "When are you leaving for Scotland?"
       },
       {
        "who": 0,
        "t": "On Friday. Our train ___ at 7:05.",
        "opts": [
         {
          "t": "leaves",
          "ok": true,
          "why": "Расписание поезда — Present Simple: *leaves*."
         },
         {
          "t": "leave",
          "why": "train — один (it): нужно окончание -s, *leaves*."
         },
         {
          "t": "is leave",
          "why": "Так не говорят: is + leave. Расписание — *leaves*."
         }
        ]
       },
       {
        "who": 1,
        "t": "So early! What are your plans there?"
       },
       {
        "who": 0,
        "t": "___ a lot of walking — Dad's already bought the maps.",
        "opts": [
         {
          "t": "We're going to do",
          "ok": true,
          "why": "Карты уже куплены — план: *We're going to do*."
         },
         {
          "t": "We'll doing",
          "why": "Так не говорят. План — *We're going to do*."
         },
         {
          "t": "We do",
          "why": "Present Simple — о том, что бывает обычно. Здесь план: *We're going to do*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Lucky you! And this time next Friday ___ in class, as usual.",
        "opts": [
         {
          "t": "I'll be sitting",
          "ok": true,
          "why": "В тот момент будешь в процессе: *I'll be sitting*."
         },
         {
          "t": "I'll sitting",
          "why": "Не хватает be: *I'll be sitting*."
         },
         {
          "t": "I sit",
          "why": "Present Simple — о том, что бывает обычно. В тот момент — процесс: *I'll be sitting*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Never mind. ___ you a postcard!",
        "opts": [
         {
          "t": "I'll send",
          "ok": true,
          "why": "Руби решает прямо сейчас: *I'll send*."
         },
         {
          "t": "I send",
          "why": "*I send* — о том, что бывает обычно. Решение сейчас — *I'll send*."
         },
         {
          "t": "I'm send",
          "why": "Так не говорят. Решение сейчас — *I'll send*."
         }
        ]
       }
      ],
      "why": "leaves — расписание; We're going to do — план; I'll be sitting — процесс в момент будущего; I'll send — решение сейчас."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Поставь глагол из скобок в нужную форму. Короткие формы ('re, 'll) тоже засчитаем.",
   "hint": "Договорились — am / is / are + -ing. В процессе в какой-то момент будущего — will be + -ing.",
   "items": [
    {
     "q": "We ___ (meet) Aunt Liz at the café at 3 — she's booked a table.",
     "answers": [
      "'re meeting",
      "are meeting",
      "are going to meet",
      "'re going to meet"
     ],
     "why": "Договорились, столик заказан — *are meeting*.",
     "wrong": [
      {
       "a": [
        "meet"
       ],
       "why": "Present Simple о будущем — только расписания. Здесь договорённость: *are meeting*."
      },
      {
       "a": [
        "will meeting",
        "are meet"
       ],
       "why": "Нужно are + глагол-ing: *are meeting*."
      },
      {
       "a": [
        "is meeting",
        "am meeting"
       ],
       "why": "С we — *are*: are meeting."
      }
     ],
     "other": "Нужно are + meeting.",
     "retry": {
      "q": "My brother ___ (play) in a concert tonight — the tickets are on the fridge.",
      "answers": [
       "is playing",
       "'s playing",
       "is going to play",
       "'s going to play"
      ],
      "why": "Всё назначено, билеты куплены — договорённость: *is playing*.",
      "wrong": [
       {
        "a": [
         "plays",
         "play"
        ],
        "why": "Present Simple о будущем — для расписаний. Здесь договорённость: *is playing*."
       },
       {
        "a": [
         "will playing",
         "is play"
        ],
        "why": "Нужно is + глагол-ing: *is playing*."
       },
       {
        "a": [
         "are playing",
         "am playing"
        ],
        "why": "Брат один — he: *is playing*."
       }
      ],
      "other": "Нужно is + playing."
     }
    },
    {
     "q": "This time next week I ___ (lie) on a beach in Greece.",
     "answers": [
      "'ll be lying",
      "will be lying"
     ],
     "why": "В этот момент будешь в процессе — *will be lying*.",
     "wrong": [
      {
       "a": [
        "'ll lie",
        "will lie"
       ],
       "why": "*will lie* — просто «полежу». В тот момент ты будешь в процессе: *will be lying*."
      },
      {
       "a": [
        "'ll be lieing",
        "will be lieing",
        "'ll be lyeing",
        "will be lyeing"
       ],
       "why": "lie + ing = *lying* (ie меняется на y)."
      },
      {
       "a": [
        "am lying",
        "'m lying"
       ],
       "why": "am lying — о том, что сейчас или договорено. В момент будущего — *will be lying*."
      },
      {
       "a": [
        "'ll lying",
        "will lying"
       ],
       "why": "Не хватает be: *will be lying*."
      }
     ],
     "other": "Нужно will be + lying.",
     "retry": {
      "q": "This time tomorrow we ___ (fly) to Canada to see our cousins.",
      "answers": [
       "'ll be flying",
       "will be flying"
      ],
      "why": "В этот момент будете в процессе — *will be flying*.",
      "wrong": [
       {
        "a": [
         "'ll fly",
         "will fly"
        ],
        "why": "*will fly* — просто «полетим». В тот момент вы будете в процессе: *will be flying*."
       },
       {
        "a": [
         "are flying",
         "'re flying"
        ],
        "why": "are flying — о договорённости. В конкретный момент будущего — процесс: *will be flying*."
       },
       {
        "a": [
         "'ll flying",
         "will flying"
        ],
        "why": "Не хватает be: *will be flying*."
       }
      ],
      "other": "Нужно will be + flying."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Это о будущем?",
   "hint": "Present Continuous и Present Simple могут говорить о будущем: договорённость (after school, on Saturday) и расписание. Но now, usually — это о настоящем.",
   "items": [
    {
     "task": "Нажми на глаголы, которые говорят о *будущем* (а не о том, что сейчас или обычно).",
     "text": "Emma: I'm writing this note in class. After school I'm meeting Lucy. We're seeing a film at six. It finishes at eight, and I always walk home.",
     "ok": [
      10,
      13,
      19
     ],
     "notes": {
      "10": "meeting — договорились встретиться после школы: будущее.",
      "13": "seeing — договорились пойти в кино: будущее.",
      "19": "finishes — расписание сеанса: будущее.",
      "2": "writing — пишет прямо сейчас, это настоящее.",
      "25": "walk — always: так бывает всегда, это не про будущее."
     },
     "why": "*meeting, seeing* — договорённости, *finishes* — расписание. *writing* — сейчас, *walk* — обычно.",
     "retry": {
      "task": "Нажми на глаголы, которые говорят о *будущем* (а не о том, что сейчас или обычно).",
      "text": "Tom: I'm doing my homework now. On Saturday I'm playing tennis with Dad. The match starts at ten. Mum is driving us there. I usually play on Sundays.",
      "ok": [
       9,
       15,
       20
      ],
      "notes": {
       "9": "playing — договорились на субботу: будущее.",
       "15": "starts — расписание матча: будущее.",
       "20": "driving — договорились, мама отвезёт: будущее.",
       "2": "doing — делает прямо сейчас (now), это настоящее.",
       "25": "play — usually: так бывает обычно, это не про будущее."
      },
      "why": "*playing, driving* — договорённости, *starts* — расписание. *doing* — сейчас, *play* — обычно."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Составь предложение",
   "say": "Сделай так, как сказано в задании.",
   "hint": "Договорились — am / is / are + -ing. Процесс в момент будущего — will be + -ing.",
   "items": [
    {
     "src": "We / have dinner with Gran / on Friday (договорились)",
     "task": "Составь предложение о договорённости.",
     "answers": [
      "We're having dinner with Gran on Friday.",
      "We are having dinner with Gran on Friday.",
      "On Friday we're having dinner with Gran.",
      "On Friday we are having dinner with Gran."
     ],
     "why": "Договорённость — *are having*.",
     "wrong": [
      {
       "a": [
        "We have dinner with Gran on Friday."
       ],
       "why": "Present Simple о будущем — только расписания. Договорились — *We're having*."
      },
      {
       "a": [
        "We're have dinner with Gran on Friday.",
        "We having dinner with Gran on Friday."
       ],
       "why": "Нужно are + глагол-ing: *We're having*."
      }
     ],
     "other": "Схема: We're having dinner with Gran on Friday.",
     "retry": {
      "src": "My cousins / arrive / tomorrow morning (мы встречаем их на вокзале — договорились)",
      "task": "Составь предложение о договорённости.",
      "answers": [
       "My cousins are arriving tomorrow morning.",
       "Tomorrow morning my cousins are arriving."
      ],
      "why": "Договорённость — *are arriving*.",
      "wrong": [
       {
        "a": [
         "My cousins arrive tomorrow morning."
        ],
        "why": "Это не расписание, а договорённость: *are arriving*."
       },
       {
        "a": [
         "My cousins are arrive tomorrow morning.",
         "My cousins arriving tomorrow morning."
        ],
        "why": "Нужно are + глагол-ing: *are arriving*."
       }
      ],
      "other": "Схема: My cousins are arriving tomorrow morning."
     }
    },
    {
     "src": "Tomorrow at 8 pm: Dad — watch the match on TV",
     "task": "Скажи, что папа будет делать в этот момент. Начни с *At 8 pm tomorrow Dad…*",
     "answers": [
      "At 8 pm tomorrow Dad will be watching the match on TV.",
      "At 8 pm tomorrow Dad'll be watching the match on TV."
     ],
     "why": "В этот момент папа будет в процессе — *will be watching*.",
     "wrong": [
      {
       "a": [
        "At 8 pm tomorrow Dad will watch the match on TV."
       ],
       "why": "*will watch* — просто «посмотрит». В 8 часов он будет в процессе: *will be watching*."
      },
      {
       "a": [
        "At 8 pm tomorrow Dad will be watch the match on TV.",
        "At 8 pm tomorrow Dad will watching the match on TV."
       ],
       "why": "Нужно will be + глагол-ing: *will be watching*."
      }
     ],
     "other": "Схема: At 8 pm tomorrow Dad will be watching the match on TV.",
     "retry": {
      "src": "Tomorrow at noon: my sister — take her driving test",
      "task": "Скажи, что сестра будет делать в этот момент. Начни с *At noon tomorrow my sister…*",
      "answers": [
       "At noon tomorrow my sister will be taking her driving test.",
       "At noon tomorrow my sister'll be taking her driving test."
      ],
      "why": "В этот момент сестра будет в процессе — *will be taking*.",
      "wrong": [
       {
        "a": [
         "At noon tomorrow my sister will take her driving test."
        ],
        "why": "*will take* — просто «сдаст». В полдень она будет в процессе: *will be taking*."
       },
       {
        "a": [
         "At noon tomorrow my sister will be take her driving test.",
         "At noon tomorrow my sister will taking her driving test."
        ],
        "why": "Нужно will be + глагол-ing: *will be taking*."
       }
      ],
      "other": "Схема: At noon tomorrow my sister will be taking her driving test."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли выбрана форма?",
   "say": "Реши, правильно ли выбрана форма будущего.",
   "hint": "Расписание — Present Simple. Договорились — am / is / are + -ing. Решение сейчас — will. Процесс в момент будущего — will be + -ing.",
   "items": [
    {
     "q": "Правильно ли выбрана форма?",
     "rows": [
      {
       "s": "The lesson starts at 9:00 tomorrow.",
       "ok": true,
       "why": "Верно: расписание — Present Simple.",
       "brief": "Расписание — Present Simple."
      },
      {
       "s": "I'm meeting Sam at the station at 5 — we've arranged it.",
       "ok": true,
       "why": "Верно: договорились — am + -ing.",
       "brief": "Договорённость — am + -ing."
      },
      {
       "s": "This time tomorrow I'll swim in the sea.",
       "ok": false,
       "why": "В этот момент будешь в процессе: *I'll be swimming*.",
       "brief": "Нет: I'll be swimming."
      },
      {
       "s": "Oh, you've got no money? I'll lend you some.",
       "ok": true,
       "why": "Верно: решение прямо сейчас — will.",
       "brief": "Решение сейчас — will."
      },
      {
       "s": "My aunt comes to stay with us next week — she phoned yesterday.",
       "ok": false,
       "why": "Это не расписание, а договорённость: *My aunt is coming*.",
       "brief": "Нет: is coming."
      }
     ],
     "why": "Расписание — Present Simple; договорённость — am / is / are + -ing; решение сейчас — will; процесс в момент будущего — will be + -ing.",
     "retry": {
      "q": "Правильно ли выбрана форма?",
      "rows": [
       {
        "s": "The film begins at 7:30 tonight.",
        "ok": true,
        "why": "Верно: программа кинотеатра — Present Simple.",
        "brief": "Расписание — Present Simple."
       },
       {
        "s": "We have a party at Uncle Joe's on Saturday — he invited us.",
        "ok": false,
        "why": "Это договорённость: *We're having a party*.",
        "brief": "Нет: We're having."
       },
       {
        "s": "At 10 tomorrow I'll be sitting my maths exam.",
        "ok": true,
        "why": "Верно: в этот момент будешь в процессе — will be + -ing.",
        "brief": "Процесс — will be + -ing."
       },
       {
        "s": "Wait, I'm going to help you with your bags.",
        "ok": false,
        "why": "Решаешь прямо сейчас — *I'll help you*.",
        "brief": "Нет: I'll help."
       },
       {
        "s": "My parents are flying to Rome on Monday. They booked the tickets in May.",
        "ok": true,
        "why": "Верно: билеты куплены — договорённость, are + -ing.",
        "brief": "Договорённость — are + -ing."
       }
      ],
      "why": "Расписание — Present Simple; договорённость — am / is / are + -ing; решение сейчас — will; процесс в момент будущего — will be + -ing."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Present Continuous и Present Simple могут говорить о будущем. Ищи фразу, которая говорит о том, что происходит прямо сейчас.",
   "items": [
    {
     "q": "Четыре фразы — о будущем, одна — о настоящем. Найди её.",
     "cards": [
      {
       "t": "I'm seeing the doctor tomorrow.",
       "why": "О будущем: tomorrow, договорённость."
      },
      {
       "t": "The play begins at 7.",
       "why": "О будущем: расписание спектакля."
      },
      {
       "t": "I'm watching TV right now.",
       "ok": true,
       "why": "Это о настоящем: right now — прямо сейчас. Остальные — о будущем."
      },
      {
       "t": "We're flying to Rome on Monday.",
       "why": "О будущем: on Monday, договорённость."
      },
      {
       "t": "The bus leaves in ten minutes.",
       "why": "О будущем: расписание автобуса."
      }
     ],
     "why": "am / is / are + -ing и Present Simple тоже говорят о будущем — с tomorrow, on Monday, по расписанию. right now — это настоящее.",
     "retry": {
      "q": "Четыре фразы — о будущем, одна — о настоящем. Найди её.",
      "cards": [
       {
        "t": "My parents are having a party on Saturday.",
        "why": "О будущем: on Saturday, договорённость."
       },
       {
        "t": "I'm reading a great book at the moment.",
        "ok": true,
        "why": "Это о настоящем: at the moment — сейчас. Остальные — о будущем."
       },
       {
        "t": "The shop opens at 9 tomorrow.",
        "why": "О будущем: расписание магазина."
       },
       {
        "t": "We're leaving early tomorrow morning.",
        "why": "О будущем: tomorrow morning, договорённость."
       },
       {
        "t": "Kate is coming to dinner tonight.",
        "why": "О будущем: tonight, договорённость."
       }
      ],
      "why": "am / is / are + -ing и Present Simple тоже говорят о будущем — с tonight, on Saturday, по расписанию. at the moment — это настоящее."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное (можно несколько слов).",
   "hint": "Расписание — Present Simple с -s у it. Процесс в момент будущего — will be + -ing.",
   "items": [
    {
     "s": "Our train leave at 6:30 tomorrow morning.",
     "bad": 2,
     "fix": [
      "leaves"
     ],
     "why": "Расписание — Present Simple, train = it: *leaves*.",
     "wrong": [
      {
       "a": [
        "leaving",
        "is leave"
       ],
       "why": "Расписание — Present Simple: *leaves*."
      }
     ],
     "pick": {
      "1": "*train* на месте — ошибка в глаголе.",
      "5": "*tomorrow* на месте: расписание бывает и на завтра."
     },
     "retry": {
      "s": "The museum open at 10 on Sunday.",
      "bad": 2,
      "fix": [
       "opens",
       "is open"
      ],
      "why": "Расписание — Present Simple, museum = it: *opens*.",
      "wrong": [
       {
        "a": [
         "opening"
        ],
        "why": "Расписание — Present Simple: *opens*."
       }
      ],
      "pick": {
       "1": "*museum* на месте — ошибка в глаголе.",
       "6": "*Sunday* на месте: расписание на воскресенье."
      }
     }
    },
    {
     "s": "This time next week we'll lie on the beach.",
     "bad": 5,
     "fix": [
      "be lying"
     ],
     "why": "В этот момент будем в процессе: we'll *be lying*.",
     "wrong": [
      {
       "a": [
        "lying",
        "be lie",
        "be lieing"
       ],
       "why": "Нужно be + lying: we'll *be lying*."
      }
     ],
     "pick": {
      "4": "*we'll* на месте — после него не хватает be + -ing.",
      "8": "*beach* на месте."
     },
     "retry": {
      "s": "Don't call me at 7 tonight. I'll have dinner with my aunt.",
      "bad": 7,
      "fix": [
       "be having"
      ],
      "why": "В 7 будешь в процессе: I'll *be having* dinner.",
      "wrong": [
       {
        "a": [
         "having",
         "be have"
        ],
        "why": "Нужно be + having: I'll *be having*."
       }
      ],
      "pick": {
       "6": "*I'll* на месте — после него не хватает be + -ing.",
       "1": "*call* на месте: «не звони мне»."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Процесс в момент будущего — will be + -ing. Договорённость — am / is / are + -ing.",
   "items": [
    {
     "ru": "Завтра в это время я буду ехать к бабушке.",
     "words": [
      "this",
      "time",
      "tomorrow",
      "I'll",
      "be",
      "travelling",
      "to",
      "Gran's"
     ],
     "extra": [
      "travel"
     ],
     "answer": "This time tomorrow I'll be travelling to Gran's.",
     "alt": [
      "I'll be travelling to Gran's this time tomorrow."
     ],
     "why": "Процесс в момент будущего: *I'll be travelling*.",
     "extraWhy": {
      "travel": "После will be — глагол с -ing: *be travelling*."
     },
     "wrong": [
      {
       "a": "This time tomorrow I'll travelling be to Gran's.",
       "why": "Сначала be, потом -ing: *I'll be travelling*."
      }
     ],
     "other": "Схема: This time tomorrow I'll be travelling to Gran's.",
     "retry": {
      "ru": "Через неделю в это время мы будем праздновать свадьбу моего брата.",
      "words": [
       "this",
       "time",
       "next",
       "week",
       "we'll",
       "be",
       "celebrating",
       "my",
       "brother's",
       "wedding"
      ],
      "extra": [
       "celebrate"
      ],
      "answer": "This time next week we'll be celebrating my brother's wedding.",
      "alt": [
       "We'll be celebrating my brother's wedding this time next week."
      ],
      "why": "Процесс в момент будущего: *we'll be celebrating*.",
      "extraWhy": {
       "celebrate": "После will be — глагол с -ing: *be celebrating*."
      },
      "wrong": [
       {
        "a": "This time next week we'll celebrating be my brother's wedding.",
        "why": "Сначала be, потом -ing: *we'll be celebrating*."
       }
      ],
      "other": "Схема: This time next week we'll be celebrating my brother's wedding."
     }
    },
    {
     "ru": "В субботу мы ужинаем с соседями (договорились).",
     "words": [
      "we're",
      "having",
      "dinner",
      "with",
      "our",
      "neighbours",
      "on",
      "Saturday"
     ],
     "extra": [
      "have"
     ],
     "answer": "We're having dinner with our neighbours on Saturday.",
     "alt": [
      "On Saturday we're having dinner with our neighbours."
     ],
     "why": "Договорённость: *We're having dinner*.",
     "extraWhy": {
      "have": "Договорённость — глагол с -ing: *having*."
     },
     "wrong": [
      {
       "a": "We're having with our neighbours dinner on Saturday.",
       "why": "Сначала что: *having dinner*, потом с кем: with our neighbours."
      }
     ],
     "other": "Схема: We're having dinner with our neighbours on Saturday.",
     "retry": {
      "ru": "Сегодня вечером я встречаюсь с двоюродной сестрой.",
      "words": [
       "I'm",
       "meeting",
       "my",
       "cousin",
       "tonight"
      ],
      "extra": [
       "meet"
      ],
      "answer": "I'm meeting my cousin tonight.",
      "alt": [
       "Tonight I'm meeting my cousin."
      ],
      "why": "Договорённость: *I'm meeting*.",
      "extraWhy": {
       "meet": "Договорённость — глагол с -ing: *meeting*."
      },
      "wrong": [
       {
        "a": "I'm my cousin meeting tonight.",
        "why": "Глагол сразу после I'm: *I'm meeting* my cousin."
       }
      ],
      "other": "Схема: I'm meeting my cousin tonight."
     }
    }
   ]
  }
 ]
};
