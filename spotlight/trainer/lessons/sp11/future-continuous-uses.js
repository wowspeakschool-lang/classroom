/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-future-continuous-uses",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Future Continuous",
 "title": "Future Continuous: Will you be using the car tonight?",
 "memo": {
  "rule": "{b:will be} + глагол-{o:ing} нужен ещё в двух случаях: *вежливо* спросить о чужих планах (обычно перед просьбой) и сказать, что действие *и так* случится — по распорядку, как обычно или по договорённости.",
  "table": {
   "head": [
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "*вежливый* вопрос о планах — прежде чем попросить",
     "{b:Will} you {b:be} us{o:ing} the car tonight, Dad?\nПап, тебе вечером не нужна машина?"
    ],
    [
     "*и так* случится:\nпо распорядку, как обычно, по договорённости",
     "I{b:'ll be} see{o:ing} Gran on Sunday anyway.\nЯ всё равно увижусь с бабушкой в воскресенье."
    ]
   ]
  },
  "tables": [
   {
    "title": "Узнать планы или попросить?",
    "head": [
     "Вопрос",
     "Что значит"
    ],
    "rows": [
     [
      "{b:Will} you {b:be} go{o:ing} past the shop later?",
      "*вежливо* узнаю планы:\n«Ты потом не пойдёшь мимо магазина?»"
     ],
     [
      "{p:Will} you {p:go} to the shop, please?",
      "*прошу*:\n«Сходи, пожалуйста, в магазин»"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Will you be use the laptop tonight?",
    "good": "Will you be using the laptop tonight?",
    "why": "После *will be* — глагол с *-ing*."
   },
   {
    "bad": "Will be you seeing Tom tomorrow?",
    "good": "Will you be seeing Tom tomorrow?",
    "why": "*be* — после того, о ком спрашивают."
   },
   {
    "bad": "Are you be going to the party?",
    "good": "Will you be going to the party?",
    "why": "Вопрос начинается с *Will*."
   }
  ],
  "remember": "Хочешь вежливо узнать планы — {b:Will you be} + глагол-{o:ing}? Это *и так* будет — {b:I'll be} + глагол-{o:ing}.",
  "note": "Слова-подсказки: anyway (всё равно), as usual / as always (как обычно), tonight, tomorrow, at the weekend.",
  "examples": [
   {
    "en": "Will you be watching the show tonight?",
    "ru": "Ты будешь смотреть шоу сегодня вечером?"
   },
   {
    "en": "Will you be going past the post office? Could you post this card to Gran?",
    "ru": "Ты не пойдёшь мимо почты? Не отправишь бабушке эту открытку?"
   },
   {
    "en": "I'll be seeing Aunt Jane at the party anyway, so I'll give her your present.",
    "ru": "Я всё равно увижу тётю Джейн на празднике, так что отдам ей твой подарок."
   },
   {
    "en": "Grandad will be fishing on Sunday morning, as always.",
    "ru": "Дедушка, как всегда, будет рыбачить в воскресенье утром."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Сначала вопрос, потом просьба",
   "say": "Соедини вежливый вопрос и просьбу, которая идёт за ним.",
   "hint": "Will you be + -ing? — вежливо узнаём планы. Потом идёт просьба, которая с этими планами связана: едешь в город — подвези, идёшь мимо почты — отправь.",
   "items": [
    {
     "pairs": [
      {
       "l": "Will you be using your laptop this evening?",
       "r": "Can I borrow it for my project?",
       "why": "Узнаём, нужен ли ноутбук, — чтобы попросить его."
      },
      {
       "l": "Will you be going past the post office?",
       "r": "Could you post this card to Gran?",
       "why": "Мимо почты — значит, можно отправить открытку."
      },
      {
       "l": "Will you be seeing Aunt Mary at the weekend?",
       "r": "Can you give her this present?",
       "why": "Увидишь тётю — передай подарок."
      },
      {
       "l": "Will you be driving into town tomorrow?",
       "r": "Could you give me a lift?",
       "why": "Едешь в город — подвези."
      },
      {
       "l": "Will you be staying in tonight?",
       "r": "Could you look after the baby for an hour?",
       "why": "Будешь дома — посиди с малышом."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Will you be using the printer this afternoon?",
        "r": "I need to print my essay.",
        "why": "Узнаём, свободен ли принтер, — нужно распечатать эссе."
       },
       {
        "l": "Will you be going to the supermarket later?",
        "r": "Could you buy some milk?",
        "why": "Пойдёшь в супермаркет — купи молока."
       },
       {
        "l": "Will you be phoning Grandad tonight?",
        "r": "Tell him I said hello!",
        "why": "Будешь звонить дедушке — передай привет."
       },
       {
        "l": "Will you be cycling to Jack's house?",
        "r": "Can you take his football back?",
        "why": "Едешь к Джеку — отвези ему мяч."
       },
       {
        "l": "Will you be watching the match tonight?",
        "r": "Can I come and watch it with you?",
        "why": "Будешь смотреть матч — можно с тобой?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери подходящий вариант",
   "hint": "Вежливо узнаём чужие планы — Will + кто + be + глагол-ing? Будет и так, как обычно, — will be + глагол-ing.",
   "items": [
    {
     "q": "Mum, ___ the car tonight? I'd like to drive to Emma's.",
     "opts": [
      {
       "t": "will you be using",
       "ok": true,
       "why": "Вежливо узнаём планы мамы (потом попросим машину): *will you be using*…?"
      },
      {
       "t": "will you use",
       "why": "*Will you* + глагол? звучит как просьба («сделай»), а нужно вежливо узнать планы: *will you be using*…?"
      },
      {
       "t": "are you be using",
       "why": "Вопрос начинается с *will*: will you be using…?"
      }
     ],
     "retry": {
      "q": "___ the computer after dinner, Sam? I need to send an email.",
      "opts": [
       {
        "t": "Will you be using",
        "ok": true,
        "why": "Вежливо узнаём планы (потом попросим компьютер): *Will you be using*…?"
       },
       {
        "t": "Will you use",
        "why": "*Will you* + глагол? звучит как просьба («сделай»), а нужно вежливо узнать планы: *Will you be using*…?"
       },
       {
        "t": "Will be you using",
        "why": "В вопросе *be* стоит после того, о ком спрашивают: Will *you be* using."
       }
      ]
     }
    },
    {
     "q": "Don't worry about the flowers. ___ Gran's house anyway, so I'll water them.",
     "opts": [
      {
       "t": "I'll be passing",
       "ok": true,
       "why": "Я *и так* пройду мимо — *I'll be passing*."
      },
      {
       "t": "I'll passing",
       "why": "После *will* нужно *be*, а потом глагол с -ing: I'll *be* passing."
      },
      {
       "t": "I'll be pass",
       "why": "После *will be* — глагол с *-ing*: I'll be *passing*."
      }
     ],
     "retry": {
      "q": "I can give the book to Tom. ___ him at football practice tomorrow, as usual.",
      "opts": [
       {
        "t": "I'll be seeing",
        "ok": true,
        "why": "Как обычно, на тренировке — увижу *и так*: *I'll be seeing*."
       },
       {
        "t": "I'll seeing",
        "why": "После *will* нужно *be*, а потом глагол с -ing: I'll *be* seeing."
       },
       {
        "t": "I'll be see",
        "why": "После *will be* — глагол с *-ing*: I'll be *seeing*."
       }
      ]
     }
    },
    {
     "retry": {
      "q": "Ты хочешь вежливо узнать, пойдёт ли соседка мимо магазина (чтобы попросить купить хлеба). Что скажешь?",
      "opts": [
       {
        "t": "Will you be going past the shop later?",
        "ok": true,
        "why": "Вежливо узнаём планы: Will you be + -ing? Потом можно попросить купить хлеб."
       },
       {
        "t": "Will you go past the shop later, please?",
        "why": "Это просьба «пройди мимо магазина», а не вопрос о планах."
       },
       {
        "t": "Are you be going past the shop later?",
        "why": "Вопрос начинается с *Will*: Will you be going…?"
       }
      ]
     },
     "q": "Ты хочешь вежливо узнать, не нужен ли брату велосипед в субботу. Что скажешь?",
     "opts": [
      {
       "t": "Will you be using your bike on Saturday?",
       "ok": true,
       "why": "Вежливо узнаём планы: Will you be + -ing? Потом можно попросить велосипед."
      },
      {
       "t": "Will you use your bike on Saturday, please?",
       "why": "Это просьба «воспользуйся, пожалуйста, велосипедом», а не вопрос о планах."
      },
      {
       "t": "Will be you using your bike on Saturday?",
       "why": "В вопросе *be* стоит после того, о ком спрашивают: Will *you be* using."
      }
     ]
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Можно взять наушники?",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Вежливо спрашиваем о планах — Will you be + -ing? То, что и так будет (как обычно), — I'll be + -ing.",
   "items": [
    {
     "names": [
      "Lucy",
      "Dan"
     ],
     "scene": "Люси хочет попросить у брата Дэна наушники.",
     "lines": [
      {
       "who": 0,
       "t": "Dan, ___ your headphones this afternoon?",
       "opts": [
        {
         "t": "will you be using",
         "ok": true,
         "why": "Вежливо узнаём планы: *will you be using*…?"
        },
        {
         "t": "will you use",
         "why": "*Will you* + глагол? звучит как просьба («сделай»), а нужно вежливо узнать планы: *will you be using*…?"
        },
        {
         "t": "will be you using",
         "why": "В вопросе *be* стоит после того, о ком спрашивают: will *you be* using."
        }
       ]
      },
      {
       "who": 1,
       "t": "No. ___ football at the club from 3 till 5, as usual.",
       "opts": [
        {
         "t": "I'll be playing",
         "ok": true,
         "why": "Как обычно, по распорядку — *I'll be playing*."
        },
        {
         "t": "I'll be play",
         "why": "После *will be* — глагол с *-ing*: I'll be *playing*."
        },
        {
         "t": "I'm be playing",
         "why": "Нужно *will be*: I'll be playing."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great, can I borrow them? Oh, and ___ past the library on your way?",
       "opts": [
        {
         "t": "will you be going",
         "ok": true,
         "why": "Вежливо узнаём планы: *will you be going*…?"
        },
        {
         "t": "will you go",
         "why": "*Will you* + глагол? звучит как просьба («сделай»), а нужно вежливо узнать планы: *will you be going*…?"
        },
        {
         "t": "will you be go",
         "why": "После *will be* — глагол с *-ing*: will you be *going*?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, ___ that way anyway. Why?",
       "opts": [
        {
         "t": "I'll be going",
         "ok": true,
         "why": "Дэн *и так* пойдёт мимо — *I'll be going*."
        },
        {
         "t": "I'll going",
         "why": "После *will* нужно *be*, а потом глагол с -ing: I'll *be* going."
        },
        {
         "t": "I be going",
         "why": "Нужно *will be*: I'll be going."
        }
       ]
      },
      {
       "who": 0,
       "t": "Could you return this book for me? Thanks!"
      }
     ],
     "why": "Вежливый вопрос о планах — Will you be + -ing? То, что и так случится (как обычно), — I'll be + -ing.",
     "retry": {
      "names": [
       "Tom",
       "Gran"
      ],
      "scene": "Том звонит бабушке: он хочет приехать к ней в субботу.",
      "lines": [
       {
        "who": 0,
        "t": "Gran, ___ at home on Saturday morning?",
        "opts": [
         {
          "t": "will you be staying",
          "ok": true,
          "why": "Вежливо узнаём планы: *will you be staying*…?"
         },
         {
          "t": "will be you staying",
          "why": "В вопросе *be* стоит после того, о ком спрашивают: will *you be* staying."
         },
         {
          "t": "are you be staying",
          "why": "Вопрос начинается с *will*: will you be staying?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, dear. ___ in my garden as always. Why?",
        "opts": [
         {
          "t": "I'll be working",
          "ok": true,
          "why": "Как всегда, по распорядку — *I'll be working*."
         },
         {
          "t": "I'll be work",
          "why": "После *will be* — глагол с *-ing*: I'll be *working*."
         },
         {
          "t": "I'll working",
          "why": "После *will* нужно *be*, а потом глагол с -ing: I'll *be* working."
         }
        ]
       },
       {
        "who": 0,
        "t": "Could I come round? I want to show you my photos from the camp."
       },
       {
        "who": 1,
        "t": "Of course! Grandad ___ to the market at 9 as usual, so he can meet you at the bus stop.",
        "opts": [
         {
          "t": "will be driving",
          "ok": true,
          "why": "Как обычно, по распорядку — *will be driving*."
         },
         {
          "t": "will driving",
          "why": "После *will* нужно *be*, а потом глагол с -ing: will *be* driving."
         },
         {
          "t": "will be drive",
          "why": "После *will be* — глагол с *-ing*: will be *driving*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Perfect! Thank you, Gran."
       }
      ],
      "why": "Вежливый вопрос о планах — Will you be + -ing? То, что и так случится (как обычно), — will be + -ing."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши Future Continuous",
   "say": "Впиши глагол из скобок в Future Continuous.",
   "hint": "Вопрос о планах: Will + кто + be + глагол-ing? То, что и так будет: will be + глагол-ing.",
   "items": [
    {
     "q": "___ (you / use) the car tonight, Dad? I need to pick up Emma from the station.",
     "answers": [
      "Will you be using"
     ],
     "why": "Вежливо узнаём планы папы: *Will you be using*…?",
     "wrong": [
      {
       "a": [
        "Will you use"
       ],
       "why": "*Will you* + глагол? звучит как просьба («сделай»), а нужно вежливо узнать планы: *Will you be using*…?"
      },
      {
       "a": [
        "Are you using"
       ],
       "why": "Так тоже можно спросить о планах, но здесь тренируем Future Continuous: *Will you be using*…?"
      },
      {
       "a": [
        "Will be you using"
       ],
       "why": "В вопросе *be* стоит после того, о ком спрашивают: Will *you be* using."
      }
     ],
     "other": "Начни с Will you be…",
     "retry": {
      "q": "___ (you / go) to the shops later, Mum? We've run out of bread.",
      "answers": [
       "Will you be going"
      ],
      "why": "Вежливо узнаём планы мамы: *Will you be going*…?",
      "wrong": [
       {
        "a": [
         "Will you go"
        ],
        "why": "*Will you* + глагол? звучит как просьба («сделай»), а нужно вежливо узнать планы: *Will you be going*…?"
       },
       {
        "a": [
         "Are you going"
        ],
        "why": "Так тоже можно спросить о планах, но здесь тренируем Future Continuous: *Will you be going*…?"
       },
       {
        "a": [
         "Will be you going"
        ],
        "why": "В вопросе *be* стоит после того, о ком спрашивают: Will *you be* going."
       }
      ],
      "other": "Начни с Will you be…"
     }
    },
    {
     "q": "I ___ (see) Aunt Jane at Gran's birthday party on Sunday anyway, so I'll give her your card.",
     "answers": [
      "will be seeing",
      "'ll be seeing"
     ],
     "why": "Встреча *и так* случится (на празднике) — *will be seeing*.",
     "wrong": [
      {
       "a": [
        "will see",
        "'ll see"
       ],
       "why": "*will see* — просто «увижу». А здесь подчёркиваем, что встреча *и так* будет, — *will be seeing*."
      },
      {
       "a": [
        "will be see",
        "'ll be see"
       ],
       "why": "После *will be* — глагол с *-ing*: will be *seeing*."
      }
     ],
     "other": "Впиши will be и глагол с -ing.",
     "retry": {
      "q": "Dad ___ (drive) past your school tomorrow morning as usual, so he can take you.",
      "answers": [
       "will be driving",
       "'ll be driving"
      ],
      "why": "Как обычно, по распорядку — *will be driving*.",
      "wrong": [
       {
        "a": [
         "will drive",
         "'ll drive"
        ],
        "why": "*will drive* — просто «поедет». А здесь — как обычно, *и так* поедет: *will be driving*."
       },
       {
        "a": [
         "will be drive",
         "'ll be drive"
        ],
        "why": "После *will be* — глагол с *-ing*: will be *driving*."
       },
       {
        "a": [
         "drives"
        ],
        "why": "Нужно будущее «и так будет»: *will be driving*."
       }
      ],
      "other": "Впиши will be и глагол с -ing."
     }
    },
    {
     "q": "We ___ (have) our usual family lunch at Gran's on Sunday, so we can't come to the match.",
     "answers": [
      "will be having",
      "'ll be having"
     ],
     "why": "Как обычно, по распорядку — *will be having*.",
     "wrong": [
      {
       "a": [
        "will have",
        "'ll have"
       ],
       "why": "*will have* — просто «пообедаем». А здесь — обычный семейный обед, который *и так* будет: *will be having*."
      },
      {
       "a": [
        "will be haveing",
        "'ll be haveing"
       ],
       "why": "have → *having*: немое e перед -ing выпадает."
      }
     ],
     "other": "Впиши will be и глагол с -ing.",
     "retry": {
      "q": "My cousins ___ (stay) with us at Christmas, as they do every year.",
      "answers": [
       "will be staying",
       "'ll be staying"
      ],
      "why": "Как каждый год, по договорённости — *will be staying*.",
      "wrong": [
       {
        "a": [
         "will stay",
         "'ll stay"
        ],
        "why": "*will stay* — просто «останутся». А здесь — как каждый год, *и так* будет: *will be staying*."
       },
       {
        "a": [
         "will staying",
         "'ll staying"
        ],
        "why": "После *will* нужно *be*, а потом глагол с -ing: will *be* staying."
       }
      ],
      "other": "Впиши will be и глагол с -ing."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Зачем здесь Future Continuous?",
   "say": "Разложи предложения по смыслу.",
   "hint": "Вопрос «Will you be …-ing?» — вежливо узнаём планы. Утверждение с as usual, as always, anyway — это и так случится.",
   "items": [
    {
     "cols": [
      "вежливый вопрос о планах",
      "и так случится (как обычно, по договорённости)"
     ],
     "why": "Will … be + -ing? — вежливо узнаём чужие планы. will be + -ing в утверждении — то, что случится и так: по распорядку, как обычно, по договорённости.",
     "cards": [
      {
       "t": "Will you be using the washing machine tonight?",
       "c": 0,
       "why": "Вежливо узнаём, не нужна ли стиральная машина."
      },
      {
       "t": "I'll be walking past the bakery anyway, so I'll buy some bread.",
       "c": 1,
       "why": "Anyway — и так пойду мимо."
      },
      {
       "t": "Will your parents be coming to the school concert?",
       "c": 0,
       "why": "Вежливо узнаём планы родителей."
      },
      {
       "t": "Grandad will be fishing on Sunday morning, as always.",
       "c": 1,
       "why": "As always — по распорядку."
      },
      {
       "t": "Will you be seeing Mia at the party?",
       "c": 0,
       "why": "Вежливо узнаём планы — наверное, хотим что-то передать Мие."
      },
      {
       "t": "The neighbours will be having their barbecue on Saturday, as usual.",
       "c": 1,
       "why": "As usual — как обычно, и так будет."
      }
     ],
     "retry": {
      "cols": [
       "вежливый вопрос о планах",
       "и так случится (как обычно, по договорённости)"
      ],
      "why": "Will … be + -ing? — вежливо узнаём чужие планы. will be + -ing в утверждении — то, что случится и так: по распорядку, как обычно, по договорённости.",
      "cards": [
       {
        "t": "Will you be driving to Gran's on Friday?",
        "c": 0,
        "why": "Вежливо узнаём планы — наверное, хотим, чтобы подвезли."
       },
       {
        "t": "I'll be seeing Ben at training anyway, so I'll tell him.",
        "c": 1,
        "why": "Anyway — тренировка и так будет."
       },
       {
        "t": "Will your sister be using her camera at the weekend?",
        "c": 0,
        "why": "Вежливо узнаём планы сестры — может, попросим фотоаппарат."
       },
       {
        "t": "Mum will be working late on Thursday, as always.",
        "c": 1,
        "why": "As always — по распорядку."
       },
       {
        "t": "Will you be going to the library after school?",
        "c": 0,
        "why": "Вежливо узнаём планы."
       },
       {
        "t": "Our cousins will be visiting us in July, as they do every summer.",
        "c": 1,
        "why": "Как каждое лето — и так будет."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перестрой предложение",
   "say": "Напиши предложение целиком.",
   "hint": "Вежливый вопрос: Will + кто + be + глагол-ing? «И так будет»: кто + will be + глагол-ing.",
   "items": [
    {
     "src": "you / use / your laptop tonight",
     "task": "Задай вежливый вопрос о планах (Will … be …-ing?).",
     "answers": [
      "Will you be using your laptop tonight?"
     ],
     "why": "Вежливый вопрос: *Will you be using*…?",
     "wrong": [
      {
       "a": [
        "Will you use your laptop tonight?"
       ],
       "why": "*Will you* + глагол? звучит как просьба («сделай»), а нужно вежливо узнать планы: *Will you be using*…?"
      },
      {
       "a": [
        "Will be you using your laptop tonight?"
       ],
       "why": "В вопросе *be* стоит после того, о ком спрашивают: Will *you be* using."
      }
     ],
     "other": "Начни с Will you be…",
     "retry": {
      "src": "your sister / go / to the market tomorrow",
      "task": "Задай вежливый вопрос о планах (Will … be …-ing?).",
      "answers": [
       "Will your sister be going to the market tomorrow?"
      ],
      "why": "Вежливый вопрос: *Will your sister be going*…?",
      "wrong": [
       {
        "a": [
         "Will your sister go to the market tomorrow?"
        ],
        "why": "Нужен Future Continuous: Will your sister *be going*…?"
       },
       {
        "a": [
         "Will be your sister going to the market tomorrow?"
        ],
        "why": "В вопросе *be* стоит после того, о ком спрашивают: Will *your sister be* going."
       }
      ],
      "other": "Начни с Will your sister be…"
     }
    },
    {
     "src": "I see Ben at school every day.",
     "task": "Скажи, что завтра это тоже будет, как обычно. Начни с I'll be…",
     "answers": [
      "I'll be seeing Ben at school tomorrow.",
      "I will be seeing Ben at school tomorrow.",
      "I'll be seeing Ben at school tomorrow as usual.",
      "I will be seeing Ben at school tomorrow as usual."
     ],
     "why": "Как обычно, и так будет — *I'll be seeing*.",
     "wrong": [
      {
       "a": [
        "I'll see Ben at school tomorrow.",
        "I will see Ben at school tomorrow."
       ],
       "why": "Нужно *will be* + -ing: I'll be seeing."
      },
      {
       "a": [
        "I'll be see Ben at school tomorrow."
       ],
       "why": "После *will be* — глагол с *-ing*: I'll be *seeing*."
      }
     ],
     "other": "Начни с I'll be seeing… и закончи словом tomorrow.",
     "retry": {
      "src": "Mum drives to work every morning.",
      "task": "Скажи, что завтра утром это тоже будет, как обычно. Начни с Mum will be…",
      "answers": [
       "Mum will be driving to work tomorrow morning.",
       "Mum'll be driving to work tomorrow morning.",
       "Mum will be driving to work tomorrow morning as usual.",
       "Mum'll be driving to work tomorrow morning as usual."
      ],
      "why": "Как обычно, и так будет — *will be driving*.",
      "wrong": [
       {
        "a": [
         "Mum will drive to work tomorrow morning."
        ],
        "why": "Нужно *will be* + -ing: will be driving."
       },
       {
        "a": [
         "Mum will be drive to work tomorrow morning."
        ],
        "why": "После *will be* — глагол с *-ing*: will be *driving*."
       }
      ],
      "other": "Начни с Mum will be driving… и закончи словами tomorrow morning."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди вежливые вопросы",
   "hint": "Вежливый вопрос о планах — Will you be + глагол-ing? Утверждение will be + -ing (как обычно) — это не вопрос.",
   "items": [
    {
     "task": "Нажми на глаголы с -ing в вежливых вопросах о планах (Will you be …-ing?).",
     "text": "Mum, will you be using the car this evening? I'd like to drive to Lucy's. Dad will be working late as usual. And will you be going past the shops? We need some milk.",
     "ok": [
      4,
      26
     ],
     "notes": {
      "4": "will you be using…? — вежливо узнаём, нужна ли маме машина.",
      "26": "will you be going…? — вежливо узнаём, пойдёт ли мама мимо магазинов.",
      "18": "will be working — тоже Future Continuous, но это не вопрос, а распорядок (as usual)."
     },
     "why": "Вежливые вопросы: will you be using…?, will you be going…? Dad will be working — утверждение о распорядке.",
     "retry": {
      "task": "Нажми на глаголы с -ing в вежливых вопросах о планах (Will you be …-ing?).",
      "text": "Hi, Ben! Will you be cycling to school tomorrow? My sister will be using her helmet as always, so can I borrow yours? And will you be seeing Mr Hill after lunch?",
      "ok": [
       5,
       27
      ],
      "notes": {
       "5": "Will you be cycling…? — вежливо узнаём планы Бена.",
       "27": "will you be seeing…? — вежливо узнаём, увидит ли Бен мистера Хилла.",
       "13": "will be using — тоже Future Continuous, но это не вопрос, а распорядок (as always)."
      },
      "why": "Вежливые вопросы: Will you be cycling…?, will you be seeing…? My sister will be using — утверждение о распорядке."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Future Continuous: will be + глагол-ing. Вопрос начинается с Will.",
   "items": [
    {
     "s": "Will you be use the printer later? I need to print my essay.",
     "bad": 3,
     "fix": [
      "using"
     ],
     "why": "После *will be* — глагол с *-ing*: Will you be *using* the printer?",
     "wrong": [
      {
       "a": [
        "uses",
        "used"
       ],
       "why": "После *will be* — глагол с *-ing*: be *using*."
      }
     ],
     "pick": {
      "0": "Will — на месте: вопрос начинается с Will."
     },
     "retry": {
      "s": "Will you be go past the chemist's? Gran needs her medicine.",
      "bad": 3,
      "fix": [
       "going"
      ],
      "why": "После *will be* — глагол с *-ing*: Will you be *going* past…?",
      "wrong": [
       {
        "a": [
         "goes",
         "went"
        ],
        "why": "После *will be* — глагол с *-ing*: be *going*."
       }
      ],
      "pick": {
       "0": "Will — на месте: вопрос начинается с Will."
      }
     }
    },
    {
     "s": "Are you be seeing Grandad tomorrow? Can you give him this?",
     "bad": 0,
     "fix": [
      "Will"
     ],
     "why": "Вопрос в Future Continuous начинается с *Will*: *Will* you be seeing…?",
     "wrong": [
      {
       "a": [
        "Do",
        "Is"
       ],
       "why": "Нужно *Will*: Will you be seeing…?"
      }
     ],
     "pick": {
      "3": "seeing — на месте: после be нужен -ing."
     },
     "retry": {
      "s": "Is Dad be working on Saturday as usual?",
      "bad": 0,
      "fix": [
       "Will"
      ],
      "why": "Вопрос в Future Continuous начинается с *Will*: *Will* Dad be working…?",
      "wrong": [
       {
        "a": [
         "Does",
         "Are"
        ],
        "why": "Нужно *Will*: Will Dad be working…?"
       }
      ],
      "pick": {
       "3": "working — на месте: после be нужен -ing."
      }
     }
    },
    {
     "s": "I'll be pass your house anyway, so I'll bring your book.",
     "bad": 2,
     "fix": [
      "passing"
     ],
     "why": "После *will be* — глагол с *-ing*: I'll be *passing* your house.",
     "wrong": [
      {
       "a": [
        "passed",
        "passes"
       ],
       "why": "После *will be* — глагол с *-ing*: be *passing*."
      }
     ],
     "retry": {
      "s": "We'll be have lunch at Gran's on Sunday as usual.",
      "bad": 2,
      "fix": [
       "having"
      ],
      "why": "После *will be* — глагол с *-ing*: We'll be *having* lunch (have → having).",
      "wrong": [
       {
        "a": [
         "haveing"
        ],
        "why": "have → *having*: немое e перед -ing выпадает."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Will you be + -ing? — вежливо узнаём планы. Will you + глагол, please? — просьба. will be + -ing с as usual, anyway — и так будет.",
   "items": [
    {
     "q": "Верно ли сказано о предложении?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "«Will you be using your phone later?» — вежливо узнаём, не нужен ли человеку телефон.",
       "ok": true,
       "why": "Верно: Will you be + -ing — вежливый вопрос о планах.",
       "brief": "Верно: вежливый вопрос."
      },
      {
       "s": "«Will you help me with my homework?» — вежливый вопрос о планах.",
       "ok": false,
       "why": "Нет: Will you + глагол? — это просьба «помоги». Вопрос о планах — Will you be + -ing?",
       "brief": "Это просьба."
      },
      {
       "s": "«I'll be seeing Tom at school anyway» — встреча и так случится.",
       "ok": true,
       "why": "Верно: anyway, will be seeing — и так случится.",
       "brief": "Верно: и так будет."
      },
      {
       "s": "«Will be you going to the party?» — правильный вопрос.",
       "ok": false,
       "why": "Нет: *be* стоит после *you* — Will *you be* going…?",
       "brief": "Порядок: Will you be…"
      },
      {
       "s": "«Gran will be working in the garden on Saturday, as always» — так говорят о распорядке.",
       "ok": true,
       "why": "Верно: as always — по распорядку, will be working.",
       "brief": "Верно: распорядок."
      }
     ],
     "why": "Will you be + -ing? — вежливый вопрос о планах; Will you + глагол? — просьба; will be + -ing в утверждении — и так будет.",
     "retry": {
      "q": "Верно ли сказано о предложении?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "«Will you be driving to the station tomorrow?» — вежливо узнаём планы.",
        "ok": true,
        "why": "Верно: Will you be + -ing — вежливый вопрос о планах.",
        "brief": "Верно: вежливый вопрос."
       },
       {
        "s": "«Will you open the window, please?» — вопрос о планах.",
        "ok": false,
        "why": "Нет: Will you + глагол, please? — просьба «открой». Вопрос о планах — Will you be + -ing?",
        "brief": "Это просьба."
       },
       {
        "s": "«Will you be use the computer tonight?» — правильный вопрос.",
        "ok": false,
        "why": "Нет: после *will be* — глагол с -ing: Will you be *using*…?",
        "brief": "Нужно -ing."
       },
       {
        "s": "«Dad will be working on Sunday as usual» — так говорят о распорядке.",
        "ok": true,
        "why": "Верно: as usual — по распорядку, will be working.",
        "brief": "Верно: распорядок."
       },
       {
        "s": "«I'll be passing the bakery anyway» — я и так пойду мимо пекарни.",
        "ok": true,
        "why": "Верно: anyway, will be passing — и так случится.",
        "brief": "Верно: и так будет."
       }
      ],
      "why": "Will you be + -ing? — вежливый вопрос о планах; Will you + глагол? — просьба; will be + -ing в утверждении — и так будет."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Вежливый вопрос: Will + кто + be + глагол-ing? «И так будет»: кто + will be + глагол-ing.",
   "items": [
    {
     "ru": "Ты будешь пользоваться ноутбуком сегодня вечером? (вежливо узнаём, хотим попросить)",
     "words": [
      "Will",
      "you",
      "be",
      "using",
      "your",
      "laptop",
      "this",
      "evening?"
     ],
     "extra": [
      "are"
     ],
     "answer": "Will you be using your laptop this evening?",
     "alt": [],
     "why": "Вежливый вопрос о планах: *Will you be using*…?",
     "wrong": [
      {
       "a": "Will be you using your laptop this evening?",
       "why": "В вопросе *be* стоит после того, о ком спрашивают: Will *you be* using."
      }
     ],
     "extraWhy": {
      "are": "Вопрос строится с Will, are здесь лишнее."
     },
     "other": "Начни с Will you be…",
     "retry": {
      "ru": "Ты не пойдёшь мимо почты? (вежливо узнаём планы)",
      "words": [
       "Will",
       "you",
       "be",
       "going",
       "past",
       "the",
       "post",
       "office?"
      ],
      "extra": [
       "go"
      ],
      "answer": "Will you be going past the post office?",
      "alt": [],
      "why": "Вежливый вопрос о планах: *Will you be going*…?",
      "wrong": [
       {
        "a": "Will be you going past the post office?",
        "why": "В вопросе *be* стоит после того, о ком спрашивают: Will *you be* going."
       }
      ],
      "extraWhy": {
       "go": "После will be нужно going, go здесь лишнее."
      },
      "other": "Начни с Will you be…"
     }
    },
    {
     "ru": "Я всё равно увижу Эмму в субботу.",
     "words": [
      "I",
      "will",
      "be",
      "seeing",
      "Emma",
      "on",
      "Saturday",
      "anyway."
     ],
     "extra": [
      "see"
     ],
     "answer": "I will be seeing Emma on Saturday anyway.",
     "alt": [
      "On Saturday I will be seeing Emma anyway."
     ],
     "why": "Встреча и так случится — *will be seeing*.",
     "wrong": [
      {
       "a": "I will seeing be Emma on Saturday anyway.",
       "why": "Сначала *be*, потом глагол с -ing: will be seeing."
      }
     ],
     "extraWhy": {
      "see": "После will be нужно seeing, see здесь лишнее."
     },
     "other": "Начни с I will be…",
     "retry": {
      "ru": "Папа, как обычно, будет работать в воскресенье.",
      "words": [
       "Dad",
       "will",
       "be",
       "working",
       "on",
       "Sunday",
       "as",
       "usual."
      ],
      "extra": [
       "works"
      ],
      "answer": "Dad will be working on Sunday as usual.",
      "alt": [
       "Dad will be working as usual on Sunday.",
       "On Sunday Dad will be working as usual."
      ],
      "why": "Как обычно — *will be working*.",
      "wrong": [
       {
        "a": "Dad will working be on Sunday as usual.",
        "why": "Сначала *be*, потом глагол с -ing: will be working."
       }
      ],
      "extraWhy": {
       "works": "После will be нужно working, works здесь лишнее."
      },
      "other": "Начни с Dad will be…"
     }
    }
   ]
  }
 ]
};
