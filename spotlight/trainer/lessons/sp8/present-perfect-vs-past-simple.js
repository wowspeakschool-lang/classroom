/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-present-perfect-vs-past-simple",
 "grade": 8,
 "group": "10+",
 "module": "Module 2 · Food & Shopping",
 "topic": "Present Perfect vs Past Simple",
 "title": "Present Perfect vs Past Simple: когда и до сих пор ли",
 "memo": {
  "rule": "Сказано, *когда* именно, или всё уже *закончилось* → {b:Past Simple}. Время не сказано или всё длится *до сих пор* → {g:Present Perfect}.",
  "table": {
   "head": [
    "",
    "{b:Past Simple}",
    "{g:Present Perfect}"
   ],
   "rows": [
    [
     "*когда?*",
     "время названо\nChris {b:went} jogging yesterday.\nКрис вчера бегал.",
     "время не сказано\nThey {g:have bought} a new car.\nОни купили новую машину."
    ],
    [
     "*до сих пор?*",
     "началось и закончилось\nLeo {b:lived} in Paris for two years.\nЛео два года жил в Париже (теперь нет).",
     "началось и длится\nShe {g:has lived} here for ten years.\nОна живёт здесь десять лет."
    ]
   ]
  },
  "tables": [
   {
    "title": "Слова-подсказки",
    "head": [
     "{b:Past Simple}",
     "{g:Present Perfect}"
    ],
    "rows": [
     [
      "yesterday, last week,\nlast Saturday",
      "ever, never, just"
     ],
     [
      "two days ago, in 2019",
      "already, yet"
     ],
     [
      "When…?",
      "since + начало (до сих пор)"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I have bought it yesterday.",
    "good": "I bought it yesterday.",
    "why": "Есть yesterday — время названо → *Past Simple*."
   },
   {
    "bad": "When have you bought it?",
    "good": "When did you buy it?",
    "why": "Вопрос *When…?* — всегда Past Simple."
   },
   {
    "bad": "We have lived in London for two years, then we moved.",
    "good": "We lived in London for two years, then we moved.",
    "why": "Там уже не живём — закончилось → *Past Simple*."
   }
  ],
  "remember": "{b:When…?} и названное время (yesterday, … ago, last …, in 2020) → *только* {b:Past Simple}.",
  "note": "Часто так: новость — в Present Perfect, подробности — в Past Simple: I've bought a new phone! I bought it yesterday.",
  "examples": [
   {
    "en": "I've bought a new cookbook. I bought it at the market yesterday.",
    "ru": "Я купил новую кулинарную книгу. Я купил её вчера на рынке."
   },
   {
    "en": "We went to a Chinese restaurant last Saturday.",
    "ru": "В прошлую субботу мы ходили в китайский ресторан."
   },
   {
    "en": "Have you ever tried sushi? — Yes, I tried it two years ago.",
    "ru": "Ты когда-нибудь пробовал суши? — Да, я пробовал их два года назад."
   },
   {
    "en": "My aunt has had her café for six years.",
    "ru": "У моей тёти кафе уже шесть лет."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Past Simple или Present Perfect?",
   "hint": "Время названо (yesterday, last…, ago), вопрос When…? или всё закончилось → Past Simple. Длится до сих пор (since, for … и сейчас) → Present Perfect.",
   "items": [
    {
     "q": "I ___ a new phone yesterday.",
     "opts": [
      {
       "t": "bought",
       "ok": true,
       "why": "Есть yesterday — время названо → Past Simple: *bought*."
      },
      {
       "t": "have bought",
       "why": "С yesterday Present Perfect не бывает: время названо → *bought*."
      },
      {
       "t": "buy",
       "why": "buy — настоящее время. А это было вчера → *bought*."
      }
     ],
     "retry": {
      "q": "We ___ pizza last night.",
      "opts": [
       {
        "t": "had",
        "ok": true,
        "why": "Есть last night — время названо → Past Simple: *had*."
       },
       {
        "t": "have had",
        "why": "С last night Present Perfect не бывает: время названо → *had*."
       },
       {
        "t": "have",
        "why": "have — настоящее время. А это было вчера вечером → *had*."
       }
      ]
     }
    },
    {
     "q": "Sarah ___ in this town since 2018.",
     "opts": [
      {
       "t": "has lived",
       "ok": true,
       "why": "С 2018 года и до сих пор → Present Perfect: *has lived*."
      },
      {
       "t": "lived",
       "why": "lived — всё закончилось, она там больше не живёт. А since 2018 — «и до сих пор» → *has lived*."
      },
      {
       "t": "lives",
       "why": "По-русски «живёт с 2018», но по-английски с since нужно *has lived*."
      }
     ],
     "retry": {
      "q": "I ___ my best friend for six years.",
      "opts": [
       {
        "t": "have known",
        "ok": true,
        "why": "Дружим шесть лет и до сих пор → *have known*."
       },
       {
        "t": "knew",
        "why": "knew — всё в прошлом, уже не знакомы. А мы дружим до сих пор → *have known*."
       },
       {
        "t": "know",
        "why": "По-русски «знаю шесть лет», но по-английски нужно *have known*."
       }
      ]
     }
    },
    {
     "q": "When ___ the tickets?",
     "opts": [
      {
       "t": "did you buy",
       "ok": true,
       "why": "Вопрос When…? — всегда Past Simple: *did you buy*."
      },
      {
       "t": "have you bought",
       "why": "С When…? Present Perfect не бывает: *When did you buy*…?"
      },
      {
       "t": "you bought",
       "why": "В вопросе нужен did: *When did you buy*…?"
      }
     ],
     "retry": {
      "q": "When ___ to the new café?",
      "opts": [
       {
        "t": "did they go",
        "ok": true,
        "why": "Вопрос When…? — всегда Past Simple: *did they go*."
       },
       {
        "t": "have they gone",
        "why": "С When…? Present Perfect не бывает: *When did they go*…?"
       },
       {
        "t": "they went",
        "why": "В вопросе нужен did: *When did they go*…?"
       }
      ]
     }
    },
    {
     "q": "My grandparents ___ in Spain for five years, but now they live in Moscow.",
     "opts": [
      {
       "t": "lived",
       "ok": true,
       "why": "В Испании они больше не живут — закончилось → *lived*."
      },
      {
       "t": "have lived",
       "why": "Present Perfect — если живут там до сих пор. Но now they live in Moscow → закончилось: *lived*."
      },
      {
       "t": "live",
       "why": "live — «живут сейчас». Но сейчас они в Москве → *lived*."
      }
     ],
     "retry": {
      "q": "Mr Brown ___ at our school for ten years. He left in 2020.",
      "opts": [
       {
        "t": "worked",
        "ok": true,
        "why": "Он ушёл в 2020 году — закончилось → *worked*."
       },
       {
        "t": "has worked",
        "why": "Present Perfect — если работает до сих пор. Но he left in 2020 → закончилось: *worked*."
       },
       {
        "t": "works",
        "why": "works — «работает сейчас». Но он ушёл → *worked*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какое время подсказывает слово?",
   "say": "Разложи слова по столбикам.",
   "hint": "Названо время в прошлом (yesterday, ago, last…, in 2019) или When…? → Past Simple. ever, never, just, already, yet, since → Present Perfect.",
   "items": [
    {
     "cols": [
      "Past Simple",
      "Present Perfect"
     ],
     "why": "yesterday, last summer, two days ago, in 2019 — время названо → Past Simple. never, just, yet, since Monday → Present Perfect.",
     "cards": [
      {
       "t": "yesterday",
       "c": 0,
       "why": "*yesterday* — время названо → Past Simple."
      },
      {
       "t": "never",
       "c": 1,
       "why": "*never* — опыт за всю жизнь → Present Perfect."
      },
      {
       "t": "last summer",
       "c": 0,
       "why": "*last summer* — время названо → Past Simple."
      },
      {
       "t": "just",
       "c": 1,
       "why": "*just* — «только что» → Present Perfect."
      },
      {
       "t": "two days ago",
       "c": 0,
       "why": "*ago* — «назад», время названо → Past Simple."
      },
      {
       "t": "yet",
       "c": 1,
       "why": "*yet* — «уже? / ещё не» → Present Perfect."
      },
      {
       "t": "in 2019",
       "c": 0,
       "why": "*in 2019* — время названо → Past Simple."
      },
      {
       "t": "since Monday",
       "c": 1,
       "why": "*since* — «с понедельника и до сих пор» → Present Perfect."
      }
     ],
     "retry": {
      "cols": [
       "Past Simple",
       "Present Perfect"
      ],
      "why": "last night, an hour ago, When…?, in 2015 → Past Simple. already, ever, since 2020 → Present Perfect.",
      "cards": [
       {
        "t": "last night",
        "c": 0,
        "why": "*last night* — время названо → Past Simple."
       },
       {
        "t": "already",
        "c": 1,
        "why": "*already* — «уже» → Present Perfect."
       },
       {
        "t": "an hour ago",
        "c": 0,
        "why": "*ago* — «назад», время названо → Past Simple."
       },
       {
        "t": "ever",
        "c": 1,
        "why": "*ever* — «когда-нибудь» → Present Perfect."
       },
       {
        "t": "When…?",
        "c": 0,
        "why": "Вопрос *When…?* — всегда Past Simple."
       },
       {
        "t": "since 2020",
        "c": 1,
        "why": "*since 2020* — «с 2020 и до сих пор» → Present Perfect."
       },
       {
        "t": "in 2015",
        "c": 0,
        "why": "*in 2015* — время названо → Past Simple."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новые кроссовки",
   "hint": "Время названо (on Saturday, in 2019) или вопрос When…? → Past Simple. Длится до сих пор (for years) или never → Present Perfect.",
   "items": [
    {
     "names": [
      "Lily",
      "Mark"
     ],
     "scene": "Лили замечает у Марка новые кроссовки.",
     "lines": [
      {
       "who": 0,
       "t": "Nice trainers! Are they new?"
      },
      {
       "who": 1,
       "t": "Yes, I ___ them on Saturday.",
       "opts": [
        {
         "t": "bought",
         "ok": true,
         "why": "on Saturday — время названо → *bought*."
        },
        {
         "t": "have bought",
         "why": "С on Saturday Present Perfect не бывает: время названо → *bought*."
        }
       ]
      },
      {
       "who": 0,
       "t": "At the sports shop near the bakery? I ___ never shopped there.",
       "opts": [
        {
         "t": "have",
         "ok": true,
         "why": "never — опыт за всю жизнь → *have never shopped*."
        },
        {
         "t": "did",
         "why": "did never shopped не бывает. Опыт за всю жизнь → *have never shopped*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Really? It ___ there for years! It's very popular.",
       "opts": [
        {
         "t": "has been",
         "ok": true,
         "why": "Магазин там до сих пор → *has been*."
        },
        {
         "t": "was",
         "why": "was — значит, магазина там уже нет. А он есть → *has been*."
        }
       ]
      },
      {
       "who": 0,
       "t": "When ___ it open?",
       "opts": [
        {
         "t": "did",
         "ok": true,
         "why": "Вопрос When…? → Past Simple: *When did it open?*"
        },
        {
         "t": "has",
         "why": "С When…? Present Perfect не бывает: *When did it open?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "I think it ___ in 2019.",
       "opts": [
        {
         "t": "opened",
         "ok": true,
         "why": "in 2019 — время названо → *opened*."
        },
        {
         "t": "has opened",
         "why": "С in 2019 Present Perfect не бывает → *opened*."
        }
       ]
      }
     ],
     "why": "on Saturday, When…?, in 2019 → Past Simple; never, for years (и до сих пор) → Present Perfect.",
     "retry": {
      "names": [
       "Kate",
       "Tom"
      ],
      "scene": "Кейт пробует суп, который сварил Том.",
      "lines": [
       {
        "who": 0,
        "t": "Mmm, this soup is delicious! ___ you made it before?",
        "opts": [
         {
          "t": "Have",
          "ok": true,
          "why": "Время не названо, «когда-нибудь раньше» → *Have you made*…?"
         },
         {
          "t": "Did",
          "why": "did + made не бывает, и время не названо → *Have you made*…?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I ___ it last week for my grandma.",
        "opts": [
         {
          "t": "made",
          "ok": true,
          "why": "last week — время названо → *made*."
         },
         {
          "t": "have made",
          "why": "С last week Present Perfect не бывает → *made*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Who taught you to cook?"
       },
       {
        "who": 1,
        "t": "My dad. He ___ a chef since 2005.",
        "opts": [
         {
          "t": "has been",
          "ok": true,
          "why": "since 2005 — с 2005 и до сих пор → *has been*."
         },
         {
          "t": "was",
          "why": "was — уже не повар. А since — «и до сих пор» → *has been*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! When ___ you start cooking?",
        "opts": [
         {
          "t": "did",
          "ok": true,
          "why": "Вопрос When…? → Past Simple: *When did you start*…?"
         },
         {
          "t": "have",
          "why": "С When…? Present Perfect не бывает: *When did you start*…?"
         }
        ]
       },
       {
        "who": 1,
        "t": "I ___ when I was ten.",
        "opts": [
         {
          "t": "started",
          "ok": true,
          "why": "when I was ten — время названо → *started*."
         },
         {
          "t": "have started",
          "why": "when I was ten — время названо, Present Perfect не бывает → *started*."
         }
        ]
       }
      ],
      "why": "last week, When…?, when I was ten → Past Simple; before (когда-нибудь раньше), since 2005 → Present Perfect."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в нужном времени",
   "say": "В скобках — глагол. Present Perfect можно писать полностью или сокращённо (has lived / 's lived).",
   "hint": "Время названо (ago, last…), вопрос When…? или всё закончилось → Past Simple. since / for «и до сих пор» → Present Perfect.",
   "items": [
    {
     "q": "We ___ (go) to the market two days ago.",
     "answers": [
      "went"
     ],
     "why": "two days ago — время названо → Past Simple: *went*.",
     "wrong": [
      {
       "a": [
        "have gone",
        "have been"
       ],
       "why": "С ago Present Perfect не бывает → *went*."
      },
      {
       "a": [
        "goed",
        "go"
       ],
       "why": "go — неправильный глагол: go – *went* – gone."
      }
     ],
     "other": "Нужна вторая форма глагола go.",
     "retry": {
      "q": "Ann ___ (make) pancakes last Sunday.",
      "answers": [
       "made"
      ],
      "why": "last Sunday — время названо → Past Simple: *made*.",
      "wrong": [
       {
        "a": [
         "has made"
        ],
        "why": "С last Sunday Present Perfect не бывает → *made*."
       },
       {
        "a": [
         "maked",
         "makes"
        ],
        "why": "make — неправильный глагол: make – *made* – made."
       }
      ],
      "other": "Нужна вторая форма глагола make."
     }
    },
    {
     "q": "My cousin ___ (live) in Kazan since 2016.",
     "answers": [
      "has lived",
      "'s lived"
     ],
     "why": "С 2016 года и до сих пор → Present Perfect: *has lived*.",
     "wrong": [
      {
       "a": [
        "lived"
       ],
       "why": "lived — уже не живёт там. А since 2016 — «и до сих пор» → *has lived*."
      },
      {
       "a": [
        "lives"
       ],
       "why": "По-русски «живёт с 2016», но с since нужно *has lived*."
      },
      {
       "a": [
        "have lived"
       ],
       "why": "My cousin — he/she → *has*."
      }
     ],
     "other": "Нужно has + третья форма live.",
     "retry": {
      "q": "They ___ (have) their dog for eight years.",
      "answers": [
       "have had",
       "'ve had"
      ],
      "why": "Собака у них восемь лет и до сих пор → *have had*.",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "had — собаки у них уже нет. А они живут с ней до сих пор → *have had*."
       },
       {
        "a": [
         "have"
        ],
        "why": "По-русски «у них собака восемь лет», но с for «и до сих пор» нужно *have had*."
       }
      ],
      "other": "Нужно have + третья форма have."
     }
    },
    {
     "q": "When ___ (you / start) learning English?",
     "answers": [
      "did you start"
     ],
     "why": "Вопрос When…? → Past Simple: *did you start*.",
     "wrong": [
      {
       "a": [
        "have you started"
       ],
       "why": "С When…? Present Perfect не бывает → *did you start*."
      },
      {
       "a": [
        "you started",
        "did you started"
       ],
       "why": "Вопрос: did + you + начальная форма — *did you start*."
      }
     ],
     "other": "Порядок: did + you + start.",
     "retry": {
      "q": "When ___ (she / buy) her bike?",
      "answers": [
       "did she buy"
      ],
      "why": "Вопрос When…? → Past Simple: *did she buy*.",
      "wrong": [
       {
        "a": [
         "has she bought"
        ],
        "why": "С When…? Present Perfect не бывает → *did she buy*."
       },
       {
        "a": [
         "she bought",
         "did she bought"
        ],
        "why": "Вопрос: did + she + начальная форма — *did she buy*."
       }
      ],
      "other": "Порядок: did + she + buy."
     }
    },
    {
     "q": "My dad ___ (work) in a supermarket for two years when he was a student.",
     "answers": [
      "worked"
     ],
     "why": "Это было, когда он был студентом, — давно закончилось → *worked*.",
     "wrong": [
      {
       "a": [
        "has worked"
       ],
       "why": "Present Perfect — если работает там до сих пор. Но это было, когда он был студентом → *worked*."
      },
      {
       "a": [
        "works"
       ],
       "why": "works — «работает сейчас». А это было давно → *worked*."
      }
     ],
     "other": "Нужна форма Past Simple.",
     "retry": {
      "q": "Grandma ___ (be) a teacher for thirty years. Now she doesn't work.",
      "answers": [
       "was"
      ],
      "why": "Сейчас она не работает — закончилось → *was*.",
      "wrong": [
       {
        "a": [
         "has been"
        ],
        "why": "Present Perfect — если она учитель до сих пор. Но now she doesn't work → *was*."
       },
       {
        "a": [
         "is"
        ],
        "why": "is — «сейчас». Но сейчас она не работает → *was*."
       },
       {
        "a": [
         "were"
        ],
        "why": "Grandma — she → *was*."
       }
      ],
      "other": "Нужна форма Past Simple от be."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди Past Simple",
   "hint": "Past Simple — один глагол во второй форме (made, took). Если перед глаголом стоит has/have — это Present Perfect.",
   "items": [
    {
     "task": "Нажми на все глаголы в Past Simple (их 3).",
     "text": "My mum has had her bakery since 2012. Last week she made a huge wedding cake. She has never baked such a big cake before! The bride loved it and took lots of photos. Mum has already received three new orders.",
     "ok": [
      11,
      27,
      30
     ],
     "notes": {
      "3": "*has had* — Present Perfect: пекарня у мамы до сих пор.",
      "19": "*has never baked* — перед baked стоит has: это Present Perfect (опыт).",
      "37": "*has already received* — перед received стоит has: это Present Perfect."
     },
     "why": "Past Simple: made, loved, took — всё было на прошлой неделе. has had, has never baked, has already received — Present Perfect.",
     "retry": {
      "task": "Нажми на все глаголы в Past Simple (их 3).",
      "text": "Ben has worked at the café for a year. Yesterday he served a famous singer! She ordered a salad and left a big tip. Ben has never seen so many fans at the café. He has told all his friends about it.",
      "ok": [
       11,
       16,
       20
      ],
      "notes": {
       "2": "*has worked* — Present Perfect: работает там до сих пор.",
       "27": "*has never seen* — Present Perfect (опыт): перед seen стоит has.",
       "36": "*has told* — перед told стоит has: это Present Perfect."
      },
      "why": "Past Simple: served, ordered, left — всё было вчера. has worked, has never seen, has told — Present Perfect."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши предложение",
   "hint": "Время названо или вопрос When…? → Past Simple (did + начальная форма в вопросе). Длится до сих пор → have/has + V3 + since.",
   "items": [
    {
     "src": "I have bought a new phone. (yesterday)",
     "task": "Добавь слово из скобок в конец. Что изменится?",
     "answers": [
      "I bought a new phone yesterday."
     ],
     "why": "С yesterday — Past Simple: *I bought* … yesterday.",
     "wrong": [
      {
       "a": [
        "I have bought a new phone yesterday."
       ],
       "why": "С yesterday Present Perfect не бывает → *I bought*."
      }
     ],
     "other": "Поменяй have bought на Past Simple и добавь yesterday.",
     "retry": {
      "src": "She has cooked dinner. (an hour ago)",
      "task": "Добавь слова из скобок в конец. Что изменится?",
      "answers": [
       "She cooked dinner an hour ago."
      ],
      "why": "С ago — Past Simple: *She cooked* … an hour ago.",
      "wrong": [
       {
        "a": [
         "She has cooked dinner an hour ago."
        ],
        "why": "С ago Present Perfect не бывает → *She cooked*."
       }
      ],
      "other": "Поменяй has cooked на Past Simple и добавь an hour ago."
     }
    },
    {
     "src": "Tom has opened a new café. Спроси, когда (When). Используй he и it.",
     "task": "Начни с When.",
     "answers": [
      "When did he open it?"
     ],
     "why": "When…? → Past Simple: *When did he open it?*",
     "wrong": [
      {
       "a": [
        "When has he opened it?"
       ],
       "why": "С When…? Present Perfect не бывает → *When did he open it?*"
      },
      {
       "a": [
        "When did he opened it?"
       ],
       "why": "После did — начальная форма: *open*."
      }
     ],
     "other": "When + did + he + open + it?",
     "retry": {
      "src": "Mum has baked a cake. Спроси, когда (When). Используй she и it.",
      "task": "Начни с When.",
      "answers": [
       "When did she bake it?"
      ],
      "why": "When…? → Past Simple: *When did she bake it?*",
      "wrong": [
       {
        "a": [
         "When has she baked it?"
        ],
        "why": "С When…? Present Perfect не бывает → *When did she bake it?*"
       },
       {
        "a": [
         "When did she baked it?"
        ],
        "why": "После did — начальная форма: *bake*."
       }
      ],
      "other": "When + did + she + bake + it?"
     }
    },
    {
     "src": "I met Kate in 2019. We are still friends. (know / since)",
     "task": "Одно предложение: глагол know и since.",
     "answers": [
      "I have known Kate since 2019.",
      "I've known Kate since 2019."
     ],
     "why": "Знакомы с 2019 и до сих пор → *have known* + since 2019.",
     "wrong": [
      {
       "a": [
        "I knew Kate since 2019."
       ],
       "why": "knew — всё в прошлом. А мы дружим до сих пор → *have known*."
      },
      {
       "a": [
        "I know Kate since 2019."
       ],
       "why": "По-русски «знаю с 2019», но с since нужно *have known*."
      }
     ],
     "other": "Начни с I've known Kate…",
     "retry": {
      "src": "We moved to this flat in 2021. We still live here. (live / since)",
      "task": "Одно предложение: глагол live и since.",
      "answers": [
       "We have lived in this flat since 2021.",
       "We've lived in this flat since 2021.",
       "We have lived here since 2021.",
       "We've lived here since 2021."
      ],
      "why": "Живём с 2021 и до сих пор → *have lived* + since 2021.",
      "wrong": [
       {
        "a": [
         "We lived in this flat since 2021.",
         "We lived here since 2021."
        ],
        "why": "lived — уже не живём. А мы живём здесь до сих пор → *have lived*."
       },
       {
        "a": [
         "We live in this flat since 2021.",
         "We live here since 2021."
        ],
        "why": "По-русски «живём с 2021», но с since нужно *have lived*."
       }
      ],
      "other": "Начни с We've lived in this flat…"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "yesterday, ago, last…, When…? → только Past Simple. Длится до сих пор (since) → Present Perfect. Закончилось → Past Simple.",
   "items": [
    {
     "q": "Правильно ли выбрано время?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Время названо или When…? → Past Simple; до сих пор → Present Perfect.",
     "rows": [
      {
       "s": "I have seen this film last week.",
       "ok": false,
       "why": "Есть last week → Past Simple: I *saw* this film last week.",
       "brief": "Нужно saw."
      },
      {
       "s": "We have had this fridge since 2017.",
       "ok": true,
       "why": "Холодильник у нас с 2017 и до сих пор → Present Perfect. Всё верно.",
       "brief": "since → Present Perfect."
      },
      {
       "s": "When have you arrived?",
       "ok": false,
       "why": "When…? → Past Simple: When *did you arrive*?",
       "brief": "Нужно did you arrive."
      },
      {
       "s": "Mum went to the supermarket an hour ago.",
       "ok": true,
       "why": "Есть ago → Past Simple. Всё верно.",
       "brief": "ago → Past Simple."
      },
      {
       "s": "Have you ever eaten Thai food?",
       "ok": true,
       "why": "Опыт, время не названо → Present Perfect. Всё верно.",
       "brief": "ever → Present Perfect."
      },
      {
       "s": "My uncle has worked in Paris for a year, but then he came back.",
       "ok": false,
       "why": "Он уже вернулся — закончилось → My uncle *worked* in Paris for a year.",
       "brief": "Нужно worked."
      }
     ],
     "retry": {
      "q": "Правильно ли выбрано время?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Время названо или When…? → Past Simple; до сих пор → Present Perfect.",
      "rows": [
       {
        "s": "They have opened the shop in 2010.",
        "ok": false,
        "why": "Есть in 2010 → Past Simple: They *opened* the shop in 2010.",
        "brief": "Нужно opened."
       },
       {
        "s": "I have known Max since we were five.",
        "ok": true,
        "why": "Знаю до сих пор → Present Perfect. Всё верно.",
        "brief": "since → Present Perfect."
       },
       {
        "s": "When did you buy this jacket?",
        "ok": true,
        "why": "When…? → Past Simple. Всё верно.",
        "brief": "When → Past Simple."
       },
       {
        "s": "She has made a cake yesterday.",
        "ok": false,
        "why": "Есть yesterday → Past Simple: She *made* a cake yesterday.",
        "brief": "Нужно made."
       },
       {
        "s": "We lived in Spain for three years, then we moved to Russia.",
        "ok": true,
        "why": "В Испании уже не живут — закончилось → Past Simple. Всё верно.",
        "brief": "Закончилось → Past Simple."
       },
       {
        "s": "Grandad lives in this village since 1990.",
        "ok": false,
        "why": "С since «и до сих пор» → Grandad *has lived* in this village since 1990.",
        "brief": "Нужно has lived."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "since «и до сих пор» → have/has + V3. Время названо (last…, yesterday) → Past Simple.",
   "items": [
    {
     "s": "Emma lives in this flat since 2020.",
     "bad": 1,
     "fix": [
      "has lived",
      "'s lived"
     ],
     "why": "С since «и до сих пор» → *has lived*.",
     "wrong": [
      {
       "a": [
        "lived"
       ],
       "why": "lived — уже не живёт. А since 2020 — «и до сих пор» → *has lived*."
      },
      {
       "a": [
        "have lived"
       ],
       "why": "Emma — she → *has lived*."
      }
     ],
     "retry": {
      "s": "I know Jack since we were at nursery.",
      "bad": 1,
      "fix": [
       "have known",
       "'ve known"
      ],
      "why": "С since «и до сих пор» → *have known*.",
      "wrong": [
       {
        "a": [
         "knew"
        ],
        "why": "knew — всё в прошлом. А мы знакомы до сих пор → *have known*."
       },
       {
        "a": [
         "has known"
        ],
        "why": "I → *have known*."
       }
      ]
     }
    },
    {
     "s": "We have a picnic last Sunday.",
     "bad": 1,
     "fix": [
      "had"
     ],
     "why": "last Sunday — время названо → Past Simple: *had*.",
     "wrong": [
      {
       "a": [
        "have had"
       ],
       "why": "С last Sunday Present Perfect не бывает → *had*."
      }
     ],
     "retry": {
      "s": "They buy a new car two weeks ago.",
      "bad": 1,
      "fix": [
       "bought"
      ],
      "why": "two weeks ago — время названо → Past Simple: *bought*.",
      "wrong": [
       {
        "a": [
         "have bought"
        ],
        "why": "С ago Present Perfect не бывает → *bought*."
       },
       {
        "a": [
         "buyed"
        ],
        "why": "buy — неправильный глагол: buy – *bought* – bought."
       }
      ]
     }
    },
    {
     "s": "We go to the farmers' market yesterday.",
     "bad": 1,
     "fix": [
      "went"
     ],
     "why": "yesterday — время названо → Past Simple: *went*.",
     "wrong": [
      {
       "a": [
        "have gone",
        "have been"
       ],
       "why": "С yesterday Present Perfect не бывает → *went*."
      }
     ],
     "retry": {
      "s": "Dad cooks a big dinner last night.",
      "bad": 1,
      "fix": [
       "cooked"
      ],
      "why": "last night — время названо → Past Simple: *cooked*.",
      "wrong": [
       {
        "a": [
         "has cooked"
        ],
        "why": "С last night Present Perfect не бывает → *cooked*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и конец",
   "hint": "ago, in 2020 — с Past Simple. since, yet — с Present Perfect. После did — начальная форма, после have — третья.",
   "items": [
    {
     "pairs": [
      {
       "l": "I bought this jacket",
       "r": "two years ago.",
       "why": "ago → Past Simple: *I bought* … two years ago."
      },
      {
       "l": "I've had this jacket",
       "r": "since 2022.",
       "why": "since → Present Perfect: *I've had* … since 2022."
      },
      {
       "l": "Have you ever",
       "r": "tried Indian food?",
       "why": "После have — третья форма: Have you ever *tried*…?"
      },
      {
       "l": "When did you",
       "r": "try Indian food?",
       "why": "После did — начальная форма: When did you *try*…?"
      },
      {
       "l": "She hasn't finished her pizza",
       "r": "yet.",
       "why": "hasn't … *yet* — «ещё не»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "We moved here",
        "r": "in 2020.",
        "why": "in 2020 — время названо → Past Simple: *We moved*."
       },
       {
        "l": "We've lived here",
        "r": "since 2020.",
        "why": "since → Present Perfect: *We've lived*."
       },
       {
        "l": "Has your brother ever",
        "r": "cooked dinner?",
        "why": "После has — третья форма: *cooked*."
       },
       {
        "l": "When did your brother",
        "r": "cook dinner?",
        "why": "После did — начальная форма: *cook*."
       },
       {
        "l": "I haven't bought the bread",
        "r": "yet.",
        "why": "haven't … *yet* — «ещё не»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "When…? → did + начальная форма. Время названо (last Saturday, yesterday) → Past Simple, have не нужен. Одно слово лишнее.",
   "items": [
    {
     "ru": "Когда ты купил эти кроссовки?",
     "words": [
      "When",
      "did",
      "you",
      "buy",
      "these",
      "trainers"
     ],
     "extra": [
      "bought"
     ],
     "extraWhy": {
      "bought": "После did — начальная форма: *buy*, а не bought."
     },
     "answer": "When did you buy these trainers?",
     "why": "When + did + you + buy + these trainers?",
     "wrong": [
      {
       "a": "When you did buy these trainers",
       "why": "В вопросе did ставим перед you: When *did you* buy…?"
      }
     ],
     "other": "Начни с When did…",
     "retry": {
      "ru": "Когда они открыли магазин?",
      "words": [
       "When",
       "did",
       "they",
       "open",
       "the",
       "shop"
      ],
      "extra": [
       "opened"
      ],
      "extraWhy": {
       "opened": "После did — начальная форма: *open*, а не opened."
      },
      "answer": "When did they open the shop?",
      "why": "When + did + they + open + the shop?",
      "wrong": [
       {
        "a": "When they did open the shop",
        "why": "В вопросе did ставим перед they: When *did they* open…?"
       }
      ],
      "other": "Начни с When did…"
     }
    },
    {
     "ru": "Мы ходили в новое кафе в прошлую субботу.",
     "words": [
      "We",
      "went",
      "to",
      "the",
      "new",
      "café",
      "last",
      "Saturday"
     ],
     "extra": [
      "have"
     ],
     "extraWhy": {
      "have": "Время названо (last Saturday) → Past Simple, have не нужен: *We went*."
     },
     "answer": "We went to the new café last Saturday.",
     "alt": [
      "Last Saturday we went to the new café."
     ],
     "why": "last Saturday → Past Simple: We went to the new café last Saturday.",
     "wrong": [
      {
       "a": "We went last Saturday to the new café",
       "why": "Время (last Saturday) ставим в конец или в самое начало."
      }
     ],
     "other": "Начни с We went…",
     "retry": {
      "ru": "Вчера я видел Анну в супермаркете.",
      "words": [
       "I",
       "saw",
       "Anna",
       "at",
       "the",
       "supermarket",
       "yesterday"
      ],
      "extra": [
       "have"
      ],
      "extraWhy": {
       "have": "Время названо (yesterday) → Past Simple, have не нужен: *I saw*."
      },
      "answer": "I saw Anna at the supermarket yesterday.",
      "alt": [
       "Yesterday I saw Anna at the supermarket."
      ],
      "why": "yesterday → Past Simple: I saw Anna at the supermarket yesterday.",
      "wrong": [
       {
        "a": "I saw yesterday Anna at the supermarket",
        "why": "yesterday ставим в конец или в самое начало, не между saw и Anna."
       }
      ],
      "other": "Начни с I saw Anna…"
     }
    }
   ]
  }
 ]
};
