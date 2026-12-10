/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-adjectives",
 "grade": 7,
 "group": "10+",
 "module": "Module 3 · Profiles",
 "topic": "Adjectives (general)",
 "title": "Adjectives: a tall boy, Mary is young, You look tired",
 "memo": {
  "rule": "Прилагательное отвечает на вопрос *какой?* (tall, kind, beautiful). Оно стоит *перед* существительным или *после* be и глаголов look, sound, smell, feel, taste. По числам *не меняется*.",
  "table": {
   "title": "Где стоит прилагательное",
   "head": [
    "Место",
    "Пример"
   ],
   "rows": [
    [
     "*перед* существительным",
     "a {b:tall} boy\nвысокий мальчик"
    ],
    [
     "*после* am / is / are",
     "Mary {o:is} {b:young}.\nМэри молодая."
    ],
    [
     "*после* look, sound,\nsmell, feel, taste",
     "You {o:look} {b:tired}.\nТы выглядишь усталым."
    ]
   ]
  },
  "tables": [
   {
    "title": "Мнение или факт?",
    "head": [
     "",
     "Что значит",
     "Примеры"
    ],
    "rows": [
     [
      "{p:мнение}",
      "так *кажется* мне — другой может не согласиться",
      "{p:beautiful}, {p:nice},\n{p:good}, {p:awful}"
     ],
     [
      "{b:факт}",
      "можно *увидеть, измерить, проверить*: возраст, размер, цвет…",
      "{b:tall}, {b:long},\n{b:young}, {b:strong}"
     ]
    ]
   },
   {
    "title": "Один или много — прилагательное то же",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "один",
      "a {b:small} car\nмаленькая машина"
     ],
     [
      "много",
      "two {b:small} car{o:s}\nдве маленькие машины"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "smalls cars",
    "good": "small cars",
    "why": "-s получает только существительное, не прилагательное."
   },
   {
    "bad": "a dress beautiful",
    "good": "a beautiful dress",
    "why": "Прилагательное — *перед* существительным."
   },
   {
    "bad": "Mary young.",
    "good": "Mary is young.",
    "why": "Без is нельзя, хотя по-русски «Мэри молодая»."
   },
   {
    "bad": "It smells nicely.",
    "good": "It smells nice.",
    "why": "После look, smell… — слово «какой?», без -ly и без like."
   }
  ],
  "remember": "По-русски «пахнет {r:вкусно}», «выглядит {r:устало}», а по-английски после look, sound, smell, feel, taste — прилагательное: smells {b:nice}, looks {b:tired}.",
  "examples": [
   {
    "en": "My friend Anna is tall and slim.",
    "ru": "Моя подруга Анна высокая и стройная."
   },
   {
    "en": "Your new jacket looks great!",
    "ru": "Твоя новая куртка выглядит отлично!"
   },
   {
    "en": "This soup tastes delicious.",
    "ru": "Этот суп очень вкусный."
   },
   {
    "en": "We have got two small dogs.",
    "ru": "У нас две маленькие собаки."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Прилагательное — *перед* существительным или *после* is / are / look / sound… Окончания -s у него не бывает.",
   "items": [
    {
     "q": "Выбери правильное предложение.",
     "opts": [
      {
       "t": "My sister has got long dark hair.",
       "ok": true,
       "why": "Всё верно: прилагательные *long dark* стоят перед словом *hair*."
      },
      {
       "t": "My sister has got hair long dark.",
       "why": "Прилагательные ставим *перед* существительным: *long dark hair*."
      },
      {
       "t": "My sister has got longs dark hair.",
       "why": "У прилагательного не бывает -s: *long*, а не longs."
      }
     ],
     "retry": {
      "q": "Выбери правильное предложение.",
      "opts": [
       {
        "t": "Our teacher is a kind woman.",
        "ok": true,
        "why": "Всё верно: *kind* стоит перед словом *woman*."
       },
       {
        "t": "Our teacher is a woman kind.",
        "why": "Прилагательное ставим *перед* существительным: *a kind woman*."
       },
       {
        "t": "Our teacher is a kinds woman.",
        "why": "У прилагательного не бывает -s: *kind*, а не kinds."
       }
      ]
     }
    },
    {
     "q": "Grandma's apple pie ___ delicious!",
     "opts": [
      {
       "t": "smells",
       "ok": true,
       "why": "После *smell* сразу прилагательное: *smells delicious* — «пахнет очень вкусно»."
      },
      {
       "t": "smells like",
       "why": "После *smells like* нужно существительное (smells like apples). С прилагательным — просто *smells delicious*."
      },
      {
       "t": "is smell",
       "why": "Два глагола подряд нельзя. Или *is delicious*, или *smells delicious*."
      }
     ],
     "retry": {
      "q": "Let's go to the park! — Your idea ___ great!",
      "opts": [
       {
        "t": "sounds",
        "ok": true,
        "why": "После *sound* сразу прилагательное: *sounds great* — «звучит отлично»."
       },
       {
        "t": "sounds like",
        "why": "После *sounds like* нужно существительное (sounds like a plan). С прилагательным — просто *sounds great*."
       },
       {
        "t": "is sound",
        "why": "Два глагола подряд нельзя. Или *is great*, или *sounds great*."
       }
      ]
     }
    },
    {
     "q": "Look at Tom! He ___ for his age.",
     "opts": [
      {
       "t": "is very tall",
       "ok": true,
       "why": "По-английски нужен *is*: *He is very tall* — «Он очень высокий»."
      },
      {
       "t": "very tall",
       "why": "По-русски «Он высокий» говорим без глагола, а по-английски *is* обязателен: *He is very tall*."
      },
      {
       "t": "very tall is",
       "why": "*is* стоит перед прилагательным: *He is very tall*."
      }
     ],
     "retry": {
      "q": "This is my friend Lucy. She ___.",
      "opts": [
       {
        "t": "is really friendly",
        "ok": true,
        "why": "По-английски нужен *is*: *She is really friendly* — «Она очень дружелюбная»."
       },
       {
        "t": "really friendly",
        "why": "По-русски «Она дружелюбная» говорим без глагола, а по-английски *is* обязателен."
       },
       {
        "t": "really friendly is",
        "why": "*is* стоит перед прилагательным: *She is really friendly*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Мнение или факт?",
   "hint": "Мнение — «мне так кажется», другой может не согласиться. Факт можно увидеть или проверить: возраст, рост, длина, цвет.",
   "items": [
    {
     "cols": [
      "мнение",
      "факт"
     ],
     "why": "beautiful, nice, awful, lovely — чьё-то мнение. tall, young, curly, short — то, что видно и можно проверить.",
     "cards": [
      {
       "t": "beautiful",
       "c": 0,
       "why": "«красивый» — кому-то красиво, а кому-то нет. Это мнение."
      },
      {
       "t": "nice",
       "c": 0,
       "why": "«милый, приятный» — это оценка, мнение."
      },
      {
       "t": "awful",
       "c": 0,
       "why": "«ужасный» — это оценка, мнение."
      },
      {
       "t": "lovely",
       "c": 0,
       "why": "«чудесный» — это оценка, мнение."
      },
      {
       "t": "tall",
       "c": 1,
       "why": "Рост можно измерить — это факт."
      },
      {
       "t": "young",
       "c": 1,
       "why": "Возраст можно проверить — это факт."
      },
      {
       "t": "curly",
       "c": 1,
       "why": "Кудрявые волосы видно сразу — это факт."
      },
      {
       "t": "short",
       "c": 1,
       "why": "Длину или рост можно измерить — это факт."
      }
     ],
     "retry": {
      "cols": [
       "мнение",
       "факт"
      ],
      "why": "wonderful, horrible, pretty, good — чьё-то мнение. old, slim, long, grey — то, что видно и можно проверить.",
      "cards": [
       {
        "t": "wonderful",
        "c": 0,
        "why": "«чудесный» — это оценка, мнение."
       },
       {
        "t": "horrible",
        "c": 0,
        "why": "«ужасный» — это оценка, мнение."
       },
       {
        "t": "pretty",
        "c": 0,
        "why": "«хорошенький» — кому-то да, кому-то нет. Это мнение."
       },
       {
        "t": "good",
        "c": 0,
        "why": "«хороший» — это оценка, мнение."
       },
       {
        "t": "old",
        "c": 1,
        "why": "Возраст можно проверить — это факт."
       },
       {
        "t": "slim",
        "c": 1,
        "why": "«стройный» — это видно, это внешность, факт."
       },
       {
        "t": "long",
        "c": 1,
        "why": "Длину можно измерить — это факт."
       },
       {
        "t": "grey",
        "c": 1,
        "why": "Цвет видно — это факт."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди прилагательные",
   "hint": "Прилагательное отвечает на вопрос *какой?* Ищи слова перед существительными и после is.",
   "items": [
    {
     "task": "Это описание подруги Анны. Нажми на все прилагательные.",
     "text": "My friend Anna is tall and slim. She has got long fair hair and big blue eyes. Anna is a kind and clever girl.",
     "ok": [
      4,
      6,
      10,
      11,
      14,
      15,
      20,
      22
     ],
     "notes": {
      "1": "*friend* — это существительное: отвечает на вопрос *что? кто?*, а не *какой?*",
      "12": "*hair* — это существительное: отвечает на вопрос *что? кто?*, а не *какой?*",
      "16": "*eyes* — это существительное: отвечает на вопрос *что? кто?*, а не *какой?*",
      "23": "*girl* — это существительное: отвечает на вопрос *что? кто?*, а не *какой?*",
      "17": "*Anna* — имя, а не признак."
     },
     "why": "Внешность: tall, slim, long, fair, big, blue. Характер: kind, clever. Все стоят перед существительным или после is.",
     "retry": {
      "task": "Это описание соседа. Нажми на все прилагательные.",
      "text": "Our neighbour Mr Brown is old but very strong. He has got short grey hair and a long white beard. He is a friendly and funny man.",
      "ok": [
       5,
       8,
       12,
       13,
       17,
       18,
       23,
       25
      ],
      "notes": {
       "1": "*neighbour* — это существительное: отвечает на вопрос *что? кто?*, а не *какой?*",
       "14": "*hair* — это существительное: отвечает на вопрос *что? кто?*, а не *какой?*",
       "19": "*beard* — это существительное: отвечает на вопрос *что? кто?*, а не *какой?*",
       "26": "*man* — это существительное: отвечает на вопрос *что? кто?*, а не *какой?*",
       "7": "*very* — «очень», оно только усиливает прилагательное strong."
      },
      "why": "Внешность: old, strong, short, grey, long, white. Характер: friendly, funny."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новенькая в классе",
   "hint": "После is и look / sound — сразу прилагательное (без like). Прилагательное — перед существительным и без -s.",
   "items": [
    {
     "names": [
      "Ben",
      "Kate"
     ],
     "scene": "Кейт рассказывает Бену о новой девочке в классе.",
     "lines": [
      {
       "who": 0,
       "t": "Is there a new girl in your class?"
      },
      {
       "who": 1,
       "t": "Yes, her name's Emma. She ___.",
       "opts": [
        {
         "t": "is really nice",
         "ok": true,
         "why": "По-английски нужен *is*: *She is really nice*."
        },
        {
         "t": "really nice",
         "why": "Без *is* нельзя, хотя по-русски «Она очень милая»: *She is really nice*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What does she look like?"
      },
      {
       "who": 1,
       "t": "She's got ___ and green eyes.",
       "opts": [
        {
         "t": "short hair",
         "ok": true,
         "why": "Прилагательное — перед существительным: *short hair*."
        },
        {
         "t": "hair short",
         "why": "Прилагательное ставим *перед* существительным: *short hair*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And she ___ — she's always smiling.",
       "opts": [
        {
         "t": "looks happy",
         "ok": true,
         "why": "После *look* сразу прилагательное: *looks happy*."
        },
        {
         "t": "looks like happy",
         "why": "После *looks like* нужно существительное. С прилагательным — просто *looks happy*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Has she got any pets?"
      },
      {
       "who": 1,
       "t": "Yes, two ___ dogs!",
       "opts": [
        {
         "t": "big",
         "ok": true,
         "why": "Собак две, но прилагательное не меняется: *two big dogs*."
        },
        {
         "t": "bigs",
         "why": "У прилагательного не бывает -s, даже если собак много: *two big dogs*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! She sounds great."
      }
     ],
     "why": "She is really nice; short hair; looks happy; two big dogs.",
     "retry": {
      "names": [
       "Sam",
       "Lily"
      ],
      "scene": "Лили рассказывает Сэму о новой соседке.",
      "lines": [
       {
        "who": 0,
        "t": "Who's your new neighbour?"
       },
       {
        "who": 1,
        "t": "Mrs Green. She ___.",
        "opts": [
         {
          "t": "is very friendly",
          "ok": true,
          "why": "По-английски нужен *is*: *She is very friendly*."
         },
         {
          "t": "very friendly",
          "why": "Без *is* нельзя, хотя по-русски «Она очень дружелюбная»: *She is very friendly*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What does she look like?"
       },
       {
        "who": 1,
        "t": "She's got ___ and blue eyes.",
        "opts": [
         {
          "t": "grey hair",
          "ok": true,
          "why": "Прилагательное — перед существительным: *grey hair*."
         },
         {
          "t": "hair grey",
          "why": "Прилагательное ставим *перед* существительным: *grey hair*."
         }
        ]
       },
       {
        "who": 1,
        "t": "She bakes every day, so her flat always ___ wonderful.",
        "opts": [
         {
          "t": "smells",
          "ok": true,
          "why": "После *smell* сразу прилагательное: *smells wonderful*."
         },
         {
          "t": "smells like",
          "why": "После *smells like* нужно существительное. С прилагательным — просто *smells wonderful*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Has she got any pets?"
       },
       {
        "who": 1,
        "t": "Yes, three ___ cats!",
        "opts": [
         {
          "t": "lazy",
          "ok": true,
          "why": "Кошек три, но прилагательное не меняется: *three lazy cats*."
         },
         {
          "t": "lazys",
          "why": "У прилагательного не бывает -s, даже если кошек много: *three lazy cats*."
         }
        ]
       },
       {
        "who": 0,
        "t": "She sounds really nice!"
       }
      ],
      "why": "She is very friendly; grey hair; smells wonderful; three lazy cats."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово в нужной форме",
   "hint": "Прилагательное по числам не меняется. После he / she / it глагол получает -s: looks, tastes. Для двух и больше людей — are.",
   "items": [
    {
     "q": "Tom has got two ___ brothers. (young)",
     "answers": [
      "young"
     ],
     "why": "Братьев двое, но прилагательное не меняется: *two young brothers*.",
     "wrong": [
      {
       "a": [
        "youngs"
       ],
       "why": "У прилагательного не бывает -s — оно одинаковое для одного и для многих."
      }
     ],
     "other": "Впиши слово из скобок. Подумай, меняется ли прилагательное во множественном числе.",
     "retry": {
      "q": "There are three ___ cars outside our school. (red)",
      "answers": [
       "red"
      ],
      "why": "Машин три, но прилагательное не меняется: *three red cars*.",
      "wrong": [
       {
        "a": [
         "reds"
        ],
        "why": "У прилагательного не бывает -s — оно одинаковое для одного и для многих."
       }
      ],
      "other": "Впиши слово из скобок. Подумай, меняется ли прилагательное во множественном числе."
     }
    },
    {
     "q": "Mum, this soup ___ a bit salty. (taste)",
     "answers": [
      "tastes"
     ],
     "why": "*soup* — это it, поэтому *tastes*. После taste сразу прилагательное: *tastes salty*.",
     "wrong": [
      {
       "a": [
        "taste"
       ],
       "why": "*soup* — это it, глагол получает -s: *tastes*."
      },
      {
       "a": [
        "tastes like",
        "taste like"
       ],
       "why": "После *like* нужно существительное. С прилагательным — просто *tastes salty*."
      }
     ],
     "other": "Впиши глагол taste в нужной форме — одно слово.",
     "retry": {
      "q": "Your new jacket ___ really cool! (look)",
      "answers": [
       "looks"
      ],
      "why": "*jacket* — это it, поэтому *looks*. После look сразу прилагательное: *looks cool*.",
      "wrong": [
       {
        "a": [
         "look"
        ],
        "why": "*jacket* — это it, глагол получает -s: *looks*."
       },
       {
        "a": [
         "looks like",
         "look like"
        ],
        "why": "После *like* нужно существительное. С прилагательным — просто *looks cool*."
       }
      ],
      "other": "Впиши глагол look в нужной форме — одно слово."
     }
    },
    {
     "q": "Mary and her sister ___ very clever. (be)",
     "answers": [
      "are"
     ],
     "why": "Мэри и сестра — их двое (they), поэтому *are*.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "Их двое — Мэри и сестра, это they: *are*."
      },
      {
       "a": [
        "be"
       ],
       "why": "*be* меняется: I am, he/she is, they *are*."
      }
     ],
     "other": "Впиши нужную форму be: am, is или are.",
     "retry": {
      "q": "My grandparents ___ very kind. (be)",
      "answers": [
       "are"
      ],
      "why": "Бабушка и дедушка — их двое (they), поэтому *are*.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "*grandparents* — это они (they): *are*."
       },
       {
        "a": [
         "be"
        ],
        "why": "*be* меняется: I am, he/she is, they *are*."
       }
      ],
      "other": "Впиши нужную форму be: am, is или are."
     }
    },
    {
     "q": "Look at those ___ shoes! (beautiful)",
     "answers": [
      "beautiful"
     ],
     "why": "Туфель много, но прилагательное не меняется: *beautiful shoes*.",
     "wrong": [
      {
       "a": [
        "beautifuls"
       ],
       "why": "У прилагательного не бывает -s — оно одинаковое для одного и для многих."
      }
     ],
     "other": "Впиши слово из скобок. Подумай, меняется ли прилагательное во множественном числе.",
     "retry": {
      "q": "Kate has got lots of ___ friends. (funny)",
      "answers": [
       "funny"
      ],
      "why": "Друзей много, но прилагательное не меняется: *funny friends*.",
      "wrong": [
       {
        "a": [
         "funnys",
         "funnies"
        ],
        "why": "У прилагательного не бывает -s — оно одинаковое для одного и для многих."
       }
      ],
      "other": "Впиши слово из скобок. Подумай, меняется ли прилагательное во множественном числе."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Мнение — «мне так кажется». Факт можно проверить. А у прилагательного никогда нет -s.",
   "items": [
    {
     "q": "Три слова — факты, их можно проверить. Какое слово — мнение?",
     "cards": [
      {
       "t": "tall",
       "why": "Рост можно измерить — факт. Подходит."
      },
      {
       "t": "young",
       "why": "Возраст можно проверить — факт. Подходит."
      },
      {
       "t": "curly",
       "why": "Кудри видно — факт. Подходит."
      },
      {
       "t": "beautiful",
       "ok": true,
       "why": "*beautiful* — это мнение: кому-то красиво, а кому-то нет."
      }
     ],
     "why": "tall, young, curly — факты; beautiful — мнение.",
     "retry": {
      "q": "Три слова — мнения. Какое слово — факт?",
      "cards": [
       {
        "t": "lovely",
        "why": "«чудесный» — оценка, мнение. Подходит."
       },
       {
        "t": "awful",
        "why": "«ужасный» — оценка, мнение. Подходит."
       },
       {
        "t": "wonderful",
        "why": "«замечательный» — оценка, мнение. Подходит."
       },
       {
        "t": "long",
        "ok": true,
        "why": "*long* — это факт: длину можно измерить."
       }
      ],
      "why": "lovely, awful, wonderful — мнения; long — факт."
     }
    },
    {
     "q": "Три фразы написаны правильно. Какая — с ошибкой?",
     "cards": [
      {
       "t": "two small cars",
       "why": "Верно: прилагательное без -s. Подходит."
      },
      {
       "t": "three kind girls",
       "why": "Верно: прилагательное без -s. Подходит."
      },
      {
       "t": "four olds houses",
       "ok": true,
       "why": "Ошибка: у прилагательного не бывает -s — *four old houses*."
      },
      {
       "t": "five new books",
       "why": "Верно: прилагательное без -s. Подходит."
      }
     ],
     "why": "Прилагательное не меняется: old houses, а не olds houses.",
     "retry": {
      "q": "Три фразы написаны правильно. Какая — с ошибкой?",
      "cards": [
       {
        "t": "big dogs",
        "why": "Верно: прилагательное без -s. Подходит."
       },
       {
        "t": "funny stories",
        "why": "Верно: прилагательное без -s. Подходит."
       },
       {
        "t": "smarts boys",
        "ok": true,
        "why": "Ошибка: у прилагательного не бывает -s — *smart boys*."
       },
       {
        "t": "long scarves",
        "why": "Верно: прилагательное без -s. Подходит."
       }
      ],
      "why": "Прилагательное не меняется: smart boys, а не smarts boys."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Прилагательное — перед существительным, без -s. После look, sound, smell, taste, feel — сразу прилагательное, без like.",
   "items": [
    {
     "ru": "У моего брата короткие тёмные волосы.",
     "words": [
      "my",
      "brother",
      "has",
      "got",
      "short",
      "dark",
      "hair"
     ],
     "extra": [
      "darks"
     ],
     "answer": "My brother has got short dark hair.",
     "why": "Прилагательные *short dark* стоят перед словом *hair*.",
     "wrong": [
      {
       "a": "my brother has got hair short dark",
       "why": "Прилагательные ставим *перед* существительным: *short dark hair*."
      }
     ],
     "extraWhy": {
      "darks": "У прилагательного не бывает -s: *dark*."
     },
     "other": "Сначала кто (My brother), потом has got, потом какие волосы.",
     "retry": {
      "ru": "У нас две большие собаки.",
      "words": [
       "we",
       "have",
       "got",
       "two",
       "big",
       "dogs"
      ],
      "extra": [
       "bigs"
      ],
      "answer": "We have got two big dogs.",
      "why": "Прилагательное *big* — перед словом *dogs* и без -s.",
      "wrong": [
       {
        "a": "we have got two dogs big",
        "why": "Прилагательное ставим *перед* существительным: *two big dogs*."
       }
      ],
      "extraWhy": {
       "bigs": "У прилагательного не бывает -s, даже если собак много: *big*."
      },
      "other": "Сначала кто (We), потом have got, потом какие собаки."
     }
    },
    {
     "ru": "Этот торт чудесно пахнет.",
     "words": [
      "this",
      "cake",
      "smells",
      "wonderful"
     ],
     "extra": [
      "like"
     ],
     "answer": "This cake smells wonderful.",
     "why": "По-русски «пахнет чудесно», а по-английски после *smells* — прилагательное: *smells wonderful*.",
     "wrong": [
      {
       "a": "this cake wonderful smells",
       "why": "Прилагательное стоит *после* smells: *smells wonderful*."
      }
     ],
     "extraWhy": {
      "like": "После *smells like* нужно существительное. С прилагательным — просто *smells wonderful*."
     },
     "other": "Сначала что (This cake), потом smells, потом какой.",
     "retry": {
      "ru": "Твой голос звучит грустно.",
      "words": [
       "your",
       "voice",
       "sounds",
       "sad"
      ],
      "extra": [
       "like"
      ],
      "answer": "Your voice sounds sad.",
      "why": "По-русски «звучит грустно», а по-английски после *sounds* — прилагательное: *sounds sad*.",
      "wrong": [
       {
        "a": "your voice sad sounds",
        "why": "Прилагательное стоит *после* sounds: *sounds sad*."
       }
      ],
      "extraWhy": {
       "like": "После *sounds like* нужно существительное. С прилагательным — просто *sounds sad*."
      },
      "other": "Сначала что (Your voice), потом sounds, потом какой."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь три вещи: прилагательное перед существительным или после is / look…; нет ли у него -s; есть ли is / are.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "Mary is young.",
       "ok": true,
       "why": "Всё верно: is + прилагательное.",
       "brief": "is + young."
      },
      {
       "s": "These are smalls cars.",
       "ok": false,
       "why": "У прилагательного не бывает -s: *small cars*.",
       "brief": "small без -s."
      },
      {
       "s": "You look tired.",
       "ok": true,
       "why": "Всё верно: после look — прилагательное.",
       "brief": "look + tired."
      },
      {
       "s": "She is a girl very clever.",
       "ok": false,
       "why": "Прилагательное — перед существительным: *a very clever girl*.",
       "brief": "clever — перед girl."
      },
      {
       "s": "Our cat is fat and lazy.",
       "ok": true,
       "why": "Всё верно: is + прилагательные.",
       "brief": "is + fat, lazy."
      },
      {
       "s": "This music sounds like beautiful.",
       "ok": false,
       "why": "После sounds — сразу прилагательное, без like: *sounds beautiful*.",
       "brief": "без like."
      }
     ],
     "why": "Прилагательное — перед существительным или после be / look / sound…, всегда без -s.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "The soup tastes good.",
        "ok": true,
        "why": "Всё верно: после taste — прилагательное.",
        "brief": "tastes + good."
       },
       {
        "s": "He is a boy tall.",
        "ok": false,
        "why": "Прилагательное — перед существительным: *a tall boy*.",
        "brief": "tall — перед boy."
       },
       {
        "s": "Mr Brown old.",
        "ok": false,
        "why": "Без is нельзя: *Mr Brown is old*.",
        "brief": "нужен is."
       },
       {
        "s": "They are kind people.",
        "ok": true,
        "why": "Всё верно: kind — перед people и без -s.",
        "brief": "kind people."
       },
       {
        "s": "Your hands feel cold.",
        "ok": true,
        "why": "Всё верно: после feel — прилагательное.",
        "brief": "feel + cold."
       },
       {
        "s": "I have got three olds books.",
        "ok": false,
        "why": "У прилагательного не бывает -s: *three old books*.",
        "brief": "old без -s."
       }
      ],
      "why": "Прилагательное — перед существительным или после be / look / sound…, всегда без -s."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "В каждом предложении одна ошибка. Проверь: нет ли у прилагательного -s или -ly после look, smell, sound…",
   "items": [
    {
     "s": "My grandparents are very kinds people.",
     "bad": 4,
     "fix": [
      "kind"
     ],
     "why": "У прилагательного не бывает -s, даже если людей много: *kind people*.",
     "wrong": [
      {
       "a": [
        "kindly"
       ],
       "why": "*kindly* — «по-доброму». Перед people нужно прилагательное *kind*."
      }
     ],
     "pick": {
      "1": "*grandparents* — верно: их много, поэтому -s.",
      "2": "*are* — верно: grandparents — это they.",
      "5": "*people* — верно, это множественное число от person."
     },
     "retry": {
      "s": "Our new teachers are young and very nices.",
      "bad": 7,
      "fix": [
       "nice"
      ],
      "why": "У прилагательного не бывает -s: *very nice*.",
      "wrong": [
       {
        "a": [
         "nicely"
        ],
        "why": "*nicely* — «мило, хорошо» (как делают). После are нужно прилагательное *nice*."
       }
      ],
      "pick": {
       "2": "*teachers* — верно: учителей много, поэтому -s.",
       "3": "*are* — верно: teachers — это they.",
       "4": "*young* — верно, без -s."
      }
     }
    },
    {
     "s": "Mmm, this pizza smells wonderfully!",
     "bad": 4,
     "fix": [
      "wonderful"
     ],
     "why": "По-русски «пахнет чудесно», а по-английски после *smell* — прилагательное: *smells wonderful*.",
     "wrong": [
      {
       "a": [
        "wonder"
       ],
       "why": "*wonder* — «чудо», это существительное. Нужно прилагательное *wonderful*."
      }
     ],
     "pick": {
      "3": "*smells* — верно: pizza — это it, поэтому -s.",
      "2": "*pizza* — верно."
     },
     "retry": {
      "s": "You look sadly today. What's wrong?",
      "bad": 2,
      "fix": [
       "sad"
      ],
      "why": "По-русски «выглядишь грустно», а по-английски после *look* — прилагательное: *look sad*.",
      "wrong": [
       {
        "a": [
         "sadness"
        ],
        "why": "*sadness* — «грусть», это существительное. Нужно прилагательное *sad*."
       }
      ],
      "pick": {
       "1": "*look* — верно: you look.",
       "3": "*today* — верно."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши предложение",
   "say": "Напиши всё предложение целиком. Сокращения (she's, he's) тоже засчитаем.",
   "hint": "Прилагательное — перед существительным и без -s. После look, sound — сразу прилагательное, без like и без -ly.",
   "items": [
    {
     "src": "This is a small car.",
     "task": "Скажи о многих машинах: These are …",
     "answers": [
      "These are small cars."
     ],
     "why": "Машин много — *cars*, но прилагательное *small* не меняется.",
     "wrong": [
      {
       "a": [
        "These are smalls cars.",
        "These are smalls car."
       ],
       "why": "У прилагательного не бывает -s: *small cars*."
      },
      {
       "a": [
        "These are small car."
       ],
       "why": "Машин много — существительное получает -s: *cars*."
      }
     ],
     "other": "Начни с These are, потом small, потом cars.",
     "retry": {
      "src": "That is an old house.",
      "task": "Скажи о многих домах: Those are …",
      "answers": [
       "Those are old houses."
      ],
      "why": "Домов много — *houses*, но прилагательное *old* не меняется.",
      "wrong": [
       {
        "a": [
         "Those are olds houses.",
         "Those are olds house."
        ],
        "why": "У прилагательного не бывает -s: *old houses*."
       },
       {
        "a": [
         "Those are old house."
        ],
        "why": "Домов много — существительное получает -s: *houses*."
       }
      ],
      "other": "Начни с Those are, потом old, потом houses."
     }
    },
    {
     "src": "The girl is beautiful.",
     "task": "Поставь прилагательное перед словом girl: She is a …",
     "answers": [
      "She is a beautiful girl.",
      "She's a beautiful girl."
     ],
     "why": "Прилагательное — перед существительным: *a beautiful girl*.",
     "wrong": [
      {
       "a": [
        "She is a girl beautiful.",
        "She's a girl beautiful."
       ],
       "why": "Прилагательное ставим *перед* существительным: *a beautiful girl*."
      },
      {
       "a": [
        "She is beautiful girl.",
        "She's beautiful girl."
       ],
       "why": "Девочка одна — нужно *a*: *a beautiful girl*."
      }
     ],
     "other": "She is a + прилагательное + girl.",
     "retry": {
      "src": "The man is tall.",
      "task": "Поставь прилагательное перед словом man: He is a …",
      "answers": [
       "He is a tall man.",
       "He's a tall man."
      ],
      "why": "Прилагательное — перед существительным: *a tall man*.",
      "wrong": [
       {
        "a": [
         "He is a man tall.",
         "He's a man tall."
        ],
        "why": "Прилагательное ставим *перед* существительным: *a tall man*."
       },
       {
        "a": [
         "He is tall man.",
         "He's tall man."
        ],
        "why": "Мужчина один — нужно *a*: *a tall man*."
       }
      ],
      "other": "He is a + прилагательное + man."
     }
    },
    {
     "src": "Kate is happy.",
     "task": "Скажи, что Кейт *выглядит* счастливой (look).",
     "answers": [
      "Kate looks happy."
     ],
     "why": "После *look* сразу прилагательное: *looks happy*. Kate — она (she), поэтому looks.",
     "wrong": [
      {
       "a": [
        "Kate looks like happy."
       ],
       "why": "После *like* нужно существительное. С прилагательным — просто *looks happy*."
      },
      {
       "a": [
        "Kate looks happily."
       ],
       "why": "После look — прилагательное без -ly: *looks happy*."
      },
      {
       "a": [
        "Kate is look happy.",
        "Kate is looks happy."
       ],
       "why": "Два глагола подряд нельзя: is убираем, остаётся *looks happy*."
      },
      {
       "a": [
        "Kate look happy."
       ],
       "why": "Kate — она (she), глагол получает -s: *looks*."
      }
     ],
     "other": "Kate + looks + прилагательное.",
     "retry": {
      "src": "The music is great.",
      "task": "Скажи, что музыка *звучит* отлично (sound).",
      "answers": [
       "The music sounds great."
      ],
      "why": "После *sound* сразу прилагательное: *sounds great*. Music — это it, поэтому sounds.",
      "wrong": [
       {
        "a": [
         "The music sounds like great."
        ],
        "why": "После *like* нужно существительное. С прилагательным — просто *sounds great*."
       },
       {
        "a": [
         "The music sounds greatly."
        ],
        "why": "После sound — прилагательное без -ly: *sounds great*."
       },
       {
        "a": [
         "The music is sound great.",
         "The music is sounds great."
        ],
        "why": "Два глагола подряд нельзя: is убираем, остаётся *sounds great*."
       },
       {
        "a": [
         "The music sound great."
        ],
        "why": "Music — это it, глагол получает -s: *sounds*."
       }
      ],
      "other": "The music + sounds + прилагательное."
     }
    }
   ]
  }
 ]
};
