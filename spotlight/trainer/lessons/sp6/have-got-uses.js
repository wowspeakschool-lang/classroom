/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-have-got-uses",
 "grade": 6,
 "group": "10+",
 "module": "Module 1 · Who's who?",
 "topic": "have got",
 "title": "have got: She's got blue eyes. I've got two cousins.",
 "memo": {
  "rule": "С *have got* описываем, *что у кого есть*: глаза, волосы, хвост, а ещё родственников. А *какой* кто-то (высокий, стройный) — говорим с *is*.",
  "table": {
   "head": [
    "Какой? — {b:is}",
    "Что у него есть? — {o:has got}"
   ],
   "rows": [
    [
     "She {b:is} tall.\nОна высокая.",
     "She{o:'s got} long hair.\nУ неё длинные волосы."
    ],
    [
     "He {b:is} slim.\nОн стройный.",
     "He{o:'s got} a beard.\nУ него борода."
    ],
    [
     "The cat {b:is} fat.\nКошка толстая.",
     "It{o:'s got} green eyes.\nУ неё зелёные глаза."
    ],
    [
     "The house {b:is} old.\nДом старый.",
     "It{o:'s got} a red door.\nУ него красная дверь."
    ]
   ]
  },
  "tables": [
   {
    "title": "Семья: кто у меня есть",
    "head": [
     "{g:Есть}",
     "{r:Нет}"
    ],
    "rows": [
     [
      "I{o:'ve got} two cousins.\nУ меня два двоюродных брата.",
      "I {r:haven't got} a sister.\nУ меня нет сестры."
     ],
     [
      "My dad{o:'s got} a brother.\nУ папы есть брат.",
      "He {r:hasn't got} a sister.\nУ него нет сестры."
     ],
     [
      "My grandparents {o:have got} five grandchildren.\nУ бабушки с дедушкой пятеро внуков.",
      "They {r:haven't got} a dog.\nУ них нет собаки."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She is blue eyes.",
    "good": "She's got blue eyes.",
    "why": "Глаза у неё *есть* — has got."
   },
   {
    "bad": "He has got tall.",
    "good": "He is tall.",
    "why": "*Какой* он? — is."
   },
   {
    "bad": "My cat have got a long tail.",
    "good": "My cat has got a long tail.",
    "why": "Кошка одна (it) — *has* got."
   }
  ],
  "remember": "По-русски «у неё голубые глаза» — без глагола. По-английски глагол нужен: She {o:has got} blue eyes.",
  "note": "В разговоре — коротко: she's got, I've got. Но в кратком ответе got не нужен: Has she got a brother? — Yes, she has.",
  "examples": [
   {
    "en": "My aunt is tall and slim. She's got long curly hair.",
    "ru": "Моя тётя высокая и стройная. У неё длинные кудрявые волосы."
   },
   {
    "en": "My grandpa has got grey hair and a moustache.",
    "ru": "У моего дедушки седые волосы и усы."
   },
   {
    "en": "I've got two brothers and a sister.",
    "ru": "У меня два брата и сестра."
   },
   {
    "en": "Our dog has got big ears and a short tail.",
    "ru": "У нашей собаки большие уши и короткий хвост."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "is или has got?",
   "say": "Как продолжить: She is … или She has got …?",
   "hint": "Какой? (tall, short, slim, old) — *is / are*. Что у него есть? (eyes, hair, a beard, a tail, a brother) — *has got / have got*.",
   "items": [
    {
     "cols": [
      "She is …",
      "She's got …"
     ],
     "why": "Слово «какая» (tall, slim) — после is. То, что у неё есть (eyes, hair, a brother), — после has got.",
     "cards": [
      {
       "t": "tall",
       "c": 0,
       "why": "Какая она? Высокая — *She is tall.*"
      },
      {
       "t": "blue eyes",
       "c": 1,
       "why": "Глаза у неё есть — *She's got blue eyes.*"
      },
      {
       "t": "slim",
       "c": 0,
       "why": "Какая она? Стройная — *She is slim.*"
      },
      {
       "t": "curly hair",
       "c": 1,
       "why": "Волосы у неё есть — *She's got curly hair.*"
      },
      {
       "t": "twelve",
       "c": 0,
       "why": "Возраст — с is: *She is twelve.*"
      },
      {
       "t": "a brother",
       "c": 1,
       "why": "Брат у неё есть — *She's got a brother.*"
      },
      {
       "t": "pretty",
       "c": 0,
       "why": "Какая она? Хорошенькая — *She is pretty.*"
      },
      {
       "t": "freckles",
       "c": 1,
       "why": "Веснушки у неё есть — *She's got freckles.*"
      }
     ],
     "retry": {
      "cols": [
       "He is …",
       "He's got …"
      ],
      "why": "Слово «какой» (short, old) — после is. То, что у него есть (a beard, hair, cousins), — после has got.",
      "cards": [
       {
        "t": "short",
        "c": 0,
        "why": "Какой он? Невысокий — *He is short.*"
       },
       {
        "t": "a beard",
        "c": 1,
        "why": "Борода у него есть — *He's got a beard.*"
       },
       {
        "t": "old",
        "c": 0,
        "why": "Какой он? Старый — *He is old.*"
       },
       {
        "t": "dark hair",
        "c": 1,
        "why": "Волосы у него есть — *He's got dark hair.*"
       },
       {
        "t": "thirteen",
        "c": 0,
        "why": "Возраст — с is: *He is thirteen.*"
       },
       {
        "t": "two cousins",
        "c": 1,
        "why": "Двоюродные братья у него есть — *He's got two cousins.*"
       },
       {
        "t": "friendly",
        "c": 0,
        "why": "Какой он? Дружелюбный — *He is friendly.*"
       },
       {
        "t": "a moustache",
        "c": 1,
        "why": "Усы у него есть — *He's got a moustache.*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери глагол",
   "hint": "Какой? (tall, short, slim, old) — *is / are*. Что у него есть? (eyes, hair, a beard, a tail, a brother) — *has got / have got*. Один человек или животное — has got, несколько — have got.",
   "items": [
    {
     "q": "My cousin Mia ___ big brown eyes.",
     "opts": [
      {
       "t": "has got",
       "why": "Глаза у неё есть: *has got*. Mia — она, одна.",
       "ok": true
      },
      {
       "t": "is",
       "why": "«Mia is big brown eyes» — «Миа — большие карие глаза». Нужно *has got*."
      },
      {
       "t": "have got",
       "why": "*have got* — для I, you, we, they. Mia — она: *has got*."
      }
     ],
     "retry": {
      "q": "My little brother ___ red hair and freckles.",
      "opts": [
       {
        "t": "has got",
        "why": "Волосы и веснушки у него есть: *has got*.",
        "ok": true
       },
       {
        "t": "is",
        "why": "«He is red hair» — «он и есть рыжие волосы». Нужно *has got*."
       },
       {
        "t": "have got",
        "why": "*have got* — для I, you, we, they. Брат — he: *has got*."
       }
      ]
     }
    },
    {
     "q": "Our neighbour ___ very tall.",
     "opts": [
      {
       "t": "is",
       "why": "Какой он? Высокий — *is tall*.",
       "ok": true
      },
      {
       "t": "has got",
       "why": "tall — это «какой», а не то, что у него есть. Нужно *is*."
      },
      {
       "t": "have got",
       "why": "tall — это «какой», и с ним нужно *is*."
      }
     ],
     "retry": {
      "q": "My grandma ___ short and very kind.",
      "opts": [
       {
        "t": "is",
        "why": "Какая она? Невысокая и добрая — *is*.",
        "ok": true
       },
       {
        "t": "has got",
        "why": "short, kind — это «какая», а не то, что у неё есть. Нужно *is*."
       },
       {
        "t": "have got",
        "why": "short, kind — это «какая», и с ними нужно *is*."
       }
      ]
     }
    },
    {
     "q": "Rabbits ___ long ears and short tails.",
     "opts": [
      {
       "t": "have got",
       "why": "Кроликов много — they: *have got*.",
       "ok": true
      },
      {
       "t": "has got",
       "why": "*has got* — для одного. Rabbits — их много: *have got*."
      },
      {
       "t": "are",
       "why": "«Кролики — это длинные уши»? Нет: уши у них *есть* — *have got*."
      }
     ],
     "retry": {
      "q": "My bike ___ a basket and a bell.",
      "opts": [
       {
        "t": "has got",
        "why": "Велосипед — it: корзинка у него есть — *has got*.",
        "ok": true
       },
       {
        "t": "have got",
        "why": "*have got* — для I, you, we, they. Велосипед — it: *has got*."
       },
       {
        "t": "is",
        "why": "«Велосипед — это корзинка»? Нет: корзинка у него *есть* — *has got*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Угадай, кто это",
   "say": "Выбери правильный вариант.",
   "hint": "Какой? (tall, short, slim, old) — *is / are*. Что у него есть? (eyes, hair, a beard, a tail, a brother) — *has got / have got*. В кратком ответе got не повторяем.",
   "items": [
    {
     "names": [
      "Sophie",
      "Nick"
     ],
     "scene": "Ник и Софи играют в «Угадай, кто это»: Ник загадал одноклассницу.",
     "lines": [
      {
       "who": 0,
       "t": "Is it a boy or a girl?"
      },
      {
       "who": 1,
       "t": "It's a girl. She ___ tall and slim.",
       "opts": [
        {
         "t": "is",
         "why": "Какая она? Высокая и стройная — *is*.",
         "ok": true
        },
        {
         "t": "has got",
         "why": "tall и slim — это «какая», а не то, что у неё есть. Нужно *is*."
        },
        {
         "t": "have got",
         "why": "tall и slim — это «какая», и с ними нужно *is*."
        }
       ]
      },
      {
       "who": 0,
       "t": "___ she got long hair?",
       "opts": [
        {
         "t": "Has",
         "why": "Волосы у неё есть? — *Has she got…?*",
         "ok": true
        },
        {
         "t": "Is",
         "why": "Is she long hair? — так не говорят. Про волосы — *Has she got…?*"
        },
        {
         "t": "Have",
         "why": "*Have* — для I, you, we, they. С she — *Has*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes. She ___ long curly hair and green eyes.",
       "opts": [
        {
         "t": "'s got",
         "why": "She's got = She has got: волосы и глаза у неё есть.",
         "ok": true
        },
        {
         "t": "is",
         "why": "«She is long hair» — «она и есть длинные волосы». Нужно *'s got*."
        },
        {
         "t": "'ve got",
         "why": "*'ve got* — для I, you, we, they. С she — *'s got*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Has she got glasses?"
      },
      {
       "who": 1,
       "t": "No, she ___.",
       "opts": [
        {
         "t": "hasn't",
         "why": "Краткий ответ: *No, she hasn't.*",
         "ok": true
        },
        {
         "t": "isn't",
         "why": "Вопрос был с Has — и ответ с has: *No, she hasn't.*"
        },
        {
         "t": "hasn't got",
         "why": "В кратком ответе got не нужен: *No, she hasn't.*"
        }
       ]
      },
      {
       "who": 0,
       "t": "Is it Mary?"
      },
      {
       "who": 1,
       "t": "Yes! And Mary ___ a twin brother, Tom. He looks just like her!",
       "opts": [
        {
         "t": "has got",
         "why": "Брат у неё есть — *has got*.",
         "ok": true
        },
        {
         "t": "is",
         "why": "«Mary is a twin brother» — «Мэри — брат-близнец». Нужно *has got*."
        },
        {
         "t": "have got",
         "why": "*have got* — для I, you, we, they. Mary — она: *has got*."
        }
       ]
      }
     ],
     "why": "Какая? — is (tall, slim). Что у неё есть? — has got (hair, eyes, a brother). Краткий ответ: No, she hasn't.",
     "retry": {
      "names": [
       "Max",
       "Ella"
      ],
      "scene": "Элла загадала домашнего питомца одного из одноклассников, Макс угадывает.",
      "lines": [
       {
        "who": 0,
        "t": "Is it a dog?"
       },
       {
        "who": 1,
        "t": "No, it isn't. It's small and it ___ white.",
        "opts": [
         {
          "t": "is",
          "why": "Какой он? Белый — *is white*.",
          "ok": true
         },
         {
          "t": "has got",
          "why": "white — это «какой», а не то, что у него есть. Нужно *is*."
         },
         {
          "t": "have got",
          "why": "white — это «какой», и с ним нужно *is*."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ it got long ears?",
        "opts": [
         {
          "t": "Has",
          "why": "Уши у него есть? — *Has it got…?*",
          "ok": true
         },
         {
          "t": "Is",
          "why": "Is it long ears? — так не говорят. Про уши — *Has it got…?*"
         },
         {
          "t": "Have",
          "why": "*Have* — для I, you, we, they. С it — *Has*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, it ___.",
        "opts": [
         {
          "t": "has",
          "why": "Краткий ответ: *Yes, it has.*",
          "ok": true
         },
         {
          "t": "is",
          "why": "Вопрос был с Has — и ответ с has: *Yes, it has.*"
         },
         {
          "t": "has got",
          "why": "В кратком ответе got не нужен: *Yes, it has.*"
         }
        ]
       },
       {
        "who": 0,
        "t": "And has it got a long tail?"
       },
       {
        "who": 1,
        "t": "No, it hasn't. But it ___ funny pink eyes.",
        "opts": [
         {
          "t": "'s got",
          "why": "Глаза у него есть: it's got = it has got.",
          "ok": true
         },
         {
          "t": "is",
          "why": "«It is pink eyes» — «он и есть розовые глаза». Нужно *'s got*."
         },
         {
          "t": "'ve got",
          "why": "*'ve got* — для I, you, we, they. С it — *'s got*."
         }
        ]
       },
       {
        "who": 0,
        "t": "It's Lily's rabbit, Snowy!"
       }
      ],
      "why": "Какой? — is (small, white). Что у него есть? — has got (ears, eyes). Краткий ответ: Yes, it has."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Моя семья",
   "say": "Впиши has got или have got (можно коротко: 's got, 've got).",
   "hint": "he, she, it, один человек — *has got*. I, you, we, they, несколько человек — *have got*.",
   "items": [
    {
     "q": "My mum ___ two sisters, so I have got two aunts.",
     "answers": [
      "'s got",
      "has got"
     ],
     "why": "Мама — she: *has got*.",
     "wrong": [
      {
       "a": [
        "'ve got",
        "have got"
       ],
       "why": "*have got* — для I, you, we, they. Мама — she: *has got*."
      },
      {
       "a": [
        "is",
        "is got"
       ],
       "why": "«У мамы есть сёстры» — *has got*, а не is."
      }
     ],
     "other": "Мама — она. Что ставим с she?",
     "retry": {
      "q": "My dad ___ a brother. His name is Steve.",
      "answers": [
       "'s got",
       "has got"
      ],
      "why": "Папа — he: *has got*.",
      "wrong": [
       {
        "a": [
         "'ve got",
         "have got"
        ],
        "why": "*have got* — для I, you, we, they. Папа — he: *has got*."
       },
       {
        "a": [
         "is",
         "is got"
        ],
        "why": "«У папы есть брат» — *has got*, а не is."
       }
      ],
      "other": "Папа — он. Что ставим с he?"
     }
    },
    {
     "q": "My grandparents ___ six grandchildren.",
     "answers": [
      "'ve got",
      "have got"
     ],
     "why": "Бабушка и дедушка — they: *have got*.",
     "wrong": [
      {
       "a": [
        "'s got",
        "has got"
       ],
       "why": "*has got* — для he, she, it. Их двое — *have got*."
      },
      {
       "a": [
        "are",
        "are got"
       ],
       "why": "«У них есть внуки» — *have got*, а не are."
      }
     ],
     "other": "Их двое — they. Что ставим с they?",
     "retry": {
      "q": "My aunt and uncle ___ three children.",
      "answers": [
       "'ve got",
       "have got"
      ],
      "why": "Тётя и дядя — they: *have got*.",
      "wrong": [
       {
        "a": [
         "'s got",
         "has got"
        ],
        "why": "*has got* — для he, she, it. Их двое — *have got*."
       },
       {
        "a": [
         "are",
         "are got"
        ],
        "why": "«У них есть дети» — *have got*, а не are."
       }
      ],
      "other": "Их двое — they. Что ставим с they?"
     }
    },
    {
     "q": "I ___ a big family: two brothers, a sister and lots of cousins!",
     "answers": [
      "'ve got",
      "have got"
     ],
     "why": "С I — *have got*.",
     "wrong": [
      {
       "a": [
        "'s got",
        "has got"
       ],
       "why": "*has got* — для he, she, it. С I — *have got*."
      },
      {
       "a": [
        "am",
        "am got"
       ],
       "why": "«У меня есть семья» — *have got*, а не am."
      }
     ],
     "other": "С I — have или has?",
     "retry": {
      "q": "We ___ a cousin in Canada. Her name's Jenny.",
      "answers": [
       "'ve got",
       "have got"
      ],
      "why": "С we — *have got*.",
      "wrong": [
       {
        "a": [
         "'s got",
         "has got"
        ],
        "why": "*has got* — для he, she, it. С we — *have got*."
       },
       {
        "a": [
         "are",
         "are got"
        ],
        "why": "«У нас есть двоюродная сестра» — *have got*, а не are."
       }
      ],
      "other": "С we — have или has?"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Переведи",
   "say": "Соедини русское предложение с английским.",
   "hint": "Там, где по-русски «у него / у неё …», по-английски — has got / have got. «Он высокий» — is.",
   "items": [
    {
     "pairs": [
      {
       "l": "У неё кудрявые волосы.",
       "r": "She's got curly hair.",
       "why": "Волосы у неё есть — *has got*."
      },
      {
       "l": "Она высокая.",
       "r": "She's tall.",
       "why": "Какая? — *is*: She's = She is."
      },
      {
       "l": "У него голубые глаза.",
       "r": "He's got blue eyes.",
       "why": "Глаза у него есть — *has got*."
      },
      {
       "l": "У них есть сын.",
       "r": "They've got a son.",
       "why": "У них есть — *have got*."
      },
      {
       "l": "У собаки длинный хвост.",
       "r": "The dog has got a long tail.",
       "why": "Хвост у неё есть — *has got*."
      },
      {
       "l": "У меня нет брата.",
       "r": "I haven't got a brother.",
       "why": "У меня нет — *haven't got*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "У него борода.",
        "r": "He's got a beard.",
        "why": "Борода у него есть — *has got*."
       },
       {
        "l": "Он стройный.",
        "r": "He's slim.",
        "why": "Какой? — *is*: He's = He is."
       },
       {
        "l": "У неё веснушки.",
        "r": "She's got freckles.",
        "why": "Веснушки у неё есть — *has got*."
       },
       {
        "l": "У нас есть бабушка в Лондоне.",
        "r": "We've got a grandma in London.",
        "why": "У нас есть — *have got*."
       },
       {
        "l": "У кошки зелёные глаза.",
        "r": "The cat has got green eyes.",
        "why": "Глаза у неё есть — *has got*."
       },
       {
        "l": "У неё нет сестры.",
        "r": "She hasn't got a sister.",
        "why": "У неё нет — *hasn't got*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Кто + has got / have got + какое + что: My grandpa has got grey hair.",
   "items": [
    {
     "ru": "У моего дедушки седые волосы и усы.",
     "words": [
      "my",
      "grandpa",
      "has",
      "got",
      "grey",
      "hair",
      "and",
      "a",
      "moustache"
     ],
     "extra": [
      "is"
     ],
     "answer": "My grandpa has got grey hair and a moustache.",
     "alt": [
      "My grandpa has got a moustache and grey hair."
     ],
     "why": "Волосы и усы у него есть — *has got*. Какие волосы (grey) — перед hair.",
     "wrong": [
      {
       "a": "my grandpa has got hair grey and a moustache",
       "why": "Слово «какие» стоит перед hair: *grey hair*."
      }
     ],
     "extraWhy": {
      "is": "«У него седые волосы» — *has got*, is здесь не нужен."
     },
     "other": "Начни с My grandpa has got…",
     "retry": {
      "ru": "У моей сестры длинные светлые волосы.",
      "words": [
       "my",
       "sister",
       "has",
       "got",
       "long",
       "fair",
       "hair"
      ],
      "extra": [
       "is"
      ],
      "answer": "My sister has got long fair hair.",
      "why": "Волосы у неё есть — *has got*. Какие (long fair) — перед hair.",
      "wrong": [
       {
        "a": "my sister has got hair long fair",
        "why": "Слова «какие» стоят перед hair: *long fair hair*."
       }
      ],
      "extraWhy": {
       "is": "«У неё длинные волосы» — *has got*, is здесь не нужен."
      },
      "other": "Начни с My sister has got…"
     }
    },
    {
     "ru": "У Тома есть двоюродная сестра в Москве.",
     "words": [
      "Tom",
      "has",
      "got",
      "a",
      "cousin",
      "in",
      "Moscow"
     ],
     "extra": [
      "have"
     ],
     "answer": "Tom has got a cousin in Moscow.",
     "why": "Том — he: *has got*.",
     "wrong": [
      {
       "a": "Tom has got in Moscow a cousin",
       "why": "Сначала кто у него есть (a cousin), потом где (in Moscow)."
      }
     ],
     "extraWhy": {
      "have": "*have* — для I, you, we, they. Том — he: *has got*."
     },
     "other": "Tom has got + кто + где.",
     "retry": {
      "ru": "У моих родителей есть дом в деревне.",
      "words": [
       "my",
       "parents",
       "have",
       "got",
       "a",
       "house",
       "in",
       "the",
       "country"
      ],
      "extra": [
       "has"
      ],
      "answer": "My parents have got a house in the country.",
      "why": "Родители — they: *have got*.",
      "wrong": [
       {
        "a": "my parents have got in the country a house",
        "why": "Сначала что у них есть (a house), потом где (in the country)."
       }
      ],
      "extraWhy": {
       "has": "*has* — для he, she, it. Родители — they: *have got*."
      },
      "other": "My parents have got + что + где."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи иначе",
   "say": "Перепиши предложение с have got / has got.",
   "hint": "Что у кого-то есть — has got (he, she, it) или have got (I, you, we, they). Можно коротко: 's got, 've got.",
   "items": [
    {
     "src": "Her hair is long and curly.",
     "task": "Начни так: She …",
     "answers": [
      "She has got long curly hair.",
      "She's got long curly hair."
     ],
     "why": "Волосы у неё есть — *She has got long curly hair.*",
     "wrong": [
      {
       "a": [
        "She is long curly hair.",
        "She is got long curly hair."
       ],
       "why": "Волосы у неё *есть* — has got, а не is."
      },
      {
       "a": [
        "She have got long curly hair."
       ],
       "why": "С she — *has got*."
      }
     ],
     "other": "She has got + какие + hair.",
     "retry": {
      "src": "His eyes are blue.",
      "task": "Начни так: He …",
      "answers": [
       "He has got blue eyes.",
       "He's got blue eyes."
      ],
      "why": "Глаза у него есть — *He has got blue eyes.*",
      "wrong": [
       {
        "a": [
         "He is blue eyes.",
         "He is got blue eyes."
        ],
        "why": "Глаза у него *есть* — has got, а не is."
       },
       {
        "a": [
         "He have got blue eyes."
        ],
        "why": "С he — *has got*."
       }
      ],
      "other": "He has got + какие + eyes."
     }
    },
    {
     "src": "My cat's eyes are green.",
     "task": "Начни так: My cat …",
     "answers": [
      "My cat has got green eyes.",
      "My cat's got green eyes."
     ],
     "why": "Глаза у кошки есть — *My cat has got green eyes.*",
     "wrong": [
      {
       "a": [
        "My cat is green eyes."
       ],
       "why": "Глаза у неё *есть* — has got, а не is."
      },
      {
       "a": [
        "My cat have got green eyes."
       ],
       "why": "Кошка одна — *has got*."
      }
     ],
     "other": "My cat has got + какие + eyes.",
     "retry": {
      "src": "The dog's ears are very long.",
      "task": "Начни так: The dog …",
      "answers": [
       "The dog has got very long ears.",
       "The dog's got very long ears."
      ],
      "why": "Уши у собаки есть — *The dog has got very long ears.*",
      "wrong": [
       {
        "a": [
         "The dog is very long ears."
        ],
        "why": "Уши у неё *есть* — has got, а не is."
       },
       {
        "a": [
         "The dog have got very long ears."
        ],
        "why": "Собака одна — *has got*."
       }
      ],
      "other": "The dog has got + какие + ears."
     }
    },
    {
     "src": "There are two children in my aunt's family.",
     "task": "Начни так: My aunt …",
     "answers": [
      "My aunt has got two children.",
      "My aunt's got two children."
     ],
     "why": "Дети у тёти есть — *My aunt has got two children.*",
     "wrong": [
      {
       "a": [
        "My aunt have got two children."
       ],
       "why": "Тётя одна — *has got*."
      },
      {
       "a": [
        "My aunt is two children."
       ],
       "why": "«Тётя — это двое детей»? Нет: дети у неё *есть* — has got."
      }
     ],
     "other": "My aunt has got + кто.",
     "retry": {
      "src": "There are three children in my uncle's family.",
      "task": "Начни так: My uncle …",
      "answers": [
       "My uncle has got three children.",
       "My uncle's got three children."
      ],
      "why": "Дети у дяди есть — *My uncle has got three children.*",
      "wrong": [
       {
        "a": [
         "My uncle have got three children."
        ],
        "why": "Дядя один — *has got*."
       },
       {
        "a": [
         "My uncle is three children."
        ],
        "why": "«Дядя — это трое детей»? Нет: дети у него *есть* — has got."
       }
      ],
      "other": "My uncle has got + кто."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "Какой? (tall, short, slim, old) — *is / are*. Что у него есть? (eyes, hair, a beard, a tail, a brother) — *has got / have got*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "My uncle is tall and he has got a beard.",
       "ok": true,
       "why": "Здесь всё верно: какой — is tall, что есть — has got a beard.",
       "brief": "is tall, has got a beard."
      },
      {
       "s": "My sister is long dark hair.",
       "ok": false,
       "why": "Волосы у неё есть: My sister *has got* long dark hair.",
       "brief": "Волосы — *has got*."
      },
      {
       "s": "I've got three cousins.",
       "ok": true,
       "why": "Здесь всё верно: с I — *'ve got*.",
       "brief": "I've got — верно."
      },
      {
       "s": "Our dog has got very friendly.",
       "ok": false,
       "why": "friendly — «какая»: Our dog *is* very friendly.",
       "brief": "Какая? — *is*."
      },
      {
       "s": "My grandparents has got a big garden.",
       "ok": false,
       "why": "Их двое — *have got*: My grandparents have got a big garden.",
       "brief": "they — *have got*."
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
        "s": "My cousin has got green eyes.",
        "ok": true,
        "why": "Здесь всё верно: глаза у него есть — has got.",
        "brief": "has got eyes — верно."
       },
       {
        "s": "He has got short and slim.",
        "ok": false,
        "why": "short, slim — «какой»: He *is* short and slim.",
        "brief": "Какой? — *is*."
       },
       {
        "s": "My aunt's got two sons.",
        "ok": true,
        "why": "Здесь всё верно: aunt's got = aunt has got.",
        "brief": "'s got = has got."
       },
       {
        "s": "The cat is a long white tail.",
        "ok": false,
        "why": "Хвост у неё есть: The cat *has got* a long white tail.",
        "brief": "Хвост — *has got*."
       },
       {
        "s": "I has got a brother and a sister.",
        "ok": false,
        "why": "С I — *have got*: I have got a brother and a sister.",
        "brief": "С I — *have got*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и выбери правильное.",
   "hint": "Какой? (tall, short, slim, old) — *is / are*. Что у него есть? (eyes, hair, a beard, a tail, a brother) — *has got / have got*.",
   "items": [
    {
     "s": "My best friend Kate is got blue eyes and fair hair.",
     "bad": 4,
     "fix": [
      "has"
     ],
     "why": "Глаза и волосы у неё есть — *has* got.",
     "opts": [
      "has",
      "have",
      "are"
     ],
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "*have* — для I, you, we, they. Кейт — she: *has*."
      },
      {
       "a": [
        "are"
       ],
       "why": "«У неё глаза» — has got, а не are."
      }
     ],
     "pick": {
      "5": "*got* — верно. Ошибка перед ним.",
      "3": "*Kate* — верно."
     },
     "retry": {
      "s": "My grandma is got grey hair.",
      "bad": 2,
      "fix": [
       "has"
      ],
      "why": "Волосы у неё есть: *has* got. 's got тоже значит has got, но is — нет.",
      "opts": [
       "has",
       "have",
       "are"
      ],
      "wrong": [
       {
        "a": [
         "have"
        ],
        "why": "*have* — для I, you, we, they. Бабушка одна — *has*."
       },
       {
        "a": [
         "are"
        ],
        "why": "«У неё седые волосы» — has got, а не are."
       }
      ],
      "pick": {
       "3": "*got* — верно. Ошибка перед ним."
      }
     }
    },
    {
     "s": "My brother has very tall.",
     "bad": 2,
     "fix": [
      "is"
     ],
     "why": "tall — «какой»: My brother *is* very tall.",
     "opts": [
      "is",
      "have",
      "are"
     ],
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "tall — «какой», а не то, что у него есть: *is*."
      },
      {
       "a": [
        "are"
       ],
       "why": "Брат один — *is*, а не are."
      }
     ],
     "pick": {
      "3": "*very* — верно."
     },
     "retry": {
      "s": "Our teacher has young and friendly.",
      "bad": 2,
      "fix": [
       "is"
      ],
      "why": "young, friendly — «какой»: Our teacher *is* young and friendly.",
      "opts": [
       "is",
       "have",
       "are"
      ],
      "wrong": [
       {
        "a": [
         "have"
        ],
        "why": "young, friendly — «какой»: *is*."
       },
       {
        "a": [
         "are"
        ],
        "why": "Учитель один — *is*, а не are."
       }
      ],
      "pick": {
       "3": "*young* — верно."
      }
     }
    },
    {
     "s": "Rabbits has got long ears.",
     "bad": 1,
     "fix": [
      "have"
     ],
     "why": "Кроликов много — *have* got.",
     "opts": [
      "have",
      "are",
      "is"
     ],
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "«У них есть уши» — have got, а не are."
      },
      {
       "a": [
        "is"
       ],
       "why": "Уши у них есть — *have* got."
      }
     ],
     "pick": {
      "2": "*got* — верно. Ошибка перед ним."
     },
     "retry": {
      "s": "My cousins Ann and Kate has got a big dog.",
      "bad": 5,
      "fix": [
       "have"
      ],
      "why": "Энн и Кейт — they: *have* got.",
      "opts": [
       "have",
       "are",
       "is"
      ],
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "«У них есть собака» — have got, а не are."
       },
       {
        "a": [
         "is"
        ],
        "why": "Собака у них есть — *have* got."
       }
      ],
      "pick": {
       "6": "*got* — верно. Ошибка перед ним."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "С has got — то, что у человека есть (глаза, волосы, родственники). Слова «какой» (tall, slim, old) — с is.",
   "items": [
    {
     "q": "Четыре варианта подходят к предложению My uncle's got ___. Какой — нет?",
     "cards": [
      {
       "t": "a beard",
       "why": "My uncle's got a beard — борода у него есть."
      },
      {
       "t": "two sons",
       "why": "My uncle's got two sons — сыновья у него есть."
      },
      {
       "t": "tall",
       "ok": true,
       "why": "tall — «какой». Нужно: My uncle *is* tall."
      },
      {
       "t": "brown eyes",
       "why": "My uncle's got brown eyes — глаза у него есть."
      },
      {
       "t": "a moustache",
       "why": "My uncle's got a moustache — усы у него есть."
      }
     ],
     "why": "a beard, two sons, brown eyes, a moustache — то, что у него есть. tall — «какой», с is.",
     "retry": {
      "q": "Четыре варианта подходят к предложению My aunt's got ___. Какой — нет?",
      "cards": [
       {
        "t": "curly hair",
        "why": "My aunt's got curly hair — волосы у неё есть."
       },
       {
        "t": "slim",
        "ok": true,
        "why": "slim — «какая». Нужно: My aunt *is* slim."
       },
       {
        "t": "a daughter",
        "why": "My aunt's got a daughter — дочь у неё есть."
       },
       {
        "t": "green eyes",
        "why": "My aunt's got green eyes — глаза у неё есть."
       },
       {
        "t": "freckles",
        "why": "My aunt's got freckles — веснушки у неё есть."
       }
      ],
      "why": "curly hair, a daughter, green eyes, freckles — то, что у неё есть. slim — «какая», с is."
     }
    }
   ]
  }
 ]
};
