/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-have-to-negative-questions",
 "grade": 4,
 "group": "7-9",
 "module": "Module 2 · A working day",
 "topic": "have to",
 "title": "don't have to / Do you have to…?",
 "memo": {
  "rule": "*don't have to* — «*не надо*», можно не делать. Спрашиваем с *Do* / *Does*.",
  "table": {
   "head": [
    "",
    "*I, you, we, they*",
    "{b:he, she, it}"
   ],
   "rows": [
    [
     "{r:Не надо}",
     "I {r:don't} have to get up early.\nМне не надо рано вставать.",
     "Peter {r:doesn't} have to go to school.\nПитеру не надо в школу."
    ],
    [
     "*Вопрос*",
     "{p:Do} you have to help Mum?\nТебе надо помогать маме?",
     "{p:Does} Lulu have to help Mum?\nЛулу надо помогать маме?"
    ],
    [
     "*Ответ*",
     "{g:Yes, I do.}\n{r:No, I don't.}",
     "{g:Yes, she does.}\n{r:No, she doesn't.}"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "He don't have to go to school.",
    "good": "He doesn't have to go to school.",
    "why": "Он один (*he*) — *doesn't*."
   },
   {
    "bad": "Does Lulu has to help Mum?",
    "good": "Does Lulu have to help Mum?",
    "why": "После *does* — снова *have to*."
   },
   {
    "bad": "Do you have to go? — Yes, I have.",
    "good": "Do you have to go? — Yes, I do.",
    "why": "Спросили с *Do* — отвечаем *do*."
   }
  ],
  "remember": "Если есть {p:does} или {r:doesn't}, дальше всегда *have to*, а не has to: She {r:doesn't} have to… / {p:Does} she have to…?",
  "note": "don't have to — это не «нельзя»! Просто не нужно: хочешь — делай, хочешь — нет.",
  "examples": [
   {
    "en": "Peter doesn't have to go to school on Saturday.",
    "ru": "Питеру не надо ходить в школу в субботу."
   },
   {
    "en": "You don't have to wash the dishes, Lulu.",
    "ru": "Лулу, тебе не надо мыть посуду."
   },
   {
    "en": "Do you have to go to school on Monday? — Yes, I do.",
    "ru": "Тебе надо идти в школу в понедельник? — Да."
   },
   {
    "en": "Does Larry have to get up early? — No, he doesn't.",
    "ru": "Ларри надо рано вставать? — Нет."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "don't или doesn't?",
   "say": "Разложи карточки по столбикам.",
   "hint": "Один человек (он, она) — *doesn't*. I, you, we, they — *don't*.",
   "items": [
    {
     "cols": [
      "*don't* have to",
      "*doesn't* have to"
     ],
     "why": "С I, we, they — *don't have to*. Про одного (Peter, my mum, Larry) — *doesn't have to*.",
     "cards": [
      {
       "t": "I",
       "c": 0,
       "why": "*I* — «я» → *don't have to*."
      },
      {
       "t": "Peter",
       "c": 1,
       "why": "*Peter* — он один → *doesn't have to*."
      },
      {
       "t": "we",
       "c": 0,
       "why": "*we* — «мы», нас много → *don't have to*."
      },
      {
       "t": "my mum",
       "c": 1,
       "why": "*my mum* — она одна → *doesn't have to*."
      },
      {
       "t": "they",
       "c": 0,
       "why": "*they* — «они», их много → *don't have to*."
      },
      {
       "t": "Larry",
       "c": 1,
       "why": "*Larry* — он один → *doesn't have to*."
      }
     ],
     "retry": {
      "cols": [
       "*don't* have to",
       "*doesn't* have to"
      ],
      "why": "С you и когда их много (my friends, Larry and Lulu) — *don't have to*. Про одного (Lulu, Dad, Grandma) — *doesn't have to*.",
      "cards": [
       {
        "t": "you",
        "c": 0,
        "why": "*you* — «ты» или «вы» → *don't have to*."
       },
       {
        "t": "Lulu",
        "c": 1,
        "why": "*Lulu* — она одна → *doesn't have to*."
       },
       {
        "t": "my friends",
        "c": 0,
        "why": "*my friends* — друзей много → *don't have to*."
       },
       {
        "t": "Dad",
        "c": 1,
        "why": "*Dad* — он один → *doesn't have to*."
       },
       {
        "t": "Grandma",
        "c": 1,
        "why": "*Grandma* — она одна → *doesn't have to*."
       },
       {
        "t": "Larry and Lulu",
        "c": 0,
        "why": "*Larry and Lulu* — их двое, это «они» → *don't have to*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Надо или не надо?",
   "say": "Прочитай и выбери, что подходит.",
   "hint": "*has to / have to* — «надо». *doesn't / don't have to* — «не надо». Про одного — doesn't, с I, you, we, they — don't.",
   "items": [
    {
     "q": "It's Sunday. There's no school today. Larry ___ get up early.",
     "opts": [
      {
       "t": "doesn't have to",
       "ok": true,
       "why": "В воскресенье школы нет — рано вставать *не надо*. Ларри один — *doesn't have to*."
      },
      {
       "t": "has to",
       "why": "*has to* — «надо». А в воскресенье школы нет, вставать рано не нужно: Larry *doesn't have to* get up early."
      },
      {
       "t": "don't have to",
       "why": "Смысл верный, но Ларри один (*he*) — нужно *doesn't*: Larry doesn't have to get up early."
      }
     ],
     "retry": {
      "q": "It's Saturday. Dad is at home today. He ___ go to work.",
      "opts": [
       {
        "t": "doesn't have to",
        "ok": true,
        "why": "Папа сегодня дома — на работу идти *не надо*. Он один — *doesn't have to*."
       },
       {
        "t": "has to",
        "why": "*has to* — «надо». А папа сегодня дома, на работу не нужно: He *doesn't have to* go to work."
       },
       {
        "t": "don't have to",
        "why": "Смысл верный, но папа один (*he*) — нужно *doesn't*: He doesn't have to go to work."
       }
      ]
     }
    },
    {
     "q": "The dishes are clean. We ___ wash them.",
     "opts": [
      {
       "t": "don't have to",
       "ok": true,
       "why": "Посуда чистая — мыть её *не надо*. С *we* — *don't have to*."
      },
      {
       "t": "have to",
       "why": "*have to* — «надо». А посуда уже чистая, мыть не нужно: We *don't have to* wash them."
      },
      {
       "t": "doesn't have to",
       "why": "Смысл верный, но *we* — нас много. Нужно *don't*: We don't have to wash them."
      }
     ],
     "retry": {
      "q": "The cat isn't hungry. You ___ feed it now.",
      "opts": [
       {
        "t": "don't have to",
        "ok": true,
        "why": "Кошка не голодная — кормить её сейчас *не надо*. С *you* — *don't have to*."
       },
       {
        "t": "have to",
        "why": "*have to* — «надо». А кошка не голодная, кормить не нужно: You *don't have to* feed it now."
       },
       {
        "t": "doesn't have to",
        "why": "Смысл верный, но с *you* — *don't*: You don't have to feed it now."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Пойдём в парк?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "С you, I — *Do* и *do / don't*. Про одного (he, she) — *Does* и *does / doesn't*.",
   "items": [
    {
     "names": [
      "Peter",
      "Lulu"
     ],
     "scene": "Утро субботы. Питер зовёт Лулу в парк.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Lulu! Let's go to the park!"
      },
      {
       "who": 1,
       "t": "OK, but I have to clean my room first."
      },
      {
       "who": 0,
       "t": "___ you have to clean it now?",
       "opts": [
        {
         "t": "Do",
         "ok": true,
         "why": "С *you* вопрос начинаем с *Do*: Do you have to clean it now?"
        },
        {
         "t": "Does",
         "why": "*Does* — про одного: он, она. С *you* — *Do*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I ___. Sorry!",
       "opts": [
        {
         "t": "do",
         "ok": true,
         "why": "Спросили с *Do* — коротко отвечаем *Yes, I do*."
        },
        {
         "t": "have",
         "why": "Так не отвечают. Спросили с *Do* — отвечаем *Yes, I do*."
        }
       ]
      },
      {
       "who": 0,
       "t": "___ Larry have to clean his room too?",
       "opts": [
        {
         "t": "Does",
         "ok": true,
         "why": "Ларри один (*he*) — вопрос с *Does*: Does Larry have to…?"
        },
        {
         "t": "Do",
         "why": "*Do* — с I, you, we, they. Ларри один — *Does*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, he ___. His room is clean!",
       "opts": [
        {
         "t": "doesn't",
         "ok": true,
         "why": "Про него (*he*) коротко: *No, he doesn't*."
        },
        {
         "t": "don't",
         "why": "*don't* — с I, you, we, they. С *he* — *No, he doesn't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK! See you later!"
      }
     ],
     "why": "С I, you — *Do…? — Yes, I do / No, I don't*. Про одного — *Does…? — Yes, he does / No, he doesn't*.",
     "retry": {
      "names": [
       "Larry",
       "Dad"
      ],
      "scene": "Вечер воскресенья. Ларри спрашивает папу про понедельник.",
      "lines": [
       {
        "who": 0,
        "t": "Dad, ___ I have to get up early tomorrow?",
        "opts": [
         {
          "t": "do",
          "ok": true,
          "why": "С *I* вопрос — с *do*: Do I have to get up early?"
         },
         {
          "t": "does",
          "why": "*does* — про одного: он, она. С *I* — *do*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, you ___. It's Monday tomorrow!",
        "opts": [
         {
          "t": "do",
          "ok": true,
          "why": "Спросили с *do* — отвечаем *Yes, you do*."
         },
         {
          "t": "are",
          "why": "*are* — это ответ на вопрос с Am / Are: Am I late? — Yes, you are. Спросили с *do* — отвечаем *Yes, you do*."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ Mum have to go to work tomorrow?",
        "opts": [
         {
          "t": "Does",
          "ok": true,
          "why": "Мама одна (*she*) — вопрос с *Does*: Does Mum have to…?"
         },
         {
          "t": "Do",
          "why": "*Do* — с I, you, we, they. Мама одна — *Does*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, she ___. She's on holiday!",
        "opts": [
         {
          "t": "doesn't",
          "ok": true,
          "why": "Про неё (*she*) коротко: *No, she doesn't*."
         },
         {
          "t": "don't",
          "why": "*don't* — с I, you, we, they. С *she* — *No, she doesn't*."
         }
        ]
       }
      ],
      "why": "С I, you — *Do…? — Yes, you do*. Про одного — *Does…? — No, she doesn't*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Вопрос начинается с *Do* или *Does*. «Не надо» — *don't / doesn't have to*.",
   "items": [
    {
     "ru": "Тебе надо кормить собаку?",
     "words": [
      "do",
      "you",
      "have",
      "to",
      "feed",
      "the",
      "dog"
     ],
     "extra": [
      "does"
     ],
     "answer": "Do you have to feed the dog?",
     "why": "С *you* вопрос начинаем с *Do*: Do you have to feed the dog?",
     "extraWhy": {
      "does": "*Does* — про одного: он, она. С *you* — *Do*."
     },
     "wrong": [
      {
       "a": "you do have to feed the dog",
       "why": "В вопросе *Do* стоит первым: *Do you* have to feed the dog?"
      }
     ],
     "retry": {
      "ru": "Ларри надо убирать свою комнату?",
      "words": [
       "does",
       "Larry",
       "have",
       "to",
       "clean",
       "his",
       "room"
      ],
      "extra": [
       "has"
      ],
      "answer": "Does Larry have to clean his room?",
      "why": "Ларри один — *Does*, а дальше снова *have to*: Does Larry have to clean his room?",
      "extraWhy": {
       "has": "После *Does* — снова *have*, а не has: Does Larry have to…?"
      },
      "wrong": [
       {
        "a": "Larry does have to clean his room",
        "why": "В вопросе *Does* стоит первым: *Does Larry* have to clean his room?"
       }
      ]
     }
    },
    {
     "ru": "Мне не надо вставать рано в воскресенье.",
     "words": [
      "I",
      "don't",
      "have",
      "to",
      "get",
      "up",
      "early",
      "on",
      "Sunday"
     ],
     "extra": [
      "doesn't"
     ],
     "answer": "I don't have to get up early on Sunday.",
     "alt": [
      "On Sunday I don't have to get up early."
     ],
     "why": "С *I* — *don't have to*: I don't have to get up early on Sunday.",
     "extraWhy": {
      "doesn't": "*doesn't* — про одного: он, она. С *I* — *don't*."
     },
     "retry": {
      "ru": "Лулу не надо мыть посуду.",
      "words": [
       "Lulu",
       "doesn't",
       "have",
       "to",
       "wash",
       "the",
       "dishes"
      ],
      "extra": [
       "don't"
      ],
      "answer": "Lulu doesn't have to wash the dishes.",
      "why": "Лулу одна (*she*) — *doesn't have to*: Lulu doesn't have to wash the dishes.",
      "extraWhy": {
       "don't": "*don't* — с I, you, we, they. Лулу одна — *doesn't*."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос и ответ",
   "say": "Найди ответ на каждый вопрос.",
   "hint": "Смотри, про кого вопрос: you → I, один человек → he / she, двое → they. *Do* → do / don't, *Does* → does / doesn't.",
   "items": [
    {
     "pairs": [
      {
       "l": "Do you have to feed the cat?",
       "r": "Yes, I do.",
       "why": "Спросили «ты?» с *Do* — отвечаем про себя: *Yes, I do*."
      },
      {
       "l": "Does Lulu have to wash the dishes?",
       "r": "Yes, she does.",
       "why": "Лулу — *she*, спросили с *Does*: *Yes, she does*."
      },
      {
       "l": "Does Larry have to clean his room?",
       "r": "No, he doesn't.",
       "why": "Ларри — *he*, спросили с *Does*: *No, he doesn't*."
      },
      {
       "l": "Do Mum and Dad have to work on Sunday?",
       "r": "No, they don't.",
       "why": "Мама и папа — *they*, спросили с *Do*: *No, they don't*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Does Peter have to walk the dog?",
        "r": "Yes, he does.",
        "why": "Питер — *he*, спросили с *Does*: *Yes, he does*."
       },
       {
        "l": "Does Grandma have to work?",
        "r": "No, she doesn't.",
        "why": "Бабушка — *she*, спросили с *Does*: *No, she doesn't*."
       },
       {
        "l": "Do you have to help your mum?",
        "r": "No, I don't.",
        "why": "Спросили «ты?» с *Do* — отвечаем про себя: *No, I don't*."
       },
       {
        "l": "Do Larry and Lulu have to go to school today?",
        "r": "Yes, they do.",
        "why": "Ларри и Лулу — *they*, спросили с *Do*: *Yes, they do*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неправильное слово, а потом выбери, каким оно должно быть.",
   "hint": "Про одного — *doesn't / does*, с I, you, we, they — *don't / do*. Спросили с Do — отвечаем do.",
   "items": [
    {
     "s": "Lulu don't have to clean her room.",
     "bad": 1,
     "fix": [
      "doesn't"
     ],
     "opts": [
      "doesn't",
      "isn't"
     ],
     "why": "Лулу одна (*she*) — *doesn't*: Lulu doesn't have to clean her room.",
     "wrong": [
      {
       "a": [
        "isn't"
       ],
       "why": "*isn't* — это «не» от is: Lulu isn't sad — «Лулу не грустная». А «не надо» — *doesn't have to*."
      }
     ],
     "retry": {
      "s": "Dad don't have to go to work today.",
      "bad": 1,
      "fix": [
       "doesn't"
      ],
      "opts": [
       "doesn't",
       "isn't"
      ],
      "why": "Папа один (*he*) — *doesn't*: Dad doesn't have to go to work today.",
      "wrong": [
       {
        "a": [
         "isn't"
        ],
        "why": "*isn't* — это «не» от is: Dad isn't sad — «Папа не грустный». А «не надо» — *doesn't have to*."
       }
      ]
     }
    },
    {
     "s": "Do you have to get up early? — Yes, I have.",
     "bad": 10,
     "fix": [
      "do"
     ],
     "opts": [
      "do",
      "am"
     ],
     "why": "Спросили с *Do* — коротко отвечаем *Yes, I do*.",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "*am* — это ответ на вопрос с Are: Are you ten? — Yes, I am. Спросили с *Do* — отвечаем *Yes, I do*."
      }
     ],
     "retry": {
      "s": "Does Lulu have to wash the dishes? — No, she hasn't.",
      "bad": 10,
      "fix": [
       "doesn't"
      ],
      "opts": [
       "doesn't",
       "isn't"
      ],
      "why": "Спросили с *Does* — коротко отвечаем *No, she doesn't*.",
      "wrong": [
       {
        "a": [
         "isn't"
        ],
        "why": "*isn't* — это ответ на вопрос с Is: Is she sad? — No, she isn't. Спросили с *Does* — отвечаем *No, she doesn't*."
       }
      ]
     }
    }
   ]
  }
 ]
};
