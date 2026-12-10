/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-indefinite-pronouns-more",
 "grade": 9,
 "group": "10+",
 "module": "Module 8 · Challenges",
 "topic": "Indefinite pronouns (some-/any-/no-/every-)",
 "title": "Anyone can do it. Everybody is here.",
 "memo": {
  "rule": "{b:every-} — «все, всё, везде». {p:any-} в утверждении — «любой, кто / что / где угодно». После всех таких слов глагол *как для одного*: Everybody {b:is}…, Nobody {b:knows}…",
  "table": {
   "head": [
    "",
    "Значит",
    "Пример"
   ],
   "rows": [
    [
     "{b:everybody}\n{b:everyone}",
     "все (люди)",
     "{b:Everybody} *is* here.\nВсе здесь."
    ],
    [
     "{b:everything}",
     "всё",
     "{b:Everything} *was* ready.\nВсё было готово."
    ],
    [
     "{b:everywhere}",
     "везде",
     "We looked {b:everywhere}.\nМы искали везде."
    ],
    [
     "{b:every} + сущ.\n(ед. ч.)",
     "каждый, все",
     "{b:Every} day *is* a challenge.\nКаждый день — испытание."
    ]
   ]
  },
  "tables": [
   {
    "title": "any — «любой»",
    "head": [
     "",
     "Пример",
     "Значит"
    ],
    "rows": [
     [
      "{p:anybody}\n{p:anyone}",
      "{p:Anyone} can join the club.\nВступить в клуб может любой.",
      "кто угодно"
     ],
     [
      "{p:anything}",
      "Ask me {p:anything}.\nСпрашивай что угодно.",
      "что угодно"
     ],
     [
      "{p:anywhere}",
      "Sit {p:anywhere}.\nСадись где хочешь.",
      "где угодно"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Everybody are ready.",
    "good": "Everybody is ready.",
    "why": "*everybody* — как для одного: *is*."
   },
   {
    "bad": "Everything were wet.",
    "good": "Everything was wet.",
    "why": "*everything* — как для одного: *was*."
   },
   {
    "bad": "Nobody know the way.",
    "good": "Nobody knows the way.",
    "why": "*nobody* — как для одного: *knows*."
   }
  ],
  "remember": "По-русски «все *знают*», а по-английски {b:everybody knows}: глагол как для одного — is, was, has, -s.",
  "note": "В вопросах и с not any- значит «кто-нибудь, никто»: Is anyone here? I didn't see anybody.",
  "examples": [
   {
    "en": "Everybody in our group has a torch.",
    "ru": "У всех в нашей группе есть фонарик."
   },
   {
    "en": "Anyone can learn to climb.",
    "ru": "Научиться лазать может любой."
   },
   {
    "en": "Everything in the survival kit is useful.",
    "ru": "В аварийном наборе всё полезное."
   },
   {
    "en": "Nobody knows the way back to the camp.",
    "ru": "Никто не знает дороги обратно в лагерь."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери вариант",
   "hint": "После *everybody, everything, nobody, somebody, anyone* и *every* + сущ. глагол как для одного: is, was, has, knows. *any-* в утверждении — «любой, кто / что / где угодно». *every-* — «все, всё, везде».",
   "items": [
    {
     "q": "Everybody in our team ___ ready for the race.",
     "opts": [
      {
       "t": "is",
       "ok": true,
       "why": "*everybody* — как для одного: *is*."
      },
      {
       "t": "are",
       "why": "По-русски «все готовы», но *everybody* по-английски — как для одного: *is*."
      }
     ],
     "retry": {
      "q": "Everyone ___ the rules of the game.",
      "opts": [
       {
        "t": "knows",
        "ok": true,
        "why": "*everyone* — как для одного: *knows* (с -s)."
       },
       {
        "t": "know",
        "why": "По-русски «все знают», но *everyone* по-английски — как для одного: *knows*."
       }
      ]
     }
    },
    {
     "q": "It's an easy quiz. ___ can answer these questions!",
     "opts": [
      {
       "t": "Anyone",
       "ok": true,
       "why": "Вопросы лёгкие — ответит *любой*, кто угодно: *anyone*."
      },
      {
       "t": "Someone",
       "why": "*someone* — «кто-то», какой-то один человек. А тут «любой, кто угодно» — *anyone*."
      },
      {
       "t": "Nobody",
       "why": "*nobody* — «никто». Но викторина лёгкая — ответит любой: *anyone*."
      }
     ],
     "retry": {
      "q": "The seats aren't numbered. You can sit ___.",
      "opts": [
       {
        "t": "anywhere",
        "ok": true,
        "why": "Места не пронумерованы — садись *где угодно*: *anywhere*."
       },
       {
        "t": "somewhere",
        "why": "*somewhere* — «где-то», в каком-то месте. А тут «где угодно» — *anywhere*."
       },
       {
        "t": "nowhere",
        "why": "*nowhere* — «нигде». Но сесть можно — где угодно: *anywhere*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини пары",
   "hint": "*any-* в утверждении — «любой, кто / что / где угодно». *every-* — «все, всё, везде».",
   "items": [
    {
     "pairs": [
      {
       "l": "Все знают дорогу.",
       "r": "Everybody knows the way.",
       "why": "«все» — *everybody*."
      },
      {
       "l": "Всё было мокрым.",
       "r": "Everything was wet.",
       "why": "«всё» — *everything*."
      },
      {
       "l": "Мы искали везде.",
       "r": "We looked everywhere.",
       "why": "«везде» — *everywhere*."
      },
      {
       "l": "Это может сделать кто угодно.",
       "r": "Anybody can do it.",
       "why": "«кто угодно» — *anybody*."
      },
      {
       "l": "Спрашивай что угодно.",
       "r": "Ask me anything.",
       "why": "«что угодно» — *anything*."
      },
      {
       "l": "Садись где угодно.",
       "r": "Sit anywhere.",
       "why": "«где угодно» — *anywhere*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Все здесь.",
        "r": "Everyone is here.",
        "why": "«все» — *everyone*."
       },
       {
        "l": "Всё в порядке.",
        "r": "Everything is fine.",
        "why": "«всё» — *everything*."
       },
       {
        "l": "Здесь везде цветы.",
        "r": "There are flowers everywhere.",
        "why": "«везде» — *everywhere*."
       },
       {
        "l": "Помочь может любой.",
        "r": "Anyone can help.",
        "why": "«любой, кто угодно» — *anyone*."
       },
       {
        "l": "Можешь надеть что угодно.",
        "r": "You can wear anything.",
        "why": "«что угодно» — *anything*."
       },
       {
        "l": "Можем пойти куда угодно.",
        "r": "We can go anywhere.",
        "why": "«куда угодно» — *anywhere*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь глагол в нужную форму",
   "hint": "После *everybody, everything, nobody, somebody, anyone* и *every* + сущ. глагол как для одного: is, was, has, knows.",
   "items": [
    {
     "q": "Everything in the survival kit ___ (be) useful.",
     "answers": [
      "is"
     ],
     "why": "*everything* — как для одного: *is*.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "*everything* — «всё», как для одного: *is*, а не are."
      }
     ],
     "other": "be для одного в настоящем — is.",
     "retry": {
      "q": "Everyone in the group ___ (have) a torch.",
      "answers": [
       "has"
      ],
      "why": "*everyone* — как для одного: *has*.",
      "wrong": [
       {
        "a": [
         "have"
        ],
        "why": "*everyone* — как для одного: *has*, а не have."
       }
      ],
      "other": "have для одного — has."
     }
    },
    {
     "q": "Somebody ___ (know) the way back to the camp.",
     "answers": [
      "knows"
     ],
     "why": "*somebody* — как для одного: *knows*.",
     "wrong": [
      {
       "a": [
        "know"
       ],
       "why": "*somebody* — как для одного: глагол с -s, *knows*."
      }
     ],
     "other": "Глагол как для he: добавь -s.",
     "retry": {
      "q": "Nobody ___ (want) to sleep in the tent alone.",
      "answers": [
       "wants"
      ],
      "why": "*nobody* — как для одного: *wants*.",
      "wrong": [
       {
        "a": [
         "want"
        ],
        "why": "*nobody* — как для одного: глагол с -s, *wants*."
       },
       {
        "a": [
         "doesn't want"
        ],
        "why": "*nobody* уже значит «никто» — второе «не» не нужно: Nobody *wants*."
       }
      ],
      "other": "Глагол как для he: добавь -s."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Клуб скалолазов",
   "hint": "После *everybody, everything, nobody, somebody, anyone* и *every* + сущ. глагол как для одного: is, was, has, knows. *any-* в утверждении — «любой, кто / что / где угодно». *every-* — «все, всё, везде».",
   "items": [
    {
     "names": [
      "Lucy",
      "Mr Hall"
     ],
     "scene": "Люси хочет записаться в клуб скалолазов. Мистер Холл, тренер, отвечает на её вопросы.",
     "lines": [
      {
       "who": 0,
       "t": "Can I join the club? I'm not very strong."
      },
      {
       "who": 1,
       "t": "Of course! ___ can join — you don't need to be strong.",
       "opts": [
        {
         "t": "Anyone",
         "ok": true,
         "why": "«Записаться может *любой*» — *anyone*."
        },
        {
         "t": "Someone",
         "why": "*someone* — «кто-то», какой-то один. А тренер говорит «любой» — *anyone*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Do I need a helmet?"
      },
      {
       "who": 1,
       "t": "Yes, everybody ___ a helmet, but you can borrow one.",
       "opts": [
        {
         "t": "needs",
         "ok": true,
         "why": "*everybody* — как для одного: *needs*."
        },
        {
         "t": "need",
         "why": "*everybody* — как для одного: глагол с -s, *needs*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And the ropes?"
      },
      {
       "who": 1,
       "t": "Everything ___ at the sports centre — ropes, harnesses and shoes.",
       "opts": [
        {
         "t": "is",
         "ok": true,
         "why": "*everything* — как для одного: *is*."
        },
        {
         "t": "are",
         "why": "*everything* — «всё», как для одного: *is*."
        }
       ]
      }
     ],
     "why": "*any-* — «любой»; после everybody / everything глагол как для одного.",
     "retry": {
      "names": [
       "Sam",
       "Coach"
      ],
      "scene": "Сэм пришёл на день открытых дверей в секцию гребли.",
      "lines": [
       {
        "who": 0,
        "t": "Can I try rowing? I've never done it before."
       },
       {
        "who": 1,
        "t": "Sure! ___ can try — it's easy to learn.",
        "opts": [
         {
          "t": "Anybody",
          "ok": true,
          "why": "«Попробовать может *любой*» — *anybody*."
         },
         {
          "t": "Somebody",
          "why": "*somebody* — «кто-то», какой-то один. А тренер говорит «любой» — *anybody*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Do I need special clothes?"
       },
       {
        "who": 1,
        "t": "No, everyone ___ in shorts and a T-shirt.",
        "opts": [
         {
          "t": "trains",
          "ok": true,
          "why": "*everyone* — как для одного: *trains*."
         },
         {
          "t": "train",
          "why": "*everyone* — как для одного: глагол с -s, *trains*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What about a life jacket?"
       },
       {
        "who": 1,
        "t": "Everything ___ in the boathouse. Just take one.",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "*everything* — как для одного: *is*."
         },
         {
          "t": "are",
          "why": "*everything* — «всё», как для одного: *is*."
         }
        ]
       }
      ],
      "why": "*any-* — «любой»; после everybody / everything глагол как для одного."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Все или любой?",
   "hint": "*any-* в утверждении — «любой, кто / что / где угодно». *every-* — «все, всё, везде».",
   "items": [
    {
     "cols": [
      "Все, всё, везде",
      "Кто / что / где угодно"
     ],
     "cards": [
      {
       "t": "Everybody likes the camp.",
       "c": 0,
       "why": "*everybody* — «все»."
      },
      {
       "t": "Anybody can learn to swim.",
       "c": 1,
       "why": "*anybody* — «кто угодно, любой»."
      },
      {
       "t": "We looked everywhere.",
       "c": 0,
       "why": "*everywhere* — «везде»."
      },
      {
       "t": "You can sit anywhere.",
       "c": 1,
       "why": "*anywhere* — «где угодно»."
      },
      {
       "t": "Everything is ready.",
       "c": 0,
       "why": "*everything* — «всё»."
      },
      {
       "t": "Ask me anything.",
       "c": 1,
       "why": "*anything* — «что угодно»."
      }
     ],
     "why": "*every-* — все, всё, везде; *any-* в утверждении — кто / что / где угодно.",
     "retry": {
      "cols": [
       "Все, всё, везде",
       "Кто / что / где угодно"
      ],
      "cards": [
       {
        "t": "Everyone was tired.",
        "c": 0,
        "why": "*everyone* — «все»."
       },
       {
        "t": "Anyone can help us.",
        "c": 1,
        "why": "*anyone* — «кто угодно, любой»."
       },
       {
        "t": "There's snow everywhere.",
        "c": 0,
        "why": "*everywhere* — «везде»."
       },
       {
        "t": "We can camp anywhere.",
        "c": 1,
        "why": "*anywhere* — «где угодно»."
       },
       {
        "t": "Everything was wet.",
        "c": 0,
        "why": "*everything* — «всё»."
       },
       {
        "t": "You can choose anything.",
        "c": 1,
        "why": "*anything* — «что угодно»."
       }
      ],
      "why": "*every-* — все, всё, везде; *any-* в утверждении — кто / что / где угодно."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "*all the people* → *everybody*, *all the things* → *everything*, *all the* + мн. ч. → *every* + ед. ч. Глагол — как для одного.",
   "items": [
    {
     "src": "All the people in the camp are asleep.",
     "task": "Скажи то же с everybody: Everybody …",
     "answers": [
      "Everybody in the camp is asleep."
     ],
     "why": "*all the people* = *everybody*, и глагол как для одного: *is*.",
     "wrong": [
      {
       "a": [
        "Everybody in the camp are asleep."
       ],
       "why": "*everybody* — как для одного: *is*, а не are."
      }
     ],
     "other": "Everybody in the camp + is …",
     "retry": {
      "src": "All the things in my bag are wet.",
      "task": "Скажи то же с everything: Everything …",
      "answers": [
       "Everything in my bag is wet."
      ],
      "why": "*all the things* = *everything*, и глагол как для одного: *is*.",
      "wrong": [
       {
        "a": [
         "Everything in my bag are wet."
        ],
        "why": "*everything* — как для одного: *is*, а не are."
       }
      ],
      "other": "Everything in my bag + is …"
     }
    },
    {
     "src": "All the students know the answer.",
     "task": "Скажи то же с every: Every …",
     "answers": [
      "Every student knows the answer."
     ],
     "why": "*all the students* = *every student*: ед. ч. и глагол с -s.",
     "wrong": [
      {
       "a": [
        "Every student know the answer.",
        "Every students know the answer."
       ],
       "why": "После *every* — ед. ч. (student) и глагол как для одного: *knows*."
      }
     ],
     "other": "Every student + knows …",
     "retry": {
      "src": "All the boys have a bike.",
      "task": "Скажи то же с every: Every …",
      "answers": [
       "Every boy has a bike."
      ],
      "why": "*all the boys* = *every boy*: ед. ч. и *has*.",
      "wrong": [
       {
        "a": [
         "Every boy have a bike.",
         "Every boys have a bike."
        ],
        "why": "После *every* — ед. ч. (boy) и глагол как для одного: *has*."
       }
      ],
      "other": "Every boy + has …"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Лагерь",
   "hint": "После *everybody, everything, nobody, somebody, anyone* и *every* + сущ. глагол как для одного: is, was, has, knows.",
   "items": [
    {
     "task": "Нажми на глаголы, которые стоят сразу после *everybody / everything / nobody*.",
     "text": "Our camp is great. Everybody gets up at seven. Everything is ready for breakfast. Nobody wants to be late. The leaders are very friendly.",
     "ok": [
      5,
      10,
      15
     ],
     "notes": {
      "2": "Этот *is* стоит после our camp, а не после everybody / everything / nobody.",
      "21": "*The leaders are* — много людей. Это не everybody."
     },
     "why": "*Everybody gets*, *everything is*, *nobody wants* — глагол как для одного.",
     "retry": {
      "task": "Нажми на глаголы, которые стоят сразу после *everyone / everything / nobody*.",
      "text": "The trip was amazing. Everyone was happy. Everything looks different from the top. Nobody likes the long walk back. My friends want to go again.",
      "ok": [
       5,
       8,
       14
      ],
      "notes": {
       "2": "Этот *was* стоит после the trip, а не после everyone / everything / nobody.",
       "21": "*My friends want* — много людей. Это не everyone."
      },
      "why": "*Everyone was*, *everything looks*, *nobody likes* — глагол как для одного."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После *everybody, everything, nobody, somebody, anyone* и *every* + сущ. глагол как для одного: is, was, has, knows.",
   "items": [
    {
     "q": "В каком сочетании глагол неправильный?",
     "cards": [
      {
       "t": "somebody are",
       "ok": true,
       "why": "После *somebody* — как для одного: somebody *is*. Эта карточка лишняя."
      },
      {
       "t": "everybody knows",
       "why": "everybody + knows — верно."
      },
      {
       "t": "nobody has",
       "why": "nobody + has — верно."
      },
      {
       "t": "everything is",
       "why": "everything + is — верно."
      },
      {
       "t": "everyone wants",
       "why": "everyone + wants — верно."
      }
     ],
     "why": "После every-, some-, any-, no- слов глагол как для одного.",
     "retry": {
      "q": "В каком сочетании глагол неправильный?",
      "cards": [
       {
        "t": "nobody know",
        "ok": true,
        "why": "После *nobody* — как для одного: nobody *knows*. Эта карточка лишняя."
       },
       {
        "t": "everyone likes",
        "why": "everyone + likes — верно."
       },
       {
        "t": "nothing was",
        "why": "nothing + was — верно."
       },
       {
        "t": "somebody has",
        "why": "somebody + has — верно."
       },
       {
        "t": "everything looks",
        "why": "everything + looks — верно."
       }
      ],
      "why": "После every-, some-, any-, no- слов глагол как для одного."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После *everybody, everything, nobody, somebody, anyone* и *every* + сущ. глагол как для одного: is, was, has, knows.",
   "items": [
    {
     "s": "Everybody in my class are good at sport.",
     "bad": 4,
     "fix": [
      "is"
     ],
     "why": "*everybody* — как для одного: *is*.",
     "wrong": [
      {
       "a": [
        "be"
       ],
       "why": "Нужна форма для одного в настоящем времени: *is*."
      }
     ],
     "pick": {
      "0": "*Everybody* на месте: «все». Но глагол после него — как для одного."
     },
     "retry": {
      "s": "Everything in the shop were very cheap.",
      "bad": 4,
      "fix": [
       "was"
      ],
      "why": "*everything* — как для одного: *was*.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "Рассказ в прошлом, и нужна форма для одного: *was*."
       }
      ],
      "pick": {
       "0": "*Everything* на месте: «всё». Но глагол после него — как для одного."
      }
     }
    },
    {
     "s": "Every day at camp are different.",
     "bad": 4,
     "fix": [
      "is"
     ],
     "why": "*every day* — один день: *is*.",
     "wrong": [
      {
       "a": [
        "were"
       ],
       "why": "*were* — для многих и в прошлом. А *every day* — один день, и речь о настоящем: *is*."
      }
     ],
     "pick": {
      "1": "*day* на месте: после every — ед. ч. Ошибка — в глаголе."
     },
     "retry": {
      "s": "Every room in the hostel have a shower.",
      "bad": 5,
      "fix": [
       "has"
      ],
      "why": "*every room* — одна комната: *has*.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "Здесь нужен глагол «иметь»: *has*."
       }
      ],
      "pick": {
       "1": "*room* на месте: после every — ед. ч. Ошибка — в глаголе."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "После *everybody, everything, nobody, somebody, anyone* и *every* + сущ. глагол как для одного: is, was, has, knows. *any-* в утверждении — «любой, кто / что / где угодно». *every-* — «все, всё, везде».",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Everybody likes the new coach.",
       "ok": true,
       "why": "Всё верно: everybody + likes — как для одного.",
       "brief": "Как для одного — likes."
      },
      {
       "s": "Everything are ready for the trip.",
       "ok": false,
       "why": "*everything* — как для одного: Everything *is* ready.",
       "brief": "everything → is."
      },
      {
       "s": "Anyone can come to the party.",
       "ok": true,
       "why": "Всё верно: anyone — «любой, кто угодно».",
       "brief": "anyone — любой."
      },
      {
       "s": "Nobody have a map.",
       "ok": false,
       "why": "*nobody* — как для одного: Nobody *has* a map.",
       "brief": "nobody → has."
      },
      {
       "s": "Every student gets a certificate.",
       "ok": true,
       "why": "Всё верно: every + ед. ч. + gets.",
       "brief": "every + ед. ч. — верно."
      },
      {
       "s": "We looked for my phone everywhere.",
       "ok": true,
       "why": "Всё верно: everywhere — «везде».",
       "brief": "everywhere — везде."
      }
     ],
     "why": "После every-/some-/any-/no- слов глагол как для одного; *any-* — «любой».",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Everyone knows Mr Hall.",
        "ok": true,
        "why": "Всё верно: everyone + knows — как для одного.",
        "brief": "Как для одного — knows."
       },
       {
        "s": "Everybody were happy.",
        "ok": false,
        "why": "*everybody* — как для одного: Everybody *was* happy.",
        "brief": "everybody → was."
       },
       {
        "s": "You can phone me any time.",
        "ok": true,
        "why": "Всё верно: any time — «в любое время».",
        "brief": "any — любой."
       },
       {
        "s": "Somebody want to talk to you.",
        "ok": false,
        "why": "*somebody* — как для одного: Somebody *wants* to talk to you.",
        "brief": "somebody → wants."
       },
       {
        "s": "Every room has a balcony.",
        "ok": true,
        "why": "Всё верно: every + ед. ч. + has.",
        "brief": "every + ед. ч. — верно."
       },
       {
        "s": "There is snow everywhere.",
        "ok": true,
        "why": "Всё верно: everywhere — «везде».",
        "brief": "everywhere — везде."
       }
      ],
      "why": "После every-/some-/any-/no- слов глагол как для одного; *any-* — «любой»."
     }
    }
   ]
  }
 ]
};
