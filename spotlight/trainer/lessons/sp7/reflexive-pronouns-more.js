/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-reflexive-pronouns-more",
 "grade": 7,
 "group": "10+",
 "module": "Module 10 · Healthy body, healthy mind",
 "topic": "Reflexive pronouns",
 "title": "I did it myself; wash, dress, meet — без -self",
 "memo": {
  "rule": "Слово на -self бывает ещё и *«сам, лично, а не кто-то другой»*: I made it {b:myself} — я сам это сделал. А после *wash, dress, hide, meet* (мыться, одеваться, прятаться, встречаться) -self {r:не нужно}, хотя по-русски там -ся.",
  "table": {
   "title": "«Сам, лично» — -self в конце",
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "I",
     "I made this cake {b:myself}.\nЯ сам испёк этот торт."
    ],
    [
     "she",
     "Karen will cut the cake {b:herself}.\nКарен сама разрежет торт."
    ],
    [
     "we",
     "We painted the room {o:ourselves}.\nМы сами покрасили комнату."
    ]
   ]
  },
  "tables": [
   {
    "title": "По-русски -ся, по-английски без -self",
    "head": [
     "По-русски",
     "По-английски"
    ],
    "rows": [
     [
      "мыться, умываться",
      "I get up and {g:wash}.\nЯ встаю и умываюсь."
     ],
     [
      "одеваться",
      "Have you {g:dressed}?\nТы оделся?"
     ],
     [
      "прятаться",
      "{g:Hide} behind the tree!\nСпрячься за деревом!"
     ],
     [
      "встречаться",
      "Let's {g:meet} at six.\nДавай встретимся в шесть."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I wash myself every morning.",
    "good": "I wash every morning.",
    "why": "*wash* — без myself."
   },
   {
    "bad": "Let's meet ourselves at the park.",
    "good": "Let's meet at the park.",
    "why": "*meet* — без ourselves."
   },
   {
    "bad": "She cut the cake her.",
    "good": "She cut the cake herself.",
    "why": "«Сама» — *herself*."
   }
  ],
  "remember": "«Сам, лично» — {b:-self} в конце: I did it {b:myself}. wash, dress, hide, meet — {r:без -self}.",
  "note": "*by myself* — «сам, один, без помощи», а просто *myself* в конце — «сам, лично, а не кто-то другой». Часто подходят оба: I did it (by) myself.",
  "examples": [
   {
    "en": "Karen will cut the cake herself.",
    "ru": "Карен сама разрежет торт."
   },
   {
    "en": "Did you make this salad yourself?",
    "ru": "Ты сам сделал этот салат?"
   },
   {
    "en": "Have you dressed? We're late!",
    "ru": "Ты оделся? Мы опаздываем!"
   },
   {
    "en": "The kids hid behind the sofa.",
    "ru": "Дети спрятались за диваном."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Нужно ли -self?",
   "say": "По-русски везде -ся. А по-английски?",
   "hint": "Ушибиться, порезаться, обжечься, повеселиться — с -self. Мыться, одеваться, прятаться, встречаться — без -self.",
   "items": [
    {
     "cols": [
      "Нужно -self",
      "Без -self"
     ],
     "why": "hurt, cut, burn yourself, enjoy yourself, look after yourself — с -self. wash, dress, hide, meet — без -self, хотя по-русски там тоже -ся.",
     "cards": [
      {
       "t": "hurt — ушибиться",
       "c": 0,
       "why": "I hurt *myself* — с -self."
      },
      {
       "t": "wash — умываться",
       "c": 1,
       "why": "I get up and *wash* — без -self."
      },
      {
       "t": "enjoy — повеселиться",
       "c": 0,
       "why": "We enjoyed *ourselves* — с -self."
      },
      {
       "t": "hide — прятаться",
       "c": 1,
       "why": "*Hide* behind the tree! — без -self."
      },
      {
       "t": "cut — порезаться",
       "c": 0,
       "why": "He cut *himself* — с -self."
      },
      {
       "t": "meet — встречаться",
       "c": 1,
       "why": "Let's *meet* at six — без -self."
      }
     ],
     "retry": {
      "cols": [
       "Нужно -self",
       "Без -self"
      ],
      "why": "hurt, cut, burn yourself, enjoy yourself, look after yourself — с -self. wash, dress, hide, meet — без -self, хотя по-русски там тоже -ся.",
      "cards": [
       {
        "t": "burn — обжечься",
        "c": 0,
        "why": "Don't burn *yourself* — с -self."
       },
       {
        "t": "dress — одеваться",
        "c": 1,
        "why": "Have you *dressed*? — без -self."
       },
       {
        "t": "look after — беречь себя",
        "c": 0,
        "why": "Look after *yourself* — с -self."
       },
       {
        "t": "wash — мыться",
        "c": 1,
        "why": "I *wash* every morning — без -self."
       },
       {
        "t": "enjoy — хорошо провести время",
        "c": 0,
        "why": "Enjoy *yourselves*! — с -self."
       },
       {
        "t": "meet — встретиться",
        "c": 1,
        "why": "We *met* at the café — без -self."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери вариант",
   "hint": "«Сам, лично, а не кто-то другой» — *-self / -selves* в конце: I made it *myself*. После *wash, dress, hide, meet* -self обычно не ставим.",
   "items": [
    {
     "q": "Every morning I get up, ___ and have breakfast.",
     "opts": [
      {
       "t": "wash",
       "ok": true,
       "why": "*wash* — «умываться», -self не нужно."
      },
      {
       "t": "wash myself",
       "why": "По-русски «умываюсь» с -ся, а по-английски просто *wash*."
      }
     ],
     "retry": {
      "q": "Let's ___ outside the cinema at seven.",
      "opts": [
       {
        "t": "meet",
        "ok": true,
        "why": "*meet* — «встретиться», -self не нужно."
       },
       {
        "t": "meet ourselves",
        "why": "По-русски «встретимся» с -ся, а по-английски просто *meet*."
       }
      ]
     }
    },
    {
     "q": "Who made this card for you? — My little brother made it ___!",
     "opts": [
      {
       "t": "himself",
       "ok": true,
       "why": "Брат сделал сам, лично: *himself*."
      },
      {
       "t": "him",
       "why": "«Сам» — *himself*. him — «его»."
      },
      {
       "t": "herself",
       "why": "*herself* — о ней. Брат — он: *himself*."
      }
     ],
     "retry": {
      "q": "Is this your mum's cake? — No! I baked it ___!",
      "opts": [
       {
        "t": "myself",
        "ok": true,
        "why": "Я испёк сам, а не мама: *myself*."
       },
       {
        "t": "me",
        "why": "«Сам» — *myself*. me — «меня»."
       },
       {
        "t": "yourself",
        "why": "*yourself* — о тебе. Говорю о себе: *myself*."
       }
      ]
     }
    },
    {
     "q": "Have you ___? The bus comes in five minutes!",
     "opts": [
      {
       "t": "dressed",
       "ok": true,
       "why": "*dress* — «одеваться», без yourself."
      },
      {
       "t": "dressed yourself",
       "why": "По-русски «оделся» с -ся, а по-английски просто *dressed*."
      }
     ],
     "retry": {
      "q": "After football, the boys ___ and changed their clothes.",
      "opts": [
       {
        "t": "washed",
        "ok": true,
        "why": "*wash* — «помыться», без themselves."
       },
       {
        "t": "washed themselves",
        "why": "По-русски «помылись» с -ся, а по-английски просто *washed*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Сюрприз для бабушки",
   "say": "Выбери подходящий вариант.",
   "hint": "«Сам, лично, а не кто-то другой» — *-self / -selves* в конце: I made it *myself*. После *wash, dress, hide, meet* -self обычно не ставим.",
   "items": [
    {
     "names": [
      "Mum",
      "Sam"
     ],
     "scene": "Сегодня у бабушки день рождения. Скоро придут гости.",
     "lines": [
      {
       "who": 0,
       "t": "Sam, the guests are coming at five! Have you ___?",
       "opts": [
        {
         "t": "dressed",
         "ok": true,
         "why": "*dress* — «одеваться», без yourself."
        },
        {
         "t": "dressed yourself",
         "why": "По-английски просто *dressed*: Have you dressed?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes! And I made the pizza ___!",
       "opts": [
        {
         "t": "myself",
         "ok": true,
         "why": "Сэм сделал пиццу сам, лично: *myself*."
        },
        {
         "t": "me",
         "why": "«Сам» — *myself*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wow! And where are Lucy and Ben?"
      },
      {
       "who": 1,
       "t": "They're ___ behind the sofa. It's a surprise for Grandma!",
       "opts": [
        {
         "t": "hiding",
         "ok": true,
         "why": "*hide* — «прятаться», без themselves."
        },
        {
         "t": "hiding themselves",
         "why": "По-английски просто *hiding*: They're hiding behind the sofa."
        }
       ]
      },
      {
       "who": 0,
       "t": "Is Grandma coming with Aunt Kate?"
      },
      {
       "who": 1,
       "t": "Yes, they're ___ at the station at four.",
       "opts": [
        {
         "t": "meeting",
         "ok": true,
         "why": "*meet* — «встречаться», без themselves."
        },
        {
         "t": "meeting themselves",
         "why": "По-английски просто *meeting*: they're meeting at the station."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great. I'll cut the cake ___ — it's very big!",
       "opts": [
        {
         "t": "myself",
         "ok": true,
         "why": "Мама разрежет торт сама: *myself*."
        },
        {
         "t": "me",
         "why": "«Сама» — *myself*."
        }
       ]
      }
     ],
     "why": "«Сам, лично» — *-self* в конце. wash, dress, hide, meet — без -self.",
     "retry": {
      "names": [
       "Dad",
       "Ann"
      ],
      "scene": "Семья в походе у озера. Утро.",
      "lines": [
       {
        "who": 0,
        "t": "Wake up, Ann! ___ and come to breakfast!",
        "opts": [
         {
          "t": "Wash",
          "ok": true,
          "why": "*wash* — «умываться», без yourself."
         },
         {
          "t": "Wash yourself",
          "why": "По-английски просто *Wash*: Wash and come to breakfast!"
         }
        ]
       },
       {
        "who": 1,
        "t": "OK! Did you make the pancakes ___, Dad?",
        "opts": [
         {
          "t": "yourself",
          "ok": true,
          "why": "«Ты сам?» — *yourself*."
         },
         {
          "t": "you",
          "why": "«Сам» — *yourself*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, I did! And Mum caught the fish ___.",
        "opts": [
         {
          "t": "herself",
          "ok": true,
          "why": "Мама поймала рыбу сама: *herself*."
         },
         {
          "t": "her",
          "why": "«Сама» — *herself*. her — «её»."
         }
        ]
       },
       {
        "who": 1,
        "t": "Cool! Where are the twins?"
       },
       {
        "who": 0,
        "t": "They're ___ in the tent. They want to scare you!",
        "opts": [
         {
          "t": "hiding",
          "ok": true,
          "why": "*hide* — «прятаться», без themselves."
         },
         {
          "t": "hiding themselves",
          "why": "По-английски просто *hiding*: They're hiding in the tent."
         }
        ]
       }
      ],
      "why": "«Сам, лично» — *-self* в конце. wash, dress, hide, meet — без -self."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Сам, лично",
   "say": "Впиши слово на -self или -selves.",
   "hint": "Кто сделал? Я — myself, он — himself, она — herself, мы — ourselves, вы (много) — yourselves, они — themselves.",
   "items": [
    {
     "q": "Nobody helped me. I painted this picture ___.",
     "answers": [
      "myself",
      "by myself"
     ],
     "why": "Я нарисовал сам: *myself*.",
     "wrong": [
      {
       "a": [
        "me"
       ],
       "why": "«Сам» — *myself*. me — «меня»."
      }
     ],
     "other": "Впиши слово на -self или -selves: myself, yourself, himself, herself, ourselves, yourselves, themselves.",
     "retry": {
      "q": "I made these biscuits ___. Try one!",
      "answers": [
       "myself",
       "by myself"
      ],
      "why": "Я испёк сам: *myself*.",
      "wrong": [
       {
        "a": [
         "me"
        ],
        "why": "«Сам» — *myself*. me — «меня»."
       }
      ],
      "other": "Впиши слово на -self или -selves: myself, yourself, himself, herself, ourselves, yourselves, themselves."
     }
    },
    {
     "q": "Grandma knitted this scarf ___. Isn't it lovely?",
     "answers": [
      "herself",
      "by herself"
     ],
     "why": "Бабушка связала сама: *herself*.",
     "wrong": [
      {
       "a": [
        "her"
       ],
       "why": "«Сама» — *herself*. her — «её»."
      },
      {
       "a": [
        "himself"
       ],
       "why": "*himself* — о нём. Бабушка — она: *herself*."
      }
     ],
     "other": "Впиши слово на -self или -selves: myself, yourself, himself, herself, ourselves, yourselves, themselves.",
     "retry": {
      "q": "Dad fixed the car ___. He didn't go to the garage.",
      "answers": [
       "himself",
       "by himself"
      ],
      "why": "Папа починил сам: *himself*.",
      "wrong": [
       {
        "a": [
         "him"
        ],
        "why": "«Сам» — *himself*. him — «его»."
       },
       {
        "a": [
         "hisself"
        ],
        "why": "Такого слова нет: *himself*."
       }
      ],
      "other": "Впиши слово на -self или -selves: myself, yourself, himself, herself, ourselves, yourselves, themselves."
     }
    },
    {
     "q": "Did you boys build this snowman ___?",
     "answers": [
      "yourselves",
      "by yourselves"
     ],
     "why": "Мальчиков много: *yourselves*.",
     "wrong": [
      {
       "a": [
        "yourself"
       ],
       "why": "Обращаемся к мальчикам — их много: *yourselves*."
      }
     ],
     "other": "Впиши слово на -self или -selves: myself, yourself, himself, herself, ourselves, yourselves, themselves.",
     "retry": {
      "q": "Did you two cook dinner ___?",
      "answers": [
       "yourselves",
       "by yourselves"
      ],
      "why": "Вас двое: *yourselves*.",
      "wrong": [
       {
        "a": [
         "yourself"
        ],
        "why": "Вас двое — много: *yourselves*."
       }
      ],
      "other": "Впиши слово на -self или -selves: myself, yourself, himself, herself, ourselves, yourselves, themselves."
     }
    },
    {
     "q": "We organised the school concert ___. The teachers only watched!",
     "answers": [
      "ourselves",
      "by ourselves"
     ],
     "why": "Мы сами: *ourselves*.",
     "wrong": [
      {
       "a": [
        "ourself",
        "us"
       ],
       "why": "Мы — много: *ourselves*."
      }
     ],
     "other": "Впиши слово на -self или -selves: myself, yourself, himself, herself, ourselves, yourselves, themselves.",
     "retry": {
      "q": "The children decorated the classroom ___.",
      "answers": [
       "themselves",
       "by themselves"
      ],
      "why": "Дети — много, сами: *themselves*.",
      "wrong": [
       {
        "a": [
         "themself",
         "them"
        ],
        "why": "Детей много — *themselves*."
       }
      ],
      "other": "Впиши слово на -self или -selves: myself, yourself, himself, herself, ourselves, yourselves, themselves."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Лишнее -self",
   "hint": "После wash, dress, hide, meet -self не ставим. «Сам, лично» и «себе» — ставим.",
   "items": [
    {
     "task": "Нажми на все лишние слова на -self (там, где по-английски так не говорят).",
     "text": "Every morning Mike gets up, washes himself and gets dressed. Today he made his breakfast himself! Then he met himself with his friends at the bus stop.",
     "ok": [
      6,
      19
     ],
     "notes": {
      "15": "*made his breakfast himself* — «сам, лично»: здесь himself нужен."
     },
     "why": "Лишние: *washes himself* (просто washes) и *met himself* (просто met with his friends). А made it himself — «сам», это верно.",
     "retry": {
      "task": "Нажми на все лишние слова на -self (там, где по-английски так не говорят).",
      "text": "On Saturday Kate and I met ourselves at the café. We bought ourselves some juice. In the evening I washed myself and went to bed.",
      "ok": [
       6,
       20
      ],
      "notes": {
       "12": "*bought ourselves some juice* — купили себе: здесь ourselves верно."
      },
      "why": "Лишние: *met ourselves* (просто met) и *washed myself* (просто washed). А bought ourselves — «купили себе», это верно."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "wash, dress, hide, meet — без -self. «Сам, лично» — -self в конце, и подходит к лицу: I → myself, she → herself…",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I get up, wash and get dressed.",
       "ok": true,
       "why": "Всё верно: wash и get dressed — без -self.",
       "brief": "wash — без -self."
      },
      {
       "s": "Let's meet ourselves after school.",
       "ok": false,
       "why": "*meet* — без ourselves: Let's meet after school.",
       "brief": "meet — без -self."
      },
      {
       "s": "Mum made my birthday cake herself.",
       "ok": true,
       "why": "Всё верно: мама сама — *herself*.",
       "brief": "Сама — herself."
      },
      {
       "s": "Every evening I wash myself before bed.",
       "ok": false,
       "why": "*wash* — без myself: Every evening I wash before bed.",
       "brief": "wash — без -self."
      },
      {
       "s": "Did you make this salad yourself?",
       "ok": true,
       "why": "Всё верно: «ты сам?» — *yourself*.",
       "brief": "Сам — yourself."
      }
     ],
     "why": "wash, dress, hide, meet — без -self. «Сам, лично» — -self в конце, и подходит к лицу: I → myself, she → herself…",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "We met at the station at nine.",
        "ok": true,
        "why": "Всё верно: meet — без -self.",
        "brief": "meet — без -self."
       },
       {
        "s": "My brother fixed his bike himself.",
        "ok": true,
        "why": "Всё верно: брат сам — *himself*.",
        "brief": "Сам — himself."
       },
       {
        "s": "They met themselves outside the cinema.",
        "ok": false,
        "why": "*meet* — без themselves: They met outside the cinema.",
        "brief": "meet — без -self."
       },
       {
        "s": "Did you paint this picture you?",
        "ok": false,
        "why": "«Сам» — *yourself*: Did you paint this picture yourself?",
        "brief": "Сам — yourself."
       },
       {
        "s": "Have you dressed? The taxi is here!",
        "ok": true,
        "why": "Всё верно: dress — без -self.",
        "brief": "dress — без -self."
       }
      ],
      "why": "wash, dress, hide, meet — без -self. «Сам, лично» — -self в конце, и подходит к лицу: I → myself, she → herself…"
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши",
   "say": "Напиши всё предложение целиком.",
   "hint": "«Сам, лично, а не кто-то другой» — *-self / -selves* в конце: I made it *myself*. После *wash, dress, hide, meet* -self обычно не ставим.",
   "items": [
    {
     "src": "Mum made the cake.",
     "task": "Подчеркни, что мама сделала торт сама (-self в конце).",
     "answers": [
      "Mum made the cake herself.",
      "Mum herself made the cake."
     ],
     "why": "«Сама» — *herself* в конце: Mum made the cake herself.",
     "wrong": [
      {
       "a": [
        "Mum made the cake her."
       ],
       "why": "«Сама» — *herself*, а не her."
      },
      {
       "a": [
        "Mum made the cake himself."
       ],
       "why": "Мама — она: *herself*."
      }
     ],
     "other": "Mum made the cake herself.",
     "retry": {
      "src": "Dad painted the fence.",
      "task": "Подчеркни, что папа покрасил забор сам (-self в конце).",
      "answers": [
       "Dad painted the fence himself.",
       "Dad himself painted the fence."
      ],
      "why": "«Сам» — *himself* в конце: Dad painted the fence himself.",
      "wrong": [
       {
        "a": [
         "Dad painted the fence him."
        ],
        "why": "«Сам» — *himself*, а не him."
       },
       {
        "a": [
         "Dad painted the fence hisself."
        ],
        "why": "Такого слова нет: *himself*."
       }
      ],
      "other": "Dad painted the fence himself."
     }
    },
    {
     "src": "The children cooked dinner.",
     "task": "Подчеркни, что дети приготовили ужин сами (-selves в конце).",
     "answers": [
      "The children cooked dinner themselves.",
      "The children themselves cooked dinner."
     ],
     "why": "Детей много — *themselves*: The children cooked dinner themselves.",
     "wrong": [
      {
       "a": [
        "The children cooked dinner themself."
       ],
       "why": "Детей много — *-selves*: themselves."
      },
      {
       "a": [
        "The children cooked dinner them."
       ],
       "why": "«Сами» — *themselves*, а не them."
      }
     ],
     "other": "The children cooked dinner themselves.",
     "retry": {
      "src": "I fixed my bike.",
      "task": "Подчеркни, что ты починил велосипед сам (-self в конце).",
      "answers": [
       "I fixed my bike myself.",
       "I myself fixed my bike."
      ],
      "why": "«Сам» — *myself* в конце: I fixed my bike myself.",
      "wrong": [
       {
        "a": [
         "I fixed my bike me."
        ],
        "why": "«Сам» — *myself*, а не me."
       },
       {
        "a": [
         "I fixed my bike himself."
        ],
        "why": "Говорю о себе (I) — *myself*."
       }
      ],
      "other": "I fixed my bike myself."
     }
    },
    {
     "src": "We wash ourselves and dress ourselves every morning.",
     "task": "Убери лишнее: так по-английски не говорят.",
     "answers": [
      "We wash and dress every morning.",
      "We wash and get dressed every morning."
     ],
     "why": "wash и dress — без -self: We wash and dress every morning.",
     "wrong": [
      {
       "a": [
        "We wash ourselves and dress every morning.",
        "We wash and dress ourselves every morning."
       ],
       "why": "Убери оба ourselves: wash и dress — без -self."
      }
     ],
     "other": "We wash and dress every morning.",
     "retry": {
      "src": "Let's meet ourselves at the park.",
      "task": "Убери лишнее: так по-английски не говорят.",
      "answers": [
       "Let's meet at the park.",
       "Let us meet at the park."
      ],
      "why": "meet — без -self: Let's meet at the park.",
      "wrong": [
       {
        "a": [
         "Let's meet us at the park.",
         "Let's meet ourself at the park."
        ],
        "why": "После meet ничего не нужно: Let's meet at the park."
       }
      ],
      "other": "Let's meet at the park."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "«Сам, лично, а не кто-то другой» — *-self / -selves* в конце: I made it *myself*. После *wash, dress, hide, meet* -self обычно не ставим.",
   "items": [
    {
     "ru": "Я сам сделал этот подарок.",
     "words": [
      "I",
      "made",
      "this",
      "present",
      "myself"
     ],
     "extra": [
      "me"
     ],
     "answer": "I made this present myself.",
     "why": "«Сам» — *myself* в конце.",
     "extraWhy": {
      "me": "«Сам» — *myself*, а не me."
     },
     "other": "Начни с I made.",
     "alt": [
      "I myself made this present."
     ],
     "retry": {
      "ru": "Она сама написала эту песню.",
      "words": [
       "she",
       "wrote",
       "this",
       "song",
       "herself"
      ],
      "extra": [
       "her"
      ],
      "answer": "She wrote this song herself.",
      "why": "«Сама» — *herself* в конце.",
      "extraWhy": {
       "her": "«Сама» — *herself*, а не her."
      },
      "other": "Начни с She wrote.",
      "alt": [
       "She herself wrote this song."
      ]
     }
    },
    {
     "ru": "Давай встретимся у школы.",
     "words": [
      "let's",
      "meet",
      "outside",
      "the",
      "school"
     ],
     "extra": [
      "ourselves"
     ],
     "answer": "Let's meet outside the school.",
     "why": "*meet* — без -self: Let's meet…",
     "extraWhy": {
      "ourselves": "*meet* — «встречаться», без ourselves."
     },
     "other": "Начни с Let's meet.",
     "retry": {
      "ru": "Я умылся и оделся.",
      "words": [
       "I",
       "washed",
       "and",
       "got",
       "dressed"
      ],
      "extra": [
       "myself"
      ],
      "answer": "I washed and got dressed.",
      "why": "*wash* и *get dressed* — без -self.",
      "extraWhy": {
       "myself": "*wash* — «умываться», без myself."
      },
      "other": "Начни с I washed."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "По-русски у всех -ся. Какой из них и по-английски с -self?",
   "items": [
    {
     "q": "С каким глаголом нужно -self?",
     "cards": [
      {
       "t": "hurt — ушибиться",
       "ok": true,
       "why": "I hurt *myself* — с -self. Остальные — без -self."
      },
      {
       "t": "wash — умываться",
       "why": "I wash — без -self."
      },
      {
       "t": "dress — одеваться",
       "why": "Have you dressed? — без -self."
      },
      {
       "t": "meet — встречаться",
       "why": "Let's meet — без -self."
      },
      {
       "t": "hide — прятаться",
       "why": "Hide behind the tree! — без -self."
      }
     ],
     "why": "Лишнее — *hurt*: ушибиться — hurt myself. wash, dress, meet, hide — без -self.",
     "retry": {
      "q": "С каким глаголом нужно -self?",
      "cards": [
       {
        "t": "cut — порезаться",
        "ok": true,
        "why": "He cut *himself* — с -self. Остальные — без -self."
       },
       {
        "t": "meet — встречаться",
        "why": "We met at six — без -self."
       },
       {
        "t": "wash — мыться",
        "why": "I wash — без -self."
       },
       {
        "t": "hide — прятаться",
        "why": "The kids hid — без -self."
       },
       {
        "t": "dress — одеваться",
        "why": "She dressed quickly — без -self."
       }
      ],
      "why": "Лишнее — *cut*: порезаться — cut myself. meet, wash, hide, dress — без -self."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и напиши, как правильно.",
   "hint": "«Сам, лично, а не кто-то другой» — *-self / -selves* в конце: I made it *myself*. После *wash, dress, hide, meet* -self обычно не ставим.",
   "items": [
    {
     "s": "I made this birthday card me.",
     "bad": 5,
     "fix": [
      "myself"
     ],
     "why": "«Сам» — *myself*: I made this birthday card myself.",
     "wrong": [
      {
       "a": [
        "meself",
        "mine"
       ],
       "why": "I → *myself*."
      }
     ],
     "retry": {
      "s": "I built this model plane me.",
      "bad": 5,
      "fix": [
       "myself"
      ],
      "why": "«Сам» — *myself*: I built this model plane myself.",
      "wrong": [
       {
        "a": [
         "meself",
         "mine"
        ],
        "why": "I → *myself*."
       }
      ]
     }
    },
    {
     "s": "Grandpa grew these tomatoes hisself.",
     "bad": 4,
     "fix": [
      "himself"
     ],
     "why": "he → *himself*: Grandpa grew these tomatoes himself.",
     "wrong": [
      {
       "a": [
        "him",
        "hisselves"
       ],
       "why": "«Сам» — *himself*."
      }
     ],
     "retry": {
      "s": "Dad baked the bread hisself.",
      "bad": 4,
      "fix": [
       "himself"
      ],
      "why": "he → *himself*: Dad baked the bread himself.",
      "wrong": [
       {
        "a": [
         "him",
         "hisselves"
        ],
        "why": "«Сам» — *himself*."
       }
      ]
     }
    },
    {
     "s": "Did you and Tom make this video yourself?",
     "bad": 7,
     "fix": [
      "yourselves"
     ],
     "why": "Ты и Том — вас двое: *yourselves*.",
     "wrong": [
      {
       "a": [
        "yourselfs"
       ],
       "why": "Вас много — *yourselves* (f → v + es)."
      }
     ],
     "retry": {
      "s": "Did you girls make these costumes yourself?",
      "bad": 6,
      "fix": [
       "yourselves"
      ],
      "why": "Девочек много: *yourselves*.",
      "wrong": [
       {
        "a": [
         "yourselfs"
        ],
        "why": "Вас много — *yourselves* (f → v + es)."
       }
      ]
     }
    }
   ]
  }
 ]
};
