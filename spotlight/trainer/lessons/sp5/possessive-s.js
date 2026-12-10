/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-possessive-s",
 "grade": 5,
 "group": "10+",
 "module": "Module 4 · Family ties",
 "topic": "Possessive case ('s)",
 "title": "Possessive 's: Tom's, the boys', the door of the house",
 "video": "10+/10+/Possessive 's vs of/Webinar 10+ 23.10 Possessive 's vs of.mp4",
 "memo": {
  "rule": "Чтобы сказать, *чей* предмет, ставим впереди *хозяина* и добавляем *'s*: Tom{b:'s} bike — велосипед Тома. Если «хозяин» — предмет, говорим через *of*.",
  "table": {
   "head": [
    "Хозяин",
    "Пример"
   ],
   "rows": [
    [
     "*один*\n+ {b:'s}",
     "my brother{b:'s} bike\nвелосипед брата"
    ],
    [
     "*много*, на -s\n+ {o:'}",
     "my parents{o:'} car\nмашина родителей"
    ],
    [
     "*много*, без -s\n(children, men, women)\n+ {p:'s}",
     "the children{p:'s} room\nкомната детей"
    ]
   ]
  },
  "tables": [
   {
    "title": "Люди — 's, предметы — of",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Люди, животные",
      "Kate{b:'s} bag\nсумка Кейт"
     ],
     [
      "Предметы",
      "the windows *of* the house\nокна дома"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "my parent's car",
    "good": "my parents' car",
    "why": "Родителей двое, слово на -s — только апостроф."
   },
   {
    "bad": "the childrens' toys",
    "good": "the children's toys",
    "why": "children и так «много», без -s — добавляем 's."
   },
   {
    "bad": "the car of my dad",
    "good": "my dad's car",
    "why": "Хозяин — человек: 's, и хозяин впереди."
   }
  ],
  "remember": "Сначала *хозяин*, потом *вещь*: Tom's bike — велосипед Тома. По-русски наоборот!",
  "note": "Не путай: *Tom's bike* — велосипед Тома, а *Tom's at school* — это Tom is at school (Том в школе).",
  "examples": [
   {
    "en": "This is my sister's room.",
    "ru": "Это комната моей сестры."
   },
   {
    "en": "My grandparents' house is very old.",
    "ru": "Дом моих бабушки и дедушки очень старый."
   },
   {
    "en": "The children's toys are on the floor.",
    "ru": "Детские игрушки лежат на полу."
   },
   {
    "en": "The windows of the house are big.",
    "ru": "Окна дома большие."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "say": "Посмотри: хозяин один или их много? Слово кончается на -s?",
   "hint": "Хозяин один — *'s* (my sister's). Хозяев много и слово на -s — только *'* (my sisters'). children, men, women — *'s* (the children's). Предмет — через *of* (the door of the house).",
   "items": [
    {
     "q": "I've got one sister. This is my ___ room.",
     "opts": [
      {
       "t": "sister's",
       "why": "Сестра одна — *'s*: my sister's room.",
       "ok": true
      },
      {
       "t": "sisters'",
       "why": "sisters' — когда сестёр много. А сестра одна: *sister's*."
      },
      {
       "t": "sister",
       "why": "Без 's непонятно, что комната — её. Нужно *sister's*."
      }
     ],
     "retry": {
      "q": "I've got one brother. This is my ___ bike.",
      "opts": [
       {
        "t": "brother's",
        "why": "Брат один — *'s*: my brother's bike.",
        "ok": true
       },
       {
        "t": "brothers'",
        "why": "brothers' — когда братьев много. А брат один: *brother's*."
       },
       {
        "t": "brother",
        "why": "Без 's непонятно, что велосипед — его. Нужно *brother's*."
       }
      ]
     }
    },
    {
     "q": "My grandparents live in the country. I love my ___ garden.",
     "opts": [
      {
       "t": "grandparents'",
       "why": "Бабушка и дедушка — grandparents, на -s: только *'*.",
       "ok": true
      },
      {
       "t": "grandparent's",
       "why": "grandparent's — про одного человека. Их двое: *grandparents'*."
      },
      {
       "t": "grandparents's",
       "why": "Если слово уже кончается на -s (их много), добавляем только апостроф: *grandparents'*."
      }
     ],
     "retry": {
      "q": "My cousins have got a dog. It's my ___ dog.",
      "opts": [
       {
        "t": "cousins'",
        "why": "Кузенов несколько — cousins, на -s: только *'*.",
        "ok": true
       },
       {
        "t": "cousin's",
        "why": "cousin's — про одного. Их несколько: *cousins'*."
       },
       {
        "t": "cousins's",
        "why": "Если слово уже кончается на -s (их много), добавляем только апостроф: *cousins'*."
       }
      ]
     }
    },
    {
     "q": "The ___ toys are on the floor.",
     "opts": [
      {
       "t": "children's",
       "why": "children — «дети», без -s. Добавляем *'s*: children's.",
       "ok": true
      },
      {
       "t": "childrens'",
       "why": "У children нет -s на конце, поэтому не childrens', а *children's*."
      },
      {
       "t": "childrens",
       "why": "Нет апострофа, и у children не бывает -s: *children's*."
      }
     ],
     "retry": {
      "q": "The ___ coats are in the hall.",
      "opts": [
       {
        "t": "men's",
        "why": "men — «мужчины», без -s. Добавляем *'s*: men's.",
        "ok": true
       },
       {
        "t": "mens'",
        "why": "У men нет -s на конце, поэтому не mens', а *men's*."
       },
       {
        "t": "mans'",
        "why": "Много мужчин — men (не mans). И добавляем *'s*: men's."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Как сказать «чей»?",
   "say": "Стрелка показывает: хозяин → его вещь. Как их соединить?",
   "hint": "Хозяин один — *'s* (my sister's). Хозяев много и слово на -s — только *'* (my sisters'). children, men, women — *'s* (the children's). Предмет — через *of* (the door of the house).",
   "items": [
    {
     "cols": [
      "+ 's",
      "+ ' (только апостроф)",
      "of (предмет)"
     ],
     "why": "Один хозяин и children, men, women — 's; много на -s — '; предметы — of.",
     "cards": [
      {
       "t": "Kate → dog",
       "c": 0,
       "why": "Kate — одна: *Kate's dog*."
      },
      {
       "t": "my uncle → car",
       "c": 0,
       "why": "Дядя один: *my uncle's car*."
      },
      {
       "t": "the women → dresses",
       "c": 0,
       "why": "women — без -s: *the women's dresses*."
      },
      {
       "t": "my cousins → house",
       "c": 1,
       "why": "cousins — много, на -s: *my cousins' house*."
      },
      {
       "t": "the girls → room",
       "c": 1,
       "why": "girls — много, на -s: *the girls' room*."
      },
      {
       "t": "the house → door",
       "c": 2,
       "why": "Дом — предмет: *the door of the house*."
      },
      {
       "t": "the school → windows",
       "c": 2,
       "why": "Школа — предмет (здание): *the windows of the school*."
      }
     ],
     "retry": {
      "cols": [
       "+ 's",
       "+ ' (только апостроф)",
       "of (предмет)"
      ],
      "why": "Один хозяин и children, men, women — 's; много на -s — '; предметы — of.",
      "cards": [
       {
        "t": "my sister → bike",
        "c": 0,
        "why": "Сестра одна: *my sister's bike*."
       },
       {
        "t": "Grandpa → glasses",
        "c": 0,
        "why": "Дедушка один: *Grandpa's glasses*."
       },
       {
        "t": "the children → toys",
        "c": 0,
        "why": "children — без -s: *the children's toys*."
       },
       {
        "t": "my grandparents → garden",
        "c": 1,
        "why": "grandparents — много, на -s: *my grandparents' garden*."
       },
       {
        "t": "the boys → bikes",
        "c": 1,
        "why": "boys — много, на -s: *the boys' bikes*."
       },
       {
        "t": "the car → colour",
        "c": 2,
        "why": "Машина — предмет: *the colour of the car*."
       },
       {
        "t": "the house → roof",
        "c": 2,
        "why": "Дом — предмет: *the roof of the house*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово с 's или '",
   "say": "Поставь слово из скобок в нужную форму.",
   "hint": "Хозяин один — *'s* (my sister's). Хозяев много и слово на -s — только *'* (my sisters'). children, men, women — *'s* (the children's). Предмет — через *of* (the door of the house).",
   "items": [
    {
     "q": "This is my ___ computer. (dad)",
     "answers": [
      "dad's"
     ],
     "why": "Папа один — *'s*: my dad's computer.",
     "wrong": [
      {
       "a": [
        "dads'"
       ],
       "why": "dads' — если пап много. Папа один: *dad's*."
      },
      {
       "a": [
        "dads",
        "dad"
       ],
       "why": "Нужен апостроф: *dad's*."
      }
     ],
     "other": "Хозяин один — добавь 's.",
     "retry": {
      "q": "Where is my ___ bag? (mum)",
      "answers": [
       "mum's"
      ],
      "why": "Мама одна — *'s*: my mum's bag.",
      "wrong": [
       {
        "a": [
         "mums'"
        ],
        "why": "mums' — если мам много. Мама одна: *mum's*."
       },
       {
        "a": [
         "mums",
         "mum"
        ],
        "why": "Нужен апостроф: *mum's*."
       }
      ],
      "other": "Хозяин один — добавь 's."
     }
    },
    {
     "q": "My ___ bedroom is very big. (parents)",
     "answers": [
      "parents'"
     ],
     "why": "parents — на -s, их двое: только *'*.",
     "wrong": [
      {
       "a": [
        "parents's"
       ],
       "why": "Слово уже на -s — добавляем только апостроф: *parents'*."
      },
      {
       "a": [
        "parent's"
       ],
       "why": "parent's — про одного. Родителей двое: *parents'*."
      },
      {
       "a": [
        "parents"
       ],
       "why": "Нужен апостроф после s: *parents'*."
      }
     ],
     "other": "Слово на -s (их много) — добавь только апостроф.",
     "retry": {
      "q": "The ___ room is upstairs. (girls)",
      "answers": [
       "girls'"
      ],
      "why": "girls — на -s, их много: только *'*.",
      "wrong": [
       {
        "a": [
         "girls's"
        ],
        "why": "Слово уже на -s — добавляем только апостроф: *girls'*."
       },
       {
        "a": [
         "girl's"
        ],
        "why": "girl's — про одну девочку. Здесь girls: *girls'*."
       },
       {
        "a": [
         "girls"
        ],
        "why": "Нужен апостроф после s: *girls'*."
       }
      ],
      "other": "Слово на -s (их много) — добавь только апостроф."
     }
    },
    {
     "q": "The ___ toys are in the box. (children)",
     "answers": [
      "children's"
     ],
     "why": "children — без -s, поэтому *'s*.",
     "wrong": [
      {
       "a": [
        "childrens'",
        "childrens"
       ],
       "why": "У children нет -s на конце: *children's*."
      },
      {
       "a": [
        "children"
       ],
       "why": "Нужно 's: *children's*."
      }
     ],
     "other": "children — особое слово: добавь 's.",
     "retry": {
      "q": "The ___ dresses are very beautiful. (women)",
      "answers": [
       "women's"
      ],
      "why": "women — без -s, поэтому *'s*.",
      "wrong": [
       {
        "a": [
         "womens'",
         "womens"
        ],
        "why": "У women нет -s на конце: *women's*."
       },
       {
        "a": [
         "women"
        ],
        "why": "Нужно 's: *women's*."
       }
      ],
      "other": "women — особое слово: добавь 's."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Экскурсия по дому",
   "say": "Выбери вариант в каждой реплике с пропуском.",
   "hint": "Хозяин один — *'s* (my sister's). Хозяев много и слово на -s — только *'* (my sisters'). children, men, women — *'s* (the children's). Предмет — через *of* (the door of the house).",
   "items": [
    {
     "names": [
      "Jack",
      "Sam"
     ],
     "scene": "Джек показывает другу Сэму свой дом.",
     "lines": [
      {
       "who": 0,
       "t": "This is my ___ room. She's sixteen.",
       "opts": [
        {
         "t": "sister's",
         "why": "Сестра одна (She's sixteen) — *sister's*.",
         "ok": true
        },
        {
         "t": "sisters'",
         "why": "sisters' — если сестёр много. Здесь одна: *sister's*."
        },
        {
         "t": "sister",
         "why": "Нужен 's: *my sister's room*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Nice! And that big room?"
      },
      {
       "who": 0,
       "t": "That's my ___ bedroom.",
       "opts": [
        {
         "t": "parents'",
         "why": "Мама и папа — parents, на -s: только *'*.",
         "ok": true
        },
        {
         "t": "parent's",
         "why": "parent's — про одного. Родителей двое: *parents'*."
        },
        {
         "t": "parents's",
         "why": "Слово уже на -s — только апостроф: *parents'*."
        }
       ]
      },
      {
       "who": 1,
       "t": "What's in this big box?"
      },
      {
       "who": 0,
       "t": "My little ___ toys. I've got two brothers.",
       "opts": [
        {
         "t": "brothers'",
         "why": "Братьев двое — brothers, на -s: только *'*.",
         "ok": true
        },
        {
         "t": "brother's",
         "why": "brother's — про одного брата. Их двое: *brothers'*."
        },
        {
         "t": "brothers's",
         "why": "Слово уже на -s — только апостроф: *brothers'*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Look! The ___ are open. It's cold!",
       "opts": [
        {
         "t": "windows of the house",
         "why": "Дом — предмет, поэтому через of: *the windows of the house*.",
         "ok": true
        },
        {
         "t": "house of the windows",
         "why": "Наоборот: сначала что (windows), потом *of* + чьё (the house)."
        },
        {
         "t": "windows' house",
         "why": "windows' house — «дом окон». Нужно: *the windows of the house*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! Let's close them."
      }
     ],
     "why": "Одна сестра — sister's; родители, братья — parents', brothers'; предмет — the windows of the house.",
     "retry": {
      "names": [
       "Lily",
       "Anna"
      ],
      "scene": "Лили показывает подруге Анне семейные фотографии.",
      "lines": [
       {
        "who": 0,
        "t": "Look, this is my ___ cat. I've got one uncle, Uncle Bob.",
        "opts": [
         {
          "t": "uncle's",
          "why": "Дядя один (one uncle) — *uncle's*.",
          "ok": true
         },
         {
          "t": "uncles'",
          "why": "uncles' — если дядей много. Здесь один: *uncle's*."
         },
         {
          "t": "uncle",
          "why": "Нужен 's: *my uncle's cat*."
         }
        ]
       },
       {
        "who": 1,
        "t": "He's lovely! And these dresses?"
       },
       {
        "who": 0,
        "t": "They're my ___ dresses. I've got two sisters.",
        "opts": [
         {
          "t": "sisters'",
          "why": "Сестёр две — sisters, на -s: только *'*.",
          "ok": true
         },
         {
          "t": "sister's",
          "why": "sister's — про одну сестру. Их две: *sisters'*."
         },
         {
          "t": "sisters's",
          "why": "Слово уже на -s — только апостроф: *sisters'*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And who are these little kids?"
       },
       {
        "who": 0,
        "t": "My cousins. Look at the ___ funny hats!",
        "opts": [
         {
          "t": "children's",
          "why": "children — без -s: *children's*.",
          "ok": true
         },
         {
          "t": "childrens'",
          "why": "У children нет -s на конце: *children's*."
         },
         {
          "t": "childs'",
          "why": "Много детей — children (не childs): *children's*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Ha-ha! And look at the ___. It's green!",
        "opts": [
         {
          "t": "roof of the house",
          "why": "Дом — предмет, поэтому через of: *the roof of the house*.",
          "ok": true
         },
         {
          "t": "house of the roof",
          "why": "Наоборот: сначала что (roof), потом *of* + чьё (the house)."
         },
         {
          "t": "roof's house",
          "why": "roof's house — «дом крыши». Нужно: *the roof of the house*."
         }
        ]
       }
      ],
      "why": "Один дядя — uncle's; две сестры — sisters'; children — children's; предмет — the roof of the house."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-английски",
   "say": "Напиши словосочетание. Слова в скобках подскажут.",
   "hint": "Хозяин один — *'s* (my sister's). Хозяев много и слово на -s — только *'* (my sisters'). children, men, women — *'s* (the children's). Предмет — через *of* (the door of the house).",
   "items": [
    {
     "src": "велосипед моего брата (my brother, bike)",
     "task": "Скажи по-английски: сначала хозяин, потом вещь.",
     "answers": [
      "my brother's bike"
     ],
     "why": "Брат один: *my brother's bike*.",
     "wrong": [
      {
       "a": [
        "my brothers' bike"
       ],
       "why": "brothers' — если братьев много. Брат один: *brother's*."
      },
      {
       "a": [
        "my brother bike",
        "bike my brother's",
        "the bike of my brother"
       ],
       "why": "Про человека — 's, и хозяин впереди: *my brother's bike*."
      }
     ],
     "other": "Хозяин (my brother) + 's + вещь (bike).",
     "retry": {
      "src": "комната моей сестры (my sister, room)",
      "task": "Скажи по-английски: сначала хозяин, потом вещь.",
      "answers": [
       "my sister's room"
      ],
      "why": "Сестра одна: *my sister's room*.",
      "wrong": [
       {
        "a": [
         "my sisters' room"
        ],
        "why": "sisters' — если сестёр много. Сестра одна: *sister's*."
       },
       {
        "a": [
         "my sister room",
         "room my sister's",
         "the room of my sister"
        ],
        "why": "Про человека — 's, и хозяин впереди: *my sister's room*."
       }
      ],
      "other": "Хозяин (my sister) + 's + вещь (room)."
     }
    },
    {
     "src": "игрушки детей (the children, toys)",
     "task": "Скажи по-английски: сначала хозяин, потом вещь.",
     "answers": [
      "the children's toys"
     ],
     "why": "children — без -s: *the children's toys*.",
     "wrong": [
      {
       "a": [
        "the childrens' toys",
        "the childrens toys"
       ],
       "why": "У children нет -s на конце: *children's*."
      },
      {
       "a": [
        "the children toys"
       ],
       "why": "Нужно 's: *the children's toys*."
      }
     ],
     "other": "the children + 's + toys.",
     "retry": {
      "src": "пальто мужчин (the men, coats)",
      "task": "Скажи по-английски: сначала хозяин, потом вещь.",
      "answers": [
       "the men's coats"
      ],
      "why": "men — без -s: *the men's coats*.",
      "wrong": [
       {
        "a": [
         "the mens' coats",
         "the mens coats"
        ],
        "why": "У men нет -s на конце: *men's*."
       },
       {
        "a": [
         "the men coats"
        ],
        "why": "Нужно 's: *the men's coats*."
       }
      ],
      "other": "the men + 's + coats."
     }
    },
    {
     "src": "машина моих родителей (my parents, car)",
     "task": "Скажи по-английски: сначала хозяин, потом вещь.",
     "answers": [
      "my parents' car"
     ],
     "why": "parents — на -s: только *'*: *my parents' car*.",
     "wrong": [
      {
       "a": [
        "my parent's car"
       ],
       "why": "parent's — про одного. Родителей двое: *parents'*."
      },
      {
       "a": [
        "my parents's car"
       ],
       "why": "Слово уже на -s — только апостроф: *parents'*."
      }
     ],
     "other": "my parents + ' + car.",
     "retry": {
      "src": "дом моих бабушки и дедушки (my grandparents, house)",
      "task": "Скажи по-английски: сначала хозяин, потом вещь.",
      "answers": [
       "my grandparents' house"
      ],
      "why": "grandparents — на -s: только *'*: *my grandparents' house*.",
      "wrong": [
       {
        "a": [
         "my grandparent's house"
        ],
        "why": "grandparent's — про одного. Их двое: *grandparents'*."
       },
       {
        "a": [
         "my grandparents's house"
        ],
        "why": "Слово уже на -s — только апостроф: *grandparents'*."
       }
      ],
      "other": "my grandparents + ' + house."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Чьё это?",
   "hint": "'s между хозяином и вещью — «чей?» (Kate's bag). А it's, he's, Tom's at school — это is: «есть, находится».",
   "items": [
    {
     "task": "Нажми на все слова с 's или ', которые отвечают на вопрос «чей?».",
     "text": "This is Ben's room. It's very big. His sister's room is small. Ben's in the garden now. The boys' bikes are near the door.",
     "ok": [
      2,
      8,
      18
     ],
     "notes": {
      "2": "*Ben's room* — комната Бена.",
      "8": "*sister's room* — комната сестры.",
      "18": "*boys' bikes* — велосипеды мальчиков.",
      "4": "*It's* = it is (она есть). Это не «чей?».",
      "12": "*Ben's in the garden* = Ben is in the garden — Бен в саду. Это не «чей?»."
     },
     "why": "«Чей?»: Ben's room, sister's room, boys' bikes. It's и Ben's in… — это is.",
     "retry": {
      "task": "Нажми на все слова с 's или ', которые отвечают на вопрос «чей?».",
      "text": "My grandparents' house is old. It's near the river. Grandma's garden is beautiful. She's in the garden every day. The children's toys are there too.",
      "ok": [
       1,
       9,
       20
      ],
      "notes": {
       "1": "*grandparents' house* — дом бабушки и дедушки.",
       "9": "*Grandma's garden* — сад бабушки.",
       "20": "*children's toys* — игрушки детей.",
       "5": "*It's* = it is. Это не «чей?».",
       "13": "*She's* = she is (она в саду). Это не «чей?»."
      },
      "why": "«Чей?»: grandparents' house, Grandma's garden, children's toys. It's и She's — это is."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини перевод",
   "hint": "Хозяин один — *'s* (my sister's). Хозяев много и слово на -s — только *'* (my sisters'). children, men, women — *'s* (the children's). Предмет — через *of* (the door of the house).",
   "items": [
    {
     "pairs": [
      {
       "l": "комната моего брата",
       "r": "my brother's room",
       "why": "брат один — 's."
      },
      {
       "l": "комната моих братьев",
       "r": "my brothers' room",
       "why": "братьев много, на -s — '."
      },
      {
       "l": "комната детей",
       "r": "the children's room",
       "why": "children — без -s, поэтому 's."
      },
      {
       "l": "окна дома",
       "r": "the windows of the house",
       "why": "дом — предмет: of."
      },
      {
       "l": "машина моего папы",
       "r": "my dad's car",
       "why": "папа один — 's."
      },
      {
       "l": "платья женщин",
       "r": "the women's dresses",
       "why": "women — без -s, поэтому 's."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "сумка моей сестры",
        "r": "my sister's bag",
        "why": "сестра одна — 's."
       },
       {
        "l": "сумки моих сестёр",
        "r": "my sisters' bags",
        "why": "сестёр много, на -s — '."
       },
       {
        "l": "игрушки детей",
        "r": "the children's toys",
        "why": "children — без -s, поэтому 's."
       },
       {
        "l": "дверь комнаты",
        "r": "the door of the room",
        "why": "комната — предмет: of."
       },
       {
        "l": "машина моих родителей",
        "r": "my parents' car",
        "why": "родителей двое, на -s — '."
       },
       {
        "l": "пальто мужчин",
        "r": "the men's coats",
        "why": "men — без -s, поэтому 's."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Хозяин один — *'s* (my sister's). Хозяев много и слово на -s — только *'* (my sisters'). children, men, women — *'s* (the children's). Предмет — через *of* (the door of the house).",
   "items": [
    {
     "q": "Правильно ли написано?",
     "rows": [
      {
       "s": "This is my mum's car.",
       "ok": true,
       "why": "Верно: мама одна — mum's.",
       "brief": "mum's — мамина."
      },
      {
       "s": "My parents's room is big.",
       "ok": false,
       "why": "Слово на -s — только апостроф: *My parents' room*.",
       "brief": "нужно parents'."
      },
      {
       "s": "The children's toys are on the floor.",
       "ok": true,
       "why": "Верно: children — 's.",
       "brief": "children's."
      },
      {
       "s": "The womens' dresses are beautiful.",
       "ok": false,
       "why": "У women нет -s на конце: *The women's dresses*.",
       "brief": "нужно women's."
      },
      {
       "s": "The windows of the house are big.",
       "ok": true,
       "why": "Верно: дом — предмет, через of.",
       "brief": "of для предмета."
      },
      {
       "s": "This is my brother bike.",
       "ok": false,
       "why": "Нужен 's: *my brother's bike*.",
       "brief": "нужно brother's."
      }
     ],
     "retry": {
      "q": "Правильно ли написано?",
      "rows": [
       {
        "s": "Where is Dad's bag?",
        "ok": true,
        "why": "Верно: папа один — Dad's.",
        "brief": "Dad's — папина."
       },
       {
        "s": "My sister bike is red.",
        "ok": false,
        "why": "Нужен 's: *My sister's bike*.",
        "brief": "нужно sister's."
       },
       {
        "s": "The men's coats are black.",
        "ok": true,
        "why": "Верно: men — 's.",
        "brief": "men's."
       },
       {
        "s": "My grandparents' house is near the river.",
        "ok": true,
        "why": "Верно: grandparents на -s — только апостроф.",
        "brief": "grandparents'."
       },
       {
        "s": "The childrens' room is upstairs.",
        "ok": false,
        "why": "У children нет -s на конце: *The children's room*.",
        "brief": "нужно children's."
       },
       {
        "s": "The door of the room is open.",
        "ok": true,
        "why": "Верно: комната — предмет, через of.",
        "brief": "of для предмета."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Сначала хозяин с 's или ', потом вещь. С предметом — вещь + of + предмет.",
   "items": [
    {
     "ru": "Дом моих бабушки и дедушки очень старый.",
     "words": [
      "my",
      "grandparents'",
      "house",
      "is",
      "very",
      "old"
     ],
     "extra": [
      "grandparent's"
     ],
     "answer": "My grandparents' house is very old.",
     "why": "Бабушка и дедушка — *grandparents'*, потом вещь — house.",
     "wrong": [
      {
       "a": "house my grandparents' is very old",
       "why": "Хозяин — впереди: *My grandparents' house*."
      }
     ],
     "extraWhy": {
      "grandparent's": "grandparent's — про одного человека. Их двое: *grandparents'*."
     },
     "other": "Начни с хозяина: My grandparents' house…",
     "retry": {
      "ru": "Комната моей сестры очень маленькая.",
      "words": [
       "my",
       "sister's",
       "room",
       "is",
       "very",
       "small"
      ],
      "extra": [
       "sisters'"
      ],
      "answer": "My sister's room is very small.",
      "why": "Сестра одна — *sister's*, потом вещь — room.",
      "wrong": [
       {
        "a": "room my sister's is very small",
        "why": "Хозяин — впереди: *My sister's room*."
       }
      ],
      "extraWhy": {
       "sisters'": "sisters' — если сестёр много. Сестра одна: *sister's*."
      },
      "other": "Начни с хозяина: My sister's room…"
     }
    },
    {
     "ru": "Окна дома большие.",
     "words": [
      "the",
      "windows",
      "of",
      "the",
      "house",
      "are",
      "big"
     ],
     "answer": "The windows of the house are big.",
     "why": "Дом — предмет: *the windows of the house*.",
     "wrong": [
      {
       "a": "the house of the windows are big",
       "why": "Наоборот: сначала что (the windows), потом *of the house*."
      }
     ],
     "other": "Сначала что (the windows), потом of + чьё (the house).",
     "retry": {
      "ru": "Крыша дома красная.",
      "words": [
       "the",
       "roof",
       "of",
       "the",
       "house",
       "is",
       "red"
      ],
      "answer": "The roof of the house is red.",
      "why": "Дом — предмет: *the roof of the house*.",
      "wrong": [
       {
        "a": "the house of the roof is red",
        "why": "Наоборот: сначала что (the roof), потом *of the house*."
       }
      ],
      "other": "Сначала что (the roof), потом of + чьё (the house)."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "hint": "Хозяин один — *'s* (my sister's). Хозяев много и слово на -s — только *'* (my sisters'). children, men, women — *'s* (the children's). Предмет — через *of* (the door of the house).",
   "items": [
    {
     "s": "This is my parent's bedroom.",
     "bad": 3,
     "fix": [
      "parents'"
     ],
     "opts": [
      "parents'",
      "parents's",
      "parent"
     ],
     "why": "Мама и папа — их двое: *my parents' bedroom*.",
     "wrong": [
      {
       "a": [
        "parents's"
       ],
       "why": "Слово уже на -s — только апостроф: *parents'*."
      },
      {
       "a": [
        "parent"
       ],
       "why": "Нужен апостроф, и родителей двое: *parents'*."
      }
     ],
     "pick": {
      "2": "*my* — верно: my parents' bedroom."
     },
     "retry": {
      "s": "These are the girls's dresses.",
      "bad": 3,
      "fix": [
       "girls'"
      ],
      "opts": [
       "girls'",
       "girl",
       "girls"
      ],
      "why": "girls — на -s: только апостроф, *the girls' dresses*.",
      "wrong": [
       {
        "a": [
         "girl"
        ],
        "why": "Нужен апостроф: *girls'*."
       },
       {
        "a": [
         "girls"
        ],
        "why": "Нужен апостроф после s: *girls'*."
       }
      ],
      "pick": {
       "4": "*dresses* — верно: платья."
      }
     }
    },
    {
     "s": "The childrens' room is upstairs.",
     "bad": 1,
     "fix": [
      "children's"
     ],
     "opts": [
      "children's",
      "childrens",
      "childs'"
     ],
     "why": "children — без -s: *the children's room*.",
     "wrong": [
      {
       "a": [
        "childrens"
       ],
       "why": "У children нет -s, и нужен апостроф: *children's*."
      },
      {
       "a": [
        "childs'"
       ],
       "why": "Много детей — children (не childs): *children's*."
      }
     ],
     "pick": {
      "2": "*room* — верно: комната."
     },
     "retry": {
      "s": "The womens' coats are in the hall.",
      "bad": 1,
      "fix": [
       "women's"
      ],
      "opts": [
       "women's",
       "womens",
       "womans'"
      ],
      "why": "women — без -s: *the women's coats*.",
      "wrong": [
       {
        "a": [
         "womens"
        ],
        "why": "У women нет -s, и нужен апостроф: *women's*."
       },
       {
        "a": [
         "womans'"
        ],
        "why": "Много женщин — women (не womans): *women's*."
       }
      ],
      "pick": {
       "3": "*are* — верно: coats — много, поэтому are."
      }
     }
    }
   ]
  }
 ]
};
