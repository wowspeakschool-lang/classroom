/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-adjectives-ed-ing",
 "grade": 7,
 "group": "10+",
 "module": "Module 3 · Profiles",
 "topic": "Adjectives -ed/-ing",
 "title": "-ed или -ing: bored или boring?",
 "video": "10+/10+/Adjectives -ing  -ed + emotional reactions and characteristics/10.07 Adjectives -ing  -ed + emotional reactions and characteristics.mp4",
 "memo": {
  "rule": "{o:-ed} — что *чувствует* человек. {b:-ing} — какое чувство *вызывает* предмет, событие (или человек).",
  "table": {
   "head": [
    "Что значит",
    "Пример"
   ],
   "rows": [
    [
     "{o:-ed}\nчеловек *чувствует*",
     "I'm {o:bored}.\nМне скучно."
    ],
    [
     "{b:-ing}\nчто-то *вызывает*\nэто чувство",
     "The film is {b:boring}.\nФильм скучный."
    ]
   ]
  },
  "tables": [
   {
    "title": "Пары слов",
    "head": [
     "{o:-ed} — я чувствую",
     "{b:-ing} — вызывает"
    ],
    "rows": [
     [
      "{o:bored}\nмне скучно",
      "{b:boring}\nскучный"
     ],
     [
      "{o:interested}\nмне интересно",
      "{b:interesting}\nинтересный"
     ],
     [
      "{o:excited}\nя в восторге",
      "{b:exciting}\nзахватывающий"
     ],
     [
      "{o:tired}\nя устал",
      "{b:tiring}\nутомительный"
     ],
     [
      "{o:amazed}\nя поражён",
      "{b:amazing}\nпотрясающий"
     ],
     [
      "{o:frightened}\nмне страшно",
      "{b:frightening}\nстрашный"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I'm boring in Maths.",
    "good": "I'm bored in Maths.",
    "why": "I'm boring — «я скучный (человек)»! «Мне скучно» — bored."
   },
   {
    "bad": "The book is interested.",
    "good": "The book is interesting.",
    "why": "Книга ничего не чувствует — она вызывает интерес: -ing."
   },
   {
    "bad": "I'm exciting about the trip.",
    "good": "I'm excited about the trip.",
    "why": "Чувствую я — значит, -ed."
   }
  ],
  "remember": "Спроси себя: кто-то *чувствует* → {o:-ed}; что-то *вызывает* чувство → {b:-ing}.",
  "note": "-ing бывает и о человеке: My brother is {b:annoying} — брат раздражает (других).",
  "examples": [
   {
    "en": "We were amazed at the costumes.",
    "ru": "Мы были поражены костюмами."
   },
   {
    "en": "The costumes were amazing.",
    "ru": "Костюмы были потрясающие."
   },
   {
    "en": "I'm tired after the long walk.",
    "ru": "Я устал после долгой прогулки."
   },
   {
    "en": "It was a tiring day.",
    "ru": "Это был утомительный день."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "-ed или -ing?",
   "hint": "Человек *чувствует* → -ed. Что-то *вызывает* чувство → -ing.",
   "items": [
    {
     "q": "The film was so ___ that I fell asleep.",
     "opts": [
      {
       "t": "boring",
       "ok": true,
       "why": "Фильм *вызывает* скуку — он скучный: *boring*."
      },
      {
       "t": "bored",
       "why": "*bored* — что чувствует человек («мне скучно»). А фильм ничего не чувствует — он *boring*."
      }
     ],
     "retry": {
      "q": "The lesson was so ___ that Tom started yawning.",
      "opts": [
       {
        "t": "boring",
        "ok": true,
        "why": "Урок *вызывает* скуку — он скучный: *boring*."
       },
       {
        "t": "bored",
        "why": "*bored* — что чувствует человек («мне скучно»). А урок ничего не чувствует — он *boring*."
       }
      ]
     }
    },
    {
     "q": "Kate was ___ when she saw her birthday cake.",
     "opts": [
      {
       "t": "surprised",
       "ok": true,
       "why": "Кейт *чувствует* удивление — она удивлена: *surprised*."
      },
      {
       "t": "surprising",
       "why": "*surprising* — «удивительный», о том, что вызывает удивление. А Кейт сама удивлена: *surprised*."
      }
     ],
     "retry": {
      "q": "We were ___ at the costumes at the carnival.",
      "opts": [
       {
        "t": "amazed",
        "ok": true,
        "why": "Мы *чувствуем* восхищение — мы поражены: *amazed*."
       },
       {
        "t": "amazing",
        "why": "*amazing* — «потрясающий», о том, что вызывает восторг (костюмы). А мы сами поражены: *amazed*."
       }
      ]
     }
    },
    {
     "q": "This story is really ___! Don't read it at night.",
     "opts": [
      {
       "t": "frightening",
       "ok": true,
       "why": "Рассказ *вызывает* страх — он страшный: *frightening*."
      },
      {
       "t": "frightened",
       "why": "*frightened* — что чувствует человек («мне страшно»). А рассказ — *frightening*."
      }
     ],
     "retry": {
      "q": "The news about the fire was ___.",
      "opts": [
       {
        "t": "shocking",
        "ok": true,
        "why": "Новость *вызывает* шок — она шокирующая: *shocking*."
       },
       {
        "t": "shocked",
        "why": "*shocked* — что чувствует человек («я в шоке»). А новость — *shocking*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Как это сказать по-английски?",
   "hint": "«Мне скучно, я устал, мы в восторге» — это чувства человека (-ed). «Скучный урок, утомительный день» — свойство предмета (-ing).",
   "items": [
    {
     "cols": [
      "*-ed*",
      "*-ing*"
     ],
     "why": "Чувство человека → -ed; каков предмет или событие → -ing.",
     "cards": [
      {
       "t": "мне скучно",
       "c": 0,
       "why": "Я чувствую скуку: *I'm bored*."
      },
      {
       "t": "она удивлена",
       "c": 0,
       "why": "Она чувствует удивление: *she's surprised*."
      },
      {
       "t": "мы в восторге",
       "c": 0,
       "why": "Мы чувствуем восторг: *we're excited*."
      },
      {
       "t": "я устал",
       "c": 0,
       "why": "Я чувствую усталость: *I'm tired*."
      },
      {
       "t": "скучный урок",
       "c": 1,
       "why": "Урок вызывает скуку: *a boring lesson*."
      },
      {
       "t": "удивительная новость",
       "c": 1,
       "why": "Новость вызывает удивление: *surprising news*."
      },
      {
       "t": "захватывающая игра",
       "c": 1,
       "why": "Игра вызывает восторг: *an exciting game*."
      },
      {
       "t": "утомительный день",
       "c": 1,
       "why": "День вызывает усталость: *a tiring day*."
      }
     ],
     "retry": {
      "cols": [
       "*-ed*",
       "*-ing*"
      ],
      "why": "Чувство человека → -ed; каков предмет или событие → -ing.",
      "cards": [
       {
        "t": "ему интересно",
        "c": 0,
        "why": "Он чувствует интерес: *he's interested*."
       },
       {
        "t": "я в шоке",
        "c": 0,
        "why": "Я чувствую шок: *I'm shocked*."
       },
       {
        "t": "они напуганы",
        "c": 0,
        "why": "Они чувствуют страх: *they're frightened*."
       },
       {
        "t": "мы поражены",
        "c": 0,
        "why": "Мы чувствуем восхищение: *we're amazed*."
       },
       {
        "t": "интересная книга",
        "c": 1,
        "why": "Книга вызывает интерес: *an interesting book*."
       },
       {
        "t": "шокирующая новость",
        "c": 1,
        "why": "Новость вызывает шок: *shocking news*."
       },
       {
        "t": "страшный фильм",
        "c": 1,
        "why": "Фильм вызывает страх: *a frightening film*."
       },
       {
        "t": "потрясающий вид",
        "c": 1,
        "why": "Вид вызывает восторг: *an amazing view*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Образуй слово",
   "hint": "Человек *чувствует* → -ed. Что-то *вызывает* чувство → -ing. Впиши слово из скобок с -ed или -ing.",
   "items": [
    {
     "q": "Are you ___ in football? (interest)",
     "answers": [
      "interested"
     ],
     "why": "Вопрос о том, что *чувствуешь* ты: *interested in*.",
     "wrong": [
      {
       "a": [
        "interesting"
       ],
       "why": "*interesting* — «интересный» (о предмете). Ты сам чувствуешь интерес: *interested*."
      }
     ],
     "other": "Добавь -ed или -ing к interest.",
     "retry": {
      "q": "Ben isn't ___ in computer games. (interest)",
      "answers": [
       "interested"
      ],
      "why": "Речь о том, что *чувствует* Бен: *interested in*.",
      "wrong": [
       {
        "a": [
         "interesting"
        ],
        "why": "*interesting* — «интересный» (о предмете). Бен сам не чувствует интереса: *interested*."
       }
      ],
      "other": "Добавь -ed или -ing к interest."
     }
    },
    {
     "q": "That was a really ___ match! (excite)",
     "answers": [
      "exciting"
     ],
     "why": "Матч *вызывает* восторг — он захватывающий: *exciting*.",
     "wrong": [
      {
       "a": [
        "excited"
       ],
       "why": "*excited* — что чувствует человек. А матч — *exciting*."
      }
     ],
     "other": "Добавь -ed или -ing к excite (перед -ing буква e уходит).",
     "retry": {
      "q": "The trip to London was so ___! (excite)",
      "answers": [
       "exciting"
      ],
      "why": "Поездка *вызывает* восторг — она захватывающая: *exciting*.",
      "wrong": [
       {
        "a": [
         "excited"
        ],
        "why": "*excited* — что чувствует человек. А поездка — *exciting*."
       }
      ],
      "other": "Добавь -ed или -ing к excite (перед -ing буква e уходит)."
     }
    },
    {
     "q": "After the long walk, we were very ___. (tire)",
     "answers": [
      "tired"
     ],
     "why": "Мы *чувствуем* усталость: *tired*.",
     "wrong": [
      {
       "a": [
        "tiring"
       ],
       "why": "*tiring* — «утомительный» (о прогулке). А мы сами устали: *tired*."
      }
     ],
     "other": "Добавь -ed или -ing к tire (перед -ing буква e уходит).",
     "retry": {
      "q": "Mum was ___ after a long day at work. (tire)",
      "answers": [
       "tired"
      ],
      "why": "Мама *чувствует* усталость: *tired*.",
      "wrong": [
       {
        "a": [
         "tiring"
        ],
        "why": "*tiring* — «утомительный» (о дне). А мама сама устала: *tired*."
       }
      ],
      "other": "Добавь -ed или -ing к tire (перед -ing буква e уходит)."
     }
    },
    {
     "q": "The end of the film was ___. Nobody expected it! (surprise)",
     "answers": [
      "surprising"
     ],
     "why": "Конец фильма *вызывает* удивление: *surprising*.",
     "wrong": [
      {
       "a": [
        "surprised"
       ],
       "why": "*surprised* — что чувствует человек. А конец фильма — *surprising*."
      }
     ],
     "other": "Добавь -ed или -ing к surprise (перед -ing буква e уходит).",
     "retry": {
      "q": "The view from the top of the tower was ___! (amaze)",
      "answers": [
       "amazing"
      ],
      "why": "Вид *вызывает* восторг — он потрясающий: *amazing*.",
      "wrong": [
       {
        "a": [
         "amazed"
        ],
        "why": "*amazed* — что чувствует человек. А вид — *amazing*."
       }
      ],
      "other": "Добавь -ed или -ing к amaze (перед -ing буква e уходит)."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как прошёл день?",
   "hint": "Человек *чувствует* → -ed. Что-то *вызывает* чувство → -ing.",
   "items": [
    {
     "names": [
      "Max",
      "Lucy"
     ],
     "scene": "Люси вернулась с экскурсии в музей, Макс весь день сидел дома.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Lucy! How was the trip to the museum?"
      },
      {
       "who": 1,
       "t": "It was ___! I loved it.",
       "opts": [
        {
         "t": "amazing",
         "ok": true,
         "why": "Экскурсия *вызывает* восторг: *amazing*."
        },
        {
         "t": "amazed",
         "why": "*amazed* — что чувствует человек. А экскурсия — *amazing*."
        }
       ]
      },
      {
       "who": 1,
       "t": "There were dinosaurs and old cars. I was really ___ in everything.",
       "opts": [
        {
         "t": "interested",
         "ok": true,
         "why": "Люси *чувствует* интерес: *interested in*."
        },
        {
         "t": "interesting",
         "why": "*I was interesting* — «я была интересной». А Люси было интересно: *interested*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Lucky you! I stayed at home all day and I was so ___.",
       "opts": [
        {
         "t": "bored",
         "ok": true,
         "why": "Макс *чувствует* скуку: *bored*."
        },
        {
         "t": "boring",
         "why": "*I was boring* — «я был скучным (человеком)». А Максу было скучно: *bored*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And my little brother was really ___ — he took all my things!",
       "opts": [
        {
         "t": "annoying",
         "ok": true,
         "why": "Брат *вызывает* раздражение у других: *annoying*."
        },
        {
         "t": "annoyed",
         "why": "*annoyed* — брат сам раздражён. А он раздражает Макса: *annoying*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Poor you! Come with us next time."
      }
     ],
     "why": "amazing (экскурсия), interested (Люси), bored (Макс), annoying (брат раздражает других).",
     "retry": {
      "names": [
       "Anna",
       "Tom"
      ],
      "scene": "Том и Анна выходят из кинотеатра.",
      "lines": [
       {
        "who": 0,
        "t": "Did you like the film, Tom?"
       },
       {
        "who": 1,
        "t": "Not really. It was ___.",
        "opts": [
         {
          "t": "boring",
          "ok": true,
          "why": "Фильм *вызывает* скуку: *boring*."
         },
         {
          "t": "bored",
          "why": "*bored* — что чувствует человек. А фильм — *boring*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I was ___ after twenty minutes.",
        "opts": [
         {
          "t": "bored",
          "ok": true,
          "why": "Том *чувствует* скуку: *bored*."
         },
         {
          "t": "boring",
          "why": "*I was boring* — «я был скучным (человеком)». А Тому было скучно: *bored*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Really? I think the end was really ___!",
        "opts": [
         {
          "t": "exciting",
          "ok": true,
          "why": "Конец фильма *вызывает* восторг: *exciting*."
         },
         {
          "t": "excited",
          "why": "*excited* — что чувствует человек. А конец фильма — *exciting*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Maybe. But the music was ___ — it was too loud!",
        "opts": [
         {
          "t": "annoying",
          "ok": true,
          "why": "Музыка *вызывает* раздражение: *annoying*."
         },
         {
          "t": "annoyed",
          "why": "*annoyed* — что чувствует человек. А музыка — *annoying*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK, next time you choose the film!"
       }
      ],
      "why": "boring (фильм), bored (Том), exciting (конец фильма), annoying (музыка)."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини слово и перевод",
   "hint": "-ed — «мне …, я …» (чувство). -ing — «какой?» (что вызывает чувство).",
   "items": [
    {
     "pairs": [
      {
       "l": "bored",
       "r": "мне скучно",
       "why": "-ed — чувство человека."
      },
      {
       "l": "boring",
       "r": "скучный",
       "why": "-ing — что вызывает скуку."
      },
      {
       "l": "excited",
       "r": "я в восторге",
       "why": "-ed — чувство человека."
      },
      {
       "l": "exciting",
       "r": "захватывающий",
       "why": "-ing — что вызывает восторг."
      },
      {
       "l": "tired",
       "r": "я устал",
       "why": "-ed — чувство человека."
      },
      {
       "l": "tiring",
       "r": "утомительный",
       "why": "-ing — что вызывает усталость."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "interested",
        "r": "мне интересно",
        "why": "-ed — чувство человека."
       },
       {
        "l": "interesting",
        "r": "интересный",
        "why": "-ing — что вызывает интерес."
       },
       {
        "l": "frightened",
        "r": "мне страшно",
        "why": "-ed — чувство человека."
       },
       {
        "l": "frightening",
        "r": "страшный",
        "why": "-ing — что вызывает страх."
       },
       {
        "l": "amazed",
        "r": "я поражён",
        "why": "-ed — чувство человека."
       },
       {
        "l": "amazing",
        "r": "потрясающий",
        "why": "-ing — что вызывает восторг."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди чувства",
   "hint": "Ищи слова о людях: что чувствуем мы, я, сестра. Слова о костюмах, дне, поездке — это не чувства, а «какой?».",
   "items": [
    {
     "task": "Нажми на все слова, которые говорят, что *чувствует* человек.",
     "text": "We went to the carnival last Saturday. The costumes were amazing, and we were amazed. My little sister was frightened of the clowns. It was a tiring day, so we were tired in the evening.",
     "ok": [
      14,
      19,
      31
     ],
     "notes": {
      "10": "*amazing* — какие костюмы (вызывают восторг), а не чувство.",
      "26": "*tiring* — какой день (утомительный), а не чувство."
     },
     "why": "Чувства: amazed, frightened, tired (-ed). А amazing и tiring описывают костюмы и день.",
     "retry": {
      "task": "Нажми на все слова, которые говорят, что *чувствует* человек.",
      "text": "Our school trip to London was really exciting. We were excited all the way there. The guide was interesting, and we were interested in everything. The long walk was tiring, and I was tired.",
      "ok": [
       10,
       22,
       33
      ],
      "notes": {
       "7": "*exciting* — какая поездка, а не чувство.",
       "18": "*interesting* — какой экскурсовод, а не чувство.",
       "29": "*tiring* — какая прогулка, а не чувство."
      },
      "why": "Чувства: excited, interested, tired (-ed). А exciting, interesting, tiring описывают поездку, экскурсовода, прогулку."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Напиши всё предложение целиком.",
   "hint": "Описываешь предмет или событие → -ing. Говоришь о чувствах людей → -ed.",
   "items": [
    {
     "src": "We were excited about the match.",
     "task": "Опиши сам матч: The match was …",
     "answers": [
      "The match was exciting."
     ],
     "why": "Матч *вызывает* восторг: *exciting*.",
     "wrong": [
      {
       "a": [
        "The match was excited."
       ],
       "why": "Матч ничего не чувствует — он *exciting*."
      }
     ],
     "other": "The match was + слово на -ing.",
     "retry": {
      "src": "The children were interested in the story.",
      "task": "Опиши сам рассказ: The story was …",
      "answers": [
       "The story was interesting."
      ],
      "why": "Рассказ *вызывает* интерес: *interesting*.",
      "wrong": [
       {
        "a": [
         "The story was interested."
        ],
        "why": "Рассказ ничего не чувствует — он *interesting*."
       }
      ],
      "other": "The story was + слово на -ing."
     }
    },
    {
     "src": "The film was frightening.",
     "task": "Скажи, что чувствовали мы: We were …",
     "answers": [
      "We were frightened."
     ],
     "why": "Мы *чувствовали* страх: *frightened*.",
     "wrong": [
      {
       "a": [
        "We were frightening."
       ],
       "why": "*We were frightening* — «мы были страшными». Мы чувствовали страх: *frightened*."
      }
     ],
     "other": "We were + слово на -ed.",
     "retry": {
      "src": "The news was shocking.",
      "task": "Скажи, что чувствовали все: Everyone was …",
      "answers": [
       "Everyone was shocked."
      ],
      "why": "Все *чувствовали* шок: *shocked*.",
      "wrong": [
       {
        "a": [
         "Everyone was shocking."
        ],
        "why": "*Everyone was shocking* — «все были шокирующими». Все были в шоке: *shocked*."
       }
      ],
      "other": "Everyone was + слово на -ed."
     }
    },
    {
     "src": "The walk was tiring.",
     "task": "Скажи, что чувствовали мы: We were …",
     "answers": [
      "We were tired."
     ],
     "why": "Мы *чувствовали* усталость: *tired*.",
     "wrong": [
      {
       "a": [
        "We were tiring."
       ],
       "why": "*We were tiring* — «мы были утомительными». Мы устали: *tired*."
      }
     ],
     "other": "We were + слово на -ed.",
     "retry": {
      "src": "The trip was amazing.",
      "task": "Скажи, что чувствовали мы: We were …",
      "answers": [
       "We were amazed."
      ],
      "why": "Мы *чувствовали* восторг: *amazed*.",
      "wrong": [
       {
        "a": [
         "We were amazing."
        ],
        "why": "*We were amazing* — «мы были потрясающими». Мы были поражены: *amazed*."
       }
      ],
      "other": "We were + слово на -ed."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Человек *чувствует* → -ed. Что-то *вызывает* чувство → -ing.",
   "items": [
    {
     "q": "Правильно ли выбрано -ed или -ing?",
     "rows": [
      {
       "s": "I'm bored. Let's play a game!",
       "ok": true,
       "why": "Верно: мне скучно — *bored*.",
       "brief": "чувство → -ed."
      },
      {
       "s": "This book is very interested.",
       "ok": false,
       "why": "Книга вызывает интерес: *interesting*.",
       "brief": "нужно interesting."
      },
      {
       "s": "We were amazed at the costumes.",
       "ok": true,
       "why": "Верно: мы были поражены — *amazed*.",
       "brief": "чувство → -ed."
      },
      {
       "s": "The football match was excited.",
       "ok": false,
       "why": "Матч вызывает восторг: *exciting*.",
       "brief": "нужно exciting."
      },
      {
       "s": "My brother is annoying — he never stops talking!",
       "ok": true,
       "why": "Верно: брат раздражает других — *annoying*.",
       "brief": "вызывает → -ing."
      },
      {
       "s": "I'm boring in Maths. It's too easy.",
       "ok": false,
       "why": "«Мне скучно» — *I'm bored*. I'm boring — «я скучный».",
       "brief": "нужно bored."
      }
     ],
     "why": "Человек *чувствует* → -ed. Что-то *вызывает* чувство → -ing.",
     "retry": {
      "q": "Правильно ли выбрано -ed или -ing?",
      "rows": [
       {
        "s": "I'm tired after the race.",
        "ok": true,
        "why": "Верно: я устал — *tired*.",
        "brief": "чувство → -ed."
       },
       {
        "s": "The film was frightened.",
        "ok": false,
        "why": "Фильм вызывает страх: *frightening*.",
        "brief": "нужно frightening."
       },
       {
        "s": "Are you interested in art?",
        "ok": true,
        "why": "Верно: тебе интересно — *interested*.",
        "brief": "чувство → -ed."
       },
       {
        "s": "Her news was very surprised.",
        "ok": false,
        "why": "Новость вызывает удивление: *surprising*.",
        "brief": "нужно surprising."
       },
       {
        "s": "The view from the top is amazing!",
        "ok": true,
        "why": "Верно: вид вызывает восторг — *amazing*.",
        "brief": "вызывает → -ing."
       },
       {
        "s": "I'm exciting about my birthday.",
        "ok": false,
        "why": "Я в восторге — *I'm excited*.",
        "brief": "нужно excited."
       }
      ],
      "why": "Человек *чувствует* → -ed. Что-то *вызывает* чувство → -ing."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Одно слово лишнее. Человек *чувствует* → -ed. Что-то *вызывает* чувство → -ing.",
   "items": [
    {
     "ru": "Мне было скучно на уроке.",
     "words": [
      "I",
      "was",
      "bored",
      "in",
      "the",
      "lesson"
     ],
     "extra": [
      "boring"
     ],
     "answer": "I was bored in the lesson.",
     "why": "Мне скучно — это моё чувство: *bored*.",
     "wrong": [
      {
       "a": "I was in the lesson bored",
       "why": "*bored* ставим сразу после was: *I was bored in the lesson*."
      }
     ],
     "extraWhy": {
      "boring": "*I was boring* — «я был скучным». Мне было скучно — *bored*."
     },
     "other": "I was + чувство + in the lesson.",
     "retry": {
      "ru": "Мы были в восторге от поездки.",
      "words": [
       "we",
       "were",
       "excited",
       "about",
       "the",
       "trip"
      ],
      "extra": [
       "exciting"
      ],
      "answer": "We were excited about the trip.",
      "why": "Мы в восторге — это наше чувство: *excited*.",
      "wrong": [
       {
        "a": "we were about the trip excited",
        "why": "*excited* ставим сразу после were: *We were excited about the trip*."
       }
      ],
      "extraWhy": {
       "exciting": "*We were exciting* — «мы были захватывающими». Мы были в восторге — *excited*."
      },
      "other": "We were + чувство + about the trip."
     }
    },
    {
     "ru": "Это был потрясающий день!",
     "words": [
      "it",
      "was",
      "an",
      "amazing",
      "day"
     ],
     "extra": [
      "amazed"
     ],
     "answer": "It was an amazing day!",
     "why": "День вызывает восторг: *amazing*.",
     "wrong": [
      {
       "a": "it was an day amazing",
       "why": "Слово-признак стоит перед существительным: *an amazing day*."
      }
     ],
     "extraWhy": {
      "amazed": "*amazed* — что чувствует человек. А день — *amazing*."
     },
     "other": "It was an + какой + day.",
     "retry": {
      "ru": "Экскурсия была очень интересной.",
      "words": [
       "the",
       "trip",
       "was",
       "very",
       "interesting"
      ],
      "extra": [
       "interested"
      ],
      "answer": "The trip was very interesting.",
      "why": "Экскурсия вызывает интерес: *interesting*.",
      "wrong": [
       {
        "a": "the trip very was interesting",
        "why": "Сначала was, потом very: *was very interesting*."
       }
      ],
      "extraWhy": {
       "interested": "*interested* — что чувствует человек. А экскурсия — *interesting*."
      },
      "other": "The trip was very + какая."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "В каждом предложении одна ошибка. Человек *чувствует* → -ed. Что-то *вызывает* чувство → -ing.",
   "items": [
    {
     "s": "I'm really interesting in old cars.",
     "bad": 2,
     "fix": [
      "interested"
     ],
     "why": "Мне интересно — это моё чувство: *interested in*.",
     "wrong": [
      {
       "a": [
        "interest"
       ],
       "why": "Нужно слово-признак на -ed: *interested*."
      }
     ],
     "pick": {
      "0": "*I'm* — верно.",
      "1": "*really* — верно, «очень».",
      "4": "*old* — верно, это признак машин."
     },
     "retry": {
      "s": "Dad was very surprising when he saw the new car.",
      "bad": 3,
      "fix": [
       "surprised"
      ],
      "why": "Папа сам почувствовал удивление: *surprised*.",
      "wrong": [
       {
        "a": [
         "surprise"
        ],
        "why": "Нужно слово-признак на -ed: *surprised*."
       }
      ],
      "pick": {
       "1": "*was* — верно.",
       "8": "*new* — верно, это признак машины."
      }
     }
    },
    {
     "s": "The last episode of the show was really excited.",
     "bad": 8,
     "fix": [
      "exciting"
     ],
     "why": "Серия вызывает восторг: *exciting*.",
     "wrong": [
      {
       "a": [
        "excite"
       ],
       "why": "Нужно слово-признак на -ing: *exciting*."
      }
     ],
     "pick": {
      "1": "*last* — верно, «последняя».",
      "6": "*was* — верно."
     },
     "retry": {
      "s": "The journey home was very tired.",
      "bad": 5,
      "fix": [
       "tiring"
      ],
      "why": "Дорога *вызывает* усталость — она утомительная: *tiring*.",
      "wrong": [
       {
        "a": [
         "tire"
        ],
        "why": "Нужно слово-признак на -ing: *tiring*."
       }
      ],
      "pick": {
       "1": "*journey* — верно, «поездка, дорога».",
       "3": "*was* — верно."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Человек *чувствует* → -ed. Что-то *вызывает* чувство → -ing.",
   "items": [
    {
     "q": "Три фразы верные. Какая — с ошибкой?",
     "cards": [
      {
       "t": "I'm bored.",
       "why": "Верно: мне скучно. Подходит."
      },
      {
       "t": "a boring film",
       "why": "Верно: фильм вызывает скуку. Подходит."
      },
      {
       "t": "an amazed view",
       "ok": true,
       "why": "Ошибка: вид ничего не чувствует — *an amazing view*."
      },
      {
       "t": "We were excited.",
       "why": "Верно: мы были в восторге. Подходит."
      }
     ],
     "why": "Правильно: an amazing view.",
     "retry": {
      "q": "Три фразы верные. Какая — с ошибкой?",
      "cards": [
       {
        "t": "a tiring day",
        "why": "Верно: день вызывает усталость. Подходит."
       },
       {
        "t": "I'm interested.",
        "why": "Верно: мне интересно. Подходит."
       },
       {
        "t": "an interesting book",
        "why": "Верно: книга вызывает интерес. Подходит."
       },
       {
        "t": "a frightened film",
        "ok": true,
        "why": "Ошибка: фильм ничего не чувствует — *a frightening film*."
       }
      ],
      "why": "Правильно: a frightening film."
     }
    }
   ]
  }
 ]
};
