/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-will",
 "grade": 8,
 "group": "10+",
 "module": "Module 1 · Socialising",
 "topic": "Future Simple (will)",
 "title": "Future Simple (will): I'll help, I promise. Shall I…? Shall we…?",
 "video": "10+/Will (Future Simple) forms and meanings.mp4",
 "memo": {
  "rule": "{b:will} + глагол — «сделаю, будет». С ним *обещают*: I{b:'ll} call you! А {p:Shall} I…? / {p:Shall} we…? — предлагаем помощь или идею, просим совета.",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "*Форма*\nдля всех",
     "{b:will} + глагол\nкоротко {b:'ll}",
     "She{b:'ll} help you.\nОна тебе поможет."
    ],
    [
     "*Обещаю*",
     "I promise I{b:'ll}…",
     "I promise I{b:'ll} call you tonight.\nОбещаю, позвоню тебе вечером."
    ],
    [
     "*Помочь?*",
     "{p:Shall} I + глагол?",
     "{p:Shall} I open the window?\nОткрыть окно?"
    ],
    [
     "*Давай?*",
     "{p:Shall} we + глагол?",
     "{p:Shall} we go to the museum today?\nПойдём сегодня в музей?"
    ],
    [
     "*Посоветуй*",
     "What / Where {p:shall} I…?",
     "What {p:shall} I wear to the party?\nЧто мне надеть на вечеринку?"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I will to help you.",
    "good": "I will help you.",
    "why": "После will — глагол без to."
   },
   {
    "bad": "She wills come.",
    "good": "She will come.",
    "why": "will одинаковый для всех, без -s."
   },
   {
    "bad": "Will I open the window?",
    "good": "Shall I open the window?",
    "why": "Предлагаешь помощь — *Shall* I…?"
   }
  ],
  "remember": "{p:Shall} — только с *I* и *we* и только в вопросе: {p:Shall} I…? {p:Shall} we…? Для остальных случаев — {b:will}.",
  "note": "Коротко: I'll, you'll, he'll, she'll, it'll, we'll, they'll. После will и shall — глагол без to и без -s.",
  "examples": [
   {
    "en": "I promise I'll help you tidy the house.",
    "ru": "Обещаю, я помогу тебе убраться в доме."
   },
   {
    "en": "Don't worry, we'll send you a postcard.",
    "ru": "Не волнуйся, мы пришлём тебе открытку."
   },
   {
    "en": "Shall I carry your bag?",
    "ru": "Понести твою сумку?"
   },
   {
    "en": "Shall we go to the museum today?",
    "ru": "Пойдём сегодня в музей?"
   },
   {
    "en": "What shall I wear to the party?",
    "ru": "Что мне надеть на вечеринку?"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что ответить? Найди пару",
   "hint": "Предлагаешь помочь — Shall I…? Предлагаешь сделать вместе — Shall we…? Обещаешь — I'll…",
   "items": [
    {
     "pairs": [
      {
       "l": "It's really hot in here.",
       "r": "Shall I open the window?",
       "why": "Предлагаешь помочь — *Shall I…?*"
      },
      {
       "l": "We're bored. Let's do something!",
       "r": "Shall we go to the cinema?",
       "why": "Предлагаешь идею — *Shall we…?*"
      },
      {
       "l": "Don't forget to call me!",
       "r": "I promise I'll call you tonight.",
       "why": "Обещание — *I promise I'll…*"
      },
      {
       "l": "I've got a terrible headache.",
       "r": "Shall I get you some water?",
       "why": "Предлагаешь помочь — *Shall I…?*"
      },
      {
       "l": "Can you bring my book back tomorrow?",
       "r": "Of course, I'll bring it.",
       "why": "Обещаешь сделать — *I'll* bring it."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "It's so dark in this room.",
        "r": "Shall I turn on the light?",
        "why": "Предлагаешь помочь — *Shall I…?*"
       },
       {
        "l": "What a sunny day!",
        "r": "Shall we go for a walk in the park?",
        "why": "Предлагаешь идею — *Shall we…?*"
       },
       {
        "l": "Please be on time tomorrow.",
        "r": "Don't worry, I'll be there at nine.",
        "why": "Обещаешь — *I'll* be there."
       },
       {
        "l": "I'm so thirsty.",
        "r": "Shall I get you a glass of juice?",
        "why": "Предлагаешь помочь — *Shall I…?*"
       },
       {
        "l": "Can you help me with my English?",
        "r": "Sure, I'll help you after school.",
        "why": "Обещаешь помочь — *I'll* help you."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Shall или will?",
   "hint": "Предлагаешь помощь или идею, просишь совета — Shall I / Shall we…? Обещаешь — will ('ll) + глагол без to и без -s.",
   "items": [
    {
     "q": "It's cold in here. ___ I close the window?",
     "opts": [
      {
       "t": "Shall",
       "ok": true,
       "why": "Предлагаешь помочь — *Shall* I…?"
      },
      {
       "t": "Will",
       "why": "*Will I…?* — «я буду…?», вопрос о будущем. Предлагаешь помощь — *Shall* I…?"
      },
      {
       "t": "Do",
       "why": "*Do I…?* — вопрос о привычке. Предлагаешь помощь — *Shall* I…?"
      }
     ],
     "retry": {
      "q": "___ we have a picnic on Saturday?",
      "opts": [
       {
        "t": "Shall",
        "ok": true,
        "why": "Предлагаешь идею — *Shall* we…?"
       },
       {
        "t": "Will",
        "why": "*Will we…?* — «мы будем…?», вопрос о будущем. Предлагаешь идею — *Shall* we…?"
       },
       {
        "t": "Are",
        "why": "*Are* не ставят перед глаголом без -ing. Предлагаешь идею — *Shall* we…?"
       }
      ]
     }
    },
    {
     "q": "Don't worry, I ___ you with your project.",
     "opts": [
      {
       "t": "'ll help",
       "ok": true,
       "why": "Обещаешь — I'll + глагол: *I'll help*."
      },
      {
       "t": "'ll to help",
       "why": "После will — глагол без to: *I'll help*."
      },
      {
       "t": "helped",
       "why": "*helped* — прошлое. Обещаешь на будущее — *I'll help*."
      }
     ],
     "retry": {
      "q": "I promise I ___ you a postcard from London.",
      "opts": [
       {
        "t": "'ll send",
        "ok": true,
        "why": "Обещание — I'll + глагол: *I'll send*."
       },
       {
        "t": "'ll sends",
        "why": "После will — глагол без -s: *I'll send*."
       },
       {
        "t": "sent",
        "why": "*sent* — прошлое. Обещаешь на будущее — *I'll send*."
       }
      ]
     }
    },
    {
     "q": "I don't know what to buy Ben for his birthday. What ___ I get him?",
     "opts": [
      {
       "t": "shall",
       "ok": true,
       "why": "Просишь совета — What *shall* I…?"
      },
      {
       "t": "will",
       "why": "Просишь совета — What *shall* I…? С will это просто вопрос о будущем."
      },
      {
       "t": "am",
       "why": "*am* не ставят перед глаголом без -ing. Просишь совета — What *shall* I…?"
      }
     ],
     "retry": {
      "q": "We've got a free afternoon. Where ___ we go?",
      "opts": [
       {
        "t": "shall",
        "ok": true,
        "why": "Просишь совета, куда пойти, — Where *shall* we…?"
       },
       {
        "t": "will",
        "why": "Просишь совета — Where *shall* we…? С will это просто вопрос о будущем."
       },
       {
        "t": "are",
        "why": "*are* не ставят перед глаголом без -ing. Просишь совета — Where *shall* we…?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Пообещай: will + глагол",
   "say": "Впиши will (или 'll) и глагол из скобок.",
   "hint": "will + глагол без to и без -s. После I и we можно коротко: I'll, we'll.",
   "items": [
    {
     "q": "I promise I ___ (be) home by nine.",
     "answers": [
      "will be",
      "'ll be"
     ],
     "why": "Обещание — will + глагол: I *will be* (I'll be) home.",
     "wrong": [
      {
       "a": [
        "will to be",
        "'ll to be"
       ],
       "why": "После will — глагол без to: *will be*."
      },
      {
       "a": [
        "am",
        "be"
       ],
       "why": "Обещаешь на будущее — нужно will: *will be*."
      }
     ],
     "other": "Нужно will (или 'll) + be.",
     "retry": {
      "q": "Don't worry, we ___ (come) to your party.",
      "answers": [
       "will come",
       "'ll come"
      ],
      "why": "Обещание — will + глагол: we *will come* (we'll come).",
      "wrong": [
       {
        "a": [
         "will comes",
         "'ll comes"
        ],
        "why": "После will — глагол без -s: *will come*."
       },
       {
        "a": [
         "come"
        ],
        "why": "Обещаешь на будущее — нужно will: *will come*."
       }
      ],
      "other": "Нужно will (или 'll) + come."
     }
    },
    {
     "q": "Don't worry! My sister ___ (help) you with your maths — she's great at it.",
     "answers": [
      "will help"
     ],
     "why": "Обещаем за сестру — will + глагол: *will help*.",
     "wrong": [
      {
       "a": [
        "will helps"
       ],
       "why": "После will — глагол без -s, даже с she: *will help*."
      },
      {
       "a": [
        "helps"
       ],
       "why": "Это обещание на будущее — нужно will: *will help*."
      }
     ],
     "other": "Нужно will + help.",
     "retry": {
      "q": "Don't worry, Tom ___ (bring) the cake — he's very reliable.",
      "answers": [
       "will bring"
      ],
      "why": "Обещаем за Тома — will + глагол: *will bring*.",
      "wrong": [
       {
        "a": [
         "will brings"
        ],
        "why": "После will — глагол без -s, даже с he: *will bring*."
       },
       {
        "a": [
         "brings"
        ],
        "why": "Это обещание на будущее — нужно will: *will bring*."
       }
      ],
      "other": "Нужно will + bring."
     }
    },
    {
     "q": "We ___ (send) you a postcard from Scotland, I promise!",
     "answers": [
      "will send",
      "'ll send"
     ],
     "why": "Обещание — will + глагол: we *will send* (we'll send).",
     "wrong": [
      {
       "a": [
        "will sends",
        "'ll sends"
       ],
       "why": "После will — глагол без -s: *will send*."
      },
      {
       "a": [
        "sent",
        "send"
       ],
       "why": "Обещаешь на будущее — нужно will: *will send*."
      }
     ],
     "other": "Нужно will (или 'll) + send.",
     "retry": {
      "q": "I ___ (write) to you every week, I promise!",
      "answers": [
       "will write",
       "'ll write"
      ],
      "why": "Обещание — will + глагол: I *will write* (I'll write).",
      "wrong": [
       {
        "a": [
         "will writes",
         "'ll writes"
        ],
        "why": "После will — глагол без -s: *will write*."
       },
       {
        "a": [
         "wrote",
         "write"
        ],
        "why": "Обещаешь на будущее — нужно will: *will write*."
       }
      ],
      "other": "Нужно will (или 'll) + write."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Подруга заболела",
   "hint": "Предлагаешь помочь — Shall I…? Сделать вместе — Shall we…? Просишь совета — What shall I…? Обещаешь — I'll + глагол.",
   "items": [
    {
     "names": [
      "Ben",
      "Kate"
     ],
     "scene": "Кейт заболела, и Бен ей звонит.",
     "lines": [
      {
       "who": 0,
       "t": "Hi Kate! How are you feeling?"
      },
      {
       "who": 1,
       "t": "Not great. I've got a cold and I can't go to school this week."
      },
      {
       "who": 0,
       "t": "Oh no! ___ I bring you the homework?",
       "opts": [
        {
         "t": "Shall",
         "ok": true,
         "why": "Предлагаешь помощь — *Shall* I…?"
        },
        {
         "t": "Will",
         "why": "Предлагаешь помощь — не Will I, а *Shall* I…?"
        },
        {
         "t": "Do",
         "why": "*Do I…?* — вопрос о привычке. Предлагаешь помощь — *Shall* I…?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, please! Oh, and our project is due on Friday… What ___ I do?",
       "opts": [
        {
         "t": "shall",
         "ok": true,
         "why": "Просишь совета — What *shall* I do?"
        },
        {
         "t": "will",
         "why": "Просишь совета — What *shall* I…? С will это просто вопрос о будущем."
        }
       ]
      },
      {
       "who": 0,
       "t": "Don't worry. I ___ to Mr Brown about it, I promise!",
       "opts": [
        {
         "t": "'ll talk",
         "ok": true,
         "why": "Обещание — I'll + глагол: *I'll talk*."
        },
        {
         "t": "'ll to talk",
         "why": "После will — глагол без to: *I'll talk*."
        },
        {
         "t": "'ll talks",
         "why": "После will — глагол без -s: *I'll talk*."
        }
       ]
      },
      {
       "who": 1,
       "t": "You're the best! ___ we do the project together next week?",
       "opts": [
        {
         "t": "Shall",
         "ok": true,
         "why": "Предлагаешь сделать вместе — *Shall* we…?"
        },
        {
         "t": "Will",
         "why": "Предлагаешь сделать вместе — не Will we, а *Shall* we…?"
        }
       ]
      },
      {
       "who": 0,
       "t": "Great idea! Get well soon!"
      }
     ],
     "why": "Shall I…? — предложить помощь; What shall I…? — попросить совета; Shall we…? — предложить сделать вместе; I'll… — пообещать.",
     "retry": {
      "names": [
       "Emma",
       "Leo"
      ],
      "scene": "Эмма и Лео готовят сюрприз на день рождения мамы Эммы.",
      "lines": [
       {
        "who": 0,
        "t": "It's Mum's birthday tomorrow! ___ we make her a cake?",
        "opts": [
         {
          "t": "Shall",
          "ok": true,
          "why": "Предлагаешь сделать вместе — *Shall* we…?"
         },
         {
          "t": "Will",
          "why": "Предлагаешь сделать вместе — не Will we, а *Shall* we…?"
         },
         {
          "t": "Do",
          "why": "*Do we…?* — вопрос о привычке. Предлагаешь идею — *Shall* we…?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Great idea! I ___ the eggs and flour, I promise.",
        "opts": [
         {
          "t": "'ll bring",
          "ok": true,
          "why": "Обещание — I'll + глагол: *I'll bring*."
         },
         {
          "t": "'ll brings",
          "why": "После will — глагол без -s: *I'll bring*."
         },
         {
          "t": "'ll to bring",
          "why": "После will — глагол без to: *I'll bring*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Thanks! And what ___ I write on the card?",
        "opts": [
         {
          "t": "shall",
          "ok": true,
          "why": "Просишь совета — What *shall* I write?"
         },
         {
          "t": "will",
          "why": "Просишь совета — What *shall* I…? С will это просто вопрос о будущем."
         }
        ]
       },
       {
        "who": 1,
        "t": "Write 'Happy birthday, Mum!' ___ I help you decorate it?",
        "opts": [
         {
          "t": "Shall",
          "ok": true,
          "why": "Предлагаешь помощь — *Shall* I…?"
         },
         {
          "t": "Will",
          "why": "Предлагаешь помощь — не Will I, а *Shall* I…?"
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, please! You're a real friend, Leo!"
       }
      ],
      "why": "Shall we…? — предложить сделать вместе; I'll… — пообещать; What shall I…? — попросить совета; Shall I…? — предложить помощь."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Обещание, помощь или идея?",
   "hint": "Обещание — I'll… Предлагаю помочь — Shall I…? Предлагаю сделать вместе — Shall we…?",
   "items": [
    {
     "cols": [
      "Обещание",
      "Предлагаю помочь",
      "Предлагаю идею"
     ],
     "why": "I'll… / I promise… — обещание. Shall I…? — «давай я…», предлагаешь помощь. Shall we…? — «давай мы…», предлагаешь сделать вместе.",
     "cards": [
      {
       "t": "I promise I'll call you tonight.",
       "c": 0,
       "why": "I promise + I'll — обещание."
      },
      {
       "t": "I'll be on time tomorrow, I promise.",
       "c": 0,
       "why": "I'll … I promise — обещание."
      },
      {
       "t": "Shall I carry your bag?",
       "c": 1,
       "why": "Shall I…? — предлагаешь помощь."
      },
      {
       "t": "Shall I make you a sandwich?",
       "c": 1,
       "why": "Shall I…? — предлагаешь помощь."
      },
      {
       "t": "Shall we go skating on Sunday?",
       "c": 2,
       "why": "Shall we…? — предлагаешь сделать вместе."
      },
      {
       "t": "Shall we invite Tom to the party?",
       "c": 2,
       "why": "Shall we…? — предлагаешь идею."
      }
     ],
     "retry": {
      "cols": [
       "Обещание",
       "Предлагаю помочь",
       "Предлагаю идею"
      ],
      "why": "I'll… / I promise… — обещание. Shall I…? — «давай я…», предлагаешь помощь. Shall we…? — «давай мы…», предлагаешь сделать вместе.",
      "cards": [
       {
        "t": "I'll send you a card from Paris, I promise.",
        "c": 0,
        "why": "I'll … I promise — обещание."
       },
       {
        "t": "Don't worry, I'll keep your secret.",
        "c": 0,
        "why": "I'll keep your secret — обещание."
       },
       {
        "t": "Shall I lay the table?",
        "c": 1,
        "why": "Shall I…? — предлагаешь помощь."
       },
       {
        "t": "Shall I lend you my umbrella?",
        "c": 1,
        "why": "Shall I…? — предлагаешь помощь."
       },
       {
        "t": "Shall we play a board game?",
        "c": 2,
        "why": "Shall we…? — предлагаешь сделать вместе."
       },
       {
        "t": "Shall we meet at the café at five?",
        "c": 2,
        "why": "Shall we…? — предлагаешь идею."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Пообещай или предложи",
   "hint": "Обещание: I promise I'll + глагол. Идея: Shall we + глагол? После will и shall — без to.",
   "items": [
    {
     "src": "(call you tomorrow)",
     "task": "Пообещай другу: начни с *I promise*.",
     "answers": [
      "I promise I'll call you tomorrow.",
      "I promise I will call you tomorrow.",
      "I promise that I'll call you tomorrow.",
      "I promise that I will call you tomorrow."
     ],
     "why": "Обещание: I promise + I'll (I will) + глагол.",
     "wrong": [
      {
       "a": [
        "I promise I call you tomorrow."
       ],
       "why": "Обещаем на будущее — нужно will: I'll call."
      },
      {
       "a": [
        "I promise I'll to call you tomorrow.",
        "I promise I will to call you tomorrow."
       ],
       "why": "После will — без to: I'll call."
      }
     ],
     "other": "Начни с I promise I'll …",
     "retry": {
      "src": "(help you with your project)",
      "task": "Пообещай другу: начни с *I promise*.",
      "answers": [
       "I promise I'll help you with your project.",
       "I promise I will help you with your project.",
       "I promise that I'll help you with your project.",
       "I promise that I will help you with your project."
      ],
      "why": "Обещание: I promise + I'll (I will) + глагол.",
      "wrong": [
       {
        "a": [
         "I promise I help you with your project."
        ],
        "why": "Обещаем на будущее — нужно will: I'll help."
       },
       {
        "a": [
         "I promise I'll to help you with your project.",
         "I promise I will to help you with your project."
        ],
        "why": "После will — без to: I'll help."
       }
      ],
      "other": "Начни с I promise I'll …"
     }
    },
    {
     "src": "Let's go to the museum today.",
     "task": "Предложи то же самое через *Shall we…?*",
     "answers": [
      "Shall we go to the museum today?"
     ],
     "why": "Предлагаешь идею — Shall we + глагол?",
     "wrong": [
      {
       "a": [
        "Will we go to the museum today?"
       ],
       "why": "*Will we…?* — «мы пойдём?», вопрос о будущем. Предложение — *Shall* we…?"
      },
      {
       "a": [
        "Shall we to go to the museum today?"
       ],
       "why": "После shall — глагол без to."
      },
      {
       "a": [
        "Shall we going to the museum today?"
       ],
       "why": "После shall — простой глагол: go."
      }
     ],
     "other": "Начни с Shall we go …",
     "retry": {
      "src": "Let's have pizza tonight.",
      "task": "Предложи то же самое через *Shall we…?*",
      "answers": [
       "Shall we have pizza tonight?"
      ],
      "why": "Предлагаешь идею — Shall we + глагол?",
      "wrong": [
       {
        "a": [
         "Will we have pizza tonight?"
        ],
        "why": "*Will we…?* — «у нас будет?», вопрос о будущем. Предложение — *Shall* we…?"
       },
       {
        "a": [
         "Shall we to have pizza tonight?"
        ],
        "why": "После shall — глагол без to."
       }
      ],
      "other": "Начни с Shall we have …"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Письмо бабушке",
   "hint": "После will, 'll и shall стоит глагол без to и без -s — его и отмечай.",
   "items": [
    {
     "task": "Нажми на глаголы, которые стоят после will / 'll или Shall I — что будет сделано.",
     "text": "Dear Grandma, thank you for the lovely scarf! I'll wear it every day, I promise. Mum says we will visit you next month. Shall I bring my photos from the summer camp? I'll show you everything!",
     "ok": [
      9,
      19,
      25,
      33
     ],
     "notes": {
      "8": "*I'll* = I will. Отмечай глагол после него: wear.",
      "14": "*promise* — «обещаю» — это говорится сейчас. А обещанное действие — wear.",
      "16": "*says* — «говорит», это сейчас, не после will.",
      "2": "*thank you* — «спасибо», здесь нет will."
     },
     "why": "После will / 'll и shall — глагол без to и без -s: wear, visit, bring, show.",
     "retry": {
      "task": "Нажми на глаголы, которые стоят после will / 'll или Shall I — что будет сделано.",
      "text": "Hi Tom! Thanks for the invitation. I'll come to your party on Saturday, I promise. My sister will make a cake for you. Shall I buy some balloons? See you soon!",
      "ok": [
       7,
       18,
       25
      ],
      "notes": {
       "6": "*I'll* = I will. Отмечай глагол после него: come.",
       "14": "*promise* — «обещаю» — это говорится сейчас. А обещанное действие — come.",
       "28": "*See you soon!* — «До встречи!», здесь нет will.",
       "2": "*Thanks* — «спасибо», это не глагол после will."
      },
      "why": "После will / 'll и shall — глагол без to и без -s: come, make, buy."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После will и shall — глагол без to и без -s. Shall — только с I и we.",
   "items": [
    {
     "q": "В одном предложении ошибка. Найди его.",
     "cards": [
      {
       "t": "She'll help you.",
       "why": "will ('ll) + help — верно."
      },
      {
       "t": "We'll come at six.",
       "why": "will ('ll) + come — верно."
      },
      {
       "t": "He will to call you.",
       "ok": true,
       "why": "После will — без to: He will call you. Остальные — без ошибок."
      },
      {
       "t": "Shall we dance?",
       "why": "Shall we + глагол — верно."
      },
      {
       "t": "I'll write to you.",
       "why": "will ('ll) + write — верно."
      }
     ],
     "why": "will / 'll / shall + глагол без to и без -s.",
     "retry": {
      "q": "В одном предложении ошибка. Найди его.",
      "cards": [
       {
        "t": "They'll be here soon.",
        "why": "will ('ll) + be — верно."
       },
       {
        "t": "Shall I open the door?",
        "why": "Shall I + глагол — верно."
       },
       {
        "t": "Tom will brings the ball.",
        "ok": true,
        "why": "После will — без -s: Tom will bring the ball. Остальные — без ошибок."
       },
       {
        "t": "I promise I'll try.",
        "why": "I promise + I'll + try — верно."
       },
       {
        "t": "We'll meet you there.",
        "why": "will ('ll) + meet — верно."
       }
      ],
      "why": "will / 'll / shall + глагол без to и без -s."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой, потом исправь его.",
   "hint": "После will — глагол без -s и без to. Предлагаешь помощь или идею — Shall I / Shall we, а не Will.",
   "items": [
    {
     "s": "My brother will helps you with the box.",
     "bad": 3,
     "fix": [
      "help"
     ],
     "why": "После will — глагол без -s: will *help*.",
     "wrong": [
      {
       "a": [
        "helping"
       ],
       "why": "После will — простой глагол: *help*."
      }
     ],
     "pick": {
      "2": "*will* — верно: брат обещает помочь. Ошибка в глаголе после will."
     },
     "retry": {
      "s": "Don't worry, Mum will makes dinner tonight.",
      "bad": 4,
      "fix": [
       "make"
      ],
      "why": "После will — глагол без -s: will *make*.",
      "wrong": [
       {
        "a": [
         "making"
        ],
        "why": "После will — простой глагол: *make*."
       }
      ],
      "pick": {
       "3": "*will* — верно. Ошибка в глаголе после will."
      }
     }
    },
    {
     "s": "It's dark in here. Will I turn on the light?",
     "bad": 4,
     "fix": [
      "Shall"
     ],
     "opts": [
      "Shall",
      "Do",
      "Am"
     ],
     "why": "Предлагаешь помощь — *Shall* I…?",
     "wrong": [
      {
       "a": [
        "Do"
       ],
       "why": "*Do I…?* — вопрос о привычке. Предлагаешь помощь — *Shall* I…?"
      },
      {
       "a": [
        "Am"
       ],
       "why": "*Am* не ставят перед глаголом без -ing. Нужно *Shall* I…?"
      }
     ],
     "pick": {
      "6": "*turn* — верно: после shall глагол без to."
     },
     "retry": {
      "s": "We're hungry. Will we order a pizza?",
      "bad": 2,
      "fix": [
       "Shall"
      ],
      "opts": [
       "Shall",
       "Do",
       "Are"
      ],
      "why": "Предлагаешь идею — *Shall* we…?",
      "wrong": [
       {
        "a": [
         "Do"
        ],
        "why": "*Do we…?* — вопрос о привычке. Предлагаешь идею — *Shall* we…?"
       },
       {
        "a": [
         "Are"
        ],
        "why": "*Are* не ставят перед глаголом без -ing. Нужно *Shall* we…?"
       }
      ],
      "pick": {
       "4": "*order* — верно: после shall глагол без to."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "will + глагол без to и без -s. Shall — только I и we, в вопросе-предложении.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "will / shall + глагол без to и без -s; Shall — с I и we.",
     "rows": [
      {
       "s": "I promise I'll help you.",
       "ok": true,
       "why": "Обещание: I'll + help. Всё верно.",
       "brief": "I'll + глагол."
      },
      {
       "s": "She will comes tomorrow.",
       "ok": false,
       "why": "После will — без -s: She will *come* tomorrow.",
       "brief": "Нужно will come."
      },
      {
       "s": "Shall we go to the cinema tonight?",
       "ok": true,
       "why": "Предлагаешь идею — Shall we + глагол. Всё верно.",
       "brief": "Shall we + глагол."
      },
      {
       "s": "Shall he open the window?",
       "ok": false,
       "why": "Shall здесь — только с I и we: *Shall I* open the window?",
       "brief": "Shall — с I и we."
      },
      {
       "s": "We'll send you a postcard.",
       "ok": true,
       "why": "we'll + send. Всё верно.",
       "brief": "we'll + глагол."
      },
      {
       "s": "I'll to call you later.",
       "ok": false,
       "why": "После will — без to: I'll *call* you later.",
       "brief": "Без to."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "will / shall + глагол без to и без -s; Shall — с I и we.",
      "rows": [
       {
        "s": "Don't worry, I'll be there.",
        "ok": true,
        "why": "I'll + be. Всё верно.",
        "brief": "I'll + глагол."
       },
       {
        "s": "Tom will to bring his guitar.",
        "ok": false,
        "why": "После will — без to: Tom will *bring* his guitar.",
        "brief": "Без to."
       },
       {
        "s": "Shall I carry your bag?",
        "ok": true,
        "why": "Предлагаешь помощь — Shall I + глагол. Всё верно.",
        "brief": "Shall I + глагол."
       },
       {
        "s": "Shall they come with us?",
        "ok": false,
        "why": "Shall здесь — только с I и we: *Shall we* go with them?",
        "brief": "Shall — с I и we."
       },
       {
        "s": "My parents will love this present.",
        "ok": true,
        "why": "will + love. Всё верно.",
        "brief": "will + глагол."
       },
       {
        "s": "He wills help us.",
        "ok": false,
        "why": "will не меняется: He *will* help us.",
        "brief": "will без -s."
       }
      ]
     }
    }
   ]
  }
 ]
};
