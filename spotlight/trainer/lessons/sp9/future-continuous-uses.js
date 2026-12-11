/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-future-continuous-uses",
 "grade": 9,
 "group": "10+",
 "module": "Module 4 · Technology",
 "topic": "Future Continuous",
 "title": "Will you be using…? Вежливые вопросы и планы",
 "memo": {
  "rule": "*Future Continuous* (will be + V-ing) — не только «буду в процессе». Ещё два значения: *вежливо узнать о чужих планах* и сказать, что что-то *и так случится* — по плану или как обычно.",
  "table": {
   "head": [
    "",
    "Пример",
    "Зачем так"
   ],
   "rows": [
    [
     "Вежливый вопрос",
     "{b:Will} you {b:be using} the printer later?\nТебе потом будет нужен принтер?",
     "узнать планы — часто перед просьбой"
    ],
    [
     "Сравни",
     "{o:Will} you {o:lend} me your printer?\nОдолжишь мне принтер?",
     "прямая просьба — звучит настойчивее"
    ],
    [
     "По плану, как обычно",
     "I{b:'ll be seeing} Tom at school tomorrow.\nЯ завтра (и так) увижу Тома в школе.",
     "это и так случится, мы не решаем сейчас"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Will you using the laptop tonight?",
    "good": "Will you be using the laptop tonight?",
    "why": "Не пропускай *be*."
   },
   {
    "bad": "Will you be use the car tomorrow?",
    "good": "Will you be using the car tomorrow?",
    "why": "После *be* — глагол с *-ing*."
   },
   {
    "bad": "Will be you going to town?",
    "good": "Will you be going to town?",
    "why": "Порядок: *Will* + кто + *be* + V-ing?"
   }
  ],
  "remember": "{b:Will you be + V-ing…?} — мягко узнать планы: «Ты не будешь…? Тебе не понадобится…?» {b:I'll be + V-ing} — «я и так / как обычно буду…».",
  "note": "Часто с *anyway* («всё равно»): I'll be passing the shop anyway — I can buy some milk. -ing: use → u*sing*, get → ge*tting*.",
  "examples": [
   {
    "en": "Will you be using your laptop this evening? Mine is broken.",
    "ru": "Тебе сегодня вечером будет нужен ноутбук? Мой сломался."
   },
   {
    "en": "Will you be going to the shop later? Could you get me some batteries?",
    "ru": "Ты потом пойдёшь в магазин? Можешь купить мне батарейки?"
   },
   {
    "en": "Don't worry, I'll be seeing Kate at school tomorrow anyway — I'll give her the charger.",
    "ru": "Не волнуйся, я завтра всё равно увижу Кейт в школе — отдам ей зарядку."
   },
   {
    "en": "The new smartphone will be going on sale next month.",
    "ru": "Новый смартфон поступит в продажу в следующем месяце."
   },
   {
    "en": "Our class will be visiting the science museum on Friday.",
    "ru": "В пятницу наш класс идёт в научный музей (так запланировано)."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери лучший вариант",
   "hint": "Вежливо узнать планы — *Will you be + V-ing…?* «И так случится, по плану» — *will be + V-ing*. Не забывай *be* и *-ing*.",
   "items": [
    {
     "q": "Ты хочешь взять планшет сестры, но не хочешь показаться грубым. Что спросишь?",
     "opts": [
      {
       "t": "Will you be using your tablet this evening?",
       "ok": true,
       "why": "Вежливый вопрос о планах: «Тебе вечером не нужен планшет?» — *Will you be using…?*"
      },
      {
       "t": "Will you using your tablet this evening?",
       "why": "Пропущено *be*: Will you *be* using…?"
      },
      {
       "t": "Give me your tablet this evening.",
       "why": "Это приказ — звучит грубо. Вежливо: *Will you be using your tablet this evening?*"
      }
     ],
     "retry": {
      "q": "Ты надеешься, что папа подвезёт тебя в город. Как вежливо спросить о его планах?",
      "opts": [
       {
        "t": "Will you be driving into town today, Dad?",
        "ok": true,
        "why": "Вежливый вопрос о планах: «Ты сегодня поедешь в город?» — *Will you be driving…?*"
       },
       {
        "t": "Will you be drive into town today, Dad?",
        "why": "После *be* — глагол с -ing: be *driving*."
       },
       {
        "t": "Drive me into town today, Dad.",
        "why": "Это приказ — звучит грубо. Вежливо: *Will you be driving into town today?*"
       }
      ]
     }
    },
    {
     "q": "Don't worry about the book. I ___ Mr Brown at the library tomorrow anyway, so I'll give it back to him.",
     "opts": [
      {
       "t": "will be seeing",
       "ok": true,
       "why": "«Я и так завтра увижу» — это случится в любом случае: *will be seeing*."
      },
      {
       "t": "will be see",
       "why": "После *be* — глагол с -ing: will be *seeing*."
      },
      {
       "t": "will have seen",
       "why": "*will have seen* — «уже увижу к какому-то моменту» (Future Perfect). Здесь «всё равно увижу завтра»: *will be seeing*."
      }
     ],
     "retry": {
      "q": "I can post your letter. I ___ past the post office on my way to school anyway.",
      "opts": [
       {
        "t": "will be going",
        "ok": true,
        "why": "«Я и так буду проходить мимо» — это случится в любом случае: *will be going*."
       },
       {
        "t": "will be go",
        "why": "После *be* — глагол с -ing: will be *going*."
       },
       {
        "t": "will have gone",
        "why": "*will have gone* — «уже уйду к какому-то моменту» (Future Perfect). Здесь «всё равно пойду мимо»: *will be going*."
       }
      ]
     }
    },
    {
     "q": "The new games console ___ on sale in all shops next Friday.",
     "opts": [
      {
       "t": "will be going",
       "ok": true,
       "why": "Так запланировано: консоль поступит в продажу — *will be going* on sale."
      },
      {
       "t": "will going",
       "why": "Пропущено *be*: will *be* going."
      },
      {
       "t": "will be go",
       "why": "После *be* — глагол с -ing: will be *going*."
      }
     ],
     "retry": {
      "q": "Our class ___ the robot factory on Thursday — it's in the school plan.",
      "opts": [
       {
        "t": "will be visiting",
        "ok": true,
        "why": "Так запланировано (в школьном плане): *will be visiting*."
       },
       {
        "t": "will visiting",
        "why": "Пропущено *be*: will *be* visiting."
       },
       {
        "t": "will be visit",
        "why": "После *be* — глагол с -ing: will be *visiting*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши Future Continuous",
   "say": "Поставь глагол из скобок в Future Continuous.",
   "hint": "Вопрос: *Will you be + V-ing…?* — в пропуск идёт be + V-ing. Утверждение: *will be + V-ing* ('ll be + V-ing).",
   "items": [
    {
     "q": "Will you ___ (use) the printer this afternoon? I need to print my project.",
     "answers": [
      "be using"
     ],
     "why": "Вежливый вопрос о планах: Will you *be using*…?",
     "wrong": [
      {
       "a": [
        "use"
       ],
       "why": "*Will you use…?* звучит как прямая просьба или вопрос о решении. Вежливо узнать планы — *Will you be using…?*"
      },
      {
       "a": [
        "using"
       ],
       "why": "Пропущено *be*: Will you *be using*…?"
      },
      {
       "a": [
        "be use"
       ],
       "why": "После *be* — глагол с -ing: be *using*."
      }
     ],
     "other": "Нужна форма Future Continuous: *will be* + глагол с *-ing*.",
     "retry": {
      "q": "Will you ___ (go) past the shop later? We need some milk.",
      "answers": [
       "be going"
      ],
      "why": "Вежливый вопрос о планах: Will you *be going*…?",
      "wrong": [
       {
        "a": [
         "go"
        ],
        "why": "*Will you go…?* звучит как просьба «Сходишь?». Вежливо узнать планы — *Will you be going…?*"
       },
       {
        "a": [
         "going"
        ],
        "why": "Пропущено *be*: Will you *be going*…?"
       },
       {
        "a": [
         "be go"
        ],
        "why": "После *be* — глагол с -ing: be *going*."
       }
      ],
      "other": "Нужна форма Future Continuous: *will be* + глагол с *-ing*."
     }
    },
    {
     "q": "Don't buy a new charger. I ___ (see) Tom tomorrow anyway — he's got a spare one.",
     "answers": [
      "will be seeing",
      "'ll be seeing"
     ],
     "why": "«Я и так завтра увижу Тома» — по плану, в любом случае: *will be seeing*.",
     "wrong": [
      {
       "a": [
        "will see",
        "'ll see"
       ],
       "why": "Так тоже скажут, но в задании нужно Future Continuous: *will be seeing* — «я всё равно увижу»."
      },
      {
       "a": [
        "will be see",
        "'ll be see"
       ],
       "why": "После *be* — глагол с -ing: *seeing*."
      },
      {
       "a": [
        "will seeing",
        "'ll seeing"
       ],
       "why": "Пропущено *be*: will *be* seeing."
      }
     ],
     "other": "Нужна форма Future Continuous: *will be* + глагол с *-ing*.",
     "retry": {
      "q": "You don't need to call Grandma. We ___ (visit) her on Sunday anyway, as usual.",
      "answers": [
       "will be visiting",
       "'ll be visiting"
      ],
      "why": "«Мы и так, как обычно, будем у неё в воскресенье»: *will be visiting*.",
      "wrong": [
       {
        "a": [
         "will visit",
         "'ll visit"
        ],
        "why": "Так тоже скажут, но в задании нужно Future Continuous: *will be visiting* — «как обычно, и так поедем»."
       },
       {
        "a": [
         "will be visit",
         "'ll be visit"
        ],
        "why": "После *be* — глагол с -ing: *visiting*."
       },
       {
        "a": [
         "will visiting",
         "'ll visiting"
        ],
        "why": "Пропущено *be*: will *be* visiting."
       }
      ],
      "other": "Нужна форма Future Continuous: *will be* + глагол с *-ing*."
     }
    },
    {
     "q": "Sorry, I can't lend you my camera on Saturday. I ___ (take) photos at my cousin's wedding.",
     "answers": [
      "will be taking",
      "'ll be taking"
     ],
     "why": "Так запланировано — в субботу буду фотографировать на свадьбе: *will be taking*.",
     "wrong": [
      {
       "a": [
        "will take",
        "'ll take"
       ],
       "why": "Это план, о котором уже договорились: Future Continuous — *will be taking*."
      },
      {
       "a": [
        "will be take",
        "'ll be take"
       ],
       "why": "После *be* — глагол с -ing: *taking* (take → taking, e уходит)."
      },
      {
       "a": [
        "will be takeing",
        "'ll be takeing"
       ],
       "why": "take → *taking*: немое e уходит."
      }
     ],
     "other": "Нужна форма Future Continuous: *will be* + глагол с *-ing*.",
     "retry": {
      "q": "Sorry, you can't borrow my laptop tomorrow. I ___ (do) an online course all day.",
      "answers": [
       "will be doing",
       "'ll be doing"
      ],
      "why": "Так запланировано — завтра весь день онлайн-курс: *will be doing*.",
      "wrong": [
       {
        "a": [
         "will do",
         "'ll do"
        ],
        "why": "Это план, о котором уже договорились: Future Continuous — *will be doing*."
       },
       {
        "a": [
         "will be do",
         "'ll be do"
        ],
        "why": "После *be* — глагол с -ing: *doing*."
       },
       {
        "a": [
         "will doing",
         "'ll doing"
        ],
        "why": "Пропущено *be*: will *be* doing."
       }
      ],
      "other": "Нужна форма Future Continuous: *will be* + глагол с *-ing*."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос — ответ",
   "say": "Подбери ответ к каждому вежливому вопросу.",
   "hint": "Читай вопрос целиком: о каком плане спрашивают? Ответ должен подходить по смыслу.",
   "items": [
    {
     "pairs": [
      {
       "l": "Will you be using the computer tonight?",
       "r": "No, I won't. You can have it.",
       "why": "Спрашивают, нужен ли компьютер, — ответ: «Нет, бери»."
      },
      {
       "l": "Will you be going to the shops later?",
       "r": "Yes, I will. Do you need anything?",
       "why": "Спрашивают о походе в магазин — ответ: «Да, тебе что-нибудь купить?»"
      },
      {
       "l": "Will you be coming to the robotics club on Friday?",
       "r": "Of course! I never miss a club meeting.",
       "why": "Спрашивают про кружок — ответ: «Конечно, я никогда не пропускаю занятия кружка»."
      },
      {
       "l": "Will you be watching the match tonight?",
       "r": "Yes, at Max's house. Come with us!",
       "why": "Спрашивают про матч — ответ: «Да, у Макса. Пойдём с нами!»"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Will you be using your bike tomorrow?",
        "r": "No, I won't. Take it!",
        "why": "Спрашивают, нужен ли велосипед, — ответ: «Нет, бери!»"
       },
       {
        "l": "Will you be staying at school after lessons?",
        "r": "Yes, I've got a coding club.",
        "why": "Спрашивают, останешься ли в школе, — ответ: «Да, у меня кружок программирования»."
       },
       {
        "l": "Will you be passing the chemist's?",
        "r": "Yes, I will. What do you need?",
        "why": "Спрашивают, пойдёшь ли мимо аптеки, — ответ: «Да, что тебе нужно?»"
       },
       {
        "l": "Will you be playing online tonight?",
        "r": "Yes, join me at eight!",
        "why": "Спрашивают про онлайн-игру — ответ: «Да, присоединяйся в восемь!»"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Что значит will be + V-ing?",
   "say": "Везде Future Continuous. Разложи предложения по значению.",
   "hint": "Точный момент (this time tomorrow, at 8 pm) — процесс. Вопрос *Will you be…?* — вежливо узнаём планы. «Anyway, as usual, по плану» — так и будет.",
   "items": [
    {
     "cols": [
      "В процессе в момент",
      "Вежливый вопрос о планах",
      "Так и будет (по плану, как обычно)"
     ],
     "why": "Момент — процесс; Will you be…? — вежливый вопрос; anyway / as usual / план — так и будет.",
     "cards": [
      {
       "t": "This time tomorrow I'll be flying to Rome.",
       "c": 0,
       "why": "*This time tomorrow* — точный момент, действие будет идти."
      },
      {
       "t": "Will you be using the printer after lunch?",
       "c": 1,
       "why": "Мягко узнаём планы — вдруг можно взять принтер."
      },
      {
       "t": "I'll be seeing Tom at training anyway, so I'll tell him.",
       "c": 2,
       "why": "*anyway* — «я и так его увижу»."
      },
      {
       "t": "At 8 pm we'll be watching the final.",
       "c": 0,
       "why": "*At 8 pm* — точный момент, действие будет идти."
      },
      {
       "t": "Will you be going past the post office?",
       "c": 1,
       "why": "Мягко узнаём планы — вдруг можно попросить отправить письмо."
      },
      {
       "t": "The school bus will be leaving at 7:30 as usual.",
       "c": 2,
       "why": "*as usual* — как обычно, так и будет."
      }
     ],
     "retry": {
      "cols": [
       "В процессе в момент",
       "Вежливый вопрос о планах",
       "Так и будет (по плану, как обычно)"
      ],
      "why": "Момент — процесс; Will you be…? — вежливый вопрос; anyway / as usual / план — так и будет.",
      "cards": [
       {
        "t": "At noon tomorrow I'll be sitting my exam.",
        "c": 0,
        "why": "*At noon tomorrow* — точный момент, действие будет идти."
       },
       {
        "t": "Will you be working late tonight, Mum?",
        "c": 1,
        "why": "Мягко узнаём планы мамы."
       },
       {
        "t": "We'll be visiting Grandma on Sunday, like every week.",
        "c": 2,
        "why": "*like every week* — как обычно, так и будет."
       },
       {
        "t": "This time next week we'll be lying on the beach.",
        "c": 0,
        "why": "*This time next week* — точный момент, действие будет идти."
       },
       {
        "t": "Will you be staying for dinner?",
        "c": 1,
        "why": "Мягко узнаём планы гостя."
       },
       {
        "t": "The new model will be going on sale in March, as planned.",
        "c": 2,
        "why": "*as planned* — по плану, так и будет."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Одолжишь камеру?",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "Вежливо узнать планы — *Will you be + V-ing…?* «По плану, и так» — *will be + V-ing*. Везде нужны и *be*, и *-ing*.",
   "items": [
    {
     "names": [
      "Nick",
      "Sophie"
     ],
     "scene": "Ник хочет взять у Софи фотоаппарат для экскурсии.",
     "lines": [
      {
       "who": 0,
       "t": "Sophie, ___ your camera on Saturday?",
       "opts": [
        {
         "t": "will you be using",
         "ok": true,
         "why": "Вежливо узнаём планы: *will you be using*…?"
        },
        {
         "t": "will you using",
         "why": "Пропущено *be*: will you *be* using?"
        },
        {
         "t": "will you be use",
         "why": "После *be* — глагол с -ing: be *using*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, I won't. Why?"
      },
      {
       "who": 0,
       "t": "Our class ___ the science park on Saturday, and I want to take photos.",
       "opts": [
        {
         "t": "will be visiting",
         "ok": true,
         "why": "Экскурсия запланирована: *will be visiting*."
        },
        {
         "t": "will be visit",
         "why": "После *be* — глагол с -ing: *visiting*."
        },
        {
         "t": "will visiting",
         "why": "Пропущено *be*: will *be* visiting."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK! I ___ you at school tomorrow anyway, so I'll bring it.",
       "opts": [
        {
         "t": "will be seeing",
         "ok": true,
         "why": "*anyway* — «и так увижу»: *will be seeing*."
        },
        {
         "t": "will be see",
         "why": "После *be* — глагол с -ing: *seeing*."
        },
        {
         "t": "will have seen",
         "why": "*will have seen* — «уже увижу к моменту» (Future Perfect). Здесь «и так увижу завтра»: *will be seeing*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Thanks a lot!"
      }
     ],
     "why": "Will you be using…? — вежливый вопрос о планах; will be visiting — по плану; will be seeing … anyway — и так случится.",
     "retry": {
      "names": [
       "Ella",
       "Dad"
      ],
      "scene": "Элле нужно в кино, и она надеется, что папа её подвезёт.",
      "lines": [
       {
        "who": 0,
        "t": "Dad, ___ into town this afternoon?",
        "opts": [
         {
          "t": "will you be driving",
          "ok": true,
          "why": "Вежливо узнаём планы: *will you be driving*…?"
         },
         {
          "t": "will you driving",
          "why": "Пропущено *be*: will you *be* driving?"
         },
         {
          "t": "will you be drive",
          "why": "После *be* — глагол с -ing: be *driving*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes. I ___ to the bank anyway.",
        "opts": [
         {
          "t": "will be going",
          "ok": true,
          "why": "*anyway* — «я и так поеду»: *will be going*."
         },
         {
          "t": "will going",
          "why": "Пропущено *be*: will *be* going."
         },
         {
          "t": "will be go",
          "why": "После *be* — глагол с -ing: *going*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! ___ near the cinema? I'm meeting Kate there at four.",
        "opts": [
         {
          "t": "Will you be passing",
          "ok": true,
          "why": "Вежливо узнаём планы: *Will you be passing*…?"
         },
         {
          "t": "Will you passing",
          "why": "Пропущено *be*: Will you *be* passing?"
         },
         {
          "t": "Will you be pass",
          "why": "После *be* — глагол с -ing: be *passing*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, it's on my way. Be ready at half past three."
       }
      ],
      "why": "Will you be driving / passing…? — вежливые вопросы о планах; will be going … anyway — и так случится."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Спроси вежливее",
   "say": "Перепиши вопрос в Future Continuous, чтобы он звучал мягче.",
   "hint": "Схема: *Will* + кто + *be* + V-ing + остальное? going to и are / is уходят.",
   "items": [
    {
     "src": "Are you going to use the scanner today?",
     "task": "Спроси с *Will you be…?*",
     "answers": [
      "Will you be using the scanner today?"
     ],
     "why": "Вежливый вопрос о планах: *Will you be using…?*",
     "wrong": [
      {
       "a": [
        "Will you using the scanner today?"
       ],
       "why": "Пропущено *be*: Will you *be* using…?"
      },
      {
       "a": [
        "Will you be use the scanner today?"
       ],
       "why": "После *be* — глагол с -ing: *using*."
      },
      {
       "a": [
        "Will be you using the scanner today?"
       ],
       "why": "Порядок: Will + *you* + be + V-ing."
      }
     ],
     "other": "Схема: Will you be using the scanner today?",
     "retry": {
      "src": "Are you going to drive to the airport tomorrow?",
      "task": "Спроси с *Will you be…?*",
      "answers": [
       "Will you be driving to the airport tomorrow?"
      ],
      "why": "Вежливый вопрос о планах: *Will you be driving…?*",
      "wrong": [
       {
        "a": [
         "Will you driving to the airport tomorrow?"
        ],
        "why": "Пропущено *be*: Will you *be* driving…?"
       },
       {
        "a": [
         "Will you be drive to the airport tomorrow?"
        ],
        "why": "После *be* — глагол с -ing: *driving*."
       },
       {
        "a": [
         "Will be you driving to the airport tomorrow?"
        ],
        "why": "Порядок: Will + *you* + be + V-ing."
       }
      ],
      "other": "Схема: Will you be driving to the airport tomorrow?"
     }
    },
    {
     "src": "Is your brother going to play online this evening?",
     "task": "Спроси с *Will…be…?*",
     "answers": [
      "Will your brother be playing online this evening?"
     ],
     "why": "Вежливый вопрос о чужих планах: *Will your brother be playing…?*",
     "wrong": [
      {
       "a": [
        "Will be your brother playing online this evening?"
       ],
       "why": "*be* стоит после «кто»: Will *your brother be* playing…?"
      },
      {
       "a": [
        "Will your brother playing online this evening?"
       ],
       "why": "Пропущено *be*: Will your brother *be* playing…?"
      },
      {
       "a": [
        "Will your brother be play online this evening?"
       ],
       "why": "После *be* — глагол с -ing: *playing*."
      }
     ],
     "other": "Схема: Will your brother be playing online this evening?",
     "retry": {
      "src": "Is your mum going to work late tonight?",
      "task": "Спроси с *Will…be…?*",
      "answers": [
       "Will your mum be working late tonight?"
      ],
      "why": "Вежливый вопрос о чужих планах: *Will your mum be working…?*",
      "wrong": [
       {
        "a": [
         "Will be your mum working late tonight?"
        ],
        "why": "*be* стоит после «кто»: Will *your mum be* working…?"
       },
       {
        "a": [
         "Will your mum working late tonight?"
        ],
        "why": "Пропущено *be*: Will your mum *be* working…?"
       },
       {
        "a": [
         "Will your mum be work late tonight?"
        ],
        "why": "После *be* — глагол с -ing: *working*."
       }
      ],
      "other": "Схема: Will your mum be working late tonight?"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Проверь форму: Will + кто + be + V-ing? И смысл: вежливо узнаём планы или говорим, что и так случится.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Will you be using your headphones tonight? Mine are broken.",
       "ok": true,
       "why": "Всё верно: вежливый вопрос о планах — *Will you be using…?*",
       "brief": "Will you be + V-ing?"
      },
      {
       "s": "Will you using the scanner later?",
       "ok": false,
       "why": "Пропущено *be*: Will you *be* using…?",
       "brief": "Нужно be: Will you be using?"
      },
      {
       "s": "I'll be seeing Ann at school tomorrow anyway, so I can give her your note.",
       "ok": true,
       "why": "Всё верно: *anyway* — «и так увижу»: I'll be seeing.",
       "brief": "И так случится — will be + V-ing."
      },
      {
       "s": "Will be you going to the shop later?",
       "ok": false,
       "why": "Порядок: Will + *you* + be + V-ing: Will you be going…?",
       "brief": "Will you be going?"
      },
      {
       "s": "Our class will be visiting the IT museum on Monday, as planned.",
       "ok": true,
       "why": "Всё верно: по плану — *will be visiting*.",
       "brief": "По плану — will be + V-ing."
      }
     ],
     "why": "Форма — will be + V-ing, в вопросе: Will + кто + be + V-ing? Значения: вежливый вопрос о планах; «и так случится, по плану».",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Will you be going to the library this afternoon?",
        "ok": true,
        "why": "Всё верно: вежливый вопрос о планах.",
        "brief": "Will you be + V-ing?"
       },
       {
        "s": "Will you be use your bike tomorrow?",
        "ok": false,
        "why": "После *be* — глагол с -ing: be *using*.",
        "brief": "be using."
       },
       {
        "s": "Don't worry, I'll be passing your house anyway.",
        "ok": true,
        "why": "Всё верно: *anyway* — «и так буду проходить мимо».",
        "brief": "И так случится — will be + V-ing."
       },
       {
        "s": "Will your sister be watching TV tonight? I want to play a video game.",
        "ok": true,
        "why": "Всё верно: вежливо узнаём планы сестры: Will your sister be watching…?",
        "brief": "Will + кто + be + V-ing?"
       },
       {
        "s": "The new phone will be come out next month.",
        "ok": false,
        "why": "После *be* — глагол с -ing: will be *coming* out.",
        "brief": "will be coming."
       }
      ],
      "why": "Форма — will be + V-ing, в вопросе: Will + кто + be + V-ing? Значения: вежливый вопрос о планах; «и так случится, по плану»."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*Will you be + V-ing…?* — мягко узнаём планы. *Will you + V…?* — прямо просим. Проверь и форму: be + V-ing.",
   "items": [
    {
     "q": "Какой вопрос — прямая просьба, а не вежливый вопрос о планах?",
     "cards": [
      {
       "t": "Will you lend me your phone?",
       "ok": true,
       "why": "*Will you + V?* — прямая просьба «Одолжишь?». О планах здесь не спрашивают."
      },
      {
       "t": "Will you be using your phone later?",
       "why": "*Will you be + V-ing?* — мягко узнаём планы."
      },
      {
       "t": "Will you be going out tonight?",
       "why": "*Will you be + V-ing?* — мягко узнаём планы."
      },
      {
       "t": "Will you be staying late at school?",
       "why": "*Will you be + V-ing?* — мягко узнаём планы."
      }
     ],
     "retry": {
      "q": "Какой вопрос составлен неправильно?",
      "cards": [
       {
        "t": "Will you be use the tablet?",
        "ok": true,
        "why": "После *be* нужен глагол с -ing: Will you be *using* the tablet?"
       },
       {
        "t": "Will you be using the tablet?",
        "why": "Всё верно: Will + you + be + V-ing."
       },
       {
        "t": "Will your dad be driving home?",
        "why": "Всё верно: Will + your dad + be + V-ing."
       },
       {
        "t": "Will they be coming to the party?",
        "why": "Всё верно: Will + they + be + V-ing."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Future Continuous — *will be + V-ing*. Проверь, есть ли be и стоит ли -ing.",
   "items": [
    {
     "s": "Will you using the camera tomorrow?",
     "bad": 2,
     "pick": {
      "4": "*camera* на месте. Ошибка в форме глагола."
     },
     "fix": [
      "be using"
     ],
     "why": "Пропущено *be*: Will you *be using*…?",
     "wrong": [
      {
       "a": [
        "use"
       ],
       "why": "*Will you use…?* — прямой вопрос. Вежливо: *be using*."
      }
     ],
     "retry": {
      "s": "Will your dad driving to the city on Saturday?",
      "bad": 3,
      "pick": {
       "6": "*city* на месте. Ошибка в форме глагола."
      },
      "fix": [
       "be driving"
      ],
      "why": "Пропущено *be*: Will your dad *be driving*…?",
      "wrong": [
       {
        "a": [
         "drive"
        ],
        "why": "*Will your dad drive…?* — прямой вопрос. Вежливо: *be driving*."
       }
      ]
     }
    },
    {
     "s": "I'll be pass the computer shop anyway, so I can buy you a mouse.",
     "bad": 2,
     "pick": {
      "1": "*be* на месте: will be + V-ing. Ошибка дальше."
     },
     "fix": [
      "passing"
     ],
     "why": "После *be* — глагол с -ing: *passing*.",
     "wrong": [
      {
       "a": [
        "passed"
       ],
       "why": "После *be* в Future Continuous — -ing: *passing*."
      }
     ],
     "retry": {
      "s": "We'll be visit Grandma on Sunday as usual.",
      "bad": 2,
      "pick": {
       "1": "*be* на месте: will be + V-ing. Ошибка дальше."
      },
      "fix": [
       "visiting"
      ],
      "why": "После *be* — глагол с -ing: *visiting*.",
      "wrong": [
       {
        "a": [
         "visited"
        ],
        "why": "После *be* в Future Continuous — -ing: *visiting*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Одно слово лишнее.",
   "hint": "Порядок: *Will* + кто + *be* + V-ing + остальное?",
   "items": [
    {
     "ru": "Тебе сегодня вечером будет нужен ноутбук?",
     "words": [
      "will",
      "you",
      "be",
      "using",
      "the",
      "laptop",
      "tonight"
     ],
     "extra": [
      "are"
     ],
     "answer": "Will you be using the laptop tonight?",
     "why": "Вежливый вопрос о планах: Will + you + be + using…?",
     "extraWhy": {
      "are": "*are* не нужно: в Future Continuous — *will be*."
     },
     "wrong": [
      {
       "a": "Will be you using the laptop tonight?",
       "why": "*be* стоит после you: Will you be using…?"
      }
     ],
     "other": "Начни с Will you be using…",
     "retry": {
      "ru": "Ты завтра пойдёшь в библиотеку?",
      "words": [
       "will",
       "you",
       "be",
       "going",
       "to",
       "the",
       "library",
       "tomorrow"
      ],
      "extra": [
       "do"
      ],
      "answer": "Will you be going to the library tomorrow?",
      "why": "Вежливый вопрос о планах: Will + you + be + going…?",
      "extraWhy": {
       "do": "*do* не нужно: в Future Continuous вопрос начинается с *Will*."
      },
      "wrong": [
       {
        "a": "Will be you going to the library tomorrow?",
        "why": "*be* стоит после you: Will you be going…?"
       }
      ],
      "other": "Начни с Will you be going…"
     }
    }
   ]
  }
 ]
};
