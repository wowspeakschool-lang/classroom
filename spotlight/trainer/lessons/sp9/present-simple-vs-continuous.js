/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-present-simple-vs-continuous",
 "grade": 9,
 "group": "10+",
 "module": "Module 1 · Celebrations",
 "topic": "Present Simple vs Present Continuous",
 "title": "Present Simple или Present Continuous: lives / is staying, leaves / is meeting",
 "memo": {
  "rule": "*Present Simple* ({b:V / V-s}) — то, что *всегда, обычно, по расписанию*. *Present Continuous* ({o:am / is / are + V-ing}) — то, что *сейчас, временно* или *уже договорились*.",
  "table": {
   "head": [
    "",
    "{b:Present Simple}",
    "{o:Present Continuous}"
   ],
   "rows": [
    [
     "Всегда или временно?",
     "*постоянно*\nMy aunt {b:lives} in Canada.\nТётя живёт в Канаде.",
     "*временно, сейчас*\nShe{o:'s staying} with us this month.\nОна гостит у нас в этом месяце."
    ],
    [
     "Обычно или в эти дни?",
     "*регулярно*\nHe {b:trains} every Sunday.\nОн тренируется по воскресеньям.",
     "*в этот период*\nThese days he{o:'s training} every day.\nСейчас он тренируется каждый день."
    ],
    [
     "Будущее",
     "*расписание*\nThe train {b:leaves} at 9.\nПоезд уходит в 9.",
     "*договорились*\nWe{o:'re leaving} on Monday.\nМы уезжаем в понедельник."
    ]
   ]
  },
  "tables": [
   {
    "title": "Слова-подсказки",
    "head": [
     "{b:Present Simple}",
     "{o:Present Continuous}"
    ],
    "rows": [
     [
      "{b:always, usually, often, never, every day, on Sundays}",
      "{o:now, at the moment, today, these days, this week, Look! Listen!}"
     ],
     [
      "{b:расписание:} at 9, at 6.15 (поезд, фильм, концерт)",
      "{o:план:} tonight, on Saturday, next week (договорились)"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I'm usually getting up at 7.",
    "good": "I usually get up at 7.",
    "why": "*usually* — обычно: Present Simple."
   },
   {
    "bad": "Right now my dad cooks dinner.",
    "good": "Right now my dad is cooking dinner.",
    "why": "*Right now* — Present Continuous."
   },
   {
    "bad": "Hurry up! The train is leaving at 6.15.",
    "good": "Hurry up! The train leaves at 6.15.",
    "why": "Время по расписанию — Present Simple."
   }
  ],
  "remember": "Задай себе вопрос: это *всегда / обычно / по расписанию* — {b:Present Simple}; *сейчас / временно / договорились* — {o:Present Continuous}.",
  "note": "Расписание — это время, которое назначили не мы: поезд, самолёт, начало фильма, концерта, парада. А свою встречу или поездку мы назначаем сами — это договорённость.",
  "examples": [
   {
    "en": "My granny lives in a village, but this week she's staying with us.",
    "ru": "Бабушка живёт в деревне, но на этой неделе гостит у нас."
   },
   {
    "en": "Tom usually wears jeans, but today he's wearing a suit.",
    "ru": "Обычно Том носит джинсы, а сегодня он в костюме."
   },
   {
    "en": "The parade starts at 10 am tomorrow.",
    "ru": "Парад начинается завтра в 10 утра."
   },
   {
    "en": "We're having a party on Saturday. Can you come?",
    "ru": "В субботу у нас вечеринка. Придёшь?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Всегда или временно?",
   "hint": "Постоянно, обычно — Present Simple. Временно, сейчас (*this month, this week, today*) — Present Continuous.",
   "items": [
    {
     "q": "My aunt lives in Canada, but this month she ___ with us for Christmas.",
     "opts": [
      {
       "t": "is staying",
       "ok": true,
       "why": "*this month* — временно: Present Continuous, *is staying*."
      },
      {
       "t": "stays",
       "why": "*stays* — Present Simple, «гостит всегда, постоянно». А здесь временно, *this month*: *is staying*."
      },
      {
       "t": "stay",
       "why": "Тётя — она (she): нужно *is staying*. Без is и без -ing нельзя."
      }
     ],
     "retry": {
      "q": "Dad usually works in an office, but this week he ___ from home.",
      "opts": [
       {
        "t": "is working",
        "ok": true,
        "why": "*this week* — временно: Present Continuous, *is working*."
       },
       {
        "t": "works",
        "why": "*works* — Present Simple, «работает всегда, обычно». А здесь временно, *this week*: *is working*."
       },
       {
        "t": "work",
        "why": "Папа — он (he): нужно *is working*. Без is и без -ing нельзя."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какое время?",
   "say": "Какое время нужно в каждом предложении? Разложи по столбикам.",
   "hint": "Обычно, всегда, расписание — Present Simple. Сейчас, временно, в эти дни, договорились — Present Continuous.",
   "items": [
    {
     "cols": [
      "Present Simple",
      "Present Continuous"
     ],
     "why": "Present Simple — постоянно, регулярно, по расписанию. Present Continuous — временно, в этот период, договорились.",
     "cards": [
      {
       "t": "My granny … (live) in a village near York.",
       "c": 0,
       "why": "Живёт там постоянно — Present Simple: *lives*."
      },
      {
       "t": "This week my granny … (stay) with us.",
       "c": 1,
       "why": "*This week* — временно: Present Continuous, *is staying*."
      },
      {
       "t": "The parade … (start) at 10 am tomorrow.",
       "c": 0,
       "why": "Время парада — по программе, по расписанию: Present Simple, *starts*."
      },
      {
       "t": "We … (have) a party on Saturday. Everyone's invited!",
       "c": 1,
       "why": "Сами договорились и пригласили гостей — Present Continuous: *are having*."
      },
      {
       "t": "I usually … (go) to bed at 10.",
       "c": 0,
       "why": "*usually* — регулярно: Present Simple, *go*."
      },
      {
       "t": "These days I … (practise) for the school concert.",
       "c": 1,
       "why": "*These days* — в этот период: Present Continuous, *am practising*."
      }
     ],
     "retry": {
      "cols": [
       "Present Simple",
       "Present Continuous"
      ],
      "why": "Present Simple — постоянно, регулярно, по расписанию. Present Continuous — временно, в этот период, договорились.",
      "cards": [
       {
        "t": "My uncle … (work) in a bank.",
        "c": 0,
        "why": "Работает там постоянно — Present Simple: *works*."
       },
       {
        "t": "Today my uncle … (help) us with the decorations.",
        "c": 1,
        "why": "*Today* — временно, сегодня: Present Continuous, *is helping*."
       },
       {
        "t": "The film … (begin) at 7.30 tonight.",
        "c": 0,
        "why": "Начало фильма — по расписанию: Present Simple, *begins*."
       },
       {
        "t": "I … (meet) Kate at the cinema tonight.",
        "c": 1,
        "why": "Сами договорились о встрече — Present Continuous: *am meeting*."
       },
       {
        "t": "We often … (watch) fireworks on New Year's Eve.",
        "c": 0,
        "why": "*often* — регулярно: Present Simple, *watch*."
       },
       {
        "t": "Nowadays my brother … (learn) to drive.",
        "c": 1,
        "why": "*Nowadays* — в этот период: Present Continuous, *is learning*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Расписание",
   "say": "Поставь глагол из скобок в нужную форму.",
   "hint": "Время по расписанию (поезд, фильм, парад, фестиваль) — Present Simple: he / she / it + V-s.",
   "items": [
    {
     "q": "Hurry up! The train to London ___ (leave) at 6.15.",
     "answers": [
      "leaves"
     ],
     "why": "Поезд уходит по расписанию — Present Simple: *leaves*.",
     "wrong": [
      {
       "a": [
        "is leaving"
       ],
       "why": "Время отправления поезда — расписание, а не наша договорённость: Present Simple, *leaves*."
      },
      {
       "a": [
        "leave"
       ],
       "why": "*The train* — он (it): нужно окончание -s, *leaves*."
      }
     ],
     "other": "Нужен Present Simple: the train (it) + глагол с -s.",
     "retry": {
      "q": "According to the programme, the festival ___ (open) at 9 am on Saturday.",
      "answers": [
       "opens"
      ],
      "why": "Время по программе фестиваля — расписание: Present Simple, *opens*.",
      "wrong": [
       {
        "a": [
         "is opening"
        ],
        "why": "Время по программе — расписание, а не наша договорённость: Present Simple, *opens*."
       },
       {
        "a": [
         "open"
        ],
        "why": "*The festival* — он (it): нужно окончание -s, *opens*."
       }
      ],
      "other": "Нужен Present Simple: the festival (it) + глагол с -s."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новогодние планы",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "Обычно — Present Simple. План, договорились — Present Continuous. Поезд по расписанию — Present Simple.",
   "items": [
    {
     "names": [
      "Leo",
      "Anna"
     ],
     "scene": "Лео и Анна болтают перед новогодними каникулами.",
     "lines": [
      {
       "who": 0,
       "t": "Anna, what ___ on New Year's Eve?",
       "opts": [
        {
         "t": "are you doing",
         "ok": true,
         "why": "Спрашиваем о плане на конкретный вечер — Present Continuous: *are you doing*."
        },
        {
         "t": "do you do",
         "why": "*do you do* — «что ты обычно делаешь». А спрашивают о плане на этот Новый год: *are you doing*."
        },
        {
         "t": "you are doing",
         "why": "В вопросе *are* ставим перед you: *are you doing*."
        }
       ]
      },
      {
       "who": 1,
       "t": "We usually ___ it at home, but this year we're going to my grandma's in Kazan.",
       "opts": [
        {
         "t": "celebrate",
         "ok": true,
         "why": "*usually* — обычно: Present Simple, *celebrate*."
        },
        {
         "t": "are celebrating",
         "why": "*usually* — обычно, каждый год: Present Simple, *celebrate*."
        },
        {
         "t": "celebrates",
         "why": "*We* — без -s: *celebrate*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! How are you getting there?"
      },
      {
       "who": 1,
       "t": "By train. It ___ at 8 pm on the 30th.",
       "opts": [
        {
         "t": "leaves",
         "ok": true,
         "why": "Поезд — по расписанию: Present Simple, *leaves*."
        },
        {
         "t": "is leaving",
         "why": "Время отправления поезда — расписание, а не наша договорённость: *leaves*."
        },
        {
         "t": "leave",
         "why": "*It* (поезд) — нужно окончание -s: *leaves*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Have a great time!"
      }
     ],
     "why": "План на этот Новый год — Present Continuous; что обычно — Present Simple; поезд по расписанию — Present Simple.",
     "retry": {
      "names": [
       "Mia",
       "Jack"
      ],
      "scene": "Мия и Джек обсуждают поход на рок-фестиваль.",
      "lines": [
       {
        "who": 0,
        "t": "Jack, ___ to the rock festival on Saturday?",
        "opts": [
         {
          "t": "are you going",
          "ok": true,
          "why": "Спрашиваем о плане на эту субботу — Present Continuous: *are you going*."
         },
         {
          "t": "do you go",
          "why": "*do you go* — «ты вообще ходишь туда?». А спрашивают о плане на субботу: *are you going*."
         },
         {
          "t": "you are going",
          "why": "В вопросе *are* ставим перед you: *are you going*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! I never ___ it. This year my favourite band is playing!",
        "opts": [
         {
          "t": "miss",
          "ok": true,
          "why": "*never* — никогда, это привычка: Present Simple, *miss*."
         },
         {
          "t": "am missing",
          "why": "*never* — привычка: Present Simple, *never miss*."
         },
         {
          "t": "misses",
          "why": "*I* — без -s: *miss*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! What time does it start?"
       },
       {
        "who": 1,
        "t": "The gates ___ at noon, so let's meet at the bus stop at eleven.",
        "opts": [
         {
          "t": "open",
          "ok": true,
          "why": "Время по программе фестиваля — расписание: Present Simple, *open*."
         },
         {
          "t": "are opening",
          "why": "Время по программе — расписание, а не наша договорённость: *open*."
         },
         {
          "t": "opens",
          "why": "*The gates* — их много (they): без -s, *open*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Deal! See you there!"
       }
      ],
      "why": "План на субботу — Present Continuous; привычка (never) — Present Simple; ворота по программе — Present Simple."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Постоянно и временно",
   "hint": "Present Simple — глагол без am / is / are: *lives, works, have*. *is staying, is helping* — Present Continuous, временно.",
   "items": [
    {
     "task": "Нажми на все глаголы в Present Simple — то, что постоянно или регулярно.",
     "text": "My cousin Lily lives in Moscow, but at the moment she is staying with us. She works as a nurse. This week she is helping Mum with the wedding preparations. We always have fun together!",
     "ok": [
      3,
      16,
      32
     ],
     "notes": {
      "12": "*is staying … at the moment* — временно: Present Continuous.",
      "24": "*This week … is helping* — временно: Present Continuous."
     },
     "why": "Present Simple — постоянно и регулярно: *lives*, *works*, *have*. А *is staying*, *is helping* — временно, Present Continuous.",
     "retry": {
      "task": "Нажми на все глаголы в Present Simple — то, что постоянно или регулярно.",
      "text": "My best friend Sam usually spends Christmas in London. This year he is celebrating with us! Right now he is decorating the tree with my dad. Sam loves Christmas and always sings carols.",
      "ok": [
       5,
       27,
       31
      ],
      "notes": {
       "13": "*This year … is celebrating* — временно, только в этом году: Present Continuous.",
       "20": "*Right now … is decorating* — прямо сейчас: Present Continuous."
      },
      "why": "Present Simple — постоянно и регулярно: *spends*, *loves*, *sings*. А *is celebrating*, *is decorating* — Present Continuous."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини предложение с его значением.",
   "hint": "Смотри на форму и слова-подсказки: *every Sunday, at 7* — Simple; *now, these days, tomorrow* — Continuous.",
   "items": [
    {
     "pairs": [
      {
       "l": "She speaks three languages.",
       "r": "постоянно",
       "why": "Present Simple — то, что верно всегда."
      },
      {
       "l": "She's speaking French now.",
       "r": "прямо сейчас",
       "why": "*now* — Present Continuous: в эту минуту."
      },
      {
       "l": "The concert starts at 7.",
       "r": "расписание",
       "why": "Время концерта — расписание: Present Simple."
      },
      {
       "l": "We're meeting at 6 tomorrow.",
       "r": "договорились",
       "why": "Договорились о встрече — Present Continuous."
      },
      {
       "l": "These days he's training hard.",
       "r": "в этот период",
       "why": "*These days* — Present Continuous: в этот период."
      },
      {
       "l": "He trains every Sunday.",
       "r": "регулярно",
       "why": "*every Sunday* — Present Simple: регулярно."
      }
     ],
     "why": "Present Simple: постоянно, регулярно, расписание. Present Continuous: сейчас, в этот период, договорились.",
     "retry": {
      "pairs": [
       {
        "l": "My grandparents live in Spain.",
        "r": "постоянно",
        "why": "Present Simple — постоянно живут там."
       },
       {
        "l": "Look! Grandpa is dancing!",
        "r": "прямо сейчас",
        "why": "*Look!* — Present Continuous: в эту минуту."
       },
       {
        "l": "The plane takes off at 10 am.",
        "r": "расписание",
        "why": "Время вылета — расписание: Present Simple."
       },
       {
        "l": "I'm seeing the dentist on Friday.",
        "r": "договорились",
        "why": "Записались к врачу — договорённость: Present Continuous."
       },
       {
        "l": "Nowadays I'm reading a lot.",
        "r": "в этот период",
        "why": "*Nowadays* — Present Continuous: в этот период."
       },
       {
        "l": "I read before bed every night.",
        "r": "регулярно",
        "why": "*every night* — Present Simple: регулярно."
       }
      ],
      "why": "Present Simple: постоянно, регулярно, расписание. Present Continuous: сейчас, в этот период, договорились."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильную форму (можно двумя словами).",
   "hint": "*usually, every day* — Present Simple. *this week, now, these days* — Present Continuous (am / is / are + -ing).",
   "items": [
    {
     "s": "I usually getting up at 7 on school days.",
     "bad": 2,
     "fix": [
      "get"
     ],
     "why": "*usually* — регулярно: Present Simple, *I usually get up*.",
     "wrong": [
      {
       "a": [
        "gets"
       ],
       "why": "*I* — без -s: *I usually get up*."
      },
      {
       "a": [
        "am getting"
       ],
       "why": "*usually* — регулярно, это Present Simple: *I usually get up*."
      }
     ],
     "pick": {
      "1": "*usually* на месте — это подсказка: регулярно, Present Simple. Ошибка в глаголе."
     },
     "retry": {
      "s": "My uncle works in a bank, but this week he works at the Christmas fair.",
      "bad": 10,
      "fix": [
       "is working"
      ],
      "why": "*this week* — временно: Present Continuous, *he is working*.",
      "wrong": [
       {
        "a": [
         "working"
        ],
        "why": "Пропущено *is*: he is working."
       }
      ],
      "pick": {
       "2": "Первое *works* верное: в банке он работает постоянно — Present Simple. Ошибка во втором глаголе."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Расписание (поезд, фильм, музей) — Present Simple. Сами договорились — Present Continuous.",
   "items": [
    {
     "q": "Четыре предложения — договорённости. Какое предложение — расписание?",
     "cards": [
      {
       "t": "The bus leaves at 7.30.",
       "ok": true,
       "why": "Автобус ходит по расписанию — Present Simple. Это предложение лишнее."
      },
      {
       "t": "I'm meeting Sara tonight.",
       "why": "Сами договорились о встрече — Present Continuous."
      },
      {
       "t": "We're having a picnic on Sunday.",
       "why": "Пикник запланирован — Present Continuous."
      },
      {
       "t": "My uncle is arriving tomorrow.",
       "why": "Приезд договорён — Present Continuous."
      },
      {
       "t": "They're getting married in June.",
       "why": "Свадьба назначена — Present Continuous."
      }
     ],
     "retry": {
      "q": "Четыре предложения — расписание. Какое предложение — договорённость?",
      "cards": [
       {
        "t": "We're visiting the museum on Friday.",
        "ok": true,
        "why": "Сами решили пойти в музей — договорённость, Present Continuous. Это предложение лишнее."
       },
       {
        "t": "The film starts at 8 pm.",
        "why": "Начало фильма — расписание, Present Simple."
       },
       {
        "t": "The museum opens at 10.",
        "why": "Музей открывается по расписанию — Present Simple."
       },
       {
        "t": "The train leaves at noon.",
        "why": "Поезд — по расписанию, Present Simple."
       },
       {
        "t": "The concert finishes at 11.",
        "why": "Конец концерта — по программе, Present Simple."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли выбрано время?",
   "hint": "Всегда, обычно, расписание — Present Simple. Сейчас, временно, договорились — Present Continuous.",
   "items": [
    {
     "q": "Правильно ли выбрано время?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I'm usually getting up at 7.",
       "ok": false,
       "why": "*usually* — регулярно: *I usually get up at 7.*",
       "brief": "Нужно I usually get up."
      },
      {
       "s": "Look! It's snowing!",
       "ok": true,
       "why": "Всё верно: *Look!* — прямо сейчас, Present Continuous.",
       "brief": "Сейчас — is snowing."
      },
      {
       "s": "My grandparents live in a small village.",
       "ok": true,
       "why": "Всё верно: живут там постоянно — Present Simple.",
       "brief": "Постоянно — live."
      },
      {
       "s": "Right now my dad cooks dinner.",
       "ok": false,
       "why": "*Right now* — Present Continuous: *my dad is cooking dinner*.",
       "brief": "Нужно is cooking."
      },
      {
       "s": "The plane takes off at 9 tomorrow.",
       "ok": true,
       "why": "Всё верно: вылет по расписанию — Present Simple.",
       "brief": "Расписание — takes off."
      }
     ],
     "why": "Обычно, постоянно, расписание — Present Simple. Сейчас — Present Continuous.",
     "retry": {
      "q": "Правильно ли выбрано время?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Listen! Somebody sings in the garden.",
        "ok": false,
        "why": "*Listen!* — прямо сейчас: *Somebody is singing*.",
        "brief": "Нужно is singing."
       },
       {
        "s": "My sister works at a hotel.",
        "ok": true,
        "why": "Всё верно: постоянная работа — Present Simple.",
        "brief": "Постоянно — works."
       },
       {
        "s": "We're having a barbecue on Sunday.",
        "ok": true,
        "why": "Всё верно: договорились — Present Continuous.",
        "brief": "Договорились — are having."
       },
       {
        "s": "The museum is opening at 10 every day.",
        "ok": false,
        "why": "Расписание, каждый день: *The museum opens at 10*.",
        "brief": "Нужно opens."
       },
       {
        "s": "These days I'm learning to cook.",
        "ok": true,
        "why": "Всё верно: *These days* — в этот период, Present Continuous.",
        "brief": "В этот период — am learning."
       }
      ],
      "why": "Постоянно, регулярно, расписание — Present Simple. Сейчас, в этот период, договорились — Present Continuous."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Обычно — Present Simple (he / she + V-s). Сегодня, в этом году — Present Continuous (is / are + V-ing).",
   "items": [
    {
     "ru": "Обычно Том носит джинсы, но сегодня на нём костюм.",
     "words": [
      "Tom",
      "usually",
      "wears",
      "jeans,",
      "but",
      "today",
      "he",
      "is",
      "wearing",
      "a",
      "suit"
     ],
     "extra": [
      "wear"
     ],
     "answer": "Tom usually wears jeans, but today he is wearing a suit.",
     "alt": [
      "Usually Tom wears jeans, but today he is wearing a suit.",
      "Tom usually wears jeans, but he is wearing a suit today."
     ],
     "why": "*usually* — Present Simple (*wears*), *today* — Present Continuous (*is wearing*).",
     "extraWhy": {
      "wear": "*Tom* — он: в Present Simple нужно *wears*."
     },
     "wrong": [
      {
       "a": "Tom usually is wearing jeans, but today he wears a suit.",
       "why": "Наоборот: обычно — *wears*, а сегодня — *is wearing*."
      }
     ],
     "other": "Начни с Tom usually wears jeans, потом but today he is + -ing.",
     "retry": {
      "ru": "Обычно мы встречаем Новый год дома, но в этом году празднуем в горах.",
      "words": [
       "we",
       "usually",
       "celebrate",
       "New",
       "Year",
       "at",
       "home,",
       "but",
       "this",
       "year",
       "we",
       "are",
       "celebrating",
       "in",
       "the",
       "mountains"
      ],
      "extra": [
       "celebrates"
      ],
      "answer": "We usually celebrate New Year at home, but this year we are celebrating in the mountains.",
      "alt": [
       "Usually we celebrate New Year at home, but this year we are celebrating in the mountains.",
       "We usually celebrate New Year at home, but we are celebrating in the mountains this year."
      ],
      "why": "*usually* — Present Simple (*celebrate*), *this year* — временно, Present Continuous (*are celebrating*).",
      "extraWhy": {
       "celebrates": "*We* — без -s: *celebrate*."
      },
      "wrong": [
       {
        "a": "We usually are celebrating New Year at home, but this year we celebrate in the mountains.",
        "why": "Наоборот: обычно — *celebrate*, а в этом году — *are celebrating*."
       }
      ],
      "other": "Начни с We usually celebrate…, потом but this year we are + -ing."
     }
    }
   ]
  }
 ]
};
