/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-present-perfect-continuous-form",
 "grade": 10,
 "group": "10+",
 "module": "Module 1 · Strong ties",
 "topic": "Present Perfect Continuous",
 "title": "Present Perfect Continuous: I've been waiting",
 "video": "10+/10+/Present Perfect vs Present Perfect Continuous/Present Perfect vs Present Perfect Continuous 06.11.mp4",
 "memo": {
  "rule": "Present Perfect Continuous — «делаю уже какое-то время». Частей всегда три: {g:have / has} + {b:been} + глагол с {o:-ing}.",
  "table": {
   "head": [
    "",
    "I, you, we, they",
    "he, she, it"
   ],
   "rows": [
    [
     "{g:+}",
     "We {g:have} {b:been} practis{o:ing} for hours.\nМы тренируемся уже несколько часов.",
     "Anna {g:has} {b:been} learn{o:ing} Spanish.\nАнна учит испанский."
    ],
    [
     "{r:−}",
     "I {r:haven't} {b:been} sleep{o:ing} well.\nЯ в последнее время плохо сплю.",
     "Tom {r:hasn't} {b:been} train{o:ing} lately.\nТом в последнее время не тренируется."
    ],
    [
     "?",
     "{g:Have} you {b:been} wait{o:ing} long?\nТы давно ждёшь?",
     "What {g:has} she {b:been} do{o:ing}?\nЧем она занималась?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Как пишется -ing",
    "head": [
     "Глагол",
     "Правило",
     "С -ing"
    ],
    "rows": [
     [
      "wait, play,\nread",
      "просто + ing",
      "wait{o:ing}, play{o:ing},\nread{o:ing}"
     ],
     [
      "make, write,\ndance",
      "*e* на конце убираем",
      "mak{o:ing}, writ{o:ing},\ndanc{o:ing}"
     ],
     [
      "chat, run,\nswim",
      "короткий: гласная + согласная → согласную *удваиваем*",
      "cha{o:tting}, ru{o:nning},\nswi{o:mming}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Max have been playing computer games all day.",
    "good": "Max has been playing computer games all day.",
    "why": "Max = he → *has*."
   },
   {
    "bad": "I have been chat with Kate for an hour.",
    "good": "I have been chatting with Kate for an hour.",
    "why": "После been — глагол с *-ing*: chat → cha*tting*."
   },
   {
    "bad": "Has been she working hard?",
    "good": "Has she been working hard?",
    "why": "В вопросе впереди только *has*, а *been* — после «кто»."
   }
  ],
  "remember": "Три части, ни одну не пропускай: {g:have / has} + {b:been} + V{o:‑ing}. Меняется только первая: {g:has} — для he / she / it.",
  "note": "Сокращения: I've been, he's been (= he has been), haven't been, hasn't been. Краткие ответы: Yes, I have. / No, she hasn't.",
  "examples": [
   {
    "en": "I've been texting my best friend all evening.",
    "ru": "Я весь вечер переписываюсь с лучшей подругой."
   },
   {
    "en": "My sister has been doing aerobics since September.",
    "ru": "Моя сестра занимается аэробикой с сентября."
   },
   {
    "en": "They haven't been getting on well lately.",
    "ru": "В последнее время они не очень ладят."
   },
   {
    "en": "How long have you been waiting for me?",
    "ru": "Сколько ты меня уже ждёшь?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "have / has + been + V-ing. he / she / it — has; I / you / we / they — have.",
   "items": [
    {
     "q": "My brother ___ for his exams all week.",
     "opts": [
      {
       "t": "has been studying",
       "ok": true,
       "why": "brother — он (he) → *has been studying*."
      },
      {
       "t": "have been studying",
       "why": "brother — он (he) → *has*, не have."
      },
      {
       "t": "has studying",
       "why": "Без *been* нельзя: has *been* studying."
      }
     ],
     "retry": {
      "q": "My friends ___ in the park since lunch.",
      "opts": [
       {
        "t": "have been skateboarding",
        "ok": true,
        "why": "friends — они (they) → *have been skateboarding*."
       },
       {
        "t": "has been skateboarding",
        "why": "friends — их много (they) → *have*, не has."
       },
       {
        "t": "have been skateboard",
        "why": "После been — глагол с *-ing*: skateboard*ing*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди -ing после been",
   "hint": "Present Perfect Continuous — have / has + been + V-ing. Ищи глагол сразу после been.",
   "items": [
    {
     "task": "Нажми на глаголы с -ing, которые входят в Present Perfect Continuous (стоят после have / has been).",
     "text": "Kate has been learning the guitar since May. Right now she is playing in the garden. Her brothers have been listening to her all afternoon.",
     "ok": [
      3,
      20
     ],
     "notes": {
      "12": "*is playing* — Present Continuous: идёт прямо сейчас, без have been.",
      "2": "*been* — вторая часть формы. Нажимать нужно на глагол с -ing после него."
     },
     "why": "has been learning, have been listening — Present Perfect Continuous. is playing — Present Continuous.",
     "retry": {
      "task": "Нажми на глаголы с -ing, которые входят в Present Perfect Continuous (стоят после have / has been).",
      "text": "Tom has been working on his bike all morning. Now he is washing his hands. His friends have been waiting for him since ten.",
      "ok": [
       3,
       19
      ],
      "notes": {
       "12": "*is washing* — Present Continuous: идёт прямо сейчас, без have been.",
       "2": "*been* — вторая часть формы. Нажимать нужно на глагол с -ing после него."
      },
      "why": "has been working, have been waiting — Present Perfect Continuous. is washing — Present Continuous."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол в Present Perfect Continuous. Сокращения тоже засчитаем.",
   "hint": "have / has + been + V-ing. В отрицании — haven't / hasn't been.",
   "items": [
    {
     "q": "Lily ___ (practise) the piano for two hours.",
     "answers": [
      "has been practising",
      "'s been practising",
      "has been practicing"
     ],
     "why": "Lily — она (she) → *has been practising*. practise: e убираем → practis*ing*.",
     "wrong": [
      {
       "a": [
        "have been practising"
       ],
       "why": "Lily — она (she) → *has*, не have."
      },
      {
       "a": [
        "has practising"
       ],
       "why": "Без *been* нельзя: has *been* practising."
      },
      {
       "a": [
        "has been practiseing"
       ],
       "why": "*e* на конце убираем: practis*ing*."
      }
     ],
     "other": "Нужно: has been practising.",
     "retry": {
      "q": "My parents ___ (plan) the trip since January.",
      "answers": [
       "have been planning",
       "'ve been planning"
      ],
      "why": "parents — они (they) → *have been planning*. plan: n удваиваем → pla*nning*.",
      "wrong": [
       {
        "a": [
         "have been planing"
        ],
        "why": "plan — короткий, на гласную + согласную: *n* удваиваем → pla*nning*."
       },
       {
        "a": [
         "has been planning"
        ],
        "why": "parents — их двое (they) → *have*."
       },
       {
        "a": [
         "have planning"
        ],
        "why": "Без *been* нельзя: have *been* planning."
       }
      ],
      "other": "Нужно: have been planning."
     }
    },
    {
     "q": "I ___ (not / sleep) well lately.",
     "answers": [
      "haven't been sleeping",
      "have not been sleeping"
     ],
     "why": "Отрицание с I: *haven't been sleeping*.",
     "wrong": [
      {
       "a": [
        "hasn't been sleeping"
       ],
       "why": "С I — *haven't*, не hasn't."
      },
      {
       "a": [
        "haven't sleeping"
       ],
       "why": "Без *been* нельзя: haven't *been* sleeping."
      },
      {
       "a": [
        "don't been sleeping",
        "am not been sleeping"
       ],
       "why": "Отрицание — через *haven't*: haven't been sleeping."
      }
     ],
     "other": "Нужно: haven't been sleeping.",
     "retry": {
      "q": "Ben ___ (not / feel) well this week.",
      "answers": [
       "hasn't been feeling",
       "has not been feeling"
      ],
      "why": "Ben — он (he) → *hasn't been feeling*.",
      "wrong": [
       {
        "a": [
         "haven't been feeling"
        ],
        "why": "Ben — он (he) → *hasn't*, не haven't."
       },
       {
        "a": [
         "hasn't feeling"
        ],
        "why": "Без *been* нельзя: hasn't *been* feeling."
       },
       {
        "a": [
         "isn't been feeling",
         "doesn't been feeling"
        ],
        "why": "Отрицание — через *hasn't*: hasn't been feeling."
       }
      ],
      "other": "Нужно: hasn't been feeling."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди ошибку",
   "hint": "Вспомни, как пишется -ing: e убираем, короткую согласную удваиваем.",
   "items": [
    {
     "q": "Три фразы написаны правильно. В какой ошибка?",
     "cards": [
      {
       "t": "He's been writeing.",
       "ok": true,
       "why": "Лишнее: write кончается на *e* — её убираем: writ*ing*."
      },
      {
       "t": "We've been chatting.",
       "why": "Подходит: chat — короткий, t удвоили: cha*tting*."
      },
      {
       "t": "She's been dancing.",
       "why": "Подходит: dance — e убрали: danc*ing*."
      },
      {
       "t": "They've been running.",
       "why": "Подходит: run — короткий, n удвоили: ru*nning*."
      }
     ],
     "why": "chatting, dancing, running — верно. writeing — ошибка: *writing*.",
     "retry": {
      "q": "Три фразы написаны правильно. В какой ошибка?",
      "cards": [
       {
        "t": "She's been geting ready.",
        "ok": true,
        "why": "Лишнее: get — короткий, *t* удваиваем: ge*tting*."
       },
       {
        "t": "I've been swimming.",
        "why": "Подходит: swim — короткий, m удвоили: swi*mming*."
       },
       {
        "t": "He's been making a cake.",
        "why": "Подходит: make — e убрали: mak*ing*."
       },
       {
        "t": "They've been sitting here.",
        "why": "Подходит: sit — короткий, t удвоили: si*tting*."
       }
      ],
      "why": "swimming, making, sitting — верно. geting — ошибка: *getting*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Вопрос и отрицание",
   "say": "Переделай предложение, как сказано. Сокращения тоже засчитаем.",
   "hint": "Вопрос: Have / Has + кто + been + V-ing? Отрицание: haven't / hasn't been + V-ing.",
   "items": [
    {
     "src": "You have been working hard.",
     "task": "Сделай вопрос: Have …?",
     "answers": [
      "Have you been working hard?"
     ],
     "why": "В вопросе *Have* — в начало, *been* — после you: *Have you been working* hard?",
     "wrong": [
      {
       "a": [
        "Have been you working hard?"
       ],
       "why": "been стоит после you: *Have you been* working?"
      },
      {
       "a": [
        "Are you been working hard?",
        "Do you been working hard?"
       ],
       "why": "Вопрос начинается с *Have*: Have you been working hard?"
      }
     ],
     "other": "Нужно: Have you been working hard?",
     "retry": {
      "src": "Mark has been playing tennis.",
      "task": "Сделай вопрос: Has …?",
      "answers": [
       "Has Mark been playing tennis?"
      ],
      "why": "*Has* — в начало, *been* — после Mark: *Has Mark been playing* tennis?",
      "wrong": [
       {
        "a": [
         "Has been Mark playing tennis?"
        ],
        "why": "been стоит после Mark: *Has Mark been* playing?"
       },
       {
        "a": [
         "Have Mark been playing tennis?"
        ],
        "why": "Mark — он (he) → *Has*."
       }
      ],
      "other": "Нужно: Has Mark been playing tennis?"
     }
    },
    {
     "src": "They have been talking to each other.",
     "task": "Сделай отрицание.",
     "answers": [
      "They haven't been talking to each other.",
      "They have not been talking to each other."
     ],
     "why": "Отрицание: *haven't been talking*.",
     "wrong": [
      {
       "a": [
        "They hasn't been talking to each other."
       ],
       "why": "They → *haven't*, не hasn't."
      },
      {
       "a": [
        "They haven't talking to each other."
       ],
       "why": "Без *been* нельзя: haven't *been* talking."
      },
      {
       "a": [
        "They don't have been talking to each other."
       ],
       "why": "don't здесь не нужен: просто *haven't been* talking."
      }
     ],
     "other": "Нужно: They haven't been talking to each other.",
     "retry": {
      "src": "Kate has been going to the gym.",
      "task": "Сделай отрицание.",
      "answers": [
       "Kate hasn't been going to the gym.",
       "Kate has not been going to the gym."
      ],
      "why": "Kate — она (she) → *hasn't been going*.",
      "wrong": [
       {
        "a": [
         "Kate haven't been going to the gym."
        ],
        "why": "Kate — она (she) → *hasn't*."
       },
       {
        "a": [
         "Kate hasn't been go to the gym."
        ],
        "why": "После been — глагол с -ing: *going*."
       },
       {
        "a": [
         "Kate doesn't have been going to the gym."
        ],
        "why": "doesn't здесь не нужен: просто *hasn't been* going."
       }
      ],
      "other": "Нужно: Kate hasn't been going to the gym."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Как добавить -ing?",
   "say": "Разложи глаголы: как они пишутся с -ing?",
   "hint": "e на конце убираем. Короткий глагол на гласную + согласную — согласную удваиваем.",
   "items": [
    {
     "cols": [
      "просто + ing",
      "убираем e",
      "удваиваем согласную"
     ],
     "cards": [
      {
       "t": "wait",
       "c": 0,
       "why": "wait → wait*ing*: просто + ing."
      },
      {
       "t": "read",
       "c": 0,
       "why": "read → read*ing*: две гласные перед d — просто + ing."
      },
      {
       "t": "play",
       "c": 0,
       "why": "play → play*ing*: просто + ing."
      },
      {
       "t": "make",
       "c": 1,
       "why": "make → mak*ing*: e убираем."
      },
      {
       "t": "write",
       "c": 1,
       "why": "write → writ*ing*: e убираем."
      },
      {
       "t": "dance",
       "c": 1,
       "why": "dance → danc*ing*: e убираем."
      },
      {
       "t": "chat",
       "c": 2,
       "why": "chat → cha*tting*: короткий, t удваиваем."
      },
      {
       "t": "run",
       "c": 2,
       "why": "run → ru*nning*: короткий, n удваиваем."
      },
      {
       "t": "swim",
       "c": 2,
       "why": "swim → swi*mming*: короткий, m удваиваем."
      }
     ],
     "why": "waiting, reading, playing; making, writing, dancing; chatting, running, swimming.",
     "retry": {
      "cols": [
       "просто + ing",
       "убираем e",
       "удваиваем согласную"
      ],
      "cards": [
       {
        "t": "watch",
        "c": 0,
        "why": "watch → watch*ing*: просто + ing."
       },
       {
        "t": "talk",
        "c": 0,
        "why": "talk → talk*ing*: просто + ing."
       },
       {
        "t": "learn",
        "c": 0,
        "why": "learn → learn*ing*: просто + ing."
       },
       {
        "t": "ride",
        "c": 1,
        "why": "ride → rid*ing*: e убираем."
       },
       {
        "t": "take",
        "c": 1,
        "why": "take → tak*ing*: e убираем."
       },
       {
        "t": "live",
        "c": 1,
        "why": "live → liv*ing*: e убираем."
       },
       {
        "t": "sit",
        "c": 2,
        "why": "sit → si*tting*: короткий, t удваиваем."
       },
       {
        "t": "get",
        "c": 2,
        "why": "get → ge*tting*: короткий, t удваиваем."
       },
       {
        "t": "shop",
        "c": 2,
        "why": "shop → sho*pping*: короткий, p удваиваем."
       }
      ],
      "why": "watching, talking, learning; riding, taking, living; sitting, getting, shopping."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Проверь все три части: have / has (he / she / it — has), been, глагол с -ing.",
   "items": [
    {
     "s": "Have you been wait for me long?",
     "bad": 3,
     "fix": [
      "waiting"
     ],
     "why": "После been — глагол с -ing: Have you been *waiting* for me long?",
     "wrong": [
      {
       "a": [
        "waited"
       ],
       "why": "После been нужен глагол с *-ing*, а не -ed: *waiting*."
      }
     ],
     "pick": {
      "2": "*been* — на своём месте: Have you *been* …"
     },
     "retry": {
      "s": "My sister have been learning French since May.",
      "bad": 2,
      "fix": [
       "has"
      ],
      "why": "sister — она (she) → *has*: My sister *has* been learning French.",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "*had* — прошедшее время. Здесь нужно *has*: has been learning."
       }
      ],
      "pick": {
       "3": "*been* — на своём месте: has *been* learning."
      }
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где ты был весь день?",
   "hint": "have / has + been + V-ing. В вопросе have / has — перед «кто».",
   "items": [
    {
     "names": [
      "Kate",
      "Jack"
     ],
     "scene": "Кейт дозвонилась до Джека — он целый день не брал трубку.",
     "lines": [
      {
       "who": 0,
       "t": "Jack! ___ you all day!",
       "opts": [
        {
         "t": "I've been calling",
         "ok": true,
         "why": "I've + been + V-ing: *I've been calling*."
        },
        {
         "t": "I've calling",
         "why": "Без *been* нельзя: I've *been* calling."
        },
        {
         "t": "I has been calling",
         "why": "С I — *have* (I've), не has."
        }
       ]
      },
      {
       "who": 1,
       "t": "Sorry! ___ football with my cousins.",
       "opts": [
        {
         "t": "I've been playing",
         "ok": true,
         "why": "I've + been + V-ing: *I've been playing*."
        },
        {
         "t": "I've been play",
         "why": "После been — глагол с *-ing*: playing."
        },
        {
         "t": "I'm been playing",
         "why": "am здесь не нужен: *I've been* playing."
        }
       ]
      },
      {
       "who": 0,
       "t": "Your cousins? ___ they been staying with you?",
       "opts": [
        {
         "t": "Have",
         "ok": true,
         "why": "they → *Have* they been staying…?"
        },
        {
         "t": "Has",
         "why": "they — их много → *Have*, не has."
        },
        {
         "t": "Are",
         "why": "Вопрос начинается с *Have*: Have they been staying?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, since Saturday. We've been having a great time!"
      }
     ],
     "why": "I've been calling, I've been playing, Have they been staying: have / has + been + V-ing.",
     "retry": {
      "names": [
       "Mia",
       "Sam"
      ],
      "scene": "Мия заходит к Сэму — у него в комнате гора коробок.",
      "lines": [
       {
        "who": 0,
        "t": "Sam, what ___?",
        "opts": [
         {
          "t": "have you been doing",
          "ok": true,
          "why": "Вопрос: what + *have you been doing*?"
         },
         {
          "t": "have been you doing",
          "why": "been стоит после you: *have you been* doing?"
         },
         {
          "t": "has you been doing",
          "why": "you → *have*, не has."
         }
        ]
       },
       {
        "who": 1,
        "t": "___ my room. Look at all these boxes!",
        "opts": [
         {
          "t": "I've been tidying",
          "ok": true,
          "why": "I've + been + V-ing: *I've been tidying*. tidy → tidying."
         },
         {
          "t": "I've been tiding",
          "why": "tidy + ing = *tidying*: y остаётся."
         },
         {
          "t": "I'm been tidying",
          "why": "am здесь не нужен: *I've been* tidying."
         }
        ]
       },
       {
        "who": 0,
        "t": "And ___ your sister been helping you?",
        "opts": [
         {
          "t": "has",
          "ok": true,
          "why": "sister — она (she) → *has* your sister been helping?"
         },
         {
          "t": "have",
          "why": "sister — она (she) → *has*, не have."
         },
         {
          "t": "is",
          "why": "Вопрос начинается с *has*: has your sister been helping?"
         }
        ]
       },
       {
        "who": 1,
        "t": "No, she hasn't. She's been chatting with her friends online!"
       }
      ],
      "why": "have you been doing, I've been tidying, has your sister been helping: have / has + been + V-ing."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Три части: have / has + been + V-ing. В вопросе been — после «кто».",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "He's been watching TV since lunch.",
       "ok": true,
       "why": "has + been + V-ing: *He's been watching*. Всё верно.",
       "brief": "Все три части на месте."
      },
      {
       "s": "We have been wait for an hour.",
       "ok": false,
       "why": "После been — глагол с -ing: We have been *waiting*.",
       "brief": "Нужно waiting."
      },
      {
       "s": "Has your dad been working late?",
       "ok": true,
       "why": "Has + кто + been + V-ing? Всё верно.",
       "brief": "Порядок верный."
      },
      {
       "s": "She have been crying.",
       "ok": false,
       "why": "she → *has*: She *has* been crying.",
       "brief": "Нужно has."
      },
      {
       "s": "I been studying all day.",
       "ok": false,
       "why": "Без have нельзя: *I've* been studying all day.",
       "brief": "Нужно I've been."
      }
     ],
     "why": "He's been watching, Has your dad been working: have / has + been + V-ing.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "They've been chatting online for hours.",
        "ok": true,
        "why": "have + been + V-ing: *They've been chatting*. Всё верно.",
        "brief": "Все три части на месте."
       },
       {
        "s": "Have been you sleeping?",
        "ok": false,
        "why": "been стоит после you: *Have you been* sleeping?",
        "brief": "been — после you."
       },
       {
        "s": "It hasn't been raining today.",
        "ok": true,
        "why": "Отрицание: *hasn't been raining*. Всё верно.",
        "brief": "Отрицание верное."
       },
       {
        "s": "Kate has been run in the park.",
        "ok": false,
        "why": "После been — глагол с -ing: Kate has been *running*.",
        "brief": "Нужно running."
       },
       {
        "s": "My friends has been helping me.",
        "ok": false,
        "why": "friends — они (they) → *have*: My friends *have* been helping me.",
        "brief": "Нужно have."
       }
      ],
      "why": "They've been chatting, It hasn't been raining: have / has + been + V-ing."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "have / has + been + V-ing. В вопросе have / has — перед «кто».",
   "items": [
    {
     "ru": "Сколько ты уже играешь на гитаре?",
     "words": [
      "How",
      "long",
      "have",
      "you",
      "been",
      "playing",
      "the",
      "guitar?"
     ],
     "extra": [
      "are"
     ],
     "answer": "How long have you been playing the guitar?",
     "why": "How long + *have you been playing* …?",
     "extraWhy": {
      "are": "am / is / are здесь не нужны: *have you been* playing."
     },
     "wrong": [
      {
       "a": "How long you have been playing the guitar?",
       "why": "В вопросе have стоит перед you: How long *have you* been playing?"
      }
     ],
     "other": "Начни с How long have you …",
     "retry": {
      "ru": "Она не разговаривает со мной с понедельника.",
      "words": [
       "She",
       "hasn't",
       "been",
       "talking",
       "to",
       "me",
       "since",
       "Monday."
      ],
      "extra": [
       "isn't"
      ],
      "answer": "She hasn't been talking to me since Monday.",
      "why": "Отрицание: She *hasn't been talking* to me since Monday.",
      "extraWhy": {
       "isn't": "isn't здесь не нужен: *hasn't been* talking."
      },
      "wrong": [
       {
        "a": "She been hasn't talking to me since Monday.",
        "why": "Порядок: *hasn't* → *been* → talking."
       }
      ],
      "other": "Начни с She hasn't been …"
     }
    }
   ]
  }
 ]
};
