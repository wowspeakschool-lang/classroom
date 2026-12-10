/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-conditionals-type-2",
 "grade": 9,
 "group": "10+",
 "module": "Module 7 · Staying safe",
 "topic": "Conditionals (Type 2)",
 "title": "Conditionals Type 2: If I saw a shark, I would swim away.",
 "video": "10+/10+/Health+Conditionals 2,3/Health+Conditionals 2, 3 27.11.mp4",
 "memo": {
  "rule": "*Если бы…, то …бы* — о том, чего сейчас нет или что вряд ли случится: мы только *представляем*. Это 2-й тип условных предложений. После *if* — {b:прошедшее время} (Past Simple), хотя речь о настоящем или будущем.",
  "table": {
   "head": [
    "Часть",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "{b:if} …\n«если бы»",
     "*Past Simple*\nV2 / V-ed\ndidn't + V",
     "If I {b:saw} a shark,\nЕсли бы я увидел акулу,"
    ],
    [
     "результат\n«бы»",
     "{p:would} + V\n{p:wouldn't} + V",
     "I {p:would swim} away.\nя бы уплыл."
    ],
    [
     "«мог бы»",
     "{p:could} + V",
     "we {p:could call} for help.\nмы могли бы позвать на помощь."
    ],
    [
     "«возможно,\n…бы»",
     "{p:might} + V",
     "he {p:might get} lost.\nон, возможно, заблудился бы."
    ]
   ]
  },
  "tables": [
   {
    "title": "1-й или 2-й тип?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "*1-й тип*\nреально\nможет быть",
      "If it {b:rains}, I{p:'ll} stay in.\nЕсли пойдёт дождь, я останусь дома."
     ],
     [
      "*2-й тип*\nпредставляю",
      "If I {b:had} a boat, I{p:'d} sail away.\nЕсли бы у меня была лодка, я бы уплыл."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "If I would see a snake, I'd run.",
    "good": "If I saw a snake, I'd run.",
    "why": "would в часть с if не ставим."
   },
   {
    "bad": "If I had a phone, I will call for help.",
    "good": "If I had a phone, I would call for help.",
    "why": "2-й тип — *would*, не will."
   },
   {
    "bad": "If he knew the way, he would helped us.",
    "good": "If he knew the way, he would help us.",
    "why": "После would — глагол в начальной форме."
   }
  ],
  "remember": "{b:if} + прошедшее → {p:would / could / might} + V. 'd = would: I'd, we'd.",
  "note": "Прошедшее после if здесь не значит прошлое: If I *had* a boat — «если бы у меня *сейчас* была лодка». Спрашиваем так: What *would* you do if you *saw* a fire?",
  "examples": [
   {
    "en": "If I saw a snake in the garden, I would call my dad.",
    "ru": "Если бы я увидел змею в саду, я бы позвал папу."
   },
   {
    "en": "If we had a torch, we could find the path.",
    "ru": "Если бы у нас был фонарик, мы могли бы найти тропинку."
   },
   {
    "en": "If you went out in this storm, you might get hurt.",
    "ru": "Если бы ты вышел в такую бурю, ты, возможно, пострадал бы."
   },
   {
    "en": "What would you do if you found a wallet in the street?",
    "ru": "Что бы ты сделал, если бы нашёл кошелёк на улице?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "В части с if — Past Simple. В результате — would / could / might + глагол в начальной форме.",
   "items": [
    {
     "q": "If I ___ a snake in the garden, I would call my dad.",
     "opts": [
      {
       "t": "saw",
       "ok": true,
       "why": "2-й тип: после *if* — Past Simple: *If I saw*, «если бы я увидел»."
      },
      {
       "t": "see",
       "why": "*see* — настоящее время (1-й тип, реальное). Здесь «если бы»: *If I saw*."
      },
      {
       "t": "would see",
       "why": "would в часть с if не ставим. Нужно *saw*."
      }
     ],
     "retry": {
      "q": "If we ___ lost in the forest, we would follow the river.",
      "opts": [
       {
        "t": "got",
        "ok": true,
        "why": "2-й тип: после *if* — Past Simple: *If we got lost*, «если бы мы заблудились»."
       },
       {
        "t": "get",
        "why": "*get* — настоящее время (1-й тип, реальное). Здесь «если бы»: *If we got*."
       },
       {
        "t": "would get",
        "why": "would в часть с if не ставим. Нужно *got*."
       }
      ]
     }
    },
    {
     "q": "If you found a wallet in the street, what ___ you do?",
     "opts": [
      {
       "t": "would",
       "ok": true,
       "why": "Результат во 2-м типе — *would*: «что бы ты сделал?»"
      },
      {
       "t": "will",
       "why": "*will* — для реального будущего (1-й тип). Здесь мы представляем: *would*."
      },
      {
       "t": "did",
       "why": "*did* — о прошлом. Здесь «что бы ты сделал» → *would*."
      }
     ],
     "retry": {
      "q": "If Kate had a million pounds, she ___ a house by the sea.",
      "opts": [
       {
        "t": "would buy",
        "ok": true,
        "why": "Результат во 2-м типе — *would* + V: «купила бы»."
       },
       {
        "t": "will buy",
        "why": "*will* — для реального будущего (1-й тип). Миллиона у Кейт нет: *would buy*."
       },
       {
        "t": "bought",
        "why": "*bought* — прошедшее. Результат «купила бы» → *would buy*."
       }
      ]
     }
    },
    {
     "q": "If we had a torch, we ___ see the path.",
     "opts": [
      {
       "t": "could",
       "ok": true,
       "why": "*could* + V — «могли бы»: *we could see*."
      },
      {
       "t": "can",
       "why": "*can* — о реальном. Фонарика нет, мы представляем: *could*."
      },
      {
       "t": "would can",
       "why": "Такого сочетания нет. «Могли бы» — просто *could*."
      }
     ],
     "retry": {
      "q": "If Tom knew first aid, he ___ help the injured man.",
      "opts": [
       {
        "t": "could",
        "ok": true,
        "why": "*could* + V — «мог бы»: *he could help*."
       },
       {
        "t": "can",
        "why": "*can* — о реальном. Том не знает первую помощь, мы представляем: *could*."
       },
       {
        "t": "would can",
        "why": "Такого сочетания нет. «Мог бы» — просто *could*."
       }
      ]
     }
    },
    {
     "q": "If you went out in this storm, you ___ get hurt.",
     "opts": [
      {
       "t": "might",
       "ok": true,
       "why": "*might* + V — «возможно, …бы»: *you might get hurt*."
      },
      {
       "t": "will",
       "why": "*will* — для реального будущего (1-й тип). Здесь «если бы ты вышел» → *might* или would."
      },
      {
       "t": "might to",
       "why": "После might — глагол без to: *might get*."
      }
     ],
     "retry": {
      "q": "If Ben ate those berries, he ___ get ill.",
      "opts": [
       {
        "t": "might",
        "ok": true,
        "why": "*might* + V — «возможно, заболел бы»: *he might get ill*."
       },
       {
        "t": "will",
        "why": "*will* — для реального будущего (1-й тип). Здесь «если бы он съел» → *might* или would."
       },
       {
        "t": "might to",
        "why": "После might — глагол без to: *might get*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в нужной форме. Сокращения (didn't, wouldn't, 'd) тоже засчитаем.",
   "hint": "Часть с if — Past Simple (didn't + V). Результат — would (not) + V; can → could + V.",
   "items": [
    {
     "q": "If I ___ (have) my phone with me, I would call the police.",
     "answers": [
      "had"
     ],
     "why": "2-й тип: после *if* — Past Simple: have → *had*.",
     "wrong": [
      {
       "a": [
        "have",
        "has"
       ],
       "why": "Настоящее время — это 1-й тип. Здесь «если бы был телефон»: *had*."
      },
      {
       "a": [
        "would have"
       ],
       "why": "would в часть с if не ставим: *had*."
      },
      {
       "a": [
        "haved"
       ],
       "why": "have — неправильный глагол: *had*."
      }
     ],
     "other": "После if — Past Simple.",
     "retry": {
      "q": "If Mark ___ (know) the way, he would take us to the cave.",
      "answers": [
       "knew"
      ],
      "why": "2-й тип: после *if* — Past Simple: know → *knew*.",
      "wrong": [
       {
        "a": [
         "knows",
         "know"
        ],
        "why": "Настоящее время — это 1-й тип. Здесь «если бы знал»: *knew*."
       },
       {
        "a": [
         "would know"
        ],
        "why": "would в часть с if не ставим: *knew*."
       },
       {
        "a": [
         "knowed",
         "known"
        ],
        "why": "know — неправильный глагол: know — *knew*."
       }
      ],
      "other": "После if — Past Simple."
     }
    },
    {
     "q": "If you saw a bear in the woods, you ___ (not/run). You would stand still.",
     "answers": [
      "wouldn't run",
      "would not run"
     ],
     "why": "Результат во 2-м типе: *wouldn't* + V — «не побежал бы».",
     "wrong": [
      {
       "a": [
        "won't run",
        "will not run"
       ],
       "why": "*won't* — для реального будущего (1-й тип). Здесь «если бы»: *wouldn't run*."
      },
      {
       "a": [
        "didn't run",
        "did not run"
       ],
       "why": "Past Simple — для части с if. В результате: *wouldn't run*."
      },
      {
       "a": [
        "wouldn't ran",
        "would not ran"
       ],
       "why": "После wouldn't — начальная форма: *run*."
      }
     ],
     "other": "Результат: wouldn't + V.",
     "retry": {
      "q": "If we found a lost puppy, we ___ (not/leave) it in the street.",
      "answers": [
       "wouldn't leave",
       "would not leave"
      ],
      "why": "Результат во 2-м типе: *wouldn't* + V — «не оставили бы».",
      "wrong": [
       {
        "a": [
         "won't leave",
         "will not leave"
        ],
        "why": "*won't* — для реального будущего (1-й тип). Здесь «если бы»: *wouldn't leave*."
       },
       {
        "a": [
         "didn't leave",
         "did not leave"
        ],
        "why": "Past Simple — для части с if. В результате: *wouldn't leave*."
       },
       {
        "a": [
         "wouldn't left",
         "would not left"
        ],
        "why": "После wouldn't — начальная форма: *leave*."
       }
      ],
      "other": "Результат: wouldn't + V."
     }
    },
    {
     "q": "If you ___ (not/live) so far away, I could visit you every day.",
     "answers": [
      "didn't live",
      "did not live"
     ],
     "why": "Отрицание в части с if — *didn't* + V: «если бы ты не жил так далеко».",
     "wrong": [
      {
       "a": [
        "don't live",
        "do not live"
       ],
       "why": "Настоящее время — это 1-й тип. Здесь «если бы»: *didn't live*."
      },
      {
       "a": [
        "wouldn't live",
        "would not live"
       ],
       "why": "would в часть с if не ставим: *didn't live*."
      },
      {
       "a": [
        "didn't lived",
        "did not lived"
       ],
       "why": "После didn't — начальная форма: *live*."
      }
     ],
     "other": "После if — didn't + V.",
     "retry": {
      "q": "If Dad ___ (not/work) at night, he could help us with the project.",
      "answers": [
       "didn't work",
       "did not work"
      ],
      "why": "Отрицание в части с if — *didn't* + V: «если бы папа не работал по ночам».",
      "wrong": [
       {
        "a": [
         "doesn't work",
         "does not work",
         "don't work",
         "do not work"
        ],
        "why": "Настоящее время — это 1-й тип. Здесь «если бы»: *didn't work*."
       },
       {
        "a": [
         "wouldn't work",
         "would not work"
        ],
        "why": "would в часть с if не ставим: *didn't work*."
       },
       {
        "a": [
         "didn't worked",
         "did not worked"
        ],
        "why": "После didn't — начальная форма: *work*."
       }
      ],
      "other": "После if — didn't + V."
     }
    },
    {
     "q": "If I spoke English well, I ___ (can/get) a job in London.",
     "answers": [
      "could get",
      "would be able to get"
     ],
     "why": "can во 2-м типе → *could* + V: «мог бы получить».",
     "wrong": [
      {
       "a": [
        "can get"
       ],
       "why": "*can* — о реальном. Здесь «если бы»: *could get*."
      },
      {
       "a": [
        "would can get",
        "would could get"
       ],
       "why": "would с can не сочетается. «Мог бы» — *could get*."
      },
      {
       "a": [
        "could got",
        "could to get"
       ],
       "why": "После could — начальная форма без to: *could get*."
      }
     ],
     "other": "can → could + V.",
     "retry": {
      "q": "If we had a boat, we ___ (can/sail) to the island.",
      "answers": [
       "could sail",
       "would be able to sail"
      ],
      "why": "can во 2-м типе → *could* + V: «могли бы доплыть».",
      "wrong": [
       {
        "a": [
         "can sail"
        ],
        "why": "*can* — о реальном. Лодки нет: *could sail*."
       },
       {
        "a": [
         "would can sail",
         "would could sail"
        ],
        "why": "would с can не сочетается. «Могли бы» — *could sail*."
       },
       {
        "a": [
         "could sailed",
         "could to sail"
        ],
        "why": "После could — начальная форма без to: *could sail*."
       }
      ],
      "other": "can → could + V."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что бы ты сделал?",
   "say": "Соедини ситуацию с разумным поступком.",
   "hint": "Условие — if + Past Simple, результат — would + V. Подбери то, что логично.",
   "items": [
    {
     "pairs": [
      {
       "l": "If I found a wallet in the street,",
       "r": "I would take it to the police.",
       "why": "Нашёл бы кошелёк — отнёс бы в полицию."
      },
      {
       "l": "If a stranger offered me a lift,",
       "r": "I wouldn't get in the car.",
       "why": "Незнакомец предложил бы подвезти — не сел бы в машину."
      },
      {
       "l": "If I smelt smoke at night,",
       "r": "I would wake everyone up.",
       "why": "Почувствовал бы дым ночью — разбудил бы всех."
      },
      {
       "l": "If my friend fell into the river,",
       "r": "I would throw him a rope.",
       "why": "Друг упал бы в реку — бросил бы ему верёвку."
      },
      {
       "l": "If I saw a spider in the bath,",
       "r": "I would ask my brother to take it outside.",
       "why": "Увидел бы паука в ванне — попросил бы брата вынести его."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "If I got lost in a big city,",
        "r": "I would ask a police officer for help.",
        "why": "Потерялся бы в городе — попросил бы помощи у полицейского."
       },
       {
        "l": "If our car broke down at night,",
        "r": "we would call our dad.",
        "why": "Машина сломалась бы ночью — позвонили бы папе."
       },
       {
        "l": "If I cut my finger,",
        "r": "I would put a plaster on it.",
        "why": "Порезал бы палец — наклеил бы пластырь."
       },
       {
        "l": "If someone tried to steal my bag,",
        "r": "I would shout for help.",
        "why": "Кто-то попытался бы украсть сумку — я бы позвал на помощь."
       },
       {
        "l": "If the lights went out,",
        "r": "I would use my torch.",
        "why": "Погас бы свет — я бы включил фонарик."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Как на самом деле?",
   "say": "Прочитай, что говорит герой, и реши: верно или нет?",
   "hint": "2-й тип — о том, чего на самом деле нет. If I had a dog → собаки нет.",
   "items": [
    {
     "q": "*Alex:* «If I had a dog, I would take it for walks every day. If I lived near the sea, I could swim every morning.» Верно ли это?",
     "rows": [
      {
       "s": "Alex has got a dog.",
       "ok": false,
       "why": "If I *had* a dog — «если бы у меня была собака». Значит, собаки *нет*.",
       "brief": "«Если бы была» — значит, нет."
      },
      {
       "s": "Alex lives near the sea.",
       "ok": false,
       "why": "If I *lived* near the sea — «если бы я жил у моря». Значит, он живёт *не у моря*.",
       "brief": "«Если бы жил» — значит, не живёт."
      },
      {
       "s": "Alex is imagining things.",
       "ok": true,
       "why": "2-й тип — о воображаемом: Алекс *представляет*, как было бы.",
       "brief": "Да, он представляет."
      },
      {
       "s": "Alex swims every morning.",
       "ok": false,
       "why": "I *could* swim — «я мог бы плавать». Значит, сейчас он *не* плавает каждое утро.",
       "brief": "«Мог бы» — значит, не плавает."
      },
      {
       "s": "Alex is talking about now, not about the past.",
       "ok": true,
       "why": "Past Simple после if во 2-м типе — о *настоящем*: «если бы у меня (сейчас) была собака».",
       "brief": "Да, это о настоящем."
      }
     ],
     "why": "Во 2-м типе всё наоборот: had → на деле нет, lived → на деле не живёт. Речь о настоящем.",
     "retry": {
      "q": "*Nina:* «If I knew how to swim, I would go sailing with my friends. If my parents let me, I might join the sailing club.» Верно ли это?",
      "rows": [
       {
        "s": "Nina can swim.",
        "ok": false,
        "why": "If I *knew* how to swim — «если бы я умела плавать». Значит, она *не умеет*.",
        "brief": "«Если бы умела» — значит, не умеет."
       },
       {
        "s": "Nina goes sailing with her friends.",
        "ok": false,
        "why": "I *would go* sailing — «я бы ходила». Значит, сейчас она *не ходит*.",
        "brief": "«Ходила бы» — значит, не ходит."
       },
       {
        "s": "Nina's parents let her join the sailing club.",
        "ok": false,
        "why": "If my parents *let* me — «если бы родители разрешили». Значит, пока *не разрешают*.",
        "brief": "«Если бы разрешили» — значит, не разрешают."
       },
       {
        "s": "Nina is talking about an imaginary situation.",
        "ok": true,
        "why": "2-й тип — о воображаемом: Нина *представляет*, как было бы.",
        "brief": "Да, она представляет."
       },
       {
        "s": "Nina is talking about her past.",
        "ok": false,
        "why": "Past Simple после if во 2-м типе — о *настоящем*, а не о прошлом.",
        "brief": "Это о настоящем."
       }
      ],
      "why": "Во 2-м типе всё наоборот: knew → на деле не умеет, let → на деле не разрешают. Речь о настоящем."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "if + Past Simple; результат — would / could / might + V. В вопросе would идёт перед you.",
   "items": [
    {
     "ru": "Если бы я увидел акулу, я бы поплыл к берегу.",
     "words": [
      "if",
      "I",
      "saw",
      "a",
      "shark",
      "I",
      "would",
      "swim",
      "to",
      "the",
      "shore"
     ],
     "extra": [
      "see"
     ],
     "answer": "If I saw a shark, I would swim to the shore.",
     "alt": [
      "I would swim to the shore if I saw a shark."
     ],
     "why": "Условие: *If I saw* (Past Simple), результат: *would swim*.",
     "extraWhy": {
      "see": "*see* — настоящее время (1-й тип). Во 2-м типе после if — Past Simple: *saw*."
     },
     "other": "Схема: If + кто + Past Simple, кто + would + V.",
     "retry": {
      "ru": "Если бы у нас была карта, мы бы не заблудились.",
      "words": [
       "if",
       "we",
       "had",
       "a",
       "map",
       "we",
       "wouldn't",
       "get",
       "lost"
      ],
      "extra": [
       "have"
      ],
      "answer": "If we had a map, we wouldn't get lost.",
      "alt": [
       "We wouldn't get lost if we had a map."
      ],
      "why": "Условие: *If we had* (Past Simple), результат: *wouldn't get lost*.",
      "extraWhy": {
       "have": "*have* — настоящее время (1-й тип). Во 2-м типе после if — Past Simple: *had*."
      },
      "other": "Схема: If + кто + Past Simple, кто + would + V."
     }
    },
    {
     "ru": "Что бы ты сделал, если бы увидел пожар?",
     "words": [
      "what",
      "would",
      "you",
      "do",
      "if",
      "you",
      "saw",
      "a",
      "fire"
     ],
     "extra": [
      "will"
     ],
     "answer": "What would you do if you saw a fire?",
     "alt": [
      "If you saw a fire, what would you do?"
     ],
     "why": "Вопрос: *What would you do* + *if you saw* (Past Simple).",
     "extraWhy": {
      "will": "*will* — для реального будущего. «Что бы ты сделал» — *would*."
     },
     "other": "Схема вопроса: What + would + you + V + if + кто + Past Simple?",
     "retry": {
      "ru": "Куда бы ты пошёл, если бы потерялся в городе?",
      "words": [
       "where",
       "would",
       "you",
       "go",
       "if",
       "you",
       "got",
       "lost",
       "in",
       "the",
       "city"
      ],
      "extra": [
       "get"
      ],
      "answer": "Where would you go if you got lost in the city?",
      "alt": [
       "If you got lost in the city, where would you go?"
      ],
      "why": "Вопрос: *Where would you go* + *if you got lost* (Past Simple).",
      "extraWhy": {
       "get": "*get* — настоящее время. Во 2-м типе после if — Past Simple: *got*."
      },
      "other": "Схема вопроса: Where + would + you + V + if + кто + Past Simple?"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Прошедшее в части с if",
   "hint": "Смотри только на части с if. Would, could, might и глаголы после них не отмечай.",
   "items": [
    {
     "text": "What would you do in an emergency? If I saw a fire, I would call 999. If my friend fell and hurt his leg, I could help him. If a stranger stopped me in the street, I might ask him what he wanted.",
     "ok": [
      9,
      19,
      21,
      31
     ],
     "notes": {
      "13": "*would call* — результат («позвонил бы»), а не часть с if.",
      "25": "*could help* — результат («мог бы помочь»), а не часть с if.",
      "42": "*wanted* — прошедшее, но оно не в части с if: это «чего он хочет»."
     },
     "task": "Нажми на все глаголы в прошедшем времени, которые стоят в части с *if*.",
     "why": "Во 2-м типе после if — Past Simple (saw, fell, hurt, stopped), хотя речь не о прошлом. В результате — would / could / might + V.",
     "retry": {
      "text": "Imagine you are on a desert island. If you had a knife, you could build a hut. If you found fresh water, you would drink it. If a ship passed, you might wave and shout.",
      "ok": [
       9,
       19,
       29
      ],
      "notes": {
       "13": "*could build* — результат («мог бы построить»), а не часть с if.",
       "32": "*wave* — после might, это результат, и форма не прошедшая."
      },
      "task": "Нажми на все глаголы в прошедшем времени, которые стоят в части с *if*.",
      "why": "Во 2-м типе после if — Past Simple (had, found, passed), хотя речь не о прошлом. В результате — would / could / might + V."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "На самом деле → если бы",
   "say": "Скажи, что было бы, если бы всё было иначе. Сокращения ('d, didn't, wouldn't) тоже засчитаем.",
   "hint": "Всё наоборот: don't have → If I had; can't → could. После if — Past Simple, в результате — would / could + V.",
   "items": [
    {
     "src": "I don't have a map, so I can't find the way.",
     "task": "Начни с *If I had…*",
     "answers": [
      "If I had a map, I could find the way.",
      "If I had a map, I would find the way.",
      "If I had a map, I would be able to find the way."
     ],
     "why": "Карты нет → *If I had a map*; не могу найти → *I could find the way*.",
     "wrong": [
      {
       "a": [
        "If I had a map, I can find the way.",
        "If I had a map, I will find the way."
       ],
       "why": "can / will — о реальном. Во 2-м типе: *could* или *would*."
      },
      {
       "a": [
        "If I have a map, I could find the way.",
        "If I would have a map, I could find the way."
       ],
       "why": "После if — Past Simple: *If I had*."
      },
      {
       "a": [
        "If I had a map, I couldn't find the way.",
        "If I had a map, I could not find the way."
       ],
       "why": "Всё наоборот: на деле не могу → в «если бы» *could*."
      }
     ],
     "other": "Нужно: If I had a map, I could find the way.",
     "retry": {
      "src": "Tom doesn't know first aid, so he can't help.",
      "task": "Начни с *If Tom knew…*",
      "answers": [
       "If Tom knew first aid, he could help.",
       "If Tom knew first aid, he would help.",
       "If Tom knew first aid, he would be able to help."
      ],
      "why": "Не знает → *If Tom knew*; не может помочь → *he could help*.",
      "wrong": [
       {
        "a": [
         "If Tom knew first aid, he can help.",
         "If Tom knew first aid, he will help."
        ],
        "why": "can / will — о реальном. Во 2-м типе: *could* или *would*."
       },
       {
        "a": [
         "If Tom knows first aid, he could help.",
         "If Tom would know first aid, he could help."
        ],
        "why": "После if — Past Simple: *If Tom knew*."
       },
       {
        "a": [
         "If Tom knew first aid, he couldn't help.",
         "If Tom knew first aid, he could not help."
        ],
        "why": "Всё наоборот: на деле не может → в «если бы» *could*."
       }
      ],
      "other": "Нужно: If Tom knew first aid, he could help."
     }
    },
    {
     "src": "We don't have a car, so we don't go to the mountains.",
     "task": "Начни с *If we had…*",
     "answers": [
      "If we had a car, we would go to the mountains.",
      "If we had a car, we could go to the mountains."
     ],
     "why": "Машины нет → *If we had a car*; не ездим → *we would go*.",
     "wrong": [
      {
       "a": [
        "If we had a car, we will go to the mountains."
       ],
       "why": "*will* — для реального. Во 2-м типе: *would go*."
      },
      {
       "a": [
        "If we had a car, we wouldn't go to the mountains.",
        "If we had a car, we would not go to the mountains."
       ],
       "why": "Всё наоборот: на деле не ездим → в «если бы» *would go*."
      },
      {
       "a": [
        "If we had a car, we would went to the mountains."
       ],
       "why": "После would — начальная форма: *go*."
      }
     ],
     "other": "Нужно: If we had a car, we would go to the mountains.",
     "retry": {
      "src": "Lisa doesn't have a phone, so she doesn't call her friends.",
      "task": "Начни с *If Lisa had…*",
      "answers": [
       "If Lisa had a phone, she would call her friends.",
       "If Lisa had a phone, she could call her friends."
      ],
      "why": "Телефона нет → *If Lisa had a phone*; не звонит → *she would call*.",
      "wrong": [
       {
        "a": [
         "If Lisa had a phone, she will call her friends."
        ],
        "why": "*will* — для реального. Во 2-м типе: *would call*."
       },
       {
        "a": [
         "If Lisa had a phone, she wouldn't call her friends.",
         "If Lisa had a phone, she would not call her friends."
        ],
        "why": "Всё наоборот: на деле не звонит → в «если бы» *would call*."
       },
       {
        "a": [
         "If Lisa had a phone, she would called her friends.",
         "If Lisa had a phone, she would calls her friends."
        ],
        "why": "После would — начальная форма: *call*."
       }
      ],
      "other": "Нужно: If Lisa had a phone, she would call her friends."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Игра «Что бы ты сделал?»",
   "hint": "Вопрос: What would you do if you + Past Simple? Ответ: I would / could / might + V.",
   "items": [
    {
     "names": [
      "Jake",
      "Emma"
     ],
     "scene": "Джейк и Эмма в летнем лагере играют в игру «Что бы ты сделал, если…?»",
     "lines": [
      {
       "who": 0,
       "t": "OK, Emma. What would you do if you ___ a snake in your tent?",
       "opts": [
        {
         "t": "found",
         "ok": true,
         "why": "После *if* во 2-м типе — Past Simple: *if you found*."
        },
        {
         "t": "find",
         "why": "*find* — настоящее (1-й тип). Здесь «если бы нашла»: *found*."
        },
        {
         "t": "would find",
         "why": "would в часть с if не ставим: *found*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I ___ out and call the camp leader!",
       "opts": [
        {
         "t": "would run",
         "ok": true,
         "why": "Результат во 2-м типе — *would* + V: «выбежала бы»."
        },
        {
         "t": "will run",
         "why": "*will* — для реального будущего. Это игра «что бы ты сделал»: *would run*."
        },
        {
         "t": "ran",
         "why": "*ran* — прошедшее. Результат «выбежала бы» → *would run*."
        }
       ]
      },
      {
       "who": 1,
       "t": "My turn. If you lost your phone on a school trip, what ___ you do?",
       "opts": [
        {
         "t": "would",
         "ok": true,
         "why": "Вопрос во 2-м типе — *what would you do*."
        },
        {
         "t": "will",
         "why": "*will* — для реального будущего. Это воображаемая ситуация: *would*."
        },
        {
         "t": "did",
         "why": "*did* — о прошлом. «Что бы ты сделал» → *would*."
        }
       ]
      },
      {
       "who": 0,
       "t": "I would ask my teacher for help. Then she ___ call my parents.",
       "opts": [
        {
         "t": "could",
         "ok": true,
         "why": "*could* + V — «могла бы позвонить»."
        },
        {
         "t": "can",
         "why": "*can* — о реальном. Здесь воображаемая ситуация: *could*."
        },
        {
         "t": "could to",
         "why": "После could — глагол без to: *could call*."
        }
       ]
      }
     ],
     "why": "Во 2-м типе: if + Past Simple (found, lost), результат — would / could + V.",
     "retry": {
      "names": [
       "Sophie",
       "Max"
      ],
      "scene": "Софи и Макс представляют, что попали на необитаемый остров.",
      "lines": [
       {
        "who": 0,
        "t": "Max, what would you do if your boat ___ near a desert island?",
        "opts": [
         {
          "t": "sank",
          "ok": true,
          "why": "После *if* во 2-м типе — Past Simple: sink — *sank*."
         },
         {
          "t": "sinks",
          "why": "*sinks* — настоящее (1-й тип). Здесь «если бы утонула»: *sank*."
         },
         {
          "t": "would sink",
          "why": "would в часть с if не ставим: *sank*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I ___ a fire and wait for a ship.",
        "opts": [
         {
          "t": "would make",
          "ok": true,
          "why": "Результат во 2-м типе — *would* + V: «развёл бы»."
         },
         {
          "t": "will make",
          "why": "*will* — для реального будущего. Здесь «что бы ты сделал»: *would make*."
         },
         {
          "t": "made",
          "why": "*made* — прошедшее. Результат «развёл бы» → *would make*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And if no ship ___, what would you do?",
        "opts": [
         {
          "t": "came",
          "ok": true,
          "why": "После *if* во 2-м типе — Past Simple: come — *came*."
         },
         {
          "t": "comes",
          "why": "*comes* — настоящее (1-й тип). Здесь «если бы не пришёл»: *came*."
         },
         {
          "t": "would come",
          "why": "would в часть с if не ставим: *came*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I'm not sure. I ___ build a raft.",
        "opts": [
         {
          "t": "might",
          "ok": true,
          "why": "*might* + V — «возможно, построил бы»: Макс не уверен."
         },
         {
          "t": "will",
          "why": "*will* — для реального будущего. Здесь воображаемая ситуация: *might*."
         },
         {
          "t": "might to",
          "why": "После might — глагол без to: *might build*."
         }
        ]
       }
      ],
      "why": "Во 2-м типе: if + Past Simple (sank, came), результат — would / might + V."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Реально или «если бы»?",
   "say": "Разложи предложения: это может реально случиться или мы только представляем?",
   "hint": "1-й тип: if + Present Simple, will. 2-й тип: if + Past Simple, would.",
   "items": [
    {
     "cols": [
      "1-й тип — реально",
      "2-й тип — представляем"
     ],
     "why": "1-й тип — реальная ситуация (if + Present, will). 2-й тип — воображаемая (if + Past, would).",
     "cards": [
      {
       "t": "If it rains tomorrow, we'll stay at home.",
       "c": 0,
       "why": "Дождь реально может пойти: *rains … 'll*."
      },
      {
       "t": "If I had wings, I would fly to school.",
       "c": 1,
       "why": "Крыльев нет — представляем: *had … would*."
      },
      {
       "t": "If you hurry, you'll catch the bus.",
       "c": 0,
       "why": "Успеть реально: *hurry … 'll*."
      },
      {
       "t": "If I lived on the moon, I wouldn't go to school.",
       "c": 1,
       "why": "Жить на Луне — воображаемое: *lived … wouldn't*."
      },
      {
       "t": "If Dad gets a day off, we'll go fishing.",
       "c": 0,
       "why": "Выходной у папы реально может быть: *gets … 'll*."
      },
      {
       "t": "If a dinosaur walked into our classroom, we would run away.",
       "c": 1,
       "why": "Динозавр в классе — воображаемое: *walked … would*."
      }
     ],
     "retry": {
      "cols": [
       "1-й тип — реально",
       "2-й тип — представляем"
      ],
      "why": "1-й тип — реальная ситуация (if + Present, will). 2-й тип — воображаемая (if + Past, would).",
      "cards": [
       {
        "t": "If the sea is calm, we'll go sailing.",
        "c": 0,
        "why": "Спокойное море — реально: *is … 'll*."
       },
       {
        "t": "If I had a million pounds, I would buy an island.",
        "c": 1,
        "why": "Миллиона нет — представляем: *had … would*."
       },
       {
        "t": "If you leave now, you'll be on time.",
        "c": 0,
        "why": "Выйти сейчас — реально: *leave … 'll*."
       },
       {
        "t": "If animals could talk, I would ask my cat a lot of questions.",
        "c": 1,
        "why": "Животные не говорят — воображаемое: *could … would*."
       },
       {
        "t": "If Kate calls, I'll tell her the news.",
        "c": 0,
        "why": "Кейт реально может позвонить: *calls … 'll*."
       },
       {
        "t": "If I met a famous film star, I would ask for a photo.",
        "c": 1,
        "why": "Встреча со звездой — маловероятная, представляем: *met … would*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "if + Past Simple; результат — would / could + глагол в начальной форме.",
   "items": [
    {
     "s": "If I find a lion in my garden, I would call the zoo.",
     "bad": 2,
     "fix": [
      "found"
     ],
     "why": "2-й тип: после *if* — Past Simple: find — *found*.",
     "wrong": [
      {
       "a": [
        "finded",
        "would find"
       ],
       "why": "Нужно Past Simple: find — *found* (без would)."
      }
     ],
     "retry": {
      "s": "If we have a boat, we would sail to the island.",
      "bad": 2,
      "fix": [
       "had"
      ],
      "why": "2-й тип: после *if* — Past Simple: have — *had*.",
      "wrong": [
       {
        "a": [
         "haved",
         "would have"
        ],
        "why": "Нужно Past Simple: have — *had* (без would)."
       }
      ]
     }
    },
    {
     "s": "If you saw a fire, will you call 999?",
     "bad": 5,
     "fix": [
      "would"
     ],
     "why": "Вопрос во 2-м типе — *would you call?*",
     "wrong": [
      {
       "a": [
        "did",
        "do"
       ],
       "why": "Нужно «позвонил бы» → *would*."
      }
     ],
     "retry": {
      "s": "If Mia knew the answer, she will tell us.",
      "bad": 6,
      "fix": [
       "would"
      ],
      "why": "Результат во 2-м типе — *would tell*.",
      "wrong": [
       {
        "a": [
         "can",
         "did"
        ],
        "why": "Нужно «сказала бы» → *would*."
       }
      ]
     }
    },
    {
     "s": "If Jack had a bike, he could rode to school.",
     "bad": 7,
     "fix": [
      "ride"
     ],
     "why": "После *could* — начальная форма: *could ride*.",
     "wrong": [
      {
       "a": [
        "rides",
        "riding",
        "ridden"
       ],
       "why": "После could — начальная форма: *ride*."
      }
     ],
     "retry": {
      "s": "If I lost my keys, I would called my mum.",
      "bad": 7,
      "fix": [
       "call"
      ],
      "why": "После *would* — начальная форма: *would call*.",
      "wrong": [
       {
        "a": [
         "calls",
         "calling"
        ],
        "why": "После would — начальная форма: *call*."
       }
      ]
     }
    }
   ]
  }
 ]
};
