/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-past-simple-irregular",
 "grade": 4,
 "group": "7-9",
 "module": "Module 7 · Days to remember",
 "topic": "Past Simple",
 "title": "Past Simple: went, saw, made, had",
 "video": "7+/Past Simple irregular verbs.mp4",
 "memo": {
  "rule": "О прошлом обычно говорим с {o:-ed}: play → play{o:ed}. Но у *особых* глаголов прошлое — {p:совсем другое слово}. Его просто запоминаем.",
  "table": {
   "head": [
    "Сейчас",
    "Было"
   ],
   "rows": [
    [
     "go\nидти, ехать",
     "{p:went}\nпошёл, поехал"
    ],
    [
     "see\nвидеть",
     "{p:saw}\nувидел"
    ],
    [
     "make\nделать",
     "{p:made}\nсделал"
    ],
    [
     "have\nиметь, есть",
     "{p:had}\nбыло, съел"
    ]
   ]
  },
  "tables": [
   {
    "title": "Обычный и особый глагол",
    "head": [
     "",
     "Было"
    ],
    "rows": [
     [
      "*Обычный*",
      "We play{o:ed} games.\nМы играли в игры."
     ],
     [
      "*Особый*",
      "We {p:went} to the zoo.\nМы ходили в зоопарк."
     ]
    ]
   },
   {
    "title": "Для всех — одно и то же слово",
    "head": [
     "",
     "Было"
    ],
    "rows": [
     [
      "*I, you,\nwe, they*",
      "We {p:saw} a lion.\nМы видели льва."
     ],
     [
      "*he, she, it*",
      "Larry {p:saw} a lion.\nЛарри видел льва."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I goed to the park.",
    "good": "I went to the park.",
    "why": "*go* — особый: было — *went*."
   },
   {
    "bad": "Yesterday we see a film.",
    "good": "Yesterday we saw a film.",
    "why": "Вчера — значит, было: *saw*."
   },
   {
    "bad": "Mum maked a cake.",
    "good": "Mum made a cake.",
    "why": "*make* — особый: было — *made*."
   }
  ],
  "remember": "Особым глаголам {r:-ed} не нужно: go — {p:went}, see — {p:saw}, make — {p:made}, have — {p:had}.",
  "note": "Слова-подсказки «было»: *yesterday* — вчера, *last Sunday* — в прошлое воскресенье, *two days ago* — два дня назад.",
  "examples": [
   {
    "en": "We went to the zoo last Sunday.",
    "ru": "В прошлое воскресенье мы ходили в зоопарк."
   },
   {
    "en": "Larry saw a big elephant.",
    "ru": "Ларри увидел большого слона."
   },
   {
    "en": "Mum made a birthday cake.",
    "ru": "Мама испекла торт на день рождения."
   },
   {
    "en": "We had a lot of fun yesterday.",
    "ru": "Вчера нам было очень весело."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Сейчас — было",
   "say": "Соедини глагол с его формой «было».",
   "hint": "У обычных глаголов — *-ed*. У особых прошлое — совсем другое слово. Вспомни табличку.",
   "items": [
    {
     "pairs": [
      {
       "l": "go",
       "r": "went",
       "why": "go — особый глагол: было — *went*."
      },
      {
       "l": "see",
       "r": "saw",
       "why": "see — особый глагол: было — *saw*."
      },
      {
       "l": "make",
       "r": "made",
       "why": "make — особый глагол: было — *made*."
      },
      {
       "l": "have",
       "r": "had",
       "why": "have — особый глагол: было — *had*."
      },
      {
       "l": "play",
       "r": "played",
       "why": "play — обычный глагол: добавляем *-ed* — *played*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "go to the park",
        "r": "went to the park",
        "why": "go → *went*: went to the park — пошли в парк."
       },
       {
        "l": "see a film",
        "r": "saw a film",
        "why": "see → *saw*: saw a film — посмотрели фильм."
       },
       {
        "l": "make a cake",
        "r": "made a cake",
        "why": "make → *made*: made a cake — испекли торт."
       },
       {
        "l": "have fun",
        "r": "had fun",
        "why": "have → *had*: had fun — было весело."
       },
       {
        "l": "watch TV",
        "r": "watched TV",
        "why": "watch — обычный глагол, + *-ed*: watched TV."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Обычный или особый?",
   "say": "Разложи карточки по столбикам.",
   "hint": "Посмотри на конец глагола: есть *-ed* или слово совсем изменилось?",
   "items": [
    {
     "cols": [
      "Обычный: + {o:-ed}",
      "Особый: {p:другое слово}"
     ],
     "cards": [
      {
       "t": "played football",
       "c": 0,
       "why": "play + *-ed* = played — обычный глагол."
      },
      {
       "t": "visited Granny",
       "c": 0,
       "why": "visit + *-ed* = visited — обычный глагол."
      },
      {
       "t": "watched TV",
       "c": 0,
       "why": "watch + *-ed* = watched — обычный глагол."
      },
      {
       "t": "cooked dinner",
       "c": 0,
       "why": "cook + *-ed* = cooked — обычный глагол."
      },
      {
       "t": "went to the park",
       "c": 1,
       "why": "*went* — от go. Особое слово, без -ed."
      },
      {
       "t": "saw a lion",
       "c": 1,
       "why": "*saw* — от see. Особое слово, без -ed."
      },
      {
       "t": "made a cake",
       "c": 1,
       "why": "*made* — от make. Особое слово, без -ed."
      },
      {
       "t": "had fun",
       "c": 1,
       "why": "*had* — от have. Особое слово, без -ed."
      }
     ],
     "why": "У обычных глаголов на конце *-ed*: played, visited. Особые меняются целиком: go — went, see — saw, make — made, have — had.",
     "retry": {
      "cols": [
       "Обычный: + {o:-ed}",
       "Особый: {p:другое слово}"
      ],
      "cards": [
       {
        "t": "danced at the party",
        "c": 0,
        "why": "dance + *-d* = danced — обычный глагол."
       },
       {
        "t": "helped Mum",
        "c": 0,
        "why": "help + *-ed* = helped — обычный глагол."
       },
       {
        "t": "cleaned the room",
        "c": 0,
        "why": "clean + *-ed* = cleaned — обычный глагол."
       },
       {
        "t": "walked the dog",
        "c": 0,
        "why": "walk + *-ed* = walked — обычный глагол."
       },
       {
        "t": "went to the zoo",
        "c": 1,
        "why": "*went* — от go. Особое слово, без -ed."
       },
       {
        "t": "saw a clown",
        "c": 1,
        "why": "*saw* — от see. Особое слово, без -ed."
       },
       {
        "t": "made a card",
        "c": 1,
        "why": "*made* — от make. Особое слово, без -ed."
       },
       {
        "t": "had pizza",
        "c": 1,
        "why": "*had* — от have. Особое слово, без -ed."
       }
      ],
      "why": "У обычных глаголов на конце *-ed*: danced, helped. Особые меняются целиком: go — went, see — saw, make — made, have — had."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Нажми «Верно» или «Неверно» у каждого предложения.",
   "hint": "Слова *yesterday*, *last week*, *ago* — значит, было. А у особых глаголов *-ed* не бывает.",
   "items": [
    {
     "q": "Правильно ли сказано про то, что *было*?",
     "rows": [
      {
       "s": "Yesterday we goed to the park.",
       "ok": false,
       "why": "go — особый глагол: *went*. Правильно: Yesterday we went to the park.",
       "brief": "go — went."
      },
      {
       "s": "Lulu saw a big lion at the zoo.",
       "ok": true,
       "why": "see — особый глагол, было — *saw*. Так и написано.",
       "brief": "see — saw."
      },
      {
       "s": "Mum maked pancakes.",
       "ok": false,
       "why": "make — особый глагол: *made*. Правильно: Mum made pancakes.",
       "brief": "make — made."
      },
      {
       "s": "We had a lot of fun.",
       "ok": true,
       "why": "have — особый глагол, было — *had*. Так и написано.",
       "brief": "have — had."
      },
      {
       "s": "Last week Larry see a film.",
       "ok": false,
       "why": "Это было на прошлой неделе — нужно *saw*: Last week Larry saw a film.",
       "brief": "Было — saw."
      }
     ],
     "why": "Особые глаголы: go — went, see — saw, make — made, have — had. *-ed* к ним не добавляем.",
     "retry": {
      "q": "Правильно ли сказано про то, что *было*?",
      "rows": [
       {
        "s": "Two days ago Larry went to the zoo.",
        "ok": true,
        "why": "go — особый глагол, было — *went*. Так и написано.",
        "brief": "go — went."
       },
       {
        "s": "Yesterday Lulu haved a sandwich.",
        "ok": false,
        "why": "have — особый глагол: *had*. Правильно: Yesterday Lulu had a sandwich.",
        "brief": "have — had."
       },
       {
        "s": "We made a card for Granny.",
        "ok": true,
        "why": "make — особый глагол, было — *made*. Так и написано.",
        "brief": "make — made."
       },
       {
        "s": "Last Sunday we seed a clown.",
        "ok": false,
        "why": "see — особый глагол: *saw*. Правильно: Last Sunday we saw a clown.",
        "brief": "see — saw."
       },
       {
        "s": "Yesterday Dad go to work by bus.",
        "ok": false,
        "why": "Это было вчера — нужно *went*: Yesterday Dad went to work by bus.",
        "brief": "Было — went."
       }
      ],
      "why": "Особые глаголы: go — went, see — saw, make — made, have — had. *-ed* к ним не добавляем."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Весёлый день",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Всё это уже было. Какое прошлое у go, see, make, have?",
   "items": [
    {
     "names": [
      "Lulu",
      "Larry"
     ],
     "scene": "Ларри рассказывает Лулу про день рождения Тома.",
     "lines": [
      {
       "who": 0,
       "t": "Larry, where were you yesterday?"
      },
      {
       "who": 1,
       "t": "I was at Tom's birthday party. We ___ a lot of fun!",
       "opts": [
        {
         "t": "had",
         "why": "Это было вчера. have — особый глагол: было — *had*.",
         "ok": true
        },
        {
         "t": "have",
         "why": "*have* — это «сейчас». А праздник был вчера — *had*."
        },
        {
         "t": "haved",
         "why": "have — особый глагол, *-ed* к нему не добавляем. Было — *had*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What did you do there?"
      },
      {
       "who": 1,
       "t": "We played games and ___ a funny clown.",
       "opts": [
        {
         "t": "saw",
         "why": "Это было вчера. see — особый глагол: было — *saw*.",
         "ok": true
        },
        {
         "t": "see",
         "why": "*see* — это «вижу сейчас». А это было вчера — *saw*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! Was there a cake?"
      },
      {
       "who": 1,
       "t": "Yes! Tom's mum ___ a big chocolate cake.",
       "opts": [
        {
         "t": "made",
         "why": "Это было вчера. make — особый глагол: было — *made*.",
         "ok": true
        },
        {
         "t": "maked",
         "why": "make — особый глагол, *-ed* к нему не добавляем. Было — *made*."
        },
        {
         "t": "make",
         "why": "*make* — это «делаю сейчас». А торт испекли вчера — *made*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yum! I want a cake too!"
      }
     ],
     "why": "Вчера — значит, было: have — *had*, see — *saw*, make — *made*.",
     "retry": {
      "names": [
       "Granny",
       "Lulu"
      ],
      "scene": "Бабушка спрашивает Лулу про прошлое воскресенье.",
      "lines": [
       {
        "who": 0,
        "t": "Lulu, what did you do last Sunday?"
       },
       {
        "who": 1,
        "t": "I ___ to the zoo with Dad.",
        "opts": [
         {
          "t": "went",
          "why": "Это было в прошлое воскресенье. go — особый глагол: было — *went*.",
          "ok": true
         },
         {
          "t": "go",
          "why": "*go* — это «иду сейчас, хожу». А это было в воскресенье — *went*."
         },
         {
          "t": "goed",
          "why": "go — особый глагол, *-ed* к нему не добавляем. Было — *went*."
         }
        ]
       },
       {
        "who": 0,
        "t": "How nice! What animals were there?"
       },
       {
        "who": 1,
        "t": "Lots! We ___ a baby elephant.",
        "opts": [
         {
          "t": "saw",
          "why": "Это было в воскресенье. see — особый глагол: было — *saw*.",
          "ok": true
         },
         {
          "t": "seed",
          "why": "see — особый глагол, *-ed* к нему не добавляем. Было — *saw*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you have lunch there?"
       },
       {
        "who": 1,
        "t": "Yes, we ___ pizza. It was great!",
        "opts": [
         {
          "t": "had",
          "why": "Это было в воскресенье. have — особый глагол: было — *had*.",
          "ok": true
         },
         {
          "t": "have",
          "why": "*have* — это «сейчас». А обед был в воскресенье — *had*."
         }
        ]
       }
      ],
      "why": "В прошлое воскресенье — значит, было: go — *went*, see — *saw*, have — *had*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Это было в прошлом, а глагол здесь особый. Какое у него слово «было»?",
   "items": [
    {
     "ru": "В прошлое воскресенье мы ходили в зоопарк.",
     "words": [
      "we",
      "went",
      "to",
      "the",
      "zoo",
      "last",
      "Sunday"
     ],
     "extra": [
      "go"
     ],
     "answer": "We went to the zoo last Sunday.",
     "alt": [
      "Last Sunday we went to the zoo."
     ],
     "why": "Это было в прошлое воскресенье — *went* (go → went).",
     "extraWhy": {
      "go": "*go* — «хожу, иду сейчас». А это было в воскресенье — *went*."
     },
     "retry": {
      "ru": "Вчера мама испекла торт.",
      "words": [
       "Mum",
       "made",
       "a",
       "cake",
       "yesterday"
      ],
      "extra": [
       "make"
      ],
      "answer": "Mum made a cake yesterday.",
      "alt": [
       "Yesterday Mum made a cake."
      ],
      "why": "Это было вчера — *made* (make → made).",
      "extraWhy": {
       "make": "*make* — «делаю сейчас». А торт испекли вчера — *made*."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди особые глаголы",
   "say": "Прочитай рассказ и отметь глаголы.",
   "hint": "Ищи глаголы о прошлом, у которых на конце нет *-ed*.",
   "items": [
    {
     "task": "Нажми на все *особые* глаголы — те, у которых прошлое без *-ed*.",
     "text": "Last Saturday we visited Granny. We went to her house by car. Mum made a big cake. We played games and had a lot of fun. Granny saw our presents and smiled.",
     "ok": [
      6,
      13,
      21,
      27
     ],
     "notes": {
      "6": "*went* — от go.",
      "13": "*made* — от make.",
      "21": "*had* — от have.",
      "27": "*saw* — от see.",
      "3": "*visited* — обычный глагол: visit + -ed. Он не особый.",
      "18": "*played* — обычный глагол: play + -ed. Он не особый.",
      "31": "*smiled* — обычный глагол: smile + -d. Он не особый."
     },
     "why": "Особые: went (go), made (make), had (have), saw (see). А visited, played, smiled — обычные, с -ed.",
     "retry": {
      "task": "Нажми на все *особые* глаголы — те, у которых прошлое без *-ed*.",
      "text": "Yesterday Larry and Lulu went to the park. They played football and saw a little dog. Lulu had a sandwich. In the evening they made a card for Mum and watched TV.",
      "ok": [
       4,
       12,
       17,
       24
      ],
      "notes": {
       "4": "*went* — от go.",
       "12": "*saw* — от see.",
       "17": "*had* — от have.",
       "24": "*made* — от make.",
       "9": "*played* — обычный глагол: play + -ed. Он не особый.",
       "30": "*watched* — обычный глагол: watch + -ed. Он не особый."
      },
      "why": "Особые: went (go), saw (see), had (have), made (make). А played и watched — обычные, с -ed."
     }
    }
   ]
  }
 ]
};
