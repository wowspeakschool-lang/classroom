/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-must-mustnt",
 "grade": 4,
 "group": "7-9",
 "module": "Module 4 · At the zoo!",
 "topic": "must/mustn't",
 "title": "must / must not",
 "video": "7+/Must, mustn't+school rules.mp4",
 "memo": {
  "rule": "*must* — «*надо*, *обязательно*», так велит правило. *must not* — «*нельзя*».",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "{g:Надо}",
     "{g:must}\n+ действие",
     "You {g:must} put your rubbish in the bin.\nМусор надо бросать в урну."
    ],
    [
     "{r:Нельзя}",
     "{r:must not}\n+ действие\nкоротко: {r:mustn't}",
     "You {r:must not} feed the animals.\nКормить животных нельзя."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "You must to be quiet.",
    "good": "You must be quiet.",
    "why": "После *must* — сразу действие, без *to*."
   },
   {
    "bad": "Larry musts wash his hands.",
    "good": "Larry must wash his hands.",
    "why": "У *must* никогда нет -s."
   },
   {
    "bad": "You not must run.",
    "good": "You must not run.",
    "why": "Сначала *must*, потом *not*."
   }
  ],
  "remember": "*must* одинаковое для всех: I must, you must, he must, we must. Сразу за ним — действие: must {g:go}, must not {r:run}.",
  "note": "must not и mustn't — одно и то же, второе просто короче.",
  "examples": [
   {
    "en": "You must put your rubbish in the bin.",
    "ru": "Мусор надо бросать в урну."
   },
   {
    "en": "You must not run at the zoo.",
    "ru": "В зоопарке нельзя бегать."
   },
   {
    "en": "We must stay with our teacher.",
    "ru": "Нам надо быть рядом с учителем."
   },
   {
    "en": "You mustn't feed the monkeys!",
    "ru": "Обезьян кормить нельзя!"
   }
  ]
 },
 "exercises": [
  {
   "type": "dialogue",
   "title": "В зоопарке",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "«Надо» — *must*, «нельзя» — *must not / mustn't*. После must — сразу действие, без to.",
   "items": [
    {
     "names": [
      "Larry",
      "Mum"
     ],
     "scene": "Ларри с мамой пришли в зоопарк. Мама рассказывает правила.",
     "lines": [
      {
       "who": 0,
       "t": "Look, Mum! A big crocodile! Can I give it my sandwich?"
      },
      {
       "who": 1,
       "t": "No, Larry! You ___ feed the animals.",
       "opts": [
        {
         "t": "must not",
         "ok": true,
         "why": "Кормить зверей *нельзя* — *must not*: You must not feed the animals."
        },
        {
         "t": "must",
         "why": "*must* — «надо». А кормить зверей нельзя — *must not*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. And my juice box? It's empty."
      },
      {
       "who": 1,
       "t": "You ___ put it in the bin.",
       "opts": [
        {
         "t": "must",
         "ok": true,
         "why": "Мусор *надо* бросать в урну — *must*: You must put it in the bin."
        },
        {
         "t": "must not",
         "why": "*must not* — «нельзя». А мусор в урну бросать как раз *надо* — *must*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Look at the monkeys! Can I touch them?"
      },
      {
       "who": 1,
       "t": "No! You ___ touch the animals.",
       "opts": [
        {
         "t": "mustn't",
         "ok": true,
         "why": "Трогать зверей *нельзя* — *mustn't* (это коротко от must not)."
        },
        {
         "t": "not must",
         "why": "Так не говорят. Сначала *must*, потом *not*: must not, коротко *mustn't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK, Mum. I ___ stay with you!",
       "opts": [
        {
         "t": "must",
         "ok": true,
         "why": "После *must* — сразу действие: I must stay with you."
        },
        {
         "t": "must to",
         "why": "После *must* не нужно *to*: I must stay with you."
        }
       ]
      }
     ],
     "why": "«Надо» — *must*, «нельзя» — *must not* (*mustn't*). После must — сразу действие, без to.",
     "retry": {
      "names": [
       "Miss Brown",
       "Lulu"
      ],
      "scene": "Класс Лулу пришёл в зоопарк. Учительница, мисс Браун, говорит правила.",
      "lines": [
       {
        "who": 0,
        "t": "Children, we're at the zoo! Listen to the rules. You ___ stay with me.",
        "opts": [
         {
          "t": "must",
          "ok": true,
          "why": "Быть рядом с учителем *надо* — *must*: You must stay with me."
         },
         {
          "t": "must not",
          "why": "*must not* — «нельзя». А рядом с учителем быть как раз *надо* — *must*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Can we feed the giraffes, Miss Brown?"
       },
       {
        "who": 0,
        "t": "No, you ___ feed the animals.",
        "opts": [
         {
          "t": "must not",
          "ok": true,
          "why": "Кормить зверей *нельзя* — *must not*."
         },
         {
          "t": "must",
          "why": "*must* — «надо». А кормить зверей нельзя — *must not*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Can we run?"
       },
       {
        "who": 0,
        "t": "No! You ___ run at the zoo.",
        "opts": [
         {
          "t": "mustn't",
          "ok": true,
          "why": "Бегать *нельзя* — *mustn't* (это коротко от must not)."
         },
         {
          "t": "not must",
          "why": "Так не говорят. Сначала *must*, потом *not*: must not, коротко *mustn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And you ___ put your rubbish in the bin.",
        "opts": [
         {
          "t": "must",
          "ok": true,
          "why": "После *must* — сразу действие: You must put your rubbish in the bin."
         },
         {
          "t": "must to",
          "why": "После *must* не нужно *to*: You must put your rubbish in the bin."
         }
        ]
       }
      ],
      "why": "«Надо» — *must*, «нельзя» — *must not* (*mustn't*). После must — сразу действие, без to."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Правила в зоопарке",
   "say": "Что надо делать, а что нельзя? Разложи карточки.",
   "hint": "Подумай: это хорошо делать в зоопарке или нет? Надо — *must*, нельзя — *must not*.",
   "items": [
    {
     "cols": [
      "{g:You must …}",
      "{r:You must not …}"
     ],
     "why": "Что *надо* — *must*: put your rubbish in the bin, stay with your teacher. Что *нельзя* — *must not*: feed the animals, run.",
     "cards": [
      {
       "t": "put your rubbish in the bin",
       "c": 0,
       "why": "Мусор в урну — это *надо*: You must put your rubbish in the bin."
      },
      {
       "t": "feed the animals",
       "c": 1,
       "why": "Кормить зверей — это *нельзя*: You must not feed the animals."
      },
      {
       "t": "stay with your teacher",
       "c": 0,
       "why": "Быть рядом с учителем — это *надо*: You must stay with your teacher."
      },
      {
       "t": "touch the animals",
       "c": 1,
       "why": "Трогать зверей — это *нельзя*: You must not touch the animals."
      },
      {
       "t": "wash your hands",
       "c": 0,
       "why": "Помыть руки — это *надо*: You must wash your hands."
      },
      {
       "t": "run",
       "c": 1,
       "why": "Бегать в зоопарке — это *нельзя*: You must not run."
      }
     ],
     "retry": {
      "cols": [
       "{g:You must …}",
       "{r:You must not …}"
      ],
      "why": "Что *надо* — *must*: listen to your teacher, do your homework. Что *нельзя* — *must not*: eat in class, run in the classroom.",
      "cards": [
       {
        "t": "listen to your teacher",
        "c": 0,
        "why": "Слушать учителя — это *надо*: You must listen to your teacher."
       },
       {
        "t": "eat in class",
        "c": 1,
        "why": "Есть на уроке — это *нельзя*: You must not eat in class."
       },
       {
        "t": "do your homework",
        "c": 0,
        "why": "Делать домашнее задание — это *надо*: You must do your homework."
       },
       {
        "t": "run in the classroom",
        "c": 1,
        "why": "Бегать в классе — это *нельзя*: You must not run in the classroom."
       },
       {
        "t": "wash your hands before lunch",
        "c": 0,
        "why": "Мыть руки перед обедом — это *надо*: You must wash your hands before lunch."
       },
       {
        "t": "play football in the classroom",
        "c": 1,
        "why": "Играть в футбол в классе — это *нельзя*: You must not play football in the classroom."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери правило",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Кто — *must* (или *must not*) — действие. Без *to*!",
   "items": [
    {
     "ru": "Нам надо мыть руки.",
     "words": [
      "we",
      "must",
      "wash",
      "our",
      "hands"
     ],
     "extra": [
      "to"
     ],
     "answer": "We must wash our hands.",
     "why": "После *must* — сразу действие: We must wash our hands.",
     "extraWhy": {
      "to": "После *must* не нужно *to*: We must wash our hands."
     },
     "retry": {
      "ru": "Мне надо помогать маме.",
      "words": [
       "I",
       "must",
       "help",
       "my",
       "mum"
      ],
      "extra": [
       "to"
      ],
      "answer": "I must help my mum.",
      "why": "После *must* — сразу действие: I must help my mum.",
      "extraWhy": {
       "to": "После *must* не нужно *to*: I must help my mum."
      }
     }
    },
    {
     "ru": "В зоопарке бегать нельзя.",
     "words": [
      "you",
      "must",
      "not",
      "run",
      "at",
      "the",
      "zoo"
     ],
     "extra": [
      "don't"
     ],
     "answer": "You must not run at the zoo.",
     "alt": [
      "At the zoo you must not run."
     ],
     "why": "«Нельзя» — *must not*: You must not run at the zoo.",
     "extraWhy": {
      "don't": "«Нельзя» — это *must not*, без don't: You must not run."
     },
     "wrong": [
      {
       "a": "you not must run at the zoo",
       "why": "Сначала *must*, потом *not*: You must not run at the zoo."
      }
     ],
     "retry": {
      "ru": "Животных кормить нельзя.",
      "words": [
       "you",
       "must",
       "not",
       "feed",
       "the",
       "animals"
      ],
      "extra": [
       "don't"
      ],
      "answer": "You must not feed the animals.",
      "why": "«Нельзя» — *must not*: You must not feed the animals.",
      "extraWhy": {
       "don't": "«Нельзя» — это *must not*, без don't: You must not feed the animals."
      },
      "wrong": [
       {
        "a": "you not must feed the animals",
        "why": "Сначала *must*, потом *not*: You must not feed the animals."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Надо или нельзя?",
   "say": "Найди перевод для каждого правила.",
   "hint": "*must* — «надо», *must not / mustn't* — «нельзя».",
   "items": [
    {
     "pairs": [
      {
       "l": "You must feed the cat.",
       "r": "Тебе надо покормить кошку.",
       "why": "*must* — «надо»: кошку надо покормить."
      },
      {
       "l": "You must not feed the animals.",
       "r": "Кормить зверей нельзя.",
       "why": "*must not* — «нельзя»: зверей кормить нельзя."
      },
      {
       "l": "You must stay here.",
       "r": "Тебе надо остаться здесь.",
       "why": "*must* — «надо»: надо остаться."
      },
      {
       "l": "You mustn't stay here.",
       "r": "Здесь оставаться нельзя.",
       "why": "*mustn't* — «нельзя»: оставаться нельзя."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "You must sit at your desk.",
        "r": "Надо сидеть за партой.",
        "why": "*must* — «надо»: сидеть за партой надо."
       },
       {
        "l": "You must not sit on the desk.",
        "r": "Сидеть на парте нельзя.",
        "why": "*must not* — «нельзя»: на парте сидеть нельзя."
       },
       {
        "l": "You must run to the bus!",
        "r": "Надо бежать к автобусу!",
        "why": "*must* — «надо»: надо бежать."
       },
       {
        "l": "You mustn't run in the classroom.",
        "r": "В классе бегать нельзя.",
        "why": "*mustn't* — «нельзя»: в классе бегать нельзя."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три правила составлены верно, одно — с ошибкой.",
   "hint": "После *must* — сразу действие, без *to*. У *must* не бывает -s.",
   "items": [
    {
     "q": "Какое предложение составлено НЕправильно?",
     "cards": [
      {
       "t": "You must be quiet.",
       "why": "Верно: после *must* сразу действие — *be*."
      },
      {
       "t": "We must stay here.",
       "why": "Верно: после *must* сразу действие — *stay*."
      },
      {
       "t": "He must to go home.",
       "ok": true,
       "why": "После *must* не нужно *to*: He must go home."
      },
      {
       "t": "You must not run.",
       "why": "Верно: «нельзя» — *must not*, потом действие."
      }
     ],
     "why": "После *must* — сразу действие: must be, must stay, must not run. *to* не нужно.",
     "retry": {
      "q": "Какое предложение составлено НЕправильно?",
      "cards": [
       {
        "t": "Lulu must help Mum.",
        "why": "Верно: *must* одинаковое для всех, после него — *help*."
       },
       {
        "t": "Larry musts feed the cat.",
        "ok": true,
        "why": "У *must* никогда нет -s: Larry must feed the cat."
       },
       {
        "t": "You must not touch it.",
        "why": "Верно: «нельзя» — *must not*, потом действие."
       },
       {
        "t": "I must wash my hands.",
        "why": "Верно: после *must* сразу действие — *wash*."
       }
      ],
      "why": "*must* одинаковое для всех — без -s: Lulu must, Larry must, I must."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки в правилах",
   "hint": "После *must* — сразу действие, без *to*. У *must* не бывает -s.",
   "items": [
    {
     "task": "Нажми на все слова, которые стоят неправильно.",
     "text": "Zoo rules. You must to stay with your teacher. You must not feed the animals. Larry musts put his rubbish in the bin. You must not run.",
     "ok": [
      4,
      16
     ],
     "notes": {
      "4": "После *must* не нужно *to*: You must stay with your teacher.",
      "10": "*must not* — «нельзя». Здесь всё верно.",
      "16": "У *must* нет -s: Larry must put his rubbish in the bin.",
      "24": "*must not* — «нельзя». Здесь всё верно."
     },
     "why": "После *must* — сразу действие: must stay, must put. *to* и -s не нужны.",
     "retry": {
      "task": "Нажми на все слова, которые стоят неправильно.",
      "text": "School rules. You must listen to your teacher. Lulu musts do her homework. You must not to eat in class. We must be quiet.",
      "ok": [
       9,
       16
      ],
      "notes": {
       "5": "listen *to* — «слушать (кого-то)». Это *to* на своём месте, и стоит оно не после must.",
       "9": "У *must* нет -s: Lulu must do her homework.",
       "16": "После *must not* не нужно *to*: You must not eat in class.",
       "21": "После *must* сразу действие — *be*. Здесь всё верно."
      },
      "why": "После *must* и *must not* — сразу действие: must listen, must not eat. *to* и -s не нужны."
     }
    }
   ]
  }
 ]
};
