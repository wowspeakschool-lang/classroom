/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-past-perfect",
 "grade": 8,
 "group": "10+",
 "module": "Module 3 · Great Minds",
 "topic": "Past Perfect",
 "title": "Past Perfect: had + V3 — what had happened before",
 "video": "10+/10+/Past Tenses Review + travel and holidays/25.09 Webinar 10+ Past Tenses review + travel, holidays.mp4",
 "memo": {
  "rule": "Рассказываем о прошлом и хотим показать, что одно случилось *ещё раньше* другого? Для более раннего действия — {o:had} + {b:V3} (третья форма глагола).",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "{g:+}",
     "{o:had} + {b:V3}\nI'd, she'd = I had, she had",
     "She {o:had} {b:left}.\nОна (уже) ушла."
    ],
    [
     "{r:−}",
     "{r:hadn't} + {b:V3}",
     "She {r:hadn't} {b:left}.\nОна (ещё) не ушла."
    ]
   ]
  },
  "tables": [
   {
    "title": "Что было раньше?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "всё вместе",
      "When I {b:arrived}, the film {o:had started}.\nКогда я пришёл, фильм уже начался."
     ],
     [
      "{o:1} раньше",
      "the film {o:had started}\n{o:had} + V3"
     ],
     [
      "{b:2} позже",
      "I {b:arrived}\nобычное прошедшее (V2)"
     ]
    ]
   },
   {
    "title": "V3 — третья форма",
    "head": [
     "Глагол",
     "V3"
    ],
    "rows": [
     [
      "правильные: finish, invent",
      "finish{b:ed}, invent{b:ed}"
     ],
     [
      "неправильные: go, see, write, leave",
      "{b:gone}, {b:seen}, {b:written}, {b:left}\n(3-я колонка таблицы)"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "When we arrived, the train has left.",
    "good": "When we arrived, the train had left.",
    "why": "Это прошлое: *had*, а не has."
   },
   {
    "bad": "She had went home.",
    "good": "She had gone home.",
    "why": "После had — третья форма (gone), не вторая."
   },
   {
    "bad": "By 5 o'clock we finished the project.",
    "good": "By 5 o'clock we had finished the project.",
    "why": "«К моменту в прошлом» — had + V3."
   }
  ],
  "remember": "{o:had} — одно на всех (I, he, they), а после него всегда {b:V3}: had {b:gone}, had {b:seen}, had {b:finished}.",
  "note": "Слова-подсказки: before, after, already, just, by (by 5 o'clock), by the time, when, never.",
  "examples": [
   {
    "en": "Roy had fallen asleep before his parents returned home.",
    "ru": "Рой заснул ещё до того, как родители вернулись домой."
   },
   {
    "en": "When I got to the lab, the experiment had already started.",
    "ru": "Когда я пришёл в лабораторию, эксперимент уже начался."
   },
   {
    "en": "By the end of the year, the inventor had built his first robot.",
    "ru": "К концу года изобретатель построил своего первого робота."
   },
   {
    "en": "She had never seen a real telescope before.",
    "ru": "Она никогда раньше не видела настоящий телескоп."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Найди третью форму (V3)",
   "hint": "V3 — третья колонка таблицы неправильных глаголов: go — went — *gone*.",
   "items": [
    {
     "pairs": [
      {
       "l": "write",
       "r": "written",
       "why": "write — wrote — *written*."
      },
      {
       "l": "build",
       "r": "built",
       "why": "build — built — *built*."
      },
      {
       "l": "see",
       "r": "seen",
       "why": "see — saw — *seen*."
      },
      {
       "l": "find",
       "r": "found",
       "why": "find — found — *found*."
      },
      {
       "l": "go",
       "r": "gone",
       "why": "go — went — *gone*."
      },
      {
       "l": "do",
       "r": "done",
       "why": "do — did — *done*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "take",
        "r": "taken",
        "why": "take — took — *taken*."
       },
       {
        "l": "give",
        "r": "given",
        "why": "give — gave — *given*."
       },
       {
        "l": "leave",
        "r": "left",
        "why": "leave — left — *left*."
       },
       {
        "l": "think",
        "r": "thought",
        "why": "think — thought — *thought*."
       },
       {
        "l": "break",
        "r": "broken",
        "why": "break — broke — *broken*."
       },
       {
        "l": "begin",
        "r": "begun",
        "why": "begin — began — *begun*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "Что случилось *раньше* другого события в прошлом — *had + V3*. После had — третья форма: gone, seen, written, finished.",
   "items": [
    {
     "q": "When I got to the lab, the experiment ___.",
     "opts": [
      {
       "t": "had already started",
       "ok": true,
       "why": "Эксперимент начался *раньше*, чем я пришёл: had + V3."
      },
      {
       "t": "has already started",
       "why": "*has* — о настоящем. Мы рассказываем о прошлом: *had* already started."
      },
      {
       "t": "already starts",
       "why": "Это настоящее время. Эксперимент начался раньше, чем я пришёл, — *had already started*."
      }
     ],
     "retry": {
      "q": "By the time the reporters arrived, the scientist ___ the lab.",
      "opts": [
       {
        "t": "had left",
        "ok": true,
        "why": "Учёная ушла *раньше*, чем пришли репортёры: had + V3."
       },
       {
        "t": "has left",
        "why": "*has* — о настоящем. Здесь прошлое: *had left*."
       },
       {
        "t": "leaves",
        "why": "Это настоящее время. Она ушла раньше, чем пришли репортёры, — *had left*."
       }
      ]
     }
    },
    {
     "q": "She ___ the results before she sent the report.",
     "opts": [
      {
       "t": "had checked",
       "ok": true,
       "why": "Сначала проверила, потом отправила: had + V3 (checked)."
      },
      {
       "t": "had check",
       "why": "После had нужна третья форма: *had checked*."
      },
      {
       "t": "has checked",
       "why": "*has* — о настоящем. Здесь прошлое (sent): *had checked*."
      }
     ],
     "retry": {
      "q": "They went home after they ___ the experiment.",
      "opts": [
       {
        "t": "had finished",
        "ok": true,
        "why": "Сначала закончили, потом пошли домой: had + V3 (finished)."
       },
       {
        "t": "had finish",
        "why": "После had нужна третья форма: *had finished*."
       },
       {
        "t": "have finished",
        "why": "*have* — о настоящем. Здесь прошлое (went): *had finished*."
       }
      ]
     }
    },
    {
     "q": "Tom ___ a real telescope before his visit to the observatory.",
     "opts": [
      {
       "t": "had never seen",
       "ok": true,
       "why": "До поездки (раньше неё) он никогда не видел: had never + V3 (seen)."
      },
      {
       "t": "had never saw",
       "why": "*saw* — вторая форма. После had — третья: *had never seen*."
      },
      {
       "t": "has never seen",
       "why": "*has* — о настоящем. Здесь прошлое: *had never seen*."
      }
     ],
     "retry": {
      "q": "Ann was nervous because she ___ a speech before.",
      "opts": [
       {
        "t": "had never given",
        "ok": true,
        "why": "До того дня она никогда не выступала: had never + V3 (given)."
       },
       {
        "t": "had never gave",
        "why": "*gave* — вторая форма. После had — третья: *had never given*."
       },
       {
        "t": "has never given",
        "why": "*has* — о настоящем. Здесь прошлое (was nervous): *had never given*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь глагол в Past Perfect",
   "hint": "Что случилось *раньше* другого события в прошлом — *had + V3*. После had — третья форма: gone, seen, written, finished.",
   "items": [
    {
     "q": "When we arrived at the museum, it ___ (close).",
     "answers": [
      "had closed",
      "had already closed"
     ],
     "why": "Музей закрылся *раньше*, чем мы пришли: *had closed*.",
     "wrong": [
      {
       "a": [
        "closed"
       ],
       "why": "Так получится, что музей закрылся, когда мы пришли. А он закрылся раньше — *had closed*."
      },
      {
       "a": [
        "has closed"
       ],
       "why": "*has* — о настоящем. Здесь прошлое: *had closed*."
      },
      {
       "a": [
        "had close"
       ],
       "why": "После had — третья форма: *closed*."
      }
     ],
     "other": "Нужно два слова: had + V3.",
     "retry": {
      "q": "When Dad got to the station, the train ___ (leave).",
      "answers": [
       "had left",
       "had already left"
      ],
      "why": "Поезд ушёл *раньше*, чем пришёл папа: *had left*.",
      "wrong": [
       {
        "a": [
         "left"
        ],
        "why": "Так получится, что поезд ушёл в ту же минуту. А он ушёл раньше — *had left*."
       },
       {
        "a": [
         "had leaved"
        ],
        "why": "*leave* — неправильный глагол: leave — left — *left*."
       },
       {
        "a": [
         "has left"
        ],
        "why": "*has* — о настоящем. Здесь прошлое: *had left*."
       }
      ],
      "other": "Нужно два слова: had + V3."
     }
    },
    {
     "q": "By the end of the year, the inventor ___ (build) his first robot.",
     "answers": [
      "had built"
     ],
     "why": "*By the end of the year* — к моменту в прошлом: *had built*.",
     "wrong": [
      {
       "a": [
        "built"
       ],
       "why": "*By* + момент в прошлом — «к тому времени»: нужно *had built*."
      },
      {
       "a": [
        "had builded"
       ],
       "why": "*build* — неправильный глагол: build — built — *built*."
      }
     ],
     "other": "Нужно два слова: had + V3.",
     "retry": {
      "q": "By 10 o'clock, Kate ___ (write) her project.",
      "answers": [
       "had written"
      ],
      "why": "*By 10 o'clock* — к моменту в прошлом: *had written*.",
      "wrong": [
       {
        "a": [
         "wrote"
        ],
        "why": "*By* + момент в прошлом — «к тому времени»: нужно *had written*."
       },
       {
        "a": [
         "had wrote"
        ],
        "why": "*wrote* — вторая форма. После had — третья: *written*."
       },
       {
        "a": [
         "had writed"
        ],
        "why": "*write* — неправильный глагол: write — wrote — *written*."
       }
      ],
      "other": "Нужно два слова: had + V3."
     }
    },
    {
     "q": "I ___ (not / see) the film before, so I wanted to watch it.",
     "answers": [
      "hadn't seen",
      "had not seen"
     ],
     "why": "Раньше (до того момента) не видел: *hadn't seen*.",
     "wrong": [
      {
       "a": [
        "didn't see"
       ],
       "why": "Речь о том, что было *до* момента в прошлом: *hadn't seen*."
      },
      {
       "a": [
        "hadn't saw",
        "had not saw"
       ],
       "why": "*saw* — вторая форма. После hadn't — третья: *seen*."
      },
      {
       "a": [
        "haven't seen"
       ],
       "why": "*haven't* — о настоящем. Здесь прошлое (wanted): *hadn't seen*."
      }
     ],
     "other": "Отрицание: hadn't + V3.",
     "retry": {
      "q": "She ___ (not / meet) him before the party.",
      "answers": [
       "hadn't met",
       "had not met"
      ],
      "why": "До вечеринки (раньше неё) не встречала: *hadn't met*.",
      "wrong": [
       {
        "a": [
         "didn't meet"
        ],
        "why": "Речь о том, что было *до* вечеринки: *hadn't met*."
       },
       {
        "a": [
         "hadn't meeted",
         "had not meeted"
        ],
        "why": "*meet* — неправильный глагол: meet — met — *met*."
       },
       {
        "a": [
         "hasn't met"
        ],
        "why": "*hasn't* — о настоящем. Здесь прошлое: *hadn't met*."
       }
      ],
      "other": "Отрицание: hadn't + V3."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что было раньше?",
   "hint": "Past Perfect — *had + V3*. Отмечай глагол в третьей форме, который стоит после had.",
   "items": [
    {
     "task": "Нажми на глаголы в третьей форме после had — это то, что случилось раньше.",
     "text": "When Professor Green came back to his lab, he couldn't believe his eyes. Someone had opened the window, and the wind had blown all his papers onto the floor. His cat had knocked over a bottle of ink too.",
     "ok": [
      15,
      22,
      32
     ],
     "notes": {
      "3": "*came* — обычное прошедшее (V2): профессор вернулся *позже* всего остального.",
      "10": "*couldn't believe* — это позже: он увидел беспорядок, когда вернулся.",
      "14": "*had* — помощник. Нажми на глагол в третьей форме после него."
     },
     "why": "Раньше случилось: had opened, had blown, had knocked. А came back и couldn't believe — позже, это обычное прошедшее время.",
     "retry": {
      "task": "Нажми на глаголы в третьей форме после had — это то, что случилось раньше.",
      "text": "By the time the reporters arrived, the scientist had left the building. She had finished her experiment an hour before. The reporters were angry because they had missed her.",
      "ok": [
       9,
       14,
       27
      ],
      "notes": {
       "5": "*arrived* — обычное прошедшее (V2): репортёры пришли *позже*.",
       "22": "*were angry* — это позже: они рассердились, когда пришли.",
       "8": "*had* — помощник. Нажми на глагол в третьей форме после него."
      },
      "why": "Раньше случилось: had left, had finished, had missed. А arrived и were — позже, это обычное прошедшее время."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Научная выставка",
   "hint": "Что случилось *раньше* другого события в прошлом — *had + V3*. После had — третья форма: gone, seen, written, finished.",
   "items": [
    {
     "names": [
      "Max",
      "Lily"
     ],
     "scene": "Макс опоздал на школьную научную выставку и расспрашивает Лили.",
     "lines": [
      {
       "who": 0,
       "t": "How was the science fair? I only came at the end."
      },
      {
       "who": 1,
       "t": "It was great! But when you arrived, the best show ___.",
       "opts": [
        {
         "t": "had already finished",
         "ok": true,
         "why": "Шоу закончилось *раньше*, чем пришёл Макс: had + V3."
        },
        {
         "t": "has already finished",
         "why": "*has* — о настоящем. Здесь прошлое: *had already finished*."
        },
        {
         "t": "already finishes",
         "why": "Это настоящее время. Шоу закончилось раньше — *had already finished*."
        }
       ]
      },
      {
       "who": 0,
       "t": "I know. I was late because I ___ my ticket at home.",
       "opts": [
        {
         "t": "had left",
         "ok": true,
         "why": "Сначала оставил билет, потом опоздал: *had left*."
        },
        {
         "t": "have left",
         "why": "*have* — о настоящем. Здесь прошлое (was late): *had left*."
        },
        {
         "t": "had leave",
         "why": "После had — третья форма: *left*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh no! Did you see Sam's robot? He ___ it all by himself.",
       "opts": [
        {
         "t": "had built",
         "ok": true,
         "why": "Робота он построил *раньше* выставки: *had built*."
        },
        {
         "t": "had builded",
         "why": "*build* — неправильный глагол: built."
        },
        {
         "t": "had build",
         "why": "После had — третья форма: *built*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes! I ___ such a clever robot before.",
       "opts": [
        {
         "t": "had never seen",
         "ok": true,
         "why": "До того дня никогда не видел: *had never seen*."
        },
        {
         "t": "had never saw",
         "why": "*saw* — вторая форма. После had — третья: *seen*."
        }
       ]
      }
     ],
     "why": "Что случилось раньше другого события в прошлом — had + V3.",
     "retry": {
      "names": [
       "Anna",
       "Dan"
      ],
      "scene": "Анна рассказывает Дэну про поездку в музей науки.",
      "lines": [
       {
        "who": 0,
        "t": "We went to the Science Museum yesterday, but when we got there, it ___.",
        "opts": [
         {
          "t": "had closed",
          "ok": true,
          "why": "Музей закрылся *раньше*, чем они приехали: *had closed*."
         },
         {
          "t": "has closed",
          "why": "*has* — о настоящем. Здесь прошлое: *had closed*."
         },
         {
          "t": "had close",
          "why": "После had — третья форма: *closed*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh no! What about your guide?"
       },
       {
        "who": 0,
        "t": "By the time we found him, he ___ home.",
        "opts": [
         {
          "t": "had gone",
          "ok": true,
          "why": "Гид ушёл *раньше*, чем его нашли: *had gone*."
         },
         {
          "t": "had went",
          "why": "*went* — вторая форма. После had — третья: *gone*."
         },
         {
          "t": "has gone",
          "why": "*has* — о настоящем. Здесь прошлое: *had gone*."
         }
        ]
       },
       {
        "who": 1,
        "t": "What a pity!"
       },
       {
        "who": 0,
        "t": "Yes. I was sad because I ___ a real space rocket before.",
        "opts": [
         {
          "t": "had never seen",
          "ok": true,
          "why": "До того дня никогда не видела: *had never seen*."
         },
         {
          "t": "had never saw",
          "why": "*saw* — вторая форма. После had — третья: *seen*."
         }
        ]
       }
      ],
      "why": "Что случилось раньше другого события в прошлом — had + V3."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини два предложения",
   "hint": "Действие, которое было *раньше*, — had + V3. Позднее — обычное прошедшее (V2).",
   "items": [
    {
     "src": "The film started. Then we arrived at the cinema.",
     "task": "Начни с When we arrived at the cinema, …",
     "answers": [
      "When we arrived at the cinema, the film had started.",
      "When we arrived at the cinema, the film had already started."
     ],
     "why": "Фильм начался *раньше*: the film *had started*.",
     "wrong": [
      {
       "a": [
        "When we arrived at the cinema, the film started."
       ],
       "why": "Так получится, что фильм начался в тот момент, когда мы вошли. А он начался раньше — *had started*."
      },
      {
       "a": [
        "When we arrived at the cinema, the film has started.",
        "When we arrived at the cinema, the film has already started."
       ],
       "why": "*has* — о настоящем. Здесь прошлое: *had started*."
      }
     ],
     "other": "Вторая часть: the film + had + V3.",
     "retry": {
      "src": "The guests left. Then Mum came home.",
      "task": "Начни с When Mum came home, …",
      "answers": [
       "When Mum came home, the guests had left.",
       "When Mum came home, the guests had already left."
      ],
      "why": "Гости ушли *раньше*: the guests *had left*.",
      "wrong": [
       {
        "a": [
         "When Mum came home, the guests left."
        ],
        "why": "Так получится, что гости ушли, как только мама пришла. А они ушли раньше — *had left*."
       },
       {
        "a": [
         "When Mum came home, the guests have left.",
         "When Mum came home, the guests had leaved."
        ],
        "why": "Нужно *had* + третья форма leave — *left*."
       }
      ],
      "other": "Вторая часть: the guests + had + V3."
     }
    },
    {
     "src": "Tom did all his homework. Then his friends called.",
     "task": "Начни с By the time his friends called, …",
     "answers": [
      "By the time his friends called, Tom had done all his homework.",
      "By the time his friends called, Tom had already done all his homework."
     ],
     "why": "*By the time* — «к тому времени, как»: Tom *had done*.",
     "wrong": [
      {
       "a": [
        "By the time his friends called, Tom did all his homework."
       ],
       "why": "После *by the time* для более раннего действия нужно *had done*."
      },
      {
       "a": [
        "By the time his friends called, Tom had did all his homework.",
        "By the time his friends called, Tom has done all his homework."
       ],
       "why": "Нужно *had* + третья форма do — *done*."
      }
     ],
     "other": "Вторая часть: Tom + had + V3.",
     "retry": {
      "src": "The scientist checked the results. Then he wrote the report.",
      "task": "Начни с By the time he wrote the report, …",
      "answers": [
       "By the time he wrote the report, the scientist had checked the results.",
       "By the time he wrote the report, the scientist had already checked the results."
      ],
      "why": "*By the time* — «к тому времени, как»: the scientist *had checked*.",
      "wrong": [
       {
        "a": [
         "By the time he wrote the report, the scientist checked the results."
        ],
        "why": "После *by the time* для более раннего действия нужно *had checked*."
       },
       {
        "a": [
         "By the time he wrote the report, the scientist has checked the results.",
         "By the time he wrote the report, the scientist had check the results."
        ],
        "why": "Нужно *had* + третья форма — *checked*."
       }
      ],
      "other": "Вторая часть: the scientist + had + V3."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Раньше или позже?",
   "hint": "Раньше — had + V3. Позже — обычное прошедшее время (V2).",
   "items": [
    {
     "cols": [
      "случилось раньше",
      "случилось позже"
     ],
     "why": "had + V3 — то, что было раньше; V2 — то, что было позже.",
     "cards": [
      {
       "t": "the train had left",
       "c": 0,
       "why": "*had left* — поезд ушёл раньше."
      },
      {
       "t": "we got to the station",
       "c": 1,
       "why": "*got* — обычное прошедшее: мы пришли позже."
      },
      {
       "t": "she had already eaten",
       "c": 0,
       "why": "*had eaten* — она поела раньше."
      },
      {
       "t": "I offered her a sandwich",
       "c": 1,
       "why": "*offered* — обычное прошедшее: я предложил позже."
      },
      {
       "t": "they had finished the test",
       "c": 0,
       "why": "*had finished* — закончили раньше."
      },
      {
       "t": "the teacher came in",
       "c": 1,
       "why": "*came* — обычное прошедшее: учитель вошёл позже."
      },
      {
       "t": "Mark had never flown before",
       "c": 0,
       "why": "*had flown* — это о времени до полёта."
      },
      {
       "t": "he got on the plane",
       "c": 1,
       "why": "*got on* — обычное прошедшее: сел в самолёт позже."
      }
     ],
     "retry": {
      "cols": [
       "случилось раньше",
       "случилось позже"
      ],
      "why": "had + V3 — то, что было раньше; V2 — то, что было позже.",
      "cards": [
       {
        "t": "the lesson had started",
        "c": 0,
        "why": "*had started* — урок начался раньше."
       },
       {
        "t": "Ann ran into the classroom",
        "c": 1,
        "why": "*ran* — обычное прошедшее: Энн вбежала позже."
       },
       {
        "t": "the shop had closed",
        "c": 0,
        "why": "*had closed* — магазин закрылся раньше."
       },
       {
        "t": "we arrived",
        "c": 1,
        "why": "*arrived* — обычное прошедшее: мы пришли позже."
       },
       {
        "t": "someone had broken the window",
        "c": 0,
        "why": "*had broken* — окно разбили раньше."
       },
       {
        "t": "Dad saw the glass",
        "c": 1,
        "why": "*saw* — обычное прошедшее: папа увидел позже."
       },
       {
        "t": "the scientist had written the report",
        "c": 0,
        "why": "*had written* — отчёт написан раньше."
       },
       {
        "t": "the reporters came",
        "c": 1,
        "why": "*came* — обычное прошедшее: репортёры пришли позже."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "had + V3; *already, never* стоят между had и V3. Одно слово в наборе лишнее.",
   "items": [
    {
     "ru": "Когда мы пришли, урок уже начался.",
     "words": [
      "When",
      "we",
      "arrived,",
      "the",
      "lesson",
      "had",
      "already",
      "started"
     ],
     "extra": [
      "has"
     ],
     "answer": "When we arrived, the lesson had already started.",
     "alt": [
      "The lesson had already started when we arrived."
     ],
     "why": "Урок начался *раньше*: had already started.",
     "wrong": [
      {
       "a": "When we arrived, the lesson already had started",
       "why": "*already* стоит между had и V3: had *already* started."
      }
     ],
     "extraWhy": {
      "has": "Это прошлое: нужно *had*, а не has."
     },
     "other": "Начни с When we arrived, …",
     "retry": {
      "ru": "Когда я позвонил, Сэм уже ушёл домой.",
      "words": [
       "When",
       "I",
       "phoned,",
       "Sam",
       "had",
       "already",
       "gone",
       "home"
      ],
      "extra": [
       "went"
      ],
      "answer": "When I phoned, Sam had already gone home.",
      "alt": [
       "Sam had already gone home when I phoned."
      ],
      "why": "Сэм ушёл *раньше*: had already gone.",
      "wrong": [
       {
        "a": "When I phoned, Sam already had gone home",
        "why": "*already* стоит между had и V3: had *already* gone."
       }
      ],
      "extraWhy": {
       "went": "После had — третья форма: *gone*, а не went."
      },
      "other": "Начни с When I phoned, …"
     }
    },
    {
     "ru": "Она никогда раньше не видела такой большой телескоп.",
     "words": [
      "She",
      "had",
      "never",
      "seen",
      "such",
      "a",
      "big",
      "telescope",
      "before"
     ],
     "extra": [
      "saw"
     ],
     "answer": "She had never seen such a big telescope before.",
     "why": "До того момента не видела: had never seen.",
     "wrong": [
      {
       "a": "She never had seen such a big telescope before",
       "why": "*never* стоит между had и V3: had *never* seen."
      }
     ],
     "extraWhy": {
      "saw": "После had — третья форма: *seen*, а не saw."
     },
     "other": "Начни с She had …",
     "retry": {
      "ru": "К пяти часам учёные закончили эксперимент.",
      "words": [
       "By",
       "five",
       "o'clock,",
       "the",
       "scientists",
       "had",
       "finished",
       "the",
       "experiment"
      ],
      "extra": [
       "have"
      ],
      "answer": "By five o'clock, the scientists had finished the experiment.",
      "alt": [
       "The scientists had finished the experiment by five o'clock."
      ],
      "why": "*By five o'clock* — к моменту в прошлом: had finished.",
      "wrong": [
       {
        "a": "By five o'clock, the scientists finished had the experiment",
        "why": "had стоит перед V3: *had finished*."
       }
      ],
      "extraWhy": {
       "have": "Это прошлое: нужно *had*, а не have."
      },
      "other": "Начни с By five o'clock, …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Что случилось *раньше* другого события в прошлом — *had + V3*. После had — третья форма: gone, seen, written, finished.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Что случилось *раньше* другого события в прошлом — *had + V3*. После had — третья форма: gone, seen, written, finished.",
     "rows": [
      {
       "s": "When I got home, my parents had already had dinner.",
       "ok": true,
       "why": "*had had* — это не ошибка: had + V3 от have (had). Ужинали раньше. Всё верно.",
       "brief": "had + had (V3 от have)."
      },
      {
       "s": "She had wrote the letter before lunch.",
       "ok": false,
       "why": "После had — третья форма: She had *written* the letter…",
       "brief": "Нужно written."
      },
      {
       "s": "By 2010, the company had built three factories.",
       "ok": true,
       "why": "*By 2010* — к моменту в прошлом: had built. Всё верно.",
       "brief": "by + год — had + V3."
      },
      {
       "s": "When we arrived, the concert has started.",
       "ok": false,
       "why": "Это прошлое: the concert *had* started.",
       "brief": "Нужно had."
      },
      {
       "s": "I hadn't finished my homework, so I couldn't go out.",
       "ok": true,
       "why": "hadn't + V3 — верно.",
       "brief": "hadn't + V3."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Что случилось *раньше* другого события в прошлом — *had + V3*. После had — третья форма: gone, seen, written, finished.",
      "rows": [
       {
        "s": "The inventor had built a new machine by the end of the year.",
        "ok": true,
        "why": "*by the end of the year* — к моменту в прошлом: had built. Всё верно.",
        "brief": "by — had + V3."
       },
       {
        "s": "When the teacher came in, we had already open our books.",
        "ok": false,
        "why": "После had — третья форма: had already *opened*.",
        "brief": "Нужно opened."
       },
       {
        "s": "Before the trip, Mike had never been abroad.",
        "ok": true,
        "why": "*been* — третья форма be. Всё верно.",
        "brief": "had never been."
       },
       {
        "s": "By the time we got there, the shop has closed.",
        "ok": false,
        "why": "Это прошлое: the shop *had* closed.",
        "brief": "Нужно had."
       },
       {
        "s": "They had already left when I phoned.",
        "ok": true,
        "why": "Ушли раньше, чем я позвонил: had left. Всё верно.",
        "brief": "had already left."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Past Perfect: *had* (не has/have) + третья форма глагола (gone, written, finished).",
   "items": [
    {
     "s": "The bus had went when we got to the stop.",
     "bad": 3,
     "fix": [
      "gone"
     ],
     "why": "После had — третья форма: had *gone*.",
     "wrong": [
      {
       "a": [
        "go",
        "goed"
       ],
       "why": "Нужна третья форма go: go — went — *gone*."
      }
     ],
     "pick": {
      "2": "*had* — верно, ошибка в форме глагола после него."
     },
     "retry": {
      "s": "By noon, Jane had wrote three letters.",
      "bad": 4,
      "fix": [
       "written"
      ],
      "why": "После had — третья форма: had *written*.",
      "wrong": [
       {
        "a": [
         "write",
         "writed"
        ],
        "why": "Нужна третья форма write: write — wrote — *written*."
       }
      ],
      "pick": {
       "3": "*had* — верно, ошибка в форме глагола после него."
      }
     }
    },
    {
     "s": "When I arrived, the film has already started.",
     "bad": 5,
     "fix": [
      "had"
     ],
     "why": "Это прошлое (arrived): the film *had* already started.",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "Нужно прошедшее: *had*."
      }
     ],
     "pick": {
      "7": "*started* — верная третья форма. Ошибка в слове перед ней."
     },
     "retry": {
      "s": "By the time Dad came home, we have cleaned the kitchen.",
      "bad": 7,
      "fix": [
       "had"
      ],
      "why": "Это прошлое (came): we *had* cleaned.",
      "wrong": [
       {
        "a": [
         "has"
        ],
        "why": "Нужно прошедшее: *had*."
       }
      ],
      "pick": {
       "8": "*cleaned* — верная третья форма. Ошибка в слове перед ней."
      }
     }
    },
    {
     "s": "Kate had finish her project before the lesson.",
     "bad": 2,
     "fix": [
      "finished"
     ],
     "why": "После had — третья форма: had *finished*.",
     "pick": {
      "1": "*had* — верно, ошибка в форме глагола после него."
     },
     "retry": {
      "s": "By 2020, the scientists had discover a new star.",
      "bad": 5,
      "fix": [
       "discovered"
      ],
      "why": "После had — третья форма: had *discovered*.",
      "pick": {
       "4": "*had* — верно, ошибка в форме глагола после него."
      }
     }
    }
   ]
  }
 ]
};
