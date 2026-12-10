/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-present-simple-questions",
 "grade": 6,
 "group": "10+",
 "module": "Module 4 · Day after day",
 "topic": "Present Simple",
 "title": "Present Simple: don't / doesn't, Do / Does …? и краткие ответы",
 "memo": {
  "rule": "В отрицании и вопросе Present Simple работает помощник *do / does*. Глагол после него — *как в словаре*, без -s.",
  "table": {
   "head": [
    "",
    "I, you, we, they",
    "he, she, it"
   ],
   "rows": [
    [
     "{r:Нет}",
     "I {r:don't} get up early.\nЯ не встаю рано.",
     "He {r:doesn't} get up early.\nОн не встаёт рано."
    ],
    [
     "{p:Вопрос}",
     "{p:Do} you walk to school?\nТы ходишь в школу пешком?",
     "{p:Does} she walk to school?\nОна ходит в школу пешком?"
    ],
    [
     "Краткий ответ",
     "Yes, I {g:do}.\nNo, I {r:don't}.",
     "Yes, she {g:does}.\nNo, she {r:doesn't}."
    ]
   ]
  },
  "tables": [
   {
    "title": "Кто отвечает в кратком ответе",
    "head": [
     "Вопрос",
     "Ответ"
    ],
    "rows": [
     [
      "Do {p:you} like pizza?\nТы любишь пиццу?",
      "Yes, {p:I} do. / No, {p:I} don't."
     ],
     [
      "Do {p:you and Tom} play chess?\nВы с Томом играете в шахматы?",
      "Yes, {p:we} do. / No, {p:we} don't."
     ],
     [
      "Does {p:your dad} work in an office?\nТвой папа работает в офисе?",
      "Yes, {p:he} does. / No, {p:he} doesn't."
     ],
     [
      "Do {p:your parents} cook?\nТвои родители готовят?",
      "Yes, {p:they} do. / No, {p:they} don't."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She doesn't watches TV.",
    "good": "She doesn't watch TV.",
    "why": "После *doesn't* глагол без -s."
   },
   {
    "bad": "Do your brother play tennis?",
    "good": "Does your brother play tennis?",
    "why": "Брат — *he*, значит *Does*."
   },
   {
    "bad": "Do you get up early? — Yes, I get.",
    "good": "Do you get up early? — Yes, I do.",
    "why": "В кратком ответе — *do / does*, а не глагол."
   }
  ],
  "remember": "{o:-s} переходит в does: She get{o:s} up. → She do{o:es}n't get up. → Do{o:es} she get up?",
  "note": "*don't* = do not, *doesn't* = does not. В кратком ответе — местоимение (he, she, they…), а не имя: Does Tom cook? — Yes, *he* does.",
  "examples": [
   {
    "en": "My dad doesn't work on Saturdays.",
    "ru": "Мой папа не работает по субботам."
   },
   {
    "en": "We don't go to school on Sundays.",
    "ru": "Мы не ходим в школу по воскресеньям."
   },
   {
    "en": "Do you help your mum? — Yes, I do.",
    "ru": "Ты помогаешь маме? — Да."
   },
   {
    "en": "Does your sister walk the dog? — No, she doesn't.",
    "ru": "Твоя сестра гуляет с собакой? — Нет."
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
     "why": "Do — с I, you, we, they и «много»; Does — с he, she, it и «один».",
     "cards": [
      {
       "t": "… you get up at seven?",
       "c": 0,
       "why": "*you* → *Do*."
      },
      {
       "t": "… your parents work on Saturdays?",
       "c": 0,
       "why": "Родителей двое — *they* → *Do*."
      },
      {
       "t": "… we have PE today?",
       "c": 0,
       "why": "*we* → *Do*."
      },
      {
       "t": "… the twins walk to school?",
       "c": 0,
       "why": "Близнецов двое — *they* → *Do*."
      },
      {
       "t": "… your dad work in an office?",
       "c": 1,
       "why": "Папа — *he* → *Does*."
      },
      {
       "t": "… Kate take the bus?",
       "c": 1,
       "why": "Кейт — *she* → *Does*."
      },
      {
       "t": "… your dog sleep in your room?",
       "c": 1,
       "why": "Собака одна — *it* → *Does*."
      },
      {
       "t": "… the shop open at nine?",
       "c": 1,
       "why": "Магазин один — *it* → *Does*."
      }
     ],
     "retry": {
      "cols": [
       "{p:Do} …?",
       "{p:Does} …?"
      ],
      "why": "Do — с I, you, we, they и «много»; Does — с he, she, it и «один».",
      "cards": [
       {
        "t": "… they have lunch at school?",
        "c": 0,
        "why": "*they* → *Do*."
       },
       {
        "t": "… you and your sister do the washing-up?",
        "c": 0,
        "why": "Ты и сестра — *you* (вы) → *Do*."
       },
       {
        "t": "… pilots work at night?",
        "c": 0,
        "why": "Пилотов много — *they* → *Do*."
       },
       {
        "t": "… I need a ticket?",
        "c": 0,
        "why": "*I* → *Do*."
       },
       {
        "t": "… your mum work at a hospital?",
        "c": 1,
        "why": "Мама — *she* → *Does*."
       },
       {
        "t": "… Ben surf the Net every day?",
        "c": 1,
        "why": "Бен — *he* → *Does*."
       },
       {
        "t": "… the film start at six?",
        "c": 1,
        "why": "Фильм один — *it* → *Does*."
       },
       {
        "t": "… your grandpa cook?",
        "c": 1,
        "why": "Дедушка — *he* → *Does*."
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
     "src": "My brother gets up early.",
     "task": "Напиши: мой брат *не* встаёт рано.",
     "answers": [
      "My brother doesn't get up early.",
      "My brother does not get up early."
     ],
     "why": "Брат — *he*: *doesn't*, а -s у глагола уходит: *doesn't get up*.",
     "wrong": [
      {
       "a": [
        "My brother doesn't gets up early.",
        "My brother does not gets up early."
       ],
       "why": "-s уже есть в does. После doesn't глагол без -s: *doesn't get up*."
      },
      {
       "a": [
        "My brother don't get up early.",
        "My brother do not get up early."
       ],
       "why": "Брат — *he*, нужно *doesn't*."
      },
      {
       "a": [
        "My brother not gets up early.",
        "My brother not get up early."
       ],
       "why": "Одного not мало — нужен помощник: *doesn't get up*."
      }
     ],
     "other": "Вставь doesn't перед глаголом и убери у глагола -s.",
     "retry": {
      "src": "Lucy walks the dog in the evening.",
      "task": "Напиши: Люси *не* гуляет с собакой вечером.",
      "answers": [
       "Lucy doesn't walk the dog in the evening.",
       "Lucy does not walk the dog in the evening."
      ],
      "why": "Люси — *she*: *doesn't*, а -s у глагола уходит: *doesn't walk*.",
      "wrong": [
       {
        "a": [
         "Lucy doesn't walks the dog in the evening.",
         "Lucy does not walks the dog in the evening."
        ],
        "why": "-s уже есть в does. После doesn't глагол без -s: *doesn't walk*."
       },
       {
        "a": [
         "Lucy don't walk the dog in the evening.",
         "Lucy do not walk the dog in the evening."
        ],
        "why": "Люси — *she*, нужно *doesn't*."
       },
       {
        "a": [
         "Lucy not walks the dog in the evening.",
         "Lucy not walk the dog in the evening."
        ],
        "why": "Одного not мало — нужен помощник: *doesn't walk*."
       }
      ],
      "other": "Вставь doesn't перед глаголом и убери у глагола -s."
     }
    },
    {
     "src": "We have lunch at home.",
     "task": "Напиши: мы *не* обедаем дома.",
     "answers": [
      "We don't have lunch at home.",
      "We do not have lunch at home."
     ],
     "why": "*we* — *don't have*.",
     "wrong": [
      {
       "a": [
        "We doesn't have lunch at home.",
        "We does not have lunch at home."
       ],
       "why": "С *we* — *don't*, does только для he, she, it."
      },
      {
       "a": [
        "We haven't lunch at home.",
        "We not have lunch at home."
       ],
       "why": "have lunch — обычное действие, отрицание с помощником: *don't have*."
      }
     ],
     "other": "Вставь don't перед глаголом.",
     "retry": {
      "src": "My parents watch TV in the morning.",
      "task": "Напиши: мои родители *не* смотрят телевизор утром.",
      "answers": [
       "My parents don't watch TV in the morning.",
       "My parents do not watch TV in the morning."
      ],
      "why": "Родителей двое — *they*: *don't watch*.",
      "wrong": [
       {
        "a": [
         "My parents doesn't watch TV in the morning.",
         "My parents does not watch TV in the morning."
        ],
        "why": "Родителей двое — *they*, нужно *don't*."
       },
       {
        "a": [
         "My parents not watch TV in the morning."
        ],
        "why": "Одного not мало — нужен помощник: *don't watch*."
       }
      ],
      "other": "Вставь don't перед глаголом."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос и краткий ответ",
   "say": "Соедини вопрос с кратким ответом.",
   "hint": "В ответе — местоимение вместо того, о ком спросили, и тот же помощник: Do → do / don't, Does → does / doesn't.",
   "items": [
    {
     "pairs": [
      {
       "l": "Does your mum work at a hospital?",
       "r": "Yes, she does.",
       "why": "Мама — *she*; Does → *does*."
      },
      {
       "l": "Do your cousins live in Moscow?",
       "r": "No, they don't.",
       "why": "Двоюродные братья — *they*; Do → *don't*."
      },
      {
       "l": "Do you get up at seven?",
       "r": "Yes, I do.",
       "why": "Спросили *you* — отвечаю про себя: *I do*."
      },
      {
       "l": "Do you and Ann have PE today?",
       "r": "No, we don't.",
       "why": "Ты и Энн — отвечаем *we*: *we don't*."
      },
      {
       "l": "Does your cat sleep a lot?",
       "r": "Yes, it does.",
       "why": "Кошка — *it*; Does → *does*."
      },
      {
       "l": "Does Mr Brown teach Maths?",
       "r": "No, he doesn't.",
       "why": "Мистер Браун — *he*; Does → *doesn't*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Does your brother play the piano?",
        "r": "No, he doesn't.",
        "why": "Брат — *he*; Does → *doesn't*."
       },
       {
        "l": "Do your grandparents live in a village?",
        "r": "Yes, they do.",
        "why": "Бабушка и дедушка — *they*; Do → *do*."
       },
       {
        "l": "Do you do your homework after school?",
        "r": "No, I don't.",
        "why": "Спросили *you* — отвечаю про себя: *I don't*."
       },
       {
        "l": "Do you and your sister walk to school?",
        "r": "Yes, we do.",
        "why": "Ты и сестра — отвечаем *we do*."
       },
       {
        "l": "Does your aunt work in a shop?",
        "r": "Yes, she does.",
        "why": "Тётя — *she*; Does → *does*."
       },
       {
        "l": "Does the bus stop here?",
        "r": "No, it doesn't.",
        "why": "Автобус — *it*; Does → *doesn't*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши помощника",
   "say": "Впиши одно слово: do, does, don't или doesn't.",
   "hint": "he, she, it — *does / doesn't*; I, you, we, they — *do / don't*. Смотри, кто делает и это «да» или «нет».",
   "items": [
    {
     "q": "___ your sister go to bed late? — No, she doesn't.",
     "answers": [
      "Does"
     ],
     "why": "Сестра — *she*, вопрос начинаем с *Does*.",
     "wrong": [
      {
       "a": [
        "Do"
       ],
       "why": "Do — для I, you, we, they. Сестра — *she*: *Does*."
      },
      {
       "a": [
        "Is"
       ],
       "why": "go — обычный глагол, вопрос с помощником: *Does*."
      }
     ],
     "other": "Вопрос про she: Does … go?",
     "retry": {
      "q": "___ your friends play football after school? — Yes, they do.",
      "answers": [
       "Do"
      ],
      "why": "Друзья — *they*, вопрос начинаем с *Do*.",
      "wrong": [
       {
        "a": [
         "Does"
        ],
        "why": "Does — для he, she, it. Друзей много: *Do*."
       },
       {
        "a": [
         "Are"
        ],
        "why": "play — обычный глагол, вопрос с помощником: *Do*."
       }
      ],
      "other": "Вопрос про they: Do … play?"
     }
    },
    {
     "q": "My dad is a vet. He ___ work in an office.",
     "answers": [
      "doesn't",
      "does not"
     ],
     "why": "Папа — *he*, «не работает» — *doesn't work*.",
     "wrong": [
      {
       "a": [
        "don't",
        "do not"
       ],
       "why": "don't — для I, you, we, they. Папа — *he*: *doesn't*."
      },
      {
       "a": [
        "isn't",
        "not"
       ],
       "why": "work — обычный глагол, отрицание с помощником: *doesn't work*."
      }
     ],
     "other": "«Не» с he: doesn't + глагол.",
     "retry": {
      "q": "My grandparents live in a village. They ___ go to the cinema.",
      "answers": [
       "don't",
       "do not"
      ],
      "why": "*They* — «не ходят»: *don't go*.",
      "wrong": [
       {
        "a": [
         "doesn't",
         "does not"
        ],
        "why": "doesn't — для he, she, it. С *they* — *don't*."
       },
       {
        "a": [
         "aren't",
         "not"
        ],
        "why": "go — обычный глагол, отрицание с помощником: *don't go*."
       }
      ],
      "other": "«Не» с they: don't + глагол."
     }
    },
    {
     "q": "Do you like Maths? — No, I ___.",
     "answers": [
      "don't",
      "do not"
     ],
     "why": "Спросили с *Do* — «нет» отвечаем *I don't*.",
     "wrong": [
      {
       "a": [
        "doesn't"
       ],
       "why": "С *I* — don't, а не doesn't."
      },
      {
       "a": [
        "not",
        "am not",
        "'m not"
       ],
       "why": "Вопрос с *Do*, поэтому в ответе тоже do: *I don't*."
      },
      {
       "a": [
        "like",
        "don't like"
       ],
       "why": "Глагол в кратком ответе не повторяем: *No, I don't.*"
      }
     ],
     "other": "Краткий ответ повторяет помощника: No, I don't.",
     "retry": {
      "q": "Does your brother help in the kitchen? — Yes, he ___.",
      "answers": [
       "does"
      ],
      "why": "Спросили с *Does* — «да» отвечаем *he does*.",
      "wrong": [
       {
        "a": [
         "do"
        ],
        "why": "С *he* — does, а не do."
       },
       {
        "a": [
         "is"
        ],
        "why": "Вопрос с *Does*, поэтому в ответе тоже does: *he does*."
       },
       {
        "a": [
         "helps",
         "does help"
        ],
        "why": "Глагол в кратком ответе не повторяем: *Yes, he does.*"
       }
      ],
      "other": "Краткий ответ повторяет помощника: Yes, he does."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Интервью для школьной газеты",
   "say": "Выбери слово в каждой реплике с пропуском.",
   "hint": "he, she, it — does / doesn't; I, you, we, they — do / don't. После помощника глагол без -s.",
   "items": [
    {
     "names": [
      "Ann",
      "Mr Hill"
     ],
     "scene": "Энн берёт интервью у пилота для школьной газеты.",
     "lines": [
      {
       "who": 0,
       "t": "Mr Hill, you're a pilot. ___ you fly every day?",
       "opts": [
        {
         "t": "Do",
         "ok": true,
         "why": "*you* → *Do*."
        },
        {
         "t": "Does",
         "why": "Does — для he, she, it. С *you* — *Do*."
        },
        {
         "t": "Are",
         "why": "fly — обычный глагол, вопрос с помощником: *Do*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, I ___. I fly four days a week.",
       "opts": [
        {
         "t": "don't",
         "ok": true,
         "why": "Вопрос с Do, «нет» — *I don't*."
        },
        {
         "t": "doesn't",
         "why": "doesn't — для he, she, it. С *I* — *don't*."
        },
        {
         "t": "not",
         "why": "Нужен помощник: *I don't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Does your wife ___ at the airport too?",
       "opts": [
        {
         "t": "work",
         "ok": true,
         "why": "После *Does* глагол как в словаре: *work*."
        },
        {
         "t": "works",
         "why": "-s уже есть в Does. Глагол без -s: *work*."
        },
        {
         "t": "working",
         "why": "После Does — глагол как в словаре: *work*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, she ___. She's a nurse.",
       "opts": [
        {
         "t": "doesn't",
         "ok": true,
         "why": "Жена — *she*, «нет» — *she doesn't*."
        },
        {
         "t": "don't",
         "why": "don't — для I, you, we, they. С *she* — *doesn't*."
        },
        {
         "t": "isn't",
         "why": "Вопрос был с Does, поэтому *she doesn't*."
        }
       ]
      }
     ],
     "why": "Do you / I don't; Does she work / she doesn't.",
     "retry": {
      "names": [
       "Ann",
       "Mrs Green"
      ],
      "scene": "Энн берёт интервью у ветеринара для школьной газеты.",
      "lines": [
       {
        "who": 0,
        "t": "Mrs Green, you're a vet. ___ you work at weekends?",
        "opts": [
         {
          "t": "Do",
          "ok": true,
          "why": "*you* → *Do*."
         },
         {
          "t": "Does",
          "why": "Does — для he, she, it. С *you* — *Do*."
         },
         {
          "t": "Are",
          "why": "work — обычный глагол, вопрос с помощником: *Do*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I ___. Animals get ill on Sundays too!",
        "opts": [
         {
          "t": "do",
          "ok": true,
          "why": "Вопрос с Do, «да» — *I do*."
         },
         {
          "t": "does",
          "why": "does — для he, she, it. С *I* — *do*."
         },
         {
          "t": "am",
          "why": "Вопрос был с Do, поэтому *I do*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Does your son ___ you at work?",
        "opts": [
         {
          "t": "help",
          "ok": true,
          "why": "После *Does* глагол как в словаре: *help*."
         },
         {
          "t": "helps",
          "why": "-s уже есть в Does. Глагол без -s: *help*."
         },
         {
          "t": "helping",
          "why": "После Does — глагол как в словаре: *help*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, he ___. He's only five.",
        "opts": [
         {
          "t": "doesn't",
          "ok": true,
          "why": "Сын — *he*, «нет» — *he doesn't*."
         },
         {
          "t": "don't",
          "why": "don't — для I, you, we, they. С *he* — *doesn't*."
         },
         {
          "t": "isn't",
          "why": "Вопрос был с Does, поэтому *he doesn't*."
         }
        ]
       }
      ],
      "why": "Do you / I do; Does he help / he doesn't."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "Нажми на слово с ошибкой и напиши, как правильно.",
   "hint": "Проверь: подходит ли do / does к тому, кто делает? Нет ли -s у глагола после помощника?",
   "items": [
    {
     "s": "Does your father works in an office?",
     "bad": 3,
     "fix": [
      "work"
     ],
     "why": "После *Does* глагол как в словаре — без -s.",
     "wrong": [
      {
       "a": [
        "working"
       ],
       "why": "После Does — глагол как в словаре: *work*."
      }
     ],
     "pick": {
      "0": "Father — *he*, Does подходит."
     },
     "retry": {
      "s": "My sister doesn't likes cartoons.",
      "bad": 3,
      "fix": [
       "like"
      ],
      "why": "После *doesn't* глагол как в словаре — без -s.",
      "wrong": [
       {
        "a": [
         "liking"
        ],
        "why": "После doesn't — глагол как в словаре: *like*."
       }
      ],
      "pick": {
       "2": "Сестра — *she*, doesn't подходит."
      }
     }
    },
    {
     "s": "Do your brother play computer games?",
     "bad": 0,
     "fix": [
      "Does"
     ],
     "why": "Брат — *he*, поэтому вопрос начинается с *Does*.",
     "wrong": [
      {
       "a": [
        "Is"
       ],
       "why": "play — обычный глагол, вопрос с помощником: *Does*."
      },
      {
       "a": [
        "Are"
       ],
       "why": "play — обычный глагол, и брат один: *Does*."
      }
     ],
     "pick": {
      "3": "После помощника глагол без -s — *play* стоит правильно."
     },
     "retry": {
      "s": "Ben and Tom doesn't go to bed early.",
      "bad": 3,
      "fix": [
       "don't",
       "do not"
      ],
      "why": "Бен и Том — *they*, нужно *don't*.",
      "wrong": [
       {
        "a": [
         "aren't",
         "not"
        ],
        "why": "go — обычный глагол, отрицание с помощником: *don't*."
       }
      ],
      "pick": {
       "4": "После помощника глагол без -s — *go* стоит правильно."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Чего они не делают?",
   "say": "Прочитай и отметь.",
   "hint": "Ищи don't / doesn't — нужный глагол стоит сразу после них.",
   "items": [
    {
     "task": "Нажми на глаголы, которые говорят, чего люди *не* делают (сам глагол, а не don't / doesn't).",
     "text": "On Saturdays Max doesn't get up early. He has breakfast at ten, but he doesn't eat much. He doesn't do his homework. His parents don't mind. They don't work on Saturdays and they sleep late too!",
     "ok": [
      4,
      15,
      19,
      25,
      28
     ],
     "notes": {
      "8": "*has breakfast* — завтракает, это «да».",
      "33": "*they sleep late* — спят долго, это «да».",
      "3": "Отмечай не doesn't, а глагол после него: *get*."
     },
     "why": "doesn't get up, doesn't eat, doesn't do, don't mind, don't work — «не делают». has, sleep — делают.",
     "retry": {
      "task": "Нажми на глаголы, которые говорят, чего люди *не* делают (сам глагол, а не don't / doesn't).",
      "text": "On Sundays Lucy doesn't take the bus. She walks to the park with her dog. She doesn't wear her school uniform. Her brothers don't help her. They play computer games and don't leave the house!",
      "ok": [
       4,
       17,
       24,
       32
      ],
      "notes": {
       "8": "*She walks* — гуляет, это «да».",
       "27": "*They play* — играют, это «да».",
       "3": "Отмечай не doesn't, а глагол после него: *take*."
      },
      "why": "doesn't take, doesn't wear, don't help, don't leave — «не делают». walks, play — делают."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Вопрос: *Do / Does* + кто + глагол без -s + остальное.",
   "items": [
    {
     "ru": "Твой брат ездит в школу на автобусе?",
     "words": [
      "does",
      "your",
      "brother",
      "take",
      "the",
      "bus",
      "to",
      "school"
     ],
     "extra": [
      "takes"
     ],
     "answer": "Does your brother take the bus to school?",
     "why": "Brother — *he*: Does + your brother + take + the bus to school.",
     "wrong": [
      {
       "a": "your brother does take the bus to school",
       "why": "Это не вопрос: *Does* ставим в самое начало."
      }
     ],
     "extraWhy": {
      "takes": "После Does глагол без -s: *take*."
     },
     "other": "Порядок: Does + your brother + take + the bus to school?",
     "retry": {
      "ru": "Твоя мама работает по субботам?",
      "words": [
       "does",
       "your",
       "mum",
       "work",
       "on",
       "Saturdays"
      ],
      "extra": [
       "works"
      ],
      "answer": "Does your mum work on Saturdays?",
      "why": "Mum — *she*: Does + your mum + work + on Saturdays.",
      "wrong": [
       {
        "a": "your mum does work on Saturdays",
        "why": "Это не вопрос: *Does* ставим в самое начало."
       }
      ],
      "extraWhy": {
       "works": "После Does глагол без -s: *work*."
      },
      "other": "Порядок: Does + your mum + work + on Saturdays?"
     }
    },
    {
     "ru": "Вы с друзьями играете в футбол после школы?",
     "words": [
      "do",
      "you",
      "and",
      "your",
      "friends",
      "play",
      "football",
      "after",
      "school"
     ],
     "extra": [
      "does"
     ],
     "answer": "Do you and your friends play football after school?",
     "why": "You and your friends — это «вы», много: *Do* + you and your friends + play.",
     "wrong": [
      {
       "a": "you and your friends do play football after school",
       "why": "Это не вопрос: *Do* ставим в самое начало."
      }
     ],
     "extraWhy": {
      "does": "Вас несколько — нужно *Do*, а не Does."
     },
     "other": "Порядок: Do + you and your friends + play + football after school?",
     "retry": {
      "ru": "Твои бабушка и дедушка живут в деревне?",
      "words": [
       "do",
       "your",
       "grandparents",
       "live",
       "in",
       "a",
       "village"
      ],
      "extra": [
       "does"
      ],
      "answer": "Do your grandparents live in a village?",
      "why": "Grandparents — *they*: Do + your grandparents + live + in a village.",
      "wrong": [
       {
        "a": "your grandparents do live in a village",
        "why": "Это не вопрос: *Do* ставим в самое начало."
       }
      ],
      "extraWhy": {
       "does": "Бабушка и дедушка — их двое (*they*), нужно *Do*."
      },
      "other": "Порядок: Do + your grandparents + live + in a village?"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Нажми «Верно» или «Неверно» у каждого предложения.",
   "hint": "Проверь три вещи: do или does, нет ли -s после помощника, правильный ли краткий ответ.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "he, she, it — does / doesn't; I, you, we, they — do / don't; после помощника — глагол без -s; в кратком ответе — do / does.",
     "rows": [
      {
       "s": "Does your dad cook dinner? — Yes, he does.",
       "ok": true,
       "why": "Верно: dad → he, Does → does.",
       "brief": "he does."
      },
      {
       "s": "My friends doesn't like rap music.",
       "ok": false,
       "why": "Friends — *they*: *My friends don't like rap music.*",
       "brief": "don't."
      },
      {
       "s": "Do you go to bed at ten? — Yes, I go.",
       "ok": false,
       "why": "В кратком ответе — помощник: *Yes, I do.*",
       "brief": "Yes, I do."
      },
      {
       "s": "She doesn't watch TV in the morning.",
       "ok": true,
       "why": "Верно: she → doesn't, watch без -s.",
       "brief": "doesn't watch."
      },
      {
       "s": "Does Kate wants a dog?",
       "ok": false,
       "why": "После Does глагол без -s: *Does Kate want a dog?*",
       "brief": "want."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "he, she, it — does / doesn't; I, you, we, they — do / don't; после помощника — глагол без -s; в кратком ответе — do / does.",
      "rows": [
       {
        "s": "Do your parents work at weekends? — No, they don't.",
        "ok": true,
        "why": "Верно: parents → they, Do → don't.",
        "brief": "they don't."
       },
       {
        "s": "My brother don't eat fish.",
        "ok": false,
        "why": "Brother — *he*: *My brother doesn't eat fish.*",
        "brief": "doesn't."
       },
       {
        "s": "Does your sister play tennis? — Yes, she plays.",
        "ok": false,
        "why": "В кратком ответе — помощник: *Yes, she does.*",
        "brief": "Yes, she does."
       },
       {
        "s": "We don't have lessons on Sundays.",
        "ok": true,
        "why": "Верно: we → don't, have без -s.",
        "brief": "don't have."
       },
       {
        "s": "Does the shop opens at eight?",
        "ok": false,
        "why": "После Does глагол без -s: *Does the shop open at eight?*",
        "brief": "open."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери ответ",
   "say": "Выбери правильный краткий ответ.",
   "hint": "В кратком ответе — местоимение и тот же помощник, что в вопросе. Глагол не повторяем.",
   "items": [
    {
     "q": "Does your uncle work at the zoo? — ___",
     "opts": [
      {
       "t": "No, he doesn't.",
       "ok": true,
       "why": "Uncle — *he*, вопрос с Does → *No, he doesn't.*"
      },
      {
       "t": "No, he don't.",
       "why": "С *he* — doesn't, а не don't."
      },
      {
       "t": "No, he isn't.",
       "why": "Вопрос с Does — и ответ с does: *No, he doesn't.*"
      },
      {
       "t": "No, he doesn't work.",
       "why": "В кратком ответе глагол не повторяем: *No, he doesn't.*"
      }
     ],
     "retry": {
      "q": "Does your sister like cats? — ___",
      "opts": [
       {
        "t": "Yes, she does.",
        "ok": true,
        "why": "Sister — *she*, вопрос с Does → *Yes, she does.*"
       },
       {
        "t": "Yes, she do.",
        "why": "С *she* — does, а не do."
       },
       {
        "t": "Yes, she is.",
        "why": "Вопрос с Does — и ответ с does: *Yes, she does.*"
       },
       {
        "t": "Yes, she likes.",
        "why": "В кратком ответе — помощник, а не глагол: *Yes, she does.*"
       }
      ]
     }
    },
    {
     "q": "Do you and your brother share a room? — ___",
     "opts": [
      {
       "t": "Yes, we do.",
       "ok": true,
       "why": "Ты и брат — *we*: *Yes, we do.*"
      },
      {
       "t": "Yes, you do.",
       "why": "Спрашивают про вас — отвечаешь про себя и брата: *we*."
      },
      {
       "t": "Yes, they do.",
       "why": "Ты сам среди них — значит *we*, а не they."
      },
      {
       "t": "Yes, we are.",
       "why": "Вопрос с Do — и ответ с do: *Yes, we do.*"
      }
     ],
     "retry": {
      "q": "Do your parents get up early? — ___",
      "opts": [
       {
        "t": "Yes, they do.",
        "ok": true,
        "why": "Parents — *they*: *Yes, they do.*"
       },
       {
        "t": "Yes, they does.",
        "why": "С *they* — do, а не does."
       },
       {
        "t": "Yes, we do.",
        "why": "Спрашивают про родителей — это *they*, а не we."
       },
       {
        "t": "Yes, they are.",
        "why": "Вопрос с Do — и ответ с do: *Yes, they do.*"
       }
      ]
     }
    }
   ]
  }
 ]
};
