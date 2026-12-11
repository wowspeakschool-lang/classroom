/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-past-simple-uses",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Past Simple",
 "title": "Past Simple: yesterday, two days ago, in 2010",
 "video": "10+/10+/Tense overview (Present Simple, Past Simple, Present Perfect)/video1078674295.mp4",
 "memo": {
  "rule": "Past Simple — когда речь о том, что случилось в прошлом, и сказано, *когда именно*. Подсказывают слова времени: {p:yesterday, last week, two days ago, in 2010}.",
  "table": {
   "head": [
    "Подсказка",
    "Пример"
   ],
   "rows": [
    [
     "{p:yesterday}\n{p:yesterday morning / evening}",
     "I phoned Gran {p:yesterday evening}.\nЯ звонил бабушке вчера вечером."
    ],
    [
     "{p:last} night / week / year",
     "We moved {p:last year}.\nМы переехали в прошлом году."
    ],
    [
     "срок + {p:ago}",
     "They met {p:two years ago}.\nОни познакомились два года назад."
    ],
    [
     "{p:in} 2010, {p:in} May\n{p:on} Monday\n{p:at} 7 o'clock",
     "My parents got married {p:in 2008}.\nРодители поженились в 2008 году."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "We met ago two years.",
    "good": "We met two years ago.",
    "why": "*ago* ставим после срока: two years ago."
   },
   {
    "bad": "I saw him yesterday night.",
    "good": "I saw him last night.",
    "why": "«Вчера вечером / ночью» — *last night*."
   },
   {
    "bad": "I called her the last week.",
    "good": "I called her last week.",
    "why": "last week, last year — без *the*."
   }
  ],
  "remember": "{p:ago} — *после* срока: three days {p:ago} = три дня назад. А «вчера вечером» по-английски часто {p:last night}.",
  "note": "Слово времени можно поставить в начало или в конец: Yesterday I called Tom. = I called Tom yesterday.",
  "examples": [
   {
    "en": "My cousin passed his driving test two weeks ago.",
    "ru": "Мой двоюродный брат сдал на права две недели назад."
   },
   {
    "en": "We visited our relatives in Wales last summer.",
    "ru": "Прошлым летом мы навещали родственников в Уэльсе."
   },
   {
    "en": "My parents got married in 2008.",
    "ru": "Мои родители поженились в 2008 году."
   },
   {
    "en": "I made up with my brother last night.",
    "ru": "Вчера вечером я помирился с братом."
   }
  ]
 },
 "exercises": [
  {
   "type": "dialogue",
   "title": "Когда это было?",
   "hint": "Срок + ago; last без the; в год — in. «Вчера вечером» — last night или yesterday evening.",
   "items": [
    {
     "names": [
      "Chloe",
      "Ryan"
     ],
     "scene": "Хлоя расспрашивает Райана о его лучшей подруге Элле.",
     "lines": [
      {
       "who": 0,
       "t": "When did you meet Ella?"
      },
      {
       "who": 1,
       "t": "We met two years ___.",
       "opts": [
        {
         "t": "ago",
         "ok": true,
         "why": "Срок + *ago*: two years ago — два года назад."
        },
        {
         "t": "last",
         "why": "*last* ставим перед словом: last year. После срока — *ago*."
        },
        {
         "t": "before",
         "why": "«Назад» от сегодняшнего дня — *ago*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And when did you become best friends?"
      },
      {
       "who": 1,
       "t": "___ summer, at a camp.",
       "opts": [
        {
         "t": "Last",
         "ok": true,
         "why": "*Last summer* — прошлым летом."
        },
        {
         "t": "The last",
         "why": "*last summer* — без the."
        },
        {
         "t": "In last",
         "why": "Перед last предлог не нужен: *last summer*."
        }
       ]
      },
      {
       "who": 1,
       "t": "We ___ a tent for two weeks!",
       "opts": [
        {
         "t": "shared",
         "ok": true,
         "why": "Это было прошлым летом: Past Simple *shared*."
        },
        {
         "t": "share",
         "why": "Речь о прошлом лете — нужен Past Simple: *shared*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! And when did you last see her?"
      },
      {
       "who": 1,
       "t": "Yesterday ___. We went to the cinema.",
       "opts": [
        {
         "t": "evening",
         "ok": true,
         "why": "*Yesterday evening* — вчера вечером."
        },
        {
         "t": "night",
         "why": "Так не говорят. «Вчера вечером» — *yesterday evening* или *last night*."
        }
       ]
      }
     ],
     "why": "two years ago, last summer, yesterday evening — подсказки прошлого; shared — Past Simple.",
     "retry": {
      "names": [
       "Ann",
       "Max"
      ],
      "scene": "Макс показывает Энн старое фото бабушки и дедушки.",
      "lines": [
       {
        "who": 0,
        "t": "Your grandparents look so young here!"
       },
       {
        "who": 1,
        "t": "It's an old photo. They got married ___ 1985.",
        "opts": [
         {
          "t": "in",
          "ok": true,
          "why": "С годом — *in*: in 1985."
         },
         {
          "t": "on",
          "why": "on — с днями: on Monday. С годом — *in*."
         },
         {
          "t": "at",
          "why": "at — с часами: at 5 o'clock. С годом — *in*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Grandad ___ Grandma at a concert a year before that.",
        "opts": [
         {
          "t": "met",
          "ok": true,
          "why": "Это было в прошлом: Past Simple *met*."
         },
         {
          "t": "meets",
          "why": "Речь о прошлом — нужен Past Simple: *met*."
         }
        ]
       },
       {
        "who": 0,
        "t": "When did you last see them?"
       },
       {
        "who": 1,
        "t": "Three weeks ___, on my birthday.",
        "opts": [
         {
          "t": "ago",
          "ok": true,
          "why": "Срок + *ago*: three weeks ago."
         },
         {
          "t": "before",
          "why": "«Назад» от сегодняшнего дня — *ago*."
         },
         {
          "t": "last",
          "why": "*last* ставим перед словом: last week. После срока — *ago*."
         }
        ]
       },
       {
        "who": 1,
        "t": "But Mum phoned them ___ night.",
        "opts": [
         {
          "t": "last",
          "ok": true,
          "why": "*last night* — вчера вечером."
         },
         {
          "t": "yesterday",
          "why": "Так не говорят: «вчера вечером» — *last night*."
         },
         {
          "t": "the last",
          "why": "*last night* — без the."
         }
        ]
       }
      ],
      "why": "in 1985, three weeks ago, last night — подсказки прошлого; met — Past Simple."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в нужной форме. Смотри на слова времени!",
   "hint": "Сказано, когда это было в прошлом (ago, last, yesterday, in + год) — Past Simple.",
   "items": [
    {
     "q": "My cousin ___ his driving test two weeks ago. (pass)",
     "answers": [
      "passed"
     ],
     "why": "two weeks ago — прошлое: *passed*.",
     "wrong": [
      {
       "a": [
        "pass",
        "passes"
       ],
       "why": "two weeks ago — прошлое: нужен Past Simple *passed*."
      }
     ],
     "other": "pass + ed.",
     "retry": {
      "q": "We ___ to a new flat last spring. (move)",
      "answers": [
       "moved"
      ],
      "why": "last spring — прошлое: *moved*.",
      "wrong": [
       {
        "a": [
         "move",
         "moves"
        ],
        "why": "last spring — прошлое: *moved*."
       }
      ],
      "other": "move + d."
     }
    },
    {
     "q": "I usually walk to school, but yesterday Dad ___ me there. (drive)",
     "answers": [
      "drove"
     ],
     "why": "yesterday — прошлое; drive — неправильный: *drove*.",
     "wrong": [
      {
       "a": [
        "drived"
       ],
       "why": "drive — неправильный: *drove*."
      },
      {
       "a": [
        "drive",
        "drives"
       ],
       "why": "yesterday — прошлое: *drove*."
      }
     ],
     "other": "drive → drove.",
     "retry": {
      "q": "I usually have lunch at school, but last Friday I ___ lunch with my uncle. (have)",
      "answers": [
       "had"
      ],
      "why": "last Friday — прошлое; have — неправильный: *had*.",
      "wrong": [
       {
        "a": [
         "haved"
        ],
        "why": "have — неправильный: *had*."
       },
       {
        "a": [
         "have",
         "has"
        ],
        "why": "last Friday — прошлое: *had*."
       }
      ],
      "other": "have → had."
     }
    },
    {
     "q": "My parents ___ married in 2005. (get)",
     "answers": [
      "got"
     ],
     "why": "in 2005 — прошлое; get — неправильный: *got*.",
     "wrong": [
      {
       "a": [
        "getted"
       ],
       "why": "get — неправильный: *got*."
      },
      {
       "a": [
        "get",
        "gets"
       ],
       "why": "in 2005 — прошлое: *got*."
      }
     ],
     "other": "get → got.",
     "retry": {
      "q": "Grandad ___ school in 1968, when he was sixteen. (leave)",
      "answers": [
       "left"
      ],
      "why": "in 1968 — прошлое; leave — неправильный: *left*.",
      "wrong": [
       {
        "a": [
         "leaved"
        ],
        "why": "leave — неправильный: *left*."
       },
       {
        "a": [
         "leave",
         "leaves"
        ],
        "why": "in 1968 — прошлое: *left*."
       }
      ],
      "other": "leave → left."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Прошлое или нет?",
   "say": "Какие слова подсказывают Past Simple?",
   "hint": "Past Simple — когда указано время в прошлом: вчера, назад, прошлый, год, который уже был.",
   "items": [
    {
     "cols": [
      "Подсказка Past Simple",
      "Не о прошлом"
     ],
     "why": "Прошлое: yesterday morning, a week ago, last night, in 2016. Не о прошлом: every weekend, next year, at the moment, tomorrow.",
     "cards": [
      {
       "t": "yesterday morning",
       "c": 0,
       "why": "Вчера утром — прошлое."
      },
      {
       "t": "every weekend",
       "c": 1,
       "why": "Каждые выходные — привычка, Present Simple."
      },
      {
       "t": "a week ago",
       "c": 0,
       "why": "Неделю назад — прошлое."
      },
      {
       "t": "next year",
       "c": 1,
       "why": "В следующем году — будущее."
      },
      {
       "t": "last night",
       "c": 0,
       "why": "Вчера вечером — прошлое."
      },
      {
       "t": "at the moment",
       "c": 1,
       "why": "Сейчас — настоящее."
      },
      {
       "t": "in 2016",
       "c": 0,
       "why": "2016 год уже прошёл."
      },
      {
       "t": "tomorrow",
       "c": 1,
       "why": "Завтра — будущее."
      }
     ],
     "retry": {
      "cols": [
       "Подсказка Past Simple",
       "Не о прошлом"
      ],
      "why": "Прошлое: two hours ago, last summer, yesterday evening, in 1999. Не о прошлом: usually, now, in 2040, next week.",
      "cards": [
       {
        "t": "two hours ago",
        "c": 0,
        "why": "Два часа назад — прошлое."
       },
       {
        "t": "usually",
        "c": 1,
        "why": "Обычно — привычка, Present Simple."
       },
       {
        "t": "last summer",
        "c": 0,
        "why": "Прошлым летом — прошлое."
       },
       {
        "t": "now",
        "c": 1,
        "why": "Сейчас — настоящее."
       },
       {
        "t": "yesterday evening",
        "c": 0,
        "why": "Вчера вечером — прошлое."
       },
       {
        "t": "in 2040",
        "c": 1,
        "why": "2040 год ещё не наступил."
       },
       {
        "t": "in 1999",
        "c": 0,
        "why": "1999 год уже прошёл."
       },
       {
        "t": "next week",
        "c": 1,
        "why": "На следующей неделе — будущее."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Кто + глагол в Past Simple + когда. Время можно поставить и в начало.",
   "items": [
    {
     "ru": "Мы познакомились три года назад.",
     "words": [
      "We",
      "met",
      "three",
      "years",
      "ago"
     ],
     "answer": "We met three years ago.",
     "alt": [
      "Three years ago we met."
     ],
     "why": "Срок + ago: *three years ago*.",
     "extra": [
      "last"
     ],
     "extraWhy": {
      "last": "«назад» — *ago* после срока; last здесь не нужно."
     },
     "other": "We met + three years ago.",
     "retry": {
      "ru": "Моя сестра вышла замуж в прошлом месяце.",
      "words": [
       "My",
       "sister",
       "got",
       "married",
       "last",
       "month"
      ],
      "answer": "My sister got married last month.",
      "alt": [
       "Last month my sister got married."
      ],
      "why": "*last month* — в прошлом месяце, без the.",
      "extra": [
       "the"
      ],
      "extraWhy": {
       "the": "last month — без *the*."
      },
      "other": "My sister got married + last month."
     }
    },
    {
     "ru": "Вчера вечером я помирился с братом.",
     "words": [
      "I",
      "made",
      "up",
      "with",
      "my",
      "brother",
      "yesterday",
      "evening"
     ],
     "answer": "I made up with my brother yesterday evening.",
     "alt": [
      "Yesterday evening I made up with my brother."
     ],
     "why": "make up → *made up*; вчера вечером — *yesterday evening*.",
     "extra": [
      "night"
     ],
     "extraWhy": {
      "night": "yesterday night не говорят: либо *yesterday evening*, либо last night."
     },
     "other": "I made up with my brother + yesterday evening.",
     "retry": {
      "ru": "Дедушка родился в 1950 году.",
      "words": [
       "Grandad",
       "was",
       "born",
       "in",
       "1950"
      ],
      "answer": "Grandad was born in 1950.",
      "alt": [],
      "why": "С годом — *in*: in 1950.",
      "extra": [
       "on"
      ],
      "extraWhy": {
       "on": "on — с днями (on Monday). С годом — *in*."
      },
      "other": "Grandad was born + in 1950."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Как сказать о времени?",
   "say": "Выбери верное выражение времени.",
   "hint": "Срок + ago; last без the и без предлога; «вчера вечером» — last night.",
   "items": [
    {
     "q": "I phoned Grandma ___ — she was very happy.",
     "opts": [
      {
       "t": "last night",
       "ok": true,
       "why": "*last night* — вчера вечером."
      },
      {
       "t": "yesterday night",
       "why": "Так не говорят: «вчера вечером» — *last night* (или yesterday evening)."
      },
      {
       "t": "the last night",
       "why": "*last night* — без the."
      }
     ],
     "retry": {
      "q": "We visited our relatives in Wales ___.",
      "opts": [
       {
        "t": "last summer",
        "ok": true,
        "why": "*last summer* — прошлым летом."
       },
       {
        "t": "the last summer",
        "why": "*last summer* — без the."
       },
       {
        "t": "in last summer",
        "why": "Перед last предлог не нужен: *last summer*."
       }
      ]
     }
    },
    {
     "q": "My parents met ___.",
     "opts": [
      {
       "t": "twenty years ago",
       "ok": true,
       "why": "Срок + *ago*: twenty years ago."
      },
      {
       "t": "ago twenty years",
       "why": "*ago* ставим после срока: twenty years ago."
      },
      {
       "t": "before twenty years",
       "why": "По-русски «двадцать лет назад», но по-английски — *twenty years ago*."
      }
     ],
     "retry": {
      "q": "Jack moved to Bristol ___.",
      "opts": [
       {
        "t": "a month ago",
        "ok": true,
        "why": "Срок + *ago*: a month ago."
       },
       {
        "t": "ago a month",
        "why": "*ago* ставим после срока: a month ago."
       },
       {
        "t": "before a month",
        "why": "«Месяц назад» — *a month ago*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди Past Simple",
   "hint": "Past Simple — то, что было в прошлом (там есть подсказки времени). Present Simple — то, что сейчас и всегда.",
   "items": [
    {
     "task": "Нажми на все глаголы в *Past Simple*.",
     "text": "My sister Kate lives in London now. She moved there two years ago. Last month she got engaged, and yesterday she phoned us with the news. Mum is so happy!",
     "ok": [
      8,
      16,
      21
     ],
     "notes": {
      "3": "*lives* — Present Simple: где она живёт сейчас.",
      "27": "*is* — Present Simple: мама рада сейчас."
     },
     "why": "Past Simple: moved (two years ago), got (last month), phoned (yesterday). lives, is — настоящее.",
     "retry": {
      "task": "Нажми на все глаголы в *Past Simple*.",
      "text": "My grandparents live in a small village. They bought their house in 1990. Last weekend we visited them, and Grandad showed us his garden. He loves it!",
      "ok": [
       8,
       16,
       20
      ],
      "notes": {
       "2": "*live* — Present Simple: где они живут сейчас.",
       "25": "*loves* — Present Simple: он любит сад и сейчас."
      },
      "why": "Past Simple: bought (in 1990), visited, showed (last weekend). live, loves — настоящее."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Было однажды",
   "say": "Перепиши предложение целиком, заменив слова времени.",
   "hint": "Новое время — в прошлом, значит глагол в Past Simple.",
   "items": [
    {
     "src": "I see my cousins every summer.",
     "task": "Замени *every summer* на *last summer*.",
     "answers": [
      "I saw my cousins last summer.",
      "Last summer I saw my cousins."
     ],
     "why": "last summer — прошлое: see → *saw*.",
     "wrong": [
      {
       "a": [
        "I see my cousins last summer."
       ],
       "why": "last summer — прошлое: *saw*."
      },
      {
       "a": [
        "I seed my cousins last summer."
       ],
       "why": "see — неправильный: *saw*."
      }
     ],
     "other": "I saw my cousins + last summer.",
     "retry": {
      "src": "We have a big family dinner every Sunday.",
      "task": "Замени *every Sunday* на *last Sunday*.",
      "answers": [
       "We had a big family dinner last Sunday.",
       "Last Sunday we had a big family dinner."
      ],
      "why": "last Sunday — прошлое: have → *had*.",
      "wrong": [
       {
        "a": [
         "We have a big family dinner last Sunday."
        ],
        "why": "last Sunday — прошлое: *had*."
       },
       {
        "a": [
         "We haved a big family dinner last Sunday."
        ],
        "why": "have — неправильный: *had*."
       }
      ],
      "other": "We had a big family dinner + last Sunday."
     }
    },
    {
     "src": "Sam texts me every day.",
     "task": "Замени *every day* на *two days ago*.",
     "answers": [
      "Sam texted me two days ago.",
      "Two days ago Sam texted me."
     ],
     "why": "two days ago — прошлое: *texted*.",
     "wrong": [
      {
       "a": [
        "Sam texts me two days ago."
       ],
       "why": "two days ago — прошлое: *texted*."
      },
      {
       "a": [
        "Sam texted me ago two days."
       ],
       "why": "ago — после срока: *two days ago*."
      }
     ],
     "other": "Sam texted me + two days ago.",
     "retry": {
      "src": "Dad calls Grandma every evening.",
      "task": "Замени *every evening* на *yesterday evening*.",
      "answers": [
       "Dad called Grandma yesterday evening.",
       "Yesterday evening Dad called Grandma."
      ],
      "why": "yesterday evening — прошлое: *called*.",
      "wrong": [
       {
        "a": [
         "Dad calls Grandma yesterday evening."
        ],
        "why": "yesterday evening — прошлое: *called*."
       }
      ],
      "other": "Dad called Grandma + yesterday evening."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Срок + ago; last без the; «вчера вечером» — last night или yesterday evening.",
   "items": [
    {
     "q": "Четыре выражения верны, одно — с ошибкой. Найди его.",
     "cards": [
      {
       "t": "last month",
       "why": "Верно: в прошлом месяце."
      },
      {
       "t": "a year ago",
       "why": "Верно: год назад."
      },
      {
       "t": "in 2010",
       "why": "Верно: в 2010 году."
      },
      {
       "t": "ago three days",
       "ok": true,
       "why": "Лишнее: ago ставим после срока — *three days ago*."
      },
      {
       "t": "yesterday morning",
       "why": "Верно: вчера утром."
      }
     ],
     "why": "Правильно: three days ago — ago после срока.",
     "retry": {
      "q": "Четыре выражения верны, одно — с ошибкой. Найди его.",
      "cards": [
       {
        "t": "last week",
        "why": "Верно: на прошлой неделе."
       },
       {
        "t": "two days ago",
        "why": "Верно: два дня назад."
       },
       {
        "t": "yesterday evening",
        "why": "Верно: вчера вечером."
       },
       {
        "t": "the last night",
        "ok": true,
        "why": "Лишнее: *last night* — без the."
       },
       {
        "t": "in 2015",
        "why": "Верно: в 2015 году."
       }
      ],
      "why": "Правильно: last night — без the."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Проверь слова времени и форму глагола.",
   "items": [
    {
     "s": "I saw Jake yesterday night at the café.",
     "bad": 3,
     "fix": [
      "last"
     ],
     "why": "«Вчера вечером» — *last night*.",
     "wrong": [
      {
       "a": [
        "the"
       ],
       "why": "Без the: *last night*."
      }
     ],
     "pick": {
      "1": "saw — верно: see → saw.",
      "7": "café — верно.",
      "4": "*night* — на месте. Ошибка в слове перед ним: «вчера вечером» — *last night*."
     },
     "retry": {
      "s": "Emma called me two hours before.",
      "bad": 5,
      "fix": [
       "ago"
      ],
      "why": "«Два часа назад» от сейчас — *two hours ago*.",
      "wrong": [
       {
        "a": [
         "last"
        ],
        "why": "last ставим перед словом (last week). После срока — *ago*."
       }
      ],
      "pick": {
       "1": "called — верно: Past Simple."
      }
     }
    },
    {
     "s": "Two years ago my brother join the army.",
     "bad": 5,
     "fix": [
      "joined"
     ],
     "why": "two years ago — прошлое: *joined*.",
     "wrong": [
      {
       "a": [
        "joins"
       ],
       "why": "two years ago — прошлое: *joined*."
      }
     ],
     "pick": {
      "7": "army — верно."
     },
     "retry": {
      "s": "Last Friday my best friend give me a present.",
      "bad": 5,
      "fix": [
       "gave"
      ],
      "why": "last Friday — прошлое; give — неправильный: *gave*.",
      "wrong": [
       {
        "a": [
         "gived",
         "gives"
        ],
        "why": "give — неправильный, прошлое: *gave*."
       }
      ],
      "pick": {
       "8": "present — верно: «подарок»."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или ошибка?",
   "say": "Проверь каждое предложение.",
   "hint": "Срок + ago; last без the; last night вместо yesterday night; глагол — в Past Simple.",
   "items": [
    {
     "q": "Верно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "We met two years ago.",
       "ok": true,
       "why": "Срок + ago, глагол в Past Simple. Верно.",
       "brief": "Верно."
      },
      {
       "s": "I called her the last week.",
       "ok": false,
       "why": "*last week* — без the.",
       "brief": "Нужно: last week."
      },
      {
       "s": "They got married in 2015.",
       "ok": true,
       "why": "in + год, Past Simple. Верно.",
       "brief": "Верно."
      },
      {
       "s": "I saw him yesterday night.",
       "ok": false,
       "why": "Так не говорят: *last night*.",
       "brief": "Нужно: last night."
      },
      {
       "s": "Mum phoned me yesterday morning.",
       "ok": true,
       "why": "yesterday morning — верно.",
       "brief": "Верно."
      }
     ],
     "why": "the last week → last week; yesterday night → last night.",
     "retry": {
      "q": "Верно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "My cousin visited us last month.",
        "ok": true,
        "why": "last month, Past Simple. Верно.",
        "brief": "Верно."
       },
       {
        "s": "We moved here ago five years.",
        "ok": false,
        "why": "ago — после срока: *five years ago*.",
        "brief": "Нужно: five years ago."
       },
       {
        "s": "Gran was born in 1948.",
        "ok": true,
        "why": "in + год. Верно.",
        "brief": "Верно."
       },
       {
        "s": "Yesterday I meet my best friend.",
        "ok": false,
        "why": "yesterday — прошлое: *met*.",
        "brief": "Нужно: met."
       },
       {
        "s": "He left an hour ago.",
        "ok": true,
        "why": "an hour ago, Past Simple. Верно.",
        "brief": "Верно."
       }
      ],
      "why": "ago five years → five years ago; meet → met."
     }
    }
   ]
  }
 ]
};
