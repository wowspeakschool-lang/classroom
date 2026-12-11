/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-would-prefer-rather",
 "grade": 11,
 "group": "10+",
 "module": "Module 3 · Responsibility",
 "topic": "Expressing preference",
 "title": "I'd like to…, I'd prefer to…, I'd rather…: выбор прямо сейчас",
 "memo": {
  "rule": "Выбираешь *прямо сейчас*, в конкретном случае: {p:would like / love / prefer} + {b:to} V, а {p:would rather} + V {r:без to}. Второй вариант — после {o:rather than} или {o:than}.",
  "table": {
   "title": "Чего хочу сейчас",
   "head": [
    "",
    "Схема",
    "Пример"
   ],
   "rows": [
    [
     "*хочу, с удовольствием*",
     "{p:would like}\n{p:would love}\n+ {b:to} V",
     "I{p:'d love} {b:to help} at the shelter.\nЯ бы с удовольствием помог в приюте."
    ],
    [
     "*предпочёл бы*",
     "{p:would prefer}\n+ {b:to} V",
     "I{p:'d prefer} {b:to stay} in tonight.\nЯ бы предпочёл остаться дома вечером."
    ],
    [
     "*предпочёл бы (что-то)*",
     "{p:would prefer}\n+ сущ.",
     "I{p:'d prefer} {b:juice}, please.\nЯ бы предпочёл сок."
    ],
    [
     "*лучше бы*",
     "{p:would rather}\n+ V {r:без to}",
     "I{p:'d rather} {b:walk}.\nЯ бы лучше пошёл пешком."
    ]
   ]
  },
  "tables": [
   {
    "title": "Сравниваем два варианта",
    "head": [
     "",
     "Схема",
     "Пример"
    ],
    "rows": [
     [
      "*I'd prefer*",
      "{b:to} V {o:rather than} V",
      "I'd prefer {b:to cook} {o:rather than} {b:order} pizza.\nЯ бы предпочёл приготовить сам, а не заказывать пиццу."
     ],
     [
      "*I'd prefer*",
      "сущ. {o:rather than} сущ.",
      "I'd prefer {b:tea} {o:rather than} {b:coffee}.\nЯ бы предпочёл чай, а не кофе."
     ],
     [
      "*I'd rather*",
      "V {o:than} V",
      "I'd rather {b:walk} {o:than} {b:take} the bus.\nЯ бы лучше пошёл пешком, чем поехал на автобусе."
     ],
     [
      "*I prefer*\n(вообще, всегда)",
      "{b:to} V {o:rather than} V",
      "I prefer {b:to read} {o:rather than} {b:watch} TV.\nМне больше нравится читать, чем смотреть телевизор."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I'd rather to walk home.",
    "good": "I'd rather walk home.",
    "why": "После *would rather* — глагол без to."
   },
   {
    "bad": "Would you like coming with us?",
    "good": "Would you like to come with us?",
    "why": "Конкретное «хочешь сейчас?» — *would like* + to."
   },
   {
    "bad": "I'd prefer to walk rather than to take the bus.",
    "good": "I'd prefer to walk rather than take the bus.",
    "why": "После *rather than* — глагол без to."
   }
  ],
  "remember": "После {o:than} и {o:rather than} второй глагол — {r:без to}: I'd prefer {b:to walk} rather than {b:take} the bus.",
  "note": "Отказ: I'd rather *not* go. I'd prefer *not to* go. Вопрос: Would you rather stay or go?",
  "examples": [
   {
    "en": "Would you like to join our team?",
    "ru": "Хочешь присоединиться к нашей команде?"
   },
   {
    "en": "I'd love to help at the animal shelter.",
    "ru": "Я бы с удовольствием помог в приюте для животных."
   },
   {
    "en": "I'd prefer to walk rather than take the bus.",
    "ru": "Я бы предпочёл пройтись пешком, а не ехать на автобусе."
   },
   {
    "en": "I'd prefer tea rather than coffee.",
    "ru": "Я бы предпочёл чай, а не кофе."
   },
   {
    "en": "I'd rather stay in than go out tonight.",
    "ru": "Сегодня вечером я бы лучше остался дома, чем пошёл гулять."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "*would like / love / prefer* — с to. *would rather* — без to. После *than / rather than* — без to.",
   "items": [
    {
     "q": "The animal shelter needs volunteers on Saturday. — Great! I'd love ___ .",
     "opts": [
      {
       "t": "to help",
       "ok": true,
       "why": "*would love* о конкретном случае — с to: I'd love *to help*."
      },
      {
       "t": "help",
       "why": "После *would love* нужен to: I'd love *to help*."
      },
      {
       "t": "helping",
       "why": "«С удовольствием сейчас» — *would love* + to, не -ing: *to help*."
      }
     ],
     "retry": {
      "q": "Would you like ___ our litter-picking team?",
      "opts": [
       {
        "t": "to join",
        "ok": true,
        "why": "*Would you like* — «хочешь?» прямо сейчас — с to: *to join*."
       },
       {
        "t": "join",
        "why": "После *would like* нужен to: *to join*."
       },
       {
        "t": "joining",
        "why": "*Would you like* + to, не -ing: *to join*."
       }
      ]
     }
    },
    {
     "q": "I'd rather ___ the police than try to catch the thief myself.",
     "opts": [
      {
       "t": "call",
       "ok": true,
       "why": "После *would rather* — глагол без to: *call*."
      },
      {
       "t": "to call",
       "why": "После *would rather* to не ставят: *call*."
      },
      {
       "t": "calling",
       "why": "После *would rather* -ing не ставят: *call*."
      }
     ],
     "retry": {
      "q": "We'd rather ___ the money to charity than spend it on sweets.",
      "opts": [
       {
        "t": "give",
        "ok": true,
        "why": "После *would rather* — глагол без to: *give*."
       },
       {
        "t": "to give",
        "why": "После *would rather* to не ставят: *give*."
       },
       {
        "t": "giving",
        "why": "После *would rather* -ing не ставят: *give*."
       }
      ]
     }
    },
    {
     "q": "I'd prefer to walk home rather than ___ a taxi.",
     "opts": [
      {
       "t": "take",
       "ok": true,
       "why": "После *rather than* — глагол без to: *take*."
      },
      {
       "t": "to take",
       "why": "После *rather than* — глагол без to: rather than *take*."
      },
      {
       "t": "took",
       "why": "После *rather than* — простая форма глагола: *take*."
      }
     ],
     "retry": {
      "q": "She'd prefer to text her friends rather than ___ them.",
      "opts": [
       {
        "t": "call",
        "ok": true,
        "why": "После *rather than* — глагол без to: *call*."
       },
       {
        "t": "to call",
        "why": "После *rather than* — глагол без to: rather than *call*."
       },
       {
        "t": "called",
        "why": "После *rather than* — простая форма глагола: *call*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "С to или без?",
   "hint": "would like / love / prefer — с to. would rather и всё, что после than / rather than, — без to.",
   "items": [
    {
     "cols": [
      "+ to + глагол",
      "+ глагол без to"
     ],
     "why": "С to: *would like, would love, would prefer*. Без to: *would rather* и глагол после *than / rather than*.",
     "cards": [
      {
       "t": "I'd love …",
       "c": 0,
       "why": "*would love* — с to: I'd love *to* come."
      },
      {
       "t": "Would you like …?",
       "c": 0,
       "why": "*would like* — с to: Would you like *to* join?"
      },
      {
       "t": "I'd prefer …",
       "c": 0,
       "why": "*would prefer* + глагол — с to: I'd prefer *to* stay."
      },
      {
       "t": "I'd rather …",
       "c": 1,
       "why": "*would rather* — без to: I'd rather stay."
      },
      {
       "t": "I'd prefer to cook rather than …",
       "c": 1,
       "why": "После *rather than* — без to: rather than order."
      },
      {
       "t": "Would you rather …?",
       "c": 1,
       "why": "*would rather* — без to: Would you rather stay?"
      }
     ],
     "retry": {
      "cols": [
       "+ to + глагол",
       "+ глагол без to"
      ],
      "why": "С to: *would like, would love, would prefer*. Без to: *would rather* и глагол после *than / rather than*.",
      "cards": [
       {
        "t": "She'd like …",
        "c": 0,
        "why": "*would like* — с to: She'd like *to* go."
       },
       {
        "t": "He'd love …",
        "c": 0,
        "why": "*would love* — с to: He'd love *to* help."
       },
       {
        "t": "We'd prefer …",
        "c": 0,
        "why": "*would prefer* + глагол — с to: We'd prefer *to* walk."
       },
       {
        "t": "We'd rather …",
        "c": 1,
        "why": "*would rather* — без to: We'd rather walk."
       },
       {
        "t": "I'd rather walk than …",
        "c": 1,
        "why": "После *than* — без to: than take the bus."
       },
       {
        "t": "He'd rather not …",
        "c": 1,
        "why": "*would rather not* — без to: He'd rather not say."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "hint": "*would prefer* — с to. *would rather (not)* — без to. После *rather than* — без to.",
   "items": [
    {
     "q": "Tom isn't feeling well. He'd prefer ___ (stay) at home today.",
     "answers": [
      "to stay"
     ],
     "why": "*would prefer* о конкретном случае — с to: *to stay*.",
     "wrong": [
      {
       "a": [
        "stay"
       ],
       "why": "После *would prefer* нужен to: *to stay*."
      },
      {
       "a": [
        "staying"
       ],
       "why": "*would prefer* в конкретном случае — с to: *to stay*."
      }
     ],
     "other": "Нужно to + глагол: to stay.",
     "retry": {
      "q": "It's late. I'd prefer ___ (finish) my essay tomorrow.",
      "answers": [
       "to finish"
      ],
      "why": "*would prefer* о конкретном случае — с to: *to finish*.",
      "wrong": [
       {
        "a": [
         "finish"
        ],
        "why": "После *would prefer* нужен to: *to finish*."
       },
       {
        "a": [
         "finishing"
        ],
        "why": "*would prefer* в конкретном случае — с to: *to finish*."
       }
      ],
      "other": "Нужно to + глагол: to finish."
     }
    },
    {
     "q": "I'd rather ___ (not / go) out tonight — I'm really tired.",
     "answers": [
      "not go"
     ],
     "why": "*would rather not* + глагол без to: *not go*.",
     "wrong": [
      {
       "a": [
        "not to go"
       ],
       "why": "После *would rather* to не ставят: *not go*."
      },
      {
       "a": [
        "don't go"
       ],
       "why": "После *would rather* «не» — просто *not*: *not go*."
      }
     ],
     "other": "Нужно: not + глагол без to.",
     "retry": {
      "q": "Ann would rather ___ (not / tell) anyone about her mistake.",
      "answers": [
       "not tell"
      ],
      "why": "*would rather not* + глагол без to: *not tell*.",
      "wrong": [
       {
        "a": [
         "not to tell"
        ],
        "why": "После *would rather* to не ставят: *not tell*."
       },
       {
        "a": [
         "doesn't tell"
        ],
        "why": "После *would rather* «не» — просто *not*: *not tell*."
       }
      ],
      "other": "Нужно: not + глагол без to."
     }
    },
    {
     "q": "I always prefer to do my homework early rather than ___ (leave) it till the last minute.",
     "answers": [
      "leave"
     ],
     "why": "После *rather than* — глагол без to: *leave*.",
     "wrong": [
      {
       "a": [
        "to leave"
       ],
       "why": "После *rather than* to не ставят: *leave*."
      }
     ],
     "other": "Нужен глагол без to: leave.",
     "retry": {
      "q": "I'd prefer to cook dinner myself rather than ___ (order) a pizza.",
      "answers": [
       "order"
      ],
      "why": "После *rather than* — глагол без to: *order*.",
      "wrong": [
       {
        "a": [
         "to order"
        ],
        "why": "После *rather than* to не ставят: *order*."
       }
      ],
      "other": "Нужен глагол без to: order."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Благотворительная ярмарка",
   "hint": "*would like / love / prefer* — с to. *would rather* — без to. После *rather than* — без to.",
   "items": [
    {
     "names": [
      "Kate",
      "Max"
     ],
     "scene": "Кейт ищет помощников для благотворительной ярмарки в субботу.",
     "lines": [
      {
       "who": 0,
       "t": "Hi Max! We need help at the charity fair on Saturday. Would you like ___ ?",
       "opts": [
        {
         "t": "to come",
         "ok": true,
         "why": "*Would you like* — с to: *to come*."
        },
        {
         "t": "come",
         "why": "После *would like* нужен to: *to come*."
        },
        {
         "t": "coming",
         "why": "*Would you like* + to, не -ing: *to come*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Sure, I'd love ___ ! What can I do?",
       "opts": [
        {
         "t": "to help",
         "ok": true,
         "why": "*would love* — с to: *to help*."
        },
        {
         "t": "help",
         "why": "После *would love* нужен to: *to help*."
        },
        {
         "t": "helping",
         "why": "*would love* в конкретном случае — с to: *to help*."
        }
       ]
      },
      {
       "who": 0,
       "t": "You can sell cakes or run the games stand."
      },
      {
       "who": 1,
       "t": "I'd rather ___ cakes. I'm terrible at games!",
       "opts": [
        {
         "t": "sell",
         "ok": true,
         "why": "После *would rather* — без to: *sell*."
        },
        {
         "t": "to sell",
         "why": "После *would rather* to не ставят: *sell*."
        },
        {
         "t": "selling",
         "why": "После *would rather* -ing не ставят: *sell*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! Would you prefer to bake them yourself rather than ___ them from a shop?",
       "opts": [
        {
         "t": "buy",
         "ok": true,
         "why": "После *rather than* — без to: *buy*."
        },
        {
         "t": "to buy",
         "why": "После *rather than* to не ставят: *buy*."
        },
        {
         "t": "bought",
         "why": "После *rather than* — простая форма: *buy*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Of course! Home-made cakes are much better."
      }
     ],
     "why": "*would like / love / prefer* + to; *would rather* + глагол без to; после *rather than* — без to.",
     "retry": {
      "names": [
       "Lily",
       "Sam"
      ],
      "scene": "Лили и Сэм решают, как помочь приюту для животных.",
      "lines": [
       {
        "who": 0,
        "t": "The animal shelter needs help. Would you prefer ___ the dogs or clean the cages?",
        "opts": [
         {
          "t": "to walk",
          "ok": true,
          "why": "*Would you prefer* — с to: *to walk*."
         },
         {
          "t": "walk",
          "why": "После *would prefer* нужен to: *to walk*."
         },
         {
          "t": "walking",
          "why": "*would prefer* в конкретном случае — с to: *to walk*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I'd rather ___ the dogs, of course!",
        "opts": [
         {
          "t": "walk",
          "ok": true,
          "why": "После *would rather* — без to: *walk*."
         },
         {
          "t": "to walk",
          "why": "После *would rather* to не ставят: *walk*."
         },
         {
          "t": "walking",
          "why": "После *would rather* -ing не ставят: *walk*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Me too. Would you like ___ on Sunday morning?",
        "opts": [
         {
          "t": "to start",
          "ok": true,
          "why": "*Would you like* — с to: *to start*."
         },
         {
          "t": "start",
          "why": "После *would like* нужен to: *to start*."
         },
         {
          "t": "starting",
          "why": "*Would you like* + to, не -ing: *to start*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Hmm, I'd prefer to go on Saturday rather than ___ up early on Sunday.",
        "opts": [
         {
          "t": "get",
          "ok": true,
          "why": "После *rather than* — без to: *get*."
         },
         {
          "t": "to get",
          "why": "После *rather than* to не ставят: *get*."
         },
         {
          "t": "got",
          "why": "После *rather than* — простая форма: *get*."
         }
        ]
       }
      ],
      "why": "*would like / prefer* + to; *would rather* + глагол без to; после *rather than* — без to."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "*I'd rather* + глагол … *than* + глагол. *I'd prefer* + to + глагол / предмет … *rather than* …. Сокращение 'd и полное would засчитаем.",
   "items": [
    {
     "src": "stay at home tonight / go to the party",
     "task": "Составь: I'd rather … than …",
     "answers": [
      "I'd rather stay at home tonight than go to the party.",
      "I would rather stay at home tonight than go to the party."
     ],
     "why": "*would rather* + глагол без to, *than* + глагол без to.",
     "wrong": [
      {
       "a": [
        "I'd rather to stay at home tonight than go to the party.",
        "I would rather to stay at home tonight than go to the party."
       ],
       "why": "После *would rather* to не ставят: I'd rather *stay*."
      },
      {
       "a": [
        "I'd rather stay at home tonight than to go to the party.",
        "I would rather stay at home tonight than to go to the party."
       ],
       "why": "После *than* to не ставят: than *go*."
      }
     ],
     "other": "Схема: I'd rather + глагол … than + глагол …",
     "retry": {
      "src": "walk to school / take the bus",
      "task": "Составь: I'd rather … than …",
      "answers": [
       "I'd rather walk to school than take the bus.",
       "I would rather walk to school than take the bus."
      ],
      "why": "*would rather* + глагол без to, *than* + глагол без to.",
      "wrong": [
       {
        "a": [
         "I'd rather to walk to school than take the bus.",
         "I would rather to walk to school than take the bus."
        ],
        "why": "После *would rather* to не ставят: I'd rather *walk*."
       },
       {
        "a": [
         "I'd rather walk to school than to take the bus.",
         "I would rather walk to school than to take the bus."
        ],
        "why": "После *than* to не ставят: than *take*."
       }
      ],
      "other": "Схема: I'd rather + глагол … than + глагол …"
     }
    },
    {
     "src": "I'd rather work in a group than work alone.",
     "task": "Скажи то же с would prefer … rather than: I …",
     "answers": [
      "I'd prefer to work in a group rather than work alone.",
      "I would prefer to work in a group rather than work alone."
     ],
     "why": "*would prefer* + to + глагол, *rather than* + глагол без to.",
     "wrong": [
      {
       "a": [
        "I'd prefer work in a group rather than work alone.",
        "I would prefer work in a group rather than work alone."
       ],
       "why": "После *would prefer* нужен to: I'd prefer *to work*."
      },
      {
       "a": [
        "I'd prefer to work in a group rather than to work alone.",
        "I would prefer to work in a group rather than to work alone."
       ],
       "why": "После *rather than* to не ставят: rather than *work*."
      }
     ],
     "other": "Схема: I'd prefer to + глагол … rather than + глагол …",
     "retry": {
      "src": "I'd rather report the crime than keep quiet.",
      "task": "Скажи то же с would prefer … rather than: I …",
      "answers": [
       "I'd prefer to report the crime rather than keep quiet.",
       "I would prefer to report the crime rather than keep quiet."
      ],
      "why": "*would prefer* + to + глагол, *rather than* + глагол без to.",
      "wrong": [
       {
        "a": [
         "I'd prefer report the crime rather than keep quiet.",
         "I would prefer report the crime rather than keep quiet."
        ],
        "why": "После *would prefer* нужен to: I'd prefer *to report*."
       },
       {
        "a": [
         "I'd prefer to report the crime rather than to keep quiet.",
         "I would prefer to report the crime rather than to keep quiet."
        ],
        "why": "После *rather than* to не ставят: rather than *keep*."
       }
      ],
      "other": "Схема: I'd prefer to + глагол … rather than + глагол …"
     }
    },
    {
     "src": "I'd rather have a sandwich than pizza.",
     "task": "Скажи то же с would prefer + предмет … rather than: I …",
     "answers": [
      "I'd prefer a sandwich rather than pizza.",
      "I would prefer a sandwich rather than pizza.",
      "I'd prefer a sandwich rather than a pizza.",
      "I would prefer a sandwich rather than a pizza.",
      "I'd prefer to have a sandwich rather than pizza.",
      "I would prefer to have a sandwich rather than pizza.",
      "I'd prefer to have a sandwich rather than a pizza.",
      "I would prefer to have a sandwich rather than a pizza."
     ],
     "why": "*would prefer* + предмет … *rather than* + предмет: I'd prefer *a sandwich* rather than *pizza*.",
     "wrong": [
      {
       "a": [
        "I'd prefer a sandwich than pizza.",
        "I would prefer a sandwich than pizza."
       ],
       "why": "С *prefer* говорят *rather than*, а не просто than."
      },
      {
       "a": [
        "I'd rather prefer a sandwich than pizza.",
        "I would rather prefer a sandwich than pizza."
       ],
       "why": "*rather* здесь лишнее перед prefer: I'd prefer a sandwich *rather than* pizza."
      }
     ],
     "other": "Схема: I'd prefer + предмет … rather than + предмет.",
     "retry": {
      "src": "I'd rather have juice than cola.",
      "task": "Скажи то же с would prefer + предмет … rather than: I …",
      "answers": [
       "I'd prefer juice rather than cola.",
       "I would prefer juice rather than cola.",
       "I'd prefer to have juice rather than cola.",
       "I would prefer to have juice rather than cola."
      ],
      "why": "*would prefer* + предмет … *rather than* + предмет: I'd prefer *juice* rather than *cola*.",
      "wrong": [
       {
        "a": [
         "I'd prefer juice than cola.",
         "I would prefer juice than cola."
        ],
        "why": "С *prefer* говорят *rather than*, а не просто than."
       },
       {
        "a": [
         "I'd rather prefer juice than cola.",
         "I would rather prefer juice than cola."
        ],
        "why": "*rather* здесь лишнее перед prefer: I'd prefer juice *rather than* cola."
       }
      ],
      "other": "Схема: I'd prefer + предмет … rather than + предмет."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Вспомни: какое из этих выражений — без to?",
   "items": [
    {
     "q": "После четырёх фраз глагол идёт с to. После одной — без to. Найди её.",
     "why": "*would rather* — без to: I'd rather stay. Остальные — с to.",
     "cards": [
      {
       "t": "I'd rather …",
       "ok": true,
       "why": "Лишнее: *would rather* — без to: I'd rather stay."
      },
      {
       "t": "I'd love …",
       "why": "Подходит: I'd love *to* stay."
      },
      {
       "t": "Would you like …?",
       "why": "Подходит: Would you like *to* stay?"
      },
      {
       "t": "I'd prefer …",
       "why": "Подходит: I'd prefer *to* stay."
      },
      {
       "t": "We'd like …",
       "why": "Подходит: We'd like *to* stay."
      }
     ],
     "retry": {
      "q": "После четырёх фраз глагол идёт с to. После одной — без to. Найди её.",
      "why": "*would rather* — без to: Would you rather go? Остальные — с to.",
      "cards": [
       {
        "t": "Would you rather …?",
        "ok": true,
        "why": "Лишнее: *would rather* — без to: Would you rather go?"
       },
       {
        "t": "He'd prefer …",
        "why": "Подходит: He'd prefer *to* go."
       },
       {
        "t": "Would you like …?",
        "why": "Подходит: Would you like *to* go?"
       },
       {
        "t": "She'd love …",
        "why": "Подходит: She'd love *to* go."
       },
       {
        "t": "They'd like …",
        "why": "Подходит: They'd like *to* go."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь глагол после *would rather*, *would like / love / prefer*.",
   "items": [
    {
     "s": "I'd rather watching a film at home tonight.",
     "bad": 2,
     "fix": [
      "watch"
     ],
     "why": "После *would rather* — глагол без to: *watch*.",
     "wrong": [
      {
       "a": [
        "to watch"
       ],
       "why": "После *would rather* to не ставят: *watch*."
      }
     ],
     "pick": {
      "1": "*rather* стоит правильно — ошибка в глаголе после него.",
      "4": "*film* стоит правильно."
     },
     "retry": {
      "s": "She'd rather cooking at home tonight.",
      "bad": 2,
      "fix": [
       "cook"
      ],
      "why": "После *would rather* — глагол без to: *cook*.",
      "wrong": [
       {
        "a": [
         "to cook"
        ],
        "why": "После *would rather* to не ставят: *cook*."
       }
      ],
      "pick": {
       "1": "*rather* стоит правильно — ошибка в глаголе после него.",
       "4": "*home* стоит правильно."
      }
     }
    },
    {
     "s": "Would you like going to the cinema tonight?",
     "bad": 3,
     "fix": [
      "to go"
     ],
     "why": "*Would you like* о конкретном случае — с to: *to go*.",
     "wrong": [
      {
       "a": [
        "go"
       ],
       "why": "После *would like* нужен to: *to go*."
      }
     ],
     "pick": {
      "2": "*like* стоит правильно — ошибка в глаголе после него.",
      "6": "*cinema* стоит правильно."
     },
     "retry": {
      "s": "I'd love helping you with the posters.",
      "bad": 2,
      "fix": [
       "to help"
      ],
      "why": "*would love* о конкретном случае — с to: *to help*.",
      "wrong": [
       {
        "a": [
         "help"
        ],
        "why": "После *would love* нужен to: *to help*."
       }
      ],
      "pick": {
       "1": "*love* стоит правильно — ошибка в глаголе после него.",
       "6": "*posters* стоит правильно."
      }
     }
    },
    {
     "s": "I'd prefer go by bike rather than take the bus.",
     "bad": 2,
     "fix": [
      "to go"
     ],
     "why": "После *would prefer* нужен to: I'd prefer *to go*.",
     "wrong": [
      {
       "a": [
        "going"
       ],
       "why": "*would prefer* в конкретном случае — с to: *to go*."
      }
     ],
     "pick": {
      "7": "*take* стоит правильно: после rather than — без to."
     },
     "retry": {
      "s": "I'd like join the school council.",
      "bad": 2,
      "fix": [
       "to join"
      ],
      "why": "После *would like* нужен to: *to join*.",
      "wrong": [
       {
        "a": [
         "joining"
        ],
        "why": "*would like* — с to, не -ing: *to join*."
       }
      ],
      "pick": {
       "1": "*like* стоит правильно — ошибка в глаголе после него.",
       "5": "*council* стоит правильно."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "*would like / love / prefer* — с to. *would rather* и глагол после *than / rather than* — без to.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "*would like / love / prefer* — с to; *would rather* — без to; после *rather than* — без to.",
     "rows": [
      {
       "s": "I'd rather stay in than go out tonight.",
       "ok": true,
       "why": "*would rather* + stay … than + go — верно.",
       "brief": "Верно."
      },
      {
       "s": "I'd prefer to walk rather than to take the bus.",
       "ok": false,
       "why": "После *rather than* to не ставят: rather than *take*.",
       "brief": "Нужно rather than take."
      },
      {
       "s": "Would you like to join our team?",
       "ok": true,
       "why": "*Would you like* + to — верно.",
       "brief": "Верно."
      },
      {
       "s": "I'd prefer orange juice rather than cola.",
       "ok": true,
       "why": "*would prefer* + предмет … rather than + предмет — верно.",
       "brief": "Верно."
      },
      {
       "s": "I'd rather not to talk about it.",
       "ok": false,
       "why": "После *would rather* to не ставят: I'd rather *not talk*.",
       "brief": "Нужно rather not talk."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "*would like / love / prefer* — с to; *would rather* — без to; после *rather than* — без to.",
      "rows": [
       {
        "s": "She'd rather walk than take the bus.",
        "ok": true,
        "why": "*would rather* + walk … than + take — верно.",
        "brief": "Верно."
       },
       {
        "s": "I'd love joining you tomorrow.",
        "ok": false,
        "why": "*would love* о конкретном случае — с to: I'd love *to join*.",
        "brief": "Нужно love to join."
       },
       {
        "s": "We'd prefer to help at the shelter rather than collect money.",
        "ok": true,
        "why": "*would prefer to* … rather than + глагол без to — верно.",
        "brief": "Верно."
       },
       {
        "s": "I'd rather to go home now.",
        "ok": false,
        "why": "После *would rather* to не ставят: I'd rather *go*.",
        "brief": "Нужно rather go."
       },
       {
        "s": "He'd prefer a quiet evening rather than a party.",
        "ok": true,
        "why": "*would prefer* + предмет … rather than + предмет — верно.",
        "brief": "Верно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Глаголы без to",
   "hint": "Без to — после *would rather*, *than* и *rather than*. После *would prefer / love / like* глагол с to — его не отмечай.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые стоят без to после would rather, than или rather than.",
     "text": "Mia's class is planning a charity day. Mia would rather sell cakes than wash cars. Her friend Leo would prefer to make posters rather than collect money. They would both love to raise a lot of money!",
     "ok": [
      10,
      13,
      25
     ],
     "notes": {
      "21": "would prefer *to make* — с to, не отмечаем.",
      "32": "would love *to raise* — с to, не отмечаем."
     },
     "why": "Без to: would rather *sell*, than *wash*, rather than *collect*. А *to make* и *to raise* — с to.",
     "retry": {
      "task": "Нажми на все глаголы, которые стоят без to после would rather, than или rather than.",
      "text": "Ben's team wants to help the town. Ben would rather paint the old fence than pick up litter. Amy would prefer to plant trees rather than clean the river. They'd all like to start soon.",
      "ok": [
       10,
       15,
       26
      ],
      "notes": {
       "4": "wants *to help* — с to, не отмечаем.",
       "22": "would prefer *to plant* — с to, не отмечаем.",
       "33": "'d like *to start* — с to, не отмечаем."
      },
      "why": "Без to: would rather *paint*, than *pick*, rather than *clean*. А *to help*, *to plant* и *to start* — с to."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Одно слово лишнее. *would rather* … *than* — без to; *would prefer to* … *rather than* + глагол без to.",
   "items": [
    {
     "ru": "Я бы лучше сообщил в полицию, чем молчал.",
     "words": [
      "I'd",
      "rather",
      "tell",
      "the",
      "police",
      "than",
      "keep",
      "quiet"
     ],
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "После *would rather* и *than* to не ставят: rather *tell* … than *keep*."
     },
     "answer": "I'd rather tell the police than keep quiet.",
     "why": "*would rather* + глагол без to … *than* + глагол без to.",
     "other": "Начни с I'd rather …",
     "retry": {
      "ru": "Она бы лучше пошла пешком, чем поехала на такси.",
      "words": [
       "She'd",
       "rather",
       "walk",
       "than",
       "take",
       "a",
       "taxi"
      ],
      "extra": [
       "to"
      ],
      "extraWhy": {
       "to": "После *would rather* и *than* to не ставят: rather *walk* … than *take*."
      },
      "answer": "She'd rather walk than take a taxi.",
      "why": "*would rather* + глагол без to … *than* + глагол без to.",
      "other": "Начни с She'd rather …"
     }
    },
    {
     "ru": "Я бы предпочёл помочь в приюте, а не сидеть дома.",
     "words": [
      "I'd",
      "prefer",
      "to",
      "help",
      "at",
      "the",
      "shelter",
      "rather",
      "than",
      "stay",
      "at",
      "home"
     ],
     "extra": [
      "staying"
     ],
     "extraWhy": {
      "staying": "После *rather than* — глагол без to и без -ing: *stay*."
     },
     "answer": "I'd prefer to help at the shelter rather than stay at home.",
     "why": "*would prefer to* + глагол … *rather than* + глагол без to.",
     "other": "Начни с I'd prefer to …",
     "retry": {
      "ru": "Мы бы предпочли сами приготовить ужин, а не заказывать пиццу.",
      "words": [
       "We'd",
       "prefer",
       "to",
       "make",
       "dinner",
       "ourselves",
       "rather",
       "than",
       "order",
       "a",
       "pizza"
      ],
      "extra": [
       "ordering"
      ],
      "extraWhy": {
       "ordering": "После *rather than* — глагол без to и без -ing: *order*."
      },
      "answer": "We'd prefer to make dinner ourselves rather than order a pizza.",
      "why": "*would prefer to* + глагол … *rather than* + глагол без to.",
      "other": "Начни с We'd prefer to …"
     }
    }
   ]
  }
 ]
};
