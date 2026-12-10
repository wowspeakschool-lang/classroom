/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-prepositions-next-to",
 "grade": 3,
 "group": "7-9",
 "module": "Module 6 · Home, sweet home!",
 "topic": "Prepositions of place",
 "title": "next to, in front of, behind",
 "video": "7+/Prepositions of place extended+objects.mp4",
 "memo": {
  "rule": "Где стоит предмет: *рядом*, *перед* или *за*? Эти слова ставим перед предметом.",
  "table": {
   "head": [
    "Слово",
    "Значит",
    "Пример"
   ],
   "rows": [
    [
     "{b:next} {o:to}",
     "*рядом с*",
     "{b:next} {o:to} the sofa\nрядом с диваном"
    ],
    [
     "{b:in front} {o:of}",
     "*перед*",
     "{b:in front} {o:of} the TV\nперед телевизором"
    ],
    [
     "{b:behind}",
     "*за*, позади",
     "{b:behind} the door\nза дверью"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "The lamp is next the bed.",
    "good": "The lamp is next to the bed.",
    "why": "Без *to* нельзя: next *to*."
   },
   {
    "bad": "The cat is in front the TV.",
    "good": "The cat is in front of the TV.",
    "why": "Без *of* нельзя: in front *of*."
   },
   {
    "bad": "The dog is behind of the door.",
    "good": "The dog is behind the door.",
    "why": "После *behind* ничего не нужно."
   }
  ],
  "remember": "{b:next} {o:to} и {b:in front} {o:of} — с «хвостиком». {b:behind} — без хвостика!",
  "examples": [
   {
    "en": "The lamp is next to the bed.",
    "ru": "Лампа рядом с кроватью."
   },
   {
    "en": "The cat is in front of the TV.",
    "ru": "Кошка перед телевизором."
   },
   {
    "en": "Chuckles is behind the sofa.",
    "ru": "Чаклз за диваном."
   },
   {
    "en": "Where's Lulu? — She's behind the tree.",
    "ru": "Где Лулу? — Она за деревом."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Соедини пары",
   "say": "Найди перевод для каждой фразы.",
   "hint": "Рядом с — *next to*, перед — *in front of*, за — *behind*.",
   "items": [
    {
     "pairs": [
      {
       "l": "next to the sofa",
       "r": "рядом с диваном",
       "why": "*next to* — рядом с."
      },
      {
       "l": "in front of the sofa",
       "r": "перед диваном",
       "why": "*in front of* — перед."
      },
      {
       "l": "behind the sofa",
       "r": "за диваном",
       "why": "*behind* — за, позади."
      },
      {
       "l": "next to the window",
       "r": "рядом с окном",
       "why": "*next to* — рядом с."
      },
      {
       "l": "in front of the TV",
       "r": "перед телевизором",
       "why": "*in front of* — перед."
      },
      {
       "l": "behind the door",
       "r": "за дверью",
       "why": "*behind* — за, позади."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "next to the bed",
        "r": "рядом с кроватью",
        "why": "*next to* — рядом с."
       },
       {
        "l": "in front of the bed",
        "r": "перед кроватью",
        "why": "*in front of* — перед."
       },
       {
        "l": "behind the bed",
        "r": "за кроватью",
        "why": "*behind* — за, позади."
       },
       {
        "l": "next to the lamp",
        "r": "рядом с лампой",
        "why": "*next to* — рядом с."
       },
       {
        "l": "in front of the house",
        "r": "перед домом",
        "why": "*in front of* — перед."
       },
       {
        "l": "behind the tree",
        "r": "за деревом",
        "why": "*behind* — за, позади."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Прятки",
   "say": "Прочитай, кто где спрятался, и выбери слово.",
   "hint": "Рядом с — *next to*, перед — *in front of*, за — *behind*.",
   "items": [
    {
     "names": [
      "Lulu",
      "Larry"
     ],
     "scene": "Лулу и Ларри ищут Чаклза в гостиной. Чаклз спрятался за креслом. Его мяч лежит перед диваном, а банан — рядом с лампой.",
     "lines": [
      {
       "who": 0,
       "t": "Chuckles! Where are you?"
      },
      {
       "who": 1,
       "t": "Look! He's ___ the armchair!",
       "opts": [
        {
         "t": "behind",
         "ok": true,
         "why": "Чаклз спрятался *за* креслом — *behind* the armchair."
        },
        {
         "t": "next to",
         "why": "*next to* — рядом с. А Чаклз спрятался *за* креслом — behind."
        }
       ]
      },
      {
       "who": 0,
       "t": "Ha-ha! And where is his ball?"
      },
      {
       "who": 1,
       "t": "It's ___ the sofa.",
       "opts": [
        {
         "t": "in front of",
         "ok": true,
         "why": "Мяч лежит *перед* диваном — *in front of* the sofa."
        },
        {
         "t": "behind",
         "why": "*behind* — за. А мяч лежит *перед* диваном — in front of."
        }
       ]
      },
      {
       "who": 0,
       "t": "And his banana?"
      },
      {
       "who": 1,
       "t": "It's ___ the lamp.",
       "opts": [
        {
         "t": "next to",
         "ok": true,
         "why": "Банан лежит *рядом с* лампой — *next to* the lamp."
        },
        {
         "t": "in front of",
         "why": "*in front of* — перед. А банан *рядом с* лампой — next to."
        }
       ]
      }
     ],
     "why": "Рядом с — *next to*, перед — *in front of*, за — *behind*.",
     "retry": {
      "names": [
       "Nanny Shine",
       "Lulu"
      ],
      "scene": "Нэнни Шайн ищет Лулу в саду. Лулу стоит за деревом. Её велосипед стоит перед домом, а кошка сидит рядом с дверью.",
      "lines": [
       {
        "who": 0,
        "t": "Lulu! Where are you?"
       },
       {
        "who": 1,
        "t": "I'm ___ the tree!",
        "opts": [
         {
          "t": "behind",
          "ok": true,
          "why": "Лулу стоит *за* деревом — *behind* the tree."
         },
         {
          "t": "in front of",
          "why": "*in front of* — перед. А Лулу *за* деревом — behind."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh, there you are! Where's your bike?"
       },
       {
        "who": 1,
        "t": "It's ___ the house.",
        "opts": [
         {
          "t": "in front of",
          "ok": true,
          "why": "Велосипед стоит *перед* домом — *in front of* the house."
         },
         {
          "t": "next to",
          "why": "*next to* — рядом с. А велосипед стоит *перед* домом — in front of."
         }
        ]
       },
       {
        "who": 0,
        "t": "And where's the cat?"
       },
       {
        "who": 1,
        "t": "She's ___ the door.",
        "opts": [
         {
          "t": "next to",
          "ok": true,
          "why": "Кошка сидит *рядом с* дверью — *next to* the door."
         },
         {
          "t": "behind",
          "why": "*behind* — за. А кошка *рядом с* дверью — next to."
         }
        ]
       }
      ],
      "why": "Рядом с — *next to*, перед — *in front of*, за — *behind*."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Всё ли на месте?",
   "say": "Посмотри на маленькие слова-«хвостики».",
   "hint": "У *next* и *in front* есть «хвостик» (*to*, *of*). У *behind* хвостика нет.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "The dog is next to the sofa.",
       "ok": true,
       "why": "next *to* — с хвостиком *to*. Всё верно.",
       "brief": "Есть хвостик: next *to*."
      },
      {
       "s": "The cat is in front the TV.",
       "ok": false,
       "why": "Пропало *of*. Правильно: The cat is in front *of* the TV.",
       "brief": "Ошибка: нужно in front *of*."
      },
      {
       "s": "Chuckles is behind the door.",
       "ok": true,
       "why": "После *behind* ничего не нужно. Всё верно.",
       "brief": "После *behind* хвостика нет — верно."
      },
      {
       "s": "The lamp is next the bed.",
       "ok": false,
       "why": "Пропало *to*. Правильно: The lamp is next *to* the bed.",
       "brief": "Ошибка: нужно next *to*."
      },
      {
       "s": "The ball is in front of the armchair.",
       "ok": true,
       "why": "in front *of* — с хвостиком *of*. Всё верно.",
       "brief": "Есть хвостик: in front *of*."
      }
     ],
     "why": "*next to*, *in front of* — с хвостиком. *behind* — без хвостика.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Lulu is behind the tree.",
        "ok": true,
        "why": "После *behind* ничего не нужно. Всё верно.",
        "brief": "После *behind* хвостика нет — верно."
       },
       {
        "s": "The bike is next the house.",
        "ok": false,
        "why": "Пропало *to*. Правильно: The bike is next *to* the house.",
        "brief": "Ошибка: нужно next *to*."
       },
       {
        "s": "The table is in front of the sofa.",
        "ok": true,
        "why": "in front *of* — с хвостиком *of*. Всё верно.",
        "brief": "Есть хвостик: in front *of*."
       },
       {
        "s": "The cat is in front the window.",
        "ok": false,
        "why": "Пропало *of*. Правильно: The cat is in front *of* the window.",
        "brief": "Ошибка: нужно in front *of*."
       },
       {
        "s": "Larry is next to Lulu.",
        "ok": true,
        "why": "next *to* — с хвостиком *to*. Всё верно.",
        "brief": "Есть хвостик: next *to*."
       }
      ],
      "why": "*next to*, *in front of* — с хвостиком. *behind* — без хвостика."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Сначала кто или что, потом *is*, потом место. Не забудь, у какого слова есть «хвостик».",
   "items": [
    {
     "ru": "Мяч за креслом.",
     "words": [
      "the",
      "ball",
      "is",
      "behind",
      "the",
      "armchair"
     ],
     "extra": [
      "of"
     ],
     "answer": "The ball is behind the armchair.",
     "why": "«за» — *behind*, и после него сразу предмет: behind the armchair.",
     "extraWhy": {
      "of": "После *behind* ничего не нужно: behind the armchair. *of* бывает в in front *of*."
     },
     "wrong": [
      {
       "a": "is the ball behind the armchair",
       "why": "Когда *is* стоит первым, получается вопрос. А нам надо рассказать: The ball *is* behind the armchair."
      }
     ],
     "retry": {
      "ru": "Собака за дверью.",
      "words": [
       "the",
       "dog",
       "is",
       "behind",
       "the",
       "door"
      ],
      "extra": [
       "of"
      ],
      "answer": "The dog is behind the door.",
      "why": "«за» — *behind*, и после него сразу предмет: behind the door.",
      "extraWhy": {
       "of": "После *behind* ничего не нужно: behind the door. *of* бывает в in front *of*."
      },
      "wrong": [
       {
        "a": "is the dog behind the door",
        "why": "Когда *is* стоит первым, получается вопрос. А нам надо рассказать: The dog *is* behind the door."
       }
      ]
     }
    },
    {
     "ru": "Кошка перед телевизором.",
     "words": [
      "the",
      "cat",
      "is",
      "in",
      "front",
      "of",
      "the",
      "TV"
     ],
     "extra": [
      "to"
     ],
     "answer": "The cat is in front of the TV.",
     "why": "«перед» — *in front of*: in front of the TV.",
     "extraWhy": {
      "to": "*to* — хвостик у next *to* (рядом с). А «перед» — in front *of*."
     },
     "wrong": [
      {
       "a": "the TV is in front of the cat",
       "why": "Так получилось «Телевизор перед кошкой». А в задании — про кошку: The cat is in front of the TV."
      }
     ],
     "retry": {
      "ru": "Лампа рядом с кроватью.",
      "words": [
       "the",
       "lamp",
       "is",
       "next",
       "to",
       "the",
       "bed"
      ],
      "extra": [
       "of"
      ],
      "answer": "The lamp is next to the bed.",
      "why": "«рядом с» — *next to*: next to the bed.",
      "extraWhy": {
       "of": "*of* — хвостик у in front *of* (перед). А «рядом с» — next *to*."
      },
      "wrong": [
       {
        "a": "the bed is next to the lamp",
        "why": "Так получилось «Кровать рядом с лампой». А в задании — про лампу: The lamp is next to the bed."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три карточки подходят, одна — нет.",
   "hint": "Рядом с — *next to*, перед — *in front of*, за — *behind*.",
   "items": [
    {
     "q": "Три фразы — про «за». Какая лишняя?",
     "cards": [
      {
       "t": "behind the sofa",
       "why": "*behind* the sofa — за диваном."
      },
      {
       "t": "behind the tree",
       "why": "*behind* the tree — за деревом."
      },
      {
       "t": "behind the door",
       "why": "*behind* the door — за дверью."
      },
      {
       "t": "in front of the house",
       "ok": true,
       "why": "*in front of* — это «перед»: перед домом. А остальные — «за» (behind)."
      }
     ],
     "why": "«за» — *behind*. А *in front of* — «перед».",
     "retry": {
      "q": "Три фразы — про «рядом с». Какая лишняя?",
      "cards": [
       {
        "t": "next to the bed",
        "why": "*next to* the bed — рядом с кроватью."
       },
       {
        "t": "next to the window",
        "why": "*next to* the window — рядом с окном."
       },
       {
        "t": "next to the TV",
        "why": "*next to* the TV — рядом с телевизором."
       },
       {
        "t": "behind the wardrobe",
        "ok": true,
        "why": "*behind* — это «за»: за шкафом. А остальные — «рядом с» (next to)."
       }
      ],
      "why": "«рядом с» — *next to*. А *behind* — «за»."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Лишние хвостики",
   "say": "Лулу рассказывает, кто где в доме.",
   "hint": "Хвостик *of* нужен только в *in front of*. У *behind* хвостика нет.",
   "items": [
    {
     "task": "Нажми на все лишние слова.",
     "text": "Chuckles is behind of the sofa. Larry is in front of the TV. The cat is next to the window. The ball is behind of the door.",
     "ok": [
      3,
      24
     ],
     "notes": {
      "3": "После *behind* ничего не нужно: Chuckles is behind the sofa.",
      "10": "Здесь *of* нужен: in front *of* — перед.",
      "17": "Здесь *to* нужен: next *to* — рядом с.",
      "24": "После *behind* ничего не нужно: The ball is behind the door."
     },
     "why": "*in front of* и *next to* — с хвостиком. После *behind* хвостика нет.",
     "retry": {
      "task": "Нажми на все лишние слова.",
      "text": "Lulu is behind of the tree. The bike is in front of the house. The dog is next to the door. The cat is behind of the armchair.",
      "ok": [
       3,
       25
      ],
      "notes": {
       "3": "После *behind* ничего не нужно: Lulu is behind the tree.",
       "11": "Здесь *of* нужен: in front *of* — перед.",
       "18": "Здесь *to* нужен: next *to* — рядом с.",
       "25": "После *behind* ничего не нужно: The cat is behind the armchair."
      },
      "why": "*in front of* и *next to* — с хвостиком. После *behind* хвостика нет."
     }
    }
   ]
  }
 ]
};
