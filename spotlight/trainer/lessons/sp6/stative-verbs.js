/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-stative-verbs",
 "grade": 6,
 "group": "10+",
 "module": "Module 6 · Leisure activities",
 "topic": "Stative verbs",
 "title": "Глаголы состояния: I like, а не I'm liking",
 "video": "10+/Stative verbs+perception and feelings 2.mp4",
 "memo": {
  "rule": "Есть глаголы, которые говорят не о *действии*, а о *состоянии*: что я люблю, хочу, знаю. С ними -ing не ставим — даже когда речь о «сейчас». Говорим в *Present Simple*.",
  "table": {
   "head": [
    "Глагол",
    "*Так говорим*",
    "*Не говорим*"
   ],
   "rows": [
    [
     "{p:like}\nнравиться",
     "I {g:like} this game.\nМне нравится эта игра.",
     "{r:I'm liking}"
    ],
    [
     "{p:love}\nлюбить",
     "She {g:loves} her puppy.\nОна любит своего щенка.",
     "{r:She's loving}"
    ],
    [
     "{p:want}\nхотеть",
     "I {g:want} a new bike.\nЯ хочу новый велосипед.",
     "{r:I'm wanting}"
    ],
    [
     "{p:know}\nзнать",
     "He {g:knows} the answer.\nОн знает ответ.",
     "{r:He's knowing}"
    ]
   ]
  },
  "tables": [
   {
    "title": "Действие или состояние?",
    "head": [
     "",
     "*Пример*"
    ],
    "rows": [
     [
      "Действие → можно -ing",
      "Look! Tom{b:'s} play{o:ing} chess {p:now}.\nСмотри! Том сейчас играет в шахматы."
     ],
     [
      "Состояние → без -ing",
      "He {g:likes} chess very much.\nЕму очень нравятся шахматы."
     ],
     [
      "{r:Нет} и {p:вопрос}",
      "I {r:don't} know. {p:Do} you want some tea?\nЯ не знаю. Хочешь чаю?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I'm wanting an ice cream now.",
    "good": "I want an ice cream now.",
    "why": "*want* — состояние: даже со словом now без -ing."
   },
   {
    "bad": "Are you knowing his name?",
    "good": "Do you know his name?",
    "why": "Вопрос — как в Present Simple: *Do you know…?*"
   },
   {
    "bad": "My sister is loving horses.",
    "good": "My sister loves horses.",
    "why": "*love* — без -ing; she → *loves*."
   }
  ],
  "remember": "*like, love, want, know* — без -ing! Даже со словами now, at the moment: I *want* it now.",
  "note": "Отрицание и вопрос — как в Present Simple: I don't know. Does she like it?",
  "examples": [
   {
    "en": "I want a new board game for my birthday.",
    "ru": "Я хочу новую настольную игру на день рождения."
   },
   {
    "en": "Look! Mia is painting. She loves art.",
    "ru": "Смотри! Мия рисует. Она любит рисование."
   },
   {
    "en": "Do you know the rules of this game?",
    "ru": "Ты знаешь правила этой игры?"
   },
   {
    "en": "My brother doesn't like camping.",
    "ru": "Мой брат не любит ходить в походы."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Можно ли с -ing?",
   "say": "Какие глаголы бывают с -ing (am / is / are + -ing), а какие — никогда?",
   "hint": "Действие можно увидеть: играет, рисует, плавает — с -ing можно. Состояние — нравится, хочу, знаю, люблю — без -ing.",
   "items": [
    {
     "cols": [
      "Можно с -ing",
      "Нельзя с -ing"
     ],
     "why": "like, want, know, love — состояния, без -ing. play, paint, swim — действия, с -ing можно.",
     "cards": [
      {
       "t": "play",
       "c": 0,
       "why": "*play* — действие: He's playing chess."
      },
      {
       "t": "like",
       "c": 1,
       "why": "*like* — состояние (нравится): I like it, а не I'm liking."
      },
      {
       "t": "paint",
       "c": 0,
       "why": "*paint* — действие: She's painting a picture."
      },
      {
       "t": "know",
       "c": 1,
       "why": "*know* — состояние (знать): I know, а не I'm knowing."
      },
      {
       "t": "swim",
       "c": 0,
       "why": "*swim* — действие: They're swimming."
      },
      {
       "t": "want",
       "c": 1,
       "why": "*want* — состояние (хотеть): I want, а не I'm wanting."
      }
     ],
     "retry": {
      "cols": [
       "Можно с -ing",
       "Нельзя с -ing"
      ],
      "why": "love, want, know — состояния, без -ing. cook, dance, write — действия, с -ing можно.",
      "cards": [
       {
        "t": "love",
        "c": 1,
        "why": "*love* — состояние (любить): I love it, а не I'm loving."
       },
       {
        "t": "cook",
        "c": 0,
        "why": "*cook* — действие: Dad is cooking."
       },
       {
        "t": "know",
        "c": 1,
        "why": "*know* — состояние (знать): she knows, а не she's knowing."
       },
       {
        "t": "dance",
        "c": 0,
        "why": "*dance* — действие: We're dancing."
       },
       {
        "t": "want",
        "c": 1,
        "why": "*want* — состояние (хотеть): they want, а не they're wanting."
       },
       {
        "t": "write",
        "c": 0,
        "why": "*write* — действие: I'm writing a letter."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "like, love, want, know — без -ing, даже если речь о «сейчас». С he / she — окончание -s.",
   "items": [
    {
     "q": "I ___ this new board game! Can we play it again?",
     "opts": [
      {
       "t": "love",
       "why": "*love* — состояние, без -ing: I *love* this game.",
       "ok": true
      },
      {
       "t": "am loving",
       "why": "*love* не ставят с -ing: I *love* this game."
      },
      {
       "t": "loving",
       "why": "*love* — без -ing, и нужно I *love*."
      }
     ],
     "retry": {
      "q": "We ___ this song! Please play it again.",
      "opts": [
       {
        "t": "like",
        "why": "*like* — состояние, без -ing: we *like*.",
        "ok": true
       },
       {
        "t": "are liking",
        "why": "*like* не ставят с -ing: we *like*."
       },
       {
        "t": "liking",
        "why": "*like* — без -ing: we *like*."
       }
      ]
     }
    },
    {
     "q": "Look at Ben! He ___ a cake for the school fair.",
     "opts": [
      {
       "t": "is making",
       "why": "*make* — действие, и *Look!* — сейчас → *is making*.",
       "ok": true
      },
      {
       "t": "makes",
       "why": "*Look!* — это происходит сейчас, а make — действие → *is making*."
      },
      {
       "t": "make",
       "why": "He — он, и это сейчас → *is making*."
      }
     ],
     "retry": {
      "q": "Listen! My sister ___ the piano in her room.",
      "opts": [
       {
        "t": "is playing",
        "why": "*play* — действие, и *Listen!* — сейчас → *is playing*.",
        "ok": true
       },
       {
        "t": "plays",
        "why": "*Listen!* — это слышно сейчас, а play — действие → *is playing*."
       },
       {
        "t": "play",
        "why": "My sister — она, и это сейчас → *is playing*."
       }
      ]
     }
    },
    {
     "q": "Max ___ a puppy. He asks his parents every day!",
     "opts": [
      {
       "t": "wants",
       "why": "*want* — без -ing; Max — он → *wants*.",
       "ok": true
      },
      {
       "t": "is wanting",
       "why": "*want* не ставят с -ing: Max *wants*."
      },
      {
       "t": "want",
       "why": "Max — он → нужно -s: *wants*."
      }
     ],
     "retry": {
      "q": "Ask Kate. She ___ all the rules of chess.",
      "opts": [
       {
        "t": "knows",
        "why": "*know* — без -ing; she → *knows*.",
        "ok": true
       },
       {
        "t": "is knowing",
        "why": "*know* не ставят с -ing: she *knows*."
       },
       {
        "t": "know",
        "why": "She — она → нужно -s: *knows*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди глаголы состояния",
   "hint": "Глаголы состояния из урока: like, love, want, know — в любой форме (likes, wants…).",
   "items": [
    {
     "text": "My friend Ella loves puppets. At the moment she's making a puppet of a dragon. She wants a big one for the school show. I know she can do it!",
     "ok": [
      3,
      16,
      25
     ],
     "notes": {
      "9": "*making* — это действие, его можно с -ing. Не отмечаем.",
      "3": "*loves* — любит: состояние.",
      "16": "*wants* — хочет: состояние.",
      "25": "*know* — знаю: состояние."
     },
     "task": "Нажми на все глаголы *состояния* — те, что никогда не бывают с -ing.",
     "why": "Состояния: loves, wants, know — без -ing. making — действие, поэтому с -ing можно.",
     "retry": {
      "text": "It's Saturday. Dad is cooking pancakes. He knows we love them. My little brother is drawing, but he wants a pancake now!",
      "ok": [
       7,
       9,
       18
      ],
      "notes": {
       "4": "*cooking* — это действие, его можно с -ing. Не отмечаем.",
       "15": "*drawing* — это действие, его можно с -ing. Не отмечаем.",
       "7": "*knows* — знает: состояние.",
       "9": "*love* — любим: состояние.",
       "18": "*wants* — хочет: состояние."
      },
      "task": "Нажми на все глаголы *состояния* — те, что никогда не бывают с -ing.",
      "why": "Состояния: knows, love, wants — без -ing. cooking, drawing — действия, поэтому с -ing можно."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол в скобках в нужную форму. Осторожно: не каждый глагол можно с -ing!",
   "hint": "Действие сейчас — am / is / are + -ing. like, love, want, know — без -ing, с he / she + -s.",
   "items": [
    {
     "q": "I'm hungry. I ___ (want) a sandwich now.",
     "answers": [
      "want"
     ],
     "why": "*want* — состояние: даже со словом now → I *want*.",
     "wrong": [
      {
       "a": [
        "am wanting",
        "'m wanting"
       ],
       "why": "*want* не ставят с -ing: I *want*."
      },
      {
       "a": [
        "wants"
       ],
       "why": "С I -s не нужно: I *want*."
      }
     ],
     "other": "want — без -ing.",
     "retry": {
      "q": "Do you need help? — No, thanks. I ___ (know) the way.",
      "answers": [
       "know"
      ],
      "why": "*know* — состояние: I *know*.",
      "wrong": [
       {
        "a": [
         "am knowing",
         "'m knowing"
        ],
        "why": "*know* не ставят с -ing: I *know*."
       },
       {
        "a": [
         "knows"
        ],
        "why": "С I -s не нужно: I *know*."
       }
      ],
      "other": "know — без -ing."
     }
    },
    {
     "q": "Shh! Grandpa ___ (sleep) on the sofa.",
     "answers": [
      "is sleeping",
      "'s sleeping"
     ],
     "why": "*sleep* — действие, и *Shh!* — сейчас → *is sleeping*.",
     "wrong": [
      {
       "a": [
        "sleeps"
       ],
       "why": "*Shh!* — сейчас, а sleep — обычное действие → *is sleeping*."
      },
      {
       "a": [
        "sleeping"
       ],
       "why": "Пропущено *is*: Grandpa *is sleeping*."
      }
     ],
     "other": "Действие сейчас → is + -ing.",
     "retry": {
      "q": "Look! The kids ___ (build) a sandcastle.",
      "answers": [
       "are building",
       "'re building"
      ],
      "why": "*build* — действие, и *Look!* — сейчас → *are building*.",
      "wrong": [
       {
        "a": [
         "build"
        ],
        "why": "*Look!* — сейчас, а build — действие → *are building*."
       },
       {
        "a": [
         "building"
        ],
        "why": "Пропущено *are*: the kids *are building*."
       }
      ],
      "other": "Действие сейчас → are + -ing."
     }
    },
    {
     "q": "My cousin ___ (like) photography. He takes pictures everywhere.",
     "answers": [
      "likes"
     ],
     "why": "*like* — состояние, без -ing; he → *likes*.",
     "wrong": [
      {
       "a": [
        "is liking",
        "'s liking"
       ],
       "why": "*like* не ставят с -ing: my cousin *likes*."
      },
      {
       "a": [
        "like"
       ],
       "why": "My cousin — он → нужно -s: *likes*."
      }
     ],
     "other": "like — без -ing, he + -s.",
     "retry": {
      "q": "Our teacher ___ (love) old films. She watches them every weekend.",
      "answers": [
       "loves"
      ],
      "why": "*love* — состояние, без -ing; she → *loves*.",
      "wrong": [
       {
        "a": [
         "is loving",
         "'s loving"
        ],
        "why": "*love* не ставят с -ing: our teacher *loves*."
       },
       {
        "a": [
         "love"
        ],
        "why": "Our teacher — она → нужно -s: *loves*."
       }
      ],
      "other": "love — без -ing, she + -s."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В магазине игр",
   "hint": "Что делают сейчас — am / is / are + -ing. like, love, want, know — без -ing, вопрос и «нет» — с do / does.",
   "items": [
    {
     "names": [
      "Lucy",
      "Tom"
     ],
     "scene": "Люси и Том выбирают подарок для младшего брата Тома.",
     "lines": [
      {
       "who": 0,
       "t": "What ___ for your brother?",
       "opts": [
        {
         "t": "are you buying",
         "why": "Том выбирает подарок прямо сейчас, buy — действие → *are you buying*.",
         "ok": true
        },
        {
         "t": "do you buy",
         "why": "Речь о том, что Том делает сейчас → *are you buying*."
        },
        {
         "t": "you are buying",
         "why": "В вопросе are стоит перед you: What *are you buying*…?"
        }
       ]
      },
      {
       "who": 1,
       "t": "A board game. He ___ board games.",
       "opts": [
        {
         "t": "loves",
         "why": "*love* — состояние, без -ing; he → *loves*.",
         "ok": true
        },
        {
         "t": "is loving",
         "why": "*love* не ставят с -ing: he *loves*."
        },
        {
         "t": "love",
         "why": "He — он → нужно -s: *loves*."
        }
       ]
      },
      {
       "who": 0,
       "t": "___ he know how to play chess?",
       "opts": [
        {
         "t": "Does",
         "why": "*know* — вопрос как в Present Simple: *Does* he know…?",
         "ok": true
        },
        {
         "t": "Is",
         "why": "*know* не ставят с -ing, поэтому и вопрос не с is: *Does* he know…?"
        },
        {
         "t": "Do",
         "why": "He — он → *Does*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, he ___. But he wants to learn!",
       "opts": [
        {
         "t": "doesn't",
         "why": "Вопрос с Does → краткий ответ *No, he doesn't*.",
         "ok": true
        },
        {
         "t": "isn't",
         "why": "Спрашивали *Does he know?* — отвечаем *No, he doesn't*."
        },
        {
         "t": "don't",
         "why": "He — он → *doesn't*."
        }
       ]
      }
     ],
     "why": "are you buying — действие сейчас; loves, does he know, doesn't — глаголы состояния, без -ing.",
     "retry": {
      "names": [
       "Nick",
       "Sara"
      ],
      "scene": "Ник и Сара в лагере, вечером у костра.",
      "lines": [
       {
        "who": 0,
        "t": "Sara, what ___?",
        "opts": [
         {
          "t": "are you reading",
          "why": "Сара читает прямо сейчас, read — действие → *are you reading*.",
          "ok": true
         },
         {
          "t": "do you read",
          "why": "Речь о том, что Сара делает сейчас → *are you reading*."
         },
         {
          "t": "you are reading",
          "why": "В вопросе are стоит перед you: What *are you reading*?"
         }
        ]
       },
       {
        "who": 1,
        "t": "A book about stars. I ___ astronomy!",
        "opts": [
         {
          "t": "love",
          "why": "*love* — состояние, без -ing: I *love*.",
          "ok": true
         },
         {
          "t": "am loving",
          "why": "*love* не ставят с -ing: I *love*."
         },
         {
          "t": "loves",
          "why": "С I -s не нужно: I *love*."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ you know the name of that bright star?",
        "opts": [
         {
          "t": "Do",
          "why": "*know* — вопрос как в Present Simple: *Do* you know…?",
          "ok": true
         },
         {
          "t": "Are",
          "why": "*know* не ставят с -ing, поэтому и вопрос не с are: *Do* you know…?"
         },
         {
          "t": "Does",
          "why": "С you — *Do*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I ___. It's Sirius. Do you want to look at it?",
        "opts": [
         {
          "t": "do",
          "why": "Вопрос с Do → краткий ответ *Yes, I do*.",
          "ok": true
         },
         {
          "t": "am",
          "why": "Спрашивали *Do you know?* — отвечаем *Yes, I do*."
         },
         {
          "t": "know",
          "why": "Краткий ответ повторяет do: *Yes, I do*."
         }
        ]
       }
      ],
      "why": "are you reading — действие сейчас; love, do you know, I do — глагол состояния, без -ing."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Задай вопрос или скажи «нет»",
   "hint": "С like, love, want, know вопрос и «нет» — как в Present Simple: Do / Does …? don't / doesn't. Никакого is + -ing.",
   "items": [
    {
     "src": "Ann knows the answer.",
     "task": "Задай вопрос: *Does …?*",
     "answers": [
      "Does Ann know the answer?"
     ],
     "why": "*know* — без -ing → *Does* Ann *know*…? (без -s после does).",
     "wrong": [
      {
       "a": [
        "Is Ann knowing the answer?"
       ],
       "why": "*know* не ставят с -ing → Does Ann know…?"
      },
      {
       "a": [
        "Does Ann knows the answer?"
       ],
       "why": "После *does* глагол без -s: Does Ann *know*…?"
      }
     ],
     "other": "Does + Ann + know…?",
     "retry": {
      "src": "Your brother wants a skateboard.",
      "task": "Задай вопрос: *Does …?*",
      "answers": [
       "Does your brother want a skateboard?"
      ],
      "why": "*want* — без -ing → *Does* your brother *want*…?",
      "wrong": [
       {
        "a": [
         "Is your brother wanting a skateboard?"
        ],
        "why": "*want* не ставят с -ing → Does your brother want…?"
       },
       {
        "a": [
         "Does your brother wants a skateboard?"
        ],
        "why": "После *does* глагол без -s: Does your brother *want*…?"
       }
      ],
      "other": "Does + your brother + want…?"
     }
    },
    {
     "src": "I like horror films.",
     "task": "Сделай отрицание: *don't*.",
     "answers": [
      "I don't like horror films.",
      "I do not like horror films."
     ],
     "why": "*like* — без -ing → I *don't like*.",
     "wrong": [
      {
       "a": [
        "I'm not liking horror films.",
        "I am not liking horror films."
       ],
       "why": "*like* не ставят с -ing → I don't like…"
      },
      {
       "a": [
        "I doesn't like horror films."
       ],
       "why": "С I — *don't*."
      }
     ],
     "other": "I + don't + like…",
     "retry": {
      "src": "We know their phone number.",
      "task": "Сделай отрицание: *don't*.",
      "answers": [
       "We don't know their phone number.",
       "We do not know their phone number."
      ],
      "why": "*know* — без -ing → we *don't know*.",
      "wrong": [
       {
        "a": [
         "We aren't knowing their phone number.",
         "We are not knowing their phone number."
        ],
        "why": "*know* не ставят с -ing → we don't know…"
       },
       {
        "a": [
         "We doesn't know their phone number."
        ],
        "why": "С we — *don't*."
       }
      ],
      "other": "We + don't + know…"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Три глагола — состояния, их не ставят с -ing. Один — действие.",
   "items": [
    {
     "q": "Три глагола никогда не бывают с -ing. Какой лишний?",
     "cards": [
      {
       "t": "know",
       "why": "*know* — состояние: I know. Подходит."
      },
      {
       "t": "want",
       "why": "*want* — состояние: I want. Подходит."
      },
      {
       "t": "collect",
       "why": "*collect* — действие: I'm collecting stamps — так можно. Лишнее.",
       "ok": true
      },
      {
       "t": "like",
       "why": "*like* — состояние: I like. Подходит."
      }
     ],
     "why": "collect — действие, с -ing можно; know, want, like — состояния.",
     "retry": {
      "q": "Три глагола никогда не бывают с -ing. Какой лишний?",
      "cards": [
       {
        "t": "love",
        "why": "*love* — состояние: I love. Подходит."
       },
       {
        "t": "climb",
        "why": "*climb* — действие: He's climbing a tree — так можно. Лишнее.",
        "ok": true
       },
       {
        "t": "know",
        "why": "*know* — состояние: I know. Подходит."
       },
       {
        "t": "want",
        "why": "*want* — состояние: I want. Подходит."
       }
      ],
      "why": "climb — действие, с -ing можно; love, know, want — состояния."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Сначала найди глагол. Если это like, love, want или know — -ing быть не должно.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "I'm wanting a new phone.",
       "ok": false,
       "why": "*want* — без -ing: I *want* a new phone.",
       "brief": "нужно I want."
      },
      {
       "s": "Look! Jack is riding his new bike.",
       "ok": true,
       "why": "Всё верно: *ride* — действие, и это сейчас.",
       "brief": "is riding — верно."
      },
      {
       "s": "She knows a lot about dinosaurs.",
       "ok": true,
       "why": "Всё верно: *know* — без -ing, she → knows.",
       "brief": "knows — верно."
      },
      {
       "s": "We are liking our new art teacher.",
       "ok": false,
       "why": "*like* — без -ing: We *like* our new art teacher.",
       "brief": "нужно we like."
      },
      {
       "s": "Are you knowing this game?",
       "ok": false,
       "why": "*know* — без -ing; вопрос с do: *Do you know* this game?",
       "brief": "нужно Do you know."
      },
      {
       "s": "My dad loves fishing.",
       "ok": true,
       "why": "Всё верно: *love* — без -ing, he → loves.",
       "brief": "loves — верно."
      }
     ],
     "why": "like, love, want, know — без -ing; действия сейчас — am / is / are + -ing.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Tom is knowing all the words.",
        "ok": false,
        "why": "*know* — без -ing: Tom *knows* all the words.",
        "brief": "нужно knows."
       },
       {
        "s": "The girls are playing volleyball now.",
        "ok": true,
        "why": "Всё верно: *play* — действие, и это сейчас.",
        "brief": "are playing — верно."
       },
       {
        "s": "I love this film!",
        "ok": true,
        "why": "Всё верно: *love* — без -ing.",
        "brief": "I love — верно."
       },
       {
        "s": "My sister is wanting a kitten.",
        "ok": false,
        "why": "*want* — без -ing: My sister *wants* a kitten.",
        "brief": "нужно wants."
       },
       {
        "s": "Do you like board games?",
        "ok": true,
        "why": "Всё верно: вопрос с like — как в Present Simple.",
        "brief": "Do you like — верно."
       },
       {
        "s": "He's loving his new trainers.",
        "ok": false,
        "why": "*love* — без -ing: He *loves* his new trainers.",
        "brief": "нужно loves."
       }
      ],
      "why": "like, love, want, know — без -ing; действия сейчас — am / is / are + -ing."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Найди глагол состояния (like, love, want, know). Какая форма нужна с he / she?",
   "items": [
    {
     "s": "Look! The baby want his toy.",
     "bad": 3,
     "fix": [
      "wants"
     ],
     "opts": [
      "wants",
      "is wanting",
      "wanting"
     ],
     "why": "*want* — без -ing, даже с Look!; the baby — он → *wants*.",
     "wrong": [
      {
       "a": [
        "is wanting"
       ],
       "why": "*want* не ставят с -ing, даже если речь о «сейчас»: *wants*."
      },
      {
       "a": [
        "wanting"
       ],
       "why": "*want* — без -ing: the baby *wants*."
      }
     ],
     "pick": {
      "0": "*Look!* — на месте. Но want всё равно без -ing."
     },
     "retry": {
      "s": "At the moment Kate know the answer.",
      "bad": 4,
      "fix": [
       "knows"
      ],
      "opts": [
       "knows",
       "is knowing",
       "knowing"
      ],
      "why": "*know* — без -ing, даже с at the moment; Kate — она → *knows*.",
      "wrong": [
       {
        "a": [
         "is knowing"
        ],
        "why": "*know* не ставят с -ing, даже если речь о «сейчас»: *knows*."
       },
       {
        "a": [
         "knowing"
        ],
        "why": "*know* — без -ing: Kate *knows*."
       }
      ],
      "pick": {
       "0": "*At the moment* — на месте. Но know всё равно без -ing."
      }
     }
    },
    {
     "s": "My best friend love horses.",
     "bad": 3,
     "fix": [
      "loves"
     ],
     "opts": [
      "loves",
      "is loving",
      "loving"
     ],
     "why": "*love* — без -ing; my friend — он или она → *loves*.",
     "wrong": [
      {
       "a": [
        "is loving"
       ],
       "why": "*love* не ставят с -ing: my best friend *loves*."
      },
      {
       "a": [
        "loving"
       ],
       "why": "*love* — без -ing: *loves*."
      }
     ],
     "retry": {
      "s": "Our dog like long walks.",
      "bad": 2,
      "fix": [
       "likes"
      ],
      "opts": [
       "likes",
       "is liking",
       "liking"
      ],
      "why": "*like* — без -ing; our dog — он → *likes*.",
      "wrong": [
       {
        "a": [
         "is liking"
        ],
        "why": "*like* не ставят с -ing: our dog *likes*."
       },
       {
        "a": [
         "liking"
        ],
        "why": "*like* — без -ing: *likes*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "like, love, want, know — без -ing. Вопрос: Do / Does + кто + глагол?",
   "items": [
    {
     "ru": "Ты хочешь поиграть в шахматы сейчас?",
     "words": [
      "do",
      "you",
      "want",
      "to",
      "play",
      "chess",
      "now"
     ],
     "answer": "Do you want to play chess now?",
     "extra": [
      "wanting"
     ],
     "extraWhy": {
      "wanting": "*want* не ставят с -ing: Do you *want*…?"
     },
     "why": "*Do* you *want* to play chess now? — want без -ing даже с now.",
     "other": "Порядок: Do + you + want + to play chess + now?",
     "retry": {
      "ru": "Она не знает его адрес.",
      "words": [
       "she",
       "doesn't",
       "know",
       "his",
       "address"
      ],
      "answer": "She doesn't know his address.",
      "extra": [
       "knowing"
      ],
      "extraWhy": {
       "knowing": "*know* не ставят с -ing: she doesn't *know*."
      },
      "why": "She *doesn't know* his address. — know без -ing.",
      "other": "Порядок: She + doesn't + know + his address."
     }
    }
   ]
  }
 ]
};
