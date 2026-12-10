/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-possessive-s",
 "grade": 6,
 "group": "10+",
 "module": "Module 1 · Who's who?",
 "topic": "Possessive case ('s)",
 "title": "Possessive 's: Mary's bag, the girls' room, the children's books",
 "video": "10+/10+/Possessive 's vs of/Webinar 10+ 23.10 Possessive 's vs of.mp4",
 "memo": {
  "rule": "Чтобы сказать, *чей* предмет, ставим впереди *хозяина* и добавляем {b:'s}: Mary{b:'s} bag — сумка Мэри. Так говорим о людях и животных.",
  "table": {
   "head": [
    "*Хозяин*",
    "*Как*",
    "*Пример*"
   ],
   "rows": [
    [
     "*один*",
     "+ {b:'s}",
     "my sister{b:'s} room\nкомната моей сестры"
    ],
    [
     "*много*,\nслово на -s",
     "+ {o:'}",
     "the girls{o:'} room\nкомната девочек"
    ],
    [
     "*много*, без -s:\nchildren, men, women",
     "+ {p:'s}",
     "the children{p:'s} books\nкниги детей"
    ]
   ]
  },
  "tables": [
   {
    "title": "Один или много хозяев?",
    "head": [
     "*Один*",
     "*Много*"
    ],
    "rows": [
     [
      "my brother{b:'s} bike\nвелосипед брата",
      "my brothers{o:'} bikes\nвелосипеды братьев"
     ],
     [
      "my cat{b:'s} toy\nигрушка кошки",
      "my cats{o:'} toys\nигрушки кошек"
     ],
     [
      "the man{b:'s} car\nмашина мужчины",
      "the men{p:'s} cars\nмашины мужчин"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "This is Mary bag.",
    "good": "This is Mary's bag.",
    "why": "Без *'s* не видно, что сумка — Мэри."
   },
   {
    "bad": "my parent's car",
    "good": "my parents' car",
    "why": "Родителей двое, слово на -s — только *'*."
   },
   {
    "bad": "the childrens' books",
    "good": "the children's books",
    "why": "children — уже «много», без -s: *'s*."
   }
  ],
  "remember": "Сначала *хозяин*, потом *вещь*: Mary's bag — сумка Мэри. По-русски наоборот!",
  "note": "Не путай: *Mary's bag* — сумка Мэри, а *Mary's tall* = Mary is tall (Мэри высокая).",
  "examples": [
   {
    "en": "This is my grandad's car.",
    "ru": "Это машина моего дедушки."
   },
   {
    "en": "My cousins' house is near the sea.",
    "ru": "Дом моих двоюродных братьев у моря."
   },
   {
    "en": "The children's room is upstairs.",
    "ru": "Детская комната наверху."
   },
   {
    "en": "Where is the dog's ball?",
    "ru": "Где мяч собаки?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "Один хозяин — *'s* (my sister's). Много хозяев, слово на -s — только *'* (my sisters'). children, men, women — *'s* (the children's).",
   "items": [
    {
     "q": "I've got one sister. This is my ___ bike.",
     "opts": [
      {
       "t": "sister's",
       "why": "Сестра одна — добавляем *'s*: my sister's bike.",
       "ok": true
      },
      {
       "t": "sisters'",
       "why": "*sisters'* — «сестёр», их много. А сестра одна: *sister's*."
      },
      {
       "t": "sister",
       "why": "Без *'s* не видно, что велосипед — сестры. Нужно *sister's*."
      }
     ],
     "retry": {
      "q": "I've got one brother. This is my ___ phone.",
      "opts": [
       {
        "t": "brother's",
        "why": "Брат один — добавляем *'s*: my brother's phone.",
        "ok": true
       },
       {
        "t": "brothers'",
        "why": "*brothers'* — «братьев», их много. А брат один: *brother's*."
       },
       {
        "t": "brother",
        "why": "Без *'s* не видно, что телефон — брата. Нужно *brother's*."
       }
      ]
     }
    },
    {
     "q": "Ben and Max are twins. The ___ room is very big.",
     "opts": [
      {
       "t": "twins'",
       "why": "Близнецов двое, слово на -s — только апостроф: the twins' room.",
       "ok": true
      },
      {
       "t": "twin's",
       "why": "*twin's* — «одного близнеца». А комната у двоих: *twins'*."
      },
      {
       "t": "twins's",
       "why": "Если слово уже кончается на -s и хозяев много, второе s не пишем: *twins'*."
      }
     ],
     "retry": {
      "q": "Kate and Ann are my cousins. My ___ flat is in London.",
      "opts": [
       {
        "t": "cousins'",
        "why": "Двоюродных сестёр две, слово на -s — только апостроф: my cousins' flat.",
        "ok": true
       },
       {
        "t": "cousin's",
        "why": "*cousin's* — «одной сестры». А квартира у обеих: *cousins'*."
       },
       {
        "t": "cousins's",
        "why": "Если слово уже кончается на -s и хозяев много, второе s не пишем: *cousins'*."
       }
      ]
     }
    },
    {
     "q": "Look at the ___ toys! They're all over the floor.",
     "opts": [
      {
       "t": "children's",
       "why": "*children* — уже «много», на -s не кончается: добавляем *'s*.",
       "ok": true
      },
      {
       "t": "childrens'",
       "why": "У слова children нет окончания -s, поэтому апостроф после s не ставим: *children's*."
      },
      {
       "t": "childs'",
       "why": "Слова childs нет. Много детей — *children*, их игрушки — *children's*."
      }
     ],
     "retry": {
      "q": "Dad goes to the shop to buy ___ shoes.",
      "opts": [
       {
        "t": "men's",
        "why": "*men* — уже «много», на -s не кончается: добавляем *'s*: men's shoes — мужская обувь.",
        "ok": true
       },
       {
        "t": "mens'",
        "why": "У слова men нет окончания -s, поэтому апостроф после s не ставим: *men's*."
       },
       {
        "t": "mans'",
        "why": "Слова mans нет. Много мужчин — *men*, их обувь — *men's*."
       }
      ]
     }
    },
    {
     "q": "Our ___ name is Rex. He's a big brown dog.",
     "opts": [
      {
       "t": "dog's",
       "why": "Собака одна — *'s*: our dog's name.",
       "ok": true
      },
      {
       "t": "dogs'",
       "why": "*dogs'* — «собак», их много. А собака одна: *dog's*."
      },
      {
       "t": "dogs",
       "why": "*dogs* — просто «собаки». «Имя собаки» — *dog's* name."
      }
     ],
     "retry": {
      "q": "My ___ name is Tiger. She's a grey cat.",
      "opts": [
       {
        "t": "cat's",
        "why": "Кошка одна — *'s*: my cat's name.",
        "ok": true
       },
       {
        "t": "cats'",
        "why": "*cats'* — «кошек», их много. А кошка одна: *cat's*."
       },
       {
        "t": "cats",
        "why": "*cats* — просто «кошки». «Имя кошки» — *cat's* name."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Один хозяин или много?",
   "say": "Разложи по столбикам: сколько хозяев?",
   "hint": "*'s* после слова в ед. ч. — хозяин один. *'* после -s — хозяев много. children's, men's, women's — тоже много.",
   "items": [
    {
     "cols": [
      "Один хозяин",
      "Много хозяев"
     ],
     "why": "'s — обычно один хозяин; s' и children's, men's, women's — много.",
     "cards": [
      {
       "t": "my brother's",
       "c": 0,
       "why": "*brother's* — у одного брата."
      },
      {
       "t": "my brothers'",
       "c": 1,
       "why": "*brothers'* — у нескольких братьев: -s и апостроф."
      },
      {
       "t": "the children's",
       "c": 1,
       "why": "*children* — это много детей, поэтому children's — много хозяев."
      },
      {
       "t": "the girl's",
       "c": 0,
       "why": "*girl's* — у одной девочки."
      },
      {
       "t": "the girls'",
       "c": 1,
       "why": "*girls'* — у нескольких девочек."
      },
      {
       "t": "my aunt's",
       "c": 0,
       "why": "*aunt's* — у одной тёти."
      }
     ],
     "retry": {
      "cols": [
       "Один хозяин",
       "Много хозяев"
      ],
      "why": "'s — обычно один хозяин; s' и children's, men's, women's — много.",
      "cards": [
       {
        "t": "my cousin's",
        "c": 0,
        "why": "*cousin's* — у одного двоюродного брата."
       },
       {
        "t": "my cousins'",
        "c": 1,
        "why": "*cousins'* — у нескольких: -s и апостроф."
       },
       {
        "t": "the women's",
        "c": 1,
        "why": "*women* — это много женщин, поэтому women's — много хозяев."
       },
       {
        "t": "the boy's",
        "c": 0,
        "why": "*boy's* — у одного мальчика."
       },
       {
        "t": "the boys'",
        "c": 1,
        "why": "*boys'* — у нескольких мальчиков."
       },
       {
        "t": "my uncle's",
        "c": 0,
        "why": "*uncle's* — у одного дяди."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово с апострофом",
   "say": "Впиши слово из скобок в нужной форме.",
   "hint": "Один хозяин — *'s* (my sister's). Много хозяев, слово на -s — только *'* (my sisters'). children, men, women — *'s* (the children's).",
   "items": [
    {
     "q": "This is my ___ car. He drives it every day. (uncle)",
     "answers": [
      "uncle's"
     ],
     "why": "Дядя один — добавляем *'s*: my uncle's car.",
     "wrong": [
      {
       "a": [
        "uncles'"
       ],
       "why": "*uncles'* — «дядей», их много. Дядя один: *uncle's*."
      },
      {
       "a": [
        "uncle",
        "uncles"
       ],
       "why": "Нужен знак принадлежности: *uncle's* car."
      }
     ],
     "other": "Дядя один. Что добавить к слову uncle?",
     "retry": {
      "q": "This is my ___ garden. She loves flowers. (grandma)",
      "answers": [
       "grandma's"
      ],
      "why": "Бабушка одна — добавляем *'s*: my grandma's garden.",
      "wrong": [
       {
        "a": [
         "grandmas'"
        ],
        "why": "*grandmas'* — «бабушек», их много. Бабушка одна: *grandma's*."
       },
       {
        "a": [
         "grandma",
         "grandmas"
        ],
        "why": "Нужен знак принадлежности: *grandma's* garden."
       }
      ],
      "other": "Бабушка одна. Что добавить к слову grandma?"
     }
    },
    {
     "q": "My parents have got a new car. My ___ car is red. (parents)",
     "answers": [
      "parents'"
     ],
     "why": "Родителей двое, слово на -s — только апостроф: *parents'*.",
     "wrong": [
      {
       "a": [
        "parent's"
       ],
       "why": "*parent's* — «одного родителя». Их двое: *parents'*."
      },
      {
       "a": [
        "parents's"
       ],
       "why": "После -s во мн. ч. второе s не пишем: *parents'*."
      },
      {
       "a": [
        "parents"
       ],
       "why": "Нужен апостроф: *parents'* car."
      }
     ],
     "other": "Родителей двое, слово кончается на -s. Что добавить?",
     "retry": {
      "q": "Ben and Max have got a tent. The ___ tent is green. (boys)",
      "answers": [
       "boys'"
      ],
      "why": "Мальчиков двое, слово на -s — только апостроф: *boys'*.",
      "wrong": [
       {
        "a": [
         "boy's"
        ],
        "why": "*boy's* — «одного мальчика». Их двое: *boys'*."
       },
       {
        "a": [
         "boys's"
        ],
        "why": "После -s во мн. ч. второе s не пишем: *boys'*."
       },
       {
        "a": [
         "boys"
        ],
        "why": "Нужен апостроф: *boys'* tent."
       }
      ],
      "other": "Мальчиков двое, слово кончается на -s. Что добавить?"
     }
    },
    {
     "q": "The ___ books are on the shelf. (children)",
     "answers": [
      "children's"
     ],
     "why": "*children* не кончается на -s — добавляем *'s*: children's books.",
     "wrong": [
      {
       "a": [
        "childrens'"
       ],
       "why": "У children нет -s на конце, апостроф после s не ставим: *children's*."
      },
      {
       "a": [
        "children",
        "childrens"
       ],
       "why": "Нужен знак принадлежности: *children's* books."
      }
     ],
     "other": "children — уже «много», но без -s. Что добавить?",
     "retry": {
      "q": "Mum is looking at the ___ clothes. She wants a new dress. (women)",
      "answers": [
       "women's"
      ],
      "why": "*women* не кончается на -s — добавляем *'s*: women's clothes — женская одежда.",
      "wrong": [
       {
        "a": [
         "womens'"
        ],
        "why": "У women нет -s на конце, апостроф после s не ставим: *women's*."
       },
       {
        "a": [
         "women",
         "womens"
        ],
        "why": "Нужен знак принадлежности: *women's* clothes."
       }
      ],
      "other": "women — уже «много», но без -s. Что добавить?"
     }
    },
    {
     "q": "Our hamster is small. The ___ cage is in my room. (hamster)",
     "answers": [
      "hamster's"
     ],
     "why": "Хомяк один — *'s*: the hamster's cage. О животных тоже говорим с 's.",
     "wrong": [
      {
       "a": [
        "hamsters'"
       ],
       "why": "*hamsters'* — «хомяков», их много. Хомяк один: *hamster's*."
      },
      {
       "a": [
        "hamster",
        "hamsters"
       ],
       "why": "Нужен знак принадлежности: *hamster's* cage."
      }
     ],
     "other": "Хомяк один. Что добавить к слову hamster?",
     "retry": {
      "q": "We've got a parrot. The ___ name is Polly. (parrot)",
      "answers": [
       "parrot's"
      ],
      "why": "Попугай один — *'s*: the parrot's name. О животных тоже говорим с 's.",
      "wrong": [
       {
        "a": [
         "parrots'"
        ],
        "why": "*parrots'* — «попугаев», их много. Попугай один: *parrot's*."
       },
       {
        "a": [
         "parrot",
         "parrots"
        ],
        "why": "Нужен знак принадлежности: *parrot's* name."
       }
      ],
      "other": "Попугай один. Что добавить к слову parrot?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Чьё это?",
   "hint": "Один хозяин — *'s* (my sister's). Много хозяев, слово на -s — только *'* (my sisters'). children, men, women — *'s* (the children's).",
   "items": [
    {
     "names": [
      "Lisa",
      "Sam"
     ],
     "scene": "После семейного праздника у бабушки в прихожей остались вещи гостей. Лиза и Сэм разбираются, где чьё.",
     "lines": [
      {
       "who": 0,
       "t": "Sam, whose coat is this? Is it ___ coat?",
       "opts": [
        {
         "t": "Dad's",
         "why": "Папа один — *Dad's* coat.",
         "ok": true
        },
        {
         "t": "Dads'",
         "why": "*Dads'* — «пап», как будто их много. Папа один: *Dad's*."
        },
        {
         "t": "Dad",
         "why": "Без *'s* не видно, что пальто папино: *Dad's* coat."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, Dad's coat is black. It's ___ coat. She loves red.",
       "opts": [
        {
         "t": "Aunt Sue's",
         "why": "Тётя Сью одна — *'s*: Aunt Sue's coat.",
         "ok": true
        },
        {
         "t": "Aunt Sues'",
         "why": "Тётя одна, её имя — Sue. Добавляем *'s*: Aunt Sue's."
        },
        {
         "t": "Aunt Sue",
         "why": "Без *'s* не видно, что пальто тёти: *Aunt Sue's* coat."
        }
       ]
      },
      {
       "who": 0,
       "t": "And these two scarves?"
      },
      {
       "who": 1,
       "t": "They're the ___ scarves. Ben and Max always wear them.",
       "opts": [
        {
         "t": "twins'",
         "why": "Близнецов двое, слово на -s — только апостроф: the twins' scarves.",
         "ok": true
        },
        {
         "t": "twin's",
         "why": "*twin's* — «одного близнеца». А их двое: *twins'*."
        },
        {
         "t": "twins's",
         "why": "После -s во мн. ч. второе s не пишем: *twins'*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And these little hats? They're the ___ hats — Polly and Jack wear them.",
       "opts": [
        {
         "t": "children's",
         "why": "*children* — без -s, добавляем *'s*: the children's hats.",
         "ok": true
        },
        {
         "t": "childrens'",
         "why": "У children нет -s на конце: *children's*."
        },
        {
         "t": "child's",
         "why": "*child's* — «одного ребёнка», а детей двое — Полли и Джек: *children's*."
        }
       ]
      }
     ],
     "why": "Один хозяин — Dad's, Aunt Sue's; много на -s — twins'; children — children's.",
     "retry": {
      "names": [
       "Kate",
       "Derek"
      ],
      "scene": "Кейт и её двоюродный брат Дерек убирают велосипеды в гараж.",
      "lines": [
       {
        "who": 0,
        "t": "Derek, is this blue bike ___ bike?",
        "opts": [
         {
          "t": "Mum's",
          "why": "Мама одна — *Mum's* bike.",
          "ok": true
         },
         {
          "t": "Mums'",
          "why": "*Mums'* — «мам», как будто их много. Мама одна: *Mum's*."
         },
         {
          "t": "Mum",
          "why": "Без *'s* не видно, что велосипед мамин: *Mum's* bike."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, it's ___ bike. He rides it to work.",
        "opts": [
         {
          "t": "Uncle Tony's",
          "why": "Дядя Тони один — *'s*: Uncle Tony's bike.",
          "ok": true
         },
         {
          "t": "Uncle Tonys'",
          "why": "Дядя один, его имя — Tony. Добавляем *'s*: Uncle Tony's."
         },
         {
          "t": "Uncle Tony",
          "why": "Без *'s* не видно, что велосипед дяди: *Uncle Tony's* bike."
         }
        ]
       },
       {
        "who": 0,
        "t": "And these two small bikes?"
       },
       {
        "who": 1,
        "t": "They're my ___ bikes. Lily and Ann are seven.",
        "opts": [
         {
          "t": "sisters'",
          "why": "Сестёр две, слово на -s — только апостроф: my sisters' bikes.",
          "ok": true
         },
         {
          "t": "sister's",
          "why": "*sister's* — «одной сестры». А их две: *sisters'*."
         },
         {
          "t": "sisters's",
          "why": "После -s во мн. ч. второе s не пишем: *sisters'*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And the little helmets on the shelf? Are they the ___ helmets too?",
        "opts": [
         {
          "t": "children's",
          "why": "*children* — без -s, добавляем *'s*: the children's helmets — детские шлемы.",
          "ok": true
         },
         {
          "t": "childrens'",
          "why": "У children нет -s на конце: *children's*."
         },
         {
          "t": "child's",
          "why": "*child's* — «одного ребёнка», а шлемы у нескольких детей: *children's*."
         }
        ]
       }
      ],
      "why": "Один хозяин — Mum's, Uncle Tony's; много на -s — sisters'; children — children's."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где 's значит «чей»?",
   "hint": "Если после слова с 's идёт предмет или человек (Anna's dad) — это «чей». Если 's = is (Anna's happy = Anna is happy) — не отмечай.",
   "items": [
    {
     "task": "Нажми на все слова, где 's или ' значит «чей».",
     "text": "Anna's dad is a pilot. He's often away, but Anna's happy because her grandparents' house is next door. Their dog's name is Rex, and it's very friendly.",
     "ok": [
      0,
      13,
      19
     ],
     "notes": {
      "0": "*Anna's* dad — папа Анны.",
      "5": "*He's* = He is — «он», а не «чей».",
      "9": "*Anna's* happy = Anna is happy. Тут 's — это is.",
      "13": "*grandparents'* house — дом бабушки и дедушки, их двое: только апостроф.",
      "19": "*dog's* name — имя собаки.",
      "24": "*it's* = it is."
     },
     "why": "'s значит «чей», когда после него идёт то, что принадлежит: Anna's dad, the dog's name. А He's, it's, Anna's happy — это is.",
     "retry": {
      "task": "Нажми на все слова, где 's или ' значит «чей».",
      "text": "Jim's sister is ten. She's very clever. The children's room is upstairs, and Jim's there now with his cousins' cat.",
      "ok": [
       0,
       8,
       18
      ],
      "notes": {
       "0": "*Jim's* sister — сестра Джима.",
       "4": "*She's* = She is.",
       "8": "*children's* room — комната детей.",
       "13": "*Jim's* there = Jim is there. Тут 's — это is.",
       "18": "*cousins'* cat — кошка двоюродных братьев: их несколько, только апостроф."
      },
      "why": "'s значит «чей», когда после него идёт то, что принадлежит: Jim's sister, the children's room. А She's, Jim's there — это is."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Образец: My aunt has got a cat. → It's my aunt's cat.",
   "hint": "Один хозяин — *'s* (my sister's). Много хозяев, слово на -s — только *'* (my sisters'). children, men, women — *'s* (the children's).",
   "items": [
    {
     "src": "My cousins have got a dog.",
     "task": "It's my … dog.",
     "answers": [
      "It's my cousins' dog.",
      "It is my cousins' dog."
     ],
     "why": "Двоюродных братьев несколько, слово на -s — только апостроф: my *cousins'* dog.",
     "wrong": [
      {
       "a": [
        "It's my cousin's dog.",
        "It is my cousin's dog."
       ],
       "why": "*cousin's* — «одного». А cousins — много: *cousins'*."
      },
      {
       "a": [
        "It's my cousins's dog."
       ],
       "why": "После -s во мн. ч. второе s не пишем: *cousins'*."
      }
     ],
     "other": "Начни так: It's my cousins' …",
     "retry": {
      "src": "My grandparents have got a house.",
      "task": "It's my … house.",
      "answers": [
       "It's my grandparents' house.",
       "It is my grandparents' house."
      ],
      "why": "Бабушка и дедушка — двое, слово на -s — только апостроф: my *grandparents'* house.",
      "wrong": [
       {
        "a": [
         "It's my grandparent's house.",
         "It is my grandparent's house."
        ],
        "why": "*grandparent's* — «одного». А их двое: *grandparents'*."
       },
       {
        "a": [
         "It's my grandparents's house."
        ],
        "why": "После -s во мн. ч. второе s не пишем: *grandparents'*."
       }
      ],
      "other": "Начни так: It's my grandparents' …"
     }
    },
    {
     "src": "My uncle has got a boat.",
     "task": "It's my … boat.",
     "answers": [
      "It's my uncle's boat.",
      "It is my uncle's boat."
     ],
     "why": "Дядя один — *'s*: my *uncle's* boat.",
     "wrong": [
      {
       "a": [
        "It's my uncles' boat."
       ],
       "why": "*uncles'* — «дядей», много. Дядя один: *uncle's*."
      },
      {
       "a": [
        "It's my uncle boat."
       ],
       "why": "Нужно *'s*: my uncle's boat."
      }
     ],
     "other": "Начни так: It's my uncle's …",
     "retry": {
      "src": "My sister has got a laptop.",
      "task": "It's my … laptop.",
      "answers": [
       "It's my sister's laptop.",
       "It is my sister's laptop."
      ],
      "why": "Сестра одна — *'s*: my *sister's* laptop.",
      "wrong": [
       {
        "a": [
         "It's my sisters' laptop."
        ],
        "why": "*sisters'* — «сестёр», много. Сестра одна: *sister's*."
       },
       {
        "a": [
         "It's my sister laptop."
        ],
        "why": "Нужно *'s*: my sister's laptop."
       }
      ],
      "other": "Начни так: It's my sister's …"
     }
    },
    {
     "src": "The children have got a tree house.",
     "task": "It's the … tree house.",
     "answers": [
      "It's the children's tree house.",
      "It is the children's tree house."
     ],
     "why": "*children* без -s на конце — *'s*: the *children's* tree house.",
     "wrong": [
      {
       "a": [
        "It's the childrens' tree house."
       ],
       "why": "У children нет -s на конце: *children's*."
      },
      {
       "a": [
        "It's the children tree house."
       ],
       "why": "Нужно *'s*: the children's tree house."
      }
     ],
     "other": "Начни так: It's the children's …",
     "retry": {
      "src": "The women have got a car.",
      "task": "It's the … car.",
      "answers": [
       "It's the women's car.",
       "It is the women's car."
      ],
      "why": "*women* без -s на конце — *'s*: the *women's* car.",
      "wrong": [
       {
        "a": [
         "It's the womens' car."
        ],
        "why": "У women нет -s на конце: *women's*."
       },
       {
        "a": [
         "It's the women car."
        ],
        "why": "Нужно *'s*: the women's car."
       }
      ],
      "other": "Начни так: It's the women's …"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини с переводом",
   "hint": "Смотри, где апостроф: *brother's* — у одного, *brothers'* — у нескольких. *children's* — у детей.",
   "items": [
    {
     "pairs": [
      {
       "l": "my brother's friends",
       "r": "друзья моего брата",
       "why": "*brother's* — один брат."
      },
      {
       "l": "my brothers' friends",
       "r": "друзья моих братьев",
       "why": "*brothers'* — братьев несколько."
      },
      {
       "l": "the girl's dog",
       "r": "собака девочки",
       "why": "*girl's* — одна девочка."
      },
      {
       "l": "the girls' dog",
       "r": "собака девочек",
       "why": "*girls'* — девочек несколько."
      },
      {
       "l": "the child's toys",
       "r": "игрушки ребёнка",
       "why": "*child's* — один ребёнок."
      },
      {
       "l": "the children's toys",
       "r": "игрушки детей",
       "why": "*children's* — детей много."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "my sister's room",
        "r": "комната моей сестры",
        "why": "*sister's* — одна сестра."
       },
       {
        "l": "my sisters' room",
        "r": "комната моих сестёр",
        "why": "*sisters'* — сестёр несколько."
       },
       {
        "l": "the boy's ball",
        "r": "мяч мальчика",
        "why": "*boy's* — один мальчик."
       },
       {
        "l": "the boys' ball",
        "r": "мяч мальчиков",
        "why": "*boys'* — мальчиков несколько."
       },
       {
        "l": "the man's coat",
        "r": "пальто мужчины",
        "why": "*man's* — один мужчина."
       },
       {
        "l": "the men's coats",
        "r": "пальто мужчин",
        "why": "*men's* — мужчин много."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "Один хозяин — *'s* (my sister's). Много хозяев, слово на -s — только *'* (my sisters'). children, men, women — *'s* (the children's).",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "This is my grandad's chair.",
       "ok": true,
       "why": "Всё верно: дедушка один — *grandad's*.",
       "brief": "Один — *'s*."
      },
      {
       "s": "My parent's flat is big.",
       "ok": false,
       "why": "Родителей двое: My *parents'* flat is big.",
       "brief": "Двое — *parents'*."
      },
      {
       "s": "The children's bikes are new.",
       "ok": true,
       "why": "Всё верно: children без -s — *children's*.",
       "brief": "children — *'s*."
      },
      {
       "s": "Where is Kate bag?",
       "ok": false,
       "why": "Нужен знак принадлежности: Where is *Kate's* bag?",
       "brief": "Нужно *Kate's*."
      },
      {
       "s": "The twins's room is upstairs.",
       "ok": false,
       "why": "После -s во мн. ч. второе s не пишем: The *twins'* room.",
       "brief": "Только апостроф: *twins'*."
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
        "s": "My aunt's dog is very friendly.",
        "ok": true,
        "why": "Всё верно: тётя одна — *aunt's*.",
        "brief": "Одна — *'s*."
       },
       {
        "s": "My grandparent's house is old.",
        "ok": false,
        "why": "Бабушка и дедушка — двое: My *grandparents'* house.",
        "brief": "Двое — *grandparents'*."
       },
       {
        "s": "This is a women's magazine.",
        "ok": true,
        "why": "Всё верно: women без -s — *women's*.",
        "brief": "women — *'s*."
       },
       {
        "s": "Is this Tom phone?",
        "ok": false,
        "why": "Нужен знак принадлежности: Is this *Tom's* phone?",
        "brief": "Нужно *Tom's*."
       },
       {
        "s": "The childrens' room is small.",
        "ok": false,
        "why": "У children нет -s на конце: The *children's* room.",
        "brief": "Нужно *children's*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Сначала хозяин с 's или ', потом то, что ему принадлежит.",
   "items": [
    {
     "ru": "Это комната моих сестёр.",
     "words": [
      "this",
      "is",
      "my",
      "sisters'",
      "room"
     ],
     "answer": "This is my sisters' room.",
     "why": "Хозяева (sisters') — впереди, потом room.",
     "wrong": [
      {
       "a": "this is room my sisters'",
       "why": "Хозяин стоит *перед* вещью: my sisters' room."
      }
     ],
     "other": "Начни с This is my …",
     "retry": {
      "ru": "Это машина моих родителей.",
      "words": [
       "this",
       "is",
       "my",
       "parents'",
       "car"
      ],
      "answer": "This is my parents' car.",
      "why": "Хозяева (parents') — впереди, потом car.",
      "wrong": [
       {
        "a": "this is car my parents'",
        "why": "Хозяин стоит *перед* вещью: my parents' car."
       }
      ],
      "other": "Начни с This is my …"
     }
    },
    {
     "ru": "Дядя Тони — папа моего друга.",
     "words": [
      "Uncle",
      "Tony",
      "is",
      "my",
      "friend's",
      "dad"
     ],
     "extra": [
      "friends'"
     ],
     "answer": "Uncle Tony is my friend's dad.",
     "why": "Друг один — *friend's*, а хозяин стоит перед словом dad.",
     "extraWhy": {
      "friends'": "*friends'* — «друзей», их много. Друг один: *friend's*."
     },
     "wrong": [
      {
       "a": "Uncle Tony is my dad friend's",
       "why": "Хозяин стоит *перед* тем, кто ему кем-то приходится: my friend's dad."
      }
     ],
     "other": "Начни с Uncle Tony is my …",
     "retry": {
      "ru": "Мэри — сестра моей мамы.",
      "words": [
       "Mary",
       "is",
       "my",
       "mum's",
       "sister"
      ],
      "extra": [
       "mums'"
      ],
      "answer": "Mary is my mum's sister.",
      "why": "Мама одна — *mum's*, а хозяин стоит перед словом sister.",
      "extraWhy": {
       "mums'": "*mums'* — «мам», их много. Мама одна: *mum's*."
      },
      "wrong": [
       {
        "a": "Mary is my sister mum's",
        "why": "Хозяин стоит *перед* тем, кто ему кем-то приходится: my mum's sister."
       }
      ],
      "other": "Начни с Mary is my …",
      "alt": [
       "My mum's sister is Mary."
      ]
     },
     "alt": [
      "My friend's dad is Uncle Tony."
     ]
    },
    {
     "ru": "Где книги детей?",
     "words": [
      "where",
      "are",
      "the",
      "children's",
      "books"
     ],
     "answer": "Where are the children's books?",
     "why": "Вопрос начинается с Where are, дальше хозяева *children's* и books.",
     "wrong": [
      {
       "a": "where are the books children's",
       "why": "Хозяин стоит *перед* вещью: the children's books."
      }
     ],
     "other": "Начни с Where are …",
     "retry": {
      "ru": "Где игрушки собаки?",
      "words": [
       "where",
       "are",
       "the",
       "dog's",
       "toys"
      ],
      "answer": "Where are the dog's toys?",
      "why": "Вопрос начинается с Where are, дальше хозяин *dog's* и toys.",
      "wrong": [
       {
        "a": "where are the toys dog's",
        "why": "Хозяин стоит *перед* вещью: the dog's toys."
       }
      ],
      "other": "Начни с Where are …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Один хозяин — *'s* (my sister's). Много хозяев, слово на -s — только *'* (my sisters'). children, men, women — *'s* (the children's).",
   "items": [
    {
     "s": "This is my parents's car.",
     "bad": 3,
     "fix": [
      "parents'"
     ],
     "why": "Родителей двое, слово на -s — только апостроф: *parents'*.",
     "wrong": [
      {
       "a": [
        "parent's"
       ],
       "why": "*parent's* — «одного родителя». Их двое: *parents'*."
      }
     ],
     "retry": {
      "s": "These are my cousins's bikes.",
      "bad": 3,
      "fix": [
       "cousins'"
      ],
      "why": "Двоюродных братьев несколько, слово на -s — только апостроф: *cousins'*.",
      "wrong": [
       {
        "a": [
         "cousin's"
        ],
        "why": "*cousin's* — «одного». А велосипеды у нескольких: *cousins'*."
       }
      ]
     }
    },
    {
     "s": "The childrens' room is upstairs.",
     "bad": 1,
     "fix": [
      "children's"
     ],
     "why": "У children нет -s на конце — добавляем *'s*: children's.",
     "wrong": [
      {
       "a": [
        "childs'",
        "child's"
       ],
       "why": "Детей много — *children*, их комната — *children's*."
      }
     ],
     "retry": {
      "s": "Dad likes the mens' shirts in this shop.",
      "bad": 3,
      "fix": [
       "men's"
      ],
      "why": "У men нет -s на конце — добавляем *'s*: men's.",
      "wrong": [
       {
        "a": [
         "mans'",
         "man's"
        ],
        "why": "Рубашки мужские, для мужчин — *men*, значит *men's*."
       }
      ]
     }
    },
    {
     "s": "My uncle car is very old.",
     "bad": 1,
     "fix": [
      "uncle's"
     ],
     "why": "Нужен знак принадлежности: My *uncle's* car — машина дяди.",
     "wrong": [
      {
       "a": [
        "uncles'",
        "uncles"
       ],
       "why": "Дядя один — *uncle's*."
      }
     ],
     "retry": {
      "s": "Where is Kate phone?",
      "bad": 2,
      "fix": [
       "Kate's"
      ],
      "why": "Нужен знак принадлежности: *Kate's* phone — телефон Кейт.",
      "wrong": [
       {
        "a": [
         "Kates'",
         "Kates"
        ],
        "why": "Кейт одна — *Kate's*."
       }
      ]
     }
    }
   ]
  }
 ]
};
