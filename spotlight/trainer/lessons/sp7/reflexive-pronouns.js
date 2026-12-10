/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-reflexive-pronouns",
 "grade": 7,
 "group": "10+",
 "module": "Module 10 · Healthy body, healthy mind",
 "topic": "Reflexive pronouns",
 "title": "myself, himself, by myself: сам себя и сам один",
 "video": "10+/10+/Reflexive pronouns/Reflexive pronouns.mp4",
 "memo": {
  "rule": "Человек делает что-то *с самим собой* — после глагола ставим слово на {b:-self} (одно лицо) или {o:-selves} (много): Tim cut {b:himself} — Тим порезался. *by myself* — «сам, в одиночку».",
  "table": {
   "head": [
    "Кто",
    "Сам себя",
    "Пример"
   ],
   "rows": [
    [
     "I",
     "my{b:self}",
     "I hurt {b:myself}.\nЯ ушибся."
    ],
    [
     "you\n(один)",
     "your{b:self}",
     "Don't burn {b:yourself}!\nНе обожгись!"
    ],
    [
     "he",
     "him{b:self}",
     "Tim cut {b:himself}.\nТим порезался."
    ],
    [
     "she",
     "her{b:self}",
     "She looked at {b:herself}.\nОна посмотрела на себя."
    ],
    [
     "it",
     "it{b:self}",
     "The dog hurt {b:itself}.\nСобака поранилась."
    ],
    [
     "we",
     "our{o:selves}",
     "We enjoyed {o:ourselves}.\nМы хорошо провели время."
    ],
    [
     "you\n(много)",
     "your{o:selves}",
     "Help {o:yourselves}!\nУгощайтесь!"
    ],
    [
     "they",
     "them{o:selves}",
     "The kids hurt {o:themselves}.\nДети ушиблись."
    ]
   ]
  },
  "tables": [
   {
    "title": "by + -self — «сам, в одиночку, без помощи»",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "by {b:myself}",
      "I went to the doctor's by {b:myself}.\nЯ сходил к врачу сам."
     ],
     [
      "by {b:himself}",
      "He did the shopping by {b:himself}.\nОн сам сходил за покупками."
     ],
     [
      "by {o:themselves}",
      "They made dinner by {o:themselves}.\nОни сами приготовили ужин."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He cut hisself.",
    "good": "He cut himself.",
    "why": "he → *him*self (не his)."
   },
   {
    "bad": "They hurt themself.",
    "good": "They hurt themselves.",
    "why": "Много — *-selves*."
   },
   {
    "bad": "Tim cut him.",
    "good": "Tim cut himself.",
    "why": "*him* — кто-то другой. Сам себя — *himself*."
   }
  ],
  "remember": "Один — {b:-self}, много — {o:-selves}. *by myself* = «сам, один, без помощи».",
  "note": "Полезные выражения: enjoy yourself — хорошо проведи время, help yourself — угощайся, look after yourself — береги себя.",
  "examples": [
   {
    "en": "Be careful! Don't cut yourself.",
    "ru": "Осторожно! Не порежься."
   },
   {
    "en": "Tim fell off his bike and hurt himself.",
    "ru": "Тим упал с велосипеда и ушибся."
   },
   {
    "en": "We enjoyed ourselves at the party.",
    "ru": "Мы отлично повеселились на празднике."
   },
   {
    "en": "My little sister can't go to school by herself.",
    "ru": "Моя младшая сестра не может ходить в школу одна."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Пары",
   "hint": "my → myself, your → yourself; he → *him*self, they → *them*selves. Много — -selves.",
   "items": [
    {
     "pairs": [
      {
       "l": "I",
       "r": "myself",
       "why": "I → *myself*."
      },
      {
       "l": "he",
       "r": "himself",
       "why": "he → *himself* (не hisself)."
      },
      {
       "l": "she",
       "r": "herself",
       "why": "she → *herself*."
      },
      {
       "l": "we",
       "r": "ourselves",
       "why": "we → *ourselves*: много — -selves."
      },
      {
       "l": "they",
       "r": "themselves",
       "why": "they → *themselves*: много — -selves."
      },
      {
       "l": "it",
       "r": "itself",
       "why": "it → *itself*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "you (один)",
        "r": "yourself",
        "why": "Один человек — *yourself*."
       },
       {
        "l": "you (много)",
        "r": "yourselves",
        "why": "Много людей — *yourselves*."
       },
       {
        "l": "he",
        "r": "himself",
        "why": "he → *himself* (не hisself)."
       },
       {
        "l": "it",
        "r": "itself",
        "why": "it → *itself*."
       },
       {
        "l": "we",
        "r": "ourselves",
        "why": "we → *ourselves*: много — -selves."
       },
       {
        "l": "she",
        "r": "herself",
        "why": "she → *herself*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери местоимение",
   "hint": "Сам себя: I → *myself*, you → *yourself*, he → *himself*, she → *herself*, it → *itself*; много — *-selves*: ourselves, yourselves, themselves. «Сам, один» — *by myself*.",
   "items": [
    {
     "q": "Ben, be careful with that knife! Don't cut ___.",
     "opts": [
      {
       "t": "yourself",
       "ok": true,
       "why": "Бен — один человек, режется сам: *yourself*."
      },
      {
       "t": "yourselves",
       "why": "*yourselves* — когда людей много. Бен один: *yourself*."
      },
      {
       "t": "you",
       "why": "Сам себя — нужно *-self*: yourself."
      }
     ],
     "retry": {
      "q": "Anna, don't touch the cooker. You'll burn ___!",
      "opts": [
       {
        "t": "yourself",
        "ok": true,
        "why": "Анна — одна, обожжётся сама: *yourself*."
       },
       {
        "t": "yourselves",
        "why": "*yourselves* — когда людей много. Анна одна: *yourself*."
       },
       {
        "t": "you",
        "why": "Сам себя — нужно *-self*: yourself."
       }
      ]
     }
    },
    {
     "q": "Max fell off his skateboard and hurt ___.",
     "opts": [
      {
       "t": "himself",
       "ok": true,
       "why": "Макс ушибся сам: he → *himself*."
      },
      {
       "t": "hisself",
       "why": "Такого слова нет: he → *him*self."
      },
      {
       "t": "him",
       "why": "*him* — кто-то другой. Макс ушиб сам себя: *himself*."
      }
     ],
     "retry": {
      "q": "Grandma slipped on the ice and hurt ___.",
      "opts": [
       {
        "t": "herself",
        "ok": true,
        "why": "Бабушка ушиблась сама: she → *herself*."
       },
       {
        "t": "her",
        "why": "*her* — кто-то другой. Бабушка ушиблась сама: *herself*."
       },
       {
        "t": "himself",
        "why": "*himself* — о нём. Бабушка — она: *herself*."
       }
      ]
     }
    },
    {
     "q": "The children made the salad by ___.",
     "opts": [
      {
       "t": "themselves",
       "ok": true,
       "why": "Дети — много, сделали сами: *by themselves*."
      },
      {
       "t": "themself",
       "why": "Детей много — *-selves*: themselves."
      },
      {
       "t": "them",
       "why": "«Сами, без помощи» — *by themselves*, а не by them."
      }
     ],
     "retry": {
      "q": "We painted the room by ___.",
      "opts": [
       {
        "t": "ourselves",
        "ok": true,
        "why": "Мы покрасили сами: *by ourselves*."
       },
       {
        "t": "ourself",
        "why": "Нас много — *-selves*: ourselves."
       },
       {
        "t": "us",
        "why": "«Сами, без помощи» — *by ourselves*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "-self или -selves?",
   "say": "Кто сделал что-то сам с собой? Разложи по столбикам.",
   "hint": "Посчитай: один — -self, двое и больше — -selves. «My friends and I» — это мы, много.",
   "items": [
    {
     "cols": [
      "-self (один)",
      "-selves (много)"
     ],
     "why": "Один человек или предмет — *-self*. Двое и больше — *-selves*.",
     "cards": [
      {
       "t": "Tom",
       "c": 0,
       "why": "Том — он, один: *himself*."
      },
      {
       "t": "the girls",
       "c": 1,
       "why": "Девочки — они, много: *themselves*."
      },
      {
       "t": "my mum",
       "c": 0,
       "why": "Мама — она, одна: *herself*."
      },
      {
       "t": "my friends and I",
       "c": 1,
       "why": "Мои друзья и я — мы, много: *ourselves*."
      },
      {
       "t": "the cat",
       "c": 0,
       "why": "Кошка — it, одна: *itself*."
      },
      {
       "t": "you and Ben",
       "c": 1,
       "why": "Ты и Бен — вы, много: *yourselves*."
      }
     ],
     "retry": {
      "cols": [
       "-self (один)",
       "-selves (много)"
      ],
      "why": "Один человек или предмет — *-self*. Двое и больше — *-selves*.",
      "cards": [
       {
        "t": "Dad",
        "c": 0,
        "why": "Папа — он, один: *himself*."
       },
       {
        "t": "the boys",
        "c": 1,
        "why": "Мальчики — они, много: *themselves*."
       },
       {
        "t": "I",
        "c": 0,
        "why": "Я — один: *myself*."
       },
       {
        "t": "Kate and Lucy",
        "c": 1,
        "why": "Кейт и Люси — они, много: *themselves*."
       },
       {
        "t": "the dog",
        "c": 0,
        "why": "Собака — it, одна: *itself*."
       },
       {
        "t": "we",
        "c": 1,
        "why": "Мы — много: *ourselves*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши местоимение на -self / -selves",
   "hint": "Сам себя: I → *myself*, you → *yourself*, he → *himself*, she → *herself*, it → *itself*; много — *-selves*: ourselves, yourselves, themselves. «Сам, один» — *by myself*.",
   "items": [
    {
     "q": "Sophie burnt ___ on the hot pan.",
     "answers": [
      "herself"
     ],
     "why": "Софи обожглась сама: she → *herself*.",
     "wrong": [
      {
       "a": [
        "her"
       ],
       "why": "*her* — кто-то другой. Сама себя — *herself*."
      },
      {
       "a": [
        "himself"
       ],
       "why": "*himself* — о нём. Софи — она: *herself*."
      }
     ],
     "other": "Впиши слово на -self или -selves: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves.",
     "retry": {
      "q": "Dan cut ___ when he was making a sandwich.",
      "answers": [
       "himself"
      ],
      "why": "Дэн порезался сам: he → *himself*.",
      "wrong": [
       {
        "a": [
         "him"
        ],
        "why": "*him* — кто-то другой. Сам себя — *himself*."
       },
       {
        "a": [
         "hisself"
        ],
        "why": "Такого слова нет: he → *him*self."
       }
      ],
      "other": "Впиши слово на -self или -selves: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves."
     }
    },
    {
     "q": "We really enjoyed ___ at the sports camp.",
     "answers": [
      "ourselves"
     ],
     "why": "Мы — много: *ourselves*. enjoy ourselves — хорошо провести время.",
     "wrong": [
      {
       "a": [
        "ourself"
       ],
       "why": "Нас много — *-selves*: ourselves."
      },
      {
       "a": [
        "us"
       ],
       "why": "После enjoy нужно *-selves*: enjoyed ourselves."
      }
     ],
     "other": "Впиши слово на -self или -selves: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves.",
     "retry": {
      "q": "The girls enjoyed ___ at the party.",
      "answers": [
       "themselves"
      ],
      "why": "Девочки — они, много: *themselves*.",
      "wrong": [
       {
        "a": [
         "themself"
        ],
        "why": "Девочек много — *-selves*: themselves."
       },
       {
        "a": [
         "them"
        ],
        "why": "После enjoy нужно *-selves*: enjoyed themselves."
       }
      ],
      "other": "Впиши слово на -self или -selves: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves."
     }
    },
    {
     "q": "My little brother can tie his shoes by ___ now.",
     "answers": [
      "himself"
     ],
     "why": "«Сам, без помощи» — *by himself*.",
     "wrong": [
      {
       "a": [
        "him"
       ],
       "why": "«Сам, без помощи» — *by himself*, а не by him."
      },
      {
       "a": [
        "hisself"
       ],
       "why": "Такого слова нет: he → *him*self."
      }
     ],
     "other": "Впиши слово на -self или -selves: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves.",
     "retry": {
      "q": "I can't carry this heavy box by ___.",
      "answers": [
       "myself"
      ],
      "why": "«Сам, без помощи» — *by myself*.",
      "wrong": [
       {
        "a": [
         "me"
        ],
        "why": "«Сам, без помощи» — *by myself*, а не by me."
       },
       {
        "a": [
         "meself"
        ],
        "why": "Такого слова нет: I → *my*self."
       }
      ],
      "other": "Впиши слово на -self или -selves: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves."
     }
    },
    {
     "q": "Look after ___, kids! It's cold outside.",
     "answers": [
      "yourselves"
     ],
     "why": "kids — много: *yourselves*.",
     "wrong": [
      {
       "a": [
        "yourself"
       ],
       "why": "Обращаемся к детям — их много: *yourselves*."
      },
      {
       "a": [
        "you"
       ],
       "why": "Беречь самих себя — *yourselves*."
      }
     ],
     "other": "Впиши слово на -self или -selves: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves.",
     "retry": {
      "q": "Help ___ to some fruit, children!",
      "answers": [
       "yourselves"
      ],
      "why": "children — много: *yourselves*.",
      "wrong": [
       {
        "a": [
         "yourself"
        ],
        "why": "Обращаемся к детям — их много: *yourselves*."
       },
       {
        "a": [
         "you"
        ],
        "why": "help yourselves — «угощайтесь», нужно *-selves*."
       }
      ],
      "other": "Впиши слово на -self или -selves: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Ой, больно!",
   "say": "Выбери подходящее слово.",
   "hint": "Сам себя: I → *myself*, you → *yourself*, he → *himself*, she → *herself*, it → *itself*; много — *-selves*: ourselves, yourselves, themselves. «Сам, один» — *by myself*.",
   "items": [
    {
     "names": [
      "Nurse",
      "Jake"
     ],
     "scene": "Джейк пришёл в школьный медпункт.",
     "lines": [
      {
       "who": 0,
       "t": "Hello, Jake. What happened?"
      },
      {
       "who": 1,
       "t": "I fell over in PE and hurt ___.",
       "opts": [
        {
         "t": "myself",
         "ok": true,
         "why": "Джейк ушибся сам: I → *myself*."
        },
        {
         "t": "me",
         "why": "Сам себя — *myself*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh dear. Let me see your knee. Did you come here by ___?",
       "opts": [
        {
         "t": "yourself",
         "ok": true,
         "why": "Спрашиваем одного Джейка — «сам, один»: *by yourself*."
        },
        {
         "t": "yourselves",
         "why": "*yourselves* — когда людей много. Джейк один: *by yourself*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, Tom brought me. Now he's in the gym with the others."
      },
      {
       "who": 0,
       "t": "What are they doing?"
      },
      {
       "who": 1,
       "t": "Playing basketball by ___ — the teacher is busy.",
       "opts": [
        {
         "t": "themselves",
         "ok": true,
         "why": "Они — много, играют сами, без учителя: *by themselves*."
        },
        {
         "t": "themself",
         "why": "Ребят много — *-selves*: themselves."
        },
        {
         "t": "them",
         "why": "«Сами, без учителя» — *by themselves*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. Here's a plaster. Don't hurt ___ again!",
       "opts": [
        {
         "t": "yourself",
         "ok": true,
         "why": "Обращаемся к одному Джейку: *yourself*."
        },
        {
         "t": "you",
         "why": "Сам себя — *yourself*."
        }
       ]
      }
     ],
     "why": "Сам с собой — *-self* (один) / *-selves* (много). «Сам, один» — *by myself / by themselves*.",
     "retry": {
      "names": [
       "Mum",
       "Lily"
      ],
      "scene": "Мама видит пластырь на пальце у Лили.",
      "lines": [
       {
        "who": 0,
        "t": "Lily, why have you got a plaster on your finger?"
       },
       {
        "who": 1,
        "t": "I cut ___ when I was making sandwiches.",
        "opts": [
         {
          "t": "myself",
          "ok": true,
          "why": "Лили порезалась сама: I → *myself*."
         },
         {
          "t": "me",
          "why": "Сама себя — *myself*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no! Did Dad help you?"
       },
       {
        "who": 1,
        "t": "No, I put the plaster on by ___.",
        "opts": [
         {
          "t": "myself",
          "ok": true,
          "why": "«Сама, без помощи» — *by myself*."
         },
         {
          "t": "me",
          "why": "«Сама, без помощи» — *by myself*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Well done! And where are the twins?"
       },
       {
        "who": 1,
        "t": "In the garden. They're playing by ___.",
        "opts": [
         {
          "t": "themselves",
          "ok": true,
          "why": "Близнецы — много, играют одни: *by themselves*."
         },
         {
          "t": "themself",
          "why": "Близнецов двое — *-selves*: themselves."
         }
        ]
       },
       {
        "who": 0,
        "t": "I hope they don't hurt ___!",
        "opts": [
         {
          "t": "themselves",
          "ok": true,
          "why": "Близнецы могут ушибиться сами: *themselves*."
         },
         {
          "t": "them",
          "why": "*them* — «их» (кто-то другой их ушибёт). А они сами могут ушибиться: *themselves*."
         }
        ]
       }
      ],
      "why": "Сам с собой — *-self* (один) / *-selves* (много). «Сам, один» — *by myself / by themselves*."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Сам с собой",
   "hint": "Слова на -self / -selves — «сам себя» или «сам, один». him, her, them — это кто-то другой.",
   "items": [
    {
     "task": "Нажми на все слова со значением «сам себя» или «сам, один».",
     "text": "Kevin fell off his bike and hurt himself. His mum took him to the doctor. The doctor looked at him and told him to look after himself. Then Kevin walked home by himself.",
     "ok": [
      7,
      26,
      32
     ],
     "notes": {
      "3": "*his* — «его» (чей?): his bike, his mum.",
      "8": "*his* — «его» (чей?): his bike, his mum.",
      "11": "*him* — здесь с Кевином что-то делает другой человек (мама, врач).",
      "19": "*him* — здесь с Кевином что-то делает другой человек (мама, врач).",
      "22": "*him* — здесь с Кевином что-то делает другой человек (мама, врач)."
     },
     "why": "*hurt himself* — ушибся, *look after himself* — беречь себя, *by himself* — сам. А him — с ним что-то делают другие.",
     "retry": {
      "task": "Нажми на все слова со значением «сам себя» или «сам, один».",
      "text": "Emma and Kate made a cake by themselves. Their dad watched them and smiled. Kate burnt herself on the oven, so Emma gave her a plaster. They enjoyed themselves a lot!",
      "ok": [
       7,
       16,
       28
      ],
      "notes": {
       "11": "*them* — папа смотрел на них, это другой человек.",
       "23": "*her* — Эмма дала пластырь ей, это другой человек."
      },
      "why": "*by themselves* — сами, *burnt herself* — обожглась, *enjoyed themselves* — повеселились. А them, her — с ними что-то делают другие."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Проверь: подходит ли слово к лицу (he → himself, she → herself…) и один это или много (-self / -selves).",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "She hurt herself in the gym.",
       "ok": true,
       "why": "Всё верно: she → *herself*.",
       "brief": "she → herself."
      },
      {
       "s": "The boys enjoyed themself.",
       "ok": false,
       "why": "Мальчиков много: The boys enjoyed *themselves*.",
       "brief": "Много — -selves."
      },
      {
       "s": "I made my breakfast by myself.",
       "ok": true,
       "why": "Всё верно: «сам» — *by myself*.",
       "brief": "by myself — сам."
      },
      {
       "s": "Tom cut hisself with a knife.",
       "ok": false,
       "why": "Такого слова нет: Tom cut *himself*.",
       "brief": "he → himself."
      },
      {
       "s": "Be careful, children! Don't burn yourself.",
       "ok": false,
       "why": "Детей много: Don't burn *yourselves*.",
       "brief": "Много — yourselves."
      }
     ],
     "why": "Проверь: подходит ли слово к лицу (he → himself, she → herself…) и один это или много (-self / -selves).",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "We looked at ourselves in the mirror.",
        "ok": true,
        "why": "Всё верно: we → *ourselves*.",
        "brief": "we → ourselves."
       },
       {
        "s": "My dog hurt itself on a stick.",
        "ok": true,
        "why": "Всё верно: собака — it → *itself*.",
        "brief": "it → itself."
       },
       {
        "s": "Mia did her homework by her.",
        "ok": false,
        "why": "«Сама» — Mia did her homework by *herself*.",
        "brief": "by herself — сама."
       },
       {
        "s": "Kids, help yourselves to sandwiches!",
        "ok": true,
        "why": "Всё верно: детей много — *yourselves*.",
        "brief": "Много — yourselves."
       },
       {
        "s": "He taught hisself to swim.",
        "ok": false,
        "why": "Такого слова нет: He taught *himself* to swim.",
        "brief": "he → himself."
       }
      ],
      "why": "Проверь: подходит ли слово к лицу (he → himself, she → herself…) и один это или много (-self / -selves)."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Сам себя: I → *myself*, you → *yourself*, he → *himself*, she → *herself*, it → *itself*; много — *-selves*: ourselves, yourselves, themselves. «Сам, один» — *by myself*.",
   "items": [
    {
     "ru": "Осторожно! Не обожгись.",
     "words": [
      "be",
      "careful",
      "don't",
      "burn",
      "yourself"
     ],
     "extra": [
      "you"
     ],
     "answer": "Be careful! Don't burn yourself.",
     "why": "Сам себя — *yourself*: Don't burn yourself.",
     "extraWhy": {
      "you": "Обжечь самого себя — *yourself*, а не you."
     },
     "other": "Начни с Be careful.",
     "retry": {
      "ru": "Я порезался, когда готовил ужин.",
      "words": [
       "I",
       "cut",
       "myself",
       "when",
       "I",
       "was",
       "cooking",
       "dinner"
      ],
      "extra": [
       "me"
      ],
      "answer": "I cut myself when I was cooking dinner.",
      "why": "Порезался сам — *myself*.",
      "extraWhy": {
       "me": "Порезать самого себя — *myself*, а не me."
      },
      "other": "Начни с I cut myself.",
      "alt": [
       "When I was cooking dinner I cut myself."
      ]
     }
    },
    {
     "ru": "Он сам ходит в школу.",
     "words": [
      "he",
      "goes",
      "to",
      "school",
      "by",
      "himself"
     ],
     "extra": [
      "him"
     ],
     "answer": "He goes to school by himself.",
     "why": "«Сам, один» — *by himself*.",
     "extraWhy": {
      "him": "«Сам, без взрослых» — *by himself*, а не by him."
     },
     "other": "Начни с He goes to school.",
     "retry": {
      "ru": "Они сделали проект сами.",
      "words": [
       "they",
       "did",
       "the",
       "project",
       "by",
       "themselves"
      ],
      "extra": [
       "them"
      ],
      "answer": "They did the project by themselves.",
      "why": "«Сами, без помощи» — *by themselves*.",
      "extraWhy": {
       "them": "«Сами, без помощи» — *by themselves*, а не by them."
      },
      "other": "Начни с They did the project."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Такого слова нет",
   "hint": "he → *him*self, they → *them*selves. Форм на his- и their- не бывает.",
   "items": [
    {
     "q": "Какого слова в английском нет?",
     "cards": [
      {
       "t": "hisself",
       "ok": true,
       "why": "Такого слова нет: he → *himself*. Остальные — правильные."
      },
      {
       "t": "myself",
       "why": "I → myself. Верно."
      },
      {
       "t": "ourselves",
       "why": "we → ourselves. Верно."
      },
      {
       "t": "themselves",
       "why": "they → themselves. Верно."
      },
      {
       "t": "herself",
       "why": "she → herself. Верно."
      }
     ],
     "why": "Лишнее — *hisself*: правильно *himself*.",
     "retry": {
      "q": "Какого слова в английском нет?",
      "cards": [
       {
        "t": "theirselves",
        "ok": true,
        "why": "Такого слова нет: they → *themselves*. Остальные — правильные."
       },
       {
        "t": "yourselves",
        "why": "you (много) → yourselves. Верно."
       },
       {
        "t": "itself",
        "why": "it → itself. Верно."
       },
       {
        "t": "himself",
        "why": "he → himself. Верно."
       },
       {
        "t": "myself",
        "why": "I → myself. Верно."
       }
      ],
      "why": "Лишнее — *theirselves*: правильно *themselves*."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и напиши, как правильно.",
   "hint": "Сам себя: I → *myself*, you → *yourself*, he → *himself*, she → *herself*, it → *itself*; много — *-selves*: ourselves, yourselves, themselves. «Сам, один» — *by myself*.",
   "items": [
    {
     "s": "I fell off the swing and hurt me.",
     "bad": 7,
     "fix": [
      "myself"
     ],
     "why": "Ушибся сам — *myself*: I hurt myself.",
     "wrong": [
      {
       "a": [
        "meself",
        "mine"
       ],
       "why": "I → *myself*."
      }
     ],
     "retry": {
      "s": "We enjoyed us at the camp.",
      "bad": 2,
      "fix": [
       "ourselves"
      ],
      "why": "Повеселились — enjoyed *ourselves*.",
      "wrong": [
       {
        "a": [
         "ourself",
         "usselves"
        ],
        "why": "we → *ourselves*: много — -selves."
       }
      ]
     }
    },
    {
     "s": "The boys built the tree house by theirselves.",
     "bad": 7,
     "fix": [
      "themselves"
     ],
     "why": "they → *themselves*: by themselves.",
     "wrong": [
      {
       "a": [
        "themself",
        "them"
       ],
       "why": "Мальчиков много, «сами» — *by themselves*."
      }
     ],
     "retry": {
      "s": "Jack fixed his bike by hisself.",
      "bad": 5,
      "fix": [
       "himself"
      ],
      "why": "he → *himself*: by himself.",
      "wrong": [
       {
        "a": [
         "him",
         "hisselves"
        ],
        "why": "«Сам» — *by himself*."
       }
      ]
     }
    },
    {
     "s": "Did you enjoy yourself, children?",
     "bad": 3,
     "fix": [
      "yourselves"
     ],
     "why": "children — много: Did you enjoy *yourselves*?",
     "wrong": [
      {
       "a": [
        "yourselfs",
        "yourself"
       ],
       "why": "Детей много — *yourselves* (f → v + es)."
      }
     ],
     "retry": {
      "s": "Help yourself to some cake, kids!",
      "bad": 1,
      "fix": [
       "yourselves"
      ],
      "why": "kids — много: Help *yourselves* to some cake!",
      "wrong": [
       {
        "a": [
         "yourselfs",
         "yourself"
        ],
        "why": "Детей много — *yourselves* (f → v + es)."
       }
      ]
     }
    }
   ]
  }
 ]
};
