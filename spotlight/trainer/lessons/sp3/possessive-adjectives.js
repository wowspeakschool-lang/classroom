/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-possessive-adjectives",
 "grade": 3,
 "group": "7-9",
 "module": "Module 2 · Family moments",
 "topic": "Possessive adjectives",
 "title": "my, your, his, her, its, our, their",
 "video": "7+/Possessive adjectives+extended family 2.mp4",
 "memo": {
  "rule": "Чтобы сказать, *чей* это, ставим перед словом: {p:my, your, his, her, its, our, their}.",
  "table": {
   "head": [
    "Кто?",
    "Чей?",
    "Пример"
   ],
   "rows": [
    [
     "I\nя",
     "{p:my}\nмой, моя",
     "{p:my} mummy\nмоя мама"
    ],
    [
     "you\nты, вы",
     "{p:your}\nтвой, ваш",
     "{p:your} brother\nтвой брат"
    ],
    [
     "he\nон",
     "{p:his}\nего",
     "{p:his} uncle\nего дядя"
    ],
    [
     "she\nона",
     "{p:her}\nеё",
     "{p:her} aunt\nеё тётя"
    ],
    [
     "it\nживотное, предмет",
     "{p:its}\nего, её",
     "{p:its} tail\nего хвост"
    ],
    [
     "we\nмы",
     "{p:our}\nнаш, наша",
     "{p:our} grandma\nнаша бабушка"
    ],
    [
     "they\nони",
     "{p:their}\nих",
     "{p:their} grandpa\nих дедушка"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "This is my uncle. Her name is Bill.",
    "good": "This is my uncle. His name is Bill.",
    "why": "Дядя — «он»: *his*."
   },
   {
    "bad": "What's you name?",
    "good": "What's your name?",
    "why": "«Твоё» — *your*, а не you."
   },
   {
    "bad": "They love they grandma.",
    "good": "They love their grandma.",
    "why": "«Их» — *their*, а не they."
   }
  ],
  "remember": "Он — {p:his}, она — {p:her}, животное или предмет — {p:its}. Слово «чей?» стоит *перед* словом: {p:my} aunt, {p:our} cat.",
  "note": "*your* — и «твой», и «ваш». По-русски часто говорим «свой»: They love *their* grandma. — Они любят свою бабушку.",
  "examples": [
   {
    "en": "This is my family.",
    "ru": "Это моя семья."
   },
   {
    "en": "He's my uncle. His name is Bill.",
    "ru": "Это мой дядя. Его зовут Билл."
   },
   {
    "en": "She's my aunt. Her name is Mary.",
    "ru": "Это моя тётя. Её зовут Мэри."
   },
   {
    "en": "Look at our cat! Its tail is long.",
    "ru": "Посмотри на нашего кота! У него длинный хвост."
   },
   {
    "en": "We love our grandma.",
    "ru": "Мы любим нашу бабушку."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Кто — чей? Соедини",
   "say": "Найди каждому слову пару.",
   "hint": "Вспомни пример: I — *my* (я — мой). У каждого слова слева есть своё слово «чей?» справа.",
   "items": [
    {
     "pairs": [
      {
       "l": "I",
       "r": "my",
       "why": "I — я, *my* — мой."
      },
      {
       "l": "you",
       "r": "your",
       "why": "you — ты, *your* — твой."
      },
      {
       "l": "he",
       "r": "his",
       "why": "he — он, *his* — его."
      },
      {
       "l": "she",
       "r": "her",
       "why": "she — она, *her* — её."
      },
      {
       "l": "it",
       "r": "its",
       "why": "it — животное или предмет, *its* — его, её."
      },
      {
       "l": "they",
       "r": "their",
       "why": "they — они, *their* — их."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Larry",
        "r": "his",
        "why": "Ларри — мальчик, «он»: *his* (его)."
       },
       {
        "l": "Lulu",
        "r": "her",
        "why": "Лулу — девочка, «она»: *her* (её)."
       },
       {
        "l": "the house",
        "r": "its",
        "why": "Дом — предмет, *it*: *its* (его)."
       },
       {
        "l": "Lulu and I",
        "r": "our",
        "why": "Лулу и я — это «мы»: *our* (наш)."
       },
       {
        "l": "Grandma and Grandpa",
        "r": "their",
        "why": "Бабушка и дедушка — «они»: *their* (их)."
       },
       {
        "l": "I",
        "r": "my",
        "why": "I — я, *my* — мой."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Семейное фото",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Кто говорит и про кого? Мой — *my*, твой — *your*, его — *his*, её — *her*, у животного или предмета — *its*, их — *their*.",
   "items": [
    {
     "names": [
      "Larry",
      "Tom"
     ],
     "scene": "Ларри показывает другу Тому фото своей семьи.",
     "lines": [
      {
       "who": 0,
       "t": "Look, Tom! This is a photo of ___ family.",
       "opts": [
        {
         "t": "my",
         "ok": true,
         "why": "Ларри говорит про свою семью — «моя семья»: *my* family."
        },
        {
         "t": "your",
         "why": "*your* — «твой». Но это семья Ларри, он говорит «моя»: *my* family."
        },
        {
         "t": "I",
         "why": "*I* — «я». А нужно «моя семья»: *my* family."
        }
       ]
      },
      {
       "who": 1,
       "t": "Who's this man?"
      },
      {
       "who": 0,
       "t": "He's my uncle. ___ name is Bill.",
       "opts": [
        {
         "t": "His",
         "ok": true,
         "why": "Дядя — «он»: *His* name is Bill."
        },
        {
         "t": "Her",
         "why": "*Her* — «её», про женщину или девочку. Дядя — «он»: *His*."
        },
        {
         "t": "Its",
         "why": "*Its* — про животное или предмет. Дядя — «он»: *His*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And who's this woman?"
      },
      {
       "who": 0,
       "t": "She's my aunt. ___ name is Mary.",
       "opts": [
        {
         "t": "Her",
         "ok": true,
         "why": "Тётя — «она»: *Her* name is Mary."
        },
        {
         "t": "His",
         "why": "*His* — «его», про мужчину или мальчика. Тётя — «она»: *Her*."
        },
        {
         "t": "She",
         "why": "*She* — «она». А нужно «её имя»: *Her* name."
        }
       ]
      },
      {
       "who": 1,
       "t": "Is that ___ cat, Larry?",
       "opts": [
        {
         "t": "your",
         "ok": true,
         "why": "Том спрашивает Ларри — «твой кот?»: *your* cat."
        },
        {
         "t": "you",
         "why": "*you* — «ты». А нужно «твой кот»: *your* cat."
        },
        {
         "t": "my",
         "why": "*my* — «мой». Но кот не Тома, а Ларри. Том спрашивает: «твой кот?» — *your*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes! Look, ___ tail is very long!",
       "opts": [
        {
         "t": "its",
         "ok": true,
         "why": "Кот — животное, *it*. «Его хвост» — *its* tail."
        },
        {
         "t": "it",
         "why": "*it* — «он, оно». А нужно «его хвост»: *its* tail."
        },
        {
         "t": "their",
         "why": "*their* — «их», когда их много. Кот один — *its* tail."
        }
       ]
      }
     ],
     "why": "Я — *my*, ты — *your*, он — *his*, она — *her*, животное или предмет — *its*.",
     "retry": {
      "names": [
       "Lulu",
       "Nanny Shine"
      ],
      "scene": "Лулу рассказывает Нэнни Шайн про свою семью.",
      "lines": [
       {
        "who": 0,
        "t": "Nanny Shine, this is ___ grandma.",
        "opts": [
         {
          "t": "my",
          "ok": true,
          "why": "Лулу говорит про свою бабушку — «моя бабушка»: *my* grandma."
         },
         {
          "t": "your",
          "why": "*your* — «твой». Но это бабушка Лулу, она говорит «моя»: *my* grandma."
         },
         {
          "t": "I",
          "why": "*I* — «я». А нужно «моя бабушка»: *my* grandma."
         }
        ]
       },
       {
        "who": 1,
        "t": "She's lovely! What's ___ name?",
        "opts": [
         {
          "t": "her",
          "ok": true,
          "why": "Бабушка — «она»: What's *her* name?"
         },
         {
          "t": "his",
          "why": "*his* — «его», про мужчину или мальчика. Бабушка — «она»: *her*."
         },
         {
          "t": "she",
          "why": "*she* — «она». А нужно «её имя»: *her* name."
         }
        ]
       },
       {
        "who": 0,
        "t": "Betty! And these are my cousins. ___ names are Sam and Kim.",
        "opts": [
         {
          "t": "Their",
          "ok": true,
          "why": "Двоюродных братьев и сестёр двое — «они». «Их имена» — *Their* names."
         },
         {
          "t": "They",
          "why": "*They* — «они». А нужно «их имена»: *Their* names."
         },
         {
          "t": "Our",
          "why": "*Our* — «наш». Лулу говорит про имена кузенов — «их имена»: *Their* names."
         }
        ]
       },
       {
        "who": 1,
        "t": "And is that ___ dog, Lulu?",
        "opts": [
         {
          "t": "your",
          "ok": true,
          "why": "Нэнни Шайн спрашивает Лулу — «твоя собака?»: *your* dog."
         },
         {
          "t": "you",
          "why": "*you* — «ты». А нужно «твоя собака»: *your* dog."
         },
         {
          "t": "my",
          "why": "*my* — «моя». Но собака не Нэнни Шайн, а Лулу: «твоя собака?» — *your*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes! Look, ___ ears are so big!",
        "opts": [
         {
          "t": "its",
          "ok": true,
          "why": "Собака — животное, *it*. «Её уши» — *its* ears."
         },
         {
          "t": "it",
          "why": "*it* — «она, оно». А нужно «её уши»: *its* ears."
         },
         {
          "t": "their",
          "why": "*their* — «их», когда их много. Собака одна — *its* ears."
         }
        ]
       }
      ],
      "why": "Я — *my*, ты — *your*, она — *her*, они — *their*, животное — *its*."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "His, her или its?",
   "say": "Про кого скажем his, про кого her, а про что its?",
   "hint": "Если это «он» — *his*. Если «она» — *her*. Если это предмет (*it*) — *its*.",
   "items": [
    {
     "cols": [
      "*his*",
      "*her*",
      "*its*"
     ],
     "why": "Он (мальчик, мужчина) — *his*. Она (девочка, женщина) — *her*. Предмет — *its*.",
     "cards": [
      {
       "t": "my uncle",
       "c": 0,
       "why": "Дядя — «он»: *his* name."
      },
      {
       "t": "Grandpa",
       "c": 0,
       "why": "Дедушка — «он»: *his* name."
      },
      {
       "t": "my aunt",
       "c": 1,
       "why": "Тётя — «она»: *her* name."
      },
      {
       "t": "my baby sister",
       "c": 1,
       "why": "Сестрёнка — «она»: *her* name."
      },
      {
       "t": "the house",
       "c": 2,
       "why": "Дом — предмет, *it*: *its* door."
      },
      {
       "t": "the teddy bear",
       "c": 2,
       "why": "Мишка — игрушка, *it*: *its* ears."
      }
     ],
     "retry": {
      "cols": [
       "*his*",
       "*her*",
       "*its*"
      ],
      "why": "Он (мальчик, мужчина) — *his*. Она (девочка, женщина) — *her*. Предмет — *its*.",
      "cards": [
       {
        "t": "my brother",
        "c": 0,
        "why": "Брат — «он»: *his* name."
       },
       {
        "t": "Uncle Bill",
        "c": 0,
        "why": "Дядя Билл — «он»: *his* name."
       },
       {
        "t": "my sister",
        "c": 1,
        "why": "Сестра — «она»: *her* name."
       },
       {
        "t": "Aunt Mary",
        "c": 1,
        "why": "Тётя Мэри — «она»: *her* name."
       },
       {
        "t": "the car",
        "c": 2,
        "why": "Машина — предмет, *it*: *its* colour."
       },
       {
        "t": "the school",
        "c": 2,
        "why": "Школа — здание, *it*: *its* door."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "say": "Прочитай и реши: правильно ли сказано?",
   "hint": "Он — *his*, она — *her*, предмет — *its*. «Чей?» — *your*, *our*, *their*, а не you, we, they.",
   "items": [
    {
     "q": "Правильно ли сказано?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "This is my uncle. His name is Bill.",
       "ok": true,
       "why": "Дядя — «он», поэтому *His* name. Всё верно.",
       "brief": "Он — *his*."
      },
      {
       "s": "This is my aunt. His name is Mary.",
       "ok": false,
       "why": "Тётя — «она». Нужно: *Her* name is Mary.",
       "brief": "Она — *her*."
      },
      {
       "s": "We love our grandma.",
       "ok": true,
       "why": "Мы — *our* (наша). Всё верно.",
       "brief": "Мы — *our*."
      },
      {
       "s": "Larry and Lulu are in they garden.",
       "ok": false,
       "why": "*they* — «они». А нужно «их сад»: in *their* garden.",
       "brief": "Их — *their*."
      },
      {
       "s": "Look at our house! Its door is red.",
       "ok": true,
       "why": "Дом — предмет, «его дверь» — *Its* door. Всё верно.",
       "brief": "Предмет — *its*."
      },
      {
       "s": "What's you name?",
       "ok": false,
       "why": "*you* — «ты». А нужно «твоё имя»: What's *your* name?",
       "brief": "Твой — *your*."
      }
     ],
     "why": "I — *my*, you — *your*, he — *his*, she — *her*, it — *its*, we — *our*, they — *their*.",
     "retry": {
      "q": "Правильно ли сказано?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "This is my sister. Her name is Lulu.",
        "ok": true,
        "why": "Сестра — «она», поэтому *Her* name. Всё верно.",
        "brief": "Она — *her*."
       },
       {
        "s": "This is my grandpa. Her name is John.",
        "ok": false,
        "why": "Дедушка — «он». Нужно: *His* name is John.",
        "brief": "Он — *his*."
       },
       {
        "s": "They love their mummy.",
        "ok": true,
        "why": "Они — *their* (их, свою). Всё верно.",
        "brief": "Их — *their*."
       },
       {
        "s": "Is this you pen?",
        "ok": false,
        "why": "*you* — «ты». А нужно «твоя ручка»: Is this *your* pen?",
        "brief": "Твой — *your*."
       },
       {
        "s": "Look at our car! It colour is blue.",
        "ok": false,
        "why": "*It* — «она, оно». А нужно «её цвет»: *Its* colour is blue.",
        "brief": "Предмет — *its*."
       },
       {
        "s": "We're in our garden.",
        "ok": true,
        "why": "Мы — *our* (наш). Всё верно.",
        "brief": "Мы — *our*."
       }
      ],
      "why": "I — *my*, you — *your*, he — *his*, she — *her*, it — *its*, we — *our*, they — *their*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три карточки подходят, одна — нет.",
   "hint": "Спроси себя: слово значит «кто?» (я, оно, мы) или «чей?» (мой, его, наш)?",
   "items": [
    {
     "q": "Какое слово *не* отвечает на вопрос «чей?»?",
     "cards": [
      {
       "t": "my",
       "why": "*my* — «мой». Отвечает на вопрос «чей?»."
      },
      {
       "t": "its",
       "why": "*its* — «его, её» (у животного или предмета). Отвечает на вопрос «чей?»."
      },
      {
       "t": "our",
       "why": "*our* — «наш». Отвечает на вопрос «чей?»."
      },
      {
       "t": "it",
       "ok": true,
       "why": "*it* — «он, она, оно», это ответ на вопрос «кто? что?». «Его, её» — *its*."
      }
     ],
     "why": "«Чей?» — *my, your, his, her, its, our, their*. «Кто?» — I, you, he, she, it, we, they.",
     "retry": {
      "q": "Какое слово *не* отвечает на вопрос «чей?»?",
      "cards": [
       {
        "t": "their",
        "why": "*their* — «их». Отвечает на вопрос «чей?»."
       },
       {
        "t": "his",
        "why": "*his* — «его». Отвечает на вопрос «чей?»."
       },
       {
        "t": "your",
        "why": "*your* — «твой». Отвечает на вопрос «чей?»."
       },
       {
        "t": "we",
        "ok": true,
        "why": "*we* — «мы», это ответ на вопрос «кто?». «Наш» — *our*."
       }
      ],
      "why": "«Чей?» — *my, your, his, her, its, our, their*. «Кто?» — I, you, he, she, it, we, they."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Слово «чей?» стоит прямо перед словом: *Her* name, *their* grandma. Он — *his*, она — *her*.",
   "items": [
    {
     "ru": "Её зовут Мэри.",
     "words": [
      "Her",
      "name",
      "is",
      "Mary"
     ],
     "extra": [
      "His"
     ],
     "answer": "Her name is Mary.",
     "why": "Мэри — «она», поэтому *Her* name. По-английски говорят «её имя — Мэри».",
     "extraWhy": {
      "His": "*His* — «его», про мужчину или мальчика. Мэри — «она»: *Her*."
     },
     "retry": {
      "ru": "Его зовут Билл.",
      "words": [
       "His",
       "name",
       "is",
       "Bill"
      ],
      "extra": [
       "Her"
      ],
      "answer": "His name is Bill.",
      "why": "Билл — «он», поэтому *His* name. По-английски говорят «его имя — Билл».",
      "extraWhy": {
       "Her": "*Her* — «её», про женщину или девочку. Билл — «он»: *His*."
      }
     }
    },
    {
     "ru": "Они любят свою бабушку.",
     "words": [
      "They",
      "love",
      "their",
      "grandma"
     ],
     "extra": [
      "our"
     ],
     "answer": "They love their grandma.",
     "why": "«Они» — *they*, а «свою» (их) бабушку — *their* grandma.",
     "extraWhy": {
      "our": "*our* — «наш». Говорим про них — «их бабушка»: *their* grandma."
     },
     "retry": {
      "ru": "Мы любим нашего дедушку.",
      "words": [
       "We",
       "love",
       "our",
       "grandpa"
      ],
      "extra": [
       "their"
      ],
      "answer": "We love our grandpa.",
      "why": "«Мы» — *we*, а «наш» — *our* grandpa.",
      "extraWhy": {
       "their": "*their* — «их». Говорим про себя — «наш дедушка»: *our* grandpa."
      }
     }
    }
   ]
  }
 ]
};
