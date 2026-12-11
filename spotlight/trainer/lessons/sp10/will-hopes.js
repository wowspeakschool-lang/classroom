/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-will-hopes",
 "grade": 10,
 "group": "10+",
 "module": "Module 3 · Schooldays & Work",
 "topic": "Future Simple (will)",
 "title": "will: надежды, страхи, помощь",
 "memo": {
  "rule": "С *will* + глагол говорят, на что *надеются* и чего *боятся*, *предлагают помощь* и *комментируют* то, что будет.",
  "table": {
   "head": [
    "",
    "Как",
    "Пример"
   ],
   "rows": [
    [
     "Надежда",
     "{p:I hope} + {b:will}",
     "{p:I hope} you{b:'ll} enjoy the trip.\nНадеюсь, тебе понравится поездка."
    ],
    [
     "Страх",
     "{p:I'm afraid}\n{p:I'm worried} + {b:will}",
     "{p:I'm afraid} I{b:'ll} fail the test.\nБоюсь, я завалю тест."
    ],
    [
     "Предлагаю помощь",
     "{b:I'll} + V (for you)",
     "{b:I'll} carry those books for you.\nЯ донесу тебе эти книги."
    ],
    [
     "Комментарий",
     "That{b:'ll} be + оценка\nIt{b:'ll} be + оценка",
     "A school trip? That{b:'ll} be fun!\nЭкскурсия? Будет весело!"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I hope you will enjoys it.",
    "good": "I hope you will enjoy it.",
    "why": "После will — без *-s*."
   },
   {
    "bad": "I'm afraid I fail the test.",
    "good": "I'm afraid I'll fail the test.",
    "why": "Боишься того, что будет, — *will*."
   },
   {
    "bad": "Wait! I carry it for you.",
    "good": "Wait! I'll carry it for you.",
    "why": "Предлагаешь помощь — *I'll* + V."
   }
  ],
  "remember": "После {p:I hope}, {p:I'm afraid}, {p:I'm worried} о будущем — {b:will} + V: I hope you{b:'ll} win. I'm afraid we{b:'ll} be late.",
  "note": "That'll = That will, It'll = It will. После I hope можно сказать и без will (I hope you win), но в этом уроке тренируем will.",
  "examples": [
   {
    "en": "I hope you'll get the summer job.",
    "ru": "Надеюсь, ты получишь эту летнюю работу."
   },
   {
    "en": "I'm worried the interview will be difficult.",
    "ru": "Я боюсь, что собеседование будет трудным."
   },
   {
    "en": "Your hands are full. I'll open the door for you.",
    "ru": "У тебя руки заняты. Я открою тебе дверь."
   },
   {
    "en": "A party at the end of term? That'll be great!",
    "ru": "Вечеринка в конце четверти? Будет здорово!"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Надежда, страх или помощь?",
   "say": "Разложи фразы по столбикам.",
   "hint": "*I hope… will* — надежда. *I'm afraid / I'm worried… will* — страх. *I'll + V (for you)* — предлагаешь помощь.",
   "items": [
    {
     "cols": [
      "Надежда",
      "Страх",
      "Предлагаю помощь"
     ],
     "why": "I hope + will — надежда; I'm afraid / I'm worried + will — страх; I'll + V — предложение помощи.",
     "cards": [
      {
       "t": "I hope the teacher will like my project.",
       "c": 0,
       "why": "*I hope… will like* — надежда."
      },
      {
       "t": "I'm afraid I'll forget my lines in the play.",
       "c": 1,
       "why": "*I'm afraid I'll forget* — страх."
      },
      {
       "t": "Your bag looks heavy. I'll carry it for you.",
       "c": 2,
       "why": "*I'll carry it for you* — предложение помощи."
      },
      {
       "t": "I hope we'll be in the same class next year.",
       "c": 0,
       "why": "*I hope we'll be* — надежда."
      },
      {
       "t": "I'm worried the interview will be too difficult.",
       "c": 1,
       "why": "*I'm worried… will be* — страх."
      },
      {
       "t": "You don't understand the task? I'll explain it.",
       "c": 2,
       "why": "*I'll explain it* — предложение помощи."
      }
     ],
     "retry": {
      "cols": [
       "Надежда",
       "Страх",
       "Предлагаю помощь"
      ],
      "why": "I hope + will — надежда; I'm afraid / I'm worried + will — страх; I'll + V — предложение помощи.",
      "cards": [
       {
        "t": "I hope you'll get the summer job.",
        "c": 0,
        "why": "*I hope you'll get* — надежда."
       },
       {
        "t": "I'm afraid we'll miss the school bus.",
        "c": 1,
        "why": "*I'm afraid we'll miss* — страх."
       },
       {
        "t": "I'll print your essay for you.",
        "c": 2,
        "why": "*I'll print… for you* — предложение помощи."
       },
       {
        "t": "I hope my exam results will be good.",
        "c": 0,
        "why": "*I hope… will be* — надежда."
       },
       {
        "t": "I'm worried I'll be nervous at the interview.",
        "c": 1,
        "why": "*I'm worried I'll be* — страх."
       },
       {
        "t": "Is that box too heavy? I'll help you with it.",
        "c": 2,
        "why": "*I'll help you* — предложение помощи."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши will + глагол из скобок. Короткую форму 'll тоже засчитаем.",
   "hint": "Боишься или надеешься, предлагаешь помощь — *will* ('ll) + глагол без to и без -s.",
   "items": [
    {
     "q": "I'm afraid it ___ (rain) on sports day.",
     "answers": [
      "will rain",
      "'ll rain"
     ],
     "why": "Страх о будущем: *I'm afraid it will rain*.",
     "wrong": [
      {
       "a": [
        "rains"
       ],
       "why": "*rains* — о том, что бывает обычно. Боишься того, что будет: *will rain*."
      },
      {
       "a": [
        "will rains",
        "'ll rains",
        "will to rain"
       ],
       "why": "После will — глагол без -s и без to: *will rain*."
      },
      {
       "a": [
        "is raining"
       ],
       "why": "*is raining* — дождь идёт сейчас. А спортивный праздник впереди: *will rain*."
      }
     ],
     "other": "Нужно will + rain.",
     "retry": {
      "q": "I'm worried my parents ___ (be) angry about my mark.",
      "answers": [
       "will be"
      ],
      "why": "Страх о будущем: *I'm worried… will be*.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "*are* — о настоящем. А боишься того, что будет, когда родители узнают: *will be*."
       },
       {
        "a": [
         "will are",
         "will is",
         "will to be"
        ],
        "why": "После will — начальная форма *be*."
       }
      ],
      "other": "Нужно will + be."
     }
    },
    {
     "q": "You look cold. I ___ (lend) you my jacket.",
     "answers": [
      "'ll lend",
      "will lend"
     ],
     "why": "Предлагаешь помощь: *I'll lend*.",
     "wrong": [
      {
       "a": [
        "lend"
       ],
       "why": "*I lend* — о том, что бывает обычно. Предлагаешь помощь — *I'll lend*."
      },
      {
       "a": [
        "am lending",
        "'m lending"
       ],
       "why": "*I'm lending* — так не предлагают помощь. Нужно *I'll lend*."
      },
      {
       "a": [
        "'ll lends",
        "will lends",
        "'ll to lend",
        "will to lend"
       ],
       "why": "После will — глагол без -s и без to: *'ll lend*."
      }
     ],
     "other": "Нужно 'll (will) + lend.",
     "retry": {
      "q": "You've got so many bags! I ___ (help) you carry them.",
      "answers": [
       "'ll help",
       "will help"
      ],
      "why": "Предлагаешь помощь: *I'll help*.",
      "wrong": [
       {
        "a": [
         "help"
        ],
        "why": "*I help* — о том, что бывает обычно. Предлагаешь помощь — *I'll help*."
       },
       {
        "a": [
         "am helping",
         "'m helping"
        ],
        "why": "*I'm helping* — так не предлагают помощь. Нужно *I'll help*."
       },
       {
        "a": [
         "'ll helps",
         "will helps",
         "'ll to help",
         "will to help"
        ],
        "why": "После will — глагол без -s и без to: *'ll help*."
       }
      ],
      "other": "Нужно 'll (will) + help."
     }
    },
    {
     "q": "I hope you ___ (enjoy) your new job.",
     "answers": [
      "will enjoy",
      "'ll enjoy",
      "enjoy"
     ],
     "why": "Надежда: *I hope you will enjoy*. После I hope можно и без will.",
     "wrong": [
      {
       "a": [
        "will enjoys",
        "'ll enjoys",
        "will to enjoy"
       ],
       "why": "После will — глагол без -s и без to: *will enjoy*."
      },
      {
       "a": [
        "enjoys"
       ],
       "why": "С you окончание -s не ставят. Нужно *will enjoy*."
      }
     ],
     "other": "Нужно will + enjoy.",
     "retry": {
      "q": "I hope the weather ___ (be) nice for the school trip.",
      "answers": [
       "will be",
       "is"
      ],
      "why": "Надежда: *I hope the weather will be nice*. После I hope можно и без will.",
      "wrong": [
       {
        "a": [
         "will is",
         "will to be"
        ],
        "why": "После will — начальная форма *be*."
       },
       {
        "a": [
         "be"
        ],
        "why": "Без will нужен глагол is. Лучше всего: *will be*."
       }
      ],
      "other": "Нужно will + be."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Первое собеседование",
   "hint": "Страх и надежда — *I'm afraid / I hope + will*. Предлагаешь помощь — *I'll + V*. Оцениваешь будущее — *That'll be…*",
   "items": [
    {
     "names": [
      "Olivia",
      "Mum"
     ],
     "scene": "Завтра у Оливии собеседование на летнюю работу в книжном магазине.",
     "lines": [
      {
       "who": 0,
       "t": "Mum, I'm so nervous about tomorrow. I'm afraid ___ something silly.",
       "opts": [
        {
         "t": "I'll say",
         "ok": true,
         "why": "Страх о будущем: *I'm afraid I'll say…*"
        },
        {
         "t": "I say",
         "why": "*I say* — о том, что бывает обычно. Боишься того, что будет: *I'll say*."
        },
        {
         "t": "I'll saying",
         "why": "После 'll -ing не ставят: *I'll say*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Don't worry. I hope ___ them how much you love books.",
       "opts": [
        {
         "t": "you'll tell",
         "ok": true,
         "why": "Надежда: *I hope you'll tell them…*"
        },
        {
         "t": "you'll tells",
         "why": "После 'll -s не ставят: *you'll tell*."
        },
        {
         "t": "you telling",
         "why": "Так не говорят. Нужно *you'll tell*."
        }
       ]
      },
      {
       "who": 0,
       "t": "But my white shirt is dirty!"
      },
      {
       "who": 1,
       "t": "Give it to me. ___ it for you tonight.",
       "opts": [
        {
         "t": "I'll wash",
         "ok": true,
         "why": "Мама предлагает помощь: *I'll wash it for you*."
        },
        {
         "t": "I wash",
         "why": "*I wash* — о том, что бывает обычно. Предложение помощи — *I'll wash*."
        },
        {
         "t": "I washed",
         "why": "*I washed* — о прошлом. Мама предлагает сделать это вечером: *I'll wash*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Thanks, Mum! And if they give me the job, I'll buy you a present."
      },
      {
       "who": 1,
       "t": "Oh, ___ lovely!",
       "opts": [
        {
         "t": "that'll be",
         "ok": true,
         "why": "Комментарий о будущем: *That'll be lovely!* — «Будет чудесно!»"
        },
        {
         "t": "that be",
         "why": "Так не говорят: нужно *that'll be* (that will be)."
        },
        {
         "t": "that'll is",
         "why": "После 'll — начальная форма *be*: that'll be."
        }
       ]
      }
     ],
     "why": "I'm afraid I'll… — страх; I hope you'll… — надежда; I'll wash it — помощь; That'll be lovely! — комментарий.",
     "retry": {
      "names": [
       "Dan",
       "Grandpa"
      ],
      "scene": "Дэн рассказывает дедушке о школьной поездке во Францию.",
      "lines": [
       {
        "who": 0,
        "t": "Grandpa, our class is going to France next month!"
       },
       {
        "who": 1,
        "t": "France? ___ fantastic!",
        "opts": [
         {
          "t": "That'll be",
          "ok": true,
          "why": "Комментарий о будущем: *That'll be fantastic!*"
         },
         {
          "t": "That be",
          "why": "Так не говорят: нужно *That'll be* (That will be)."
         },
         {
          "t": "That'll is",
          "why": "После 'll — начальная форма *be*: That'll be."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, but my French is terrible. I'm worried ___ lost.",
        "opts": [
         {
          "t": "I'll get",
          "ok": true,
          "why": "Страх о будущем: *I'm worried I'll get lost*."
         },
         {
          "t": "I get",
          "why": "*I get* — о том, что бывает обычно. Боишься того, что будет: *I'll get*."
         },
         {
          "t": "I'll getting",
          "why": "После 'll -ing не ставят: *I'll get*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Don't worry. ___ you some useful French phrases.",
        "opts": [
         {
          "t": "I'll teach",
          "ok": true,
          "why": "Дедушка предлагает помощь: *I'll teach you…*"
         },
         {
          "t": "I teach",
          "why": "*I teach* — о том, что бывает обычно. Предложение помощи — *I'll teach*."
         },
         {
          "t": "I'll teaches",
          "why": "После 'll -s не ставят: *I'll teach*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Thanks! I hope ___ the Eiffel Tower.",
        "opts": [
         {
          "t": "we'll visit",
          "ok": true,
          "why": "Надежда: *I hope we'll visit…*"
         },
         {
          "t": "we'll visits",
          "why": "После 'll -s не ставят: *we'll visit*."
         },
         {
          "t": "we visiting",
          "why": "Так не говорят. Нужно *we'll visit*."
         }
        ]
       }
      ],
      "why": "That'll be fantastic! — комментарий; I'm worried I'll… — страх; I'll teach — помощь; I hope we'll… — надежда."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужный вариант",
   "hint": "Боишься — *I'm afraid*. Надеешься — *I hope*. Оцениваешь будущее — *That'll be…* После will — глагол без -s.",
   "items": [
    {
     "q": "The bus hasn't come yet. ___ we'll be late for the exam.",
     "opts": [
      {
       "t": "I'm afraid",
       "ok": true,
       "why": "Опоздать на экзамен страшно: *I'm afraid we'll be late*."
      },
      {
       "t": "I hope",
       "why": "*I hope* — «надеюсь». Никто не надеется опоздать на экзамен. Это страх: *I'm afraid*."
      },
      {
       "t": "I'm hope",
       "why": "С hope am не ставят: I hope. А по смыслу здесь страх: *I'm afraid*."
      }
     ],
     "retry": {
      "q": "The test is tomorrow and I haven't revised. ___ I'll get a bad mark.",
      "opts": [
       {
        "t": "I'm afraid",
        "ok": true,
        "why": "Плохая оценка — это страх: *I'm afraid I'll get…*"
       },
       {
        "t": "I hope",
        "why": "*I hope* — «надеюсь». Никто не надеется на плохую оценку. Это страх: *I'm afraid*."
       },
       {
        "t": "I'm hope",
        "why": "С hope am не ставят: I hope. А по смыслу здесь страх: *I'm afraid*."
       }
      ]
     }
    },
    {
     "q": "Good luck at the competition! I hope ___.",
     "opts": [
      {
       "t": "you'll win",
       "ok": true,
       "why": "Надежда: *I hope you'll win*."
      },
      {
       "t": "you'll wins",
       "why": "После 'll -s не ставят: *you'll win*."
      },
      {
       "t": "you winning",
       "why": "Так не говорят. Нужно *you'll win*."
      }
     ],
     "retry": {
      "q": "Have a great time at camp! I hope ___ lots of new friends.",
      "opts": [
       {
        "t": "you'll make",
        "ok": true,
        "why": "Надежда: *I hope you'll make…*"
       },
       {
        "t": "you'll makes",
        "why": "После 'll -s не ставят: *you'll make*."
       },
       {
        "t": "you making",
        "why": "Так не говорят. Нужно *you'll make*."
       }
      ]
     }
    },
    {
     "q": "We're having a party at the end of the school year. — Really? ___ great!",
     "opts": [
      {
       "t": "That'll be",
       "ok": true,
       "why": "Комментарий о будущем: *That'll be great!*"
      },
      {
       "t": "That be",
       "why": "Так не говорят: нужно *That'll be* (That will be)."
      },
      {
       "t": "That'll being",
       "why": "После 'll -ing не ставят: *That'll be*."
      }
     ],
     "retry": {
      "q": "Next week our class is visiting a chocolate factory! — Wow, ___ amazing!",
      "opts": [
       {
        "t": "that'll be",
        "ok": true,
        "why": "Комментарий о будущем: *that'll be amazing!*"
       },
       {
        "t": "that be",
        "why": "Так не говорят: нужно *that'll be* (that will be)."
       },
       {
        "t": "that'll is",
        "why": "После 'll — начальная форма *be*: that'll be."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что ответишь?",
   "say": "Подбери к каждой фразе подходящий ответ.",
   "hint": "Другу предстоит что-то важное — *I hope you'll…* Нужна помощь — *I'll…* Хорошая новость — *That'll be…* Что-то пугает — *I'm afraid we'll…*",
   "items": [
    {
     "pairs": [
      {
       "l": "I've got a piano exam tomorrow.",
       "r": "Good luck! I hope you'll pass.",
       "why": "Желаешь удачи — надежда: *I hope you'll pass*."
      },
      {
       "l": "I can't open this window.",
       "r": "I'll do it for you.",
       "why": "Предлагаешь помощь: *I'll do it for you*."
      },
      {
       "l": "We're going to the seaside on Saturday!",
       "r": "That'll be lovely!",
       "why": "Комментарий о будущем: *That'll be lovely!*"
      },
      {
       "l": "Look at those dark clouds! And we haven't got an umbrella.",
       "r": "Oh no, I'm afraid we'll get wet.",
       "why": "Страх: *I'm afraid we'll get wet*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I'm starting my new job on Monday.",
        "r": "Good luck! I hope you'll enjoy your first day.",
        "why": "Желаешь удачи на новой работе — надежда: *I hope you'll enjoy your first day*."
       },
       {
        "l": "My printer is broken, and I need my essay today.",
        "r": "I'll print it for you.",
        "why": "Предлагаешь помощь: *I'll print it for you*."
       },
       {
        "l": "Our class is going to the theatre next week.",
        "r": "That'll be fun!",
        "why": "Комментарий о будущем: *That'll be fun!*"
       },
       {
        "l": "The bridge is closed, and the exam starts at nine.",
        "r": "I'm afraid we'll be late.",
        "why": "Страх: *I'm afraid we'll be late*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Надежда или страх?",
   "hint": "Ищи слова *hope, afraid, worried*. Само will отмечать не нужно.",
   "items": [
    {
     "task": "Нажми на слова, которые показывают надежду или страх.",
     "text": "Zoe: My first day at the new school is tomorrow. I hope the teachers will be nice. But I'm afraid I'll get lost. I'm worried nobody will talk to me.",
     "ok": [
      11,
      19,
      24
     ],
     "notes": {
      "14": "will — сама форма будущего. Отметить нужно слово надежды или страха.",
      "20": "I'll — сама форма будущего.",
      "26": "will — сама форма будущего.",
      "18": "I'm — часть фразы I'm afraid; отметить нужно afraid.",
      "23": "I'm — часть фразы I'm worried; отметить нужно worried.",
      "11": "hope — «надеюсь»: надежда.",
      "19": "afraid — «боюсь»: страх.",
      "24": "worried — «беспокоюсь, боюсь»: страх."
     },
     "why": "*hope* — надежда; *afraid, worried* — страх. После них о будущем — will.",
     "retry": {
      "task": "Нажми на слова, которые показывают надежду или страх.",
      "text": "Max: The school concert is on Friday. I hope my parents will come. I'm afraid I'll forget the words of the song. I'm worried the audience will laugh.",
      "ok": [
       8,
       14,
       23
      ],
      "notes": {
       "11": "will — сама форма будущего. Отметить нужно слово надежды или страха.",
       "15": "I'll — сама форма будущего.",
       "26": "will — сама форма будущего.",
       "13": "I'm — часть фразы I'm afraid; отметить нужно afraid.",
       "22": "I'm — часть фразы I'm worried; отметить нужно worried.",
       "8": "hope — «надеюсь»: надежда.",
       "14": "afraid — «боюсь»: страх.",
       "23": "worried — «беспокоюсь, боюсь»: страх."
      },
      "why": "*hope* — надежда; *afraid, worried* — страх. После них о будущем — will."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Сделай так, как сказано в задании.",
   "hint": "Предлагаешь помощь — *I'll* + V. Боишься — *I'm afraid* + кто + *will* + V.",
   "items": [
    {
     "src": "Your friend's phone is dead. (lend you mine)",
     "task": "Предложи помощь, начни с *I'll…*",
     "answers": [
      "I'll lend you mine.",
      "I will lend you mine.",
      "I'll lend you my phone.",
      "I will lend you my phone."
     ],
     "why": "Предложение помощи: *I'll* + глагол — I'll lend you mine.",
     "wrong": [
      {
       "a": [
        "I lend you mine.",
        "I lend you my phone."
       ],
       "why": "*I lend* — о том, что бывает обычно. Предлагаешь помощь — *I'll lend*."
      },
      {
       "a": [
        "I'll to lend you mine.",
        "I'll lends you mine.",
        "I'll to lend you my phone."
       ],
       "why": "После 'll — глагол без to и без -s: *I'll lend*."
      }
     ],
     "other": "Схема: I'll lend you mine.",
     "retry": {
      "src": "Your friend can't find the classroom. (show you the way)",
      "task": "Предложи помощь, начни с *I'll…*",
      "answers": [
       "I'll show you the way.",
       "I will show you the way."
      ],
      "why": "Предложение помощи: *I'll* + глагол — I'll show you the way.",
      "wrong": [
       {
        "a": [
         "I show you the way."
        ],
        "why": "*I show* — о том, что бывает обычно. Предлагаешь помощь — *I'll show*."
       },
       {
        "a": [
         "I'll to show you the way.",
         "I'll shows you the way."
        ],
        "why": "После 'll — глагол без to и без -s: *I'll show*."
       }
      ],
      "other": "Схема: I'll show you the way."
     }
    },
    {
     "src": "I'll fail the maths test.",
     "task": "Скажи, что ты этого боишься: начни с *I'm afraid…*",
     "answers": [
      "I'm afraid I'll fail the maths test.",
      "I'm afraid I will fail the maths test.",
      "I'm afraid that I'll fail the maths test.",
      "I'm afraid that I will fail the maths test.",
      "I am afraid I'll fail the maths test.",
      "I am afraid I will fail the maths test."
     ],
     "why": "Страх о будущем: *I'm afraid I'll fail…*",
     "wrong": [
      {
       "a": [
        "I'm afraid I fail the maths test.",
        "I am afraid I fail the maths test."
       ],
       "why": "*I fail* — о том, что бывает обычно. Боишься того, что будет: *I'll fail*."
      },
      {
       "a": [
        "I afraid I'll fail the maths test.",
        "I afraid I will fail the maths test."
       ],
       "why": "Без am нельзя: *I'm afraid*."
      }
     ],
     "other": "Схема: I'm afraid I'll fail the maths test.",
     "retry": {
      "src": "We'll miss the train.",
      "task": "Скажи, что ты этого боишься: начни с *I'm afraid…*",
      "answers": [
       "I'm afraid we'll miss the train.",
       "I'm afraid we will miss the train.",
       "I'm afraid that we'll miss the train.",
       "I'm afraid that we will miss the train.",
       "I am afraid we'll miss the train.",
       "I am afraid we will miss the train."
      ],
      "why": "Страх о будущем: *I'm afraid we'll miss…*",
      "wrong": [
       {
        "a": [
         "I'm afraid we miss the train.",
         "I am afraid we miss the train."
        ],
        "why": "*we miss* — о том, что бывает обычно. Боишься того, что будет: *we'll miss*."
       },
       {
        "a": [
         "I afraid we'll miss the train.",
         "I afraid we will miss the train."
        ],
        "why": "Без am нельзя: *I'm afraid*."
       }
      ],
      "other": "Схема: I'm afraid we'll miss the train."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "После I hope / I'm afraid о будущем — will + V. Предлагаешь помощь — I'll + V. После will — без -s, без to.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I hope you'll enjoy the concert.",
       "ok": true,
       "why": "Всё верно: надежда — *I hope you'll enjoy*.",
       "brief": "I hope + will."
      },
      {
       "s": "I'm afraid I'll be late for the lesson.",
       "ok": true,
       "why": "Всё верно: страх — *I'm afraid I'll be late*.",
       "brief": "I'm afraid + will."
      },
      {
       "s": "I hope she will passes her exam.",
       "ok": false,
       "why": "После will -s не ставят: she will *pass*.",
       "brief": "will pass."
      },
      {
       "s": "Wait! I carry those boxes for you.",
       "ok": false,
       "why": "Предлагаешь помощь — *I'll carry*.",
       "brief": "I'll carry."
      },
      {
       "s": "A holiday by the sea? That'll be great!",
       "ok": true,
       "why": "Всё верно: комментарий — *That'll be great!*",
       "brief": "That'll be…"
      }
     ],
     "why": "I hope / I'm afraid + will; I'll + V — помощь; That'll be… — комментарий.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "I'm worried the test will be too long.",
        "ok": true,
        "why": "Всё верно: страх — *I'm worried… will be*.",
        "brief": "I'm worried + will."
       },
       {
        "s": "I'll make you a sandwich, if you like.",
        "ok": true,
        "why": "Всё верно: предложение помощи — *I'll make*.",
        "brief": "I'll + V — помощь."
       },
       {
        "s": "I'm afraid we miss the bus tomorrow.",
        "ok": false,
        "why": "Боишься того, что будет, — *we'll miss*.",
        "brief": "we'll miss."
       },
       {
        "s": "I hope it'll be sunny on Saturday.",
        "ok": true,
        "why": "Всё верно: надежда — *I hope it'll be*.",
        "brief": "I hope + will."
       },
       {
        "s": "That'll is a fantastic trip!",
        "ok": false,
        "why": "После 'll — начальная форма *be*: That'll *be* a fantastic trip!",
        "brief": "That'll be."
       }
      ],
      "why": "I hope / I'm afraid / I'm worried + will; I'll + V — помощь; That'll be… — комментарий."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "После will — начальная форма глагола. Предлагаешь помощь — *I'll*, а не просто I.",
   "items": [
    {
     "s": "I hope you will gets a place at the university.",
     "bad": 4,
     "fix": [
      "get"
     ],
     "why": "После will -s не ставят: will *get*.",
     "wrong": [
      {
       "a": [
        "getting",
        "got"
       ],
       "why": "После will — начальная форма: *get*."
      }
     ],
     "pick": {
      "1": "*hope* на месте: это надежда.",
      "3": "*will* на месте — ошибка в глаголе после него."
     },
     "retry": {
      "s": "I'm afraid the exam will being very hard.",
      "bad": 5,
      "fix": [
       "be"
      ],
      "why": "После will — начальная форма: will *be*.",
      "wrong": [
       {
        "a": [
         "is",
         "been"
        ],
        "why": "После will — только начальная форма *be*."
       }
      ],
      "pick": {
       "1": "*afraid* на месте: это страх.",
       "4": "*will* на месте — ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "Your hands are full. I open the door for you.",
     "bad": 4,
     "fix": [
      "I'll",
      "I will"
     ],
     "why": "Предлагаешь помощь: *I'll open* the door for you.",
     "wrong": [
      {
       "a": [
        "I'm"
       ],
       "why": "*I'm open* — так не говорят. Предложение помощи — *I'll*."
      }
     ],
     "pick": {
      "5": "*open* на месте — не хватает will перед ним: I'll open.",
      "2": "*are* на месте: руки заняты сейчас."
     },
     "retry": {
      "s": "You look tired. I make you some tea.",
      "bad": 3,
      "fix": [
       "I'll",
       "I will"
      ],
      "why": "Предлагаешь помощь: *I'll make* you some tea.",
      "wrong": [
       {
        "a": [
         "I'm"
        ],
        "why": "*I'm make* — так не говорят. Предложение помощи — *I'll*."
       }
      ],
      "pick": {
       "4": "*make* на месте — не хватает will перед ним: I'll make.",
       "1": "*look* на месте: ты выглядишь усталым сейчас."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "I hope / I'm afraid + кто + 'll + глагол без -s.",
   "items": [
    {
     "ru": "Надеюсь, тебе понравится новая работа.",
     "words": [
      "I",
      "hope",
      "you'll",
      "like",
      "your",
      "new",
      "job"
     ],
     "extra": [
      "likes"
     ],
     "answer": "I hope you'll like your new job.",
     "why": "Надежда: *I hope you'll like…*",
     "extraWhy": {
      "likes": "После 'll -s не ставят: you'll *like*."
     },
     "wrong": [
      {
       "a": "You'll like I hope your new job.",
       "why": "Начни с надежды: *I hope you'll like…*"
      }
     ],
     "other": "Начни с I hope you'll…",
     "retry": {
      "ru": "Надеюсь, мы будем в одном классе.",
      "words": [
       "I",
       "hope",
       "we'll",
       "be",
       "in",
       "the",
       "same",
       "class"
      ],
      "extra": [
       "are"
      ],
      "answer": "I hope we'll be in the same class.",
      "why": "Надежда: *I hope we'll be…*",
      "extraWhy": {
       "are": "После 'll — начальная форма *be*, are не нужен."
      },
      "wrong": [
       {
        "a": "We'll be I hope in the same class.",
        "why": "Начни с надежды: *I hope we'll be…*"
       }
      ],
      "other": "Начни с I hope we'll…"
     }
    },
    {
     "ru": "Боюсь, я забуду свою речь.",
     "words": [
      "I'm",
      "afraid",
      "I'll",
      "forget",
      "my",
      "speech"
     ],
     "extra": [
      "forgets"
     ],
     "answer": "I'm afraid I'll forget my speech.",
     "why": "Страх: *I'm afraid I'll forget…*",
     "extraWhy": {
      "forgets": "После 'll -s не ставят: I'll *forget*."
     },
     "wrong": [
      {
       "a": "I'll forget I'm afraid my speech.",
       "why": "Начни со страха: *I'm afraid I'll forget…*"
      }
     ],
     "other": "Начни с I'm afraid I'll…",
     "retry": {
      "ru": "Боюсь, мы опоздаем на экзамен.",
      "words": [
       "I'm",
       "afraid",
       "we'll",
       "be",
       "late",
       "for",
       "the",
       "exam"
      ],
      "extra": [
       "are"
      ],
      "answer": "I'm afraid we'll be late for the exam.",
      "why": "Страх: *I'm afraid we'll be late…*",
      "extraWhy": {
       "are": "После 'll — начальная форма *be*, are не нужен."
      },
      "wrong": [
       {
        "a": "We'll be late I'm afraid for the exam.",
        "why": "Начни со страха: *I'm afraid we'll be late…*"
       }
      ],
      "other": "Начни с I'm afraid we'll…"
     }
    }
   ]
  }
 ]
};
