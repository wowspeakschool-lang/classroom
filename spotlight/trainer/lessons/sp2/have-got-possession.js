/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-have-got-possession",
 "grade": 2,
 "group": "7-9",
 "module": "Starter Module · Hello! My Family!",
 "topic": "have got",
 "title": "I've got: у меня есть",
 "video": "7+/Have got, has got+pets.mp4",
 "memo": {
  "rule": "«У меня есть» по-английски — *I've got*. Сначала говорим, *у кого* есть, потом {g:'ve got}, потом — *что*.",
  "table": {
   "head": [
    "",
    "У кого что есть"
   ],
   "rows": [
    [
     "I\nя",
     "I{g:'ve got} a cat.\nУ меня есть кот."
    ],
    [
     "you\nты",
     "You{g:'ve got} a ball.\nУ тебя есть мяч."
    ],
    [
     "we\nмы",
     "We{g:'ve got} a garden.\nУ нас есть сад."
    ],
    [
     "they\nони",
     "They{g:'ve got} a dog.\nУ них есть собака."
    ]
   ]
  },
  "tables": [
   {
    "title": "I've got или I'm?",
    "head": [
     "",
     "Когда",
     "Пример"
    ],
    "rows": [
     [
      "{g:I've got}",
      "у меня есть",
      "I{g:'ve got} a cat.\nУ меня есть кот."
     ],
     [
      "{p:I'm}",
      "я … / мне … лет",
      "I{p:'m} Larry.\nЯ Ларри.\nI{p:'m} seven.\nМне семь лет."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I'm a cat.",
    "good": "I've got a cat.",
    "why": "*I'm a cat* — это «Я кот»! А «у меня есть кот» — *I've got*."
   },
   {
    "bad": "We're got a big garden.",
    "good": "We've got a big garden.",
    "why": "Перед *got* — всегда *'ve*."
   },
   {
    "bad": "I've got red a ball.",
    "good": "I've got a red ball.",
    "why": "*a* — перед словом-цветом."
   }
  ],
  "remember": "Есть что-то — {g:'ve got}: I{g:'ve got}, you{g:'ve got}, we{g:'ve got}, they{g:'ve got}.",
  "examples": [
   {
    "en": "I've got a sister.",
    "ru": "У меня есть сестра."
   },
   {
    "en": "Look! I've got a new ball!",
    "ru": "Смотри! У меня есть новый мяч!"
   },
   {
    "en": "You've got a nice teddy bear!",
    "ru": "У тебя классный мишка!"
   },
   {
    "en": "We've got a big family.",
    "ru": "У нас большая семья."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что это значит? Соедини",
   "hint": "Смотри на первое слово: *I* — у меня, *you* — у тебя, *we* — у нас, *they* — у них. *I'm* — это «я».",
   "items": [
    {
     "pairs": [
      {
       "l": "I've got a cat.",
       "r": "У меня есть кот.",
       "why": "*I* — я, *I've got* — «у меня есть»."
      },
      {
       "l": "You've got a cat.",
       "r": "У тебя есть кот.",
       "why": "*You* — ты, *you've got* — «у тебя есть»."
      },
      {
       "l": "We've got a cat.",
       "r": "У нас есть кот.",
       "why": "*We* — мы, *we've got* — «у нас есть»."
      },
      {
       "l": "They've got a cat.",
       "r": "У них есть кот.",
       "why": "*They* — они, *they've got* — «у них есть»."
      },
      {
       "l": "I'm a cat.",
       "r": "Я кот.",
       "why": "*I'm* — «я». Здесь нет «у меня есть»: «Я кот»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I've got a dog.",
        "r": "У меня есть собака.",
        "why": "*I* — я, *I've got* — «у меня есть»."
       },
       {
        "l": "They've got a dog.",
        "r": "У них есть собака.",
        "why": "*They* — они, *they've got* — «у них есть»."
       },
       {
        "l": "You've got a dog.",
        "r": "У тебя есть собака.",
        "why": "*You* — ты, *you've got* — «у тебя есть»."
       },
       {
        "l": "We've got a dog.",
        "r": "У нас есть собака.",
        "why": "*We* — мы, *we've got* — «у нас есть»."
       },
       {
        "l": "I'm a dog.",
        "r": "Я собака.",
        "why": "*I'm* — «я». Здесь нет «у меня есть»: «Я собака»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "I've got или I'm?",
   "say": "Как начнёшь это по-английски? Разложи фразы.",
   "hint": "«У меня есть …» — *I've got*. «Я …» (кто я, какой я) и «мне … лет» — *I'm*.",
   "items": [
    {
     "cols": [
      "*I've got* …",
      "*I'm* …"
     ],
     "why": "«У меня есть» — *I've got*. «Я …» и возраст — *I'm*.",
     "cards": [
      {
       "t": "У меня есть кот.",
       "c": 0,
       "why": "«У меня есть» — *I've got*: I've got a cat."
      },
      {
       "t": "Я Ларри.",
       "c": 1,
       "why": "«Я Ларри» — *I'm* Larry."
      },
      {
       "t": "У меня есть сестра.",
       "c": 0,
       "why": "«У меня есть» — *I've got*: I've got a sister."
      },
      {
       "t": "Мне семь лет.",
       "c": 1,
       "why": "Возраст говорим через *I'm*: I'm seven. По-русски «мне», но это не «у меня есть»."
      },
      {
       "t": "У меня есть мяч.",
       "c": 0,
       "why": "«У меня есть» — *I've got*: I've got a ball."
      },
      {
       "t": "Я рад!",
       "c": 1,
       "why": "«Я рад» — *I'm* happy!"
      },
      {
       "t": "У меня есть дедушка.",
       "c": 0,
       "why": "«У меня есть» — *I've got*: I've got a grandpa."
      }
     ],
     "retry": {
      "cols": [
       "*I've got* …",
       "*I'm* …"
      ],
      "why": "«У меня есть» — *I've got*. «Я …» и возраст — *I'm*.",
      "cards": [
       {
        "t": "У меня есть собака.",
        "c": 0,
        "why": "«У меня есть» — *I've got*: I've got a dog."
       },
       {
        "t": "Я Лулу.",
        "c": 1,
        "why": "«Я Лулу» — *I'm* Lulu."
       },
       {
        "t": "Мне восемь лет.",
        "c": 1,
        "why": "Возраст говорим через *I'm*: I'm eight. По-русски «мне», но это не «у меня есть»."
       },
       {
        "t": "У меня есть брат.",
        "c": 0,
        "why": "«У меня есть» — *I've got*: I've got a brother."
       },
       {
        "t": "У меня есть кукла.",
        "c": 0,
        "why": "«У меня есть» — *I've got*: I've got a doll."
       },
       {
        "t": "Мне грустно.",
        "c": 1,
        "why": "«Мне грустно» — *I'm* sad. По-русски «мне», но это не «у меня есть»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что у кого есть?",
   "say": "Выбери слова для каждого пропуска.",
   "hint": "«У меня есть» — *I've got*, «у тебя» — *you've got*, «у нас» — *we've got*, «у них» — *they've got*.",
   "items": [
    {
     "names": [
      "Larry",
      "Lulu"
     ],
     "scene": "Ларри и Лулу рассказывают, что у кого есть.",
     "lines": [
      {
       "who": 0,
       "t": "Look, Lulu! ___ a new ball!",
       "opts": [
        {
         "t": "I've got",
         "ok": true,
         "why": "Мяч у Ларри — «у меня есть новый мяч»: *I've got* a new ball."
        },
        {
         "t": "I'm",
         "why": "*I'm* a new ball — «Я новый мяч». Ларри не мяч! Нужно «у меня есть» — *I've got*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Wow! ___ a nice ball, Larry!",
       "opts": [
        {
         "t": "You've got",
         "ok": true,
         "why": "Лулу говорит Ларри: «У тебя есть» — *You've got*."
        },
        {
         "t": "I've got",
         "why": "*I've got* — «у меня есть». А мяч у Ларри, Лулу говорит ему: *You've got*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And look at Grandma and Grandpa. ___ a dog!",
       "opts": [
        {
         "t": "They've got",
         "ok": true,
         "why": "Собака у бабушки и дедушки — «у них есть»: *They've got*."
        },
        {
         "t": "We've got",
         "why": "*We've got* — «у нас есть». А собака у бабушки и дедушки — у них: *They've got*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes! And ___ a funny monkey!",
       "opts": [
        {
         "t": "we've got",
         "ok": true,
         "why": "Чаклз — обезьянка Ларри и Лулу, «у нас есть»: *we've got*."
        },
        {
         "t": "we're",
         "why": "*we're* a funny monkey — «мы смешная обезьянка». Нужно «у нас есть» — *we've got*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Chuckles! I love Chuckles!"
      }
     ],
     "why": "«У меня есть» — *I've got*, «у тебя» — *you've got*, «у нас» — *we've got*, «у них» — *they've got*. *I'm*, *we're* — это «я», «мы», а не «есть».",
     "retry": {
      "names": [
       "Lulu",
       "Mum"
      ],
      "scene": "Лулу показывает маме, что у неё есть.",
      "lines": [
       {
        "who": 0,
        "t": "Mum, look! ___ a new doll!",
        "opts": [
         {
          "t": "I've got",
          "ok": true,
          "why": "Кукла у Лулу — «у меня есть»: *I've got* a new doll."
         },
         {
          "t": "I'm",
          "why": "*I'm* a new doll — «Я новая кукла». Нужно «у меня есть» — *I've got*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh! ___ a lovely doll, Lulu!",
        "opts": [
         {
          "t": "You've got",
          "ok": true,
          "why": "Мама говорит Лулу: «У тебя есть» — *You've got*."
         },
         {
          "t": "I've got",
          "why": "*I've got* — «у меня есть». А кукла у Лулу, мама говорит ей: *You've got*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Larry and Chuckles are in the garden. ___ a red ball.",
        "opts": [
         {
          "t": "They've got",
          "ok": true,
          "why": "Мяч у Ларри и Чаклза — «у них есть»: *They've got*."
         },
         {
          "t": "We've got",
          "why": "*We've got* — «у нас есть». А мяч у Ларри и Чаклза — у них: *They've got*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! ___ a big garden!",
        "opts": [
         {
          "t": "We've got",
          "ok": true,
          "why": "Сад у всей семьи — «у нас есть»: *We've got*."
         },
         {
          "t": "We're",
          "why": "*We're* a big garden — «Мы большой сад». Нужно «у нас есть» — *We've got*."
         }
        ]
       }
      ],
      "why": "«У меня есть» — *I've got*, «у тебя» — *you've got*, «у нас» — *we've got*, «у них» — *they've got*. *I'm*, *we're* — это «я», «мы», а не «есть»."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три фразы подходят, одна — нет.",
   "hint": "«У кого-то есть» — *'ve got*. *I'm* — это «я». Смотри и на первое слово: I, you, we, they.",
   "items": [
    {
     "q": "Какая фраза НЕ про то, что у кого-то есть?",
     "cards": [
      {
       "t": "I've got a cat.",
       "why": "*I've got* — «у меня есть кот». Подходит."
      },
      {
       "t": "We've got a garden.",
       "why": "*We've got* — «у нас есть сад». Подходит."
      },
      {
       "t": "I'm Larry.",
       "ok": true,
       "why": "*I'm* Larry — «Я Ларри». Здесь нет «у меня есть» — эта фраза лишняя."
      },
      {
       "t": "They've got a dog.",
       "why": "*They've got* — «у них есть собака». Подходит."
      }
     ],
     "why": "*'ve got* — «есть»: I've got, we've got, they've got. *I'm* — «я».",
     "retry": {
      "q": "Какая фраза НЕ про то, что у кого-то есть?",
      "cards": [
       {
        "t": "You've got a ball.",
        "why": "*You've got* — «у тебя есть мяч». Подходит."
       },
       {
        "t": "I'm seven.",
        "ok": true,
        "why": "*I'm* seven — «Мне семь лет». Это не «у меня есть» — эта фраза лишняя."
       },
       {
        "t": "We've got a cat.",
        "why": "*We've got* — «у нас есть кот». Подходит."
       },
       {
        "t": "I've got a sister.",
        "why": "*I've got* — «у меня есть сестра». Подходит."
       }
      ],
      "why": "*'ve got* — «есть»: I've got, we've got, you've got. *I'm* — «я» или «мне … лет»."
     }
    },
    {
     "q": "Три фразы значат «у нас есть …». Какая лишняя?",
     "cards": [
      {
       "t": "We've got a dog.",
       "why": "*We* — мы: «У нас есть собака». Подходит."
      },
      {
       "t": "We've got a garden.",
       "why": "*We* — мы: «У нас есть сад». Подходит."
      },
      {
       "t": "They've got a cat.",
       "ok": true,
       "why": "*They* — они: «У них есть кот», а не «у нас». Эта фраза лишняя."
      },
      {
       "t": "We've got a big house.",
       "why": "*We* — мы: «У нас есть большой дом». Подходит."
      }
     ],
     "why": "«У нас есть» — *we've got*. *They've got* — «у них есть».",
     "retry": {
      "q": "Три фразы значат «у меня есть …». Какая лишняя?",
      "cards": [
       {
        "t": "I've got a ball.",
        "why": "*I* — я: «У меня есть мяч». Подходит."
       },
       {
        "t": "I've got a doll.",
        "why": "*I* — я: «У меня есть кукла». Подходит."
       },
       {
        "t": "You've got a teddy bear.",
        "ok": true,
        "why": "*You* — ты: «У тебя есть мишка», а не «у меня». Эта фраза лишняя."
       },
       {
        "t": "I've got a brother.",
        "why": "*I* — я: «У меня есть брат». Подходит."
       }
      ],
      "why": "«У меня есть» — *I've got*. *You've got* — «у тебя есть»."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Сначала — у кого есть (*I've*, *We've* …), потом *got*, потом — что есть. *a* стоит перед словом-признаком (цвет, размер).",
   "items": [
    {
     "ru": "У меня есть красный мяч.",
     "words": [
      "I've",
      "got",
      "a",
      "red",
      "ball"
     ],
     "extra": [
      "I'm"
     ],
     "answer": "I've got a red ball.",
     "why": "«У меня есть» — *I've got*, дальше — что есть: a red ball.",
     "wrong": [
      {
       "a": "I've got red a ball",
       "why": "*a* стоит перед словом-цветом: *a red ball*."
      }
     ],
     "extraWhy": {
      "I'm": "*I'm* — «я». А нам нужно «у меня есть» — *I've got*."
     },
     "retry": {
      "ru": "У меня есть синий стул.",
      "words": [
       "I've",
       "got",
       "a",
       "blue",
       "chair"
      ],
      "extra": [
       "I'm"
      ],
      "answer": "I've got a blue chair.",
      "why": "«У меня есть» — *I've got*, дальше — что есть: a blue chair.",
      "wrong": [
       {
        "a": "I've got blue a chair",
        "why": "*a* стоит перед словом-цветом: *a blue chair*."
       }
      ],
      "extraWhy": {
       "I'm": "*I'm* — «я». А нам нужно «у меня есть» — *I've got*."
      }
     }
    },
    {
     "ru": "У нас есть большой сад.",
     "words": [
      "We've",
      "got",
      "a",
      "big",
      "garden"
     ],
     "extra": [
      "We're"
     ],
     "answer": "We've got a big garden.",
     "why": "«У нас есть» — *We've got*, дальше — что есть: a big garden.",
     "wrong": [
      {
       "a": "We've got big a garden",
       "why": "*a* стоит перед словом big: *a big garden*."
      }
     ],
     "extraWhy": {
      "We're": "*We're* — «мы». А нам нужно «у нас есть» — *We've got*."
     },
     "retry": {
      "ru": "У них есть белый кот.",
      "words": [
       "They've",
       "got",
       "a",
       "white",
       "cat"
      ],
      "extra": [
       "They're"
      ],
      "answer": "They've got a white cat.",
      "why": "«У них есть» — *They've got*, дальше — что есть: a white cat.",
      "wrong": [
       {
        "a": "They've got white a cat",
        "why": "*a* стоит перед словом-цветом: *a white cat*."
       }
      ],
      "extraWhy": {
       "They're": "*They're* — «они». А нам нужно «у них есть» — *They've got*."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "*I've got* — у меня есть, *you've got* — у тебя, *we've got* — у нас, *they've got* — у них. *I'm* — «я».",
   "items": [
    {
     "q": "Правильно ли переведено?",
     "rows": [
      {
       "s": "I've got a dog. — У меня есть собака.",
       "ok": true,
       "why": "*I've got* — «у меня есть». Перевод верный.",
       "brief": "*I've got* — у меня есть."
      },
      {
       "s": "I'm a dog. — У меня есть собака.",
       "ok": false,
       "why": "*I'm* a dog — «Я собака». «У меня есть собака» — *I've got* a dog.",
       "brief": "*I'm* — это «я», а не «у меня есть»."
      },
      {
       "s": "We've got a cat. — У нас есть кот.",
       "ok": true,
       "why": "*We've got* — «у нас есть». Перевод верный.",
       "brief": "*We've got* — у нас есть."
      },
      {
       "s": "They've got a ball. — У тебя есть мяч.",
       "ok": false,
       "why": "*They* — они: «У них есть мяч». «У тебя есть мяч» — *You've got* a ball.",
       "brief": "*They* — они, значит «у них»."
      },
      {
       "s": "You've got a sister. — У тебя есть сестра.",
       "ok": true,
       "why": "*You've got* — «у тебя есть». Перевод верный.",
       "brief": "*You've got* — у тебя есть."
      }
     ],
     "why": "*I've got* — у меня есть, *you've got* — у тебя, *we've got* — у нас, *they've got* — у них. *I'm* — «я».",
     "retry": {
      "q": "Правильно ли переведено?",
      "rows": [
       {
        "s": "I've got a brother. — У меня есть брат.",
        "ok": true,
        "why": "*I've got* — «у меня есть». Перевод верный.",
        "brief": "*I've got* — у меня есть."
       },
       {
        "s": "I'm a cat. — У меня есть кот.",
        "ok": false,
        "why": "*I'm* a cat — «Я кот». «У меня есть кот» — *I've got* a cat.",
        "brief": "*I'm* — это «я», а не «у меня есть»."
       },
       {
        "s": "They've got a garden. — У них есть сад.",
        "ok": true,
        "why": "*They've got* — «у них есть». Перевод верный.",
        "brief": "*They've got* — у них есть."
       },
       {
        "s": "We've got a doll. — У меня есть кукла.",
        "ok": false,
        "why": "*We* — мы: «У нас есть кукла». «У меня есть кукла» — *I've got* a doll.",
        "brief": "*We* — мы, значит «у нас»."
       },
       {
        "s": "You've got a teddy bear. — У тебя есть мишка.",
        "ok": true,
        "why": "*You've got* — «у тебя есть». Перевод верный.",
        "brief": "*You've got* — у тебя есть."
       }
      ],
      "why": "*I've got* — у меня есть, *you've got* — у тебя, *we've got* — у нас, *they've got* — у них. *I'm* — «я»."
     }
    }
   ]
  }
 ]
};
