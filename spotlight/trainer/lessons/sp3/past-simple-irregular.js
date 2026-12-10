/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-past-simple-irregular",
 "grade": 3,
 "group": "7-9",
 "module": "Module 5 · Furry friends!",
 "topic": "Past Simple",
 "title": "went, saw, came — особые глаголы",
 "video": "7+/Past Simple irregular verbs.mp4",
 "memo": {
  "rule": "Про то, что *было*, обычно добавляем {o:-ed}: play → play{o:ed}. Но у *особых глаголов* прошлое — {p:совсем другое слово}.",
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
     "come\nприходить",
     "{p:came}\nпришёл"
    ],
    [
     "see\nвидеть",
     "{p:saw}\nувидел"
    ],
    [
     "have\nиметь, есть",
     "{p:had}\nбыло у меня, съел"
    ],
    [
     "get\nполучать",
     "{p:got}\nполучил"
    ],
    [
     "find\nнаходить",
     "{p:found}\nнашёл"
    ],
    [
     "make\nделать",
     "{p:made}\nсделал"
    ],
    [
     "say\nговорить",
     "{p:said}\nсказал"
    ],
    [
     "tell\nрассказывать",
     "{p:told}\nрассказал"
    ]
   ]
  },
  "tables": [
   {
    "title": "Для всех одно и то же слово",
    "head": [
     "",
     "Было"
    ],
    "rows": [
     [
      "*I, you,\nwe, they*",
      "We {p:went} to the zoo.\nМы ходили в зоопарк."
     ],
     [
      "*he, she, it*",
      "Lulu {p:went} to the zoo.\nЛулу ходила в зоопарк."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I goed to the zoo.",
    "good": "I went to the zoo.",
    "why": "*go* — особый: было — *went*."
   },
   {
    "bad": "Yesterday I see a frog.",
    "good": "Yesterday I saw a frog.",
    "why": "Вчера — значит, было: *saw*."
   },
   {
    "bad": "Larry finded a ball.",
    "good": "Larry found a ball.",
    "why": "*find* — особый: было — *found*."
   }
  ],
  "remember": "Особым глаголам {r:-ed} не нужно! Их прошлое просто запоминаем: go — {p:went}, see — {p:saw}, have — {p:had}.",
  "note": "Слова-подсказки «было»: *yesterday* — вчера, *last week* — на прошлой неделе, *two days ago* — два дня назад.",
  "examples": [
   {
    "en": "We went to the zoo yesterday.",
    "ru": "Вчера мы ходили в зоопарк."
   },
   {
    "en": "Larry saw a big chimp.",
    "ru": "Ларри увидел большого шимпанзе."
   },
   {
    "en": "Lulu found a little frog in the garden.",
    "ru": "Лулу нашла в саду маленькую лягушку."
   },
   {
    "en": "Nanny Shine told us a funny story.",
    "ru": "Нэнни Шайн рассказала нам смешную историю."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Сейчас и было",
   "say": "Соедини глагол с его прошлым.",
   "hint": "У особых глаголов нет *-ed*: прошлое — другое слово. Подсмотри в табличку памятки.",
   "items": [
    {
     "pairs": [
      {
       "l": "go",
       "r": "went",
       "why": "go — *went*: «пошёл, поехал»."
      },
      {
       "l": "see",
       "r": "saw",
       "why": "see — *saw*: «увидел»."
      },
      {
       "l": "come",
       "r": "came",
       "why": "come — *came*: «пришёл»."
      },
      {
       "l": "have",
       "r": "had",
       "why": "have — *had*: «было у меня»."
      },
      {
       "l": "find",
       "r": "found",
       "why": "find — *found*: «нашёл»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "say",
        "r": "said",
        "why": "say — *said*: «сказал»."
       },
       {
        "l": "tell",
        "r": "told",
        "why": "tell — *told*: «рассказал»."
       },
       {
        "l": "get",
        "r": "got",
        "why": "get — *got*: «получил»."
       },
       {
        "l": "make",
        "r": "made",
        "why": "make — *made*: «сделал»."
       },
       {
        "l": "have",
        "r": "had",
        "why": "have — *had*: «было у меня»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "-ed или особый?",
   "say": "Как сказать про вчера? Разложи глаголы по столбикам.",
   "hint": "Особых глаголов у нас девять: go, come, see, have, get, find, make, say, tell. Всем остальным — *-ed*.",
   "items": [
    {
     "cols": [
      "Просто + *-ed*",
      "Особый глагол"
     ],
     "why": "Обычные глаголы получают *-ed*: played, watched, jumped. Особые меняются целиком: went, saw, had.",
     "cards": [
      {
       "t": "play",
       "c": 0,
       "why": "play → *played*: обычный глагол, просто *-ed*."
      },
      {
       "t": "go",
       "c": 1,
       "why": "go → *went*: особый глагол, *-ed* не нужно."
      },
      {
       "t": "watch",
       "c": 0,
       "why": "watch → *watched*: обычный глагол, просто *-ed*."
      },
      {
       "t": "see",
       "c": 1,
       "why": "see → *saw*: особый глагол, *-ed* не нужно."
      },
      {
       "t": "jump",
       "c": 0,
       "why": "jump → *jumped*: обычный глагол, просто *-ed*."
      },
      {
       "t": "have",
       "c": 1,
       "why": "have → *had*: особый глагол, *-ed* не нужно."
      }
     ],
     "retry": {
      "cols": [
       "Просто + *-ed*",
       "Особый глагол"
      ],
      "why": "Обычные глаголы получают *-ed*: danced, helped, visited. Особые меняются целиком: came, found, made.",
      "cards": [
       {
        "t": "dance",
        "c": 0,
        "why": "dance → *danced*: обычный глагол, на конце *-ed* (e уже есть — добавляем только d)."
       },
       {
        "t": "come",
        "c": 1,
        "why": "come → *came*: особый глагол, *-ed* не нужно."
       },
       {
        "t": "help",
        "c": 0,
        "why": "help → *helped*: обычный глагол, просто *-ed*."
       },
       {
        "t": "find",
        "c": 1,
        "why": "find → *found*: особый глагол, *-ed* не нужно."
       },
       {
        "t": "visit",
        "c": 0,
        "why": "visit → *visited*: обычный глагол, просто *-ed*."
       },
       {
        "t": "make",
        "c": 1,
        "why": "make → *made*: особый глагол, *-ed* не нужно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Вчера в зоопарке",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Всё это уже было. Особые глаголы *-ed* не берут: go — went, see — saw, say — said, have — had.",
   "items": [
    {
     "names": [
      "Nanny Shine",
      "Larry"
     ],
     "scene": "Ларри рассказывает Нэнни Шайн про вчерашний день.",
     "lines": [
      {
       "who": 0,
       "t": "Hello, Larry! Tell me about yesterday!"
      },
      {
       "who": 1,
       "t": "Lulu and I ___ to the zoo!",
       "opts": [
        {
         "t": "went",
         "ok": true,
         "why": "Это было — *went*: ходили."
        },
        {
         "t": "goed",
         "why": "go — особый глагол, *-ed* к нему не добавляем. Было — *went*."
        },
        {
         "t": "go",
         "why": "*go* — так говорят про «сейчас, обычно». А это уже было — *went*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wow! And the animals?"
      },
      {
       "who": 1,
       "t": "We ___ a big chimp and a funny parrot.",
       "opts": [
        {
         "t": "saw",
         "ok": true,
         "why": "Это было — *saw*: видели."
        },
        {
         "t": "seed",
         "why": "see — особый глагол, *-ed* к нему не добавляем. Было — *saw*."
        },
        {
         "t": "see",
         "why": "*see* — так говорят про «сейчас, обычно». А это уже было — *saw*."
        }
       ]
      },
      {
       "who": 0,
       "t": "A funny parrot? Ha-ha!"
      },
      {
       "who": 1,
       "t": "Yes! The parrot ___ \"Hello, Larry!\"",
       "opts": [
        {
         "t": "said",
         "ok": true,
         "why": "Это было — *said*: сказал."
        },
        {
         "t": "sayed",
         "why": "say — особый глагол, *-ed* к нему не добавляем. Было — *said*."
        },
        {
         "t": "says",
         "why": "*says* — так говорят про «сейчас, обычно». А это уже было — *said*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! And Lulu?"
      },
      {
       "who": 1,
       "t": "Lulu ___ a big ice cream. It was yummy!",
       "opts": [
        {
         "t": "had",
         "ok": true,
         "why": "Это было — *had*: съела."
        },
        {
         "t": "haved",
         "why": "have — особый глагол, *-ed* к нему не добавляем. Было — *had*."
        },
        {
         "t": "has",
         "why": "*has* — так говорят про «сейчас». А это уже было — *had*."
        }
       ]
      }
     ],
     "why": "Про то, что было: went, saw, said, had. *-ed* у особых глаголов не бывает.",
     "retry": {
      "names": [
       "Larry",
       "Lulu"
      ],
      "scene": "Лулу рассказывает Ларри, как ездила к бабушке на ферму.",
      "lines": [
       {
        "who": 0,
        "t": "Lulu, where were you last week?"
       },
       {
        "who": 1,
        "t": "I ___ to Granny's farm!",
        "opts": [
         {
          "t": "went",
          "ok": true,
          "why": "Это было — *went*: ездила."
         },
         {
          "t": "goed",
          "why": "go — особый глагол, *-ed* к нему не добавляем. Было — *went*."
         },
         {
          "t": "go",
          "why": "*go* — так говорят про «сейчас, обычно». А это уже было — *went*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! Tell me about it!"
       },
       {
        "who": 1,
        "t": "I ___ a baby rabbit in the garden.",
        "opts": [
         {
          "t": "found",
          "ok": true,
          "why": "Это было — *found*: нашла."
         },
         {
          "t": "finded",
          "why": "find — особый глагол, *-ed* к нему не добавляем. Было — *found*."
         },
         {
          "t": "find",
          "why": "*find* — так говорят про «сейчас, обычно». А это уже было — *found*."
         }
        ]
       },
       {
        "who": 0,
        "t": "A baby rabbit? Wow!"
       },
       {
        "who": 1,
        "t": "And Granny ___ a cake for me.",
        "opts": [
         {
          "t": "made",
          "ok": true,
          "why": "Это было — *made*: испекла, сделала."
         },
         {
          "t": "maked",
          "why": "make — особый глагол, *-ed* к нему не добавляем. Было — *made*."
         },
         {
          "t": "makes",
          "why": "*makes* — так говорят про «обычно». А это уже было — *made*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yummy! I like Granny's cakes!"
       },
       {
        "who": 1,
        "t": "Then Grandpa ___ me a funny story.",
        "opts": [
         {
          "t": "told",
          "ok": true,
          "why": "Это было — *told*: рассказал."
         },
         {
          "t": "telled",
          "why": "tell — особый глагол, *-ed* к нему не добавляем. Было — *told*."
         },
         {
          "t": "tells",
          "why": "*tells* — так говорят про «обычно». А это уже было — *told*."
         }
        ]
       }
      ],
      "why": "Про то, что было: went, found, made, told. *-ed* у особых глаголов не бывает."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди, что было",
   "hint": "Ищи глаголы-«было»: у особых глаголов это другое слово (go — went, see — saw). Слова-подсказки вроде *yesterday* — не глаголы.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые рассказывают о том, что *было*.",
     "text": "Yesterday Larry and Lulu went to the park. They saw a little tortoise. Lulu likes tortoises. Larry got a new ball.",
     "ok": [
      4,
      9,
      17
     ],
     "notes": {
      "4": "*went* — было: go → went, «пошли».",
      "9": "*saw* — было: see → saw, «увидели».",
      "17": "*got* — было: get → got, «получил».",
      "14": "*likes* — «любит» вообще, сейчас. Это не про вчера.",
      "0": "*Yesterday* — «вчера», слово-подсказка. Но это не глагол."
     },
     "why": "Было: went, saw, got — особые глаголы без -ed. А likes — про «сейчас, всегда».",
     "retry": {
      "task": "Нажми на все глаголы, которые рассказывают о том, что *было*.",
      "text": "Last week Nanny Shine came to the farm. She had a big bag. She likes horses. She told the children about them.",
      "ok": [
       4,
       9,
       17
      ],
      "notes": {
       "4": "*came* — было: come → came, «пришла».",
       "9": "*had* — было: have → had, «была у неё».",
       "17": "*told* — было: tell → told, «рассказала».",
       "14": "*likes* — «любит» вообще, сейчас. Это не про прошлую неделю.",
       "0": "*Last week* — «на прошлой неделе», это подсказка. Но это не глагол.",
       "1": "*last week* — «на прошлой неделе», это подсказка. Но это не глагол."
      },
      "why": "Было: came, had, told — особые глаголы без -ed. А likes — про «сейчас, всегда»."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Так говорят?",
   "hint": "Если это было — нужно прошлое. У особых глаголов оно без *-ed*: went, saw, came, found, had.",
   "items": [
    {
     "q": "Правильно ли сказано про то, что *было*?",
     "rows": [
      {
       "s": "Yesterday I goed to the zoo.",
       "ok": false,
       "why": "go — особый глагол: *went*. Правильно: Yesterday I went to the zoo.",
       "brief": "go — went."
      },
      {
       "s": "Larry found a frog in the garden.",
       "ok": true,
       "why": "find — особый глагол, было — *found*. Так и написано.",
       "brief": "find — found."
      },
      {
       "s": "Last week Lulu see a parrot.",
       "ok": false,
       "why": "Это было на прошлой неделе — нужно *saw*: Last week Lulu saw a parrot.",
       "brief": "Было — saw."
      },
      {
       "s": "Chuckles had a banana yesterday.",
       "ok": true,
       "why": "have — особый глагол, было — *had*. Так и написано.",
       "brief": "have — had."
      },
      {
       "s": "Two days ago Granny comed to us.",
       "ok": false,
       "why": "come — особый глагол: *came*. Правильно: Two days ago Granny came to us.",
       "brief": "come — came."
      }
     ],
     "why": "Особые глаголы: go — went, see — saw, come — came, find — found, have — had.",
     "retry": {
      "q": "Правильно ли сказано про то, что *было*?",
      "rows": [
       {
        "s": "Yesterday we went to the park.",
        "ok": true,
        "why": "go — особый глагол, было — *went*. Так и написано.",
        "brief": "go — went."
       },
       {
        "s": "Lulu maked a cake last week.",
        "ok": false,
        "why": "make — особый глагол: *made*. Правильно: Lulu made a cake last week.",
        "brief": "make — made."
       },
       {
        "s": "Larry telled us a funny story.",
        "ok": false,
        "why": "tell — особый глагол: *told*. Правильно: Larry told us a funny story.",
        "brief": "tell — told."
       },
       {
        "s": "Nanny Shine said \"Good morning!\" to us.",
        "ok": true,
        "why": "say — особый глагол, было — *said*. Так и написано.",
        "brief": "say — said."
       },
       {
        "s": "Two days ago I get a new pet.",
        "ok": false,
        "why": "Это было два дня назад — нужно *got*: Two days ago I got a new pet.",
        "brief": "Было — got."
       }
      ],
      "why": "Особые глаголы: go — went, make — made, tell — told, say — said, get — got."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Это было — значит, нужен глагол-«было». У особых глаголов это другое слово: see — saw, tell — told.",
   "items": [
    {
     "ru": "Вчера мы видели смешного шимпанзе.",
     "words": [
      "we",
      "saw",
      "a",
      "funny",
      "chimp",
      "yesterday"
     ],
     "extra": [
      "see"
     ],
     "answer": "We saw a funny chimp yesterday.",
     "alt": [
      "Yesterday we saw a funny chimp."
     ],
     "why": "Это было вчера — *saw* (see → saw).",
     "extraWhy": {
      "see": "*see* — «вижу сейчас». А это было вчера — *saw*."
     },
     "retry": {
      "ru": "Вчера Лулу нашла маленькую лягушку.",
      "words": [
       "Lulu",
       "found",
       "a",
       "little",
       "frog",
       "yesterday"
      ],
      "extra": [
       "find"
      ],
      "answer": "Lulu found a little frog yesterday.",
      "alt": [
       "Yesterday Lulu found a little frog."
      ],
      "why": "Это было вчера — *found* (find → found).",
      "extraWhy": {
       "find": "*find* — «находить» сейчас. А это было вчера — *found*."
      }
     }
    },
    {
     "ru": "Нэнни Шайн рассказала смешную историю.",
     "words": [
      "Nanny Shine",
      "told",
      "a",
      "funny",
      "story"
     ],
     "extra": [
      "telled"
     ],
     "answer": "Nanny Shine told a funny story.",
     "why": "tell — особый глагол: было — *told*.",
     "extraWhy": {
      "telled": "tell — особый глагол, *-ed* не добавляем. Было — *told*."
     },
     "retry": {
      "ru": "Ларри испёк большой торт для Лулу.",
      "words": [
       "Larry",
       "made",
       "a",
       "big",
       "cake",
       "for",
       "Lulu"
      ],
      "extra": [
       "maked"
      ],
      "answer": "Larry made a big cake for Lulu.",
      "why": "make — особый глагол: было — *made*.",
      "extraWhy": {
       "maked": "make — особый глагол, *-ed* не добавляем. Было — *made*."
      }
     }
    }
   ]
  }
 ]
};
