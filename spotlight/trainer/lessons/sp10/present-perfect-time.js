/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-present-perfect-time",
 "grade": 10,
 "group": "10+",
 "module": "Module 1 · Strong ties",
 "topic": "Present Perfect",
 "title": "Present Perfect: today, this week, so far; сколько раз",
 "memo": {
  "rule": "Present Perfect (have / has + V3) — когда *важно само действие*, а не когда оно было; когда период *ещё не закончился* (today, this week, so far); когда считаем, *сколько раз* или *сколько штук*.",
  "table": {
   "head": [
    "",
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "*Время не важно*",
     "когда — не говорим",
     "I{b:'ve read} 'Little Women'.\nЯ читал «Маленьких женщин»."
    ],
    [
     "*Период ещё идёт*",
     "{g:today, this morning, this week, this year, so far}",
     "Mum {b:has had} three coffees {g:today}.\nМама выпила сегодня три чашки кофе."
    ],
    [
     "*Сколько раз, сколько штук*",
     "{o:three times, twice, five…}",
     "Tom {b:has called} me {o:seven times} this week.\nТом звонил мне семь раз на этой неделе."
    ]
   ]
  },
  "tables": [
   {
    "title": "Период закончился или ещё идёт?",
    "head": [
     "{g:Ещё идёт} → Present Perfect",
     "{r:Уже прошёл} → не Present Perfect"
    ],
    "rows": [
     [
      "{g:today, this week, this year}",
      "{r:yesterday, last week, last year}"
     ],
     [
      "{g:so far} (пока что, на сегодня)",
      "{r:two days ago, in 2020}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Kate has phoned me three times yesterday.",
    "good": "Kate has phoned me three times today.",
    "why": "yesterday уже прошёл. Present Perfect — с периодом, который *ещё идёт*."
   },
   {
    "bad": "I have drank two glasses of milk today.",
    "good": "I have drunk two glasses of milk today.",
    "why": "drink — drank — *drunk*."
   },
   {
    "bad": "So far we visit three castles.",
    "good": "So far we have visited three castles.",
    "why": "so far — период ещё идёт: *have visited*."
   }
  ],
  "remember": "{g:today, this week, so far} — период ещё не закончился → {b:have / has} + V3. А сколько раз — {o:three times, twice} — ставим в конец.",
  "note": "this morning — Present Perfect, пока утро ещё не прошло. Если уже вечер, то утро закончилось, и Present Perfect не нужен.",
  "examples": [
   {
    "en": "I've eaten four biscuits so far. I'd better stop!",
    "ru": "Я пока что съел четыре печенья. Пора остановиться!"
   },
   {
    "en": "Our team has won every match this season.",
    "ru": "В этом сезоне наша команда выиграла все матчи."
   },
   {
    "en": "Grandma has knitted five scarves this year.",
    "ru": "В этом году бабушка связала пять шарфов."
   },
   {
    "en": "Have you seen this film? It's brilliant!",
    "ru": "Ты смотрел этот фильм? Он потрясающий!"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "today, this week, so far — период ещё идёт: have / has + V3. Важно само действие, а не когда, — тоже have / has + V3.",
   "items": [
    {
     "q": "Mum ___ three cups of coffee today. That's too much!",
     "opts": [
      {
       "t": "has drunk",
       "ok": true,
       "why": "*today* — день ещё идёт: Present Perfect, *has drunk*. drink — drank — drunk."
      },
      {
       "t": "has drank",
       "why": "*drank* — вторая форма. После has — третья: *drunk*."
      },
      {
       "t": "drinks",
       "why": "*drinks* — «обычно пьёт». А здесь считаем, сколько выпито сегодня: *has drunk*."
      }
     ],
     "retry": {
      "q": "Our team ___ four matches so far this season.",
      "opts": [
       {
        "t": "has won",
        "ok": true,
        "why": "*so far this season* — сезон ещё идёт: *has won*. win — won — won."
       },
       {
        "t": "has winned",
        "why": "win — неправильный глагол: *won*."
       },
       {
        "t": "wins",
        "why": "*wins* — «обычно выигрывает». А здесь считаем победы за сезон: *has won*."
       }
      ]
     }
    },
    {
     "q": "I ___ 'Little Women'. It's a wonderful book!",
     "opts": [
      {
       "t": "have read",
       "ok": true,
       "why": "Когда читал — неважно, важно, что книга прочитана: *have read*. read — read — read."
      },
      {
       "t": "have readed",
       "why": "read — неправильный глагол, все формы пишутся одинаково: *read*."
      },
      {
       "t": "has read",
       "why": "С *I* — *have*."
      }
     ],
     "retry": {
      "q": "Ella ___ to Scotland, so she can tell you about it.",
      "opts": [
       {
        "t": "has been",
        "ok": true,
        "why": "Когда была — неважно, важно, что была: *has been*."
       },
       {
        "t": "has be",
        "why": "После has — третья форма: be — was / were — *been*."
       },
       {
        "t": "have been",
        "why": "*Ella* — она: нужно *has*."
       }
      ]
     }
    },
    {
     "q": "Jack ___ me five times this morning! What does he want?",
     "opts": [
      {
       "t": "has called",
       "ok": true,
       "why": "*this morning* — утро ещё идёт, и считаем звонки: *has called*."
      },
      {
       "t": "calls",
       "why": "*calls* — «обычно звонит». А здесь считаем звонки за это утро: *has called*."
      },
      {
       "t": "have called",
       "why": "*Jack* — он: нужно *has*."
      }
     ],
     "retry": {
      "q": "We ___ ten kilometres so far. Only two more to go!",
      "opts": [
       {
        "t": "have walked",
        "ok": true,
        "why": "*so far* — путь ещё не закончен, считаем километры: *have walked*."
       },
       {
        "t": "walk",
        "why": "*walk* — «обычно ходим». А здесь — сколько прошли пока что: *have walked*."
       },
       {
        "t": "has walked",
        "why": "С *we* — *have*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди V3",
   "hint": "V3 стоит после has — сразу или через also / even. Сами has отмечать не нужно.",
   "items": [
    {
     "task": "Нажми на все глаголы в третьей форме (V3).",
     "text": "Today has been a busy day for Oliver. He has had three lessons and he has written two essays. He has also phoned his gran twice. Now he wants to sleep.",
     "ok": [
      2,
      10,
      16,
      22
     ],
     "notes": {
      "2": "be — was — *been*: Today has been (день ещё идёт).",
      "10": "have — had — *had*.",
      "16": "write — wrote — *written*.",
      "22": "phone + d: *phoned*.",
      "28": "*wants* — Present Simple, это не V3.",
      "1": "*has* — вспомогательное слово. Отмечать нужно V3 после него."
     },
     "why": "Today — день ещё идёт, поэтому has been, has had, has written, has phoned. wants — Present Simple.",
     "retry": {
      "task": "Нажми на все глаголы в третьей форме (V3).",
      "text": "This week has been great for my sister. She has scored four goals and she has made a new friend. She has even cooked dinner twice. She loves weekends!",
      "ok": [
       3,
       10,
       16,
       23
      ],
      "notes": {
       "3": "be — was — *been*: This week has been (неделя ещё идёт).",
       "10": "score + d: *scored*.",
       "16": "make — made — *made*.",
       "23": "cook + ed: *cooked*.",
       "27": "*loves* — Present Simple, это не V3.",
       "2": "*has* — вспомогательное слово. Отмечать нужно V3 после него."
      },
      "why": "This week — неделя ещё идёт, поэтому has been, has scored, has made, has cooked. loves — Present Simple."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Present Perfect. Сокращения ('ve, 's) тоже засчитаем.",
   "hint": "I, you, we, they — have; he, she, it — has. Потом V3. Период ещё идёт (today, this week, so far).",
   "items": [
    {
     "q": "I ___ (eat) four biscuits so far. I'd better stop!",
     "answers": [
      "have eaten",
      "'ve eaten"
     ],
     "why": "*so far* — пока что, период не закончился: *have eaten*. eat — ate — eaten.",
     "wrong": [
      {
       "a": [
        "has eaten"
       ],
       "why": "С *I* — *have*."
      },
      {
       "a": [
        "have ate",
        "have eat"
       ],
       "why": "После have — третья форма: *eaten*."
      },
      {
       "a": [
        "ate",
        "eat"
       ],
       "why": "*so far* — период ещё идёт: нужен Present Perfect, *have eaten*."
      }
     ],
     "other": "Нужно have + V3 от eat.",
     "retry": {
      "q": "My little brother ___ (break) two cups this week!",
      "answers": [
       "has broken",
       "'s broken"
      ],
      "why": "*this week* — неделя ещё идёт, считаем чашки: *has broken*.",
      "wrong": [
       {
        "a": [
         "have broken"
        ],
        "why": "*My little brother* — он: *has*."
       },
       {
        "a": [
         "has broke",
         "has breaked"
        ],
        "why": "break — broke — *broken*."
       },
       {
        "a": [
         "broke"
        ],
        "why": "*this week* — неделя ещё идёт: нужен Present Perfect, *has broken*."
       }
      ],
      "other": "Нужно has + V3 от break."
     }
    },
    {
     "q": "Sophie ___ (send) six messages to her best friend today.",
     "answers": [
      "has sent",
      "'s sent"
     ],
     "why": "*today* — день ещё идёт: *has sent*. send — sent — sent.",
     "wrong": [
      {
       "a": [
        "have sent"
       ],
       "why": "*Sophie* — она: *has*."
      },
      {
       "a": [
        "has sended",
        "has send"
       ],
       "why": "send — неправильный глагол: *sent*."
      },
      {
       "a": [
        "sent",
        "sends"
       ],
       "why": "*today* — день ещё идёт, считаем сообщения: *has sent*."
      }
     ],
     "other": "Нужно has + V3 от send.",
     "retry": {
      "q": "We ___ (see) three films this week.",
      "answers": [
       "have seen",
       "'ve seen"
      ],
      "why": "*this week* — неделя ещё идёт: *have seen*. see — saw — seen.",
      "wrong": [
       {
        "a": [
         "has seen"
        ],
        "why": "С *we* — *have*."
       },
       {
        "a": [
         "have saw",
         "have see"
        ],
        "why": "После have — третья форма: *seen*."
       },
       {
        "a": [
         "saw",
         "see"
        ],
        "why": "*this week* — неделя ещё идёт: *have seen*."
       }
      ],
      "other": "Нужно have + V3 от see."
     }
    },
    {
     "q": "This year Grandma ___ (knit) five scarves for the family.",
     "answers": [
      "has knitted",
      "'s knitted"
     ],
     "why": "*this year* — год ещё идёт: *has knitted*. knit — короткое слово, t удваивается.",
     "wrong": [
      {
       "a": [
        "have knitted"
       ],
       "why": "*Grandma* — она: *has*."
      },
      {
       "a": [
        "has knited"
       ],
       "why": "В knit согласную удваивают: *knitted*."
      },
      {
       "a": [
        "knitted",
        "knits"
       ],
       "why": "*this year* — год ещё идёт: нужен Present Perfect, *has knitted*."
      }
     ],
     "other": "Нужно has + V3 от knit.",
     "retry": {
      "q": "So far Tom ___ (collect) 200 football stickers.",
      "answers": [
       "has collected",
       "'s collected"
      ],
      "why": "*so far* — пока что: *has collected*.",
      "wrong": [
       {
        "a": [
         "have collected"
        ],
        "why": "*Tom* — он: *has*."
       },
       {
        "a": [
         "has collect",
         "has collectted"
        ],
        "why": "collect + ed: *collected*."
       },
       {
        "a": [
         "collected",
         "collects"
        ],
        "why": "*so far* — период ещё идёт: нужен Present Perfect, *has collected*."
       }
      ],
      "other": "Нужно has + V3 от collect."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Трудный день",
   "hint": "today, this week, so far, сколько раз — have / has + V3.",
   "items": [
    {
     "names": [
      "Mum",
      "Leo"
     ],
     "scene": "Лео пришёл из школы, мама спрашивает, как прошёл день.",
     "lines": [
      {
       "who": 0,
       "t": "You look tired, Leo. Busy day?"
      },
      {
       "who": 1,
       "t": "Very! I ___ three tests today.",
       "opts": [
        {
         "t": "have done",
         "ok": true,
         "why": "*today* — день ещё идёт: *have done*. do — did — done."
        },
        {
         "t": "have did",
         "why": "*did* — вторая форма. После have — *done*."
        },
        {
         "t": "has done",
         "why": "С *I* — *have*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Poor you! Have you eaten anything?"
      },
      {
       "who": 1,
       "t": "Yes, I ___ two sandwiches so far.",
       "opts": [
        {
         "t": "have eaten",
         "ok": true,
         "why": "*so far* — пока что: *have eaten*."
        },
        {
         "t": "have ate",
         "why": "*ate* — вторая форма. После have — *eaten*."
        },
        {
         "t": "eat",
         "why": "*eat* — «обычно ем». А здесь — сколько съел пока что: *have eaten*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good. Oh, and your friend Ben ___ twice this afternoon.",
       "opts": [
        {
         "t": "has phoned",
         "ok": true,
         "why": "День ещё идёт, считаем звонки: *has phoned*."
        },
        {
         "t": "phones",
         "why": "*phones* — «обычно звонит». А здесь — сколько раз позвонил сегодня: *has phoned*."
        },
        {
         "t": "have phoned",
         "why": "*Ben* — он: *has*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I know. He ___ me five messages this week about the concert!",
       "opts": [
        {
         "t": "has sent",
         "ok": true,
         "why": "*this week* — неделя ещё идёт: *has sent*."
        },
        {
         "t": "has sended",
         "why": "send — неправильный глагол: *sent*."
        },
        {
         "t": "sends",
         "why": "*sends* — «обычно присылает». А здесь — сколько прислал за эту неделю: *has sent*."
        }
       ]
      }
     ],
     "why": "today, so far, this afternoon, this week — период ещё идёт, поэтому have / has + V3.",
     "retry": {
      "names": [
       "Coach",
       "Mia"
      ],
      "scene": "Тренер по теннису хвалит Мию после матча.",
      "lines": [
       {
        "who": 0,
        "t": "Well done, Mia! You ___ every match so far this season.",
        "opts": [
         {
          "t": "have won",
          "ok": true,
          "why": "*so far this season* — сезон ещё идёт: *have won*."
         },
         {
          "t": "has won",
          "why": "С *you* — *have*."
         },
         {
          "t": "win",
          "why": "*win* — «обычно выигрываешь». А здесь — итог сезона на сегодня: *have won*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Thanks! I ___ really hard this year.",
        "opts": [
         {
          "t": "have trained",
          "ok": true,
          "why": "*this year* — год ещё идёт: *have trained*."
         },
         {
          "t": "have trainned",
          "why": "В train n не удваивают: *trained*."
         },
         {
          "t": "has trained",
          "why": "С *I* — *have*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And I ___ two new friends in the team!",
        "opts": [
         {
          "t": "have made",
          "ok": true,
          "why": "Важно само действие — подружилась: *have made*. make — made — made."
         },
         {
          "t": "have maked",
          "why": "make — неправильный глагол: *made*."
         },
         {
          "t": "has made",
          "why": "С *I* — *have*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! Our club ___ ten cups so far.",
        "opts": [
         {
          "t": "has won",
          "ok": true,
          "why": "*so far* — пока что: *has won*."
         },
         {
          "t": "has win",
          "why": "После has — третья форма: *won*."
         },
         {
          "t": "wins",
          "why": "*wins* — «обычно выигрывает». А здесь — сколько кубков пока что: *has won*."
         }
        ]
       }
      ],
      "why": "so far, this year, this season — период ещё идёт; made two friends — важно действие, а не когда. Везде have / has + V3."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и конец",
   "say": "Собери предложения: подбери подходящее окончание.",
   "hint": "Смотри на смысл: что можно испечь, посетить, прочитать, забить, на кого лаять, сколько раз позвонить.",
   "items": [
    {
     "pairs": [
      {
       "l": "Kate has phoned me",
       "r": "five times today.",
       "why": "Звонят *сколько раз*: five times today."
      },
      {
       "l": "We've visited",
       "r": "three castles so far.",
       "why": "Посетить можно замки: three castles so far."
      },
      {
       "l": "Dad has baked",
       "r": "two cakes this week.",
       "why": "Испечь можно торты: two cakes this week."
      },
      {
       "l": "I've read",
       "r": "four chapters of 'Little Women' today.",
       "why": "Прочитать можно главы: four chapters today."
      },
      {
       "l": "My cousin has scored",
       "r": "twelve goals this season.",
       "why": "Забить можно голы: twelve goals this season."
      },
      {
       "l": "Our dog has barked",
       "r": "at the postman twice this morning.",
       "why": "Лаять можно на почтальона: at the postman twice this morning."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Tom has texted me",
        "r": "ten times today.",
        "why": "Писать сообщения — *сколько раз*: ten times today."
       },
       {
        "l": "We've watched",
        "r": "three films this weekend.",
        "why": "Посмотреть можно фильмы: three films this weekend."
       },
       {
        "l": "Mum has cooked",
        "r": "pasta twice this week.",
        "why": "Приготовить можно пасту: pasta twice this week."
       },
       {
        "l": "I've written",
        "r": "two pages of my essay so far.",
        "why": "Написать можно страницы: two pages so far."
       },
       {
        "l": "Our team has lost",
        "r": "only one match this year.",
        "why": "Проиграть можно матч: one match this year."
       },
       {
        "l": "My sister has tried on",
        "r": "five dresses this morning.",
        "why": "Примерить можно платья: five dresses this morning."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сегодня, а не вчера",
   "say": "Перепиши предложение со словами в скобках. Период ещё не закончился — нужен Present Perfect. Сокращения тоже засчитаем.",
   "hint": "have / has + V3, а слова в скобках — вместо yesterday / last week / last year.",
   "items": [
    {
     "src": "I drank three cups of tea yesterday. (today)",
     "task": "Перепиши со словом today.",
     "answers": [
      "I have drunk three cups of tea today.",
      "I've drunk three cups of tea today.",
      "Today I have drunk three cups of tea.",
      "Today I've drunk three cups of tea."
     ],
     "why": "*today* — день ещё идёт: *I have drunk*. drink — drank — drunk.",
     "wrong": [
      {
       "a": [
        "I drank three cups of tea today."
       ],
       "why": "*today* ещё не закончился — нужен Present Perfect: *have drunk*."
      },
      {
       "a": [
        "I have drank three cups of tea today."
       ],
       "why": "После have — третья форма: *drunk*."
      },
      {
       "a": [
        "I has drunk three cups of tea today."
       ],
       "why": "С *I* — *have*."
      }
     ],
     "other": "Нужно: I have drunk three cups of tea today.",
     "retry": {
      "src": "Ben phoned me four times last week. (this week)",
      "task": "Перепиши со словами this week.",
      "answers": [
       "Ben has phoned me four times this week.",
       "Ben's phoned me four times this week.",
       "This week Ben has phoned me four times.",
       "This week Ben's phoned me four times."
      ],
      "why": "*this week* — неделя ещё идёт: *Ben has phoned*.",
      "wrong": [
       {
        "a": [
         "Ben phoned me four times this week."
        ],
        "why": "*this week* ещё не закончилась — нужен Present Perfect: *has phoned*."
       },
       {
        "a": [
         "Ben have phoned me four times this week."
        ],
        "why": "*Ben* — он: *has*."
       }
      ],
      "other": "Нужно: Ben has phoned me four times this week."
     }
    },
    {
     "src": "We visited two castles last summer. (so far this summer)",
     "task": "Перепиши со словами so far this summer.",
     "answers": [
      "We have visited two castles so far this summer.",
      "We've visited two castles so far this summer.",
      "So far this summer we have visited two castles.",
      "So far this summer we've visited two castles."
     ],
     "why": "*so far this summer* — лето ещё идёт: *we have visited*.",
     "wrong": [
      {
       "a": [
        "We visited two castles so far this summer."
       ],
       "why": "*so far* — период ещё идёт: нужен Present Perfect, *have visited*."
      },
      {
       "a": [
        "We has visited two castles so far this summer."
       ],
       "why": "С *we* — *have*."
      }
     ],
     "other": "Нужно: We have visited two castles so far this summer.",
     "retry": {
      "src": "Kate wrote three poems last year. (this year)",
      "task": "Перепиши со словами this year.",
      "answers": [
       "Kate has written three poems this year.",
       "Kate's written three poems this year.",
       "This year Kate has written three poems.",
       "This year Kate's written three poems."
      ],
      "why": "*this year* — год ещё идёт: *Kate has written*.",
      "wrong": [
       {
        "a": [
         "Kate wrote three poems this year."
        ],
        "why": "*this year* ещё не закончился — нужен Present Perfect: *has written*."
       },
       {
        "a": [
         "Kate has wrote three poems this year."
        ],
        "why": "После has — третья форма: *written*."
       },
       {
        "a": [
         "Kate have written three poems this year."
        ],
        "why": "*Kate* — она: *has*."
       }
      ],
      "other": "Нужно: Kate has written three poems this year."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Период ещё идёт?",
   "say": "Разложи слова: период ещё не закончился или уже прошёл?",
   "hint": "today, this…, so far — ещё идёт. yesterday, last…, ago, год в прошлом — уже прошёл.",
   "items": [
    {
     "cols": [
      "Ещё идёт (Present Perfect)",
      "Уже прошёл"
     ],
     "why": "С Present Perfect — периоды, которые ещё не закончились: today, this week, this year, so far.",
     "cards": [
      {
       "t": "today",
       "c": 0,
       "why": "Сегодня ещё не закончилось."
      },
      {
       "t": "this week",
       "c": 0,
       "why": "Эта неделя ещё идёт."
      },
      {
       "t": "so far",
       "c": 0,
       "why": "so far — «пока что, на сегодня»: период ещё идёт."
      },
      {
       "t": "this year",
       "c": 0,
       "why": "Этот год ещё идёт."
      },
      {
       "t": "yesterday",
       "c": 1,
       "why": "Вчера уже прошло."
      },
      {
       "t": "last week",
       "c": 1,
       "why": "Прошлая неделя закончилась."
      },
      {
       "t": "in 2020",
       "c": 1,
       "why": "2020 год давно прошёл."
      },
      {
       "t": "two days ago",
       "c": 1,
       "why": "ago — «тому назад»: время уже прошло."
      }
     ],
     "retry": {
      "cols": [
       "Ещё идёт (Present Perfect)",
       "Уже прошёл"
      ],
      "why": "С Present Perfect — периоды, которые ещё не закончились: this month, this term, this season, today.",
      "cards": [
       {
        "t": "this month",
        "c": 0,
        "why": "Этот месяц ещё идёт."
       },
       {
        "t": "this term",
        "c": 0,
        "why": "Эта четверть ещё идёт."
       },
       {
        "t": "this season",
        "c": 0,
        "why": "Этот сезон ещё идёт."
       },
       {
        "t": "today",
        "c": 0,
        "why": "Сегодня ещё не закончилось."
       },
       {
        "t": "last night",
        "c": 1,
        "why": "Прошлая ночь уже прошла."
       },
       {
        "t": "an hour ago",
        "c": 1,
        "why": "ago — время уже прошло."
       },
       {
        "t": "last summer",
        "c": 1,
        "why": "Прошлое лето закончилось."
       },
       {
        "t": "in 2019",
        "c": 1,
        "why": "2019 год давно прошёл."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Проверь: have или has, V3 или V2, и нужен ли вообще Present Perfect (период ещё идёт?).",
   "items": [
    {
     "s": "I have drank two glasses of milk today.",
     "bad": 2,
     "fix": [
      "drunk"
     ],
     "why": "После have — третья форма: drink — drank — *drunk*.",
     "wrong": [
      {
       "a": [
        "drinked",
        "drink"
       ],
       "why": "drink — неправильный глагол: *drunk*."
      }
     ],
     "pick": {
      "1": "*have* с I — верно. Ошибка в форме глагола.",
      "7": "*today* — день ещё идёт, Present Perfect здесь на месте."
     },
     "retry": {
      "s": "Tom has ate three burgers this week!",
      "bad": 2,
      "fix": [
       "eaten"
      ],
      "why": "После has — третья форма: eat — ate — *eaten*.",
      "wrong": [
       {
        "a": [
         "eated",
         "eat"
        ],
        "why": "eat — неправильный глагол: *eaten*."
       }
      ],
      "pick": {
       "1": "*has* с Tom — верно. Ошибка в форме глагола."
      }
     }
    },
    {
     "s": "So far we visit three castles in Scotland.",
     "bad": 3,
     "fix": [
      "have visited"
     ],
     "why": "*So far* — период ещё идёт: нужен Present Perfect, *have visited*.",
     "wrong": [
      {
       "a": [
        "visited"
       ],
       "why": "Нужен Present Perfect: *have visited*."
      },
      {
       "a": [
        "has visited"
       ],
       "why": "С *we* — *have*."
      }
     ],
     "pick": {
      "0": "*So far* стоит правильно. Ошибка в форме глагола."
     },
     "retry": {
      "s": "This week my sister call me five times.",
      "bad": 4,
      "fix": [
       "has called",
       "has phoned"
      ],
      "why": "*This week* — неделя ещё идёт, считаем звонки: *has called*.",
      "wrong": [
       {
        "a": [
         "called",
         "calls"
        ],
        "why": "Нужен Present Perfect: *has called*."
       },
       {
        "a": [
         "have called"
        ],
        "why": "*my sister* — она: *has*."
       }
      ],
      "pick": {
       "7": "*five times* — на месте: считаем, сколько раз. Ошибка в глаголе."
      }
     }
    },
    {
     "s": "Lucy have sent me ten messages today!",
     "bad": 1,
     "fix": [
      "has"
     ],
     "why": "*Lucy* — она: *has sent*.",
     "wrong": [
      {
       "a": [
        "had",
        "is"
       ],
       "why": "Нужен Present Perfect: *has sent*."
      }
     ],
     "pick": {
      "2": "*sent* — верная V3. Ошибка в слове перед ней."
     },
     "retry": {
      "s": "My parents has bought three new plants this week.",
      "bad": 2,
      "fix": [
       "have"
      ],
      "why": "*My parents* — они: *have bought*.",
      "wrong": [
       {
        "a": [
         "had",
         "are"
        ],
        "why": "Нужен Present Perfect: *have bought*."
       }
      ],
      "pick": {
       "3": "*bought* — верная V3. Ошибка в слове перед ней."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно составлено?",
   "say": "Реши, правильно ли составлено каждое предложение.",
   "hint": "Present Perfect — с today, this week, so far и когда время не названо. С yesterday, last night — нельзя.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "I've written two emails so far.",
       "ok": true,
       "why": "Верно: *so far* — период ещё идёт, *have written*.",
       "brief": "so far — Present Perfect."
      },
      {
       "s": "Mum has made pancakes three times this week.",
       "ok": true,
       "why": "Верно: неделя ещё идёт, считаем, сколько раз.",
       "brief": "this week — Present Perfect."
      },
      {
       "s": "We have watched a great film last night.",
       "ok": false,
       "why": "*last night* — время уже прошло, с ним Present Perfect не ставят. Правильно: *We watched a great film last night*.",
       "brief": "last night — уже прошло."
      },
      {
       "s": "Dan has scored twice in today's match.",
       "ok": true,
       "why": "Верно: сегодняшний день ещё идёт, считаем голы.",
       "brief": "today's — Present Perfect."
      },
      {
       "s": "She have tried on six dresses this morning.",
       "ok": false,
       "why": "*She* — она: *has tried on*.",
       "brief": "she — has."
      }
     ],
     "why": "Present Perfect — с периодом, который ещё идёт (so far, this week, today). С last night — нельзя.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "My dad has drunk four coffees today.",
        "ok": true,
        "why": "Верно: *today* — день ещё идёт, *has drunk*.",
        "brief": "today — Present Perfect."
       },
       {
        "s": "I've seen 'Little Women' twice this year.",
        "ok": true,
        "why": "Верно: год ещё идёт, считаем, сколько раз.",
        "brief": "this year — Present Perfect."
       },
       {
        "s": "Kate has phoned me yesterday.",
        "ok": false,
        "why": "*yesterday* уже прошёл, с ним Present Perfect не ставят. Правильно: *Kate phoned me yesterday*.",
        "brief": "yesterday — уже прошёл."
       },
       {
        "s": "So far we has collected 100 stickers.",
        "ok": false,
        "why": "С *we* — *have collected*.",
        "brief": "we — have."
       },
       {
        "s": "Have you had breakfast today?",
        "ok": true,
        "why": "Верно: *today* — день ещё идёт.",
        "brief": "today — Present Perfect."
       }
      ],
      "why": "Present Perfect — с периодом, который ещё идёт (today, this year, so far). С yesterday — нельзя."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Кто + have / has + V3 + что + сколько раз / период (today, this week, so far).",
   "items": [
    {
     "ru": "Сегодня я выпил три стакана воды.",
     "words": [
      "I",
      "have",
      "drunk",
      "three",
      "glasses",
      "of",
      "water",
      "today"
     ],
     "answer": "I have drunk three glasses of water today.",
     "why": "*today* — день ещё идёт: *I have drunk*.",
     "extra": [
      "drank"
     ],
     "extraWhy": {
      "drank": "*drank* — вторая форма. После have — *drunk*."
     },
     "alt": [
      "Today I have drunk three glasses of water."
     ],
     "other": "Начни с I have + V3, в конце today.",
     "retry": {
      "ru": "На этой неделе мама звонила мне пять раз.",
      "words": [
       "Mum",
       "has",
       "phoned",
       "me",
       "five",
       "times",
       "this",
       "week"
      ],
      "answer": "Mum has phoned me five times this week.",
      "why": "*this week* — неделя ещё идёт: *Mum has phoned*.",
      "extra": [
       "have"
      ],
      "extraWhy": {
       "have": "*Mum* — она: нужно *has*."
      },
      "alt": [
       "This week Mum has phoned me five times."
      ],
      "other": "Начни с Mum has + V3, потом me five times this week."
     }
    },
    {
     "ru": "Пока что мы посетили два музея.",
     "words": [
      "So",
      "far",
      "we",
      "have",
      "visited",
      "two",
      "museums"
     ],
     "answer": "So far we have visited two museums.",
     "why": "*so far* — пока что: *we have visited*.",
     "extra": [
      "visit"
     ],
     "extraWhy": {
      "visit": "После have — третья форма: *visited*."
     },
     "alt": [
      "We have visited two museums so far."
     ],
     "other": "Начни с So far we have + V3.",
     "retry": {
      "ru": "В этом сезоне наша команда выиграла три матча.",
      "words": [
       "Our",
       "team",
       "has",
       "won",
       "three",
       "matches",
       "this",
       "season"
      ],
      "answer": "Our team has won three matches this season.",
      "why": "*this season* — сезон ещё идёт: *Our team has won*.",
      "extra": [
       "have"
      ],
      "extraWhy": {
       "have": "*Our team* — она (it): нужно *has*."
      },
      "alt": [
       "This season our team has won three matches."
      ],
      "other": "Начни с Our team has + V3."
     }
    }
   ]
  }
 ]
};
