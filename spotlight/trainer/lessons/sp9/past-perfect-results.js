/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-past-perfect-results",
 "grade": 9,
 "group": "10+",
 "module": "Module 3 · See it to believe it",
 "topic": "Past Perfect",
 "title": "Итог и следы в прошлом: had lost / had been raining",
 "memo": {
  "rule": "Видим что-то в прошлом и объясняем, *почему так было*? Причина случилась раньше. Закончилось и есть итог — {o:had} + {b:V3}. Долго длилось и остались следы — {o:had been} + {b:V‑ing}.",
  "table": {
   "head": [
    "",
    "Past Perfect",
    "Past Perfect Continuous"
   ],
   "rows": [
    [
     "Форма",
     "{o:had} + {b:V3}",
     "{o:had been} + {b:V‑ing}"
    ],
    [
     "Что важно",
     "*итог*: дело сделано (потерял, сломал, съел)",
     "*процесс*: долго длилось, видны следы (мокрый, грязный, устал)"
    ],
    [
     "Пример",
     "He couldn't get in. He {o:had} {b:lost} his key.\nОн не мог войти: он потерял ключ.",
     "The street was wet. It {o:had been} rain{b:ing}.\nУлица была мокрой: шёл дождь."
    ],
    [
     "Ещё пример",
     "The vase was in pieces. The cat {o:had} {b:broken} it.\nВаза была разбита: её разбила кошка.",
     "Her eyes were red. She {o:had been} cry{b:ing}.\nУ неё были красные глаза: она плакала."
    ]
   ]
  },
  "tables": [
   {
    "title": "Как в настоящем — только про прошлое",
    "head": [
     "Сейчас",
     "В прошлом"
    ],
    "rows": [
     [
      "I can't get in. I {o:have} {b:lost} the key.\nНе могу войти: я потерял ключ.",
      "I couldn't get in. I {o:had} {b:lost} the key.\nЯ не мог войти: я потерял ключ."
     ],
     [
      "I'm tired. I {o:have been} work{b:ing}.\nЯ устал: я работал.",
      "I was tired. I {o:had been} work{b:ing}.\nЯ устал: я работал."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "The grass was wet. It has been raining.",
    "good": "The grass was wet. It had been raining.",
    "why": "Рассказ о прошлом — *had been*, а не has been."
   },
   {
    "bad": "Her hands were dirty. She had been dig in the garden.",
    "good": "Her hands were dirty. She had been digging in the garden.",
    "why": "После *had been* — глагол с *-ing*."
   },
   {
    "bad": "Tom couldn't pay. He had been losing his wallet.",
    "good": "Tom couldn't pay. He had lost his wallet.",
    "why": "Потерял — разовое действие с итогом: *had* + V3."
   }
  ],
  "remember": "Разовое действие с итогом (потерял, разбил, съел, украл) — {o:had} + {b:V3}. Долгое занятие, от которого остались следы (мокро, грязно, устал, красные глаза) — {o:had been} + {b:V‑ing}.",
  "note": "3-я форма из урока: lose — lost — *lost*, break — broke — *broken*, eat — ate — *eaten*, steal — stole — *stolen*, forget — forgot — *forgotten*, blow — blew — *blown*, fall — fell — *fallen*, find — found — *found*.",
  "examples": [
   {
    "en": "When we got to the camp, the tents were wet. It had been raining all night.",
    "ru": "Когда мы пришли в лагерь, палатки были мокрыми. Всю ночь шёл дождь."
   },
   {
    "en": "Jack's hands were black because he had been cleaning the old fireplace.",
    "ru": "У Джека были чёрные руки: он чистил старый камин."
   },
   {
    "en": "The window was broken: somebody had thrown a stone at it.",
    "ru": "Окно было разбито: кто-то бросил в него камень."
   },
   {
    "en": "We couldn't get into the castle because the guide had lost the key.",
    "ru": "Мы не могли попасть в замок, потому что экскурсовод потерял ключ."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Улика и объяснение",
   "say": "Соедини то, что увидели, с объяснением.",
   "hint": "Что видно в прошлом → что случилось раньше. Итог — *had* + V3, следы долгого дела — *had been* + V-ing.",
   "items": [
    {
     "pairs": [
      {
       "l": "The grass was wet.",
       "r": "It had been raining.",
       "why": "Трава была мокрой — шёл дождь (следы долгого дела)."
      },
      {
       "l": "Jack couldn't open the door.",
       "r": "He had lost his key.",
       "why": "Джек не мог открыть дверь — он потерял ключ (итог)."
      },
      {
       "l": "Emma's eyes were red.",
       "r": "She had been crying.",
       "why": "У Эммы были красные глаза — она плакала."
      },
      {
       "l": "The biscuit tin was empty.",
       "r": "Somebody had eaten all the biscuits.",
       "why": "Коробка из-под печенья была пуста — кто-то съел всё печенье."
      },
      {
       "l": "The children were out of breath.",
       "r": "They had been running.",
       "why": "Дети запыхались — они бегали."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Mum's hands were covered in flour.",
        "r": "She had been baking.",
        "why": "Руки у мамы были в муке — она пекла."
       },
       {
        "l": "The vase was in pieces on the floor.",
        "r": "The cat had knocked it over.",
        "why": "Ваза лежала на полу разбитая — кошка её опрокинула."
       },
       {
        "l": "Ben was very tired.",
        "r": "He had been working all day.",
        "why": "Бен очень устал — он работал весь день."
       },
       {
        "l": "The road was white.",
        "r": "It had snowed in the night.",
        "why": "Дорога была белой — ночью выпал снег."
       },
       {
        "l": "Anna didn't recognise her old town.",
        "r": "It had changed a lot.",
        "why": "Анна не узнала родной город — он сильно изменился."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Разовое действие с итогом (разбил, оставил, украл) — *had* + V3. Долгое занятие со следами — *had been* + V-ing.",
   "items": [
    {
     "q": "The streets were wet. It ___ all night.",
     "opts": [
      {
       "t": "had been raining",
       "ok": true,
       "why": "Улицы мокрые — следы долгого дождя: *had been* + V-ing."
      },
      {
       "t": "has been raining",
       "why": "*has been* — о настоящем. А улицы были мокрыми в прошлом: *had been raining*."
      },
      {
       "t": "had been rain",
       "why": "После *had been* — глагол с *-ing*: raining."
      }
     ],
     "retry": {
      "q": "Sam's clothes were covered in mud. He ___ football in the rain.",
      "opts": [
       {
        "t": "had been playing",
        "ok": true,
        "why": "Одежда в грязи — следы долгой игры: *had been* + V-ing."
       },
       {
        "t": "has been playing",
        "why": "*has been* — о настоящем. А одежда была грязной в прошлом: *had been playing*."
       },
       {
        "t": "had been play",
        "why": "После *had been* — глагол с *-ing*: playing."
       }
      ]
     }
    },
    {
     "q": "We couldn't watch the film because somebody ___ the DVD player.",
     "opts": [
      {
       "t": "had broken",
       "ok": true,
       "why": "Сломали — разовое действие, итог: *had* + V3, break — broke — *broken*."
      },
      {
       "t": "had been breaking",
       "why": "Сломать — не долгое занятие, а разовое действие с итогом: *had broken*."
      },
      {
       "t": "had broke",
       "why": "*broke* — 2-я форма. После *had* — 3-я: *broken*."
      }
     ],
     "retry": {
      "q": "Kate couldn't phone us because she ___ her phone at home.",
      "opts": [
       {
        "t": "had left",
        "ok": true,
        "why": "Оставила дома — разовое действие, итог: *had* + V3, leave — left — *left*."
       },
       {
        "t": "had been leaving",
        "why": "Оставить — не долгое занятие, а разовое действие с итогом: *had left*."
       },
       {
        "t": "had leaved",
        "why": "leave — неправильный глагол: leave — left — *left*."
       }
      ]
     }
    },
    {
     "q": "The kitchen smelled wonderful. Grandma ___ apple pies.",
     "opts": [
      {
       "t": "had been baking",
       "ok": true,
       "why": "Чудесный запах — следы долгого занятия: *had been* + V-ing."
      },
      {
       "t": "had been baked",
       "why": "*been baked* — это «был испечён». Бабушка сама пекла: *had been baking*."
      },
      {
       "t": "has been baking",
       "why": "*has been* — о настоящем. А запах был в прошлом: *had been baking*."
      }
     ],
     "retry": {
      "q": "The boys were dirty and tired. They ___ in the old garden.",
      "opts": [
       {
        "t": "had been digging",
        "ok": true,
        "why": "Грязные и уставшие — следы долгого занятия: *had been* + V-ing."
       },
       {
        "t": "had been dug",
        "why": "*been dug* — это «был выкопан». Мальчики сами копали: *had been digging*."
       },
       {
        "t": "have been digging",
        "why": "*have been* — о настоящем. А мальчики были грязными в прошлом: *had been digging*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Итог или следы?",
   "say": "Какая форма нужна в каждом предложении? Разложи по столбикам.",
   "hint": "Разовое действие, после которого есть итог, — *had* + V3. Долгое занятие, после которого видны следы, — *had been* + V-ing.",
   "items": [
    {
     "cols": [
      "Итог: had + V3",
      "Следы долгого дела: had been + V-ing"
     ],
     "cards": [
      {
       "t": "The window was broken. Somebody … (throw) a ball at it.",
       "c": 0,
       "why": "Бросили мяч — разовое действие, итог: had thrown."
      },
      {
       "t": "Her face was red. She … (run) in the park for an hour.",
       "c": 1,
       "why": "Бегала час — долгое занятие, следы на лице: had been running."
      },
      {
       "t": "There was no milk. The cat … (drink) it all.",
       "c": 0,
       "why": "Выпил всё — итог: had drunk."
      },
      {
       "t": "The children's clothes were dirty. They … (play) in the mud.",
       "c": 1,
       "why": "Играли в грязи — долгое занятие, следы на одежде: had been playing."
      },
      {
       "t": "I couldn't get in. I … (forget) my key.",
       "c": 0,
       "why": "Забыл ключ — разовое действие, итог: had forgotten."
      },
      {
       "t": "His eyes hurt. He … (look) at the screen for hours.",
       "c": 1,
       "why": "Смотрел часами — долгое занятие, болят глаза: had been looking."
      }
     ],
     "why": "Итог разового действия — *had* + V3. Следы долгого занятия — *had been* + V-ing.",
     "retry": {
      "cols": [
       "Итог: had + V3",
       "Следы долгого дела: had been + V-ing"
      ],
      "cards": [
       {
        "t": "The vase was in pieces. The dog … (break) it.",
        "c": 0,
        "why": "Разбил — разовое действие, итог: had broken."
       },
       {
        "t": "Mia was out of breath. She … (run) in the park for half an hour.",
        "c": 1,
        "why": "Бегала полчаса — долгое занятие, запыхалась: had been running."
       },
       {
        "t": "There were no biscuits left. Max … (eat) them all.",
        "c": 0,
        "why": "Съел все — итог: had eaten."
       },
       {
        "t": "The ground was wet. It … (rain) all morning.",
        "c": 1,
        "why": "Дождь шёл всё утро — следы: мокрая земля, had been raining."
       },
       {
        "t": "We couldn't buy tickets. The cinema … (sell) them all.",
        "c": 0,
        "why": "Продали все — итог: had sold."
       },
       {
        "t": "Grandpa's hands were covered in paint. He … (paint) the fence all day.",
        "c": 1,
        "why": "Красил весь день — долгое занятие, руки в краске: had been painting."
       }
      ],
      "why": "Итог разового действия — *had* + V3. Следы долгого занятия — *had been* + V-ing."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Объясни, почему так было",
   "say": "Поставь глагол в Past Perfect (had + V3) или Past Perfect Continuous (had been + V-ing).",
   "hint": "Разовое действие с итогом — *had* + V3. Долгое занятие, видны следы (часто *all morning, for hours*) — *had been* + V-ing.",
   "items": [
    {
     "q": "Lucy's hands were covered in paint. She ___ (paint) her room all morning.",
     "answers": [
      "had been painting",
      "'d been painting"
     ],
     "why": "Руки в краске — следы долгого занятия (*all morning*): *had been painting*.",
     "wrong": [
      {
       "a": [
        "had painted"
       ],
       "why": "*had painted* — итог («покрасила»). А тут важен процесс «всё утро красила», от него следы на руках: *had been painting*."
      },
      {
       "a": [
        "has been painting"
       ],
       "why": "*has been* — о настоящем. А руки были в краске в прошлом: *had been painting*."
      },
      {
       "a": [
        "had been paint"
       ],
       "why": "После *had been* — глагол с *-ing*: painting."
      }
     ],
     "other": "Долгое занятие со следами: *had been* + paint с -ing.",
     "retry": {
      "q": "Max's eyes were red. He ___ (play) computer games for hours.",
      "answers": [
       "had been playing",
       "'d been playing"
      ],
      "why": "Красные глаза — следы долгого занятия (*for hours*): *had been playing*.",
      "wrong": [
       {
        "a": [
         "had played"
        ],
        "why": "*had played* — итог («сыграл»). А тут важен процесс «играл часами», от него красные глаза: *had been playing*."
       },
       {
        "a": [
         "has been playing"
        ],
        "why": "*has been* — о настоящем. А глаза были красными в прошлом: *had been playing*."
       },
       {
        "a": [
         "had been play"
        ],
        "why": "После *had been* — глагол с *-ing*: playing."
       }
      ],
      "other": "Долгое занятие со следами: *had been* + play с -ing."
     }
    },
    {
     "q": "Tom couldn't get into his house because he ___ (lose) his keys.",
     "answers": [
      "had lost",
      "'d lost"
     ],
     "why": "Потерял — разовое действие, итог: *had* + V3, lose — lost — *lost*.",
     "wrong": [
      {
       "a": [
        "had been losing"
       ],
       "why": "Потерять — не долгое занятие, а разовое действие с итогом: *had lost*."
      },
      {
       "a": [
        "has lost"
       ],
       "why": "*has* — о настоящем. А войти не мог в прошлом: *had lost*."
      },
      {
       "a": [
        "had losed"
       ],
       "why": "lose — неправильный глагол: lose — lost — *lost*."
      }
     ],
     "other": "Итог разового действия: *had* + 3-я форма глагола lose.",
     "retry": {
      "q": "The tourists couldn't take any photos because the battery ___ (die).",
      "answers": [
       "had died",
       "'d died"
      ],
      "why": "Батарея села — разовое действие, итог: *had died*.",
      "wrong": [
       {
        "a": [
         "had been dying"
        ],
        "why": "Сесть (о батарее) — здесь итог, а не долгое занятие: *had died*."
       },
       {
        "a": [
         "has died"
        ],
        "why": "*has* — о настоящем. А снимать не могли в прошлом: *had died*."
       },
       {
        "a": [
         "had dyed"
        ],
        "why": "*dyed* — от dye «красить». Батарея «умерла» — die — *died*."
       }
      ],
      "other": "Итог: *had* + 3-я форма глагола die."
     }
    },
    {
     "q": "There was no food in the fridge. Somebody ___ (eat) everything!",
     "answers": [
      "had eaten",
      "'d eaten"
     ],
     "why": "Съели всё — итог: *had* + V3, eat — ate — *eaten*.",
     "wrong": [
      {
       "a": [
        "had been eating"
       ],
       "why": "«Съели всё» — важен итог (еды нет): *had eaten*."
      },
      {
       "a": [
        "had ate"
       ],
       "why": "*ate* — 2-я форма. После *had* — 3-я: *eaten*."
      },
      {
       "a": [
        "has eaten"
       ],
       "why": "*has* — о настоящем. А холодильник был пуст в прошлом: *had eaten*."
      }
     ],
     "other": "Итог: *had* + 3-я форма глагола eat.",
     "retry": {
      "q": "The phone was in pieces. My little brother ___ (drop) it.",
      "answers": [
       "had dropped",
       "'d dropped"
      ],
      "why": "Уронил — разовое действие, итог: *had dropped* (p удваивается).",
      "wrong": [
       {
        "a": [
         "had been dropping"
        ],
        "why": "Уронить — разовое действие с итогом: *had dropped*."
       },
       {
        "a": [
         "had droped"
        ],
        "why": "drop — короткий глагол: последняя буква удваивается — dro*pp*ed."
       },
       {
        "a": [
         "has dropped"
        ],
        "why": "*has* — о настоящем. А телефон был разбит в прошлом: *had dropped*."
       }
      ],
      "other": "Итог: *had* + 3-я форма глагола drop."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Странное утро",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "Итог разового действия — *had* + V3. Следы долгого занятия — *had been* + V-ing.",
   "items": [
    {
     "names": [
      "Ella",
      "Sam"
     ],
     "scene": "Сэм рассказывает Элле, что увидел утром в походном лагере.",
     "lines": [
      {
       "who": 0,
       "t": "How was the camping trip?"
      },
      {
       "who": 1,
       "t": "Terrible! In the morning our tent was on the ground. The wind ___ it down.",
       "opts": [
        {
         "t": "had blown",
         "ok": true,
         "why": "Сдуло палатку — разовое действие, итог: *had* + V3, blow — blew — *blown*."
        },
        {
         "t": "had been blowing",
         "why": "Сдуть палатку — разовое действие с итогом: *had blown*."
        },
        {
         "t": "had blew",
         "why": "*blew* — 2-я форма. После *had* — 3-я: *blown*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! What about your food?"
      },
      {
       "who": 1,
       "t": "Gone! Something ___ all our sandwiches.",
       "opts": [
        {
         "t": "had eaten",
         "ok": true,
         "why": "Съело всё — итог: *had* + V3, *eaten*."
        },
        {
         "t": "had been eating",
         "why": "«Съело все бутерброды» — важен итог (еды нет): *had eaten*."
        },
        {
         "t": "had ate",
         "why": "*ate* — 2-я форма. После *had* — 3-я: *eaten*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Who was it?"
      },
      {
       "who": 1,
       "t": "A fox! Its nose was dirty because it ___ in our rubbish bag.",
       "opts": [
        {
         "t": "had been digging",
         "ok": true,
         "why": "Грязный нос — следы долгого занятия: *had been* + V-ing."
        },
        {
         "t": "has been digging",
         "why": "*has been* — о настоящем. Сэм рассказывает о прошлом: *had been digging*."
        },
        {
         "t": "had been dig",
         "why": "После *had been* — глагол с *-ing*: digging."
        }
       ]
      },
      {
       "who": 0,
       "t": "Ha-ha! A clever fox!"
      }
     ],
     "why": "Итог разового действия — *had* + V3 (had blown, had eaten). Следы долгого занятия — *had been* + V-ing (had been digging).",
     "retry": {
      "names": [
       "Nina",
       "Tim"
      ],
      "scene": "Тим рассказывает Нине, почему вчера закрыли школьный музей.",
      "lines": [
       {
        "who": 0,
        "t": "Why was the school museum closed yesterday?"
       },
       {
        "who": 1,
        "t": "Somebody ___ the old sword from its glass box!",
        "opts": [
         {
          "t": "had stolen",
          "ok": true,
          "why": "Украли — разовое действие, итог: *had* + V3, steal — stole — *stolen*."
         },
         {
          "t": "had been stealing",
          "why": "Украсть меч — разовое действие с итогом: *had stolen*."
         },
         {
          "t": "had stole",
          "why": "*stole* — 2-я форма. После *had* — 3-я: *stolen*."
         }
        ]
       },
       {
        "who": 0,
        "t": "No way! Who was it?"
       },
       {
        "who": 1,
        "t": "The new guard. In the morning his boots were muddy because he ___ a hole in the garden.",
        "opts": [
         {
          "t": "had been digging",
          "ok": true,
          "why": "Грязные ботинки — следы долгого занятия: *had been* + V-ing."
         },
         {
          "t": "has been digging",
          "why": "*has been* — о настоящем. Тим рассказывает о прошлом: *had been digging*."
         },
         {
          "t": "had been dig",
          "why": "После *had been* — глагол с *-ing*: digging."
         }
        ]
       },
       {
        "who": 0,
        "t": "And the sword?"
       },
       {
        "who": 1,
        "t": "It was in the hole! The police ___ it by lunchtime.",
        "opts": [
         {
          "t": "had found",
          "ok": true,
          "why": "Нашли — разовое действие, итог к обеду: *had found*."
         },
         {
          "t": "had been finding",
          "why": "Найти — разовое действие с итогом: *had found*."
         },
         {
          "t": "had find",
          "why": "После *had* — 3-я форма: find — found — *found*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What a story!"
       }
      ],
      "why": "Итог разового действия — *had* + V3 (had stolen, had found). Следы долгого занятия — *had been* + V-ing (had been digging)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Напиши причину",
   "hint": "Разовое действие с итогом — *had* + V3. Долгое занятие со следами — *had been* + V-ing. Начни с местоимения из скобок.",
   "items": [
    {
     "src": "The road was wet. (it / rain / all night)",
     "task": "Объясни одним предложением: It …",
     "answers": [
      "It had been raining all night.",
      "It'd been raining all night."
     ],
     "why": "Мокрая дорога — следы долгого дождя: *had been raining*.",
     "wrong": [
      {
       "a": [
        "It has been raining all night."
       ],
       "why": "*has been* — о настоящем. А дорога была мокрой в прошлом: *had been raining*."
      },
      {
       "a": [
        "It had been rain all night."
       ],
       "why": "После *had been* — глагол с *-ing*: raining."
      },
      {
       "a": [
        "It was raining all night."
       ],
       "why": "Объясняем причину того, что видели потом: *had been raining*."
      },
      {
       "a": [
        "It had rained all night."
       ],
       "why": "Так тоже можно сказать, но *had rained* — про итог. Здесь объясняем следы долгого дождя (мокрая дорога) — нужно *had been raining*."
      }
     ],
     "other": "It had been + rain с -ing + all night.",
     "retry": {
      "src": "Liz was very tired. (she / dance / for hours)",
      "task": "Объясни одним предложением: She …",
      "answers": [
       "She had been dancing for hours.",
       "She'd been dancing for hours."
      ],
      "why": "Усталость — следы долгого занятия: *had been dancing*.",
      "wrong": [
       {
        "a": [
         "She has been dancing for hours."
        ],
        "why": "*has been* — о настоящем. А Лиз устала в прошлом: *had been dancing*."
       },
       {
        "a": [
         "She had been dance for hours."
        ],
        "why": "После *had been* — глагол с *-ing*: dancing."
       },
       {
        "a": [
         "She was dancing for hours."
        ],
        "why": "Объясняем причину того, что видели потом: *had been dancing*."
       },
       {
        "a": [
         "She had danced for hours."
        ],
        "why": "Так тоже можно сказать, но *had danced* — про итог. Здесь объясняем следы долгого занятия (усталость) — нужно *had been dancing*."
       }
      ],
      "other": "She had been + dance с -ing + for hours."
     }
    },
    {
     "src": "Bob couldn't open the door. (he / lose / the key)",
     "task": "Объясни одним предложением: He …",
     "answers": [
      "He had lost the key.",
      "He'd lost the key."
     ],
     "why": "Потерял — разовое действие, итог: *had lost*.",
     "wrong": [
      {
       "a": [
        "He had been losing the key."
       ],
       "why": "Потерять — разовое действие с итогом: *had lost*."
      },
      {
       "a": [
        "He has lost the key."
       ],
       "why": "*has* — о настоящем. А открыть не мог в прошлом: *had lost*."
      },
      {
       "a": [
        "He had losed the key."
       ],
       "why": "lose — неправильный глагол: lose — lost — *lost*."
      }
     ],
     "other": "He had + 3-я форма глагола lose + the key.",
     "retry": {
      "src": "The children were upset. (somebody / break / their sandcastle)",
      "task": "Объясни одним предложением: Somebody …",
      "answers": [
       "Somebody had broken their sandcastle."
      ],
      "why": "Разрушили замок — разовое действие, итог: *had broken*.",
      "wrong": [
       {
        "a": [
         "Somebody had been breaking their sandcastle."
        ],
        "why": "Разрушить — разовое действие с итогом: *had broken*."
       },
       {
        "a": [
         "Somebody had broke their sandcastle."
        ],
        "why": "*broke* — 2-я форма. После *had* — 3-я: *broken*."
       },
       {
        "a": [
         "Somebody has broken their sandcastle."
        ],
        "why": "*has* — о настоящем. А дети расстроились в прошлом: *had broken*."
       }
      ],
      "other": "Somebody had + 3-я форма глагола break + their sandcastle."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди следы",
   "hint": "Past Perfect Continuous — *had been* + V-ing. *had* + V3 без been — это Past Perfect, его не отмечай.",
   "items": [
    {
     "task": "Нажми на все глаголы в Past Perfect Continuous — только на слово с -ing.",
     "text": "When Mum came home, the kitchen was a mess. The children had been baking a cake. There was flour everywhere because they had been playing with it. They had broken two eggs on the floor, too. Dad was asleep on the sofa: he had been working all night.",
     "ok": [
      13,
      24,
      45
     ],
     "notes": {
      "29": "*had broken* — Past Perfect (разбили — итог), без been и -ing.",
      "2": "*came* — Past Simple: мама пришла, и тогда всё увидела."
     },
     "why": "Следы долгих занятий — *had been* + V-ing: had been *baking*, had been *playing*, had been *working*. *had broken* — Past Perfect: итог разового действия.",
     "retry": {
      "task": "Нажми на все глаголы в Past Perfect Continuous — только на слово с -ing.",
      "text": "When we came back from our walk, everything looked different. The ground was white because it had been snowing for hours. A tree had fallen onto the road. Our neighbour's face was red: he had been clearing the snow since lunch. His kids had been throwing snowballs all afternoon.",
      "ok": [
       18,
       36,
       45
      ],
      "notes": {
       "24": "*had fallen* — Past Perfect (упало — итог), без been и -ing.",
       "8": "*looked* — Past Simple, просто прошедшее."
      },
      "why": "Следы долгих занятий — *had been* + V-ing: had been *snowing*, had been *clearing*, had been *throwing*. *had fallen* — Past Perfect: итог разового действия."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Разовое действие с итогом — *had* + V3. Долгое занятие со следами — *had been* + V-ing. Рассказ о прошлом — *had*, не has.",
   "items": [
    {
     "q": "Правильно ли выбрана форма?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "The floor was wet because Dad had been washing it.",
       "ok": true,
       "why": "Всё верно: мокрый пол — следы долгого занятия, *had been washing*.",
       "brief": "Следы — had been + V-ing."
      },
      {
       "s": "I couldn't call you. I had been losing my phone.",
       "ok": false,
       "why": "Потерять — разовое действие с итогом: *I had lost my phone*.",
       "brief": "Нужно had lost."
      },
      {
       "s": "Ann was tired. She had been running for an hour.",
       "ok": true,
       "why": "Всё верно: усталость — следы долгого бега, *had been running*.",
       "brief": "Следы — had been + V-ing."
      },
      {
       "s": "The window was broken. Somebody had been breaking it with a ball.",
       "ok": false,
       "why": "Разбить — разовое действие с итогом: *Somebody had broken it*.",
       "brief": "Нужно had broken."
      },
      {
       "s": "His hands were black: he had been fixing the old car.",
       "ok": true,
       "why": "Всё верно: чёрные руки — следы долгой работы, *had been fixing*.",
       "brief": "Следы — had been + V-ing."
      }
     ],
     "why": "Итог разового действия — *had* + V3 (had lost, had broken). Следы долгого занятия — *had been* + V-ing.",
     "retry": {
      "q": "Правильно ли выбрана форма?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "The grass was wet. It has been raining.",
        "ok": false,
        "why": "Рассказ о прошлом (was): *It had been raining*.",
        "brief": "Нужно had been."
       },
       {
        "s": "We couldn't get in: the guide had lost the key.",
        "ok": true,
        "why": "Всё верно: потерял — итог разового действия, *had lost*.",
        "brief": "Итог — had + V3."
       },
       {
        "s": "Her eyes were red because she had been crying.",
        "ok": true,
        "why": "Всё верно: красные глаза — следы, *had been crying*.",
        "brief": "Следы — had been + V-ing."
       },
       {
        "s": "The museum was closed because somebody had been stealing a famous painting.",
        "ok": false,
        "why": "Украсть — разовое действие с итогом: *somebody had stolen* a painting.",
        "brief": "Нужно had stolen."
       },
       {
        "s": "The snowman had melted because the sun had been shining all day.",
        "ok": true,
        "why": "Всё верно: растаял — итог (*had melted*), солнце светило весь день — долгое занятие (*had been shining*).",
        "brief": "Обе формы на месте."
       }
      ],
      "why": "Итог разового действия — *had* + V3 (had lost, had stolen, had melted). Следы долгого занятия — *had been* + V-ing."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Следы долгого занятия — *had been* + V-ing. Итог разового действия — *had* + V3. Причина — после *because*.",
   "items": [
    {
     "ru": "Земля была мокрой, потому что всю ночь шёл дождь.",
     "words": [
      "the",
      "ground",
      "was",
      "wet",
      "because",
      "it",
      "had",
      "been",
      "raining",
      "all",
      "night"
     ],
     "extra": [
      "has"
     ],
     "extraWhy": {
      "has": "*has* — о настоящем. Рассказ о прошлом — *had been*."
     },
     "answer": "The ground was wet because it had been raining all night.",
     "why": "Мокрая земля — следы долгого дождя: *had been raining*.",
     "wrong": [
      {
       "a": "The ground was wet because it been had raining all night.",
       "why": "Сначала *had*, потом *been*: had been raining."
      }
     ],
     "other": "The ground was wet because it had been …",
     "retry": {
      "ru": "Мальчики устали, потому что весь день играли в футбол.",
      "words": [
       "the",
       "boys",
       "were",
       "tired",
       "because",
       "they",
       "had",
       "been",
       "playing",
       "football",
       "all",
       "day"
      ],
      "extra": [
       "have"
      ],
      "extraWhy": {
       "have": "*have* — о настоящем. Рассказ о прошлом — *had been*."
      },
      "answer": "The boys were tired because they had been playing football all day.",
      "why": "Усталость — следы долгого занятия: *had been playing*.",
      "wrong": [
       {
        "a": "The boys were tired because they been had playing football all day.",
        "why": "Сначала *had*, потом *been*: had been playing."
       }
      ],
      "other": "The boys were tired because they had been …"
     }
    },
    {
     "ru": "Мы не могли войти, потому что потеряли ключ.",
     "words": [
      "we",
      "couldn't",
      "get",
      "in",
      "because",
      "we",
      "had",
      "lost",
      "the",
      "key"
     ],
     "extra": [
      "been"
     ],
     "extraWhy": {
      "been": "*been* лишнее: потерять ключ — разовое действие с итогом, *had lost*."
     },
     "answer": "We couldn't get in because we had lost the key.",
     "why": "Потеряли — разовое действие, итог: *had lost*.",
     "other": "We couldn't get in because we had …",
     "retry": {
      "ru": "Ваза была разбита, потому что кошка опрокинула её.",
      "words": [
       "the",
       "vase",
       "was",
       "broken",
       "because",
       "the",
       "cat",
       "had",
       "knocked",
       "it",
       "over"
      ],
      "extra": [
       "been"
      ],
      "extraWhy": {
       "been": "*been* лишнее: опрокинуть вазу — разовое действие с итогом, *had knocked*."
      },
      "answer": "The vase was broken because the cat had knocked it over.",
      "why": "Опрокинула — разовое действие, итог: *had knocked* it over.",
      "other": "The vase was broken because the cat had …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь: *had* (не has / have); после *had been* — V-ing; после *had* — 3-я форма (V3).",
   "items": [
    {
     "s": "The streets were wet because it has been raining.",
     "bad": 6,
     "fix": [
      "had"
     ],
     "why": "Рассказ о прошлом (were): *had been* raining.",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "*have* — тоже о настоящем. В рассказе о прошлом — *had*."
      }
     ],
     "pick": {
      "8": "*raining* на месте: had been + V-ing. Ошибка в слове перед been."
     },
     "retry": {
      "s": "The boys were dirty because they have been playing in the mud.",
      "bad": 6,
      "fix": [
       "had"
      ],
      "why": "Рассказ о прошлом (were): *had been* playing.",
      "wrong": [
       {
        "a": [
         "has"
        ],
        "why": "*has* — тоже о настоящем, и с they его не ставят. Нужно *had*."
       }
      ],
      "pick": {
       "8": "*playing* на месте: had been + V-ing. Ошибка в слове перед been."
      }
     }
    },
    {
     "s": "My hands were black because I had been clean the old fireplace.",
     "bad": 8,
     "fix": [
      "cleaning"
     ],
     "why": "После *had been* — глагол с *-ing*: cleaning.",
     "wrong": [
      {
       "a": [
        "cleaned"
       ],
       "why": "*cleaned* — 2-я / 3-я форма. После *had been* — *-ing*: cleaning."
      }
     ],
     "pick": {
      "7": "*been* на месте: had been + V-ing. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "His eyes were red because he had been cry for an hour.",
      "bad": 8,
      "fix": [
       "crying"
      ],
      "why": "После *had been* — глагол с *-ing*: crying.",
      "wrong": [
       {
        "a": [
         "cried"
        ],
        "why": "*cried* — 2-я / 3-я форма. После *had been* — *-ing*: crying."
       }
      ],
      "pick": {
       "7": "*been* на месте: had been + V-ing. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "Tom couldn't get in because he had forgot his key.",
     "bad": 7,
     "fix": [
      "forgotten"
     ],
     "why": "После *had* — 3-я форма: forget — forgot — *forgotten*.",
     "wrong": [
      {
       "a": [
        "forget"
       ],
       "why": "После *had* — 3-я форма: *forgotten*."
      }
     ],
     "pick": {
      "6": "*had* на месте: забыл — итог разового действия. Ошибка в глаголе."
     },
     "retry": {
      "s": "The museum was closed because somebody had stole a painting.",
      "bad": 7,
      "fix": [
       "stolen"
      ],
      "why": "После *had* — 3-я форма: steal — stole — *stolen*.",
      "wrong": [
       {
        "a": [
         "steal"
        ],
        "why": "После *had* — 3-я форма: *stolen*."
       }
      ],
      "pick": {
       "6": "*had* на месте: украли — итог разового действия. Ошибка в глаголе."
      }
     }
    }
   ]
  }
 ]
};
