/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-passive-by-with",
 "grade": 8,
 "group": "10+",
 "module": "Module 4 · Be Yourself",
 "topic": "Passive Voice",
 "title": "Passive Voice: by или with; Who was it written by?",
 "memo": {
  "rule": "В пассиве *кто* сделал — {b:by}, а *чем* сделали (инструмент, материал) — {g:with}. А если «кто» — это they, people, someone, его вообще не называем.",
  "table": {
   "head": [
    "",
    "Значение",
    "Пример"
   ],
   "rows": [
    [
     "{b:by}",
     "*кто* сделал",
     "The dress was made {b:by} my grandma.\nПлатье сшила моя бабушка."
    ],
    [
     "{g:with}",
     "*чем* сделали:\nинструмент",
     "The fabric was cut {g:with} scissors.\nТкань разрезали ножницами."
    ],
    [
     "{g:with}",
     "*чем* сделали:\nматериал, продукты",
     "The cake was decorated {g:with} strawberries.\nТорт украсили клубникой."
    ]
   ]
  },
  "tables": [
   {
    "title": "Вопрос «кем?» — by в конце",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{p:Who} … {b:by}?",
      "{p:Who} was this song written {b:by}?\nКто написал эту песню?"
     ],
     [
      "{p:Which} … {b:by}?",
      "{p:Which} designer was the dress made {b:by}?\nКакой модельер создал это платье?"
     ]
    ]
   },
   {
    "title": "Называть ли того, кто сделал?",
    "head": [
     "",
     "Было",
     "Стало"
    ],
    "rows": [
     [
      "{r:убираем}",
      "{r:People} speak English here.",
      "English is spoken here.\nЗдесь говорят по-английски."
     ],
     [
      "{r:убираем}",
      "{r:Someone} stole my bag.",
      "My bag was stolen.\nМою сумку украли."
     ],
     [
      "{g:оставляем}",
      "Picasso painted this picture.",
      "This picture was painted {b:by Picasso}.\nЭту картину написал Пикассо."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "The bread was cut by a knife.",
    "good": "The bread was cut with a knife.",
    "why": "Инструмент — *with*; by — только *кто*."
   },
   {
    "bad": "Who was the book written?",
    "good": "Who was the book written by?",
    "why": "В вопросе с who *by* в конце обязательно."
   },
   {
    "bad": "My bag was stolen by someone.",
    "good": "My bag was stolen.",
    "why": "*by someone* — лишнее: ничего не сообщает."
   }
  ],
  "remember": "{b:by} — *кто*, {g:with} — *чем*. they, people, someone, one в пассиве исчезают. Если важно, кто сделал, — оставляем by.",
  "note": "Книжный вариант вопроса — с whom: By whom was the song written? В разговоре говорят: Who was the song written by?",
  "examples": [
   {
    "en": "This jumper was knitted by my grandma.",
    "ru": "Этот свитер связала моя бабушка."
   },
   {
    "en": "The cake was decorated with strawberries.",
    "ru": "Торт украсили клубникой."
   },
   {
    "en": "Who was 'Romeo and Juliet' written by?",
    "ru": "Кто написал «Ромео и Джульетту»?"
   },
   {
    "en": "My bike was stolen last night.",
    "ru": "Прошлой ночью у меня украли велосипед."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "by или with?",
   "hint": "*by* — кто сделал (человек). *with* — чем сделали (инструмент, материал, продукты).",
   "items": [
    {
     "q": "'Sunflowers' was painted ___ Vincent van Gogh.",
     "opts": [
      {
       "t": "by",
       "ok": true,
       "why": "Ван Гог — *кто* написал картину: *by*."
      },
      {
       "t": "with",
       "why": "*with* — «чем» (инструмент). Ван Гог — человек, *кто* написал: *by*."
      },
      {
       "t": "from",
       "why": "Того, кто сделал, вводят словом *by*."
      }
     ],
     "retry": {
      "q": "The little black dress was designed ___ Coco Chanel.",
      "opts": [
       {
        "t": "by",
        "ok": true,
        "why": "Коко Шанель — *кто* создала: *by*."
       },
       {
        "t": "with",
        "why": "*with* — «чем» (инструмент). Шанель — человек: *by*."
       },
       {
        "t": "from",
        "why": "Того, кто сделал, вводят словом *by*."
       }
      ]
     }
    },
    {
     "q": "The paper was cut ___ scissors.",
     "opts": [
      {
       "t": "with",
       "ok": true,
       "why": "Ножницы — *чем* резали: *with*."
      },
      {
       "t": "by",
       "why": "*by* — *кто* сделал. Ножницы — инструмент, «чем»: *with*."
      },
      {
       "t": "from",
       "why": "Инструмент вводят словом *with*."
      }
     ],
     "retry": {
      "q": "The letter was written ___ a pencil.",
      "opts": [
       {
        "t": "with",
        "ok": true,
        "why": "Карандаш — *чем* писали: *with*."
       },
       {
        "t": "by",
        "why": "*by* — *кто* сделал. Карандаш — инструмент, «чем»: *with*."
       },
       {
        "t": "from",
        "why": "Инструмент вводят словом *with*."
       }
      ]
     }
    },
    {
     "q": "The pizza was topped ___ cheese and mushrooms.",
     "opts": [
      {
       "t": "with",
       "ok": true,
       "why": "Сыр и грибы — продукты, «чем» посыпали: *with*."
      },
      {
       "t": "by",
       "why": "*by* — *кто* сделал. Сыр и грибы — продукты: *with*."
      },
      {
       "t": "of",
       "why": "Продукты, которыми что-то украсили или посыпали, вводят словом *with*."
      }
     ],
     "retry": {
      "q": "The pillow was filled ___ feathers.",
      "opts": [
       {
        "t": "with",
        "ok": true,
        "why": "Перья — материал, «чем» набили: *with*."
       },
       {
        "t": "by",
        "why": "*by* — *кто* сделал. Перья — материал: *with*."
       },
       {
        "t": "of",
        "why": "Материал, которым что-то наполнили, вводят словом *with*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Кто или чем?",
   "hint": "Человек (кто сделал) — *by*. Инструмент, материал, продукты (чем) — *with*.",
   "items": [
    {
     "cols": [
      "by — кто",
      "with — чем"
     ],
     "why": "by + человек (кто); with + инструмент, материал, продукты (чем).",
     "cards": [
      {
       "t": "painted ___ Picasso",
       "c": 0,
       "why": "Пикассо — человек, *кто* написал: by."
      },
      {
       "t": "cut ___ a knife",
       "c": 1,
       "why": "Нож — инструмент: with."
      },
      {
       "t": "decorated ___ flowers",
       "c": 1,
       "why": "Цветы — «чем» украсили: with."
      },
      {
       "t": "designed ___ Coco Chanel",
       "c": 0,
       "why": "Коко Шанель — *кто* создал: by."
      },
      {
       "t": "written ___ a pen",
       "c": 1,
       "why": "Ручка — инструмент: with."
      },
      {
       "t": "opened ___ the Queen",
       "c": 0,
       "why": "Королева — *кто* открыл: by."
      }
     ],
     "retry": {
      "cols": [
       "by — кто",
       "with — чем"
      ],
      "why": "by + человек (кто); with + инструмент, материал, продукты (чем).",
      "cards": [
       {
        "t": "written ___ Shakespeare",
        "c": 0,
        "why": "Шекспир — *кто* написал: by."
       },
       {
        "t": "opened ___ a key",
        "c": 1,
        "why": "Ключ — инструмент: with."
       },
       {
        "t": "filled ___ chocolate",
        "c": 1,
        "why": "Шоколад — «чем» наполнили: with."
       },
       {
        "t": "directed ___ Steven Spielberg",
        "c": 0,
        "why": "Спилберг — *кто* снял фильм: by."
       },
       {
        "t": "painted ___ a brush",
        "c": 1,
        "why": "Кисть — инструмент: with."
       },
       {
        "t": "knitted ___ my grandma",
        "c": 0,
        "why": "Бабушка — *кто* связала: by."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В музее моды",
   "hint": "*by* — кто сделал, *with* — чем. В вопросе «кем?» *by* стоит в конце: Who was it made by?",
   "items": [
    {
     "names": [
      "Mia",
      "Leo"
     ],
     "scene": "Мия и Лео на экскурсии в музее моды.",
     "lines": [
      {
       "who": 0,
       "t": "Look at this beautiful dress! Who was it designed ___?",
       "opts": [
        {
         "t": "by",
         "ok": true,
         "why": "Вопрос «кем?»: *by* в конце — Who was it designed *by*?"
        },
        {
         "t": "with",
         "why": "*with* — «чем». Спрашиваем о человеке — *by*."
        },
        {
         "t": "from",
         "why": "В вопросе «кем?» в конце стоит *by*."
        }
       ]
      },
      {
       "who": 1,
       "t": "It was designed ___ Coco Chanel in 1926.",
       "opts": [
        {
         "t": "by",
         "ok": true,
         "why": "Коко Шанель — *кто* создал: *by*."
        },
        {
         "t": "with",
         "why": "*with* — «чем». Шанель — человек: *by*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And look — it's decorated ___ tiny glass beads!",
       "opts": [
        {
         "t": "with",
         "ok": true,
         "why": "Бусины — материал, «чем» украсили: *with*."
        },
        {
         "t": "by",
         "why": "*by* — *кто* сделал. Бусины — материал: *with*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, and the sleeves are trimmed ___ feathers.",
       "opts": [
        {
         "t": "with",
         "ok": true,
         "why": "Перья — материал, «чем» отделали: *with*."
        },
        {
         "t": "by",
         "why": "*by* — *кто* сделал. Перья — материал: *with*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Somebody told me that a copy of it ___ from this museum last year!",
       "opts": [
        {
         "t": "was stolen",
         "ok": true,
         "why": "Кто украл — неизвестно, поэтому без by: *was stolen*."
        },
        {
         "t": "was stolen by somebody",
         "why": "*by somebody* — лишнее: ничего не сообщает. Просто *was stolen*."
        }
       ]
      }
     ],
     "why": "by — кто (by Coco Chanel); with — чем (with glass beads, with feathers); somebody в пассиве исчезает.",
     "retry": {
      "names": [
       "Zoe",
       "Sam"
      ],
      "scene": "Зои и Сэм в художественной галерее.",
      "lines": [
       {
        "who": 0,
        "t": "I love this painting! Who was it painted ___?",
        "opts": [
         {
          "t": "by",
          "ok": true,
          "why": "Вопрос «кем?»: *by* в конце — Who was it painted *by*?"
         },
         {
          "t": "with",
          "why": "*with* — «чем». Спрашиваем о человеке — *by*."
         },
         {
          "t": "from",
          "why": "В вопросе «кем?» в конце стоит *by*."
         }
        ]
       },
       {
        "who": 1,
        "t": "It was painted ___ a young artist from Wales.",
        "opts": [
         {
          "t": "by",
          "ok": true,
          "why": "Художник — *кто* написал: *by*."
         },
         {
          "t": "with",
          "why": "*with* — «чем». Художник — человек: *by*."
         }
        ]
       },
       {
        "who": 0,
        "t": "The colours are amazing. Was it painted ___ a brush?",
        "opts": [
         {
          "t": "with",
          "ok": true,
          "why": "Кисть — инструмент, «чем» писали: *with*."
         },
         {
          "t": "by",
          "why": "*by* — *кто* сделал. Кисть — инструмент: *with*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, it was painted ___ her fingers! Can you believe it?",
        "opts": [
         {
          "t": "with",
          "ok": true,
          "why": "Пальцы — «чем» рисовала: *with*."
         },
         {
          "t": "by",
          "why": "*by* — *кто* сделал. Пальцы — «чем»: *with*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Amazing! I heard one of her paintings ___ from a gallery in London.",
        "opts": [
         {
          "t": "was stolen",
          "ok": true,
          "why": "Кто украл — неизвестно, поэтому без by: *was stolen*."
         },
         {
          "t": "was stolen by someone",
          "why": "*by someone* — лишнее: ничего не сообщает. Просто *was stolen*."
         }
        ]
       }
      ],
      "why": "by — кто (by a young artist); with — чем (with a brush, with her fingers); someone в пассиве исчезает."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши by или with",
   "hint": "*by* — кто сделал (и в конце вопроса «кем?»). *with* — чем сделали.",
   "items": [
    {
     "q": "My grandma loves knitting. This jumper was knitted ___ her.",
     "answers": [
      "by"
     ],
     "why": "Бабушка — *кто* связала: *by her*.",
     "wrong": [
      {
       "a": [
        "with"
       ],
       "why": "*with* — «чем». Бабушка — человек: *by*."
      },
      {
       "a": [
        "from",
        "of"
       ],
       "why": "Того, кто сделал, вводят словом *by*."
      }
     ],
     "other": "Нужно одно слово: by или with.",
     "retry": {
      "q": "The castle was built ___ a rich king.",
      "answers": [
       "by"
      ],
      "why": "Король — *кто* построил: *by*.",
      "wrong": [
       {
        "a": [
         "with"
        ],
        "why": "*with* — «чем». Король — человек: *by*."
       },
       {
        "a": [
         "from",
         "of"
        ],
        "why": "Того, кто сделал, вводят словом *by*."
       }
      ],
      "other": "Нужно одно слово: by или with."
     }
    },
    {
     "q": "The sandwiches were made ___ fresh bread and cheese.",
     "answers": [
      "with"
     ],
     "why": "Хлеб и сыр — продукты, «из чего, чем»: *with*.",
     "wrong": [
      {
       "a": [
        "by"
       ],
       "why": "*by* — *кто* сделал. Хлеб и сыр — продукты: *with*."
      }
     ],
     "other": "Нужно одно слово: by или with.",
     "retry": {
      "q": "The box was tied ___ a red ribbon.",
      "answers": [
       "with"
      ],
      "why": "Лента — «чем» перевязали: *with*.",
      "wrong": [
       {
        "a": [
         "by"
        ],
        "why": "*by* — *кто* сделал. Лента — «чем»: *with*."
       }
      ],
      "other": "Нужно одно слово: by или with."
     }
    },
    {
     "q": "Who was 'Harry Potter' written ___?",
     "answers": [
      "by"
     ],
     "why": "Вопрос «кем?»: *by* в конце — Who was it written *by*?",
     "wrong": [
      {
       "a": [
        "with"
       ],
       "why": "*with* — «чем». Спрашиваем, *кто* написал: *by*."
      },
      {
       "a": [
        "from",
        "of"
       ],
       "why": "В вопросе «кем?» в конце стоит *by*."
      }
     ],
     "other": "Нужно одно слово в конце вопроса.",
     "retry": {
      "q": "Which company was this phone made ___?",
      "answers": [
       "by"
      ],
      "why": "Вопрос «кем?»: *by* в конце — Which company was it made *by*?",
      "wrong": [
       {
        "a": [
         "with"
        ],
        "why": "*with* — «чем». Спрашиваем, *кто* сделал: *by*."
       },
       {
        "a": [
         "from",
         "of"
        ],
        "why": "В вопросе «кем?» в конце стоит *by*."
       }
      ],
      "other": "Нужно одно слово в конце вопроса."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Так говорят или нет?",
   "hint": "*by* — кто, *with* — чем. by people, by someone, by them — лишние. Если важно, кто сделал, — by оставляем.",
   "items": [
    {
     "q": "Хорошо ли составлено предложение?",
     "labels": [
      "Так говорят",
      "Так не говорят"
     ],
     "why": "by — кто, with — чем; by people / by someone не пишем.",
     "rows": [
      {
       "s": "'Romeo and Juliet' was written by Shakespeare.",
       "ok": true,
       "why": "Важно, кто написал, — *by Shakespeare*. Всё верно.",
       "brief": "by + кто."
      },
      {
       "s": "English is spoken by people in Canada.",
       "ok": false,
       "why": "*by people* — лишнее: и так ясно. English is spoken in Canada.",
       "brief": "by people лишнее."
      },
      {
       "s": "The cake was cut with a knife.",
       "ok": true,
       "why": "Нож — инструмент: *with*. Всё верно.",
       "brief": "with + чем."
      },
      {
       "s": "My bag was stolen by someone yesterday.",
       "ok": false,
       "why": "*by someone* — лишнее: My bag was stolen yesterday.",
       "brief": "by someone лишнее."
      },
      {
       "s": "Who was this dress designed by?",
       "ok": true,
       "why": "В вопросе «кем?» *by* в конце. Всё верно.",
       "brief": "by в конце вопроса."
      },
      {
       "s": "The letter was written by a pencil.",
       "ok": false,
       "why": "Карандаш — инструмент: written *with* a pencil.",
       "brief": "Нужно with."
      }
     ],
     "retry": {
      "q": "Хорошо ли составлено предложение?",
      "labels": [
       "Так говорят",
       "Так не говорят"
      ],
      "why": "by — кто, with — чем; by people / by someone не пишем.",
      "rows": [
       {
        "s": "The telephone was invented by Alexander Graham Bell.",
        "ok": true,
        "why": "Важно, кто изобрёл, — *by Bell*. Всё верно.",
        "brief": "by + кто."
       },
       {
        "s": "Rice is grown by people in China.",
        "ok": false,
        "why": "*by people* — лишнее: и так ясно. Rice is grown in China.",
        "brief": "by people лишнее."
       },
       {
        "s": "The door was opened with a key.",
        "ok": true,
        "why": "Ключ — инструмент: *with*. Всё верно.",
        "brief": "with + чем."
       },
       {
        "s": "The window was broken by someone last night.",
        "ok": false,
        "why": "*by someone* — лишнее: The window was broken last night.",
        "brief": "by someone лишнее."
       },
       {
        "s": "Which designer was this bag made by?",
        "ok": true,
        "why": "В вопросе «кем?» *by* в конце. Всё верно.",
        "brief": "by в конце вопроса."
       },
       {
        "s": "The fabric was cut by scissors.",
        "ok": false,
        "why": "Ножницы — инструмент: cut *with* scissors.",
        "brief": "Нужно with."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай в пассив",
   "hint": "they, people, someone — убираем. Если кто сделал важно (известный человек), — *by* + он. Инструмент — *with*.",
   "items": [
    {
     "src": "People grow rice in China.",
     "task": "Начни с *Rice …*.",
     "answers": [
      "Rice is grown in China."
     ],
     "why": "*is grown*; people убираем — и так ясно, что выращивают люди.",
     "wrong": [
      {
       "a": [
        "Rice is grown by people in China.",
        "Rice is grown in China by people."
       ],
       "why": "*by people* — лишнее: и так ясно. Просто *Rice is grown in China*."
      },
      {
       "a": [
        "Rice is grow in China.",
        "Rice grown in China."
       ],
       "why": "Пассив — *is* + V3: *is grown*."
      }
     ],
     "other": "Нужно: Rice + is grown + in China.",
     "retry": {
      "src": "People make cheese from milk.",
      "task": "Начни с *Cheese …*.",
      "answers": [
       "Cheese is made from milk."
      ],
      "why": "*is made*; people убираем — и так ясно.",
      "wrong": [
       {
        "a": [
         "Cheese is made from milk by people.",
         "Cheese is made by people from milk."
        ],
        "why": "*by people* — лишнее: и так ясно. Просто *Cheese is made from milk*."
       },
       {
        "a": [
         "Cheese is make from milk.",
         "Cheese made from milk."
        ],
        "why": "Пассив — *is* + V3: *is made*."
       }
      ],
      "other": "Нужно: Cheese + is made + from milk."
     }
    },
    {
     "src": "J.K. Rowling wrote the Harry Potter books.",
     "task": "Начни с *The Harry Potter books …*. Кто написал — важно.",
     "answers": [
      "The Harry Potter books were written by J.K. Rowling.",
      "The Harry Potter books were written by JK Rowling."
     ],
     "why": "*were written by J.K. Rowling* — книг много, прошлое; кто написал — важно, оставляем *by*.",
     "wrong": [
      {
       "a": [
        "The Harry Potter books were written."
       ],
       "why": "Здесь важно, *кто* написал, — добавь *by J.K. Rowling*."
      },
      {
       "a": [
        "The Harry Potter books was written by J.K. Rowling."
       ],
       "why": "*books* — много: *were*."
      },
      {
       "a": [
        "The Harry Potter books were written with J.K. Rowling."
       ],
       "why": "Роулинг — человек: *by*, а не with."
      }
     ],
     "other": "Нужно: The Harry Potter books + were written + by J.K. Rowling.",
     "retry": {
      "src": "Alexander Graham Bell invented the telephone.",
      "task": "Начни с *The telephone …*. Кто изобрёл — важно.",
      "answers": [
       "The telephone was invented by Alexander Graham Bell."
      ],
      "why": "*was invented by Alexander Graham Bell* — прошлое; кто изобрёл — важно, оставляем *by*.",
      "wrong": [
       {
        "a": [
         "The telephone was invented."
        ],
        "why": "Здесь важно, *кто* изобрёл, — добавь *by Alexander Graham Bell*."
       },
       {
        "a": [
         "The telephone is invented by Alexander Graham Bell."
        ],
        "why": "invented — прошлое: *was invented*."
       },
       {
        "a": [
         "The telephone was invented with Alexander Graham Bell."
        ],
        "why": "Белл — человек: *by*, а не with."
       }
      ],
      "other": "Нужно: The telephone + was invented + by Alexander Graham Bell."
     }
    },
    {
     "src": "Someone opened the box with a knife.",
     "task": "Начни с *The box …*.",
     "answers": [
      "The box was opened with a knife."
     ],
     "why": "*was opened with a knife*: someone убираем, нож — инструмент: *with*.",
     "wrong": [
      {
       "a": [
        "The box was opened by a knife."
       ],
       "why": "Нож — инструмент, «чем»: *with a knife*."
      },
      {
       "a": [
        "The box was opened by someone with a knife.",
        "The box was opened with a knife by someone."
       ],
       "why": "*by someone* — лишнее. Просто *The box was opened with a knife*."
      },
      {
       "a": [
        "The box opened with a knife.",
        "The box is opened with a knife."
       ],
       "why": "Прошлое пассив — *was* + V3: *was opened*."
      }
     ],
     "other": "Нужно: The box + was opened + with a knife.",
     "retry": {
      "src": "Someone wrote the note with a red pen.",
      "task": "Начни с *The note …*.",
      "answers": [
       "The note was written with a red pen."
      ],
      "why": "*was written with a red pen*: someone убираем, ручка — инструмент: *with*.",
      "wrong": [
       {
        "a": [
         "The note was written by a red pen."
        ],
        "why": "Ручка — инструмент, «чем»: *with a red pen*."
       },
       {
        "a": [
         "The note was written by someone with a red pen.",
         "The note was written with a red pen by someone."
        ],
        "why": "*by someone* — лишнее. Просто *The note was written with a red pen*."
       },
       {
        "a": [
         "The note wrote with a red pen.",
         "The note was wrote with a red pen."
        ],
        "why": "Прошлое пассив — *was* + V3: write – wrote – *written*."
       }
      ],
      "other": "Нужно: The note + was written + with a red pen."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "hint": "Вопрос «кем?»: Who + was/were + что + V3 + *by*? by — в самом конце.",
   "items": [
    {
     "ru": "Кто написал эту песню?",
     "words": [
      "who",
      "was",
      "this",
      "song",
      "written",
      "by"
     ],
     "answer": "Who was this song written by?",
     "why": "*Who … by?* — by стоит в конце вопроса.",
     "extra": [
      "with"
     ],
     "extraWhy": {
      "with": "*with* — «чем». Спрашиваем о человеке — *by*."
     },
     "wrong": [
      {
       "a": "who was by this song written",
       "why": "*by* ставим в самый конец: Who was this song written *by*?"
      },
      {
       "a": "by who was this song written",
       "why": "Так не говорят. Книжный вариант — By *whom* was…, в разговоре — Who was this song written *by*?"
      }
     ],
     "other": "Начни с Who was this song written …, а by поставь в конце.",
     "retry": {
      "ru": "Кто нарисовал эту картину?",
      "words": [
       "who",
       "was",
       "this",
       "picture",
       "painted",
       "by"
      ],
      "answer": "Who was this picture painted by?",
      "why": "*Who … by?* — by стоит в конце вопроса.",
      "extra": [
       "with"
      ],
      "extraWhy": {
       "with": "*with* — «чем». Спрашиваем о человеке — *by*."
      },
      "wrong": [
       {
        "a": "who was by this picture painted",
        "why": "*by* ставим в самый конец: Who was this picture painted *by*?"
       },
       {
        "a": "by who was this picture painted",
        "why": "Так не говорят. Книжный вариант — By *whom* was…, в разговоре — Who was this picture painted *by*?"
       }
      ],
      "other": "Начни с Who was this picture painted …, а by поставь в конце."
     }
    },
    {
     "ru": "Какой модельер создал это платье?",
     "words": [
      "which",
      "designer",
      "was",
      "this",
      "dress",
      "made",
      "by"
     ],
     "answer": "Which designer was this dress made by?",
     "why": "*Which designer … by?* — by в конце вопроса.",
     "extra": [
      "were"
     ],
     "extraWhy": {
      "were": "*dress* — одно: *was*."
     },
     "wrong": [
      {
       "a": "which designer was by this dress made",
       "why": "*by* ставим в самый конец вопроса."
      }
     ],
     "other": "Начни с Which designer was this dress made …, а by поставь в конце.",
     "retry": {
      "ru": "Какой писатель написал эту книгу?",
      "words": [
       "which",
       "writer",
       "was",
       "this",
       "book",
       "written",
       "by"
      ],
      "answer": "Which writer was this book written by?",
      "why": "*Which writer … by?* — by в конце вопроса.",
      "extra": [
       "were"
      ],
      "extraWhy": {
       "were": "*book* — одна: *was*."
      },
      "wrong": [
       {
        "a": "which writer was by this book written",
        "why": "*by* ставим в самый конец вопроса."
       }
      ],
      "other": "Начни с Which writer was this book written …, а by поставь в конце."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*by* — человек (кто), *with* — инструмент, материал, продукты (чем).",
   "items": [
    {
     "q": "В трёх фразах предлог выбран верно, в одной — нет. Найди её.",
     "why": "by + человек, with + инструмент или материал. Ножницы — with.",
     "cards": [
      {
       "t": "cut by scissors",
       "ok": true,
       "why": "Ошибка: ножницы — инструмент: cut *with* scissors."
      },
      {
       "t": "painted by Picasso",
       "why": "Верно: Пикассо — кто написал."
      },
      {
       "t": "written by Shakespeare",
       "why": "Верно: Шекспир — кто написал."
      },
      {
       "t": "decorated with flowers",
       "why": "Верно: цветы — чем украсили."
      }
     ],
     "retry": {
      "q": "В трёх фразах предлог выбран верно, в одной — нет. Найди её.",
      "why": "by + человек, with + инструмент или материал. Ван Гог — by.",
      "cards": [
       {
        "t": "painted with Van Gogh",
        "ok": true,
        "why": "Ошибка: Ван Гог — человек: painted *by* Van Gogh."
       },
       {
        "t": "opened with a key",
        "why": "Верно: ключ — чем открыли."
       },
       {
        "t": "filled with cream",
        "why": "Верно: крем — чем наполнили."
       },
       {
        "t": "designed by Coco Chanel",
        "why": "Верно: Шанель — кто создал."
       }
      ]
     }
    },
    {
     "q": "В трёх предложениях исполнителя правильно убрали, а в одном его нужно было оставить. Какое?",
     "why": "they, people, someone убираем; если исполнитель важен (известный художник), оставляем by.",
     "cards": [
      {
       "t": "The Mona Lisa was painted in the 16th century.",
       "ok": true,
       "why": "Лишнее: важно, *кто* написал картину, — нужно by Leonardo da Vinci."
      },
      {
       "t": "English is spoken in Australia.",
       "why": "Верно: by people не нужно — и так ясно."
      },
      {
       "t": "My wallet was stolen.",
       "why": "Верно: кто украл — неизвестно."
      },
      {
       "t": "Rice is grown in India.",
       "why": "Верно: кто выращивает — неважно."
      }
     ],
     "retry": {
      "q": "В трёх предложениях исполнителя правильно убрали, а в одном его нужно было оставить. Какое?",
      "why": "they, people, someone убираем; если исполнитель важен (известный изобретатель), оставляем by.",
      "cards": [
       {
        "t": "The telephone was invented in 1876.",
        "ok": true,
        "why": "Лишнее: важно, *кто* изобрёл, — нужно by Alexander Graham Bell."
       },
       {
        "t": "Cheese is made from milk.",
        "why": "Верно: by people не нужно — и так ясно."
       },
       {
        "t": "The window was broken last night.",
        "why": "Верно: кто разбил — неизвестно."
       },
       {
        "t": "Coffee is grown in Brazil.",
        "why": "Верно: кто выращивает — неважно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Человек — *by*, инструмент или материал — *with*.",
   "items": [
    {
     "s": "The bread was cut by a sharp knife.",
     "bad": 4,
     "fix": [
      "with"
     ],
     "why": "Нож — инструмент: cut *with* a knife.",
     "wrong": [
      {
       "a": [
        "from",
        "of"
       ],
       "why": "Инструмент — *with*."
      }
     ],
     "pick": {
      "3": "*cut* стоит правильно: was cut.",
      "6": "*sharp* стоит правильно."
     },
     "retry": {
      "s": "The door was opened by an old key.",
      "bad": 4,
      "fix": [
       "with"
      ],
      "why": "Ключ — инструмент: opened *with* a key.",
      "wrong": [
       {
        "a": [
         "from",
         "of"
        ],
        "why": "Инструмент — *with*."
       }
      ],
      "pick": {
       "3": "*opened* стоит правильно: was opened.",
       "6": "*old* стоит правильно."
      }
     }
    },
    {
     "s": "The Mona Lisa was painted with Leonardo da Vinci.",
     "bad": 5,
     "fix": [
      "by"
     ],
     "why": "Леонардо — человек, *кто* написал: painted *by* Leonardo da Vinci.",
     "wrong": [
      {
       "a": [
        "from",
        "of"
       ],
       "why": "Того, кто сделал, вводят словом *by*."
      }
     ],
     "pick": {
      "4": "*painted* стоит правильно: was painted.",
      "6": "*Leonardo* стоит правильно."
     },
     "retry": {
      "s": "'Hamlet' was written with Shakespeare.",
      "bad": 3,
      "fix": [
       "by"
      ],
      "why": "Шекспир — человек, *кто* написал: written *by* Shakespeare.",
      "wrong": [
       {
        "a": [
         "from",
         "of"
        ],
        "why": "Того, кто сделал, вводят словом *by*."
       }
      ],
      "pick": {
       "2": "*written* стоит правильно: was written.",
       "4": "*Shakespeare* стоит правильно."
      }
     }
    },
    {
     "s": "The cake was decorated by chocolate and nuts.",
     "bad": 4,
     "fix": [
      "with"
     ],
     "why": "Шоколад и орехи — продукты, «чем»: decorated *with*.",
     "wrong": [
      {
       "a": [
        "from",
        "of"
       ],
       "why": "Продукты, которыми украсили, вводят словом *with*."
      }
     ],
     "pick": {
      "3": "*decorated* стоит правильно: was decorated.",
      "5": "*chocolate* стоит правильно."
     },
     "retry": {
      "s": "The box was filled by old toys.",
      "bad": 4,
      "fix": [
       "with"
      ],
      "why": "Игрушки — «чем» наполнили: filled *with*.",
      "wrong": [
       {
        "a": [
         "from",
         "of"
        ],
        "why": "То, чем что-то наполнили, вводят словом *with*."
       }
      ],
      "pick": {
       "3": "*filled* стоит правильно: was filled.",
       "6": "*toys* стоит правильно."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Викторина: кто это сделал?",
   "hint": "Вопрос «кем?» — *Who / Which … by?* Ответ — человек, который это сделал.",
   "items": [
    {
     "pairs": [
      {
       "l": "Who was 'Romeo and Juliet' written by?",
       "r": "Shakespeare",
       "why": "'Romeo and Juliet' was written *by* Shakespeare."
      },
      {
       "l": "Who was the Mona Lisa painted by?",
       "r": "Leonardo da Vinci",
       "why": "The Mona Lisa was painted *by* Leonardo da Vinci."
      },
      {
       "l": "Who was the telephone invented by?",
       "r": "Alexander Graham Bell",
       "why": "The telephone was invented *by* Alexander Graham Bell."
      },
      {
       "l": "Which composer was 'The Nutcracker' written by?",
       "r": "Tchaikovsky",
       "why": "'The Nutcracker' was written *by* Tchaikovsky."
      },
      {
       "l": "Who were the Harry Potter books written by?",
       "r": "J.K. Rowling",
       "why": "The Harry Potter books were written *by* J.K. Rowling."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Who was 'Eugene Onegin' written by?",
        "r": "Alexander Pushkin",
        "why": "'Eugene Onegin' was written *by* Alexander Pushkin."
       },
       {
        "l": "Who was 'Sunflowers' painted by?",
        "r": "Vincent van Gogh",
        "why": "'Sunflowers' was painted *by* Vincent van Gogh."
       },
       {
        "l": "Who was 'War and Peace' written by?",
        "r": "Leo Tolstoy",
        "why": "'War and Peace' was written *by* Leo Tolstoy."
       },
       {
        "l": "Which writer was 'Alice in Wonderland' written by?",
        "r": "Lewis Carroll",
        "why": "'Alice in Wonderland' was written *by* Lewis Carroll."
       },
       {
        "l": "Who was the first flight into space made by?",
        "r": "Yuri Gagarin",
        "why": "The first flight into space was made *by* Yuri Gagarin."
       }
      ]
     }
    }
   ]
  }
 ]
};
