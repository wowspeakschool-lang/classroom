/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-reported-speech",
 "grade": 9,
 "group": "10+",
 "module": "Module 8 · Challenges",
 "topic": "Reported Speech",
 "title": "Reported Speech: шаг назад во времени, местоимения, слова времени",
 "memo": {
  "rule": "Пересказываем чужие слова: кавычки убираем, после *said* можно поставить *that*. Время делает *шаг назад*, а местоимения и слова времени и места меняются по смыслу.",
  "table": {
   "title": "Шаг назад",
   "head": [
    "Было",
    "Стало",
    "Пример"
   ],
   "rows": [
    [
     "{b:am / is}\n{b:work}",
     "{o:was}\n{o:worked}",
     "\"I {b:am} tired.\"\nShe said she {o:was} tired.\nОна сказала, что устала."
    ],
    [
     "{b:am training}",
     "{o:was training}",
     "\"I {b:am training}.\"\nHe said he {o:was training}.\nОн сказал, что тренируется."
    ],
    [
     "{b:have won}",
     "{o:had won}",
     "\"We {b:have won}!\"\nThey said they {o:had won}.\nОни сказали, что победили."
    ],
    [
     "{b:climbed}",
     "{o:had climbed}\nили {o:climbed}",
     "\"I {b:climbed} Elbrus.\"\nHe said he {o:had climbed} Elbrus.\nОн сказал, что поднялся на Эльбрус."
    ],
    [
     "{b:will}",
     "{o:would}",
     "\"I {b:will} try.\"\nShe said she {o:would} try.\nОна сказала, что попробует."
    ]
   ]
  },
  "tables": [
   {
    "title": "Местоимения — по смыслу",
    "head": [
     "Было",
     "Стало",
     "Пример"
    ],
    "rows": [
     [
      "{b:I, my}",
      "{o:he / she,\nhis / her}",
      "\"I love {b:my} job.\"\nKate said {o:she} loved {o:her} job.\nКейт сказала, что любит свою работу."
     ],
     [
      "{b:we, our}",
      "{o:they, their}",
      "\"{b:We} lost {b:our} map.\"\nThey said {o:they} had lost {o:their} map.\nОни сказали, что потеряли карту."
     ]
    ]
   },
   {
    "title": "Слова времени и места",
    "head": [
     "Было",
     "Стало"
    ],
    "rows": [
     [
      "{b:now}",
      "{o:then}"
     ],
     [
      "{b:today}",
      "{o:that day}"
     ],
     [
      "{b:yesterday}",
      "{o:the day before / the previous day}"
     ],
     [
      "{b:tomorrow}",
      "{o:the next day / the following day}"
     ],
     [
      "{b:last week}",
      "{o:the week before}"
     ],
     [
      "{b:next week}",
      "{o:the week after / the following week}"
     ],
     [
      "{b:two days ago}",
      "{o:two days before}"
     ],
     [
      "{b:this}, {b:here}",
      "{o:that}, {o:there}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Tom said that he is tired.",
    "good": "Tom said that he was tired.",
    "why": "После *said* — шаг назад: is → was."
   },
   {
    "bad": "She said she will call me.",
    "good": "She said she would call me.",
    "why": "will → *would*."
   },
   {
    "bad": "A week ago Mark said he would come tomorrow.",
    "good": "A week ago Mark said he would come the next day.",
    "why": "Пересказ в другой день: tomorrow → *the next day*."
   }
  ],
  "remember": "Шаг назад: am / is → {o:was}, are → {o:were}, have / has done → {o:had done}, will → {o:would}.",
  "note": "*that* после said можно пропустить: He said (that) he was tired. Слова времени (tomorrow, yesterday…) меняем, когда пересказываем в другой день, а here → there — когда пересказываем в другом месте.",
  "examples": [
   {
    "en": "Liz said that she was training for a marathon.",
    "ru": "Лиз сказала, что готовится к марафону."
   },
   {
    "en": "Tom said he had never climbed a mountain before.",
    "ru": "Том сказал, что никогда раньше не поднимался на гору."
   },
   {
    "en": "Ann said she would try again the next day.",
    "ru": "Энн сказала, что попробует ещё раз на следующий день."
   },
   {
    "en": "The boys said they were tired after the race.",
    "ru": "Мальчики сказали, что устали после забега."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Слова времени и места",
   "hint": "Пересказываем позже и в другом месте: «сейчас» становится «тогда», «вчера» — «днём раньше», «здесь» — «там».",
   "items": [
    {
     "pairs": [
      {
       "l": "now",
       "r": "then",
       "why": "«сейчас» → «тогда»: now → *then*."
      },
      {
       "l": "yesterday",
       "r": "the day before",
       "why": "«вчера» → «днём раньше»: yesterday → *the day before*."
      },
      {
       "l": "tomorrow",
       "r": "the next day",
       "why": "«завтра» → «на следующий день»: tomorrow → *the next day*."
      },
      {
       "l": "here",
       "r": "there",
       "why": "«здесь» → «там»: here → *there*."
      },
      {
       "l": "last week",
       "r": "the week before",
       "why": "«на прошлой неделе» → «неделей раньше»: last week → *the week before*."
      },
      {
       "l": "three years ago",
       "r": "three years before",
       "why": "«три года назад» → «за три года до этого»: ago → *before*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "today",
        "r": "that day",
        "why": "«сегодня» → «в тот день»: today → *that day*."
       },
       {
        "l": "this",
        "r": "that",
        "why": "«этот» → «тот»: this → *that*."
       },
       {
        "l": "next week",
        "r": "the following week",
        "why": "«на следующей неделе» → «через неделю после того»: next week → *the following week*."
       },
       {
        "l": "tomorrow",
        "r": "the following day",
        "why": "«завтра» → «на следующий день»: tomorrow → *the following day*."
       },
       {
        "l": "yesterday",
        "r": "the previous day",
        "why": "«вчера» → «накануне»: yesterday → *the previous day*."
       },
       {
        "l": "two days ago",
        "r": "two days before",
        "why": "«два дня назад» → «за два дня до этого»: ago → *before*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Шаг назад",
   "hint": "После *said* время делает шаг назад: am / is → was, are → were, am doing → was doing, will → would.",
   "items": [
    {
     "q": "\"I am nervous about the race,\" said Kim. → Kim said she ___ nervous about the race.",
     "opts": [
      {
       "t": "was",
       "ok": true,
       "why": "Шаг назад: am → *was*."
      },
      {
       "t": "is",
       "why": "После *said* время делает шаг назад: am → *was*, а не is."
      },
      {
       "t": "were",
       "why": "*were* — с you, we, they. С she — *was*."
      }
     ],
     "retry": {
      "q": "\"I am ready for the challenge,\" said Max. → Max said he ___ ready for the challenge.",
      "opts": [
       {
        "t": "was",
        "ok": true,
        "why": "Шаг назад: am → *was*."
       },
       {
        "t": "is",
        "why": "После *said* время делает шаг назад: am → *was*, а не is."
       },
       {
        "t": "were",
        "why": "*were* — с you, we, they. С he — *was*."
       }
      ]
     }
    },
    {
     "q": "\"We are climbing the hill,\" the boys said. → The boys said they ___ the hill.",
     "opts": [
      {
       "t": "were climbing",
       "ok": true,
       "why": "Шаг назад: are climbing → *were climbing*."
      },
      {
       "t": "are climbing",
       "why": "После *said* время делает шаг назад: are climbing → *were climbing*."
      },
      {
       "t": "had climbing",
       "why": "Такой формы нет. are climbing → *were climbing*."
      }
     ],
     "retry": {
      "q": "\"I'm writing a blog about my trip,\" Sara said. → Sara said she ___ a blog about her trip.",
      "opts": [
       {
        "t": "was writing",
        "ok": true,
        "why": "Шаг назад: am writing → *was writing*."
       },
       {
        "t": "is writing",
        "why": "После *said* время делает шаг назад: am writing → *was writing*."
       },
       {
        "t": "had writing",
        "why": "Такой формы нет. am writing → *was writing*."
       }
      ]
     }
    },
    {
     "q": "\"I will finish the race,\" Paul said. → Paul said he ___ the race.",
     "opts": [
      {
       "t": "would finish",
       "ok": true,
       "why": "Шаг назад: will → *would*, глагол без изменений: would finish."
      },
      {
       "t": "will finish",
       "why": "После *said* время делает шаг назад: will → *would*."
      },
      {
       "t": "would finished",
       "why": "После *would* — глагол как в словаре: would *finish*."
      }
     ],
     "retry": {
      "q": "\"We will win the cup,\" the girls said. → The girls said they ___ the cup.",
      "opts": [
       {
        "t": "would win",
        "ok": true,
        "why": "Шаг назад: will → *would*, глагол без изменений: would win."
       },
       {
        "t": "will win",
        "why": "После *said* время делает шаг назад: will → *would*."
       },
       {
        "t": "would won",
        "why": "После *would* — глагол как в словаре: would *win*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в пересказ",
   "hint": "Шаг назад: lives → lived, has run → had run. Прошедшее (broke) → had broken или можно оставить.",
   "items": [
    {
     "q": "\"I have run three marathons,\" said Jack. → Jack said he ___ three marathons.",
     "answers": [
      "had run"
     ],
     "why": "Шаг назад: have run → *had run*.",
     "wrong": [
      {
       "a": [
        "has run",
        "have run"
       ],
       "why": "После *said* время делает шаг назад: have run → *had run*."
      },
      {
       "a": [
        "ran",
        "run"
       ],
       "why": "have run → *had run*: have меняется на had, run остаётся."
      }
     ],
     "other": "Нужно had + 3-я форма.",
     "retry": {
      "q": "\"We have reached the top,\" the climbers said. → The climbers said they ___ the top.",
      "answers": [
       "had reached"
      ],
      "why": "Шаг назад: have reached → *had reached*.",
      "wrong": [
       {
        "a": [
         "have reached",
         "has reached"
        ],
        "why": "После *said* время делает шаг назад: have reached → *had reached*."
       },
       {
        "a": [
         "reached"
        ],
        "why": "have reached → *had reached*: have меняется на had."
       }
      ],
      "other": "Нужно had + 3-я форма."
     }
    },
    {
     "q": "\"I live in a small village,\" Emma said. → Emma said she ___ in a small village.",
     "answers": [
      "lived"
     ],
     "why": "Шаг назад: live → *lived*.",
     "wrong": [
      {
       "a": [
        "lives",
        "live"
       ],
       "why": "После *said* время делает шаг назад: live → *lived*."
      },
      {
       "a": [
        "had lived"
       ],
       "why": "live → просто *lived*. had lived — шаг от прошедшего, а не от настоящего."
      }
     ],
     "other": "Шаг назад от настоящего — прошедшее: lived.",
     "retry": {
      "q": "\"I love extreme sports,\" Dan said. → Dan said he ___ extreme sports.",
      "answers": [
       "loved"
      ],
      "why": "Шаг назад: love → *loved*.",
      "wrong": [
       {
        "a": [
         "loves",
         "love"
        ],
        "why": "После *said* время делает шаг назад: love → *loved*."
       },
       {
        "a": [
         "had loved"
        ],
        "why": "love → просто *loved*. had loved — шаг от прошедшего, а не от настоящего."
       }
      ],
      "other": "Шаг назад от настоящего — прошедшее: loved."
     }
    },
    {
     "q": "\"I broke my leg last year,\" Ben said. → Ben said he ___ his leg the year before.",
     "answers": [
      "had broken",
      "broke"
     ],
     "why": "Прошедшее → *had broken* (можно оставить и broke).",
     "wrong": [
      {
       "a": [
        "breaks",
        "has broken",
        "have broken"
       ],
       "why": "Ben говорил о прошлом (broke). В пересказе — *had broken* или broke."
      },
      {
       "a": [
        "had broke"
       ],
       "why": "После *had* — 3-я форма: had *broken*."
      }
     ],
     "other": "Было прошедшее — стало had + 3-я форма (или можно оставить).",
     "retry": {
      "q": "\"I failed my first driving test,\" Lucy said. → Lucy said she ___ her first driving test.",
      "answers": [
       "had failed",
       "failed"
      ],
      "why": "Прошедшее → *had failed* (можно оставить и failed).",
      "wrong": [
       {
        "a": [
         "fails",
         "has failed",
         "have failed"
        ],
        "why": "Lucy говорила о прошлом (failed). В пересказе — *had failed* или failed."
       },
       {
        "a": [
         "had fail"
        ],
        "why": "После *had* — 3-я форма: had *failed*."
       }
      ],
      "other": "Было прошедшее — стало had + 3-я форма (или можно оставить)."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что он сказал?",
   "hint": "Шаг назад: is → was, has done → had done, will → would. *I / my* в чужих словах → he / his, she / her.",
   "items": [
    {
     "names": [
      "Amy",
      "Leo"
     ],
     "scene": "Эми пропустила в школе встречу с полярным исследователем. Лео пересказывает, что тот говорил.",
     "lines": [
      {
       "who": 0,
       "t": "What did the explorer say at the talk?"
      },
      {
       "who": 1,
       "t": "He said he ___ just come back from the Arctic.",
       "opts": [
        {
         "t": "had",
         "ok": true,
         "why": "Он сказал: «I have just come back». Шаг назад: have → *had*."
        },
        {
         "t": "has",
         "why": "После *said* время делает шаг назад: has come → *had* come."
        },
        {
         "t": "have",
         "why": "После *said* время делает шаг назад: have come → *had* come."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wow! Was it cold?"
      },
      {
       "who": 1,
       "t": "He said it ___ minus forty there every night!",
       "opts": [
        {
         "t": "was",
         "ok": true,
         "why": "Он сказал: «It is minus forty». Шаг назад: is → *was*."
        },
        {
         "t": "is",
         "why": "После *said* время делает шаг назад: is → *was*."
        },
        {
         "t": "were",
         "why": "*were* — с you, we, they. С it — *was*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Is he going back?"
      },
      {
       "who": 1,
       "t": "Yes. He said he ___ go to the South Pole one day.",
       "opts": [
        {
         "t": "would",
         "ok": true,
         "why": "Он сказал: «I will go». Шаг назад: will → *would*."
        },
        {
         "t": "will",
         "why": "После *said* время делает шаг назад: will → *would*."
        },
        {
         "t": "is",
         "why": "«is go» так не говорят. Он сказал «I will go» → he *would* go."
        }
       ]
      },
      {
       "who": 1,
       "t": "And he said ___ team needed young volunteers!",
       "opts": [
        {
         "t": "his",
         "ok": true,
         "why": "Он сказал: «My team needs…». Его команда — *his* team."
        },
        {
         "t": "my",
         "why": "*my* — это команда самого Лео. А речь о команде исследователя: *his*."
        },
        {
         "t": "your",
         "why": "*your* — «твоя». А речь о команде исследователя: *his*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! I want to join!"
      }
     ],
     "why": "had just come (have → had), it was (is → was), he would go (will → would), his team (my → his).",
     "retry": {
      "names": [
       "Zoe",
       "Nick"
      ],
      "scene": "Зои пропустила урок, на который приходила известная пловчиха. Ник пересказывает её слова.",
      "lines": [
       {
        "who": 0,
        "t": "What did the swimmer say?"
       },
       {
        "who": 1,
        "t": "She said she ___ won five gold medals.",
        "opts": [
         {
          "t": "had",
          "ok": true,
          "why": "Она сказала: «I have won». Шаг назад: have → *had*."
         },
         {
          "t": "has",
          "why": "После *said* время делает шаг назад: has won → *had* won."
         },
         {
          "t": "have",
          "why": "После *said* время делает шаг назад: have won → *had* won."
         }
        ]
       },
       {
        "who": 0,
        "t": "Amazing! How often did she train?"
       },
       {
        "who": 1,
        "t": "Yes. She said she ___ every morning at six.",
        "opts": [
         {
          "t": "trained",
          "ok": true,
          "why": "Она сказала: «I train every morning». Шаг назад: train → *trained*."
         },
         {
          "t": "trains",
          "why": "После *said* время делает шаг назад: train → *trained*."
         },
         {
          "t": "train",
          "why": "После *said* время делает шаг назад: train → *trained*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What about the future?"
       },
       {
        "who": 1,
        "t": "She said she ___ swim in the next Olympics.",
        "opts": [
         {
          "t": "would",
          "ok": true,
          "why": "Она сказала: «I will swim». Шаг назад: will → *would*."
         },
         {
          "t": "will",
          "why": "После *said* время делает шаг назад: will → *would*."
         },
         {
          "t": "is",
          "why": "«is swim» так не говорят. Она сказала «I will swim» → she *would* swim."
         }
        ]
       },
       {
        "who": 1,
        "t": "And she said ___ coach was her mum!",
        "opts": [
         {
          "t": "her",
          "ok": true,
          "why": "Она сказала: «My coach is my mum». Её тренер — *her* coach."
         },
         {
          "t": "my",
          "why": "*my* — это тренер самого Ника. А речь о тренере пловчихи: *her*."
         },
         {
          "t": "your",
          "why": "*your* — «твой». А речь о тренере пловчихи: *her*."
         }
        ]
       },
       {
        "who": 0,
        "t": "That's so cool!"
       }
      ],
      "why": "had won (have → had), trained (train → trained), she would swim (will → would), her coach (my → her)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи",
   "hint": "Убери кавычки, сделай шаг назад во времени и поменяй местоимения. Если пересказываешь через неделю — поменяй и слова времени.",
   "items": [
    {
     "src": "\"I am scared of heights,\" said Lily.",
     "task": "Перескажи: Lily said…",
     "answers": [
      "Lily said she was scared of heights.",
      "Lily said that she was scared of heights."
     ],
     "why": "I → *she*, am → *was*.",
     "wrong": [
      {
       "a": [
        "Lily said she is scared of heights.",
        "Lily said that she is scared of heights."
       ],
       "why": "После *said* — шаг назад: am → *was*."
      },
      {
       "a": [
        "Lily said I was scared of heights.",
        "Lily said that I was scared of heights."
       ],
       "why": "Боится сама Лили: I → *she*."
      }
     ],
     "other": "Lily said (that) she + шаг назад от am.",
     "retry": {
      "src": "\"I am afraid of the dark,\" said Tom.",
      "task": "Перескажи: Tom said…",
      "answers": [
       "Tom said he was afraid of the dark.",
       "Tom said that he was afraid of the dark."
      ],
      "why": "I → *he*, am → *was*.",
      "wrong": [
       {
        "a": [
         "Tom said he is afraid of the dark.",
         "Tom said that he is afraid of the dark."
        ],
        "why": "После *said* — шаг назад: am → *was*."
       },
       {
        "a": [
         "Tom said I was afraid of the dark.",
         "Tom said that I was afraid of the dark."
        ],
        "why": "Боится сам Том: I → *he*."
       }
      ],
      "other": "Tom said (that) he + шаг назад от am."
     }
    },
    {
     "src": "\"I will take part in the race tomorrow,\" Sam said.",
     "task": "Перескажи через неделю: Sam said…",
     "answers": [
      "Sam said he would take part in the race the next day.",
      "Sam said that he would take part in the race the next day.",
      "Sam said he would take part in the race the following day.",
      "Sam said that he would take part in the race the following day."
     ],
     "why": "I → *he*, will → *would*, tomorrow → *the next day* (или the following day).",
     "wrong": [
      {
       "a": [
        "Sam said he will take part in the race the next day.",
        "Sam said that he will take part in the race the next day."
       ],
       "why": "Шаг назад: will → *would*."
      },
      {
       "a": [
        "Sam said he would take part in the race tomorrow.",
        "Sam said that he would take part in the race tomorrow."
       ],
       "why": "Пересказываем через неделю: tomorrow → *the next day*."
      }
     ],
     "other": "Sam said (that) he would … the next day.",
     "retry": {
      "src": "\"I will call you tomorrow,\" Mia said to me.",
      "task": "Перескажи через неделю: Mia said…",
      "answers": [
       "Mia said she would call me the next day.",
       "Mia said that she would call me the next day.",
       "Mia said she would call me the following day.",
       "Mia said that she would call me the following day."
      ],
      "why": "I → *she*, you → *me* (она говорила мне), will → *would*, tomorrow → *the next day*.",
      "wrong": [
       {
        "a": [
         "Mia said she will call me the next day.",
         "Mia said that she will call me the next day."
        ],
        "why": "Шаг назад: will → *would*."
       },
       {
        "a": [
         "Mia said she would call me tomorrow.",
         "Mia said that she would call me tomorrow."
        ],
        "why": "Пересказываем через неделю: tomorrow → *the next day*."
       },
       {
        "a": [
         "Mia said she would call you the next day.",
         "Mia said that she would call you the next day."
        ],
        "why": "Mia говорила *мне*: you → *me*."
       }
      ],
      "other": "Mia said (that) she would call me … the next day."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что забыли поменять?",
   "hint": "Шаг назад: is → was, will → would. Через неделю: tomorrow → the next day, here → there.",
   "items": [
    {
     "task": "Это пересказ через неделю. Нажми на три слова, которые надо было поменять.",
     "text": "Kate said that she is training for a marathon. She said that she had run ten kilometres the day before and that she will be ready tomorrow.",
     "ok": [
      4,
      23,
      26
     ],
     "notes": {
      "4": "Шаг назад: is training → *was* training.",
      "23": "Шаг назад: will → *would*.",
      "26": "Через неделю: tomorrow → *the next day*.",
      "13": "*had run* — верно: шаг назад от ran / have run.",
      "19": "*the day before* — верно: так пересказывают yesterday."
     },
     "why": "Надо: she *was* training, she *would* be ready *the next day*. А had run и the day before — уже верно.",
     "retry": {
      "task": "Это пересказ через неделю. Нажми на три слова, которые надо было поменять.",
      "text": "Max said that he is learning to dive. He said that he had seen a shark the week before and that he will dive here again.",
      "ok": [
       4,
       22,
       24
      ],
      "notes": {
       "4": "Шаг назад: is learning → *was* learning.",
       "22": "Шаг назад: will → *would*.",
       "24": "Пересказываем в другом месте: here → *there*.",
       "12": "*had seen* — верно: шаг назад от saw / have seen.",
       "18": "*the week before* — верно: так пересказывают last week."
      },
      "why": "Надо: he *was* learning, he *would* dive *there* again. А had seen и the week before — уже верно."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Во что превратится?",
   "hint": "am / is → was, are → were; have / has + 3-я форма → had + 3-я форма; will → would.",
   "items": [
    {
     "cols": [
      "was / were",
      "had + 3-я форма",
      "would"
     ],
     "cards": [
      {
       "t": "\"I am hungry.\"",
       "c": 0,
       "why": "am → *was*: He said he was hungry."
      },
      {
       "t": "\"I have lost my map.\"",
       "c": 1,
       "why": "have lost → *had lost*: She said she had lost her map."
      },
      {
       "t": "\"I will help you.\"",
       "c": 2,
       "why": "will → *would*: He said he would help me."
      },
      {
       "t": "\"We are lost.\"",
       "c": 0,
       "why": "are → *were*: They said they were lost."
      },
      {
       "t": "\"I have never seen snow.\"",
       "c": 1,
       "why": "have seen → *had seen*: She said she had never seen snow."
      },
      {
       "t": "\"We will be late.\"",
       "c": 2,
       "why": "will → *would*: They said they would be late."
      }
     ],
     "why": "am / is / are → was / were; have / has done → had done; will → would.",
     "retry": {
      "cols": [
       "was / were",
       "had + 3-я форма",
       "would"
      ],
      "cards": [
       {
        "t": "\"I am happy.\"",
        "c": 0,
        "why": "am → *was*: She said she was happy."
       },
       {
        "t": "\"I have finished.\"",
        "c": 1,
        "why": "have finished → *had finished*: He said he had finished."
       },
       {
        "t": "\"I will try again.\"",
        "c": 2,
        "why": "will → *would*: She said she would try again."
       },
       {
        "t": "\"We are tired.\"",
        "c": 0,
        "why": "are → *were*: They said they were tired."
       },
       {
        "t": "\"She has left.\"",
        "c": 1,
        "why": "has left → *had left*: He said she had left."
       },
       {
        "t": "\"It will rain.\"",
        "c": 2,
        "why": "will → *would*: He said it would rain."
       }
      ],
      "why": "am / is / are → was / were; have / has done → had done; will → would."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди и исправь ошибку",
   "hint": "После *said* — шаг назад во времени. Если пересказываем позже — меняем и слова времени.",
   "items": [
    {
     "s": "Last month Ben said that he will help me with my project, but he forgot.",
     "bad": 6,
     "fix": [
      "would"
     ],
     "why": "После *said* — шаг назад: will → *would*.",
     "wrong": [
      {
       "a": [
        "is going to"
       ],
       "why": "Ben сказал «I will help». Шаг назад: will → *would*."
      }
     ],
     "pick": {
      "3": "*said* — верно. Ошибка в слове, которое не сделало шаг назад.",
      "7": "*help* — верно: после would глагол как в словаре. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "Last week Mia said that she will join our team, but she didn't come.",
      "bad": 6,
      "fix": [
       "would"
      ],
      "why": "После *said* — шаг назад: will → *would*.",
      "wrong": [
       {
        "a": [
         "is going to"
        ],
        "why": "Mia сказала «I will join». Шаг назад: will → *would*."
       }
      ],
      "pick": {
       "3": "*said* — верно. Ошибка в слове, которое не сделало шаг назад.",
       "7": "*join* — верно: после would глагол как в словаре. Ошибка в слове перед ним."
      }
     }
    },
    {
     "s": "Two weeks ago Jim said he was leaving tomorrow.",
     "bad": 8,
     "fix": [
      "the next day",
      "the following day"
     ],
     "why": "Пересказываем через две недели: tomorrow → *the next day* (или the following day).",
     "wrong": [
      {
       "a": [
        "yesterday",
        "the day before"
       ],
       "why": "Jim говорил «завтра», значит — *на следующий день*: the next day."
      }
     ],
     "pick": {
      "6": "*was leaving* — верно: шаг назад от am leaving. Ошибка в слове времени."
     },
     "retry": {
      "s": "A month ago Rosa said she had started her new job yesterday.",
      "bad": 11,
      "fix": [
       "the day before",
       "the previous day"
      ],
      "why": "Пересказываем через месяц: yesterday → *the day before* (или the previous day).",
      "wrong": [
       {
        "a": [
         "the next day",
         "tomorrow"
        ],
        "why": "Rosa говорила «вчера», значит — *накануне*: the day before."
       }
      ],
      "pick": {
       "6": "*had started* — верно: шаг назад от started. Ошибка в слове времени."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли пересказали?",
   "hint": "Шаг назад во времени, местоимения по смыслу, now → then.",
   "items": [
    {
     "q": "Верно ли пересказали чужие слова?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "\"I'm tired,\" said Jo. → Jo said she was tired.",
       "ok": true,
       "why": "Всё верно: am → was, I → she.",
       "brief": "am → was."
      },
      {
       "s": "\"I will win,\" said Sam. → Sam said he will win.",
       "ok": false,
       "why": "Шаг назад: will → *would*. Sam said he would win.",
       "brief": "will → would."
      },
      {
       "s": "\"We have finished,\" they said. → They said they had finished.",
       "ok": true,
       "why": "Всё верно: have finished → had finished.",
       "brief": "have → had."
      },
      {
       "s": "\"I live here,\" said Dan. → Dan said he lived there.",
       "ok": true,
       "why": "Всё верно: live → lived, here → there.",
       "brief": "live → lived, here → there."
      },
      {
       "s": "\"My sister is ill,\" said Meg. → Meg said my sister was ill.",
       "ok": false,
       "why": "Сестра Мег: my → *her*. Meg said her sister was ill.",
       "brief": "my → her."
      },
      {
       "s": "\"I'm leaving now,\" said Ann. → Ann said she was leaving now.",
       "ok": false,
       "why": "now → *then*: Ann said she was leaving then.",
       "brief": "now → then."
      }
     ],
     "why": "Шаг назад: am → was, will → would, have done → had done. my → his / her, now → then, here → there.",
     "retry": {
      "q": "Верно ли пересказали чужие слова?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "\"I'm hungry,\" said Lee. → Lee said he was hungry.",
        "ok": true,
        "why": "Всё верно: am → was, I → he.",
        "brief": "am → was."
       },
       {
        "s": "\"I will be late,\" said Kim. → Kim said she will be late.",
        "ok": false,
        "why": "Шаг назад: will → *would*. Kim said she would be late.",
        "brief": "will → would."
       },
       {
        "s": "\"I have lost my key,\" said Ted. → Ted said he had lost his key.",
        "ok": true,
        "why": "Всё верно: have lost → had lost, my → his.",
        "brief": "have → had, my → his."
       },
       {
        "s": "\"I work here,\" said Mr Brown. → Mr Brown said he worked there.",
        "ok": true,
        "why": "Всё верно: work → worked, here → there.",
        "brief": "work → worked, here → there."
       },
       {
        "s": "\"Our team is the best,\" said the girls. → The girls said our team was the best.",
        "ok": false,
        "why": "Команда девочек: our → *their*. The girls said their team was the best.",
        "brief": "our → their."
       },
       {
        "s": "\"I'm busy now,\" said Dad. → Dad said he was busy now.",
        "ok": false,
        "why": "now → *then*: Dad said he was busy then.",
        "brief": "now → then."
       }
      ],
      "why": "Шаг назад: am → was, will → would, have done → had done. my → his, our → their, now → then, here → there."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери пересказ",
   "hint": "said (that) + кто + глагол на шаг назад. Одно слово лишнее.",
   "items": [
    {
     "ru": "Она сказала, что устала.",
     "words": [
      "she",
      "said",
      "that",
      "she",
      "was",
      "tired"
     ],
     "extra": [
      "is"
     ],
     "answer": "She said that she was tired.",
     "why": "Шаг назад: «I am tired» → she *was* tired.",
     "extraWhy": {
      "is": "После *said* — шаг назад: is → was."
     },
     "wrong": [
      {
       "a": "She said that was she tired.",
       "why": "После that — как в обычном предложении: she was tired."
      }
     ],
     "other": "Начни с She said that she.",
     "retry": {
      "ru": "Он сказал, что живёт в Лондоне.",
      "words": [
       "he",
       "said",
       "that",
       "he",
       "lived",
       "in",
       "London"
      ],
      "extra": [
       "lives"
      ],
      "answer": "He said that he lived in London.",
      "why": "Шаг назад: «I live» → he *lived*.",
      "extraWhy": {
       "lives": "После *said* — шаг назад: lives → lived."
      },
      "wrong": [
       {
        "a": "He said that lived he in London.",
        "why": "После that — как в обычном предложении: he lived."
       }
      ],
      "other": "Начни с He said that he."
     }
    },
    {
     "ru": "Они сказали, что выиграли кубок.",
     "words": [
      "they",
      "said",
      "that",
      "they",
      "had",
      "won",
      "the",
      "cup"
     ],
     "extra": [
      "have"
     ],
     "answer": "They said that they had won the cup.",
     "why": "Шаг назад: «We have won» → they *had won*.",
     "extraWhy": {
      "have": "После *said* — шаг назад: have won → had won."
     },
     "wrong": [
      {
       "a": "They said that had they won the cup.",
       "why": "После that — как в обычном предложении: they had won."
      }
     ],
     "other": "Начни с They said that they had won.",
     "retry": {
      "ru": "Мальчики сказали, что потеряли карту.",
      "words": [
       "the",
       "boys",
       "said",
       "that",
       "they",
       "had",
       "lost",
       "the",
       "map"
      ],
      "extra": [
       "have"
      ],
      "answer": "The boys said that they had lost the map.",
      "why": "Шаг назад: «We have lost» → they *had lost*.",
      "extraWhy": {
       "have": "После *said* — шаг назад: have lost → had lost."
      },
      "wrong": [
       {
        "a": "The boys said that had they lost the map.",
        "why": "После that — как в обычном предложении: they had lost."
       }
      ],
      "other": "Начни с The boys said that they had lost."
     }
    }
   ]
  }
 ]
};
