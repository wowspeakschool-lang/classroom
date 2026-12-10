/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-may-might",
 "grade": 8,
 "group": "10+",
 "module": "Module 7 · Education",
 "topic": "may/might",
 "title": "can, may, might, could: «бывает» и «может быть»",
 "memo": {
  "rule": "*can* — «бывает»: так вообще случается. *could / may / might* — «может быть»: возможно в этот раз, сейчас или скоро. В вопросе о возможности — *can / could / might*, но *не may*.",
  "table": {
   "head": [
    "",
    "Пример",
    "Значит"
   ],
   "rows": [
    [
     "{b:can}",
     "It {b:can} get very cold here in winter.\nЗдесь зимой бывает очень холодно.",
     "вообще, так бывает"
    ],
    [
     "{o:could}\n{o:may}\n{o:might}",
     "It {o:might} rain today.\nСегодня, может быть, пойдёт дождь.",
     "в этот раз — может быть"
    ],
    [
     "{p:вопрос}",
     "Where {p:could} I buy a good coat?\nГде бы мне купить хорошее пальто?",
     "can / could / might, *не may*"
    ]
   ]
  },
  "tables": [
   {
    "title": "Сравни",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "вообще",
      "Exams {b:can} be stressful.\nЭкзамены бывают тяжёлыми."
     ],
     [
      "в этот раз",
      "This exam {o:may} be difficult.\nЭтот экзамен, возможно, будет трудным."
     ],
     [
      "вопрос",
      "{p:Could} the exam be on Monday?\nМожет, экзамен в понедельник?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "It can rain this afternoon.",
    "good": "It might rain this afternoon.",
    "why": "О конкретном случае — *might / may / could*, а не can."
   },
   {
    "bad": "May he be at home?",
    "good": "Could he be at home?",
    "why": "В вопросе о возможности — не may."
   },
   {
    "bad": "She might to be late.",
    "good": "She might be late.",
    "why": "После *might* — без to."
   }
  ],
  "remember": "{b:can} — бывает вообще. {o:may / might / could} — может быть, в этот раз. Вопрос — {p:can / could / might}, *не may*.",
  "note": "*May I …?* — это просьба разрешения («можно мне…?»), а не вопрос о возможности.",
  "examples": [
   {
    "en": "Teenagers can be very moody.",
    "ru": "Подростки бывают очень капризными."
   },
   {
    "en": "Take a jumper — it might be cold this evening.",
    "ru": "Возьми свитер — вечером, может быть, будет холодно."
   },
   {
    "en": "Mr Brown may be in the staff room.",
    "ru": "Мистер Браун, возможно, в учительской."
   },
   {
    "en": "Where could I find a good English course?",
    "ru": "Где бы мне найти хорошие курсы английского?"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Вообще или в этот раз?",
   "say": "Разложи русские фразы: какое слово нужно по-английски.",
   "hint": "«Бывает» (так случается вообще) — can. «Может быть, возможно» (сейчас, сегодня, в этот раз) — may, might или could.",
   "items": [
    {
     "cols": [
      "can — так бывает вообще",
      "may / might / could — может быть, в этот раз"
     ],
     "why": "«Бывает» — can; «может быть» в конкретном случае — may / might / could.",
     "cards": [
      {
       "t": "Зимой здесь бывает очень холодно.",
       "c": 0,
       "why": "«Бывает» — так случается вообще: *can*."
      },
      {
       "t": "Экзамены бывают тяжёлыми.",
       "c": 0,
       "why": "«Бывают» — вообще: *can*."
      },
      {
       "t": "Младшие братья бывают ужасно шумными.",
       "c": 0,
       "why": "«Бывают» — вообще: *can*."
      },
      {
       "t": "Сегодня, может быть, пойдёт снег.",
       "c": 1,
       "why": "Сегодня, «может быть» — *might / may / could*."
      },
      {
       "t": "Возможно, Кейт сейчас в библиотеке.",
       "c": 1,
       "why": "Сейчас, «возможно» — *may / might / could*."
      },
      {
       "t": "Тест в пятницу, может быть, будет лёгким.",
       "c": 1,
       "why": "Конкретный тест, «может быть» — *might / may / could*."
      }
     ],
     "retry": {
      "cols": [
       "can — так бывает вообще",
       "may / might / could — может быть, в этот раз"
      ],
      "why": "«Бывает» — can; «может быть» в конкретном случае — may / might / could.",
      "cards": [
       {
        "t": "Летом здесь бывает очень жарко.",
        "c": 0,
        "why": "«Бывает» — вообще: *can*."
       },
       {
        "t": "Учителя бывают строгими.",
        "c": 0,
        "why": "«Бывают» — вообще: *can*."
       },
       {
        "t": "Интернет бывает медленным.",
        "c": 0,
        "why": "«Бывает» — вообще: *can*."
       },
       {
        "t": "Возможно, автобус сегодня опоздает.",
        "c": 1,
        "why": "Сегодня, «возможно» — *may / might / could*."
       },
       {
        "t": "Может быть, Том уже дома.",
        "c": 1,
        "why": "Сейчас, «может быть» — *might / may / could*."
       },
       {
        "t": "Завтра, может быть, будет дождь.",
        "c": 1,
        "why": "Завтра, «может быть» — *might / may / could*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "О конкретном случае — may / might / could, не can. В вопросе — can / could / might, не may. После них — глагол без to.",
   "items": [
    {
     "q": "Take a jumper. It ___ be cold this evening.",
     "opts": [
      {
       "t": "might",
       "ok": true,
       "why": "Этот вечер — конкретный случай: «может быть» — *might*."
      },
      {
       "t": "can",
       "why": "*can* — «бывает вообще». О сегодняшнем вечере — *might / may / could*."
      },
      {
       "t": "might to",
       "why": "После might не ставят to: might be."
      }
     ],
     "retry": {
      "q": "Don't wait for me after school. I ___ be late.",
      "opts": [
       {
        "t": "may",
        "ok": true,
        "why": "Сегодня, конкретный случай: «может быть, опоздаю» — *may*."
       },
       {
        "t": "can",
        "why": "*can* — «бывает вообще». О сегодняшнем дне — *may / might / could*."
       },
       {
        "t": "may to",
        "why": "После may не ставят to: may be."
       }
      ]
     }
    },
    {
     "q": "Where ___ I buy a cheap laptop?",
     "opts": [
      {
       "t": "could",
       "ok": true,
       "why": "В вопросе о возможности — *could* (или can, might)."
      },
      {
       "t": "may",
       "why": "В вопросе о возможности *may* не используют. Нужно could, can или might."
      },
      {
       "t": "could to",
       "why": "После could не ставят to: could I buy."
      }
     ],
     "retry": {
      "q": "___ this be the right answer?",
      "opts": [
       {
        "t": "Could",
        "ok": true,
        "why": "В вопросе о возможности — *could* (или can, might)."
       },
       {
        "t": "May",
        "why": "В вопросе о возможности *may* не используют. Нужно could, can или might."
       }
      ]
     }
    },
    {
     "q": "Learning a new language ___ take a lot of time.",
     "opts": [
      {
       "t": "can",
       "ok": true,
       "why": "Так бывает вообще — *can* + глагол без to."
      },
      {
       "t": "cans",
       "why": "*can* не меняется: без -s."
      },
      {
       "t": "can to",
       "why": "После can не ставят to: can take."
      }
     ],
     "retry": {
      "q": "Big cities ___ be very noisy.",
      "opts": [
       {
        "t": "can",
        "ok": true,
        "why": "Так бывает вообще — *can* + глагол без to."
       },
       {
        "t": "can to",
        "why": "После can не ставят to: can be."
       },
       {
        "t": "cans",
        "why": "*can* не меняется: без -s."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Поездка в горы",
   "say": "Выбери вариант для каждого пропуска.",
   "hint": "Вообще так бывает — can. В этот раз, может быть — may / might / could (не can). В вопросе — could / can / might (не may).",
   "items": [
    {
     "names": [
      "Ruby",
      "Josh"
     ],
     "scene": "Завтра класс едет в горы. Руби и Джош обсуждают поездку.",
     "lines": [
      {
       "who": 0,
       "t": "Are you coming on the school trip tomorrow, Josh?"
      },
      {
       "who": 1,
       "t": "I'm not sure. I ___ have a cold — my throat hurts.",
       "opts": [
        {
         "t": "might",
         "ok": true,
         "why": "Сейчас, «может быть, простудился» — *might*."
        },
        {
         "t": "can",
         "why": "*can* — «бывает вообще». О конкретном случае — might / may / could."
        },
        {
         "t": "might to",
         "why": "После might не ставят to: might have."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! ___ it be because of the rain yesterday?",
       "opts": [
        {
         "t": "Could",
         "ok": true,
         "why": "Вопрос о возможности — *Could* (или Can, Might)."
        },
        {
         "t": "May",
         "why": "В вопросе о возможности may не используют: *Could* it be …?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Maybe. And it ___ get really cold in the mountains, even in spring.",
       "opts": [
        {
         "t": "can",
         "ok": true,
         "why": "Так бывает вообще в горах — *can*."
        },
        {
         "t": "cans",
         "why": "*can* не меняется: без -s."
        },
        {
         "t": "can to",
         "why": "После can не ставят to: can get."
        }
       ]
      },
      {
       "who": 0,
       "t": "Then take a warm jacket. And an umbrella — the forecast says it ___ rain in the afternoon.",
       "opts": [
        {
         "t": "may",
         "ok": true,
         "why": "Завтра днём — конкретный случай: «может пойти дождь» — *may*."
        },
        {
         "t": "can",
         "why": "*can* — «бывает вообще». О завтрашнем дне — may / might / could."
        }
       ]
      }
     ],
     "why": "might have a cold (сейчас), Could it be…? (вопрос), can get cold (вообще), may rain (завтра).",
     "retry": {
      "names": [
       "Lucy",
       "Dan"
      ],
      "scene": "Люси и Дэн ищут учителя, чтобы сдать проекты.",
      "lines": [
       {
        "who": 0,
        "t": "We have to give Mrs Hill our projects today. Where is she?"
       },
       {
        "who": 1,
        "t": "She ___ be in the staff room. Let's look there.",
        "opts": [
         {
          "t": "might",
          "ok": true,
          "why": "Сейчас, «может быть, в учительской» — *might*."
         },
         {
          "t": "can",
          "why": "*can* — «бывает вообще». О том, где она сейчас, — might / may / could."
         },
         {
          "t": "might to",
          "why": "После might не ставят to: might be."
         }
        ]
       },
       {
        "who": 0,
        "t": "She isn't there. ___ she be in the library?",
        "opts": [
         {
          "t": "Could",
          "ok": true,
          "why": "Вопрос о возможности — *Could* (или Can, Might)."
         },
         {
          "t": "May",
          "why": "В вопросе о возможности may не используют: *Could* she be …?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Maybe. The library ___ be very busy at lunchtime, so look carefully.",
        "opts": [
         {
          "t": "can",
          "ok": true,
          "why": "Так бывает вообще в обед — *can*."
         },
         {
          "t": "cans",
          "why": "*can* не меняется: без -s."
         },
         {
          "t": "can to",
          "why": "После can не ставят to: can be."
         }
        ]
       },
       {
        "who": 0,
        "t": "Let's hurry. She ___ leave early today — it's Friday.",
        "opts": [
         {
          "t": "may",
          "ok": true,
          "why": "Сегодня — конкретный случай: «может уйти рано» — *may*."
         },
         {
          "t": "can",
          "why": "*can* — «бывает вообще». О сегодняшнем дне — may / might / could."
         }
        ]
       }
      ],
      "why": "might be (сейчас), Could she be…? (вопрос), can be busy (вообще), may leave (сегодня)."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши can, could, may или might",
   "say": "Подсказка в скобках — по-русски. Если подходят несколько слов, засчитаем любое.",
   "hint": "«Бывает» — can. «Может быть» в этот раз — may, might или could. Вопрос — can, could или might, но не may.",
   "items": [
    {
     "q": "Don't call me after nine. I ___ (может быть) be asleep.",
     "answers": [
      "might",
      "may",
      "could"
     ],
     "why": "«Может быть», в этот раз — *might / may / could*.",
     "wrong": [
      {
       "a": [
        "can"
       ],
       "why": "*can* — «бывает вообще». О конкретном вечере — might, may или could."
      },
      {
       "a": [
        "might to",
        "may to"
       ],
       "why": "После might / may — без to."
      }
     ],
     "other": "Нужно одно слово: «может быть».",
     "retry": {
      "q": "Ask Jack. He ___ (может быть) know the answer.",
      "answers": [
       "might",
       "may",
       "could"
      ],
      "why": "«Может быть», в этот раз — *might / may / could*.",
      "wrong": [
       {
        "a": [
         "can"
        ],
        "why": "*can* — «бывает вообще». О конкретном случае — might, may или could."
       },
       {
        "a": [
         "might to",
         "may to"
        ],
        "why": "После might / may — без to."
       }
      ],
      "other": "Нужно одно слово: «может быть»."
     }
    },
    {
     "q": "Our history teacher ___ (бывает) be very strict.",
     "answers": [
      "can"
     ],
     "why": "«Бывает» — так вообще случается: *can*.",
     "wrong": [
      {
       "a": [
        "might",
        "may",
        "could"
       ],
       "why": "Это «может быть, в этот раз». А «бывает вообще» — *can*."
      },
      {
       "a": [
        "cans"
       ],
       "why": "*can* не меняется: без -s."
      }
     ],
     "other": "Нужно одно слово: «бывает».",
     "retry": {
      "q": "Homework ___ (бывает) take hours on Fridays.",
      "answers": [
       "can"
      ],
      "why": "«Бывает» — так вообще случается: *can*.",
      "wrong": [
       {
        "a": [
         "might",
         "may",
         "could"
        ],
        "why": "Это «может быть, в этот раз». А «бывает вообще» — *can*."
       },
       {
        "a": [
         "cans"
        ],
        "why": "*can* не меняется: без -s."
       }
      ],
      "other": "Нужно одно слово: «бывает»."
     }
    },
    {
     "q": "Where ___ (мог бы) I find a good maths tutor?",
     "answers": [
      "could",
      "can",
      "might"
     ],
     "why": "Вопрос о возможности — *could* (или can, might).",
     "wrong": [
      {
       "a": [
        "may"
       ],
       "why": "В вопросе о возможности may не используют. Нужно could, can или might."
      }
     ],
     "other": "Нужно одно слово для вопроса.",
     "retry": {
      "q": "Who ___ (мог бы) help me with my project?",
      "answers": [
       "could",
       "can",
       "might"
      ],
      "why": "Вопрос о возможности — *could* (или can, might).",
      "wrong": [
       {
        "a": [
         "may"
        ],
        "why": "В вопросе о возможности may не используют. Нужно could, can или might."
       }
      ],
      "other": "Нужно одно слово для вопроса."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что значит предложение?",
   "say": "Соедини предложение с переводом.",
   "hint": "can — «бывает»; may / might / could — «может быть, возможно»; вопрос с could — «может, …?»",
   "items": [
    {
     "pairs": [
      {
       "l": "Teenagers can be moody.",
       "r": "Подростки бывают капризными.",
       "why": "*can* — «бывают»: так случается вообще."
      },
      {
       "l": "The test might be easy.",
       "r": "Контрольная, может быть, будет лёгкой.",
       "why": "*might* — «может быть», в этот раз."
      },
      {
       "l": "Could he be at home?",
       "r": "Может, он дома?",
       "why": "Вопрос о возможности с *could*."
      },
      {
       "l": "Mr Lee may be in his office.",
       "r": "Мистер Ли, возможно, у себя в кабинете.",
       "why": "*may* — «возможно», сейчас."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Winters here can be very cold.",
        "r": "Зимы здесь бывают очень холодными.",
        "why": "*can* — «бывают»: так случается вообще."
       },
       {
        "l": "It might snow tonight.",
        "r": "Ночью, может быть, пойдёт снег.",
        "why": "*might* — «может быть», в этот раз."
       },
       {
        "l": "Could this be a mistake?",
        "r": "Может, это ошибка?",
        "why": "Вопрос о возможности с *could*."
       },
       {
        "l": "Sue may be late.",
        "r": "Сью, возможно, опоздает.",
        "why": "*may* — «возможно», в этот раз."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "О конкретном случае — не can. В вопросе — не may. После них — без to.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "can — вообще; may/might/could — в этот раз; в вопросе — не may.",
     "rows": [
      {
       "s": "It might snow tomorrow.",
       "ok": true,
       "why": "Завтра — конкретный случай: *might* — верно.",
       "brief": "might — верно."
      },
      {
       "s": "May it snow tomorrow?",
       "ok": false,
       "why": "В вопросе о возможности не may: *Could / Might* it snow tomorrow?",
       "brief": "Нужно Could или Might."
      },
      {
       "s": "It can snow tomorrow.",
       "ok": false,
       "why": "О конкретном случае can не говорят: It *might / may / could* snow tomorrow.",
       "brief": "Нужно might / may."
      },
      {
       "s": "Exams can be stressful.",
       "ok": true,
       "why": "Так бывает вообще — *can*. Верно.",
       "brief": "can — вообще, верно."
      },
      {
       "s": "Could this be the answer?",
       "ok": true,
       "why": "Вопрос о возможности с *could* — верно.",
       "brief": "Could…? — верно."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "can — вообще; may/might/could — в этот раз; в вопросе — не may.",
      "rows": [
       {
        "s": "Tom may be at the gym now.",
        "ok": true,
        "why": "Сейчас, «возможно» — *may*. Верно.",
        "brief": "may — верно."
       },
       {
        "s": "May the shop be closed?",
        "ok": false,
        "why": "В вопросе о возможности не may: *Could / Might* the shop be closed?",
        "brief": "Нужно Could или Might."
       },
       {
        "s": "The bus can be late today.",
        "ok": false,
        "why": "О конкретном случае (today) can не говорят: The bus *might / may / could* be late today.",
        "brief": "Нужно might / may."
       },
       {
        "s": "Long journeys can be boring.",
        "ok": true,
        "why": "Так бывает вообще — *can*. Верно.",
        "brief": "can — вообще, верно."
       },
       {
        "s": "She might to come later.",
        "ok": false,
        "why": "После might — без to: She might come later.",
        "brief": "Нужно might come."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "can — так бывает вообще; may / might / could — может быть, в этот раз.",
   "items": [
    {
     "q": "В трёх предложениях — «может быть, в этот раз», а в одном — «так бывает вообще». Какое лишнее?",
     "why": "can — вообще; might, may, could — в конкретном случае.",
     "cards": [
      {
       "t": "Winters can be very cold here.",
       "ok": true,
       "why": "*can* — «бывают вообще». В остальных — «может быть» сейчас."
      },
      {
       "t": "It might rain later.",
       "why": "*might* — «может быть», в этот раз."
      },
      {
       "t": "She may be at home.",
       "why": "*may* — «возможно», сейчас."
      },
      {
       "t": "He could be right.",
       "why": "*could* — «может быть», в этот раз."
      }
     ],
     "retry": {
      "q": "Три вопроса составлены правильно, а один — с ошибкой. Найди его.",
      "why": "В вопросе о возможности — can, could, might, но не may.",
      "cards": [
       {
        "t": "May it be true?",
        "ok": true,
        "why": "Ошибка: в вопросе о возможности не may. Правильно: Could it be true?"
       },
       {
        "t": "Could it be true?",
        "why": "*Could* в вопросе — верно."
       },
       {
        "t": "Can it be true?",
        "why": "*Can* в вопросе — верно."
       },
       {
        "t": "Might it be true?",
        "why": "*Might* в вопросе — верно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Напиши всё предложение целиком.",
   "hint": "perhaps = «может быть» → might / may / could + глагол без to. Вопрос: Could + кто + глагол …?",
   "items": [
    {
     "src": "Perhaps he is ill.",
     "task": "Скажи то же самое с might.",
     "answers": [
      "He might be ill.",
      "He may be ill.",
      "He could be ill."
     ],
     "why": "perhaps → *might*: He might be ill (is → be).",
     "wrong": [
      {
       "a": [
        "He might is ill."
       ],
       "why": "После might — начальная форма: *be*, а не is."
      },
      {
       "a": [
        "He might to be ill."
       ],
       "why": "После might — без to."
      }
     ],
     "other": "Начни так: He might …",
     "retry": {
      "src": "Perhaps she is at the library.",
      "task": "Скажи то же самое с might.",
      "answers": [
       "She might be at the library.",
       "She may be at the library.",
       "She could be at the library."
      ],
      "why": "perhaps → *might*: She might be (is → be).",
      "wrong": [
       {
        "a": [
         "She might is at the library."
        ],
        "why": "После might — начальная форма: *be*, а не is."
       },
       {
        "a": [
         "She might to be at the library."
        ],
        "why": "После might — без to."
       }
      ],
      "other": "Начни так: She might …"
     }
    },
    {
     "src": "Perhaps the answer is wrong.",
     "task": "Задай вопрос с Could …?",
     "answers": [
      "Could the answer be wrong?",
      "Might the answer be wrong?",
      "Can the answer be wrong?"
     ],
     "why": "Вопрос: *Could* the answer *be* wrong?",
     "wrong": [
      {
       "a": [
        "May the answer be wrong?"
       ],
       "why": "В вопросе о возможности не may — *Could*."
      },
      {
       "a": [
        "Could the answer is wrong?"
       ],
       "why": "После could — начальная форма: *be*."
      }
     ],
     "other": "Начни так: Could the answer …",
     "retry": {
      "src": "Perhaps the shop is closed.",
      "task": "Задай вопрос с Could …?",
      "answers": [
       "Could the shop be closed?",
       "Might the shop be closed?",
       "Can the shop be closed?"
      ],
      "why": "Вопрос: *Could* the shop *be* closed?",
      "wrong": [
       {
        "a": [
         "May the shop be closed?"
        ],
        "why": "В вопросе о возможности не may — *Could*."
       },
       {
        "a": [
         "Could the shop is closed?"
        ],
        "why": "После could — начальная форма: *be*."
       }
      ],
      "other": "Начни так: Could the shop …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и напиши правильно.",
   "hint": "О конкретном случае — не can. В вопросе о возможности — не may.",
   "items": [
    {
     "s": "Take an umbrella. It can rain this afternoon.",
     "bad": 4,
     "fix": [
      "might",
      "may",
      "could"
     ],
     "why": "Этот день — конкретный случай: *might* (may, could), а не can.",
     "wrong": [
      {
       "a": [
        "will"
       ],
       "why": "*will* — «точно будет». А тут «может быть»: might, may или could."
      }
     ],
     "retry": {
      "s": "Hurry up! The train can leave early today.",
      "bad": 4,
      "fix": [
       "might",
       "may",
       "could"
      ],
      "why": "Сегодня — конкретный случай: *might* (may, could), а не can.",
      "wrong": [
       {
        "a": [
         "will"
        ],
        "why": "*will* — «точно будет». А тут «может быть»: might, may или could."
       }
      ]
     }
    },
    {
     "s": "May Mr Green be in the staff room?",
     "bad": 0,
     "fix": [
      "Could",
      "Might",
      "Can"
     ],
     "why": "В вопросе о возможности не may: *Could* Mr Green be …?",
     "wrong": [
      {
       "a": [
        "Does",
        "Is"
       ],
       "why": "Нужно слово возможности: could, might или can."
      }
     ],
     "retry": {
      "s": "May the keys be in your bag?",
      "bad": 0,
      "fix": [
       "Could",
       "Might",
       "Can"
      ],
      "why": "В вопросе о возможности не may: *Could* the keys be …?",
      "wrong": [
       {
        "a": [
         "Does",
         "Is"
        ],
        "why": "Нужно слово возможности: could, might или can."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Одно слово лишнее.",
   "hint": "В вопросе о возможности — could, can или might, не may. Порядок: could + кто + глагол …?",
   "items": [
    {
     "ru": "Где бы мне купить хорошее пальто?",
     "words": [
      "where",
      "could",
      "I",
      "buy",
      "a",
      "good",
      "coat"
     ],
     "extra": [
      "may"
     ],
     "answer": "Where could I buy a good coat?",
     "alt": [],
     "why": "Вопрос о возможности — *could*: Where could I buy …?",
     "extraWhy": {
      "may": "В вопросе о возможности may не используют."
     },
     "wrong": [
      {
       "a": "Where I could buy a good coat",
       "why": "В вопросе could стоит перед I: Where *could I* buy …?"
      }
     ],
     "other": "Начни с Where could I …",
     "retry": {
      "ru": "Может, эта история правдивая?",
      "words": [
       "could",
       "this",
       "story",
       "be",
       "true"
      ],
      "extra": [
       "may"
      ],
      "answer": "Could this story be true?",
      "alt": [],
      "why": "Вопрос о возможности — *Could* this story be …?",
      "extraWhy": {
       "may": "В вопросе о возможности may не используют."
      },
      "wrong": [
       {
        "a": "This story could be true",
        "why": "Это утверждение, а нужен вопрос: *Could this story* be true?"
       }
      ],
      "other": "Начни с Could this story …"
     }
    }
   ]
  }
 ]
};
