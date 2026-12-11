/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-passive-modals",
 "grade": 9,
 "group": "10+",
 "module": "Module 6 · Town & Community",
 "topic": "Passive Voice",
 "title": "Пассив с модальными: must be recycled, was made to wait",
 "memo": {
  "rule": "После *can, must, should, may, might* и *have to* пассив строится так: модальный + {b:be} + {o:V3} (3-я форма). А *make, see, hear, help* в пассиве требуют *to*: He *was made {g:to wait}*.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{p:can} / {p:can't}\nможно / нельзя",
     "Glass {p:can} {b:be} {o:recycled}.\nСтекло можно переработать."
    ],
    [
     "{p:must}\nнужно, обязательно",
     "Dogs {p:must} {b:be} {o:kept} on a lead.\nСобак нужно держать на поводке."
    ],
    [
     "{p:have to} / {p:has to}\nприходится, нужно",
     "The form {p:has to} {b:be} {o:filled} in.\nАнкету нужно заполнить."
    ],
    [
     "{p:should}\nследует, лучше",
     "Litter {p:should} {b:be} {o:put} in the bins.\nМусор следует бросать в урны."
    ],
    [
     "{p:may} / {p:might}\nможет быть",
     "The road {p:may} {b:be} {o:closed}.\nДорогу, может быть, закроют."
    ]
   ]
  },
  "tables": [
   {
    "title": "make, see, hear, help в пассиве — с to",
    "head": [
     "Обычно",
     "Пассив"
    ],
    "rows": [
     [
      "They made him {b:wait}.\nЕго заставили ждать.",
      "He was made {g:to wait}.\nЕго заставили ждать."
     ],
     [
      "We saw her {b:leave}.\nМы видели, как она ушла.",
      "She was seen {g:to leave}.\nВидели, как она ушла."
     ],
     [
      "They helped him {b:cross} the road.\nЕму помогли перейти дорогу.",
      "He was helped {g:to cross} the road.\nЕму помогли перейти дорогу."
     ]
    ]
   },
   {
    "title": "see, hear, watch в пассиве: to + V или -ing",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:to} + V\nвсё действие",
      "He was seen {g:to climb} the fence.\nВидели, как он перелез через забор."
     ],
     [
      "V{o:-ing}\nв процессе",
      "He was seen {o:climbing} the fence.\nВидели, как он лез через забор."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "The bins must emptied every day.",
    "good": "The bins must be emptied every day.",
    "why": "После модального нужно *be*."
   },
   {
    "bad": "Glass can be recycle.",
    "good": "Glass can be recycled.",
    "why": "После *be* — всегда *V3*."
   },
   {
    "bad": "He was made clean the walls.",
    "good": "He was made to clean the walls.",
    "why": "В пассиве *make* — с *to*."
   }
  ],
  "remember": "*be* после модального не меняется: must {b:be}, can {b:be} — не is, не are. Дальше — {o:V3}.",
  "note": "Отрицание и вопрос — у модального: The park *can't be* used. *Must* the form *be* signed?",
  "examples": [
   {
    "en": "Plastic bottles can be recycled.",
    "ru": "Пластиковые бутылки можно переработать."
   },
   {
    "en": "The old bridge has to be repaired.",
    "ru": "Старый мост нужно отремонтировать."
   },
   {
    "en": "Bikes should not be left near the entrance.",
    "ru": "Велосипеды не следует оставлять у входа."
   },
   {
    "en": "We were made to wait outside the town hall.",
    "ru": "Нас заставили ждать у здания мэрии."
   },
   {
    "en": "Two boys were seen painting graffiti on the wall.",
    "ru": "Видели, как двое мальчишек рисовали граффити на стене."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "Модальный (*can, must, should, may, have to*) + *be* + *V3*. *be* не меняется. *make / see / hear* в пассиве — с *to*.",
   "items": [
    {
     "q": "Paper and glass can ___ in the green bins.",
     "opts": [
      {
       "t": "be recycled",
       "ok": true,
       "why": "После *can* — *be* + V3: can *be recycled*."
      },
      {
       "t": "recycled",
       "why": "После *can* не хватает *be*: can *be recycled*."
      },
      {
       "t": "be recycle",
       "why": "После *be* нужна 3-я форма: *recycled*."
      },
      {
       "t": "is recycled",
       "why": "После модального *be* не меняется: can *be*, а не can is."
      }
     ],
     "retry": {
      "q": "All the rubbish must ___ before the concert starts.",
      "opts": [
       {
        "t": "be collected",
        "ok": true,
        "why": "После *must* — *be* + V3: must *be collected*."
       },
       {
        "t": "collected",
        "why": "После *must* не хватает *be*: must *be collected*."
       },
       {
        "t": "be collect",
        "why": "После *be* нужна 3-я форма: *collected*."
       },
       {
        "t": "are collected",
        "why": "После модального *be* не меняется: must *be*, а не must are."
       }
      ]
     }
    },
    {
     "q": "Mobile phones should ___ off during the meeting.",
     "opts": [
      {
       "t": "be switched",
       "ok": true,
       "why": "После *should* — *be* + V3: should *be switched* off."
      },
      {
       "t": "switched",
       "why": "После *should* не хватает *be*: should *be switched*."
      },
      {
       "t": "be switch",
       "why": "После *be* нужна 3-я форма: *switched*."
      },
      {
       "t": "been switched",
       "why": "После *should* нужна форма *be*, а не been: should *be switched*."
      }
     ],
     "retry": {
      "q": "This old library may ___ into a community centre.",
      "opts": [
       {
        "t": "be turned",
        "ok": true,
        "why": "После *may* — *be* + V3: may *be turned*."
       },
       {
        "t": "turned",
        "why": "После *may* не хватает *be*: may *be turned*."
       },
       {
        "t": "be turn",
        "why": "После *be* нужна 3-я форма: *turned*."
       },
       {
        "t": "is turned",
        "why": "После модального *be* не меняется: may *be*, а не may is."
       }
      ]
     }
    },
    {
     "q": "The boys were made ___ the graffiti off the wall.",
     "opts": [
      {
       "t": "to clean",
       "ok": true,
       "why": "*make* в пассиве — с *to*: were made *to clean*."
      },
      {
       "t": "clean",
       "why": "Это пассив (*were made*), а в пассиве *to* нужен: *to clean*."
      },
      {
       "t": "cleaned",
       "why": "После *were made* — *to* + V: *to clean*."
      },
      {
       "t": "be cleaned",
       "why": "Мальчики сами чистят стену — нужно *to clean*, а не пассив."
      }
     ],
     "retry": {
      "q": "Ann was heard ___ that she would help at the animal shelter.",
      "opts": [
       {
        "t": "to say",
        "ok": true,
        "why": "*hear* в пассиве — с *to*: was heard *to say*."
       },
       {
        "t": "say",
        "why": "Это пассив (*was heard*), а в пассиве *to* нужен: *to say*."
       },
       {
        "t": "said",
        "why": "После *was heard* — *to* + V: *to say*."
       },
       {
        "t": "be said",
        "why": "Анна сама это говорит — нужно *to say*, а не пассив."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши пассив",
   "hint": "Модальный + *be* + V3. Для *make, see, hear, help* в пассиве — *to* + V; после *see, hear* можно и *-ing*.",
   "items": [
    {
     "q": "Rubbish bins have to ___ (empty) twice a week.",
     "answers": [
      "be emptied"
     ],
     "why": "*have to* + *be* + V3: have to *be emptied*.",
     "wrong": [
      {
       "a": [
        "emptied"
       ],
       "why": "После *have to* не хватает *be*: have to *be emptied*."
      },
      {
       "a": [
        "be empty",
        "be emptyed"
       ],
       "why": "3-я форма от *empty* — *emptied* (y → ied)."
      },
      {
       "a": [
        "are emptied"
       ],
       "why": "После *have to* — *be*, а не are: have to *be emptied*."
      }
     ],
     "other": "Нужно *be* + 3-я форма глагола.",
     "retry": {
      "q": "The broken swings must ___ (repair) before the playground opens.",
      "answers": [
       "be repaired"
      ],
      "why": "*must* + *be* + V3: must *be repaired*.",
      "wrong": [
       {
        "a": [
         "repaired"
        ],
        "why": "После *must* не хватает *be*: must *be repaired*."
       },
       {
        "a": [
         "be repair"
        ],
        "why": "После *be* нужна 3-я форма: *repaired*."
       },
       {
        "a": [
         "are repaired"
        ],
        "why": "После *must* — *be*, а не are: must *be repaired*."
       }
      ],
      "other": "Нужно *be* + 3-я форма глагола."
     }
    },
    {
     "q": "The old tower can't ___ (visit) at the moment — it isn't safe.",
     "answers": [
      "be visited"
     ],
     "why": "*can't* + *be* + V3: can't *be visited*.",
     "wrong": [
      {
       "a": [
        "visited"
       ],
       "why": "После *can't* не хватает *be*: can't *be visited*."
      },
      {
       "a": [
        "be visit"
       ],
       "why": "После *be* нужна 3-я форма: *visited*."
      },
      {
       "a": [
        "is visited"
       ],
       "why": "После *can't* — *be*, а не is: can't *be visited*."
      }
     ],
     "other": "Нужно *be* + 3-я форма глагола.",
     "retry": {
      "q": "This form should ___ (sign) by your parents.",
      "answers": [
       "be signed"
      ],
      "why": "*should* + *be* + V3: should *be signed*.",
      "wrong": [
       {
        "a": [
         "signed"
        ],
        "why": "После *should* не хватает *be*: should *be signed*."
       },
       {
        "a": [
         "be sign"
        ],
        "why": "После *be* нужна 3-я форма: *signed*."
       },
       {
        "a": [
         "is signed"
        ],
        "why": "После *should* — *be*, а не is: should *be signed*."
       }
      ],
      "other": "Нужно *be* + 3-я форма глагола."
     }
    },
    {
     "q": "The thief was seen ___ (run) out of the post office.",
     "answers": [
      "to run",
      "running"
     ],
     "why": "*see* в пассиве: was seen *to run* (всё действие) или was seen *running* (в процессе).",
     "wrong": [
      {
       "a": [
        "run"
       ],
       "why": "Это пассив (*was seen*), а в пассиве нужен *to*: *to run* (или *running*)."
      },
      {
       "a": [
        "ran"
       ],
       "why": "После *was seen* — *to run* или *running*, прошедшее время уже в *was*."
      }
     ],
     "other": "После was seen — to + V или V-ing.",
     "retry": {
      "q": "I was made ___ (apologise) to our neighbours.",
      "answers": [
       "to apologise",
       "to apologize"
      ],
      "why": "*make* в пассиве — с *to*: was made *to apologise*.",
      "wrong": [
       {
        "a": [
         "apologise",
         "apologize"
        ],
        "why": "Это пассив (*was made*), а в пассиве нужен *to*: *to apologise*."
       },
       {
        "a": [
         "apologising",
         "apologizing"
        ],
        "why": "После *was made* — только *to* + V: *to apologise*."
       },
       {
        "a": [
         "apologised",
         "apologized"
        ],
        "why": "После *was made* — *to* + V: *to apologise*."
       }
      ],
      "other": "После was made — to + V."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Сам делает или с ним делают?",
   "hint": "Если подлежащее делает действие само — модальный + V. Если действие совершают над ним — модальный + *be* + V3.",
   "items": [
    {
     "cols": [
      "+ V (делает сам)",
      "+ be + V3 (с ним делают)"
     ],
     "cards": [
      {
       "t": "Volunteers must ___ (wear) gloves.",
       "c": 0,
       "why": "Волонтёры сами надевают перчатки: must *wear*."
      },
      {
       "t": "Gloves must ___ (wear) at all times.",
       "c": 1,
       "why": "Перчатки надевают — с ними делают: must *be worn*."
      },
      {
       "t": "You should ___ (lock) your bike.",
       "c": 0,
       "why": "Ты сам запираешь велосипед: should *lock*."
      },
      {
       "t": "Bikes should ___ (lock) to the rack.",
       "c": 1,
       "why": "Велосипеды запирают — с ними делают: should *be locked*."
      },
      {
       "t": "The council has to ___ (fix) the road.",
       "c": 0,
       "why": "Совет сам ремонтирует дорогу: has to *fix*."
      },
      {
       "t": "The road has to ___ (fix) soon.",
       "c": 1,
       "why": "Дорогу ремонтируют — с ней делают: has to *be fixed*."
      }
     ],
     "why": "Кто делает сам — модальный + V. Что делают с предметом — модальный + be + V3.",
     "retry": {
      "cols": [
       "+ V (делает сам)",
       "+ be + V3 (с ним делают)"
      ],
      "cards": [
       {
        "t": "We can ___ (plant) trees in the park.",
        "c": 0,
        "why": "Мы сами сажаем деревья: can *plant*."
       },
       {
        "t": "Trees can ___ (plant) in spring.",
        "c": 1,
        "why": "Деревья сажают — с ними делают: can *be planted*."
       },
       {
        "t": "Dog owners must ___ (clean) up after their pets.",
        "c": 0,
        "why": "Хозяева собак сами убирают: must *clean* up."
       },
       {
        "t": "The streets must ___ (clean) every morning.",
        "c": 1,
        "why": "Улицы убирают — с ними делают: must *be cleaned*."
       },
       {
        "t": "You may ___ (leave) your coat here.",
        "c": 0,
        "why": "Ты сам оставляешь пальто: may *leave*."
       },
       {
        "t": "Coats may ___ (leave) in the cloakroom.",
        "c": 1,
        "why": "Пальто оставляют — с ними делают: may *be left*."
       }
      ],
      "why": "Кто делает сам — модальный + V. Что делают с предметом — модальный + be + V3."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Субботник в парке",
   "hint": "Модальный + *be* + V3. *make* в пассиве — с *to*.",
   "items": [
    {
     "names": [
      "Kate",
      "Ben"
     ],
     "scene": "Кейт и Бен — волонтёры. Они готовят уборку в городском парке.",
     "lines": [
      {
       "who": 0,
       "t": "So, Ben, what has to be done on Saturday?"
      },
      {
       "who": 1,
       "t": "First, all the litter ___.",
       "opts": [
        {
         "t": "has to be picked up",
         "ok": true,
         "why": "*has to* + *be* + V3: has to *be picked up*."
        },
        {
         "t": "has to picked up",
         "why": "После *has to* не хватает *be*: has to *be picked up*."
        },
        {
         "t": "has to be pick up",
         "why": "После *be* нужна 3-я форма: *picked up*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And the benches?"
      },
      {
       "who": 1,
       "t": "They look really old. They should ___ too.",
       "opts": [
        {
         "t": "be painted",
         "ok": true,
         "why": "*should* + *be* + V3: should *be painted*."
        },
        {
         "t": "painted",
         "why": "После *should* не хватает *be*: should *be painted*."
        },
        {
         "t": "are painted",
         "why": "После *should* — *be*, а не are: should *be painted*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Last year we ___ until seven in the evening!",
       "opts": [
        {
         "t": "were made to work",
         "ok": true,
         "why": "*make* в пассиве — с *to*: were made *to work*."
        },
        {
         "t": "were made work",
         "why": "Это пассив (*were made*), а в пассиве нужен *to*: *to work*."
        },
        {
         "t": "were made working",
         "why": "После *were made* — только *to* + V: *to work*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Don't worry, this year everything can ___ by three o'clock.",
       "opts": [
        {
         "t": "be finished",
         "ok": true,
         "why": "*can* + *be* + V3: can *be finished*."
        },
        {
         "t": "finished",
         "why": "После *can* не хватает *be*: can *be finished*."
        },
        {
         "t": "be finish",
         "why": "После *be* нужна 3-я форма: *finished*."
        }
       ]
      }
     ],
     "why": "Модальный + be + V3: has to be picked up, should be painted, can be finished. make в пассиве — were made to work.",
     "retry": {
      "names": [
       "Mia",
       "Jack"
      ],
      "scene": "Миа и Джек готовят благотворительную ярмарку в общественном центре.",
      "lines": [
       {
        "who": 0,
        "t": "Jack, the posters for the charity fair must ___ today.",
        "opts": [
         {
          "t": "be printed",
          "ok": true,
          "why": "*must* + *be* + V3: must *be printed*."
         },
         {
          "t": "printed",
          "why": "После *must* не хватает *be*: must *be printed*."
         },
         {
          "t": "be print",
          "why": "После *be* нужна 3-я форма: *printed*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK. Where should they ___?",
        "opts": [
         {
          "t": "be put up",
          "ok": true,
          "why": "*should* + *be* + V3: should they *be put up*? (put – put – put)"
         },
         {
          "t": "put up",
          "why": "Плакаты не вешают сами себя — нужен пассив: should they *be put up*?"
         },
         {
          "t": "be putted up",
          "why": "У *put* все три формы одинаковые: put – put – *put*."
         }
        ]
       },
       {
        "who": 0,
        "t": "In the shops on the high street. And the cakes have to ___ by Friday.",
        "opts": [
         {
          "t": "be baked",
          "ok": true,
          "why": "*have to* + *be* + V3: have to *be baked*."
         },
         {
          "t": "baked",
          "why": "После *have to* не хватает *be*: have to *be baked*."
         },
         {
          "t": "are baked",
          "why": "После *have to* — *be*, а не are: have to *be baked*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Fine. But who will look after the money? Last year Tom ___ some of it into his pocket!",
        "opts": [
         {
          "t": "was seen putting",
          "ok": true,
          "why": "*see* в пассиве — с *-ing* (или *to* + V): was seen *putting*."
         },
         {
          "t": "was seen put",
          "why": "В пассиве после *was seen* — *putting* или *to put*, но не просто *put*."
         },
         {
          "t": "seen putting",
          "why": "Не хватает *was*: Tom *was seen* putting."
         }
        ]
       },
       {
        "who": 0,
        "t": "Then this year the money will be looked after by a teacher!"
       }
      ],
      "why": "Модальный + be + V3: must be printed, should be put up, have to be baked. see в пассиве — was seen putting / to put."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перестрой в пассив",
   "hint": "Возьми то, с чем делают действие, в начало. Модальный остаётся, добавь *be* + V3. *made / saw + кто + V* → *was made / was seen + to V*.",
   "items": [
    {
     "src": "You must wear a helmet on the cycle path.",
     "task": "Перестрой в пассив. Начни: A helmet…",
     "answers": [
      "A helmet must be worn on the cycle path."
     ],
     "why": "*must* + *be* + V3: A helmet *must be worn* (wear – wore – worn).",
     "wrong": [
      {
       "a": [
        "A helmet must be wore on the cycle path.",
        "A helmet must be weared on the cycle path."
       ],
       "why": "Нужна 3-я форма: wear – wore – *worn*."
      },
      {
       "a": [
        "A helmet must worn on the cycle path."
       ],
       "why": "После *must* не хватает *be*: must *be worn*."
      },
      {
       "a": [
        "A helmet is must be worn on the cycle path."
       ],
       "why": "*is* перед *must* не нужен: A helmet *must be worn*."
      }
     ],
     "other": "Схема: A helmet + must + be + V3 + on the cycle path.",
     "retry": {
      "src": "You should keep dogs on a lead in the park.",
      "task": "Перестрой в пассив. Начни: Dogs…",
      "answers": [
       "Dogs should be kept on a lead in the park."
      ],
      "why": "*should* + *be* + V3: Dogs *should be kept* (keep – kept – kept).",
      "wrong": [
       {
        "a": [
         "Dogs should be keeped on a lead in the park."
        ],
        "why": "*keep* — неправильный глагол: keep – kept – *kept*."
       },
       {
        "a": [
         "Dogs should kept on a lead in the park."
        ],
        "why": "После *should* не хватает *be*: should *be kept*."
       },
       {
        "a": [
         "Dogs are should be kept on a lead in the park."
        ],
        "why": "*are* перед *should* не нужен: Dogs *should be kept*."
       }
      ],
      "other": "Схема: Dogs + should + be + V3 + on a lead in the park."
     }
    },
    {
     "src": "People can recycle these cans.",
     "task": "Перестрой в пассив (кто делает — не называй). Начни: These cans…",
     "answers": [
      "These cans can be recycled."
     ],
     "why": "*can* + *be* + V3: These cans *can be recycled*. *by people* не пишем — это и так понятно.",
     "wrong": [
      {
       "a": [
        "These cans can recycled."
       ],
       "why": "После *can* не хватает *be*: can *be recycled*."
      },
      {
       "a": [
        "These cans can be recycled by people."
       ],
       "why": "*by people* лишнее: «люди» — это и так понятно."
      },
      {
       "a": [
        "These cans are can be recycled."
       ],
       "why": "*are* перед *can* не нужен: These cans *can be recycled*."
      }
     ],
     "other": "Схема: These cans + can + be + V3.",
     "retry": {
      "src": "They made the boys pay for the broken window.",
      "task": "Перестрой в пассив. Начни: The boys…",
      "answers": [
       "The boys were made to pay for the broken window."
      ],
      "why": "*make* в пассиве — с *to*: The boys *were made to pay*.",
      "wrong": [
       {
        "a": [
         "The boys were made pay for the broken window."
        ],
        "why": "В пассиве *to* нужен: were made *to pay*."
       },
       {
        "a": [
         "The boys was made to pay for the broken window."
        ],
        "why": "*the boys* — их много: *were*, а не was."
       },
       {
        "a": [
         "The boys were made paying for the broken window."
        ],
        "why": "После *were made* — только *to* + V: *to pay*."
       }
      ],
      "other": "Схема: The boys + were made + to + V."
     }
    },
    {
     "src": "Someone saw the man climb over the fence.",
     "task": "Перестрой в пассив (кто делает — не называй). Начни: The man…",
     "answers": [
      "The man was seen to climb over the fence.",
      "The man was seen climbing over the fence."
     ],
     "why": "*see* в пассиве — с *to*: The man *was seen to climb* (или *was seen climbing*).",
     "wrong": [
      {
       "a": [
        "The man was seen climb over the fence."
       ],
       "why": "В пассиве *to* нужен: was seen *to climb* (или *climbing*)."
      },
      {
       "a": [
        "The man was seen to climb over the fence by someone."
       ],
       "why": "*by someone* лишнее: кто именно — неизвестно, поэтому его опускаем."
      }
     ],
     "other": "Схема: The man + was seen + to climb / climbing.",
     "retry": {
      "src": "Someone heard the girl call for help.",
      "task": "Перестрой в пассив (кто делает — не называй). Начни: The girl…",
      "answers": [
       "The girl was heard to call for help.",
       "The girl was heard calling for help."
      ],
      "why": "*hear* в пассиве — с *to*: The girl *was heard to call* (или *was heard calling*).",
      "wrong": [
       {
        "a": [
         "The girl was heard call for help."
        ],
        "why": "В пассиве *to* нужен: was heard *to call* (или *calling*)."
       },
       {
        "a": [
         "The girl was heard to call for help by someone."
        ],
        "why": "*by someone* лишнее: кто именно — неизвестно, поэтому его опускаем."
       }
      ],
      "other": "Схема: The girl + was heard + to call / calling."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После модального — *be* + V3. Если *be* нет или форма другая — это ошибка.",
   "items": [
    {
     "q": "Какое начало НЕ подходит к «… repaired by Monday»?",
     "cards": [
      {
       "t": "The road must",
       "ok": true,
       "why": "После *must* не хватает *be*: The road must *be* repaired. Поэтому лишнее."
      },
      {
       "t": "The road must be",
       "why": "*must be* + V3 — верно: must be repaired."
      },
      {
       "t": "The road has to be",
       "why": "*has to be* + V3 — верно: has to be repaired."
      },
      {
       "t": "The road should be",
       "why": "*should be* + V3 — верно: should be repaired."
      },
      {
       "t": "The road can't be",
       "why": "*can't be* + V3 — верно: can't be repaired."
      }
     ],
     "why": "Пассив с модальным: модальный + be + V3. Без be — ошибка.",
     "retry": {
      "q": "Какое начало НЕ подходит к «… cleaned every day»?",
      "cards": [
       {
        "t": "The square should",
        "ok": true,
        "why": "После *should* не хватает *be*: The square should *be* cleaned. Поэтому лишнее."
       },
       {
        "t": "The square should be",
        "why": "*should be* + V3 — верно: should be cleaned."
       },
       {
        "t": "The square must be",
        "why": "*must be* + V3 — верно: must be cleaned."
       },
       {
        "t": "The square has to be",
        "why": "*has to be* + V3 — верно: has to be cleaned."
       },
       {
        "t": "The square may be",
        "why": "*may be* + V3 — верно: may be cleaned."
       }
      ],
      "why": "Пассив с модальным: модальный + be + V3. Без be — ошибка."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь три вещи: есть ли *be* после модального, стоит ли после *be* 3-я форма, есть ли *to* после *was made / was seen*.",
   "items": [
    {
     "s": "Old batteries must be throw in a special box.",
     "bad": 4,
     "fix": [
      "thrown"
     ],
     "why": "После *be* — 3-я форма: throw – threw – *thrown*.",
     "wrong": [
      {
       "a": [
        "threw"
       ],
       "why": "*threw* — 2-я форма. После *be* нужна 3-я: *thrown*."
      },
      {
       "a": [
        "throwed"
       ],
       "why": "*throw* — неправильный глагол: throw – threw – *thrown*."
      }
     ],
     "pick": {
      "2": "*must* на месте. Ошибка в форме глагола после *be*."
     },
     "retry": {
      "s": "The tickets have to be buy online.",
      "bad": 5,
      "fix": [
       "bought"
      ],
      "why": "После *be* — 3-я форма: buy – bought – *bought*.",
      "wrong": [
       {
        "a": [
         "buyed"
        ],
        "why": "*buy* — неправильный глагол: buy – bought – *bought*."
       }
      ],
      "pick": {
       "2": "*have to* на месте. Ошибка в форме глагола после *be*."
      }
     }
    },
    {
     "s": "This poster can't is changed now.",
     "bad": 3,
     "fix": [
      "be"
     ],
     "why": "После модального *be* не меняется: can't *be* changed.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "После *can't* — только *be*: can't *be* changed."
      }
     ],
     "pick": {
      "4": "*changed* — 3-я форма, верно. Ошибка в слове перед ней."
     },
     "retry": {
      "s": "The bins should are emptied every evening.",
      "bad": 3,
      "fix": [
       "be"
      ],
      "why": "После модального *be* не меняется: should *be* emptied.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "После *should* — только *be*: should *be* emptied."
       }
      ],
      "pick": {
       "4": "*emptied* — 3-я форма, верно. Ошибка в слове перед ней."
      }
     }
    },
    {
     "s": "We were made stay after the lesson.",
     "bad": 3,
     "fix": [
      "to stay"
     ],
     "why": "*make* в пассиве — с *to*: were made *to stay*.",
     "wrong": [
      {
       "a": [
        "staying"
       ],
       "why": "После *were made* — только *to* + V: *to stay*."
      },
      {
       "a": [
        "stayed"
       ],
       "why": "После *were made* — *to* + V: *to stay*."
      }
     ],
     "retry": {
      "s": "She was seen leave the station at ten.",
      "bad": 3,
      "fix": [
       "to leave",
       "leaving"
      ],
      "why": "*see* в пассиве — *to leave* или *leaving*.",
      "wrong": [
       {
        "a": [
         "left"
        ],
        "why": "После *was seen* — *to leave* или *leaving*: прошедшее время уже в *was*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Правила парка",
   "hint": "После *be* всегда 3-я форма (V3) — не 1-я и не 2-я. У неправильных глаголов 3-я форма своя: write – wrote – *written*.",
   "items": [
    {
     "task": "Нажми на все глаголы с неправильной формой.",
     "text": "Dogs must be kept on a lead. Litter should be put in the bins. Flowers must not be pick. Bikes can be leave by the gate. All visitors are asked to respect the park.",
     "ok": [
      18,
      22
     ],
     "notes": {
      "3": "*be kept* — верно: keep – kept – kept.",
      "10": "*be put* — верно: put – put – put.",
      "29": "*are asked* — верно: ask – asked."
     },
     "why": "Ошибки: *be pick* → *be picked*, *be leave* → *be left*. После be — всегда V3.",
     "retry": {
      "task": "Нажми на все глаголы с неправильной формой.",
      "text": "Swimming is not allowed in the lake. Food must not be gave to the ducks. Rubbish has to be took home. Fires can only be lit in this area.",
      "ok": [
       11,
       19
      ],
      "notes": {
       "3": "*is allowed* — верно: allow – allowed.",
       "25": "*be lit* — верно: light – lit – lit."
      },
      "why": "Ошибки: *be gave* → *be given*, *be took* → *be taken*. После be — 3-я форма, а не 2-я."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Модальный + *be* + V3. *was made / was seen / was heard / was helped* + *to* V; после *seen, heard* можно и *-ing*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "The windows must be cleaned.",
       "ok": true,
       "why": "Да: *must* + *be* + V3.",
       "brief": "must be cleaned — верно."
      },
      {
       "s": "This form has to filled in.",
       "ok": false,
       "why": "Не хватает *be*: has to *be filled* in.",
       "brief": "Правильно: has to be filled."
      },
      {
       "s": "He was made to wait outside.",
       "ok": true,
       "why": "Да: *make* в пассиве — с *to*.",
       "brief": "was made to wait — верно."
      },
      {
       "s": "They were heard shouting in the street.",
       "ok": true,
       "why": "Да: после *were heard* можно *-ing*.",
       "brief": "were heard shouting — верно."
      },
      {
       "s": "The old lady was helped cross the road.",
       "ok": false,
       "why": "*help* в пассиве — с *to*: was helped *to cross*.",
       "brief": "Правильно: was helped to cross."
      }
     ],
     "why": "Модальный + be + V3; make / help / see / hear в пассиве — с to.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Glass bottles can be recycled.",
        "ok": true,
        "why": "Да: *can* + *be* + V3.",
        "brief": "can be recycled — верно."
       },
       {
        "s": "The park should be close at night.",
        "ok": false,
        "why": "После *be* — 3-я форма: should be *closed*.",
        "brief": "Правильно: be closed."
       },
       {
        "s": "She was seen to enter the bank.",
        "ok": true,
        "why": "Да: *see* в пассиве — с *to*.",
        "brief": "was seen to enter — верно."
       },
       {
        "s": "We were made clean the classroom.",
        "ok": false,
        "why": "*make* в пассиве — с *to*: were made *to clean*.",
        "brief": "Правильно: were made to clean."
       },
       {
        "s": "Cars may be parked behind the library.",
        "ok": true,
        "why": "Да: *may* + *be* + V3.",
        "brief": "may be parked — верно."
       }
      ],
      "why": "Модальный + be + V3; make / see в пассиве — с to."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Модальный + *be* + V3. *was made* + *to* V.",
   "items": [
    {
     "ru": "Мусор нужно отвезти на переработку.",
     "words": [
      "The",
      "rubbish",
      "has",
      "to",
      "be",
      "taken",
      "for",
      "recycling"
     ],
     "extra": [
      "took"
     ],
     "answer": "The rubbish has to be taken for recycling.",
     "why": "*has to* + *be* + V3: has to *be taken*.",
     "extraWhy": {
      "took": "После *be* — 3-я форма: *taken*, а не *took*."
     },
     "wrong": [
      {
       "a": "The rubbish has to taken be for recycling.",
       "why": "Порядок: *be* перед V3 — has to *be taken*."
      }
     ],
     "retry": {
      "ru": "Эти стены нельзя красить.",
      "words": [
       "These",
       "walls",
       "must",
       "not",
       "be",
       "painted"
      ],
      "extra": [
       "are"
      ],
      "answer": "These walls must not be painted.",
      "why": "*must not* + *be* + V3: must not *be painted*.",
      "extraWhy": {
       "are": "После *must not* — *be*, а не *are*."
      },
      "wrong": [
       {
        "a": "These walls must be not painted.",
        "why": "*not* ставим сразу после модального: must *not* be painted."
       }
      ]
     }
    },
    {
     "ru": "Нас заставили ждать у входа.",
     "words": [
      "We",
      "were",
      "made",
      "to",
      "wait",
      "at",
      "the",
      "entrance"
     ],
     "extra": [
      "waiting"
     ],
     "answer": "We were made to wait at the entrance.",
     "why": "*make* в пассиве — с *to*: were made *to wait*.",
     "extraWhy": {
      "waiting": "После *were made* — только *to* + V: *to wait*."
     },
     "wrong": [
      {
       "a": "We were made wait to at the entrance.",
       "why": "*to* стоит перед глаголом: *to wait*."
      }
     ],
     "retry": {
      "ru": "Мальчика заставили извиниться перед соседями.",
      "words": [
       "The",
       "boy",
       "was",
       "made",
       "to",
       "apologise",
       "to",
       "the",
       "neighbours"
      ],
      "extra": [
       "apologising"
      ],
      "answer": "The boy was made to apologise to the neighbours.",
      "why": "*make* в пассиве — с *to*: was made *to apologise*.",
      "extraWhy": {
       "apologising": "После *was made* — только *to* + V: *to apologise*."
      },
      "wrong": [
       {
        "a": "The boy made was to apologise to the neighbours.",
        "why": "Пассив: *was made*, а не made was."
       }
      ]
     }
    }
   ]
  }
 ]
};
