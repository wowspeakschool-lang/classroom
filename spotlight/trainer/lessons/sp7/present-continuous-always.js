/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-present-continuous-always",
 "grade": 7,
 "group": "10+",
 "module": "Module 1 · Lifestyles",
 "topic": "Present Continuous",
 "title": "Present Continuous: It's getting colder. You're always…!",
 "memo": {
  "rule": "Ещё два случая Present Continuous: что-то *постепенно меняется* (становится больше, лучше, холоднее) и *always*, когда кто-то то и дело делает что-то, что нас *раздражает*.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Меняется,\nстановится",
     "It{b:'s} get{o:ting} colder and colder.\nСтановится всё холоднее.\nOur town {b:is} grow{o:ing} fast.\nНаш город быстро растёт."
    ],
    [
     "always —\nраздражает",
     "You{b:'re} {p:always} los{o:ing} your keys!\nТы вечно теряешь ключи!"
    ]
   ]
  },
  "tables": [
   {
    "title": "Слова-подсказки",
    "head": [
     "",
     "Слова"
    ],
    "rows": [
     [
      "Меняется",
      "{p:get} + сравнение: getting bigger, better, worse · {p:more and more} · {p:change} · {p:grow} · {p:become}"
     ],
     [
      "Раздражает",
      "am / is / are + {p:always} + глагол с -ing"
     ]
    ]
   },
   {
    "title": "always: привычка или жалоба?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Просто\nпривычка",
      "He {p:always} walks to school.\nОн всегда ходит в школу пешком.\n(Present Simple — спокойно)"
     ],
     [
      "Жалоба",
      "He {b:is} {p:always} talk{o:ing} in class!\nОн вечно болтает на уроке!\n(Present Continuous — раздражает)"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You always are losing your keys!",
    "good": "You're always losing your keys!",
    "why": "*always* стоит между are и глаголом с -ing."
   },
   {
    "bad": "He is always talk in class!",
    "good": "He is always talking in class!",
    "why": "После is always — глагол с *-ing*."
   },
   {
    "bad": "The weather gets better and better this week.",
    "good": "The weather is getting better and better this week.",
    "why": "Меняется прямо в эти дни — Present Continuous."
   }
  ],
  "remember": "Раздражает — am / is / are + {p:always} + глагол с {o:-ing}. Меняется — am / is / are + глагол с {o:-ing}: getting warmer, growing.",
  "note": "always в жалобе по-русски — «вечно», «то и дело»: She's always borrowing my things! — Она вечно берёт мои вещи!",
  "examples": [
   {
    "en": "The weather is getting warmer every day.",
    "ru": "С каждым днём становится теплее."
   },
   {
    "en": "More and more people are moving to big cities.",
    "ru": "Всё больше людей переезжает в большие города."
   },
   {
    "en": "Mary is getting more and more beautiful.",
    "ru": "Мэри становится всё красивее."
   },
   {
    "en": "My brother is always taking my things!",
    "ru": "Брат вечно берёт мои вещи!"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Меняется — am / is / are + -ing. Жалоба — am / is / are + always + -ing.",
   "items": [
    {
     "q": "Look out of the window! It ___ dark.",
     "opts": [
      {
       "t": "is getting",
       "ok": true,
       "why": "Темнеет постепенно, прямо на глазах — меняется: *is getting*."
      },
      {
       "t": "gets",
       "why": "*gets* — «темнеет вообще, обычно». А здесь меняется прямо сейчас: *is getting*."
      },
      {
       "t": "getting",
       "why": "Без *is* не обойтись: *is getting*."
      }
     ],
     "retry": {
      "q": "Your English ___ better and better!",
      "opts": [
       {
        "t": "is getting",
        "ok": true,
        "why": "Английский становится всё лучше — меняется: *is getting*."
       },
       {
        "t": "gets",
        "why": "*better and better* — меняется постепенно, в этот период: *is getting*."
       },
       {
        "t": "are getting",
        "why": "Your English — «он» (it): нужно *is*, а не are."
       }
      ]
     }
    },
    {
     "q": "My little sister is so annoying! She ___ my clothes!",
     "opts": [
      {
       "t": "is always taking",
       "ok": true,
       "why": "*so annoying!* — жалоба на то, что повторяется: *is always taking*."
      },
      {
       "t": "always takes",
       "why": "*always takes* — спокойный рассказ о привычке. А здесь раздражение: *is always taking*."
      },
      {
       "t": "is taking always",
       "why": "*always* ставим между is и глаголом с -ing: *is always taking*."
      }
     ],
     "retry": {
      "q": "Tom is so careless! He ___ his homework at home!",
      "opts": [
       {
        "t": "is always leaving",
        "ok": true,
        "why": "*so careless!* — жалоба на то, что повторяется: *is always leaving*."
       },
       {
        "t": "always leaves",
        "why": "*always leaves* — спокойный рассказ о привычке. А здесь раздражение: *is always leaving*."
       },
       {
        "t": "is leaving always",
        "why": "*always* ставим между is и глаголом с -ing: *is always leaving*."
       }
      ]
     }
    },
    {
     "q": "More and more people ___ to the countryside these days.",
     "opts": [
      {
       "t": "are moving",
       "ok": true,
       "why": "*More and more* — постепенно меняется: *are moving*. People — «они»: are."
      },
      {
       "t": "is moving",
       "why": "People — «они»: нужно *are*, а не is."
      },
      {
       "t": "moving",
       "why": "Без *are* не обойтись: *are moving*."
      }
     ],
     "retry": {
      "q": "Our town ___ bigger and bigger.",
      "opts": [
       {
        "t": "is getting",
        "ok": true,
        "why": "*bigger and bigger* — постепенно меняется: *is getting*."
       },
       {
        "t": "are getting",
        "why": "Our town — «он» (it): нужно *is*, а не are."
       },
       {
        "t": "getting",
        "why": "Без *is* не обойтись: *is getting*."
       }
      ]
     }
    },
    {
     "q": "Dad! You ___ me what to do!",
     "opts": [
      {
       "t": "are always telling",
       "ok": true,
       "why": "Жалоба: папа то и дело указывает — *are always telling*."
      },
      {
       "t": "always tell",
       "why": "*always tell* — спокойный рассказ о привычке. А здесь раздражение: *are always telling*."
      },
      {
       "t": "always are telling",
       "why": "*always* ставим после are: *are always telling*."
      }
     ],
     "retry": {
      "q": "Ugh! You ___ late, Ben!",
      "opts": [
       {
        "t": "are always arriving",
        "ok": true,
        "why": "Жалоба: Бен то и дело опаздывает — *are always arriving*."
       },
       {
        "t": "always arrive",
        "why": "*always arrive* — спокойный рассказ о привычке. А здесь раздражение (Ugh!): *are always arriving*."
       },
       {
        "t": "always are arriving",
        "why": "*always* ставим после are: *are always arriving*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Меняется или раздражает?",
   "say": "Все предложения — в Present Continuous. Разложи их по смыслу.",
   "hint": "getting + сравнение (colder, worse), grow, become — меняется. always — жалоба.",
   "items": [
    {
     "cols": [
      "Постепенно меняется",
      "Раздражает (always)"
     ],
     "why": "Present Continuous говорит и о том, что постепенно меняется, и (с always) о том, что нас раздражает.",
     "cards": [
      {
       "t": "It's getting hotter and hotter.",
       "c": 0,
       "why": "*getting hotter* — становится жарче: меняется."
      },
      {
       "t": "You're always forgetting my birthday!",
       "c": 1,
       "why": "*always* + -ing — жалоба."
      },
      {
       "t": "The city is becoming more and more crowded.",
       "c": 0,
       "why": "*becoming more and more* — меняется."
      },
      {
       "t": "My brother is always playing loud music!",
       "c": 1,
       "why": "*always* + -ing — жалоба."
      },
      {
       "t": "The traffic is getting worse.",
       "c": 0,
       "why": "*getting worse* — становится хуже: меняется."
      },
      {
       "t": "She's always complaining about everything!",
       "c": 1,
       "why": "*always* + -ing — жалоба."
      }
     ],
     "retry": {
      "cols": [
       "Постепенно меняется",
       "Раздражает (always)"
      ],
      "why": "Present Continuous говорит и о том, что постепенно меняется, и (с always) о том, что нас раздражает.",
      "cards": [
       {
        "t": "The days are getting shorter.",
        "c": 0,
        "why": "*getting shorter* — становятся короче: меняется."
       },
       {
        "t": "Why are you always interrupting me?",
        "c": 1,
        "why": "*always* + -ing — жалоба."
       },
       {
        "t": "My puppy is growing so fast!",
        "c": 0,
        "why": "*growing* — растёт: меняется."
       },
       {
        "t": "Our neighbours are always making noise at night!",
        "c": 1,
        "why": "*always* + -ing — жалоба."
       },
       {
        "t": "The air in big cities is getting dirtier.",
        "c": 0,
        "why": "*getting dirtier* — становится грязнее: меняется."
       },
       {
        "t": "You're always losing your phone!",
        "c": 1,
        "why": "*always* + -ing — жалоба."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Present Continuous. Если в скобках есть always — поставь его на место.",
   "hint": "Меняется — am / is / are + глагол с -ing. Жалоба — am / is / are + always + глагол с -ing.",
   "items": [
    {
     "q": "Hurry up! It ___ (get) late.",
     "answers": [
      "is getting"
     ],
     "why": "Становится поздно — меняется: *is getting*. У get буква t удваивается.",
     "wrong": [
      {
       "a": [
        "is geting"
       ],
       "why": "У get перед -ing буква t удваивается: *getting*."
      },
      {
       "a": [
        "gets"
       ],
       "why": "Поздно становится прямо сейчас, на глазах — меняется: *is getting*."
      }
     ],
     "other": "Нужно is + глагол с -ing.",
     "retry": {
      "q": "The ice on the lake ___ (melt). Don't walk on it!",
      "answers": [
       "is melting"
      ],
      "why": "Лёд постепенно тает — меняется: *is melting*.",
      "wrong": [
       {
        "a": [
         "melts"
        ],
        "why": "*melts* — «тает вообще». А здесь лёд тает в эти дни, меняется: *is melting*."
       },
       {
        "a": [
         "are melting"
        ],
        "why": "The ice — «он» (it): нужно *is*, а не are."
       }
      ],
      "other": "Нужно is + глагол с -ing."
     }
    },
    {
     "q": "My cousin ___ (always / borrow) my bike without asking!",
     "answers": [
      "is always borrowing"
     ],
     "why": "Жалоба: *is always borrowing*.",
     "wrong": [
      {
       "a": [
        "always borrows"
       ],
       "why": "*always borrows* — спокойный рассказ о привычке. Здесь раздражение: *is always borrowing*."
      },
      {
       "a": [
        "is borrowing always",
        "always is borrowing"
       ],
       "why": "*always* стоит между is и глаголом с -ing: *is always borrowing*."
      }
     ],
     "other": "Нужно is + always + глагол с -ing.",
     "retry": {
      "q": "You ___ (always / leave) the lights on!",
      "answers": [
       "are always leaving"
      ],
      "why": "Жалоба: *are always leaving*.",
      "wrong": [
       {
        "a": [
         "always leave"
        ],
        "why": "*always leave* — спокойный рассказ о привычке. Здесь раздражение: *are always leaving*."
       },
       {
        "a": [
         "are leaving always",
         "always are leaving"
        ],
        "why": "*always* стоит между are и глаголом с -ing: *are always leaving*."
       }
      ],
      "other": "Нужно are + always + глагол с -ing."
     }
    },
    {
     "q": "Life in our village ___ (change) fast.",
     "answers": [
      "is changing"
     ],
     "why": "Жизнь меняется — постепенный процесс: *is changing*.",
     "wrong": [
      {
       "a": [
        "is changeing"
       ],
       "why": "Перед -ing немое e уходит: change → *changing*."
      },
      {
       "a": [
        "changes"
       ],
       "why": "Здесь меняется прямо в этот период: *is changing*."
      }
     ],
     "other": "Нужно is + глагол с -ing.",
     "retry": {
      "q": "The number of cars in our city ___ (grow).",
      "answers": [
       "is growing"
      ],
      "why": "Машин становится всё больше — меняется: *is growing*.",
      "wrong": [
       {
        "a": [
         "grows"
        ],
        "why": "Здесь меняется прямо в этот период: *is growing*."
       },
       {
        "a": [
         "are growing"
        ],
        "why": "*The number* — одно число: нужно *is*, а не are."
       }
      ],
      "other": "Нужно is + глагол с -ing."
     }
    },
    {
     "q": "Our dog ___ (always / dig) holes in the garden!",
     "answers": [
      "is always digging"
     ],
     "why": "Жалоба: *is always digging*. У dig буква g удваивается.",
     "wrong": [
      {
       "a": [
        "is always diging"
       ],
       "why": "У dig перед -ing буква g удваивается: *digging*."
      },
      {
       "a": [
        "always digs"
       ],
       "why": "*always digs* — спокойный рассказ. Здесь раздражение: *is always digging*."
      }
     ],
     "other": "Нужно is + always + глагол с -ing.",
     "retry": {
      "q": "Mum! Kate ___ (always / use) my phone!",
      "answers": [
       "is always using"
      ],
      "why": "Жалоба: *is always using*.",
      "wrong": [
       {
        "a": [
         "is always useing"
        ],
        "why": "Перед -ing немое e уходит: use → *using*."
       },
       {
        "a": [
         "always uses"
        ],
        "why": "*always uses* — спокойный рассказ. Здесь раздражение: *is always using*."
       }
      ],
      "other": "Нужно is + always + глагол с -ing."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Всё меняется",
   "hint": "Ищи am / is / are + -ing, где что-то растёт, становится больше, хуже, другим. Глаголы без -ing — это привычки.",
   "items": [
    {
     "task": "Нажми на все глаголы с -ing, которые говорят о *переменах*: что-то становится другим.",
     "why": "Перемены — Present Continuous: is changing, are coming, are getting busier. Привычки (lives, visit) — Present Simple, а always + -ing — жалоба.",
     "text": "My grandad lives in a small village. Every summer I visit him. But the village is changing. More tourists are coming every year and the roads are getting busier. Grandad says he is always telling them to drive slowly!",
     "ok": [
      16,
      20,
      27
     ],
     "notes": {
      "16": "*is changing* — деревня меняется.",
      "20": "*are coming* — туристов становится всё больше.",
      "27": "*are getting busier* — дороги становятся оживлённее.",
      "2": "*lives* — Present Simple: дедушка живёт там постоянно. Это не перемена.",
      "10": "*visit* — Present Simple: привычка (every summer). Это не перемена.",
      "34": "*is always telling* — это жалоба (always), а не перемена."
     },
     "retry": {
      "task": "Нажми на все глаголы с -ing, которые говорят о *переменах*: что-то становится другим.",
      "why": "Перемены — Present Continuous: is growing, are appearing, are getting smaller. Привычки (live, walks) — Present Simple.",
      "text": "We live in a big city. Our city is growing fast. New houses are appearing everywhere and the parks are getting smaller. My mum walks to work every day. She says the traffic is getting worse.",
      "ok": [
       9,
       14,
       20,
       34
      ],
      "notes": {
       "9": "*is growing* — город растёт.",
       "14": "*are appearing* — домов становится больше.",
       "20": "*are getting smaller* — парки становятся меньше.",
       "34": "*is getting worse* — движение становится хуже.",
       "1": "*live* — Present Simple: живём постоянно. Это не перемена.",
       "24": "*walks* — Present Simple: привычка (every day). Это не перемена."
      }
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Вечно он!",
   "hint": "Жалоба — am / is / are + always + -ing. Меняется — am / is / are + -ing.",
   "items": [
    {
     "names": [
      "Lily",
      "Mum"
     ],
     "scene": "Лили жалуется маме на младшего брата Макса.",
     "lines": [
      {
       "who": 0,
       "t": "Mum, Max ___ my things!",
       "opts": [
        {
         "t": "is always taking",
         "ok": true,
         "why": "Лили жалуется — раздражение: *is always taking*."
        },
        {
         "t": "always takes",
         "why": "*always takes* — спокойный рассказ о привычке. Лили раздражена: *is always taking*."
        },
        {
         "t": "always is taking",
         "why": "*always* ставим после is: *is always taking*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I know, dear. But you ___ the door to your room open!",
       "opts": [
        {
         "t": "are always leaving",
         "ok": true,
         "why": "Мама тоже жалуется: *are always leaving*."
        },
        {
         "t": "always leave",
         "why": "*always leave* — спокойный рассказ. Мама недовольна: *are always leaving*."
        },
        {
         "t": "is always leaving",
         "why": "You — нужно *are*, а не is."
        }
       ]
      },
      {
       "who": 0,
       "t": "That's not fair! And he ___ louder and louder!",
       "opts": [
        {
         "t": "is getting",
         "ok": true,
         "why": "Брат становится всё громче — меняется: *is getting*."
        },
        {
         "t": "gets",
         "why": "*louder and louder* — меняется постепенно, в этот период: *is getting*."
        },
        {
         "t": "are getting",
         "why": "He — «он»: нужно *is*, а не are."
        }
       ]
      },
      {
       "who": 1,
       "t": "Well, he ___ up. He's only six!",
       "opts": [
        {
         "t": "is growing",
         "ok": true,
         "why": "Макс растёт — постепенно меняется: *is growing*."
        },
        {
         "t": "grows",
         "why": "Здесь о том, что Макс меняется в этот период: *is growing*."
        },
        {
         "t": "are growing",
         "why": "He — «он»: нужно *is*, а не are."
        }
       ]
      }
     ],
     "why": "Жалобы — am / is / are + always + -ing, а то, что меняется (louder and louder, grow up), — am / is / are + -ing.",
     "retry": {
      "names": [
       "Grandad",
       "Jake"
      ],
      "scene": "Джейк гуляет с дедушкой по городу, где дедушка вырос.",
      "lines": [
       {
        "who": 0,
        "t": "This town ___ so fast! I don't recognise it.",
        "opts": [
         {
          "t": "is changing",
          "ok": true,
          "why": "Город меняется — постепенный процесс: *is changing*."
         },
         {
          "t": "changes",
          "why": "Здесь меняется прямо в этот период: *is changing*."
         },
         {
          "t": "are changing",
          "why": "This town — «он» (it): нужно *is*, а не are."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, and the traffic ___ worse and worse.",
        "opts": [
         {
          "t": "is getting",
          "ok": true,
          "why": "*worse and worse* — становится всё хуже: *is getting*."
         },
         {
          "t": "gets",
          "why": "*worse and worse* — меняется постепенно, в этот период: *is getting*."
         },
         {
          "t": "are getting",
          "why": "The traffic — «оно» (it): нужно *is*, а не are."
         }
        ]
       },
       {
        "who": 0,
        "t": "And young people ___ at their phones! Nobody talks any more.",
        "opts": [
         {
          "t": "are always looking",
          "ok": true,
          "why": "Дедушка жалуется — раздражение: *are always looking*."
         },
         {
          "t": "always look",
          "why": "*always look* — спокойный рассказ. Дедушка недоволен: *are always looking*."
         },
         {
          "t": "always are looking",
          "why": "*always* ставим после are: *are always looking*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Grandad, you ___ that!",
        "opts": [
         {
          "t": "are always saying",
          "ok": true,
          "why": "Джейк по-доброму подшучивает: дедушка вечно это говорит — *are always saying*."
         },
         {
          "t": "always say",
          "why": "*always say* — спокойный рассказ. Здесь «вечно ты это говоришь!»: *are always saying*."
         },
         {
          "t": "is always saying",
          "why": "You — нужно *are*, а не is."
         }
        ]
       }
      ],
      "why": "То, что меняется (changing, worse and worse), — am / is / are + -ing. Жалобы — am / is / are + always + -ing."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Пожалуйся!",
   "say": "Перепиши предложение по заданию. Сокращения (you're, he's) тоже засчитаем.",
   "hint": "Жалоба: am / is / are + always + глагол с -ing. Перемена: am / is / are + getting + сравнение.",
   "items": [
    {
     "src": "My brother always takes my phone.",
     "task": "Сделай из этого жалобу: My brother …",
     "answers": [
      "My brother is always taking my phone!",
      "My brother's always taking my phone!"
     ],
     "why": "Жалоба: My brother *is always taking* my phone!",
     "wrong": [
      {
       "a": [
        "My brother always is taking my phone!"
       ],
       "why": "*always* ставим после is: *is always taking*."
      },
      {
       "a": [
        "My brother is taking always my phone!"
       ],
       "why": "*always* стоит перед глаголом с -ing: *is always taking*."
      },
      {
       "a": [
        "My brother always takes my phone!"
       ],
       "why": "Это спокойный Present Simple. Для жалобы нужно *is always taking*."
      }
     ],
     "other": "Схема: My brother + is + always + taking + my phone!",
     "retry": {
      "src": "Our neighbour always parks in front of our gate.",
      "task": "Сделай из этого жалобу: Our neighbour …",
      "answers": [
       "Our neighbour is always parking in front of our gate!",
       "Our neighbour's always parking in front of our gate!"
      ],
      "why": "Жалоба: Our neighbour *is always parking* in front of our gate!",
      "wrong": [
       {
        "a": [
         "Our neighbour always is parking in front of our gate!"
        ],
        "why": "*always* ставим после is: *is always parking*."
       },
       {
        "a": [
         "Our neighbour is parking always in front of our gate!"
        ],
        "why": "*always* стоит перед глаголом с -ing: *is always parking*."
       },
       {
        "a": [
         "Our neighbour always parks in front of our gate!"
        ],
        "why": "Это спокойный Present Simple. Для жалобы нужно *is always parking*."
       }
      ],
      "other": "Схема: Our neighbour + is + always + parking + in front of our gate!"
     }
    },
    {
     "src": "You always forget my name.",
     "task": "Сделай из этого жалобу: You …",
     "answers": [
      "You are always forgetting my name!",
      "You're always forgetting my name!"
     ],
     "why": "Жалоба: You *are always forgetting* my name!",
     "wrong": [
      {
       "a": [
        "You always are forgetting my name!"
       ],
       "why": "*always* ставим после are: *are always forgetting*."
      },
      {
       "a": [
        "You are always forgeting my name!"
       ],
       "why": "У forget перед -ing буква t удваивается: *forgetting*."
      },
      {
       "a": [
        "You always forget my name!"
       ],
       "why": "Это спокойный Present Simple. Для жалобы нужно *are always forgetting*."
      }
     ],
     "other": "Схема: You + are + always + forgetting + my name!",
     "retry": {
      "src": "You always interrupt me.",
      "task": "Сделай из этого жалобу: You …",
      "answers": [
       "You are always interrupting me!",
       "You're always interrupting me!"
      ],
      "why": "Жалоба: You *are always interrupting* me!",
      "wrong": [
       {
        "a": [
         "You always are interrupting me!"
        ],
        "why": "*always* ставим после are: *are always interrupting*."
       },
       {
        "a": [
         "You always interrupt me!"
        ],
        "why": "Это спокойный Present Simple. Для жалобы нужно *are always interrupting*."
       }
      ],
      "other": "Схема: You + are + always + interrupting + me!"
     }
    },
    {
     "src": "The days are short. (get / shorter and shorter)",
     "task": "Скажи, что они становятся всё короче: The days …",
     "answers": [
      "The days are getting shorter and shorter."
     ],
     "why": "Перемена: The days *are getting* shorter and shorter.",
     "wrong": [
      {
       "a": [
        "The days get shorter and shorter."
       ],
       "why": "Меняется в этот период — Present Continuous: *are getting*."
      },
      {
       "a": [
        "The days is getting shorter and shorter."
       ],
       "why": "The days — «они»: нужно *are*."
      },
      {
       "a": [
        "The days are geting shorter and shorter."
       ],
       "why": "У get перед -ing буква t удваивается: *getting*."
      }
     ],
     "other": "Схема: The days + are + getting + shorter and shorter.",
     "retry": {
      "src": "The city is busy. (get / busier and busier)",
      "task": "Скажи, что он становится всё оживлённее: The city …",
      "answers": [
       "The city is getting busier and busier.",
       "The city's getting busier and busier."
      ],
      "why": "Перемена: The city *is getting* busier and busier.",
      "wrong": [
       {
        "a": [
         "The city gets busier and busier."
        ],
        "why": "Меняется в этот период — Present Continuous: *is getting*."
       },
       {
        "a": [
         "The city are getting busier and busier."
        ],
        "why": "The city — «он» (it): нужно *is*."
       },
       {
        "a": [
         "The city is geting busier and busier."
        ],
        "why": "У get перед -ing буква t удваивается: *getting*."
       }
      ],
      "other": "Схема: The city + is + getting + busier and busier."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Жалоба — am / is / are + always + -ing. always с простым глаголом (walks, reads) — спокойная привычка.",
   "items": [
    {
     "q": "Четыре предложения — жалобы: говорящего это раздражает. Одно — спокойный рассказ о привычке. Найди его.",
     "cards": [
      {
       "t": "You're always losing your keys!",
       "why": "Подходит: are always + -ing — жалоба."
      },
      {
       "t": "He's always talking in class!",
       "why": "Подходит: is always + -ing — жалоба."
      },
      {
       "t": "My sister always walks to school.",
       "why": "*always walks* — Present Simple: спокойный рассказ о привычке, без раздражения.",
       "ok": true
      },
      {
       "t": "They're always making so much noise!",
       "why": "Подходит: are always + -ing — жалоба."
      },
      {
       "t": "Why are you always shouting?",
       "why": "Подходит: are always + -ing — жалоба."
      }
     ],
     "why": "always + -ing (Present Continuous) — жалоба. always + простой глагол (Present Simple) — просто привычка.",
     "retry": {
      "q": "Четыре предложения — жалобы: говорящего это раздражает. Одно — спокойный рассказ о привычке. Найди его.",
      "cards": [
       {
        "t": "She's always borrowing my pens!",
        "why": "Подходит: is always + -ing — жалоба."
       },
       {
        "t": "My dad always reads the newspaper at breakfast.",
        "why": "*always reads* — Present Simple: спокойный рассказ о привычке, без раздражения.",
        "ok": true
       },
       {
        "t": "You're always complaining!",
        "why": "Подходит: are always + -ing — жалоба."
       },
       {
        "t": "Our cat is always scratching the sofa!",
        "why": "Подходит: is always + -ing — жалоба."
       },
       {
        "t": "Why is he always eating my sweets?",
        "why": "Подходит: is always + -ing — жалоба."
       }
      ],
      "why": "always + -ing (Present Continuous) — жалоба. always + простой глагол (Present Simple) — просто привычка."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Проверь всё по схеме: am / is / are (+ always) + глагол с -ing. he / she / it — is, you / we / they — are.",
   "items": [
    {
     "s": "My brother is always play computer games!",
     "bad": 4,
     "fix": [
      "playing"
     ],
     "why": "После is always — глагол с -ing: *playing*.",
     "wrong": [
      {
       "a": [
        "plays"
       ],
       "why": "После is always — глагол с -ing: *playing*."
      }
     ],
     "pick": {
      "3": "*always* стоит на месте — после is. Ошибка в другом слове."
     },
     "retry": {
      "s": "You are always eat my biscuits!",
      "bad": 3,
      "fix": [
       "eating"
      ],
      "why": "После are always — глагол с -ing: *eating*.",
      "wrong": [
       {
        "a": [
         "eats"
        ],
        "why": "После are always — глагол с -ing: *eating*."
       }
      ],
      "pick": {
       "2": "*always* стоит на месте — после are. Ошибка в другом слове."
      }
     }
    },
    {
     "s": "The weather is get warmer.",
     "bad": 3,
     "fix": [
      "getting"
     ],
     "why": "После is — глагол с -ing: *getting* (t удваивается).",
     "wrong": [
      {
       "a": [
        "geting"
       ],
       "why": "У get перед -ing буква t удваивается: *getting*."
      },
      {
       "a": [
        "gets"
       ],
       "why": "После is — глагол с -ing: *getting*."
      }
     ],
     "retry": {
      "s": "The river is rise after the rain.",
      "bad": 3,
      "fix": [
       "rising"
      ],
      "why": "После is — глагол с -ing: *rising* (e уходит).",
      "wrong": [
       {
        "a": [
         "riseing"
        ],
        "why": "Перед -ing немое e уходит: rise → *rising*."
       },
       {
        "a": [
         "rises"
        ],
        "why": "После is — глагол с -ing: *rising*."
       }
      ]
     }
    },
    {
     "s": "Our town are growing fast.",
     "bad": 2,
     "fix": [
      "is"
     ],
     "why": "Our town — «он» (it): *is* growing.",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "*am* — только с I. Our town — «он» (it): *is*."
      }
     ],
     "pick": {
      "3": "*growing* стоит верно. Ошибка в другом слове."
     },
     "retry": {
      "s": "The leaves is turning yellow.",
      "bad": 2,
      "fix": [
       "are"
      ],
      "why": "The leaves — «они»: *are* turning.",
      "wrong": [
       {
        "a": [
         "am"
        ],
        "why": "*am* — только с I. The leaves — «они»: *are*."
       }
      ],
      "pick": {
       "3": "*turning* стоит верно. Ошибка в другом слове."
      }
     }
    },
    {
     "s": "My grandparents is always telling me the same stories!",
     "bad": 2,
     "fix": [
      "are"
     ],
     "why": "My grandparents — «они»: *are* always telling.",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "*am* — только с I. My grandparents — «они»: *are*."
      }
     ],
     "pick": {
      "3": "*always* стоит на месте. Ошибка в другом слове."
     },
     "retry": {
      "s": "You is always borrowing my things!",
      "bad": 1,
      "fix": [
       "are"
      ],
      "why": "С you — *are*: You are always borrowing.",
      "wrong": [
       {
        "a": [
         "am"
        ],
        "why": "*am* — только с I. С you — *are*."
       }
      ],
      "pick": {
       "2": "*always* стоит на месте. Ошибка в другом слове."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Собери предложение из двух частей",
   "say": "Подбери к каждому началу подходящий конец.",
   "hint": "Подумай о смысле: что может становиться холоднее, кто может вечно что-то делать.",
   "items": [
    {
     "pairs": [
      {
       "l": "Winter is coming. It's getting",
       "r": "colder every day.",
       "why": "Зима близко — становится холоднее: перемена."
      },
      {
       "l": "My sister is so annoying! She's always",
       "r": "taking my clothes.",
       "why": "Жалоба на сестру: вечно берёт мою одежду."
      },
      {
       "l": "Our village is changing. More and more tourists",
       "r": "are coming here.",
       "why": "Деревня меняется: туристов всё больше."
      },
      {
       "l": "Your English is great! It's getting",
       "r": "better and better.",
       "why": "Английский всё лучше: перемена к лучшему."
      },
      {
       "l": "Dad, you're always telling",
       "r": "the same jokes!",
       "why": "Жалоба (по-доброму): папа вечно рассказывает одни и те же шутки."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Spring is here. The days are getting",
        "r": "longer and warmer.",
        "why": "Весна — дни становятся длиннее и теплее: перемена."
       },
       {
        "l": "Ugh! My little brother is always reading",
        "r": "my diary!",
        "why": "Жалоба: брат вечно читает мой дневник."
       },
       {
        "l": "The town is growing. New houses",
        "r": "are appearing everywhere.",
        "why": "Город растёт: новые дома появляются повсюду."
       },
       {
        "l": "Look at that puppy! It's getting",
        "r": "bigger every week.",
        "why": "Щенок растёт: каждую неделю всё больше."
       },
       {
        "l": "Our teacher says we are always",
        "r": "chatting in class!",
        "why": "Жалоба учителя: мы вечно болтаем на уроке."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "am / is / are (+ always) + глагол с -ing. always стоит после am / is / are.",
   "items": [
    {
     "q": "Прочитай предложения. Правильно ли они составлены?",
     "labels": [
      "Правильно",
      "Есть ошибка"
     ],
     "rows": [
      {
       "s": "It's getting dark. Let's go home.",
       "ok": true,
       "why": "Темнеет — меняется: *is getting*. Всё верно.",
       "brief": "Меняется — is getting."
      },
      {
       "s": "You always are losing things!",
       "ok": false,
       "why": "*always* ставим после are: You *are always losing* things!",
       "brief": "are always losing."
      },
      {
       "s": "My little brother is growing so fast.",
       "ok": true,
       "why": "Растёт — меняется: *is growing*. Всё верно.",
       "brief": "Меняется — is growing."
      },
      {
       "s": "The weather gets better and better this week.",
       "ok": false,
       "why": "Меняется в эти дни: The weather *is getting* better and better this week.",
       "brief": "Меняется — is getting."
      },
      {
       "s": "She's always asking silly questions!",
       "ok": true,
       "why": "Жалоба: *is always asking*. Всё верно.",
       "brief": "Жалоба — is always asking."
      },
      {
       "s": "Our city is become more crowded.",
       "ok": false,
       "why": "После is — глагол с -ing: Our city is *becoming* more crowded.",
       "brief": "is becoming."
      }
     ],
     "why": "Перемены и жалобы с always — Present Continuous: am / is / are (+ always) + глагол с -ing.",
     "retry": {
      "q": "Прочитай предложения. Правильно ли они составлены?",
      "labels": [
       "Правильно",
       "Есть ошибка"
      ],
      "rows": [
       {
        "s": "The traffic is getting worse.",
        "ok": true,
        "why": "Становится хуже — меняется: *is getting*. Всё верно.",
        "brief": "Меняется — is getting."
       },
       {
        "s": "He is always forget his keys!",
        "ok": false,
        "why": "После is always — глагол с -ing: He is always *forgetting* his keys!",
        "brief": "is always forgetting."
       },
       {
        "s": "More and more people are buying electric cars.",
        "ok": true,
        "why": "*More and more* — меняется: *are buying*. Всё верно.",
        "brief": "Меняется — are buying."
       },
       {
        "s": "It's get colder and colder.",
        "ok": false,
        "why": "После is — глагол с -ing: It's *getting* colder and colder.",
        "brief": "It's getting."
       },
       {
        "s": "You're always borrowing my pens!",
        "ok": true,
        "why": "Жалоба: *are always borrowing*. Всё верно.",
        "brief": "Жалоба — are always borrowing."
       },
       {
        "s": "My sister always is singing in the bath!",
        "ok": false,
        "why": "*always* ставим после is: My sister *is always singing* in the bath!",
        "brief": "is always singing."
       }
      ],
      "why": "Перемены и жалобы с always — Present Continuous: am / is / are (+ always) + глагол с -ing."
     }
    }
   ]
  }
 ]
};
