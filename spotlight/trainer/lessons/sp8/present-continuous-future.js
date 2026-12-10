/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-present-continuous-future",
 "grade": 8,
 "group": "10+",
 "module": "Module 1 · Socialising",
 "topic": "Present Continuous",
 "title": "Present Continuous о будущем: I'm meeting Tom tonight",
 "video": "10+/10+/Your schedule + Present Continuous for future meaning/Your schedule + Present Continuous for future meaning.mp4",
 "memo": {
  "rule": "Если мы *уже договорились* или *всё подготовили* (знаем, когда и где), о будущем говорят в Present Continuous: {b:am / is / are} + глагол с {o:-ing} + *когда*.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "*Договорились*\nс кем-то",
     "I{b:'m} meet{o:ing} Tom at the cinema {p:at 7 tonight}.\nСегодня в 7 я встречаюсь с Томом у кинотеатра."
    ],
    [
     "*Всё готово*\nбилеты, место",
     "We{b:'re} fly{o:ing} to Sochi {p:next Saturday}.\nВ следующую субботу мы летим в Сочи."
    ],
    [
     "*Спрашиваем*\nо планах",
     "What {b:are} you do{o:ing} {p:tomorrow}?\nЧто ты делаешь завтра?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Сейчас или в будущем? Смотри на слово «когда»",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Сейчас",
      "We{b:'re} hav{o:ing} lunch {p:now}.\nМы сейчас обедаем."
     ],
     [
      "Будущее",
      "We{b:'re} hav{o:ing} lunch with Grandma {p:on Sunday}.\nВ воскресенье мы обедаем с бабушкой."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I meet Tom after school tomorrow.",
    "good": "I'm meeting Tom after school tomorrow.",
    "why": "Уже договорились — *am / is / are + -ing*."
   },
   {
    "bad": "We're go to a party on Saturday.",
    "good": "We're going to a party on Saturday.",
    "why": "После are — глагол с *-ing*."
   },
   {
    "bad": "What do you do tonight?",
    "good": "What are you doing tonight?",
    "why": "Спрашиваем о планах — *are you doing*."
   }
  ],
  "remember": "{b:am / is / are} + {o:-ing} + *когда* ({p:tonight, tomorrow, on Friday, next week, in June}) = договорились, это точно будет.",
  "note": "По-русски говорят так же: «Завтра я *иду* к врачу» — глагол в настоящем времени, а смысл — будущее.",
  "examples": [
   {
    "en": "We're having a meeting on Tuesday.",
    "ru": "Во вторник у нас собрание."
   },
   {
    "en": "My cousin is arriving tomorrow morning.",
    "ru": "Мой двоюродный брат приезжает завтра утром."
   },
   {
    "en": "I'm not going to the party on Saturday.",
    "ru": "В субботу я не иду на вечеринку."
   },
   {
    "en": "What are you doing next weekend?",
    "ru": "Что ты делаешь в следующие выходные?"
   }
  ]
 },
 "exercises": [
  {
   "type": "highlight",
   "title": "Сейчас или в будущем?",
   "hint": "Смотри на слова «когда»: now, at the moment — сейчас; this weekend, on Sunday, tomorrow, on Monday — будущее.",
   "items": [
    {
     "task": "Нажми на глаголы с -ing, которые рассказывают о *планах на будущее*, а не о том, что происходит сейчас.",
     "text": "Hi Lisa! I'm sitting on the train now. I'm visiting my grandma in Tula this weekend. On Sunday we're having a big family lunch. I'm coming back on Monday morning.",
     "ok": [
      9,
      19,
      25
     ],
     "notes": {
      "3": "*sitting* — сижу в поезде прямо сейчас (now). Это не будущее."
     },
     "why": "Планы: I'm visiting my grandma *this weekend*, we're having lunch *on Sunday*, I'm coming back *on Monday*. Сейчас: I'm sitting on the train *now*.",
     "retry": {
      "task": "Нажми на глаголы с -ing, которые рассказывают о *планах на будущее*, а не о том, что происходит сейчас.",
      "text": "Hi Dan! I'm doing my homework at the moment. Tomorrow I'm playing in a chess tournament at school. My parents are coming to watch. After that we're going out for pizza.",
      "ok": [
       11,
       21,
       27
      ],
      "notes": {
       "3": "*doing* — делаю уроки прямо сейчас (at the moment). Это не будущее."
      },
      "why": "Планы на завтра: I'm playing in a tournament *tomorrow*, my parents are coming, we're going out for pizza *after that*. Сейчас: I'm doing my homework *at the moment*."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Договорились заранее и знаем, когда, — am / is / are + -ing.",
   "items": [
    {
     "q": "Mila can't come to the cinema tonight. She ___ to her best friend's birthday party.",
     "opts": [
      {
       "t": "is going",
       "ok": true,
       "why": "Мила уже договорилась пойти на день рождения сегодня вечером: *is going*."
      },
      {
       "t": "goes",
       "why": "goes — так говорят о том, что бывает всегда, обычно. А это план на сегодня: *is going*."
      },
      {
       "t": "go",
       "why": "Mila — она (she), и это план: нужно *is going*."
      }
     ],
     "retry": {
      "q": "I can't play football on Saturday. I ___ my grandma in the country.",
      "opts": [
       {
        "t": "am visiting",
        "ok": true,
        "why": "Уже договорились поехать к бабушке в субботу: *am visiting*."
       },
       {
        "t": "visit",
        "why": "I visit — «я (обычно) навещаю». А это план на субботу: *am visiting*."
       },
       {
        "t": "is visiting",
        "why": "С I нужно am, а не is: *I am visiting*."
       }
      ]
     }
    },
    {
     "q": "Sorry, I can't help you on Friday. I ___ my aunt at the airport at six.",
     "opts": [
      {
       "t": "am meeting",
       "ok": true,
       "why": "Уже договорились встретить тётю в пятницу в шесть: *am meeting*."
      },
      {
       "t": "meet",
       "why": "I meet — «я (обычно) встречаю». А это план на пятницу: *am meeting*."
      },
      {
       "t": "meets",
       "why": "С I окончание -s не ставят, и это план: *am meeting*."
      }
     ],
     "retry": {
      "q": "We can't come to your party. We ___ to the theatre that evening.",
      "opts": [
       {
        "t": "are going",
        "ok": true,
        "why": "Уже решили идти в театр в тот вечер: *are going*."
       },
       {
        "t": "go",
        "why": "We go — «мы (обычно) ходим». А это план: *are going*."
       },
       {
        "t": "goes",
        "why": "С we окончание -s не ставят, и это план: *are going*."
       }
      ]
     }
    },
    {
     "q": "___ Kate to the concert tonight?",
     "opts": [
      {
       "t": "Are you taking",
       "ok": true,
       "why": "Спрашиваем о планах на вечер: *Are you taking* Kate …?"
      },
      {
       "t": "Do you take",
       "why": "Do you take …? — «Ты (обычно) берёшь …?». О плане на вечер — *Are you taking*."
      },
      {
       "t": "You are taking",
       "why": "В вопросе are стоит перед you: *Are you taking*."
      }
     ],
     "retry": {
      "q": "___ to the school play tomorrow?",
      "opts": [
       {
        "t": "Are your parents coming",
        "ok": true,
        "why": "Спрашиваем о планах на завтра: *Are your parents coming*?"
       },
       {
        "t": "Do your parents come",
        "why": "Do … come? — «(Обычно) приходят?». О плане на завтра — *Are your parents coming*."
       },
       {
        "t": "Is your parents coming",
        "why": "your parents — они (they), поэтому *Are*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "hint": "План с точным временем: am / is / are + глагол с -ing. Проверь, нужно ли удвоить букву.",
   "items": [
    {
     "q": "We ___ (fly) to St Petersburg next Friday. We've already got the tickets!",
     "answers": [
      "are flying",
      "'re flying"
     ],
     "why": "Билеты куплены, день известен — это договорённость: *are flying*.",
     "wrong": [
      {
       "a": [
        "fly"
       ],
       "why": "We fly — «мы (обычно) летаем». А это план на пятницу: *are flying*."
      },
      {
       "a": [
        "is flying"
       ],
       "why": "С we нужно are: *are flying*."
      },
      {
       "a": [
        "are fly",
        "are fliing"
       ],
       "why": "После are — глагол с -ing; у fly просто добавляем -ing: *flying*."
      }
     ],
     "other": "Нужно два слова: are + fly с -ing.",
     "retry": {
      "q": "Guess what! My sister ___ (get) married in June!",
      "answers": [
       "is getting",
       "'s getting"
      ],
      "why": "Свадьба уже назначена на июнь — договорённость: *is getting*. У get перед -ing удваиваем t.",
      "wrong": [
       {
        "a": [
         "gets"
        ],
        "why": "gets — так говорят о том, что бывает обычно. А свадьба назначена на июнь: *is getting*."
       },
       {
        "a": [
         "is geting"
        ],
        "why": "get — короткий, кончается на гласную + согласную: t удваиваем — *getting*."
       },
       {
        "a": [
         "are getting"
        ],
        "why": "my sister — она одна (she), поэтому *is getting*."
       }
      ],
      "other": "Нужно два слова: is + get с -ing (не забудь удвоить t)."
     }
    },
    {
     "q": "I ___ (not / go) to the party on Saturday — I've got a match.",
     "answers": [
      "am not going",
      "'m not going"
     ],
     "why": "Решено: в субботу не иду. Отрицание: *am not going*.",
     "wrong": [
      {
       "a": [
        "don't go"
       ],
       "why": "I don't go — «я (обычно) не хожу». А это план на субботу: *am not going*."
      },
      {
       "a": [
        "not going"
       ],
       "why": "Без am нельзя: *am not going*."
      },
      {
       "a": [
        "isn't going",
        "aren't going"
       ],
       "why": "С I нужно am: *am not going*."
      }
     ],
     "other": "Нужно: am not + go с -ing.",
     "retry": {
      "q": "Ben ___ (not / come) to football tomorrow. He's ill.",
      "answers": [
       "isn't coming",
       "is not coming",
       "'s not coming"
      ],
      "why": "Уже известно: завтра Бен не придёт. Отрицание: *isn't coming*.",
      "wrong": [
       {
        "a": [
         "doesn't come"
        ],
        "why": "doesn't come — «(обычно) не приходит». А это про завтра: *isn't coming*."
       },
       {
        "a": [
         "not coming"
        ],
        "why": "Без is нельзя: *isn't coming*."
       },
       {
        "a": [
         "aren't coming"
        ],
        "why": "Ben — он один, поэтому *isn't coming*."
       }
      ],
      "other": "Нужно: isn't + come с -ing."
     }
    },
    {
     "q": "We ___ (have) a meeting with the head teacher on Tuesday.",
     "answers": [
      "are having",
      "'re having"
     ],
     "why": "Собрание назначено на вторник: *are having*.",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "We have — «у нас (обычно) бывает». А собрание назначено на вторник: *are having*."
      },
      {
       "a": [
        "is having"
       ],
       "why": "С we нужно are: *are having*."
      },
      {
       "a": [
        "are haveing"
       ],
       "why": "У have перед -ing e выпадает: *having*."
      }
     ],
     "other": "Нужно два слова: are + have с -ing.",
     "retry": {
      "q": "Dad ___ (take) us to the zoo on Sunday. He promised!",
      "answers": [
       "is taking",
       "'s taking"
      ],
      "why": "Папа обещал — договорились на воскресенье: *is taking*.",
      "wrong": [
       {
        "a": [
         "takes"
        ],
        "why": "takes — об обычном. А это план на воскресенье: *is taking*."
       },
       {
        "a": [
         "is takeing"
        ],
        "why": "У take перед -ing e выпадает: *taking*."
       },
       {
        "a": [
         "are taking"
        ],
        "why": "Dad — он один, поэтому *is taking*."
       }
      ],
      "other": "Нужно два слова: is + take с -ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Планы на субботу",
   "hint": "О планах спрашивают и отвечают в Present Continuous: What are you doing …? — I'm …ing.",
   "items": [
    {
     "names": [
      "Emma",
      "Leo"
     ],
     "scene": "Эмма звонит Лео в четверг.",
     "lines": [
      {
       "who": 0,
       "t": "Hi Leo! What ___ on Saturday?",
       "opts": [
        {
         "t": "are you doing",
         "ok": true,
         "why": "Спрашиваем о планах: *What are you doing on Saturday?*"
        },
        {
         "t": "do you do",
         "why": "What do you do on Saturday? — «Что ты обычно делаешь по субботам?». О планах на эту субботу — *are you doing*."
        },
        {
         "t": "you are doing",
         "why": "В вопросе are стоит перед you: *are you doing*."
        }
       ]
      },
      {
       "who": 1,
       "t": "In the morning I ___ my cousin at the station. He's coming from Moscow.",
       "opts": [
        {
         "t": "am meeting",
         "ok": true,
         "why": "Договорились встретить брата в субботу утром: *am meeting*."
        },
        {
         "t": "meet",
         "why": "I meet — «я (обычно) встречаю». А это план на субботу: *am meeting*."
        },
        {
         "t": "meeting",
         "why": "Без am нельзя: *I am meeting*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And in the afternoon?"
      },
      {
       "who": 1,
       "t": "Nothing special. Why?"
      },
      {
       "who": 0,
       "t": "Some friends and I ___ to the new sports centre at three. Do you want to come?",
       "opts": [
        {
         "t": "are going",
         "ok": true,
         "why": "Some friends and I — это мы (we), уже договорились: *are going*."
        },
        {
         "t": "is going",
         "why": "Some friends and I — несколько человек (we), поэтому *are*, а не is."
        },
        {
         "t": "go",
         "why": "go — так говорят об обычном. А это план на субботу, в три: *are going*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Sure! See you there!"
      }
     ],
     "why": "Планы: What are you doing on Saturday? — I am meeting my cousin. — We are going to the sports centre at three.",
     "retry": {
      "names": [
       "Kate",
       "Max"
      ],
      "scene": "Кейт и Макс договариваются о выходных.",
      "lines": [
       {
        "who": 0,
        "t": "Max, ___ anything on Sunday?",
        "opts": [
         {
          "t": "are you doing",
          "ok": true,
          "why": "Спрашиваем о планах на воскресенье: *are you doing*."
         },
         {
          "t": "do you do",
          "why": "do you do — об обычном. О планах на воскресенье — *are you doing*."
         },
         {
          "t": "you are doing",
          "why": "В вопросе are стоит перед you: *are you doing*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, my dad ___ me to a football match in the afternoon.",
        "opts": [
         {
          "t": "is taking",
          "ok": true,
          "why": "Папа уже договорился повести его на матч: *is taking*. У take e выпадает."
         },
         {
          "t": "takes",
          "why": "takes — об обычном. А это план на воскресенье: *is taking*."
         },
         {
          "t": "is takeing",
          "why": "У take перед -ing e выпадает: *taking*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh. And in the morning?"
       },
       {
        "who": 1,
        "t": "I'm free. Why?"
       },
       {
        "who": 0,
        "t": "Anna and I ___ a picnic in the park at eleven. Join us!",
        "opts": [
         {
          "t": "are having",
          "ok": true,
          "why": "Anna and I — мы (we), договорились на одиннадцать: *are having*."
         },
         {
          "t": "am having",
          "why": "Anna and I — двое (we), поэтому *are*, а не am."
         },
         {
          "t": "have",
          "why": "have — об обычном. А это план на воскресенье: *are having*."
         }
        ]
       }
      ],
      "why": "Планы: Are you doing anything on Sunday? — My dad is taking me to a match. — We are having a picnic at eleven."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи о плане",
   "hint": "Кто + am / is / are + глагол с -ing + когда. Остальные слова — в том же порядке.",
   "items": [
    {
     "src": "I / meet / Tom / after school tomorrow",
     "task": "Составь предложение: вы с Томом уже договорились.",
     "answers": [
      "I'm meeting Tom after school tomorrow.",
      "I am meeting Tom after school tomorrow.",
      "Tomorrow I'm meeting Tom after school.",
      "Tomorrow I am meeting Tom after school."
     ],
     "why": "Договорились: *I'm meeting* Tom after school tomorrow.",
     "wrong": [
      {
       "a": [
        "I meet Tom after school tomorrow."
       ],
       "why": "I meet — об обычном. Договорённость — *I'm meeting*."
      },
      {
       "a": [
        "I'm meet Tom after school tomorrow.",
        "I am meet Tom after school tomorrow."
       ],
       "why": "После am — глагол с -ing: *meeting*."
      },
      {
       "a": [
        "I meeting Tom after school tomorrow."
       ],
       "why": "Без am нельзя: *I'm meeting*."
      }
     ],
     "other": "Начни с I'm meeting Tom …",
     "retry": {
      "src": "my parents / fly / to Kazan / next Monday",
      "task": "Составь предложение: билеты уже куплены.",
      "answers": [
       "My parents are flying to Kazan next Monday.",
       "Next Monday my parents are flying to Kazan."
      ],
      "why": "Билеты куплены — договорённость: My parents *are flying* to Kazan next Monday.",
      "wrong": [
       {
        "a": [
         "My parents fly to Kazan next Monday."
        ],
        "why": "fly — об обычном. Договорённость — *are flying*."
       },
       {
        "a": [
         "My parents is flying to Kazan next Monday."
        ],
        "why": "my parents — они (they), поэтому *are flying*."
       },
       {
        "a": [
         "My parents are fly to Kazan next Monday."
        ],
        "why": "После are — глагол с -ing: *flying*."
       }
      ],
      "other": "Начни с My parents are flying …"
     }
    },
    {
     "src": "we / have / a picnic / on Saturday",
     "task": "Составь предложение: пикник уже решён.",
     "answers": [
      "We're having a picnic on Saturday.",
      "We are having a picnic on Saturday.",
      "On Saturday we're having a picnic.",
      "On Saturday we are having a picnic."
     ],
     "why": "Договорённость: *We're having* a picnic on Saturday.",
     "wrong": [
      {
       "a": [
        "We have a picnic on Saturday."
       ],
       "why": "We have — об обычном. Договорённость — *We're having*."
      },
      {
       "a": [
        "We're haveing a picnic on Saturday.",
        "We are haveing a picnic on Saturday."
       ],
       "why": "У have перед -ing e выпадает: *having*."
      }
     ],
     "other": "Начни с We're having …",
     "retry": {
      "src": "Kate / not / come / to school / tomorrow",
      "task": "Составь предложение: уже известно, что Кейт завтра не придёт.",
      "answers": [
       "Kate isn't coming to school tomorrow.",
       "Kate is not coming to school tomorrow.",
       "Kate's not coming to school tomorrow."
      ],
      "why": "Решено заранее: Kate *isn't coming* to school tomorrow.",
      "wrong": [
       {
        "a": [
         "Kate doesn't come to school tomorrow."
        ],
        "why": "doesn't come — об обычном. О решённом будущем — *isn't coming*."
       },
       {
        "a": [
         "Kate not coming to school tomorrow."
        ],
        "why": "Без is нельзя: *isn't coming*."
       }
      ],
      "other": "Начни с Kate isn't coming …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Есть слово про будущее (tonight, on Friday, at 6 tomorrow) — значит, это план. Look!, Shh!, now — это прямо сейчас.",
   "items": [
    {
     "q": "Три предложения — о планах на будущее, а одно — о том, что происходит прямо сейчас. Какое лишнее?",
     "why": "О будущем: tonight, on Friday, at six tomorrow. Shh! — прямо сейчас.",
     "cards": [
      {
       "t": "Shh! The baby is sleeping.",
       "ok": true,
       "why": "*Shh!* — малыш спит прямо сейчас. Это не план на будущее."
      },
      {
       "t": "I'm meeting Kate tonight.",
       "why": "*tonight* — план на сегодняшний вечер."
      },
      {
       "t": "We're flying to Sochi on Friday.",
       "why": "*on Friday* — план на пятницу."
      },
      {
       "t": "Dad is picking us up at six tomorrow.",
       "why": "*at six tomorrow* — договорились на завтра."
      }
     ],
     "retry": {
      "q": "Три предложения — о планах на будущее, а одно — о том, что происходит прямо сейчас. Какое лишнее?",
      "why": "О будущем: tomorrow, next week, on Sunday. Look! — прямо сейчас.",
      "cards": [
       {
        "t": "Look! Max is dancing!",
        "ok": true,
        "why": "*Look!* — Макс танцует прямо сейчас. Это не план."
       },
       {
        "t": "What are you doing tomorrow?",
        "why": "*tomorrow* — спрашиваем о планах на завтра."
       },
       {
        "t": "My aunt is coming next week.",
        "why": "*next week* — тётя приедет на следующей неделе."
       },
       {
        "t": "We're playing tennis on Sunday.",
        "why": "*on Sunday* — договорились на воскресенье."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Кто + am / is / are + глагол с -ing + куда + когда. В вопросе am / is / are ставим перед тем, кто делает.",
   "items": [
    {
     "ru": "В субботу мы идём в театр.",
     "words": [
      "We're",
      "going",
      "to",
      "the",
      "theatre",
      "on",
      "Saturday"
     ],
     "extra": [
      "go"
     ],
     "answer": "We're going to the theatre on Saturday.",
     "alt": [
      "On Saturday we're going to the theatre."
     ],
     "why": "План на субботу: *We're going*.",
     "extraWhy": {
      "go": "После we're нужен глагол с -ing: *going*."
     },
     "wrong": [
      {
       "a": "We're going on Saturday to the theatre",
       "why": "Сначала куда (to the theatre), потом когда (on Saturday)."
      }
     ],
     "other": "Начни с We're going to …",
     "retry": {
      "ru": "Что ты делаешь сегодня вечером?",
      "words": [
       "What",
       "are",
       "you",
       "doing",
       "this",
       "evening?"
      ],
      "extra": [
       "do"
      ],
      "answer": "What are you doing this evening?",
      "why": "Спрашиваем о планах: *What are you doing* this evening?",
      "extraWhy": {
       "do": "О планах спрашивают с -ing: are you *doing*."
      },
      "wrong": [
       {
        "a": "What you are doing this evening?",
        "why": "В вопросе are стоит перед you: *What are you doing*?"
       }
      ],
      "other": "Начни с What are you …"
     }
    },
    {
     "ru": "Мои двоюродные братья приезжают в пятницу.",
     "words": [
      "My",
      "cousins",
      "are",
      "arriving",
      "on",
      "Friday."
     ],
     "extra": [
      "arrive"
     ],
     "answer": "My cousins are arriving on Friday.",
     "alt": [
      "On Friday my cousins are arriving."
     ],
     "why": "Приезд уже решён: My cousins *are arriving*.",
     "extraWhy": {
      "arrive": "После are нужен глагол с -ing: *arriving*."
     },
     "wrong": [
      {
       "a": "My cousins arriving are on Friday.",
       "why": "Сначала are, потом глагол с -ing: *are arriving*."
      }
     ],
     "other": "Начни с My cousins are …",
     "retry": {
      "ru": "Ты идёшь завтра на вечеринку к Ане?",
      "words": [
       "Are",
       "you",
       "going",
       "to",
       "Ann's",
       "party",
       "tomorrow?"
      ],
      "extra": [
       "go"
      ],
      "answer": "Are you going to Ann's party tomorrow?",
      "why": "Спрашиваем о планах: *Are you going* …?",
      "extraWhy": {
       "go": "О планах спрашивают с -ing: are you *going*."
      },
      "wrong": [
       {
        "a": "You are going to Ann's party tomorrow?",
        "why": "В вопросе are стоит в начале, перед you: *Are you going*?"
       }
      ],
      "other": "Начни с Are you …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "План с «когда»: am / is / are + -ing. Не пропусти am / is / are и не забудь -ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Договорённость о будущем: am / is / are + -ing + когда.",
     "rows": [
      {
       "s": "We're having a meeting on Tuesday.",
       "ok": true,
       "why": "Собрание назначено на вторник: we're having. Всё верно.",
       "brief": "Договорённость — we're having."
      },
      {
       "s": "I visit my grandparents next weekend.",
       "ok": false,
       "why": "Это план на выходные: *I'm visiting* my grandparents next weekend.",
       "brief": "Нужно I'm visiting."
      },
      {
       "s": "Is Tom coming to your party tomorrow?",
       "ok": true,
       "why": "Вопрос о планах: Is Tom coming …? Всё верно.",
       "brief": "Вопрос о планах — Is Tom coming."
      },
      {
       "s": "My cousin are arriving on Friday.",
       "ok": false,
       "why": "my cousin — один человек (he / she): My cousin *is arriving*.",
       "brief": "Нужно is arriving."
      },
      {
       "s": "She's starting her new job in May.",
       "ok": true,
       "why": "Работа начнётся в мае, всё решено: she's starting. Всё верно.",
       "brief": "Договорённость — she's starting."
      },
      {
       "s": "We going to the dentist at four tomorrow.",
       "ok": false,
       "why": "Без are нельзя: *We're going* to the dentist.",
       "brief": "Нужно We're going."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Договорённость о будущем: am / is / are + -ing + когда.",
      "rows": [
       {
        "s": "I'm seeing the doctor on Monday.",
        "ok": true,
        "why": "Записан к врачу на понедельник: I'm seeing the doctor (= у меня приём). Всё верно.",
        "brief": "Договорённость — I'm seeing."
       },
       {
        "s": "Ann having a party on Saturday.",
        "ok": false,
        "why": "Без is нельзя: Ann *is having* a party on Saturday.",
        "brief": "Нужно is having."
       },
       {
        "s": "Are you doing anything tonight?",
        "ok": true,
        "why": "Вопрос о планах на вечер: Are you doing …? Всё верно.",
        "brief": "Вопрос о планах — Are you doing."
       },
       {
        "s": "They're come back next Monday.",
        "ok": false,
        "why": "После they're — глагол с -ing: They're *coming* back.",
        "brief": "Нужно They're coming."
       },
       {
        "s": "We aren't going to the cinema tonight.",
        "ok": true,
        "why": "Решили не ходить сегодня: we aren't going. Всё верно.",
        "brief": "Отрицание — aren't going."
       },
       {
        "s": "Dad is buy a new car next week.",
        "ok": false,
        "why": "После is — глагол с -ing: Dad *is buying*.",
        "brief": "Нужно is buying."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Договорились заранее — нужен Present Continuous: am / is / are + -ing.",
   "items": [
    {
     "s": "My cousins come to stay with us next weekend.",
     "bad": 2,
     "fix": [
      "are coming",
      "'re coming"
     ],
     "why": "Приезд уже решён — договорённость: My cousins *are coming* next weekend.",
     "wrong": [
      {
       "a": [
        "coming"
       ],
       "why": "Одного -ing мало, нужен ещё are: *are coming*."
      },
      {
       "a": [
        "is coming"
       ],
       "why": "my cousins — их несколько (they), поэтому *are coming*."
      }
     ],
     "retry": {
      "s": "I meet my friends at the café after school tomorrow.",
      "bad": 1,
      "fix": [
       "am meeting",
       "'m meeting"
      ],
      "why": "Договорились встретиться завтра: I *am meeting* my friends.",
      "wrong": [
       {
        "a": [
         "meeting"
        ],
        "why": "Одного -ing мало, нужен ещё am: *am meeting*."
       },
       {
        "a": [
         "is meeting",
         "are meeting"
        ],
        "why": "С I нужно am: *am meeting*."
       }
      ]
     }
    },
    {
     "s": "We're meet at the bus stop at nine tomorrow.",
     "bad": 1,
     "fix": [
      "meeting"
     ],
     "why": "После we're нужен глагол с -ing: We're *meeting* at nine tomorrow.",
     "wrong": [
      {
       "a": [
        "meets"
       ],
       "why": "После we're — только глагол с -ing: *meeting*."
      }
     ],
     "retry": {
      "s": "Are you come to my birthday party on Saturday?",
      "bad": 2,
      "fix": [
       "coming"
      ],
      "why": "После Are you нужен глагол с -ing: Are you *coming*?",
      "wrong": [
       {
        "a": [
         "comeing"
        ],
        "why": "У come перед -ing e выпадает: *coming*."
       }
      ]
     }
    },
    {
     "s": "My friends is coming for dinner tonight.",
     "bad": 2,
     "fix": [
      "are"
     ],
     "why": "my friends — они (they), поэтому *are* coming.",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "am — только с I. С my friends (they) — *are*."
      }
     ],
     "retry": {
      "s": "Mum are flying to Paris next week.",
      "bad": 1,
      "fix": [
       "is"
      ],
      "why": "Mum — она (she), поэтому *is* flying.",
      "wrong": [
       {
        "a": [
         "am"
        ],
        "why": "am — только с I. С Mum (she) — *is*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос — ответ",
   "hint": "Смотри на вопросительное слово: What — что, When — когда, Where — где, Who — кто, с кем.",
   "items": [
    {
     "pairs": [
      {
       "l": "What are you doing tonight?",
       "r": "I'm going to the cinema with Ann.",
       "why": "What — что делаешь? — Иду в кино."
      },
      {
       "l": "When is your cousin arriving?",
       "r": "She's arriving on Friday morning.",
       "why": "When — когда? — В пятницу утром."
      },
      {
       "l": "Where are you having your birthday party?",
       "r": "We're having it at a café in the park.",
       "why": "Where — где? — В кафе в парке."
      },
      {
       "l": "Who are you meeting after school?",
       "r": "I'm meeting Kate and her brother.",
       "why": "Who — с кем? — С Кейт и её братом."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "What is Dan doing on Saturday?",
        "r": "He's playing in a basketball match.",
        "why": "What — что делает? — Играет в баскетбол."
       },
       {
        "l": "When are your grandparents coming?",
        "r": "They're coming next Sunday.",
        "why": "When — когда? — В следующее воскресенье."
       },
       {
        "l": "Where are you going this summer?",
        "r": "We're going to the Black Sea.",
        "why": "Where — куда? — На Чёрное море."
       },
       {
        "l": "Who is Mia going to the concert with?",
        "r": "She's going with her older sister.",
        "why": "Who … with — с кем? — Со старшей сестрой."
       }
      ]
     }
    }
   ]
  }
 ]
};
