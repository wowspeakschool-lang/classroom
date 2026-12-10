/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-few-little",
 "grade": 9,
 "group": "10+",
 "module": "Module 8 · Challenges",
 "topic": "a few/a little",
 "title": "few и little: мало или немного?",
 "memo": {
  "rule": "С *a* — {g:a few / a little}: «немного, но есть и хватает». Без *a* — {r:few / little}: «мало, почти нет». {r:very few / very little} — «очень мало». few — с тем, что можно посчитать (мн. ч.), little — с тем, что нельзя.",
  "table": {
   "head": [
    "",
    "Можно\nпосчитать",
    "Нельзя\nпосчитать"
   ],
   "rows": [
    [
     "{g:Немного,}\n{g:хватает}",
     "I've got {g:a few} friends here.\nУ меня тут есть несколько друзей.",
     "We've got {g:a little} water.\nУ нас есть немного воды."
    ],
    [
     "{r:Мало,}\n{r:почти нет}",
     "{r:Few} tourists come here.\nСюда приезжает мало туристов.",
     "There's {r:little} food.\nЕды мало."
    ],
    [
     "{r:Очень}\n{r:мало}",
     "{r:very few} buses\nочень мало автобусов",
     "{r:very little} time\nочень мало времени"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Don't worry, we've got little time.",
    "good": "Don't worry, we've got a little time.",
    "why": "Время есть, можно не спешить — *a little*."
   },
   {
    "bad": "There's very few water.",
    "good": "There's very little water.",
    "why": "water не посчитать — *little*."
   },
   {
    "bad": "There are very little hotels here.",
    "good": "There are very few hotels here.",
    "why": "hotels можно посчитать — *few*."
   }
  ],
  "remember": "Есть {g:a} — есть немного, и это хорошо. Нет {r:a} — мало, почти нет, и это плохо.",
  "note": "*very* ставим прямо перед few / little, без a: very few, very little.",
  "examples": [
   {
    "en": "Few people know about this beach.",
    "ru": "Мало кто знает об этом пляже."
   },
   {
    "en": "We've got a little time. Let's have a snack.",
    "ru": "У нас есть немного времени. Давай перекусим."
   },
   {
    "en": "Very few climbers reach the top.",
    "ru": "Очень мало альпинистов добираются до вершины."
   },
   {
    "en": "Hurry up! We have very little time.",
    "ru": "Скорее! У нас очень мало времени."
   },
   {
    "en": "I've got a few coins. I can buy some water.",
    "ru": "У меня есть несколько монет. Я могу купить воды."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Немного или мало?",
   "hint": "С a — «немного, но хватает». Без a — «мало, почти нет». Смотри на смысл всего предложения.",
   "items": [
    {
     "q": "Don't worry, we've got ___ time. Let's have a snack.",
     "opts": [
      {
       "t": "a little",
       "ok": true,
       "why": "Времени хватает — успеем перекусить: *a little time*."
      },
      {
       "t": "little",
       "why": "little без a — «мало». А тут времени хватает на перекус: *a little time*."
      },
      {
       "t": "a few",
       "why": "time не посчитать — a few нельзя: *a little time*."
      }
     ],
     "retry": {
      "q": "It's OK, I've got ___ money. I can buy the tickets.",
      "opts": [
       {
        "t": "a little",
        "ok": true,
        "why": "Денег хватает на билеты: *a little money*."
       },
       {
        "t": "little",
        "why": "little без a — «мало». А денег хватает на билеты: *a little money*."
       },
       {
        "t": "a few",
        "why": "money не посчитать — a few нельзя: *a little money*."
       }
      ]
     }
    },
    {
     "q": "The village is very quiet. ___ tourists go there.",
     "opts": [
      {
       "t": "Few",
       "ok": true,
       "why": "Туристов мало, почти нет (тихо) — *few* без a."
      },
      {
       "t": "A few",
       "why": "A few — «несколько, есть». А тут смысл «мало, почти нет» (тихо): *Few tourists*."
      },
      {
       "t": "Little",
       "why": "tourists можно посчитать — little нельзя: *Few tourists*."
      }
     ],
     "retry": {
      "q": "The test was very hard. ___ students passed it.",
      "opts": [
       {
        "t": "Few",
        "ok": true,
        "why": "Сдали мало, почти никто (тест трудный) — *few* без a."
       },
       {
        "t": "A few",
        "why": "A few — «несколько, и это неплохо». А тест трудный, сдали мало: *Few students*."
       },
       {
        "t": "Little",
        "why": "students можно посчитать — little нельзя: *Few students*."
       }
      ]
     }
    },
    {
     "q": "Hurry up! We have very ___ time left.",
     "opts": [
      {
       "t": "little",
       "ok": true,
       "why": "time не посчитать: *very little time* — «очень мало времени»."
      },
      {
       "t": "few",
       "why": "time не посчитать — few нельзя: *very little*."
      },
      {
       "t": "a little",
       "why": "После very — без a: *very little*."
      }
     ],
     "retry": {
      "q": "It was raining, so there were very ___ people on the beach.",
      "opts": [
       {
        "t": "few",
        "ok": true,
        "why": "people — мн. ч.: *very few people* — «очень мало людей»."
       },
       {
        "t": "little",
        "why": "people можно посчитать — little нельзя: *very few*."
       },
       {
        "t": "a few",
        "why": "После very — без a: *very few*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Хорошо или плохо?",
   "say": "Что значит каждое предложение: немного (и хватает) или мало (почти нет)?",
   "hint": "С a — «немного, хватает». Без a (и с very) — «мало, почти нет».",
   "items": [
    {
     "cols": [
      "Немного, хватает",
      "Мало, почти нет"
     ],
     "why": "a few / a little — «немного, хватает»; few / little и very few / very little — «мало, почти нет».",
     "cards": [
      {
       "t": "I've got a few friends here.",
       "c": 0,
       "why": "*a few* — друзья есть, несколько."
      },
      {
       "t": "There's a little milk left.",
       "c": 0,
       "why": "*a little* — молоко есть, немного."
      },
      {
       "t": "She has a little experience.",
       "c": 0,
       "why": "*a little* — опыт есть, хоть и небольшой."
      },
      {
       "t": "Few people know this story.",
       "c": 1,
       "why": "*few* без a — мало кто знает."
      },
      {
       "t": "We have little information.",
       "c": 1,
       "why": "*little* без a — информации мало."
      },
      {
       "t": "Very few climbers reach the top.",
       "c": 1,
       "why": "*very few* — очень мало."
      }
     ],
     "retry": {
      "cols": [
       "Немного, хватает",
       "Мало, почти нет"
      ],
      "why": "a few / a little — «немного, хватает»; few / little и very few / very little — «мало, почти нет».",
      "cards": [
       {
        "t": "I've got a little money.",
        "c": 0,
        "why": "*a little* — деньги есть, немного."
       },
       {
        "t": "A few volunteers came to help.",
        "c": 0,
        "why": "*A few* — несколько волонтёров пришли."
       },
       {
        "t": "We saw a few dolphins.",
        "c": 0,
        "why": "*a few* — видели несколько дельфинов."
       },
       {
        "t": "There's little hope.",
        "c": 1,
        "why": "*little* без a — надежды мало."
       },
       {
        "t": "Very little rain fell this summer.",
        "c": 1,
        "why": "*very little* — очень мало."
       },
       {
        "t": "Few shops are open on Sunday.",
        "c": 1,
        "why": "*few* без a — открыто мало магазинов."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши few, a few, little или a little",
   "say": "Подумай о смысле: хватает или почти нет?",
   "hint": "Можно посчитать — few, нельзя — little. Хватает, есть немного — с *a*. Мало, почти нет — без a.",
   "items": [
    {
     "q": "I can't buy the tickets. I have ___ money.",
     "answers": [
      "little",
      "very little"
     ],
     "why": "Купить билеты не получится — денег мало: *little money*.",
     "wrong": [
      {
       "a": [
        "a little"
       ],
       "why": "a little — «немного, хватает». А купить билеты не получится — денег мало: *little*."
      },
      {
       "a": [
        "few",
        "a few",
        "very few"
       ],
       "why": "money не посчитать — few нельзя: *little*."
      }
     ],
     "other": "money не посчитать, и денег не хватает — нужно little.",
     "retry": {
      "q": "I can't finish my project tonight. I've got ___ time.",
      "answers": [
       "little",
       "very little"
      ],
      "why": "Закончить не получится — времени мало: *little time*.",
      "wrong": [
       {
        "a": [
         "a little"
        ],
        "why": "a little — «немного, хватает». А закончить не получится — времени мало: *little*."
       },
       {
        "a": [
         "few",
         "a few",
         "very few"
        ],
        "why": "time не посчитать — few нельзя: *little*."
       }
      ],
      "other": "time не посчитать, и времени не хватает — нужно little."
     }
    },
    {
     "q": "The film was boring, so ___ people watched it till the end.",
     "answers": [
      "few",
      "very few"
     ],
     "why": "Фильм скучный — досмотрели мало: *few people*.",
     "wrong": [
      {
       "a": [
        "a few"
       ],
       "why": "a few — «несколько, и это неплохо». А фильм скучный — досмотрели мало: *few*."
      },
      {
       "a": [
        "little",
        "a little",
        "very little"
       ],
       "why": "people — мн. ч., их можно посчитать: *few*."
      }
     ],
     "other": "people можно посчитать, и их мало — нужно few.",
     "retry": {
      "q": "It's a very dangerous route, so ___ climbers try it.",
      "answers": [
       "few",
       "very few"
      ],
      "why": "Маршрут опасный — пробуют мало: *few climbers*.",
      "wrong": [
       {
        "a": [
         "a few"
        ],
        "why": "a few — «несколько, и это неплохо». А маршрут опасный — пробуют мало: *few*."
       },
       {
        "a": [
         "little",
         "a little",
         "very little"
        ],
        "why": "climbers можно посчитать: *few*."
       }
      ],
      "other": "climbers можно посчитать, и их мало — нужно few."
     }
    },
    {
     "q": "Can I borrow ___ pencils? I've lost mine.",
     "answers": [
      "a few"
     ],
     "why": "Просишь несколько карандашей: *a few pencils*.",
     "wrong": [
      {
       "a": [
        "few"
       ],
       "why": "few без a — «мало, почти нет». Ты просишь несколько: *a few*."
      },
      {
       "a": [
        "a little",
        "little"
       ],
       "why": "pencils можно посчитать: *a few*."
      }
     ],
     "other": "pencils можно посчитать, просишь несколько — нужно a few.",
     "retry": {
      "q": "Wait ___ minutes. I'm almost ready!",
      "answers": [
       "a few"
      ],
      "why": "Подождать несколько минут: *a few minutes*.",
      "wrong": [
       {
        "a": [
         "few"
        ],
        "why": "few без a — «мало, почти нет». Тут «несколько минут»: *a few*."
       },
       {
        "a": [
         "a little",
         "little"
        ],
        "why": "minutes можно посчитать: *a few*."
       }
      ],
      "other": "minutes можно посчитать — нужно a few."
     }
    },
    {
     "q": "There's ___ juice left. Do you want some?",
     "answers": [
      "a little"
     ],
     "why": "Сок есть, его даже предлагают: *a little juice*.",
     "wrong": [
      {
       "a": [
        "little"
       ],
       "why": "little без a — «почти нет». А сок предлагают — значит, есть: *a little*."
      },
      {
       "a": [
        "a few",
        "few"
       ],
       "why": "juice не посчитать: *a little*."
      }
     ],
     "other": "juice не посчитать, и он есть — нужно a little.",
     "retry": {
      "q": "Add ___ honey to your tea. It tastes better.",
      "answers": [
       "a little"
      ],
      "why": "Добавить немного мёда: *a little honey*.",
      "wrong": [
       {
        "a": [
         "little"
        ],
        "why": "little без a — «мало, почти нет». Тут «добавь немного»: *a little*."
       },
       {
        "a": [
         "a few",
         "few"
        ],
        "why": "honey не посчитать: *a little*."
       }
      ],
      "other": "honey не посчитать — нужно a little."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Вечер в лагере",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "С a — «немного, хватает». Без a — «мало, почти нет». После very — без a. few — можно посчитать, little — нельзя.",
   "items": [
    {
     "names": [
      "Ben",
      "Lucy"
     ],
     "scene": "Бен и Люси в лагере после долгого дня в горах.",
     "lines": [
      {
       "who": 0,
       "t": "I'm so hungry! Is there any bread?"
      },
      {
       "who": 1,
       "t": "There's very ___ bread, I'm afraid. We need to buy more.",
       "opts": [
        {
         "t": "little",
         "ok": true,
         "why": "Хлеба почти нет, нужно купить: *very little bread*."
        },
        {
         "t": "few",
         "why": "bread не посчитать — few нельзя: *very little*."
        },
        {
         "t": "a little",
         "why": "После very — без a: *very little*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. But we've got ___ apples. We can eat those.",
       "opts": [
        {
         "t": "a few",
         "ok": true,
         "why": "Яблоки есть, их можно съесть: *a few apples*."
        },
        {
         "t": "few",
         "why": "few без a — «почти нет». А яблоки есть и их можно съесть: *a few*."
        },
        {
         "t": "a little",
         "why": "apples можно посчитать: *a few*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Good idea. But we've got ___ water — only half a bottle!",
       "opts": [
        {
         "t": "little",
         "ok": true,
         "why": "Полбутылки на двоих — это мало: *little water*."
        },
        {
         "t": "a little",
         "why": "a little — «немного, хватает». А полбутылки на двоих мало: *little*."
        },
        {
         "t": "few",
         "why": "water не посчитать: *little*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Don't worry. There's a river near here, and ___ people know about it, so the water is clean.",
       "opts": [
        {
         "t": "few",
         "ok": true,
         "why": "Мало кто знает, поэтому вода чистая: *few people*."
        },
        {
         "t": "a few",
         "why": "a few — «несколько, есть». А смысл «почти никто не знает»: *few*."
        },
        {
         "t": "little",
         "why": "people можно посчитать: *few*."
        }
       ]
      }
     ],
     "why": "very little bread и little water — мало, почти нет; a few apples — есть, хватает; few people — мало кто.",
     "retry": {
      "names": [
       "Kate",
       "Max"
      ],
      "scene": "Кейт и Макс планируют поездку в горы на выходные.",
      "lines": [
       {
        "who": 0,
        "t": "Let's go to the mountains this weekend! I've got ___ free days.",
        "opts": [
         {
          "t": "a few",
          "ok": true,
          "why": "Свободные дни есть: *a few free days*."
         },
         {
          "t": "few",
          "why": "few без a — «почти нет». А Кейт зовёт в поездку — дни есть: *a few*."
         },
         {
          "t": "a little",
          "why": "days можно посчитать: *a few*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Good idea! But very ___ buses go there in winter.",
        "opts": [
         {
          "t": "few",
          "ok": true,
          "why": "Автобусов очень мало: *very few buses*."
         },
         {
          "t": "little",
          "why": "buses можно посчитать: *very few*."
         },
         {
          "t": "a few",
          "why": "После very — без a: *very few*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Then let's go by car. My dad has ___ time on Saturday. He can take us.",
        "opts": [
         {
          "t": "a little",
          "ok": true,
          "why": "Время у папы есть, он отвезёт: *a little time*."
         },
         {
          "t": "little",
          "why": "little без a — «почти нет». А папа может отвезти — время есть: *a little*."
         },
         {
          "t": "a few",
          "why": "time не посчитать: *a little*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Great! I'll pack ___ sandwiches for the journey.",
        "opts": [
         {
          "t": "a few",
          "ok": true,
          "why": "Взять несколько бутербродов: *a few sandwiches*."
         },
         {
          "t": "few",
          "why": "few без a — «почти нет». Тут «возьму несколько»: *a few*."
         },
         {
          "t": "a little",
          "why": "sandwiches можно посчитать: *a few*."
         }
        ]
       }
      ],
      "why": "a few free days, a little time, a few sandwiches — есть, хватает; very few buses — очень мало."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение так, как сказано в задании. Смысл не меняется.",
   "hint": "very few — с тем, что можно посчитать; very little — с тем, что нельзя. Без a. Хватает — a few / a little, почти нет — few / little.",
   "items": [
    {
     "src": "There isn't much time.",
     "task": "Используй *very little*.",
     "answers": [
      "There is very little time.",
      "There's very little time."
     ],
     "why": "«Мало времени» = *very little time*: time не посчитать.",
     "wrong": [
      {
       "a": [
        "There is very few time.",
        "There's very few time."
       ],
       "why": "time не посчитать — нужно *little*, а не few."
      },
      {
       "a": [
        "There is a very little time.",
        "There's a very little time."
       ],
       "why": "Перед very little — без a: There's very little time."
      }
     ],
     "other": "Схема: There's very little time.",
     "retry": {
      "src": "We haven't got much money.",
      "task": "Используй *very little*.",
      "answers": [
       "We've got very little money.",
       "We have got very little money.",
       "We have very little money."
      ],
      "why": "«Мало денег» = *very little money*: money не посчитать.",
      "wrong": [
       {
        "a": [
         "We've got very few money.",
         "We have got very few money.",
         "We have very few money."
        ],
        "why": "money не посчитать — нужно *little*, а не few."
       },
       {
        "a": [
         "We've got a very little money.",
         "We have got a very little money.",
         "We have a very little money."
        ],
        "why": "Перед very little — без a."
       }
      ],
      "other": "Схема: We've got very little money."
     }
    },
    {
     "src": "There aren't many shops in the village.",
     "task": "Используй *very few*.",
     "answers": [
      "There are very few shops in the village."
     ],
     "why": "«Мало магазинов» = *very few shops*: магазины можно посчитать.",
     "wrong": [
      {
       "a": [
        "There are very little shops in the village."
       ],
       "why": "shops можно посчитать — нужно *few*, а не little."
      },
      {
       "a": [
        "There are a very few shops in the village."
       ],
       "why": "Перед very few — без a."
      }
     ],
     "other": "Схема: There are very few shops in the village.",
     "retry": {
      "src": "Not many people came to the meeting.",
      "task": "Используй *very few*.",
      "answers": [
       "Very few people came to the meeting."
      ],
      "why": "«Мало людей» = *very few people*: people — мн. ч.",
      "wrong": [
       {
        "a": [
         "Very little people came to the meeting."
        ],
        "why": "people — мн. ч. — нужно *few*, а не little."
       },
       {
        "a": [
         "A very few people came to the meeting."
        ],
        "why": "Перед very few — без a."
       }
      ],
      "other": "Схема: Very few people came to the meeting."
     }
    },
    {
     "src": "I have some friends here, so I'm not lonely.",
     "task": "Замени *some* на *few* или *a few*.",
     "answers": [
      "I have a few friends here, so I'm not lonely.",
      "I have a few friends here, so I am not lonely."
     ],
     "why": "Друзья есть, и не одиноко — «немного, хватает»: *a few friends*.",
     "wrong": [
      {
       "a": [
        "I have few friends here, so I'm not lonely.",
        "I have few friends here, so I am not lonely."
       ],
       "why": "few без a — «почти нет». Но мне не одиноко — значит, друзья есть: *a few*."
      }
     ],
     "other": "Схема: I have a few friends here, so I'm not lonely.",
     "retry": {
      "src": "We've got some water, so we're fine.",
      "task": "Замени *some* на *little* или *a little*.",
      "answers": [
       "We've got a little water, so we're fine.",
       "We have got a little water, so we are fine.",
       "We've got a little water, so we are fine."
      ],
      "why": "Вода есть, и всё в порядке — «немного, хватает»: *a little water*.",
      "wrong": [
       {
        "a": [
         "We've got little water, so we're fine.",
         "We've got little water, so we are fine."
        ],
        "why": "little без a — «почти нет». Но всё в порядке — значит, вода есть: *a little*."
       }
      ],
      "other": "Схема: We've got a little water, so we're fine."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где «мало»?",
   "say": "Нажми на нужные слова.",
   "hint": "«Мало, почти нет» — few / little без a (и very few, very little). С a — «немного, хватает».",
   "items": [
    {
     "task": "Нажми на все few и little, которые значат «мало, почти нет».",
     "text": "Our village is small and quiet. Few tourists come here, and there is very little traffic. But I have a few good friends, and we always find a little time for football.",
     "ok": [
      6,
      14
     ],
     "notes": {
      "20": "*a few* good friends — с a: друзья есть, хватает.",
      "28": "*a little* time — с a: время есть, немного."
     },
     "why": "«Мало»: *Few* tourists, very *little* traffic. С a — a few friends, a little time — «есть, хватает».",
     "retry": {
      "task": "Нажми на все few и little, которые значат «мало, почти нет».",
      "text": "The island is beautiful, but very few people live there. There is little fresh water, so life is hard. Luckily, a few boats come every week, and they bring a little food.",
      "ok": [
       6,
       12
      ],
      "notes": {
       "21": "*a few* boats — с a: лодки приходят, несколько.",
       "30": "*a little* food — с a: еду привозят, немного."
      },
      "why": "«Мало»: very *few* people, *little* fresh water. С a — a few boats, a little food — «есть, хватает»."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верный ли перевод?",
   "hint": "a few / a little — «несколько, немного (есть)». few / little без a — «мало». very few / very little — «очень мало».",
   "items": [
    {
     "q": "Верно ли переведено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Few people came. — Пришло несколько человек.",
       "ok": false,
       "why": "Few без a — «мало»: *Пришло мало людей*.",
       "brief": "Few — мало."
      },
      {
       "s": "We've got a little time. — У нас есть немного времени.",
       "ok": true,
       "why": "Всё верно: a little — «немного, есть».",
       "brief": "a little — немного."
      },
      {
       "s": "There's very little water. — Воды очень мало.",
       "ok": true,
       "why": "Всё верно: very little — «очень мало».",
       "brief": "very little — очень мало."
      },
      {
       "s": "I've got a few coins. — У меня мало монет.",
       "ok": false,
       "why": "a few — «несколько, есть»: *У меня есть несколько монет*.",
       "brief": "a few — несколько."
      },
      {
       "s": "Very few students know the answer. — Очень мало учеников знают ответ.",
       "ok": true,
       "why": "Всё верно: very few — «очень мало».",
       "brief": "very few — очень мало."
      }
     ],
     "why": "a few / a little — «несколько, немного (есть)»; few / little — «мало»; very few / very little — «очень мало».",
     "retry": {
      "q": "Верно ли переведено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Little snow fell this winter. — Этой зимой выпало мало снега.",
        "ok": true,
        "why": "Всё верно: little без a — «мало».",
        "brief": "little — мало."
       },
       {
        "s": "A few friends helped me. — Мне помогли несколько друзей.",
        "ok": true,
        "why": "Всё верно: a few — «несколько».",
        "brief": "a few — несколько."
       },
       {
        "s": "We have little food. — У нас есть немного еды, нам хватит.",
        "ok": false,
        "why": "little без a — «мало, почти нет»: *У нас мало еды*.",
        "brief": "little — мало."
       },
       {
        "s": "There are very few buses at night. — Ночью ходит очень мало автобусов.",
        "ok": true,
        "why": "Всё верно: very few — «очень мало».",
        "brief": "very few — очень мало."
       },
       {
        "s": "She has a little money. — У неё совсем нет денег.",
        "ok": false,
        "why": "a little — «немного, но есть»: *У неё есть немного денег*.",
        "brief": "a little — немного есть."
       }
      ],
      "why": "a few / a little — «несколько, немного (есть)»; few / little — «мало»; very few / very little — «очень мало»."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и выбери правильный вариант.",
   "hint": "few — с тем, что можно посчитать, little — с тем, что нельзя. Хватает — с a, почти нет — без a.",
   "items": [
    {
     "s": "There are very little hotels on the island.",
     "bad": 3,
     "fix": [
      "few"
     ],
     "opts": [
      "few",
      "a few",
      "a little"
     ],
     "why": "hotels можно посчитать: very *few* hotels.",
     "wrong": [
      {
       "a": [
        "a few"
       ],
       "why": "После very — без a: very few."
      },
      {
       "a": [
        "a little"
       ],
       "why": "hotels можно посчитать, и после very — без a: very few."
      }
     ],
     "pick": {
      "2": "*very* — верно: «очень мало». Ошибка в следующем слове."
     },
     "retry": {
      "s": "We saw very little birds in the forest.",
      "bad": 3,
      "fix": [
       "few"
      ],
      "opts": [
       "few",
       "a few",
       "a little"
      ],
      "why": "birds можно посчитать: very *few* birds.",
      "wrong": [
       {
        "a": [
         "a few"
        ],
        "why": "После very — без a: very few."
       },
       {
        "a": [
         "a little"
        ],
        "why": "birds можно посчитать, и после very — без a: very few."
       }
      ],
      "pick": {
       "2": "*very* — верно: «очень мало». Ошибка в следующем слове."
      }
     }
    },
    {
     "s": "Don't worry, I have little money. I can pay for both of us.",
     "bad": 4,
     "fix": [
      "a little"
     ],
     "opts": [
      "a little",
      "few",
      "a few"
     ],
     "why": "Я могу заплатить за двоих — деньги есть, хватает: *a little* money.",
     "wrong": [
      {
       "a": [
        "few"
       ],
       "why": "money не посчитать, и деньги есть: a little."
      },
      {
       "a": [
        "a few"
       ],
       "why": "money не посчитать: a little."
      }
     ],
     "pick": {
      "5": "*money* — верно. Ошибка перед ним: деньги есть, значит a little."
     },
     "retry": {
      "s": "We're lucky. We have few sandwiches for lunch.",
      "bad": 4,
      "fix": [
       "a few"
      ],
      "opts": [
       "a few",
       "little",
       "a little"
      ],
      "why": "Нам повезло — бутерброды есть: *a few* sandwiches.",
      "wrong": [
       {
        "a": [
         "little"
        ],
        "why": "sandwiches можно посчитать, и они есть: a few."
       },
       {
        "a": [
         "a little"
        ],
        "why": "sandwiches можно посчитать: a few."
       }
      ],
      "pick": {
       "5": "*sandwiches* — верно. Ошибка перед ним: бутерброды есть, значит a few."
      }
     }
    },
    {
     "s": "Very few water is left in the bottle.",
     "bad": 1,
     "fix": [
      "little"
     ],
     "opts": [
      "little",
      "a little",
      "many"
     ],
     "why": "water не посчитать: very *little* water.",
     "wrong": [
      {
       "a": [
        "a little"
       ],
       "why": "После very — без a: very little."
      },
      {
       "a": [
        "many"
       ],
       "why": "water не посчитать, и тут смысл «очень мало»: very little."
      }
     ],
     "pick": {
      "0": "*Very* — верно: «очень мало». Ошибка в следующем слове."
     },
     "retry": {
      "s": "We have very few time before the train.",
      "bad": 3,
      "fix": [
       "little"
      ],
      "opts": [
       "little",
       "a little",
       "many"
      ],
      "why": "time не посчитать: very *little* time.",
      "wrong": [
       {
        "a": [
         "a little"
        ],
        "why": "После very — без a: very little."
       },
       {
        "a": [
         "many"
        ],
        "why": "time не посчитать, и тут смысл «очень мало»: very little."
       }
      ],
      "pick": {
       "2": "*very* — верно: «очень мало». Ошибка в следующем слове."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "С a — «немного, хватает». Без a (и с very) — «мало, почти нет».",
   "items": [
    {
     "q": "Четыре фразы значат «немного, есть», одна — «мало, почти нет». Найди её.",
     "cards": [
      {
       "t": "a few friends",
       "why": "С a — друзья есть, несколько."
      },
      {
       "t": "a little time",
       "why": "С a — время есть, немного."
      },
      {
       "t": "very little water",
       "ok": true,
       "why": "very little — «очень мало», воды почти нет."
      },
      {
       "t": "a few coins",
       "why": "С a — монеты есть, несколько."
      },
      {
       "t": "a little help",
       "why": "С a — помощь есть, немного."
      }
     ],
     "why": "very little water — «очень мало». Остальные с a — «немного, есть».",
     "retry": {
      "q": "Четыре фразы значат «мало, почти нет», одна — «немного, есть». Найди её.",
      "cards": [
       {
        "t": "few people",
        "why": "Без a — «мало людей»."
       },
       {
        "t": "very few tourists",
        "why": "very few — «очень мало туристов»."
       },
       {
        "t": "little hope",
        "why": "Без a — «мало надежды»."
       },
       {
        "t": "a little money",
        "ok": true,
        "why": "С a — деньги есть, немного."
       },
       {
        "t": "very little rain",
        "why": "very little — «очень мало дождя»."
       }
      ],
      "why": "a little money — «немного, есть». Остальные без a — «мало, почти нет»."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и конец",
   "say": "Смысл подскажет: хватает или почти нет?",
   "hint": "С a — «есть немного», и это хорошо. Без a — «мало», и это плохо.",
   "items": [
    {
     "pairs": [
      {
       "l": "I've got a few friends in this town,",
       "r": "so I'm never bored.",
       "why": "a few — друзья есть, поэтому не скучно."
      },
      {
       "l": "I've got few friends in this town,",
       "r": "so I often feel lonely.",
       "why": "few — друзей мало, поэтому одиноко."
      },
      {
       "l": "There's a little milk,",
       "r": "so we can make pancakes.",
       "why": "a little — молоко есть, хватит на блины."
      },
      {
       "l": "There's little milk,",
       "r": "so we can't make pancakes.",
       "why": "little — молока почти нет, блинов не будет."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "We have a little time,",
        "r": "so let's go for a walk.",
        "why": "a little — время есть, можно погулять."
       },
       {
        "l": "We have little time,",
        "r": "so let's hurry.",
        "why": "little — времени мало, надо спешить."
       },
       {
        "l": "A few people came to the party,",
        "r": "and we had a great time.",
        "why": "A few — гости были, было весело."
       },
       {
        "l": "Few people came to the party,",
        "r": "and it was quite boring.",
        "why": "Few — почти никто не пришёл, было скучно."
       }
      ]
     }
    }
   ]
  }
 ]
};
