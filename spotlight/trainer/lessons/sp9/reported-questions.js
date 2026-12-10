/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-reported-questions",
 "grade": 9,
 "group": "10+",
 "module": "Module 8 · Challenges",
 "topic": "Reported Speech",
 "title": "Reported questions: He asked where I lived. She asked if I was OK.",
 "memo": {
  "rule": "В пересказе вопрос перестаёт быть вопросом: порядок слов как в обычном предложении — *кто* + {o:глагол}, без do / did и без «?».",
  "table": {
   "head": [
    "",
    "Спросили",
    "Пересказали"
   ],
   "rows": [
    [
     "{p:where}",
     "\"{p:Where} do you live?\"",
     "She asked {p:where} I {o:lived}.\nОна спросила, где я живу."
    ],
    [
     "{p:what}",
     "\"{p:What} are you doing?\"",
     "He asked {p:what} I {o:was} doing.\nОн спросил, что я делаю."
    ],
    [
     "*да / нет*\n→ {g:if}",
     "\"Are you OK?\"",
     "He asked {g:if} I {o:was} OK.\nОн спросил, всё ли у меня в порядке."
    ],
    [
     "*да / нет*\n→ {g:whether}",
     "\"Can you swim?\"",
     "She asked {g:whether} I {o:could} swim.\nОна спросила, умею ли я плавать."
    ]
   ]
  },
  "tables": [
   {
    "title": "Что исчезает при пересказе",
    "head": [
     "Убираем",
     "Пример"
    ],
    "rows": [
     [
      "{r:do / does / did}",
      "\"Where {r:did} you go?\" → He asked where I *had gone*.\nОн спросил, куда я ходил."
     ],
     [
      "{r:?}",
      "She asked what time it was{g:.}\nОна спросила, который час."
     ],
     [
      "{r:please, well, oh}",
      "\"{r:Oh,} where is it?\" → He asked where it was.\nОн спросил, где это."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She asked where did I live.",
    "good": "She asked where I lived.",
    "why": "*did* исчезает, порядок прямой: *where I lived*."
   },
   {
    "bad": "He asked was I hungry.",
    "good": "He asked if I was hungry.",
    "why": "Нет вопросительного слова — нужно *if / whether*."
   },
   {
    "bad": "She asked where the camp was?",
    "good": "She asked where the camp was.",
    "why": "В конце — точка, не «?»."
   }
  ],
  "remember": "Вопросительное слово ({p:where, what, why…}) оставляем; если его нет — {g:if / whether}. Дальше — *кто* + {o:глагол}, как в обычном предложении.",
  "note": "Время сдвигается, как в любом пересказе: is → {o:was}, can → {o:could}, have done → {o:had done}.",
  "examples": [
   {
    "en": "The guide asked us how long we had been on the road.",
    "ru": "Гид спросил, сколько времени мы были в пути."
   },
   {
    "en": "Dad asked where I was going.",
    "ru": "Папа спросил, куда я иду."
   },
   {
    "en": "The instructor asked if we could swim.",
    "ru": "Инструктор спросил, умеем ли мы плавать."
   },
   {
    "en": "She asked whether I had ever climbed a mountain.",
    "ru": "Она спросила, поднимался ли я когда-нибудь на гору."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "В пересказе вопроса — прямой порядок: *кто* + глагол. Нет вопросительного слова — *if / whether*.",
   "items": [
    {
     "q": "\"Where are you going?\" Dad asked me. → Dad asked me where ___.",
     "opts": [
      {
       "t": "I was going",
       "ok": true,
       "why": "Прямой порядок: *I was going* (и сдвиг are → was)."
      },
      {
       "t": "was I going",
       "why": "Это порядок вопроса. В пересказе — как в утверждении: *I was going*."
      },
      {
       "t": "am I going",
       "why": "Порядок вопроса и нет сдвига. Правильно: *I was going*."
      }
     ],
     "retry": {
      "q": "\"What are you doing?\" the guide asked us. → The guide asked us what ___.",
      "opts": [
       {
        "t": "we were doing",
        "ok": true,
        "why": "Прямой порядок: *we were doing* (и сдвиг are → were)."
       },
       {
        "t": "were we doing",
        "why": "Это порядок вопроса. В пересказе — как в утверждении: *we were doing*."
       },
       {
        "t": "did we do",
        "why": "*did* в пересказе исчезает, и время другое. Правильно: *we were doing*."
       }
      ]
     }
    },
    {
     "q": "\"Have you ever been rafting?\" Ann asked me. → Ann asked me ___ been rafting.",
     "opts": [
      {
       "t": "if I had ever",
       "ok": true,
       "why": "Нет вопросительного слова — *if*; дальше прямой порядок: *I had ever been*."
      },
      {
       "t": "had I ever",
       "why": "Это порядок вопроса. Нужно *if I had ever been*."
      },
      {
       "t": "that I had ever",
       "why": "*that* — для утверждений. Для вопроса без вопросительного слова — *if / whether*."
      }
     ],
     "retry": {
      "q": "\"Can you swim?\" the instructor asked Tom. → The instructor asked Tom ___ swim.",
      "opts": [
       {
        "t": "whether he could",
        "ok": true,
        "why": "Нет вопросительного слова — *whether*; дальше прямой порядок: *he could swim*."
       },
       {
        "t": "could he",
        "why": "Это порядок вопроса. Нужно *whether he could swim*."
       },
       {
        "t": "that he could",
        "why": "*that* — для утверждений. Для вопроса без вопросительного слова — *if / whether*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Чем начнётся пересказ?",
   "hint": "Если вопрос начинается с where / what / who / how…, это слово остаётся. Если с Is / Do / Can / Did… — в пересказе *if / whether*.",
   "items": [
    {
     "cols": [
      "то же вопросительное слово",
      "if / whether"
     ],
     "cards": [
      {
       "t": "\"Where is the camp?\"",
       "c": 0,
       "why": "Есть *where* — оно и остаётся: asked where the camp was."
      },
      {
       "t": "\"Is the water cold?\"",
       "c": 1,
       "why": "Вопрос «да / нет» — *if / whether*: asked if the water was cold."
      },
      {
       "t": "\"How long is the trail?\"",
       "c": 0,
       "why": "Есть *how long* — остаётся: asked how long the trail was."
      },
      {
       "t": "\"Do you have a map?\"",
       "c": 1,
       "why": "Вопрос «да / нет» — *if / whether*: asked if I had a map."
      },
      {
       "t": "\"Who is your guide?\"",
       "c": 0,
       "why": "Есть *who* — остаётся: asked who my guide was."
      },
      {
       "t": "\"Can we stay here?\"",
       "c": 1,
       "why": "Вопрос «да / нет» — *if / whether*: asked if they could stay there."
      }
     ],
     "why": "Вопросительное слово остаётся; в вопросах «да / нет» — if / whether.",
     "retry": {
      "cols": [
       "то же вопросительное слово",
       "if / whether"
      ],
      "cards": [
       {
        "t": "\"Why are you late?\"",
        "c": 0,
        "why": "Есть *why* — остаётся: asked why I was late."
       },
       {
        "t": "\"Are you tired?\"",
        "c": 1,
        "why": "Вопрос «да / нет» — *if / whether*: asked if I was tired."
       },
       {
        "t": "\"What time does the bus leave?\"",
        "c": 0,
        "why": "Есть *what time* — остаётся: asked what time the bus left."
       },
       {
        "t": "\"Did you see the bear?\"",
        "c": 1,
        "why": "Вопрос «да / нет» — *if / whether*: asked if I had seen the bear."
       },
       {
        "t": "\"Which path is shorter?\"",
        "c": 0,
        "why": "Есть *which path* — остаётся: asked which path was shorter."
       },
       {
        "t": "\"Will it rain?\"",
        "c": 1,
        "why": "Вопрос «да / нет» — *if / whether*: asked if it would rain."
       }
      ],
      "why": "Вопросительное слово остаётся; в вопросах «да / нет» — if / whether."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Вопросительное слово, потом *кто* + глагол. Без do / did. Одно слово лишнее.",
   "items": [
    {
     "ru": "Он спросил меня, где я живу.",
     "words": [
      "he",
      "asked",
      "me",
      "where",
      "I",
      "lived"
     ],
     "extra": [
      "did"
     ],
     "answer": "He asked me where I lived.",
     "why": "*where* + *I lived* — прямой порядок, без do.",
     "extraWhy": {
      "did": "*did* в пересказе вопроса исчезает: where I lived."
     },
     "wrong": [],
     "other": "Начни: He asked me where …",
     "retry": {
      "ru": "Учитель спросил, почему мы опоздали.",
      "words": [
       "the",
       "teacher",
       "asked",
       "why",
       "we",
       "were",
       "late"
      ],
      "extra": [
       "did"
      ],
      "answer": "The teacher asked why we were late.",
      "why": "*why* + *we were late* — прямой порядок.",
      "extraWhy": {
       "did": "*did* здесь не нужен: в пересказе порядок прямой — why we were late."
      },
      "wrong": [],
      "other": "Начни: The teacher asked why …"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Собеседование в лагерь",
   "hint": "Прямой порядок: *кто* + глагол. Нет вопросительного слова — *if / whether*.",
   "items": [
    {
     "names": [
      "Mike",
      "Lena"
     ],
     "scene": "Лена хочет поехать вожатой-волонтёром в летний лагерь. Она рассказывает Майку о собеседовании.",
     "lines": [
      {
       "who": 0,
       "t": "How was the interview for the summer camp?"
      },
      {
       "who": 1,
       "t": "Fine. First they asked me ___.",
       "opts": [
        {
         "t": "how old I was",
         "ok": true,
         "why": "Прямой порядок: *how old I was*."
        },
        {
         "t": "how old was I",
         "why": "Это порядок вопроса. В пересказе — *how old I was*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Did they ask about sports?"
      },
      {
       "who": 1,
       "t": "Yes, they asked ___ swim.",
       "opts": [
        {
         "t": "if I could",
         "ok": true,
         "why": "Нет вопросительного слова — *if*, дальше *I could*."
        },
        {
         "t": "could I",
         "why": "Порядок вопроса и нет if. Нужно *if I could swim*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Then they asked me ___ to be a volunteer.",
       "opts": [
        {
         "t": "why I wanted",
         "ok": true,
         "why": "Прямой порядок, без did: *why I wanted*."
        },
        {
         "t": "why did I want",
         "why": "*did* в пересказе исчезает: *why I wanted*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And at the end?"
      },
      {
       "who": 1,
       "t": "At the end they asked ___ start in June.",
       "opts": [
        {
         "t": "whether I could",
         "ok": true,
         "why": "Нет вопросительного слова — *whether*, дальше *I could*."
        },
        {
         "t": "whether could I",
         "why": "После *whether* — прямой порядок: *I could*."
        }
       ]
      }
     ],
     "why": "Вопросительное слово или if / whether + кто + глагол.",
     "retry": {
      "names": [
       "Sara",
       "Kevin"
      ],
      "scene": "Кевин рассказывает Саре, о чём журналистка спрашивала альпиниста по телевизору.",
      "lines": [
       {
        "who": 0,
        "t": "Did you watch the interview with the climber?"
       },
       {
        "who": 1,
        "t": "Yes! First the reporter asked him how long ___.",
        "opts": [
         {
          "t": "the climb had taken",
          "ok": true,
          "why": "Прямой порядок: *the climb had taken*."
         },
         {
          "t": "had the climb taken",
          "why": "Это порядок вопроса. В пересказе — *the climb had taken*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Then she asked ___ afraid at the top.",
        "opts": [
         {
          "t": "if he had been",
          "ok": true,
          "why": "Нет вопросительного слова — *if*, дальше *he had been*."
         },
         {
          "t": "had he been",
          "why": "Порядок вопроса и нет if. Нужно *if he had been*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What did he say?"
       },
       {
        "who": 1,
        "t": "He said no. Then she asked him ___ next.",
        "opts": [
         {
          "t": "what he was going to do",
          "ok": true,
          "why": "Прямой порядок: *what he was going to do*."
         },
         {
          "t": "what was he going to do",
          "why": "Это порядок вопроса. В пересказе — *what he was going to do*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And at the end she asked ___ try Everest again.",
        "opts": [
         {
          "t": "whether he would",
          "ok": true,
          "why": "Нет вопросительного слова — *whether*, дальше *he would*."
         },
         {
          "t": "whether would he",
          "why": "После *whether* — прямой порядок: *he would*."
         }
        ]
       }
      ],
      "why": "Вопросительное слово или if / whether + кто + глагол."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши одно слово",
   "hint": "Вопрос «да / нет» → *if / whether*. Время сдвигается: is → was.",
   "items": [
    {
     "q": "\"Is the river deep?\" Kim asked. → Kim asked ___ the river was deep.",
     "answers": [
      "if",
      "whether"
     ],
     "why": "Вопрос «да / нет» — *if* или *whether*.",
     "wrong": [
      {
       "a": [
        "that"
       ],
       "why": "*that* — для утверждений. В пересказе вопроса — *if / whether*."
      },
      {
       "a": [
        "is"
       ],
       "why": "Порядок вопроса в пересказе не сохраняем. Нужно *if / whether*."
      }
     ],
     "other": "Впиши слово, которое значит «ли».",
     "retry": {
      "q": "\"Do you like camping?\" Ted asked me. → Ted asked me ___ I liked camping.",
      "answers": [
       "if",
       "whether"
      ],
      "why": "Вопрос «да / нет» — *if* или *whether*.",
      "wrong": [
       {
        "a": [
         "that"
        ],
        "why": "*that* — для утверждений. В пересказе вопроса — *if / whether*."
       },
       {
        "a": [
         "do"
        ],
        "why": "*do* в пересказе исчезает. Нужно *if / whether*."
       }
      ],
      "other": "Впиши слово, которое значит «ли»."
     }
    },
    {
     "q": "\"Where is the first-aid kit?\" asked Ben. → Ben asked where the first-aid kit ___.",
     "answers": [
      "was"
     ],
     "why": "Прямой порядок, глагол в конце и со сдвигом: is → *was*.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "После asked время сдвигается: is → *was*."
      },
      {
       "a": [
        "were"
       ],
       "why": "the first-aid kit — один предмет: *was*."
      }
     ],
     "other": "Впиши глагол to be в прошедшем времени.",
     "retry": {
      "q": "\"What time is it?\" the boy asked. → The boy asked what time it ___.",
      "answers": [
       "was"
      ],
      "why": "Прямой порядок, глагол в конце и со сдвигом: is → *was*.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "После asked время сдвигается: is → *was*."
       },
       {
        "a": [
         "were"
        ],
        "why": "it — *was*, не were."
       }
      ],
      "other": "Впиши глагол to be в прошедшем времени."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что исчезнет?",
   "hint": "При пересказе вопроса исчезают do / does / did, «?» и слова вроде oh, well, please.",
   "items": [
    {
     "task": "Нажми на все слова, которые в пересказе просто исчезнут (а не заменятся другими): Tim asked where he had put his compass. He asked if I could help him find it.",
     "text": "Tim: Oh, where did I put my compass? Well, can you help me find it, please?",
     "ok": [
      1,
      3,
      8,
      15
     ],
     "notes": {
      "2": "*where* остаётся: asked *where* he had put.",
      "9": "*can* не исчезает, а сдвигается: *could*.",
      "6": "*my* не исчезает, а заменяется: *his* compass."
     },
     "why": "*Oh, Well, please* убираем, *did* исчезает (прямой порядок). *where* остаётся; *can* → could, *my* → his — они заменяются.",
     "retry": {
      "task": "Нажми на все слова, которые в пересказе просто исчезнут (а не заменятся другими): Nora asked what time the bus left. She asked if I could check it for her.",
      "text": "Nora: Well, what time does the bus leave? Oh, could you check it for me, please?",
      "ok": [
       1,
       4,
       8,
       15
      ],
      "notes": {
       "2": "*what (time)* остаётся: asked *what time* the bus left.",
       "9": "*could* остаётся как был.",
       "10": "*you* не исчезает, а заменяется: if *I* could check."
      },
      "why": "*Well, Oh, please* убираем, *does* исчезает (прямой порядок). *what time* и *could* остаются."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи вопрос",
   "hint": "Вопросительное слово (или if / whether) + *кто* + глагол со сдвигом. Без do / did.",
   "items": [
    {
     "src": "\"Where do you keep the tents?\" the scout leader asked me.",
     "task": "Перескажи: The scout leader asked me where …",
     "answers": [
      "The scout leader asked me where I kept the tents."
     ],
     "why": "*where* + *I kept* — прямой порядок, без do; keep → kept.",
     "wrong": [
      {
       "a": [
        "The scout leader asked me where did I keep the tents.",
        "The scout leader asked me where do I keep the tents."
       ],
       "why": "*do / did* в пересказе исчезает: where *I kept*."
      },
      {
       "a": [
        "The scout leader asked me where I keep the tents."
       ],
       "why": "После asked время сдвигается: keep → *kept*."
      }
     ],
     "other": "Начни: The scout leader asked me where I …",
     "retry": {
      "src": "\"What do you want for dinner?\" Mum asked us.",
      "task": "Перескажи: Mum asked us what …",
      "answers": [
       "Mum asked us what we wanted for dinner."
      ],
      "why": "*what* + *we wanted* — прямой порядок, без do; want → wanted.",
      "wrong": [
       {
        "a": [
         "Mum asked us what did we want for dinner.",
         "Mum asked us what do we want for dinner."
        ],
        "why": "*do / did* в пересказе исчезает: what *we wanted*."
       },
       {
        "a": [
         "Mum asked us what we want for dinner."
        ],
        "why": "После asked время сдвигается: want → *wanted*."
       }
      ],
      "other": "Начни: Mum asked us what we …"
     }
    },
    {
     "src": "\"Did you enjoy the trip?\" my aunt asked me.",
     "task": "Перескажи: My aunt asked me …",
     "answers": [
      "My aunt asked me if I had enjoyed the trip.",
      "My aunt asked me if I enjoyed the trip.",
      "My aunt asked me whether I had enjoyed the trip.",
      "My aunt asked me whether I enjoyed the trip."
     ],
     "why": "Вопрос «да / нет» → *if / whether*; прямой порядок: *I had enjoyed* (или I enjoyed).",
     "wrong": [
      {
       "a": [
        "My aunt asked me if did I enjoy the trip.",
        "My aunt asked me whether did I enjoy the trip.",
        "My aunt asked me did I enjoy the trip."
       ],
       "why": "*did* исчезает, порядок прямой: *if I had enjoyed*."
      },
      {
       "a": [
        "My aunt asked me if had I enjoyed the trip.",
        "My aunt asked me whether had I enjoyed the trip.",
        "My aunt asked me had I enjoyed the trip."
       ],
       "why": "Порядок вопроса не сохраняем: *if I had enjoyed*."
      },
      {
       "a": [
        "My aunt asked me I had enjoyed the trip."
       ],
       "why": "Не хватает *if / whether* — «ли»."
      }
     ],
     "other": "Начни: My aunt asked me if I …",
     "retry": {
      "src": "\"Have you packed your bag?\" Dad asked me.",
      "task": "Перескажи: Dad asked me …",
      "answers": [
       "Dad asked me if I had packed my bag.",
       "Dad asked me whether I had packed my bag."
      ],
      "why": "Вопрос «да / нет» → *if / whether*; have packed → *had packed*.",
      "wrong": [
       {
        "a": [
         "Dad asked me if had I packed my bag.",
         "Dad asked me whether had I packed my bag.",
         "Dad asked me had I packed my bag."
        ],
        "why": "Порядок вопроса не сохраняем: *if I had packed*."
       },
       {
        "a": [
         "Dad asked me if I have packed my bag.",
         "Dad asked me whether I have packed my bag."
        ],
        "why": "После asked время сдвигается: have packed → *had packed*."
       },
       {
        "a": [
         "Dad asked me I had packed my bag."
        ],
        "why": "Не хватает *if / whether* — «ли»."
       }
      ],
      "other": "Начни: Dad asked me if I …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди ошибку",
   "hint": "Проверь порядок слов: в пересказе — *кто* + глагол, как в утверждении.",
   "items": [
    {
     "q": "В четырёх пересказах всё верно. Где ошибка?",
     "cards": [
      {
       "t": "They asked what time was it.",
       "ok": true,
       "why": "Порядок вопроса! Правильно: what time *it was*."
      },
      {
       "t": "He asked where I was from.",
       "why": "Прямой порядок: where *I was* from — верно."
      },
      {
       "t": "She asked if I was hungry.",
       "why": "*if* + *I was* — верно."
      },
      {
       "t": "He asked whether we had a tent.",
       "why": "*whether* + *we had* — верно."
      },
      {
       "t": "She asked who my guide was.",
       "why": "Прямой порядок: who *my guide was* — верно."
      }
     ],
     "why": "В пересказе вопроса — прямой порядок: кто + глагол.",
     "retry": {
      "q": "В четырёх пересказах всё верно. Где ошибка?",
      "cards": [
       {
        "t": "They asked if could we help.",
        "ok": true,
        "why": "Порядок вопроса! Правильно: if *we could* help."
       },
       {
        "t": "She asked why I was crying.",
        "why": "Прямой порядок: why *I was* crying — верно."
       },
       {
        "t": "He asked how old I was.",
        "why": "Прямой порядок: how old *I was* — верно."
       },
       {
        "t": "She asked where the station was.",
        "why": "Прямой порядок: where *the station was* — верно."
       },
       {
        "t": "He asked whether I liked jazz.",
        "why": "*whether* + *I liked* — верно."
       }
      ],
      "why": "В пересказе вопроса — прямой порядок: кто + глагол."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Для вопроса «да / нет» — *if / whether*, не that. После asked время сдвигается.",
   "items": [
    {
     "s": "The ranger asked us that we had seen any bears.",
     "bad": 4,
     "fix": [
      "if",
      "whether"
     ],
     "why": "Это был вопрос «да / нет» — нужно *if / whether*.",
     "wrong": [
      {
       "a": [
        "did"
       ],
       "why": "*did* в пересказе не нужен. Вместо that — *if / whether*."
      }
     ],
     "pick": {
      "6": "*had seen* — верно: сдвиг уже есть. Ошибка раньше."
     },
     "retry": {
      "s": "My cousin asked me that I wanted to join the club.",
      "bad": 4,
      "fix": [
       "if",
       "whether"
      ],
      "why": "Это был вопрос «да / нет» — нужно *if / whether*.",
      "wrong": [
       {
        "a": [
         "do"
        ],
        "why": "*do* в пересказе не нужен. Вместо that — *if / whether*."
       }
      ],
      "pick": {
       "6": "*wanted* — верно: сдвиг уже есть. Ошибка раньше."
      }
     }
    },
    {
     "s": "Dad asked me where I am going.",
     "bad": 5,
     "fix": [
      "was"
     ],
     "why": "После asked время сдвигается: am → *was*.",
     "wrong": [
      {
       "a": [
        "were"
       ],
       "why": "С *I* — *was*: where I was going."
      }
     ],
     "pick": {
      "3": "*where* — верно: вопросительное слово остаётся. Ошибка дальше."
     },
     "retry": {
      "s": "The teacher asked us what we are doing.",
      "bad": 6,
      "fix": [
       "were"
      ],
      "why": "После asked время сдвигается: are → *were*.",
      "wrong": [
       {
        "a": [
         "was"
        ],
        "why": "С *we* — *were*: what we were doing."
       }
      ],
      "pick": {
       "4": "*what* — верно: вопросительное слово остаётся. Ошибка дальше."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь три вещи: прямой порядок, if / whether в вопросах «да / нет», точка в конце.",
   "items": [
    {
     "q": "Правильно ли составлен пересказ?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "She asked me where I lived.",
       "ok": true,
       "why": "Всё верно: *where I lived*.",
       "brief": "прямой порядок."
      },
      {
       "s": "He asked if I can help him.",
       "ok": false,
       "why": "После asked нужен сдвиг: if I *could* help him.",
       "brief": "if I could help."
      },
      {
       "s": "They asked whether we were lost.",
       "ok": true,
       "why": "Всё верно: *whether we were lost*.",
       "brief": "whether + we were."
      },
      {
       "s": "She asked what did I want.",
       "ok": false,
       "why": "*did* исчезает: what *I wanted*.",
       "brief": "what I wanted."
      },
      {
       "s": "He asked me how old I was.",
       "ok": true,
       "why": "Всё верно: *how old I was*.",
       "brief": "прямой порядок."
      },
      {
       "s": "The guide asked if we had any questions?",
       "ok": false,
       "why": "Пересказ — не вопрос: в конце точка.",
       "brief": "без «?»."
      }
     ],
     "why": "Прямой порядок, if / whether, сдвиг времён, точка в конце.",
     "retry": {
      "q": "Правильно ли составлен пересказ?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "He asked where the nearest shop was.",
        "ok": true,
        "why": "Всё верно: *where the nearest shop was*.",
        "brief": "прямой порядок."
       },
       {
        "s": "She asked me was I cold.",
        "ok": false,
        "why": "Нужно *if / whether* и прямой порядок: if *I was* cold.",
        "brief": "if I was cold."
       },
       {
        "s": "Mum asked if I had finished my homework.",
        "ok": true,
        "why": "Всё верно: *if I had finished*.",
        "brief": "if + I had finished."
       },
       {
        "s": "The coach asked why were we late.",
        "ok": false,
        "why": "Порядок вопроса! Правильно: why *we were* late.",
        "brief": "why we were late."
       },
       {
        "s": "She asked whether I liked climbing.",
        "ok": true,
        "why": "Всё верно: *whether I liked*.",
        "brief": "whether + I liked."
       },
       {
        "s": "He asked what time it was?",
        "ok": false,
        "why": "Пересказ — не вопрос: в конце точка.",
        "brief": "без «?»."
       }
      ],
      "why": "Прямой порядок, if / whether, сдвиг времён, точка в конце."
     }
    }
   ]
  }
 ]
};
