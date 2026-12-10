/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-past-simple",
 "grade": 8,
 "group": "10+",
 "module": "Module 1 · Socialising",
 "topic": "Past Simple",
 "title": "Past Simple: invited, met, went — правильные и неправильные глаголы",
 "video": "10+/10+/Past Tenses Review + travel and holidays/25.09 Webinar 10+ Past Tenses review + travel, holidays.mp4",
 "memo": {
  "rule": "Past Simple — то, что *случилось* в прошлом. У правильных глаголов окончание {o:-ed}, у неправильных — своя форма из таблицы.",
  "table": {
   "head": [
    "",
    "Сейчас",
    "В прошлом"
   ],
   "rows": [
    [
     "*правильные*\n+ -ed",
     "help, visit\ninvite, call",
     "help{o:ed}, visit{o:ed}\ninvite{o:d}, call{o:ed}"
    ],
    [
     "*неправильные*\nсвоя форма",
     "go, meet, make\nhave, give, tell",
     "{p:went}, {p:met}, {p:made}\n{p:had}, {p:gave}, {p:told}"
    ]
   ]
  },
  "tables": [
   {
    "title": "В предложении",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "правильный",
      "We invit{o:ed} all our friends.\nМы пригласили всех друзей."
     ],
     [
      "правильный",
      "Tom help{o:ed} me with my project.\nТом помог мне с проектом."
     ],
     [
      "неправильный",
      "I {p:met} Kate at the party.\nЯ познакомился с Кейт на вечеринке."
     ],
     [
      "неправильный",
      "My gran {p:gave} me a present.\nБабушка сделала мне подарок."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "We goed to the café.",
    "good": "We went to the café.",
    "why": "go — неправильный глагол: *went*, без -ed."
   },
   {
    "bad": "I meeted Tom yesterday.",
    "good": "I met Tom yesterday.",
    "why": "meet — неправильный: *met*."
   },
   {
    "bad": "She visit her gran last week.",
    "good": "She visited her gran last week.",
    "why": "Это было в прошлом — нужно *-ed*: visited."
   }
  ],
  "remember": "У неправильных глаголов нет окончания *‑ed*: не goed, а {p:went}; не buyed, а {p:bought}. Формы — во 2-й колонке таблицы неправильных глаголов.",
  "note": "Слова-подсказки прошлого: yesterday, last night / week, two days ago.",
  "examples": [
   {
    "en": "Last Saturday we invited our new neighbours to dinner.",
    "ru": "В прошлую субботу мы пригласили новых соседей на ужин."
   },
   {
    "en": "I met my best friend at summer camp.",
    "ru": "Я познакомился с лучшим другом в летнем лагере."
   },
   {
    "en": "Anna called me and told me the news.",
    "ru": "Анна позвонила мне и рассказала новость."
   },
   {
    "en": "We had a great time at the party.",
    "ru": "Мы отлично провели время на вечеринке."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Правильный или неправильный? Разложи по столбикам",
   "hint": "Если форма кончается на -ed и это просто глагол + ed — правильный. Если форма особая — неправильный.",
   "items": [
    {
     "cols": [
      "Правильные (-ed)",
      "Неправильные"
     ],
     "why": "invited, helped, called, shared — глагол + -ed. went, met, made, gave — особые формы.",
     "cards": [
      {
       "t": "invited",
       "c": 0,
       "why": "invite + d — правильный глагол."
      },
      {
       "t": "helped",
       "c": 0,
       "why": "help + ed — правильный глагол."
      },
      {
       "t": "called",
       "c": 0,
       "why": "call + ed — правильный глагол."
      },
      {
       "t": "shared",
       "c": 0,
       "why": "share + d — правильный глагол."
      },
      {
       "t": "went",
       "c": 1,
       "why": "*went* — форма глагола go: неправильный."
      },
      {
       "t": "met",
       "c": 1,
       "why": "*met* — форма глагола meet: неправильный."
      },
      {
       "t": "made",
       "c": 1,
       "why": "*made* — форма глагола make: неправильный."
      },
      {
       "t": "gave",
       "c": 1,
       "why": "*gave* — форма глагола give: неправильный."
      }
     ],
     "retry": {
      "cols": [
       "Правильные (-ed)",
       "Неправильные"
      ],
      "why": "visited, laughed, decided, introduced — глагол + -ed. came, told, bought, wrote — особые формы.",
      "cards": [
       {
        "t": "visited",
        "c": 0,
        "why": "visit + ed — правильный глагол."
       },
       {
        "t": "laughed",
        "c": 0,
        "why": "laugh + ed — правильный глагол."
       },
       {
        "t": "decided",
        "c": 0,
        "why": "decide + d — правильный глагол."
       },
       {
        "t": "introduced",
        "c": 0,
        "why": "introduce + d — правильный глагол."
       },
       {
        "t": "came",
        "c": 1,
        "why": "*came* — форма глагола come: неправильный."
       },
       {
        "t": "told",
        "c": 1,
        "why": "*told* — форма глагола tell: неправильный."
       },
       {
        "t": "bought",
        "c": 1,
        "why": "*bought* — форма глагола buy: неправильный."
       },
       {
        "t": "wrote",
        "c": 1,
        "why": "*wrote* — форма глагола write: неправильный."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Неправильные глаголы: соедини пары",
   "hint": "У неправильных глаголов форма прошедшего времени особая — вспомни 2-ю колонку таблицы.",
   "items": [
    {
     "pairs": [
      {
       "l": "go",
       "r": "went",
       "why": "go → *went*."
      },
      {
       "l": "meet",
       "r": "met",
       "why": "meet → *met*."
      },
      {
       "l": "make",
       "r": "made",
       "why": "make → *made*."
      },
      {
       "l": "give",
       "r": "gave",
       "why": "give → *gave*."
      },
      {
       "l": "tell",
       "r": "told",
       "why": "tell → *told*."
      },
      {
       "l": "buy",
       "r": "bought",
       "why": "buy → *bought*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "come",
        "r": "came",
        "why": "come → *came*."
       },
       {
        "l": "see",
        "r": "saw",
        "why": "see → *saw*."
       },
       {
        "l": "say",
        "r": "said",
        "why": "say → *said*."
       },
       {
        "l": "write",
        "r": "wrote",
        "why": "write → *wrote*."
       },
       {
        "l": "get",
        "r": "got",
        "why": "get → *got*."
       },
       {
        "l": "have",
        "r": "had",
        "why": "have → *had*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь глагол в Past Simple",
   "say": "В скобках — глагол. Впиши его форму в прошедшем времени.",
   "hint": "Правильный глагол + *-ed* (help → helped, invite → invited). Неправильный — особая форма, её надо помнить: go → went, meet → met.",
   "items": [
    {
     "q": "Yesterday we ___ (invite) ten friends to the party.",
     "answers": [
      "invited"
     ],
     "why": "invite — правильный, на -e: добавляем только *-d*: invited.",
     "wrong": [
      {
       "a": [
        "invite"
       ],
       "why": "Это было вчера — нужна форма прошедшего времени: *invited*."
      },
      {
       "a": [
        "inviteed",
        "invitted"
       ],
       "why": "invite кончается на -e, поэтому добавляем только *-d*: invited."
      }
     ],
     "other": "Нужна одна форма глагола invite.",
     "retry": {
      "q": "Last week Sophie ___ (invite) me to her birthday party.",
      "answers": [
       "invited"
      ],
      "why": "invite — правильный, на -e: добавляем только *-d*: invited.",
      "wrong": [
       {
        "a": [
         "invite",
         "invites"
        ],
        "why": "Это было на прошлой неделе — нужна форма прошедшего времени: *invited*."
       },
       {
        "a": [
         "inviteed",
         "invitted"
        ],
        "why": "invite кончается на -e, поэтому добавляем только *-d*: invited."
       }
      ],
      "other": "Нужна одна форма глагола invite."
     }
    },
    {
     "q": "Last Saturday I ___ (meet) my new neighbour.",
     "answers": [
      "met"
     ],
     "why": "meet — неправильный глагол: *met*.",
     "wrong": [
      {
       "a": [
        "meeted",
        "metted"
       ],
       "why": "meet — неправильный, -ed к нему не добавляют: *met*."
      },
      {
       "a": [
        "meet",
        "meets"
       ],
       "why": "Это было в прошлую субботу — нужна форма прошедшего времени: *met*."
      }
     ],
     "other": "Вспомни форму глагола meet из таблицы неправильных глаголов.",
     "retry": {
      "q": "Two years ago my cousins ___ (meet) at a friend's wedding.",
      "answers": [
       "met"
      ],
      "why": "meet — неправильный глагол: *met*.",
      "wrong": [
       {
        "a": [
         "meeted",
         "metted"
        ],
        "why": "meet — неправильный, -ed к нему не добавляют: *met*."
       },
       {
        "a": [
         "meet",
         "meets"
        ],
        "why": "Это было два года назад — нужна форма прошедшего времени: *met*."
       }
      ],
      "other": "Вспомни форму глагола meet из таблицы неправильных глаголов."
     }
    },
    {
     "q": "Tom ___ (help) his gran in the garden last weekend.",
     "answers": [
      "helped"
     ],
     "why": "help — правильный: help + *ed* = helped.",
     "wrong": [
      {
       "a": [
        "help",
        "helps"
       ],
       "why": "Это было в прошлые выходные — нужно *-ed*: helped."
      },
      {
       "a": [
        "helpped",
        "helpt"
       ],
       "why": "help + ed, без удвоения: *helped*."
      }
     ],
     "other": "Добавь к глаголу окончание прошедшего времени.",
     "retry": {
      "q": "Mia ___ (call) her best friend last night.",
      "answers": [
       "called"
      ],
      "why": "call — правильный: call + *ed* = called.",
      "wrong": [
       {
        "a": [
         "call",
         "calls"
        ],
        "why": "Это было вчера вечером — нужно *-ed*: called."
       },
       {
        "a": [
         "calld",
         "caled"
        ],
        "why": "call + ed: *called* — два l и -ed."
       }
      ],
      "other": "Добавь к глаголу окончание прошедшего времени."
     }
    },
    {
     "q": "My sister ___ (make) a cake for my birthday.",
     "answers": [
      "made"
     ],
     "why": "make — неправильный глагол: *made*.",
     "wrong": [
      {
       "a": [
        "maked",
        "makeed"
       ],
       "why": "make — неправильный, -ed к нему не добавляют: *made*."
      },
      {
       "a": [
        "make",
        "makes"
       ],
       "why": "Торт уже испекли — нужна форма прошедшего времени: *made*."
      }
     ],
     "other": "Вспомни форму глагола make из таблицы неправильных глаголов.",
     "retry": {
      "q": "Our teacher ___ (give) us a lot of homework yesterday.",
      "answers": [
       "gave"
      ],
      "why": "give — неправильный глагол: *gave*.",
      "wrong": [
       {
        "a": [
         "gived",
         "gaved"
        ],
        "why": "give — неправильный, -ed к нему не добавляют: *gave*."
       },
       {
        "a": [
         "give",
         "gives"
        ],
        "why": "Это было вчера — нужна форма прошедшего времени: *gave*."
       }
      ],
      "other": "Вспомни форму глагола give из таблицы неправильных глаголов."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди ошибку среди форм",
   "hint": "Правильный глагол + *-ed* (help → helped, invite → invited). Неправильный — особая форма, её надо помнить: go → went, meet → met.",
   "items": [
    {
     "q": "Три формы прошедшего времени верные, а одна — с ошибкой. Какая?",
     "why": "buy — неправильный глагол: *bought*, а не buyed.",
     "cards": [
      {
       "t": "buyed",
       "ok": true,
       "why": "buy — неправильный глагол, -ed к нему не добавляют: *bought*."
      },
      {
       "t": "met",
       "why": "meet → *met* — верно."
      },
      {
       "t": "told",
       "why": "tell → *told* — верно."
      },
      {
       "t": "invited",
       "why": "invite + d → *invited* — верно."
      }
     ],
     "retry": {
      "q": "Три формы прошедшего времени верные, а одна — с ошибкой. Какая?",
      "why": "write — неправильный глагол: *wrote*, а не writed.",
      "cards": [
       {
        "t": "writed",
        "ok": true,
        "why": "write — неправильный глагол, -ed к нему не добавляют: *wrote*."
       },
       {
        "t": "came",
        "why": "come → *came* — верно."
       },
       {
        "t": "helped",
        "why": "help + ed → *helped* — верно."
       },
       {
        "t": "said",
        "why": "say → *said* — верно."
       }
      ]
     }
    },
    {
     "q": "Три слова — формы прошедшего времени, а одно — нет. Какое лишнее?",
     "why": "went, gave, had — прошедшее время. *take* — форма настоящего, в прошлом — took.",
     "cards": [
      {
       "t": "take",
       "ok": true,
       "why": "*take* — форма настоящего времени. В прошлом — *took*."
      },
      {
       "t": "went",
       "why": "*went* — прошедшее от go."
      },
      {
       "t": "gave",
       "why": "*gave* — прошедшее от give."
      },
      {
       "t": "had",
       "why": "*had* — прошедшее от have."
      }
     ],
     "retry": {
      "q": "Три слова — формы прошедшего времени, а одно — нет. Какое лишнее?",
      "why": "saw, made, got — прошедшее время. *buy* — форма настоящего, в прошлом — bought.",
      "cards": [
       {
        "t": "buy",
        "ok": true,
        "why": "*buy* — форма настоящего времени. В прошлом — *bought*."
       },
       {
        "t": "saw",
        "why": "*saw* — прошедшее от see."
       },
       {
        "t": "made",
        "why": "*made* — прошедшее от make."
       },
       {
        "t": "got",
        "why": "*got* — прошедшее от get."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Отметь глаголы в Past Simple",
   "hint": "Ищи глаголы с -ed и особые формы неправильных глаголов (had, made, went…).",
   "items": [
    {
     "task": "Нажми на все глаголы в прошедшем времени в рассказе про вечеринку Анны.",
     "text": "Last Saturday Anna had a birthday party. She invited all her classmates, and her mum made a huge cake. We played games and danced all evening. Everyone laughed a lot.",
     "ok": [
      3,
      8,
      15,
      20,
      23,
      27
     ],
     "notes": {
      "0": "*last* — «прошлый»: слово-подсказка прошедшего времени, но не глагол.",
      "6": "*party* — «вечеринка», это существительное.",
      "25": "*evening* — «вечер», это существительное."
     },
     "why": "Глаголы в Past Simple: had (have), invited, made (make), played, danced, laughed.",
     "retry": {
      "task": "Нажми на все глаголы в прошедшем времени в рассказе про Тома.",
      "text": "Yesterday Tom went to the new café with his friends. They ordered pizza and talked for hours. Then Tom saw his old teacher and said hello. She smiled and gave him a hug.",
      "ok": [
       2,
       11,
       14,
       19,
       24,
       27,
       29
      ],
      "notes": {
       "0": "*yesterday* — «вчера»: слово-подсказка, но не глагол.",
       "16": "*hours* — «часы», это существительное.",
       "32": "*hug* — здесь «объятие», существительное (gave him a hug)."
      },
      "why": "Глаголы в Past Simple: went (go), ordered, talked, saw (see), said (say), smiled, gave (give)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Это было вчера",
   "say": "Перепиши предложение в Past Simple.",
   "hint": "Правильный глагол + *-ed* (help → helped, invite → invited). Неправильный — особая форма, её надо помнить: go → went, meet → met.",
   "items": [
    {
     "src": "I meet my friends at the café.",
     "task": "Перепиши в Past Simple.",
     "answers": [
      "I met my friends at the café.",
      "I met my friends at the cafe."
     ],
     "why": "meet — неправильный: *met*. Остальные слова не меняются.",
     "wrong": [
      {
       "a": [
        "I meeted my friends at the café.",
        "I meeted my friends at the cafe."
       ],
       "why": "meet — неправильный, без -ed: *met*."
      }
     ],
     "other": "Поменяй только глагол: meet → его форма прошедшего времени.",
     "retry": {
      "src": "We go to the cinema with Ben.",
      "task": "Перепиши в Past Simple.",
      "answers": [
       "We went to the cinema with Ben."
      ],
      "why": "go — неправильный: *went*. Остальные слова не меняются.",
      "wrong": [
       {
        "a": [
         "We goed to the cinema with Ben."
        ],
        "why": "go — неправильный, без -ed: *went*."
       }
      ],
      "other": "Поменяй только глагол: go → его форма прошедшего времени."
     }
    },
    {
     "src": "Mia helps her little brother with his homework.",
     "task": "Перепиши в Past Simple.",
     "answers": [
      "Mia helped her little brother with his homework."
     ],
     "why": "help — правильный: *helped*. Окончание -s в прошлом не нужно.",
     "wrong": [
      {
       "a": [
        "Mia helpsed her little brother with his homework.",
        "Mia helpeds her little brother with his homework."
       ],
       "why": "В прошедшем времени -s не бывает: просто *helped*."
      },
      {
       "a": [
        "Mia help her little brother with his homework."
       ],
       "why": "Нужна форма прошедшего времени: *helped*."
      }
     ],
     "other": "Поменяй только глагол: helps → help + ed.",
     "retry": {
      "src": "Lucy invites her new classmate to lunch.",
      "task": "Перепиши в Past Simple.",
      "answers": [
       "Lucy invited her new classmate to lunch."
      ],
      "why": "invite — правильный: *invited*. Окончание -s в прошлом не нужно.",
      "wrong": [
       {
        "a": [
         "Lucy invitesd her new classmate to lunch.",
         "Lucy inviteds her new classmate to lunch."
        ],
        "why": "В прошедшем времени -s не бывает: просто *invited*."
       },
       {
        "a": [
         "Lucy invite her new classmate to lunch."
        ],
        "why": "Нужна форма прошедшего времени: *invited*."
       }
      ],
      "other": "Поменяй только глагол: invites → invite + d."
     }
    },
    {
     "src": "They have a great time at the party.",
     "task": "Перепиши в Past Simple.",
     "answers": [
      "They had a great time at the party."
     ],
     "why": "have — неправильный: *had*.",
     "wrong": [
      {
       "a": [
        "They haved a great time at the party.",
        "They has a great time at the party."
       ],
       "why": "have — неправильный: в прошлом *had*."
      }
     ],
     "other": "Поменяй только глагол: have → его форма прошедшего времени.",
     "retry": {
      "src": "My dad tells us a funny story.",
      "task": "Перепиши в Past Simple.",
      "answers": [
       "My dad told us a funny story."
      ],
      "why": "tell — неправильный: *told*.",
      "wrong": [
       {
        "a": [
         "My dad telled us a funny story.",
         "My dad tolds us a funny story."
        ],
        "why": "tell — неправильный: в прошлом *told*, без -ed и без -s."
       }
      ],
      "other": "Поменяй только глагол: tells → его форма прошедшего времени."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как прошли выходные?",
   "hint": "Правильный глагол + *-ed* (help → helped, invite → invited). Неправильный — особая форма, её надо помнить: go → went, meet → met.",
   "items": [
    {
     "names": [
      "Sophie",
      "Jack"
     ],
     "scene": "Софи спрашивает Джека, как он провёл выходные.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Jack! How was your weekend?"
      },
      {
       "who": 1,
       "t": "Great! I ___ my grandparents in the country.",
       "opts": [
        {
         "t": "visited",
         "ok": true,
         "why": "visit — правильный: *visited*."
        },
        {
         "t": "visit",
         "why": "Выходные уже прошли — нужно прошедшее время: *visited*."
        },
        {
         "t": "visitted",
         "why": "В visit удваивать t не нужно: *visited*."
        }
       ]
      },
      {
       "who": 1,
       "t": "We ___ a long walk by the river.",
       "opts": [
        {
         "t": "had",
         "ok": true,
         "why": "have — неправильный: *had*."
        },
        {
         "t": "haved",
         "why": "have — неправильный, без -ed: *had*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Sounds lovely!"
      },
      {
       "who": 1,
       "t": "And my grandpa ___ me lots of stories about his school days.",
       "opts": [
        {
         "t": "told",
         "ok": true,
         "why": "tell — неправильный: *told*."
        },
        {
         "t": "telled",
         "why": "tell — неправильный, без -ed: *told*."
        },
        {
         "t": "tells",
         "why": "Это было в выходные, в прошлом: *told*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh, and I ___ a new friend — the boy next door!",
       "opts": [
        {
         "t": "made",
         "ok": true,
         "why": "make — неправильный: *made* (make a friend — подружиться)."
        },
        {
         "t": "maked",
         "why": "make — неправильный, без -ed: *made*."
        }
       ]
      }
     ],
     "retry": {
      "names": [
       "Emma",
       "Leo"
      ],
      "scene": "Эмма рассказывает Лео про школьную дискотеку.",
      "lines": [
       {
        "who": 1,
        "t": "Did you enjoy the school disco, Emma?"
       },
       {
        "who": 0,
        "t": "Yes! I ___ there with Kate and Lucy.",
        "opts": [
         {
          "t": "went",
          "ok": true,
          "why": "go — неправильный: *went*."
         },
         {
          "t": "goed",
          "why": "go — неправильный, без -ed: *went*."
         },
         {
          "t": "go",
          "why": "Дискотека уже прошла — нужно прошедшее время: *went*."
         }
        ]
       },
       {
        "who": 0,
        "t": "We ___ all night!",
        "opts": [
         {
          "t": "danced",
          "ok": true,
          "why": "dance — правильный, на -e: добавляем *-d*: danced."
         },
         {
          "t": "danceed",
          "why": "dance кончается на -e — добавляем только *-d*: danced."
         }
        ]
       },
       {
        "who": 1,
        "t": "Cool! Who else was there?"
       },
       {
        "who": 0,
        "t": "Everyone! I ___ Mr Brown, our maths teacher. He danced too!",
        "opts": [
         {
          "t": "saw",
          "ok": true,
          "why": "see — неправильный: *saw*."
         },
         {
          "t": "seed",
          "why": "see — неправильный, без -ed: *saw*."
         },
         {
          "t": "see",
          "why": "Это было на дискотеке, в прошлом: *saw*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And then Lucy ___ a funny photo of us.",
        "opts": [
         {
          "t": "took",
          "ok": true,
          "why": "take — неправильный: *took*."
         },
         {
          "t": "taked",
          "why": "take — неправильный, без -ed: *took*."
         }
        ]
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Правильный глагол + *-ed* (help → helped, invite → invited). Неправильный — особая форма, её надо помнить: go → went, meet → met.",
   "items": [
    {
     "q": "Верна ли форма глагола в прошедшем времени?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Правильные глаголы — с -ed, неправильные — особая форма без -ed.",
     "rows": [
      {
       "s": "We met our new neighbours last week.",
       "ok": true,
       "why": "meet → *met* — верно.",
       "brief": "met — верно."
      },
      {
       "s": "Kate buyed a present for her mum.",
       "ok": false,
       "why": "buy — неправильный глагол: Kate *bought* a present.",
       "brief": "Нужно bought."
      },
      {
       "s": "I called you yesterday evening.",
       "ok": true,
       "why": "call → *called* — верно.",
       "brief": "called — верно."
      },
      {
       "s": "Ben goed to the party with his sister.",
       "ok": false,
       "why": "go — неправильный глагол: Ben *went* to the party.",
       "brief": "Нужно went."
      },
      {
       "s": "My friends gave me a nice card.",
       "ok": true,
       "why": "give → *gave* — верно.",
       "brief": "gave — верно."
      }
     ],
     "retry": {
      "q": "Верна ли форма глагола в прошедшем времени?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Правильные глаголы — с -ed, неправильные — особая форма без -ed.",
      "rows": [
       {
        "s": "Tom told me a secret.",
        "ok": true,
        "why": "tell → *told* — верно.",
        "brief": "told — верно."
       },
       {
        "s": "We haved lunch at the café.",
        "ok": false,
        "why": "have — неправильный глагол: We *had* lunch.",
        "brief": "Нужно had."
       },
       {
        "s": "Anna invited me to the cinema.",
        "ok": true,
        "why": "invite → *invited* — верно.",
        "brief": "invited — верно."
       },
       {
        "s": "I seed Jack at the shopping centre.",
        "ok": false,
        "why": "see — неправильный глагол: I *saw* Jack.",
        "brief": "Нужно saw."
       },
       {
        "s": "My parents came home late.",
        "ok": true,
        "why": "come → *came* — верно.",
        "brief": "came — верно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Правильный глагол + *-ed* (help → helped, invite → invited). Неправильный — особая форма, её надо помнить: go → went, meet → met. Слова о времени (last week, yesterday) обычно стоят в конце.",
   "items": [
    {
     "ru": "Мой брат купил мне подарок.",
     "words": [
      "My",
      "brother",
      "bought",
      "me",
      "a",
      "present"
     ],
     "extra": [
      "buyed"
     ],
     "extraWhy": {
      "buyed": "buy — неправильный глагол: *bought*, формы buyed нет."
     },
     "answer": "My brother bought me a present.",
     "why": "buy — неправильный: *bought*.",
     "wrong": [
      {
       "a": "My brother bought a present me",
       "why": "Кому — сразу после глагола: bought *me* a present."
      }
     ],
     "other": "Начни с My brother bought …",
     "retry": {
      "ru": "Учитель рассказал нам интересную историю.",
      "words": [
       "The",
       "teacher",
       "told",
       "us",
       "an",
       "interesting",
       "story"
      ],
      "extra": [
       "telled"
      ],
      "extraWhy": {
       "telled": "tell — неправильный глагол: *told*, формы telled нет."
      },
      "answer": "The teacher told us an interesting story.",
      "why": "tell — неправильный: *told*.",
      "wrong": [
       {
        "a": "The teacher told an interesting story us",
        "why": "Кому — сразу после глагола: told *us* a story."
       }
      ],
      "other": "Начни с The teacher told …"
     }
    },
    {
     "ru": "Мы пригласили наших новых соседей на ужин.",
     "words": [
      "We",
      "invited",
      "our",
      "new",
      "neighbours",
      "to",
      "dinner"
     ],
     "extra": [
      "invite"
     ],
     "extraWhy": {
      "invite": "Это уже случилось — нужна форма прошедшего времени *invited*."
     },
     "answer": "We invited our new neighbours to dinner.",
     "why": "invite — правильный: *invited*.",
     "wrong": [
      {
       "a": "We invited to dinner our new neighbours",
       "why": "Кого — сразу после глагола: invited *our new neighbours* to dinner."
      }
     ],
     "other": "Начни с We invited …",
     "retry": {
      "ru": "Сэм представил меня своим друзьям.",
      "words": [
       "Sam",
       "introduced",
       "me",
       "to",
       "his",
       "friends"
      ],
      "extra": [
       "introduce"
      ],
      "extraWhy": {
       "introduce": "Это уже случилось — нужна форма прошедшего времени *introduced*."
      },
      "answer": "Sam introduced me to his friends.",
      "why": "introduce — правильный: *introduced*.",
      "wrong": [
       {
        "a": "Sam introduced to his friends me",
        "why": "Кого — сразу после глагола: introduced *me* to his friends."
       }
      ],
      "other": "Начни с Sam introduced …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Правильный глагол + *-ed* (help → helped, invite → invited). Неправильный — особая форма, её надо помнить: go → went, meet → met.",
   "items": [
    {
     "s": "Yesterday I meeted Kate at the shopping centre.",
     "bad": 2,
     "fix": [
      "met"
     ],
     "why": "meet — неправильный глагол: *met*.",
     "wrong": [
      {
       "a": [
        "meet",
        "metted"
       ],
       "why": "Это было вчера, а meet — неправильный: *met*."
      }
     ],
     "pick": {
      "0": "*Yesterday* — верно: «вчера».",
      "7": "*centre* — верно, британское написание."
     },
     "retry": {
      "s": "Tom buyed a present for his mum.",
      "bad": 1,
      "fix": [
       "bought"
      ],
      "why": "buy — неправильный глагол: *bought*.",
      "wrong": [
       {
        "a": [
         "buy",
         "buys",
         "boughted",
         "brought"
        ],
        "why": "buy — неправильный: *bought*. (brought — это от bring «принести».)"
       }
      ],
      "pick": {
       "3": "*present* — верно: «подарок».",
       "6": "*mum* — верно."
      }
     }
    },
    {
     "s": "Last summer we goed to the seaside.",
     "bad": 3,
     "fix": [
      "went"
     ],
     "why": "go — неправильный глагол: *went*.",
     "wrong": [
      {
       "a": [
        "go",
        "gone",
        "wented"
       ],
       "why": "go — неправильный: в Past Simple *went*."
      }
     ],
     "pick": {
      "0": "*Last* — верно: last summer — «прошлым летом».",
      "6": "*seaside* — верно: «на море»."
     },
     "retry": {
      "s": "Last week Anna writed a letter to her pen friend.",
      "bad": 3,
      "fix": [
       "wrote"
      ],
      "why": "write — неправильный глагол: *wrote*.",
      "wrong": [
       {
        "a": [
         "write",
         "writes",
         "written"
        ],
        "why": "write — неправильный: в Past Simple *wrote*."
       }
      ],
      "pick": {
       "0": "*Last* — верно: last week — «на прошлой неделе».",
       "5": "*letter* — верно: «письмо»."
      }
     }
    },
    {
     "s": "We invite all our friends to the party last Saturday.",
     "bad": 1,
     "fix": [
      "invited"
     ],
     "why": "Это было в прошлую субботу — нужно *invited*.",
     "wrong": [
      {
       "a": [
        "invites",
        "inviteed"
       ],
       "why": "Это было в прошлую субботу — нужно прошедшее время. invite кончается на -e, поэтому добавляем только *-d*: invited."
      }
     ],
     "pick": {
      "8": "*last* — верно: last Saturday — «в прошлую субботу».",
      "7": "*party* — верно."
     },
     "retry": {
      "s": "My friend call me late last night.",
      "bad": 2,
      "fix": [
       "called"
      ],
      "why": "Это было вчера вечером — нужно *called*.",
      "wrong": [
       {
        "a": [
         "calls",
         "calld",
         "caled"
        ],
        "why": "call — правильный: call + ed = *called*."
       }
      ],
      "pick": {
       "4": "*late* — верно: «поздно».",
       "6": "*night* — верно: last night — «вчера вечером»."
      }
     }
    }
   ]
  }
 ]
};
