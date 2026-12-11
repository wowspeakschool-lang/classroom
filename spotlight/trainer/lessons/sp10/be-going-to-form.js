/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-be-going-to-form",
 "grade": 10,
 "group": "10+",
 "module": "Module 3 · Schooldays & Work",
 "topic": "be going to",
 "title": "am / is / are going to: решение уже принято",
 "memo": {
  "rule": "Ты *уже решил(а)*, что сделаешь в ближайшее время, — *am / is / are going to* + глагол. По-русски: «я собираюсь…», «я буду…»",
  "table": {
   "head": [
    "Кто",
    "Как",
    "Пример"
   ],
   "rows": [
    [
     "I",
     "{p:am} going to + V",
     "I{p:'m} going to revise tonight.\nСегодня вечером я буду повторять."
    ],
    [
     "he / she / it",
     "{b:is} going to + V",
     "He{b:'s} going to buy a new laptop.\nОн собирается купить новый ноутбук."
    ],
    [
     "we / you / they",
     "{o:are} going to + V",
     "We{o:'re} going to visit a college.\nМы собираемся съездить в колледж."
    ]
   ]
  },
  "tables": [
   {
    "title": "Как понять, что решение уже принято",
    "head": [
     "Сигнал",
     "Пример"
    ],
    "rows": [
     [
      "I've decided…\nI've made up my mind…",
      "I've decided. I{p:'m} going to join the drama club.\nЯ решил. Я запишусь в театральный кружок."
     ],
     [
      "уже всё готово:\nкупил, записался",
      "She has bought paint. She{b:'s} going to paint her room.\nОна купила краску. Она будет красить комнату."
     ],
     [
      "tonight, tomorrow,\nthis weekend, next week",
      "They{o:'re} going to start the project next week.\nОни начнут проект на следующей неделе."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I going to call him tonight.",
    "good": "I'm going to call him tonight.",
    "why": "Без *am / is / are* нельзя."
   },
   {
    "bad": "They is going to visit us.",
    "good": "They are going to visit us.",
    "why": "they — *are*."
   },
   {
    "bad": "He's going to plays football.",
    "good": "He's going to play football.",
    "why": "После going to — без *-s*."
   }
  ],
  "remember": "*going to* всегда идёт вместе с {p:am} / {b:is} / {o:are}: I{p:'m} going to, she{b:'s} going to, they{o:'re} going to.",
  "note": "Короткие формы: I'm, he's, she's, it's, we're, you're, they're. В разговоре их говорят чаще.",
  "examples": [
   {
    "en": "I've decided. I'm going to learn the guitar.",
    "ru": "Я решил. Я буду учиться играть на гитаре."
   },
   {
    "en": "My sister is going to start a part-time job next week.",
    "ru": "На следующей неделе моя сестра выходит на подработку."
   },
   {
    "en": "We've bought the tickets. We're going to see the play on Saturday.",
    "ru": "Мы купили билеты. В субботу мы идём на спектакль."
   },
   {
    "en": "Tom and Ann are going to make a video for the school website.",
    "ru": "Том и Энн собираются снять видео для школьного сайта."
   }
  ]
 },
 "exercises": [
  {
   "type": "gap",
   "title": "am, is или are?",
   "say": "Впиши am, is или are.",
   "hint": "I — *am*; he, she, it, один человек или предмет — *is*; we, you, they, несколько — *are*.",
   "items": [
    {
     "q": "I ___ going to tidy my room this evening.",
     "answers": [
      "am"
     ],
     "why": "С I — *am*: I am going to.",
     "wrong": [
      {
       "a": [
        "is",
        "are"
       ],
       "why": "С I — только *am*."
      }
     ],
     "other": "С I — am.",
     "retry": {
      "q": "I ___ going to call my grandma tonight.",
      "answers": [
       "am"
      ],
      "why": "С I — *am*: I am going to.",
      "wrong": [
       {
        "a": [
         "is",
         "are"
        ],
        "why": "С I — только *am*."
       }
      ],
      "other": "С I — am."
     }
    },
    {
     "q": "My best friend ___ going to start a part-time job next week.",
     "answers": [
      "is"
     ],
     "why": "my best friend — один человек (he / she): *is* going to.",
     "wrong": [
      {
       "a": [
        "am",
        "are"
       ],
       "why": "С my best friend (он, она, оно — один) — *is*."
      }
     ],
     "other": "Один человек — is.",
     "retry": {
      "q": "Our head teacher ___ going to talk to the parents tomorrow.",
      "answers": [
       "is"
      ],
      "why": "our head teacher — один человек: *is* going to.",
      "wrong": [
       {
        "a": [
         "am",
         "are"
        ],
        "why": "С our head teacher (он, она, оно — один) — *is*."
       }
      ],
      "other": "Один человек — is."
     }
    },
    {
     "q": "Tom and Ben ___ going to play in the school concert on Friday.",
     "answers": [
      "are"
     ],
     "why": "Tom and Ben — двое (they): *are* going to.",
     "wrong": [
      {
       "a": [
        "am",
        "is"
       ],
       "why": "С Tom and Ben (их несколько) — *are*."
      }
     ],
     "other": "Двое и больше — are.",
     "retry": {
      "q": "My classmates ___ going to make a video about our school.",
      "answers": [
       "are"
      ],
      "why": "my classmates — их много (they): *are* going to.",
      "wrong": [
       {
        "a": [
         "am",
         "is"
        ],
        "why": "С my classmates (их несколько) — *are*."
       }
      ],
      "other": "Несколько человек — are."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "am, is или are?",
   "say": "Разложи начала предложений: какое слово пропущено?",
   "hint": "I — am. Один человек или предмет (he, she, it) — is. Несколько (we, you, they) — are.",
   "items": [
    {
     "cols": [
      "am",
      "is",
      "are"
     ],
     "why": "I am; he / she / it is; we / you / they are — и потом going to + глагол.",
     "cards": [
      {
       "t": "I … going to revise tonight.",
       "c": 0,
       "why": "С I — *am*."
      },
      {
       "t": "Kate … going to apply for the course.",
       "c": 1,
       "why": "Kate — она, одна: *is*."
      },
      {
       "t": "We … going to win the debate.",
       "c": 2,
       "why": "С we — *are*."
      },
      {
       "t": "The school bus … going to be late.",
       "c": 1,
       "why": "the bus — оно, один: *is*."
      },
      {
       "t": "You … going to love this book.",
       "c": 2,
       "why": "С you — всегда *are*."
      },
      {
       "t": "My parents … going to help me.",
       "c": 2,
       "why": "my parents — они: *are*."
      }
     ],
     "retry": {
      "cols": [
       "am",
       "is",
       "are"
      ],
      "why": "I am; he / she / it is; we / you / they are — и потом going to + глагол.",
      "cards": [
       {
        "t": "I … going to buy a new notebook.",
        "c": 0,
        "why": "С I — *am*."
       },
       {
        "t": "My brother … going to work at a café.",
        "c": 1,
        "why": "my brother — он, один: *is*."
       },
       {
        "t": "They … going to paint the gym.",
        "c": 2,
        "why": "С they — *are*."
       },
       {
        "t": "It … going to be a long day.",
        "c": 1,
        "why": "С it — *is*."
       },
       {
        "t": "Sam and I … going to cook dinner.",
        "c": 2,
        "why": "Sam and I = we: *are*."
       },
       {
        "t": "My dog … going to have puppies.",
        "c": 1,
        "why": "my dog — оно, одна собака: *is*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Решение уже принято",
   "hint": "Уже решено или всё готово — *am / is / are going to* + глагол. Не забывай to.",
   "items": [
    {
     "q": "I've already bought the tickets. We ___ see the new film on Saturday.",
     "opts": [
      {
       "t": "are going to",
       "ok": true,
       "why": "Билеты куплены — решение принято: *we are going to see*."
      },
      {
       "t": "is going to",
       "why": "С we — *are*, а не is."
      },
      {
       "t": "are going",
       "why": "После going нужен to: *are going to see*."
      }
     ],
     "retry": {
      "q": "I've booked a table. We ___ have dinner at the Italian restaurant tonight.",
      "opts": [
       {
        "t": "are going to",
        "ok": true,
        "why": "Столик заказан — решение принято: *we are going to have*."
       },
       {
        "t": "is going to",
        "why": "С we — *are*, а не is."
       },
       {
        "t": "are going",
        "why": "После going нужен to: *are going to have*."
       }
      ]
     }
    },
    {
     "q": "Have you decided about the summer? — Yes. ___ work at my aunt's shop.",
     "opts": [
      {
       "t": "I'm going to",
       "ok": true,
       "why": "Решение принято: *I'm going to work*."
      },
      {
       "t": "I'm going",
       "why": "После going нужен to: *I'm going to work*."
      },
      {
       "t": "I going to",
       "why": "Без am нельзя: *I'm going to*."
      }
     ],
     "retry": {
      "q": "What are your plans for the weekend? — I've decided. ___ paint my bedroom.",
      "opts": [
       {
        "t": "I'm going to",
        "ok": true,
        "why": "Решение принято: *I'm going to paint*."
       },
       {
        "t": "I'm going",
        "why": "После going нужен to: *I'm going to paint*."
       },
       {
        "t": "I going to",
        "why": "Без am нельзя: *I'm going to*."
       }
      ]
     }
    },
    {
     "q": "Jack has made up his mind. He's going ___ the drama club.",
     "opts": [
      {
       "t": "to join",
       "ok": true,
       "why": "going *to* + глагол без изменений: going to join."
      },
      {
       "t": "join",
       "why": "После going нужен to: going *to join*."
      },
      {
       "t": "to joins",
       "why": "После going to -s не ставят: going to *join*."
      }
     ],
     "retry": {
      "q": "Lucy has decided. She's going ___ a new phone.",
      "opts": [
       {
        "t": "to buy",
        "ok": true,
        "why": "going *to* + глагол без изменений: going to buy."
       },
       {
        "t": "buy",
        "why": "После going нужен to: going *to buy*."
       },
       {
        "t": "to buys",
        "why": "После going to -s не ставят: going to *buy*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Планы на выходные",
   "hint": "I *am*, he / she *is*, we / you / they *are* + going to + глагол.",
   "items": [
    {
     "names": [
      "Ryan",
      "Chloe"
     ],
     "scene": "Пятница, после уроков. Райан и Хлоя говорят о выходных.",
     "lines": [
      {
       "who": 1,
       "t": "Any plans for the weekend, Ryan?"
      },
      {
       "who": 0,
       "t": "Yes, I've already decided. I ___ visit my cousins in Brighton.",
       "opts": [
        {
         "t": "am going to",
         "ok": true,
         "why": "С I — *am going to*."
        },
        {
         "t": "is going to",
         "why": "С I — *am*, а не is."
        },
        {
         "t": "going to",
         "why": "Без am нельзя: I *am* going to."
        }
       ]
      },
      {
       "who": 1,
       "t": "Nice! My brother and I ___ help Mum in the garden.",
       "opts": [
        {
         "t": "are going to",
         "ok": true,
         "why": "My brother and I = we: *are going to*."
        },
        {
         "t": "is going to",
         "why": "Двое — *are*, а не is."
        },
        {
         "t": "am going to",
         "why": "am — только с одним I. Здесь двое: *are*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And what about your sister?"
      },
      {
       "who": 1,
       "t": "She ___ her new job at the cinema on Saturday!",
       "opts": [
        {
         "t": "is going to start",
         "ok": true,
         "why": "she — *is going to* + глагол без -s: is going to start."
        },
        {
         "t": "is going to starts",
         "why": "После going to -s не ставят: *start*."
        },
        {
         "t": "are going to start",
         "why": "С she — *is*, а не are."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! My parents ___ take me there on Sunday. They've already got the tickets.",
       "opts": [
        {
         "t": "are going to",
         "ok": true,
         "why": "my parents — они: *are going to*."
        },
        {
         "t": "is going to",
         "why": "parents — их двое: *are*, а не is."
        },
        {
         "t": "are going",
         "why": "После going нужен to: *are going to take*."
        }
       ]
      }
     ],
     "why": "I am going to; my brother and I / my parents are going to; she is going to + глагол без -s.",
     "retry": {
      "names": [
       "Grace",
       "Leo"
      ],
      "scene": "Грейс и Лео делят работу над школьным проектом.",
      "lines": [
       {
        "who": 1,
        "t": "So, what's the plan for our project?"
       },
       {
        "who": 0,
        "t": "I've decided. I ___ write the text.",
        "opts": [
         {
          "t": "am going to",
          "ok": true,
          "why": "С I — *am going to*."
         },
         {
          "t": "are going to",
          "why": "С I — *am*, а не are."
         },
         {
          "t": "am going",
          "why": "После going нужен to: *am going to write*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK. Max ___ draw the pictures. He said yes yesterday.",
        "opts": [
         {
          "t": "is going to",
          "ok": true,
          "why": "Max — один человек: *is going to*."
         },
         {
          "t": "are going to",
          "why": "Max — один, значит *is*."
         },
         {
          "t": "is going",
          "why": "После going нужен to: *is going to draw*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great. And you and Kim ___ make the presentation, right?",
        "opts": [
         {
          "t": "are going to",
          "ok": true,
          "why": "you and Kim — двое: *are going to*."
         },
         {
          "t": "is going to",
          "why": "Двое — *are*, а не is."
         },
         {
          "t": "am going to",
          "why": "am — только с I. Здесь *are*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes. We ___ start tomorrow.",
        "opts": [
         {
          "t": "are going to",
          "ok": true,
          "why": "С we — *are going to*."
         },
         {
          "t": "is going to",
          "why": "С we — *are*, а не is."
         },
         {
          "t": "going to",
          "why": "Без are нельзя: we *are* going to."
         }
        ]
       }
      ],
      "why": "I am going to; Max is going to; you and Kim / we are going to."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где спрятаны am, is, are?",
   "hint": "Ищи am, is, are — и целиком, и в коротких формах: I'm, he's, it's, we're, they're. Они стоят перед going to.",
   "items": [
    {
     "task": "Нажми на все слова, где есть am, is или are (короткие формы I'm, it's тоже считаются).",
     "text": "Nina: I'm going to apply for a summer job. My friend Paul is going to help me with my CV. His parents are going to drive us to the interview. It's going to be a busy week!",
     "ok": [
      1,
      12,
      22,
      30
     ],
     "notes": {
      "2": "going — часть going to. Отметить нужно am / is / are перед ним.",
      "13": "going — часть going to. Отметить нужно is перед ним.",
      "23": "going — часть going to. Отметить нужно are перед ним.",
      "31": "going — часть going to. Отметить нужно It's перед ним.",
      "33": "be — это глагол после going to, а не am / is / are.",
      "1": "I'm = I am.",
      "12": "Paul — один человек: is.",
      "22": "His parents — они: are.",
      "30": "It's = It is."
     },
     "why": "Перед going to всегда стоит am / is / are: I'm (am), Paul is, his parents are, it's (is).",
     "retry": {
      "task": "Нажми на все слова, где есть am, is или are (короткие формы I'm, we're тоже считаются).",
      "text": "Tim: We're going to have a maths test tomorrow. Mr Clark is going to give us the results on Friday. I'm going to revise all evening. My sisters are going to be quiet for once!",
      "ok": [
       1,
       11,
       20,
       28
      ],
      "notes": {
       "2": "going — часть going to. Отметить нужно We're перед ним.",
       "12": "going — часть going to. Отметить нужно is перед ним.",
       "21": "going — часть going to. Отметить нужно I'm перед ним.",
       "29": "going — часть going to. Отметить нужно are перед ним.",
       "31": "be — это глагол после going to, а не am / is / are.",
       "1": "We're = We are.",
       "11": "Mr Clark — один человек: is.",
       "20": "I'm = I am.",
       "28": "My sisters — они: are."
      },
      "why": "Перед going to всегда стоит am / is / are: we're (are), Mr Clark is, I'm (am), my sisters are."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с going to",
   "say": "Перепиши предложение с going to. Короткие формы (I'm, she's) тоже засчитаем.",
   "hint": "Кто + *am / is / are going to* + глагол без -s. Решение уже принято — going to, а не will.",
   "items": [
    {
     "src": "I've decided to learn the guitar.",
     "task": "Начни с *I…*",
     "answers": [
      "I'm going to learn the guitar.",
      "I am going to learn the guitar."
     ],
     "why": "Решение принято: *I'm going to learn…*",
     "wrong": [
      {
       "a": [
        "I going to learn the guitar."
       ],
       "why": "Без am нельзя: *I'm going to learn*."
      },
      {
       "a": [
        "I'm going to learning the guitar.",
        "I'm going to learns the guitar."
       ],
       "why": "После going to — начальная форма: *learn*."
      },
      {
       "a": [
        "I'll learn the guitar.",
        "I will learn the guitar."
       ],
       "why": "*will* — когда решаешь прямо сейчас. Решение уже принято раньше — *I'm going to learn*."
      }
     ],
     "other": "Схема: I'm going to learn the guitar.",
     "retry": {
      "src": "Max has decided to join the school basketball team.",
      "task": "Начни с *Max…*",
      "answers": [
       "Max is going to join the school basketball team.",
       "Max's going to join the school basketball team."
      ],
      "why": "Решение принято: *Max is going to join…*",
      "wrong": [
       {
        "a": [
         "Max are going to join the school basketball team."
        ],
        "why": "Max — один человек: *is*."
       },
       {
        "a": [
         "Max going to join the school basketball team."
        ],
        "why": "Без is нельзя: *Max is going to join*."
       },
       {
        "a": [
         "Max will join the school basketball team."
        ],
        "why": "*will* — когда решают прямо сейчас. Макс уже решил — *is going to join*."
       }
      ],
      "other": "Схема: Max is going to join the school basketball team."
     }
    },
    {
     "src": "We plan to visit the science museum tomorrow.",
     "task": "Начни с *We…*",
     "answers": [
      "We're going to visit the science museum tomorrow.",
      "We are going to visit the science museum tomorrow."
     ],
     "why": "План на ближайшее будущее: *We're going to visit…*",
     "wrong": [
      {
       "a": [
        "We is going to visit the science museum tomorrow."
       ],
       "why": "С we — *are*: We're going to visit."
      },
      {
       "a": [
        "We going to visit the science museum tomorrow."
       ],
       "why": "Без are нельзя: *We're going to visit*."
      },
      {
       "a": [
        "We're going to visiting the science museum tomorrow."
       ],
       "why": "После going to — начальная форма: *visit*."
      }
     ],
     "other": "Схема: We're going to visit the science museum tomorrow.",
     "retry": {
      "src": "My parents plan to buy a new car next month.",
      "task": "Начни с *My parents…*",
      "answers": [
       "My parents are going to buy a new car next month."
      ],
      "why": "План на ближайшее будущее: *My parents are going to buy…*",
      "wrong": [
       {
        "a": [
         "My parents is going to buy a new car next month."
        ],
        "why": "parents — они: *are*."
       },
       {
        "a": [
         "My parents going to buy a new car next month."
        ],
        "why": "Без are нельзя: *are going to buy*."
       },
       {
        "a": [
         "My parents are going to buying a new car next month.",
         "My parents are going to buys a new car next month."
        ],
        "why": "После going to — начальная форма: *buy*."
       }
      ],
      "other": "Схема: My parents are going to buy a new car next month."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Всё уже готово",
   "say": "Человек всё подготовил. Что он собирается сделать? Подбери пару.",
   "hint": "Купил, записался, собрал вещи — значит, решение принято: *am / is / are going to* + глагол.",
   "items": [
    {
     "pairs": [
      {
       "l": "Ellie has bought paint and brushes.",
       "r": "She's going to paint her room.",
       "why": "Купила краску — собирается красить: *She's going to paint*."
      },
      {
       "l": "I've filled in the application form.",
       "r": "I'm going to send it today.",
       "why": "Заполнил анкету — собираюсь отправить: *I'm going to send*."
      },
      {
       "l": "The boys have booked a tennis court.",
       "r": "They're going to play tennis after school.",
       "why": "Забронировали корт — собираются играть: *They're going to play*."
      },
      {
       "l": "We've packed our bags.",
       "r": "We're going to leave for the airport soon.",
       "why": "Собрали вещи — скоро уезжаем: *We're going to leave*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Dad has bought flour, eggs and sugar.",
        "r": "He's going to bake a cake.",
        "why": "Купил муку и яйца — собирается печь: *He's going to bake*."
       },
       {
        "l": "I've downloaded the new game.",
        "r": "I'm going to play it tonight.",
        "why": "Скачал игру — собираюсь играть: *I'm going to play*."
       },
       {
        "l": "My friends have bought tickets for the concert.",
        "r": "They're going to see their favourite band.",
        "why": "Купили билеты — собираются на концерт: *They're going to see*."
       },
       {
        "l": "We've printed our posters.",
        "r": "We're going to put them up in the hall.",
        "why": "Напечатали плакаты — собираемся повесить: *We're going to put them up*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "I am, he / she / it is, we / you / they are + going to + глагол без -s.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I'm going to visit my grandparents this weekend.",
       "ok": true,
       "why": "Всё верно: *I'm going to visit*.",
       "brief": "I am going to + V."
      },
      {
       "s": "She are going to study in London.",
       "ok": false,
       "why": "С she — *is*: She is going to study.",
       "brief": "She is."
      },
      {
       "s": "We're going to have a class picnic tomorrow.",
       "ok": true,
       "why": "Всё верно: *We're going to have*.",
       "brief": "We are going to + V."
      },
      {
       "s": "They going to start a new project.",
       "ok": false,
       "why": "Без are нельзя: They *are* going to start.",
       "brief": "They are going to."
      },
      {
       "s": "He's going to finish his essay tonight.",
       "ok": true,
       "why": "Всё верно: *He's going to finish*.",
       "brief": "He is going to + V."
      }
     ],
     "why": "am / is / are + going to + глагол в начальной форме.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "My brother is going to be a pilot.",
        "ok": true,
        "why": "Всё верно: *My brother is going to be*.",
        "brief": "is going to + V."
       },
       {
        "s": "I is going to apply for the course.",
        "ok": false,
        "why": "С I — *am*: I am going to apply.",
        "brief": "I am."
       },
       {
        "s": "Our teacher is going to give us a test on Monday.",
        "ok": true,
        "why": "Всё верно: *Our teacher is going to give*.",
        "brief": "is going to + V."
       },
       {
        "s": "You're going to loves this book.",
        "ok": false,
        "why": "После going to -s не ставят: going to *love*.",
        "brief": "going to love."
       },
       {
        "s": "The students are going to clean the classroom.",
        "ok": true,
        "why": "Всё верно: *The students are going to clean*.",
        "brief": "are going to + V."
       }
      ],
      "why": "am / is / are + going to + глагол в начальной форме."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Проверь am / is / are (кто?) и глагол после going to — без -s и без -ing.",
   "items": [
    {
     "s": "Sarah and Kate is going to organise the school disco.",
     "bad": 3,
     "fix": [
      "are"
     ],
     "why": "Sarah and Kate — двое: *are* going to.",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "am — только с I. С Sarah and Kate — *are*."
      }
     ],
     "pick": {
      "4": "*going* на месте — ошибка в слове перед ним.",
      "6": "*organise* на месте: после going to — начальная форма."
     },
     "retry": {
      "s": "My little sister are going to start school in September.",
      "bad": 3,
      "fix": [
       "is"
      ],
      "why": "my little sister — одна: *is* going to.",
      "wrong": [
       {
        "a": [
         "am"
        ],
        "why": "am — только с I. С my sister — *is*."
       }
      ],
      "pick": {
       "4": "*going* на месте — ошибка в слове перед ним.",
       "6": "*start* на месте: после going to — начальная форма."
      }
     }
    },
    {
     "s": "I'm going to buys a present for Mum.",
     "bad": 3,
     "fix": [
      "buy"
     ],
     "why": "После going to — начальная форма: going to *buy*.",
     "wrong": [
      {
       "a": [
        "buying",
        "bought"
       ],
       "why": "После going to — начальная форма: *buy*."
      }
     ],
     "pick": {
      "0": "*I'm* на месте: I — am.",
      "1": "*going* на месте — ошибка в глаголе после to."
     },
     "retry": {
      "s": "He's going to washing the car tomorrow.",
      "bad": 3,
      "fix": [
       "wash"
      ],
      "why": "После going to — начальная форма: going to *wash*.",
      "wrong": [
       {
        "a": [
         "washes",
         "washed"
        ],
        "why": "После going to — начальная форма: *wash*."
       }
      ],
      "pick": {
       "0": "*He's* на месте: he — is.",
       "1": "*going* на месте — ошибка в глаголе после to."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Кто + am / is / are + going to + глагол + остальное.",
   "items": [
    {
     "ru": "Сегодня вечером я буду готовиться к тесту (я уже решил).",
     "words": [
      "I'm",
      "going",
      "to",
      "revise",
      "for",
      "the",
      "test",
      "tonight"
     ],
     "extra": [
      "am"
     ],
     "answer": "I'm going to revise for the test tonight.",
     "alt": [
      "Tonight I'm going to revise for the test."
     ],
     "why": "Решение принято: *I'm going to revise…*",
     "extraWhy": {
      "am": "am уже есть в I'm (= I am). Второй раз не нужен."
     },
     "wrong": [
      {
       "a": "I'm going revise to for the test tonight.",
       "why": "Сначала going to, потом глагол: *going to revise*."
      }
     ],
     "other": "Схема: I'm going to revise for the test tonight.",
     "retry": {
      "ru": "Мой брат собирается продать свой старый велосипед.",
      "words": [
       "my",
       "brother",
       "is",
       "going",
       "to",
       "sell",
       "his",
       "old",
       "bike"
      ],
      "extra": [
       "are"
      ],
      "answer": "My brother is going to sell his old bike.",
      "why": "my brother — один: *is going to sell*.",
      "extraWhy": {
       "are": "brother — один человек: is, а не are."
      },
      "wrong": [
       {
        "a": "My brother is going sell to his old bike.",
        "why": "Сначала going to, потом глагол: *going to sell*."
       }
      ],
      "other": "Схема: My brother is going to sell his old bike."
     }
    },
    {
     "ru": "В субботу мы устраиваем вечеринку.",
     "words": [
      "we're",
      "going",
      "to",
      "have",
      "a",
      "party",
      "on",
      "Saturday"
     ],
     "extra": [
      "is"
     ],
     "answer": "We're going to have a party on Saturday.",
     "alt": [
      "On Saturday we're going to have a party."
     ],
     "why": "План: *We're going to have…*",
     "extraWhy": {
      "is": "is уже не нужен: в we're есть are (we are)."
     },
     "wrong": [
      {
       "a": "We're going have to a party on Saturday.",
       "why": "Сначала going to, потом глагол: *going to have*."
      }
     ],
     "other": "Схема: We're going to have a party on Saturday.",
     "retry": {
      "ru": "Мои друзья собираются помочь мне с переездом.",
      "words": [
       "my",
       "friends",
       "are",
       "going",
       "to",
       "help",
       "me",
       "move"
      ],
      "extra": [
       "is"
      ],
      "answer": "My friends are going to help me move.",
      "why": "my friends — они: *are going to help*.",
      "extraWhy": {
       "is": "friends — их несколько: are, а не is."
      },
      "wrong": [
       {
        "a": "My friends are going help to me move.",
        "why": "Сначала going to, потом глагол: *going to help*."
       }
      ],
      "other": "Схема: My friends are going to help me move."
     }
    }
   ]
  }
 ]
};
