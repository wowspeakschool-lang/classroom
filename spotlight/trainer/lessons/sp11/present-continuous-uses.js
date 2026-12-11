/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-present-continuous-uses",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Present Continuous",
 "title": "Present Continuous: now, these days, this week",
 "video": "10+/10+/13+/Present tenses (review) + character and relationships/Present tenses (review) + character and relationships.mp4",
 "memo": {
  "rule": "Present Continuous ({b:am / is / are} + V-{o:ing}) — о том, что идёт *сейчас*: прямо в эту минуту, в эти дни или *временно*, «пока что».",
  "table": {
   "head": [
    "",
    "Пример",
    "Слова-подсказки"
   ],
   "rows": [
    [
     "*Прямо сейчас*",
     "Shh! Grandma {b:is} sleep{o:ing}.\nТише! Бабушка спит.",
     "{g:now, right now, at the moment}, Look! Listen!"
    ],
    [
     "*В эти дни*\n(не обязательно в эту минуту)",
     "My cousin {b:is} learn{o:ing} to drive these days.\nМой двоюродный брат сейчас учится водить.",
     "{g:these days, nowadays, at present}"
    ],
    [
     "*Временно*\n(потом изменится)",
     "Mum {b:is} work{o:ing} from home this week.\nНа этой неделе мама работает из дома.",
     "{g:this week, this year, today}"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Listen! The baby cries.",
    "good": "Listen! The baby is crying.",
    "why": "Плачет прямо сейчас — {b:is} + {o:-ing}."
   },
   {
    "bad": "My sister works in a café this summer.",
    "good": "My sister is working in a café this summer.",
    "why": "this summer — временно, только этим летом."
   },
   {
    "bad": "Gran staying with us at the moment.",
    "good": "Gran is staying with us at the moment.",
    "why": "Без *is* нельзя."
   }
  ],
  "remember": "Прямо сейчас ({g:now}), в эти дни ({g:these days}), временно ({g:this week}) → {b:am / is / are} + V-{o:ing}.",
  "note": "I'm, he's, she's, we're, they're — то же самое, только короче: I'm = I am.",
  "examples": [
   {
    "en": "Look! Dad and Uncle Steve are shaking hands.",
    "ru": "Смотри! Папа и дядя Стив пожимают друг другу руки."
   },
   {
    "en": "My brother is studying in Edinburgh this year.",
    "ru": "В этом году мой брат учится в Эдинбурге."
   },
   {
    "en": "These days I'm spending a lot of time with my grandparents.",
    "ru": "В последнее время я провожу много времени с бабушкой и дедушкой."
   },
   {
    "en": "Sorry, I can't talk right now — I'm helping Mum in the kitchen.",
    "ru": "Извини, не могу сейчас говорить — я помогаю маме на кухне."
   }
  ]
 },
 "exercises": [
  {
   "type": "dialogue",
   "title": "Как дела у семьи?",
   "hint": "Прямо сейчас, в эти дни, временно — am / is / are + V-ing. С I — am, с he / she / it — is, с you / we / they — are.",
   "items": [
    {
     "names": [
      "Amy",
      "Josh"
     ],
     "scene": "Эми звонит Джошу, своему однокласснику.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Josh! Can you talk?"
      },
      {
       "who": 1,
       "t": "Sorry, not now. I ___ my little brother with his homework.",
       "opts": [
        {
         "t": "am helping",
         "ok": true,
         "why": "Помогает прямо сейчас (not now — сейчас не может говорить): *am helping*."
        },
        {
         "t": "help",
         "why": "Present Simple — о том, что бывает обычно. А помогает он в эту минуту: *am helping*."
        },
        {
         "t": "is helping",
         "why": "С I — *am*: am helping."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK! Is your older sister back home?"
      },
      {
       "who": 1,
       "t": "Yes, but she ___ with us for now — her new flat isn't ready yet.",
       "opts": [
        {
         "t": "is living",
         "ok": true,
         "why": "for now, квартира пока не готова — это временно: *is living*."
        },
        {
         "t": "lives",
         "why": "Она живёт с семьёй не всегда, а временно, пока квартира не готова: *is living*."
        },
        {
         "t": "living",
         "why": "Без is нельзя: *is living*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And your dad? I never see him these days."
      },
      {
       "who": 1,
       "t": "He ___ really hard these days — he's got a new job.",
       "opts": [
        {
         "t": "is working",
         "ok": true,
         "why": "these days — в последнее время: *is working*."
        },
        {
         "t": "works",
         "why": "these days — процесс в эти дни, не привычка: *is working*."
        },
        {
         "t": "are working",
         "why": "He — один: *is working*."
        }
       ]
      }
     ],
     "why": "Прямо сейчас (not now), временно (for now), в эти дни (these days) — am / is / are + V-ing.",
     "retry": {
      "names": [
       "Chloe",
       "Ryan"
      ],
      "scene": "Хлоя встретила Райана у школы.",
      "lines": [
       {
        "who": 0,
        "t": "Hi, Ryan! Why are you in such a hurry?"
       },
       {
        "who": 1,
        "t": "My cousins ___ for me at the bus stop!",
        "opts": [
         {
          "t": "are waiting",
          "ok": true,
          "why": "Кузены ждут прямо сейчас: *are waiting*."
         },
         {
          "t": "wait",
          "why": "Ждут в эту минуту, а не обычно: *are waiting*."
         },
         {
          "t": "is waiting",
          "why": "My cousins — много: *are waiting*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Are they visiting you?"
       },
       {
        "who": 1,
        "t": "Yes, they ___ with us this week.",
        "opts": [
         {
          "t": "are staying",
          "ok": true,
          "why": "this week — временно: *are staying*."
         },
         {
          "t": "stay",
          "why": "this week — только на этой неделе, временно: *are staying*."
         },
         {
          "t": "are staing",
          "why": "stay + ing — y сохраняется: *staying*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! What are you doing together?"
       },
       {
        "who": 1,
        "t": "Lots of things! And these days Mum ___ a big family photo album.",
        "opts": [
         {
          "t": "is making",
          "ok": true,
          "why": "these days — в эти дни: *is making*."
         },
         {
          "t": "makes",
          "why": "these days — процесс в эти дни, а не привычка: *is making*."
         },
         {
          "t": "is makeing",
          "why": "Немое -e выпадает: make → *making*."
         }
        ]
       }
      ],
      "why": "Прямо сейчас, временно (this week), в эти дни (these days) — am / is / are + V-ing."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "Ищи подсказку: Shh!, Look!, now — в эту минуту; these days, this month, this year — в эти дни или временно. Потом проверь am / is / are.",
   "items": [
    {
     "q": "Shh! The twins ___ — don't wake them up.",
     "opts": [
      {
       "t": "are sleeping",
       "why": "Спят прямо сейчас (Shh!, не разбуди): *are sleeping*. The twins — двое, поэтому are.",
       "ok": true
      },
      {
       "t": "sleep",
       "why": "Present Simple — о том, что бывает обычно. А близнецы спят в эту минуту: *are sleeping*."
      },
      {
       "t": "is sleeping",
       "why": "The twins — двое (они): *are sleeping*."
      }
     ],
     "retry": {
      "q": "Look! Grandpa ___ with the neighbours' dog.",
      "opts": [
       {
        "t": "is playing",
        "why": "Look! — видим прямо сейчас: *is playing*.",
        "ok": true
       },
       {
        "t": "plays",
        "why": "Look! — действие идёт в эту минуту, а не обычно: *is playing*."
       },
       {
        "t": "playing",
        "why": "Без is нельзя: *is playing*."
       }
      ]
     }
    },
    {
     "q": "My parents ___ the kitchen this month, so we're eating in the living room.",
     "opts": [
      {
       "t": "are painting",
       "why": "this month — временно, только в этом месяце: *are painting*.",
       "ok": true
      },
      {
       "t": "paint",
       "why": "Красят кухню не всегда, а только в этом месяце: *are painting*."
      },
      {
       "t": "is painting",
       "why": "My parents — двое (они): *are painting*."
      }
     ],
     "retry": {
      "q": "My aunt ___ in Spain this year — it's a one-year job.",
      "opts": [
       {
        "t": "is teaching",
        "why": "this year, one-year job — временно: *is teaching*.",
        "ok": true
       },
       {
        "t": "teaches",
        "why": "Работа временная, на один год: *is teaching*."
       },
       {
        "t": "are teaching",
        "why": "My aunt — одна (она): *is teaching*."
       }
      ]
     }
    },
    {
     "q": "Max is so tired! He ___ for his exams these days.",
     "opts": [
      {
       "t": "is studying",
       "why": "these days — в последнее время: *is studying*. y перед -ing сохраняется.",
       "ok": true
      },
      {
       "t": "studies",
       "why": "these days — процесс в эти дни, а не привычка: *is studying*."
      },
      {
       "t": "is studing",
       "why": "study + ing — y сохраняется: *studying*."
      }
     ],
     "retry": {
      "q": "Lily can't come out much. She ___ extra maths lessons at present.",
      "opts": [
       {
        "t": "is taking",
        "why": "at present — в настоящее время, в эти дни: *is taking*. Немое -e выпадает.",
        "ok": true
       },
       {
        "t": "takes",
        "why": "at present — процесс в эти дни: *is taking*."
       },
       {
        "t": "is takeing",
        "why": "Немое -e выпадает: take → *taking*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Прямо сейчас или в эти дни?",
   "say": "Разложи предложения: действие идёт в эту минуту — или в эти дни, временно?",
   "hint": "now, Look!, Listen!, Quick! — в эту минуту. these days, this year, this month, пока что — в эти дни или временно.",
   "items": [
    {
     "cols": [
      "прямо сейчас",
      "в эти дни / временно"
     ],
     "cards": [
      {
       "t": "Listen! The baby is laughing.",
       "c": 0,
       "why": "Listen! — слышим в эту минуту."
      },
      {
       "t": "Quick! Your friends are waiting outside.",
       "c": 0,
       "why": "Quick! — ждут прямо сейчас."
      },
      {
       "t": "Tom can't come to the phone — he's having a shower.",
       "c": 0,
       "why": "Не может подойти, потому что прямо сейчас в душе."
      },
      {
       "t": "My older brother is studying in Edinburgh this year.",
       "c": 1,
       "why": "this year — временно, на этот год."
      },
      {
       "t": "These days Kate is spending a lot of time with her gran.",
       "c": 1,
       "why": "these days — в последнее время, а не в эту секунду."
      },
      {
       "t": "Our cousins are living with us until their house is ready.",
       "c": 1,
       "why": "Временно — пока не готов их дом."
      }
     ],
     "why": "Прямо сейчас, в эти дни, временно — всё это Present Continuous. Различает их подсказка: Listen!, Quick! или these days, this year.",
     "retry": {
      "cols": [
       "прямо сейчас",
       "в эти дни / временно"
      ],
      "cards": [
       {
        "t": "Look! Sam and Leo are shaking hands.",
        "c": 0,
        "why": "Look! — видим в эту минуту."
       },
       {
        "t": "Shh! Grandpa is watching the news.",
        "c": 0,
        "why": "Shh! — смотрит прямо сейчас."
       },
       {
        "t": "I can't talk right now — I'm walking the dog.",
        "c": 0,
        "why": "right now — в эту минуту."
       },
       {
        "t": "My sister is working at a summer camp this month.",
        "c": 1,
        "why": "this month — временно, только в этом месяце."
       },
       {
        "t": "These days my best friend and I are chatting online a lot.",
        "c": 1,
        "why": "these days — в последнее время."
       },
       {
        "t": "My uncle is staying in a hotel for a few days.",
        "c": 1,
        "why": "for a few days — на несколько дней, временно."
       }
      ],
      "why": "Прямо сейчас, в эти дни, временно — всё это Present Continuous. Различает их подсказка: Look!, right now или these days, this month."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Present Continuous.",
   "hint": "I → am, he / she / it → is, you / we / they → are + V-ing. Не забудь: немое -e выпадает (argue → arguing), согласная иногда удваивается (hug → hugging).",
   "items": [
    {
     "q": "Look! Emma and her mum ___ (hug) at the airport.",
     "answers": [
      "are hugging"
     ],
     "why": "Look! — прямо сейчас; Emma and her mum — они: *are hugging*. g удваивается.",
     "wrong": [
      {
       "a": [
        "hug"
       ],
       "why": "Look! — действие идёт сейчас: *are hugging*."
      },
      {
       "a": [
        "hugging"
       ],
       "why": "Не хватает are: *are hugging*."
      },
      {
       "a": [
        "are huging"
       ],
       "why": "hug: короткий слог, g удваивается — *hugging*."
      },
      {
       "a": [
        "is hugging"
       ],
       "why": "Emma and her mum — двое: *are hugging*."
      }
     ],
     "other": "Нужно are + hugging.",
     "retry": {
      "q": "Listen! Our neighbours ___ (argue) again.",
      "answers": [
       "are arguing"
      ],
      "why": "Listen! — прямо сейчас; neighbours — они: *are arguing*. Немое -e выпадает.",
      "wrong": [
       {
        "a": [
         "argue"
        ],
        "why": "Listen! — действие идёт сейчас: *are arguing*."
       },
       {
        "a": [
         "are argueing"
        ],
        "why": "Немое -e выпадает: *arguing*."
       },
       {
        "a": [
         "is arguing"
        ],
        "why": "Our neighbours — много: *are arguing*."
       },
       {
        "a": [
         "arguing"
        ],
        "why": "Не хватает are: *are arguing*."
       }
      ],
      "other": "Нужно are + arguing."
     }
    },
    {
     "q": "My grandparents ___ (stay) with us this week.",
     "answers": [
      "are staying"
     ],
     "why": "this week — временно; my grandparents — они: *are staying*.",
     "wrong": [
      {
       "a": [
        "stay"
       ],
       "why": "this week — только на этой неделе, временно: *are staying*."
      },
      {
       "a": [
        "staying"
       ],
       "why": "Не хватает are: *are staying*."
      },
      {
       "a": [
        "is staying"
       ],
       "why": "My grandparents — двое: *are staying*."
      }
     ],
     "other": "Нужно are + staying.",
     "retry": {
      "q": "My cousin ___ (share) my room for a few days.",
      "answers": [
       "is sharing",
       "'s sharing"
      ],
      "why": "for a few days — временно; my cousin — он / она: *is sharing*. Немое -e выпадает.",
      "wrong": [
       {
        "a": [
         "shares"
        ],
        "why": "Всего на несколько дней — это временно: *is sharing*."
       },
       {
        "a": [
         "is shareing"
        ],
        "why": "Немое -e выпадает: *sharing*."
       },
       {
        "a": [
         "are sharing"
        ],
        "why": "My cousin — один: *is sharing*."
       },
       {
        "a": [
         "sharing"
        ],
        "why": "Не хватает is: *is sharing*."
       }
      ],
      "other": "Нужно is + sharing."
     }
    },
    {
     "q": "I ___ (try) to be more patient with my little sister these days.",
     "answers": [
      "am trying",
      "'m trying"
     ],
     "why": "these days — в эти дни; с I — am: *am trying*. y сохраняется.",
     "wrong": [
      {
       "a": [
        "try"
       ],
       "why": "these days — процесс в последнее время: *am trying*."
      },
      {
       "a": [
        "is trying",
        "are trying"
       ],
       "why": "С I — *am*: am trying."
      },
      {
       "a": [
        "trying"
       ],
       "why": "Не хватает am: *am trying*."
      },
      {
       "a": [
        "am triing",
        "am tring"
       ],
       "why": "try + ing — просто добавь -ing: *trying*."
      }
     ],
     "other": "Нужно am + trying.",
     "retry": {
      "q": "We ___ (plan) a surprise party for Dad at the moment.",
      "answers": [
       "are planning",
       "'re planning"
      ],
      "why": "at the moment — сейчас; we — *are planning*. n удваивается.",
      "wrong": [
       {
        "a": [
         "plan"
        ],
        "why": "at the moment — процесс сейчас: *are planning*."
       },
       {
        "a": [
         "are planing"
        ],
        "why": "plan: короткий слог, n удваивается — *planning*."
       },
       {
        "a": [
         "is planning",
         "am planning"
        ],
        "why": "С we — *are*: are planning."
       },
       {
        "a": [
         "planning"
        ],
        "why": "Не хватает are: *are planning*."
       }
      ],
      "other": "Нужно are + planning."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Не в эту минуту",
   "hint": "Right now, Look! — в эту минуту. this year, these days, пока папы нет — в эти дни или временно, не обязательно в эту минуту.",
   "items": [
    {
     "task": "Нажми на глаголы с -ing, которые описывают не эту минуту, а эти дни или временную ситуацию.",
     "text": "Hi Lucy! I'm writing this on the bus. Dad is working in Scotland this year, so Mum is looking after us alone. These days my brother is helping her a lot. Right now he is cooking dinner.",
     "ok": [
      10,
      18,
      27
     ],
     "notes": {
      "3": "Пишу прямо сейчас, в автобусе.",
      "35": "Right now — готовит в эту минуту."
     },
     "why": "Не в эту минуту, а временно или в эти дни: *working* (this year), *looking* (пока папы нет), *helping* (these days). writing и cooking — прямо сейчас.",
     "retry": {
      "task": "Нажми на глаголы с -ing, которые описывают не эту минуту, а эти дни или временную ситуацию.",
      "text": "Grandma is living with us for a few months. My parents are working late this week, and these days Grandma is teaching me to cook. At the moment we are sitting in the garden. Look, my cat is chasing a butterfly!",
      "ok": [
       2,
       12,
       21
      ],
      "notes": {
       "30": "At the moment — сидим в эту минуту.",
       "38": "Look! — гоняется прямо сейчас."
      },
      "why": "Не в эту минуту, а временно или в эти дни: *living* (for a few months), *working* (this week), *teaching* (these days). sitting и chasing — прямо сейчас."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Составь предложение",
   "say": "Составь предложение в Present Continuous. Сокращения (I'm, she's) тоже засчитаем.",
   "hint": "Кто + am / is / are + глагол с -ing + остальное. Слово-подсказку (these days, this week) поставь в конец.",
   "items": [
    {
     "src": "my sister / spend / a lot of time with her friends / these days",
     "task": "Начни так: My sister …",
     "answers": [
      "My sister is spending a lot of time with her friends these days.",
      "My sister's spending a lot of time with her friends these days."
     ],
     "why": "these days — процесс в эти дни: *My sister is spending…*",
     "wrong": [
      {
       "a": [
        "My sister spends a lot of time with her friends these days.",
        "My sister spend a lot of time with her friends these days."
       ],
       "why": "these days — процесс в последнее время: *is spending*."
      },
      {
       "a": [
        "My sister spending a lot of time with her friends these days."
       ],
       "why": "Не хватает is: *My sister is spending…*"
      }
     ],
     "other": "My sister + is + spending + a lot of time with her friends + these days.",
     "retry": {
      "src": "my parents / look for / a bigger flat / at the moment",
      "task": "Начни так: My parents …",
      "answers": [
       "My parents are looking for a bigger flat at the moment."
      ],
      "why": "at the moment — сейчас, в этот период: *My parents are looking for…*",
      "wrong": [
       {
        "a": [
         "My parents look for a bigger flat at the moment."
        ],
        "why": "at the moment — процесс сейчас: *are looking*."
       },
       {
        "a": [
         "My parents is looking for a bigger flat at the moment."
        ],
        "why": "My parents — двое: *are looking*."
       },
       {
        "a": [
         "My parents looking for a bigger flat at the moment."
        ],
        "why": "Не хватает are: *My parents are looking…*"
       }
      ],
      "other": "My parents + are + looking for + a bigger flat + at the moment."
     }
    },
    {
     "src": "I / stay / with my aunt / this week",
     "task": "Начни так: I …",
     "answers": [
      "I am staying with my aunt this week.",
      "I'm staying with my aunt this week."
     ],
     "why": "this week — временно: *I am staying…*",
     "wrong": [
      {
       "a": [
        "I stay with my aunt this week."
       ],
       "why": "this week — только на этой неделе, временно: *am staying*."
      },
      {
       "a": [
        "I is staying with my aunt this week.",
        "I are staying with my aunt this week."
       ],
       "why": "С I — *am*: I am staying."
      },
      {
       "a": [
        "I staying with my aunt this week."
       ],
       "why": "Не хватает am: *I am staying…*"
      }
     ],
     "other": "I + am + staying + with my aunt + this week.",
     "retry": {
      "src": "Jack / look after / his little brother / today",
      "task": "Начни так: Jack …",
      "answers": [
       "Jack is looking after his little brother today.",
       "Jack's looking after his little brother today."
      ],
      "why": "today — только сегодня, временно: *Jack is looking after…*",
      "wrong": [
       {
        "a": [
         "Jack looks after his little brother today."
        ],
        "why": "today — только сегодня, временно: *is looking after*."
       },
       {
        "a": [
         "Jack looking after his little brother today."
        ],
        "why": "Не хватает is: *Jack is looking after…*"
       },
       {
        "a": [
         "Jack are looking after his little brother today."
        ],
        "why": "Jack — один: *is looking after*."
       }
      ],
      "other": "Jack + is + looking after + his little brother + today."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Ответь на вопрос",
   "say": "Подбери ответ к каждому вопросу.",
   "hint": "Ответ должен подходить по смыслу. Все ответы — о том, что происходит сейчас, в эти дни или временно.",
   "items": [
    {
     "pairs": [
      {
       "l": "Why is Ella crying?",
       "r": "She's watching a sad film.",
       "why": "Плачет, потому что прямо сейчас смотрит грустный фильм."
      },
      {
       "l": "Why are you so busy these days?",
       "r": "I'm preparing for the school concert.",
       "why": "Занят в эти дни, потому что готовится к концерту."
      },
      {
       "l": "Where's Grandpa?",
       "r": "He's reading in the garden.",
       "why": "Где он сейчас — читает в саду."
      },
      {
       "l": "Why is your cousin sleeping on your sofa?",
       "r": "He's looking for a flat in our town.",
       "why": "Спит у нас временно, пока ищет квартиру."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Why is Dad smiling?",
        "r": "He's reading a message from my sister.",
        "why": "Улыбается, потому что прямо сейчас читает сообщение."
       },
       {
        "l": "Why is Nick so tired these days?",
        "r": "He's training for a big match.",
        "why": "Устаёт, потому что в эти дни тренируется."
       },
       {
        "l": "Where are the kids?",
        "r": "They're playing in their room.",
        "why": "Где они сейчас — играют в комнате."
       },
       {
        "l": "Why is your aunt staying with you?",
        "r": "Workers are repairing her roof.",
        "why": "Живёт у нас временно, пока чинят крышу."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Исправление может состоять из двух слов.",
   "hint": "Подсказки Look!, Listen!, these days, this year, this week требуют am / is / are + V-ing.",
   "items": [
    {
     "s": "Look! Our cat sits on Dad's newspaper.",
     "bad": 3,
     "fix": [
      "is sitting"
     ],
     "why": "Look! — прямо сейчас: *is sitting*. t удваивается.",
     "wrong": [
      {
       "a": [
        "sitting",
        "siting"
       ],
       "why": "Нужны обе части, и t удваивается: *is sitting*."
      },
      {
       "a": [
        "is siting"
       ],
       "why": "sit: t удваивается — *sitting*."
      }
     ],
     "pick": {
      "0": "*Look!* — подсказка: смотрим прямо сейчас."
     },
     "retry": {
      "s": "Listen! The neighbours play loud music.",
      "bad": 3,
      "fix": [
       "are playing"
      ],
      "why": "Listen! — прямо сейчас; neighbours — они: *are playing*.",
      "wrong": [
       {
        "a": [
         "playing"
        ],
        "why": "Нужны обе части: *are playing*."
       },
       {
        "a": [
         "is playing"
        ],
        "why": "The neighbours — много: *are playing*."
       }
      ],
      "pick": {
       "0": "*Listen!* — подсказка: слышим прямо сейчас."
      }
     }
    },
    {
     "s": "My brother studies in Manchester this year, so his room is empty.",
     "bad": 2,
     "fix": [
      "is studying"
     ],
     "why": "this year — временно: *is studying*.",
     "wrong": [
      {
       "a": [
        "studying"
       ],
       "why": "Нужны обе части: *is studying*."
      },
      {
       "a": [
        "is studing"
       ],
       "why": "y сохраняется: *studying*."
      }
     ],
     "pick": {
      "6": "*this year* — подсказка: только в этом году, временно.",
      "10": "*his room is empty* — это верно: комната пустая."
     },
     "retry": {
      "s": "These days my mum learns Spanish for her new job.",
      "bad": 4,
      "fix": [
       "is learning"
      ],
      "why": "these days — процесс в эти дни: *is learning*.",
      "wrong": [
       {
        "a": [
         "learning"
        ],
        "why": "Нужны обе части: *is learning*."
       },
       {
        "a": [
         "are learning"
        ],
        "why": "my mum — одна: *is learning*."
       }
      ],
      "pick": {
       "0": "*These days* — подсказка: в эти дни, в последнее время."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Что происходит сейчас, в эти дни или временно? А что — всегда, постоянно?",
   "items": [
    {
     "q": "В четырёх предложениях действие идёт сейчас, в эти дни или временно. Одно — о том, что так всегда. Найди его.",
     "cards": [
      {
       "t": "Grandma is staying with us this week.",
       "why": "Подходит: this week — временно."
      },
      {
       "t": "Look, Dad's dancing with Mum!",
       "why": "Подходит: Look! — прямо сейчас."
      },
      {
       "t": "My brother is working in a café this summer.",
       "why": "Подходит: this summer — временно."
      },
      {
       "t": "These days we're eating dinner together more often.",
       "why": "Подходит: these days — в эти дни."
      },
      {
       "t": "My uncle lives in Canada.",
       "why": "Лишнее: дядя живёт в Канаде постоянно — это Present Simple, *lives*.",
       "ok": true
      }
     ],
     "why": "Сейчас, в эти дни, временно — Present Continuous. Постоянное (uncle lives in Canada) — Present Simple.",
     "retry": {
      "q": "В четырёх предложениях действие идёт сейчас, в эти дни или временно. Одно — о том, что бывает регулярно. Найди его.",
      "cards": [
       {
        "t": "Listen! Somebody's singing.",
        "why": "Подходит: Listen! — прямо сейчас."
       },
       {
        "t": "I'm reading a great book at the moment.",
        "why": "Подходит: at the moment — в этот период."
       },
       {
        "t": "My parents are visiting friends in York today.",
        "why": "Подходит: today — только сегодня."
       },
       {
        "t": "Kate is using her sister's laptop this week.",
        "why": "Подходит: this week — временно."
       },
       {
        "t": "My grandad grows tomatoes every summer.",
        "why": "Лишнее: every summer — регулярно, это Present Simple, *grows*.",
        "ok": true
       }
      ],
      "why": "Сейчас, в эти дни, временно — Present Continuous. Регулярное (every summer) — Present Simple."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Что пишет Меган?",
   "say": "Прочитай сообщение и реши, верно ли утверждение.",
   "hint": "Right now — в эту минуту. These days, this month — в эти дни, временно.",
   "items": [
    {
     "q": "*Megan:* «This month I'm living with my grandparents because my parents are working in Dubai. These days Grandad is teaching me to play chess. Right now Grandma is making pancakes and I'm writing to you!» Верно ли это?",
     "rows": [
      {
       "s": "Megan always lives with her grandparents.",
       "ok": false,
       "why": "This month — она живёт у бабушки с дедушкой только в этом месяце, временно.",
       "brief": "Нет: только в этом месяце."
      },
      {
       "s": "Megan's parents are away for a short time.",
       "ok": true,
       "why": "This month… my parents are working in Dubai — временно.",
       "brief": "Да: временно."
      },
      {
       "s": "Right now Megan is playing chess.",
       "ok": false,
       "why": "Right now она пишет сообщение (*I'm writing*). Шахматы — *these days*, в эти дни.",
       "brief": "Нет: сейчас она пишет."
      },
      {
       "s": "These days Megan is learning chess.",
       "ok": true,
       "why": "These days Grandad is teaching me to play chess.",
       "brief": "Да: these days."
      },
      {
       "s": "At the moment Grandma is busy in the kitchen.",
       "ok": true,
       "why": "Right now Grandma is making pancakes.",
       "brief": "Да: печёт блины."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Right now — в эту минуту; these days, this month — в эти дни и временно. Всё это Present Continuous.",
     "retry": {
      "q": "*Daniel:* «My cousin Max is staying with us this week. He's sleeping in my room, so I'm sleeping on the sofa! These days we're going to the beach every afternoon. Right now Max is having breakfast and I'm waiting for him.» Верно ли это?",
      "rows": [
       {
        "s": "Max lives with Daniel's family.",
        "ok": false,
        "why": "is staying … this week — только на этой неделе, временно.",
        "brief": "Нет: только эту неделю."
       },
       {
        "s": "Daniel is sleeping on the sofa for a few nights.",
        "ok": true,
        "why": "Пока Макс гостит — временно.",
        "brief": "Да: временно."
       },
       {
        "s": "Right now Max is eating.",
        "ok": true,
        "why": "Right now Max is having breakfast.",
        "brief": "Да: завтракает."
       },
       {
        "s": "Right now the boys are at the beach.",
        "ok": false,
        "why": "Right now Макс завтракает, а Дэниел его ждёт. Пляж — *these days*.",
        "brief": "Нет: сейчас завтрак."
       },
       {
        "s": "Daniel is waiting for his cousin at the moment.",
        "ok": true,
        "why": "I'm waiting for him.",
        "brief": "Да: ждёт."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Right now — в эту минуту; these days, this week — в эти дни и временно."
     }
    }
   ]
  }
 ]
};
