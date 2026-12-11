/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-stative-verbs",
 "grade": 10,
 "group": "10+",
 "module": "Module 1 · Strong ties",
 "topic": "Stative verbs",
 "title": "Глаголы состояния: I know, а не I'm knowing; I think / I'm thinking",
 "video": "10+/Stative verbs+perception and feelings 2.mp4",
 "memo": {
  "rule": "*Глаголы состояния* называют не действие, а то, что мы *чувствуем, знаем, любим, чем владеем*. В Continuous их не ставят, даже когда речь о «сейчас»: I {b:know}, а не I'm knowing.",
  "table": {
   "title": "Четыре группы глаголов состояния",
   "head": [
    "",
    "Глаголы",
    "Пример"
   ],
   "rows": [
    [
     "*Органы чувств*",
     "{b:see, hear, smell, taste, sound, look, feel, appear}",
     "I {b:hear} music.\nЯ слышу музыку."
    ],
    [
     "*Мысли*",
     "{b:know, believe, realise, remember, forget, understand}",
     "I {b:don't remember} her name.\nЯ не помню, как её зовут."
    ],
    [
     "*Чувства*",
     "{b:like, love, hate, detest, prefer, want, enjoy}",
     "Jo {b:prefers} books.\nДжо больше любит книги."
    ],
    [
     "*Другие*",
     "{b:be, have} (= иметь), {b:own, belong, cost, need, contain, weigh, fit}",
     "This bike {b:belongs} to me.\nЭтот велосипед мой."
    ]
   ]
  },
  "tables": [
   {
    "title": "Одно слово — два значения",
    "head": [
     "",
     "{b:Состояние} — Simple",
     "{o:Действие} — Continuous"
    ],
    "rows": [
     [
      "think",
      "I {b:think} he's honest.\nЯ считаю, что он честный.",
      "I{o:'m thinking} about it.\nЯ это обдумываю."
     ],
     [
      "have",
      "Liz {b:has} curly hair.\nУ Лиз кудрявые волосы.",
      "We{o:'re having} lunch.\nМы обедаем."
     ],
     [
      "see",
      "I {b:see} what you mean.\nПонимаю, о чём ты.",
      "I{o:'m seeing} Max tonight.\nВечером встречаюсь с Максом."
     ],
     [
      "taste",
      "The soup {b:tastes} good.\nСуп вкусный.",
      "Mum{o:'s tasting} the soup.\nМама пробует суп."
     ],
     [
      "smell",
      "The roses {b:smell} lovely.\nРозы чудесно пахнут.",
      "Why {o:are} you {o:smelling} the milk?\nЗачем ты нюхаешь молоко?"
     ],
     [
      "appear",
      "She {b:appears} calm.\nОна кажется спокойной.",
      "She{o:'s appearing} in a play.\nОна выступает в спектакле."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I'm knowing the answer.",
    "good": "I know the answer.",
    "why": "know — состояние: без -ing."
   },
   {
    "bad": "Are you remember Kate?",
    "good": "Do you remember Kate?",
    "why": "remember — состояние: вопрос через *do / does*, а не через are."
   },
   {
    "bad": "Look! Dad is taste the soup.",
    "good": "Look! Dad is tasting the soup.",
    "why": "Пробует — действие: is + {o:-ing}."
   }
  ],
  "remember": "Считаю, знаю, помню, люблю, хочу, у меня есть, принадлежит, стоит → {b:без -ing}. А обдумываю, обедаю, встречаюсь, пробую, нюхаю, выступаю — это *действия*, тут {o:-ing} можно.",
  "note": "fit тоже бывает двух видов: These jeans {b:fit} me (подходят по размеру) — They{o:'re fitting} a new door (устанавливают). А look, feel, enjoy иногда бывают с -ing — об этом следующий урок.",
  "examples": [
   {
    "en": "I believe that true friends are always honest with each other.",
    "ru": "Я верю, что настоящие друзья всегда честны друг с другом."
   },
   {
    "en": "This old guitar belongs to my uncle.",
    "ru": "Эта старая гитара принадлежит моему дяде."
   },
   {
    "en": "I'm thinking about joining the drama club.",
    "ru": "Я подумываю о том, чтобы записаться в театральный кружок."
   },
   {
    "en": "We're having a great time at Emma's party.",
    "ru": "Мы отлично проводим время на вечеринке у Эммы."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "Мнение, знание, память, владение, цена — это состояние: Present Simple, даже со словом now. Действие — Continuous.",
   "items": [
    {
     "q": "Look at Ben and Tom! I ___ they're best friends now.",
     "opts": [
      {
       "t": "think",
       "ok": true,
       "why": "Здесь *think* = «считаю», это мнение — состояние. Поэтому Present Simple: *I think*."
      },
      {
       "t": "am thinking",
       "why": "*think* в значении «считаю, по-моему» в Continuous не ставят. Continuous — только когда «обдумываю». Правильно: *I think*."
      },
      {
       "t": "thinks",
       "why": "После *I* окончание -s не нужно: *I think*."
      }
     ],
     "retry": {
      "q": "Be quiet, please. Kate ___ about her answer.",
      "opts": [
       {
        "t": "is thinking",
        "ok": true,
        "why": "Здесь *think* = «обдумывает» — это действие прямо сейчас. Поэтому Continuous: *is thinking*."
       },
       {
        "t": "thinks",
        "why": "*thinks* — «считает» или «думает обычно». А Кейт обдумывает ответ прямо сейчас: *is thinking*."
       },
       {
        "t": "think",
        "why": "*Kate* — она: нужна форма с is + -ing (*is thinking*), потому что она обдумывает ответ прямо сейчас."
       }
      ]
     }
    },
    {
     "q": "Sorry, I ___ your name. Can you tell me again?",
     "opts": [
      {
       "t": "don't remember",
       "ok": true,
       "why": "*remember* — помнить, это мысли: глагол состояния. Отрицание в Present Simple: *don't remember*."
      },
      {
       "t": "am not remembering",
       "why": "*remember* — состояние, в Continuous не ставят. Правильно: *I don't remember*."
      },
      {
       "t": "not remember",
       "why": "Без *don't* отрицание не получится. Правильно: *I don't remember*."
      }
     ],
     "retry": {
      "q": "Mark is very sociable. He ___ everyone in our street.",
      "opts": [
       {
        "t": "knows",
        "ok": true,
        "why": "*know* — знать, глагол состояния: Present Simple, *he knows*."
       },
       {
        "t": "is knowing",
        "why": "*know* в Continuous не ставят. Правильно: *knows*."
       },
       {
        "t": "know",
        "why": "*He* — он: нужно окончание -s, *knows*."
       }
      ]
     }
    },
    {
     "q": "This old bike ___ to my grandad.",
     "opts": [
      {
       "t": "belongs",
       "ok": true,
       "why": "*belong* — принадлежать, глагол состояния: *it belongs*."
      },
      {
       "t": "is belonging",
       "why": "*belong* — состояние, в Continuous не ставят. Правильно: *belongs*."
      },
      {
       "t": "belong",
       "why": "*This bike* — он (it): нужно окончание -s, *belongs*."
      }
     ],
     "retry": {
      "q": "These new trainers ___ £60.",
      "opts": [
       {
        "t": "cost",
        "ok": true,
        "why": "*cost* — стоить, глагол состояния. *These trainers* — они, поэтому без -s: *cost*."
       },
       {
        "t": "are costing",
        "why": "*cost* — состояние, в Continuous не ставят. Правильно: *cost*."
       },
       {
        "t": "costs",
        "why": "*trainers* — их много (они), окончание -s не нужно: *cost*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Четыре группы",
   "say": "Разложи глаголы состояния по группам.",
   "hint": "Органы чувств — глаза, уши, нос, язык. Мысли — голова. Чувства — сердце. Другие — владеть, стоить, весить, нуждаться, содержать.",
   "items": [
    {
     "cols": [
      "Органы чувств",
      "Мысли",
      "Чувства",
      "Другие"
     ],
     "why": "Органы чувств — что видим, слышим, как звучит. Мысли — что знаем, помним, понимаем. Чувства — что любим, ненавидим, предпочитаем. Другие — владение, вес, цена, нужда.",
     "cards": [
      {
       "t": "hear",
       "c": 0,
       "why": "*hear* — слышать: органы чувств."
      },
      {
       "t": "sound",
       "c": 0,
       "why": "*sound* — звучать: органы чувств (слух)."
      },
      {
       "t": "realise",
       "c": 1,
       "why": "*realise* — осознавать: мысли."
      },
      {
       "t": "remember",
       "c": 1,
       "why": "*remember* — помнить: мысли."
      },
      {
       "t": "detest",
       "c": 2,
       "why": "*detest* — терпеть не могу: чувства."
      },
      {
       "t": "prefer",
       "c": 2,
       "why": "*prefer* — предпочитать: чувства."
      },
      {
       "t": "own",
       "c": 3,
       "why": "*own* — владеть: другие."
      },
      {
       "t": "weigh",
       "c": 3,
       "why": "*weigh* — весить: другие."
      }
     ],
     "retry": {
      "cols": [
       "Органы чувств",
       "Мысли",
       "Чувства",
       "Другие"
      ],
      "why": "Органы чувств — что видим, чуем, какой вкус. Мысли — что знаем, помним, во что верим. Чувства — что любим, хотим. Другие — нужда, что внутри.",
      "cards": [
       {
        "t": "smell",
        "c": 0,
        "why": "*smell* — пахнуть: органы чувств (нос)."
       },
       {
        "t": "taste",
        "c": 0,
        "why": "*taste* — быть на вкус: органы чувств (язык)."
       },
       {
        "t": "believe",
        "c": 1,
        "why": "*believe* — верить: мысли."
       },
       {
        "t": "forget",
        "c": 1,
        "why": "*forget* — забывать: мысли."
       },
       {
        "t": "love",
        "c": 2,
        "why": "*love* — любить: чувства."
       },
       {
        "t": "want",
        "c": 2,
        "why": "*want* — хотеть: чувства."
       },
       {
        "t": "contain",
        "c": 3,
        "why": "*contain* — содержать: другие."
       },
       {
        "t": "need",
        "c": 3,
        "why": "*need* — нуждаться: другие."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Поставь глагол в Present Simple или Present Continuous. Сокращения ('s, 're) тоже засчитаем.",
   "hint": "Сначала пойми, что значит глагол здесь: состояние (иметь, понимать, на вкус) — Simple; действие (обедать, встречаться, пробовать) — Continuous.",
   "items": [
    {
     "q": "Shh! Dad ___ (have) a nap on the sofa.",
     "answers": [
      "is having",
      "'s having"
     ],
     "why": "Здесь *have a nap* = «дремать» — это действие прямо сейчас (Shh!). Поэтому Continuous: *is having*.",
     "wrong": [
      {
       "a": [
        "has",
        "have"
       ],
       "why": "*have* здесь не «иметь», а «дремать» — действие, и оно идёт прямо сейчас. Нужно *is having*."
      },
      {
       "a": [
        "is have",
        "has having"
       ],
       "why": "Continuous строится так: *is* + глагол с -ing: *is having*."
      }
     ],
     "other": "Have a nap — действие прямо сейчас: is + -ing.",
     "retry": {
      "q": "My friend Liz ___ (have) long curly hair and freckles.",
      "answers": [
       "has",
       "has got",
       "'s got"
      ],
      "why": "Здесь *have* = «иметь» (о внешности) — это состояние. Поэтому Present Simple: *has*.",
      "wrong": [
       {
        "a": [
         "is having",
         "'s having"
        ],
        "why": "*have* в значении «иметь» в Continuous не ставят. Правильно: *has*."
       },
       {
        "a": [
         "have"
        ],
        "why": "*Liz* — она: нужна форма *has*."
       }
      ],
      "other": "Have = иметь — состояние: Present Simple."
     }
    },
    {
     "q": "I ___ (see) what you mean, but I don't agree.",
     "answers": [
      "see"
     ],
     "why": "Здесь *see* = «понимать» — это состояние. Поэтому Present Simple: *I see*.",
     "wrong": [
      {
       "a": [
        "am seeing",
        "'m seeing"
       ],
       "why": "*I'm seeing* значит «встречаюсь с кем-то». А здесь «понимаю» — состояние: *I see*."
      },
      {
       "a": [
        "sees"
       ],
       "why": "После *I* окончание -s не нужно: *I see*."
      }
     ],
     "other": "See = понимать — состояние: Present Simple.",
     "retry": {
      "q": "Anna ___ (see) her cousin tonight. They're going to the cinema.",
      "answers": [
       "is seeing",
       "'s seeing"
      ],
      "why": "Здесь *see* = «встречаться» — это действие, договорённость на вечер. Поэтому Continuous: *is seeing*.",
      "wrong": [
       {
        "a": [
         "sees",
         "see"
        ],
        "why": "*sees* — «видит». А здесь «встречается с кузиной» — действие: *is seeing*."
       }
      ],
      "other": "See = встречаться — действие: is + -ing."
     }
    },
    {
     "q": "Mmm! This soup ___ (taste) delicious.",
     "answers": [
      "tastes"
     ],
     "why": "Здесь *taste* = «быть на вкус» — это состояние. Поэтому Present Simple: *it tastes*.",
     "wrong": [
      {
       "a": [
        "is tasting",
        "'s tasting"
       ],
       "why": "*is tasting* — «пробует». А суп ничего не пробует — речь о том, какой он на вкус: *tastes*."
      },
      {
       "a": [
        "taste"
       ],
       "why": "*This soup* — он (it): нужно окончание -s, *tastes*."
      }
     ],
     "other": "Taste = быть на вкус — состояние: Present Simple.",
     "retry": {
      "q": "Look! Mum ___ (taste) the sauce to see if it needs more salt.",
      "answers": [
       "is tasting",
       "'s tasting"
      ],
      "why": "Здесь *taste* = «пробовать» — мама делает это прямо сейчас (Look!). Поэтому Continuous: *is tasting*.",
      "wrong": [
       {
        "a": [
         "tastes",
         "taste"
        ],
        "why": "*tastes* — «на вкус такой-то». А мама пробует соус прямо сейчас — действие: *is tasting*."
       }
      ],
      "other": "Taste = пробовать — действие: is + -ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Сборы в кино",
   "hint": "Считаю, знаю, принадлежит — Simple. Обдумываю, ужинаю (действие сейчас) — Continuous.",
   "items": [
    {
     "names": [
      "Ben",
      "Sophie"
     ],
     "scene": "Бен звонит Софи: вечером они идут в кино.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Sophie! Are you ready?"
      },
      {
       "who": 1,
       "t": "Not yet. I ___ about what to wear.",
       "opts": [
        {
         "t": "am thinking",
         "ok": true,
         "why": "*think about* = «обдумываю, размышляю» — это действие прямо сейчас: *am thinking*."
        },
        {
         "t": "think",
         "why": "*I think* — «я считаю». А Софи прямо сейчас обдумывает, что надеть: *am thinking*."
        },
        {
         "t": "am think",
         "why": "После *am* глагол нужен с -ing: *am thinking*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wear your blue dress. I ___ it looks great on you.",
       "opts": [
        {
         "t": "think",
         "ok": true,
         "why": "*think* = «считаю» — это мнение, состояние: *I think*."
        },
        {
         "t": "am thinking",
         "why": "Бен высказывает мнение («по-моему»), а мнение — состояние: *I think*."
        },
        {
         "t": "thinks",
         "why": "После *I* окончание -s не нужно: *I think*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Thanks! But it ___ to my sister, and she's out.",
       "opts": [
        {
         "t": "belongs",
         "ok": true,
         "why": "*belong* — принадлежать, состояние: *it belongs*."
        },
        {
         "t": "is belonging",
         "why": "*belong* в Continuous не ставят: *it belongs*."
        },
        {
         "t": "belong",
         "why": "*it* — оно: нужно окончание -s, *belongs*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh well. By the way, Tom ___ dinner with his parents, so he'll be late.",
       "opts": [
        {
         "t": "is having",
         "ok": true,
         "why": "*have dinner* = «ужинать» — действие, которое идёт сейчас: *is having*."
        },
        {
         "t": "has",
         "why": "*has* — «у него есть». А здесь «ужинает» сейчас — действие: *is having*."
        },
        {
         "t": "have",
         "why": "*Tom* — он, и ужинает он сейчас: *is having*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No problem. I ___ the film starts at eight.",
       "opts": [
        {
         "t": "know",
         "ok": true,
         "why": "*know* — знать, состояние: *I know*."
        },
        {
         "t": "am knowing",
         "why": "*know* в Continuous не ставят: *I know*."
        },
        {
         "t": "knows",
         "why": "После *I* окончание -s не нужно: *I know*."
        }
       ]
      }
     ],
     "why": "Один и тот же глагол может быть состоянием (think = считаю) и действием (think about = обдумываю). Состояние — Simple, действие сейчас — Continuous.",
     "retry": {
      "names": [
       "Mia",
       "Jack"
      ],
      "scene": "Мия и Джек сидят в кафе после школы.",
      "lines": [
       {
        "who": 0,
        "t": "This cake ___ amazing! Try some.",
        "opts": [
         {
          "t": "tastes",
          "ok": true,
          "why": "*taste* = «быть на вкус» — состояние: *it tastes*."
         },
         {
          "t": "is tasting",
          "why": "*is tasting* — «пробует». Торт ничего не пробует, он вкусный: *tastes*."
         },
         {
          "t": "taste",
          "why": "*This cake* — он (it): нужно окончание -s, *tastes*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, thanks. I ___ chocolate cake.",
        "opts": [
         {
          "t": "don't like",
          "ok": true,
          "why": "*like* — чувства, состояние. Отрицание в Present Simple: *don't like*."
         },
         {
          "t": "am not liking",
          "why": "*like* в Continuous не ставят: *I don't like*."
         },
         {
          "t": "not like",
          "why": "Без *don't* отрицание не получится: *I don't like*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Where's Sam today?"
       },
       {
        "who": 1,
        "t": "He ___ his grandparents. They live in Leeds.",
        "opts": [
         {
          "t": "is seeing",
          "ok": true,
          "why": "*see* = «навещать, встречаться» — действие: *is seeing*."
         },
         {
          "t": "sees",
          "why": "*sees* — «видит». А Сэм сегодня навещает бабушку и дедушку — действие: *is seeing*."
         },
         {
          "t": "see",
          "why": "*He* — он, и речь о том, что происходит сегодня: *is seeing*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh, right. Whose phone is this? Does it ___ to you?",
        "opts": [
         {
          "t": "belong",
          "ok": true,
          "why": "После *does* — глагол без -s: *Does it belong…?*"
         },
         {
          "t": "belongs",
          "why": "После *does* окончание -s не ставят: *belong*."
         },
         {
          "t": "belonging",
          "why": "*belong* — состояние, -ing не нужно: *Does it belong…?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "No, it isn't mine. I ___ it's Emma's.",
        "opts": [
         {
          "t": "think",
          "ok": true,
          "why": "*think* = «считаю, по-моему» — мнение, состояние: *I think*."
         },
         {
          "t": "am thinking",
          "why": "Джек высказывает мнение («по-моему»), а мнение — состояние: *I think*."
         },
         {
          "t": "thinks",
          "why": "После *I* окончание -s не нужно: *I think*."
         }
        ]
       }
      ],
      "why": "taste (= на вкус), like, belong, think (= считаю) — состояния: Simple. see (= навещать) — действие: Continuous."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди глаголы состояния",
   "say": "Сёстры Марч из романа «Маленькие женщины».",
   "hint": "Глагол состояния — то, что чувствуют, думают, любят, чем владеют. Глаголы с -ing здесь — действия.",
   "items": [
    {
     "task": "Нажми на все глаголы состояния.",
     "text": "Jo loves books and believes in hard work. Right now she is writing a story in the attic. Her sister Amy prefers parties and wants pretty dresses. Today she is having tea with friends, but the hat she is wearing belongs to Meg.",
     "ok": [
      1,
      4,
      21,
      24,
      40
     ],
     "notes": {
      "1": "*loves* — любит: чувства.",
      "4": "*believes* — верит: мысли.",
      "21": "*prefers* — предпочитает: чувства.",
      "24": "*wants* — хочет: чувства.",
      "40": "*belongs* — принадлежит: глагол состояния.",
      "12": "*is writing* — пишет: это действие, поэтому и стоит в Continuous.",
      "30": "*is having tea* — пьёт чай: здесь have — действие, а не «иметь».",
      "39": "*is wearing* — носит, на ней надета: это действие."
     },
     "why": "Глаголы состояния (loves, believes, prefers, wants, belongs) стоят в Present Simple. Действия (writing, having tea, wearing) — в Continuous.",
     "retry": {
      "task": "Нажми на все глаголы состояния.",
      "text": "Beth hates noisy parties, but she loves music. At the moment she is playing the piano. Laurie is listening, and he understands her. His grandfather owns the big house next door.",
      "ok": [
       1,
       6,
       21,
       25
      ],
      "notes": {
       "1": "*hates* — ненавидит: чувства.",
       "6": "*loves* — любит: чувства.",
       "21": "*understands* — понимает: мысли.",
       "25": "*owns* — владеет (дедушка Лори): глагол состояния.",
       "13": "*is playing* — играет: это действие.",
       "18": "*is listening* — слушает: это действие (в отличие от hear — слышать)."
      },
      "why": "Глаголы состояния (hates, loves, understands, owns) — в Present Simple. Действия (playing, listening) — в Continuous."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что значит глагол?",
   "say": "Соедини предложение с тем, что значит в нём глагол.",
   "hint": "Simple — состояние (считаю, есть, понимаю). Continuous — действие (обдумываю, обедаем, встречаюсь).",
   "items": [
    {
     "pairs": [
      {
       "l": "I think he's honest.",
       "r": "считаю (мнение)",
       "why": "*I think* в Simple — мнение: «я считаю»."
      },
      {
       "l": "I'm thinking about the trip.",
       "r": "обдумываю",
       "why": "*I'm thinking about* — обдумываю, это действие."
      },
      {
       "l": "We have two cats.",
       "r": "у нас есть",
       "why": "*have* в Simple — «иметь, владеть»."
      },
      {
       "l": "We're having lunch.",
       "r": "обедаем",
       "why": "*having lunch* — обедаем, действие."
      },
      {
       "l": "I see what you mean.",
       "r": "понимаю",
       "why": "*I see* в Simple — «понимаю»."
      },
      {
       "l": "I'm seeing Max tonight.",
       "r": "встречаюсь",
       "why": "*I'm seeing* — «встречаюсь», это действие."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "The cake tastes of lemon.",
        "r": "на вкус",
        "why": "*tastes* в Simple — каков на вкус."
       },
       {
        "l": "Dad is tasting the soup.",
        "r": "пробует",
        "why": "*is tasting* — пробует, действие."
       },
       {
        "l": "The flowers smell lovely.",
        "r": "пахнут",
        "why": "*smell* в Simple — пахнуть."
       },
       {
        "l": "Why are you smelling the milk?",
        "r": "нюхаешь",
        "why": "*are smelling* — нюхаешь, действие."
       },
       {
        "l": "She appears calm.",
        "r": "кажется",
        "why": "*appears* в Simple — кажется."
       },
       {
        "l": "She's appearing in the school play.",
        "r": "выступает",
        "why": "*is appearing* — выступает, действие."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Глагол состояния: вопрос и отрицание — через do / does. Глагол-действие в Continuous — с -ing.",
   "items": [
    {
     "s": "Are you remember Kate from our old school?",
     "bad": 0,
     "fix": [
      "Do"
     ],
     "why": "*remember* — состояние, в Continuous не ставят. Вопрос в Present Simple — через *Do*: Do you remember…?",
     "wrong": [
      {
       "a": [
        "Is",
        "Does"
       ],
       "why": "С *you* в Present Simple нужно *Do*: Do you remember…?"
      }
     ],
     "pick": {
      "2": "*remember* стоит правильно — без -ing. Ошибка во вспомогательном слове перед you."
     },
     "retry": {
      "s": "Is this jacket belong to you?",
      "bad": 0,
      "fix": [
       "Does"
      ],
      "why": "*belong* — состояние. Вопрос в Present Simple — через *Does* (this jacket — оно): Does this jacket belong to you?",
      "wrong": [
       {
        "a": [
         "Do",
         "Are"
        ],
        "why": "*this jacket* — оно, нужно *Does*."
       }
      ],
      "pick": {
       "3": "*belong* стоит правильно: после does — без -s. Ошибка в первом слове."
      }
     }
    },
    {
     "s": "My parents are think about moving to Canada.",
     "bad": 3,
     "fix": [
      "thinking"
     ],
     "why": "*think about* = «обдумывать» — это действие, тут Continuous можно: *are thinking*.",
     "wrong": [
      {
       "a": [
        "thinks"
       ],
       "why": "После *are* нужен глагол с -ing: *thinking*."
      }
     ],
     "pick": {
      "2": "*are* стоит правильно: родители обдумывают переезд, это действие. Ошибка в форме глагола после are."
     },
     "retry": {
      "s": "Look! Grandma is taste the cake.",
      "bad": 3,
      "fix": [
       "tasting"
      ],
      "why": "*taste* = «пробовать» — действие, бабушка делает это сейчас: *is tasting*.",
      "wrong": [
       {
        "a": [
         "tastes"
        ],
        "why": "После *is* нужен глагол с -ing: *tasting*."
       }
      ],
      "pick": {
       "2": "*is* на месте: пробовать — действие. Ошибка в форме глагола."
      }
     }
    },
    {
     "s": "I am not understand this question.",
     "bad": 1,
     "fix": [
      "do"
     ],
     "why": "*understand* — состояние, в Continuous не ставят. Отрицание в Present Simple: *I do not understand* (I don't understand).",
     "wrong": [
      {
       "a": [
        "does",
        "is"
       ],
       "why": "С *I* нужно *do*: I do not understand."
      }
     ],
     "pick": {
      "3": "*understand* стоит правильно — без -ing. Ошибка в слове перед not."
     },
     "retry": {
      "s": "She is not know the answer.",
      "bad": 1,
      "fix": [
       "does"
      ],
      "why": "*know* — состояние. Отрицание в Present Simple: *She does not know* (doesn't know).",
      "wrong": [
       {
        "a": [
         "do",
         "am"
        ],
        "why": "С *she* нужно *does*: She does not know."
       }
      ],
      "pick": {
       "3": "*know* стоит правильно: после does not — без -s. Ошибка в слове перед not."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Глагол состояния — знаю, верю, люблю, владею. Действие — то, что делают сейчас и можно поставить в Continuous.",
   "items": [
    {
     "q": "Четыре глагола здесь — состояния, их нельзя поставить в Continuous. Что лишнее?",
     "cards": [
      {
       "t": "know",
       "why": "*know* — знать: состояние, только Simple."
      },
      {
       "t": "believe",
       "why": "*believe* — верить: состояние, только Simple."
      },
      {
       "t": "prefer",
       "why": "*prefer* — предпочитать: состояние, только Simple."
      },
      {
       "t": "own",
       "why": "*own* — владеть: состояние, только Simple."
      },
      {
       "t": "have lunch",
       "ok": true,
       "why": "*have lunch* — обедать: это действие, его можно поставить в Continuous (We're having lunch). Лишнее — оно."
      }
     ],
     "why": "have в значении «есть, обедать, принимать ванну» — действие. know, believe, prefer, own — только состояния.",
     "retry": {
      "q": "Четыре глагола здесь — состояния, их нельзя поставить в Continuous. Что лишнее?",
      "cards": [
       {
        "t": "understand",
        "why": "*understand* — понимать: состояние, только Simple."
       },
       {
        "t": "hate",
        "why": "*hate* — ненавидеть: состояние, только Simple."
       },
       {
        "t": "need",
        "why": "*need* — нуждаться: состояние, только Simple."
       },
       {
        "t": "belong",
        "why": "*belong* — принадлежать: состояние, только Simple."
       },
       {
        "t": "see a friend tonight",
        "ok": true,
        "why": "*see a friend* = «встречаться с другом» — действие, можно в Continuous (I'm seeing a friend tonight). Лишнее — оно."
       }
      ],
      "why": "see в значении «встречаться» — действие. understand, hate, need, belong — только состояния."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно составлено?",
   "say": "Реши, правильно ли составлено каждое предложение.",
   "hint": "Глаголы состояния (prefer, contain, believe…) в Continuous не бывают. Но think about, have lunch / a great time, see = встречаться — действия.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "I'm thinking about buying a guitar.",
       "ok": true,
       "why": "Верно: *think about* = «обдумывать» — действие, Continuous можно.",
       "brief": "think about — действие."
      },
      {
       "s": "We're having a great time at Emily's party.",
       "ok": true,
       "why": "Верно: *have a great time* = «отлично проводить время» — действие.",
       "brief": "have a great time — действие."
      },
      {
       "s": "This box is containing old photos.",
       "ok": false,
       "why": "*contain* — содержать, это состояние. Правильно: *This box contains old photos*.",
       "brief": "contain — только Simple."
      },
      {
       "s": "Do you remember our first day at school?",
       "ok": true,
       "why": "Верно: *remember* — состояние, вопрос в Present Simple через do.",
       "brief": "remember — Simple."
      },
      {
       "s": "Ben is preferring football to tennis.",
       "ok": false,
       "why": "*prefer* — состояние, в Continuous не ставят. Правильно: *Ben prefers football to tennis*.",
       "brief": "prefer — только Simple."
      }
     ],
     "why": "Глаголы состояния (contain, prefer, remember) — только Simple. think about, have a great time — действия, их можно в Continuous.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "I'm not believing his story.",
        "ok": false,
        "why": "*believe* — состояние. Правильно: *I don't believe his story*.",
        "brief": "believe — только Simple."
       },
       {
        "s": "Max is seeing his grandparents at the weekend.",
        "ok": true,
        "why": "Верно: *see* = «встречаться, навещать» — действие, Continuous можно.",
        "brief": "see = встречаться — действие."
       },
       {
        "s": "The pizza is smelling great!",
        "ok": false,
        "why": "*smell* = «пахнуть» — состояние. Правильно: *The pizza smells great!*",
        "brief": "smell = пахнуть — Simple."
       },
       {
        "s": "My sister owns a lot of books.",
        "ok": true,
        "why": "Верно: *own* — владеть, состояние, Present Simple.",
        "brief": "own — Simple."
       },
       {
        "s": "Are you having a bath? Hurry up!",
        "ok": true,
        "why": "Верно: *have a bath* = «принимать ванну» — действие прямо сейчас.",
        "brief": "have a bath — действие."
       }
      ],
      "why": "believe, smell (= пахнуть), own — только Simple. have a bath, see (= встречаться) — действия, их можно в Continuous."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Глагол состояния — без am / is / are и без -ing. Действие сейчас — am / is / are + -ing.",
   "items": [
    {
     "ru": "Я не понимаю, почему он такой эгоистичный.",
     "words": [
      "I",
      "don't",
      "understand",
      "why",
      "he",
      "is",
      "so",
      "selfish"
     ],
     "answer": "I don't understand why he is so selfish.",
     "why": "*understand* — состояние: Present Simple, отрицание через *don't*.",
     "extra": [
      "am"
     ],
     "extraWhy": {
      "am": "*am* не нужно: understand не ставят в Continuous. Отрицание — *don't understand*."
     },
     "other": "Начни с I don't + глагол, потом why + он + is + какой.",
     "retry": {
      "ru": "Эта книга принадлежит моему лучшему другу.",
      "words": [
       "This",
       "book",
       "belongs",
       "to",
       "my",
       "best",
       "friend"
      ],
      "answer": "This book belongs to my best friend.",
      "why": "*belong* — состояние: Present Simple, *belongs*.",
      "extra": [
       "is"
      ],
      "extraWhy": {
       "is": "*is* не нужно: belong не ставят в Continuous. Правильно — *belongs*."
      },
      "other": "Начни с This book, потом глагол с -s."
     }
    },
    {
     "ru": "Мы обдумываем поездку в Шотландию.",
     "words": [
      "We",
      "are",
      "thinking",
      "about",
      "a",
      "trip",
      "to",
      "Scotland"
     ],
     "answer": "We are thinking about a trip to Scotland.",
     "why": "*think about* = «обдумывать» — действие, поэтому Continuous: *are thinking*.",
     "extra": [
      "think"
     ],
     "extraWhy": {
      "think": "*think* без -ing — это «считаем». А мы обдумываем поездку: *are thinking*."
     },
     "other": "Начни с We are + глагол с -ing, потом about.",
     "retry": {
      "ru": "Мои друзья сейчас обедают в кафе.",
      "words": [
       "My",
       "friends",
       "are",
       "having",
       "lunch",
       "at",
       "a",
       "café",
       "now"
      ],
      "answer": "My friends are having lunch at a café now.",
      "why": "*have lunch* = «обедать» — действие сейчас: *are having*.",
      "extra": [
       "have"
      ],
      "extraWhy": {
       "have": "*have* без -ing — «имеют». А друзья обедают прямо сейчас: *are having*."
      },
      "alt": [
       "Now my friends are having lunch at a café."
      ],
      "other": "Начни с My friends are + глагол с -ing."
     }
    }
   ]
  }
 ]
};
