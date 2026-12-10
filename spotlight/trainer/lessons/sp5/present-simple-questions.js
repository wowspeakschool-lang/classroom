/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-present-simple-questions",
 "grade": 5,
 "group": "10+",
 "module": "Module 5 · World animals",
 "topic": "Present Simple",
 "title": "Present Simple: don't / doesn't, вопросы и краткие ответы",
 "memo": {
  "rule": "Отрицание и вопрос в Present Simple строим с помощником *do / does*. После него глагол — *как в словаре*, без -s.",
  "table": {
   "head": [
    "",
    "I, you, we, they",
    "he, she, it"
   ],
   "rows": [
    [
     "{r:Нет}",
     "I {r:don't} like snakes.\nЯ не люблю змей.",
     "She {r:doesn't} like snakes.\nОна не любит змей."
    ],
    [
     "{p:Вопрос}",
     "{p:Do} you like cats?\nТы любишь кошек?",
     "{p:Does} he like cats?\nОн любит кошек?"
    ],
    [
     "Краткий ответ",
     "Yes, I {g:do}.\nNo, I {r:don't}.\nДа. / Нет.",
     "Yes, he {g:does}.\nNo, he {r:doesn't}.\nДа. / Нет."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "She doesn't likes milk.",
    "good": "She doesn't like milk.",
    "why": "После *doesn't* глагол без -s."
   },
   {
    "bad": "Do your dog eat meat?",
    "good": "Does your dog eat meat?",
    "why": "Собака одна — это *it*, нужно *Does*."
   },
   {
    "bad": "Do you like cats? — Yes, I like.",
    "good": "Do you like cats? — Yes, I do.",
    "why": "В кратком ответе — *do / does*, а не глагол."
   }
  ],
  "remember": "{o:-s} «переезжает» в does: She like{o:s} milk. → She do{o:es}n't like milk. → Do{o:es} she like milk?",
  "note": "*don't* = do not, *doesn't* = does not. Краткий ответ повторяет do / does и местоимение: Does Tom swim? — Yes, *he does*.",
  "examples": [
   {
    "en": "Lions don't eat grass.",
    "ru": "Львы не едят траву."
   },
   {
    "en": "My cat doesn't like water.",
    "ru": "Моя кошка не любит воду."
   },
   {
    "en": "Do you like snakes? — No, I don't.",
    "ru": "Ты любишь змей? — Нет."
   },
   {
    "en": "Does your parrot talk? — Yes, it does.",
    "ru": "Твой попугай говорит? — Да."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Do или Does?",
   "say": "С чего начнётся вопрос? Разложи карточки.",
   "hint": "I, you, we, they и «много» — *Do*. He, she, it и «один» — *Does*.",
   "items": [
    {
     "cols": [
      "{p:Do} …?",
      "{p:Does} …?"
     ],
     "why": "Do — с I, you, we, they (и «много»); Does — с he, she, it (и «один»).",
     "cards": [
      {
       "t": "… you like snakes?",
       "c": 0,
       "why": "*you* → *Do*."
      },
      {
       "t": "… lions sleep a lot?",
       "c": 0,
       "why": "Львов много — *they* → *Do*."
      },
      {
       "t": "… your parents work at the zoo?",
       "c": 0,
       "why": "Родителей двое — *they* → *Do*."
      },
      {
       "t": "… we need tickets?",
       "c": 0,
       "why": "*we* → *Do*."
      },
      {
       "t": "… your cat eat fish?",
       "c": 1,
       "why": "Кошка одна — *it* → *Does*."
      },
      {
       "t": "… Tom play the guitar?",
       "c": 1,
       "why": "Том — *he* → *Does*."
      },
      {
       "t": "… your grandma live in a village?",
       "c": 1,
       "why": "Бабушка — *she* → *Does*."
      },
      {
       "t": "… it live in Africa?",
       "c": 1,
       "why": "*it* → *Does*."
      }
     ],
     "retry": {
      "cols": [
       "{p:Do} …?",
       "{p:Does} …?"
      ],
      "why": "Do — с I, you, we, they (и «много»); Does — с he, she, it (и «один»).",
      "cards": [
       {
        "t": "… they live in Australia?",
        "c": 0,
        "why": "*they* → *Do*."
       },
       {
        "t": "… your friends speak English?",
        "c": 0,
        "why": "Друзей много — *they* → *Do*."
       },
       {
        "t": "… you and Kate walk to school?",
        "c": 0,
        "why": "Ты и Кейт — это *you* (вы) → *Do*."
       },
       {
        "t": "… penguins fly?",
        "c": 0,
        "why": "Пингвинов много — *they* → *Do*."
       },
       {
        "t": "… your sister like horses?",
        "c": 1,
        "why": "Сестра — *she* → *Does*."
       },
       {
        "t": "… a parrot talk?",
        "c": 1,
        "why": "Попугай один — *it* → *Does*."
       },
       {
        "t": "… Mr Brown work at the zoo?",
        "c": 1,
        "why": "Мистер Браун — *he* → *Does*."
       },
       {
        "t": "… she go to bed early?",
        "c": 1,
        "why": "*she* → *Does*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи «нет»",
   "say": "Сделай предложение отрицательным.",
   "hint": "I, you, we, they — *don't*; he, she, it — *doesn't*. После don't / doesn't глагол без -s.",
   "items": [
    {
     "src": "My cat likes milk.",
     "task": "Напиши: моя кошка *не* любит молоко.",
     "answers": [
      "My cat doesn't like milk.",
      "My cat does not like milk."
     ],
     "why": "Кошка одна — *doesn't*, а -s у глагола уходит: *doesn't like*.",
     "wrong": [
      {
       "a": [
        "My cat doesn't likes milk.",
        "My cat does not likes milk."
       ],
       "why": "-s уже есть в does. После doesn't глагол без -s: *doesn't like*."
      },
      {
       "a": [
        "My cat don't like milk.",
        "My cat do not like milk."
       ],
       "why": "Кошка одна — *it*, нужно *doesn't*."
      },
      {
       "a": [
        "My cat not likes milk.",
        "My cat not like milk."
       ],
       "why": "Одного not мало — нужен помощник: *doesn't like*."
      }
     ],
     "other": "Вставь doesn't перед глаголом и убери у глагола -s.",
     "retry": {
      "src": "My brother plays the guitar.",
      "task": "Напиши: мой брат *не* играет на гитаре.",
      "answers": [
       "My brother doesn't play the guitar.",
       "My brother does not play the guitar."
      ],
      "why": "Брат — *he*: *doesn't*, а -s у глагола уходит: *doesn't play*.",
      "wrong": [
       {
        "a": [
         "My brother doesn't plays the guitar.",
         "My brother does not plays the guitar."
        ],
        "why": "-s уже есть в does. После doesn't глагол без -s: *doesn't play*."
       },
       {
        "a": [
         "My brother don't play the guitar.",
         "My brother do not play the guitar."
        ],
        "why": "Брат — *he*, нужно *doesn't*."
       },
       {
        "a": [
         "My brother not plays the guitar.",
         "My brother not play the guitar."
        ],
        "why": "Одного not мало — нужен помощник: *doesn't play*."
       }
      ],
      "other": "Вставь doesn't перед глаголом и убери у глагола -s."
     }
    },
    {
     "src": "Penguins fly.",
     "task": "Напиши: пингвины *не* летают.",
     "answers": [
      "Penguins don't fly.",
      "Penguins do not fly."
     ],
     "why": "Пингвинов много — *they*: *don't fly*.",
     "wrong": [
      {
       "a": [
        "Penguins doesn't fly.",
        "Penguins does not fly."
       ],
       "why": "Пингвинов много — *they*, нужно *don't*."
      },
      {
       "a": [
        "Penguins not fly."
       ],
       "why": "Одного not мало — нужен помощник: *don't fly*."
      }
     ],
     "other": "Вставь don't перед глаголом.",
     "retry": {
      "src": "We go to school on Sundays.",
      "task": "Напиши: мы *не* ходим в школу по воскресеньям.",
      "answers": [
       "We don't go to school on Sundays.",
       "We do not go to school on Sundays."
      ],
      "why": "*we* — *don't go*.",
      "wrong": [
       {
        "a": [
         "We doesn't go to school on Sundays.",
         "We does not go to school on Sundays."
        ],
        "why": "С *we* — *don't*."
       },
       {
        "a": [
         "We not go to school on Sundays."
        ],
        "why": "Одного not мало — нужен помощник: *don't go*."
       }
      ],
      "other": "Вставь don't перед глаголом."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос и ответ",
   "say": "Соедини вопрос с кратким ответом.",
   "hint": "В ответе — местоимение вместо того, о ком спросили, и тот же помощник: Do → do / don't, Does → does / doesn't.",
   "items": [
    {
     "pairs": [
      {
       "l": "Does your sister like cats?",
       "r": "Yes, she does.",
       "why": "Сестра — *she*; Does → *does*."
      },
      {
       "l": "Do lions eat grass?",
       "r": "No, they don't.",
       "why": "Львы — *they*; Do → *don't*."
      },
      {
       "l": "Do you like snakes?",
       "r": "Yes, I do.",
       "why": "Спросили *you* — отвечаю про себя: *I do*."
      },
      {
       "l": "Do you and Tom walk to school?",
       "r": "Yes, we do.",
       "why": "Ты и Том — отвечаем *we do*."
      },
      {
       "l": "Does a penguin fly?",
       "r": "No, it doesn't.",
       "why": "Пингвин — *it*; Does → *doesn't*."
      },
      {
       "l": "Does your dad cook?",
       "r": "Yes, he does.",
       "why": "Папа — *he*; Does → *does*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Does your brother swim?",
        "r": "Yes, he does.",
        "why": "Брат — *he*; Does → *does*."
       },
       {
        "l": "Do zebras eat meat?",
        "r": "No, they don't.",
        "why": "Зебры — *they*; Do → *don't*."
       },
       {
        "l": "Do you like spiders?",
        "r": "No, I don't.",
        "why": "Спросили *you* — отвечаю про себя: *I don't*."
       },
       {
        "l": "Does your mum work at a hospital?",
        "r": "Yes, she does.",
        "why": "Мама — *she*; Does → *does*."
       },
       {
        "l": "Does this bird talk?",
        "r": "No, it doesn't.",
        "why": "Птица — *it*; Does → *doesn't*."
       },
       {
        "l": "Do you and Max play football?",
        "r": "Yes, we do.",
        "why": "Ты и Макс — отвечаем *we do*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери слово",
   "hint": "he, she, it — does / doesn't; I, you, we, they — do / don't. После do / does глагол как в словаре.",
   "items": [
    {
     "q": "___ your brother play football?",
     "opts": [
      {
       "t": "Does",
       "ok": true,
       "why": "Брат — *he*, поэтому *Does*."
      },
      {
       "t": "Do",
       "why": "Do — для I, you, we, they. Брат — *he*: *Does*."
      },
      {
       "t": "Is",
       "why": "*play* — обычный глагол, вопрос строим с помощником: *Does*."
      }
     ],
     "retry": {
      "q": "___ your friends like pizza?",
      "opts": [
       {
        "t": "Do",
        "ok": true,
        "why": "Друзей много — *they*, поэтому *Do*."
       },
       {
        "t": "Does",
        "why": "Does — для he, she, it. Друзей много: *Do*."
       },
       {
        "t": "Are",
        "why": "*like* — обычный глагол, вопрос строим с помощником: *Do*."
       }
      ]
     }
    },
    {
     "q": "Elephants ___ eat meat.",
     "opts": [
      {
       "t": "don't",
       "ok": true,
       "why": "Слонов много — *they*: *don't*."
      },
      {
       "t": "doesn't",
       "why": "doesn't — для he, she, it. Слонов много: *don't*."
      },
      {
       "t": "aren't",
       "why": "*eat* — обычный глагол, отрицание с помощником: *don't eat*."
      }
     ],
     "retry": {
      "q": "A zebra ___ eat meat.",
      "opts": [
       {
        "t": "doesn't",
        "ok": true,
        "why": "Зебра одна — *it*: *doesn't*."
       },
       {
        "t": "don't",
        "why": "don't — для I, you, we, they. Зебра одна: *doesn't*."
       },
       {
        "t": "isn't",
        "why": "*eat* — обычный глагол, отрицание с помощником: *doesn't eat*."
       }
      ]
     }
    },
    {
     "q": "Does your hamster ___ at night?",
     "opts": [
      {
       "t": "sleep",
       "ok": true,
       "why": "После *Does* глагол как в словаре: *sleep*."
      },
      {
       "t": "sleeps",
       "why": "-s уже есть в Does. Глагол без -s: *sleep*."
      },
      {
       "t": "sleeping",
       "why": "После Does — глагол как в словаре: *sleep*."
      }
     ],
     "retry": {
      "q": "Does Tom ___ the piano?",
      "opts": [
       {
        "t": "play",
        "ok": true,
        "why": "После *Does* глагол как в словаре: *play*."
       },
       {
        "t": "plays",
        "why": "-s уже есть в Does. Глагол без -s: *play*."
       },
       {
        "t": "playing",
        "why": "После Does — глагол как в словаре: *play*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "У ветеринара",
   "say": "Выбери слово в каждой реплике с пропуском.",
   "hint": "he, she, it — does / doesn't; I, you, we, they — do / don't. В кратком ответе повторяем do / does.",
   "items": [
    {
     "names": [
      "Dr Wilson",
      "Ann"
     ],
     "scene": "Энн принесла к ветеринару своего кролика Снежка.",
     "lines": [
      {
       "who": 0,
       "t": "Hello, Ann. What's wrong with your rabbit?"
      },
      {
       "who": 1,
       "t": "Snowy ___ eat his food.",
       "opts": [
        {
         "t": "doesn't",
         "ok": true,
         "why": "Кролик один — *he*: *doesn't eat*."
        },
        {
         "t": "don't",
         "why": "Кролик один — *he*, нужно *doesn't*."
        },
        {
         "t": "isn't",
         "why": "*eat* — обычный глагол, нужен помощник: *doesn't eat*."
        }
       ]
      },
      {
       "who": 0,
       "t": "___ he drink water?",
       "opts": [
        {
         "t": "Does",
         "ok": true,
         "why": "*he* → *Does*."
        },
        {
         "t": "Do",
         "why": "*he* → *Does*. Do — для I, you, we, they."
        },
        {
         "t": "Is",
         "why": "*drink* — обычный глагол, вопрос с помощником: *Does*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, he ___. But he sleeps all day.",
       "opts": [
        {
         "t": "does",
         "ok": true,
         "why": "Спросили *Does he…?* — отвечаем *Yes, he does*."
        },
        {
         "t": "do",
         "why": "Кролик — *he*, поэтому *does*."
        },
        {
         "t": "drinks",
         "why": "В кратком ответе повторяем помощник, а не глагол: *Yes, he does*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Do you give him carrots?"
      },
      {
       "who": 1,
       "t": "No, I ___. He only eats sweets.",
       "opts": [
        {
         "t": "don't",
         "ok": true,
         "why": "Спросили *Do you…?* — отвечаю про себя: *No, I don't*."
        },
        {
         "t": "doesn't",
         "why": "С *I* — *don't*."
        },
        {
         "t": "not",
         "why": "Краткий ответ: *No, I don't*. Одного not мало."
        }
       ]
      },
      {
       "who": 0,
       "t": "That's the problem! Rabbits need vegetables, not sweets."
      }
     ],
     "why": "he → does / doesn't, I → do / don't. В кратком ответе — помощник, а не глагол.",
     "retry": {
      "names": [
       "Dr Wilson",
       "Max"
      ],
      "scene": "Макс принёс к ветеринару своего попугая Полли.",
      "lines": [
       {
        "who": 0,
        "t": "Hello, Max. What's wrong with your parrot?"
       },
       {
        "who": 1,
        "t": "Polly ___ talk any more.",
        "opts": [
         {
          "t": "doesn't",
          "ok": true,
          "why": "Полли — *she*: *doesn't talk*."
         },
         {
          "t": "don't",
          "why": "Полли — *she*, нужно *doesn't*."
         },
         {
          "t": "isn't",
          "why": "*talk* — обычный глагол, нужен помощник: *doesn't talk*."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ she eat well?",
        "opts": [
         {
          "t": "Does",
          "ok": true,
          "why": "*she* → *Does*."
         },
         {
          "t": "Do",
          "why": "*she* → *Does*. Do — для I, you, we, they."
         },
         {
          "t": "Is",
          "why": "*eat* — обычный глагол, вопрос с помощником: *Does*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, she ___. She only eats a little.",
        "opts": [
         {
          "t": "doesn't",
          "ok": true,
          "why": "Спросили *Does she…?* — отвечаем *No, she doesn't*."
         },
         {
          "t": "don't",
          "why": "С *she* — *doesn't*."
         },
         {
          "t": "isn't",
          "why": "Спросили с Does — и отвечаем с does: *No, she doesn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Do you play with her?"
       },
       {
        "who": 1,
        "t": "Yes, I ___, every day!",
        "opts": [
         {
          "t": "do",
          "ok": true,
          "why": "Спросили *Do you…?* — отвечаю про себя: *Yes, I do*."
         },
         {
          "t": "does",
          "why": "С *I* — *do*."
         },
         {
          "t": "play",
          "why": "В кратком ответе повторяем помощник, а не глагол: *Yes, I do*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good. Let's have a look at her."
       }
      ],
      "why": "she → does / doesn't, I → do / don't. В кратком ответе — помощник, а не глагол."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Краткий ответ",
   "say": "Допиши краткий ответ одним словом.",
   "hint": "Ответ повторяет помощник из вопроса: Do → do / don't, Does → does / doesn't.",
   "items": [
    {
     "q": "Does your parrot talk? — Yes, it ___.",
     "answers": [
      "does"
     ],
     "why": "Спросили с *Does* — отвечаем *Yes, it does*.",
     "wrong": [
      {
       "a": [
        "talks"
       ],
       "why": "В кратком ответе — помощник, а не глагол: *does*."
      },
      {
       "a": [
        "do"
       ],
       "why": "Попугай — *it*, поэтому *does*."
      }
     ],
     "other": "Вопрос начинается с Does — повтори его в ответе.",
     "retry": {
      "q": "Does your mum drive? — Yes, she ___.",
      "answers": [
       "does"
      ],
      "why": "Спросили с *Does* — отвечаем *Yes, she does*.",
      "wrong": [
       {
        "a": [
         "drives"
        ],
        "why": "В кратком ответе — помощник, а не глагол: *does*."
       },
       {
        "a": [
         "do"
        ],
        "why": "Мама — *she*, поэтому *does*."
       }
      ],
      "other": "Вопрос начинается с Does — повтори его в ответе."
     }
    },
    {
     "q": "Do your friends play chess? — No, they ___.",
     "answers": [
      "don't",
      "do not"
     ],
     "why": "Спросили с *Do* — отвечаем *No, they don't*.",
     "wrong": [
      {
       "a": [
        "doesn't",
        "does not"
       ],
       "why": "Друзья — *they*, поэтому *don't*."
      },
      {
       "a": [
        "not"
       ],
       "why": "Одного not мало: *No, they don't*."
      }
     ],
     "other": "Ответ «нет» — помощник из вопроса + n't.",
     "retry": {
      "q": "Do your cousins live in London? — No, they ___.",
      "answers": [
       "don't",
       "do not"
      ],
      "why": "Спросили с *Do* — отвечаем *No, they don't*.",
      "wrong": [
       {
        "a": [
         "doesn't",
         "does not"
        ],
        "why": "Двоюродных братьев и сестёр несколько — *they*, поэтому *don't*."
       },
       {
        "a": [
         "not"
        ],
        "why": "Одного not мало: *No, they don't*."
       }
      ],
      "other": "Ответ «нет» — помощник из вопроса + n't."
     }
    },
    {
     "q": "Does your dog swim? — No, it ___.",
     "answers": [
      "doesn't",
      "does not"
     ],
     "why": "Спросили с *Does* — отвечаем *No, it doesn't*.",
     "wrong": [
      {
       "a": [
        "don't",
        "do not"
       ],
       "why": "Собака — *it*, поэтому *doesn't*."
      },
      {
       "a": [
        "not",
        "isn't"
       ],
       "why": "Спросили с Does — и отвечаем с does: *No, it doesn't*."
      }
     ],
     "other": "Ответ «нет» — помощник из вопроса + n't.",
     "retry": {
      "q": "Does Kate eat meat? — No, she ___.",
      "answers": [
       "doesn't",
       "does not"
      ],
      "why": "Спросили с *Does* — отвечаем *No, she doesn't*.",
      "wrong": [
       {
        "a": [
         "don't",
         "do not"
        ],
        "why": "Кейт — *she*, поэтому *doesn't*."
       },
       {
        "a": [
         "not",
         "isn't"
        ],
        "why": "Спросили с Does — и отвечаем с does: *No, she doesn't*."
       }
      ],
      "other": "Ответ «нет» — помощник из вопроса + n't."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь помощник (do / does, don't / doesn't), глагол после него (без -s) и краткий ответ (do / does, а не глагол).",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "She doesn't like spiders.",
       "ok": true,
       "why": "Здесь всё верно: she → *doesn't like*.",
       "brief": "she → doesn't like."
      },
      {
       "s": "Do your cat sleep on your bed?",
       "ok": false,
       "why": "Кошка одна — *Does*: *Does* your cat sleep on your bed?",
       "brief": "кошка одна → Does."
      },
      {
       "s": "He don't eat meat.",
       "ok": false,
       "why": "С *he* — doesn't: He *doesn't* eat meat.",
       "brief": "he → doesn't."
      },
      {
       "s": "Does Tom play the guitar? — Yes, he does.",
       "ok": true,
       "why": "Здесь всё верно: Does → *Yes, he does*.",
       "brief": "Does → does."
      },
      {
       "s": "Do you like hamsters? — Yes, I like.",
       "ok": false,
       "why": "В кратком ответе — помощник: Yes, I *do*.",
       "brief": "Yes, I do."
      },
      {
       "s": "Lions don't eat grass.",
       "ok": true,
       "why": "Здесь всё верно: they → *don't eat*.",
       "brief": "they → don't."
      }
     ],
     "why": "do / don't — с I, you, we, they; does / doesn't — с he, she, it. После них глагол без -s.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "We don't go to school on Sundays.",
        "ok": true,
        "why": "Здесь всё верно: we → *don't go*.",
        "brief": "we → don't."
       },
       {
        "s": "Does your parents work?",
        "ok": false,
        "why": "Родителей двое — *Do*: *Do* your parents work?",
        "brief": "they → Do."
       },
       {
        "s": "My sister doesn't likes milk.",
        "ok": false,
        "why": "После doesn't глагол без -s: My sister doesn't *like* milk.",
        "brief": "doesn't like."
       },
       {
        "s": "Do you swim? — No, I don't.",
        "ok": true,
        "why": "Здесь всё верно: Do → *No, I don't*.",
        "brief": "Do → don't."
       },
       {
        "s": "Does it live in Africa? — Yes, it lives.",
        "ok": false,
        "why": "В кратком ответе — помощник: Yes, it *does*.",
        "brief": "Yes, it does."
       },
       {
        "s": "A tortoise doesn't run fast.",
        "ok": true,
        "why": "Здесь всё верно: it → *doesn't run*.",
        "brief": "it → doesn't."
       }
      ],
      "why": "do / don't — с I, you, we, they; does / doesn't — с he, she, it. После них глагол без -s."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "Нажми на слово с ошибкой и напиши его правильно.",
   "hint": "После doesn't / does глагол без -s. Один (he, she, it) — Does, много — Do.",
   "items": [
    {
     "s": "My dog doesn't likes cats.",
     "bad": 3,
     "fix": [
      "like"
     ],
     "why": "После *doesn't* глагол без -s: *like*.",
     "wrong": [
      {
       "a": [
        "liking"
       ],
       "why": "После doesn't — глагол как в словаре: *like*."
      }
     ],
     "pick": {
      "2": "*doesn't* — верно: собака одна.",
      "1": "*dog* — верно."
     },
     "retry": {
      "s": "Kate doesn't eats meat.",
      "bad": 2,
      "fix": [
       "eat"
      ],
      "why": "После *doesn't* глагол без -s: *eat*.",
      "wrong": [
       {
        "a": [
         "eating"
        ],
        "why": "После doesn't — глагол как в словаре: *eat*."
       }
      ],
      "pick": {
       "1": "*doesn't* — верно: Кейт — she.",
       "3": "*meat* — верно."
      }
     }
    },
    {
     "s": "Do your sister speak French?",
     "bad": 0,
     "fix": [
      "Does"
     ],
     "why": "Сестра — *she*, поэтому *Does*.",
     "wrong": [
      {
       "a": [
        "Is"
       ],
       "why": "*speak* — обычный глагол, вопрос с помощником: *Does*."
      }
     ],
     "pick": {
      "3": "*speak* — верно: после Does глагол без -s.",
      "2": "*sister* — верно."
     },
     "retry": {
      "s": "Do this parrot talk?",
      "bad": 0,
      "fix": [
       "Does"
      ],
      "why": "Попугай один — *it*, поэтому *Does*.",
      "wrong": [
       {
        "a": [
         "Is"
        ],
        "why": "*talk* — обычный глагол, вопрос с помощником: *Does*."
       }
      ],
      "pick": {
       "3": "*talk* — верно: после Does глагол без -s.",
       "2": "*parrot* — верно."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "hint": "Вопрос: *Do / Does* + кто + глагол без -s + остальное. Одно слово лишнее.",
   "items": [
    {
     "ru": "Твой кот ест рыбу?",
     "words": [
      "does",
      "your",
      "cat",
      "eat",
      "fish"
     ],
     "extra": [
      "eats"
     ],
     "answer": "Does your cat eat fish?",
     "why": "Кот один — *Does*, после него глагол без -s: *eat*.",
     "extraWhy": {
      "eats": "-s уже есть в Does. Глагол без -s: *eat*."
     },
     "wrong": [
      {
       "a": "your cat does eat fish",
       "why": "В вопросе *Does* стоит в самом начале: *Does your cat eat fish?*"
      },
      {
       "a": "does eat your cat fish",
       "why": "После Does сначала кто (your cat), потом глагол: *Does your cat eat fish?*"
      }
     ],
     "retry": {
      "ru": "Твои друзья играют в футбол?",
      "words": [
       "do",
       "your",
       "friends",
       "play",
       "football"
      ],
      "extra": [
       "does"
      ],
      "answer": "Do your friends play football?",
      "why": "Друзей много — *Do*, глагол как в словаре.",
      "extraWhy": {
       "does": "Друзей много — *they*, поэтому *Do*, а не does."
      },
      "wrong": [
       {
        "a": "your friends do play football",
        "why": "В вопросе *Do* стоит в самом начале: *Do your friends play football?*"
       },
       {
        "a": "do play your friends football",
        "why": "После Do сначала кто (your friends), потом глагол: *Do your friends play football?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Задай вопрос",
   "say": "Задай общий вопрос (Do / Does …?).",
   "hint": "Поставь Do или Does в начало. -s у глагола уходит в does.",
   "items": [
    {
     "src": "Your brother likes snakes.",
     "task": "Спроси: твой брат любит змей?",
     "answers": [
      "Does your brother like snakes?"
     ],
     "why": "Брат — *he*: *Does* в начало, глагол без -s.",
     "wrong": [
      {
       "a": [
        "Does your brother likes snakes?"
       ],
       "why": "-s уже есть в Does. Глагол без -s: *like*."
      },
      {
       "a": [
        "Do your brother like snakes?"
       ],
       "why": "Брат — *he*, нужно *Does*."
      },
      {
       "a": [
        "Is your brother like snakes?"
       ],
       "why": "*like* — обычный глагол, вопрос с помощником: *Does*."
      }
     ],
     "other": "Начни с Does и убери у глагола -s.",
     "retry": {
      "src": "Your sister plays tennis.",
      "task": "Спроси: твоя сестра играет в теннис?",
      "answers": [
       "Does your sister play tennis?"
      ],
      "why": "Сестра — *she*: *Does* в начало, глагол без -s.",
      "wrong": [
       {
        "a": [
         "Does your sister plays tennis?"
        ],
        "why": "-s уже есть в Does. Глагол без -s: *play*."
       },
       {
        "a": [
         "Do your sister play tennis?"
        ],
        "why": "Сестра — *she*, нужно *Does*."
       },
       {
        "a": [
         "Is your sister play tennis?"
        ],
        "why": "*play* — обычный глагол, вопрос с помощником: *Does*."
       }
      ],
      "other": "Начни с Does и убери у глагола -s."
     }
    },
    {
     "src": "Kangaroos live in Australia.",
     "task": "Спроси: кенгуру живут в Австралии?",
     "answers": [
      "Do kangaroos live in Australia?"
     ],
     "why": "Кенгуру много — *they*: *Do* в начало.",
     "wrong": [
      {
       "a": [
        "Does kangaroos live in Australia?"
       ],
       "why": "Кенгуру много — *they*, нужно *Do*."
      },
      {
       "a": [
        "Are kangaroos live in Australia?"
       ],
       "why": "*live* — обычный глагол, вопрос с помощником: *Do*."
      }
     ],
     "other": "Начни с Do, потом kangaroos и глагол.",
     "retry": {
      "src": "Your parents work at the zoo.",
      "task": "Спроси: твои родители работают в зоопарке?",
      "answers": [
       "Do your parents work at the zoo?"
      ],
      "why": "Родителей двое — *they*: *Do* в начало.",
      "wrong": [
       {
        "a": [
         "Does your parents work at the zoo?"
        ],
        "why": "Родителей двое — *they*, нужно *Do*."
       },
       {
        "a": [
         "Are your parents work at the zoo?"
        ],
        "why": "*work* — обычный глагол, вопрос с помощником: *Do*."
       }
      ],
      "other": "Начни с Do, потом your parents и глагол."
     }
    }
   ]
  }
 ]
};
