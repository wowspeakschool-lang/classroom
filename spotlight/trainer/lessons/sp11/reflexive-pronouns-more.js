/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-reflexive-pronouns-more",
 "grade": 11,
 "group": "10+",
 "module": "Module 4 · Danger!",
 "topic": "Reflexive pronouns",
 "title": "Enjoy yourself! She isn't herself. I got up",
 "memo": {
  "rule": "В русском «-ся» и «себя» встречаются часто, а в английском {b:‑self} нужен не всегда. Где он {r:не нужен}, а где {g:нужен} — в таблицах.",
  "tables": [
   {
    "title": "Без ‑self",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{r:Без ‑self}:\nwash, dress, shave, meet, relax, rest, get up, sit down, wake up, complain",
      "I {b:got up}, {b:washed} and {b:dressed}.\nЯ встал, умылся и оделся."
     ],
     [
      "{r:Без ‑self}:\nпосле слов места",
      "Look {b:behind you}!\nОглянись!\nSit {b:next to me}.\nСядь рядом со мной."
     ],
     [
      "{g:Но}: малыши и животные",
      "Kate is three, but she can dress {o:herself}.\nКейт три года, но она одевается сама."
     ]
    ]
   },
   {
    "title": "С ‑self",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "после be, feel, look, seem",
      "Helen {o:isn't herself} today.\nХелен сегодня сама не своя."
     ],
     [
      "после of, to, in, about…",
      "Take care {o:of yourself}!\nБереги себя!\nHe talks {o:to himself}.\nОн говорит сам с собой."
     ]
    ]
   },
   {
    "title": "Готовые фразы",
    "head": [
     "Фраза",
     "Перевод"
    ],
    "rows": [
     [
      "Enjoy {o:yourself}!",
      "Хорошо проведи время!"
     ],
     [
      "Help {o:yourself} (to cake)!",
      "Угощайся (тортом)!"
     ],
     [
      "Make {o:yourself} at home!",
      "Будь как дома!"
     ],
     [
      "Behave {o:yourself}!",
      "Веди себя хорошо!"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I woke myself up at seven.",
    "good": "I woke up at seven.",
    "why": "*wake up, get up, wash, dress* — без ‑self."
   },
   {
    "bad": "Look behind yourself!",
    "good": "Look behind you!",
    "why": "После слов места (behind, next to, near) ‑self не нужен."
   },
   {
    "bad": "Take care of you!",
    "good": "Take care of yourself!",
    "why": "После *of, to, in* о самом себе — ‑self."
   }
  ],
  "remember": "Каждый день: {r:got up, washed, dressed} — без ‑self. «Сам не свой», «береги себя», «угощайся» — {o:с ‑self}. Где? (behind, next to) — {r:без ‑self}.",
  "note": "Обращаемся к нескольким людям — ‑selves: Enjoy yourselves, kids! Make yourselves at home!",
  "examples": [
   {
    "en": "Helen doesn't seem herself lately.",
    "ru": "Хелен в последнее время сама не своя."
   },
   {
    "en": "I got up, had a shower and got dressed.",
    "ru": "Я встал, принял душ и оделся."
   },
   {
    "en": "Take care of yourself on the mountain!",
    "ru": "Береги себя в горах!"
   },
   {
    "en": "Come in and make yourself at home!",
    "ru": "Заходи и будь как дома!"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "С -self или без?",
   "hint": "Обычные дела (get up, wash, meet, relax) — без -self. Береги себя, угощайся, хорошо проведи время — с -self.",
   "items": [
    {
     "cols": [
      "С -self",
      "Без -self"
     ],
     "cards": [
      {
       "t": "Enjoy …!",
       "c": 0,
       "why": "Готовая фраза: Enjoy *yourself*!"
      },
      {
       "t": "Take care of …!",
       "c": 0,
       "why": "После of о самом себе: Take care of *yourself*!"
      },
      {
       "t": "Help … to some cake!",
       "c": 0,
       "why": "Готовая фраза: Help *yourself* to some cake!"
      },
      {
       "t": "get up",
       "c": 1,
       "why": "*get up* — без -self: I got up at seven."
      },
      {
       "t": "sit down",
       "c": 1,
       "why": "*sit down* — без -self: Please sit down."
      },
      {
       "t": "meet",
       "c": 1,
       "why": "*meet* — без -self: We met at the station."
      }
     ],
     "why": "Enjoy yourself, take care of yourself, help yourself — с -self. get up, sit down, meet — без.",
     "retry": {
      "cols": [
       "С -self",
       "Без -self"
      ],
      "cards": [
       {
        "t": "Make … at home!",
        "c": 0,
        "why": "Готовая фраза: Make *yourself* at home!"
       },
       {
        "t": "be proud of …",
        "c": 0,
        "why": "После of о самом себе: be proud of *yourself*."
       },
       {
        "t": "Behave …!",
        "c": 0,
        "why": "Готовая фраза: Behave *yourself*!"
       },
       {
        "t": "wake up",
        "c": 1,
        "why": "*wake up* — без -self: I woke up early."
       },
       {
        "t": "relax",
        "c": 1,
        "why": "*relax* — без -self: Just relax!"
       },
       {
        "t": "complain",
        "c": 1,
        "why": "*complain* — без -self: He always complains."
       }
      ],
      "why": "Make yourself at home, be proud of yourself, behave yourself — с -self. wake up, relax, complain — без."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужное слово",
   "hint": "Где? (behind, next to, near) — без -self. Обращаемся к одному — yourself, к нескольким — yourselves.",
   "items": [
    {
     "q": "Kate, don't move! There's a spider behind ___!",
     "opts": [
      {
       "t": "you",
       "ok": true,
       "why": "*behind* — слово места, после него без -self: behind you."
      },
      {
       "t": "yourself",
       "why": "После слов места (behind, next to) -self не нужен: behind *you*."
      },
      {
       "t": "your",
       "why": "*your* — «твой», после него нужно слово. Здесь просто «позади тебя» — behind *you*."
      }
     ],
     "retry": {
      "q": "Anna put her bag next to ___ on the bench.",
      "opts": [
       {
        "t": "her",
        "ok": true,
        "why": "*next to* — слово места: next to her."
       },
       {
        "t": "herself",
        "why": "После слов места -self не нужен: next to *her*."
       },
       {
        "t": "hers",
        "why": "*hers* — «её» без слова после (It's hers). Здесь «рядом с ней» — next to *her*."
       }
      ]
     }
    },
    {
     "q": "Come in, boys, and help ___ to some pizza!",
     "opts": [
      {
       "t": "yourselves",
       "ok": true,
       "why": "boys — их несколько: help *yourselves*."
      },
      {
       "t": "yourself",
       "why": "*yourself* — одному. Мальчиков несколько: *yourselves*."
      },
      {
       "t": "you",
       "why": "«Угощайтесь» — готовая фраза с -self: help *yourselves*."
      }
     ],
     "retry": {
      "q": "Have a great time at the party, Lucy. Enjoy ___!",
      "opts": [
       {
        "t": "yourself",
        "ok": true,
        "why": "Люси одна: Enjoy *yourself*!"
       },
       {
        "t": "yourselves",
        "why": "*yourselves* — нескольким. Люси одна: *yourself*."
       },
       {
        "t": "you",
        "why": "«Хорошо проведи время» — готовая фраза с -self: Enjoy *yourself*!"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово на -self / -selves",
   "hint": "После of, to, in о самом себе — -self: take care of yourself, talk to himself.",
   "items": [
    {
     "q": "Grandma, it's very cold outside. Take care of ___!",
     "answers": [
      "yourself"
     ],
     "why": "Бабушка одна: take care of *yourself*.",
     "wrong": [
      {
       "a": [
        "you"
       ],
       "why": "О самом себе после of — *yourself*: take care of yourself."
      },
      {
       "a": [
        "yourselves"
       ],
       "why": "Бабушка одна: *yourself*."
      }
     ],
     "other": "Одно слово на -self.",
     "retry": {
      "q": "He often talks to ___ when he's nervous.",
      "answers": [
       "himself"
      ],
      "why": "he → *himself*: talks to himself.",
      "wrong": [
       {
        "a": [
         "him"
        ],
        "why": "*him* — другой человек. Говорит сам с собой — *himself*."
       },
       {
        "a": [
         "hisself"
        ],
        "why": "Слова hisself нет — только *himself*."
       }
      ],
      "other": "Одно слово на -self."
     }
    },
    {
     "q": "After the race, the kids were very proud of ___.",
     "answers": [
      "themselves"
     ],
     "why": "kids — они: proud of *themselves*.",
     "wrong": [
      {
       "a": [
        "them"
       ],
       "why": "*them* — другие. Гордились собой — *themselves*."
      },
      {
       "a": [
        "theirselves"
       ],
       "why": "Слова theirselves нет — только *themselves*."
      }
     ],
     "other": "Одно слово на -selves.",
     "retry": {
      "q": "Believe in ___, girls — you can win!",
      "answers": [
       "yourselves"
      ],
      "why": "girls — их несколько: believe in *yourselves*.",
      "wrong": [
       {
        "a": [
         "yourself"
        ],
        "why": "Девочек несколько: *yourselves*."
       },
       {
        "a": [
         "you"
        ],
        "why": "«Верьте в себя» — о самих себе: *yourselves*."
       }
      ],
      "other": "Одно слово на -selves."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В гостях",
   "hint": "Make yourself at home, Help yourself — с -self. got up, woke up — без. «Сама не своя» — isn't herself.",
   "items": [
    {
     "names": [
      "Mrs Brown",
      "Ben"
     ],
     "scene": "Бен пришёл в гости к соседке миссис Браун.",
     "lines": [
      {
       "who": 0,
       "t": "Hello, Ben! Come in and make ___ at home.",
       "opts": [
        {
         "t": "yourself",
         "ok": true,
         "why": "Готовая фраза: Make *yourself* at home!"
        },
        {
         "t": "you",
         "why": "«Будь как дома» — Make *yourself* at home."
        },
        {
         "t": "yourselves",
         "why": "Бен один: *yourself*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Thank you, Mrs Brown."
      },
      {
       "who": 0,
       "t": "Help ___ to some biscuits.",
       "opts": [
        {
         "t": "yourself",
         "ok": true,
         "why": "«Угощайся» — Help *yourself*."
        },
        {
         "t": "you",
         "why": "«Угощайся» — готовая фраза с -self: Help *yourself*."
        },
        {
         "t": "yourselves",
         "why": "Бен один: *yourself*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Thanks. Is Helen OK? She ___ today.",
       "opts": [
        {
         "t": "isn't herself",
         "ok": true,
         "why": "«Сама не своя» — she *isn't herself*."
        },
        {
         "t": "isn't her",
         "why": "После be о самом человеке — -self: she isn't *herself*."
        },
        {
         "t": "doesn't herself",
         "why": "Нужен глагол be: she *isn't* herself."
        }
       ]
      },
      {
       "who": 0,
       "t": "She's just tired. She ___ at five this morning.",
       "opts": [
        {
         "t": "got up",
         "ok": true,
         "why": "*get up* — без -self: she got up at five."
        },
        {
         "t": "got herself up",
         "why": "*get up* — без -self: she *got up*."
        }
       ]
      }
     ],
     "why": "make yourself at home, help yourself — с -self; isn't herself — «сама не своя»; got up — без -self.",
     "retry": {
      "names": [
       "Mum",
       "Sam"
      ],
      "scene": "Сэм собирается на школьную экскурсию.",
      "lines": [
       {
        "who": 0,
        "t": "Are you ready, Sam? Have you ___?",
        "opts": [
         {
          "t": "washed and dressed",
          "ok": true,
          "why": "*wash, dress* — без -self."
         },
         {
          "t": "washed yourself and dressed yourself",
          "why": "*wash, dress* о взрослом мальчике — без -self: washed and dressed."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, Mum. I ___ at six!",
        "opts": [
         {
          "t": "woke up",
          "ok": true,
          "why": "*wake up* — без -self."
         },
         {
          "t": "woke myself up",
          "why": "*wake up* — без -self: I *woke up* at six."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good. And behave ___ on the trip!",
        "opts": [
         {
          "t": "yourself",
          "ok": true,
          "why": "Готовая фраза: Behave *yourself*!"
         },
         {
          "t": "you",
          "why": "«Веди себя хорошо» — Behave *yourself*!"
         },
         {
          "t": "yourselves",
          "why": "Мама говорит одному Сэму: *yourself*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Of course. And I'll enjoy ___ too!",
        "opts": [
         {
          "t": "myself",
          "ok": true,
          "why": "I → enjoy *myself*."
         },
         {
          "t": "me",
          "why": "Хорошо проведу время сам — *myself*."
         }
        ]
       }
      ],
      "why": "washed and dressed, woke up — без -self; behave yourself, enjoy myself — с -self."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди лишние -self",
   "hint": "wash, dress, shave, get up, sit down, relax — без -self. Готовые фразы (Enjoy yourself, Help yourself) и «сам не свой» — с -self.",
   "items": [
    {
     "task": "Нажми на все слова -self / -selves, которые здесь лишние.",
     "text": "On Saturday I washed myself and dressed myself quickly. Mum said, 'Help yourself to pancakes!' Then I met my friends in the park. We relaxed ourselves in the sun and really enjoyed ourselves!",
     "ok": [
      4,
      7,
      25
     ],
     "notes": {
      "12": "Help yourself — готовая фраза, -self тут нужен.",
      "32": "enjoyed ourselves — правильно: «хорошо провели время»."
     },
     "why": "Лишние: washed, dressed, relaxed — без -self. Help yourself и enjoyed ourselves — правильно.",
     "retry": {
      "task": "Нажми на все слова -self / -selves, которые здесь лишние.",
      "text": "Grandad woke himself up at six. 'Make yourself at home,' he said to me. Then he shaved himself and dressed himself. He looked happy. He was himself again!",
      "ok": [
       2,
       17,
       20
      ],
      "notes": {
       "7": "Make yourself at home — готовая фраза, -self тут нужен.",
       "26": "was himself again — «снова стал самим собой», после be -self нужен."
      },
      "why": "Лишние: woke up, shaved, dressed — без -self. Make yourself at home и was himself — правильно."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Готовые фразы",
   "hint": "Enjoy yourself — веселись, Help yourself — угощайся, Make yourself at home — будь как дома, Behave yourself — веди себя хорошо.",
   "items": [
    {
     "pairs": [
      {
       "l": "Enjoy yourself!",
       "r": "Хорошо проведи время!",
       "why": "*Enjoy yourself!* — «Повеселись, хорошо проведи время!»"
      },
      {
       "l": "Help yourself!",
       "r": "Угощайся!",
       "why": "*Help yourself!* — «Угощайся, бери сам!»"
      },
      {
       "l": "Make yourself at home!",
       "r": "Будь как дома!",
       "why": "*Make yourself at home!* — «Будь как дома!»"
      },
      {
       "l": "Behave yourself!",
       "r": "Веди себя хорошо!",
       "why": "*Behave yourself!* — «Веди себя хорошо!»"
      },
      {
       "l": "Take care of yourself!",
       "r": "Береги себя!",
       "why": "*Take care of yourself!* — «Береги себя!»"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Your friend is going to a party.",
        "r": "Enjoy yourself!",
        "why": "Друг идёт на праздник — пожелаем: *Enjoy yourself!*"
       },
       {
        "l": "A guest comes into your house.",
        "r": "Make yourself at home!",
        "why": "Гость пришёл — *Make yourself at home!*"
       },
       {
        "l": "There's cake on the table for your guest.",
        "r": "Help yourself!",
        "why": "Угощаем гостя — *Help yourself!*"
       },
       {
        "l": "Your little brother is going on a school trip.",
        "r": "Behave yourself!",
        "why": "Младшему брату — *Behave yourself!*"
       },
       {
        "l": "Your grandma has got a bad cold.",
        "r": "Take care of yourself!",
        "why": "Бабушка болеет — *Take care of yourself!*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "«Сам не свой» — be + -self. «Угощайся» — Help yourself to… Несколько человек — -selves.",
   "items": [
    {
     "src": "Helen is acting strangely today. She's not her usual self.",
     "task": "Скажи короче: She isn't … today.",
     "answers": [
      "She isn't herself today.",
      "She is not herself today."
     ],
     "why": "«Сама не своя» — She *isn't herself* today.",
     "wrong": [
      {
       "a": [
        "She isn't her today."
       ],
       "why": "После be о самом человеке — -self: She isn't *herself*."
      },
      {
       "a": [
        "She doesn't herself today."
       ],
       "why": "Нужен глагол be: She *isn't* herself."
      }
     ],
     "other": "She isn't … today.",
     "retry": {
      "src": "Tom is acting strangely today. He's not his usual self.",
      "task": "Скажи короче: He isn't … today.",
      "answers": [
       "He isn't himself today.",
       "He is not himself today."
      ],
      "why": "«Сам не свой» — He *isn't himself* today.",
      "wrong": [
       {
        "a": [
         "He isn't him today."
        ],
        "why": "После be о самом человеке — -self: He isn't *himself*."
       },
       {
        "a": [
         "He isn't hisself today."
        ],
        "why": "Слова hisself нет — только *himself*."
       }
      ],
      "other": "He isn't … today."
     }
    },
    {
     "src": "Please, take some cake!",
     "task": "Скажи с Help … to some cake! (гость один)",
     "answers": [
      "Help yourself to some cake!",
      "Please help yourself to some cake!",
      "Help yourself to some cake, please!"
     ],
     "why": "«Угощайся тортом» — Help *yourself* to some cake!",
     "wrong": [
      {
       "a": [
        "Help you to some cake!"
       ],
       "why": "«Угощайся» — готовая фраза с -self: Help *yourself*."
      },
      {
       "a": [
        "Help yourselves to some cake!"
       ],
       "why": "Гость один: *yourself*."
      }
     ],
     "other": "Help yourself to …",
     "retry": {
      "src": "Kids, have fun at the party!",
      "task": "Скажи с Enjoy … at the party! (детей несколько)",
      "answers": [
       "Enjoy yourselves at the party!",
       "Kids, enjoy yourselves at the party!",
       "Enjoy yourselves at the party, kids!"
      ],
      "why": "Детей несколько: Enjoy *yourselves*!",
      "wrong": [
       {
        "a": [
         "Enjoy yourself at the party!"
        ],
        "why": "Детей несколько: *yourselves*."
       },
       {
        "a": [
         "Enjoy you at the party!"
        ],
        "why": "«Хорошо проведите время» — Enjoy *yourselves*."
       }
      ],
      "other": "Enjoy yourselves …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Нажми на неверное слово и впиши правильное. Где? (behind, next to) — без -self. be, feel, seem о себе — с -self.",
   "items": [
    {
     "s": "Look behind yourself — there's a bear!",
     "bad": 2,
     "fix": [
      "you"
     ],
     "why": "*behind* — слово места: behind *you*.",
     "wrong": [
      {
       "a": [
        "yourselves"
       ],
       "why": "После слов места -self не нужен вообще: behind *you*."
      }
     ],
     "pick": {
      "1": "*behind* на месте. Ошибка в слове после него."
     },
     "retry": {
      "s": "Sit next to myself, Anna!",
      "bad": 3,
      "fix": [
       "me"
      ],
      "why": "*next to* — слово места: next to *me*.",
      "wrong": [
       {
        "a": [
         "mine"
        ],
        "why": "*mine* — «мой». «Рядом со мной» — next to *me*."
       }
      ],
      "pick": {
       "0": "*Sit* на месте. Ошибка после next to."
      }
     }
    },
    {
     "s": "I'm sorry, I don't feel me today.",
     "bad": 5,
     "fix": [
      "myself"
     ],
     "why": "«Мне не по себе» — I don't feel *myself*.",
     "wrong": [
      {
       "a": [
        "mine"
       ],
       "why": "*mine* — «мой». О себе после feel — *myself*."
      }
     ],
     "pick": {
      "4": "*feel* на месте. Ошибка в слове после него."
     },
     "retry": {
      "s": "Helen doesn't seem her lately.",
      "bad": 3,
      "fix": [
       "herself"
      ],
      "why": "«Сама не своя» — doesn't seem *herself*.",
      "wrong": [
       {
        "a": [
         "hers"
        ],
        "why": "*hers* — «её». О самой себе после seem — *herself*."
       }
      ],
      "pick": {
       "2": "*seem* на месте. Ошибка в слове после него."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Где -self не нужен?",
   "hint": "С -self: готовые фразы, take care of, be proud of, isn't herself. Без -self: behind, next to, meet, get up.",
   "items": [
    {
     "q": "Найди фразу, в которой -self не нужен.",
     "cards": [
      {
       "t": "Take care of …!",
       "why": "Нужен: Take care of *yourself*!"
      },
      {
       "t": "Enjoy …!",
       "why": "Нужен: Enjoy *yourself*!"
      },
      {
       "t": "Look behind …!",
       "why": "Лишнее: после behind -self не нужен — Look behind *you*!",
       "ok": true
      },
      {
       "t": "Make … at home!",
       "why": "Нужен: Make *yourself* at home!"
      },
      {
       "t": "Help … to some cake!",
       "why": "Нужен: Help *yourself* to some cake!"
      }
     ],
     "why": "Лишнее — Look behind you: после слов места -self не нужен.",
     "retry": {
      "q": "Найди фразу, в которой -self не нужен.",
      "cards": [
       {
        "t": "She isn't … today.",
        "why": "Нужен: She isn't *herself* today."
       },
       {
        "t": "Be proud of …!",
        "why": "Нужен: Be proud of *yourself*!"
       },
       {
        "t": "We met … at school.",
        "why": "Лишнее: *meet* — без -self: We met at school.",
        "ok": true
       },
       {
        "t": "Behave …!",
        "why": "Нужен: Behave *yourself*!"
       },
       {
        "t": "He talks to …",
        "why": "Нужен: He talks to *himself*."
       }
      ],
      "why": "Лишнее — We met at school: meet без -self."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Каждый день (get up, wash, dress, relax) — без -self. Малыши и животные — с -self. Где? — без -self.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "I usually get up at seven and get dressed.",
       "ok": true,
       "why": "Верно: get up, get dressed — без -self.",
       "brief": "Да: без -self."
      },
      {
       "s": "We relaxed ourselves on the beach.",
       "ok": false,
       "why": "*relax* — без -self: We relaxed on the beach.",
       "brief": "Нужно: We relaxed."
      },
      {
       "s": "My baby brother can't dress himself yet.",
       "ok": true,
       "why": "Верно: о малышах с dress -self нужен.",
       "brief": "Да: малыш — himself."
      },
      {
       "s": "Look behind yourself!",
       "ok": false,
       "why": "После behind -self не нужен: Look behind *you*!",
       "brief": "Нужно: behind you."
      },
      {
       "s": "Take care of yourself!",
       "ok": true,
       "why": "Верно: после of о себе — yourself.",
       "brief": "Да: of yourself."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "get up, relax — без -self; малыш — dress himself; behind you; take care of yourself.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "The cat is washing itself.",
        "ok": true,
        "why": "Верно: о животных с wash -self нужен.",
        "brief": "Да: кот — itself."
       },
       {
        "s": "He complained himself about the noise.",
        "ok": false,
        "why": "*complain* — без -self: He complained about the noise.",
        "brief": "Нужно: He complained."
       },
       {
        "s": "She put the box next to her.",
        "ok": true,
        "why": "Верно: next to — слово места, без -self.",
        "brief": "Да: next to her."
       },
       {
        "s": "I met myself with Kate after school.",
        "ok": false,
        "why": "*meet* — без -self: I met Kate after school.",
        "brief": "Нужно: I met Kate."
       },
       {
        "s": "Make yourselves at home, everyone!",
        "ok": true,
        "why": "Верно: обращаемся ко всем — yourselves.",
        "brief": "Да: yourselves."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "кот — itself; complain, meet — без -self; next to her; Make yourselves at home."
     }
    }
   ]
  }
 ]
};
