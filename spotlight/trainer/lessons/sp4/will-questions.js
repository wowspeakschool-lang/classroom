/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-will-questions",
 "grade": 4,
 "group": "7-9",
 "module": "Module 8 · Places to go",
 "topic": "Future Simple (will)",
 "title": "Won't, Will you…?",
 "memo": {
  "rule": "«Не будет» — {r:won't} (= will not). Вопрос — ставим {b:Will} *в начало*. Отвечаем коротко: Yes, I {g:will}. / No, I {r:won't}.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{g:Да +}",
     "She {b:will} swim.\nОна будет плавать."
    ],
    [
     "{r:Нет −}",
     "She {r:won't} swim.\nОна не будет плавать."
    ],
    [
     "*Вопрос ?*",
     "{b:Will} she swim?\nОна будет плавать?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Короткий ответ: «Да» / «Нет»",
    "head": [
     "Вопрос",
     "{g:Да}",
     "{r:Нет}"
    ],
    "rows": [
     [
      "{b:Will} you…?",
      "Yes, I {g:will}.",
      "No, I {r:won't}."
     ],
     [
      "{b:Will} he…?",
      "Yes, he {g:will}.",
      "No, he {r:won't}."
     ],
     [
      "{b:Will} it…?",
      "Yes, it {g:will}.",
      "No, it {r:won't}."
     ],
     [
      "{b:Will} they…?",
      "Yes, they {g:will}.",
      "No, they {r:won't}."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He won't swims.",
    "good": "He won't swim.",
    "why": "После *won't* — глагол без -s."
   },
   {
    "bad": "You will go to the zoo?",
    "good": "Will you go to the zoo?",
    "why": "В вопросе *Will* — первое слово."
   },
   {
    "bad": "Yes, I'll.",
    "good": "Yes, I will.",
    "why": "В коротком ответе *will* не сокращаем."
   }
  ],
  "remember": "{r:won't} = {r:will not} — «не будет». Не путай с *want* — «хотеть».",
  "note": "На вопрос Will *you*…? отвечаем про себя: Yes, *I* will. / No, *I* won't.",
  "examples": [
   {
    "en": "It won't rain tomorrow.",
    "ru": "Завтра не будет дождя."
   },
   {
    "en": "Will it be sunny at the weekend? — Yes, it will.",
    "ru": "В выходные будет солнечно? — Да."
   },
   {
    "en": "Will you visit Grandma next week? — No, I won't.",
    "ru": "Ты навестишь бабушку на следующей неделе? — Нет."
   },
   {
    "en": "Don't worry, I won't be late!",
    "ru": "Не волнуйся, я не опоздаю!"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Вопрос — ответ",
   "say": "Соедини вопрос и короткий ответ.",
   "hint": "Посмотри, *про кого* вопрос: you → I, Lulu → she, Larry → he, Mum and Dad → they. В ответе — *will* или *won't*.",
   "items": [
    {
     "pairs": [
      {
       "l": "Will you swim tomorrow?",
       "r": "Yes, I will.",
       "why": "Спросили *you* — отвечаем про себя: Yes, *I* will."
      },
      {
       "l": "Will it be cold tomorrow?",
       "r": "No, it won't.",
       "why": "Спросили про *it* (погоду): No, *it* won't."
      },
      {
       "l": "Will Lulu visit Grandma?",
       "r": "Yes, she will.",
       "why": "Лулу — девочка, *she*: Yes, she will."
      },
      {
       "l": "Will Larry play football?",
       "r": "No, he won't.",
       "why": "Ларри — мальчик, *he*: No, he won't."
      },
      {
       "l": "Will Mum and Dad come?",
       "r": "Yes, they will.",
       "why": "Мама и папа — их двое, *they*: Yes, they will."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Will you be at home tomorrow?",
        "r": "No, I won't.",
        "why": "Спросили *you* — отвечаем про себя: No, *I* won't."
       },
       {
        "l": "Will it rain soon?",
        "r": "Yes, it will.",
        "why": "Спросили про *it* (погоду): Yes, *it* will."
       },
       {
        "l": "Will Dad take photos?",
        "r": "Yes, he will.",
        "why": "Папа — *he*: Yes, he will."
       },
       {
        "l": "Will Grandma make a cake?",
        "r": "No, she won't.",
        "why": "Бабушка — *she*: No, she won't."
       },
       {
        "l": "Will Larry and Lulu go to the beach?",
        "r": "No, they won't.",
        "why": "Ларри и Лулу — их двое, *they*: No, they won't."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Завтра пикник!",
   "say": "Выбери, что сказать в каждом пропуске.",
   "hint": "Вопрос про будущее начинается с *Will*. Ответ «да» — *will*, «нет» — *won't*.",
   "items": [
    {
     "names": [
      "Larry",
      "Lulu"
     ],
     "scene": "Ларри и Лулу хотят завтра пойти на пикник. Какая будет погода?",
     "lines": [
      {
       "who": 0,
       "t": "Lulu, ___ it be sunny tomorrow?",
       "opts": [
        {
         "t": "Will",
         "ok": true,
         "why": "Вопрос про завтра — *Will* it be sunny?"
        },
        {
         "t": "Is",
         "why": "*Is it be* так не говорят. Про завтра — *Will* it be…?"
        },
        {
         "t": "Does",
         "why": "*Does* — про то, что бывает обычно. Про завтра — *Will* it be…?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, it ___. It will be hot!",
       "opts": [
        {
         "t": "will",
         "ok": true,
         "why": "Спросили *Will* — отвечаем *will*: Yes, it will."
        },
        {
         "t": "is",
         "why": "Спросили *Will* it…? — отвечаем тем же словом: Yes, it *will*."
        },
        {
         "t": "does",
         "why": "Спросили *Will* it…? — отвечаем тем же словом: Yes, it *will*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! ___ Chuckles come with us?",
       "opts": [
        {
         "t": "Will",
         "ok": true,
         "why": "Вопрос про завтра — *Will* Chuckles come?"
        },
        {
         "t": "Is",
         "why": "*Is Chuckles come* так не говорят. Про будущее — *Will* Chuckles come?"
        },
        {
         "t": "Does",
         "why": "*Does* — про то, что бывает обычно. Про завтра — *Will* Chuckles come?"
        }
       ]
      },
      {
       "who": 1,
       "t": "No, he ___. He's ill.",
       "opts": [
        {
         "t": "won't",
         "ok": true,
         "why": "Ответ «нет» — *No, he won't*."
        },
        {
         "t": "will",
         "why": "«Нет» и *will* вместе не говорят. «Нет» — *No, he won't*."
        },
        {
         "t": "doesn't",
         "why": "Спросили *Will* — отвечаем *won't*: No, he won't."
        }
       ]
      },
      {
       "who": 0,
       "t": "Poor Chuckles! OK, see you at ten. I ___ be late!",
       "opts": [
        {
         "t": "won't",
         "ok": true,
         "why": "Ларри обещает, что *не* опоздает: I *won't* be late."
        },
        {
         "t": "willn't",
         "why": "Такого слова нет. will not коротко — *won't*."
        },
        {
         "t": "not will",
         "why": "*not* ставим после will: will not = *won't*."
        }
       ]
      }
     ],
     "why": "Вопрос — *Will* + кто + глагол. Ответ: Yes, … *will*. / No, … *won't*. «Не будет» — *won't* (= will not).",
     "retry": {
      "names": [
       "Lulu",
       "Mum"
      ],
      "scene": "Лулу спрашивает маму про завтрашнюю поездку в зоопарк.",
      "lines": [
       {
        "who": 0,
        "t": "Mum, ___ we go to the zoo tomorrow?",
        "opts": [
         {
          "t": "Will",
          "ok": true,
          "why": "Вопрос про завтра — *Will* we go?"
         },
         {
          "t": "Are",
          "why": "*Are we go* так не говорят. Про завтра — *Will* we go?"
         },
         {
          "t": "Do",
          "why": "*Do* — про то, что бывает обычно. Про завтра — *Will* we go?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, we ___. Dad will take us.",
        "opts": [
         {
          "t": "will",
          "ok": true,
          "why": "Спросили *Will* — отвечаем *will*: Yes, we will."
         },
         {
          "t": "are",
          "why": "Спросили *Will* we…? — отвечаем тем же словом: Yes, we *will*."
         },
         {
          "t": "do",
          "why": "Спросили *Will* we…? — отвечаем тем же словом: Yes, we *will*."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ Grandma come too?",
        "opts": [
         {
          "t": "Will",
          "ok": true,
          "why": "Вопрос про завтра — *Will* Grandma come?"
         },
         {
          "t": "Is",
          "why": "*Is Grandma come* так не говорят. Про будущее — *Will* Grandma come?"
         },
         {
          "t": "Does",
          "why": "*Does* — про то, что бывает обычно. Про завтра — *Will* Grandma come?"
         }
        ]
       },
       {
        "who": 1,
        "t": "No, she ___. She's very busy.",
        "opts": [
         {
          "t": "won't",
          "ok": true,
          "why": "Ответ «нет» — *No, she won't*."
         },
         {
          "t": "will",
          "why": "«Нет» и *will* вместе не говорят. «Нет» — *No, she won't*."
         },
         {
          "t": "doesn't",
          "why": "Спросили *Will* — отвечаем *won't*: No, she won't."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. I ___ be late in the morning, Mum. I promise!",
        "opts": [
         {
          "t": "won't",
          "ok": true,
          "why": "Лулу обещает, что *не* опоздает: I *won't* be late."
         },
         {
          "t": "willn't",
          "why": "Такого слова нет. will not коротко — *won't*."
         },
         {
          "t": "not will",
          "why": "*not* ставим после will: will not = *won't*."
         }
        ]
       }
      ],
      "why": "Вопрос — *Will* + кто + глагол. Ответ: Yes, … *will*. / No, … *won't*. «Не будет» — *won't* (= will not)."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Вопрос: *Will* + кто + действие. «Не будет»: кто + *won't* + действие.",
   "items": [
    {
     "ru": "Завтра будет холодно?",
     "words": [
      "Will",
      "it",
      "be",
      "cold",
      "tomorrow"
     ],
     "extra": [
      "is"
     ],
     "answer": "Will it be cold tomorrow?",
     "why": "Вопрос про завтра: *Will it be* cold tomorrow?",
     "wrong": [
      {
       "a": "It will be cold tomorrow",
       "why": "Получилось не вопрос. В вопросе *Will* — первое слово."
      }
     ],
     "extraWhy": {
      "is": "*Is it* — про то, что сейчас. Про завтра — *Will it be*…?"
     },
     "retry": {
      "ru": "Ларри поедет на море?",
      "words": [
       "Will",
       "Larry",
       "go",
       "to",
       "the",
       "sea"
      ],
      "extra": [
       "does"
      ],
      "answer": "Will Larry go to the sea?",
      "why": "Вопрос про будущее: *Will Larry go* to the sea?",
      "wrong": [
       {
        "a": "Larry will go to the sea",
        "why": "Получилось не вопрос. В вопросе *Will* — первое слово."
       }
      ],
      "extraWhy": {
       "does": "*Does* — про то, что бывает обычно. Про будущее — *Will* Larry go…?"
      }
     }
    },
    {
     "ru": "Лулу завтра не пойдёт в школу.",
     "words": [
      "Lulu",
      "won't",
      "go",
      "to",
      "school",
      "tomorrow"
     ],
     "extra": [
      "doesn't"
     ],
     "answer": "Lulu won't go to school tomorrow.",
     "alt": [
      "Tomorrow Lulu won't go to school."
     ],
     "why": "«Не пойдёт» — *won't go*: Lulu won't go to school tomorrow.",
     "wrong": [
      {
       "a": "Lulu go won't to school tomorrow",
       "why": "Сначала *won't*, потом действие: won't *go*."
      }
     ],
     "extraWhy": {
      "doesn't": "*doesn't* — про «обычно не». Про завтра — *won't*."
     },
     "retry": {
      "ru": "Чаклз не будет есть торт.",
      "words": [
       "Chuckles",
       "won't",
       "eat",
       "the",
       "cake"
      ],
      "extra": [
       "doesn't"
      ],
      "answer": "Chuckles won't eat the cake.",
      "why": "«Не будет есть» — *won't eat*: Chuckles won't eat the cake.",
      "wrong": [
       {
        "a": "Chuckles eat won't the cake",
        "why": "Сначала *won't*, потом действие: won't *eat*."
       }
      ],
      "extraWhy": {
       "doesn't": "*doesn't* — про «обычно не». Про будущее — *won't*."
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой, потом выбери правильное.",
   "hint": "После *Will* и *won't* — глагол как в словаре. will not коротко — *won't*.",
   "items": [
    {
     "s": "Will Lulu plays tennis tomorrow?",
     "bad": 2,
     "fix": [
      "play"
     ],
     "opts": [
      "play",
      "playing"
     ],
     "why": "После *Will Lulu* — глагол как в словаре, без -s: Will Lulu *play* tennis tomorrow?",
     "wrong": [
      {
       "a": [
        "playing"
       ],
       "why": "*playing* после will не ставим. Нужно как в словаре: will Lulu *play*."
      }
     ],
     "pick": {
      "0": "*Will* стоит правильно — вопрос про будущее начинается с Will."
     },
     "retry": {
      "s": "Will Dad takes us to the zoo?",
      "bad": 2,
      "fix": [
       "take"
      ],
      "opts": [
       "take",
       "taking"
      ],
      "why": "После *Will Dad* — глагол как в словаре, без -s: Will Dad *take* us to the zoo?",
      "wrong": [
       {
        "a": [
         "taking"
        ],
        "why": "*taking* после will не ставим. Нужно как в словаре: will Dad *take*."
       }
      ],
      "pick": {
       "0": "*Will* стоит правильно — вопрос про будущее начинается с Will."
      }
     }
    },
    {
     "s": "No, I willn't.",
     "bad": 2,
     "fix": [
      "won't"
     ],
     "opts": [
      "won't",
      "don't"
     ],
     "why": "Слова willn't нет. will not коротко — *won't*: No, I won't.",
     "wrong": [
      {
       "a": [
        "don't"
       ],
       "why": "*don't* — про «обычно не». На вопрос с Will отвечаем *won't*."
      }
     ],
     "retry": {
      "s": "We willn't be late.",
      "bad": 1,
      "fix": [
       "won't"
      ],
      "opts": [
       "won't",
       "aren't"
      ],
      "why": "Слова willn't нет. will not коротко — *won't*: We won't be late.",
      "wrong": [
       {
        "a": [
         "aren't"
        ],
        "why": "*aren't be* так не говорят. «Не опоздаем» — We *won't* be late."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Какой ответ не подходит?",
   "say": "Три ответа подходят к вопросу, один — нет.",
   "hint": "На вопрос с *Will* отвечаем: Yes, … will. / No, … won't (или will not). В коротком «да» will не сокращаем.",
   "items": [
    {
     "q": "Will it rain tomorrow?",
     "cards": [
      {
       "t": "Yes, it will.",
       "why": "*Yes, it will.* — «Да». Подходит."
      },
      {
       "t": "No, it won't.",
       "why": "*No, it won't.* — «Нет». Подходит."
      },
      {
       "t": "No, it will not.",
       "why": "*will not* — то же, что won't, только полностью. Подходит."
      },
      {
       "t": "Yes, it'll.",
       "ok": true,
       "why": "В коротком ответе *will* не сокращаем: Yes, it *will*."
      }
     ],
     "why": "Ответ на Will…?: *Yes, it will.* / *No, it won't.* (= will not). «Да» — только полностью: will.",
     "retry": {
      "q": "Will Larry visit Grandma?",
      "cards": [
       {
        "t": "Yes, he will.",
        "why": "*Yes, he will.* — «Да». Подходит."
       },
       {
        "t": "No, he won't.",
        "why": "*No, he won't.* — «Нет». Подходит."
       },
       {
        "t": "No, he will not.",
        "why": "*will not* — то же, что won't, только полностью. Подходит."
       },
       {
        "t": "Yes, he does.",
        "ok": true,
        "why": "Спросили *Will* — отвечаем will, а не does: Yes, he *will*."
       }
      ],
      "why": "На вопрос с *Will* отвечаем тем же словом: *Yes, he will.* / *No, he won't.* (= will not)."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Вопрос начинается с *Will*. После will / won't — глагол без -s. Короткое «да» — Yes, … *will*.",
   "items": [
    {
     "q": "Правильно ли составлено?",
     "rows": [
      {
       "s": "Will you go to the beach tomorrow?",
       "ok": true,
       "why": "*Will* — первое слово, дальше you go. Всё верно.",
       "brief": "Вопрос начинается с *Will*."
      },
      {
       "s": "It won't be cold next week.",
       "ok": true,
       "why": "*won't be* — «не будет». Всё верно.",
       "brief": "*won't* = will not."
      },
      {
       "s": "Will Lulu swims in the sea?",
       "ok": false,
       "why": "После Will … — без -s: Will Lulu *swim* in the sea?",
       "brief": "После Will — без -s."
      },
      {
       "s": "Will you be at home? — Yes, I'll.",
       "ok": false,
       "why": "В коротком ответе will не сокращаем: Yes, I *will*.",
       "brief": "Yes, I *will*."
      },
      {
       "s": "Larry willn't play football.",
       "ok": false,
       "why": "Слова willn't нет: Larry *won't* play football.",
       "brief": "will not = *won't*."
      },
      {
       "s": "Will they visit us? — No, they won't.",
       "ok": true,
       "why": "*No, they won't.* — правильный короткий ответ.",
       "brief": "No, … *won't*."
      }
     ],
     "why": "Вопрос — *Will* + кто + глагол. Ответ: Yes, … will. / No, … won't. «Не будет» — *won't*.",
     "retry": {
      "q": "Правильно ли составлено?",
      "rows": [
       {
        "s": "Will it be hot tomorrow?",
        "ok": true,
        "why": "*Will* — первое слово, дальше it be. Всё верно.",
        "brief": "Вопрос начинается с *Will*."
       },
       {
        "s": "We won't be late.",
        "ok": true,
        "why": "*won't be* — «не будем». «Мы не опоздаем» — верно.",
        "brief": "*won't* = will not."
       },
       {
        "s": "Will Dad cooks dinner?",
        "ok": false,
        "why": "После Will … — без -s: Will Dad *cook* dinner?",
        "brief": "После Will — без -s."
       },
       {
        "s": "Will she come? — Yes, she'll.",
        "ok": false,
        "why": "В коротком ответе will не сокращаем: Yes, she *will*.",
        "brief": "Yes, she *will*."
       },
       {
        "s": "Chuckles not will eat the cake.",
        "ok": false,
        "why": "*not* ставим после will: Chuckles *won't* (will not) eat the cake.",
        "brief": "will not = *won't*."
       },
       {
        "s": "Will Grandma come? — No, she won't.",
        "ok": true,
        "why": "*No, she won't.* — правильный короткий ответ.",
        "brief": "No, … *won't*."
       }
      ],
      "why": "Вопрос — *Will* + кто + глагол. Ответ: Yes, … will. / No, … won't. «Не будет» — *won't*."
     }
    }
   ]
  }
 ]
};
