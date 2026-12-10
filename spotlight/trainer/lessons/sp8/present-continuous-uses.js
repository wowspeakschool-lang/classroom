/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-present-continuous-uses",
 "grade": 8,
 "group": "10+",
 "module": "Module 1 · Socialising",
 "topic": "Present Continuous",
 "title": "Present Continuous: сейчас и временно (now, these days)",
 "video": "10+/10+/13+/Present tenses (review) + character and relationships/Present tenses (review) + character and relationships.mp4",
 "memo": {
  "rule": "Present Continuous — это {b:am / is / are} + глагол с {o:-ing}. Так говорят о том, что происходит *прямо сейчас* или *временно* — в эти дни, на этой неделе, а потом закончится.",
  "table": {
   "head": [
    "",
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "*Сейчас*",
     "в момент разговора\n{p:now, at the moment, Look! Listen!}",
     "Shh! Dad {b:is} talk{o:ing} on the phone.\nТише! Папа говорит по телефону."
    ],
    [
     "*Временно*",
     "в эти дни, но не всегда\n{p:these days, this week, this month, at present}",
     "I{b:'m} prepar{o:ing} for my exams this month.\nВ этом месяце я готовлюсь к экзаменам."
    ]
   ]
  },
  "tables": [
   {
    "title": "am, is или are",
    "head": [
     "",
     "Форма",
     "Пример"
    ],
    "rows": [
     [
      "I",
      "{b:am} ('m) + {o:-ing}",
      "I{b:'m} stay{o:ing} with my aunt.\nЯ живу (пока) у тёти."
     ],
     [
      "he, she, it",
      "{b:is} ('s) + {o:-ing}",
      "Lena {b:is} work{o:ing} in a café this summer.\nЭтим летом Лена работает в кафе."
     ],
     [
      "we, you, they",
      "{b:are} ('re) + {o:-ing}",
      "Look! They{b:'re} wav{o:ing} at us.\nСмотри! Они нам машут."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Look! The baby sleeps.",
    "good": "Look! The baby is sleeping.",
    "why": "Look! — значит прямо сейчас: *is sleeping*."
   },
   {
    "bad": "I staying with my cousin this week.",
    "good": "I'm staying with my cousin this week.",
    "why": "Без am / is / are нельзя: *I'm* staying."
   },
   {
    "bad": "She is work at a café this summer.",
    "good": "She is working at a café this summer.",
    "why": "После is — глагол с *-ing*."
   }
  ],
  "remember": "Сейчас или временно → {b:am / is / are} + {o:-ing}. Подсказки: *now, at the moment, Look!, Listen!, these days, this week, this month*.",
  "note": "«Временно» — не обязательно в эту секунду: I'm reading a great book this week — книгу я читаю в эти дни, а прямо сейчас, может быть, сплю.",
  "examples": [
   {
    "en": "Listen! Someone is knocking at the door.",
    "ru": "Послушай! Кто-то стучит в дверь."
   },
   {
    "en": "My cousin is staying with us this week.",
    "ru": "На этой неделе у нас гостит мой двоюродный брат."
   },
   {
    "en": "Dad is working in Kazan at present.",
    "ru": "Сейчас (в этот период) папа работает в Казани."
   },
   {
    "en": "I can't talk now — I'm having dinner.",
    "ru": "Я не могу сейчас говорить — я ужинаю."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Прямо сейчас или временно?",
   "hint": "Прямо сейчас — подсказки Look!, Listen!, Shh!, now. Временно — this week, this month, these days, at present: действие идёт в этот период, но не обязательно в эту секунду.",
   "items": [
    {
     "cols": [
      "Прямо сейчас",
      "Временно, в эти дни"
     ],
     "why": "Look!, Listen!, Shh!, Hurry up! — действие идёт прямо сейчас. this week, this month, at present — временная ситуация.",
     "cards": [
      {
       "t": "Listen! Someone is knocking at the door.",
       "c": 0,
       "why": "*Listen!* — стук слышен прямо сейчас."
      },
      {
       "t": "Shh! The baby is sleeping.",
       "c": 0,
       "why": "*Shh!* — малыш спит прямо сейчас, поэтому тише."
      },
      {
       "t": "Look! Jack is waving at us.",
       "c": 0,
       "why": "*Look!* — Джек машет прямо сейчас."
      },
      {
       "t": "My cousin is staying with us this week.",
       "c": 1,
       "why": "*this week* — брат гостит только на этой неделе: временно."
      },
      {
       "t": "I'm preparing for my exams this month.",
       "c": 1,
       "why": "*this month* — готовлюсь в этом месяце, а не каждую секунду: временно."
      },
      {
       "t": "Dad is working in Kazan at present.",
       "c": 1,
       "why": "*at present* — в этот период папа работает в Казани, потом вернётся: временно."
      }
     ],
     "retry": {
      "cols": [
       "Прямо сейчас",
       "Временно, в эти дни"
      ],
      "why": "Look!, Be quiet!, Hurry up! — действие идёт прямо сейчас. this summer, these days, this term — временная ситуация.",
      "cards": [
       {
        "t": "Look! It's snowing!",
        "c": 0,
        "why": "*Look!* — снег идёт прямо сейчас."
       },
       {
        "t": "Be quiet! Grandma is watching the news.",
        "c": 0,
        "why": "*Be quiet!* — бабушка смотрит новости прямо сейчас."
       },
       {
        "t": "Hurry up! Everyone is waiting for you.",
        "c": 0,
        "why": "*Hurry up!* — тебя ждут прямо сейчас."
       },
       {
        "t": "Kate is learning to drive this summer.",
        "c": 1,
        "why": "*this summer* — учится водить этим летом: временно."
       },
       {
        "t": "My brother is reading a great book about space these days.",
        "c": 1,
        "why": "*these days* — читает в эти дни, а не в эту секунду: временно."
       },
       {
        "t": "Our class is using a new textbook this term.",
        "c": 1,
        "why": "*this term* — новый учебник только в этой четверти: временно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в Present Continuous",
   "hint": "am / is / are + глагол с -ing. Смотри, кто делает: один — is, несколько — are, I — am.",
   "items": [
    {
     "q": "Look! Our new neighbours ___ (move) in next door.",
     "answers": [
      "are moving",
      "'re moving"
     ],
     "why": "*Look!* — прямо сейчас; neighbours — много людей (they), поэтому *are moving*.",
     "wrong": [
      {
       "a": [
        "move",
        "moves"
       ],
       "why": "*Look!* — это происходит прямо сейчас: нужно are + -ing — *are moving*."
      },
      {
       "a": [
        "is moving"
       ],
       "why": "neighbours — их несколько (they), поэтому *are*, а не is: *are moving*."
      },
      {
       "a": [
        "are move",
        "are moveing"
       ],
       "why": "После are нужен глагол с -ing, а у move буква e перед -ing выпадает: *moving*."
      }
     ],
     "other": "Нужно два слова: are + move с окончанием -ing.",
     "retry": {
      "q": "Shh! Mum ___ (talk) to my teacher on the phone.",
      "answers": [
       "is talking",
       "'s talking"
      ],
      "why": "*Shh!* — прямо сейчас; Mum — она одна (she), поэтому *is talking*.",
      "wrong": [
       {
        "a": [
         "talks",
         "talk"
        ],
        "why": "*Shh!* — мама говорит прямо сейчас: нужно is + -ing — *is talking*."
       },
       {
        "a": [
         "are talking"
        ],
        "why": "Mum — один человек (she), поэтому *is*, а не are: *is talking*."
       },
       {
        "a": [
         "is talk"
        ],
        "why": "После is нужен глагол с -ing: *is talking*."
       }
      ],
      "other": "Нужно два слова: is + talk с окончанием -ing."
     }
    },
    {
     "q": "Listen! The baby ___ (cry).",
     "answers": [
      "is crying",
      "'s crying"
     ],
     "why": "*Listen!* — малыш плачет прямо сейчас: *is crying*.",
     "wrong": [
      {
       "a": [
        "cries",
        "cry"
       ],
       "why": "*Listen!* — это происходит сейчас: is + -ing — *is crying*."
      },
      {
       "a": [
        "are crying"
       ],
       "why": "the baby — один (he / she), поэтому *is crying*."
      },
      {
       "a": [
        "is criing",
        "is cring"
       ],
       "why": "У cry y остаётся, просто добавляем -ing: *crying*."
      }
     ],
     "other": "Нужно два слова: is + cry с -ing.",
     "retry": {
      "q": "Look! Those boys ___ (swim) in the river.",
      "answers": [
       "are swimming",
       "'re swimming"
      ],
      "why": "*Look!* — мальчики плавают прямо сейчас: *are swimming*. У swim m удваивается.",
      "wrong": [
       {
        "a": [
         "swim",
         "swims"
        ],
        "why": "*Look!* — это происходит сейчас: are + -ing — *are swimming*."
       },
       {
        "a": [
         "is swimming"
        ],
        "why": "those boys — их несколько (they), поэтому *are swimming*."
       },
       {
        "a": [
         "are swiming"
        ],
        "why": "swim — короткий, гласная + согласная: m удваиваем — *swimming*."
       }
      ],
      "other": "Нужно два слова: are + swim с -ing (не забудь удвоить m)."
     }
    },
    {
     "q": "This month I ___ (learn) to play the guitar.",
     "answers": [
      "am learning",
      "'m learning"
     ],
     "why": "*This month* — временно, в этом месяце: *am learning*.",
     "wrong": [
      {
       "a": [
        "learn"
       ],
       "why": "I learn — так говорят о том, что всегда. А здесь только в этом месяце: *am learning*."
      },
      {
       "a": [
        "is learning",
        "are learning"
       ],
       "why": "С I нужно am: *am learning*."
      },
      {
       "a": [
        "am learn"
       ],
       "why": "После am — глагол с -ing: *am learning*."
      }
     ],
     "other": "Нужно два слова: am + learn с -ing.",
     "retry": {
      "q": "Dad ___ (work) in Kazan at present.",
      "answers": [
       "is working",
       "'s working"
      ],
      "why": "*at present* — в этот период, временно: Dad *is working*.",
      "wrong": [
       {
        "a": [
         "works",
         "work"
        ],
        "why": "*at present* — это временно: *is working*."
       },
       {
        "a": [
         "are working"
        ],
        "why": "Dad — один человек (he), поэтому *is working*."
       },
       {
        "a": [
         "is work"
        ],
        "why": "После is — глагол с -ing: *is working*."
       }
      ],
      "other": "Нужно два слова: is + work с -ing."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Происходит прямо сейчас или временно (this week, this month, at present)? Тогда am / is / are + -ing.",
   "items": [
    {
     "q": "Lena's bike is broken, so this week she ___ to school by bus.",
     "opts": [
      {
       "t": "is going",
       "ok": true,
       "why": "Велосипед сломан, и только *this week* она ездит на автобусе — временная ситуация: *is going*."
      },
      {
       "t": "goes",
       "why": "goes — так говорят о том, что бывает всегда, как обычно. А здесь временно, только на этой неделе: *is going*."
      },
      {
       "t": "is go",
       "why": "После is глагол нужен с -ing: *is going*."
      }
     ],
     "retry": {
      "q": "Our English teacher is ill, so Mr Brown ___ our lessons this week.",
      "opts": [
       {
        "t": "is teaching",
        "ok": true,
        "why": "Мистер Браун ведёт уроки только *this week*, пока учитель болеет: временно — *is teaching*."
       },
       {
        "t": "teaches",
        "why": "teaches — так говорят о постоянном. А здесь временно, только на этой неделе: *is teaching*."
       },
       {
        "t": "are teaching",
        "why": "Mr Brown — один человек (he), поэтому *is teaching*, а не are."
       }
      ]
     }
    },
    {
     "q": "Please turn the music down. Grandpa ___ to sleep.",
     "opts": [
      {
       "t": "is trying",
       "ok": true,
       "why": "Дедушка пытается заснуть прямо сейчас: *is trying*."
      },
      {
       "t": "tries",
       "why": "tries — так говорят о том, что бывает обычно. А здесь прямо сейчас: *is trying*."
      },
      {
       "t": "are trying",
       "why": "Grandpa — один человек (he), поэтому *is trying*."
      }
     ],
     "retry": {
      "q": "Sorry, I can't answer the phone right now. I ___ a bath.",
      "opts": [
       {
        "t": "am having",
        "ok": true,
        "why": "*right now* — принимаю ванну прямо сейчас: *am having*."
       },
       {
        "t": "have",
        "why": "I have a bath — «я (обычно) принимаю ванну». А здесь прямо сейчас: *am having*."
       },
       {
        "t": "is having",
        "why": "С I нужно am: *am having*."
       }
      ]
     }
    },
    {
     "q": "My parents are abroad, so at present I ___ with my grandparents.",
     "opts": [
      {
       "t": "am living",
       "ok": true,
       "why": "*at present* — пока родители за границей, временно: *am living*."
      },
      {
       "t": "live",
       "why": "I live — так говорят о постоянном. А здесь временно, пока родители за границей: *am living*."
      },
      {
       "t": "living",
       "why": "Без am нельзя: *I am living*."
      }
     ],
     "retry": {
      "q": "This term our class ___ a project about the environment.",
      "opts": [
       {
        "t": "is doing",
        "ok": true,
        "why": "*This term* — только в этой четверти, временно: *is doing*."
       },
       {
        "t": "does",
        "why": "does — так говорят о постоянном. А проект — только в этой четверти: *is doing*."
       },
       {
        "t": "is do",
        "why": "После is глагол нужен с -ing: *is doing*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Сейчас или временно?",
   "hint": "Временная ситуация — то, что идёт в этот период: this week, this month, this year. «Прямо сейчас» — right now, at the moment.",
   "items": [
    {
     "task": "Нажми на глаголы с -ing, которые рассказывают о *временной* ситуации (в эти дни), а не о том, что происходит прямо сейчас.",
     "text": "Hi Max! I'm writing to you from my grandparents' house. I'm staying here this week because my parents are working in Kazan this month. Right now Grandpa is making pancakes for us. Talk soon!",
     "ok": [
      11,
      19
     ],
     "notes": {
      "3": "*writing* — письмо пишут прямо сейчас, в эту минуту. Это «сейчас», а не «временно».",
      "28": "*Right now* — дедушка печёт блины прямо сейчас. Это «сейчас», а не «временно»."
     },
     "why": "Временно: I'm staying here *this week*, my parents are working in Kazan *this month*. Прямо сейчас: I'm writing, Grandpa is making pancakes *right now*.",
     "retry": {
      "task": "Нажми на глаголы с -ing, которые рассказывают о *временной* ситуации (в эти дни), а не о том, что происходит прямо сейчас.",
      "text": "Hi Ann! I'm sitting in the school library at the moment. Our classroom is closed this week, so we're having lessons in the hall. My sister is studying in London this year. Bye for now!",
      "ok": [
       19,
       27
      ],
      "notes": {
       "3": "*at the moment* — я сижу в библиотеке прямо сейчас. Это «сейчас», а не «временно»."
      },
      "why": "Временно: we're having lessons in the hall *this week*, my sister is studying in London *this year*. Прямо сейчас: I'm sitting in the library *at the moment*."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Звонок другу",
   "hint": "Что происходит сейчас или в эти дни — am / is / are + -ing. Проверь, кто делает: I — am, he / she — is, we / they — are.",
   "items": [
    {
     "names": [
      "Nick",
      "Sasha"
     ],
     "scene": "Ник звонит Саше вечером.",
     "lines": [
      {
       "who": 0,
       "t": "Hi Sasha! Are you busy?"
      },
      {
       "who": 1,
       "t": "A bit. I ___ dinner with my family.",
       "opts": [
        {
         "t": "am having",
         "ok": true,
         "why": "Ужинает прямо сейчас, во время разговора: *I am having*."
        },
        {
         "t": "have",
         "why": "I have dinner — «я (обычно) ужинаю». А здесь — прямо сейчас: *I am having*."
        },
        {
         "t": "is having",
         "why": "С I нужно am, а не is: *I am having*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Sorry! I just wanted to ask about your cousin. Is he still with you?"
      },
      {
       "who": 1,
       "t": "Yes, he ___ with us until Sunday.",
       "opts": [
        {
         "t": "is staying",
         "ok": true,
         "why": "Гостит только до воскресенья — временно: *is staying*."
        },
        {
         "t": "stays",
         "why": "stays — так говорят о том, что бывает всегда. А брат гостит временно, до воскресенья: *is staying*."
        },
        {
         "t": "are staying",
         "why": "he — один человек, поэтому *is*, а не are: *is staying*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! What are you two doing these days?"
      },
      {
       "who": 1,
       "t": "We ___ for a big football match on Saturday.",
       "opts": [
        {
         "t": "are training",
         "ok": true,
         "why": "Тренируются в эти дни, перед матчем — временно; we — *are*: *We are training*."
        },
        {
         "t": "train",
         "why": "We train — «мы (всегда) тренируемся». А здесь — в эти дни, перед матчем: *We are training*."
        },
        {
         "t": "are train",
         "why": "После are глагол нужен с -ing: *We are training*."
        }
       ]
      }
     ],
     "why": "Сейчас: I am having dinner. Временно: he is staying until Sunday, we are training these days.",
     "retry": {
      "names": [
       "Olga",
       "Tom"
      ],
      "scene": "Ольга пишет Тому в чате после школы.",
      "lines": [
       {
        "who": 0,
        "t": "Hi Tom! Can you come to the park?"
       },
       {
        "who": 1,
        "t": "Sorry, not now. I ___ my little sister with her homework.",
        "opts": [
         {
          "t": "am helping",
          "ok": true,
          "why": "Помогает прямо сейчас, поэтому не может пойти: *I am helping*."
         },
         {
          "t": "help",
          "why": "I help — «я (обычно) помогаю». А здесь — прямо сейчас: *I am helping*."
         },
         {
          "t": "are helping",
          "why": "С I нужно am, а не are: *I am helping*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. And where's your mum? Is she at work?"
       },
       {
        "who": 1,
        "t": "No, she ___ in Sochi this month.",
        "opts": [
         {
          "t": "is working",
          "ok": true,
          "why": "Мама работает в Сочи только в этом месяце — временно: *is working*."
         },
         {
          "t": "works",
          "why": "works — так говорят о постоянном. А здесь временно, *this month*: *is working*."
         },
         {
          "t": "are working",
          "why": "she — один человек, поэтому *is*, а не are: *is working*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And your dad?"
       },
       {
        "who": 1,
        "t": "He and my grandpa ___ our kitchen this week. It's a big mess!",
        "opts": [
         {
          "t": "are painting",
          "ok": true,
          "why": "Красят кухню на этой неделе — временно; he and my grandpa — двое (they): *are painting*."
         },
         {
          "t": "is painting",
          "why": "He and my grandpa — это двое (they), поэтому *are*, а не is: *are painting*."
         },
         {
          "t": "paint",
          "why": "paint — так говорят о том, что бывает всегда. А здесь — только на этой неделе: *are painting*."
         }
        ]
       }
      ],
      "why": "Сейчас: I am helping my sister. Временно: she is working in Sochi this month, they are painting the kitchen this week."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Кто + am / is / are + глагол с -ing + остальное. Слова времени (this month, at the moment) — в конце или в начале.",
   "items": [
    {
     "ru": "В этом месяце я готовлюсь к экзаменам.",
     "words": [
      "I'm",
      "preparing",
      "for",
      "my",
      "exams",
      "this",
      "month"
     ],
     "extra": [
      "prepare"
     ],
     "answer": "I'm preparing for my exams this month.",
     "alt": [
      "This month I'm preparing for my exams."
     ],
     "why": "Временно, в этом месяце: *I'm preparing*.",
     "extraWhy": {
      "prepare": "После I'm нужен глагол с -ing: *preparing*, а не prepare."
     },
     "wrong": [
      {
       "a": "I'm for my exams preparing this month",
       "why": "Глагол с -ing стоит сразу после I'm: *I'm preparing for my exams*."
      }
     ],
     "other": "Начни с I'm preparing …, а this month поставь в конец.",
     "retry": {
      "ru": "Мой брат сейчас играет в футбол в парке.",
      "words": [
       "My",
       "brother",
       "is",
       "playing",
       "football",
       "in",
       "the",
       "park",
       "at",
       "the",
       "moment"
      ],
      "extra": [
       "plays"
      ],
      "answer": "My brother is playing football in the park at the moment.",
      "alt": [
       "At the moment my brother is playing football in the park."
      ],
      "why": "Прямо сейчас: *is playing*.",
      "extraWhy": {
       "plays": "plays — «играет (обычно)». Сейчас — *is playing*."
      },
      "wrong": [
       {
        "a": "My brother playing is football in the park at the moment",
        "why": "Сначала is, потом глагол с -ing: *is playing*."
       }
      ],
      "other": "Начни с My brother is playing …, а at the moment поставь в конец."
     }
    },
    {
     "ru": "Тише! Малыш спит.",
     "words": [
      "Shh!",
      "The",
      "baby",
      "is",
      "sleeping."
     ],
     "extra": [
      "sleeps"
     ],
     "answer": "Shh! The baby is sleeping.",
     "why": "Прямо сейчас: The baby *is sleeping*.",
     "extraWhy": {
      "sleeps": "Малыш спит прямо сейчас: *is sleeping*, а не sleeps."
     },
     "wrong": [
      {
       "a": "Shh! The baby sleeping is.",
       "why": "Сначала is, потом глагол с -ing: *is sleeping*."
      }
     ],
     "other": "Начни с Shh! The baby is …",
     "retry": {
      "ru": "Смотри! Идёт снег!",
      "words": [
       "Look!",
       "It's",
       "snowing!"
      ],
      "extra": [
       "snows"
      ],
      "answer": "Look! It's snowing!",
      "why": "Прямо сейчас: *It's snowing*.",
      "extraWhy": {
       "snows": "Снег идёт прямо сейчас: *It's snowing*, а не snows."
      },
      "wrong": [
       {
        "a": "It's snowing! Look!",
        "why": "Сначала Look!, потом что происходит: *Look! It's snowing!*"
       }
      ],
      "other": "Начни с Look!"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "Сейчас и временно — am / is / are + глагол с -ing. Не пропусти am / is / are и не забудь -ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Сейчас или временно: am / is / are + -ing.",
     "rows": [
      {
       "s": "Look! The children are playing in the snow.",
       "ok": true,
       "why": "*Look!* — прямо сейчас; children — они, поэтому are playing. Всё верно.",
       "brief": "are playing — прямо сейчас."
      },
      {
       "s": "Listen! Somebody sings in the next room.",
       "ok": false,
       "why": "*Listen!* — поют прямо сейчас: Somebody *is singing*.",
       "brief": "Нужно is singing."
      },
      {
       "s": "My aunt is staying with us this week.",
       "ok": true,
       "why": "*this week* — временно: is staying. Всё верно.",
       "brief": "Временно — is staying."
      },
      {
       "s": "I preparing for a test at the moment.",
       "ok": false,
       "why": "Без am нельзя: *I'm preparing*.",
       "brief": "Нужно I'm preparing."
      },
      {
       "s": "We're using a new textbook this term.",
       "ok": true,
       "why": "*this term* — временно: we're using. Всё верно.",
       "brief": "Временно — we're using."
      },
      {
       "s": "Kate is work in a café this summer.",
       "ok": false,
       "why": "После is — глагол с -ing: Kate *is working*.",
       "brief": "Нужно is working."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Сейчас или временно: am / is / are + -ing.",
      "rows": [
       {
        "s": "Shh! Grandpa is sleeping.",
        "ok": true,
        "why": "*Shh!* — дедушка спит прямо сейчас: is sleeping. Всё верно.",
        "brief": "is sleeping — прямо сейчас."
       },
       {
        "s": "Look! It rains.",
        "ok": false,
        "why": "*Look!* — дождь идёт прямо сейчас: It's *raining*.",
        "brief": "Нужно It's raining."
       },
       {
        "s": "My parents are working abroad this year.",
        "ok": true,
        "why": "*this year* — временно: are working. Всё верно.",
        "brief": "Временно — are working."
       },
       {
        "s": "Max are reading a great book these days.",
        "ok": false,
        "why": "Max — один человек (he), поэтому *is reading*.",
        "brief": "Нужно Max is reading."
       },
       {
        "s": "I'm waiting for the bus at the moment.",
        "ok": true,
        "why": "*at the moment* — прямо сейчас: I'm waiting. Всё верно.",
        "brief": "Сейчас — I'm waiting."
       },
       {
        "s": "We living with our grandparents this month.",
        "ok": false,
        "why": "Без are нельзя: *We're living*.",
        "brief": "Нужно We're living."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Действие идёт сейчас или временно — значит, нужен Present Continuous: am / is / are + -ing.",
   "items": [
    {
     "s": "Hurry up! Everybody waits for you outside.",
     "bad": 3,
     "fix": [
      "is waiting"
     ],
     "why": "*Hurry up!* — тебя ждут прямо сейчас: Everybody *is waiting*. Everybody — как he / she, поэтому is.",
     "wrong": [
      {
       "a": [
        "are waiting"
       ],
       "why": "Everybody — «каждый», с ним ставим is, как с he / she: *is waiting*."
      },
      {
       "a": [
        "waiting"
       ],
       "why": "Одного -ing мало, нужен ещё is: *is waiting*."
      }
     ],
     "retry": {
      "s": "This week my sister sleeps in my room because her room is too cold.",
      "bad": 4,
      "fix": [
       "is sleeping",
       "'s sleeping"
      ],
      "why": "*This week* — сестра спит в моей комнате временно: *is sleeping*.",
      "wrong": [
       {
        "a": [
         "sleeping"
        ],
        "why": "Одного -ing мало, нужен ещё is: *is sleeping*."
       },
       {
        "a": [
         "are sleeping"
        ],
        "why": "my sister — одна (she), поэтому *is sleeping*."
       }
      ]
     }
    },
    {
     "s": "Shh! Mum is talk on the phone.",
     "bad": 3,
     "fix": [
      "talking"
     ],
     "why": "После is нужен глагол с -ing: Mum is *talking*.",
     "wrong": [
      {
       "a": [
        "talks"
       ],
       "why": "После is — только глагол с -ing: *talking*."
      }
     ],
     "retry": {
      "s": "Look! Dad is wash the car.",
      "bad": 3,
      "fix": [
       "washing"
      ],
      "why": "После is нужен глагол с -ing: Dad is *washing* the car.",
      "wrong": [
       {
        "a": [
         "washes"
        ],
        "why": "После is — только глагол с -ing: *washing*."
       }
      ]
     }
    },
    {
     "s": "My parents is working in Sochi this month.",
     "bad": 2,
     "fix": [
      "are"
     ],
     "why": "my parents — они (they), поэтому *are* working.",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "am — только с I. С my parents (they) — *are*."
      }
     ],
     "retry": {
      "s": "This week my grandma are staying with us.",
      "bad": 4,
      "fix": [
       "is"
      ],
      "why": "my grandma — она одна (she), поэтому *is* staying.",
      "wrong": [
       {
        "a": [
         "am"
        ],
        "why": "am — только с I. С my grandma (she) — *is*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи, что это временно",
   "hint": "Временно → am / is / are + глагол с -ing. Слово из скобок поставь в конец предложения.",
   "items": [
    {
     "src": "My cousin works in a café. (this summer)",
     "task": "Перепиши так, чтобы было понятно: это только этим летом.",
     "answers": [
      "My cousin is working in a café this summer.",
      "My cousin's working in a café this summer.",
      "This summer my cousin is working in a café.",
      "This summer my cousin's working in a café."
     ],
     "why": "*this summer* — временно: My cousin *is working* in a café this summer.",
     "wrong": [
      {
       "a": [
        "My cousin works in a café this summer."
       ],
       "why": "works — так говорят о постоянном. Временно — *is working*."
      },
      {
       "a": [
        "My cousin is work in a café this summer."
       ],
       "why": "После is — глагол с -ing: *is working*."
      },
      {
       "a": [
        "My cousin are working in a café this summer."
       ],
       "why": "my cousin — один человек, поэтому *is working*."
      }
     ],
     "other": "Поставь is перед глаголом, добавь -ing и в конце — this summer.",
     "retry": {
      "src": "Ann takes the bus to school. (this week)",
      "task": "Перепиши так, чтобы было понятно: это только на этой неделе.",
      "answers": [
       "Ann is taking the bus to school this week.",
       "Ann's taking the bus to school this week.",
       "This week Ann is taking the bus to school.",
       "This week Ann's taking the bus to school."
      ],
      "why": "*this week* — временно: Ann *is taking* the bus to school this week.",
      "wrong": [
       {
        "a": [
         "Ann takes the bus to school this week."
        ],
        "why": "takes — так говорят о постоянном. Временно — *is taking*."
       },
       {
        "a": [
         "Ann is takeing the bus to school this week.",
         "Ann is take the bus to school this week."
        ],
        "why": "После is — глагол с -ing, а у take буква e выпадает: *taking*."
       }
      ],
      "other": "Поставь is перед глаголом, добавь -ing и в конце — this week."
     }
    },
    {
     "src": "We have lessons in the hall. (this week)",
     "task": "Перепиши так, чтобы было понятно: это только на этой неделе.",
     "answers": [
      "We're having lessons in the hall this week.",
      "We are having lessons in the hall this week.",
      "This week we're having lessons in the hall.",
      "This week we are having lessons in the hall."
     ],
     "why": "*this week* — временно: *We're having* lessons in the hall this week.",
     "wrong": [
      {
       "a": [
        "We have lessons in the hall this week."
       ],
       "why": "have — так говорят о постоянном. Временно — *We're having*."
      },
      {
       "a": [
        "We're haveing lessons in the hall this week.",
        "We are haveing lessons in the hall this week."
       ],
       "why": "У have перед -ing e выпадает: *having*."
      },
      {
       "a": [
        "We're have lessons in the hall this week.",
        "We are have lessons in the hall this week."
       ],
       "why": "После are — глагол с -ing: *having*."
      }
     ],
     "other": "Поставь are перед глаголом, добавь -ing и в конце — this week.",
     "retry": {
      "src": "My sister helps in the shop. (this summer)",
      "task": "Перепиши так, чтобы было понятно: это только этим летом.",
      "answers": [
       "My sister is helping in the shop this summer.",
       "My sister's helping in the shop this summer.",
       "This summer my sister is helping in the shop.",
       "This summer my sister's helping in the shop."
      ],
      "why": "*this summer* — временно: My sister *is helping* in the shop this summer.",
      "wrong": [
       {
        "a": [
         "My sister helps in the shop this summer."
        ],
        "why": "helps — так говорят о постоянном. Временно — *is helping*."
       },
       {
        "a": [
         "My sister is help in the shop this summer."
        ],
        "why": "После is — глагол с -ing: *helping*."
       }
      ],
      "other": "Поставь is перед глаголом, добавь -ing и в конце — this summer."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Собери предложения",
   "hint": "Смотри на начало: кто делает и есть ли am / is / are. После am / is / are — глагол с -ing.",
   "items": [
    {
     "pairs": [
      {
       "l": "Look! The children are",
       "r": "building a snowman.",
       "why": "are + -ing: The children *are building* a snowman — прямо сейчас."
      },
      {
       "l": "Shh! Grandpa is",
       "r": "sleeping in his armchair.",
       "why": "is + -ing: Grandpa *is sleeping* — прямо сейчас."
      },
      {
       "l": "This week I'm",
       "r": "staying with my aunt in Tver.",
       "why": "I'm + -ing: *I'm staying* with my aunt this week — временно."
      },
      {
       "l": "At present my parents",
       "r": "are working in Kazan.",
       "why": "Здесь нет are в начале — он во второй половине: my parents *are working* — временно."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Listen! The birds are",
        "r": "singing in the garden.",
        "why": "are + -ing: The birds *are singing* — прямо сейчас."
       },
       {
        "l": "Be quiet! Mum is",
        "r": "talking to her boss on the phone.",
        "why": "is + -ing: Mum *is talking* — прямо сейчас."
       },
       {
        "l": "This month we're",
        "r": "learning to dance.",
        "why": "we're + -ing: *we're learning* to dance this month — временно."
       },
       {
        "l": "These days my brother",
        "r": "is reading a book about space.",
        "why": "Здесь нет is в начале — он во второй половине: my brother *is reading* — временно."
       }
      ]
     }
    }
   ]
  }
 ]
};
