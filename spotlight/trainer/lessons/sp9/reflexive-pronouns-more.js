/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-reflexive-pronouns-more",
 "grade": 9,
 "group": "10+",
 "module": "Module 6 · Town & Community",
 "topic": "Reflexive pronouns",
 "title": "Reflexive pronouns: I'm not myself, proud of yourself, behind him, Help yourself!",
 "memo": {
  "rule": "Слова на {b:-self} нужны не только в «сам себя». Ещё три случая: после *be, feel, look, seem* («быть собой»), после *предлогов* (proud of {b:yourself}) и в готовых *выражениях* (Help {b:yourself}!). Но после предлогов *места* (behind, next to…) — обычные {o:me, him, her}.",
  "table": {
   "head": [
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "после\n*be, feel,\nlook, seem*",
     "I'm not {b:myself} today.\nЯ сегодня сам не свой.\nTom doesn't look {b:himself}.\nТом на себя не похож."
    ],
    [
     "после\nпредлога",
     "Be proud of {b:yourself}!\nГордись собой!\nShe often talks to {b:herself}.\nОна часто говорит сама с собой."
    ],
    [
     "после\nпредлога *места*",
     "He shut the door behind {o:him}.\nОн закрыл за собой дверь.\nPut the bag next to {o:you}.\nПоставь сумку рядом с собой."
    ]
   ]
  },
  "tables": [
   {
    "title": "Готовые выражения",
    "head": [
     "Выражение",
     "По-русски"
    ],
    "rows": [
     [
      "{b:Help yourself} (to cake)!",
      "Угощайся (тортом)!"
     ],
     [
      "{b:Make yourself at home.}",
      "Будь как дома."
     ],
     [
      "{b:Enjoy yourself!}",
      "Хорошо тебе повеселиться!"
     ],
     [
      "{b:Behave yourself!}",
      "Веди себя хорошо!"
     ],
     [
      "Говорим *нескольким*:\nHelp {o:yourselves}!",
      "Угощайтесь!"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He shut the door behind himself.",
    "good": "He shut the door behind him.",
    "why": "*behind* — предлог места: him."
   },
   {
    "bad": "Help you to some cake!",
    "good": "Help yourself to some cake!",
    "why": "Выражение: *Help yourself*."
   },
   {
    "bad": "Enjoy yourself, kids!",
    "good": "Enjoy yourselves, kids!",
    "why": "Детей много — *yourselves*."
   }
  ],
  "remember": "Предлог места (*behind, next to, in front of, near, around*) → {o:me, him, her, us, them}. Любой другой предлог о том же человеке → {b:-self}.",
  "note": "Один человек — {b:yourself}, несколько — {o:yourselves}: Make {o:yourselves} at home, girls!",
  "examples": [
   {
    "en": "I didn't sleep well, so I'm not myself today.",
    "ru": "Я плохо спал, поэтому сегодня сам не свой."
   },
   {
    "en": "You did a great job at the clean-up. Be proud of yourselves!",
    "ru": "Вы отлично поработали на уборке. Гордитесь собой!"
   },
   {
    "en": "Grandma closed the gate behind her.",
    "ru": "Бабушка закрыла за собой калитку."
   },
   {
    "en": "Come in and make yourself at home!",
    "ru": "Заходи и будь как дома!"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери местоимение",
   "hint": "После предлогов места (behind, next to, in front of) — me / him / her. После других предлогов и после be, feel, look, seem — слово на -self, если речь о том же человеке.",
   "items": [
    {
     "q": "Mark closed the door behind ___ and went to the community centre.",
     "opts": [
      {
       "t": "him",
       "ok": true,
       "why": "*behind* — предлог места. После него -self не ставят: *behind him* — «за собой»."
      },
      {
       "t": "himself",
       "why": "По-русски «за собой», но *behind* — предлог места, а после них -self не нужно. Правильно: *behind him*."
      },
      {
       "t": "he",
       "why": "После предлога нужна форма *him*, а не he."
      }
     ],
     "retry": {
      "q": "Anna sat on the bench and put the box of old toys next to ___.",
      "opts": [
       {
        "t": "her",
        "ok": true,
        "why": "*next to* — предлог места. После него -self не ставят: *next to her* — «рядом с собой»."
       },
       {
        "t": "herself",
        "why": "По-русски «рядом с собой», но *next to* — предлог места, а после них -self не нужно. Правильно: *next to her*."
       },
       {
        "t": "she",
        "why": "После предлога нужна форма *her*, а не she."
       }
      ]
     }
    },
    {
     "q": "Well done, Sam! You should be proud of ___.",
     "opts": [
      {
       "t": "yourself",
       "ok": true,
       "why": "*of* — не предлог места, и гордиться Сэм должен *собой* → *yourself*."
      },
      {
       "t": "you",
       "why": "Сэм гордится *самим собой* — это тот же человек. После обычного предлога (of) нужно *yourself*."
      },
      {
       "t": "yourselves",
       "why": "*yourselves* — когда говорим нескольким людям. Сэм один → *yourself*."
      }
     ],
     "retry": {
      "q": "Lily and Jack, take care of ___ on the school trip!",
      "opts": [
       {
        "t": "yourselves",
        "ok": true,
        "why": "Говорим двоим (Lily and Jack) → *yourselves*. *of* — не предлог места."
       },
       {
        "t": "yourself",
        "why": "*yourself* — когда говорим одному человеку. Их двое → *yourselves*."
       },
       {
        "t": "you",
        "why": "Заботиться о *себе* — тот же человек. После обычного предлога (of) — *yourselves*."
       }
      ]
     }
    },
    {
     "q": "Dan is very quiet today. He isn't ___.",
     "opts": [
      {
       "t": "himself",
       "ok": true,
       "why": "После *be* в значении «быть собой»: *He isn't himself* — «он сам не свой»."
      },
      {
       "t": "him",
       "why": "«Сам не свой» — устойчивое *not be himself*. Нужно слово на -self: *himself*."
      },
      {
       "t": "his",
       "why": "*his* — «его» (чей?): his bag. Здесь нужно *himself*: «он сам не свой»."
      }
     ],
     "retry": {
      "q": "What's wrong with Kate? She doesn't seem ___ this week.",
      "opts": [
       {
        "t": "herself",
        "ok": true,
        "why": "После *seem* в значении «быть собой»: *She doesn't seem herself* — «она сама не своя»."
       },
       {
        "t": "her",
        "why": "«Сама не своя» — после seem нужно слово на -self: *herself*."
       },
       {
        "t": "hers",
        "why": "*hers* — «её» (чей?): The bag is hers. Здесь нужно *herself*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Выражение и перевод",
   "say": "Соедини английское выражение с русским.",
   "hint": "Обрати внимание, сколько людей: *yourself* — одному, *yourselves* — нескольким.",
   "items": [
    {
     "pairs": [
      {
       "l": "Help yourself to some sandwiches!",
       "r": "Угощайся бутербродами!",
       "why": "*Help yourself to…* — «угощайся», говорим одному."
      },
      {
       "l": "Make yourselves at home, everyone.",
       "r": "Будьте все как дома.",
       "why": "*Make yourselves at home* — «будьте как дома», говорим нескольким."
      },
      {
       "l": "Enjoy yourself at the fair!",
       "r": "Хорошо тебе повеселиться на ярмарке!",
       "why": "*Enjoy yourself!* — «хорошо тебе провести время»."
      },
      {
       "l": "Behave yourselves at the museum!",
       "r": "Ведите себя хорошо в музее!",
       "why": "*Behave yourselves!* — «ведите себя хорошо», говорим нескольким."
      },
      {
       "l": "Just be yourself.",
       "r": "Просто будь собой.",
       "why": "*be yourself* — «быть собой» (после be — слово на -self)."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Help yourselves to drinks!",
        "r": "Берите напитки, угощайтесь!",
        "why": "*Help yourselves* — «угощайтесь», говорим нескольким."
       },
       {
        "l": "Make yourself at home, Mrs Brown.",
        "r": "Будьте как дома, миссис Браун.",
        "why": "*Make yourself at home* — «будьте как дома», говорим одному человеку."
       },
       {
        "l": "Enjoy yourselves at the concert!",
        "r": "Хорошо вам провести время на концерте!",
        "why": "*Enjoy yourselves!* — говорим нескольким."
       },
       {
        "l": "Behave yourself, Tommy!",
        "r": "Томми, веди себя хорошо!",
        "why": "*Behave yourself!* — «веди себя хорошо», говорим одному."
       },
       {
        "l": "I'm not myself today.",
        "r": "Я сегодня сам не свой.",
        "why": "*not be myself* — «быть сам не свой, не как обычно»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши местоимение",
   "say": "Впиши одно слово: на -self или обычное (me, him, her, us, them).",
   "hint": "Предлог места (behind, in front of, near) → him, her, us… Другой предлог, о том же человеке → -self. Сколько людей: yourself или yourselves?",
   "items": [
    {
     "q": "Emma was angry with ___ because she forgot about the meeting.",
     "answers": [
      "herself"
     ],
     "why": "*with* — не предлог места, а злилась Эмма на *саму себя* → *herself*.",
     "wrong": [
      {
       "a": [
        "her"
       ],
       "why": "*her* — это кто-то другой. Эмма злилась на саму себя: после with нужно *herself*."
      },
      {
       "a": [
        "himself",
        "itself"
       ],
       "why": "Эмма — она → *herself*."
      }
     ],
     "other": "После обычного предлога о том же человеке — слово на -self.",
     "retry": {
      "q": "Tom often talks to ___ when he's repairing his bike.",
      "answers": [
       "himself"
      ],
      "why": "*to* — не предлог места, а говорит Том *сам с собой* → *himself*.",
      "wrong": [
       {
        "a": [
         "him"
        ],
        "why": "*him* — это кто-то другой. Том говорит сам с собой: после to нужно *himself*."
       },
       {
        "a": [
         "hisself",
         "herself"
        ],
        "why": "Том — он, слово пишется *himself* (не hisself)."
       }
      ],
      "other": "После обычного предлога о том же человеке — слово на -self."
     }
    },
    {
     "q": "We sat down on the grass and saw a big fountain in front of ___.",
     "answers": [
      "us"
     ],
     "why": "*in front of* — предлог места. После него -self не ставят: *in front of us*.",
     "wrong": [
      {
       "a": [
        "ourselves",
        "ourself"
       ],
       "why": "По-русски «перед собой», но *in front of* — предлог места → *us*."
      },
      {
       "a": [
        "we"
       ],
       "why": "После предлога — форма *us*, а не we."
      }
     ],
     "other": "После предлога места — обычное местоимение: us.",
     "retry": {
      "q": "Leo turned round and saw a huge dog behind ___.",
      "answers": [
       "him"
      ],
      "why": "*behind* — предлог места. После него -self не ставят: *behind him*.",
      "wrong": [
       {
        "a": [
         "himself"
        ],
        "why": "По-русски «позади себя», но *behind* — предлог места → *him*."
       },
       {
        "a": [
         "he"
        ],
        "why": "После предлога — форма *him*, а не he."
       }
      ],
      "other": "После предлога места — обычное местоимение: him."
     }
    },
    {
     "q": "Come in, girls, and make ___ at home!",
     "answers": [
      "yourselves"
     ],
     "why": "Выражение *make yourself at home*; девочек несколько → *yourselves*.",
     "wrong": [
      {
       "a": [
        "yourself"
       ],
       "why": "*yourself* — одному человеку. Девочек несколько → *yourselves*."
      },
      {
       "a": [
        "you",
        "themselves"
       ],
       "why": "В выражении «будьте как дома» нужно слово на -self; говорим девочкам → *yourselves*."
      }
     ],
     "other": "Make … at home — с yourself / yourselves.",
     "retry": {
      "q": "Have a great time at the party, Max. Enjoy ___!",
      "answers": [
       "yourself"
      ],
      "why": "*Enjoy yourself!* — «хорошо тебе повеселиться»; Макс один → *yourself*.",
      "wrong": [
       {
        "a": [
         "yourselves"
        ],
        "why": "*yourselves* — нескольким людям. Макс один → *yourself*."
       },
       {
        "a": [
         "you",
         "it",
         "himself"
        ],
        "why": "После enjoy в значении «хорошо провести время» — *yourself*: говорим Максу «ты»."
       }
      ],
      "other": "Enjoy … ! — с yourself / yourselves."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "После предлогов места",
   "hint": "Предлоги места: behind, next to, in front of, near, around. Смотри на слово сразу после них.",
   "items": [
    {
     "text": "Lucy sat on a bench in the new park and put her bag next to her. Her friends stood behind her. They were proud of themselves because they had planted the trees around them. Lucy laughed at herself in the photo.",
     "ok": [
      15,
      20,
      33
     ],
     "notes": {
      "11": "*her bag* — «её сумка» (чья?), это не местоимение после предлога.",
      "25": "*proud of* — не предлог места, поэтому здесь правильно *themselves*.",
      "37": "*laughed at* — не предлог места, поэтому здесь правильно *herself*."
     },
     "task": "Нажми на все местоимения, которые стоят после предлога места (поэтому они без -self).",
     "why": "После предлогов места (next to, behind, around) — him, her, them, хотя по-русски «рядом с собой, вокруг себя». После других предлогов — -self.",
     "retry": {
      "text": "Max closed the gate behind him and walked into the community garden. His grandma was sitting there with a basket near her. \"Help yourself to some apples,\" she said. Max was angry with himself because he had forgotten his bag, so he put the apples on the table in front of him.",
      "ok": [
       5,
       21,
       51
      ],
      "notes": {
       "23": "*Help yourself* — готовое выражение, тут -self нужно.",
       "33": "*angry with* — не предлог места, поэтому здесь правильно *himself*."
      },
      "task": "Нажми на все местоимения, которые стоят после предлога места (поэтому они без -self).",
      "why": "После предлогов места (behind, near, in front of) — him, her, хотя по-русски «за собой, возле себя». После других предлогов — -self."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В гостях у соседки",
   "hint": "Готовые выражения (make … at home, help …, enjoy …) — со словом на -self; одному — yourself, нескольким — yourselves. Предлог места → you.",
   "items": [
    {
     "names": [
      "Mrs Green",
      "Alex"
     ],
     "scene": "Алекс помогает новой соседке, миссис Грин, разобрать коробки после переезда. Она приглашает его на чай.",
     "lines": [
      {
       "who": 0,
       "t": "Thank you for your help, Alex! Come in and make ___ at home.",
       "opts": [
        {
         "t": "yourself",
         "ok": true,
         "why": "Выражение *make yourself at home* — «будь как дома»; Алекс один."
        },
        {
         "t": "you",
         "why": "В выражении «будь как дома» нужно слово на -self: *make yourself at home*."
        },
        {
         "t": "yourselves",
         "why": "*yourselves* — нескольким людям. Алекс один → *yourself*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Thanks! Where can I sit?"
      },
      {
       "who": 0,
       "t": "Here, on the sofa. Put your bag next to ___.",
       "opts": [
        {
         "t": "you",
         "ok": true,
         "why": "*next to* — предлог места → *you* (по-русски «рядом с собой»)."
        },
        {
         "t": "yourself",
         "why": "*next to* — предлог места, после него -self не ставят: *next to you*."
        }
       ]
      },
      {
       "who": 0,
       "t": "There's some cake on the table. Help ___!",
       "opts": [
        {
         "t": "yourself",
         "ok": true,
         "why": "*Help yourself!* — «угощайся»."
        },
        {
         "t": "you",
         "why": "«Угощайся» — *Help yourself*, со словом на -self."
        },
        {
         "t": "myself",
         "why": "*myself* — о себе (говорящей). Угощаться будет Алекс → *yourself*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Mmm, this cake is delicious! You should be proud of ___, Mrs Green.",
       "opts": [
        {
         "t": "yourself",
         "ok": true,
         "why": "Гордиться *собой* — тот же человек; *of* не предлог места → *yourself*."
        },
        {
         "t": "you",
         "why": "Миссис Грин гордится *собой*, поэтому после of — *yourself*."
        },
        {
         "t": "herself",
         "why": "Алекс обращается к миссис Грин на «вы» (you) → *yourself*."
        }
       ]
      }
     ],
     "why": "Выражения: make yourself at home, help yourself. После предлога места (next to) — you, после of о том же человеке — yourself.",
     "retry": {
      "names": [
       "Grandpa",
       "Ella"
      ],
      "scene": "Элла с друзьями пришла к дедушке на праздник в саду.",
      "lines": [
       {
        "who": 0,
        "t": "Hello, children! Come in and make ___ at home.",
        "opts": [
         {
          "t": "yourselves",
          "ok": true,
          "why": "*make yourself at home*; детей несколько → *yourselves*."
         },
         {
          "t": "yourself",
          "why": "*yourself* — одному человеку. Детей несколько → *yourselves*."
         },
         {
          "t": "you",
          "why": "В выражении «будьте как дома» нужно слово на -self: *yourselves*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Thanks, Grandpa! The garden looks amazing."
       },
       {
        "who": 0,
        "t": "There are drinks on the table. Help ___!",
        "opts": [
         {
          "t": "yourselves",
          "ok": true,
          "why": "*Help yourselves!* — «угощайтесь», говорим нескольким."
         },
         {
          "t": "themselves",
          "why": "*themselves* — «они сами». Дедушка обращается к детям (вы) → *yourselves*."
         },
         {
          "t": "you",
          "why": "«Угощайтесь» — *Help yourselves*, со словом на -self."
         }
        ]
       },
       {
        "who": 1,
        "t": "Can we sit on the grass?"
       },
       {
        "who": 0,
        "t": "Of course. Put your bags near ___.",
        "opts": [
         {
          "t": "you",
          "ok": true,
          "why": "*near* — предлог места → *you* (по-русски «возле себя»)."
         },
         {
          "t": "yourselves",
          "why": "*near* — предлог места, после него -self не ставят: *near you*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Thank you! We're going to have a great time."
       },
       {
        "who": 0,
        "t": "Good. Enjoy ___!",
        "opts": [
         {
          "t": "yourselves",
          "ok": true,
          "why": "*Enjoy yourselves!* — «повеселитесь», говорим нескольким."
         },
         {
          "t": "yourself",
          "why": "Детей несколько → *yourselves*."
         },
         {
          "t": "you",
          "why": "*Enjoy* в значении «хорошо провести время» — со словом на -self: *yourselves*."
         }
        ]
       }
      ],
      "why": "Выражения: make yourselves at home, help yourselves, enjoy yourselves (нескольким). После предлога места (near) — you."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Реши, правильно ли составлено предложение.",
   "hint": "Проверь: это предлог места? речь о том же человеке? одному говорим или нескольким?",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "I didn't sleep well, so I'm not myself today.",
       "ok": true,
       "why": "После *be* в значении «быть собой» — *myself*. Всё верно.",
       "brief": "not be myself — «сам не свой»."
      },
      {
       "s": "She put the flowers on the table next to herself.",
       "ok": false,
       "why": "*next to* — предлог места → *next to her*.",
       "brief": "После next to — her."
      },
      {
       "s": "Take care of you, Grandma!",
       "ok": false,
       "why": "Заботиться о *себе* — тот же человек; *of* не предлог места → *Take care of yourself*.",
       "brief": "take care of yourself."
      },
      {
       "s": "Ben looked at the lake in front of him.",
       "ok": true,
       "why": "*in front of* — предлог места → *him*. Всё верно.",
       "brief": "in front of him — верно."
      },
      {
       "s": "The kids enjoyed themselves at the street party.",
       "ok": true,
       "why": "*enjoy oneself* — «хорошо провести время»: enjoyed *themselves*. Всё верно.",
       "brief": "enjoyed themselves — верно."
      }
     ],
     "why": "Предлог места → him, her, us… Другой предлог или be/feel/look/seem о том же человеке → -self.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Don't worry about the interview — just be yourself.",
        "ok": true,
        "why": "После *be* — «быть собой»: *be yourself*. Всё верно.",
        "brief": "be yourself — верно."
       },
       {
        "s": "Leo heard a strange noise behind himself.",
        "ok": false,
        "why": "*behind* — предлог места → *behind him*.",
        "brief": "После behind — him."
       },
       {
        "s": "I was really angry with me for losing the keys.",
        "ok": false,
        "why": "Злился на *самого себя*; *with* не предлог места → *angry with myself*.",
        "brief": "angry with myself."
       },
       {
        "s": "We saw lots of people around us at the festival.",
        "ok": true,
        "why": "*around* — предлог места → *us*. Всё верно.",
        "brief": "around us — верно."
       },
       {
        "s": "Help yourselves to pizza, guys!",
        "ok": true,
        "why": "*Help yourselves* — «угощайтесь», говорим нескольким. Всё верно.",
        "brief": "Help yourselves — верно."
       }
      ],
      "why": "Предлог места → him, us… Другой предлог или be/feel/look/seem о том же человеке → -self."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши",
   "say": "Перепиши предложение по заданию. Сокращения (isn't, doesn't) тоже засчитаем.",
   "hint": "Слово на -self меняется вместе с человеком: I → myself, Kate → herself, Tom → himself; одному — yourself, нескольким — yourselves.",
   "items": [
    {
     "src": "I'm not myself today.",
     "task": "Перепиши про *Kate*: Kate …",
     "answers": [
      "Kate isn't herself today.",
      "Kate is not herself today."
     ],
     "why": "Kate — она → *herself*; I'm → *Kate isn't*.",
     "wrong": [
      {
       "a": [
        "Kate isn't myself today.",
        "Kate is not myself today.",
        "Kate isn't himself today.",
        "Kate is not himself today."
       ],
       "why": "Слово на -self должно совпадать с человеком: Kate — она → *herself*."
      },
      {
       "a": [
        "Kate isn't her today.",
        "Kate is not her today."
       ],
       "why": "После be в значении «быть собой» нужно *herself*."
      },
      {
       "a": [
        "Kate aren't herself today.",
        "Kate are not herself today.",
        "Kate don't herself today.",
        "Kate do not herself today."
       ],
       "why": "Kate — она: *Kate isn't* (is not)."
      }
     ],
     "other": "Нужно: Kate isn't herself today.",
     "retry": {
      "src": "You don't seem yourself this morning.",
      "task": "Перепиши про *Tom*: Tom …",
      "answers": [
       "Tom doesn't seem himself this morning.",
       "Tom does not seem himself this morning."
      ],
      "why": "Tom — он → *himself*; you don't → *Tom doesn't*.",
      "wrong": [
       {
        "a": [
         "Tom doesn't seem yourself this morning.",
         "Tom does not seem yourself this morning.",
         "Tom doesn't seem herself this morning.",
         "Tom does not seem herself this morning."
        ],
        "why": "Слово на -self должно совпадать с человеком: Tom — он → *himself*."
       },
       {
        "a": [
         "Tom doesn't seem him this morning.",
         "Tom does not seem him this morning."
        ],
        "why": "После seem в значении «быть собой» нужно *himself*."
       },
       {
        "a": [
         "Tom don't seem himself this morning.",
         "Tom do not seem himself this morning.",
         "Tom doesn't seems himself this morning.",
         "Tom does not seems himself this morning."
        ],
        "why": "Tom — он: *doesn't seem* (после doesn't — глагол без -s)."
       }
      ],
      "other": "Нужно: Tom doesn't seem himself this morning."
     }
    },
    {
     "src": "Help yourself to some juice, Ann!",
     "task": "Скажи то же *двум* гостям, без имени: Help …",
     "answers": [
      "Help yourselves to some juice!"
     ],
     "why": "Двум гостям → *yourselves*.",
     "wrong": [
      {
       "a": [
        "Help yourself to some juice!"
       ],
       "why": "*yourself* — одному. Гостей двое → *yourselves*."
      },
      {
       "a": [
        "Help you to some juice!",
        "Help themselves to some juice!"
       ],
       "why": "«Угощайтесь» — *Help yourselves*."
      }
     ],
     "other": "Нужно: Help yourselves to some juice!",
     "retry": {
      "src": "Enjoy yourself at the festival, Max!",
      "task": "Скажи то же *всему классу*, без имени: Enjoy …",
      "answers": [
       "Enjoy yourselves at the festival!"
      ],
      "why": "Всему классу → *yourselves*.",
      "wrong": [
       {
        "a": [
         "Enjoy yourself at the festival!"
        ],
        "why": "*yourself* — одному. Класс — это много людей → *yourselves*."
       },
       {
        "a": [
         "Enjoy themselves at the festival!",
         "Enjoy ourselves at the festival!",
         "Enjoy you at the festival!"
        ],
        "why": "Обращаемся к классу («вы») → *yourselves*."
       }
      ],
      "other": "Нужно: Enjoy yourselves at the festival!"
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "С -self или без?",
   "say": "Какое слово встанет на место «…»? Тот же человек, о котором речь.",
   "hint": "Предлог места (behind, next to, in front of, near, around) → без -self. Другой предлог → -self.",
   "items": [
    {
     "cols": [
      "-self (myself, herself…)",
      "без -self (me, her…)"
     ],
     "why": "После предлогов места — me, him, her, us, them. После остальных предлогов о том же человеке — слово на -self.",
     "cards": [
      {
       "t": "Sam was angry with …",
       "c": 0,
       "why": "*with* — не предлог места: angry with *himself*."
      },
      {
       "t": "Sam shut the door behind …",
       "c": 1,
       "why": "*behind* — предлог места: behind *him*."
      },
      {
       "t": "Mia often talks to …",
       "c": 0,
       "why": "*to* — не предлог места: talks to *herself*."
      },
      {
       "t": "Mia put her phone next to …",
       "c": 1,
       "why": "*next to* — предлог места: next to *her*."
      },
      {
       "t": "Take care of …!",
       "c": 0,
       "why": "*of* — не предлог места: take care of *yourself*."
      },
      {
       "t": "We saw a big lake in front of …",
       "c": 1,
       "why": "*in front of* — предлог места: in front of *us*."
      }
     ],
     "retry": {
      "cols": [
       "-self (myself, herself…)",
       "без -self (me, her…)"
      ],
      "why": "После предлогов места — me, him, her, us, them. После остальных предлогов о том же человеке — слово на -self.",
      "cards": [
       {
        "t": "Believe in …!",
        "c": 0,
        "why": "*in* здесь не о месте — «верь в себя»: believe in *yourself*."
       },
       {
        "t": "Leo heard a noise behind …",
        "c": 1,
        "why": "*behind* — предлог места: behind *him*."
       },
       {
        "t": "Kate bought a present for …",
        "c": 0,
        "why": "*for* — не предлог места: for *herself*."
       },
       {
        "t": "Kate put a cup of tea near …",
        "c": 1,
        "why": "*near* — предлог места: near *her*."
       },
       {
        "t": "We were proud of …",
        "c": 0,
        "why": "*of* — не предлог места: proud of *ourselves*."
       },
       {
        "t": "The kids looked around …",
        "c": 1,
        "why": "*around* — предлог места: around *them*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Посмотри на предлог: он о месте или нет?",
   "items": [
    {
     "q": "Какое сочетание не подходит к остальным?",
     "cards": [
      {
       "t": "proud of {b:herself}",
       "ok": true,
       "why": "*of* — не предлог места, поэтому здесь -self. А в остальных — предлоги места и местоимения без -self."
      },
      {
       "t": "next to {b:her}",
       "why": "*next to* — предлог места, после него без -self. Подходит к остальным."
      },
      {
       "t": "behind {b:him}",
       "why": "*behind* — предлог места, после него без -self. Подходит к остальным."
      },
      {
       "t": "in front of {b:us}",
       "why": "*in front of* — предлог места, после него без -self. Подходит к остальным."
      },
      {
       "t": "near {b:them}",
       "why": "*near* — предлог места, после него без -self. Подходит к остальным."
      }
     ],
     "why": "После предлогов места — me, him, her, us, them; после других предлогов о том же человеке — -self.",
     "retry": {
      "q": "Какое сочетание не подходит к остальным?",
      "cards": [
       {
        "t": "behind {b:me}",
        "ok": true,
        "why": "*behind* — предлог места, поэтому без -self. А в остальных — обычные предлоги и слова на -self."
       },
       {
        "t": "talk to {b:yourself}",
        "why": "*to* — не предлог места, поэтому -self. Подходит к остальным."
       },
       {
        "t": "angry with {b:myself}",
        "why": "*with* — не предлог места, поэтому -self. Подходит к остальным."
       },
       {
        "t": "take care of {b:herself}",
        "why": "*of* — не предлог места, поэтому -self. Подходит к остальным."
       },
       {
        "t": "believe in {b:yourself}",
        "why": "«Верить в себя» — не о месте, поэтому -self. Подходит к остальным."
       }
      ],
      "why": "После предлогов места — me, him, her, us, them; после других предлогов о том же человеке — -self."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Проверь местоимение: нужно ли -self? Это предлог места? Одному или нескольким?",
   "items": [
    {
     "s": "Liam was really tired and didn't look him at the party.",
     "bad": 7,
     "fix": [
      "himself"
     ],
     "why": "После *look* в значении «быть собой, как обычно» — *himself*.",
     "wrong": [
      {
       "a": [
        "hisself",
        "herself"
       ],
       "why": "Лиам — он: *himself*."
      }
     ],
     "retry": {
      "s": "Grandma felt ill yesterday, but today she is feeling her again.",
      "bad": 9,
      "fix": [
       "herself"
      ],
      "why": "*feel herself again* — «снова прийти в себя», после feel — *herself*.",
      "wrong": [
       {
        "a": [
         "she",
         "hers"
        ],
        "why": "Нужно слово на -self: *herself*."
       }
      ]
     }
    },
    {
     "s": "Make you at home, Mrs Brown!",
     "bad": 1,
     "fix": [
      "yourself"
     ],
     "why": "Выражение *Make yourself at home* — «будьте как дома».",
     "wrong": [
      {
       "a": [
        "yourselves"
       ],
       "why": "Миссис Браун одна → *yourself*."
      }
     ],
     "retry": {
      "s": "Enjoy yourself, children!",
      "bad": 1,
      "fix": [
       "yourselves"
      ],
      "why": "Детям (их много) → *Enjoy yourselves!*",
      "wrong": [
       {
        "a": [
         "you",
         "themselves"
        ],
        "why": "Говорим детям «вы» → *yourselves*."
       }
      ]
     }
    },
    {
     "s": "The cyclist didn't see the car behind himself.",
     "bad": 7,
     "fix": [
      "him"
     ],
     "why": "*behind* — предлог места → *behind him*.",
     "wrong": [
      {
       "a": [
        "he",
        "his"
       ],
       "why": "После предлога нужна форма *him*."
      }
     ],
     "retry": {
      "s": "We put our bags on the floor in front of ourselves.",
      "bad": 10,
      "fix": [
       "us"
      ],
      "why": "*in front of* — предлог места → *in front of us*.",
      "wrong": [
       {
        "a": [
         "we",
         "our"
        ],
        "why": "После предлога нужна форма *us*."
       }
      ]
     }
    }
   ]
  }
 ]
};
