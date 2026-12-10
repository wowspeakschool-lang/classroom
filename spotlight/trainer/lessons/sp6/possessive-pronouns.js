/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-possessive-pronouns",
 "grade": 6,
 "group": "10+",
 "module": "Module 1 · Who's who?",
 "topic": "Possessive pronouns",
 "title": "Possessive pronouns: my или mine?",
 "video": "10+/Possessive pronouns+forms of identification.mp4",
 "memo": {
  "rule": "«Чей?» по-английски — два набора слов. Один стоит *перед предметом*: {b:my} bike. Другой — *без предмета*, вместо него: The bike is {p:mine}. В заданиях это *основная* и *абсолютная* форма.",
  "table": {
   "head": [
    "",
    "*Перед предметом*",
    "*Без предмета*"
   ],
   "rows": [
    [
     "*I*\nя",
     "{b:my} bike\nмой велосипед",
     "It's {p:mine}.\nОн мой."
    ],
    [
     "*you*\nты, вы",
     "{b:your} bag\nтвоя сумка",
     "It's your{o:s}.\nОна твоя."
    ],
    [
     "*he*\nон",
     "{b:his} cap\nего кепка",
     "It's {p:his}.\nОна его."
    ],
    [
     "*she*\nона",
     "{b:her} phone\nеё телефон",
     "It's her{o:s}.\nОн её."
    ],
    [
     "*we*\nмы",
     "{b:our} house\nнаш дом",
     "It's our{o:s}.\nОн наш."
    ],
    [
     "*they*\nони",
     "{b:their} car\nих машина",
     "It's their{o:s}.\nОна их."
    ]
   ]
  },
  "tables": [
   {
    "title": "Одно и то же — двумя способами",
    "head": [
     "*Перед предметом*",
     "*Без предмета*"
    ],
    "rows": [
     [
      "This is {b:my} bag.\nЭто моя сумка.",
      "This bag is {p:mine}.\nЭта сумка моя."
     ],
     [
      "Is this {b:your} phone?\nЭто твой телефон?",
      "Is this phone your{o:s}?\nЭтот телефон твой?"
     ],
     [
      "{b:Their} flat is small,\nИх квартира маленькая,",
      "but our{o:s} is big.\nа наша — большая."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "This is mine bike.",
    "good": "This is my bike.",
    "why": "Перед предметом — *my*."
   },
   {
    "bad": "The cat is my.",
    "good": "The cat is mine.",
    "why": "Предмета после нет — *mine*."
   },
   {
    "bad": "The bike is her's.",
    "good": "The bike is hers.",
    "why": "Апострофа здесь не бывает."
   }
  ],
  "remember": "Без предмета обычно добавляем {o:s}: your{o:s}, her{o:s}, our{o:s}, their{o:s}. Запомни отдельно: my → {p:mine}, а {p:his} не меняется.",
  "note": "Вопрос «Чей?» — *Whose …?*: Whose bike is this? — It's mine.",
  "examples": [
   {
    "en": "This isn't my jacket. Mine is blue.",
    "ru": "Это не моя куртка. Моя — синяя."
   },
   {
    "en": "Is this phone yours? — No, it's my sister's. It's hers.",
    "ru": "Это твой телефон? — Нет, это телефон моей сестры. Он её."
   },
   {
    "en": "Derek is our cousin. His house is next to ours.",
    "ru": "Дерек — наш двоюродный брат. Его дом рядом с нашим."
   },
   {
    "en": "Whose bikes are these? — They're theirs.",
    "ru": "Чьи это велосипеды? — Их."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Соедини пары: основная и абсолютная форма",
   "hint": "Чаще всего абсолютная форма = основная + *s*, без апострофа: your → yours. Запомни: *my → mine*, а *his* не меняется.",
   "items": [
    {
     "pairs": [
      {
       "l": "my",
       "r": "mine",
       "why": "*my → mine* — эту форму просто запоминаем."
      },
      {
       "l": "your",
       "r": "yours",
       "why": "your + s = *yours*, без апострофа."
      },
      {
       "l": "his",
       "r": "his",
       "why": "*his* в обеих формах одинаковое: his bike — the bike is his."
      },
      {
       "l": "her",
       "r": "hers",
       "why": "her + s = *hers*, без апострофа."
      },
      {
       "l": "our",
       "r": "ours",
       "why": "our + s = *ours*."
      },
      {
       "l": "their",
       "r": "theirs",
       "why": "their + s = *theirs*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "It's my ruler.",
        "r": "It's mine.",
        "why": "*my ruler* → *mine*: существительное не повторяем."
       },
       {
        "l": "It's your pen.",
        "r": "It's yours.",
        "why": "*your pen* → *yours*."
       },
       {
        "l": "It's his cap.",
        "r": "It's his.",
        "why": "*his cap* → *his*: форма не меняется."
       },
       {
        "l": "It's her bag.",
        "r": "It's hers.",
        "why": "*her bag* → *hers*."
       },
       {
        "l": "It's our dog.",
        "r": "It's ours.",
        "why": "*our dog* → *ours*."
       },
       {
        "l": "It's their car.",
        "r": "It's theirs.",
        "why": "*their car* → *theirs*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Основная или абсолютная форма?",
   "hint": "Посмотри, что идёт после пропуска. Есть существительное — основная форма (*my* cousin). Нет существительного — абсолютная (*mine*).",
   "items": [
    {
     "q": "This is ___ cousin, Derek. He's thirteen.",
     "opts": [
      {
       "t": "my",
       "ok": true,
       "why": "После пропуска стоит существительное *cousin* — нужна основная форма *my*."
      },
      {
       "t": "mine",
       "why": "*mine* стоит без существительного (It's mine). Перед cousin — основная форма *my*."
      }
     ],
     "retry": {
      "q": "Mary is ___ aunt. She lives in London.",
      "opts": [
       {
        "t": "our",
        "ok": true,
        "why": "После пропуска стоит существительное *aunt* — нужна основная форма *our*."
       },
       {
        "t": "ours",
        "why": "*ours* стоит без существительного (It's ours). Перед aunt — основная форма *our*."
       }
      ]
     }
    },
    {
     "q": "Look at that ID card. Is it Anna's? — Yes, it's ___.",
     "opts": [
      {
       "t": "hers",
       "ok": true,
       "why": "Anna — она. После пропуска нет существительного — абсолютная форма *hers* (= her ID card)."
      },
      {
       "t": "her",
       "why": "*her* ставится только перед существительным: her ID card. Без существительного — *hers*."
      },
      {
       "t": "her's",
       "why": "В абсолютной форме апострофа нет: *hers*."
      }
     ],
     "retry": {
      "q": "Are these bikes Tom and Jim's? — Yes, they're ___.",
      "opts": [
       {
        "t": "theirs",
        "ok": true,
        "why": "Tom и Jim — они. После пропуска нет существительного — абсолютная форма *theirs* (= their bikes)."
       },
       {
        "t": "their",
        "why": "*their* ставится только перед существительным: their bikes. Без существительного — *theirs*."
       },
       {
        "t": "their's",
        "why": "В абсолютной форме апострофа нет: *theirs*."
       }
      ]
     }
    },
    {
     "q": "Excuse me, is this phone ___? — Oh yes, it's mine. Thank you!",
     "opts": [
      {
       "t": "yours",
       "ok": true,
       "why": "После пропуска нет существительного — абсолютная форма *yours*: «Этот телефон твой?»"
      },
      {
       "t": "your",
       "why": "*your* ставится только перед существительным: your phone. Здесь phone уже было раньше, поэтому — *yours*."
      },
      {
       "t": "your's",
       "why": "В абсолютной форме апострофа нет: *yours*."
      }
     ],
     "retry": {
      "q": "Is this umbrella ___, Mrs Brown? — Yes, it is. Thank you!",
      "opts": [
       {
        "t": "yours",
        "ok": true,
        "why": "После пропуска нет существительного — абсолютная форма *yours*: «Этот зонт ваш?»"
       },
       {
        "t": "your",
        "why": "*your* ставится только перед существительным: your umbrella. Здесь umbrella уже было раньше, поэтому — *yours*."
       },
       {
        "t": "your's",
        "why": "В абсолютной форме апострофа нет: *yours*."
       }
      ]
     }
    },
    {
     "q": "Your bike is new. ___ is very old.",
     "opts": [
      {
       "t": "Mine",
       "ok": true,
       "why": "Чтобы не повторять bike, говорим *Mine* (= my bike)."
      },
      {
       "t": "My",
       "why": "После *My* обязательно нужно существительное (My bike is…). Без него — *Mine*."
      }
     ],
     "retry": {
      "q": "Her family is big. ___ is small — just Mum, Dad and me.",
      "opts": [
       {
        "t": "Mine",
        "ok": true,
        "why": "Чтобы не повторять family, говорим *Mine* (= my family)."
       },
       {
        "t": "My",
        "why": "После *My* обязательно нужно существительное (My family is…). Без него — *Mine*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Отметь абсолютные формы",
   "hint": "Абсолютная форма стоит *без* существительного: mine, yours, his, hers, ours, theirs. Если сразу после слова идёт существительное — это основная форма, её не отмечай.",
   "items": [
    {
     "task": "Нажми на все слова «чей?», после которых *нет* существительного.",
     "text": "This is our family photo. The big house is my grandparents' house, and the small one is ours. The dog is theirs too. Is your family big? Mine is very big!",
     "ok": [
      17,
      21,
      27
     ],
     "notes": {
      "2": "*our* стоит перед существительным family — это основная форма.",
      "9": "*my* стоит перед существительным (my grandparents' house) — основная форма.",
      "17": "*ours* = our house: существительное не повторяем.",
      "21": "*theirs* = their dog.",
      "24": "*your* стоит перед существительным family — основная форма.",
      "27": "*Mine* = my family."
     },
     "why": "Абсолютная форма заменяет «местоимение + существительное», поэтому после неё существительного нет.",
     "retry": {
      "task": "Нажми на все слова «чей?», после которых *нет* существительного.",
      "text": "Jim and I have got new bikes. My bike is blue and his is green. Our cousins have got bikes too, but theirs are old. Is that bike yours?",
      "ok": [
       12,
       22,
       28
      ],
      "notes": {
       "7": "*My* стоит перед существительным bike — основная форма.",
       "12": "*his* здесь без существительного (= his bike) — это абсолютная форма. Слово то же, что и в основной форме, но роль другая.",
       "15": "*Our* стоит перед существительным cousins — основная форма.",
       "22": "*theirs* = their bikes.",
       "28": "*yours* = your bike."
      },
      "why": "Абсолютная форма заменяет «местоимение + существительное», поэтому после неё существительного нет. *his* бывает и той, и другой формой — смотри, есть ли после него существительное."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Разложи по столбикам",
   "say": "Какое слово ставится перед существительным, а какое — без него?",
   "hint": "Основная форма (my, your, her, our, their) — перед существительным. Абсолютная (mine, yours, hers, ours, theirs) — без него.",
   "items": [
    {
     "cols": [
      "Перед существительным",
      "Без существительного"
     ],
     "why": "Основная форма — my bag, абсолютная — the bag is mine.",
     "cards": [
      {
       "t": "my",
       "c": 0,
       "why": "*my* — основная форма: my sister."
      },
      {
       "t": "hers",
       "c": 1,
       "why": "*hers* — абсолютная форма: The bag is hers."
      },
      {
       "t": "our",
       "c": 0,
       "why": "*our* — основная форма: our uncle."
      },
      {
       "t": "theirs",
       "c": 1,
       "why": "*theirs* — абсолютная форма: The house is theirs."
      },
      {
       "t": "your",
       "c": 0,
       "why": "*your* — основная форма: your cousin."
      },
      {
       "t": "mine",
       "c": 1,
       "why": "*mine* — абсолютная форма: The bike is mine."
      }
     ],
     "retry": {
      "cols": [
       "Перед существительным",
       "Без существительного"
      ],
      "why": "Основная форма — our flat, абсолютная — the flat is ours.",
      "cards": [
       {
        "t": "her",
        "c": 0,
        "why": "*her* — основная форма: her brother."
       },
       {
        "t": "ours",
        "c": 1,
        "why": "*ours* — абсолютная форма: The flat is ours."
       },
       {
        "t": "their",
        "c": 0,
        "why": "*their* — основная форма: their parents."
       },
       {
        "t": "yours",
        "c": 1,
        "why": "*yours* — абсолютная форма: Is this pen yours?"
       },
       {
        "t": "my",
        "c": 0,
        "why": "*my* — основная форма: my grandma."
       },
       {
        "t": "theirs",
        "c": 1,
        "why": "*theirs* — абсолютная форма: The dog is theirs."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Чьё это?",
   "hint": "Перед существительным — основная форма (your trainers). Без существительного — абсолютная (mine, his, theirs).",
   "items": [
    {
     "names": [
      "Kate",
      "Bob"
     ],
     "scene": "После физкультуры в раздевалке остались чужие вещи. Кейт и Боб разбираются, где чьё.",
     "lines": [
      {
       "who": 0,
       "t": "Bob, are these ___ trainers?",
       "opts": [
        {
         "t": "your",
         "ok": true,
         "why": "Дальше идёт существительное *trainers* — основная форма *your*."
        },
        {
         "t": "yours",
         "why": "*yours* стоит без существительного. Перед trainers — *your*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, they aren't ___. Mine are white.",
       "opts": [
        {
         "t": "mine",
         "ok": true,
         "why": "После пропуска нет существительного — абсолютная форма *mine*."
        },
        {
         "t": "my",
         "why": "*my* требует существительного после себя (my trainers). Без него — *mine*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Then they're Jim's. Look, his name is on them. They're ___.",
       "opts": [
        {
         "t": "his",
         "ok": true,
         "why": "Jim — он. *his* без существительного — та же форма: They're his."
        },
        {
         "t": "him",
         "why": "*him* — «его» в значении «кого?» (I can see him). На вопрос «чьи?» отвечает *his*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And whose water bottle is this?"
      },
      {
       "who": 0,
       "t": "Oh, it's ___! Thank you, Bob.",
       "opts": [
        {
         "t": "mine",
         "ok": true,
         "why": "Без существительного — абсолютная форма *mine*: «Она моя!»"
        },
        {
         "t": "my",
         "why": "*my* требует существительного после себя (my water bottle). Без него — *mine*."
        },
        {
         "t": "me",
         "why": "*me* — «меня, мне». На вопрос «чей?» отвечает *mine*."
        }
       ]
      },
      {
       "who": 1,
       "t": "What about these two jackets? Are they the twins' jackets?"
      },
      {
       "who": 0,
       "t": "Yes, they're ___.",
       "opts": [
        {
         "t": "theirs",
         "ok": true,
         "why": "Близнецы — они. Без существительного — абсолютная форма *theirs*."
        },
        {
         "t": "their",
         "why": "*their* требует существительного после себя (their jackets). Без него — *theirs*."
        },
        {
         "t": "their's",
         "why": "В абсолютной форме апострофа нет: *theirs*."
        }
       ]
      }
     ],
     "why": "Перед существительным — основная форма (your trainers), без существительного — абсолютная (mine, his, theirs).",
     "retry": {
      "names": [
       "Anna",
       "Derek"
      ],
      "scene": "Семья едет на море. Анна и её двоюродный брат Дерек грузят сумки в машину.",
      "lines": [
       {
        "who": 0,
        "t": "Whose is this big suitcase? Is it ___?",
        "opts": [
         {
          "t": "yours",
          "ok": true,
          "why": "После пропуска нет существительного — абсолютная форма *yours*."
         },
         {
          "t": "your",
          "why": "*your* требует существительного после себя (your suitcase). Без него — *yours*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, it isn't. ___ is small and black.",
        "opts": [
         {
          "t": "Mine",
          "ok": true,
          "why": "Чтобы не повторять suitcase, говорим *Mine* (= my suitcase)."
         },
         {
          "t": "My",
          "why": "После *My* обязательно нужно существительное. Без него — *Mine*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Then it's Aunt Mary's. Look, her name is on it. It's ___.",
        "opts": [
         {
          "t": "hers",
          "ok": true,
          "why": "Aunt Mary — она. Без существительного — абсолютная форма *hers*."
         },
         {
          "t": "her",
          "why": "*her* требует существительного после себя (her suitcase). Без него — *hers*."
         },
         {
          "t": "she",
          "why": "*she* — «она». На вопрос «чей?» отвечает *hers*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And these two bags?"
       },
       {
        "who": 0,
        "t": "They're ___. Mum and Dad always take two bags.",
        "opts": [
         {
          "t": "theirs",
          "ok": true,
          "why": "Мама и папа — они. Без существительного — абсолютная форма *theirs*."
         },
         {
          "t": "their",
          "why": "*their* требует существительного после себя (their bags). Без него — *theirs*."
         },
         {
          "t": "them",
          "why": "*them* — «их» в значении «кого?» (I can see them). На вопрос «чьи?» отвечает *theirs*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK. And where's ___ bag, Anna?",
        "opts": [
         {
          "t": "your",
          "ok": true,
          "why": "Дальше идёт существительное *bag* — основная форма *your*."
         },
         {
          "t": "yours",
          "why": "*yours* стоит без существительного. Перед bag — *your*."
         }
        ]
       }
      ],
      "why": "Перед существительным — основная форма (your bag), без существительного — абсолютная (yours, mine, hers, theirs)."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши абсолютную форму",
   "say": "Ответь одним словом, чтобы не повторять существительное.",
   "hint": "Абсолютные формы: mine, yours, his, hers, ours, theirs. Апострофа в них нет. Подумай, кто владелец: он, она, мы или они?",
   "items": [
    {
     "q": "This isn't my jacket. It's Bob's. It's ___.",
     "answers": [
      "his"
     ],
     "why": "Bob — он: his jacket → *his*. Эта форма не меняется.",
     "wrong": [
      {
       "a": [
        "him"
       ],
       "why": "*him* — «его» в значении «кого?» (I know him). На вопрос «чей?» — *his*."
      },
      {
       "a": [
        "hers"
       ],
       "why": "*hers* — «её». Bob — мальчик, значит *his*."
      }
     ],
     "other": "Bob — он. Какое слово значит «его» (чей?)?",
     "retry": {
      "q": "That isn't Kate's phone. It's her brother's. It's ___.",
      "answers": [
       "his"
      ],
      "why": "Брат — он: his phone → *his*. Эта форма не меняется.",
      "wrong": [
       {
        "a": [
         "him"
        ],
        "why": "*him* — «его» в значении «кого?» (I know him). На вопрос «чей?» — *his*."
       },
       {
        "a": [
         "hers"
        ],
        "why": "*hers* — «её». Телефон брата, а брат — он, значит *his*."
       }
      ],
      "other": "Брат — он. Какое слово значит «его» (чей?)?"
     }
    },
    {
     "q": "Are these your sister's books? — Yes, they're ___.",
     "answers": [
      "hers"
     ],
     "why": "Сестра — она: her books → *hers*.",
     "wrong": [
      {
       "a": [
        "her"
       ],
       "why": "*her* ставится перед существительным (her books). Без него — *hers*."
      },
      {
       "a": [
        "her's"
       ],
       "why": "В *hers* нет апострофа."
      },
      {
       "a": [
        "his"
       ],
       "why": "*his* — «его». Сестра — она, значит *hers*."
      }
     ],
     "other": "Сестра — она. Какое слово значит «её» без существительного?",
     "retry": {
      "q": "Is this your aunt's car? — Yes, it's ___.",
      "answers": [
       "hers"
      ],
      "why": "Тётя — она: her car → *hers*.",
      "wrong": [
       {
        "a": [
         "her"
        ],
        "why": "*her* ставится перед существительным (her car). Без него — *hers*."
       },
       {
        "a": [
         "her's"
        ],
        "why": "В *hers* нет апострофа."
       },
       {
        "a": [
         "his"
        ],
        "why": "*his* — «его». Тётя — она, значит *hers*."
       }
      ],
      "other": "Тётя — она. Какое слово значит «её» без существительного?"
     }
    },
    {
     "q": "We live in a flat. Our cousins live in a house. The house is ___.",
     "answers": [
      "theirs"
     ],
     "why": "Двоюродные братья и сёстры — они: their house → *theirs*.",
     "wrong": [
      {
       "a": [
        "their"
       ],
       "why": "*their* ставится перед существительным (their house). Без него — *theirs*."
      },
      {
       "a": [
        "their's"
       ],
       "why": "В *theirs* нет апострофа."
      },
      {
       "a": [
        "there's"
       ],
       "why": "*there's* = there is («есть, имеется»). «Их» — *theirs*."
      },
      {
       "a": [
        "ours"
       ],
       "why": "Мы живём в квартире, а дом — у двоюродных братьев и сестёр. Он *theirs*."
      }
     ],
     "other": "Cousins — они. Какое слово значит «их» без существительного?",
     "retry": {
      "q": "Our grandparents have got a big dog. The dog is ___.",
      "answers": [
       "theirs"
      ],
      "why": "Бабушка и дедушка — они: their dog → *theirs*.",
      "wrong": [
       {
        "a": [
         "their"
        ],
        "why": "*their* ставится перед существительным (their dog). Без него — *theirs*."
       },
       {
        "a": [
         "their's"
        ],
        "why": "В *theirs* нет апострофа."
       },
       {
        "a": [
         "there's"
        ],
        "why": "*there's* = there is («есть, имеется»). «Их» — *theirs*."
       },
       {
        "a": [
         "ours"
        ],
        "why": "Собака у бабушки с дедушкой — она *theirs*."
       }
      ],
      "other": "Grandparents — они. Какое слово значит «их» без существительного?"
     }
    },
    {
     "q": "My brother and I have got a new computer. It's ___.",
     "answers": [
      "ours"
     ],
     "why": "Брат и я — это мы: our computer → *ours*.",
     "wrong": [
      {
       "a": [
        "our"
       ],
       "why": "*our* ставится перед существительным (our computer). Без него — *ours*."
      },
      {
       "a": [
        "our's"
       ],
       "why": "В *ours* нет апострофа."
      },
      {
       "a": [
        "mine"
       ],
       "why": "Компьютер общий — у брата и у меня, значит «наш»: *ours*."
      }
     ],
     "other": "Брат и я — это мы. Какое слово значит «наш» без существительного?",
     "retry": {
      "q": "Mum, Dad and I have got a new car. It's ___.",
      "answers": [
       "ours"
      ],
      "why": "Мама, папа и я — это мы: our car → *ours*.",
      "wrong": [
       {
        "a": [
         "our"
        ],
        "why": "*our* ставится перед существительным (our car). Без него — *ours*."
       },
       {
        "a": [
         "our's"
        ],
        "why": "В *ours* нет апострофа."
       },
       {
        "a": [
         "mine"
        ],
        "why": "Машина общая — у всей семьи, значит «наша»: *ours*."
       }
      ],
      "other": "Мама, папа и я — это мы. Какое слово значит «наш» без существительного?"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Абсолютная форма стоит без существительного, основная — только перед ним.",
   "items": [
    {
     "q": "Четыре слова могут стоять в конце: This is ___. Какое — нет?",
     "cards": [
      {
       "t": "mine",
       "why": "*mine* — абсолютная форма: This is mine."
      },
      {
       "t": "yours",
       "why": "*yours* — абсолютная форма: This is yours."
      },
      {
       "t": "hers",
       "why": "*hers* — абсолютная форма: This is hers."
      },
      {
       "t": "their",
       "ok": true,
       "why": "*their* — основная форма, после неё нужно существительное: their car. Без существительного — *theirs*."
      },
      {
       "t": "ours",
       "why": "*ours* — абсолютная форма: This is ours."
      }
     ],
     "why": "mine, yours, hers, ours — абсолютные формы, а their требует существительного.",
     "retry": {
      "q": "Четыре слова могут стоять в конце: This is ___. Какое — нет?",
      "cards": [
       {
        "t": "ours",
        "why": "*ours* — абсолютная форма: This is ours."
       },
       {
        "t": "theirs",
        "why": "*theirs* — абсолютная форма: This is theirs."
       },
       {
        "t": "my",
        "ok": true,
        "why": "*my* — основная форма, после неё нужно существительное: my bag. Без существительного — *mine*."
       },
       {
        "t": "yours",
        "why": "*yours* — абсолютная форма: This is yours."
       },
       {
        "t": "hers",
        "why": "*hers* — абсолютная форма: This is hers."
       }
      ],
      "why": "ours, theirs, yours, hers — абсолютные формы, а my требует существительного."
     }
    },
    {
     "q": "В каком предложении ошибка?",
     "cards": [
      {
       "t": "The red bike is mine.",
       "why": "Верно: в конце без существительного — *mine*."
      },
      {
       "t": "Is this pen yours?",
       "why": "Верно: после pen нет нового существительного — *yours*."
      },
      {
       "t": "This is ours house.",
       "ok": true,
       "why": "Перед существительным house нужна основная форма: This is *our* house."
      },
      {
       "t": "The cat is hers.",
       "why": "Верно: без существительного — *hers*."
      }
     ],
     "why": "Перед существительным — основная форма (our house), без него — абсолютная (mine, yours, hers).",
     "retry": {
      "q": "В каком предложении ошибка?",
      "cards": [
       {
        "t": "These books are theirs.",
        "why": "Верно: без существительного — *theirs*."
       },
       {
        "t": "Is that bag yours?",
        "why": "Верно: после bag нет нового существительного — *yours*."
       },
       {
        "t": "This is mine phone.",
        "ok": true,
        "why": "Перед существительным phone нужна основная форма: This is *my* phone."
       },
       {
        "t": "The blue car is ours.",
        "why": "Верно: без существительного — *ours*."
       }
      ],
      "why": "Перед существительным — основная форма (my phone), без него — абсолютная (theirs, yours, ours)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перестрой предложение",
   "say": "Образец: This is my bike. → This bike is mine.",
   "hint": "Существительное переходит вперёд (This bike…), а в конце остаётся абсолютная форма: my → *mine*, her → *hers*, our → *ours*, their → *theirs*, your → *yours*.",
   "items": [
    {
     "src": "This is my bag.",
     "answers": [
      "This bag is mine."
     ],
     "why": "*my bag* → This bag is *mine*: существительное ушло вперёд, в конце — абсолютная форма.",
     "wrong": [
      {
       "a": [
        "This bag is my."
       ],
       "why": "В конце нет существительного — нужна абсолютная форма *mine*, а не my."
      },
      {
       "a": [
        "This is mine bag."
       ],
       "why": "*mine* не ставится перед существительным. Нужно: This bag is *mine*."
      }
     ],
     "other": "Начни так: This bag is … — и закончи абсолютной формой.",
     "retry": {
      "src": "This is my cap.",
      "answers": [
       "This cap is mine."
      ],
      "why": "*my cap* → This cap is *mine*: существительное ушло вперёд, в конце — абсолютная форма.",
      "wrong": [
       {
        "a": [
         "This cap is my."
        ],
        "why": "В конце нет существительного — нужна абсолютная форма *mine*, а не my."
       },
       {
        "a": [
         "This is mine cap."
        ],
        "why": "*mine* не ставится перед существительным. Нужно: This cap is *mine*."
       }
      ],
      "other": "Начни так: This cap is … — и закончи абсолютной формой."
     }
    },
    {
     "src": "These are her trainers.",
     "answers": [
      "These trainers are hers."
     ],
     "why": "*her trainers* → These trainers are *hers*.",
     "wrong": [
      {
       "a": [
        "These trainers are her."
       ],
       "why": "В конце нет существительного — нужна абсолютная форма *hers*."
      },
      {
       "a": [
        "These trainers are her's."
       ],
       "why": "В *hers* нет апострофа."
      }
     ],
     "other": "Начни так: These trainers are … — и закончи абсолютной формой.",
     "retry": {
      "src": "These are her photos.",
      "answers": [
       "These photos are hers."
      ],
      "why": "*her photos* → These photos are *hers*.",
      "wrong": [
       {
        "a": [
         "These photos are her."
        ],
        "why": "В конце нет существительного — нужна абсолютная форма *hers*."
       },
       {
        "a": [
         "These photos are her's."
        ],
        "why": "В *hers* нет апострофа."
       }
      ],
      "other": "Начни так: These photos are … — и закончи абсолютной формой."
     }
    },
    {
     "src": "That is their car.",
     "answers": [
      "That car is theirs."
     ],
     "why": "*their car* → That car is *theirs*.",
     "wrong": [
      {
       "a": [
        "That car is their."
       ],
       "why": "В конце нет существительного — нужна абсолютная форма *theirs*."
      },
      {
       "a": [
        "That car is their's.",
        "That car is there's."
       ],
       "why": "Пишется *theirs* — без апострофа. there's = there is («есть, имеется»)."
      }
     ],
     "other": "Начни так: That car is … — и закончи абсолютной формой.",
     "retry": {
      "src": "That is our house.",
      "answers": [
       "That house is ours."
      ],
      "why": "*our house* → That house is *ours*.",
      "wrong": [
       {
        "a": [
         "That house is our."
        ],
        "why": "В конце нет существительного — нужна абсолютная форма *ours*."
       },
       {
        "a": [
         "That house is our's."
        ],
        "why": "В *ours* нет апострофа."
       }
      ],
      "other": "Начни так: That house is … — и закончи абсолютной формой."
     }
    },
    {
     "src": "Is this your phone?",
     "answers": [
      "Is this phone yours?"
     ],
     "why": "*your phone* → Is this phone *yours*? Порядок вопроса не меняется: Is this phone …?",
     "wrong": [
      {
       "a": [
        "Is this phone your?"
       ],
       "why": "В конце нет существительного — нужна абсолютная форма *yours*."
      },
      {
       "a": [
        "Is this phone your's?"
       ],
       "why": "В *yours* нет апострофа."
      }
     ],
     "other": "Начни так: Is this phone … — и закончи абсолютной формой.",
     "retry": {
      "src": "Are these your keys?",
      "answers": [
       "Are these keys yours?"
      ],
      "why": "*your keys* → Are these keys *yours*? Порядок вопроса не меняется: Are these keys …?",
      "wrong": [
       {
        "a": [
         "Are these keys your?"
        ],
        "why": "В конце нет существительного — нужна абсолютная форма *yours*."
       },
       {
        "a": [
         "Are these keys your's?"
        ],
        "why": "В *yours* нет апострофа."
       }
      ],
      "other": "Начни так: Are these keys … — и закончи абсолютной формой."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Основная форма (my, our, your) стоит перед существительным, абсолютная (mine, ours, hers…) — без него.",
   "items": [
    {
     "ru": "Эта куртка не моя.",
     "words": [
      "this",
      "jacket",
      "isn't",
      "mine"
     ],
     "answer": "This jacket isn't mine.",
     "why": "Существительное jacket — впереди, в конце абсолютная форма *mine*.",
     "wrong": [
      {
       "a": "this mine jacket isn't",
       "why": "*mine* не ставится перед существительным. Начни с This jacket isn't…"
      }
     ],
     "other": "Начни с This jacket … — абсолютная форма встанет в конец.",
     "retry": {
      "ru": "Этот телефон не её.",
      "words": [
       "this",
       "phone",
       "isn't",
       "hers"
      ],
      "answer": "This phone isn't hers.",
      "why": "Существительное phone — впереди, в конце абсолютная форма *hers*.",
      "wrong": [
       {
        "a": "this hers phone isn't",
        "why": "*hers* не ставится перед существительным. Начни с This phone isn't…"
       }
      ],
      "other": "Начни с This phone … — абсолютная форма встанет в конец."
     }
    },
    {
     "ru": "Это твоя сумка или её?",
     "words": [
      "is",
      "this",
      "bag",
      "yours",
      "or",
      "hers"
     ],
     "answer": "Is this bag yours or hers?",
     "alt": [
      "Is this bag hers or yours?"
     ],
     "why": "Вопрос начинается с *Is*, после bag — абсолютные формы *yours* и *hers*.",
     "wrong": [
      {
       "a": "this bag is yours or hers",
       "why": "Так получилось утверждение. В вопросе *Is* стоит первым: Is this bag…?"
      }
     ],
     "other": "Вопрос начинается с Is this bag …",
     "retry": {
      "ru": "Это ваш дом или их?",
      "words": [
       "is",
       "this",
       "house",
       "yours",
       "or",
       "theirs"
      ],
      "answer": "Is this house yours or theirs?",
      "alt": [
       "Is this house theirs or yours?"
      ],
      "why": "Вопрос начинается с *Is*, после house — абсолютные формы *yours* и *theirs*.",
      "wrong": [
       {
        "a": "this house is yours or theirs",
        "why": "Так получилось утверждение. В вопросе *Is* стоит первым: Is this house…?"
       }
      ],
      "other": "Вопрос начинается с Is this house …"
     }
    },
    {
     "ru": "Их квартира маленькая, а наша — большая.",
     "words": [
      "their",
      "flat",
      "is",
      "small,",
      "but",
      "ours",
      "is",
      "big"
     ],
     "answer": "Their flat is small, but ours is big.",
     "why": "*Their* — перед существительным flat, *ours* (= our flat) — без существительного.",
     "wrong": [
      {
       "a": "ours flat is big but their is small",
       "why": "Наоборот: *ours* не ставится перед существительным, а *their* не стоит без него. Their flat… ours is…"
      }
     ],
     "other": "Начни с Their flat is small, … — а вторую квартиру не называй снова.",
     "retry": {
      "ru": "Моя комната большая, а его — маленькая.",
      "words": [
       "my",
       "room",
       "is",
       "big,",
       "but",
       "his",
       "is",
       "small"
      ],
      "answer": "My room is big, but his is small.",
      "why": "*My* — перед существительным room, *his* (= his room) — без существительного.",
      "wrong": [
       {
        "a": "his room is big but my is small",
        "why": "*my* без существительного не употребляется — было бы mine. Здесь my стоит перед room: My room is big, but his is small."
       }
      ],
      "other": "Начни с My room is big, … — а вторую комнату не называй снова.",
      "alt": [
       "His is small, but my room is big."
      ]
     },
     "alt": [
      "Ours is big, but their flat is small."
     ]
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "Перед существительным — my, your, his, her, our, their. Без существительного — mine, yours, his, hers, ours, theirs. Апострофа в них нет.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "This is my uncle, Derek.",
       "ok": true,
       "why": "Здесь всё верно: перед существительным uncle — основная форма *my*.",
       "brief": "Перед uncle — *my*."
      },
      {
       "s": "The blue bike is her's.",
       "ok": false,
       "why": "В абсолютной форме нет апострофа: The blue bike is *hers*.",
       "brief": "Апострофа нет: *hers*."
      },
      {
       "s": "Mine sister is twelve.",
       "ok": false,
       "why": "Перед существительным sister — основная форма: *My* sister is twelve.",
       "brief": "Перед sister — *My*."
      },
      {
       "s": "Our flat is small, but theirs is big.",
       "ok": true,
       "why": "Здесь всё верно: *theirs* = their flat, существительное не повторяем.",
       "brief": "*theirs* = their flat."
      },
      {
       "s": "This dog is our.",
       "ok": false,
       "why": "В конце нет существительного — нужна абсолютная форма: This dog is *ours*.",
       "brief": "Без существительного — *ours*."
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
        "s": "Her cousin lives in Moscow.",
        "ok": true,
        "why": "Здесь всё верно: перед существительным cousin — основная форма *Her*.",
        "brief": "Перед cousin — *Her*."
       },
       {
        "s": "These books are your's.",
        "ok": false,
        "why": "В абсолютной форме нет апострофа: These books are *yours*.",
        "brief": "Апострофа нет: *yours*."
       },
       {
        "s": "Theirs house is next to ours.",
        "ok": false,
        "why": "Перед существительным house — основная форма: *Their* house is next to ours.",
        "brief": "Перед house — *Their*."
       },
       {
        "s": "My bag is red, and his is green.",
        "ok": true,
        "why": "Здесь всё верно: *his* без существительного = his bag.",
        "brief": "*his* = his bag."
       },
       {
        "s": "The cat is my.",
        "ok": false,
        "why": "В конце нет существительного — нужна абсолютная форма: The cat is *mine*.",
        "brief": "Без существительного — *mine*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Перед существительным — my, your, our, their, her. Без существительного — mine, yours, ours, theirs, hers. Апострофа в них нет.",
   "items": [
    {
     "s": "Is this bike your?",
     "bad": 3,
     "fix": [
      "yours"
     ],
     "why": "После bike нет нового существительного — абсолютная форма *yours*.",
     "wrong": [
      {
       "a": [
        "your's"
       ],
       "why": "В *yours* нет апострофа."
      }
     ],
     "retry": {
      "s": "Are these trainers your?",
      "bad": 3,
      "fix": [
       "yours"
      ],
      "why": "После trainers нет нового существительного — абсолютная форма *yours*.",
      "wrong": [
       {
        "a": [
         "your's"
        ],
        "why": "В *yours* нет апострофа."
       }
      ]
     }
    },
    {
     "s": "Mine cousin lives in London.",
     "bad": 0,
     "fix": [
      "My"
     ],
     "why": "Перед существительным cousin — основная форма *My*.",
     "wrong": [
      {
       "a": [
        "me",
        "I"
       ],
       "why": "*I* — «я», *me* — «меня, мне». «Мой» перед существительным — *my*."
      }
     ],
     "retry": {
      "s": "Ours grandparents live in a village.",
      "bad": 0,
      "fix": [
       "Our"
      ],
      "why": "Перед существительным grandparents — основная форма *Our*.",
      "wrong": [
       {
        "a": [
         "we",
         "us"
        ],
        "why": "*we* — «мы», *us* — «нас, нам». «Наши» перед существительным — *our*."
       }
      ]
     }
    },
    {
     "s": "This ID card isn't her's. It's mine.",
     "bad": 4,
     "fix": [
      "hers"
     ],
     "why": "В абсолютной форме нет апострофа: *hers*.",
     "wrong": [
      {
       "a": [
        "her"
       ],
       "why": "*her* ставится перед существительным (her ID card). Без него — *hers*."
      }
     ],
     "retry": {
      "s": "That dog isn't our's. It's theirs.",
      "bad": 3,
      "fix": [
       "ours"
      ],
      "why": "В абсолютной форме нет апострофа: *ours*.",
      "wrong": [
       {
        "a": [
         "our"
        ],
        "why": "*our* ставится перед существительным (our dog). Без него — *ours*."
       }
      ]
     }
    },
    {
     "s": "Our house is old, but their is new.",
     "bad": 5,
     "fix": [
      "theirs"
     ],
     "why": "*their* без существительного не стоит. Здесь house не повторяем — нужна абсолютная форма *theirs*.",
     "wrong": [
      {
       "a": [
        "their's",
        "there's"
       ],
       "why": "Пишется *theirs* — без апострофа. there's = there is."
      }
     ],
     "retry": {
      "s": "My trainers are white, and her are black.",
      "bad": 5,
      "fix": [
       "hers"
      ],
      "why": "*her* без существительного не стоит. Здесь trainers не повторяем — нужна абсолютная форма *hers* (= her trainers).",
      "wrong": [
       {
        "a": [
         "her's"
        ],
        "why": "В *hers* нет апострофа."
       },
       {
        "a": [
         "she"
        ],
        "why": "*she* — «она». Нужно «её» (чьи кроссовки?) без существительного — *hers*."
       }
      ]
     }
    }
   ]
  }
 ]
};
