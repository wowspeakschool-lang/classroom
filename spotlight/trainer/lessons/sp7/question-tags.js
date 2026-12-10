/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-question-tags",
 "grade": 7,
 "group": "10+",
 "module": "Module 8 · Green issues",
 "topic": "Question tags",
 "title": "Question tags: isn't it? can't she? do they?",
 "video": "10+/10+/Animals body parts. Tag questions/Tag questions + animal body parts.mp4",
 "memo": {
  "rule": "Хвостик *«…, не так ли?»* — короткий вопрос в конце предложения. Берём глагол-помощник из предложения и местоимение. Предложение {g:+} → хвостик {r:−}, предложение {r:−} → хвостик {g:+}.",
  "table": {
   "head": [
    "В предложении",
    "Хвостик",
    "Пример"
   ],
   "rows": [
    [
     "*is / are*\n*was / were*",
     "{r:isn't / aren't}\n{r:wasn't / weren't}",
     "Pandas *are* rare, {r:aren't} *they*?\nПанды редкие, не так ли?"
    ],
    [
     "*can*",
     "{r:can't}",
     "Dolphins *can* swim fast, {r:can't} *they*?\nДельфины быстро плавают, правда?"
    ],
    [
     "*has / have*\n(has got, has done)",
     "{r:hasn't / haven't}",
     "A giraffe *has got* a long neck, {r:hasn't} *it*?\nУ жирафа длинная шея, да?"
    ],
    [
     "обычный глагол\n(eat, eats)",
     "{r:don't / doesn't}",
     "An owl *hunts* at night, {r:doesn't} *it*?\nСова охотится ночью, верно?"
    ],
    [
     "прошлое\n(planted, went)",
     "{r:didn't}",
     "They *planted* trees, {r:didn't} *they*?\nОни посадили деревья, да?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Знаки — наоборот",
    "head": [
     "",
     "Предложение",
     "Хвостик"
    ],
    "rows": [
     [
      "{g:+}",
      "It *is* cold today,\nСегодня холодно,",
      "{r:isn't} it?\nне так ли?"
     ],
     [
      "{r:−}",
      "It *isn't* cold today,\nСегодня не холодно,",
      "{g:is} it?\nправда?"
     ],
     [
      "{r:−}",
      "Tom *doesn't* recycle,\nТом не сдаёт мусор на переработку,",
      "{g:does} he?\nда?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Sam likes animals, isn't he?",
    "good": "Sam likes animals, doesn't he?",
    "why": "*likes* — обычный глагол, помощник — does."
   },
   {
    "bad": "Lions can't fly, can't they?",
    "good": "Lions can't fly, can they?",
    "why": "Предложение с «−» → хвостик с «+»."
   },
   {
    "bad": "Your sister is a vet, isn't your sister?",
    "good": "Your sister is a vet, isn't she?",
    "why": "В хвостике — местоимение (she), а не имя."
   }
  ],
  "remember": "Хвостик = *помощник + местоимение*. Знаки противоположные: {g:+} → {r:−}, {r:−} → {g:+}.",
  "note": "В хвостике с not обычно сокращаем: isn't, don't, can't. Местоимение: Tom → he, Ann → she, a bird → it, pandas → they, you and I → we.",
  "examples": [
   {
    "en": "Pandas are in danger, aren't they?",
    "ru": "Панды под угрозой исчезновения, не так ли?"
   },
   {
    "en": "You recycle paper, don't you?",
    "ru": "Ты сдаёшь бумагу на переработку, правда?"
   },
   {
    "en": "Your brother can't swim, can he?",
    "ru": "Твой брат не умеет плавать, да?"
   },
   {
    "en": "Kate has planted a tree, hasn't she?",
    "ru": "Кейт посадила дерево, не так ли?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери хвостик",
   "hint": "Найди в предложении глагол-помощник (is, can, has, do / does, did). Поменяй знак: + → −, − → +. Подлежащее замени местоимением.",
   "items": [
    {
     "q": "A giraffe has got a long neck, ___?",
     "opts": [
      {
       "t": "hasn't it",
       "ok": true,
       "why": "*has got* → *hasn't*; жираф — животное, *it*."
      },
      {
       "t": "doesn't it",
       "why": "В предложении есть *has* (has got) — его и берём: *hasn't it*?"
      },
      {
       "t": "hasn't she",
       "why": "Про животное говорим *it*: *hasn't it*?"
      }
     ],
     "retry": {
      "q": "Zebras have got black and white stripes, ___?",
      "opts": [
       {
        "t": "haven't they",
        "ok": true,
        "why": "*have got* → *haven't*; зебр много — *they*."
       },
       {
        "t": "don't they",
        "why": "В предложении есть *have* (have got) — его и берём: *haven't they*?"
       },
       {
        "t": "haven't it",
        "why": "Зебр много — *they*: *haven't they*?"
       }
      ]
     }
    },
    {
     "q": "Whales live in the ocean, ___?",
     "opts": [
      {
       "t": "don't they",
       "ok": true,
       "why": "*live* — обычный глагол; китов много — *don't they*?"
      },
      {
       "t": "aren't they",
       "why": "В предложении нет are. live — обычный глагол: *don't they*?"
      },
      {
       "t": "doesn't they",
       "why": "doesn't — для he, she, it. Киты — they: *don't they*?"
      }
     ],
     "retry": {
      "q": "A bat sleeps during the day, ___?",
      "opts": [
       {
        "t": "doesn't it",
        "ok": true,
        "why": "*sleeps* — обычный глагол с -s; летучая мышь — *it*: *doesn't it*?"
       },
       {
        "t": "isn't it",
        "why": "В предложении нет is. sleeps — обычный глагол: *doesn't it*?"
       },
       {
        "t": "don't it",
        "why": "don't — для I, you, we, they. Летучая мышь — it: *doesn't it*?"
       }
      ]
     }
    },
    {
     "q": "Your brother isn't afraid of spiders, ___?",
     "opts": [
      {
       "t": "is he",
       "ok": true,
       "why": "В предложении *isn't* (−) → хвостик *is he*? (+)."
      },
      {
       "t": "isn't he",
       "why": "Предложение уже отрицательное (isn't). Хвостик — наоборот, с «+»: *is he*?"
      },
      {
       "t": "is your brother",
       "why": "В хвостике — местоимение, не «your brother»: *is he*?"
      }
     ],
     "retry": {
      "q": "Polar bears can't live in hot countries, ___?",
      "opts": [
       {
        "t": "can they",
        "ok": true,
        "why": "В предложении *can't* (−) → хвостик *can they*? (+)."
       },
       {
        "t": "can't they",
        "why": "Предложение уже отрицательное (can't). Хвостик — наоборот: *can they*?"
       },
       {
        "t": "do they",
        "why": "В предложении есть *can* — его и берём: *can they*?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какой будет хвостик?",
   "say": "Разложи начала предложений: хвостик будет с not или без?",
   "hint": "В предложении нет not — хвостик с not. Есть not (isn't, don't, can't…) — хвостик без not.",
   "items": [
    {
     "cols": [
      "Хвостик с {r:not}\n(isn't, don't…)",
      "Хвостик без not\n(is, do…)"
     ],
     "why": "Знаки противоположные: предложение «+» → хвостик с not; предложение «−» → хвостик без not.",
     "cards": [
      {
       "t": "Tigers are in danger, …",
       "c": 0,
       "why": "Предложение «+» → *aren't they?*"
      },
      {
       "t": "You recycle glass, …",
       "c": 0,
       "why": "Предложение «+» → *don't you?*"
      },
      {
       "t": "Your cat can swim, …",
       "c": 0,
       "why": "Предложение «+» → *can't it?*"
      },
      {
       "t": "We planted ten trees, …",
       "c": 0,
       "why": "Предложение «+» → *didn't we?*"
      },
      {
       "t": "You don't drop litter, …",
       "c": 1,
       "why": "В предложении *don't* (−) → *do you?*"
      },
      {
       "t": "Penguins can't fly, …",
       "c": 1,
       "why": "В предложении *can't* (−) → *can they?*"
      },
      {
       "t": "The river isn't clean, …",
       "c": 1,
       "why": "В предложении *isn't* (−) → *is it?*"
      },
      {
       "t": "Tom didn't come, …",
       "c": 1,
       "why": "В предложении *didn't* (−) → *did he?*"
      }
     ],
     "retry": {
      "cols": [
       "Хвостик с {r:not}\n(isn't, don't…)",
       "Хвостик без not\n(is, do…)"
      ],
      "why": "Знаки противоположные: предложение «+» → хвостик с not; предложение «−» → хвостик без not.",
      "cards": [
       {
        "t": "Frogs can jump high, …",
        "c": 0,
        "why": "Предложение «+» → *can't they?*"
       },
       {
        "t": "Ann has got a parrot, …",
        "c": 0,
        "why": "Предложение «+» → *hasn't she?*"
       },
       {
        "t": "The forest was beautiful, …",
        "c": 0,
        "why": "Предложение «+» → *wasn't it?*"
       },
       {
        "t": "Mike lives near the zoo, …",
        "c": 0,
        "why": "Предложение «+» → *doesn't he?*"
       },
       {
        "t": "Snakes haven't got legs, …",
        "c": 1,
        "why": "В предложении *haven't* (−) → *have they?*"
       },
       {
        "t": "It wasn't your bag, …",
        "c": 1,
        "why": "В предложении *wasn't* (−) → *was it?*"
       },
       {
        "t": "Your dad doesn't eat meat, …",
        "c": 1,
        "why": "В предложении *doesn't* (−) → *does he?*"
       },
       {
        "t": "We can't waste water, …",
        "c": 1,
        "why": "В предложении *can't* (−) → *can we?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В зоопарке",
   "hint": "Помощник — из предложения: has got → hasn't, live → don't, are → aren't, can't → can. Знак — наоборот.",
   "items": [
    {
     "names": [
      "Max",
      "Lucy"
     ],
     "scene": "Макс и Люси пришли в зоопарк и разглядывают слона.",
     "lines": [
      {
       "who": 0,
       "t": "Look at that elephant! It's got a really long trunk, ___?",
       "opts": [
        {
         "t": "hasn't it",
         "ok": true,
         "why": "*It's got* = It *has* got → *hasn't it*?"
        },
        {
         "t": "isn't it",
         "why": "Здесь 's — это has (It has got), а не is: *hasn't it*?"
        },
        {
         "t": "doesn't it",
         "why": "В предложении есть has (has got) — его и берём: *hasn't it*?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes. Elephants use their trunks to drink, ___?",
       "opts": [
        {
         "t": "don't they",
         "ok": true,
         "why": "*use* — обычный глагол; слонов много — *don't they*?"
        },
        {
         "t": "aren't they",
         "why": "В предложении нет are. use — обычный глагол: *don't they*?"
        },
        {
         "t": "do they",
         "why": "Предложение «+», значит хвостик с not: *don't they*?"
        }
       ]
      },
      {
       "who": 0,
       "t": "That's right. And they're in danger, ___?",
       "opts": [
        {
         "t": "aren't they",
         "ok": true,
         "why": "*they're* = they *are* → *aren't they*?"
        },
        {
         "t": "are they",
         "why": "Предложение «+», значит хвостик с not: *aren't they*?"
        },
        {
         "t": "don't they",
         "why": "В предложении есть are (they're) — его и берём: *aren't they*?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Sadly, yes. But we can't let them disappear, ___?",
       "opts": [
        {
         "t": "can we",
         "ok": true,
         "why": "В предложении *can't* (−) → хвостик *can we*? (+)."
        },
        {
         "t": "can't we",
         "why": "Предложение уже отрицательное (can't). Хвостик — наоборот: *can we*?"
        },
        {
         "t": "do we",
         "why": "В предложении есть can — его и берём: *can we*?"
        }
       ]
      },
      {
       "who": 0,
       "t": "No, we can't. That's why we're in the eco-club!"
      }
     ],
     "why": "Хвостик = помощник из предложения + местоимение, знак — наоборот: has got → hasn't it, use → don't they, are → aren't they, can't → can we.",
     "retry": {
      "names": [
       "Emma",
       "Leo"
      ],
      "scene": "Эмма и Лео встретились на собрании школьного эко-клуба.",
      "lines": [
       {
        "who": 0,
        "t": "You've brought the plastic bottles, ___?",
        "opts": [
         {
          "t": "haven't you",
          "ok": true,
          "why": "*You've* = you *have* brought → *haven't you*?"
         },
         {
          "t": "didn't you",
          "why": "В предложении есть have (You've brought) — его и берём: *haven't you*?"
         },
         {
          "t": "have you",
          "why": "Предложение «+», значит хвостик с not: *haven't you*?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I have. Sam didn't come today, ___?",
        "opts": [
         {
          "t": "did he",
          "ok": true,
          "why": "В предложении *didn't* (−) → хвостик *did he*? (+)."
         },
         {
          "t": "didn't he",
          "why": "Предложение уже отрицательное (didn't). Хвостик — наоборот: *did he*?"
         },
         {
          "t": "does he",
          "why": "Речь о прошлом (didn't come) — помощник *did*: *did he*?"
         }
        ]
       },
       {
        "who": 0,
        "t": "No, he's ill. Our school recycles paper, ___?",
        "opts": [
         {
          "t": "doesn't it",
          "ok": true,
          "why": "*recycles* — обычный глагол с -s; школа — *it*: *doesn't it*?"
         },
         {
          "t": "isn't it",
          "why": "В предложении нет is. recycles — обычный глагол: *doesn't it*?"
         },
         {
          "t": "don't it",
          "why": "don't — для I, you, we, they. Школа — it: *doesn't it*?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, but it isn't enough, ___?",
        "opts": [
         {
          "t": "is it",
          "ok": true,
          "why": "В предложении *isn't* (−) → хвостик *is it*? (+)."
         },
         {
          "t": "isn't it",
          "why": "Предложение уже отрицательное (isn't). Хвостик — наоборот: *is it*?"
         },
         {
          "t": "does it",
          "why": "В предложении есть is (isn't) — его и берём: *is it*?"
         }
        ]
       },
       {
        "who": 0,
        "t": "You're right. We need to do more!"
       }
      ],
      "why": "Хвостик = помощник из предложения + местоимение, знак — наоборот: have → haven't you, didn't → did he, recycles → doesn't it, isn't → is it."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Допиши хвостик",
   "say": "Напиши два слова: глагол-помощник и местоимение, например: aren't they.",
   "hint": "Помощник берём из предложения (обычный глагол → do / does / did). Знак — наоборот. Вместо имени — he, she, it, they.",
   "items": [
    {
     "q": "Your sister works at the animal shelter, ___?",
     "answers": [
      "doesn't she",
      "does she not"
     ],
     "why": "*works* — обычный глагол с -s → *doesn't*; сестра — *she*.",
     "wrong": [
      {
       "a": [
        "isn't she"
       ],
       "why": "В предложении нет is. works — обычный глагол: *doesn't she*?"
      },
      {
       "a": [
        "does she"
       ],
       "why": "Предложение «+», значит хвостик с not: *doesn't she*?"
      },
      {
       "a": [
        "doesn't your sister"
       ],
       "why": "В хвостике — местоимение: *doesn't she*?"
      },
      {
       "a": [
        "don't she"
       ],
       "why": "don't — для I, you, we, they. Сестра — she: *doesn't she*?"
      }
     ],
     "other": "works — обычный глагол. Нужно: doesn't + местоимение вместо your sister.",
     "retry": {
      "q": "Your parents recycle glass, ___?",
      "answers": [
       "don't they",
       "do they not"
      ],
      "why": "*recycle* — обычный глагол → *don't*; родители — *they*.",
      "wrong": [
       {
        "a": [
         "aren't they"
        ],
        "why": "В предложении нет are. recycle — обычный глагол: *don't they*?"
       },
       {
        "a": [
         "do they"
        ],
        "why": "Предложение «+», значит хвостик с not: *don't they*?"
       },
       {
        "a": [
         "doesn't they"
        ],
        "why": "doesn't — для he, she, it. Родители — they: *don't they*?"
       }
      ],
      "other": "recycle — обычный глагол. Нужно: don't + местоимение вместо your parents."
     }
    },
    {
     "q": "Tom wasn't at the beach clean-up, ___?",
     "answers": [
      "was he"
     ],
     "why": "В предложении *wasn't* (−) → *was he*? (+).",
     "wrong": [
      {
       "a": [
        "wasn't he"
       ],
       "why": "Предложение уже отрицательное (wasn't). Хвостик — наоборот: *was he*?"
      },
      {
       "a": [
        "did he"
       ],
       "why": "В предложении есть was — его и берём: *was he*?"
      },
      {
       "a": [
        "was Tom"
       ],
       "why": "В хвостике — местоимение: *was he*?"
      }
     ],
     "other": "Помощник — was. Предложение «−», значит хвостик без not.",
     "retry": {
      "q": "The children were very helpful, ___?",
      "answers": [
       "weren't they",
       "were they not"
      ],
      "why": "*were* → *weren't*; дети — *they*.",
      "wrong": [
       {
        "a": [
         "were they"
        ],
        "why": "Предложение «+», значит хвостик с not: *weren't they*?"
       },
       {
        "a": [
         "wasn't they"
        ],
        "why": "Дети — they, с ними *were*: *weren't they*?"
       },
       {
        "a": [
         "didn't they"
        ],
        "why": "В предложении есть were — его и берём: *weren't they*?"
       }
      ],
      "other": "Помощник — were. Предложение «+», значит хвостик с not."
     }
    },
    {
     "q": "You planted a tree last spring, ___?",
     "answers": [
      "didn't you",
      "did you not"
     ],
     "why": "*planted* — прошлое обычного глагола → *didn't you*?",
     "wrong": [
      {
       "a": [
        "did you"
       ],
       "why": "Предложение «+», значит хвостик с not: *didn't you*?"
      },
      {
       "a": [
        "don't you"
       ],
       "why": "Речь о прошлом (planted, last spring) — помощник *did*: *didn't you*?"
      },
      {
       "a": [
        "haven't you"
       ],
       "why": "planted — Past Simple, а не Present Perfect: *didn't you*?"
      }
     ],
     "other": "planted — прошлое. Помощник для прошлого — did.",
     "retry": {
      "q": "Ann didn't throw the bottle in the river, ___?",
      "answers": [
       "did she"
      ],
      "why": "В предложении *didn't* (−) → *did she*? (+).",
      "wrong": [
       {
        "a": [
         "didn't she"
        ],
        "why": "Предложение уже отрицательное (didn't). Хвостик — наоборот: *did she*?"
       },
       {
        "a": [
         "does she"
        ],
        "why": "Речь о прошлом — помощник *did*: *did she*?"
       },
       {
        "a": [
         "did Ann"
        ],
        "why": "В хвостике — местоимение: *did she*?"
       }
      ],
      "other": "Помощник — did. Предложение «−», значит хвостик без not."
     }
    },
    {
     "q": "Owls can see in the dark, ___?",
     "answers": [
      "can't they",
      "can they not"
     ],
     "why": "*can* → *can't*; сов много — *they*.",
     "wrong": [
      {
       "a": [
        "can they"
       ],
       "why": "Предложение «+», значит хвостик с not: *can't they*?"
      },
      {
       "a": [
        "don't they"
       ],
       "why": "В предложении есть can — его и берём: *can't they*?"
      },
      {
       "a": [
        "can't it"
       ],
       "why": "Совы — их много, это *they*: *can't they*?"
      }
     ],
     "other": "Помощник — can. Предложение «+», значит хвостик с not.",
     "retry": {
      "q": "Kate can't swim, ___?",
      "answers": [
       "can she"
      ],
      "why": "В предложении *can't* (−) → *can she*? (+).",
      "wrong": [
       {
        "a": [
         "can't she"
        ],
        "why": "Предложение уже отрицательное (can't). Хвостик — наоборот: *can she*?"
       },
       {
        "a": [
         "does she"
        ],
        "why": "В предложении есть can — его и берём: *can she*?"
       },
       {
        "a": [
         "can Kate"
        ],
        "why": "В хвостике — местоимение: *can she*?"
       }
      ],
      "other": "Помощник — can. Предложение «−», значит хвостик без not."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди ошибку",
   "hint": "Проверь в каждом: тот ли помощник, противоположный ли знак, местоимение ли в хвостике.",
   "items": [
    {
     "q": "Четыре вопроса составлены правильно, в одном ошибка. Найди его.",
     "cards": [
      {
       "t": "It's cold today, isn't it?",
       "why": "Верно: is → isn't it."
      },
      {
       "t": "You haven't got a pet, have you?",
       "why": "Верно: haven't (−) → have you (+)."
      },
      {
       "t": "He likes cats, isn't he?",
       "ok": true,
       "why": "Ошибка: *likes* — обычный глагол, нужно *doesn't he?*"
      },
      {
       "t": "They saw a fox, didn't they?",
       "why": "Верно: saw — прошлое → didn't they."
      },
      {
       "t": "We can help, can't we?",
       "why": "Верно: can → can't we."
      }
     ],
     "why": "С обычным глаголом (likes) помощник — do / does: He likes cats, *doesn't he*?",
     "retry": {
      "q": "Четыре вопроса составлены правильно, в одном ошибка. Найди его.",
      "cards": [
       {
        "t": "Bears sleep in winter, don't they?",
        "why": "Верно: sleep → don't they."
       },
       {
        "t": "They can't come, can't they?",
        "ok": true,
        "why": "Ошибка: предложение «−» (can't), значит хвостик «+»: *can they?*"
       },
       {
        "t": "Sue was late, wasn't she?",
        "why": "Верно: was → wasn't she."
       },
       {
        "t": "You've seen a whale, haven't you?",
        "why": "Верно: have (You've) → haven't you."
       },
       {
        "t": "Ben doesn't eat fish, does he?",
        "why": "Верно: doesn't (−) → does he (+)."
       }
      ],
      "why": "Знаки противоположные: They *can't* come, *can* they?"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Подбери хвостик",
   "say": "Соедини начало предложения с его хвостиком.",
   "hint": "Помощник — из предложения, знак — наоборот, местоимение — вместо того, о ком речь.",
   "items": [
    {
     "pairs": [
      {
       "l": "Monkeys climb trees,",
       "r": "don't they?",
       "why": "*climb* — обычный глагол, обезьян много → don't they?"
      },
      {
       "l": "A parrot can talk,",
       "r": "can't it?",
       "why": "*can* → can't; попугай — it."
      },
      {
       "l": "The river is dirty,",
       "r": "isn't it?",
       "why": "*is* → isn't; река — it."
      },
      {
       "l": "You haven't seen a whale,",
       "r": "have you?",
       "why": "*haven't* (−) → have you? (+)"
      },
      {
       "l": "Ben didn't recycle the cans,",
       "r": "did he?",
       "why": "*didn't* (−) → did he? (+)"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "A camel has got a hump,",
        "r": "hasn't it?",
        "why": "*has got* → hasn't; верблюд — it."
       },
       {
        "l": "Penguins can't fly,",
        "r": "can they?",
        "why": "*can't* (−) → can they? (+)"
       },
       {
        "l": "Your cat isn't hungry,",
        "r": "is it?",
        "why": "*isn't* (−) → is it? (+)"
       },
       {
        "l": "We wasted a lot of water,",
        "r": "didn't we?",
        "why": "*wasted* — прошлое → didn't we?"
       },
       {
        "l": "Sharks eat fish,",
        "r": "don't they?",
        "why": "*eat* — обычный глагол, акул много → don't they?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку в хвостике",
   "say": "Нажми на неверное слово и выбери правильное.",
   "hint": "Проверь помощник (has, is, do…), знак (+ / −) и местоимение в хвостике.",
   "items": [
    {
     "s": "Your dog has got a long tail, doesn't it?",
     "bad": 7,
     "fix": [
      "hasn't"
     ],
     "why": "*has got* → хвостик с *hasn't*: hasn't it?",
     "wrong": [
      {
       "a": [
        "isn't"
       ],
       "why": "В предложении нет is. Есть has (has got): *hasn't it*?"
      },
      {
       "a": [
        "don't"
       ],
       "why": "В предложении есть has (has got) — его и берём: *hasn't it*?"
      }
     ],
     "opts": [
      "hasn't",
      "isn't",
      "don't"
     ],
     "pick": {
      "8": "*it* — верно: собака — it."
     },
     "retry": {
      "s": "Tom has planted a tree, doesn't he?",
      "bad": 5,
      "fix": [
       "hasn't"
      ],
      "why": "*has planted* → хвостик с *hasn't*: hasn't he?",
      "wrong": [
       {
        "a": [
         "didn't"
        ],
        "why": "В предложении есть has (has planted) — его и берём: *hasn't he*?"
       },
       {
        "a": [
         "isn't"
        ],
        "why": "В предложении нет is. Есть has: *hasn't he*?"
       }
      ],
      "opts": [
       "hasn't",
       "didn't",
       "isn't"
      ],
      "pick": {
       "6": "*he* — верно: Том — he."
      }
     }
    },
    {
     "s": "Lions are dangerous, aren't it?",
     "bad": 4,
     "fix": [
      "they"
     ],
     "why": "Львов много — *they*: aren't they?",
     "wrong": [
      {
       "a": [
        "he"
       ],
       "why": "he — один человек. Львы — их много: *they*."
      },
      {
       "a": [
        "them"
       ],
       "why": "В хвостике нужна форма, которая стоит перед глаголом: *they*, а не them."
      }
     ],
     "opts": [
      "they",
      "he",
      "them"
     ],
     "pick": {
      "3": "*aren't* — верно: are → aren't."
     },
     "retry": {
      "s": "Your parents are vets, aren't you?",
      "bad": 5,
      "fix": [
       "they"
      ],
      "why": "Родители — *they*: aren't they?",
      "wrong": [
       {
        "a": [
         "we"
        ],
        "why": "we — это «мы». Родители — *they*."
       },
       {
        "a": [
         "them"
        ],
        "why": "В хвостике нужна форма, которая стоит перед глаголом: *they*, а не them."
       }
      ],
      "opts": [
       "they",
       "we",
       "them"
      ],
      "pick": {
       "4": "*aren't* — верно: are → aren't."
      }
     }
    },
    {
     "s": "Kate doesn't eat meat, doesn't she?",
     "bad": 4,
     "fix": [
      "does"
     ],
     "why": "Предложение «−» (doesn't) → хвостик «+»: *does she?*",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "В предложении нет is. Есть does (doesn't): *does she*?"
      },
      {
       "a": [
        "did"
       ],
       "why": "Речь о настоящем — *does*: does she?"
      }
     ],
     "opts": [
      "does",
      "is",
      "did"
     ],
     "pick": {
      "1": "Это *doesn't* в самом предложении — оно верное. Ошибка в хвостике."
     },
     "retry": {
      "s": "Ben can't swim, can't he?",
      "bad": 3,
      "fix": [
       "can"
      ],
      "why": "Предложение «−» (can't) → хвостик «+»: *can he?*",
      "wrong": [
       {
        "a": [
         "does"
        ],
        "why": "В предложении есть can — его и берём: *can he*?"
       },
       {
        "a": [
         "is"
        ],
        "why": "В предложении нет is. Есть can: *can he*?"
       }
      ],
      "opts": [
       "can",
       "does",
       "is"
      ],
      "pick": {
       "1": "Это *can't* в самом предложении — оно верное. Ошибка в хвостике."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "say": "Правильно ли составлен вопрос с хвостиком?",
   "hint": "Помощник — из предложения, знак — наоборот, в хвостике — местоимение.",
   "items": [
    {
     "q": "Правильно ли составлен вопрос?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "Bears sleep in winter, don't they?",
       "ok": true,
       "why": "sleep — обычный глагол → don't they. Всё верно.",
       "brief": "sleep → don't they."
      },
      {
       "s": "Your cat can climb trees, can it?",
       "ok": false,
       "why": "Предложение «+», значит хвостик с not: *can't it*?",
       "brief": "Нужно can't it."
      },
      {
       "s": "The sea isn't clean here, is it?",
       "ok": true,
       "why": "isn't (−) → is it (+). Всё верно.",
       "brief": "isn't → is it."
      },
      {
       "s": "Mike recycled the bottles, didn't Mike?",
       "ok": false,
       "why": "В хвостике — местоимение: *didn't he*?",
       "brief": "Нужно didn't he."
      },
      {
       "s": "We have saved a lot of water, haven't we?",
       "ok": true,
       "why": "have saved → haven't we. Всё верно.",
       "brief": "have → haven't we."
      }
     ],
     "why": "Хвостик = помощник из предложения + местоимение; знак — наоборот.",
     "retry": {
      "q": "Правильно ли составлен вопрос?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "A frog can jump high, can't it?",
        "ok": true,
        "why": "can → can't it. Всё верно.",
        "brief": "can → can't it."
       },
       {
        "s": "Sally likes animals, isn't she?",
        "ok": false,
        "why": "*likes* — обычный глагол: *doesn't she*?",
        "brief": "Нужно doesn't she."
       },
       {
        "s": "You didn't drop that litter, did you?",
        "ok": true,
        "why": "didn't (−) → did you (+). Всё верно.",
        "brief": "didn't → did you."
       },
       {
        "s": "These birds are rare, aren't these?",
        "ok": false,
        "why": "В хвостике — местоимение: *aren't they*?",
        "brief": "Нужно aren't they."
       },
       {
        "s": "Your town has got a recycling centre, hasn't it?",
        "ok": true,
        "why": "has got → hasn't it. Всё верно.",
        "brief": "has got → hasn't it."
       }
      ],
      "why": "Хвостик = помощник из предложения + местоимение; знак — наоборот."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Добавь хвостик",
   "say": "Перепиши предложение целиком и добавь в конце хвостик.",
   "hint": "Предложение не меняется. После запятой — помощник с противоположным знаком и местоимение.",
   "items": [
    {
     "src": "Dolphins are clever.",
     "task": "Добавь хвостик.",
     "answers": [
      "Dolphins are clever, aren't they?"
     ],
     "why": "*are* → *aren't*; дельфинов много — *they*.",
     "wrong": [
      {
       "a": [
        "Dolphins are clever, are they?"
       ],
       "why": "Предложение «+», значит хвостик с not: *aren't they*?"
      },
      {
       "a": [
        "Dolphins are clever, don't they?"
       ],
       "why": "В предложении есть are — его и берём: *aren't they*?"
      }
     ],
     "other": "Нужно: Dolphins are clever, + aren't they?",
     "retry": {
      "src": "Pandas eat bamboo.",
      "task": "Добавь хвостик.",
      "answers": [
       "Pandas eat bamboo, don't they?"
      ],
      "why": "*eat* — обычный глагол → *don't*; панд много — *they*.",
      "wrong": [
       {
        "a": [
         "Pandas eat bamboo, aren't they?"
        ],
        "why": "В предложении нет are. eat — обычный глагол: *don't they*?"
       },
       {
        "a": [
         "Pandas eat bamboo, do they?"
        ],
        "why": "Предложение «+», значит хвостик с not: *don't they*?"
       }
      ],
      "other": "Нужно: Pandas eat bamboo, + don't they?"
     }
    },
    {
     "src": "Your brother doesn't eat meat.",
     "task": "Добавь хвостик.",
     "answers": [
      "Your brother doesn't eat meat, does he?"
     ],
     "why": "*doesn't* (−) → *does he*? (+).",
     "wrong": [
      {
       "a": [
        "Your brother doesn't eat meat, doesn't he?"
       ],
       "why": "Предложение уже отрицательное. Хвостик — наоборот: *does he*?"
      },
      {
       "a": [
        "Your brother doesn't eat meat, does your brother?"
       ],
       "why": "В хвостике — местоимение: *does he*?"
      }
     ],
     "other": "Нужно: Your brother doesn't eat meat, + does he?",
     "retry": {
      "src": "The water in the lake wasn't clean.",
      "task": "Добавь хвостик.",
      "answers": [
       "The water in the lake wasn't clean, was it?"
      ],
      "why": "*wasn't* (−) → *was it*? (+); вода — *it*.",
      "wrong": [
       {
        "a": [
         "The water in the lake wasn't clean, wasn't it?"
        ],
        "why": "Предложение уже отрицательное. Хвостик — наоборот: *was it*?"
       },
       {
        "a": [
         "The water in the lake wasn't clean, did it?"
        ],
        "why": "В предложении есть was (wasn't) — его и берём: *was it*?"
       }
      ],
      "other": "Нужно: The water in the lake wasn't clean, + was it?"
     }
    },
    {
     "src": "You've switched off the lights.",
     "task": "Добавь хвостик.",
     "answers": [
      "You've switched off the lights, haven't you?",
      "You have switched off the lights, haven't you?"
     ],
     "why": "*You've* = you *have* → *haven't you*?",
     "wrong": [
      {
       "a": [
        "You've switched off the lights, didn't you?"
       ],
       "why": "В предложении есть have (You've) — его и берём: *haven't you*?"
      },
      {
       "a": [
        "You've switched off the lights, have you?"
       ],
       "why": "Предложение «+», значит хвостик с not: *haven't you*?"
      }
     ],
     "other": "Нужно: You've switched off the lights, + haven't you?",
     "retry": {
      "src": "Emma has collected 200 bottles.",
      "task": "Добавь хвостик.",
      "answers": [
       "Emma has collected 200 bottles, hasn't she?",
       "Emma has collected two hundred bottles, hasn't she?"
      ],
      "why": "*has* collected → *hasn't she*?",
      "wrong": [
       {
        "a": [
         "Emma has collected 200 bottles, didn't she?"
        ],
        "why": "В предложении есть has — его и берём: *hasn't she*?"
       },
       {
        "a": [
         "Emma has collected 200 bottles, hasn't Emma?"
        ],
        "why": "В хвостике — местоимение: *hasn't she*?"
       }
      ],
      "other": "Нужно: Emma has collected 200 bottles, + hasn't she?"
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Сначала всё предложение, потом запятая и хвостик: помощник + местоимение.",
   "items": [
    {
     "ru": "Черепахи живут очень долго, не так ли?",
     "words": [
      "tortoises",
      "live",
      "for",
      "a",
      "long",
      "time,",
      "don't",
      "they?"
     ],
     "extra": [
      "aren't"
     ],
     "answer": "Tortoises live for a long time, don't they?",
     "why": "*live* — обычный глагол → *don't they*?",
     "extraWhy": {
      "aren't": "В предложении нет are. live — обычный глагол: *don't they*?"
     },
     "other": "Начни с Tortoises live…, хвостик — в конце.",
     "retry": {
      "ru": "Жирафы едят листья, не так ли?",
      "words": [
       "giraffes",
       "eat",
       "leaves,",
       "don't",
       "they?"
      ],
      "extra": [
       "aren't"
      ],
      "answer": "Giraffes eat leaves, don't they?",
      "why": "*eat* — обычный глагол → *don't they*?",
      "extraWhy": {
       "aren't": "В предложении нет are. eat — обычный глагол: *don't they*?"
      },
      "other": "Начни с Giraffes eat leaves, хвостик — в конце."
     }
    },
    {
     "ru": "Ты не видел мою собаку, правда?",
     "words": [
      "you",
      "haven't",
      "seen",
      "my",
      "dog,",
      "have",
      "you?"
     ],
     "extra": [
      "did"
     ],
     "answer": "You haven't seen my dog, have you?",
     "why": "*haven't* (−) → *have you*? (+).",
     "extraWhy": {
      "did": "В предложении есть have (haven't seen) — его и берём: *have you*?"
     },
     "other": "Начни с You haven't seen my dog, хвостик — в конце.",
     "retry": {
      "ru": "Твой брат не умеет плавать, да?",
      "words": [
       "your",
       "brother",
       "can't",
       "swim,",
       "can",
       "he?"
      ],
      "extra": [
       "does"
      ],
      "answer": "Your brother can't swim, can he?",
      "why": "*can't* (−) → *can he*? (+).",
      "extraWhy": {
       "does": "В предложении есть can — его и берём: *can he*?"
      },
      "other": "Начни с Your brother can't swim, хвостик — в конце."
     }
    }
   ]
  }
 ]
};
