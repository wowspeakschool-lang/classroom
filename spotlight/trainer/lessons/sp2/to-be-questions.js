/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-to-be-questions",
 "grade": 2,
 "group": "7-9",
 "module": "Module 1 · My Home!",
 "topic": "to be (Present)",
 "title": "To be: вопросы Is it…? Is he…?",
 "video": "7+/To_be_Negatives_Questions.mp4",
 "memo": {
  "rule": "Чтобы спросить, ставим *Is* в начало: It is a chair. → *Is it* a chair?",
  "table": {
   "head": [
    "",
    "Про предмет",
    "Про него"
   ],
   "rows": [
    [
     "Сказать",
     "It is a chair.\nЭто стул.",
     "He is in the bath.\nОн в ванне."
    ],
    [
     "Спросить",
     "{p:Is} it a chair?\nЭто стул?",
     "{p:Is} he in the bath?\nОн в ванне?"
    ],
    [
     "{g:Да}",
     "{g:Yes}, *it* is.\nДа.",
     "{g:Yes}, *he* is.\nДа."
    ],
    [
     "{r:Нет}",
     "{r:No}, *it* {r:isn't}.\nНет.",
     "{r:No}, *he* {r:isn't}.\nНет."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "It is a table?",
    "good": "Is it a table?",
    "why": "В вопросе *Is* — первое слово."
   },
   {
    "bad": "Yes, it's.",
    "good": "Yes, it is.",
    "why": "В ответе «да» не сокращаем."
   },
   {
    "bad": "Is Larry in the garden? — Yes, it is.",
    "good": "Is Larry in the garden? — Yes, he is.",
    "why": "Ларри — он, *he*."
   }
  ],
  "remember": "Спросили про предмет — в ответе *it*. Про Ларри, папу, дедушку, Чаклза — *he*.",
  "note": "*isn't* = is not. В ответ можно добавить: No, it isn't. *It's a sofa.*",
  "examples": [
   {
    "en": "Is it a chair? — Yes, it is.",
    "ru": "Это стул? — Да."
   },
   {
    "en": "Is it a bed? — No, it isn't. It's a sofa.",
    "ru": "Это кровать? — Нет. Это диван."
   },
   {
    "en": "Is Chuckles in the kitchen? — No, he isn't.",
    "ru": "Чаклз на кухне? — Нет."
   },
   {
    "en": "Is he in the bathroom? — Yes, he is!",
    "ru": "Он в ванной? — Да!"
   }
  ]
 },
 "exercises": [
  {
   "type": "dialogue",
   "title": "Где Чаклз?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "В вопросе *Is* стоит первым. Про Чаклза и Ларри говорим *he*. В ответе «да» не сокращаем.",
   "items": [
    {
     "names": [
      "Larry",
      "Lulu"
     ],
     "scene": "Чаклз спрятался. Ларри и Лулу ищут его по всему дому.",
     "lines": [
      {
       "who": 0,
       "t": "Where's Chuckles?"
      },
      {
       "who": 1,
       "t": "___ he in the kitchen?",
       "opts": [
        {
         "t": "Is",
         "ok": true,
         "why": "Про одного (*he*) спрашиваем *Is*: Is he in the kitchen?"
        },
        {
         "t": "Are",
         "why": "*Are* — для you, we, they. Чаклз один — это *he*, нужно *Is*."
        }
       ]
      },
      {
       "who": 0,
       "t": "No, ___",
       "opts": [
        {
         "t": "he isn't.",
         "ok": true,
         "why": "Чаклз — это *he*, а «нет» — *isn't*: No, he isn't."
        },
        {
         "t": "he is.",
         "why": "*No* — это «нет», значит нужно *isn't*: No, he isn't."
        },
        {
         "t": "it isn't.",
         "why": "*it* — про предмет. Чаклз — это *he*: No, he isn't."
        }
       ]
      },
      {
       "who": 1,
       "t": "Is he in the bedroom?"
      },
      {
       "who": 0,
       "t": "No, he isn't."
      },
      {
       "who": 1,
       "t": "___ in the bathroom?",
       "opts": [
        {
         "t": "Is he",
         "ok": true,
         "why": "В вопросе *Is* стоит первым: Is he in the bathroom?"
        },
        {
         "t": "He is",
         "why": "Так получается «Он в ванной.» — это не вопрос. В вопросе *Is* стоит первым: Is he …?"
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, ___ Look! He's in the bath!",
       "opts": [
        {
         "t": "he is!",
         "ok": true,
         "why": "В ответе «да» пишем полностью: Yes, he is!"
        },
        {
         "t": "he's!",
         "why": "В коротком ответе «да» сокращать нельзя: не Yes, he's, а *Yes, he is*."
        }
       ]
      }
     ],
     "why": "Вопрос: *Is he …?* Ответ: *Yes, he is.* / *No, he isn't.*",
     "retry": {
      "names": [
       "Mum",
       "Dad"
      ],
      "scene": "Пора обедать, а Ларри нигде нет. Мама и папа ищут его.",
      "lines": [
       {
        "who": 0,
        "t": "Where's Larry?"
       },
       {
        "who": 1,
        "t": "___ he in the garden?",
        "opts": [
         {
          "t": "Is",
          "ok": true,
          "why": "Про одного (*he*) спрашиваем *Is*: Is he in the garden?"
         },
         {
          "t": "Are",
          "why": "*Are* — для you, we, they. Ларри один — это *he*, нужно *Is*."
         }
        ]
       },
       {
        "who": 0,
        "t": "No, ___",
        "opts": [
         {
          "t": "he isn't.",
          "ok": true,
          "why": "Ларри — это *he*, а «нет» — *isn't*: No, he isn't."
         },
         {
          "t": "he is.",
          "why": "*No* — это «нет», значит нужно *isn't*: No, he isn't."
         },
         {
          "t": "it isn't.",
          "why": "*it* — про предмет. Ларри — это *he*: No, he isn't."
         }
        ]
       },
       {
        "who": 1,
        "t": "Is he in the living room?"
       },
       {
        "who": 0,
        "t": "No, he isn't."
       },
       {
        "who": 1,
        "t": "___ in the tree house?",
        "opts": [
         {
          "t": "Is he",
          "ok": true,
          "why": "В вопросе *Is* стоит первым: Is he in the tree house?"
         },
         {
          "t": "He is",
          "why": "Так получается «Он в домике на дереве.» — это не вопрос. В вопросе *Is* стоит первым: Is he …?"
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, ___ Look! He's in the tree house!",
        "opts": [
         {
          "t": "he is!",
          "ok": true,
          "why": "В ответе «да» пишем полностью: Yes, he is!"
         },
         {
          "t": "he's!",
          "why": "В коротком ответе «да» сокращать нельзя: не Yes, he's, а *Yes, he is*."
         }
        ]
       }
      ],
      "why": "Вопрос: *Is he …?* Ответ: *Yes, he is.* / *No, he isn't.*"
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какой ответ к какому вопросу?",
   "say": "Разложи ответы под вопросами.",
   "hint": "Спрашивают про предмет — в ответе *it*. Спрашивают про Чаклза, Ларри, дедушку — в ответе *he*.",
   "items": [
    {
     "cols": [
      "Is *it* a radio?",
      "Is *Chuckles* in the bath?"
     ],
     "why": "Про предмет отвечаем *it*: Yes, it is. Про Чаклза — *he*: Yes, he is.",
     "cards": [
      {
       "t": "Yes, it is.",
       "c": 0,
       "why": "Радио — предмет, это *it*: Yes, it is."
      },
      {
       "t": "No, it isn't.",
       "c": 0,
       "why": "Радио — предмет, это *it*: No, it isn't."
      },
      {
       "t": "It's a table.",
       "c": 0,
       "why": "Ответ про предмет: «Нет, это стол» — It's a table."
      },
      {
       "t": "Yes, he is.",
       "c": 1,
       "why": "Чаклз — это *he*: Yes, he is."
      },
      {
       "t": "No, he isn't.",
       "c": 1,
       "why": "Чаклз — это *he*: No, he isn't."
      },
      {
       "t": "He's in the kitchen.",
       "c": 1,
       "why": "Ответ про Чаклза: «Нет, он на кухне» — He's in the kitchen."
      }
     ],
     "retry": {
      "cols": [
       "Is *it* a bed?",
       "Is *Grandpa* in the garden?"
      ],
      "why": "Про предмет отвечаем *it*: Yes, it is. Про дедушку — *he*: Yes, he is.",
      "cards": [
       {
        "t": "Yes, it is.",
        "c": 0,
        "why": "Кровать — предмет, это *it*: Yes, it is."
       },
       {
        "t": "No, it isn't.",
        "c": 0,
        "why": "Кровать — предмет, это *it*: No, it isn't."
       },
       {
        "t": "It's a sofa.",
        "c": 0,
        "why": "Ответ про предмет: «Нет, это диван» — It's a sofa."
       },
       {
        "t": "Yes, he is.",
        "c": 1,
        "why": "Дедушка — это *he*: Yes, he is."
       },
       {
        "t": "No, he isn't.",
        "c": 1,
        "why": "Дедушка — это *he*: No, he isn't."
       },
       {
        "t": "He's in the house.",
        "c": 1,
        "why": "Ответ про дедушку: «Нет, он в доме» — He's in the house."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "hint": "В вопросе *Is* стоит первым, потом — кто или что: Is it …? Is he …?",
   "items": [
    {
     "ru": "Это стул?",
     "words": [
      "Is",
      "it",
      "a",
      "chair"
     ],
     "answer": "Is it a chair?",
     "why": "В вопросе *Is* стоит первым: Is it a chair?",
     "wrong": [
      {
       "a": "It is a chair",
       "why": "Так получилось «Это стул.» — это не вопрос. В вопросе *Is* встаёт перед it."
      }
     ],
     "retry": {
      "ru": "Это радио?",
      "words": [
       "Is",
       "it",
       "a",
       "radio"
      ],
      "answer": "Is it a radio?",
      "why": "В вопросе *Is* стоит первым: Is it a radio?",
      "wrong": [
       {
        "a": "It is a radio",
        "why": "Так получилось «Это радио.» — это не вопрос. В вопросе *Is* встаёт перед it."
       }
      ]
     }
    },
    {
     "ru": "Чаклз в гостиной?",
     "words": [
      "Is",
      "Chuckles",
      "in",
      "the",
      "living room"
     ],
     "answer": "Is Chuckles in the living room?",
     "why": "В вопросе *Is* стоит первым, перед Chuckles.",
     "wrong": [
      {
       "a": "Chuckles is in the living room",
       "why": "Так получилось «Чаклз в гостиной.» — это не вопрос. В вопросе *Is* встаёт перед Chuckles."
      }
     ],
     "retry": {
      "ru": "Дедушка на кухне?",
      "words": [
       "Is",
       "Grandpa",
       "in",
       "the",
       "kitchen"
      ],
      "answer": "Is Grandpa in the kitchen?",
      "why": "В вопросе *Is* стоит первым, перед Grandpa.",
      "wrong": [
       {
        "a": "Grandpa is in the kitchen",
        "why": "Так получилось «Дедушка на кухне.» — это не вопрос. В вопросе *Is* встаёт перед Grandpa."
       }
      ]
     }
    },
    {
     "ru": "Он в спальне?",
     "words": [
      "Is",
      "he",
      "in",
      "the",
      "bedroom"
     ],
     "answer": "Is he in the bedroom?",
     "why": "В вопросе *Is* стоит первым, перед he.",
     "wrong": [
      {
       "a": "He is in the bedroom",
       "why": "Так получилось «Он в спальне.» — это не вопрос. В вопросе *Is* встаёт перед he."
      }
     ],
     "retry": {
      "ru": "Он в саду?",
      "words": [
       "Is",
       "he",
       "in",
       "the",
       "garden"
      ],
      "answer": "Is he in the garden?",
      "why": "В вопросе *Is* стоит первым, перед he.",
      "wrong": [
       {
        "a": "He is in the garden",
        "why": "Так получилось «Он в саду.» — это не вопрос. В вопросе *Is* встаёт перед he."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Какой ответ не подходит?",
   "say": "Три ответа подходят к вопросу, один — нет.",
   "hint": "Спросили про предмет — в ответе *it*. Спросили про Ларри, папу, дедушку или Чаклза — в ответе *he*.",
   "items": [
    {
     "q": "Is it a table?",
     "cards": [
      {
       "t": "Yes, it is.",
       "why": "Стол — предмет (*it*). «Да» — Yes, it is. Подходит."
      },
      {
       "t": "No, it isn't.",
       "why": "Стол — предмет (*it*). «Нет» — No, it isn't. Подходит."
      },
      {
       "t": "No, it isn't. It's a chair.",
       "why": "«Нет, это стул» — тоже подходит."
      },
      {
       "t": "Yes, he is.",
       "ok": true,
       "why": "*he* — «он»: про Ларри, папу, Чаклза. Стол — предмет, нужно *it*: Yes, it is."
      }
     ],
     "why": "Про предмет: *Yes, it is.* / *No, it isn't.* Про него (he): *Yes, he is.* / *No, he isn't.*",
     "retry": {
      "q": "Is it a radio?",
      "cards": [
       {
        "t": "Yes, it is.",
        "why": "Радио — предмет (*it*). «Да» — Yes, it is. Подходит."
       },
       {
        "t": "No, it isn't.",
        "why": "Радио — предмет (*it*). «Нет» — No, it isn't. Подходит."
       },
       {
        "t": "No, it isn't. It's a chair.",
        "why": "«Нет, это стул» — тоже подходит."
       },
       {
        "t": "No, he isn't.",
        "ok": true,
        "why": "*he* — «он»: про Ларри, папу, Чаклза. Радио — предмет, нужно *it*: No, it isn't."
       }
      ],
      "why": "Про предмет: *Yes, it is.* / *No, it isn't.* Про него (he): *Yes, he is.* / *No, he isn't.*"
     }
    },
    {
     "q": "Is Larry in the garden?",
     "cards": [
      {
       "t": "Yes, he is.",
       "why": "Ларри — это *he*. «Да» — Yes, he is. Подходит."
      },
      {
       "t": "No, he isn't.",
       "why": "Ларри — это *he*. «Нет» — No, he isn't. Подходит."
      },
      {
       "t": "No, he isn't. He's in the house.",
       "why": "«Нет, он в доме» — тоже подходит."
      },
      {
       "t": "Yes, it is.",
       "ok": true,
       "why": "*it* — про предмет. Ларри — мальчик, нужно *he*: Yes, he is."
      }
     ],
     "why": "Про Ларри, папу, дедушку, Чаклза: *Yes, he is.* / *No, he isn't.*",
     "retry": {
      "q": "Is Dad in the kitchen?",
      "cards": [
       {
        "t": "Yes, he is.",
        "why": "Папа — это *he*. «Да» — Yes, he is. Подходит."
       },
       {
        "t": "No, he isn't.",
        "why": "Папа — это *he*. «Нет» — No, he isn't. Подходит."
       },
       {
        "t": "No, he isn't. He's in the garden.",
        "why": "«Нет, он в саду» — тоже подходит."
       },
       {
        "t": "No, it isn't.",
        "ok": true,
        "why": "*it* — про предмет. Папа — это *he*: No, he isn't."
       }
      ],
      "why": "Про Ларри, папу, дедушку, Чаклза: *Yes, he is.* / *No, he isn't.*"
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери ответ",
   "say": "Прочитай до конца — там подсказка.",
   "hint": "«Да» — *Yes, it is.* / *Yes, he is.* «Нет» — *No, it isn't.* / *No, he isn't.* В вопросе *Is* стоит первым.",
   "items": [
    {
     "q": "Is it a bed? — ___ It's a sofa.",
     "opts": [
      {
       "t": "No, it isn't.",
       "ok": true,
       "why": "Дальше сказано: «Это диван». Значит, не кровать — No, it isn't."
      },
      {
       "t": "Yes, it is.",
       "why": "Дальше сказано: «Это диван». Значит, не кровать — нужно *No, it isn't.*"
      },
      {
       "t": "No, he isn't.",
       "why": "Кровать — предмет, это *it*: No, it isn't."
      }
     ],
     "retry": {
      "q": "Is it a table? — ___ It's a chair.",
      "opts": [
       {
        "t": "No, it isn't.",
        "ok": true,
        "why": "Дальше сказано: «Это стул». Значит, не стол — No, it isn't."
       },
       {
        "t": "Yes, it is.",
        "why": "Дальше сказано: «Это стул». Значит, не стол — нужно *No, it isn't.*"
       },
       {
        "t": "No, he isn't.",
        "why": "Стол — предмет, это *it*: No, it isn't."
       }
      ]
     }
    },
    {
     "q": "Is Chuckles in the bath? — ___ Look! He's in the bath!",
     "opts": [
      {
       "t": "Yes, he is.",
       "ok": true,
       "why": "Чаклз в ванне — значит «да». Чаклз — *he*: Yes, he is."
      },
      {
       "t": "Yes, he's.",
       "why": "В коротком ответе «да» сокращать нельзя: *Yes, he is.*"
      },
      {
       "t": "Yes, it is.",
       "why": "Чаклз — это *he*, а не it: Yes, he is."
      }
     ],
     "retry": {
      "q": "Is Grandpa in the garden? — ___ Look! He's in the garden!",
      "opts": [
       {
        "t": "Yes, he is.",
        "ok": true,
        "why": "Дедушка в саду — значит «да». Дедушка — *he*: Yes, he is."
       },
       {
        "t": "Yes, he's.",
        "why": "В коротком ответе «да» сокращать нельзя: *Yes, he is.*"
       },
       {
        "t": "Yes, it is.",
        "why": "Дедушка — это *he*, а не it: Yes, he is."
       }
      ]
     }
    },
    {
     "q": "Ларри хочет спросить: «Это кровать?»",
     "opts": [
      {
       "t": "Is it a bed?",
       "ok": true,
       "why": "В вопросе *Is* стоит первым: Is it a bed?"
      },
      {
       "t": "It is a bed?",
       "why": "Так получается «Это кровать.» — порядок как в обычном предложении. В вопросе *Is* стоит первым."
      },
      {
       "t": "Is a bed it?",
       "why": "*it* стоит сразу после Is: Is it a bed?"
      }
     ],
     "retry": {
      "q": "Лулу хочет спросить: «Папа в гостиной?»",
      "opts": [
       {
        "t": "Is Dad in the living room?",
        "ok": true,
        "why": "В вопросе *Is* стоит первым, потом Dad: Is Dad in the living room?"
       },
       {
        "t": "Dad is in the living room?",
        "why": "Так получается «Папа в гостиной.» — порядок как в обычном предложении. В вопросе *Is* стоит первым."
       },
       {
        "t": "Is in the living room Dad?",
        "why": "После *Is* сразу идёт тот, о ком спрашиваем: Is Dad in the living room?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Вопрос начинается с *Is*. Про предмет — *it*, про него — *he*. В ответе «да» не сокращаем.",
   "items": [
    {
     "q": "Правильно ли составлены вопрос и ответ?",
     "rows": [
      {
       "s": "Is it a chair? — Yes, it is.",
       "ok": true,
       "why": "*Is* стоит первым, про стул — *it*, «да» не сокращаем. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "It is a table? — Yes, it is.",
       "ok": false,
       "why": "В вопросе *Is* стоит первым: Is it a table?",
       "brief": "Нужно: Is it a table?"
      },
      {
       "s": "Is Larry in the bedroom? — No, he isn't.",
       "ok": true,
       "why": "Ларри — это *he*, «нет» — *isn't*. Всё верно.",
       "brief": "Ларри — he. Верно."
      },
      {
       "s": "Is it a radio? — Yes, it's.",
       "ok": false,
       "why": "В ответе «да» сокращать нельзя: Yes, it is.",
       "brief": "Нужно: Yes, it is."
      },
      {
       "s": "Is Chuckles in the bath? — Yes, it is.",
       "ok": false,
       "why": "Чаклз — это *he*: Yes, he is.",
       "brief": "Чаклз — he."
      },
      {
       "s": "Is he in the garden? — No, he isn't. He's in the kitchen.",
       "ok": true,
       "why": "Вопрос и ответ составлены правильно.",
       "brief": "Всё верно."
      }
     ],
     "why": "Вопрос: *Is it …? / Is he …?* Ответ: *Yes, it is. / No, it isn't.*, *Yes, he is. / No, he isn't.*",
     "retry": {
      "q": "Правильно ли составлены вопрос и ответ?",
      "rows": [
       {
        "s": "Is it a bed? — No, it isn't.",
        "ok": true,
        "why": "*Is* стоит первым, про кровать — *it*, «нет» — *isn't*. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Is Grandpa in the garden? — Yes, he's.",
        "ok": false,
        "why": "В ответе «да» сокращать нельзя: Yes, he is.",
        "brief": "Нужно: Yes, he is."
       },
       {
        "s": "Dad is in the kitchen? — Yes, he is.",
        "ok": false,
        "why": "В вопросе *Is* стоит первым: Is Dad in the kitchen?",
        "brief": "Нужно: Is Dad in the kitchen?"
       },
       {
        "s": "Is it a sofa? — Yes, it is.",
        "ok": true,
        "why": "Про диван — *it*, «да» не сокращаем. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Is Larry in the bath? — No, it isn't.",
        "ok": false,
        "why": "Ларри — мальчик, это *he*: No, he isn't.",
        "brief": "Ларри — he."
       },
       {
        "s": "Is he in the tree house? — Yes, he is!",
        "ok": true,
        "why": "Вопрос и ответ составлены правильно.",
        "brief": "Всё верно."
       }
      ],
      "why": "Вопрос: *Is it …? / Is he …?* Ответ: *Yes, it is. / No, it isn't.*, *Yes, he is. / No, he isn't.*"
     }
    }
   ]
  }
 ]
};
