/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-indefinite-pronouns-more",
 "grade": 10,
 "group": "10+",
 "module": "Module 5 · Holidays",
 "topic": "Indefinite pronouns (some-/any-/no-/every-)",
 "title": "Anyone can do it; Everybody is here",
 "memo": {
  "rule": "*any-* без not в обычном утверждении значит «{b:любой}, неважно кто / что / где»: {b:Anyone} can take part. А после слов на some- / any- / no- / every- глагол всегда *как после he*: Everybody {o:is} here.",
  "table": {
   "head": [
    "",
    "Значение",
    "Пример"
   ],
   "rows": [
    [
     "{b:any}one\n{b:any}body",
     "кто угодно, любой",
     "{b:Anyone} can take part.\nУчаствовать может любой."
    ],
    [
     "{b:any}thing",
     "что угодно",
     "Take {b:anything} you like.\nБери что хочешь."
    ],
    [
     "{b:any}where",
     "где угодно, куда угодно",
     "Sit {b:anywhere} you like.\nСадись куда хочешь."
    ]
   ]
  },
  "tables": [
   {
    "title": "some- или any- в утверждении?",
    "head": [
     "{p:some-} — кто-то один",
     "{b:any-} — любой, неважно кто"
    ],
    "rows": [
     [
      "{p:Somebody} left a bag here.\nКто-то оставил здесь сумку.",
      "{b:Anybody} can use the pool.\nБассейном может пользоваться любой."
     ],
     [
      "Let's eat {p:somewhere} near the beach.\nДавай поедим где-нибудь у пляжа.",
      "We can eat {b:anywhere}. I don't mind.\nМожем поесть где угодно. Мне всё равно."
     ]
    ]
   },
   {
    "title": "Глагол — как после he / she / it",
    "head": [
     "Слово",
     "Глагол",
     "Пример"
    ],
    "rows": [
     [
      "everybody\n(все)",
      "{o:is, was, has}",
      "Everybody {o:is} on the bus.\nВсе в автобусе."
     ],
     [
      "nobody\n(никто)",
      "{o:knows, likes}",
      "Nobody {o:knows} the way.\nНикто не знает дорогу."
     ],
     [
      "everything\n(всё)",
      "{o:is, was, looks}",
      "Everything {o:was} great.\nВсё было отлично."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Everybody are ready for the trip.",
    "good": "Everybody is ready for the trip.",
    "why": "По-русски «все готовы», но everybody — как he: *is*."
   },
   {
    "bad": "Nobody know the answer.",
    "good": "Nobody knows the answer.",
    "why": "nobody — как he: *knows* с -s."
   },
   {
    "bad": "Everyone have a ticket.",
    "good": "Everyone has a ticket.",
    "why": "everyone — как he: *has*."
   }
  ],
  "remember": "-body, -one, -thing → глагол как после *he*: Everybody {o:is}, Nobody {o:knows}, Everything {o:was}. Даже если по-русски «все» — это много людей!",
  "note": "any- в значении «любой» часто стоит с can: Anyone can do it. — Это может сделать любой.",
  "examples": [
   {
    "en": "Anyone can learn to swim.",
    "ru": "Научиться плавать может любой."
   },
   {
    "en": "Everybody was tired after the long flight.",
    "ru": "После долгого перелёта все устали."
   },
   {
    "en": "You can take anything from the fruit bowl.",
    "ru": "Из вазы с фруктами можно брать что угодно."
   },
   {
    "en": "Nobody in our group speaks Spanish.",
    "ru": "Никто в нашей группе не говорит по-испански."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужное слово",
   "hint": "После everybody, nobody, something… — глагол как после he. any- без not = «любой, неважно кто / что».",
   "items": [
    {
     "q": "Everybody ___ excited about the school trip.",
     "opts": [
      {
       "t": "is",
       "ok": true,
       "why": "*Everybody* — как he: *is*."
      },
      {
       "t": "are",
       "why": "По-русски «все взволнованы», но everybody — как he: *is*."
      },
      {
       "t": "be",
       "why": "Нужна форма глагола: Everybody *is*."
      }
     ],
     "retry": {
      "q": "Nobody in my family ___ how to ski.",
      "opts": [
       {
        "t": "knows",
        "ok": true,
        "why": "*Nobody* — как he: *knows* с -s."
       },
       {
        "t": "know",
        "why": "nobody — как he: нужно *knows* с -s."
       },
       {
        "t": "doesn't know",
        "why": "В nobody «не» уже есть. Два «не» нельзя: Nobody *knows*."
       }
      ]
     }
    },
    {
     "q": "The museum is free. ___ can go in.",
     "opts": [
      {
       "t": "Anyone",
       "ok": true,
       "why": "Зайти может *любой*, неважно кто → *Anyone*."
      },
      {
       "t": "Someone",
       "why": "Someone — «кто-то один». А музей бесплатный для всех → Anyone."
      },
      {
       "t": "No one",
       "why": "No one — «никто». Но музей бесплатный, зайти может любой → Anyone."
      }
     ],
     "retry": {
      "q": "This ticket is good for all buses. You can use it on ___ bus in the city.",
      "opts": [
       {
        "t": "any",
        "ok": true,
        "why": "Билет подходит для *любого* автобуса → *any* bus."
       },
       {
        "t": "some",
        "why": "some bus — «какой-то один автобус». А билет годится для любого → any."
       },
       {
        "t": "no",
        "why": "no bus — «ни на одном». Но билет годится для всех автобусов → any."
       }
      ]
     }
    },
    {
     "q": "Everything in this shop ___ really cheap!",
     "opts": [
      {
       "t": "is",
       "ok": true,
       "why": "*Everything* — как it: *is*."
      },
      {
       "t": "are",
       "why": "everything — «всё» как одно целое, как it: *is*, не are."
      }
     ],
     "retry": {
      "q": "Somebody ___ left the gate open!",
      "opts": [
       {
        "t": "has",
        "ok": true,
        "why": "*Somebody* — как he: *has*."
       },
       {
        "t": "have",
        "why": "somebody — как he: нужно *has*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово",
   "say": "В скобках — подсказка.",
   "hint": "«Любой, кто угодно, где угодно» — any-. После -body, -one, -thing глагол как после he: has, is, knows.",
   "items": [
    {
     "q": "It's an easy game. ___ can play it! (кто угодно)",
     "answers": [
      "Anyone",
      "Anybody"
     ],
     "why": "«Кто угодно, любой» без not → *Anyone* (или Anybody).",
     "wrong": [
      {
       "a": [
        "Someone",
        "Somebody"
       ],
       "why": "someone — «кто-то один». А по подсказке «кто угодно» → Anyone."
      },
      {
       "a": [
        "Everyone",
        "Everybody"
       ],
       "why": "everyone — «все». А по подсказке «кто угодно, любой» → Anyone."
      },
      {
       "a": [
        "Nobody",
        "No one"
       ],
       "why": "nobody — «никто». А по подсказке «кто угодно» → Anyone."
      }
     ],
     "other": "«Кто угодно» — any- + -one / -body.",
     "retry": {
      "q": "The seats aren't numbered, so sit ___ you like. (где угодно)",
      "answers": [
       "anywhere"
      ],
      "why": "«Где угодно» → *anywhere*.",
      "wrong": [
       {
        "a": [
         "somewhere"
        ],
        "why": "somewhere — «где-то, в каком-то одном месте». А по подсказке «где угодно» → anywhere."
       },
       {
        "a": [
         "everywhere"
        ],
        "why": "everywhere — «везде». Сесть можно на любое место, но на одно → anywhere."
       }
      ],
      "other": "«Где угодно» — any- + -where."
     }
    },
    {
     "q": "Everyone in our class ___ a pen friend. (have)",
     "answers": [
      "has",
      "has got"
     ],
     "why": "*Everyone* — как he: *has*.",
     "wrong": [
      {
       "a": [
        "have",
        "have got"
       ],
       "why": "По-русски «у всех есть», но everyone — как he: *has*."
      }
     ],
     "other": "После everyone — как после he.",
     "retry": {
      "q": "Nothing ___ more fun than a day at the beach! (be)",
      "answers": [
       "is"
      ],
      "why": "*Nothing* — как it: *is*.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "nothing — как it: *is*."
       },
       {
        "a": [
         "isn't"
        ],
        "why": "В nothing «не» уже есть. Два «не» нельзя: Nothing *is*."
       }
      ],
      "other": "После nothing — как после it."
     }
    },
    {
     "q": "Look! Somebody ___ to talk to you. (want)",
     "answers": [
      "wants"
     ],
     "why": "*Somebody* — как he: *wants* с -s.",
     "wrong": [
      {
       "a": [
        "want"
       ],
       "why": "somebody — как he: нужно *wants* с -s."
      }
     ],
     "other": "После somebody — как после he: глагол с -s.",
     "retry": {
      "q": "Everybody ___ Gran's apple pie. (love)",
      "answers": [
       "loves"
      ],
      "why": "*Everybody* — как he: *loves* с -s.",
      "wrong": [
       {
        "a": [
         "love"
        ],
        "why": "По-русски «все любят», но everybody — как he: *loves*."
       }
      ],
      "other": "После everybody — как после he: глагол с -s."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Первый день в лагере",
   "hint": "any- без not = «любой, неважно кто / где». После everybody, nobody, everything — is, has, knows (как после he).",
   "items": [
    {
     "names": [
      "Lily",
      "Mr Reed"
     ],
     "scene": "Первый день в летнем лагере. Лили задаёт вопросы вожатому мистеру Риду.",
     "lines": [
      {
       "who": 0,
       "t": "Mr Reed, can I swim in the lake?"
      },
      {
       "who": 1,
       "t": "Yes, ___ can swim here, but only with a teacher.",
       "opts": [
        {
         "t": "anyone",
         "ok": true,
         "why": "Плавать может *любой* (с учителем) → *anyone*."
        },
        {
         "t": "someone",
         "why": "someone — «кто-то один». А разрешено любому → anyone."
        },
        {
         "t": "no one",
         "why": "no one — «никто». Но он говорит Yes → anyone."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! And where can I sit at dinner?"
      },
      {
       "who": 1,
       "t": "You can sit ___ you like.",
       "opts": [
        {
         "t": "anywhere",
         "ok": true,
         "why": "«Где хочешь, где угодно» → *anywhere*."
        },
        {
         "t": "somewhere",
         "why": "somewhere — «где-то, в одном месте». А здесь «где угодно» → anywhere."
        },
        {
         "t": "nowhere",
         "why": "nowhere — «нигде». Но сесть можно → anywhere."
        }
       ]
      },
      {
       "who": 0,
       "t": "___ everybody here already?",
       "opts": [
        {
         "t": "Is",
         "ok": true,
         "why": "*everybody* — как he: *Is* everybody here?"
        },
        {
         "t": "Are",
         "why": "По-русски «все уже здесь?», но everybody — как he: *Is*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Almost. Everyone ___ by six, and dinner is at seven.",
       "opts": [
        {
         "t": "arrives",
         "ok": true,
         "why": "*Everyone* — как he: *arrives* с -s."
        },
        {
         "t": "arrive",
         "why": "everyone — как he: нужно *arrives* с -s."
        }
       ]
      }
     ],
     "why": "anyone, anywhere — «любой, где угодно». Is everybody, everyone arrives — глагол как после he.",
     "retry": {
      "names": [
       "Tom",
       "Guide"
      ],
      "scene": "Том на экскурсии в старинном замке.",
      "lines": [
       {
        "who": 1,
        "t": "Welcome to the castle! ___ can take photos here. It's free.",
        "opts": [
         {
          "t": "Anyone",
          "ok": true,
          "why": "Фотографировать может *любой* → *Anyone*."
         },
         {
          "t": "Someone",
          "why": "Someone — «кто-то один». А разрешено всем → Anyone."
         },
         {
          "t": "Nobody",
          "why": "Nobody — «никто». Но экскурсовод говорит, что можно → Anyone."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! Can I touch the old swords?"
       },
       {
        "who": 1,
        "t": "Sorry, nobody ___ allowed to touch them.",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "*nobody* — как he: *is* allowed."
         },
         {
          "t": "are",
          "why": "nobody — как he: нужно *is*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. Is there a gift shop?"
       },
       {
        "who": 1,
        "t": "Yes, and everything there ___ really cheap!",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "*everything* — как it: *is*."
         },
         {
          "t": "are",
          "why": "everything — как it: нужно *is*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! I'll buy ___ for my sister.",
        "opts": [
         {
          "t": "something",
          "ok": true,
          "why": "Купить *что-то одно* (подарок) → *something*."
         },
         {
          "t": "anything",
          "why": "anything без not — «что угодно». Странно: «куплю сестре что угодно». Нужно something."
         }
        ]
       }
      ],
      "why": "Anyone can — «любой может». nobody is, everything is — как после he / it. I'll buy something — что-то одно."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "is / are или has / have?",
   "say": "Разложи предложения: какой глагол нужен в пропуске?",
   "hint": "everybody, nobody, something… — как he: is, has. Много людей или вещей (my friends, the shops) — are, have.",
   "items": [
    {
     "cols": [
      "is",
      "are"
     ],
     "why": "Слова на every- / no- / some- — как he: is. Обычное множественное число — are.",
     "cards": [
      {
       "t": "Everybody ___ on the bus.",
       "c": 0,
       "why": "everybody — как he: *is*."
      },
      {
       "t": "My friends ___ on the bus.",
       "c": 1,
       "why": "my friends — они: *are*."
      },
      {
       "t": "Nothing ___ open on Sunday morning.",
       "c": 0,
       "why": "nothing — как it: *is*."
      },
      {
       "t": "The shops ___ closed today.",
       "c": 1,
       "why": "the shops — они: *are*."
      },
      {
       "t": "Someone ___ at the door.",
       "c": 0,
       "why": "someone — как he: *is*."
      },
      {
       "t": "Tom and Ann ___ late again.",
       "c": 1,
       "why": "Tom and Ann — они: *are*."
      }
     ],
     "retry": {
      "cols": [
       "has",
       "have"
      ],
      "why": "Слова на every- / no- / some- — как he: has. Обычное множественное число — have.",
      "cards": [
       {
        "t": "Everyone ___ a ticket.",
        "c": 0,
        "why": "everyone — как he: *has*."
       },
       {
        "t": "All the students ___ tickets.",
        "c": 1,
        "why": "the students — они: *have*."
       },
       {
        "t": "Nobody ___ a map.",
        "c": 0,
        "why": "nobody — как he: *has*."
       },
       {
        "t": "We ___ a map of the city.",
        "c": 1,
        "why": "we — *have*."
       },
       {
        "t": "Something ___ happened!",
        "c": 0,
        "why": "something — как it: *has*."
       },
       {
        "t": "My parents ___ booked a hotel.",
        "c": 1,
        "why": "my parents — они: *have*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение целиком, начиная с данного слова.",
   "hint": "После everybody, nobody — глагол как после he: is, has, knows. С nobody not не нужен.",
   "items": [
    {
     "src": "All the people are on the beach.",
     "task": "Начни с *Everybody*.",
     "answers": [
      "Everybody is on the beach."
     ],
     "why": "Everybody — как he: *is*.",
     "wrong": [
      {
       "a": [
        "Everybody are on the beach."
       ],
       "why": "everybody — как he: *is*, не are."
      }
     ],
     "other": "Everybody + is + on the beach.",
     "retry": {
      "src": "All the tourists know the rules.",
      "task": "Начни с *Everybody*.",
      "answers": [
       "Everybody knows the rules."
      ],
      "why": "Everybody — как he: *knows* с -s.",
      "wrong": [
       {
        "a": [
         "Everybody know the rules."
        ],
        "why": "everybody — как he: *knows* с -s."
       }
      ],
      "other": "Everybody + knows + the rules."
     }
    },
    {
     "src": "The people in our group don't speak Spanish.",
     "task": "Начни с *Nobody in our group*.",
     "answers": [
      "Nobody in our group speaks Spanish."
     ],
     "why": "Nobody — как he: *speaks* с -s. И not не нужен: «не» уже в nobody.",
     "wrong": [
      {
       "a": [
        "Nobody in our group speak Spanish."
       ],
       "why": "nobody — как he: *speaks* с -s."
      },
      {
       "a": [
        "Nobody in our group doesn't speak Spanish.",
        "Nobody in our group don't speak Spanish."
       ],
       "why": "Два «не» нельзя: Nobody … *speaks* Spanish."
      }
     ],
     "other": "Nobody in our group + speaks + Spanish.",
     "retry": {
      "src": "The tourists don't know the way.",
      "task": "Начни с *Nobody*.",
      "answers": [
       "Nobody knows the way."
      ],
      "why": "Nobody — как he: *knows* с -s. not не нужен.",
      "wrong": [
       {
        "a": [
         "Nobody know the way."
        ],
        "why": "nobody — как he: *knows* с -s."
       },
       {
        "a": [
         "Nobody doesn't know the way.",
         "Nobody don't know the way."
        ],
        "why": "Два «не» нельзя: Nobody *knows* the way."
       }
      ],
      "other": "Nobody + knows + the way."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Чей это глагол?",
   "hint": "Глагол после everybody, nobody, something стоит с -s, как после he.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые идут после слов на every- / no- / some-.",
     "text": "Everybody loves our summer camp. Nobody gets bored here. Something exciting happens every day, and the teachers organise great games.",
     "ok": [
      1,
      6,
      11
     ],
     "notes": {
      "17": "*organise* относится к the teachers (они) — поэтому без -s.",
      "0": "Это само слово на every-. Нажми на глагол после него."
     },
     "why": "loves, gets, happens — после Everybody, Nobody, Something глагол с -s, как после he. organise — после the teachers.",
     "retry": {
      "task": "Нажми на все глаголы, которые идут после слов на every- / no- / some-.",
      "text": "Everyone in my family likes travelling. Nobody wants to stay at home in summer. My parents choose the place, and everything always goes well!",
      "ok": [
       4,
       7,
       22
      ],
      "notes": {
       "16": "*choose* относится к my parents (они) — поэтому без -s.",
       "6": "Это само слово на no-. Нажми на глагол после него."
      },
      "why": "likes, wants, goes — после Everyone, Nobody, everything глагол с -s, как после he. choose — после my parents."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини предложение с переводом.",
   "hint": "some- — кто-то один, any- без not — любой, no- — никто, every- — все.",
   "items": [
    {
     "pairs": [
      {
       "l": "Anyone can come.",
       "r": "Прийти может любой.",
       "why": "any- без not — «любой»."
      },
      {
       "l": "Someone can come.",
       "r": "Кто-то (один) может прийти.",
       "why": "some- — «кто-то один»."
      },
      {
       "l": "No one can come.",
       "r": "Никто не может прийти.",
       "why": "no- — «никто»."
      },
      {
       "l": "Everyone can come.",
       "r": "Прийти могут все.",
       "why": "every- — «все»."
      },
      {
       "l": "Take anything.",
       "r": "Бери что угодно.",
       "why": "any- без not — «что угодно»."
      },
      {
       "l": "Take something.",
       "r": "Возьми что-нибудь.",
       "why": "some- — «что-то, что-нибудь одно»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Ask anybody.",
        "r": "Спроси любого.",
        "why": "any- без not — «любой»."
       },
       {
        "l": "Ask somebody.",
        "r": "Спроси кого-нибудь.",
        "why": "some- — «кто-то один»."
       },
       {
        "l": "Everybody knows.",
        "r": "Все знают.",
        "why": "every- — «все» (а глагол как после he: knows)."
       },
       {
        "l": "Nobody knows.",
        "r": "Никто не знает.",
        "why": "no- — «никто», глагол без not."
       },
       {
        "l": "Sit anywhere.",
        "r": "Садись куда хочешь.",
        "why": "any- без not — «где угодно, куда хочешь»."
       },
       {
        "l": "Sit somewhere.",
        "r": "Сядь куда-нибудь.",
        "why": "some- — «куда-то, в одно место»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "После everybody, nobody, somebody, everything — глагол как после he / it.",
   "items": [
    {
     "s": "Everybody in my class are going on the trip.",
     "bad": 4,
     "fix": [
      "is"
     ],
     "why": "*Everybody* — как he: *is* going.",
     "wrong": [
      {
       "a": [
        "were"
       ],
       "why": "everybody — как he: *is* (в прошлом — was)."
      }
     ],
     "pick": {
      "0": "Everybody — верно. Ошибка в глаголе после него.",
      "5": "going — верно: is going."
     },
     "retry": {
      "s": "Nobody at the hotel speak Russian.",
      "bad": 4,
      "fix": [
       "speaks"
      ],
      "why": "*Nobody* — как he: *speaks* с -s.",
      "pick": {
       "0": "Nobody — верно. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "Somebody have taken my seat!",
     "bad": 1,
     "fix": [
      "has"
     ],
     "why": "*Somebody* — как he: *has* taken.",
     "pick": {
      "0": "Somebody — верно. Ошибка в глаголе после него.",
      "2": "taken — верно: take — took — taken."
     },
     "retry": {
      "s": "Everything look different in the dark.",
      "bad": 1,
      "fix": [
       "looks"
      ],
      "why": "*Everything* — как it: *looks* с -s.",
      "pick": {
       "0": "Everything — верно. Ошибка в глаголе после него.",
       "2": "different — верно."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или ошибка?",
   "hint": "any- без not — «любой». После every- / some- / no- + -body, -one, -thing глагол как после he.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "Anyone can join our club.",
       "ok": true,
       "why": "*Anyone can* — «любой может». Верно.",
       "brief": "Anyone can — верно."
      },
      {
       "s": "Everybody were happy with the hotel.",
       "ok": false,
       "why": "everybody — как he: *was* happy.",
       "brief": "Нужно: Everybody was."
      },
      {
       "s": "Something smells nice in the kitchen.",
       "ok": true,
       "why": "*Something smells* — как it, с -s. Верно.",
       "brief": "Something smells — верно."
      },
      {
       "s": "Nobody have a map.",
       "ok": false,
       "why": "nobody — как he: Nobody *has* a map.",
       "brief": "Нужно: Nobody has."
      },
      {
       "s": "You can sit anywhere you like.",
       "ok": true,
       "why": "*anywhere* — «где угодно». Верно.",
       "brief": "anywhere — верно."
      }
     ],
     "why": "any- без not = «любой». Everybody was, Nobody has, Something smells — как после he / it.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Anybody can use the hotel pool.",
        "ok": true,
        "why": "*Anybody can* — «любой может». Верно.",
        "brief": "Anybody can — верно."
       },
       {
        "s": "Everything are ready for the party.",
        "ok": false,
        "why": "everything — как it: *is* ready.",
        "brief": "Нужно: Everything is."
       },
       {
        "s": "Nobody knows the answer.",
        "ok": true,
        "why": "*Nobody knows* — с -s. Верно.",
        "brief": "Nobody knows — верно."
       },
       {
        "s": "Someone are waiting for you outside.",
        "ok": false,
        "why": "someone — как he: *is* waiting.",
        "brief": "Нужно: Someone is."
       },
       {
        "s": "Take anything you want from the fridge.",
        "ok": true,
        "why": "*anything* — «что угодно». Верно.",
        "brief": "anything — верно."
       }
      ],
      "why": "any- без not = «любой». Everything is, Someone is, Nobody knows — как после he / it."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После everybody, nobody, everything глагол как после he: is, has, knows.",
   "items": [
    {
     "q": "В четырёх предложениях всё верно, в одном — ошибка. Найди его.",
     "cards": [
      {
       "t": "Everybody is here.",
       "why": "Верно: everybody — как he: *is*."
      },
      {
       "t": "Nobody likes rainy days.",
       "why": "Верно: nobody — как he: *likes*."
      },
      {
       "t": "Something is wrong.",
       "why": "Верно: something — как it: *is*."
      },
      {
       "t": "Everyone have got a ticket.",
       "ok": true,
       "why": "Ошибка: everyone — как he: Everyone *has* got a ticket."
      },
      {
       "t": "Anyone can do it.",
       "why": "Верно: anyone — «любой»: любой может это сделать."
      }
     ],
     "why": "Everyone has got, Everybody is, Nobody likes — глагол как после he.",
     "retry": {
      "q": "В четырёх предложениях всё верно, в одном — ошибка. Найди его.",
      "cards": [
       {
        "t": "Everything was perfect.",
        "why": "Верно: everything — как it: *was*."
       },
       {
        "t": "Somebody is calling you.",
        "why": "Верно: somebody — как he: *is*."
       },
       {
        "t": "Nobody want to go home.",
        "ok": true,
        "why": "Ошибка: nobody — как he: Nobody *wants* to go home."
       },
       {
        "t": "Anybody can swim here.",
        "why": "Верно: anybody — «любой»: здесь может плавать любой."
       },
       {
        "t": "Everyone loves ice cream.",
        "why": "Верно: everyone — как he: *loves*."
       }
      ],
      "why": "Nobody wants, Everyone loves, Somebody is — глагол как после he."
     }
    }
   ]
  }
 ]
};
