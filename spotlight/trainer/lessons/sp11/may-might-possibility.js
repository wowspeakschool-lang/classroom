/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-may-might-possibility",
 "grade": 11,
 "group": "10+",
 "module": "Module 5 · Who are you?",
 "topic": "may/might",
 "title": "can, may, might, could — возможность",
 "memo": {
  "rule": "Говорим, что что-то *возможно*. Так *бывает вообще* — {g:can}. Может случиться *в этот раз, в конкретной ситуации* — {b:may / might / could}. В вопросах — {g:can / could / might}, но не may.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{g:can}\nтак бывает\nвообще",
     "Going to the gym {g:can} be boring.\nХодить в спортзал бывает скучно."
    ],
    [
     "{b:may / might\n/ could}\nвозможно,\nв этот раз",
     "Take a coat. It {b:might} get cold tonight.\nВозьми куртку. Возможно, вечером похолодает."
    ],
    [
     "Вопрос:\n{g:can / could\n/ might}",
     "How difficult {g:can} it be?\nНу насколько это может быть трудно?\n{g:Could} the noise be from next door?\nМожет, этот шум от соседей?"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "It can rain this afternoon.",
    "good": "It might rain this afternoon.",
    "why": "Сегодня, в этот раз — *may / might / could*."
   },
   {
    "bad": "May he be at home now?",
    "good": "Could he be at home now?",
    "why": "В вопросах о возможности *may* не используют."
   },
   {
    "bad": "She might to come later.",
    "good": "She might come later.",
    "why": "После may / might / could — глагол *без to*."
   }
  ],
  "remember": "{g:can} — «так бывает». {b:may / might / could} — «возможно, сейчас или в этот раз». В вопросе — {g:can / could / might}, но *не may*.",
  "note": "may, might и could здесь почти одинаковы: «возможно, может быть». might звучит чуть менее уверенно.",
  "examples": [
   {
    "en": "Going to the gym can be boring.",
    "ru": "Ходить в спортзал бывает скучно."
   },
   {
    "en": "Life in a big city can be stressful.",
    "ru": "Жизнь в большом городе бывает напряжённой."
   },
   {
    "en": "The library may be closed today.",
    "ru": "Возможно, библиотека сегодня закрыта."
   },
   {
    "en": "How difficult can it be?",
    "ru": "Ну насколько это может быть трудно?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Так бывает вообще — *can*. Может случиться в этот раз — *may / might / could*. В вопросе — *can / could / might*, но не may. После них — глагол без to.",
   "items": [
    {
     "q": "Look at all this traffic! We ___ be late for the concert.",
     "opts": [
      {
       "t": "might",
       "ok": true,
       "why": "Возможно, опоздаем в этот раз — *might*."
      },
      {
       "t": "can",
       "why": "*can* — для того, что бывает вообще. А тут конкретная ситуация, сегодня: *might*."
      },
      {
       "t": "might to",
       "why": "После might — глагол без to: *might be*."
      }
     ],
     "retry": {
      "q": "Mum isn't answering the phone. She ___ be in the shower.",
      "opts": [
       {
        "t": "may",
        "ok": true,
        "why": "Возможно, именно сейчас — *may*."
       },
       {
        "t": "can",
        "why": "*can* — для того, что бывает вообще. А тут конкретная ситуация, сейчас: *may*."
       },
       {
        "t": "may to",
        "why": "После may — глагол без to: *may be*."
       }
      ]
     }
    },
    {
     "q": "Living next to a busy road ___ be very stressful.",
     "opts": [
      {
       "t": "can",
       "ok": true,
       "why": "Так бывает вообще, с любым, кто живёт у дороги, — *can*."
      },
      {
       "t": "might",
       "why": "*might* — о возможности в конкретной ситуации. А тут о том, что бывает вообще: *can*."
      },
      {
       "t": "can to",
       "why": "После can — глагол без to: *can be*."
      }
     ],
     "retry": {
      "q": "Winter in Scotland ___ be very cold and wet.",
      "opts": [
       {
        "t": "can",
        "ok": true,
        "why": "Так бывает вообще, каждую зиму, — *can*."
       },
       {
        "t": "might",
        "why": "*might* — о возможности в конкретной ситуации. А тут о том, что бывает вообще: *can*."
       },
       {
        "t": "can to",
        "why": "После can — глагол без to: *can be*."
       }
      ]
     }
    },
    {
     "q": "The lights are on next door. ___ they be back from their holiday?",
     "opts": [
      {
       "t": "Could",
       "ok": true,
       "why": "Вопрос о возможности — *Could*…?"
      },
      {
       "t": "May",
       "why": "В вопросах о возможности may не используют: *Could*…?"
      },
      {
       "t": "Do",
       "why": "Вопрос о возможности задают с модальным глаголом: *Could* they be…?"
      }
     ],
     "retry": {
      "q": "Someone is knocking at the door. Who ___ it be at this time of night?",
      "opts": [
       {
        "t": "can",
        "ok": true,
        "why": "Вопрос о возможности — Who *can* it be?"
       },
       {
        "t": "may",
        "why": "В вопросах о возможности may не используют: Who *can* it be?"
       },
       {
        "t": "does",
        "why": "Вопрос о возможности задают с модальным глаголом: Who *can* it be?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что может случиться сегодня?",
   "say": "Нажми на модальные глаголы, которые говорят о возможности *в этот раз* (а не о том, что бывает вообще).",
   "hint": "Так бывает вообще — *can*. Может случиться в этот раз — *may / might / could*. В вопросе — *can / could / might*, но не may. После них — глагол без to.",
   "items": [
    {
     "task": "Нажми на may / might / could, которые говорят о возможности сегодня.",
     "text": "Our street can be very noisy on Saturday nights. Tonight there's a football match, so it might be even worse. The police could close the road. Football fans can be quite loud, so we may not sleep much.",
     "ok": [
      16,
      22,
      34
     ],
     "notes": {
      "2": "can — так бывает вообще, а не в этот раз.",
      "28": "can — так бывает вообще, а не в этот раз."
     },
     "why": "*might be, could close, may not sleep* — о сегодняшнем вечере. *can be* — так бывает всегда.",
     "retry": {
      "task": "Нажми на may / might / could, которые говорят о возможности сегодня.",
      "text": "Shopping centres can be very crowded at weekends. Today there's a big sale, so our centre might be packed. We could wait for ages at the tills. Sales can be stressful, so I may stay at home.",
      "ok": [
       16,
       20,
       33
      ],
      "notes": {
       "2": "can — так бывает вообще, а не в этот раз.",
       "28": "can — так бывает вообще, а не в этот раз."
      },
      "why": "*might be, could wait, may stay* — о сегодняшнем дне. *can be* — так бывает всегда."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши модальный глагол",
   "say": "Впиши одно слово: can, could, may или might. Если подходят несколько — засчитаем любое верное.",
   "hint": "Так бывает вообще — *can*. Может случиться в этот раз — *may / might / could*. В вопросе — *can / could / might*, но не may. После них — глагол без to.",
   "items": [
    {
     "q": "Don't wait for me. I ___ be late tonight.",
     "answers": [
      "might",
      "may",
      "could"
     ],
     "why": "Возможно, сегодня — *might / may / could*.",
     "wrong": [
      {
       "a": [
        "can"
       ],
       "why": "*can* — для того, что бывает вообще. А тут сегодня, в этот раз: *might*."
      }
     ],
     "other": "В этот раз — may / might / could. Вообще — can.",
     "retry": {
      "q": "Take some water with you. It ___ be hot this afternoon.",
      "answers": [
       "might",
       "may",
       "could"
      ],
      "why": "Возможно, сегодня днём — *might / may / could*.",
      "wrong": [
       {
        "a": [
         "can"
        ],
        "why": "*can* — для того, что бывает вообще. А тут сегодня, в этот раз: *might*."
       }
      ],
      "other": "В этот раз — may / might / could. Вообще — can."
     }
    },
    {
     "q": "Travelling by bus ___ be cheaper than taking a taxi.",
     "answers": [
      "can"
     ],
     "why": "Так бывает вообще — *can*.",
     "wrong": [
      {
       "a": [
        "might",
        "may",
        "could"
       ],
       "why": "may / might / could — о конкретной ситуации. А тут о том, что бывает вообще: *can*."
      }
     ],
     "other": "Вообще — can. В этот раз — may / might / could.",
     "retry": {
      "q": "Swimming in the sea ___ be dangerous when the waves are big.",
      "answers": [
       "can"
      ],
      "why": "Так бывает вообще, всегда при больших волнах, — *can*.",
      "wrong": [
       {
        "a": [
         "might",
         "may",
         "could"
        ],
        "why": "may / might / could — о конкретной ситуации. А тут о том, что бывает вообще: *can*."
       }
      ],
      "other": "Вообще — can. В этот раз — may / might / could."
     }
    },
    {
     "q": "___ this be Kate's jacket? It's the right size.",
     "answers": [
      "Could",
      "Might",
      "Can"
     ],
     "why": "Вопрос о возможности — *Could* (Might, Can)…?",
     "wrong": [
      {
       "a": [
        "May"
       ],
       "why": "В вопросах о возможности may не используют: *Could*…?"
      }
     ],
     "other": "В вопросе — can / could / might, не may.",
     "retry": {
      "q": "The bus is very late. ___ there be a problem on the road?",
      "answers": [
       "Could",
       "Might",
       "Can"
      ],
      "why": "Вопрос о возможности — *Could* (Might, Can)…?",
      "wrong": [
       {
        "a": [
         "May"
        ],
        "why": "В вопросах о возможности may не используют: *Could*…?"
       }
      ],
      "other": "В вопросе — can / could / might, не may."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Вообще или в этот раз?",
   "say": "Как сказать это по-английски — с can или с may / might / could?",
   "hint": "Так бывает вообще — *can*. Может случиться в этот раз — *may / might / could*. В вопросе — *can / could / might*, но не may. После них — глагол без to.",
   "items": [
    {
     "cols": [
      "can — так бывает вообще",
      "may / might / could — в этот раз"
     ],
     "cards": [
      {
       "t": "Жизнь в большом городе бывает утомительной.",
       "c": 0,
       "why": "Так бывает вообще: Life in a big city *can* be tiring."
      },
      {
       "t": "Возможно, сегодня вечером будет гроза.",
       "c": 1,
       "why": "В этот раз: There *might* be a storm this evening."
      },
      {
       "t": "Собаки бывают очень шумными.",
       "c": 0,
       "why": "Так бывает вообще: Dogs *can* be very noisy."
      },
      {
       "t": "Может быть, соседи сегодня устраивают вечеринку.",
       "c": 1,
       "why": "В этот раз: The neighbours *might* be having a party today."
      },
      {
       "t": "Подростки бывают очень упрямыми.",
       "c": 0,
       "why": "Так бывает вообще: Teenagers *can* be very stubborn."
      },
      {
       "t": "Возможно, библиотека сегодня закрыта.",
       "c": 1,
       "why": "В этот раз: The library *may* be closed today."
      }
     ],
     "why": "«Бывает», «так случается» — *can*. «Возможно, сегодня / сейчас / в этот раз» — *may / might / could*.",
     "retry": {
      "cols": [
       "can — так бывает вообще",
       "may / might / could — в этот раз"
      ],
      "cards": [
       {
        "t": "Экзамены бывают очень напряжёнными.",
        "c": 0,
        "why": "Так бывает вообще: Exams *can* be very stressful."
       },
       {
        "t": "Возможно, Макс сейчас в спортзале.",
        "c": 1,
        "why": "В этот раз: Max *might* be at the gym now."
       },
       {
        "t": "В метро бывает очень душно.",
        "c": 0,
        "why": "Так бывает вообще: The underground *can* be very stuffy."
       },
       {
        "t": "Может быть, поезд сегодня опоздает.",
        "c": 1,
        "why": "В этот раз: The train *may* be late today."
       },
       {
        "t": "Старые дома бывают очень холодными.",
        "c": 0,
        "why": "Так бывает вообще: Old houses *can* be very cold."
       },
       {
        "t": "Возможно, завтра пойдёт снег.",
        "c": 1,
        "why": "В этот раз: It *could* snow tomorrow."
       }
      ],
      "why": "«Бывает», «так случается» — *can*. «Возможно, сегодня / сейчас / в этот раз» — *may / might / could*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с модальным глаголом",
   "say": "Перепиши предложение, как сказано в задании. Смысл должен остаться тем же.",
   "hint": "Так бывает вообще — *can*. Может случиться в этот раз — *may / might / could*. В вопросе — *can / could / might*, но не may. После них — глагол без to.",
   "items": [
    {
     "src": "Perhaps the shop is closed today.",
     "task": "Начни так: The shop …",
     "answers": [
      "The shop might be closed today.",
      "The shop may be closed today.",
      "The shop could be closed today."
     ],
     "why": "Возможно, сегодня — *The shop might (may, could) be* closed today.",
     "wrong": [
      {
       "a": [
        "The shop can be closed today."
       ],
       "why": "*can* — для того, что бывает вообще. А тут сегодня: *might*."
      },
      {
       "a": [
        "The shop might is closed today.",
        "The shop may is closed today."
       ],
       "why": "После might — глагол в начальной форме: *might be*."
      }
     ],
     "other": "В этот раз — may / might / could + глагол без to.",
     "retry": {
      "src": "Perhaps Jack is at the gym.",
      "task": "Начни так: Jack …",
      "answers": [
       "Jack might be at the gym.",
       "Jack may be at the gym.",
       "Jack could be at the gym."
      ],
      "why": "Возможно, сейчас — *Jack might (may, could) be* at the gym.",
      "wrong": [
       {
        "a": [
         "Jack can be at the gym."
        ],
        "why": "*can* — для того, что бывает вообще. А тут сейчас: *might*."
       },
       {
        "a": [
         "Jack might is at the gym.",
         "Jack may is at the gym."
        ],
        "why": "После might — глагол в начальной форме: *might be*."
       }
      ],
      "other": "В этот раз — may / might / could + глагол без to."
     }
    },
    {
     "src": "Going to the gym is sometimes boring.",
     "task": "Начни так: Going to the gym …",
     "answers": [
      "Going to the gym can be boring."
     ],
     "why": "Так бывает вообще — *Going to the gym can be* boring.",
     "wrong": [
      {
       "a": [
        "Going to the gym might be boring.",
        "Going to the gym may be boring."
       ],
       "why": "may / might — о конкретной ситуации. А тут так бывает вообще: *can*."
      },
      {
       "a": [
        "Going to the gym can is boring."
       ],
       "why": "После can — глагол в начальной форме: *can be*."
      }
     ],
     "other": "Так бывает вообще — can + глагол без to.",
     "retry": {
      "src": "Living in a big city is sometimes stressful.",
      "task": "Начни так: Living in a big city …",
      "answers": [
       "Living in a big city can be stressful."
      ],
      "why": "Так бывает вообще — *Living in a big city can be* stressful.",
      "wrong": [
       {
        "a": [
         "Living in a big city might be stressful.",
         "Living in a big city may be stressful."
        ],
        "why": "may / might — о конкретной ситуации. А тут так бывает вообще: *can*."
       },
       {
        "a": [
         "Living in a big city can is stressful."
        ],
        "why": "После can — глагол в начальной форме: *can be*."
       }
      ],
      "other": "Так бывает вообще — can + глагол без to."
     }
    },
    {
     "src": "Is it possible that this is the right address?",
     "task": "Начни так: Could …",
     "answers": [
      "Could this be the right address?"
     ],
     "why": "Вопрос о возможности — *Could this be* the right address?",
     "wrong": [
      {
       "a": [
        "Could this is the right address?"
       ],
       "why": "После could — глагол в начальной форме: Could this *be*…?"
      },
      {
       "a": [
        "Could this to be the right address?"
       ],
       "why": "После could — глагол без to: Could this *be*…?"
      }
     ],
     "other": "Вопрос: Could + кто / что + глагол?",
     "retry": {
      "src": "Is it possible that they are at home?",
      "task": "Начни так: Could …",
      "answers": [
       "Could they be at home?"
      ],
      "why": "Вопрос о возможности — *Could they be* at home?",
      "wrong": [
       {
        "a": [
         "Could they are at home?"
        ],
        "why": "После could — глагол в начальной форме: Could they *be*…?"
       },
       {
        "a": [
         "Could they to be at home?"
        ],
        "why": "После could — глагол без to: Could they *be*…?"
       }
      ],
      "other": "Вопрос: Could + кто / что + глагол?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Квартира в центре",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Так бывает вообще — *can*. Может случиться в этот раз — *may / might / could*. В вопросе — *can / could / might*, но не may. После них — глагол без to.",
   "items": [
    {
     "names": [
      "Sophie",
      "Ryan"
     ],
     "scene": "Софи и Райан смотрят квартиру в центре города.",
     "lines": [
      {
       "who": 0,
       "t": "This flat looks great, but it's right in the city centre."
      },
      {
       "who": 1,
       "t": "Yes, city centres ___ be very noisy at night.",
       "opts": [
        {
         "t": "can",
         "ok": true,
         "why": "Так бывает вообще — *can*."
        },
        {
         "t": "might",
         "why": "*might* — о конкретной ситуации. А тут о том, что бывает вообще: *can*."
        }
       ]
      },
      {
       "who": 0,
       "t": "True. And it's Friday today — there ___ be a lot of people in the street later.",
       "opts": [
        {
         "t": "might",
         "ok": true,
         "why": "Возможно, сегодня вечером — *might*."
        },
        {
         "t": "can",
         "why": "*can* — для того, что бывает вообще. А тут сегодня: *might*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Hmm. ___ the windows be thick enough to stop the noise?",
       "opts": [
        {
         "t": "Could",
         "ok": true,
         "why": "Вопрос о возможности — *Could*…?"
        },
        {
         "t": "May",
         "why": "В вопросах о возможности may не используют: *Could*…?"
        }
       ]
      },
      {
       "who": 0,
       "t": "Let's ask the landlord. He ___ know.",
       "opts": [
        {
         "t": "may",
         "ok": true,
         "why": "Возможно, знает — *may* + глагол без to."
        },
        {
         "t": "may to",
         "why": "После may — глагол без to: *may know*."
        }
       ]
      }
     ],
     "why": "Бывает вообще — *can*; в этот раз — *may / might / could*; в вопросе — не may.",
     "retry": {
      "names": [
       "Olivia",
       "Sam"
      ],
      "scene": "Оливия и Сэм собираются в субботу в парк аттракционов.",
      "lines": [
       {
        "who": 0,
        "t": "Let's go to the theme park on Saturday!"
       },
       {
        "who": 1,
        "t": "OK, but theme parks ___ be really crowded at weekends.",
        "opts": [
         {
          "t": "can",
          "ok": true,
          "why": "Так бывает вообще, в любые выходные, — *can*."
         },
         {
          "t": "might",
          "why": "*might* — о конкретной ситуации. А тут о том, что бывает вообще: *can*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, and the forecast says it ___ rain on Saturday.",
        "opts": [
         {
          "t": "might",
          "ok": true,
          "why": "Возможно, в эту субботу — *might*."
         },
         {
          "t": "can",
          "why": "*can* — для того, что бывает вообще. А тут конкретная суббота: *might*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh no. ___ they close the big rides if it rains?",
        "opts": [
         {
          "t": "Might",
          "ok": true,
          "why": "Вопрос о возможности — *Might*…?"
         },
         {
          "t": "May",
          "why": "В вопросах о возможности may не используют: *Might*…?"
         }
        ]
       },
       {
        "who": 0,
        "t": "Maybe. But there ___ be fewer people, so the queues will be shorter!",
        "opts": [
         {
          "t": "could",
          "ok": true,
          "why": "Возможно, в эту субботу — *could* + глагол без to."
         },
         {
          "t": "could to",
          "why": "После could — глагол без to: *could be*."
         }
        ]
       }
      ],
      "why": "Бывает вообще — *can*; в этот раз — *may / might / could*; в вопросе — не may."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Так бывает вообще — *can*. Может случиться в этот раз — *may / might / could*. В вопросе — *can / could / might*, но не may. После них — глагол без to.",
   "items": [
    {
     "s": "Take an umbrella. It can rain later.",
     "bad": 4,
     "fix": [
      "might",
      "may",
      "could"
     ],
     "why": "Может случиться позже, в этот раз — *might* (may, could).",
     "wrong": [
      {
       "a": [
        "will"
       ],
       "why": "will — «точно пойдёт». А тут только возможность: *might*."
      }
     ],
     "pick": {
      "6": "later — верно. Ошибка в модальном глаголе."
     },
     "retry": {
      "s": "Hurry up! The museum can close soon.",
      "bad": 4,
      "fix": [
       "might",
       "may",
       "could"
      ],
      "why": "Может случиться скоро, в этот раз — *might* (may, could).",
      "wrong": [
       {
        "a": [
         "will"
        ],
        "why": "will — «точно закроется». А тут только возможность: *might*."
       }
      ],
      "pick": {
       "6": "soon — верно. Ошибка в модальном глаголе."
      }
     }
    },
    {
     "s": "May the train be late because of the snow?",
     "bad": 0,
     "fix": [
      "Could",
      "Might",
      "Can"
     ],
     "why": "В вопросах о возможности may не используют: *Could* the train be late…?",
     "wrong": [
      {
       "a": [
        "Will"
       ],
       "why": "Will the train be late? — «Поезд опоздает?» Так можно, но это не о возможности. Нужно *Could*."
      }
     ],
     "pick": {
      "3": "be — верно: после модального глагол без to. Ошибка в May."
     },
     "retry": {
      "s": "May he be ill? He wasn't at school today.",
      "bad": 0,
      "fix": [
       "Could",
       "Might",
       "Can"
      ],
      "why": "В вопросах о возможности may не используют: *Could* he be ill?",
      "wrong": [
       {
        "a": [
         "Is"
        ],
        "why": "Is he be ill? — так нельзя. Нужен модальный глагол: *Could* he be ill?"
       }
      ],
      "pick": {
       "2": "be — верно: после модального глагол без to. Ошибка в May."
      }
     }
    },
    {
     "s": "She might comes later.",
     "bad": 2,
     "fix": [
      "come"
     ],
     "why": "После might — начальная форма глагола: might *come*.",
     "wrong": [
      {
       "a": [
        "to come"
       ],
       "why": "После might — глагол без to: *come*."
      }
     ],
     "pick": {
      "1": "might — верно: возможно, придёт. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "He may knows the answer.",
      "bad": 2,
      "fix": [
       "know"
      ],
      "why": "После may — начальная форма глагола: may *know*.",
      "wrong": [
       {
        "a": [
         "to know"
        ],
        "why": "После may — глагол без to: *know*."
       }
      ],
      "pick": {
       "1": "may — верно: возможно, знает. Ошибка в глаголе после него."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Так бывает вообще — *can*. Может случиться в этот раз — *may / might / could*. В вопросе — *can / could / might*, но не may. После них — глагол без to.",
   "items": [
    {
     "q": "Четыре предложения — о том, что бывает вообще. Одно — о конкретной ситуации. Найди его.",
     "cards": [
      {
       "t": "Big cities can be dangerous at night.",
       "why": "Подходит: так бывает вообще — can."
      },
      {
       "t": "Dogs can be very noisy.",
       "why": "Подходит: так бывает вообще — can."
      },
      {
       "t": "Teenagers can be moody.",
       "why": "Подходит: так бывает вообще — can."
      },
      {
       "t": "The museum might be closed today.",
       "why": "Лишнее: «Возможно, музей сегодня закрыт» — конкретная ситуация, поэтому might.",
       "ok": true
      },
      {
       "t": "Exams can be stressful.",
       "why": "Подходит: так бывает вообще — can."
      }
     ],
     "why": "Бывает вообще — *can*. В этот раз — *may / might / could*.",
     "retry": {
      "q": "Четыре предложения — о том, что бывает вообще. Одно — о конкретной ситуации. Найди его.",
      "cards": [
       {
        "t": "Old houses can be very cold.",
        "why": "Подходит: так бывает вообще — can."
       },
       {
        "t": "Max may be at the gym now.",
        "why": "Лишнее: «Возможно, Макс сейчас в спортзале» — конкретная ситуация, поэтому may.",
        "ok": true
       },
       {
        "t": "Sales can be stressful.",
        "why": "Подходит: так бывает вообще — can."
       },
       {
        "t": "Winter in Scotland can be very wet.",
        "why": "Подходит: так бывает вообще — can."
       },
       {
        "t": "Travelling by train can be expensive.",
        "why": "Подходит: так бывает вообще — can."
       }
      ],
      "why": "Бывает вообще — *can*. В этот раз — *may / might / could*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Так бывает вообще — *can*. Может случиться в этот раз — *may / might / could*. В вопросе — *can / could / might*, но не may. После них — глагол без to.",
   "items": [
    {
     "ru": "Возможно, она опоздает.",
     "words": [
      "she",
      "might",
      "be",
      "late"
     ],
     "answer": "She might be late.",
     "why": "Возможно, в этот раз — *might* + глагол.",
     "extra": [
      "can"
     ],
     "extraWhy": {
      "can": "can — для того, что бывает вообще. А тут в этот раз: might."
     },
     "retry": {
      "ru": "Возможно, магазин закрыт.",
      "words": [
       "the",
       "shop",
       "may",
       "be",
       "closed"
      ],
      "answer": "The shop may be closed.",
      "why": "Возможно, сейчас — *may* + глагол.",
      "extra": [
       "can"
      ],
      "extraWhy": {
       "can": "can — для того, что бывает вообще. А тут сейчас: may."
      }
     }
    },
    {
     "ru": "Ну насколько это может быть трудно?",
     "words": [
      "how",
      "difficult",
      "can",
      "it",
      "be"
     ],
     "answer": "How difficult can it be?",
     "why": "Вопрос о возможности — How difficult *can* it be?",
     "extra": [
      "may"
     ],
     "extraWhy": {
      "may": "В вопросах о возможности may не используют: *can*."
     },
     "retry": {
      "ru": "Кто бы это мог быть?",
      "words": [
       "who",
       "could",
       "it",
       "be"
      ],
      "answer": "Who could it be?",
      "why": "Вопрос о возможности — Who *could* it be?",
      "extra": [
       "may"
      ],
      "extraWhy": {
       "may": "В вопросах о возможности may не используют: *could*."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Так бывает вообще — *can*. Может случиться в этот раз — *may / might / could*. В вопросе — *can / could / might*, но не may. После них — глагол без to.",
   "items": [
    {
     "q": "Правильно ли составлено каждое предложение?",
     "rows": [
      {
       "s": "Going to the gym can be boring.",
       "ok": true,
       "why": "Верно: так бывает вообще — can.",
       "brief": "can — так бывает вообще."
      },
      {
       "s": "Take a coat. It can be cold tonight.",
       "ok": false,
       "why": "Сегодня, в этот раз — *It might (may, could) be cold tonight.*",
       "brief": "Сегодня — might, не can."
      },
      {
       "s": "May the shop be closed today?",
       "ok": false,
       "why": "В вопросах о возможности may не используют: *Could the shop be closed today?*",
       "brief": "В вопросе — не may."
      },
      {
       "s": "The neighbours might be on holiday.",
       "ok": true,
       "why": "Верно: возможно, сейчас — might.",
       "brief": "might — в этот раз."
      },
      {
       "s": "How difficult can it be?",
       "ok": true,
       "why": "Верно: в вопросе о возможности — can.",
       "brief": "Вопрос с can — верно."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "*can* — бывает вообще; *may / might / could* — в этот раз; в вопросе — *can / could / might*, не may.",
     "retry": {
      "q": "Правильно ли составлено каждое предложение?",
      "rows": [
       {
        "s": "Big cities can be very noisy.",
        "ok": true,
        "why": "Верно: так бывает вообще — can.",
        "brief": "can — так бывает вообще."
       },
       {
        "s": "Hurry up! We can miss the bus.",
        "ok": false,
        "why": "В этот раз — *We might (may, could) miss the bus.*",
        "brief": "В этот раз — might, не can."
       },
       {
        "s": "May she be at home now?",
        "ok": false,
        "why": "В вопросах о возможности may не используют: *Could she be at home now?*",
        "brief": "В вопросе — не may."
       },
       {
        "s": "It may snow tomorrow.",
        "ok": true,
        "why": "Верно: возможно, завтра — may.",
        "brief": "may — в этот раз."
       },
       {
        "s": "Who could it be?",
        "ok": true,
        "why": "Верно: в вопросе о возможности — could.",
        "brief": "Вопрос с could — верно."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "*can* — бывает вообще; *may / might / could* — в этот раз; в вопросе — *can / could / might*, не may."
     }
    }
   ]
  }
 ]
};
