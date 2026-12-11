/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-present-perfect-continuous-more",
 "grade": 10,
 "group": "10+",
 "module": "Module 1 · Strong ties",
 "topic": "Present Perfect Continuous",
 "title": "Present Perfect Continuous: снова и снова и «Кто брал мои…?!»",
 "memo": {
  "rule": "Ещё два случая Present Perfect Continuous ({g:have / has} {b:been} V{o:‑ing}): действие *повторяется снова и снова* до сих пор — и *раздражение*: кто-то всё время так делает, и это злит.",
  "table": {
   "head": [
    "",
    "Что значит",
    "Пример"
   ],
   "rows": [
    [
     "*снова\nи снова*",
     "много раз, и до сих пор",
     "Mia{g:'s} {b:been} text{o:ing} me all week.\nМия всю неделю мне пишет."
    ],
    [
     "*злюсь*",
     "кто-то всё время так делает, и это раздражает",
     "Who{g:'s} {b:been} us{o:ing} my headphones?!\nКто брал мои наушники?!"
    ],
    [
     "*сколько\nраз*",
     "не Continuous, а {g:have / has} + {p:V3}",
     "Mia{g:'s} {p:texted} me {p:ten times}.\nМия написала мне десять раз."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "He has been calling me five times today.",
    "good": "He has called me five times today.",
    "why": "Точное число раз — *have / has + V3*, без been и -ing."
   },
   {
    "bad": "My sister is taking my clothes all week!",
    "good": "My sister has been taking my clothes all week!",
    "why": "Повторяется до сих пор (all week) — *has been* + V‑ing."
   },
   {
    "bad": "Who have been eating my crisps?",
    "good": "Who has been eating my crisps?",
    "why": "После *Who* — *has*, как после he / she."
   }
  ],
  "remember": "Злюсь, что кто-то всё время так делает: *Who{g:'s} {b:been} tak{o:ing} my…?!* А если считаешь, сколько раз, — {g:have / has} + {p:V3}: I{g:'ve} {p:told} you {p:three times}!",
  "note": "Часто вместе с all day, all week, lately, again and again, every day this week.",
  "examples": [
   {
    "en": "Tom has been borrowing my notes all term.",
    "ru": "Том весь семестр берёт мои конспекты."
   },
   {
    "en": "Who's been reading my diary?!",
    "ru": "Кто читал мой дневник?!"
   },
   {
    "en": "My friends have been inviting me to parties lately.",
    "ru": "Друзья в последнее время зовут меня на вечеринки."
   },
   {
    "en": "I've called you four times today!",
    "ru": "Я звонил тебе сегодня четыре раза!"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Повторяется снова и снова до сих пор (all day, all week) — have / has been + V-ing.",
   "items": [
    {
     "q": "Why didn't you answer? ___ you all evening!",
     "opts": [
      {
       "t": "I've been calling",
       "ok": true,
       "why": "Звонил снова и снова весь вечер: *I've been calling*."
      },
      {
       "t": "I'm calling",
       "why": "*am calling* — только «прямо сейчас». Весь вечер, снова и снова — *I've been calling*."
      },
      {
       "t": "I has been calling",
       "why": "С I — *have* (I've), не has."
      }
     ],
     "retry": {
      "q": "Somebody ___ my bike without asking all week!",
      "opts": [
       {
        "t": "has been taking",
        "ok": true,
        "why": "Берёт снова и снова всю неделю, и это злит: *has been taking*."
       },
       {
        "t": "is taking",
        "why": "*is taking* — только «прямо сейчас». Всю неделю, снова и снова — *has been taking*."
       },
       {
        "t": "have been taking",
        "why": "somebody — «кто-то» (как he / she) → *has*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Снова и снова",
   "hint": "Снова и снова / злюсь — have / has been + V-ing. Сколько раз — have / has + V3.",
   "items": [
    {
     "task": "Нажми на глаголы, которые показывают: действие повторяется снова и снова (have / has been + V-ing).",
     "text": "Ugh, my brother! He has been borrowing my phone all week. He has broken my headphones twice. And who has been eating my biscuits?",
     "ok": [
      6,
      21
     ],
     "notes": {
      "13": "*has broken twice* — считаем, сколько раз: have / has + V3, это не Continuous.",
      "5": "*been* — часть формы. Нажимать нужно на глагол с -ing после него."
     },
     "why": "has been borrowing, has been eating — снова и снова. has broken twice — считаем раз.",
     "retry": {
      "task": "Нажми на глаголы, которые показывают: действие повторяется снова и снова (have / has been + V-ing).",
      "text": "My neighbours are so noisy! They have been playing loud music every night this week. They have woken me up three times. And their dog has been barking all day!",
      "ok": [
       8,
       27
      ],
      "notes": {
       "17": "*have woken me up three times* — считаем, сколько раз: have / has + V3, это не Continuous.",
       "7": "*been* — часть формы. Нажимать нужно на глагол с -ing после него."
      },
      "why": "have been playing, has been barking — снова и снова. have woken three times — считаем раз."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол в нужную форму. Сокращения тоже засчитаем.",
   "hint": "Злюсь, снова и снова — have / has been + V-ing. Сколько раз — have / has + V3.",
   "items": [
    {
     "q": "Who ___ (use) my laptop? The battery's dead!",
     "answers": [
      "has been using",
      "'s been using"
     ],
     "why": "Кто-то брал ноутбук, и это злит: Who *has been using*…? После Who — has.",
     "wrong": [
      {
       "a": [
        "have been using"
       ],
       "why": "После *Who* — *has*, как после he / she."
      },
      {
       "a": [
        "is using"
       ],
       "why": "Батарея уже села — кто-то пользовался раньше: *has been using*."
      },
      {
       "a": [
        "has been use"
       ],
       "why": "После been — глагол с -ing: *using*."
      }
     ],
     "other": "Нужно: has been using.",
     "retry": {
      "q": "Who ___ (eat) my sandwiches? There's nothing left!",
      "answers": [
       "has been eating",
       "'s been eating"
      ],
      "why": "Кто-то ел бутерброды, и это злит: Who *has been eating*…?",
      "wrong": [
       {
        "a": [
         "have been eating"
        ],
        "why": "После *Who* — *has*, как после he / she."
       },
       {
        "a": [
         "is eating"
        ],
        "why": "Уже ничего не осталось — кто-то ел раньше: *has been eating*."
       },
       {
        "a": [
         "has been eat"
        ],
        "why": "После been — глагол с -ing: *eating*."
       }
      ],
      "other": "Нужно: has been eating."
     }
    },
    {
     "q": "I ___ (tell) you three times already!",
     "answers": [
      "have told",
      "'ve told"
     ],
     "why": "Считаем, сколько раз (three times) → *have told*, без been и -ing.",
     "wrong": [
      {
       "a": [
        "have been telling"
       ],
       "why": "Точное число раз — не Continuous, а *have told*."
      },
      {
       "a": [
        "has told"
       ],
       "why": "С I — *have*, не has."
      },
      {
       "a": [
        "have telled"
       ],
       "why": "tell — неправильный глагол: tell → told → *told*."
      },
      {
       "a": [
        "told"
       ],
       "why": "С already и подсчётом «уже три раза» до сих пор — *have told*."
      }
     ],
     "other": "Нужно: have told.",
     "retry": {
      "q": "Kate ___ (phone) me five times already!",
      "answers": [
       "has phoned",
       "'s phoned"
      ],
      "why": "Считаем, сколько раз (five times) → *has phoned*, без been и -ing.",
      "wrong": [
       {
        "a": [
         "has been phoning"
        ],
        "why": "Точное число раз — не Continuous, а *has phoned*."
       },
       {
        "a": [
         "have phoned"
        ],
        "why": "Kate — она (she) → *has*."
       },
       {
        "a": [
         "phoned"
        ],
        "why": "С already и подсчётом «уже пять раз» до сих пор — *has phoned*."
       }
      ],
      "other": "Нужно: has phoned."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Опять ты!",
   "hint": "Злюсь, снова и снова — have / has been + V-ing. Сколько раз — have / has + V3.",
   "items": [
    {
     "names": [
      "Amy",
      "Jack"
     ],
     "scene": "Эми злится на младшего брата Джека.",
     "lines": [
      {
       "who": 0,
       "t": "Jack! My hoodie was on your bed. ___ it again?",
       "opts": [
        {
         "t": "Have you been wearing",
         "ok": true,
         "why": "Злюсь, что носит снова и снова: *Have you been wearing*…?"
        },
        {
         "t": "Are you wearing",
         "why": "Толстовка лежала на кровати — сейчас Джек её не носит. Злюсь, что брал снова и снова: *Have you been wearing*…?"
        },
        {
         "t": "Have you wearing",
         "why": "Без *been* нельзя: Have you *been* wearing?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Only once or twice…"
      },
      {
       "who": 0,
       "t": "Once or twice? ___ it all week!",
       "opts": [
        {
         "t": "You've been wearing",
         "ok": true,
         "why": "Всю неделю, снова и снова: *You've been wearing* it."
        },
        {
         "t": "You've been wear",
         "why": "После been — глагол с -ing: *wearing*."
        },
        {
         "t": "You're been wearing",
         "why": "are здесь не нужен: *You've been* wearing."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK, sorry. But someone ___ my chocolate too!",
       "opts": [
        {
         "t": "has been eating",
         "ok": true,
         "why": "someone (кто-то) → *has been eating*."
        },
        {
         "t": "have been eating",
         "why": "someone — «кто-то» (как he / she) → *has*."
        },
        {
         "t": "is eat",
         "why": "Нужно *has been eating*: has + been + V-ing."
        }
       ]
      },
      {
       "who": 0,
       "t": "Fine, it was me. ___ it three times this week.",
       "opts": [
        {
         "t": "I've taken",
         "ok": true,
         "why": "Считаем, сколько раз (three times) → *I've taken*."
        },
        {
         "t": "I've been taking",
         "why": "Точное число раз — не Continuous, а *I've taken*."
        }
       ]
      }
     ],
     "why": "Have you been wearing, You've been wearing, someone has been eating — злюсь; I've taken three times — считаю.",
     "retry": {
      "names": [
       "Lucy",
       "Ben"
      ],
      "scene": "Люси и Бен в летнем лагере жалуются на соседей по комнатам.",
      "lines": [
       {
        "who": 0,
        "t": "Ben, someone ___ my towel all week!",
        "opts": [
         {
          "t": "has been using",
          "ok": true,
          "why": "Всю неделю, снова и снова: someone *has been using*."
         },
         {
          "t": "is using",
          "why": "*is using* — только «прямо сейчас». Всю неделю — *has been using*."
         },
         {
          "t": "have been using",
          "why": "someone — «кто-то» (как he / she) → *has*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Not me! But Max ___ my shampoo.",
        "opts": [
         {
          "t": "has been borrowing",
          "ok": true,
          "why": "Max — он (he) → *has been borrowing*."
         },
         {
          "t": "have been borrowing",
          "why": "Max — он (he) → *has*, не have."
         },
         {
          "t": "has been borrow",
          "why": "После been — глагол с -ing: *borrowing*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Really? ___ my socks twice!",
        "opts": [
         {
          "t": "He's taken",
          "ok": true,
          "why": "Считаем, сколько раз (twice) → *He's taken*."
         },
         {
          "t": "He's been taking",
          "why": "Точное число раз — не Continuous, а *He's taken*."
         }
        ]
       },
       {
        "who": 1,
        "t": "___ he been doing that to everyone?",
        "opts": [
         {
          "t": "Has",
          "ok": true,
          "why": "he → *Has* he been doing…?"
         },
         {
          "t": "Is",
          "why": "Вопрос начинается с *Has*: Has he been doing…?"
         },
         {
          "t": "Have",
          "why": "he → *Has*, не have."
         }
        ]
       }
      ],
      "why": "has been using, has been borrowing, Has he been doing — снова и снова; He's taken twice — считаю."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Снова и снова или сколько раз?",
   "say": "Разложи предложения по столбикам.",
   "hint": "all day, all week, Who's been…? — have been V-ing. twice, three times — have + V3.",
   "items": [
    {
     "cols": [
      "снова и снова / злюсь",
      "сколько раз"
     ],
     "cards": [
      {
       "t": "She's been calling me all day.",
       "c": 0,
       "why": "all day, снова и снова → *has been calling*."
      },
      {
       "t": "Who's been taking my pens?",
       "c": 0,
       "why": "Злюсь: *Who's been taking*…?"
      },
      {
       "t": "They've been arguing all week.",
       "c": 0,
       "why": "all week, снова и снова → *have been arguing*."
      },
      {
       "t": "She's called me six times.",
       "c": 1,
       "why": "six times — считаем раз → *has called*."
      },
      {
       "t": "I've told you twice!",
       "c": 1,
       "why": "twice — считаем раз → *have told*."
      },
      {
       "t": "We've won three matches this month.",
       "c": 1,
       "why": "three matches — считаем → *have won*."
      }
     ],
     "why": "Снова и снова / злюсь — have / has been + V-ing. Сколько раз — have / has + V3.",
     "retry": {
      "cols": [
       "снова и снова / злюсь",
       "сколько раз"
      ],
      "cards": [
       {
        "t": "He's been sending me messages all evening.",
        "c": 0,
        "why": "all evening, снова и снова → *has been sending*."
       },
       {
        "t": "Who's been sitting in my chair?",
        "c": 0,
        "why": "Злюсь: *Who's been sitting*…?"
       },
       {
        "t": "You've been interrupting me all lesson!",
        "c": 0,
        "why": "all lesson, снова и снова, и это злит → *have been interrupting*."
       },
       {
        "t": "He's sent me four messages.",
        "c": 1,
        "why": "four messages — считаем → *has sent*."
       },
       {
        "t": "I've asked her three times.",
        "c": 1,
        "why": "three times — считаем раз → *have asked*."
       },
       {
        "t": "Kate has visited us twice this week.",
        "c": 1,
        "why": "twice — считаем раз → *has visited*."
       }
      ],
      "why": "Снова и снова / злюсь — have / has been + V-ing. Сколько раз — have / has + V3."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Переделай предложение, как сказано. Сокращения тоже засчитаем.",
   "hint": "all day / all week — have / has been + V-ing. five times — have / has + V3.",
   "items": [
    {
     "src": "My little brother keeps taking my things. (all week)",
     "task": "С all week: My little brother … my things all week.",
     "answers": [
      "My little brother has been taking my things all week.",
      "My little brother's been taking my things all week."
     ],
     "why": "Снова и снова всю неделю, и это злит: *has been taking*.",
     "wrong": [
      {
       "a": [
        "My little brother is taking my things all week."
       ],
       "why": "С all week (до сих пор) — не is, а *has been taking*."
      },
      {
       "a": [
        "My little brother have been taking my things all week."
       ],
       "why": "brother — он (he) → *has*."
      },
      {
       "a": [
        "My little brother has taken my things all week."
       ],
       "why": "Снова и снова (all week) — *has been taking*, а has taken — когда считаем раз."
      }
     ],
     "other": "Нужно: My little brother has been taking my things all week.",
     "retry": {
      "src": "Tom keeps calling me. (all day)",
      "task": "С all day: Tom … me all day.",
      "answers": [
       "Tom has been calling me all day.",
       "Tom's been calling me all day."
      ],
      "why": "Снова и снова весь день: *has been calling*.",
      "wrong": [
       {
        "a": [
         "Tom is calling me all day."
        ],
        "why": "С all day (до сих пор) — не is, а *has been calling*."
       },
       {
        "a": [
         "Tom have been calling me all day."
        ],
        "why": "Tom — он (he) → *has*."
       },
       {
        "a": [
         "Tom has called me all day."
        ],
        "why": "Снова и снова (all day) — *has been calling*."
       }
      ],
      "other": "Нужно: Tom has been calling me all day."
     }
    },
    {
     "src": "Lily has been texting me all morning. (five times)",
     "task": "Сколько раз: Lily … me five times.",
     "answers": [
      "Lily has texted me five times.",
      "Lily's texted me five times."
     ],
     "why": "Считаем, сколько раз → *has texted* me five times.",
     "wrong": [
      {
       "a": [
        "Lily has been texting me five times."
       ],
       "why": "Точное число раз — не Continuous, а *has texted*."
      },
      {
       "a": [
        "Lily have texted me five times."
       ],
       "why": "Lily — она (she) → *has*."
      }
     ],
     "other": "Нужно: Lily has texted me five times.",
     "retry": {
      "src": "I've been reminding you all week. (three times)",
      "task": "Сколько раз: I … you three times.",
      "answers": [
       "I have reminded you three times.",
       "I've reminded you three times."
      ],
      "why": "Считаем, сколько раз → *I've reminded* you three times.",
      "wrong": [
       {
        "a": [
         "I have been reminding you three times.",
         "I've been reminding you three times."
        ],
        "why": "Точное число раз — не Continuous, а *have reminded*."
       },
       {
        "a": [
         "I has reminded you three times."
        ],
        "why": "С I — *have*."
       }
      ],
      "other": "Нужно: I've reminded you three times."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Кто это сделал?!",
   "say": "Соедини то, что ты видишь, с сердитым вопросом.",
   "hint": "Злюсь: Who's been + V-ing …?! Подбери действие, которое оставило такой след.",
   "items": [
    {
     "pairs": [
      {
       "l": "My chocolate has disappeared.",
       "r": "Who's been eating my chocolate?",
       "why": "Шоколад пропал — кто-то его ел."
      },
      {
       "l": "My shampoo bottle is nearly empty.",
       "r": "Who's been using my shampoo?",
       "why": "Шампунь почти кончился — кто-то им пользовался."
      },
      {
       "l": "My diary is open on the desk.",
       "r": "Who's been reading my diary?",
       "why": "Дневник открыт — кто-то его читал."
      },
      {
       "l": "My bed is all messy.",
       "r": "Who's been sleeping in my bed?",
       "why": "Кровать смята — кто-то в ней спал."
      },
      {
       "l": "My bike has a flat tyre again.",
       "r": "Who's been riding my bike?",
       "why": "Колесо опять спущено — кто-то катался."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "My phone battery is dead.",
        "r": "Who's been using my phone?",
        "why": "Телефон разряжен — кто-то им пользовался."
       },
       {
        "l": "There are no biscuits left.",
        "r": "Who's been eating my biscuits?",
        "why": "Печенья не осталось — кто-то его ел."
       },
       {
        "l": "My new jumper is all stretched.",
        "r": "Who's been wearing my jumper?",
        "why": "Свитер растянут — кто-то его носил."
       },
       {
        "l": "My guitar is out of tune.",
        "r": "Who's been playing my guitar?",
        "why": "Гитара расстроена — кто-то на ней играл."
       },
       {
        "l": "My headphones are under the sofa.",
        "r": "Who's been listening to my music?",
        "why": "Наушники под диваном — кто-то слушал музыку."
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
   "hint": "Проверь have / has: после Who и с he / she / it — has, с they — have.",
   "items": [
    {
     "s": "My friends has been inviting me to parties lately.",
     "bad": 2,
     "fix": [
      "have"
     ],
     "why": "friends — они (they) → *have*: My friends *have* been inviting me.",
     "wrong": [
      {
       "a": [
        "had"
       ],
       "why": "*had* — прошедшее время. С they здесь нужно *have*."
      }
     ],
     "pick": {
      "3": "*been* — на своём месте: have *been* inviting."
     },
     "retry": {
      "s": "Who have been taking my pens?",
      "bad": 1,
      "fix": [
       "has"
      ],
      "why": "После *Who* — *has*: Who *has* been taking my pens?",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "*had* — прошедшее время. Здесь нужно *has*: Who has been taking…?"
       }
      ],
      "pick": {
       "2": "*been* — на своём месте: has *been* taking."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Снова и снова / злюсь — have / has been + V-ing. Сколько раз — have / has + V3. После Who — has.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "You've been interrupting me all day!",
       "ok": true,
       "why": "Снова и снова, и это злит: *have been interrupting*. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "She has been phoning me three times today.",
       "ok": false,
       "why": "Точное число раз → *has phoned*: She has phoned me three times today.",
       "brief": "Нужно has phoned."
      },
      {
       "s": "Who's been drinking my juice?",
       "ok": true,
       "why": "Злюсь: *Who's been drinking*…? Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "My brother is borrowing my bike all week.",
       "ok": false,
       "why": "all week, снова и снова → *has been borrowing*.",
       "brief": "Нужно has been borrowing."
      },
      {
       "s": "I've told you twice!",
       "ok": true,
       "why": "Считаем раз (twice) → *have told*. Всё верно.",
       "brief": "Всё верно."
      }
     ],
     "why": "Снова и снова — have been V-ing; сколько раз — have + V3.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "He's been complaining all week.",
        "ok": true,
        "why": "Снова и снова всю неделю: *has been complaining*. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Who have been using my laptop?",
        "ok": false,
        "why": "После *Who* — *has*: Who has been using my laptop?",
        "brief": "Нужно has."
       },
       {
        "s": "I have been asking you four times.",
        "ok": false,
        "why": "Точное число раз → *have asked*: I have asked you four times.",
        "brief": "Нужно have asked."
       },
       {
        "s": "They've been arguing again and again.",
        "ok": true,
        "why": "Снова и снова: *have been arguing*. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "We've phoned her three times.",
        "ok": true,
        "why": "Считаем раз → *have phoned*. Всё верно.",
        "brief": "Всё верно."
       }
      ],
      "why": "Снова и снова — have been V-ing; сколько раз — have + V3; Who — has."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Снова и снова — have / has been + V-ing. Сколько раз — have / has + V3.",
   "items": [
    {
     "q": "Три фразы — о том, что повторяется снова и снова. Какая считает, сколько раз?",
     "cards": [
      {
       "t": "I've asked you twice.",
       "ok": true,
       "why": "Лишнее: *twice* — считаем раз, поэтому have + V3 (asked)."
      },
      {
       "t": "She's been calling all day.",
       "why": "Подходит: звонит снова и снова весь день."
      },
      {
       "t": "He's been borrowing my pens.",
       "why": "Подходит: берёт ручки снова и снова."
      },
      {
       "t": "They've been arguing lately.",
       "why": "Подходит: в последнее время всё время спорят."
      }
     ],
     "why": "has been calling, has been borrowing, have been arguing — снова и снова. have asked twice — сколько раз.",
     "retry": {
      "q": "Три фразы — о том, что повторяется снова и снова. Какая считает, сколько раз?",
      "cards": [
       {
        "t": "I've sent you three messages.",
        "ok": true,
        "why": "Лишнее: *three messages* — считаем, поэтому have + V3 (sent)."
       },
       {
        "t": "You've been ignoring me all week.",
        "why": "Подходит: всю неделю снова и снова меня не замечаешь."
       },
       {
        "t": "Who's been using my comb?",
        "why": "Подходит: злюсь — кто-то брал расчёску."
       },
       {
        "t": "Mum's been working late lately.",
        "why": "Подходит: в последнее время мама снова и снова задерживается на работе."
       }
      ],
      "why": "have been ignoring, has been using, has been working — снова и снова. have sent three messages — сколько."
     }
    }
   ]
  }
 ]
};
