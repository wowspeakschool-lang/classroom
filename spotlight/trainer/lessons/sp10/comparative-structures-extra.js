/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-comparative-structures-extra",
 "grade": 10,
 "group": "10+",
 "module": "Module 3 · Schooldays & Work",
 "topic": "Types of comparison",
 "title": "Comparative structures: the same as; twice as big as",
 "memo": {
  "rule": "Про одинаковое — *the same … as* («такой же, как»). А «в два раза больше», «в три раза дороже», «вдвое меньше» — *twice / three times / half* + as … as.",
  "table": {
   "head": [
    "Как сказать",
    "Значение",
    "Пример"
   ],
   "rows": [
    [
     "{g:the same} +\nслово + {g:as}",
     "такой же …, как",
     "I'm {g:the same age as} my cousin.\nМы с двоюродным братом ровесники."
    ],
    [
     "{g:the same as}",
     "такой же, как",
     "Your phone is {g:the same as} mine.\nТвой телефон такой же, как мой."
    ],
    [
     "{b:twice} as … as",
     "в два раза …",
     "This school is {b:twice as big as} ours.\nЭта школа в два раза больше нашей."
    ],
    [
     "{b:three times}\nas … as",
     "в три раза …",
     "A taxi is {b:three times as expensive as} the bus.\nТакси в три раза дороже автобуса."
    ],
    [
     "{o:half} as … as",
     "в два раза меньше",
     "My room is {o:half as big as} yours.\nМоя комната в два раза меньше твоей."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I'm the same age like you.",
    "good": "I'm the same age as you.",
    "why": "После the same — *as*."
   },
   {
    "bad": "My bag is same as yours.",
    "good": "My bag is the same as yours.",
    "why": "same — всегда с *the*."
   },
   {
    "bad": "This school is twice bigger than ours.",
    "good": "This school is twice as big as ours.",
    "why": "twice + *as* + обычная форма + *as*."
   }
  ],
  "remember": "{g:the same} — всегда с *the* и потом *as*. {b:twice / three times} / {o:half} + *as* + обычная форма + *as*: twice as big as.",
  "note": "Дальше по тому же образцу: four times, ten times as … as. Про количество: twice as much money as, three times as many books as.",
  "examples": [
   {
    "en": "My sister goes to the same school as me.",
    "ru": "Моя сестра ходит в ту же школу, что и я."
   },
   {
    "en": "The new library is twice as big as the old one.",
    "ru": "Новая библиотека в два раза больше старой."
   },
   {
    "en": "A lawyer earns three times as much as a waiter.",
    "ru": "Юрист зарабатывает в три раза больше официанта."
   },
   {
    "en": "The bus journey is half as long as the walk.",
    "ru": "На автобусе дорога занимает вдвое меньше времени, чем пешком."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужный вариант",
   "hint": "После the same — as. «В два раза» — twice, «в три раза» — three times, «в два раза меньше» — half. Дальше — as … as.",
   "items": [
    {
     "q": "Sam goes to the same school ___ his sister.",
     "opts": [
      {
       "t": "as",
       "ok": true,
       "why": "the same … *as* — «тот же, что и»."
      },
      {
       "t": "than",
       "why": "*than* — после сравнительной степени. После the same — *as*."
      },
      {
       "t": "like",
       "why": "После the same ставят *as*, а не like."
      }
     ],
     "retry": {
      "q": "I want to do the same job ___ my mum — she's a nurse.",
      "opts": [
       {
        "t": "as",
        "ok": true,
        "why": "the same … *as* — «та же, что и»."
       },
       {
        "t": "than",
        "why": "*than* — после сравнительной степени. После the same — *as*."
       },
       {
        "t": "like",
        "why": "После the same ставят *as*, а не like."
       }
      ]
     }
    },
    {
     "q": "The new library is ___ as big as the old one — it has two floors instead of one.",
     "opts": [
      {
       "t": "twice",
       "ok": true,
       "why": "Два этажа вместо одного — «в два раза больше»: *twice* as big as."
      },
      {
       "t": "two",
       "why": "«В два раза» — *twice*, а не two."
      },
      {
       "t": "double",
       "why": "Перед as … as «в два раза» — *twice*."
      }
     ],
     "retry": {
      "q": "My brother earns ___ as much as me — £900 a week, and I get £300.",
      "opts": [
       {
        "t": "three times",
        "ok": true,
        "why": "900 — это 300 × 3: «в три раза больше» — *three times* as much as."
       },
       {
        "t": "third times",
        "why": "«Три раза» — *three times*, а не third (третий)."
       },
       {
        "t": "three time",
        "why": "time здесь «раз», и раз три — значит, *times* с -s."
       }
      ]
     }
    },
    {
     "q": "The bus ticket costs £2 and the train ticket costs £4. The bus is ___ expensive as the train.",
     "opts": [
      {
       "t": "half as",
       "ok": true,
       "why": "2 — это половина от 4: *half as* expensive as."
      },
      {
       "t": "twice as",
       "why": "Наоборот: автобус дешевле. Вдвое дешевле — *half as* expensive as."
      },
      {
       "t": "half more",
       "why": "Так не говорят. Нужно *half as* … as."
      }
     ],
     "retry": {
      "q": "Ann's essay has 200 words and mine has 400. Her essay is ___ long as mine.",
      "opts": [
       {
        "t": "half as",
        "ok": true,
        "why": "200 — половина от 400: *half as* long as."
       },
       {
        "t": "twice as",
        "why": "Наоборот: её сочинение короче. Вдвое короче — *half as* long as."
       },
       {
        "t": "half so",
        "why": "После half — *as*: half as long as."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Посчитай и соедини",
   "say": "Какие цифры подходят к предложению?",
   "hint": "twice — × 2, three times — × 3, four times — × 4, half — ÷ 2, the same — одинаково.",
   "items": [
    {
     "pairs": [
      {
       "l": "Room A is twice as big as Room B.",
       "r": "A — 40 м², B — 20 м²",
       "why": "twice — в два раза: 40 = 20 × 2."
      },
      {
       "l": "Room A is three times as big as Room B.",
       "r": "A — 60 м², B — 20 м²",
       "why": "three times — в три раза: 60 = 20 × 3."
      },
      {
       "l": "Room A is half as big as Room B.",
       "r": "A — 10 м², B — 20 м²",
       "why": "half — вдвое меньше: 10 = 20 ÷ 2."
      },
      {
       "l": "Room A is the same size as Room B.",
       "r": "A — 20 м², B — 20 м²",
       "why": "the same size — одинакового размера."
      },
      {
       "l": "Room A is four times as big as Room B.",
       "r": "A — 80 м², B — 20 м²",
       "why": "four times — в четыре раза: 80 = 20 × 4."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Course A costs twice as much as Course B.",
        "r": "A — £200, B — £100",
        "why": "twice — в два раза: 200 = 100 × 2."
       },
       {
        "l": "Course A is three times as expensive as Course B.",
        "r": "A — £300, B — £100",
        "why": "three times — в три раза: 300 = 100 × 3."
       },
       {
        "l": "Course A is half as expensive as Course B.",
        "r": "A — £50, B — £100",
        "why": "half — вдвое дешевле: 50 = 100 ÷ 2."
       },
       {
        "l": "Course A costs the same as Course B.",
        "r": "A — £100, B — £100",
        "why": "the same — одинаково."
       },
       {
        "l": "Course A is ten times as expensive as Course B.",
        "r": "A — £1000, B — £100",
        "why": "ten times — в десять раз: 1000 = 100 × 10."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши одно слово",
   "hint": "the same … as; twice / three times / half + as … as.",
   "items": [
    {
     "q": "My sister and I are the ___ height.",
     "answers": [
      "same"
     ],
     "why": "«Одного роста» — *the same* height.",
     "wrong": [
      {
       "a": [
        "as",
        "like"
       ],
       "why": "После the нужно слово «такой же» — *same*."
      },
      {
       "a": [
        "equal"
       ],
       "why": "«Одинаковый» в этой конструкции — *the same*."
      }
     ],
     "other": "the ___ — «такой же».",
     "retry": {
      "q": "Kate and her best friend have the ___ birthday!",
      "answers": [
       "same"
      ],
      "why": "«Один и тот же день рождения» — *the same* birthday.",
      "wrong": [
       {
        "a": [
         "as",
         "like"
        ],
        "why": "После the нужно слово «такой же» — *same*."
       },
       {
        "a": [
         "equal"
        ],
        "why": "«Одинаковый» в этой конструкции — *the same*."
       }
      ],
      "other": "the ___ — «такой же»."
     }
    },
    {
     "q": "Is your new laptop the same ___ mine?",
     "answers": [
      "as"
     ],
     "why": "the same *as* — «такой же, как».",
     "wrong": [
      {
       "a": [
        "like"
       ],
       "why": "После the same ставят *as*, а не like."
      },
      {
       "a": [
        "than",
        "then"
       ],
       "why": "*than* — после сравнительной степени. После the same — *as*."
      }
     ],
     "other": "Слово после the same.",
     "retry": {
      "q": "My timetable isn't the same ___ yours.",
      "answers": [
       "as"
      ],
      "why": "the same *as* — «такое же, как».",
      "wrong": [
       {
        "a": [
         "like"
        ],
        "why": "После the same ставят *as*, а не like."
       },
       {
        "a": [
         "than",
         "then"
        ],
        "why": "*than* — после сравнительной степени. После the same — *as*."
       }
      ],
      "other": "Слово после the same."
     }
    },
    {
     "q": "This flat is three times ___ big as our old one.",
     "answers": [
      "as"
     ],
     "why": "three times *as* big *as* — «в три раза больше».",
     "wrong": [
      {
       "a": [
        "more"
       ],
       "why": "После three times — *as* + обычная форма + as."
      },
      {
       "a": [
        "so"
       ],
       "why": "Здесь утверждение: three times *as* big as."
      }
     ],
     "other": "Первое слово конструкции as … as.",
     "retry": {
      "q": "The plane ticket was twice ___ expensive as the train ticket.",
      "answers": [
       "as"
      ],
      "why": "twice *as* expensive *as* — «в два раза дороже».",
      "wrong": [
       {
        "a": [
         "more"
        ],
        "why": "После twice — *as* + обычная форма + as."
       },
       {
        "a": [
         "so"
        ],
        "why": "Здесь утверждение: twice *as* expensive as."
       }
      ],
      "other": "Первое слово конструкции as … as."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "the same — с as; twice / half / three times — с as + обычная форма + as.",
   "items": [
    {
     "q": "Четыре фразы составлены правильно. Одна — с ошибкой. Найди её.",
     "cards": [
      {
       "t": "the same as",
       "why": "Верно: the same + as."
      },
      {
       "t": "twice as tall as",
       "why": "Верно: twice + as + обычная форма + as."
      },
      {
       "t": "half as long as",
       "why": "Верно: half + as + обычная форма + as."
      },
      {
       "t": "three times as fast as",
       "why": "Верно: three times + as + обычная форма + as."
      },
      {
       "t": "twice taller than",
       "why": "Ошибка: нужно *twice as tall as*.",
       "ok": true
      }
     ],
     "why": "twice / half / three times + as … as; the same + as.",
     "retry": {
      "q": "Четыре фразы составлены правильно. Одна — с ошибкой. Найди её.",
      "cards": [
       {
        "t": "the same age as",
        "why": "Верно: the same + слово + as."
       },
       {
        "t": "half as heavy as",
        "why": "Верно: half + as + обычная форма + as."
       },
       {
        "t": "four times as big as",
        "why": "Верно: four times + as + обычная форма + as."
       },
       {
        "t": "twice as much as",
        "why": "Верно: twice + as much as."
       },
       {
        "t": "the same like",
        "why": "Ошибка: после the same — *as*: the same as.",
        "ok": true
       }
      ],
      "why": "the same + as; twice / half / four times + as … as."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи одним предложением",
   "say": "Сравни два факта одной фразой.",
   "hint": "Одинаково — the same … as. В два раза больше — twice as … as, в два раза меньше — half as … as.",
   "items": [
    {
     "src": "Ann is 15. Her cousin is 15 too.",
     "task": "Начни так: Ann is the same …",
     "answers": [
      "Ann is the same age as her cousin."
     ],
     "why": "Одинаковый возраст — *the same age as*.",
     "wrong": [
      {
       "a": [
        "Ann is the same age like her cousin."
       ],
       "why": "После the same — *as*, а не like."
      },
      {
       "a": [
        "Ann is same age as her cousin."
       ],
       "why": "same — всегда с *the*."
      }
     ],
     "other": "the same + слово + as.",
     "retry": {
      "src": "My bag is black. Your bag is black too.",
      "task": "Начни так: My bag is the same …",
      "answers": [
       "My bag is the same colour as yours.",
       "My bag is the same colour as your bag.",
       "My bag is the same color as yours.",
       "My bag is the same color as your bag."
      ],
      "why": "Одинаковый цвет — *the same colour as*.",
      "wrong": [
       {
        "a": [
         "My bag is the same colour like yours.",
         "My bag is the same colour like your bag."
        ],
        "why": "После the same — *as*, а не like."
       }
      ],
      "other": "the same + слово + as."
     }
    },
    {
     "src": "Our garden is 50 m². Their garden is 100 m².",
     "task": "Начни так: Their garden is twice …",
     "answers": [
      "Their garden is twice as big as ours.",
      "Their garden is twice as big as our garden.",
      "Their garden is twice as large as ours.",
      "Their garden is twice as large as our garden."
     ],
     "why": "100 = 50 × 2 — *twice as big as*.",
     "wrong": [
      {
       "a": [
        "Their garden is twice bigger than ours.",
        "Their garden is twice bigger than our garden."
       ],
       "why": "После twice — *as* + обычная форма + *as*: twice as big as."
      },
      {
       "a": [
        "Their garden is twice as bigger as ours.",
        "Their garden is twice as bigger as our garden."
       ],
       "why": "Между as … as — обычная форма: *big*."
      }
     ],
     "other": "twice + as + обычная форма + as.",
     "retry": {
      "src": "My train journey takes 30 minutes. Yours takes an hour.",
      "task": "Начни так: My journey is half …",
      "answers": [
       "My journey is half as long as yours.",
       "My journey is half as long as your journey."
      ],
      "why": "30 минут — половина часа: *half as long as*.",
      "wrong": [
       {
        "a": [
         "My journey is half shorter than yours.",
         "My journey is half shorter than your journey."
        ],
        "why": "После half — *as* + обычная форма + *as*: half as long as."
       },
       {
        "a": [
         "My journey is half as longer as yours.",
         "My journey is half as short as yours."
        ],
        "why": "Между as … as — обычная форма от «длинный»: half as *long* as."
       }
      ],
      "other": "half + as + обычная форма + as."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Двойняшки на работе",
   "hint": "the same … as; twice / three times / half + as … as.",
   "items": [
    {
     "names": [
      "Jack",
      "Emma"
     ],
     "scene": "Эмма и Джек — двойняшки. Летом они впервые подрабатывают и сравнивают свои работы.",
     "lines": [
      {
       "who": 0,
       "t": "So, how's your new job at the pet shop?"
      },
      {
       "who": 1,
       "t": "I love it! And I get the same pay ___ you at the café.",
       "opts": [
        {
         "t": "as",
         "ok": true,
         "why": "the same … *as* — «столько же, сколько»."
        },
        {
         "t": "like",
         "why": "После the same ставят *as*, а не like."
        },
        {
         "t": "than",
         "why": "*than* — после сравнительной степени. После the same — *as*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Really? But I work ___ as many hours as you — forty, not twenty!",
       "opts": [
        {
         "t": "twice",
         "ok": true,
         "why": "40 = 20 × 2 — *twice* as many hours as."
        },
        {
         "t": "two",
         "why": "«В два раза» — *twice*, а не two."
        },
        {
         "t": "double",
         "why": "Перед as … as «в два раза» — *twice*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Well, my shop is ___ as far from home as your café. It takes me thirty minutes to get there, and you need only ten.",
       "opts": [
        {
         "t": "three times",
         "ok": true,
         "why": "30 = 10 × 3 — *three times* as far as."
        },
        {
         "t": "third times",
         "why": "«Три раза» — *three times*, а не third (третий)."
        },
        {
         "t": "three time",
         "why": "Раз три — значит, *times* с -s."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK, OK. And we both finish at the ___ time, right?",
       "opts": [
        {
         "t": "same",
         "ok": true,
         "why": "«В одно и то же время» — at *the same* time."
        },
        {
         "t": "like",
         "why": "После the нужно слово «такой же» — *same*."
        },
        {
         "t": "equal",
         "why": "«Одинаковый» в этой конструкции — *the same*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, at six. And my boss is half ___ strict as yours!",
       "opts": [
        {
         "t": "as",
         "ok": true,
         "why": "half *as* strict *as* — «вдвое менее строгий»."
        },
        {
         "t": "so",
         "why": "После half — *as*: half as strict as."
        },
        {
         "t": "more",
         "why": "После half — *as* + обычная форма + as."
        }
       ]
      },
      {
       "who": 0,
       "t": "Lucky you!"
      }
     ],
     "why": "the same pay as; twice as many hours as; three times as far as; the same time; half as strict as.",
     "retry": {
      "names": [
       "Dad",
       "Lily"
      ],
      "scene": "Лили выбирает курсы английского, а папа помогает сравнить два варианта.",
      "lines": [
       {
        "who": 0,
        "t": "So, which course do you like — the online one or the evening one?"
       },
       {
        "who": 1,
        "t": "The evening course costs ___ as much as the online one — £400, not £200.",
        "opts": [
         {
          "t": "twice",
          "ok": true,
          "why": "400 = 200 × 2 — *twice* as much as."
         },
         {
          "t": "two",
          "why": "«В два раза» — *twice*, а не two."
         },
         {
          "t": "double",
          "why": "Перед as … as «в два раза» — *twice*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Hmm. Are the lessons the same length ___ the online ones?",
        "opts": [
         {
          "t": "as",
          "ok": true,
          "why": "the same … *as* — «такой же длины, как»."
         },
         {
          "t": "like",
          "why": "После the same ставят *as*, а не like."
         },
         {
          "t": "than",
          "why": "*than* — после сравнительной степени. После the same — *as*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, they're ___ as long — ninety minutes, not thirty!",
        "opts": [
         {
          "t": "three times",
          "ok": true,
          "why": "90 = 30 × 3 — *three times* as long."
         },
         {
          "t": "third times",
          "why": "«Три раза» — *three times*, а не third (третий)."
         },
         {
          "t": "three time",
          "why": "Раз три — значит, *times* с -s."
         }
        ]
       },
       {
        "who": 0,
        "t": "And the online course is ___ as long — three months, not six.",
        "opts": [
         {
          "t": "half",
          "ok": true,
          "why": "3 — половина от 6: *half* as long."
         },
         {
          "t": "twice",
          "why": "Наоборот: онлайн-курс короче. Вдвое короче — *half* as long."
         },
         {
          "t": "half of",
          "why": "После half сразу *as*: half as long."
         }
        ]
       },
       {
        "who": 1,
        "t": "True, but I get the ___ certificate at the end.",
        "opts": [
         {
          "t": "same",
          "ok": true,
          "why": "«Тот же сертификат» — *the same* certificate."
         },
         {
          "t": "like",
          "why": "После the нужно слово «такой же» — *same*."
         },
         {
          "t": "equal",
          "why": "«Тот же самый» — *the same*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Then the online course sounds better to me!"
       }
      ],
      "why": "twice as much as; the same length as; three times as long; half as long; the same certificate."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Во сколько раз?",
   "hint": "Ищи слова, которые говорят, *во сколько раз* больше или меньше: twice, three times, half. «Такой же» и «намного» — не то.",
   "items": [
    {
     "task": "Нажми на все слова, которые показывают, *во сколько раз* что-то больше или меньше. Если это два слова (three times) — отметь оба.",
     "text": "Our new school is twice as big as the old one, and the sports hall is three times as long. The canteen is half as noisy, and lunch costs the same as before. The library is much bigger too.",
     "ok": [
      4,
      16,
      17,
      23
     ],
     "notes": {
      "30": "the same — «такой же», это не «во сколько раз».",
      "36": "much bigger — «намного больше», но не сказано, во сколько раз.",
      "4": "twice — в два раза.",
      "16": "three times — в три раза, отмечаем оба слова.",
      "17": "three times — в три раза.",
      "23": "half — в два раза меньше."
     },
     "why": "Во сколько раз: twice, three times, half. the same — «такой же», much — «намного».",
     "retry": {
      "task": "Нажми на все слова, которые показывают, *во сколько раз* что-то больше или меньше. Если это два слова (four times) — отметь оба.",
      "text": "My new job pays twice as much as my old one, but the office is four times as far from my home. My new boss is half as strict, and I work the same hours as before. The coffee is much better too.",
      "ok": [
       4,
       15,
       16,
       26
      ],
      "notes": {
       "33": "the same — «такой же», это не «во сколько раз».",
       "6": "much better — «намного лучше», но не сказано, во сколько раз.",
       "4": "twice — в два раза.",
       "15": "four times — в четыре раза, отмечаем оба слова.",
       "16": "four times — в четыре раза.",
       "26": "half — в два раза меньше."
      },
      "why": "Во сколько раз: twice, four times, half. the same — «такой же», much — «намного»."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Исправление может быть из двух слов.",
   "hint": "the same — с the и с as. Между as … as — обычная форма.",
   "items": [
    {
     "s": "I'm in the same class like Tom.",
     "bad": 5,
     "fix": [
      "as"
     ],
     "why": "После the same — *as*.",
     "wrong": [
      {
       "a": [
        "than",
        "then"
       ],
       "why": "После the same — *as*."
      }
     ],
     "pick": {
      "3": "the same — верно. Ошибка дальше.",
      "4": "class — верно."
     },
     "retry": {
      "s": "Mike has got the same phone like me.",
      "bad": 6,
      "fix": [
       "as"
      ],
      "why": "После the same — *as*.",
      "wrong": [
       {
        "a": [
         "than",
         "then"
        ],
        "why": "После the same — *as*."
       }
      ],
      "pick": {
       "4": "the same — верно. Ошибка дальше.",
       "5": "phone — верно."
      }
     }
    },
    {
     "s": "Their house is twice as bigger as ours.",
     "bad": 5,
     "fix": [
      "big"
     ],
     "why": "Между as … as — обычная форма: twice as *big* as.",
     "wrong": [
      {
       "a": [
        "biggest",
        "more big",
        "large"
       ],
       "why": "Между as … as — обычная форма от big: *big*."
      }
     ],
     "pick": {
      "3": "twice — верно.",
      "4": "as — верно: as … as."
     },
     "retry": {
      "s": "This exam was three times as longer as the last one.",
      "bad": 6,
      "fix": [
       "long"
      ],
      "why": "Между as … as — обычная форма: three times as *long* as.",
      "wrong": [
       {
        "a": [
         "longest",
         "more long"
        ],
        "why": "Между as … as — обычная форма: *long*."
       }
      ],
      "pick": {
       "4": "three times — верно.",
       "5": "as — верно: as … as."
      }
     }
    },
    {
     "s": "My bike is same as yours.",
     "bad": 3,
     "fix": [
      "the same"
     ],
     "why": "same — всегда с *the*: *the same* as.",
     "wrong": [
      {
       "a": [
        "like",
        "similar"
       ],
       "why": "Нужно «такой же, как»: *the same* as."
      }
     ],
     "pick": {
      "4": "as — верно: the same as.",
      "5": "yours — верно."
     },
     "retry": {
      "s": "We have same English teacher as last year.",
      "bad": 2,
      "fix": [
       "the same"
      ],
      "why": "same — всегда с *the*: *the same* English teacher.",
      "wrong": [
       {
        "a": [
         "a same",
         "like"
        ],
        "why": "Нужно *the same*."
       }
      ],
      "pick": {
       "5": "as — верно: the same … as.",
       "4": "teacher — верно."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "twice / three times + as + обычная форма + as. the same + слово + as.",
   "items": [
    {
     "ru": "Мой брат в два раза старше меня.",
     "words": [
      "My",
      "brother",
      "is",
      "twice",
      "as",
      "old",
      "as",
      "me"
     ],
     "extra": [
      "than"
     ],
     "answer": "My brother is twice as old as me.",
     "alt": [],
     "why": "twice + as old as.",
     "extraWhy": {
      "than": "После twice — as … *as*, than не нужен."
     },
     "other": "Начни с My brother is …",
     "retry": {
      "ru": "Этот учебник в три раза дороже того.",
      "words": [
       "This",
       "textbook",
       "is",
       "three",
       "times",
       "as",
       "expensive",
       "as",
       "that",
       "one"
      ],
      "extra": [
       "more"
      ],
      "answer": "This textbook is three times as expensive as that one.",
      "alt": [],
      "why": "three times + as expensive as.",
      "extraWhy": {
       "more": "После three times — as + обычная форма + as, more не нужен."
      },
      "other": "Начни с This textbook is …"
     }
    },
    {
     "ru": "Я хожу в ту же школу, что и моя мама когда-то.",
     "words": [
      "I",
      "go",
      "to",
      "the",
      "same",
      "school",
      "as",
      "my",
      "mum",
      "did"
     ],
     "extra": [
      "like"
     ],
     "answer": "I go to the same school as my mum did.",
     "alt": [],
     "why": "the same + слово + as.",
     "extraWhy": {
      "like": "После the same — *as*, а не like."
     },
     "other": "Начни с I go to …",
     "retry": {
      "ru": "У Анны такая же сумка, как у меня.",
      "words": [
       "Anna",
       "has",
       "the",
       "same",
       "bag",
       "as",
       "me"
      ],
      "extra": [
       "like"
      ],
      "answer": "Anna has the same bag as me.",
      "alt": [],
      "why": "the same + слово + as.",
      "extraWhy": {
       "like": "После the same — *as*, а не like."
      },
      "other": "Начни с Anna has …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Без ошибок?",
   "hint": "the same — с the и as. twice / half / three times + as … as с обычной формой.",
   "items": [
    {
     "q": "Правильно ли составлено каждое предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "the same … as; twice as long as; half as big as; three times as expensive as.",
     "rows": [
      {
       "s": "Kate is the same age as her best friend.",
       "ok": true,
       "why": "the same + слово + as — верно.",
       "brief": "the same age as — верно."
      },
      {
       "s": "This film is twice longer than that one.",
       "ok": false,
       "why": "Нужно *twice as long as* that one.",
       "brief": "Нужно twice as long as."
      },
      {
       "s": "My room is half as big as yours.",
       "ok": true,
       "why": "half + as big as — верно.",
       "brief": "half as big as — верно."
      },
      {
       "s": "I've got the same trainers like you.",
       "ok": false,
       "why": "После the same — *as*: the same trainers as you.",
       "brief": "Нужно as."
      },
      {
       "s": "A taxi is three times as expensive as the bus.",
       "ok": true,
       "why": "three times + as expensive as — верно.",
       "brief": "three times as … as — верно."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено каждое предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "twice as big as; the same as; half as much as; three times as big as; the same … as.",
      "rows": [
       {
        "s": "Our new flat is twice as big as the old one.",
        "ok": true,
        "why": "twice + as big as — верно.",
        "brief": "twice as big as — верно."
       },
       {
        "s": "Her dress is same as mine.",
        "ok": false,
        "why": "same — с *the*: the same as mine.",
        "brief": "Нужно the same."
       },
       {
        "s": "This job pays half as much as my old one.",
        "ok": true,
        "why": "half + as much as — верно.",
        "brief": "half as much as — верно."
       },
       {
        "s": "My school is three times as bigger as yours.",
        "ok": false,
        "why": "Между as … as — обычная форма: as *big* as.",
        "brief": "Нужно as big as."
       },
       {
        "s": "We have the same History teacher as last year.",
        "ok": true,
        "why": "the same + слово + as — верно.",
        "brief": "the same … as — верно."
       }
      ]
     }
    }
   ]
  }
 ]
};
