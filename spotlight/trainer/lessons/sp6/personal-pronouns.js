/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-personal-pronouns",
 "grade": 6,
 "group": "10+",
 "module": "Module 1 · Who's who?",
 "topic": "Personal pronouns (subject)",
 "title": "Personal pronouns: I, you, he, she, it, we, they",
 "memo": {
  "rule": "Чтобы не повторять имя или название, заменяем его коротким словом перед глаголом: Derek is my cousin. {b:He} is twelve. — Он…",
  "table": {
   "head": [
    "",
    "*Один*",
    "*Много*"
   ],
   "rows": [
    [
     "*я / мы*",
     "{b:I}\nя",
     "{o:we}\nмы"
    ],
    [
     "*ты / вы*",
     "{b:you}\nты",
     "{o:you}\nвы"
    ],
    [
     "*он, она, оно / они*",
     "{b:he} — он (человек)\n{b:she} — она (человек)\n{b:it} — предмет, животное",
     "{o:they}\nони — люди, предметы, животные"
    ]
   ]
  },
  "tables": [
   {
    "title": "Кто или что? — выбери слово",
    "head": [
     "*Кто/что*",
     "*Пример*"
    ],
    "rows": [
     [
      "мальчик, мужчина → *he*",
      "My uncle lives in York. {b:He} is a doctor.\nОн врач."
     ],
     [
      "девочка, женщина → *she*",
      "Kate is my cousin. {b:She} is ten.\nЕй десять."
     ],
     [
      "предмет, животное → *it*",
      "This is my bag. {b:It} is new.\nОна новая."
     ],
     [
      "много → *they*",
      "Look at the flowers. {o:They} are red.\nОни красные."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My sister she is twelve.",
    "good": "My sister is twelve.",
    "why": "Либо имя, либо she — не оба сразу."
   },
   {
    "bad": "This is my bag. She is new.",
    "good": "This is my bag. It is new.",
    "why": "Сумка — предмет: *it*, хотя по-русски «она»."
   },
   {
    "bad": "i like music.",
    "good": "I like music.",
    "why": "*I* всегда пишется с большой буквы."
   }
  ],
  "remember": "По-русски сумка — «она», стол — «он», а по-английски предмет или животное — {b:it}. Если их много — {o:they}.",
  "note": "*you* — и «ты», и «вы»: одно слово и для одного человека, и для многих.",
  "examples": [
   {
    "en": "My grandparents live in a village. They have got a big garden.",
    "ru": "Мои бабушка и дедушка живут в деревне. У них большой сад."
   },
   {
    "en": "This is my phone. It is new.",
    "ru": "Это мой телефон. Он новый."
   },
   {
    "en": "Kate and I are cousins. We are in the same class.",
    "ru": "Мы с Кейт двоюродные сёстры. Мы в одном классе."
   },
   {
    "en": "Are you twelve, Derek?",
    "ru": "Тебе двенадцать, Дерек?"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Чем заменить?",
   "say": "Соедини слова с местоимением, которое их заменит.",
   "hint": "Мальчик, мужчина — *he*; девочка, женщина — *she*; предмет или животное — *it*; много (людей, предметов) — *they*; я и кто-то ещё — *we*.",
   "items": [
    {
     "pairs": [
      {
       "l": "my dad",
       "r": "he",
       "why": "Папа — мужчина: *he*."
      },
      {
       "l": "my aunt",
       "r": "she",
       "why": "Тётя — женщина: *she*."
      },
      {
       "l": "my bike",
       "r": "it",
       "why": "Велосипед — предмет: *it*."
      },
      {
       "l": "my cousins",
       "r": "they",
       "why": "Двоюродные братья и сёстры — их много: *they*."
      },
      {
       "l": "my sister and I",
       "r": "we",
       "why": "Сестра и я — это мы: *we*."
      },
      {
       "l": "you and Tom",
       "r": "you",
       "why": "Ты и Том — это вы: *you*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Uncle Tony",
        "r": "he",
        "why": "Дядя — мужчина: *he*."
       },
       {
        "l": "Granny",
        "r": "she",
        "why": "Бабушка — женщина: *she*."
       },
       {
        "l": "our cat",
        "r": "it",
        "why": "Кошка — животное: *it*."
       },
       {
        "l": "the books",
        "r": "they",
        "why": "Книг много: *they*."
       },
       {
        "l": "Dad and I",
        "r": "we",
        "why": "Папа и я — это мы: *we*."
       },
       {
        "l": "you and Kate",
        "r": "you",
        "why": "Ты и Кейт — это вы: *you*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери местоимение",
   "hint": "Мальчик, мужчина — *he*; девочка, женщина — *she*; предмет или животное — *it*; много (людей, предметов) — *they*; я и кто-то ещё — *we*.",
   "items": [
    {
     "q": "This is my new jacket. ___ is blue.",
     "opts": [
      {
       "t": "It",
       "why": "Куртка — предмет: *It*, хотя по-русски «она».",
       "ok": true
      },
      {
       "t": "She",
       "why": "*She* — только о девочке или женщине. Куртка — предмет: *It*."
      },
      {
       "t": "They",
       "why": "*They* — о многих. Куртка одна: *It*."
      }
     ],
     "retry": {
      "q": "Look at my new watch. ___ is from Switzerland.",
      "opts": [
       {
        "t": "It",
        "why": "Часы — один предмет: *It*, хотя по-русски «они».",
        "ok": true
       },
       {
        "t": "They",
        "why": "watch — одни часы, один предмет: *It*."
       },
       {
        "t": "He",
        "why": "*He* — только о мальчике или мужчине. Часы — предмет: *It*."
       }
      ]
     }
    },
    {
     "q": "Kate and I are cousins. ___ live in the same street.",
     "opts": [
      {
       "t": "We",
       "why": "Кейт и я — это мы: *We*.",
       "ok": true
      },
      {
       "t": "They",
       "why": "*They* — «они», без меня. А здесь «Кейт и я» — *We*."
      },
      {
       "t": "I",
       "why": "*I* — только я. Кейт и я — *We*."
      }
     ],
     "retry": {
      "q": "My brother and I love football. ___ play every Saturday.",
      "opts": [
       {
        "t": "We",
        "why": "Брат и я — это мы: *We*.",
        "ok": true
       },
       {
        "t": "They",
        "why": "*They* — «они», без меня. А здесь «брат и я» — *We*."
       },
       {
        "t": "He",
        "why": "*He* — только брат. Брат и я — *We*."
       }
      ]
     }
    },
    {
     "q": "My grandparents have got two dogs. ___ are very friendly.",
     "opts": [
      {
       "t": "They",
       "why": "Собак две — их много: *They*.",
       "ok": true
      },
      {
       "t": "It",
       "why": "*It* — об одном животном. Собак две: *They*."
      },
      {
       "t": "We",
       "why": "*We* — «мы». Речь о собаках: *They*."
      }
     ],
     "retry": {
      "q": "I've got three cousins. ___ live in Canada.",
      "opts": [
       {
        "t": "They",
        "why": "Двоюродных братьев и сестёр трое — *They*.",
        "ok": true
       },
       {
        "t": "He",
        "why": "*He* — об одном мальчике. Их трое: *They*."
       },
       {
        "t": "We",
        "why": "*We* — «мы», вместе со мной. А живут в Канаде они: *They*."
       }
      ]
     }
    },
    {
     "q": "Derek, ___ are late again!",
     "opts": [
      {
       "t": "you",
       "why": "Мы обращаемся к Дереку: «ты» — *you*.",
       "ok": true
      },
      {
       "t": "he",
       "why": "*he* — «он», о ком-то третьем. Дереку говорим «ты»: *you*."
      },
      {
       "t": "your",
       "why": "*your* — «твой». «Ты» — *you*."
      }
     ],
     "retry": {
      "q": "Kids, ___ are very noisy today!",
      "opts": [
       {
        "t": "you",
        "why": "Мы обращаемся к детям: «вы» — *you*.",
        "ok": true
       },
       {
        "t": "they",
        "why": "*they* — «они», о ком-то третьем. Детям говорим «вы»: *you*."
       },
       {
        "t": "your",
        "why": "*your* — «ваш». «Вы» — *you*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "It или they?",
   "say": "Разложи: чем заменить — it или they?",
   "hint": "Один предмет или одно животное — *it*. Много — *they*. Род в русском не важен.",
   "items": [
    {
     "cols": [
      "it",
      "they"
     ],
     "why": "Один предмет или животное — it, много — they.",
     "cards": [
      {
       "t": "my phone",
       "c": 0,
       "why": "Телефон один: *it* (по-русски «он»)."
      },
      {
       "t": "the windows",
       "c": 1,
       "why": "Окон много: *they*."
      },
      {
       "t": "our dog",
       "c": 0,
       "why": "Собака одна: *it*."
      },
      {
       "t": "my parents",
       "c": 1,
       "why": "Родителей двое: *they*."
      },
      {
       "t": "London",
       "c": 0,
       "why": "Город один: *it*."
      },
      {
       "t": "the flowers",
       "c": 1,
       "why": "Цветов много: *they*."
      }
     ],
     "retry": {
      "cols": [
       "it",
       "they"
      ],
      "why": "Один предмет или животное — it, много — they.",
      "cards": [
       {
        "t": "my bag",
        "c": 0,
        "why": "Сумка одна: *it* (по-русски «она»)."
       },
       {
        "t": "the twins",
        "c": 1,
        "why": "Близнецов двое: *they*."
       },
       {
        "t": "the cat",
        "c": 0,
        "why": "Кошка одна: *it*."
       },
       {
        "t": "these books",
        "c": 1,
        "why": "Книг много: *they*."
       },
       {
        "t": "Russia",
        "c": 0,
        "why": "Страна одна: *it*."
       },
       {
        "t": "my friends",
        "c": 1,
        "why": "Друзей много: *they*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши местоимение",
   "say": "Впиши одно слово: I, you, he, she, it, we или they.",
   "hint": "Мальчик, мужчина — *he*; девочка, женщина — *she*; предмет или животное — *it*; много (людей, предметов) — *they*; я и кто-то ещё — *we*.",
   "items": [
    {
     "q": "Aunt Sue is a teacher. ___ works at my school.",
     "answers": [
      "She"
     ],
     "why": "Тётя — женщина: *She*.",
     "wrong": [
      {
       "a": [
        "He"
       ],
       "why": "*He* — о мужчине. Тётя — *She*."
      },
      {
       "a": [
        "Her"
       ],
       "why": "*Her* — «её» (чей?). Перед глаголом — *She*."
      }
     ],
     "other": "Тётя — женщина. Какое слово значит «она»?",
     "retry": {
      "q": "Uncle Tony is a pilot. ___ flies to Paris every week.",
      "answers": [
       "He"
      ],
      "why": "Дядя — мужчина: *He*.",
      "wrong": [
       {
        "a": [
         "She"
        ],
        "why": "*She* — о женщине. Дядя — *He*."
       },
       {
        "a": [
         "His",
         "Him"
        ],
        "why": "*His* — «его» (чей?), *him* — «его, ему» (кого?). Перед глаголом — *He*."
       }
      ],
      "other": "Дядя — мужчина. Какое слово значит «он»?"
     }
    },
    {
     "q": "We've got a hamster. ___ is very small.",
     "answers": [
      "It"
     ],
     "why": "Хомяк — животное: *It*.",
     "wrong": [
      {
       "a": [
        "He",
        "She"
       ],
       "why": "*he/she* — о людях. О животном — *It*."
      },
      {
       "a": [
        "Its"
       ],
       "why": "*Its* — «его» (чей?). Перед глаголом — *It*."
      }
     ],
     "other": "Хомяк — животное. Какое слово ставим?",
     "retry": {
      "q": "This is my new tablet. ___ is very fast.",
      "answers": [
       "It"
      ],
      "why": "Планшет — предмет: *It*.",
      "wrong": [
       {
        "a": [
         "He",
         "She"
        ],
        "why": "*he/she* — о людях. О предмете — *It*."
       },
       {
        "a": [
         "Its"
        ],
        "why": "*Its* — «его» (чей?). Перед глаголом — *It*."
       }
      ],
      "other": "Планшет — предмет. Какое слово ставим?"
     }
    },
    {
     "q": "My cousins are from Ireland. ___ speak English.",
     "answers": [
      "They"
     ],
     "why": "Двоюродных братьев и сестёр много: *They*.",
     "wrong": [
      {
       "a": [
        "Their"
       ],
       "why": "*Their* — «их» (чей?). Перед глаголом — *They*."
      },
      {
       "a": [
        "We"
       ],
       "why": "*We* — «мы». Речь о двоюродных: *They*."
      }
     ],
     "other": "Их много. Какое слово значит «они»?",
     "retry": {
      "q": "Mum and Dad are at work. ___ come home at six.",
      "answers": [
       "They"
      ],
      "why": "Мама и папа — они: *They*.",
      "wrong": [
       {
        "a": [
         "Their"
        ],
        "why": "*Their* — «их» (чей?). Перед глаголом — *They*."
       },
       {
        "a": [
         "We"
        ],
        "why": "*We* — «мы», вместе со мной. Мама и папа — *They*."
       }
      ],
      "other": "Мама и папа — их двое. Какое слово значит «они»?"
     }
    },
    {
     "q": "My name is Lucy. ___ am twelve years old.",
     "answers": [
      "I"
     ],
     "why": "Говорю о себе: *I*, всегда с большой буквы.",
     "wrong": [
      {
       "a": [
        "Me",
        "My"
       ],
       "why": "*Me* — «меня, мне», *My* — «мой». Перед am — *I*."
      },
      {
       "a": [
        "She"
       ],
       "why": "Люси говорит о себе — *I*, а после I — am."
      }
     ],
     "other": "Люси говорит о себе. Какое слово значит «я»?",
     "retry": {
      "q": "Hello! ___ am Derek. Nice to meet you.",
      "answers": [
       "I"
      ],
      "why": "Говорю о себе: *I*, всегда с большой буквы.",
      "wrong": [
       {
        "a": [
         "Me",
         "My"
        ],
        "why": "*Me* — «меня, мне», *My* — «мой». Перед am — *I*."
       },
       {
        "a": [
         "He"
        ],
        "why": "Дерек говорит о себе — *I*, а после I — am."
       }
      ],
      "other": "Дерек говорит о себе. Какое слово значит «я»?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новая ученица",
   "hint": "Мальчик, мужчина — *he*; девочка, женщина — *she*; предмет или животное — *it*; много (людей, предметов) — *they*; я и кто-то ещё — *we*.",
   "items": [
    {
     "names": [
      "Nina",
      "Alex"
     ],
     "scene": "Нина — новенькая в классе. На перемене Алекс подходит познакомиться.",
     "lines": [
      {
       "who": 1,
       "t": "Hi! I'm Alex. Are ___ new here?",
       "opts": [
        {
         "t": "you",
         "why": "Алекс обращается к Нине: «ты» — *you*.",
         "ok": true
        },
        {
         "t": "she",
         "why": "*she* — «она», о ком-то третьем. Нине говорим «ты»: *you*."
        },
        {
         "t": "your",
         "why": "*your* — «твой». «Ты» — *you*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, ___ am. My name's Nina.",
       "opts": [
        {
         "t": "I",
         "why": "Нина говорит о себе: *I* am.",
         "ok": true
        },
        {
         "t": "me",
         "why": "*me* — «меня, мне». Перед am — *I*."
        },
        {
         "t": "you",
         "why": "*you* — «ты». Нина говорит о себе: *I*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Nice to meet you! Is that girl your sister?"
      },
      {
       "who": 0,
       "t": "Yes, ___ is. Her name's Polly.",
       "opts": [
        {
         "t": "she",
         "why": "Сестра — девочка: *she*.",
         "ok": true
        },
        {
         "t": "it",
         "why": "*it* — о предмете или животном. О девочке — *she*."
        },
        {
         "t": "he",
         "why": "*he* — о мальчике. Сестра — *she*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And who are those two boys?"
      },
      {
       "who": 0,
       "t": "___ are my cousins, Ben and Max.",
       "opts": [
        {
         "t": "They",
         "why": "Мальчиков двое: *They*.",
         "ok": true
        },
        {
         "t": "He",
         "why": "*He* — об одном мальчике. Их двое: *They*."
        },
        {
         "t": "We",
         "why": "*We* — «мы», вместе с Ниной. О мальчиках — *They*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! And look at that dog! ___ is so big!",
       "opts": [
        {
         "t": "It",
         "why": "Собака — животное: *It*.",
         "ok": true
        },
        {
         "t": "Its",
         "why": "*Its* — «его» (чей?): its tail. Перед глаголом — *It*."
        },
        {
         "t": "They",
         "why": "*They* — о многих. Собака одна: *It*."
        }
       ]
      }
     ],
     "why": "Тебе — you, о себе — I, о девочке — she, о многих — they, о животном — it.",
     "retry": {
      "names": [
       "Kate",
       "Derek"
      ],
      "scene": "Дерек показывает Кейт фото с летних каникул.",
      "lines": [
       {
        "who": 1,
        "t": "Look, Kate! This is my uncle. ___ lives in Scotland.",
        "opts": [
         {
          "t": "He",
          "why": "Дядя — мужчина: *He*.",
          "ok": true
         },
         {
          "t": "She",
          "why": "*She* — о женщине. Дядя — *He*."
         },
         {
          "t": "It",
          "why": "*It* — о предмете или животном. О дяде — *He*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And who's that woman? Is ___ your aunt?",
        "opts": [
         {
          "t": "she",
          "why": "Женщина: *she*.",
          "ok": true
         },
         {
          "t": "her",
          "why": "*her* — «её» (кого? чей?). В вопросе «Она твоя тётя?» нужно «она»: *she*."
         },
         {
          "t": "he",
          "why": "*he* — о мужчине. Женщина — *she*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes. And this is their house. ___ is very old.",
        "opts": [
         {
          "t": "It",
          "why": "Дом — предмет: *It*.",
          "ok": true
         },
         {
          "t": "He",
          "why": "*He* — о мужчине. Дом — предмет: *It*, хотя по-русски «он»."
         },
         {
          "t": "They",
          "why": "*They* — о многих. Дом один: *It*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Wow! Do you often go there with your parents?"
       },
       {
        "who": 1,
        "t": "Yes, ___ go there every summer.",
        "opts": [
         {
          "t": "we",
          "why": "Дерек и его родители — это мы: *we*.",
          "ok": true
         },
         {
          "t": "they",
          "why": "*they* — без Дерека. А он ездит с ними: *we*."
         },
         {
          "t": "us",
          "why": "*us* — «нас, нам». Перед глаголом — *we*."
         }
        ]
       }
      ],
      "why": "О дяде — he, о женщине — she, о доме — it, «я и родители» — we."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди местоимения",
   "hint": "Ищи слова, которые стоят перед глаголом вместо имени: I, you, he, she, it, we, they. my, his, their — это «чей», их не отмечай.",
   "items": [
    {
     "task": "Нажми на все слова, которые стоят вместо имени: I, you, he, she, it, we, they.",
     "text": "My name is Ann, and I am twelve. We live in Kazan. My parents are teachers, and they love their job. We have got a cat, and it is very lazy.",
     "ok": [
      5,
      8,
      17,
      21,
      27
     ],
     "notes": {
      "5": "*I* — «я».",
      "8": "*We* — «мы»: Аня и её семья.",
      "12": "*My* — «мой» (чей?), это не замена имени.",
      "17": "*they* = my parents.",
      "19": "*their* — «их» (чей?), это не замена имени.",
      "21": "*We* — «мы».",
      "27": "*it* = the cat."
     },
     "why": "I, we, they, it стоят перед глаголом вместо имени. My, their — это «чей».",
     "retry": {
      "task": "Нажми на все слова, которые стоят вместо имени: I, you, he, she, it, we, they.",
      "text": "This is my cousin Derek. He is thirteen, and he lives in York. His sister Kate is ten. She has got a dog, and it is very funny. They often play in the park.",
      "ok": [
       5,
       9,
       18,
       24,
       28
      ],
      "notes": {
       "5": "*He* = Derek.",
       "9": "*he* = Derek.",
       "13": "*His* — «его» (чей?), это не замена имени.",
       "18": "*She* = Kate.",
       "24": "*it* = the dog.",
       "28": "*They* = Kate and the dog."
      },
      "why": "He, she, it, they стоят перед глаголом вместо имени. His — это «чей»."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Замени местоимением",
   "say": "Образец: My aunt is a doctor. → She is a doctor.",
   "hint": "Мальчик, мужчина — *he*; девочка, женщина — *she*; предмет или животное — *it*; много (людей, предметов) — *they*; я и кто-то ещё — *we*.",
   "items": [
    {
     "src": "My grandparents live in a village.",
     "answers": [
      "They live in a village."
     ],
     "why": "Бабушка и дедушка — двое: *They*.",
     "wrong": [
      {
       "a": [
        "He live in a village.",
        "She live in a village.",
        "It live in a village."
       ],
       "why": "Их двое — *They*."
      },
      {
       "a": [
        "Their live in a village."
       ],
       "why": "*Their* — «их» (чей?). Перед глаголом — *They*."
      }
     ],
     "other": "Начни так: They …",
     "retry": {
      "src": "The twins are in my class.",
      "answers": [
       "They are in my class."
      ],
      "why": "Близнецов двое: *They*.",
      "wrong": [
       {
        "a": [
         "He are in my class.",
         "It are in my class."
        ],
        "why": "Их двое — *They*."
       },
       {
        "a": [
         "Their are in my class.",
         "There are in my class."
        ],
        "why": "*Their* — «их» (чей?), *There* — «там». «Они» — *They*."
       }
      ],
      "other": "Начни так: They …"
     }
    },
    {
     "src": "This book is very interesting.",
     "answers": [
      "It is very interesting.",
      "It's very interesting."
     ],
     "why": "Книга — предмет: *It*, хотя по-русски «она».",
     "wrong": [
      {
       "a": [
        "She is very interesting."
       ],
       "why": "*She* — только о девочке или женщине. Книга — *It*."
      }
     ],
     "other": "Начни так: It …",
     "retry": {
      "src": "Our flat is on the third floor.",
      "answers": [
       "It is on the third floor.",
       "It's on the third floor."
      ],
      "why": "Квартира — предмет: *It*, хотя по-русски «она».",
      "wrong": [
       {
        "a": [
         "She is on the third floor."
        ],
        "why": "*She* — только о девочке или женщине. Квартира — *It*."
       }
      ],
      "other": "Начни так: It …"
     }
    },
    {
     "src": "My sister and I are good friends.",
     "answers": [
      "We are good friends.",
      "We're good friends."
     ],
     "why": "Сестра и я — это мы: *We*.",
     "wrong": [
      {
       "a": [
        "They are good friends."
       ],
       "why": "*They* — без меня. «Сестра и я» — *We*."
      },
      {
       "a": [
        "Us are good friends."
       ],
       "why": "*Us* — «нас, нам». Перед глаголом — *We*."
      }
     ],
     "other": "Начни так: We …",
     "retry": {
      "src": "Derek and I are cousins.",
      "answers": [
       "We are cousins.",
       "We're cousins."
      ],
      "why": "Дерек и я — это мы: *We*.",
      "wrong": [
       {
        "a": [
         "They are cousins."
        ],
        "why": "*They* — без меня. «Дерек и я» — *We*."
       },
       {
        "a": [
         "Us are cousins."
        ],
        "why": "*Us* — «нас, нам». Перед глаголом — *We*."
       }
      ],
      "other": "Начни так: We …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "Мальчик, мужчина — *he*; девочка, женщина — *she*; предмет или животное — *it*; много (людей, предметов) — *they*; я и кто-то ещё — *we*. *I* — всегда с большой буквы.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "My uncle is a vet. He loves animals.",
       "ok": true,
       "why": "Всё верно: дядя — *He*.",
       "brief": "Дядя — *He*."
      },
      {
       "s": "This is my bike. She is red.",
       "ok": false,
       "why": "Велосипед — предмет: *It* is red.",
       "brief": "Предмет — *It*."
      },
      {
       "s": "My cousin he lives in Kazan.",
       "ok": false,
       "why": "Либо имя, либо местоимение: My cousin lives in Kazan.",
       "brief": "Лишнее *he*."
      },
      {
       "s": "Ann and I are friends. We sit together.",
       "ok": true,
       "why": "Всё верно: Аня и я — *We*.",
       "brief": "Аня и я — *We*."
      },
      {
       "s": "My sister and i like music.",
       "ok": false,
       "why": "*I* всегда с большой буквы: My sister and *I* like music.",
       "brief": "*I* — с большой буквы."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Granny is seventy. She has got a garden.",
        "ok": true,
        "why": "Всё верно: бабушка — *She*.",
        "brief": "Бабушка — *She*."
       },
       {
        "s": "Look at my new watch. He is from Russia.",
        "ok": false,
        "why": "Часы — предмет: *It* is from Russia.",
        "brief": "Предмет — *It*."
       },
       {
        "s": "My parents they are doctors.",
        "ok": false,
        "why": "Либо имя, либо местоимение: My parents are doctors.",
        "brief": "Лишнее *they*."
       },
       {
        "s": "The books are old. They are Grandad's.",
        "ok": true,
        "why": "Всё верно: книг много — *They*.",
        "brief": "Много — *They*."
       },
       {
        "s": "Every day i walk to school.",
        "ok": false,
        "why": "*I* всегда с большой буквы: Every day *I* walk to school.",
        "brief": "*I* — с большой буквы."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Мальчик, мужчина — *he*; девочка, женщина — *she*; предмет или животное — *it*; много (людей, предметов) — *they*; я и кто-то ещё — *we*.",
   "items": [
    {
     "q": "Что можно заменить на *it*? Найди лишнее.",
     "cards": [
      {
       "t": "my bag",
       "why": "Сумка — предмет: *it*."
      },
      {
       "t": "our dog",
       "why": "Собака — животное: *it*."
      },
      {
       "t": "my aunt",
       "why": "Тётя — человек, женщина: *she*, а не it.",
       "ok": true
      },
      {
       "t": "the table",
       "why": "Стол — предмет: *it*."
      },
      {
       "t": "Moscow",
       "why": "Москва — город: *it*."
      }
     ],
     "why": "it — о предметах, животных, городах. Тётя — she.",
     "retry": {
      "q": "Что можно заменить на *it*? Найди лишнее.",
      "cards": [
       {
        "t": "my phone",
        "why": "Телефон — предмет: *it*."
       },
       {
        "t": "the cat",
        "why": "Кошка — животное: *it*."
       },
       {
        "t": "my brother",
        "why": "Брат — человек, мальчик: *he*, а не it.",
        "ok": true
       },
       {
        "t": "the house",
        "why": "Дом — предмет: *it*."
       },
       {
        "t": "London",
        "why": "Лондон — город: *it*."
       }
      ],
      "why": "it — о предметах, животных, городах. Брат — he."
     }
    },
    {
     "q": "Что можно заменить на *they*? Найди лишнее.",
     "cards": [
      {
       "t": "my cousins",
       "why": "Двоюродных много: *they*."
      },
      {
       "t": "the flowers",
       "why": "Цветов много: *they*."
      },
      {
       "t": "Mum and Dad",
       "why": "Мама и папа — двое: *they*."
      },
      {
       "t": "my sister and I",
       "why": "Сестра и я — это мы: *we*, а не they.",
       "ok": true
      }
     ],
     "why": "they — много людей, предметов или животных без меня. Со мной — we.",
     "retry": {
      "q": "Что можно заменить на *they*? Найди лишнее.",
      "cards": [
       {
        "t": "the twins",
        "why": "Близнецов двое: *they*."
       },
       {
        "t": "my books",
        "why": "Книг много: *they*."
       },
       {
        "t": "Kate and Ann",
        "why": "Кейт и Аня — двое: *they*."
       },
       {
        "t": "Dad and I",
        "why": "Папа и я — это мы: *we*, а не they.",
        "ok": true
       }
      ],
      "why": "they — много людей, предметов или животных без меня. Со мной — we."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Мальчик, мужчина — *he*; девочка, женщина — *she*; предмет или животное — *it*; много (людей, предметов) — *they*; я и кто-то ещё — *we*.",
   "items": [
    {
     "s": "This is my phone. She is new.",
     "bad": 4,
     "fix": [
      "It"
     ],
     "why": "Телефон — предмет: *It*.",
     "wrong": [
      {
       "a": [
        "He"
       ],
       "why": "По-русски «он», но по-английски предмет — *It*."
      }
     ],
     "retry": {
      "s": "Look at my new cap. She is green.",
      "bad": 5,
      "fix": [
       "It"
      ],
      "why": "Кепка — предмет: *It*.",
      "wrong": [
       {
        "a": [
         "He"
        ],
        "why": "Кепка — предмет, не человек: *It*."
       }
      ]
     }
    },
    {
     "s": "Kate and Ann are sisters. She are ten.",
     "bad": 5,
     "fix": [
      "They"
     ],
     "why": "Кейт и Аня — двое: *They* are ten.",
     "wrong": [
      {
       "a": [
        "We"
       ],
       "why": "*We* — «мы», вместе со мной. Речь о сёстрах: *They*."
      }
     ],
     "retry": {
      "s": "My uncles are pilots. He fly planes.",
      "bad": 4,
      "fix": [
       "They"
      ],
      "why": "Дядей двое: *They* fly planes.",
      "wrong": [
       {
        "a": [
         "We"
        ],
        "why": "*We* — «мы», вместе со мной. Речь о дядях: *They*."
       }
      ]
     }
    },
    {
     "s": "Me am from Russia.",
     "bad": 0,
     "fix": [
      "I"
     ],
     "why": "Перед глаголом — *I*: I am from Russia.",
     "wrong": [
      {
       "a": [
        "My"
       ],
       "why": "*My* — «мой» (чей?). Перед глаголом — *I*."
      }
     ],
     "retry": {
      "s": "Us are in the same class.",
      "bad": 0,
      "fix": [
       "We"
      ],
      "why": "Перед глаголом — *We*: We are in the same class.",
      "wrong": [
       {
        "a": [
         "Our"
        ],
        "why": "*Our* — «наш» (чей?). Перед глаголом — *We*."
       }
      ]
     }
    }
   ]
  }
 ]
};
