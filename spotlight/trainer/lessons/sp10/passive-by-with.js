/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-passive-by-with",
 "grade": 10,
 "group": "10+",
 "module": "Module 7 · Let's have fun",
 "topic": "Passive Voice",
 "title": "Passive: by or with? Who was it written by?",
 "memo": {
  "rule": "В пассиве *кто* сделал — после *by*. *Чем* сделал (инструмент, материал) — после *with*. А если сделал «кто-то», «люди», «они» — исполнителя просто не называем.",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "Кто сделал",
     "{b:by} + кто",
     "The cake was made {b:by} my gran.\nТорт испекла бабушка."
    ],
    [
     "Чем сделал",
     "{g:with} + чем",
     "The cake was decorated {g:with} cream.\nТорт украсили кремом."
    ],
    [
     "Кто-то, люди, они",
     "не называем",
     "My bike {r:was stolen}.\nМой велосипед украли."
    ]
   ]
  },
  "tables": [
   {
    "title": "Вопрос «кем?»: by не теряем",
    "head": [
     "Вопрос",
     "Перевод"
    ],
    "rows": [
     [
      "{p:Who} was the book written {b:by}?",
      "Кем написана книга?"
     ],
     [
      "{b:By} {p:whom} was the book written?",
      "Кем написана книга?\n(официально)"
     ],
     [
      "{p:Which} team was the cup won {b:by}?",
      "Какая команда выиграла кубок?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "The picture was painted with Picasso.",
    "good": "The picture was painted by Picasso.",
    "why": "Пикассо — человек, *кто* сделал: *by*."
   },
   {
    "bad": "The door was opened by a key.",
    "good": "The door was opened with a key.",
    "why": "Ключ — предмет, *чем* открыли: *with*."
   },
   {
    "bad": "Who was the film directed?",
    "good": "Who was the film directed by?",
    "why": "В вопросе с who *by* остаётся в конце."
   }
  ],
  "remember": "*by someone, by people, by them* не говорят: просто My phone {r:was stolen}. *by* оставляем, только если важно, кто *именно*: by Picasso, by my gran.",
  "note": "После by — whom, а не who: *By whom* was it written? В разговоре чаще говорят *Who* was it written *by*?",
  "examples": [
   {
    "en": "Guernica was painted by Picasso.",
    "ru": "«Гернику» написал Пикассо."
   },
   {
    "en": "The stage was decorated with flowers.",
    "ru": "Сцену украсили цветами."
   },
   {
    "en": "Who was the song written by?",
    "ru": "Кто написал эту песню?"
   },
   {
    "en": "Tickets are sold at the gate.",
    "ru": "Билеты продают у входа."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "by или with?",
   "say": "Выбери, что подходит.",
   "hint": "Человек (или кто-то живой), *кто* сделал, — *by*. Предмет, *чем* сделали, — *with*. Кто-то, люди, они — не называем.",
   "items": [
    {
     "q": "The Sunflowers were painted ___ Vincent van Gogh.",
     "opts": [
      {
       "t": "by",
       "ok": true,
       "why": "Ван Гог — человек, *кто* написал картину: *by*."
      },
      {
       "t": "with",
       "why": "*with* — чем сделали (кисть, краски). Художник — кто сделал: *by*."
      },
      {
       "t": "from",
       "why": "Исполнителя в пассиве называют после *by*, не from."
      }
     ],
     "retry": {
      "q": "The Harry Potter books were written ___ J. K. Rowling.",
      "opts": [
       {
        "t": "by",
        "ok": true,
        "why": "Роулинг — человек, *кто* написал книги: *by*."
       },
       {
        "t": "with",
        "why": "*with* — чем сделали (ручка, карандаш). Автор — кто сделал: *by*."
       },
       {
        "t": "of",
        "why": "Исполнителя в пассиве называют после *by*, не of."
       }
      ]
     }
    },
    {
     "q": "The theatre posters were painted ___ a big brush.",
     "opts": [
      {
       "t": "with",
       "ok": true,
       "why": "Кисть — предмет, *чем* рисовали: *with*."
      },
      {
       "t": "by",
       "why": "*by* — кто сделал (человек). Кисть — инструмент: *with*."
      },
      {
       "t": "from",
       "why": "Инструмент называют после *with*: with a big brush."
      }
     ],
     "retry": {
      "q": "The red ribbon was cut ___ a pair of scissors.",
      "opts": [
       {
        "t": "with",
        "ok": true,
        "why": "Ножницы — предмет, *чем* разрезали: *with*."
       },
       {
        "t": "by",
        "why": "*by* — кто сделал (человек). Ножницы — инструмент: *with*."
       },
       {
        "t": "of",
        "why": "Инструмент называют после *with*: with a pair of scissors."
       }
      ]
     }
    },
    {
     "q": "Какое предложение звучит естественно?",
     "opts": [
      {
       "t": "My wallet was stolen at the funfair.",
       "ok": true,
       "why": "Кто украл — неизвестно, поэтому исполнителя не называем."
      },
      {
       "t": "My wallet was stolen by someone at the funfair.",
       "why": "*by someone* не говорят: и так ясно, что украл кто-то. Просто: was stolen."
      },
      {
       "t": "My wallet was stolen by them at the funfair.",
       "why": "*by them* не говорят, когда «они» — неизвестно кто. Просто: was stolen."
      }
     ],
     "retry": {
      "q": "Какое предложение звучит естественно?",
      "opts": [
       {
        "t": "English is spoken in many countries.",
        "ok": true,
        "why": "Говорят люди — это и так понятно, исполнителя не называем."
       },
       {
        "t": "English is spoken by people in many countries.",
        "why": "*by people* не говорят: и так ясно, что говорят люди. Просто: is spoken."
       },
       {
        "t": "English is spoken by them in many countries.",
        "why": "*by them* не говорят, когда «они» — люди вообще. Просто: is spoken."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Кто или чем?",
   "say": "Какое слово нужно в пропуске? Разложи по столбикам.",
   "hint": "Спроси себя: это *кто* сделал (человек, команда, полиция)? — by. Это *чем* сделали (нож, ключ, краска, цветы)? — with.",
   "items": [
    {
     "cols": [
      "by — кто сделал",
      "with — чем сделали"
     ],
     "why": "by + исполнитель (кто); with + инструмент или материал (чем).",
     "cards": [
      {
       "t": "The cake was made … my grandma.",
       "c": 0,
       "why": "Бабушка — *кто* испёк: by."
      },
      {
       "t": "The cake was decorated … chocolate.",
       "c": 1,
       "why": "Шоколад — *чем* украсили: with."
      },
      {
       "t": "The song was written … a teenager.",
       "c": 0,
       "why": "Подросток — *кто* написал: by."
      },
      {
       "t": "The letter was written … a pencil.",
       "c": 1,
       "why": "Карандаш — *чем* написали: with."
      },
      {
       "t": "The match was won … the home team.",
       "c": 0,
       "why": "Команда — *кто* выиграл: by."
      },
      {
       "t": "The hall was filled … balloons.",
       "c": 1,
       "why": "Шарики — *чем* заполнили: with."
      }
     ],
     "retry": {
      "cols": [
       "by — кто сделал",
       "with — чем сделали"
      ],
      "why": "by + исполнитель (кто); with + инструмент или материал (чем).",
      "cards": [
       {
        "t": "The film was directed … Steven Spielberg.",
        "c": 0,
        "why": "Спилберг — *кто* снял: by."
       },
       {
        "t": "The bread was cut … a sharp knife.",
        "c": 1,
        "why": "Нож — *чем* резали: with."
       },
       {
        "t": "The new stadium was opened … the mayor.",
        "c": 0,
        "why": "Мэр — *кто* открыл: by."
       },
       {
        "t": "The stage was covered … red paint.",
        "c": 1,
        "why": "Краска — *чем* покрыли: with."
       },
       {
        "t": "The thief was caught … the police.",
        "c": 0,
        "why": "Полиция — *кто* поймал: by."
       },
       {
        "t": "The door was opened … a key.",
        "c": 1,
        "why": "Ключ — *чем* открыли: with."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово",
   "say": "Впиши одно слово: by, with или whom.",
   "hint": "В вопросе с who / which *by* стоит в конце. После by — *whom*. Инструмент — *with*.",
   "items": [
    {
     "q": "Who was this song written ___?",
     "answers": [
      "by"
     ],
     "why": "Спрашиваем, *кто* написал: в вопросе с who *by* стоит в конце.",
     "wrong": [
      {
       "a": [
        "with"
       ],
       "why": "*with* — чем сделали. Спрашиваем, кто: *by*."
      },
      {
       "a": [
        "from",
        "of"
       ],
       "why": "Исполнителя называют с *by*: Who was it written by?"
      }
     ],
     "other": "Нужно: by.",
     "retry": {
      "q": "Which director was the first Harry Potter film made ___?",
      "answers": [
       "by"
      ],
      "why": "Спрашиваем, *какой режиссёр* снял: в вопросе с which *by* стоит в конце.",
      "wrong": [
       {
        "a": [
         "with"
        ],
        "why": "*with* — чем сделали. Спрашиваем, кто: *by*."
       },
       {
        "a": [
         "from",
         "of"
        ],
        "why": "Исполнителя называют с *by*: Which director was it made by?"
       }
      ],
      "other": "Нужно: by."
     }
    },
    {
     "q": "By ___ was the castle built?",
     "answers": [
      "whom"
     ],
     "why": "После by — *whom*: By whom was it built?",
     "wrong": [
      {
       "a": [
        "who"
       ],
       "why": "Сразу после предлога by говорят *whom*: By whom…?"
      },
      {
       "a": [
        "which",
        "what"
       ],
       "why": "Спрашиваем о человеке после by — *whom*."
      }
     ],
     "other": "Нужно: whom.",
     "retry": {
      "q": "By ___ was the prize presented?",
      "answers": [
       "whom"
      ],
      "why": "После by — *whom*: By whom was it presented?",
      "wrong": [
       {
        "a": [
         "who"
        ],
        "why": "Сразу после предлога by говорят *whom*: By whom…?"
       },
       {
        "a": [
         "which",
         "what"
        ],
        "why": "Спрашиваем о человеке после by — *whom*."
       }
      ],
      "other": "Нужно: whom."
     }
    },
    {
     "q": "The walls of the old theatre were decorated ___ gold.",
     "answers": [
      "with"
     ],
     "why": "Золото — материал, *чем* украсили: *with*.",
     "wrong": [
      {
       "a": [
        "by"
       ],
       "why": "*by* — кто сделал. Золото — материал: *with*."
      }
     ],
     "other": "Нужно: with.",
     "retry": {
      "q": "After the match, the streets were filled ___ happy fans.",
      "answers": [
       "with"
      ],
      "why": "Болельщики здесь — *чем* заполнены улицы: *with*.",
      "wrong": [
       {
        "a": [
         "by"
        ],
        "why": "Болельщики ничего не делали с улицами — улицы были *заполнены* ими: *with*."
       }
      ],
      "other": "Нужно: with."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В галерее",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Кто — *by*, чем — *with*. В вопросе с who by — в конце. «Кто-то» не называем.",
   "items": [
    {
     "names": [
      "Kate",
      "Josh"
     ],
     "scene": "Кейт и Джош на выставке в городской галерее.",
     "lines": [
      {
       "who": 0,
       "t": "Look at this painting! Who was it painted ___?",
       "opts": [
        {
         "t": "by",
         "ok": true,
         "why": "Спрашиваем, *кто* написал: Who was it painted *by*?"
        },
        {
         "t": "with",
         "why": "*with* — чем. Кейт спрашивает, кто художник: *by*."
        },
        {
         "t": "from",
         "why": "Исполнителя называют с *by*: Who was it painted by?"
        }
       ]
      },
      {
       "who": 1,
       "t": "It was painted ___ a young artist from our town.",
       "opts": [
        {
         "t": "by",
         "ok": true,
         "why": "Художник — *кто* написал: *by*."
        },
        {
         "t": "with",
         "why": "*with* — чем. Художник — человек: *by*."
        },
        {
         "t": "of",
         "why": "Исполнителя называют с *by*."
        }
       ]
      },
      {
       "who": 0,
       "t": "The paint looks so thick! What was it painted ___?",
       "opts": [
        {
         "t": "with",
         "ok": true,
         "why": "Спрашиваем, *чем* рисовали: What was it painted *with*?"
        },
        {
         "t": "by",
         "why": "*by* — кто. Кейт спрашивает про инструмент: *with*."
        },
        {
         "t": "from",
         "why": "Инструмент называют с *with*."
        }
       ]
      },
      {
       "who": 1,
       "t": "With a knife, not a brush! Oh, look at that sign: \"The frame ___ last night.\"",
       "opts": [
        {
         "t": "was damaged",
         "ok": true,
         "why": "Кто повредил — неизвестно, поэтому исполнителя не называем."
        },
        {
         "t": "was damaged by someone",
         "why": "*by someone* не говорят: и так ясно, что кто-то. Просто: was damaged."
        },
        {
         "t": "was damaged by them",
         "why": "*by them* не говорят, когда неизвестно кто. Просто: was damaged."
        }
       ]
      }
     ],
     "why": "by — кто сделал; with — чем; в вопросе by и with стоят в конце; «кто-то» не называем.",
     "retry": {
      "names": [
       "Ben",
       "Mia"
      ],
      "scene": "Бен и Мия пришли в театр на спектакль.",
      "lines": [
       {
        "who": 0,
        "t": "Who was this play written ___?",
        "opts": [
         {
          "t": "by",
          "ok": true,
          "why": "Спрашиваем, *кто* написал: Who was it written *by*?"
         },
         {
          "t": "with",
          "why": "*with* — чем. Бен спрашивает, кто автор: *by*."
         },
         {
          "t": "from",
          "why": "Исполнителя называют с *by*."
         }
        ]
       },
       {
        "who": 1,
        "t": "It was written ___ Oscar Wilde.",
        "opts": [
         {
          "t": "by",
          "ok": true,
          "why": "Уайльд — *кто* написал: *by*."
         },
         {
          "t": "with",
          "why": "*with* — чем. Писатель — человек: *by*."
         },
         {
          "t": "of",
          "why": "Исполнителя называют с *by*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Look at the stage! It's decorated ___ hundreds of flowers.",
        "opts": [
         {
          "t": "with",
          "ok": true,
          "why": "Цветы — *чем* украсили сцену: *with*."
         },
         {
          "t": "by",
          "why": "*by* — кто. Цветы — материал: *with*."
         },
         {
          "t": "of",
          "why": "Чем украсили — *with*: decorated with flowers."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, and I heard that all the flowers ___ this morning.",
        "opts": [
         {
          "t": "were delivered",
          "ok": true,
          "why": "Кто привёз — неважно, поэтому исполнителя не называем."
         },
         {
          "t": "were delivered by people",
          "why": "*by people* не говорят: и так ясно, что люди. Просто: were delivered."
         },
         {
          "t": "were delivered by someone",
          "why": "*by someone* не говорят. Просто: were delivered."
         }
        ]
       }
      ],
      "why": "by — кто сделал; with — чем; в вопросе by — в конце; «кто-то, люди» не называем."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Active → Passive",
   "say": "Перепиши в пассиве.",
   "hint": "someone, people, they — в пассиве не называем. В вопросе Who…? → Who was … + V3 + *by*?",
   "items": [
    {
     "src": "Someone stole my bike yesterday.",
     "task": "Начни с *My bike*.",
     "answers": [
      "My bike was stolen yesterday."
     ],
     "why": "Someone — неизвестно кто, не называем: My bike *was stolen* yesterday.",
     "wrong": [
      {
       "a": [
        "My bike was stolen by someone yesterday."
       ],
       "why": "*by someone* не пишем: и так ясно, что кто-то."
      },
      {
       "a": [
        "My bike was stole yesterday.",
        "My bike was stealed yesterday."
       ],
       "why": "После was — V3: steal — stole — *stolen*."
      },
      {
       "a": [
        "My bike stolen yesterday.",
        "My bike stole yesterday."
       ],
       "why": "Не хватает *was*: was stolen."
      }
     ],
     "other": "Схема: My bike was + V3 yesterday.",
     "retry": {
      "src": "People sell tickets at the gate.",
      "task": "Начни с *Tickets*.",
      "answers": [
       "Tickets are sold at the gate."
      ],
      "why": "People — люди вообще, не называем: Tickets *are sold* at the gate.",
      "wrong": [
       {
        "a": [
         "Tickets are sold by people at the gate."
        ],
        "why": "*by people* не пишем: и так ясно, что люди."
       },
       {
        "a": [
         "Tickets are sell at the gate.",
         "Tickets are selled at the gate."
        ],
        "why": "После are — V3: sell — sold — *sold*."
       },
       {
        "a": [
         "Tickets sold at the gate.",
         "Tickets is sold at the gate."
        ],
        "why": "Нужно *are* + V3: Tickets are sold."
       }
      ],
      "other": "Схема: Tickets are + V3 at the gate."
     }
    },
    {
     "src": "Who wrote this song?",
     "task": "Начни с *Who was this song*.",
     "answers": [
      "Who was this song written by?"
     ],
     "why": "Вопрос о том, кто сделал, в пассиве: Who was … *written by*?",
     "wrong": [
      {
       "a": [
        "Who was this song written?"
       ],
       "why": "Потерялся *by*: Who was this song written *by*?"
      },
      {
       "a": [
        "Who was this song wrote by?",
        "Who was this song writed by?"
       ],
       "why": "После was — V3: write — wrote — *written*."
      },
      {
       "a": [
        "Who was this song written with?"
       ],
       "why": "*with* — чем. Спрашиваем, кто: *by*."
      }
     ],
     "other": "Схема: Who was this song + V3 + by?",
     "retry": {
      "src": "Who painted this picture?",
      "task": "Начни с *Who was this picture*.",
      "answers": [
       "Who was this picture painted by?"
      ],
      "why": "Вопрос о том, кто сделал, в пассиве: Who was … *painted by*?",
      "wrong": [
       {
        "a": [
         "Who was this picture painted?"
        ],
        "why": "Потерялся *by*: Who was this picture painted *by*?"
       },
       {
        "a": [
         "Who was this picture paint by?"
        ],
        "why": "После was — V3: *painted*."
       },
       {
        "a": [
         "Who was this picture painted with?"
        ],
        "why": "*with* — чем. Спрашиваем, кто: *by*."
       }
      ],
      "other": "Схема: Who was this picture + V3 + by?"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Проверь: после by — человек (кто), после with — предмет (чем).",
   "items": [
    {
     "q": "Какое предложение составлено НЕВЕРНО?",
     "cards": [
      {
       "t": "The song was written by a famous singer.",
       "why": "Верно: певец — кто написал, by."
      },
      {
       "t": "The cake was cut with a knife.",
       "why": "Верно: нож — чем резали, with."
      },
      {
       "t": "The picture was painted with Picasso.",
       "ok": true,
       "why": "Пикассо — человек, *кто* написал: by Picasso."
      },
      {
       "t": "Who was the film directed by?",
       "why": "Верно: в вопросе с who by — в конце."
      },
      {
       "t": "My phone was stolen.",
       "why": "Верно: кто украл — неизвестно, не называем."
      }
     ],
     "why": "by — кто сделал (by Picasso); with — чем сделали.",
     "retry": {
      "q": "Какое предложение составлено НЕВЕРНО?",
      "cards": [
       {
        "t": "The concert was organised by our school.",
        "why": "Верно: школа — кто организовал, by."
       },
       {
        "t": "The letter was written with a pen.",
        "why": "Верно: ручка — чем писали, with."
       },
       {
        "t": "The door was opened by a key.",
        "ok": true,
        "why": "Ключ — предмет, *чем* открыли: with a key."
       },
       {
        "t": "By whom was the castle built?",
        "why": "Верно: после by — whom."
       },
       {
        "t": "The rides are checked every day.",
        "why": "Верно: кто проверяет — неважно, не называем."
       }
      ],
      "why": "with — чем сделали (with a key); by — кто сделал."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Закончи предложение",
   "say": "Соедини начало и конец.",
   "hint": "Подумай по смыслу: кто мог это сделать (by) и чем (with)?",
   "items": [
    {
     "pairs": [
      {
       "l": "The Phantom of the Opera was written",
       "r": "by Gaston Leroux.",
       "why": "Леру — кто написал роман: by."
      },
      {
       "l": "The birthday cake was decorated",
       "r": "with strawberries.",
       "why": "Клубника — чем украсили торт: with."
      },
      {
       "l": "The old door was locked",
       "r": "with a heavy key.",
       "why": "Ключ — чем заперли дверь: with."
      },
      {
       "l": "The match was won",
       "r": "by the home team.",
       "why": "Команда — кто выиграл: by."
      },
      {
       "l": "The letter was signed",
       "r": "with a gold pen.",
       "why": "Ручка — чем подписали: with."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "The Sunflowers were painted",
        "r": "by Vincent van Gogh.",
        "why": "Ван Гог — кто написал картину: by."
       },
       {
        "l": "The salad was mixed",
        "r": "with a wooden spoon.",
        "why": "Ложка — чем перемешали: with."
       },
       {
        "l": "The streets were decorated",
        "r": "with flags and lights.",
        "why": "Флаги и огни — чем украсили: with."
       },
       {
        "l": "The winning goal was scored",
        "r": "by a fifteen-year-old player.",
        "why": "Игрок — кто забил: by."
       },
       {
        "l": "The poem was written",
        "r": "with a goose feather.",
        "why": "Гусиное перо — чем писали: with."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неё и впиши правильное слово.",
   "hint": "Кто сделал — *by*, чем сделали — *with*.",
   "items": [
    {
     "s": "This song was written with a sixteen-year-old girl.",
     "bad": 4,
     "fix": [
      "by"
     ],
     "why": "Девушка — *кто* написал песню: *by*.",
     "wrong": [
      {
       "a": [
        "of",
        "from"
       ],
       "why": "Исполнителя называют с *by*."
      }
     ],
     "retry": {
      "s": "The castle was built with a rich king.",
      "bad": 4,
      "fix": [
       "by"
      ],
      "why": "Король — *кто* построил замок: *by*.",
      "wrong": [
       {
        "a": [
         "of",
         "from"
        ],
        "why": "Исполнителя называют с *by*."
       }
      ]
     }
    },
    {
     "s": "The bread was cut by a sharp knife.",
     "bad": 4,
     "fix": [
      "with"
     ],
     "why": "Нож — *чем* резали: *with*.",
     "wrong": [
      {
       "a": [
        "of",
        "from"
       ],
       "why": "Инструмент называют с *with*."
      }
     ],
     "retry": {
      "s": "The poster was drawn by a black pen.",
      "bad": 4,
      "fix": [
       "with"
      ],
      "why": "Ручка — *чем* рисовали: *with*.",
      "wrong": [
       {
        "a": [
         "of",
         "from"
        ],
        "why": "Инструмент называют с *with*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Так говорят?",
   "hint": "by — кто, with — чем. by someone / by people не говорят. В вопросе с who by — в конце.",
   "items": [
    {
     "q": "Правильно и естественно ли звучит предложение?",
     "labels": [
      "Да",
      "Нет"
     ],
     "rows": [
      {
       "s": "Who was the book written by?",
       "ok": true,
       "why": "Всё верно: в вопросе с who by — в конце.",
       "brief": "Who … by? — верно."
      },
      {
       "s": "The letter was written by a pencil.",
       "ok": false,
       "why": "Карандаш — *чем* писали: written *with* a pencil.",
       "brief": "Нужно: with a pencil."
      },
      {
       "s": "My bag was stolen by someone.",
       "ok": false,
       "why": "*by someone* не говорят: просто My bag was stolen.",
       "brief": "Без by someone."
      },
      {
       "s": "The cake was made by my mum.",
       "ok": true,
       "why": "Всё верно: мама — кто испёк, by.",
       "brief": "by my mum — верно."
      },
      {
       "s": "By whom was the bridge designed?",
       "ok": true,
       "why": "Всё верно: после by — whom.",
       "brief": "By whom — верно."
      }
     ],
     "why": "by — кто сделал, with — чем; by someone не говорят; в вопросе by остаётся.",
     "retry": {
      "q": "Правильно и естественно ли звучит предложение?",
      "labels": [
       "Да",
       "Нет"
      ],
      "rows": [
       {
        "s": "Who was the song sung by?",
        "ok": true,
        "why": "Всё верно: в вопросе с who by — в конце.",
        "brief": "Who … by? — верно."
       },
       {
        "s": "The door was opened by a key.",
        "ok": false,
        "why": "Ключ — *чем* открыли: opened *with* a key.",
        "brief": "Нужно: with a key."
       },
       {
        "s": "The windows were cleaned by people.",
        "ok": false,
        "why": "*by people* не говорят: просто The windows were cleaned.",
        "brief": "Без by people."
       },
       {
        "s": "The picture was painted by my sister.",
        "ok": true,
        "why": "Всё верно: сестра — кто нарисовал, by.",
        "brief": "by my sister — верно."
       },
       {
        "s": "By whom was the play written?",
        "ok": true,
        "why": "Всё верно: после by — whom.",
        "brief": "By whom — верно."
       }
      ],
      "why": "by — кто сделал, with — чем; by people не говорят; в вопросе by остаётся."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Who + was + предмет + V3 + *by*?",
   "items": [
    {
     "ru": "Кем был написан этот роман?",
     "words": [
      "Who",
      "was",
      "this",
      "novel",
      "written",
      "by"
     ],
     "extra": [
      "with"
     ],
     "answer": "Who was this novel written by?",
     "why": "Спрашиваем, кто написал: by в конце вопроса.",
     "extraWhy": {
      "with": "*with* — чем сделали. Спрашиваем, кто: *by*."
     },
     "other": "Начни с Who was this novel, потом written by?",
     "retry": {
      "ru": "Кем был снят этот фильм?",
      "words": [
       "Who",
       "was",
       "this",
       "film",
       "directed",
       "by"
      ],
      "extra": [
       "with"
      ],
      "answer": "Who was this film directed by?",
      "why": "Спрашиваем, кто снял: by в конце вопроса.",
      "extraWhy": {
       "with": "*with* — чем сделали. Спрашиваем, кто: *by*."
      },
      "other": "Начни с Who was this film, потом directed by?"
     }
    }
   ]
  }
 ]
};
