/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-question-words",
 "grade": 4,
 "group": "7-9",
 "module": "Module 8 · Places to go",
 "topic": "Question words",
 "title": "Who? What? Where? When? Why? How?",
 "video": "7+/Travelling+question words.mp4",
 "memo": {
  "rule": "Вопрос начинается со *слова-вопроса*. Оно говорит, *что* хотят узнать: кто, что, где, когда, почему или как.",
  "table": {
   "head": [
    "",
    "Вопрос — ответ"
   ],
   "rows": [
    [
     "{p:Who?}\nкто?",
     "{p:Who} is in the car? — Granny.\nКто в машине? — Бабушка."
    ],
    [
     "{p:What?}\nчто?",
     "{p:What} is in your bag? — My hat.\nЧто у тебя в сумке? — Моя шляпа."
    ],
    [
     "{p:Where?}\nгде? куда?",
     "{p:Where} are you going? — To the beach.\nКуда ты идёшь? — На пляж."
    ],
    [
     "{p:When?}\nкогда?",
     "{p:When} is your birthday? — In July.\nКогда у тебя день рождения? — В июле."
    ],
    [
     "{p:Why?}\nпочему?",
     "{p:Why} are you happy? — {g:Because} it's summer!\nПочему ты рад? — Потому что лето!"
    ],
    [
     "{p:How?}\nкак?",
     "{p:How} do you go to school? — By bus.\nКак ты ездишь в школу? — На автобусе."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Where are you going? — In July.",
    "good": "Where are you going? — To the beach.",
    "why": "*Where* — «куда». «В июле» — это ответ на *When*."
   },
   {
    "bad": "Why are you sad? — By bus.",
    "good": "Why are you sad? — Because it's cold.",
    "why": "*Why* — «почему». Ответ начинается с *Because*."
   },
   {
    "bad": "Where you are going?",
    "good": "Where are you going?",
    "why": "После слова-вопроса сразу *are / is / do*."
   }
  ],
  "remember": "На {p:Why?} («почему?») отвечаем {g:Because} … («потому что …»).",
  "note": "*Where* — и «где?», и «куда?»: Where is Granny? — Где бабушка? Where are you going? — Куда ты идёшь?",
  "examples": [
   {
    "en": "Where are you going to go this summer? — To the seaside.",
    "ru": "Куда ты поедешь этим летом? — На море."
   },
   {
    "en": "When are you going to go? — In August.",
    "ru": "Когда ты поедешь? — В августе."
   },
   {
    "en": "How are you going to travel? — By plane.",
    "ru": "На чём ты поедешь? — На самолёте."
   },
   {
    "en": "Why do you like summer? — Because I can swim.",
    "ru": "Почему ты любишь лето? — Потому что можно плавать."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини слово-вопрос с переводом.",
   "hint": "Посмотри в таблицу памятки: там у каждого слова-вопроса есть перевод.",
   "items": [
    {
     "pairs": [
      {
       "l": "Who?",
       "r": "Кто?",
       "why": "*Who* — «кто»."
      },
      {
       "l": "What?",
       "r": "Что?",
       "why": "*What* — «что»."
      },
      {
       "l": "Where?",
       "r": "Где? Куда?",
       "why": "*Where* — «где» и «куда»."
      },
      {
       "l": "When?",
       "r": "Когда?",
       "why": "*When* — «когда»."
      },
      {
       "l": "Why?",
       "r": "Почему?",
       "why": "*Why* — «почему»."
      },
      {
       "l": "How?",
       "r": "Как?",
       "why": "*How* — «как»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Who is in the car?",
        "r": "Кто в машине?",
        "why": "*Who* — «кто»."
       },
       {
        "l": "What is in the bag?",
        "r": "Что в сумке?",
        "why": "*What* — «что»."
       },
       {
        "l": "Where is the bag?",
        "r": "Где сумка?",
        "why": "*Where* — «где»."
       },
       {
        "l": "When is the party?",
        "r": "Когда праздник?",
        "why": "*When* — «когда»."
       },
       {
        "l": "Why are you sad?",
        "r": "Почему ты грустный?",
        "why": "*Why* — «почему»."
       },
       {
        "l": "How are you?",
        "r": "Как дела?",
        "why": "*How* — «как»: How are you? — «Как дела?»"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какой был вопрос?",
   "say": "Разложи ответы: на какой вопрос отвечает каждый.",
   "hint": "Место (куда, где) — *Where?* Время (когда) — *When?* Человек (кто) — *Who?*",
   "items": [
    {
     "cols": [
      "*Where?*",
      "*When?*",
      "*Who?*"
     ],
     "why": "Место — *Where?* (to the beach, in Moscow). Время — *When?* (in summer, on Monday). Человек — *Who?* (my granny, Larry and Lulu).",
     "cards": [
      {
       "t": "To the beach.",
       "c": 0,
       "why": "«На пляж» — это куда. Вопрос: *Where?*"
      },
      {
       "t": "In Moscow.",
       "c": 0,
       "why": "«В Москве» — это где. Вопрос: *Where?*"
      },
      {
       "t": "In summer.",
       "c": 1,
       "why": "«Летом» — это когда. Вопрос: *When?*"
      },
      {
       "t": "On Monday.",
       "c": 1,
       "why": "«В понедельник» — это когда. Вопрос: *When?*"
      },
      {
       "t": "My granny.",
       "c": 2,
       "why": "«Моя бабушка» — это кто. Вопрос: *Who?*"
      },
      {
       "t": "Larry and Lulu.",
       "c": 2,
       "why": "«Ларри и Лулу» — это кто. Вопрос: *Who?*"
      }
     ],
     "retry": {
      "cols": [
       "*Why?*",
       "*How?*",
       "*What?*"
      ],
      "why": "Причина (потому что) — *Why?* Как, на чём — *How?* Предмет (что) — *What?*",
      "cards": [
       {
        "t": "Because it's hot.",
        "c": 0,
        "why": "«Потому что жарко» — это причина. Вопрос: *Why?*"
       },
       {
        "t": "Because I like it.",
        "c": 0,
        "why": "«Потому что мне нравится» — это причина. Вопрос: *Why?*"
       },
       {
        "t": "By train.",
        "c": 1,
        "why": "«На поезде» — это как, на чём. Вопрос: *How?*"
       },
       {
        "t": "By plane.",
        "c": 1,
        "why": "«На самолёте» — это как, на чём. Вопрос: *How?*"
       },
       {
        "t": "An ice cream.",
        "c": 2,
        "why": "«Мороженое» — это предмет, что. Вопрос: *What?*"
       },
       {
        "t": "My sunglasses.",
        "c": 2,
        "why": "«Мои солнечные очки» — это предмет, что. Вопрос: *What?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Летние планы",
   "say": "Прочитай ответы и выбери слово-вопрос для каждого пропуска.",
   "hint": "Посмотри на ответ: место — *Where*, время — *When*, человек — *Who*, на чём — *How*, «потому что» — *Why*.",
   "items": [
    {
     "names": [
      "Lulu",
      "Larry"
     ],
     "scene": "Лулу расспрашивает Ларри про его летние планы.",
     "lines": [
      {
       "who": 0,
       "t": "Larry, ___ are you going to go this summer?",
       "opts": [
        {
         "t": "where",
         "ok": true,
         "why": "Ларри отвечает «На море» — это куда. Значит, *where*."
        },
        {
         "t": "when",
         "why": "*When* — «когда». А Ларри отвечает, куда он поедет, — нужно *where*."
        }
       ]
      },
      {
       "who": 1,
       "t": "To the seaside!"
      },
      {
       "who": 0,
       "t": "Cool! ___ are you going to go?",
       "opts": [
        {
         "t": "When",
         "ok": true,
         "why": "Ларри отвечает «В июле» — это время. Значит, *When*."
        },
        {
         "t": "Who",
         "why": "*Who* — «кто». А Ларри отвечает «в июле» — это когда, нужно *When*."
        }
       ]
      },
      {
       "who": 1,
       "t": "In July."
      },
      {
       "who": 0,
       "t": "___ is going to go with you?",
       "opts": [
        {
         "t": "Who",
         "ok": true,
         "why": "Ларри отвечает «Мама и папа» — это люди. Значит, *Who*, «кто»."
        },
        {
         "t": "What",
         "why": "*What* — «что». Ларри называет людей — нужно *Who*, «кто»."
        }
       ]
      },
      {
       "who": 1,
       "t": "Mum and Dad."
      },
      {
       "who": 0,
       "t": "___ are you going to travel?",
       "opts": [
        {
         "t": "How",
         "ok": true,
         "why": "Ларри отвечает «На самолёте» — это как, на чём. Значит, *How*."
        },
        {
         "t": "Why",
         "why": "*Why* — «почему». А Ларри отвечает, на чём поедет, — нужно *How*."
        }
       ]
      },
      {
       "who": 1,
       "t": "By plane!"
      },
      {
       "who": 0,
       "t": "___ do you like the seaside?",
       "opts": [
        {
         "t": "Why",
         "ok": true,
         "why": "Ларри отвечает «Потому что …» — значит, спросили *Why*, «почему»."
        },
        {
         "t": "Where",
         "why": "*Where* — «где, куда». Ларри отвечает *Because* … — так отвечают на *Why*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Because I love swimming!"
      }
     ],
     "why": "Куда — *Where*, когда — *When*, кто — *Who*, как, на чём — *How*, почему — *Why*.",
     "retry": {
      "names": [
       "Mum",
       "Larry"
      ],
      "scene": "Ларри в летнем лагере. Мама звонит ему по телефону.",
      "lines": [
       {
        "who": 0,
        "t": "Hello, Larry! ___ are you?",
        "opts": [
         {
          "t": "How",
          "ok": true,
          "why": "*How are you?* — «Как дела?» Ларри отвечает «Хорошо!» — значит, *How*."
         },
         {
          "t": "Who",
          "why": "*Who are you?* — «Кто ты?» Маме не нужно спрашивать, кто её сын. Ларри отвечает «Хорошо!» — нужно *How*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I'm fine, Mum! The summer camp is great!"
       },
       {
        "who": 0,
        "t": "___ is your new friend?",
        "opts": [
         {
          "t": "Who",
          "ok": true,
          "why": "Ларри отвечает, как зовут друга, — это кто. Значит, *Who*."
         },
         {
          "t": "Where",
          "why": "*Where* — «где». Ларри отвечает, кто его друг, — нужно *Who*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Tom. He's nine."
       },
       {
        "who": 0,
        "t": "___ do you do in the morning?",
        "opts": [
         {
          "t": "What",
          "ok": true,
          "why": "Ларри отвечает, что они делают, — значит, *What*, «что»."
         },
         {
          "t": "When",
          "why": "*When* — «когда». А Ларри рассказывает, что они делают, — нужно *What*."
         }
        ]
       },
       {
        "who": 1,
        "t": "We swim and play football."
       },
       {
        "who": 0,
        "t": "___ are you going to come home?",
        "opts": [
         {
          "t": "When",
          "ok": true,
          "why": "Ларри отвечает «В воскресенье» — это когда. Значит, *When*."
         },
         {
          "t": "Why",
          "why": "*Why* — «почему». А Ларри отвечает «в воскресенье» — это когда, нужно *When*."
         }
        ]
       },
       {
        "who": 1,
        "t": "On Sunday. See you, Mum!"
       }
      ],
      "why": "Как — *How*, кто — *Who*, что — *What*, когда — *When*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Сначала слово-вопрос, потом *are*, потом *you*.",
   "items": [
    {
     "ru": "Куда ты поедешь этим летом?",
     "words": [
      "Where",
      "are",
      "you",
      "going",
      "to",
      "go",
      "this",
      "summer"
     ],
     "extra": [
      "When"
     ],
     "answer": "Where are you going to go this summer?",
     "why": "«Куда» — *Where*. Потом *are you going to go*.",
     "extraWhy": {
      "When": "*When* — «когда». А спрашиваем «куда» — *Where*."
     },
     "wrong": [
      {
       "a": "Where you are going to go this summer",
       "why": "В вопросе *are* стоит перед you: Where *are you* going to go?"
      }
     ],
     "retry": {
      "ru": "На чём ты поедешь?",
      "words": [
       "How",
       "are",
       "you",
       "going",
       "to",
       "travel"
      ],
      "extra": [
       "Who"
      ],
      "answer": "How are you going to travel?",
      "why": "«Как, на чём» — *How*. Потом *are you going to travel*.",
      "extraWhy": {
       "Who": "*Who* — «кто». А спрашиваем «на чём» — *How*."
      },
      "wrong": [
       {
        "a": "How you are going to travel",
        "why": "В вопросе *are* стоит перед you: How *are you* going to travel?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Подходит ли ответ?",
   "hint": "Посмотри на первое слово вопроса и подумай, что хотят узнать: кто, что, где, когда, почему или как.",
   "items": [
    {
     "q": "Подходит ли ответ к вопросу?",
     "labels": [
      "Подходит",
      "Мимо"
     ],
     "rows": [
      {
       "s": "Where is Granny? — In the garden.",
       "ok": true,
       "why": "*Where* — «где». «В саду» — это место, подходит.",
       "brief": "Где? — В саду. Подходит."
      },
      {
       "s": "When is your birthday? — In the park.",
       "ok": false,
       "why": "*When* — «когда». Нужно время: In May. А «в парке» — ответ на *Where*.",
       "brief": "When — про время, а тут место."
      },
      {
       "s": "Who is that girl? — My sister, Lulu.",
       "ok": true,
       "why": "*Who* — «кто». «Моя сестра Лулу» — подходит.",
       "brief": "Кто? — Сестра. Подходит."
      },
      {
       "s": "Why are you sad? — In July.",
       "ok": false,
       "why": "*Why* — «почему». Нужна причина: Because … А «в июле» — ответ на *When*.",
       "brief": "Why — нужно Because …"
      },
      {
       "s": "How do you go to school? — By bus.",
       "ok": true,
       "why": "*How* — «как». «На автобусе» — подходит.",
       "brief": "Как? — На автобусе. Подходит."
      }
     ],
     "why": "*Who* — кто, *What* — что, *Where* — где, куда, *When* — когда, *Why* — почему, *How* — как.",
     "retry": {
      "q": "Подходит ли ответ к вопросу?",
      "labels": [
       "Подходит",
       "Мимо"
      ],
      "rows": [
       {
        "s": "What is in your bag? — A hat and sunglasses.",
        "ok": true,
        "why": "*What* — «что». Ответ называет вещи — подходит.",
        "brief": "Что? — Шляпа и очки. Подходит."
       },
       {
        "s": "Where are you going? — Tomorrow.",
        "ok": false,
        "why": "*Where* — «куда». Нужно место: To the beach. А «завтра» — ответ на *When*.",
        "brief": "Where — про место, а тут время."
       },
       {
        "s": "When do you get up? — At seven.",
        "ok": true,
        "why": "*When* — «когда». «В семь» — подходит.",
        "brief": "Когда? — В семь. Подходит."
       },
       {
        "s": "Who is in the car? — Because it's hot.",
        "ok": false,
        "why": "*Who* — «кто». Нужен человек: My dad. А *Because* … — ответ на *Why*.",
        "brief": "Who — нужен человек."
       },
       {
        "s": "Why do you like summer? — Because I can swim.",
        "ok": true,
        "why": "*Why* — «почему». Ответ с *Because* — подходит.",
        "brief": "Почему? — Потому что … Подходит."
       }
      ],
      "why": "*Who* — кто, *What* — что, *Where* — где, куда, *When* — когда, *Why* — почему, *How* — как."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Какой ответ лишний?",
   "say": "Три ответа подходят к вопросу, а один — нет.",
   "hint": "Посмотри на первое слово вопроса: что хотят узнать?",
   "items": [
    {
     "q": "Where are you going to go this summer?",
     "cards": [
      {
       "t": "To the seaside.",
       "why": "Подходит: «На море» — это куда."
      },
      {
       "t": "To Moscow.",
       "why": "Подходит: «В Москву» — это куда."
      },
      {
       "t": "In August.",
       "ok": true,
       "why": "«В августе» — это когда, ответ на *When*. А *Where* — «куда»: нужно место."
      },
      {
       "t": "To my granny's house.",
       "why": "Подходит: «К бабушке» — это куда."
      }
     ],
     "why": "*Where?* — «Куда?» Отвечаем, куда: to the seaside, to Moscow.",
     "retry": {
      "q": "When are you going to go to the zoo?",
      "cards": [
       {
        "t": "On Saturday.",
        "why": "Подходит: «В субботу» — это когда."
       },
       {
        "t": "Tomorrow.",
        "why": "Подходит: «Завтра» — это когда."
       },
       {
        "t": "With my dad.",
        "ok": true,
        "why": "«С папой» — это с кем, а не когда. *When* — «когда»: нужно время."
       },
       {
        "t": "In the morning.",
        "why": "Подходит: «Утром» — это когда."
       }
      ],
      "why": "*When?* — «Когда?» Отвечаем, когда: on Saturday, tomorrow, in the morning."
     }
    }
   ]
  }
 ]
};
