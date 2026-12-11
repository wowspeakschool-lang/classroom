/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-reflexive-pronouns",
 "grade": 11,
 "group": "10+",
 "module": "Module 4 · Danger!",
 "topic": "Reflexive pronouns",
 "title": "myself … themselves: cut himself, by myself",
 "video": "10+/10+/Reflexive pronouns/Reflexive pronouns.mp4",
 "memo": {
  "rule": "Человек делает что-то *с самим собой* — после глагола ставим слово на {b:‑self} (один) или {o:‑selves} (много): Tom cut {b:himself} — Том порезался. *by myself* — «сам, в одиночку».",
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
     "Don't cut {b:yourself}!\nНе порежься!"
    ],
    [
     "he",
     "him{b:self}",
     "Tom burnt {b:himself}.\nТом обжёгся."
    ],
    [
     "she",
     "her{b:self}",
     "She dried {b:herself}.\nОна вытерлась."
    ],
    [
     "it",
     "it{b:self}",
     "The bird hurt {b:itself}.\nПтица поранилась."
    ],
    [
     "we",
     "our{o:selves}",
     "We enjoyed {o:ourselves}.\nМы хорошо провели время."
    ],
    [
     "you\n(много)",
     "your{o:selves}",
     "Introduce {o:yourselves}!\nПредставьтесь!"
    ],
    [
     "they",
     "them{o:selves}",
     "They laughed at {o:themselves}.\nОни посмеялись над собой."
    ]
   ]
  },
  "tables": [
   {
    "title": "Сам себя или другого?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{b:Себя}",
      "Jack looked at {b:himself} in the mirror.\nДжек посмотрел на себя в зеркало."
     ],
     [
      "Другого",
      "Jack looked at {o:him}.\nДжек посмотрел на него (на другого)."
     ]
    ]
   },
   {
    "title": "by + ‑self = «сам, в одиночку»",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "by {b:myself}",
      "I went to the doctor's by {b:myself}.\nЯ сходил к врачу сам (один)."
     ],
     [
      "by {o:themselves}",
      "They built the hut by {o:themselves}.\nОни построили шалаш сами."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He cut hisself.",
    "good": "He cut himself.",
    "why": "Слова *hisself* нет — только *himself*."
   },
   {
    "bad": "They enjoyed theirselves.",
    "good": "They enjoyed themselves.",
    "why": "Слова *theirselves* нет — только *themselves*."
   },
   {
    "bad": "I did it by me.",
    "good": "I did it by myself.",
    "why": "«Сам, один» — *by myself*."
   }
  ],
  "remember": "Один человек — {b:‑self}, много — {o:‑selves}. he → {b:himself}, they → {o:themselves} (не hisself, не theirselves).",
  "note": "Глаголы, после которых часто стоит ‑self: hurt, cut, burn, enjoy, introduce, behave, dry, teach, look at, laugh at.",
  "examples": [
   {
    "en": "He cut himself while he was chopping vegetables.",
    "ru": "Он порезался, когда резал овощи."
   },
   {
    "en": "Be careful! Don't burn yourself.",
    "ru": "Осторожно! Не обожгись."
   },
   {
    "en": "The climbers taught themselves first aid.",
    "ru": "Альпинисты сами научились оказывать первую помощь."
   },
   {
    "en": "My grandad lives by himself.",
    "ru": "Мой дедушка живёт один."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Кто → сам себя",
   "hint": "I → my-, you → your-, he → him-, she → her-, it → it-, we → our-, they → them-. Много — -selves.",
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
       "why": "we — много: *ourselves*."
      },
      {
       "l": "they",
       "r": "themselves",
       "why": "they → *themselves* (не theirselves)."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "you (один человек)",
        "r": "yourself",
        "why": "Один человек — *yourself*."
       },
       {
        "l": "you (несколько человек)",
        "r": "yourselves",
        "why": "Несколько человек — *yourselves*."
       },
       {
        "l": "it",
        "r": "itself",
        "why": "it → *itself*."
       },
       {
        "l": "he",
        "r": "himself",
        "why": "he → *himself* (не hisself)."
       },
       {
        "l": "we",
        "r": "ourselves",
        "why": "we — много: *ourselves*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужное слово",
   "hint": "Кто делает — тот и «сам себя»: you (один) → yourself, you (много) → yourselves. him / you без -self — это другой человек.",
   "items": [
    {
     "q": "Be careful with that knife, Tom, or you'll cut ___!",
     "opts": [
      {
       "t": "yourself",
       "ok": true,
       "why": "Том — один человек: *yourself*."
      },
      {
       "t": "yourselves",
       "why": "*yourselves* — когда людей несколько. Том один: *yourself*."
      },
      {
       "t": "you",
       "why": "Порежешь сам себя — нужно *yourself*: you'll cut yourself."
      }
     ],
     "retry": {
      "q": "Kids, don't burn ___ — the pan is very hot!",
      "opts": [
       {
        "t": "yourselves",
        "ok": true,
        "why": "Обращаемся к нескольким детям: *yourselves*."
       },
       {
        "t": "yourself",
        "why": "*yourself* — один человек, а kids — их несколько: *yourselves*."
       },
       {
        "t": "you",
        "why": "Обожжёте сами себя — нужно *yourselves*."
       }
      ]
     }
    },
    {
     "q": "The little bird hurt ___ when it flew into the window.",
     "opts": [
      {
       "t": "itself",
       "ok": true,
       "why": "Птица — it: *itself*."
      },
      {
       "t": "it",
       "why": "Птица поранила саму себя — нужно *itself*."
      },
      {
       "t": "itselves",
       "why": "Слова *itselves* нет. it → *itself*."
      }
     ],
     "retry": {
      "q": "My grandad fell in the garden and hurt ___.",
      "opts": [
       {
        "t": "himself",
        "ok": true,
        "why": "Дедушка — he: *himself*."
       },
       {
        "t": "hisself",
        "why": "Слова *hisself* нет — только *himself*."
       },
       {
        "t": "him",
        "why": "*him* — другой человек. Дедушка ушибся сам: *himself*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово на -self / -selves",
   "hint": "Смотри, кто делает: Mark → himself, Lucy → herself, we → ourselves, you two → yourselves.",
   "items": [
    {
     "q": "Mark burnt ___ on the hot stove.",
     "answers": [
      "himself"
     ],
     "why": "Mark — he: *himself*.",
     "wrong": [
      {
       "a": [
        "hisself"
       ],
       "why": "Слова *hisself* нет — только *himself*."
      },
      {
       "a": [
        "him"
       ],
       "why": "*him* — другой человек. Марк обжёгся сам: *himself*."
      },
      {
       "a": [
        "herself"
       ],
       "why": "Mark — мальчик: *himself*."
      }
     ],
     "other": "Одно слово на -self.",
     "retry": {
      "q": "Lucy hurt ___ during the PE lesson.",
      "answers": [
       "herself"
      ],
      "why": "Lucy — she: *herself*.",
      "wrong": [
       {
        "a": [
         "her"
        ],
        "why": "*her* — другой человек. Люси ушиблась сама: *herself*."
       },
       {
        "a": [
         "himself"
        ],
        "why": "Lucy — девочка: *herself*."
       },
       {
        "a": [
         "herselves"
        ],
        "why": "Люси одна: *herself*, без -ves."
       }
      ],
      "other": "Одно слово на -self."
     }
    },
    {
     "q": "We introduced ___ to our new neighbours.",
     "answers": [
      "ourselves"
     ],
     "why": "we → *ourselves*.",
     "wrong": [
      {
       "a": [
        "ourself"
       ],
       "why": "we — нас несколько: *ourselves*."
      },
      {
       "a": [
        "us"
       ],
       "why": "*us* — «нас» (других). Мы представились сами: *ourselves*."
      }
     ],
     "other": "Одно слово на -selves.",
     "retry": {
      "q": "Did you two enjoy ___ at the party?",
      "answers": [
       "yourselves"
      ],
      "why": "you two — несколько человек: *yourselves*.",
      "wrong": [
       {
        "a": [
         "yourself"
        ],
        "why": "you two — двое: *yourselves*."
       },
       {
        "a": [
         "you"
        ],
        "why": "Хорошо провели время сами — *yourselves*."
       }
      ],
      "other": "Одно слово на -selves."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что случилось?",
   "hint": "Я сам — myself, они сами — themselves. «Сам, один» — by myself (не by me).",
   "items": [
    {
     "names": [
      "Emma",
      "Jack"
     ],
     "scene": "Эмма видит у Джека повязку на руке.",
     "lines": [
      {
       "who": 0,
       "t": "Jack! What happened to your arm?"
      },
      {
       "who": 1,
       "t": "I fell off my skateboard and hurt ___.",
       "opts": [
        {
         "t": "myself",
         "ok": true,
         "why": "I → *myself*: I hurt myself."
        },
        {
         "t": "me",
         "why": "«Ушибся сам» — нужно *myself*, а не me."
        },
        {
         "t": "himself",
         "why": "*himself* — о нём. Джек говорит о себе: *myself*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! Did your brother take you to the doctor's?"
      },
      {
       "who": 1,
       "t": "No, he was out. I went by ___.",
       "opts": [
        {
         "t": "myself",
         "ok": true,
         "why": "«Сам, один» — *by myself*."
        },
        {
         "t": "me",
         "why": "«Сам, один» — *by myself*, а не by me."
        },
        {
         "t": "my own",
         "why": "*on my own* — бывает, а *by my own* — нет. Нужно: by myself."
        }
       ]
      },
      {
       "who": 0,
       "t": "Poor you! My little sisters are always hurting ___ too.",
       "opts": [
        {
         "t": "themselves",
         "ok": true,
         "why": "sisters — они: *themselves*."
        },
        {
         "t": "theirselves",
         "why": "Слова *theirselves* нет — только *themselves*."
        },
        {
         "t": "them",
         "why": "*them* — других. Сестрёнки ушибаются сами: *themselves*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Tell them to be careful!"
      }
     ],
     "why": "hurt myself — сам ушибся; by myself — сам, один; themselves — не theirselves.",
     "retry": {
      "names": [
       "Ann",
       "Tom"
      ],
      "scene": "Энн рассказывает Тому, как готовила обед.",
      "lines": [
       {
        "who": 0,
        "t": "Look at my finger! I burnt ___ while I was cooking.",
        "opts": [
         {
          "t": "myself",
          "ok": true,
          "why": "I → *myself*: I burnt myself."
         },
         {
          "t": "me",
          "why": "«Обожглась сама» — нужно *myself*, а не me."
         },
         {
          "t": "herself",
          "why": "*herself* — о ней. Энн говорит о себе: *myself*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Did you make the whole lunch by ___?",
        "opts": [
         {
          "t": "yourself",
          "ok": true,
          "why": "Энн одна: *by yourself*."
         },
         {
          "t": "you",
          "why": "«Сама, одна» — *by yourself*, а не by you."
         },
         {
          "t": "yourselves",
          "why": "*yourselves* — когда людей несколько. Энн одна: *yourself*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes! My parents say we should teach ___ to cook.",
        "opts": [
         {
          "t": "ourselves",
          "ok": true,
          "why": "we → *ourselves*."
         },
         {
          "t": "us",
          "why": "*us* — «нас» (других). Научиться самим — *ourselves*."
         },
         {
          "t": "ourself",
          "why": "we — нас несколько: *ourselves*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Good idea. But be careful next time!"
       }
      ],
      "why": "burnt myself — сама обожглась; by yourself — сама, одна; teach ourselves — научиться самим."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди «сам себя» и «сам»",
   "hint": "Ищи слова на -self / -selves. him, her, them без -self — это другие люди.",
   "items": [
    {
     "task": "Нажми на все слова со значением «сам себя» или «сам, один».",
     "text": "Jack fell off his bike and hurt himself. His sister helped him up. Then she cut herself on some broken glass! Their mum took them to hospital by herself.",
     "ok": [
      7,
      16,
      28
     ],
     "notes": {
      "11": "*him* — Джек для сестры другой человек, это не «сам себя».",
      "24": "*them* — дети, их везёт мама. Это не «сам себя»."
     },
     "why": "hurt himself — ушибся сам; cut herself — порезалась сама; by herself — мама одна, без помощи. him и them — другие люди.",
     "retry": {
      "task": "Нажми на все слова со значением «сам себя» или «сам, один».",
      "text": "Dan cut himself while he was cooking. His mum put a plaster on it. Then the cat burnt itself near the fire! In the end, Dan made dinner by himself.",
      "ok": [
       2,
       18,
       29
      ],
      "notes": {
       "13": "*it* — это порез, а не «сам себя».",
       "4": "*he* — просто «он», без -self."
      },
      "why": "cut himself — порезался сам; burnt itself — кот обжёгся сам; by himself — Дэн сам, один."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с by + -self",
   "hint": "alone = by + -self: I → by myself, she → by herself, they → by themselves.",
   "items": [
    {
     "src": "I painted my room alone.",
     "task": "Замени alone на by + -self.",
     "answers": [
      "I painted my room by myself."
     ],
     "why": "I → *by myself*: I painted my room by myself.",
     "wrong": [
      {
       "a": [
        "I painted my room by me."
       ],
       "why": "«Сам, один» — *by myself*, а не by me."
      },
      {
       "a": [
        "I painted my room by himself."
       ],
       "why": "Говорит I — значит, *myself*."
      }
     ],
     "other": "I painted my room by …",
     "retry": {
      "src": "Sally travelled to London alone.",
      "task": "Замени alone на by + -self.",
      "answers": [
       "Sally travelled to London by herself."
      ],
      "why": "Sally — she: *by herself*.",
      "wrong": [
       {
        "a": [
         "Sally travelled to London by her."
        ],
        "why": "«Сама, одна» — *by herself*, а не by her."
       },
       {
        "a": [
         "Sally travelled to London by himself."
        ],
        "why": "Sally — девочка: *herself*."
       }
      ],
      "other": "Sally travelled to London by …"
     }
    },
    {
     "src": "My grandparents live alone.",
     "task": "Замени alone на by + -self.",
     "answers": [
      "My grandparents live by themselves."
     ],
     "why": "grandparents — они: *by themselves*.",
     "wrong": [
      {
       "a": [
        "My grandparents live by theirselves."
       ],
       "why": "Слова *theirselves* нет — только *themselves*."
      },
      {
       "a": [
        "My grandparents live by themself."
       ],
       "why": "Бабушка и дедушка — их двое: *themselves*."
      }
     ],
     "other": "My grandparents live by …",
     "retry": {
      "src": "We built the treehouse alone.",
      "task": "Замени alone на by + -self.",
      "answers": [
       "We built the treehouse by ourselves."
      ],
      "why": "we → *by ourselves*.",
      "wrong": [
       {
        "a": [
         "We built the treehouse by ourself."
        ],
        "why": "we — нас несколько: *ourselves*."
       },
       {
        "a": [
         "We built the treehouse by us."
        ],
        "why": "«Сами» — *by ourselves*, а не by us."
       }
      ],
      "other": "We built the treehouse by …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Правильные формы: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves.",
   "items": [
    {
     "q": "Какого слова в английском нет?",
     "cards": [
      {
       "t": "myself",
       "why": "Есть: I → myself."
      },
      {
       "t": "yourself",
       "why": "Есть: you (один) → yourself."
      },
      {
       "t": "hisself",
       "why": "Такого слова нет: he → *himself*.",
       "ok": true
      },
      {
       "t": "herself",
       "why": "Есть: she → herself."
      },
      {
       "t": "ourselves",
       "why": "Есть: we → ourselves."
      }
     ],
     "why": "Лишнее — hisself: правильно himself.",
     "retry": {
      "q": "Какого слова в английском нет?",
      "cards": [
       {
        "t": "themselves",
        "why": "Есть: they → themselves."
       },
       {
        "t": "itself",
        "why": "Есть: it → itself."
       },
       {
        "t": "theirselves",
        "why": "Такого слова нет: they → *themselves*.",
        "ok": true
       },
       {
        "t": "yourselves",
        "why": "Есть: you (много) → yourselves."
       },
       {
        "t": "himself",
        "why": "Есть: he → himself."
       }
      ],
      "why": "Лишнее — theirselves: правильно themselves."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Кто делает + глагол + слово на -self.",
   "items": [
    {
     "ru": "Он сам научился плавать.",
     "words": [
      "he",
      "taught",
      "himself",
      "to",
      "swim"
     ],
     "answer": "He taught himself to swim.",
     "why": "he → *himself*: He taught himself to swim.",
     "extra": [
      "him"
     ],
     "extraWhy": {
      "him": "*him* — другой человек. Научился сам — himself."
     },
     "other": "Начни с He taught …",
     "retry": {
      "ru": "Мы представились учителю.",
      "words": [
       "we",
       "introduced",
       "ourselves",
       "to",
       "the",
       "teacher"
      ],
      "answer": "We introduced ourselves to the teacher.",
      "why": "we → *ourselves*: We introduced ourselves.",
      "extra": [
       "us"
      ],
      "extraWhy": {
       "us": "*us* — «нас» (других). Представились сами — ourselves."
      },
      "other": "Начни с We introduced …"
     }
    },
    {
     "ru": "Дети хорошо провели время в лагере.",
     "words": [
      "the",
      "children",
      "enjoyed",
      "themselves",
      "at",
      "the",
      "camp"
     ],
     "answer": "The children enjoyed themselves at the camp.",
     "why": "children — они: *themselves*.",
     "extra": [
      "them"
     ],
     "extraWhy": {
      "them": "*them* — других. Дети веселились сами — themselves."
     },
     "other": "Начни с The children enjoyed …",
     "retry": {
      "ru": "Она посмотрела на себя в зеркало.",
      "words": [
       "she",
       "looked",
       "at",
       "herself",
       "in",
       "the",
       "mirror"
      ],
      "answer": "She looked at herself in the mirror.",
      "why": "she → *herself*: looked at herself.",
      "extra": [
       "her"
      ],
      "extraWhy": {
       "her": "*her* — другая девочка. На себя — herself."
      },
      "other": "Начни с She looked at …"
     },
     "alt": [
      "At the camp the children enjoyed themselves."
     ]
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Нажми на неверное слово и впиши правильное. Нет слов hisself и theirselves; «на себя» — -self.",
   "items": [
    {
     "s": "The children enjoyed theirselves at the summer camp.",
     "bad": 3,
     "fix": [
      "themselves"
     ],
     "why": "Слова theirselves нет — только *themselves*.",
     "wrong": [
      {
       "a": [
        "themself"
       ],
       "why": "Детей много: *themselves*."
      }
     ],
     "pick": {
      "2": "*enjoyed* на месте. Ошибка в слове после него."
     },
     "retry": {
      "s": "He taught hisself to play the guitar.",
      "bad": 2,
      "fix": [
       "himself"
      ],
      "why": "Слова hisself нет — только *himself*.",
      "wrong": [
       {
        "a": [
         "him"
        ],
        "why": "*him* — другой человек. Научился сам — *himself*."
       }
      ],
      "pick": {
       "1": "*taught* на месте. Ошибка в слове после него."
      }
     }
    },
    {
     "s": "Look at you in the mirror — you're covered in mud!",
     "bad": 2,
     "fix": [
      "yourself"
     ],
     "why": "Посмотри на себя — *yourself*.",
     "wrong": [
      {
       "a": [
        "yourselves"
       ],
       "why": "Обращаемся к одному человеку: *yourself*."
      }
     ],
     "pick": {
      "7": "*you're* на месте. Ошибка раньше: «на себя» — yourself."
     },
     "retry": {
      "s": "I looked at me in the shop window.",
      "bad": 3,
      "fix": [
       "myself"
      ],
      "why": "На себя — *myself*.",
      "wrong": [
       {
        "a": [
         "mine"
        ],
        "why": "*mine* — «мой». На себя — *myself*."
       }
      ],
      "pick": {
       "1": "*looked* на месте. Ошибка в слове после at."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Один — -self, много — -selves. Нет hisself, theirselves. «Сам, один» — by myself.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "Tom cut himself while he was chopping vegetables.",
       "ok": true,
       "why": "Верно: Tom — he: himself.",
       "brief": "Да: himself."
      },
      {
       "s": "I did my homework by me.",
       "ok": false,
       "why": "«Сам» — *by myself*: I did my homework by myself.",
       "brief": "Нужно: by myself."
      },
      {
       "s": "The girls laughed at themselves.",
       "ok": true,
       "why": "Верно: girls — они: themselves.",
       "brief": "Да: themselves."
      },
      {
       "s": "We hurt ourself playing football.",
       "ok": false,
       "why": "we — нас несколько: *ourselves*.",
       "brief": "Нужно: ourselves."
      },
      {
       "s": "She dried herself with a towel.",
       "ok": true,
       "why": "Верно: she — herself.",
       "brief": "Да: herself."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "himself, themselves, herself — верно. by me и ourself — ошибки.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Ben looked at himself in the mirror.",
        "ok": true,
        "why": "Верно: Ben — he: himself.",
        "brief": "Да: himself."
       },
       {
        "s": "My little brother made his bed by hisself.",
        "ok": false,
        "why": "Слова hisself нет: *by himself*.",
        "brief": "Нужно: by himself."
       },
       {
        "s": "Be careful, Jane, or you'll burn yourselves!",
        "ok": false,
        "why": "Джейн одна: *yourself*.",
        "brief": "Нужно: yourself."
       },
       {
        "s": "The kids behaved themselves at the museum.",
        "ok": true,
        "why": "Верно: kids — они: themselves.",
        "brief": "Да: themselves."
       },
       {
        "s": "Our dog hurt itself on a nail.",
        "ok": true,
        "why": "Верно: dog — it: itself.",
        "brief": "Да: itself."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "himself, themselves, itself — верно. hisself нет; Джейн одна — yourself."
     }
    }
   ]
  }
 ]
};
