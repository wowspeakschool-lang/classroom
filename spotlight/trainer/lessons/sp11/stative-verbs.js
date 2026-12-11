/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-stative-verbs",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Stative verbs",
 "title": "Глаголы состояния: I know, а не I'm knowing; I think / I'm thinking",
 "video": "10+/Stative verbs+perception and feelings 2.mp4",
 "memo": {
  "rule": "*Глаголы состояния* называют не действие, а то, что мы *воспринимаем, знаем, чувствуем, чем владеем*. В Continuous их не ставят, даже когда речь о «сейчас»: I {b:know}, а не I'm knowing.",
  "table": {
   "title": "Четыре группы глаголов состояния",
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
     "I {b:don't remember} his name.\nЯ не помню, как его зовут."
    ],
    [
     "*Чувства*",
     "{b:like, love, hate, detest, prefer, want, desire}",
     "Jo {b:prefers} tea.\nДжо больше любит чай."
    ],
    [
     "*Другие*",
     "{b:be, have} (= иметь), {b:own, belong, cost, need, contain, include, fit, matter, weigh}",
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
      "I {b:think} she's right.\nЯ считаю, что она права.",
      "I{o:'m thinking} about it.\nЯ это обдумываю."
     ],
     [
      "have",
      "We {b:have} a big garden.\nУ нас большой сад.",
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
      "The pie {b:smells} great.\nПирог чудесно пахнет.",
      "Why {o:are} you {o:smelling} the milk?\nЗачем ты нюхаешь молоко?"
     ],
     [
      "appear",
      "He {b:appears} calm.\nОн кажется спокойным.",
      "He{o:'s appearing} in a play.\nОн выступает в спектакле."
     ],
     [
      "fit",
      "These jeans {b:fit} me.\nДжинсы мне впору.",
      "They{o:'re fitting} a new door.\nОни ставят новую дверь."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I'm not understanding this question.",
    "good": "I don't understand this question.",
    "why": "understand — состояние: без -ing."
   },
   {
    "bad": "Are you believing him?",
    "good": "Do you believe him?",
    "why": "believe — состояние: вопрос через *do / does*, без -ing."
   },
   {
    "bad": "Look! Grandma has a nap.",
    "good": "Look! Grandma is having a nap.",
    "why": "have a nap — действие: is + {o:-ing}."
   }
  ],
  "remember": "Знаю, помню, считаю, люблю, хочу, у меня есть, принадлежит, стоит → {b:без -ing}. А обдумываю, обедаю, встречаюсь, пробую, нюхаю, выступаю — *действия*, тут {o:-ing} можно.",
  "note": "look, feel и enjoy иногда бывают с -ing — об этом следующий урок.",
  "examples": [
   {
    "en": "I believe that true friends always tell the truth.",
    "ru": "Я верю, что настоящие друзья всегда говорят правду."
   },
   {
    "en": "This old watch belongs to my grandad.",
    "ru": "Эти старые часы принадлежат моему дедушке."
   },
   {
    "en": "I'm thinking about inviting my cousins to my party.",
    "ru": "Я подумываю пригласить двоюродных братьев на свой праздник."
   },
   {
    "en": "We're having a family dinner at the moment.",
    "ru": "У нас сейчас семейный ужин."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Состояние или действие?",
   "hint": "Понимаю, на вкус, у меня есть — состояние: Present Simple. Встречаюсь, пробую, провожу время — действие: можно -ing.",
   "items": [
    {
     "q": "I ___ what you mean, but I don't agree.",
     "opts": [
      {
       "t": "see",
       "why": "see здесь = «понимаю» — это состояние: *I see*.",
       "ok": true
      },
      {
       "t": "am seeing",
       "why": "see = «понимать» в Continuous не ставят. *I'm seeing* значит «встречаюсь с кем-то». Правильно: *I see*."
      },
      {
       "t": "sees",
       "why": "С I — без -s: *I see*."
      }
     ],
     "retry": {
      "q": "Mum ___ Aunt Jane for lunch tomorrow.",
      "opts": [
       {
        "t": "is seeing",
        "why": "see здесь = «встречается» — это действие, договорённость: *is seeing*.",
        "ok": true
       },
       {
        "t": "sees",
        "why": "Здесь see = «встречаться», это действие, встреча назначена на завтра: *is seeing*."
       },
       {
        "t": "see",
        "why": "Mum — она: *is seeing*."
       }
      ]
     }
    },
    {
     "q": "This soup ___ delicious! Can I have some more?",
     "opts": [
      {
       "t": "tastes",
       "why": "taste здесь = «на вкус» — состояние: *tastes*.",
       "ok": true
      },
      {
       "t": "is tasting",
       "why": "*is tasting* = «пробует». А суп вкусный — это состояние: *tastes*."
      },
      {
       "t": "taste",
       "why": "This soup — он (it): нужно -s, *tastes*."
      }
     ],
     "retry": {
      "q": "Dad ___ the sauce to see if it needs more salt.",
      "opts": [
       {
        "t": "is tasting",
        "why": "taste здесь = «пробует» — действие сейчас: *is tasting*.",
        "ok": true
       },
       {
        "t": "tastes",
        "why": "Папа пробует соус прямо сейчас — это действие: *is tasting*."
       },
       {
        "t": "taste",
        "why": "Dad — он: *is tasting*."
       }
      ]
     }
    },
    {
     "q": "My cousin ___ a new tablet, but she never uses it.",
     "opts": [
      {
       "t": "has",
       "why": "have здесь = «иметь, владеть» — состояние: *has*.",
       "ok": true
      },
      {
       "t": "is having",
       "why": "have = «иметь» в Continuous не ставят: *has*."
      },
      {
       "t": "have",
       "why": "My cousin — она: *has*."
      }
     ],
     "retry": {
      "q": "We ___ a great time at Grandpa's birthday party!",
      "opts": [
       {
        "t": "are having",
        "why": "have a great time = «отлично проводить время» — это действие, прямо сейчас: *are having*.",
        "ok": true
       },
       {
        "t": "have",
        "why": "Мы на празднике прямо сейчас, have a great time — действие: *are having*."
       },
       {
        "t": "has",
        "why": "С we — *are having*."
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
   "hint": "Восприятие — что слышим, видим, чувствуем на вкус и запах. Мысли — знаем, помним. Чувства — любим, хотим. Другие — владеем, стоит, принадлежит.",
   "items": [
    {
     "cols": [
      "восприятие",
      "мысли",
      "чувства",
      "другие"
     ],
     "cards": [
      {
       "t": "hear",
       "c": 0,
       "why": "hear — слышать: восприятие."
      },
      {
       "t": "sound",
       "c": 0,
       "why": "sound — звучать: восприятие."
      },
      {
       "t": "know",
       "c": 1,
       "why": "know — знать: мысли."
      },
      {
       "t": "realise",
       "c": 1,
       "why": "realise — осознавать: мысли."
      },
      {
       "t": "hate",
       "c": 2,
       "why": "hate — ненавидеть: чувства."
      },
      {
       "t": "prefer",
       "c": 2,
       "why": "prefer — предпочитать: чувства."
      },
      {
       "t": "belong",
       "c": 3,
       "why": "belong — принадлежать: другие."
      },
      {
       "t": "cost",
       "c": 3,
       "why": "cost — стоить: другие."
      }
     ],
     "why": "Все эти глаголы — глаголы состояния: их не ставят в Continuous.",
     "retry": {
      "cols": [
       "восприятие",
       "мысли",
       "чувства",
       "другие"
      ],
      "cards": [
       {
        "t": "see",
        "c": 0,
        "why": "see — видеть: восприятие."
       },
       {
        "t": "taste",
        "c": 0,
        "why": "taste — быть на вкус: восприятие."
       },
       {
        "t": "believe",
        "c": 1,
        "why": "believe — верить: мысли."
       },
       {
        "t": "forget",
        "c": 1,
        "why": "forget — забывать: мысли."
       },
       {
        "t": "love",
        "c": 2,
        "why": "love — любить: чувства."
       },
       {
        "t": "want",
        "c": 2,
        "why": "want — хотеть: чувства."
       },
       {
        "t": "own",
        "c": 3,
        "why": "own — владеть: другие."
       },
       {
        "t": "contain",
        "c": 3,
        "why": "contain — содержать: другие."
       }
      ],
      "why": "Все эти глаголы — глаголы состояния: их не ставят в Continuous."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Present Simple или Present Continuous.",
   "hint": "Состояние (знать, хотеть, принадлежать, подходить по размеру) — Present Simple, «не» — don't / doesn't. think = «обдумывать» — am / is / are thinking.",
   "items": [
    {
     "q": "I ___ (not / know) your cousin's name.",
     "answers": [
      "don't know",
      "do not know"
     ],
     "why": "know — состояние: *don't know*.",
     "wrong": [
      {
       "a": [
        "am not knowing",
        "'m not knowing"
       ],
       "why": "know в Continuous не ставят: *don't know*."
      },
      {
       "a": [
        "not know"
       ],
       "why": "Нужно don't: *don't know*."
      },
      {
       "a": [
        "doesn't know",
        "does not know"
       ],
       "why": "С I — *don't*: I don't know."
      }
     ],
     "other": "Нужно don't know.",
     "retry": {
      "q": "My little brother ___ (want) a dog for his birthday.",
      "answers": [
       "wants"
      ],
      "why": "want — состояние: *wants*.",
      "wrong": [
       {
        "a": [
         "is wanting"
        ],
        "why": "want в Continuous не ставят: *wants*."
       },
       {
        "a": [
         "want"
        ],
        "why": "My little brother — он: *wants*."
       }
      ],
      "other": "Нужно wants."
     }
    },
    {
     "q": "Shh! I ___ (think) about my answer.",
     "answers": [
      "am thinking",
      "'m thinking"
     ],
     "why": "think здесь = «обдумываю» — действие сейчас: *am thinking*.",
     "wrong": [
      {
       "a": [
        "think"
       ],
       "why": "Shh! — обдумываю прямо сейчас, это действие: *am thinking*."
      },
      {
       "a": [
        "is thinking",
        "are thinking"
       ],
       "why": "С I — *am*: am thinking."
      }
     ],
     "other": "Нужно am thinking.",
     "retry": {
      "q": "My parents ___ (think) about moving to the countryside.",
      "answers": [
       "are thinking"
      ],
      "why": "think about = «подумывают, обдумывают» — действие: *are thinking*.",
      "wrong": [
       {
        "a": [
         "think"
        ],
        "why": "think about здесь = «обдумывают» — действие в эти дни: *are thinking*."
       },
       {
        "a": [
         "is thinking"
        ],
        "why": "My parents — двое: *are thinking*."
       }
      ],
      "other": "Нужно are thinking."
     }
    },
    {
     "q": "This old house ___ (belong) to my great-grandparents.",
     "answers": [
      "belongs"
     ],
     "why": "belong — состояние: *belongs*.",
     "wrong": [
      {
       "a": [
        "is belonging"
       ],
       "why": "belong в Continuous не ставят: *belongs*."
      },
      {
       "a": [
        "belong"
       ],
       "why": "This house — он (it): *belongs*."
      }
     ],
     "other": "Нужно belongs.",
     "retry": {
      "q": "These jeans ___ (not / fit) me any more — I've grown!",
      "answers": [
       "don't fit",
       "do not fit"
      ],
      "why": "fit здесь = «подходить по размеру» — состояние: *don't fit*.",
      "wrong": [
       {
        "a": [
         "aren't fitting",
         "are not fitting"
        ],
        "why": "fit = «подходить по размеру» в Continuous не ставят: *don't fit*."
       },
       {
        "a": [
         "doesn't fit",
         "does not fit"
        ],
        "why": "These jeans — они: *don't fit*."
       }
      ],
      "other": "Нужно don't fit."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "На празднике у бабушки",
   "hint": "Знать, владеть, пахнуть (= иметь запах) — состояние: Present Simple. Обедать, ужинать (have dinner) — действие: можно -ing.",
   "items": [
    {
     "names": [
      "Ella",
      "Max"
     ],
     "scene": "Элла и Макс на дне рождения бабушки Эллы.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Max! Why are you standing alone?"
      },
      {
       "who": 1,
       "t": "I ___ anyone here except you!",
       "opts": [
        {
         "t": "don't know",
         "ok": true,
         "why": "know — состояние: *don't know*."
        },
        {
         "t": "am not knowing",
         "why": "know в Continuous не ставят: *don't know*."
        },
        {
         "t": "not know",
         "why": "Нужно don't: *I don't know*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Come on, I'll introduce you. That's my uncle — he ___ a farm in Wales.",
       "opts": [
        {
         "t": "owns",
         "ok": true,
         "why": "own — владеть, состояние: *owns*."
        },
        {
         "t": "is owning",
         "why": "own в Continuous не ставят: *owns*."
        },
        {
         "t": "own",
         "why": "He — он: *owns*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! And what's that wonderful smell?"
      },
      {
       "who": 0,
       "t": "It's Grandma's apple pie. It ___ amazing, doesn't it?",
       "opts": [
        {
         "t": "smells",
         "ok": true,
         "why": "smell здесь = «пахнет» — состояние: *smells*."
        },
        {
         "t": "is smelling",
         "why": "*is smelling* = «нюхает». Пирог пахнет — это состояние: *smells*."
        },
        {
         "t": "smell",
         "why": "It — нужно -s: *smells*."
        }
       ]
      }
     ],
     "why": "know, own, smell (= пахнуть) — глаголы состояния: Present Simple даже о «сейчас».",
     "retry": {
      "names": [
       "Daniel",
       "Ruby"
      ],
      "scene": "Дэниел звонит Руби.",
      "lines": [
       {
        "who": 0,
        "t": "Hi Ruby, it's Daniel. Is this a bad time?"
       },
       {
        "who": 1,
        "t": "A bit — we ___ dinner. Can I call you back?",
        "opts": [
         {
          "t": "are having",
          "ok": true,
          "why": "have dinner = «ужинать» — действие сейчас: *are having*."
         },
         {
          "t": "have",
          "why": "Ужинают прямо сейчас, have dinner — действие: *are having*."
         },
         {
          "t": "has",
          "why": "С we — *are having*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Sure. I just ___ to know if you're free on Saturday.",
        "opts": [
         {
          "t": "want",
          "ok": true,
          "why": "want — состояние: *want*."
         },
         {
          "t": "am wanting",
          "why": "want в Continuous не ставят: *I want*."
         },
         {
          "t": "wants",
          "why": "С I — без -s: *want*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I ___ so. I'll check and call you later!",
        "opts": [
         {
          "t": "think",
          "ok": true,
          "why": "I think so = «думаю, да» — мнение, состояние: *think*."
         },
         {
          "t": "am thinking",
          "why": "Здесь think = «полагаю», это мнение — состояние: *I think so*."
         },
         {
          "t": "thinks",
          "why": "С I — без -s: *think*."
         }
        ]
       }
      ],
      "why": "have dinner — действие (are having); want и think (= полагать) — состояние (Present Simple)."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди глаголы состояния",
   "hint": "Глагол состояния — знать, любить, владеть, предпочитать, принадлежать. Если человек что-то делает прямо сейчас — это действие.",
   "items": [
    {
     "task": "Нажми на все глаголы состояния.",
     "text": "My grandad owns a small bookshop. He knows every book in it and loves old maps. Right now he is reading a letter from a customer. He hates noise and prefers quiet music.",
     "ok": [
      2,
      7,
      13,
      27,
      30
     ],
     "notes": {
      "20": "reading — действие: читает прямо сейчас.",
      "19": "is здесь — часть is reading, это действие."
     },
     "why": "Глаголы состояния: *owns, knows, loves, hates, prefers*. is reading — действие.",
     "retry": {
      "task": "Нажми на все глаголы состояния.",
      "text": "My cousin Lily has two cats. She understands Spanish and wants to live in Spain one day. At the moment she is having a Spanish lesson online. Her laptop belongs to her brother.",
      "ok": [
       3,
       7,
       10,
       29
      ],
      "notes": {
       "22": "having a lesson — действие: у неё сейчас урок.",
       "21": "is здесь — часть is having, это действие."
      },
      "why": "Глаголы состояния: *has* (= владеет), *understands, wants, belongs*. is having a lesson — действие."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Одно слово — два значения",
   "say": "Подбери перевод к каждому предложению.",
   "hint": "Simple — состояние (считаю, у нас есть, понимаю, на вкус). Continuous — действие (обдумываю, устраиваем, встречаюсь, пробует).",
   "items": [
    {
     "pairs": [
      {
       "l": "I think she's right.",
       "r": "Я считаю, что она права.",
       "why": "think в Simple — мнение."
      },
      {
       "l": "I'm thinking about the holidays.",
       "r": "Я думаю о каникулах.",
       "why": "think в Continuous — обдумываю, размышляю."
      },
      {
       "l": "We have a big garden.",
       "r": "У нас большой сад.",
       "why": "have в Simple — владеть."
      },
      {
       "l": "We're having a barbecue in the garden.",
       "r": "Мы устраиваем барбекю в саду.",
       "why": "have в Continuous — действие."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I see your point.",
        "r": "Я понимаю, что ты имеешь в виду.",
        "why": "see в Simple — понимать."
       },
       {
        "l": "I'm seeing my cousins on Friday.",
        "r": "В пятницу я встречаюсь с кузенами.",
        "why": "see в Continuous — встречаться."
       },
       {
        "l": "The tea tastes sweet.",
        "r": "Чай сладкий на вкус.",
        "why": "taste в Simple — вкус."
       },
       {
        "l": "Mum is tasting the tea.",
        "r": "Мама пробует чай.",
        "why": "taste в Continuous — пробовать."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Исправление может состоять из двух слов.",
   "hint": "have a nap, taste the soup — действия: am / is / are + -ing. remember, contain — состояние: после do / does — просто глагол.",
   "items": [
    {
     "s": "Shh! Grandpa has a nap on the sofa.",
     "bad": 2,
     "fix": [
      "is having"
     ],
     "why": "have a nap = «вздремнуть» — действие прямо сейчас: *is having*.",
     "wrong": [
      {
       "a": [
        "having"
       ],
       "why": "Нужны обе части: *is having*."
      }
     ],
     "pick": {
      "0": "*Shh!* — подсказка: прямо сейчас."
     },
     "retry": {
      "s": "Look! Mum tastes the soup.",
      "bad": 2,
      "fix": [
       "is tasting"
      ],
      "why": "taste = «пробовать» — действие прямо сейчас: *is tasting*.",
      "wrong": [
       {
        "a": [
         "tasting"
        ],
        "why": "Нужны обе части: *is tasting*."
       }
      ],
      "pick": {
       "0": "*Look!* — подсказка: прямо сейчас."
      }
     }
    },
    {
     "s": "Do you remembering my cousin Ann?",
     "bad": 2,
     "fix": [
      "remember"
     ],
     "why": "remember — состояние; после Do — просто глагол: *remember*.",
     "wrong": [
      {
       "a": [
        "remembers"
       ],
       "why": "После Do — глагол без окончаний: *remember*."
      }
     ],
     "pick": {
      "0": "*Do* стоит верно: вопрос с глаголом состояния — через do."
     },
     "retry": {
      "s": "Does this cake containing nuts?",
      "bad": 3,
      "fix": [
       "contain"
      ],
      "why": "contain — состояние; после Does — просто глагол: *contain*.",
      "wrong": [
       {
        "a": [
         "contains"
        ],
        "why": "После Does — глагол без окончаний: *contain*."
       }
      ],
      "pick": {
       "0": "*Does* стоит верно: вопрос с глаголом состояния — через does."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Глагол состояния — то, что мы знаем, чувствуем, чем владеем. Действие — то, что мы делаем.",
   "items": [
    {
     "q": "Четыре глагола — глаголы состояния. Один — нет. Найди его.",
     "cards": [
      {
       "t": "know",
       "why": "Подходит: знать — состояние."
      },
      {
       "t": "believe",
       "why": "Подходит: верить — состояние."
      },
      {
       "t": "prefer",
       "why": "Подходит: предпочитать — состояние."
      },
      {
       "t": "belong",
       "why": "Подходит: принадлежать — состояние."
      },
      {
       "t": "run",
       "why": "Лишнее: бегать — действие, его можно ставить в Continuous: I'm running.",
       "ok": true
      }
     ],
     "why": "know, believe, prefer, belong — глаголы состояния; run — действие.",
     "retry": {
      "q": "Четыре глагола — глаголы состояния. Один — нет. Найди его.",
      "cards": [
       {
        "t": "understand",
        "why": "Подходит: понимать — состояние."
       },
       {
        "t": "hate",
        "why": "Подходит: ненавидеть — состояние."
       },
       {
        "t": "own",
        "why": "Подходит: владеть — состояние."
       },
       {
        "t": "cost",
        "why": "Подходит: стоить — состояние."
       },
       {
        "t": "cook",
        "why": "Лишнее: готовить — действие, его можно ставить в Continuous: I'm cooking.",
        "ok": true
       }
      ],
      "why": "understand, hate, own, cost — глаголы состояния; cook — действие."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Собери предложение из слов. Одно слово лишнее.",
   "hint": "Глагол состояния — без -ing, даже если речь о «сейчас».",
   "items": [
    {
     "ru": "Этот ноутбук принадлежит моему старшему брату.",
     "words": [
      "this",
      "laptop",
      "belongs",
      "to",
      "my",
      "older",
      "brother"
     ],
     "answer": "This laptop belongs to my older brother.",
     "why": "belong — состояние: *belongs*, без -ing.",
     "extra": [
      "belonging"
     ],
     "extraWhy": {
      "belonging": "belong — глагол состояния, в Continuous его не ставят: *belongs*."
     },
     "retry": {
      "ru": "Я не понимаю, почему они поссорились.",
      "words": [
       "I",
       "don't",
       "understand",
       "why",
       "they",
       "fell",
       "out"
      ],
      "answer": "I don't understand why they fell out.",
      "why": "understand — состояние: *don't understand*, без -ing.",
      "extra": [
       "understanding"
      ],
      "extraWhy": {
       "understanding": "understand — глагол состояния, в Continuous его не ставят: *don't understand*."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Правильно ли составлено предложение?",
   "hint": "Знать, содержать, владеть, пахнуть (= иметь запах) — без -ing. Обдумывать, обедать, встречаться — можно с -ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "I'm knowing all the answers.",
       "ok": false,
       "why": "know — состояние: *I know all the answers*.",
       "brief": "Нет: I know."
      },
      {
       "s": "Do you remember our first teacher?",
       "ok": true,
       "why": "remember — состояние, вопрос через do — верно.",
       "brief": "Да: верно."
      },
      {
       "s": "We're having lunch with our grandparents now.",
       "ok": true,
       "why": "have lunch — действие: are having — верно.",
       "brief": "Да: have lunch — действие."
      },
      {
       "s": "This box is containing old family photos.",
       "ok": false,
       "why": "contain — состояние: *This box contains…*",
       "brief": "Нет: contains."
      },
      {
       "s": "I'm thinking about inviting Sam.",
       "ok": true,
       "why": "think about = «обдумываю» — действие: верно.",
       "brief": "Да: обдумываю."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Глаголы состояния — без -ing; в значении действия (have lunch, think about) — можно -ing.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "She's owning two horses.",
        "ok": false,
        "why": "own — состояние: *She owns two horses*.",
        "brief": "Нет: owns."
       },
       {
        "s": "I believe you.",
        "ok": true,
        "why": "believe — состояние, Present Simple — верно.",
        "brief": "Да: верно."
       },
       {
        "s": "Mum is seeing the doctor at five.",
        "ok": true,
        "why": "see = «идти на приём, встречаться» — действие: верно.",
        "brief": "Да: встреча."
       },
       {
        "s": "The flowers are smelling lovely.",
        "ok": false,
        "why": "smell = «пахнуть» — состояние: *The flowers smell lovely*.",
        "brief": "Нет: smell."
       },
       {
        "s": "Do you need any help?",
        "ok": true,
        "why": "need — состояние, вопрос через do — верно.",
        "brief": "Да: верно."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Глаголы состояния — без -ing; в значении действия (see = встречаться) — можно -ing."
     }
    }
   ]
  }
 ]
};
