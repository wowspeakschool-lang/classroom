/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-impersonal-it",
 "grade": 5,
 "group": "10+",
 "module": "Module 7 · In all weathers",
 "topic": "It-sentences (impersonal it)",
 "title": "It's cold. It's five o'clock: безличное it",
 "video": "10+/It sentences+seasons, months, weather.mp4",
 "memo": {
  "rule": "По-русски говорим просто: «Холодно», «Пять часов», «Далеко». По-английски так нельзя — в начале нужно *It is* (*It's*). Это it на русский не переводится.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Погода, природа",
     "{b:It's} freezing.\nМороз.\n{b:It's} raining.\nИдёт дождь.\n{b:It's} dark.\nТемно."
    ],
    [
     "Время",
     "{b:It's} five o'clock.\nПять часов.\n{b:It's} late.\nПоздно."
    ],
    [
     "Расстояние",
     "{b:It's} two kilometres from here.\nОтсюда два километра.\n{b:It's} far.\nДалеко."
    ]
   ]
  },
  "tables": [
   {
    "title": "Отрицание и вопрос",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{r:Нет}",
      "{b:It} {r:isn't} cold today.\nСегодня не холодно."
     ],
     [
      "{p:Вопрос}",
      "{b:Is it} far?\nЭто далеко?\nWhat time {b:is it}?\nКоторый час?"
     ],
     [
      "Вопрос о погоде",
      "What's the weather like? — {b:It's} sunny.\nКакая погода? — Солнечно."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Is cold today.",
    "good": "It's cold today.",
    "why": "Без *it* нельзя, даже если по-русски его нет."
   },
   {
    "bad": "It cold today.",
    "good": "It's cold today.",
    "why": "Нужен ещё *is*: It *is* cold = It's cold."
   },
   {
    "bad": "There is cold today.",
    "good": "It's cold today.",
    "why": "*There is* — «есть, находится». Про погоду, время, расстояние — *It's*."
   }
  ],
  "remember": "Погода, время, расстояние → начинаем с *It's*. В вопросе — *Is it …?*",
  "note": "Не путай с обычным it — «он, она, оно, это»: Where's my scarf? — *It's* on the chair. (Он на стуле.) Такое it заменяет предмет и переводится.",
  "examples": [
   {
    "en": "It's freezing today! Put on your coat.",
    "ru": "Сегодня мороз! Надень пальто."
   },
   {
    "en": "What time is it? — It's half past seven.",
    "ru": "Который час? — Половина восьмого."
   },
   {
    "en": "It's ten kilometres from my house to the lake.",
    "ru": "От моего дома до озера десять километров."
   },
   {
    "en": "Is it far? — No, it isn't.",
    "ru": "Это далеко? — Нет, недалеко."
   },
   {
    "en": "It's late. Let's go home.",
    "ru": "Уже поздно. Пойдём домой."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Как это сказать по-английски?",
   "hint": "Погода, время, расстояние → *It's …*. Не пропускай ни it, ни is. *There is* — это «есть, находится».",
   "items": [
    {
     "q": "«Сегодня ветрено».",
     "opts": [
      {
       "t": "It's windy today.",
       "why": "Погода → *It's*: It's windy today.",
       "ok": true
      },
      {
       "t": "Is windy today.",
       "why": "Пропущено *it*. По-русски его нет, а по-английски нужно: *It's* windy today."
      },
      {
       "t": "It windy today.",
       "why": "Пропущено *is*: It *is* windy = *It's* windy today."
      },
      {
       "t": "There is windy today.",
       "why": "*There is* — «есть, находится». Про погоду — *It's* windy today."
      }
     ],
     "retry": {
      "q": "«Сегодня облачно».",
      "opts": [
       {
        "t": "It's cloudy today.",
        "why": "Погода → *It's*: It's cloudy today.",
        "ok": true
       },
       {
        "t": "Is cloudy today.",
        "why": "Пропущено *it*. По-русски его нет, а по-английски нужно: *It's* cloudy today."
       },
       {
        "t": "It cloudy today.",
        "why": "Пропущено *is*: It *is* cloudy = *It's* cloudy today."
       },
       {
        "t": "There is cloudy today.",
        "why": "*There is* — «есть, находится». Про погоду — *It's* cloudy today."
       }
      ]
     }
    },
    {
     "q": "«Половина восьмого».",
     "opts": [
      {
       "t": "It's half past seven.",
       "why": "Время → *It's*: It's half past seven.",
       "ok": true
      },
      {
       "t": "Is half past seven.",
       "why": "Пропущено *it*: *It's* half past seven."
      },
      {
       "t": "There is half past seven.",
       "why": "*There is* — «есть, находится». Время — *It's* half past seven."
      }
     ],
     "retry": {
      "q": "«Уже поздно».",
      "opts": [
       {
        "t": "It's late.",
        "why": "Время → *It's*: It's late.",
        "ok": true
       },
       {
        "t": "Is late.",
        "why": "Пропущено *it*: *It's* late."
       },
       {
        "t": "There is late.",
        "why": "*There is* — «есть, находится». Про время — *It's* late."
       }
      ]
     }
    },
    {
     "q": "«До парка два километра».",
     "opts": [
      {
       "t": "It's two kilometres to the park.",
       "why": "Расстояние → *It's*: It's two kilometres to the park.",
       "ok": true
      },
      {
       "t": "Is two kilometres to the park.",
       "why": "Пропущено *it*: *It's* two kilometres to the park."
      },
      {
       "t": "There are two kilometres to the park.",
       "why": "*There are* — «есть, находятся». Расстояние — *It's* two kilometres."
      }
     ],
     "retry": {
      "q": "«Отсюда пять километров».",
      "opts": [
       {
        "t": "It's five kilometres from here.",
        "why": "Расстояние → *It's*: It's five kilometres from here.",
        "ok": true
       },
       {
        "t": "Is five kilometres from here.",
        "why": "Пропущено *it*: *It's* five kilometres from here."
       },
       {
        "t": "There are five kilometres from here.",
        "why": "*There are* — «есть, находятся». Расстояние — *It's* five kilometres."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Переводится it или нет?",
   "say": "Разложи предложения по столбикам.",
   "hint": "Спроси себя: it заменяет какой-то предмет? Если да — оно переводится. Если речь о погоде, времени или расстоянии — не переводится.",
   "items": [
    {
     "cols": [
      "it не переводится (погода, время, расстояние)",
      "it = он, она, оно, это (предмет)"
     ],
     "cards": [
      {
       "t": "It's snowing.",
       "c": 0,
       "why": "Погода: «Идёт снег». it не переводится."
      },
      {
       "t": "It's ten o'clock.",
       "c": 0,
       "why": "Время: «Десять часов». it не переводится."
      },
      {
       "t": "It's three kilometres from here.",
       "c": 0,
       "why": "Расстояние: «Отсюда три километра». it не переводится."
      },
      {
       "t": "It's very cold today.",
       "c": 0,
       "why": "Погода: «Сегодня очень холодно». it не переводится."
      },
      {
       "t": "Where's my scarf? — It's on the chair.",
       "c": 1,
       "why": "it = шарф: «Он на стуле»."
      },
      {
       "t": "I like this jacket. It's warm.",
       "c": 1,
       "why": "it = куртка: «Она тёплая». Здесь речь о куртке, а не о погоде."
      },
      {
       "t": "Look at my umbrella! It's red.",
       "c": 1,
       "why": "it = зонтик: «Он красный»."
      },
      {
       "t": "What's this? — It's a raincoat.",
       "c": 1,
       "why": "it = «это»: «Это плащ»."
      }
     ],
     "why": "Погода, время, расстояние — it не переводится; если it заменяет предмет — переводится.",
     "retry": {
      "cols": [
       "it не переводится (погода, время, расстояние)",
       "it = он, она, оно, это (предмет)"
      ],
      "cards": [
       {
        "t": "It's foggy this morning.",
        "c": 0,
        "why": "Погода: «Сегодня утром туман». it не переводится."
       },
       {
        "t": "It's half past six.",
        "c": 0,
        "why": "Время: «Половина седьмого». it не переводится."
       },
       {
        "t": "It's a kilometre to the river.",
        "c": 0,
        "why": "Расстояние: «До реки километр». it не переводится."
       },
       {
        "t": "It's raining again.",
        "c": 0,
        "why": "Погода: «Опять идёт дождь». it не переводится."
       },
       {
        "t": "Where's my hat? — It's in the box.",
        "c": 1,
        "why": "it = шапка: «Она в коробке»."
       },
       {
        "t": "I love my new coat. It's very warm.",
        "c": 1,
        "why": "it = пальто: «Оно очень тёплое». Речь о пальто, а не о погоде."
       },
       {
        "t": "Look at this T-shirt! It's yellow.",
        "c": 1,
        "why": "it = футболка: «Она жёлтая»."
       },
       {
        "t": "What's that? — It's a snowman.",
        "c": 1,
        "why": "it = «это»: «Это снеговик»."
       }
      ],
      "why": "Погода, время, расстояние — it не переводится; если it заменяет предмет — переводится."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши пропущенное",
   "say": "Впиши одно или два слова.",
   "hint": "Утверждение — *It's* / *It is*. Вопрос — *Is it …?* Отрицание — *isn't*.",
   "items": [
    {
     "q": "___ raining. Take your umbrella!",
     "answers": [
      "It's",
      "It is"
     ],
     "why": "Погода → *It's* raining («Идёт дождь»).",
     "wrong": [
      {
       "a": [
        "Is"
       ],
       "why": "Пропущено *it*: *It's* raining."
      },
      {
       "a": [
        "It"
       ],
       "why": "Пропущено *is*: *It's* raining."
      },
      {
       "a": [
        "There is",
        "There's"
       ],
       "why": "*There is* — «есть, находится». Про погоду — *It's* raining."
      }
     ],
     "other": "Про погоду начинаем с it + is.",
     "retry": {
      "q": "___ snowing! Let's make a snowman!",
      "answers": [
       "It's",
       "It is"
      ],
      "why": "Погода → *It's* snowing («Идёт снег»).",
      "wrong": [
       {
        "a": [
         "Is"
        ],
        "why": "Пропущено *it*: *It's* snowing."
       },
       {
        "a": [
         "It"
        ],
        "why": "Пропущено *is*: *It's* snowing."
       },
       {
        "a": [
         "There is",
         "There's"
        ],
        "why": "*There is* — «есть, находится». Про погоду — *It's* snowing."
       }
      ],
      "other": "Про погоду начинаем с it + is."
     }
    },
    {
     "q": "What time ___? — It's six o'clock.",
     "answers": [
      "is it"
     ],
     "why": "Вопрос о времени: What time *is it*?",
     "wrong": [
      {
       "a": [
        "it is",
        "it's"
       ],
       "why": "В вопросе is стоит *перед* it: What time *is it*?"
      },
      {
       "a": [
        "is"
       ],
       "why": "Пропущено *it*: What time *is it*?"
      }
     ],
     "other": "Вопрос: сначала is, потом it.",
     "retry": {
      "q": "___ far from here? — No, it isn't.",
      "answers": [
       "Is it"
      ],
      "why": "Вопрос о расстоянии: *Is it* far from here?",
      "wrong": [
       {
        "a": [
         "It is",
         "It's"
        ],
        "why": "В вопросе is стоит *перед* it: *Is it* far?"
       },
       {
        "a": [
         "Is"
        ],
        "why": "Пропущено *it*: *Is it* far?"
       }
      ],
      "other": "Вопрос: сначала is, потом it."
     }
    },
    {
     "q": "Take off your coat. It ___ cold today.",
     "answers": [
      "isn't",
      "is not"
     ],
     "why": "Пальто можно снять — значит, не холодно: It *isn't* cold today.",
     "wrong": [
      {
       "a": [
        "not",
        "no"
       ],
       "why": "Не хватает is: It *isn't* (is not) cold."
      },
      {
       "a": [
        "don't",
        "doesn't"
       ],
       "why": "С it здесь глагол is, поэтому отрицание — *isn't*."
      },
      {
       "a": [
        "is",
        "'s"
       ],
       "why": "Пальто снимают, когда *не* холодно: It *isn't* cold."
      }
     ],
     "other": "Нужно отрицание: «не холодно».",
     "retry": {
      "q": "We can walk to the park. It ___ far.",
      "answers": [
       "isn't",
       "is not"
      ],
      "why": "Можно дойти пешком — значит, недалеко: It *isn't* far.",
      "wrong": [
       {
        "a": [
         "not",
         "no"
        ],
        "why": "Не хватает is: It *isn't* (is not) far."
       },
       {
        "a": [
         "don't",
         "doesn't"
        ],
        "why": "С it здесь глагол is, поэтому отрицание — *isn't*."
       },
       {
        "a": [
         "is",
         "'s"
        ],
        "why": "Пешком идём, когда *недалеко*: It *isn't* far."
       }
      ],
      "other": "Нужно отрицание: «недалеко»."
     }
    },
    {
     "q": "___ ten kilometres from our house to the lake.",
     "answers": [
      "It's",
      "It is"
     ],
     "why": "Расстояние → *It's* ten kilometres.",
     "wrong": [
      {
       "a": [
        "Is"
       ],
       "why": "Пропущено *it*: *It's* ten kilometres."
      },
      {
       "a": [
        "There are",
        "There is",
        "There's"
       ],
       "why": "*There are* — «есть, находятся». Расстояние — *It's* ten kilometres."
      }
     ],
     "other": "Про расстояние начинаем с it + is.",
     "retry": {
      "q": "___ about three kilometres to the station.",
      "answers": [
       "It's",
       "It is"
      ],
      "why": "Расстояние → *It's* about three kilometres.",
      "wrong": [
       {
        "a": [
         "Is"
        ],
        "why": "Пропущено *it*: *It's* about three kilometres."
       },
       {
        "a": [
         "There are",
         "There is",
         "There's"
        ],
        "why": "*There are* — «есть, находятся». Расстояние — *It's* three kilometres."
       }
      ],
      "other": "Про расстояние начинаем с it + is."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Едем на озеро?",
   "say": "Выбери вариант в каждой реплике с пропуском.",
   "hint": "Погода, время, расстояние — *It's*. Вопрос — *Is it …?*",
   "items": [
    {
     "names": [
      "Ann",
      "Ben"
     ],
     "scene": "Анна и Бен хотят поехать на озеро.",
     "lines": [
      {
       "who": 0,
       "t": "Let's go to the lake today! What's the weather like?"
      },
      {
       "who": 1,
       "t": "___ sunny and warm.",
       "opts": [
        {
         "t": "It's",
         "why": "Погода → *It's* sunny.",
         "ok": true
        },
        {
         "t": "Is",
         "why": "Пропущено *it*: *It's* sunny."
        },
        {
         "t": "It",
         "why": "Пропущено *is*: *It's* sunny."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! ___ far from here?",
       "opts": [
        {
         "t": "Is it",
         "why": "Вопрос: сначала is, потом it — *Is it* far?",
         "ok": true
        },
        {
         "t": "It is",
         "why": "Это утверждение. В вопросе — *Is it* far?"
        },
        {
         "t": "Is",
         "why": "Пропущено *it*: *Is it* far?"
        }
       ]
      },
      {
       "who": 1,
       "t": "No, it isn't. ___ only two kilometres.",
       "opts": [
        {
         "t": "It's",
         "why": "Расстояние → *It's* only two kilometres.",
         "ok": true
        },
        {
         "t": "There are",
         "why": "*There are* — «есть, находятся». Расстояние — *It's* two kilometres."
        },
        {
         "t": "They are",
         "why": "*They* — «они». Про расстояние — *It's*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And what time is it now?"
      },
      {
       "who": 1,
       "t": "___ ten o'clock. Let's go!",
       "opts": [
        {
         "t": "It's",
         "why": "Время → *It's* ten o'clock.",
         "ok": true
        },
        {
         "t": "Is",
         "why": "Пропущено *it*: *It's* ten o'clock."
        },
        {
         "t": "There is",
         "why": "*There is* — «есть, находится». Время — *It's* ten o'clock."
        }
       ]
      }
     ],
     "why": "Погода, время, расстояние — It's; вопрос — Is it …?",
     "retry": {
      "names": [
       "Kate",
       "Leo"
      ],
      "scene": "Кейт смотрит в окно и зовёт Лео на каток.",
      "lines": [
       {
        "who": 0,
        "t": "Look out of the window, Leo!"
       },
       {
        "who": 1,
        "t": "Wow! ___ snowing!",
        "opts": [
         {
          "t": "It's",
          "why": "Погода → *It's* snowing.",
          "ok": true
         },
         {
          "t": "Is",
          "why": "Пропущено *it*: *It's* snowing."
         },
         {
          "t": "It",
          "why": "Пропущено *is*: *It's* snowing."
         }
        ]
       },
       {
        "who": 0,
        "t": "Let's go to the ice rink! ___ far?",
        "opts": [
         {
          "t": "Is it",
          "why": "Вопрос: сначала is, потом it — *Is it* far?",
          "ok": true
         },
         {
          "t": "It is",
          "why": "Это утверждение. В вопросе — *Is it* far?"
         },
         {
          "t": "Is",
          "why": "Пропущено *it*: *Is it* far?"
         }
        ]
       },
       {
        "who": 1,
        "t": "No. ___ only one kilometre from here.",
        "opts": [
         {
          "t": "It's",
          "why": "Расстояние → *It's* only one kilometre.",
          "ok": true
         },
         {
          "t": "There is",
          "why": "*There is* — «есть, находится». Расстояние — *It's* one kilometre."
         },
         {
          "t": "It",
          "why": "Пропущено *is*: *It's* one kilometre."
         }
        ]
       },
       {
        "who": 0,
        "t": "What time is it?"
       },
       {
        "who": 1,
        "t": "___ half past ten. Put on your scarf!",
        "opts": [
         {
          "t": "It's",
          "why": "Время → *It's* half past ten.",
          "ok": true
         },
         {
          "t": "Is",
          "why": "Пропущено *it*: *It's* half past ten."
         },
         {
          "t": "There is",
          "why": "*There is* — «есть, находится». Время — *It's* half past ten."
         }
        ]
       }
      ],
      "why": "Погода, время, расстояние — It's; вопрос — Is it …?"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди it, которое не переводится",
   "hint": "Погода, время, расстояние — это наше it. Если it заменяет вещь (шапку, шарф), его не отмечай.",
   "items": [
    {
     "task": "Нажми на каждое it, которое на русский *не переводится* (погода, время, расстояние).",
     "text": "Look, it's snowing! Where's my hat? Oh, it's on the chair. It's nine o'clock, so let's go. It isn't far to the park.",
     "ok": [
      1,
      11,
      17
     ],
     "notes": {
      "1": "Погода: «Идёт снег» — it не переводится.",
      "7": "Здесь it = шапка: «Она на стуле». Такое it переводится — не отмечаем.",
      "11": "Время: «Девять часов» — it не переводится.",
      "17": "Расстояние: «До парка недалеко» — it не переводится."
     },
     "why": "it's snowing, it's nine o'clock, it isn't far to the park — не переводятся; it's on the chair — это шапка.",
     "retry": {
      "task": "Нажми на каждое it, которое на русский *не переводится* (погода, время, расстояние).",
      "text": "Brr, it's freezing! Where's my scarf? Oh, it's in my bag. It's eight o'clock, so let's go. It's only a kilometre to school.",
      "ok": [
       1,
       11,
       17
      ],
      "notes": {
       "1": "Погода: «Мороз» — it не переводится.",
       "7": "Здесь it = шарф: «Он в сумке». Такое it переводится — не отмечаем.",
       "11": "Время: «Восемь часов» — it не переводится.",
       "17": "Расстояние: «Всего километр» — it не переводится."
      },
      "why": "it's freezing, it's eight o'clock, it's only a kilometre — не переводятся; it's in my bag — это шарф."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или с ошибкой?",
   "hint": "Есть ли it? Есть ли is? Не стоит ли there is там, где нужно it?",
   "items": [
    {
     "q": "Правильно ли сказано?",
     "rows": [
      {
       "s": "It's very windy today.",
       "ok": true,
       "why": "Здесь всё верно: погода → *It's* windy.",
       "brief": "погода → It's."
      },
      {
       "s": "Is ten o'clock.",
       "ok": false,
       "why": "Пропущено it: *It's* ten o'clock.",
       "brief": "нужно it."
      },
      {
       "s": "It isn't far from here to the park.",
       "ok": true,
       "why": "Здесь всё верно: отрицание — *It isn't* far.",
       "brief": "It isn't far — недалеко."
      },
      {
       "s": "There is cold in winter.",
       "ok": false,
       "why": "*There is* — «есть, находится». Про погоду: *It's* cold in winter.",
       "brief": "погода → It's."
      },
      {
       "s": "What time is it?",
       "ok": true,
       "why": "Здесь всё верно: в вопросе is перед it — What time *is it*?",
       "brief": "is перед it."
      },
      {
       "s": "It raining now.",
       "ok": false,
       "why": "Пропущено is: *It's* raining now.",
       "brief": "нужно is."
      }
     ],
     "why": "Погода, время, расстояние — It's (It is); вопрос — Is it …?",
     "retry": {
      "q": "Правильно ли сказано?",
      "rows": [
       {
        "s": "It's foggy this morning.",
        "ok": true,
        "why": "Здесь всё верно: погода → *It's* foggy.",
        "brief": "погода → It's."
       },
       {
        "s": "Is very hot in summer.",
        "ok": false,
        "why": "Пропущено it: *It's* very hot in summer.",
        "brief": "нужно it."
       },
       {
        "s": "Is it far to the station?",
        "ok": true,
        "why": "Здесь всё верно: в вопросе is перед it — *Is it* far?",
        "brief": "is перед it."
       },
       {
        "s": "There is snowing outside.",
        "ok": false,
        "why": "*There is* — «есть, находится». Про погоду: *It's* snowing outside.",
        "brief": "погода → It's."
       },
       {
        "s": "It's half past eight.",
        "ok": true,
        "why": "Здесь всё верно: время → *It's* half past eight.",
        "brief": "время → It's."
       },
       {
        "s": "It not cold today.",
        "ok": false,
        "why": "Пропущено is: It *isn't* (is not) cold today.",
        "brief": "отрицание — isn't."
       }
      ],
      "why": "Погода, время, расстояние — It's (It is); вопрос — Is it …?"
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Начни с *It's* / *It is*. Одно слово лишнее.",
   "items": [
    {
     "ru": "Отсюда до моря пять километров.",
     "words": [
      "It's",
      "five",
      "kilometres",
      "from",
      "here",
      "to",
      "the",
      "sea"
     ],
     "extra": [
      "There"
     ],
     "answer": "It's five kilometres from here to the sea.",
     "alt": [
      "It's five kilometres to the sea from here."
     ],
     "why": "Расстояние → *It's* five kilometres.",
     "wrong": [
      {
       "a": "five kilometres it's from here to the sea",
       "why": "Предложение начинается с *It's*: It's five kilometres…"
      },
      {
       "a": "it's five kilometres from the sea to here",
       "why": "По-русски «отсюда до моря»: *from here to the sea*."
      }
     ],
     "extraWhy": {
      "There": "*There* — для «есть, находится». Расстояние — *It's*."
     },
     "retry": {
      "ru": "Сегодня очень холодно.",
      "words": [
       "It",
       "is",
       "very",
       "cold",
       "today"
      ],
      "extra": [
       "There"
      ],
      "alt": [
       "Today it is very cold."
      ],
      "answer": "It is very cold today.",
      "why": "Погода → *It is* very cold.",
      "wrong": [
       {
        "a": "is it very cold today",
        "why": "Так получился вопрос. Утверждение: *It is* very cold today."
       },
       {
        "a": "it very cold is today",
        "why": "*is* стоит сразу после it: It is very cold today."
       }
      ],
      "extraWhy": {
       "There": "*There* — для «есть, находится». Про погоду — *It is*."
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Погода, время, расстояние: нужно и *it*, и *is*. *There is* здесь не подходит.",
   "items": [
    {
     "s": "Is very cold today.",
     "bad": 0,
     "fix": [
      "It's",
      "It is"
     ],
     "opts": [
      "It's",
      "There's",
      "It"
     ],
     "why": "Погода → *It's* very cold.",
     "wrong": [
      {
       "a": [
        "There's"
       ],
       "why": "*There's* — «есть, находится». Про погоду — *It's*."
      },
      {
       "a": [
        "It"
       ],
       "why": "Тогда пропадёт is. Нужно и it, и is: *It's*."
      }
     ],
     "pick": {
      "2": "*cold* — на месте: «холодно»."
     },
     "retry": {
      "s": "Is half past nine.",
      "bad": 0,
      "fix": [
       "It's",
       "It is"
      ],
      "opts": [
       "It's",
       "There's",
       "It"
      ],
      "why": "Время → *It's* half past nine.",
      "wrong": [
       {
        "a": [
         "There's"
        ],
        "why": "*There's* — «есть, находится». Время — *It's*."
       },
       {
        "a": [
         "It"
        ],
        "why": "Тогда пропадёт is. Нужно и it, и is: *It's*."
       }
      ],
      "pick": {
       "1": "*half* — на месте: half past nine — «половина десятого»."
      }
     }
    },
    {
     "s": "There is ten kilometres to the next town.",
     "bad": 0,
     "fix": [
      "It"
     ],
     "opts": [
      "It",
      "They",
      "This"
     ],
     "why": "Расстояние → *It* is ten kilometres.",
     "wrong": [
      {
       "a": [
        "They"
       ],
       "why": "*They* — «они». Про расстояние — *It* is."
      },
      {
       "a": [
        "This"
       ],
       "why": "*This* — «этот, это» про предмет. Про расстояние — *It* is."
      }
     ],
     "pick": {
      "1": "*is* — на месте: It *is* ten kilometres."
     },
     "retry": {
      "s": "There is five o'clock now.",
      "bad": 0,
      "fix": [
       "It"
      ],
      "opts": [
       "It",
       "They",
       "This"
      ],
      "why": "Время → *It* is five o'clock.",
      "wrong": [
       {
        "a": [
         "They"
        ],
        "why": "*They* — «они». Про время — *It* is."
       },
       {
        "a": [
         "This"
        ],
        "why": "*This* — «этот, это» про предмет. Про время — *It* is."
       }
      ],
      "pick": {
       "1": "*is* — на месте: It *is* five o'clock."
      }
     }
    },
    {
     "s": "It windy and cold today.",
     "bad": 0,
     "fix": [
      "It's",
      "It is"
     ],
     "opts": [
      "It's",
      "Is",
      "There's"
     ],
     "why": "Не хватало is: *It's* windy and cold today.",
     "wrong": [
      {
       "a": [
        "Is"
       ],
       "why": "Тогда пропадёт it. Нужно и it, и is: *It's*."
      },
      {
       "a": [
        "There's"
       ],
       "why": "*There's* — «есть, находится». Про погоду — *It's*."
      }
     ],
     "pick": {
      "1": "*windy* — на месте: «ветрено»."
     },
     "retry": {
      "s": "It late. Let's go home.",
      "bad": 0,
      "fix": [
       "It's",
       "It is"
      ],
      "opts": [
       "It's",
       "Is",
       "There's"
      ],
      "why": "Не хватало is: *It's* late.",
      "wrong": [
       {
        "a": [
         "Is"
        ],
        "why": "Тогда пропадёт it. Нужно и it, и is: *It's*."
       },
       {
        "a": [
         "There's"
        ],
        "why": "*There's* — «есть, находится». Про время — *It's*."
       }
      ],
      "pick": {
       "1": "*late* — на месте: «поздно»."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай предложение",
   "hint": "Отрицание — *It isn't …*. Вопрос — *Is it …?* О времени спрашивают *What time is it?*",
   "items": [
    {
     "src": "It's sunny today.",
     "task": "Сделай отрицательное предложение.",
     "answers": [
      "It isn't sunny today.",
      "It's not sunny today.",
      "It is not sunny today."
     ],
     "why": "Отрицание: It *isn't* sunny today.",
     "wrong": [
      {
       "a": [
        "It don't sunny today.",
        "It doesn't sunny today."
       ],
       "why": "С it здесь глагол is: It *isn't* sunny."
      },
      {
       "a": [
        "Is not sunny today.",
        "Isn't sunny today."
       ],
       "why": "Пропущено it: *It isn't* sunny today."
      }
     ],
     "other": "Поставь *not* после is (isn't).",
     "retry": {
      "src": "It's windy today.",
      "task": "Сделай отрицательное предложение.",
      "answers": [
       "It isn't windy today.",
       "It's not windy today.",
       "It is not windy today."
      ],
      "why": "Отрицание: It *isn't* windy today.",
      "wrong": [
       {
        "a": [
         "It don't windy today.",
         "It doesn't windy today."
        ],
        "why": "С it здесь глагол is: It *isn't* windy."
       },
       {
        "a": [
         "Is not windy today.",
         "Isn't windy today."
        ],
        "why": "Пропущено it: *It isn't* windy today."
       }
      ],
      "other": "Поставь *not* после is (isn't)."
     }
    },
    {
     "src": "It's far from the station.",
     "task": "Сделай вопрос.",
     "answers": [
      "Is it far from the station?"
     ],
     "why": "Вопрос: *Is it* far from the station?",
     "wrong": [
      {
       "a": [
        "It's far from the station?",
        "It is far from the station?"
       ],
       "why": "В вопросе is встаёт *перед* it: *Is it* far…?"
      },
      {
       "a": [
        "Is far from the station?"
       ],
       "why": "Пропущено it: *Is it* far…?"
      }
     ],
     "other": "Поменяй местами it и is.",
     "retry": {
      "src": "It's cold outside.",
      "task": "Сделай вопрос.",
      "answers": [
       "Is it cold outside?"
      ],
      "why": "Вопрос: *Is it* cold outside?",
      "wrong": [
       {
        "a": [
         "It's cold outside?",
         "It is cold outside?"
        ],
        "why": "В вопросе is встаёт *перед* it: *Is it* cold…?"
       },
       {
        "a": [
         "Is cold outside?"
        ],
        "why": "Пропущено it: *Is it* cold…?"
       }
      ],
      "other": "Поменяй местами it и is."
     }
    },
    {
     "src": "It's half past seven.",
     "task": "Задай вопрос, на который это ответ.",
     "answers": [
      "What time is it?",
      "What's the time?",
      "What is the time?"
     ],
     "why": "Спрашиваем о времени: *What time is it?*",
     "wrong": [
      {
       "a": [
        "What time it is?",
        "What time it's?"
       ],
       "why": "В вопросе is стоит *перед* it: What time *is it*?"
      },
      {
       "a": [
        "What time is?"
       ],
       "why": "Пропущено it: What time *is it*?"
      }
     ],
     "other": "Вопрос о времени начинается с What time…",
     "retry": {
      "src": "It's five o'clock.",
      "task": "Задай вопрос, на который это ответ.",
      "answers": [
       "What time is it?",
       "What's the time?",
       "What is the time?"
      ],
      "why": "Спрашиваем о времени: *What time is it?*",
      "wrong": [
       {
        "a": [
         "What time it is?",
         "What time it's?"
        ],
        "why": "В вопросе is стоит *перед* it: What time *is it*?"
       },
       {
        "a": [
         "What time is?"
        ],
        "why": "Пропущено it: What time *is it*?"
       }
      ],
      "other": "Вопрос о времени начинается с What time…"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "В трёх предложениях речь о погоде, времени или расстоянии. В лишнем it заменяет предмет.",
   "items": [
    {
     "q": "В трёх предложениях it не переводится. Какое лишнее?",
     "cards": [
      {
       "t": "It's foggy.",
       "why": "Погода: «Туманно». it не переводится — подходит."
      },
      {
       "t": "It's eleven o'clock.",
       "why": "Время: «Одиннадцать часов». it не переводится — подходит."
      },
      {
       "t": "It's my new coat.",
       "why": "Здесь it = «это»: «Это моё новое пальто». it переводится — лишнее.",
       "ok": true
      },
      {
       "t": "It's six kilometres to the village.",
       "why": "Расстояние: «До деревни шесть километров». it не переводится — подходит."
      }
     ],
     "why": "Погода, время, расстояние — it не переводится; It's my new coat — «Это моё пальто».",
     "retry": {
      "q": "В трёх предложениях it не переводится. Какое лишнее?",
      "cards": [
       {
        "t": "It's snowing.",
        "why": "Погода: «Идёт снег». it не переводится — подходит."
       },
       {
        "t": "It's late.",
        "why": "Время: «Поздно». it не переводится — подходит."
       },
       {
        "t": "It's two kilometres from here.",
        "why": "Расстояние: «Отсюда два километра». it не переводится — подходит."
       },
       {
        "t": "It's a warm jacket.",
        "why": "Здесь it = «это»: «Это тёплая куртка». it переводится — лишнее.",
        "ok": true
       }
      ],
      "why": "Погода, время, расстояние — it не переводится; It's a warm jacket — «Это тёплая куртка»."
     }
    }
   ]
  }
 ]
};
