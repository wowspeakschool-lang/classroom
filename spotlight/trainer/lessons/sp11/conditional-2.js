/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-conditional-2",
 "grade": 11,
 "group": "10+",
 "module": "Module 7 · In days to come",
 "topic": "Conditionals (Type 2)",
 "title": "Conditionals Type 2: If I had a car, I would drive",
 "video": "10+/10+/Health+Conditionals 2,3/Health+Conditionals 2, 3 27.11.mp4",
 "memo": {
  "rule": "*Если бы…* — 2-й тип условных предложений. Представляем то, чего *сейчас нет*, или то, что *вряд ли* случится. После *if* глагол в прошедшем времени, а речь — о настоящем или будущем.",
  "table": {
   "head": [
    "Часть",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "*if* — условие\n«если бы»",
     "{b:Past Simple}\n(V2 / didn't + V)",
     "If I {b:had} more money,\nЕсли бы у меня было больше денег,"
    ],
    [
     "результат\n«…бы»",
     "{p:would} + V",
     "I {p:would travel} the world.\nя бы путешествовал по миру."
    ],
    [
     "«мог бы»",
     "{p:could} + V",
     "I {p:could study} abroad.\nя мог бы учиться за границей."
    ],
    [
     "«возможно,\n…бы»",
     "{p:might} + V",
     "I {p:might buy} a flat.\nя, возможно, купил бы квартиру."
    ]
   ]
  },
  "tables": [
   {
    "title": "1-й или 2-й тип?",
    "head": [
     "",
     "Пример",
     "Смысл"
    ],
    "rows": [
     [
      "1-й тип",
      "If I {g:get} the job, I {g:will} move.\nЕсли я получу работу, я перееду.",
      "реально, вполне может быть"
     ],
     [
      "2-й тип",
      "If I {b:got} the job, I {p:would} move.\nЕсли бы я получил работу, я бы переехал.",
      "вряд ли или сейчас не так"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "If I would have a car, I would drive to school.",
    "good": "If I had a car, I would drive to school.",
    "why": "После *if* — Past Simple, would только во второй части."
   },
   {
    "bad": "If I had more time, I will learn Spanish.",
    "good": "If I had more time, I would learn Spanish.",
    "why": "2-й тип: во второй части *would*, не will."
   },
   {
    "bad": "If she knows the answer, she would tell us.",
    "good": "If she knew the answer, she would tell us.",
    "why": "Во второй части would — значит, после if прошедшее."
   }
  ],
  "remember": "Глагол после *if* — в прошедшем ({b:had, knew, didn't live}), но речь о *сейчас или будущем*. Во второй части — {p:would / could / might} + глагол.",
  "note": "Части можно поменять местами: I would travel the world if I had more money (тогда без запятой). I'd = I would, wouldn't = would not.",
  "examples": [
   {
    "en": "If I had more free time, I would learn to play the guitar.",
    "ru": "Если бы у меня было больше свободного времени, я бы научился играть на гитаре."
   },
   {
    "en": "If she spoke French, she could get a job in Paris.",
    "ru": "Если бы она говорила по-французски, она могла бы найти работу в Париже."
   },
   {
    "en": "If we didn't live so far away, we would visit you more often.",
    "ru": "Если бы мы жили не так далеко, мы бы навещали тебя чаще."
   },
   {
    "en": "What would you do if you won a million pounds?",
    "ru": "Что бы ты сделал, если бы выиграл миллион фунтов?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "После *if* — Past Simple (had, lived, knew). Во второй части — *would / could / might* + глагол.",
   "items": [
    {
     "q": "If I ___ more free time, I would learn to play the guitar.",
     "opts": [
      {
       "t": "had",
       "ok": true,
       "why": "2-й тип: после *if* — Past Simple: If I *had*."
      },
      {
       "t": "have",
       "why": "*have* — настоящее, так говорят в 1-м типе (с will). Во второй части would — нужно прошедшее: *had*."
      },
      {
       "t": "would have",
       "why": "would после if не ставят — только во второй части. Нужно: If I *had*."
      }
     ],
     "retry": {
      "q": "If we ___ in a big city, we would go to the theatre more often.",
      "opts": [
       {
        "t": "lived",
        "ok": true,
        "why": "2-й тип: после *if* — Past Simple: If we *lived*."
       },
       {
        "t": "live",
        "why": "*live* — настоящее, так говорят в 1-м типе (с will). Во второй части would — нужно прошедшее: *lived*."
       },
       {
        "t": "would live",
        "why": "would после if не ставят — только во второй части. Нужно: If we *lived*."
       }
      ]
     }
    },
    {
     "q": "If Tom knew the answer, he ___ us.",
     "opts": [
      {
       "t": "would tell",
       "ok": true,
       "why": "После *If Tom knew* — результат 2-го типа: *would tell*."
      },
      {
       "t": "will tell",
       "why": "*will* — 1-й тип, реальное будущее. После If… knew — *would tell*."
      },
      {
       "t": "tells",
       "why": "Во второй части 2-го типа нужно *would* + глагол: *would tell*."
      }
     ],
     "retry": {
      "q": "If my parents gave me more pocket money, I ___ a new laptop.",
      "opts": [
       {
        "t": "would buy",
        "ok": true,
        "why": "После *If my parents gave* — результат 2-го типа: *would buy*."
       },
       {
        "t": "will buy",
        "why": "*will* — 1-й тип, реальное будущее. После If… gave — *would buy*."
       },
       {
        "t": "bought",
        "why": "Во второй части 2-го типа нужно *would* + глагол: *would buy*."
       }
      ]
     }
    },
    {
     "q": "У Сэма нет машины. Что он скажет другу?",
     "opts": [
      {
       "t": "If I had a car, I would drive you to the station.",
       "ok": true,
       "why": "Машины нет — ситуация воображаемая: *If I had…, I would drive*."
      },
      {
       "t": "If I have a car, I will drive you to the station.",
       "why": "Это 1-й тип — как будто машина вполне может быть. Но её нет — нужен 2-й тип: If I *had*…, I *would* drive."
      },
      {
       "t": "If I had a car, I will drive you to the station.",
       "why": "Части не сочетаются: после If I had — *would* drive, а не will."
      }
     ],
     "retry": {
      "q": "Кейт почти не говорит по-испански. Что она скажет?",
      "opts": [
       {
        "t": "If I spoke Spanish, I could work in Madrid.",
        "ok": true,
        "why": "Испанского она не знает — ситуация воображаемая: *If I spoke…, I could work*."
       },
       {
        "t": "If I speak Spanish, I can work in Madrid.",
        "why": "Так говорят о реальном условии. Но испанского она не знает — нужен 2-й тип: If I *spoke*…, I *could* work."
       },
       {
        "t": "If I spoke Spanish, I can work in Madrid.",
        "why": "Части не сочетаются: после If I spoke — *could* work, а не can."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини условие и результат",
   "hint": "Смотри на смысл и на того, о ком речь: I — I, we — we, she — she.",
   "items": [
    {
     "pairs": [
      {
       "l": "If I spoke Chinese,",
       "r": "I could work in Beijing.",
       "why": "Знал бы китайский — мог бы работать в Пекине."
      },
      {
       "l": "If we lived near the sea,",
       "r": "we would go swimming every day.",
       "why": "Жили бы у моря — плавали бы каждый день."
      },
      {
       "l": "If my brother didn't play games all night,",
       "r": "he wouldn't be so tired at school.",
       "why": "Не играл бы ночами — не уставал бы в школе."
      },
      {
       "l": "If you got up earlier,",
       "r": "you wouldn't miss the bus.",
       "why": "Вставал бы раньше — не опаздывал бы на автобус."
      },
      {
       "l": "If Anna had a dog,",
       "r": "she might go for walks more often.",
       "why": "Была бы собака — она, возможно, гуляла бы чаще."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "If I had a scholarship,",
        "r": "I could study abroad.",
        "why": "Была бы стипендия — мог бы учиться за границей."
       },
       {
        "l": "If we didn't have so much homework,",
        "r": "we would go to the cinema tonight.",
        "why": "Не было бы столько домашки — пошли бы в кино."
       },
       {
        "l": "If my sister ate less junk food,",
        "r": "she would feel much better.",
        "why": "Ела бы меньше фастфуда — чувствовала бы себя лучше."
       },
       {
        "l": "If you read more books,",
        "r": "you would know more words.",
        "why": "Читал бы больше — знал бы больше слов."
       },
       {
        "l": "If Dad worked closer to home,",
        "r": "he might have lunch with us.",
        "why": "Работал бы ближе — возможно, обедал бы с нами."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "hint": "После *if* — Past Simple (V2 или didn't + V). Во второй части — would / could + глагол.",
   "items": [
    {
     "q": "If I ___ (have) a scholarship, I would study at a university in Britain.",
     "answers": [
      "had"
     ],
     "why": "2-й тип: после *if* — Past Simple: have — *had*.",
     "wrong": [
      {
       "a": [
        "have",
        "has"
       ],
       "why": "Во второй части would — значит, после if прошедшее: *had*."
      },
      {
       "a": [
        "would have"
       ],
       "why": "would после if не ставят: If I *had*."
      }
     ],
     "other": "If + Past Simple: had.",
     "retry": {
      "q": "If she ___ (know) his phone number, she would call him.",
      "answers": [
       "knew"
      ],
      "why": "2-й тип: после *if* — Past Simple: know — *knew*.",
      "wrong": [
       {
        "a": [
         "knows",
         "know"
        ],
        "why": "Во второй части would — значит, после if прошедшее: *knew*."
       },
       {
        "a": [
         "would know"
        ],
        "why": "would после if не ставят: If she *knew*."
       },
       {
        "a": [
         "knowed"
        ],
        "why": "know — неправильный глагол: know — *knew*."
       }
      ],
      "other": "If + Past Simple: knew."
     }
    },
    {
     "q": "If you practised every day, you ___ (play) the piano much better.",
     "answers": [
      "would play",
      "'d play",
      "could play",
      "might play"
     ],
     "why": "После *If you practised* — результат 2-го типа: *would play*.",
     "wrong": [
      {
       "a": [
        "will play",
        "'ll play"
       ],
       "why": "*will* — 1-й тип. После If… practised — *would play*."
      },
      {
       "a": [
        "played",
        "play"
       ],
       "why": "Во второй части нужно *would* + глагол: *would play*."
      }
     ],
     "other": "would + глагол.",
     "retry": {
      "q": "If they saved some money, they ___ (can / travel) in the summer.",
      "answers": [
       "could travel"
      ],
      "why": "«Могли бы» во 2-м типе — *could* + глагол: *could travel*.",
      "wrong": [
       {
        "a": [
         "can travel"
        ],
        "why": "*can* — для реального условия. После If… saved — *could travel*."
       },
       {
        "a": [
         "could travelled",
         "travelled"
        ],
        "why": "После could — глагол в начальной форме: *could travel*."
       }
      ],
      "other": "could + глагол."
     }
    },
    {
     "q": "If he ___ (not / spend) so much time online, he would sleep better.",
     "answers": [
      "didn't spend",
      "did not spend"
     ],
     "why": "Отрицание в Past Simple — *didn't* + глагол: If he *didn't spend*.",
     "wrong": [
      {
       "a": [
        "doesn't spend",
        "does not spend"
       ],
       "why": "Во второй части would — значит, после if прошедшее: *didn't spend*."
      },
      {
       "a": [
        "didn't spent",
        "not spent"
       ],
       "why": "После didn't — начальная форма: *didn't spend*."
      },
      {
       "a": [
        "wouldn't spend",
        "would not spend"
       ],
       "why": "would после if не ставят: If he *didn't spend*."
      }
     ],
     "other": "If + didn't + глагол.",
     "retry": {
      "q": "If we ___ (not / live) so far from school, we would walk there.",
      "answers": [
       "didn't live",
       "did not live"
      ],
      "why": "Отрицание в Past Simple — *didn't* + глагол: If we *didn't live*.",
      "wrong": [
       {
        "a": [
         "don't live",
         "do not live"
        ],
        "why": "Во второй части would — значит, после if прошедшее: *didn't live*."
       },
       {
        "a": [
         "didn't lived",
         "not lived"
        ],
        "why": "После didn't — начальная форма: *didn't live*."
       },
       {
        "a": [
         "wouldn't live",
         "would not live"
        ],
        "why": "would после if не ставят: If we *didn't live*."
       }
      ],
      "other": "If + didn't + глагол."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "А что, если бы…?",
   "hint": "После *if* — Past Simple. Во второй части — would / could / might + глагол.",
   "items": [
    {
     "names": [
      "Mia",
      "Leo"
     ],
     "scene": "Мия и Лео на перемене мечтают о будущем.",
     "lines": [
      {
       "who": 0,
       "t": "Leo, what would you do if you ___ a million pounds?",
       "opts": [
        {
         "t": "won",
         "ok": true,
         "why": "После *if* во 2-м типе — Past Simple: if you *won*."
        },
        {
         "t": "win",
         "why": "*win* — настоящее. В вопросе what *would* you do — нужно прошедшее: *won*."
        },
        {
         "t": "would win",
         "why": "would после if не ставят: if you *won*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Easy! I ___ round the world.",
       "opts": [
        {
         "t": "would travel",
         "ok": true,
         "why": "Результат 2-го типа: I *would travel*."
        },
        {
         "t": "will travel",
         "why": "*will* — 1-й тип, реальный план. Миллиона нет — *would travel*."
        },
        {
         "t": "travelled",
         "why": "Во второй части нужно *would* + глагол: *would travel*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Not me. If I had that much money, I ___ my own business.",
       "opts": [
        {
         "t": "might start",
         "ok": true,
         "why": "«Возможно, начала бы» — *might start*."
        },
        {
         "t": "will start",
         "why": "*will* — 1-й тип. После If I had — *might / would start*."
        },
        {
         "t": "started",
         "why": "Во второй части нужно might / would + глагол: *might start*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Well, we haven't got a million. But if we ___ less on snacks, we could save a bit!",
       "opts": [
        {
         "t": "spent",
         "ok": true,
         "why": "После *if* во 2-м типе — Past Simple: if we *spent*."
        },
        {
         "t": "spend",
         "why": "*spend* — настоящее. Во второй части could — нужно прошедшее: *spent*."
        },
        {
         "t": "would spend",
         "why": "would после if не ставят: if we *spent*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good point!"
      }
     ],
     "why": "If + Past Simple (won, spent) → would / could / might + глагол.",
     "retry": {
      "names": [
       "Ella",
       "Sam"
      ],
      "scene": "Элла и Сэм играют в игру «Что бы ты взял на необитаемый остров?»",
      "lines": [
       {
        "who": 0,
        "t": "Sam, what would you take if you ___ to a desert island?",
        "opts": [
         {
          "t": "went",
          "ok": true,
          "why": "После *if* во 2-м типе — Past Simple: if you *went*."
         },
         {
          "t": "go",
          "why": "*go* — настоящее. В вопросе what *would* you take — нужно прошедшее: *went*."
         },
         {
          "t": "would go",
          "why": "would после if не ставят: if you *went*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Hmm… I ___ a big knife and some matches.",
        "opts": [
         {
          "t": "would take",
          "ok": true,
          "why": "Результат 2-го типа: I *would take*."
         },
         {
          "t": "will take",
          "why": "*will* — 1-й тип, реальный план. Это игра — *would take*."
         },
         {
          "t": "took",
          "why": "Во второй части нужно *would* + глагол: *would take*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I'd take a good book. If I got bored, I ___ it again and again.",
        "opts": [
         {
          "t": "could read",
          "ok": true,
          "why": "«Могла бы читать» — *could read*."
         },
         {
          "t": "can read",
          "why": "*can* — для реального условия. После If I got — *could read*."
         },
         {
          "t": "will read",
          "why": "*will* — 1-й тип, реальное будущее. Это игра, воображаемое — *could read*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And if you ___ hungry? Books aren't food!",
        "opts": [
         {
          "t": "got",
          "ok": true,
          "why": "После *if* во 2-м типе — Past Simple: if you *got* hungry."
         },
         {
          "t": "get",
          "why": "*get* — настоящее. Это воображаемая ситуация — нужно прошедшее: *got*."
         },
         {
          "t": "would get",
          "why": "would после if не ставят: if you *got* hungry."
         }
        ]
       },
       {
        "who": 0,
        "t": "Then I'd share your matches!"
       }
      ],
      "why": "If + Past Simple (went, got) → would / could + глагол."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Реально или вряд ли?",
   "hint": "Present Simple после if + will — вполне может быть (1-й тип). Past Simple после if + would — вряд ли или сейчас не так (2-й тип).",
   "items": [
    {
     "cols": [
      "реально (1-й тип)",
      "вряд ли / не так (2-й тип)"
     ],
     "why": "1-й тип: if + Present Simple → will. 2-й тип: if + Past Simple → would / could / might.",
     "cards": [
      {
       "t": "If I pass my exams, I'll go to university.",
       "c": 0,
       "why": "Экзамены впереди, сдать вполне реально: pass → *will*."
      },
      {
       "t": "If it rains tomorrow, we'll stay at home.",
       "c": 0,
       "why": "Дождь вполне может пойти: rains → *will*."
      },
      {
       "t": "If she gets the job, she'll move to London.",
       "c": 0,
       "why": "Работу вполне может получить: gets → *will*."
      },
      {
       "t": "If I won the lottery, I would buy an island.",
       "c": 1,
       "why": "Выиграть в лотерею — вряд ли: won → *would*."
      },
      {
       "t": "If I lived on Mars, I could see two moons.",
       "c": 1,
       "why": "На Марсе не живу — воображаемое: lived → *could*."
      },
      {
       "t": "If dogs could talk, they would tell us a lot.",
       "c": 1,
       "why": "Собаки не говорят — воображаемое: could talk → *would*."
      }
     ],
     "retry": {
      "cols": [
       "реально (1-й тип)",
       "вряд ли / не так (2-й тип)"
      ],
      "why": "1-й тип: if + Present Simple → will. 2-й тип: if + Past Simple → would / could / might.",
      "cards": [
       {
        "t": "If you leave now, you'll catch the train.",
        "c": 0,
        "why": "Вполне реально: leave → *will*."
       },
       {
        "t": "If we finish early, we'll go for a pizza.",
        "c": 0,
        "why": "Вполне может быть: finish → *will*."
       },
       {
        "t": "If Tom asks me, I'll help him.",
        "c": 0,
        "why": "Вполне реально: asks → *will*."
       },
       {
        "t": "If I had wings, I would fly to school.",
        "c": 1,
        "why": "Крыльев нет — воображаемое: had → *would*."
       },
       {
        "t": "If we met a famous actor, we might ask for a selfie.",
        "c": 1,
        "why": "Вряд ли встретим: met → *might*."
       },
       {
        "t": "If my cat understood English, I would talk to her all day.",
        "c": 1,
        "why": "Кошка не понимает — воображаемое: understood → *would*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Как было бы, если бы…",
   "hint": "Факт сейчас → «если бы»: не так → прошедшее после if, и наоборот: don't have → If I had; can't → could.",
   "items": [
    {
     "src": "I don't have a car, so I can't drive you to the station.",
     "task": "Начни так: If I …",
     "answers": [
      "If I had a car, I could drive you to the station.",
      "If I had a car, I would drive you to the station.",
      "If I had a car, I'd drive you to the station."
     ],
     "why": "Машины нет → *If I had* a car; не могу → *I could drive*.",
     "wrong": [
      {
       "a": [
        "If I have a car, I can drive you to the station.",
        "If I have a car, I could drive you to the station.",
        "If I have a car, I will drive you to the station."
       ],
       "why": "Это воображаемая ситуация — после if прошедшее: *If I had* a car."
      },
      {
       "a": [
        "If I had a car, I can drive you to the station.",
        "If I had a car, I will drive you to the station."
       ],
       "why": "После If I had во второй части — *could* (или would) + глагол."
      },
      {
       "a": [
        "If I didn't have a car, I could drive you to the station.",
        "If I didn't have a car, I couldn't drive you to the station."
       ],
       "why": "Нужен противоположный факт: машины нет → «если бы *была*»: If I *had* a car."
      }
     ],
     "other": "If I had a car, I could drive you to the station.",
     "retry": {
      "src": "She doesn't speak French, so she can't get the job.",
      "task": "Начни так: If she …",
      "answers": [
       "If she spoke French, she could get the job.",
       "If she spoke French, she would get the job.",
       "If she spoke French, she'd get the job."
      ],
      "why": "Не говорит → *If she spoke* French; не может → *she could get*.",
      "wrong": [
       {
        "a": [
         "If she speaks French, she can get the job.",
         "If she speaks French, she could get the job.",
         "If she speaks French, she will get the job."
        ],
        "why": "Это воображаемая ситуация — после if прошедшее: *If she spoke* French."
       },
       {
        "a": [
         "If she spoke French, she can get the job.",
         "If she spoke French, she will get the job."
        ],
        "why": "После If she spoke во второй части — *could* (или would) + глагол."
       },
       {
        "a": [
         "If she didn't speak French, she couldn't get the job."
        ],
        "why": "Нужен противоположный факт: не говорит → «если бы *говорила*»: If she *spoke* French."
       }
      ],
      "other": "If she spoke French, she could get the job."
     }
    },
    {
     "src": "We don't have a garden, so we don't grow vegetables.",
     "task": "Начни так: If we …",
     "answers": [
      "If we had a garden, we would grow vegetables.",
      "If we had a garden, we'd grow vegetables.",
      "If we had a garden, we could grow vegetables."
     ],
     "why": "Сада нет → *If we had* a garden; не выращиваем → *we would grow*.",
     "wrong": [
      {
       "a": [
        "If we have a garden, we will grow vegetables.",
        "If we have a garden, we would grow vegetables."
       ],
       "why": "Это воображаемая ситуация — после if прошедшее: *If we had* a garden."
      },
      {
       "a": [
        "If we had a garden, we will grow vegetables.",
        "If we had a garden, we grew vegetables."
       ],
       "why": "После If we had во второй части — *would* + глагол: we would grow."
      },
      {
       "a": [
        "If we would have a garden, we would grow vegetables."
       ],
       "why": "would после if не ставят: *If we had* a garden."
      }
     ],
     "other": "If we had a garden, we would grow vegetables.",
     "retry": {
      "src": "Tom doesn't study, so he doesn't pass his tests.",
      "task": "Начни так: If Tom …",
      "answers": [
       "If Tom studied, he would pass his tests.",
       "If Tom studied, he'd pass his tests.",
       "If Tom studied, he could pass his tests."
      ],
      "why": "Не учит → *If Tom studied*; не сдаёт → *he would pass*.",
      "wrong": [
       {
        "a": [
         "If Tom studies, he will pass his tests.",
         "If Tom studies, he would pass his tests."
        ],
        "why": "Это воображаемая ситуация — после if прошедшее: *If Tom studied*."
       },
       {
        "a": [
         "If Tom studied, he will pass his tests.",
         "If Tom studied, he passed his tests."
        ],
        "why": "После If Tom studied во второй части — *would* + глагол: he would pass."
       },
       {
        "a": [
         "If Tom would study, he would pass his tests."
        ],
        "why": "would после if не ставят: *If Tom studied*."
       }
      ],
      "other": "If Tom studied, he would pass his tests."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь пару: if + Past Simple → would / could / might + глагол. would после if не ставят.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "If I had a million pounds, I would build a school.",
       "ok": true,
       "why": "If + had → would build. Всё верно.",
       "brief": "had → would — верно."
      },
      {
       "s": "If I would know the answer, I would tell you.",
       "ok": false,
       "why": "would после if не ставят: If I *knew* the answer…",
       "brief": "Нужно If I knew."
      },
      {
       "s": "If we lived in the country, we could keep chickens.",
       "ok": true,
       "why": "If + lived → could keep. Всё верно.",
       "brief": "lived → could — верно."
      },
      {
       "s": "If she studied medicine, she will become a doctor.",
       "ok": false,
       "why": "После If she studied — *would* become.",
       "brief": "Нужно would become."
      },
      {
       "s": "If they didn't have exams, they might go camping.",
       "ok": true,
       "why": "If + didn't have → might go. Всё верно.",
       "brief": "didn't have → might — верно."
      },
      {
       "s": "If he has more money, he would buy a new phone.",
       "ok": false,
       "why": "Во второй части would — значит, после if прошедшее: If he *had*…",
       "brief": "Нужно If he had."
      }
     ],
     "why": "2-й тип: if + Past Simple (had, lived, didn't have) → would / could / might + глагол.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "If I spoke Italian, I would work in Rome.",
        "ok": true,
        "why": "If + spoke → would work. Всё верно.",
        "brief": "spoke → would — верно."
       },
       {
        "s": "If we would have more time, we would visit you.",
        "ok": false,
        "why": "would после if не ставят: If we *had* more time…",
        "brief": "Нужно If we had."
       },
       {
        "s": "If you asked him, he might help you.",
        "ok": true,
        "why": "If + asked → might help. Всё верно.",
        "brief": "asked → might — верно."
       },
       {
        "s": "If I got a scholarship, I will study in Canada.",
        "ok": false,
        "why": "После If I got — *would* study.",
        "brief": "Нужно would study."
       },
       {
        "s": "If he knows her address, he would send her a card.",
        "ok": false,
        "why": "Во второй части would — значит, после if прошедшее: If he *knew*…",
        "brief": "Нужно If he knew."
       },
       {
        "s": "If my grandma lived nearer, I could see her every week.",
        "ok": true,
        "why": "If + lived → could see. Всё верно.",
        "brief": "lived → could — верно."
       }
      ],
      "why": "2-й тип: if + Past Simple (spoke, asked, lived) → would / could / might + глагол."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Если вопрос — начни с вопросительного слова и would. Одно слово лишнее.",
   "items": [
    {
     "ru": "Если бы у меня было больше времени, я бы выучил японский.",
     "words": [
      "if",
      "I",
      "had",
      "more",
      "time",
      "I",
      "would",
      "learn",
      "Japanese"
     ],
     "answer": "If I had more time, I would learn Japanese.",
     "alt": [
      "I would learn Japanese if I had more time."
     ],
     "why": "If + Past Simple (*had*) → *would learn*.",
     "extra": [
      "will"
     ],
     "extraWhy": {
      "will": "Во 2-м типе — *would*, а не will."
     },
     "other": "If I had more time + I would learn Japanese.",
     "retry": {
      "ru": "Если бы мы жили в Лондоне, мы бы ходили в музеи.",
      "words": [
       "if",
       "we",
       "lived",
       "in",
       "London",
       "we",
       "would",
       "go",
       "to",
       "museums"
      ],
      "answer": "If we lived in London, we would go to museums.",
      "alt": [
       "We would go to museums if we lived in London."
      ],
      "why": "If + Past Simple (*lived*) → *would go*.",
      "extra": [
       "will"
      ],
      "extraWhy": {
       "will": "Во 2-м типе — *would*, а не will."
      },
      "other": "If we lived in London + we would go to museums."
     }
    },
    {
     "ru": "Что бы ты сделал, если бы потерял телефон?",
     "words": [
      "what",
      "would",
      "you",
      "do",
      "if",
      "you",
      "lost",
      "your",
      "phone"
     ],
     "answer": "What would you do if you lost your phone?",
     "alt": [
      "If you lost your phone what would you do?"
     ],
     "why": "Вопрос: *What would you do* + if + Past Simple (*lost*).",
     "extra": [
      "will"
     ],
     "extraWhy": {
      "will": "Во 2-м типе — *would*, а не will."
     },
     "wrong": [
      {
       "a": "what you would do if you lost your phone",
       "why": "В вопросе *would* стоит перед you: What *would you* do…"
      }
     ],
     "other": "What would you do + if you lost your phone?",
     "retry": {
      "ru": "Где бы ты жил, если бы мог выбирать?",
      "words": [
       "where",
       "would",
       "you",
       "live",
       "if",
       "you",
       "could",
       "choose"
      ],
      "answer": "Where would you live if you could choose?",
      "alt": [
       "If you could choose where would you live?"
      ],
      "why": "Вопрос: *Where would you live* + if + *could choose*.",
      "extra": [
       "can"
      ],
      "extraWhy": {
       "can": "После if во 2-м типе — прошедшее *could*, а не can."
      },
      "wrong": [
       {
        "a": "where you would live if you could choose",
        "why": "В вопросе *would* стоит перед you: Where *would you* live…"
       }
      ],
      "other": "Where would you live + if you could choose?"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь пару: после if — прошедшее, во второй части — would / could + начальная форма.",
   "items": [
    {
     "s": "If I have more money, I would buy a bike.",
     "bad": 2,
     "fix": [
      "had"
     ],
     "why": "Во второй части would — значит, после if прошедшее: If I *had*.",
     "wrong": [
      {
       "a": [
        "has"
       ],
       "why": "Нужно прошедшее: *had*."
      }
     ],
     "pick": {
      "6": "*would buy* — верно, результат 2-го типа.",
      "7": "*buy* — верно: после would начальная форма."
     },
     "retry": {
      "s": "If she knows the answer, she would tell us.",
      "bad": 2,
      "fix": [
       "knew"
      ],
      "why": "Во второй части would — значит, после if прошедшее: If she *knew*.",
      "wrong": [
       {
        "a": [
         "know",
         "knowed"
        ],
        "why": "know — неправильный глагол: прошедшее — *knew*."
       }
      ],
      "pick": {
       "6": "*would tell* — верно, результат 2-го типа.",
       "7": "*tell* — верно: после would начальная форма."
      }
     }
    },
    {
     "s": "If we lived near the beach, we will go surfing every weekend.",
     "bad": 7,
     "fix": [
      "would",
      "could",
      "might"
     ],
     "why": "После If we lived — *would* go (можно could / might).",
     "wrong": [
      {
       "a": [
        "shall",
        "can"
       ],
       "why": "shall / can — для реального будущего. После If we lived — *would* (could, might) + глагол."
      }
     ],
     "pick": {
      "2": "*lived* — верно, после if Past Simple.",
      "8": "*go* — верно: после would начальная форма."
     },
     "retry": {
      "s": "If he studied harder, he will get better marks.",
      "bad": 5,
      "fix": [
       "would",
       "could",
       "might"
      ],
      "why": "После If he studied — *would* get (можно could / might).",
      "wrong": [
       {
        "a": [
         "shall",
         "can"
        ],
        "why": "shall / can — для реального будущего. После If he studied — *would* (could, might) + глагол."
       }
      ],
      "pick": {
       "2": "*studied* — верно, после if Past Simple.",
       "6": "*get* — верно: после would начальная форма."
      }
     }
    },
    {
     "s": "If I had a car, I would drove to school.",
     "bad": 7,
     "fix": [
      "drive"
     ],
     "why": "После *would* — начальная форма: would *drive*.",
     "wrong": [
      {
       "a": [
        "driven",
        "driving"
       ],
       "why": "После would — глагол без окончаний: *drive*."
      }
     ],
     "pick": {
      "2": "*had* — верно, после if Past Simple.",
      "6": "*would* — верно, результат 2-го типа."
     },
     "retry": {
      "s": "If you asked her, she would helped you.",
      "bad": 6,
      "fix": [
       "help"
      ],
      "why": "После *would* — начальная форма: would *help*.",
      "wrong": [
       {
        "a": [
         "helping",
         "helps"
        ],
        "why": "После would — глагол без окончаний: *help*."
       }
      ],
      "pick": {
       "2": "*asked* — верно, после if Past Simple.",
       "5": "*would* — верно, результат 2-го типа."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Прошлое или «если бы»?",
   "hint": "После *if* во 2-м типе глагол в прошедшем, но это не прошлое, а воображаемое. А с yesterday, last year — настоящее прошлое.",
   "items": [
    {
     "task": "Нажми на глаголы в прошедшем времени, которые говорят *не о прошлом*, а о воображаемом «если бы».",
     "text": "Last summer I worked at an animal shelter. I want to be a vet. If I had enough money, I would open my own animal hospital. If people brought sick animals, I could treat them for free.",
     "ok": [
      16,
      28
     ],
     "notes": {
      "3": "*worked* — настоящее прошлое: это было прошлым летом (Last summer).",
      "32": "*could* — это результат «мог бы», а не условие после if."
     },
     "why": "После *if* — *had*, *brought*: форма прошедшая, но речь о воображаемом будущем. *worked* — обычное прошлое (last summer).",
     "retry": {
      "task": "Нажми на глаголы в прошедшем времени, которые говорят *не о прошлом*, а о воображаемом «если бы».",
      "text": "Yesterday our class visited a big IT company. I'd love to work there one day. If I knew more about computers, I could apply now. If they offered me a job, I would accept it at once!",
      "ok": [
       17,
       27
      ],
      "notes": {
       "3": "*visited* — настоящее прошлое: это было вчера (Yesterday).",
       "32": "*would* — это результат «…бы», а не условие после if."
      },
      "why": "После *if* — *knew*, *offered*: форма прошедшая, но речь о воображаемом сейчас и будущем. *visited* — обычное прошлое (yesterday)."
     }
    }
   ]
  }
 ]
};
