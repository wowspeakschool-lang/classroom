/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-indefinite-pronouns",
 "grade": 9,
 "group": "10+",
 "module": "Module 8 · Challenges",
 "topic": "Indefinite pronouns (some-/any-/no-/every-)",
 "title": "somebody, anything, nowhere; hardly any",
 "video": "10+/10+/13+/Quantifiers extended + travel/27.07 Quantifiers extended + travel.mp4",
 "memo": {
  "rule": "Слова на {o:-body / -one}, {o:-thing}, {o:-where} — это «кто-то», «что-то», «где-то». В предложении *одно* «нет»: {r:not} … {b:any-} или {r:no-} с глаголом без not. {p:hardly any} — «почти нет».",
  "table": {
   "head": [
    "Конец",
    "О чём",
    "Слова"
   ],
   "rows": [
    [
     "{o:-body}\n{o:-one}",
     "*люди*\nкто-то, никто",
     "somebody, someone\nanybody, anyone\nnobody, no one"
    ],
    [
     "{o:-thing}",
     "*вещи*\nчто-то, ничего",
     "something\nanything\nnothing"
    ],
    [
     "{o:‑where}",
     "*места*\nгде-то, нигде",
     "somewhere\nanywhere\nnowhere"
    ]
   ]
  },
  "tables": [
   {
    "title": "«Никого» — два способа",
    "head": [
     "",
     "Пример",
     "Глагол"
    ],
    "rows": [
     [
      "{r:not} + {b:any-}",
      "I {r:didn't} see {b:anybody}.\nЯ никого не видел.",
      "с not"
     ],
     [
      "{r:no-}",
      "I saw {r:nobody}.\nЯ никого не видел.",
      "{g:без not}"
     ]
    ]
   },
   {
    "title": "hardly any — почти нет",
    "head": [
     "",
     "Пример",
     "По-русски"
    ],
    "rows": [
     [
      "{p:hardly any}",
      "There's {p:hardly any} water left.\nВоды почти не осталось.",
      "почти нет"
     ],
     [
      "{p:hardly anyone}",
      "{p:Hardly anyone} came.\nПочти никто не пришёл.",
      "почти никто"
     ],
     [
      "{p:hardly anything}",
      "I know {p:hardly anything} about it.\nЯ почти ничего об этом не знаю.",
      "почти ничего"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I didn't see nobody.",
    "good": "I didn't see anybody. / I saw nobody.",
    "why": "Два «нет» нельзя: not + any- или no-."
   },
   {
    "bad": "Nobody didn't come.",
    "good": "Nobody came.",
    "why": "*nobody* уже «никто» — not не нужно."
   },
   {
    "bad": "There's hardly no water.",
    "good": "There's hardly any water.",
    "why": "После *hardly* — any."
   }
  ],
  "remember": "Одно «нет» на предложение: {r:didn't} see {b:anybody} = saw {r:nobody}. После {p:hardly} — {b:any}.",
  "note": "Напоминание: some- — обычно в утверждениях (I saw somebody), any- — в вопросах и с not.",
  "examples": [
   {
    "en": "Somebody left a map in our tent.",
    "ru": "Кто-то оставил карту в нашей палатке."
   },
   {
    "en": "We were lost, and there was nobody to help us.",
    "ru": "Мы заблудились, и помочь нам было некому."
   },
   {
    "en": "I can't find my compass anywhere.",
    "ru": "Я нигде не могу найти свой компас."
   },
   {
    "en": "There is hardly any food left.",
    "ru": "Еды почти не осталось."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Кто, что или где?",
   "hint": "Смотри на конец слова: *-body / -one* — люди, *-thing* — вещи, *-where* — места.",
   "items": [
    {
     "q": "I can't find my compass ___.",
     "opts": [
      {
       "t": "anywhere",
       "ok": true,
       "why": "Ищем *место* — «нигде»: *anywhere* (-where — места)."
      },
      {
       "t": "anything",
       "why": "*anything* — «что-нибудь», это о вещах. А здесь «нигде» — место: *anywhere*."
      },
      {
       "t": "anybody",
       "why": "*anybody* — «кто-нибудь», это о людях. А здесь «нигде» — место: *anywhere*."
      }
     ],
     "retry": {
      "q": "There's ___ at the door. Can you open it?",
      "opts": [
       {
        "t": "somebody",
        "ok": true,
        "why": "Дверь открывают *человеку* — «кто-то»: *somebody* (-body — люди)."
       },
       {
        "t": "something",
        "why": "*something* — «что-то», это о вещах. А у двери стоит человек: *somebody*."
       },
       {
        "t": "somewhere",
        "why": "*somewhere* — «где-то», это о месте. А у двери стоит человек: *somebody*."
       }
      ]
     }
    },
    {
     "q": "We were lost in the forest, and we had ___ to eat.",
     "opts": [
      {
       "t": "nothing",
       "ok": true,
       "why": "Есть было *нечего* — это о вещах: *nothing* (-thing — вещи)."
      },
      {
       "t": "nobody",
       "why": "*nobody* — «никто», это о людях. А есть было нечего — *nothing*."
      },
      {
       "t": "nowhere",
       "why": "*nowhere* — «нигде», это о месте. А есть было нечего — *nothing*."
      }
     ],
     "retry": {
      "q": "We shouted for help, but ___ heard us.",
      "opts": [
       {
        "t": "nobody",
        "ok": true,
        "why": "Услышать может *человек* — «никто»: *nobody* (-body — люди)."
       },
       {
        "t": "nothing",
        "why": "*nothing* — «ничего», это о вещах. А услышать нас мог только человек: *nobody*."
       },
       {
        "t": "nowhere",
        "why": "*nowhere* — «нигде», это о месте. А услышать нас мог только человек: *nobody*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Люди, вещи, места",
   "hint": "Смотри на конец слова: *-body / -one* — люди, *-thing* — вещи, *-where* — места.",
   "items": [
    {
     "cols": [
      "Люди",
      "Вещи",
      "Места"
     ],
     "cards": [
      {
       "t": "nobody",
       "c": 0,
       "why": "*-body* — люди: «никто»."
      },
      {
       "t": "anything",
       "c": 1,
       "why": "*-thing* — вещи: «что-нибудь»."
      },
      {
       "t": "somewhere",
       "c": 2,
       "why": "*-where* — места: «где-то»."
      },
      {
       "t": "someone",
       "c": 0,
       "why": "*-one* — люди: «кто-то»."
      },
      {
       "t": "nothing",
       "c": 1,
       "why": "*-thing* — вещи: «ничего»."
      },
      {
       "t": "anywhere",
       "c": 2,
       "why": "*-where* — места: «где-нибудь»."
      }
     ],
     "why": "-body / -one — люди, -thing — вещи, -where — места.",
     "retry": {
      "cols": [
       "Люди",
       "Вещи",
       "Места"
      ],
      "cards": [
       {
        "t": "anybody",
        "c": 0,
        "why": "*-body* — люди: «кто-нибудь»."
       },
       {
        "t": "something",
        "c": 1,
        "why": "*-thing* — вещи: «что-то»."
       },
       {
        "t": "nowhere",
        "c": 2,
        "why": "*-where* — места: «нигде»."
       },
       {
        "t": "no one",
        "c": 0,
        "why": "*no one* — люди: «никто»."
       },
       {
        "t": "nothing",
        "c": 1,
        "why": "*-thing* — вещи: «ничего»."
       },
       {
        "t": "somewhere",
        "c": 2,
        "why": "*-where* — места: «где-то»."
       }
      ],
      "why": "-body / -one — люди, -thing — вещи, -where — места."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "В английском одно «нет» на предложение: *not* + any- (didn't see anybody) или *no-* с глаголом без not (saw nobody).",
   "items": [
    {
     "src": "I didn't see anybody in the forest.",
     "task": "Скажи то же с nobody: I saw …",
     "answers": [
      "I saw nobody in the forest.",
      "I saw no one in the forest."
     ],
     "why": "*didn't see anybody* = *saw nobody*: глагол без not, «никто» — nobody.",
     "wrong": [
      {
       "a": [
        "I didn't see nobody in the forest."
       ],
       "why": "Два «нет» (didn't и nobody) нельзя. С nobody глагол без not: *I saw nobody*."
      },
      {
       "a": [
        "I saw anybody in the forest."
       ],
       "why": "Без not остаётся *nobody*: I saw *nobody*."
      }
     ],
     "other": "I saw + nobody + in the forest.",
     "retry": {
      "src": "We didn't find anything in the cave.",
      "task": "Скажи то же с nothing: We found …",
      "answers": [
       "We found nothing in the cave."
      ],
      "why": "*didn't find anything* = *found nothing*: глагол без not, «ничего» — nothing.",
      "wrong": [
       {
        "a": [
         "We didn't find nothing in the cave."
        ],
        "why": "Два «нет» (didn't и nothing) нельзя. С nothing глагол без not: *We found nothing*."
       },
       {
        "a": [
         "We found anything in the cave."
        ],
        "why": "Без not остаётся *nothing*: We found *nothing*."
       }
      ],
      "other": "We found + nothing + in the cave."
     }
    },
    {
     "src": "There was nobody in the tent.",
     "task": "Скажи то же с not: There wasn't …",
     "answers": [
      "There wasn't anybody in the tent.",
      "There wasn't anyone in the tent.",
      "There was not anybody in the tent.",
      "There was not anyone in the tent."
     ],
     "why": "*was nobody* = *wasn't anybody*: с not берём any-.",
     "wrong": [
      {
       "a": [
        "There wasn't nobody in the tent.",
        "There wasn't no one in the tent."
       ],
       "why": "Два «нет» (wasn't и nobody) нельзя. С not — *anybody*."
      },
      {
       "a": [
        "There wasn't somebody in the tent."
       ],
       "why": "С not говорим *anybody*, а не somebody."
      }
     ],
     "other": "There wasn't + anybody + in the tent.",
     "retry": {
      "src": "We went nowhere at the weekend.",
      "task": "Скажи то же с not: We didn't go …",
      "answers": [
       "We didn't go anywhere at the weekend.",
       "We did not go anywhere at the weekend."
      ],
      "why": "*went nowhere* = *didn't go anywhere*: с not берём any-.",
      "wrong": [
       {
        "a": [
         "We didn't go nowhere at the weekend."
        ],
        "why": "Два «нет» (didn't и nowhere) нельзя. С not — *anywhere*."
       },
       {
        "a": [
         "We didn't go somewhere at the weekend."
        ],
        "why": "С not говорим *anywhere*, а не somewhere."
       }
      ],
      "other": "We didn't go + anywhere + at the weekend."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Заблудились",
   "hint": "В английском одно «нет» на предложение: *not* + any- (didn't see anybody) или *no-* с глаголом без not (saw nobody). *hardly* уже значит «почти не». После него — *any*, *anyone*, *anything*, а не no-.",
   "items": [
    {
     "names": [
      "Ben",
      "Amy"
     ],
     "scene": "Бен и Эми пошли в поход и сбились с тропы. Темнеет.",
     "lines": [
      {
       "who": 0,
       "t": "I can't see the path ___!",
       "opts": [
        {
         "t": "anywhere",
         "ok": true,
         "why": "В предложении уже есть *can't* — второе «нет» не нужно: *anywhere*."
        },
        {
         "t": "nowhere",
         "why": "*can't* + *nowhere* — два «нет», так нельзя. С not — *anywhere*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Let's eat something first. Have we got any food?"
      },
      {
       "who": 0,
       "t": "We've got ___ — just one apple.",
       "opts": [
        {
         "t": "hardly anything",
         "ok": true,
         "why": "«Почти ничего» — *hardly anything*."
        },
        {
         "t": "hardly nothing",
         "why": "После *hardly* — any-: *hardly anything*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And my phone has ___ battery left.",
       "opts": [
        {
         "t": "hardly any",
         "ok": true,
         "why": "«Почти не осталось» — *hardly any*."
        },
        {
         "t": "hardly no",
         "why": "После *hardly* — *any*: hardly any battery."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wait! I can hear ___. Hello! We're here!",
       "opts": [
        {
         "t": "somebody",
         "ok": true,
         "why": "Бен кричит «Hello!» — значит, слышит *человека*: *somebody*."
        },
        {
         "t": "somewhere",
         "why": "*somewhere* — «где-то», это место. А слышно человека: *somebody*."
        }
       ]
      }
     ],
     "why": "Одно «нет» на предложение; после *hardly* — any-; -body — люди, -where — места.",
     "retry": {
      "names": [
       "Kate",
       "Mark"
      ],
      "scene": "Кейт и Марк на необитаемом острове — это игра-квест в летнем лагере.",
      "lines": [
       {
        "who": 0,
        "t": "Mark, there's ___ on this island. We're alone!",
        "opts": [
         {
          "t": "nobody",
          "ok": true,
          "why": "В предложении нет not — значит, «никого»: *nobody*."
         },
         {
          "t": "anybody",
          "why": "*anybody* — с not (there isn't anybody). Без not нужно *nobody*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK. Is there any water?"
       },
       {
        "who": 0,
        "t": "There's ___ water in the bottle — only a few drops.",
        "opts": [
         {
          "t": "hardly any",
          "ok": true,
          "why": "«Почти нет» — *hardly any*."
         },
         {
          "t": "hardly no",
          "why": "После *hardly* — *any*: hardly any water."
         }
        ]
       },
       {
        "who": 1,
        "t": "And we didn't bring ___ to make a fire.",
        "opts": [
         {
          "t": "anything",
          "ok": true,
          "why": "Уже есть *didn't* — второе «нет» не нужно: *anything*."
         },
         {
          "t": "nothing",
          "why": "*didn't* + *nothing* — два «нет», так нельзя. С not — *anything*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Look! I can see a boat ___ near the rocks!",
        "opts": [
         {
          "t": "somewhere",
          "ok": true,
          "why": "«Где-то у скал» — место: *somewhere*."
         },
         {
          "t": "somebody",
          "why": "*somebody* — «кто-то», это человек. А здесь «где-то» — *somewhere*."
         }
        ]
       }
      ],
      "why": "Одно «нет» на предложение; после *hardly* — any-; -body — люди, -where — места."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Почти нет",
   "hint": "*hardly* уже значит «почти не». После него — *any*, *anyone*, *anything*, а не no-.",
   "items": [
    {
     "q": "There's ___ (почти нет) water in the bottle.",
     "answers": [
      "hardly any"
     ],
     "why": "«Почти нет» — *hardly any*.",
     "wrong": [
      {
       "a": [
        "hardly no",
        "no any"
       ],
       "why": "После *hardly* — *any*: hardly any water."
      },
      {
       "a": [
        "any"
       ],
       "why": "Здесь «почти»: нужно *hardly any*."
      }
     ],
     "other": "hardly + any.",
     "retry": {
      "q": "We had ___ (почти не было) food on the last day.",
      "answers": [
       "hardly any"
      ],
      "why": "«Почти не было» — *hardly any*.",
      "wrong": [
       {
        "a": [
         "hardly no",
         "no any"
        ],
        "why": "После *hardly* — *any*: hardly any food."
       },
       {
        "a": [
         "any"
        ],
        "why": "Здесь «почти»: нужно *hardly any*."
       }
      ],
      "other": "hardly + any."
     }
    },
    {
     "q": "___ (Почти никто) came to the meeting.",
     "answers": [
      "Hardly anyone",
      "Hardly anybody"
     ],
     "why": "«Почти никто» — *hardly anyone* (или *hardly anybody*).",
     "wrong": [
      {
       "a": [
        "Hardly nobody",
        "Hardly no one"
       ],
       "why": "После *hardly* — any-: *hardly anyone*."
      },
      {
       "a": [
        "Nobody",
        "No one"
       ],
       "why": "*nobody* — «никто». А здесь «почти никто»: *hardly anyone*."
      }
     ],
     "other": "hardly + anyone.",
     "retry": {
      "q": "I know ___ (почти ничего) about first aid.",
      "answers": [
       "hardly anything"
      ],
      "why": "«Почти ничего» — *hardly anything*.",
      "wrong": [
       {
        "a": [
         "hardly nothing"
        ],
        "why": "После *hardly* — any-: *hardly anything*."
       },
       {
        "a": [
         "nothing"
        ],
        "why": "*nothing* — «ничего». А здесь «почти ничего»: *hardly anything*."
       }
      ],
      "other": "hardly + anything."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Пустая деревня",
   "hint": "*nobody*, *nothing*, *nowhere* сами значат «никто, ничего, нигде». А *anybody*, *anything* — «нет» в них даёт not.",
   "items": [
    {
     "task": "Нажми на слова, которые *сами по себе* значат «никто», «ничего» или «нигде».",
     "text": "The village was empty. We knocked on the doors, but nobody answered. There was nothing in the shop. We didn't find anything to eat. We had nowhere to sleep.",
     "ok": [
      10,
      14,
      26
     ],
     "notes": {
      "21": "*anything* само по себе — «что-нибудь». «Ничего» здесь получается из *didn't* + anything."
     },
     "why": "*nobody*, *nothing*, *nowhere* — «никто, ничего, нигде» без not. А в *didn't find anything* «нет» даёт didn't.",
     "retry": {
      "task": "Нажми на слова, которые *сами по себе* значат «никто», «ничего» или «нигде».",
      "text": "The cave was very dark. Nobody had a torch. We didn't hear anybody. There was nothing on the walls. There was nowhere to sit.",
      "ok": [
       5,
       15,
       21
      ],
      "notes": {
       "12": "*anybody* само по себе — «кто-нибудь». «Никого» здесь получается из *didn't* + anybody."
      },
      "why": "*Nobody*, *nothing*, *nowhere* — «никто, ничего, нигде» без not. А в *didn't hear anybody* «нет» даёт didn't."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "В английском одно «нет» на предложение: *not* + any- (didn't see anybody) или *no-* с глаголом без not (saw nobody). *hardly* уже значит «почти не». После него — *any*, *anyone*, *anything*, а не no-.",
   "items": [
    {
     "s": "We didn't meet nobody on the way.",
     "bad": 3,
     "fix": [
      "anybody",
      "anyone"
     ],
     "why": "Два «нет» нельзя. С *didn't* — *anybody*: We didn't meet anybody.",
     "wrong": [
      {
       "a": [
        "somebody",
        "someone"
       ],
       "why": "С not говорим *anybody*, а не somebody."
      }
     ],
     "pick": {
      "1": "Можно сказать и We met nobody, но тогда меняются два слова. Здесь исправь одно — *nobody*."
     },
     "retry": {
      "s": "I can't see nothing in the dark.",
      "bad": 3,
      "fix": [
       "anything"
      ],
      "why": "Два «нет» нельзя. С *can't* — *anything*: I can't see anything.",
      "wrong": [
       {
        "a": [
         "something"
        ],
        "why": "С not говорим *anything*, а не something."
       }
      ],
      "pick": {
       "1": "*can't* оставь: «не могу». Ошибка — второе «нет», *nothing*."
      }
     }
    },
    {
     "s": "There is hardly no time left.",
     "bad": 3,
     "fix": [
      "any"
     ],
     "why": "После *hardly* — *any*: hardly any time.",
     "wrong": [
      {
       "a": [
        "some"
       ],
       "why": "После *hardly* — *any*, а не some."
      }
     ],
     "pick": {
      "2": "*hardly* на месте: «почти». Ошибка — в слове после него."
     },
     "retry": {
      "s": "Hardly nobody knows the way.",
      "bad": 1,
      "fix": [
       "anybody",
       "anyone"
      ],
      "why": "После *hardly* — any-: Hardly *anybody* knows the way.",
      "wrong": [
       {
        "a": [
         "somebody",
         "someone"
        ],
        "why": "После *hardly* — any-: *anybody*."
       }
      ],
      "pick": {
       "0": "*Hardly* на месте: «почти». Ошибка — в слове после него."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Смотри на конец слова: *-body / -one* — люди, *-thing* — вещи, *-where* — места.",
   "items": [
    {
     "q": "Четыре слова — о людях. Какое лишнее?",
     "cards": [
      {
       "t": "anything",
       "ok": true,
       "why": "*anything* — «что-нибудь», это о вещах (-thing). Поэтому лишнее."
      },
      {
       "t": "somebody",
       "why": "-body — о людях."
      },
      {
       "t": "anyone",
       "why": "-one — о людях."
      },
      {
       "t": "nobody",
       "why": "-body — о людях."
      },
      {
       "t": "someone",
       "why": "-one — о людях."
      }
     ],
     "why": "-body / -one — люди, -thing — вещи.",
     "retry": {
      "q": "Четыре слова — о людях. Какое лишнее?",
      "cards": [
       {
        "t": "nowhere",
        "ok": true,
        "why": "*nowhere* — «нигде», это о местах (-where). Поэтому лишнее."
       },
       {
        "t": "anybody",
        "why": "-body — о людях."
       },
       {
        "t": "no one",
        "why": "no one — о людях."
       },
       {
        "t": "somebody",
        "why": "-body — о людях."
       },
       {
        "t": "anyone",
        "why": "-one — о людях."
       }
      ],
      "why": "-body / -one — люди, -where — места."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "С *nobody* / *nothing* глагол без not. Одно слово лишнее.",
   "items": [
    {
     "ru": "Я никого не видел в лагере.",
     "words": [
      "I",
      "saw",
      "nobody",
      "in",
      "the",
      "camp"
     ],
     "extra": [
      "didn't"
     ],
     "answer": "I saw nobody in the camp.",
     "why": "*nobody* уже значит «никого», поэтому глагол без not: *I saw nobody*.",
     "extraWhy": {
      "didn't": "С *nobody* второе «нет» не нужно: I saw nobody."
     },
     "wrong": [],
     "other": "Начни с I saw nobody, потом in the camp.",
     "retry": {
      "ru": "Мы ничего не нашли в пещере.",
      "words": [
       "we",
       "found",
       "nothing",
       "in",
       "the",
       "cave"
      ],
      "extra": [
       "didn't"
      ],
      "answer": "We found nothing in the cave.",
      "why": "*nothing* уже значит «ничего», поэтому глагол без not: *We found nothing*.",
      "extraWhy": {
       "didn't": "С *nothing* второе «нет» не нужно: We found nothing."
      },
      "wrong": [],
      "other": "Начни с We found nothing, потом in the cave."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "В английском одно «нет» на предложение: *not* + any- (didn't see anybody) или *no-* с глаголом без not (saw nobody). *hardly* уже значит «почти не». После него — *any*, *anyone*, *anything*, а не no-.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I didn't tell anybody about the trip.",
       "ok": true,
       "why": "Всё верно: didn't + anybody — одно «нет».",
       "brief": "not + any- — верно."
      },
      {
       "s": "We didn't see nothing.",
       "ok": false,
       "why": "Два «нет» нельзя: We didn't see *anything* или We saw *nothing*.",
       "brief": "Одно «нет»."
      },
      {
       "s": "There's hardly any milk in the fridge.",
       "ok": true,
       "why": "Всё верно: hardly any — «почти нет».",
       "brief": "hardly any — верно."
      },
      {
       "s": "Nobody didn't help us.",
       "ok": false,
       "why": "*Nobody* уже «никто» — глагол без not: Nobody *helped* us.",
       "brief": "nobody + глагол без not."
      },
      {
       "s": "I left my keys somewhere in the park.",
       "ok": true,
       "why": "Всё верно: somewhere — «где-то», место.",
       "brief": "-where — места."
      },
      {
       "s": "Hardly nobody came.",
       "ok": false,
       "why": "После *hardly* — any-: Hardly *anybody* came.",
       "brief": "hardly + any-."
      }
     ],
     "why": "Одно «нет» на предложение; после *hardly* — any-.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "We didn't meet anyone in the mountains.",
        "ok": true,
        "why": "Всё верно: didn't + anyone — одно «нет».",
        "brief": "not + any- — верно."
       },
       {
        "s": "I can't find my map nowhere.",
        "ok": false,
        "why": "Два «нет» нельзя: I can't find my map *anywhere*.",
        "brief": "Одно «нет»."
       },
       {
        "s": "We had hardly any time to rest.",
        "ok": true,
        "why": "Всё верно: hardly any — «почти не было».",
        "brief": "hardly any — верно."
       },
       {
        "s": "Nothing didn't happen.",
        "ok": false,
        "why": "*Nothing* уже «ничего» — глагол без not: Nothing *happened*.",
        "brief": "nothing + глагол без not."
       },
       {
        "s": "Somebody has taken my torch.",
        "ok": true,
        "why": "Всё верно: somebody — «кто-то», человек.",
        "brief": "-body — люди."
       },
       {
        "s": "There was hardly no water.",
        "ok": false,
        "why": "После *hardly* — any: There was hardly *any* water.",
        "brief": "hardly + any."
       }
      ],
      "why": "Одно «нет» на предложение; после *hardly* — any-."
     }
    }
   ]
  }
 ]
};
