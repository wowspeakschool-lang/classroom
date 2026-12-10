/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-adverbs-of-frequency",
 "grade": 4,
 "group": "7-9",
 "module": "Module 2 · A working day",
 "topic": "Adverbs of frequency",
 "title": "always, usually, often, sometimes, never",
 "video": "7+/A day in my life+adverbs of frequency in Present Simple.mp4",
 "memo": {
  "rule": "Эти слова говорят, *как часто* мы что-то делаем. Ставим их *перед действием*, а с *is / am / are* — *после*.",
  "table": {
   "title": "Как часто?",
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{g:always}\nвсегда\n●●●●●",
     "I {g:always} get up at seven.\nЯ всегда встаю в семь."
    ],
    [
     "{p:usually}\nобычно\n●●●●○",
     "I {p:usually} have breakfast at eight.\nЯ обычно завтракаю в восемь."
    ],
    [
     "{p:often}\nчасто\n●●●○○",
     "I {p:often} play football.\nЯ часто играю в футбол."
    ],
    [
     "{p:sometimes}\nиногда\n●●○○○",
     "I {p:sometimes} watch TV.\nЯ иногда смотрю телевизор."
    ],
    [
     "{r:never}\nникогда не\n○○○○○",
     "I {r:never} eat fish.\nЯ никогда не ем рыбу."
    ]
   ]
  },
  "tables": [
   {
    "title": "Куда поставить?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "перед действием",
      "He {p:often} play{o:s} football.\nОн часто играет в футбол."
     ],
     [
      "после {b:is / am / are}",
      "She {b:is} {p:always} happy.\nОна всегда весёлая."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He plays often football.",
    "good": "He often plays football.",
    "why": "*often* — перед действием (plays)."
   },
   {
    "bad": "She always is late.",
    "good": "She is always late.",
    "why": "С *is* — наоборот: сначала *is*, потом always."
   },
   {
    "bad": "I don't never watch TV.",
    "good": "I never watch TV.",
    "why": "*never* — уже «никогда не». *don't* не нужно."
   }
  ],
  "remember": "{r:never} = «никогда {r:не}». Второе «не» по-английски не ставим: I {r:never} eat fish.",
  "examples": [
   {
    "en": "Lulu always gets up at seven.",
    "ru": "Лулу всегда встаёт в семь."
   },
   {
    "en": "Larry usually goes to school by bus.",
    "ru": "Ларри обычно ездит в школу на автобусе."
   },
   {
    "en": "Dad is often tired after work.",
    "ru": "Папа часто устаёт после работы."
   },
   {
    "en": "Chuckles never washes the dishes!",
    "ru": "Чаклз никогда не моет посуду!"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини английское слово с переводом.",
   "hint": "Посмотри в таблицу «Как часто?»: там у каждого слова кружочки — сколько раз.",
   "items": [
    {
     "pairs": [
      {
       "l": "always",
       "r": "всегда",
       "why": "*always* — «всегда», каждый раз."
      },
      {
       "l": "usually",
       "r": "обычно",
       "why": "*usually* — «обычно», почти всегда."
      },
      {
       "l": "often",
       "r": "часто",
       "why": "*often* — «часто»."
      },
      {
       "l": "sometimes",
       "r": "иногда",
       "why": "*sometimes* — «иногда», не очень часто."
      },
      {
       "l": "never",
       "r": "никогда не",
       "why": "*never* — «никогда не», ни разу."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I always get up at seven.",
        "r": "Я всегда встаю в семь.",
        "why": "*always* — «всегда»."
       },
       {
        "l": "I usually get up at seven.",
        "r": "Я обычно встаю в семь.",
        "why": "*usually* — «обычно»."
       },
       {
        "l": "I often get up at seven.",
        "r": "Я часто встаю в семь.",
        "why": "*often* — «часто»."
       },
       {
        "l": "I sometimes get up at seven.",
        "r": "Я иногда встаю в семь.",
        "why": "*sometimes* — «иногда»."
       },
       {
        "l": "I never get up at seven.",
        "r": "Я никогда не встаю в семь.",
        "why": "*never* — «никогда не»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Мой день",
   "say": "Выбери, что подходит в каждый пропуск.",
   "hint": "Слово «как часто» ставим перед действием, а с *am / is / are* — после. Каждый день — это *always*.",
   "items": [
    {
     "names": [
      "Larry",
      "Lulu"
     ],
     "scene": "Ларри и Лулу рассказывают друг другу про свой день.",
     "lines": [
      {
       "who": 0,
       "t": "Lulu, what time do you get up?"
      },
      {
       "who": 1,
       "t": "I ___ get up at seven. Every day!",
       "opts": [
        {
         "t": "always",
         "ok": true,
         "why": "Лулу встаёт в семь каждый день — значит, *always*, «всегда»."
        },
        {
         "t": "never",
         "why": "*never* — «никогда не». А Лулу встаёт в семь каждый день — нужно *always*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And I ___ late for school!",
       "opts": [
        {
         "t": "am never",
         "ok": true,
         "why": "С *am* слово «как часто» стоит после: I *am never* late."
        },
        {
         "t": "never am",
         "why": "С *am, is, are* наоборот: сначала *am*, потом never — I am never late."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great! After school I ___ my homework.",
       "opts": [
        {
         "t": "usually do",
         "ok": true,
         "why": "*usually* стоит перед действием (do): I *usually do* my homework."
        },
        {
         "t": "do usually",
         "why": "Слово «как часто» ставим перед действием: I *usually do* my homework."
        }
       ]
      },
      {
       "who": 0,
       "t": "I ___ play football. I don't like it!",
       "opts": [
        {
         "t": "never",
         "ok": true,
         "why": "Ларри не любит футбол — значит, *never*, «никогда не играю»."
        },
        {
         "t": "always",
         "why": "*always* — «всегда». Но Ларри не любит футбол — нужно *never*."
        }
       ]
      }
     ],
     "why": "Каждый день — *always*, ни разу — *never*. Перед действием: I usually *do*. После *am*: I *am* never late.",
     "retry": {
      "names": [
       "Dad",
       "Larry"
      ],
      "scene": "Папа спрашивает Ларри, как проходит день у всей семьи.",
      "lines": [
       {
        "who": 0,
        "t": "Larry, tell me about your day."
       },
       {
        "who": 1,
        "t": "I ___ breakfast at eight.",
        "opts": [
         {
          "t": "usually have",
          "ok": true,
          "why": "*usually* стоит перед действием (have): I *usually have* breakfast."
         },
         {
          "t": "have usually",
          "why": "Слово «как часто» ставим перед действием: I *usually have* breakfast."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good! And Chuckles?"
       },
       {
        "who": 1,
        "t": "Chuckles ___ hungry!",
        "opts": [
         {
          "t": "is always",
          "ok": true,
          "why": "С *is* слово «как часто» стоит после: Chuckles *is always* hungry."
         },
         {
          "t": "always is",
          "why": "С *am, is, are* наоборот: сначала *is*, потом always — Chuckles is always hungry."
         }
        ]
       },
       {
        "who": 1,
        "t": "He ___ eats bananas. Every day!",
        "opts": [
         {
          "t": "always",
          "ok": true,
          "why": "Чаклз ест бананы каждый день — значит, *always*."
         },
         {
          "t": "never",
          "why": "*never* — «никогда не». А он ест бананы каждый день — нужно *always*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And Lulu?"
       },
       {
        "who": 1,
        "t": "She ___ watches TV. She reads books!",
        "opts": [
         {
          "t": "never",
          "ok": true,
          "why": "Лулу не смотрит телевизор, она читает книги — значит, *never*."
         },
         {
          "t": "always",
          "why": "*always* — «всегда». Но Лулу не смотрит телевизор, она читает — нужно *never*."
         }
        ]
       }
      ],
      "why": "Каждый день — *always*, ни разу — *never*. Перед действием: I usually *have*. После *is*: Chuckles *is* always hungry."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку.",
   "hint": "Слово «как часто» стоит прямо перед действием: Larry often *plays* …",
   "items": [
    {
     "ru": "Ларри часто играет в футбол после школы.",
     "words": [
      "Larry",
      "often",
      "plays",
      "football",
      "after",
      "school"
     ],
     "answer": "Larry often plays football after school.",
     "alt": [
      "After school Larry often plays football."
     ],
     "why": "*often* стоит прямо перед действием: Larry *often plays* football.",
     "wrong": [
      {
       "a": "Larry plays often football after school",
       "why": "*often* ставим перед действием, а не после: Larry *often plays* football."
      },
      {
       "a": "Larry plays football often after school",
       "why": "*often* ставим перед действием: Larry *often plays* football after school."
      }
     ],
     "retry": {
      "ru": "Мама обычно встаёт в семь.",
      "words": [
       "Mum",
       "usually",
       "gets",
       "up",
       "at",
       "seven"
      ],
      "answer": "Mum usually gets up at seven.",
      "alt": [
       "Usually Mum gets up at seven."
      ],
      "why": "*usually* стоит прямо перед действием: Mum *usually gets up*.",
      "wrong": [
       {
        "a": "Mum gets usually up at seven",
        "why": "*gets up* — одно действие, «встаёт». *usually* ставим перед ним: Mum *usually gets up*."
       },
       {
        "a": "Mum gets up usually at seven",
        "why": "*usually* ставим перед действием: Mum *usually gets up* at seven."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верный перевод?",
   "hint": "always — всегда, usually — обычно, often — часто, sometimes — иногда, never — никогда не.",
   "items": [
    {
     "q": "Правильно ли переведено предложение?",
     "rows": [
      {
       "s": "I never eat fish. — Я никогда не ем рыбу.",
       "ok": true,
       "why": "*never* — «никогда не». Перевод верный.",
       "brief": "never — никогда не. Верно."
      },
      {
       "s": "She is always happy. — Она иногда весёлая.",
       "ok": false,
       "why": "*always* — «всегда», а не «иногда». Правильно: «Она всегда весёлая».",
       "brief": "always — всегда, а не иногда."
      },
      {
       "s": "We often play football. — Мы часто играем в футбол.",
       "ok": true,
       "why": "*often* — «часто». Перевод верный.",
       "brief": "often — часто. Верно."
      },
      {
       "s": "He usually gets up at seven. — Он никогда не встаёт в семь.",
       "ok": false,
       "why": "*usually* — «обычно». Правильно: «Он обычно встаёт в семь».",
       "brief": "usually — обычно, а не никогда."
      },
      {
       "s": "They sometimes watch TV. — Они иногда смотрят телевизор.",
       "ok": true,
       "why": "*sometimes* — «иногда». Перевод верный.",
       "brief": "sometimes — иногда. Верно."
      }
     ],
     "why": "always — всегда, usually — обычно, often — часто, sometimes — иногда, never — никогда не.",
     "retry": {
      "q": "Правильно ли переведено предложение?",
      "rows": [
       {
        "s": "Dad always goes to work at eight. — Папа всегда уходит на работу в восемь.",
        "ok": true,
        "why": "*always* — «всегда». Перевод верный.",
        "brief": "always — всегда. Верно."
       },
       {
        "s": "Lulu never drinks milk. — Лулу часто пьёт молоко.",
        "ok": false,
        "why": "*never* — «никогда не». Правильно: «Лулу никогда не пьёт молоко».",
        "brief": "never — никогда не, а не часто."
       },
       {
        "s": "I sometimes help Mum. — Я иногда помогаю маме.",
        "ok": true,
        "why": "*sometimes* — «иногда». Перевод верный.",
        "brief": "sometimes — иногда. Верно."
       },
       {
        "s": "Larry is often hungry. — Ларри всегда голодный.",
        "ok": false,
        "why": "*often* — «часто», а не «всегда». Правильно: «Ларри часто голодный».",
        "brief": "often — часто, а не всегда."
       },
       {
        "s": "We usually have lunch at school. — Мы обычно обедаем в школе.",
        "ok": true,
        "why": "*usually* — «обычно». Перевод верный.",
        "brief": "usually — обычно. Верно."
       }
      ],
      "why": "always — всегда, usually — обычно, often — часто, sometimes — иногда, never — никогда не."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "В трёх предложениях всё верно, в одном — нет.",
   "hint": "Слово «как часто» стоит перед действием, а с *is / am / are* — после.",
   "items": [
    {
     "q": "В каком предложении слово «как часто» стоит НЕ на месте?",
     "cards": [
      {
       "t": "I always get up at seven.",
       "why": "*always* перед действием (get up) — верно."
      },
      {
       "t": "Lulu is often happy.",
       "why": "С *is* слово стоит после: is often — верно."
      },
      {
       "t": "We sometimes play tennis.",
       "why": "*sometimes* перед действием (play) — верно."
      },
      {
       "t": "Larry plays never football.",
       "ok": true,
       "why": "*never* надо поставить перед действием: Larry *never plays* football."
      }
     ],
     "why": "Перед действием: I *always get up*, we *sometimes play*. После *is*: Lulu *is often* happy.",
     "retry": {
      "q": "В каком предложении слово «как часто» стоит НЕ на месте?",
      "cards": [
       {
        "t": "Mum usually cooks dinner.",
        "why": "*usually* перед действием (cooks) — верно."
       },
       {
        "t": "Chuckles is always hungry.",
        "why": "С *is* слово стоит после: is always — верно."
       },
       {
        "t": "Larry eats often pizza.",
        "ok": true,
        "why": "*often* надо поставить перед действием: Larry *often eats* pizza."
       },
       {
        "t": "I never watch TV.",
        "why": "*never* перед действием (watch) — верно."
       }
      ],
      "why": "Перед действием: Mum *usually cooks*, I *never watch*. После *is*: Chuckles *is always* hungry."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Как часто?",
   "hint": "Ищи слова из таблицы «Как часто?»: always, usually, often, sometimes, never.",
   "items": [
    {
     "task": "Нажми на все слова, которые говорят, *как часто* Ларри что-то делает.",
     "text": "Larry always gets up at seven. He usually has breakfast with Lulu. He is often late for school! Today he is at home, but he never watches TV in the morning.",
     "ok": [
      1,
      7,
      14,
      25
     ],
     "notes": {
      "1": "*always* — «всегда».",
      "5": "*seven* — «в семь». Это когда, а не как часто.",
      "7": "*usually* — «обычно».",
      "14": "*often* — «часто».",
      "18": "*Today* — «сегодня». Это когда, а не как часто.",
      "25": "*never* — «никогда не»."
     },
     "why": "Как часто: *always, usually, often, never*. А today — «сегодня», at seven — «в семь»: это когда.",
     "retry": {
      "task": "Нажми на все слова, которые говорят, *как часто* Лулу что-то делает.",
      "text": "Lulu sometimes plays tennis with Dad. She often reads books. On Sunday she usually helps Mum, but she never cooks dinner.",
      "ok": [
       1,
       7,
       13,
       18
      ],
      "notes": {
       "1": "*sometimes* — «иногда».",
       "7": "*often* — «часто».",
       "11": "*Sunday* — «в воскресенье». Это когда, а не как часто.",
       "13": "*usually* — «обычно».",
       "18": "*never* — «никогда не»."
      },
      "why": "Как часто: *sometimes, often, usually, never*. А on Sunday — «в воскресенье»: это когда."
     }
    }
   ]
  }
 ]
};
