/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-present-continuous",
 "grade": 6,
 "group": "10+",
 "module": "Module 5 · Feasts",
 "topic": "Present Continuous",
 "title": "Present Continuous: I'm cooking, she's making",
 "memo": {
  "rule": "Present Continuous — «делает сейчас, в процессе». Строим так: {b:am / is / are} + глагол с {o:-ing}. В разговоре am / is / are сокращаем: I'm, she's, they're.",
  "table": {
   "head": [
    "",
    "Полная форма",
    "Краткая форма"
   ],
   "rows": [
    [
     "I",
     "I {b:am} cook{o:ing}.\nЯ готовлю.",
     "I{b:'m} cooking."
    ],
    [
     "he / she / it",
     "She {b:is} bak{o:ing} a cake.\nОна печёт торт.",
     "She{b:'s} baking a cake."
    ],
    [
     "we / you / they",
     "They {b:are} danc{o:ing}.\nОни танцуют.",
     "They{b:'re} dancing."
    ]
   ]
  },
  "tables": [
   {
    "title": "Как пишется -ing",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Обычно\n+ -ing",
      "play → play{o:ing}, wear → wear{o:ing}"
     ],
     [
      "Немая -e\nисчезает",
      "make → mak{o:ing}, dance → danc{o:ing}"
     ],
     [
      "Короткое слово: согласная + гласная + согласная\n→ согласная удваивается",
      "sit → si{o:tting}, swim → swi{o:mming}, wrap → wra{o:pping}"
     ],
     [
      "одна гласная + l\n→ l удваивается",
      "travel → trave{o:lling}"
     ],
     [
      "-ie → -y",
      "lie → l{o:ying}, die → d{o:ying}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Mum cooking dinner.",
    "good": "Mum is cooking dinner.",
    "why": "Без *is* нельзя: am / is / are + -ing."
   },
   {
    "bad": "We are makeing a cake.",
    "good": "We are making a cake.",
    "why": "Немая -e исчезает: *making*."
   },
   {
    "bad": "They're swiming.",
    "good": "They're swimming.",
    "why": "swim — короткое, m удваивается: *swimming*."
   }
  ],
  "remember": "Две части, и обе обязательны: {b:am / is / are} + глагол{o:-ing}.",
  "note": "y на конце не меняется: play → playing. Удвоение только после *одной* гласной: sit → sitting, но eat → eating.",
  "examples": [
   {
    "en": "Mum is decorating the living room.",
    "ru": "Мама украшает гостиную."
   },
   {
    "en": "I'm wrapping presents for my friends.",
    "ru": "Я заворачиваю подарки для друзей."
   },
   {
    "en": "We're making a big cake.",
    "ru": "Мы делаем большой торт."
   },
   {
    "en": "The children are dancing and singing.",
    "ru": "Дети танцуют и поют."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Как пишется -ing?",
   "say": "Разложи глаголы: что происходит, когда добавляем -ing?",
   "hint": "Посмотри на конец слова: немая -e? одна гласная между двумя согласными в коротком слове?",
   "items": [
    {
     "cols": [
      "+ -ing",
      "-e исчезает",
      "согласная удваивается"
     ],
     "why": "Обычно + -ing; немая -e исчезает; в коротком слове на «согласная + гласная + согласная» последняя буква удваивается.",
     "cards": [
      {
       "t": "sing",
       "c": 0,
       "why": "sing → *singing*: просто + -ing (две согласные на конце)."
      },
      {
       "t": "play",
       "c": 0,
       "why": "play → *playing*: y не меняется."
      },
      {
       "t": "eat",
       "c": 0,
       "why": "eat → *eating*: перед t две гласные — не удваиваем."
      },
      {
       "t": "bake",
       "c": 1,
       "why": "bake → *baking*: немая -e исчезает."
      },
      {
       "t": "decorate",
       "c": 1,
       "why": "decorate → *decorating*: немая -e исчезает."
      },
      {
       "t": "dance",
       "c": 1,
       "why": "dance → *dancing*: немая -e исчезает."
      },
      {
       "t": "put",
       "c": 2,
       "why": "put → *putting*: короткое, одна гласная — t удваивается."
      },
      {
       "t": "wrap",
       "c": 2,
       "why": "wrap → *wrapping*: короткое, одна гласная — p удваивается."
      }
     ],
     "retry": {
      "cols": [
       "+ -ing",
       "-e исчезает",
       "согласная удваивается"
      ],
      "why": "Обычно + -ing; немая -e исчезает; в коротком слове на «согласная + гласная + согласная» последняя буква удваивается.",
      "cards": [
       {
        "t": "wear",
        "c": 0,
        "why": "wear → *wearing*: две гласные перед r — просто + -ing."
       },
       {
        "t": "cook",
        "c": 0,
        "why": "cook → *cooking*: две гласные перед k — просто + -ing."
       },
       {
        "t": "watch",
        "c": 0,
        "why": "watch → *watching*: просто + -ing."
       },
       {
        "t": "make",
        "c": 1,
        "why": "make → *making*: немая -e исчезает."
       },
       {
        "t": "prepare",
        "c": 1,
        "why": "prepare → *preparing*: немая -e исчезает."
       },
       {
        "t": "write",
        "c": 1,
        "why": "write → *writing*: немая -e исчезает."
       },
       {
        "t": "get",
        "c": 2,
        "why": "get → *getting*: короткое, одна гласная — t удваивается."
       },
       {
        "t": "run",
        "c": 2,
        "why": "run → *running*: короткое, одна гласная — n удваивается."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "am, is или are?",
   "say": "Впиши am, is или are. Идёт подготовка к празднику.",
   "hint": "I — *am*; he, she, it и «один» — *is*; we, you, they и «много» — *are*.",
   "items": [
    {
     "q": "Grandma ___ baking a chocolate cake.",
     "answers": [
      "is",
      "'s"
     ],
     "why": "Бабушка — *she* → *is*.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "are — для we, you, they. Бабушка одна: *is*."
      },
      {
       "a": [
        "am"
       ],
       "why": "am — только с I. Бабушка — *she*: *is*."
      }
     ],
     "other": "Бабушка — she: is.",
     "retry": {
      "q": "My uncle ___ hanging up the lanterns.",
      "answers": [
       "is",
       "'s"
      ],
      "why": "Дядя — *he* → *is*.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "are — для we, you, they. Дядя один: *is*."
       },
       {
        "a": [
         "am"
        ],
        "why": "am — только с I. Дядя — *he*: *is*."
       }
      ],
      "other": "Дядя — he: is."
     }
    },
    {
     "q": "My cousins ___ blowing up balloons.",
     "answers": [
      "are",
      "'re"
     ],
     "why": "Двоюродных братьев и сестёр несколько — *they* → *are*.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "is — для одного. Их много — *are*."
      },
      {
       "a": [
        "am"
       ],
       "why": "am — только с I. Cousins — *they*: *are*."
      }
     ],
     "other": "Много — they: are.",
     "retry": {
      "q": "Tom and Sally ___ setting the table.",
      "answers": [
       "are",
       "'re"
      ],
      "why": "Том и Салли — *they* → *are*.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "is — для одного. Их двое — *are*."
       },
       {
        "a": [
         "am"
        ],
        "why": "am — только с I. Их двое — *are*."
       }
      ],
      "other": "Двое — they: are."
     }
    },
    {
     "q": "I ___ writing invitations to my party.",
     "answers": [
      "am",
      "'m"
     ],
     "why": "С *I* — только *am*.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "is — для he, she, it. С I — *am*."
      },
      {
       "a": [
        "are"
       ],
       "why": "are — для we, you, they. С I — *am*."
      }
     ],
     "other": "I — am.",
     "retry": {
      "q": "Look! I ___ wearing my new costume.",
      "answers": [
       "am",
       "'m"
      ],
      "why": "С *I* — только *am*.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "is — для he, she, it. С I — *am*."
       },
       {
        "a": [
         "are"
        ],
        "why": "are — для we, you, they. С I — *am*."
       }
      ],
      "other": "I — am."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Глагол и форма с -ing",
   "say": "Соедини глагол с его формой на -ing.",
   "hint": "Немая -e исчезает; короткое слово на «согласная + гласная + согласная» — удвоение; travel → travelling; -ie → -y.",
   "items": [
    {
     "pairs": [
      {
       "l": "lie",
       "r": "lying",
       "why": "-ie → -y: *lying*."
      },
      {
       "l": "swim",
       "r": "swimming",
       "why": "Короткое, одна гласная — m удваивается: *swimming*."
      },
      {
       "l": "travel",
       "r": "travelling",
       "why": "Одна гласная + l — l удваивается: *travelling*."
      },
      {
       "l": "give",
       "r": "giving",
       "why": "Немая -e исчезает: *giving*."
      },
      {
       "l": "wait",
       "r": "waiting",
       "why": "Перед t две гласные — просто + -ing: *waiting*."
      },
      {
       "l": "shop",
       "r": "shopping",
       "why": "Короткое, одна гласная — p удваивается: *shopping*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "die",
        "r": "dying",
        "why": "-ie → -y: *dying*."
       },
       {
        "l": "sit",
        "r": "sitting",
        "why": "Короткое, одна гласная — t удваивается: *sitting*."
       },
       {
        "l": "travel",
        "r": "travelling",
        "why": "Одна гласная + l — l удваивается: *travelling*."
       },
       {
        "l": "have",
        "r": "having",
        "why": "Немая -e исчезает: *having*."
       },
       {
        "l": "enjoy",
        "r": "enjoying",
        "why": "y не меняется: *enjoying*."
       },
       {
        "l": "plan",
        "r": "planning",
        "why": "Короткое, одна гласная — n удваивается: *planning*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи короче",
   "say": "Перепиши предложение, как говорят в разговоре.",
   "hint": "am → *'m*, is → *'s*, are → *'re*. Сокращение пишется слитно с тем, кто делает, через апостроф.",
   "items": [
    {
     "src": "We are decorating the Christmas tree.",
     "task": "Перепиши с краткой формой (I'm, he's, they're…).",
     "answers": [
      "We're decorating the Christmas tree."
     ],
     "why": "*We are* → *We're*.",
     "wrong": [
      {
       "a": [
        "We'are decorating the Christmas tree.",
        "Were decorating the Christmas tree."
       ],
       "why": "Апостроф стоит вместо буквы a: *We're*."
      },
      {
       "a": [
        "We's decorating the Christmas tree."
       ],
       "why": "are сокращается до 're: *We're*."
      }
     ],
     "other": "We are → We're.",
     "retry": {
      "src": "They are making paper lanterns.",
      "task": "Перепиши с краткой формой (I'm, he's, they're…).",
      "answers": [
       "They're making paper lanterns."
      ],
      "why": "*They are* → *They're*.",
      "wrong": [
       {
        "a": [
         "Theyre making paper lanterns.",
         "They'are making paper lanterns."
        ],
        "why": "Апостроф стоит вместо буквы a: *They're*."
       },
       {
        "a": [
         "They's making paper lanterns."
        ],
        "why": "are сокращается до 're: *They're*."
       }
      ],
      "other": "They are → They're."
     }
    },
    {
     "src": "She is wrapping a present.",
     "task": "Перепиши с краткой формой (I'm, he's, they're…).",
     "answers": [
      "She's wrapping a present."
     ],
     "why": "*She is* → *She's*.",
     "wrong": [
      {
       "a": [
        "Shes wrapping a present.",
        "She'is wrapping a present."
       ],
       "why": "Апостроф стоит вместо буквы i: *She's*."
      },
      {
       "a": [
        "She're wrapping a present."
       ],
       "why": "is сокращается до 's: *She's*."
      }
     ],
     "other": "She is → She's.",
     "retry": {
      "src": "He is lying on the sofa.",
      "task": "Перепиши с краткой формой (I'm, he's, they're…).",
      "answers": [
       "He's lying on the sofa."
      ],
      "why": "*He is* → *He's*.",
      "wrong": [
       {
        "a": [
         "Hes lying on the sofa.",
         "He'is lying on the sofa."
        ],
        "why": "Апостроф стоит вместо буквы i: *He's*."
       },
       {
        "a": [
         "He're lying on the sofa."
        ],
        "why": "is сокращается до 's: *He's*."
       }
      ],
      "other": "He is → He's."
     }
    },
    {
     "src": "I am sending invitations.",
     "task": "Перепиши с краткой формой (I'm, he's, they're…).",
     "answers": [
      "I'm sending invitations."
     ],
     "why": "*I am* → *I'm*.",
     "wrong": [
      {
       "a": [
        "Im sending invitations.",
        "I'am sending invitations."
       ],
       "why": "Апостроф стоит вместо буквы a: *I'm*."
      },
      {
       "a": [
        "I's sending invitations."
       ],
       "why": "am сокращается до 'm: *I'm*."
      }
     ],
     "other": "I am → I'm.",
     "retry": {
      "src": "I am buying flowers for Mum.",
      "task": "Перепиши с краткой формой (I'm, he's, they're…).",
      "answers": [
       "I'm buying flowers for Mum."
      ],
      "why": "*I am* → *I'm*.",
      "wrong": [
       {
        "a": [
         "Im buying flowers for Mum.",
         "I'am buying flowers for Mum."
        ],
        "why": "Апостроф стоит вместо буквы a: *I'm*."
       },
       {
        "a": [
         "I's buying flowers for Mum."
        ],
        "why": "am сокращается до 'm: *I'm*."
       }
      ],
      "other": "I am → I'm."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки в -ing",
   "say": "Прочитай и отметь.",
   "hint": "Проверь каждое слово на -ing: не осталась ли немая -e? удвоилась ли согласная в коротком слове?",
   "items": [
    {
     "task": "Нажми на все слова на -ing, написанные *с ошибкой*.",
     "text": "It's New Year's Eve! Dad is cooking and Mum is makeing a salad. My sister is runing around the house. I'm putting the plates on the table. Grandpa is siting by the fire.",
     "ok": [
      10,
      16,
      29
     ],
     "notes": {
      "6": "*cooking* написано верно: две гласные перед k — без удвоения.",
      "21": "*putting* написано верно: put — короткое, t удвоилось.",
      "10": "Немая -e исчезает: *making*.",
      "16": "run — короткое, n удваивается: *running*.",
      "29": "sit — короткое, t удваивается: *sitting*."
     },
     "why": "Ошибки: makeing → making, runing → running, siting → sitting.",
     "retry": {
      "task": "Нажми на все слова на -ing, написанные *с ошибкой*.",
      "text": "It's my birthday! Mum is bakeing a cake and Dad is getting the drinks. My friends are comming up the stairs. I'm wearing my new T-shirt. My brother is shoping for balloons.",
      "ok": [
       5,
       17,
       29
      ],
      "notes": {
       "11": "*getting* написано верно: get — короткое, t удвоилось.",
       "22": "*wearing* написано верно: две гласные перед r — без удвоения.",
       "5": "Немая -e исчезает: *baking*.",
       "17": "come кончается на немую -e: она исчезает, m не удваивается — *coming*.",
       "29": "shop — короткое, p удваивается: *shopping*."
      },
      "why": "Ошибки: bakeing → baking, comming → coming, shoping → shopping."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Звонок на праздник",
   "say": "Выбери вариант в каждой реплике с пропуском.",
   "hint": "am / is / are по тому, кто делает, и правильно написанный глагол с -ing.",
   "items": [
    {
     "names": [
      "Emma",
      "Jack"
     ],
     "scene": "Эмма звонит другу Джеку. У Джека дома готовятся к празднику.",
     "why": "Mum is cooking, Grandma is singing, We're putting, I am writing.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Jack! It's very noisy there!"
      },
      {
       "who": 1,
       "t": "Yes! Mum ___ a big dinner for twelve people.",
       "opts": [
        {
         "t": "is cooking",
         "ok": true,
         "why": "Мама — *she*: *is cooking*."
        },
        {
         "t": "are cooking",
         "why": "are — для we, you, they. Мама одна: *is cooking*."
        },
        {
         "t": "cooking",
         "why": "Без is нельзя: *is cooking*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And my grandma ___ old songs.",
       "opts": [
        {
         "t": "is singing",
         "ok": true,
         "why": "Бабушка — *she*: *is singing* (sing — просто + -ing)."
        },
        {
         "t": "is singging",
         "why": "На конце две согласные (ng) — не удваиваем: *singing*."
        },
        {
         "t": "are singing",
         "why": "are — для we, you, they. Бабушка одна: *is singing*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! And what are you and your dad doing?"
      },
      {
       "who": 1,
       "t": "___ up lights in the garden.",
       "opts": [
        {
         "t": "We're putting",
         "ok": true,
         "why": "Я и папа — *we*: *We're putting* (put — t удваивается)."
        },
        {
         "t": "We're puting",
         "why": "put — короткое, t удваивается: *putting*."
        },
        {
         "t": "We's putting",
         "why": "С *we* — are, кратко *'re*: *We're*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! I ___ a card for your grandma now.",
       "opts": [
        {
         "t": "am writing",
         "ok": true,
         "why": "С *I* — am; write — -e исчезает: *writing*."
        },
        {
         "t": "am writting",
         "why": "t не удваивается: перед t стоит i, а на конце немая -e — *writing*."
        },
        {
         "t": "is writing",
         "why": "С *I* — только *am*."
        }
       ]
      }
     ],
     "retry": {
      "names": [
       "Mia",
       "Leo"
      ],
      "scene": "Мия звонит Лео. У Лео дома готовятся к дню рождения сестры.",
      "why": "Dad is baking, my aunts are getting, I am wrapping, we are planning.",
      "lines": [
       {
        "who": 0,
        "t": "Hi, Leo! What's that smell?"
       },
       {
        "who": 1,
        "t": "Dad ___ a cherry pie for my sister's birthday.",
        "opts": [
         {
          "t": "is baking",
          "ok": true,
          "why": "Папа — *he*: *is baking* (-e исчезает)."
         },
         {
          "t": "is bakeing",
          "why": "Немая -e исчезает: *baking*."
         },
         {
          "t": "are baking",
          "why": "are — для we, you, they. Папа один: *is baking*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And my aunts ___ the room ready.",
        "opts": [
         {
          "t": "are getting",
          "ok": true,
          "why": "Тёти — *they*: *are getting* (t удваивается)."
         },
         {
          "t": "are geting",
          "why": "get — короткое, t удваивается: *getting*."
         },
         {
          "t": "is getting",
          "why": "Тёть несколько — *are getting*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What about you?"
       },
       {
        "who": 1,
        "t": "I ___ her present.",
        "opts": [
         {
          "t": "am wrapping",
          "ok": true,
          "why": "С *I* — am; wrap — p удваивается: *wrapping*."
         },
         {
          "t": "am wraping",
          "why": "wrap — короткое, p удваивается: *wrapping*."
         },
         {
          "t": "is wrapping",
          "why": "С *I* — только *am*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Lovely! My mum and I ___ a surprise for her too.",
        "opts": [
         {
          "t": "are planning",
          "ok": true,
          "why": "Мама и я — *we*: *are planning* (n удваивается)."
         },
         {
          "t": "are planing",
          "why": "plan — короткое, n удваивается: *planning*."
         },
         {
          "t": "am planning",
          "why": "Мама и я — это мы, нужно *are*."
         }
        ]
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "Нажми на слово с ошибкой и напиши, как правильно.",
   "hint": "Проверь две вещи: есть ли am / is / are и правильно ли написан глагол с -ing.",
   "items": [
    {
     "s": "The children are swiming in the pool.",
     "bad": 3,
     "fix": [
      "swimming"
     ],
     "why": "swim — короткое, одна гласная: m удваивается — *swimming*.",
     "wrong": [
      {
       "a": [
        "swimmming",
        "swimeing"
       ],
       "why": "m удваивается один раз, и никакой e: *swimming*."
      }
     ],
     "pick": {
      "2": "*are* — верно: children — они."
     },
     "retry": {
      "s": "My brother is runing to the shop.",
      "bad": 3,
      "fix": [
       "running"
      ],
      "why": "run — короткое, одна гласная: n удваивается — *running*.",
      "wrong": [
       {
        "a": [
         "runneing",
         "runnning"
        ],
        "why": "n удваивается один раз, и никакой e: *running*."
       }
      ],
      "pick": {
       "2": "*is* — верно: brother — он."
      }
     }
    },
    {
     "s": "Look! The guests is arriving now.",
     "bad": 3,
     "fix": [
      "are"
     ],
     "why": "Гостей много — *they*, поэтому *are arriving*.",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "am — только с I. Guests — они: *are*."
      }
     ],
     "pick": {
      "4": "*arriving* — верно: немая -e исчезла."
     },
     "retry": {
      "s": "My parents is dancing in the kitchen.",
      "bad": 2,
      "fix": [
       "are"
      ],
      "why": "Родителей двое — *they*, поэтому *are dancing*.",
      "wrong": [
       {
        "a": [
         "am"
        ],
        "why": "am — только с I. Parents — они: *are*."
       }
      ],
      "pick": {
       "3": "*dancing* — верно: немая -e исчезла."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Одна карточка не подходит. Нажми на неё.",
   "hint": "Сравни, что случилось с концом слова, когда добавили -ing.",
   "items": [
    {
     "q": "В трёх словах последняя согласная удвоилась. В каком — нет?",
     "why": "putting, swimming, travelling — удвоение; making — немая -e исчезла.",
     "cards": [
      {
       "t": "putting",
       "why": "Подходит: put → putting."
      },
      {
       "t": "swimming",
       "why": "Подходит: swim → swimming."
      },
      {
       "t": "making",
       "ok": true,
       "why": "Лишнее: make → making — тут исчезла немая -e, а не удвоение."
      },
      {
       "t": "travelling",
       "why": "Подходит: travel → travelling, l удвоилась."
      }
     ],
     "retry": {
      "q": "В трёх словах исчезла немая -e. В каком — нет?",
      "why": "dancing, giving, writing — -e исчезла; sitting — удвоение.",
      "cards": [
       {
        "t": "dancing",
        "why": "Подходит: dance → dancing."
       },
       {
        "t": "sitting",
        "ok": true,
        "why": "Лишнее: sit → sitting — тут удвоилась t, никакой -e не было."
       },
       {
        "t": "giving",
        "why": "Подходит: give → giving."
       },
       {
        "t": "writing",
        "why": "Подходит: write → writing."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Кто делает + am / is / are + глагол с -ing + остальное.",
   "items": [
    {
     "ru": "Мои друзья надувают воздушные шары.",
     "words": [
      "my",
      "friends",
      "are",
      "blowing",
      "up",
      "balloons"
     ],
     "extra": [
      "is"
     ],
     "answer": "My friends are blowing up balloons.",
     "why": "My friends — они: *are blowing up*.",
     "wrong": [
      {
       "a": "are my friends blowing up balloons",
       "why": "Так получается вопрос. В утверждении сначала кто: My friends are…"
      }
     ],
     "extraWhy": {
      "is": "Друзей много — нужно *are*, а не is."
     },
     "other": "Порядок: My friends + are + blowing up + balloons.",
     "retry": {
      "ru": "Мои сёстры украшают ёлку.",
      "words": [
       "my",
       "sisters",
       "are",
       "decorating",
       "the",
       "tree"
      ],
      "extra": [
       "is"
      ],
      "answer": "My sisters are decorating the tree.",
      "why": "My sisters — они: *are decorating*.",
      "wrong": [
       {
        "a": "are my sisters decorating the tree",
        "why": "Так получается вопрос. В утверждении сначала кто: My sisters are…"
       }
      ],
      "extraWhy": {
       "is": "Сестёр несколько — нужно *are*, а не is."
      },
      "other": "Порядок: My sisters + are + decorating + the tree."
     }
    },
    {
     "ru": "Папа накрывает на стол.",
     "words": [
      "Dad",
      "is",
      "setting",
      "the",
      "table"
     ],
     "extra": [
      "seting"
     ],
     "answer": "Dad is setting the table.",
     "why": "Dad — он: *is setting* (t удваивается).",
     "wrong": [
      {
       "a": "is Dad setting the table",
       "why": "Так получается вопрос. В утверждении сначала кто: Dad is…"
      }
     ],
     "extraWhy": {
      "seting": "set — короткое, t удваивается: *setting*."
     },
     "other": "Порядок: Dad + is + setting + the table.",
     "retry": {
      "ru": "Бабушка сидит в саду.",
      "words": [
       "Grandma",
       "is",
       "sitting",
       "in",
       "the",
       "garden"
      ],
      "extra": [
       "siting"
      ],
      "answer": "Grandma is sitting in the garden.",
      "why": "Grandma — она: *is sitting* (t удваивается).",
      "wrong": [
       {
        "a": "is Grandma sitting in the garden",
        "why": "Так получается вопрос. В утверждении сначала кто: Grandma is…"
       }
      ],
      "extraWhy": {
       "siting": "sit — короткое, t удваивается: *sitting*."
      },
      "other": "Порядок: Grandma + is + sitting + in the garden."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Нажми «Верно» или «Неверно» у каждого предложения.",
   "hint": "am / is / are на месте? Глагол с -ing написан верно?",
   "items": [
    {
     "q": "Правильно ли написано предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "am / is / are + -ing; -e исчезает; удвоение в коротких словах; travel → travelling; lie → lying.",
     "rows": [
      {
       "s": "We're travelling to Grandma's for the holiday.",
       "ok": true,
       "why": "Верно: we're + travelling (l удвоилась).",
       "brief": "travelling."
      },
      {
       "s": "The cat is lieing under the tree.",
       "ok": false,
       "why": "-ie → -y: *The cat is lying under the tree.*",
       "brief": "lying."
      },
      {
       "s": "My aunt is making pancakes.",
       "ok": true,
       "why": "Верно: is + making (-e исчезла).",
       "brief": "making."
      },
      {
       "s": "The boys watching the fireworks.",
       "ok": false,
       "why": "Нет are: *The boys are watching the fireworks.*",
       "brief": "are watching."
      },
      {
       "s": "I'm geting ready for the party.",
       "ok": false,
       "why": "get — t удваивается: *I'm getting ready for the party.*",
       "brief": "getting."
      }
     ],
     "retry": {
      "q": "Правильно ли написано предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "am / is / are + -ing; -e исчезает; удвоение в коротких словах; travel → travelling; lie → lying.",
      "rows": [
       {
        "s": "Dad is lying on the beach.",
        "ok": true,
        "why": "Верно: -ie → -y — lying.",
        "brief": "lying."
       },
       {
        "s": "They're traveling by train.",
        "ok": false,
        "why": "В британском английском l удваивается: *They're travelling by train.*",
        "brief": "travelling."
       },
       {
        "s": "Mum is giveing out the presents.",
        "ok": false,
        "why": "Немая -e исчезает: *Mum is giving out the presents.*",
        "brief": "giving."
       },
       {
        "s": "My grandparents are arriving now.",
        "ok": true,
        "why": "Верно: are + arriving (-e исчезла).",
        "brief": "arriving."
       },
       {
        "s": "I'm wearing a funny hat.",
        "ok": true,
        "why": "Верно: I'm + wearing.",
        "brief": "wearing."
       }
      ]
     }
    }
   ]
  }
 ]
};
