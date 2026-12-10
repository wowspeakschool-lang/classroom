/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-present-simple-vs-continuous",
 "grade": 4,
 "group": "7-9",
 "module": "Module 4 · At the zoo!",
 "topic": "Present Simple vs Present Continuous",
 "title": "Every day или now? he eats / he is eating",
 "video": "7+/Present Simple vs Present Continuous.mp4",
 "memo": {
  "rule": "Что бывает *всегда, каждый день* — {b:eats}. Что происходит *прямо сейчас* — {o:is eating}.",
  "table": {
   "head": [
    "",
    "{b:Каждый день}",
    "{o:Сейчас}"
   ],
   "rows": [
    [
     "Слова-подсказки",
     "{p:every day}\n{p:every morning}\n{p:on Sundays}",
     "{p:now}\n{p:at the moment}\n{p:Look!}"
    ],
    [
     "He / She / It",
     "The monkey {b:eats} bananas every day.\nОбезьяна ест бананы каждый день.",
     "Look! The monkey {o:is eating} a banana.\nСмотри! Обезьяна ест банан."
    ],
    [
     "I / We / They",
     "We {b:visit} the zoo on Sundays.\nМы ходим в зоопарк по воскресеньям.",
     "We {o:are watching} the lions now.\nМы сейчас смотрим на львов."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Look! The kangaroo jumps.",
    "good": "Look! The kangaroo is jumping.",
    "why": "*Look!* — это сейчас: is jump*ing*."
   },
   {
    "bad": "The giraffe is eating leaves every day.",
    "good": "The giraffe eats leaves every day.",
    "why": "*every day* — это всегда: eat*s*."
   }
  ],
  "remember": "Сначала найди слово-подсказку: {p:every day} → {b:eats}; {p:now}, {p:Look!} → {o:is eating}.",
  "note": "По-русски и там и там «ест», а по-английски — две разные формы.",
  "examples": [
   {
    "en": "Monkeys climb trees every day.",
    "ru": "Обезьяны лазают по деревьям каждый день."
   },
   {
    "en": "Look! The monkey is climbing a tree.",
    "ru": "Смотри! Обезьяна лезет на дерево."
   },
   {
    "en": "The elephant drinks a lot of water every day.",
    "ru": "Слон пьёт много воды каждый день."
   },
   {
    "en": "The elephant is drinking water at the moment.",
    "ru": "Слон сейчас пьёт воду."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Каждый день или сейчас?",
   "say": "Разложи слова-подсказки по столбикам.",
   "hint": "Если это бывает всегда, много раз — *каждый день*. Если прямо в эту минуту — *сейчас*.",
   "items": [
    {
     "cols": [
      "*Каждый день* (he eats)",
      "*Сейчас* (he is eating)"
     ],
     "why": "every day, every morning, on Sundays — это всегда: he eat*s*. now, at the moment, Look! — сейчас: he *is* eat*ing*.",
     "cards": [
      {
       "t": "every day",
       "c": 0,
       "why": "*every day* — «каждый день», это всегда: he eats."
      },
      {
       "t": "now",
       "c": 1,
       "why": "*now* — «сейчас»: he is eating."
      },
      {
       "t": "at the moment",
       "c": 1,
       "why": "*at the moment* — «в данный момент», это сейчас: he is eating."
      },
      {
       "t": "every morning",
       "c": 0,
       "why": "*every morning* — «каждое утро», это всегда: he eats."
      },
      {
       "t": "Look!",
       "c": 1,
       "why": "*Look!* — «Смотри!»: это происходит прямо сейчас: he is eating."
      },
      {
       "t": "on Sundays",
       "c": 0,
       "why": "*on Sundays* — «по воскресеньям», это всегда: he eats."
      }
     ],
     "retry": {
      "cols": [
       "*Каждый день* (he eats)",
       "*Сейчас* (he is eating)"
      ],
      "why": "every evening, every week, on Mondays — это всегда: he eat*s*. now, at the moment, Listen! — сейчас: he *is* eat*ing*.",
      "cards": [
       {
        "t": "every evening",
        "c": 0,
        "why": "*every evening* — «каждый вечер», это всегда: he eats."
       },
       {
        "t": "Listen!",
        "c": 1,
        "why": "*Listen!* — «Послушай!»: это происходит прямо сейчас: he is eating."
       },
       {
        "t": "on Mondays",
        "c": 0,
        "why": "*on Mondays* — «по понедельникам», это всегда: he eats."
       },
       {
        "t": "at the moment",
        "c": 1,
        "why": "*at the moment* — «в данный момент», это сейчас: he is eating."
       },
       {
        "t": "every week",
        "c": 0,
        "why": "*every week* — «каждую неделю», это всегда: he eats."
       },
       {
        "t": "now",
        "c": 1,
        "why": "*now* — «сейчас»: he is eating."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В зоопарке",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "*Look!*, *now*, *at the moment* — сейчас: is / are + *-ing*. *every day*, *every morning* — всегда: eat, eats.",
   "items": [
    {
     "names": [
      "Lulu",
      "Dad"
     ],
     "scene": "Лулу и папа в зоопарке. Лулу смотрит на зверей, а папа рассказывает, что они делают каждый день.",
     "lines": [
      {
       "who": 0,
       "t": "Look, Dad! The monkey ___ a banana!",
       "opts": [
        {
         "t": "is eating",
         "ok": true,
         "why": "*Look!* — это прямо сейчас: is eat*ing*."
        },
        {
         "t": "eats",
         "why": "*eats* — так говорим про то, что бывает всегда. А тут *Look!* — сейчас: *is eating*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes! Monkeys ___ bananas every day.",
       "opts": [
        {
         "t": "eat",
         "ok": true,
         "why": "*every day* — это всегда. Monkeys (они) — *eat*."
        },
        {
         "t": "are eating",
         "why": "*are eating* — это прямо сейчас. А *every day* — всегда: Monkeys *eat*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And look at the hippo! It ___ now.",
       "opts": [
        {
         "t": "is sleeping",
         "ok": true,
         "why": "*now* — сейчас: is sleep*ing*."
        },
        {
         "t": "sleeps",
         "why": "*sleeps* — про то, что бывает всегда. А тут *now* — сейчас: *is sleeping*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Hippos ___ a lot every day.",
       "opts": [
        {
         "t": "sleep",
         "ok": true,
         "why": "*every day* — это всегда. Hippos (они) — *sleep*."
        },
        {
         "t": "are sleeping",
         "why": "*are sleeping* — это прямо сейчас. А *every day* — всегда: Hippos *sleep*."
        }
       ]
      }
     ],
     "why": "Всегда, каждый день — одно слово: eat, eat*s*. Прямо сейчас (now, Look!) — *is / are* + глагол с *-ing*: is eating.",
     "retry": {
      "names": [
       "Larry",
       "Grandpa"
      ],
      "scene": "Ларри и дедушка в зоопарке. Ларри смотрит на зверей, а дедушка рассказывает, что они делают каждый день.",
      "lines": [
       {
        "who": 0,
        "t": "Grandpa, look! The kangaroo ___!",
        "opts": [
         {
          "t": "is jumping",
          "ok": true,
          "why": "*Look!* — это прямо сейчас: is jump*ing*."
         },
         {
          "t": "jumps",
          "why": "*jumps* — про то, что бывает всегда. А тут *look!* — сейчас: *is jumping*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! Kangaroos ___ every day.",
        "opts": [
         {
          "t": "jump",
          "ok": true,
          "why": "*every day* — это всегда. Kangaroos (они) — *jump*."
         },
         {
          "t": "are jumping",
          "why": "*are jumping* — это прямо сейчас. А *every day* — всегда: Kangaroos *jump*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And the penguins ___ fish at the moment.",
        "opts": [
         {
          "t": "are eating",
          "ok": true,
          "why": "*at the moment* — сейчас: are eat*ing*."
         },
         {
          "t": "eat",
          "why": "*eat* — про то, что бывает всегда. А тут *at the moment* — сейчас: *are eating*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, they ___ fish every morning.",
        "opts": [
         {
          "t": "eat",
          "ok": true,
          "why": "*every morning* — это всегда. They — *eat*."
         },
         {
          "t": "are eating",
          "why": "*are eating* — это прямо сейчас. А *every morning* — всегда: they *eat*."
         }
        ]
       }
      ],
      "why": "Всегда, каждый день — одно слово: eat, eat*s*. Прямо сейчас (now, Look!) — *is / are* + глагол с *-ing*: is eating."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "say": "Посмотри на каждое предложение.",
   "hint": "Найди слово-подсказку: *every day* — всегда, *now* или *Look!* — сейчас.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Look! The giraffe is eating leaves.",
       "ok": true,
       "why": "*Look!* — сейчас: is eat*ing*. Всё верно.",
       "brief": "*Look!* → is eat*ing*."
      },
      {
       "s": "Crocodiles are sleeping every afternoon.",
       "ok": false,
       "why": "*every afternoon* — это всегда. Правильно: Crocodiles *sleep* every afternoon.",
       "brief": "*every afternoon* → *sleep*."
      },
      {
       "s": "The lion is sleeping now.",
       "ok": true,
       "why": "*now* — сейчас: is sleep*ing*. Всё верно.",
       "brief": "*now* → is sleep*ing*."
      },
      {
       "s": "Look! The bear climbs a tree.",
       "ok": false,
       "why": "*Look!* — это сейчас. Правильно: The bear *is climbing* a tree.",
       "brief": "*Look!* → is climb*ing*."
      },
      {
       "s": "The elephant drinks water every day.",
       "ok": true,
       "why": "*every day* — всегда: drink*s*. Всё верно.",
       "brief": "*every day* → drink*s*."
      }
     ],
     "why": "Всегда, каждый день — одно слово: eat, eat*s*. Прямо сейчас (now, Look!) — *is / are* + глагол с *-ing*: is eating.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "The dolphins are swimming now.",
        "ok": true,
        "why": "*now* — сейчас: *are swimming*. Всё верно.",
        "brief": "*now* → *are swimming*."
       },
       {
        "s": "Look! The kangaroo jumps.",
        "ok": false,
        "why": "*Look!* — это сейчас. Правильно: The kangaroo *is jumping*.",
        "brief": "*Look!* → is jump*ing*."
       },
       {
        "s": "Monkeys climb trees every day.",
        "ok": true,
        "why": "*every day* — всегда: climb. Всё верно.",
        "brief": "*every day* → climb."
       },
       {
        "s": "Penguins are eating fish every morning.",
        "ok": false,
        "why": "*every morning* — это всегда. Правильно: Penguins *eat* fish every morning.",
        "brief": "*every morning* → *eat*."
       },
       {
        "s": "The zebra is sleeping at the moment.",
        "ok": true,
        "why": "*at the moment* — сейчас: is sleep*ing*. Всё верно.",
        "brief": "*at the moment* → is sleep*ing*."
       }
      ],
      "why": "Всегда, каждый день — одно слово: eat, eat*s*. Прямо сейчас (now, Look!) — *is / are* + глагол с *-ing*: is eating."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Сначала найди слово-подсказку: *now* — is / are + *-ing*; *every day* — без is / are.",
   "items": [
    {
     "ru": "Слон сейчас пьёт воду.",
     "words": [
      "the",
      "elephant",
      "is",
      "drinking",
      "water",
      "now"
     ],
     "extra": [
      "drinks"
     ],
     "answer": "The elephant is drinking water now.",
     "alt": [
      "Now the elephant is drinking water."
     ],
     "why": "*now* — сейчас: is drink*ing*.",
     "extraWhy": {
      "drinks": "*drinks* — про то, что бывает всегда. *now* — сейчас: is drink*ing*."
     },
     "retry": {
      "ru": "Обезьяна сейчас лезет на дерево.",
      "words": [
       "the",
       "monkey",
       "is",
       "climbing",
       "a",
       "tree",
       "now"
      ],
      "extra": [
       "climbs"
      ],
      "answer": "The monkey is climbing a tree now.",
      "alt": [
       "Now the monkey is climbing a tree."
      ],
      "why": "*now* — сейчас: is climb*ing*.",
      "extraWhy": {
       "climbs": "*climbs* — про то, что бывает всегда. *now* — сейчас: is climb*ing*."
      }
     }
    },
    {
     "ru": "Жирафы едят листья каждый день.",
     "words": [
      "giraffes",
      "eat",
      "leaves",
      "every",
      "day"
     ],
     "extra": [
      "are"
     ],
     "answer": "Giraffes eat leaves every day.",
     "alt": [
      "Every day giraffes eat leaves."
     ],
     "why": "*every day* — это всегда: Giraffes *eat* leaves.",
     "extraWhy": {
      "are": "*are* нужно только для «сейчас» (are eating). *every day* — всегда: Giraffes *eat* leaves."
     },
     "retry": {
      "ru": "Пингвины плавают каждое утро.",
      "words": [
       "penguins",
       "swim",
       "every",
       "morning"
      ],
      "extra": [
       "are"
      ],
      "answer": "Penguins swim every morning.",
      "alt": [
       "Every morning penguins swim."
      ],
      "why": "*every morning* — это всегда: Penguins *swim*.",
      "extraWhy": {
       "are": "*are* нужно только для «сейчас» (are swimming). *every morning* — всегда: Penguins *swim*."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три карточки подходят, одна — нет.",
   "hint": "*is / are* + глагол с *-ing* — это сейчас. Глагол одним словом, без *-ing* — это всегда.",
   "items": [
    {
     "q": "Три предложения — про «сейчас», одно — про «всегда». Найди его.",
     "cards": [
      {
       "t": "The lion is sleeping.",
       "why": "*is sleeping* — это сейчас."
      },
      {
       "t": "Look! The bear is eating.",
       "why": "*Look!* и *is eating* — это сейчас."
      },
      {
       "t": "Monkeys eat bananas.",
       "ok": true,
       "why": "*eat* без *-ing* — это про то, что бывает всегда."
      },
      {
       "t": "The seals are playing now.",
       "why": "*now* и *are playing* — это сейчас."
      }
     ],
     "why": "Всегда, каждый день — одно слово: eat, eat*s*. Прямо сейчас (now, Look!) — *is / are* + глагол с *-ing*: is eating.",
     "retry": {
      "q": "Три предложения — про «всегда», одно — про «сейчас». Найди его.",
      "cards": [
       {
        "t": "Elephants drink water every day.",
        "why": "*every day* и *drink* — это всегда."
       },
       {
        "t": "Penguins eat fish.",
        "why": "*eat* без *-ing* — это всегда."
       },
       {
        "t": "Look! The zebra is eating grass.",
        "ok": true,
        "why": "*Look!* и *is eating* — это происходит прямо сейчас."
       },
       {
        "t": "Kangaroos jump very well.",
        "why": "*jump* без *-ing* — это всегда."
       }
      ],
      "why": "Всегда, каждый день — одно слово: eat, eat*s*. Прямо сейчас (now, Look!) — *is / are* + глагол с *-ing*: is eating."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что бывает всегда?",
   "hint": "Всегда, каждый день — глагол одним словом. Сейчас — *is / are* + глагол с *-ing*, такие не отмечай.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые рассказывают, что бывает *всегда*.",
     "text": "Larry and Lulu go to the zoo every Saturday. Now they are watching the monkeys. The monkeys are eating bananas. They eat bananas every day and they play a lot!",
     "ok": [
      3,
      21,
      27
     ],
     "notes": {
      "3": "*go* + *every Saturday* — это бывает всегда.",
      "11": "*are watching* — это сейчас (*Now*).",
      "12": "*are watching* — это сейчас (*Now*).",
      "17": "*are eating* — это сейчас.",
      "18": "*are eating* — это сейчас.",
      "21": "*eat* + *every day* — это бывает всегда.",
      "27": "*play a lot* — играют много, это всегда."
     },
     "why": "Всегда — одно слово: go, eat, play. Сейчас — *are* + *-ing*: are watching, are eating.",
     "retry": {
      "task": "Нажми на все глаголы, которые рассказывают, что бывает *всегда*.",
      "text": "My uncle works at the zoo. Now he is washing the elephant. The elephant is drinking water. It drinks a lot of water every day!",
      "ok": [
       2,
       18
      ],
      "notes": {
       "2": "*works* — дядя работает в зоопарке всегда, это его работа.",
       "8": "*is washing* — это сейчас (*Now*).",
       "9": "*is washing* — это сейчас (*Now*).",
       "14": "*is drinking* — это сейчас.",
       "15": "*is drinking* — это сейчас.",
       "18": "*drinks* + *every day* — это бывает всегда."
      },
      "why": "Всегда — одно слово: works, drinks. Сейчас — *is* + *-ing*: is washing, is drinking."
     }
    }
   ]
  }
 ]
};
