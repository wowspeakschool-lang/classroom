/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-conditionals-more",
 "grade": 10,
 "group": "10+",
 "module": "Module 6 · Food & Health",
 "topic": "Conditionals (Type 1)",
 "title": "Conditionals: when, unless, If you feel ill, stay in bed!",
 "memo": {
  "rule": "Условные 0 и 1 типа: вместо *if* можно сказать *when* (если так бывает всегда), *unless* = «если не», а во второй части — не только will, но и совет, can, may, must.",
  "table": {
   "head": [
    "",
    "Значит",
    "Пример"
   ],
   "rows": [
    [
     "{b:when}",
     "= if, когда так бывает *всегда*",
     "{b:When} you heat ice, it melts.\nКогда лёд нагревают, он тает."
    ],
    [
     "{b:unless}",
     "= {r:if … not}\n«если не»",
     "{b:Unless} you hurry, you'll miss the bus.\nЕсли не поторопишься, опоздаешь на автобус."
    ]
   ]
  },
  "tables": [
   {
    "title": "Во второй части — не только will",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "будущее:\n{p:will}",
      "If it rains, we {p:will stay} at home.\nЕсли пойдёт дождь, мы останемся дома."
     ],
     [
      "совет, просьба:\nпросто глагол",
      "If you feel ill, {p:stay} in bed.\nЕсли плохо себя чувствуешь, лежи в постели."
     ],
     [
      "можно:\n{p:can, may}",
      "If you finish your soup, you {p:can have} dessert.\nЕсли доешь суп, можешь взять десерт."
     ],
     [
      "нужно:\n{p:must}",
      "If you have a temperature, you {p:must see} a doctor.\nЕсли у тебя температура, нужно пойти к врачу."
     ]
    ]
   },
   {
    "title": "Где запятая",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:if-часть первая}\n→ запятая",
      "If you're tired{o:,} go to bed.\nЕсли устал, ложись спать."
     ],
     [
      "{r:if-часть вторая}\n→ без запятой",
      "Go to bed if you're tired.\nЛожись спать, если устал."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Unless you don't hurry, you'll be late.",
    "good": "Unless you hurry, you'll be late.",
    "why": "*unless* уже значит «если не» — второе not не нужно."
   },
   {
    "bad": "If you feel ill, you must to stay at home.",
    "good": "If you feel ill, you must stay at home.",
    "why": "После *can, may, must* — глагол без to."
   },
   {
    "bad": "If you will see Kate, tell her.",
    "good": "If you see Kate, tell her.",
    "why": "В части с *if / unless* о будущем — Present Simple, без will."
   }
  ],
  "remember": "{b:unless} = if … not — поэтому после unless глагол *без not*. Часть с *if / when / unless* стоит первой — после неё *запятая*.",
  "note": "*when* вместо *if* — только если так бывает всегда. Об одном событии в будущем *when* значит «когда (точно случится)»: When I see Tom, I'll tell him. — я точно его увижу.",
  "examples": [
   {
    "en": "When you eat too much sugar, your teeth go bad.",
    "ru": "Когда ешь слишком много сахара, портятся зубы."
   },
   {
    "en": "Unless you take your medicine, you won't get better.",
    "ru": "Если не примешь лекарство, не поправишься."
   },
   {
    "en": "If you have a sore throat, drink some warm tea.",
    "ru": "Если болит горло, выпей тёплого чаю."
   },
   {
    "en": "You can have some ice cream if you finish your vegetables.",
    "ru": "Можешь съесть мороженое, если доешь овощи."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "if, unless или when?",
   "hint": "unless = if … not. Подставь «если не» — если получилось логично, нужен unless.",
   "items": [
    {
     "q": "___ you wear a hat, you'll catch a cold. It's freezing outside!",
     "opts": [
      {
       "t": "Unless",
       "ok": true,
       "why": "Без шапки простудишься: «если *не* наденешь шапку» — *Unless*."
      },
      {
       "t": "If",
       "why": "«Если наденешь шапку, простудишься» — нелогично. Нужно «если не наденешь»: *Unless*."
      },
      {
       "t": "When",
       "why": "*When* — «когда наденешь шапку, простудишься» — тоже нелогично. Нужно «если не»: *Unless*."
      }
     ],
     "retry": {
      "q": "___ you drink some water, you'll get a headache. You've been running for an hour!",
      "opts": [
       {
        "t": "Unless",
        "ok": true,
        "why": "Голова заболит, «если *не* попьёшь» — *Unless*."
       },
       {
        "t": "If",
        "why": "«Если попьёшь воды, заболит голова» — нелогично. Нужно «если не попьёшь»: *Unless*."
       },
       {
        "t": "When",
        "why": "«Когда попьёшь воды, заболит голова» — нелогично. Нужно «если не»: *Unless*."
       }
      ]
     }
    },
    {
     "q": "___ you eat less junk food, you won't lose weight.",
     "opts": [
      {
       "t": "Unless",
       "ok": true,
       "why": "Не похудеешь, «если *не* будешь есть меньше фастфуда» — *Unless*."
      },
      {
       "t": "If",
       "why": "«Если будешь есть меньше фастфуда, не похудеешь» — нелогично. Нужно *Unless*."
      },
      {
       "t": "When",
       "why": "*When* — «когда»: так говорят о том, что бывает всегда или точно случится. Здесь условие «если не»: *Unless*."
      }
     ],
     "retry": {
      "q": "___ you go to bed earlier, you'll feel tired all day.",
      "opts": [
       {
        "t": "Unless",
        "ok": true,
        "why": "Будешь уставшим весь день, «если *не* ляжешь раньше» — *Unless*."
       },
       {
        "t": "If",
        "why": "«Если ляжешь раньше, будешь уставшим» — нелогично. Нужно «если не ляжешь»: *Unless*."
       },
       {
        "t": "When",
        "why": "«Когда ляжешь раньше, будешь уставшим» — нелогично. Нужно «если не»: *Unless*."
       }
      ]
     }
    },
    {
     "q": "___ you heat chocolate, it melts. That's why we keep it in the fridge.",
     "opts": [
      {
       "t": "When",
       "ok": true,
       "why": "Так бывает *всегда* — это факт. Вместо if здесь можно сказать *When*."
      },
      {
       "t": "Unless",
       "why": "*Unless* — «если не»: «если не нагреть, шоколад тает» — нелогично. Нужно *When* (= if)."
      },
      {
       "t": "Will",
       "why": "*Will* не начинает условие. Это факт, который бывает всегда: *When* (= if) you heat chocolate…"
      }
     ],
     "retry": {
      "q": "___ you don't sleep enough, you feel tired and grumpy.",
      "opts": [
       {
        "t": "When",
        "ok": true,
        "why": "Так бывает *всегда* — общая истина. Вместо if можно *When*."
       },
       {
        "t": "Unless",
        "why": "В предложении уже есть *don't*. *Unless* + don't = «если не не спишь» — путаница. Нужно *When* (= if)."
       },
       {
        "t": "Will",
        "why": "*Will* не начинает условие. Это общая истина: *When* (= if) you don't sleep enough…"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где нужна запятая?",
   "hint": "Запятая нужна, только когда часть с if / when / unless стоит *первой*. Ставится она в конце этой части — перед второй.",
   "items": [
    {
     "task": "Нажми на слова, после которых нужна запятая. В тексте её пропустили.",
     "text": "If Nick feels worse tomorrow he will stay at home. He won't go to school unless his temperature goes down. When you have a cold you need a lot of sleep. If you see Nick tell him to get well soon. Call me if you need anything.",
     "ok": [
      4,
      24,
      34
     ],
     "notes": {
      "4": "Верно: If Nick feels worse tomorrow*,* he will stay… — if-часть впереди.",
      "24": "Верно: When you have a cold*,* you need… — when-часть впереди.",
      "34": "Верно: If you see Nick*,* tell him… — if-часть впереди.",
      "1": "Запятая после Nick не нужна: часть с if ещё не закончилась — If Nick feels worse tomorrow*,*…",
      "14": "Часть с *unless* стоит второй — перед ней запятая не нужна.",
      "42": "Часть с *if* стоит второй — Call me if… без запятой.",
      "9": "Здесь конец предложения — точка уже стоит."
     },
     "why": "Запятая стоит после части с *if / when / unless*, если эта часть *впереди*: …tomorrow*,* he will… / …a cold*,* you need… / …see Nick*,* tell him… Если она *вторая* (…school unless…, Call me if…) — запятой нет.",
     "retry": {
      "task": "Нажми на слова, после которых нужна запятая. В тексте её пропустили.",
      "text": "If Emma's ankle still hurts tomorrow she will see a doctor. She can't play tennis unless it gets better. When you hurt your ankle you need to rest. If you see Emma give her my best wishes. Ask me if you need help.",
      "ok": [
       5,
       23,
       31
      ],
      "notes": {
       "5": "Верно: If Emma's ankle still hurts tomorrow*,* she will… — if-часть впереди.",
       "23": "Верно: When you hurt your ankle*,* you need… — when-часть впереди.",
       "31": "Верно: If you see Emma*,* give her… — if-часть впереди.",
       "2": "Запятая после ankle не нужна: часть с if ещё не закончилась — If Emma's ankle still hurts tomorrow*,*…",
       "14": "Часть с *unless* стоит второй — перед ней запятая не нужна.",
       "38": "Часть с *if* стоит второй — Ask me if… без запятой.",
       "10": "Здесь конец предложения — точка уже стоит."
      },
      "why": "Запятая стоит после части с *if / when / unless*, если эта часть *впереди*: …tomorrow*,* she will… / …your ankle*,* you need… / …see Emma*,* give her… Если она *вторая* (…tennis unless…, Ask me if…) — запятой нет."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Совет, можно или нужно?",
   "hint": "Подбери логичный конец. Во второй части — совет (просто глагол), *can / may* (можно) или *must* (нужно).",
   "items": [
    {
     "pairs": [
      {
       "l": "If your tooth hurts,",
       "r": "go to the dentist.",
       "why": "Болит зуб — иди к стоматологу. Совет — просто глагол: *go*."
      },
      {
       "l": "If you finish your vegetables,",
       "r": "you can have some ice cream.",
       "why": "Доешь овощи — можно мороженое: *can have*."
      },
      {
       "l": "If you're allergic to nuts,",
       "r": "don't eat this cake — it's got peanuts in it.",
       "why": "Аллергия на орехи — не ешь торт с арахисом: *don't eat*."
      },
      {
       "l": "If you have a high temperature,",
       "r": "you must stay in bed and call a doctor.",
       "why": "Высокая температура — нужно лежать и вызвать врача: *must stay*."
      },
      {
       "l": "Unless you're still hungry,",
       "r": "you may leave the table.",
       "why": "Если больше не голоден — можешь выйти из-за стола: *may leave*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "If you feel sick after lunch,",
        "r": "lie down for a while.",
        "why": "Тошнит после обеда — полежи немного. Совет — просто глагол: *lie down*."
       },
       {
        "l": "If you do all your homework,",
        "r": "you can play computer games for an hour.",
        "why": "Сделаешь уроки — можно поиграть час: *can play*."
       },
       {
        "l": "If you want to get fit,",
        "r": "start jogging every morning.",
        "why": "Хочешь быть в форме — начни бегать по утрам: *start*."
       },
       {
        "l": "If you're going to the gym after school,",
        "r": "don't forget your trainers.",
        "why": "Идёшь в спортзал — не забудь кроссовки: *don't forget*."
       },
       {
        "l": "Unless you have a note from your parents,",
        "r": "you must do PE with everyone else.",
        "why": "Нет записки от родителей — нужно заниматься физкультурой со всеми: *must do*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "hint": "После *unless* — утверждение (без not). После *can, may, must* — глагол без to. Совет — просто глагол, запрет — *don't* + глагол.",
   "items": [
    {
     "q": "Unless you ___ (take) your medicine, you won't get better.",
     "answers": [
      "take"
     ],
     "why": "*unless* = «если не», поэтому дальше обычное утверждение в Present Simple: *take*.",
     "wrong": [
      {
       "a": [
        "don't take",
        "do not take"
       ],
       "why": "*unless* уже значит «если не». С don't получится «если не не примешь». Нужно *take*."
      },
      {
       "a": [
        "will take",
        "won't take",
        "will not take"
       ],
       "why": "В части с *unless* о будущем — Present Simple, без will: *take*."
      },
      {
       "a": [
        "takes"
       ],
       "why": "*you* — без -s: *take*."
      }
     ],
     "other": "После unless — Present Simple без not.",
     "retry": {
      "q": "Unless he ___ (start) eating healthy food, he'll have problems with his weight.",
      "answers": [
       "starts"
      ],
      "why": "*unless* = «если не», дальше утверждение в Present Simple; *he* — с -s: *starts*.",
      "wrong": [
       {
        "a": [
         "doesn't start",
         "does not start"
        ],
        "why": "*unless* уже значит «если не». С doesn't получится двойное «не». Нужно *starts*."
       },
       {
        "a": [
         "will start",
         "won't start",
         "will not start"
        ],
        "why": "В части с *unless* о будущем — Present Simple, без will: *starts*."
       },
       {
        "a": [
         "start"
        ],
        "why": "*he* — нужно -s: *starts*."
       }
      ],
      "other": "После unless — Present Simple без not; he → -s."
     }
    },
    {
     "q": "If you want to stay healthy, ___ (not / eat) so much junk food.",
     "answers": [
      "don't eat",
      "do not eat"
     ],
     "why": "Во второй части — совет-запрет. Запрет — *don't* + глагол: *don't eat*.",
     "wrong": [
      {
       "a": [
        "not eat",
        "no eat"
       ],
       "why": "Запрет строят с *don't*: *don't eat*."
      },
      {
       "a": [
        "won't eat",
        "will not eat"
       ],
       "why": "*won't eat* — «не будешь есть» (предсказание). Здесь совет: *don't eat*."
      },
      {
       "a": [
        "doesn't eat",
        "does not eat",
        "didn't eat",
        "did not eat"
       ],
       "why": "Это не совет. Запрет — *don't* + глагол: *don't eat*."
      }
     ],
     "other": "Запрет — don't + глагол.",
     "retry": {
      "q": "If you have a cold, ___ (not / go) swimming.",
      "answers": [
       "don't go",
       "do not go"
      ],
      "why": "Во второй части — совет-запрет: *don't go*.",
      "wrong": [
       {
        "a": [
         "not go",
         "no go"
        ],
        "why": "Запрет строят с *don't*: *don't go*."
       },
       {
        "a": [
         "won't go",
         "will not go"
        ],
        "why": "*won't go* — «не пойдёшь» (предсказание). Здесь совет: *don't go*."
       },
       {
        "a": [
         "doesn't go",
         "does not go",
         "didn't go",
         "did not go"
        ],
        "why": "Это не совет. Запрет — *don't* + глагол: *don't go*."
       }
      ],
      "other": "Запрет — don't + глагол."
     }
    },
    {
     "q": "If you have toothache, you must ___ (see) a dentist.",
     "answers": [
      "see"
     ],
     "why": "После *must* — глагол в начальной форме, без to: *see*.",
     "wrong": [
      {
       "a": [
        "to see"
       ],
       "why": "После *must* — без to: *see*."
      },
      {
       "a": [
        "seeing",
        "sees",
        "saw"
       ],
       "why": "После *must* — начальная форма глагола: *see*."
      }
     ],
     "other": "После must — глагол без to.",
     "retry": {
      "q": "If you finish the test early, you may ___ (go) home.",
      "answers": [
       "go"
      ],
      "why": "После *may* — глагол в начальной форме, без to: *go*.",
      "wrong": [
       {
        "a": [
         "to go"
        ],
        "why": "После *may* — без to: *go*."
       },
       {
        "a": [
         "going",
         "goes",
         "went"
        ],
        "why": "После *may* — начальная форма глагола: *go*."
       }
      ],
      "other": "После may — глагол без to."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Завтра матч!",
   "hint": "unless = if not. Во второй части: совет — просто глагол; можно — *can / may*; нужно — *must* (без to).",
   "items": [
    {
     "names": [
      "Mum",
      "Leo"
     ],
     "scene": "Лео простудился, а завтра у него футбольный матч.",
     "lines": [
      {
       "who": 0,
       "t": "Leo, you're coughing. How do you feel?"
      },
      {
       "who": 1,
       "t": "Not great, Mum. But I've got a football match tomorrow!"
      },
      {
       "who": 0,
       "t": "___ your temperature goes down, you can't play.",
       "opts": [
        {
         "t": "Unless",
         "ok": true,
         "why": "«*Если* температура *не* спадёт, играть нельзя» — *Unless* (= if not)."
        },
        {
         "t": "If",
         "why": "«Если температура спадёт, играть нельзя» — нелогично. Нужно «если не»: *Unless*."
        },
        {
         "t": "When",
         "why": "«Когда спадёт, играть нельзя» — нелогично. Нужно «если не»: *Unless*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK. What should I do?"
      },
      {
       "who": 0,
       "t": "If you want to get better fast, ___ this hot lemon drink.",
       "opts": [
        {
         "t": "drink",
         "ok": true,
         "why": "Совет — просто глагол: *drink*."
        },
        {
         "t": "to drink",
         "why": "Совет — глагол без to: *drink*."
        },
        {
         "t": "you drinking",
         "why": "Так не говорят. Совет — просто глагол: *drink*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And if I feel better in the morning, ___ I go to the match?",
       "opts": [
        {
         "t": "can",
         "ok": true,
         "why": "Лео спрашивает разрешения: *can I go*?"
        },
        {
         "t": "must",
         "why": "*must* — «обязан». Лео спрашивает, *можно* ли: *can*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, you can. But if you have a temperature, you ___ stay in bed.",
       "opts": [
        {
         "t": "must",
         "ok": true,
         "why": "Мама требует: «*нужно* лежать» — *must* + глагол без to."
        },
        {
         "t": "must to",
         "why": "После *must* — без to: *must stay*."
        },
        {
         "t": "may",
         "why": "*may* — «можешь» (разрешение). Мама требует: *must*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Fine, Mum."
      }
     ],
     "why": "Во второй части 1-го типа — will, совет (просто глагол), *can / may* (можно) или *must* (нужно). *unless* = if not.",
     "retry": {
      "names": [
       "Dad",
       "Amy"
      ],
      "scene": "Эми собирается на танцы, но вчера она ушибла ногу.",
      "lines": [
       {
        "who": 1,
        "t": "Dad, I'm off to my dance class!"
       },
       {
        "who": 0,
        "t": "Wait! You hurt your foot yesterday. ___ it stops hurting, you can't dance.",
        "opts": [
         {
          "t": "Unless",
          "ok": true,
          "why": "«*Если не* перестанет болеть, танцевать нельзя» — *Unless* (= if not)."
         },
         {
          "t": "If",
          "why": "«Если перестанет болеть, танцевать нельзя» — нелогично. Нужно «если не»: *Unless*."
         },
         {
          "t": "When",
          "why": "«Когда перестанет болеть, танцевать нельзя» — нелогично. Нужно *Unless*."
         }
        ]
       },
       {
        "who": 1,
        "t": "It's a bit better now. What can I do?"
       },
       {
        "who": 0,
        "t": "If it still hurts, ___ some ice on it.",
        "opts": [
         {
          "t": "put",
          "ok": true,
          "why": "Совет — просто глагол: *put*."
         },
         {
          "t": "to put",
          "why": "Совет — глагол без to: *put*."
         },
         {
          "t": "putting",
          "why": "Совет — просто глагол, без -ing: *put*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And if it's fine tomorrow, ___ I go to the class?",
        "opts": [
         {
          "t": "may",
          "ok": true,
          "why": "Эми вежливо спрашивает разрешения: *may I go*?"
         },
         {
          "t": "must",
          "why": "*must* — «обязана». Эми спрашивает, *можно* ли: *may*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, you may. But if it hurts again, you ___ stop at once.",
        "opts": [
         {
          "t": "must",
          "ok": true,
          "why": "Папа требует: «*нужно* сразу остановиться» — *must* + глагол без to."
         },
         {
          "t": "must to",
          "why": "После *must* — без to: *must stop*."
         },
         {
          "t": "may",
          "why": "*may* — «можешь» (разрешение). Папа требует: *must*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK, Dad. I promise."
       }
      ],
      "why": "Во второй части 1-го типа — will, совет (просто глагол), *can / may* (можно) или *must* (нужно). *unless* = if not."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "if not ↔ unless",
   "hint": "*if … not* = *unless*. Меняя одно на другое, убирай или добавляй not — вторая часть не меняется. Сокращения (don't, you'll) тоже засчитаем.",
   "items": [
    {
     "src": "If you don't wash your hands before lunch, you'll get ill.",
     "task": "Начни так: Unless …",
     "answers": [
      "Unless you wash your hands before lunch, you'll get ill.",
      "Unless you wash your hands before lunch, you will get ill."
     ],
     "why": "*if … not* = *unless*: not убираем — Unless you *wash*…",
     "wrong": [
      {
       "a": [
        "Unless you don't wash your hands before lunch, you'll get ill.",
        "Unless you do not wash your hands before lunch, you will get ill.",
        "Unless you don't wash your hands before lunch, you will get ill.",
        "Unless you do not wash your hands before lunch, you'll get ill."
       ],
       "why": "С *unless* отрицание не нужно: «Unless you don't wash» = «если не не помоешь». Правильно: Unless you *wash*…"
      },
      {
       "a": [
        "Unless you will wash your hands before lunch, you'll get ill.",
        "Unless you will wash your hands before lunch, you will get ill.",
        "Unless you'll wash your hands before lunch, you will get ill.",
        "Unless you'll wash your hands before lunch, you'll get ill."
       ],
       "why": "В части с *unless* — Present Simple, без will: Unless you *wash*…"
      }
     ],
     "other": "Unless + утверждение (без don't), вторая часть остаётся как была.",
     "retry": {
      "src": "If she doesn't get enough sleep, she'll feel tired at school.",
      "task": "Начни так: Unless …",
      "answers": [
       "Unless she gets enough sleep, she'll feel tired at school.",
       "Unless she gets enough sleep, she will feel tired at school."
      ],
      "why": "*if … not* = *unless*: doesn't убираем, а -s возвращается к глаголу — Unless she *gets*…",
      "wrong": [
       {
        "a": [
         "Unless she doesn't get enough sleep, she'll feel tired at school.",
         "Unless she does not get enough sleep, she will feel tired at school.",
         "Unless she doesn't get enough sleep, she will feel tired at school.",
         "Unless she does not get enough sleep, she'll feel tired at school."
        ],
        "why": "С *unless* отрицание не нужно. Правильно: Unless she *gets*…"
       },
       {
        "a": [
         "Unless she get enough sleep, she'll feel tired at school.",
         "Unless she get enough sleep, she will feel tired at school."
        ],
        "why": "*she* — нужно -s: Unless she *gets*…"
       }
      ],
      "other": "Unless + утверждение (без doesn't), she → gets; вторая часть остаётся как была."
     }
    },
    {
     "src": "Unless you eat breakfast, you'll be hungry by eleven o'clock.",
     "task": "Начни так: If …",
     "answers": [
      "If you don't eat breakfast, you'll be hungry by eleven o'clock.",
      "If you do not eat breakfast, you will be hungry by eleven o'clock.",
      "If you don't eat breakfast, you will be hungry by eleven o'clock.",
      "If you do not eat breakfast, you'll be hungry by eleven o'clock."
     ],
     "why": "*unless* = *if … not*: добавляем don't — If you *don't eat*…",
     "wrong": [
      {
       "a": [
        "If you eat breakfast, you'll be hungry by eleven o'clock.",
        "If you eat breakfast, you will be hungry by eleven o'clock."
       ],
       "why": "Без not смысл стал обратным: «если позавтракаешь — проголодаешься». Нужно: If you *don't eat*…"
      },
      {
       "a": [
        "If you won't eat breakfast, you'll be hungry by eleven o'clock.",
        "If you will not eat breakfast, you will be hungry by eleven o'clock.",
        "If you won't eat breakfast, you will be hungry by eleven o'clock.",
        "If you'll not eat breakfast, you will be hungry by eleven o'clock.",
        "If you will not eat breakfast, you'll be hungry by eleven o'clock.",
        "If you'll not eat breakfast, you'll be hungry by eleven o'clock."
       ],
       "why": "В части с *if* — Present Simple, без will: If you *don't eat*…"
      }
     ],
     "other": "unless = if … not: If + don't + глагол, вторая часть остаётся как была.",
     "retry": {
      "src": "Unless we leave now, we'll miss the bus.",
      "task": "Начни так: If …",
      "answers": [
       "If we don't leave now, we'll miss the bus.",
       "If we do not leave now, we will miss the bus.",
       "If we don't leave now, we will miss the bus.",
       "If we do not leave now, we'll miss the bus."
      ],
      "why": "*unless* = *if … not*: добавляем don't — If we *don't leave*…",
      "wrong": [
       {
        "a": [
         "If we leave now, we'll miss the bus.",
         "If we leave now, we will miss the bus."
        ],
        "why": "Без not смысл стал обратным: «если выйдем сейчас — опоздаем». Нужно: If we *don't leave*…"
       },
       {
        "a": [
         "If we won't leave now, we'll miss the bus.",
         "If we will not leave now, we will miss the bus.",
         "If we won't leave now, we will miss the bus.",
         "If we'll not leave now, we will miss the bus.",
         "If we will not leave now, we'll miss the bus.",
         "If we'll not leave now, we'll miss the bus."
        ],
        "why": "В части с *if* — Present Simple, без will: If we *don't leave*…"
       }
      ],
      "other": "unless = if … not: If + don't + глагол, вторая часть остаётся как была."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Где when не подойдёт?",
   "hint": "*when* вместо *if* — когда так бывает *всегда*: факты, общие истины. Об одном событии, которое может и не случиться, — только *if*.",
   "items": [
    {
     "q": "В четырёх предложениях *if* можно заменить на *when* — так бывает всегда. В одном нельзя. Найди его.",
     "cards": [
      {
       "t": "If you heat water, it boils.",
       "why": "Подходит: это научный факт, так бывает всегда — When you heat water…"
      },
      {
       "t": "If you eat too much sugar, your teeth go bad.",
       "why": "Подходит: общая истина — When you eat too much sugar…"
      },
      {
       "t": "If it rains tomorrow, we'll cancel the picnic.",
       "ok": true,
       "why": "Это одна ситуация в будущем, и дождь может не пойти. *When* значило бы «когда пойдёт дождь» — будто он точно будет. Здесь только *if*."
      },
      {
       "t": "If you don't sleep enough, you feel tired.",
       "why": "Подходит: так бывает всегда — When you don't sleep enough…"
      },
      {
       "t": "If plants don't get water, they die.",
       "why": "Подходит: факт из природы — When plants don't get water…"
      }
     ],
     "why": "*when* вместо *if* — для того, что бывает всегда (0-й тип). Если речь об одном событии, которое может и не случиться, — только *if*.",
     "retry": {
      "q": "В четырёх предложениях *if* можно заменить на *when* — так бывает всегда. В одном нельзя. Найди его.",
      "cards": [
       {
        "t": "If you mix yellow and blue, you get green.",
        "why": "Подходит: так бывает всегда — When you mix yellow and blue…"
       },
       {
        "t": "If you exercise regularly, your heart gets stronger.",
        "why": "Подходит: общая истина — When you exercise regularly…"
       },
       {
        "t": "If I see Kate at the gym today, I'll tell her the news.",
        "ok": true,
        "why": "Это одна ситуация, и Кейт может не прийти. *When* значило бы «когда увижу» — будто это точно случится. Здесь только *if*."
       },
       {
        "t": "If ice gets warm, it melts.",
        "why": "Подходит: научный факт — When ice gets warm…"
       },
       {
        "t": "If people eat a lot of junk food, they put on weight.",
        "why": "Подходит: общая истина — When people eat a lot of junk food…"
       }
      ],
      "why": "*when* вместо *if* — для того, что бывает всегда (0-й тип). Если речь об одном событии, которое может и не случиться, — только *if*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Сначала часть с *if / unless* (Present Simple), потом вторая часть. Одно слово лишнее — оно не понадобится.",
   "items": [
    {
     "ru": "Если у тебя болит голова, выпей стакан воды и отдохни.",
     "words": [
      "if",
      "you",
      "have",
      "a",
      "headache",
      "drink",
      "a",
      "glass",
      "of",
      "water",
      "and",
      "have",
      "a",
      "rest"
     ],
     "answer": "If you have a headache, drink a glass of water and have a rest.",
     "why": "Условие — Present Simple (*have*), вторая часть — совет: просто глагол *drink*.",
     "extra": [
      "will"
     ],
     "extraWhy": {
      "will": "Совет — просто глагол: *drink*. will здесь не нужен."
     },
     "alt": [
      "Drink a glass of water and have a rest if you have a headache."
     ],
     "other": "Начни с If you have a headache, потом совет: drink…",
     "retry": {
      "ru": "Если хочешь быть здоровым, ешь больше фруктов и овощей.",
      "words": [
       "if",
       "you",
       "want",
       "to",
       "be",
       "healthy",
       "eat",
       "more",
       "fruit",
       "and",
       "vegetables"
      ],
      "answer": "If you want to be healthy, eat more fruit and vegetables.",
      "why": "Условие — Present Simple (*want*), вторая часть — совет: просто глагол *eat*.",
      "extra": [
       "will"
      ],
      "extraWhy": {
       "will": "Совет — просто глагол: *eat*. will здесь не нужен."
      },
      "alt": [
       "Eat more fruit and vegetables if you want to be healthy."
      ],
      "other": "Начни с If you want to be healthy, потом совет: eat…"
     }
    },
    {
     "ru": "Если ты не наденешь куртку, ты простудишься.",
     "words": [
      "unless",
      "you",
      "wear",
      "a",
      "jacket",
      "you'll",
      "catch",
      "a",
      "cold"
     ],
     "answer": "Unless you wear a jacket, you'll catch a cold.",
     "why": "*Unless* = «если не», поэтому дальше утверждение: Unless you *wear*… Результат — *you'll catch*.",
     "extra": [
      "don't"
     ],
     "extraWhy": {
      "don't": "*unless* уже значит «если не» — don't не нужен."
     },
     "alt": [
      "You'll catch a cold unless you wear a jacket."
     ],
     "other": "Начни с Unless you wear a jacket, потом результат: you'll catch a cold.",
     "retry": {
      "ru": "Если ты не выспишься, завтра ты будешь уставшим.",
      "words": [
       "unless",
       "you",
       "sleep",
       "well",
       "you'll",
       "be",
       "tired",
       "tomorrow"
      ],
      "answer": "Unless you sleep well, you'll be tired tomorrow.",
      "why": "*Unless* = «если не», поэтому дальше утверждение: Unless you *sleep*… Результат — *you'll be*.",
      "extra": [
       "don't"
      ],
      "extraWhy": {
       "don't": "*unless* уже значит «если не» — don't не нужен."
      },
      "alt": [
       "You'll be tired tomorrow unless you sleep well."
      ],
      "other": "Начни с Unless you sleep well, потом результат: you'll be tired tomorrow."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь три вещи: запятая после if-части впереди; после unless нет not; после can / may / must нет to.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "If you feel dizzy, sit down for a minute.",
       "ok": true,
       "why": "Часть с if впереди — запятая есть; совет — просто глагол *sit down*. Всё верно.",
       "brief": "Запятая на месте, совет — sit down."
      },
      {
       "s": "Unless you don't hurry, you'll be late.",
       "ok": false,
       "why": "*unless* = if not, второе not лишнее: Unless you *hurry*, you'll be late.",
       "brief": "Лишнее don't: Unless you hurry."
      },
      {
       "s": "You must stay at home if you have flu.",
       "ok": true,
       "why": "Часть с if вторая — запятая не нужна; *must stay* — без to. Всё верно.",
       "brief": "if-часть вторая — без запятой."
      },
      {
       "s": "If you finish your homework you can watch TV.",
       "ok": false,
       "why": "Часть с if впереди — после неё нужна запятая: …homework*,* you can watch TV.",
       "brief": "Нужна запятая после homework."
      },
      {
       "s": "If you want to lose weight, you must to eat less sugar.",
       "ok": false,
       "why": "После *must* — без to: you must *eat* less sugar.",
       "brief": "Лишнее to: must eat."
      },
      {
       "s": "When you heat chocolate, it melts.",
       "ok": true,
       "why": "Так бывает всегда — *when* вместо if можно. Запятая на месте.",
       "brief": "Факт — when = if."
      }
     ],
     "why": "Запятая — после части с if / when / unless, если она впереди. *unless* уже значит «если не». После *can, may, must* — глагол без to.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "If your eyes hurt, stop playing computer games.",
        "ok": true,
        "why": "Часть с if впереди — запятая есть; совет — просто глагол *stop*. Всё верно.",
        "brief": "Запятая на месте, совет — stop."
       },
       {
        "s": "Unless she doesn't train harder, she won't win.",
        "ok": false,
        "why": "*unless* = if not, второе not лишнее: Unless she *trains* harder…",
        "brief": "Лишнее doesn't: Unless she trains."
       },
       {
        "s": "Call the doctor if the pain gets worse.",
        "ok": true,
        "why": "Часть с if вторая — запятая не нужна. Всё верно.",
        "brief": "if-часть вторая — без запятой."
       },
       {
        "s": "If you're cold put on a jumper.",
        "ok": false,
        "why": "Часть с if впереди — после неё нужна запятая: If you're cold*,* put on a jumper.",
        "brief": "Нужна запятая после cold."
       },
       {
        "s": "If you've finished, you may to go home.",
        "ok": false,
        "why": "После *may* — без to: you may *go* home.",
        "brief": "Лишнее to: may go."
       },
       {
        "s": "When you don't drink enough water, you get a headache.",
        "ok": true,
        "why": "Так бывает всегда — *when* вместо if можно. Запятая на месте.",
        "brief": "Общая истина — when = if."
       }
      ],
      "why": "Запятая — после части с if / when / unless, если она впереди. *unless* уже значит «если не». После *can, may, must* — глагол без to."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Посмотри на вторую часть: совет — просто глагол, после *can / may / must* — глагол без окончаний и без to.",
   "items": [
    {
     "s": "If you have a sore throat, you mustn't eating ice cream.",
     "bad": 8,
     "fix": [
      "eat"
     ],
     "why": "После *must / mustn't* — глагол в начальной форме: *eat*.",
     "wrong": [
      {
       "a": [
        "to eat"
       ],
       "why": "После *mustn't* — без to: *eat*."
      },
      {
       "a": [
        "eats",
        "ate",
        "eaten"
       ],
       "why": "После *mustn't* — начальная форма: *eat*."
      }
     ],
     "pick": {
      "2": "*have* — Present Simple в части с if, верно.",
      "7": "*mustn't* — «нельзя», по смыслу подходит."
     },
     "retry": {
      "s": "If you've got a temperature, you can't going to school tomorrow.",
      "bad": 7,
      "fix": [
       "go"
      ],
      "why": "После *can / can't* — глагол в начальной форме: *go*.",
      "wrong": [
       {
        "a": [
         "to go"
        ],
        "why": "После *can't* — без to: *go*."
       },
       {
        "a": [
         "goes",
         "went",
         "gone"
        ],
        "why": "После *can't* — начальная форма: *go*."
       }
      ],
      "pick": {
       "2": "*you've got* — «у тебя есть», верно.",
       "6": "*can't* — «нельзя», по смыслу подходит."
      }
     }
    },
    {
     "s": "If you see Tom, tells him to call me.",
     "bad": 4,
     "fix": [
      "tell"
     ],
     "why": "Просьба во второй части — просто глагол, без -s: *tell*.",
     "wrong": [
      {
       "a": [
        "will tell",
        "to tell"
       ],
       "why": "Просьба — просто глагол: *tell*."
      },
      {
       "a": [
        "told",
        "telling"
       ],
       "why": "Просьба — начальная форма глагола: *tell*."
      }
     ],
     "pick": {
      "2": "*see* — Present Simple в части с if, верно.",
      "7": "*to call* — «позвонить», верно."
     },
     "retry": {
      "s": "If you go to the shop, buys some fresh fruit, please.",
      "bad": 6,
      "fix": [
       "buy"
      ],
      "why": "Просьба во второй части — просто глагол, без -s: *buy*.",
      "wrong": [
       {
        "a": [
         "will buy",
         "to buy"
        ],
        "why": "Просьба — просто глагол: *buy*."
       },
       {
        "a": [
         "bought",
         "buying"
        ],
        "why": "Просьба — начальная форма глагола: *buy*."
       }
      ],
      "pick": {
       "2": "*go* — Present Simple в части с if, верно.",
       "10": "*please* — вежливая просьба, верно."
      }
     }
    }
   ]
  }
 ]
};
