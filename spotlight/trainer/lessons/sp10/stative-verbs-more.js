/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-stative-verbs-more",
 "grade": 10,
 "group": "10+",
 "module": "Module 1 · Strong ties",
 "topic": "Stative verbs",
 "title": "Глаголы состояния: My head hurts = My head is hurting; I'm enjoying the party",
 "memo": {
  "rule": "Глаголы состояния обычно не ставят в Continuous. Но есть исключения: {b:look} (выглядеть), {b:feel} (чувствовать себя), {b:hurt}, {b:ache} (болеть) бывают и в Simple, и в Continuous — смысл *одинаковый*. А {b:enjoy} в Continuous — удовольствие *прямо сейчас*.",
  "table": {
   "title": "Simple = Continuous",
   "head": [
    "",
    "Simple",
    "Continuous"
   ],
   "rows": [
    [
     "*look*\nвыглядеть",
     "You {b:look} great!\nТы отлично выглядишь!",
     "You{o:'re looking} great!\n{g:= то же самое}"
    ],
    [
     "*feel*\nчувствовать себя",
     "I {b:feel} nervous.\nЯ волнуюсь.",
     "I{o:'m feeling} nervous.\n{g:= то же самое}"
    ],
    [
     "*hurt*\nболеть",
     "My knee {b:hurts}.\nУ меня болит колено.",
     "My knee {o:is hurting}.\n{g:= то же самое}"
    ],
    [
     "*ache*\nныть, болеть",
     "My head {b:aches}.\nУ меня болит голова.",
     "My head {o:is aching}.\n{g:= то же самое}"
    ]
   ]
  },
  "tables": [
   {
    "title": "enjoy: вообще или прямо сейчас?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{b:enjoy}\nлюблю вообще, обычно",
      "Jack {b:enjoys} crime novels.\nДжек любит детективы."
     ],
     [
      "{o:am / is / are enjoying}\nнравится прямо сейчас",
      "He{o:'s enjoying} the party.\nЕму нравится вечеринка (сейчас)."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I'm liking this party.",
    "good": "I like this party. / I'm enjoying this party.",
    "why": "*like* в Continuous не бывает. «Нравится прямо сейчас» — *enjoying*."
   },
   {
    "bad": "My head is ache.",
    "good": "My head aches. / My head is aching.",
    "why": "После is — глагол с *-ing*. Или просто *aches*."
   },
   {
    "bad": "My sister is enjoying detective stories.",
    "good": "My sister enjoys detective stories.",
    "why": "Любит вообще, всегда — *enjoys*, без -ing."
   }
  ],
  "remember": "*look, feel, hurt, ache* — верны обе формы, выбирай любую. *enjoy* + {o:-ing} — только когда удовольствие {o:прямо сейчас}.",
  "note": "Это касается look только в значении «выглядеть» и feel — «чувствовать себя». like, love, know, want — по-прежнему только Simple: I'm wanting, She's knowing — ошибка.",
  "examples": [
   {
    "en": "You look tired. = You're looking tired.",
    "ru": "Ты выглядишь усталым."
   },
   {
    "en": "My back aches. = My back is aching.",
    "ru": "У меня болит спина."
   },
   {
    "en": "Are you enjoying the concert?",
    "ru": "Тебе нравится концерт? (прямо сейчас)"
   },
   {
    "en": "My grandparents enjoy long walks.",
    "ru": "Мои бабушка и дедушка любят долгие прогулки."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Вообще или прямо сейчас?",
   "hint": "enjoy без -ing — любит вообще, обычно. am / is / are enjoying — нравится прямо сейчас, в эту минуту.",
   "items": [
    {
     "q": "Hi, Mum! We ___ the concert. The band is amazing!",
     "opts": [
      {
       "t": "are enjoying",
       "ok": true,
       "why": "Речь о концерте, который идёт прямо сейчас, — конкретное удовольствие: *are enjoying*."
      },
      {
       "t": "enjoy",
       "why": "*enjoy* без -ing — «любим вообще, обычно». А концерт идёт сейчас: *are enjoying*."
      },
      {
       "t": "are enjoy",
       "why": "После *are* — глагол с -ing: *are enjoying*."
      }
     ],
     "retry": {
      "q": "Grandpa ___ long walks in the countryside.",
      "opts": [
       {
        "t": "enjoys",
        "ok": true,
        "why": "Дедушка любит прогулки *вообще* — это не про сейчас: Present Simple, *enjoys*."
       },
       {
        "t": "is enjoying",
        "why": "*is enjoying* — нравится прямо сейчас. А здесь — что дедушка любит вообще: *enjoys*."
       },
       {
        "t": "enjoy",
        "why": "*Grandpa* — он: нужно окончание -s, *enjoys*."
       }
      ]
     }
    },
    {
     "q": "My sister ___ reading detective stories. She has dozens of them.",
     "opts": [
      {
       "t": "enjoys",
       "ok": true,
       "why": "Сестра любит детективы *вообще*, у неё их десятки: *enjoys*."
      },
      {
       "t": "is enjoying",
       "why": "*is enjoying* — нравится в эту минуту. Здесь любовь к детективам вообще: *enjoys*."
      },
      {
       "t": "enjoying",
       "why": "Без *is* так нельзя, а -ing здесь и не нужен: *enjoys*."
      }
     ],
     "retry": {
      "q": "Are you ___ the party, Lucy? — Yes, it's great!",
      "opts": [
       {
        "t": "enjoying",
        "ok": true,
        "why": "Вечеринка идёт сейчас, и вопрос — про эту минуту: *Are you enjoying…?*"
       },
       {
        "t": "enjoy",
        "why": "После *are* — глагол с -ing: *Are you enjoying…?*"
       },
       {
        "t": "enjoys",
        "why": "После *are* нужен глагол с -ing: *enjoying*."
       }
      ]
     }
    },
    {
     "q": "Какое предложение составлено с ошибкой?",
     "opts": [
      {
       "t": "I'm liking your new haircut.",
       "ok": true,
       "why": "Ошибка: *like* в Continuous не ставят. Правильно: *I like your new haircut*."
      },
      {
       "t": "My head is aching.",
       "why": "Это предложение верно: *ache* бывает и в Continuous — смысл тот же, что у *My head aches*."
      },
      {
       "t": "You look tired.",
       "why": "Это предложение верно: *look* (выглядеть) в Simple."
      }
     ],
     "retry": {
      "q": "Какое предложение составлено с ошибкой?",
      "opts": [
       {
        "t": "She's knowing all the answers.",
        "ok": true,
        "why": "Ошибка: *know* в Continuous не ставят. Правильно: *She knows all the answers*."
       },
       {
        "t": "My feet are hurting.",
        "why": "Это предложение верно: *hurt* бывает и в Continuous — то же, что *My feet hurt*."
       },
       {
        "t": "Are you enjoying the film?",
        "why": "Это предложение верно: фильм идёт сейчас — *enjoying*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Одно и то же?",
   "say": "Реши, значат ли два предложения одно и то же и оба ли правильные.",
   "hint": "look (выглядеть), feel (чувствовать себя), hurt, ache — Simple = Continuous. enjoy: Simple — вообще, Continuous — сейчас. like, know — только Simple.",
   "items": [
    {
     "q": "Обе формы правильные и значат одно и то же?",
     "rows": [
      {
       "s": "My knee hurts. = My knee is hurting.",
       "ok": true,
       "why": "Да: *hurt* — одно из исключений, обе формы значат «болит колено».",
       "brief": "hurt — обе формы."
      },
      {
       "s": "You look great. = You're looking great.",
       "ok": true,
       "why": "Да: *look* (выглядеть) бывает и в Continuous без разницы в смысле.",
       "brief": "look — обе формы."
      },
      {
       "s": "I like this song. = I'm liking this song.",
       "ok": false,
       "why": "Нет: *like* в Continuous не ставят. Вторая форма — ошибка.",
       "brief": "like — только Simple."
      },
      {
       "s": "Jack enjoys parties. = Jack is enjoying the party.",
       "ok": false,
       "why": "Нет: *enjoys parties* — любит вечеринки вообще; *is enjoying the party* — эта вечеринка нравится ему сейчас.",
       "brief": "enjoy: вообще ≠ сейчас."
      },
      {
       "s": "I feel nervous. = I'm feeling nervous.",
       "ok": true,
       "why": "Да: *feel* (чувствовать себя) — обе формы значат «я волнуюсь».",
       "brief": "feel — обе формы."
      }
     ],
     "why": "look, feel, hurt, ache — Simple и Continuous без разницы. enjoy в Continuous — про сейчас. like в Continuous не бывает.",
     "retry": {
      "q": "Обе формы правильные и значат одно и то же?",
      "rows": [
       {
        "s": "My tooth aches. = My tooth is aching.",
        "ok": true,
        "why": "Да: *ache* — обе формы значат «болит зуб».",
        "brief": "ache — обе формы."
       },
       {
        "s": "She looks happy. = She's looking happy.",
        "ok": true,
        "why": "Да: *look* (выглядеть) — обе формы правильные.",
        "brief": "look — обе формы."
       },
       {
        "s": "We enjoy camping. = We're enjoying the camping trip.",
        "ok": false,
        "why": "Нет: *enjoy camping* — любим походы вообще; *are enjoying the trip* — этот поход нравится сейчас.",
        "brief": "enjoy: вообще ≠ сейчас."
       },
       {
        "s": "I know her. = I'm knowing her.",
        "ok": false,
        "why": "Нет: *know* в Continuous не ставят. Вторая форма — ошибка.",
        "brief": "know — только Simple."
       },
       {
        "s": "How do you feel? = How are you feeling?",
        "ok": true,
        "why": "Да: *feel* (чувствовать себя) — оба вопроса значат «Как ты себя чувствуешь?».",
        "brief": "feel — обе формы."
       }
      ],
      "why": "look, feel, hurt, ache — Simple и Continuous без разницы. enjoy: Simple — вообще, Continuous — сейчас. know — только Simple."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в нужной форме. Где подходят обе формы, засчитаем любую.",
   "hint": "look, feel, hurt, ache — можно и Simple, и Continuous. enjoy — Simple, если «вообще», и Continuous, если «прямо сейчас».",
   "items": [
    {
     "q": "I ___ (feel) much better today, thanks.",
     "answers": [
      "feel",
      "am feeling",
      "'m feeling"
     ],
     "why": "*feel* (чувствовать себя) — подходят обе формы: *I feel* и *I'm feeling*.",
     "wrong": [
      {
       "a": [
        "feels"
       ],
       "why": "После *I* окончание -s не нужно: *feel* или *am feeling*."
      },
      {
       "a": [
        "am feel",
        "feeling"
       ],
       "why": "Continuous — это *am* + глагол с -ing: *am feeling*. Или просто *feel*."
      }
     ],
     "other": "Подходят feel и am feeling.",
     "retry": {
      "q": "Your new jacket ___ (look) great on you!",
      "answers": [
       "looks",
       "is looking",
       "'s looking"
      ],
      "why": "*look* (выглядеть) — подходят обе формы: *looks* и *is looking*.",
      "wrong": [
       {
        "a": [
         "look"
        ],
        "why": "*Your jacket* — она (it): нужно *looks* или *is looking*."
       },
       {
        "a": [
         "is look",
         "looking"
        ],
        "why": "Continuous — это *is* + глагол с -ing: *is looking*. Или просто *looks*."
       }
      ],
      "other": "Подходят looks и is looking."
     }
    },
    {
     "q": "My tooth ___ (ache). I need to see a dentist.",
     "answers": [
      "aches",
      "is aching",
      "'s aching"
     ],
     "why": "*ache* — подходят обе формы: *aches* и *is aching*.",
     "wrong": [
      {
       "a": [
        "ache"
       ],
       "why": "*My tooth* — он (it): нужно *aches* или *is aching*."
      },
      {
       "a": [
        "is ache",
        "aching"
       ],
       "why": "Continuous — это *is* + глагол с -ing: *is aching*. Или просто *aches*."
      }
     ],
     "other": "Подходят aches и is aching.",
     "retry": {
      "q": "Ouch! My arm ___ (hurt).",
      "answers": [
       "hurts",
       "is hurting",
       "'s hurting"
      ],
      "why": "*hurt* — подходят обе формы: *hurts* и *is hurting*.",
      "wrong": [
       {
        "a": [
         "hurt"
        ],
        "why": "*My arm* — она (it): нужно *hurts* или *is hurting*. (Hurt без -s здесь читается как прошедшее время.)"
       },
       {
        "a": [
         "is hurt"
        ],
        "why": "*is hurt* значит «поранена, травмирована». «Болит» — *hurts* или *is hurting*."
       }
      ],
      "other": "Подходят hurts и is hurting."
     }
    },
    {
     "q": "Greetings from Wales! We ___ (enjoy) our holiday so much!",
     "answers": [
      "are enjoying",
      "'re enjoying"
     ],
     "why": "Каникулы идут прямо сейчас, и речь о том, как они нравятся в эти дни: *are enjoying*.",
     "wrong": [
      {
       "a": [
        "enjoy"
       ],
       "why": "*enjoy* без -ing — «любим вообще». А открытка пишется во время отдыха: *are enjoying*."
      },
      {
       "a": [
        "are enjoy"
       ],
       "why": "После *are* — глагол с -ing: *are enjoying*."
      }
     ],
     "other": "Удовольствие прямо сейчас — are + -ing.",
     "retry": {
      "q": "My brother ___ (enjoy) playing chess. He plays every evening.",
      "answers": [
       "enjoys"
      ],
      "why": "Брат любит шахматы *вообще*, играет каждый вечер: *enjoys*.",
      "wrong": [
       {
        "a": [
         "is enjoying",
         "'s enjoying"
        ],
        "why": "*is enjoying* — нравится в эту минуту. А здесь — что брат любит вообще: *enjoys*."
       },
       {
        "a": [
         "enjoy"
        ],
        "why": "*My brother* — он: нужно окончание -s, *enjoys*."
       }
      ],
      "other": "Любит вообще — Present Simple."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Звонок с дискотеки",
   "hint": "look, hurt — можно и так и так. enjoy сейчас — с -ing. like, hate — только Simple.",
   "items": [
    {
     "names": [
      "Dan",
      "Laura"
     ],
     "scene": "Дэн звонит Лоре: она на школьной дискотеке.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Laura! How's the school disco?"
      },
      {
       "who": 1,
       "t": "Great! I ___ it a lot.",
       "opts": [
        {
         "t": "am enjoying",
         "ok": true,
         "why": "Дискотека идёт сейчас — удовольствие прямо сейчас: *am enjoying*."
        },
        {
         "t": "enjoy",
         "why": "*I enjoy* — «люблю вообще». А Лора говорит об этой дискотеке: *am enjoying*."
        },
        {
         "t": "am liking",
         "why": "*like* в Continuous не ставят. «Нравится прямо сейчас» — *am enjoying*."
        }
       ]
      },
      {
       "who": 1,
       "t": "But my feet ___ — these new shoes are too tight!",
       "opts": [
        {
         "t": "are hurting",
         "ok": true,
         "why": "*hurt* можно в Continuous: *my feet are hurting* (= my feet hurt)."
        },
        {
         "t": "are hurt",
         "why": "*are hurt* значит «травмированы». «Болят» — *are hurting* (или *hurt*)."
        },
        {
         "t": "is hurting",
         "why": "*feet* — их много: нужно *are*, а не is."
        }
       ]
      },
      {
       "who": 0,
       "t": "Poor you! Is Sam there?"
      },
      {
       "who": 1,
       "t": "He's outside. He ___ loud music.",
       "opts": [
        {
         "t": "hates",
         "ok": true,
         "why": "*hate* — состояние, только Simple: *he hates*."
        },
        {
         "t": "is hating",
         "why": "*hate* в Continuous не ставят: *he hates*."
        },
        {
         "t": "hate",
         "why": "*He* — он: нужно окончание -s, *hates*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And what about Mia?"
      },
      {
       "who": 1,
       "t": "She ___ amazing in her new dress!",
       "opts": [
        {
         "t": "looks",
         "ok": true,
         "why": "*look* (выглядеть) — *she looks* (можно и *she's looking*)."
        },
        {
         "t": "is look",
         "why": "После *is* нужен глагол с -ing: *is looking*. Или просто *looks*."
        },
        {
         "t": "look",
         "why": "*She* — она: нужно окончание -s, *looks*."
        }
       ]
      }
     ],
     "why": "enjoy сейчас — am enjoying. hurt и look — обе формы верны. hate — только Simple.",
     "retry": {
      "names": [
       "Kate",
       "Mum"
      ],
      "scene": "Кейт в летнем лагере, мама звонит ей по видеосвязи.",
      "lines": [
       {
        "who": 1,
        "t": "Hello, darling! Are you having fun?"
       },
       {
        "who": 0,
        "t": "Yes, Mum! We ___ every minute here.",
        "opts": [
         {
          "t": "are enjoying",
          "ok": true,
          "why": "Речь о лагере, где Кейт сейчас, — *are enjoying*."
         },
         {
          "t": "enjoy",
          "why": "*enjoy* без -ing — «любим вообще». А Кейт говорит о том, что происходит сейчас: *are enjoying*."
         },
         {
          "t": "are like",
          "why": "После *are* так нельзя, а *like* в Continuous не ставят. Правильно: *are enjoying*."
         }
        ]
       },
       {
        "who": 1,
        "t": "You ___ a bit tired.",
        "opts": [
         {
          "t": "look",
          "ok": true,
          "why": "*look* (выглядеть) — *you look* (можно и *you're looking*)."
         },
         {
          "t": "looks",
          "why": "После *you* окончание -s не нужно: *look*."
         },
         {
          "t": "are look",
          "why": "После *are* нужен глагол с -ing: *are looking*. Или просто *look*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I am. And my back ___ after the long hike.",
        "opts": [
         {
          "t": "is aching",
          "ok": true,
          "why": "*ache* можно в Continuous: *my back is aching* (= my back aches)."
         },
         {
          "t": "is ache",
          "why": "После *is* нужен глагол с -ing: *is aching*. Или просто *aches*."
         },
         {
          "t": "ache",
          "why": "*My back* — она (it): нужно *aches* или *is aching*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh dear! Do you ___ the food there?",
        "opts": [
         {
          "t": "like",
          "ok": true,
          "why": "*like* — состояние. После *do* — глагол без -ing: *Do you like…?*"
         },
         {
          "t": "liking",
          "why": "*like* в Continuous не ставят: *Do you like…?*"
         },
         {
          "t": "likes",
          "why": "После *do* окончание -s не нужно: *like*."
         }
        ]
       }
      ],
      "why": "enjoy сейчас — are enjoying. look и ache — обе формы верны. like — только Simple."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "enjoy или enjoying?",
   "say": "Разложи предложения: удовольствие прямо сейчас или любовь вообще?",
   "hint": "am / is / are enjoying — нравится сейчас, в конкретной ситуации. enjoy / enjoys — любит вообще, всегда.",
   "items": [
    {
     "cols": [
      "Нравится прямо сейчас",
      "Любит вообще"
     ],
     "why": "Continuous (is enjoying) — конкретная ситуация сейчас. Simple (enjoys) — то, что человек любит вообще.",
     "cards": [
      {
       "t": "We're enjoying the film.",
       "c": 0,
       "why": "Фильм идёт сейчас — *are enjoying*."
      },
      {
       "t": "Are you enjoying the barbecue?",
       "c": 0,
       "why": "Вопрос про это барбекю, которое идёт сейчас."
      },
      {
       "t": "Sally is enjoying her birthday party.",
       "c": 0,
       "why": "Её праздник идёт сейчас — *is enjoying*."
      },
      {
       "t": "Sally enjoys crime novels.",
       "c": 1,
       "why": "Салли любит детективы вообще — *enjoys*."
      },
      {
       "t": "I enjoy cooking with my dad.",
       "c": 1,
       "why": "Люблю готовить с папой вообще — *enjoy*."
      },
      {
       "t": "My friends enjoy going to the cinema.",
       "c": 1,
       "why": "Друзья любят ходить в кино вообще — *enjoy*."
      }
     ],
     "retry": {
      "cols": [
       "Нравится прямо сейчас",
       "Любит вообще"
      ],
      "why": "Continuous (is enjoying) — конкретная ситуация сейчас. Simple (enjoys) — то, что человек любит вообще.",
      "cards": [
       {
        "t": "He's enjoying the party.",
        "c": 0,
        "why": "Вечеринка идёт сейчас — *is enjoying*."
       },
       {
        "t": "The kids are enjoying the show.",
        "c": 0,
        "why": "Шоу идёт сейчас — *are enjoying*."
       },
       {
        "t": "I'm enjoying this pizza!",
        "c": 0,
        "why": "Эта пицца, прямо сейчас — *am enjoying*."
       },
       {
        "t": "Jack really enjoys reading crime novels.",
        "c": 1,
        "why": "Джек любит детективы вообще — *enjoys*."
       },
       {
        "t": "We enjoy long bike rides.",
        "c": 1,
        "why": "Любим велопрогулки вообще — *enjoy*."
       },
       {
        "t": "Mum enjoys gardening.",
        "c": 1,
        "why": "Мама любит работать в саду вообще — *enjoys*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение в Continuous — смысл не изменится. Сокращения ('s, 're) тоже засчитаем.",
   "hint": "Continuous: am / is / are + глагол с -ing. В вопросе am / is / are ставим перед тем, кто действует.",
   "items": [
    {
     "src": "My back aches.",
     "task": "Перепиши в Continuous.",
     "answers": [
      "My back is aching.",
      "My back's aching."
     ],
     "why": "*aches* → *is aching*: am / is / are + глагол с -ing. Смысл тот же.",
     "wrong": [
      {
       "a": [
        "My back is ache.",
        "My back aching."
       ],
       "why": "Continuous — это *is* + глагол с -ing: *My back is aching*."
      },
      {
       "a": [
        "My back are aching."
       ],
       "why": "*My back* — она (it): нужно *is*: *My back is aching*."
      }
     ],
     "other": "Нужно: My back is aching.",
     "retry": {
      "src": "You look very smart today.",
      "task": "Перепиши в Continuous.",
      "answers": [
       "You are looking very smart today.",
       "You're looking very smart today."
      ],
      "why": "*look* → *are looking*: смысл тот же — «ты отлично выглядишь».",
      "wrong": [
       {
        "a": [
         "You are look very smart today.",
         "You looking very smart today."
        ],
        "why": "Continuous — это *are* + глагол с -ing: *You are looking*."
       },
       {
        "a": [
         "You is looking very smart today."
        ],
        "why": "С *you* — *are*: You are looking."
       }
      ],
      "other": "Нужно: You are looking very smart today."
     }
    },
    {
     "src": "Do you feel better now?",
     "task": "Перепиши в Continuous.",
     "answers": [
      "Are you feeling better now?"
     ],
     "why": "В вопросе Continuous *are* стоит перед you, глагол с -ing: *Are you feeling better now?*",
     "wrong": [
      {
       "a": [
        "Do you feeling better now?"
       ],
       "why": "С -ing вопрос строится через *are*, а не do: *Are you feeling…?*"
      },
      {
       "a": [
        "Are you feel better now?"
       ],
       "why": "После *are you* нужен глагол с -ing: *feeling*."
      },
      {
       "a": [
        "You are feeling better now?"
       ],
       "why": "В вопросе *are* ставим перед you: *Are you feeling…?*"
      }
     ],
     "other": "Нужно: Are you feeling better now?",
     "retry": {
      "src": "My eyes hurt.",
      "task": "Перепиши в Continuous.",
      "answers": [
       "My eyes are hurting."
      ],
      "why": "*hurt* → *are hurting* (eyes — их две, поэтому are). Смысл тот же.",
      "wrong": [
       {
        "a": [
         "My eyes are hurt."
        ],
        "why": "*are hurt* значит «травмированы». «Болят» — *are hurting*."
       },
       {
        "a": [
         "My eyes is hurting."
        ],
        "why": "*eyes* — их много: нужно *are*."
       }
      ],
      "other": "Нужно: My eyes are hurting."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Только look (выглядеть), feel (чувствовать себя), hurt и ache бывают и в Simple, и в Continuous с одинаковым смыслом.",
   "items": [
    {
     "q": "Четыре глагола можно поставить и в Simple, и в Continuous — смысл не изменится. Какой лишний?",
     "cards": [
      {
       "t": "look (выглядеть)",
       "why": "Подходит: You look / You're looking great — одно и то же."
      },
      {
       "t": "feel (чувствовать себя)",
       "why": "Подходит: I feel / I'm feeling tired — одно и то же."
      },
      {
       "t": "hurt",
       "why": "Подходит: My leg hurts / is hurting — одно и то же."
      },
      {
       "t": "ache",
       "why": "Подходит: My head aches / is aching — одно и то же."
      },
      {
       "t": "know",
       "ok": true,
       "why": "*know* — только Simple: I know, а I'm knowing — ошибка. Он лишний."
      }
     ],
     "why": "look, feel, hurt, ache — исключения: обе формы правильные. know в Continuous не бывает.",
     "retry": {
      "q": "Где обе формы правильные и значат одно и то же? Найди пару, где это не так.",
      "cards": [
       {
        "t": "My leg hurts / is hurting.",
        "why": "Подходит: обе формы верны, смысл один."
       },
       {
        "t": "You look / are looking tired.",
        "why": "Подходит: обе формы верны, смысл один."
       },
       {
        "t": "I feel / am feeling sad.",
        "why": "Подходит: обе формы верны, смысл один."
       },
       {
        "t": "My head aches / is aching.",
        "why": "Подходит: обе формы верны, смысл один."
       },
       {
        "t": "I want / am wanting a drink.",
        "ok": true,
        "why": "*want* — только Simple: I want a drink. *I'm wanting* — ошибка. Эта пара лишняя."
       }
      ],
      "why": "look, feel, hurt, ache — обе формы правильные. want в Continuous не бывает."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Можно и с -ing",
   "hint": "Ищи только look (выглядеть), feel (чувствовать себя), hurt и ache.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые можно поставить в Continuous без изменения смысла.",
     "text": "Oliver is ill today. His head aches and his throat hurts. He looks pale and he feels tired. He wants some hot tea and he knows he needs rest.",
     "ok": [
      6,
      10,
      12,
      16
     ],
     "notes": {
      "6": "*aches* = *is aching* — смысл тот же.",
      "10": "*hurts* = *is hurting* — смысл тот же.",
      "12": "*looks* (выглядит) = *is looking* — смысл тот же.",
      "16": "*feels* (чувствует себя) = *is feeling* — смысл тот же.",
      "19": "*want* — только Simple: is wanting — ошибка.",
      "25": "*know* — только Simple: is knowing — ошибка.",
      "27": "*need* — только Simple: is needing — ошибка.",
      "1": "*is ill* — здесь is — глагол be, его не трогаем."
     },
     "why": "look, feel, hurt, ache можно и в Simple, и в Continuous. want, know, need — только Simple.",
     "retry": {
      "task": "Нажми на все глаголы, которые можно поставить в Continuous без изменения смысла.",
      "text": "After the race Lily feels exhausted. Her legs ache and her feet hurt. She looks very red, but she wants to run again. She believes she can win.",
      "ok": [
       4,
       8,
       12,
       14
      ],
      "notes": {
       "4": "*feels* = *is feeling* — смысл тот же.",
       "8": "*ache* = *are aching* — смысл тот же.",
       "12": "*hurt* = *are hurting* — смысл тот же.",
       "14": "*looks* (выглядит) = *is looking* — смысл тот же.",
       "19": "*want* — только Simple.",
       "24": "*believe* — только Simple: is believing — ошибка."
      },
      "why": "look, feel, hurt, ache можно и в Simple, и в Continuous. want, believe — только Simple."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "После am / is / are — глагол с -ing. В Simple у he / she / it — окончание -s, у they / I / you — без -s.",
   "items": [
    {
     "s": "My head is ache after the long day.",
     "bad": 3,
     "fix": [
      "aching"
     ],
     "why": "После *is* нужен глагол с -ing: *My head is aching* (или без is: My head aches).",
     "wrong": [
      {
       "a": [
        "aches"
       ],
       "why": "После *is* окончание -s не ставят — нужен глагол с -ing: *aching*."
      }
     ],
     "pick": {
      "2": "*is* можно оставить: ache бывает и в Continuous. Ошибка в форме глагола после is."
     },
     "retry": {
      "s": "Your hair is look great today!",
      "bad": 3,
      "fix": [
       "looking"
      ],
      "why": "После *is* нужен глагол с -ing: *Your hair is looking great* (или: Your hair looks great).",
      "wrong": [
       {
        "a": [
         "looks"
        ],
        "why": "После *is* окончание -s не ставят — нужен глагол с -ing: *looking*."
       }
      ],
      "pick": {
       "2": "*is* можно оставить: look бывает и в Continuous. Ошибка в форме глагола после is."
      }
     }
    },
    {
     "s": "Are you enjoy the party?",
     "bad": 2,
     "fix": [
      "enjoying"
     ],
     "why": "Вечеринка идёт сейчас: *Are you enjoying the party?*",
     "wrong": [
      {
       "a": [
        "enjoys"
       ],
       "why": "После *are you* нужен глагол с -ing: *enjoying*."
      }
     ],
     "pick": {
      "0": "*Are* на месте: вопрос про удовольствие прямо сейчас. Ошибка в форме глагола."
     },
     "retry": {
      "s": "We are enjoy the trip so much!",
      "bad": 2,
      "fix": [
       "enjoying"
      ],
      "why": "Поездка идёт сейчас: *We are enjoying the trip*.",
      "wrong": [
       {
        "a": [
         "enjoys"
        ],
        "why": "После *are* нужен глагол с -ing: *enjoying*."
       }
      ],
      "pick": {
       "1": "*are* на месте: удовольствие прямо сейчас. Ошибка в форме глагола."
      }
     }
    },
    {
     "s": "She feel very happy today.",
     "bad": 1,
     "fix": [
      "feels",
      "is feeling",
      "'s feeling"
     ],
     "why": "*She* — она: *She feels* (или *She is feeling*).",
     "wrong": [
      {
       "a": [
        "feeling"
       ],
       "why": "Без *is* так нельзя: *feels* или *is feeling*."
      }
     ],
     "retry": {
      "s": "My legs aches after the match.",
      "bad": 2,
      "fix": [
       "ache",
       "are aching",
       "'re aching"
      ],
      "why": "*My legs* — их много: без -s, *My legs ache* (или *are aching*).",
      "wrong": [
       {
        "a": [
         "aching"
        ],
        "why": "Без *are* так нельзя: *ache* или *are aching*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "enjoy сейчас — am / is / are + enjoying. feel, hurt, ache — можно с -ing: am / is / are + глагол с -ing.",
   "items": [
    {
     "ru": "Нам очень нравится эта вечеринка (сейчас).",
     "words": [
      "We",
      "are",
      "really",
      "enjoying",
      "this",
      "party"
     ],
     "answer": "We are really enjoying this party.",
     "why": "Вечеринка идёт сейчас — *are enjoying*. *really* — между are и enjoying.",
     "extra": [
      "like"
     ],
     "extraWhy": {
      "like": "*like* в Continuous не ставят. Удовольствие сейчас — *enjoying*."
     },
     "other": "Начни с We are, потом really и глагол с -ing.",
     "retry": {
      "ru": "Тебе нравится фильм?",
      "words": [
       "Are",
       "you",
       "enjoying",
       "the",
       "film"
      ],
      "answer": "Are you enjoying the film?",
      "why": "Фильм идёт сейчас — *Are you enjoying…?*",
      "extra": [
       "like"
      ],
      "extraWhy": {
       "like": "*like* в Continuous не ставят. Нравится сейчас — *enjoying*."
      },
      "other": "Начни с Are you + глагол с -ing."
     }
    },
    {
     "ru": "Как ты себя чувствуешь сегодня?",
     "words": [
      "How",
      "are",
      "you",
      "feeling",
      "today"
     ],
     "answer": "How are you feeling today?",
     "why": "*feel* можно в Continuous: *How are you feeling today?* (= How do you feel today?)",
     "extra": [
      "do"
     ],
     "extraWhy": {
      "do": "Со словом *feeling* вопрос строится через *are*. *How do you feel?* тоже верно, но здесь дано feeling."
     },
     "other": "Начни с How are you + глагол с -ing.",
     "retry": {
      "ru": "У меня болит спина после футбольной тренировки.",
      "words": [
       "My",
       "back",
       "is",
       "aching",
       "after",
       "football",
       "practice"
      ],
      "answer": "My back is aching after football practice.",
      "why": "*ache* можно в Continuous: *My back is aching* (= My back aches).",
      "extra": [
       "ache"
      ],
      "extraWhy": {
       "ache": "*ache* без -ing после is не ставят. Нужно *is aching*."
      },
      "alt": [
       "After football practice my back is aching."
      ],
      "other": "Начни с My back is + глагол с -ing."
     }
    }
   ]
  }
 ]
};
