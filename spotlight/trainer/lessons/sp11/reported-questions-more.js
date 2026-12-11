/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-reported-questions-more",
 "grade": 11,
 "group": "10+",
 "module": "Module 6 · Communication",
 "topic": "Reported questions / Indirect questions",
 "title": "Reported questions: wanted to know, wondered, inquired — сдвиг времён",
 "memo": {
  "rule": "В пересказанном вопросе сдвигается всё, как в обычном пересказе: *время*, *местоимения*, *слова времени*. А начать можно не только с asked.",
  "table": {
   "head": [
    "Спросили",
    "Пересказываем"
   ],
   "rows": [
    [
     "\"Are you {b:watching} it?\"",
     "He asked if I {o:was watching} it.\nОн спросил, смотрю ли я это."
    ],
    [
     "\"Do you {b:like} it?\"",
     "He asked if I {o:liked} it.\nОн спросил, нравится ли мне это."
    ],
    [
     "\"Have you {b:read} it?\"\n\"Did you {b:read} it?\"",
     "She asked if I {o:had read} it.\nОна спросила, читал ли я это."
    ],
    [
     "\"Will you {b:help} me?\"",
     "She asked if I {o:would help} her.\nОна спросила, помогу ли я ей."
    ]
   ]
  },
  "tables": [
   {
    "title": "Местоимения и слова времени",
    "head": [
     "Было",
     "Стало"
    ],
    "rows": [
     [
      "{b:you}, {b:your}",
      "{o:I}, {o:my} / {o:he}, {o:his}… — смотря кого спросили"
     ],
     [
      "{b:now}, {b:today}, {b:tonight}",
      "{o:then}, {o:that day}, {o:that night}"
     ],
     [
      "{b:tomorrow}, {b:next week}",
      "{o:the next day}, {o:the following week}"
     ],
     [
      "{b:yesterday}, {b:last week}, {b:ago}",
      "{o:the day before}, {o:the week before}, {o:before}"
     ],
     [
      "{b:here}, {b:this}",
      "{o:there}, {o:that}"
     ]
    ]
   },
   {
    "title": "Чем начать",
    "head": [
     "Глагол",
     "Пример"
    ],
    "rows": [
     [
      "{p:asked} (me)",
      "She asked me where I lived.\nОна спросила меня, где я живу."
     ],
     [
      "{p:wanted to know}",
      "He wanted to know if I had a laptop.\nОн хотел узнать, есть ли у меня ноутбук."
     ],
     [
      "{p:wondered}",
      "I wondered why the radio was so quiet.\nМне было интересно, почему радио такое тихое."
     ],
     [
      "{p:inquired}\n(официально)",
      "The man inquired when the museum opened.\nМужчина осведомился, когда открывается музей."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She asked if I have finished.",
    "good": "She asked if I had finished.",
    "why": "have finished → *had finished*."
   },
   {
    "bad": "He asked what I will do tomorrow.",
    "good": "He asked what I would do the next day.",
    "why": "will → *would*, tomorrow → *the next day*."
   },
   {
    "bad": "She wanted to know where did I live.",
    "good": "She wanted to know where I lived.",
    "why": "Без did, порядок прямой."
   }
  ],
  "remember": "Глагол — на шаг в прошлое: is → {o:was}, like → {o:liked}, have done → {o:had done}, will → {o:would}. Начать можно с {p:asked}, {p:wanted to know}, {p:wondered}, {p:inquired}.",
  "note": "Слова времени меняем, когда пересказываем позже — в другой день. Did you…? можно пересказать и с had done, и с простым прошедшим: asked if I *had seen* it / if I *saw* it. После wanted to know, wondered, inquired тоже нет «?» в конце.",
  "examples": [
   {
    "en": "\"Have you sent the invitations?\" → Mum wanted to know if I had sent the invitations.",
    "ru": "Мама хотела знать, разослал ли я приглашения."
   },
   {
    "en": "\"Will you call me tomorrow?\" → Nick asked if I would call him the next day.",
    "ru": "Ник спросил, позвоню ли я ему на следующий день."
   },
   {
    "en": "\"Where is my phone?\" → I wondered where my phone was.",
    "ru": "Мне было интересно, где мой телефон."
   },
   {
    "en": "\"When does the museum close?\" → The tourist inquired when the museum closed.",
    "ru": "Турист осведомился, когда закрывается музей."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный пересказ",
   "hint": "is / are → was / were; have done, did → had done; will → would. tomorrow → the next day, yesterday → the day before. Порядок: кто + глагол.",
   "items": [
    {
     "q": "\"Are you watching the news?\" Dad asked me. → Dad asked me if I ___ the news.",
     "opts": [
      {
       "t": "was watching",
       "ok": true,
       "why": "После asked / wanted to know / wondered глагол делает шаг назад: am watching → *was watching*."
      },
      {
       "t": "am watching",
       "why": "После asked / wanted to know / wondered глагол делает шаг назад: *was watching*."
      },
      {
       "t": "were watching",
       "why": "С *I* — *was*: was watching."
      }
     ],
     "retry": {
      "q": "\"Is it raining?\" asked Gran. → Gran wanted to know if it ___.",
      "opts": [
       {
        "t": "was raining",
        "ok": true,
        "why": "После asked / wanted to know / wondered глагол делает шаг назад: is raining → *was raining*."
       },
       {
        "t": "is raining",
        "why": "После asked / wanted to know / wondered глагол делает шаг назад: *was raining*."
       },
       {
        "t": "rained",
        "why": "Было «идёт сейчас» (is raining) — значит *was raining*."
       }
      ]
     }
    },
    {
     "q": "\"Have you sent the invitations?\" Mum asked. → Mum wanted to know if I ___ the invitations.",
     "opts": [
      {
       "t": "had sent",
       "ok": true,
       "why": "После asked / wanted to know / wondered глагол делает шаг назад: have sent → *had sent*."
      },
      {
       "t": "have sent",
       "why": "После asked / wanted to know / wondered глагол делает шаг назад: *had sent*."
      },
      {
       "t": "was sent",
       "why": "*was sent* — «был отправлен». Нужно *had sent*."
      }
     ],
     "retry": {
      "q": "\"Have you ever seen a shooting star?\" Leo asked me. → Leo asked me if I ___ a shooting star.",
      "opts": [
       {
        "t": "had ever seen",
        "ok": true,
        "why": "После asked / wanted to know / wondered глагол делает шаг назад: have seen → *had seen*."
       },
       {
        "t": "have ever seen",
        "why": "После asked / wanted to know / wondered глагол делает шаг назад: *had ever seen*."
       },
       {
        "t": "ever had seen",
        "why": "*ever* стоит после had: *had ever seen*."
       }
      ]
     }
    },
    {
     "q": "\"Will you call me tomorrow?\" Nick asked. → On Monday Nick asked if I would call him ___.",
     "opts": [
      {
       "t": "the next day",
       "ok": true,
       "why": "Слова времени при пересказе тоже меняются: tomorrow → *the next day*."
      },
      {
       "t": "tomorrow",
       "why": "Слова времени при пересказе тоже меняются: tomorrow → *the next day*."
      },
      {
       "t": "the day before",
       "why": "*the day before* — «накануне», это из yesterday. tomorrow → *the next day*."
      }
     ],
     "retry": {
      "q": "\"What did you do yesterday?\" Sophie asked me. → Last week Sophie asked me what I had done ___.",
      "opts": [
       {
        "t": "the day before",
        "ok": true,
        "why": "Слова времени при пересказе тоже меняются: yesterday → *the day before*."
       },
       {
        "t": "yesterday",
        "why": "Слова времени при пересказе тоже меняются: yesterday → *the day before*."
       },
       {
        "t": "the next day",
        "why": "*the next day* — из tomorrow. yesterday → *the day before*."
       }
      ]
     }
    },
    {
     "q": "\"Have you finished?\" Mr Lee asked us. → Mr Lee wanted to know ___",
     "opts": [
      {
       "t": "whether we had finished.",
       "ok": true,
       "why": "Вопрос «да / нет» пересказываем с *if / whether*: whether we had finished."
      },
      {
       "t": "had we finished?",
       "why": "В пересказе сначала кто / что, потом глагол — как в обычном предложении: whether *we had* finished. И без «?»."
      },
      {
       "t": "that we had finished.",
       "why": "*that* — для утверждений. Вопрос «да / нет» → *whether / if*."
      }
     ],
     "retry": {
      "q": "\"Where's my phone?\" I thought. → I wondered ___",
      "opts": [
       {
        "t": "where my phone was.",
        "ok": true,
        "why": "В пересказе сначала кто / что, потом глагол — как в обычном предложении: where *my phone was*."
       },
       {
        "t": "where was my phone?",
        "why": "В пересказе сначала кто / что, потом глагол — как в обычном предложении: where my phone was. И без «?»."
       },
       {
        "t": "where my phone is.",
        "why": "После asked / wanted to know / wondered глагол делает шаг назад: is → *was*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Было — стало",
   "hint": "now → then, today → that day, tomorrow → the next day, yesterday → the day before, next week → the following week, here → there.",
   "items": [
    {
     "pairs": [
      {
       "l": "now",
       "r": "then",
       "why": "*now* → *then*."
      },
      {
       "l": "today",
       "r": "that day",
       "why": "*today* → *that day*."
      },
      {
       "l": "tomorrow",
       "r": "the next day",
       "why": "*tomorrow* → *the next day*."
      },
      {
       "l": "yesterday",
       "r": "the day before",
       "why": "*yesterday* → *the day before*."
      },
      {
       "l": "next week",
       "r": "the following week",
       "why": "*next week* → *the following week*."
      },
      {
       "l": "here",
       "r": "there",
       "why": "*here* → *there*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "tonight",
        "r": "that night",
        "why": "*tonight* → *that night*."
       },
       {
        "l": "this morning",
        "r": "that morning",
        "why": "*this* → *that*: that morning."
       },
       {
        "l": "last week",
        "r": "the week before",
        "why": "*last week* → *the week before*."
       },
       {
        "l": "three days ago",
        "r": "three days before",
        "why": "*ago* → *before*."
       },
       {
        "l": "next month",
        "r": "the following month",
        "why": "*next month* → *the following month*."
       },
       {
        "l": "this",
        "r": "that",
        "why": "*this* → *that*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово",
   "hint": "Глагол — на шаг назад. your → my / our (смотря чьё). tonight → that night, last week → the week before.",
   "items": [
    {
     "q": "\"Do you have any brothers?\" Emma asked me. → Emma wanted to know if I ___ (have) any brothers.",
     "answers": [
      "had"
     ],
     "why": "После asked / wanted to know / wondered глагол делает шаг назад: have → *had*.",
     "wrong": [
      {
       "a": [
        "have",
        "did have"
       ],
       "why": "После asked / wanted to know / wondered глагол делает шаг назад: *had*, без did."
      }
     ],
     "other": "Нужно had.",
     "retry": {
      "q": "\"Does your sister speak Spanish?\" asked Carlos. → Carlos wondered if my sister ___ (speak) Spanish.",
      "answers": [
       "spoke"
      ],
      "why": "После asked / wanted to know / wondered глагол делает шаг назад: speaks → *spoke*.",
      "wrong": [
       {
        "a": [
         "speaks",
         "speak",
         "did speak"
        ],
        "why": "После asked / wanted to know / wondered глагол делает шаг назад: *spoke*, без did."
       }
      ],
      "other": "Нужно spoke."
     }
    },
    {
     "q": "\"Where is your phone?\" Mum asked me. → Mum asked me where ___ phone was.",
     "answers": [
      "my"
     ],
     "why": "Местоимения меняются по смыслу — чьё это на самом деле: мама спросила про мой телефон — *my*.",
     "wrong": [
      {
       "a": [
        "your"
       ],
       "why": "Местоимения меняются по смыслу — чьё это на самом деле: your → *my*."
      },
      {
       "a": [
        "her"
       ],
       "why": "Это не мамин телефон, а мой — *my*."
      }
     ],
     "other": "Нужно my.",
     "retry": {
      "q": "\"Is this your bag?\" the guard asked us. → The guard asked us if that was ___ bag.",
      "answers": [
       "our"
      ],
      "why": "Местоимения меняются по смыслу — чьё это на самом деле: охранник спросил про нашу сумку — *our*.",
      "wrong": [
       {
        "a": [
         "your"
        ],
        "why": "Местоимения меняются по смыслу — чьё это на самом деле: your → *our*."
       },
       {
        "a": [
         "his"
        ],
        "why": "Это не сумка охранника, а наша — *our*."
       }
      ],
      "other": "Нужно our."
     }
    },
    {
     "q": "\"Are you going to the concert tonight?\" asked Ruby. → Last Friday Ruby asked if I was going to the concert ___.",
     "answers": [
      "that night"
     ],
     "why": "Слова времени при пересказе тоже меняются: tonight → *that night*.",
     "wrong": [
      {
       "a": [
        "tonight"
       ],
       "why": "Слова времени при пересказе тоже меняются: tonight → *that night*."
      },
      {
       "a": [
        "the next night"
       ],
       "why": "*the next night* — «на следующий вечер». tonight → *that night*."
      }
     ],
     "other": "Нужно that night.",
     "retry": {
      "q": "\"Did you finish the project last week?\" asked the teacher. → Last month the teacher asked if we had finished the project ___.",
      "answers": [
       "the week before",
       "the previous week"
      ],
      "why": "Слова времени при пересказе тоже меняются: last week → *the week before*.",
      "wrong": [
       {
        "a": [
         "last week"
        ],
        "why": "Слова времени при пересказе тоже меняются: last week → *the week before*."
       },
       {
        "a": [
         "the following week",
         "the next week"
        ],
        "why": "Это из next week. last week → *the week before*."
       }
      ],
      "other": "Нужно the week before."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Турист на улице",
   "hint": "asked / wanted to know / wondered + if или вопросительное слово; глагол — на шаг назад; порядок прямой.",
   "items": [
    {
     "names": [
      "Daniel",
      "Amy"
     ],
     "scene": "Утром Эми встретила на улице туриста. Она рассказывает Даниэлю, о чём он её спрашивал.",
     "lines": [
      {
       "who": 0,
       "t": "Who was that man you were talking to this morning?"
      },
      {
       "who": 1,
       "t": "A tourist. He ___ where the post office was.",
       "opts": [
        {
         "t": "wanted to know",
         "ok": true,
         "why": "*wanted to know* + where — верно."
        },
        {
         "t": "wanted know",
         "why": "После wanted нужен to: *wanted to know*."
        },
        {
         "t": "wondered me",
         "why": "После wondered «кому» не ставят. Нужно *wanted to know* where…"
        }
       ]
      },
      {
       "who": 0,
       "t": "Did you help him?"
      },
      {
       "who": 1,
       "t": "Yes. Then he asked if I ___ him the way to the museum too.",
       "opts": [
        {
         "t": "could show",
         "ok": true,
         "why": "can → *could*: if I could show."
        },
        {
         "t": "can show",
         "why": "После asked / wanted to know / wondered глагол делает шаг назад: can → *could*."
        },
        {
         "t": "could showed",
         "why": "После could — глагол без окончаний: *could show*."
        }
       ]
      },
      {
       "who": 0,
       "t": "That's nice of you."
      },
      {
       "who": 1,
       "t": "He also asked me if I ___ to Italy — that's where he's from.",
       "opts": [
        {
         "t": "had ever been",
         "ok": true,
         "why": "have been → *had been*: if I had ever been."
        },
        {
         "t": "have ever been",
         "why": "После asked / wanted to know / wondered глагол делает шаг назад: have been → *had been*."
        },
        {
         "t": "ever had been",
         "why": "*ever* стоит после had: *had ever been*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Funny! Anything else?"
      },
      {
       "who": 1,
       "t": "At the end he asked ___ I wanted a photo with him!",
       "opts": [
        {
         "t": "whether",
         "ok": true,
         "why": "Вопрос «да / нет» пересказываем с *if / whether*: *whether*."
        },
        {
         "t": "that",
         "why": "*that* — для утверждений. Вопрос «да / нет» → *whether / if*."
        },
        {
         "t": "do",
         "why": "do при пересказе пропадает. Нужно *whether*."
        }
       ]
      }
     ],
     "why": "wanted to know where; could show; had ever been; whether.",
     "retry": {
      "names": [
       "Ryan",
       "Ella"
      ],
      "scene": "Элла звонила в музей связи узнать про экскурсию. Райан спрашивает, о чём её спрашивали по телефону.",
      "lines": [
       {
        "who": 0,
        "t": "Did you book the museum tour?"
       },
       {
        "who": 1,
        "t": "Yes. The woman ___ how many people were in our group.",
        "opts": [
         {
          "t": "wanted to know",
          "ok": true,
          "why": "*wanted to know* + how many — верно."
         },
         {
          "t": "wanted know",
          "why": "После wanted нужен to: *wanted to know*."
         },
         {
          "t": "said",
          "why": "*said* — для утверждений. Вопрос пересказываем с *asked / wanted to know*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What else did she ask?"
       },
       {
        "who": 1,
        "t": "She asked if we ___ by bus or by train.",
        "opts": [
         {
          "t": "would come",
          "ok": true,
          "why": "will → *would*: if we would come."
         },
         {
          "t": "will come",
          "why": "После asked / wanted to know / wondered глагол делает шаг назад: will → *would*."
         },
         {
          "t": "would came",
          "why": "После would — глагол без окончаний: *would come*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. And?"
       },
       {
        "who": 1,
        "t": "She asked if we ___ the museum before.",
        "opts": [
         {
          "t": "had visited",
          "ok": true,
          "why": "have visited → *had visited*."
         },
         {
          "t": "have visited",
          "why": "После asked / wanted to know / wondered глагол делает шаг назад: have visited → *had visited*."
         },
         {
          "t": "were visited",
          "why": "*were visited* — «нас посетили». Нужно *had visited*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great. Anything else?"
       },
       {
        "who": 1,
        "t": "She wondered ___ we needed a guide who spoke French.",
        "opts": [
         {
          "t": "whether",
          "ok": true,
          "why": "Вопрос «да / нет» пересказываем с *if / whether*: *whether*."
         },
         {
          "t": "that",
          "why": "*that* — для утверждений. Вопрос «да / нет» → *whether / if*."
         },
         {
          "t": "what",
          "why": "*what* — «что», его не было в вопросе. Нужно *whether*."
         }
        ]
       }
      ],
      "why": "wanted to know how many; would come; had visited; whether."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи вопрос",
   "hint": "Глагол — на шаг назад; my → his / her; yesterday → the day before, last night → the night before, now → then, tomorrow → the next day.",
   "items": [
    {
     "src": "\"Did you see the eclipse last night?\" Max asked me.",
     "task": "Это было неделю назад. Перескажи: Max asked me if I …",
     "answers": [
      "Max asked me if I had seen the eclipse the night before.",
      "Max asked me if I had seen the eclipse the previous night.",
      "Max asked me if I saw the eclipse the night before.",
      "Max asked me if I saw the eclipse the previous night.",
      "Max asked me whether I had seen the eclipse the night before.",
      "Max asked me whether I had seen the eclipse the previous night.",
      "Max asked me whether I saw the eclipse the night before.",
      "Max asked me whether I saw the eclipse the previous night."
     ],
     "why": "saw → *had seen* (можно и saw), last night → *the night before*.",
     "wrong": [
      {
       "a": [
        "Max asked me if I had seen the eclipse last night.",
        "Max asked me if I saw the eclipse last night.",
        "Max asked me if I have seen the eclipse last night.",
        "Max asked me whether I had seen the eclipse last night.",
        "Max asked me whether I saw the eclipse last night.",
        "Max asked me whether I have seen the eclipse last night."
       ],
       "why": "Слова времени при пересказе тоже меняются: last night → *the night before*."
      },
      {
       "a": [
        "Max asked me if I have seen the eclipse the night before.",
        "Max asked me if I have seen the eclipse the previous night.",
        "Max asked me if I see the eclipse the night before.",
        "Max asked me if I see the eclipse the previous night.",
        "Max asked me whether I have seen the eclipse the night before.",
        "Max asked me whether I have seen the eclipse the previous night.",
        "Max asked me whether I see the eclipse the night before.",
        "Max asked me whether I see the eclipse the previous night."
       ],
       "why": "После asked / wanted to know / wondered глагол делает шаг назад: *had seen*."
      }
     ],
     "other": "Схема: Max asked me if I had seen the eclipse the night before.",
     "retry": {
      "src": "\"Did you get my message yesterday?\" Lily asked me.",
      "task": "Это было неделю назад. Перескажи: Lily asked me if I …",
      "answers": [
       "Lily asked me if I had got her message the day before.",
       "Lily asked me if I had got her message the previous day.",
       "Lily asked me if I got her message the day before.",
       "Lily asked me if I got her message the previous day.",
       "Lily asked me whether I had got her message the day before.",
       "Lily asked me whether I had got her message the previous day.",
       "Lily asked me whether I got her message the day before.",
       "Lily asked me whether I got her message the previous day."
      ],
      "why": "got → *had got* (можно и got), my → *her*, yesterday → *the day before*.",
      "wrong": [
       {
        "a": [
         "Lily asked me if I had got her message yesterday.",
         "Lily asked me if I got her message yesterday.",
         "Lily asked me whether I had got her message yesterday.",
         "Lily asked me whether I got her message yesterday."
        ],
        "why": "Слова времени при пересказе тоже меняются: yesterday → *the day before*."
       },
       {
        "a": [
         "Lily asked me if I had got my message the day before.",
         "Lily asked me if I had got my message the previous day.",
         "Lily asked me if I got my message the day before.",
         "Lily asked me if I got my message the previous day.",
         "Lily asked me whether I had got my message the day before.",
         "Lily asked me whether I had got my message the previous day.",
         "Lily asked me whether I got my message the day before.",
         "Lily asked me whether I got my message the previous day."
        ],
        "why": "Местоимения меняются по смыслу — чьё это на самом деле: сообщение было от Лили — *her* message."
       }
      ],
      "other": "Схема: Lily asked me if I had got her message the day before."
     }
    },
    {
     "src": "\"What are you doing now?\" Dad asked me.",
     "task": "Это было вчера. Перескажи: Dad wanted to know …",
     "answers": [
      "Dad wanted to know what I was doing then.",
      "Dad wanted to know what I was doing at that moment.",
      "Dad wanted to know what I was doing."
     ],
     "why": "В пересказе сначала кто / что, потом глагол — как в обычном предложении: what *I was doing*, now → *then*.",
     "wrong": [
      {
       "a": [
        "Dad wanted to know what I am doing now.",
        "Dad wanted to know what I was doing now."
       ],
       "why": "Слова времени при пересказе тоже меняются: now → *then*, am → *was*."
      },
      {
       "a": [
        "Dad wanted to know what was I doing then.",
        "Dad wanted to know what was I doing."
       ],
       "why": "В пересказе сначала кто / что, потом глагол — как в обычном предложении: what I was doing."
      }
     ],
     "other": "Схема: Dad wanted to know what I was doing then.",
     "retry": {
      "src": "\"Where will you be tomorrow?\" Mia asked me.",
      "task": "Это было неделю назад. Перескажи: Mia wanted to know …",
      "answers": [
       "Mia wanted to know where I would be the next day.",
       "Mia wanted to know where I would be the following day."
      ],
      "why": "В пересказе сначала кто / что, потом глагол — как в обычном предложении: where *I would be*, tomorrow → *the next day*.",
      "wrong": [
       {
        "a": [
         "Mia wanted to know where I will be tomorrow.",
         "Mia wanted to know where I would be tomorrow."
        ],
        "why": "Слова времени при пересказе тоже меняются: tomorrow → *the next day*, will → *would*."
       },
       {
        "a": [
         "Mia wanted to know where would I be the next day.",
         "Mia wanted to know where would I be the following day."
        ],
        "why": "В пересказе сначала кто / что, потом глагол — как в обычном предложении: where I would be."
       }
      ],
      "other": "Схема: Mia wanted to know where I would be the next day."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Вопросы пересказывают с asked, wanted to know, wondered, inquired. А что пересказывают с said / told?",
   "items": [
    {
     "q": "Четырьмя глаголами начинают пересказ вопроса. Один не подходит. Найди его.",
     "cards": [
      {
       "t": "asked",
       "why": "Подходит: asked if / where…"
      },
      {
       "t": "wondered",
       "why": "Подходит: wondered if / why…"
      },
      {
       "t": "wanted to know",
       "why": "Подходит: wanted to know if / when…"
      },
      {
       "t": "inquired",
       "why": "Подходит: inquired when / whether… (официально)."
      },
      {
       "t": "said",
       "ok": true,
       "why": "Лишнее: *said* — для утверждений, не для вопросов."
      }
     ],
     "why": "Вопрос: asked, wondered, wanted to know, inquired. said — для утверждений.",
     "retry": {
      "q": "Четырьмя глаголами начинают пересказ вопроса. Один не подходит. Найди его.",
      "cards": [
       {
        "t": "asked me",
        "why": "Подходит: asked me if / where…"
       },
       {
        "t": "told me",
        "ok": true,
        "why": "Лишнее: *told me* — для утверждений, не для вопросов."
       },
       {
        "t": "wanted to know",
        "why": "Подходит: wanted to know if / what…"
       },
       {
        "t": "wondered",
        "why": "Подходит: wondered whether / why…"
       },
       {
        "t": "inquired",
        "why": "Подходит: inquired how / whether… (официально)."
       }
      ],
      "why": "Вопрос: asked me, wanted to know, wondered, inquired. told me — для утверждений."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Глагол — на шаг назад. Местоимения — по смыслу: чьё это на самом деле.",
   "items": [
    {
     "s": "She wanted to know where I am going that evening.",
     "bad": 6,
     "fix": [
      "was"
     ],
     "why": "После asked / wanted to know / wondered глагол делает шаг назад: am → *was*.",
     "wrong": [
      {
       "a": [
        "were"
       ],
       "why": "С *I* — *was*."
      }
     ],
     "pick": {
      "4": "*where* стоит правильно.",
      "9": "*that evening* — верно."
     },
     "retry": {
      "s": "He wondered why the radio is so quiet.",
      "bad": 5,
      "fix": [
       "was"
      ],
      "why": "После asked / wanted to know / wondered глагол делает шаг назад: is → *was*.",
      "wrong": [
       {
        "a": [
         "were"
        ],
        "why": "С *the radio* — *was*."
       }
      ],
      "pick": {
       "2": "*why* стоит правильно.",
       "7": "*quiet* стоит правильно."
      }
     }
    },
    {
     "s": "\"Have you seen my pen?\" → Kate asked me if I had seen my pen.",
     "bad": 13,
     "fix": [
      "her"
     ],
     "why": "Местоимения меняются по смыслу — чьё это на самом деле: ручка Кейт — *her* pen.",
     "wrong": [
      {
       "a": [
        "your"
       ],
       "why": "your — это «твою», а ручка Кейт: *her*."
      }
     ],
     "pick": {
      "11": "*had seen* — верно.",
      "9": "*if* — верно."
     },
     "retry": {
      "s": "\"Is this your coat?\" → The waiter asked me if that was your coat.",
      "bad": 12,
      "fix": [
       "my"
      ],
      "why": "Местоимения меняются по смыслу — чьё это на самом деле: пальто моё — *my* coat.",
      "wrong": [
       {
        "a": [
         "his"
        ],
        "why": "Это не пальто официанта, а моё: *my*."
       }
      ],
      "pick": {
       "10": "*this* → *that* — верно.",
       "11": "*was* — верно."
      }
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "В вопросе или в пересказе?",
   "hint": "В вопросе — now, tomorrow, last week… В пересказе — then, the next day, the week before…",
   "items": [
    {
     "cols": [
      "Было в вопросе",
      "Стало в пересказе"
     ],
     "why": "tomorrow → the next day, now → then, last week → the week before.",
     "cards": [
      {
       "t": "tomorrow",
       "c": 0,
       "why": "*tomorrow* — в вопросе; в пересказе → the next day."
      },
      {
       "t": "now",
       "c": 0,
       "why": "*now* — в вопросе; в пересказе → then."
      },
      {
       "t": "last week",
       "c": 0,
       "why": "*last week* — в вопросе; в пересказе → the week before."
      },
      {
       "t": "the next day",
       "c": 1,
       "why": "*the next day* — в пересказе (было tomorrow)."
      },
      {
       "t": "then",
       "c": 1,
       "why": "*then* — в пересказе (было now)."
      },
      {
       "t": "the week before",
       "c": 1,
       "why": "*the week before* — в пересказе (было last week)."
      }
     ],
     "retry": {
      "cols": [
       "Было в вопросе",
       "Стало в пересказе"
      ],
      "why": "today → that day, yesterday → the day before, here → there.",
      "cards": [
       {
        "t": "today",
        "c": 0,
        "why": "*today* — в вопросе; в пересказе → that day."
       },
       {
        "t": "yesterday",
        "c": 0,
        "why": "*yesterday* — в вопросе; в пересказе → the day before."
       },
       {
        "t": "here",
        "c": 0,
        "why": "*here* — в вопросе; в пересказе → there."
       },
       {
        "t": "that day",
        "c": 1,
        "why": "*that day* — в пересказе (было today)."
       },
       {
        "t": "the day before",
        "c": 1,
        "why": "*the day before* — в пересказе (было yesterday)."
       },
       {
        "t": "there",
        "c": 1,
        "why": "*there* — в пересказе (было here)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно пересказали?",
   "hint": "Сдвигается время (will → would), местоимения и слова времени (yesterday → the day before, this → that, now → then).",
   "items": [
    {
     "q": "Правильно ли пересказан вопрос?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "\"Do you like jazz?\" → She asked if I liked jazz.",
       "ok": true,
       "why": "like → liked — верно.",
       "brief": "Верно."
      },
      {
       "s": "\"Where were you yesterday?\" → Last week he asked where I had been yesterday.",
       "ok": false,
       "why": "yesterday → *the day before*.",
       "brief": "Нужно the day before."
      },
      {
       "s": "\"Have you got a pen?\" → She wondered if I had got a pen.",
       "ok": true,
       "why": "have got → had got — верно.",
       "brief": "Верно."
      },
      {
       "s": "\"Will you help me?\" → He wanted to know if I will help him.",
       "ok": false,
       "why": "will → *would*.",
       "brief": "Нужно would."
      },
      {
       "s": "\"What's your name?\" → The officer inquired what my name was.",
       "ok": true,
       "why": "inquired + what + кто + глагол — верно.",
       "brief": "Верно."
      }
     ],
     "why": "Глагол — на шаг назад; yesterday → the day before; will → would.",
     "retry": {
      "q": "Правильно ли пересказан вопрос?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "\"Are you tired?\" → Mum asked if I was tired.",
        "ok": true,
        "why": "are → was — верно.",
        "brief": "Верно."
       },
       {
        "s": "\"Is this your bike?\" → He asked if that was my bike.",
        "ok": true,
        "why": "this → that — верно.",
        "brief": "Верно."
       },
       {
        "s": "\"Where do you live?\" → She wanted to know where did I live.",
        "ok": false,
        "why": "Без did, порядок прямой: *where I lived*.",
        "brief": "Нужно where I lived."
       },
       {
        "s": "\"What did you buy?\" → She wanted to know what I had bought.",
        "ok": true,
        "why": "did buy → had bought — верно.",
        "brief": "Верно."
       },
       {
        "s": "\"Can you come now?\" → Yesterday he asked if I could come now.",
        "ok": false,
        "why": "now → *then*.",
        "brief": "Нужно then."
       },
       {
        "s": "\"When does the shop open?\" → The woman inquired when the shop opened.",
        "ok": true,
        "why": "inquired + when + кто + глагол — верно.",
        "brief": "Верно."
       }
      ],
      "why": "Глагол — на шаг назад; this → that; now → then."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Одно слово лишнее. yesterday → the day before, tomorrow → the next day; your → my / her…; is / are → was / were.",
   "items": [
    {
     "ru": "Ей было интересно, где я был накануне.",
     "words": [
      "She",
      "wondered",
      "where",
      "I",
      "had",
      "been",
      "the",
      "day",
      "before."
     ],
     "extra": [
      "yesterday"
     ],
     "answer": "She wondered where I had been the day before.",
     "alt": [],
     "why": "Шаг назад (had been) и yesterday → *the day before*.",
     "wrong": [],
     "extraWhy": {
      "yesterday": "Слова времени при пересказе тоже меняются: yesterday → *the day before*."
     },
     "other": "Начни с She wondered where …",
     "retry": {
      "ru": "Он хотел узнать, что я буду делать на следующий день.",
      "words": [
       "He",
       "wanted",
       "to",
       "know",
       "what",
       "I",
       "would",
       "do",
       "the",
       "next",
       "day."
      ],
      "extra": [
       "tomorrow"
      ],
      "answer": "He wanted to know what I would do the next day.",
      "alt": [],
      "why": "will → *would*, tomorrow → *the next day*.",
      "wrong": [],
      "extraWhy": {
       "tomorrow": "Слова времени при пересказе тоже меняются: tomorrow → *the next day*."
      },
      "other": "Начни с He wanted to know …"
     }
    },
    {
     "ru": "Мама спросила, видел ли я её очки.",
     "words": [
      "Mum",
      "asked",
      "if",
      "I",
      "had",
      "seen",
      "her",
      "glasses."
     ],
     "extra": [
      "your"
     ],
     "answer": "Mum asked if I had seen her glasses.",
     "alt": [],
     "why": "Вопрос «да / нет» пересказываем с *if / whether*: if I had seen *her* glasses.",
     "wrong": [],
     "extraWhy": {
      "your": "Местоимения меняются по смыслу — чьё это на самом деле: очки мамы — *her* glasses."
     },
     "other": "Начни с Mum asked if …",
     "retry": {
      "ru": "Учитель спросил, готовы ли мы.",
      "words": [
       "The",
       "teacher",
       "asked",
       "if",
       "we",
       "were",
       "ready."
      ],
      "extra": [
       "are"
      ],
      "answer": "The teacher asked if we were ready.",
      "alt": [],
      "why": "Вопрос «да / нет» пересказываем с *if / whether*: if we *were* ready.",
      "wrong": [],
      "extraWhy": {
       "are": "После asked / wanted to know / wondered глагол делает шаг назад: are → *were*."
      },
      "other": "Начни с The teacher asked if …"
     }
    }
   ]
  }
 ]
};
