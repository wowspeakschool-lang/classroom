/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-passive-tenses",
 "grade": 11,
 "group": "10+",
 "module": "Module 4 · Danger!",
 "topic": "Passive Voice",
 "title": "Passive Voice: is being built, has been closed, will be opened",
 "memo": {
  "rule": "В пассиве по временам меняется только *be*. В конце всегда стоит *V3* — он не меняется.",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "Present Continuous",
     "{b:am / is / are}\n{o:being} + V3",
     "A new hospital {b:is} {o:being} built.\nСейчас строят новую больницу."
    ],
    [
     "Past Continuous",
     "{b:was / were}\n{o:being} + V3",
     "The man {b:was} {o:being} carried to the ambulance.\nМужчину (в тот момент) несли к скорой."
    ],
    [
     "Present Perfect",
     "{b:has / have}\n{o:been} + V3",
     "The road {b:has} {o:been} closed.\nДорогу перекрыли."
    ],
    [
     "Past Perfect",
     "{b:had}\n{o:been} + V3",
     "The fire {b:had} {o:been} put out before we came.\nПожар потушили до нашего прихода."
    ],
    [
     "Future Simple",
     "{b:will}\n{o:be} + V3",
     "The bridge {b:will} {o:be} repaired soon.\nМост скоро починят."
    ],
    [
     "Future Perfect",
     "{b:will have}\n{o:been} + V3",
     "The houses {b:will have} {o:been} rebuilt by May.\nК маю дома уже отстроят."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "The road is repairing now.",
    "good": "The road is being repaired now.",
    "why": "Дорога сама не ремонтирует — нужно *being* + V3."
   },
   {
    "bad": "The climbers have rescued.",
    "good": "The climbers have been rescued.",
    "why": "Альпинистов спасли — *been* + V3."
   },
   {
    "bad": "The results will announced tomorrow.",
    "good": "The results will be announced tomorrow.",
    "why": "После will — *be* + V3."
   }
  ],
  "remember": "{o:being} — процесс (now, at the moment, when…). {o:been} — после has / have / had / will have. {o:be} — сразу после will.",
  "note": "Future Perfect — «к моменту в будущем уже будет сделано»: by May, by the end of the year, by then.",
  "examples": [
   {
    "en": "The streets are being cleared after the storm.",
    "ru": "После бури расчищают улицы."
   },
   {
    "en": "The missing climbers have been found.",
    "ru": "Пропавших альпинистов нашли."
   },
   {
    "en": "The injured skier will be taken to hospital by helicopter.",
    "ru": "Пострадавшего лыжника доставят в больницу на вертолёте."
   },
   {
    "en": "By next summer, the new hospital will have been built.",
    "ru": "К следующему лету новую больницу уже построят."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Время и пример",
   "say": "Соедини название времени и пример.",
   "hint": "being — Continuous; has / have / had been — Perfect; will be — Future Simple; will have been — Future Perfect.",
   "items": [
    {
     "pairs": [
      {
       "l": "Present Continuous",
       "r": "The bridge is being repaired.",
       "why": "is being + V3 — ремонтируют сейчас."
      },
      {
       "l": "Present Perfect",
       "r": "The bridge has been repaired.",
       "why": "has been + V3 — уже отремонтировали."
      },
      {
       "l": "Past Perfect",
       "r": "The bridge had been repaired before the flood.",
       "why": "had been + V3 — отремонтировали до наводнения."
      },
      {
       "l": "Future Simple",
       "r": "The bridge will be repaired next year.",
       "why": "will be + V3 — отремонтируют в следующем году."
      },
      {
       "l": "Future Perfect",
       "r": "The bridge will have been repaired by May.",
       "why": "will have been + V3 — к маю уже отремонтируют."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Past Continuous",
        "r": "The road was being cleared when we arrived.",
        "why": "was being + V3 — расчищали в тот момент."
       },
       {
        "l": "Present Perfect",
        "r": "The road has been cleared.",
        "why": "has been + V3 — уже расчистили."
       },
       {
        "l": "Past Perfect",
        "r": "The road had been cleared before the snow started again.",
        "why": "had been + V3 — расчистили до того, как снова пошёл снег."
       },
       {
        "l": "Future Simple",
        "r": "The road will be cleared tomorrow.",
        "why": "will be + V3 — расчистят завтра."
       },
       {
        "l": "Future Perfect",
        "r": "The road will have been cleared by tonight.",
        "why": "will have been + V3 — к вечеру уже расчистят."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "Сейчас, в процессе — is being + V3. Уже сделано — has been + V3. К моменту в будущем (by…) — will have been + V3.",
   "items": [
    {
     "q": "Sorry, you can't use the lift. It ___ at the moment.",
     "opts": [
      {
       "t": "is being repaired",
       "ok": true,
       "why": "At the moment — процесс: *is being repaired*."
      },
      {
       "t": "is repairing",
       "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: It *is being repaired*."
      },
      {
       "t": "has been repaired",
       "why": "has been repaired — уже готово, лифтом можно было бы пользоваться. А at the moment — процесс: *is being repaired*."
      }
     ],
     "retry": {
      "q": "We can't go into the gym — the floor ___ right now.",
      "opts": [
       {
        "t": "is being cleaned",
        "ok": true,
        "why": "Right now — процесс: *is being cleaned*."
       },
       {
        "t": "is cleaning",
        "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: The floor *is being cleaned*."
       },
       {
        "t": "has been cleaned",
        "why": "has been cleaned — уже готово, можно было бы войти. А right now — процесс: *is being cleaned*."
       }
      ]
     }
    },
    {
     "q": "Good news! The missing climbers ___. They're safe now.",
     "opts": [
      {
       "t": "have been found",
       "ok": true,
       "why": "Уже сделано, результат сейчас (They're safe now): *have been found*."
      },
      {
       "t": "are being found",
       "why": "are being found — процесс. А их уже нашли, они в безопасности: *have been found*."
      },
      {
       "t": "have found",
       "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: The climbers *have been found*."
      }
     ],
     "retry": {
      "q": "Don't worry, the fire ___. Everyone can go back inside.",
      "opts": [
       {
        "t": "has been put out",
        "ok": true,
        "why": "Уже сделано, результат сейчас (можно вернуться): *has been put out*."
       },
       {
        "t": "is being put out",
        "why": "is being put out — процесс. А пожар уже потушили: *has been put out*."
       },
       {
        "t": "has put out",
        "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: The fire *has been put out*."
       }
      ]
     }
    },
    {
     "q": "By the end of next year, a new hospital ___ in our town.",
     "opts": [
      {
       "t": "will have been built",
       "ok": true,
       "why": "By the end of next year — к моменту в будущем: *will have been built*."
      },
      {
       "t": "will have built",
       "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: a new hospital *will have been built*."
      },
      {
       "t": "has been built",
       "why": "has been built — уже сейчас. А by the end of next year — к моменту в будущем: *will have been built*."
      }
     ],
     "retry": {
      "q": "By 2030, plastic bags ___ in many countries.",
      "opts": [
       {
        "t": "will have been banned",
        "ok": true,
        "why": "By 2030 — к моменту в будущем: *will have been banned*."
       },
       {
        "t": "will have banned",
        "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: plastic bags *will have been banned*."
       },
       {
        "t": "have been banned",
        "why": "have been banned — уже сейчас. А by 2030 — к моменту в будущем: *will have been banned*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в пассиве",
   "say": "Впиши глагол в пассиве (два-три слова).",
   "hint": "В тот момент (when…) — was / were being + V3. Раньше другого события в прошлом — had been + V3. В будущем — will be + V3.",
   "items": [
    {
     "q": "When we got to the beach, the injured surfer ___ (carry) to the ambulance.",
     "answers": [
      "was being carried"
     ],
     "why": "В тот момент, когда мы пришли, — процесс: *was being carried*.",
     "wrong": [
      {
       "a": [
        "was carrying"
       ],
       "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: the surfer *was being carried*."
      },
      {
       "a": [
        "was carried"
       ],
       "why": "was carried — просто «отнесли», будто уже после нашего прихода. А здесь процесс в тот момент: *was being carried*."
      }
     ],
     "other": "Впиши was being и V3 глагола carry.",
     "retry": {
      "q": "When I phoned the hospital, my grandad ___ (examine) by a doctor.",
      "answers": [
       "was being examined"
      ],
      "why": "В тот момент, когда я позвонил, — процесс: *was being examined*.",
      "wrong": [
       {
        "a": [
         "was examining"
        ],
        "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: my grandad *was being examined*."
       },
       {
        "a": [
         "was examined"
        ],
        "why": "was examined — просто «осмотрели». А здесь процесс в тот момент: *was being examined*."
       }
      ],
      "other": "Впиши was being и V3 глагола examine."
     }
    },
    {
     "q": "When we got back to the car, we saw that the radio ___ (steal).",
     "answers": [
      "had been stolen"
     ],
     "why": "Украли раньше, чем мы увидели (в прошлом), — *had been stolen*.",
     "wrong": [
      {
       "a": [
        "has been stolen"
       ],
       "why": "Рассказ о прошлом (we saw): то, что случилось ещё раньше, — *had* been stolen."
      },
      {
       "a": [
        "had stolen"
       ],
       "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: the radio *had been stolen*."
      }
     ],
     "other": "Впиши had been и V3 глагола steal.",
     "retry": {
      "q": "When the rescue team arrived, the climbers ___ (find) by a farmer.",
      "answers": [
       "had been found"
      ],
      "why": "Нашли раньше, чем приехали спасатели, — *had been found*.",
      "wrong": [
       {
        "a": [
         "have been found"
        ],
        "why": "Рассказ о прошлом (arrived): то, что случилось ещё раньше, — *had* been found."
       },
       {
        "a": [
         "had found"
        ],
        "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: the climbers *had been found*."
       }
      ],
      "other": "Впиши had been и V3 глагола find."
     }
    },
    {
     "q": "The winners of the competition ___ (announce) next week.",
     "answers": [
      "will be announced",
      "are going to be announced"
     ],
     "why": "Next week — будущее: *will be announced*.",
     "wrong": [
      {
       "a": [
        "will announce"
       ],
       "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: The winners *will be announced*."
      },
      {
       "a": [
        "will announced"
       ],
       "why": "Сразу после will — *be* + V3: *will be announced*."
      }
     ],
     "other": "Впиши will be и V3 глагола announce.",
     "retry": {
      "q": "The injured skier ___ (take) to hospital by helicopter in a few minutes.",
      "answers": [
       "will be taken",
       "is going to be taken"
      ],
      "why": "In a few minutes — будущее: *will be taken*.",
      "wrong": [
       {
        "a": [
         "will take"
        ],
        "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: The injured skier *will be taken*."
       },
       {
        "a": [
         "will taken"
        ],
        "why": "Сразу после will — *be* + V3: *will be taken*."
       }
      ],
      "other": "Впиши will be и V3 глагола take."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "being, been или be?",
   "say": "Какое слово пропущено? Разложи по столбикам.",
   "hint": "being — процесс (is / was being). been — после has / have / had / will have. be — сразу после will.",
   "items": [
    {
     "cols": [
      "being",
      "been",
      "be"
     ],
     "why": "being — процесс; been — после has / have / had / will have; be — сразу после will.",
     "cards": [
      {
       "t": "The road is ___ repaired at the moment.",
       "c": 0,
       "why": "At the moment, после is — процесс: is *being* repaired."
      },
      {
       "t": "The climbers have ___ rescued.",
       "c": 1,
       "why": "После have — been: have *been* rescued."
      },
      {
       "t": "The results will ___ announced tomorrow.",
       "c": 2,
       "why": "Сразу после will — be: will *be* announced."
      },
      {
       "t": "When I arrived, the patient was ___ examined.",
       "c": 0,
       "why": "В тот момент, после was — процесс: was *being* examined."
      },
      {
       "t": "The fire had ___ put out by six o'clock.",
       "c": 1,
       "why": "После had — been: had *been* put out."
      },
      {
       "t": "The new hospital will ___ opened next year.",
       "c": 2,
       "why": "Сразу после will — be: will *be* opened."
      }
     ],
     "retry": {
      "cols": [
       "being",
       "been",
       "be"
      ],
      "why": "being — процесс; been — после has / have / had / will have; be — сразу после will.",
      "cards": [
       {
        "t": "Our house is ___ painted this week.",
        "c": 0,
        "why": "Сейчас, после is — процесс: is *being* painted."
       },
       {
        "t": "All the tickets have ___ sold.",
        "c": 1,
        "why": "После have — been: have *been* sold."
       },
       {
        "t": "The match will ___ played on Sunday.",
        "c": 2,
        "why": "Сразу после will — be: will *be* played."
       },
       {
        "t": "The windows were ___ cleaned when we came in.",
        "c": 0,
        "why": "В тот момент, после were — процесс: were *being* cleaned."
       },
       {
        "t": "By ten o'clock, all the passengers had ___ rescued.",
        "c": 1,
        "why": "После had — been: had *been* rescued."
       },
       {
        "t": "The roads will ___ cleared tomorrow morning.",
        "c": 2,
        "why": "Сразу после will — be: will *be* cleared."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Из активного — в пассив",
   "say": "Напиши предложение целиком.",
   "hint": "Время сохраняем: are building → is being built, have closed → has been closed. Начни с того, с чем это делают.",
   "items": [
    {
     "src": "Workers are building a new hospital in our town.",
     "task": "Перепиши в пассиве. Начни с A new hospital… Workers не пиши.",
     "answers": [
      "A new hospital is being built in our town."
     ],
     "why": "are building (сейчас) → *is being built*.",
     "wrong": [
      {
       "a": [
        "A new hospital is built in our town."
       ],
       "why": "Время сохраняем: are building — процесс, значит *is being* built."
      },
      {
       "a": [
        "A new hospital is building in our town."
       ],
       "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: A new hospital *is being built*."
      },
      {
       "a": [
        "A new hospital has been built in our town."
       ],
       "why": "Время сохраняем: are building — процесс, а не «уже построили»: *is being built*."
      }
     ],
     "other": "Начни с A new hospital is being…",
     "retry": {
      "src": "Volunteers are cleaning the beach this weekend.",
      "task": "Перепиши в пассиве. Начни с The beach…",
      "answers": [
       "The beach is being cleaned this weekend.",
       "The beach is being cleaned by volunteers this weekend.",
       "The beach is being cleaned this weekend by volunteers."
      ],
      "why": "are cleaning (Present Continuous) → *is being cleaned*.",
      "wrong": [
       {
        "a": [
         "The beach is cleaned this weekend."
        ],
        "why": "Время сохраняем: are cleaning — процесс, значит *is being* cleaned."
       },
       {
        "a": [
         "The beach is cleaning this weekend."
        ],
        "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: The beach *is being cleaned*."
       },
       {
        "a": [
         "The beach has been cleaned this weekend."
        ],
        "why": "Время сохраняем: are cleaning — процесс, а не «уже убрали»: *is being cleaned*."
       }
      ],
      "other": "Начни с The beach is being…"
     }
    },
    {
     "src": "They have closed the road because of the flood.",
     "task": "Перепиши в пассиве. Начни с The road… They не пиши.",
     "answers": [
      "The road has been closed because of the flood."
     ],
     "why": "have closed (Present Perfect) → *has been closed*; дорога одна — has.",
     "wrong": [
      {
       "a": [
        "The road was closed because of the flood."
       ],
       "why": "Время сохраняем: have closed — Present Perfect, значит *has been* closed."
      },
      {
       "a": [
        "The road have been closed because of the flood."
       ],
       "why": "The road — одна: *has* been closed."
      },
      {
       "a": [
        "The road has being closed because of the flood."
       ],
       "why": "После has / have / had / will have — *been* + V3: *has been* closed."
      }
     ],
     "other": "Начни с The road has…",
     "retry": {
      "src": "They have cancelled the school trip because of the storm.",
      "task": "Перепиши в пассиве. Начни с The school trip… They не пиши.",
      "answers": [
       "The school trip has been cancelled because of the storm."
      ],
      "why": "have cancelled (Present Perfect) → *has been cancelled*; поездка одна — has.",
      "wrong": [
       {
        "a": [
         "The school trip was cancelled because of the storm."
        ],
        "why": "Время сохраняем: have cancelled — Present Perfect, значит *has been* cancelled."
       },
       {
        "a": [
         "The school trip have been cancelled because of the storm."
        ],
        "why": "The school trip — одна: *has* been cancelled."
       },
       {
        "a": [
         "The school trip has being cancelled because of the storm."
        ],
        "why": "После has / have / had / will have — *been* + V3: *has been* cancelled."
       }
      ],
      "other": "Начни с The school trip has…"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Новости после бури",
   "hint": "Ищи V3 сразу после being, been или be.",
   "items": [
    {
     "task": "Нажми на V3, которые стоят после being, been или be.",
     "text": "Breaking news! A huge storm hit the coast last night. Hundreds of trees were blown down. The roads are being cleared now, and the electricity has been turned back on in most homes. Everything will be repaired soon.",
     "ok": [
      20,
      27,
      36
     ],
     "notes": {
      "20": "are being cleared — дороги расчищают сейчас.",
      "27": "has been turned back on — электричество уже включили.",
      "36": "will be repaired — всё починят.",
      "14": "were blown down — перед V3 стоит were, а не being / been / be (это Past Simple).",
      "5": "hit — буря сама обрушилась: это не пассив.",
      "19": "being — нажимать нужно на V3 после него."
     },
     "why": "После being / been / be: are being cleared, has been turned, will be repaired.",
     "retry": {
      "task": "Нажми на V3, которые стоят после being, been или be.",
      "text": "The old cinema in our town is being turned into a sports centre. The old seats have been taken out. The centre will be opened in June. By then, the car park will have been rebuilt too.",
      "ok": [
       8,
       18,
       24,
       35
      ],
      "notes": {
       "8": "is being turned into — кинотеатр сейчас переделывают.",
       "18": "have been taken out — кресла уже вынесли.",
       "24": "will be opened — центр откроют.",
       "35": "will have been rebuilt — парковку к тому времени перестроят.",
       "17": "been — нажимать нужно на V3 после него.",
       "1": "old — это не глагол."
      },
      "why": "После being / been / be: is being turned, have been taken, will be opened, will have been rebuilt."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное (можно два слова).",
   "hint": "Процесс — being + V3; после has / have / had — been + V3; сразу после will — be + V3.",
   "items": [
    {
     "s": "The road is repairing at the moment.",
     "bad": 3,
     "fix": [
      "being repaired"
     ],
     "why": "Процесс (now, at the moment, when…) — *being* + V3: The road is *being repaired*.",
     "wrong": [
      {
       "a": [
        "repaired"
       ],
       "why": "is repaired — так бывает обычно. А at the moment — процесс: *being repaired*."
      }
     ],
     "pick": {
      "2": "is — на месте; ошибка в слове после него."
     },
     "retry": {
      "s": "The patient is examining by a doctor now.",
      "bad": 3,
      "fix": [
       "being examined"
      ],
      "why": "Процесс (now, at the moment, when…) — *being* + V3: The patient is *being examined*.",
      "wrong": [
       {
        "a": [
         "examined"
        ],
        "why": "is examined — так бывает обычно. А now — процесс: *being examined*."
       }
      ],
      "pick": {
       "4": "by — на месте: кто осматривает — врач."
      }
     }
    },
    {
     "s": "The climbers have rescued by a helicopter crew.",
     "bad": 3,
     "fix": [
      "been rescued"
     ],
     "why": "После has / have / had / will have — *been* + V3: The climbers have *been rescued*.",
     "wrong": [
      {
       "a": [
        "being rescued"
       ],
       "why": "После has / have / had / will have — *been* + V3: *been* rescued, не being."
      }
     ],
     "pick": {
      "2": "have — на месте; не хватает been."
     },
     "retry": {
      "s": "The museum has visited by thousands of people this year.",
      "bad": 3,
      "fix": [
       "been visited"
      ],
      "why": "После has / have / had / will have — *been* + V3: The museum has *been visited*.",
      "wrong": [
       {
        "a": [
         "being visited"
        ],
        "why": "После has / have / had / will have — *been* + V3: *been* visited, не being."
       }
      ],
      "pick": {
       "2": "has — на месте; не хватает been."
      }
     }
    },
    {
     "s": "The results will announced on Friday.",
     "bad": 3,
     "fix": [
      "be announced"
     ],
     "why": "Сразу после will — *be* + V3: The results will *be announced*.",
     "wrong": [
      {
       "a": [
        "announce"
       ],
       "why": "Результаты сами не объявляют — нужен пассив: will *be announced*."
      }
     ],
     "pick": {
      "2": "will — на месте; не хватает be."
     },
     "retry": {
      "s": "The injured woman will taken to hospital by helicopter.",
      "bad": 4,
      "fix": [
       "be taken"
      ],
      "why": "Сразу после will — *be* + V3: The injured woman will *be taken*.",
      "wrong": [
       {
        "a": [
         "take"
        ],
        "why": "Женщина сама не везёт — нужен пассив: will *be taken*."
       }
      ],
      "pick": {
       "3": "will — на месте; не хватает be."
      }
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "После наводнения",
   "hint": "Сейчас, в процессе — are being + V3. Уже сделано — have been + V3. К моменту в будущем — will have been + V3.",
   "items": [
    {
     "names": [
      "Zoe",
      "Dad"
     ],
     "scene": "Зои и папа слушают новости о наводнении.",
     "lines": [
      {
       "who": 0,
       "t": "Dad, what's happening in the town after the flood?"
      },
      {
       "who": 1,
       "t": "Well, the streets ___ right now.",
       "opts": [
        {
         "t": "are being cleaned",
         "ok": true,
         "why": "Right now — процесс: *are being cleaned*."
        },
        {
         "t": "have been cleaned",
         "why": "have been cleaned — уже убрали. А right now — процесс: *are being cleaned*."
        },
        {
         "t": "are cleaning",
         "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: the streets *are being cleaned*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And the people from the flooded houses?"
      },
      {
       "who": 1,
       "t": "Don't worry, they ___ to a school. They're safe.",
       "opts": [
        {
         "t": "have been taken",
         "ok": true,
         "why": "Уже сделано, результат сейчас (They're safe): *have been taken*."
        },
        {
         "t": "have taken",
         "why": "Так выходит, что они *сами* кого-то отвезли. А их отвезли: *have been taken*."
        },
        {
         "t": "will be taken",
         "why": "will be taken — в будущем. А They're safe — уже сделано: *have been taken*."
        }
       ]
      },
      {
       "who": 0,
       "t": "When will they go home?"
      },
      {
       "who": 1,
       "t": "I hope their houses ___ by the end of the summer.",
       "opts": [
        {
         "t": "will have been repaired",
         "ok": true,
         "why": "By the end of the summer — к моменту в будущем: *will have been repaired*."
        },
        {
         "t": "have been repaired",
         "why": "have been repaired — уже сейчас. А by the end of the summer — к моменту в будущем: *will have been repaired*."
        },
        {
         "t": "will have repaired",
         "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: their houses *will have been repaired*."
        }
       ]
      }
     ],
     "why": "Процесс — are being cleaned; уже сделано — have been taken; к моменту в будущем — will have been repaired.",
     "retry": {
      "names": [
       "Ann",
       "Grandad"
      ],
      "scene": "Энн звонит дедушке в больницу.",
      "lines": [
       {
        "who": 1,
        "t": "Hello, Ann! I'm fine, really."
       },
       {
        "who": 0,
        "t": "Have the doctors done all the tests?"
       },
       {
        "who": 1,
        "t": "Yes, all the tests ___ already.",
        "opts": [
         {
          "t": "have been done",
          "ok": true,
          "why": "Already — уже сделано: *have been done*."
         },
         {
          "t": "are being done",
          "why": "are being done — процесс. А already — уже сделано: *have been done*."
         },
         {
          "t": "have done",
          "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: all the tests *have been done*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And what's happening now?"
       },
       {
        "who": 1,
        "t": "My leg ___ at the moment — a nurse is with me.",
        "opts": [
         {
          "t": "is being bandaged",
          "ok": true,
          "why": "At the moment — процесс: *is being bandaged*."
         },
         {
          "t": "has been bandaged",
          "why": "has been bandaged — уже забинтовали. А at the moment — процесс: *is being bandaged*."
         },
         {
          "t": "is bandaging",
          "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: my leg *is being bandaged*."
         }
        ]
       },
       {
        "who": 0,
        "t": "When can you go home?"
       },
       {
        "who": 1,
        "t": "I ___ home on Friday, the doctor says.",
        "opts": [
         {
          "t": "will be sent",
          "ok": true,
          "why": "On Friday — будущее: *will be sent*."
         },
         {
          "t": "will send",
          "why": "Так выходит, что дедушка *сам* кого-то отправит. А его отправят домой: *will be sent*."
         },
         {
          "t": "have been sent",
          "why": "have been sent — уже сделано. А on Friday — будущее: *will be sent*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! See you soon."
       }
      ],
      "why": "Уже сделано — have been done; процесс — is being bandaged; будущее — will be sent."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Что + be в нужном времени + V3 + остальное. Процесс — is being, к моменту в будущем — will have been.",
   "items": [
    {
     "ru": "Сейчас строят новый мост.",
     "words": [
      "A",
      "new",
      "bridge",
      "is",
      "being",
      "built",
      "now."
     ],
     "extra": [
      "been"
     ],
     "answer": "A new bridge is being built now.",
     "alt": [
      "Now a new bridge is being built."
     ],
     "why": "Сейчас, процесс — *is being built*.",
     "wrong": [],
     "extraWhy": {
      "been": "Процесс — is being; been здесь лишнее."
     },
     "other": "Начни с A new bridge is…",
     "retry": {
      "ru": "Сейчас ремонтируют нашу школу.",
      "words": [
       "Our",
       "school",
       "is",
       "being",
       "repaired",
       "now."
      ],
      "extra": [
       "been"
      ],
      "answer": "Our school is being repaired now.",
      "alt": [
       "Now our school is being repaired."
      ],
      "why": "Сейчас, процесс — *is being repaired*.",
      "wrong": [],
      "extraWhy": {
       "been": "Процесс — is being; been здесь лишнее."
      },
      "other": "Начни с Our school is…"
     }
    },
    {
     "ru": "К маю все дома уже отстроят.",
     "words": [
      "All",
      "the",
      "houses",
      "will",
      "have",
      "been",
      "rebuilt",
      "by",
      "May."
     ],
     "extra": [
      "being"
     ],
     "answer": "All the houses will have been rebuilt by May.",
     "alt": [
      "By May all the houses will have been rebuilt."
     ],
     "why": "К моменту в будущем — *will have been rebuilt*.",
     "wrong": [],
     "extraWhy": {
      "being": "После will have — been; being здесь лишнее."
     },
     "other": "Начни с All the houses will…",
     "retry": {
      "ru": "К вечеру дорогу уже расчистят.",
      "words": [
       "The",
       "road",
       "will",
       "have",
       "been",
       "cleared",
       "by",
       "the",
       "evening."
      ],
      "extra": [
       "be"
      ],
      "answer": "The road will have been cleared by the evening.",
      "alt": [
       "By the evening the road will have been cleared."
      ],
      "why": "К моменту в будущем — *will have been cleared*.",
      "wrong": [],
      "extraWhy": {
       "be": "После will have — been; be здесь лишнее."
      },
      "other": "Начни с The road will…"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди ошибку",
   "hint": "is / are / was / were + being; has / have / had / will have + been; will + be.",
   "items": [
    {
     "q": "В каком предложении ошибка?",
     "cards": [
      {
       "t": "The road is being repaired.",
       "why": "is being + V3 — верно."
      },
      {
       "t": "The tickets have been sold.",
       "why": "have been + V3 — верно."
      },
      {
       "t": "The match will be played on Sunday.",
       "why": "will be + V3 — верно."
      },
      {
       "t": "The house has being painted.",
       "ok": true,
       "why": "После has — *been*: The house has *been* painted. Остальные — без ошибок."
      }
     ],
     "why": "being — после is / are / was / were; been — после has / have / had / will have.",
     "retry": {
      "q": "В каком предложении ошибка?",
      "cards": [
       {
        "t": "The roof was being fixed when it started to rain.",
        "why": "was being + V3 — верно."
       },
       {
        "t": "The fire had been put out by midnight.",
        "why": "had been + V3 — верно."
       },
       {
        "t": "The patients are been examined now.",
        "ok": true,
        "why": "Процесс, после are — *being*: are *being* examined. Остальные — без ошибок."
       },
       {
        "t": "The winners will be announced tomorrow.",
        "why": "will be + V3 — верно."
       }
      ],
      "why": "being — после is / are / was / were; been — после has / have / had / will have."
     }
    }
   ]
  }
 ]
};
