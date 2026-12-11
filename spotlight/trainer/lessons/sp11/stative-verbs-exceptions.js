/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-stative-verbs-exceptions",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Stative verbs",
 "title": "Исключения: look, feel, hurt, ache и enjoy в Continuous",
 "memo": {
  "rule": "Глаголы состояния обычно не ставят в Continuous (I like, I want). Но {b:look}, {b:feel}, {b:hurt}, {b:ache} можно и в Simple, и в Continuous — смысл *не меняется*. А {b:enjoy} в Continuous — это удовольствие *прямо сейчас*.",
  "table": {
   "head": [
    "",
    "Simple",
    "Continuous"
   ],
   "rows": [
    [
     "*look*\nвыглядеть",
     "You {b:look} tired.\nТы выглядишь усталым.",
     "You{o:'re looking} tired.\n{g:= то же самое}"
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
     "My tooth {b:aches}.\nУ меня болит зуб.",
     "My tooth {o:is aching}.\n{g:= то же самое}"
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
      "Jack {b:enjoys} reading crime novels.\nДжек любит читать детективы."
     ],
     [
      "{o:am / is / are enjoying}\nнравится прямо сейчас",
      "We{o:'re enjoying} the party!\nНам очень нравится вечеринка!"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I'm liking this film.",
    "good": "I like this film. / I'm enjoying this film.",
    "why": "*like* в Continuous не бывает. «Нравится прямо сейчас» — *enjoying*."
   },
   {
    "bad": "My back is ache.",
    "good": "My back aches. / My back is aching.",
    "why": "После is — глагол с *-ing*. Или просто *aches*."
   },
   {
    "bad": "Grandpa is enjoying fishing every Sunday.",
    "good": "Grandpa enjoys fishing every Sunday.",
    "why": "every Sunday — «вообще, обычно»: *enjoys*."
   }
  ],
  "remember": "*look, feel, hurt, ache* — верны обе формы, выбирай любую. *enjoy* в Continuous ({o:am / is / are enjoying}) — только когда удовольствие {o:прямо сейчас}.",
  "note": "look здесь — «выглядеть», feel — «чувствовать себя» (усталость, радость, волнение, болезнь). А know, want, like, need — только Simple.",
  "examples": [
   {
    "en": "You look great! = You're looking great!",
    "ru": "Ты отлично выглядишь!"
   },
   {
    "en": "My head hurts. = My head is hurting.",
    "ru": "У меня болит голова."
   },
   {
    "en": "Are you enjoying your cousin's wedding?",
    "ru": "Тебе нравится на свадьбе двоюродной сестры?"
   },
   {
    "en": "My grandparents enjoy family get-togethers.",
    "ru": "Мои бабушка и дедушка любят семейные встречи."
   }
  ]
 },
 "exercises": [
  {
   "type": "dialogue",
   "title": "Как ты себя чувствуешь?",
   "hint": "look, feel, hurt — можно и с -ing, и без, но после am / is / are всегда -ing. like в Continuous не бывает, «нравится сейчас» — enjoying.",
   "items": [
    {
     "names": [
      "Nick",
      "Megan"
     ],
     "scene": "Ник навещает Меган — она заболела.",
     "lines": [
      {
       "who": 0,
       "t": "Hi Megan! How ___ today?",
       "opts": [
        {
         "t": "are you feeling",
         "ok": true,
         "why": "*How are you feeling?* — верно (можно и How do you feel?)."
        },
        {
         "t": "are you feel",
         "why": "После are нужен глагол с -ing: *are you feeling*."
        },
        {
         "t": "you are feeling",
         "why": "В вопросе are ставим перед you: *are you feeling*."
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
         "why": "*hurts* — верно (можно и is hurting)."
        },
        {
         "t": "is hurt",
         "why": "После is нужен глагол с -ing (*is hurting*) — или просто *hurts*."
        },
        {
         "t": "hurting",
         "why": "Без is нельзя. Скажи *hurts* или *is hurting*."
        }
       ]
      },
      {
       "who": 0,
       "t": "You ___ much better than yesterday!",
       "opts": [
        {
         "t": "look",
         "ok": true,
         "why": "*You look* — верно (можно и You're looking)."
        },
        {
         "t": "are look",
         "why": "После are нужен глагол с -ing (*are looking*) — или просто *look*."
        },
        {
         "t": "looks",
         "why": "С you — без -s: *look*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Thanks! And I ___ the book you gave me — it's great!",
       "opts": [
        {
         "t": "am enjoying",
         "ok": true,
         "why": "Нравится прямо сейчас, эта книга: *am enjoying*."
        },
        {
         "t": "am liking",
         "why": "*like* в Continuous не бывает. Нравится прямо сейчас — *am enjoying*."
        },
        {
         "t": "enjoying",
         "why": "Без am нельзя: *am enjoying*."
        }
       ]
      }
     ],
     "why": "look, feel, hurt — обе формы верны; после am / is / are — всегда -ing. «Нравится сейчас» — enjoying, не liking.",
     "retry": {
      "names": [
       "Sophie",
       "Jack"
      ],
      "scene": "Софи и Джек на свадьбе двоюродной сестры.",
      "lines": [
       {
        "who": 0,
        "t": "Are you ___ the wedding, Jack?",
        "opts": [
         {
          "t": "enjoying",
          "ok": true,
          "why": "Нравится прямо сейчас: *Are you enjoying…?*"
         },
         {
          "t": "enjoy",
          "why": "После are нужен глагол с -ing: *enjoying*."
         },
         {
          "t": "liking",
          "why": "*like* в Continuous не бывает: *Are you enjoying…?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, it's fantastic! But my new shoes ___ my feet.",
        "opts": [
         {
          "t": "are hurting",
          "ok": true,
          "why": "*are hurting* — верно (можно и hurt)."
         },
         {
          "t": "are hurt",
          "why": "После are нужен глагол с -ing: *are hurting*."
         },
         {
          "t": "hurting",
          "why": "Без are нельзя: *are hurting*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Poor you! Well, you ___ really smart in that suit.",
        "opts": [
         {
          "t": "look",
          "ok": true,
          "why": "*You look* — верно (можно и You're looking)."
         },
         {
          "t": "looks",
          "why": "С you — без -s: *look*."
         },
         {
          "t": "are look",
          "why": "После are нужен глагол с -ing (*are looking*) — или просто *look*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Thanks! I ___ a bit nervous — I have to make a speech!",
        "opts": [
         {
          "t": "am feeling",
          "ok": true,
          "why": "*I'm feeling nervous* — верно (можно и I feel)."
         },
         {
          "t": "am feel",
          "why": "После am нужен глагол с -ing (*am feeling*) — или просто *feel*."
         },
         {
          "t": "feels",
          "why": "С I — без -s: *feel*."
         }
        ]
       }
      ],
      "why": "look, feel, hurt — обе формы верны; после am / is / are — всегда -ing. «Нравится сейчас» — enjoying."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол. Где верны обе формы — засчитаем любую.",
   "hint": "look, feel, hurt, ache — Simple или Continuous, обе формы верны. enjoy: прямо сейчас — am / is / are enjoying, вообще, обычно — enjoy(s).",
   "items": [
    {
     "q": "My back ___ (ache) after the long bike ride.",
     "answers": [
      "aches",
      "is aching",
      "'s aching"
     ],
     "why": "Верны обе формы: *aches* = *is aching*.",
     "wrong": [
      {
       "a": [
        "is ache"
       ],
       "why": "После is — глагол с -ing: *is aching*. Или просто *aches*."
      },
      {
       "a": [
        "ache"
       ],
       "why": "My back — он (it): *aches* или *is aching*."
      },
      {
       "a": [
        "is acheing"
       ],
       "why": "Немое -e выпадает: *aching*."
      }
     ],
     "other": "Нужно aches или is aching.",
     "retry": {
      "q": "My eyes ___ (hurt) — I've been on the computer for too long.",
      "answers": [
       "hurt",
       "are hurting",
       "'re hurting"
      ],
      "why": "Верны обе формы: *hurt* = *are hurting*.",
      "wrong": [
       {
        "a": [
         "are hurt"
        ],
        "why": "После are — глагол с -ing: *are hurting*. Или просто *hurt*."
       },
       {
        "a": [
         "hurts"
        ],
        "why": "My eyes — они: без -s, *hurt* или *are hurting*."
       },
       {
        "a": [
         "is hurting"
        ],
        "why": "My eyes — они: *are hurting*."
       }
      ],
      "other": "Нужно hurt или are hurting."
     }
    },
    {
     "q": "Grandma ___ (look) very happy at her birthday party.",
     "answers": [
      "looks",
      "is looking",
      "'s looking"
     ],
     "why": "look = «выглядеть»: верны обе формы, *looks* = *is looking*.",
     "wrong": [
      {
       "a": [
        "look"
       ],
       "why": "Grandma — она: *looks* или *is looking*."
      },
      {
       "a": [
        "is look"
       ],
       "why": "После is — глагол с -ing: *is looking*. Или просто *looks*."
      }
     ],
     "other": "Нужно looks или is looking.",
     "retry": {
      "q": "I ___ (feel) a bit tired today.",
      "answers": [
       "feel",
       "am feeling",
       "'m feeling"
      ],
      "why": "feel = «чувствовать себя»: верны обе формы, *feel* = *am feeling*.",
      "wrong": [
       {
        "a": [
         "am feel"
        ],
        "why": "После am — глагол с -ing: *am feeling*. Или просто *feel*."
       },
       {
        "a": [
         "feels"
        ],
        "why": "С I — без -s: *feel*."
       },
       {
        "a": [
         "is feeling"
        ],
        "why": "С I — *am*: am feeling."
       }
      ],
      "other": "Нужно feel или am feeling."
     }
    },
    {
     "q": "Shh! Dad ___ (enjoy) his favourite TV show.",
     "answers": [
      "is enjoying",
      "'s enjoying"
     ],
     "why": "Shh! — папе нравится прямо сейчас: *is enjoying*.",
     "wrong": [
      {
       "a": [
        "enjoys"
       ],
       "why": "Shh! — удовольствие прямо сейчас, эта передача: *is enjoying*."
      },
      {
       "a": [
        "is enjoy"
       ],
       "why": "После is — глагол с -ing: *enjoying*."
      }
     ],
     "other": "Нужно is enjoying.",
     "retry": {
      "q": "My aunt ___ (enjoy) cooking for the whole family — she does it every Sunday.",
      "answers": [
       "enjoys"
      ],
      "why": "every Sunday — любит вообще, обычно: *enjoys*.",
      "wrong": [
       {
        "a": [
         "is enjoying"
        ],
        "why": "Это о том, что она любит вообще (every Sunday): *enjoys*."
       },
       {
        "a": [
         "enjoy"
        ],
        "why": "My aunt — она: *enjoys*."
       }
      ],
      "other": "Нужно enjoys."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Можно ли с -ing?",
   "say": "Разложи: можно ставить и в Simple, и в Continuous — или только в Simple?",
   "hint": "look (выглядеть), feel (чувствовать себя), hurt, ache — обе формы верны. know, want, like, own и другие глаголы состояния — только Simple.",
   "items": [
    {
     "cols": [
      "можно и с -ing",
      "только без -ing"
     ],
     "cards": [
      {
       "t": "look (= выглядеть)",
       "c": 0,
       "why": "You look / You're looking great — обе формы верны."
      },
      {
       "t": "feel (= чувствовать себя)",
       "c": 0,
       "why": "I feel / I'm feeling tired — обе формы верны."
      },
      {
       "t": "hurt",
       "c": 0,
       "why": "My leg hurts / is hurting — обе формы верны."
      },
      {
       "t": "ache",
       "c": 0,
       "why": "My tooth aches / is aching — обе формы верны."
      },
      {
       "t": "know",
       "c": 1,
       "why": "know — только Simple: I know."
      },
      {
       "t": "want",
       "c": 1,
       "why": "want — только Simple: I want."
      },
      {
       "t": "like",
       "c": 1,
       "why": "like — только Simple: I like."
      },
      {
       "t": "own",
       "c": 1,
       "why": "own — только Simple: He owns."
      }
     ],
     "why": "look, feel, hurt, ache — исключения: можно с -ing без изменения смысла. Остальные глаголы состояния — без -ing.",
     "retry": {
      "cols": [
       "можно и с -ing",
       "только без -ing"
      ],
      "cards": [
       {
        "t": "You look great!",
        "c": 0,
        "why": "= You're looking great! — обе формы верны."
       },
       {
        "t": "My leg hurts.",
        "c": 0,
        "why": "= My leg is hurting. — обе формы верны."
       },
       {
        "t": "I feel happy.",
        "c": 0,
        "why": "= I'm feeling happy. — обе формы верны."
       },
       {
        "t": "I understand you.",
        "c": 1,
        "why": "understand — только Simple."
       },
       {
        "t": "She hates spiders.",
        "c": 1,
        "why": "hate — только Simple."
       },
       {
        "t": "This bag belongs to Ann.",
        "c": 1,
        "why": "belong — только Simple."
       }
      ],
      "why": "look, feel, hurt, ache — можно с -ing без изменения смысла. understand, hate, belong — только Simple."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Правильно ли составлено предложение?",
   "hint": "look, feel, hurt, ache — верны обе формы. like, want, know — только Simple. После am / is / are — всегда -ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "My knee is hurting.",
       "ok": true,
       "why": "hurt — можно в Continuous: верно.",
       "brief": "Да: верно."
      },
      {
       "s": "My knee hurts.",
       "ok": true,
       "why": "И в Simple тоже верно — смысл тот же.",
       "brief": "Да: тоже верно."
      },
      {
       "s": "I'm wanting a new phone.",
       "ok": false,
       "why": "want — только Simple: *I want a new phone*.",
       "brief": "Нет: I want."
      },
      {
       "s": "You're looking great today!",
       "ok": true,
       "why": "look = «выглядеть» — можно в Continuous: верно.",
       "brief": "Да: верно."
      },
      {
       "s": "We enjoy the concert right now.",
       "ok": false,
       "why": "right now — удовольствие прямо сейчас: *We're enjoying the concert*.",
       "brief": "Нет: we're enjoying."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "look, feel, hurt, ache — обе формы верны; enjoy прямо сейчас — Continuous; want — только Simple.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "I'm feeling much better now.",
        "ok": true,
        "why": "feel = «чувствовать себя» — можно в Continuous: верно.",
        "brief": "Да: верно."
       },
       {
        "s": "My head is ache.",
        "ok": false,
        "why": "После is — -ing: *is aching*. Или *My head aches*.",
        "brief": "Нет: is aching."
       },
       {
        "s": "Are you enjoying the trip?",
        "ok": true,
        "why": "Нравится прямо сейчас, эта поездка — верно.",
        "brief": "Да: верно."
       },
       {
        "s": "She's knowing the answer.",
        "ok": false,
        "why": "know — только Simple: *She knows the answer*.",
        "brief": "Нет: she knows."
       },
       {
        "s": "My stomach aches.",
        "ok": true,
        "why": "ache — можно и в Simple: верно.",
        "brief": "Да: верно."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "look, feel, hurt, ache — обе формы верны; enjoy прямо сейчас — Continuous; know — только Simple."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "like в Continuous не бывает — «нравится сейчас» — enjoying. После am / is / are — глагол с -ing.",
   "items": [
    {
     "s": "I'm liking this party a lot!",
     "bad": 1,
     "fix": [
      "enjoying"
     ],
     "why": "like в Continuous не бывает. Нравится прямо сейчас — *I'm enjoying*.",
     "wrong": [
      {
       "a": [
        "like"
       ],
       "why": "*I'm like* — так нельзя. После I'm нужен глагол с -ing: *I'm enjoying*."
      }
     ],
     "pick": {
      "0": "*I'm* — верно; ошибка в глаголе после него."
     },
     "retry": {
      "s": "Are you liking the film?",
      "bad": 2,
      "fix": [
       "enjoying"
      ],
      "why": "like в Continuous не бывает. Нравится прямо сейчас — *Are you enjoying…?*",
      "wrong": [
       {
        "a": [
         "like"
        ],
        "why": "После Are you нужен глагол с -ing: *enjoying*."
       }
      ],
      "pick": {
       "0": "*Are* — верно; ошибка в глаголе."
      }
     }
    },
    {
     "s": "My feet are hurt after the long walk.",
     "bad": 3,
     "fix": [
      "hurting"
     ],
     "why": "После are — глагол с -ing: *are hurting*.",
     "wrong": [
      {
       "a": [
        "hurts"
       ],
       "why": "После are нужен глагол с -ing: *hurting*."
      }
     ],
     "pick": {
      "2": "*are* — верно: my feet — они. Ошибка в глаголе после are."
     },
     "retry": {
      "s": "My little sister is feel sick today.",
      "bad": 4,
      "fix": [
       "feeling"
      ],
      "why": "После is — глагол с -ing: *is feeling*.",
      "wrong": [
       {
        "a": [
         "feels"
        ],
        "why": "После is нужен глагол с -ing: *feeling*."
       }
      ],
      "pick": {
       "3": "*is* — верно; ошибка в глаголе после is."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Обе формы верны",
   "hint": "look (выглядеть), feel (чувствовать себя), hurt, ache — исключения: им можно -ing. know, need, want, like — нельзя.",
   "items": [
    {
     "task": "Нажми на глаголы, которые можно поставить и в Continuous без изменения смысла.",
     "text": "My grandad looks tired today. His back aches and his knees hurt. He knows he needs a rest, but he wants to finish the garden.",
     "ok": [
      2,
      7,
      11
     ],
     "notes": {
      "13": "know — только Simple.",
      "15": "need — только Simple.",
      "20": "want — только Simple."
     },
     "why": "Можно и с -ing: *looks* (is looking), *aches* (is aching), *hurt* (are hurting). knows, needs, wants — только Simple.",
     "retry": {
      "task": "Нажми на глаголы, которые можно поставить и в Continuous без изменения смысла.",
      "text": "I feel nervous today. It's my first day at a new school and my stomach hurts. I know nobody here, but I like my new uniform. Mum says I look smart!",
      "ok": [
       1,
       15,
       29
      ],
      "notes": {
       "17": "know — только Simple.",
       "22": "like — только Simple."
      },
      "why": "Можно и с -ing: *feel* (am feeling), *hurts* (is hurting), *look* (am looking). know и like — только Simple."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери",
   "hint": "like в Continuous не бывает. После is — глагол с -ing. enjoy: вообще, обычно — Simple; прямо сейчас — Continuous.",
   "items": [
    {
     "q": "Какое предложение неправильное?",
     "opts": [
      {
       "t": "I'm liking this book.",
       "why": "Неправильно: like в Continuous не бывает. Скажи *I like this book* или *I'm enjoying this book*.",
       "ok": true
      },
      {
       "t": "I'm enjoying this book.",
       "why": "Это предложение правильное: enjoy в Continuous — нравится сейчас, эта книга."
      },
      {
       "t": "I like this book.",
       "why": "Это предложение правильное: like в Simple."
      }
     ],
     "retry": {
      "q": "Какое предложение неправильное?",
      "opts": [
       {
        "t": "My head is ache.",
        "why": "Неправильно: после is — -ing. Скажи *My head is aching* или *My head aches*.",
        "ok": true
       },
       {
        "t": "My head is aching.",
        "why": "Это предложение правильное: ache можно в Continuous."
       },
       {
        "t": "My head aches.",
        "why": "Это предложение правильное: ache можно и в Simple."
       }
      ]
     }
    },
    {
     "q": "Grandpa ___ fishing — he goes every Sunday.",
     "opts": [
      {
       "t": "enjoys",
       "why": "every Sunday — любит вообще, обычно: *enjoys*.",
       "ok": true
      },
      {
       "t": "is enjoying",
       "why": "Это о том, что дедушка любит вообще (every Sunday), а не прямо сейчас: *enjoys*."
      },
      {
       "t": "enjoy",
       "why": "Grandpa — он: *enjoys*."
      }
     ],
     "retry": {
      "q": "Look at the kids! They ___ the puppet show.",
      "opts": [
       {
        "t": "are enjoying",
        "why": "Look! — нравится прямо сейчас: *are enjoying*.",
        "ok": true
       },
       {
        "t": "enjoy",
        "why": "Look! — удовольствие прямо сейчас, это представление: *are enjoying*."
       },
       {
        "t": "are liking",
        "why": "like в Continuous не бывает: *are enjoying*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Скажи то же самое в Continuous — смысл не изменится. Сокращения (I'm, you're) тоже засчитаем.",
   "hint": "am / is / are + глагол с -ing: hurts → is hurting, look → are looking.",
   "items": [
    {
     "src": "My leg hurts.",
     "task": "В Continuous: My leg …",
     "answers": [
      "My leg is hurting.",
      "My leg's hurting."
     ],
     "why": "hurt можно в Continuous: *My leg is hurting.*",
     "wrong": [
      {
       "a": [
        "My leg is hurt."
       ],
       "why": "После is — глагол с -ing: *is hurting*."
      },
      {
       "a": [
        "My leg hurting."
       ],
       "why": "Не хватает is: *My leg is hurting.*"
      }
     ],
     "other": "My leg + is + hurting.",
     "retry": {
      "src": "You look very happy today.",
      "task": "В Continuous: You …",
      "answers": [
       "You are looking very happy today.",
       "You're looking very happy today."
      ],
      "why": "look = «выглядеть» можно в Continuous: *You are looking…*",
      "wrong": [
       {
        "a": [
         "You are look very happy today."
        ],
        "why": "После are — глагол с -ing: *are looking*."
       },
       {
        "a": [
         "You is looking very happy today."
        ],
        "why": "С you — *are*."
       }
      ],
      "other": "You + are + looking + very happy today."
     }
    },
    {
     "src": "I feel much better today.",
     "task": "В Continuous: I …",
     "answers": [
      "I am feeling much better today.",
      "I'm feeling much better today."
     ],
     "why": "feel = «чувствовать себя» можно в Continuous: *I am feeling…*",
     "wrong": [
      {
       "a": [
        "I am feel much better today."
       ],
       "why": "После am — глагол с -ing: *am feeling*."
      },
      {
       "a": [
        "I is feeling much better today.",
        "I are feeling much better today."
       ],
       "why": "С I — *am*."
      }
     ],
     "other": "I + am + feeling + much better today.",
     "retry": {
      "src": "My tooth aches.",
      "task": "В Continuous: My tooth …",
      "answers": [
       "My tooth is aching.",
       "My tooth's aching."
      ],
      "why": "ache можно в Continuous: *My tooth is aching.*",
      "wrong": [
       {
        "a": [
         "My tooth is ache."
        ],
        "why": "После is — глагол с -ing: *is aching*."
       },
       {
        "a": [
         "My tooth is acheing."
        ],
        "why": "Немое -e выпадает: *aching*."
       }
      ],
      "other": "My tooth + is + aching."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Вспомни исключения: look, feel, hurt, ache. И enjoy: прямо сейчас или вообще?",
   "items": [
    {
     "q": "Четыре глагола можно поставить и в Simple, и в Continuous — смысл не изменится. Один — только в Simple. Найди его.",
     "cards": [
      {
       "t": "look",
       "why": "Подходит: You look / You're looking great."
      },
      {
       "t": "feel",
       "why": "Подходит: I feel / I'm feeling tired."
      },
      {
       "t": "hurt",
       "why": "Подходит: My arm hurts / is hurting."
      },
      {
       "t": "ache",
       "why": "Подходит: My tooth aches / is aching."
      },
      {
       "t": "want",
       "why": "Лишнее: want — только Simple: I want, а не I'm wanting.",
       "ok": true
      }
     ],
     "why": "look, feel, hurt, ache — обе формы верны; want — только Simple.",
     "retry": {
      "q": "В четырёх предложениях речь о том, что нравится прямо сейчас. Одно — о том, что нравится вообще. Найди его.",
      "cards": [
       {
        "t": "I'm enjoying this song!",
        "why": "Подходит: нравится сейчас, эта песня."
       },
       {
        "t": "Are you enjoying the party?",
        "why": "Подходит: нравится сейчас, эта вечеринка."
       },
       {
        "t": "We're really enjoying our holiday.",
        "why": "Подходит: нравится сейчас, этот отпуск."
       },
       {
        "t": "The kids are enjoying the snow.",
        "why": "Подходит: нравится сейчас, этот снег."
       },
       {
        "t": "My mum enjoys long walks.",
        "why": "Лишнее: enjoys — любит вообще, обычно (Simple).",
        "ok": true
       }
      ],
      "why": "enjoying — нравится прямо сейчас; enjoys — любит вообще."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Собери предложение из слов. Одно слово лишнее.",
   "hint": "am / is / are + глагол с -ing. like в Continuous не бывает.",
   "items": [
    {
     "ru": "Тебе нравится праздник?",
     "words": [
      "are",
      "you",
      "enjoying",
      "the",
      "celebration"
     ],
     "answer": "Are you enjoying the celebration?",
     "why": "Нравится прямо сейчас: *Are you enjoying…?*",
     "extra": [
      "liking"
     ],
     "extraWhy": {
      "liking": "like в Continuous не бывает: *enjoying*."
     },
     "retry": {
      "ru": "Бабушка сегодня прекрасно выглядит.",
      "words": [
       "Grandma",
       "is",
       "looking",
       "lovely",
       "today"
      ],
      "answer": "Grandma is looking lovely today.",
      "why": "look = «выглядеть» можно в Continuous: *Grandma is looking lovely today.*",
      "extra": [
       "look"
      ],
      "extraWhy": {
       "look": "После is — глагол с -ing: *looking*."
      },
      "alt": [
       "Today Grandma is looking lovely."
      ]
     }
    }
   ]
  }
 ]
};
