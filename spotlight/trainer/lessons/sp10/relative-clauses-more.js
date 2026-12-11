/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-relative-clauses-more",
 "grade": 10,
 "group": "10+",
 "module": "Module 8 · Technology",
 "topic": "Relative pronouns / Relative clauses",
 "title": "Relative clauses: …, which surprised me; most of whom; whose / of which",
 "memo": {
  "rule": "Три приёма, чтобы связать две мысли в одно предложение: {b:which} про *всю мысль*, {b:whose / of which} — «чей» о предмете, и «многие *из которых*» — {p:most} {b:of whom / of which}.",
  "table": {
   "head": [
    "",
    "Как",
    "Пример"
   ],
   "rows": [
    [
     "Про всю мысль",
     "{o:,} {b:which} = «что»\nвсегда после запятой",
     "My phone died{o:,} {b:which} was annoying.\nМой телефон разрядился, что было досадно."
    ],
    [
     "Чей — о предмете",
     "{b:whose} battery\n= the battery {b:of which}",
     "a laptop {b:whose} battery lasts all day\na laptop the battery {b:of which} lasts all day\nноутбук, батарея которого держит весь день"
    ]
   ]
  },
  "tables": [
   {
    "title": "Количество + of …",
    "head": [
     "",
     "Связка",
     "Пример"
    ],
    "rows": [
     [
      "Люди",
      "{p:most} {b:of whom}",
      "30 students, {p:most} {b:of whom} have phones\n30 учеников, у большинства из которых есть телефоны"
     ],
     [
      "Предметы",
      "{p:two} {b:of which}",
      "three robots, {p:two} {b:of which} can talk\nтри робота, два из которых умеют говорить"
     ],
     [
      "Чьих",
      "{p:one} {b:of whose}",
      "an inventor, {p:one} {b:of whose} robots won\nизобретатель, один из роботов которого победил"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He passed the test, what surprised everyone.",
    "good": "He passed the test, which surprised everyone.",
    "why": "Про всю мысль — *which*, а не what."
   },
   {
    "bad": "I have three tablets, two of them are broken.",
    "good": "I have three tablets, two of which are broken.",
    "why": "В одном предложении — *of which*. Of them — только в новом предложении."
   },
   {
    "bad": "two cousins, both of who are programmers",
    "good": "two cousins, both of whom are programmers",
    "why": "После *of* о людях — *whom*."
   }
  ],
  "remember": "После {p:some / most / all / none / both / two} + of — только {b:whom} (люди) и {b:which} (предметы), никогда не that и не them. Перед всеми этими уточнениями — {o:запятая}.",
  "note": "Two of them — тоже правильно, но только в отдельном предложении: I have three tablets. Two of them are broken.",
  "examples": [
   {
    "en": "Our robot won the competition, which surprised everyone.",
    "ru": "Наш робот победил на конкурсе, что всех удивило."
   },
   {
    "en": "I'd like a phone whose battery lasts a week.",
    "ru": "Я хочу телефон, батарея которого держит неделю."
   },
   {
    "en": "There are 25 students in our class, most of whom have laptops.",
    "ru": "В нашем классе 25 учеников, у большинства из которых есть ноутбуки."
   },
   {
    "en": "Grandad has lots of old gadgets, some of which still work.",
    "ru": "У дедушки много старых гаджетов, некоторые из которых ещё работают."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужное слово",
   "hint": "Про всю мысль — *, which*. «Из которых» — of *whom* (люди) / of *which* (предметы). «Чей» — *whose*.",
   "items": [
    {
     "q": "The printer stopped working again, ___ made Dad really angry.",
     "opts": [
      {
       "t": "which",
       "ok": true,
       "why": "*which* относится ко всей мысли: принтер опять сломался — и *это* разозлило папу."
      },
      {
       "t": "what",
       "why": "*what* — «то, что», он не присоединяется к целой фразе через запятую. Про всю мысль — *, which*."
      },
      {
       "t": "that",
       "why": "После запятой *that* не ставят. Про всю мысль — *which*."
      }
     ],
     "retry": {
      "q": "My laptop crashed in the middle of the test, ___ was a disaster.",
      "opts": [
       {
        "t": "which",
        "ok": true,
        "why": "*which* относится ко всей мысли: ноутбук завис во время теста — и *это* была катастрофа."
       },
       {
        "t": "what",
        "why": "*what* — «то, что», он не присоединяется к целой фразе через запятую. Про всю мысль — *, which*."
       },
       {
        "t": "that",
        "why": "После запятой *that* не ставят. Про всю мысль — *which*."
       }
      ]
     }
    },
    {
     "q": "We have three computers at home, two of ___ are very old.",
     "opts": [
      {
       "t": "which",
       "ok": true,
       "why": "«Два из которых» в одном предложении — *two of which* (о предметах)."
      },
      {
       "t": "them",
       "why": "*of them* — только в новом предложении: …at home. Two of them are old. В одном предложении — *of which*."
      },
      {
       "t": "whom",
       "why": "*whom* — о людях. О компьютерах — *of which*."
      }
     ],
     "retry": {
      "q": "There are 30 students in my class, most of ___ have smartphones.",
      "opts": [
       {
        "t": "whom",
        "ok": true,
        "why": "«Большинство из которых» о людях в одном предложении — *most of whom*."
       },
       {
        "t": "them",
        "why": "*of them* — только в новом предложении. В одном предложении — *of whom*."
       },
       {
        "t": "who",
        "why": "После *of* о людях ставят *whom*, не who."
       }
      ]
     }
    },
    {
     "q": "I'd like a phone ___ screen can't break.",
     "opts": [
      {
       "t": "whose",
       "ok": true,
       "why": "«Чей экран» — *whose* screen. Whose можно и о предметах."
      },
      {
       "t": "which",
       "why": "*which screen* — «какой экран». А здесь «телефон, *экран которого*» — *whose*."
      },
      {
       "t": "who's",
       "why": "*who's* = who is. «Чей» — *whose*."
      }
     ],
     "retry": {
      "q": "It's a robot ___ arms can lift 50 kilos.",
      "opts": [
       {
        "t": "whose",
        "ok": true,
        "why": "«Чьи руки» — *whose* arms. Whose можно и о предметах."
       },
       {
        "t": "which",
        "why": "*which arms* — «какие руки». А здесь «робот, *руки которого*» — *whose*."
       },
       {
        "t": "who's",
        "why": "*who's* = who is. «Чей» — *whose*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и конец",
   "hint": "О людях — of *whom*, о предметах — of *which*. Про всю мысль — *, which*. «Чей» — *whose*. Смотри и на смысл: два — both.",
   "items": [
    {
     "pairs": [
      {
       "l": "Our class has 28 students,",
       "r": "most of whom use the Internet every day.",
       "why": "Ученики — люди, их много: *most of whom*."
      },
      {
       "l": "I've got 200 photos on my phone,",
       "r": "half of which are selfies.",
       "why": "Фото — предметы: *half of which*."
      },
      {
       "l": "Tim forgot to save his essay,",
       "r": "which meant he had to write it again.",
       "why": "*which* — про всю мысль: забыл сохранить — и *это* значит, что пришлось писать заново."
      },
      {
       "l": "This is a gadget",
       "r": "whose battery never needs charging.",
       "why": "«Гаджет, батарея которого…» — *whose* battery."
      },
      {
       "l": "I have two cousins,",
       "r": "both of whom are programmers.",
       "why": "Кузенов двое — *both*, и это люди: *both of whom*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "There were 100 people at the tech fair,",
        "r": "many of whom were students.",
        "why": "Люди, их много: *many of whom*."
       },
       {
        "l": "My dad has three old laptops,",
        "r": "none of which work properly.",
        "why": "Ноутбуки — предметы: *none of which*."
       },
       {
        "l": "The Wi-Fi stopped working,",
        "r": "which was really annoying.",
        "why": "*which* — про всю мысль: вайфай пропал — и *это* раздражало."
       },
       {
        "l": "I met an inventor",
        "r": "whose robots can play football.",
        "why": "«Изобретатель, роботы которого…» — *whose* robots."
       },
       {
        "l": "I've got two sisters,",
        "r": "both of whom love video games.",
        "why": "Сестёр двое — *both*, и это люди: *both of whom*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши одно слово",
   "hint": "О людях после of — *whom*, о предметах — *which*. Про всю мысль — *which*.",
   "items": [
    {
     "q": "I have lots of friends online, some of ___ live in other countries.",
     "answers": [
      "whom"
     ],
     "why": "Друзья — люди: «некоторые из которых» — *some of whom*.",
     "wrong": [
      {
       "a": [
        "them"
       ],
       "why": "*of them* — только в новом предложении. В одном предложении — *of whom*."
      },
      {
       "a": [
        "who"
       ],
       "why": "После *of* о людях ставят *whom*, не who."
      },
      {
       "a": [
        "which"
       ],
       "why": "*which* — о предметах. О друзьях — *whom*."
      }
     ],
     "other": "О людях после of — особая форма.",
     "retry": {
      "q": "Our teacher has two sons, both of ___ are engineers.",
      "answers": [
       "whom"
      ],
      "why": "Сыновья — люди: «оба из которых» — *both of whom*.",
      "wrong": [
       {
        "a": [
         "them"
        ],
        "why": "*of them* — только в новом предложении. В одном предложении — *of whom*."
       },
       {
        "a": [
         "who"
        ],
        "why": "После *of* о людях ставят *whom*, не who."
       },
       {
        "a": [
         "which"
        ],
        "why": "*which* — о предметах. О сыновьях — *whom*."
       }
      ],
      "other": "О людях после of — особая форма."
     }
    },
    {
     "q": "My grandad has lots of old gadgets, most of ___ don't work any more.",
     "answers": [
      "which"
     ],
     "why": "Гаджеты — предметы: «большинство из которых» — *most of which*.",
     "wrong": [
      {
       "a": [
        "them"
       ],
       "why": "*of them* — только в новом предложении. В одном предложении — *of which*."
      },
      {
       "a": [
        "that"
       ],
       "why": "После *of* *that* не ставят — нужно *which*."
      },
      {
       "a": [
        "whom"
       ],
       "why": "*whom* — о людях. О гаджетах — *which*."
      }
     ],
     "other": "О предметах после of.",
     "retry": {
      "q": "The shop sells ten kinds of headphones, all of ___ are wireless.",
      "answers": [
       "which"
      ],
      "why": "Наушники — предметы: «все из которых» — *all of which*.",
      "wrong": [
       {
        "a": [
         "them"
        ],
        "why": "*of them* — только в новом предложении. В одном предложении — *of which*."
       },
       {
        "a": [
         "that"
        ],
        "why": "После *of* *that* не ставят — нужно *which*."
       },
       {
        "a": [
         "whom"
        ],
        "why": "*whom* — о людях. О наушниках — *which*."
       }
      ],
      "other": "О предметах после of."
     }
    },
    {
     "q": "It rained all day, ___ meant we couldn't go out.",
     "answers": [
      "which"
     ],
     "why": "*which* — про всю мысль: весь день шёл дождь — и *это* значило, что гулять нельзя.",
     "wrong": [
      {
       "a": [
        "what"
       ],
       "why": "*what* — «то, что», он не присоединяется к целой фразе через запятую. Про всю мысль — *, which*."
      },
      {
       "a": [
        "that"
       ],
       "why": "После запятой *that* не ставят. Про всю мысль — *which*."
      },
      {
       "a": [
        "it"
       ],
       "why": "*it* начнёт новое предложение, а здесь нужна связка после запятой — *which*."
      }
     ],
     "other": "Связка про всю мысль.",
     "retry": {
      "q": "Ben won the robotics competition, ___ made his parents very proud.",
      "answers": [
       "which"
      ],
      "why": "*which* — про всю мысль: Бен победил — и *это* заставило родителей гордиться.",
      "wrong": [
       {
        "a": [
         "what"
        ],
        "why": "*what* — «то, что», он не присоединяется к целой фразе через запятую. Про всю мысль — *, which*."
       },
       {
        "a": [
         "that"
        ],
        "why": "После запятой *that* не ставят. Про всю мысль — *which*."
       },
       {
        "a": [
         "it"
        ],
        "why": "*it* начнёт новое предложение, а здесь нужна связка после запятой — *which*."
       }
      ],
      "other": "Связка про всю мысль."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Which про всю мысль",
   "hint": "Which про всю мысль стоит после запятой в конце фразы и переводится «что». Which про одно слово стоит сразу после него и переводится «который».",
   "items": [
    {
     "task": "Нажми на все which, которые относятся ко всей мысли (по-русски «что»), а не к одному слову.",
     "text": "Yesterday my phone fell into the bath, which was a disaster. I took it to a shop which repairs phones. The man fixed it in ten minutes, which really surprised me. He also sold me a case which is waterproof. I paid only ten pounds, which was great!",
     "ok": [
      7,
      27,
      45
     ],
     "notes": {
      "7": "Про всю мысль: телефон упал в ванну — *что* было катастрофой.",
      "17": "Это «который»: магазин, *который* чинит телефоны. Относится к слову shop.",
      "27": "Про всю мысль: починил за десять минут — *что* меня удивило.",
      "37": "Это «который»: чехол, *который* не пропускает воду. Относится к слову case.",
      "45": "Про всю мысль: заплатил всего десять фунтов — *что* было здорово."
     },
     "why": "Which про всю мысль = «что»: стоит после запятой и относится ко всему, что сказано перед ним.",
     "retry": {
      "task": "Нажми на все which, которые относятся ко всей мысли (по-русски «что»), а не к одному слову.",
      "text": "Last week our school got new computers, which made everyone happy. The computers, which are very fast, are in Room 5. Our teacher let us play a game on them, which was fun. But the game which we chose was too easy. Then the Internet stopped working, which was annoying.",
      "ok": [
       7,
       30,
       47
      ],
      "notes": {
       "7": "Про всю мысль: школа получила компьютеры — *что* всех обрадовало.",
       "13": "Это «которые»: компьютеры, *которые* очень быстрые. Относится к слову computers.",
       "30": "Про всю мысль: учитель разрешил поиграть — *что* было весело.",
       "36": "Это «которую»: игра, *которую* мы выбрали. Относится к слову game.",
       "47": "Про всю мысль: интернет отключился — *что* раздражало."
      },
      "why": "Which про всю мысль = «что»: стоит после запятой и относится ко всему, что сказано перед ним."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Конкурс роботов",
   "hint": "Про всю мысль — *which*. «Из которых»: люди — of *whom*, предметы — of *which*. «Чей» — *whose*.",
   "items": [
    {
     "names": [
      "Kate",
      "Nick"
     ],
     "scene": "Кейт рассказывает Нику о школьном конкурсе роботов.",
     "lines": [
      {
       "who": 0,
       "t": "Our robot won first prize, ___ was a total surprise!",
       "opts": [
        {
         "t": "which",
         "ok": true,
         "why": "*which* — про всю мысль: робот победил — и *это* было сюрпризом."
        },
        {
         "t": "what",
         "why": "*what* — «то, что», он не присоединяется к целой фразе через запятую. Про всю мысль — *, which*."
        },
        {
         "t": "that",
         "why": "После запятой *that* не ставят. Про всю мысль — *which*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Wow! How many robots were there?"
      },
      {
       "who": 0,
       "t": "About twenty, most of ___ were built by older students.",
       "opts": [
        {
         "t": "which",
         "ok": true,
         "why": "Роботы — предметы: «большинство из которых» — *most of which*."
        },
        {
         "t": "them",
         "why": "*of them* — только в новом предложении. В одном предложении — *of which*."
        },
        {
         "t": "whom",
         "why": "*whom* — о людях. О роботах — *of which*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And who was on the jury?"
      },
      {
       "who": 0,
       "t": "Three engineers, all of ___ work for big tech companies.",
       "opts": [
        {
         "t": "whom",
         "ok": true,
         "why": "Инженеры — люди: «все из которых» — *all of whom*."
        },
        {
         "t": "them",
         "why": "*of them* — только в новом предложении. В одном предложении — *of whom*."
        },
        {
         "t": "which",
         "why": "*which* — о предметах. Об инженерах — *of whom*."
        }
       ]
      }
     ],
     "why": "Which про всю мысль — после запятой. Количество + of whom (люди) / of which (предметы) — в одном предложении, без them.",
     "retry": {
      "names": [
       "Lucy",
       "Ben"
      ],
      "scene": "Люси и Бен выбирают ноутбук в магазине техники.",
      "lines": [
       {
        "who": 1,
        "t": "Look at this laptop, ___ battery lasts twenty hours!",
        "opts": [
         {
          "t": "whose",
          "ok": true,
          "why": "«Ноутбук, батарея которого» — *whose* battery. Whose бывает и о предметах."
         },
         {
          "t": "which",
          "why": "*which battery* — «какая батарея». А здесь «батарея *которого*» — *whose*."
         },
         {
          "t": "who's",
          "why": "*who's* = who is. «Чей» — *whose*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Nice. But they've only got five laptops, most of ___ are really expensive.",
        "opts": [
         {
          "t": "which",
          "ok": true,
          "why": "Ноутбуки — предметы: «большинство из которых» — *most of which*."
         },
         {
          "t": "them",
          "why": "*of them* — только в новом предложении. В одном предложении — *of which*."
         },
         {
          "t": "that",
          "why": "После *of* *that* не ставят — нужно *which*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Let's ask the shop assistants for help."
       },
       {
        "who": 0,
        "t": "There are two over there, both of ___ look very busy.",
        "opts": [
         {
          "t": "whom",
          "ok": true,
          "why": "Продавцы — люди: «оба из которых» — *both of whom*."
         },
         {
          "t": "them",
          "why": "*of them* — только в новом предложении. В одном предложении — *of whom*."
         },
         {
          "t": "who",
          "why": "После *of* о людях ставят *whom*, не who."
         }
        ]
       }
      ],
      "why": "Whose — «чей», и о предметах тоже. Количество + of whom (люди) / of which (предметы) — в одном предложении, без them."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Который или что?",
   "hint": "Попробуй перевести which: «что» (про всё сказанное) или «который» (про слово перед ним)?",
   "items": [
    {
     "cols": [
      "«который» — про одно слово",
      "«что» — про всю мысль"
     ],
     "cards": [
      {
       "t": "My phone, which is new, has a great camera.",
       "c": 0,
       "why": "Телефон, *который* новый, — which про слово phone."
      },
      {
       "t": "I forgot my charger, which was stupid.",
       "c": 1,
       "why": "Забыл зарядку, *что* было глупо, — про всю мысль."
      },
      {
       "t": "The app which I use is free.",
       "c": 0,
       "why": "Приложение, *которым* я пользуюсь, — which про слово app."
      },
      {
       "t": "The video got a million views, which surprised us.",
       "c": 1,
       "why": "Видео набрало миллион просмотров, *что* нас удивило, — про всю мысль."
      },
      {
       "t": "I bought a tablet, which I use every day.",
       "c": 0,
       "why": "Планшет, *которым* я пользуюсь каждый день, — which про слово tablet."
      },
      {
       "t": "Dad fixed the printer himself, which saved us money.",
       "c": 1,
       "why": "Папа сам починил принтер, *что* сэкономило нам деньги, — про всю мысль."
      }
     ],
     "why": "Which про всю мысль переводится «что» и стоит в конце, после всего сказанного. Which про слово — «который», стоит сразу после этого слова.",
     "retry": {
      "cols": [
       "«который» — про одно слово",
       "«что» — про всю мысль"
      ],
      "cards": [
       {
        "t": "The robot, which was made in Japan, can dance.",
        "c": 0,
        "why": "Робот, *который* сделан в Японии, — which про слово robot."
       },
       {
        "t": "We lost the match, which was disappointing.",
        "c": 1,
        "why": "Мы проиграли матч, *что* было обидно, — про всю мысль."
       },
       {
        "t": "Give me the cable which is on the desk.",
        "c": 0,
        "why": "Кабель, *который* на столе, — which про слово cable."
       },
       {
        "t": "Mum let me stay up late, which was great.",
        "c": 1,
        "why": "Мама разрешила не ложиться допоздна, *что* было здорово, — про всю мысль."
       },
       {
        "t": "I read a book which was about the future.",
        "c": 0,
        "why": "Книга, *которая* о будущем, — which про слово book."
       },
       {
        "t": "My computer got a virus, which was a nightmare.",
        "c": 1,
        "why": "Компьютер подхватил вирус, *что* было кошмаром, — про всю мысль."
       }
      ],
      "why": "Which про всю мысль переводится «что» и стоит в конце, после всего сказанного. Which про слово — «который», стоит сразу после этого слова."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка: нажми на неё и впиши правильное слово.",
   "hint": "Про всю мысль — which, не what. «Из которых» в одном предложении — of whom / of which, не them. «Чей» — whose.",
   "items": [
    {
     "s": "My phone battery died during the call, what was really annoying.",
     "bad": 7,
     "fix": [
      "which"
     ],
     "why": "Про всю мысль — *which*, а не what.",
     "wrong": [
      {
       "a": [
        "that"
       ],
       "why": "После запятой *that* не ставят. Про всю мысль — *which*."
      }
     ],
     "pick": {
      "3": "*died* — верно: «разрядилась», прошлое."
     },
     "retry": {
      "s": "We forgot the Wi-Fi password, what meant we couldn't go online.",
      "bad": 5,
      "fix": [
       "which"
      ],
      "why": "Про всю мысль — *which*, а не what.",
      "wrong": [
       {
        "a": [
         "that"
        ],
        "why": "После запятой *that* не ставят. Про всю мысль — *which*."
       }
      ],
      "pick": {
       "1": "*forgot* — верно: прошлое от forget."
      }
     }
    },
    {
     "s": "I have three tablets, two of them are broken.",
     "bad": 6,
     "fix": [
      "which"
     ],
     "why": "В одном предложении «два из которых» — *two of which*.",
     "wrong": [
      {
       "a": [
        "that"
       ],
       "why": "После *of* *that* не ставят — нужно *which*."
      },
      {
       "a": [
        "whom"
       ],
       "why": "*whom* — о людях. О планшетах — *which*."
      }
     ],
     "pick": {
      "4": "*two* на месте: «два из которых». Ошибка — после of."
     },
     "retry": {
      "s": "Twenty people came to the talk, most of them were scientists.",
      "bad": 8,
      "fix": [
       "whom"
      ],
      "why": "В одном предложении о людях «большинство из которых» — *most of whom*.",
      "wrong": [
       {
        "a": [
         "who"
        ],
        "why": "После *of* о людях — *whom*, не who."
       },
       {
        "a": [
         "which"
        ],
        "why": "*which* — о предметах. О людях — *whom*."
       }
      ],
      "pick": {
       "6": "*most* на месте: «большинство из которых». Ошибка — после of."
      }
     }
    },
    {
     "s": "The company makes robots which arms move like human arms.",
     "bad": 4,
     "fix": [
      "whose"
     ],
     "why": "«Роботы, руки которых» — *whose* arms.",
     "wrong": [
      {
       "a": [
        "who's"
       ],
       "why": "*who's* = who is. «Чьи» — *whose*."
      },
      {
       "a": [
        "that"
       ],
       "why": "*that arms* — так нельзя. «Руки которых» — *whose*."
      }
     ],
     "pick": {
      "6": "*move* — верно: руки (их много) двигаются."
     },
     "retry": {
      "s": "I want a laptop which screen folds in half.",
      "bad": 4,
      "fix": [
       "whose"
      ],
      "why": "«Ноутбук, экран которого» — *whose* screen.",
      "wrong": [
       {
        "a": [
         "who's"
        ],
        "why": "*who's* = who is. «Чей» — *whose*."
       },
       {
        "a": [
         "that"
        ],
        "why": "*that screen* — так нельзя. «Экран которого» — *whose*."
       }
      ],
      "pick": {
       "6": "*folds* — верно: экран (он один) складывается."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сделай одно предложение",
   "hint": "of them → *of which* (предметы) / *of whom* (люди). This / It в начале второй фразы → *, which*.",
   "items": [
    {
     "src": "I have six apps for learning English. Most of them are free.",
     "task": "Соедини: I have six apps for learning English, most …",
     "answers": [
      "I have six apps for learning English, most of which are free."
     ],
     "why": "В одном предложении *of them* превращается в *of which* (о предметах).",
     "wrong": [
      {
       "a": [
        "I have six apps for learning English, most of them are free."
       ],
       "why": "*of them* — только в новом предложении. В одном — *of which*."
      },
      {
       "a": [
        "I have six apps for learning English, most of that are free."
       ],
       "why": "После *of* *that* не ставят — нужно *which*."
      },
      {
       "a": [
        "I have six apps for learning English, most of whom are free."
       ],
       "why": "*whom* — о людях. О приложениях — *of which*."
      }
     ],
     "other": "Схема: …, most of which are free.",
     "retry": {
      "src": "There are 25 students in our class. All of them have laptops.",
      "task": "Соедини: There are 25 students in our class, all …",
      "answers": [
       "There are 25 students in our class, all of whom have laptops."
      ],
      "why": "В одном предложении *of them* о людях превращается в *of whom*.",
      "wrong": [
       {
        "a": [
         "There are 25 students in our class, all of them have laptops."
        ],
        "why": "*of them* — только в новом предложении. В одном — *of whom*."
       },
       {
        "a": [
         "There are 25 students in our class, all of who have laptops."
        ],
        "why": "После *of* о людях — *whom*, не who."
       },
       {
        "a": [
         "There are 25 students in our class, all of which have laptops."
        ],
        "why": "*which* — о предметах. Об учениках — *of whom*."
       }
      ],
      "other": "Схема: …, all of whom have laptops."
     }
    },
    {
     "src": "Dad finally bought a new computer. This made us all very happy.",
     "task": "Соедини с помощью which: Dad finally bought a new computer, which …",
     "answers": [
      "Dad finally bought a new computer, which made us all very happy."
     ],
     "why": "*This* заменяем на *, which* — оно относится ко всей мысли: папа купил компьютер — и это нас обрадовало.",
     "wrong": [
      {
       "a": [
        "Dad finally bought a new computer, what made us all very happy."
       ],
       "why": "*what* — «то, что», он не присоединяется к целой фразе через запятую. Про всю мысль — *, which*."
      },
      {
       "a": [
        "Dad finally bought a new computer, that made us all very happy."
       ],
       "why": "После запятой *that* не ставят. Про всю мысль — *which*."
      },
      {
       "a": [
        "Dad finally bought a new computer, which this made us all very happy."
       ],
       "why": "*which* уже заменило *this* — второй раз this не нужен."
      }
     ],
     "other": "Схема: …, which made us all very happy.",
     "retry": {
      "src": "The robot started to dance. This made everyone laugh.",
      "task": "Соедини с помощью which: The robot started to dance, which …",
      "answers": [
       "The robot started to dance, which made everyone laugh."
      ],
      "why": "*This* заменяем на *, which* — оно относится ко всей мысли: робот начал танцевать — и это всех рассмешило.",
      "wrong": [
       {
        "a": [
         "The robot started to dance, what made everyone laugh."
        ],
        "why": "*what* — «то, что», он не присоединяется к целой фразе через запятую. Про всю мысль — *, which*."
       },
       {
        "a": [
         "The robot started to dance, that made everyone laugh."
        ],
        "why": "После запятой *that* не ставят. Про всю мысль — *which*."
       },
       {
        "a": [
         "The robot started to dance, which this made everyone laugh."
        ],
        "why": "*which* уже заменило *this* — второй раз this не нужен."
       }
      ],
      "other": "Схема: …, which made everyone laugh."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "«Экран которого» = the screen *of which*. «Оба из которых» = both *of whom* (люди).",
   "items": [
    {
     "ru": "Это ноутбук, батарея которого держит весь день.",
     "words": [
      "this",
      "is",
      "a",
      "laptop",
      "the",
      "battery",
      "of",
      "which",
      "lasts",
      "all",
      "day"
     ],
     "extra": [
      "that"
     ],
     "answer": "This is a laptop the battery of which lasts all day.",
     "why": "«Батарея которого» о предмете — *the battery of which* (то же, что whose battery).",
     "extraWhy": {
      "that": "После *of* *that* не ставят — нужно *which*."
     },
     "other": "Схема: This is a laptop + the battery of which + lasts all day.",
     "retry": {
      "ru": "Это телефон, экран которого не разбивается.",
      "words": [
       "this",
       "is",
       "a",
       "phone",
       "the",
       "screen",
       "of",
       "which",
       "doesn't",
       "break"
      ],
      "extra": [
       "that"
      ],
      "answer": "This is a phone the screen of which doesn't break.",
      "why": "«Экран которого» о предмете — *the screen of which* (то же, что whose screen).",
      "extraWhy": {
       "that": "После *of* *that* не ставят — нужно *which*."
      },
      "other": "Схема: This is a phone + the screen of which + doesn't break.",
      "alt": [
       "This is a phone of which the screen doesn't break."
      ]
     },
     "alt": [
      "This is a laptop of which the battery lasts all day."
     ]
    },
    {
     "ru": "У меня два брата, и оба любят компьютерные игры.",
     "words": [
      "I",
      "have",
      "two",
      "brothers",
      "both",
      "of",
      "whom",
      "love",
      "computer",
      "games"
     ],
     "extra": [
      "them"
     ],
     "answer": "I have two brothers, both of whom love computer games.",
     "why": "Братья — люди: в одном предложении «оба из которых» — *both of whom*.",
     "extraWhy": {
      "them": "*of them* — только в новом предложении. Здесь одно предложение — *of whom*."
     },
     "other": "Схема: I have two brothers, both of whom …",
     "retry": {
      "ru": "В нашем городе три музея, один из которых — музей науки.",
      "words": [
       "there",
       "are",
       "three",
       "museums",
       "in",
       "our",
       "town",
       "one",
       "of",
       "which",
       "is",
       "a",
       "science",
       "museum"
      ],
      "extra": [
       "them"
      ],
      "answer": "There are three museums in our town, one of which is a science museum.",
      "why": "Музеи — предметы: в одном предложении «один из которых» — *one of which*.",
      "extraWhy": {
       "them": "*of them* — только в новом предложении. Здесь одно предложение — *of which*."
      },
      "other": "Схема: There are three museums in our town, one of which …",
      "alt": [
       "In our town there are three museums, one of which is a science museum."
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди ошибку",
   "hint": "Проверь: после of — whom (люди) или which (предметы), не them и не who; про всю мысль — which.",
   "items": [
    {
     "q": "В четырёх предложениях всё верно. В одном — ошибка. Найди его.",
     "cards": [
      {
       "t": "I have two cousins, both of whom live in Kazan.",
       "why": "Верно: кузены — люди, *both of whom*."
      },
      {
       "t": "She has ten apps, most of which are games.",
       "why": "Верно: приложения — предметы, *most of which*."
      },
      {
       "t": "He won the game, which made him happy.",
       "why": "Верно: *which* про всю мысль."
      },
      {
       "t": "We have 30 robots, some of them can talk.",
       "ok": true,
       "why": "Ошибка: в одном предложении нужно *some of which*. Of them — только в новом предложении."
      },
      {
       "t": "It's a phone whose camera is amazing.",
       "why": "Верно: «телефон, камера которого» — *whose*."
      }
     ],
     "why": "В одном предложении — of whom / of which, не of them. Про всю мысль — which, «чей» — whose.",
     "retry": {
      "q": "В четырёх предложениях всё верно. В одном — ошибка. Найди его.",
      "cards": [
       {
        "t": "There were 50 people there, most of whom were young.",
        "why": "Верно: люди, *most of whom*."
       },
       {
        "t": "My laptop froze, which was annoying.",
        "why": "Верно: *which* про всю мысль."
       },
       {
        "t": "I bought two games, both of which are about space.",
        "why": "Верно: игры — предметы, *both of which*."
       },
       {
        "t": "He has three phones, all of who are new.",
        "ok": true,
        "why": "Ошибка: телефоны — предметы, нужно *all of which*. И о людях было бы whom, а не who."
       },
       {
        "t": "It's a robot whose eyes are cameras.",
        "why": "Верно: «робот, глаза которого» — *whose*."
       }
      ],
      "why": "После of: whom — люди, which — предметы. Про всю мысль — which, «чей» — whose."
     }
    }
   ]
  }
 ]
};
