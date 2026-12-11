/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-to-infinitive-phrases",
 "grade": 9,
 "group": "10+",
 "module": "Module 2 · Life & Living",
 "topic": "Infinitive / -ing form",
 "title": "Вопросительное слово + to: what to do, how to get",
 "memo": {
  "rule": "После вопросительного слова (*what, how, where, when, who, which*) можно сразу поставить {b:to} + V: «что делать», «как сделать», «куда пойти». А ещё есть готовые фразы с *to*, которыми начинают мысль: *to be honest, to tell you the truth, to begin with, to sum up*.",
  "table": {
   "head": [
    "Слово",
    "Пример"
   ],
   "rows": [
    [
     "{p:what} + {b:to} V\nчто",
     "I don't know {p:what} {b:to do}.\nЯ не знаю, что делать."
    ],
    [
     "{p:how} + {b:to} V\nкак",
     "Show me {p:how} {b:to use} it.\nПокажи, как этим пользоваться."
    ],
    [
     "{p:where} + {b:to} V\nгде, куда",
     "We can't decide {p:where} {b:to put} the sofa.\nНе можем решить, куда поставить диван."
    ],
    [
     "{p:when} + {b:to} V\nкогда",
     "She asked me {p:when} {b:to come}.\nОна спросила, когда ей прийти."
    ],
    [
     "{p:who} + {b:to} V\nкого, кому",
     "I didn't know {p:who} {b:to ask}.\nЯ не знал, кого спросить."
    ],
    [
     "{p:which} + сущ. + {b:to} V\nкакой",
     "I'm not sure {p:which} flat {b:to rent}.\nНе знаю, какую квартиру снять."
    ]
   ]
  },
  "tables": [
   {
    "title": "Готовые фразы (в начале, после них — запятая)",
    "head": [
     "Фраза",
     "По-русски"
    ],
    "rows": [
     [
      "{b:To be honest}, …",
      "Честно говоря, …"
     ],
     [
      "{b:To tell you the truth}, …",
      "По правде говоря, …"
     ],
     [
      "{b:To begin with}, …",
      "Для начала, во-первых, …"
     ],
     [
      "{b:To sum up}, …",
      "Подводя итог, в общем, …"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I don't know what doing.",
    "good": "I don't know what to do.",
    "why": "После *what, how, where* — *to* + V."
   },
   {
    "bad": "Can you show me how to using it?",
    "good": "Can you show me how to use it?",
    "why": "После *to* — начальная форма глагола."
   },
   {
    "bad": "I don't know why to go.",
    "good": "I don't know why I should go.",
    "why": "С *why* эта модель не работает."
   }
  ],
  "remember": "{p:what / how / where / when / who / which} + {b:to} V — и никаких I, we, should: *I don't know what I should do* = *I don't know what to do*.",
  "note": "Готовые фразы всегда начинаются с *To*: не «Tell you the truth», а *To tell you the truth*.",
  "examples": [
   {
    "en": "We've just moved here, so we don't know where to go shopping.",
    "ru": "Мы только что переехали, поэтому не знаем, куда ходить за покупками."
   },
   {
    "en": "Can you show me how to turn on the heating?",
    "ru": "Можешь показать, как включить отопление?"
   },
   {
    "en": "I can't decide which room to paint first.",
    "ru": "Не могу решить, какую комнату покрасить первой."
   },
   {
    "en": "To be honest, I prefer living in a flat.",
    "ru": "Честно говоря, я предпочитаю жить в квартире."
   },
   {
    "en": "To sum up, our new neighbourhood is quiet, green and friendly.",
    "ru": "Подводя итог: наш новый район тихий, зелёный и дружелюбный."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "После вопросительного слова — *to* + начальная форма глагола. Готовые фразы начинаются с *To*: *To be honest, To tell you the truth*.",
   "items": [
    {
     "q": "We've got a new washing machine, but nobody knows ___ it.",
     "opts": [
      {
       "t": "how to use",
       "ok": true,
       "why": "Вопросительное слово + *to V*: *how to use* — «как им пользоваться»."
      },
      {
       "t": "how using",
       "why": "После *how* в этой модели — *to V*, а не -ing: *how to use*."
      },
      {
       "t": "how use",
       "why": "Пропущена частица *to*: *how to use*."
      }
     ],
     "retry": {
      "q": "Grandma has got a new smartphone, but she doesn't know ___ photos.",
      "opts": [
       {
        "t": "how to send",
        "ok": true,
        "why": "Вопросительное слово + *to V*: *how to send* — «как отправлять»."
       },
       {
        "t": "how sending",
        "why": "После *how* в этой модели — *to V*, а не -ing: *how to send*."
       },
       {
        "t": "how send",
        "why": "Пропущена частица *to*: *how to send*."
       }
      ]
     }
    },
    {
     "q": "There are so many nice flats in this street! We can't decide ___.",
     "opts": [
      {
       "t": "which one to rent",
       "ok": true,
       "why": "*which (one) + to V* — «какую снять»: *which one to rent*."
      },
      {
       "t": "which one renting",
       "why": "После *which one* в этой модели — *to V*: *to rent*."
      },
      {
       "t": "which to one rent",
       "why": "*one* стоит сразу после *which*, *to* — перед глаголом: *which one to rent*."
      }
     ],
     "retry": {
      "q": "There are three cafés in our street. I never know ___.",
      "opts": [
       {
        "t": "which one to choose",
        "ok": true,
        "why": "*which (one) + to V* — «какое выбрать»: *which one to choose*."
       },
       {
        "t": "which one choosing",
        "why": "После *which one* в этой модели — *to V*: *to choose*."
       },
       {
        "t": "which to one choose",
        "why": "*one* стоит сразу после *which*, *to* — перед глаголом: *which one to choose*."
       }
      ]
     }
    },
    {
     "q": "___, I don't really like living in the city centre. It's too noisy.",
     "opts": [
      {
       "t": "To be honest",
       "ok": true,
       "why": "Готовая фраза «честно говоря» — *To be honest*."
      },
      {
       "t": "Be honest",
       "why": "Без *To* получается приказ «Будь честен!». Фраза «честно говоря» — *To be honest*."
      },
      {
       "t": "To honest",
       "why": "Пропущено *be*: *To be honest*."
      }
     ],
     "retry": {
      "q": "___, our old flat was much bigger than this one.",
      "opts": [
       {
        "t": "To tell you the truth",
        "ok": true,
        "why": "Готовая фраза «по правде говоря» — *To tell you the truth*."
       },
       {
        "t": "Tell you the truth",
        "why": "Без *To* получается приказ «Скажи тебе правду». Фраза: *To tell you the truth*."
       },
       {
        "t": "To tell you truth",
        "why": "Пропущен *the*: *To tell you the truth*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Какое слово пропущено?",
   "say": "Впиши одно вопросительное слово: what, how, where, when, who или which.",
   "hint": "what — что, how — как, where — где / куда, when — когда, who — кого / кому, which — какой. После них — *to* + V.",
   "items": [
    {
     "q": "I don't know ___ to wear to Jessica's house-warming party.",
     "answers": [
      "what"
     ],
     "why": "Не знаю, *что* надеть: *what to wear*.",
     "wrong": [
      {
       "a": [
        "where"
       ],
       "why": "*where to wear* — «куда надеть»; вопрос не про место, а про одежду: *what*."
      },
      {
       "a": [
        "how"
       ],
       "why": "*how to wear* — «как носить»; а вопрос — *что* надеть: *what*."
      }
     ],
     "other": "Подумай, о чём вопрос: что? как? где?",
     "retry": {
      "q": "We have no idea ___ to cook for dinner tonight.",
      "answers": [
       "what"
      ],
      "why": "Не знаем, *что* приготовить: *what to cook*.",
      "wrong": [
       {
        "a": [
         "how"
        ],
        "why": "*how to cook* — «как готовить», а вопрос — *что* приготовить на ужин: *what*."
       },
       {
        "a": [
         "where"
        ],
        "why": "Вопрос не про место, а про блюдо: *what to cook*."
       }
      ],
      "other": "Подумай, о чём вопрос: что? как? где?"
     }
    },
    {
     "q": "Excuse me, could you tell me ___ to get to the train station?",
     "answers": [
      "how"
     ],
     "why": "Спрашиваем дорогу — *как* добраться: *how to get*.",
     "wrong": [
      {
       "a": [
        "where"
       ],
       "why": "Куда ехать, человек уже знает (на вокзал). Спрашивает, *как* туда добраться: *how*."
      },
      {
       "a": [
        "what"
       ],
       "why": "*what to get* — «что купить». А нужно «как добраться»: *how to get*."
      }
     ],
     "other": "Подумай, о чём вопрос: что? как? где?",
     "retry": {
      "q": "Dad showed me ___ to fix the leaking tap.",
      "answers": [
       "how"
      ],
      "why": "Папа показал, *как* починить кран: *how to fix*.",
      "wrong": [
       {
        "a": [
         "what"
        ],
        "why": "Что чинить, понятно — кран. Папа показал, *как* это сделать: *how*."
       },
       {
        "a": [
         "where"
        ],
        "why": "Вопрос не про место, а про способ: *how to fix*."
       }
      ],
      "other": "Подумай, о чём вопрос: что? как? где?"
     }
    },
    {
     "q": "We've bought a new bookcase, but we don't know ___ to put it — the living room is full.",
     "answers": [
      "where"
     ],
     "why": "Не знаем, *куда* поставить: *where to put*.",
     "wrong": [
      {
       "a": [
        "what"
       ],
       "why": "Что ставить, понятно — шкаф. Вопрос — *куда*: *where to put*."
      },
      {
       "a": [
        "how"
       ],
       "why": "Речь о месте — гостиная уже заставлена: *where to put*."
      }
     ],
     "other": "Подумай, о чём вопрос: что? как? где?",
     "retry": {
      "q": "I've got a new desk. I don't know ___ to put it: by the window or by the door?",
      "answers": [
       "where"
      ],
      "why": "Выбираем место — *куда* поставить: *where to put*.",
      "wrong": [
       {
        "a": [
         "what"
        ],
        "why": "Что ставить, понятно — стол. Вопрос — *куда*: *where to put*."
       },
       {
        "a": [
         "which"
        ],
        "why": "Дальше нет существительного, а выбор — про место: *where to put*."
       }
      ],
      "other": "Подумай, о чём вопрос: что? как? где?"
     }
    },
    {
     "q": "I need help with my maths homework, but I don't know ___ to ask.",
     "answers": [
      "who",
      "whom"
     ],
     "why": "Не знаю, *кого* спросить: *who to ask*.",
     "wrong": [
      {
       "a": [
        "what"
       ],
       "why": "*what to ask* — «о чём спросить». А нужен человек — *кого*: *who to ask*."
      },
      {
       "a": [
        "where"
       ],
       "why": "Речь не о месте, а о человеке: *who to ask*."
      }
     ],
     "other": "Подумай, о чём вопрос: кого? что? где?",
     "retry": {
      "q": "Our new neighbours are having a party, and they don't know ___ to invite.",
      "answers": [
       "who",
       "whom"
      ],
      "why": "Не знают, *кого* пригласить: *who to invite*.",
      "wrong": [
       {
        "a": [
         "what"
        ],
        "why": "Приглашают людей — *кого*: *who to invite*."
       },
       {
        "a": [
         "where"
        ],
        "why": "Речь не о месте, а о людях: *who to invite*."
       }
      ],
      "other": "Подумай, о чём вопрос: кого? что? где?"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Модель «вопросительное слово + to V» работает с *what, how, where, when, who, which*. С одним словом так не говорят.",
   "items": [
    {
     "q": "Какое сочетание составлено неправильно?",
     "cards": [
      {
       "t": "why to move",
       "ok": true,
       "why": "С *why* эта модель не работает: не «I don't know why to move», а *I don't know why we should move*."
      },
      {
       "t": "what to wear",
       "why": "*what + to V* — «что надеть». Верно."
      },
      {
       "t": "how to get there",
       "why": "*how + to V* — «как туда добраться». Верно."
      },
      {
       "t": "when to start",
       "why": "*when + to V* — «когда начинать». Верно."
      },
      {
       "t": "which bus to take",
       "why": "*which + сущ. + to V* — «на каком автобусе ехать». Верно."
      }
     ],
     "why": "*what / how / when / which + to V* — можно. С *why* так не говорят.",
     "retry": {
      "q": "Какое сочетание составлено неправильно?",
      "cards": [
       {
        "t": "why to leave",
        "ok": true,
        "why": "С *why* эта модель не работает: не «why to leave», а *why I should leave*."
       },
       {
        "t": "how to cook",
        "why": "*how + to V* — «как готовить». Верно."
       },
       {
        "t": "where to go",
        "why": "*where + to V* — «куда пойти». Верно."
       },
       {
        "t": "what to say",
        "why": "*what + to V* — «что сказать». Верно."
       },
       {
        "t": "who to invite",
        "why": "*who + to V* — «кого пригласить». Верно."
       }
      ],
      "why": "*what / how / where / who + to V* — можно. С *why* так не говорят."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Сборы перед переездом",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "После вопросительного слова — *to* + V. Готовые фразы: *To be honest, To sum up* — с *To* в начале.",
   "items": [
    {
     "names": [
      "Mia",
      "Leo"
     ],
     "scene": "Семья Мии переезжает. Её друг Лео пришёл помочь собрать вещи.",
     "lines": [
      {
       "who": 0,
       "t": "Help! There are boxes everywhere and I don't know where ___!",
       "opts": [
        {
         "t": "to start",
         "ok": true,
         "why": "Вопросительное слово + *to V*: *where to start*."
        },
        {
         "t": "starting",
         "why": "После *where* в этой модели — *to V*: *to start*."
        },
        {
         "t": "start",
         "why": "Пропущена частица *to*: *where to start*."
        }
       ]
      },
      {
       "who": 1,
       "t": "___, you've got too much stuff. Let's sort it first.",
       "opts": [
        {
         "t": "To be honest",
         "ok": true,
         "why": "«Честно говоря» — *To be honest*."
        },
        {
         "t": "Be honest",
         "why": "Без *To* это приказ «Будь честна!». Нужна фраза *To be honest*."
        },
        {
         "t": "To honest",
         "why": "Пропущено *be*: *To be honest*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. But I'm not sure what ___ with all these old toys.",
       "opts": [
        {
         "t": "to do",
         "ok": true,
         "why": "*what + to V*: «что делать» — *what to do*."
        },
        {
         "t": "doing",
         "why": "После *what* в этой модели — *to V*: *to do*."
        },
        {
         "t": "should do",
         "why": "Без подлежащего *should* не ставим. Коротко: *what to do*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Give them to the children's hospital. I know where ___ them.",
       "opts": [
        {
         "t": "to take",
         "ok": true,
         "why": "*where + to V*: «куда отвезти» — *where to take*."
        },
        {
         "t": "taking",
         "why": "После *where* в этой модели — *to V*: *to take*."
        },
        {
         "t": "take",
         "why": "Пропущена частица *to*: *where to take*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! ___, first we sort, then we pack, and then we eat pizza!",
       "opts": [
        {
         "t": "To sum up",
         "ok": true,
         "why": "«Подводя итог» — *To sum up*."
        },
        {
         "t": "Sum up",
         "why": "Без *To* это приказ «Подведи итог!». Нужна фраза *To sum up*."
        },
        {
         "t": "To summing up",
         "why": "После *To* — начальная форма: *To sum up*."
        }
       ]
      }
     ],
     "why": "Вопросительное слово + *to V*: where to start, what to do, where to take. Готовые фразы — с *To*: To be honest, To sum up.",
     "retry": {
      "names": [
       "Kate",
       "Sam"
      ],
      "scene": "Кейт с мамой переехала в другой город. Она переписывается с другом Сэмом.",
      "lines": [
       {
        "who": 1,
        "t": "So, how's the new town?"
       },
       {
        "who": 0,
        "t": "___, it's a bit boring. I don't know anyone yet.",
        "opts": [
         {
          "t": "To tell you the truth",
          "ok": true,
          "why": "«По правде говоря» — *To tell you the truth*."
         },
         {
          "t": "Tell you the truth",
          "why": "Без *To* это приказ. Фраза «по правде говоря» — *To tell you the truth*."
         },
         {
          "t": "To telling you the truth",
          "why": "После *To* — начальная форма: *To tell you the truth*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Join a club! Ask your neighbours. They'll tell you where ___.",
        "opts": [
         {
          "t": "to go",
          "ok": true,
          "why": "*where + to V*: «куда пойти» — *where to go*."
         },
         {
          "t": "going",
          "why": "После *where* в этой модели — *to V*: *to go*."
         },
         {
          "t": "go",
          "why": "Пропущена частица *to*: *where to go*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good idea. ___, I'll find out how to get to the sports centre.",
        "opts": [
         {
          "t": "To begin with",
          "ok": true,
          "why": "«Для начала» — *To begin with*."
         },
         {
          "t": "Begin with",
          "why": "Без *To* это приказ «Начни с…». Фраза «для начала» — *To begin with*."
         },
         {
          "t": "To beginning with",
          "why": "После *To* — начальная форма: *To begin with*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And ask your mum which bus ___.",
        "opts": [
         {
          "t": "to take",
          "ok": true,
          "why": "*which + сущ. + to V*: *which bus to take*."
         },
         {
          "t": "taking",
          "why": "После *which bus* в этой модели — *to V*: *to take*."
         },
         {
          "t": "take",
          "why": "Пропущена частица *to*: *which bus to take*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I will. Thanks, Sam!"
       }
      ],
      "why": "Вопросительное слово + *to V*: where to go, how to get, which bus to take. Готовые фразы — с *To*: To tell you the truth, To begin with."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Новый сосед",
   "hint": "Ищи вопросительные слова, сразу за которыми идёт *to* + глагол. Если после слова идёт *I, the buses* и т. п. — это другое.",
   "items": [
    {
     "task": "Нажми на все вопросительные слова, после которых идёт to + глагол.",
     "text": "When we moved to Leeds, I didn't know where to go or who to ask for help. Our neighbour Mr Brown showed me how the buses work and told me which bus to take to school. He also explained when to put the bins out. To be honest, I don't know what I would do without him!",
     "ok": [
      8,
      12,
      30,
      39
     ],
     "why": "*where to go, who to ask, which bus to take, when to put* — вопросительное слово + to V. А *how the buses work* и *what I would do* — после слова идёт целое предложение.",
     "notes": {
      "23": "После *how* идёт «the buses work» — целое предложение, а не to + V.",
      "51": "После *what* идёт «I would do» — целое предложение, а не to + V."
     },
     "retry": {
      "task": "Нажми на все вопросительные слова, после которых идёт to + глагол.",
      "text": "Moving house is hard. You have to decide what to take and what to throw away. My mum always knows how to pack things carefully, but she never knows where she has put the tape! Next time I'll ask her who to call for help.",
      "ok": [
       8,
       12,
       20,
       40
      ],
      "why": "*what to take, what to throw away, how to pack, who to call* — вопросительное слово + to V. А *where she has put* — после слова идёт целое предложение.",
      "notes": {
       "29": "После *where* идёт «she has put» — целое предложение, а не to + V."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи короче",
   "hint": "*what / how / where / when* + I should / I can + V = *what / how / where / when* + *to* V. Подлежащее и should / can убираем.",
   "items": [
    {
     "src": "I don't know what I should say to our new neighbours.",
     "task": "Скажи короче: вопросительное слово + to.",
     "answers": [
      "I don't know what to say to our new neighbours.",
      "I do not know what to say to our new neighbours."
     ],
     "why": "*what I should say* = *what to say*: подлежащее и should убираем, ставим *to*.",
     "wrong": [
      {
       "a": [
        "I don't know what saying to our new neighbours."
       ],
       "why": "После *what* в этой модели — *to V*: *what to say*."
      },
      {
       "a": [
        "I don't know what I to say to our new neighbours."
       ],
       "why": "*I* тоже убираем: *what to say*."
      },
      {
       "a": [
        "I don't know what should say to our new neighbours."
       ],
       "why": "Убери *should*, поставь *to*: *what to say*."
      }
     ],
     "other": "Начни так: I don't know what to … — остальное не меняется.",
     "retry": {
      "src": "We don't know what we should buy for Mum's birthday.",
      "task": "Скажи короче: вопросительное слово + to.",
      "answers": [
       "We don't know what to buy for Mum's birthday.",
       "We do not know what to buy for Mum's birthday."
      ],
      "why": "*what we should buy* = *what to buy*: подлежащее и should убираем, ставим *to*.",
      "wrong": [
       {
        "a": [
         "We don't know what buying for Mum's birthday."
        ],
        "why": "После *what* в этой модели — *to V*: *what to buy*."
       },
       {
        "a": [
         "We don't know what we to buy for Mum's birthday."
        ],
        "why": "*we* тоже убираем: *what to buy*."
       },
       {
        "a": [
         "We don't know what should buy for Mum's birthday."
        ],
        "why": "Убери *should*, поставь *to*: *what to buy*."
       }
      ],
      "other": "Начни так: We don't know what to … — остальное не меняется."
     }
    },
    {
     "src": "Can you tell me how I can get to the city centre?",
     "task": "Скажи короче: вопросительное слово + to.",
     "answers": [
      "Can you tell me how to get to the city centre?"
     ],
     "why": "*how I can get* = *how to get*: подлежащее и can убираем, ставим *to*.",
     "wrong": [
      {
       "a": [
        "Can you tell me how getting to the city centre?"
       ],
       "why": "После *how* в этой модели — *to V*: *how to get*."
      },
      {
       "a": [
        "Can you tell me how can get to the city centre?"
       ],
       "why": "Убери *can*, поставь *to*: *how to get*."
      },
      {
       "a": [
        "Can you tell me how to getting to the city centre?"
       ],
       "why": "После *to* — начальная форма: *to get*."
      }
     ],
     "other": "Начни так: Can you tell me how to … — остальное не меняется.",
     "retry": {
      "src": "Could you show me how I can turn on the heating?",
      "task": "Скажи короче: вопросительное слово + to.",
      "answers": [
       "Could you show me how to turn on the heating?"
      ],
      "why": "*how I can turn on* = *how to turn on*: подлежащее и can убираем, ставим *to*.",
      "wrong": [
       {
        "a": [
         "Could you show me how turning on the heating?"
        ],
        "why": "После *how* в этой модели — *to V*: *how to turn on*."
       },
       {
        "a": [
         "Could you show me how can turn on the heating?"
        ],
        "why": "Убери *can*, поставь *to*: *how to turn on*."
       },
       {
        "a": [
         "Could you show me how to turning on the heating?"
        ],
        "why": "После *to* — начальная форма: *to turn on*."
       }
      ],
      "other": "Начни так: Could you show me how to … — остальное не меняется."
     }
    },
    {
     "src": "She asked me when she should come.",
     "task": "Скажи короче: вопросительное слово + to.",
     "answers": [
      "She asked me when to come."
     ],
     "why": "*when she should come* = *when to come*: подлежащее и should убираем, ставим *to*.",
     "wrong": [
      {
       "a": [
        "She asked me when coming."
       ],
       "why": "После *when* в этой модели — *to V*: *when to come*."
      },
      {
       "a": [
        "She asked me when she to come."
       ],
       "why": "*she* тоже убираем: *when to come*."
      },
      {
       "a": [
        "She asked me when to came."
       ],
       "why": "После *to* — начальная форма: *to come*, даже если речь о прошлом."
      }
     ],
     "other": "Начни так: She asked me when to … ",
     "retry": {
      "src": "He asked us where he should park his car.",
      "task": "Скажи короче: вопросительное слово + to.",
      "answers": [
       "He asked us where to park his car."
      ],
      "why": "*where he should park* = *where to park*: подлежащее и should убираем, ставим *to*.",
      "wrong": [
       {
        "a": [
         "He asked us where parking his car."
        ],
        "why": "После *where* в этой модели — *to V*: *where to park*."
       },
       {
        "a": [
         "He asked us where he to park his car."
        ],
        "why": "*he* тоже убираем: *where to park*."
       },
       {
        "a": [
         "He asked us where to parked his car."
        ],
        "why": "После *to* — начальная форма: *to park*, даже если речь о прошлом."
       }
      ],
      "other": "Начни так: He asked us where to … — остальное не меняется."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что сказать?",
   "say": "Соедини ситуацию и фразу.",
   "hint": "Не знаешь, что / куда / кого / как — *what / where / who / how + to V*. Начинаешь мысль — готовые фразы с *To*.",
   "items": [
    {
     "pairs": [
      {
       "l": "Не знаешь, что делать",
       "r": "I don't know what to do.",
       "why": "«что» — *what*: what to do."
      },
      {
       "l": "Не знаешь, куда пойти",
       "r": "I don't know where to go.",
       "why": "«куда» — *where*: where to go."
      },
      {
       "l": "Не знаешь, кого спросить",
       "r": "I don't know who to ask.",
       "why": "«кого» — *who*: who to ask."
      },
      {
       "l": "Честно признаёшься",
       "r": "To be honest, …",
       "why": "«Честно говоря» — *To be honest*."
      },
      {
       "l": "Начинаешь перечислять доводы",
       "r": "To begin with, …",
       "why": "«Для начала, во-первых» — *To begin with*."
      },
      {
       "l": "Делаешь вывод в конце",
       "r": "To sum up, …",
       "why": "«Подводя итог» — *To sum up*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Не знаешь, как это сделать",
        "r": "I don't know how to do it.",
        "why": "«как» — *how*: how to do it."
       },
       {
        "l": "Не знаешь, когда начинать",
        "r": "I don't know when to start.",
        "why": "«когда» — *when*: when to start."
       },
       {
        "l": "Не знаешь, какой выбрать",
        "r": "I don't know which one to choose.",
        "why": "«какой» — *which*: which one to choose."
       },
       {
        "l": "Говоришь правду, хоть и неприятную",
        "r": "To tell you the truth, …",
        "why": "«По правде говоря» — *To tell you the truth*."
       },
       {
        "l": "Называешь первый довод",
        "r": "To begin with, …",
        "why": "«Для начала, во-первых» — *To begin with*."
       },
       {
        "l": "Подводишь итог",
        "r": "To sum up, …",
        "why": "«Подводя итог» — *To sum up*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После вопросительного слова — *to* + начальная форма. Готовые фразы начинаются с *To*.",
   "items": [
    {
     "s": "I don't know what doing with these old books.",
     "bad": 4,
     "fix": [
      "to do"
     ],
     "why": "Вопросительное слово + *to V*: what *to do*.",
     "wrong": [
      {
       "a": [
        "do"
       ],
       "why": "Пропущена частица *to*: what *to do*."
      }
     ],
     "pick": {
      "3": "*what* на месте — «что делать». Ошибка в глаголе после него."
     },
     "retry": {
      "s": "Nobody told me where putting the rubbish.",
      "bad": 4,
      "fix": [
       "to put"
      ],
      "why": "Вопросительное слово + *to V*: where *to put*.",
      "wrong": [
       {
        "a": [
         "put"
        ],
        "why": "Пропущена частица *to*: where *to put*."
       }
      ],
      "pick": {
       "3": "*where* на месте — «куда». Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "Tell you the truth, I miss our old house.",
     "bad": 0,
     "fix": [
      "To tell"
     ],
     "why": "Готовая фраза начинается с *To*: *To tell* you the truth.",
     "wrong": [
      {
       "a": [
        "Telling"
       ],
       "why": "Фраза «по правде говоря» — *To tell you the truth*, без -ing."
      }
     ],
     "retry": {
      "s": "Begin with, our new house is too far from school.",
      "bad": 0,
      "fix": [
       "To begin"
      ],
      "why": "Готовая фраза начинается с *To*: *To begin* with.",
      "wrong": [
       {
        "a": [
         "Beginning"
        ],
        "why": "Фраза «для начала» — *To begin with*, без -ing."
       }
      ]
     }
    },
    {
     "s": "Can you show me how to using the new oven?",
     "bad": 6,
     "fix": [
      "use"
     ],
     "why": "После *to* — начальная форма глагола: how to *use*.",
     "wrong": [
      {
       "a": [
        "used"
       ],
       "why": "После *to* — начальная форма: *use*."
      }
     ],
     "pick": {
      "5": "*to* на месте. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "Mum explained how to cleaning the windows properly.",
      "bad": 4,
      "fix": [
       "clean"
      ],
      "why": "После *to* — начальная форма глагола: how to *clean*.",
      "wrong": [
       {
        "a": [
         "cleaned"
        ],
        "why": "После *to* — начальная форма: *clean*."
       }
      ],
      "pick": {
       "3": "*to* на месте. Ошибка в глаголе после него."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "*what / how / where / when / who / which* + *to* V. С *why* так нельзя. Готовые фразы — с *To*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I can't decide which colour to paint my room.",
       "ok": true,
       "why": "Всё верно: *which + сущ. + to V*.",
       "brief": "which colour to paint."
      },
      {
       "s": "Can you tell me where to buying a bus ticket?",
       "ok": false,
       "why": "После *to* — начальная форма: where to *buy*.",
       "brief": "Нужно where to buy."
      },
      {
       "s": "To be honest, I miss my old school.",
       "ok": true,
       "why": "Всё верно: готовая фраза *To be honest*.",
       "brief": "To be honest — честно говоря."
      },
      {
       "s": "I don't understand why to do this.",
       "ok": false,
       "why": "С *why* эта модель не работает: *why I should do this* или *why we have to do this*.",
       "brief": "С why так нельзя."
      },
      {
       "s": "Nobody told us what to bring to the party.",
       "ok": true,
       "why": "Всё верно: *what + to V*.",
       "brief": "what to bring."
      }
     ],
     "why": "Вопросительное слово (кроме why) + to V; готовые фразы начинаются с To.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Do you know how to make pancakes?",
        "ok": true,
        "why": "Всё верно: *how + to V*.",
        "brief": "how to make."
       },
       {
        "s": "Sum up, it was a great day.",
        "ok": false,
        "why": "Фраза начинается с *To*: *To sum up*, it was a great day.",
        "brief": "Нужно To sum up."
       },
       {
        "s": "We don't know where we to go.",
        "ok": false,
        "why": "Подлежащее убираем: *where to go* — или полностью: *where we should go*.",
        "brief": "Нужно where to go."
       },
       {
        "s": "To tell you the truth, I don't like our new flat.",
        "ok": true,
        "why": "Всё верно: готовая фраза *To tell you the truth*.",
        "brief": "To tell you the truth — по правде говоря."
       },
       {
        "s": "Ask the teacher when to start.",
        "ok": true,
        "why": "Всё верно: *when + to V*.",
        "brief": "when to start."
       }
      ],
      "why": "Вопросительное слово (кроме why) + to V; готовые фразы начинаются с To."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Сначала главная часть (*I don't know*, *We can't decide*), потом вопросительное слово и *to* + V. Готовая фраза — в начале, с запятой.",
   "items": [
    {
     "ru": "Я не знаю, какой цвет выбрать для своей комнаты.",
     "words": [
      "I",
      "don't",
      "know",
      "which",
      "colour",
      "to",
      "choose",
      "for",
      "my",
      "room"
     ],
     "extra": [
      "choosing"
     ],
     "answer": "I don't know which colour to choose for my room.",
     "why": "*which + сущ. + to V*: which colour *to choose*.",
     "extraWhy": {
      "choosing": "После *which colour* в этой модели — *to V*: *to choose*."
     },
     "other": "Начни с I don't know, потом which colour to + глагол.",
     "retry": {
      "ru": "Мы не можем решить, какой диван купить.",
      "words": [
       "we",
       "can't",
       "decide",
       "which",
       "sofa",
       "to",
       "buy"
      ],
      "extra": [
       "buying"
      ],
      "answer": "We can't decide which sofa to buy.",
      "why": "*which + сущ. + to V*: which sofa *to buy*.",
      "extraWhy": {
       "buying": "После *which sofa* в этой модели — *to V*: *to buy*."
      },
      "other": "Начни с We can't decide, потом which sofa to + глагол."
     }
    },
    {
     "ru": "Честно говоря, мне нравится жить в деревне.",
     "words": [
      "To",
      "be",
      "honest,",
      "I",
      "like",
      "living",
      "in",
      "the",
      "country"
     ],
     "extra": [
      "being"
     ],
     "answer": "To be honest, I like living in the country.",
     "why": "Готовая фраза *To be honest* — в начале, после неё запятая. *like + V-ing* — нравится вообще.",
     "extraWhy": {
      "being": "Фраза — *To be honest*, без being."
     },
     "other": "Начни с To be honest, потом I like …",
     "retry": {
      "ru": "Подводя итог: наш новый район — отличное место.",
      "words": [
       "To",
       "sum",
       "up,",
       "our",
       "new",
       "neighbourhood",
       "is",
       "a",
       "great",
       "place"
      ],
      "extra": [
       "summing"
      ],
      "answer": "To sum up, our new neighbourhood is a great place.",
      "why": "Готовая фраза *To sum up* — в начале, после неё запятая.",
      "extraWhy": {
       "summing": "Фраза — *To sum up*, без -ing."
      },
      "other": "Начни с To sum up, потом our new neighbourhood …"
     }
    }
   ]
  }
 ]
};
