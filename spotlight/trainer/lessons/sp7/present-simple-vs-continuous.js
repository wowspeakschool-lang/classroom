/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-present-simple-vs-continuous",
 "grade": 7,
 "group": "10+",
 "module": "Module 1 · Lifestyles",
 "topic": "Present Simple vs Present Continuous",
 "title": "Present Simple или Present Continuous: обычно, сейчас, в эти дни",
 "memo": {
  "rule": "*Present Simple* — то, что бывает {b:обычно, регулярно}, постоянно. *Present Continuous* — то, что происходит {o:прямо сейчас} или {o:в эти дни} (временно).",
  "table": {
   "head": [
    "",
    "Present Simple",
    "Present Continuous"
   ],
   "rows": [
    [
     "Когда?",
     "{b:обычно, регулярно}, постоянно",
     "{o:сейчас} или {o:в эти дни}, временно"
    ],
    [
     "Форма",
     "I {b:work}\nshe {b:work}*s*",
     "I {o:am working}\nshe {o:is working}\nwe {o:are working}"
    ],
    [
     "Слова-\nподсказки",
     "{b:usually, often}\n{b:every day / week}\n{b:on Fridays}\n{b:at the weekend}",
     "{o:now, Look!, Listen!}\n{o:at the moment}\n{o:at present}\n{o:these days, nowadays}"
    ],
    [
     "Пример",
     "I {b:walk} to school {b:every day}.\nЯ хожу в школу пешком каждый день.",
     "Look! It {o:is snowing}!\nСмотри! Идёт снег!"
    ]
   ]
  },
  "tables": [
   {
    "title": "Обычно — или только в эти дни?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{b:Обычно}",
      "Dad {b:works} in an office in the city.\nПапа работает в офисе в городе."
     ],
     [
      "{o:В эти дни}\n(временно)",
      "This week he {o:is working} from home.\nНа этой неделе он работает из дома."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Look! The children play in the snow.",
    "good": "Look! The children are playing in the snow.",
    "why": "*Look!* — это происходит сейчас: *are playing*."
   },
   {
    "bad": "I am visiting my gran every Sunday.",
    "good": "I visit my gran every Sunday.",
    "why": "*every Sunday* — регулярно: Present Simple."
   },
   {
    "bad": "Kate usually walks to school, but this week she takes the bus.",
    "good": "…but this week she is taking the bus.",
    "why": "*this week* — только в эти дни, временно: *is taking*."
   }
  ],
  "remember": "Сначала ищи слово-подсказку: {b:every day, usually} → Simple; {o:now, at the moment, these days} → Continuous. Нет подсказки — подумай: это обычно или прямо сейчас?",
  "note": "Глаголы вроде know, like, want в Continuous обычно не ставят — о них отдельный урок.",
  "examples": [
   {
    "en": "My grandparents live in a village. They get up early every day.",
    "ru": "Мои бабушка и дедушка живут в деревне. Они каждый день встают рано."
   },
   {
    "en": "Shh! The baby is sleeping.",
    "ru": "Тсс! Малыш спит."
   },
   {
    "en": "Sam usually cycles to school, but this week he's walking — his bike is broken.",
    "ru": "Сэм обычно ездит в школу на велосипеде, но на этой неделе ходит пешком — велосипед сломан."
   },
   {
    "en": "Lots of teenagers are learning Chinese these days.",
    "ru": "Сейчас многие подростки учат китайский."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Обычно или сейчас?",
   "hint": "Обычно, регулярно, постоянно — Present Simple. Сейчас или временно, в эти дни — Present Continuous.",
   "items": [
    {
     "q": "Where's Tom? — He ___ in the garden.",
     "opts": [
      {
       "t": "is working",
       "ok": true,
       "why": "Мы спрашиваем, где Том *сейчас*, — значит, Present Continuous: *is working*."
      },
      {
       "t": "works",
       "why": "*works* — так говорят о том, что бывает обычно (например, о работе). А нас интересует, что Том делает *прямо сейчас*: *is working*."
      },
      {
       "t": "are working",
       "why": "Том — он один, поэтому *is*, а не are: *is working*."
      }
     ],
     "retry": {
      "q": "Can I speak to Lucy? — Sorry, she ___ her hair.",
      "opts": [
       {
        "t": "is washing",
        "ok": true,
        "why": "Люси не может подойти, потому что *прямо сейчас* моет голову: *is washing*."
       },
       {
        "t": "washes",
        "why": "*washes* — так говорят о том, что бывает обычно. А Люси занята *прямо сейчас*: *is washing*."
       },
       {
        "t": "are washing",
        "why": "Люси — она одна, поэтому *is*, а не are: *is washing*."
       }
      ]
     }
    },
    {
     "q": "We ___ our cousins in the country every summer.",
     "opts": [
      {
       "t": "visit",
       "ok": true,
       "why": "*every summer* — каждый год, регулярно: Present Simple *visit*."
      },
      {
       "t": "are visiting",
       "why": "*every summer* — это повторяется каждый год, а не происходит сейчас. Нужно *visit*."
      },
      {
       "t": "visits",
       "why": "*we* — мы, окончание -s не нужно: we *visit*."
      }
     ],
     "retry": {
      "q": "Kate ___ the piano twice a week.",
      "opts": [
       {
        "t": "plays",
        "ok": true,
        "why": "*twice a week* — регулярно: Present Simple, у she — окончание -s: *plays*."
       },
       {
        "t": "is playing",
        "why": "*twice a week* — два раза в неделю, регулярно. Нужен Present Simple: *plays*."
       },
       {
        "t": "play",
        "why": "Кейт — она, поэтому в Present Simple нужно окончание -s: *plays*."
       }
      ]
     }
    },
    {
     "q": "My aunt usually works in Paris, but this year she ___ in London.",
     "opts": [
      {
       "t": "is working",
       "ok": true,
       "why": "*this year* и *but* показывают, что это временно, не как обычно: *is working*."
      },
      {
       "t": "works",
       "why": "*works* уже стоит в первой части — так тётя работает обычно. А в этом году всё временно иначе: *is working*."
      },
      {
       "t": "is work",
       "why": "В Present Continuous глагол с *-ing*: is work*ing*."
      }
     ],
     "retry": {
      "q": "Jack's family usually spends the holidays at home, but this summer they ___ at a campsite.",
      "opts": [
       {
        "t": "are staying",
        "ok": true,
        "why": "*this summer* и *but* показывают, что это временно, не как обычно: *are staying*."
       },
       {
        "t": "stay",
        "why": "Как семья отдыхает *обычно*, сказано в первой части. Этим летом — временно иначе: *are staying*."
       },
       {
        "t": "is staying",
        "why": "*they* — они, поэтому *are*: *are staying*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Разложи слова-подсказки",
   "say": "К какому времени подсказывает каждое слово?",
   "hint": "Повторяется регулярно — Simple. Происходит сейчас или в эти дни — Continuous.",
   "items": [
    {
     "cols": [
      "Present Simple (обычно, регулярно)",
      "Present Continuous (сейчас, в эти дни)"
     ],
     "why": "Регулярность (every…, usually, on Fridays) — Present Simple. Сейчас и в эти дни (now, at the moment, these days) — Present Continuous.",
     "cards": [
      {
       "t": "every morning",
       "c": 0,
       "why": "*every morning* — о том, что повторяется регулярно: Present Simple."
      },
      {
       "t": "at the moment",
       "c": 1,
       "why": "*at the moment* — о том, что происходит сейчас или в эти дни: Present Continuous."
      },
      {
       "t": "on Fridays",
       "c": 0,
       "why": "*on Fridays* — о том, что повторяется регулярно: Present Simple."
      },
      {
       "t": "now",
       "c": 1,
       "why": "*now* — о том, что происходит сейчас или в эти дни: Present Continuous."
      },
      {
       "t": "usually",
       "c": 0,
       "why": "*usually* — о том, что повторяется регулярно: Present Simple."
      },
      {
       "t": "these days",
       "c": 1,
       "why": "*these days* — о том, что происходит сейчас или в эти дни: Present Continuous."
      },
      {
       "t": "at the weekend",
       "c": 0,
       "why": "*at the weekend* — о том, что повторяется регулярно: Present Simple."
      },
      {
       "t": "at present",
       "c": 1,
       "why": "*at present* — о том, что происходит сейчас или в эти дни: Present Continuous."
      }
     ],
     "retry": {
      "cols": [
       "Present Simple (обычно, регулярно)",
       "Present Continuous (сейчас, в эти дни)"
      ],
      "why": "Регулярность (often, every…, once a week) — Present Simple. Сейчас и в эти дни (right now, Look!, nowadays) — Present Continuous.",
      "cards": [
       {
        "t": "often",
        "c": 0,
        "why": "*often* — о том, что повторяется регулярно: Present Simple."
       },
       {
        "t": "right now",
        "c": 1,
        "why": "*right now* — о том, что происходит сейчас или в эти дни: Present Continuous."
       },
       {
        "t": "every year",
        "c": 0,
        "why": "*every year* — о том, что повторяется регулярно: Present Simple."
       },
       {
        "t": "Listen!",
        "c": 1,
        "why": "*Listen!* — о том, что происходит сейчас или в эти дни: Present Continuous."
       },
       {
        "t": "once a week",
        "c": 0,
        "why": "*once a week* — о том, что повторяется регулярно: Present Simple."
       },
       {
        "t": "nowadays",
        "c": 1,
        "why": "*nowadays* — о том, что происходит сейчас или в эти дни: Present Continuous."
       },
       {
        "t": "in the evenings",
        "c": 0,
        "why": "*in the evenings* — о том, что повторяется регулярно: Present Simple."
       },
       {
        "t": "Look!",
        "c": 1,
        "why": "*Look!* — о том, что происходит сейчас или в эти дни: Present Continuous."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Present Simple или Present Continuous. Сокращения (he's, they're) тоже засчитаем.",
   "hint": "Ищи подсказку: every…, usually — Simple; Look!, Listen!, this week, these days — Continuous.",
   "items": [
    {
     "q": "My grandparents ___ (live) in a small village.",
     "answers": [
      "live"
     ],
     "why": "Где живут бабушка с дедушкой — это постоянно: Present Simple *live*.",
     "wrong": [
      {
       "a": [
        "are living"
       ],
       "why": "Это не временно, а постоянно: они там живут. Нужно *live*."
      },
      {
       "a": [
        "lives"
       ],
       "why": "*grandparents* — они, окончание -s не нужно: *live*."
      }
     ],
     "other": "Это постоянное положение дел — Present Simple.",
     "retry": {
      "q": "Our neighbours ___ (keep) chickens and goats.",
      "answers": [
       "keep"
      ],
      "why": "Соседи держат кур и коз постоянно: Present Simple *keep*.",
      "wrong": [
       {
        "a": [
         "are keeping"
        ],
        "why": "Это не временно, а постоянно. Нужно *keep*."
       },
       {
        "a": [
         "keeps"
        ],
        "why": "*neighbours* — они, окончание -s не нужно: *keep*."
       }
      ],
      "other": "Это постоянное положение дел — Present Simple."
     }
    },
    {
     "q": "Listen! Somebody ___ (play) the piano next door.",
     "answers": [
      "is playing"
     ],
     "why": "*Listen!* — это звучит прямо сейчас: *is playing*.",
     "wrong": [
      {
       "a": [
        "plays"
       ],
       "why": "*Listen!* — слушай, это происходит *сейчас*. Нужно *is playing*."
      },
      {
       "a": [
        "playing"
       ],
       "why": "Без *is* не обойтись: *is playing*."
      },
      {
       "a": [
        "are playing"
       ],
       "why": "*somebody* — «кто-то», один человек: *is playing*."
      }
     ],
     "other": "Прямо сейчас — Present Continuous: *am / is / are* + глагол с *-ing*.",
     "retry": {
      "q": "Look! The children ___ (build) a snowman in the yard.",
      "answers": [
       "are building"
      ],
      "why": "*Look!* — это происходит прямо сейчас: *are building*.",
      "wrong": [
       {
        "a": [
         "build",
         "builds"
        ],
        "why": "*Look!* — смотри, это происходит *сейчас*. Нужно *are building*."
       },
       {
        "a": [
         "building"
        ],
        "why": "Без *are* не обойтись: *are building*."
       },
       {
        "a": [
         "is building"
        ],
        "why": "*children* — их много, поэтому *are*: *are building*."
       }
      ],
      "other": "Прямо сейчас — Present Continuous: *am / is / are* + глагол с *-ing*."
     }
    },
    {
     "q": "Mark usually takes the bus, but this week he ___ (walk) to school.",
     "answers": [
      "is walking",
      "'s walking"
     ],
     "why": "*this week* и *but* — это временно, не как обычно: *is walking*.",
     "wrong": [
      {
       "a": [
        "walks"
       ],
       "why": "Как Марк ездит *обычно*, сказано в первой части. На этой неделе — временно иначе: *is walking*."
      },
      {
       "a": [
        "walking"
       ],
       "why": "Без *is* не обойтись: *is walking*."
      }
     ],
     "other": "Это временно — Present Continuous: is + глагол с -ing.",
     "retry": {
      "q": "Anna usually does her homework in her room, but these days she ___ (do) it in the kitchen.",
      "answers": [
       "is doing",
       "'s doing"
      ],
      "why": "*these days* и *but* — это временно, не как обычно: *is doing*.",
      "wrong": [
       {
        "a": [
         "does"
        ],
        "why": "Как Анна занимается *обычно*, сказано в первой части. В эти дни — временно иначе: *is doing*."
       },
       {
        "a": [
         "doing"
        ],
        "why": "Без *is* не обойтись: *is doing*."
       }
      ],
      "other": "Это временно — Present Continuous: is + глагол с -ing."
     }
    },
    {
     "q": "Dad ___ (cook) dinner every Sunday.",
     "answers": [
      "cooks"
     ],
     "why": "*every Sunday* — регулярно: Present Simple, у he — окончание -s: *cooks*.",
     "wrong": [
      {
       "a": [
        "is cooking"
       ],
       "why": "*every Sunday* — каждое воскресенье, регулярно. Нужно *cooks*."
      },
      {
       "a": [
        "cook"
       ],
       "why": "Папа — он, поэтому нужно окончание -s: *cooks*."
      }
     ],
     "other": "Это повторяется регулярно — Present Simple.",
     "retry": {
      "q": "My sister ___ (feed) the cat every morning.",
      "answers": [
       "feeds"
      ],
      "why": "*every morning* — регулярно: Present Simple, у she — окончание -s: *feeds*.",
      "wrong": [
       {
        "a": [
         "is feeding"
        ],
        "why": "*every morning* — каждое утро, регулярно. Нужно *feeds*."
       },
       {
        "a": [
         "feed"
        ],
        "why": "Сестра — она, поэтому нужно окончание -s: *feeds*."
       }
      ],
      "other": "Это повторяется регулярно — Present Simple."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Лето в деревне",
   "hint": "Что происходит сейчас или в эти дни — Continuous. Что бывает обычно — Simple.",
   "items": [
    {
     "names": [
      "Lucy",
      "Mark"
     ],
     "scene": "Люси звонит Марку. Он на лето уехал к дедушке в деревню.",
     "lines": [
      {
       "who": 0,
       "t": "Hi Mark! What ___ right now?",
       "opts": [
        {
         "t": "are you doing",
         "ok": true,
         "why": "*right now* — прямо сейчас: *are you doing*."
        },
        {
         "t": "do you do",
         "why": "*What do you do?* — это вопрос о том, что человек делает обычно (например, кем работает). Люси спрашивает о *сейчас*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I ___ Grandad with the animals. He feeds them every morning.",
       "opts": [
        {
         "t": "am helping",
         "ok": true,
         "why": "Марк рассказывает, чем занят *сейчас*: *am helping*."
        },
        {
         "t": "help",
         "why": "*help* — так говорят о том, что бывает обычно. Марк отвечает, что делает *прямо сейчас*: *am helping*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! And do you like village life?"
      },
      {
       "who": 1,
       "t": "Yes! In Moscow I usually ___ up at nine, but here I get up at six!",
       "opts": [
        {
         "t": "get",
         "ok": true,
         "why": "*usually* — обычно: Present Simple *get*."
        },
        {
         "t": "am getting",
         "why": "*usually* — это о привычке, а не о том, что происходит сейчас. Нужно *get*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wow! What's that noise?"
      },
      {
       "who": 1,
       "t": "That's Grandad's dog. It ___ at the postman.",
       "opts": [
        {
         "t": "is barking",
         "ok": true,
         "why": "Лай слышен *прямо сейчас*: *is barking*."
        },
        {
         "t": "barks",
         "why": "*barks* — так говорят о том, что бывает обычно. Но собака лает *сейчас*, Люси слышит её: *is barking*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Ha-ha! By the way, these days I ___ to swim at the sports centre.",
       "opts": [
        {
         "t": "am learning",
         "ok": true,
         "why": "*these days* — в эти дни, временно: *am learning*."
        },
        {
         "t": "learns",
         "why": "У *I* не бывает окончания -s. И *these days* подсказывает Present Continuous: *am learning*."
        }
       ]
      }
     ],
     "why": "О том, что происходит сейчас (right now, шум, лай) и в эти дни (these days), — Present Continuous. О привычках (usually, every morning) — Present Simple.",
     "retry": {
      "names": [
       "Kate",
       "Sam"
      ],
      "scene": "Кейт пишет Сэму. Сэм на каникулах у тёти в Лондоне.",
      "lines": [
       {
        "who": 0,
        "t": "Hi Sam! What ___ at the moment?",
        "opts": [
         {
          "t": "are you doing",
          "ok": true,
          "why": "*at the moment* — сейчас: *are you doing*."
         },
         {
          "t": "do you do",
          "why": "*What do you do?* — это вопрос о том, что человек делает обычно. Кейт спрашивает о *сейчас*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I ___ on a red double-decker bus! We're going to the museum.",
        "opts": [
         {
          "t": "am sitting",
          "ok": true,
          "why": "Сэм рассказывает, что происходит *сейчас*: *am sitting*."
         },
         {
          "t": "sit",
          "why": "*sit* — так говорят о том, что бывает обычно. А Сэм едет в автобусе *прямо сейчас*: *am sitting*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Lucky you! Is your aunt with you?"
       },
       {
        "who": 1,
        "t": "No, she's at work. She ___ to work by bus every day.",
        "opts": [
         {
          "t": "goes",
          "ok": true,
          "why": "*every day* — регулярно: Present Simple *goes*."
         },
         {
          "t": "is going",
          "why": "*every day* — это повторяется каждый день. Нужно *goes*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Here it's raining. And this week I ___ our dog every morning — Dad is away.",
        "opts": [
         {
          "t": "am walking",
          "ok": true,
          "why": "*this week* — временно, пока папы нет: *am walking*."
         },
         {
          "t": "walk",
          "why": "Обычно с собакой гуляет папа, а *на этой неделе* — временно Кейт. Нужно *am walking*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Poor you! Say hi to your dog from me!"
       }
      ],
      "why": "О том, что происходит сейчас (at the moment) и временно (this week), — Present Continuous. О привычках (every day) — Present Simple."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Письмо из деревни",
   "hint": "Present Simple — одно слово-глагол (lives, feeds). Present Continuous — am / is / are + -ing: его отмечать не нужно.",
   "items": [
    {
     "task": "Нажми на все глаголы в Present Simple — о том, что бывает обычно, регулярно, постоянно.",
     "text": "Hi Kate! My family lives in Moscow, but this month I'm staying with my grandparents in a village. Every morning Grandad feeds the hens and Grandma bakes bread. Right now they're working in the garden. I usually help them, but today I'm writing to you!",
     "ok": [
      4,
      21,
      26,
      37
     ],
     "notes": {
      "4": "lives — постоянно: семья живёт в Москве.",
      "21": "feeds — каждое утро, регулярно.",
      "26": "bakes — тоже каждое утро, регулярно.",
      "37": "help — usually, обычно.",
      "11": "staying — Present Continuous: в этом месяце, временно.",
      "31": "working — Present Continuous: right now, прямо сейчас.",
      "42": "writing — Present Continuous: today, прямо сейчас.",
      "10": "I'm — часть Present Continuous (am / is / are + -ing), отдельно его отмечать не нужно.",
      "30": "they're — часть Present Continuous (am / is / are + -ing), отдельно его отмечать не нужно.",
      "41": "I'm — часть Present Continuous (am / is / are + -ing), отдельно его отмечать не нужно."
     },
     "why": "Обычные, регулярные действия — Present Simple (lives, feeds, bakes, help). Временные и происходящие сейчас — Present Continuous (I'm staying, they're working, I'm writing).",
     "retry": {
      "task": "Нажми на все глаголы в Present Simple — о том, что бывает обычно, регулярно, постоянно.",
      "text": "Hello Ben, greetings from Scotland! Dad usually works in London, but this week he's travelling with us. Every evening we have dinner in a little café. At the moment Mum is reading and my brother is playing chess. I often think about you!",
      "ok": [
       7,
       20,
       40
      ],
      "notes": {
       "7": "works — usually, обычно.",
       "20": "have — every evening, регулярно.",
       "40": "think — often, часто.",
       "14": "travelling — Present Continuous: this week, временно.",
       "31": "reading — Present Continuous: at the moment, сейчас.",
       "36": "playing — Present Continuous: at the moment, сейчас.",
       "13": "he's — часть Present Continuous (am / is / are + -ing), отдельно его отмечать не нужно.",
       "30": "is — часть Present Continuous (am / is / are + -ing), отдельно его отмечать не нужно.",
       "35": "is — часть Present Continuous (am / is / are + -ing), отдельно его отмечать не нужно."
      },
      "why": "Обычные, регулярные действия — Present Simple (works, have, think). Временные и происходящие сейчас — Present Continuous (he's travelling, Mum is reading, my brother is playing)."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и конец",
   "hint": "Посмотри на подсказку в начале: every…, usually, always — Simple; Look!, Be quiet!, this week — Continuous.",
   "items": [
    {
     "pairs": [
      {
       "l": "Every summer my cousins",
       "r": "visit us in the country.",
       "why": "*every summer* — регулярно, они — без -s: *visit*."
      },
      {
       "l": "Be quiet! Grandpa",
       "r": "is sleeping on the sofa.",
       "why": "*Be quiet!* — дедушка спит прямо сейчас: *is sleeping*."
      },
      {
       "l": "Dad usually drives to work, but this week he",
       "r": "is taking the bus.",
       "why": "*this week* — временно, не как обычно: *is taking*."
      },
      {
       "l": "My little sister always",
       "r": "goes to bed at nine.",
       "why": "*always* — привычка, она — с -s: *goes*."
      },
      {
       "l": "Can you hear that? Somebody",
       "r": "is knocking at the door.",
       "why": "*Can you hear that?* — стучат прямо сейчас: *is knocking*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Every Saturday my parents",
        "r": "go to the market.",
        "why": "*every Saturday* — регулярно, они — без -s: *go*."
       },
       {
        "l": "Look! Our cat",
        "r": "is climbing the tree.",
        "why": "*Look!* — прямо сейчас: *is climbing*."
       },
       {
        "l": "Mum usually works in an office, but these days she",
        "r": "is working from home.",
        "why": "*these days* — временно, не как обычно: *is working*."
       },
       {
        "l": "My brother often",
        "r": "plays football after school.",
        "why": "*often* — часто, регулярно, он — с -s: *plays*."
       },
       {
        "l": "Listen! The birds",
        "r": "are singing in the garden.",
        "why": "*Listen!* — поют прямо сейчас, их много: *are singing*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Поменяй подсказку",
   "say": "Перепиши предложение с новым словом-подсказкой. Сокращения тоже засчитаем.",
   "hint": "now, at the moment, right now — am / is / are + -ing. every…, usually — Present Simple (he, she, it — с -s).",
   "items": [
    {
     "src": "Ben plays computer games every evening.",
     "task": "Замени every evening на at the moment.",
     "answers": [
      "Ben is playing computer games at the moment.",
      "Ben's playing computer games at the moment.",
      "At the moment Ben is playing computer games.",
      "At the moment Ben's playing computer games."
     ],
     "why": "*at the moment* — сейчас: *is playing*.",
     "wrong": [
      {
       "a": [
        "Ben plays computer games at the moment."
       ],
       "why": "С *at the moment* нужен Present Continuous: *is playing*."
      },
      {
       "a": [
        "Ben is play computer games at the moment."
       ],
       "why": "В Present Continuous глагол с *-ing*: is play*ing*."
      }
     ],
     "other": "Начни так: Ben is …",
     "retry": {
      "src": "My parents watch the news every evening.",
      "task": "Замени every evening на right now.",
      "answers": [
       "My parents are watching the news right now.",
       "Right now my parents are watching the news."
      ],
      "why": "*right now* — прямо сейчас, они — *are*: *are watching*.",
      "wrong": [
       {
        "a": [
         "My parents watch the news right now."
        ],
        "why": "С *right now* нужен Present Continuous: *are watching*."
       },
       {
        "a": [
         "My parents is watching the news right now."
        ],
        "why": "*parents* — их много: *are watching*."
       }
      ],
      "other": "Начни так: My parents are …"
     }
    },
    {
     "src": "Kate is reading a book now.",
     "task": "Замени now на every night.",
     "answers": [
      "Kate reads a book every night.",
      "Every night Kate reads a book."
     ],
     "why": "*every night* — каждый вечер, регулярно: Present Simple *reads*.",
     "wrong": [
      {
       "a": [
        "Kate is reading a book every night."
       ],
       "why": "*every night* — это повторяется каждый вечер, а не происходит сейчас. Нужно *reads*."
      },
      {
       "a": [
        "Kate read a book every night."
       ],
       "why": "Кейт — она, поэтому окончание -s: *reads*."
      }
     ],
     "other": "Начни так: Kate reads …",
     "retry": {
      "src": "Tom is riding his bike at the moment.",
      "task": "Замени at the moment на every weekend.",
      "answers": [
       "Tom rides his bike every weekend.",
       "Every weekend Tom rides his bike."
      ],
      "why": "*every weekend* — регулярно: Present Simple *rides*.",
      "wrong": [
       {
        "a": [
         "Tom is riding his bike every weekend."
        ],
        "why": "*every weekend* — это повторяется каждые выходные. Нужно *rides*."
       },
       {
        "a": [
         "Tom ride his bike every weekend."
        ],
        "why": "Том — он, поэтому окончание -s: *rides*."
       }
      ],
      "other": "Начни так: Tom rides …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь подсказку в предложении и выбери: обычно (Simple) или сейчас / временно (Continuous).",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "My uncle works on a farm.",
       "ok": true,
       "why": "Работа дяди — это постоянно: Present Simple *works*. Всё верно.",
       "brief": "Постоянно — Present Simple."
      },
      {
       "s": "Look! It snows!",
       "ok": false,
       "why": "*Look!* — снег идёт прямо сейчас. Правильно: *It's snowing!*",
       "brief": "Look! — значит, сейчас."
      },
      {
       "s": "Kate is going to the swimming pool every Tuesday.",
       "ok": false,
       "why": "*every Tuesday* — регулярно. Правильно: Kate *goes* to the swimming pool every Tuesday.",
       "brief": "every Tuesday — Present Simple."
      },
      {
       "s": "Be quiet, please! Dad is talking on the phone.",
       "ok": true,
       "why": "Папа разговаривает прямо сейчас: *is talking*. Всё верно.",
       "brief": "Сейчас — Present Continuous."
      },
      {
       "s": "This month I'm staying with my aunt in the city.",
       "ok": true,
       "why": "*this month* — временно: *I'm staying*. Всё верно.",
       "brief": "Временно — Present Continuous."
      }
     ],
     "why": "Постоянное и регулярное — Present Simple (works, goes). Сейчас и временно — Present Continuous (is snowing, is talking, I'm staying).",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "My cousins live near the sea.",
        "ok": true,
        "why": "Где живут двоюродные братья и сёстры — это постоянно: *live*. Всё верно.",
        "brief": "Постоянно — Present Simple."
       },
       {
        "s": "Listen! The birds sing.",
        "ok": false,
        "why": "*Listen!* — птицы поют прямо сейчас. Правильно: The birds *are singing*.",
        "brief": "Listen! — значит, сейчас."
       },
       {
        "s": "I am walking to school every day.",
        "ok": false,
        "why": "*every day* — регулярно. Правильно: I *walk* to school every day.",
        "brief": "every day — Present Simple."
       },
       {
        "s": "Shh! The baby is sleeping.",
        "ok": true,
        "why": "Малыш спит прямо сейчас: *is sleeping*. Всё верно.",
        "brief": "Сейчас — Present Continuous."
       },
       {
        "s": "This week Dad is working from home.",
        "ok": true,
        "why": "*this week* — временно: *is working*. Всё верно.",
        "brief": "Временно — Present Continuous."
       }
      ],
      "why": "Постоянное и регулярное — Present Simple (live, walk). Сейчас и временно — Present Continuous (are singing, is sleeping, is working)."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Исправление может быть из двух слов.",
   "hint": "Look!, Listen!, this week, this month — происходит сейчас или временно: am / is / are + -ing.",
   "items": [
    {
     "s": "Look! The cat climbs the tree.",
     "bad": 3,
     "fix": [
      "is climbing"
     ],
     "why": "*Look!* — кошка лезет на дерево прямо сейчас: *is climbing*.",
     "wrong": [
      {
       "a": [
        "climbing"
       ],
       "why": "Без *is* не обойтись: *is climbing*."
      },
      {
       "a": [
        "climb"
       ],
       "why": "*Look!* — это происходит сейчас. Нужно *is climbing*."
      }
     ],
     "pick": {
      "0": "*Look!* — верно. Это как раз подсказка: действие происходит сейчас."
     },
     "retry": {
      "s": "Listen! Your phone rings.",
      "bad": 3,
      "fix": [
       "is ringing"
      ],
      "why": "*Listen!* — телефон звонит прямо сейчас: *is ringing*.",
      "wrong": [
       {
        "a": [
         "ringing"
        ],
        "why": "Без *is* не обойтись: *is ringing*."
       },
       {
        "a": [
         "ring"
        ],
        "why": "*Listen!* — это происходит сейчас. Нужно *is ringing*."
       }
      ],
      "pick": {
       "0": "*Listen!* — верно. Это как раз подсказка: действие происходит сейчас."
      }
     }
    },
    {
     "s": "Mum usually drives to work, but this week she takes the train.",
     "bad": 9,
     "fix": [
      "is taking"
     ],
     "why": "*this week* — временно, не как обычно: *is taking*.",
     "wrong": [
      {
       "a": [
        "taking"
       ],
       "why": "Без *is* не обойтись: *is taking*."
      },
      {
       "a": [
        "take"
       ],
       "why": "*this week* — временно: нужно *is taking*."
      }
     ],
     "pick": {
      "2": "*drives* — верно: *usually*, так мама ездит обычно."
     },
     "retry": {
      "s": "Tom usually plays football after school, but this month he trains for a swimming competition.",
      "bad": 10,
      "fix": [
       "is training"
      ],
      "why": "*this month* — временно, не как обычно: *is training*.",
      "wrong": [
       {
        "a": [
         "training"
        ],
        "why": "Без *is* не обойтись: *is training*."
       },
       {
        "a": [
         "train"
        ],
        "why": "*this month* — временно: нужно *is training*."
       }
      ],
      "pick": {
       "2": "*plays* — верно: *usually*, так Том проводит время обычно."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Регулярность — Present Simple; сейчас и в эти дни — Present Continuous.",
   "items": [
    {
     "q": "Четыре подсказки ведут к одному времени, одна — к другому. Найди лишнюю.",
     "cards": [
      {
       "t": "every weekend",
       "why": "*every weekend* — о регулярности: Present Simple."
      },
      {
       "t": "on Mondays",
       "why": "*on Mondays* — о регулярности: Present Simple."
      },
      {
       "t": "usually",
       "why": "*usually* — о регулярности: Present Simple."
      },
      {
       "t": "at the moment",
       "ok": true,
       "why": "*at the moment* — «сейчас»: подсказка Present Continuous. Остальные — о регулярности, Present Simple."
      },
      {
       "t": "twice a week",
       "why": "*twice a week* — о регулярности: Present Simple."
      }
     ],
     "why": "every weekend, on Mondays, usually, twice a week — Simple; at the moment — Continuous.",
     "retry": {
      "q": "Четыре подсказки ведут к одному времени, одна — к другому. Найди лишнюю.",
      "cards": [
       {
        "t": "right now",
        "why": "*right now* — сейчас или в эти дни: Present Continuous."
       },
       {
        "t": "these days",
        "why": "*these days* — сейчас или в эти дни: Present Continuous."
       },
       {
        "t": "at present",
        "why": "*at present* — сейчас или в эти дни: Present Continuous."
       },
       {
        "t": "on Saturdays",
        "ok": true,
        "why": "*on Saturdays* — «по субботам», регулярно: подсказка Present Simple. Остальные — о том, что происходит сейчас или в эти дни."
       },
       {
        "t": "Look!",
        "why": "*Look!* — сейчас или в эти дни: Present Continuous."
       }
      ],
      "why": "right now, these days, at present, Look! — Continuous; on Saturdays — Simple."
     }
    }
   ]
  }
 ]
};
