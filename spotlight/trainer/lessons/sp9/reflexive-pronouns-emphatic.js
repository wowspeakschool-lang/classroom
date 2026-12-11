/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-reflexive-pronouns-emphatic",
 "grade": 9,
 "group": "10+",
 "module": "Module 6 · Town & Community",
 "topic": "Reflexive pronouns",
 "title": "Reflexive pronouns: I did it myself; we met (без -self)",
 "memo": {
  "rule": "Слово на *-self* в конце предложения может значить *«сам, лично»*: I painted it {b:myself} — Я сам это покрасил. А после *wash, dress, shave, meet, wake up, complain, afford* слово на *-self* {r:не ставим}, хотя по-русски «-ся» или «себе».",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{b:-self} в конце\n= «сам, лично»",
     "I painted the fence {b:myself}.\nЯ сам покрасил забор."
    ],
    [
     "Do it {b:yourself}!",
     "Don't ask me — do it {b:yourself}!\nНе проси меня — сделай сам!"
    ]
   ]
  },
  "tables": [
   {
    "title": "Без -self, хотя по-русски «-ся» / «себе»",
    "head": [
     "Глагол",
     "Пример"
    ],
    "rows": [
     [
      "wash, dress\nмыться, одеваться",
      "I {g:washed} and {g:dressed} quickly.\nЯ быстро умылся и оделся."
     ],
     [
      "shave\nбриться",
      "Dad {g:shaves} every morning.\nПапа бреется каждое утро."
     ],
     [
      "meet\nвстречаться",
      "We {g:met} at the bus stop.\nМы встретились на остановке."
     ],
     [
      "wake up\nпросыпаться",
      "I {g:woke up} at seven.\nЯ проснулся в семь."
     ],
     [
      "complain\nжаловаться",
      "She never {g:complains}.\nОна никогда не жалуется."
     ],
     [
      "afford\nпозволить себе",
      "We can't {g:afford} a new car.\nМы не можем позволить себе новую машину."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "We met ourselves at the café.",
    "good": "We met at the café.",
    "why": "*meet* — без -self."
   },
   {
    "bad": "I can't afford myself a new phone.",
    "good": "I can't afford a new phone.",
    "why": "*afford* — без -self."
   },
   {
    "bad": "He complained himself about the noise.",
    "good": "He complained about the noise.",
    "why": "*complain* — без -self."
   }
  ],
  "remember": "«Сам, лично сделал» — {b:-self} в конце: I made it {b:myself}. Умываться, одеваться, бриться, встречаться, просыпаться, жаловаться — {r:без -self}.",
  "note": "Исключение — маленькие дети и животные: My sister is three, and she can dress *herself*! The cat is washing *itself*.",
  "examples": [
   {
    "en": "We didn't call a builder — we repaired the roof ourselves.",
    "ru": "Мы не стали звать строителя — сами починили крышу."
   },
   {
    "en": "The mayor will open the new library himself.",
    "ru": "Мэр сам откроет новую библиотеку."
   },
   {
    "en": "Let's meet outside the town hall at six.",
    "ru": "Давай встретимся у здания мэрии в шесть."
   },
   {
    "en": "Our neighbours often complain about the traffic.",
    "ru": "Наши соседи часто жалуются на пробки."
   },
   {
    "en": "My little brother can't dress himself yet.",
    "ru": "Мой младший брат ещё не умеет сам одеваться."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "«Сам, лично» — слово на *-self* в конце. *meet, shave, wash, complain* — без *-self*. Маленькие дети и животные — исключение.",
   "items": [
    {
     "q": "I didn't buy this cake — I made it ___!",
     "opts": [
      {
       "t": "myself",
       "ok": true,
       "why": "«Сам испёк» — *myself* в конце."
      },
      {
       "t": "me",
       "why": "«Сам, лично» — *myself*, а не me."
      },
      {
       "t": "mine",
       "why": "*mine* — «мой». «Сам» — *myself*."
      }
     ],
     "retry": {
      "q": "Nobody helped Grandma in the garden — she planted all the flowers ___.",
      "opts": [
       {
        "t": "herself",
        "ok": true,
        "why": "«Сама посадила» — *herself* в конце."
       },
       {
        "t": "her",
        "why": "«Сама, лично» — *herself*, а не her."
       },
       {
        "t": "hers",
        "why": "*hers* — «её». «Сама» — *herself*."
       }
      ]
     }
    },
    {
     "q": "We ___ outside the library at five.",
     "opts": [
      {
       "t": "met",
       "ok": true,
       "why": "*meet* — «встречаться» — без -self: We *met*."
      },
      {
       "t": "met ourselves",
       "why": "*meet* — без -self, хотя по-русски «встретились»: We *met*."
      },
      {
       "t": "met us",
       "why": "*met us* — «встретили нас». Мы встретились: просто *met*."
      }
     ],
     "retry": {
      "q": "Every morning my dad ___ in the bathroom.",
      "opts": [
       {
        "t": "shaves",
        "ok": true,
        "why": "*shave* — «бриться» — без -self: Dad *shaves*."
       },
       {
        "t": "shaves himself",
        "why": "*shave* — без -self, хотя по-русски «бреется»: Dad *shaves*."
       },
       {
        "t": "shaves him",
        "why": "*shaves him* — «бреет его» (кого-то другого). Сам бреется — *shaves*."
       }
      ]
     }
    },
    {
     "q": "My little sister is only three, but she can already dress ___!",
     "opts": [
      {
       "t": "herself",
       "ok": true,
       "why": "Исключение: о маленьких детях говорят *dress herself* — «сама одевается»."
      },
      {
       "t": "her",
       "why": "*dress her* — «одевать её» (кого-то другого). Сама — *herself*."
      },
      {
       "t": "hers",
       "why": "*hers* — «её». Сама одевается — *herself*."
      }
     ],
     "retry": {
      "q": "Our cat always washes ___ after dinner.",
      "opts": [
       {
        "t": "itself",
        "ok": true,
        "why": "Исключение: о животных говорят *wash itself* — «умывается»."
       },
       {
        "t": "it",
        "why": "*washes it* — «моет его» (что-то другое). Сам умывается — *itself*."
       },
       {
        "t": "its",
        "why": "*its* — «его». Сам умывается — *itself*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "С -self или без?",
   "hint": "*cut, hurt, burn, enjoy, introduce, behave, teach, dry* — с *-self*. *wash, dress, shave, meet, wake up, complain, afford* — без *-self*.",
   "items": [
    {
     "cols": [
      "С -self",
      "Без -self"
     ],
     "cards": [
      {
       "t": "cut (порезаться)",
       "c": 0,
       "why": "*cut yourself* — порезаться."
      },
      {
       "t": "meet (встретиться)",
       "c": 1,
       "why": "*meet* — без -self: We met at six."
      },
      {
       "t": "hurt (ушибиться)",
       "c": 0,
       "why": "*hurt yourself* — ушибиться."
      },
      {
       "t": "wash (умыться)",
       "c": 1,
       "why": "*wash* — без -self: I washed quickly."
      },
      {
       "t": "enjoy (хорошо провести время)",
       "c": 0,
       "why": "*enjoy yourself* — хорошо провести время."
      },
      {
       "t": "complain (жаловаться)",
       "c": 1,
       "why": "*complain* — без -self: She complained about the noise."
      },
      {
       "t": "introduce (представиться)",
       "c": 0,
       "why": "*introduce yourself* — представиться."
      },
      {
       "t": "afford (позволить себе)",
       "c": 1,
       "why": "*afford* — без -self: I can't afford it."
      }
     ],
     "why": "cut, hurt, enjoy, introduce — с -self; meet, wash, complain, afford — без.",
     "retry": {
      "cols": [
       "С -self",
       "Без -self"
      ],
      "cards": [
       {
        "t": "burn (обжечься)",
        "c": 0,
        "why": "*burn yourself* — обжечься."
       },
       {
        "t": "shave (побриться)",
        "c": 1,
        "why": "*shave* — без -self: Dad shaves every day."
       },
       {
        "t": "behave (вести себя хорошо)",
        "c": 0,
        "why": "*behave yourself* — веди себя хорошо."
       },
       {
        "t": "wake up (проснуться)",
        "c": 1,
        "why": "*wake up* — без -self: I woke up at seven."
       },
       {
        "t": "teach (научиться самому)",
        "c": 0,
        "why": "*teach yourself* — научиться самому."
       },
       {
        "t": "dress (одеться)",
        "c": 1,
        "why": "*dress* — без -self (кроме маленьких детей): I dressed quickly."
       },
       {
        "t": "dry (вытереться)",
        "c": 0,
        "why": "*dry yourself* — вытереться."
       },
       {
        "t": "meet (познакомиться)",
        "c": 1,
        "why": "*meet* — без -self: We met last year."
       }
      ],
      "why": "burn, behave, teach, dry — с -self; shave, wake up, dress, meet — без."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши нужное",
   "hint": "«Сам, лично» — слово на *-self* в конце. Глагол из скобок — без *-self*: complain, wake up, afford, shave.",
   "items": [
    {
     "q": "Do you need help with this, or can you do it ___?",
     "answers": [
      "yourself"
     ],
     "why": "«Сам» — *yourself* в конце: do it *yourself*.",
     "wrong": [
      {
       "a": [
        "you"
       ],
       "why": "«Сам, лично» — *yourself*, а не you."
      },
      {
       "a": [
        "yourselves"
       ],
       "why": "Ты один — *yourself*."
      }
     ],
     "other": "Нужно слово на -self.",
     "retry": {
      "q": "We didn't call a plumber — we fixed the tap ___.",
      "answers": [
       "ourselves"
      ],
      "why": "«Сами» — *ourselves* в конце.",
      "wrong": [
       {
        "a": [
         "us"
        ],
        "why": "«Сами, лично» — *ourselves*, а не us."
       },
       {
        "a": [
         "ourself"
        ],
        "why": "Нас много — *ourselves*."
       }
      ],
      "other": "Нужно слово на -selves."
     }
    },
    {
     "q": "Our neighbours ___ (complain) about the noise yesterday.",
     "answers": [
      "complained"
     ],
     "why": "*complain* — без -self: They *complained*.",
     "wrong": [
      {
       "a": [
        "complained themselves"
       ],
       "why": "*complain* — без -self, хотя по-русски «жаловались»: *complained*."
      },
      {
       "a": [
        "complain",
        "complains"
       ],
       "why": "*yesterday* — прошлое: *complained*."
      }
     ],
     "other": "Нужен глагол в прошедшем времени, без -self.",
     "retry": {
      "q": "I ___ (wake up) at six this morning.",
      "answers": [
       "woke up"
      ],
      "why": "*wake up* — без -self: I *woke up* (wake – woke – woken).",
      "wrong": [
       {
        "a": [
         "woke myself up",
         "woke up myself"
        ],
        "why": "*wake up* — без -self, хотя по-русски «проснулся»: *woke up*."
       },
       {
        "a": [
         "waked up"
        ],
        "why": "*wake* — неправильный глагол: wake – *woke* – woken."
       }
      ],
      "other": "Нужен глагол в прошедшем времени, без -self."
     }
    },
    {
     "q": "We can't ___ (afford) a holiday abroad this year.",
     "answers": [
      "afford"
     ],
     "why": "*afford* — без -self: We can't *afford* a holiday.",
     "wrong": [
      {
       "a": [
        "afford ourselves"
       ],
       "why": "*afford* — без -self, хотя по-русски «позволить себе»: *afford*."
      },
      {
       "a": [
        "afford us"
       ],
       "why": "*afford* — без «себе»: просто *afford*."
      }
     ],
     "other": "Нужен глагол без -self.",
     "retry": {
      "q": "My grandad ___ (shave) every morning.",
      "answers": [
       "shaves"
      ],
      "why": "*shave* — без -self: He *shaves*.",
      "wrong": [
       {
        "a": [
         "shaves himself"
        ],
        "why": "*shave* — без -self, хотя по-русски «бреется»: *shaves*."
       },
       {
        "a": [
         "shave"
        ],
        "why": "*my grandad* — он: *shaves*, с -s."
       }
      ],
      "other": "Нужен глагол без -self."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*-self* ставим, когда «сам себя» (cut, hurt, enjoy…) или «сам, лично». После *meet, complain, wash, afford* — без *-self*.",
   "items": [
    {
     "q": "В каком предложении -self лишнее?",
     "cards": [
      {
       "t": "We met ourselves at the café.",
       "ok": true,
       "why": "*meet* — без -self: We *met* at the café. Поэтому лишнее."
      },
      {
       "t": "I painted the picture myself.",
       "why": "*myself* — «сам, лично»: верно."
      },
      {
       "t": "He hurt himself.",
       "why": "*hurt himself* — ушибся: верно."
      },
      {
       "t": "Did you make this cake yourself?",
       "why": "*yourself* — «сам»: верно."
      }
     ],
     "why": "meet — без -self; в остальных -self на месте.",
     "retry": {
      "q": "В каком предложении -self лишнее?",
      "cards": [
       {
        "t": "He complained himself to the teacher.",
        "ok": true,
        "why": "*complain* — без -self: He *complained* to the teacher. Поэтому лишнее."
       },
       {
        "t": "The kids enjoyed themselves.",
        "why": "*enjoy themselves* — хорошо провели время: верно."
       },
       {
        "t": "I fixed it myself.",
        "why": "*myself* — «сам, лично»: верно."
       },
       {
        "t": "She introduced herself.",
        "why": "*introduce herself* — представилась: верно."
       }
      ],
      "why": "complain — без -self; в остальных -self на месте."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Сам испёк!",
   "hint": "«Сам, лично» — *-self* в конце. *wake up, meet* — без *-self*. О маленьких детях — *dress himself*.",
   "items": [
    {
     "names": [
      "Emma",
      "Nick"
     ],
     "scene": "Эмма пришла к Нику на день рождения.",
     "lines": [
      {
       "who": 0,
       "t": "This cake is delicious! Did you buy it?"
      },
      {
       "who": 1,
       "t": "No, I baked it ___!",
       "opts": [
        {
         "t": "myself",
         "ok": true,
         "why": "«Сам испёк» — *myself* в конце."
        },
        {
         "t": "me",
         "why": "«Сам, лично» — *myself*, а не me."
        },
        {
         "t": "mine",
         "why": "*mine* — «мой». «Сам» — *myself*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wow! You must have got up really early."
      },
      {
       "who": 1,
       "t": "Yes, I ___ at six.",
       "opts": [
        {
         "t": "woke up",
         "ok": true,
         "why": "*wake up* — без -self: I *woke up*."
        },
        {
         "t": "woke myself up",
         "why": "*wake up* — без -self, хотя по-русски «проснулся»: *woke up*."
        },
        {
         "t": "woke me up",
         "why": "*woke me up* — «(кто-то) разбудил меня». Сам проснулся — *woke up*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Is Sam coming to the party?"
      },
      {
       "who": 1,
       "t": "Yes, we're ___ at the bus stop at four.",
       "opts": [
        {
         "t": "meeting",
         "ok": true,
         "why": "*meet* — без -self: we're *meeting*."
        },
        {
         "t": "meeting ourselves",
         "why": "*meet* — без -self, хотя по-русски «встречаемся»: *meeting*."
        },
        {
         "t": "meeting us",
         "why": "*meeting us* — «встречаем нас». Мы встречаемся — просто *meeting*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! Can I help with the decorations?"
      },
      {
       "who": 1,
       "t": "Thanks, but my little brother wants to put them up ___.",
       "opts": [
        {
         "t": "himself",
         "ok": true,
         "why": "«Сам» — *himself* в конце."
        },
        {
         "t": "him",
         "why": "«Сам, лично» — *himself*, а не him."
        },
        {
         "t": "his",
         "why": "*his* — «его». «Сам» — *himself*."
        }
       ]
      }
     ],
     "why": "baked it myself, put them up himself — «сам»; woke up, meeting — без -self.",
     "retry": {
      "names": [
       "Dad",
       "Mia"
      ],
      "scene": "Миа опаздывает в школу.",
      "lines": [
       {
        "who": 0,
        "t": "Mia, why are you so late? Did you ___ late?",
        "opts": [
         {
          "t": "wake up",
          "ok": true,
          "why": "*wake up* — без -self: Did you *wake up* late?"
         },
         {
          "t": "wake yourself up",
          "why": "*wake up* — без -self, хотя по-русски «проснулась»: *wake up*."
         },
         {
          "t": "wake you up",
          "why": "*wake you up* — «разбудить тебя». Сама проснулась — *wake up*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No! Leo is only four and he can't dress ___ yet, so I helped him.",
        "opts": [
         {
          "t": "himself",
          "ok": true,
          "why": "Исключение: о маленьких детях говорят *dress himself* — «сам одевается»."
         },
         {
          "t": "him",
          "why": "*dress him* — «одевать его». Сам одеваться — *himself*."
         },
         {
          "t": "his",
          "why": "*his* — «его». Сам одеваться — *himself*."
         }
        ]
       },
       {
        "who": 0,
        "t": "That's kind of you. Did you make your sandwiches?"
       },
       {
        "who": 1,
        "t": "Yes, I made them ___.",
        "opts": [
         {
          "t": "myself",
          "ok": true,
          "why": "«Сама сделала» — *myself* в конце."
         },
         {
          "t": "me",
          "why": "«Сама, лично» — *myself*, а не me."
         },
         {
          "t": "mine",
          "why": "*mine* — «мой». «Сама» — *myself*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Well done! And don't ___ about the rain — take your umbrella.",
        "opts": [
         {
          "t": "complain",
          "ok": true,
          "why": "*complain* — без -self: don't *complain*."
         },
         {
          "t": "complain yourself",
          "why": "*complain* — без -self, хотя по-русски «жалуйся»: *complain*."
         },
         {
          "t": "complain you",
          "why": "После *complain* не нужно «you»: просто *complain*."
         }
        ]
       }
      ],
      "why": "wake up, complain — без -self; dress himself — о маленьком ребёнке; made them myself — «сама»."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перестрой предложение",
   "hint": "«Никто не помог — сделал сам»: *-self* в конце. *meet, afford, complain* — убери *-self*.",
   "items": [
    {
     "src": "Nobody helped Kate. She decorated the room.",
     "task": "Скажи одним предложением, что Кейт всё сделала сама. Начни: Kate decorated…",
     "answers": [
      "Kate decorated the room herself.",
      "Kate decorated the room by herself."
     ],
     "why": "«Сама» — *herself* в конце: Kate decorated the room *herself*.",
     "wrong": [
      {
       "a": [
        "Kate decorated the room her."
       ],
       "why": "«Сама» — *herself*, а не her."
      },
      {
       "a": [
        "Kate decorated herself the room."
       ],
       "why": "*herself* в значении «сама» ставим в конец: decorated the room *herself*."
      }
     ],
     "other": "Схема: Kate decorated the room + herself.",
     "retry": {
      "src": "Nobody helped the boys. They built the treehouse.",
      "task": "Скажи одним предложением, что мальчики всё сделали сами. Начни: The boys built…",
      "answers": [
       "The boys built the treehouse themselves.",
       "The boys built the treehouse by themselves."
      ],
      "why": "«Сами» — *themselves* в конце.",
      "wrong": [
       {
        "a": [
         "The boys built the treehouse theirselves."
        ],
        "why": "Такого слова нет: *themselves*."
       },
       {
        "a": [
         "The boys built themselves the treehouse."
        ],
        "why": "*themselves* в значении «сами» ставим в конец: built the treehouse *themselves*."
       }
      ],
      "other": "Схема: The boys built the treehouse + themselves."
     }
    },
    {
     "src": "We met ourselves in front of the cinema.",
     "task": "Исправь предложение.",
     "answers": [
      "We met in front of the cinema.",
      "We met each other in front of the cinema."
     ],
     "why": "*meet* — без -self: We *met* in front of the cinema.",
     "wrong": [
      {
       "a": [
        "We met us in front of the cinema."
       ],
       "why": "*met us* — «встретили нас». Мы встретились: просто *met*."
      }
     ],
     "other": "Убери лишнее слово после met.",
     "retry": {
      "src": "I can't afford myself a new bike.",
      "task": "Исправь предложение.",
      "answers": [
       "I can't afford a new bike.",
       "I cannot afford a new bike."
      ],
      "why": "*afford* — без -self: I can't *afford* a new bike.",
      "wrong": [
       {
        "a": [
         "I can't afford me a new bike."
        ],
        "why": "*afford* — без «себе»: I can't *afford* a new bike."
       }
      ],
      "other": "Убери лишнее слово после afford."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Лишние -self",
   "hint": "После *wake up, wash, meet, complain, shave* слово на *-self* не нужно. «Сам, лично», маленькие дети и животные — с *-self*.",
   "items": [
    {
     "task": "Нажми на все лишние слова на -self / -selves.",
     "text": "On Saturday I woke myself up early and washed myself quickly. Then Lucy and I met ourselves at the market. We picked all the strawberries ourselves and made a cake. Lucy's little brother, who is three, dressed himself and came too!",
     "ok": [
      4,
      9,
      16
     ],
     "notes": {
      "25": "*ourselves* — «сами собрали»: верно.",
      "37": "Малыш сам оделся — о маленьких детях *dress himself*: верно."
     },
     "why": "Лишние: *woke myself up* → *woke up*, *washed myself* → *washed*, *met ourselves* → *met*.",
     "retry": {
      "task": "Нажми на все лишние слова на -self / -selves.",
      "text": "Grandpa shaves himself every morning. Today he complained himself about the cold water, so Grandma fixed the boiler herself. Then they met themselves with friends in the park. At home their cat was washing itself in the sun.",
      "ok": [
       2,
       8,
       22
      ],
      "notes": {
       "18": "*herself* — «сама починила»: верно.",
       "34": "Кошка умывается — о животных *wash itself*: верно."
      },
      "why": "Лишние: *shaves himself* → *shaves*, *complained himself* → *complained*, *met themselves* → *met*."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "«Сам» — слово на *-self*, а не me / her. Один — *-self*, двое и больше — *-selves*; himself, themselves.",
   "items": [
    {
     "s": "I fixed the computer me!",
     "bad": 4,
     "fix": [
      "myself"
     ],
     "why": "«Сам починил» — *myself*.",
     "wrong": [
      {
       "a": [
        "my self"
       ],
       "why": "Пишется слитно: *myself*."
      }
     ],
     "pick": {
      "1": "*fixed* на месте. Ошибка в последнем слове."
     },
     "retry": {
      "s": "Anna made the dress her.",
      "bad": 4,
      "fix": [
       "herself"
      ],
      "why": "«Сама сшила» — *herself*.",
      "wrong": [
       {
        "a": [
         "hers"
        ],
        "why": "*hers* — «её». «Сама» — *herself*."
       }
      ],
      "pick": {
       "1": "*made* на месте. Ошибка в последнем слове."
      }
     }
    },
    {
     "s": "My little brother can dress hisself now.",
     "bad": 5,
     "fix": [
      "himself"
     ],
     "why": "Правильно — *himself*. О маленьком ребёнке *dress himself* — верно.",
     "wrong": [
      {
       "a": [
        "him"
       ],
       "why": "*dress him* — «одевать его». Сам — *himself*."
      }
     ],
     "retry": {
      "s": "The kids decorated the classroom theirselves.",
      "bad": 5,
      "fix": [
       "themselves"
      ],
      "why": "Правильно — *themselves*.",
      "wrong": [
       {
        "a": [
         "them"
        ],
        "why": "«Сами» — *themselves*, а не them."
       }
      ]
     }
    },
    {
     "s": "Anna, did you paint this picture yourselves?",
     "bad": 6,
     "fix": [
      "yourself"
     ],
     "why": "Анна одна — *yourself*.",
     "wrong": [
      {
       "a": [
        "you"
       ],
       "why": "«Сама» — *yourself*, а не you."
      }
     ],
     "pick": {
      "3": "*paint* на месте. Ошибка в последнем слове."
     },
     "retry": {
      "s": "Did you two build this robot yourself?",
      "bad": 6,
      "fix": [
       "yourselves"
      ],
      "why": "Вас двое — *yourselves*.",
      "wrong": [
       {
        "a": [
         "you"
        ],
        "why": "«Сами» — *yourselves*, а не you."
       }
      ],
      "pick": {
       "3": "*build* на месте. Ошибка в последнем слове."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "«Сам, лично» — *-self* в конце. *wash, dress, shave, meet, wake up, complain, afford* — без *-self* (кроме малышей и животных).",
   "items": [
    {
     "q": "Верно ли утверждение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "«I made it myself» значит «Я сам это сделал».",
       "ok": true,
       "why": "Да: *myself* в конце — «сам, лично».",
       "brief": "Верно."
      },
      {
       "s": "«We met ourselves at six» — правильно.",
       "ok": false,
       "why": "Нет: *meet* — без -self: We *met* at six.",
       "brief": "Правильно: We met."
      },
      {
       "s": "После *wash, dress, shave* обычно не ставят -self.",
       "ok": true,
       "why": "Да: I washed and dressed. He shaves.",
       "brief": "Верно."
      },
      {
       "s": "«I can't afford myself a car» — правильно.",
       "ok": false,
       "why": "Нет: *afford* — без -self: I can't *afford* a car.",
       "brief": "Правильно: can't afford."
      },
      {
       "s": "О маленьком ребёнке можно сказать «She can dress herself».",
       "ok": true,
       "why": "Да: о малышах и животных -self ставят.",
       "brief": "Верно: исключение."
      }
     ],
     "why": "-self в конце — «сам»; meet, afford, wash — без -self; малыши — исключение.",
     "retry": {
      "q": "Верно ли утверждение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "«Do it yourself!» значит «Сделай сам!».",
        "ok": true,
        "why": "Да: *yourself* — «сам».",
        "brief": "Верно."
       },
       {
        "s": "«He complained himself about the noise» — правильно.",
        "ok": false,
        "why": "Нет: *complain* — без -self: He *complained*.",
        "brief": "Правильно: complained."
       },
       {
        "s": "«We met at the cinema» — правильно.",
        "ok": true,
        "why": "Да: *meet* — без -self.",
        "brief": "Верно."
       },
       {
        "s": "«I woke myself up at seven» — обычный способ сказать «я проснулся в семь».",
        "ok": false,
        "why": "Нет: обычно — *I woke up at seven*, без -self.",
        "brief": "Обычно: I woke up."
       },
       {
        "s": "«The cat is washing itself» — правильно.",
        "ok": true,
        "why": "Да: о животных -self ставят.",
        "brief": "Верно: исключение."
       }
      ],
      "why": "Do it yourself — «сам»; complain, wake up — без -self; животные — исключение."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "«Сам, лично» — *-self* в самом конце. *meet, wake up* — без *-self*.",
   "items": [
    {
     "ru": "Я сам испёк этот торт.",
     "words": [
      "I",
      "baked",
      "this",
      "cake",
      "myself"
     ],
     "extra": [
      "me"
     ],
     "answer": "I baked this cake myself.",
     "why": "«Сам» — *myself* в конце.",
     "extraWhy": {
      "me": "«Сам» — *myself*, а не me."
     },
     "wrong": [
      {
       "a": "I baked myself this cake.",
       "why": "*myself* в значении «сам» — в конце: baked this cake *myself*."
      }
     ],
     "retry": {
      "ru": "Мы сами покрасили забор.",
      "words": [
       "We",
       "painted",
       "the",
       "fence",
       "ourselves"
      ],
      "extra": [
       "us"
      ],
      "answer": "We painted the fence ourselves.",
      "why": "«Сами» — *ourselves* в конце.",
      "extraWhy": {
       "us": "«Сами» — *ourselves*, а не us."
      },
      "wrong": [
       {
        "a": "We painted ourselves the fence.",
        "why": "*ourselves* в значении «сами» — в конце: painted the fence *ourselves*."
       }
      ]
     }
    },
    {
     "ru": "Мы встретились у кинотеатра.",
     "words": [
      "We",
      "met",
      "outside",
      "the",
      "cinema"
     ],
     "extra": [
      "ourselves"
     ],
     "answer": "We met outside the cinema.",
     "why": "*meet* — без -self: We *met*.",
     "extraWhy": {
      "ourselves": "*meet* — без -self, хотя по-русски «встретились»."
     },
     "wrong": [
      {
       "a": "We outside met the cinema.",
       "why": "Порядок: We *met* outside the cinema."
      }
     ],
     "retry": {
      "ru": "Я проснулся в шесть.",
      "words": [
       "I",
       "woke",
       "up",
       "at",
       "six"
      ],
      "extra": [
       "myself"
      ],
      "answer": "I woke up at six.",
      "why": "*wake up* — без -self: I *woke up*.",
      "extraWhy": {
       "myself": "*wake up* — без -self, хотя по-русски «проснулся»."
      },
      "wrong": [
       {
        "a": "I up woke at six.",
        "why": "Порядок: *woke up*, а не up woke."
       }
      ],
      "alt": [
       "At six I woke up."
      ]
     },
     "alt": [
      "Outside the cinema we met."
     ]
    }
   ]
  }
 ]
};
