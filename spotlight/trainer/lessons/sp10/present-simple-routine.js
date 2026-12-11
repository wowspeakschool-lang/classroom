/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-present-simple-routine",
 "grade": 10,
 "group": "10+",
 "module": "Module 1 · Strong ties",
 "topic": "Present Simple",
 "title": "Present Simple: распорядок дня и привычки",
 "video": "10+/10+/Tense overview (Present Simple, Past Simple, Present Perfect)/video1078674295.mp4",
 "memo": {
  "rule": "Что человек делает *регулярно* — каждый день, по выходным, раз в неделю — говорим в *Present Simple*.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Распорядок дня",
     "I {b:get up} at seven and {b:have} breakfast.\nЯ встаю в семь и завтракаю."
    ],
    [
     "Повторяется: раз в неделю, каждое лето",
     "We {b:visit} our grandparents {o:every summer}.\nМы навещаем бабушку и дедушку каждое лето."
    ],
    [
     "Привычки",
     "My sister {b:bites} her nails.\nМоя сестра грызёт ногти."
    ]
   ]
  },
  "tables": [
   {
    "title": "Слова-подсказки",
    "head": [
     "По-английски",
     "По-русски"
    ],
    "rows": [
     [
      "{o:every} day / morning / evening\n{o:every} week / month / summer / year",
      "каждый день / утро / вечер\nкаждую неделю / месяц / лето / год"
     ],
     [
      "{o:on} Mondays, {o:at} the weekend",
      "по понедельникам, по выходным"
     ],
     [
      "{o:once} a week, {o:twice} a month",
      "раз в неделю, дважды в месяц"
     ],
     [
      "always, usually, often, sometimes, never",
      "всегда, обычно, часто, иногда, никогда"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I am get up at seven.",
    "good": "I get up at seven.",
    "why": "В Present Simple *am / is / are* не нужны."
   },
   {
    "bad": "She go jogging every morning.",
    "good": "She goes jogging every morning.",
    "why": "she → глагол с *-s / -es*."
   },
   {
    "bad": "We are visiting our cousins every summer.",
    "good": "We visit our cousins every summer.",
    "why": "*every summer* — регулярно: Present Simple."
   }
  ],
  "remember": "Видишь *every …, on Mondays, at the weekend, once a week* — ставь Present Simple.",
  "note": "have → {o:has}, do → {o:does}, go → {o:goes} с he / she / it: She {b:has} breakfast at eight.",
  "examples": [
   {
    "en": "My brother goes jogging every morning.",
    "ru": "Мой брат бегает каждое утро."
   },
   {
    "en": "We have pizza every Friday night.",
    "ru": "Каждую пятницу вечером мы едим пиццу."
   },
   {
    "en": "Grandpa reads the newspaper after breakfast.",
    "ru": "Дедушка читает газету после завтрака."
   },
   {
    "en": "I see my cousins twice a year.",
    "ru": "Я вижусь с двоюродными братьями дважды в год."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "say": "Речь о том, что бывает регулярно. Выбери правильную форму.",
   "hint": "Present Simple: I / you / we / they + глагол; he / she / it + глагол-*s* (has, does, goes). Без am / is / are.",
   "items": [
    {
     "q": "Every morning Lily ___ her dog in the park.",
     "opts": [
      {
       "t": "walks",
       "ok": true,
       "why": "Каждое утро — регулярно: Present Simple. Lily — she: *walks*."
      },
      {
       "t": "is walk",
       "why": "*is / am / are* не нужен: в Present Simple просто глагол. Lily *walks*."
      },
      {
       "t": "walk",
       "why": "Lily — she: нужен *-s*: walks."
      }
     ],
     "retry": {
      "q": "Every evening my dad ___ the news on TV.",
      "opts": [
       {
        "t": "watches",
        "ok": true,
        "why": "Каждый вечер — регулярно: Present Simple. my dad — he: *watches*."
       },
       {
        "t": "is watch",
        "why": "*is / am / are* не нужен: в Present Simple просто глагол. My dad *watches*."
       },
       {
        "t": "watch",
        "why": "my dad — he: нужно *-es*: watches."
       }
      ]
     }
    },
    {
     "q": "My grandparents ___ to the seaside every summer.",
     "opts": [
      {
       "t": "go",
       "ok": true,
       "why": "Каждое лето — регулярно. my grandparents — they: *go*."
      },
      {
       "t": "goes",
       "why": "my grandparents — они (they): без окончания, *go*."
      },
      {
       "t": "are go",
       "why": "*are* не нужен: в Present Simple просто глагол. They *go*."
      }
     ],
     "retry": {
      "q": "We ___ pizza every Friday night.",
      "opts": [
       {
        "t": "have",
        "ok": true,
        "why": "Каждую пятницу — регулярно. we: *have*."
       },
       {
        "t": "has",
        "why": "*has* — только с he / she / it. С we — *have*."
       },
       {
        "t": "are have",
        "why": "*are* не нужен: в Present Simple просто глагол. We *have*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Слова-подсказки",
   "say": "Соедини русское выражение с английским.",
   "hint": "every — каждый; once — раз, twice — дважды; on + день недели; at the weekend.",
   "items": [
    {
     "pairs": [
      {
       "l": "каждое утро",
       "r": "every morning",
       "why": "every — «каждый»."
      },
      {
       "l": "по выходным",
       "r": "at the weekend",
       "why": "В британском английском — *at the weekend*."
      },
      {
       "l": "раз в неделю",
       "r": "once a week",
       "why": "once — «один раз»."
      },
      {
       "l": "дважды в год",
       "r": "twice a year",
       "why": "twice — «дважды»."
      },
      {
       "l": "по понедельникам",
       "r": "on Mondays",
       "why": "on + день недели во множественном числе — «по понедельникам»."
      },
      {
       "l": "каждый час",
       "r": "every hour",
       "why": "every — «каждый»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "каждый вечер",
        "r": "every evening",
        "why": "every — «каждый»."
       },
       {
        "l": "каждое лето",
        "r": "every summer",
        "why": "every — «каждый»."
       },
       {
        "l": "дважды в неделю",
        "r": "twice a week",
        "why": "twice — «дважды»."
       },
       {
        "l": "раз в месяц",
        "r": "once a month",
        "why": "once — «один раз»."
       },
       {
        "l": "по воскресеньям",
        "r": "on Sundays",
        "why": "on + день недели во множественном числе — «по воскресеньям»."
       },
       {
        "l": "каждый день",
        "r": "every day",
        "why": "every — «каждый»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Present Simple.",
   "hint": "Present Simple: I / you / we / they + глагол; he / she / it + глагол-*s* (has, does, goes). Без am / is / are.",
   "items": [
    {
     "q": "Tom ___ (get) up at seven o'clock every day.",
     "answers": [
      "gets"
     ],
     "why": "Каждый день — Present Simple. Tom — he: *gets* up.",
     "wrong": [
      {
       "a": [
        "get"
       ],
       "why": "Tom — he: нужен *-s*: gets."
      },
      {
       "a": [
        "is get",
        "is getting"
       ],
       "why": "Каждый день — регулярно: Present Simple без is. Tom *gets* up."
      }
     ],
     "other": "Нужен Present Simple: глагол или глагол + s/es.",
     "retry": {
      "q": "Anna ___ (catch) the school bus at eight every morning.",
      "answers": [
       "catches"
      ],
      "why": "Каждое утро — Present Simple. Anna — she, после -ch: *catches*.",
      "wrong": [
       {
        "a": [
         "catch"
        ],
        "why": "Anna — she: нужно окончание — catches."
       },
       {
        "a": [
         "catchs"
        ],
        "why": "После -ch пишем *-es*: catches."
       },
       {
        "a": [
         "is catching",
         "is catch"
        ],
        "why": "Каждое утро — регулярно: Present Simple без is. Anna *catches*."
       }
      ],
      "other": "Нужен Present Simple: глагол или глагол + s/es."
     }
    },
    {
     "q": "My friends and I ___ (meet) at the café every Saturday.",
     "answers": [
      "meet"
     ],
     "why": "Каждую субботу — Present Simple. My friends and I — we: *meet*.",
     "wrong": [
      {
       "a": [
        "meets"
       ],
       "why": "My friends and I — это we: без -s, *meet*."
      },
      {
       "a": [
        "are meeting",
        "are meet"
       ],
       "why": "Каждую субботу — регулярно: Present Simple. We *meet*."
      }
     ],
     "other": "Нужен Present Simple: глагол или глагол + s/es.",
     "retry": {
      "q": "My parents ___ (go) jogging every evening.",
      "answers": [
       "go"
      ],
      "why": "Каждый вечер — Present Simple. my parents — they: *go*.",
      "wrong": [
       {
        "a": [
         "goes"
        ],
        "why": "my parents — они (they): без окончания, *go*."
       },
       {
        "a": [
         "are going",
         "are go"
        ],
        "why": "Каждый вечер — регулярно: Present Simple. They *go*."
       }
      ],
      "other": "Нужен Present Simple: глагол или глагол + s/es."
     }
    },
    {
     "q": "Jack ___ (have) a shower after football practice.",
     "answers": [
      "has"
     ],
     "why": "he: have → *has*.",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "Jack — he: have превращается в *has*."
      },
      {
       "a": [
        "haves"
       ],
       "why": "У have особая форма: *has*."
      }
     ],
     "other": "Нужен Present Simple: глагол или глагол + s/es.",
     "retry": {
      "q": "Our cat ___ (have) a nap after lunch every day.",
      "answers": [
       "has"
      ],
      "why": "it: have → *has*.",
      "wrong": [
       {
        "a": [
         "have"
        ],
        "why": "our cat — it: have превращается в *has*."
       },
       {
        "a": [
         "haves"
        ],
        "why": "У have особая форма: *has*."
       }
      ],
      "other": "Нужен Present Simple: глагол или глагол + s/es."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Мой обычный день",
   "hint": "Present Simple: I / you / we / they + глагол; he / she / it + глагол-*s* (has, does, goes). Без am / is / are.",
   "items": [
    {
     "names": [
      "Daisy",
      "Sam"
     ],
     "scene": "Дейзи и Сэм сравнивают свои школьные будни.",
     "lines": [
      {
       "who": 0,
       "t": "What time do you get up on school days, Sam?"
      },
      {
       "who": 1,
       "t": "At half past six. I ___ breakfast and then I walk to school.",
       "opts": [
        {
         "t": "have",
         "ok": true,
         "why": "I — *have*."
        },
        {
         "t": "has",
         "why": "*has* — только с he / she / it. С I — *have*."
        },
        {
         "t": "am have",
         "why": "*is / am / are* не нужен: в Present Simple просто глагол. I *have*."
        }
       ]
      },
      {
       "who": 0,
       "t": "That's early! I get up at half past seven. My mum ___ me to school.",
       "opts": [
        {
         "t": "drives",
         "ok": true,
         "why": "my mum — she: *drives*."
        },
        {
         "t": "drive",
         "why": "my mum — she: нужен *-s*: drives."
        },
        {
         "t": "is drive",
         "why": "*is / am / are* не нужен: в Present Simple просто глагол. My mum *drives*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Lucky you! What do you do after school?"
      },
      {
       "who": 0,
       "t": "I ___ volleyball on Tuesdays and Thursdays.",
       "opts": [
        {
         "t": "play",
         "ok": true,
         "why": "I — без окончания: *play*."
        },
        {
         "t": "plays",
         "why": "С I окончание -s не нужно: play."
        },
        {
         "t": "am play",
         "why": "*is / am / are* не нужен: в Present Simple просто глагол. I *play*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool. My brother and I ___ our grandma every Wednesday.",
       "opts": [
        {
         "t": "visit",
         "ok": true,
         "why": "My brother and I — we: *visit*."
        },
        {
         "t": "visits",
         "why": "My brother and I — это we: без -s."
        },
        {
         "t": "are visit",
         "why": "*are* не нужен: в Present Simple просто глагол. We *visit*."
        }
       ]
      }
     ],
     "why": "Распорядок и регулярные дела — Present Simple. he / she → drives; I / we → have, play, visit.",
     "retry": {
      "names": [
       "Olivia",
       "Max"
      ],
      "scene": "Оливия и Макс рассказывают, как обычно проходят их выходные.",
      "lines": [
       {
        "who": 0,
        "t": "What do you usually do at the weekend, Max?"
       },
       {
        "who": 1,
        "t": "On Saturdays I ___ my dad in the garden.",
        "opts": [
         {
          "t": "help",
          "ok": true,
          "why": "I — без окончания: *help*."
         },
         {
          "t": "helps",
          "why": "С I окончание -s не нужно: help."
         },
         {
          "t": "am help",
          "why": "*is / am / are* не нужен: в Present Simple просто глагол. I *help*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And on Sundays?"
       },
       {
        "who": 1,
        "t": "We ___ lunch with my grandparents.",
        "opts": [
         {
          "t": "have",
          "ok": true,
          "why": "we — *have*."
         },
         {
          "t": "has",
          "why": "*has* — только с he / she / it. С we — *have*."
         },
         {
          "t": "are have",
          "why": "*are* не нужен: в Present Simple просто глагол. We *have*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Nice! My sister ___ her room every Sunday morning.",
        "opts": [
         {
          "t": "tidies",
          "ok": true,
          "why": "she, согласная + y → *tidies*."
         },
         {
          "t": "tidys",
          "why": "Перед y согласная — y меняется: *tidies*."
         },
         {
          "t": "tidy",
          "why": "my sister — she: нужно окончание — *tidies*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And you?"
       },
       {
        "who": 0,
        "t": "Me? I ___ late and read in bed!",
        "opts": [
         {
          "t": "get up",
          "ok": true,
          "why": "I — без окончания: *get up*."
         },
         {
          "t": "gets up",
          "why": "С I окончание -s не нужно: get up."
         },
         {
          "t": "am get up",
          "why": "*is / am / are* не нужен: в Present Simple просто глагол. I *get up*."
         }
        ]
       }
      ],
      "why": "Регулярные дела по выходным — Present Simple. she → tidies; I / we → help, have, get up."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Present Simple: I / you / we / they + глагол; he / she / it + глагол-*s* (has, does, goes). Без am / is / are. Слова-подсказки (every morning) — в конце или в начале.",
   "items": [
    {
     "ru": "Мой брат каждое утро бегает.",
     "words": [
      "my",
      "brother",
      "goes",
      "jogging",
      "every",
      "morning"
     ],
     "extra": [
      "is"
     ],
     "answer": "My brother goes jogging every morning.",
     "alt": [
      "Every morning my brother goes jogging."
     ],
     "why": "Каждое утро — регулярно: *goes* (he + -es).",
     "extraWhy": {
      "is": "*is / am / are* не нужен: в Present Simple просто глагол."
     },
     "wrong": [
      {
       "a": "My brother every morning goes jogging.",
       "why": "every morning ставим в конец или в самое начало: My brother goes jogging every morning."
      }
     ],
     "other": "Кто + глагол + остальное + every morning.",
     "retry": {
      "ru": "Мы навещаем бабушку и дедушку каждое лето.",
      "words": [
       "we",
       "visit",
       "our",
       "grandparents",
       "every",
       "summer"
      ],
      "extra": [
       "visits"
      ],
      "answer": "We visit our grandparents every summer.",
      "alt": [
       "Every summer we visit our grandparents."
      ],
      "why": "Каждое лето — регулярно: *visit* (we — без -s).",
      "extraWhy": {
       "visits": "С we окончание -s не нужно."
      },
      "wrong": [
       {
        "a": "We every summer visit our grandparents.",
        "why": "every summer ставим в конец или в самое начало."
       }
      ],
      "other": "Кто + глагол + остальное + every summer."
     }
    },
    {
     "ru": "Сара обычно делает уроки после ужина.",
     "words": [
      "Sarah",
      "usually",
      "does",
      "her",
      "homework",
      "after",
      "dinner"
     ],
     "extra": [
      "do"
     ],
     "answer": "Sarah usually does her homework after dinner.",
     "alt": [
      "Usually Sarah does her homework after dinner.",
      "After dinner Sarah usually does her homework."
     ],
     "why": "Привычный порядок дня: *usually does* (she: do → does).",
     "extraWhy": {
      "do": "Sarah — she: do → *does*."
     },
     "wrong": [
      {
       "a": "Sarah does usually her homework after dinner.",
       "why": "usually — перед глаголом: *usually does*."
      }
     ],
     "other": "Кто + usually + глагол + остальное.",
     "retry": {
      "ru": "Папа всегда пьёт кофе без сахара.",
      "words": [
       "Dad",
       "always",
       "drinks",
       "coffee",
       "without",
       "sugar"
      ],
      "extra": [
       "drink"
      ],
      "answer": "Dad always drinks coffee without sugar.",
      "why": "Привычка: *always drinks* (he + -s).",
      "extraWhy": {
       "drink": "Dad — he: нужен *-s*: drinks."
      },
      "wrong": [
       {
        "a": "Dad drinks always coffee without sugar.",
        "why": "always — перед глаголом: *always drinks*."
       }
      ],
      "other": "Кто + always + глагол + остальное."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Регулярно или нет?",
   "say": "Какие выражения говорят, что это бывает регулярно?",
   "hint": "Регулярно: every …, on + дни недели, at the weekend, once / twice a … .",
   "items": [
    {
     "cols": [
      "Регулярно (Present Simple)",
      "Не регулярно"
     ],
     "why": "every …, on Fridays, once / twice a … — повторяется. yesterday, right now, last … — один раз или сейчас.",
     "cards": [
      {
       "t": "every Friday",
       "c": 0,
       "why": "every — каждый раз: регулярно."
      },
      {
       "t": "twice a year",
       "c": 0,
       "why": "дважды в год — повторяется."
      },
      {
       "t": "on Sundays",
       "c": 0,
       "why": "по воскресеньям — повторяется."
      },
      {
       "t": "at the weekend",
       "c": 0,
       "why": "по выходным — повторяется."
      },
      {
       "t": "yesterday",
       "c": 1,
       "why": "вчера — один раз в прошлом."
      },
      {
       "t": "right now",
       "c": 1,
       "why": "прямо сейчас — не регулярно."
      },
      {
       "t": "last summer",
       "c": 1,
       "why": "прошлым летом — один раз."
      }
     ],
     "retry": {
      "cols": [
       "Регулярно (Present Simple)",
       "Не регулярно"
      ],
      "why": "every …, on Mondays, once / twice a … — повторяется. last night, now, two days ago — один раз или сейчас.",
      "cards": [
       {
        "t": "every evening",
        "c": 0,
        "why": "каждый вечер — регулярно."
       },
       {
        "t": "once a month",
        "c": 0,
        "why": "раз в месяц — повторяется."
       },
       {
        "t": "on Mondays",
        "c": 0,
        "why": "по понедельникам — повторяется."
       },
       {
        "t": "every summer",
        "c": 0,
        "why": "каждое лето — повторяется."
       },
       {
        "t": "last night",
        "c": 1,
        "why": "вчера вечером — один раз."
       },
       {
        "t": "now",
        "c": 1,
        "why": "сейчас — не регулярно."
       },
       {
        "t": "two days ago",
        "c": 1,
        "why": "два дня назад — один раз."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что они делают регулярно?",
   "hint": "Ищи глаголы рядом со словами every, often, on Saturdays, twice a week, never.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые рассказывают, что Роб делает регулярно.",
     "text": "My cousin Rob is a swimmer. He trains every morning before school. On Saturdays he usually has a competition. He eats pasta twice a week and never drinks cola. Today he is ill, so he is at home.",
     "ok": [
      7,
      16,
      20,
      27
     ],
     "notes": {
      "7": "Верно: тренируется каждое утро — регулярно.",
      "16": "Верно: соревнования обычно по субботам — регулярно.",
      "20": "Верно: ест пасту дважды в неделю — регулярно.",
      "27": "Верно: never drinks — привычка (никогда не пьёт).",
      "3": "is a swimmer — кто он такой, а не действие, которое он повторяет.",
      "31": "Today he is ill — только сегодня, не регулярно.",
      "35": "Сегодня дома — разовая ситуация."
     },
     "why": "Регулярно: trains (every morning), has (on Saturdays), eats (twice a week), never drinks. «is» — кто он и что сегодня.",
     "retry": {
      "task": "Нажми на все глаголы, которые рассказывают, что Кейт делает регулярно.",
      "text": "My aunt Kate is a nurse. She starts work at seven every day. She often works at night too. At the weekend she relaxes and reads detective stories. This week she is on holiday in Spain.",
      "ok": [
       7,
       15,
       23,
       25
      ],
      "notes": {
       "7": "Верно: начинает работу в семь каждый день.",
       "15": "Верно: often works — часто, повторяется.",
       "23": "Верно: по выходным отдыхает — регулярно.",
       "25": "Верно: по выходным читает детективы — регулярно.",
       "3": "is a nurse — кто она такая, а не повторяющееся действие.",
       "31": "This week — только на этой неделе, не регулярно."
      },
      "why": "Регулярно: starts (every day), works (often), relaxes и reads (at the weekend). «is» — кто она и что на этой неделе."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи про другого",
   "say": "Перепиши, начиная так, как указано.",
   "hint": "Present Simple: I / you / we / they + глагол; he / she / it + глагол-*s* (has, does, goes). Без am / is / are.",
   "items": [
    {
     "src": "I get up at seven and have a shower.",
     "task": "Расскажи про Тома: Tom …",
     "answers": [
      "Tom gets up at seven and has a shower."
     ],
     "why": "Tom — he: *gets* up, *has* a shower.",
     "wrong": [
      {
       "a": [
        "Tom get up at seven and have a shower."
       ],
       "why": "Tom — he: *gets* up, *has*."
      },
      {
       "a": [
        "Tom gets up at seven and have a shower."
       ],
       "why": "Второй глагол тоже меняется: have → *has*."
      },
      {
       "a": [
        "Tom get up at seven and has a shower."
       ],
       "why": "Первый глагол тоже с -s: *gets* up."
      }
     ],
     "other": "he / she — глагол с -s / -es; have → has, do → does.",
     "retry": {
      "src": "I brush my teeth and go to bed at ten.",
      "task": "Расскажи про Лизу: Lisa …",
      "answers": [
       "Lisa brushes her teeth and goes to bed at ten."
      ],
      "why": "Lisa — she: *brushes* her teeth, *goes* to bed.",
      "wrong": [
       {
        "a": [
         "Lisa brush her teeth and go to bed at ten."
        ],
        "why": "Lisa — she: *brushes*, *goes*."
       },
       {
        "a": [
         "Lisa brushes her teeth and go to bed at ten."
        ],
        "why": "Второй глагол тоже с окончанием: *goes*."
       },
       {
        "a": [
         "Lisa brushes my teeth and goes to bed at ten."
        ],
        "why": "Это про Лизу: *her* teeth."
       }
      ],
      "other": "he / she — глагол с -s / -es; have → has, do → does."
     }
    },
    {
     "src": "We watch a film every Friday evening.",
     "task": "Начни так: My dad …",
     "answers": [
      "My dad watches a film every Friday evening."
     ],
     "why": "my dad — he, после -ch: *watches*.",
     "wrong": [
      {
       "a": [
        "My dad watch a film every Friday evening."
       ],
       "why": "my dad — he: нужно *-es*: watches."
      },
      {
       "a": [
        "My dad watchs a film every Friday evening."
       ],
       "why": "После -ch пишем *-es*: watches."
      }
     ],
     "other": "he / she — глагол с -s / -es; have → has, do → does.",
     "retry": {
      "src": "My friends do yoga twice a week.",
      "task": "Начни так: My mum …",
      "answers": [
       "My mum does yoga twice a week."
      ],
      "why": "my mum — she: do → *does*.",
      "wrong": [
       {
        "a": [
         "My mum do yoga twice a week."
        ],
        "why": "my mum — she: do → *does*."
       },
       {
        "a": [
         "My mum dos yoga twice a week."
        ],
        "why": "После -o пишем *-es*: does."
       }
      ],
      "other": "he / she — глагол с -s / -es; have → has, do → does."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "Present Simple: I / you / we / they + глагол; he / she / it + глагол-*s* (has, does, goes). Без am / is / are.",
   "items": [
    {
     "s": "My little sister bite her nails when she's nervous.",
     "bad": 3,
     "fix": [
      "bites"
     ],
     "why": "Привычка — Present Simple; my little sister — she: *bites*.",
     "wrong": [
      {
       "a": [
        "biting",
        "bit"
       ],
       "why": "Привычка — Present Simple: *bites*."
      }
     ],
     "pick": {
      "8": "nervous — всё верно, ошибка в глаголе."
     },
     "retry": {
      "s": "Grandpa walk the dog every morning.",
      "bad": 1,
      "fix": [
       "walks"
      ],
      "why": "Каждое утро — Present Simple; Grandpa — he: *walks*.",
      "wrong": [
       {
        "a": [
         "walking",
         "walked"
        ],
        "why": "Каждое утро — регулярно: Present Simple, *walks*."
       }
      ],
      "pick": {
       "4": "every morning — верно, ошибка в глаголе."
      }
     }
    },
    {
     "s": "We goes swimming once a week.",
     "bad": 1,
     "fix": [
      "go"
     ],
     "why": "we — без окончания: *go*.",
     "wrong": [
      {
       "a": [
        "gos"
       ],
       "why": "С we окончание не нужно вообще: *go*."
      }
     ],
     "pick": {
      "3": "once a week — верно, ошибка в глаголе."
     },
     "retry": {
      "s": "My parents gets up at six every day.",
      "bad": 2,
      "fix": [
       "get"
      ],
      "why": "my parents — они (they): без -s, *get* up.",
      "wrong": [
       {
        "a": [
         "getting"
        ],
        "why": "Present Simple: просто *get* up."
       }
      ],
      "pick": {
       "6": "every day — верно, ошибка в глаголе."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "say": "Прочитай рассказ и проверь утверждения.",
   "hint": "Смотри на слова-подсказки: every day, usually, twice a week, never, on rainy days.",
   "items": [
    {
     "q": "*Jake:* «I get up at seven every day. I usually walk to school, but on rainy days my dad drives me. After school I play football twice a week. I never go to bed after ten.»",
     "rows": [
      {
       "s": "Jake gets up at seven every day.",
       "ok": true,
       "why": "I get up at seven *every day* — да.",
       "brief": "Да, каждый день в семь."
      },
      {
       "s": "Jake's dad drives him to school every day.",
       "ok": false,
       "why": "Папа возит его только *on rainy days* — в дождливые дни.",
       "brief": "Только в дождь."
      },
      {
       "s": "Jake plays football twice a week.",
       "ok": true,
       "why": "I play football *twice a week* — да.",
       "brief": "Да, дважды в неделю."
      },
      {
       "s": "Jake usually goes to bed after ten.",
       "ok": false,
       "why": "I *never* go to bed after ten — он никогда не ложится позже десяти.",
       "brief": "Никогда не позже десяти."
      },
      {
       "s": "Jake usually walks to school.",
       "ok": true,
       "why": "I *usually* walk to school — да.",
       "brief": "Да, обычно пешком."
      }
     ],
     "why": "Present Simple + слова-подсказки показывают, что и как часто человек делает.",
     "retry": {
      "q": "*Amy:* «My mum works at a hospital, so she leaves home very early. My dad takes me to school. On Wednesdays I have a piano lesson. At the weekend we often go cycling.»",
      "rows": [
       {
        "s": "Amy's mum leaves home late.",
        "ok": false,
        "why": "she leaves home *very early* — очень рано.",
        "brief": "Нет, очень рано."
       },
       {
        "s": "Amy's dad takes her to school.",
        "ok": true,
        "why": "My dad takes me to school — да.",
        "brief": "Да, папа."
       },
       {
        "s": "Amy has a piano lesson every day.",
        "ok": false,
        "why": "Урок только *on Wednesdays* — по средам.",
        "brief": "Только по средам."
       },
       {
        "s": "Amy's family often goes cycling at the weekend.",
        "ok": true,
        "why": "At the weekend we *often* go cycling — да.",
        "brief": "Да, часто по выходным."
       },
       {
        "s": "Amy's mum works at a hospital.",
        "ok": true,
        "why": "My mum works at a hospital — да.",
        "brief": "Да, в больнице."
       }
      ],
      "why": "Present Simple + слова-подсказки показывают, что и как часто человек делает."
     }
    }
   ]
  }
 ]
};
