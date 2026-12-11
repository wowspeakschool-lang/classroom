/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-present-continuous-uses",
 "grade": 10,
 "group": "10+",
 "module": "Module 1 · Strong ties",
 "topic": "Present Continuous",
 "title": "Present Continuous: now, these days, this week",
 "video": "10+/10+/13+/Present tenses (review) + character and relationships/Present tenses (review) + character and relationships.mp4",
 "memo": {
  "rule": "Present Continuous (*am / is / are* + V-ing) — о том, что происходит *сейчас*: прямо в эту минуту, в эти дни или временно, «на время».",
  "table": {
   "head": [
    "Когда",
    "Пример",
    "Слова-подсказки"
   ],
   "rows": [
    [
     "*Прямо сейчас*,\nв момент речи",
     "Shh! The baby {b:is sleeping}.\nТише! Малыш спит.",
     "{g:now, right now, at the moment}, Look! Listen!"
    ],
    [
     "*В эти дни* —\nне обязательно\nв эту минуту",
     "I {b:am learning} to cook these days.\nЯ сейчас учусь готовить.",
     "{g:these days, nowadays, at present}"
    ],
    [
     "*Временно* —\nна время,\nпотом изменится",
     "Tom {b:is staying} with his aunt this week.\nТом на этой неделе живёт у тёти.",
     "{g:this week, this month, today}"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Listen! Somebody knocks at the door.",
    "good": "Listen! Somebody is knocking at the door.",
    "why": "Стучат прямо сейчас — Present Continuous."
   },
   {
    "bad": "These days I learn to drive.",
    "good": "These days I am learning to drive.",
    "why": "these days — процесс в эти дни: am learning."
   },
   {
    "bad": "My cousin staying with us this month.",
    "good": "My cousin is staying with us this month.",
    "why": "Без is нельзя."
   }
  ],
  "remember": "Процесс «сейчас» — в эту минуту ({g:now}), в эти дни ({g:these days}) или на время ({g:this week}) — {b:am / is / are} + V-ing.",
  "examples": [
   {
    "en": "Look! It's snowing!",
    "ru": "Смотри! Идёт снег! (прямо сейчас)"
   },
   {
    "en": "Kate is studying hard for her exams these days.",
    "ru": "Кейт в эти дни усердно готовится к экзаменам."
   },
   {
    "en": "My dad is working from home this month.",
    "ru": "Папа в этом месяце работает из дома. (временно)"
   },
   {
    "en": "Where's Ben? — He's chatting with friends online at the moment.",
    "ru": "Где Бен? — Он сейчас переписывается с друзьями."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "Происходит сейчас, в эти дни или на время — am/is/are + V-ing. Ищи слова-подсказки: now, Look!, these days, this week.",
   "items": [
    {
     "q": "Be quiet! The baby ___.",
     "opts": [
      {
       "t": "is sleeping",
       "ok": true,
       "why": "Be quiet! — малыш спит прямо сейчас: *is sleeping*."
      },
      {
       "t": "sleeps",
       "why": "Present Simple — о том, что бывает обычно. А тут малыш спит в эту минуту: *is sleeping*."
      },
      {
       "t": "sleeping",
       "why": "Без is нельзя: *is sleeping*."
      }
     ],
     "retry": {
      "q": "Listen! Somebody ___ at the door.",
      "opts": [
       {
        "t": "is knocking",
        "ok": true,
        "why": "Listen! — стучат прямо сейчас: *is knocking*."
       },
       {
        "t": "knocks",
        "why": "Present Simple — о том, что бывает обычно. А стучат в эту минуту: *is knocking*."
       },
       {
        "t": "knocking",
        "why": "Без is нельзя: *is knocking*."
       }
      ]
     }
    },
    {
     "q": "My cousin ___ with us this month while his parents are abroad.",
     "opts": [
      {
       "t": "is staying",
       "ok": true,
       "why": "Временно, только в этом месяце: *is staying*."
      },
      {
       "t": "stays",
       "why": "Он живёт у нас не всегда, а только в этом месяце — временно: *is staying*."
      },
      {
       "t": "are staying",
       "why": "My cousin — один (he): *is staying*."
      }
     ],
     "retry": {
      "q": "Dad ___ from home this week because the office is closed.",
      "opts": [
       {
        "t": "is working",
        "ok": true,
        "why": "Временно, только на этой неделе: *is working*."
       },
       {
        "t": "works",
        "why": "Папа работает из дома не всегда, а только на этой неделе — временно: *is working*."
       },
       {
        "t": "are working",
        "why": "Dad — один (he): *is working*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Прямо сейчас или в эти дни?",
   "say": "Разложи предложения: действие идёт в эту минуту или в последнее время / временно?",
   "hint": "now, Look!, Listen!, at the moment — в эту минуту. these days, nowadays, this week, this month — в эти дни или временно.",
   "items": [
    {
     "cols": [
      "прямо сейчас",
      "в эти дни / временно"
     ],
     "cards": [
      {
       "t": "Look! The bus is coming.",
       "c": 0,
       "why": "Look! — видим это прямо сейчас."
      },
      {
       "t": "Shh! Grandpa is sleeping.",
       "c": 0,
       "why": "Shh! — дедушка спит в эту минуту."
      },
      {
       "t": "I can't talk now — I'm having dinner.",
       "c": 0,
       "why": "now — ужинаю в эту минуту."
      },
      {
       "t": "Kate is learning Spanish these days.",
       "c": 1,
       "why": "these days — в последнее время, а не в эту секунду."
      },
      {
       "t": "My uncle is living in London this year.",
       "c": 1,
       "why": "this year — временно, на этот год."
      },
      {
       "t": "We are reading a great novel in class this month.",
       "c": 1,
       "why": "this month — в этом месяце, не прямо сейчас."
      }
     ],
     "why": "Сейчас, в эти дни, на время — всё это Present Continuous; подсказку дают слова now / these days / this week.",
     "retry": {
      "cols": [
       "прямо сейчас",
       "в эти дни / временно"
      ],
      "cards": [
       {
        "t": "Listen! Someone is playing the piano.",
        "c": 0,
        "why": "Listen! — играют в эту минуту."
       },
       {
        "t": "Quick! The film is starting.",
        "c": 0,
        "why": "Quick! — фильм начинается прямо сейчас."
       },
       {
        "t": "Sorry, Mum is talking on the phone at the moment.",
        "c": 0,
        "why": "at the moment — в эту минуту."
       },
       {
        "t": "My brother is training for a marathon these days.",
        "c": 1,
        "why": "these days — в последнее время."
       },
       {
        "t": "Nowadays a lot of teenagers are learning to code.",
        "c": 1,
        "why": "nowadays — в наше время, не в эту минуту."
       },
       {
        "t": "Sam is helping in his dad's shop this summer.",
        "c": 1,
        "why": "this summer — временно, только этим летом."
       }
      ],
      "why": "Сейчас, в эти дни, на время — всё это Present Continuous; подсказку дают слова now / these days / this week."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Present Continuous.",
   "hint": "I → am, he/she/it → is, you/we/they → are + V-ing. Не забудь про -e и удвоение.",
   "items": [
    {
     "q": "Look! Those boys ___ (climb) the old tree.",
     "answers": [
      "are climbing"
     ],
     "why": "Look! — прямо сейчас; those boys = they → *are climbing*.",
     "wrong": [
      {
       "a": [
        "climb"
       ],
       "why": "Look! — действие идёт сейчас: *are climbing*."
      },
      {
       "a": [
        "climbing"
       ],
       "why": "Не хватает are: *are climbing*."
      },
      {
       "a": [
        "is climbing"
       ],
       "why": "those boys — много: *are climbing*."
      }
     ],
     "other": "Нужно am / is / are + V-ing.",
     "retry": {
      "q": "Listen! The neighbours ___ (have) a party.",
      "answers": [
       "are having"
      ],
      "why": "Listen! — прямо сейчас; they → *are having* (e выпадает).",
      "wrong": [
       {
        "a": [
         "have"
        ],
        "why": "Listen! — действие идёт сейчас: *are having*."
       },
       {
        "a": [
         "are haveing"
        ],
        "why": "Немое -e выпадает: *having*."
       },
       {
        "a": [
         "is having"
        ],
        "why": "The neighbours — много: *are having*."
       }
      ],
      "other": "Нужно am / is / are + V-ing."
     }
    },
    {
     "q": "My sister ___ (study) for her exams these days, so she's always tired.",
     "answers": [
      "is studying"
     ],
     "why": "these days — в последнее время: *is studying*.",
     "wrong": [
      {
       "a": [
        "studies"
       ],
       "why": "Present Simple — «вообще, обычно». these days — процесс в эти дни: *is studying*."
      },
      {
       "a": [
        "studying"
       ],
       "why": "Не хватает is: *is studying*."
      },
      {
       "a": [
        "is studing"
       ],
       "why": "Перед -ing y сохраняется: *studying*."
      }
     ],
     "other": "Нужно am / is / are + V-ing.",
     "retry": {
      "q": "Ben ___ (save) money for a new bike at the moment.",
      "answers": [
       "is saving"
      ],
      "why": "at the moment — сейчас, в этот период: *is saving* (e выпадает).",
      "wrong": [
       {
        "a": [
         "saves"
        ],
        "why": "at the moment — процесс сейчас: *is saving*."
       },
       {
        "a": [
         "is saveing"
        ],
        "why": "Немое -e выпадает: *saving*."
       },
       {
        "a": [
         "saving"
        ],
        "why": "Не хватает is: *is saving*."
       }
      ],
      "other": "Нужно am / is / are + V-ing."
     }
    },
    {
     "q": "We ___ (stay) at a small hotel by the sea this week.",
     "answers": [
      "are staying"
     ],
     "why": "this week — временно: *are staying*.",
     "wrong": [
      {
       "a": [
        "stay"
       ],
       "why": "Временная ситуация — Present Continuous: *are staying*."
      },
      {
       "a": [
        "is staying",
        "am staying"
       ],
       "why": "We → *are*: are staying."
      },
      {
       "a": [
        "staying"
       ],
       "why": "Не хватает are: *are staying*."
      }
     ],
     "other": "Нужно am / is / are + V-ing.",
     "retry": {
      "q": "My parents ___ (use) Grandma's car this month.",
      "answers": [
       "are using"
      ],
      "why": "this month — временно: *are using* (e выпадает).",
      "wrong": [
       {
        "a": [
         "use"
        ],
        "why": "Временная ситуация — Present Continuous: *are using*."
       },
       {
        "a": [
         "are useing"
        ],
        "why": "Немое -e выпадает: *using*."
       },
       {
        "a": [
         "is using"
        ],
        "why": "My parents — они (they): *are using*."
       }
      ],
      "other": "Нужно am / is / are + V-ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как дела?",
   "hint": "Сейчас, в эти дни, на время — am/is/are + V-ing.",
   "items": [
    {
     "names": [
      "Jack",
      "Emily"
     ],
     "scene": "Джек звонит подруге Эмили, с которой давно не виделся.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Emily! Is this a good time to talk?"
      },
      {
       "who": 1,
       "t": "Not really, sorry. I ___ dinner right now.",
       "opts": [
        {
         "t": "am cooking",
         "ok": true,
         "why": "right now — прямо сейчас: *am cooking*."
        },
        {
         "t": "cook",
         "why": "right now — действие идёт в эту минуту: *am cooking*."
        },
        {
         "t": "is cooking",
         "why": "С I — *am*: am cooking."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK, just quickly — how's school?"
      },
      {
       "who": 1,
       "t": "Busy! We ___ for our exams these days.",
       "opts": [
        {
         "t": "are studying",
         "ok": true,
         "why": "these days — в последнее время: *are studying*."
        },
        {
         "t": "study",
         "why": "these days — процесс в эти дни: *are studying*."
        },
        {
         "t": "are studing",
         "why": "y перед -ing сохраняется: *studying*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And where's your brother? I never see him."
      },
      {
       "who": 1,
       "t": "He ___ with our grandparents this month.",
       "opts": [
        {
         "t": "is staying",
         "ok": true,
         "why": "this month — временно: *is staying*."
        },
        {
         "t": "stays",
         "why": "Он у бабушки с дедушкой не всегда, а только в этом месяце: *is staying*."
        },
        {
         "t": "staying",
         "why": "Без is нельзя: *is staying*."
        }
       ]
      }
     ],
     "why": "Прямо сейчас (right now), в эти дни (these days), временно (this month) — am/is/are + V-ing.",
     "retry": {
      "names": [
       "Olivia",
       "Sam"
      ],
      "scene": "Оливия встретила Сэма на улице.",
      "lines": [
       {
        "who": 0,
        "t": "Hi, Sam! Where are you going in such a hurry?"
       },
       {
        "who": 1,
        "t": "Hi! I'm late! My friends ___ for me at the café.",
        "opts": [
         {
          "t": "are waiting",
          "ok": true,
          "why": "Друзья ждут прямо сейчас: *are waiting*."
         },
         {
          "t": "wait",
          "why": "Ждут в эту минуту: *are waiting*."
         },
         {
          "t": "is waiting",
          "why": "My friends — много: *are waiting*."
         }
        ]
       },
       {
        "who": 0,
        "t": "You look really fit!"
       },
       {
        "who": 1,
        "t": "Thanks! I ___ every morning these days.",
        "opts": [
         {
          "t": "am running",
          "ok": true,
          "why": "these days — в последнее время: *am running*."
         },
         {
          "t": "am runing",
          "why": "run: n удваивается — *running*."
         },
         {
          "t": "is running",
          "why": "С I — *am*: am running."
         }
        ]
       },
       {
        "who": 0,
        "t": "And how's your dad?"
       },
       {
        "who": 1,
        "t": "Fine. He ___ in Spain this month — it's a short job.",
        "opts": [
         {
          "t": "is working",
          "ok": true,
          "why": "this month, short job — временно: *is working*."
         },
         {
          "t": "works",
          "why": "Работа в Испании временная, только в этом месяце: *is working*."
         },
         {
          "t": "are working",
          "why": "He — один: *is working*."
         }
        ]
       }
      ],
      "why": "Прямо сейчас, в эти дни (these days), временно (this month) — am/is/are + V-ing."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Не прямо сейчас",
   "hint": "Right now, Look! — в эту минуту. these days, this week, this year — в эти дни или временно, не обязательно в эту минуту.",
   "items": [
    {
     "task": "Нажми на глаголы с -ing, которые описывают не эту минуту, а эти дни или временную ситуацию.",
     "text": "I'm staying with my aunt this week because my parents are working abroad. These days I'm learning to cook. Right now I'm writing to you and my aunt is making pasta for dinner.",
     "ok": [
      1,
      11,
      16
     ],
     "notes": {
      "22": "Right now — пишу прямо в эту минуту.",
      "29": "Right now — тётя готовит пасту в эту минуту."
     },
     "why": "Не в эту минуту, а в эти дни или временно: *staying* (this week), *working* (abroad — временно), *learning* (these days). writing и making — прямо сейчас.",
     "retry": {
      "task": "Нажми на глаголы с -ing, которые описывают не эту минуту, а эти дни или временную ситуацию.",
      "text": "Our school is building a new sports hall this year, so we are having PE in the park. These days my best friend is training for a race. Look! He is running past the window right now and the teacher is waving to him.",
      "ok": [
       3,
       13,
       24
      ],
      "notes": {
       "31": "Look! … right now — бежит в эту минуту.",
       "41": "Учитель машет прямо сейчас."
      },
      "why": "Не в эту минуту, а в эти дни или временно: *building* (this year), *having* (пока строят зал), *training* (these days). running и waving — прямо сейчас."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Ответь на вопрос",
   "say": "Подбери ответ к каждому вопросу.",
   "hint": "Ответ должен подходить по смыслу. Все ответы — в Present Continuous: что происходит сейчас или в эти дни.",
   "items": [
    {
     "pairs": [
      {
       "l": "Why are you whispering?",
       "r": "Because the baby is sleeping.",
       "why": "Шепчем, потому что малыш спит прямо сейчас."
      },
      {
       "l": "Why is Sam so tired these days?",
       "r": "He's training for a marathon.",
       "why": "Устаёт, потому что в эти дни тренируется."
      },
      {
       "l": "Where's your brother?",
       "r": "He's playing football in the garden.",
       "why": "Где он сейчас — играет в саду."
      },
      {
       "l": "Why is your aunt living with you?",
       "r": "She's looking for a new flat at the moment.",
       "why": "Живёт у нас временно, пока ищет квартиру."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Why are you wearing a coat?",
        "r": "Because it's snowing outside.",
        "why": "В пальто, потому что прямо сейчас идёт снег."
       },
       {
        "l": "Why is Lucy so busy these days?",
        "r": "She's preparing for her exams.",
        "why": "Занята, потому что в эти дни готовится к экзаменам."
       },
       {
        "l": "Where's Dad?",
        "r": "He's washing the car outside.",
        "why": "Где он сейчас — моет машину."
       },
       {
        "l": "Why are you walking to school this week?",
        "r": "Dad is fixing my bike.",
        "why": "Это временно: пока папа чинит велосипед."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Составь предложение",
   "say": "Составь предложение в Present Continuous из слов. Сокращения (he's, I'm) тоже засчитаем.",
   "hint": "Кто + am/is/are + глагол с -ing + остальное. Слово-подсказку (these days, this week) поставь в конец.",
   "items": [
    {
     "src": "Ann / study / for her exams / these days",
     "task": "Начни так: Ann …",
     "answers": [
      "Ann is studying for her exams these days.",
      "Ann's studying for her exams these days."
     ],
     "why": "these days — процесс в эти дни: *Ann is studying…*",
     "wrong": [
      {
       "a": [
        "Ann studies for her exams these days.",
        "Ann study for her exams these days."
       ],
       "why": "these days — процесс в последнее время: *is studying*."
      },
      {
       "a": [
        "Ann studying for her exams these days."
       ],
       "why": "Не хватает is: *Ann is studying…*"
      }
     ],
     "other": "Ann + is + studying + for her exams + these days.",
     "retry": {
      "src": "my dad / learn / Italian / these days",
      "task": "Начни так: My dad …",
      "answers": [
       "My dad is learning Italian these days.",
       "My dad's learning Italian these days."
      ],
      "why": "these days — процесс в эти дни: *My dad is learning…*",
      "wrong": [
       {
        "a": [
         "My dad learns Italian these days.",
         "My dad learn Italian these days."
        ],
        "why": "these days — процесс в последнее время: *is learning*."
       },
       {
        "a": [
         "My dad learning Italian these days."
        ],
        "why": "Не хватает is: *My dad is learning…*"
       }
      ],
      "other": "My dad + is + learning + Italian + these days."
     }
    },
    {
     "src": "my brother / stay / with friends / this week",
     "task": "Начни так: My brother …",
     "answers": [
      "My brother is staying with friends this week.",
      "My brother's staying with friends this week."
     ],
     "why": "this week — временно: *My brother is staying…*",
     "wrong": [
      {
       "a": [
        "My brother stays with friends this week.",
        "My brother stay with friends this week."
       ],
       "why": "Временная ситуация — *is staying*."
      },
      {
       "a": [
        "My brother staying with friends this week."
       ],
       "why": "Не хватает is: *My brother is staying…*"
      }
     ],
     "other": "My brother + is + staying + with friends + this week.",
     "retry": {
      "src": "we / use / my uncle's laptop / this month",
      "task": "Начни так: We …",
      "answers": [
       "We are using my uncle's laptop this month.",
       "We're using my uncle's laptop this month."
      ],
      "why": "this month — временно: *We are using…* (e выпадает).",
      "wrong": [
       {
        "a": [
         "We use my uncle's laptop this month."
        ],
        "why": "Временная ситуация — *are using*."
       },
       {
        "a": [
         "We are useing my uncle's laptop this month.",
         "We're useing my uncle's laptop this month."
        ],
        "why": "Немое -e выпадает: *using*."
       },
       {
        "a": [
         "We using my uncle's laptop this month."
        ],
        "why": "Не хватает are: *We are using…*"
       }
      ],
      "other": "We + are + using + my uncle's laptop + this month."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Исправление может состоять из двух слов.",
   "hint": "Подсказки Look!, Listen!, now, these days, this week требуют am/is/are + V-ing.",
   "items": [
    {
     "s": "Look! It snows in the mountains.",
     "bad": 2,
     "fix": [
      "is snowing",
      "'s snowing"
     ],
     "why": "Look! — прямо сейчас: *is snowing*.",
     "wrong": [
      {
       "a": [
        "snowing",
        "snow"
       ],
       "why": "Нужны обе части: *is snowing*."
      }
     ],
     "pick": {
      "0": "*Look!* — подсказка: смотрим прямо сейчас."
     },
     "retry": {
      "s": "Listen! Somebody sings in the next room.",
      "bad": 2,
      "fix": [
       "is singing",
       "'s singing"
      ],
      "why": "Listen! — прямо сейчас: *is singing*.",
      "wrong": [
       {
        "a": [
         "singing",
         "sing"
        ],
        "why": "Нужны обе части: *is singing*."
       }
      ],
      "pick": {
       "0": "*Listen!* — подсказка: слышим прямо сейчас."
      }
     }
    },
    {
     "s": "These days I learn to play the guitar.",
     "bad": 3,
     "fix": [
      "am learning",
      "'m learning"
     ],
     "why": "these days — процесс в эти дни: *am learning*.",
     "wrong": [
      {
       "a": [
        "learning",
        "is learning",
        "are learning"
       ],
       "why": "С I — *am learning*."
      }
     ],
     "pick": {
      "1": "*These days* — подсказка: «в эти дни»."
     },
     "retry": {
      "s": "At the moment my sister works in a café.",
      "bad": 5,
      "fix": [
       "is working",
       "'s working"
      ],
      "why": "at the moment — сейчас, временно: *is working*.",
      "wrong": [
       {
        "a": [
         "working",
         "are working"
        ],
        "why": "my sister = she: *is working*."
       }
      ],
      "pick": {
       "2": "*At the moment* — подсказка: «сейчас»."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Что делает Мия?",
   "say": "Прочитай сообщение Мии и реши, верно ли утверждение.",
   "hint": "Right now — в эту минуту. These days, this week — в эти дни, временно.",
   "items": [
    {
     "q": "*Mia:* «I'm staying at my grandma's this week. Right now we're baking a cake. These days I'm reading a lot, because Grandma has no Wi-Fi!» Верно ли это?",
     "rows": [
      {
       "s": "Mia always lives with her grandma.",
       "ok": false,
       "why": "this week — она у бабушки только на этой неделе, временно.",
       "brief": "Нет: только на этой неделе."
      },
      {
       "s": "Mia and her grandma are busy with a cake at the moment.",
       "ok": true,
       "why": "Right now we're baking a cake — прямо сейчас пекут торт.",
       "brief": "Да: right now — пекут торт."
      },
      {
       "s": "Right now Mia is reading a book.",
       "ok": false,
       "why": "Right now они пекут торт. Читает она *these days* — в эти дни, не в эту минуту.",
       "brief": "Нет: сейчас она печёт торт."
      },
      {
       "s": "These days Mia reads more than usual.",
       "ok": true,
       "why": "These days I'm reading a lot — в эти дни читает много.",
       "brief": "Да: these days — много читает."
      },
      {
       "s": "Mia's stay at her grandma's is temporary.",
       "ok": true,
       "why": "this week — временно.",
       "brief": "Да: только эту неделю."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Right now — в эту минуту; these days / this week — в эти дни и временно. Всё это Present Continuous.",
     "retry": {
      "q": "*Leo:* «My parents are working in Japan this month, so I'm living with my uncle. Right now he's cooking dinner and I'm doing my homework. These days I'm learning some Japanese too!» Верно ли это?",
      "rows": [
       {
        "s": "Leo's parents always work in Japan.",
        "ok": false,
        "why": "this month — только в этом месяце, временно.",
        "brief": "Нет: только в этом месяце."
       },
       {
        "s": "Leo is living with his uncle for a short time.",
        "ok": true,
        "why": "so I'm living with my uncle — пока родители в Японии, временно.",
        "brief": "Да: временно."
       },
       {
        "s": "Right now Leo is cooking dinner.",
        "ok": false,
        "why": "Ужин готовит дядя (*he's cooking*), а Лео делает уроки.",
        "brief": "Нет: готовит дядя."
       },
       {
        "s": "At the moment Leo is busy with his homework.",
        "ok": true,
        "why": "Right now … I'm doing my homework.",
        "brief": "Да: делает уроки."
       },
       {
        "s": "Leo is learning a little Japanese these days.",
        "ok": true,
        "why": "These days I'm learning some Japanese.",
        "brief": "Да: these days."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Right now — в эту минуту; these days / this month — в эти дни и временно."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Какие слова говорят «сейчас, в эти дни, на время»? А какое — «обычно, всегда»?",
   "items": [
    {
     "q": "Четыре выражения подсказывают Present Continuous. Одно — нет. Найди его.",
     "cards": [
      {
       "t": "now",
       "why": "Подходит: «сейчас»."
      },
      {
       "t": "at the moment",
       "why": "Подходит: «в данный момент»."
      },
      {
       "t": "these days",
       "why": "Подходит: «в эти дни»."
      },
      {
       "t": "at present",
       "why": "Подходит: «в настоящее время»."
      },
      {
       "t": "every day",
       "why": "Лишнее: «каждый день» — о том, что повторяется; это Present Simple.",
       "ok": true
      }
     ],
     "why": "now, at the moment, these days, at present — Present Continuous; every day — Present Simple.",
     "retry": {
      "q": "Четыре выражения подсказывают Present Continuous. Одно — нет. Найди его.",
      "cards": [
       {
        "t": "right now",
        "why": "Подходит: «прямо сейчас»."
       },
       {
        "t": "nowadays",
        "why": "Подходит: «в наше время»."
       },
       {
        "t": "this week",
        "why": "Подходит: «на этой неделе» — временно."
       },
       {
        "t": "Listen!",
        "why": "Подходит: слышим прямо сейчас."
       },
       {
        "t": "usually",
        "why": "Лишнее: «обычно» — о привычном; это Present Simple.",
        "ok": true
       }
      ],
      "why": "right now, nowadays, this week, Listen! — Present Continuous; usually — Present Simple."
     }
    }
   ]
  }
 ]
};
