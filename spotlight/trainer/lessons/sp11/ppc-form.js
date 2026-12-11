/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-ppc-form",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Present Perfect Continuous",
 "title": "Present Perfect Continuous: have been + -ing",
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
     "We{g:'ve} {b:been} chat{o:ting} for hours.\nМы болтаем уже несколько часов.",
     "My sister {g:has} {b:been} babysit{o:ting} all day.\nСестра весь день сидит с малышом."
    ],
    [
     "{r:−}",
     "I {r:haven't} {b:been} sleep{o:ing} well.\nЯ в последнее время плохо сплю.",
     "Dad {r:hasn't} {b:been} feel{o:ing} well.\nПапа в последнее время неважно себя чувствует."
    ],
    [
     "?",
     "{g:Have} you {b:been} wait{o:ing} long?\nТы давно ждёшь?",
     "How long {g:has} she {b:been} learn{o:ing} Italian?\nСколько она уже учит итальянский?"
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
      "help, text,\nvisit",
      "просто + ing",
      "help{o:ing}, text{o:ing},\nvisit{o:ing}"
     ],
     [
      "make, write,\nargue",
      "немое *e* на конце убираем",
      "mak{o:ing}, writ{o:ing},\nargu{o:ing}"
     ],
     [
      "chat, sit,\nplan",
      "короткий: гласная + согласная → согласную *удваиваем*",
      "cha{o:tting}, si{o:tting},\npla{o:nning}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She has been text me all day.",
    "good": "She has been texting me all day.",
    "why": "После *been* — глагол с -ing."
   },
   {
    "bad": "They have chatting for hours.",
    "good": "They have been chatting for hours.",
    "why": "Не пропускай *been*."
   },
   {
    "bad": "My brother have been helping Dad.",
    "good": "My brother has been helping Dad.",
    "why": "brother — он (he) → *has*."
   }
  ],
  "remember": "Три части, ни одну не пропускай: {g:have / has} + {b:been} + V{o:‑ing}. Меняется только первая: {g:has} — для he / she / it.",
  "note": "Сокращения: I've been, she's been (= she has been), haven't been, hasn't been. Краткие ответы: Yes, I have. / No, he hasn't.",
  "examples": [
   {
    "en": "My friends and I have been planning a surprise party.",
    "ru": "Мы с друзьями готовим вечеринку-сюрприз."
   },
   {
    "en": "Grandma has been knitting a scarf for me.",
    "ru": "Бабушка вяжет мне шарф."
   },
   {
    "en": "I haven't been getting on with my brother lately.",
    "ru": "В последнее время я не лажу с братом."
   },
   {
    "en": "Have you been waiting for me long?",
    "ru": "Ты давно меня ждёшь?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "Три части: *have / has* + *been* + глагол с *-ing*. has — для he / she / it; have — для I / you / we / they.",
   "items": [
    {
     "q": "My best friend and I ___ on the phone for two hours.",
     "opts": [
      {
       "t": "have been chatting",
       "why": "have + been + chatting — все три части на месте.",
       "ok": true
      },
      {
       "t": "have chatting",
       "why": "Пропущено *been*: have *been* chatting."
      },
      {
       "t": "have been chat",
       "why": "После been — глагол с -ing: been *chatting*."
      }
     ],
     "retry": {
      "q": "Grandma ___ in the garden all morning.",
      "opts": [
       {
        "t": "has been working",
        "why": "Grandma — она → has + been + working.",
        "ok": true
       },
       {
        "t": "has been work",
        "why": "После been — глагол с -ing: been *working*."
       },
       {
        "t": "have been working",
        "why": "Grandma — она (she) → *has*, а не have."
       }
      ]
     }
    },
    {
     "q": "___ you been waiting long?",
     "opts": [
      {
       "t": "Have",
       "why": "Вопрос: *Have* + you + been + V-ing?",
       "ok": true
      },
      {
       "t": "Has",
       "why": "has — только для he / she / it. С you → *Have*."
      },
      {
       "t": "Are",
       "why": "В вопросе этого времени первым идёт *Have / Has*: Have you been waiting…?"
      }
     ],
     "retry": {
      "q": "How long ___ your sister been going out with Jack?",
      "opts": [
       {
        "t": "has",
        "why": "your sister — она → *has*: How long has your sister been…?",
        "ok": true
       },
       {
        "t": "have",
        "why": "your sister — она (she) → *has*, а не have."
       },
       {
        "t": "is",
        "why": "В вопросе этого времени нужен *has*: How long has your sister been going out…?"
       }
      ]
     }
    },
    {
     "q": "I ___ well lately. I'm worried about my exams.",
     "opts": [
      {
       "t": "haven't been sleeping",
       "why": "Отрицание: I + haven't + been + sleeping.",
       "ok": true
      },
      {
       "t": "haven't sleeping",
       "why": "Пропущено *been*: haven't *been* sleeping."
      },
      {
       "t": "hasn't been sleeping",
       "why": "С I → *haven't*, а hasn't — для he / she / it."
      }
     ],
     "retry": {
      "q": "Tom ___ to me since our argument.",
      "opts": [
       {
        "t": "hasn't been talking",
        "why": "Отрицание: Tom (он) + hasn't + been + talking.",
        "ok": true
       },
       {
        "t": "haven't been talking",
        "why": "Tom — он (he) → *hasn't*."
       },
       {
        "t": "hasn't been talk",
        "why": "После been — глагол с -ing: been *talking*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди Present Perfect Continuous",
   "hint": "Три части: *have / has* + *been* + глагол с *-ing*. has — для he / she / it; have — для I / you / we / they.",
   "items": [
    {
     "task": "Нажми на глаголы с -ing, которые стоят после have / has been.",
     "text": "My cousins have been staying with us since Monday. We have been playing board games every evening. My little brother is sleeping now, and Mum has been cooking all day.",
     "ok": [
      4,
      12,
      27
     ],
     "notes": {
      "21": "*is sleeping* — перед ним is, а не have / has been. Это другое время.",
      "3": "*been* — часть формы. Нажимать нужно на глагол с -ing после него."
     },
     "why": "have been staying, have been playing, has been cooking. is sleeping — без have / has been.",
     "retry": {
      "task": "Нажми на глаголы с -ing, которые стоят после have / has been.",
      "text": "Ella has been learning the guitar for a year. She is practising right now. Her parents have been helping her, and her friends have been coming to listen.",
      "ok": [
       3,
       18,
       25
      ],
      "notes": {
       "11": "*is practising* — перед ним is, а не have / has been. Это другое время.",
       "2": "*been* — часть формы. Нажимать нужно на глагол с -ing после него."
      },
      "why": "has been learning, have been helping, have been coming. is practising — без have / has been."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Present Perfect Continuous. Сокращения тоже засчитаем.",
   "hint": "Три части: *have / has* + *been* + глагол с *-ing*. has — для he / she / it; have — для I / you / we / they. *-ing*: обычно просто + ing; немое e на конце убираем (make → making); короткий глагол «гласная + согласная» — согласную удваиваем (chat → chatting).",
   "items": [
    {
     "q": "Emily ___ (text) her friends all evening.",
     "answers": [
      "has been texting",
      "'s been texting"
     ],
     "why": "Emily — она → has + been + texting.",
     "wrong": [
      {
       "a": [
        "have been texting"
       ],
       "why": "Emily — она (she) → *has*."
      },
      {
       "a": [
        "has been text",
        "has texting",
        "has text"
       ],
       "why": "Нужны все три части: has + been + text*ing*."
      },
      {
       "a": [
        "is texting",
        "texts"
       ],
       "why": "Нужно Present Perfect Continuous: has been texting."
      }
     ],
     "other": "Нужно has been texting.",
     "retry": {
      "q": "My parents ___ (plan) a big family party for weeks.",
      "answers": [
       "have been planning",
       "'ve been planning"
      ],
      "why": "parents — они → have + been + planning (n удваиваем).",
      "wrong": [
       {
        "a": [
         "have been planing",
         "'ve been planing"
        ],
        "why": "plan — короткий, на гласную + согласную: n удваиваем → pla*nn*ing."
       },
       {
        "a": [
         "has been planning"
        ],
        "why": "parents — они (they) → *have*."
       },
       {
        "a": [
         "have planning",
         "have been plan"
        ],
        "why": "Нужны все три части: have + been + planning."
       }
      ],
      "other": "Нужно have been planning."
     }
    },
    {
     "q": "Come on, Lucy! We ___ (sit) here for an hour!",
     "answers": [
      "have been sitting",
      "'ve been sitting"
     ],
     "why": "We → have + been + sitting (t удваиваем).",
     "wrong": [
      {
       "a": [
        "have been siting",
        "'ve been siting"
       ],
       "why": "sit — короткий, на гласную + согласную: t удваиваем → si*tt*ing."
      },
      {
       "a": [
        "has been sitting"
       ],
       "why": "We — мы → *have*."
      },
      {
       "a": [
        "have sitting",
        "are sitting"
       ],
       "why": "Нужны все три части: have + been + sitting."
      }
     ],
     "other": "Нужно have been sitting.",
     "retry": {
      "q": "Sam ___ (write) a blog about his family history for a year.",
      "answers": [
       "has been writing",
       "'s been writing"
      ],
      "why": "Sam — он → has + been + writing (e убираем).",
      "wrong": [
       {
        "a": [
         "has been writeing",
         "'s been writeing"
        ],
        "why": "Немое e на конце убираем: write → *writing*."
       },
       {
        "a": [
         "has been writting",
         "'s been writting"
        ],
        "why": "В write t не удваиваем: e убираем → *writing*."
       },
       {
        "a": [
         "have been writing"
        ],
        "why": "Sam — он (he) → *has*."
       }
      ],
      "other": "Нужно has been writing."
     }
    },
    {
     "q": "Ann ___ (not / feel) well this week.",
     "answers": [
      "hasn't been feeling",
      "has not been feeling"
     ],
     "why": "Отрицание: Ann (она) + hasn't + been + feeling.",
     "wrong": [
      {
       "a": [
        "haven't been feeling",
        "have not been feeling"
       ],
       "why": "Ann — она (she) → *hasn't*."
      },
      {
       "a": [
        "hasn't feeling",
        "hasn't been feel"
       ],
       "why": "Нужны все части: hasn't + been + feeling."
      },
      {
       "a": [
        "doesn't been feeling",
        "isn't feeling"
       ],
       "why": "Отрицание в этом времени — *hasn't been* + V-ing."
      }
     ],
     "other": "Нужно hasn't been feeling.",
     "retry": {
      "q": "My brother and I ___ (not / get) on very well lately.",
      "answers": [
       "haven't been getting",
       "have not been getting"
      ],
      "why": "Отрицание: my brother and I (мы) + haven't + been + getting.",
      "wrong": [
       {
        "a": [
         "haven't been geting",
         "have not been geting"
        ],
        "why": "get — короткий, на гласную + согласную: t удваиваем → ge*tt*ing."
       },
       {
        "a": [
         "hasn't been getting",
         "has not been getting"
        ],
        "why": "my brother and I — мы (we) → *haven't*."
       },
       {
        "a": [
         "haven't getting",
         "don't been getting"
        ],
        "why": "Отрицание: haven't + been + getting."
       }
      ],
      "other": "Нужно haven't been getting."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Три части: *have / has* + *been* + глагол с *-ing*. has — для he / she / it; have — для I / you / we / they.",
   "items": [
    {
     "q": "Три фразы составлены правильно. Какая — с ошибкой?",
     "cards": [
      {
       "t": "We've helping.",
       "ok": true,
       "why": "Лишнее: пропущено *been* → We've been helping."
      },
      {
       "t": "She's been helping.",
       "why": "Подходит: has + been + helping."
      },
      {
       "t": "They've been arguing.",
       "why": "Подходит: have + been + arguing."
      },
      {
       "t": "He's been waiting.",
       "why": "Подходит: has + been + waiting."
      }
     ],
     "why": "Нужны все три части: have / has + been + V-ing.",
     "retry": {
      "q": "Три фразы составлены правильно. Какая — с ошибкой?",
      "cards": [
       {
        "t": "She has been talk.",
        "ok": true,
        "why": "Лишнее: после been нужен -ing → She has been talking."
       },
       {
        "t": "I've been texting.",
        "why": "Подходит: have + been + texting."
       },
       {
        "t": "You've been crying.",
        "why": "Подходит: have + been + crying."
       },
       {
        "t": "It's been raining.",
        "why": "Подходит: has + been + raining."
       }
      ],
      "why": "Нужны все три части: have / has + been + V-ing."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай предложение",
   "say": "Сделай вопрос или отрицание, как сказано. Сокращения тоже засчитаем.",
   "hint": "Отрицание: *haven't / hasn't been* + V-ing. Вопрос: *Have / Has* + кто + *been* + V-ing?",
   "items": [
    {
     "src": "Mark has been looking after his little sister.",
     "task": "Задай вопрос: … Mark … after his little sister?",
     "answers": [
      "Has Mark been looking after his little sister?"
     ],
     "why": "Вопрос: *Has* + Mark + been + looking…?",
     "wrong": [
      {
       "a": [
        "Has Mark looking after his little sister?"
       ],
       "why": "Пропущено *been*: Has Mark been looking…?"
      },
      {
       "a": [
        "Have Mark been looking after his little sister?"
       ],
       "why": "Mark — он (he) → *Has*."
      },
      {
       "a": [
        "Mark has been looking after his little sister?"
       ],
       "why": "В вопросе Has ставим перед Mark: *Has Mark* been looking…?"
      }
     ],
     "other": "Нужно: Has Mark been looking after his little sister?",
     "retry": {
      "src": "Your friends have been waiting for you.",
      "task": "Задай вопрос: … your friends … for you?",
      "answers": [
       "Have your friends been waiting for you?"
      ],
      "why": "Вопрос: *Have* + your friends + been + waiting…?",
      "wrong": [
       {
        "a": [
         "Have your friends waiting for you?"
        ],
        "why": "Пропущено *been*: Have your friends been waiting…?"
       },
       {
        "a": [
         "Has your friends been waiting for you?"
        ],
        "why": "your friends — они (they) → *Have*."
       },
       {
        "a": [
         "Your friends have been waiting for you?"
        ],
        "why": "В вопросе Have ставим перед your friends: *Have your friends* been waiting…?"
       }
      ],
      "other": "Нужно: Have your friends been waiting for you?"
     }
    },
    {
     "src": "I've been spending a lot of time with my cousins.",
     "task": "Сделай отрицание: I … a lot of time with my cousins.",
     "answers": [
      "I haven't been spending a lot of time with my cousins.",
      "I have not been spending a lot of time with my cousins."
     ],
     "why": "Отрицание: I + haven't + been + spending.",
     "wrong": [
      {
       "a": [
        "I haven't spending a lot of time with my cousins."
       ],
       "why": "Пропущено *been*: haven't been spending."
      },
      {
       "a": [
        "I hasn't been spending a lot of time with my cousins."
       ],
       "why": "С I → *haven't*."
      },
      {
       "a": [
        "I don't been spending a lot of time with my cousins."
       ],
       "why": "Отрицание в этом времени — *haven't been*, без don't."
      }
     ],
     "other": "Нужно: I haven't been spending a lot of time with my cousins.",
     "retry": {
      "src": "Jack has been talking to his parents about it.",
      "task": "Сделай отрицание: Jack … to his parents about it.",
      "answers": [
       "Jack hasn't been talking to his parents about it.",
       "Jack has not been talking to his parents about it."
      ],
      "why": "Отрицание: Jack (он) + hasn't + been + talking.",
      "wrong": [
       {
        "a": [
         "Jack hasn't talking to his parents about it."
        ],
        "why": "Пропущено *been*: hasn't been talking."
       },
       {
        "a": [
         "Jack haven't been talking to his parents about it."
        ],
        "why": "Jack — он (he) → *hasn't*."
       },
       {
        "a": [
         "Jack doesn't been talking to his parents about it."
        ],
        "why": "Отрицание в этом времени — *hasn't been*, без doesn't."
       }
      ],
      "other": "Нужно: Jack hasn't been talking to his parents about it."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Как пишется -ing?",
   "say": "Как этот глагол пишется с -ing? Разложи по столбикам.",
   "hint": "*-ing*: обычно просто + ing; немое e на конце убираем (make → making); короткий глагол «гласная + согласная» — согласную удваиваем (chat → chatting).",
   "items": [
    {
     "cols": [
      "просто + ing",
      "убираем e",
      "удваиваем букву"
     ],
     "why": "help → helping, text → texting; argue → arguing, share → sharing; chat → chatting, sit → sitting.",
     "cards": [
      {
       "t": "help",
       "c": 0,
       "why": "help → help*ing*: просто + ing."
      },
      {
       "t": "argue",
       "c": 1,
       "why": "argue → argu*ing*: немое e убираем."
      },
      {
       "t": "chat",
       "c": 2,
       "why": "chat → cha*tt*ing: короткий, гласная + согласная — t удваиваем."
      },
      {
       "t": "text",
       "c": 0,
       "why": "text → text*ing*: на конце две согласные — просто + ing."
      },
      {
       "t": "share",
       "c": 1,
       "why": "share → shar*ing*: немое e убираем."
      },
      {
       "t": "sit",
       "c": 2,
       "why": "sit → si*tt*ing: короткий, гласная + согласная — t удваиваем."
      }
     ],
     "retry": {
      "cols": [
       "просто + ing",
       "убираем e",
       "удваиваем букву"
      ],
      "why": "look → looking, visit → visiting; smile → smiling, give → giving; plan → planning, get → getting.",
      "cards": [
       {
        "t": "look",
        "c": 0,
        "why": "look → look*ing*: две гласные перед k — просто + ing."
       },
       {
        "t": "smile",
        "c": 1,
        "why": "smile → smil*ing*: немое e убираем."
       },
       {
        "t": "plan",
        "c": 2,
        "why": "plan → pla*nn*ing: короткий, гласная + согласная — n удваиваем."
       },
       {
        "t": "visit",
        "c": 0,
        "why": "visit → visit*ing*: ударение на первый слог (VIsit), t не удваиваем."
       },
       {
        "t": "give",
        "c": 1,
        "why": "give → giv*ing*: немое e убираем."
       },
       {
        "t": "get",
        "c": 2,
        "why": "get → ge*tt*ing: короткий, гласная + согласная — t удваиваем."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Три части: *have / has* + *been* + глагол с *-ing*. has — для he / she / it; have — для I / you / we / they.",
   "items": [
    {
     "s": "My sister has been borrow my clothes all week.",
     "bad": 4,
     "fix": [
      "borrowing"
     ],
     "why": "После been — глагол с -ing: has been *borrowing*.",
     "wrong": [
      {
       "a": [
        "borrowed"
       ],
       "why": "После been в этом времени нужен -ing: *borrowing*."
      }
     ],
     "pick": {
      "2": "*has* — верно: sister — она.",
      "3": "*been* — на месте. Ошибка в следующем слове."
     },
     "retry": {
      "s": "They have been argue about money for days.",
      "bad": 3,
      "fix": [
       "arguing"
      ],
      "why": "После been — глагол с -ing; немое e убираем: have been *arguing*.",
      "wrong": [
       {
        "a": [
         "argueing"
        ],
        "why": "Немое e на конце убираем: argu*ing*."
       },
       {
        "a": [
         "argued"
        ],
        "why": "После been в этом времени нужен -ing: *arguing*."
       }
      ],
      "pick": {
       "1": "*have* — верно: they → have.",
       "2": "*been* — на месте. Ошибка в следующем слове."
      }
     }
    },
    {
     "s": "Ben have been working at the café since June.",
     "bad": 1,
     "fix": [
      "has"
     ],
     "why": "Ben — он (he) → *has* been working.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "В этом времени нужен has: Ben *has* been working."
      }
     ],
     "pick": {
      "3": "*working* — верно: после been глагол с -ing.",
      "2": "*been* — на месте. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "My grandparents has been travelling around Europe.",
      "bad": 2,
      "fix": [
       "have"
      ],
      "why": "grandparents — они (they) → *have* been travelling.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "В этом времени нужен have: My grandparents *have* been travelling."
       }
      ],
      "pick": {
       "4": "*travelling* — верно: в британском английском l удваиваем.",
       "3": "*been* — на месте. Ошибка в слове перед ним."
      }
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Чем ты занималась?",
   "hint": "Три части: *have / has* + *been* + глагол с *-ing*. has — для he / she / it; have — для I / you / we / they. Отрицание: *haven't / hasn't been* + V-ing. Вопрос: *Have / Has* + кто + *been* + V-ing?",
   "items": [
    {
     "names": [
      "Chloe",
      "Mum"
     ],
     "scene": "Хлоя вернулась домой поздно вечером.",
     "lines": [
      {
       "who": 1,
       "t": "Chloe, it's ten o'clock! What ___ you been doing?",
       "opts": [
        {
         "t": "have",
         "why": "Вопрос: What + *have* + you + been + doing?",
         "ok": true
        },
        {
         "t": "has",
         "why": "has — только для he / she / it. С you → *have*."
        },
        {
         "t": "did",
         "why": "В этом времени вопрос строится с have: What *have* you been doing?"
        }
       ]
      },
      {
       "who": 0,
       "t": "Sorry, Mum. Lily and I ___ for our history test.",
       "opts": [
        {
         "t": "have been revising",
         "why": "Lily and I — мы → have + been + revising.",
         "ok": true
        },
        {
         "t": "has been revising",
         "why": "Lily and I — мы (we) → *have*."
        },
        {
         "t": "have been revise",
         "why": "После been — глагол с -ing: been *revising*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And why ___ been answering your phone?",
       "opts": [
        {
         "t": "haven't you",
         "why": "Вопрос с отрицанием: why + *haven't you* + been + answering?",
         "ok": true
        },
        {
         "t": "hasn't you",
         "why": "С you → *haven't*."
        },
        {
         "t": "don't you",
         "why": "В этом времени нужен have: why *haven't you* been answering?"
        }
       ]
      },
      {
       "who": 0,
       "t": "My battery's dead. I ___ it all day.",
       "opts": [
        {
         "t": "have been using",
         "why": "I → have + been + using (e убираем).",
         "ok": true
        },
        {
         "t": "have been useing",
         "why": "Немое e на конце убираем: us*ing*."
        },
        {
         "t": "has been using",
         "why": "С I → *have*."
        }
       ]
      }
     ],
     "why": "What have you been doing? · Lily and I have been revising · Why haven't you been answering? · I have been using.",
     "retry": {
      "names": [
       "Leo",
       "Grandpa"
      ],
      "scene": "Дедушка звонит внуку Лео.",
      "lines": [
       {
        "who": 1,
        "t": "Leo! I ___ to get through to you all morning!",
        "opts": [
         {
          "t": "have been trying",
          "why": "I → have + been + trying.",
          "ok": true
         },
         {
          "t": "have trying",
          "why": "Пропущено *been*: have been trying."
         },
         {
          "t": "has been trying",
          "why": "С I → *have*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Sorry, Grandpa. I ___ my bike with Dad in the garage.",
        "opts": [
         {
          "t": "have been fixing",
          "why": "I → have + been + fixing (x не удваивается).",
          "ok": true
         },
         {
          "t": "have been fixxing",
          "why": "x никогда не удваивается: fix*ing*."
         },
         {
          "t": "has been fixing",
          "why": "С I → *have*."
         }
        ]
       },
       {
        "who": 1,
        "t": "___ your dad been teaching you how to do it?",
        "opts": [
         {
          "t": "Has",
          "why": "your dad — он → *Has* your dad been teaching…?",
          "ok": true
         },
         {
          "t": "Have",
          "why": "your dad — он (he) → *Has*."
         },
         {
          "t": "Is",
          "why": "В этом времени вопрос начинается с Has: *Has* your dad been teaching…?"
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes! We ___ on it since breakfast.",
        "opts": [
         {
          "t": "have been working",
          "why": "We → have + been + working.",
          "ok": true
         },
         {
          "t": "have been work",
          "why": "После been — глагол с -ing: been *working*."
         },
         {
          "t": "has been working",
          "why": "We — мы → *have*."
         }
        ]
       }
      ],
      "why": "I have been trying · I have been fixing · Has your dad been teaching…? · We have been working."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Три части: *have / has* + *been* + глагол с *-ing*. has — для he / she / it; have — для I / you / we / they. *-ing*: обычно просто + ing; немое e на конце убираем (make → making); короткий глагол «гласная + согласная» — согласную удваиваем (chat → chatting).",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "We've been chatting online for ages.",
       "ok": true,
       "why": "have + been + chatting. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "She has been text me all day.",
       "ok": false,
       "why": "После been нужен -ing: She has been *texting* me.",
       "brief": "Нужно texting."
      },
      {
       "s": "Have they been arguing again?",
       "ok": true,
       "why": "Have + they + been + arguing? Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "My dad have been helping me with my project.",
       "ok": false,
       "why": "dad — он → My dad *has* been helping.",
       "brief": "Нужно has."
      },
      {
       "s": "I haven't been feeling well.",
       "ok": true,
       "why": "haven't + been + feeling. Всё верно.",
       "brief": "Всё верно."
      }
     ],
     "why": "have / has + been + V-ing: has — для he / she / it, после been — всегда -ing.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "It's been raining all morning.",
        "ok": true,
        "why": "has + been + raining. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "They has been playing football.",
        "ok": false,
        "why": "they → *have*: They have been playing.",
        "brief": "Нужно have."
       },
       {
        "s": "Has your brother been sharing his room with you?",
        "ok": true,
        "why": "Has + your brother + been + sharing? Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "I've been siting here for an hour.",
        "ok": false,
        "why": "sit → si*tt*ing: I've been sitting.",
        "brief": "Нужно sitting."
       },
       {
        "s": "We haven't been going out much lately.",
        "ok": true,
        "why": "haven't + been + going. Всё верно.",
        "brief": "Всё верно."
       }
      ],
      "why": "have / has + been + V-ing: has — для he / she / it, после been — всегда -ing."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Три части: *have / has* + *been* + глагол с *-ing*. has — для he / she / it; have — для I / you / we / they.",
   "items": [
    {
     "ru": "Мы с сестрой болтаем весь вечер.",
     "words": [
      "My",
      "sister",
      "and",
      "I",
      "have",
      "been",
      "chatting",
      "all",
      "evening."
     ],
     "extra": [
      "has"
     ],
     "answer": "My sister and I have been chatting all evening.",
     "why": "My sister and I — мы → *have* been chatting.",
     "extraWhy": {
      "has": "My sister and I — мы (we) → have, не has."
     },
     "other": "Начни с My sister and I have been …",
     "retry": {
      "ru": "Сколько ты уже ждёшь?",
      "words": [
       "How",
       "long",
       "have",
       "you",
       "been",
       "waiting?"
      ],
      "extra": [
       "are"
      ],
      "answer": "How long have you been waiting?",
      "why": "How long + *have* + you + been + waiting?",
      "extraWhy": {
       "are": "В этом времени вопрос строится с have: How long have you been waiting? are лишнее."
      },
      "other": "Начни с How long have you …"
     }
    }
   ]
  }
 ]
};
