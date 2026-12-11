/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-inversion-negative",
 "grade": 11,
 "group": "10+",
 "module": "Module 8 · Travel",
 "topic": "Inversion",
 "title": "Инверсия: Never have I…, Rarely do we…, Only then did I…",
 "memo": {
  "rule": "Предложение *начинается* с отрицательного слова (Never, Rarely, Hardly…) или с Only / Not until? Дальше порядок *как в вопросе*: {b:помощник} + {o:кто} + глагол. Так звучит сильнее и книжно.",
  "table": {
   "head": [
    "Обычно",
    "С инверсией"
   ],
   "rows": [
    [
     "I have never seen such a view.",
     "{r:Never} {b:have} {o:I} seen such a view.\nНикогда я не видел такого вида."
    ],
    [
     "We rarely go out during the week.",
     "{r:Rarely} {b:do} {o:we} go out during the week.\nМы редко куда-то ходим в будни."
    ],
    [
     "He didn't know about the storm.",
     "{r:Little} {b:did} {o:he} know about the storm.\nОн и не подозревал о шторме."
    ]
   ]
  },
  "tables": [
   {
    "title": "Какой помощник поставить вперёд",
    "head": [
     "В обычной фразе",
     "С инверсией"
    ],
    "rows": [
     [
      "есть помощник:\nhave, can, was…",
      "он и встаёт вперёд:\nNever {b:have} I…, Seldom {b:can} we…"
     ],
     [
      "просто глагол:\ngo, goes, went",
      "{b:do / does / did}, а глагол *без окончаний*:\nSeldom {b:does} she {o:travel}…"
     ]
    ]
   },
   {
    "title": "Слова-сигналы",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{r:Never, Rarely,}\n{r:Seldom}",
      "Seldom {b:does} she travel by train.\nОна редко ездит поездом."
     ],
     [
      "{r:Hardly … when}\n{r:No sooner … than}",
      "Hardly {b:had} we left when it began to rain.\nНе успели мы выйти, как пошёл дождь."
     ],
     [
      "{r:Not only …}\n{r:but also}",
      "Not only {b:is} it cheap, but it is also near the sea.\nЭто не только дёшево, но ещё и у моря."
     ],
     [
      "{r:Under no}\n{r:circumstances}",
      "Under no circumstances {b:should} you leave your bag.\nНи в коем случае не оставляйте сумку."
     ],
     [
      "{p:Only when / after}\n{p:Not until}",
      "Only when we landed {b:did} we relax.\nТолько когда мы приземлились, мы расслабились."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Never I have seen such a sunset.",
    "good": "Never have I seen such a sunset.",
    "why": "Сначала *помощник*, потом кто."
   },
   {
    "bad": "Rarely we go abroad.",
    "good": "Rarely do we go abroad.",
    "why": "Нет помощника — добавь *do / does / did*."
   },
   {
    "bad": "Only when did we arrive we saw it.",
    "good": "Only when we arrived did we see it.",
    "why": "После Only when переставляем во *второй* части."
   }
  ],
  "remember": "Отрицательное слово впереди → дальше как в вопросе: {r:Never} {b:have} {o:I}…, {r:Rarely} {b:do} {o:we}…",
  "note": "Hardly — только с *when*, No sooner — только с *than*. Если never, rarely стоят не в начале — порядок обычный: We rarely go out. Так же после Barely, Scarcely, Nowhere, In no way, On no account, Not since.",
  "examples": [
   {
    "en": "Rarely do we go out during the week.",
    "ru": "Мы редко куда-то ходим в будни."
   },
   {
    "en": "Never have I seen such a beautiful beach.",
    "ru": "Никогда я не видел такого красивого пляжа."
   },
   {
    "en": "No sooner had we checked in than the fire alarm went off.",
    "ru": "Не успели мы заселиться, как сработала пожарная сигнализация."
   },
   {
    "en": "Only then did I realise that my passport was at home.",
    "ru": "Только тогда я понял, что мой паспорт остался дома."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Отрицательное слово (Never, Rarely, Seldom, Little, Hardly…) в начале → дальше как в вопросе: помощник + кто + глагол. Нет помощника — do / does / did.",
   "items": [
    {
     "q": "Never ___ such a beautiful sunset.",
     "opts": [
      {
       "t": "have I seen",
       "ok": true,
       "why": "Never в начале → как в вопросе: *have I seen*."
      },
      {
       "t": "I have seen",
       "why": "После Never в начале порядок как в вопросе: сначала помощник — *have I seen*."
      },
      {
       "t": "have seen I",
       "why": "Кто стоит сразу после помощника: *have I seen*."
      }
     ],
     "retry": {
      "q": "Rarely ___ abroad in winter.",
      "opts": [
       {
        "t": "do we travel",
        "ok": true,
        "why": "Rarely в начале, помощника нет → *do we travel*."
       },
       {
        "t": "we travel",
        "why": "После Rarely в начале порядок как в вопросе. Помощника нет — нужен do: *do we travel*."
       },
       {
        "t": "travel we",
        "why": "Глагол вперёд не ставят — нужен помощник do: *do we travel*."
       }
      ]
     }
    },
    {
     "q": "Only when we reached the hotel ___ that the bag was missing.",
     "opts": [
      {
       "t": "did we notice",
       "ok": true,
       "why": "После Only when … переставляем во второй части: *did we notice*."
      },
      {
       "t": "we noticed",
       "why": "После Only when … во второй части порядок как в вопросе: *did we notice*."
      },
      {
       "t": "noticed we",
       "why": "Глагол вперёд не ставят — нужен помощник did: *did we notice*."
      }
     ],
     "retry": {
      "q": "Not until the plane landed ___ relax.",
      "opts": [
       {
        "t": "did I",
        "ok": true,
        "why": "После Not until … во второй части как в вопросе: *did I* relax."
       },
       {
        "t": "I did",
        "why": "Порядок как в вопросе: сначала помощник, потом кто — *did I*."
       },
       {
        "t": "I",
        "why": "После Not until … во второй части нужен помощник: *did I* relax."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Начни по-другому",
   "say": "Перепиши предложение, как сказано.",
   "hint": "Отрицательное слово (Never, Rarely, Seldom, Little, Hardly…) в начале → дальше как в вопросе: помощник + кто + глагол. Нет помощника — do / does / did.",
   "items": [
    {
     "src": "I have never seen such a beautiful beach.",
     "task": "Начни с Never: Never …",
     "answers": [
      "Never have I seen such a beautiful beach."
     ],
     "why": "Never в начале → *Never have I seen* such a beautiful beach.",
     "wrong": [
      {
       "a": [
        "Never I have seen such a beautiful beach."
       ],
       "why": "После Never сначала помощник, потом кто: *have I*."
      },
      {
       "a": [
        "Never did I see such a beautiful beach."
       ],
       "why": "Не меняй время: в исходной фразе have seen → *Never have I seen*."
      }
     ],
     "other": "Нужно: Never have I seen such a beautiful beach.",
     "retry": {
      "src": "We rarely eat out when we travel.",
      "task": "Начни с Rarely: Rarely …",
      "answers": [
       "Rarely do we eat out when we travel."
      ],
      "why": "Помощника нет → *Rarely do we eat out* when we travel.",
      "wrong": [
       {
        "a": [
         "Rarely we eat out when we travel."
        ],
        "why": "После Rarely в начале нужен помощник: *do we* eat out."
       },
       {
        "a": [
         "Rarely we do eat out when we travel."
        ],
        "why": "Сначала помощник, потом кто: *do we*."
       }
      ],
      "other": "Нужно: Rarely do we eat out when we travel."
     }
    },
    {
     "src": "She didn't know that the trip would change her life.",
     "task": "Начни с Little: Little …",
     "answers": [
      "Little did she know that the trip would change her life.",
      "Little did she know the trip would change her life."
     ],
     "why": "«Она и не подозревала» → *Little did she know* that the trip would change her life.",
     "wrong": [
      {
       "a": [
        "Little she knew that the trip would change her life.",
        "Little she knew the trip would change her life."
       ],
       "why": "После Little в начале — как в вопросе: *did she know*."
      },
      {
       "a": [
        "Little did she knew that the trip would change her life.",
        "Little did she knew the trip would change her life."
       ],
       "why": "После did глагол без окончаний: did she *know*."
      },
      {
       "a": [
        "Little didn't she know that the trip would change her life.",
        "Little didn't she know the trip would change her life."
       ],
       "why": "Little уже отрицание, not не нужно: *Little did she know*."
      }
     ],
     "other": "Нужно: Little did she know that the trip would change her life.",
     "retry": {
      "src": "We had just left the hotel when it started to rain.",
      "task": "Начни с Hardly: Hardly …",
      "answers": [
       "Hardly had we left the hotel when it started to rain."
      ],
      "why": "Hardly в начале → *Hardly had we left* the hotel when it started to rain.",
      "wrong": [
       {
        "a": [
         "Hardly we had left the hotel when it started to rain."
        ],
        "why": "После Hardly сначала помощник: *had we* left."
       },
       {
        "a": [
         "Hardly had we left the hotel than it started to rain."
        ],
        "why": "Hardly — в паре с *when*; than — с No sooner."
       }
      ],
      "other": "Нужно: Hardly had we left the hotel when it started to rain."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Собери предложение",
   "say": "Соедини начало и конец.",
   "hint": "Hardly … when, No sooner … than, Not only … but also.",
   "items": [
    {
     "pairs": [
      {
       "l": "No sooner had we sat down",
       "r": "than the train started moving.",
       "why": "No sooner … *than*: не успели сесть, как поезд тронулся."
      },
      {
       "l": "Hardly had the show begun",
       "r": "when the lights went out.",
       "why": "Hardly … *when*: едва началось шоу, как погас свет."
      },
      {
       "l": "Not only did we miss the bus,",
       "r": "but we also lost our map.",
       "why": "Not only … *but also*: не только опоздали, но и потеряли карту."
      },
      {
       "l": "Under no circumstances",
       "r": "should you open the emergency door.",
       "why": "Under no circumstances + *should you*: ни в коем случае не открывайте."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "No sooner had I arrived",
        "r": "than my phone rang.",
        "why": "No sooner … *than*: не успел приехать, как зазвонил телефон."
       },
       {
        "l": "Hardly had we checked in",
        "r": "when the fire alarm went off.",
        "why": "Hardly … *when*: едва заселились, как сработала сигнализация."
       },
       {
        "l": "Not only is the hotel cheap,",
        "r": "but it is also close to the beach.",
        "why": "Not only … *but also*: не только дешёвая, но и близко к пляжу."
       },
       {
        "l": "On no account",
        "r": "should you feed the animals.",
        "why": "On no account + *should you*: ни в коем случае не кормите животных."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши помощник",
   "say": "Впиши одно слово-помощник.",
   "hint": "Отрицательное слово (Never, Rarely, Seldom, Little, Hardly…) в начале → дальше как в вопросе: помощник + кто + глагол. Нет помощника — do / does / did. После Only when / Only after / Not until … переставляем слова во второй части: Only when we arrived did we see…",
   "items": [
    {
     "q": "Seldom ___ my grandfather travel by plane — he prefers trains.",
     "answers": [
      "does"
     ],
     "why": "Помощника нет, my grandfather — он → Seldom *does* my grandfather travel.",
     "wrong": [
      {
       "a": [
        "do"
       ],
       "why": "my grandfather — он → *does*."
      },
      {
       "a": [
        "is"
       ],
       "why": "После помощника стоит travel (не travelling) → нужен *does*."
      }
     ],
     "other": "Нужно: does.",
     "retry": {
      "q": "Never ___ we seen so many stars in the sky!",
      "answers": [
       "have",
       "had"
      ],
      "why": "seen — третья форма → Never *have* we seen.",
      "wrong": [
       {
        "a": [
         "did"
        ],
        "why": "После did — глагол без окончаний (see). С seen нужен *have*."
       },
       {
        "a": [
         "were",
         "are"
        ],
        "why": "seen — третья форма, к ней нужен *have*."
       }
      ],
      "other": "Нужно: have."
     }
    },
    {
     "q": "Only after the guide explained the map ___ we understand where we were.",
     "answers": [
      "did",
      "could"
     ],
     "why": "После Only after … во второй части как в вопросе, прошлое → *did* we understand.",
     "wrong": [
      {
       "a": [
        "do"
       ],
       "why": "Это было в прошлом (explained) → *did*."
      },
      {
       "a": [
        "we"
       ],
       "why": "we уже есть после пропуска. Нужен помощник: *did* we understand."
      }
     ],
     "other": "Нужно: did.",
     "retry": {
      "q": "Not since my childhood ___ I been so excited about a trip.",
      "answers": [
       "have",
       "had"
      ],
      "why": "been — третья форма → Not since my childhood *have* I been so excited.",
      "wrong": [
       {
        "a": [
         "did"
        ],
        "why": "После did — глагол без окончаний. С been нужен *have*."
       },
       {
        "a": [
         "was",
         "am"
        ],
        "why": "been — третья форма, к ней нужен *have*."
       }
      ],
      "other": "Нужно: have."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Слова-сигналы",
   "hint": "Отрицательное слово (Never, Rarely, Seldom, Little, Hardly…) в начале → дальше как в вопросе: помощник + кто + глагол. Нет помощника — do / does / did.",
   "items": [
    {
     "task": "Нажми на все слова, из-за которых в предложении инверсия (помощник перед кто).",
     "text": "Our trip to Iceland was amazing. Never have I seen such waterfalls! We had never slept in a tent before, and we usually stay in hotels. Rarely do we sleep outside! Little did we know how cold the nights would be.",
     "ok": [
      6,
      26,
      31
     ],
     "notes": {
      "14": "never тут не в начале: We had never slept — порядок обычный.",
      "22": "usually — не отрицательное слово: инверсии нет."
     },
     "why": "Never have I…, Rarely do we…, Little did we… — отрицательное слово в начале, дальше как в вопросе.",
     "retry": {
      "task": "Нажми на все слова, из-за которых в предложении инверсия (помощник перед кто).",
      "text": "Last summer we went to Italy. Seldom have I eaten such good pizza! We often go to the seaside, but this time we chose the mountains. Hardly had we arrived when it started to snow. Never did we expect snow in July!",
      "ok": [
       6,
       26,
       35
      ],
      "notes": {
       "14": "often — не отрицательное слово: инверсии нет."
      },
      "why": "Seldom have I…, Hardly had we…, Never did we… — отрицательное слово в начале, дальше как в вопросе."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение с инверсией",
   "say": "Начни со слова с большой буквы. Одно слово лишнее.",
   "hint": "Отрицательное слово (Never, Rarely, Seldom, Little, Hardly…) в начале → дальше как в вопросе: помощник + кто + глагол. Нет помощника — do / does / did.",
   "items": [
    {
     "ru": "Никогда я так не уставал.",
     "words": [
      "Never",
      "have",
      "I",
      "been",
      "so",
      "tired"
     ],
     "extra": [
      "did"
     ],
     "answer": "Never have I been so tired.",
     "why": "Never в начале → *have I* been.",
     "extraWhy": {
      "did": "been — третья форма, к ней нужен have: Never *have* I been."
     },
     "wrong": [
      {
       "a": "Never I have been so tired.",
       "why": "После Never сначала помощник, потом кто: *have I*."
      },
      {
       "a": "I have never been so tired.",
       "why": "Так тоже верно, но в задании нужна инверсия: начни с Never — *Never have I been*."
      }
     ],
     "other": "Never + have + I + been + so tired.",
     "retry": {
      "ru": "Она редко путешествует одна.",
      "words": [
       "Rarely",
       "does",
       "she",
       "travel",
       "alone"
      ],
      "extra": [
       "travels"
      ],
      "answer": "Rarely does she travel alone.",
      "why": "Помощника нет → *does she travel*.",
      "extraWhy": {
       "travels": "После does — глагол без -s: does she *travel*."
      },
      "wrong": [
       {
        "a": "Rarely she does travel alone.",
        "why": "Сначала помощник, потом кто: *does she*."
       },
       {
        "a": "She rarely travels alone.",
        "why": "Так тоже верно, но в задании нужна инверсия: *Rarely does she travel* alone."
       }
      ],
      "other": "Rarely + does + she + travel + alone."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Отрицательное слово (Never, Rarely, Seldom, Little, Hardly…) в начале → дальше как в вопросе: помощник + кто + глагол. Нет помощника — do / does / did. После Only when / Only after / Not until … переставляем слова во второй части: Only when we arrived did we see…",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "Never have I seen such a crowded airport.",
       "ok": true,
       "why": "Never → *have I* seen. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Rarely we travel by train.",
       "ok": false,
       "why": "После Rarely в начале нужен помощник: *Rarely do we travel*.",
       "brief": "Нужно do we travel."
      },
      {
       "s": "Only after the storm did the ferry leave.",
       "ok": true,
       "why": "Only after … → *did the ferry leave*. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "No sooner had we landed than it began to snow.",
       "ok": true,
       "why": "No sooner had we … than. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Hardly we had sat down when the plane took off.",
       "ok": false,
       "why": "После Hardly сначала помощник: *Hardly had we* sat down.",
       "brief": "Нужно had we."
      }
     ],
     "why": "Отрицательное слово или Only / Not until в начале → помощник + кто.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Seldom does it rain here in summer.",
        "ok": true,
        "why": "Seldom → *does it* rain. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Not until midnight we reached the hotel.",
        "ok": false,
        "why": "После Not until … нужна инверсия: *did we reach* the hotel.",
        "brief": "Нужно did we reach."
       },
       {
        "s": "Little did he know that his passport was in the taxi.",
        "ok": true,
        "why": "Little → *did he know*. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Not only was the room dirty, but it was also noisy.",
        "ok": true,
        "why": "Not only → *was the room*; but … also. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Only when I opened my bag I saw the problem.",
        "ok": false,
        "why": "После Only when … во второй части инверсия: *did I see* the problem.",
        "brief": "Нужно did I see."
       }
      ],
      "why": "Отрицательное слово или Only / Not until в начале → помощник + кто."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Hardly — с when, No sooner — с than. Помощник: he / she / it → does; с третьей формой (seen, been) — have.",
   "items": [
    {
     "s": "Hardly had we left the hotel than it started to rain.",
     "bad": 6,
     "fix": [
      "when"
     ],
     "why": "Hardly … *when*.",
     "wrong": [
      {
       "a": [
        "then"
       ],
       "why": "Пара для Hardly — *when*."
      }
     ],
     "pick": {
      "0": "*Hardly* оставляем — исправь пару к нему: Hardly … *when*.",
      "1": "*had* — верно: Hardly *had* we left. Ошибка дальше."
     },
     "retry": {
      "s": "No sooner had the plane landed when everyone stood up.",
      "bad": 6,
      "fix": [
       "than"
      ],
      "why": "No sooner … *than*.",
      "wrong": [
       {
        "a": [
         "then"
        ],
        "why": "Пара для No sooner — *than* (не then)."
       }
      ],
      "pick": {
       "2": "*had* — верно: No sooner *had* the plane landed. Ошибка дальше."
      }
     }
    },
    {
     "s": "Seldom do my grandmother travel abroad.",
     "bad": 1,
     "fix": [
      "does"
     ],
     "why": "my grandmother — она → Seldom *does* my grandmother travel.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "Дальше travel (не travelling) → нужен *does*."
      }
     ],
     "pick": {
      "0": "*Seldom* — верно: после него инверсия."
     },
     "retry": {
      "s": "Never did I been so happy on holiday.",
      "bad": 1,
      "fix": [
       "have",
       "had"
      ],
      "why": "been — третья форма → Never *have* I been.",
      "wrong": [
       {
        "a": [
         "do"
        ],
        "why": "После do / did третью форму не ставят. С been нужен *have*."
       }
      ],
      "pick": {
       "3": "*been* — верно, если помощник have. Ошибка в помощнике."
      }
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Нужна инверсия?",
   "say": "Разложи начала предложений: что идёт после них?",
   "hint": "Инверсия — только если отрицательное слово стоит в самом начале.",
   "items": [
    {
     "cols": [
      "дальше как в вопросе: have I, do we",
      "дальше обычный порядок: I have, we go"
     ],
     "why": "Never, Seldom, Under no circumstances в начале — инверсия. We seldom, Usually, Last summer — обычный порядок.",
     "cards": [
      {
       "t": "Never …",
       "c": 0,
       "why": "Never в начале → *Never have I…*"
      },
      {
       "t": "Seldom …",
       "c": 0,
       "why": "Seldom в начале → *Seldom do we…*"
      },
      {
       "t": "Under no circumstances …",
       "c": 0,
       "why": "Under no circumstances в начале → *Under no circumstances should you…*"
      },
      {
       "t": "We seldom …",
       "c": 1,
       "why": "seldom не в начале (сначала We) → обычный порядок: *We seldom go…*"
      },
      {
       "t": "Usually …",
       "c": 1,
       "why": "usually — не отрицательное слово → обычный порядок: *Usually we go…*"
      },
      {
       "t": "Last summer …",
       "c": 1,
       "why": "Это просто время → обычный порядок: *Last summer we went…*"
      }
     ],
     "retry": {
      "cols": [
       "дальше как в вопросе: have I, do we",
       "дальше обычный порядок: I have, we go"
      ],
      "why": "Rarely, No sooner, Little в начале — инверсия. I rarely, Often, In July — обычный порядок.",
      "cards": [
       {
        "t": "Rarely …",
        "c": 0,
        "why": "Rarely в начале → *Rarely do we…*"
       },
       {
        "t": "No sooner …",
        "c": 0,
        "why": "No sooner в начале → *No sooner had we…*"
       },
       {
        "t": "Little …",
        "c": 0,
        "why": "Little в начале → *Little did he know…*"
       },
       {
        "t": "I rarely …",
        "c": 1,
        "why": "rarely не в начале (сначала I) → обычный порядок: *I rarely travel…*"
       },
       {
        "t": "Often …",
        "c": 1,
        "why": "often — не отрицательное слово → обычный порядок: *Often we go…*"
       },
       {
        "t": "In July …",
        "c": 1,
        "why": "Это просто время → обычный порядок: *In July we went…*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди ошибку",
   "hint": "Отрицательное слово (Never, Rarely, Seldom, Little, Hardly…) в начале → дальше как в вопросе: помощник + кто + глагол. Нет помощника — do / does / did.",
   "items": [
    {
     "q": "В трёх предложениях порядок слов верный. Где ошибка?",
     "cards": [
      {
       "t": "Seldom she travels alone.",
       "ok": true,
       "why": "Ошибка: после Seldom в начале — *Seldom does she travel* alone."
      },
      {
       "t": "Never have I felt so tired.",
       "why": "Верно: Never → *have I*."
      },
      {
       "t": "Rarely do they go abroad.",
       "why": "Верно: Rarely → *do they*."
      },
      {
       "t": "Only then did I understand.",
       "why": "Верно: Only then → *did I*."
      }
     ],
     "why": "После отрицательного слова или Only then в начале — помощник + кто.",
     "retry": {
      "q": "В трёх предложениях порядок слов верный. Где ошибка?",
      "cards": [
       {
        "t": "Never I have seen such a storm.",
        "ok": true,
        "why": "Ошибка: после Never — *Never have I seen*."
       },
       {
        "t": "Little did we know the truth.",
        "why": "Верно: Little → *did we*."
       },
       {
        "t": "Not until noon did the rain stop.",
        "why": "Верно: Not until noon → *did the rain stop*."
       },
       {
        "t": "Hardly had I sat down when the phone rang.",
        "why": "Верно: Hardly *had I* … when."
       }
      ],
      "why": "После отрицательного слова или Not until в начале — помощник + кто."
     }
    }
   ]
  }
 ]
};
