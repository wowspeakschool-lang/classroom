/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-adjectives-ed-ing",
 "grade": 10,
 "group": "10+",
 "module": "Module 5 · Holidays",
 "topic": "Adjectives -ed/-ing",
 "title": "-ed или -ing: excited или exciting?",
 "video": "10+/10+/Adjectives -ing  -ed + emotional reactions and characteristics/10.07 Adjectives -ing  -ed + emotional reactions and characteristics.mp4",
 "memo": {
  "rule": "{b:‑ed} — что *чувствует* человек. {o:‑ing} — *какой* предмет, место, событие (то, что вызывает это чувство).",
  "table": {
   "head": [
    "",
    "Что значит",
    "Пример"
   ],
   "rows": [
    [
     "{b:‑ed}",
     "что человек *чувствует*?",
     "I was bor{b:ed}.\nМне было скучно."
    ],
    [
     "{o:‑ing}",
     "*какой* он / оно?\nвызывает чувство",
     "The flight was bor{o:ing}.\nПерелёт был скучный."
    ]
   ]
  },
  "tables": [
   {
    "title": "Пары, которые часто путают",
    "head": [
     "Человек чувствует",
     "Что-то такое"
    ],
    "rows": [
     [
      "excit{b:ed}\nв восторге",
      "excit{o:ing}\nзахватывающий"
     ],
     [
      "tir{b:ed}\nуставший",
      "tir{o:ing}\nутомительный"
     ],
     [
      "frighten{b:ed}\nиспуганный",
      "frighten{o:ing}\nпугающий"
     ],
     [
      "disappoint{b:ed}\nразочарованный",
      "disappoint{o:ing}\nразочаровывающий"
     ],
     [
      "amaz{b:ed}\nпоражён",
      "amaz{o:ing}\nпотрясающий"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I'm boring. Let's go to the beach!",
    "good": "I'm bored. Let's go to the beach!",
    "why": "Мне скучно — это чувство → *bored*. I'm boring = «я зануда»."
   },
   {
    "bad": "The safari was very excited.",
    "good": "The safari was very exciting.",
    "why": "Сафари какое? → *exciting*."
   },
   {
    "bad": "We were interesting in the old castle.",
    "good": "We were interested in the old castle.",
    "why": "Нам было интересно — это чувство → *interested*."
   }
  ],
  "remember": "Чувствует *человек* → {b:‑ed}. *Какой* предмет, место, событие → {o:‑ing}.",
  "note": "Проверь вопросом: What kind of story? — Exciting. How did we feel? — Excited. Про человека тоже бывает -ing: He's boring — он зануда, с ним скучно.",
  "examples": [
   {
    "en": "It was an exciting story.",
    "ru": "Это была захватывающая история."
   },
   {
    "en": "We were excited by the news.",
    "ru": "Новость нас очень обрадовала."
   },
   {
    "en": "The long walk was tiring, so we were tired in the evening.",
    "ru": "Долгая прогулка была утомительной, и вечером мы устали."
   },
   {
    "en": "Are you interested in history?",
    "ru": "Тебе интересна история?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "-ed — что чувствует человек (I was bored). -ing — какой предмет, место, событие (The film was boring).",
   "items": [
    {
     "q": "The flight was twelve hours long — it was so ___!",
     "opts": [
      {
       "t": "tiring",
       "ok": true,
       "why": "Перелёт какой? Утомительный → *tiring*."
      },
      {
       "t": "tired",
       "why": "tired — что *чувствует* человек. А перелёт какой? → *tiring*."
      },
      {
       "t": "tire",
       "why": "tire — это глагол «утомлять». Нужно прилагательное: *tiring*."
      }
     ],
     "retry": {
      "q": "I'm ___. Can we stop and have a rest?",
      "opts": [
       {
        "t": "tired",
        "ok": true,
        "why": "Я чувствую усталость → *tired*."
       },
       {
        "t": "tiring",
        "why": "I'm tiring — «я утомительный». А человек устал → *tired*."
       },
       {
        "t": "tire",
        "why": "tire — это глагол. Нужно прилагательное: *tired*."
       }
      ]
     }
    },
    {
     "q": "We were ___ when we saw the dolphins next to our boat.",
     "opts": [
      {
       "t": "amazed",
       "ok": true,
       "why": "Что мы *чувствовали*? → *amazed*."
      },
      {
       "t": "amazing",
       "why": "amazing — какой предмет, событие. А тут что мы чувствовали → *amazed*."
      },
      {
       "t": "amaze",
       "why": "amaze — это глагол. Нужно прилагательное: *amazed*."
      }
     ],
     "retry": {
      "q": "The view from the top of the mountain was ___.",
      "opts": [
       {
        "t": "amazing",
        "ok": true,
        "why": "Вид какой? Потрясающий → *amazing*."
       },
       {
        "t": "amazed",
        "why": "amazed — что чувствует человек. Вид ничего не чувствует → *amazing*."
       },
       {
        "t": "amaze",
        "why": "amaze — это глагол. Нужно прилагательное: *amazing*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какое слово куда?",
   "say": "Разложи слова: что подходит к началу в каждом столбике?",
   "hint": "Про предмет или событие (какой?) — -ing. Про чувства человека — -ed.",
   "items": [
    {
     "cols": [
      "The trip was …",
      "I felt …"
     ],
     "cards": [
      {
       "t": "exciting",
       "c": 0,
       "why": "Поездка какая? → *exciting*."
      },
      {
       "t": "tiring",
       "c": 0,
       "why": "Поездка какая? → *tiring*."
      },
      {
       "t": "disappointing",
       "c": 0,
       "why": "Поездка какая? → *disappointing*."
      },
      {
       "t": "excited",
       "c": 1,
       "why": "Что я чувствовал? → *excited*."
      },
      {
       "t": "tired",
       "c": 1,
       "why": "Что я чувствовал? → *tired*."
      },
      {
       "t": "disappointed",
       "c": 1,
       "why": "Что я чувствовал? → *disappointed*."
      }
     ],
     "why": "The trip was exciting / tiring / disappointing. I felt excited / tired / disappointed.",
     "retry": {
      "cols": [
       "The film was …",
       "We felt …"
      ],
      "cards": [
       {
        "t": "amazing",
        "c": 0,
        "why": "Фильм какой? → *amazing*."
       },
       {
        "t": "frightening",
        "c": 0,
        "why": "Фильм какой? → *frightening*."
       },
       {
        "t": "interesting",
        "c": 0,
        "why": "Фильм какой? → *interesting*."
       },
       {
        "t": "amazed",
        "c": 1,
        "why": "Что мы чувствовали? → *amazed*."
       },
       {
        "t": "frightened",
        "c": 1,
        "why": "Что мы чувствовали? → *frightened*."
       },
       {
        "t": "interested",
        "c": 1,
        "why": "Что мы чувствовали? → *interested*."
       }
      ],
      "why": "The film was amazing / frightening / interesting. We felt amazed / frightened / interested."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово с -ed или -ing",
   "say": "Поставь слово из скобок с -ed или -ing.",
   "hint": "-ed — что чувствует человек (I was bored). -ing — какой предмет, место, событие (The film was boring).",
   "items": [
    {
     "q": "The museum was so ___ (bore) that we left after ten minutes.",
     "answers": [
      "boring"
     ],
     "why": "Музей какой? → *boring*.",
     "wrong": [
      {
       "a": [
        "bored"
       ],
       "why": "bored — что чувствует человек. Музей какой? → *boring*."
      },
      {
       "a": [
        "boreing",
        "bore"
       ],
       "why": "Нужно -ing, и e выпадает: *boring*."
      }
     ],
     "other": "Нужно: boring.",
     "retry": {
      "q": "The kids were ___ (bore) because it rained all day.",
      "answers": [
       "bored"
      ],
      "why": "Дети чувствовали скуку → *bored*.",
      "wrong": [
       {
        "a": [
         "boring"
        ],
        "why": "The kids were boring — «дети были занудами». А им было скучно → *bored*."
       },
       {
        "a": [
         "boreed",
         "bore"
        ],
        "why": "Нужно -ed: *bored* (e уже есть, добавляем только d)."
       }
      ],
      "other": "Нужно: bored."
     }
    },
    {
     "q": "Are you ___ (interest) in history?",
     "answers": [
      "interested"
     ],
     "why": "Тебе интересно? Это чувство → *interested* in.",
     "wrong": [
      {
       "a": [
        "interesting"
       ],
       "why": "interesting — какой предмет. А спрашивают о чувстве → *interested*."
      }
     ],
     "other": "Нужно: interested.",
     "retry": {
      "q": "This book about Ancient Egypt is really ___ (interest).",
      "answers": [
       "interesting"
      ],
      "why": "Книга какая? → *interesting*.",
      "wrong": [
       {
        "a": [
         "interested"
        ],
        "why": "interested — что чувствует человек. Книга какая? → *interesting*."
       }
      ],
      "other": "Нужно: interesting."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как прошло сафари?",
   "hint": "-ed — что чувствует человек (I was bored). -ing — какой предмет, место, событие (The film was boring).",
   "items": [
    {
     "names": [
      "Sam",
      "Ella"
     ],
     "scene": "Элла вернулась из поездки в Кению. Сэм расспрашивает.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Ella! How was the safari?"
      },
      {
       "who": 1,
       "t": "It was ___! We saw lions and elephants.",
       "opts": [
        {
         "t": "amazing",
         "ok": true,
         "why": "Сафари какое? → *amazing*."
        },
        {
         "t": "amazed",
         "why": "amazed — что чувствует человек. Сафари какое? → *amazing*."
        },
        {
         "t": "amaze",
         "why": "amaze — это глагол. Нужно *amazing*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Lions! Weren't you ___?",
       "opts": [
        {
         "t": "frightened",
         "ok": true,
         "why": "Что ты чувствовала? → *frightened*."
        },
        {
         "t": "frightening",
         "why": "Weren't you frightening? — «Ты не была страшной?». А спрашивают о чувстве → *frightened*."
        }
       ]
      },
      {
       "who": 1,
       "t": "A bit! But our guide wasn't worried at all — he was very ___.",
       "opts": [
        {
         "t": "relaxed",
         "ok": true,
         "why": "Гид чувствовал себя спокойно → *relaxed*."
        },
        {
         "t": "relaxing",
         "why": "relaxing — какое место, занятие (расслабляющее). А гид чувствовал спокойствие → *relaxed*."
        }
       ]
      },
      {
       "who": 1,
       "t": "The only ___ thing was the long drive back to the hotel.",
       "opts": [
        {
         "t": "disappointing",
         "ok": true,
         "why": "Дорога какая? → *disappointing*."
        },
        {
         "t": "disappointed",
         "why": "disappointed — что чувствует человек. А дорога какая? → *disappointing*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Sounds fantastic!"
      }
     ],
     "why": "amazing safari, frightened (чувство), relaxed guide (чувство), disappointing drive (какая).",
     "retry": {
      "names": [
       "Rosie",
       "Liam"
      ],
      "scene": "Лиам рассказывает Рози про морскую прогулку на лодке.",
      "lines": [
       {
        "who": 0,
        "t": "How was the boat trip, Liam?"
       },
       {
        "who": 1,
        "t": "Well, the weather was ___ — grey and rainy.",
        "opts": [
         {
          "t": "disappointing",
          "ok": true,
          "why": "Погода какая? → *disappointing*."
         },
         {
          "t": "disappointed",
          "why": "disappointed — что чувствует человек. Погода какая? → *disappointing*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no! Were you ___?",
        "opts": [
         {
          "t": "bored",
          "ok": true,
          "why": "Вам было скучно? Это чувство → *bored*."
         },
         {
          "t": "boring",
          "why": "Were you boring? — «Вы были занудами?». Спрашивают о чувстве → *bored*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No! The captain told us some really ___ stories about pirates.",
        "opts": [
         {
          "t": "exciting",
          "ok": true,
          "why": "Истории какие? → *exciting*."
         },
         {
          "t": "excited",
          "why": "excited — что чувствует человек. Истории какие? → *exciting*."
         },
         {
          "t": "excite",
          "why": "excite — это глагол. Нужно *exciting*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And my little brother was ___ when a seal jumped onto the boat!",
        "opts": [
         {
          "t": "terrified",
          "ok": true,
          "why": "Что чувствовал брат? → *terrified* (очень испугался)."
         },
         {
          "t": "terrifying",
          "why": "terrifying — какой предмет, событие. А брат испугался → *terrified*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Ha-ha! Poor boy!"
       }
      ],
      "why": "disappointing weather, bored (чувство), exciting stories, terrified (чувство)."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что случилось — что почувствовали",
   "say": "Соедини, что случилось, с тем, что почувствовали люди.",
   "hint": "Что чувствует человек — -ed.",
   "items": [
    {
     "pairs": [
      {
       "l": "The film was really long and slow.",
       "r": "We were bored.",
       "why": "Долгий скучный фильм → нам было скучно: *bored*."
      },
      {
       "l": "We won the dance competition!",
       "r": "We were excited.",
       "why": "Победа → мы в восторге: *excited*."
      },
      {
       "l": "We walked for eight hours.",
       "r": "Everyone was tired.",
       "why": "Восемь часов пешком → все устали: *tired*."
      },
      {
       "l": "The hotel was dirty and noisy.",
       "r": "We were disappointed.",
       "why": "Грязная шумная гостиница → мы разочарованы: *disappointed*."
      },
      {
       "l": "There was a strange noise outside the tent at night.",
       "r": "We were frightened.",
       "why": "Странный шум ночью → нам было страшно: *frightened*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "We saw a whale next to our boat!",
        "r": "We were amazed.",
        "why": "Кит рядом с лодкой → мы поражены: *amazed*."
       },
       {
        "l": "Our plane was late again — the third time this week!",
        "r": "Dad was annoyed.",
        "why": "Опять опоздание → папа раздражён: *annoyed*."
       },
       {
        "l": "We lay on the beach all day.",
        "r": "We felt relaxed.",
        "why": "Весь день на пляже → мы расслабились: *relaxed*."
       },
       {
        "l": "I didn't know about the party — nobody told me!",
        "r": "I was surprised.",
        "why": "Не знал о вечеринке → удивился: *surprised*."
       },
       {
        "l": "The roller coaster was very fast and high.",
        "r": "My little brother was terrified.",
        "why": "Быстрые высокие горки → брат очень испугался: *terrified*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение, как сказано.",
   "hint": "-ed — что чувствует человек (I was bored). -ing — какой предмет, место, событие (The film was boring).",
   "items": [
    {
     "src": "The film bored us.",
     "task": "Опиши фильм: The film was …",
     "answers": [
      "The film was boring."
     ],
     "why": "Фильм какой? → *The film was boring.*",
     "wrong": [
      {
       "a": [
        "The film was bored."
       ],
       "why": "bored — что чувствует человек. Фильм какой? → *boring*."
      }
     ],
     "other": "Нужно: The film was boring.",
     "retry": {
      "src": "The news surprised everyone.",
      "task": "Опиши новость: The news was …",
      "answers": [
       "The news was surprising."
      ],
      "why": "Новость какая? → *The news was surprising.*",
      "wrong": [
       {
        "a": [
         "The news was surprised."
        ],
        "why": "surprised — что чувствует человек. Новость какая? → *surprising*."
       }
      ],
      "other": "Нужно: The news was surprising."
     }
    },
    {
     "src": "The trip excited the children.",
     "task": "Что чувствовали дети? The children were …",
     "answers": [
      "The children were excited."
     ],
     "why": "Дети чувствовали восторг → *The children were excited.*",
     "wrong": [
      {
       "a": [
        "The children were exciting."
       ],
       "why": "exciting — какой предмет, событие. А тут чувство детей → *excited*."
      }
     ],
     "other": "Нужно: The children were excited.",
     "retry": {
      "src": "The long walk tired us.",
      "task": "Как мы себя чувствовали? We were …",
      "answers": [
       "We were tired."
      ],
      "why": "Мы чувствовали усталость → *We were tired.*",
      "wrong": [
       {
        "a": [
         "We were tiring."
        ],
        "why": "We were tiring — «мы были утомительными». А мы устали → *tired*."
       }
      ],
      "other": "Нужно: We were tired."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что чувствовали?",
   "hint": "Что чувствует человек — -ed. Какой предмет, событие — -ing.",
   "items": [
    {
     "task": "Нажми на все слова, которые говорят, что *чувствовали* люди.",
     "text": "Our holiday in Scotland was amazing. On the first day we were tired after the long journey. The castle tour was a bit boring, but the ghost stories were frightening. My little sister was so frightened that she hid behind Dad!",
     "ok": [
      12,
      35
     ],
     "notes": {
      "5": "amazing — каким был отдых, а не чувство.",
      "23": "boring — какой была экскурсия, а не чувство.",
      "29": "frightening — какими были истории, а не чувство."
     },
     "why": "tired, frightened — чувства людей (-ed). amazing, boring, frightening — какие отдых, экскурсия, истории (-ing).",
     "retry": {
      "task": "Нажми на все слова, которые говорят, что *чувствовали* люди.",
      "text": "The boat trip was relaxing. At first I was bored, but then we saw some dolphins. It was an exciting moment! Everyone was amazed, and Mum took lots of photos.",
      "ok": [
       9,
       23
      ],
      "notes": {
       "4": "relaxing — какой была прогулка, а не чувство.",
       "19": "exciting — каким был момент, а не чувство."
      },
      "why": "bored, amazed — чувства людей (-ed). relaxing, exciting — какие прогулка и момент (-ing)."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "-ed — что чувствует человек (I was bored). -ing — какой предмет, место, событие (The film was boring).",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "I was really excited about the trip.",
       "ok": true,
       "why": "Я чувствовал восторг → *excited*. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "The museum was very bored.",
       "ok": false,
       "why": "Музей какой? → *boring*.",
       "brief": "Нужно boring."
      },
      {
       "s": "The flight was tiring.",
       "ok": true,
       "why": "Перелёт какой? → *tiring*. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "We were disappointing with the hotel.",
       "ok": false,
       "why": "Мы чувствовали разочарование → *disappointed*.",
       "brief": "Нужно disappointed."
      },
      {
       "s": "Are you interesting in football?",
       "ok": false,
       "why": "Спрашивают о чувстве → *interested* in.",
       "brief": "Нужно interested."
      }
     ],
     "why": "-ed — что чувствует человек, -ing — какой предмет, место, событие.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "The view from the hotel was amazing.",
        "ok": true,
        "why": "Вид какой? → *amazing*. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "I'm boring — let's do something fun!",
        "ok": false,
        "why": "Мне скучно — чувство → *I'm bored*.",
        "brief": "Нужно bored."
       },
       {
        "s": "The ghost story was frightening.",
        "ok": true,
        "why": "История какая? → *frightening*. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "She was very surprising to see us.",
        "ok": false,
        "why": "Она удивилась — чувство → *surprised*.",
        "brief": "Нужно surprised."
       },
       {
        "s": "The roller coaster was terrified.",
        "ok": false,
        "why": "Горки какие? → *terrifying*.",
        "brief": "Нужно terrifying."
       }
      ],
      "why": "-ed — что чувствует человек, -ing — какой предмет, место, событие."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "-ed — что чувствует человек (I was bored). -ing — какой предмет, место, событие (The film was boring).",
   "items": [
    {
     "s": "The boat trip was very excited.",
     "bad": 5,
     "fix": [
      "exciting"
     ],
     "why": "Прогулка какая? → *exciting*.",
     "wrong": [
      {
       "a": [
        "excite"
       ],
       "why": "excite — это глагол. Нужно прилагательное с -ing: *exciting*."
      }
     ],
     "pick": {
      "4": "*very* — верно. Ошибка в последнем слове."
     },
     "retry": {
      "s": "We were very interesting in the old castle.",
      "bad": 3,
      "fix": [
       "interested"
      ],
      "why": "Нам было интересно — чувство → *interested*.",
      "wrong": [
       {
        "a": [
         "interest"
        ],
        "why": "interest — это существительное или глагол. Нужно *interested*."
       }
      ],
      "pick": {
       "7": "*castle* — верно. Ошибка в слове о чувстве."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "-ed — что чувствует человек (I was bored). -ing — какой предмет, место, событие (The film was boring).",
   "items": [
    {
     "q": "Три слова говорят, что *чувствует* человек. Какое — нет?",
     "cards": [
      {
       "t": "amazing",
       "ok": true,
       "why": "Лишнее: amazing — какой предмет, событие (потрясающий)."
      },
      {
       "t": "bored",
       "why": "Подходит: bored — человеку скучно."
      },
      {
       "t": "tired",
       "why": "Подходит: tired — человек устал."
      },
      {
       "t": "excited",
       "why": "Подходит: excited — человек в восторге."
      }
     ],
     "why": "bored, tired, excited — чувства (-ed). amazing — какой (-ing).",
     "retry": {
      "q": "Три слова говорят, *какой* предмет, место или событие. Какое — нет?",
      "cards": [
       {
        "t": "interested",
        "ok": true,
        "why": "Лишнее: interested — что чувствует человек (ему интересно)."
       },
       {
        "t": "boring",
        "why": "Подходит: boring — скучный."
       },
       {
        "t": "relaxing",
        "why": "Подходит: relaxing — расслабляющий."
       },
       {
        "t": "frightening",
        "why": "Подходит: frightening — пугающий."
       }
      ],
      "why": "boring, relaxing, frightening — какой (-ing). interested — чувство (-ed)."
     }
    }
   ]
  }
 ]
};
