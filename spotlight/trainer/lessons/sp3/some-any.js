/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-some-any",
 "grade": 3,
 "group": "7-9",
 "module": "Module 3 · All the things I like!",
 "topic": "a/an/some/any",
 "title": "some и any: There is some… / There isn't any…",
 "memo": {
  "rule": "{g:some} — когда что-то *есть*. {r:any} — когда этого *нет*. По-русски эти слова обычно не переводим.",
  "table": {
   "head": [
    "",
    "{b:is} — не считаем:\nмолоко, сыр",
    "{o:are} — считаем:\nяблоки, яйца"
   ],
   "rows": [
    [
     "{g:Есть}",
     "There {b:is} {g:some} milk.\nМолоко есть.",
     "There {o:are} {g:some} apple{o:s}.\nЯблоки есть."
    ],
    [
     "{r:Нет}",
     "There {b:isn't} {r:any} milk.\nМолока нет.",
     "There {o:aren't} {r:any} apple{o:s}.\nЯблок нет."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "There isn't some milk.",
    "good": "There isn't any milk.",
    "why": "Где *isn't / aren't* — там *any*."
   },
   {
    "bad": "There are any eggs.",
    "good": "There are some eggs.",
    "why": "Яйца есть — значит *some*."
   },
   {
    "bad": "There are some cheese.",
    "good": "There is some cheese.",
    "why": "Сыр не считают — *is*."
   }
  ],
  "remember": "Есть — {g:some}. Нет ({r:isn't / aren't}) — {r:any}.",
  "note": "Молоко, сыр, воду, сок не считают поштучно: «два молока» не скажешь. С ними — {b:is} и без -s. Яблоки, яйца, бананы считаем — с ними {o:are} и -s на конце.",
  "examples": [
   {
    "en": "There is some cheese in the fridge.",
    "ru": "В холодильнике есть сыр."
   },
   {
    "en": "There are some apples on the table.",
    "ru": "На столе есть яблоки."
   },
   {
    "en": "There aren't any eggs.",
    "ru": "Яиц нет."
   },
   {
    "en": "There isn't any water in the glass.",
    "ru": "В стакане нет воды."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Что лежит в холодильнике?",
   "say": "Разложи карточки по столбикам.",
   "hint": "Можно ли сказать «два …», «три …»? Если можно — это много штук, *are*. Если нельзя (молоко, сыр) — *is*.",
   "items": [
    {
     "cols": [
      "There *is* some …",
      "There *are* some …"
     ],
     "why": "Молоко, сыр, сок не считают поштучно — *There is some*. Яблоки, яйца считают, их много — *There are some* + слово на *-s*.",
     "cards": [
      {
       "t": "milk",
       "c": 0,
       "why": "*milk* — молоко не считают поштучно, у слова нет *-s* → There *is* some milk."
      },
      {
       "t": "apples",
       "c": 1,
       "why": "*apples* — яблоки можно посчитать, их много (*-s*) → There *are* some apples."
      },
      {
       "t": "cheese",
       "c": 0,
       "why": "*cheese* — сыр не считают поштучно, у слова нет *-s* → There *is* some cheese."
      },
      {
       "t": "eggs",
       "c": 1,
       "why": "*eggs* — яйца можно посчитать, их много (*-s*) → There *are* some eggs."
      },
      {
       "t": "lemonade",
       "c": 0,
       "why": "*lemonade* — лимонад не считают поштучно, у слова нет *-s* → There *is* some lemonade."
      },
      {
       "t": "biscuits",
       "c": 1,
       "why": "*biscuits* — печенья можно посчитать (одно, два, три), их много (*-s*) → There *are* some biscuits."
      }
     ],
     "retry": {
      "cols": [
       "There *is* some …",
       "There *are* some …"
      ],
      "why": "Молоко, сыр, сок не считают поштучно — *There is some*. Яблоки, яйца считают, их много — *There are some* + слово на *-s*.",
      "cards": [
       {
        "t": "bananas",
        "c": 1,
        "why": "*bananas* — бананы можно посчитать, их много (*-s*) → There *are* some bananas."
       },
       {
        "t": "water",
        "c": 0,
        "why": "*water* — воду не считают поштучно, у слова нет *-s* → There *is* some water."
       },
       {
        "t": "sandwiches",
        "c": 1,
        "why": "*sandwiches* — бутерброды можно посчитать, их много (*-s*) → There *are* some sandwiches."
       },
       {
        "t": "chocolate",
        "c": 0,
        "why": "*chocolate* — шоколад не считают поштучно, у слова нет *-s* → There *is* some chocolate."
       },
       {
        "t": "burgers",
        "c": 1,
        "why": "*burgers* — бургеры можно посчитать, их много (*-s*) → There *are* some burgers."
       },
       {
        "t": "orange juice",
        "c": 0,
        "why": "*orange juice* — апельсиновый сок не считают поштучно, у слова нет *-s* → There *is* some orange juice."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что в холодильнике?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Если что-то *есть* — *some*. Если *нет* (*isn't / aren't*) — *any*.",
   "items": [
    {
     "names": [
      "Lulu",
      "Larry"
     ],
     "scene": "Лулу и Ларри проголодались и заглядывают в холодильник.",
     "lines": [
      {
       "who": 0,
       "t": "I'm hungry, Larry! What's in the fridge?"
      },
      {
       "who": 1,
       "t": "There's ___ cheese.",
       "opts": [
        {
         "t": "some",
         "ok": true,
         "why": "Сыр есть — значит *some*."
        },
        {
         "t": "any",
         "why": "*any* — когда чего-то *нет* (isn't / aren't). А сыр есть — нужно *some*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yummy! And there are ___ apples too.",
       "opts": [
        {
         "t": "some",
         "ok": true,
         "why": "Яблоки есть — значит *some*."
        },
        {
         "t": "any",
         "why": "*any* — когда чего-то *нет* (isn't / aren't). А яблоки есть — нужно *some*."
        }
       ]
      },
      {
       "who": 1,
       "t": "But there aren't ___ eggs.",
       "opts": [
        {
         "t": "any",
         "ok": true,
         "why": "Яиц нет — после *aren't* ставим *any*."
        },
        {
         "t": "some",
         "why": "*some* — когда что-то *есть*. А здесь *aren't* — яиц нет, поэтому *any*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And there isn't ___ milk! Let's tell Nanny Shine.",
       "opts": [
        {
         "t": "any",
         "ok": true,
         "why": "Молока нет — после *isn't* ставим *any*."
        },
        {
         "t": "some",
         "why": "*some* — когда что-то *есть*. А здесь *isn't* — молока нет, поэтому *any*."
        }
       ]
      }
     ],
     "why": "Есть — *some*: There's some cheese, there are some apples. Нет (*isn't / aren't*) — *any*: there aren't any eggs, there isn't any milk.",
     "retry": {
      "names": [
       "Nanny Shine",
       "Lulu"
      ],
      "scene": "Нэнни Шайн и Лулу собираются на пикник и смотрят, что лежит в корзинке.",
      "lines": [
       {
        "who": 0,
        "t": "Let's have a picnic, Lulu! Look in the basket."
       },
       {
        "who": 1,
        "t": "There are ___ sandwiches.",
        "opts": [
         {
          "t": "some",
          "ok": true,
          "why": "Бутерброды есть — значит *some*."
         },
         {
          "t": "any",
          "why": "*any* — когда чего-то *нет* (isn't / aren't). А бутерброды есть — нужно *some*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good! And there's ___ lemonade.",
        "opts": [
         {
          "t": "some",
          "ok": true,
          "why": "Лимонад есть — значит *some*."
         },
         {
          "t": "any",
          "why": "*any* — когда чего-то *нет* (isn't / aren't). А лимонад есть — нужно *some*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh no! There aren't ___ biscuits.",
        "opts": [
         {
          "t": "any",
          "ok": true,
          "why": "Печенья нет — после *aren't* ставим *any*."
         },
         {
          "t": "some",
          "why": "*some* — когда что-то *есть*. А здесь *aren't* — печенья нет, поэтому *any*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And there isn't ___ water. Never mind!",
        "opts": [
         {
          "t": "any",
          "ok": true,
          "why": "Воды нет — после *isn't* ставим *any*."
         },
         {
          "t": "some",
          "why": "*some* — когда что-то *есть*. А здесь *isn't* — воды нет, поэтому *any*."
         }
        ]
       }
      ],
      "why": "Есть — *some*: There's some cheese, there are some apples. Нет (*isn't / aren't*) — *any*: there aren't any eggs, there isn't any milk."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Есть или нет?",
   "say": "Найди перевод для каждого предложения.",
   "hint": "Смотри на *some* и *any*: *some* — есть, *isn't / aren't any* — нет.",
   "items": [
    {
     "pairs": [
      {
       "l": "There is some milk.",
       "r": "Молоко есть.",
       "why": "*There is some* — молоко есть."
      },
      {
       "l": "There isn't any milk.",
       "r": "Молока нет.",
       "why": "*There isn't any* — молока нет."
      },
      {
       "l": "There are some eggs.",
       "r": "Яйца есть.",
       "why": "*There are some* + egg*s* — яйца есть."
      },
      {
       "l": "There aren't any eggs.",
       "r": "Яиц нет.",
       "why": "*There aren't any* — яиц нет."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "There is some cheese.",
        "r": "Сыр есть.",
        "why": "*There is some* — сыр есть."
       },
       {
        "l": "There isn't any cheese.",
        "r": "Сыра нет.",
        "why": "*There isn't any* — сыра нет."
       },
       {
        "l": "There are some bananas.",
        "r": "Бананы есть.",
        "why": "*There are some* + banana*s* — бананы есть."
       },
       {
        "l": "There aren't any bananas.",
        "r": "Бананов нет.",
        "why": "*There aren't any* — бананов нет."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Нажми «Верно» или «Неверно» у каждого предложения.",
   "hint": "Проверь два места: *some* или *any* (есть или нет?) и *is* или *are* (считаем или нет?).",
   "items": [
    {
     "q": "Правильно ли сказано?",
     "why": "Есть — *some*, нет (*isn't / aren't*) — *any*. Молоко, сыр, сок — *is*; яблоки, яйца (*-s*) — *are*.",
     "rows": [
      {
       "s": "There are some bananas.",
       "ok": true,
       "why": "Всё верно: бананы есть — *some*, их много (*-s*) — *are*.",
       "brief": "Бананы есть — *are some*."
      },
      {
       "s": "There isn't some milk.",
       "ok": false,
       "why": "После *isn't* нужно *any*: There isn't *any* milk.",
       "brief": "Нет — значит *any*: There isn't any milk."
      },
      {
       "s": "There are some cheese.",
       "ok": false,
       "why": "Сыр не считают поштучно — нужно *is*: There *is* some cheese.",
       "brief": "Сыр не считают — *is*: There is some cheese."
      },
      {
       "s": "There aren't any eggs.",
       "ok": true,
       "why": "Всё верно: яиц нет — *aren't any*.",
       "brief": "Яиц нет — *aren't any*."
      },
      {
       "s": "There are any apples.",
       "ok": false,
       "why": "Яблоки есть — нужно *some*: There are *some* apples. *any* — когда нет.",
       "brief": "Яблоки есть — *some*: There are some apples."
      }
     ],
     "retry": {
      "q": "Правильно ли сказано?",
      "why": "Есть — *some*, нет (*isn't / aren't*) — *any*. Молоко, сыр, сок — *is*; яблоки, яйца (*-s*) — *are*.",
      "rows": [
       {
        "s": "There is some lemonade.",
        "ok": true,
        "why": "Всё верно: лимонад есть — *some*, его не считают — *is*.",
        "brief": "Лимонад есть — *is some*."
       },
       {
        "s": "There aren't some biscuits.",
        "ok": false,
        "why": "После *aren't* нужно *any*: There aren't *any* biscuits.",
        "brief": "Нет — значит *any*: There aren't any biscuits."
       },
       {
        "s": "There is some sandwiches.",
        "ok": false,
        "why": "Бутербродов много (*-s*) — нужно *are*: There *are* some sandwiches.",
        "brief": "Их много — *are*: There are some sandwiches."
       },
       {
        "s": "There isn't any water.",
        "ok": true,
        "why": "Всё верно: воды нет — *isn't any*.",
        "brief": "Воды нет — *isn't any*."
       },
       {
        "s": "There is any chocolate.",
        "ok": false,
        "why": "Шоколад есть — нужно *some*: There is *some* chocolate. *any* — когда нет.",
        "brief": "Шоколад есть — *some*: There is some chocolate."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Предложение начинается с *There*. Есть — *some*, нет (*isn't / aren't*) — *any*.",
   "items": [
    {
     "ru": "В холодильнике нет яиц.",
     "words": [
      "there",
      "aren't",
      "any",
      "eggs",
      "in",
      "the",
      "fridge"
     ],
     "extra": [
      "some"
     ],
     "answer": "There aren't any eggs in the fridge.",
     "why": "Яиц нет — *There aren't any* eggs.",
     "extraWhy": {
      "some": "*some* — когда что-то есть. Яиц нет — после *aren't* ставим *any*."
     },
     "alt": [
      "In the fridge there aren't any eggs."
     ],
     "wrong": [
      {
       "a": "aren't there any eggs in the fridge",
       "why": "Когда *aren't* стоит первым, получается вопрос. А нам надо сказать: *There aren't any* eggs in the fridge."
      }
     ],
     "retry": {
      "ru": "В холодильнике нет молока.",
      "words": [
       "there",
       "isn't",
       "any",
       "milk",
       "in",
       "the",
       "fridge"
      ],
      "extra": [
       "some"
      ],
      "answer": "There isn't any milk in the fridge.",
      "why": "Молока нет — *There isn't any* milk.",
      "extraWhy": {
       "some": "*some* — когда что-то есть. Молока нет — после *isn't* ставим *any*."
      },
      "alt": [
       "In the fridge there isn't any milk."
      ],
      "wrong": [
       {
        "a": "isn't there any milk in the fridge",
        "why": "Когда *isn't* стоит первым, получается вопрос. А нам надо сказать: *There isn't any* milk in the fridge."
       }
      ]
     }
    },
    {
     "ru": "На столе есть сыр.",
     "words": [
      "there",
      "is",
      "some",
      "cheese",
      "on",
      "the",
      "table"
     ],
     "extra": [
      "any"
     ],
     "answer": "There is some cheese on the table.",
     "why": "Сыр есть — *There is some* cheese.",
     "extraWhy": {
      "any": "*any* — когда чего-то нет. А сыр есть — *some*."
     },
     "alt": [
      "On the table there is some cheese."
     ],
     "wrong": [
      {
       "a": "is there some cheese on the table",
       "why": "Когда *is* стоит первым, получается вопрос. А нам надо сказать: *There is some* cheese on the table."
      }
     ],
     "retry": {
      "ru": "На столе есть бананы.",
      "words": [
       "there",
       "are",
       "some",
       "bananas",
       "on",
       "the",
       "table"
      ],
      "extra": [
       "any"
      ],
      "answer": "There are some bananas on the table.",
      "why": "Бананы есть — *There are some* bananas.",
      "extraWhy": {
       "any": "*any* — когда чего-то нет. А бананы есть — *some*."
      },
      "alt": [
       "On the table there are some bananas."
      ],
      "wrong": [
       {
        "a": "are there some bananas on the table",
        "why": "Когда *are* стоит первым, получается вопрос. А нам надо сказать: *There are some* bananas on the table."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Есть — *some*. Нет (*isn't / aren't*) — *any*.",
   "items": [
    {
     "task": "Нажми на все *some* и *any*, которые стоят неправильно.",
     "text": "Larry and Lulu are in the kitchen. There is some milk in the fridge. There aren't some eggs. There are any apples and there is some cheese.",
     "ok": [
      16,
      20
     ],
     "notes": {
      "9": "Молоко есть — *some* стоит правильно.",
      "16": "Яиц нет (*aren't*) — нужно *any*: There aren't any eggs.",
      "20": "Яблоки есть — нужно *some*: There are some apples.",
      "25": "Сыр есть — *some* стоит правильно."
     },
     "why": "Есть — *some*: some milk, some cheese. Нет (*isn't / aren't*) — *any*: there aren't any eggs.",
     "retry": {
      "task": "Нажми на все *some* и *any*, которые стоят неправильно.",
      "text": "Lulu and Larry are at a picnic. There are some sandwiches. There isn't some lemonade. There is any chocolate and there aren't any biscuits.",
      "ok": [
       13,
       17
      ],
      "notes": {
       "9": "Бутерброды есть — *some* стоит правильно.",
       "13": "Лимонада нет (*isn't*) — нужно *any*: There isn't any lemonade.",
       "17": "Шоколад есть — нужно *some*: There is some chocolate.",
       "22": "Печенья нет (*aren't*) — *any* стоит правильно."
      },
      "why": "Есть — *some*: some sandwiches, some chocolate. Нет (*isn't / aren't*) — *any*: there isn't any lemonade."
     }
    }
   ]
  }
 ]
};
