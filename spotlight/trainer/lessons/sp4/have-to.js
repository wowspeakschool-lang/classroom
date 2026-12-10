/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-have-to",
 "grade": 4,
 "group": "7-9",
 "module": "Module 2 · A working day",
 "topic": "have to",
 "title": "I have to… / He has to…",
 "video": "7+/Have to don_t have to + chores.mp4",
 "memo": {
  "rule": "*have to* + действие — «*надо*», «*приходится*»: так нужно, так устроен день.",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "*I, you,*\n*we, they*",
     "{o:have to}\n+ действие",
     "I {o:have to} get up at seven.\nМне надо вставать в семь."
    ],
    [
     "{b:he, she, it}",
     "{b:has to}\n+ действие",
     "Lulu {b:has to} feed the cat.\nЛулу надо кормить кошку."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "She have to help Mum.",
    "good": "She has to help Mum.",
    "why": "Она одна (*she*) — *has to*."
   },
   {
    "bad": "I have clean my room.",
    "good": "I have to clean my room.",
    "why": "Без *to* нельзя: have *to* + действие."
   },
   {
    "bad": "Dad has to goes to work.",
    "good": "Dad has to go to work.",
    "why": "После *to* — действие без -s."
   }
  ],
  "remember": "Буква -s есть только в {b:has to}. После *to* действие всегда простое: she has to {g:go}, he has to {g:feed}.",
  "examples": [
   {
    "en": "I have to be at school at nine o'clock.",
    "ru": "Мне надо быть в школе в девять часов."
   },
   {
    "en": "We have to help Mum on Saturday.",
    "ru": "В субботу нам надо помогать маме."
   },
   {
    "en": "Peter has to walk the dog every day.",
    "ru": "Питеру каждый день надо гулять с собакой."
   },
   {
    "en": "My dad is a vet. He has to get up early.",
    "ru": "Мой папа — ветеринар. Ему приходится рано вставать."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "have to или has to?",
   "say": "Разложи карточки по столбикам.",
   "hint": "Один человек (он, она) — *has to*. I, you, we, they — *have to*.",
   "items": [
    {
     "cols": [
      "*have to*",
      "*has to*"
     ],
     "why": "С I, we, they — *have to*. Про одного (Lulu, my dad, Grandma) — *has to*.",
     "cards": [
      {
       "t": "I",
       "c": 0,
       "why": "*I* — «я» → *have to*: I have to …"
      },
      {
       "t": "Lulu",
       "c": 1,
       "why": "*Lulu* — она одна → *has to*: Lulu has to …"
      },
      {
       "t": "we",
       "c": 0,
       "why": "*we* — «мы», нас много → *have to*: We have to …"
      },
      {
       "t": "my dad",
       "c": 1,
       "why": "*my dad* — он один → *has to*: My dad has to …"
      },
      {
       "t": "they",
       "c": 0,
       "why": "*they* — «они», их много → *have to*: They have to …"
      },
      {
       "t": "Grandma",
       "c": 1,
       "why": "*Grandma* — она одна → *has to*: Grandma has to …"
      }
     ],
     "retry": {
      "cols": [
       "*have to*",
       "*has to*"
      ],
      "why": "С you и когда их много (the children, Larry and Lulu) — *have to*. Про одного (Larry, my mum, Peter) — *has to*.",
      "cards": [
       {
        "t": "you",
        "c": 0,
        "why": "*you* — «ты» или «вы» → *have to*: You have to …"
       },
       {
        "t": "Larry",
        "c": 1,
        "why": "*Larry* — он один → *has to*: Larry has to …"
       },
       {
        "t": "my mum",
        "c": 1,
        "why": "*my mum* — она одна → *has to*: My mum has to …"
       },
       {
        "t": "the children",
        "c": 0,
        "why": "*the children* — дети, их много → *have to*: The children have to …"
       },
       {
        "t": "Peter",
        "c": 1,
        "why": "*Peter* — он один → *has to*: Peter has to …"
       },
       {
        "t": "Larry and Lulu",
        "c": 0,
        "why": "*Larry and Lulu* — их двое, это «они» → *have to*: Larry and Lulu have to …"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Утро субботы",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Он, она — *has to*, остальные — *have to*. Не забудь *to*, а после него — действие без -s.",
   "items": [
    {
     "names": [
      "Larry",
      "Mum"
     ],
     "scene": "Утро субботы. Ларри хочет гулять, а мама говорит, какие у всех дела.",
     "lines": [
      {
       "who": 0,
       "t": "Mum, can I play football with Peter?"
      },
      {
       "who": 1,
       "t": "Not now, Larry. You ___ clean your room.",
       "opts": [
        {
         "t": "have to",
         "ok": true,
         "why": "С *you* — *have to*: You have to clean your room."
        },
        {
         "t": "has to",
         "why": "*has to* — про одного: он, она. С *you* — *have to*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. And Lulu? She ___ help too!",
       "opts": [
        {
         "t": "has to",
         "ok": true,
         "why": "Лулу одна (*she*) — *has to*: She has to help."
        },
        {
         "t": "have to",
         "why": "*have to* — с I, you, we, they. *She* — одна, поэтому *has to*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, she has to wash the dishes. And I ___ go to the shops.",
       "opts": [
        {
         "t": "have to",
         "ok": true,
         "why": "С *I* — *have to*: I have to go to the shops."
        },
        {
         "t": "have",
         "why": "Без *to* нельзя. «Мне надо идти» — I have *to* go."
        }
       ]
      },
      {
       "who": 0,
       "t": "And Dad?"
      },
      {
       "who": 1,
       "t": "Dad has to ___ the car.",
       "opts": [
        {
         "t": "wash",
         "ok": true,
         "why": "После *has to* — действие без -s: has to wash."
        },
        {
         "t": "washes",
         "why": "Буква -s уже есть в *has*. После *to* — просто *wash*."
        }
       ]
      }
     ],
     "why": "Он, она — *has to*, I, you, we, they — *have to*. После *to* — действие без -s.",
     "retry": {
      "names": [
       "Lulu",
       "Grandma"
      ],
      "scene": "Лулу в гостях у бабушки на ферме. Утром у всех есть дела.",
      "lines": [
       {
        "who": 0,
        "t": "Grandma, can we go to the park?"
       },
       {
        "who": 1,
        "t": "Later, Lulu. First we ___ feed the animals.",
        "opts": [
         {
          "t": "have to",
          "ok": true,
          "why": "С *we* — *have to*: We have to feed the animals."
         },
         {
          "t": "has to",
          "why": "*has to* — про одного: он, она. *We* — нас много, поэтому *have to*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Grandpa ___ get up at six every day!",
        "opts": [
         {
          "t": "has to",
          "ok": true,
          "why": "Дедушка один (*he*) — *has to*: Grandpa has to get up at six."
         },
         {
          "t": "have to",
          "why": "*have to* — с I, you, we, they. Дедушка один — *has to*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, he's a farmer. And you ___ water the flowers.",
        "opts": [
         {
          "t": "have to",
          "ok": true,
          "why": "С *you* — *have to*: You have to water the flowers."
         },
         {
          "t": "have",
          "why": "Без *to* нельзя. «Тебе надо полить» — you have *to* water."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK! And Larry has to ___ the dog.",
        "opts": [
         {
          "t": "walk",
          "ok": true,
          "why": "После *has to* — действие без -s: has to walk."
         },
         {
          "t": "walks",
          "why": "Буква -s уже есть в *has*. После *to* — просто *walk*."
         }
        ]
       }
      ],
      "why": "Он, она — *has to*, I, you, we, they — *have to*. После *to* — действие без -s."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три карточки подходят, одна — нет.",
   "hint": "*has to* — только про одного: он или она.",
   "items": [
    {
     "q": "Кто НЕ подходит: … *has to* feed the cat?",
     "cards": [
      {
       "t": "Lulu",
       "why": "Лулу одна (*she*): Lulu has to feed the cat."
      },
      {
       "t": "my mum",
       "why": "Мама одна (*she*): My mum has to feed the cat."
      },
      {
       "t": "we",
       "ok": true,
       "why": "*we* — «мы», нас много. Нужно *have to*: We have to feed the cat."
      },
      {
       "t": "Larry",
       "why": "Ларри один (*he*): Larry has to feed the cat."
      }
     ],
     "why": "*has to* — про одного: Lulu, my mum, Larry. С *we* — *have to*.",
     "retry": {
      "q": "Кто НЕ подходит: … *have to* go to school?",
      "cards": [
       {
        "t": "I",
        "why": "*I* — «я»: I have to go to school."
       },
       {
        "t": "they",
        "why": "*they* — «они»: They have to go to school."
       },
       {
        "t": "Peter",
        "ok": true,
        "why": "Питер один (*he*). Нужно *has to*: Peter has to go to school."
       },
       {
        "t": "you",
        "why": "*you* — «ты»: You have to go to school."
       }
      ],
      "why": "*have to* — с I, you, we, they. Про одного (Peter) — *has to*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Сначала кто, потом *have to* или *has to*, потом действие.",
   "items": [
    {
     "ru": "Мне надо вставать в семь.",
     "words": [
      "I",
      "have",
      "to",
      "get",
      "up",
      "at",
      "seven"
     ],
     "extra": [
      "has"
     ],
     "answer": "I have to get up at seven.",
     "why": "С *I* — *have to*: I have to get up at seven.",
     "extraWhy": {
      "has": "*has to* — про одного: он, она. С *I* — *have to*."
     },
     "retry": {
      "ru": "Нам надо мыть посуду.",
      "words": [
       "we",
       "have",
       "to",
       "wash",
       "the",
       "dishes"
      ],
      "extra": [
       "has"
      ],
      "answer": "We have to wash the dishes.",
      "why": "С *we* — *have to*: We have to wash the dishes.",
      "extraWhy": {
       "has": "*has to* — про одного: он, она. *We* — нас много, поэтому *have to*."
      }
     }
    },
    {
     "ru": "Папе надо работать в субботу.",
     "words": [
      "Dad",
      "has",
      "to",
      "work",
      "on",
      "Saturday"
     ],
     "extra": [
      "have"
     ],
     "answer": "Dad has to work on Saturday.",
     "alt": [
      "On Saturday Dad has to work."
     ],
     "why": "Папа один (*he*) — *has to*: Dad has to work on Saturday.",
     "extraWhy": {
      "have": "*have to* — с I, you, we, they. Папа один — *has to*."
     },
     "retry": {
      "ru": "Лулу надо помогать маме.",
      "words": [
       "Lulu",
       "has",
       "to",
       "help",
       "Mum"
      ],
      "extra": [
       "have"
      ],
      "answer": "Lulu has to help Mum.",
      "why": "Лулу одна (*she*) — *has to*: Lulu has to help Mum.",
      "extraWhy": {
       "have": "*have to* — с I, you, we, they. Лулу одна — *has to*."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "say": "Правильно ли составлено предложение?",
   "hint": "Проверь три вещи: have или has? есть ли *to*? нет ли лишней -s после to?",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "Lulu has to feed the dog.",
       "ok": true,
       "why": "Всё верно: Лулу одна — *has to*, после to — *feed*.",
       "brief": "Лулу одна — has to."
      },
      {
       "s": "I has to go to school.",
       "ok": false,
       "why": "С *I* — *have to*: I have to go to school.",
       "brief": "С I — have to."
      },
      {
       "s": "We have to water the flowers.",
       "ok": true,
       "why": "Всё верно: с *we* — *have to*.",
       "brief": "С we — have to."
      },
      {
       "s": "Dad has to goes to work.",
       "ok": false,
       "why": "После *to* — действие без -s: Dad has to go to work.",
       "brief": "После to — go, без -s."
      },
      {
       "s": "They have clean their room.",
       "ok": false,
       "why": "Пропало *to*: They have to clean their room.",
       "brief": "Без to нельзя."
      }
     ],
     "why": "Он, она — *has to*, I, you, we, they — *have to*. *to* нужно всегда, а после него — действие без -s.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "She have to wash the dishes.",
        "ok": false,
        "why": "Она одна (*she*) — *has to*: She has to wash the dishes.",
        "brief": "С she — has to."
       },
       {
        "s": "Larry has to walk the dog.",
        "ok": true,
        "why": "Всё верно: Ларри один — *has to*, после to — *walk*.",
        "brief": "Ларри один — has to."
       },
       {
        "s": "Peter has to cleans his room.",
        "ok": false,
        "why": "После *to* — действие без -s: Peter has to clean his room.",
        "brief": "После to — clean, без -s."
       },
       {
        "s": "You have to get up at seven.",
        "ok": true,
        "why": "Всё верно: с *you* — *have to*.",
        "brief": "С you — have to."
       },
       {
        "s": "I have help my mum.",
        "ok": false,
        "why": "Пропало *to*: I have to help my mum.",
        "brief": "Без to нельзя."
       }
      ],
      "why": "Он, она — *has to*, I, you, we, they — *have to*. *to* нужно всегда, а после него — действие без -s."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки в рассказе",
   "hint": "Кто это: один (он, она) — *has to*, остальные — *have to*. После *to* — действие без -s.",
   "items": [
    {
     "task": "Нажми на все слова, которые стоят неправильно.",
     "text": "I'm Lulu. On Monday I have to get up at seven. Larry have to feed the cat. Mum and Dad have to go to work. Grandma has to walks the dog.",
     "ok": [
      12,
      28
     ],
     "notes": {
      "5": "С *I* — *have to*. Здесь всё верно.",
      "12": "Ларри один (*he*) — нужно *has to*: Larry has to feed the cat.",
      "20": "Мама и папа — их двое, поэтому *have to*. Здесь всё верно.",
      "26": "Бабушка одна — *has to* стоит правильно.",
      "28": "После *to* — действие без -s: Grandma has to walk the dog."
     },
     "why": "Он, она — *has to*, I, you, we, they — *have to*. После *to* — действие без -s.",
     "retry": {
      "task": "Нажми на все слова, которые стоят неправильно.",
      "text": "I'm Larry. On Saturday I has to clean my room. Lulu has to waters the flowers. Mum and Dad have to work. Peter has to help his dad.",
      "ok": [
       5,
       13
      ],
      "notes": {
       "5": "С *I* — *have to*: I have to clean my room.",
       "11": "Лулу одна — *has to* стоит правильно.",
       "13": "После *to* — действие без -s: Lulu has to water the flowers.",
       "19": "Мама и папа — их двое, поэтому *have to*. Здесь всё верно.",
       "23": "Питер один — *has to* стоит правильно."
      },
      "why": "Он, она — *has to*, I, you, we, they — *have to*. После *to* — действие без -s."
     }
    }
   ]
  }
 ]
};
