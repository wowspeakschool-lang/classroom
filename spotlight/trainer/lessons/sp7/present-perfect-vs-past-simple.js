/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-present-perfect-vs-past-simple",
 "grade": 7,
 "group": "10+",
 "module": "Module 7 · In the spotlight",
 "topic": "Present Perfect vs Past Simple",
 "title": "Present Perfect vs Past Simple: I've been / I went last year",
 "memo": {
  "rule": "*Past Simple* — когда сказано, *когда* это было, или всё *уже закончилось*. *Present Perfect* — когда время не важно (важен результат сейчас) или что-то *длится до сих пор*.",
  "table": {
   "head": [
    "",
    "{b:Past Simple}",
    "{o:Present Perfect}"
   ],
   "rows": [
    [
     "Форма",
     "V2\n{b:wrote, played, was}",
     "have / has + V3\n{o:has written, have known}"
    ],
    [
     "Время",
     "*названо*:\nShe {b:wrote} her first novel {b:in 1998}.\nОна написала первый роман в 1998 году.",
     "*не названо*, важен результат:\nShe {o:has written} lots of novels.\nОна написала много романов."
    ],
    [
     "for …",
     "*закончилось*:\nHe {b:played} basketball {b:for ten years}.\nОн играл в баскетбол десять лет (больше не играет).",
     "*длится до сих пор*:\nI {o:have known} her {o:for five years}.\nЯ знаю её пять лет (и сейчас знаю)."
    ]
   ]
  },
  "tables": [
   {
    "title": "Слова-подсказки",
    "head": [
     "{b:Past Simple}",
     "{o:Present Perfect}"
    ],
    "rows": [
     [
      "{b:yesterday, last week, in 2015, two years ago, when I was five}",
      "{o:ever, never, just, already, yet, so far, since}"
     ],
     [
      "{b:When…?}\nWhen did you meet her?\nКогда ты с ней познакомился?",
      "{o:How long…?}\nHow long have you known her?\nСколько ты её знаешь?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I have seen this film last week.",
    "good": "I saw this film last week.",
    "why": "Время названо (last week) — Past Simple."
   },
   {
    "bad": "When have you met him?",
    "good": "When did you meet him?",
    "why": "Вопрос *When…?* — всегда Past Simple."
   },
   {
    "bad": "I know her for five years.",
    "good": "I have known her for five years.",
    "why": "Знаю до сих пор, есть for — Present Perfect."
   }
  ],
  "remember": "Есть прошлое время (yesterday, in 2015, ago) или всё закончилось → {b:Past Simple}. Время не названо или длится до сих пор (since, for) → {o:Present Perfect}.",
  "note": "Глаголы *know, be, have, like* с for и since обычно стоят в Present Perfect: I've had my dog since 2020. Если всё уже в прошлом — Past Simple: I had a dog for ten years (теперь собаки нет).",
  "examples": [
   {
    "en": "She wrote her first novel in 1998.",
    "ru": "Она написала свой первый роман в 1998 году."
   },
   {
    "en": "She has written lots of novels.",
    "ru": "Она написала много романов."
   },
   {
    "en": "He played basketball for ten years.",
    "ru": "Он играл в баскетбол десять лет (а теперь не играет)."
   },
   {
    "en": "I've known her for five years.",
    "ru": "Я знаю её пять лет."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Past Simple или Present Perfect?",
   "hint": "Ищи подсказку: названо время (in 2015, ago, last…) или всё закончилось — Past Simple. Время не названо, so far, длится до сих пор — Present Perfect.",
   "items": [
    {
     "q": "The singer Ella Ray ___ her first album in 2017.",
     "opts": [
      {
       "t": "released",
       "ok": true,
       "why": "Время названо — *in 2017*. Значит, Past Simple: *released*."
      },
      {
       "t": "has released",
       "why": "С точным временем в прошлом (in 2017) Present Perfect не ставят. Нужно *released*."
      },
      {
       "t": "has release",
       "why": "После has нужна третья форма, но и она здесь не подходит: in 2017 — Past Simple, *released*."
      }
     ],
     "retry": {
      "q": "The actor Tom Hart ___ in his first film fourteen years ago.",
      "opts": [
       {
        "t": "starred",
        "ok": true,
        "why": "*fourteen years ago* — точное время в прошлом. Past Simple: *starred*."
       },
       {
        "t": "has starred",
        "why": "С ago Present Perfect не ставят. Нужно *starred*."
       },
       {
        "t": "has star",
        "why": "После has нужна третья форма, но и она не подходит: ago — Past Simple, *starred*."
       }
      ]
     }
    },
    {
     "q": "Ella ___ five albums so far, and now she's working on her sixth.",
     "opts": [
      {
       "t": "has made",
       "ok": true,
       "why": "*so far* — «на сегодняшний день». Время не закончилось, она записывает дальше — Present Perfect."
      },
      {
       "t": "made",
       "why": "Время не названо, а *so far* значит «до сих пор»: результат на сейчас — *has made*."
      },
      {
       "t": "makes",
       "why": "Present Simple — о том, что бывает обычно. А здесь итог на сегодня: *has made*."
      }
     ],
     "retry": {
      "q": "Tom ___ in twenty films, and he's only twenty-six!",
      "opts": [
       {
        "t": "has acted",
        "ok": true,
        "why": "Время не названо, важен итог на сегодня, и он снимается дальше — *has acted*."
       },
       {
        "t": "acted",
        "why": "Past Simple — если время названо или карьера закончилась. А Том снимается дальше: *has acted*."
       },
       {
        "t": "acts",
        "why": "Present Simple — о том, что бывает обычно. А здесь итог на сегодня: *has acted*."
       }
      ]
     }
    },
    {
     "q": "My dad ___ in a rock band for five years when he was young.",
     "opts": [
      {
       "t": "played",
       "ok": true,
       "why": "*when he was young* — это закончилось давно. Past Simple: *played*."
      },
      {
       "t": "has played",
       "why": "Present Perfect — если папа играет до сих пор. А это было, когда он был молодым: *played*."
      },
      {
       "t": "plays",
       "why": "Present Simple — о настоящем. А речь о молодости папы: *played*."
      }
     ],
     "retry": {
      "q": "My grandma ___ a teacher for thirty years. Now she doesn't work.",
      "opts": [
       {
        "t": "was",
        "ok": true,
        "why": "Бабушка уже не работает — всё закончилось. Past Simple: *was*."
       },
       {
        "t": "has been",
        "why": "Present Perfect — если она учитель до сих пор. А она уже не работает: *was*."
       },
       {
        "t": "is",
        "why": "Present Simple — о настоящем. А сейчас она не работает: *was*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Закончилось или длится?",
   "say": "Соедини предложение с его смыслом.",
   "hint": "Past Simple + for — всё закончилось. Present Perfect + for — длится до сих пор.",
   "items": [
    {
     "pairs": [
      {
       "l": "Jim was in a band for three years.",
       "r": "Сейчас он не играет в группе.",
       "why": "*was* — Past Simple: всё закончилось."
      },
      {
       "l": "Jim has been in a band for three years.",
       "r": "Он до сих пор в группе.",
       "why": "*has been* — Present Perfect: длится до сих пор."
      },
      {
       "l": "Ann had a dog for ten years.",
       "r": "Собаки у неё уже нет.",
       "why": "*had* — Past Simple: это в прошлом."
      },
      {
       "l": "Ann has had a dog for ten years.",
       "r": "Собака у неё есть и сейчас.",
       "why": "*has had* — Present Perfect: длится до сих пор."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Mia was a dancer for five years.",
        "r": "Теперь она не танцует.",
        "why": "*was* — Past Simple: всё закончилось."
       },
       {
        "l": "Mia has been a dancer for five years.",
        "r": "Она танцует до сих пор.",
        "why": "*has been* — Present Perfect: длится до сих пор."
       },
       {
        "l": "Leo had long hair for two years.",
        "r": "Сейчас у него другая причёска.",
        "why": "*had* — Past Simple: это в прошлом."
       },
       {
        "l": "Leo has had long hair for two years.",
        "r": "У него и сейчас длинные волосы.",
        "why": "*has had* — Present Perfect: длится до сих пор."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Интервью со звездой",
   "hint": "*When…?* и точное время — Past Simple. *How many…?*, *ever*, длится до сих пор — Present Perfect.",
   "items": [
    {
     "names": [
      "Kate",
      "Ella Ray"
     ],
     "scene": "Кейт берёт интервью у певицы Эллы Рэй для школьного журнала.",
     "lines": [
      {
       "who": 0,
       "t": "Ella, how long have you been a singer?"
      },
      {
       "who": 1,
       "t": "___ a singer for ten years.",
       "opts": [
        {
         "t": "I've been",
         "ok": true,
         "why": "Элла поёт до сих пор, есть for — Present Perfect: *I've been*."
        },
        {
         "t": "I was",
         "why": "*was* — значит, она уже не певица. Но она поёт и сейчас: *I've been*."
        },
        {
         "t": "I am",
         "why": "По-русски «я певица десять лет», а по-английски длится до сих пор + for — *I've been*."
        }
       ]
      },
      {
       "who": 0,
       "t": "When ___ your first song?",
       "opts": [
        {
         "t": "did you write",
         "ok": true,
         "why": "Вопрос *When…?* — всегда Past Simple: *did you write*."
        },
        {
         "t": "have you written",
         "why": "С When Present Perfect не ставят: when — это вопрос о точном времени. Нужно *did you write*."
        },
        {
         "t": "you wrote",
         "why": "В вопросе нужен помощник did: *When did you write…?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "I wrote it in 2016, when I was fifteen."
      },
      {
       "who": 0,
       "t": "And how many albums ___ so far?",
       "opts": [
        {
         "t": "have you made",
         "ok": true,
         "why": "*so far* — итог на сегодня, Элла записывает дальше: *have you made*."
        },
        {
         "t": "did you make",
         "why": "Past Simple — если всё закончилось. А Элла поёт дальше, и есть so far: *have you made*."
        },
        {
         "t": "you have made",
         "why": "В вопросе have стоит перед you: *have you made*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Five. And last year I ___ on a world tour.",
       "opts": [
        {
         "t": "went",
         "ok": true,
         "why": "*last year* — время названо. Past Simple: *went*."
        },
        {
         "t": "have gone",
         "why": "С last year Present Perfect не ставят. Нужно *went*."
        },
        {
         "t": "go",
         "why": "Present Simple — о настоящем. А тур был в прошлом году: *went*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wow! ___ in Russia?",
       "opts": [
        {
         "t": "Have you ever sung",
         "ok": true,
         "why": "*ever* — «когда-нибудь», время не названо: *Have you ever sung*."
        },
        {
         "t": "Have you ever sang",
         "why": "После have нужна третья форма: sing — sang — *sung*."
        },
        {
         "t": "Do you ever sing",
         "why": "Present Simple — «поёшь ли обычно». Кейт спрашивает об опыте: *Have you ever sung*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I have. I sang in Moscow two years ago."
      }
     ],
     "why": "Длится до сих пор или итог на сегодня — Present Perfect (I've been, have you made, have you ever sung). Точное время или When…? — Past Simple (did you write, went).",
     "retry": {
      "names": [
       "Ben",
       "Tom Hart"
      ],
      "scene": "Бен берёт интервью у актёра Тома Харта для школьного сайта.",
      "lines": [
       {
        "who": 0,
        "t": "Tom, how long have you known your co-star Lily?"
       },
       {
        "who": 1,
        "t": "___ her since we were at drama school.",
        "opts": [
         {
          "t": "I've known",
          "ok": true,
          "why": "Знает до сих пор, есть since — Present Perfect: *I've known*."
         },
         {
          "t": "I knew",
          "why": "*knew* — значит, больше не знает. А они знакомы и сейчас: *I've known*."
         },
         {
          "t": "I know",
          "why": "По-русски «знаю с…», а по-английски с since — *I've known*."
         }
        ]
       },
       {
        "who": 0,
        "t": "When ___ your first film?",
        "opts": [
         {
          "t": "did you make",
          "ok": true,
          "why": "Вопрос *When…?* — всегда Past Simple: *did you make*."
         },
         {
          "t": "have you made",
          "why": "С When Present Perfect не ставят. Нужно *did you make*."
         },
         {
          "t": "you made",
          "why": "В вопросе нужен помощник did: *When did you make…?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "In 2012. I was only twelve!"
       },
       {
        "who": 0,
        "t": "How many awards ___ so far?",
        "opts": [
         {
          "t": "have you won",
          "ok": true,
          "why": "*so far* — итог на сегодня: *have you won*."
         },
         {
          "t": "did you win",
          "why": "Past Simple — если всё закончилось. А Том снимается дальше, и есть so far: *have you won*."
         },
         {
          "t": "you have won",
          "why": "В вопросе have стоит перед you: *have you won*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Three. I ___ the last one in March.",
        "opts": [
         {
          "t": "won",
          "ok": true,
          "why": "*in March* — время названо. Past Simple: *won*."
         },
         {
          "t": "have won",
          "why": "С in March Present Perfect не ставят. Нужно *won*."
         },
         {
          "t": "win",
          "why": "Present Simple — о настоящем. А награда была в марте: *won*."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ a horror film?",
        "opts": [
         {
          "t": "Have you ever made",
          "ok": true,
          "why": "*ever* — «когда-нибудь», время не названо: *Have you ever made*."
         },
         {
          "t": "Have you ever make",
          "why": "После have нужна третья форма: *made*."
         },
         {
          "t": "Do you ever make",
          "why": "Present Simple — «снимаешься ли обычно». Бен спрашивает об опыте: *Have you ever made*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, never! I'm scared of them."
       }
      ],
      "why": "Длится до сих пор или итог на сегодня — Present Perfect (I've known, have you won, have you ever made). Точное время или When…? — Past Simple (did you make, won)."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в нужной форме",
   "say": "Поставь глагол в скобках в Past Simple или Present Perfect.",
   "hint": "Ищи подсказку: last…, ago, in 2015, закончилось — Past Simple (V2). Время не названо, since, for и до сих пор — have / has + V3.",
   "items": [
    {
     "q": "I ___ (see) this film three times so far. I love it!",
     "answers": [
      "have seen",
      "'ve seen"
     ],
     "why": "Время не названо, важен итог на сегодня (три раза *so far*) — *have seen*.",
     "wrong": [
      {
       "a": [
        "saw"
       ],
       "why": "Есть *so far* — итог на сегодня, Past Simple здесь не подходит: *have seen*."
      },
      {
       "a": [
        "have saw",
        "'ve saw"
       ],
       "why": "После have нужна третья форма: see — saw — *seen*."
      }
     ],
     "other": "Нужна форма have + V3 глагола see.",
     "retry": {
      "q": "We ___ (be) to this theatre many times.",
      "answers": [
       "have been",
       "'ve been"
      ],
      "why": "Время не названо, итог на сегодня (many times) — *have been*.",
      "wrong": [
       {
        "a": [
         "were",
         "went"
        ],
        "why": "Время не названо — Past Simple здесь не подходит: *have been*."
       },
       {
        "a": [
         "have be",
         "have was"
        ],
        "why": "После have нужна третья форма: be — was — *been*."
       }
      ],
      "other": "Нужна форма have + V3 глагола be."
     }
    },
    {
     "q": "Daniel ___ (win) a talent show last month.",
     "answers": [
      "won"
     ],
     "why": "*last month* — время названо. Past Simple: *won*.",
     "wrong": [
      {
       "a": [
        "has won"
       ],
       "why": "С last month Present Perfect не ставят. Нужно *won*."
      },
      {
       "a": [
        "winned"
       ],
       "why": "win — неправильный глагол: win — *won* — won."
      }
     ],
     "other": "Время названо — нужен Past Simple глагола win.",
     "retry": {
      "q": "The band ___ (give) their first concert two years ago.",
      "answers": [
       "gave"
      ],
      "why": "*two years ago* — время названо. Past Simple: *gave*.",
      "wrong": [
       {
        "a": [
         "have given"
        ],
        "why": "С ago Present Perfect не ставят. Нужно *gave*."
       },
       {
        "a": [
         "gived",
         "given"
        ],
        "why": "give — неправильный глагол: give — *gave* — given."
       }
      ],
      "other": "Время названо — нужен Past Simple глагола give."
     }
    },
    {
     "q": "My aunt ___ (live) in Paris for two years, but then she moved back to London.",
     "answers": [
      "lived"
     ],
     "why": "Она уже не живёт в Париже — всё закончилось. Past Simple: *lived*.",
     "wrong": [
      {
       "a": [
        "has lived"
       ],
       "why": "Present Perfect — если она живёт там до сих пор. А она вернулась в Лондон: *lived*."
      }
     ],
     "other": "Жизнь в Париже закончилась — нужен Past Simple.",
     "retry": {
      "q": "Grandpa ___ (work) at the theatre for twenty years. He stopped in 2020.",
      "answers": [
       "worked"
      ],
      "why": "Дедушка уже не работает там — всё закончилось. Past Simple: *worked*.",
      "wrong": [
       {
        "a": [
         "has worked"
        ],
        "why": "Present Perfect — если он работает до сих пор. А он перестал в 2020: *worked*."
       }
      ],
      "other": "Работа в театре закончилась — нужен Past Simple."
     }
    },
    {
     "q": "I ___ (know) my best friend Sam for six years.",
     "answers": [
      "have known",
      "'ve known"
     ],
     "why": "Знаю до сих пор, есть for — *have known*.",
     "wrong": [
      {
       "a": [
        "know"
       ],
       "why": "По-русски «знаю шесть лет», а по-английски длится до сих пор + for — *have known*."
      },
      {
       "a": [
        "knew"
       ],
       "why": "*knew* — значит, дружба закончилась. А Сэм — лучший друг и сейчас: *have known*."
      },
      {
       "a": [
        "have knew",
        "have knowed"
       ],
       "why": "know — неправильный глагол: know — knew — *known*."
      }
     ],
     "other": "Дружба длится до сих пор — нужна форма have + V3.",
     "retry": {
      "q": "Kate ___ (have) her cat since she was five.",
      "answers": [
       "has had",
       "'s had"
      ],
      "why": "Кошка у Кейт есть до сих пор, есть since — *has had*.",
      "wrong": [
       {
        "a": [
         "has",
         "have"
        ],
        "why": "По-русски «у неё кошка с пяти лет», а по-английски с since — *has had*."
       },
       {
        "a": [
         "had"
        ],
        "why": "*had* — значит, кошки уже нет. А она есть до сих пор: *has had*."
       }
      ],
      "other": "Кошка у неё до сих пор — нужна форма has + V3."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Что это значит?",
   "say": "Прочитай, что рассказывает герой, и реши, верно ли утверждение.",
   "hint": "Past Simple — всё закончилось или время названо. Present Perfect — длится до сих пор или время не названо.",
   "items": [
    {
     "q": "*Mark:* «I played football for eight years. I've been a tennis fan since 2018, and I've met two famous tennis players!»",
     "rows": [
      {
       "s": "Mark still plays football.",
       "ok": false,
       "why": "*I played* — Past Simple: футбол закончился. Сейчас Марк не играет.",
       "brief": "played — закончилось."
      },
      {
       "s": "Mark is still a tennis fan.",
       "ok": true,
       "why": "*I've been* a fan *since 2018* — Present Perfect: длится до сих пор.",
       "brief": "I've been… since — до сих пор."
      },
      {
       "s": "We know when Mark met the tennis players.",
       "ok": false,
       "why": "*I've met* — Present Perfect: время не названо. Мы не знаем, когда это было.",
       "brief": "Время не названо."
      },
      {
       "s": "Mark stopped playing football.",
       "ok": true,
       "why": "*I played* football for eight years — Past Simple: это закончилось.",
       "brief": "played — закончилось."
      }
     ],
     "why": "Past Simple + for — всё закончилось. Present Perfect + since / for — длится до сих пор. Present Perfect без времени — когда, не сказано.",
     "retry": {
      "q": "*Lily:* «I was in the school choir for three years. I've had my guitar since I was ten, and I've written ten songs!»",
      "rows": [
       {
        "s": "Lily is in the choir now.",
        "ok": false,
        "why": "*I was* in the choir — Past Simple: это закончилось. Сейчас Лили не в хоре.",
        "brief": "was — закончилось."
       },
       {
        "s": "Lily still has her guitar.",
        "ok": true,
        "why": "*I've had* my guitar *since I was ten* — Present Perfect: гитара есть до сих пор.",
        "brief": "I've had… since — до сих пор."
       },
       {
        "s": "We know when Lily wrote her songs.",
        "ok": false,
        "why": "*I've written* — Present Perfect: время не названо. Когда она их написала, мы не знаем.",
        "brief": "Время не названо."
       },
       {
        "s": "Lily left the choir.",
        "ok": true,
        "why": "*I was* in the choir for three years — Past Simple: она уже не в хоре.",
        "brief": "was — закончилось."
       }
      ],
      "why": "Past Simple + for — всё закончилось. Present Perfect + since / for — длится до сих пор. Present Perfect без времени — когда, не сказано."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди Past Simple",
   "hint": "Past Simple — одно слово V2 (started, wrote, was). Present Perfect — два слова: has / have + V3.",
   "items": [
    {
     "task": "Нажми на все глаголы в Past Simple.",
     "text": "Ella Ray started singing in 2016. She wrote her first song when she was fifteen. Since then she has written fifty songs. She lived in New York for two years, but now she lives in London. She has had the same guitar since 2015!",
     "ok": [
      2,
      7,
      13,
      23
     ],
     "notes": {
      "19": "*has written* — Present Perfect: время не названо, итог на сегодня.",
      "33": "*lives* — Present Simple: где она живёт сейчас.",
      "38": "*has had* — Present Perfect: гитара у неё до сих пор."
     },
     "why": "Past Simple: *started, wrote, was, lived* — то, что было в названное время или уже закончилось.",
     "retry": {
      "task": "Нажми на все глаголы в Past Simple.",
      "text": "Tom Hart moved to Hollywood in 2011. He made his first film a year later. He has acted in twenty films so far. He was in a band for three years, but now he only acts. He has known his best friend since school.",
      "ok": [
       2,
       8,
       24
      ],
      "notes": {
       "17": "*has acted* — Present Perfect: итог на сегодня (so far).",
       "38": "*has known* — Present Perfect: знает друга до сих пор (since)."
      },
      "why": "Past Simple: *moved, made, was* — то, что было в названное время или уже закончилось."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Слова-подсказки",
   "say": "С каким временем обычно стоят эти слова?",
   "hint": "Точное время в прошлом — Past Simple. «Когда-нибудь, уже, только что, до сих пор, с тех пор как» — Present Perfect.",
   "items": [
    {
     "cols": [
      "Past Simple",
      "Present Perfect"
     ],
     "why": "Точное время в прошлом (yesterday, in 2015, ago, when I was…) — Past Simple. ever, never, just, already, so far, since — Present Perfect.",
     "cards": [
      {
       "t": "yesterday",
       "c": 0,
       "why": "*yesterday* — точное время в прошлом: Past Simple."
      },
      {
       "t": "in 2015",
       "c": 0,
       "why": "*in 2015* — точное время в прошлом: Past Simple."
      },
      {
       "t": "two years ago",
       "c": 0,
       "why": "*ago* — точное время в прошлом: Past Simple."
      },
      {
       "t": "when I was five",
       "c": 0,
       "why": "*when I was five* — точное время в прошлом: Past Simple."
      },
      {
       "t": "ever",
       "c": 1,
       "why": "*ever* — «когда-нибудь», время не названо: Present Perfect."
      },
      {
       "t": "never",
       "c": 1,
       "why": "*never* — «никогда (в жизни)»: Present Perfect."
      },
      {
       "t": "so far",
       "c": 1,
       "why": "*so far* — «на сегодня»: Present Perfect."
      },
      {
       "t": "since 2019",
       "c": 1,
       "why": "*since* — «с тех пор и до сих пор»: Present Perfect."
      }
     ],
     "retry": {
      "cols": [
       "Past Simple",
       "Present Perfect"
      ],
      "why": "Точное время в прошлом — Past Simple. ever, never, just, already, yet, since — Present Perfect.",
      "cards": [
       {
        "t": "last summer",
        "c": 0,
        "why": "*last summer* — точное время в прошлом: Past Simple."
       },
       {
        "t": "an hour ago",
        "c": 0,
        "why": "*ago* — точное время в прошлом: Past Simple."
       },
       {
        "t": "in May",
        "c": 0,
        "why": "*in May* — точное время в прошлом: Past Simple."
       },
       {
        "t": "on Monday",
        "c": 0,
        "why": "*on Monday* — точное время в прошлом: Past Simple."
       },
       {
        "t": "already",
        "c": 1,
        "why": "*already* — «уже»: Present Perfect."
       },
       {
        "t": "just",
        "c": 1,
        "why": "*just* — «только что»: Present Perfect."
       },
       {
        "t": "yet",
        "c": 1,
        "why": "*yet* — «ещё / уже» в вопросах и отрицаниях: Present Perfect."
       },
       {
        "t": "since Monday",
        "c": 1,
        "why": "*since* — «с тех пор и до сих пор»: Present Perfect."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильную форму (может быть два слова).",
   "hint": "Есть since или длится до сих пор — нужен Present Perfect: have / has + V3.",
   "items": [
    {
     "s": "I know her for five years.",
     "bad": 1,
     "fix": [
      "have known",
      "'ve known"
     ],
     "why": "Знаю до сих пор, есть for — Present Perfect: *have known*.",
     "wrong": [
      {
       "a": [
        "knew"
       ],
       "why": "*knew* — значит, больше не знаю. А знакомство длится: *have known*."
      }
     ],
     "pick": {
      "3": "*for five years* — верно: «пять лет»."
     },
     "other": "Нужна форма have + V3 глагола know.",
     "retry": {
      "s": "We know each other for ten years.",
      "bad": 1,
      "fix": [
       "have known",
       "'ve known"
      ],
      "why": "Знаем друг друга до сих пор, есть for — *have known*.",
      "wrong": [
       {
        "a": [
         "knew"
        ],
        "why": "*knew* — значит, больше не знаем. А знакомство длится: *have known*."
       }
      ],
      "pick": {
       "3": "*other* — верно: each other — «друг друга»."
      },
      "other": "Нужна форма have + V3 глагола know."
     }
    },
    {
     "s": "Ella wrote five songs since January.",
     "bad": 1,
     "fix": [
      "has written",
      "'s written"
     ],
     "why": "*since January* — «с января и до сих пор»: Present Perfect, *has written*.",
     "wrong": [
      {
       "a": [
        "has wrote"
       ],
       "why": "После has нужна третья форма: write — wrote — *written*."
      }
     ],
     "pick": {
      "4": "*since* — верно: «с января». Значит, глагол должен быть в Present Perfect."
     },
     "other": "Нужна форма has + V3 глагола write.",
     "retry": {
      "s": "Tom made three films since 2020.",
      "bad": 1,
      "fix": [
       "has made",
       "'s made"
      ],
      "why": "*since 2020* — «с 2020 и до сих пор»: Present Perfect, *has made*.",
      "wrong": [
       {
        "a": [
         "have made"
        ],
        "why": "Tom — he, поэтому *has*: has made."
       }
      ],
      "pick": {
       "4": "*since* — верно: «с 2020 года». Значит, глагол должен быть в Present Perfect."
      },
      "other": "Нужна форма has + V3 глагола make."
     }
    },
    {
     "s": "They were friends since 2015.",
     "bad": 1,
     "fix": [
      "have been",
      "'ve been"
     ],
     "why": "*since 2015* — дружат до сих пор: Present Perfect, *have been*.",
     "wrong": [
      {
       "a": [
        "has been"
       ],
       "why": "They — много, поэтому *have*: have been."
      }
     ],
     "other": "Нужна форма have + V3 глагола be.",
     "retry": {
      "s": "She was a fan of this band since she was eight.",
      "bad": 1,
      "fix": [
       "has been",
       "'s been"
      ],
      "why": "*since she was eight* — до сих пор фанатка: Present Perfect, *has been*.",
      "wrong": [
       {
        "a": [
         "have been"
        ],
        "why": "She — одна, поэтому *has*: has been."
       }
      ],
      "pick": {
       "9": "Второе *was* — верно: since she was eight — «с восьми лет», это момент в прошлом."
      },
      "other": "Нужна форма has + V3 глагола be."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай предложение",
   "say": "Сделай, как сказано в задании. Время глагола, скорее всего, придётся поменять.",
   "hint": "Добавили точное время или спрашиваешь When…? — Past Simple. Длится до сих пор (since) — Present Perfect.",
   "items": [
    {
     "src": "I've seen a famous singer in our town.",
     "task": "Добавь в конец: last Saturday",
     "answers": [
      "I saw a famous singer in our town last Saturday."
     ],
     "why": "Появилось точное время *last Saturday* — значит, Past Simple: *saw*.",
     "wrong": [
      {
       "a": [
        "I've seen a famous singer in our town last Saturday.",
        "I have seen a famous singer in our town last Saturday."
       ],
       "why": "С last Saturday Present Perfect не ставят: *I saw*."
      }
     ],
     "other": "Нужно: I + saw + a famous singer in our town last Saturday.",
     "retry": {
      "src": "We've visited the film studio.",
      "task": "Добавь в конец: two weeks ago",
      "answers": [
       "We visited the film studio two weeks ago."
      ],
      "why": "Появилось точное время *two weeks ago* — значит, Past Simple: *visited*.",
      "wrong": [
       {
        "a": [
         "We've visited the film studio two weeks ago.",
         "We have visited the film studio two weeks ago."
        ],
        "why": "С ago Present Perfect не ставят: *We visited*."
       }
      ],
      "other": "Нужно: We + visited + the film studio two weeks ago."
     }
    },
    {
     "src": "Ann won a prize.",
     "task": "Спроси, когда это было. Начни так: When …?",
     "answers": [
      "When did Ann win a prize?",
      "When did Ann win the prize?"
     ],
     "why": "Вопрос *When…?* — Past Simple: When *did* Ann *win*…?",
     "wrong": [
      {
       "a": [
        "When has Ann won a prize?",
        "When has Ann won the prize?"
       ],
       "why": "С When Present Perfect не ставят: *When did Ann win*…?"
      },
      {
       "a": [
        "When did Ann won a prize?",
        "When did Ann won the prize?"
       ],
       "why": "После did глагол без окончания и в первой форме: *win*."
      }
     ],
     "other": "Нужно: When + did + Ann + win + a prize?",
     "retry": {
      "src": "Ella wrote her new song.",
      "task": "Спроси, когда это было. Начни так: When …?",
      "answers": [
       "When did Ella write her new song?"
      ],
      "why": "Вопрос *When…?* — Past Simple: When *did* Ella *write*…?",
      "wrong": [
       {
        "a": [
         "When has Ella written her new song?"
        ],
        "why": "С When Present Perfect не ставят: *When did Ella write*…?"
       },
       {
        "a": [
         "When did Ella wrote her new song?"
        ],
        "why": "После did глагол в первой форме: *write*."
       }
      ],
      "other": "Нужно: When + did + Ella + write + her new song?"
     }
    },
    {
     "src": "Tom was a fan of this band for two years. (Он больше не фанат.)",
     "task": "А если Том фанат до сих пор? Скажи: Tom … since 2020.",
     "answers": [
      "Tom has been a fan of this band since 2020.",
      "Tom's been a fan of this band since 2020."
     ],
     "why": "Длится до сих пор, есть since — Present Perfect: *has been*.",
     "wrong": [
      {
       "a": [
        "Tom was a fan of this band since 2020."
       ],
       "why": "Past Simple значит «больше не фанат». А с since и до сих пор — *has been*."
      },
      {
       "a": [
        "Tom have been a fan of this band since 2020."
       ],
       "why": "Tom — he, поэтому *has*: has been."
      }
     ],
     "other": "Нужно: Tom + has been + a fan of this band since 2020.",
     "retry": {
      "src": "Lily had a rabbit for two years. (Кролика у неё больше нет.)",
      "task": "А если кролик у Лили есть и сейчас? Скажи: Lily … a rabbit since 2022.",
      "answers": [
       "Lily has had a rabbit since 2022.",
       "Lily's had a rabbit since 2022."
      ],
      "why": "Кролик есть до сих пор, есть since — Present Perfect: *has had*.",
      "wrong": [
       {
        "a": [
         "Lily had a rabbit since 2022."
        ],
        "why": "Past Simple значит «кролика больше нет». А с since и до сих пор — *has had*."
       },
       {
        "a": [
         "Lily has a rabbit since 2022."
        ],
        "why": "По-русски «у неё кролик с 2022 года», а по-английски с since — *has had*."
       }
      ],
      "other": "Нужно: Lily + has had + a rabbit since 2022."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Вопрос об опыте (ever) и «до сих пор» (since, for) — have / has + V3. Вопрос When…? — did + глагол.",
   "items": [
    {
     "ru": "Ты когда-нибудь был на рок-концерте?",
     "words": [
      "have",
      "you",
      "ever",
      "been",
      "to",
      "a",
      "rock",
      "concert?"
     ],
     "extra": [
      "did"
     ],
     "answer": "Have you ever been to a rock concert?",
     "why": "*ever* — «когда-нибудь», время не названо: Present Perfect.",
     "extraWhy": {
      "did": "Вопрос об опыте с ever — Present Perfect: *Have you ever been*…? did не нужен."
     },
     "other": "Начни с Have, потом you ever been.",
     "retry": {
      "ru": "Когда ты с ним познакомился?",
      "words": [
       "when",
       "did",
       "you",
       "meet",
       "him?"
      ],
      "extra": [
       "have"
      ],
      "answer": "When did you meet him?",
      "why": "*When…?* — всегда Past Simple: When did you meet…?",
      "extraWhy": {
       "have": "Вопрос *When…?* — Past Simple: *When did you meet*…? have не нужен."
      },
      "other": "Начни с When did, потом you meet him."
     }
    },
    {
     "ru": "Я знаю Анну с 2019 года.",
     "words": [
      "I",
      "have",
      "known",
      "Anna",
      "since",
      "2019."
     ],
     "extra": [
      "know"
     ],
     "answer": "I have known Anna since 2019.",
     "why": "Знаю до сих пор, есть since — *have known*.",
     "extraWhy": {
      "know": "По-русски «знаю», но с since нужен Present Perfect: *have known*."
     },
     "other": "Начни с I have known…",
     "retry": {
      "ru": "Мы дружим уже пять лет.",
      "words": [
       "we",
       "have",
       "been",
       "friends",
       "for",
       "five",
       "years."
      ],
      "extra": [
       "were"
      ],
      "answer": "We have been friends for five years.",
      "why": "Дружим до сих пор, есть for — *have been*.",
      "extraWhy": {
       "were": "*were* — значит, больше не дружим. А дружба длится: *have been*."
      },
      "other": "Начни с We have been friends…"
     }
    }
   ]
  }
 ]
};
