/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-stative-verbs-exceptions",
 "grade": 8,
 "group": "10+",
 "module": "Module 1 · Socialising",
 "topic": "Stative verbs",
 "title": "Глаголы состояния: исключения (look, feel, hurt, ache, enjoy)",
 "memo": {
  "rule": "Четыре глагола можно ставить и в Simple, и в Continuous — смысл *не меняется*: {b:look} (выглядеть), {b:feel} (чувствовать себя), {b:hurt} и {b:ache} (болеть). А {b:enjoy} в Continuous — это удовольствие *прямо сейчас*, от чего-то конкретного.",
  "table": {
   "head": [
    "",
    "Оба варианта верны"
   ],
   "rows": [
    [
     "*look*\nвыглядеть",
     "He {b:looks} tired.\nHe{o:'s looking} tired.\nОн выглядит усталым."
    ],
    [
     "*feel*\nчувствовать себя",
     "I {b:feel} better.\nI{o:'m feeling} better.\nМне уже лучше."
    ],
    [
     "*hurt*\nболеть",
     "My leg {b:hurts}.\nMy leg {o:is hurting}.\nУ меня болит нога."
    ],
    [
     "*ache*\nболеть, ныть",
     "My back {b:aches}.\nMy back {o:is aching}.\nУ меня болит спина."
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
      "*Вообще*\nвсегда",
      "Sheila really {b:enjoys} warm summer days.\nШейла очень любит тёплые летние дни."
     ],
     [
      "*Прямо сейчас*\nконкретное",
      "She{o:'s enjoying} a glass of lemonade.\nОна с удовольствием пьёт лимонад."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My head is ache.",
    "good": "My head aches. / My head is aching.",
    "why": "После is — глагол с *-ing*; или просто *aches*."
   },
   {
    "bad": "I feeling ill today.",
    "good": "I feel ill today. / I'm feeling ill today.",
    "why": "Без am нельзя: *I'm feeling* — или просто *I feel*."
   },
   {
    "bad": "We're enjoy the party!",
    "good": "We're enjoying the party!",
    "why": "После are — глагол с *-ing*."
   }
  ],
  "remember": "look, feel, hurt, ache — *оба варианта верны*. enjoy + {o:-ing} — удовольствие прямо сейчас: I{o:'m enjoying} the film!",
  "note": "feel здесь — о самочувствии и настроении (I feel tired, I'm feeling happy). feel «на ощупь» (It feels soft) — только Simple. look здесь — «выглядеть»; look at — «смотреть на».",
  "examples": [
   {
    "en": "You look great today! / You're looking great today!",
    "ru": "Ты сегодня отлично выглядишь!"
   },
   {
    "en": "How are you feeling today?",
    "ru": "Как ты себя сегодня чувствуешь?"
   },
   {
    "en": "My head aches. / My head is aching.",
    "ru": "У меня болит голова."
   },
   {
    "en": "Are you enjoying the concert?",
    "ru": "Тебе нравится концерт?"
   }
  ]
 },
 "exercises": [
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "look, feel, hurt, ache — можно и в Simple, и в Continuous. Только Continuous должен быть полным: am / is / are + -ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "look, feel, hurt, ache — оба варианта верны; enjoy + -ing — удовольствие сейчас. Но в Continuous нужны и am / is / are, и -ing.",
     "rows": [
      {
       "s": "You look tired.",
       "ok": true,
       "why": "look — можно в Simple. Всё верно.",
       "brief": "look — верно."
      },
      {
       "s": "You're looking tired.",
       "ok": true,
       "why": "look — можно и в Continuous, смысл тот же. Всё верно.",
       "brief": "are looking — тоже верно."
      },
      {
       "s": "My head is ache.",
       "ok": false,
       "why": "После is — глагол с -ing: My head *is aching* (или просто My head *aches*).",
       "brief": "Нужно is aching или aches."
      },
      {
       "s": "I'm feeling much better today.",
       "ok": true,
       "why": "feel — можно в Continuous. Всё верно.",
       "brief": "I'm feeling — верно."
      },
      {
       "s": "My arm hurting.",
       "ok": false,
       "why": "Без is нельзя: My arm *is hurting* (или My arm *hurts*).",
       "brief": "Нужно is hurting или hurts."
      },
      {
       "s": "We're enjoying the concert!",
       "ok": true,
       "why": "enjoy + -ing — удовольствие прямо сейчас. Всё верно.",
       "brief": "enjoying — сейчас, верно."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "look, feel, hurt, ache — оба варианта верны; enjoy + -ing — удовольствие сейчас. Но в Continuous нужны и am / is / are, и -ing.",
      "rows": [
       {
        "s": "How are you feeling today?",
        "ok": true,
        "why": "feel — можно в Continuous. Всё верно.",
        "brief": "are you feeling — верно."
       },
       {
        "s": "How do you feel today?",
        "ok": true,
        "why": "feel — можно и в Simple, смысл тот же. Всё верно.",
        "brief": "do you feel — тоже верно."
       },
       {
        "s": "My knee are hurting.",
        "ok": false,
        "why": "my knee — одно колено (it): My knee *is hurting*.",
        "brief": "Нужно is hurting."
       },
       {
        "s": "She looks lovely in that dress.",
        "ok": true,
        "why": "look = «выглядеть» — можно в Simple. Всё верно.",
        "brief": "looks — верно."
       },
       {
        "s": "My ears is aching.",
        "ok": false,
        "why": "my ears — их два (they): My ears *are aching* (или My ears *ache*).",
        "brief": "Нужно are aching или ache."
       },
       {
        "s": "I'm enjoy my holiday.",
        "ok": false,
        "why": "После I'm — глагол с -ing: I'm *enjoying* my holiday.",
        "brief": "Нужно enjoying."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Где ошибка? Что сказать?",
   "hint": "look, feel, hurt, ache: Simple и Continuous значат одно и то же — ошибка только в неполной форме. enjoy + -ing — удовольствие прямо сейчас; enjoy без -ing — «люблю вообще».",
   "items": [
    {
     "q": "Какое предложение *с ошибкой*?",
     "opts": [
      {
       "t": "You're look great today.",
       "ok": true,
       "why": "После you're нужен глагол с -ing: You're *looking* great — или просто You *look* great."
      },
      {
       "t": "You look great today.",
       "why": "Это верно: look можно в Simple."
      },
      {
       "t": "You're looking great today.",
       "why": "Это верно: look можно и в Continuous, смысл тот же."
      }
     ],
     "retry": {
      "q": "Какое предложение *с ошибкой*?",
      "opts": [
       {
        "t": "My back is ache.",
        "ok": true,
        "why": "После is нужен глагол с -ing: My back *is aching* — или просто My back *aches*."
       },
       {
        "t": "My back aches.",
        "why": "Это верно: ache можно в Simple."
       },
       {
        "t": "My back is aching.",
        "why": "Это верно: ache можно и в Continuous, смысл тот же."
       }
      ]
     }
    },
    {
     "q": "Какое предложение *с ошибкой*?",
     "opts": [
      {
       "t": "I feeling much better now.",
       "ok": true,
       "why": "Без am нельзя: *I'm feeling* — или просто *I feel*."
      },
      {
       "t": "I feel much better now.",
       "why": "Это верно: feel можно в Simple."
      },
      {
       "t": "I'm feeling much better now.",
       "why": "Это верно: feel можно и в Continuous."
      }
     ],
     "retry": {
      "q": "Какое предложение *с ошибкой*?",
      "opts": [
       {
        "t": "My foot are hurting.",
        "ok": true,
        "why": "my foot — одна нога (it): My foot *is hurting*."
       },
       {
        "t": "My foot hurts.",
        "why": "Это верно: hurt можно в Simple."
       },
       {
        "t": "My foot is hurting.",
        "why": "Это верно: hurt можно и в Continuous."
       }
      ]
     }
    },
    {
     "q": "Ты на концерте, и тебе прямо сейчас очень нравится. Что скажешь?",
     "opts": [
      {
       "t": "I'm enjoying the concert!",
       "ok": true,
       "why": "Удовольствие прямо сейчас, от этого концерта: *I'm enjoying*."
      },
      {
       "t": "I enjoy concerts.",
       "why": "Это «я вообще люблю концерты», а не про этот концерт сейчас."
      },
      {
       "t": "I enjoying the concert!",
       "why": "Без am нельзя: *I'm enjoying*."
      }
     ],
     "retry": {
      "q": "Ты рассказываешь, что *вообще* очень любишь летние каникулы. Что скажешь?",
      "opts": [
       {
        "t": "I really enjoy summer holidays.",
        "ok": true,
        "why": "Вообще, всегда — Simple: *I really enjoy*."
       },
       {
        "t": "I'm really enjoying summer holidays.",
        "why": "Continuous — про удовольствие прямо сейчас. А «вообще люблю» — *I really enjoy*."
       },
       {
        "t": "I really enjoys summer holidays.",
        "why": "С I окончание -s не нужно: *I really enjoy*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "enjoy: вообще или прямо сейчас?",
   "hint": "enjoy без -ing — «люблю, мне нравится вообще». am / is / are enjoying — удовольствие прямо сейчас, от конкретной вещи.",
   "items": [
    {
     "cols": [
      "Вообще, всегда",
      "Прямо сейчас"
     ],
     "why": "enjoys / enjoy — вообще; is / are / am enjoying — прямо сейчас.",
     "cards": [
      {
       "t": "Sheila enjoys warm summer days.",
       "c": 0,
       "why": "*enjoys* — Шейла вообще любит тёплые дни."
      },
      {
       "t": "My dad enjoys fishing.",
       "c": 0,
       "why": "*enjoys* — папа вообще любит рыбалку."
      },
      {
       "t": "I enjoy reading detective stories.",
       "c": 0,
       "why": "*enjoy* — я вообще люблю детективы."
      },
      {
       "t": "She's enjoying a glass of lemonade.",
       "c": 1,
       "why": "*is enjoying* — пьёт лимонад с удовольствием прямо сейчас."
      },
      {
       "t": "We're enjoying the sunshine on the beach.",
       "c": 1,
       "why": "*are enjoying* — греемся на солнце прямо сейчас."
      },
      {
       "t": "Are you enjoying the party?",
       "c": 1,
       "why": "*Are you enjoying* — спрашиваем про эту вечеринку, сейчас."
      }
     ],
     "retry": {
      "cols": [
       "Вообще, всегда",
       "Прямо сейчас"
      ],
      "why": "enjoys / enjoy — вообще; is / are / am enjoying — прямо сейчас.",
      "cards": [
       {
        "t": "Kate enjoys playing the piano.",
        "c": 0,
        "why": "*enjoys* — Кейт вообще любит играть на пианино."
       },
       {
        "t": "My grandparents enjoy long walks.",
        "c": 0,
        "why": "*enjoy* — бабушка и дедушка вообще любят долгие прогулки."
       },
       {
        "t": "Do you enjoy cooking?",
        "c": 0,
        "why": "*Do you enjoy* — спрашиваем, любишь ли ты вообще готовить."
       },
       {
        "t": "The children are enjoying their ice cream.",
        "c": 1,
        "why": "*are enjoying* — едят мороженое с удовольствием прямо сейчас."
       },
       {
        "t": "I'm really enjoying this film!",
        "c": 1,
        "why": "*am enjoying* — этот фильм, прямо сейчас."
       },
       {
        "t": "Is Max enjoying his holiday in Sochi?",
        "c": 1,
        "why": "*Is Max enjoying* — про эти каникулы, сейчас."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "hint": "look, feel, hurt, ache — подойдёт и Simple, и Continuous (засчитаем оба). enjoy: прямо сейчас — am / is / are enjoying, вообще — enjoy(s).",
   "items": [
    {
     "q": "My tooth ___ (hurt). I need to see a dentist.",
     "answers": [
      "hurts",
      "is hurting",
      "'s hurting"
     ],
     "why": "Можно и *hurts*, и *is hurting* — смысл одинаковый.",
     "wrong": [
      {
       "a": [
        "hurt"
       ],
       "why": "my tooth — один зуб (it): нужно *hurts* или *is hurting*."
      },
      {
       "a": [
        "are hurting"
       ],
       "why": "my tooth — один зуб (it): *is hurting* (или просто *hurts*)."
      }
     ],
     "other": "Одно слово с -s или два: is + hurt с -ing.",
     "retry": {
      "q": "My head ___ (ache). Can I have some water?",
      "answers": [
       "aches",
       "is aching",
       "'s aching"
      ],
      "why": "Можно и *aches*, и *is aching* — смысл одинаковый.",
      "wrong": [
       {
        "a": [
         "ache"
        ],
        "why": "my head — одна (it): нужно *aches* или *is aching*."
       },
       {
        "a": [
         "is ache"
        ],
        "why": "После is — глагол с -ing: *is aching* (или просто *aches*)."
       },
       {
        "a": [
         "is acheing"
        ],
        "why": "У ache перед -ing e выпадает: *aching*."
       }
      ],
      "other": "Одно слово с -s или два: is + ache с -ing."
     }
    },
    {
     "q": "You ___ (look) really happy today!",
     "answers": [
      "look",
      "are looking",
      "'re looking"
     ],
     "why": "Можно и *look*, и *are looking* — смысл одинаковый.",
     "wrong": [
      {
       "a": [
        "looks"
       ],
       "why": "С you окончание -s не нужно: *look* (или *are looking*)."
      },
      {
       "a": [
        "are look"
       ],
       "why": "После are — глагол с -ing: *are looking* (или просто *look*)."
      }
     ],
     "other": "Одно слово или два: are + look с -ing.",
     "retry": {
      "q": "My legs ___ (ache) after the long walk.",
      "answers": [
       "ache",
       "are aching"
      ],
      "why": "Можно и *ache*, и *are aching* — смысл одинаковый.",
      "wrong": [
       {
        "a": [
         "aches",
         "is aching"
        ],
        "why": "my legs — их две (they): *ache* или *are aching*."
       },
       {
        "a": [
         "are acheing"
        ],
        "why": "У ache перед -ing e выпадает: *aching*."
       }
      ],
      "other": "Одно слово или два: are + ache с -ing."
     }
    },
    {
     "q": "Hi Mum! We ___ (enjoy) our holiday by the sea!",
     "answers": [
      "are enjoying",
      "'re enjoying"
     ],
     "why": "Удовольствие прямо сейчас, от этого отдыха: *are enjoying*.",
     "wrong": [
      {
       "a": [
        "enjoy"
       ],
       "why": "Речь об этом отдыхе прямо сейчас — нужно *are enjoying*."
      },
      {
       "a": [
        "is enjoying"
       ],
       "why": "С we нужно are: *are enjoying*."
      },
      {
       "a": [
        "are enjoy"
       ],
       "why": "После are — глагол с -ing: *enjoying*."
      }
     ],
     "other": "Нужно два слова: are + enjoy с -ing.",
     "retry": {
      "q": "My grandpa ___ (enjoy) gardening — he does it every day.",
      "answers": [
       "enjoys"
      ],
      "why": "Вообще любит, каждый день — Simple: *enjoys*.",
      "wrong": [
       {
        "a": [
         "is enjoying",
         "'s enjoying"
        ],
        "why": "Continuous — про удовольствие прямо сейчас. А «вообще любит» — *enjoys*."
       },
       {
        "a": [
         "enjoy"
        ],
        "why": "my grandpa — он, нужно -s: *enjoys*."
       }
      ],
      "other": "Нужно одно слово: enjoy с -s."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как самочувствие?",
   "hint": "look, feel, hurt, ache — Simple и Continuous значат одно и то же. enjoy + -ing — удовольствие прямо сейчас.",
   "items": [
    {
     "names": [
      "Anna",
      "Mike"
     ],
     "scene": "Майк заболел, Анна пришла его навестить.",
     "lines": [
      {
       "who": 0,
       "t": "Hi Mike! How ___ today?",
       "opts": [
        {
         "t": "are you feeling",
         "ok": true,
         "why": "feel можно в Continuous: *How are you feeling?* (можно и How do you feel?)."
        },
        {
         "t": "you are feeling",
         "why": "В вопросе are стоит перед you: *How are you feeling?*"
        },
        {
         "t": "are you feel",
         "why": "После are нужен глагол с -ing: *are you feeling*."
        }
       ]
      },
      {
       "who": 1,
       "t": "A bit better, thanks. But my throat still ___.",
       "opts": [
        {
         "t": "hurts",
         "ok": true,
         "why": "*hurts* — верно (is hurting тоже было бы верно)."
        },
        {
         "t": "hurt",
         "why": "my throat — одно горло (it), нужно -s: *hurts*."
        },
        {
         "t": "are hurting",
         "why": "my throat — одно горло (it): is hurting. Или просто *hurts*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Poor you! Are you bored at home?"
      },
      {
       "who": 1,
       "t": "Not really. I ___ the book you gave me — it's great!",
       "opts": [
        {
         "t": "am enjoying",
         "ok": true,
         "why": "Удовольствие прямо сейчас, от этой книги: *am enjoying*."
        },
        {
         "t": "enjoy",
         "why": "I enjoy — «я вообще люблю». А речь о конкретной книге сейчас: *am enjoying*."
        },
        {
         "t": "enjoying",
         "why": "Без am нельзя: *I am enjoying*."
        }
       ]
      },
      {
       "who": 0,
       "t": "I'm so glad! And you ___ much better than yesterday.",
       "opts": [
        {
         "t": "look",
         "ok": true,
         "why": "*look* — верно (are looking тоже было бы верно)."
        },
        {
         "t": "looks",
         "why": "С you окончание -s не нужно: *look*."
        },
        {
         "t": "are look",
         "why": "После are — глагол с -ing: are looking. Или просто *look*."
        }
       ]
      }
     ],
     "why": "How are you feeling? My throat hurts. You look better. А книга — I am enjoying (сейчас).",
     "retry": {
      "names": [
       "Grandma",
       "Leo"
      ],
      "scene": "Лео пришёл к бабушке после футбольного матча.",
      "lines": [
       {
        "who": 0,
        "t": "Leo, you ___ tired. Are you OK?",
        "opts": [
         {
          "t": "look",
          "ok": true,
          "why": "*look* — верно (are looking тоже было бы верно)."
         },
         {
          "t": "looks",
          "why": "С you окончание -s не нужно: *look*."
         },
         {
          "t": "are look",
          "why": "После are — глагол с -ing: are looking. Или просто *look*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I'm fine, Grandma. But my legs ___ after the match.",
        "opts": [
         {
          "t": "are aching",
          "ok": true,
          "why": "*are aching* — верно (ache тоже было бы верно)."
         },
         {
          "t": "is aching",
          "why": "my legs — их две (they): *are aching*."
         },
         {
          "t": "aching",
          "why": "Без are нельзя: *are aching*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Sit down and have some tea and cake."
       },
       {
        "who": 1,
        "t": "Thanks! Mmm, I ___ this cake — it's delicious!",
        "opts": [
         {
          "t": "am enjoying",
          "ok": true,
          "why": "Удовольствие прямо сейчас, от этого торта: *am enjoying*."
         },
         {
          "t": "enjoy",
          "why": "I enjoy — «я вообще люблю». А речь о торте, который он ест сейчас: *am enjoying*."
         },
         {
          "t": "am enjoy",
          "why": "После am — глагол с -ing: *enjoying*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And how ___ about the game?",
        "opts": [
         {
          "t": "are you feeling",
          "ok": true,
          "why": "feel можно в Continuous: *How are you feeling?*"
         },
         {
          "t": "you are feeling",
          "why": "В вопросе are стоит перед you: *are you feeling*."
         },
         {
          "t": "are you feel",
          "why": "После are нужен глагол с -ing: *are you feeling*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Great! We won!"
       }
      ],
      "why": "You look tired. My legs are aching. How are you feeling? А торт — I am enjoying (сейчас)."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Найди пару с тем же смыслом",
   "hint": "look, feel, hurt, ache: Simple и Continuous значат одно и то же. Ищи тот же глагол в другой форме.",
   "items": [
    {
     "pairs": [
      {
       "l": "He looks tired.",
       "r": "He's looking tired.",
       "why": "looks = is looking — «выглядит», смысл тот же."
      },
      {
       "l": "My arm hurts.",
       "r": "My arm is hurting.",
       "why": "hurts = is hurting — «болит», смысл тот же."
      },
      {
       "l": "I feel ill.",
       "r": "I'm feeling ill.",
       "why": "feel = am feeling — «чувствую себя», смысл тот же."
      },
      {
       "l": "My back aches.",
       "r": "My back is aching.",
       "why": "aches = is aching — «болит», смысл тот же."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "You look happy.",
        "r": "You're looking happy.",
        "why": "look = are looking — «выглядишь», смысл тот же."
       },
       {
        "l": "My eyes hurt.",
        "r": "My eyes are hurting.",
        "why": "hurt = are hurting — «болят», смысл тот же."
       },
       {
        "l": "She feels sad.",
        "r": "She's feeling sad.",
        "why": "feels = is feeling — «ей грустно», смысл тот же."
       },
       {
        "l": "His tooth aches.",
        "r": "His tooth is aching.",
        "why": "aches = is aching — «болит», смысл тот же."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Можно и так, и так",
   "hint": "Без изменения смысла в Continuous можно поставить глаголы о том, как кто-то выглядит, как себя чувствует и что у него болит. Знать, нуждаться, хотеть, любить — только Simple.",
   "items": [
    {
     "task": "Нажми на глаголы, которые можно поставить и в Continuous, а смысл *не изменится*.",
     "text": "Ben looks tired today. He feels ill, his head aches and his eyes hurt. He knows he needs some rest, but he wants to finish his game.",
     "ok": [
      1,
      5,
      9,
      13
     ],
     "notes": {
      "15": "*knows* — know только в Simple: He's knowing — ошибка.",
      "17": "*needs* — need только в Simple: He's needing — ошибка.",
      "22": "*wants* — want только в Simple: He's wanting — ошибка."
     },
     "why": "looks = is looking, feels = is feeling, aches = is aching, hurt = are hurting. А know, need, want — только Simple.",
     "retry": {
      "task": "Нажми на глаголы, которые можно поставить и в Continuous, а смысл *не изменится*.",
      "text": "Mia's grandma looks very happy today. She feels much better, and her back doesn't hurt any more. She loves her new garden and wants to show it to everyone.",
      "ok": [
       2,
       7,
       14
      ],
      "notes": {
       "18": "*loves* — love только в Simple: She's loving — ошибка.",
       "23": "*wants* — want только в Simple: She's wanting — ошибка."
      },
      "why": "looks = is looking, feels = is feeling, doesn't hurt = isn't hurting. А love, want — только Simple."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "В Continuous нужны и am / is / are, и -ing. Если сомневаешься — для look, feel, hurt, ache подойдёт и Simple.",
   "items": [
    {
     "s": "My knee is ache after the match.",
     "bad": 3,
     "fix": [
      "aching"
     ],
     "why": "После is нужен глагол с -ing: My knee is *aching*.",
     "wrong": [
      {
       "a": [
        "aches"
       ],
       "why": "После is — только глагол с -ing: *aching*. (Без is было бы My knee aches.)"
      },
      {
       "a": [
        "acheing"
       ],
       "why": "У ache перед -ing e выпадает: *aching*."
      }
     ],
     "retry": {
      "s": "My stomach is ache.",
      "bad": 3,
      "fix": [
       "aching"
      ],
      "why": "После is нужен глагол с -ing: My stomach is *aching*.",
      "wrong": [
       {
        "a": [
         "acheing"
        ],
        "why": "У ache перед -ing e выпадает: *aching*."
       },
       {
        "a": [
         "aches"
        ],
        "why": "После is — только глагол с -ing: *aching*."
       }
      ]
     }
    },
    {
     "s": "I enjoying the party very much!",
     "bad": 1,
     "fix": [
      "am enjoying",
      "'m enjoying"
     ],
     "why": "Без am нельзя: I *am enjoying* the party.",
     "wrong": [
      {
       "a": [
        "enjoy"
       ],
       "why": "Удовольствие прямо сейчас, от этой вечеринки — нужно *am enjoying*."
      },
      {
       "a": [
        "is enjoying",
        "are enjoying"
       ],
       "why": "С I нужно am: *am enjoying*."
      }
     ],
     "retry": {
      "s": "We enjoying our trip to London!",
      "bad": 1,
      "fix": [
       "are enjoying",
       "'re enjoying"
      ],
      "why": "Без are нельзя: We *are enjoying* our trip.",
      "wrong": [
       {
        "a": [
         "enjoy"
        ],
        "why": "Удовольствие прямо сейчас, от этой поездки — нужно *are enjoying*."
       },
       {
        "a": [
         "is enjoying"
        ],
        "why": "С we нужно are: *are enjoying*."
       }
      ]
     }
    },
    {
     "s": "She look really nice in her new dress.",
     "bad": 1,
     "fix": [
      "looks",
      "is looking",
      "'s looking"
     ],
     "why": "she — нужно -s: She *looks* nice (или She *is looking* nice — тоже верно).",
     "wrong": [
      {
       "a": [
        "looking"
       ],
       "why": "Без is нельзя: *is looking* — или просто *looks*."
      }
     ],
     "retry": {
      "s": "My grandpa feel much better today.",
      "bad": 2,
      "fix": [
       "feels",
       "is feeling",
       "'s feeling"
      ],
      "why": "my grandpa — он, нужно -s: He *feels* better (или *is feeling* — тоже верно).",
      "wrong": [
       {
        "a": [
         "feeling"
        ],
        "why": "Без is нельзя: *is feeling* — или просто *feels*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши по-другому",
   "hint": "look, feel, hurt, ache: am / is / are + -ing — смысл тот же. enjoy + -ing — удовольствие прямо сейчас.",
   "items": [
    {
     "src": "You look great today.",
     "task": "Перепиши в Continuous — смысл не изменится.",
     "answers": [
      "You're looking great today.",
      "You are looking great today."
     ],
     "why": "look можно в Continuous: *You're looking* great today.",
     "wrong": [
      {
       "a": [
        "You're look great today.",
        "You are look great today."
       ],
       "why": "После are — глагол с -ing: *looking*."
      },
      {
       "a": [
        "You looking great today."
       ],
       "why": "Без are нельзя: *You're looking*."
      }
     ],
     "other": "Нужно: You're looking great today.",
     "retry": {
      "src": "My back aches.",
      "task": "Перепиши в Continuous — смысл не изменится.",
      "answers": [
       "My back is aching.",
       "My back's aching."
      ],
      "why": "ache можно в Continuous: My back *is aching*.",
      "wrong": [
       {
        "a": [
         "My back is ache."
        ],
        "why": "После is — глагол с -ing: *aching*."
       },
       {
        "a": [
         "My back is acheing."
        ],
        "why": "У ache перед -ing e выпадает: *aching*."
       }
      ],
      "other": "Нужно: My back is aching."
     }
    },
    {
     "src": "We enjoy the sunshine. (прямо сейчас, на пляже)",
     "task": "Скажи, что вы наслаждаетесь солнцем прямо сейчас.",
     "answers": [
      "We're enjoying the sunshine.",
      "We are enjoying the sunshine.",
      "We're enjoying the sunshine now.",
      "We are enjoying the sunshine now.",
      "We're enjoying the sunshine right now.",
      "We are enjoying the sunshine right now."
     ],
     "why": "Удовольствие прямо сейчас: *We're enjoying* the sunshine.",
     "wrong": [
      {
       "a": [
        "We enjoy the sunshine."
       ],
       "why": "Так звучит «мы вообще любим солнце». Прямо сейчас — *We're enjoying*."
      },
      {
       "a": [
        "We're enjoy the sunshine.",
        "We are enjoy the sunshine."
       ],
       "why": "После are — глагол с -ing: *enjoying*."
      }
     ],
     "other": "Нужно: We're enjoying the sunshine.",
     "retry": {
      "src": "Kate enjoys her lemonade. (прямо сейчас, в кафе)",
      "task": "Скажи, что Кейт с удовольствием пьёт лимонад прямо сейчас.",
      "answers": [
       "Kate is enjoying her lemonade.",
       "Kate's enjoying her lemonade.",
       "Kate is enjoying her lemonade now.",
       "Kate's enjoying her lemonade now.",
       "Kate is enjoying her lemonade right now.",
       "Kate's enjoying her lemonade right now."
      ],
      "why": "Удовольствие прямо сейчас: Kate *is enjoying* her lemonade.",
      "wrong": [
       {
        "a": [
         "Kate enjoys her lemonade."
        ],
        "why": "Так звучит «вообще». Прямо сейчас — *is enjoying*."
       },
       {
        "a": [
         "Kate is enjoy her lemonade."
        ],
        "why": "После is — глагол с -ing: *enjoying*."
       }
      ],
      "other": "Нужно: Kate is enjoying her lemonade."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "am / is / are + глагол с -ing. В вопросе am / is / are стоит в начале.",
   "items": [
    {
     "ru": "Сегодня я чувствую себя гораздо лучше.",
     "words": [
      "I'm",
      "feeling",
      "much",
      "better",
      "today."
     ],
     "extra": [
      "feels"
     ],
     "answer": "I'm feeling much better today.",
     "alt": [
      "Today I'm feeling much better."
     ],
     "why": "feel можно в Continuous: *I'm feeling* much better.",
     "extraWhy": {
      "feels": "После I'm нужен глагол с -ing: *feeling*."
     },
     "wrong": [
      {
       "a": "I'm much better feeling today.",
       "why": "Глагол с -ing стоит сразу после I'm: *I'm feeling much better*."
      }
     ],
     "other": "Начни с I'm feeling …",
     "retry": {
      "ru": "Тебе нравится вечеринка?",
      "words": [
       "Are",
       "you",
       "enjoying",
       "the",
       "party?"
      ],
      "extra": [
       "enjoy"
      ],
      "answer": "Are you enjoying the party?",
      "why": "Про эту вечеринку, прямо сейчас: *Are you enjoying* …?",
      "extraWhy": {
       "enjoy": "После Are you нужен глагол с -ing: *enjoying*."
      },
      "wrong": [
       {
        "a": "You are enjoying the party?",
        "why": "В вопросе are стоит в начале: *Are you enjoying* …?"
       }
      ],
      "other": "Начни с Are you …"
     }
    },
    {
     "ru": "У меня болит спина.",
     "words": [
      "My",
      "back",
      "is",
      "aching."
     ],
     "answer": "My back is aching.",
     "why": "ache можно в Continuous: My back *is aching*.",
     "wrong": [
      {
       "a": "My back aching is.",
       "why": "Сначала is, потом глагол с -ing: *is aching*."
      }
     ],
     "other": "Начни с My back is …",
     "retry": {
      "ru": "Он выглядит счастливым.",
      "words": [
       "He",
       "is",
       "looking",
       "happy."
      ],
      "answer": "He is looking happy.",
      "why": "look можно в Continuous: He *is looking* happy.",
      "wrong": [
       {
        "a": "He looking is happy.",
        "why": "Сначала is, потом глагол с -ing: *is looking*."
       }
      ],
      "other": "Начни с He is …"
     }
    }
   ]
  }
 ]
};
