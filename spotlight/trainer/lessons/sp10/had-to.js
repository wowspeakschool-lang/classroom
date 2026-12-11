/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-had-to",
 "grade": 10,
 "group": "10+",
 "module": "Module 4 · Earth Alert!",
 "topic": "have to",
 "title": "had to, didn't have to, have got to",
 "memo": {
  "rule": "Пришлось что-то сделать в прошлом — {o:had to}. Не нужно было — {r:didn't have to}. А {b:have / has got to} — это то же, что have to: «нужно» сейчас.",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "Нужно\n(сейчас)",
     "{b:have / has got to} + V\n= have / has to + V",
     "I{b:'ve got to} *finish* my eco project.\nМне нужно закончить эко-проект."
    ],
    [
     "Пришлось\n(в прошлом)",
     "{o:had to} + V\n(для всех: I, she, they)",
     "People {o:had to} *leave* their homes.\nЛюдям пришлось покинуть свои дома."
    ],
    [
     "Не нужно\nбыло",
     "{r:didn't have to} + V",
     "We {r:didn't have to} *buy* water.\nНам не нужно было покупать воду."
    ]
   ]
  },
  "tables": [
   {
    "title": "Сейчас → в прошлом: всегда had to",
    "head": [
     "Сейчас",
     "В прошлом"
    ],
    "rows": [
     [
      "We {b:must} *save* water.\nМы должны беречь воду.",
      "We {o:had to} *save* water.\nНам пришлось беречь воду."
     ],
     [
      "He {b:has to} *take* the bus.\nЕму приходится ездить на автобусе.",
      "He {o:had to} *take* the bus.\nЕму пришлось ехать на автобусе."
     ],
     [
      "She{b:'s got to} *go*.\nЕй нужно идти.",
      "She {o:had to} *go*.\nЕй пришлось уйти."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Yesterday we must walk home.",
    "good": "Yesterday we had to walk home.",
    "why": "У must нет прошедшего — говорим *had to*."
   },
   {
    "bad": "We didn't had to pay.",
    "good": "We didn't have to pay.",
    "why": "После didn't — *have*, а не had."
   },
   {
    "bad": "She has got recycle the bottles.",
    "good": "She has got to recycle the bottles.",
    "why": "После got обязательно *to*."
   }
  ],
  "remember": "О прошлом — всегда {o:had to}: и вместо must, и вместо have to, и вместо have got to. Не нужно было — {r:didn't have to}: после didn't — *have*.",
  "note": "Короткие формы: I've got to, she's got to. Have got to говорят только о настоящем и будущем. Didn't have to — «не нужно было»; сделали всё-таки или нет — из этих слов не ясно.",
  "examples": [
   {
    "en": "The river was polluted, so the villagers had to buy bottled water.",
    "ru": "Река была загрязнена, поэтому жителям деревни пришлось покупать воду в бутылках."
   },
   {
    "en": "The bus was free, so we didn't have to pay.",
    "ru": "Автобус был бесплатный, так что платить нам не пришлось."
   },
   {
    "en": "I've got to write a report on global warming.",
    "ru": "Мне нужно написать доклад о глобальном потеплении."
   },
   {
    "en": "Tom has got to take the old batteries to the recycling centre.",
    "ru": "Тому нужно отнести старые батарейки в пункт переработки."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Пришлось в прошлом — *had to*. Не нужно было — *didn't have to*. Нужно сейчас — *have / has got to*.",
   "items": [
    {
     "q": "Last year the river was so dirty that the villagers ___ buy bottled water.",
     "opts": [
      {
       "t": "had to",
       "ok": true,
       "why": "Это было в прошлом (*was*): «пришлось покупать» — *had to*."
      },
      {
       "t": "must",
       "why": "У must нет прошедшего времени. О прошлом говорят *had to*."
      },
      {
       "t": "have to",
       "why": "*have to* — о настоящем. А речь о прошлом году: *had to*."
      }
     ],
     "retry": {
      "q": "During the forest fire, hundreds of animals ___ leave their homes.",
      "opts": [
       {
        "t": "had to",
        "ok": true,
        "why": "Пожар был в прошлом: «пришлось покинуть» — *had to*."
       },
       {
        "t": "must",
        "why": "У must нет прошедшего времени. О прошлом говорят *had to*."
       },
       {
        "t": "have to",
        "why": "*have to* — о настоящем. А пожар уже был: *had to*."
       }
      ]
     }
    },
    {
     "q": "There was a free bus to the eco festival, so we ___ take a taxi.",
     "opts": [
      {
       "t": "didn't have to",
       "ok": true,
       "why": "Автобус бесплатный — такси «не нужно было» брать: *didn't have to*."
      },
      {
       "t": "didn't had to",
       "why": "После didn't глагол в начальной форме: *didn't have to*, а не had."
      },
      {
       "t": "hadn't to",
       "why": "Так не говорят. «Не нужно было» — *didn't have to*."
      }
     ],
     "retry": {
      "q": "My aunt gave me her old bike, so I ___ buy a new one.",
      "opts": [
       {
        "t": "didn't have to",
        "ok": true,
        "why": "Велосипед подарили — покупать «не нужно было»: *didn't have to*."
       },
       {
        "t": "didn't had to",
        "why": "После didn't глагол в начальной форме: *didn't have to*, а не had."
       },
       {
        "t": "hadn't to",
        "why": "Так не говорят. «Не нужно было» — *didn't have to*."
       }
      ]
     }
    },
    {
     "q": "I can't come to the cinema tonight. I ___ finish my report on global warming.",
     "opts": [
      {
       "t": "have got to",
       "ok": true,
       "why": "Речь о сегодняшнем вечере: «мне нужно закончить» — *have got to* (= have to)."
      },
      {
       "t": "had to",
       "why": "*had to* — о прошлом. А доклад надо закончить сегодня: *have got to*."
      },
      {
       "t": "have got",
       "why": "Без *to* нельзя: have got *to* finish."
      }
     ],
     "retry": {
      "q": "Sorry, I can't talk now. I ___ help Dad sort the rubbish for recycling.",
      "opts": [
       {
        "t": "have got to",
        "ok": true,
        "why": "Речь о том, что нужно сейчас: *have got to* (= have to)."
       },
       {
        "t": "had to",
        "why": "*had to* — о прошлом. А помогать папе нужно сейчас: *have got to*."
       },
       {
        "t": "have got",
        "why": "Без *to* нельзя: have got *to* help."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Сейчас или в прошлом?",
   "say": "Разложи предложения по столбикам.",
   "hint": "*have / has (got) to* — нужно сейчас. *had to* — пришлось. *didn't have to* — не нужно было.",
   "items": [
    {
     "cols": [
      "Нужно сейчас",
      "Пришлось (в прошлом)",
      "Не нужно было"
     ],
     "cards": [
      {
       "t": "We've got to save energy.",
       "c": 0,
       "why": "*'ve got to* = have to — нужно сейчас."
      },
      {
       "t": "She has to walk to school.",
       "c": 0,
       "why": "*has to* — нужно сейчас (так у неё заведено)."
      },
      {
       "t": "They had to close the factory.",
       "c": 1,
       "why": "*had to* — пришлось в прошлом."
      },
      {
       "t": "He had to pay a fine for dropping litter.",
       "c": 1,
       "why": "*had to* — пришлось заплатить штраф."
      },
      {
       "t": "We didn't have to use the car.",
       "c": 2,
       "why": "*didn't have to* — не нужно было."
      },
      {
       "t": "I didn't have to wait for the bus.",
       "c": 2,
       "why": "*didn't have to* — ждать не нужно было."
      }
     ],
     "why": "have / has (got) to — сейчас; had to — пришлось в прошлом; didn't have to — не нужно было.",
     "retry": {
      "cols": [
       "Нужно сейчас",
       "Пришлось (в прошлом)",
       "Не нужно было"
      ],
      "cards": [
       {
        "t": "Tom has got to recycle his old phone.",
        "c": 0,
        "why": "*has got to* = has to — нужно сейчас."
       },
       {
        "t": "I've got to take out the rubbish.",
        "c": 0,
        "why": "*'ve got to* — нужно сейчас."
       },
       {
        "t": "The town had to plant new trees.",
        "c": 1,
        "why": "*had to* — пришлось в прошлом."
       },
       {
        "t": "We had to wear masks because of the smog.",
        "c": 1,
        "why": "*had to* — пришлось носить маски."
       },
       {
        "t": "She didn't have to buy a new bike.",
        "c": 2,
        "why": "*didn't have to* — покупать не нужно было."
       },
       {
        "t": "They didn't have to cut down the old tree.",
        "c": 2,
        "why": "*didn't have to* — рубить не нужно было."
       }
      ],
      "why": "have / has (got) to — сейчас; had to — пришлось в прошлом; didn't have to — не нужно было."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши нужную форму",
   "say": "В скобках подсказка, что надо сказать. Сокращения (didn't, 've, 's) тоже засчитаем.",
   "hint": "Пришлось — *had to*. Не нужно было — *didn't have to* (после didn't — have). Нужно сейчас — *have / has got to*.",
   "items": [
    {
     "q": "The storm destroyed the bridge, so we ___ (пришлось) go the long way round.",
     "answers": [
      "had to"
     ],
     "why": "О прошлом «пришлось» — *had to*.",
     "wrong": [
      {
       "a": [
        "must"
       ],
       "why": "У must нет прошедшего. О прошлом — *had to*."
      },
      {
       "a": [
        "have to",
        "has to"
       ],
       "why": "*have / has to* — о настоящем. Мост разрушило в прошлом: *had to*."
      },
      {
       "a": [
        "had got to"
       ],
       "why": "В прошлом got не нужен — просто *had to*."
      }
     ],
     "other": "Нужно had to.",
     "retry": {
      "q": "The lake was polluted, so the children ___ (пришлось) swim in the pool instead.",
      "answers": [
       "had to"
      ],
      "why": "О прошлом «пришлось» — *had to*.",
      "wrong": [
       {
        "a": [
         "must"
        ],
        "why": "У must нет прошедшего. О прошлом — *had to*."
       },
       {
        "a": [
         "have to",
         "has to"
        ],
        "why": "*have / has to* — о настоящем. Озеро было грязным в прошлом: *had to*."
       },
       {
        "a": [
         "had got to"
        ],
        "why": "В прошлом got не нужен — просто *had to*."
       }
      ],
      "other": "Нужно had to."
     }
    },
    {
     "q": "It rained all night, so I ___ (не нужно было) water the garden in the morning.",
     "answers": [
      "didn't have to",
      "did not have to",
      "didn't need to",
      "did not need to"
     ],
     "why": "«Не нужно было» — *didn't have to*.",
     "wrong": [
      {
       "a": [
        "didn't had to",
        "did not had to"
       ],
       "why": "После didn't — начальная форма: *have*, а не had."
      },
      {
       "a": [
        "hadn't to",
        "had not to"
       ],
       "why": "Так не говорят. Нужно *didn't have to*."
      },
      {
       "a": [
        "don't have to",
        "do not have to"
       ],
       "why": "*don't have to* — о настоящем. Дождь был ночью: *didn't have to*."
      }
     ],
     "other": "Нужно didn't have to.",
     "retry": {
      "q": "The museum was free, so we ___ (не нужно было) buy tickets.",
      "answers": [
       "didn't have to",
       "did not have to",
       "didn't need to",
       "did not need to"
      ],
      "why": "«Не нужно было» — *didn't have to*.",
      "wrong": [
       {
        "a": [
         "didn't had to",
         "did not had to"
        ],
        "why": "После didn't — начальная форма: *have*, а не had."
       },
       {
        "a": [
         "hadn't to",
         "had not to"
        ],
        "why": "Так не говорят. Нужно *didn't have to*."
       },
       {
        "a": [
         "don't have to",
         "do not have to"
        ],
        "why": "*don't have to* — о настоящем. Музей был бесплатным в прошлом: *didn't have to*."
       }
      ],
      "other": "Нужно didn't have to."
     }
    },
    {
     "q": "Hurry up! We ___ (нужно, с got) be at the station at five.",
     "answers": [
      "have got to",
      "'ve got to"
     ],
     "why": "Нужно сейчас, с got: *have got to* (с we — have).",
     "wrong": [
      {
       "a": [
        "has got to",
        "'s got to"
       ],
       "why": "С we — *have*: we have got to."
      },
      {
       "a": [
        "have got",
        "'ve got"
       ],
       "why": "Без *to* нельзя: have got *to* be."
      },
      {
       "a": [
        "had to"
       ],
       "why": "*had to* — о прошлом. А на вокзал нужно сейчас: *have got to*."
      }
     ],
     "other": "Нужно have got to.",
     "retry": {
      "q": "Emma ___ (нужно, с got) give a talk about endangered animals tomorrow.",
      "answers": [
       "has got to",
       "'s got to"
      ],
      "why": "Нужно (завтра), с got: *has got to* (с she — has).",
      "wrong": [
       {
        "a": [
         "have got to",
         "'ve got to"
        ],
        "why": "Emma = she, поэтому *has*: has got to."
       },
       {
        "a": [
         "has got",
         "'s got"
        ],
        "why": "Без *to* нельзя: has got *to* give."
       },
       {
        "a": [
         "had to"
        ],
        "why": "*had to* — о прошлом. А доклад завтра: *has got to*."
       }
      ],
      "other": "Нужно has got to."
     }
    },
    {
     "q": "When my grandad was young, he ___ (приходилось) walk five kilometres to school.",
     "answers": [
      "had to"
     ],
     "why": "О прошлом — *had to*: «ему приходилось ходить».",
     "wrong": [
      {
       "a": [
        "must"
       ],
       "why": "У must нет прошедшего. О прошлом — *had to*."
      },
      {
       "a": [
        "have to",
        "has to"
       ],
       "why": "*has to* — о настоящем. Дедушка был молодым давно: *had to*."
      },
      {
       "a": [
        "had got to"
       ],
       "why": "В прошлом got не нужен — просто *had to*."
      }
     ],
     "other": "Нужно had to.",
     "retry": {
      "q": "Two hundred years ago, people ___ (приходилось) wash their clothes by hand.",
      "answers": [
       "had to"
      ],
      "why": "О прошлом — *had to*: «людям приходилось стирать».",
      "wrong": [
       {
        "a": [
         "must"
        ],
        "why": "У must нет прошедшего. О прошлом — *had to*."
       },
       {
        "a": [
         "have to",
         "has to"
        ],
        "why": "*have to* — о настоящем. Речь о прошлом: *had to*."
       },
       {
        "a": [
         "had got to"
        ],
        "why": "В прошлом got не нужен — просто *had to*."
       }
      ],
      "other": "Нужно had to."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "День чистого парка",
   "hint": "Пришлось — *had to*. Не нужно было — *didn't have to*. Нужно сейчас — *have got to*.",
   "items": [
    {
     "names": [
      "Liam",
      "Grace"
     ],
     "scene": "Лиам рассказывает Грейс, как он вчера убирал парк вместе с волонтёрами.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Grace! Sorry I didn't call you yesterday. I was at the Clean Park Day."
      },
      {
       "who": 1,
       "t": "Oh, how was it?"
      },
      {
       "who": 0,
       "t": "Tiring! We ___ collect rubbish for five hours.",
       "opts": [
        {
         "t": "had to",
         "ok": true,
         "why": "Это было вчера: «пришлось собирать» — *had to*."
        },
        {
         "t": "must",
         "why": "У must нет прошедшего. О вчерашнем дне — *had to*."
        },
        {
         "t": "have to",
         "why": "*have to* — о настоящем. А уборка была вчера: *had to*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Five hours! Did you take your own gloves?"
      },
      {
       "who": 0,
       "t": "No, I ___ take anything. The organisers gave us everything.",
       "opts": [
        {
         "t": "didn't have to",
         "ok": true,
         "why": "Всё выдали — брать «не нужно было»: *didn't have to*."
        },
        {
         "t": "didn't had to",
         "why": "После didn't — *have*, а не had."
        },
        {
         "t": "hadn't to",
         "why": "Так не говорят. «Не нужно было» — *didn't have to*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Lucky you! Are you free this afternoon?"
      },
      {
       "who": 0,
       "t": "Sorry, I'm not. I ___ write about the day for the school website.",
       "opts": [
        {
         "t": "have got to",
         "ok": true,
         "why": "Написать нужно сейчас, сегодня: *have got to*."
        },
        {
         "t": "had to",
         "why": "*had to* — о прошлом. А статью ещё надо написать: *have got to*."
        },
        {
         "t": "have got",
         "why": "Без *to* нельзя: have got *to* write."
        }
       ]
      }
     ],
     "why": "had to — пришлось (в прошлом); didn't have to — не нужно было; have got to — нужно сейчас.",
     "retry": {
      "names": [
       "Mia",
       "Jack"
      ],
      "scene": "Мия рассказывает Джеку об экскурсии класса на завод по переработке мусора.",
      "lines": [
       {
        "who": 1,
        "t": "How was the trip to the recycling plant, Mia?"
       },
       {
        "who": 0,
        "t": "Really interesting! But we ___ wear helmets all the time.",
        "opts": [
         {
          "t": "had to",
          "ok": true,
          "why": "Экскурсия уже прошла: «пришлось носить» — *had to*."
         },
         {
          "t": "must",
          "why": "У must нет прошедшего. О прошлом — *had to*."
         },
         {
          "t": "have to",
          "why": "*have to* — о настоящем. А экскурсия уже была: *had to*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Was the trip expensive?"
       },
       {
        "who": 0,
        "t": "No, we ___ pay anything. The school paid for the bus.",
        "opts": [
         {
          "t": "didn't have to",
          "ok": true,
          "why": "Платила школа — «не нужно было» платить: *didn't have to*."
         },
         {
          "t": "didn't had to",
          "why": "После didn't — *have*, а не had."
         },
         {
          "t": "hadn't to",
          "why": "Так не говорят. «Не нужно было» — *didn't have to*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Cool! Do you want to play tennis now?"
       },
       {
        "who": 0,
        "t": "I can't. I ___ finish my project about the trip.",
        "opts": [
         {
          "t": "have got to",
          "ok": true,
          "why": "Закончить проект нужно сейчас: *have got to*."
         },
         {
          "t": "had to",
          "why": "*had to* — о прошлом. А проект ещё не готов: *have got to*."
         },
         {
          "t": "have got",
          "why": "Без *to* нельзя: have got *to* finish."
         }
        ]
       }
      ],
      "why": "had to — пришлось (в прошлом); didn't have to — не нужно было; have got to — нужно сейчас."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи о прошлом",
   "say": "Перепиши предложение так, как сказано в задании. Сокращения (didn't, I've) тоже засчитаем.",
   "hint": "must, have to, have got to в прошлом — *had to*. don't / doesn't have to в прошлом — *didn't have to*.",
   "items": [
    {
     "src": "We have to switch off the lights for Earth Hour.",
     "task": "Начни так: Last Saturday we …",
     "answers": [
      "Last Saturday we had to switch off the lights for Earth Hour."
     ],
     "why": "О прошлом have to становится *had to*.",
     "wrong": [
      {
       "a": [
        "Last Saturday we have to switch off the lights for Earth Hour."
       ],
       "why": "*have to* — о настоящем. Last Saturday — прошлое: *had to*."
      },
      {
       "a": [
        "Last Saturday we had to switched off the lights for Earth Hour."
       ],
       "why": "Прошедшее показывает только had. После *had to* глагол в начальной форме: switch."
      },
      {
       "a": [
        "Last Saturday we must switch off the lights for Earth Hour."
       ],
       "why": "У must нет прошедшего: *had to*."
      }
     ],
     "other": "Нужно: Last Saturday we had to switch off …",
     "retry": {
      "src": "Tom has to take the bus to school.",
      "task": "Начни так: Last week Tom …",
      "answers": [
       "Last week Tom had to take the bus to school."
      ],
      "why": "О прошлом has to становится *had to*.",
      "wrong": [
       {
        "a": [
         "Last week Tom has to take the bus to school."
        ],
        "why": "*has to* — о настоящем. Last week — прошлое: *had to*."
       },
       {
        "a": [
         "Last week Tom had to took the bus to school."
        ],
        "why": "Прошедшее показывает только had. После *had to* глагол в начальной форме: take."
       },
       {
        "a": [
         "Last week Tom must take the bus to school."
        ],
        "why": "У must нет прошедшего: *had to*."
       }
      ],
      "other": "Нужно: Last week Tom had to take …"
     }
    },
    {
     "src": "I don't have to get up early on Sunday.",
     "task": "Начни так: Last Sunday I …",
     "answers": [
      "Last Sunday I didn't have to get up early.",
      "Last Sunday I did not have to get up early."
     ],
     "why": "О прошлом don't have to становится *didn't have to*.",
     "wrong": [
      {
       "a": [
        "Last Sunday I didn't had to get up early.",
        "Last Sunday I did not had to get up early."
       ],
       "why": "После didn't — *have*, а не had."
      },
      {
       "a": [
        "Last Sunday I hadn't to get up early.",
        "Last Sunday I had not to get up early."
       ],
       "why": "Так не говорят. Нужно *didn't have to*."
      },
      {
       "a": [
        "Last Sunday I don't have to get up early.",
        "Last Sunday I do not have to get up early."
       ],
       "why": "*don't have to* — о настоящем. Нужно *didn't have to*."
      }
     ],
     "other": "Нужно: Last Sunday I didn't have to get up early.",
     "retry": {
      "src": "Ann doesn't have to cook dinner today.",
      "task": "Начни так: Yesterday Ann …",
      "answers": [
       "Yesterday Ann didn't have to cook dinner.",
       "Yesterday Ann did not have to cook dinner."
      ],
      "why": "О прошлом doesn't have to становится *didn't have to*.",
      "wrong": [
       {
        "a": [
         "Yesterday Ann didn't had to cook dinner.",
         "Yesterday Ann did not had to cook dinner."
        ],
        "why": "После didn't — *have*, а не had."
       },
       {
        "a": [
         "Yesterday Ann hadn't to cook dinner.",
         "Yesterday Ann had not to cook dinner."
        ],
        "why": "Так не говорят. Нужно *didn't have to*."
       },
       {
        "a": [
         "Yesterday Ann doesn't have to cook dinner.",
         "Yesterday Ann does not have to cook dinner."
        ],
        "why": "*doesn't have to* — о настоящем. Нужно *didn't have to*."
       }
      ],
      "other": "Нужно: Yesterday Ann didn't have to cook dinner."
     }
    },
    {
     "src": "I have to recycle these bottles.",
     "task": "Скажи то же самое с got: I …",
     "answers": [
      "I have got to recycle these bottles.",
      "I've got to recycle these bottles."
     ],
     "why": "have to = *have got to*: I have got to recycle…",
     "wrong": [
      {
       "a": [
        "I have got recycle these bottles.",
        "I've got recycle these bottles."
       ],
       "why": "Без *to* нельзя: have got *to* recycle."
      },
      {
       "a": [
        "I has got to recycle these bottles."
       ],
       "why": "С I — *have*: I have got to."
      },
      {
       "a": [
        "I had got to recycle these bottles.",
        "I had to recycle these bottles."
       ],
       "why": "had — это прошлое. А нужно сейчас: *I have got to*."
      }
     ],
     "other": "Нужно: I have got to recycle these bottles.",
     "retry": {
      "src": "She has to feed the birds in the park.",
      "task": "Скажи то же самое с got: She …",
      "answers": [
       "She has got to feed the birds in the park.",
       "She's got to feed the birds in the park."
      ],
      "why": "has to = *has got to*: She has got to feed…",
      "wrong": [
       {
        "a": [
         "She has got feed the birds in the park.",
         "She's got feed the birds in the park."
        ],
        "why": "Без *to* нельзя: has got *to* feed."
       },
       {
        "a": [
         "She have got to feed the birds in the park."
        ],
        "why": "С she — *has*: she has got to."
       },
       {
        "a": [
         "She had got to feed the birds in the park.",
         "She had to feed the birds in the park."
        ],
        "why": "had — это прошлое. А нужно сейчас: *She has got to*."
       }
      ],
      "other": "Нужно: She has got to feed the birds in the park."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Что было на самом деле?",
   "say": "Прочитай рассказ и реши, верно ли каждое утверждение.",
   "hint": "*had to* — пришлось (и сделали). *didn't have to* — не нужно было. *have got to* — нужно сейчас, ещё не сделано.",
   "items": [
    {
     "q": "*Sam:* «Last weekend our class went to the forest to plant trees. We had to get up at six. We didn't have to take any food because the school gave us lunch. Now I've got to write about the trip for my English lesson.» Верно ли это?",
     "rows": [
      {
       "s": "Sam got up early last weekend.",
       "ok": true,
       "why": "We *had to* get up at six — им пришлось встать в шесть.",
       "brief": "had to get up — пришлось встать рано."
      },
      {
       "s": "Sam needed to take food to the forest.",
       "ok": false,
       "why": "We *didn't have to* take any food — еду брать было не нужно: обед дала школа.",
       "brief": "didn't have to — не нужно было."
      },
      {
       "s": "Sam has already written about the trip.",
       "ok": false,
       "why": "I*'ve got to* write — ему ещё нужно написать. Значит, пока не написал.",
       "brief": "'ve got to — ещё нужно сделать."
      },
      {
       "s": "Sam needs to write about the trip now.",
       "ok": true,
       "why": "I*'ve got to* write = I have to write — нужно сейчас.",
       "brief": "'ve got to = нужно сейчас."
      },
      {
       "s": "Sam is talking only about the past.",
       "ok": false,
       "why": "Последнее предложение — о настоящем: I*'ve got to* write… — нужно сейчас.",
       "brief": "Есть и про сейчас: I've got to."
      }
     ],
     "why": "had to — пришлось; didn't have to — не нужно было; have got to — нужно сейчас.",
     "retry": {
      "q": "*Ella:* «Last month I helped at an animal shelter. On my first day I had to clean twenty cages! I didn't have to walk the dogs — other volunteers did it. Tomorrow I've got to go back there.» Верно ли это?",
      "rows": [
       {
        "s": "Ella cleaned a lot of cages on her first day.",
        "ok": true,
        "why": "I *had to* clean twenty cages — пришлось почистить двадцать клеток.",
        "brief": "had to clean — пришлось почистить."
       },
       {
        "s": "Ella needed to walk the dogs.",
        "ok": false,
        "why": "I *didn't have to* walk the dogs — выгуливать собак ей было не нужно.",
        "brief": "didn't have to — не нужно было."
       },
       {
        "s": "Ella needs to go to the shelter tomorrow.",
        "ok": true,
        "why": "I*'ve got to* go back — ей нужно вернуться завтра.",
        "brief": "'ve got to = нужно."
       },
       {
        "s": "Ella went back to the shelter yesterday.",
        "ok": false,
        "why": "I*'ve got to* go back *tomorrow* — это ей ещё предстоит.",
        "brief": "Вернуться ей нужно завтра."
       },
       {
        "s": "Ella is talking only about the past.",
        "ok": false,
        "why": "Последнее предложение — о будущем: Tomorrow I*'ve got to* go… — нужно.",
        "brief": "Есть и про будущее: I've got to."
       }
      ],
      "why": "had to — пришлось; didn't have to — не нужно было; have got to — нужно сейчас или скоро."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "О прошлом — *had to* (у must прошедшего нет). После didn't — *have*. С he / she / it — *has got to*, с I / you / we / they — *have got to*.",
   "items": [
    {
     "s": "Yesterday I must stay at home because of the smog.",
     "bad": 2,
     "fix": [
      "had to"
     ],
     "why": "У must нет прошедшего. Вчера — *had to*: I had to stay at home.",
     "wrong": [
      {
       "a": [
        "have to",
        "has to"
       ],
       "why": "*have to* — о настоящем. Yesterday — прошлое: *had to*."
      }
     ],
     "pick": {
      "0": "Yesterday — верно: подсказывает, что нужно прошедшее.",
      "3": "stay — верно: после had to глагол в начальной форме."
     },
     "retry": {
      "s": "Last month the town must close the beach because of an oil spill.",
      "bad": 4,
      "fix": [
       "had to"
      ],
      "why": "У must нет прошедшего. Last month — *had to*: the town had to close the beach.",
      "wrong": [
       {
        "a": [
         "has to",
         "have to"
        ],
        "why": "*has to* — о настоящем. Last month — прошлое: *had to*."
       }
      ],
      "pick": {
       "5": "close — верно: после had to глагол в начальной форме.",
       "1": "Last month — верно: подсказывает, что нужно прошедшее."
      }
     }
    },
    {
     "s": "We didn't had to wait long for the bus.",
     "bad": 2,
     "fix": [
      "have"
     ],
     "why": "После didn't — начальная форма: didn't *have* to.",
     "wrong": [
      {
       "a": [
        "has"
       ],
       "why": "После didn't окончание -s не ставят: didn't *have* to."
      }
     ],
     "pick": {
      "1": "didn't — верно: так строят отрицание о прошлом.",
      "4": "wait — верно: после have to глагол в начальной форме."
     },
     "retry": {
      "s": "She didn't had to buy a ticket because the museum was free.",
      "bad": 2,
      "fix": [
       "have"
      ],
      "why": "После didn't — начальная форма: didn't *have* to.",
      "wrong": [
       {
        "a": [
         "has"
        ],
        "why": "После didn't окончание -s не ставят: didn't *have* to."
       }
      ],
      "pick": {
       "1": "didn't — верно: так строят отрицание о прошлом.",
       "4": "buy — верно: после have to глагол в начальной форме."
      }
     }
    },
    {
     "s": "My brother have got to tidy his room before dinner.",
     "bad": 2,
     "fix": [
      "has"
     ],
     "why": "My brother = he, поэтому *has*: has got to.",
     "wrong": [
      {
       "a": [
        "had"
       ],
       "why": "had — это прошлое, а речь о том, что нужно сейчас: *has* got to."
      }
     ],
     "pick": {
      "3": "got — верно: has got to = has to.",
      "4": "to — верно: после got нужен to."
     },
     "retry": {
      "s": "The volunteers has got to clean the river this weekend.",
      "bad": 2,
      "fix": [
       "have"
      ],
      "why": "The volunteers = they, поэтому *have*: have got to.",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "had — это прошлое, а уборка будет в эти выходные: *have* got to."
       }
      ],
      "pick": {
       "3": "got — верно: have got to = have to.",
       "5": "clean — верно: после have got to глагол в начальной форме."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и конец",
   "say": "Подбери логичный конец. Смотри и на смысл, и на время.",
   "hint": "О прошлом (was) — *had to* или *didn't have to*. О настоящем (is) — *have got to*.",
   "items": [
    {
     "pairs": [
      {
       "l": "The air in the city was full of smog, so people",
       "r": "had to wear masks.",
       "why": "Смог был в прошлом — людям *пришлось* носить маски."
      },
      {
       "l": "The concert was free, so we",
       "r": "didn't have to buy tickets.",
       "why": "Концерт бесплатный — билеты покупать *не нужно было*."
      },
      {
       "l": "The park is full of litter, so the volunteers",
       "r": "have got to clean it up today.",
       "why": "Мусор в парке сейчас (*is*) — волонтёрам *нужно* убрать его сегодня."
      },
      {
       "l": "It was a holiday on Monday, so the children",
       "r": "didn't have to go to school.",
       "why": "Был праздник — в школу идти *не нужно было*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "The river flooded the road, so the cars",
        "r": "had to turn back.",
        "why": "Наводнение было в прошлом — машинам *пришлось* повернуть назад."
       },
       {
        "l": "It rained all night, so Dad",
        "r": "didn't have to water the plants.",
        "why": "Шёл дождь — поливать растения *не нужно было*."
       },
       {
        "l": "Our town is very dirty, so we",
        "r": "have got to do something about it.",
        "why": "Город грязный сейчас (*is*) — *нужно* что-то делать."
       },
       {
        "l": "My phone was broken, so I",
        "r": "had to buy a new one.",
        "why": "Телефон сломался — *пришлось* купить новый."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где «пришлось»?",
   "hint": "«Пришлось» — это *had to* + глагол. Если после had нет to (had a great time, had fun), значит, это не «пришлось».",
   "items": [
    {
     "task": "Нажми на все had, которые значат «пришлось».",
     "text": "Last summer I had a great time at an eco camp. We had to get up at six every morning. Then we had to clean the beach, but we had lots of fun. Sometimes we had to cook for everyone. At weekends we didn't have to work.",
     "ok": [
      12,
      22,
      35
     ],
     "notes": {
      "3": "had a great time — «отлично провёл время». После had нет to — это не «пришлось».",
      "12": "had to get up — пришлось вставать.",
      "22": "had to clean — пришлось убирать пляж.",
      "29": "had lots of fun — «было весело». После had нет to — это не «пришлось».",
      "35": "had to cook — пришлось готовить.",
      "43": "didn't have to — «не нужно было», а не «пришлось»."
     },
     "why": "«Пришлось» — это *had to* + глагол. had a great time, had fun — просто «провёл время, было весело».",
     "retry": {
      "task": "Нажми на все had, которые значат «пришлось / приходилось».",
      "text": "My grandma had a small farm when she was young. She had to feed the animals every day. She had three brothers, and they had to help too. They didn't have a car, so they had to walk everywhere.",
      "ok": [
       11,
       24,
       35
      ],
      "notes": {
       "2": "had a small farm — «у неё была ферма». После had нет to — это не «пришлось».",
       "11": "had to feed — приходилось кормить.",
       "19": "had three brothers — «у неё было три брата». После had нет to.",
       "24": "had to help — приходилось помогать.",
       "29": "didn't have a car — «у них не было машины». Это не «пришлось».",
       "35": "had to walk — приходилось ходить пешком."
      },
      "why": "«Пришлось» — это *had to* + глагол. had a farm, had three brothers — «у неё была / были»."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*had to* и *didn't have to* — о прошлом. *have / has got to* — о том, что нужно сейчас.",
   "items": [
    {
     "q": "Четыре фразы — о прошлом. Одна — о том, что нужно сейчас. Найди её.",
     "cards": [
      {
       "t": "We had to leave the island.",
       "why": "Подходит: had to — пришлось, в прошлом."
      },
      {
       "t": "She had to pay a fine.",
       "why": "Подходит: had to — пришлось, в прошлом."
      },
      {
       "t": "They didn't have to wait.",
       "why": "Подходит: didn't have to — не нужно было, в прошлом."
      },
      {
       "t": "I've got to go now.",
       "ok": true,
       "why": "Лишнее: 've got to = have to — нужно *сейчас*. Остальные — о прошлом."
      },
      {
       "t": "He had to walk home.",
       "why": "Подходит: had to — пришлось, в прошлом."
      }
     ],
     "why": "had to, didn't have to — о прошлом; have got to — о настоящем.",
     "retry": {
      "q": "Четыре фразы — о прошлом. Одна — о том, что нужно сейчас. Найди её.",
      "cards": [
       {
        "t": "We had to recycle everything.",
        "why": "Подходит: had to — пришлось, в прошлом."
       },
       {
        "t": "She's got to finish her essay.",
        "ok": true,
        "why": "Лишнее: 's got to = has to — нужно *сейчас*. Остальные — о прошлом."
       },
       {
        "t": "I didn't have to cook.",
        "why": "Подходит: didn't have to — не нужно было, в прошлом."
       },
       {
        "t": "They had to plant fifty trees.",
        "why": "Подходит: had to — пришлось, в прошлом."
       },
       {
        "t": "He didn't have to pay.",
        "why": "Подходит: didn't have to — не нужно было, в прошлом."
       }
      ],
      "why": "had to, didn't have to — о прошлом; have got to — о настоящем."
     }
    }
   ]
  }
 ]
};
