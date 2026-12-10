/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-present-perfect-experience",
 "grade": 9,
 "group": "10+",
 "module": "Module 1 · Celebrations",
 "topic": "Present Perfect",
 "title": "Present Perfect: опыт, for / since и слова-маркеры",
 "video": "10+/10+/Tense overview (Present Simple, Past Simple, Present Perfect)/video1078674295.mp4",
 "memo": {
  "rule": "Present Perfect связывает прошлое с настоящим. Здесь три случая: {g:жизненный опыт}, {g:перемены} и {g:то, что длится до сих пор}. Подсказывают время слова-маркеры: {p:ever, never, already, yet, just, for, since}.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "*Опыт*\nхоть раз в жизни",
     "I{b:'ve} {p:never} {b:been} to a carnival.\nЯ ни разу не был на карнавале.\n{b:Have} you {p:ever} {b:tried} mooncakes?\nТы когда-нибудь пробовал лунные пряники?"
    ],
    [
     "*Перемены*\nбыло — стало",
     "Our town {b:has changed} a lot.\nНаш город сильно изменился."
    ],
    [
     "*Длится до сих пор*\nknow, be, have, own",
     "We{b:'ve known} each other {p:for} ten years.\nМы знаем друг друга десять лет."
    ]
   ]
  },
  "tables": [
   {
    "title": "Слова-маркеры",
    "head": [
     "Слово",
     "Где стоит",
     "Пример"
    ],
    "rows": [
     [
      "{p:ever}\nкогда-нибудь",
      "в вопросе, перед V3",
      "Have you {p:ever} seen a parade?\nТы когда-нибудь видел парад?"
     ],
     [
      "{p:never}\nни разу",
      "перед V3",
      "I've {p:never} worn a mask.\nЯ ни разу не надевал маску."
     ],
     [
      "{p:already}\nуже",
      "перед V3",
      "We've {p:already} sent the cards.\nМы уже отправили открытки."
     ],
     [
      "{p:yet}\nещё не / уже?",
      "в конце отрицания или вопроса",
      "I haven't packed {p:yet}.\nЯ ещё не собрался."
     ],
     [
      "{p:just}\nтолько что",
      "перед V3",
      "She's {p:just} left.\nОна только что ушла."
     ],
     [
      "{p:for}\nв течение",
      "+ сколько времени",
      "{p:for} two years, {p:for} ages\nдва года, целую вечность"
     ],
     [
      "{p:since}\nс (какого момента)",
      "+ с какого момента",
      "{p:since} 2020, {p:since} May\nс 2020 года, с мая"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I know Kate since 2019.",
    "good": "I've known Kate since 2019.",
    "why": "Длится до сих пор (since) — Present Perfect."
   },
   {
    "bad": "I've known her since five years.",
    "good": "I've known her for five years.",
    "why": "Сколько времени — *for*; с какого момента — *since*."
   },
   {
    "bad": "I've ever been to Spain.",
    "good": "I've never been to Spain.",
    "why": "*ever* — в вопросах. В утверждении «ни разу» — *never*."
   }
  ],
  "remember": "{p:for} + сколько времени (for three years), {p:since} + с какого момента (since 2020). {p:ever} — в вопросе, {p:never} — в утверждении.",
  "note": "never уже значит «не»: I've never seen it — без not. yet — в конце отрицаний и вопросов: Have you finished yet? already — в утверждении, перед V3.",
  "examples": [
   {
    "en": "Have you ever been to a carnival?",
    "ru": "Ты когда-нибудь был на карнавале?"
   },
   {
    "en": "My grandparents have been married for fifty years.",
    "ru": "Мои бабушка и дедушка женаты пятьдесят лет."
   },
   {
    "en": "I've known Lucy since primary school.",
    "ru": "Я знаю Люси с начальной школы."
   },
   {
    "en": "Our little town has changed a lot.",
    "ru": "Наш городок сильно изменился."
   },
   {
    "en": "We haven't decorated the tree yet.",
    "ru": "Мы ещё не нарядили ёлку."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "ever или never?",
   "hint": "*ever* — «когда-нибудь», в вопросах. *never* — «ни разу», в утверждениях, без not.",
   "items": [
    {
     "q": "I ___ seen a real fireworks festival — I'd love to!",
     "opts": [
      {
       "t": "have never",
       "ok": true,
       "why": "«Ни разу не видел» — утверждение: *I have never seen*."
      },
      {
       "t": "have ever",
       "why": "*ever* ставят в вопросах. В утверждении «ни разу» — *never*."
      },
      {
       "t": "haven't never",
       "why": "never уже значит «не». Два отрицания в английском нельзя: *have never*."
      }
     ],
     "retry": {
      "q": "My little brother ___ flown on a plane. He's so excited about our trip!",
      "opts": [
       {
        "t": "has never",
        "ok": true,
        "why": "«Ни разу не летал» — утверждение: *has never flown*."
       },
       {
        "t": "has ever",
        "why": "*ever* ставят в вопросах. В утверждении «ни разу» — *never*."
       },
       {
        "t": "hasn't never",
        "why": "never уже значит «не». Два отрицания в английском нельзя: *has never*."
       }
      ]
     }
    },
    {
     "q": "Have you ___ tried mooncakes?",
     "opts": [
      {
       "t": "ever",
       "ok": true,
       "why": "Вопрос об опыте: *Have you ever tried…?* — «Ты когда-нибудь пробовал?»"
      },
      {
       "t": "yet",
       "why": "*yet* ставят в конец вопроса, и он про «уже сделал?», а не про опыт. Здесь нужен *ever*."
      },
      {
       "t": "since",
       "why": "*since* — «с какого-то момента», после него нужно время. Здесь опыт: *ever*."
      }
     ],
     "retry": {
      "q": "Has your family ___ celebrated Chinese New Year?",
      "opts": [
       {
        "t": "ever",
        "ok": true,
        "why": "Вопрос об опыте: *Has your family ever celebrated…?*"
       },
       {
        "t": "for",
        "why": "*for* — «в течение», после него нужен срок. Здесь опыт: *ever*."
       },
       {
        "t": "yet",
        "why": "*yet* ставят в конец вопроса, и он про «уже сделали?», а не про опыт. Здесь нужен *ever*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "for или since?",
   "say": "Разложи выражения: что ставят после for, а что — после since?",
   "hint": "*for* + сколько времени (два года, неделю). *since* + с какого момента (с 2019, с понедельника, с тех пор как…).",
   "items": [
    {
     "cols": [
      "*for*",
      "*since*"
     ],
     "cards": [
      {
       "t": "three years",
       "c": 0,
       "why": "Сколько времени — *for* three years."
      },
      {
       "t": "2019",
       "c": 1,
       "why": "С какого года — *since* 2019."
      },
      {
       "t": "last Christmas",
       "c": 1,
       "why": "С какого момента — *since* last Christmas."
      },
      {
       "t": "a long time",
       "c": 0,
       "why": "Сколько времени — *for* a long time."
      },
      {
       "t": "I was ten",
       "c": 1,
       "why": "С какого момента — *since* I was ten."
      },
      {
       "t": "two weeks",
       "c": 0,
       "why": "Сколько времени — *for* two weeks."
      },
      {
       "t": "Monday",
       "c": 1,
       "why": "С какого дня — *since* Monday."
      },
      {
       "t": "ages",
       "c": 0,
       "why": "Сколько времени — *for* ages («целую вечность»)."
      }
     ],
     "why": "for — срок (three years, two weeks, ages); since — точка отсчёта (2019, Monday, I was ten).",
     "retry": {
      "cols": [
       "*for*",
       "*since*"
      ],
      "cards": [
       {
        "t": "five minutes",
        "c": 0,
        "why": "Сколько времени — *for* five minutes."
       },
       {
        "t": "my birthday",
        "c": 1,
        "why": "С какого момента — *since* my birthday."
       },
       {
        "t": "a month",
        "c": 0,
        "why": "Сколько времени — *for* a month."
       },
       {
        "t": "2015",
        "c": 1,
        "why": "С какого года — *since* 2015."
       },
       {
        "t": "the party started",
        "c": 1,
        "why": "С какого момента — *since* the party started."
       },
       {
        "t": "ten days",
        "c": 0,
        "why": "Сколько времени — *for* ten days."
       },
       {
        "t": "last summer",
        "c": 1,
        "why": "С какого момента — *since* last summer."
       },
       {
        "t": "a few hours",
        "c": 0,
        "why": "Сколько времени — *for* a few hours."
       }
      ],
      "why": "for — срок (five minutes, a month, a few hours); since — точка отсчёта (2015, my birthday, last summer)."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол или маркер",
   "say": "Впиши глагол в Present Perfect или нужное слово-маркер. Сокращения тоже засчитаем.",
   "hint": "Длится до сих пор (for / since) — have / has + V3, даже с know, be, have. yet — в конце отрицания.",
   "items": [
    {
     "q": "Lucy and I ___ (know) each other since primary school.",
     "answers": [
      "have known",
      "'ve known"
     ],
     "why": "Знаем с начальной школы до сих пор — *have known*.",
     "wrong": [
      {
       "a": [
        "know"
       ],
       "why": "Present Simple не подходит: с since, «с тех пор до сих пор» — *have known*."
      },
      {
       "a": [
        "have knew"
       ],
       "why": "*knew* — вторая форма. Нужна третья: *known*."
      },
      {
       "a": [
        "has known"
       ],
       "why": "Lucy and I — мы (we) → *have*."
      }
     ],
     "other": "Нужно: have known.",
     "retry": {
      "q": "My cousin ___ (have) her parrot since she was seven.",
      "answers": [
       "has had",
       "'s had"
      ],
      "why": "Попугай у неё с семи лет до сих пор — *has had*.",
      "wrong": [
       {
        "a": [
         "has"
        ],
        "why": "Present Simple не подходит: с since, «с тех пор до сих пор» — *has had*."
       },
       {
        "a": [
         "has have"
        ],
        "why": "После has — третья форма: have → had → *had*."
       },
       {
        "a": [
         "have had"
        ],
        "why": "cousin — она (she) → *has*."
       }
      ],
      "other": "Нужно: has had."
     }
    },
    {
     "q": "My grandparents ___ (be) married for fifty years.",
     "answers": [
      "have been",
      "'ve been"
     ],
     "why": "Женаты пятьдесят лет и до сих пор — *have been*.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "Present Simple не подходит: с for, «столько лет до сих пор» — *have been*."
      },
      {
       "a": [
        "have be"
       ],
       "why": "Третья форма от be — *been*."
      },
      {
       "a": [
        "has been"
       ],
       "why": "grandparents — они (they) → *have*."
      }
     ],
     "other": "Нужно: have been.",
     "retry": {
      "q": "This old house ___ (belong) to our family for a hundred years.",
      "answers": [
       "has belonged",
       "'s belonged"
      ],
      "why": "Принадлежит сто лет и до сих пор — *has belonged*.",
      "wrong": [
       {
        "a": [
         "belongs"
        ],
        "why": "Present Simple не подходит: с for, «столько лет до сих пор» — *has belonged*."
       },
       {
        "a": [
         "have belonged"
        ],
        "why": "house — он один (it) → *has*."
       }
      ],
      "other": "Нужно: has belonged."
     }
    },
    {
     "q": "We haven't sent the party invitations ___.",
     "answers": [
      "yet"
     ],
     "why": "«Ещё не» в отрицании — *yet* в конце.",
     "wrong": [
      {
       "a": [
        "already"
       ],
       "why": "*already* — в утверждениях. В отрицании «ещё не» — *yet*."
      },
      {
       "a": [
        "just"
       ],
       "why": "*just* — «только что», в конце отрицания не стоит. Нужно *yet*."
      },
      {
       "a": [
        "ever"
       ],
       "why": "*ever* — «когда-нибудь», в вопросах об опыте. Здесь *yet*."
      }
     ],
     "other": "Нужно: yet.",
     "retry": {
      "q": "Mum hasn't wrapped the presents ___.",
      "answers": [
       "yet"
      ],
      "why": "«Ещё не» в отрицании — *yet* в конце.",
      "wrong": [
       {
        "a": [
         "already"
        ],
        "why": "*already* — в утверждениях. В отрицании «ещё не» — *yet*."
       },
       {
        "a": [
         "just"
        ],
        "why": "*just* — «только что», в конце отрицания не стоит. Нужно *yet*."
       },
       {
        "a": [
         "never"
        ],
        "why": "hasn't + never — два отрицания, так нельзя. Нужно *yet*."
       }
      ],
      "other": "Нужно: yet."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Ты когда-нибудь…?",
   "hint": "ever — в вопросе об опыте; never — «ни разу»; since / for — длится до сих пор; already — «уже» в утверждении; yet — в конце отрицания.",
   "items": [
    {
     "names": [
      "Sophie",
      "Jack"
     ],
     "scene": "Софи и Джек болтают о праздниках в разных странах.",
     "lines": [
      {
       "who": 1,
       "t": "Have you ___ been to a big carnival?",
       "opts": [
        {
         "t": "ever",
         "ok": true,
         "why": "Вопрос об опыте: *Have you ever been…?*"
        },
        {
         "t": "yet",
         "why": "*yet* ставят в конец, и он не про опыт. Здесь *ever*."
        },
        {
         "t": "since",
         "why": "*since* — «с какого-то момента», после него нужно время. Здесь *ever*."
        }
       ]
      },
      {
       "who": 0,
       "t": "No, I ___ been to one. But I'd love to go to Rio!",
       "opts": [
        {
         "t": "'ve never",
         "ok": true,
         "why": "«Ни разу не была» — *I've never been*."
        },
        {
         "t": "'ve ever",
         "why": "*ever* — в вопросах. В утверждении «ни разу» — *never*."
        },
        {
         "t": "haven't never",
         "why": "Два отрицания нельзя: *I've never been*."
        }
       ]
      },
      {
       "who": 1,
       "t": "My cousin ___ in Brazil since 2022.",
       "opts": [
        {
         "t": "has been",
         "ok": true,
         "why": "Она там с 2022 года до сих пор — *has been*."
        },
        {
         "t": "is",
         "why": "С since «с тех пор до сих пор» нужен Present Perfect: *has been*."
        },
        {
         "t": "has be",
         "why": "Третья форма от be — *been*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Lucky her! Has she sent you any photos?"
      },
      {
       "who": 1,
       "t": "Yes, she's ___ sent me loads!",
       "opts": [
        {
         "t": "already",
         "ok": true,
         "why": "«Уже прислала» — утверждение: *she's already sent*."
        },
        {
         "t": "yet",
         "why": "*yet* — в отрицаниях и вопросах, в конце. В утверждении «уже» — *already*."
        },
        {
         "t": "ever",
         "why": "*ever* — в вопросах об опыте. Здесь «уже» — *already*."
        }
       ]
      }
     ],
     "why": "ever — в вопросе; never — «ни разу»; has been since 2022 — длится до сих пор; already — «уже» в утверждении.",
     "retry": {
      "names": [
       "Mia",
       "Oscar"
      ],
      "scene": "Мия и Оскар говорят о Рождестве.",
      "lines": [
       {
        "who": 1,
        "t": "Have you ___ tried Christmas pudding?",
        "opts": [
         {
          "t": "ever",
          "ok": true,
          "why": "Вопрос об опыте: *Have you ever tried…?*"
         },
         {
          "t": "yet",
          "why": "*yet* ставят в конец, и он не про опыт. Здесь *ever*."
         },
         {
          "t": "for",
          "why": "*for* — «в течение», после него нужен срок. Здесь *ever*."
         }
        ]
       },
       {
        "who": 0,
        "t": "No, I ___ tasted it. Is it nice?",
        "opts": [
         {
          "t": "'ve never",
          "ok": true,
          "why": "«Ни разу не пробовала» — *I've never tasted*."
         },
         {
          "t": "'ve ever",
          "why": "*ever* — в вопросах. В утверждении «ни разу» — *never*."
         },
         {
          "t": "haven't never",
          "why": "Два отрицания нельзя: *I've never tasted*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! My gran makes one every year. She ___ the recipe for forty years.",
        "opts": [
         {
          "t": "has had",
          "ok": true,
          "why": "Рецепт у неё сорок лет до сих пор — *has had*."
         },
         {
          "t": "has",
          "why": "С for «столько лет до сих пор» нужен Present Perfect: *has had*."
         },
         {
          "t": "have had",
          "why": "She → *has*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Wow! Has she made this year's pudding?"
       },
       {
        "who": 1,
        "t": "No, she hasn't made it ___.",
        "opts": [
         {
          "t": "yet",
          "ok": true,
          "why": "«Ещё не» в отрицании — *yet* в конце."
         },
         {
          "t": "already",
          "why": "*already* — в утверждениях. В отрицании «ещё не» — *yet*."
         },
         {
          "t": "never",
          "why": "hasn't + never — два отрицания, так нельзя. Нужно *yet*."
         }
        ]
       }
      ],
      "why": "ever — в вопросе; never — «ни разу»; has had for forty years — длится до сих пор; yet — в конце отрицания."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди слова-маркеры",
   "hint": "Маркеры Present Perfect: ever, never, already, yet, just, for, since. Но for — маркер, только когда после него идёт срок.",
   "items": [
    {
     "task": "Нажми на все слова-маркеры Present Perfect (ever, never, already, yet, just, for, since).",
     "text": "Sophie has never been to a carnival. She has wanted to go for years. Her family has already bought tickets for Rio, but they haven't packed yet.",
     "ok": [
      2,
      12,
      17,
      26
     ],
     "notes": {
      "20": "*for Rio* — «в Рио», здесь for не про время. Маркер — только for + срок.",
      "1": "*has* — часть Present Perfect, но не маркер времени."
     },
     "why": "never, for years, already, yet — маркеры. for Rio — не про время.",
     "retry": {
      "task": "Нажми на все слова-маркеры Present Perfect (ever, never, already, yet, just, for, since).",
      "text": "Grandpa has owned this sweet shop since 1990. He has never closed it on a holiday. Have you ever bought sweets here? I have just bought some for my little sister.",
      "ok": [
       6,
       10,
       18,
       24
      ],
      "notes": {
       "27": "*for my little sister* — «для сестры», здесь for не про время. Маркер — только for + срок.",
       "2": "*owned* — это глагол (own — владеть), а не маркер."
      },
      "why": "since, never, ever, just — маркеры. for my sister — не про время."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи в Present Perfect",
   "say": "Прочитай и напиши одно предложение в Present Perfect. Сокращения тоже засчитаем.",
   "hint": "Длится до сих пор — have / has + V3 + for / since. Перемены — have / has + V3 (grown, become, changed).",
   "items": [
    {
     "src": "I met Kate in 2020. I still know her.",
     "task": "I … Kate since 2020.",
     "answers": [
      "I have known Kate since 2020.",
      "I've known Kate since 2020."
     ],
     "why": "Знаю с 2020 года до сих пор: *I've known* Kate since 2020.",
     "wrong": [
      {
       "a": [
        "I know Kate since 2020."
       ],
       "why": "С since Present Simple не ставят: *I've known*."
      },
      {
       "a": [
        "I have knew Kate since 2020."
       ],
       "why": "*knew* — вторая форма. Нужна третья: *known*."
      },
      {
       "a": [
        "I knew Kate since 2020."
       ],
       "why": "Это Past Simple — как будто уже не знаю. Знаю до сих пор: *I've known*."
      }
     ],
     "other": "Нужно: I have known Kate since 2020.",
     "retry": {
      "src": "We got our dog three years ago. We still have him.",
      "task": "We … our dog for three years.",
      "answers": [
       "We have had our dog for three years.",
       "We've had our dog for three years."
      ],
      "why": "Собака у нас три года и до сих пор: *We've had* our dog for three years.",
      "wrong": [
       {
        "a": [
         "We have our dog for three years."
        ],
        "why": "С for Present Simple не ставят: *We've had*."
       },
       {
        "a": [
         "We had our dog for three years."
        ],
        "why": "Это Past Simple — как будто собаки уже нет. Она до сих пор с нами: *We've had*."
       },
       {
        "a": [
         "We has had our dog for three years."
        ],
        "why": "С we — *have*."
       }
      ],
      "other": "Нужно: We have had our dog for three years."
     }
    },
    {
     "src": "My brother was short last year. Now he's tall. (grow)",
     "task": "My brother … a lot.",
     "answers": [
      "My brother has grown a lot.",
      "My brother's grown a lot."
     ],
     "why": "Перемена: был — стал. *has grown*. grow → grew → grown.",
     "wrong": [
      {
       "a": [
        "My brother has growed a lot."
       ],
       "why": "grow — неправильный глагол: grow → grew → *grown*."
      },
      {
       "a": [
        "My brother has grew a lot."
       ],
       "why": "*grew* — вторая форма. Нужна третья: *grown*."
      },
      {
       "a": [
        "My brother have grown a lot."
       ],
       "why": "brother — он (he) → *has*."
      }
     ],
     "other": "Нужно: My brother has grown a lot.",
     "retry": {
      "src": "The festival was small ten years ago. Now it's huge. (become)",
      "task": "The festival … very popular.",
      "answers": [
       "The festival has become very popular.",
       "The festival's become very popular."
      ],
      "why": "Перемена: был — стал. *has become*. become → became → become.",
      "wrong": [
       {
        "a": [
         "The festival has became very popular."
        ],
        "why": "*became* — вторая форма. Нужна третья: *become*."
       },
       {
        "a": [
         "The festival have become very popular."
        ],
        "why": "festival — он один (it) → *has*."
       },
       {
        "a": [
         "The festival has becomed very popular."
        ],
        "why": "become — неправильный глагол: become → became → *become*."
       }
      ],
      "other": "Нужно: The festival has become very popular."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "ever — в вопросе, never — в утверждении; for + срок, since + момент; already — перед V3, yet — в конце отрицания.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "We haven't decorated the tree yet.",
       "ok": true,
       "why": "yet — в конце отрицания. Всё верно.",
       "brief": "yet — в конце."
      },
      {
       "s": "I've ever been to a wedding.",
       "ok": false,
       "why": "ever — в вопросах. В утверждении: I've *been* to a wedding — или I've *never* been.",
       "brief": "ever — только в вопросе."
      },
      {
       "s": "My parents have been married for twenty years.",
       "ok": true,
       "why": "for + срок (twenty years). Всё верно.",
       "brief": "for + срок."
      },
      {
       "s": "I have known Tom since three years.",
       "ok": false,
       "why": "three years — это срок: *for* three years.",
       "brief": "Нужно for."
      },
      {
       "s": "Have you ever seen a firework display?",
       "ok": true,
       "why": "ever — в вопросе об опыте. Всё верно.",
       "brief": "ever — в вопросе."
      },
      {
       "s": "She has finished already her costume.",
       "ok": false,
       "why": "already ставят перед V3: She has *already finished* her costume.",
       "brief": "already — перед V3."
      }
     ],
     "why": "ever — вопрос, never — утверждение; for + срок, since + момент; already — перед V3, yet — в конце.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "They've never celebrated Halloween.",
        "ok": true,
        "why": "never — «ни разу», перед V3. Всё верно.",
        "brief": "never — перед V3."
       },
       {
        "s": "Has he ever been to Scotland?",
        "ok": true,
        "why": "ever — в вопросе об опыте. Всё верно.",
        "brief": "ever — в вопросе."
       },
       {
        "s": "I've had this bike since two years.",
        "ok": false,
        "why": "two years — это срок: *for* two years.",
        "brief": "Нужно for."
       },
       {
        "s": "We've lived here for 2018.",
        "ok": false,
        "why": "2018 — момент, с которого: *since* 2018.",
        "brief": "Нужно since."
       },
       {
        "s": "Mum has already made the salad.",
        "ok": true,
        "why": "already — перед V3 в утверждении. Всё верно.",
        "brief": "already — перед V3."
       },
       {
        "s": "I haven't seen the parade already.",
        "ok": false,
        "why": "В отрицании «ещё не» — *yet* в конце: I haven't seen the parade *yet*.",
        "brief": "Нужно yet."
       }
      ],
      "why": "ever — вопрос, never — утверждение; for + срок, since + момент; already — в утверждении, yet — в отрицании."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "for + срок, since + момент. В отрицании «ещё не» — yet.",
   "items": [
    {
     "s": "I've known Lily for 2018.",
     "bad": 3,
     "fix": [
      "since"
     ],
     "why": "2018 — момент, с которого: *since* 2018.",
     "wrong": [
      {
       "a": [
        "from"
       ],
       "why": "from здесь не подходит: «с какого момента до сих пор» — *since*."
      }
     ],
     "pick": {
      "1": "*known* — верно: know → knew → known."
     },
     "retry": {
      "s": "Mark has been in the school choir since two years.",
      "bad": 7,
      "fix": [
       "for"
      ],
      "why": "two years — это срок: *for* two years.",
      "wrong": [
       {
        "a": [
         "during"
        ],
        "why": "during — «во время», со сроком до сих пор не ставят. Нужно *for*."
       }
      ],
      "pick": {
       "2": "*been* — верно: be → was / were → been."
      }
     }
    },
    {
     "s": "We haven't opened our presents already.",
     "bad": 5,
     "fix": [
      "yet"
     ],
     "why": "В отрицании «ещё не» — *yet* в конце.",
     "wrong": [
      {
       "a": [
        "just"
       ],
       "why": "*just* в конце отрицания не ставят. Нужно *yet*."
      }
     ],
     "pick": {
      "1": "*haven't* — верно: we → have not."
     },
     "retry": {
      "s": "Mum hasn't cooked the turkey already.",
      "bad": 5,
      "fix": [
       "yet"
      ],
      "why": "В отрицании «ещё не» — *yet* в конце.",
      "wrong": [
       {
        "a": [
         "just"
        ],
        "why": "*just* в конце отрицания не ставят. Нужно *yet*."
       }
      ],
      "pick": {
       "1": "*hasn't* — верно: Mum → has not."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Опыт — «хоть раз в жизни» (ever, never, twice). Длится до сих пор — for / since, know, be, have.",
   "items": [
    {
     "q": "Три предложения — о жизненном опыте. Какое — о том, что длится до сих пор?",
     "cards": [
      {
       "t": "We've known Max for years.",
       "ok": true,
       "why": "Лишнее: знаем Макса много лет *и до сих пор* — это не опыт, а то, что длится."
      },
      {
       "t": "I've never flown in a plane.",
       "why": "Подходит: опыт — ни разу в жизни."
      },
      {
       "t": "Have you ever seen a parade?",
       "why": "Подходит: опыт — хоть раз в жизни."
      },
      {
       "t": "She's been to Paris twice.",
       "why": "Подходит: опыт — была два раза."
      }
     ],
     "why": "never, ever, twice — про опыт. for years с know — длится до сих пор.",
     "retry": {
      "q": "Три предложения — о том, что длится до сих пор. Какое — о жизненном опыте?",
      "cards": [
       {
        "t": "I've never eaten snails.",
        "ok": true,
        "why": "Лишнее: «ни разу в жизни» — это опыт, а не то, что длится."
       },
       {
        "t": "I've had this bike since May.",
        "why": "Подходит: велосипед у меня с мая до сих пор."
       },
       {
        "t": "They've been friends for ages.",
        "why": "Подходит: дружат давно и до сих пор."
       },
       {
        "t": "He's owned the café since 2015.",
        "why": "Подходит: кафе у него с 2015 года до сих пор."
       }
      ],
      "why": "since May, for ages, since 2015 — длится до сих пор. never — про опыт."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "ever / never — перед V3. for / since — после глагола, перед временем.",
   "items": [
    {
     "ru": "Ты когда-нибудь был на карнавале?",
     "words": [
      "Have",
      "you",
      "ever",
      "been",
      "to",
      "a",
      "carnival?"
     ],
     "extra": [
      "yet"
     ],
     "answer": "Have you ever been to a carnival?",
     "why": "Вопрос об опыте: *Have you ever been…?*",
     "extraWhy": {
      "yet": "*yet* — про «уже сделал?», а не про опыт, и стоит в конце. Здесь нужен *ever*."
     },
     "wrong": [
      {
       "a": "Have you been ever to a carnival?",
       "why": "ever стоит перед V3: *Have you ever been*."
      }
     ],
     "other": "Начни с Have you ever …",
     "retry": {
      "ru": "Я ни разу не надевал маскарадный костюм.",
      "words": [
       "I",
       "have",
       "never",
       "worn",
       "a",
       "fancy",
       "dress",
       "costume."
      ],
      "extra": [
       "ever"
      ],
      "answer": "I have never worn a fancy dress costume.",
      "why": "«Ни разу» — *have never worn*.",
      "extraWhy": {
       "ever": "*ever* — в вопросах. В утверждении «ни разу» — *never*."
      },
      "wrong": [
       {
        "a": "I never have worn a fancy dress costume.",
        "why": "never стоит после have, перед V3: *have never worn*."
       }
      ],
      "other": "Начни с I have never …"
     }
    },
    {
     "ru": "Мы знаем друг друга с детского сада.",
     "words": [
      "We",
      "have",
      "known",
      "each",
      "other",
      "since",
      "nursery",
      "school."
     ],
     "extra": [
      "for"
     ],
     "answer": "We have known each other since nursery school.",
     "why": "С какого момента — *since* nursery school; знаем до сих пор — *have known*.",
     "extraWhy": {
      "for": "*for* — «сколько времени». С какого момента — *since*."
     },
     "other": "Начни с We have known …",
     "retry": {
      "ru": "У моего дедушки эта машина уже тридцать лет.",
      "words": [
       "My",
       "grandad",
       "has",
       "had",
       "this",
       "car",
       "for",
       "thirty",
       "years."
      ],
      "extra": [
       "since"
      ],
      "answer": "My grandad has had this car for thirty years.",
      "why": "Сколько времени — *for* thirty years; машина у него до сих пор — *has had*.",
      "extraWhy": {
       "since": "*since* — «с какого момента». Сколько времени — *for*."
      },
      "other": "Начни с My grandad has had …"
     }
    }
   ]
  }
 ]
};
