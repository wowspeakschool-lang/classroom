/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-possessive-adjectives",
 "grade": 6,
 "group": "10+",
 "module": "Module 1 · Who's who?",
 "topic": "Possessive adjectives",
 "title": "Possessive adjectives: my, your, his, her, its, our, their",
 "memo": {
  "rule": "Чтобы сказать, *чей* предмет или *кто кому кем приходится*, ставим перед человеком или предметом одно из этих слов: {b:my} bike — мой велосипед, Derek is {b:her} brother — Дерек её брат.",
  "table": {
   "head": [
    "",
    "*Чей?*",
    "*Пример*"
   ],
   "rows": [
    [
     "*I*\nя",
     "{b:my}\nмой",
     "{b:my} cousin\nмой двоюродный брат"
    ],
    [
     "*you*\nты, вы",
     "{b:your}\nтвой, ваш",
     "{b:your} ID card\nтвоё удостоверение"
    ],
    [
     "*he*\nон",
     "{b:his}\nего",
     "{b:his} uncle\nего дядя"
    ],
    [
     "*she*\nона",
     "{b:her}\nеё",
     "{b:her} grandma\nеё бабушка"
    ],
    [
     "*it*\nоно (предмет, животное)",
     "{p:its}\nего, её",
     "The dog wags {p:its} tail.\nСобака виляет хвостом."
    ],
    [
     "*we*\nмы",
     "{b:our}\nнаш",
     "{b:our} flat\nнаша квартира"
    ],
    [
     "*they*\nони",
     "{b:their}\nих",
     "{b:their} parents\nих родители"
    ]
   ]
  },
  "tables": [
   {
    "title": "Его или её? Смотри на хозяина, а не на предмет",
    "head": [
     "*Хозяин*",
     "*Пример*"
    ],
    "rows": [
     [
      "Tom — *он*",
      "Tom and {b:his} sister\nТом и его сестра"
     ],
     [
      "Kate — *она*",
      "Kate and {b:her} brother\nКейт и её брат"
     ],
     [
      "the twins — *они*",
      "the twins and {b:their} dog\nблизнецы и их собака"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Kate and his brother",
    "good": "Kate and her brother",
    "why": "Кейт — она, значит *her*, даже если брат — он."
   },
   {
    "bad": "The cat is eating it's food.",
    "good": "The cat is eating its food.",
    "why": "*its* — без апострофа; it's = it is."
   },
   {
    "bad": "They're house is big.",
    "good": "Their house is big.",
    "why": "they're = they are; «их» — *their*."
   }
  ],
  "remember": "«Свой» по-английски — тоже {b:my, your, his, her, its, our, their}: Ann loves {b:her} cat. — Аня любит свою кошку.",
  "note": "После my, his, her… артикль a/the не ставим: my bike, а не my the bike.",
  "examples": [
   {
    "en": "This is my bike. It's new.",
    "ru": "Это мой велосипед. Он новый."
   },
   {
    "en": "Derek is her brother. He's thirteen.",
    "ru": "Дерек — её брат. Ему тринадцать."
   },
   {
    "en": "Our grandparents live in a village.",
    "ru": "Наши бабушка и дедушка живут в деревне."
   },
   {
    "en": "London is famous for its parks.",
    "ru": "Лондон знаменит своими парками."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Кто — чей?",
   "say": "Соедини слово «кто» со словом «чей».",
   "hint": "I → my, we → our, they → their. Он — his, она — her, предмет или животное — its.",
   "items": [
    {
     "pairs": [
      {
       "l": "I",
       "r": "my",
       "why": "*I* — я, «мой» — *my*."
      },
      {
       "l": "he",
       "r": "his",
       "why": "*he* — он, «его» — *his*."
      },
      {
       "l": "she",
       "r": "her",
       "why": "*she* — она, «её» — *her*."
      },
      {
       "l": "it",
       "r": "its",
       "why": "*it* — предмет или животное, «его/её» — *its* (без апострофа)."
      },
      {
       "l": "we",
       "r": "our",
       "why": "*we* — мы, «наш» — *our*."
      },
      {
       "l": "they",
       "r": "their",
       "why": "*they* — они, «их» — *their*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Uncle Bob",
        "r": "his",
        "why": "Дядя Боб — он: *his* car."
       },
       {
        "l": "Aunt Mary",
        "r": "her",
        "why": "Тётя Мэри — она: *her* house."
       },
       {
        "l": "the cat",
        "r": "its",
        "why": "Кошка — животное: *its* tail."
       },
       {
        "l": "my cousins",
        "r": "their",
        "why": "Двоюродные братья — они: *their* bikes."
       },
       {
        "l": "my sister and I",
        "r": "our",
        "why": "Сестра и я — мы: *our* room."
       },
       {
        "l": "you",
        "r": "your",
        "why": "*you* — ты, вы: *your* bag."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужное слово",
   "hint": "Смотри на *хозяина*: он — *his*, она — *her*, предмет или животное — *its*, они — *their*, мы — *our*, я — *my*, ты/вы — *your*.",
   "items": [
    {
     "q": "This is my cousin Kate and ___ brother Derek.",
     "opts": [
      {
       "t": "her",
       "why": "Хозяйка — Кейт, она. Значит «её брат» — *her* brother.",
       "ok": true
      },
      {
       "t": "his",
       "why": "*his* — «его». Брат — он, но хозяйка — Кейт, а она — *her*."
      },
      {
       "t": "its",
       "why": "*its* — о предмете или животном. Кейт — девочка, значит *her*."
      }
     ],
     "retry": {
      "q": "This is my uncle Bob and ___ daughter Mary.",
      "opts": [
       {
        "t": "his",
        "why": "Хозяин — дядя Боб, он. Значит «его дочь» — *his* daughter.",
        "ok": true
       },
       {
        "t": "her",
        "why": "*her* — «её». Дочь — она, но хозяин — Боб, а он — *his*."
       },
       {
        "t": "its",
        "why": "*its* — о предмете или животном. Боб — человек, значит *his*."
       }
      ]
     }
    },
    {
     "q": "We've got a parrot. ___ name is Polly.",
     "opts": [
      {
       "t": "Its",
       "why": "Попугай — животное, «его имя» — *Its* name. Апострофа нет.",
       "ok": true
      },
      {
       "t": "It's",
       "why": "*It's* = it is («он есть»). «Его» о животном — *Its*, без апострофа."
      },
      {
       "t": "Our",
       "why": "*Our* name — «наше имя», а речь об имени попугая: *Its* name."
      }
     ],
     "retry": {
      "q": "I love London. ___ parks are beautiful.",
      "opts": [
       {
        "t": "Its",
        "why": "Лондон — город, предмет: «его парки» — *Its* parks. Апострофа нет.",
        "ok": true
       },
       {
        "t": "It's",
        "why": "*It's* = it is. «Его» о городе — *Its*, без апострофа."
       },
       {
        "t": "His",
        "why": "*His* — о человеке (мужчине). Лондон — город, значит *Its*."
       }
      ]
     }
    },
    {
     "q": "My grandparents live in Bristol. ___ house is near the sea.",
     "opts": [
      {
       "t": "Their",
       "why": "Бабушка и дедушка — они: «их дом» — *Their* house.",
       "ok": true
      },
      {
       "t": "They're",
       "why": "*They're* = they are («они есть»). «Их» — *Their*."
      },
      {
       "t": "There",
       "why": "*There* — «там». «Их» — *Their*."
      }
     ],
     "retry": {
      "q": "Mr and Mrs Jones have got two sons. ___ sons are twins.",
      "opts": [
       {
        "t": "Their",
        "why": "Мистер и миссис Джонс — они: «их сыновья» — *Their* sons.",
        "ok": true
       },
       {
        "t": "They're",
        "why": "*They're* = they are. «Их» — *Their*."
       },
       {
        "t": "There",
        "why": "*There* — «там». «Их» — *Their*."
       }
      ]
     }
    },
    {
     "q": "Ann, is this ___ ID card?",
     "opts": [
      {
       "t": "your",
       "why": "Мы говорим с Анной: «твоё удостоверение» — *your* ID card.",
       "ok": true
      },
      {
       "t": "you",
       "why": "*you* — «ты». «Твой» — *your*."
      },
      {
       "t": "yours",
       "why": "*yours* стоит без существительного. Перед ID card — *your*."
      }
     ],
     "retry": {
      "q": "Tom, where is ___ schoolbag?",
      "opts": [
       {
        "t": "your",
        "why": "Мы говорим с Томом: «твой рюкзак» — *your* schoolbag.",
        "ok": true
       },
       {
        "t": "you",
        "why": "*you* — «ты». «Твой» — *your*."
       },
       {
        "t": "yours",
        "why": "*yours* стоит без существительного. Перед schoolbag — *your*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди слова «чей»",
   "hint": "Ищи слова, которые стоят перед существительным и отвечают на вопрос «чей?»: my, your, his, her, its, our, their.",
   "items": [
    {
     "task": "Нажми на все слова, которые отвечают на вопрос «чей?».",
     "text": "This is my family. Our house is in Leeds. He is my dad, and his name is Peter. My aunt Lucy lives with us, and her cat is very funny.",
     "ok": [
      2,
      4,
      11,
      14,
      18,
      25
     ],
     "notes": {
      "2": "*my* family — моя семья.",
      "4": "*Our* house — наш дом.",
      "9": "*He* — «он», это не «чей», а «кто». После него идёт глагол is.",
      "11": "*my* dad — мой папа.",
      "14": "*his* name — его имя.",
      "18": "*My* aunt — моя тётя.",
      "25": "*her* cat — её кошка."
     },
     "why": "Слова «чей» стоят перед существительным: my family, our house, his name, her cat.",
     "retry": {
      "task": "Нажми на все слова, которые отвечают на вопрос «чей?».",
      "text": "This is my best friend Lily. She lives in York with her parents, and their flat is small but nice. Lily has got a dog, and its name is Max. Is your best friend nice too?",
      "ok": [
       2,
       11,
       14,
       26,
       31
      ],
      "notes": {
       "2": "*my* best friend — мой лучший друг.",
       "6": "*She* — «она», это не «чей», а «кто». После него идёт глагол lives.",
       "11": "*her* parents — её родители.",
       "14": "*their* flat — их квартира.",
       "26": "*its* name — его имя (о собаке).",
       "31": "*your* best friend — твой лучший друг."
      },
      "why": "Слова «чей» стоят перед существительным: my friend, her parents, their flat, its name, your friend."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово «чей»",
   "say": "Впиши одно слово: my, your, his, her, its, our или their.",
   "hint": "Смотри на *хозяина*: он — *his*, она — *her*, предмет или животное — *its*, они — *their*, мы — *our*, я — *my*, ты/вы — *your*.",
   "items": [
    {
     "q": "My aunt is a doctor. ___ husband is a teacher.",
     "answers": [
      "Her"
     ],
     "why": "Хозяйка — тётя, она: «её муж» — *Her* husband.",
     "wrong": [
      {
       "a": [
        "His"
       ],
       "why": "*His* — «его». Муж — он, но хозяйка — тётя, она: *Her*."
      },
      {
       "a": [
        "She"
       ],
       "why": "*She* — «она» (кто?). «Её» (чей?) — *Her*."
      }
     ],
     "other": "Тётя — она. Какое слово значит «её»?",
     "retry": {
      "q": "My grandad is seventy. ___ wife is my grandma.",
      "answers": [
       "His"
      ],
      "why": "Хозяин — дедушка, он: «его жена» — *His* wife.",
      "wrong": [
       {
        "a": [
         "Her"
        ],
        "why": "*Her* — «её». Жена — она, но хозяин — дедушка, он: *His*."
       },
       {
        "a": [
         "He"
        ],
        "why": "*He* — «он» (кто?). «Его» (чей?) — *His*."
       }
      ],
      "other": "Дедушка — он. Какое слово значит «его»?"
     }
    },
    {
     "q": "My brother and I have got a new computer. ___ computer is very fast.",
     "answers": [
      "Our"
     ],
     "why": "Брат и я — это мы: «наш компьютер» — *Our* computer.",
     "wrong": [
      {
       "a": [
        "My"
       ],
       "why": "Компьютер общий — у брата и у меня, значит «наш»: *Our*."
      },
      {
       "a": [
        "We"
       ],
       "why": "*We* — «мы» (кто?). «Наш» (чей?) — *Our*."
      }
     ],
     "other": "Брат и я — это мы. Какое слово значит «наш»?",
     "retry": {
      "q": "Mum, Dad and I live in Moscow. ___ flat is on the fifth floor.",
      "answers": [
       "Our"
      ],
      "why": "Мама, папа и я — это мы: «наша квартира» — *Our* flat.",
      "wrong": [
       {
        "a": [
         "My"
        ],
        "why": "Квартира общая — у всей семьи, значит «наша»: *Our*."
       },
       {
        "a": [
         "We"
        ],
        "why": "*We* — «мы» (кто?). «Наш» (чей?) — *Our*."
       }
      ],
      "other": "Мама, папа и я — это мы. Какое слово значит «наш»?"
     }
    },
    {
     "q": "Look at the cat! It's playing with ___ ball.",
     "answers": [
      "its"
     ],
     "why": "Кошка — животное: «свой мяч» — *its* ball. Апострофа нет.",
     "wrong": [
      {
       "a": [
        "it's"
       ],
       "why": "*it's* = it is. «Его, её» о животном — *its*, без апострофа."
      },
      {
       "a": [
        "her",
        "his"
       ],
       "why": "В предложении о кошке говорят *It* — значит и «свой» будет *its*."
      }
     ],
     "other": "Кошка — животное. Какое слово значит «его, её» о животном или предмете?",
     "retry": {
      "q": "York is an old town. ___ streets are very narrow.",
      "answers": [
       "Its"
      ],
      "why": "Город — предмет: «его улицы» — *Its* streets. Апострофа нет.",
      "wrong": [
       {
        "a": [
         "It's"
        ],
        "why": "*It's* = it is. «Его» о предмете — *Its*, без апострофа."
       },
       {
        "a": [
         "His",
         "Her"
        ],
        "why": "*His*, *Her* — о человеке. Город — предмет: *Its*."
       }
      ],
      "other": "Город — предмет. Какое слово значит «его» о предмете?"
     }
    },
    {
     "q": "Bob and Jim are brothers. ___ dad is a pilot.",
     "answers": [
      "Their"
     ],
     "why": "Боб и Джим — они: «их папа» — *Their* dad.",
     "wrong": [
      {
       "a": [
        "They're",
        "There"
       ],
       "why": "*They're* = they are, *There* — «там». «Их» — *Their*."
      },
      {
       "a": [
        "His"
       ],
       "why": "Папа общий у двух братьев, значит «их»: *Their*."
      }
     ],
     "other": "Боб и Джим — они. Какое слово значит «их»?",
     "retry": {
      "q": "My cousins live in Canada. ___ school is very big.",
      "answers": [
       "Their"
      ],
      "why": "Двоюродные братья и сёстры — они: «их школа» — *Their* school.",
      "wrong": [
       {
        "a": [
         "They're",
         "There"
        ],
        "why": "*They're* = they are, *There* — «там». «Их» — *Their*."
       },
       {
        "a": [
         "Our",
         "My"
        ],
        "why": "Школа не наша, а двоюродных братьев и сестёр — *Their*."
       }
      ],
      "other": "Cousins — они. Какое слово значит «их»?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Семейное фото",
   "hint": "Смотри на *хозяина*: он — *his*, она — *her*, предмет или животное — *its*, они — *their*, мы — *our*, я — *my*, ты/вы — *your*.",
   "items": [
    {
     "names": [
      "Lucy",
      "Mark"
     ],
     "scene": "Люси показывает другу Марку фотографию своей семьи.",
     "lines": [
      {
       "who": 0,
       "t": "Look, Mark! This is a photo of ___ family.",
       "opts": [
        {
         "t": "my",
         "why": "Люси говорит о своей семье: «моя семья» — *my* family.",
         "ok": true
        },
        {
         "t": "me",
         "why": "*me* — «меня, мне». «Моя» — *my*."
        },
        {
         "t": "your",
         "why": "*your* — «твоя». Это семья Люси, а не Марка: *my*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Who's the tall man? Is he ___ dad?",
       "opts": [
        {
         "t": "your",
         "why": "Марк спрашивает Люси: «твой папа» — *your* dad.",
         "ok": true
        },
        {
         "t": "you",
         "why": "*you* — «ты». «Твой» — *your*."
        },
        {
         "t": "his",
         "why": "*his* — «его», о ком-то третьем. Марк спрашивает саму Люси: *your*."
        }
       ]
      },
      {
       "who": 0,
       "t": "No, he's my uncle Tony. And that's ___ wife, Aunt Sue.",
       "opts": [
        {
         "t": "his",
         "why": "Хозяин — дядя Тони, он: «его жена» — *his* wife.",
         "ok": true
        },
        {
         "t": "her",
         "why": "Жена — она, но хозяин — дядя Тони, он: *his* wife."
        },
        {
         "t": "he",
         "why": "*he* — «он» (кто?). «Его» (чей?) — *his*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And the two boys?"
      },
      {
       "who": 0,
       "t": "They're my cousins. ___ names are Ben and Max.",
       "opts": [
        {
         "t": "Their",
         "why": "Двоюродные братья — они: «их имена» — *Their* names.",
         "ok": true
        },
        {
         "t": "They're",
         "why": "*They're* = they are. «Их» — *Their*."
        },
        {
         "t": "Its",
         "why": "*Its* — о предмете или животном. Мальчики — они: *Their*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And is that ___ dog? It's so cute!",
       "opts": [
        {
         "t": "their",
         "why": "Речь о собаке двоюродных братьев: «их собака» — *their* dog.",
         "ok": true
        },
        {
         "t": "there",
         "why": "*there* — «там». «Их» — *their*."
        },
        {
         "t": "its",
         "why": "*its* — «его, её» о самой собаке (its tail). А хозяева собаки — мальчики: *their* dog."
        }
       ]
      }
     ],
     "why": "Слово «чей» выбираем по хозяину: я — my, ты — your, он — his, они — their.",
     "retry": {
      "names": [
       "Emma",
       "Paul"
      ],
      "scene": "Пол в гостях у Эммы. На стене висят фотографии.",
      "lines": [
       {
        "who": 1,
        "t": "Emma, is that ___ grandma in the photo?",
        "opts": [
         {
          "t": "your",
          "why": "Пол спрашивает Эмму: «твоя бабушка» — *your* grandma.",
          "ok": true
         },
         {
          "t": "you",
          "why": "*you* — «ты». «Твоя» — *your*."
         },
         {
          "t": "her",
          "why": "*her* — «её», о ком-то третьем. Пол спрашивает саму Эмму: *your*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, it is. And that's ___ grandad.",
        "opts": [
         {
          "t": "my",
          "why": "Эмма говорит о своём дедушке: *my* grandad.",
          "ok": true
         },
         {
          "t": "me",
          "why": "*me* — «меня, мне». «Мой» — *my*."
         },
         {
          "t": "mine",
          "why": "*mine* стоит без существительного. Перед grandad — *my*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Who's the girl with the cat?"
       },
       {
        "who": 0,
        "t": "That's my cousin Kate with ___ cat, Tiger.",
        "opts": [
         {
          "t": "her",
          "why": "Хозяйка кота — Кейт, она: «её кот» — *her* cat.",
          "ok": true
         },
         {
          "t": "his",
          "why": "Кот — он, но хозяйка — Кейт, она: *her* cat."
         },
         {
          "t": "she",
          "why": "*she* — «она» (кто?). «Её» (чей?) — *her*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Tiger? What a funny name! ___ fur is orange.",
        "opts": [
         {
          "t": "Its",
          "why": "Кот — животное: «его шерсть» — *Its* fur. Апострофа нет.",
          "ok": true
         },
         {
          "t": "It's",
          "why": "*It's* = it is. «Его» о животном — *Its*, без апострофа."
         },
         {
          "t": "Her",
          "why": "*Her* — это о Кейт. А шерсть у кота: *Its* fur."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes! And these are my parents in front of ___ car.",
        "opts": [
         {
          "t": "their",
          "why": "Родители — они: «их машина» — *their* car.",
          "ok": true
         },
         {
          "t": "they're",
          "why": "*they're* = they are. «Их» — *their*."
         },
         {
          "t": "there",
          "why": "*there* — «там». «Их» — *their*."
         }
        ]
       }
      ],
      "why": "Слово «чей» выбираем по хозяину: ты — your, я — my, она — her, животное — its, они — their."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "His, her или their?",
   "say": "Разложи хозяев по столбикам: какое слово «чей» им подходит?",
   "hint": "Он — *his*, она — *her*, они (двое и больше) — *their*.",
   "items": [
    {
     "cols": [
      "his",
      "her",
      "their"
     ],
     "why": "Он — his, она — her, они — their.",
     "cards": [
      {
       "t": "Uncle Tony",
       "c": 0,
       "why": "Дядя — он: *his* car."
      },
      {
       "t": "my grandma",
       "c": 1,
       "why": "Бабушка — она: *her* garden."
      },
      {
       "t": "the twins",
       "c": 2,
       "why": "Близнецы — их двое: *their* room."
      },
      {
       "t": "Derek",
       "c": 0,
       "why": "Дерек — он: *his* bike."
      },
      {
       "t": "Aunt Sue",
       "c": 1,
       "why": "Тётя — она: *her* house."
      },
      {
       "t": "Mum and Dad",
       "c": 2,
       "why": "Мама и папа — они: *their* car."
      }
     ],
     "retry": {
      "cols": [
       "his",
       "her",
       "their"
      ],
      "why": "Он — his, она — her, они — their.",
      "cards": [
       {
        "t": "my grandad",
        "c": 0,
        "why": "Дедушка — он: *his* glasses."
       },
       {
        "t": "Kate",
        "c": 1,
        "why": "Кейт — она: *her* phone."
       },
       {
        "t": "my cousins",
        "c": 2,
        "why": "Двоюродные братья и сёстры — они: *their* school."
       },
       {
        "t": "Mr Smith",
        "c": 0,
        "why": "Мистер Смит — он: *his* son."
       },
       {
        "t": "my sister",
        "c": 1,
        "why": "Сестра — она: *her* friends."
       },
       {
        "t": "Ben and Max",
        "c": 2,
        "why": "Бен и Макс — они: *their* dog."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Замени имя словом «чей»",
   "say": "Образец: This is Kate's bag. → This is her bag.",
   "hint": "Вместо имени хозяина с 's ставим слово «чей»: мальчик, мужчина — *his*, девочка, женщина — *her*, двое и больше — *their*.",
   "items": [
    {
     "src": "Derek's sister is twelve.",
     "answers": [
      "His sister is twelve."
     ],
     "why": "Дерек — он: Derek's sister → *His* sister.",
     "wrong": [
      {
       "a": [
        "Her sister is twelve."
       ],
       "why": "Сестра — она, но хозяин — Дерек, он: *His* sister."
      },
      {
       "a": [
        "He sister is twelve."
       ],
       "why": "*He* — «он» (кто?). «Его» — *His*."
      }
     ],
     "other": "Начни так: His sister …",
     "retry": {
      "src": "Mary's brother is a student.",
      "answers": [
       "Her brother is a student."
      ],
      "why": "Мэри — она: Mary's brother → *Her* brother.",
      "wrong": [
       {
        "a": [
         "His brother is a student."
        ],
        "why": "Брат — он, но хозяйка — Мэри, она: *Her* brother."
       },
       {
        "a": [
         "She brother is a student."
        ],
        "why": "*She* — «она» (кто?). «Её» — *Her*."
       }
      ],
      "other": "Начни так: Her brother …"
     }
    },
    {
     "src": "I like Aunt Sue's garden.",
     "answers": [
      "I like her garden."
     ],
     "why": "Тётя Сью — она: Aunt Sue's garden → *her* garden.",
     "wrong": [
      {
       "a": [
        "I like his garden."
       ],
       "why": "*his* — «его». Тётя — она: *her* garden."
      },
      {
       "a": [
        "I like she garden.",
        "I like hers garden."
       ],
       "why": "Перед существительным garden — *her*."
      }
     ],
     "other": "Начни так: I like … garden.",
     "retry": {
      "src": "I like Uncle Tony's car.",
      "answers": [
       "I like his car."
      ],
      "why": "Дядя Тони — он: Uncle Tony's car → *his* car.",
      "wrong": [
       {
        "a": [
         "I like her car."
        ],
        "why": "*her* — «её». Дядя — он: *his* car."
       },
       {
        "a": [
         "I like he car.",
         "I like him car."
        ],
        "why": "*he* — «он», *him* — «его, ему» (кого?). «Его» (чей?) — *his*."
       }
      ],
      "other": "Начни так: I like … car."
     }
    },
    {
     "src": "Ben and Max's dog is very big.",
     "answers": [
      "Their dog is very big."
     ],
     "why": "Бен и Макс — они: *Their* dog.",
     "wrong": [
      {
       "a": [
        "His dog is very big."
       ],
       "why": "Хозяев двое — Бен и Макс, значит «их»: *Their* dog."
      },
      {
       "a": [
        "They're dog is very big.",
        "There dog is very big."
       ],
       "why": "*They're* = they are, *There* — «там». «Их» — *Their*."
      }
     ],
     "other": "Начни так: Their dog …",
     "retry": {
      "src": "My grandparents' house is in a village.",
      "answers": [
       "Their house is in a village."
      ],
      "why": "Бабушка и дедушка — они: *Their* house.",
      "wrong": [
       {
        "a": [
         "Her house is in a village.",
         "His house is in a village."
        ],
        "why": "Хозяев двое — бабушка и дедушка, значит «их»: *Their* house."
       },
       {
        "a": [
         "They're house is in a village.",
         "There house is in a village."
        ],
        "why": "*They're* = they are, *There* — «там». «Их» — *Their*."
       }
      ],
      "other": "Начни так: Their house …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "Смотри на *хозяина*: он — *his*, она — *her*, предмет или животное — *its*, они — *their*, мы — *our*, я — *my*, ты/вы — *your*. Its — без апострофа.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "Kate lives with her grandparents.",
       "ok": true,
       "why": "Всё верно: Кейт — она, «со своими бабушкой и дедушкой» — *her* grandparents.",
       "brief": "Кейт — она: *her*."
      },
      {
       "s": "Tom and her sister are twins.",
       "ok": false,
       "why": "Близнецы — Том и его сестра. Том — он: Tom and *his* sister are twins.",
       "brief": "Том — он: *his*."
      },
      {
       "s": "The dog is in it's basket.",
       "ok": false,
       "why": "«Свою корзинку» о собаке — *its*, без апострофа: The dog is in *its* basket.",
       "brief": "*its* — без апострофа."
      },
      {
       "s": "We love our new flat.",
       "ok": true,
       "why": "Всё верно: мы — *our* flat.",
       "brief": "Мы — *our*."
      },
      {
       "s": "My cousins and they're parents live in Kazan.",
       "ok": false,
       "why": "they're = they are. «Их родители» — *their* parents.",
       "brief": "«Их» — *their*."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Derek and his dad play football.",
        "ok": true,
        "why": "Всё верно: Дерек — он, «со своим папой» — *his* dad.",
        "brief": "Дерек — он: *his*."
       },
       {
        "s": "Mrs Brown and his husband are teachers.",
        "ok": false,
        "why": "Муж миссис Браун, а она — женщина: Mrs Brown and *her* husband are teachers.",
        "brief": "Миссис Браун — она: *her*."
       },
       {
        "s": "Moscow is famous for it's metro.",
        "ok": false,
        "why": "«Своё метро» о городе — *its*, без апострофа: famous for *its* metro.",
        "brief": "*its* — без апострофа."
       },
       {
        "s": "Are these your keys, Mrs Brown?",
        "ok": true,
        "why": "Всё верно: говорим с миссис Браун — *your* keys.",
        "brief": "Ваши — *your*."
       },
       {
        "s": "The children are in there room.",
        "ok": false,
        "why": "*there* — «там». «Их комната» — *their* room.",
        "brief": "«Их» — *their*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Слово «чей» стоит прямо перед существительным: her brother, our flat.",
   "items": [
    {
     "ru": "Дерек — её двоюродный брат.",
     "words": [
      "Derek",
      "is",
      "her",
      "cousin"
     ],
     "answer": "Derek is her cousin.",
     "why": "*her* стоит прямо перед существительным cousin.",
     "wrong": [
      {
       "a": "Derek is cousin her",
       "why": "Слово «чей» ставится *перед* существительным: her cousin."
      }
     ],
     "other": "Начни с Derek is …",
     "retry": {
      "ru": "Мэри — его тётя.",
      "words": [
       "Mary",
       "is",
       "his",
       "aunt"
      ],
      "answer": "Mary is his aunt.",
      "why": "*his* стоит прямо перед существительным aunt.",
      "wrong": [
       {
        "a": "Mary is aunt his",
        "why": "Слово «чей» ставится *перед* существительным: his aunt."
       }
      ],
      "other": "Начни с Mary is …"
     }
    },
    {
     "ru": "Как зовут твоего брата?",
     "words": [
      "what's",
      "your",
      "brother's",
      "name"
     ],
     "answer": "What's your brother's name?",
     "why": "Вопрос начинается с What's, дальше «чей» — *your* brother's name.",
     "wrong": [
      {
       "a": "your brother's name what's",
       "why": "В вопросе What's стоит первым."
      }
     ],
     "other": "Начни с What's …",
     "retry": {
      "ru": "Как зовут твою собаку?",
      "words": [
       "what's",
       "your",
       "dog's",
       "name"
      ],
      "answer": "What's your dog's name?",
      "why": "Вопрос начинается с What's, дальше «чей» — *your* dog's name.",
      "wrong": [
       {
        "a": "your dog's name what's",
        "why": "В вопросе What's стоит первым."
       }
      ],
      "other": "Начни с What's …"
     }
    },
    {
     "ru": "Наши бабушка и дедушка живут в деревне.",
     "words": [
      "our",
      "grandparents",
      "live",
      "in",
      "a",
      "village"
     ],
     "extra": [
      "we"
     ],
     "answer": "Our grandparents live in a village.",
     "why": "«Наши» — *Our*, прямо перед grandparents.",
     "extraWhy": {
      "we": "*we* — «мы» (кто?). «Наши» (чей?) — *our*."
     },
     "wrong": [
      {
       "a": "grandparents our live in a village",
       "why": "Слово «чей» ставится *перед* существительным: Our grandparents."
      }
     ],
     "other": "Начни с Our grandparents …",
     "retry": {
      "ru": "Их дом очень большой.",
      "words": [
       "their",
       "house",
       "is",
       "very",
       "big"
      ],
      "extra": [
       "they"
      ],
      "answer": "Their house is very big.",
      "why": "«Их» — *Their*, прямо перед house.",
      "extraWhy": {
       "they": "*they* — «они» (кто?). «Их» (чей?) — *their*."
      },
      "wrong": [
       {
        "a": "house their is very big",
        "why": "Слово «чей» ставится *перед* существительным: Their house."
       }
      ],
      "other": "Начни с Their house …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Слова «чей»: my, your, his, her, its, our, their. Смотри, кто хозяин.",
   "items": [
    {
     "q": "Какое слово НЕ отвечает на вопрос «чей?»",
     "cards": [
      {
       "t": "our",
       "why": "*our* — «наш»: our flat."
      },
      {
       "t": "their",
       "why": "*their* — «их»: their car."
      },
      {
       "t": "they",
       "why": "*they* — «они», отвечает на вопрос «кто?». «Их» — their.",
       "ok": true
      },
      {
       "t": "its",
       "why": "*its* — «его, её» о предмете или животном: its tail."
      },
      {
       "t": "my",
       "why": "*my* — «мой»: my bike."
      }
     ],
     "why": "our, their, its, my стоят перед существительным и отвечают на вопрос «чей?», а they — «кто?».",
     "retry": {
      "q": "Какое слово НЕ отвечает на вопрос «чей?»",
      "cards": [
       {
        "t": "his",
        "why": "*his* — «его»: his uncle."
       },
       {
        "t": "your",
        "why": "*your* — «твой, ваш»: your bag."
       },
       {
        "t": "we",
        "why": "*we* — «мы», отвечает на вопрос «кто?». «Наш» — our.",
        "ok": true
       },
       {
        "t": "her",
        "why": "*her* — «её»: her cousin."
       },
       {
        "t": "its",
        "why": "*its* — «его, её» о предмете или животном: its name."
       }
      ],
      "why": "his, your, her, its стоят перед существительным и отвечают на вопрос «чей?», а we — «кто?»."
     }
    },
    {
     "q": "В каком предложении ошибка?",
     "cards": [
      {
       "t": "Kate and her mum are at home.",
       "why": "Верно: Кейт — она, *her* mum."
      },
      {
       "t": "Peter and his dad like football.",
       "why": "Верно: Питер — он, *his* dad."
      },
      {
       "t": "Ann and his brother are twins.",
       "why": "Анна — она, значит *her* brother: Ann and *her* brother are twins.",
       "ok": true
      },
      {
       "t": "The cat and its kittens are asleep.",
       "why": "Верно: кошка — животное, *its* kittens."
      }
     ],
     "why": "Слово «чей» выбираем по хозяину: Kate — her, Peter — his, Ann — her, the cat — its.",
     "retry": {
      "q": "В каком предложении ошибка?",
      "cards": [
       {
        "t": "Mr Smith and his son are in the park.",
        "why": "Верно: мистер Смит — он, *his* son."
       },
       {
        "t": "Lucy and her cousin go to school.",
        "why": "Верно: Люси — она, *her* cousin."
       },
       {
        "t": "My uncle and her wife live in York.",
        "why": "Дядя — он, значит *his* wife: My uncle and *his* wife live in York.",
        "ok": true
       },
       {
        "t": "The twins and their dad are on holiday.",
        "why": "Верно: близнецы — они, *their* dad."
       }
      ],
      "why": "Слово «чей» выбираем по хозяину: Mr Smith — his, Lucy — her, my uncle — his, the twins — their."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Смотри на *хозяина*: он — *his*, она — *her*, предмет или животное — *its*, они — *their*, мы — *our*, я — *my*, ты/вы — *your*. its, their — без апострофа.",
   "items": [
    {
     "s": "My aunt lives with his husband.",
     "bad": 4,
     "fix": [
      "her"
     ],
     "why": "Муж тёти, а тётя — она: «со своим мужем» — *her* husband.",
     "wrong": [
      {
       "a": [
        "hers",
        "she"
       ],
       "why": "Перед существительным husband — *her*."
      }
     ],
     "retry": {
      "s": "My uncle lives with her wife.",
      "bad": 4,
      "fix": [
       "his"
      ],
      "why": "Жена дяди, а дядя — он: «со своей женой» — *his* wife.",
      "wrong": [
       {
        "a": [
         "he",
         "him"
        ],
        "why": "*he* — «он», *him* — «его, ему» (кого?). «Его» (чей?) — *his*."
       }
      ]
     }
    },
    {
     "s": "Is this you ID card?",
     "bad": 2,
     "fix": [
      "your"
     ],
     "why": "*you* — «ты». «Твоё» — *your* ID card.",
     "wrong": [
      {
       "a": [
        "yours"
       ],
       "why": "*yours* стоит без существительного. Перед ID card — *your*."
      }
     ],
     "retry": {
      "s": "We love we new school.",
      "bad": 2,
      "fix": [
       "our"
      ],
      "why": "*we* — «мы». «Наша» — *our* new school.",
      "wrong": [
       {
        "a": [
         "ours"
        ],
        "why": "*ours* стоит без существительного. Перед school — *our*."
       }
      ]
     }
    },
    {
     "s": "The parrot likes it's cage.",
     "bad": 3,
     "fix": [
      "its"
     ],
     "why": "«Свою клетку» о попугае — *its*, без апострофа. it's = it is.",
     "wrong": [
      {
       "a": [
        "his",
        "her"
       ],
       "why": "Попугая мы называем *it*, значит «свою» — *its*."
      }
     ],
     "retry": {
      "s": "My cousins love they're grandma.",
      "bad": 3,
      "fix": [
       "their"
      ],
      "why": "they're = they are. «Свою бабушку» — *their* grandma.",
      "wrong": [
       {
        "a": [
         "there"
        ],
        "why": "*there* — «там». «Их» — *their*."
       }
      ]
     }
    }
   ]
  }
 ]
};
