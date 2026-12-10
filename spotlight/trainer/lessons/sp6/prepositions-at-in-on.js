/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-prepositions-at-in-on",
 "grade": 6,
 "group": "10+",
 "module": "Module 2 · Here we are!",
 "topic": "Prepositions of place",
 "title": "Prepositions of place: at home, in London, in bed, on the left",
 "memo": {
  "rule": "С местами *at*, *in* и *on* не всегда совпадают с русскими «в» и «на». Многие выражения проще запомнить целиком: {b:at} home, {o:in} bed, {p:on} the left.",
  "table": {
   "head": [
    "",
    "Где?",
    "Пример"
   ],
   "rows": [
    [
     "{b:at}",
     "school, work, home",
     "{b:at} school, {b:at} work, {b:at} home\nв школе, на работе, дома"
    ],
    [
     "{b:at}",
     "адрес с номером дома",
     "{b:at} 20 Oxford Street\nна Оксфорд-стрит, 20"
    ],
    [
     "{o:in}",
     "город, страна, континент",
     "{o:in} Moscow, {o:in} England, {o:in} Europe\nв Москве, в Англии, в Европе"
    ],
    [
     "{o:in}",
     "запомни выражения",
     "{o:in} bed, {o:in} hospital\nв постели, в больнице\n{o:in} the sky, {o:in} a picture\nв небе, на картинке"
    ],
    [
     "{p:on}",
     "сторона, этаж",
     "{p:on} the left / {p:on} the right\nслева / справа\n{p:on} the first floor\nна втором этаже (в Британии)"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "in home",
    "good": "at home",
    "why": "«Дома» — *at home*, без the."
   },
   {
    "bad": "at Moscow",
    "good": "in Moscow",
    "why": "Город, страна — *in*."
   },
   {
    "bad": "on the picture",
    "good": "in the picture",
    "why": "По-русски «на картинке», а по-английски *in*."
   }
  ],
  "remember": "Русское «на» — не всегда on: на работе — {b:at} work, на картинке — {o:in} the picture. А слева и справа — {p:on} the left, {p:on} the right.",
  "note": "В Британии первый этаж — *the ground floor*, а *the first floor* — это уже второй этаж по-нашему.",
  "examples": [
   {
    "en": "My dad isn't at home. He's at work.",
    "ru": "Папы нет дома. Он на работе."
   },
   {
    "en": "My cousin lives in Canada.",
    "ru": "Мой двоюродный брат живёт в Канаде."
   },
   {
    "en": "Look at the birds in the sky!",
    "ru": "Посмотри на птиц в небе!"
   },
   {
    "en": "The kitchen is on the left.",
    "ru": "Кухня слева."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "at, in или on?",
   "say": "Разложи слова по столбикам: с каким предлогом их говорят?",
   "hint": "*at* school / work / home и адрес с номером; *in* + город, страна, континент, а ещё in bed, in hospital, in the sky, in a picture; *on* the left / right, on the … floor.",
   "items": [
    {
     "cols": [
      "at",
      "in",
      "on"
     ],
     "why": "at — school, work, home и адрес с номером; in — города, страны, континенты, а ещё in bed, in hospital, in the sky, in a picture; on — the left, the right и этажи.",
     "cards": [
      {
       "t": "home",
       "c": 0,
       "why": "«Дома» — *at home*."
      },
      {
       "t": "work",
       "c": 0,
       "why": "«На работе» — *at work*."
      },
      {
       "t": "15 Green Street",
       "c": 0,
       "why": "Адрес с номером дома — *at 15 Green Street*."
      },
      {
       "t": "Paris",
       "c": 1,
       "why": "Город — *in Paris*."
      },
      {
       "t": "Australia",
       "c": 1,
       "why": "Страна и континент — *in Australia*."
      },
      {
       "t": "bed",
       "c": 1,
       "why": "«В постели» — *in bed*."
      },
      {
       "t": "the sky",
       "c": 1,
       "why": "«В небе» — *in the sky*."
      },
      {
       "t": "the left",
       "c": 2,
       "why": "«Слева» — *on the left*."
      },
      {
       "t": "the second floor",
       "c": 2,
       "why": "Этаж — *on the second floor*."
      }
     ],
     "retry": {
      "cols": [
       "at",
       "in",
       "on"
      ],
      "why": "at — school, work, home и адрес с номером; in — города, страны, континенты, а ещё in bed, in hospital, in the sky, in a picture; on — the left, the right и этажи.",
      "cards": [
       {
        "t": "school",
        "c": 0,
        "why": "«В школе» — *at school*."
       },
       {
        "t": "7 Bridge Road",
        "c": 0,
        "why": "Адрес с номером дома — *at 7 Bridge Road*."
       },
       {
        "t": "London",
        "c": 1,
        "why": "Город — *in London*."
       },
       {
        "t": "Africa",
        "c": 1,
        "why": "Континент — *in Africa*."
       },
       {
        "t": "hospital",
        "c": 1,
        "why": "«В больнице» — *in hospital*."
       },
       {
        "t": "a picture",
        "c": 1,
        "why": "«На картинке» — *in a picture*."
       },
       {
        "t": "the right",
        "c": 2,
        "why": "«Справа» — *on the right*."
       },
       {
        "t": "the first floor",
        "c": 2,
        "why": "Этаж — *on the first floor*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери предлог",
   "hint": "*at* school / work / home и адрес с номером; *in* + город, страна, континент, а ещё in bed, in hospital, in the sky, in a picture; *on* the left / right, on the … floor.",
   "items": [
    {
     "q": "My dad is a doctor. He's ___ work now.",
     "opts": [
      {
       "t": "at",
       "ok": true,
       "why": "«На работе» — *at work*."
      },
      {
       "t": "on",
       "why": "По-русски «на работе», но по-английски *at work*."
      },
      {
       "t": "in",
       "why": "«На работе» — *at work*. Это выражение запоминаем."
      }
     ],
     "retry": {
      "q": "Sorry, Kate isn't ___ home at the moment.",
      "opts": [
       {
        "t": "at",
        "ok": true,
        "why": "«Дома» — *at home*."
       },
       {
        "t": "in",
        "why": "«Дома» — *at home*, это выражение запоминаем."
       },
       {
        "t": "on",
        "why": "*on* — «на». «Дома» — *at home*."
       }
      ]
     }
    },
    {
     "q": "My cousin lives ___ Canada.",
     "opts": [
      {
       "t": "in",
       "ok": true,
       "why": "Страна — *in*: in Canada."
      },
      {
       "t": "at",
       "why": "*at* — school, work, home и адрес с номером. Страна — *in*."
      },
      {
       "t": "on",
       "why": "*on* — the left, the right, этаж. Страна — *in*."
      }
     ],
     "retry": {
      "q": "Kangaroos live ___ Australia.",
      "opts": [
       {
        "t": "in",
        "ok": true,
        "why": "Страна и континент — *in*: in Australia."
       },
       {
        "t": "at",
        "why": "*at* — school, work, home и адрес с номером. Страна — *in*."
       },
       {
        "t": "on",
        "why": "*on* — the left, the right, этаж. Страна — *in*."
       }
      ]
     }
    },
    {
     "q": "Go down the hall. The bathroom is ___ the right.",
     "opts": [
      {
       "t": "on",
       "ok": true,
       "why": "«Справа» — *on the right*."
      },
      {
       "t": "in",
       "why": "«Справа» — *on the right*, а не in."
      },
      {
       "t": "at",
       "why": "«Справа» — *on the right*, а не at."
      }
     ],
     "retry": {
      "q": "Our flat is ___ the third floor.",
      "opts": [
       {
        "t": "on",
        "ok": true,
        "why": "Этаж — *on*: on the third floor."
       },
       {
        "t": "in",
        "why": "*in* — город, страна, in bed. С этажом — *on*: on the third floor."
       },
       {
        "t": "at",
        "why": "*at* — school, work, home и адрес с номером. С этажом — *on*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где ты?",
   "hint": "*at* school / work / home и адрес с номером; *in* + город, страна, континент, а ещё in bed, in hospital, in the sky, in a picture; *on* the left / right, on the … floor.",
   "items": [
    {
     "names": [
      "Granny",
      "Lily"
     ],
     "scene": "Бабушка звонит внучке Лили.",
     "lines": [
      {
       "who": 0,
       "t": "Hello, Lily! Are you ___ school?",
       "opts": [
        {
         "t": "at",
         "ok": true,
         "why": "«В школе» — *at school*."
        },
        {
         "t": "on",
         "why": "*on* — «на» поверхности. «В школе» — *at school*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, Granny. I'm ___ home. I've got a cold.",
       "opts": [
        {
         "t": "at",
         "ok": true,
         "why": "«Дома» — *at home*."
        },
        {
         "t": "in",
         "why": "«Дома» — *at home*, это выражение запоминаем."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh dear! Are you ___ bed?",
       "opts": [
        {
         "t": "in",
         "ok": true,
         "why": "«В постели» — *in bed*, без the."
        },
        {
         "t": "on",
         "why": "По-английски лежат *in bed* — «в постели»."
        },
        {
         "t": "at",
         "why": "«В постели» — *in bed*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I am. I'm reading a book about Australia. There's a funny koala ___ the picture on page 5!",
       "opts": [
        {
         "t": "in",
         "ok": true,
         "why": "«На картинке» — *in the picture*."
        },
        {
         "t": "on",
         "why": "По-русски «на картинке», а по-английски *in the picture*."
        }
       ]
      },
      {
       "who": 0,
       "t": "How nice! You know, your uncle Mike lives ___ Australia now.",
       "opts": [
        {
         "t": "in",
         "ok": true,
         "why": "Страна — *in Australia*."
        },
        {
         "t": "at",
         "why": "*at* — school, work, home и адрес. Страна — *in*."
        }
       ]
      }
     ],
     "why": "at school, at home, in bed, in the picture, in Australia.",
     "retry": {
      "names": [
       "Mary",
       "Alex"
      ],
      "scene": "В классе новенький — Алекс. Мэри знакомится с ним.",
      "lines": [
       {
        "who": 0,
        "t": "Where are you from, Alex?"
       },
       {
        "who": 1,
        "t": "I'm from Scotland. I was born ___ Edinburgh.",
        "opts": [
         {
          "t": "in",
          "ok": true,
          "why": "Город — *in Edinburgh*."
         },
         {
          "t": "at",
          "why": "*at* — school, work, home и адрес с номером. Город — *in*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And where do you live now?"
       },
       {
        "who": 1,
        "t": "We live ___ 14 Mill Road.",
        "opts": [
         {
          "t": "at",
          "ok": true,
          "why": "Адрес с номером дома — *at 14 Mill Road*."
         },
         {
          "t": "on",
          "why": "Адрес с номером дома — *at*: at 14 Mill Road."
         }
        ]
       },
       {
        "who": 0,
        "t": "Is your flat big?"
       },
       {
        "who": 1,
        "t": "Not very. It's ___ the second floor.",
        "opts": [
         {
          "t": "on",
          "ok": true,
          "why": "Этаж — *on the second floor*."
         },
         {
          "t": "in",
          "why": "Этаж — *on*, а не in."
         }
        ]
       },
       {
        "who": 0,
        "t": "What does your mum do?"
       },
       {
        "who": 1,
        "t": "She's a teacher, so she's ___ school all day too!",
        "opts": [
         {
          "t": "at",
          "ok": true,
          "why": "«В школе» — *at school*."
         },
         {
          "t": "on",
          "why": "*on* — «на» поверхности. «В школе» — *at school*."
         }
        ]
       }
      ],
      "why": "in Edinburgh, at 14 Mill Road, on the second floor, at school."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши предлог",
   "say": "Впиши at, in или on.",
   "hint": "*at* school / work / home и адрес с номером; *in* + город, страна, континент, а ещё in bed, in hospital, in the sky, in a picture; *on* the left / right, on the … floor.",
   "items": [
    {
     "q": "Is your brother still ___ hospital? — No, he's at home now.",
     "answers": [
      "in"
     ],
     "why": "«В больнице» (лечится) — *in hospital*.",
     "wrong": [
      {
       "a": [
        "at"
       ],
       "why": "Тот, кто лечится в больнице, — *in hospital*. Это выражение запоминаем."
      },
      {
       "a": [
        "on"
       ],
       "why": "*on* — «на». «В больнице» — *in hospital*."
      }
     ],
     "retry": {
      "q": "It's very late! Why aren't you ___ bed?",
      "answers": [
       "in"
      ],
      "why": "«В постели» — *in bed*.",
      "wrong": [
       {
        "a": [
         "at"
        ],
        "why": "«В постели» — *in bed*."
       },
       {
        "a": [
         "on"
        ],
        "why": "По-английски лежат *in bed* — «в постели»."
       }
      ]
     }
    },
    {
     "q": "Look! There's a plane ___ the sky.",
     "answers": [
      "in"
     ],
     "why": "«В небе» — *in the sky*.",
     "wrong": [
      {
       "a": [
        "on"
       ],
       "why": "«В небе» — *in the sky*."
      },
      {
       "a": [
        "at"
       ],
       "why": "«В небе» — *in the sky*."
      }
     ],
     "retry": {
      "q": "Look at this photo. Who's the boy ___ the picture?",
      "answers": [
       "in"
      ],
      "why": "«На картинке» — *in the picture*.",
      "wrong": [
       {
        "a": [
         "on"
        ],
        "why": "По-русски «на картинке», а по-английски *in the picture*."
       },
       {
        "a": [
         "at"
        ],
        "why": "«На картинке» — *in the picture*."
       }
      ]
     }
    },
    {
     "q": "The Eiffel Tower is ___ Paris.",
     "answers": [
      "in"
     ],
     "why": "Город — *in Paris*.",
     "wrong": [
      {
       "a": [
        "at"
       ],
       "why": "*at* — school, work, home и адрес с номером. Город — *in*."
      },
      {
       "a": [
        "on"
       ],
       "why": "*on* — the left, the right, этаж. Город — *in*."
      }
     ],
     "retry": {
      "q": "The river Nile is ___ Africa.",
      "answers": [
       "in"
      ],
      "why": "Континент — *in Africa*.",
      "wrong": [
       {
        "a": [
         "at"
        ],
        "why": "*at* — school, work, home и адрес с номером. Континент — *in*."
       },
       {
        "a": [
         "on"
        ],
        "why": "*on* — the left, the right, этаж. Континент — *in*."
       }
      ]
     }
    },
    {
     "q": "My aunt lives ___ 32 Green Street.",
     "answers": [
      "at"
     ],
     "why": "Адрес с номером дома — *at 32 Green Street*.",
     "wrong": [
      {
       "a": [
        "in"
       ],
       "why": "С адресом, где есть номер дома, — *at*."
      },
      {
       "a": [
        "on"
       ],
       "why": "С адресом, где есть номер дома, — *at*."
      }
     ],
     "retry": {
      "q": "Our school is ___ 5 Pushkin Street.",
      "answers": [
       "at"
      ],
      "why": "Адрес с номером дома — *at 5 Pushkin Street*.",
      "wrong": [
       {
        "a": [
         "in"
        ],
        "why": "С адресом, где есть номер дома, — *at*."
       },
       {
        "a": [
         "on"
        ],
        "why": "С адресом, где есть номер дома, — *at*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "at — school, work, home и адрес с номером; in — города, страны, континенты, bed, the sky.",
   "items": [
    {
     "q": "С четырьмя нужен *in*. Какое лишнее?",
     "cards": [
      {
       "t": "Italy",
       "why": "Страна — *in Italy*."
      },
      {
       "t": "bed",
       "why": "«В постели» — *in bed*."
      },
      {
       "t": "the sky",
       "why": "«В небе» — *in the sky*."
      },
      {
       "t": "home",
       "ok": true,
       "why": "«Дома» — *at home*, а не in."
      },
      {
       "t": "Asia",
       "why": "Континент — *in Asia*."
      }
     ],
     "why": "in Italy, in bed, in the sky, in Asia — но at home.",
     "retry": {
      "q": "С четырьмя нужен *at*. Какое лишнее?",
      "cards": [
       {
        "t": "school",
        "why": "«В школе» — *at school*."
       },
       {
        "t": "work",
        "why": "«На работе» — *at work*."
       },
       {
        "t": "London",
        "ok": true,
        "why": "Город — *in London*, а не at."
       },
       {
        "t": "home",
        "why": "«Дома» — *at home*."
       },
       {
        "t": "10 High Street",
        "why": "Адрес с номером дома — *at 10 High Street*."
       }
      ],
      "why": "at school, at work, at home, at 10 High Street — но in London."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки в рассказе",
   "hint": "*at* school / work / home и адрес с номером; *in* + город, страна, континент, а ещё in bed, in hospital, in the sky, in a picture; *on* the left / right, on the … floor.",
   "items": [
    {
     "task": "Нажми на все предлоги места, которые стоят *неправильно*.",
     "text": "My name is Sam and I live at London. Our flat is on the third floor, and my room is in the left. In the morning I'm at school, and Mum and Dad are on work. Today my little sister is in bed with a cold.",
     "ok": [
      7,
      20,
      34
     ],
     "notes": {
      "7": "Ошибка: город — *in London*.",
      "12": "*on the third floor* — верно: этаж.",
      "20": "Ошибка: «слева» — *on the left*.",
      "23": "*In the morning* — это время, а не место. Тут всё верно.",
      "27": "*at school* — верно.",
      "34": "Ошибка: «на работе» — *at work*.",
      "41": "*in bed* — верно: «в постели»."
     },
     "why": "Город — in London, «слева» — on the left, «на работе» — at work.",
     "retry": {
      "task": "Нажми на все предлоги места, которые стоят *неправильно*.",
      "text": "Grandpa lives in Scotland, in 7 Hill Road. His bedroom is on the first floor. He is always on home in the evening. He likes to look at the stars at the sky.",
      "ok": [
       4,
       18,
       30
      ],
      "notes": {
       "2": "*in Scotland* — верно: страна.",
       "4": "Ошибка: адрес с номером дома — *at 7 Hill Road*.",
       "11": "*on the first floor* — верно: этаж.",
       "18": "Ошибка: «дома» — *at home*.",
       "20": "*in the evening* — это время, а не место. Тут всё верно.",
       "27": "*look at* — «смотреть на». Это не предлог места, тут всё верно.",
       "30": "Ошибка: «в небе» — *in the sky*."
      },
      "why": "Адрес с номером — at 7 Hill Road, «дома» — at home, «в небе» — in the sky."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Как это сказать по-английски?",
   "say": "Соедини русское выражение с английским.",
   "hint": "Русское «на» — не всегда on: на работе — at work, на картинке — in the picture.",
   "items": [
    {
     "pairs": [
      {
       "l": "дома",
       "r": "at home",
       "why": "«Дома» — *at home*."
      },
      {
       "l": "в постели",
       "r": "in bed",
       "why": "«В постели» — *in bed*."
      },
      {
       "l": "в небе",
       "r": "in the sky",
       "why": "«В небе» — *in the sky*."
      },
      {
       "l": "слева",
       "r": "on the left",
       "why": "«Слева» — *on the left*."
      },
      {
       "l": "на работе",
       "r": "at work",
       "why": "«На работе» — *at work*."
      },
      {
       "l": "в Африке",
       "r": "in Africa",
       "why": "Континент — *in*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "в школе",
        "r": "at school",
        "why": "«В школе» — *at school*."
       },
       {
        "l": "в больнице",
        "r": "in hospital",
        "why": "«В больнице» — *in hospital*."
       },
       {
        "l": "на картинке",
        "r": "in the picture",
        "why": "«На картинке» — *in the picture*."
       },
       {
        "l": "справа",
        "r": "on the right",
        "why": "«Справа» — *on the right*."
       },
       {
        "l": "в Лондоне",
        "r": "in London",
        "why": "Город — *in*."
       },
       {
        "l": "на Грин-стрит, 5",
        "r": "at 5 Green Street",
        "why": "Адрес с номером дома — *at*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Где они?",
   "hint": "*at* school / work / home и адрес с номером; *in* + город, страна, континент, а ещё in bed, in hospital, in the sky, in a picture; *on* the left / right, on the … floor.",
   "items": [
    {
     "src": "Where's Tom? (дома)",
     "answers": [
      "He's at home.",
      "He is at home.",
      "Tom is at home.",
      "Tom's at home."
     ],
     "why": "«Дома» — *at home*.",
     "wrong": [
      {
       "a": [
        "He's in home.",
        "He is in home.",
        "Tom is in home."
       ],
       "why": "«Дома» — *at home*."
      },
      {
       "a": [
        "He's at the home.",
        "He is at the home.",
        "Tom is at the home."
       ],
       "why": "*at home* — без the."
      }
     ],
     "other": "Начни так: He's … или Tom is …",
     "retry": {
      "src": "Where's Mum? (на работе)",
      "answers": [
       "She's at work.",
       "She is at work.",
       "Mum is at work.",
       "Mum's at work."
      ],
      "why": "«На работе» — *at work*.",
      "wrong": [
       {
        "a": [
         "She's on work.",
         "She is on work.",
         "Mum is on work."
        ],
        "why": "По-русски «на работе», а по-английски *at work*."
       },
       {
        "a": [
         "She's in work.",
         "She is in work.",
         "Mum is in work."
        ],
        "why": "«На работе» — *at work*."
       }
      ],
      "other": "Начни так: She's … или Mum is …",
      "task": "Ответь полным предложением по подсказке в скобках."
     },
     "task": "Ответь полным предложением по подсказке в скобках."
    },
    {
     "src": "Where does your uncle live? (в Канаде — Canada)",
     "answers": [
      "He lives in Canada.",
      "My uncle lives in Canada."
     ],
     "why": "Страна — *in Canada*.",
     "wrong": [
      {
       "a": [
        "He lives at Canada.",
        "My uncle lives at Canada."
       ],
       "why": "*at* — school, work, home и адрес с номером. Страна — *in*."
      },
      {
       "a": [
        "He lives on Canada.",
        "My uncle lives on Canada."
       ],
       "why": "Страна — *in*."
      }
     ],
     "other": "Начни так: He lives …",
     "retry": {
      "src": "Where do penguins live? (в Антарктиде — Antarctica)",
      "answers": [
       "They live in Antarctica.",
       "Penguins live in Antarctica."
      ],
      "why": "Континент — *in Antarctica*.",
      "wrong": [
       {
        "a": [
         "They live at Antarctica.",
         "Penguins live at Antarctica."
        ],
        "why": "*at* — school, work, home и адрес с номером. Континент — *in*."
       },
       {
        "a": [
         "They live on Antarctica.",
         "Penguins live on Antarctica."
        ],
        "why": "Континент — *in*."
       }
      ],
      "other": "Начни так: They live …",
      "task": "Ответь полным предложением по подсказке в скобках."
     },
     "task": "Ответь полным предложением по подсказке в скобках."
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "in hospital, in bed — без the; on the left, on the right.",
   "items": [
    {
     "ru": "Мой брат сейчас в больнице.",
     "words": [
      "My",
      "brother",
      "is",
      "in",
      "hospital",
      "now"
     ],
     "extra": [
      "at"
     ],
     "answer": "My brother is in hospital now.",
     "why": "«В больнице» — *in hospital*.",
     "extraWhy": {
      "at": "Тот, кто лечится в больнице, — *in hospital*."
     },
     "other": "Начни с My brother is…",
     "retry": {
      "ru": "Почему ты ещё в постели?",
      "words": [
       "Why",
       "are",
       "you",
       "still",
       "in",
       "bed"
      ],
      "extra": [
       "on"
      ],
      "answer": "Why are you still in bed?",
      "why": "«В постели» — *in bed*.",
      "extraWhy": {
       "on": "«В постели» — *in bed*, а не on."
      },
      "other": "Начни с Why are you…"
     }
    },
    {
     "ru": "Ванная слева.",
     "words": [
      "The",
      "bathroom",
      "is",
      "on",
      "the",
      "left"
     ],
     "extra": [
      "at"
     ],
     "answer": "The bathroom is on the left.",
     "why": "«Слева» — *on the left*.",
     "extraWhy": {
      "at": "«Слева» — *on the left*, а не at."
     },
     "other": "Начни с The bathroom is…",
     "retry": {
      "ru": "Кухня справа.",
      "words": [
       "The",
       "kitchen",
       "is",
       "on",
       "the",
       "right"
      ],
      "extra": [
       "in"
      ],
      "answer": "The kitchen is on the right.",
      "why": "«Справа» — *on the right*.",
      "extraWhy": {
       "in": "«Справа» — *on the right*, а не in."
      },
      "other": "Начни с The kitchen is…"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверный предлог и впиши правильный.",
   "hint": "*at* school / work / home и адрес с номером; *in* + город, страна, континент, а ещё in bed, in hospital, in the sky, in a picture; *on* the left / right, on the … floor.",
   "items": [
    {
     "s": "Is your mum in work today?",
     "bad": 3,
     "fix": [
      "at"
     ],
     "why": "«На работе» — *at work*.",
     "wrong": [
      {
       "a": [
        "on"
       ],
       "why": "По-русски «на работе», а по-английски *at work*."
      }
     ],
     "retry": {
      "s": "My parents are on work now.",
      "bad": 3,
      "fix": [
       "at"
      ],
      "why": "«На работе» — *at work*.",
      "wrong": [
       {
        "a": [
         "in"
        ],
        "why": "«На работе» — *at work*."
       }
      ]
     }
    },
    {
     "s": "Who's that girl on the picture?",
     "bad": 3,
     "fix": [
      "in"
     ],
     "why": "«На картинке» — *in the picture*.",
     "wrong": [
      {
       "a": [
        "at"
       ],
       "why": "«На картинке» — *in the picture*."
      }
     ],
     "retry": {
      "s": "Look at the birds on the sky!",
      "bad": 4,
      "fix": [
       "in"
      ],
      "why": "«В небе» — *in the sky*.",
      "wrong": [
       {
        "a": [
         "at"
        ],
        "why": "«В небе» — *in the sky*."
       }
      ]
     }
    },
    {
     "s": "My best friend lives at Spain.",
     "bad": 4,
     "fix": [
      "in"
     ],
     "why": "Страна — *in Spain*.",
     "wrong": [
      {
       "a": [
        "on"
       ],
       "why": "Страна — *in*."
      }
     ],
     "retry": {
      "s": "The Amazon is at South America.",
      "bad": 3,
      "fix": [
       "in"
      ],
      "why": "Континент — *in South America*.",
      "wrong": [
       {
        "a": [
         "on"
        ],
        "why": "Континент — *in*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "*at* school / work / home и адрес с номером; *in* + город, страна, континент, а ещё in bed, in hospital, in the sky, in a picture; *on* the left / right, on the … floor.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "My grandparents live in Italy.",
       "ok": true,
       "why": "Здесь всё верно: страна — *in Italy*.",
       "brief": "Страна — *in*."
      },
      {
       "s": "Sorry, Dad is on work.",
       "ok": false,
       "why": "«На работе» — *at*: Sorry, Dad is *at* work.",
       "brief": "«На работе» — *at work*."
      },
      {
       "s": "The toilet is on the left.",
       "ok": true,
       "why": "Здесь всё верно: «слева» — *on the left*.",
       "brief": "«Слева» — *on the left*."
      },
      {
       "s": "There are two cats on this picture.",
       "ok": false,
       "why": "«На картинке» — *in*: There are two cats *in* this picture.",
       "brief": "«На картинке» — *in*."
      },
      {
       "s": "We live at 18 Park Road.",
       "ok": true,
       "why": "Здесь всё верно: адрес с номером дома — *at*.",
       "brief": "Адрес с номером — *at*."
      }
     ],
     "why": "at work, at home, at + адрес с номером; in + город, страна, in the picture; on the left / right.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Is Ann at home?",
        "ok": true,
        "why": "Здесь всё верно: «дома» — *at home*.",
        "brief": "«Дома» — *at home*."
       },
       {
        "s": "Paris is at France.",
        "ok": false,
        "why": "Страна — *in*: Paris is *in* France.",
        "brief": "Страна — *in*."
       },
       {
        "s": "There are a lot of stars in the sky tonight.",
        "ok": true,
        "why": "Здесь всё верно: «в небе» — *in the sky*.",
        "brief": "«В небе» — *in the sky*."
       },
       {
        "s": "Our flat is in the second floor.",
        "ok": false,
        "why": "Этаж — *on*: Our flat is *on* the second floor.",
        "brief": "Этаж — *on*."
       },
       {
        "s": "Lucy is in bed with a cold.",
        "ok": true,
        "why": "Здесь всё верно: «в постели» — *in bed*.",
        "brief": "«В постели» — *in bed*."
       }
      ],
      "why": "at home, in + страна, in the sky, in bed; этаж — on."
     }
    }
   ]
  }
 ]
};
