/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-reported-speech",
 "grade": 8,
 "group": "10+",
 "module": "Module 6 · Culture Exchanges",
 "topic": "Reported Speech",
 "title": "Reported Speech: said (that), сдвиг времён, местоимения",
 "memo": {
  "rule": "Пересказываем чужие слова: кавычки убираем, *that* можно сказать или пропустить. Если начинаем с *said*, время делает *шаг назад*, а местоимения меняются по смыслу.",
  "table": {
   "head": [
    "",
    "Прямая речь",
    "Косвенная речь"
   ],
   "rows": [
    [
     "Present Simple\n→ Past Simple",
     "\"I {b:like} London.\"\n«Мне нравится Лондон».",
     "She said (that) she {o:liked} London.\nОна сказала, что ей нравится Лондон."
    ],
    [
     "Present Continuous\n→ Past Continuous",
     "\"I'm {b:packing}.\"\n«Я собираю вещи».",
     "He said he {o:was packing}.\nОн сказал, что собирает вещи."
    ],
    [
     "Present Perfect\n→ Past Perfect",
     "\"I've {b:lost} my passport.\"\n«Я потерял паспорт».",
     "He said he {o:had lost} his passport.\nОн сказал, что потерял паспорт."
    ],
    [
     "Past Simple\n→ Past Perfect",
     "\"We {b:missed} the train.\"\n«Мы опоздали на поезд».",
     "They said they {o:had missed} the train.\nОни сказали, что опоздали на поезд."
    ],
    [
     "Past Continuous\n→ Past Perfect Continuous\nили Past Continuous",
     "\"I {b:was waiting} for a bus.\"\n«Я ждала автобус».",
     "She said she {o:had been waiting} / {o:was waiting} for a bus.\nОна сказала, что ждала автобус."
    ],
    [
     "{b:will} → {o:would}",
     "\"I'{b:ll} call you.\"\n«Я тебе позвоню».",
     "He said he {o:would} call me.\nОн сказал, что позвонит мне."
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
      "{o:he, his}\n{o:she, her}",
      "Kate: \"{b:I}'ve lost {b:my} ticket.\"\nKate said {o:she} had lost {o:her} ticket.\nКейт сказала, что потеряла свой билет."
     ],
     [
      "{b:we, our}",
      "{o:they, their}",
      "Ben: \"{b:We} love {b:our} school.\"\nBen said {o:they} loved {o:their} school.\nБен сказал, что они любят свою школу."
     ],
     [
      "{b:you}\n(мне)",
      "{o:I, me}",
      "Tom to me: \"{b:You} look tired.\"\nTom said {o:I} looked tired.\nТом сказал, что я выгляжу усталым."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Kate said that she is tired.",
    "good": "Kate said that she was tired.",
    "why": "После said — шаг назад: is → was."
   },
   {
    "bad": "Ben said he has lost his key.",
    "good": "Ben said he had lost his key.",
    "why": "has lost → had lost."
   },
   {
    "bad": "Lucy said that I was hungry.",
    "good": "Lucy said that she was hungry.",
    "why": "Люси говорила о себе («I am hungry»): I → she."
   }
  ],
  "remember": "*that* после said можно пропустить: She said {g:(that)} she was tired. Оба варианта верны.",
  "note": "По-русски время в пересказе не меняется («сказала, что *устала*»), а по-английски меняется. Это главное отличие.",
  "examples": [
   {
    "en": "Anna said (that) she was having a great time.",
    "ru": "Анна сказала, что прекрасно проводит время."
   },
   {
    "en": "Tom said he had never been to Scotland.",
    "ru": "Том сказал, что никогда не был в Шотландии."
   },
   {
    "en": "Lucy said they had visited the British Museum.",
    "ru": "Люси сказала, что они побывали в Британском музее."
   },
   {
    "en": "Mr Hill said he would meet us at the station.",
    "ru": "Мистер Хилл сказал, что встретит нас на вокзале."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что сказала — как пересказали",
   "say": "Соедини слова героя с пересказом. Смотри на время глагола.",
   "hint": "После said время делает шаг назад: am/is → was, 'm travelling → was travelling, 've travelled → had travelled, will → would.",
   "items": [
    {
     "pairs": [
      {
       "l": "\"I travel a lot.\"",
       "r": "She said she travelled a lot.",
       "why": "Present Simple (travel) → Past Simple: *travelled*."
      },
      {
       "l": "\"I'm travelling a lot.\"",
       "r": "She said she was travelling a lot.",
       "why": "Present Continuous (am travelling) → Past Continuous: *was travelling*."
      },
      {
       "l": "\"I've travelled a lot.\"",
       "r": "She said she had travelled a lot.",
       "why": "Present Perfect (have travelled) → Past Perfect: *had travelled*."
      },
      {
       "l": "\"I'll travel a lot.\"",
       "r": "She said she would travel a lot.",
       "why": "will → *would*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "\"I work at a hotel.\"",
        "r": "He said he worked at a hotel.",
        "why": "Present Simple (work) → Past Simple: *worked*."
       },
       {
        "l": "\"I'm working at a hotel.\"",
        "r": "He said he was working at a hotel.",
        "why": "Present Continuous (am working) → Past Continuous: *was working*."
       },
       {
        "l": "\"I've worked at a hotel.\"",
        "r": "He said he had worked at a hotel.",
        "why": "Present Perfect (have worked) → Past Perfect: *had worked*."
       },
       {
        "l": "\"I'll work at a hotel.\"",
        "r": "He said he would work at a hotel.",
        "why": "will → *would*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери форму глагола",
   "hint": "Определи время в кавычках и сделай шаг назад: Present Continuous → Past Continuous, Present Perfect и Past Simple → Past Perfect.",
   "items": [
    {
     "q": "\"We are staying with a host family,\" said Anna. → Anna said they ___ with a host family.",
     "opts": [
      {
       "t": "were staying",
       "ok": true,
       "why": "are staying (Present Continuous) → *were staying* (Past Continuous)."
      },
      {
       "t": "are staying",
       "why": "После *said* время делает шаг назад. are staying → *were staying*."
      },
      {
       "t": "had stayed",
       "why": "had stayed значит «уже пожили», а Анна говорит о том, что происходит сейчас: are staying → *were staying*."
      }
     ],
     "retry": {
      "q": "\"I am packing my suitcase,\" said Ben. → Ben said he ___ his suitcase.",
      "opts": [
       {
        "t": "was packing",
        "ok": true,
        "why": "am packing (Present Continuous) → *was packing* (Past Continuous)."
       },
       {
        "t": "is packing",
        "why": "После *said* время делает шаг назад. am packing → *was packing*."
       },
       {
        "t": "had packed",
        "why": "had packed значит «уже собрал», а Бен говорит, что собирает сейчас: am packing → *was packing*."
       }
      ]
     }
    },
    {
     "q": "\"I have lost my passport,\" said Mr Hill. → Mr Hill said he ___ his passport.",
     "opts": [
      {
       "t": "had lost",
       "ok": true,
       "why": "have lost (Present Perfect) → *had lost* (Past Perfect)."
      },
      {
       "t": "has lost",
       "why": "После *said* время делает шаг назад. have lost → *had lost*."
      },
      {
       "t": "lost",
       "why": "lost — это Past Simple. Present Perfect (have lost) при пересказе становится Past Perfect: *had lost*."
      }
     ],
     "retry": {
      "q": "\"We have bought some souvenirs,\" said the girls. → The girls said they ___ some souvenirs.",
      "opts": [
       {
        "t": "had bought",
        "ok": true,
        "why": "have bought (Present Perfect) → *had bought* (Past Perfect)."
       },
       {
        "t": "have bought",
        "why": "После *said* время делает шаг назад. have bought → *had bought*."
       },
       {
        "t": "bought",
        "why": "bought — это Past Simple. Present Perfect (have bought) при пересказе становится Past Perfect: *had bought*."
       }
      ]
     }
    },
    {
     "q": "\"I missed the bus,\" said Kate. → Kate said she ___ the bus.",
     "opts": [
      {
       "t": "had missed",
       "ok": true,
       "why": "missed (Past Simple) → *had missed* (Past Perfect)."
      },
      {
       "t": "missed",
       "why": "Past Simple тоже делает шаг назад — в Past Perfect: *had missed*."
      },
      {
       "t": "has missed",
       "why": "has missed — это Present Perfect, а после said настоящее время не нужно: *had missed*."
      }
     ],
     "retry": {
      "q": "\"We visited the castle,\" said Tom. → Tom said they ___ the castle.",
      "opts": [
       {
        "t": "had visited",
        "ok": true,
        "why": "visited (Past Simple) → *had visited* (Past Perfect)."
       },
       {
        "t": "visited",
        "why": "Past Simple тоже делает шаг назад — в Past Perfect: *had visited*."
       },
       {
        "t": "have visited",
        "why": "have visited — это Present Perfect, а после said настоящее время не нужно: *had visited*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Звонок из Лондона",
   "hint": "Вспомни, что именно сказал герой, и сделай шаг назад во времени. will → would.",
   "items": [
    {
     "names": [
      "Ben",
      "Lucy"
     ],
     "scene": "Анна позвонила из Лондона. Люси пересказывает Бену, что она сказала.",
     "lines": [
      {
       "who": 0,
       "t": "Did Anna call? What did she say?"
      },
      {
       "who": 1,
       "t": "She said she ___ a great time.",
       "opts": [
        {
         "t": "was having",
         "why": "Анна сказала: \"I'm having a great time.\" Present Continuous → *was having*.",
         "ok": true
        },
        {
         "t": "is having",
         "why": "После said время делает шаг назад: am having → *was having*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Where is she staying?"
      },
      {
       "who": 1,
       "t": "She said she ___ with a very nice family.",
       "opts": [
        {
         "t": "was staying",
         "why": "Анна сказала: \"I'm staying…\" → *was staying*.",
         "ok": true
        },
        {
         "t": "had stayed",
         "why": "had stayed — «уже пожила», а она живёт у них сейчас: am staying → *was staying*."
        },
        {
         "t": "stays",
         "why": "После said нужно прошедшее время: *was staying*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Has she seen Big Ben?"
      },
      {
       "who": 1,
       "t": "Yes! She said she ___ it on her first day.",
       "opts": [
        {
         "t": "had seen",
         "why": "Анна сказала: \"I saw it on my first day.\" Past Simple → *had seen*.",
         "ok": true
        },
        {
         "t": "has seen",
         "why": "После said настоящее время не нужно: saw → *had seen*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! Did she say anything else?"
      },
      {
       "who": 1,
       "t": "She said she ___ us a postcard.",
       "opts": [
        {
         "t": "would send",
         "why": "Анна сказала: \"I'll send you a postcard.\" will → *would*.",
         "ok": true
        },
        {
         "t": "will send",
         "why": "После said will превращается в *would*."
        }
       ]
      }
     ],
     "why": "После said: am having → was having, am staying → was staying, saw → had seen, will → would.",
     "retry": {
      "names": [
       "Kate",
       "Ben"
      ],
      "scene": "Том прислал сообщение из поездки. Бен пересказывает его Кейт.",
      "lines": [
       {
        "who": 0,
        "t": "What did Tom say in his message?"
       },
       {
        "who": 1,
        "t": "He said he ___ really tired.",
        "opts": [
         {
          "t": "was",
          "why": "Том написал: \"I'm really tired.\" am → *was*.",
          "ok": true
         },
         {
          "t": "is",
          "why": "После said время делает шаг назад: am → *was*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Why?"
       },
       {
        "who": 1,
        "t": "He said they ___ around London all day.",
        "opts": [
         {
          "t": "had walked",
          "why": "Том написал: \"We walked around London all day.\" Past Simple → *had walked*.",
          "ok": true
         },
         {
          "t": "have walked",
          "why": "После said настоящее время не нужно: walked → *had walked*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Is he enjoying the trip?"
       },
       {
        "who": 1,
        "t": "Yes, he said he ___ every minute of it.",
        "opts": [
         {
          "t": "was enjoying",
          "why": "Том написал: \"I'm enjoying every minute of it.\" → *was enjoying*.",
          "ok": true
         },
         {
          "t": "is enjoying",
          "why": "После said время делает шаг назад: am enjoying → *was enjoying*."
         },
         {
          "t": "enjoys",
          "why": "После said нужно прошедшее время: *was enjoying*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Is he going to call us?"
       },
       {
        "who": 1,
        "t": "He said he ___ us when he got back.",
        "opts": [
         {
          "t": "would call",
          "why": "Том написал: \"I'll call you when I get back.\" will → *would*.",
          "ok": true
         },
         {
          "t": "will call",
          "why": "После said will превращается в *would*."
         }
        ]
       }
      ],
      "why": "После said: am → was, walked → had walked, am enjoying → was enjoying, will → would."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Перескажи: впиши глагол",
   "say": "Поставь глагол из скобок в нужную форму. Можно вписать несколько слов.",
   "hint": "Present Simple → Past Simple, Present Continuous → was/were + -ing, Present Perfect → had + 3-я форма.",
   "items": [
    {
     "q": "\"I love British food,\" said Anna. → Anna said she ___ (love) British food.",
     "answers": [
      "loved"
     ],
     "why": "love (Present Simple) → *loved* (Past Simple).",
     "wrong": [
      {
       "a": [
        "loves",
        "love"
       ],
       "why": "После said время делает шаг назад: love → *loved*."
      },
      {
       "a": [
        "had loved"
       ],
       "why": "Past Perfect нужен вместо Present Perfect или Past Simple. А здесь Present Simple → *loved*."
      }
     ],
     "other": "Одно слово — глагол love в прошедшем времени.",
     "retry": {
      "q": "\"My brother speaks three languages,\" said Kate. → Kate said her brother ___ (speak) three languages.",
      "answers": [
       "spoke"
      ],
      "why": "speaks (Present Simple) → *spoke* (Past Simple).",
      "wrong": [
       {
        "a": [
         "speaks",
         "speak"
        ],
        "why": "После said время делает шаг назад: speaks → *spoke*."
       },
       {
        "a": [
         "speaked"
        ],
        "why": "speak — неправильный глагол: speak → *spoke*."
       },
       {
        "a": [
         "had spoken"
        ],
        "why": "Past Perfect нужен вместо Present Perfect или Past Simple. А здесь Present Simple → *spoke*."
       }
      ],
      "other": "Одно слово — глагол speak в прошедшем времени."
     }
    },
    {
     "q": "\"I am writing a blog about my trip,\" said Tom. → Tom said he ___ (write) a blog about his trip.",
     "answers": [
      "was writing"
     ],
     "why": "am writing (Present Continuous) → *was writing* (Past Continuous).",
     "wrong": [
      {
       "a": [
        "is writing",
        "am writing"
       ],
       "why": "После said время делает шаг назад: am writing → *was writing*."
      },
      {
       "a": [
        "wrote",
        "had written"
       ],
       "why": "Том говорит о том, что делает сейчас — сохраняем -ing: *was writing*."
      }
     ],
     "other": "Два слова: was/were + глагол с -ing.",
     "retry": {
      "q": "\"We are waiting for the ferry,\" said the boys. → The boys said they ___ (wait) for the ferry.",
      "answers": [
       "were waiting"
      ],
      "why": "are waiting (Present Continuous) → *were waiting* (Past Continuous).",
      "wrong": [
       {
        "a": [
         "are waiting"
        ],
        "why": "После said время делает шаг назад: are waiting → *were waiting*."
       },
       {
        "a": [
         "was waiting"
        ],
        "why": "They — «они», с ними *were*: were waiting."
       },
       {
        "a": [
         "waited",
         "had waited"
        ],
        "why": "Мальчики говорят о том, что делают сейчас — сохраняем -ing: *were waiting*."
       }
      ],
      "other": "Два слова: was/were + глагол с -ing."
     }
    },
    {
     "q": "\"I have never tried fish and chips,\" said Anna. → Anna said she ___ (never / try) fish and chips.",
     "answers": [
      "had never tried"
     ],
     "why": "have never tried (Present Perfect) → *had never tried* (Past Perfect). never стоит после had.",
     "wrong": [
      {
       "a": [
        "has never tried",
        "have never tried"
       ],
       "why": "После said время делает шаг назад: have never tried → *had never tried*."
      },
      {
       "a": [
        "never tried",
        "never had tried"
       ],
       "why": "Нужен Past Perfect, а never ставим после had: *had never tried*."
      }
     ],
     "other": "Три слова: had + never + 3-я форма глагола try.",
     "retry": {
      "q": "\"We have seen the Changing of the Guard,\" said the girls. → The girls said they ___ (see) the Changing of the Guard.",
      "answers": [
       "had seen"
      ],
      "why": "have seen (Present Perfect) → *had seen* (Past Perfect).",
      "wrong": [
       {
        "a": [
         "have seen",
         "has seen"
        ],
        "why": "После said время делает шаг назад: have seen → *had seen*."
       },
       {
        "a": [
         "saw"
        ],
        "why": "saw — Past Simple. Present Perfect при пересказе становится Past Perfect: *had seen*."
       }
      ],
      "other": "Два слова: had + 3-я форма глагола see."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что изменилось?",
   "hint": "Сравни с тем, что сказал герой: меняются местоимения (I → he, my → his, we → they) и времена (am → was, have → had).",
   "items": [
    {
     "task": "Том сказал: \"I am tired. My feet are sore. We have walked ten kilometres.\" Нажми в пересказе на все слова, которые изменились.",
     "text": "Tom said he was tired. He said his feet were sore. He said they had walked ten kilometres.",
     "ok": [
      2,
      3,
      7,
      9,
      13,
      14
     ],
     "notes": {
      "5": "*He said* — это начало пересказа, а не слова Тома. Изменились слова после said.",
      "11": "*He said* — это начало пересказа, а не слова Тома. Изменились слова после said.",
      "15": "*walked* осталось: из have walked стало had walked — изменилось только have → *had*."
     },
     "why": "I → he, am → was, my → his, are → were, we → they, have → had.",
     "retry": {
      "task": "Кейт сказала: \"I am cold. My jacket is wet. We have lost our umbrella.\" Нажми в пересказе на все слова, которые изменились.",
      "text": "Kate said she was cold. She said her jacket was wet. She said they had lost their umbrella.",
      "ok": [
       2,
       3,
       7,
       9,
       13,
       14,
       16
      ],
      "notes": {
       "5": "*She said* — это начало пересказа, а не слова Кейт. Изменились слова после said.",
       "11": "*She said* — это начало пересказа, а не слова Кейт. Изменились слова после said.",
       "15": "*lost* осталось: из have lost стало had lost — изменилось только have → *had*."
      },
      "why": "I → she, am → was, my → her, is → was, we → they, have → had, our → their."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи слова",
   "hint": "Убери кавычки, поменяй местоимение по смыслу (I → he/she, you → me) и сделай шаг назад во времени.",
   "items": [
    {
     "src": "\"I am hungry,\" said Lucy. → Lucy said …",
     "task": "Перескажи, начиная с данных слов. that можно ставить, можно пропустить.",
     "answers": [
      "Lucy said that she was hungry.",
      "Lucy said she was hungry."
     ],
     "why": "am → *was*, I → *she*: Lucy said (that) she was hungry.",
     "wrong": [
      {
       "a": [
        "Lucy said that she is hungry.",
        "Lucy said she is hungry."
       ],
       "why": "После said время делает шаг назад: am → *was*."
      },
      {
       "a": [
        "Lucy said that I was hungry.",
        "Lucy said I was hungry.",
        "Lucy said that I am hungry.",
        "Lucy said I am hungry."
       ],
       "why": "Люси говорила о себе — значит, I → *she*."
      }
     ],
     "other": "Lucy said (that) she …",
     "retry": {
      "src": "\"I am bored,\" said Ben. → Ben said …",
      "task": "Перескажи, начиная с данных слов. that можно ставить, можно пропустить.",
      "answers": [
       "Ben said that he was bored.",
       "Ben said he was bored."
      ],
      "why": "am → *was*, I → *he*: Ben said (that) he was bored.",
      "wrong": [
       {
        "a": [
         "Ben said that he is bored.",
         "Ben said he is bored."
        ],
        "why": "После said время делает шаг назад: am → *was*."
       },
       {
        "a": [
         "Ben said that I was bored.",
         "Ben said I was bored.",
         "Ben said that I am bored.",
         "Ben said I am bored."
        ],
        "why": "Бен говорил о себе — значит, I → *he*."
       }
      ],
      "other": "Ben said (that) he …"
     }
    },
    {
     "src": "\"We were waiting for a taxi,\" said the girls. → The girls said …",
     "task": "Перескажи, начиная с данных слов. that можно ставить, можно пропустить.",
     "answers": [
      "The girls said that they had been waiting for a taxi.",
      "The girls said that they were waiting for a taxi.",
      "The girls said they had been waiting for a taxi.",
      "The girls said they were waiting for a taxi."
     ],
     "why": "Past Continuous → Past Perfect Continuous (*had been waiting*) или остаётся Past Continuous (*were waiting*). We → *they*.",
     "wrong": [
      {
       "a": [
        "The girls said that they are waiting for a taxi.",
        "The girls said they are waiting for a taxi."
       ],
       "why": "Девочки говорили о прошлом: were waiting → *had been waiting* или *were waiting*."
      },
      {
       "a": [
        "The girls said that we had been waiting for a taxi.",
        "The girls said that we were waiting for a taxi.",
        "The girls said we had been waiting for a taxi.",
        "The girls said we were waiting for a taxi."
       ],
       "why": "Девочки говорили о себе — значит, we → *they*."
      }
     ],
     "other": "The girls said (that) they …",
     "retry": {
      "src": "\"I was reading in the garden,\" said Mrs Hill. → Mrs Hill said …",
      "task": "Перескажи, начиная с данных слов. that можно ставить, можно пропустить.",
      "answers": [
       "Mrs Hill said that she had been reading in the garden.",
       "Mrs Hill said that she was reading in the garden.",
       "Mrs Hill said she had been reading in the garden.",
       "Mrs Hill said she was reading in the garden."
      ],
      "why": "Past Continuous → Past Perfect Continuous (*had been reading*) или остаётся Past Continuous (*was reading*). I → *she*.",
      "wrong": [
       {
        "a": [
         "Mrs Hill said that she is reading in the garden.",
         "Mrs Hill said she is reading in the garden."
        ],
        "why": "Миссис Хилл говорила о прошлом: was reading → *had been reading* или *was reading*."
       },
       {
        "a": [
         "Mrs Hill said that I had been reading in the garden.",
         "Mrs Hill said that I was reading in the garden.",
         "Mrs Hill said I had been reading in the garden.",
         "Mrs Hill said I was reading in the garden."
        ],
        "why": "Миссис Хилл говорила о себе — значит, I → *she*."
       }
      ],
      "other": "Mrs Hill said (that) she …"
     }
    },
    {
     "src": "\"I will help you with your bags,\" Tom said to me. → Tom said …",
     "task": "Перескажи, начиная с данных слов. that можно ставить, можно пропустить.",
     "answers": [
      "Tom said that he would help me with my bags.",
      "Tom said he would help me with my bags."
     ],
     "why": "will → *would*; I → *he*; you, your (это мне) → *me, my*.",
     "wrong": [
      {
       "a": [
        "Tom said that he will help me with my bags.",
        "Tom said he will help me with my bags."
       ],
       "why": "После said will превращается в *would*."
      },
      {
       "a": [
        "Tom said that he would help you with your bags.",
        "Tom said he would help you with your bags."
       ],
       "why": "Том говорил это мне — значит, you → *me*, your → *my*."
      }
     ],
     "other": "Tom said (that) he would …",
     "retry": {
      "src": "\"I will show you my photos,\" Kate said to me. → Kate said …",
      "task": "Перескажи, начиная с данных слов. that можно ставить, можно пропустить.",
      "answers": [
       "Kate said that she would show me her photos.",
       "Kate said she would show me her photos."
      ],
      "why": "will → *would*; I → *she*; my → *her*; you (это мне) → *me*.",
      "wrong": [
       {
        "a": [
         "Kate said that she will show me her photos.",
         "Kate said she will show me her photos."
        ],
        "why": "После said will превращается в *would*."
       },
       {
        "a": [
         "Kate said that she would show you her photos.",
         "Kate said she would show you her photos.",
         "Kate said that she would show me my photos.",
         "Kate said she would show me my photos."
        ],
        "why": "Местоимения — по смыслу: Кейт говорила мне о своих фото: *me*, *her* photos."
       }
      ],
      "other": "Kate said (that) she would …"
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Каким станет глагол?",
   "say": "Эти слова пересказывают с said. В какое время перейдёт глагол?",
   "hint": "Present Simple → Past Simple; Present Continuous → Past Continuous; Present Perfect и Past Simple → Past Perfect.",
   "items": [
    {
     "cols": [
      "Past Simple",
      "Past Continuous",
      "Past Perfect"
     ],
     "why": "Present Simple → Past Simple; Present Continuous → Past Continuous; Present Perfect и Past Simple → Past Perfect.",
     "cards": [
      {
       "t": "\"I like museums.\"",
       "c": 0,
       "why": "like — Present Simple → Past Simple: *liked*."
      },
      {
       "t": "\"I'm having lunch.\"",
       "c": 1,
       "why": "'m having — Present Continuous → Past Continuous: *was having*."
      },
      {
       "t": "\"I've finished my project.\"",
       "c": 2,
       "why": "'ve finished — Present Perfect → Past Perfect: *had finished*."
      },
      {
       "t": "\"I bought a souvenir.\"",
       "c": 2,
       "why": "bought — Past Simple → Past Perfect: *had bought*."
      },
      {
       "t": "\"We live near the sea.\"",
       "c": 0,
       "why": "live — Present Simple → Past Simple: *lived*."
      },
      {
       "t": "\"We're watching a film.\"",
       "c": 1,
       "why": "'re watching — Present Continuous → Past Continuous: *were watching*."
      }
     ],
     "retry": {
      "cols": [
       "Past Simple",
       "Past Continuous",
       "Past Perfect"
      ],
      "why": "Present Simple → Past Simple; Present Continuous → Past Continuous; Present Perfect и Past Simple → Past Perfect.",
      "cards": [
       {
        "t": "\"I know the way.\"",
        "c": 0,
        "why": "know — Present Simple → Past Simple: *knew*."
       },
       {
        "t": "\"I'm checking the map.\"",
        "c": 1,
        "why": "'m checking — Present Continuous → Past Continuous: *was checking*."
       },
       {
        "t": "\"I've booked the tickets.\"",
        "c": 2,
        "why": "'ve booked — Present Perfect → Past Perfect: *had booked*."
       },
       {
        "t": "\"I lost my camera.\"",
        "c": 2,
        "why": "lost — Past Simple → Past Perfect: *had lost*."
       },
       {
        "t": "\"They want to go home.\"",
        "c": 0,
        "why": "want — Present Simple → Past Simple: *wanted*."
       },
       {
        "t": "\"They're looking for a hotel.\"",
        "c": 1,
        "why": "'re looking — Present Continuous → Past Continuous: *were looking*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Проверь время (после said — шаг назад) и местоимения (кто говорил о ком).",
   "items": [
    {
     "s": "Anna said that she is very happy in London.",
     "bad": 4,
     "fix": [
      "was"
     ],
     "why": "После said время делает шаг назад: is → *was*.",
     "wrong": [
      {
       "a": [
        "were"
       ],
       "why": "She — одна, с ней *was*."
      }
     ],
     "retry": {
      "s": "Ben said that he likes his host family.",
      "bad": 4,
      "fix": [
       "liked"
      ],
      "why": "После said время делает шаг назад: likes → *liked*.",
      "wrong": [
       {
        "a": [
         "like",
         "had liked"
        ],
        "why": "Present Simple → Past Simple: *liked*."
       }
      ]
     }
    },
    {
     "s": "Kate said she has forgotten her umbrella.",
     "bad": 3,
     "fix": [
      "had"
     ],
     "why": "Present Perfect → Past Perfect: has forgotten → *had* forgotten.",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "После said настоящее время не нужно: *had* forgotten."
      }
     ],
     "retry": {
      "s": "The boys said they have found a great café.",
      "bad": 4,
      "fix": [
       "had"
      ],
      "why": "Present Perfect → Past Perfect: have found → *had* found.",
      "wrong": [
       {
        "a": [
         "has"
        ],
        "why": "После said настоящее время не нужно: *had* found."
       }
      ]
     }
    },
    {
     "s": "Lucy: \"I am hungry.\" → Lucy said that I was hungry.",
     "bad": 8,
     "fix": [
      "she"
     ],
     "why": "Люси говорила о себе — в пересказе I → *she*.",
     "wrong": [
      {
       "a": [
        "he"
       ],
       "why": "Lucy — девочка: *she*."
      }
     ],
     "retry": {
      "s": "Ben: \"My bag is heavy.\" → Ben said that my bag was heavy.",
      "bad": 9,
      "fix": [
       "his"
      ],
      "why": "Бен говорил о своей сумке — в пересказе my → *his*.",
      "wrong": [
       {
        "a": [
         "her"
        ],
        "why": "Ben — мальчик: *his*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли пересказали?",
   "hint": "Проверь время глагола (шаг назад) и местоимения (по смыслу).",
   "items": [
    {
     "q": "Верно ли пересказаны слова героя?",
     "labels": [
      "Верно",
      "Ошибка"
     ],
     "why": "После said время делает шаг назад, а местоимения меняются по смыслу.",
     "rows": [
      {
       "s": "Anna: \"I love London.\" → Anna said she loved London.",
       "ok": true,
       "why": "love → loved, I → she — всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Tom: \"I'm tired.\" → Tom said he is tired.",
       "ok": false,
       "why": "После said am → *was*: Tom said he was tired.",
       "brief": "Нужно was."
      },
      {
       "s": "Kate: \"We've missed the bus.\" → Kate said they had missed the bus.",
       "ok": true,
       "why": "have missed → had missed, we → they — всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Ben: \"I lost my map.\" → Ben said I had lost my map.",
       "ok": false,
       "why": "Бен говорил о себе: Ben said *he* had lost *his* map.",
       "brief": "Нужно he … his."
      },
      {
       "s": "Lucy: \"I'll call you.\" → Lucy said she would call me.",
       "ok": true,
       "why": "will → would, I → she, you → me — всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Mr Hill: \"I'm reading.\" → Mr Hill said that he was reading.",
       "ok": true,
       "why": "am reading → was reading — всё верно, that можно оставить.",
       "brief": "Всё верно."
      }
     ],
     "retry": {
      "q": "Верно ли пересказаны слова героя?",
      "labels": [
       "Верно",
       "Ошибка"
      ],
      "why": "После said время делает шаг назад, а местоимения меняются по смыслу.",
      "rows": [
       {
        "s": "Kate: \"I like tea.\" → Kate said she liked tea.",
        "ok": true,
        "why": "like → liked, I → she — всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Ben: \"I'm packing.\" → Ben said he was packing.",
        "ok": true,
        "why": "am packing → was packing — всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Tom: \"I've found my keys.\" → Tom said he has found his keys.",
        "ok": false,
        "why": "Present Perfect → Past Perfect: Tom said he *had* found his keys.",
        "brief": "Нужно had found."
       },
       {
        "s": "Lucy: \"We visited a castle.\" → Lucy said they had visited a castle.",
        "ok": true,
        "why": "visited → had visited, we → they — всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Anna: \"I'll write to you.\" → Anna said she will write to me.",
        "ok": false,
        "why": "После said will → *would*: Anna said she would write to me.",
        "brief": "Нужно would."
       },
       {
        "s": "Mrs Hill: \"My son is in Paris.\" → Mrs Hill said my son was in Paris.",
        "ok": false,
        "why": "Миссис Хилл говорила о своём сыне: *her* son.",
        "brief": "Нужно her son."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери пересказ",
   "say": "Одно слово лишнее.",
   "hint": "Пересказ: кто said (that) + он/она + глагол на шаг назад.",
   "items": [
    {
     "ru": "Анна сказала, что потеряла свой билет.",
     "words": [
      "Anna",
      "said",
      "that",
      "she",
      "had",
      "lost",
      "her",
      "ticket"
     ],
     "extra": [
      "has"
     ],
     "extraWhy": {
      "has": "has lost — Present Perfect. После said — шаг назад: *had* lost."
     },
     "answer": "Anna said that she had lost her ticket.",
     "why": "Past Perfect после said: she *had lost* her ticket.",
     "other": "Начни с Anna said that she…",
     "retry": {
      "ru": "Бен сказал, что они ждут паром.",
      "words": [
       "Ben",
       "said",
       "that",
       "they",
       "were",
       "waiting",
       "for",
       "the",
       "ferry"
      ],
      "extra": [
       "are"
      ],
      "extraWhy": {
       "are": "are waiting — настоящее время. После said — шаг назад: *were* waiting."
      },
      "answer": "Ben said that they were waiting for the ferry.",
      "why": "Past Continuous после said: they *were waiting*.",
      "other": "Начни с Ben said that they…"
     }
    },
    {
     "ru": "Кейт сказала, что напишет нам письмо.",
     "words": [
      "Kate",
      "said",
      "she",
      "would",
      "write",
      "us",
      "a",
      "letter"
     ],
     "extra": [
      "will"
     ],
     "extraWhy": {
      "will": "После said will превращается в *would*."
     },
     "answer": "Kate said she would write us a letter.",
     "why": "will → *would*: she would write us a letter.",
     "other": "Начни с Kate said she…",
     "retry": {
      "ru": "Том сказал, что ему нравится его новая школа.",
      "words": [
       "Tom",
       "said",
       "he",
       "liked",
       "his",
       "new",
       "school"
      ],
      "extra": [
       "likes"
      ],
      "extraWhy": {
       "likes": "likes — настоящее время. После said — шаг назад: *liked*."
      },
      "answer": "Tom said he liked his new school.",
      "why": "Past Simple после said: he *liked* his new school.",
      "other": "Начни с Tom said he…"
     }
    }
   ]
  }
 ]
};
