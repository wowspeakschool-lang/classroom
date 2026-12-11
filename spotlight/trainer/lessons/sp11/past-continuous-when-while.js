/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-past-continuous-when-while",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Past Continuous",
 "title": "Past Continuous: when и while",
 "video": "10+/10+/Past Tenses Review + travel and holidays/25.09 Webinar 10+ Past Tenses review + travel, holidays.mp4",
 "memo": {
  "rule": "Действие, которое *шло* в прошлом, — {b:was / were + V-ing}. Короткое действие, которое его *прервало*, — {o:Past Simple}. Два длинных действия одновременно — оба {b:was / were + V-ing}.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Прервали:\n{b:длинное}\n+ {p:when} + {o:короткое}",
     "I {b:was cooking} {p:when} Dad {o:came} home.\nЯ готовила, когда пришёл папа."
    ],
    [
     "Прервали:\n{p:While} + {b:длинное},\n{o:короткое}",
     "{p:While} we {b:were chatting}, the phone {o:rang}.\nПока мы болтали, зазвонил телефон."
    ],
    [
     "Одновременно:\n{b:длинное}\n+ {p:while} + {b:длинное}",
     "Mum {b:was cooking} {p:while} I {b:was laying} the table.\nМама готовила, пока я накрывала на стол."
    ]
   ]
  },
  "tables": [
   {
    "title": "was или were?",
    "head": [
     "Кто",
     "Форма"
    ],
    "rows": [
     [
      "I, he, she, it",
      "{b:was} talking\nразговаривал(а)"
     ],
     [
      "you, we, they",
      "{b:were} talking\nразговаривали"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I was watching TV when the phone was ringing.",
    "good": "I was watching TV when the phone rang.",
    "why": "Звонок — короткое действие: Past Simple."
   },
   {
    "bad": "We were having dinner while my cousin arrived.",
    "good": "We were having dinner when my cousin arrived.",
    "why": "Перед коротким действием — *when*, а не while."
   },
   {
    "bad": "They was arguing when Mum came in.",
    "good": "They were arguing when Mum came in.",
    "why": "they — *were*."
   }
  ],
  "remember": "{p:when} + короткое действие ({o:came, rang}). {p:while} + длинное ({b:was / were + V-ing}).",
  "note": "Вместо while иногда говорят *as*: As I was leaving the house, I met our neighbour.",
  "examples": [
   {
    "en": "I was talking to my grandma when my cousin arrived.",
    "ru": "Я разговаривала с бабушкой, когда приехал мой двоюродный брат."
   },
   {
    "en": "While we were having dinner, the lights went out.",
    "ru": "Пока мы ужинали, погас свет."
   },
   {
    "en": "Dad was washing up while Mum was helping my sister with her homework.",
    "ru": "Папа мыл посуду, пока мама помогала сестре с уроками."
   },
   {
    "en": "As I was leaving the house, I met our new neighbour.",
    "ru": "Выходя из дома, я встретил нашего нового соседа."
   }
  ]
 },
 "exercises": [
  {
   "type": "dialogue",
   "title": "Юбилей бабушки и дедушки",
   "say": "Выбери, что подходит в пропуск.",
   "hint": "Длинное действие — was / were + V-ing, короткое — Past Simple. while — перед длинным действием.",
   "items": [
    {
     "names": [
      "Sophie",
      "Liam"
     ],
     "scene": "Софи рассказывает Лиаму, что случилось на годовщине свадьбы её бабушки и дедушки.",
     "lines": [
      {
       "who": 0,
       "t": "You won't believe what happened at my grandparents' anniversary party!"
      },
      {
       "who": 1,
       "t": "Tell me!"
      },
      {
       "who": 0,
       "t": "Grandpa ___ a speech when the music suddenly started.",
       "opts": [
        {
         "t": "was making",
         "ok": true,
         "why": "Речь длилась, и её прервала музыка: *was making*."
        },
        {
         "t": "made",
         "why": "Музыка заиграла *посреди* речи — значит, речь шла, длилась: *was making*."
        },
        {
         "t": "were making",
         "why": "Grandpa — он, один: *was*, не were."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh no! What did everyone do?"
      },
      {
       "who": 0,
       "t": "Everyone laughed. And ___ my cousin was looking for the speaker, Grandpa finished his speech.",
       "opts": [
        {
         "t": "while",
         "ok": true,
         "why": "Перед длинным действием (*was looking*) — *while*: пока брат искал колонку."
        },
        {
         "t": "during",
         "why": "После *during* идёт существительное (during the party), а не was looking. Нужно *while*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And Grandma?"
      },
      {
       "who": 0,
       "t": "She was dancing when the cake ___ in!",
       "opts": [
        {
         "t": "came",
         "ok": true,
         "why": "Торт внесли — короткое действие, оно прервало танец: *came*."
        },
        {
         "t": "was coming",
         "why": "Торт появился в один момент — короткое действие: *came*."
        },
        {
         "t": "comes",
         "why": "*comes* — настоящее время. Это было в прошлом: *came*."
        }
       ]
      }
     ],
     "why": "Длинные действия — was / were + V-ing, короткие — Past Simple. while — перед длинным действием.",
     "retry": {
      "names": [
       "Sophie",
       "Liam"
      ],
      "scene": "Лиам рассказывает Софи о семейном ужине.",
      "lines": [
       {
        "who": 1,
        "t": "Our family dinner on Sunday was really funny."
       },
       {
        "who": 0,
        "t": "Why? What happened?"
       },
       {
        "who": 1,
        "t": "My uncle ___ a story when the dog jumped onto the table.",
        "opts": [
         {
          "t": "was telling",
          "ok": true,
          "why": "Рассказ длился, и его прервала собака: *was telling*."
         },
         {
          "t": "told",
          "why": "Собака прыгнула *посреди* рассказа — значит, рассказ длился: *was telling*."
         },
         {
          "t": "were telling",
          "why": "my uncle — он, один: *was*, не were."
         }
        ]
       },
       {
        "who": 0,
        "t": "No way! What did your mum do?"
       },
       {
        "who": 1,
        "t": "Nothing! ___ Mum was cleaning the table, the dog ate my uncle's pie.",
        "opts": [
         {
          "t": "While",
          "ok": true,
          "why": "Перед длинным действием (*was cleaning*) — *while*: пока мама вытирала стол."
         },
         {
          "t": "During",
          "why": "После *during* идёт существительное (during dinner), а не Mum was cleaning. Нужно *While*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And your uncle?"
       },
       {
        "who": 1,
        "t": "He was laughing when Grandma ___ him another piece!",
        "opts": [
         {
          "t": "gave",
          "ok": true,
          "why": "Бабушка дала кусок — короткое действие посреди смеха: *gave*."
         },
         {
          "t": "was giving",
          "why": "Дать кусок — дело одной секунды: *gave*."
         },
         {
          "t": "gives",
          "why": "*gives* — настоящее время. Это было в прошлом: *gave*."
         }
        ]
       }
      ],
      "why": "Длинные действия — was / were + V-ing, короткие — Past Simple. while — перед длинным действием."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Past Continuous или в Past Simple.",
   "hint": "Действие шло — was / were + V-ing. Короткое действие, которое прервало, — Past Simple (V2 / -ed).",
   "items": [
    {
     "q": "While Grandma ___ (cook) dinner, Grandpa was reading the newspaper.",
     "answers": [
      "was cooking"
     ],
     "why": "Два действия шли одновременно (*while*): *was cooking* и was reading.",
     "wrong": [
      {
       "a": [
        "cooked"
       ],
       "why": "Бабушка готовила всё то время, пока дедушка читал, — длинное действие: *was cooking*."
      },
      {
       "a": [
        "were cooking"
       ],
       "why": "Grandma — она: *was*."
      },
      {
       "a": [
        "cooking"
       ],
       "why": "Перед -ing нужен *was*: was cooking."
      }
     ],
     "other": "Нужно was + cooking.",
     "retry": {
      "q": "While my brother ___ (do) his homework, I was helping Mum in the kitchen.",
      "answers": [
       "was doing"
      ],
      "why": "Два действия шли одновременно (*while*): *was doing* и was helping.",
      "wrong": [
       {
        "a": [
         "did"
        ],
        "why": "Брат делал уроки всё то время, пока я помогал маме, — длинное действие: *was doing*."
       },
       {
        "a": [
         "were doing"
        ],
        "why": "my brother — он: *was*."
       },
       {
        "a": [
         "doing"
        ],
        "why": "Перед -ing нужен *was*: was doing."
       }
      ],
      "other": "Нужно was + doing."
     }
    },
    {
     "q": "We were watching a film when my phone ___ (ring).",
     "answers": [
      "rang"
     ],
     "why": "Телефон зазвонил посреди фильма — короткое действие: *rang* (ring – rang – rung).",
     "wrong": [
      {
       "a": [
        "was ringing"
       ],
       "why": "Звонок прервал фильм — это короткое действие в Past Simple: *rang*."
      },
      {
       "a": [
        "ringed"
       ],
       "why": "ring — неправильный глагол: ring – *rang* – rung."
      },
      {
       "a": [
        "rung"
       ],
       "why": "*rung* — третья форма. В Past Simple — *rang*."
      }
     ],
     "other": "Нужна вторая форма ring: rang.",
     "retry": {
      "q": "Kate was walking her dog when she ___ (see) her old school friend.",
      "answers": [
       "saw"
      ],
      "why": "Увидела подругу посреди прогулки — короткое действие: *saw* (see – saw – seen).",
      "wrong": [
       {
        "a": [
         "was seeing"
        ],
        "why": "Увидеть — короткое действие, оно прервало прогулку: *saw*."
       },
       {
        "a": [
         "seed"
        ],
        "why": "see — неправильный глагол: see – *saw* – seen."
       },
       {
        "a": [
         "seen"
        ],
        "why": "*seen* — третья форма. В Past Simple — *saw*."
       },
       {
        "a": [
         "sees"
        ],
        "why": "*sees* — настоящее время. Это было в прошлом: *saw*."
       }
      ],
      "other": "Нужна вторая форма see: saw."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что случилось?",
   "say": "Соедини: что делали — и что вдруг случилось.",
   "hint": "Смотри на смысл и на слова he / she / them / it — они подскажут, о ком речь.",
   "items": [
    {
     "pairs": [
      {
       "l": "I was looking through old family photos",
       "r": "when I found a picture of my great-grandad.",
       "why": "Смотрел старые фото — и нашёл снимок прадедушки."
      },
      {
       "l": "My parents were celebrating their anniversary",
       "r": "when the waiter brought them a cake.",
       "why": "Родители праздновали — и официант принёс им торт."
      },
      {
       "l": "Tom was arguing with his brother",
       "r": "when their dad came in.",
       "why": "Братья спорили — и вошёл их папа."
      },
      {
       "l": "We were walking home from school",
       "r": "when we met our new neighbours.",
       "why": "Шли из школы — и встретили новых соседей."
      },
      {
       "l": "Granny was knitting a jumper for me",
       "r": "when she lost her glasses.",
       "why": "Бабушка вязала — и потеряла очки."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I was writing a birthday card for my sister",
        "r": "when I spilt juice on it.",
        "why": "Подписывал открытку — и пролил на неё сок."
       },
       {
        "l": "My little cousins were playing hide-and-seek",
        "r": "when one of them fell off the sofa.",
        "why": "Играли в прятки — и один из них упал с дивана."
       },
       {
        "l": "Mum was talking to our neighbour over the fence",
        "r": "when his dog jumped over it.",
        "why": "Мама говорила с соседом через забор — и его собака перепрыгнула через забор."
       },
       {
        "l": "Grandpa was telling us a funny story",
        "r": "when he suddenly forgot the ending.",
        "why": "Дедушка рассказывал историю — и забыл конец."
       },
       {
        "l": "We were having a picnic with our relatives",
        "r": "when a wasp stung my uncle.",
        "why": "Был пикник с родственниками — и оса ужалила дядю."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Действие шло — was / were + V-ing. Короткое, которое его прервало, — Past Simple. I / he / she — was, we / you / they — were.",
   "items": [
    {
     "q": "I was chatting with my best friend online when my mum ___ into the room.",
     "opts": [
      {
       "t": "came",
       "ok": true,
       "why": "Мама вошла — короткое действие, оно прервало болтовню: *came*."
      },
      {
       "t": "was coming",
       "why": "Мама вошла в один момент — это короткое действие: *came*."
      },
      {
       "t": "comes",
       "why": "*comes* — настоящее время. Это было в прошлом: *came*."
      }
     ],
     "retry": {
      "q": "My grandparents were having tea in the garden when it ___ to rain.",
      "opts": [
       {
        "t": "started",
        "ok": true,
        "why": "Дождь начался посреди чаепития — короткое действие: *started*."
       },
       {
        "t": "was starting",
        "why": "Начаться — короткое действие, оно прервало чаепитие: *started*."
       },
       {
        "t": "starts",
        "why": "*starts* — настоящее время. Это было в прошлом: *started*."
       }
      ]
     }
    },
    {
     "q": "While my sister ___ her room, I was making a cake for Mum's birthday.",
     "opts": [
      {
       "t": "was tidying",
       "ok": true,
       "why": "Сестра — she: *was* + tidying."
      },
      {
       "t": "were tidying",
       "why": "my sister — она, одна: *was*, не were."
      },
      {
       "t": "tidying",
       "why": "Без was не получится: нужно *was tidying*."
      }
     ],
     "retry": {
      "q": "While Dad ___ the car, the kids were playing football in the garden.",
      "opts": [
       {
        "t": "was washing",
        "ok": true,
        "why": "Dad — он: *was* + washing."
       },
       {
        "t": "were washing",
        "why": "Dad — он, один: *was*, не were."
       },
       {
        "t": "washing",
        "why": "Без was не получится: нужно *was washing*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что прервало?",
   "hint": "Ищи короткое действие в Past Simple, которое случилось *посреди* длинного (was / were + V-ing).",
   "items": [
    {
     "task": "Нажми на все глаголы в Past Simple, которые *прервали* длинное действие.",
     "text": "Last Sunday we were having a big family lunch when the doorbell rang. It was Uncle Max! While he was taking off his coat, my little sister jumped out from behind the sofa. Everyone laughed.",
     "ok": [
      12,
      27
     ],
     "notes": {
      "4": "were having — длинное действие, его прервали.",
      "12": "rang — звонок в дверь прервал обед.",
      "14": "was — здесь просто «это был дядя Макс», ничего не прерывает.",
      "20": "was taking — длинное действие: дядя снимал пальто.",
      "27": "jumped — сестра выпрыгнула, пока дядя снимал пальто.",
      "34": "laughed — Past Simple, но ничего не прерывает: просто следующее событие."
     },
     "why": "Прервали длинные действия *rang* (звонок посреди обеда) и *jumped* (сестра выпрыгнула, пока дядя снимал пальто). *laughed* — просто следующее событие.",
     "retry": {
      "task": "Нажми на все глаголы в Past Simple, которые *прервали* длинное действие.",
      "text": "Yesterday I was doing my homework when my cousin called. While we were talking, my dog ate my pen! Then Mum came in and laughed at us.",
      "ok": [
       9,
       16
      ],
      "notes": {
       "3": "was doing — длинное действие, его прервали.",
       "9": "called — звонок прервал уроки.",
       "13": "were talking — длинное действие.",
       "16": "ate — собака съела ручку посреди разговора.",
       "21": "came — Past Simple, но ничего не прерывает: следующее событие.",
       "24": "laughed — тоже просто следующее событие."
      },
      "why": "Прервали длинные действия *called* (звонок во время уроков) и *ate* (собака съела ручку во время разговора). *came* и *laughed* — просто следующие события."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини в одно предложение",
   "say": "Соедини два предложения в одно со словом в скобках.",
   "hint": "when: длинное (was / were + V-ing) + when + короткое (Past Simple). while: оба действия длинные — оба was / were + V-ing.",
   "items": [
    {
     "src": "My uncle was driving to our house. His car broke down. (when)",
     "task": "Начни так: My uncle was …",
     "answers": [
      "My uncle was driving to our house when his car broke down."
     ],
     "why": "Дядя ехал — *was driving*; поломка прервала поездку — *when his car broke down*.",
     "wrong": [
      {
       "a": [
        "My uncle was driving to our house when his car was breaking down."
       ],
       "why": "Машина сломалась в один момент — короткое действие: *broke down*."
      },
      {
       "a": [
        "My uncle drove to our house when his car broke down."
       ],
       "why": "Поездка длилась — нужен Past Continuous: *was driving*."
      },
      {
       "a": [
        "My uncle was driving to our house while his car broke down."
       ],
       "why": "Перед коротким действием — *when*."
      }
     ],
     "other": "Нужно: My uncle was driving to our house when his car broke down.",
     "retry": {
      "src": "Lucy was looking for her keys. Her brother came in. (when)",
      "task": "Начни так: Lucy was …",
      "answers": [
       "Lucy was looking for her keys when her brother came in."
      ],
      "why": "Люси искала ключи — *was looking*; брат вошёл — короткое действие: *when her brother came in*.",
      "wrong": [
       {
        "a": [
         "Lucy was looking for her keys when her brother was coming in."
        ],
        "why": "Брат вошёл в один момент — короткое действие: *came in*."
       },
       {
        "a": [
         "Lucy looked for her keys when her brother came in."
        ],
        "why": "Поиски длились — нужен Past Continuous: *was looking*."
       },
       {
        "a": [
         "Lucy was looking for her keys while her brother came in."
        ],
        "why": "Перед коротким действием — *when*."
       }
      ],
      "other": "Нужно: Lucy was looking for her keys when her brother came in."
     }
    },
    {
     "src": "Mum was ironing. At the same time Dad was making breakfast. (while)",
     "task": "Начни так: Mum was …",
     "answers": [
      "Mum was ironing while Dad was making breakfast."
     ],
     "why": "Оба действия шли одновременно — оба в Past Continuous: *was ironing while Dad was making*.",
     "wrong": [
      {
       "a": [
        "Mum was ironing while Dad made breakfast."
       ],
       "why": "Папа готовил завтрак всё то же время — длинное действие: *was making*."
      },
      {
       "a": [
        "Mum was ironing while Dad were making breakfast."
       ],
       "why": "Dad — он: *was making*."
      },
      {
       "a": [
        "Mum ironed while Dad was making breakfast."
       ],
       "why": "Мама гладила всё это время — нужно *was ironing*."
      }
     ],
     "other": "Нужно: Mum was ironing while Dad was making breakfast.",
     "retry": {
      "src": "The children were playing outside. At the same time their parents were chatting with the neighbours. (while)",
      "task": "Начни так: The children were …",
      "answers": [
       "The children were playing outside while their parents were chatting with the neighbours."
      ],
      "why": "Оба действия шли одновременно — оба в Past Continuous: *were playing while … were chatting*.",
      "wrong": [
       {
        "a": [
         "The children were playing outside while their parents chatted with the neighbours."
        ],
        "why": "Родители болтали всё то же время — длинное действие: *were chatting*."
       },
       {
        "a": [
         "The children were playing outside while their parents was chatting with the neighbours."
        ],
        "why": "parents — они: *were chatting*."
       },
       {
        "a": [
         "The children played outside while their parents were chatting with the neighbours."
        ],
        "why": "Дети играли всё это время — нужно *were playing*."
       }
      ],
      "other": "Нужно: The children were playing outside while their parents were chatting with the neighbours."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Прервали или одновременно?",
   "say": "Разложи предложения: одно действие прервало другое — или оба шли одновременно.",
   "hint": "Прервали: одно действие was / were + V-ing, другое — Past Simple. Одновременно: оба глагола — was / were + V-ing.",
   "items": [
    {
     "cols": [
      "Прервали",
      "Одновременно"
     ],
     "why": "Если одно действие в Past Simple — оно прервало длинное (даже с while). Если оба в Past Continuous — шли одновременно.",
     "cards": [
      {
       "t": "I was tidying my room when my aunt phoned.",
       "c": 0,
       "why": "*phoned* — короткое, прервало уборку."
      },
      {
       "t": "Ben was cycling to school when he met his cousin.",
       "c": 0,
       "why": "*met* — короткое, прервало поездку."
      },
      {
       "t": "While Mum was shopping, she lost her purse.",
       "c": 0,
       "why": "*lost* — короткое, случилось посреди покупок. while тут перед длинным действием."
      },
      {
       "t": "While Dad was washing up, I was drying the plates.",
       "c": 1,
       "why": "Оба в Past Continuous — шли одновременно."
      },
      {
       "t": "My sisters were singing while Grandma was playing the piano.",
       "c": 1,
       "why": "Оба в Past Continuous — шли одновременно."
      },
      {
       "t": "While Tom was cooking, his wife was laying the table.",
       "c": 1,
       "why": "Оба в Past Continuous — шли одновременно."
      }
     ],
     "retry": {
      "cols": [
       "Прервали",
       "Одновременно"
      ],
      "why": "Если одно действие в Past Simple — оно прервало длинное (даже с while). Если оба в Past Continuous — шли одновременно.",
      "cards": [
       {
        "t": "We were having breakfast when Grandpa arrived.",
        "c": 0,
        "why": "*arrived* — короткое, прервало завтрак."
       },
       {
        "t": "Emma was reading when her brother switched off the light.",
        "c": 0,
        "why": "*switched off* — короткое, прервало чтение."
       },
       {
        "t": "While I was getting dressed, my phone rang.",
        "c": 0,
        "why": "*rang* — короткое, случилось посреди сборов."
       },
       {
        "t": "While Gran was baking, Grandpa was fixing the gate.",
        "c": 1,
        "why": "Оба в Past Continuous — шли одновременно."
       },
       {
        "t": "My parents were talking while we were watching TV.",
        "c": 1,
        "why": "Оба в Past Continuous — шли одновременно."
       },
       {
        "t": "While Ann was studying, her sister was listening to music.",
        "c": 1,
        "why": "Оба в Past Continuous — шли одновременно."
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
   "hint": "Проверь when / while и was / were: when — перед коротким действием, while — перед длинным; I / he / she — was, we / they — were.",
   "items": [
    {
     "s": "I was looking for my phone while my sister found it under the sofa.",
     "bad": 6,
     "fix": [
      "when"
     ],
     "why": "Перед коротким действием (*found*) — *when*.",
     "wrong": [
      {
       "a": [
        "as"
       ],
       "why": "*as* тоже вводит длинное действие, как while. Перед коротким (found) — *when*."
      }
     ],
     "pick": {
      "1": "*was looking* — верно: поиски длились.",
      "9": "*found* — верно: короткое действие. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "Dad was reading a story to my little brother while he fell asleep.",
      "bad": 9,
      "fix": [
       "when"
      ],
      "why": "Перед коротким действием (*fell asleep*) — *when*.",
      "wrong": [
       {
        "a": [
         "as"
        ],
        "why": "*as* тоже вводит длинное действие, как while. Перед коротким (fell asleep) — *when*."
       }
      ],
      "pick": {
       "1": "*was reading* — верно: чтение длилось.",
       "11": "*fell asleep* — верно: короткое действие. Ошибка в слове перед ним."
      }
     }
    },
    {
     "s": "My grandparents was dancing when the band stopped playing.",
     "bad": 2,
     "fix": [
      "were"
     ],
     "why": "grandparents — они, много: *were dancing*.",
     "wrong": [
      {
       "a": [
        "is",
        "are"
       ],
       "why": "Это было в прошлом: *were*."
      }
     ],
     "pick": {
      "7": "*stopped* — верно: короткое действие в Past Simple. Ошибка в was / were."
     },
     "retry": {
      "s": "We was having breakfast when Uncle Joe arrived.",
      "bad": 1,
      "fix": [
       "were"
      ],
      "why": "we — *were having*.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "Это было в прошлом: *were*."
       }
      ],
      "pick": {
       "7": "*arrived* — верно: короткое действие в Past Simple. Ошибка в was / were."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Как это было?",
   "say": "Прочитай предложение и реши, верно ли утверждение после стрелки.",
   "hint": "Past Continuous — действие уже шло. Past Simple после when — короткое действие посреди него. while + оба в Past Continuous — одновременно.",
   "items": [
    {
     "q": "Верно ли понято предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "When Anna came home, her parents were having dinner. → Her parents started dinner before Anna came.",
       "ok": true,
       "why": "*were having* — ужин уже шёл, когда Анна пришла.",
       "brief": "Ужин уже шёл — верно."
      },
      {
       "s": "While Max was playing the guitar, his sister was singing. → Max played first, and then his sister sang.",
       "ok": false,
       "why": "*while* + оба в Past Continuous — действия шли одновременно, а не по очереди.",
       "brief": "Одновременно, а не по очереди."
      },
      {
       "s": "I was writing to my pen friend when the computer crashed. → I finished the letter before the computer crashed.",
       "ok": false,
       "why": "*was writing* — письмо было не дописано: компьютер сломался посреди работы.",
       "brief": "Не дописал — компьютер прервал."
      },
      {
       "s": "We were waiting for the bus when we saw our teacher. → We saw our teacher at the bus stop.",
       "ok": true,
       "why": "Увидели учителя, пока ждали автобус, — значит, на остановке.",
       "brief": "На остановке — верно."
      }
     ],
     "why": "Past Continuous — действие уже шло. Past Simple после when — короткое действие посреди него. while + оба в Past Continuous — одновременно.",
     "retry": {
      "q": "Верно ли понято предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Dad was cooking while Mum was cleaning the windows. → They were busy at the same time.",
        "ok": true,
        "why": "*while* + оба в Past Continuous — одновременно.",
        "brief": "Одновременно — верно."
       },
       {
        "s": "Lily was sleeping when her phone rang. → Lily went to bed after the phone rang.",
        "ok": false,
        "why": "*was sleeping* — Лили уже спала, когда зазвонил телефон.",
        "brief": "Она уже спала."
       },
       {
        "s": "My cousin was riding his bike when he fell off. → He fell off during the ride.",
        "ok": true,
        "why": "*fell off* прервало поездку — упал во время езды.",
        "brief": "Во время поездки — верно."
       },
       {
        "s": "While Grandma was knitting, Grandpa was reading. → Grandma started knitting after Grandpa finished reading.",
        "ok": false,
        "why": "Оба в Past Continuous с while — делали это одновременно.",
        "brief": "Одновременно, а не после."
       }
      ],
      "why": "Past Continuous — действие уже шло. Past Simple после when — короткое действие посреди него. while + оба в Past Continuous — одновременно."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Длинное действие — was / were + V-ing, короткое — Past Simple. Подумай, где нужен when, а где while.",
   "items": [
    {
     "ru": "Я делал уроки, когда мне позвонила бабушка.",
     "words": [
      "I",
      "was",
      "doing",
      "my",
      "homework",
      "when",
      "my",
      "grandma",
      "called",
      "me"
     ],
     "answer": "I was doing my homework when my grandma called me.",
     "alt": [
      "When my grandma called me, I was doing my homework."
     ],
     "extra": [
      "while"
     ],
     "extraWhy": {
      "while": "Перед коротким действием (called) — *when*, а не while."
     },
     "why": "Длинное действие — *was doing*, короткое — *called*, перед ним *when*.",
     "other": "Начни с I was doing my homework, потом when…",
     "retry": {
      "ru": "Пока папа чинил машину, мы готовили обед.",
      "words": [
       "While",
       "Dad",
       "was",
       "fixing",
       "the",
       "car",
       "we",
       "were",
       "making",
       "lunch"
      ],
      "answer": "While Dad was fixing the car, we were making lunch.",
      "alt": [
       "We were making lunch while Dad was fixing the car."
      ],
      "extra": [
       "fixed"
      ],
      "extraWhy": {
       "fixed": "Папа чинил машину всё то время, пока мы готовили, — *was fixing*, а не fixed."
      },
      "why": "Оба действия шли одновременно: *was fixing* и *were making*, перед первым — *while*.",
      "other": "Начни с While Dad was fixing the car, потом we were…"
     }
    }
   ]
  }
 ]
};
