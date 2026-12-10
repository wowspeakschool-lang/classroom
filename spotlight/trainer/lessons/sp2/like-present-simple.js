/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-like-present-simple",
 "grade": 2,
 "group": "7-9",
 "module": "Module 2 · My Birthday!",
 "topic": "Present Simple",
 "title": "I like / he likes, Do you like…?",
 "memo": {
  "rule": "*like* — «люблю, нравится». Про *него* или *неё* говорим like{o:s} — с буквой {o:-s}.",
  "table": {
   "head": [
    "",
    "I, you",
    "{b:he, she}\nLulu, Mum"
   ],
   "rows": [
    [
     "{g:Люблю}",
     "I like chips.\nЯ люблю чипсы.",
     "She like{o:s} chips.\nОна любит чипсы."
    ],
    [
     "{r:Не люблю}",
     "I {r:don't} like eggs.\nЯ не люблю яйца.",
     "She {r:doesn't} like eggs.\nОна не любит яйца."
    ],
    [
     "{p:Вопрос}",
     "{p:Do} you like cheese?\nТы любишь сыр?",
     "{p:Does} she like cheese?\nОна любит сыр?"
    ],
    [
     "Ответ",
     "Yes, I {g:do}.\nNo, I {r:don't}.",
     "Yes, she {g:does}.\nNo, she {r:doesn't}."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Grandma like cheese.",
    "good": "Grandma likes cheese.",
    "why": "Grandma — она (*she*), нужно *-s*."
   },
   {
    "bad": "Lulu doesn't likes eggs.",
    "good": "Lulu doesn't like eggs.",
    "why": "После *doesn't* и *Does* -s не нужна."
   },
   {
    "bad": "Do you like pizza? — Yes, I like.",
    "good": "Do you like pizza? — Yes, I do.",
    "why": "В коротком ответе — *do*, а не like."
   }
  ],
  "remember": "Буква {o:-s} — только в she like{o:s}. После *doesn't* и *Does* — просто *like*: Does she like…?",
  "examples": [
   {
    "en": "I like chocolate! Yummy!",
    "ru": "Я люблю шоколад! Вкусно!"
   },
   {
    "en": "Larry likes burgers.",
    "ru": "Ларри любит бургеры."
   },
   {
    "en": "Lulu doesn't like eggs.",
    "ru": "Лулу не любит яйца."
   },
   {
    "en": "Do you like cheese? — Yes, I do.",
    "ru": "Ты любишь сыр? — Да."
   },
   {
    "en": "Does Nanny Shine like pizza? — No, she doesn't.",
    "ru": "Нэнни Шайн любит пиццу? — Нет."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "like или likes?",
   "say": "Какое слово встанет вместо точек? Разложи карточки.",
   "hint": "I, you — *like*. He, she, Lulu, Dad — *likes*. После don't, doesn't, Do, Does — просто *like*.",
   "items": [
    {
     "cols": [
      "*like*",
      "*likes*"
     ],
     "why": "*likes* — когда говорим про него или про неё: he, she, Lulu, Dad. *like* — с I и you, а ещё после don't, doesn't и в вопросе после Do / Does.",
     "cards": [
      {
       "t": "I … burgers.",
       "c": 0,
       "why": "С *I* — просто *like*: I like burgers."
      },
      {
       "t": "Do you … chips?",
       "c": 0,
       "why": "С *you* — *like*: Do you like chips?"
      },
      {
       "t": "Lulu doesn't … eggs.",
       "c": 0,
       "why": "После *doesn't* — просто *like*, без -s: Lulu doesn't like eggs."
      },
      {
       "t": "Does Mum … cheese?",
       "c": 0,
       "why": "После *Does* — просто *like*: Does Mum like cheese?"
      },
      {
       "t": "Dad … pizza.",
       "c": 1,
       "why": "Dad — это *he* (он), поэтому *likes*: Dad likes pizza."
      },
      {
       "t": "She … chocolate.",
       "c": 1,
       "why": "*She* — она, поэтому *likes*: She likes chocolate."
      },
      {
       "t": "Chuckles … bananas.",
       "c": 1,
       "why": "Chuckles — это *he* (он), поэтому *likes*: Chuckles likes bananas."
      }
     ],
     "retry": {
      "cols": [
       "*like*",
       "*likes*"
      ],
      "why": "*likes* — когда говорим про него или про неё: he, she, Lulu, Dad. *like* — с I и you, а ещё после don't, doesn't и в вопросе после Do / Does.",
      "cards": [
       {
        "t": "I … ice cream.",
        "c": 0,
        "why": "С *I* — просто *like*: I like ice cream."
       },
       {
        "t": "Do you … apples?",
        "c": 0,
        "why": "С *you* — *like*: Do you like apples?"
       },
       {
        "t": "Larry doesn't … cheese.",
        "c": 0,
        "why": "После *doesn't* — просто *like*, без -s: Larry doesn't like cheese."
       },
       {
        "t": "Does Grandma … chips?",
        "c": 0,
        "why": "После *Does* — просто *like*: Does Grandma like chips?"
       },
       {
        "t": "Grandpa … eggs.",
        "c": 1,
        "why": "Grandpa — это *he* (он), поэтому *likes*: Grandpa likes eggs."
       },
       {
        "t": "He … burgers.",
        "c": 1,
        "why": "*He* — он, поэтому *likes*: He likes burgers."
       },
       {
        "t": "Lulu … chocolate.",
        "c": 1,
        "why": "Lulu — это *she* (она), поэтому *likes*: Lulu likes chocolate."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "День рождения Лулу",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "На *Do you …?* отвечаем *I do* или *I don't*. На *Does she …?* — *she does* или *she doesn't*. Про него и про неё — *likes*.",
   "items": [
    {
     "names": [
      "Lulu",
      "Larry"
     ],
     "scene": "У Лулу день рождения. Ларри помогает ей накрыть на стол.",
     "lines": [
      {
       "who": 0,
       "t": "Larry, do you like pizza?"
      },
      {
       "who": 1,
       "t": "Yes, I ___! Yummy!",
       "opts": [
        {
         "t": "do",
         "ok": true,
         "why": "Спросили *Do you like …?* — отвечаем *Yes, I do.*"
        },
        {
         "t": "does",
         "why": "*does* — для he и she. Про себя (I) отвечаем *Yes, I do.*"
        },
        {
         "t": "like",
         "why": "В кратком ответе like не повторяем: не «Yes, I like», а *Yes, I do.*"
        }
       ]
      },
      {
       "who": 0,
       "t": "Do you like eggs?"
      },
      {
       "who": 1,
       "t": "No, I ___. Yuk!",
       "opts": [
        {
         "t": "don't",
         "ok": true,
         "why": "*No* — «нет». Про себя (I): *No, I don't.*"
        },
        {
         "t": "doesn't",
         "why": "*doesn't* — для he и she. Про себя (I): *No, I don't.*"
        },
        {
         "t": "do",
         "why": "*No* — это «нет», значит нужно *don't*: No, I don't."
        }
       ]
      },
      {
       "who": 1,
       "t": "___ Nanny Shine like chocolate?",
       "opts": [
        {
         "t": "Does",
         "ok": true,
         "why": "Nanny Shine — это *she* (она), поэтому *Does*: Does Nanny Shine like chocolate?"
        },
        {
         "t": "Do",
         "why": "*Do* — для you и I. Про неё (she) спрашиваем *Does*: Does Nanny Shine like chocolate?"
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, she ___!",
       "opts": [
        {
         "t": "does",
         "ok": true,
         "why": "Спросили *Does …?* — отвечаем *Yes, she does.*"
        },
        {
         "t": "do",
         "why": "Про неё (she) отвечаем *does*: Yes, she does."
        },
        {
         "t": "likes",
         "why": "В кратком ответе like не повторяем: *Yes, she does.*"
        }
       ]
      },
      {
       "who": 0,
       "t": "And Chuckles ___ bananas!",
       "opts": [
        {
         "t": "likes",
         "ok": true,
         "why": "Chuckles — это *he* (он), поэтому *likes*, с -s."
        },
        {
         "t": "like",
         "why": "Про него (Chuckles) говорим *likes* — с -s: Chuckles likes bananas."
        }
       ]
      }
     ],
     "why": "*Do you …?* — Yes, I do. / No, I don't. *Does she …?* — Yes, she does. / No, she doesn't. Про него и про неё — *likes*.",
     "retry": {
      "names": [
       "Dad",
       "Lulu"
      ],
      "scene": "Папа идёт в магазин и спрашивает Лулу, что купить.",
      "lines": [
       {
        "who": 0,
        "t": "Lulu, do you like cheese?"
       },
       {
        "who": 1,
        "t": "No, I ___.",
        "opts": [
         {
          "t": "don't",
          "ok": true,
          "why": "*No* — «нет». Про себя (I): *No, I don't.*"
         },
         {
          "t": "doesn't",
          "why": "*doesn't* — для he и she. Про себя (I): *No, I don't.*"
         },
         {
          "t": "do",
          "why": "*No* — это «нет», значит нужно *don't*: No, I don't."
         }
        ]
       },
       {
        "who": 0,
        "t": "Do you like ice cream?"
       },
       {
        "who": 1,
        "t": "Yes, I ___! Yummy!",
        "opts": [
         {
          "t": "do",
          "ok": true,
          "why": "Спросили *Do you like …?* — отвечаем *Yes, I do.*"
         },
         {
          "t": "does",
          "why": "*does* — для he и she. Про себя (I) отвечаем *Yes, I do.*"
         },
         {
          "t": "like",
          "why": "В кратком ответе like не повторяем: не «Yes, I like», а *Yes, I do.*"
         }
        ]
       },
       {
        "who": 0,
        "t": "___ Grandma like burgers?",
        "opts": [
         {
          "t": "Does",
          "ok": true,
          "why": "Grandma — это *she* (она), поэтому *Does*: Does Grandma like burgers?"
         },
         {
          "t": "Do",
          "why": "*Do* — для you и I. Про неё (she) спрашиваем *Does*: Does Grandma like burgers?"
         }
        ]
       },
       {
        "who": 1,
        "t": "No, she ___.",
        "opts": [
         {
          "t": "doesn't",
          "ok": true,
          "why": "*No* — «нет». Про неё (she): *No, she doesn't.*"
         },
         {
          "t": "don't",
          "why": "*don't* — для I и you. Про неё (she): *No, she doesn't.*"
         },
         {
          "t": "does",
          "why": "*No* — это «нет», значит нужно *doesn't*: No, she doesn't."
         }
        ]
       },
       {
        "who": 1,
        "t": "But she ___ chips!",
        "opts": [
         {
          "t": "likes",
          "ok": true,
          "why": "Grandma — это *she* (она), поэтому *likes*, с -s."
         },
         {
          "t": "like",
          "why": "Про неё (Grandma) говорим *likes* — с -s: she likes chips."
         }
        ]
       }
      ],
      "why": "*Do you …?* — Yes, I do. / No, I don't. *Does she …?* — Yes, she does. / No, she doesn't. Про него и про неё — *likes*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три предложения правильные, а в одном ошибка. Найди его!",
   "hint": "I, you — *like*. He, she, Lulu, Grandma — *likes*. После doesn't — просто *like*.",
   "items": [
    {
     "q": "Какое предложение с ошибкой?",
     "cards": [
      {
       "t": "I like chips.",
       "why": "Правильно: с *I* — *like*."
      },
      {
       "t": "Lulu likes pizza.",
       "why": "Правильно: Lulu — она, поэтому *likes*."
      },
      {
       "t": "Dad doesn't like eggs.",
       "why": "Правильно: после *doesn't* — просто *like*."
      },
      {
       "t": "Grandma like cheese.",
       "ok": true,
       "why": "Grandma — она (*she*), нужно *likes*: Grandma likes cheese."
      }
     ],
     "why": "I, you — *like*. He, she — *likes*. После doesn't — просто *like*.",
     "retry": {
      "q": "Какое предложение с ошибкой?",
      "cards": [
       {
        "t": "I like burgers.",
        "why": "Правильно: с *I* — *like*."
       },
       {
        "t": "Lulu doesn't likes eggs.",
        "ok": true,
        "why": "После *doesn't* буква -s не нужна: Lulu doesn't like eggs."
       },
       {
        "t": "Larry likes ice cream.",
        "why": "Правильно: Larry — он, поэтому *likes*."
       },
       {
        "t": "Mum doesn't like chips.",
        "why": "Правильно: после *doesn't* — просто *like*."
       }
      ],
      "why": "I, you — *like*. He, she — *likes*. После doesn't — просто *like*."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини английское предложение с переводом.",
   "hint": "*like* — любить, *don't like* / *doesn't like* — не любить. *Do* или *Does* в начале — это вопрос.",
   "items": [
    {
     "pairs": [
      {
       "l": "I like eggs.",
       "r": "Я люблю яйца.",
       "why": "*I like* — я люблю."
      },
      {
       "l": "I don't like eggs.",
       "r": "Я не люблю яйца.",
       "why": "*I don't like* — я не люблю."
      },
      {
       "l": "She likes eggs.",
       "r": "Она любит яйца.",
       "why": "*She likes* — она любит."
      },
      {
       "l": "She doesn't like eggs.",
       "r": "Она не любит яйца.",
       "why": "*She doesn't like* — она не любит."
      },
      {
       "l": "Do you like eggs?",
       "r": "Ты любишь яйца?",
       "why": "*Do* в начале — это вопрос: Ты любишь …?"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I like cheese.",
        "r": "Я люблю сыр.",
        "why": "*I like* — я люблю."
       },
       {
        "l": "I don't like cheese.",
        "r": "Я не люблю сыр.",
        "why": "*I don't like* — я не люблю."
       },
       {
        "l": "He likes cheese.",
        "r": "Он любит сыр.",
        "why": "*He likes* — он любит."
       },
       {
        "l": "He doesn't like cheese.",
        "r": "Он не любит сыр.",
        "why": "*He doesn't like* — он не любит."
       },
       {
        "l": "Do you like cheese?",
        "r": "Ты любишь сыр?",
        "why": "*Do* в начале — это вопрос: Ты любишь …?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки в рассказе Ларри",
   "hint": "Проверь каждое like и likes: про кого это сказано? После doesn't и Does буква -s не нужна.",
   "items": [
    {
     "task": "Нажми на все слова *like* и *likes*, которые стоят неправильно.",
     "text": "This is my grandpa. He like cheese. He doesn't likes eggs. I like eggs. Grandma likes chips.",
     "ok": [
      5,
      9
     ],
     "notes": {
      "5": "Grandpa — это *he* (он), нужно *likes*: He likes cheese.",
      "9": "После *doesn't* буква -s не нужна: He doesn't like eggs.",
      "12": "С *I* — *like*. Здесь всё верно.",
      "15": "Grandma — она, поэтому *likes*. Здесь всё верно."
     },
     "why": "He, she — *likes*. I — *like*. После doesn't — просто *like*.",
     "retry": {
      "task": "Нажми на все слова *like* и *likes*, которые стоят неправильно.",
      "text": "This is Lulu. She likes ice cream. I likes ice cream too! Lulu doesn't like cheese. Does she likes chips?",
      "ok": [
       8,
       18
      ],
      "notes": {
       "4": "*She* — она, поэтому *likes*. Здесь всё верно.",
       "8": "С *I* — просто *like*: I like ice cream too!",
       "14": "После *doesn't* — просто *like*. Здесь всё верно.",
       "18": "После *Does* буква -s не нужна: Does she like chips?"
      },
      "why": "He, she — *likes*. I — *like*. После doesn't и Does — просто *like*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее!",
   "hint": "С you — *Do*. С he, she — *Does* и *doesn't*. После них — просто *like*.",
   "items": [
    {
     "ru": "Лулу любит пиццу?",
     "words": [
      "Does",
      "Lulu",
      "like",
      "pizza"
     ],
     "extra": [
      "likes"
     ],
     "answer": "Does Lulu like pizza?",
     "why": "Lulu — она, поэтому вопрос начинается с *Does*. После Does — просто *like*.",
     "wrong": [
      {
       "a": "Lulu does like pizza",
       "why": "Так получился не вопрос. В вопросе *Does* стоит первым: Does Lulu like pizza?"
      }
     ],
     "extraWhy": {
      "likes": "После *Does* буква -s не нужна: Does Lulu like pizza?"
     },
     "retry": {
      "ru": "Мама любит шоколад?",
      "words": [
       "Does",
       "Mum",
       "like",
       "chocolate"
      ],
      "extra": [
       "likes"
      ],
      "answer": "Does Mum like chocolate?",
      "why": "Mum — она, поэтому вопрос начинается с *Does*. После Does — просто *like*.",
      "wrong": [
       {
        "a": "Mum does like chocolate",
        "why": "Так получился не вопрос. В вопросе *Does* стоит первым: Does Mum like chocolate?"
       }
      ],
      "extraWhy": {
       "likes": "После *Does* буква -s не нужна: Does Mum like chocolate?"
      }
     }
    },
    {
     "ru": "Ты любишь бананы?",
     "words": [
      "Do",
      "you",
      "like",
      "bananas"
     ],
     "extra": [
      "Does"
     ],
     "answer": "Do you like bananas?",
     "why": "Спрашиваем *you* — вопрос начинается с *Do*: Do you like bananas?",
     "wrong": [
      {
       "a": "You do like bananas",
       "why": "Так получился не вопрос. В вопросе *Do* стоит первым: Do you like bananas?"
      }
     ],
     "extraWhy": {
      "Does": "*Does* — для he и she. С *you* — *Do*: Do you like bananas?"
     },
     "retry": {
      "ru": "Ты любишь мороженое?",
      "words": [
       "Do",
       "you",
       "like",
       "ice",
       "cream"
      ],
      "extra": [
       "Does"
      ],
      "answer": "Do you like ice cream?",
      "why": "Спрашиваем *you* — вопрос начинается с *Do*: Do you like ice cream?",
      "wrong": [
       {
        "a": "You do like ice cream",
        "why": "Так получился не вопрос. В вопросе *Do* стоит первым: Do you like ice cream?"
       }
      ],
      "extraWhy": {
       "Does": "*Does* — для he и she. С *you* — *Do*: Do you like ice cream?"
      }
     }
    },
    {
     "ru": "Ларри не любит сыр.",
     "words": [
      "Larry",
      "doesn't",
      "like",
      "cheese"
     ],
     "extra": [
      "likes"
     ],
     "answer": "Larry doesn't like cheese.",
     "why": "Larry — он, поэтому *doesn't*. После doesn't — просто *like*.",
     "wrong": [
      {
       "a": "doesn't Larry like cheese",
       "why": "Так получился вопрос. А нужно просто сказать: Larry doesn't like cheese."
      }
     ],
     "extraWhy": {
      "likes": "После *doesn't* буква -s не нужна: Larry doesn't like cheese."
     },
     "retry": {
      "ru": "Бабушка не любит яйца.",
      "words": [
       "Grandma",
       "doesn't",
       "like",
       "eggs"
      ],
      "extra": [
       "likes"
      ],
      "answer": "Grandma doesn't like eggs.",
      "why": "Grandma — она, поэтому *doesn't*. После doesn't — просто *like*.",
      "wrong": [
       {
        "a": "doesn't Grandma like eggs",
        "why": "Так получился вопрос. А нужно просто сказать: Grandma doesn't like eggs."
       }
      ],
      "extraWhy": {
       "likes": "После *doesn't* буква -s не нужна: Grandma doesn't like eggs."
      }
     }
    }
   ]
  }
 ]
};
