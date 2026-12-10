/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-much-many",
 "grade": 7,
 "group": "10+",
 "module": "Module 9 · Shopping time",
 "topic": "much/many/a lot of",
 "title": "much, many, a lot of: How much? How many?",
 "memo": {
  "rule": "«Много» и «сколько». В утверждении — *a lot of / lots of* с любыми словами. В отрицании и вопросе — {o:many} (то, что можно посчитать) или {b:much} (то, что нельзя посчитать).",
  "table": {
   "head": [
    "",
    "Мн. ч. (shops)",
    "Неисчисляемое (bread)"
   ],
   "rows": [
    [
     "{g:+}",
     "There are {g:a lot of} shops.\nЗдесь много магазинов.",
     "We've got {g:lots of} bread.\nУ нас много хлеба."
    ],
    [
     "{r:−}",
     "There aren't {o:many} shops.\nМагазинов немного.",
     "We haven't got {b:much} bread.\nХлеба у нас немного."
    ],
    [
     "{p:?}",
     "Are there {o:many} shops?\nМагазинов много?",
     "Is there {b:much} bread?\nХлеба много?"
    ],
    [
     "Сколько?",
     "How {o:many} shops…?\nСколько магазинов…?",
     "How {b:much} bread…?\nСколько хлеба…?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Короткий ответ — без существительного",
    "head": [
     "Вопрос",
     "Ответ"
    ],
    "rows": [
     [
      "Is there much milk?\nМолока много?",
      "Yes, there's {g:a lot} / {g:lots}.\nДа, много. (*of* не нужен!)"
     ],
     [
      "Are there many eggs?\nЯиц много?",
      "No, {r:not many}.\nНет, немного."
     ],
     [
      "Is there much juice?\nСока много?",
      "No, {r:not much}.\nНет, немного."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "How much apples do we need?",
    "good": "How many apples do we need?",
    "why": "*apples* можно посчитать — *many*."
   },
   {
    "bad": "I've got much money.",
    "good": "I've got a lot of money.",
    "why": "В утверждении — *a lot of*, а не much."
   },
   {
    "bad": "Yes, there's a lot of.",
    "good": "Yes, there's a lot.",
    "why": "После нет существительного — нет и *of*."
   }
  ],
  "remember": "Можно посчитать — {o:many}. Нельзя посчитать — {b:much}. В утверждении — {g:a lot of / lots of}.",
  "note": "*How much is it?* — «Сколько это стоит?» В отрицании и вопросе можно сказать и a lot of: There aren't a lot of shops.",
  "examples": [
   {
    "en": "There are a lot of shops in the High Street.",
    "ru": "На главной улице много магазинов."
   },
   {
    "en": "I haven't got much pocket money.",
    "ru": "Карманных денег у меня немного."
   },
   {
    "en": "How many T-shirts have you got?",
    "ru": "Сколько у тебя футболок?"
   },
   {
    "en": "Is there much milk? — Yes, there's lots.",
    "ru": "Молока много? — Да, много."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "How many или how much?",
   "say": "Разложи слова по столбикам.",
   "hint": "Попробуй сказать «одна…, две…». Получается — *many*. Не получается (одно молоко, два молока?) — *much*.",
   "items": [
    {
     "cols": [
      "many — можно посчитать",
      "much — нельзя посчитать"
     ],
     "why": "Предметы, которые можно посчитать (мн. ч.), — *many*. Неисчисляемое (молоко, деньги, время) — *much*.",
     "cards": [
      {
       "t": "T-shirts",
       "c": 0,
       "why": "Футболки можно посчитать: one T-shirt, two T-shirts — *many*."
      },
      {
       "t": "money",
       "c": 1,
       "why": "*money* — неисчисляемое (считают монеты и рубли, а не «деньги»): *much*."
      },
      {
       "t": "shops",
       "c": 0,
       "why": "Магазины можно посчитать: one shop, two shops — *many*."
      },
      {
       "t": "bread",
       "c": 1,
       "why": "*bread* — неисчисляемое (считают батоны, а не «хлеб»): *much*."
      },
      {
       "t": "biscuits",
       "c": 0,
       "why": "Печенье здесь — штуки: one biscuit, two biscuits — *many*."
      },
      {
       "t": "juice",
       "c": 1,
       "why": "*juice* — жидкость, её не посчитать: *much*."
      }
     ],
     "retry": {
      "cols": [
       "many — можно посчитать",
       "much — нельзя посчитать"
      ],
      "why": "Предметы, которые можно посчитать (мн. ч.), — *many*. Неисчисляемое (молоко, деньги, время) — *much*.",
      "cards": [
       {
        "t": "dresses",
        "c": 0,
        "why": "Платья можно посчитать: one dress, two dresses — *many*."
       },
       {
        "t": "milk",
        "c": 1,
        "why": "*milk* — жидкость, её не посчитать: *much*."
       },
       {
        "t": "presents",
        "c": 0,
        "why": "Подарки можно посчитать: one present, two presents — *many*."
       },
       {
        "t": "time",
        "c": 1,
        "why": "*time* в значении «время» — неисчисляемое: *much*."
       },
       {
        "t": "eggs",
        "c": 0,
        "why": "Яйца можно посчитать: one egg, two eggs — *many*."
       },
       {
        "t": "sugar",
        "c": 1,
        "why": "*sugar* — неисчисляемое: *much*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужное слово",
   "hint": "Можно посчитать (мн. ч.) — *many*, нельзя — *much*. В утверждении — *a lot of / lots of*.",
   "items": [
    {
     "q": "My sister has got ___ shoes — she loves shopping!",
     "opts": [
      {
       "t": "a lot of",
       "ok": true,
       "why": "Утверждение — *a lot of*. С мн. ч. и с неисчисляемыми."
      },
      {
       "t": "much",
       "why": "*much* — с неисчисляемыми и в отрицаниях/вопросах. Здесь утверждение: *a lot of* shoes."
      },
      {
       "t": "a lot",
       "why": "Перед существительным нужен *of*: a lot *of* shoes."
      }
     ],
     "retry": {
      "q": "There are ___ clothes shops in our town.",
      "opts": [
       {
        "t": "a lot of",
        "ok": true,
        "why": "Утверждение — *a lot of*. С мн. ч. и с неисчисляемыми."
       },
       {
        "t": "much",
        "why": "*much* — с неисчисляемыми и в отрицаниях/вопросах. Здесь утверждение: *a lot of* shops."
       },
       {
        "t": "a lot",
        "why": "Перед существительным нужен *of*: a lot *of* clothes shops."
       }
      ]
     }
    },
    {
     "q": "How ___ is this jacket? — It's £30.",
     "opts": [
      {
       "t": "much",
       "ok": true,
       "why": "Цену спрашивают *How much…?* — «Сколько стоит?»"
      },
      {
       "t": "many",
       "why": "*How many* — «сколько штук». Цена — *How much is…?*"
      }
     ],
     "retry": {
      "q": "How ___ are these trainers? — They're £45.",
      "opts": [
       {
        "t": "much",
        "ok": true,
        "why": "Цену спрашивают *How much…?* — даже если вещь во мн. ч.: How much are these trainers?"
       },
       {
        "t": "many",
        "why": "*How many* — «сколько штук». Цена — *How much are…?*"
       }
      ]
     }
    },
    {
     "q": "We haven't got ___ eggs — only two.",
     "opts": [
      {
       "t": "many",
       "ok": true,
       "why": "Отрицание, *eggs* можно посчитать — *many*."
      },
      {
       "t": "much",
       "why": "*much* — с неисчисляемыми. Яйца можно посчитать — *many*."
      }
     ],
     "retry": {
      "q": "There isn't ___ cheese left — just one small piece.",
      "opts": [
       {
        "t": "much",
        "ok": true,
        "why": "Отрицание, *cheese* — неисчисляемое: *much*."
       },
       {
        "t": "many",
        "why": "*many* — с тем, что можно посчитать. Сыр — неисчисляемое: *much*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Список покупок",
   "say": "Выбери подходящее слово в каждой реплике.",
   "hint": "Можно посчитать — *many*, нельзя — *much*. Короткий ответ без существительного — *a lot / lots* (без of).",
   "items": [
    {
     "names": [
      "Mum",
      "Emma"
     ],
     "scene": "Мама и Эмма собираются за покупками перед праздником.",
     "lines": [
      {
       "who": 0,
       "t": "We need things for your party. Is there much juice in the fridge?"
      },
      {
       "who": 1,
       "t": "No, not ___. Just one carton.",
       "opts": [
        {
         "t": "much",
         "ok": true,
         "why": "*juice* — неисчисляемое: not *much*."
        },
        {
         "t": "many",
         "why": "*many* — с тем, что можно посчитать. Сок — неисчисляемое: not *much*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And crisps? Are there many packets?"
      },
      {
       "who": 1,
       "t": "Yes, there are ___ — ten or eleven!",
       "opts": [
        {
         "t": "lots",
         "ok": true,
         "why": "После нет существительного — *lots* без of."
        },
        {
         "t": "lots of",
         "why": "*of* ставим, только если дальше идёт существительное: lots *of* crisps. Здесь его нет — *lots*."
        },
        {
         "t": "much",
         "why": "Пачек много — это утверждение, и их можно посчитать. Нужно *lots*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good. How ___ friends are coming?",
       "opts": [
        {
         "t": "many",
         "ok": true,
         "why": "Друзей можно посчитать: How *many* friends…?"
        },
        {
         "t": "much",
         "why": "*much* — с неисчисляемыми. Друзей можно посчитать: How *many*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Twelve. So we need ___ sandwiches!",
       "opts": [
        {
         "t": "a lot of",
         "ok": true,
         "why": "Утверждение + существительное — *a lot of* sandwiches."
        },
        {
         "t": "a lot",
         "why": "Перед существительным нужен *of*: a lot *of* sandwiches."
        },
        {
         "t": "much",
         "why": "В утверждении — *a lot of*. И бутерброды можно посчитать."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK, let's go to the supermarket!"
      }
     ],
     "why": "Отрицание и вопрос — *many* (мн. ч.) / *much* (неисчисляемое). Утверждение — *a lot of / lots of*. Без существительного — *a lot / lots* без of.",
     "retry": {
      "names": [
       "Dad",
       "Jack"
      ],
      "scene": "Папа и Джек проверяют, что есть дома к ужину.",
      "lines": [
       {
        "who": 0,
        "t": "Let's make pizza tonight. Is there much cheese?"
       },
       {
        "who": 1,
        "t": "Yes, there's ___. A big piece!",
        "opts": [
         {
          "t": "a lot",
          "ok": true,
          "why": "После нет существительного — *a lot* без of."
         },
         {
          "t": "a lot of",
          "why": "*of* ставим, только если дальше существительное: a lot *of* cheese. Здесь его нет."
         },
         {
          "t": "many",
          "why": "Сыр — неисчисляемое, и это утверждение. Нужно *a lot*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And tomatoes? Are there many?"
       },
       {
        "who": 1,
        "t": "No, not ___. Only two.",
        "opts": [
         {
          "t": "many",
          "ok": true,
          "why": "Помидоры можно посчитать: not *many*."
         },
         {
          "t": "much",
          "why": "*much* — с неисчисляемыми. Помидоры можно посчитать: not *many*."
         }
        ]
       },
       {
        "who": 0,
        "t": "How ___ money have we got for the shop?",
        "opts": [
         {
          "t": "much",
          "ok": true,
          "why": "*money* — неисчисляемое: How *much* money…?"
         },
         {
          "t": "many",
          "why": "*many* — с тем, что можно посчитать. *money* — неисчисляемое: How *much*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Ten pounds. That's ___ money for tomatoes!",
        "opts": [
         {
          "t": "a lot of",
          "ok": true,
          "why": "Утверждение + существительное — *a lot of* money."
         },
         {
          "t": "much",
          "why": "В утверждении — *a lot of*, а не much."
         },
         {
          "t": "a lot",
          "why": "Перед существительным нужен *of*: a lot *of* money."
         }
        ]
       },
       {
        "who": 0,
        "t": "Ha! You're right."
       }
      ],
      "why": "Отрицание и вопрос — *many* (мн. ч.) / *much* (неисчисляемое). Утверждение — *a lot of / lots of*. Без существительного — *a lot / lots* без of."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши much, many, a lot of или lots of",
   "say": "Если подходят два варианта, засчитаем любой.",
   "hint": "Можно посчитать (мн. ч.) — *many*, нельзя — *much*. В утверждении — *a lot of / lots of*.",
   "items": [
    {
     "q": "How ___ money have you got? — Only five pounds.",
     "answers": [
      "much"
     ],
     "why": "Вопрос, *money* — неисчисляемое: How *much*.",
     "wrong": [
      {
       "a": [
        "many"
       ],
       "why": "*money* нельзя посчитать (считают фунты, а не «деньги»): How *much*."
      }
     ],
     "other": "Впиши much, many, a lot of или lots of. Можно посчитать — many, нельзя — much, утверждение — a lot of.",
     "retry": {
      "q": "How ___ time have we got? — Only ten minutes.",
      "answers": [
       "much"
      ],
      "why": "Вопрос, *time* — неисчисляемое: How *much*.",
      "wrong": [
       {
        "a": [
         "many"
        ],
        "why": "*time* («время») нельзя посчитать: How *much*."
       }
      ],
      "other": "Впиши much, many, a lot of или lots of. Можно посчитать — many, нельзя — much, утверждение — a lot of."
     }
    },
    {
     "q": "Mmm! There's ___ chocolate in this cake!",
     "answers": [
      "a lot of",
      "lots of"
     ],
     "why": "Утверждение — *a lot of / lots of*.",
     "wrong": [
      {
       "a": [
        "much"
       ],
       "why": "*much* — в отрицаниях и вопросах. В утверждении — *a lot of*."
      },
      {
       "a": [
        "a lot",
        "lots"
       ],
       "why": "Перед существительным нужен *of*: a lot *of* chocolate."
      },
      {
       "a": [
        "many"
       ],
       "why": "*many* — с тем, что можно посчитать, а *chocolate* здесь — неисчисляемое. Нужно *a lot of*."
      }
     ],
     "other": "Впиши much, many, a lot of или lots of. Можно посчитать — many, нельзя — much, утверждение — a lot of.",
     "retry": {
      "q": "There's ___ cheese on this pizza — yummy!",
      "answers": [
       "a lot of",
       "lots of"
      ],
      "why": "Утверждение — *a lot of / lots of*.",
      "wrong": [
       {
        "a": [
         "much"
        ],
        "why": "*much* — в отрицаниях и вопросах. В утверждении — *a lot of*."
       },
       {
        "a": [
         "a lot",
         "lots"
        ],
        "why": "Перед существительным нужен *of*: a lot *of* cheese."
       },
       {
        "a": [
         "many"
        ],
        "why": "*many* — с тем, что можно посчитать. Сыр — неисчисляемое: *a lot of*."
       }
      ],
      "other": "Впиши much, many, a lot of или lots of. Можно посчитать — many, нельзя — much, утверждение — a lot of."
     }
    },
    {
     "q": "There aren't ___ shops in my village — only two.",
     "answers": [
      "many",
      "a lot of",
      "lots of"
     ],
     "why": "Отрицание, магазины можно посчитать — *many* (можно и a lot of).",
     "wrong": [
      {
       "a": [
        "much"
       ],
       "why": "*much* — с неисчисляемыми. Магазины можно посчитать: not *many*."
      }
     ],
     "other": "Впиши much, many, a lot of или lots of. Можно посчитать — many, нельзя — much, утверждение — a lot of.",
     "retry": {
      "q": "I haven't got ___ pocket money this week — just two pounds.",
      "answers": [
       "much",
       "a lot of",
       "lots of"
      ],
      "why": "Отрицание, *money* — неисчисляемое: *much* (можно и a lot of).",
      "wrong": [
       {
        "a": [
         "many"
        ],
        "why": "*money* нельзя посчитать: not *much*."
       }
      ],
      "other": "Впиши much, many, a lot of или lots of. Можно посчитать — many, нельзя — much, утверждение — a lot of."
     }
    },
    {
     "q": "How ___ bananas do we need for the smoothie?",
     "answers": [
      "many"
     ],
     "why": "Вопрос «сколько», бананы можно посчитать — How *many*.",
     "wrong": [
      {
       "a": [
        "much"
       ],
       "why": "Бананы можно посчитать: How *many* bananas."
      }
     ],
     "other": "Впиши much, many, a lot of или lots of. Можно посчитать — many, нельзя — much, утверждение — a lot of.",
     "retry": {
      "q": "How ___ T-shirts did you buy?",
      "answers": [
       "many"
      ],
      "why": "Вопрос «сколько», футболки можно посчитать — How *many*.",
      "wrong": [
       {
        "a": [
         "much"
        ],
        "why": "Футболки можно посчитать: How *many* T-shirts."
       }
      ],
      "other": "Впиши much, many, a lot of или lots of. Можно посчитать — many, нельзя — much, утверждение — a lot of."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "much или many?",
   "hint": "Попробуй посчитать: «один…, два…». Не получается — это слово для *much*.",
   "items": [
    {
     "task": "Нажми на все слова, с которыми говорят *much* (их нельзя посчитать).",
     "text": "Mum gave me some money for the shop. We need bread, milk and eggs. Oh, and some cheese and two lemons!",
     "ok": [
      4,
      10,
      11,
      17
     ],
     "notes": {
      "7": "Магазины можно посчитать: one shop, two shops — *many*.",
      "13": "Яйца можно посчитать — *many* eggs.",
      "20": "Лимоны можно посчитать — *many* lemons."
     },
     "why": "*much* — с неисчисляемыми: *money*, *bread*, *milk*, *cheese*. Остальное можно посчитать — с ним *many*.",
     "retry": {
      "task": "Нажми на все слова, с которыми говорят *much* (их нельзя посчитать).",
      "text": "We need some butter for the cake. Please buy rice, sugar and apples. Oh, and some juice and two melons!",
      "ok": [
       3,
       9,
       10,
       16
      ],
      "notes": {
       "6": "Торт здесь — штука: a cake, two cakes — *many*.",
       "12": "Яблоки можно посчитать — *many* apples.",
       "19": "Дыни можно посчитать — *many* melons."
      },
      "why": "*much* — с неисчисляемыми: *butter*, *rice*, *sugar*, *juice*. Остальное можно посчитать — с ним *many*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перестрой предложение",
   "say": "Напиши всё предложение целиком.",
   "hint": "В отрицании и вопросе вместо a lot of обычно ставят *many* (мн. ч.) или *much* (неисчисляемое). Цену и количество спрашивают How much / How many.",
   "items": [
    {
     "src": "There are a lot of shops in this street.",
     "task": "Сделай отрицание.",
     "answers": [
      "There aren't many shops in this street.",
      "There are not many shops in this street.",
      "There aren't a lot of shops in this street.",
      "There are not a lot of shops in this street."
     ],
     "why": "Отрицание: There aren't *many* shops… Магазины можно посчитать.",
     "wrong": [
      {
       "a": [
        "There aren't much shops in this street.",
        "There are not much shops in this street."
       ],
       "why": "Магазины можно посчитать: *many*, а не much."
      },
      {
       "a": [
        "There aren't a lot shops in this street."
       ],
       "why": "Перед существительным нужен *of*. Лучше: There aren't *many* shops."
      }
     ],
     "other": "There aren't many shops in this street.",
     "retry": {
      "src": "I've got a lot of homework today.",
      "task": "Сделай отрицание.",
      "answers": [
       "I haven't got much homework today.",
       "I have not got much homework today.",
       "I haven't got a lot of homework today.",
       "I have not got a lot of homework today."
      ],
      "why": "Отрицание: I haven't got *much* homework. *homework* — неисчисляемое.",
      "wrong": [
       {
        "a": [
         "I haven't got many homework today.",
         "I have not got many homework today."
        ],
        "why": "*homework* — неисчисляемое: *much*, а не many."
       },
       {
        "a": [
         "I don't have got much homework today."
        ],
        "why": "С have got отрицание — *haven't got*: I haven't got much homework today."
       }
      ],
      "other": "I haven't got much homework today."
     }
    },
    {
     "src": "There's a lot of milk in the fridge.",
     "task": "Спроси, много ли молока в холодильнике.",
     "answers": [
      "Is there much milk in the fridge?",
      "Is there a lot of milk in the fridge?"
     ],
     "why": "Вопрос: Is there *much* milk…? *milk* — неисчисляемое.",
     "wrong": [
      {
       "a": [
        "Is there many milk in the fridge?"
       ],
       "why": "*milk* нельзя посчитать: *much*, а не many."
      },
      {
       "a": [
        "Are there much milk in the fridge?"
       ],
       "why": "*milk* — неисчисляемое, с ним *is*: Is there much milk…?"
      }
     ],
     "other": "Is there much milk in the fridge?",
     "retry": {
      "src": "There are a lot of people in the café.",
      "task": "Спроси, много ли людей в кафе.",
      "answers": [
       "Are there many people in the café?",
       "Are there a lot of people in the café?",
       "Are there many people in the cafe?",
       "Are there a lot of people in the cafe?"
      ],
      "why": "Вопрос: Are there *many* people…? *people* — мн. ч.",
      "wrong": [
       {
        "a": [
         "Are there much people in the café?",
         "Are there much people in the cafe?"
        ],
        "why": "*people* — мн. ч., людей можно посчитать: *many*."
       },
       {
        "a": [
         "Is there many people in the café?",
         "Is there many people in the cafe?"
        ],
        "why": "*people* — мн. ч., с ним *are*: Are there many people…?"
       }
      ],
      "other": "Are there many people in the café?"
     }
    },
    {
     "src": "Kate bought five T-shirts.",
     "task": "Спроси, сколько футболок купила Кейт.",
     "answers": [
      "How many T-shirts did Kate buy?"
     ],
     "why": "Сколько штук — *How many* + мн. ч. + did Kate buy?",
     "wrong": [
      {
       "a": [
        "How much T-shirts did Kate buy?"
       ],
       "why": "Футболки можно посчитать: *How many*."
      },
      {
       "a": [
        "How many T-shirts Kate bought?"
       ],
       "why": "В вопросе нужен *did*, а глагол — в начальной форме: How many T-shirts *did* Kate *buy*?"
      }
     ],
     "other": "How many T-shirts did Kate buy?",
     "retry": {
      "src": "This bag costs £20.",
      "task": "Спроси, сколько стоит эта сумка.",
      "answers": [
       "How much does this bag cost?",
       "How much is this bag?"
      ],
      "why": "Цена — *How much*: How much does this bag cost? / How much is this bag?",
      "wrong": [
       {
        "a": [
         "How many does this bag cost?",
         "How many is this bag?"
        ],
        "why": "Цену спрашивают *How much*, а не how many."
       },
       {
        "a": [
         "How much this bag costs?"
        ],
        "why": "В вопросе нужен *does*: How much *does* this bag *cost*?"
       }
      ],
      "other": "How much does this bag cost?"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ответили?",
   "hint": "Ответ должен подходить к вопросу: eggs — *many*, milk — *much*. Без существительного — *a lot / lots* без of.",
   "items": [
    {
     "q": "Правильно ли составлен ответ?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Is there much bread? — Yes, there's a lot.",
       "ok": true,
       "why": "Всё верно: без существительного — *a lot* без of.",
       "brief": "a lot — без of."
      },
      {
       "s": "Are there many eggs? — No, not much.",
       "ok": false,
       "why": "*eggs* можно посчитать: No, not *many*.",
       "brief": "Яйца — not many."
      },
      {
       "s": "Have you got much money? — Yes, I've got lots of.",
       "ok": false,
       "why": "После нет существительного — *lots* без of: Yes, I've got lots.",
       "brief": "lots — без of."
      },
      {
       "s": "Are there many shops near your house? — No, not many.",
       "ok": true,
       "why": "Всё верно: магазины можно посчитать — *not many*.",
       "brief": "Магазины — not many."
      },
      {
       "s": "Is there much ice cream? — Yes, there's lots.",
       "ok": true,
       "why": "Всё верно: *lots* без существительного, без of.",
       "brief": "lots — без of."
      }
     ],
     "why": "Короткий ответ повторяет much / many из вопроса: *not much, not many*. «Да, много» — *a lot / lots* без of.",
     "retry": {
      "q": "Правильно ли составлен ответ?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Is there much sugar? — No, not many.",
        "ok": false,
        "why": "*sugar* — неисчисляемое: No, not *much*.",
        "brief": "Сахар — not much."
       },
       {
        "s": "Are there many people in the shop? — Yes, there are a lot.",
        "ok": true,
        "why": "Всё верно: без существительного — *a lot*.",
        "brief": "a lot — без of."
       },
       {
        "s": "Is there much juice? — Yes, there's a lot of.",
        "ok": false,
        "why": "После нет существительного — без of: Yes, there's *a lot*.",
        "brief": "a lot — без of."
       },
       {
        "s": "Have you got many friends? — Yes, lots.",
        "ok": true,
        "why": "Всё верно: *lots* без существительного.",
        "brief": "lots — без of."
       },
       {
        "s": "Is there much time? — No, not much.",
        "ok": true,
        "why": "Всё верно: *time* — неисчисляемое, *not much*.",
        "brief": "Время — not much."
       }
      ],
      "why": "Короткий ответ повторяет much / many из вопроса: *not much, not many*. «Да, много» — *a lot / lots* без of."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Можно посчитать (мн. ч.) — *many*, нельзя — *much*. В утверждении — *a lot of / lots of*.",
   "items": [
    {
     "ru": "Сколько стоят эти джинсы?",
     "words": [
      "how",
      "much",
      "are",
      "these",
      "jeans"
     ],
     "extra": [
      "many"
     ],
     "answer": "How much are these jeans?",
     "why": "Цену спрашивают *How much are…?*",
     "extraWhy": {
      "many": "Цену спрашивают *How much*, а не how many."
     },
     "other": "Начни с How much.",
     "retry": {
      "ru": "Сколько у тебя карманных денег?",
      "words": [
       "how",
       "much",
       "pocket",
       "money",
       "have",
       "you",
       "got"
      ],
      "extra": [
       "many"
      ],
      "answer": "How much pocket money have you got?",
      "why": "*money* — неисчисляемое: *How much* pocket money…?",
      "extraWhy": {
       "many": "*money* нельзя посчитать: *much*, а не many."
      },
      "other": "Начни с How much pocket money."
     }
    },
    {
     "ru": "В нашем городе много магазинов.",
     "words": [
      "there",
      "are",
      "a",
      "lot",
      "of",
      "shops",
      "in",
      "our",
      "town"
     ],
     "extra": [
      "much"
     ],
     "answer": "There are a lot of shops in our town.",
     "why": "Утверждение — *a lot of* shops.",
     "extraWhy": {
      "much": "В утверждении — *a lot of*, а не much. И магазины можно посчитать."
     },
     "other": "Начни с There are a lot of.",
     "alt": [
      "In our town there are a lot of shops."
     ],
     "retry": {
      "ru": "Дома у нас не так много хлеба.",
      "words": [
       "we",
       "haven't",
       "got",
       "much",
       "bread",
       "at",
       "home"
      ],
      "extra": [
       "many"
      ],
      "answer": "We haven't got much bread at home.",
      "why": "Отрицание, *bread* — неисчисляемое: *much*.",
      "extraWhy": {
       "many": "*bread* нельзя посчитать: *much*, а не many."
      },
      "other": "Начни с We haven't got much.",
      "alt": [
       "At home we haven't got much bread."
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди ошибку",
   "hint": "Проверь каждую карточку: можно посчитать — *many*, нельзя — *much*; *a lot of / lots of* — с любыми.",
   "items": [
    {
     "q": "В какой карточке ошибка?",
     "cards": [
      {
       "t": "how much eggs",
       "ok": true,
       "why": "Яйца можно посчитать: how *many* eggs. Остальные карточки верные."
      },
      {
       "t": "a lot of shoes",
       "why": "*a lot of* — с любыми существительными. Верно."
      },
      {
       "t": "lots of money",
       "why": "*lots of* — с любыми существительными. Верно."
      },
      {
       "t": "not much bread",
       "why": "*bread* — неисчисляемое: not much. Верно."
      },
      {
       "t": "how many apples",
       "why": "Яблоки можно посчитать: how many. Верно."
      }
     ],
     "why": "Ошибка — в карточке *how much eggs*: яйца можно посчитать, нужно how *many*.",
     "retry": {
      "q": "В какой карточке ошибка?",
      "cards": [
       {
        "t": "not much bananas",
        "ok": true,
        "why": "Бананы можно посчитать: not *many* bananas. Остальные карточки верные."
       },
       {
        "t": "not many shops",
        "why": "Магазины можно посчитать: not many. Верно."
       },
       {
        "t": "a lot of milk",
        "why": "*a lot of* — с любыми существительными. Верно."
       },
       {
        "t": "how much sugar",
        "why": "*sugar* — неисчисляемое: how much. Верно."
       },
       {
        "t": "lots of T-shirts",
        "why": "*lots of* — с любыми существительными. Верно."
       }
      ],
      "why": "Ошибка — в карточке *not much bananas*: бананы можно посчитать, нужно not *many*."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и напиши, как правильно.",
   "hint": "Проверь три вещи: можно ли посчитать (many / much), утверждение это или нет (a lot of), есть ли после слова существительное (of).",
   "items": [
    {
     "s": "How much shirts have you got?",
     "bad": 1,
     "fix": [
      "many"
     ],
     "why": "*shirts* можно посчитать: How *many* shirts have you got?",
     "wrong": [
      {
       "a": [
        "a lot of"
       ],
       "why": "В вопросе «сколько» — *How many*: How many shirts…"
      }
     ],
     "pick": {
      "2": "*shirts* — верно. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "How much sweets did you buy?",
      "bad": 1,
      "fix": [
       "many"
      ],
      "why": "*sweets* можно посчитать: How *many* sweets did you buy?",
      "wrong": [
       {
        "a": [
         "a lot of"
        ],
        "why": "В вопросе «сколько» — *How many*: How many sweets…"
       }
      ],
      "pick": {
       "2": "*sweets* — верно. Ошибка в слове перед ним."
      }
     }
    },
    {
     "s": "I've got much money in my piggy bank.",
     "bad": 2,
     "fix": [
      "a lot of",
      "lots of"
     ],
     "why": "Утверждение — *a lot of*: I've got a lot of money in my piggy bank.",
     "wrong": [
      {
       "a": [
        "many"
       ],
       "why": "*money* — неисчисляемое, и это утверждение: *a lot of* money."
      },
      {
       "a": [
        "a lot",
        "lots"
       ],
       "why": "Перед существительным нужен *of*: a lot *of* money."
      }
     ],
     "retry": {
      "s": "There is much juice in the jug.",
      "bad": 2,
      "fix": [
       "a lot of",
       "lots of"
      ],
      "why": "Утверждение — *a lot of*: There is a lot of juice in the jug.",
      "wrong": [
       {
        "a": [
         "many"
        ],
        "why": "*juice* — неисчисляемое, и это утверждение: *a lot of* juice."
       },
       {
        "a": [
         "a lot",
         "lots"
        ],
        "why": "Перед существительным нужен *of*: a lot *of* juice."
       }
      ]
     }
    },
    {
     "s": "Are there many apples? — No, not much.",
     "bad": 7,
     "fix": [
      "many"
     ],
     "why": "*apples* можно посчитать: No, not *many*.",
     "wrong": [
      {
       "a": [
        "lots",
        "a lot"
       ],
       "why": "Ответ «нет» — *not many*, а a lot / lots — «много»."
      }
     ],
     "pick": {
      "2": "В вопросе *many* верно: яблоки можно посчитать. Ошибка в ответе."
     },
     "retry": {
      "s": "Is there much milk? — Yes, there's many.",
      "bad": 7,
      "fix": [
       "a lot",
       "lots"
      ],
      "why": "«Да, много» без существительного — *a lot / lots*: Yes, there's a lot.",
      "wrong": [
       {
        "a": [
         "a lot of",
         "lots of"
        ],
        "why": "После нет существительного — без of: there's *a lot*."
       },
       {
        "a": [
         "much"
        ],
        "why": "В утверждении *much* не говорят: Yes, there's *a lot*."
       }
      ],
      "pick": {
       "2": "В вопросе *much* верно: молоко неисчисляемое. Ошибка в ответе."
      }
     }
    }
   ]
  }
 ]
};
