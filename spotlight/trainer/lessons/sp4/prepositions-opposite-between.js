/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-prepositions-opposite-between",
 "grade": 4,
 "group": "7-9",
 "module": "Module 1 · Family and friends",
 "topic": "Prepositions of place",
 "title": "opposite, between — напротив, между",
 "memo": {
  "rule": "{b:opposite} — *напротив*, {b:between} — *между*. «Между» — это всегда *двое*: кто-то {o:and} кто-то.",
  "table": {
   "head": [
    "Слово",
    "Значит",
    "Пример"
   ],
   "rows": [
    [
     "{b:opposite}",
     "*напротив*",
     "The café is {b:opposite} the park.\nКафе напротив парка."
    ],
    [
     "{b:between}",
     "*между*",
     "Lulu is {b:between} Mum {o:and} Dad.\nЛулу между мамой и папой."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "The shop is opposite of the school.",
    "good": "The shop is opposite the school.",
    "why": "После *opposite* хвостик *of* не нужен."
   },
   {
    "bad": "Larry is between Mum or Dad.",
    "good": "Larry is between Mum and Dad.",
    "why": "Между кем-то *и* кем-то: between … *and* …"
   },
   {
    "bad": "Lulu is between Grandma.",
    "good": "Lulu is between Grandma and Grandpa.",
    "why": "«Между» — всегда двое."
   }
  ],
  "remember": "{b:opposite} — без хвостика: opposite the park. {b:between} — называем двоих: between Mum {o:and} Dad.",
  "note": "Напротив — лицом друг к другу: через стол или через дорогу.",
  "examples": [
   {
    "en": "The café is opposite the park.",
    "ru": "Кафе напротив парка."
   },
   {
    "en": "Lulu is sitting between Mum and Dad.",
    "ru": "Лулу сидит между мамой и папой."
   },
   {
    "en": "Grandpa is sitting opposite Grandma.",
    "ru": "Дедушка сидит напротив бабушки."
   },
   {
    "en": "My house is between the shop and the school.",
    "ru": "Мой дом между магазином и школой."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Напротив или между?",
   "say": "Найди перевод для каждого предложения.",
   "hint": "напротив — *opposite*, между — *between* … *and* …",
   "items": [
    {
     "pairs": [
      {
       "l": "The café is opposite the park.",
       "r": "Кафе напротив парка.",
       "why": "*opposite* — напротив: opposite the park."
      },
      {
       "l": "The café is between the park and the school.",
       "r": "Кафе между парком и школой.",
       "why": "*between* … *and* … — между парком и школой."
      },
      {
       "l": "Lulu is opposite Larry.",
       "r": "Лулу напротив Ларри.",
       "why": "*opposite* — напротив: opposite Larry."
      },
      {
       "l": "Lulu is between Larry and Mum.",
       "r": "Лулу между Ларри и мамой.",
       "why": "*between* … *and* … — между Ларри и мамой."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "The shop is opposite my house.",
        "r": "Магазин напротив моего дома.",
        "why": "*opposite* — напротив: opposite my house."
       },
       {
        "l": "The shop is between my house and the café.",
        "r": "Магазин между моим домом и кафе.",
        "why": "*between* … *and* … — между домом и кафе."
       },
       {
        "l": "Dad is opposite Grandpa.",
        "r": "Папа напротив дедушки.",
        "why": "*opposite* — напротив: opposite Grandpa."
       },
       {
        "l": "Dad is between Grandpa and Lulu.",
        "r": "Папа между дедушкой и Лулу.",
        "why": "*between* … *and* … — между дедушкой и Лулу."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Семья за столом",
   "say": "Прочитай, кто где сидит, и проверь предложения.",
   "hint": "*between* — кто сидит в серединке, между двумя. *opposite* — кто сидит лицом к лицу, через стол.",
   "items": [
    {
     "q": "Обед. С одной стороны стола по порядку: *мама, Лулу, папа*. Напротив них, через стол: *бабушка, Ларри, дедушка*. Это правда?",
     "rows": [
      {
       "s": "Lulu is between Mum and Dad.",
       "ok": true,
       "why": "Лулу сидит в серединке, между мамой и папой. Всё верно.",
       "brief": "Да, Лулу в серединке."
      },
      {
       "s": "Larry is opposite Lulu.",
       "ok": true,
       "why": "Ларри сидит через стол прямо напротив Лулу. Всё верно.",
       "brief": "Да, лицом к лицу."
      },
      {
       "s": "Larry is between Mum and Grandpa.",
       "ok": false,
       "why": "Мама сидит на другой стороне стола. Ларри между бабушкой и дедушкой: between Grandma and Grandpa.",
       "brief": "Нет, Ларри между бабушкой и дедушкой."
      },
      {
       "s": "Grandma is opposite Dad.",
       "ok": false,
       "why": "Напротив папы сидит дедушка. А бабушка напротив мамы: Grandma is opposite Mum.",
       "brief": "Нет, бабушка напротив мамы."
      },
      {
       "s": "Grandpa is opposite Dad.",
       "ok": true,
       "why": "Дедушка и папа сидят с краю, лицом друг к другу. Всё верно.",
       "brief": "Да, лицом к лицу."
      }
     ],
     "why": "В серединке между двумя — *between* … *and* … . Через стол лицом к лицу — *opposite*.",
     "retry": {
      "q": "Улица. С одной стороны по порядку: *школа, магазин, кафе*. Напротив них, через дорогу: *парк, дом Ларри, больница*. Это правда?",
      "rows": [
       {
        "s": "The shop is between the school and the café.",
        "ok": true,
        "why": "Магазин в серединке, между школой и кафе. Всё верно.",
        "brief": "Да, магазин в серединке."
       },
       {
        "s": "Larry's house is opposite the shop.",
        "ok": true,
        "why": "Дом Ларри через дорогу прямо напротив магазина. Всё верно.",
        "brief": "Да, через дорогу."
       },
       {
        "s": "The park is opposite the café.",
        "ok": false,
        "why": "Напротив кафе — больница. А парк напротив школы: The park is opposite the school.",
        "brief": "Нет, парк напротив школы."
       },
       {
        "s": "The café is between the school and the shop.",
        "ok": false,
        "why": "Кафе с краю. Между школой и кафе стоит магазин: The shop is between the school and the café.",
        "brief": "Нет, кафе с краю."
       },
       {
        "s": "The hospital is opposite the café.",
        "ok": true,
        "why": "Больница через дорогу прямо напротив кафе. Всё верно.",
        "brief": "Да, через дорогу."
       }
      ],
      "why": "В серединке между двумя — *between* … *and* … . Через дорогу лицом друг к другу — *opposite*."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где кафе?",
   "say": "Посмотри, что стоит после пропуска, и выбери слово.",
   "hint": "Одно место — *opposite*. Два места, а между ними *and* — *between*.",
   "items": [
    {
     "names": [
      "Grandpa",
      "Lulu"
     ],
     "scene": "Дедушка приехал в гости. Лулу показывает ему улицу.",
     "lines": [
      {
       "who": 0,
       "t": "Lulu, where's the café?"
      },
      {
       "who": 1,
       "t": "It's ___ the park. Look, over there!",
       "opts": [
        {
         "t": "opposite",
         "ok": true,
         "why": "После пропуска одно место — *the park*. Кафе напротив парка: *opposite* the park."
        },
        {
         "t": "between",
         "why": "Для *between* нужны двое: between … *and* … . А тут одно место — the park. Кафе напротив парка: *opposite*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And where's the toy shop?"
      },
      {
       "who": 1,
       "t": "It's ___ the café and the school.",
       "opts": [
        {
         "t": "between",
         "ok": true,
         "why": "Тут два места, а между ними *and*: магазин между кафе и школой — *between*."
        },
        {
         "t": "opposite",
         "why": "После *opposite* называем одно место. А тут два — the café *and* the school. Значит, между: *between*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Thank you! Oh, look! Is that your friend Ben?"
      },
      {
       "who": 1,
       "t": "Yes, it is! He's between his mum ___ his dad.",
       "opts": [
        {
         "t": "and",
         "ok": true,
         "why": "Между кем-то *и* кем-то: between his mum *and* his dad."
        },
        {
         "t": "or",
         "why": "*or* — «или». А «между мамой *и* папой» — *and*."
        },
        {
         "t": "with",
         "why": "*with* — «с». После *between* двоих соединяет *and*: between his mum and his dad."
        }
       ]
      }
     ],
     "why": "Одно место — *opposite* (напротив). Двое — *between* … *and* … (между).",
     "retry": {
      "names": [
       "Ben",
       "Larry"
      ],
      "scene": "Ларри показывает другу Бену свою улицу.",
      "lines": [
       {
        "who": 0,
        "t": "Where's your house, Larry?"
       },
       {
        "who": 1,
        "t": "It's ___ the park. Look, over there!",
        "opts": [
         {
          "t": "opposite",
          "ok": true,
          "why": "После пропуска одно место — *the park*. Дом напротив парка: *opposite* the park."
         },
         {
          "t": "between",
          "why": "Для *between* нужны двое: between … *and* … . А тут одно место — the park. Дом напротив парка: *opposite*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And where's the shop?"
       },
       {
        "who": 1,
        "t": "It's ___ my house and the café.",
        "opts": [
         {
          "t": "between",
          "ok": true,
          "why": "Тут два места, а между ними *and*: магазин между домом и кафе — *between*."
         },
         {
          "t": "opposite",
          "why": "После *opposite* называем одно место. А тут два — my house *and* the café. Значит, между: *between*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Look! Is that Lulu at the window?"
       },
       {
        "who": 1,
        "t": "Yes! She's between Mum ___ Grandma.",
        "opts": [
         {
          "t": "and",
          "ok": true,
          "why": "Между кем-то *и* кем-то: between Mum *and* Grandma."
         },
         {
          "t": "or",
          "why": "*or* — «или». А «между мамой *и* бабушкой» — *and*."
         },
         {
          "t": "with",
          "why": "*with* — «с». После *between* двоих соединяет *and*: between Mum and Grandma."
         }
        ]
       }
      ],
      "why": "Одно место — *opposite* (напротив). Двое — *between* … *and* … (между)."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "В предложении одно слово неправильное. Найди его и исправь.",
   "hint": "*between* — между *двумя*. Посмотри, каким словом они соединены.",
   "items": [
    {
     "s": "Lulu is between Mum or Dad.",
     "bad": 4,
     "fix": [
      "and"
     ],
     "opts": [
      "and",
      "with"
     ],
     "why": "Между кем-то *и* кем-то: between Mum *and* Dad.",
     "wrong": [
      {
       "a": [
        "with"
       ],
       "why": "*with* — «с». После *between* двоих соединяет *and*: between Mum and Dad."
      }
     ],
     "pick": {
      "2": "*between* — «между», здесь оно на месте. Ошибка в слове, которое соединяет маму и папу."
     },
     "retry": {
      "s": "The shop is between the café or the school.",
      "bad": 6,
      "fix": [
       "and"
      ],
      "opts": [
       "and",
       "with"
      ],
      "why": "Между чем-то *и* чем-то: between the café *and* the school.",
      "wrong": [
       {
        "a": [
         "with"
        ],
        "why": "*with* — «с». После *between* два места соединяет *and*: between the café and the school."
       }
      ],
      "pick": {
       "3": "*between* — «между», здесь оно на месте. Ошибка в слове, которое соединяет кафе и школу."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "*opposite* — без хвостика. *between* — называем двоих и соединяем их словом *and*.",
   "items": [
    {
     "ru": "Кафе напротив школы.",
     "words": [
      "The",
      "café",
      "is",
      "opposite",
      "the",
      "school"
     ],
     "extra": [
      "of"
     ],
     "answer": "The café is opposite the school.",
     "why": "«напротив» — *opposite*, без хвостика: opposite the school.",
     "extraWhy": {
      "of": "После *opposite* хвостик *of* не нужен: opposite the school."
     },
     "retry": {
      "ru": "Дедушка сидит напротив бабушки.",
      "words": [
       "Grandpa",
       "is",
       "sitting",
       "opposite",
       "Grandma"
      ],
      "extra": [
       "of"
      ],
      "answer": "Grandpa is sitting opposite Grandma.",
      "why": "«напротив» — *opposite*, без хвостика: opposite Grandma.",
      "extraWhy": {
       "of": "После *opposite* хвостик *of* не нужен: opposite Grandma."
      }
     }
    },
    {
     "ru": "Ларри между папой и дедушкой.",
     "words": [
      "Larry",
      "is",
      "between",
      "Dad",
      "and",
      "Grandpa"
     ],
     "extra": [
      "or"
     ],
     "answer": "Larry is between Dad and Grandpa.",
     "alt": [
      "Larry is between Grandpa and Dad."
     ],
     "why": "«между папой и дедушкой» — *between* Dad *and* Grandpa.",
     "extraWhy": {
      "or": "*or* — «или». А «между папой *и* дедушкой» — *and*."
     },
     "retry": {
      "ru": "Магазин между кафе и школой.",
      "words": [
       "The",
       "shop",
       "is",
       "between",
       "the",
       "café",
       "and",
       "the",
       "school"
      ],
      "extra": [
       "or"
      ],
      "answer": "The shop is between the café and the school.",
      "alt": [
       "The shop is between the school and the café."
      ],
      "why": "«между кафе и школой» — *between* the café *and* the school.",
      "extraWhy": {
       "or": "*or* — «или». А «между кафе *и* школой» — *and*."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три карточки подходят, одна — нет.",
   "hint": "Посчитай, сколько мест или людей после пропуска: одно или двое?",
   "items": [
    {
     "q": "Куда НЕ подходит *between*?",
     "cards": [
      {
       "t": "___ Mum and Dad",
       "why": "Двое — Mum *and* Dad: between Mum and Dad."
      },
      {
       "t": "___ the shop and the café",
       "why": "Два места — the shop *and* the café: between the shop and the café."
      },
      {
       "t": "___ the park",
       "ok": true,
       "why": "Здесь только одно место — the park. Для *between* нужны двое. Сюда подходит *opposite*: opposite the park."
      },
      {
       "t": "___ Grandma and Grandpa",
       "why": "Двое — Grandma *and* Grandpa: between Grandma and Grandpa."
      }
     ],
     "why": "*between* — когда названы двое через *and*. Если место одно — *opposite*.",
     "retry": {
      "q": "Куда НЕ подходит *opposite*?",
      "cards": [
       {
        "t": "___ the school",
        "why": "Одно место — подходит *opposite*: opposite the school."
       },
       {
        "t": "___ my house",
        "why": "Одно место — подходит *opposite*: opposite my house."
       },
       {
        "t": "___ the café and the park",
        "ok": true,
        "why": "Тут два места, а между ними *and*. Нужно *between*: between the café and the park."
       },
       {
        "t": "___ Lulu",
        "why": "Один человек — подходит *opposite*: opposite Lulu."
       }
      ],
      "why": "*opposite* — перед одним местом или человеком. Двое через *and* — *between*."
     }
    }
   ]
  }
 ]
};
