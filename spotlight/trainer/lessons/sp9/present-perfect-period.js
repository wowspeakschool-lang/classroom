/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-present-perfect-period",
 "grade": 9,
 "group": "10+",
 "module": "Module 1 · Celebrations",
 "topic": "Present Perfect",
 "title": "Present Perfect: today, this week, so far — и сколько раз",
 "memo": {
  "rule": "Если период *ещё не закончился* (today, this week, this month, so far), то, что в нём уже случилось, — в Present Perfect. Часто при этом важно *сколько*: сколько раз, сколько штук.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{g:Период ещё идёт}\ntoday, this week, this month",
     "I{b:'ve had} three cups of hot chocolate {g:today}.\nЯ сегодня выпил три чашки какао."
    ],
    [
     "{o:Сколько раз,\nсколько штук}",
     "She{b:'s been} to the gym {o:seven times} {g:this week}.\nНа этой неделе она была в спортзале семь раз."
    ],
    [
     "{g:so far}\nпока что, на этот момент",
     "{g:So far} we{b:'ve sold} {o:200} tickets.\nПока что мы продали 200 билетов."
    ]
   ]
  },
  "tables": [
   {
    "title": "Период закончился — уже Past Simple",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:Ещё идёт}",
      "I{b:'ve seen} Tom twice {g:this week}.\nНа этой неделе я видел Тома дважды."
     ],
     [
      "{r:Уже закончился}\nyesterday, last week",
      "I {r:saw} Tom twice {r:last week}.\nНа прошлой неделе я видел Тома дважды."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I've seen him twice last week.",
    "good": "I saw him twice last week.",
    "why": "last week уже закончилась — Present Perfect нельзя."
   },
   {
    "bad": "So far we sell 50 tickets.",
    "good": "So far we've sold 50 tickets.",
    "why": "so far — «пока что, до этого момента»: *have sold*."
   },
   {
    "bad": "She has wrote ten cards today.",
    "good": "She has written ten cards today.",
    "why": "После has — третья форма: *written*."
   }
  ],
  "remember": "Период ещё идёт ({g:today, this week, so far}) + сколько ({o:three times, ten cards}) → {b:have / has + V3}.",
  "note": "this morning — тоже период: пока утро не кончилось, говорим I've had two coffees this morning. once — один раз, twice — два раза, three times — три раза.",
  "examples": [
   {
    "en": "I've had three cups of hot chocolate today!",
    "ru": "Я сегодня выпил три чашки какао!"
   },
   {
    "en": "We've watched the parade video five times this week.",
    "ru": "На этой неделе мы смотрели видео с парада пять раз."
   },
   {
    "en": "So far Mum has baked four cakes for the party.",
    "ru": "Пока что мама испекла к празднику четыре торта."
   },
   {
    "en": "How many invitations have you sent this week?",
    "ru": "Сколько приглашений ты отправил на этой неделе?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Период ещё идёт (today, this week, so far) и важно, сколько, — have / has + V3.",
   "items": [
    {
     "q": "I ___ three cups of hot chocolate today — no more, please!",
     "opts": [
      {
       "t": "have drunk",
       "ok": true,
       "why": "День ещё идёт, важно, сколько уже выпил: *have drunk*. drink → drank → drunk."
      },
      {
       "t": "have drank",
       "why": "*drank* — вторая форма. После have нужна третья: *drunk*."
      },
      {
       "t": "am drinking",
       "why": "«Пью прямо сейчас» — не то. Важно, сколько уже выпито за сегодня: *have drunk*."
      }
     ],
     "retry": {
      "q": "Lucy ___ two concerts this month. She's a busy singer!",
      "opts": [
       {
        "t": "has given",
        "ok": true,
        "why": "Месяц ещё идёт, важно, сколько: *has given*. give → gave → given."
       },
       {
        "t": "has gave",
        "why": "*gave* — вторая форма. После has нужна третья: *given*."
       },
       {
        "t": "is giving",
        "why": "«Даёт прямо сейчас» — не то. Важно, сколько концертов уже было в этом месяце: *has given*."
       }
      ]
     }
    },
    {
     "q": "День ещё не кончился. Как сказать, что ты уже три раза звонил бабушке?",
     "opts": [
      {
       "t": "I've phoned Gran three times today.",
       "ok": true,
       "why": "today — день ещё идёт, сколько раз — три: *I've phoned*."
      },
      {
       "t": "I phone Gran three times today.",
       "why": "*I phone* — Present Simple, «звоню обычно». А здесь — сколько раз уже за сегодня: *I've phoned*."
      },
      {
       "t": "I've phoned Gran three times yesterday.",
       "why": "yesterday — вчера уже закончилось, и с ним Present Perfect нельзя. Нужно *today*."
      }
     ],
     "retry": {
      "q": "Неделя ещё идёт. Как сказать, что вы уже пять раз ходили на каток?",
      "opts": [
       {
        "t": "We've been to the ice rink five times this week.",
        "ok": true,
        "why": "this week — неделя ещё идёт, сколько раз — пять: *We've been*."
       },
       {
        "t": "We go to the ice rink five times this week.",
        "why": "*We go* — Present Simple, «ходим обычно». А здесь — сколько раз уже за эту неделю: *We've been*."
       },
       {
        "t": "We've been to the ice rink five times last week.",
        "why": "last week — прошлая неделя закончилась, и с ней Present Perfect нельзя. Нужно *this week*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Ещё идёт или уже закончился?",
   "say": "Разложи слова о времени.",
   "hint": "today, this week, this month, so far — период ещё идёт. yesterday, last…, ago, in 2020 — уже закончился.",
   "items": [
    {
     "cols": [
      "*Present Perfect* — период ещё идёт",
      "*Past Simple* — период закончился"
     ],
     "cards": [
      {
       "t": "today",
       "c": 0,
       "why": "Сегодня ещё не закончилось — Present Perfect."
      },
      {
       "t": "this week",
       "c": 0,
       "why": "Эта неделя ещё идёт — Present Perfect."
      },
      {
       "t": "so far",
       "c": 0,
       "why": "«Пока что» — до этого момента, и дальше может продолжиться — Present Perfect."
      },
      {
       "t": "this month",
       "c": 0,
       "why": "Этот месяц ещё идёт — Present Perfect."
      },
      {
       "t": "yesterday",
       "c": 1,
       "why": "Вчера уже закончилось — Past Simple."
      },
      {
       "t": "last week",
       "c": 1,
       "why": "Прошлая неделя закончилась — Past Simple."
      },
      {
       "t": "in 2020",
       "c": 1,
       "why": "2020 год давно закончился — Past Simple."
      },
      {
       "t": "two days ago",
       "c": 1,
       "why": "ago — «назад», это прошлое — Past Simple."
      }
     ],
     "why": "today, this week, this month, so far — ещё идут. yesterday, last week, in 2020, ago — уже закончились.",
     "retry": {
      "cols": [
       "*Present Perfect* — период ещё идёт",
       "*Past Simple* — период закончился"
      ],
      "cards": [
       {
        "t": "this morning (утро ещё идёт)",
        "c": 0,
        "why": "Утро ещё не закончилось — Present Perfect."
       },
       {
        "t": "this term",
        "c": 0,
        "why": "Эта четверть ещё идёт — Present Perfect."
       },
       {
        "t": "so far",
        "c": 0,
        "why": "«Пока что» — до этого момента — Present Perfect."
       },
       {
        "t": "today",
        "c": 0,
        "why": "Сегодня ещё не закончилось — Present Perfect."
       },
       {
        "t": "last night",
        "c": 1,
        "why": "Вчерашний вечер закончился — Past Simple."
       },
       {
        "t": "last summer",
        "c": 1,
        "why": "Прошлое лето закончилось — Past Simple."
       },
       {
        "t": "in 2019",
        "c": 1,
        "why": "2019 год давно закончился — Past Simple."
       },
       {
        "t": "a week ago",
        "c": 1,
        "why": "ago — «назад», это прошлое — Past Simple."
       }
      ],
      "why": "this morning, this term, so far, today — ещё идут. last night, last summer, in 2019, ago — уже закончились."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол из скобок в Present Perfect. Сокращения тоже засчитаем.",
   "hint": "Период ещё идёт + сколько → have / has + V3. Проверь третью форму по таблице.",
   "items": [
    {
     "q": "So far we ___ (sell) 200 tickets for the school concert.",
     "answers": [
      "have sold",
      "'ve sold"
     ],
     "why": "so far — «пока что», продажа ещё идёт: *have sold*. sell → sold → sold.",
     "wrong": [
      {
       "a": [
        "sold"
       ],
       "why": "Без have — это Past Simple. А so far — период ещё идёт: *have sold*."
      },
      {
       "a": [
        "have selled"
       ],
       "why": "sell — неправильный глагол: sell → sold → *sold*."
      },
      {
       "a": [
        "has sold"
       ],
       "why": "С we — *have*."
      }
     ],
     "other": "Нужно: have sold.",
     "retry": {
      "q": "So far I ___ (write) fifteen invitations.",
      "answers": [
       "have written",
       "'ve written"
      ],
      "why": "so far — «пока что», я ещё пишу: *have written*. write → wrote → written.",
      "wrong": [
       {
        "a": [
         "wrote"
        ],
        "why": "Без have — это Past Simple. А so far — период ещё идёт: *have written*."
       },
       {
        "a": [
         "have wrote"
        ],
        "why": "*wrote* — вторая форма. Нужна третья: *written*."
       },
       {
        "a": [
         "have writen"
        ],
        "why": "В written две t: *written*."
       }
      ],
      "other": "Нужно: have written."
     }
    },
    {
     "q": "Dad ___ (take) over 300 photos of the wedding today!",
     "answers": [
      "has taken",
      "'s taken"
     ],
     "why": "today — день ещё идёт, важно, сколько: *has taken*. take → took → taken.",
     "wrong": [
      {
       "a": [
        "has took"
       ],
       "why": "*took* — вторая форма. После has нужна третья: *taken*."
      },
      {
       "a": [
        "took"
       ],
       "why": "Это Past Simple. А день ещё идёт: *has taken*."
      },
      {
       "a": [
        "have taken"
       ],
       "why": "Dad — он (he) → *has*."
      }
     ],
     "other": "Нужно: has taken.",
     "retry": {
      "q": "Our dog ___ (eat) four sausages at the barbecue today!",
      "answers": [
       "has eaten",
       "'s eaten"
      ],
      "why": "today — день ещё идёт, важно, сколько: *has eaten*. eat → ate → eaten.",
      "wrong": [
       {
        "a": [
         "has ate"
        ],
        "why": "*ate* — вторая форма. После has нужна третья: *eaten*."
       },
       {
        "a": [
         "ate"
        ],
        "why": "Это Past Simple. А день ещё идёт: *has eaten*."
       },
       {
        "a": [
         "have eaten"
        ],
        "why": "dog — он один (it) → *has*."
       }
      ],
      "other": "Нужно: has eaten."
     }
    },
    {
     "q": "Gran ___ (ring) me three times this week.",
     "answers": [
      "has rung",
      "'s rung"
     ],
     "why": "this week — неделя ещё идёт, важно, сколько раз: *has rung*. ring → rang → rung.",
     "wrong": [
      {
       "a": [
        "has rang"
       ],
       "why": "*rang* — вторая форма. После has нужна третья: *rung*."
      },
      {
       "a": [
        "has ringed"
       ],
       "why": "ring — неправильный глагол: ring → rang → *rung*."
      },
      {
       "a": [
        "rang"
       ],
       "why": "Это Past Simple. А неделя ещё идёт: *has rung*."
      }
     ],
     "other": "Нужно: has rung.",
     "retry": {
      "q": "My sister ___ (see) that film four times this month!",
      "answers": [
       "has seen",
       "'s seen"
      ],
      "why": "this month — месяц ещё идёт, важно, сколько раз: *has seen*. see → saw → seen.",
      "wrong": [
       {
        "a": [
         "has saw"
        ],
        "why": "*saw* — вторая форма. После has нужна третья: *seen*."
       },
       {
        "a": [
         "saw"
        ],
        "why": "Это Past Simple. А месяц ещё идёт: *has seen*."
       },
       {
        "a": [
         "have seen"
        ],
        "why": "sister — она (she) → *has*."
       }
      ],
      "other": "Нужно: has seen."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Что это значит?",
   "hint": "Present Perfect с today, this week, so far: период ещё идёт, и важно, сколько уже набралось.",
   "items": [
    {
     "q": "Прочитай предложение. Верно ли то, что сказано после стрелки?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "«I've had two cups of coffee today.» → День ещё не закончился.",
       "ok": true,
       "why": "today + Present Perfect — день ещё идёт.",
       "brief": "Да, день ещё идёт."
      },
      {
       "s": "«She's phoned me five times this week.» → Неделя уже прошла.",
       "ok": false,
       "why": "this week + Present Perfect — неделя *ещё идёт*.",
       "brief": "Нет — неделя ещё идёт."
      },
      {
       "s": "«So far we've sold 50 tickets.» → Продажа билетов может продолжиться.",
       "ok": true,
       "why": "so far — «пока что»: дальше может быть больше.",
       "brief": "Да, может продолжиться."
      },
      {
       "s": "«He has been to the gym seven times this week.» → Важно, сколько раз.",
       "ok": true,
       "why": "seven times — главное здесь количество.",
       "brief": "Да, важно количество."
      },
      {
       "s": "«We've visited Gran three times this month.» → Месяц уже закончился.",
       "ok": false,
       "why": "this month + Present Perfect — месяц *ещё идёт*.",
       "brief": "Нет — месяц ещё идёт."
      }
     ],
     "why": "Present Perfect с today, this week, this month, so far — период ещё не закончился; часто важно, сколько.",
     "retry": {
      "q": "Прочитай предложение. Верно ли то, что сказано после стрелки?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "«I've eaten three pancakes this morning.» → Утро ещё не закончилось.",
        "ok": true,
        "why": "this morning + Present Perfect — утро ещё идёт.",
        "brief": "Да, утро ещё идёт."
       },
       {
        "s": "«Tom has scored two goals so far.» → Матч уже закончился.",
        "ok": false,
        "why": "so far — «пока что»: матч *ещё идёт*, голов может стать больше.",
        "brief": "Нет — матч ещё идёт."
       },
       {
        "s": "«We've made ten lanterns today.» → Важно, сколько фонариков.",
        "ok": true,
        "why": "ten lanterns — главное здесь количество.",
        "brief": "Да, важно количество."
       },
       {
        "s": "«Mum has called twice today.» → Сегодня мама больше позвонить не может.",
        "ok": false,
        "why": "День ещё идёт — мама может позвонить и ещё раз.",
        "brief": "Нет — день ещё идёт."
       },
       {
        "s": "«She has read four books this month.» → Месяц ещё идёт.",
        "ok": true,
        "why": "this month + Present Perfect — месяц ещё не закончился.",
        "brief": "Да, месяц ещё идёт."
       }
      ],
      "why": "Present Perfect с today, this morning, this month, so far — период ещё не закончился; часто важно, сколько."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "На ярмарке",
   "hint": "Период ещё идёт (today, so far, this afternoon) → have / has + V3.",
   "items": [
    {
     "names": [
      "Mum",
      "Leo"
     ],
     "scene": "Лео с мамой на праздничной ярмарке.",
     "lines": [
      {
       "who": 0,
       "t": "Are you having fun, Leo?"
      },
      {
       "who": 1,
       "t": "Yes! I ___ on five rides today!",
       "opts": [
        {
         "t": "'ve been",
         "ok": true,
         "why": "today — день ещё идёт, сколько — пять: *I've been* on five rides."
        },
        {
         "t": "go",
         "why": "*I go* — Present Simple, «хожу обычно». А здесь — сколько уже за сегодня: *I've been*."
        },
        {
         "t": "'ve be",
         "why": "Третья форма от be — *been*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Five! And how much candyfloss have you eaten?"
      },
      {
       "who": 1,
       "t": "Only a little... I ___ two bags so far.",
       "opts": [
        {
         "t": "'ve had",
         "ok": true,
         "why": "so far — «пока что»: *I've had* two bags."
        },
        {
         "t": "'ve have",
         "why": "После have — третья форма: have → had → *had*."
        },
        {
         "t": "has had",
         "why": "С I — *have*: *I've had*."
        }
       ]
      },
      {
       "who": 0,
       "t": "That's enough sugar! Look, Dad ___ lots of photos of us this afternoon.",
       "opts": [
        {
         "t": "has taken",
         "ok": true,
         "why": "this afternoon — день ещё идёт: *has taken*. take → took → taken."
        },
        {
         "t": "has took",
         "why": "*took* — вторая форма. Нужна третья: *taken*."
        },
        {
         "t": "have taken",
         "why": "Dad — он (he) → *has*."
        }
       ]
      }
     ],
     "why": "I've been, I've had, Dad has taken — период ещё идёт (today, so far, this afternoon).",
     "retry": {
      "names": [
       "Grace",
       "Tom"
      ],
      "scene": "Грейс и Том на рождественской ярмарке покупают подарки.",
      "lines": [
       {
        "who": 0,
        "t": "How many presents ___ so far?",
        "opts": [
         {
          "t": "have you bought",
          "ok": true,
          "why": "so far — «пока что»: *have you bought*."
         },
         {
          "t": "do you buy",
          "why": "*do you buy* — Present Simple, «обычно». А спрашивают, сколько уже куплено: *have you bought*."
         },
         {
          "t": "have you buyed",
          "why": "buy — неправильный глагол: buy → bought → *bought*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I ___ six. Only Dad's present is left!",
        "opts": [
         {
          "t": "'ve bought",
          "ok": true,
          "why": "Купил шесть пока что: *I've bought*."
         },
         {
          "t": "'ve brought",
          "why": "*brought* — от bring («принёс»). Купил — buy → *bought*."
         },
         {
          "t": "'ve buy",
          "why": "После have — третья форма: *bought*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Well done! I ___ to this market three times this week, and I still need more!",
        "opts": [
         {
          "t": "'ve been",
          "ok": true,
          "why": "this week — неделя ещё идёт, сколько — три раза: *I've been*. be → was → been."
         },
         {
          "t": "'ve was",
          "why": "*was* — вторая форма от be. Нужна третья: *been*."
         },
         {
          "t": "has been",
          "why": "С I — *have*: *I've been*."
         }
        ]
       }
      ],
      "why": "have you bought, I've bought, I've been — период ещё идёт (so far, this week)."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Период ещё идёт",
   "hint": "today, this week, this month, so far — период ещё идёт. yesterday, last week — уже закончился.",
   "items": [
    {
     "task": "Нажми на слова, которые показывают, что период *ещё не закончился* (если выражение из двух слов — нажми на оба).",
     "text": "What a day! Today I've eaten three pieces of cake. Yesterday I ate only one. So far I've had two glasses of lemonade too.",
     "ok": [
      3,
      15,
      16
     ],
     "notes": {
      "10": "*Yesterday* — вчера уже закончилось, поэтому дальше Past Simple: ate.",
      "6": "*three* — это количество, а не время."
     },
     "why": "Today, So far — период ещё идёт, поэтому I've eaten, I've had. Yesterday — закончилось: I ate.",
     "retry": {
      "task": "Нажми на слова, которые показывают, что период *ещё не закончился* (если выражение из двух слов — нажми на оба).",
      "text": "I've been to two parties this week! Last week I stayed at home. So far I've danced at every party.",
      "ok": [
       5,
       6,
       13,
       14
      ],
      "notes": {
       "7": "*Last week* — прошлая неделя закончилась, поэтому дальше Past Simple: stayed.",
       "3": "*two* — это количество, а не время."
      },
      "why": "this week, So far — период ещё идёт, поэтому I've been, I've danced. Last week — закончилась: I stayed."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "have / has + третья форма: has — he / she / it, have — остальные.",
   "items": [
    {
     "s": "We have see the fireworks show twice this week.",
     "bad": 2,
     "fix": [
      "seen"
     ],
     "why": "После have — третья форма: see → saw → *seen*.",
     "wrong": [
      {
       "a": [
        "saw"
       ],
       "why": "*saw* — вторая форма. После have нужна третья: *seen*."
      },
      {
       "a": [
        "seed"
       ],
       "why": "see — неправильный глагол: see → saw → *seen*."
      }
     ],
     "pick": {
      "6": "*twice* — верно: «дважды»."
     },
     "retry": {
      "s": "I have ride on the big wheel three times today.",
      "bad": 2,
      "fix": [
       "ridden"
      ],
      "why": "После have — третья форма: ride → rode → *ridden*.",
      "wrong": [
       {
        "a": [
         "rode"
        ],
        "why": "*rode* — вторая форма. После have нужна третья: *ridden*."
       },
       {
        "a": [
         "rided",
         "riden"
        ],
        "why": "ride — неправильный глагол: ride → rode → *ridden* (две d)."
       }
      ],
      "pick": {
       "8": "*times* — верно: three times — «три раза»."
      }
     }
    },
    {
     "s": "My cousins has visited us four times this month.",
     "bad": 2,
     "fix": [
      "have"
     ],
     "why": "cousins — они (they) → *have*: My cousins *have* visited us.",
     "wrong": [
      {
       "a": [
        "had"
       ],
       "why": "*had* — прошедшее время. В Present Perfect с they — *have*."
      }
     ],
     "pick": {
      "3": "*visited* — верно: visit → +ed."
     },
     "retry": {
      "s": "Dad have cooked pancakes twice this week.",
      "bad": 1,
      "fix": [
       "has"
      ],
      "why": "Dad — он (he) → *has*: Dad *has* cooked pancakes.",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "*had* — прошедшее время. В Present Perfect с he — *has*."
       }
      ],
      "pick": {
       "2": "*cooked* — верно: cook → +ed."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Посчитай и скажи",
   "say": "Прочитай и напиши одно предложение в Present Perfect. Сокращения тоже засчитаем.",
   "hint": "Период ещё идёт + сколько раз / сколько штук → have / has + V3.",
   "items": [
    {
     "src": "Dad made pancakes on Monday and on Thursday. The week isn't over yet.",
     "task": "Present Perfect: Dad … pancakes twice this week.",
     "answers": [
      "Dad has made pancakes twice this week.",
      "Dad's made pancakes twice this week."
     ],
     "why": "Неделя ещё идёт, сколько раз — дважды: Dad *has made* pancakes twice this week.",
     "wrong": [
      {
       "a": [
        "Dad made pancakes twice this week."
       ],
       "why": "Это Past Simple. Нужен Present Perfect: *has made*."
      },
      {
       "a": [
        "Dad have made pancakes twice this week."
       ],
       "why": "Dad — он (he) → *has*."
      },
      {
       "a": [
        "Dad has maked pancakes twice this week."
       ],
       "why": "make — неправильный глагол: make → made → *made*."
      }
     ],
     "other": "Нужно: Dad has made pancakes twice this week.",
     "retry": {
      "src": "Anna watched the parade video on Monday, on Tuesday and today. It's Friday now.",
      "task": "Present Perfect: Anna … the parade video three times this week.",
      "answers": [
       "Anna has watched the parade video three times this week.",
       "Anna's watched the parade video three times this week."
      ],
      "why": "Неделя ещё идёт, сколько раз — три: Anna *has watched* the video three times this week.",
      "wrong": [
       {
        "a": [
         "Anna watched the parade video three times this week."
        ],
        "why": "Это Past Simple. Нужен Present Perfect: *has watched*."
       },
       {
        "a": [
         "Anna have watched the parade video three times this week."
        ],
        "why": "Anna — она (she) → *has*."
       }
      ],
      "other": "Нужно: Anna has watched the parade video three times this week."
     }
    },
    {
     "src": "I sent one invitation in the morning, two at lunch and two after school. The day isn't over.",
     "task": "Present Perfect: I … five invitations today.",
     "answers": [
      "I have sent five invitations today.",
      "I've sent five invitations today."
     ],
     "why": "День ещё идёт, сколько — пять: I *have sent* five invitations today.",
     "wrong": [
      {
       "a": [
        "I have sended five invitations today."
       ],
       "why": "send — неправильный глагол: send → sent → *sent*."
      },
      {
       "a": [
        "I has sent five invitations today."
       ],
       "why": "С I — *have*."
      },
      {
       "a": [
        "I sent five invitations today."
       ],
       "why": "Это Past Simple. Нужен Present Perfect: *have sent*."
      }
     ],
     "other": "Нужно: I have sent five invitations today.",
     "retry": {
      "src": "We sold 30 tickets on Monday and 40 on Tuesday. The sale isn't over.",
      "task": "Present Perfect: So far we … 70 tickets.",
      "answers": [
       "So far we have sold 70 tickets.",
       "So far we've sold 70 tickets.",
       "So far we have sold seventy tickets.",
       "So far we've sold seventy tickets."
      ],
      "why": "Продажа ещё идёт, сколько — 70: So far we *have sold* 70 tickets.",
      "wrong": [
       {
        "a": [
         "So far we have selled 70 tickets."
        ],
        "why": "sell — неправильный глагол: sell → sold → *sold*."
       },
       {
        "a": [
         "So far we sold 70 tickets."
        ],
        "why": "Это Past Simple. С so far нужен Present Perfect: *have sold*."
       },
       {
        "a": [
         "So far we has sold 70 tickets."
        ],
        "why": "С we — *have*."
       }
      ],
      "other": "Нужно: So far we have sold 70 tickets."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Акцент на количестве — в предложении есть «сколько»: seven times, three ice creams, fifty invitations.",
   "items": [
    {
     "q": "В трёх предложениях важно, сколько раз или сколько штук. В каком — нет?",
     "cards": [
      {
       "t": "I've just finished my speech.",
       "ok": true,
       "why": "Лишнее: здесь нет «сколько» — just говорит, что действие только что закончилось."
      },
      {
       "t": "I've seen this film seven times.",
       "why": "Подходит: seven times — сколько раз."
      },
      {
       "t": "She's eaten three ice creams today.",
       "why": "Подходит: three ice creams — сколько штук."
      },
      {
       "t": "We've sent fifty invitations so far.",
       "why": "Подходит: fifty invitations — сколько штук."
      }
     ],
     "why": "seven times, three ice creams, fifty invitations — количество. just finished — «только что», без количества.",
     "retry": {
      "q": "В трёх предложениях важно, сколько раз или сколько штук. В каком — нет?",
      "cards": [
       {
        "t": "We've just decorated the hall.",
        "ok": true,
        "why": "Лишнее: здесь нет «сколько» — just говорит, что действие только что закончилось."
       },
       {
        "t": "Mum has made four cakes this week.",
        "why": "Подходит: four cakes — сколько штук."
       },
       {
        "t": "I've phoned Gran twice today.",
        "why": "Подходит: twice — сколько раз."
       },
       {
        "t": "They've won three cups this year.",
        "why": "Подходит: three cups — сколько штук."
       }
      ],
      "why": "four cakes, twice, three cups — количество. just decorated — «только что», без количества."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Кто + have / has + V3 + сколько + период (today, this week). so far можно поставить в начало или в конец.",
   "items": [
    {
     "ru": "На этой неделе я был в бассейне четыре раза.",
     "words": [
      "I've",
      "been",
      "to",
      "the",
      "pool",
      "four",
      "times",
      "this",
      "week."
     ],
     "extra": [
      "last"
     ],
     "answer": "I've been to the pool four times this week.",
     "alt": [
      "This week I've been to the pool four times."
     ],
     "why": "Неделя ещё идёт: I*'ve been* to the pool four times this week.",
     "extraWhy": {
      "last": "*last week* — прошлая неделя, она закончилась, с ней Present Perfect нельзя. Нужно *this week*."
     },
     "other": "Начни с I've been …",
     "retry": {
      "ru": "Сегодня я выпил три стакана лимонада.",
      "words": [
       "I've",
       "had",
       "three",
       "glasses",
       "of",
       "lemonade",
       "today."
      ],
      "extra": [
       "yesterday"
      ],
      "answer": "I've had three glasses of lemonade today.",
      "alt": [
       "Today I've had three glasses of lemonade."
      ],
      "why": "День ещё идёт: I*'ve had* three glasses of lemonade today.",
      "extraWhy": {
       "yesterday": "*yesterday* — вчера уже закончилось, с ним Present Perfect нельзя. Нужно *today*."
      },
      "other": "Начни с I've had …"
     }
    },
    {
     "ru": "Пока что мы продали сто билетов.",
     "words": [
      "So",
      "far",
      "we've",
      "sold",
      "a",
      "hundred",
      "tickets."
     ],
     "extra": [
      "sell"
     ],
     "answer": "So far we've sold a hundred tickets.",
     "alt": [
      "We've sold a hundred tickets so far."
     ],
     "why": "so far — «пока что»: we*'ve sold* a hundred tickets.",
     "extraWhy": {
      "sell": "После we've нужна третья форма: *sold*."
     },
     "other": "Начни с So far …",
     "retry": {
      "ru": "Пока что я написал десять открыток.",
      "words": [
       "So",
       "far",
       "I've",
       "written",
       "ten",
       "cards."
      ],
      "extra": [
       "wrote"
      ],
      "answer": "So far I've written ten cards.",
      "alt": [
       "I've written ten cards so far."
      ],
      "why": "so far — «пока что»: I*'ve written* ten cards.",
      "extraWhy": {
       "wrote": "*wrote* — вторая форма. После I've нужна третья: *written*."
      },
      "other": "Начни с So far …"
     }
    }
   ]
  }
 ]
};
