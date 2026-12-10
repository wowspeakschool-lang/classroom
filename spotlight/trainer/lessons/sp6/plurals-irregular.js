/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-plurals-irregular",
 "grade": 6,
 "group": "10+",
 "module": "Module 1 · Who's who?",
 "topic": "Plurals (irregular)",
 "title": "Исключения: men, women, children, feet, teeth, mice",
 "video": "10+/10+/13+/Farm animals+irregular plurals/video1498149066.mp4",
 "memo": {
  "rule": "Обычно «много» = слово + *-s*: cousin → cousin{o:s}. Но шесть слов меняются *по-особому*, без -s. Их нужно просто запомнить.",
  "table": {
   "head": [
    "{b:Один}",
    "{o:Много}",
    "Что меняется"
   ],
   "rows": [
    [
     "a m{b:a}n\nмужчина",
     "m{o:e}n\nмужчины",
     "{p:a → e}"
    ],
    [
     "a wom{b:a}n\nженщина",
     "wom{o:e}n\nженщины",
     "{p:a → e}"
    ],
    [
     "a child\nребёнок",
     "child{o:ren}\nдети",
     "{p:+ ren}"
    ],
    [
     "a f{b:oo}t\nступня, нога",
     "f{o:ee}t\nступни, ноги",
     "{p:oo → ee}"
    ],
    [
     "a t{b:oo}th\nзуб",
     "t{o:ee}th\nзубы",
     "{p:oo → ee}"
    ],
    [
     "a m{b:ouse}\nмышь",
     "m{o:ice}\nмыши",
     "{p:ouse → ice}"
    ]
   ]
  },
  "tables": [
   {
    "title": "Много — значит these, are",
    "head": [
     "{b:Один}",
     "{o:Много}"
    ],
    "rows": [
     [
      "{b:This} woman {b:is} my aunt.\nЭта женщина — моя тётя.",
      "{o:These} women {o:are} my aunts.\nЭти женщины — мои тёти."
     ],
     [
      "{b:That} man {b:is} a doctor.\nТот мужчина — врач.",
      "{o:Those} men {o:are} doctors.\nТе мужчины — врачи."
     ],
     [
      "My foot {b:is} cold.\nУ меня замёрзла нога.",
      "My feet {o:are} cold.\nУ меня замёрзли ноги."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "two mans",
    "good": "two men",
    "why": "man → *men*, -s не нужен."
   },
   {
    "bad": "six tooths",
    "good": "six teeth",
    "why": "tooth → *teeth*: oo → ee."
   },
   {
    "bad": "the childrens",
    "good": "the children",
    "why": "*children* — уже «много», второе -s лишнее."
   }
  ],
  "remember": "{o:men, women, children, feet, teeth, mice} — это уже «много». *-s в конце не добавляем!*",
  "note": "a / an — только с одним: {b:a} mouse, но two mice. foot — «ступня», по-русски чаще говорим «нога»; у животных feet — «лапы».",
  "examples": [
   {
    "en": "My uncle has got two children — a boy and a girl.",
    "ru": "У моего дяди двое детей — мальчик и девочка."
   },
   {
    "en": "The men in this photo are my uncles.",
    "ru": "Мужчины на этой фотографии — мои дяди."
   },
   {
    "en": "My baby cousin has got four teeth.",
    "ru": "У моей маленькой двоюродной сестры четыре зуба."
   },
   {
    "en": "Look! There are two mice under the table!",
    "ru": "Смотри! Под столом две мыши!"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Один — много",
   "say": "Соедини слово и его форму «много».",
   "hint": "Эти слова не берут -s, они меняются внутри: a → e, oo → ee, ouse → ice, а к child прибавляется -ren.",
   "items": [
    {
     "pairs": [
      {
       "l": "man",
       "r": "men",
       "why": "man → *men*: a меняется на e."
      },
      {
       "l": "woman",
       "r": "women",
       "why": "woman → *women*: a меняется на e."
      },
      {
       "l": "child",
       "r": "children",
       "why": "child → *children*: прибавляется -ren."
      },
      {
       "l": "foot",
       "r": "feet",
       "why": "foot → *feet*: oo меняется на ee."
      },
      {
       "l": "tooth",
       "r": "teeth",
       "why": "tooth → *teeth*: oo меняется на ee."
      },
      {
       "l": "mouse",
       "r": "mice",
       "why": "mouse → *mice*: слово меняется целиком."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "мужчины",
        "r": "men",
        "why": "мужчины — *men* (один — a man)."
       },
       {
        "l": "женщины",
        "r": "women",
        "why": "женщины — *women* (одна — a woman)."
       },
       {
        "l": "дети",
        "r": "children",
        "why": "дети — *children* (один — a child)."
       },
       {
        "l": "ступни, ноги",
        "r": "feet",
        "why": "ступни — *feet* (одна — a foot)."
       },
       {
        "l": "зубы",
        "r": "teeth",
        "why": "зубы — *teeth* (один — a tooth)."
       },
       {
        "l": "мыши",
        "r": "mice",
        "why": "мыши — *mice* (одна — a mouse)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "Если их несколько — нужна форма «много», и -s к ней не добавляем. Если один (a, an, one) — основная форма: a man, a mouse.",
   "items": [
    {
     "q": "My aunt Helen has got three ___: two boys and a girl.",
     "opts": [
      {
       "t": "children",
       "ok": true,
       "why": "Детей трое — нужна форма «много»: child → *children*."
      },
      {
       "t": "childs",
       "why": "У child нет формы с -s. Много детей — *children*."
      },
      {
       "t": "childrens",
       "why": "*children* — уже «много», второе -s не добавляем."
      }
     ],
     "retry": {
      "q": "Uncle Tom and Aunt Sue have got two ___, Ben and Lily.",
      "opts": [
       {
        "t": "children",
        "ok": true,
        "why": "Детей двое — нужна форма «много»: child → *children*."
       },
       {
        "t": "childs",
        "why": "У child нет формы с -s. Много детей — *children*."
       },
       {
        "t": "child",
        "why": "*child* — один ребёнок. А их двое — *children*."
       }
      ]
     }
    },
    {
     "q": "My grandpa is eighty, but he's still got all his ___.",
     "opts": [
      {
       "t": "teeth",
       "ok": true,
       "why": "Зубов много — tooth → *teeth*."
      },
      {
       "t": "tooths",
       "why": "У tooth нет формы с -s: oo меняется на ee — *teeth*."
      },
      {
       "t": "teeths",
       "why": "*teeth* — уже «много», -s не добавляем."
      }
     ],
     "retry": {
      "q": "Our baby has got two ___ now!",
      "opts": [
       {
        "t": "teeth",
        "ok": true,
        "why": "Зубов два — tooth → *teeth*."
       },
       {
        "t": "tooths",
        "why": "У tooth нет формы с -s: oo меняется на ee — *teeth*."
       },
       {
        "t": "tooth",
        "why": "*tooth* — один зуб. А их два — *teeth*."
       }
      ]
     }
    },
    {
     "q": "Look at the photo. The two ___ next to my dad are his brothers.",
     "opts": [
      {
       "t": "men",
       "ok": true,
       "why": "Мужчин двое — man → *men*."
      },
      {
       "t": "mans",
       "why": "У man нет формы с -s: a меняется на e — *men*."
      },
      {
       "t": "man",
       "why": "*man* — один мужчина. А их двое — *men*."
      }
     ],
     "retry": {
      "q": "Look at the photo. The two ___ next to my mum are her sisters.",
      "opts": [
       {
        "t": "women",
        "ok": true,
        "why": "Женщин двое — woman → *women*."
       },
       {
        "t": "womans",
        "why": "У woman нет формы с -s: a меняется на e — *women*."
       },
       {
        "t": "woman",
        "why": "*woman* — одна женщина. А их двое — *women*."
       }
      ]
     }
    },
    {
     "q": "There's ___ in the kitchen! Help!",
     "opts": [
      {
       "t": "a mouse",
       "ok": true,
       "why": "There's ... a — значит одна: *a mouse*."
      },
      {
       "t": "a mice",
       "why": "*mice* — это «много», а перед a стоит только одна: *a mouse*."
      },
      {
       "t": "a mouses",
       "why": "Формы mouses нет вообще. Одна мышь — *a mouse*, много — mice."
      }
     ],
     "retry": {
      "q": "Look! There's ___ under the sofa!",
      "opts": [
       {
        "t": "a mouse",
        "ok": true,
        "why": "There's ... a — значит одна: *a mouse*."
       },
       {
        "t": "a mice",
        "why": "*mice* — это «много», а перед a стоит только одна: *a mouse*."
       },
       {
        "t": "a mouses",
        "why": "Формы mouses нет вообще. Одна мышь — *a mouse*, много — mice."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Один или много?",
   "say": "Разложи слова по столбикам.",
   "hint": "Формы «много» у этих слов не кончаются на -s. Сравни с таблицей: man — men, foot — feet…",
   "items": [
    {
     "cols": [
      "Один",
      "Много"
     ],
     "why": "men, feet, teeth, mice — это «много», хотя -s на конце нет.",
     "cards": [
      {
       "t": "men",
       "c": 1,
       "why": "*men* — много (один — man)."
      },
      {
       "t": "child",
       "c": 0,
       "why": "*child* — один ребёнок (много — children)."
      },
      {
       "t": "feet",
       "c": 1,
       "why": "*feet* — много (одна — foot)."
      },
      {
       "t": "mouse",
       "c": 0,
       "why": "*mouse* — одна мышь (много — mice)."
      },
      {
       "t": "teeth",
       "c": 1,
       "why": "*teeth* — много (один — tooth)."
      },
      {
       "t": "woman",
       "c": 0,
       "why": "*woman* — одна женщина (много — women)."
      },
      {
       "t": "mice",
       "c": 1,
       "why": "*mice* — много (одна — mouse)."
      },
      {
       "t": "man",
       "c": 0,
       "why": "*man* — один мужчина (много — men)."
      }
     ],
     "retry": {
      "cols": [
       "Один",
       "Много"
      ],
      "why": "women, children, mice — это «много», хотя -s на конце нет.",
      "cards": [
       {
        "t": "women",
        "c": 1,
        "why": "*women* — много (одна — woman)."
       },
       {
        "t": "foot",
        "c": 0,
        "why": "*foot* — одна ступня (много — feet)."
       },
       {
        "t": "children",
        "c": 1,
        "why": "*children* — много (один — child)."
       },
       {
        "t": "tooth",
        "c": 0,
        "why": "*tooth* — один зуб (много — teeth)."
       },
       {
        "t": "mice",
        "c": 1,
        "why": "*mice* — много (одна — mouse)."
       },
       {
        "t": "man",
        "c": 0,
        "why": "*man* — один мужчина (много — men)."
       },
       {
        "t": "feet",
        "c": 1,
        "why": "*feet* — много (одна — foot)."
       },
       {
        "t": "child",
        "c": 0,
        "why": "*child* — один ребёнок (много — children)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Бабушкин день рождения",
   "say": "Выбери правильное слово.",
   "hint": "Несколько людей или предметов — форма «много» без -s (men, women, children, teeth). Один — основная форма (a mouse).",
   "items": [
    {
     "names": [
      "Emma",
      "Jack"
     ],
     "scene": "Эмма показывает Джеку фотографию с бабушкиного дня рождения.",
     "lines": [
      {
       "who": 0,
       "t": "This is my grandma's seventieth birthday party."
      },
      {
       "who": 1,
       "t": "Wow, a big family! Who are those two ___ near the door?",
       "opts": [
        {
         "t": "men",
         "why": "Мужчин двое — man → *men*.",
         "ok": true
        },
        {
         "t": "mans",
         "why": "У man нет формы с -s: *men*."
        },
        {
         "t": "man",
         "why": "*man* — один мужчина, а их двое — *men*."
        }
       ]
      },
      {
       "who": 0,
       "t": "My uncles, Bill and Steve. And the ___ next to them are their wives.",
       "opts": [
        {
         "t": "women",
         "why": "Жён две — woman → *women*.",
         "ok": true
        },
        {
         "t": "womans",
         "why": "У woman нет формы с -s: *women*."
        },
        {
         "t": "womens",
         "why": "*women* — уже «много», -s не добавляем."
        }
       ]
      },
      {
       "who": 1,
       "t": "And who are all these little ___?",
       "opts": [
        {
         "t": "children",
         "why": "Детей много — child → *children*.",
         "ok": true
        },
        {
         "t": "childs",
         "why": "У child нет формы с -s: *children*."
        },
        {
         "t": "childrens",
         "why": "*children* — уже «много», -s не добавляем."
        }
       ]
      },
      {
       "who": 0,
       "t": "They're my cousins. Look at Tim — he hasn't got his front ___!",
       "opts": [
        {
         "t": "teeth",
         "why": "Передних зубов несколько — tooth → *teeth*.",
         "ok": true
        },
        {
         "t": "tooths",
         "why": "У tooth нет формы с -s: *teeth*."
        },
        {
         "t": "teeths",
         "why": "*teeth* — уже «много», -s не добавляем."
        }
       ]
      },
      {
       "who": 1,
       "t": "Ha-ha! And the cat has got a toy ___ in its mouth!",
       "opts": [
        {
         "t": "mouse",
         "why": "Перед словом стоит a — игрушка одна: *a toy mouse*.",
         "ok": true
        },
        {
         "t": "mice",
         "why": "*mice* — «много», а перед словом стоит a — значит одна: *mouse*."
        },
        {
         "t": "mouses",
         "why": "Формы mouses нет. Одна — mouse, много — mice. Здесь a — значит *mouse*."
        }
       ]
      }
     ],
     "why": "Мужчин, женщин, детей, зубов несколько — men, women, children, teeth. Игрушечная мышь одна — a mouse.",
     "retry": {
      "names": [
       "Sophie",
       "Nick"
      ],
      "scene": "Ник показывает Софи фотографию фермы своих дедушки и бабушки.",
      "lines": [
       {
        "who": 0,
        "t": "Is this your grandparents' farm?"
       },
       {
        "who": 1,
        "t": "Yes! In summer all my cousins are there — seven ___!",
        "opts": [
         {
          "t": "children",
          "why": "Детей семеро — child → *children*.",
          "ok": true
         },
         {
          "t": "childs",
          "why": "У child нет формы с -s: *children*."
         },
         {
          "t": "child",
          "why": "*child* — один ребёнок, а их семеро — *children*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! Are there any animals?"
       },
       {
        "who": 1,
        "t": "Lots! And there are ___ in the barn too. Grandma hates them!",
        "opts": [
         {
          "t": "mice",
          "why": "Мышей много — mouse → *mice*.",
          "ok": true
         },
         {
          "t": "mouses",
          "why": "У mouse нет формы с -s: *mice*."
         },
         {
          "t": "mices",
          "why": "*mice* — уже «много», -s не добавляем."
         }
        ]
       },
       {
        "who": 0,
        "t": "Who helps your grandpa on the farm?"
       },
       {
        "who": 1,
        "t": "Two ___ from the village. They work very hard.",
        "opts": [
         {
          "t": "men",
          "why": "Мужчин двое — man → *men*.",
          "ok": true
         },
         {
          "t": "mans",
          "why": "У man нет формы с -s: *men*."
         },
         {
          "t": "mens",
          "why": "*men* — уже «много», -s не добавляем."
         }
        ]
       },
       {
        "who": 0,
        "t": "Is the farm big?"
       },
       {
        "who": 1,
        "t": "Very big! My ___ hurt after a walk around it.",
        "opts": [
         {
          "t": "feet",
          "why": "Ноги (ступни) две — foot → *feet*.",
          "ok": true
         },
         {
          "t": "foots",
          "why": "У foot нет формы с -s: *feet*."
         },
         {
          "t": "feets",
          "why": "*feet* — уже «много», -s не добавляем."
         }
        ]
       }
      ],
      "why": "Детей, мышей, мужчин, ног несколько — children, mice, men, feet. Никакого -s."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши форму «много»",
   "say": "Поставь слово в скобках во множественное число.",
   "hint": "Эти слова меняются внутри: a → e, oo → ee, ouse → ice, child + ren. Окончание -s к ним не добавляем.",
   "items": [
    {
     "q": "Sam is seven. He's got two new ___. (tooth)",
     "answers": [
      "teeth"
     ],
     "why": "tooth → *teeth*: oo → ee.",
     "wrong": [
      {
       "a": [
        "tooths"
       ],
       "why": "У tooth нет формы с -s: *teeth*."
      },
      {
       "a": [
        "teeths"
       ],
       "why": "*teeth* — уже «много», -s не нужно."
      }
     ],
     "other": "tooth меняется внутри: oo → ee.",
     "retry": {
      "q": "Our dog has got big white ___. (tooth)",
      "answers": [
       "teeth"
      ],
      "why": "tooth → *teeth*: oo → ee.",
      "wrong": [
       {
        "a": [
         "tooths"
        ],
        "why": "У tooth нет формы с -s: *teeth*."
       },
       {
        "a": [
         "teeths"
        ],
        "why": "*teeth* — уже «много», -s не нужно."
       }
      ],
      "other": "tooth меняется внутри: oo → ee."
     }
    },
    {
     "q": "My brother is very tall and he's got very big ___. (foot)",
     "answers": [
      "feet"
     ],
     "why": "foot → *feet*: oo → ee.",
     "wrong": [
      {
       "a": [
        "foots"
       ],
       "why": "У foot нет формы с -s: *feet*."
      },
      {
       "a": [
        "feets"
       ],
       "why": "*feet* — уже «много», -s не нужно."
      }
     ],
     "other": "foot меняется внутри: oo → ee.",
     "retry": {
      "q": "A cat has got four ___. (foot)",
      "answers": [
       "feet"
      ],
      "why": "foot → *feet*: oo → ee. У животных feet — «лапы».",
      "wrong": [
       {
        "a": [
         "foots"
        ],
        "why": "У foot нет формы с -s: *feet*."
       },
       {
        "a": [
         "feets"
        ],
        "why": "*feet* — уже «много», -s не нужно."
       }
      ],
      "other": "foot меняется внутри: oo → ee."
     }
    },
    {
     "q": "The ___ in my family are all tall: my dad, my uncles and my grandpa. (man)",
     "answers": [
      "men"
     ],
     "why": "man → *men*: a → e.",
     "wrong": [
      {
       "a": [
        "mans"
       ],
       "why": "У man нет формы с -s: *men*."
      },
      {
       "a": [
        "mens"
       ],
       "why": "*men* — уже «много», -s не нужно."
      }
     ],
     "other": "man меняется внутри: a → e.",
     "retry": {
      "q": "All the ___ in my family have got red hair: my mum, my aunt and my grandma. (woman)",
      "answers": [
       "women"
      ],
      "why": "woman → *women*: a → e.",
      "wrong": [
       {
        "a": [
         "womans"
        ],
        "why": "У woman нет формы с -s: *women*."
       },
       {
        "a": [
         "womens"
        ],
        "why": "*women* — уже «много», -s не нужно."
       }
      ],
      "other": "woman меняется внутри: a → e."
     }
    },
    {
     "q": "Mr and Mrs Smith have got four ___. (child)",
     "answers": [
      "children"
     ],
     "why": "child → *children*.",
     "wrong": [
      {
       "a": [
        "childs"
       ],
       "why": "У child нет формы с -s: *children*."
      },
      {
       "a": [
        "childrens"
       ],
       "why": "*children* — уже «много», -s не нужно."
      }
     ],
     "other": "К child прибавляется -ren.",
     "retry": {
      "q": "How many ___ are there in your family? (child)",
      "answers": [
       "children"
      ],
      "why": "child → *children*.",
      "wrong": [
       {
        "a": [
         "childs"
        ],
        "why": "У child нет формы с -s: *children*."
       },
       {
        "a": [
         "childrens"
        ],
        "why": "*children* — уже «много», -s не нужно."
       }
      ],
      "other": "К child прибавляется -ren."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди слова-исключения",
   "hint": "Ищи слова, которые значат «много», но *не* кончаются на -s. Слова с обычным -s (uncles, cousins) не отмечай.",
   "items": [
    {
     "task": "Нажми на все слова во множественном числе, которые *не* кончаются на -s.",
     "text": "Look at our family photo. The men are my dad and my uncles, and the women are my mum and my aunts. The little children are my cousins. Our dog Rex has got big white teeth!",
     "ok": [
      6,
      15,
      24,
      35
     ],
     "notes": {
      "6": "*men* — много (один — man).",
      "12": "*uncles* — тоже много, но по обычному правилу: uncle + s.",
      "15": "*women* — много (одна — woman).",
      "24": "*children* — много (один — child).",
      "27": "*cousins* — тоже много, но по обычному правилу: cousin + s.",
      "35": "*teeth* — много (один — tooth)."
     },
     "why": "men, women, children, teeth — «много» без -s. uncles, aunts, cousins образуются по обычному правилу.",
     "retry": {
      "task": "Нажми на все слова во множественном числе, которые *не* кончаются на -s.",
      "text": "My grandparents have got a farm. There are cats, dogs and a lot of mice there! My grandpa is a tall man with big feet. My little cousins are the only children on the farm.",
      "ok": [
       14,
       24,
       31
      ],
      "notes": {
       "14": "*mice* — много (одна — mouse).",
       "21": "*man* — здесь один мужчина: a tall man. Много — men.",
       "24": "*feet* — много (одна — foot).",
       "31": "*children* — много (один — child)."
      },
      "why": "mice, feet, children — «много» без -s. man здесь один: a tall man."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Один → много",
   "say": "Перепиши предложение во множественном числе.",
   "hint": "this → these, that → those, is → are. Слово-исключение меняем по-особому (как в таблице), без -s. a перед «много» не ставим.",
   "items": [
    {
     "src": "This child is my cousin.",
     "task": "Начни так: These …",
     "answers": [
      "These children are my cousins."
     ],
     "why": "this → these, child → *children*, is → are, cousin → cousins.",
     "wrong": [
      {
       "a": [
        "These childs are my cousins.",
        "These childrens are my cousins."
       ],
       "why": "child → *children*, без -s."
      },
      {
       "a": [
        "These children is my cousins."
       ],
       "why": "Детей много — значит *are*."
      },
      {
       "a": [
        "These children are my cousin."
       ],
       "why": "Детей много, значит и cousin → *cousins*."
      }
     ],
     "other": "Поменяй всё на «много»: These children are my cousins.",
     "retry": {
      "src": "This woman is my aunt.",
      "task": "Начни так: These …",
      "answers": [
       "These women are my aunts."
      ],
      "why": "this → these, woman → *women*, is → are, aunt → aunts.",
      "wrong": [
       {
        "a": [
         "These womans are my aunts.",
         "These womens are my aunts."
        ],
        "why": "woman → *women*, без -s."
       },
       {
        "a": [
         "These women is my aunts."
        ],
        "why": "Женщин много — значит *are*."
       },
       {
        "a": [
         "These women are my aunt."
        ],
        "why": "Женщин много, значит и aunt → *aunts*."
       }
      ],
      "other": "Поменяй всё на «много»: These women are my aunts."
     }
    },
    {
     "src": "That man is a doctor.",
     "task": "Начни так: Those …",
     "answers": [
      "Those men are doctors."
     ],
     "why": "that → those, man → *men*, is → are, a doctor → doctors (a с «много» не ставим).",
     "wrong": [
      {
       "a": [
        "Those mans are doctors.",
        "Those mens are doctors."
       ],
       "why": "man → *men*, без -s."
      },
      {
       "a": [
        "Those men are a doctors.",
        "Those men are a doctor."
       ],
       "why": "a — только с одним. Много — просто *doctors*."
      },
      {
       "a": [
        "Those men is doctors."
       ],
       "why": "Мужчин много — значит *are*."
      }
     ],
     "other": "Поменяй всё на «много»: Those men are doctors.",
     "retry": {
      "src": "That mouse is very small.",
      "task": "Начни так: Those …",
      "answers": [
       "Those mice are very small."
      ],
      "why": "that → those, mouse → *mice*, is → are.",
      "wrong": [
       {
        "a": [
         "Those mouses are very small.",
         "Those mices are very small."
        ],
        "why": "mouse → *mice*, без -s."
       },
       {
        "a": [
         "Those mice is very small."
        ],
        "why": "Мышей много — значит *are*."
       }
      ],
      "other": "Поменяй всё на «много»: Those mice are very small."
     }
    },
    {
     "src": "My foot is cold.",
     "task": "Начни так: My …",
     "answers": [
      "My feet are cold."
     ],
     "why": "foot → *feet*, is → are.",
     "wrong": [
      {
       "a": [
        "My foots are cold.",
        "My feets are cold."
       ],
       "why": "foot → *feet*, без -s."
      },
      {
       "a": [
        "My feet is cold."
       ],
       "why": "Ног две — значит *are*."
      }
     ],
     "other": "Поменяй foot на форму «много» и is на are.",
     "retry": {
      "src": "His tooth is very white.",
      "task": "Начни так: His …",
      "answers": [
       "His teeth are very white."
      ],
      "why": "tooth → *teeth*, is → are.",
      "wrong": [
       {
        "a": [
         "His tooths are very white.",
         "His teeths are very white."
        ],
        "why": "tooth → *teeth*, без -s."
       },
       {
        "a": [
         "His teeth is very white."
        ],
        "why": "Зубов много — значит *are*."
       }
      ],
      "other": "Поменяй tooth на форму «много» и is на are."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "Шесть слов не берут -s: man → *men*, woman → *women*, child → *children*, foot → *feet*, tooth → *teeth*, mouse → *mice*. a / an — только с одним.",
   "items": [
    {
     "q": "Правильно ли написано предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "My aunt has got three childs.",
       "ok": false,
       "why": "child → *children*: My aunt has got three children.",
       "brief": "child → *children*."
      },
      {
       "s": "These women are my mum's sisters.",
       "ok": true,
       "why": "Здесь всё верно: woman → *women*, и с ними are.",
       "brief": "women — верно."
      },
      {
       "s": "A mice is under the table.",
       "ok": false,
       "why": "Мышь одна (A … is), значит *mouse*: A mouse is under the table.",
       "brief": "Одна — *a mouse*."
      },
      {
       "s": "My grandpa's teeth are white.",
       "ok": true,
       "why": "Здесь всё верно: tooth → *teeth*.",
       "brief": "teeth — верно."
      },
      {
       "s": "The mans in the photo are my uncles.",
       "ok": false,
       "why": "man → *men*: The men in the photo are my uncles.",
       "brief": "man → *men*."
      }
     ],
     "retry": {
      "q": "Правильно ли написано предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Our dog has got big feet.",
        "ok": true,
        "why": "Здесь всё верно: foot → *feet*.",
        "brief": "feet — верно."
       },
       {
        "s": "My cousin has got two new tooths.",
        "ok": false,
        "why": "tooth → *teeth*: My cousin has got two new teeth.",
        "brief": "tooth → *teeth*."
       },
       {
        "s": "The children are in the garden.",
        "ok": true,
        "why": "Здесь всё верно: child → *children*, и с ними are.",
        "brief": "children — верно."
       },
       {
        "s": "Those womens are teachers.",
        "ok": false,
        "why": "*women* — уже «много», -s лишнее: Those women are teachers.",
        "brief": "Без -s: *women*."
       },
       {
        "s": "There are two mouses in the kitchen.",
        "ok": false,
        "why": "mouse → *mice*: There are two mice in the kitchen.",
        "brief": "mouse → *mice*."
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
   "hint": "Шесть слов не берут -s: man → *men*, woman → *women*, child → *children*, foot → *feet*, tooth → *teeth*, mouse → *mice*. a / an — только с одним.",
   "items": [
    {
     "s": "My little cousin has got six tooths.",
     "bad": 6,
     "fix": [
      "teeth"
     ],
     "why": "tooth → *teeth*.",
     "wrong": [
      {
       "a": [
        "teeths"
       ],
       "why": "*teeth* — уже «много», -s не нужно."
      },
      {
       "a": [
        "tooth"
       ],
       "why": "Зубов шесть — нужна форма «много»: *teeth*."
      }
     ],
     "pick": {
      "3": "*has got* — верно: cousin один.",
      "5": "*six* — верно. Ошибка в слове после числа."
     },
     "retry": {
      "s": "Our baby has got four tooths.",
      "bad": 5,
      "fix": [
       "teeth"
      ],
      "why": "tooth → *teeth*.",
      "wrong": [
       {
        "a": [
         "teeths"
        ],
        "why": "*teeth* — уже «много», -s не нужно."
       },
       {
        "a": [
         "tooth"
        ],
        "why": "Зубов четыре — нужна форма «много»: *teeth*."
       }
      ],
      "pick": {
       "2": "*has got* — верно: малыш один.",
       "4": "*four* — верно. Ошибка в слове после числа."
      }
     }
    },
    {
     "s": "All the womens in my family are tall.",
     "bad": 2,
     "fix": [
      "women"
     ],
     "why": "*women* — уже «много», -s не нужно.",
     "wrong": [
      {
       "a": [
        "womans"
       ],
       "why": "woman → *women*, без -s."
      },
      {
       "a": [
        "woman"
       ],
       "why": "Здесь их много (all, are) — *women*."
      }
     ],
     "pick": {
      "6": "*are* — верно: женщин много.",
      "7": "*tall* — верно."
     },
     "retry": {
      "s": "Two mans are at the door.",
      "bad": 1,
      "fix": [
       "men"
      ],
      "why": "man → *men*.",
      "wrong": [
       {
        "a": [
         "mens"
        ],
        "why": "*men* — уже «много», -s не нужно."
       },
       {
        "a": [
         "man"
        ],
        "why": "Их двое — нужна форма «много»: *men*."
       }
      ],
      "pick": {
       "2": "*are* — верно: мужчин двое.",
       "0": "*Two* — верно. Ошибка в слове после числа."
      }
     }
    },
    {
     "s": "I've got a pet mice. Its name is Squeak.",
     "bad": 4,
     "fix": [
      "mouse"
     ],
     "why": "a и Its показывают: зверёк один — *a pet mouse*.",
     "wrong": [
      {
       "a": [
        "mouses"
       ],
       "why": "Формы mouses нет. Одна — *mouse*."
      },
      {
       "a": [
        "mices"
       ],
       "why": "Формы mices нет. Одна — *mouse*."
      }
     ],
     "pick": {
      "2": "*a* — верно: питомец один (Its name). Значит, и само слово — «одна»: mouse.",
      "5": "*Its* — верно: «его / её имя», питомец один."
     },
     "retry": {
      "s": "My sister has got a white mice. It's very small.",
      "bad": 6,
      "fix": [
       "mouse"
      ],
      "why": "a и It's показывают: мышь одна — *a white mouse*.",
      "wrong": [
       {
        "a": [
         "mouses"
        ],
        "why": "Формы mouses нет. Одна — *mouse*."
       },
       {
        "a": [
         "mices"
        ],
        "why": "Формы mices нет. Одна — *mouse*."
       }
      ],
      "pick": {
       "4": "*a* — верно: мышь одна (It's very small). Значит, и само слово — «одна»: mouse.",
       "7": "*It's* — верно: мышь одна."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Вспомни шесть слов-исключений: man, woman, child, foot, tooth, mouse. Все остальные слова — по обычному правилу, + s.",
   "items": [
    {
     "q": "У четырёх слов «много» образуется без -s. У какого — по обычному правилу?",
     "cards": [
      {
       "t": "man",
       "why": "man → men: без -s."
      },
      {
       "t": "cousin",
       "ok": true,
       "why": "cousin → cousin*s*: обычное слово, просто + s."
      },
      {
       "t": "tooth",
       "why": "tooth → teeth: без -s."
      },
      {
       "t": "child",
       "why": "child → children: без -s."
      },
      {
       "t": "mouse",
       "why": "mouse → mice: без -s."
      }
     ],
     "why": "man, tooth, child, mouse — исключения. cousin — обычное слово: cousins.",
     "retry": {
      "q": "У четырёх слов «много» образуется без -s. У какого — по обычному правилу?",
      "cards": [
       {
        "t": "woman",
        "why": "woman → women: без -s."
       },
       {
        "t": "foot",
        "why": "foot → feet: без -s."
       },
       {
        "t": "uncle",
        "ok": true,
        "why": "uncle → uncle*s*: обычное слово, просто + s."
       },
       {
        "t": "mouse",
        "why": "mouse → mice: без -s."
       },
       {
        "t": "child",
        "why": "child → children: без -s."
       }
      ],
      "why": "woman, foot, mouse, child — исключения. uncle — обычное слово: uncles."
     }
    }
   ]
  }
 ]
};
