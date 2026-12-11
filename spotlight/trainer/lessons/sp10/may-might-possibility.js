/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-may-might-possibility",
 "grade": 10,
 "group": "10+",
 "module": "Module 4 · Earth Alert!",
 "topic": "may/might",
 "title": "can, may, might, could — возможность",
 "memo": {
  "rule": "Говорим о том, что *возможно*. Важно, о чём речь: так *бывает вообще* или это *может случиться в этот раз*.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{g:can}\nтак бывает\nвообще",
     "It {g:can} be very cold in the desert at night.\nВ пустыне ночью бывает очень холодно."
    ],
    [
     "{b:may}\n{b:might}\n{b:could}\nможет случиться\nв этот раз",
     "Take an umbrella. It {b:might} rain later.\nВозьми зонт. Возможно, позже пойдёт дождь."
    ]
   ]
  },
  "tables": [
   {
    "title": "В вопросах",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:can}\n{g:could}\n{g:might}",
      "{g:Could} the river flood tonight?\nМожет ли река разлиться сегодня ночью?"
     ],
     [
      "{r:не may}",
      "{r:May} the river flood tonight? — так не говорят"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "It can rain tomorrow.",
    "good": "It might rain tomorrow.",
    "why": "Завтра, в этот раз — may / might / could, а не can."
   },
   {
    "bad": "May the volcano erupt?",
    "good": "Could the volcano erupt?",
    "why": "В вопросах о возможности may не используют."
   },
   {
    "bad": "It might to snow tonight.",
    "good": "It might snow tonight.",
    "why": "После may / might / could — глагол без to."
   }
  ],
  "remember": "{g:can} — «так бывает». {b:may / might / could} — «возможно, случится сейчас или скоро». В вопросе — {g:can / could / might}, но не may.",
  "note": "may, might и could в этом значении почти одинаковы: «возможно, может быть».",
  "examples": [
   {
    "en": "Plastic bags can kill sea animals.",
    "ru": "Пластиковые пакеты могут убивать морских животных."
   },
   {
    "en": "The trip may be cancelled because of the storm.",
    "ru": "Поездку, возможно, отменят из-за шторма."
   },
   {
    "en": "We might see dolphins today!",
    "ru": "Может быть, сегодня мы увидим дельфинов!"
   },
   {
    "en": "Could the fire spread to the village?",
    "ru": "Может ли пожар перекинуться на деревню?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Так бывает вообще — *can*. Может случиться в этот раз — *may / might / could*. В вопросе — *can / could / might*, но не may. После них — глагол без to.",
   "items": [
    {
     "q": "Look at those dark clouds! It ___ rain soon.",
     "opts": [
      {
       "t": "might",
       "ok": true,
       "why": "Может случиться скоро, в этот раз — *might*."
      },
      {
       "t": "can",
       "why": "*can* — для того, что бывает вообще. А это может случиться в этот раз: *might*."
      },
      {
       "t": "might to",
       "why": "После might — глагол без to: *might rain*."
      }
     ],
     "retry": {
      "q": "The sea is very rough. The ferry ___ be late today.",
      "opts": [
       {
        "t": "may",
        "ok": true,
        "why": "Может случиться сегодня, в этот раз — *may*."
       },
       {
        "t": "can",
        "why": "*can* — для того, что бывает вообще. А это может случиться в этот раз: *may*."
       },
       {
        "t": "may to",
        "why": "После may — глагол без to: *may be*."
       }
      ]
     }
    },
    {
     "q": "___ the volcano erupt this year?",
     "opts": [
      {
       "t": "Could",
       "ok": true,
       "why": "Вопрос о возможности — *Could* the volcano erupt…?"
      },
      {
       "t": "May",
       "why": "В вопросах о возможности may не используют. Нужно *Could*."
      },
      {
       "t": "Does",
       "why": "*Does the volcano erupt…?* — так не говорят о возможности. Нужно *Could*."
      }
     ],
     "retry": {
      "q": "___ the storm reach our town tonight?",
      "opts": [
       {
        "t": "Could",
        "ok": true,
        "why": "Вопрос о возможности — *Could* the storm reach…?"
       },
       {
        "t": "May",
        "why": "В вопросах о возможности may не используют. Нужно *Could*."
       },
       {
        "t": "Does",
        "why": "*Does the storm reach…?* — так не говорят о возможности. Нужно *Could*."
       }
      ]
     }
    },
    {
     "q": "Plastic ___ stay in the ocean for hundreds of years.",
     "opts": [
      {
       "t": "can",
       "ok": true,
       "why": "Так бывает вообще — *can* + глагол без to."
      },
      {
       "t": "can to",
       "why": "После can — глагол без to: *can stay*."
      },
      {
       "t": "cans",
       "why": "У can не бывает -s: *can*."
      }
     ],
     "retry": {
      "q": "In the Arctic, the temperature ___ fall to minus fifty.",
      "opts": [
       {
        "t": "can",
        "ok": true,
        "why": "Так бывает вообще — *can* + глагол без to."
       },
       {
        "t": "can to",
        "why": "После can — глагол без to: *can fall*."
       },
       {
        "t": "cans",
        "why": "У can не бывает -s: *can*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Вообще или в этот раз?",
   "say": "Как сказать это по-английски — с can или с may / might / could?",
   "hint": "Так бывает вообще — *can*. Может случиться в этот раз — *may / might / could*. В вопросе — *can / could / might*, но не may. После них — глагол без to.",
   "items": [
    {
     "cols": [
      "can — так бывает вообще",
      "may / might / could — может случиться в этот раз"
     ],
     "cards": [
      {
       "t": "В Арктике бывает минус пятьдесят.",
       "c": 0,
       "why": "Бывает вообще: It *can* be minus fifty in the Arctic."
      },
      {
       "t": "Возможно, сегодня вечером пойдёт снег.",
       "c": 1,
       "why": "В этот раз: It *might* snow this evening."
      },
      {
       "t": "Пчёлы могут больно жалить.",
       "c": 0,
       "why": "Так бывает вообще: Bees *can* sting painfully."
      },
      {
       "t": "Может быть, поезд опоздает.",
       "c": 1,
       "why": "В этот раз: The train *may* be late."
      },
      {
       "t": "Летом в пустыне бывает очень жарко.",
       "c": 0,
       "why": "Бывает вообще: It *can* be very hot in the desert in summer."
      },
      {
       "t": "Возможно, на экскурсии мы увидим китов.",
       "c": 1,
       "why": "В этот раз: We *could* see whales on the trip."
      }
     ],
     "why": "«Бывает», «так случается» — *can*. «Возможно, сегодня / скоро / в этот раз» — *may / might / could*.",
     "retry": {
      "cols": [
       "can — так бывает вообще",
       "may / might / could — может случиться в этот раз"
      ],
      "cards": [
       {
        "t": "Зимой дороги в горах бывают опасными.",
        "c": 0,
        "why": "Бывает вообще: Mountain roads *can* be dangerous in winter."
       },
       {
        "t": "Возможно, завтра будет солнечно.",
        "c": 1,
        "why": "В этот раз: It *might* be sunny tomorrow."
       },
       {
        "t": "Смог может вызывать проблемы со здоровьем.",
        "c": 0,
        "why": "Так бывает вообще: Smog *can* cause health problems."
       },
       {
        "t": "Может быть, экскурсию отменят.",
        "c": 1,
        "why": "В этот раз: The trip *may* be cancelled."
       },
       {
        "t": "Медведи бывают очень опасными.",
        "c": 0,
        "why": "Бывает вообще: Bears *can* be very dangerous."
       },
       {
        "t": "Возможно, мы опоздаем на автобус.",
        "c": 1,
        "why": "В этот раз: We *could* miss the bus."
       }
      ],
      "why": "«Бывает», «так случается» — *can*. «Возможно, сегодня / скоро / в этот раз» — *may / might / could*."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши модальный глагол",
   "say": "Впиши одно слово: can, could, may или might. Если подходят несколько — засчитаем любое верное.",
   "hint": "Так бывает вообще — *can*. Может случиться в этот раз — *may / might / could*. В вопросе — *can / could / might*, но не may. После них — глагол без to.",
   "items": [
    {
     "q": "Take a jacket. It ___ get cold this evening.",
     "answers": [
      "might",
      "may",
      "could"
     ],
     "why": "Может случиться сегодня вечером — *might / may / could*.",
     "wrong": [
      {
       "a": [
        "can"
       ],
       "why": "*can* — для того, что бывает вообще. А это может случиться в этот раз: *might*."
      }
     ],
     "other": "В этот раз — may / might / could. В вопросе — could / might / can, но не may.",
     "retry": {
      "q": "Wear your boots. The path ___ be muddy after the rain.",
      "answers": [
       "might",
       "may",
       "could"
      ],
      "why": "Может быть сегодня, после этого дождя — *might / may / could*.",
      "wrong": [
       {
        "a": [
         "can"
        ],
        "why": "*can* — для того, что бывает вообще. А это может случиться в этот раз: *might*."
       }
      ],
      "other": "В этот раз — may / might / could. В вопросе — could / might / can, но не may."
     }
    },
    {
     "q": "___ the river flood the village tonight?",
     "answers": [
      "Could",
      "Might",
      "Can"
     ],
     "why": "Вопрос о возможности — *Could* (Might, Can).",
     "wrong": [
      {
       "a": [
        "May"
       ],
       "why": "В вопросах о возможности may не используют. Нужно *Could*."
      }
     ],
     "other": "В этот раз — may / might / could. В вопросе — could / might / can, но не may.",
     "retry": {
      "q": "___ the wind damage the old bridge?",
      "answers": [
       "Could",
       "Might",
       "Can"
      ],
      "why": "Вопрос о возможности — *Could* (Might, Can).",
      "wrong": [
       {
        "a": [
         "May"
        ],
        "why": "В вопросах о возможности may не используют. Нужно *Could*."
       }
      ],
      "other": "В этот раз — may / might / could. В вопросе — could / might / can, но не may."
     }
    },
    {
     "q": "Don't wait for me after school. I ___ be late.",
     "answers": [
      "might",
      "may",
      "could"
     ],
     "why": "Может случиться сегодня — *might / may / could*.",
     "wrong": [
      {
       "a": [
        "can"
       ],
       "why": "*can* — для того, что бывает вообще. А это может случиться в этот раз: *might*."
      }
     ],
     "other": "В этот раз — may / might / could. В вопросе — could / might / can, но не may.",
     "retry": {
      "q": "Call Ann before you go. She ___ be at home now.",
      "answers": [
       "might",
       "may",
       "could"
      ],
      "why": "Возможно, сейчас — *might / may / could*.",
      "wrong": [
       {
        "a": [
         "can"
        ],
        "why": "*can* — для того, что бывает вообще. А это может случиться в этот раз: *might*."
       }
      ],
      "other": "В этот раз — may / might / could. В вопросе — could / might / can, но не may."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Поход в национальный парк",
   "hint": "Так бывает вообще — *can*. Может случиться в этот раз — *may / might / could*. В вопросе — *can / could / might*, но не may. После них — глагол без to.",
   "items": [
    {
     "names": [
      "Leo",
      "Mia"
     ],
     "scene": "Лео и Мия собираются в субботу в национальный парк.",
     "lines": [
      {
       "who": 0,
       "t": "Let's go to the national park on Saturday!"
      },
      {
       "who": 1,
       "t": "Good idea, but look at the forecast. It ___ rain.",
       "opts": [
        {
         "t": "might",
         "ok": true,
         "why": "Возможно, в субботу — *might*."
        },
        {
         "t": "can",
         "why": "*can* — для того, что бывает вообще. А это может случиться в этот раз: *might*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Hmm. ___ they close the paths if it rains?",
       "opts": [
        {
         "t": "Could",
         "ok": true,
         "why": "Вопрос о возможности — *Could*…?"
        },
        {
         "t": "May",
         "why": "В вопросах о возможности may не используют. Нужно *Could*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Maybe. The paths near the river ___ be very muddy after rain.",
       "opts": [
        {
         "t": "can",
         "ok": true,
         "why": "Так бывает вообще, после любого дождя — *can*."
        },
        {
         "t": "can to",
         "why": "После can — глагол без to: *can be*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK, let's take our boots. If we're lucky, we ___ see some deer!",
       "opts": [
        {
         "t": "might",
         "ok": true,
         "why": "Возможно, в этот раз — *might* + глагол без to."
        },
        {
         "t": "might to",
         "why": "После might — глагол без to: *might see*."
        }
       ]
      }
     ],
     "why": "Бывает вообще — *can*; может случиться в этот раз — *may / might / could*; в вопросе — не may.",
     "retry": {
      "names": [
       "Kate",
       "Sam"
      ],
      "scene": "Кейт и Сэм собираются на морскую экскурсию на лодке.",
      "lines": [
       {
        "who": 0,
        "t": "Are you ready for the boat trip tomorrow?"
       },
       {
        "who": 1,
        "t": "Yes, but the wind is getting stronger. The trip ___ be cancelled.",
        "opts": [
         {
          "t": "may",
          "ok": true,
          "why": "Возможно, завтра — *may*."
         },
         {
          "t": "can",
          "why": "*can* — для того, что бывает вообще. А это может случиться в этот раз: *may*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no! ___ the sea be too rough for the boat?",
        "opts": [
         {
          "t": "Could",
          "ok": true,
          "why": "Вопрос о возможности — *Could*…?"
         },
         {
          "t": "May",
          "why": "В вопросах о возможности may не используют. Нужно *Could*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Maybe. The sea here ___ be very rough in autumn.",
        "opts": [
         {
          "t": "can",
          "ok": true,
          "why": "Так бывает вообще, каждую осень — *can*."
         },
         {
          "t": "can to",
          "why": "После can — глагол без to: *can be*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Well, if we go, we ___ see seals on the rocks!",
        "opts": [
         {
          "t": "might",
          "ok": true,
          "why": "Возможно, в этот раз — *might* + глагол без to."
         },
         {
          "t": "might to",
          "why": "После might — глагол без to: *might see*."
         }
        ]
       }
      ],
      "why": "Бывает вообще — *can*; может случиться в этот раз — *may / might / could*; в вопросе — не may."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с модальным глаголом",
   "say": "Перепиши предложение с may, might или could.",
   "hint": "Так бывает вообще — *can*. Может случиться в этот раз — *may / might / could*. В вопросе — *can / could / might*, но не may. После них — глагол без to.",
   "items": [
    {
     "src": "Perhaps it will snow tonight.",
     "task": "Начни так: It …",
     "answers": [
      "It might snow tonight.",
      "It may snow tonight.",
      "It could snow tonight."
     ],
     "why": "«Возможно» о сегодняшнем вечере — *It might snow* tonight.",
     "wrong": [
      {
       "a": [
        "It can snow tonight."
       ],
       "why": "*can* — для того, что бывает вообще. А это может случиться в этот раз: *might*."
      },
      {
       "a": [
        "It might to snow tonight.",
        "It may to snow tonight."
       ],
       "why": "После might — глагол без to: *might snow*."
      }
     ],
     "other": "Возможно, в этот раз — may / might / could + глагол без to. В вопросе — Could / Might …?, но не May.",
     "retry": {
      "src": "Perhaps we will see a rainbow.",
      "task": "Начни так: We …",
      "answers": [
       "We might see a rainbow.",
       "We may see a rainbow.",
       "We could see a rainbow."
      ],
      "why": "«Возможно» о том, что может случиться сейчас — *We might see* a rainbow.",
      "wrong": [
       {
        "a": [
         "We can see a rainbow."
        ],
        "why": "*can* — для того, что бывает вообще. А это может случиться в этот раз: *might*."
       },
       {
        "a": [
         "We might to see a rainbow.",
         "We may to see a rainbow."
        ],
        "why": "После might — глагол без to: *might see*."
       }
      ],
      "other": "Возможно, в этот раз — may / might / could + глагол без to. В вопросе — Could / Might …?, но не May."
     }
    },
    {
     "src": "Maybe the bus is late.",
     "task": "Начни так: The bus …",
     "answers": [
      "The bus might be late.",
      "The bus may be late.",
      "The bus could be late."
     ],
     "why": "«Может быть» — *The bus might be* late.",
     "wrong": [
      {
       "a": [
        "The bus can be late."
       ],
       "why": "*can* — для того, что бывает вообще. А это может случиться в этот раз: *might*."
      },
      {
       "a": [
        "The bus might is late."
       ],
       "why": "После might — be, а не is: *might be*."
      }
     ],
     "other": "Возможно, в этот раз — may / might / could + глагол без to. В вопросе — Could / Might …?, но не May.",
     "retry": {
      "src": "Maybe the museum is closed today.",
      "task": "Начни так: The museum …",
      "answers": [
       "The museum might be closed today.",
       "The museum may be closed today.",
       "The museum could be closed today."
      ],
      "why": "«Может быть» сегодня — *The museum might be* closed today.",
      "wrong": [
       {
        "a": [
         "The museum can be closed today."
        ],
        "why": "*can* — для того, что бывает вообще. А это может случиться в этот раз: *might*."
       },
       {
        "a": [
         "The museum might is closed today."
        ],
        "why": "После might — be, а не is: *might be*."
       }
      ],
      "other": "Возможно, в этот раз — may / might / could + глагол без to. В вопросе — Could / Might …?, но не May."
     }
    },
    {
     "src": "Is it possible that the volcano will erupt?",
     "task": "Задай вопрос: Could …",
     "answers": [
      "Could the volcano erupt?"
     ],
     "why": "Вопрос о возможности — *Could the volcano erupt?*",
     "wrong": [
      {
       "a": [
        "May the volcano erupt?"
       ],
       "why": "В вопросах о возможности may не используют. Нужно *Could*."
      },
      {
       "a": [
        "Could the volcano erupts?"
       ],
       "why": "После could — глагол без -s: *erupt*."
      }
     ],
     "other": "Возможно, в этот раз — may / might / could + глагол без to. В вопросе — Could / Might …?, но не May.",
     "retry": {
      "src": "Is it possible that the storm will hit the coast?",
      "task": "Задай вопрос: Could …",
      "answers": [
       "Could the storm hit the coast?"
      ],
      "why": "Вопрос о возможности — *Could the storm hit the coast?*",
      "wrong": [
       {
        "a": [
         "May the storm hit the coast?"
        ],
        "why": "В вопросах о возможности may не используют. Нужно *Could*."
       },
       {
        "a": [
         "Could the storm hits the coast?"
        ],
        "why": "После could — глагол без -s: *hit*."
       }
      ],
      "other": "Возможно, в этот раз — may / might / could + глагол без to. В вопросе — Could / Might …?, но не May."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Так бывает вообще — *can*. Может случиться в этот раз — *may / might / could*. В вопросе — *can / could / might*, но не may. После них — глагол без to.",
   "items": [
    {
     "s": "Take your umbrella. It can rain later.",
     "bad": 4,
     "fix": [
      "might",
      "may",
      "could"
     ],
     "why": "Может случиться позже, в этот раз — *might* (may, could).",
     "wrong": [
      {
       "a": [
        "will"
       ],
       "why": "will — «точно пойдёт». А тут только возможность: *might*."
      }
     ],
     "pick": {
      "6": "later — верно. Ошибка в модальном глаголе."
     },
     "retry": {
      "s": "Hurry up! The shop can close soon.",
      "bad": 4,
      "fix": [
       "might",
       "may",
       "could"
      ],
      "why": "Может случиться скоро, в этот раз — *might* (may, could).",
      "wrong": [
       {
        "a": [
         "will"
        ],
        "why": "will — «точно закроется». А тут только возможность: *might*."
       }
      ],
      "pick": {
       "6": "soon — верно. Ошибка в модальном глаголе."
      }
     }
    },
    {
     "s": "May the forest fire reach our village?",
     "bad": 0,
     "fix": [
      "Could",
      "Might",
      "Can"
     ],
     "why": "Вопрос о возможности — *Could* (Might, Can), но не May.",
     "wrong": [
      {
       "a": [
        "Does"
       ],
       "why": "Does the fire reach…? — так не спрашивают о возможности. Нужно *Could*."
      }
     ],
     "pick": {
      "4": "reach — верно: после модального глагола начальная форма."
     },
     "retry": {
      "s": "May the ice melt by tomorrow?",
      "bad": 0,
      "fix": [
       "Could",
       "Might",
       "Can"
      ],
      "why": "Вопрос о возможности — *Could* (Might, Can), но не May.",
      "wrong": [
       {
        "a": [
         "Does"
        ],
        "why": "Does the ice melt…? — так не спрашивают о возможности. Нужно *Could*."
       }
      ],
      "pick": {
       "3": "melt — верно: после модального глагола начальная форма."
      }
     }
    },
    {
     "s": "It might snows in the mountains tomorrow.",
     "bad": 2,
     "fix": [
      "snow"
     ],
     "why": "После might — глагол без -s: *might snow*.",
     "wrong": [
      {
       "a": [
        "to snow"
       ],
       "why": "После might to не ставят: *snow*."
      }
     ],
     "pick": {
      "1": "might верно: возможно, завтра. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "The ferry may arrives late tonight.",
      "bad": 3,
      "fix": [
       "arrive"
      ],
      "why": "После may — глагол без -s: *may arrive*.",
      "wrong": [
       {
        "a": [
         "to arrive"
        ],
        "why": "После may to не ставят: *arrive*."
       }
      ],
      "pick": {
       "2": "may верно: возможно, сегодня. Ошибка в глаголе после него."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Так бывает вообще — *can*. Может случиться в этот раз — *may / might / could*. В вопросе — *can / could / might*, но не may. После них — глагол без to.",
   "items": [
    {
     "q": "Правильно ли составлено каждое предложение?",
     "rows": [
      {
       "s": "It might rain this afternoon.",
       "ok": true,
       "why": "Верно: возможно, сегодня днём — might.",
       "brief": "might — в этот раз."
      },
      {
       "s": "It can snow tomorrow.",
       "ok": false,
       "why": "Завтра, в этот раз — *It might (may, could) snow tomorrow.* can — для того, что бывает вообще.",
       "brief": "Завтра — might, не can."
      },
      {
       "s": "May the volcano erupt?",
       "ok": false,
       "why": "В вопросах may не используют: *Could the volcano erupt?*",
       "brief": "В вопросе — не may."
      },
      {
       "s": "In the desert it can be very hot during the day.",
       "ok": true,
       "why": "Верно: так бывает вообще — can.",
       "brief": "can — так бывает вообще."
      },
      {
       "s": "Could the storm damage the bridge?",
       "ok": true,
       "why": "Верно: вопрос о возможности с could.",
       "brief": "Could…? — верно."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "can — бывает вообще; may / might / could — в этот раз; в вопросе — не may.",
     "retry": {
      "q": "Правильно ли составлено каждое предложение?",
      "rows": [
       {
        "s": "The trip may be cancelled.",
        "ok": true,
        "why": "Верно: возможно, в этот раз — may.",
        "brief": "may — в этот раз."
       },
       {
        "s": "Take a coat. It can be cold tonight.",
        "ok": false,
        "why": "Сегодня, в этот раз — *It might (may, could) be cold tonight.* can — для того, что бывает вообще.",
        "brief": "Сегодня — might, не can."
       },
       {
        "s": "May the river flood the town?",
        "ok": false,
        "why": "В вопросах may не используют: *Could the river flood the town?*",
        "brief": "В вопросе — не may."
       },
       {
        "s": "Snakes can be dangerous.",
        "ok": true,
        "why": "Верно: так бывает вообще — can.",
        "brief": "can — так бывает вообще."
       },
       {
        "s": "Might the shop be closed?",
        "ok": true,
        "why": "Верно: вопрос о возможности с might.",
        "brief": "Might…? — верно."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "can — бывает вообще; may / might / could — в этот раз; в вопросе — не may."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что может случиться сегодня?",
   "say": "Нажми на модальные глаголы, которые говорят о возможности *в этот раз* (а не о том, что бывает вообще).",
   "hint": "Так бывает вообще — *can*. Может случиться в этот раз — *may / might / could*. В вопросе — *can / could / might*, но не may. После них — глагол без to.",
   "items": [
    {
     "task": "Нажми на may / might / could, которые говорят о возможности сегодня.",
     "text": "In the Arctic the weather can change very quickly. Today the sky is grey, and it might snow. Our guide says we could see polar bears near the camp. Polar bears can be dangerous, so the trip may end early.",
     "ok": [
      16,
      22,
      37
     ],
     "notes": {
      "5": "can — так бывает вообще, а не в этот раз.",
      "31": "can — так бывает вообще, а не в этот раз."
     },
     "why": "might snow, could see, may end — о сегодняшнем дне. can change, can be — так бывает всегда.",
     "retry": {
      "task": "Нажми на may / might / could, которые говорят о возможности сегодня.",
      "text": "Volcanoes can be very dangerous. This morning there is smoke above the mountain, and it might erupt. The roads could close soon. Lava can move fast, so the village may need help tonight.",
      "ok": [
       15,
       19,
       29
      ],
      "notes": {
       "1": "can — так бывает вообще, а не в этот раз.",
       "23": "can — так бывает вообще, а не в этот раз."
      },
      "why": "might erupt, could close, may need — о сегодняшнем дне. can be, can move — так бывает всегда."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Так бывает вообще — *can*. Может случиться в этот раз — *may / might / could*. В вопросе — *can / could / might*, но не may. После них — глагол без to.",
   "items": [
    {
     "ru": "Возможно, завтра пойдёт снег.",
     "words": [
      "it",
      "might",
      "snow",
      "tomorrow"
     ],
     "answer": "It might snow tomorrow.",
     "why": "Возможно, завтра — *It might snow* tomorrow.",
     "extra": [
      "can"
     ],
     "extraWhy": {
      "can": "can — для того, что бывает вообще. А тут — завтра: might."
     },
     "other": "Возможность в этот раз: кто + *might / may / could* + глагол. Вопрос: *Could* + кто + глагол?",
     "retry": {
      "ru": "Возможно, автобус опоздает.",
      "words": [
       "The",
       "bus",
       "might",
       "be",
       "late"
      ],
      "answer": "The bus might be late.",
      "why": "Возможно, в этот раз — *The bus might be* late.",
      "extra": [
       "can"
      ],
      "extraWhy": {
       "can": "can — для того, что бывает вообще. А тут — в этот раз: might."
      },
      "other": "Возможность в этот раз: кто + *might / may / could* + глагол. Вопрос: *Could* + кто + глагол?"
     }
    },
    {
     "ru": "Может ли река затопить деревню?",
     "words": [
      "Could",
      "the",
      "river",
      "flood",
      "the",
      "village"
     ],
     "answer": "Could the river flood the village?",
     "why": "Вопрос о возможности — *Could* the river flood…?",
     "extra": [
      "may"
     ],
     "extraWhy": {
      "may": "В вопросах о возможности may не используют."
     },
     "other": "Возможность в этот раз: кто + *might / may / could* + глагол. Вопрос: *Could* + кто + глагол?",
     "retry": {
      "ru": "Могут ли волки напасть на нас?",
      "words": [
       "Could",
       "the",
       "wolves",
       "attack",
       "us"
      ],
      "answer": "Could the wolves attack us?",
      "why": "Вопрос о возможности — *Could* the wolves attack…?",
      "extra": [
       "may"
      ],
      "extraWhy": {
       "may": "В вопросах о возможности may не используют."
      },
      "other": "Возможность в этот раз: кто + *might / may / could* + глагол. Вопрос: *Could* + кто + глагол?"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Так бывает вообще — *can*. Может случиться в этот раз — *may / might / could*. В вопросе — *can / could / might*, но не may. После них — глагол без to.",
   "items": [
    {
     "q": "Четыре предложения — о том, что может случиться в этот раз. Одно — о том, что бывает вообще. Найди его.",
     "cards": [
      {
       "t": "It might rain later.",
       "why": "Подходит: возможно, позже — в этот раз."
      },
      {
       "t": "The bus may be late today.",
       "why": "Подходит: возможно, сегодня — в этот раз."
      },
      {
       "t": "We could see whales on this trip.",
       "why": "Подходит: возможно, на этой экскурсии — в этот раз."
      },
      {
       "t": "Bee stings can be very painful.",
       "why": "Лишнее: «Укусы пчёл бывают очень болезненными» — так бывает вообще, поэтому can.",
       "ok": true
      },
      {
       "t": "The storm might reach the coast tonight.",
       "why": "Подходит: возможно, сегодня ночью — в этот раз."
      }
     ],
     "why": "В этот раз — *may / might / could*; так бывает вообще — *can*.",
     "retry": {
      "q": "Четыре предложения — о том, что может случиться в этот раз. Одно — о том, что бывает вообще. Найди его.",
      "cards": [
       {
        "t": "The museum might be closed today.",
        "why": "Подходит: возможно, сегодня — в этот раз."
       },
       {
        "t": "It could snow tonight.",
        "why": "Подходит: возможно, сегодня ночью — в этот раз."
       },
       {
        "t": "Smog can cause health problems.",
        "why": "Лишнее: «Смог может вызывать проблемы со здоровьем» — так бывает вообще, поэтому can.",
        "ok": true
       },
       {
        "t": "We may miss the last train.",
        "why": "Подходит: возможно, сегодня — в этот раз."
       },
       {
        "t": "The river might flood this weekend.",
        "why": "Подходит: возможно, в эти выходные — в этот раз."
       }
      ],
      "why": "В этот раз — *may / might / could*; так бывает вообще — *can*."
     }
    }
   ]
  }
 ]
};
