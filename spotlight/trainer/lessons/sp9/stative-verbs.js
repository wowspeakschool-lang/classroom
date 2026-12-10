/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-stative-verbs",
 "grade": 9,
 "group": "10+",
 "module": "Module 1 · Celebrations",
 "topic": "Stative verbs",
 "title": "Глаголы состояния: I know (не I'm knowing), I think / I'm thinking",
 "video": "10+/Stative verbs+perception and feelings 2.mp4",
 "memo": {
  "rule": "*Глаголы состояния* называют не действие, а то, что мы *знаем, чувствуем, воспринимаем, чем владеем*. В Continuous их *не ставят*, даже если речь о «сейчас»: I {b:know}, а не I'm knowing.",
  "table": {
   "head": [
    "",
    "Глаголы",
    "Пример"
   ],
   "rows": [
    [
     "*Восприятие*",
     "{b:see, hear, smell, taste, sound, appear}",
     "I {b:hear} music.\nЯ слышу музыку."
    ],
    [
     "*Мысли*",
     "{b:know, believe, realise, remember, forget, understand}",
     "I {b:don't understand}.\nЯ не понимаю."
    ],
    [
     "*Чувства*",
     "{b:like, love, hate, detest, prefer, want, desire}",
     "I {b:prefer} tea.\nЯ больше люблю чай."
    ],
    [
     "*Другие*",
     "{b:have} (= владеть),\n{b:own, belong, cost, need, weigh, contain}",
     "It {b:costs} £50.\nЭто стоит 50 фунтов."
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
      "I {b:think} it's great.\nЯ считаю, что это здорово.",
      "I{o:'m thinking} about it.\nЯ это обдумываю."
     ],
     [
      "have",
      "We {b:have} a big garden.\nУ нас большой сад.",
      "We{o:'re having} a party.\nМы устраиваем вечеринку."
     ],
     [
      "see",
      "I {b:see} what you mean.\nПонимаю, о чём ты.",
      "I{o:'m seeing} Kate tonight.\nВечером встречаюсь с Кейт."
     ],
     [
      "taste",
      "The pie {b:tastes} sweet.\nПирог сладкий на вкус.",
      "Dad{o:'s tasting} the pie.\nПапа пробует пирог."
     ],
     [
      "smell",
      "The roses {b:smell} lovely.\nРозы чудесно пахнут.",
      "Why {o:are} you {o:smelling} the milk?\nЗачем ты нюхаешь молоко?"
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
    "bad": "This costume is belonging to my brother.",
    "good": "This costume belongs to my brother.",
    "why": "belong — состояние: *belongs*."
   },
   {
    "bad": "Are you wanting some cake?",
    "good": "Do you want some cake?",
    "why": "Вопрос — через *do*, без -ing."
   }
  ],
  "remember": "Знаю, верю, люблю, хочу, принадлежит, стоит → {b:без -ing}. Но обдумываю, устраиваю, встречаюсь, пробую, нюхаю — это *действия*, тут можно {o:-ing}.",
  "note": "Ещё два слова с двумя значениями: She {b:appears} nervous (кажется) — She{o:'s appearing} at the festival tonight (выступает). These shoes {b:fit} me (подходят по размеру) — They{o:'re fitting} new lights in the hall (устанавливают).",
  "examples": [
   {
    "en": "I know the words of this song by heart.",
    "ru": "Я знаю слова этой песни наизусть."
   },
   {
    "en": "This old castle belongs to a famous family.",
    "ru": "Этот старый замок принадлежит известной семье."
   },
   {
    "en": "I think Halloween is great fun.",
    "ru": "Я считаю, что Хеллоуин — это очень весело."
   },
   {
    "en": "We're having a barbecue on Sunday.",
    "ru": "В воскресенье мы устраиваем барбекю."
   }
  ]
 },
 "exercises": [
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Глаголы состояния: восприятие, мысли, чувства, владение, цена, вес. Глаголы действия — то, что мы *делаем*.",
   "items": [
    {
     "q": "Четыре глагола — глаголы состояния. Какой лишний?",
     "cards": [
      {
       "t": "dance",
       "ok": true,
       "why": "*dance* — танцевать, это действие. Можно сказать I'm dancing. Этот глагол лишний."
      },
      {
       "t": "know",
       "why": "*know* — знать, это мысли: глагол состояния."
      },
      {
       "t": "belong",
       "why": "*belong* — принадлежать: глагол состояния."
      },
      {
       "t": "prefer",
       "why": "*prefer* — предпочитать, это чувства: глагол состояния."
      },
      {
       "t": "cost",
       "why": "*cost* — стоить: глагол состояния."
      }
     ],
     "retry": {
      "q": "Четыре глагола — глаголы состояния. Какой лишний?",
      "cards": [
       {
        "t": "decorate",
        "ok": true,
        "why": "*decorate* — украшать, это действие. Можно сказать I'm decorating. Этот глагол лишний."
       },
       {
        "t": "understand",
        "why": "*understand* — понимать, это мысли: глагол состояния."
       },
       {
        "t": "own",
        "why": "*own* — владеть: глагол состояния."
       },
       {
        "t": "hate",
        "why": "*hate* — ненавидеть, это чувства: глагол состояния."
       },
       {
        "t": "weigh",
        "why": "*weigh* — весить: глагол состояния."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "Глагол состояния (знаю, понимаю, принадлежит) — в Present Simple, даже если речь о «сейчас».",
   "items": [
    {
     "q": "Now I ___ what you mean!",
     "opts": [
      {
       "t": "understand",
       "ok": true,
       "why": "*understand* — глагол состояния: даже со словом now — Present Simple."
      },
      {
       "t": "am understanding",
       "why": "*understand* — понимать, это состояние. В Continuous не ставим: *I understand*."
      },
      {
       "t": "understanding",
       "why": "Так нельзя: и am пропущено, и -ing здесь не нужно. Правильно: *I understand*."
      }
     ],
     "retry": {
      "q": "This lovely costume ___ to my older sister.",
      "opts": [
       {
        "t": "belongs",
        "ok": true,
        "why": "*belong* — принадлежать, глагол состояния: *belongs* (it + -s)."
       },
       {
        "t": "is belonging",
        "why": "*belong* — состояние. В Continuous не ставим: *belongs*."
       },
       {
        "t": "belong",
        "why": "*This costume* — он (it): нужно окончание -s, *belongs*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какая группа?",
   "say": "Разложи глаголы состояния по группам.",
   "hint": "Восприятие — глаза, уши, нос, язык. Мысли — голова. Чувства — сердце. Другое — владею, стою, вешу, нуждаюсь.",
   "items": [
    {
     "cols": [
      "Восприятие",
      "Мысли",
      "Чувства",
      "Другое"
     ],
     "why": "Восприятие — что видим, слышим, чуем. Мысли — что знаем, помним, понимаем. Чувства — что любим, хотим. Другое — владение, цена, вес, нужда.",
     "cards": [
      {
       "t": "hear",
       "c": 0,
       "why": "*hear* — слышать: восприятие."
      },
      {
       "t": "sound",
       "c": 0,
       "why": "*sound* — звучать: восприятие."
      },
      {
       "t": "believe",
       "c": 1,
       "why": "*believe* — верить: мысли."
      },
      {
       "t": "realise",
       "c": 1,
       "why": "*realise* — осознавать: мысли."
      },
      {
       "t": "detest",
       "c": 2,
       "why": "*detest* — терпеть не мочь: чувства."
      },
      {
       "t": "prefer",
       "c": 2,
       "why": "*prefer* — предпочитать: чувства."
      },
      {
       "t": "own",
       "c": 3,
       "why": "*own* — владеть: другое."
      },
      {
       "t": "weigh",
       "c": 3,
       "why": "*weigh* — весить: другое."
      }
     ],
     "retry": {
      "cols": [
       "Восприятие",
       "Мысли",
       "Чувства",
       "Другое"
      ],
      "why": "Восприятие — что видим, слышим, чуем. Мысли — что знаем, помним, понимаем. Чувства — что любим, хотим. Другое — владение, цена, вес, нужда.",
      "cards": [
       {
        "t": "see",
        "c": 0,
        "why": "*see* — видеть: восприятие."
       },
       {
        "t": "smell",
        "c": 0,
        "why": "*smell* — пахнуть: восприятие."
       },
       {
        "t": "remember",
        "c": 1,
        "why": "*remember* — помнить: мысли."
       },
       {
        "t": "know",
        "c": 1,
        "why": "*know* — знать: мысли."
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
        "t": "cost",
        "c": 3,
        "why": "*cost* — стоить: другое."
       },
       {
        "t": "need",
        "c": 3,
        "why": "*need* — нуждаться: другое."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол из скобок в нужную форму.",
   "hint": "*taste, smell* в значении «быть на вкус, пахнуть» — состояние: Present Simple, it + -s.",
   "items": [
    {
     "q": "Mmm, this birthday cake ___ (taste) delicious! Can I have another piece?",
     "answers": [
      "tastes"
     ],
     "why": "*taste* — «быть на вкус», это состояние: Present Simple, *tastes*.",
     "wrong": [
      {
       "a": [
        "is tasting"
       ],
       "why": "*is tasting* — «пробует» (действие). А торт сам по себе вкусный — состояние: *tastes*."
      },
      {
       "a": [
        "taste"
       ],
       "why": "*this cake* — он (it): нужно окончание -s, *tastes*."
      }
     ],
     "other": "Нужен Present Simple: this cake (it) + глагол с -s.",
     "retry": {
      "q": "Mmm! The turkey ___ (smell) wonderful. Is it ready?",
      "answers": [
       "smells"
      ],
      "why": "*smell* — «пахнуть», это состояние: Present Simple, *smells*.",
      "wrong": [
       {
        "a": [
         "is smelling"
        ],
        "why": "*is smelling* — «нюхает» (действие). А индейка сама пахнет — состояние: *smells*."
       },
       {
        "a": [
         "smell"
        ],
        "why": "*The turkey* — она (it): нужно окончание -s, *smells*."
       }
      ],
      "other": "Нужен Present Simple: the turkey (it) + глагол с -s."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Перед вечеринкой",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "Действие (пробую, принимаю душ, обдумываю) — можно с -ing. Состояние (вкус, владение, мнение) — без -ing.",
   "items": [
    {
     "names": [
      "Mum",
      "Alex"
     ],
     "scene": "До праздника час. Мама заходит на кухню и видит Алекса с ложкой.",
     "lines": [
      {
       "who": 0,
       "t": "Alex, what are you doing?"
      },
      {
       "who": 1,
       "t": "I ___ the sauce. It needs more salt.",
       "opts": [
        {
         "t": "am tasting",
         "ok": true,
         "why": "«Пробую» — это действие: *am tasting*."
        },
        {
         "t": "taste",
         "why": "*I taste* — Present Simple, так говорят о привычном. А Алекс пробует соус прямо сейчас — действие в процессе: *am tasting*."
        },
        {
         "t": "tasting",
         "why": "Пропущено *am*: I am tasting."
        }
       ]
      },
      {
       "who": 0,
       "t": "You're right. And where's Dad?"
      },
      {
       "who": 1,
       "t": "He ___ a shower. The guests are arriving at six.",
       "opts": [
        {
         "t": "is having",
         "ok": true,
         "why": "*have a shower* — «принимать душ», это действие: *is having*."
        },
        {
         "t": "has",
         "why": "*has* — «у него есть». А здесь «принимает душ» — действие: *is having*."
        },
        {
         "t": "have",
         "why": "He — с he нужно *is having*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good. ___ this dress is OK for the party?",
       "opts": [
        {
         "t": "Do you think",
         "ok": true,
         "why": "*think* = «считать, полагать» — мнение, состояние: *Do you think…?*"
        },
        {
         "t": "Are you thinking",
         "why": "*Are you thinking* — «ты обдумываешь?». А мама спрашивает мнение: *Do you think…?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, it's perfect!"
      }
     ],
     "why": "Пробую, принимает душ — действия, с -ing. Считаешь (мнение) — состояние, Present Simple.",
     "retry": {
      "names": [
       "Kate",
       "Ben"
      ],
      "scene": "Кейт и Бен в магазине выбирают подарок для мамы.",
      "lines": [
       {
        "who": 0,
        "t": "What ___ about this scarf for Mum?",
        "opts": [
         {
          "t": "do you think",
          "ok": true,
          "why": "*think* = «считать» — спрашиваем мнение: *do you think*."
         },
         {
          "t": "are you thinking",
          "why": "*are you thinking* — «что ты обдумываешь?». А спрашивают мнение: *do you think*."
         }
        ]
       },
       {
        "who": 1,
        "t": "It's nice, but it ___ £60! That's too much.",
        "opts": [
         {
          "t": "costs",
          "ok": true,
          "why": "*cost* — стоить, глагол состояния: *costs*."
         },
         {
          "t": "is costing",
          "why": "*cost* — состояние, в Continuous не ставим: *costs*."
         },
         {
          "t": "cost",
          "why": "*it* — нужно окончание -s: *costs*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. Let's get her some flowers. She ___ roses.",
        "opts": [
         {
          "t": "loves",
          "ok": true,
          "why": "*love* — чувство, глагол состояния: *loves*."
         },
         {
          "t": "is loving",
          "why": "*love* — состояние, в Continuous не ставим: *loves*."
         },
         {
          "t": "love",
          "why": "*She* — нужно окончание -s: *loves*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Great idea!"
       }
      ],
      "why": "Считать (мнение), стоить, любить — глаголы состояния: Present Simple."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что значит глагол?",
   "say": "Соедини предложение с переводом глагола.",
   "hint": "Simple — состояние: считаю, у меня есть, понимаю. Continuous — действие: обдумываю, устраиваем, встречаюсь.",
   "items": [
    {
     "pairs": [
      {
       "l": "I think it's a great idea.",
       "r": "считаю",
       "why": "*think* в Simple — мнение: «считаю»."
      },
      {
       "l": "I'm thinking about my costume.",
       "r": "обдумываю",
       "why": "*thinking* — действие: «обдумываю»."
      },
      {
       "l": "We have a big garden.",
       "r": "у нас есть",
       "why": "*have* в Simple — владение: «у нас есть»."
      },
      {
       "l": "We're having a barbecue.",
       "r": "устраиваем",
       "why": "*having a barbecue* — действие: «устраиваем»."
      },
      {
       "l": "I see what you mean.",
       "r": "понимаю",
       "why": "*see* в Simple — «понимаю»."
      },
      {
       "l": "I'm seeing Lucy tomorrow.",
       "r": "встречаюсь",
       "why": "*seeing* — действие: «встречаюсь»."
      }
     ],
     "why": "Один глагол — два значения: в Simple — состояние, в Continuous — действие.",
     "retry": {
      "pairs": [
       {
        "l": "The pie tastes sweet.",
        "r": "сладкий на вкус",
        "why": "*tastes* — состояние: «на вкус»."
       },
       {
        "l": "Dad is tasting the pie.",
        "r": "пробует",
        "why": "*is tasting* — действие: «пробует»."
       },
       {
        "l": "The flowers smell lovely.",
        "r": "пахнут",
        "why": "*smell* — состояние: «пахнут»."
       },
       {
        "l": "Why are you smelling the milk?",
        "r": "нюхаешь",
        "why": "*are smelling* — действие: «нюхаешь»."
       },
       {
        "l": "The singer appears nervous.",
        "r": "кажется",
        "why": "*appears* — состояние: «кажется»."
       },
       {
        "l": "The singer is appearing at the festival tonight.",
        "r": "выступает",
        "why": "*is appearing* — действие: «выступает»."
       }
      ],
      "why": "Один глагол — два значения: в Simple — состояние, в Continuous — действие."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Семейный праздник",
   "hint": "Состояние — люблю, владею, знаю, пахнет, хочу, верю. Действие — встречаемся, украшаем, печём, помогаем.",
   "items": [
    {
     "task": "Нажми на все глаголы состояния.",
     "text": "I love Thanksgiving! My aunt owns a big house in the country, and every year the whole family meets there. We all know the same old songs, and the turkey always smells amazing. This year I want to help in the kitchen.",
     "ok": [
      1,
      5,
      22,
      31,
      36
     ],
     "notes": {
      "18": "*meets* — встречается, это действие.",
      "38": "*help* — помогать, это действие."
     },
     "why": "Глаголы состояния: *love*, *owns*, *know*, *smells*, *want*. А *meets* и *help* — действия.",
     "retry": {
      "task": "Нажми на все глаголы состояния.",
      "text": "My grandparents have a lovely old house by the sea. I really like it there. Every New Year we decorate the tree together, and Grandma bakes a huge pie. I believe nobody makes better pies than Grandma!",
      "ok": [
       2,
       12,
       30
      ],
      "notes": {
       "19": "*decorate* — украшать, это действие.",
       "25": "*bakes* — печёт, это действие.",
       "32": "*makes* — делает, печёт, это действие."
      },
      "why": "Глаголы состояния: *have* (= есть, владеют), *like*, *believe*. А *decorate* и *bakes* — действия."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Исправь предложение",
   "hint": "Глагол состояния — в Present Simple. Отрицание — *don't / doesn't* + глагол, вопрос — *Do / Does* + кто + глагол.",
   "items": [
    {
     "src": "I'm not believing in ghosts.",
     "task": "Перепиши предложение правильно.",
     "answers": [
      "I don't believe in ghosts.",
      "I do not believe in ghosts."
     ],
     "why": "*believe* — глагол состояния: Present Simple, отрицание *don't believe*.",
     "wrong": [
      {
       "a": [
        "I'm not believe in ghosts."
       ],
       "why": "В Present Simple отрицание — через *don't*: I don't believe."
      },
      {
       "a": [
        "I not believe in ghosts."
       ],
       "why": "Пропущено *don't*: I don't believe."
      }
     ],
     "other": "Начни так: I don't …",
     "retry": {
      "src": "Are you knowing the answer?",
      "task": "Перепиши предложение правильно.",
      "answers": [
       "Do you know the answer?"
      ],
      "why": "*know* — глагол состояния: Present Simple, вопрос *Do you know…?*",
      "wrong": [
       {
        "a": [
         "Are you know the answer?"
        ],
        "why": "В Present Simple вопрос — через *Do*: Do you know…?"
       },
       {
        "a": [
         "Do you knowing the answer?"
        ],
        "why": "После *Do you* — глагол без -ing: Do you know…?"
       }
      ],
      "other": "Начни так: Do you …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "*have* (устраивать, принимать), *taste* (пробовать) в значении действия — Continuous: *am / is / are* + *-ing*.",
   "items": [
    {
     "s": "We are have a fancy dress party on Saturday.",
     "bad": 2,
     "fix": [
      "having"
     ],
     "why": "*have a party* — «устраивать вечеринку», это действие: *are having*.",
     "wrong": [
      {
       "a": [
        "haveing"
       ],
       "why": "Немое -e перед -ing убираем: *having*."
      }
     ],
     "pick": {
      "1": "*are* на месте: устраивать вечеринку — действие, Continuous можно. Ошибка в глаголе."
     },
     "retry": {
      "s": "Look, Dad is taste the soup to check the salt.",
      "bad": 3,
      "fix": [
       "tasting"
      ],
      "why": "Пробует — это действие: *is tasting*.",
      "wrong": [
       {
        "a": [
         "tastes"
        ],
        "why": "*tastes* — «на вкус», состояние. А папа пробует суп прямо сейчас — действие: *is tasting*."
       }
      ],
      "pick": {
       "2": "*is* на месте: пробовать — действие, Continuous можно. Ошибка в глаголе."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли?",
   "hint": "Состояние (хочу, считаю, стоит, есть) — без -ing. Действие (обедаем, обдумываем) — можно с -ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I'm wanting a new phone for my birthday.",
       "ok": false,
       "why": "*want* — состояние: *I want a new phone*.",
       "brief": "Нужно I want."
      },
      {
       "s": "My cousin is having lunch with us.",
       "ok": true,
       "why": "Всё верно: *have lunch* — обедать, это действие.",
       "brief": "have lunch — действие."
      },
      {
       "s": "This dress costs £50.",
       "ok": true,
       "why": "Всё верно: *cost* — состояние, Present Simple.",
       "brief": "cost — состояние."
      },
      {
       "s": "I'm thinking you're right.",
       "ok": false,
       "why": "*think* = «считать» — мнение, состояние: *I think you're right*.",
       "brief": "Нужно I think."
      },
      {
       "s": "The cake tastes of lemon.",
       "ok": true,
       "why": "Всё верно: *taste* = «иметь вкус» — состояние.",
       "brief": "taste — на вкус."
      }
     ],
     "why": "Состояние — Present Simple; действие (have lunch) — можно Continuous.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "My uncle is owning two restaurants.",
        "ok": false,
        "why": "*own* — владеть, состояние: *My uncle owns two restaurants*.",
        "brief": "Нужно owns."
       },
       {
        "s": "We're thinking about a present for Mum.",
        "ok": true,
        "why": "Всё верно: *think about* — обдумывать, действие.",
        "brief": "thinking about — обдумываем."
       },
       {
        "s": "This book belongs to Kate.",
        "ok": true,
        "why": "Всё верно: *belong* — состояние, Present Simple.",
        "brief": "belong — состояние."
       },
       {
        "s": "Do you remember her name?",
        "ok": true,
        "why": "Всё верно: *remember* — состояние, вопрос через Do.",
        "brief": "remember — состояние."
       },
       {
        "s": "I'm seeing what you mean.",
        "ok": false,
        "why": "*see* = «понимать» — состояние: *I see what you mean*.",
        "brief": "Нужно I see."
       }
      ],
      "why": "Состояние — Present Simple; действие (think about — обдумывать) — можно Continuous."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "*see* = «встречаться» — действие: можно Continuous. *weigh* = «весить» — состояние: только Simple.",
   "items": [
    {
     "ru": "Сегодня вечером я встречаюсь с Эмили.",
     "words": [
      "I",
      "am",
      "seeing",
      "Emily",
      "this",
      "evening"
     ],
     "extra": [
      "see"
     ],
     "answer": "I am seeing Emily this evening.",
     "alt": [
      "This evening I am seeing Emily."
     ],
     "why": "*see* = «встречаться» — действие (договорённость): *am seeing*.",
     "extraWhy": {
      "see": "*see* без -ing — это «вижу, понимаю». «Встречаюсь» — действие: *am seeing*."
     },
     "wrong": [
      {
       "a": "I seeing am Emily this evening.",
       "why": "Сначала *am*, потом глагол с -ing: am seeing."
      }
     ],
     "other": "Начни с I am, потом глагол с -ing.",
     "retry": {
      "ru": "Эта коробка с подарками весит пять килограммов.",
      "words": [
       "this",
       "box",
       "of",
       "presents",
       "weighs",
       "five",
       "kilos"
      ],
      "extra": [
       "is"
      ],
      "answer": "This box of presents weighs five kilos.",
      "why": "*weigh* = «весить» — глагол состояния: Present Simple, *weighs*.",
      "extraWhy": {
       "is": "*weigh* — состояние: без is и без -ing, просто *weighs*."
      },
      "wrong": [
       {
        "a": "This box weighs of presents five kilos.",
        "why": "Сначала вся группа This box of presents, потом глагол weighs."
       }
      ],
      "other": "Начни с This box of presents, потом weighs."
     }
    }
   ]
  }
 ]
};
