/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-possessive-adjectives",
 "grade": 2,
 "group": "7-9",
 "module": "Starter Module · Hello! My Family!",
 "topic": "Possessive adjectives",
 "title": "my, your, his, her, our, their",
 "video": "7+/Possessive adjectives+extended family 2.mp4",
 "memo": {
  "rule": "Чтобы сказать, *чей* это, ставим перед словом: *my, your, his, her, our, their*.",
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
     "{p:my} sister\nмоя сестра"
    ],
    [
     "you\nты, вы",
     "{p:your}\nтвой, ваш",
     "{p:your} books\nтвои книги"
    ],
    [
     "he\nон",
     "{p:his}\nего",
     "{p:his} ball\nего мяч"
    ],
    [
     "she\nона",
     "{p:her}\nеё",
     "{p:her} doll\nеё кукла"
    ],
    [
     "we\nмы",
     "{p:our}\nнаш",
     "{p:our} house\nнаш дом"
    ],
    [
     "they\nони",
     "{p:their}\nих",
     "{p:their} garden\nих сад"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Her name is Larry.",
    "good": "His name is Larry.",
    "why": "Ларри — мальчик, *his*."
   },
   {
    "bad": "What's you name?",
    "good": "What's your name?",
    "why": "*you* — «ты», а «твоё» — *your*."
   },
   {
    "bad": "They're in they garden.",
    "good": "They're in their garden.",
    "why": "*they* — «они», а «их» — *their*."
   }
  ],
  "remember": "Мальчик — {p:his} (его). Девочка — {p:her} (её).",
  "note": "Слово «чей?» стоит прямо перед предметом или человеком: *my* name, *her* doll.",
  "examples": [
   {
    "en": "This is my sister Lulu.",
    "ru": "Это моя сестра Лулу."
   },
   {
    "en": "What's your name?",
    "ru": "Как тебя зовут?"
   },
   {
    "en": "His name is Chuckles.",
    "ru": "Его зовут Чаклз."
   },
   {
    "en": "Her name is Nanny Shine.",
    "ru": "Её зовут Нэнни Шайн."
   },
   {
    "en": "They're in their house.",
    "ru": "Они у себя дома."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Кто — чей? Соедини",
   "say": "Найди каждому слову пару.",
   "hint": "Вспомни пример: I — *my* (я — мой). Так у каждого слова слева есть своё слово «чей?» справа.",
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
       "l": "we",
       "r": "our",
       "why": "we — мы, *our* — наш."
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
        "l": "Grandma and Grandpa",
        "r": "their",
        "why": "Бабушка и дедушка — «они»: *their* (их)."
       },
       {
        "l": "Lulu and I",
        "r": "our",
        "why": "Лулу и я — это «мы»: *our* (наш)."
       },
       {
        "l": "I",
        "r": "my",
        "why": "I — я, *my* — мой."
       },
       {
        "l": "you",
        "r": "your",
        "why": "you — ты, *your* — твой."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди слова «чей?»",
   "say": "Ларри и Лулу рассказывают о себе.",
   "hint": "Слово «чей?» стоит прямо перед предметом или человеком: … name, … sister.",
   "items": [
    {
     "task": "Нажми на все слова, которые отвечают на вопрос «чей?».",
     "text": "Hi! My name is Larry. This is my sister Lulu. Her doll is pink. We're in our garden.",
     "ok": [
      1,
      7,
      10,
      16
     ],
     "notes": {
      "1": "*My* name — «моё имя».",
      "7": "*my* sister — «моя сестра».",
      "10": "*Her* doll — «её кукла».",
      "14": "*We're* = we are, «мы». Это ответ на вопрос «кто?», а не «чей?».",
      "16": "*our* garden — «наш сад»."
     },
     "why": "*my, your, his, her, our, their* отвечают на вопрос «чей?». А *I, we, they* — на вопрос «кто?».",
     "retry": {
      "task": "Нажми на все слова, которые отвечают на вопрос «чей?».",
      "text": "Hello! I'm Lulu. This is my brother Larry. His ball is red. Grandma and Grandpa are in their garden.",
      "ok": [
       5,
       8,
       17
      ],
      "notes": {
       "1": "*I'm* = I am, «я». Это ответ на вопрос «кто?», а не «чей?».",
       "5": "*my* brother — «мой брат».",
       "8": "*His* ball — «его мяч».",
       "17": "*their* garden — «их сад»."
      },
      "why": "*my, your, his, her, our, their* отвечают на вопрос «чей?». А *I, we, they* — на вопрос «кто?»."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "His или her?",
   "say": "Мальчик или девочка? Про кого скажем *his*, а про кого *her*?",
   "hint": "Если это «он» — *his*. Если это «она» — *her*.",
   "items": [
    {
     "cols": [
      "*his* name",
      "*her* name"
     ],
     "why": "Он (мальчик, мужчина) — *his*. Она (девочка, женщина) — *her*.",
     "cards": [
      {
       "t": "Larry",
       "c": 0,
       "why": "Ларри — мальчик: *His* name is Larry."
      },
      {
       "t": "Lulu",
       "c": 1,
       "why": "Лулу — девочка: *Her* name is Lulu."
      },
      {
       "t": "Grandpa",
       "c": 0,
       "why": "Дедушка — «он»: *his* name."
      },
      {
       "t": "Grandma",
       "c": 1,
       "why": "Бабушка — «она»: *her* name."
      },
      {
       "t": "Chuckles",
       "c": 0,
       "why": "Чаклз — «он»: *His* name is Chuckles."
      },
      {
       "t": "Nanny Shine",
       "c": 1,
       "why": "Нэнни Шайн — «она»: *Her* name is Nanny Shine."
      }
     ],
     "retry": {
      "cols": [
       "*his* name",
       "*her* name"
      ],
      "why": "Он (мальчик, мужчина) — *his*. Она (девочка, женщина) — *her*.",
      "cards": [
       {
        "t": "my brother",
        "c": 0,
        "why": "Брат — «он»: *his* name."
       },
       {
        "t": "my sister",
        "c": 1,
        "why": "Сестра — «она»: *her* name."
       },
       {
        "t": "Daddy",
        "c": 0,
        "why": "Папа — «он»: *his* name."
       },
       {
        "t": "Mummy",
        "c": 1,
        "why": "Мама — «она»: *her* name."
       },
       {
        "t": "a boy",
        "c": 0,
        "why": "Мальчик — «он»: *his* name."
       },
       {
        "t": "a girl",
        "c": 1,
        "why": "Девочка — «она»: *her* name."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Семейные фото",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Кто говорит и про кого? Твой — *your*, его — *his*, её — *her*, их — *their*.",
   "items": [
    {
     "names": [
      "Lulu",
      "Ann"
     ],
     "scene": "Лулу показывает подружке Энн фотографии своей семьи.",
     "lines": [
      {
       "who": 0,
       "t": "Look, Ann! This is my family."
      },
      {
       "who": 1,
       "t": "Wow! Is this ___ brother?",
       "opts": [
        {
         "t": "your",
         "ok": true,
         "why": "Энн спрашивает Лулу про её брата — «твой брат»: *your* brother."
        },
        {
         "t": "my",
         "why": "*my* — «мой». Но это брат Лулу, а не Энн. Энн спрашивает: «твой брат?» — *your*."
        },
        {
         "t": "you",
         "why": "*you* — «ты». А нужно «твой брат»: *your* brother."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes! ___ name is Larry.",
       "opts": [
        {
         "t": "His",
         "ok": true,
         "why": "Ларри — мальчик, «он»: *His* name is Larry."
        },
        {
         "t": "Her",
         "why": "*Her* — про девочку. Ларри — мальчик: *His* name."
        },
        {
         "t": "My",
         "why": "Лулу говорит про брата, а не про себя. Её зовут Лулу, а брата — Ларри: *His* name is Larry."
        }
       ]
      },
      {
       "who": 1,
       "t": "And who are they?"
      },
      {
       "who": 0,
       "t": "These are Grandma and Grandpa. They're in ___ garden.",
       "opts": [
        {
         "t": "their",
         "ok": true,
         "why": "Бабушка и дедушка — «они», сад «их»: *their* garden."
        },
        {
         "t": "they",
         "why": "*they* — «они». А нужно «их сад»: *their* garden."
        }
       ]
      },
      {
       "who": 1,
       "t": "___ family is great, Lulu!",
       "opts": [
        {
         "t": "Your",
         "ok": true,
         "why": "Энн говорит Лулу: «твоя семья» — *Your* family."
        },
        {
         "t": "You",
         "why": "*You* — «ты». А нужно «твоя семья»: *Your* family."
        }
       ]
      }
     ],
     "why": "Твой — *your*, его (Ларри) — *his*, их (бабушки и дедушки) — *their*.",
     "retry": {
      "names": [
       "Larry",
       "Chuckles"
      ],
      "scene": "Ларри знакомит обезьянку Чаклза со своей семьёй.",
      "lines": [
       {
        "who": 0,
        "t": "Chuckles, this is ___ sister.",
        "opts": [
         {
          "t": "my",
          "ok": true,
          "why": "Ларри говорит про свою сестру — «моя сестра»: *my* sister."
         },
         {
          "t": "your",
          "why": "*your* — «твоя». Но это сестра Ларри, а не Чаклза: *my* sister."
         },
         {
          "t": "I",
          "why": "*I* — «я». А нужно «моя сестра»: *my* sister."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh! What's ___ name, Larry?",
        "opts": [
         {
          "t": "her",
          "ok": true,
          "why": "Чаклз спрашивает Ларри про сестру — девочку: «как её зовут?» — *her* name."
         },
         {
          "t": "his",
          "why": "*his* — про мальчика. А сестра — девочка: *her* name."
         },
         {
          "t": "she",
          "why": "*she* — «она». А нужно «её имя»: *her* name."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ name is Lulu.",
        "opts": [
         {
          "t": "Her",
          "ok": true,
          "why": "Сестра — девочка: *Her* name is Lulu."
         },
         {
          "t": "His",
          "why": "*His* — про мальчика. А Лулу — девочка: *Her* name."
         }
        ]
       },
       {
        "who": 1,
        "t": "Hello, Lulu!"
       },
       {
        "who": 0,
        "t": "And this is Mummy. We're in ___ kitchen.",
        "opts": [
         {
          "t": "our",
          "ok": true,
          "why": "Ларри и мама — «мы», кухня «наша»: *our* kitchen."
         },
         {
          "t": "we",
          "why": "*we* — «мы». А нужно «наша кухня»: *our* kitchen."
         }
        ]
       }
      ],
      "why": "Моя — *my*, её (сестры) — *her*, наша — *our*."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Мальчик — *his*, девочка — *her*. Чей? — *your*, *our*, *their*, а не you, we, they.",
   "items": [
    {
     "q": "Правильно ли сказано?",
     "rows": [
      {
       "s": "This is my sister. Her name is Lulu.",
       "ok": true,
       "why": "Сестра — девочка, поэтому *Her* name. Всё верно.",
       "brief": "Девочка — *her*."
      },
      {
       "s": "This is my brother. Her name is Larry.",
       "ok": false,
       "why": "Брат — мальчик. Нужно: *His* name is Larry.",
       "brief": "Мальчик — *his*."
      },
      {
       "s": "What's you name?",
       "ok": false,
       "why": "*you* — «ты». А нужно «твоё имя»: What's *your* name?",
       "brief": "Чьё? — *your*."
      },
      {
       "s": "We're in our house.",
       "ok": true,
       "why": "Мы — *our* (наш). Всё верно.",
       "brief": "Мы — *our*."
      },
      {
       "s": "They're in they garden.",
       "ok": false,
       "why": "*they* — «они». А нужно «их сад»: They're in *their* garden.",
       "brief": "Чей? — *their*."
      },
      {
       "s": "Open your books!",
       "ok": true,
       "why": "«Откройте ваши книги» — *your* books. Всё верно.",
       "brief": "Чьи? — *your*."
      }
     ],
     "why": "I — *my*, you — *your*, he — *his*, she — *her*, we — *our*, they — *their*.",
     "retry": {
      "q": "Правильно ли сказано?",
      "rows": [
       {
        "s": "This is my friend. His name is Tom.",
        "ok": true,
        "why": "Том — мальчик, поэтому *His* name. Всё верно.",
        "brief": "Мальчик — *his*."
       },
       {
        "s": "This is my mummy. His name is Kate.",
        "ok": false,
        "why": "Мама — женщина, «она». Нужно: *Her* name is Kate.",
        "brief": "Она — *her*."
       },
       {
        "s": "What's your name? — My name is Larry.",
        "ok": true,
        "why": "Твоё — *your*, моё — *my*. Всё верно.",
        "brief": "Твоё — *your*, моё — *my*."
       },
       {
        "s": "Close you books!",
        "ok": false,
        "why": "*you* — «вы». А нужно «ваши книги»: Close *your* books!",
        "brief": "Чьи? — *your*."
       },
       {
        "s": "They're in their house.",
        "ok": true,
        "why": "Они — *their* (их). Всё верно.",
        "brief": "Они — *their*."
       },
       {
        "s": "We're on we holiday.",
        "ok": false,
        "why": "*we* — «мы». А нужно «наши каникулы»: We're on *our* holiday.",
        "brief": "Чьи? — *our*."
       }
      ],
      "why": "I — *my*, you — *your*, he — *his*, she — *her*, we — *our*, they — *their*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три карточки подходят, одна — нет.",
   "hint": "Спроси себя: слово значит «кто?» (я, мы, они) или «чей?» (мой, наш, их)? Мальчик — *his*, девочка — *her*.",
   "items": [
    {
     "q": "Какое слово *не* отвечает на вопрос «чей?»?",
     "cards": [
      {
       "t": "my",
       "why": "*my* — «мой». Отвечает на вопрос «чей?»."
      },
      {
       "t": "your",
       "why": "*your* — «твой». Отвечает на вопрос «чей?»."
      },
      {
       "t": "their",
       "why": "*their* — «их». Отвечает на вопрос «чей?»."
      },
      {
       "t": "they",
       "ok": true,
       "why": "*they* — «они», это ответ на вопрос «кто?». «Их» — *their*."
      }
     ],
     "why": "«Чей?» — *my, your, his, her, our, their*. «Кто?» — I, you, he, she, we, they.",
     "retry": {
      "q": "Какое слово *не* отвечает на вопрос «чей?»?",
      "cards": [
       {
        "t": "his",
        "why": "*his* — «его». Отвечает на вопрос «чей?»."
       },
       {
        "t": "our",
        "why": "*our* — «наш». Отвечает на вопрос «чей?»."
       },
       {
        "t": "my",
        "why": "*my* — «мой». Отвечает на вопрос «чей?»."
       },
       {
        "t": "we",
        "ok": true,
        "why": "*we* — «мы», это ответ на вопрос «кто?». «Наш» — *our*."
       }
      ],
      "why": "«Чей?» — *my, your, his, her, our, their*. «Кто?» — I, you, he, she, we, they."
     }
    },
    {
     "q": "Три фразы — про Лулу. А одна — нет. Какая?",
     "cards": [
      {
       "t": "her doll",
       "why": "Лулу — девочка: *her* doll — её кукла."
      },
      {
       "t": "her ball",
       "why": "Лулу — девочка: *her* ball — её мяч."
      },
      {
       "t": "her teddy bear",
       "why": "Лулу — девочка: *her* teddy bear — её мишка."
      },
      {
       "t": "his car",
       "ok": true,
       "why": "*his* — «его», про мальчика. Про Лулу сказали бы *her* car."
      }
     ],
     "why": "Про девочку — *her*, про мальчика — *his*.",
     "retry": {
      "q": "Три фразы — про Ларри. А одна — нет. Какая?",
      "cards": [
       {
        "t": "his ball",
        "why": "Ларри — мальчик: *his* ball — его мяч."
       },
       {
        "t": "his toy soldier",
        "why": "Ларри — мальчик: *his* toy soldier — его солдатик."
       },
       {
        "t": "his bed",
        "why": "Ларри — мальчик: *his* bed — его кровать."
       },
       {
        "t": "her doll",
        "ok": true,
        "why": "*her* — «её», про девочку. Про Ларри сказали бы *his* doll."
       }
      ],
      "why": "Про мальчика — *his*, про девочку — *her*."
     }
    }
   ]
  }
 ]
};
