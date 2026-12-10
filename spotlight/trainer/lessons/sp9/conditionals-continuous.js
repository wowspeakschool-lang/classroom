/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-conditionals-continuous",
 "grade": 9,
 "group": "10+",
 "module": "Module 7 · Staying safe",
 "topic": "Conditionals (Type 2)",
 "title": "If it weren't raining…, If he hadn't been texting…: условные с Continuous",
 "memo": {
  "rule": "В условных бывает и Continuous — когда важно, что действие *длится*: прямо сейчас (2-й тип) или длилось в тот момент в прошлом (3-й тип). Вторая часть — как обычно.",
  "table": {
   "head": [
    "",
    "Часть с if",
    "Пример"
   ],
   "rows": [
    [
     "2-й тип\n*сейчас*",
     "{b:were / was}\n+ V‑{o:ing}",
     "If it {b:weren't} rain{o:ing}, we could go hiking.\nЕсли бы сейчас не шёл дождь, мы могли бы пойти в поход."
    ],
    [
     "3-й тип\n*тогда*",
     "{b:had been}\n+ V‑{o:ing}",
     "If he {b:hadn't been} text{o:ing}, he wouldn't have fallen.\nЕсли бы он не переписывался в телефоне, он бы не упал."
    ]
   ]
  },
  "tables": [
   {
    "title": "Вторая часть — как обычно",
    "head": [
     "",
     "Вторая часть",
     "О чём"
    ],
    "rows": [
     [
      "2-й тип",
      "{p:would / could / might}\n+ глагол",
      "«…бы» сейчас"
     ],
     [
      "3-й тип",
      "{p:would / could / might have}\n+ V3",
      "«…бы» тогда, в прошлом"
     ]
    ]
   },
   {
    "title": "На самом деле — всё наоборот",
    "head": [
     "Факт",
     "Если бы…"
    ],
    "rows": [
     [
      "Dad {r:is working} today.\nПапа сегодня работает.",
      "If Dad {g:weren't working}, …\nЕсли бы папа не работал, …"
     ],
     [
      "Ann {r:was running}.\nАнна бежала.",
      "If Ann {g:hadn't been running}, …\nЕсли бы Анна не бежала, …"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "If it isn't snowing, we would go sledging.",
    "good": "If it weren't snowing, we would go sledging.",
    "why": "Воображаемое «сейчас» — прошедшая форма: *were / was* + V-ing."
   },
   {
    "bad": "If Kim hadn't been chat on the phone, she would have heard the alarm.",
    "good": "If Kim hadn't been chatting on the phone, she would have heard the alarm.",
    "why": "После *been* — глагол с -ing."
   },
   {
    "bad": "If I hadn't been running, I wouldn't fall.",
    "good": "If I hadn't been running, I wouldn't have fallen.",
    "why": "О прошлом во второй части — *would have* + V3."
   }
  ],
  "remember": "Длится *сейчас* → {b:were / was} + V-{o:ing}. Длилось *тогда* → {b:had been} + V-{o:ing}. С I, he, she, it можно и were, и was.",
  "note": "Отрицание: weren't / wasn't + V-ing, hadn't been + V-ing. Were во всех лицах звучит официальнее, was — разговорнее.",
  "examples": [
   {
    "en": "If Paul wasn't working today, we could go to the beach.",
    "ru": "Если бы Пол сегодня не работал, мы могли бы пойти на пляж."
   },
   {
    "en": "If the baby weren't sleeping, I would turn the music up.",
    "ru": "Если бы малыш не спал, я бы сделал музыку погромче."
   },
   {
    "en": "If Ben hadn't been riding so fast, he wouldn't have hit the tree.",
    "ru": "Если бы Бен не ехал так быстро, он бы не врезался в дерево."
   },
   {
    "en": "If they had been wearing seat belts, they wouldn't have been hurt.",
    "ru": "Если бы они были пристёгнуты, они бы не пострадали."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Сейчас или тогда?",
   "hint": "Действие идёт *сейчас* → were / was + V-ing (2-й тип). Действие *длилось тогда*, в прошлом → had been + V-ing (3-й тип).",
   "items": [
    {
     "q": "It's raining heavily. If it ___, we could go hiking in the hills.",
     "opts": [
      {
       "t": "weren't raining",
       "ok": true,
       "why": "Дождь идёт *прямо сейчас*, а мы представляем обратное — 2-й тип: *weren't raining*."
      },
      {
       "t": "isn't raining",
       "why": "*isn't raining* — реальное настоящее. В воображаемом «если бы» нужна прошедшая форма: *weren't raining*."
      },
      {
       "t": "hadn't been raining",
       "why": "*hadn't been raining* — о прошлом (3-й тип). А дождь идёт сейчас и вторая часть *could go* — о сейчас: *weren't raining*."
      }
     ],
     "retry": {
      "q": "Dad is driving at the moment. If he ___, he would answer the phone.",
      "opts": [
       {
        "t": "weren't driving",
        "ok": true,
        "why": "Папа ведёт машину *сейчас* — 2-й тип: *weren't driving*."
       },
       {
        "t": "isn't driving",
        "why": "*isn't driving* — реальное настоящее. В «если бы» нужна прошедшая форма: *weren't driving*."
       },
       {
        "t": "hadn't been driving",
        "why": "*hadn't been driving* — о прошлом. А папа за рулём сейчас: *weren't driving*."
       }
      ]
     }
    },
    {
     "q": "Sam fell off his bike yesterday. If he ___ so fast, he wouldn't have fallen.",
     "opts": [
      {
       "t": "hadn't been riding",
       "ok": true,
       "why": "Сэм ехал быстро *вчера*, действие длилось — 3-й тип: *hadn't been riding*."
      },
      {
       "t": "wasn't riding",
       "why": "*wasn't riding* — воображаемое сейчас (2-й тип). А падение было вчера: *hadn't been riding*."
      },
      {
       "t": "hadn't been ride",
       "why": "После *been* — глагол с -ing: hadn't been *riding*."
      }
     ],
     "retry": {
      "q": "Kate burnt her hand. If she ___ on the phone, she would have noticed the hot pan.",
      "opts": [
       {
        "t": "hadn't been chatting",
        "ok": true,
        "why": "Кейт болтала *тогда*, в прошлом, — 3-й тип: *hadn't been chatting*."
       },
       {
        "t": "wasn't chatting",
        "why": "*wasn't chatting* — воображаемое сейчас (2-й тип). А ожог уже случился: *hadn't been chatting*."
       },
       {
        "t": "hadn't been chat",
        "why": "После *been* — глагол с -ing: hadn't been *chatting*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Как закончить?",
   "hint": "Часть с *were / was + V-ing* — о сейчас, дальше *would + глагол*. Часть с *had been + V-ing* — о прошлом, дальше *would have + V3*.",
   "items": [
    {
     "cols": [
      "…, she would help us. (сейчас)",
      "…, she would have helped us. (тогда)"
     ],
     "cards": [
      {
       "t": "If Mum weren't working today",
       "c": 0,
       "why": "*weren't working* — о сейчас: дальше *would help*."
      },
      {
       "t": "If Lucy hadn't been sleeping",
       "c": 1,
       "why": "*hadn't been sleeping* — о прошлом: дальше *would have helped*."
      },
      {
       "t": "If Anna wasn't cooking dinner now",
       "c": 0,
       "why": "*wasn't cooking … now* — о сейчас: дальше *would help*."
      },
      {
       "t": "If my sister hadn't been doing her homework",
       "c": 1,
       "why": "*hadn't been doing* — о прошлом: дальше *would have helped*."
      },
      {
       "t": "If Grandma weren't resting at the moment",
       "c": 0,
       "why": "*weren't resting at the moment* — о сейчас: дальше *would help*."
      },
      {
       "t": "If Kate had been listening to us",
       "c": 1,
       "why": "*had been listening* — о прошлом: дальше *would have helped*."
      }
     ],
     "why": "were / was + V-ing → would + глагол; had been + V-ing → would have + V3.",
     "retry": {
      "cols": [
       "…, he could come with us. (сейчас)",
       "…, he could have come with us. (тогда)"
      ],
      "cards": [
       {
        "t": "If Tom weren't studying for his exam",
        "c": 0,
        "why": "*weren't studying* — о сейчас: дальше *could come*."
       },
       {
        "t": "If Max hadn't been working all day",
        "c": 1,
        "why": "*hadn't been working* — о прошлом: дальше *could have come*."
       },
       {
        "t": "If Dad wasn't fixing the car now",
        "c": 0,
        "why": "*wasn't fixing … now* — о сейчас: дальше *could come*."
       },
       {
        "t": "If Ben hadn't been feeling ill",
        "c": 1,
        "why": "*hadn't been feeling* — о прошлом: дальше *could have come*."
       },
       {
        "t": "If my brother weren't babysitting tonight",
        "c": 0,
        "why": "*weren't babysitting tonight* — о сейчас: дальше *could come*."
       },
       {
        "t": "If Leo had been waiting at the bus stop",
        "c": 1,
        "why": "*had been waiting* — о прошлом: дальше *could have come*."
       }
      ],
      "why": "were / was + V-ing → could + глагол; had been + V-ing → could have + V3."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Используй Continuous: действие длится сейчас или длилось тогда.",
   "hint": "Сейчас: *weren't / wasn't* + V-ing. Тогда, в прошлом: *hadn't been* / *had been* + V-ing.",
   "items": [
    {
     "q": "Look at the storm! If it ___ (not / rain), we could go for a walk.",
     "answers": [
      "weren't raining",
      "wasn't raining",
      "were not raining",
      "was not raining"
     ],
     "why": "Дождь идёт *сейчас* — 2-й тип: *weren't (wasn't) raining*.",
     "wrong": [
      {
       "a": [
        "isn't raining",
        "is not raining"
       ],
       "why": "*isn't raining* — реальное настоящее. В «если бы» нужна прошедшая форма: weren't raining."
      },
      {
       "a": [
        "hadn't been raining",
        "had not been raining"
       ],
       "why": "*hadn't been raining* — о прошлом. А шторм сейчас и дальше *could go*: weren't raining."
      },
      {
       "a": [
        "didn't rain"
       ],
       "why": "Дождь идёт *прямо сейчас* — нужен Continuous: weren't raining."
      }
     ],
     "other": "Нужно: weren't / wasn't + raining.",
     "retry": {
      "q": "Ann is babysitting her little brother now. If she ___ (not / babysit), she would come to the party.",
      "answers": [
       "weren't babysitting",
       "wasn't babysitting",
       "were not babysitting",
       "was not babysitting"
      ],
      "why": "Анна сидит с братом *сейчас* — 2-й тип: *weren't (wasn't) babysitting*.",
      "wrong": [
       {
        "a": [
         "isn't babysitting",
         "is not babysitting"
        ],
        "why": "*isn't babysitting* — реальное настоящее. В «если бы» нужна прошедшая форма: wasn't babysitting."
       },
       {
        "a": [
         "hadn't been babysitting",
         "had not been babysitting"
        ],
        "why": "*hadn't been babysitting* — о прошлом. А Анна занята сейчас: wasn't babysitting."
       },
       {
        "a": [
         "didn't babysit"
        ],
        "why": "Действие идёт *прямо сейчас* — нужен Continuous: wasn't babysitting."
       }
      ],
      "other": "Нужно: weren't / wasn't + babysitting."
     }
    },
    {
     "q": "Leo cut his finger. If he ___ (not / talk) while he was cutting the bread, he wouldn't have hurt himself.",
     "answers": [
      "hadn't been talking",
      "had not been talking"
     ],
     "why": "Лео болтал *тогда*, пока резал хлеб, — 3-й тип: *hadn't been talking*.",
     "wrong": [
      {
       "a": [
        "wasn't talking",
        "weren't talking",
        "was not talking",
        "were not talking"
       ],
       "why": "*wasn't talking* — воображаемое сейчас. А порезался он в прошлом: hadn't been talking."
      },
      {
       "a": [
        "hadn't been talk",
        "had not been talk"
       ],
       "why": "После *been* — глагол с -ing: hadn't been talking."
      }
     ],
     "other": "Нужно: hadn't been + talking.",
     "retry": {
      "q": "Mia fell on the stairs. If she ___ (not / look) at her phone, she would have seen the toy on the step.",
      "answers": [
       "hadn't been looking",
       "had not been looking"
      ],
      "why": "Мия смотрела в телефон *тогда*, в прошлом, — 3-й тип: *hadn't been looking*.",
      "wrong": [
       {
        "a": [
         "wasn't looking",
         "weren't looking",
         "was not looking",
         "were not looking"
        ],
        "why": "*wasn't looking* — воображаемое сейчас. А упала она в прошлом: hadn't been looking."
       },
       {
        "a": [
         "hadn't been look",
         "had not been look"
        ],
        "why": "После *been* — глагол с -ing: hadn't been looking."
       }
      ],
      "other": "Нужно: hadn't been + looking."
     }
    },
    {
     "q": "Jack got sunburnt on the beach. If he ___ (wear) a hat, he wouldn't have got sunburnt.",
     "answers": [
      "had been wearing"
     ],
     "why": "Джек был без шляпы *тогда*, в прошлом, — 3-й тип: *had been wearing*.",
     "wrong": [
      {
       "a": [
        "was wearing",
        "were wearing"
       ],
       "why": "*was wearing* — воображаемое сейчас. А обгорел он в прошлом: had been wearing."
      },
      {
       "a": [
        "had been wear",
        "had wear"
       ],
       "why": "После *been* — глагол с -ing: had been wearing."
      }
     ],
     "other": "Нужно: had been + wearing.",
     "retry": {
      "q": "We got lost in the forest. If we ___ (follow) the map, we wouldn't have got lost.",
      "answers": [
       "had been following"
      ],
      "why": "Мы шли без карты *тогда*, в прошлом, — 3-й тип: *had been following*.",
      "wrong": [
       {
        "a": [
         "were following",
         "was following"
        ],
        "why": "*were following* — воображаемое сейчас. А заблудились мы в прошлом: had been following."
       },
       {
        "a": [
         "had been follow",
         "had follow"
        ],
        "why": "После *been* — глагол с -ing: had been following."
       }
      ],
      "other": "Нужно: had been + following."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Дождь и скейтборд",
   "hint": "Сейчас: *weren't* + V-ing → would + глагол. Тогда: *hadn't been* + V-ing → would have + V3.",
   "items": [
    {
     "names": [
      "Liz",
      "Dan"
     ],
     "scene": "Лиз звонит Дэну и зовёт его в парк.",
     "lines": [
      {
       "who": 0,
       "t": "Hi Dan! Are you coming to the park?"
      },
      {
       "who": 1,
       "t": "I can't. It's pouring with rain. If it ___, I'd come.",
       "opts": [
        {
         "t": "weren't raining",
         "ok": true,
         "why": "Дождь идёт *сейчас* — 2-й тип: *weren't raining*."
        },
        {
         "t": "isn't raining",
         "why": "*isn't raining* — реальное настоящее. В «если бы» — прошедшая форма: weren't raining."
        },
        {
         "t": "hadn't been raining",
         "why": "*hadn't been raining* — о прошлом. А дождь идёт сейчас: weren't raining."
        }
       ]
      },
      {
       "who": 0,
       "t": "Shame. How's your brother? I heard he hurt his leg yesterday."
      },
      {
       "who": 1,
       "t": "Yes, he fell off his skateboard. Luckily, he had knee pads on. If he ___ them, it would have been much worse!",
       "opts": [
        {
         "t": "hadn't been wearing",
         "ok": true,
         "why": "Наколенники были на нём *тогда* — 3-й тип: *hadn't been wearing*."
        },
        {
         "t": "weren't wearing",
         "why": "*weren't wearing* — воображаемое сейчас. А упал он вчера: hadn't been wearing."
        },
        {
         "t": "hadn't been wear",
         "why": "После *been* — глагол с -ing: hadn't been wearing."
        }
       ]
      },
      {
       "who": 0,
       "t": "Poor thing! Why did he fall?"
      },
      {
       "who": 1,
       "t": "He was listening to music. If he hadn't been listening to music, he ___ the car coming.",
       "opts": [
        {
         "t": "would have heard",
         "ok": true,
         "why": "Речь о прошлом — вторая часть 3-го типа: *would have heard*."
        },
        {
         "t": "would hear",
         "why": "*would hear* — о сейчас. А всё случилось вчера: would have heard."
        },
        {
         "t": "will hear",
         "why": "*will hear* — реальное будущее. Здесь «услышал бы тогда»: would have heard."
        }
       ]
      }
     ],
     "why": "Сейчас — weren't + V-ing; тогда — hadn't been + V-ing, а дальше would have + V3.",
     "retry": {
      "names": [
       "Kim",
       "Olga"
      ],
      "scene": "Ким и Ольга занимаются в клубе скалолазов.",
      "lines": [
       {
        "who": 0,
        "t": "Are you going climbing with the club today?"
       },
       {
        "who": 1,
        "t": "No. It's so windy! If the wind ___ so hard, we'd go.",
        "opts": [
         {
          "t": "weren't blowing",
          "ok": true,
          "why": "Ветер дует *сейчас* — 2-й тип: *weren't blowing*."
         },
         {
          "t": "isn't blowing",
          "why": "*isn't blowing* — реальное настоящее. В «если бы» — прошедшая форма: weren't blowing."
         },
         {
          "t": "hadn't been blowing",
          "why": "*hadn't been blowing* — о прошлом. А ветер дует сейчас: weren't blowing."
         }
        ]
       },
       {
        "who": 0,
        "t": "I heard Max got lost on the last trip."
       },
       {
        "who": 1,
        "t": "Yes! If he ___ to the guide, he wouldn't have got lost.",
        "opts": [
         {
          "t": "had been listening",
          "ok": true,
          "why": "Макс не слушал *тогда* — 3-й тип: *had been listening*."
         },
         {
          "t": "was listening",
          "why": "*was listening* — воображаемое сейчас. А заблудился он в прошлом: had been listening."
         },
         {
          "t": "had been listen",
          "why": "После *been* — глагол с -ing: had been listening."
         }
        ]
       },
       {
        "who": 0,
        "t": "Was he scared?"
       },
       {
        "who": 1,
        "t": "Very! And if he hadn't been carrying his phone, we ___ him.",
        "opts": [
         {
          "t": "couldn't have found",
          "ok": true,
          "why": "Речь о прошлом — вторая часть 3-го типа: *couldn't have found*."
         },
         {
          "t": "couldn't find",
          "why": "*couldn't find* — о сейчас. А искали его в прошлом: couldn't have found."
         },
         {
          "t": "can't find",
          "why": "*can't find* — реальное настоящее. Здесь «не смогли бы тогда»: couldn't have found."
         }
        ]
       }
      ],
      "why": "Сейчас — weren't + V-ing; тогда — had been + V-ing, а дальше could have + V3."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что случилось с Беном?",
   "hint": "Воображаемое прошлое — *had been* + V-ing. was / were + V-ing без had been — это другое.",
   "items": [
    {
     "task": "Нажми на все глаголы с -ing, которые стоят после had been / hadn't been.",
     "text": "Yesterday Ben was cycling home in the rain and wasn't looking at the road. If he hadn't been riding so fast, he wouldn't have fallen. If he had been wearing a helmet, he wouldn't have hurt his head. If it weren't raining now, we would visit him.",
     "ok": [
      18,
      29
     ],
     "notes": {
      "3": "*was cycling* — просто рассказ о том, что было, а не условие.",
      "10": "*wasn't looking* — тоже просто рассказ о прошлом, не после had been.",
      "41": "*weren't raining now* — воображаемое сейчас (2-й тип), не had been."
     },
     "why": "После had been: *hadn't been riding*, *had been wearing* — воображаемое прошлое.",
     "retry": {
      "task": "Нажми на все глаголы с -ing, которые стоят после had been / hadn't been.",
      "text": "Last Saturday Kate and Amy were walking in the hills when a storm started. If they hadn't been chatting all the time, they would have noticed the dark clouds. If they had been carrying a map, they wouldn't have got lost. If it weren't snowing today, they would go back there.",
      "ok": [
       18,
       33
      ],
      "notes": {
       "6": "*were walking* — просто рассказ о том, что было, а не условие.",
       "44": "*weren't snowing today* — воображаемое сейчас (2-й тип), не had been."
      },
      "why": "После had been: *hadn't been chatting*, *had been carrying* — воображаемое прошлое."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Если бы не…",
   "say": "Перепиши как условное предложение: что было бы, если бы всё было наоборот.",
   "hint": "Представь обратное. Сейчас → If … weren't / wasn't + V-ing, … would / could + глагол. Тогда → If … hadn't been + V-ing, … would have + V3.",
   "items": [
    {
     "src": "It is snowing, so we can't go out.",
     "task": "Начни с *If it* и используй *could*.",
     "answers": [
      "If it weren't snowing, we could go out.",
      "If it wasn't snowing, we could go out.",
      "If it were not snowing, we could go out.",
      "If it was not snowing, we could go out."
     ],
     "why": "Снег идёт *сейчас* — 2-й тип: If it *weren't snowing*, we *could go* out.",
     "wrong": [
      {
       "a": [
        "If it isn't snowing, we could go out.",
        "If it is not snowing, we could go out."
       ],
       "why": "*isn't snowing* — реальное настоящее. В «если бы» — прошедшая форма: weren't snowing."
      },
      {
       "a": [
        "If it hadn't been snowing, we could go out."
       ],
       "why": "*hadn't been snowing* — о прошлом. А снег идёт сейчас: weren't snowing."
      },
      {
       "a": [
        "If it weren't snowing, we can go out.",
        "If it wasn't snowing, we can go out."
       ],
       "why": "Во второй части «могли бы» — *could*, а не can."
      }
     ],
     "other": "Схема: If it weren't snowing, we could go out.",
     "retry": {
      "src": "Dad is working, so he can't take us to the beach.",
      "task": "Начни с *If Dad* и используй *could*.",
      "answers": [
       "If Dad weren't working, he could take us to the beach.",
       "If Dad wasn't working, he could take us to the beach.",
       "If Dad were not working, he could take us to the beach.",
       "If Dad was not working, he could take us to the beach."
      ],
      "why": "Папа работает *сейчас* — 2-й тип: If Dad *weren't working*, he *could take* us.",
      "wrong": [
       {
        "a": [
         "If Dad isn't working, he could take us to the beach.",
         "If Dad is not working, he could take us to the beach."
        ],
        "why": "*isn't working* — реальное настоящее. В «если бы» — прошедшая форма: weren't working."
       },
       {
        "a": [
         "If Dad hadn't been working, he could take us to the beach."
        ],
        "why": "*hadn't been working* — о прошлом. А папа работает сейчас: weren't working."
       },
       {
        "a": [
         "If Dad weren't working, he can take us to the beach.",
         "If Dad wasn't working, he can take us to the beach."
        ],
        "why": "Во второй части «мог бы» — *could*, а не can."
       }
      ],
      "other": "Схема: If Dad weren't working, he could take us to the beach."
     }
    },
    {
     "src": "Ella was texting, so she didn't hear the fire alarm.",
     "task": "Начни с *If Ella*.",
     "answers": [
      "If Ella hadn't been texting, she would have heard the fire alarm.",
      "If Ella had not been texting, she would have heard the fire alarm.",
      "If Ella hadn't been texting, she'd have heard the fire alarm."
     ],
     "why": "Элла переписывалась *тогда* — 3-й тип: If Ella *hadn't been texting*, she *would have heard* the alarm.",
     "wrong": [
      {
       "a": [
        "If Ella wasn't texting, she would have heard the fire alarm.",
        "If Ella weren't texting, she would have heard the fire alarm."
       ],
       "why": "*wasn't texting* — воображаемое сейчас. А тревога была в прошлом: hadn't been texting."
      },
      {
       "a": [
        "If Ella hadn't been texting, she would hear the fire alarm."
       ],
       "why": "*would hear* — о сейчас. О прошлом — *would have heard*."
      },
      {
       "a": [
        "If Ella hadn't been text, she would have heard the fire alarm."
       ],
       "why": "После *been* — глагол с -ing: hadn't been texting."
      }
     ],
     "other": "Схема: If Ella hadn't been texting, she would have heard the fire alarm.",
     "retry": {
      "src": "Tom was running by the pool, so he slipped.",
      "task": "Начни с *If Tom*.",
      "answers": [
       "If Tom hadn't been running by the pool, he wouldn't have slipped.",
       "If Tom had not been running by the pool, he would not have slipped.",
       "If Tom hadn't been running by the pool, he would not have slipped.",
       "If Tom had not been running by the pool, he wouldn't have slipped."
      ],
      "why": "Том бежал *тогда* — 3-й тип: If Tom *hadn't been running*, he *wouldn't have slipped*.",
      "wrong": [
       {
        "a": [
         "If Tom wasn't running by the pool, he wouldn't have slipped.",
         "If Tom weren't running by the pool, he wouldn't have slipped."
        ],
        "why": "*wasn't running* — воображаемое сейчас. А поскользнулся он в прошлом: hadn't been running."
       },
       {
        "a": [
         "If Tom hadn't been running by the pool, he wouldn't slip."
        ],
        "why": "*wouldn't slip* — о сейчас. О прошлом — *wouldn't have slipped*."
       },
       {
        "a": [
         "If Tom hadn't been run by the pool, he wouldn't have slipped."
        ],
        "why": "После *been* — глагол с -ing: hadn't been running."
       }
      ],
      "other": "Схема: If Tom hadn't been running by the pool, he wouldn't have slipped."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Собери предложение",
   "hint": "Сначала реши, о каком времени часть с if: *were + V-ing* — о сейчас (would + глагол), *had been + V-ing* — о прошлом (would have + V3). Потом проверь смысл.",
   "items": [
    {
     "pairs": [
      {
       "l": "If it weren't raining,",
       "r": "we wouldn't need our umbrellas.",
       "why": "Дождь идёт сейчас — *wouldn't need* зонты."
      },
      {
       "l": "If the baby weren't sleeping,",
       "r": "we could turn the music up.",
       "why": "Малыш спит сейчас — поэтому нельзя сделать музыку громче: *could turn up*."
      },
      {
       "l": "If I hadn't been texting,",
       "r": "I wouldn't have walked into the lamp post.",
       "why": "Переписывался тогда — и врезался в столб: *wouldn't have walked*."
      },
      {
       "l": "If they had been wearing seat belts,",
       "r": "they wouldn't have been hurt in the crash.",
       "why": "Ремни — тогда, в аварии: *wouldn't have been hurt*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "If the wind weren't blowing so hard,",
        "r": "we could go sailing.",
        "why": "Ветер дует сейчас — поэтому нельзя под парусом: *could go sailing*."
       },
       {
        "l": "If my sister weren't doing her homework,",
        "r": "she would play with me.",
        "why": "Сестра делает уроки сейчас: *would play*."
       },
       {
        "l": "If Ben had been looking at the road,",
        "r": "he wouldn't have hit the tree.",
        "why": "Бен не смотрел на дорогу тогда: *wouldn't have hit*."
       },
       {
        "l": "If we had been listening to the guide,",
        "r": "we wouldn't have got lost.",
        "why": "Не слушали экскурсовода тогда: *wouldn't have got lost*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "hint": "Проверь по порядку: сейчас или тогда? После *been* — V-ing. Во второй части о прошлом — *have* + V3.",
   "items": [
    {
     "s": "If it isn't raining now, we would go to the beach.",
     "bad": 2,
     "fix": [
      "weren't",
      "wasn't"
     ],
     "why": "Воображаемое «сейчас» — прошедшая форма: If it *weren't (wasn't)* raining.",
     "wrong": [
      {
       "a": [
        "hadn't"
       ],
       "why": "*hadn't* было бы о прошлом, да и после него нужно been. Дождь идёт сейчас: weren't."
      },
      {
       "a": [
        "aren't"
       ],
       "why": "*aren't* — тоже настоящее, да и с it не сочетается. Нужно: weren't / wasn't."
      }
     ],
     "pick": {
      "6": "*would go* — верно для 2-го типа. Ошибка в части с if."
     },
     "retry": {
      "s": "If Mum isn't working today, she would take us to the zoo.",
      "bad": 2,
      "fix": [
       "weren't",
       "wasn't"
      ],
      "why": "Воображаемое «сейчас» — прошедшая форма: If Mum *weren't (wasn't)* working.",
      "wrong": [
       {
        "a": [
         "hadn't"
        ],
        "why": "*hadn't* было бы о прошлом. Мама работает сегодня: weren't / wasn't."
       },
       {
        "a": [
         "aren't"
        ],
        "why": "*aren't* — тоже настоящее, да и с Mum не сочетается. Нужно: weren't / wasn't."
       }
      ],
      "pick": {
       "6": "*would take* — верно для 2-го типа. Ошибка в части с if."
      }
     }
    },
    {
     "s": "If Kate hadn't been chat on the phone, she would have heard the doorbell.",
     "bad": 4,
     "fix": [
      "chatting"
     ],
     "why": "После *been* — глагол с -ing: hadn't been *chatting*.",
     "wrong": [
      {
       "a": [
        "chatted"
       ],
       "why": "После *been* в Continuous — -ing, а не -ed: chatting."
      },
      {
       "a": [
        "chating"
       ],
       "why": "Удвой t: chat — *chatting*."
      }
     ],
     "pick": {
      "11": "*would have heard* — верно для 3-го типа. Ошибка в части с if."
     },
     "retry": {
      "s": "If we had been wear our helmets, we wouldn't have hurt our heads.",
      "bad": 4,
      "fix": [
       "wearing"
      ],
      "why": "После *been* — глагол с -ing: had been *wearing*.",
      "wrong": [
       {
        "a": [
         "worn"
        ],
        "why": "*worn* — это V3. После *been* в Continuous — -ing: wearing."
       }
      ],
      "pick": {
       "10": "*wouldn't have hurt* — верно (hurt — hurt — hurt). Ошибка в части с if."
      }
     }
    },
    {
     "s": "If Max hadn't been running, he wouldn't have fell.",
     "bad": 8,
     "fix": [
      "fallen"
     ],
     "why": "Во второй части о прошлом — *have* + V3: fall — fell — *fallen*.",
     "wrong": [
      {
       "a": [
        "fall"
       ],
       "why": "После *have* — 3-я форма: fallen."
      }
     ],
     "pick": {
      "4": "*hadn't been running* — верно. Ошибка во второй части."
     },
     "retry": {
      "s": "If Lily had been watching the road, she wouldn't have broke her arm.",
      "bad": 10,
      "fix": [
       "broken"
      ],
      "why": "Во второй части о прошлом — *have* + V3: break — broke — *broken*.",
      "wrong": [
       {
        "a": [
         "break"
        ],
        "why": "После *have* — 3-я форма: broken."
       }
      ],
      "pick": {
       "4": "*had been watching* — верно. Ошибка во второй части."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Сейчас — were / was + V-ing и would + глагол. Тогда — had been + V-ing и would have + V3. Обе части должны быть об одном времени.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "If it weren't snowing, we could go to the park.",
       "ok": true,
       "why": "Всё верно: сейчас — weren't snowing, could go.",
       "brief": "Сейчас: weren't + V-ing."
      },
      {
       "s": "If Paul wasn't working today, we could go to the beach.",
       "ok": true,
       "why": "Всё верно: с he можно и was — wasn't working.",
       "brief": "was тоже можно."
      },
      {
       "s": "If she hadn't been texting, she would see the car.",
       "ok": false,
       "why": "Переписывалась тогда — вторая часть тоже о прошлом: *would have seen*.",
       "brief": "Нужно: would have seen."
      },
      {
       "s": "If I had been paying attention, I wouldn't have cut my finger.",
       "ok": true,
       "why": "Всё верно: тогда — had been paying, wouldn't have cut.",
       "brief": "Тогда: had been + V-ing."
      },
      {
       "s": "If the dog isn't barking, we would hear the radio.",
       "ok": false,
       "why": "Воображаемое сейчас — прошедшая форма: *weren't (wasn't) barking*.",
       "brief": "Нужно: wasn't barking."
      }
     ],
     "why": "Сейчас — were / was + V-ing; тогда — had been + V-ing.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "If my brother weren't sleeping, I would play the drums.",
        "ok": true,
        "why": "Всё верно: сейчас — weren't sleeping, would play.",
        "brief": "Сейчас: weren't + V-ing."
       },
       {
        "s": "If Ann wasn't studying, she could come with us.",
        "ok": true,
        "why": "Всё верно: с she можно и was — wasn't studying.",
        "brief": "was тоже можно."
       },
       {
        "s": "If we hadn't been talking, we would hear the announcement.",
        "ok": false,
        "why": "Болтали тогда — вторая часть тоже о прошлом: *would have heard*.",
        "brief": "Нужно: would have heard."
       },
       {
        "s": "If he had been driving more slowly, he wouldn't have crashed.",
        "ok": true,
        "why": "Всё верно: тогда — had been driving, wouldn't have crashed.",
        "brief": "Тогда: had been + V-ing."
       },
       {
        "s": "If it isn't raining, we would have a picnic.",
        "ok": false,
        "why": "Воображаемое сейчас — прошедшая форма: *weren't (wasn't) raining*.",
        "brief": "Нужно: weren't raining."
       }
      ],
      "why": "Сейчас — were / was + V-ing; тогда — had been + V-ing."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Сейчас: If + were / weren't + V-ing, … would + глагол. Тогда: If + had been / hadn't been + V-ing, … would have + V3.",
   "items": [
    {
     "ru": "Если бы сейчас не шёл снег, мы бы пошли кататься на санках.",
     "words": [
      "If",
      "it",
      "weren't",
      "snowing",
      "we",
      "would",
      "go",
      "sledging"
     ],
     "extra": [
      "isn't"
     ],
     "answer": "If it weren't snowing, we would go sledging.",
     "alt": [
      "We would go sledging if it weren't snowing."
     ],
     "why": "Снег идёт сейчас — 2-й тип: *weren't snowing*, *would go*.",
     "extraWhy": {
      "isn't": "*isn't* — реальное настоящее. В «если бы» — weren't."
     },
     "wrong": [
      {
       "a": "If it weren't snowing would we go sledging.",
       "why": "Это не вопрос: we would go."
      }
     ],
     "other": "Начни с If it weren't snowing…",
     "retry": {
      "ru": "Если бы сейчас не дул ветер, мы бы пошли под парусом.",
      "words": [
       "If",
       "the",
       "wind",
       "weren't",
       "blowing",
       "we",
       "would",
       "go",
       "sailing"
      ],
      "extra": [
       "isn't"
      ],
      "answer": "If the wind weren't blowing, we would go sailing.",
      "alt": [
       "We would go sailing if the wind weren't blowing."
      ],
      "why": "Ветер дует сейчас — 2-й тип: *weren't blowing*, *would go*.",
      "extraWhy": {
       "isn't": "*isn't* — реальное настоящее. В «если бы» — weren't."
      },
      "wrong": [
       {
        "a": "If the wind weren't blowing would we go sailing.",
        "why": "Это не вопрос: we would go."
       }
      ],
      "other": "Начни с If the wind weren't blowing…"
     }
    },
    {
     "ru": "Если бы Том не переписывался, он бы не врезался в фонарный столб.",
     "words": [
      "If",
      "Tom",
      "hadn't",
      "been",
      "texting",
      "he",
      "wouldn't",
      "have",
      "walked",
      "into",
      "the",
      "lamp",
      "post"
     ],
     "extra": [
      "wasn't"
     ],
     "answer": "If Tom hadn't been texting, he wouldn't have walked into the lamp post.",
     "alt": [
      "Tom wouldn't have walked into the lamp post if he hadn't been texting."
     ],
     "why": "Переписывался тогда — 3-й тип: *hadn't been texting*, *wouldn't have walked*.",
     "extraWhy": {
      "wasn't": "*wasn't texting* — воображаемое сейчас. А столкновение было в прошлом: hadn't been."
     },
     "wrong": [
      {
       "a": "If Tom hadn't texting been, he wouldn't have walked into the lamp post.",
       "why": "Порядок: hadn't *been texting*."
      }
     ],
     "other": "Начни с If Tom hadn't been texting…",
     "retry": {
      "ru": "Если бы мы следили за временем, мы бы не опоздали на поезд.",
      "words": [
       "If",
       "we",
       "had",
       "been",
       "watching",
       "the",
       "time",
       "we",
       "wouldn't",
       "have",
       "missed",
       "the",
       "train"
      ],
      "extra": [
       "were"
      ],
      "answer": "If we had been watching the time, we wouldn't have missed the train.",
      "alt": [
       "We wouldn't have missed the train if we had been watching the time."
      ],
      "why": "Не следили тогда — 3-й тип: *had been watching*, *wouldn't have missed*.",
      "extraWhy": {
       "were": "*were watching* — воображаемое сейчас. А поезд ушёл в прошлом: had been."
      },
      "wrong": [
       {
        "a": "If we had watching been the time, we wouldn't have missed the train.",
        "why": "Порядок: had *been watching*."
       }
      ],
      "other": "Начни с If we had been watching…"
     }
    }
   ]
  }
 ]
};
