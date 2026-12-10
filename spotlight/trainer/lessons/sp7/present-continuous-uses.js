/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-present-continuous-uses",
 "grade": 7,
 "group": "10+",
 "module": "Module 1 · Lifestyles",
 "topic": "Present Continuous",
 "title": "Present Continuous: now, at the moment, these days",
 "video": "10+/10+/13+/Present tenses (review) + character and relationships/Present tenses (review) + character and relationships.mp4",
 "memo": {
  "rule": "*Present Continuous* (am / is / are + глагол с -ing) — о том, что происходит *прямо сейчас* или *в эти дни*, временно.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Прямо сейчас",
     "Look! Steve {b:is} cross{o:ing} the road.\nСмотри! Стив переходит дорогу."
    ],
    [
     "В эти дни,\nвременно",
     "I {b:am} read{o:ing} a great book these days.\nСейчас (в эти дни) я читаю классную книгу."
    ]
   ]
  },
  "tables": [
   {
    "title": "Как построить",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "I",
      "I {b:am} work{o:ing}\nя работаю"
     ],
     [
      "he / she / it",
      "She {b:is} work{o:ing}\nона работает"
     ],
     [
      "you / we / they",
      "They {b:are} work{o:ing}\nони работают"
     ]
    ]
   },
   {
    "title": "Слова-подсказки",
    "head": [
     "",
     "Слова"
    ],
    "rows": [
     [
      "Прямо сейчас",
      "{p:now} · {p:right now} · {p:at the moment} · {p:Look!} · {p:Listen!} · {p:Shh!} · {p:still}"
     ],
     [
      "В эти дни",
      "{p:these days} · {p:nowadays} · {p:at present} · {p:today} · {p:this week / month / year}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Look! It snows.",
    "good": "Look! It's snowing.",
    "why": "*Look!* — это происходит прямо сейчас: Present Continuous."
   },
   {
    "bad": "I reading a book now.",
    "good": "I'm reading a book now.",
    "why": "Без *am / is / are* не обойтись."
   },
   {
    "bad": "My mum works from home this week.",
    "good": "My mum is working from home this week.",
    "why": "*this week* — временно, только на этой неделе."
   }
  ],
  "remember": "Сейчас или временно, в эти дни, — {b:am / is / are} + глагол с {o:-ing}.",
  "note": "at the moment, at present — «в данный момент»; nowadays — «в наши дни»; still — «всё ещё»: He's still sleeping.",
  "examples": [
   {
    "en": "Listen! Somebody is knocking at the door.",
    "ru": "Послушай! Кто-то стучит в дверь."
   },
   {
    "en": "I can't talk now. I'm doing my homework.",
    "ru": "Не могу сейчас говорить. Я делаю уроки."
   },
   {
    "en": "Emma is staying with her grandma this month.",
    "ru": "В этом месяце Эмма живёт у бабушки."
   },
   {
    "en": "My brother is learning to drive these days.",
    "ru": "Мой брат сейчас учится водить машину."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Прямо сейчас или временно, в эти дни, — am / is / are + -ing. I — am, he / she / it — is, you / we / they — are.",
   "items": [
    {
     "q": "Shh! The baby ___.",
     "opts": [
      {
       "t": "is sleeping",
       "ok": true,
       "why": "*Shh!* — малыш спит прямо сейчас: *is sleeping*."
      },
      {
       "t": "sleeps",
       "why": "*sleeps* — «спит вообще, обычно». А Shh! говорит о том, что сейчас: *is sleeping*."
      },
      {
       "t": "sleeping",
       "why": "Без *is* не обойтись: *is sleeping*."
      }
     ],
     "retry": {
      "q": "Listen! Somebody ___ at the door.",
      "opts": [
       {
        "t": "is knocking",
        "ok": true,
        "why": "*Listen!* — стучат прямо сейчас: *is knocking*."
       },
       {
        "t": "knocks",
        "why": "*knocks* — «стучит обычно». А Listen! говорит о том, что сейчас: *is knocking*."
       },
       {
        "t": "knocking",
        "why": "Без *is* не обойтись: *is knocking*."
       }
      ]
     }
    },
    {
     "q": "My parents ___ our kitchen this month, so we're eating in the living room.",
     "opts": [
      {
       "t": "are painting",
       "ok": true,
       "why": "*this month* — временно, в этот период: *are painting*."
      },
      {
       "t": "paint",
       "why": "*paint* — «красят обычно, всегда». А кухню красят только в этом месяце: *are painting*."
      },
      {
       "t": "is painting",
       "why": "My parents — «они»: нужно *are*, а не is."
      }
     ],
     "retry": {
      "q": "These days my brother ___ to drive.",
      "opts": [
       {
        "t": "is learning",
        "ok": true,
        "why": "*These days* — временно, в этот период: *is learning*."
       },
       {
        "t": "learns",
        "why": "*learns* — «учится всегда, обычно». А брат учится водить только в этот период: *is learning*."
       },
       {
        "t": "are learning",
        "why": "My brother — «он»: нужно *is*, а не are."
       }
      ]
     }
    },
    {
     "q": "Look! That man ___ the road at a red light!",
     "opts": [
      {
       "t": "is crossing",
       "ok": true,
       "why": "*Look!* — переходит прямо сейчас: *is crossing*."
      },
      {
       "t": "crosses",
       "why": "*crosses* — «переходит обычно». А Look! говорит о том, что сейчас: *is crossing*."
      },
      {
       "t": "cross",
       "why": "Нужно am / is / are + -ing: *is crossing*."
      }
     ],
     "retry": {
      "q": "Look! Those kids ___ their bikes without helmets!",
      "opts": [
       {
        "t": "are riding",
        "ok": true,
        "why": "*Look!* — едут прямо сейчас: *are riding*."
       },
       {
        "t": "ride",
        "why": "*ride* — «катаются обычно». А Look! говорит о том, что сейчас: *are riding*."
       },
       {
        "t": "is riding",
        "why": "Those kids — «они»: нужно *are*, а не is."
       }
      ]
     }
    },
    {
     "q": "Mum isn't here. She ___ the shopping at the moment.",
     "opts": [
      {
       "t": "is doing",
       "ok": true,
       "why": "*at the moment* — прямо сейчас: *is doing*."
      },
      {
       "t": "does",
       "why": "*does* — «делает обычно». А at the moment — прямо сейчас: *is doing*."
      },
      {
       "t": "are doing",
       "why": "She — «она»: нужно *is*, а не are."
      }
     ],
     "retry": {
      "q": "I can't talk now. I ___ my homework.",
      "opts": [
       {
        "t": "am doing",
        "ok": true,
        "why": "*now* — прямо сейчас: *am doing*."
       },
       {
        "t": "do",
        "why": "*do* — «делаю обычно». А now — прямо сейчас: *am doing*."
       },
       {
        "t": "is doing",
        "why": "С *I* — *am*: am doing."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Сейчас или в эти дни?",
   "say": "Все предложения — в Present Continuous. Разложи их: действие идёт прямо в эту минуту или только в этот период?",
   "hint": "Look!, Listen!, Shh!, Hurry up! — прямо сейчас. this week, this month, these days — временно, в этот период.",
   "items": [
    {
     "cols": [
      "Прямо сейчас",
      "В эти дни, временно"
     ],
     "why": "Present Continuous бывает и о том, что идёт прямо сейчас, и о том, что временно происходит в эти дни.",
     "cards": [
      {
       "t": "Look! The bus is coming.",
       "c": 0,
       "why": "*Look!* — прямо сейчас."
      },
      {
       "t": "Ann is staying with her grandparents this month.",
       "c": 1,
       "why": "*this month* — временно, только этот месяц."
      },
      {
       "t": "Be quiet! I'm talking on the phone.",
       "c": 0,
       "why": "*Be quiet!* — разговор идёт прямо сейчас."
      },
      {
       "t": "My dad is working in Moscow this year.",
       "c": 1,
       "why": "*this year* — временно, только этот год."
      },
      {
       "t": "Listen! Someone is singing next door.",
       "c": 0,
       "why": "*Listen!* — прямо сейчас."
      },
      {
       "t": "I'm reading a really good book these days.",
       "c": 1,
       "why": "*these days* — в этот период, не обязательно прямо в эту минуту."
      }
     ],
     "retry": {
      "cols": [
       "Прямо сейчас",
       "В эти дни, временно"
      ],
      "why": "Present Continuous бывает и о том, что идёт прямо сейчас, и о том, что временно происходит в эти дни.",
      "cards": [
       {
        "t": "Shh! The baby is sleeping.",
        "c": 0,
        "why": "*Shh!* — прямо сейчас."
       },
       {
        "t": "We're staying in a hotel this week.",
        "c": 1,
        "why": "*this week* — временно, только эту неделю."
       },
       {
        "t": "Hurry up! Everyone is waiting for you.",
        "c": 0,
        "why": "*Hurry up!* — ждут прямо сейчас."
       },
       {
        "t": "My sister is learning Spanish this term.",
        "c": 1,
        "why": "*this term* — временно, только в этой четверти."
       },
       {
        "t": "Look! It's starting to rain.",
        "c": 0,
        "why": "*Look!* — прямо сейчас."
       },
       {
        "t": "Tom is training for a marathon these days.",
        "c": 1,
        "why": "*these days* — в этот период, не обязательно прямо в эту минуту."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Present Continuous. Сокращения (isn't, aren't) тоже засчитаем.",
   "hint": "am / is / are + глагол с -ing. I — am, he / she / it — is, you / we / they — are.",
   "items": [
    {
     "q": "Look! The children ___ (play) in the snow.",
     "answers": [
      "are playing"
     ],
     "why": "*Look!* — прямо сейчас. The children — «они»: *are playing*.",
     "wrong": [
      {
       "a": [
        "is playing"
       ],
       "why": "The children — «они»: нужно *are*, а не is."
      },
      {
       "a": [
        "play"
       ],
       "why": "*Look!* — это происходит прямо сейчас: *are playing*."
      },
      {
       "a": [
        "playing"
       ],
       "why": "Без *are* не обойтись: *are playing*."
      }
     ],
     "other": "Нужно are + глагол с -ing.",
     "retry": {
      "q": "Listen! The birds ___ (sing).",
      "answers": [
       "are singing"
      ],
      "why": "*Listen!* — прямо сейчас. The birds — «они»: *are singing*.",
      "wrong": [
       {
        "a": [
         "is singing"
        ],
        "why": "The birds — «они»: нужно *are*, а не is."
       },
       {
        "a": [
         "sing"
        ],
        "why": "*Listen!* — это происходит прямо сейчас: *are singing*."
       },
       {
        "a": [
         "singing"
        ],
        "why": "Без *are* не обойтись: *are singing*."
       }
      ],
      "other": "Нужно are + глагол с -ing."
     }
    },
    {
     "q": "My uncle ___ (stay) with us this week.",
     "answers": [
      "is staying"
     ],
     "why": "*this week* — временно. My uncle — «он»: *is staying*.",
     "wrong": [
      {
       "a": [
        "stays"
       ],
       "why": "*this week* — только на этой неделе, временно: *is staying*."
      },
      {
       "a": [
        "are staying"
       ],
       "why": "My uncle — «он»: нужно *is*, а не are."
      },
      {
       "a": [
        "staying"
       ],
       "why": "Без *is* не обойтись: *is staying*."
      }
     ],
     "other": "Нужно is + глагол с -ing.",
     "retry": {
      "q": "Sam ___ (work) at a café this summer.",
      "answers": [
       "is working"
      ],
      "why": "*this summer* — временно. Sam — «он»: *is working*.",
      "wrong": [
       {
        "a": [
         "works"
        ],
        "why": "*this summer* — только этим летом, временно: *is working*."
       },
       {
        "a": [
         "are working"
        ],
        "why": "Sam — «он»: нужно *is*, а не are."
       },
       {
        "a": [
         "working"
        ],
        "why": "Без *is* не обойтись: *is working*."
       }
      ],
      "other": "Нужно is + глагол с -ing."
     }
    },
    {
     "q": "I ___ (not / watch) TV at the moment — I'm reading.",
     "answers": [
      "am not watching",
      "'m not watching"
     ],
     "why": "*at the moment* — прямо сейчас. С I: *am not watching*.",
     "wrong": [
      {
       "a": [
        "don't watch"
       ],
       "why": "*don't watch* — «не смотрю вообще». А at the moment — прямо сейчас: *am not watching*."
      },
      {
       "a": [
        "isn't watching",
        "is not watching",
        "aren't watching",
        "are not watching"
       ],
       "why": "С *I* — *am*: am not watching."
      }
     ],
     "other": "Нужно am not + глагол с -ing.",
     "retry": {
      "q": "Dad ___ (not / drive) today — his car is at the garage.",
      "answers": [
       "isn't driving",
       "is not driving"
      ],
      "why": "*today* — только сегодня, временно. Dad — «он»: *isn't driving*.",
      "wrong": [
       {
        "a": [
         "doesn't drive",
         "does not drive"
        ],
        "why": "*doesn't drive* — «не водит вообще». А папа не за рулём только сегодня: *isn't driving*."
       },
       {
        "a": [
         "aren't driving",
         "are not driving"
        ],
        "why": "Dad — «он»: нужно *isn't*, а не aren't."
       }
      ],
      "other": "Нужно isn't + глагол с -ing."
     }
    },
    {
     "q": "Mum ___ (make) dinner now.",
     "answers": [
      "is making"
     ],
     "why": "*now* — прямо сейчас. Mum — «она»: *is making*. У make перед -ing буква e уходит.",
     "wrong": [
      {
       "a": [
        "is makeing"
       ],
       "why": "Перед -ing немое e на конце уходит: make → *making*."
      },
      {
       "a": [
        "makes"
       ],
       "why": "*now* — прямо сейчас: *is making*."
      }
     ],
     "other": "Нужно is + глагол с -ing.",
     "retry": {
      "q": "Kate ___ (write) a letter to her pen friend at the moment.",
      "answers": [
       "is writing"
      ],
      "why": "*at the moment* — прямо сейчас. Kate — «она»: *is writing*. У write перед -ing буква e уходит.",
      "wrong": [
       {
        "a": [
         "is writeing"
        ],
        "why": "Перед -ing немое e на конце уходит: write → *writing*."
       },
       {
        "a": [
         "writes"
        ],
        "why": "*at the moment* — прямо сейчас: *is writing*."
       }
      ],
      "other": "Нужно is + глагол с -ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Звонок из деревни",
   "hint": "Прямо сейчас или временно, в эти дни, — am / is / are + -ing.",
   "items": [
    {
     "names": [
      "Jack",
      "Emma"
     ],
     "scene": "Джек звонит подруге Эмме. Она уехала на месяц к бабушке в деревню.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Emma! What are you doing?"
      },
      {
       "who": 1,
       "t": "Hi! I ___ the chickens. Can you hear them?",
       "opts": [
        {
         "t": "am feeding",
         "ok": true,
         "why": "Эмма кормит кур прямо сейчас, во время разговора: *am feeding*."
        },
        {
         "t": "feed",
         "why": "*feed* — «кормлю обычно». А Эмма делает это прямо сейчас: *am feeding*."
        },
        {
         "t": "is feeding",
         "why": "С *I* — *am*: am feeding."
        }
       ]
      },
      {
       "who": 0,
       "t": "Chickens? Where are you?"
      },
      {
       "who": 1,
       "t": "I ___ with my grandma in the country this month.",
       "opts": [
        {
         "t": "am staying",
         "ok": true,
         "why": "*this month* — временно: *am staying*."
        },
        {
         "t": "stay",
         "why": "Эмма живёт там не всегда, а только этот месяц: *am staying*."
        },
        {
         "t": "staying",
         "why": "Без *am* не обойтись: *am staying*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! And where are your parents?"
      },
      {
       "who": 1,
       "t": "They ___ in Spain these days. Dad has a big project there.",
       "opts": [
        {
         "t": "are working",
         "ok": true,
         "why": "*these days* — временно: *are working*."
        },
        {
         "t": "work",
         "why": "Родители работают в Испании только в этот период: *are working*."
        },
        {
         "t": "is working",
         "why": "They — «они»: нужно *are*, а не is."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wow! Oh, sorry, I must go — Mum ___ me for dinner!",
       "opts": [
        {
         "t": "is calling",
         "ok": true,
         "why": "Мама зовёт прямо сейчас: *is calling*."
        },
        {
         "t": "calls",
         "why": "*calls* — «зовёт обычно». А мама зовёт прямо сейчас: *is calling*."
        },
        {
         "t": "are calling",
         "why": "Mum — «она»: нужно *is*, а не are."
        }
       ]
      }
     ],
     "why": "Что Эмма делает прямо сейчас и где семья живёт временно, в этот месяц, — Present Continuous.",
     "retry": {
      "names": [
       "Tom",
       "Lucy"
      ],
      "scene": "Том переписывается с Люси. Она на две недели уехала в летний лагерь на озере.",
      "lines": [
       {
        "who": 0,
        "t": "Hi Lucy! Are you at home?"
       },
       {
        "who": 1,
        "t": "No! I ___ two weeks at a summer camp by the lake.",
        "opts": [
         {
          "t": "am spending",
          "ok": true,
          "why": "*two weeks* — временно: *am spending*."
         },
         {
          "t": "spend",
          "why": "Люси в лагере не всегда, а только две недели: *am spending*."
         },
         {
          "t": "is spending",
          "why": "С *I* — *am*: am spending."
         }
        ]
       },
       {
        "who": 0,
        "t": "Lucky you! What are you doing right now?"
       },
       {
        "who": 1,
        "t": "I ___ on the beach and watching the sunset.",
        "opts": [
         {
          "t": "am sitting",
          "ok": true,
          "why": "*right now* — прямо сейчас: *am sitting*."
         },
         {
          "t": "sit",
          "why": "*sit* — «сижу обычно». А Люси сидит на пляже прямо сейчас: *am sitting*."
         },
         {
          "t": "sitting",
          "why": "Без *am* не обойтись: *am sitting*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And what about your brother?"
       },
       {
        "who": 1,
        "t": "He ___ to swim this week. He's doing really well!",
        "opts": [
         {
          "t": "is learning",
          "ok": true,
          "why": "*this week* — временно: *is learning*."
         },
         {
          "t": "learns",
          "why": "Брат учится плавать только на этой неделе: *is learning*."
         },
         {
          "t": "are learning",
          "why": "He — «он»: нужно *is*, а не are."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! I can't chat now — it ___ and I need to put my bike in the garage.",
        "opts": [
         {
          "t": "is raining",
          "ok": true,
          "why": "Дождь идёт прямо сейчас: *is raining*."
         },
         {
          "t": "rains",
          "why": "*rains* — «идёт обычно». А дождь идёт прямо сейчас: *is raining*."
         },
         {
          "t": "raining",
          "why": "Без *is* не обойтись: *is raining*."
         }
        ]
       }
      ],
      "why": "Что Люси делает прямо сейчас и что происходит временно, в эти две недели, — Present Continuous."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Письмо с фермы",
   "hint": "Ищи глагол с -ing, перед которым стоит am / is / are (или 'm, 's, 're).",
   "items": [
    {
     "task": "Нажми на все глаголы с -ing, которые стоят в Present Continuous.",
     "why": "Present Continuous — это am / is / are + глагол с -ing. Не всякое слово на -ing — глагол: morning, evening — это «утро» и «вечер».",
     "text": "Hi Mark! I'm writing to you from my aunt's farm. It's a lovely morning and I'm sitting in the garden. Uncle Bob is milking the cows and my cousins are building a tree house. I'm having a great time this week!",
     "ok": [
      3,
      16,
      23,
      30,
      35
     ],
     "notes": {
      "3": "*I'm writing* — «я пишу».",
      "16": "*I'm sitting* — «я сижу».",
      "23": "*is milking* — «доит».",
      "30": "*are building* — «строят».",
      "35": "*I'm having a great time* — «я отлично провожу время».",
      "13": "*morning* — «утро». Это не глагол, хоть и кончается на -ing.",
      "10": "*It's* = it is, но после него нет глагола с -ing: это не Present Continuous."
     },
     "retry": {
      "task": "Нажми на все глаголы с -ing, которые стоят в Present Continuous.",
      "why": "Present Continuous — это am / is / are + глагол с -ing. Не всякое слово на -ing — глагол: morning, evening — это «утро» и «вечер».",
      "text": "Dear Ann, greetings from London! We're staying in a hotel near the river this week. Right now Dad is reading a newspaper and Mum is looking at the evening sky. I'm sending you a photo!",
      "ok": [
       6,
       19,
       25,
       31
      ],
      "notes": {
       "6": "*We're staying* — «мы живём (временно)».",
       "19": "*is reading* — «читает».",
       "25": "*is looking* — «смотрит».",
       "31": "*I'm sending* — «я посылаю».",
       "28": "*evening* — «вечер». Это не глагол, хоть и кончается на -ing.",
       "2": "*greetings* — «приветы». Это не глагол, хоть и кончается на -ings."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Это происходит сейчас!",
   "say": "Перепиши предложение в Present Continuous и добавь слово в скобках. Сокращения (I'm, he's) тоже засчитаем.",
   "hint": "am / is / are + глагол с -ing. Слово из скобок поставь в конец (или в начало).",
   "items": [
    {
     "src": "Kate walks to school. (now)",
     "task": "Перепиши: Kate …",
     "answers": [
      "Kate is walking to school now.",
      "Kate's walking to school now.",
      "Now Kate is walking to school.",
      "Now Kate's walking to school."
     ],
     "why": "*now* — прямо сейчас: Kate *is walking*.",
     "wrong": [
      {
       "a": [
        "Kate walking to school now."
       ],
       "why": "Без *is* не обойтись: Kate *is walking*."
      },
      {
       "a": [
        "Kate is walk to school now."
       ],
       "why": "После is нужен глагол с -ing: *walking*."
      },
      {
       "a": [
        "Kate walks to school now."
       ],
       "why": "*now* — прямо сейчас: нужен Present Continuous — *is walking*."
      }
     ],
     "other": "Схема: Kate + is + глагол с -ing + to school now.",
     "retry": {
      "src": "We have lunch in the garden. (now)",
      "task": "Перепиши: We …",
      "answers": [
       "We are having lunch in the garden now.",
       "We're having lunch in the garden now.",
       "Now we are having lunch in the garden.",
       "Now we're having lunch in the garden."
      ],
      "why": "*now* — прямо сейчас: We *are having* lunch.",
      "wrong": [
       {
        "a": [
         "We having lunch in the garden now."
        ],
        "why": "Без *are* не обойтись: We *are having*."
       },
       {
        "a": [
         "We is having lunch in the garden now."
        ],
        "why": "We — «мы»: нужно *are*."
       },
       {
        "a": [
         "We have lunch in the garden now."
        ],
        "why": "*now* — прямо сейчас: нужен Present Continuous — *are having*."
       }
      ],
      "other": "Схема: We + are + глагол с -ing + in the garden now."
     }
    },
    {
     "src": "My parents work in the garden. (at the moment)",
     "task": "Перепиши: My parents …",
     "answers": [
      "My parents are working in the garden at the moment.",
      "At the moment my parents are working in the garden."
     ],
     "why": "*at the moment* — прямо сейчас: My parents *are working*.",
     "wrong": [
      {
       "a": [
        "My parents is working in the garden at the moment."
       ],
       "why": "My parents — «они»: нужно *are*."
      },
      {
       "a": [
        "My parents working in the garden at the moment."
       ],
       "why": "Без *are* не обойтись: *are working*."
      }
     ],
     "other": "Схема: My parents + are + глагол с -ing + in the garden at the moment.",
     "retry": {
      "src": "The children swim in the lake. (at the moment)",
      "task": "Перепиши: The children …",
      "answers": [
       "The children are swimming in the lake at the moment.",
       "At the moment the children are swimming in the lake."
      ],
      "why": "*at the moment* — прямо сейчас: The children *are swimming*.",
      "wrong": [
       {
        "a": [
         "The children is swimming in the lake at the moment."
        ],
        "why": "The children — «они»: нужно *are*."
       },
       {
        "a": [
         "The children are swiming in the lake at the moment."
        ],
        "why": "У swim перед -ing буква m удваивается: *swimming*."
       }
      ],
      "other": "Схема: The children + are + глагол с -ing + in the lake at the moment."
     }
    },
    {
     "src": "Dad takes the bus to work. (this week)",
     "task": "Перепиши: Dad …",
     "answers": [
      "Dad is taking the bus to work this week.",
      "Dad's taking the bus to work this week.",
      "This week Dad is taking the bus to work.",
      "This week Dad's taking the bus to work."
     ],
     "why": "*this week* — временно, только на этой неделе: Dad *is taking*.",
     "wrong": [
      {
       "a": [
        "Dad takes the bus to work this week."
       ],
       "why": "*this week* — временно: нужен Present Continuous — *is taking*."
      },
      {
       "a": [
        "Dad is takeing the bus to work this week."
       ],
       "why": "Перед -ing немое e уходит: take → *taking*."
      }
     ],
     "other": "Схема: Dad + is + глагол с -ing + the bus to work this week.",
     "retry": {
      "src": "My sister helps at the animal shelter. (this summer)",
      "task": "Перепиши: My sister …",
      "answers": [
       "My sister is helping at the animal shelter this summer.",
       "My sister's helping at the animal shelter this summer.",
       "This summer my sister is helping at the animal shelter.",
       "This summer my sister's helping at the animal shelter."
      ],
      "why": "*this summer* — временно, только этим летом: My sister *is helping*.",
      "wrong": [
       {
        "a": [
         "My sister helps at the animal shelter this summer."
        ],
        "why": "*this summer* — временно: нужен Present Continuous — *is helping*."
       },
       {
        "a": [
         "My sister are helping at the animal shelter this summer."
        ],
        "why": "My sister — «она»: нужно *is*."
       }
      ],
      "other": "Схема: My sister + is + глагол с -ing + at the animal shelter this summer."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "Сейчас и временно — am / is / are + -ing. Проверь, есть ли am / is / are и подходит ли оно.",
   "items": [
    {
     "q": "Прочитай предложения. Правильно ли они составлены?",
     "labels": [
      "Правильно",
      "Есть ошибка"
     ],
     "rows": [
      {
       "s": "Look! The cat is climbing the tree.",
       "ok": true,
       "why": "Look! — прямо сейчас: *is climbing*. Всё верно.",
       "brief": "Look! — is climbing."
      },
      {
       "s": "Listen! Somebody sings in the garden.",
       "ok": false,
       "why": "Listen! — прямо сейчас: Somebody *is singing* in the garden.",
       "brief": "Listen! — is singing."
      },
      {
       "s": "I'm staying with my cousins this week.",
       "ok": true,
       "why": "this week — временно: *I'm staying*. Всё верно.",
       "brief": "this week — I'm staying."
      },
      {
       "s": "My dad are working in Spain this month.",
       "ok": false,
       "why": "My dad — «он»: My dad *is* working in Spain this month.",
       "brief": "he — is working."
      },
      {
       "s": "Be quiet, please. The baby is sleeping.",
       "ok": true,
       "why": "Прямо сейчас: *is sleeping*. Всё верно.",
       "brief": "Сейчас — is sleeping."
      },
      {
       "s": "We studying for a test at the moment.",
       "ok": false,
       "why": "Без are не обойтись: We *are studying* for a test at the moment.",
       "brief": "Нужно are studying."
      }
     ],
     "why": "Present Continuous — am / is / are + глагол с -ing: о том, что прямо сейчас или временно, в эти дни.",
     "retry": {
      "q": "Прочитай предложения. Правильно ли они составлены?",
      "labels": [
       "Правильно",
       "Есть ошибка"
      ],
      "rows": [
       {
        "s": "Hurry up! The bus is coming.",
        "ok": true,
        "why": "Hurry up! — прямо сейчас: *is coming*. Всё верно.",
        "brief": "Сейчас — is coming."
       },
       {
        "s": "Look! It snows!",
        "ok": false,
        "why": "Look! — прямо сейчас: Look! *It's snowing*!",
        "brief": "Look! — it's snowing."
       },
       {
        "s": "Mum is working from home this week.",
        "ok": true,
        "why": "this week — временно: *is working*. Всё верно.",
        "brief": "this week — is working."
       },
       {
        "s": "The kids is playing in the park now.",
        "ok": false,
        "why": "The kids — «они»: The kids *are* playing in the park now.",
        "brief": "they — are playing."
       },
       {
        "s": "I'm learning to cook these days.",
        "ok": true,
        "why": "these days — временно: *I'm learning*. Всё верно.",
        "brief": "these days — I'm learning."
       },
       {
        "s": "Shh! Dad talking on the phone.",
        "ok": false,
        "why": "Без is не обойтись: Shh! Dad *is talking* on the phone.",
        "brief": "Нужно is talking."
       }
      ],
      "why": "Present Continuous — am / is / are + глагол с -ing: о том, что прямо сейчас или временно, в эти дни."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное (можно два слова).",
   "hint": "Проверь всё по схеме: am / is / are + глагол с -ing. I — am, he / she / it — is, you / we / they — are.",
   "items": [
    {
     "s": "Look! The dog is run after the cat.",
     "bad": 4,
     "fix": [
      "running"
     ],
     "why": "После is нужен глагол с -ing. У run буква n удваивается: *running*.",
     "wrong": [
      {
       "a": [
        "runing"
       ],
       "why": "У run перед -ing буква n удваивается: *running*."
      },
      {
       "a": [
        "runs"
       ],
       "why": "После is нужен глагол с -ing: *running*."
      }
     ],
     "pick": {
      "3": "*is* стоит верно: the dog — «она» (it). Ошибка в другом слове."
     },
     "retry": {
      "s": "Listen! The baby is cry.",
      "bad": 4,
      "fix": [
       "crying"
      ],
      "why": "После is нужен глагол с -ing: *crying*.",
      "wrong": [
       {
        "a": [
         "cries"
        ],
        "why": "После is нужен глагол с -ing: *crying*."
       }
      ],
      "pick": {
       "3": "*is* стоит верно: the baby — «он» (it). Ошибка в другом слове."
      }
     }
    },
    {
     "s": "My cousins is staying with us this week.",
     "bad": 2,
     "fix": [
      "are"
     ],
     "why": "My cousins — «они»: *are* staying.",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "*am* — только с I. My cousins — «они»: *are*."
      }
     ],
     "retry": {
      "s": "Our neighbours is having a party now.",
      "bad": 2,
      "fix": [
       "are"
      ],
      "why": "Our neighbours — «они»: *are* having.",
      "wrong": [
       {
        "a": [
         "am"
        ],
        "why": "*am* — только с I. Our neighbours — «они»: *are*."
       }
      ]
     }
    },
    {
     "s": "At the moment Kate reads a book about Oliver Twist.",
     "bad": 4,
     "fix": [
      "is reading"
     ],
     "why": "*At the moment* — прямо сейчас: Kate *is reading*.",
     "wrong": [
      {
       "a": [
        "reading"
       ],
       "why": "Без *is* не обойтись: *is reading*."
      },
      {
       "a": [
        "are reading"
       ],
       "why": "Kate — «она»: *is reading*."
      }
     ],
     "retry": {
      "s": "Look! Tom climbs the tree in the garden!",
      "bad": 2,
      "fix": [
       "is climbing"
      ],
      "why": "*Look!* — прямо сейчас: Tom *is climbing*.",
      "wrong": [
       {
        "a": [
         "climbing"
        ],
        "why": "Без *is* не обойтись: *is climbing*."
       },
       {
        "a": [
         "are climbing"
        ],
        "why": "Tom — «он»: *is climbing*."
       }
      ]
     }
    },
    {
     "s": "We am having a great time at the seaside this week.",
     "bad": 1,
     "fix": [
      "are"
     ],
     "why": "We — «мы»: *are* having.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "*is* — с he / she / it. We — «мы»: *are*."
      }
     ],
     "retry": {
      "s": "I is reading a great book these days.",
      "bad": 1,
      "fix": [
       "am"
      ],
      "why": "С *I* — *am*: I am reading.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "*are* — с you / we / they. С I — *am*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Look!, Listen!, Hurry up! — прямо сейчас. this year, this month — временно, в этот период.",
   "items": [
    {
     "q": "Четыре предложения — о том, что происходит прямо в эту минуту. Одно — о том, что временно, в этот период. Найди его.",
     "cards": [
      {
       "t": "Look! The bus is coming.",
       "why": "Подходит: Look! — прямо сейчас."
      },
      {
       "t": "Listen! The phone is ringing.",
       "why": "Подходит: Listen! — прямо сейчас."
      },
      {
       "t": "Shh! Grandad is sleeping.",
       "why": "Подходит: Shh! — прямо сейчас."
      },
      {
       "t": "My cousin is studying in Spain this year.",
       "why": "*this year* — это временно, в этот период, а не прямо в эту минуту.",
       "ok": true
      },
      {
       "t": "Hurry up! Everybody is waiting.",
       "why": "Подходит: Hurry up! — прямо сейчас."
      }
     ],
     "why": "Все предложения — в Present Continuous, но одно о временном периоде (this year), а остальные — о том, что идёт прямо сейчас.",
     "retry": {
      "q": "Четыре предложения — о том, что происходит прямо в эту минуту. Одно — о том, что временно, в этот период. Найди его.",
      "cards": [
       {
        "t": "Look! It's raining.",
        "why": "Подходит: Look! — прямо сейчас."
       },
       {
        "t": "Quick! The film is starting!",
        "why": "Подходит: Quick! — прямо сейчас."
       },
       {
        "t": "Be quiet! I'm talking on the phone.",
        "why": "Подходит: Be quiet! — прямо сейчас."
       },
       {
        "t": "Kate is living with her aunt this month.",
        "why": "*this month* — это временно, в этот период, а не прямо в эту минуту.",
        "ok": true
       },
       {
        "t": "Listen! Somebody is playing the piano.",
        "why": "Подходит: Listen! — прямо сейчас."
       }
      ],
      "why": "Все предложения — в Present Continuous, но одно о временном периоде (this month), а остальные — о том, что идёт прямо сейчас."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "am / is / are + глагол с -ing. Слова-подсказки (this week, this month) — в конце.",
   "items": [
    {
     "ru": "Смотри! Мальчики катаются на велосипедах без шлемов.",
     "words": [
      "Look!",
      "The",
      "boys",
      "are",
      "riding",
      "their",
      "bikes",
      "without",
      "helmets"
     ],
     "extra": [
      "is"
     ],
     "answer": "Look! The boys are riding their bikes without helmets.",
     "why": "*Look!* — прямо сейчас. The boys — «они»: *are riding*.",
     "extraWhy": {
      "is": "The boys — «они»: нужно *are*, а не is."
     },
     "other": "Схема: Look! + кто + are + глагол с -ing + что.",
     "retry": {
      "ru": "Тише! Малыш спит.",
      "words": [
       "Shh!",
       "The",
       "baby",
       "is",
       "sleeping"
      ],
      "extra": [
       "sleeps"
      ],
      "answer": "Shh! The baby is sleeping.",
      "why": "*Shh!* — прямо сейчас: *is sleeping*.",
      "extraWhy": {
       "sleeps": "*sleeps* — «спит обычно». А Shh! — прямо сейчас: *is sleeping*."
      },
      "other": "Схема: Shh! + кто + is + глагол с -ing."
     }
    },
    {
     "ru": "На этой неделе мой папа работает дома.",
     "words": [
      "My",
      "dad",
      "is",
      "working",
      "from",
      "home",
      "this",
      "week"
     ],
     "extra": [
      "works"
     ],
     "answer": "My dad is working from home this week.",
     "alt": [
      "This week my dad is working from home."
     ],
     "why": "*this week* — временно: *is working*.",
     "extraWhy": {
      "works": "*works* — «работает обычно». А this week — временно: *is working*."
     },
     "other": "Схема: кто + is + глагол с -ing + from home this week.",
     "retry": {
      "ru": "В этом месяце мы живём у бабушки.",
      "words": [
       "We",
       "are",
       "staying",
       "with",
       "our",
       "grandma",
       "this",
       "month"
      ],
      "extra": [
       "stay"
      ],
      "answer": "We are staying with our grandma this month.",
      "alt": [
       "This month we are staying with our grandma."
      ],
      "why": "*this month* — временно: *are staying*.",
      "extraWhy": {
       "stay": "*stay* — «живём обычно, всегда». А this month — временно: *are staying*."
      },
      "other": "Схема: кто + are + глагол с -ing + with our grandma this month."
     }
    }
   ]
  }
 ]
};
