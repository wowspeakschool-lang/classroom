/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-imperative-uses",
 "grade": 5,
 "group": "10+",
 "module": "Module 4 · Family ties",
 "topic": "Imperative",
 "title": "Imperative: приказ, инструкция, угощение, просьба",
 "memo": {
  "rule": "Фраза, которая *начинается с глагола* (Sit down! Have some cake.), — это *imperative* (повелительное наклонение). Её говорят собеседнику, одному или многим. С ней можно приказать, объяснить, угостить или вежливо попросить.",
  "table": {
   "head": [
    "Зачем",
    "Пример"
   ],
   "rows": [
    [
     "*Приказать*",
     "{b:Be} quiet!\nТише!\n{b:Go} to bed!\nИди спать!"
    ],
    [
     "*Инструкция*\n(что делать)",
     "{b:Press} the button on the left.\nНажми кнопку слева."
    ],
    [
     "*Угостить*",
     "{b:Have} some orange juice.\nВыпей апельсинового сока."
    ],
    [
     "*Попросить вежливо*",
     "{g:Please} {b:open} the window.\n{b:Open} the window, {g:please}.\nОткрой окно, пожалуйста."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "To open the door.",
    "good": "Open the door.",
    "why": "Глагол без to."
   },
   {
    "bad": "Has some cake, Granny!",
    "good": "Have some cake, Granny!",
    "why": "Глагол всегда в простой форме — без -s."
   },
   {
    "bad": "Is quiet!",
    "good": "Be quiet!",
    "why": "С quiet, careful — глагол *Be*, а не is / are."
   }
  ],
  "remember": "*please* делает приказ вежливой просьбой. Ставь его в начало (Please sit down.) или в конец (Sit down, please.).",
  "note": "Форма одна для одного и для многих: Sit down, Tom! / Sit down, children!",
  "examples": [
   {
    "en": "Be quiet, please! The baby is sleeping.",
    "ru": "Тише, пожалуйста! Малыш спит."
   },
   {
    "en": "Press the button on the left.",
    "ru": "Нажми кнопку слева."
   },
   {
    "en": "Have some cake, Granny!",
    "ru": "Бабушка, угощайся тортом!"
   },
   {
    "en": "Please sit down.",
    "ru": "Садитесь, пожалуйста."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Зачем это сказали?",
   "say": "Прочитай фразу и реши, что делает говорящий.",
   "hint": "Приказ — «сделай это сейчас» (Be quiet!). Инструкция — как что-то сделать, шаг за шагом (Press the button). Угощение — Have some… Вежливая просьба — с please.",
   "items": [
    {
     "q": "Бабушка: «Have some more pizza, Tom!» Бабушка…",
     "opts": [
      {
       "t": "угощает",
       "ok": true,
       "why": "*Have some…* — так угощают: «Возьми ещё пиццы!»"
      },
      {
       "t": "приказывает",
       "why": "Have some… — так угощают: «Возьми ещё пиццы!» Приказ — это Be quiet!, Go to bed!"
      },
      {
       "t": "объясняет, как что-то сделать",
       "why": "Инструкция объясняет шаги (Press the button). А Have some more pizza — угощение."
      }
     ],
     "retry": {
      "q": "Мама: «Have a biscuit, Kate!» Мама…",
      "opts": [
       {
        "t": "угощает",
        "ok": true,
        "why": "*Have a…* — так угощают: «Возьми печенье!»"
       },
       {
        "t": "приказывает",
        "why": "Have a… — так угощают: «Возьми печенье!» Приказ — это Be quiet!, Go to bed!"
       },
       {
        "t": "объясняет, как что-то сделать",
        "why": "Инструкция объясняет шаги (Mix the eggs). А Have a biscuit — угощение."
       }
      ]
     }
    },
    {
     "q": "Прохожий: «Turn left at the bank and go straight on.» Прохожий…",
     "opts": [
      {
       "t": "объясняет дорогу (инструкция)",
       "ok": true,
       "why": "Шаги «поверни налево, иди прямо» — это *инструкция*."
      },
      {
       "t": "угощает",
       "why": "Угощают словами Have some… А здесь — шаги: повернуть, идти прямо. Это инструкция."
      },
      {
       "t": "вежливо просит",
       "why": "В вежливой просьбе есть please. Здесь объясняют, как дойти, — это инструкция."
      }
     ],
     "retry": {
      "q": "Папа: «Press the green button and wait.» Папа…",
      "opts": [
       {
        "t": "объясняет, что делать (инструкция)",
        "ok": true,
        "why": "Шаги «нажми, подожди» — это *инструкция*."
       },
       {
        "t": "угощает",
        "why": "Угощают словами Have some… А здесь — шаги: нажми, подожди. Это инструкция."
       },
       {
        "t": "вежливо просит",
        "why": "В вежливой просьбе есть please. Здесь объясняют, как пользоваться прибором, — это инструкция."
       }
      ]
     }
    },
    {
     "q": "Учитель: «Be quiet, children!» Учитель…",
     "opts": [
      {
       "t": "приказывает",
       "ok": true,
       "why": "*Be quiet!* — «Тише!» Это приказ."
      },
      {
       "t": "угощает",
       "why": "Угощают словами Have some… А Be quiet! — «Тише!» — это приказ."
      },
      {
       "t": "объясняет, как что-то сделать",
       "why": "Инструкция объясняет шаги. Be quiet! — короткий приказ: «Тише!»"
      }
     ],
     "retry": {
      "q": "Папа: «Go to your room now!» Папа…",
      "opts": [
       {
        "t": "приказывает",
        "ok": true,
        "why": "*Go to your room now!* — «Иди к себе в комнату!» Это приказ."
       },
       {
        "t": "угощает",
        "why": "Угощают словами Have some… А Go to your room now! — «Иди к себе в комнату!» — приказ."
       },
       {
        "t": "объясняет, как что-то сделать",
        "why": "Инструкция объясняет шаги. Go to your room now! — короткий приказ."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Кто что говорит?",
   "say": "Соедини ситуацию и фразу.",
   "hint": "Приказ — «сделай это сейчас» (Be quiet!). Инструкция — как что-то сделать, шаг за шагом (Press the button). Угощение — Have some… Вежливая просьба — с please.",
   "items": [
    {
     "pairs": [
      {
       "l": "Учитель хочет тишины.",
       "r": "Be quiet, everyone!",
       "why": "Приказ: «Тише все!»"
      },
      {
       "l": "Бабушка угощает тортом.",
       "r": "Have some cake, dear.",
       "why": "Угощение: Have some…"
      },
      {
       "l": "Папа объясняет, как включить компьютер.",
       "r": "Press the button on the left.",
       "why": "Инструкция: что нажать."
      },
      {
       "l": "Ты вежливо просишь сестру закрыть окно.",
       "r": "Close the window, please.",
       "why": "Вежливая просьба — с please."
      },
      {
       "l": "Мама велит сыну идти спать.",
       "r": "Go to bed now!",
       "why": "Приказ: «Иди спать!»"
      },
      {
       "l": "Друг объясняет дорогу до парка.",
       "r": "Turn right at the bank.",
       "why": "Инструкция: куда повернуть."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Тренер велит команде встать.",
        "r": "Stand up, everyone!",
        "why": "Приказ: «Все встали!»"
       },
       {
        "l": "Мама угощает гостя соком.",
        "r": "Have some orange juice.",
        "why": "Угощение: Have some…"
       },
       {
        "l": "В рецепте написано, что сделать с яйцами.",
        "r": "Mix the eggs and the sugar.",
        "why": "Инструкция: шаг рецепта."
       },
       {
        "l": "Ты вежливо просишь друга помочь.",
        "r": "Help me, please.",
        "why": "Вежливая просьба — с please."
       },
       {
        "l": "Учитель велит открыть учебники.",
        "r": "Open your books!",
        "why": "Приказ учителя."
       },
       {
        "l": "Прохожий объясняет, как доехать до вокзала.",
        "r": "Take the bus number 5.",
        "why": "Инструкция: на чём ехать."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол из скобок в начало фразы.",
   "hint": "Фраза начинается с глагола в простой форме — без to, без -s: *Sit*, *Have*, *Press*, *Be*. Вежливо — с *please* в начале или в конце.",
   "items": [
    {
     "q": "___ quiet, please! The baby is sleeping. (be)",
     "answers": [
      "Be"
     ],
     "why": "С quiet — глагол *Be*: Be quiet! — Тише!",
     "wrong": [
      {
       "a": [
        "Is",
        "Are"
       ],
       "why": "is / are здесь не подходят. Просим «будь тихим» — *Be quiet*."
      },
      {
       "a": [
        "To be"
       ],
       "why": "Без to: *Be quiet*."
      }
     ],
     "other": "Нужен глагол из скобок в простой форме.",
     "retry": {
      "q": "___ careful! The road is very busy. (be)",
      "answers": [
       "Be"
      ],
      "why": "С careful — глагол *Be*: Be careful! — Осторожно!",
      "wrong": [
       {
        "a": [
         "Is",
         "Are"
        ],
        "why": "is / are здесь не подходят. Просим «будь осторожен» — *Be careful*."
       },
       {
        "a": [
         "To be"
        ],
        "why": "Без to: *Be careful*."
       }
      ],
      "other": "Нужен глагол из скобок в простой форме."
     }
    },
    {
     "q": "Here you are, Grandpa. ___ some tea. (have)",
     "answers": [
      "Have"
     ],
     "why": "Угощаем: *Have some tea.* — Выпей чаю.",
     "wrong": [
      {
       "a": [
        "Has"
       ],
       "why": "Глагол в простой форме, без -s: *Have*."
      },
      {
       "a": [
        "To have",
        "Having"
       ],
       "why": "Фраза начинается с простой формы глагола: *Have*."
      }
     ],
     "other": "Угощаем — Have some…",
     "retry": {
      "q": "You look hungry. ___ a sandwich! (have)",
      "answers": [
       "Have"
      ],
      "why": "Угощаем: *Have a sandwich!* — Съешь бутерброд!",
      "wrong": [
       {
        "a": [
         "Has"
        ],
        "why": "Глагол в простой форме, без -s: *Have*."
       },
       {
        "a": [
         "To have",
         "Having"
        ],
        "why": "Фраза начинается с простой формы глагола: *Have*."
       }
      ],
      "other": "Угощаем — Have a…"
     }
    },
    {
     "q": "___ the button on the left and wait. (press)",
     "answers": [
      "Press"
     ],
     "why": "Инструкция: *Press the button…* — Нажми кнопку…",
     "wrong": [
      {
       "a": [
        "Presses"
       ],
       "why": "Без -s: *Press*."
      },
      {
       "a": [
        "To press",
        "Pressing"
       ],
       "why": "Фраза начинается с простой формы глагола: *Press*."
      }
     ],
     "other": "Нужен глагол из скобок в простой форме.",
     "retry": {
      "q": "___ the eggs and the milk. (mix)",
      "answers": [
       "Mix"
      ],
      "why": "Инструкция в рецепте: *Mix the eggs…* — Смешай яйца…",
      "wrong": [
       {
        "a": [
         "Mixes"
        ],
        "why": "Без -es: *Mix*."
       },
       {
        "a": [
         "To mix",
         "Mixing"
        ],
        "why": "Фраза начинается с простой формы глагола: *Mix*."
       }
      ],
      "other": "Нужен глагол из скобок в простой форме."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Бабушка в гостях",
   "say": "Выбери вариант в каждой реплике с пропуском.",
   "hint": "Фраза начинается с глагола в простой форме — без to, без -s: *Sit*, *Have*, *Press*, *Be*. Вежливо — с *please* в начале или в конце.",
   "items": [
    {
     "names": [
      "Tom",
      "Granny"
     ],
     "scene": "К Тому в гости пришла бабушка.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Granny! Come in and ___ down, please.",
       "opts": [
        {
         "t": "sit",
         "why": "Вежливая просьба: *sit down, please* — глагол в простой форме.",
         "ok": true
        },
        {
         "t": "sits",
         "why": "Без -s: *sit down*."
        },
        {
         "t": "to sit",
         "why": "Без to: *sit down*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Thank you, dear. What a nice room!"
      },
      {
       "who": 0,
       "t": "___ some cake. Mum made it this morning.",
       "opts": [
        {
         "t": "Have",
         "why": "Угощение: *Have some cake.*",
         "ok": true
        },
        {
         "t": "Has",
         "why": "Без -s: *Have some cake.*"
        },
        {
         "t": "You have",
         "why": "You have some cake — «у тебя есть торт». Угощаем — с глагола: *Have some cake.*"
        }
       ]
      },
      {
       "who": 1,
       "t": "Mmm, it's lovely! Tom, ___ me the milk, please.",
       "opts": [
        {
         "t": "pass",
         "why": "Вежливая просьба: *pass me the milk, please* — передай молоко.",
         "ok": true
        },
        {
         "t": "passes",
         "why": "Без -es: *pass*."
        },
        {
         "t": "to pass",
         "why": "Без to: *pass*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Here you are. Do you want to see my photos? ___ at the screen.",
       "opts": [
        {
         "t": "Look",
         "why": "Инструкция: *Look at the screen.* — Смотри на экран.",
         "ok": true
        },
        {
         "t": "Looks",
         "why": "Без -s: *Look*."
        },
        {
         "t": "To look",
         "why": "Без to: *Look*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh, how nice! Is this you?"
      }
     ],
     "why": "Просьба, угощение, инструкция — все начинаются с глагола в простой форме: sit, Have, pass, Look.",
     "retry": {
      "names": [
       "Kate",
       "Mum"
      ],
      "scene": "Кейт с мамой пекут блины.",
      "lines": [
       {
        "who": 1,
        "t": "First, ___ your hands, Kate.",
        "opts": [
         {
          "t": "wash",
          "why": "Инструкция: *wash your hands* — помой руки.",
          "ok": true
         },
         {
          "t": "washes",
          "why": "Без -es: *wash*."
         },
         {
          "t": "to wash",
          "why": "Без to: *wash*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. What now?"
       },
       {
        "who": 1,
        "t": "___ the eggs and the milk.",
        "opts": [
         {
          "t": "Mix",
          "why": "Инструкция: *Mix the eggs and the milk.*",
          "ok": true
         },
         {
          "t": "Mixes",
          "why": "Без -es: *Mix*."
         },
         {
          "t": "To mix",
          "why": "Без to: *Mix*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Done! What next?"
       },
       {
        "who": 1,
        "t": "Now fry the pancakes. But ___ careful, the pan is very hot!",
        "opts": [
         {
          "t": "be",
          "why": "Предупреждение-приказ: *be careful* — осторожно!",
          "ok": true
         },
         {
          "t": "is",
          "why": "Нужна простая форма глагола: *be careful*."
         },
         {
          "t": "are",
          "why": "Нужна простая форма глагола: *be careful*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Mum, ___ me the plate, please.",
        "opts": [
         {
          "t": "pass",
          "why": "Вежливая просьба: *pass me the plate, please*.",
          "ok": true
         },
         {
          "t": "passes",
          "why": "Без -es: *pass*."
         },
         {
          "t": "to pass",
          "why": "Без to: *pass*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Here you are. ___ the first pancake!",
        "opts": [
         {
          "t": "Have",
          "why": "Угощение: *Have the first pancake!* — Попробуй первый блин!",
          "ok": true
         },
         {
          "t": "Has",
          "why": "Без -s: *Have*."
         },
         {
          "t": "Having",
          "why": "Фраза начинается с простой формы глагола: *Have*."
         }
        ]
       }
      ],
      "why": "Инструкция, приказ, просьба, угощение — все начинаются с глагола в простой форме: wash, Mix, be, pass, Have."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери фразу",
   "hint": "Начинай с глагола. please — в начале или в конце.",
   "items": [
    {
     "ru": "Садитесь, пожалуйста.",
     "words": [
      "please",
      "sit",
      "down"
     ],
     "extra": [
      "to"
     ],
     "answer": "Please sit down.",
     "alt": [
      "Sit down please."
     ],
     "why": "*Please sit down.* Можно и Sit down, please.",
     "wrong": [
      {
       "a": "down sit please",
       "why": "Сначала глагол sit, потом down: *sit down*."
      }
     ],
     "extraWhy": {
      "to": "Без to: *Please sit down.*"
     },
     "other": "Глагол sit + down; please — в начале или в конце.",
     "retry": {
      "ru": "Закрой дверь, пожалуйста.",
      "words": [
       "please",
       "close",
       "the",
       "door"
      ],
      "extra": [
       "to"
      ],
      "answer": "Please close the door.",
      "alt": [
       "Close the door please."
      ],
      "why": "*Please close the door.* Можно и Close the door, please.",
      "wrong": [
       {
        "a": "the door close please",
        "why": "Сначала глагол close, потом что закрыть: *close the door*."
       }
      ],
      "extraWhy": {
       "to": "Без to: *Please close the door.*"
      },
      "other": "Глагол close + the door; please — в начале или в конце."
     }
    },
    {
     "ru": "Выпей апельсинового сока.",
     "words": [
      "have",
      "some",
      "orange",
      "juice"
     ],
     "extra": [
      "has"
     ],
     "answer": "Have some orange juice.",
     "why": "Угощение: *Have some orange juice.*",
     "wrong": [
      {
       "a": "some orange juice have",
       "why": "Глагол — в начале: *Have some orange juice.*"
      }
     ],
     "extraWhy": {
      "has": "Без -s: *Have*."
     },
     "other": "Начни с глагола Have.",
     "retry": {
      "ru": "Возьми ещё торта.",
      "words": [
       "have",
       "some",
       "more",
       "cake"
      ],
      "extra": [
       "has"
      ],
      "answer": "Have some more cake.",
      "why": "Угощение: *Have some more cake.*",
      "wrong": [
       {
        "a": "some more cake have",
        "why": "Глагол — в начале: *Have some more cake.*"
       }
      ],
      "extraWhy": {
       "has": "Без -s: *Have*."
      },
      "other": "Начни с глагола Have."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-английски",
   "say": "Напиши фразу целиком.",
   "hint": "Фраза начинается с глагола в простой форме — без to, без -s: *Sit*, *Have*, *Press*, *Be*. Вежливо — с *please* в начале или в конце.",
   "items": [
    {
     "src": "Close the door.",
     "task": "Попроси вежливо — добавь please.",
     "answers": [
      "Close the door, please.",
      "Please close the door."
     ],
     "why": "*please* — в конце или в начале.",
     "wrong": [
      {
       "a": [
        "Closes the door, please.",
        "Please closes the door."
       ],
       "why": "Глагол без -s: *close*."
      }
     ],
     "other": "Оставь фразу и добавь please в начало или в конец.",
     "retry": {
      "src": "Open the window.",
      "task": "Попроси вежливо — добавь please.",
      "answers": [
       "Open the window, please.",
       "Please open the window."
      ],
      "why": "*please* — в конце или в начале.",
      "wrong": [
       {
        "a": [
         "Opens the window, please.",
         "Please opens the window."
        ],
        "why": "Глагол без -s: *open*."
       }
      ],
      "other": "Оставь фразу и добавь please в начало или в конец."
     }
    },
    {
     "src": "Угощайся тортом!",
     "task": "Угости друга по-английски (торт — cake).",
     "answers": [
      "Have some cake!",
      "Have some cake, please!",
      "Have a piece of cake!"
     ],
     "why": "Угощаем: *Have some cake!*",
     "wrong": [
      {
       "a": [
        "You have some cake!",
        "You have some cake."
       ],
       "why": "You have… — «у тебя есть торт». Угощаем — начинаем с глагола: *Have some cake!*"
      },
      {
       "a": [
        "Has some cake!"
       ],
       "why": "Глагол без -s: *Have*."
      }
     ],
     "other": "Угощают словами Have some…",
     "retry": {
      "src": "Выпей сока!",
      "task": "Угости друга по-английски (сок — juice).",
      "answers": [
       "Have some juice!",
       "Have some juice, please!"
      ],
      "why": "Угощаем: *Have some juice!*",
      "wrong": [
       {
        "a": [
         "You have some juice!",
         "You have some juice."
        ],
        "why": "You have… — «у тебя есть сок». Угощаем — начинаем с глагола: *Have some juice!*"
       },
       {
        "a": [
         "Has some juice!"
        ],
        "why": "Глагол без -s: *Have*."
       }
      ],
      "other": "Угощают словами Have some…"
     }
    },
    {
     "src": "Нажми красную кнопку.",
     "task": "Скажи по-английски (нажать — press).",
     "answers": [
      "Press the red button."
     ],
     "why": "Инструкция: *Press the red button.*",
     "wrong": [
      {
       "a": [
        "You press the red button."
       ],
       "why": "You press… — «ты нажимаешь». Инструкция начинается с глагола: *Press the red button.*"
      },
      {
       "a": [
        "To press the red button."
       ],
       "why": "Без to: *Press the red button.*"
      }
     ],
     "other": "Начни с глагола Press.",
     "retry": {
      "src": "Поверни налево у парка.",
      "task": "Скажи по-английски (повернуть налево — turn left).",
      "answers": [
       "Turn left at the park."
      ],
      "why": "Инструкция: *Turn left at the park.*",
      "wrong": [
       {
        "a": [
         "You turn left at the park."
        ],
        "why": "You turn… — «ты поворачиваешь». Инструкция начинается с глагола: *Turn left at the park.*"
       },
       {
        "a": [
         "To turn left at the park."
        ],
        "why": "Без to: *Turn left at the park.*"
       }
      ],
      "other": "Начни с глагола Turn."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди глаголы-команды",
   "hint": "Ищи глагол в начале просьбы или угощения. please — не глагол.",
   "items": [
    {
     "task": "Нажми на все глаголы, с которых начинается просьба, приглашение или угощение.",
     "text": "Hello, Granny! Come in, please. Sit down and have some tea. Mum is in the kitchen.",
     "ok": [
      2,
      5,
      8
     ],
     "notes": {
      "2": "*Come in* — «заходи», приглашение.",
      "5": "*Sit down* — «садись», просьба.",
      "8": "*have some tea* — угощение.",
      "4": "*please* — вежливое слово, не глагол.",
      "12": "*is* — Mum is in the kitchen: мама на кухне. Это не просьба."
     },
     "why": "Come in, Sit down, have some tea — фразы начинаются с глагола. Mum is… — обычное предложение.",
     "retry": {
      "task": "Нажми на все глаголы, с которых начинается указание учителя.",
      "text": "Good morning, class! Open your books, please. Look at the picture and read the text. The new words are on the board.",
      "ok": [
       3,
       7,
       12
      ],
      "notes": {
       "3": "*Open your books* — открой учебник.",
       "7": "*Look at the picture* — посмотри на картинку.",
       "12": "*read the text* — прочитай текст.",
       "6": "*please* — вежливое слово, не глагол.",
       "18": "*are* — The new words are on the board: слова на доске. Это не указание."
      },
      "why": "Open, Look, read — указания учителя. The new words are… — обычное предложение."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Фраза начинается с глагола в простой форме — без to, без -s: *Sit*, *Have*, *Press*, *Be*. Вежливо — с *please* в начале или в конце.",
   "items": [
    {
     "q": "Правильно ли составлена фраза?",
     "rows": [
      {
       "s": "Please sit down.",
       "ok": true,
       "why": "Верно: please в начале.",
       "brief": "please — в начале."
      },
      {
       "s": "Has some cake, Granny!",
       "ok": false,
       "why": "Глагол без -s: *Have some cake, Granny!*",
       "brief": "нужно Have."
      },
      {
       "s": "Sit down, please.",
       "ok": true,
       "why": "Верно: please в конце.",
       "brief": "please — в конце."
      },
      {
       "s": "Is careful!",
       "ok": false,
       "why": "С careful — *Be careful!*",
       "brief": "нужно Be."
      },
      {
       "s": "Be quiet, children!",
       "ok": true,
       "why": "Верно: Be quiet! — Тише!",
       "brief": "Be quiet — тише."
      },
      {
       "s": "To press the button on the left.",
       "ok": false,
       "why": "Без to: *Press the button on the left.*",
       "brief": "без to."
      }
     ],
     "retry": {
      "q": "Правильно ли составлена фраза?",
      "rows": [
       {
        "s": "Close the window, please.",
        "ok": true,
        "why": "Верно: please в конце.",
        "brief": "please — в конце."
       },
       {
        "s": "Are quiet, please!",
        "ok": false,
        "why": "С quiet — *Be quiet, please!*",
        "brief": "нужно Be."
       },
       {
        "s": "Have some more tea, Grandpa.",
        "ok": true,
        "why": "Верно: угощение Have some…",
        "brief": "Have some — угощение."
       },
       {
        "s": "Mixes the eggs and the milk.",
        "ok": false,
        "why": "Глагол без -es: *Mix the eggs and the milk.*",
        "brief": "нужно Mix."
       },
       {
        "s": "Please open your books.",
        "ok": true,
        "why": "Верно: please в начале.",
        "brief": "please — в начале."
       },
       {
        "s": "To turn left at the bank.",
        "ok": false,
        "why": "Без to: *Turn left at the bank.*",
        "brief": "без to."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Приказ — «сделай это сейчас» (Be quiet!). Инструкция — как что-то сделать, шаг за шагом (Press the button). Угощение — Have some… Вежливая просьба — с please.",
   "items": [
    {
     "q": "Три фразы — угощение. Какая лишняя?",
     "cards": [
      {
       "t": "Have some juice.",
       "why": "Угощение: «Выпей сока». Подходит."
      },
      {
       "t": "Have a biscuit.",
       "why": "Угощение: «Возьми печенье». Подходит."
      },
      {
       "t": "Have some more pizza.",
       "why": "Угощение: «Возьми ещё пиццы». Подходит."
      },
      {
       "t": "Close the window, please.",
       "why": "Это вежливая просьба: «Закрой окно, пожалуйста». Не угощение.",
       "ok": true
      }
     ],
     "why": "Угощают словами Have some… / Have a…",
     "retry": {
      "q": "Три фразы — инструкция: что делать, шаг за шагом. Какая лишняя?",
      "cards": [
       {
        "t": "Press the green button.",
        "why": "Инструкция: что нажать. Подходит."
       },
       {
        "t": "Mix the eggs and the milk.",
        "why": "Инструкция из рецепта. Подходит."
       },
       {
        "t": "Turn left at the park.",
        "why": "Инструкция: как пройти. Подходит."
       },
       {
        "t": "Have some cake!",
        "why": "Это угощение: «Возьми торта!» Не инструкция.",
        "ok": true
       }
      ],
      "why": "Инструкция объясняет, что делать: нажать, смешать, повернуть. Have some… — угощение."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "hint": "Фраза начинается с глагола в простой форме — без to, без -s: *Sit*, *Have*, *Press*, *Be*. Вежливо — с *please* в начале или в конце.",
   "items": [
    {
     "s": "Please opens the window.",
     "bad": 1,
     "fix": [
      "open"
     ],
     "opts": [
      "open",
      "to open",
      "opening"
     ],
     "why": "Глагол в простой форме: *Please open the window.*",
     "wrong": [
      {
       "a": [
        "to open"
       ],
       "why": "Без to: *open*."
      },
      {
       "a": [
        "opening"
       ],
       "why": "Нужна простая форма: *open*."
      }
     ],
     "pick": {
      "0": "*Please* — верно: вежливое слово в начале."
     },
     "retry": {
      "s": "Sits down, please.",
      "bad": 0,
      "fix": [
       "Sit"
      ],
      "opts": [
       "Sit",
       "To sit",
       "Sitting"
      ],
      "why": "Глагол в простой форме: *Sit down, please.*",
      "wrong": [
       {
        "a": [
         "To sit"
        ],
        "why": "Без to: *Sit*."
       },
       {
        "a": [
         "Sitting"
        ],
        "why": "Нужна простая форма: *Sit*."
       }
      ],
      "pick": {
       "2": "*please* — верно: вежливое слово в конце."
      }
     }
    },
    {
     "s": "Is careful! The dog is angry.",
     "bad": 0,
     "fix": [
      "Be"
     ],
     "opts": [
      "Be",
      "Are",
      "Being"
     ],
     "why": "Предупреждение: *Be careful!* — Осторожно!",
     "wrong": [
      {
       "a": [
        "Are"
       ],
       "why": "are здесь не подходит: *Be careful!*"
      },
      {
       "a": [
        "Being"
       ],
       "why": "Нужна простая форма: *Be careful!*"
      }
     ],
     "pick": {
      "4": "Здесь *is* верно: The dog is angry — собака злая. Ошибка в первой фразе."
     },
     "retry": {
      "s": "Has some more soup, Dad.",
      "bad": 0,
      "fix": [
       "Have"
      ],
      "opts": [
       "Have",
       "Having",
       "To have"
      ],
      "why": "Угощение: *Have some more soup, Dad.*",
      "wrong": [
       {
        "a": [
         "Having"
        ],
        "why": "Нужна простая форма: *Have*."
       },
       {
        "a": [
         "To have"
        ],
        "why": "Без to: *Have*."
       }
      ],
      "pick": {
       "1": "*some* — верно: Have some more soup."
      }
     }
    }
   ]
  }
 ]
};
