/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-present-simple",
 "grade": 5,
 "group": "10+",
 "module": "Module 5 · World animals",
 "topic": "Present Simple",
 "title": "Present Simple: утверждение, окончание -s / -es",
 "memo": {
  "rule": "*Present Simple* — то, что бывает всегда, обычно, каждый день. Глагол берём как в словаре, а после *he, she, it* добавляем {o:-s} или {o:-es}.",
  "table": {
   "head": [
    "Кто",
    "Глагол",
    "Пример"
   ],
   "rows": [
    [
     "*I, you, we, they*\nи много: cats, my friends",
     "как в словаре:\n{b:live}, {b:eat}",
     "Kangaroos {b:live} in Australia.\nКенгуру живут в Австралии."
    ],
    [
     "*he, she, it*\nи один: a cat, Tom",
     "+ {o:-s}:\nlive{o:s}, eat{o:s}",
     "A koala live{o:s} in a tree.\nКоала живёт на дереве."
    ]
   ]
  },
  "tables": [
   {
    "title": "Как добавить -s после he, she, it",
    "head": [
     "Глагол кончается на",
     "Что делаем",
     "Пример"
    ],
    "rows": [
     [
      "-t, -p, -n, -k…\n(почти все глаголы)",
      "+ {o:s}",
      "eat → eat{o:s}\nест"
     ],
     [
      "{p:-ss, -sh, -ch, -x, -o}",
      "+ {o:es}",
      "watch → watch{o:es}\nсмотрит\ngo → go{o:es}\nидёт"
     ],
     [
      "согласная + {p:y}",
      "y → {o:ies}",
      "fly → fl{o:ies}\nлетает"
     ],
     [
      "гласная + {p:y}",
      "+ {o:s}",
      "play → play{o:s}\nиграет"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My cat sleep on the sofa.",
    "good": "My cat sleeps on the sofa.",
    "why": "Кошка одна — это *it*, нужно {o:-s}."
   },
   {
    "bad": "Monkeys likes bananas.",
    "good": "Monkeys like bananas.",
    "why": "Обезьян много — это *they*, без -s."
   },
   {
    "bad": "A bird flys.",
    "good": "A bird flies.",
    "why": "Согласная + y → *ies*."
   }
  ],
  "remember": "{o:-s} бывает только после *he, she, it* — одного человека, животного или предмета. После *I, you, we, they* — глагол как в словаре.",
  "note": "Ещё примеры на {o:-es}: kiss → kiss{o:es}, wash → wash{o:es}, catch → catch{o:es}, fix → fix{o:es}, do → do{o:es}.",
  "examples": [
   {
    "en": "Penguins swim very well.",
    "ru": "Пингвины очень хорошо плавают."
   },
   {
    "en": "An elephant drinks a lot of water.",
    "ru": "Слон пьёт много воды."
   },
   {
    "en": "My brother watches cartoons every day.",
    "ru": "Мой брат каждый день смотрит мультфильмы."
   },
   {
    "en": "A bat flies at night.",
    "ru": "Летучая мышь летает ночью."
   },
   {
    "en": "Our dog plays in the garden.",
    "ru": "Наша собака играет в саду."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Как добавить -s?",
   "say": "Разложи глаголы: как они пишутся после he, she, it.",
   "hint": "Посмотри на последние буквы глагола: -ss, -sh, -ch, -x, -o → es; согласная + y → ies. Перед y гласная — просто s.",
   "items": [
    {
     "cols": [
      "+ {o:s}",
      "+ {o:es}",
      "y → {o:ies}"
     ],
     "why": "Почти все глаголы + s; после -ss, -sh, -ch, -x, -o + es; согласная + y → ies; гласная + y → просто + s.",
     "cards": [
      {
       "t": "eat",
       "c": 0,
       "why": "*eat* → eat*s*: обычный глагол, просто + s."
      },
      {
       "t": "swim",
       "c": 0,
       "why": "*swim* → swim*s*: просто + s."
      },
      {
       "t": "play",
       "c": 0,
       "why": "*play* → play*s*: перед y гласная a, поэтому просто + s."
      },
      {
       "t": "watch",
       "c": 1,
       "why": "*watch* кончается на -ch → watch*es*."
      },
      {
       "t": "wash",
       "c": 1,
       "why": "*wash* кончается на -sh → wash*es*."
      },
      {
       "t": "go",
       "c": 1,
       "why": "*go* кончается на -o → go*es*."
      },
      {
       "t": "fly",
       "c": 2,
       "why": "*fly*: перед y согласная l → fl*ies*."
      },
      {
       "t": "carry",
       "c": 2,
       "why": "*carry*: перед y согласная r → carr*ies*."
      }
     ],
     "retry": {
      "cols": [
       "+ {o:s}",
       "+ {o:es}",
       "y → {o:ies}"
      ],
      "why": "Почти все глаголы + s; после -ss, -sh, -ch, -x, -o + es; согласная + y → ies; гласная + y → просто + s.",
      "cards": [
       {
        "t": "sleep",
        "c": 0,
        "why": "*sleep* → sleep*s*: просто + s."
       },
       {
        "t": "run",
        "c": 0,
        "why": "*run* → run*s*: просто + s."
       },
       {
        "t": "stay",
        "c": 0,
        "why": "*stay* → stay*s*: перед y гласная a, поэтому просто + s."
       },
       {
        "t": "catch",
        "c": 1,
        "why": "*catch* кончается на -ch → catch*es*."
       },
       {
        "t": "fix",
        "c": 1,
        "why": "*fix* кончается на -x → fix*es*."
       },
       {
        "t": "do",
        "c": 1,
        "why": "*do* кончается на -o → do*es*."
       },
       {
        "t": "cry",
        "c": 2,
        "why": "*cry*: перед y согласная r → cr*ies*."
       },
       {
        "t": "study",
        "c": 2,
        "why": "*study*: перед y согласная d → stud*ies*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери глагол",
   "say": "Кто делает: один (he, she, it) или много (they)?",
   "hint": "Один человек или одно животное — глагол с -s / -es. Много или I, you, we — глагол как в словаре.",
   "items": [
    {
     "q": "A giraffe ___ leaves from tall trees.",
     "opts": [
      {
       "t": "eats",
       "ok": true,
       "why": "Жираф один — это *it*, поэтому eat + s: *eats*."
      },
      {
       "t": "eat",
       "why": "Жираф один — это *it*. После he, she, it нужно -s: *eats*."
      },
      {
       "t": "eates",
       "why": "*-es* нужно только после -ss, -sh, -ch, -x, -o. *eat* кончается на t — просто + s: *eats*."
      }
     ],
     "retry": {
      "q": "A koala ___ about twenty hours a day.",
      "opts": [
       {
        "t": "sleeps",
        "ok": true,
        "why": "Коала одна — это *it*, поэтому sleep + s: *sleeps*."
       },
       {
        "t": "sleep",
        "why": "Коала одна — это *it*. После he, she, it нужно -s: *sleeps*."
       },
       {
        "t": "sleepes",
        "why": "*-es* нужно только после -ss, -sh, -ch, -x, -o. *sleep* кончается на p — просто + s: *sleeps*."
       }
      ]
     }
    },
    {
     "q": "Zebras ___ in Africa.",
     "opts": [
      {
       "t": "live",
       "ok": true,
       "why": "Зебр много — это *they*. Глагол как в словаре: *live*."
      },
      {
       "t": "lives",
       "why": "-s нужно только после he, she, it. Зебр много — *they*, поэтому *live*."
      }
     ],
     "retry": {
      "q": "Penguins ___ in the cold sea.",
      "opts": [
       {
        "t": "swim",
        "ok": true,
        "why": "Пингвинов много — это *they*. Глагол как в словаре: *swim*."
       },
       {
        "t": "swims",
        "why": "-s нужно только после he, she, it. Пингвинов много — *they*, поэтому *swim*."
       }
      ]
     }
    },
    {
     "q": "My little sister ___ with her teddy bear every evening.",
     "opts": [
      {
       "t": "plays",
       "ok": true,
       "why": "Сестра одна — *she*. В *play* перед y гласная a, поэтому просто + s: *plays*."
      },
      {
       "t": "plaies",
       "why": "y → ies только если перед y согласная. В *play* перед y гласная a — просто + s: *plays*."
      },
      {
       "t": "play",
       "why": "Сестра — это *she*. После she нужно -s: *plays*."
      }
     ],
     "retry": {
      "q": "My brother ___ football after school.",
      "opts": [
       {
        "t": "plays",
        "ok": true,
        "why": "Брат один — *he*. В *play* перед y гласная a, поэтому просто + s: *plays*."
       },
       {
        "t": "plaies",
        "why": "y → ies только если перед y согласная. В *play* перед y гласная a — просто + s: *plays*."
       },
       {
        "t": "play",
        "why": "Брат — это *he*. После he нужно -s: *plays*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди глаголы с -s",
   "hint": "Ищи слова, которые обозначают действие и стоят после he, she, it (Ben, the cat). -s у слов «много» (dogs, trees) — это не то.",
   "items": [
    {
     "task": "Нажми на все *глаголы*, к которым добавлено -s или -es.",
     "text": "Ben lives on a farm. He gets up early and feeds the animals. His dogs run in the fields and the cat catches mice. Ben loves his farm.",
     "ok": [
      1,
      6,
      10,
      22,
      25
     ],
     "notes": {
      "12": "*animals* — это не глагол, а слово «животные». -s здесь значит «много».",
      "13": "*His* — это слово «его», а не глагол.",
      "26": "*his* — это слово «его», а не глагол.",
      "14": "*dogs* — «собаки», это не глагол. -s здесь значит «много».",
      "15": "*run* — глагол, но собак много (*they*), поэтому без -s.",
      "18": "*fields* — «поля», это не глагол."
     },
     "why": "Глаголы после he, she, it: lives, gets, feeds, catches, loves. dogs, fields, animals — это «много», а *run* — после they.",
     "retry": {
      "task": "Нажми на все *глаголы*, к которым добавлено -s или -es.",
      "text": "Emma likes animals. She visits the zoo every Sunday and watches the monkeys. The monkeys climb trees and the old lion sleeps all day.",
      "ok": [
       1,
       4,
       10,
       21
      ],
      "notes": {
       "2": "*animals* — это не глагол, а слово «животные». -s здесь значит «много».",
       "12": "*monkeys* — «обезьяны», это не глагол. -s здесь значит «много».",
       "14": "*monkeys* — «обезьяны», это не глагол. -s здесь значит «много».",
       "15": "*climb* — глагол, но обезьян много (*they*), поэтому без -s.",
       "16": "*trees* — «деревья», это не глагол."
      },
      "why": "Глаголы после he, she, it: likes, visits, watches, sleeps. animals, monkeys, trees — это «много», а *climb* — после they."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Напиши глагол",
   "say": "Напиши глагол из скобок в нужной форме.",
   "hint": "Один (he, she, it) — добавь -s, -es или y → ies. Много (they) — оставь как в словаре.",
   "items": [
    {
     "q": "A bat ___ (fly) at night.",
     "answers": [
      "flies"
     ],
     "why": "Летучая мышь одна — *it*. В *fly* перед y согласная — y → ies: *flies*.",
     "wrong": [
      {
       "a": [
        "flys"
       ],
       "why": "Перед y согласная l, поэтому y меняется на ies: *flies*."
      },
      {
       "a": [
        "fly"
       ],
       "why": "Летучая мышь одна — *it*, нужно окончание: *flies*."
      }
     ],
     "other": "Летучая мышь — *it*. Посмотри, какая буква стоит перед y.",
     "retry": {
      "q": "A baby ___ (cry) when it is hungry.",
      "answers": [
       "cries"
      ],
      "why": "Малыш один — *it*. В *cry* перед y согласная — y → ies: *cries*.",
      "wrong": [
       {
        "a": [
         "crys"
        ],
        "why": "Перед y согласная r, поэтому y меняется на ies: *cries*."
       },
       {
        "a": [
         "cry"
        ],
        "why": "Малыш один — *it*, нужно окончание: *cries*."
       }
      ],
      "other": "Малыш — *it*. Посмотри, какая буква стоит перед y."
     }
    },
    {
     "q": "My grandad ___ (fix) old bikes.",
     "answers": [
      "fixes"
     ],
     "why": "Дедушка — *he*. *fix* кончается на -x, поэтому + es: *fixes*.",
     "wrong": [
      {
       "a": [
        "fixs"
       ],
       "why": "После -x пишем *-es*: *fixes*."
      },
      {
       "a": [
        "fix"
       ],
       "why": "Дедушка — *he*, нужно окончание: *fixes*."
      }
     ],
     "other": "Дедушка — *he*. *fix* кончается на -x.",
     "retry": {
      "q": "My mum ___ (watch) the news every evening.",
      "answers": [
       "watches"
      ],
      "why": "Мама — *she*. *watch* кончается на -ch, поэтому + es: *watches*.",
      "wrong": [
       {
        "a": [
         "watchs"
        ],
        "why": "После -ch пишем *-es*: *watches*."
       },
       {
        "a": [
         "watch"
        ],
        "why": "Мама — *she*, нужно окончание: *watches*."
       }
      ],
      "other": "Мама — *she*. *watch* кончается на -ch."
     }
    },
    {
     "q": "Kangaroos ___ (carry) their babies in a pouch.",
     "answers": [
      "carry"
     ],
     "why": "Кенгуру здесь много — *they*. Глагол как в словаре: *carry*.",
     "wrong": [
      {
       "a": [
        "carries",
        "carrys"
       ],
       "why": "Окончание нужно только после he, she, it. Kangaroos — их много (*they*): *carry*."
      }
     ],
     "other": "Kangaroos — их много. Нужно ли окончание после *they*?",
     "retry": {
      "q": "Elephants ___ (wash) in the river.",
      "answers": [
       "wash"
      ],
      "why": "Слонов много — *they*. Глагол как в словаре: *wash*.",
      "wrong": [
       {
        "a": [
         "washes",
         "washs"
        ],
        "why": "Окончание нужно только после he, she, it. Elephants — их много (*they*): *wash*."
       }
      ],
      "other": "Elephants — их много. Нужно ли окончание после *they*?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Чей питомец лучше?",
   "say": "Выбери глагол в каждой реплике с пропуском.",
   "hint": "Один питомец — he, she, it → глагол с -s / -es / -ies. Питомцев много — they → без -s.",
   "items": [
    {
     "names": [
      "Kate",
      "Sam"
     ],
     "scene": "Кейт и Сэм рассказывают друг другу о своих питомцах.",
     "lines": [
      {
       "who": 0,
       "t": "Have you got a pet, Sam?"
      },
      {
       "who": 1,
       "t": "Yes, a parrot. He ___ a lot!",
       "opts": [
        {
         "t": "talks",
         "ok": true,
         "why": "Попугай один — *he*: talk + s."
        },
        {
         "t": "talk",
         "why": "Попугай — это *he*, нужно -s: *talks*."
        },
        {
         "t": "talkes",
         "why": "*talk* кончается на k — просто + s: *talks*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! My cat Tiger ___ all day.",
       "opts": [
        {
         "t": "sleeps",
         "ok": true,
         "why": "Кошка одна — *she*: sleep + s."
        },
        {
         "t": "sleep",
         "why": "Кошка одна — нужно -s: *sleeps*."
        },
        {
         "t": "sleepies",
         "why": "-ies бывает только у глаголов на y. *sleep* — просто + s: *sleeps*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And at night?"
      },
      {
       "who": 0,
       "t": "At night she ___ mice in the garden!",
       "opts": [
        {
         "t": "catches",
         "ok": true,
         "why": "*catch* кончается на -ch → + es: *catches*."
        },
        {
         "t": "catchs",
         "why": "После -ch пишем *-es*: *catches*."
        },
        {
         "t": "catch",
         "why": "После *she* нужно окончание: *catches*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Wow! My parrot only eats seeds."
      }
     ],
     "why": "Один питомец (he, she, it) — глагол с -s / -es. Много — без окончания.",
     "retry": {
      "names": [
       "Lucy",
       "Max"
      ],
      "scene": "Люси и Макс рассказывают друг другу о своих питомцах.",
      "lines": [
       {
        "who": 0,
        "t": "I've got two hamsters, Fluffy and Snowy. They ___ in a big cage.",
        "opts": [
         {
          "t": "live",
          "ok": true,
          "why": "Хомяков двое — *they*: глагол как в словаре."
         },
         {
          "t": "lives",
          "why": "Хомяков двое — *they*, без -s: *live*."
         },
         {
          "t": "livs",
          "why": "Хомяков двое — *they*, окончание не нужно: *live*."
         }
        ]
       },
       {
        "who": 1,
        "t": "My dog Rex ___ in the garden all day.",
        "opts": [
         {
          "t": "plays",
          "ok": true,
          "why": "Пёс один — *he*. Перед y гласная a — просто + s."
         },
         {
          "t": "plaies",
          "why": "Перед y гласная a, поэтому просто + s: *plays*."
         },
         {
          "t": "play",
          "why": "Пёс один — *he*, нужно -s: *plays*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! Is he clever?"
       },
       {
        "who": 1,
        "t": "Yes! Every morning he ___ his bowl to me!",
        "opts": [
         {
          "t": "carries",
          "ok": true,
          "why": "*carry*: перед y согласная r → *carries*."
         },
         {
          "t": "carrys",
          "why": "Перед y согласная r, поэтому y → ies: *carries*."
         },
         {
          "t": "carry",
          "why": "После *he* нужно окончание: *carries*."
         }
        ]
       },
       {
        "who": 0,
        "t": "That's so funny!"
       }
      ],
      "why": "Один питомец (he, she, it) — глагол с -s / -es / -ies. Много — без окончания."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи о другом",
   "say": "Перепиши предложение, начав со слов в задании.",
   "hint": "Поменялся тот, кто делает. Один (he, she, it) — глагол с -s / -es; много — без окончания.",
   "items": [
    {
     "src": "I go to the park every Saturday.",
     "task": "Начни с *My brother …*",
     "answers": [
      "My brother goes to the park every Saturday."
     ],
     "why": "Брат — *he*. *go* кончается на -o → *goes*.",
     "wrong": [
      {
       "a": [
        "My brother go to the park every Saturday."
       ],
       "why": "Брат — это *he*, глаголу нужно окончание: *goes*."
      },
      {
       "a": [
        "My brother gos to the park every Saturday."
       ],
       "why": "После -o пишем *-es*: *goes*."
      }
     ],
     "other": "Начни с My brother и поменяй только глагол: *go* → ?",
     "retry": {
      "src": "I go to bed at nine o'clock.",
      "task": "Начни с *My sister …*",
      "answers": [
       "My sister goes to bed at nine o'clock."
      ],
      "why": "Сестра — *she*. *go* кончается на -o → *goes*.",
      "wrong": [
       {
        "a": [
         "My sister go to bed at nine o'clock."
        ],
        "why": "Сестра — это *she*, глаголу нужно окончание: *goes*."
       },
       {
        "a": [
         "My sister gos to bed at nine o'clock."
        ],
        "why": "После -o пишем *-es*: *goes*."
       }
      ],
      "other": "Начни с My sister и поменяй только глагол: *go* → ?"
     }
    },
    {
     "src": "My cat catches mice.",
     "task": "Начни с *My cats …*",
     "answers": [
      "My cats catch mice."
     ],
     "why": "Кошек много — *they*, поэтому окончание уходит: *catch*.",
     "wrong": [
      {
       "a": [
        "My cats catches mice."
       ],
       "why": "Кошек много — *they*. -es после they не пишем: *catch*."
      }
     ],
     "other": "Кошек теперь много. Нужно ли окончание у глагола?",
     "retry": {
      "src": "This bird flies very fast.",
      "task": "Начни с *These birds …*",
      "answers": [
       "These birds fly very fast."
      ],
      "why": "Птиц много — *they*, поэтому окончание уходит: *fly*.",
      "wrong": [
       {
        "a": [
         "These birds flies very fast."
        ],
        "why": "Птиц много — *they*. -ies после they не пишем: *fly*."
       },
       {
        "a": [
         "These birds flys very fast."
        ],
        "why": "Птиц много — *they*, окончание не нужно: *fly*."
       }
      ],
      "other": "Птиц теперь много. Нужно ли окончание у глагола?"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "-es пишем после -ss, -sh, -ch, -x, -o. Посмотри на последние буквы каждого глагола.",
   "items": [
    {
     "q": "Три глагола после he, she, it получат *-es*. Какой лишний?",
     "cards": [
      {
       "t": "go",
       "why": "go → go*es* (кончается на -o). Подходит."
      },
      {
       "t": "watch",
       "why": "watch → watch*es* (кончается на -ch). Подходит."
      },
      {
       "t": "fix",
       "why": "fix → fix*es* (кончается на -x). Подходит."
      },
      {
       "t": "play",
       "ok": true,
       "why": "play → play*s*: перед y гласная, просто + s. Поэтому лишний."
      }
     ],
     "why": "-ss, -sh, -ch, -x, -o → -es; play → plays.",
     "retry": {
      "q": "Три глагола после he, she, it получат *-es*. Какой лишний?",
      "cards": [
       {
        "t": "wash",
        "why": "wash → wash*es* (кончается на -sh). Подходит."
       },
       {
        "t": "do",
        "why": "do → do*es* (кончается на -o). Подходит."
       },
       {
        "t": "kiss",
        "why": "kiss → kiss*es* (кончается на -ss). Подходит."
       },
       {
        "t": "sleep",
        "ok": true,
        "why": "sleep → sleep*s*: кончается на p, просто + s. Поэтому лишний."
       }
      ],
      "why": "-ss, -sh, -ch, -x, -o → -es; sleep → sleeps."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "Нажми на слово с ошибкой и напиши его правильно.",
   "hint": "Проверь глагол: нужен ли ему -s, и правильно ли написано окончание (-s, -es, -ies).",
   "items": [
    {
     "s": "A koala sleep in a tree all day.",
     "bad": 2,
     "fix": [
      "sleeps"
     ],
     "why": "Коала одна — *it*, нужно -s: *sleeps*.",
     "wrong": [
      {
       "a": [
        "sleepes"
       ],
       "why": "*sleep* кончается на p — просто + s: *sleeps*."
      }
     ],
     "pick": {
      "1": "*koala* — верно: одна коала.",
      "5": "*tree* — верно: на дереве."
     },
     "retry": {
      "s": "A tortoise walk very slowly.",
      "bad": 2,
      "fix": [
       "walks"
      ],
      "why": "Черепаха одна — *it*, нужно -s: *walks*.",
      "wrong": [
       {
        "a": [
         "walkes"
        ],
        "why": "*walk* кончается на k — просто + s: *walks*."
       }
      ],
      "pick": {
       "1": "*tortoise* — верно: одна черепаха.",
       "4": "*slowly* — верно: медленно."
      }
     }
    },
    {
     "s": "My sister studys English at school.",
     "bad": 2,
     "fix": [
      "studies"
     ],
     "why": "Перед y согласная d → y меняем на ies: *studies*.",
     "wrong": [
      {
       "a": [
        "study"
       ],
       "why": "Сестра — *she*, нужно окончание: *studies*."
      },
      {
       "a": [
        "studyes"
       ],
       "why": "y не остаётся: согласная + y → *ies*: *studies*."
      }
     ],
     "pick": {
      "1": "*sister* — верно: одна сестра."
     },
     "retry": {
      "s": "My dad watchs football on TV.",
      "bad": 2,
      "fix": [
       "watches"
      ],
      "why": "*watch* кончается на -ch → + es: *watches*.",
      "wrong": [
       {
        "a": [
         "watch"
        ],
        "why": "Папа — *he*, нужно окончание: *watches*."
       }
      ],
      "pick": {
       "1": "*dad* — верно: папа.",
       "3": "*football* — верно."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Один (he, she, it) — глагол с окончанием, много (they) — без. Проверь и правописание: -es, -ies.",
   "items": [
    {
     "q": "Правильно ли написан глагол?",
     "rows": [
      {
       "s": "A snake eats mice.",
       "ok": true,
       "why": "Здесь всё верно: змея одна — *eats*.",
       "brief": "одна змея — eats."
      },
      {
       "s": "My dog plaies with a ball.",
       "ok": false,
       "why": "Перед y гласная a — просто + s: My dog *plays* with a ball.",
       "brief": "play → plays."
      },
      {
       "s": "A bird flies over the river.",
       "ok": true,
       "why": "Здесь всё верно: согласная + y → *flies*.",
       "brief": "fly → flies."
      },
      {
       "s": "Our cat catchs mice.",
       "ok": false,
       "why": "После -ch пишем -es: Our cat *catches* mice.",
       "brief": "catch → catches."
      },
      {
       "s": "Kangaroos jumps very high.",
       "ok": false,
       "why": "Кенгуру много — *they*, без -s: Kangaroos *jump* very high.",
       "brief": "they — без -s."
      },
      {
       "s": "My mum goes to work by bus.",
       "ok": true,
       "why": "Здесь всё верно: *go* → *goes*.",
       "brief": "go → goes."
      }
     ],
     "why": "he, she, it → -s / -es / -ies; I, you, we, they → глагол как в словаре.",
     "retry": {
      "q": "Правильно ли написан глагол?",
      "rows": [
       {
        "s": "A frog eats insects.",
        "ok": true,
        "why": "Здесь всё верно: лягушка одна — *eats*.",
        "brief": "одна лягушка — eats."
       },
       {
        "s": "A bee flys from flower to flower.",
        "ok": false,
        "why": "Согласная + y → ies: A bee *flies* from flower to flower.",
        "brief": "fly → flies."
       },
       {
        "s": "My grandma fixes old clocks.",
        "ok": true,
        "why": "Здесь всё верно: после -x → *fixes*.",
        "brief": "fix → fixes."
       },
       {
        "s": "Zebras lives in Africa.",
        "ok": false,
        "why": "Зебр много — *they*, без -s: Zebras *live* in Africa.",
        "brief": "they — без -s."
       },
       {
        "s": "The baby cries at night.",
        "ok": true,
        "why": "Здесь всё верно: согласная + y → *cries*.",
        "brief": "cry → cries."
       },
       {
        "s": "My brother washs the car.",
        "ok": false,
        "why": "После -sh пишем -es: My brother *washes* the car.",
        "brief": "wash → washes."
       }
      ],
      "why": "he, she, it → -s / -es / -ies; I, you, we, they → глагол как в словаре."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Сначала кто, потом глагол (с -s, если это he, she, it), потом что и когда. Одно слово лишнее.",
   "items": [
    {
     "ru": "Моя сестра каждый вечер смотрит мультфильмы.",
     "words": [
      "my",
      "sister",
      "watches",
      "cartoons",
      "every",
      "evening"
     ],
     "extra": [
      "watch"
     ],
     "answer": "My sister watches cartoons every evening.",
     "alt": [
      "Every evening my sister watches cartoons."
     ],
     "why": "Сестра — *she*, поэтому *watches*.",
     "extraWhy": {
      "watch": "Сестра — *she*, нужно окончание: *watches*, а не watch."
     },
     "wrong": [
      {
       "a": "my sister cartoons watches every evening",
       "why": "Глагол стоит сразу после того, кто делает: My sister *watches* cartoons."
      }
     ],
     "retry": {
      "ru": "Мой брат играет в теннис по субботам.",
      "words": [
       "my",
       "brother",
       "plays",
       "tennis",
       "on",
       "Saturdays"
      ],
      "extra": [
       "play"
      ],
      "answer": "My brother plays tennis on Saturdays.",
      "alt": [
       "On Saturdays my brother plays tennis."
      ],
      "why": "Брат — *he*, поэтому *plays*.",
      "extraWhy": {
       "play": "Брат — *he*, нужно окончание: *plays*, а не play."
      },
      "wrong": [
       {
        "a": "my brother tennis plays on Saturdays",
        "why": "Глагол стоит сразу после того, кто делает: My brother *plays* tennis."
       }
      ]
     }
    }
   ]
  }
 ]
};
