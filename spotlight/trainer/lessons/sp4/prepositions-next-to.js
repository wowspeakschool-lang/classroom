/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-prepositions-next-to",
 "grade": 4,
 "group": "7-9",
 "module": "Module 1 · Family and friends",
 "topic": "Prepositions of place",
 "title": "next to, in front of, behind",
 "video": "7+/Prepositions of place extended+objects.mp4",
 "memo": {
  "rule": "Где кто стоит: *рядом*, *перед* или *за*? Такое слово ставим сразу перед местом: {b:behind} the tree — за деревом.",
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
     "Lulu is {b:next} {o:to} Mum.\nЛулу рядом с мамой."
    ],
    [
     "{b:in front} {o:of}",
     "*перед*",
     "{b:in front} {o:of} the house\nперед домом"
    ],
    [
     "{b:behind}",
     "*за*, позади",
     "{b:behind} the tree\nза деревом"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Lulu is next Mum.",
    "good": "Lulu is next to Mum.",
    "why": "Без *to* нельзя: next *to*."
   },
   {
    "bad": "The car is in front the house.",
    "good": "The car is in front of the house.",
    "why": "Без *of* нельзя: in front *of*."
   },
   {
    "bad": "The dog is behind of the tree.",
    "good": "The dog is behind the tree.",
    "why": "После *behind* хвостик *of* не нужен."
   }
  ],
  "remember": "{b:next} {o:to} и {b:in front} {o:of} — с «хвостиком». {b:behind} — без хвостика!",
  "examples": [
   {
    "en": "Lulu is next to Mum.",
    "ru": "Лулу рядом с мамой."
   },
   {
    "en": "The car is in front of the house.",
    "ru": "Машина перед домом."
   },
   {
    "en": "Chuckles is behind the tree.",
    "ru": "Чаклз за деревом."
   },
   {
    "en": "Where's Larry? — He's behind Dad.",
    "ru": "Где Ларри? — Он за папой."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Рядом, перед или за?",
   "say": "Как это сказать по-английски? Разложи карточки по столбикам.",
   "hint": "рядом с — *next to*, перед — *in front of*, за — *behind*.",
   "items": [
    {
     "cols": [
      "*next to*",
      "*in front of*",
      "*behind*"
     ],
     "why": "«рядом с» — *next to*, «перед» — *in front of*, «за» — *behind*.",
     "cards": [
      {
       "t": "рядом с мамой",
       "c": 0,
       "why": "«рядом с» — *next to*: next to Mum."
      },
      {
       "t": "рядом с окном",
       "c": 0,
       "why": "«рядом с» — *next to*: next to the window."
      },
      {
       "t": "перед домом",
       "c": 1,
       "why": "«перед» — *in front of*: in front of the house."
      },
      {
       "t": "перед школой",
       "c": 1,
       "why": "«перед» — *in front of*: in front of the school."
      },
      {
       "t": "за деревом",
       "c": 2,
       "why": "«за» — *behind*: behind the tree."
      },
      {
       "t": "за дедушкой",
       "c": 2,
       "why": "«за» — *behind*: behind Grandpa."
      }
     ],
     "retry": {
      "cols": [
       "*next to*",
       "*in front of*",
       "*behind*"
      ],
      "why": "«рядом с» — *next to*, «перед» — *in front of*, «за» — *behind*.",
      "cards": [
       {
        "t": "рядом с дедушкой",
        "c": 0,
        "why": "«рядом с» — *next to*: next to Grandpa."
       },
       {
        "t": "рядом с кроватью",
        "c": 0,
        "why": "«рядом с» — *next to*: next to the bed."
       },
       {
        "t": "перед папой",
        "c": 1,
        "why": "«перед» — *in front of*: in front of Dad."
       },
       {
        "t": "перед дверью",
        "c": 1,
        "why": "«перед» — *in front of*: in front of the door."
       },
       {
        "t": "за домом",
        "c": 2,
        "why": "«за» — *behind*: behind the house."
       },
       {
        "t": "за диваном",
        "c": 2,
        "why": "«за» — *behind*: behind the sofa."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Семейное фото",
   "say": "Прочитай подсказки в репликах и выбери слово.",
   "hint": "Держишь за руку — стоишь *рядом*. Кого хорошо видно — тот *впереди*. Кого почти не видно — тот *сзади*.",
   "items": [
    {
     "names": [
      "Grandma",
      "Larry"
     ],
     "scene": "Ларри показывает бабушке новое семейное фото.",
     "lines": [
      {
       "who": 0,
       "t": "What a nice photo! Where are you, Larry?"
      },
      {
       "who": 1,
       "t": "I'm ___ Dad. Look, I'm holding his hand.",
       "opts": [
        {
         "t": "next to",
         "ok": true,
         "why": "Ларри держит папу за руку — значит, стоит рядом: *next to* Dad."
        },
        {
         "t": "next",
         "why": "Без хвостика *to* нельзя: next *to* Dad."
        },
        {
         "t": "behind",
         "why": "*behind* — за папой. Но из-за спины за руку не возьмёшь. Ларри держит папу за руку — он рядом: *next to*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And where's Lulu? I can only see her hat!"
      },
      {
       "who": 1,
       "t": "She's ___ Grandpa. He's very tall!",
       "opts": [
        {
         "t": "behind",
         "ok": true,
         "why": "Дедушка высокий, Лулу стоит за ним, поэтому видна только шляпа: *behind* Grandpa."
        },
        {
         "t": "in front of",
         "why": "Если бы Лулу стояла *перед* дедушкой, её было бы хорошо видно. А видна только шляпа — она *за* ним: *behind*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And Chuckles? Oh, I can see him!"
      },
      {
       "who": 1,
       "t": "Yes, he's ___ us. He's small, so he's at the front.",
       "opts": [
        {
         "t": "in front of",
         "ok": true,
         "why": "Чаклз маленький, он стоит впереди, и его хорошо видно: *in front of* us."
        },
        {
         "t": "behind",
         "why": "Если бы маленький Чаклз стоял *за* всеми, его бы не было видно. А бабушка его видит — он *перед* всеми: *in front of*."
        },
        {
         "t": "in front",
         "why": "Без хвостика *of* нельзя: in front *of* us."
        }
       ]
      }
     ],
     "why": "рядом с — *next to*, перед — *in front of*, за — *behind*.",
     "retry": {
      "names": [
       "Mum",
       "Lulu"
      ],
      "scene": "Лулу показывает маме фото с дедушкиного дня рождения.",
      "lines": [
       {
        "who": 0,
        "t": "What a nice photo! Where are you, Lulu?"
       },
       {
        "who": 1,
        "t": "I'm ___ Grandma. Look, I'm holding her hand.",
        "opts": [
         {
          "t": "next to",
          "ok": true,
          "why": "Лулу держит бабушку за руку — значит, стоит рядом: *next to* Grandma."
         },
         {
          "t": "next",
          "why": "Без хвостика *to* нельзя: next *to* Grandma."
         },
         {
          "t": "behind",
          "why": "*behind* — за бабушкой. Но из-за спины за руку не возьмёшь. Лулу держит бабушку за руку — она рядом: *next to*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And where's Larry? I can only see his ears!"
       },
       {
        "who": 1,
        "t": "He's ___ Dad. Dad is very tall!",
        "opts": [
         {
          "t": "behind",
          "ok": true,
          "why": "Папа высокий, Ларри стоит за ним, поэтому видны только уши: *behind* Dad."
         },
         {
          "t": "in front of",
          "why": "Если бы Ларри стоял *перед* папой, его было бы хорошо видно. А видны только уши — он *за* папой: *behind*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And our cat? Oh, I can see her!"
       },
       {
        "who": 1,
        "t": "Yes, she's ___ us. She's small, so she's at the front.",
        "opts": [
         {
          "t": "in front of",
          "ok": true,
          "why": "Кошка маленькая, она впереди, и её хорошо видно: *in front of* us."
         },
         {
          "t": "behind",
          "why": "Если бы маленькая кошка была *за* всеми, её бы не было видно. А мама её видит — она *перед* всеми: *in front of*."
         },
         {
          "t": "in front",
          "why": "Без хвостика *of* нельзя: in front *of* us."
         }
        ]
       }
      ],
      "why": "рядом с — *next to*, перед — *in front of*, за — *behind*."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "В предложении потерялся хвостик. Найди слово и исправь его.",
   "hint": "Проверь хвостики: *next* … *to*, *in front* … *of*.",
   "items": [
    {
     "s": "Lulu is next Mum.",
     "bad": 2,
     "fix": [
      "next to"
     ],
     "opts": [
      "next to",
      "next of"
     ],
     "why": "Без *to* нельзя: next *to* Mum.",
     "wrong": [
      {
       "a": [
        "next of"
       ],
       "why": "У *next* хвостик *to*, а не *of*: next to."
      }
     ],
     "pick": {
      "0": "Лулу — с именем всё в порядке.",
      "1": "*is* стоит на месте: Lulu *is* …",
      "3": "Mum — тут всё верно."
     },
     "retry": {
      "s": "The cat is in front the door.",
      "bad": 4,
      "fix": [
       "front of"
      ],
      "opts": [
       "front of",
       "front to"
      ],
      "why": "Без *of* нельзя: in front *of* the door.",
      "wrong": [
       {
        "a": [
         "front to"
        ],
        "why": "У *in front* хвостик *of*, а не *to*: in front of."
       }
      ],
      "pick": {
       "3": "*in* — часть *in front of*, оно на месте. Пропал хвостик после *front*."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Хвостики",
   "say": "Ларри рассказывает про семейное фото.",
   "hint": "*next to* и *in front of* — с хвостиком. *behind* — без хвостика.",
   "items": [
    {
     "task": "Нажми на слово, у которого потерялся хвостик, и на лишний хвостик.",
     "text": "This is my family. Dad is next Mum. I am in front of Dad. Grandpa is behind of Grandma.",
     "ok": [
      6,
      17
     ],
     "notes": {
      "6": "Без *to* нельзя: Dad is next *to* Mum.",
      "12": "in front *of* — здесь хвостик на месте.",
      "16": "*behind* стоит верно. Ошибка — лишнее *of* после него.",
      "17": "После *behind* хвостик не нужен: Grandpa is behind Grandma."
     },
     "why": "next *to* Mum, in front *of* Dad — с хвостиком. behind Grandma — без хвостика.",
     "retry": {
      "task": "Нажми на слово, у которого потерялся хвостик, и на лишний хвостик.",
      "text": "Look at our house. The car is in front the house. Lulu is next to the car. The dog is behind of the house.",
      "ok": [
       8,
       21
      ],
      "notes": {
       "7": "*in* — часть *in front of*, само по себе верно. А пропущен хвостик *of* после *front*.",
       "8": "Без *of* нельзя: The car is in front *of* the house.",
       "14": "next *to* — здесь хвостик на месте.",
       "20": "*behind* стоит верно. Ошибка — лишнее *of* после него.",
       "21": "После *behind* хвостик не нужен: The dog is behind the house."
      },
      "why": "in front *of* the house, next *to* the car — с хвостиком. behind the house — без хвостика."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Сначала кто или что, потом *is*, потом *next to* / *in front of* / *behind* и место (the tree, Mum).",
   "items": [
    {
     "ru": "Ларри рядом с дедушкой.",
     "words": [
      "Larry",
      "is",
      "next",
      "to",
      "Grandpa"
     ],
     "extra": [
      "of"
     ],
     "answer": "Larry is next to Grandpa.",
     "why": "«рядом с» — *next to*: next to Grandpa.",
     "extraWhy": {
      "of": "У *next* хвостик *to*, а не *of*: next to Grandpa."
     },
     "retry": {
      "ru": "Кошка перед диваном.",
      "words": [
       "The",
       "cat",
       "is",
       "in",
       "front",
       "of",
       "the",
       "sofa"
      ],
      "extra": [
       "to"
      ],
      "answer": "The cat is in front of the sofa.",
      "why": "«перед» — *in front of*: in front of the sofa.",
      "extraWhy": {
       "to": "У *in front* хвостик *of*, а не *to*: in front of the sofa."
      }
     }
    },
    {
     "ru": "Мяч за деревом.",
     "words": [
      "The",
      "ball",
      "is",
      "behind",
      "the",
      "tree"
     ],
     "extra": [
      "of"
     ],
     "answer": "The ball is behind the tree.",
     "why": "«за» — *behind*: behind the tree.",
     "extraWhy": {
      "of": "После *behind* хвостик не нужен: behind the tree."
     },
     "retry": {
      "ru": "Лулу за мамой.",
      "words": [
       "Lulu",
       "is",
       "behind",
       "Mum"
      ],
      "extra": [
       "of"
      ],
      "answer": "Lulu is behind Mum.",
      "why": "«за» — *behind*: behind Mum.",
      "extraWhy": {
       "of": "После *behind* хвостик не нужен: behind Mum."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Всё ли на месте?",
   "say": "Посмотри на маленькие слова-«хвостики».",
   "hint": "*next to* и *in front of* — с хвостиком. *behind* — без хвостика.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "Lulu is next to Grandma.",
       "ok": true,
       "why": "next *to* — хвостик на месте. Всё верно.",
       "brief": "next *to* — верно."
      },
      {
       "s": "The dog is in front the house.",
       "ok": false,
       "why": "Нужен хвостик *of*: The dog is in front *of* the house.",
       "brief": "Ошибка: нет *of*."
      },
      {
       "s": "Dad is behind Larry.",
       "ok": true,
       "why": "После *behind* хвостик не нужен. Всё верно.",
       "brief": "behind — верно."
      },
      {
       "s": "Mum is next Dad.",
       "ok": false,
       "why": "Нужен хвостик *to*: Mum is next *to* Dad.",
       "brief": "Ошибка: нет *to*."
      },
      {
       "s": "Chuckles is behind of the sofa.",
       "ok": false,
       "why": "После *behind* хвостик не нужен: Chuckles is behind the sofa.",
       "brief": "Ошибка: лишнее *of*."
      }
     ],
     "why": "*next to* и *in front of* — с хвостиком, *behind* — без хвостика.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "The car is in front of the house.",
        "ok": true,
        "why": "in front *of* — хвостик на месте. Всё верно.",
        "brief": "in front *of* — верно."
       },
       {
        "s": "Larry is behind of Mum.",
        "ok": false,
        "why": "После *behind* хвостик не нужен: Larry is behind Mum.",
        "brief": "Ошибка: лишнее *of*."
       },
       {
        "s": "Grandpa is next to the window.",
        "ok": true,
        "why": "next *to* — хвостик на месте. Всё верно.",
        "brief": "next *to* — верно."
       },
       {
        "s": "The cat is next the bed.",
        "ok": false,
        "why": "Нужен хвостик *to*: The cat is next *to* the bed.",
        "brief": "Ошибка: нет *to*."
       },
       {
        "s": "The ball is in front the TV.",
        "ok": false,
        "why": "Нужен хвостик *of*: The ball is in front *of* the TV.",
        "brief": "Ошибка: нет *of*."
       }
      ],
      "why": "*next to* и *in front of* — с хвостиком, *behind* — без хвостика."
     }
    }
   ]
  }
 ]
};
