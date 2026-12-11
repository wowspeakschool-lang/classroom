/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-passive-uses-more",
 "grade": 11,
 "group": "10+",
 "module": "Module 4 · Danger!",
 "topic": "Passive Voice",
 "title": "Passive Voice: Mistakes were made. Passengers are requested to…",
 "memo": {
  "rule": "Пассив помогает *не называть виноватого* («Ваза разбита», «Были допущены ошибки») и звучит *официально и вежливо* — в объявлениях, правилах, письмах.",
  "table": {
   "head": [
    "",
    "Зачем",
    "Пример"
   ],
   "rows": [
    [
     "Не называть виноватого",
     "не говорим, *кто* виноват\n(часто — сам говорящий)",
     "Mistakes {b:were made}.\nБыли допущены ошибки."
    ],
    [
     "Официально",
     "объявления, правила, таблички",
     "Passengers {b:are requested} to stay in their seats.\nПассажиров просят оставаться на местах."
    ],
    [
     "Вежливо",
     "не «ты должен», а «просят», «не разрешается»",
     "Smoking {b:is not permitted} here.\nКурить здесь не разрешается."
    ]
   ]
  },
  "tables": [
   {
    "title": "Сравни",
    "head": [
     "",
     "Прямо, разговорно",
     "Пассив"
    ],
    "rows": [
     [
      "Виноват",
      "I {r:broke} your vase.\nЯ разбил твою вазу.",
      "Your vase {b:has been broken}.\nТвою вазу разбили.\n(кто — молчим)"
     ],
     [
      "Объявление",
      "{r:Switch off} your phones!\nВыключите телефоны!",
      "Visitors {b:are asked} to switch off their phones.\nПосетителей просят выключить телефоны."
     ],
     [
      "Письмо",
      "We'll {r:tell} you the results.\nМы сообщим вам результаты.",
      "You {b:will be informed} of the results.\nВам сообщат о результатах."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Passengers are request to stay seated.",
    "good": "Passengers are requested to stay seated.",
    "why": "После are — *V3*: requested."
   },
   {
    "bad": "Smoking is not permit here.",
    "good": "Smoking is not permitted here.",
    "why": "После is not — *V3*: permitted."
   },
   {
    "bad": "Mistakes was made.",
    "good": "Mistakes were made.",
    "why": "Mistakes — много: *were*."
   }
  ],
  "remember": "Чтобы звучать официально или не называть виноватого, говори о *предмете* в пассиве и без by: The vase {b:was broken}. Visitors {b:are asked} to…",
  "examples": [
   {
    "en": "I'm afraid your window has been broken.",
    "ru": "Боюсь, ваше окно разбито."
   },
   {
    "en": "Some mistakes were made in your order.",
    "ru": "В вашем заказе были допущены ошибки."
   },
   {
    "en": "Visitors are asked not to feed the animals.",
    "ru": "Посетителей просят не кормить животных."
   },
   {
    "en": "Children under twelve are not allowed in the wards.",
    "ru": "Детям до двенадцати лет вход в палаты запрещён."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Сделай официально",
   "say": "Соедини разговорную фразу и официальное объявление.",
   "hint": "Официальное объявление — пассив: are asked / are requested to…, is not permitted / are not allowed, will be informed.",
   "items": [
    {
     "pairs": [
      {
       "l": "Don't smoke here!",
       "r": "Smoking is not permitted.",
       "why": "Не курить — Smoking is not permitted."
      },
      {
       "l": "Please don't feed the animals.",
       "r": "Visitors are asked not to feed the animals.",
       "why": "Не кормить животных — are asked not to feed."
      },
      {
       "l": "Stay in your seats, please.",
       "r": "Passengers are requested to remain seated.",
       "why": "Оставаться на местах — are requested to remain seated."
      },
      {
       "l": "Don't bring dogs into the shop.",
       "r": "Dogs are not allowed in the shop.",
       "why": "Собак нельзя — are not allowed."
      },
      {
       "l": "We'll send you the results soon.",
       "r": "You will be informed of the results soon.",
       "why": "Сообщат результаты — will be informed."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Don't take photos!",
        "r": "Photography is not permitted.",
        "why": "Не фотографировать — Photography is not permitted."
       },
       {
        "l": "Please don't walk on the grass.",
        "r": "Visitors are asked not to walk on the grass.",
        "why": "Не ходить по траве — are asked not to walk."
       },
       {
        "l": "Wear your seat belts, please.",
        "r": "Passengers are requested to wear their seat belts.",
        "why": "Пристегнуться — are requested to wear."
       },
       {
        "l": "Don't eat in the library.",
        "r": "Food is not allowed in the library.",
        "why": "Еду нельзя — is not allowed."
       },
       {
        "l": "We'll tell you the exam date later.",
        "r": "You will be informed of the exam date later.",
        "why": "Сообщат дату — will be informed."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Что скажет говорящий?",
   "hint": "Не хочешь называть виноватого — пассив без by. Официальное объявление — пассив: are asked / are requested.",
   "items": [
    {
     "q": "Мальчик разбил окно соседа, но не хочет признаваться. Что он скажет?",
     "opts": [
      {
       "t": "I'm afraid your window has been broken.",
       "ok": true,
       "why": "Пассив без by — виноватый не назван."
      },
      {
       "t": "I broke your window, I'm afraid.",
       "why": "Так говорящий *сам называет* виноватого. Чтобы не называть, — пассив без by: Your window *has been broken*."
      },
      {
       "t": "Your window has been broken by me.",
       "why": "by me — и снова виноватый назван. Пассив *без by*: Your window has been broken."
      }
     ],
     "retry": {
      "q": "Брат съел половину торта, но не хочет в этом признаваться. Что он скажет маме?",
      "opts": [
       {
        "t": "Some of the cake has been eaten.",
        "ok": true,
        "why": "Пассив без by — виноватый не назван."
       },
       {
        "t": "I've eaten some of the cake.",
        "why": "Так говорящий *сам называет* виноватого. Чтобы не называть, — пассив без by: Some of the cake *has been eaten*."
       },
       {
        "t": "Some of the cake has eaten.",
        "why": "Предмет сам этого не делает — нужен пассив *be + V3*: Some of the cake *has been eaten*."
       }
      ]
     }
    },
    {
     "q": "Объявление в самолёте. Выбери официальный вариант.",
     "opts": [
      {
       "t": "Passengers are requested to fasten their seat belts.",
       "ok": true,
       "why": "Официально — пассив: *are requested*."
      },
      {
       "t": "Hey, everyone, put your seat belts on!",
       "why": "Так говорят друзьям, а не в объявлении. Официально — пассив: Passengers *are requested* to…"
      },
      {
       "t": "Passengers are request to fasten their seat belts.",
       "why": "После are — V3: are *requested*."
      }
     ],
     "retry": {
      "q": "Табличка в музее. Выбери официальный вариант.",
      "opts": [
       {
        "t": "Visitors are asked not to touch the paintings.",
        "ok": true,
        "why": "Официально — пассив: *are asked*."
       },
       {
        "t": "Don't touch the paintings, guys!",
        "why": "Так говорят друзьям, а не в объявлении. Официально — пассив: Visitors *are asked* not to…"
       },
       {
        "t": "Visitors are ask not to touch the paintings.",
        "why": "После are — V3: are *asked*."
       }
      ]
     }
    },
    {
     "q": "Директор говорит о проблеме и не хочет называть, кто ошибся. Что он скажет?",
     "opts": [
      {
       "t": "Some mistakes were made.",
       "ok": true,
       "why": "Пассив без by — никто не назван."
      },
      {
       "t": "Tom made some mistakes.",
       "why": "Так говорящий *называет* виноватого. Чтобы не называть, — пассив без by: Some mistakes *were made*."
      },
      {
       "t": "Some mistakes was made.",
       "why": "Mistakes — много: *were* made."
      }
     ],
     "retry": {
      "q": "Менеджер магазина извиняется и не хочет винить сотрудника. Что он скажет?",
      "opts": [
       {
        "t": "Your parcel was sent to the wrong address.",
        "ok": true,
        "why": "Пассив без by — никто не назван."
       },
       {
        "t": "Our new assistant sent your parcel to the wrong address.",
        "why": "Так говорящий *называет* виноватого. Чтобы не называть, — пассив без by: Your parcel *was sent*…"
       },
       {
        "t": "Your parcel were sent to the wrong address.",
        "why": "Parcel — одна: *was* sent."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Прямо или официально?",
   "say": "Разложи фразы по столбикам.",
   "hint": "Прямо — кто-то делает (I lost…, You can't…). Пассив — о предмете, без виноватого: has been lost, is not allowed.",
   "items": [
    {
     "cols": [
      "Прямо: кто сделал / разговорно",
      "Пассив: без виноватого / официально"
     ],
     "why": "Пассив без by не называет виноватого и звучит официально.",
     "cards": [
      {
       "t": "I lost your book.",
       "c": 0,
       "why": "I lost — говорящий сам называет виноватого."
      },
      {
       "t": "Your book has been lost.",
       "c": 1,
       "why": "has been lost — виноватый не назван."
      },
      {
       "t": "We'll tell you about the changes.",
       "c": 0,
       "why": "We'll tell you — разговорно, прямо."
      },
      {
       "t": "You will be informed about the changes.",
       "c": 1,
       "why": "will be informed — официально."
      },
      {
       "t": "You can't swim here.",
       "c": 0,
       "why": "You can't — прямо, разговорно."
      },
      {
       "t": "Swimming is not allowed here.",
       "c": 1,
       "why": "is not allowed — официально, вежливо."
      }
     ],
     "retry": {
      "cols": [
       "Прямо: кто сделал / разговорно",
       "Пассив: без виноватого / официально"
      ],
      "why": "Пассив без by не называет виноватого и звучит официально.",
      "cards": [
       {
        "t": "I've broken your phone.",
        "c": 0,
        "why": "I've broken — говорящий сам называет виноватого."
       },
       {
        "t": "Your phone has been broken.",
        "c": 1,
        "why": "has been broken — виноватый не назван."
       },
       {
        "t": "Please wait here, everyone.",
        "c": 0,
        "why": "Please wait here, everyone — разговорно, прямо."
       },
       {
        "t": "Patients are asked to wait in the waiting room.",
        "c": 1,
        "why": "are asked — официально."
       },
       {
        "t": "You can't come in after nine.",
        "c": 0,
        "why": "You can't — прямо, разговорно."
       },
       {
        "t": "Visitors are not allowed in after nine.",
        "c": 1,
        "why": "are not allowed — официально, вежливо."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Кто это сделал?",
   "hint": "Не хочешь называть виноватого — пассив без by (was broken, has been eaten). Признаёшься — обычное предложение: I ate it.",
   "items": [
    {
     "names": [
      "Leo",
      "Mum"
     ],
     "scene": "Мама вернулась домой и видит беспорядок на кухне.",
     "lines": [
      {
       "who": 1,
       "t": "Leo! What happened to my favourite vase?"
      },
      {
       "who": 0,
       "t": "Well... it ___, Mum.",
       "opts": [
        {
         "t": "was broken",
         "ok": true,
         "why": "Лео не называет, кто разбил: пассив без by — *was broken*."
        },
        {
         "t": "was broken by me",
         "why": "by me — так Лео сам называет виноватого. Чтобы не называть: it *was broken*."
        },
        {
         "t": "broken",
         "why": "Предмет сам этого не делает — нужен пассив *be + V3*: it *was broken*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And the cake I made for Grandma?"
      },
      {
       "who": 0,
       "t": "Some of it ___, I'm afraid.",
       "opts": [
        {
         "t": "has been eaten",
         "ok": true,
         "why": "И снова никто не назван: *has been eaten*."
        },
        {
         "t": "has been eaten by me",
         "why": "by me — так Лео сам называет виноватого. Чтобы не называть: *has been eaten*."
        },
        {
         "t": "has eaten",
         "why": "Предмет сам этого не делает — нужен пассив *be + V3*: Some of it *has been eaten*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Leo, who ate it?"
      },
      {
       "who": 0,
       "t": "OK, OK... ___ it. Sorry, Mum!",
       "opts": [
        {
         "t": "I ate",
         "ok": true,
         "why": "Мама спрашивает прямо — Лео признаётся: *I ate* it."
        },
        {
         "t": "It was eaten",
         "why": "Мама спрашивает прямо, кто съел, — пора признаться: *I ate* it."
        },
        {
         "t": "I was eaten",
         "why": "I was eaten — «меня съели»! Признаться — *I ate* it."
        }
       ]
      }
     ],
     "why": "Пассив без by не называет виноватого: was broken, has been eaten. Признаться — I ate it.",
     "retry": {
      "names": [
       "Amy",
       "Dad"
      ],
      "scene": "Папа видит, что его машина поцарапана.",
      "lines": [
       {
        "who": 1,
        "t": "Amy, what happened to my car?"
       },
       {
        "who": 0,
        "t": "Erm... it ___ a bit yesterday.",
        "opts": [
         {
          "t": "was scratched",
          "ok": true,
          "why": "Эми не называет, кто поцарапал: пассив без by — *was scratched*."
         },
         {
          "t": "was scratched by me",
          "why": "by me — так Эми сама называет виноватого. Чтобы не называть: it *was scratched*."
         },
         {
          "t": "scratched",
          "why": "Предмет сам этого не делает — нужен пассив *be + V3*: it *was scratched*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And where are my new headphones?"
       },
       {
        "who": 0,
        "t": "They ___, I think.",
        "opts": [
         {
          "t": "have been lost",
          "ok": true,
          "why": "И снова никто не назван: *have been lost*."
         },
         {
          "t": "have been lost by me",
          "why": "by me — так Эми сама называет виноватого. Чтобы не называть: *have been lost*."
         },
         {
          "t": "have lost",
          "why": "Так выходит, что наушники *сами* что-то потеряли. Нужен пассив: *have been lost*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Amy! Did you take my car yesterday?"
       },
       {
        "who": 0,
        "t": "All right... ___ the car. I'm really sorry!",
        "opts": [
         {
          "t": "I scratched",
          "ok": true,
          "why": "Папа спрашивает прямо — Эми признаётся: *I scratched* the car."
         },
         {
          "t": "The car was scratched",
          "why": "Папа спрашивает прямо — пора признаться: *I scratched* the car."
         },
         {
          "t": "I was scratched",
          "why": "I was scratched — «меня поцарапали»! Признаться — *I scratched* the car."
         }
        ]
       }
      ],
      "why": "Пассив без by не называет виноватого: was scratched, have been lost. Признаться — I scratched the car."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши в пассиве",
   "say": "Напиши предложение целиком.",
   "hint": "Говори о предмете или о людях, к которым обращаешься: Passengers are asked…, Your files have been… Без by. Время сохраняй.",
   "items": [
    {
     "src": "We ask passengers to keep their bags with them.",
     "task": "Сделай официальным. Начни с Passengers…",
     "answers": [
      "Passengers are asked to keep their bags with them."
     ],
     "why": "ask (обычно) → *are asked*; we не пишем.",
     "wrong": [
      {
       "a": [
        "Passengers are ask to keep their bags with them."
       ],
       "why": "После are — V3: are *asked*."
      },
      {
       "a": [
        "Passengers asked to keep their bags with them."
       ],
       "why": "Пассажиры сами не просят — нужно are: Passengers *are asked*."
      },
      {
       "a": [
        "Passengers are asked by us to keep their bags with them.",
        "Passengers are asked to keep their bags with them by us."
       ],
       "why": "*by us* не пишут — объявление звучит официальнее без него."
      }
     ],
     "other": "Начни с Passengers are asked…",
     "retry": {
      "src": "We ask visitors to leave their coats in the cloakroom.",
      "task": "Сделай официальным. Начни с Visitors…",
      "answers": [
       "Visitors are asked to leave their coats in the cloakroom."
      ],
      "why": "ask (обычно) → *are asked*; we не пишем.",
      "wrong": [
       {
        "a": [
         "Visitors are ask to leave their coats in the cloakroom."
        ],
        "why": "После are — V3: are *asked*."
       },
       {
        "a": [
         "Visitors asked to leave their coats in the cloakroom."
        ],
        "why": "Посетители сами не просят — нужно are: Visitors *are asked*."
       },
       {
        "a": [
         "Visitors are asked by us to leave their coats in the cloakroom.",
         "Visitors are asked to leave their coats in the cloakroom by us."
        ],
        "why": "*by us* не пишут — объявление звучит официальнее без него."
       }
      ],
      "other": "Начни с Visitors are asked…"
     }
    },
    {
     "src": "I'm afraid I've deleted your files.",
     "task": "Перепиши так, чтобы не называть виноватого. Начни с I'm afraid your files…",
     "answers": [
      "I'm afraid your files have been deleted."
     ],
     "why": "I've deleted → *have been deleted*; кто удалил — не говорим.",
     "wrong": [
      {
       "a": [
        "I'm afraid your files have deleted."
       ],
       "why": "Предмет сам этого не делает — нужен пассив *be + V3*: your files *have been deleted*."
      },
      {
       "a": [
        "I'm afraid your files have been deleted by me."
       ],
       "why": "*by me* — так ты снова называешь виноватого. Без by: have been deleted."
      },
      {
       "a": [
        "I'm afraid your files were deleted."
       ],
       "why": "Время сохраняем: I've deleted — Present Perfect, значит *have been* deleted."
      }
     ],
     "other": "Начни с I'm afraid your files have…",
     "retry": {
      "src": "I'm afraid I've lost your keys.",
      "task": "Перепиши так, чтобы не называть виноватого. Начни с I'm afraid your keys…",
      "answers": [
       "I'm afraid your keys have been lost."
      ],
      "why": "I've lost → *have been lost*; кто потерял — не говорим.",
      "wrong": [
       {
        "a": [
         "I'm afraid your keys have lost."
        ],
        "why": "Предмет сам этого не делает — нужен пассив *be + V3*: your keys *have been lost*."
       },
       {
        "a": [
         "I'm afraid your keys have been lost by me."
        ],
        "why": "*by me* — так ты снова называешь виноватого. Без by: have been lost."
       },
       {
        "a": [
         "I'm afraid your keys were lost."
        ],
        "why": "Время сохраняем: I've lost — Present Perfect, значит *have been* lost."
       }
      ],
      "other": "Начни с I'm afraid your keys have…"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Официальные объявления",
   "hint": "Ищи V3 сразу после be: are asked, is not permitted, will be served.",
   "items": [
    {
     "task": "Нажми на V3 в пассиве (после is / are / be, в том числе с not).",
     "text": "City Hospital. Visitors are welcome between two and eight. Children under twelve are not allowed in the wards. All visitors are asked to wash their hands. Smoking is not permitted anywhere in the hospital.",
     "ok": [
      14,
      21,
      29
     ],
     "notes": {
      "14": "are not allowed — официальный запрет.",
      "21": "are asked to wash — вежливая просьба.",
      "29": "is not permitted — официальный запрет.",
      "4": "are welcome — «рады видеть»; welcome — не V3, это не пассив.",
      "23": "wash — начальная форма после to, это не пассив.",
      "26": "Smoking — то, что запрещают; V3 здесь — permitted."
     },
     "why": "Пассив в объявлении: are not allowed, are asked, is not permitted.",
     "retry": {
      "task": "Нажми на V3 в пассиве (после is / are / be, в том числе с not).",
      "text": "Welcome aboard! Passengers are requested to stay in their seats during take-off. Hot drinks will be served after take-off. Smoking is not allowed on this flight. Thank you for flying with us.",
      "ok": [
       4,
       16,
       22
      ],
      "notes": {
       "4": "are requested to stay — вежливая просьба.",
       "16": "will be served — официальное сообщение.",
       "22": "is not allowed — официальный запрет.",
       "29": "flying — форма на -ing, это не пассив.",
       "6": "stay — начальная форма после to, это не пассив.",
       "0": "Welcome aboard — приветствие, не пассив."
      },
      "why": "Пассив в объявлении: are requested, will be served, is not allowed."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Объявления и извинения",
   "say": "Впиши глагол в пассиве.",
   "hint": "be + V3. Посмотри на число (passengers — are, smoking — is) и на время. Отрицание — is not / are not + V3.",
   "items": [
    {
     "q": "Passengers ___ (request) to show their tickets.",
     "answers": [
      "are requested"
     ],
     "why": "Официально, пассажиров много: *are requested*.",
     "wrong": [
      {
       "a": [
        "is requested"
       ],
       "why": "Passengers — много: *are* requested."
      },
      {
       "a": [
        "are request"
       ],
       "why": "После are — V3: *requested*."
      },
      {
       "a": [
        "request"
       ],
       "why": "Пассажиры сами не просят — нужен пассив: *are requested*."
      }
     ],
     "other": "Впиши are и V3 глагола request.",
     "retry": {
      "q": "Students ___ (ask) to switch off their phones during the exam.",
      "answers": [
       "are asked"
      ],
      "why": "Официально, учеников много: *are asked*.",
      "wrong": [
       {
        "a": [
         "is asked"
        ],
        "why": "Students — много: *are* asked."
       },
       {
        "a": [
         "are ask"
        ],
        "why": "После are — V3: *asked*."
       },
       {
        "a": [
         "ask"
        ],
        "why": "Ученики сами не просят — нужен пассив: *are asked*."
       }
      ],
      "other": "Впиши are и V3 глагола ask."
     }
    },
    {
     "q": "Smoking ___ (not / permit) in this building.",
     "answers": [
      "is not permitted",
      "isn't permitted"
     ],
     "why": "Официальный запрет: *is not permitted*.",
     "wrong": [
      {
       "a": [
        "are not permitted",
        "aren't permitted"
       ],
       "why": "Smoking — одно действие: *is* not permitted."
      },
      {
       "a": [
        "is not permit",
        "isn't permit"
       ],
       "why": "После is not — V3: *permitted*."
      },
      {
       "a": [
        "doesn't permit",
        "does not permit"
       ],
       "why": "Курение само ничего не разрешает — нужен пассив: *is not permitted*."
      }
     ],
     "other": "Впиши is not и V3 глагола permit.",
     "retry": {
      "q": "Dogs ___ (not / allow) on the beach in summer.",
      "answers": [
       "are not allowed",
       "aren't allowed"
      ],
      "why": "Официальный запрет: *are not allowed*.",
      "wrong": [
       {
        "a": [
         "is not allowed",
         "isn't allowed"
        ],
        "why": "Dogs — много: *are* not allowed."
       },
       {
        "a": [
         "are not allow",
         "aren't allow"
        ],
        "why": "После are not — V3: *allowed*."
       },
       {
        "a": [
         "don't allow",
         "do not allow"
        ],
        "why": "Собаки сами ничего не разрешают — нужен пассив: *are not allowed*."
       }
      ],
      "other": "Впиши are not и V3 глагола allow."
     }
    },
    {
     "q": "Manager: 'I'm very sorry. Some mistakes ___ (make) in your order.'",
     "answers": [
      "were made",
      "have been made"
     ],
     "why": "Никто не назван — пассив: *were made*.",
     "wrong": [
      {
       "a": [
        "was made"
       ],
       "why": "Mistakes — много: *were* made."
      },
      {
       "a": [
        "made"
       ],
       "why": "Ошибки сами ничего не делали — нужен пассив: *were made*."
      }
     ],
     "other": "Впиши were и V3 глагола make.",
     "retry": {
      "q": "Manager: 'We're very sorry. Your parcel ___ (send) to the wrong address.'",
      "answers": [
       "was sent",
       "has been sent"
      ],
      "why": "Никто не назван — пассив: *was sent*.",
      "wrong": [
       {
        "a": [
         "were sent"
        ],
        "why": "Parcel — одна: *was* sent."
       },
       {
        "a": [
         "sent"
        ],
        "why": "Посылка сама ничего не отправляла — нужен пассив: *was sent*."
       }
      ],
      "other": "Впиши was и V3 глагола send."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли объяснение?",
   "hint": "Пассив без by — виноватый не назван; пассив в объявлениях и письмах — официально и вежливо.",
   "items": [
    {
     "q": "Прочитай фразу и объяснение. Верно ли объяснение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "'Visitors are asked not to feed the animals.' — вежливое официальное объявление.",
       "ok": true,
       "why": "Верно: are asked — официальный стиль.",
       "brief": "Официально."
      },
      {
       "s": "'I broke the window.' — говорящий скрывает, кто виноват.",
       "ok": false,
       "why": "Наоборот: I broke — говорящий сам признаётся. Скрыть: The window was broken.",
       "brief": "Тут признание."
      },
      {
       "s": "'Mistakes were made.' — непонятно, кто ошибся.",
       "ok": true,
       "why": "Верно: виноватый не назван.",
       "brief": "Виноватый не назван."
      },
      {
       "s": "'Don't smoke here!' — это официальный вежливый стиль.",
       "ok": false,
       "why": "Это прямой приказ. Официально: Smoking is not permitted here.",
       "brief": "Это прямой приказ."
      },
      {
       "s": "'You will be informed of the results by email.' — так пишут в официальных письмах.",
       "ok": true,
       "why": "Верно: will be informed — официальный стиль.",
       "brief": "Официально."
      }
     ],
     "why": "Пассив без by не называет виноватого и звучит официально.",
     "retry": {
      "q": "Прочитай фразу и объяснение. Верно ли объяснение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "'Passengers are requested to remain seated.' — официальное объявление.",
        "ok": true,
        "why": "Верно: are requested — официальный стиль.",
        "brief": "Официально."
       },
       {
        "s": "'I lost your keys.' — говорящий не называет виноватого.",
        "ok": false,
        "why": "Наоборот: I lost — говорящий сам признаётся. Скрыть: Your keys have been lost.",
        "brief": "Тут признание."
       },
       {
        "s": "'The vase has been broken.' — непонятно, кто разбил.",
        "ok": true,
        "why": "Верно: виноватый не назван.",
        "brief": "Виноватый не назван."
       },
       {
        "s": "'Hey, switch your phones off!' — официальный стиль.",
        "ok": false,
        "why": "Это разговорная просьба. Официально: Visitors are asked to switch off their phones.",
        "brief": "Это разговорно."
       },
       {
        "s": "'Your order will be sent tomorrow.' — так пишут в официальных письмах.",
        "ok": true,
        "why": "Верно: will be sent — официальный стиль.",
        "brief": "Официально."
       }
      ],
      "why": "Пассив без by не называет виноватого и звучит официально."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Кого просят / что сделали + be + V3 + остальное.",
   "items": [
    {
     "ru": "Пассажиров просят оставаться на местах.",
     "words": [
      "Passengers",
      "are",
      "requested",
      "to",
      "remain",
      "seated."
     ],
     "extra": [
      "requesting"
     ],
     "answer": "Passengers are requested to remain seated.",
     "alt": [],
     "why": "Официально: *are requested* to…",
     "wrong": [],
     "extraWhy": {
      "requesting": "После are — V3 requested; requesting здесь лишнее."
     },
     "other": "Начни с Passengers are…",
     "retry": {
      "ru": "Посетителей просят не трогать экспонаты.",
      "words": [
       "Visitors",
       "are",
       "asked",
       "not",
       "to",
       "touch",
       "the",
       "exhibits."
      ],
      "extra": [
       "asking"
      ],
      "answer": "Visitors are asked not to touch the exhibits.",
      "alt": [],
      "why": "Официально: *are asked* not to…",
      "wrong": [],
      "extraWhy": {
       "asking": "После are — V3 asked; asking здесь лишнее."
      },
      "other": "Начни с Visitors are…"
     }
    },
    {
     "ru": "В вашем заказе были допущены ошибки.",
     "words": [
      "Some",
      "mistakes",
      "were",
      "made",
      "in",
      "your",
      "order."
     ],
     "extra": [
      "was"
     ],
     "answer": "Some mistakes were made in your order.",
     "alt": [],
     "why": "Никто не назван: *were made*.",
     "wrong": [],
     "extraWhy": {
      "was": "Mistakes — много: were; was здесь лишнее."
     },
     "other": "Начни с Some mistakes…",
     "retry": {
      "ru": "Вашу посылку отправили не по тому адресу.",
      "words": [
       "Your",
       "parcel",
       "was",
       "sent",
       "to",
       "the",
       "wrong",
       "address."
      ],
      "extra": [
       "were"
      ],
      "answer": "Your parcel was sent to the wrong address.",
      "alt": [],
      "why": "Никто не назван: *was sent*.",
      "wrong": [],
      "extraWhy": {
       "were": "Parcel — одна: was; were здесь лишнее."
      },
      "other": "Начни с Your parcel…"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Пассив без by — виноватый не назван, официально. I lost…, Don't… — прямо, разговорно.",
   "items": [
    {
     "q": "Где говорящий НЕ скрывает, кто виноват?",
     "cards": [
      {
       "t": "Your bike has been damaged.",
       "why": "has been damaged — кто повредил, не сказано: подходит."
      },
      {
       "t": "The cake has been eaten.",
       "why": "has been eaten — кто съел, не сказано: подходит."
      },
      {
       "t": "I've lost your umbrella.",
       "ok": true,
       "why": "I've lost — говорящий сам признаётся. В остальных виноватый не назван."
      },
      {
       "t": "The window was broken.",
       "why": "was broken — кто разбил, не сказано: подходит."
      }
     ],
     "why": "Пассив без by скрывает виноватого; I + глагол — признание.",
     "retry": {
      "q": "Где НЕ официальный стиль?",
      "cards": [
       {
        "t": "Passengers are requested to remain seated.",
        "why": "are requested — официально: подходит."
       },
       {
        "t": "Visitors are asked not to touch the paintings.",
        "why": "are asked — официально: подходит."
       },
       {
        "t": "Smoking is not permitted.",
        "why": "is not permitted — официально: подходит."
       },
       {
        "t": "Don't take photos, OK?",
        "ok": true,
        "why": "Don't…, OK? — разговорно. Остальные — официальные объявления."
       }
      ],
      "why": "Официально — пассив: are requested, are asked, is not permitted."
     }
    }
   ]
  }
 ]
};
