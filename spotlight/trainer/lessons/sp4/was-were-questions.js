/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-was-were-questions",
 "grade": 4,
 "group": "7-9",
 "module": "Module 5 · Where were you yesterday?",
 "topic": "to be (Past: was/were)",
 "title": "Was / were: отрицание и вопросы",
 "video": "7+/Was, were negatives and questions.mp4",
 "memo": {
  "rule": "Хотим сказать «*не был*» — ставим {r:not} после {b:was} / {o:were}. Хотим спросить — ставим {b:Was} / {o:Were} *в начало*.",
  "table": {
   "head": [
    "",
    "{r:Не был} −",
    "Вопрос ?"
   ],
   "rows": [
    [
     "*I, he, she, it*\nодин",
     "Chuckles {b:was}{r:n't} hungry.\nЧаклз не был голоден.",
     "{b:Was} Chuckles hungry?\nЧаклз был голоден?"
    ],
    [
     "*you, we, they*\nмного и you",
     "They {o:were}{r:n't} at school.\nИх не было в школе.",
     "{o:Were} you at the party?\nТы был на празднике?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Короткий ответ",
    "head": [
     "Вопрос",
     "{g:Да}",
     "{r:Нет}"
    ],
    "rows": [
     [
      "{b:Was} he …?\nОн был …?",
      "Yes, he {b:was}.",
      "No, he {b:was}{r:n't}."
     ],
     [
      "{o:Were} you …?\nТы был …?",
      "Yes, I {b:was}.",
      "No, I {b:was}{r:n't}."
     ],
     [
      "{o:Were} they …?\nОни были …?",
      "Yes, they {o:were}.",
      "No, they {o:were}{r:n't}."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Larry was at the park?",
    "good": "Was Larry at the park?",
    "why": "В вопросе *Was* стоит первым."
   },
   {
    "bad": "Was you thirsty?",
    "good": "Were you thirsty?",
    "why": "С *you* всегда *were*."
   },
   {
    "bad": "Were you at home? — Yes, I were.",
    "good": "Were you at home? — Yes, I was.",
    "why": "Отвечаешь про себя — *I was*."
   }
  ],
  "remember": "Спросили *тебя* ({o:Were} you …?) — отвечай про себя: Yes, I {b:was}. / No, I {b:was}{r:n't}.",
  "note": "Полностью и коротко: was {r:not} = was{r:n't}, were {r:not} = were{r:n't}.",
  "examples": [
   {
    "en": "Chuckles wasn't hungry yesterday.",
    "ru": "Вчера Чаклз не был голоден."
   },
   {
    "en": "Larry and Lulu weren't at school last Monday.",
    "ru": "В прошлый понедельник Ларри и Лулу не были в школе."
   },
   {
    "en": "Was Granny at the party? — Yes, she was.",
    "ru": "Бабушка была на празднике? — Да."
   },
   {
    "en": "Were you tired after the party? — No, I wasn't.",
    "ru": "Ты устал после праздника? — Нет."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Was или Were?",
   "say": "С чего начнётся вопрос? Разложи карточки по столбикам.",
   "hint": "Посмотри, *про кого* вопрос: один (he, she, it) — *Was*, много или *you* — *Were*.",
   "items": [
    {
     "cols": [
      "{b:Was} …?",
      "{o:Were} …?"
     ],
     "why": "Про одного — *Was* …? Про многих и про *you* — *Were* …?",
     "cards": [
      {
       "t": "… Lulu thirsty?",
       "c": 0,
       "why": "Лулу одна (she) — *Was* Lulu thirsty?"
      },
      {
       "t": "… Grandpa at home?",
       "c": 0,
       "why": "Дедушка один (he) — *Was* Grandpa at home?"
      },
      {
       "t": "… the cake nice?",
       "c": 0,
       "why": "Торт один (it) — *Was* the cake nice?"
      },
      {
       "t": "… Chuckles scared?",
       "c": 0,
       "why": "Чаклз один (he) — *Was* Chuckles scared?"
      },
      {
       "t": "… you at the party?",
       "c": 1,
       "why": "С *you* всегда *were*: *Were* you at the party?"
      },
      {
       "t": "… Larry and Lulu hungry?",
       "c": 1,
       "why": "Ларри и Лулу — их двое (they): *Were* Larry and Lulu hungry?"
      },
      {
       "t": "… they at school?",
       "c": 1,
       "why": "*they* — много: *Were* they at school?"
      },
      {
       "t": "… the children happy?",
       "c": 1,
       "why": "Дети — их много (they): *Were* the children happy?"
      }
     ],
     "retry": {
      "cols": [
       "{b:Was} …?",
       "{o:Were} …?"
      ],
      "why": "Про одного — *Was* …? Про многих и про *you* — *Were* …?",
      "cards": [
       {
        "t": "… Larry tired?",
        "c": 0,
        "why": "Ларри один (he) — *Was* Larry tired?"
       },
       {
        "t": "… Granny in the garden?",
        "c": 0,
        "why": "Бабушка одна (she) — *Was* Granny in the garden?"
       },
       {
        "t": "… it hot yesterday?",
        "c": 0,
        "why": "С *it* — *was*: *Was* it hot yesterday?"
       },
       {
        "t": "… the dog hungry?",
        "c": 0,
        "why": "Собака одна (it) — *Was* the dog hungry?"
       },
       {
        "t": "… you sad?",
        "c": 1,
        "why": "С *you* всегда *were*: *Were* you sad?"
       },
       {
        "t": "… Mum and Dad at the zoo?",
        "c": 1,
        "why": "Мама и папа — их двое (they): *Were* Mum and Dad at the zoo?"
       },
       {
        "t": "… we late?",
        "c": 1,
        "why": "*we* — нас много: *Were* we late?"
       },
       {
        "t": "… the toys in the box?",
        "c": 1,
        "why": "Игрушек много (they): *Were* the toys in the box?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где ты был вчера?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Один (I, he, she, it) — *was / wasn't*, много и *you* — *were / weren't*. Ответ про себя — с *I*.",
   "items": [
    {
     "names": [
      "Lulu",
      "Larry"
     ],
     "scene": "Вчера у Чаклза был праздник. Лулу звонит Ларри — она не видела его на празднике.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Larry! ___ you at the party yesterday?",
       "opts": [
        {
         "t": "Were",
         "ok": true,
         "why": "Спрашиваем *you* — *Were* you …? И оно стоит в начале."
        },
        {
         "t": "Was",
         "why": "С *you* всегда *were*, даже если спрашиваем одного: *Were* you …?"
        },
        {
         "t": "Are",
         "why": "*Are* — это сейчас. А *yesterday* — вчера, уже было: *Were* you …?"
        }
       ]
      },
      {
       "who": 1,
       "t": "No, I ___. I was at home with Granny.",
       "opts": [
        {
         "t": "wasn't",
         "ok": true,
         "why": "Ларри отвечает про себя (*I*) — *No, I wasn't.*"
        },
        {
         "t": "weren't",
         "why": "*weren't* — с you, we, they. Про себя (*I*) — *wasn't*."
        },
        {
         "t": "am not",
         "why": "*am not* — это сейчас. Спросили про вчера — *No, I wasn't.*"
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh! ___ you tired?",
       "opts": [
        {
         "t": "Were",
         "ok": true,
         "why": "Спрашиваем *you* — значит *Were*, и оно стоит первым."
        },
        {
         "t": "Was",
         "why": "С *you* всегда *were*, даже если спрашиваем одного человека: *Were* you …?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I ___. Was the party good?",
       "opts": [
        {
         "t": "was",
         "ok": true,
         "why": "Про себя (*I*) — *Yes, I was.*"
        },
        {
         "t": "were",
         "why": "Спросили *Were you…?*, но отвечаешь про себя: *I was*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, it was! But Chuckles ___ happy.",
       "opts": [
        {
         "t": "wasn't",
         "ok": true,
         "why": "Чаклз один (he) — *wasn't*."
        },
        {
         "t": "weren't",
         "why": "*weren't* — когда их много. Чаклз один — *wasn't*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Why?"
      },
      {
       "who": 0,
       "t": "The bananas ___ on the table!",
       "opts": [
        {
         "t": "weren't",
         "ok": true,
         "why": "Бананов много (they) — *weren't*."
        },
        {
         "t": "wasn't",
         "why": "Бананов много, а *wasn't* — про одного. Нужно *weren't*."
        }
       ]
      }
     ],
     "why": "Один (I, he, she, it) — *was / wasn't*. Много и *you* — *were / weren't*. В вопросе *Was / Were* — первым.",
     "retry": {
      "names": [
       "Granny",
       "Lulu"
      ],
      "scene": "Вчера Лулу ходила в зоопарк. Бабушка расспрашивает её.",
      "lines": [
       {
        "who": 0,
        "t": "___ you at the zoo yesterday, Lulu?",
        "opts": [
         {
          "t": "Were",
          "ok": true,
          "why": "Спрашиваем *you* — *Were* you …? И оно стоит в начале."
         },
         {
          "t": "Was",
          "why": "С *you* всегда *were*, даже если спрашиваем одного: *Were* you …?"
         },
         {
          "t": "Are",
          "why": "*Are* — это сейчас. А *yesterday* — вчера, уже было: *Were* you …?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I ___!",
        "opts": [
         {
          "t": "was",
          "ok": true,
          "why": "Лулу отвечает про себя (*I*) — *Yes, I was.*"
         },
         {
          "t": "were",
          "why": "Спросили *Were you…?*, но отвечаешь про себя: *I was*."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ Larry with you?",
        "opts": [
         {
          "t": "Was",
          "ok": true,
          "why": "Ларри один (he) — *Was* Larry …?"
         },
         {
          "t": "Were",
          "why": "*Were* — с you и когда много. Ларри один — *Was*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, he ___. He was at school.",
        "opts": [
         {
          "t": "wasn't",
          "ok": true,
          "why": "Ларри один (he) — *No, he wasn't.*"
         },
         {
          "t": "weren't",
          "why": "*weren't* — когда их много. Про Ларри — *wasn't*."
         },
         {
          "t": "isn't",
          "why": "*isn't* — это сейчас. Вчера — *wasn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ the animals nice?",
        "opts": [
         {
          "t": "Were",
          "ok": true,
          "why": "Животных много (they) — *Were* the animals …?"
         },
         {
          "t": "Was",
          "why": "*Was* — про одного. Животных много — *Were*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, they were! But the lion ___ happy.",
        "opts": [
         {
          "t": "wasn't",
          "ok": true,
          "why": "Лев один (it) — *wasn't*."
         },
         {
          "t": "weren't",
          "why": "Лев один, а *weren't* — когда много. Нужно *wasn't*."
         }
        ]
       }
      ],
      "why": "Один (I, he, she, it) — *was / wasn't*. Много и *you* — *were / weren't*. В вопросе *Was / Were* — первым."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос — ответ",
   "say": "Найди ответ на каждый вопрос.",
   "hint": "Смотри, *про кого* вопрос: Larry — *he*, Lulu — *she*, you — отвечаешь *I*, двое и больше — *they*.",
   "items": [
    {
     "pairs": [
      {
       "l": "Were you thirsty?",
       "r": "Yes, I was.",
       "why": "Спрашивают тебя (*you*) — отвечаешь про себя: Yes, I was."
      },
      {
       "l": "Was Lulu at the zoo?",
       "r": "No, she wasn't.",
       "why": "Лулу — это *she*: No, she wasn't."
      },
      {
       "l": "Was Chuckles hungry?",
       "r": "Yes, he was.",
       "why": "Чаклз — это *he*: Yes, he was."
      },
      {
       "l": "Were Granny and Grandpa at home?",
       "r": "No, they weren't.",
       "why": "Бабушка и дедушка — это *they*: No, they weren't."
      },
      {
       "l": "Was the cake nice?",
       "r": "Yes, it was.",
       "why": "Торт — это *it*: Yes, it was."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Were you at school yesterday?",
        "r": "No, I wasn't.",
        "why": "Спрашивают тебя (*you*) — отвечаешь про себя: No, I wasn't."
       },
       {
        "l": "Was Larry tired?",
        "r": "Yes, he was.",
        "why": "Ларри — это *he*: Yes, he was."
       },
       {
        "l": "Was Granny in the garden?",
        "r": "Yes, she was.",
        "why": "Бабушка — это *she*: Yes, she was."
       },
       {
        "l": "Were the children happy?",
        "r": "Yes, they were.",
        "why": "Дети — это *they*: Yes, they were."
       },
       {
        "l": "Was it hot yesterday?",
        "r": "No, it wasn't.",
        "why": "Спросили с *it* — так и отвечаем: No, it wasn't."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "В вопросе *Was / Were* стоит первым. «Не был» — *wasn't / weren't* сразу после того, про кого говорим.",
   "items": [
    {
     "ru": "Ларри был в парке?",
     "words": [
      "Was",
      "Larry",
      "at",
      "the",
      "park"
     ],
     "extra": [
      "Were"
     ],
     "answer": "Was Larry at the park?",
     "why": "Ларри один — *Was*, и в вопросе оно стоит первым: *Was Larry* …?",
     "wrong": [
      {
       "a": "Larry was at the park",
       "why": "Так получилось не вопрос. В вопросе *Was* стоит первым: *Was Larry* …?"
      }
     ],
     "extraWhy": {
      "Were": "Ларри один, а *Were* — с you и когда много. Нужно *Was*."
     },
     "retry": {
      "ru": "Лулу вчера была дома?",
      "words": [
       "Was",
       "Lulu",
       "at",
       "home",
       "yesterday"
      ],
      "extra": [
       "Were"
      ],
      "answer": "Was Lulu at home yesterday?",
      "why": "Лулу одна — *Was*, и в вопросе оно стоит первым: *Was Lulu* …?",
      "wrong": [
       {
        "a": "Lulu was at home yesterday",
        "why": "Так получилось не вопрос. В вопросе *Was* стоит первым: *Was Lulu* …?"
       }
      ],
      "extraWhy": {
       "Were": "Лулу одна, а *Were* — с you и когда много. Нужно *Was*."
      }
     }
    },
    {
     "ru": "Ларри и Лулу вчера не были в школе.",
     "words": [
      "Larry",
      "and",
      "Lulu",
      "weren't",
      "at",
      "school",
      "yesterday"
     ],
     "extra": [
      "wasn't"
     ],
     "answer": "Larry and Lulu weren't at school yesterday.",
     "alt": [
      "Yesterday Larry and Lulu weren't at school.",
      "Lulu and Larry weren't at school yesterday.",
      "Yesterday Lulu and Larry weren't at school."
     ],
     "why": "Ларри и Лулу — их двое, значит *weren't*. Оно стоит сразу после них.",
     "wrong": [
      {
       "a": "weren't Larry and Lulu at school yesterday",
       "why": "Так получился вопрос. А нам надо сказать «не были»: Larry and Lulu *weren't* …"
      }
     ],
     "extraWhy": {
      "wasn't": "*wasn't* — про одного. Ларри и Лулу — их двое: *weren't*."
     },
     "retry": {
      "ru": "Бабушка и дедушка не были в саду.",
      "words": [
       "Granny",
       "and",
       "Grandpa",
       "weren't",
       "in",
       "the",
       "garden"
      ],
      "extra": [
       "wasn't"
      ],
      "answer": "Granny and Grandpa weren't in the garden.",
      "alt": [
       "Grandpa and Granny weren't in the garden."
      ],
      "why": "Бабушка и дедушка — их двое, значит *weren't*. Оно стоит сразу после них.",
      "wrong": [
       {
        "a": "weren't Granny and Grandpa in the garden",
        "why": "Так получился вопрос. А нам надо сказать «не были»: Granny and Grandpa *weren't* …"
       }
      ],
      "extraWhy": {
       "wasn't": "*wasn't* — про одного. Бабушка и дедушка — их двое: *weren't*."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Проверь каждое was и were: про кого оно — про одного, про многих или про *you*?",
   "items": [
    {
     "task": "Нажми на все *was* и *were* (и wasn't, weren't), которые стоят неправильно.",
     "text": "Larry and Lulu weren't at school yesterday. Were Larry tired? No, he weren't. Was Chuckles at home? Yes, he was.",
     "ok": [
      7,
      12
     ],
     "notes": {
      "3": "Ларри и Лулу — их двое: *weren't* стоит правильно.",
      "7": "Ларри один (he) — нужно *Was*: Was Larry tired?",
      "12": "Ларри один (he) — нужно *wasn't*: No, he wasn't.",
      "13": "Чаклз один (he) — *Was* стоит правильно.",
      "19": "Чаклз один (he) — *was* стоит правильно."
     },
     "why": "Про одного (he, she, it) — *was / wasn't*. Про многих и с *you* — *were / weren't*.",
     "retry": {
      "task": "Нажми на все *was* и *were* (и wasn't, weren't), которые стоят неправильно.",
      "text": "Granny wasn't in the garden. Was you at the zoo, Lulu? Yes, I was. Were the monkeys hungry? No, they wasn't.",
      "ok": [
       5,
       20
      ],
      "notes": {
       "1": "Бабушка одна (she) — *wasn't* стоит правильно.",
       "5": "С *you* всегда *were*: Were you at the zoo?",
       "13": "Лулу отвечает про себя (*I*) — *was* стоит правильно.",
       "14": "Обезьянок много (they) — *Were* стоит правильно.",
       "20": "Обезьянок много (they) — нужно *weren't*: No, they weren't."
      },
      "why": "Про одного (I, he, she, it) — *was / wasn't*. Про многих и с *you* — *were / weren't*."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли ответили?",
   "hint": "В коротком ответе — то же слово, что в вопросе. Но про себя (*I*) — всегда *was / wasn't*.",
   "items": [
    {
     "q": "Правильно ли ответили на вопрос?",
     "rows": [
      {
       "s": "Were you at home? — Yes, I was.",
       "ok": true,
       "why": "Спросили тебя (*you*) — отвечаешь про себя: Yes, I was. Всё верно.",
       "brief": "Про себя — *I was*."
      },
      {
       "s": "Was Lulu thirsty? — No, she weren't.",
       "ok": false,
       "why": "Лулу одна (she) — нужно *wasn't*: No, she wasn't.",
       "brief": "Про Лулу — *wasn't*."
      },
      {
       "s": "Were Larry and Lulu at the zoo? — Yes, they were.",
       "ok": true,
       "why": "Ларри и Лулу — это *they*: Yes, they were. Всё верно.",
       "brief": "Двое — *they were*."
      },
      {
       "s": "Were you happy? — Yes, you were.",
       "ok": false,
       "why": "Спросили тебя — отвечаешь про себя: Yes, *I was*.",
       "brief": "Про себя — *I was*."
      },
      {
       "s": "Was it cold yesterday? — No, it wasn't.",
       "ok": true,
       "why": "Спросили с *it* — так и отвечаем: No, it wasn't. Всё верно.",
       "brief": "*it* — *wasn't*."
      },
      {
       "s": "Was Grandpa tired? — No, he wasn't.",
       "ok": true,
       "why": "Дедушка — это *he*: No, he wasn't. Всё верно.",
       "brief": "Дедушка — *he wasn't*."
      }
     ],
     "why": "В коротком ответе: про одного — *was / wasn't*, про многих — *were / weren't*. Спросили тебя — *I was / I wasn't*.",
     "retry": {
      "q": "Правильно ли ответили на вопрос?",
      "rows": [
       {
        "s": "Was Chuckles hungry? — Yes, he was.",
        "ok": true,
        "why": "Чаклз — это *he*: Yes, he was. Всё верно.",
        "brief": "Чаклз — *he was*."
       },
       {
        "s": "Were you at school? — No, I weren't.",
        "ok": false,
        "why": "Про себя (*I*) — нужно *wasn't*: No, I wasn't.",
        "brief": "Про себя — *I wasn't*."
       },
       {
        "s": "Were the children sad? — No, they weren't.",
        "ok": true,
        "why": "Дети — это *they*: No, they weren't. Всё верно.",
        "brief": "Дети — *they weren't*."
       },
       {
        "s": "Was Granny at the party? — Yes, she were.",
        "ok": false,
        "why": "Бабушка одна (she) — нужно *was*: Yes, she was.",
        "brief": "Про бабушку — *she was*."
       },
       {
        "s": "Were you scared? — No, I wasn't.",
        "ok": true,
        "why": "Спросили тебя — отвечаешь про себя: No, I wasn't. Всё верно.",
        "brief": "Про себя — *I wasn't*."
       },
       {
        "s": "Was Larry at home? — No, she wasn't.",
        "ok": false,
        "why": "Ларри — мальчик, это *he*: No, he wasn't.",
        "brief": "Ларри — это *he*."
       }
      ],
      "why": "В коротком ответе: про одного — *was / wasn't*, про многих — *were / weren't*. Спросили тебя — *I was / I wasn't*."
     }
    }
   ]
  }
 ]
};
