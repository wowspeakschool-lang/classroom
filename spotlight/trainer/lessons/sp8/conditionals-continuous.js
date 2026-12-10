/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-conditionals-continuous",
 "grade": 8,
 "group": "10+",
 "module": "Module 8 · Pastimes",
 "topic": "Conditionals (Type 2)",
 "title": "Conditionals с Continuous: If it wasn't raining…, If I hadn't been running…",
 "memo": {
  "rule": "В условных предложениях бывает и Continuous — когда важно, что действие *длится*: как раз сейчас (2-й тип) или длилось тогда, в прошлом (3-й тип).",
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
     "If it {b:wasn't} rain{o:ing}, we would go kayaking.\nЕсли бы сейчас не шёл дождь, мы бы пошли кататься на каяках."
    ],
    [
     "3-й тип\n*тогда*",
     "{b:had been}\n+ V‑{o:ing}",
     "If I {b:hadn't been} runn{o:ing} so fast, I wouldn't have fallen.\nЕсли бы я не бежал так быстро, я бы не упал."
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
      "{p:would / could / might} + глагол",
      "о настоящем:\n«…бы» сейчас"
     ],
     [
      "3-й тип",
      "{p:would / could / might have} + V3",
      "о прошлом:\n«…бы» тогда"
     ]
    ]
   },
   {
    "title": "Что на самом деле — всё наоборот",
    "head": [
     "Факт",
     "Если бы…"
    ],
    "rows": [
     [
      "It {r:is raining} now.\nСейчас идёт дождь.",
      "If it {g:wasn't raining}, …\nЕсли бы не шёл дождь, …"
     ],
     [
      "Tom {r:was texting}.\nТом переписывался по телефону.",
      "If Tom {g:hadn't been texting}, …\nЕсли бы Том не переписывался, …"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "If it isn't raining, we would play tennis.",
    "good": "If it wasn't raining, we would play tennis.",
    "why": "Воображаемое «сейчас» — прошедшая форма: *was / were* + V-ing."
   },
   {
    "bad": "If Dan hadn't been watch TV, he would have heard the phone.",
    "good": "If Dan hadn't been watching TV, he would have heard the phone.",
    "why": "После *been* — глагол с -ing."
   },
   {
    "bad": "If I hadn't been cycling so fast, I wouldn't fall off.",
    "good": "If I hadn't been cycling so fast, I wouldn't have fallen off.",
    "why": "О прошлом — *would have* + V3."
   }
  ],
  "remember": "Длится *сейчас* → {b:were / was} + V-ing (2-й тип). Длилось *тогда* → {b:had been} + V-ing (3-й тип). Во 2-м типе с I, he, she, it можно и were, и was.",
  "note": "Continuous берём, когда действие длится (или длилось) в тот самый момент: идёт дождь, кто-то спит, бежал, болтал. Отрицание: weren't / wasn't + V-ing, hadn't been + V-ing.",
  "examples": [
   {
    "en": "If it wasn't snowing, we could go cycling.",
    "ru": "Если бы сейчас не шёл снег, мы могли бы покататься на велосипедах."
   },
   {
    "en": "If my brother weren't playing computer games, he would help me with my model plane.",
    "ru": "Если бы брат сейчас не играл в компьютерные игры, он бы помог мне с моделью самолёта."
   },
   {
    "en": "If I hadn't been talking to Kate, I would have heard the coach.",
    "ru": "Если бы я не болтал с Кейт, я бы услышал тренера."
   },
   {
    "en": "If they had been wearing helmets, they wouldn't have hurt their heads.",
    "ru": "Если бы они были в шлемах, они бы не ударились головой."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Длится *сейчас* → were/was + V-ing, потом would + глагол. Длилось *тогда* → had been + V-ing, потом would have + V3.",
   "items": [
    {
     "q": "Look out of the window! It's pouring. If it ___ now, we would go to the beach.",
     "opts": [
      {
       "t": "weren't raining",
       "ok": true,
       "why": "Это происходит *сейчас*, а мы представляем обратное: 2-й тип с Continuous — *weren't raining*."
      },
      {
       "t": "isn't raining",
       "why": "*isn't raining* — так говорят о реальном настоящем. А дождь идёт, «если бы он не шёл» — мы представляем обратное, это воображаемое: *weren't raining*."
      },
      {
       "t": "hadn't been raining",
       "why": "*hadn't been raining* — 3-й тип, о прошлом. А речь о том, что происходит сейчас: *weren't raining*."
      }
     ],
     "retry": {
      "q": "It's snowing heavily. If it ___, we could go for a bike ride.",
      "opts": [
       {
        "t": "weren't snowing",
        "ok": true,
        "why": "Это происходит *сейчас*, а мы представляем обратное: 2-й тип с Continuous — *weren't snowing*."
       },
       {
        "t": "isn't snowing",
        "why": "*isn't snowing* — так говорят о реальном настоящем. А снег идёт, «если бы он не шёл» — мы представляем обратное, это воображаемое: *weren't snowing*."
       },
       {
        "t": "hadn't been snowing",
        "why": "*hadn't been snowing* — 3-й тип, о прошлом. А речь о том, что происходит сейчас: *weren't snowing*."
       }
      ]
     }
    },
    {
     "q": "Tom can't come to the phone. If he ___ a shower, he would talk to you.",
     "opts": [
      {
       "t": "weren't having",
       "ok": true,
       "why": "Это происходит *сейчас*, а мы представляем обратное: 2-й тип с Continuous — *weren't having*."
      },
      {
       "t": "isn't having",
       "why": "*isn't having* — так говорят о реальном настоящем. А Том в душе, «если бы он не мылся» — мы представляем обратное, это воображаемое: *weren't having*."
      },
      {
       "t": "hadn't been having",
       "why": "*hadn't been having* — 3-й тип, о прошлом. А речь о том, что происходит сейчас: *weren't having*."
      }
     ],
     "retry": {
      "q": "Mum can't help us now. If she ___ dinner, she would drive us to the stadium.",
      "opts": [
       {
        "t": "weren't cooking",
        "ok": true,
        "why": "Это происходит *сейчас*, а мы представляем обратное: 2-й тип с Continuous — *weren't cooking*."
       },
       {
        "t": "isn't cooking",
        "why": "*isn't cooking* — так говорят о реальном настоящем. А мама готовит, «если бы она не готовила» — мы представляем обратное, это воображаемое: *weren't cooking*."
       },
       {
        "t": "hadn't been cooking",
        "why": "*hadn't been cooking* — 3-й тип, о прошлом. А речь о том, что происходит сейчас: *weren't cooking*."
       }
      ]
     }
    },
    {
     "q": "Jake fell off his bike yesterday. If he ___ so fast, he wouldn't have fallen.",
     "opts": [
      {
       "t": "hadn't been riding",
       "ok": true,
       "why": "Это было *в прошлом* и длилось: 3-й тип с Continuous — *hadn't been riding* («если бы он не ехал»)."
      },
      {
       "t": "wasn't riding",
       "why": "*wasn't riding* — 2-й тип, о настоящем. А это было в прошлом: *hadn't been riding*."
      },
      {
       "t": "hadn't been ride",
       "why": "После *been* — глагол с -ing: *hadn't been riding*."
      }
     ],
     "retry": {
      "q": "Anna didn't hear the coach's whistle. If she ___ to her friend, she would have heard it.",
      "opts": [
       {
        "t": "hadn't been talking",
        "ok": true,
        "why": "Это было *в прошлом* и длилось: 3-й тип с Continuous — *hadn't been talking* («если бы она не болтала»)."
       },
       {
        "t": "wasn't talking",
        "why": "*wasn't talking* — 2-й тип, о настоящем. А это было в прошлом: *hadn't been talking*."
       },
       {
        "t": "hadn't been talk",
        "why": "После *been* — глагол с -ing: *hadn't been talking*."
       }
      ]
     }
    },
    {
     "q": "If I hadn't been sleeping, I ___ the start of the match on TV.",
     "opts": [
      {
       "t": "wouldn't have missed",
       "ok": true,
       "why": "Часть с if — 3-й тип (had been + V-ing), значит, и результат в прошлом: *wouldn't have missed* («не пропустил бы»)."
      },
      {
       "t": "wouldn't miss",
       "why": "*wouldn't miss* — о настоящем (2-й тип). А это уже было: *wouldn't have missed*."
      },
      {
       "t": "won't miss",
       "why": "*won't miss* — о реальном будущем. А это уже было: *wouldn't have missed*."
      }
     ],
     "retry": {
      "q": "If we had been watching the race, we ___ the winner.",
      "opts": [
       {
        "t": "would have seen",
        "ok": true,
        "why": "Часть с if — 3-й тип (had been + V-ing), значит, и результат в прошлом: *would have seen* («увидели бы»)."
       },
       {
        "t": "would see",
        "why": "*would see* — о настоящем (2-й тип). А это уже было: *would have seen*."
       },
       {
        "t": "will see",
        "why": "*will see* — о реальном будущем. А это уже было: *would have seen*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Сейчас или тогда?",
   "say": "Разложи предложения: о чём они — о том, что происходит сейчас, или о прошлом?",
   "hint": "Смотри на форму: *were/was* + V-ing — сейчас; *had been* + V-ing — тогда, в прошлом.",
   "items": [
    {
     "cols": [
      "Сейчас (2-й тип)",
      "Тогда, в прошлом (3-й тип)"
     ],
     "why": "were/was + V-ing → would + глагол — о том, что длится *сейчас*. had been + V-ing → would have + V3 — о *прошлом*.",
     "cards": [
      {
       "t": "If it weren't raining, we would go sailing.",
       "c": 0,
       "why": "weren't raining → would go: дождь идёт *сейчас*."
      },
      {
       "t": "If I hadn't been texting, I wouldn't have missed my stop.",
       "c": 1,
       "why": "hadn't been texting → wouldn't have missed: это уже было."
      },
      {
       "t": "If my sister wasn't sleeping, I would play the drums.",
       "c": 0,
       "why": "wasn't sleeping → would play: сестра спит *сейчас*."
      },
      {
       "t": "If they had been wearing helmets, they wouldn't have got hurt.",
       "c": 1,
       "why": "had been wearing → wouldn't have got hurt: это уже было."
      },
      {
       "t": "If you weren't working today, we could go to the cinema.",
       "c": 0,
       "why": "weren't working → could go: ты работаешь *сегодня*."
      },
      {
       "t": "If Ben hadn't been running so fast, he wouldn't have tripped.",
       "c": 1,
       "why": "hadn't been running → wouldn't have tripped: это уже было."
      }
     ],
     "retry": {
      "cols": [
       "Сейчас (2-й тип)",
       "Тогда, в прошлом (3-й тип)"
      ],
      "why": "were/was + V-ing → would + глагол — о том, что длится *сейчас*. had been + V-ing → would have + V3 — о *прошлом*.",
      "cards": [
       {
        "t": "If the baby wasn't sleeping, we could listen to music.",
        "c": 0,
        "why": "wasn't sleeping → could listen: малыш спит *сейчас*."
       },
       {
        "t": "If we hadn't been chatting, we would have heard the announcement.",
        "c": 1,
        "why": "hadn't been chatting → would have heard: это уже было."
       },
       {
        "t": "If Dad weren't watching the match, he would help me.",
        "c": 0,
        "why": "weren't watching → would help: папа смотрит матч *сейчас*."
       },
       {
        "t": "If you had been paying attention, you would have caught the ball.",
        "c": 1,
        "why": "had been paying → would have caught: это уже было."
       },
       {
        "t": "If it wasn't snowing, we could go hiking.",
        "c": 0,
        "why": "wasn't snowing → could go: снег идёт *сейчас*."
       },
       {
        "t": "If Lucy hadn't been dancing all night, she wouldn't have felt so tired.",
        "c": 1,
        "why": "hadn't been dancing → wouldn't have felt: это уже было."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в форме Continuous. Сокращения (weren't, hadn't) тоже засчитаем.",
   "hint": "Длится сейчас → *weren't / wasn't* + V-ing. Длилось тогда → *had (not) been* + V-ing. Посмотри на вторую часть: would или would have?",
   "items": [
    {
     "q": "Sorry, I can't go skateboarding. If I ___ (not/study) for a test, I would come with you.",
     "answers": [
      "weren't studying",
      "wasn't studying",
      "were not studying",
      "was not studying"
     ],
     "why": "Готовлюсь к контрольной прямо сейчас — 2-й тип с Continuous: *weren't* (или wasn't) *studying*.",
     "wrong": [
      {
       "a": [
        "am not studying",
        "is not studying",
        "are not studying",
        "'m not studying",
        "isn't studying",
        "aren't studying"
       ],
       "why": "Это форма реального настоящего. А мы представляем обратное — нужна прошедшая форма: *weren't studying*."
      },
      {
       "a": [
        "hadn't been studying",
        "had not been studying"
       ],
       "why": "*hadn't been studying* — 3-й тип, о прошлом. А это происходит сейчас: *weren't studying*."
      },
      {
       "a": [
        "weren't study",
        "wasn't study",
        "didn't study",
        "hadn't study",
        "had not study"
       ],
       "why": "Действие длится прямо сейчас — нужно Continuous: *weren't studying*."
      }
     ],
     "other": "Схема: weren't / wasn't + V-ing.",
     "retry": {
      "q": "My brother can't play chess with you now. If he ___ (not/do) his homework, he would play.",
      "answers": [
       "weren't doing",
       "wasn't doing",
       "were not doing",
       "was not doing"
      ],
      "why": "Брат делает уроки прямо сейчас — 2-й тип с Continuous: *weren't* (или wasn't) *doing*.",
      "wrong": [
       {
        "a": [
         "am not doing",
         "is not doing",
         "are not doing",
         "'m not doing",
         "isn't doing",
         "aren't doing"
        ],
        "why": "Это форма реального настоящего. А мы представляем обратное — нужна прошедшая форма: *weren't doing*."
       },
       {
        "a": [
         "hadn't been doing",
         "had not been doing"
        ],
        "why": "*hadn't been doing* — 3-й тип, о прошлом. А это происходит сейчас: *weren't doing*."
       },
       {
        "a": [
         "weren't do",
         "wasn't do",
         "didn't do",
         "hadn't do",
         "had not do"
        ],
        "why": "Действие длится прямо сейчас — нужно Continuous: *weren't doing*."
       }
      ],
      "other": "Схема: weren't / wasn't + V-ing."
     }
    },
    {
     "q": "If Max ___ (not/play) video games all night, he wouldn't have felt so tired at the match.",
     "answers": [
      "hadn't been playing",
      "had not been playing"
     ],
     "why": "Макс играл всю ночь — длилось в прошлом: 3-й тип с Continuous — *hadn't been playing*.",
     "wrong": [
      {
       "a": [
        "weren't playing",
        "wasn't playing",
        "were not playing",
        "was not playing"
       ],
       "why": "*wasn't playing* — 2-й тип, о настоящем. А это было в прошлом: *hadn't been playing*."
      },
      {
       "a": [
        "hadn't played",
        "had not played"
       ],
       "why": "Так тоже можно сказать, но здесь нужна форма Continuous — действие длилось: *hadn't been playing*."
      },
      {
       "a": [
        "hadn't been play",
        "had not been play",
        "hadn't playing",
        "had not playing"
       ],
       "why": "Форма: *had been* + V-ing — hadn't been playing."
      }
     ],
     "other": "Схема: had (not) been + V-ing.",
     "retry": {
      "q": "If Sue ___ (not/text) during the lesson, the teacher wouldn't have taken her phone.",
      "answers": [
       "hadn't been texting",
       "had not been texting"
      ],
      "why": "Сью переписывалась весь урок — длилось в прошлом: 3-й тип с Continuous — *hadn't been texting*.",
      "wrong": [
       {
        "a": [
         "weren't texting",
         "wasn't texting",
         "were not texting",
         "was not texting"
        ],
        "why": "*wasn't texting* — 2-й тип, о настоящем. А это было в прошлом: *hadn't been texting*."
       },
       {
        "a": [
         "hadn't texted",
         "had not texted"
        ],
        "why": "Так тоже можно сказать, но здесь нужна форма Continuous — действие длилось: *hadn't been texting*."
       },
       {
        "a": [
         "hadn't been text",
         "had not been text",
         "hadn't texting",
         "had not texting"
        ],
        "why": "Форма: *had been* + V-ing — hadn't been texting."
       }
      ],
      "other": "Схема: had (not) been + V-ing."
     }
    },
    {
     "q": "Mum is busy. If she ___ (not/talk) on the phone, she would take us to the park.",
     "answers": [
      "weren't talking",
      "wasn't talking",
      "were not talking",
      "was not talking"
     ],
     "why": "Мама разговаривает по телефону прямо сейчас — 2-й тип с Continuous: *weren't* (или wasn't) *talking*.",
     "wrong": [
      {
       "a": [
        "am not talking",
        "is not talking",
        "are not talking",
        "'m not talking",
        "isn't talking",
        "aren't talking"
       ],
       "why": "Это форма реального настоящего. А мы представляем обратное — нужна прошедшая форма: *weren't talking*."
      },
      {
       "a": [
        "hadn't been talking",
        "had not been talking"
       ],
       "why": "*hadn't been talking* — 3-й тип, о прошлом. А это происходит сейчас: *weren't talking*."
      },
      {
       "a": [
        "weren't talk",
        "wasn't talk",
        "didn't talk",
        "hadn't talk",
        "had not talk"
       ],
       "why": "Действие длится прямо сейчас — нужно Continuous: *weren't talking*."
      }
     ],
     "other": "Схема: weren't / wasn't + V-ing.",
     "retry": {
      "q": "Dad is busy. If he ___ (not/fix) the car, he would play badminton with us.",
      "answers": [
       "weren't fixing",
       "wasn't fixing",
       "were not fixing",
       "was not fixing"
      ],
      "why": "Папа чинит машину прямо сейчас — 2-й тип с Continuous: *weren't* (или wasn't) *fixing*.",
      "wrong": [
       {
        "a": [
         "am not fixing",
         "is not fixing",
         "are not fixing",
         "'m not fixing",
         "isn't fixing",
         "aren't fixing"
        ],
        "why": "Это форма реального настоящего. А мы представляем обратное — нужна прошедшая форма: *weren't fixing*."
       },
       {
        "a": [
         "hadn't been fixing",
         "had not been fixing"
        ],
        "why": "*hadn't been fixing* — 3-й тип, о прошлом. А это происходит сейчас: *weren't fixing*."
       },
       {
        "a": [
         "weren't fix",
         "wasn't fix",
         "didn't fix",
         "hadn't fix",
         "had not fix"
        ],
        "why": "Действие длится прямо сейчас — нужно Continuous: *weren't fixing*."
       }
      ],
      "other": "Схема: weren't / wasn't + V-ing."
     }
    },
    {
     "q": "If we ___ (wait) at the right gate, we wouldn't have missed the bus to the stadium.",
     "answers": [
      "had been waiting"
     ],
     "why": "Мы ждали не у тех ворот — длилось в прошлом: 3-й тип с Continuous — *had been waiting*.",
     "wrong": [
      {
       "a": [
        "were waiting",
        "was waiting"
       ],
       "why": "*was waiting* — 2-й тип, о настоящем. А это было в прошлом: *had been waiting*."
      },
      {
       "a": [
        "had waited"
       ],
       "why": "Так тоже можно сказать, но здесь нужна форма Continuous — действие длилось: *had been waiting*."
      },
      {
       "a": [
        "had been wait",
        "had waiting"
       ],
       "why": "Форма: *had been* + V-ing — had been waiting."
      }
     ],
     "other": "Схема: had (not) been + V-ing.",
     "retry": {
      "q": "If you ___ (look) where you were going, you wouldn't have walked into the door.",
      "answers": [
       "had been looking"
      ],
      "why": "Ты не смотрел, куда идёшь — длилось в прошлом: 3-й тип с Continuous — *had been looking*.",
      "wrong": [
       {
        "a": [
         "were looking",
         "was looking"
        ],
        "why": "*was looking* — 2-й тип, о настоящем. А это было в прошлом: *had been looking*."
       },
       {
        "a": [
         "had looked"
        ],
        "why": "Так тоже можно сказать, но здесь нужна форма Continuous — действие длилось: *had been looking*."
       },
       {
        "a": [
         "had been look",
         "had looking"
        ],
        "why": "Форма: *had been* + V-ing — had been looking."
       }
      ],
      "other": "Схема: had (not) been + V-ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Позвони другу",
   "hint": "Сейчас: If + were/was + V-ing, … would + глагол. Тогда: If + had been + V-ing, … would have + V3.",
   "items": [
    {
     "names": [
      "Olivia",
      "Harry"
     ],
     "scene": "Оливия звонит Гарри и зовёт его на каток. Гарри занят.",
     "lines": [
      {
       "who": 0,
       "t": "Hi Harry! We're all at the ice rink. Are you coming?"
      },
      {
       "who": 1,
       "t": "I can't. I'm helping Dad in the garden. If I ___ him, I would come.",
       "opts": [
        {
         "t": "weren't helping",
         "ok": true,
         "why": "Гарри помогает папе *сейчас* — представляем обратное: *weren't helping*."
        },
        {
         "t": "am not helping",
         "why": "Это реальное настоящее. А Гарри как раз помогает — нужно *weren't helping*."
        },
        {
         "t": "hadn't been helping",
         "why": "Это 3-й тип, о прошлом. А Гарри помогает сейчас: *weren't helping*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! And why didn't you come to the match yesterday?"
      },
      {
       "who": 1,
       "t": "I was watching a film and forgot about it. If I ___ that film, I would have remembered.",
       "opts": [
        {
         "t": "hadn't been watching",
         "ok": true,
         "why": "Это было вчера и длилось: *hadn't been watching*."
        },
        {
         "t": "wasn't watching",
         "why": "Это 2-й тип, о настоящем. А фильм был вчера: *hadn't been watching*."
        },
        {
         "t": "hadn't been watch",
         "why": "После been — глагол с -ing: *hadn't been watching*."
        }
       ]
      },
      {
       "who": 0,
       "t": "You missed a great game! If you had been there, you ___ Ben score three goals.",
       "opts": [
        {
         "t": "would have seen",
         "ok": true,
         "why": "Матч уже прошёл: результат в прошлом — *would have seen*."
        },
        {
         "t": "would see",
         "why": "*would see* — о настоящем. Матч был вчера: *would have seen*."
        },
        {
         "t": "will see",
         "why": "*will see* — о реальном будущем. Матч уже прошёл: *would have seen*."
        }
       ]
      }
     ],
     "why": "Сейчас: weren't helping → would come. Вчера: hadn't been watching → would have remembered.",
     "retry": {
      "names": [
       "Mia",
       "Sam"
      ],
      "scene": "Сэм пришёл на баскетбол с перевязанной рукой.",
      "lines": [
       {
        "who": 0,
        "t": "Sam, what happened to your hand?"
       },
       {
        "who": 1,
        "t": "I fell off my skateboard yesterday. If I ___ so fast, I wouldn't have fallen.",
        "opts": [
         {
          "t": "hadn't been going",
          "ok": true,
          "why": "Это было вчера и длилось: *hadn't been going*."
         },
         {
          "t": "wasn't going",
          "why": "Это 2-й тип, о настоящем. А падение было вчера: *hadn't been going*."
         },
         {
          "t": "hadn't been go",
          "why": "После been — глагол с -ing: *hadn't been going*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no! So you can't play today?"
       },
       {
        "who": 1,
        "t": "No. If my hand ___ so much, I would play in the match.",
        "opts": [
         {
          "t": "weren't hurting",
          "ok": true,
          "why": "Рука болит *сейчас* — представляем обратное: *weren't hurting*."
         },
         {
          "t": "isn't hurting",
          "why": "Это реальное настоящее. А рука как раз болит — нужно *weren't hurting*."
         },
         {
          "t": "hadn't been hurting",
          "why": "Это 3-й тип, о прошлом. А рука болит сейчас: *weren't hurting*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Well, if you had been wearing gloves, you ___ your hand.",
        "opts": [
         {
          "t": "wouldn't have hurt",
          "ok": true,
          "why": "Падение уже было: результат в прошлом — *wouldn't have hurt*."
         },
         {
          "t": "wouldn't hurt",
          "why": "*wouldn't hurt* — о настоящем. Падение было вчера: *wouldn't have hurt*."
         },
         {
          "t": "won't hurt",
          "why": "*won't hurt* — о реальном будущем. Это уже было: *wouldn't have hurt*."
         }
        ]
       }
      ],
      "why": "Вчера: hadn't been going → wouldn't have fallen. Сейчас: weren't hurting → would play."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "2-й тип с Continuous: *were/was* + V-ing. 3-й тип: *had been* + V-ing и would have + V3.",
   "items": [
    {
     "q": "Четыре предложения — о том, что длится *сейчас*. Одно — о прошлом. Найди его.",
     "cards": [
      {
       "t": "If it weren't raining, we would go to the park.",
       "why": "Подходит: weren't raining → would go — сейчас."
      },
      {
       "t": "If Dad wasn't working, he would play with us.",
       "why": "Подходит: wasn't working → would play — сейчас."
      },
      {
       "t": "If I hadn't been daydreaming, I would have caught the ball.",
       "ok": true,
       "why": "Это 3-й тип: *hadn't been daydreaming* → *would have caught* — о прошлом. Остальные — о том, что происходит сейчас."
      },
      {
       "t": "If you weren't sleeping, you could help me.",
       "why": "Подходит: weren't sleeping → could help — сейчас."
      },
      {
       "t": "If my friends weren't playing volleyball, they would come to the café.",
       "why": "Подходит: weren't playing → would come — сейчас."
      }
     ],
     "why": "Сейчас: were/was + V-ing → would + глагол. О прошлом: had been + V-ing → would have + V3.",
     "retry": {
      "q": "Четыре предложения — о том, что длится *сейчас*. Одно — о прошлом. Найди его.",
      "cards": [
       {
        "t": "If the sun was shining, we could go to the beach.",
        "why": "Подходит: was shining → could go — сейчас."
       },
       {
        "t": "If Kate weren't practising the piano, she could go out.",
        "why": "Подходит: weren't practising → could go — сейчас."
       },
       {
        "t": "If they had been listening, they would have understood.",
        "ok": true,
        "why": "Это 3-й тип: *had been listening* → *would have understood* — о прошлом. Остальные — о том, что происходит сейчас."
       },
       {
        "t": "If we weren't waiting for Tom, we would start the game.",
        "why": "Подходит: weren't waiting → would start — сейчас."
       },
       {
        "t": "If my brother wasn't using the computer, I could play online.",
        "why": "Подходит: wasn't using → could play — сейчас."
       }
      ],
      "why": "Сейчас: were/was + V-ing → would + глагол. О прошлом: had been + V-ing → would have + V3."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Если бы всё было иначе…",
   "say": "Перепиши как условное предложение с Continuous. Сокращения тоже засчитаем; с I, he, she, it — и were, и was.",
   "hint": "Сейчас длится → If + wasn't/weren't + V-ing, … could/would + глагол. Тогда длилось → If + had (not) been + V-ing, … would have + V3. «Да» становится «не» и наоборот.",
   "items": [
    {
     "src": "It's raining, so we can't go cycling.",
     "task": "Начни так: If it …",
     "answers": [
      "If it weren't raining, we could go cycling.",
      "If it weren't raining, we would go cycling.",
      "If it wasn't raining, we could go cycling.",
      "If it wasn't raining, we would go cycling.",
      "If it were not raining, we could go cycling.",
      "If it were not raining, we would go cycling.",
      "If it was not raining, we could go cycling.",
      "If it was not raining, we would go cycling.",
      "If it weren't raining, we'd go cycling.",
      "If it wasn't raining, we'd go cycling.",
      "If it were not raining, we'd go cycling.",
      "If it was not raining, we'd go cycling."
     ],
     "why": "Дождь идёт сейчас → *If it wasn't (weren't) raining*; не можем → *could go*.",
     "wrong": [
      {
       "a": [
        "If it isn't raining, we can go cycling.",
        "If it isn't raining, we will go cycling.",
        "If it is not raining, we can go cycling.",
        "If it is not raining, we will go cycling."
       ],
       "why": "Это реальное условие. А дождь на самом деле идёт — нужно воображаемое: *If it wasn't raining, we could go*."
      },
      {
       "a": [
        "If it didn't rain, we could go cycling.",
        "If it didn't rain, we would go cycling.",
        "If it did not rain, we could go cycling.",
        "If it did not rain, we would go cycling."
       ],
       "why": "Дождь идёт прямо сейчас — нужно Continuous: *wasn't raining*."
      },
      {
       "a": [
        "If it hadn't been raining, we could have gone cycling.",
        "If it hadn't been raining, we would have gone cycling.",
        "If it had not been raining, we could have gone cycling.",
        "If it had not been raining, we would have gone cycling."
       ],
       "why": "Это 3-й тип — о прошлом. А дождь идёт сейчас: *If it wasn't raining, we could go*."
      }
     ],
     "other": "Схема: If it wasn't + V-ing, we could + глагол.",
     "retry": {
      "src": "My sister is using the laptop, so I can't do my project.",
      "task": "Начни так: If my sister …",
      "answers": [
       "If my sister weren't using the laptop, I could do my project.",
       "If my sister weren't using the laptop, I would do my project.",
       "If my sister wasn't using the laptop, I could do my project.",
       "If my sister wasn't using the laptop, I would do my project.",
       "If my sister were not using the laptop, I could do my project.",
       "If my sister were not using the laptop, I would do my project.",
       "If my sister was not using the laptop, I could do my project.",
       "If my sister was not using the laptop, I would do my project.",
       "If my sister weren't using the laptop, I'd do my project.",
       "If my sister wasn't using the laptop, I'd do my project.",
       "If my sister were not using the laptop, I'd do my project.",
       "If my sister was not using the laptop, I'd do my project."
      ],
      "why": "Сестра сейчас за ноутбуком → *wasn't (weren't) using*; не могу → *could do*.",
      "wrong": [
       {
        "a": [
         "If my sister isn't using the laptop, I can do my project.",
         "If my sister isn't using the laptop, I will do my project.",
         "If my sister is not using the laptop, I can do my project.",
         "If my sister is not using the laptop, I will do my project."
        ],
        "why": "Это реальное условие. А сестра на самом деле за ноутбуком — нужно воображаемое: *wasn't using … could do*."
       },
       {
        "a": [
         "If my sister didn't use the laptop, I could do my project.",
         "If my sister didn't use the laptop, I would do my project.",
         "If my sister did not use the laptop, I could do my project.",
         "If my sister did not use the laptop, I would do my project."
        ],
        "why": "Сестра сидит за ноутбуком прямо сейчас — нужно Continuous: *wasn't using*."
       },
       {
        "a": [
         "If my sister hadn't been using the laptop, I could have done my project.",
         "If my sister hadn't been using the laptop, I would have done my project.",
         "If my sister had not been using the laptop, I could have done my project.",
         "If my sister had not been using the laptop, I would have done my project."
        ],
        "why": "Это 3-й тип — о прошлом. А это происходит сейчас: *wasn't using … could do*."
       }
      ],
      "other": "Схема: If my sister wasn't + V-ing, I could + глагол."
     }
    },
    {
     "src": "Jack was texting, so he didn't see the ball.",
     "task": "Начни так: If Jack …",
     "answers": [
      "If Jack hadn't been texting, he would have seen the ball.",
      "If Jack hadn't been texting, he could have seen the ball.",
      "If Jack hadn't been texting, he'd have seen the ball.",
      "If Jack had not been texting, he would have seen the ball.",
      "If Jack had not been texting, he could have seen the ball.",
      "If Jack had not been texting, he'd have seen the ball."
     ],
     "why": "Переписывался тогда → *hadn't been texting*; не увидел → *would have seen*.",
     "wrong": [
      {
       "a": [
        "If Jack weren't texting, he would see the ball.",
        "If Jack weren't texting, he could see the ball.",
        "If Jack wasn't texting, he would see the ball.",
        "If Jack wasn't texting, he could see the ball.",
        "If Jack were not texting, he would see the ball.",
        "If Jack were not texting, he could see the ball.",
        "If Jack was not texting, he would see the ball.",
        "If Jack was not texting, he could see the ball."
       ],
       "why": "Это 2-й тип — о настоящем. А это было в прошлом: *hadn't been texting, … would have seen*."
      },
      {
       "a": [
        "If Jack hadn't been texting, he would see the ball.",
        "If Jack hadn't been texting, he could see the ball.",
        "If Jack had not been texting, he would see the ball.",
        "If Jack had not been texting, he could see the ball."
       ],
       "why": "Результат тоже в прошлом: *would have seen*."
      },
      {
       "a": [
        "If Jack had been texting, he wouldn't have seen the ball.",
        "If Jack had been texting, he would not have seen the ball."
       ],
       "why": "Факт нужно «перевернуть»: переписывался → *hadn't been texting*; не увидел → *would have seen*."
      }
     ],
     "other": "Схема: If Jack hadn't been + V-ing, he would have + V3.",
     "retry": {
      "src": "We were chatting, so we didn't hear the coach.",
      "task": "Начни так: If we …",
      "answers": [
       "If we hadn't been chatting, we would have heard the coach.",
       "If we hadn't been chatting, we could have heard the coach.",
       "If we hadn't been chatting, we'd have heard the coach.",
       "If we had not been chatting, we would have heard the coach.",
       "If we had not been chatting, we could have heard the coach.",
       "If we had not been chatting, we'd have heard the coach."
      ],
      "why": "Болтали тогда → *hadn't been chatting*; не услышали → *would have heard*.",
      "wrong": [
       {
        "a": [
         "If we weren't chatting, we would hear the coach.",
         "If we weren't chatting, we could hear the coach.",
         "If we were not chatting, we would hear the coach.",
         "If we were not chatting, we could hear the coach."
        ],
        "why": "Это 2-й тип — о настоящем. А это было в прошлом: *hadn't been chatting, … would have heard*."
       },
       {
        "a": [
         "If we hadn't been chatting, we would hear the coach.",
         "If we hadn't been chatting, we could hear the coach.",
         "If we had not been chatting, we would hear the coach.",
         "If we had not been chatting, we could hear the coach."
        ],
        "why": "Результат тоже в прошлом: *would have heard*."
       },
       {
        "a": [
         "If we had been chatting, we wouldn't have heard the coach.",
         "If we had been chatting, we would not have heard the coach."
        ],
        "why": "Факт нужно «перевернуть»: болтали → *hadn't been chatting*; не услышали → *would have heard*."
       }
      ],
      "other": "Схема: If we hadn't been + V-ing, we would have + V3."
     }
    },
    {
     "src": "Emma wasn't wearing a helmet, so she hurt her head.",
     "task": "Начни так: If Emma …",
     "answers": [
      "If Emma had been wearing a helmet, she wouldn't have hurt her head.",
      "If Emma had been wearing a helmet, she would not have hurt her head.",
      "If Emma had been wearing a helmet, she might not have hurt her head."
     ],
     "why": "Не была в шлеме → *had been wearing*; ударилась → *wouldn't have hurt*.",
     "wrong": [
      {
       "a": [
        "If Emma was wearing a helmet, she wouldn't hurt her head.",
        "If Emma was wearing a helmet, she would not hurt her head.",
        "If Emma were wearing a helmet, she wouldn't hurt her head.",
        "If Emma were wearing a helmet, she would not hurt her head."
       ],
       "why": "Это 2-й тип — о настоящем. А это было в прошлом: *had been wearing, … wouldn't have hurt*."
      },
      {
       "a": [
        "If Emma had been wearing a helmet, she wouldn't hurt her head.",
        "If Emma had been wearing a helmet, she would not hurt her head."
       ],
       "why": "Результат тоже в прошлом: *wouldn't have hurt*."
      },
      {
       "a": [
        "If Emma hadn't been wearing a helmet, she would have hurt her head.",
        "If Emma hadn't been wearing a helmet, she'd have hurt her head.",
        "If Emma had not been wearing a helmet, she would have hurt her head.",
        "If Emma had not been wearing a helmet, she'd have hurt her head."
       ],
       "why": "Факт нужно «перевернуть»: не была в шлеме → *had been wearing*; ударилась → *wouldn't have hurt*."
      }
     ],
     "other": "Схема: If Emma had been + V-ing, she wouldn't have + V3.",
     "retry": {
      "src": "I wasn't looking at the map, so we got lost.",
      "task": "Начни так: If I …",
      "answers": [
       "If I had been looking at the map, we wouldn't have got lost.",
       "If I had been looking at the map, we would not have got lost.",
       "If I had been looking at the map, we might not have got lost.",
       "If I'd been looking at the map, we wouldn't have got lost.",
       "If I'd been looking at the map, we would not have got lost.",
       "If I'd been looking at the map, we might not have got lost."
      ],
      "why": "Не смотрел тогда → *had been looking*; заблудились → *wouldn't have got lost*.",
      "wrong": [
       {
        "a": [
         "If I was looking at the map, we wouldn't get lost.",
         "If I was looking at the map, we would not get lost.",
         "If I were looking at the map, we wouldn't get lost.",
         "If I were looking at the map, we would not get lost."
        ],
        "why": "Это 2-й тип — о настоящем. А это было в прошлом: *had been looking, … wouldn't have got lost*."
       },
       {
        "a": [
         "If I had been looking at the map, we wouldn't get lost.",
         "If I had been looking at the map, we would not get lost.",
         "If I'd been looking at the map, we wouldn't get lost.",
         "If I'd been looking at the map, we would not get lost."
        ],
        "why": "Результат тоже в прошлом: *wouldn't have got lost*."
       },
       {
        "a": [
         "If I hadn't been looking at the map, we would have got lost.",
         "If I hadn't been looking at the map, we'd have got lost.",
         "If I had not been looking at the map, we would have got lost.",
         "If I had not been looking at the map, we'd have got lost."
        ],
        "why": "Факт нужно «перевернуть»: не смотрел → *had been looking*; заблудились → *wouldn't have got lost*."
       }
      ],
      "other": "Схема: If I had been + V-ing, we wouldn't have + V3."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Что на самом деле?",
   "say": "Прочитай, что говорит герой, и реши: так на самом деле или нет?",
   "hint": "В условных предложениях всё наоборот: «если бы не…» — значит, на самом деле да. Смотри и на время: сейчас (were + V-ing) или тогда (had been + V-ing).",
   "items": [
    {
     "q": "*Josh:* «If I weren't working on my school project, I would go to the skatepark with you. And if I hadn't been playing games all weekend, I would have finished it already.» Верно ли это?",
     "rows": [
      {
       "s": "Josh is working on his project now.",
       "ok": true,
       "why": "If I *weren't working* — «если бы я сейчас не работал». Значит, он *работает* над проектом.",
       "brief": "«Если бы не работал» — значит, работает."
      },
      {
       "s": "Josh is going to the skatepark.",
       "ok": false,
       "why": "I *would go* — «я бы пошёл». Значит, на самом деле он *не идёт*.",
       "brief": "«Пошёл бы» — значит, не идёт."
      },
      {
       "s": "Josh was playing games all weekend.",
       "ok": true,
       "why": "if I *hadn't been playing* — «если бы я не играл». Значит, он *играл* все выходные.",
       "brief": "«Если бы не играл» — значит, играл."
      },
      {
       "s": "Josh has already finished his project.",
       "ok": false,
       "why": "I *would have finished* — «я бы уже закончил». Значит, на самом деле *не закончил*.",
       "brief": "«Закончил бы» — значит, не закончил."
      },
      {
       "s": "Josh is talking only about the past.",
       "ok": false,
       "why": "Первое предложение — о том, что происходит *сейчас* (weren't working), второе — о прошлом (hadn't been playing).",
       "brief": "Одно — о настоящем, другое — о прошлом."
      }
     ],
     "why": "weren't working → на самом деле работает сейчас; hadn't been playing → на самом деле играл тогда.",
     "retry": {
      "q": "*Lucy:* «If my little brother wasn't sleeping, I would practise the drums now. And if I hadn't been daydreaming in the music lesson, I would have learnt the new rhythm.» Верно ли это?",
      "rows": [
       {
        "s": "Lucy's brother is sleeping now.",
        "ok": true,
        "why": "If my brother *wasn't sleeping* — «если бы брат не спал». Значит, он *спит*.",
        "brief": "«Если бы не спал» — значит, спит."
       },
       {
        "s": "Lucy is practising the drums now.",
        "ok": false,
        "why": "I *would practise* — «я бы позанималась». Значит, на самом деле она *не занимается*.",
        "brief": "«Позанималась бы» — значит, не занимается."
       },
       {
        "s": "Lucy was daydreaming in the music lesson.",
        "ok": true,
        "why": "if I *hadn't been daydreaming* — «если бы я не витала в облаках». Значит, *витала*.",
        "brief": "«Если бы не витала в облаках» — значит, витала."
       },
       {
        "s": "Lucy learnt the new rhythm.",
        "ok": false,
        "why": "I *would have learnt* — «я бы выучила». Значит, на самом деле *не выучила*.",
        "brief": "«Выучила бы» — значит, не выучила."
       },
       {
        "s": "Lucy is talking only about the present.",
        "ok": false,
        "why": "Первое предложение — о том, что происходит *сейчас* (wasn't sleeping), второе — о прошлом (hadn't been daydreaming).",
        "brief": "Одно — о настоящем, другое — о прошлом."
       }
      ],
      "why": "wasn't sleeping → на самом деле спит сейчас; hadn't been daydreaming → на самом деле мечтала тогда."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди Continuous в части с if",
   "hint": "Сначала найди слово *If*. Нужны -ing только между If и запятой.",
   "items": [
    {
     "task": "Нажми на все глаголы с -ing, которые стоят в части с if.",
     "text": "I love skateboarding, but today I'm doing my homework. If I weren't doing it, I would be at the skatepark. Yesterday I fell because I wasn't looking. If I had been looking, I wouldn't have fallen.",
     "ok": [
      12,
      31
     ],
     "notes": {
      "2": "skateboarding — название занятия, и стоит не в части с if.",
      "6": "I'm doing my homework — это просто факт, не часть с if.",
      "12": "If I weren't *doing* it — Continuous в части с if (2-й тип, сейчас).",
      "26": "I wasn't looking — это то, что было на самом деле, не часть с if.",
      "31": "If I had been *looking* — Continuous в части с if (3-й тип, тогда)."
     },
     "why": "В части с if Continuous выглядит так: *were/was* + V-ing (сейчас) или *had been* + V-ing (тогда). Остальные -ing стоят вне части с if.",
     "retry": {
      "task": "Нажми на все глаголы с -ing, которые стоят в части с if.",
      "text": "My sister loves swimming, and now she's training at the pool. If she weren't training, she would come shopping with us. Last week she was running and hurt her foot. If she hadn't been running on the wet floor, she wouldn't have hurt it.",
      "ok": [
       14,
       34
      ],
      "notes": {
       "3": "swimming — название занятия, и стоит не в части с if.",
       "7": "she's training — это просто факт, не часть с if.",
       "14": "If she weren't *training* — Continuous в части с if (2-й тип, сейчас).",
       "18": "come shopping стоит во второй части, после запятой, а не в части с if.",
       "25": "she was running — это то, что было на самом деле, не часть с if.",
       "34": "If she hadn't been *running* — Continuous в части с if (3-й тип, тогда)."
      },
      "why": "В части с if Continuous выглядит так: *were/was* + V-ing (сейчас) или *had been* + V-ing (тогда). Остальные -ing стоят вне части с if."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Сейчас: If + weren't + V-ing, … would + глагол. Тогда: If + hadn't been + V-ing, … would have + V3.",
   "items": [
    {
     "ru": "Если бы сейчас не шёл снег, мы бы пошли кататься на сноуборде.",
     "words": [
      "if",
      "it",
      "weren't",
      "snowing",
      "we",
      "would",
      "go",
      "snowboarding"
     ],
     "extra": [
      "isn't"
     ],
     "answer": "If it weren't snowing, we would go snowboarding.",
     "alt": [
      "We would go snowboarding if it weren't snowing."
     ],
     "why": "Снег идёт сейчас — 2-й тип с Continuous: If it *weren't snowing*, we *would go* …",
     "extraWhy": {
      "isn't": "*isn't* — реальное настоящее. Нам нужно воображаемое: *weren't* snowing."
     },
     "other": "Схема: If it weren't + V-ing, we would + глагол.",
     "retry": {
      "ru": "Если бы папа сейчас не смотрел футбол, он бы помог мне с велосипедом.",
      "words": [
       "if",
       "Dad",
       "weren't",
       "watching",
       "football",
       "he",
       "would",
       "help",
       "me",
       "with",
       "my",
       "bike"
      ],
      "extra": [
       "isn't"
      ],
      "answer": "If Dad weren't watching football, he would help me with my bike.",
      "why": "Папа смотрит футбол сейчас — 2-й тип с Continuous: If Dad *weren't watching*, he *would help* …",
      "extraWhy": {
       "isn't": "*isn't* — реальное настоящее. Нам нужно воображаемое: *weren't* watching."
      },
      "other": "Схема: If Dad weren't + V-ing, he would + глагол."
     }
    },
    {
     "ru": "Если бы мы не болтали, мы бы услышали тренера.",
     "words": [
      "if",
      "we",
      "hadn't",
      "been",
      "chatting",
      "we",
      "would",
      "have",
      "heard",
      "the",
      "coach"
     ],
     "extra": [
      "chatted"
     ],
     "answer": "If we hadn't been chatting, we would have heard the coach.",
     "alt": [
      "We would have heard the coach if we hadn't been chatting."
     ],
     "why": "Болтали тогда — 3-й тип с Continuous: *hadn't been chatting* → *would have heard*.",
     "extraWhy": {
      "chatted": "После been нужна форма с -ing: *chatting*."
     },
     "other": "Схема: If we hadn't been + V-ing, we would have + V3.",
     "retry": {
      "ru": "Если бы Ник не бежал так быстро, он бы не упал.",
      "words": [
       "if",
       "Nick",
       "hadn't",
       "been",
       "running",
       "so",
       "fast",
       "he",
       "wouldn't",
       "have",
       "fallen"
      ],
      "extra": [
       "ran"
      ],
      "answer": "If Nick hadn't been running so fast, he wouldn't have fallen.",
      "why": "Бежал тогда — 3-й тип с Continuous: *hadn't been running* → *wouldn't have fallen*.",
      "extraWhy": {
       "ran": "После been нужна форма с -ing: *running*."
      },
      "other": "Схема: If Nick hadn't been + V-ing, he wouldn't have + V3."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "Проверь: после were/was и после had been — глагол с -ing; после would have — V3; воображаемое «сейчас» — was/were, а не is.",
   "items": [
    {
     "s": "If it wasn't rain, we would play volleyball on the beach.",
     "bad": 3,
     "fix": [
      "raining"
     ],
     "why": "Дождь идёт сейчас — Continuous: wasn't *raining*.",
     "wrong": [
      {
       "a": [
        "rains",
        "rained"
       ],
       "why": "После wasn't в этой модели — глагол с -ing: *raining*."
      }
     ],
     "pick": {
      "2": "wasn't стоит правильно (можно и weren't).",
      "5": "would + глагол во второй части — верно."
     },
     "retry": {
      "s": "If my friends weren't train today, they would come to the party.",
      "bad": 4,
      "fix": [
       "training"
      ],
      "why": "Друзья тренируются сейчас — Continuous: weren't *training*.",
      "wrong": [
       {
        "a": [
         "trains",
         "trained"
        ],
        "why": "После weren't в этой модели — глагол с -ing: *training*."
       }
      ],
      "pick": {
       "3": "weren't с my friends — верно.",
       "7": "would + глагол во второй части — верно."
      }
     }
    },
    {
     "s": "If I hadn't been talking, I would have hear the instructions.",
     "bad": 8,
     "fix": [
      "heard"
     ],
     "why": "После *would have* — третья форма: hear — heard — *heard*.",
     "wrong": [
      {
       "a": [
        "heared",
        "hearing",
        "hears"
       ],
       "why": "После have нужна третья форма: hear — heard — *heard*."
      }
     ],
     "pick": {
      "3": "hadn't been talking — верно.",
      "6": "*would have* — верно, ошибка в глаголе после have."
     },
     "retry": {
      "s": "If Ben hadn't been running, he wouldn't have fall over.",
      "bad": 8,
      "fix": [
       "fallen"
      ],
      "why": "После *wouldn't have* — третья форма: fall — fell — *fallen*.",
      "wrong": [
       {
        "a": [
         "fell",
         "falled",
         "falling"
        ],
        "why": "После have нужна третья форма: fall — fell — *fallen*."
       }
      ],
      "pick": {
       "3": "hadn't been running — верно.",
       "6": "*wouldn't have* — верно, ошибка в глаголе после have."
      }
     }
    },
    {
     "s": "If we had been wear our helmets, we wouldn't have got hurt.",
     "bad": 4,
     "fix": [
      "wearing"
     ],
     "why": "После *had been* — глагол с -ing: had been *wearing*.",
     "wrong": [
      {
       "a": [
        "worn",
        "wore",
        "wears"
       ],
       "why": "В этой модели после been — форма с -ing: *wearing*."
      }
     ],
     "pick": {
      "3": "*been* стоит правильно: had been + V-ing."
     },
     "retry": {
      "s": "If you had been listen to me, you wouldn't have got lost.",
      "bad": 4,
      "fix": [
       "listening"
      ],
      "why": "После *had been* — глагол с -ing: had been *listening*.",
      "wrong": [
       {
        "a": [
         "listened",
         "listens"
        ],
        "why": "В этой модели после been — форма с -ing: *listening*."
       }
      ],
      "pick": {
       "3": "*been* стоит правильно: had been + V-ing."
      }
     }
    },
    {
     "s": "Mum is cooking dinner now. If she isn't cooking, she would come to the match with us.",
     "bad": 7,
     "fix": [
      "wasn't",
      "weren't"
     ],
     "why": "Мама сейчас готовит — это воображаемое «сейчас», прошедшая форма: If she *wasn't* (weren't) cooking.",
     "wrong": [
      {
       "a": [
        "aren't",
        "hadn't",
        "not"
       ],
       "why": "Мама готовит сейчас, а мы представляем обратное: *wasn't* (или weren't) cooking."
      }
     ],
     "pick": {
      "10": "would + глагол во второй части — верно: мама готовит, это воображаемое."
     },
     "retry": {
      "s": "Dad is working today. If he isn't working, he would take us fishing.",
      "bad": 6,
      "fix": [
       "wasn't",
       "weren't"
      ],
      "why": "Папа сегодня работает — это воображаемое «сейчас», прошедшая форма: If he *wasn't* (weren't) working.",
      "wrong": [
       {
        "a": [
         "aren't",
         "hadn't",
         "not"
        ],
        "why": "Папа работает сегодня, а мы представляем обратное: *wasn't* (или weren't) working."
       }
      ],
      "pick": {
       "9": "would + глагол во второй части — верно: папа работает, это воображаемое."
      }
     }
    }
   ]
  }
 ]
};
