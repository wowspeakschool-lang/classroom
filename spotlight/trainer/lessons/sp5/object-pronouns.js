/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-object-pronouns",
 "grade": 5,
 "group": "10+",
 "module": "Module 4 · Family ties",
 "topic": "Object pronouns",
 "title": "me, him, her, us, them",
 "video": "10+/Object pronouns+describing relationships.mp4",
 "memo": {
  "rule": "Если человек или предмет *не делает* действие, а отвечает на вопрос «кого? кому? о ком? с кем?», вместо I, he, she… говорим *me, him, her…*",
  "table": {
   "head": [
    "Кто?",
    "Кого? Кому?",
    "Пример"
   ],
   "rows": [
    [
     "{p:I}",
     "{b:me}\nменя, мне",
     "Help {b:me}!\nПомоги мне!"
    ],
    [
     "{p:you}",
     "{b:you}\nтебя, тебе",
     "I love {b:you}, Mum.\nЯ люблю тебя, мама."
    ],
    [
     "{p:he}",
     "{b:him}\nего, ему",
     "Look at {b:him}!\nПосмотри на него!"
    ],
    [
     "{p:she}",
     "{b:her}\nеё, ей",
     "I often call {b:her}.\nЯ часто звоню ей."
    ],
    [
     "{p:it}",
     "{b:it}\nего, её (о предмете, животном)",
     "I love my bike. I ride {b:it} every day.\nЯ катаюсь на нём каждый день."
    ],
    [
     "{p:we}",
     "{b:us}\nнас, нам",
     "Come with {b:us}!\nПойдём с нами!"
    ],
    [
     "{p:they}",
     "{b:them}\nих, им",
     "I visit {b:them} on Sundays.\nЯ навещаю их по воскресеньям."
    ]
   ]
  },
  "tables": [
   {
    "title": "Где ставим me, him, her…",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:после глагола}",
      "Grandma loves {b:us}.\nБабушка нас любит."
     ],
     [
      "{g:после предлога}",
      "This present is for {b:her}.\nЭтот подарок для неё.\nWrite to {b:me}! Tell me about {b:them}!"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Look at he!",
    "good": "Look at him!",
    "why": "После предлога — *him*."
   },
   {
    "bad": "My cousins often visit we.",
    "good": "My cousins often visit us.",
    "why": "После глагола — *us*."
   },
   {
    "bad": "Him is my uncle.",
    "good": "He is my uncle.",
    "why": "Перед глаголом (кто?) — *he*."
   }
  ],
  "remember": "Перед глаголом (кто?) — {p:I, he, she, we, they}. После глагола или предлога — {b:me, him, her, us, them}.",
  "note": "*you* и *it* не меняются: You help me. — I help you.",
  "examples": [
   {
    "en": "Look at him!",
    "ru": "Посмотри на него!"
   },
   {
    "en": "My grandma tells us stories.",
    "ru": "Бабушка рассказывает нам истории."
   },
   {
    "en": "Can you help me, Dad?",
    "ru": "Папа, ты можешь мне помочь?"
   },
   {
    "en": "I've got two cousins. I often play with them.",
    "ru": "У меня два двоюродных брата. Я часто играю с ними."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери местоимение",
   "say": "Кого? Кому? О ком? — выбери нужное слово.",
   "hint": "После глагола или предлога (at, with, for, of…) ставим *me, him, her, it, us, them*.",
   "items": [
    {
     "q": "My uncle is a pilot. I'm very proud of ___.",
     "opts": [
      {
       "t": "him",
       "ok": true,
       "why": "Дядя — он; после предлога *of* — *him*: proud of him (горжусь им)."
      },
      {
       "t": "he",
       "why": "*he* отвечает на вопрос «кто?» и стоит перед глаголом. После глагола или предлога нужно *him*."
      },
      {
       "t": "his",
       "why": "*his* — «чей?», ставится перед предметом (his book). А здесь «кого? кому?» — *him*."
      }
     ],
     "retry": {
      "q": "Aunt Mary lives in London. We often visit ___.",
      "opts": [
       {
        "t": "her",
        "ok": true,
        "why": "Тётя — она; после глагола *visit* — *her*: visit her (навещаем её)."
       },
       {
        "t": "she",
        "why": "*she* отвечает на вопрос «кто?» и стоит перед глаголом. После глагола или предлога нужно *her*."
       },
       {
        "t": "him",
        "why": "*him* — «его, ему» о мужчине или мальчике. Тётя Мэри — она: *her*."
       }
      ]
     }
    },
    {
     "q": "Grandma and Grandpa are coming! Let's make a cake for ___.",
     "opts": [
      {
       "t": "them",
       "ok": true,
       "why": "Бабушка и дедушка — они; после предлога *for* — *them*: for them (для них)."
      },
      {
       "t": "they",
       "why": "*they* отвечает на вопрос «кто?» и стоит перед глаголом. После глагола или предлога нужно *them*."
      },
      {
       "t": "their",
       "why": "*their* — «чей?», ставится перед предметом (their book). А здесь «кого? кому?» — *them*."
      }
     ],
     "retry": {
      "q": "Dad, can you take ___ to the zoo? Me and my sister, please!",
      "opts": [
       {
        "t": "us",
        "ok": true,
        "why": "Я и сестра — мы; после глагола *take* — *us*: take us (возьми нас)."
       },
       {
        "t": "we",
        "why": "*we* отвечает на вопрос «кто?» и стоит перед глаголом. После глагола или предлога нужно *us*."
       },
       {
        "t": "our",
        "why": "*our* — «чей?», ставится перед предметом (our book). А здесь «кого? кому?» — *us*."
       }
      ]
     }
    },
    {
     "q": "I'm lost! Can you help ___?",
     "opts": [
      {
       "t": "me",
       "ok": true,
       "why": "Я — I; после глагола *help* — *me*: help me (помоги мне)."
      },
      {
       "t": "I",
       "why": "*I* отвечает на вопрос «кто?» и стоит перед глаголом. После глагола или предлога нужно *me*."
      },
      {
       "t": "my",
       "why": "*my* — «чей?», ставится перед предметом (my book). А здесь «кого? кому?» — *me*."
      }
     ],
     "retry": {
      "q": "Mum, I'm here! Can you see ___?",
      "opts": [
       {
        "t": "me",
        "ok": true,
        "why": "Я — I; после глагола *see* — *me*: see me (видишь меня)."
       },
       {
        "t": "I",
        "why": "*I* отвечает на вопрос «кто?» и стоит перед глаголом. После глагола или предлога нужно *me*."
       },
       {
        "t": "my",
        "why": "*my* — «чей?», ставится перед предметом (my book). А здесь «кого? кому?» — *me*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини перевод",
   "hint": "Сначала найди, о ком речь: я, он, она, мы, они. Потом — нужную форму: me, him, her, us, them.",
   "items": [
    {
     "pairs": [
      {
       "l": "Посмотри на него!",
       "r": "Look at him!",
       "why": "«Него» — *him*."
      },
      {
       "l": "Помоги мне!",
       "r": "Help me!",
       "why": "«Мне» — *me*."
      },
      {
       "l": "Позвони ей!",
       "r": "Call her!",
       "why": "«Ей» — *her*."
      },
      {
       "l": "Пойдём с нами!",
       "r": "Come with us!",
       "why": "«С нами» — with *us*."
      },
      {
       "l": "Спроси их!",
       "r": "Ask them!",
       "why": "«Их» — *them*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Поиграй с ним!",
        "r": "Play with him!",
        "why": "«С ним» — with *him*."
       },
       {
        "l": "Напиши мне!",
        "r": "Write to me!",
        "why": "«Мне» — to *me*."
       },
       {
        "l": "Купи для неё цветы!",
        "r": "Buy flowers for her!",
        "why": "«Для неё» — for *her*."
       },
       {
        "l": "Подожди нас!",
        "r": "Wait for us!",
        "why": "«Нас» — for *us*."
       },
       {
        "l": "Подумай о них!",
        "r": "Think about them!",
        "why": "«О них» — about *them*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши местоимение",
   "say": "В скобках — кто; впиши нужную форму.",
   "hint": "I → me, he → him, she → her, we → us, they → them. you и it не меняются.",
   "items": [
    {
     "q": "Where's Ann? I can't see ___. (she)",
     "answers": [
      "her"
     ],
     "why": "После глагола *see* — *her*: I can't see her.",
     "wrong": [
      {
       "a": [
        "she"
       ],
       "why": "*she* отвечает на вопрос «кто?» и стоит перед глаголом. После глагола или предлога нужно *her*."
      }
     ],
     "other": "she → ?",
     "retry": {
      "q": "Where are the boys? I can't find ___. (they)",
      "answers": [
       "them"
      ],
      "why": "После глагола *find* — *them*: I can't find them.",
      "wrong": [
       {
        "a": [
         "they"
        ],
        "why": "*they* отвечает на вопрос «кто?» и стоит перед глаголом. После глагола или предлога нужно *them*."
       },
       {
        "a": [
         "their"
        ],
        "why": "*their* — «чей?», ставится перед предметом (their book). А здесь «кого? кому?» — *them*."
       }
      ],
      "other": "they → ?"
     }
    },
    {
     "q": "My brother is very funny. I like playing with ___. (he)",
     "answers": [
      "him"
     ],
     "why": "После предлога *with* — *him*: with him.",
     "wrong": [
      {
       "a": [
        "he"
       ],
       "why": "*he* отвечает на вопрос «кто?» и стоит перед глаголом. После глагола или предлога нужно *him*."
      },
      {
       "a": [
        "his"
       ],
       "why": "*his* — «чей?», ставится перед предметом (his book). А здесь «кого? кому?» — *him*."
      }
     ],
     "other": "he → ?",
     "retry": {
      "q": "Grandpa is very clever. I often talk to ___. (he)",
      "answers": [
       "him"
      ],
      "why": "После предлога *to* — *him*: to him.",
      "wrong": [
       {
        "a": [
         "he"
        ],
        "why": "*he* отвечает на вопрос «кто?» и стоит перед глаголом. После глагола или предлога нужно *him*."
       },
       {
        "a": [
         "his"
        ],
        "why": "*his* — «чей?», ставится перед предметом (his book). А здесь «кого? кому?» — *him*."
       }
      ],
      "other": "he → ?"
     }
    },
    {
     "q": "Our grandma often tells ___ stories. (we)",
     "answers": [
      "us"
     ],
     "why": "После глагола *tells* — *us*: tells us stories (рассказывает нам).",
     "wrong": [
      {
       "a": [
        "we"
       ],
       "why": "*we* отвечает на вопрос «кто?» и стоит перед глаголом. После глагола или предлога нужно *us*."
      },
      {
       "a": [
        "our"
       ],
       "why": "*our* — «чей?», ставится перед предметом (our book). А здесь «кого? кому?» — *us*."
      }
     ],
     "other": "we → ?",
     "retry": {
      "q": "Mum, this present is for ___ — from Dad and me! (you)",
      "answers": [
       "you"
      ],
      "why": "*you* не меняется: for you (для тебя).",
      "wrong": [
       {
        "a": [
         "your"
        ],
        "why": "*your* — «твой», ставится перед предметом (your book). А здесь «для тебя» — *you*."
       },
       {
        "a": [
         "yours"
        ],
        "why": "*yours* — «твой» без предмета, мы его ещё не проходили. «Для тебя» — for *you*."
       }
      ],
      "other": "Вспомни: you после предлога не меняется."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Семейное фото",
   "say": "Выбери местоимение в каждой реплике с пропуском.",
   "hint": "О ком речь? Он — *him*, она — *her*, мы — *us*, они — *them*, предмет или животное — *it*.",
   "items": [
    {
     "names": [
      "Kate",
      "Sam"
     ],
     "scene": "Кейт показывает Сэму фотографию своей семьи.",
     "lines": [
      {
       "who": 1,
       "t": "Who's that tall man in the photo?"
      },
      {
       "who": 0,
       "t": "That's my uncle Peter. Look at ___ — he's so funny!",
       "opts": [
        {
         "t": "him",
         "ok": true,
         "why": "Дядя — он; после *at* — *him*."
        },
        {
         "t": "he",
         "why": "*he* отвечает на вопрос «кто?» и стоит перед глаголом. После глагола или предлога нужно *him*."
        },
        {
         "t": "his",
         "why": "*his* — «чей?», ставится перед предметом (his book). А здесь «кого? кому?» — *him*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And who are the two girls next to him?"
      },
      {
       "who": 0,
       "t": "They're my cousins. I often play with ___.",
       "opts": [
        {
         "t": "them",
         "ok": true,
         "why": "Кузины — они; после *with* — *them*."
        },
        {
         "t": "they",
         "why": "*they* отвечает на вопрос «кто?» и стоит перед глаголом. После глагола или предлога нужно *them*."
        },
        {
         "t": "their",
         "why": "*their* — «чей?», ставится перед предметом (their book). А здесь «кого? кому?» — *them*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Do they live near you?"
      },
      {
       "who": 0,
       "t": "No, they live in Leeds, but they visit ___ every summer.",
       "opts": [
        {
         "t": "us",
         "ok": true,
         "why": "Наша семья — мы; после глагола *visit* — *us*."
        },
        {
         "t": "we",
         "why": "*we* отвечает на вопрос «кто?» и стоит перед глаголом. После глагола или предлога нужно *us*."
        },
        {
         "t": "our",
         "why": "*our* — «чей?», ставится перед предметом (our book). А здесь «кого? кому?» — *us*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And who is the old lady with the dog?"
      },
      {
       "who": 0,
       "t": "That's my grandma. She loves her dog and walks ___ every day.",
       "opts": [
        {
         "t": "it",
         "ok": true,
         "why": "Собака — it; после глагола *walks* тоже *it*: walks it (выгуливает её)."
        },
        {
         "t": "its",
         "why": "*its* — «его, её» в значении «чей?» (its tail). А здесь «кого?» — *it*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Your family is great!"
      }
     ],
     "why": "После глагола или предлога: me, you, him, her, it, us, them.",
     "retry": {
      "names": [
       "Ben",
       "Lucy"
      ],
      "scene": "Бен показывает Люси фотографию со дня рождения бабушки.",
      "lines": [
       {
        "who": 1,
        "t": "Who's that woman with the red hair?"
       },
       {
        "who": 0,
        "t": "That's my aunt Jane. Everyone loves ___ — she's very kind!",
        "opts": [
         {
          "t": "her",
          "ok": true,
          "why": "Тётя — она; после глагола *loves* — *her*."
         },
         {
          "t": "she",
          "why": "*she* отвечает на вопрос «кто?» и стоит перед глаголом. После глагола или предлога нужно *her*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And who is the boy next to her?"
       },
       {
        "who": 0,
        "t": "That's my cousin Tom. I go to football with ___ on Saturdays.",
        "opts": [
         {
          "t": "him",
          "ok": true,
          "why": "Кузен — он; после *with* — *him*."
         },
         {
          "t": "he",
          "why": "*he* отвечает на вопрос «кто?» и стоит перед глаголом. После глагола или предлога нужно *him*."
         },
         {
          "t": "his",
          "why": "*his* — «чей?», ставится перед предметом (his book). А здесь «кого? кому?» — *him*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And the old man and woman?"
       },
       {
        "who": 0,
        "t": "They are my grandparents. I love ___ very much.",
        "opts": [
         {
          "t": "them",
          "ok": true,
          "why": "Бабушка и дедушка — они; после глагола *love* — *them*."
         },
         {
          "t": "they",
          "why": "*they* отвечает на вопрос «кто?» и стоит перед глаголом. После глагола или предлога нужно *them*."
         },
         {
          "t": "their",
          "why": "*their* — «чей?», ставится перед предметом (their book). А здесь «кого? кому?» — *them*."
         }
        ]
       },
       {
        "who": 1,
        "t": "What's that big thing on the table?"
       },
       {
        "who": 0,
        "t": "It's Grandma's birthday cake. Mum and I made ___!",
        "opts": [
         {
          "t": "it",
          "ok": true,
          "why": "Торт — it; после глагола *made* тоже *it*."
         },
         {
          "t": "its",
          "why": "*its* — «его, её» в значении «чей?». А здесь «что?» (сделали его) — *it*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Wow! It looks great!"
       }
      ],
      "why": "После глагола или предлога: me, you, him, her, it, us, them."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Перед глаголом (кто?) — I, he, she, we, they. После глагола или предлога — me, him, her, us, them.",
   "items": [
    {
     "task": "Нажми на все местоимения, которые стоят в неправильной форме.",
     "text": "My brother Tom is very kind. He always helps I with my homework. Our parents love he very much. On Sundays we visit our grandparents and have lunch with they.",
     "ok": [
      9,
      16,
      29
     ],
     "notes": {
      "9": "После глагола *helps* — *me*: helps me.",
      "16": "После глагола *love* — *him*: love him.",
      "29": "После предлога *with* — *them*: with them.",
      "6": "*He* стоит перед глаголом (кто? — он). Верно.",
      "21": "*we* стоит перед глаголом visit (кто? — мы). Верно."
     },
     "why": "Правильно: helps *me*; love *him*; with *them*.",
     "retry": {
      "task": "Нажми на все местоимения, которые стоят в неправильной форме.",
      "text": "My aunt Kate is a vet. Animals love she. She has got a cat, and she often plays with it. Her children are twins, and I like they very much. They sometimes call I on Sundays.",
      "ok": [
       8,
       27,
       33
      ],
      "notes": {
       "8": "После глагола *love* — *her*: love her.",
       "27": "После глагола *like* — *them*: like them.",
       "33": "После глагола *call* — *me*: call me.",
       "19": "После предлога *with* — *it*: кошка — it. Верно.",
       "9": "*She* стоит перед глаголом (кто? — она). Верно.",
       "30": "*They* стоит перед глаголом (кто? — они). Верно."
      },
      "why": "Правильно: love *her*; like *them*; call *me*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Замени местоимением",
   "say": "Перепиши предложение и замени выделенные слова местоимением.",
   "hint": "Один мужчина или мальчик — *him*, женщина или девочка — *her*, много людей — *them*, «я и кто-то» — *us*.",
   "items": [
    {
     "src": "I often visit *my grandparents*.",
     "task": "Замени my grandparents.",
     "answers": [
      "I often visit them."
     ],
     "why": "Бабушка и дедушка — они; после глагола — *them*.",
     "wrong": [
      {
       "a": [
        "I often visit they."
       ],
       "why": "*they* отвечает на вопрос «кто?» и стоит перед глаголом. После глагола или предлога нужно *them*."
      },
      {
       "a": [
        "I often visit him.",
        "I often visit her."
       ],
       "why": "Бабушка и дедушка — это двое, они. Нужно *them*."
      }
     ],
     "other": "Кто такие my grandparents — он, она или они? Поставь нужную форму после visit.",
     "retry": {
      "src": "We play football with *Tom*.",
      "task": "Замени Tom.",
      "answers": [
       "We play football with him."
      ],
      "why": "Том — он; после *with* — *him*.",
      "wrong": [
       {
        "a": [
         "We play football with he."
        ],
        "why": "*he* отвечает на вопрос «кто?» и стоит перед глаголом. После глагола или предлога нужно *him*."
       },
       {
        "a": [
         "We play football with his."
        ],
        "why": "*his* — «чей?», ставится перед предметом (his book). А здесь «кого? кому?» — *him*."
       }
      ],
      "other": "Том — он. Какая форма у he после предлога?"
     }
    },
    {
     "src": "Dad reads stories to *my sister and me*.",
     "task": "Замени my sister and me.",
     "answers": [
      "Dad reads stories to us."
     ],
     "why": "Сестра и я — мы; после *to* — *us*.",
     "wrong": [
      {
       "a": [
        "Dad reads stories to we."
       ],
       "why": "*we* отвечает на вопрос «кто?» и стоит перед глаголом. После глагола или предлога нужно *us*."
      },
      {
       "a": [
        "Dad reads stories to them."
       ],
       "why": "«Сестра и я» — это мы, а не они. Нужно *us*."
      }
     ],
     "other": "«Сестра и я» — это мы. Какая форма у we после предлога?",
     "retry": {
      "src": "Grandma makes cakes for *Ann*.",
      "task": "Замени Ann.",
      "answers": [
       "Grandma makes cakes for her."
      ],
      "why": "Энн — она; после *for* — *her*.",
      "wrong": [
       {
        "a": [
         "Grandma makes cakes for she."
        ],
        "why": "*she* отвечает на вопрос «кто?» и стоит перед глаголом. После глагола или предлога нужно *her*."
       },
       {
        "a": [
         "Grandma makes cakes for him."
        ],
        "why": "Энн — девочка, она. Нужно *her*."
       }
      ],
      "other": "Энн — она. Какая форма у she после предлога?"
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Кто? или Кого? Кому?",
   "say": "Разложи слова по двум столбикам.",
   "hint": "I, he, she, we, they — «кто?». me, him, her, us, them — «кого? кому?».",
   "items": [
    {
     "cols": [
      "*Кто?* (перед глаголом)",
      "*Кого? Кому?* (после глагола или предлога)"
     ],
     "why": "I → me, he → him, we → us, they → them.",
     "cards": [
      {
       "t": "I",
       "c": 0,
       "why": "*I* — «кто?», стоит перед глаголом."
      },
      {
       "t": "he",
       "c": 0,
       "why": "*he* — «кто?», стоит перед глаголом."
      },
      {
       "t": "they",
       "c": 0,
       "why": "*they* — «кто?», стоит перед глаголом."
      },
      {
       "t": "me",
       "c": 1,
       "why": "*me* — «кого? кому?», после глагола или предлога."
      },
      {
       "t": "him",
       "c": 1,
       "why": "*him* — «кого? кому?», после глагола или предлога."
      },
      {
       "t": "them",
       "c": 1,
       "why": "*them* — «кого? кому?», после глагола или предлога."
      }
     ],
     "retry": {
      "cols": [
       "*Кто?* (перед глаголом)",
       "*Кого? Кому?* (после глагола или предлога)"
      ],
      "why": "she → her, we → us, I → me.",
      "cards": [
       {
        "t": "she",
        "c": 0,
        "why": "*she* — «кто?», стоит перед глаголом."
       },
       {
        "t": "we",
        "c": 0,
        "why": "*we* — «кто?», стоит перед глаголом."
       },
       {
        "t": "I",
        "c": 0,
        "why": "*I* — «кто?», стоит перед глаголом."
       },
       {
        "t": "her",
        "c": 1,
        "why": "*her* — «кого? кому?», после глагола или предлога."
       },
       {
        "t": "us",
        "c": 1,
        "why": "*us* — «кого? кому?», после глагола или предлога."
       },
       {
        "t": "me",
        "c": 1,
        "why": "*me* — «кого? кому?», после глагола или предлога."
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
   "hint": "Кто делает — в начале (I, he, she…). Кого? Кому? — после глагола или предлога (me, him, her, us, them).",
   "items": [
    {
     "ru": "Мой дедушка часто рассказывает нам истории.",
     "words": [
      "my",
      "grandpa",
      "often",
      "tells",
      "us",
      "stories"
     ],
     "extra": [
      "we"
     ],
     "answer": "My grandpa often tells us stories.",
     "why": "«Нам» — *us*: tells us stories.",
     "extraWhy": {
      "we": "*we* отвечает на вопрос «кто?» и стоит перед глаголом. После глагола или предлога нужно *us*."
     },
     "retry": {
      "ru": "Моя тётя часто звонит мне.",
      "words": [
       "my",
       "aunt",
       "often",
       "calls",
       "me"
      ],
      "extra": [
       "I"
      ],
      "answer": "My aunt often calls me.",
      "why": "«Мне» — *me*: calls me.",
      "extraWhy": {
       "I": "*I* отвечает на вопрос «кто?» и стоит перед глаголом. После глагола или предлога нужно *me*."
      }
     }
    },
    {
     "ru": "Этот подарок для неё.",
     "words": [
      "this",
      "present",
      "is",
      "for",
      "her"
     ],
     "extra": [
      "she"
     ],
     "answer": "This present is for her.",
     "why": "«Для неё» — for *her*.",
     "extraWhy": {
      "she": "*she* отвечает на вопрос «кто?» и стоит перед глаголом. После глагола или предлога нужно *her*."
     },
     "retry": {
      "ru": "Я хочу пойти с ними.",
      "words": [
       "i",
       "want",
       "to",
       "go",
       "with",
       "them"
      ],
      "extra": [
       "they"
      ],
      "answer": "I want to go with them.",
      "why": "«С ними» — with *them*.",
      "extraWhy": {
       "they": "*they* отвечает на вопрос «кто?» и стоит перед глаголом. После глагола или предлога нужно *them*."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Найди местоимение и посмотри: оно стоит перед глаголом или после глагола / предлога?",
   "items": [
    {
     "q": "Правильно ли стоит местоимение?",
     "labels": [
      "Правильно",
      "Неправильно"
     ],
     "why": "Перед глаголом (кто?) — I, he, she, we, they. После глагола или предлога — me, him, her, us, them.",
     "rows": [
      {
       "s": "Look at him!",
       "ok": true,
       "why": "Здесь всё верно: после *at* — *him*.",
       "brief": "at him."
      },
      {
       "s": "My cousins often visit we.",
       "ok": false,
       "why": "После глагола *visit* — *us*: My cousins often visit *us*.",
       "brief": "visit us."
      },
      {
       "s": "Can you help me, Dad?",
       "ok": true,
       "why": "Здесь всё верно: после *help* — *me*.",
       "brief": "help me."
      },
      {
       "s": "I often talk to she.",
       "ok": false,
       "why": "После предлога *to* — *her*: I often talk to *her*.",
       "brief": "to her."
      },
      {
       "s": "Him is my uncle.",
       "ok": false,
       "why": "Перед глаголом (кто?) — *he*: *He* is my uncle.",
       "brief": "Кто? — he."
      },
      {
       "s": "Our grandparents love us.",
       "ok": true,
       "why": "Здесь всё верно: после *love* — *us*.",
       "brief": "love us."
      }
     ],
     "retry": {
      "q": "Правильно ли стоит местоимение?",
      "labels": [
       "Правильно",
       "Неправильно"
      ],
      "why": "Перед глаголом (кто?) — I, he, she, we, they. После глагола или предлога — me, him, her, us, them.",
      "rows": [
       {
        "s": "Come with us!",
        "ok": true,
        "why": "Здесь всё верно: после *with* — *us*.",
        "brief": "with us."
       },
       {
        "s": "I like they very much.",
        "ok": false,
        "why": "После глагола *like* — *them*: I like *them* very much.",
        "brief": "like them."
       },
       {
        "s": "Her is my sister.",
        "ok": false,
        "why": "Перед глаголом (кто?) — *she*: *She* is my sister.",
        "brief": "Кто? — she."
       },
       {
        "s": "This book is about him.",
        "ok": true,
        "why": "Здесь всё верно: после *about* — *him*.",
        "brief": "about him."
       },
       {
        "s": "Please call I tomorrow.",
        "ok": false,
        "why": "После глагола *call* — *me*: Please call *me* tomorrow.",
        "brief": "call me."
       },
       {
        "s": "Grandma loves her.",
        "ok": true,
        "why": "Здесь всё верно: после *loves* — *her*.",
        "brief": "loves her."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди и исправь ошибку",
   "hint": "Ищи местоимение после глагола или предлога: у него должна быть форма «кого? кому?».",
   "items": [
    {
     "s": "My cousins are great. I like they a lot.",
     "bad": 6,
     "fix": [
      "them"
     ],
     "opts": [
      "them",
      "their",
      "it"
     ],
     "why": "После глагола *like* — *them*.",
     "wrong": [
      {
       "a": [
        "their"
       ],
       "why": "*their* — «чей?», ставится перед предметом (their book). А здесь «кого? кому?» — *them*."
      },
      {
       "a": [
        "it"
       ],
       "why": "*it* — о предмете или животном. Кузены — люди, их много: *them*."
      }
     ],
     "pick": {
      "4": "*I* — верно: стоит перед глаголом (кто? — я).",
      "5": "*like* — верно. Ошибка в слове после него."
     },
     "retry": {
      "s": "Our neighbours are nice. We often help they.",
      "bad": 7,
      "fix": [
       "them"
      ],
      "opts": [
       "them",
       "their",
       "it"
      ],
      "why": "После глагола *help* — *them*.",
      "wrong": [
       {
        "a": [
         "their"
        ],
        "why": "*their* — «чей?», ставится перед предметом (their book). А здесь «кого? кому?» — *them*."
       },
       {
        "a": [
         "it"
        ],
        "why": "*it* — о предмете или животном. Соседи — люди, их много: *them*."
       }
      ],
      "pick": {
       "4": "*We* — верно: стоит перед глаголом (кто? — мы).",
       "6": "*help* — верно. Ошибка в слове после него."
      }
     }
    },
    {
     "s": "Can you come to the park with I?",
     "bad": 7,
     "fix": [
      "me"
     ],
     "opts": [
      "me",
      "my",
      "we"
     ],
     "why": "После предлога *with* — *me*.",
     "wrong": [
      {
       "a": [
        "my"
       ],
       "why": "*my* — «чей?», ставится перед предметом (my book). А здесь «кого? кому?» — *me*."
      },
      {
       "a": [
        "we"
       ],
       "why": "*we* — «кто? мы», стоит перед глаголом. После *with* о себе — *me*."
      }
     ],
     "pick": {
      "1": "*you* — верно: стоит перед глаголом (кто? — ты).",
      "6": "*with* — верно. Ошибка в слове после него."
     },
     "retry": {
      "s": "Please give the ball to he.",
      "bad": 5,
      "fix": [
       "him"
      ],
      "opts": [
       "him",
       "his",
       "it"
      ],
      "why": "После предлога *to* — *him*.",
      "wrong": [
       {
        "a": [
         "his"
        ],
        "why": "*his* — «чей?», ставится перед предметом (his book). А здесь «кого? кому?» — *him*."
       },
       {
        "a": [
         "it"
        ],
        "why": "*it* — о предмете или животном. Мяч отдаём человеку — ему: *him*."
       }
      ],
      "pick": {
       "3": "*ball* — верно. Ошибка в местоимении.",
       "4": "*to* — верно. Ошибка в слове после него."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "me, him, her, us, them — «кого? кому?». I, he, she, we, they — «кто?».",
   "items": [
    {
     "q": "Три слова отвечают на вопрос «кого? кому?». Какое лишнее?",
     "cards": [
      {
       "t": "me",
       "why": "*me* — «кого? кому?». Подходит."
      },
      {
       "t": "him",
       "why": "*him* — «кого? кому?». Подходит."
      },
      {
       "t": "they",
       "ok": true,
       "why": "*they* — «кто?», стоит перед глаголом. «Кого? кому?» — them."
      },
      {
       "t": "us",
       "why": "*us* — «кого? кому?». Подходит."
      }
     ],
     "why": "me, him, us — «кого? кому?»; they — «кто?».",
     "retry": {
      "q": "Три слова отвечают на вопрос «кого? кому?». Какое лишнее?",
      "cards": [
       {
        "t": "them",
        "why": "*them* — «кого? кому?». Подходит."
       },
       {
        "t": "we",
        "ok": true,
        "why": "*we* — «кто?», стоит перед глаголом. «Кого? кому?» — us."
       },
       {
        "t": "her",
        "why": "*her* — «кого? кому?». Подходит."
       },
       {
        "t": "me",
        "why": "*me* — «кого? кому?». Подходит."
       }
      ],
      "why": "them, her, me — «кого? кому?»; we — «кто?»."
     }
    }
   ]
  }
 ]
};
