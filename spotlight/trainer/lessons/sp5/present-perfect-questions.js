/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-present-perfect-questions",
 "grade": 5,
 "group": "10+",
 "module": "Module 10 · Holidays",
 "topic": "Present Perfect",
 "title": "Present Perfect: haven't seen, Have you ever…?",
 "video": "10+/Present Perfect vs Past Simple+films.mp4",
 "memo": {
  "rule": "Отрицание: *haven't / hasn't + 3-я форма*. Вопрос: *Have / Has* выходит в начало — Have you seen…? Отвечаем коротко тем же словом: Yes, I have. / No, I haven't.",
  "table": {
   "head": [
    "",
    "I, you, we, they",
    "he, she, it"
   ],
   "rows": [
    [
     "{r:−}",
     "I {r:haven't} seen it.\nЯ этого не видел.",
     "She {r:hasn't} seen it.\nОна этого не видела."
    ],
    [
     "{p:?}",
     "{p:Have} you seen it?\nТы это видел?",
     "{p:Has} she seen it?\nОна это видела?"
    ],
    [
     "Ответ",
     "Yes, I {g:have}.\nNo, I {r:haven't}.",
     "Yes, she {g:has}.\nNo, she {r:hasn't}."
    ]
   ]
  },
  "tables": [
   {
    "title": "Порядок слов в вопросе",
    "head": [
     "Have / Has + кто",
     "(ever) + 3-я форма …"
    ],
    "rows": [
     [
      "{p:Have} you",
      "*ever* been to Kazan?\nТы когда-нибудь был в Казани?"
     ],
     [
      "{p:Has} your dad",
      "booked the hotel?\nТвой папа забронировал гостиницу?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Have she seen the castle?",
    "good": "Has she seen the castle?",
    "why": "he, she, it — *Has*."
   },
   {
    "bad": "I haven't saw the film.",
    "good": "I haven't seen the film.",
    "why": "После haven't — 3-я форма: *seen*."
   },
   {
    "bad": "Have you been to Kazan? — Yes, I did.",
    "good": "Have you been to Kazan? — Yes, I have.",
    "why": "Спросили с have — отвечаем с *have*."
   }
  ],
  "remember": "Чем спросили, тем и отвечай: {p:Have} you…? — Yes, I {g:have}. {p:Has} he…? — No, he {r:hasn't}. В кратком ответе 3-ю форму не повторяем.",
  "note": "haven't = have not, hasn't = has not. В вопросе про опыт часто стоит *ever* — «когда-нибудь».",
  "examples": [
   {
    "en": "I haven't seen the new film.",
    "ru": "Я не видел новый фильм."
   },
   {
    "en": "Ben hasn't packed his bag.",
    "ru": "Бен не собрал сумку."
   },
   {
    "en": "Have you ever been to St Petersburg? — Yes, I have.",
    "ru": "Ты когда-нибудь был в Санкт-Петербурге? — Да, был."
   },
   {
    "en": "Has Kate visited the museum? — No, she hasn't.",
    "ru": "Кейт сходила в музей? — Нет, не сходила."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Have или Has?",
   "say": "Выбери, что нужно в пропуске.",
   "hint": "I, you, we, they — *have / haven't*; he, she, it — *has / hasn't*. Ответ — тем же словом, что в вопросе.",
   "items": [
    {
     "q": "___ your brother ever been to Moscow?",
     "opts": [
      {
       "t": "Has",
       "ok": true,
       "why": "your brother — это *he* → *Has your brother…?*"
      },
      {
       "t": "Have",
       "why": "*Have* — для I, you, we, they. Брат — *he*: *Has*."
      },
      {
       "t": "Did",
       "why": "С ever и been вопрос строят в Present Perfect: *Has your brother ever been…?*"
      }
     ],
     "retry": {
      "q": "___ your grandparents ever visited London?",
      "opts": [
       {
        "t": "Have",
        "ok": true,
        "why": "your grandparents — это *they* → *Have your grandparents…?*"
       },
       {
        "t": "Has",
        "why": "*Has* — для he, she, it. Бабушка и дедушка — *they*: *Have*."
       },
       {
        "t": "Did",
        "why": "С ever и visited вопрос строят в Present Perfect: *Have your grandparents ever visited…?*"
       }
      ]
     }
    },
    {
     "q": "Sorry, I ___ finished my project.",
     "opts": [
      {
       "t": "haven't",
       "ok": true,
       "why": "I → *haven't finished*."
      },
      {
       "t": "hasn't",
       "why": "*hasn't* — для he, she, it. С I — *haven't*."
      },
      {
       "t": "don't",
       "why": "*don't* — настоящее время, после него V3 не ставят. Нужно *haven't finished*."
      }
     ],
     "retry": {
      "q": "Tom ___ written to his pen friend.",
      "opts": [
       {
        "t": "hasn't",
        "ok": true,
        "why": "Tom → he → *hasn't written*."
       },
       {
        "t": "haven't",
        "why": "*haven't* — для I, you, we, they. Tom — *he*: *hasn't*."
       },
       {
        "t": "doesn't",
        "why": "*doesn't* — настоящее время, после него V3 не ставят. Нужно *hasn't written*."
       }
      ]
     }
    },
    {
     "q": "Has your sister ever flown in a helicopter? — No, she ___.",
     "opts": [
      {
       "t": "hasn't",
       "ok": true,
       "why": "Спросили *Has* — отвечаем *hasn't*: No, she hasn't."
      },
      {
       "t": "haven't",
       "why": "*haven't* — для I, you, we, they. She — *hasn't*."
      },
      {
       "t": "didn't",
       "why": "Спросили с *Has*, а не с did. Ответ: *No, she hasn't.*"
      }
     ],
     "retry": {
      "q": "Have you ever tried Japanese food? — Yes, I ___.",
      "opts": [
       {
        "t": "have",
        "ok": true,
        "why": "Спросили *Have* — отвечаем *have*: Yes, I have."
       },
       {
        "t": "has",
        "why": "*has* — для he, she, it. С I — *have*."
       },
       {
        "t": "did",
        "why": "Спросили с *Have*, а не с did. Ответ: *Yes, I have.*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Чего ещё не случилось?",
   "say": "Впиши haven't или hasn't и 3-ю форму глагола из скобок.",
   "hint": "I, you, we, they — *haven't*; he, she, it — *hasn't*. Потом 3-я форма: правильные + -ed, неправильные — по таблице.",
   "items": [
    {
     "q": "I ___ (see) the new cartoon.",
     "answers": [
      "haven't seen",
      "have not seen"
     ],
     "why": "I → *haven't*, see → *seen*.",
     "wrong": [
      {
       "a": [
        "hasn't seen",
        "has not seen"
       ],
       "why": "*hasn't* здесь не подходит: с I, you, we, they — *haven't*."
      },
      {
       "a": [
        "haven't saw",
        "have not saw"
       ],
       "why": "*saw* — это 2-я форма. После haven't нужна 3-я: *seen*."
      },
      {
       "a": [
        "haven't see",
        "have not see"
       ],
       "why": "После haven't нужна 3-я форма: *seen*."
      },
      {
       "a": [
        "didn't see",
        "don't see",
        "doesn't see"
       ],
       "why": "Здесь Present Perfect: *haven't seen*."
      }
     ],
     "other": "Напиши *haven't* и 3-ю форму глагола see.",
     "retry": {
      "q": "We ___ (see) the castle.",
      "answers": [
       "haven't seen",
       "have not seen"
      ],
      "why": "We → *haven't*, see → *seen*.",
      "wrong": [
       {
        "a": [
         "hasn't seen",
         "has not seen"
        ],
        "why": "*hasn't* здесь не подходит: с I, you, we, they — *haven't*."
       },
       {
        "a": [
         "haven't saw",
         "have not saw"
        ],
        "why": "*saw* — это 2-я форма. После haven't нужна 3-я: *seen*."
       },
       {
        "a": [
         "haven't see",
         "have not see"
        ],
        "why": "После haven't нужна 3-я форма: *seen*."
       },
       {
        "a": [
         "didn't see",
         "don't see",
         "doesn't see"
        ],
        "why": "Здесь Present Perfect: *haven't seen*."
       }
      ],
      "other": "Напиши *haven't* и 3-ю форму глагола see."
     }
    },
    {
     "q": "Mum ___ (buy) the tickets.",
     "answers": [
      "hasn't bought",
      "has not bought"
     ],
     "why": "Mum → she → *hasn't*, buy → *bought*.",
     "wrong": [
      {
       "a": [
        "haven't bought",
        "have not bought"
       ],
       "why": "*haven't* здесь не подходит: с he, she, it — *hasn't*."
      },
      {
       "a": [
        "hasn't buy",
        "has not buy"
       ],
       "why": "После hasn't нужна 3-я форма: *bought*."
      },
      {
       "a": [
        "didn't buy",
        "don't buy",
        "doesn't buy"
       ],
       "why": "Здесь Present Perfect: *hasn't bought*."
      }
     ],
     "other": "Напиши *hasn't* и 3-ю форму глагола buy.",
     "retry": {
      "q": "Dad ___ (find) the car keys.",
      "answers": [
       "hasn't found",
       "has not found"
      ],
      "why": "Dad → he → *hasn't*, find → *found*.",
      "wrong": [
       {
        "a": [
         "haven't found",
         "have not found"
        ],
        "why": "*haven't* здесь не подходит: с he, she, it — *hasn't*."
       },
       {
        "a": [
         "hasn't find",
         "has not find"
        ],
        "why": "После hasn't нужна 3-я форма: *found*."
       },
       {
        "a": [
         "didn't find",
         "don't find",
         "doesn't find"
        ],
        "why": "Здесь Present Perfect: *hasn't found*."
       }
      ],
      "other": "Напиши *hasn't* и 3-ю форму глагола find."
     }
    },
    {
     "q": "My friends ___ (arrive) at the campsite.",
     "answers": [
      "haven't arrived",
      "have not arrived"
     ],
     "why": "My friends → they → *haven't*, arrive → *arrived*.",
     "wrong": [
      {
       "a": [
        "hasn't arrived",
        "has not arrived"
       ],
       "why": "*hasn't* здесь не подходит: с I, you, we, they — *haven't*."
      },
      {
       "a": [
        "haven't arrive",
        "have not arrive"
       ],
       "why": "После haven't нужна 3-я форма: *arrived*."
      },
      {
       "a": [
        "didn't arrive",
        "don't arrive",
        "doesn't arrive"
       ],
       "why": "Здесь Present Perfect: *haven't arrived*."
      }
     ],
     "other": "Напиши *haven't* и 3-ю форму глагола arrive.",
     "retry": {
      "q": "The children ___ (finish) their lunch.",
      "answers": [
       "haven't finished",
       "have not finished"
      ],
      "why": "The children → they → *haven't*, finish → *finished*.",
      "wrong": [
       {
        "a": [
         "hasn't finished",
         "has not finished"
        ],
        "why": "*hasn't* здесь не подходит: с I, you, we, they — *haven't*."
       },
       {
        "a": [
         "haven't finish",
         "have not finish"
        ],
        "why": "После haven't нужна 3-я форма: *finished*."
       },
       {
        "a": [
         "didn't finish",
         "don't finish",
         "doesn't finish"
        ],
        "why": "Здесь Present Perfect: *haven't finished*."
       }
      ],
      "other": "Напиши *haven't* и 3-ю форму глагола finish."
     }
    },
    {
     "q": "Jane ___ (write) any postcards.",
     "answers": [
      "hasn't written",
      "has not written"
     ],
     "why": "Jane → she → *hasn't*, write → *written*.",
     "wrong": [
      {
       "a": [
        "haven't written",
        "have not written"
       ],
       "why": "*haven't* здесь не подходит: с he, she, it — *hasn't*."
      },
      {
       "a": [
        "hasn't wrote",
        "has not wrote"
       ],
       "why": "*wrote* — это 2-я форма. После hasn't нужна 3-я: *written*."
      },
      {
       "a": [
        "hasn't write",
        "has not write"
       ],
       "why": "После hasn't нужна 3-я форма: *written*."
      },
      {
       "a": [
        "didn't write",
        "don't write",
        "doesn't write"
       ],
       "why": "Здесь Present Perfect: *hasn't written*."
      }
     ],
     "other": "Напиши *hasn't* и 3-ю форму глагола write.",
     "retry": {
      "q": "My cousin ___ (be) to the seaside.",
      "answers": [
       "hasn't been",
       "has not been"
      ],
      "why": "My cousin → he/she → *hasn't*, be → *been*.",
      "wrong": [
       {
        "a": [
         "haven't been",
         "have not been"
        ],
        "why": "*haven't* здесь не подходит: с he, she, it — *hasn't*."
       },
       {
        "a": [
         "hasn't was",
         "has not was"
        ],
        "why": "*was* — это 2-я форма. После hasn't нужна 3-я: *been*."
       },
       {
        "a": [
         "hasn't be",
         "has not be"
        ],
        "why": "После hasn't нужна 3-я форма: *been*."
       },
       {
        "a": [
         "didn't be",
         "don't be",
         "doesn't be"
        ],
        "why": "Здесь Present Perfect: *hasn't been*."
       }
      ],
      "other": "Напиши *hasn't* и 3-ю форму глагола be."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос — ответ",
   "say": "Соедини вопрос с кратким ответом.",
   "hint": "Have … ? — have / haven't; Has … ? — has / hasn't. И посмотри, кто в вопросе: you → I, your mum → she.",
   "items": [
    {
     "pairs": [
      {
       "l": "Ann, have you ever been to Sochi?",
       "r": "Yes, I have.",
       "why": "Спросили «ты» (you) → отвечаю *I*: Yes, I have."
      },
      {
       "l": "Has Kate packed her bag?",
       "r": "No, she hasn't.",
       "why": "Kate — *she*, вопрос с Has → *No, she hasn't.*"
      },
      {
       "l": "Have your parents booked the hotel?",
       "r": "Yes, they have.",
       "why": "your parents — *they*, вопрос с Have → *Yes, they have.*"
      },
      {
       "l": "Has your brother ever flown?",
       "r": "No, he hasn't.",
       "why": "brother — *he*, вопрос с Has → *No, he hasn't.*"
      },
      {
       "l": "Have you and Tom finished?",
       "r": "Yes, we have.",
       "why": "you and Tom — это *мы* → *Yes, we have.*"
      },
      {
       "l": "Has the bus arrived?",
       "r": "No, it hasn't.",
       "why": "the bus — *it*, вопрос с Has → *No, it hasn't.*"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Sam, have you ever seen a koala?",
        "r": "No, I haven't.",
        "why": "Спросили «ты» (you) → отвечаю *I*: No, I haven't."
       },
       {
        "l": "Has your mum ever been to Spain?",
        "r": "Yes, she has.",
        "why": "your mum — *she*, вопрос с Has → *Yes, she has.*"
       },
       {
        "l": "Have the boys cleaned the tent?",
        "r": "No, they haven't.",
        "why": "the boys — *they*, вопрос с Have → *No, they haven't.*"
       },
       {
        "l": "Has Dad found the map?",
        "r": "Yes, he has.",
        "why": "Dad — *he*, вопрос с Has → *Yes, he has.*"
       },
       {
        "l": "Have you and Lucy bought the tickets?",
        "r": "No, we haven't.",
        "why": "you and Lucy — это *мы* → *No, we haven't.*"
       },
       {
        "l": "Has the film started?",
        "r": "Yes, it has.",
        "why": "the film — *it*, вопрос с Has → *Yes, it has.*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новенький в лагере",
   "say": "Выбери верный вариант в каждой реплике с пропуском.",
   "hint": "Вопрос: *Have / Has* + кто + 3-я форма. Ответ — тем же словом. Отрицание: *haven't / hasn't* + 3-я форма.",
   "items": [
    {
     "names": [
      "Mike",
      "Ann"
     ],
     "scene": "Майк только что приехал в летний лагерь и знакомится с Энн.",
     "lines": [
      {
       "who": 0,
       "t": "Hi! I'm Mike. ___ you ever been to a summer camp before?",
       "opts": [
        {
         "t": "Have",
         "ok": true,
         "why": "you → *Have you ever been…?*"
        },
        {
         "t": "Has",
         "why": "*Has* — для he, she, it. С you — *Have*."
        },
        {
         "t": "Do",
         "why": "Здесь Present Perfect (been) — вопрос с *Have*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I ___. This is my third time here!",
       "opts": [
        {
         "t": "have",
         "ok": true,
         "why": "Спросили *Have you…?* — отвечаю *Yes, I have.*"
        },
        {
         "t": "has",
         "why": "*has* — для he, she, it. С I — *have*."
        },
        {
         "t": "have been",
         "why": "В кратком ответе 3-ю форму не повторяем: *Yes, I have.*"
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! I'm a bit nervous. I ___ anyone here.",
       "opts": [
        {
         "t": "haven't met",
         "ok": true,
         "why": "I → *haven't*, meet → *met*."
        },
        {
         "t": "haven't meet",
         "why": "После haven't нужна 3-я форма: meet — met — *met*."
        },
        {
         "t": "hasn't met",
         "why": "*hasn't* — для he, she, it. С I — *haven't met*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Don't worry! Look, that's Kate. ___ she said hello to you?",
       "opts": [
        {
         "t": "Has",
         "ok": true,
         "why": "she → *Has she said…?*"
        },
        {
         "t": "Have",
         "why": "*Have* — для I, you, we, they. С she — *Has*."
        },
        {
         "t": "Does",
         "why": "Здесь Present Perfect (said) — вопрос с *Has*."
        }
       ]
      },
      {
       "who": 0,
       "t": "No, she ___. Let's go and talk to her!",
       "opts": [
        {
         "t": "hasn't",
         "ok": true,
         "why": "Спросили *Has she…?* — отвечаю *No, she hasn't.*"
        },
        {
         "t": "haven't",
         "why": "*haven't* — для I, you, we, they. С she — *hasn't*."
        },
        {
         "t": "doesn't",
         "why": "Спросили с *Has*, значит и ответ с has: *No, she hasn't.*"
        }
       ]
      }
     ],
     "why": "Have / Has + кто + V3 — вопрос; haven't / hasn't + V3 — отрицание; краткий ответ тем же словом.",
     "retry": {
      "names": [
       "Granny",
       "Nick"
      ],
      "scene": "Бабушка звонит Нику в первый день каникул на море.",
      "lines": [
       {
        "who": 0,
        "t": "Hello, Nick! ___ you arrived at the hotel?",
        "opts": [
         {
          "t": "Have",
          "ok": true,
          "why": "you → *Have you arrived…?*"
         },
         {
          "t": "Has",
          "why": "*Has* — для he, she, it. С you — *Have*."
         },
         {
          "t": "Do",
          "why": "Здесь Present Perfect (arrived) — вопрос с *Have*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, we ___. Our room is great!",
        "opts": [
         {
          "t": "have",
          "ok": true,
          "why": "Спросили *Have you…?* — отвечаем *Yes, we have.*"
         },
         {
          "t": "has",
          "why": "*has* — для he, she, it. С we — *have*."
         },
         {
          "t": "have arrived",
          "why": "В кратком ответе 3-ю форму не повторяем: *Yes, we have.*"
         }
        ]
       },
       {
        "who": 0,
        "t": "Wonderful! And what about the sea?"
       },
       {
        "who": 1,
        "t": "We ___ in the sea. We're going tomorrow.",
        "opts": [
         {
          "t": "haven't swum",
          "ok": true,
          "why": "we → *haven't*, swim → *swum*."
         },
         {
          "t": "haven't swam",
          "why": "*swam* — 2-я форма. После haven't — 3-я: swim — swam — *swum*."
         },
         {
          "t": "hasn't swum",
          "why": "*hasn't* — для he, she, it. С we — *haven't swum*."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ your sister bought a new swimsuit?",
        "opts": [
         {
          "t": "Has",
          "ok": true,
          "why": "your sister → she → *Has your sister bought…?*"
         },
         {
          "t": "Have",
          "why": "*Have* — для I, you, we, they. Сестра — *she*: *Has*."
         },
         {
          "t": "Does",
          "why": "Здесь Present Perfect (bought) — вопрос с *Has*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, she ___. It's pink!",
        "opts": [
         {
          "t": "has",
          "ok": true,
          "why": "Спросили *Has your sister…?* — отвечаю *Yes, she has.*"
         },
         {
          "t": "have",
          "why": "*have* — для I, you, we, they. С she — *has*."
         },
         {
          "t": "does",
          "why": "Спросили с *Has*, значит и ответ с has: *Yes, she has.*"
         }
        ]
       }
      ],
      "why": "Have / Has + кто + V3 — вопрос; haven't / hasn't + V3 — отрицание; краткий ответ тем же словом."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай предложение",
   "say": "Перепиши предложение целиком так, как просят.",
   "hint": "Отрицание: *haven't / hasn't* + 3-я форма. Вопрос: *Have / Has* + кто + 3-я форма + ?",
   "items": [
    {
     "src": "Tom has packed his bag.",
     "task": "Сделай отрицание.",
     "answers": [
      "Tom hasn't packed his bag.",
      "Tom has not packed his bag."
     ],
     "why": "has → *hasn't*, packed остаётся: *Tom hasn't packed his bag.*",
     "wrong": [
      {
       "a": [
        "Tom haven't packed his bag.",
        "Tom have not packed his bag."
       ],
       "why": "Tom — he, поэтому *hasn't*."
      },
      {
       "a": [
        "Tom didn't pack his bag.",
        "Tom doesn't pack his bag."
       ],
       "why": "Здесь Present Perfect: *hasn't packed*."
      },
      {
       "a": [
        "Tom hasn't pack his bag.",
        "Tom has not pack his bag."
       ],
       "why": "После hasn't — 3-я форма: *packed*."
      }
     ],
     "other": "Нужно: Tom + *hasn't* + packed + his bag.",
     "retry": {
      "src": "Lucy has cleaned her room.",
      "task": "Сделай отрицание.",
      "answers": [
       "Lucy hasn't cleaned her room.",
       "Lucy has not cleaned her room."
      ],
      "why": "has → *hasn't*, cleaned остаётся: *Lucy hasn't cleaned her room.*",
      "wrong": [
       {
        "a": [
         "Lucy haven't cleaned her room.",
         "Lucy have not cleaned her room."
        ],
        "why": "Lucy — she, поэтому *hasn't*."
       },
       {
        "a": [
         "Lucy didn't clean her room.",
         "Lucy doesn't clean her room."
        ],
        "why": "Здесь Present Perfect: *hasn't cleaned*."
       },
       {
        "a": [
         "Lucy hasn't clean her room.",
         "Lucy has not clean her room."
        ],
        "why": "После hasn't — 3-я форма: *cleaned*."
       }
      ],
      "other": "Нужно: Lucy + *hasn't* + cleaned + her room."
     }
    },
    {
     "src": "You have seen the London Eye.",
     "task": "Сделай вопрос.",
     "answers": [
      "Have you seen the London Eye?"
     ],
     "why": "Have выходит в начало: *Have you seen the London Eye?*",
     "wrong": [
      {
       "a": [
        "You have seen the London Eye?"
       ],
       "why": "В вопросе *Have* стоит в начале: *Have you seen…?*"
      },
      {
       "a": [
        "Have you saw the London Eye?"
       ],
       "why": "*saw* — 2-я форма. Нужна 3-я: *seen*."
      },
      {
       "a": [
        "Did you see the London Eye?",
        "Do you see the London Eye?"
       ],
       "why": "Здесь Present Perfect: *Have you seen…?*"
      }
     ],
     "other": "Начни с Have: *Have you seen the London Eye?*",
     "retry": {
      "src": "They have visited the Kremlin.",
      "task": "Сделай вопрос.",
      "answers": [
       "Have they visited the Kremlin?"
      ],
      "why": "Have выходит в начало: *Have they visited the Kremlin?*",
      "wrong": [
       {
        "a": [
         "They have visited the Kremlin?"
        ],
        "why": "В вопросе *Have* стоит в начале: *Have they visited…?*"
       },
       {
        "a": [
         "Has they visited the Kremlin?"
        ],
        "why": "С they — *Have*."
       },
       {
        "a": [
         "Did they visit the Kremlin?",
         "Do they visit the Kremlin?"
        ],
        "why": "Здесь Present Perfect: *Have they visited…?*"
       }
      ],
      "other": "Начни с Have: *Have they visited the Kremlin?*"
     }
    },
    {
     "src": "Your dad has booked the tickets.",
     "task": "Сделай вопрос.",
     "answers": [
      "Has your dad booked the tickets?"
     ],
     "why": "Has выходит в начало: *Has your dad booked the tickets?*",
     "wrong": [
      {
       "a": [
        "Have your dad booked the tickets?"
       ],
       "why": "your dad — he, поэтому *Has*."
      },
      {
       "a": [
        "Your dad has booked the tickets?"
       ],
       "why": "В вопросе *Has* стоит в начале: *Has your dad booked…?*"
      },
      {
       "a": [
        "Does your dad book the tickets?",
        "Did your dad book the tickets?"
       ],
       "why": "Здесь Present Perfect: *Has your dad booked…?*"
      }
     ],
     "other": "Начни с Has: *Has your dad booked the tickets?*",
     "retry": {
      "src": "Your sister has been to Kazan.",
      "task": "Сделай вопрос.",
      "answers": [
       "Has your sister been to Kazan?"
      ],
      "why": "Has выходит в начало: *Has your sister been to Kazan?*",
      "wrong": [
       {
        "a": [
         "Have your sister been to Kazan?"
        ],
        "why": "your sister — she, поэтому *Has*."
       },
       {
        "a": [
         "Your sister has been to Kazan?"
        ],
        "why": "В вопросе *Has* стоит в начале: *Has your sister been…?*"
       },
       {
        "a": [
         "Was your sister in Kazan?",
         "Did your sister go to Kazan?"
        ],
        "why": "Здесь Present Perfect: *Has your sister been…?*"
       }
      ],
      "other": "Начни с Has: *Has your sister been to Kazan?*"
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Have или Has?",
   "say": "Разложи вопросы: с чего они начинаются.",
   "hint": "I, you, we, they (и несколько людей) — *Have*. he, she, it (и одно имя) — *Has*.",
   "items": [
    {
     "cols": [
      "Have …?",
      "Has …?"
     ],
     "why": "Have — с you, we, they; Has — с he, she, it.",
     "cards": [
      {
       "t": "… you ever been to Moscow?",
       "c": 0,
       "why": "you → *Have*."
      },
      {
       "t": "… your parents bought the tickets?",
       "c": 0,
       "why": "your parents — they → *Have*."
      },
      {
       "t": "… the twins finished their lunch?",
       "c": 0,
       "why": "the twins — they → *Have*."
      },
      {
       "t": "… Kate seen the new film?",
       "c": 1,
       "why": "Kate — she → *Has*."
      },
      {
       "t": "… your dog eaten its dinner?",
       "c": 1,
       "why": "your dog — it → *Has*."
      },
      {
       "t": "… Grandad ever flown in a plane?",
       "c": 1,
       "why": "Grandad — he → *Has*."
      }
     ],
     "retry": {
      "cols": [
       "Have …?",
       "Has …?"
      ],
      "why": "Have — с you, we, they; Has — с he, she, it.",
      "cards": [
       {
        "t": "… we packed the sandwiches?",
        "c": 0,
        "why": "we → *Have*."
       },
       {
        "t": "… your friends arrived?",
        "c": 0,
        "why": "your friends — they → *Have*."
       },
       {
        "t": "… you ever tried pizza with fish?",
        "c": 0,
        "why": "you → *Have*."
       },
       {
        "t": "… Ben found his camera?",
        "c": 1,
        "why": "Ben — he → *Has*."
       },
       {
        "t": "… the train left?",
        "c": 1,
        "why": "the train — it → *Has*."
       },
       {
        "t": "… your aunt ever been to Paris?",
        "c": 1,
        "why": "your aunt — she → *Has*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "hint": "Вопрос: *Have / Has* + кто + (ever) + 3-я форма + остальное.",
   "items": [
    {
     "ru": "Ты когда-нибудь был в Лондоне?",
     "words": [
      "have",
      "you",
      "ever",
      "been",
      "to",
      "London"
     ],
     "extra": [
      "has"
     ],
     "answer": "Have you ever been to London?",
     "why": "*Have* + you + ever + been.",
     "wrong": [
      {
       "a": "you have ever been to London",
       "why": "В вопросе *Have* стоит в начале: *Have you…?*"
      },
      {
       "a": "have you been ever to London",
       "why": "*ever* стоит перед 3-й формой: *ever been*."
      }
     ],
     "extraWhy": {
      "has": "С you — *Have*, а не has."
     },
     "retry": {
      "ru": "Твоя мама когда-нибудь была в Испании?",
      "words": [
       "has",
       "your",
       "mum",
       "ever",
       "been",
       "to",
       "Spain"
      ],
      "extra": [
       "have"
      ],
      "answer": "Has your mum ever been to Spain?",
      "why": "*Has* + your mum + ever + been.",
      "wrong": [
       {
        "a": "your mum has ever been to Spain",
        "why": "В вопросе *Has* стоит в начале: *Has your mum…?*"
       },
       {
        "a": "has your mum been ever to Spain",
        "why": "*ever* стоит перед 3-й формой: *ever been*."
       }
      ],
      "extraWhy": {
       "have": "your mum — she, поэтому *Has*, а не have."
      }
     }
    },
    {
     "ru": "Кейт не видела море.",
     "words": [
      "Kate",
      "hasn't",
      "seen",
      "the",
      "sea"
     ],
     "extra": [
      "saw"
     ],
     "answer": "Kate hasn't seen the sea.",
     "why": "Kate + *hasn't* + seen.",
     "wrong": [
      {
       "a": "hasn't Kate seen the sea",
       "why": "Это вопрос, а нужно отрицание: сначала *Kate*, потом *hasn't seen*."
      },
      {
       "a": "Kate seen hasn't the sea",
       "why": "*hasn't* стоит перед 3-й формой: *hasn't seen*."
      }
     ],
     "extraWhy": {
      "saw": "После hasn't — 3-я форма *seen*, а не saw."
     },
     "retry": {
      "ru": "Мы не купили сувениры.",
      "words": [
       "we",
       "haven't",
       "bought",
       "any",
       "souvenirs"
      ],
      "extra": [
       "buy"
      ],
      "answer": "We haven't bought any souvenirs.",
      "why": "We + *haven't* + bought.",
      "wrong": [
       {
        "a": "haven't we bought any souvenirs",
        "why": "Это вопрос, а нужно отрицание: сначала *we*, потом *haven't bought*."
       },
       {
        "a": "we bought haven't any souvenirs",
        "why": "*haven't* стоит перед 3-й формой: *haven't bought*."
       }
      ],
      "extraWhy": {
       "buy": "После haven't — 3-я форма *bought*, а не buy."
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "hint": "Проверь: Have или Has, haven't или hasn't — и стоит ли 3-я форма глагола.",
   "items": [
    {
     "s": "Have your brother ever won a prize?",
     "bad": 0,
     "fix": [
      "Has"
     ],
     "opts": [
      "Has",
      "Is",
      "Does"
     ],
     "why": "your brother — he, поэтому *Has your brother ever won…?*",
     "wrong": [
      {
       "a": [
        "Is"
       ],
       "why": "Present Perfect строят с has: *Has your brother won…?*"
      },
      {
       "a": [
        "Does"
       ],
       "why": "После does V3 не ставят. Здесь *Has*."
      }
     ],
     "pick": {
      "4": "*won* стоит верно: win — won — won. Ошибка в первом слове."
     },
     "retry": {
      "s": "Have Jane ever seen a dolphin?",
      "bad": 0,
      "fix": [
       "Has"
      ],
      "opts": [
       "Has",
       "Is",
       "Does"
      ],
      "why": "Jane — she, поэтому *Has Jane ever seen…?*",
      "wrong": [
       {
        "a": [
         "Is"
        ],
        "why": "Present Perfect строят с has: *Has Jane seen…?*"
       },
       {
        "a": [
         "Does"
        ],
        "why": "После does V3 не ставят. Здесь *Has*."
       }
      ],
      "pick": {
       "3": "*seen* стоит верно: see — saw — seen. Ошибка в первом слове."
      }
     }
    },
    {
     "s": "We haven't took any photos.",
     "bad": 2,
     "fix": [
      "taken"
     ],
     "opts": [
      "taken",
      "take",
      "taked"
     ],
     "why": "После haven't — 3-я форма: take — took — *taken*.",
     "wrong": [
      {
       "a": [
        "take"
       ],
       "why": "После haven't нужна 3-я форма: *taken*."
      },
      {
       "a": [
        "taked"
       ],
       "why": "take — неправильный глагол, такой формы нет: *taken*."
      }
     ],
     "pick": {
      "1": "*haven't* стоит верно: we → haven't. Ошибка в глаголе."
     },
     "retry": {
      "s": "I haven't wrote my postcards.",
      "bad": 2,
      "fix": [
       "written"
      ],
      "opts": [
       "written",
       "write",
       "writed"
      ],
      "why": "После haven't — 3-я форма: write — wrote — *written*.",
      "wrong": [
       {
        "a": [
         "write"
        ],
        "why": "После haven't нужна 3-я форма: *written*."
       },
       {
        "a": [
         "writed"
        ],
        "why": "write — неправильный глагол, такой формы нет: *written*."
       }
      ],
      "pick": {
       "1": "*haven't* стоит верно: I → haven't. Ошибка в глаголе."
      }
     }
    },
    {
     "s": "Have you ever been to Moscow? — Yes, I did.",
     "bad": 9,
     "fix": [
      "have"
     ],
     "opts": [
      "have",
      "has",
      "was"
     ],
     "why": "Спросили *Have* — отвечаем *Yes, I have.*",
     "wrong": [
      {
       "a": [
        "has"
       ],
       "why": "С I — *have*: Yes, I have."
      },
      {
       "a": [
        "was"
       ],
       "why": "Спросили с Have, значит и ответ с have: *Yes, I have.*"
      }
     ],
     "pick": {
      "0": "*Have* стоит верно: you → Have. Ошибка в ответе."
     },
     "retry": {
      "s": "Has your cat ever caught a mouse? — No, it didn't.",
      "bad": 10,
      "fix": [
       "hasn't"
      ],
      "opts": [
       "hasn't",
       "haven't",
       "isn't"
      ],
      "why": "Спросили *Has* — отвечаем *No, it hasn't.*",
      "wrong": [
       {
        "a": [
         "haven't"
        ],
        "why": "Кошка — *it*, поэтому *hasn't*."
       },
       {
        "a": [
         "isn't"
        ],
        "why": "Спросили с Has, значит и ответ с has: *No, it hasn't.*"
       }
      ],
      "pick": {
       "0": "*Has* стоит верно: your cat → Has. Ошибка в ответе."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильный ответ?",
   "hint": "Have …? — have / haven't. Has …? — has / hasn't. Местоимение в ответе — вместо того, о ком спросили.",
   "items": [
    {
     "q": "Правильно ли ответили на вопрос?",
     "rows": [
      {
       "s": "Have you ever been to Sochi? — Yes, I have.",
       "ok": true,
       "why": "Всё верно: Have you…? — Yes, I *have*.",
       "brief": "Have → have."
      },
      {
       "s": "Has Tom packed his bag? — No, he haven't.",
       "ok": false,
       "why": "Tom — he, поэтому *No, he hasn't.*",
       "brief": "с he — hasn't."
      },
      {
       "s": "Have your parents seen the film? — Yes, they have.",
       "ok": true,
       "why": "Всё верно: your parents — they, *Yes, they have.*",
       "brief": "they have — верно."
      },
      {
       "s": "Has Ann ever ridden a horse? — Yes, she did.",
       "ok": false,
       "why": "Спросили с Has — отвечаем с has: *Yes, she has.*",
       "brief": "Has → has."
      },
      {
       "s": "Has the shop opened? — No, it hasn't.",
       "ok": true,
       "why": "Всё верно: the shop — it, *No, it hasn't.*",
       "brief": "it hasn't — верно."
      },
      {
       "s": "Have you finished? — Yes, I have finish.",
       "ok": false,
       "why": "В кратком ответе глагол не нужен: *Yes, I have.*",
       "brief": "просто: Yes, I have."
      }
     ],
     "why": "Краткий ответ: Yes / No + местоимение + have / has (haven't / hasn't).",
     "retry": {
      "q": "Правильно ли ответили на вопрос?",
      "rows": [
       {
        "s": "Have you ever seen a whale? — No, I haven't.",
        "ok": true,
        "why": "Всё верно: Have you…? — No, I *haven't*.",
        "brief": "Have → haven't."
       },
       {
        "s": "Has Lucy bought the bread? — Yes, she have.",
        "ok": false,
        "why": "Lucy — she, поэтому *Yes, she has.*",
        "brief": "с she — has."
       },
       {
        "s": "Have the boys cleaned the tent? — No, they haven't.",
        "ok": true,
        "why": "Всё верно: the boys — they, *No, they haven't.*",
        "brief": "they haven't — верно."
       },
       {
        "s": "Has your dad ever been to Paris? — No, he didn't.",
        "ok": false,
        "why": "Спросили с Has — отвечаем с has: *No, he hasn't.*",
        "brief": "Has → hasn't."
       },
       {
        "s": "Has the bus left? — Yes, it has.",
        "ok": true,
        "why": "Всё верно: the bus — it, *Yes, it has.*",
        "brief": "it has — верно."
       },
       {
        "s": "Have you packed? — Yes, I have pack.",
        "ok": false,
        "why": "В кратком ответе глагол не нужен: *Yes, I have.*",
        "brief": "просто: Yes, I have."
       }
      ],
      "why": "Краткий ответ: Yes / No + местоимение + have / has (haven't / hasn't)."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "С he, she, it — *Has*, с I, you, we, they — *Have*.",
   "items": [
    {
     "q": "Три вопроса начинаются с *Has*. Какой — с *Have*?",
     "cards": [
      {
       "t": "… your sister ever been to Kazan?",
       "why": "your sister — she → *Has*. Подходит."
      },
      {
       "t": "… Max seen my phone?",
       "why": "Max — he → *Has*. Подходит."
      },
      {
       "t": "… your grandparents ever flown?",
       "ok": true,
       "why": "your grandparents — they → *Have*. Поэтому лишний."
      },
      {
       "t": "… the film started?",
       "why": "the film — it → *Has*. Подходит."
      }
     ],
     "why": "Has — с he, she, it; your grandparents — they → Have.",
     "retry": {
      "q": "Три вопроса начинаются с *Have*. Какой — с *Has*?",
      "cards": [
       {
        "t": "… you ever tried sushi?",
        "why": "you → *Have*. Подходит."
       },
       {
        "t": "… your friends arrived?",
        "why": "your friends — they → *Have*. Подходит."
       },
       {
        "t": "… the teacher checked our tests?",
        "ok": true,
        "why": "the teacher — he или she → *Has*. Поэтому лишний."
       },
       {
        "t": "… we packed the map?",
        "why": "we → *Have*. Подходит."
       }
      ],
      "why": "Have — с I, you, we, they; the teacher — he/she → Has."
     }
    }
   ]
  }
 ]
};
