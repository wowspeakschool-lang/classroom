/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-wish-would",
 "grade": 10,
 "group": "10+",
 "module": "Module 6 · Food & Health",
 "topic": "Wishes (I wish / If only)",
 "title": "I wish you would…: If only you would stop!",
 "memo": {
  "rule": "*I wish* + кто-то + *would* + глагол — нас *раздражает*, как кто-то (или что-то) себя ведёт, и мы хотим, чтобы это изменилось. По-русски: «хоть бы ты…», «ну когда же ты…».",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "Раздражает,\nпросим изменить",
     "you / he / she… +\n{b:would} + V",
     "I wish you {b:would} stop shouting.\nХоть бы ты перестал кричать."
    ],
    [
     "Просим\nне делать",
     "{r:wouldn't} + V",
     "I wish he {r:wouldn't} eat in class.\nХоть бы он не ел на уроке."
    ],
    [
     "Ситуация:\nпогода, транспорт",
     "it / the bus… +\n{b:would} + V",
     "I wish it {b:would} stop raining.\nХоть бы дождь кончился."
    ]
   ]
  },
  "tables": [
   {
    "title": "I wish или If only?",
    "head": [
     "",
     "Как звучит",
     "Пример"
    ],
    "rows": [
     [
      "{p:I wish}",
      "спокойнее:\n«хорошо бы»",
      "I wish you would help me.\nХорошо бы ты мне помог."
     ],
     [
      "{p:If only}",
      "*сильнее*, с чувством,\nчасто с «!»",
      "If only you would help me!\nНу хоть бы раз ты мне помог!"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I wish I would eat less sugar.",
    "good": "I wish I ate less sugar.",
    "why": "О *себе* would не ставят: wish + Past Simple."
   },
   {
    "bad": "I wish you will stop interrupting me.",
    "good": "I wish you would stop interrupting me.",
    "why": "После wish *will* не бывает — только *would*."
   },
   {
    "bad": "If only he would stops snoring!",
    "good": "If only he would stop snoring!",
    "why": "После would — глагол без -s и без to."
   }
  ],
  "remember": "О *других* (you, he, it, the bus…) — {b:would} + V. О *себе* (I, we) would не ставим: I wish I {g:had} more time.",
  "note": "*If only* = I wish, только эмоциональнее. Грамматика после них одинаковая. I wish you would… бывает и вежливой просьбой: I wish you would sit down — Сядь, пожалуйста.",
  "examples": [
   {
    "en": "I wish you would stop biting your nails.",
    "ru": "Хоть бы ты перестал грызть ногти."
   },
   {
    "en": "If only my brother wouldn't take my things!",
    "ru": "Ну хоть бы брат не брал мои вещи!"
   },
   {
    "en": "I wish the bus would come.",
    "ru": "Хоть бы автобус уже пришёл."
   },
   {
    "en": "I wish you would sit down, please.",
    "ru": "Сядь, пожалуйста. (вежливая просьба)"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что раздражает?",
   "say": "Соедини ситуацию с подходящим желанием.",
   "hint": "Кто себя ведёт не так — тому и адресовано желание: I wish *you / he / she / it* would…",
   "items": [
    {
     "pairs": [
      {
       "l": "Your friend is always late.",
       "r": "I wish you would be on time for once!",
       "why": "Друг опаздывает — просим его приходить вовремя: would be on time."
      },
      {
       "l": "Your dad drives too fast.",
       "r": "I wish you would slow down, Dad.",
       "why": "Папа гонит — просим его ехать медленнее: would slow down."
      },
      {
       "l": "Your sister eats biscuits in bed.",
       "r": "I wish she wouldn't eat in bed.",
       "why": "Сестра ест в кровати — хотим, чтобы не ела: wouldn't eat."
      },
      {
       "l": "It has been snowing for a week.",
       "r": "If only it would stop snowing!",
       "why": "Снег идёт неделю — хотим, чтобы перестал: would stop."
      },
      {
       "l": "The neighbour's dog barks all night.",
       "r": "I wish that dog would be quiet.",
       "why": "Собака лает — хотим тишины: would be quiet."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Your classmate keeps interrupting you.",
        "r": "I wish you wouldn't interrupt me.",
        "why": "Одноклассник перебивает — просим не перебивать: wouldn't interrupt."
       },
       {
        "l": "Your brother never helps with the washing-up.",
        "r": "I wish he would help with the dishes.",
        "why": "Брат не помогает — хотим, чтобы помогал: would help."
       },
       {
        "l": "Your mum works too much.",
        "r": "If only she would take a break!",
        "why": "Мама много работает — хотим, чтобы отдохнула: would take a break."
       },
       {
        "l": "The baby next door is crying.",
        "r": "I wish the baby would go to sleep.",
        "why": "Малыш плачет — хотим, чтобы уснул: would go to sleep."
       },
       {
        "l": "Your friend talks about food all the time.",
        "r": "I wish he would talk about something else.",
        "why": "Друг всё время о еде — хотим другую тему: would talk about something else."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери вариант",
   "hint": "Раздражает чужое поведение — *would* + V. О себе would не ставим. *If only* звучит сильнее, чем I wish.",
   "items": [
    {
     "q": "My little brother keeps taking my phone. I wish he ___ it!",
     "opts": [
      {
       "t": "wouldn't take",
       "ok": true,
       "why": "Брат постоянно берёт телефон, это раздражает — *wouldn't take*."
      },
      {
       "t": "doesn't take",
       "why": "*doesn't take* — настоящее время, после wish так не говорят. Раздражает поведение — *wouldn't take*."
      },
      {
       "t": "won't take",
       "why": "После wish *will / won't* не ставят. Нужно *wouldn't take*."
      }
     ],
     "retry": {
      "q": "Dad always reads the news on his phone at dinner. I wish he ___ to us instead!",
      "opts": [
       {
        "t": "would talk",
        "ok": true,
        "why": "Папа всё время в телефоне, это раздражает — *would talk*."
       },
       {
        "t": "talks",
        "why": "*talks* — настоящее время, после wish так не говорят. Раздражает поведение — *would talk*."
       },
       {
        "t": "will talk",
        "why": "После wish *will* не ставят. Нужно *would talk*."
       }
      ]
     }
    },
    {
     "q": "Какое желание составлено правильно?",
     "opts": [
      {
       "t": "I wish I ate less sugar.",
       "ok": true,
       "why": "Желание о *себе* — Past Simple: I wish I *ate*."
      },
      {
       "t": "I wish I would eat less sugar.",
       "why": "О себе would не ставят. Правильно: I wish I *ate* less sugar."
      },
      {
       "t": "I wish I eat less sugar.",
       "why": "*eat* — настоящее время. После I wish — шаг назад: I wish I *ate*."
      }
     ],
     "retry": {
      "q": "Какое желание составлено правильно?",
      "opts": [
       {
        "t": "I wish we had a bigger kitchen.",
        "ok": true,
        "why": "Желание о *нас самих* — Past Simple: I wish we *had*."
       },
       {
        "t": "I wish we would have a bigger kitchen.",
        "why": "О себе (I, we) would не ставят. Правильно: I wish we *had*."
       },
       {
        "t": "I wish we have a bigger kitchen.",
        "why": "*have* — настоящее время. После I wish — шаг назад: I wish we *had*."
       }
      ]
     }
    },
    {
     "q": "Твой сосед каждую ночь включает громкую музыку, и ты очень злишься. Какая фраза звучит эмоциональнее всего?",
     "opts": [
      {
       "t": "If only he would turn that music down!",
       "ok": true,
       "why": "*If only* — то же, что I wish, но сильнее, с чувством."
      },
      {
       "t": "I wish he would turn that music down.",
       "why": "Так тоже правильно, но звучит спокойнее. Сильнее — *If only…!*"
      },
      {
       "t": "If only he turns that music down!",
       "why": "Ошибка: после If only *turns* не ставят. Нужно *would turn*."
      }
     ],
     "retry": {
      "q": "Дождь идёт уже третью неделю, а ты очень хочешь гулять. Какая фраза звучит эмоциональнее всего?",
      "opts": [
       {
        "t": "If only it would stop raining!",
        "ok": true,
        "why": "*If only* — то же, что I wish, но сильнее, с чувством."
       },
       {
        "t": "I wish it would stop raining.",
        "why": "Так тоже правильно, но звучит спокойнее. Сильнее — *If only…!*"
       },
       {
        "t": "If only it stops raining!",
        "why": "Ошибка: после If only *stops* не ставят. Нужно *would stop*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши would / wouldn't и глагол. Сокращение wouldn't тоже засчитаем.",
   "hint": "Раздражает чужое поведение — *would* + глагол без to. Просим не делать — *wouldn't* + глагол.",
   "items": [
    {
     "q": "My brother always leaves the fridge door open. I wish he ___ (close) it!",
     "answers": [
      "would close"
     ],
     "why": "Брат снова и снова оставляет холодильник открытым — раздражает: *would close*.",
     "wrong": [
      {
       "a": [
        "closes"
       ],
       "why": "*closes* — настоящее время, после wish так не говорят: *would close*."
      },
      {
       "a": [
        "will close"
       ],
       "why": "После wish *will* не ставят: *would close*."
      },
      {
       "a": [
        "closed"
       ],
       "why": "Раздражает то, что брат *делает* снова и снова, — так говорят с *would*: would close."
      },
      {
       "a": [
        "would closes",
        "would closed",
        "would to close"
       ],
       "why": "После would — глагол в начальной форме без to: would *close*."
      }
     ],
     "other": "Раздражает поведение: would + глагол.",
     "retry": {
      "q": "Mum keeps telling me to eat more vegetables. I wish she ___ (stop) going on about it!",
      "answers": [
       "would stop"
      ],
      "why": "Мама снова и снова об этом говорит — раздражает: *would stop*.",
      "wrong": [
       {
        "a": [
         "stops"
        ],
        "why": "*stops* — настоящее время, после wish так не говорят: *would stop*."
       },
       {
        "a": [
         "will stop"
        ],
        "why": "После wish *will* не ставят: *would stop*."
       },
       {
        "a": [
         "stopped"
        ],
        "why": "Раздражает то, что мама *делает* снова и снова, — так говорят с *would*: would stop."
       },
       {
        "a": [
         "would stops",
         "would stopped",
         "would to stop"
        ],
        "why": "После would — глагол в начальной форме без to: would *stop*."
       }
      ],
      "other": "Раздражает поведение: would + глагол."
     }
    },
    {
     "q": "I wish you ___ (not / use) your phone at the dinner table. It's rude.",
     "answers": [
      "wouldn't use",
      "would not use"
     ],
     "why": "Просим не делать то, что раздражает: *wouldn't use*.",
     "wrong": [
      {
       "a": [
        "don't use",
        "do not use"
       ],
       "why": "*don't use* — настоящее время, после wish так не говорят: *wouldn't use*."
      },
      {
       "a": [
        "won't use",
        "will not use"
       ],
       "why": "После wish *won't* не ставят: *wouldn't use*."
      },
      {
       "a": [
        "didn't use",
        "did not use"
       ],
       "why": "Раздражает то, что ты *делаешь*, и мы просим перестать, — так говорят с *wouldn't*: wouldn't use."
      }
     ],
     "other": "Просим не делать: wouldn't + глагол.",
     "retry": {
      "q": "I wish my classmates ___ (not / throw) rubbish on the floor. The classroom is a mess!",
      "answers": [
       "wouldn't throw",
       "would not throw"
      ],
      "why": "Просим не делать то, что раздражает: *wouldn't throw*.",
      "wrong": [
       {
        "a": [
         "don't throw",
         "do not throw"
        ],
        "why": "*don't throw* — настоящее время, после wish так не говорят: *wouldn't throw*."
       },
       {
        "a": [
         "won't throw",
         "will not throw"
        ],
        "why": "После wish *won't* не ставят: *wouldn't throw*."
       },
       {
        "a": [
         "didn't throw",
         "did not throw"
        ],
        "why": "Раздражает то, что одноклассники *делают*, и мы просим перестать, — так говорят с *wouldn't*: wouldn't throw."
       }
      ],
      "other": "Просим не делать: wouldn't + глагол."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*would* после wish — только о других: you, he, she, it, the bus… О себе (I, we) would не ставят.",
   "items": [
    {
     "q": "Какое желание составлено НЕВЕРНО?",
     "cards": [
      {
       "t": "I wish I would go to bed earlier.",
       "ok": true,
       "why": "О себе would не ставят. Правильно: I wish I *went* to bed earlier."
      },
      {
       "t": "I wish you would turn the music down.",
       "why": "Верно: раздражает чужое поведение — would turn."
      },
      {
       "t": "I wish it would stop raining.",
       "why": "Верно: о погоде — would stop."
      },
      {
       "t": "If only my brother wouldn't snore!",
       "why": "Верно: If only + wouldn't — эмоциональная просьба."
      },
      {
       "t": "I wish the neighbours would be quieter.",
       "why": "Верно: раздражают соседи — would be quieter."
      }
     ],
     "why": "would после wish — о других людях и вещах. О себе — Past Simple: I wish I went…",
     "retry": {
      "q": "Какое желание составлено НЕВЕРНО?",
      "cards": [
       {
        "t": "If only we would have a garden!",
        "ok": true,
        "why": "О себе (we) would не ставят. Правильно: If only we *had* a garden!"
       },
       {
        "t": "I wish Dad would cook dinner tonight.",
        "why": "Верно: хотим, чтобы папа приготовил ужин, — would cook."
       },
       {
        "t": "If only the phone would stop ringing!",
        "why": "Верно: раздражает телефон — would stop."
       },
       {
        "t": "I wish you wouldn't eat so fast.",
        "why": "Верно: просим не делать — wouldn't eat."
       },
       {
        "t": "I wish my friends would call me more often.",
        "why": "Верно: хотим, чтобы друзья звонили, — would call."
       }
      ],
      "why": "would после wish — о других людях и вещах. О себе — Past Simple: If only we had…"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Всё раздражает!",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "О других — *would* + глагол без to. О себе — Past Simple. После wish *will* не бывает.",
   "items": [
    {
     "names": [
      "Mia",
      "Mum"
     ],
     "scene": "Вечер. Мама заглядывает в комнату Мии.",
     "lines": [
      {
       "who": 1,
       "t": "Mia, I wish you ___ your room. It's a mess!",
       "opts": [
        {
         "t": "would tidy",
         "ok": true,
         "why": "Мама просит изменить поведение Мии — *would tidy*."
        },
        {
         "t": "tidy",
         "why": "*tidy* — настоящее время, после wish так не говорят: *would tidy*."
        },
        {
         "t": "will tidy",
         "why": "После wish *will* не ставят: *would tidy*."
        }
       ]
      },
      {
       "who": 0,
       "t": "I will, Mum. But I've got so much homework. I wish I ___ more free time.",
       "opts": [
        {
         "t": "had",
         "ok": true,
         "why": "Мия говорит о *себе* — Past Simple: I wish I *had*."
        },
        {
         "t": "would have",
         "why": "О себе would не ставят: I wish I *had*."
        },
        {
         "t": "have",
         "why": "*have* — настоящее время. После I wish — шаг назад: *had*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And you're eating crisps before dinner again. If only you ___ to me!",
       "opts": [
        {
         "t": "would listen",
         "ok": true,
         "why": "Мама раздражена и говорит с чувством: If only you *would listen*."
        },
        {
         "t": "will listen",
         "why": "После If only *will* не ставят: *would listen*."
        },
        {
         "t": "listen",
         "why": "*listen* — настоящее время, после If only так не говорят: *would listen*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Sorry, Mum. And I wish Tom ___ his drums. I can't concentrate!",
       "opts": [
        {
         "t": "would stop playing",
         "ok": true,
         "why": "Раздражает брат — *would stop playing*."
        },
        {
         "t": "stops playing",
         "why": "*stops* — настоящее время, после wish так не говорят: *would stop playing*."
        },
        {
         "t": "would stops playing",
         "why": "После would — глагол без -s: would *stop*."
        }
       ]
      }
     ],
     "why": "О других (you, Tom) — would + глагол; о себе (I) — Past Simple: I wish I had.",
     "retry": {
      "names": [
       "Kate",
       "Nick"
      ],
      "scene": "Кейт и её брат Ник едут на матч и стоят в пробке.",
      "lines": [
       {
        "who": 0,
        "t": "We're going to be late for the match! I wish the traffic ___ moving.",
        "opts": [
         {
          "t": "would start",
          "ok": true,
          "why": "Раздражает пробка — *would start*."
         },
         {
          "t": "starts",
          "why": "*starts* — настоящее время, после wish так не говорят: *would start*."
         },
         {
          "t": "will start",
          "why": "После wish *will* не ставят: *would start*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Calm down. And I wish you ___ kicking my seat!",
        "opts": [
         {
          "t": "would stop",
          "ok": true,
          "why": "Раздражает поведение сестры — *would stop*."
         },
         {
          "t": "stop",
          "why": "*stop* — настоящее время, после wish так не говорят: *would stop*."
         },
         {
          "t": "will stop",
          "why": "После wish *will* не ставят: *would stop*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Sorry. I'm just bored. I wish I ___ something to do.",
        "opts": [
         {
          "t": "had",
          "ok": true,
          "why": "Кейт говорит о *себе* — Past Simple: I wish I *had*."
         },
         {
          "t": "would have",
          "why": "О себе would не ставят: I wish I *had*."
         },
         {
          "t": "have",
          "why": "*have* — настоящее время. После I wish — шаг назад: *had*."
         }
        ]
       },
       {
        "who": 1,
        "t": "If only Dad ___ the radio on! It's so quiet in here.",
        "opts": [
         {
          "t": "would turn",
          "ok": true,
          "why": "Хотим, чтобы папа включил радио, — *would turn*."
         },
         {
          "t": "turns",
          "why": "*turns* — настоящее время, после If only так не говорят: *would turn*."
         },
         {
          "t": "would turned",
          "why": "После would — глагол в начальной форме: would *turn*."
         }
        ]
       }
      ],
      "why": "О других (the traffic, you, Dad) — would + глагол; о себе (I) — Past Simple: I wish I had."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "would или нет?",
   "say": "Какая форма нужна в пропуске? Разложи по столбикам.",
   "hint": "Посмотри, *кто* после wish. Другие люди, погода, вещи — *would*. Я / мы сами — Past Simple.",
   "items": [
    {
     "cols": [
      "would + V: о других",
      "без would: о себе (Past Simple)"
     ],
     "why": "Раздражает или хотим изменить чужое поведение, погоду, вещи — would + V. О себе — Past Simple: had, were, knew.",
     "cards": [
      {
       "t": "I wish you … (stop) eating with your mouth open.",
       "c": 0,
       "why": "Раздражает *твоё* поведение: *would stop*."
      },
      {
       "t": "I wish I … (be) more patient.",
       "c": 1,
       "why": "Желание о *себе*: *were*."
      },
      {
       "t": "If only the bus … (come)! We're freezing.",
       "c": 0,
       "why": "Хотим, чтобы *автобус* пришёл: *would come*."
      },
      {
       "t": "I wish my sister … (not / leave) dirty plates in her room.",
       "c": 0,
       "why": "Раздражает *сестра*: *wouldn't leave*."
      },
      {
       "t": "I wish we … (live) near a park.",
       "c": 1,
       "why": "Желание о *нас самих*: *lived*."
      },
      {
       "t": "If only I … (have) more energy!",
       "c": 1,
       "why": "Желание о *себе*: *had*."
      }
     ],
     "retry": {
      "cols": [
       "would + V: о других",
       "без would: о себе (Past Simple)"
      ],
      "why": "Раздражает или хотим изменить чужое поведение, погоду, вещи — would + V. О себе — Past Simple: had, were, knew.",
      "cards": [
       {
        "t": "I wish my friends … (not / talk) during the film.",
        "c": 0,
        "why": "Раздражают *друзья*: *wouldn't talk*."
       },
       {
        "t": "I wish I … (know) more about healthy food.",
        "c": 1,
        "why": "Желание о *себе*: *knew*."
       },
       {
        "t": "If only it … (stop) snowing!",
        "c": 0,
        "why": "Хотим, чтобы *снег* перестал: *would stop*."
       },
       {
        "t": "I wish Dad … (turn) the TV down.",
        "c": 0,
        "why": "Хотим, чтобы *папа* сделал тише: *would turn*."
       },
       {
        "t": "I wish I … (not / feel) so tired.",
        "c": 1,
        "why": "Желание о *себе*: *didn't feel*."
       },
       {
        "t": "If only we … (have) a dishwasher!",
        "c": 1,
        "why": "Желание о *нас самих*: *had*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи желание",
   "say": "Перепиши жалобу как желание. Сокращения (you'd, wouldn't) тоже засчитаем.",
   "hint": "I wish / If only + кто + *would (not)* + глагол без to.",
   "items": [
    {
     "src": "You never wash your hands before meals.",
     "task": "Начни с *I wish you* и используй *would*.",
     "answers": [
      "I wish you would wash your hands before meals.",
      "I wish you'd wash your hands before meals."
     ],
     "why": "Раздражает твоё поведение: I wish you *would wash*.",
     "wrong": [
      {
       "a": [
        "I wish you will wash your hands before meals."
       ],
       "why": "После wish *will* не ставят: *would wash*."
      },
      {
       "a": [
        "I wish you would washed your hands before meals.",
        "I wish you would to wash your hands before meals."
       ],
       "why": "После would — глагол в начальной форме без to: would *wash*."
      },
      {
       "a": [
        "I wish you wouldn't wash your hands before meals."
       ],
       "why": "Смысл наоборот: ты *не* моешь руки, а мы хотим, чтобы мыл, — *would wash*."
      }
     ],
     "other": "Схема: I wish you would + глагол …",
     "retry": {
      "src": "My brother always borrows my things without asking.",
      "task": "Начни с *I wish my brother* и используй *wouldn't*.",
      "answers": [
       "I wish my brother wouldn't borrow my things without asking.",
       "I wish my brother would not borrow my things without asking."
      ],
      "why": "Раздражает поведение брата: I wish my brother *wouldn't borrow*.",
      "wrong": [
       {
        "a": [
         "I wish my brother won't borrow my things without asking."
        ],
        "why": "После wish *won't* не ставят: *wouldn't borrow*."
       },
       {
        "a": [
         "I wish my brother wouldn't borrows my things without asking."
        ],
        "why": "После wouldn't — глагол без -s: wouldn't *borrow*."
       },
       {
        "a": [
         "I wish my brother doesn't borrow my things without asking."
        ],
        "why": "*doesn't* — настоящее время, после wish так не говорят: *wouldn't borrow*."
       }
      ],
      "other": "Схема: I wish my brother wouldn't + глагол …"
     }
    },
    {
     "src": "It's raining, and we want to play football.",
     "task": "Начни с *If only it* и используй *would* и *stop*.",
     "answers": [
      "If only it would stop raining!"
     ],
     "why": "Хотим, чтобы дождь перестал: If only it *would stop* raining!",
     "wrong": [
      {
       "a": [
        "If only it stops raining!",
        "If only it stopped raining!"
       ],
       "why": "Хотим, чтобы ситуация изменилась, — так говорят с *would*: would stop raining."
      },
      {
       "a": [
        "If only it will stop raining!"
       ],
       "why": "После If only *will* не ставят: *would stop*."
      },
      {
       "a": [
        "If only it would stop to rain!",
        "If only it would stop rain!"
       ],
       "why": "После stop здесь нужна форма *-ing*: stop *raining*."
      }
     ],
     "other": "Схема: If only it would stop …ing!",
     "retry": {
      "src": "The bus is late, and we're getting cold.",
      "task": "Начни с *I wish the bus* и используй *would* и *come*.",
      "answers": [
       "I wish the bus would come.",
       "I wish the bus would come soon."
      ],
      "why": "Хотим, чтобы автобус пришёл: I wish the bus *would come*.",
      "wrong": [
       {
        "a": [
         "I wish the bus comes.",
         "I wish the bus came."
        ],
        "why": "Хотим, чтобы ситуация изменилась, — так говорят с *would*: would come."
       },
       {
        "a": [
         "I wish the bus will come."
        ],
        "why": "После wish *will* не ставят: *would come*."
       },
       {
        "a": [
         "I wish the bus would comes.",
         "I wish the bus would came."
        ],
        "why": "После would — глагол в начальной форме: would *come*."
       }
      ],
      "other": "Схема: I wish the bus would come."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "После wish / If only о других — *would* + глагол без to и без -s. О себе — без would. *will* после wish не бывает.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "If only you would listen to me!",
       "ok": true,
       "why": "Всё верно: If only + you + would listen.",
       "brief": "would + глагол — верно."
      },
      {
       "s": "I wish I would be more organised.",
       "ok": false,
       "why": "О себе would не ставят: I wish I *were* more organised.",
       "brief": "Нужно: I wish I were…"
      },
      {
       "s": "I wish you wouldn't leave your socks on the floor.",
       "ok": true,
       "why": "Всё верно: просим не делать — wouldn't leave.",
       "brief": "wouldn't + глагол — верно."
      },
      {
       "s": "I wish it will stop raining.",
       "ok": false,
       "why": "После wish *will* не ставят: I wish it *would* stop raining.",
       "brief": "Нужно: would stop."
      },
      {
       "s": "If only he would stops snoring!",
       "ok": false,
       "why": "После would — глагол без -s: would *stop* snoring.",
       "brief": "Нужно: would stop."
      }
     ],
     "why": "О других — would + глагол в начальной форме. О себе — Past Simple. will после wish не бывает.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "I wish my parents would let me stay up later.",
        "ok": true,
        "why": "Всё верно: хотим, чтобы родители разрешили, — would let.",
        "brief": "would + глагол — верно."
       },
       {
        "s": "If only we would have more time!",
        "ok": false,
        "why": "О себе (we) would не ставят: If only we *had* more time!",
        "brief": "Нужно: If only we had…"
       },
       {
        "s": "I wish you don't shout at me.",
        "ok": false,
        "why": "*don't* — настоящее время, после wish так не говорят: I wish you *wouldn't* shout.",
        "brief": "Нужно: wouldn't shout."
       },
       {
        "s": "If only the rain would stop!",
        "ok": true,
        "why": "Всё верно: If only + the rain + would stop.",
        "brief": "would + глагол — верно."
       },
       {
        "s": "I wish she would to call me.",
        "ok": false,
        "why": "После would *to* не ставят: would *call*.",
        "brief": "Нужно: would call."
       }
      ],
      "why": "О других — would + глагол в начальной форме. О себе — Past Simple. После wish не бывает настоящего времени."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неё и впиши правильное слово.",
   "hint": "После wish — *would*, не will. После would — глагол без -s и без to.",
   "items": [
    {
     "s": "I wish you will stop biting your nails.",
     "bad": 3,
     "fix": [
      "would"
     ],
     "why": "После wish *will* не ставят — только *would*.",
     "wrong": [
      {
       "a": [
        "did",
        "do"
       ],
       "why": "Раздражает поведение — нужно *would*: I wish you would stop."
      }
     ],
     "pick": {
      "1": "*wish* стоит верно. Ошибка в слове после you."
     },
     "retry": {
      "s": "If only my brother will stop teasing me!",
      "bad": 4,
      "fix": [
       "would"
      ],
      "why": "После If only *will* не ставят — только *would*.",
      "wrong": [
       {
        "a": [
         "did",
         "does"
        ],
        "why": "Раздражает поведение — нужно *would*: would stop."
       }
      ]
     }
    },
    {
     "s": "I wish he wouldn't plays computer games all night.",
     "bad": 4,
     "fix": [
      "play"
     ],
     "why": "После wouldn't — глагол в начальной форме: wouldn't *play*.",
     "wrong": [
      {
       "a": [
        "playing",
        "played",
        "to play"
       ],
       "why": "После wouldn't — глагол без окончаний и без to: *play*."
      }
     ],
     "pick": {
      "3": "*wouldn't* стоит верно: раздражает поведение. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "I wish you would stops talking during lessons.",
      "bad": 4,
      "fix": [
       "stop"
      ],
      "why": "После would — глагол в начальной форме: would *stop*.",
      "wrong": [
       {
        "a": [
         "stopping",
         "stopped",
         "to stop"
        ],
        "why": "После would — глагол без окончаний и без to: *stop*."
       }
      ],
      "pick": {
       "3": "*would* стоит верно: раздражает поведение. Ошибка в глаголе после него."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "I wish / If only + кто + *would* + глагол без to.",
   "items": [
    {
     "ru": "Хоть бы ты перестал есть фастфуд каждый день.",
     "words": [
      "I",
      "wish",
      "you",
      "would",
      "stop",
      "eating",
      "fast",
      "food",
      "every",
      "day"
     ],
     "extra": [
      "will"
     ],
     "answer": "I wish you would stop eating fast food every day.",
     "why": "Раздражает твоя привычка: I wish you *would stop* eating…",
     "extraWhy": {
      "will": "После wish *will* не ставят — только would."
     },
     "other": "Начни с I wish you would, потом stop eating…",
     "retry": {
      "ru": "Ну хоть бы автобус пришёл!",
      "words": [
       "If",
       "only",
       "the",
       "bus",
       "would",
       "come"
      ],
      "extra": [
       "comes"
      ],
      "answer": "If only the bus would come!",
      "why": "Сильное желание о ситуации: If only the bus *would come*!",
      "extraWhy": {
       "comes": "После would — глагол без -s: would *come*."
      },
      "other": "Начни с If only the bus, потом would come."
     }
    }
   ]
  }
 ]
};
