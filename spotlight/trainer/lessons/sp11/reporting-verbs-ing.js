/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-reporting-verbs-ing",
 "grade": 11,
 "group": "10+",
 "module": "Module 6 · Communication",
 "topic": "Reported Speech (introductory verbs)",
 "title": "Reporting verbs + -ing: accused him of lying, suggested going",
 "memo": {
  "rule": "Некоторые глаголы пересказа требуют после себя глагол с {o:-ing} — сразу или через {p:предлог}: accused me {p:of} {o:lying}.",
  "tables": [
   {
    "title": "Сразу + -ing",
    "head": [
     "Глагол",
     "Пример"
    ],
    "rows": [
     [
      "{b:denied} — отрицал",
      "'I didn't take it!' → He {b:denied} {o:taking} it.\nОн отрицал, что взял это."
     ],
     [
      "{b:admitted} — признал",
      "'Yes, I broke it.' → She {b:admitted} {o:breaking} it.\nОна признала, что разбила это."
     ],
     [
      "{b:suggested} — предложил",
      "'Let's watch a film.' → He {b:suggested} {o:watching} a film.\nОн предложил посмотреть фильм."
     ]
    ]
   },
   {
    "title": "Через предлог + -ing",
    "head": [
     "Глагол",
     "Пример"
    ],
    "rows": [
     [
      "{b:accused} *кого* {p:of} — обвинил",
      "'You read my diary!' → She {b:accused} *me* {p:of} {o:reading} her diary.\nОна обвинила меня в том, что я читал её дневник."
     ],
     [
      "{b:apologised} {p:for} — извинился",
      "'Sorry I'm late.' → He {b:apologised} {p:for} {o:being} late.\nОн извинился за опоздание."
     ],
     [
      "{b:insisted} {p:on} — настоял",
      "'I'll pay — I insist!' → She {b:insisted} {p:on} {o:paying}.\nОна настояла на том, чтобы заплатить."
     ],
     [
      "{b:complained} {p:about} — жаловался",
      "'I have to get up at six!' → He {b:complained} {p:about} {o:having} to get up at six.\nОн жаловался, что ему приходится вставать в шесть."
     ],
     [
      "{b:boasted} {p:about} — хвастался",
      "'I won the chess cup!' → He {b:boasted} {p:about} {o:winning} the chess cup.\nОн хвастался, что выиграл кубок по шахматам."
     ]
    ]
   },
   {
    "title": "suggest — два способа",
    "head": [
     "Как",
     "Пример"
    ],
    "rows": [
     [
      "suggest + {o:-ing}",
      "He suggested {o:going} to the museum.\nОн предложил пойти в музей."
     ],
     [
      "suggest + {g:that} + *кто* + {g:(should)} + глагол",
      "He suggested {g:that} *we* {g:(should) go} to the museum.\nОн предложил нам пойти в музей."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He suggested me to go.",
    "good": "He suggested that I (should) go.",
    "why": "После suggest нет схемы «кому + to»."
   },
   {
    "bad": "She accused me in lying.",
    "good": "She accused me of lying.",
    "why": "По-русски «обвинить в», по-английски accuse *of*."
   },
   {
    "bad": "He apologised for be late.",
    "good": "He apologised for being late.",
    "why": "После предлога — *-ing*."
   }
  ],
  "remember": "После {p:предлога} глагол всегда с {o:-ing}: of {o:lying}, for {o:being}, on {o:paying}. После suggest — {o:-ing} или {g:that} + кто + (should) + глагол, но *никогда* не to.",
  "note": "«Не» — {r:not} перед -ing: apologised for {r:not} calling. admit и boast бывают и так: admitted {p:to} breaking, boasted {p:of} winning. Не путай: refuse, promise, offer — с to (refused {g:to go}).",
  "examples": [
   {
    "en": "'You broke the window!' → The neighbour accused Tom of breaking the window.",
    "ru": "Сосед обвинил Тома в том, что он разбил окно."
   },
   {
    "en": "'Sorry I didn't reply to your email.' → Anna apologised for not replying to my email.",
    "ru": "Анна извинилась, что не ответила на моё письмо."
   },
   {
    "en": "'Let's send a message to the aliens!' → Ben suggested sending a message to the aliens.",
    "ru": "Бен предложил отправить послание инопланетянам."
   },
   {
    "en": "'Why don't you call her?' → Mum suggested that I (should) call her.",
    "ru": "Мама предложила мне позвонить ей."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Какой предлог?",
   "hint": "accuse кого *of*, apologise *for*, insist *on*, complain / boast *about*. После предлога — -ing.",
   "items": [
    {
     "q": "The teacher accused Mike ___ copying his essay from the Internet.",
     "opts": [
      {
       "t": "of",
       "ok": true,
       "why": "accuse кого + *of* + -ing."
      },
      {
       "t": "in",
       "why": "По-русски «обвинить в», но по-английски accuse кого *of*."
      },
      {
       "t": "for",
       "why": "for — после apologise. accuse кого *of*."
      }
     ],
     "retry": {
      "q": "Lucy apologised ___ forgetting my birthday.",
      "opts": [
       {
        "t": "for",
        "ok": true,
        "why": "apologise + *for* + -ing."
       },
       {
        "t": "of",
        "why": "of — после accuse. apologise *for*."
       },
       {
        "t": "about",
        "why": "Извиниться за что-то — apologise *for*."
       }
      ]
     }
    },
    {
     "q": "Dad insisted ___ driving me to the station.",
     "opts": [
      {
       "t": "on",
       "ok": true,
       "why": "insist + *on* + -ing."
      },
      {
       "t": "in",
       "why": "По-русски «настаивать на», по-английски insist *on*."
      },
      {
       "t": "to",
       "why": "После insist to не ставят: insisted *on* driving."
      }
     ],
     "retry": {
      "q": "My brother boasted ___ winning the gaming tournament.",
      "opts": [
       {
        "t": "about",
        "ok": true,
        "why": "boast + *about* + -ing."
       },
       {
        "t": "for",
        "why": "for — после apologise. boast *about*."
       },
       {
        "t": "on",
        "why": "on — после insist. boast *about*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол с -ing",
   "hint": "После deny, admit, suggest и после предлога — глагол с -ing. «Не» — not перед -ing.",
   "items": [
    {
     "q": "'I didn't send that message!' said Jack. → Jack denied ___ (send) that message.",
     "answers": [
      "sending",
      "having sent"
     ],
     "why": "deny + *-ing*: denied sending.",
     "wrong": [
      {
       "a": [
        "to send"
       ],
       "why": "После deny нет to: *sending*."
      },
      {
       "a": [
        "send"
       ],
       "why": "После deny — -ing: *sending*."
      },
      {
       "a": [
        "sent"
       ],
       "why": "После deny — -ing: *sending*."
      }
     ],
     "other": "deny + -ing.",
     "retry": {
      "q": "'Yes, I ate the last biscuit,' said Molly. → Molly admitted ___ (eat) the last biscuit.",
      "answers": [
       "eating",
       "having eaten",
       "to eating"
      ],
      "why": "admit + *-ing*: admitted eating.",
      "wrong": [
       {
        "a": [
         "to eat"
        ],
        "why": "После admit не ставят to + глагол: *eating*."
       },
       {
        "a": [
         "eat"
        ],
        "why": "После admit — -ing: *eating*."
       },
       {
        "a": [
         "ate"
        ],
        "why": "После admit — -ing: *eating*."
       }
      ],
      "other": "admit + -ing."
     }
    },
    {
     "q": "'Sorry I didn't call you back,' Sam said to me. → Sam apologised for ___ (not / call) me back.",
     "answers": [
      "not calling",
      "not having called"
     ],
     "why": "После for — -ing, «не» — *not* перед ним: not calling.",
     "wrong": [
      {
       "a": [
        "calling"
       ],
       "why": "Сэм извиняется, что *не* перезвонил: *not calling*."
      },
      {
       "a": [
        "not to call"
       ],
       "why": "После предлога for — -ing, а не to: *not calling*."
      },
      {
       "a": [
        "didn't call"
       ],
       "why": "После предлога for — -ing: *not calling*."
      },
      {
       "a": [
        "not call"
       ],
       "why": "После предлога for — -ing: *not calling*."
      }
     ],
     "other": "for + not + -ing.",
     "retry": {
      "q": "'Sorry I'm late,' said Kate. → Kate apologised for ___ (be) late.",
      "answers": [
       "being"
      ],
      "why": "После for — *-ing*: being.",
      "wrong": [
       {
        "a": [
         "be"
        ],
        "why": "После предлога for — -ing: *being*."
       },
       {
        "a": [
         "to be"
        ],
        "why": "После предлога for — -ing, а не to: *being*."
       },
       {
        "a": [
         "was"
        ],
        "why": "После предлога for — -ing: *being*."
       }
      ],
      "other": "for + -ing."
     }
    },
    {
     "q": "'Let's go to the planetarium!' said Ann. → Ann suggested ___ (go) to the planetarium.",
     "answers": [
      "going"
     ],
     "why": "suggest + *-ing*: suggested going.",
     "wrong": [
      {
       "a": [
        "to go"
       ],
       "why": "После suggest нет to: *going*."
      },
      {
       "a": [
        "go"
       ],
       "why": "Сразу после suggest — -ing: *going*."
      }
     ],
     "other": "suggest + -ing.",
     "retry": {
      "q": "'Let's record a video message for Grandma,' said Leo. → Leo suggested ___ (record) a video message for Grandma.",
      "answers": [
       "recording"
      ],
      "why": "suggest + *-ing*: suggested recording.",
      "wrong": [
       {
        "a": [
         "to record"
        ],
        "why": "После suggest нет to: *recording*."
       },
       {
        "a": [
         "record"
        ],
        "why": "Сразу после suggest — -ing: *recording*."
       }
      ],
      "other": "suggest + -ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Кто сломал микрофон?",
   "hint": "accuse кого of, apologise for + -ing; deny, admit, suggest + -ing.",
   "items": [
    {
     "names": [
      "Ellie",
      "Tom"
     ],
     "scene": "На школьной радиостанции сломали новый микрофон. Том рассказывает Элли, что было.",
     "lines": [
      {
       "who": 0,
       "t": "Did you hear what happened at the school radio station?"
      },
      {
       "who": 1,
       "t": "Yes! Mr Grant accused Dan ___ the new microphone.",
       "opts": [
        {
         "t": "of breaking",
         "why": "accuse кого + *of* + -ing.",
         "ok": true
        },
        {
         "t": "in breaking",
         "why": "По-русски «обвинить в», по-английски accuse *of*: of breaking."
        },
        {
         "t": "to break",
         "why": "После accused кого — of + -ing: *of breaking*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Did Dan say he did it?"
      },
      {
       "who": 1,
       "t": "No, he ___ touching it.",
       "opts": [
        {
         "t": "denied",
         "why": "Дэн отрицает: *denied* + -ing.",
         "ok": true
        },
        {
         "t": "refused",
         "why": "refused — «отказался», и после него to: refused to… Дэн отрицает вину: *denied* touching."
        }
       ]
      },
      {
       "who": 1,
       "t": "But later Sophie admitted ___ it.",
       "opts": [
        {
         "t": "dropping",
         "why": "admit + *-ing*: admitted dropping.",
         "ok": true
        },
        {
         "t": "to drop",
         "why": "После admit не ставят to + глагол: *dropping*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Poor Dan! Did she say sorry to him?"
      },
      {
       "who": 1,
       "t": "Yes, she apologised ___ him into trouble.",
       "opts": [
        {
         "t": "for getting",
         "why": "apologise + *for* + -ing.",
         "ok": true
        },
        {
         "t": "to get",
         "why": "После apologise — for + -ing: *for getting*."
        },
        {
         "t": "for get",
         "why": "После предлога for — -ing: *for getting*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And Dan suggested ___ a new one together.",
       "opts": [
        {
         "t": "buying",
         "why": "suggest + *-ing*: suggested buying.",
         "ok": true
        },
        {
         "t": "to buy",
         "why": "После suggest нет to: *buying*."
        }
       ]
      }
     ],
     "why": "accused of breaking, denied touching, admitted dropping, apologised for getting, suggested buying.",
     "retry": {
      "names": [
       "Mia",
       "Alex"
      ],
      "scene": "Алекс ходил в кино с двоюродными братом и сестрой. Мия спрашивает, как всё прошло.",
      "lines": [
       {
        "who": 0,
        "t": "How was the cinema with your cousins?"
       },
       {
        "who": 1,
        "t": "Fun! My cousin Rob ___ on paying for everyone.",
        "opts": [
         {
          "t": "insisted",
          "why": "insist + *on* + -ing: insisted on paying.",
          "ok": true
         },
         {
          "t": "suggested",
          "why": "После suggest нет предлога on: suggested paying. А «on paying» — *insisted*."
         }
        ]
       },
       {
        "who": 1,
        "t": "But his sister Kate complained ___ to sit in the front row.",
        "opts": [
         {
          "t": "about having",
          "why": "complain + *about* + -ing.",
          "ok": true
         },
         {
          "t": "to have",
          "why": "После complain — about + -ing: *about having*."
         },
         {
          "t": "about have",
          "why": "После предлога about — -ing: *about having*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And after the film?"
       },
       {
        "who": 1,
        "t": "Rob suggested that we ___ for pizza.",
        "opts": [
         {
          "t": "should go",
          "why": "suggest + that + кто + *(should)* + глагол.",
          "ok": true
         },
         {
          "t": "to go",
          "why": "После suggest that we — (should) + глагол, без to: *should go*."
         },
         {
          "t": "going",
          "why": "После that we нужен обычный глагол: *should go*. -ing — только сразу после suggest."
         }
        ]
       },
       {
        "who": 1,
        "t": "And he boasted ___ the best pizza place in town.",
        "opts": [
         {
          "t": "about knowing",
          "why": "boast + *about* + -ing.",
          "ok": true
         },
         {
          "t": "for knowing",
          "why": "Хвастаться — boast *about* (или of), не for."
         }
        ]
       }
      ],
      "why": "insisted on paying, complained about having, suggested that we should go, boasted about knowing."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "С -ing или с to?",
   "hint": "deny, admit, suggest + -ing; accuse of, apologise for, insist on + -ing. refuse, promise, offer, agree + to.",
   "say": "Разложи глаголы: что идёт после них?",
   "items": [
    {
     "cols": [
      "-ing (или предлог + -ing)",
      "to + глагол"
     ],
     "cards": [
      {
       "t": "deny",
       "c": 0,
       "why": "deny + -ing: denied tak*ing*."
      },
      {
       "t": "suggest",
       "c": 0,
       "why": "suggest + -ing: suggested go*ing*."
      },
      {
       "t": "accuse sb of",
       "c": 0,
       "why": "После of — -ing: accused me of ly*ing*."
      },
      {
       "t": "apologise for",
       "c": 0,
       "why": "После for — -ing: apologised for be*ing* late."
      },
      {
       "t": "refuse",
       "c": 1,
       "why": "refuse + to: refused *to* go."
      },
      {
       "t": "promise",
       "c": 1,
       "why": "promise + to: promised *to* call."
      },
      {
       "t": "offer",
       "c": 1,
       "why": "offer + to: offered *to* help."
      },
      {
       "t": "agree",
       "c": 1,
       "why": "agree + to: agreed *to* come."
      }
     ],
     "why": "deny, suggest, accuse of, apologise for — -ing. refuse, promise, offer, agree — to.",
     "retry": {
      "cols": [
       "-ing (или предлог + -ing)",
       "to + глагол"
      ],
      "cards": [
       {
        "t": "admit",
        "c": 0,
        "why": "admit + -ing: admitted break*ing*."
       },
       {
        "t": "insist on",
        "c": 0,
        "why": "После on — -ing: insisted on pay*ing*."
       },
       {
        "t": "complain about",
        "c": 0,
        "why": "После about — -ing: complained about wait*ing*."
       },
       {
        "t": "boast about",
        "c": 0,
        "why": "После about — -ing: boasted about win*ning*."
       },
       {
        "t": "threaten",
        "c": 1,
        "why": "threaten + to: threatened *to* tell."
       },
       {
        "t": "refuse",
        "c": 1,
        "why": "refuse + to: refused *to* pay."
       },
       {
        "t": "demand",
        "c": 1,
        "why": "demand + to: demanded *to* see."
       },
       {
        "t": "claim",
        "c": 1,
        "why": "claim + to: claimed *to* be."
       }
      ],
      "why": "admit, insist on, complain about, boast about — -ing. threaten, refuse, demand, claim — to."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи с suggested",
   "hint": "suggest + -ing или suggest + that + кто + (should) + глагол. После suggest нет to и нет «кому + to».",
   "items": [
    {
     "src": "'Why don't we send the aliens a song?' Mia said.",
     "task": "Перескажи с -ing: Mia suggested …",
     "answers": [
      "Mia suggested sending the aliens a song.",
      "Mia suggested sending a song to the aliens."
     ],
     "why": "suggest + *-ing*: Mia suggested sending the aliens a song.",
     "wrong": [
      {
       "a": [
        "Mia suggested to send the aliens a song."
       ],
       "why": "После suggest нет to: *sending*."
      },
      {
       "a": [
        "Mia suggested send the aliens a song."
       ],
       "why": "Сразу после suggest — -ing: *sending*."
      }
     ],
     "other": "suggested + sending…",
     "retry": {
      "src": "'Let's take the train,' said Dad.",
      "task": "Перескажи с -ing: Dad suggested …",
      "answers": [
       "Dad suggested taking the train."
      ],
      "why": "suggest + *-ing*: Dad suggested taking the train.",
      "wrong": [
       {
        "a": [
         "Dad suggested to take the train."
        ],
        "why": "После suggest нет to: *taking*."
       },
       {
        "a": [
         "Dad suggested take the train."
        ],
        "why": "Сразу после suggest — -ing: *taking*."
       }
      ],
      "other": "suggested + taking…"
     }
    },
    {
     "src": "'You should see a doctor,' Mum said to me.",
     "task": "Перескажи с that: Mum suggested that I …",
     "answers": [
      "Mum suggested that I should see a doctor.",
      "Mum suggested that I see a doctor."
     ],
     "why": "suggest + *that* + кто + *(should)* + глагол; you → I.",
     "wrong": [
      {
       "a": [
        "Mum suggested me to see a doctor."
       ],
       "why": "После suggest нет схемы «кому + to»: suggested *that I (should) see*."
      },
      {
       "a": [
        "Mum suggested that I to see a doctor."
       ],
       "why": "После that I — (should) + глагол без to: *should see*."
      },
      {
       "a": [
        "Mum suggested that you should see a doctor."
       ],
       "why": "Мама говорила мне — при пересказе you → *I*."
      },
      {
       "a": [
        "Mum suggested that I seeing a doctor."
       ],
       "why": "После that I нужен обычный глагол: *(should) see*."
      }
     ],
     "other": "suggested that I + (should) + see…",
     "retry": {
      "src": "'You should learn some Spanish before the trip,' the teacher said to us.",
      "task": "Перескажи с that: The teacher suggested that we …",
      "answers": [
       "The teacher suggested that we should learn some Spanish before the trip.",
       "The teacher suggested that we learn some Spanish before the trip."
      ],
      "why": "suggest + *that* + кто + *(should)* + глагол; you → we.",
      "wrong": [
       {
        "a": [
         "The teacher suggested us to learn some Spanish before the trip."
        ],
        "why": "После suggest нет схемы «кому + to»: suggested *that we (should) learn*."
       },
       {
        "a": [
         "The teacher suggested that we to learn some Spanish before the trip."
        ],
        "why": "После that we — (should) + глагол без to: *should learn*."
       },
       {
        "a": [
         "The teacher suggested that you should learn some Spanish before the trip."
        ],
        "why": "Учитель говорил нам — при пересказе you → *we*."
       },
       {
        "a": [
         "The teacher suggested that we learning some Spanish before the trip."
        ],
        "why": "После that we нужен обычный глагол: *(should) learn*."
       }
      ],
      "other": "suggested that we + (should) + learn…"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Предлог + -ing",
   "hint": "После предлога глагол всегда с -ing. Но после предлога может стоять и просто слово-предмет или человек.",
   "items": [
    {
     "task": "Нажми на все предлоги, после которых стоит *глагол* с -ing.",
     "text": "Kate apologised for losing my book. Then she insisted on buying me a new one. I thanked her for the present. Her brother accused her of spending too much money on presents.",
     "ok": [
      2,
      9,
      25
     ],
     "why": "for losing, on buying, of spending — предлог + -ing. for the present, on presents — после предлога предмет, а не глагол.",
     "notes": {
      "18": "for *the present* — после for предмет, глагола тут нет.",
      "30": "on *presents* — после on предмет, глагола тут нет."
     },
     "retry": {
      "task": "Нажми на все предлоги, после которых стоит *глагол* с -ing.",
      "text": "Leo boasted about winning the race. His friends complained about waiting for him at the finish. Later he apologised for being rude. Everyone laughed about the story.",
      "ok": [
       2,
       9,
       19
      ],
      "why": "about winning, about waiting, for being — предлог + -ing. for him, about the story — после предлога человек или предмет.",
      "notes": {
       "11": "for *him* — после for человек, глагола тут нет.",
       "24": "about *the story* — после about предмет, глагола тут нет."
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Нажми на неверное слово и впиши правильное. Проверь предлог и форму глагола.",
   "items": [
    {
     "s": "The teacher accused Tom in cheating.",
     "bad": 4,
     "fix": [
      "of"
     ],
     "why": "accuse кого + *of* + -ing: accused Tom of cheating.",
     "wrong": [
      {
       "a": [
        "for"
       ],
       "why": "for — после apologise. Обвиняют *of*."
      },
      {
       "a": [
        "on"
       ],
       "why": "on — после insist. Обвиняют *of*."
      }
     ],
     "pick": {
      "5": "*cheating* на месте: после предлога -ing. Ошибка — в предлоге.",
      "2": "*accused* на месте. Ошибка — в предлоге."
     },
     "retry": {
      "s": "Ann insisted in paying for the pizza.",
      "bad": 2,
      "fix": [
       "on"
      ],
      "why": "insist + *on* + -ing: insisted on paying.",
      "wrong": [
       {
        "a": [
         "of"
        ],
        "why": "of — после accuse. Настаивают *on*."
       },
       {
        "a": [
         "to"
        ],
        "why": "После insist to не ставят: *on* paying."
       }
      ],
      "pick": {
       "3": "*paying* на месте: после предлога -ing. Ошибка — в предлоге.",
       "1": "*insisted* на месте. Ошибка — в предлоге."
      }
     }
    },
    {
     "s": "He apologised for break my glasses.",
     "bad": 3,
     "fix": [
      "breaking"
     ],
     "why": "После предлога for — *-ing*: for breaking.",
     "wrong": [
      {
       "a": [
        "broke"
       ],
       "why": "После предлога for — -ing: *breaking*."
      },
      {
       "a": [
        "to break"
       ],
       "why": "После предлога for — -ing, а не to: *breaking*."
      }
     ],
     "pick": {
      "2": "*for* на месте: apologise for. Ошибка — в форме глагола."
     },
     "retry": {
      "s": "The fans complained about wait for two hours.",
      "bad": 4,
      "fix": [
       "waiting"
      ],
      "why": "После предлога about — *-ing*: about waiting.",
      "wrong": [
       {
        "a": [
         "waited"
        ],
        "why": "После предлога about — -ing: *waiting*."
       },
       {
        "a": [
         "to wait"
        ],
        "why": "После предлога about — -ing, а не to: *waiting*."
       }
      ],
      "pick": {
       "3": "*about* на месте: complain about. Ошибка — в форме глагола."
      }
     }
    },
    {
     "s": "Dad suggested that we should leaving early.",
     "bad": 5,
     "fix": [
      "leave"
     ],
     "why": "suggest that + кто + should + *глагол*: should leave.",
     "wrong": [
      {
       "a": [
        "to leave"
       ],
       "why": "После should to не ставят: *leave*."
      },
      {
       "a": [
        "left"
       ],
       "why": "После should — глагол без окончаний: *leave*."
      }
     ],
     "pick": {
      "4": "*should* на месте: that we should + глагол.",
      "1": "*suggested* на месте."
     },
     "retry": {
      "s": "The guide suggested that we should taking photos of the dolphins.",
      "bad": 6,
      "fix": [
       "take"
      ],
      "why": "suggest that + кто + should + *глагол*: should take.",
      "wrong": [
       {
        "a": [
         "to take"
        ],
        "why": "После should to не ставят: *take*."
       },
       {
        "a": [
         "took"
        ],
        "why": "После should — глагол без окончаний: *take*."
       }
      ],
      "pick": {
       "5": "*should* на месте: that we should + глагол.",
       "2": "*suggested* на месте."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что сказал — что сделал",
   "hint": "Подумай, что человек сделал своими словами: обвинил, извинился, отрицал, предложил, хвастался…",
   "say": "Соедини прямую речь с пересказом.",
   "items": [
    {
     "pairs": [
      {
       "l": "'It was you who ate my sandwich!'",
       "r": "She accused him of eating her sandwich.",
       "why": "Обвиняет: *accused* him of eating."
      },
      {
       "l": "'I'm sorry I broke your headphones.'",
       "r": "He apologised for breaking my headphones.",
       "why": "Извиняется: *apologised for* breaking."
      },
      {
       "l": "'No, I didn't open your letter.'",
       "r": "He denied opening my letter.",
       "why": "Отрицает: *denied* opening."
      },
      {
       "l": "'Let's ask the teacher.'",
       "r": "She suggested asking the teacher.",
       "why": "Предлагает: *suggested* asking."
      },
      {
       "l": "'I'm the best swimmer in our class!'",
       "r": "He boasted about being the best swimmer in his class.",
       "why": "Хвастается: *boasted about* being."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "'You took my charger!'",
        "r": "She accused me of taking her charger.",
        "why": "Обвиняет: *accused* me of taking."
       },
       {
        "l": "'Sorry I forgot to text you.'",
        "r": "He apologised for forgetting to text me.",
        "why": "Извиняется: *apologised for* forgetting."
       },
       {
        "l": "'OK, it was me. I left the door open.'",
        "r": "She admitted leaving the door open.",
        "why": "Признаётся: *admitted* leaving."
       },
       {
        "l": "'I'll pay for the tickets. I insist!'",
        "r": "He insisted on paying for the tickets.",
        "why": "Настаивает: *insisted on* paying."
       },
       {
        "l": "'I have to get up at six every day!'",
        "r": "She complained about having to get up at six.",
        "why": "Жалуется: *complained about* having to."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "suggest + -ing или that + кто + (should) + глагол, но не to. После предлога — -ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "suggested going, accused me of lying, suggested that I should call — верно. Не suggested to go, а *going*; не insisted to pay, а *on paying*.",
     "rows": [
      {
       "s": "Ben suggested going to the planetarium.",
       "ok": true,
       "why": "Верно: suggest + -ing.",
       "brief": "Да: suggested going."
      },
      {
       "s": "Ben suggested to go to the planetarium.",
       "ok": false,
       "why": "После suggest нет to: suggested *going* (или that we go).",
       "brief": "Нужно: suggested going."
      },
      {
       "s": "She accused me of lying.",
       "ok": true,
       "why": "Верно: accuse кого of + -ing.",
       "brief": "Да: accused me of lying."
      },
      {
       "s": "He insisted to pay for dinner.",
       "ok": false,
       "why": "insist + on + -ing: insisted *on paying*.",
       "brief": "Нужно: insisted on paying."
      },
      {
       "s": "Mum suggested that I should call Grandma.",
       "ok": true,
       "why": "Верно: suggest that + кто + should + глагол.",
       "brief": "Да: suggested that I should call."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "apologised for being, boasted about winning, complained about having — верно. denied *breaking*; suggested *that we read*.",
      "rows": [
       {
        "s": "Tom apologised for being late.",
        "ok": true,
        "why": "Верно: apologise for + -ing.",
        "brief": "Да: apologised for being."
       },
       {
        "s": "The boy denied to break the window.",
        "ok": false,
        "why": "deny + -ing: denied *breaking* the window.",
        "brief": "Нужно: denied breaking."
       },
       {
        "s": "My sister boasted about winning the prize.",
        "ok": true,
        "why": "Верно: boast about + -ing.",
        "brief": "Да: boasted about winning."
       },
       {
        "s": "The teacher suggested us to read more.",
        "ok": false,
        "why": "После suggest нет «кому + to»: suggested *that we (should) read* more или suggested *reading* more.",
        "brief": "Нужно: suggested that we (should) read."
       },
       {
        "s": "They complained about having too much homework.",
        "ok": true,
        "why": "Верно: complain about + -ing.",
        "brief": "Да: complained about having."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Одно слово лишнее — оно не понадобится.",
   "items": [
    {
     "ru": "Учитель обвинил мальчиков в том, что они списывают.",
     "words": [
      "The",
      "teacher",
      "accused",
      "the",
      "boys",
      "of",
      "cheating"
     ],
     "answer": "The teacher accused the boys of cheating.",
     "why": "accuse кого + *of* + -ing.",
     "extra": [
      "in"
     ],
     "extraWhy": {
      "in": "По-русски «обвинить в», по-английски accuse *of*."
     },
     "other": "accused the boys + of + cheating.",
     "retry": {
      "ru": "Мама предложила, чтобы мы поехали на поезде.",
      "words": [
       "Mum",
       "suggested",
       "that",
       "we",
       "should",
       "go",
       "by",
       "train"
      ],
      "answer": "Mum suggested that we should go by train.",
      "why": "suggest + *that* + кто + *should* + глагол.",
      "extra": [
       "to"
      ],
      "extraWhy": {
       "to": "После should to не ставят: should go."
      },
      "other": "suggested + that we should go…"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "deny, admit, suggest — сразу -ing; accuse of, apologise for, insist on, boast about — предлог + -ing. refuse, promise — с to.",
   "items": [
    {
     "q": "После какого глагола НЕ бывает -ing?",
     "cards": [
      {
       "t": "deny",
       "why": "deny + -ing: denied taking."
      },
      {
       "t": "suggest",
       "why": "suggest + -ing: suggested going."
      },
      {
       "t": "admit",
       "why": "admit + -ing: admitted breaking."
      },
      {
       "t": "refuse",
       "ok": true,
       "why": "Лишнее: refuse — только с to: refused *to go*. Остальные — с -ing."
      },
      {
       "t": "apologise for",
       "why": "После for — -ing: apologised for being late."
      }
     ],
     "why": "refuse to go — с to. deny, suggest, admit, apologise for — с -ing.",
     "retry": {
      "q": "После какого глагола НЕ бывает -ing?",
      "cards": [
       {
        "t": "insist on",
        "why": "После on — -ing: insisted on paying."
       },
       {
        "t": "accuse sb of",
        "why": "После of — -ing: accused him of lying."
       },
       {
        "t": "boast about",
        "why": "После about — -ing: boasted about winning."
       },
       {
        "t": "promise",
        "ok": true,
        "why": "Лишнее: promise — только с to: promised *to call*. Остальные — с -ing."
       },
       {
        "t": "deny",
        "why": "deny + -ing: denied taking."
       }
      ],
      "why": "promise to call — с to. insist on, accuse of, boast about, deny — с -ing."
     }
    }
   ]
  }
 ]
};
