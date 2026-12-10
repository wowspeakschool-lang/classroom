/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-pronouns-compare",
 "grade": 5,
 "group": "10+",
 "module": "Module 4 · Family ties",
 "topic": "Object pronouns",
 "title": "I, me или my: какое местоимение?",
 "memo": {
  "rule": "У каждого местоимения *три формы*. Какую взять, зависит от места в предложении: *кто?* — I, *кого? кому?* — me, *чей?* — my.",
  "table": {
   "head": [
    "Кто?\n(перед глаголом)",
    "Кого? Кому?\n(после глагола, with, to, at)",
    "Чей?\n(перед предметом)"
   ],
   "rows": [
    [
     "{b:I} — я",
     "{o:me} — меня, мне",
     "{p:my} — мой"
    ],
    [
     "{b:you} — ты, вы",
     "{o:you} — тебя, вас",
     "{p:your} — твой, ваш"
    ],
    [
     "{b:he} — он",
     "{o:him} — его, ему",
     "{p:his} — его"
    ],
    [
     "{b:she} — она",
     "{o:her} — её, ей",
     "{p:her} — её"
    ],
    [
     "{b:it} — он, она, оно (предмет, животное)",
     "{o:it} — его, её",
     "{p:its} — его, её"
    ],
    [
     "{b:we} — мы",
     "{o:us} — нас, нам",
     "{p:our} — наш"
    ],
    [
     "{b:they} — они",
     "{o:them} — их, им",
     "{p:their} — их"
    ]
   ]
  },
  "tables": [
   {
    "title": "Три места в предложении",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Кто?",
      "{b:He} can dance well.\n{b:Он} хорошо танцует."
     ],
     [
      "Кого? Кому?",
      "Look at {o:him}!\nПосмотри на {o:него}!"
     ],
     [
      "Чей?",
      "This is {p:his} umbrella.\nЭто {p:его} зонт."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Me can swim.",
    "good": "I can swim.",
    "why": "Перед глаголом — тот, кто делает: *I*."
   },
   {
    "bad": "Look at she!",
    "good": "Look at her!",
    "why": "После at, with, to — форма «кого?»: *her*."
   },
   {
    "bad": "This is him bike.",
    "good": "This is his bike.",
    "why": "Перед предметом — «чей?»: *his*."
   }
  ],
  "remember": "*her* и *you* выглядят одинаково в двух столбиках. Решает место: I love {o:her}. — Я люблю её. / {p:Her} cat is white. — Её кошка белая.",
  "note": "*its* (чей?) пишется без апострофа. *it's* — это it is.",
  "examples": [
   {
    "en": "He can dance well.",
    "ru": "Он хорошо танцует."
   },
   {
    "en": "Look at him!",
    "ru": "Посмотри на него!"
   },
   {
    "en": "This is his umbrella.",
    "ru": "Это его зонт."
   },
   {
    "en": "My grandparents often visit us.",
    "ru": "Бабушка и дедушка часто приезжают к нам."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери местоимение",
   "say": "Посмотри, что стоит рядом с пропуском.",
   "hint": "Смотри, что стоит рядом: дальше глагол — *I, he, she, we, they*; перед словом глагол или with, to, at — *me, him, her, us, them*; дальше существительное — *my, his, her, our, their*.",
   "items": [
    {
     "q": "My grandma is very kind. I love ___ very much.",
     "opts": [
      {
       "t": "her",
       "ok": true,
       "why": "После глагола love — форма «кого?»: *her* (её)."
      },
      {
       "t": "she",
       "why": "*she* (она) ставится перед глаголом: She is kind. После love нужно *her*."
      },
      {
       "t": "his",
       "why": "*his* — «его», про мужчину, и стоит перед предметом (his car). Бабушку любим — *her*."
      }
     ],
     "retry": {
      "q": "My uncle is great. I often play chess with ___.",
      "opts": [
       {
        "t": "him",
        "ok": true,
        "why": "После with — форма «с кем?»: *him* (с ним)."
       },
       {
        "t": "he",
        "why": "*he* (он) ставится перед глаголом: He is great. После with нужно *him*."
       },
       {
        "t": "his",
        "why": "*his* — «его» перед предметом (his car). После with нужно *him*."
       }
      ]
     }
    },
    {
     "q": "Tom and Kate are my cousins. ___ live in London.",
     "opts": [
      {
       "t": "They",
       "ok": true,
       "why": "Дальше глагол live — нужен тот, кто делает: *They* (они)."
      },
      {
       "t": "Them",
       "why": "*them* — «их, им», стоит после глагола: I love them. Перед live — *They*."
      },
      {
       "t": "Their",
       "why": "*their* — «их» перед предметом (their house). Перед глаголом live — *They*."
      }
     ],
     "retry": {
      "q": "Ann is my best friend. ___ can play the guitar.",
      "opts": [
       {
        "t": "She",
        "ok": true,
        "why": "Дальше глагол can play — нужен тот, кто делает: *She* (она)."
       },
       {
        "t": "Her",
        "why": "*her* — «её», после глагола или перед предметом. Перед can play — *She*."
       },
       {
        "t": "It",
        "why": "*it* — про предмет или животное. Ann — девочка, она: *She*."
       }
      ]
     }
    },
    {
     "q": "This is my brother. ___ name is Max.",
     "opts": [
      {
       "t": "His",
       "ok": true,
       "why": "Дальше существительное name — «чьё имя?»: *His* (его)."
      },
      {
       "t": "Him",
       "why": "*him* — «его, ему» после глагола: I like him. Перед name — *His*."
      },
      {
       "t": "He",
       "why": "*he* (он) ставится перед глаголом. Перед name — «чьё?»: *His*."
      }
     ],
     "retry": {
      "q": "These are my grandparents. ___ house is in the country.",
      "opts": [
       {
        "t": "Their",
        "ok": true,
        "why": "Дальше существительное house — «чей дом?»: *Their* (их)."
       },
       {
        "t": "Them",
        "why": "*them* — «их, им» после глагола: I visit them. Перед house — *Their*."
       },
       {
        "t": "They",
        "why": "*they* (они) ставится перед глаголом. Перед house — «чей?»: *Their*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Разложи по вопросам",
   "say": "На какой вопрос отвечает каждое слово?",
   "hint": "I, he, she, we, they — «кто?»; me, him, us, them — «кого? кому?»; my, his, its, our, their — «чей?».",
   "items": [
    {
     "cols": [
      "Кто? (перед глаголом)",
      "Кого? Кому?",
      "Чей? (перед предметом)"
     ],
     "why": "Кто? — he, we, they. Кого? — him, us, them. Чей? — his, our, their.",
     "cards": [
      {
       "t": "we",
       "c": 0,
       "why": "*we* — мы: We are a big family."
      },
      {
       "t": "he",
       "c": 0,
       "why": "*he* — он: He can swim."
      },
      {
       "t": "they",
       "c": 0,
       "why": "*they* — они: They live in Moscow."
      },
      {
       "t": "us",
       "c": 1,
       "why": "*us* — нас, нам: Visit us!"
      },
      {
       "t": "him",
       "c": 1,
       "why": "*him* — его, ему: Look at him!"
      },
      {
       "t": "them",
       "c": 1,
       "why": "*them* — их, им: I love them."
      },
      {
       "t": "our",
       "c": 2,
       "why": "*our* — наш: our house."
      },
      {
       "t": "his",
       "c": 2,
       "why": "*his* — его: his bike."
      },
      {
       "t": "their",
       "c": 2,
       "why": "*their* — их: their dog."
      }
     ],
     "retry": {
      "cols": [
       "Кто? (перед глаголом)",
       "Кого? Кому?",
       "Чей? (перед предметом)"
      ],
      "why": "Кто? — I, she, we. Кого? — me, them, us. Чей? — my, its, our.",
      "cards": [
       {
        "t": "I",
        "c": 0,
        "why": "*I* — я: I can ski."
       },
       {
        "t": "she",
        "c": 0,
        "why": "*she* — она: She is my aunt."
       },
       {
        "t": "we",
        "c": 0,
        "why": "*we* — мы: We like pizza."
       },
       {
        "t": "me",
        "c": 1,
        "why": "*me* — меня, мне: Help me, please."
       },
       {
        "t": "them",
        "c": 1,
        "why": "*them* — их, им: Call them."
       },
       {
        "t": "us",
        "c": 1,
        "why": "*us* — нас, нам: Play with us!"
       },
       {
        "t": "my",
        "c": 2,
        "why": "*my* — мой: my sister."
       },
       {
        "t": "its",
        "c": 2,
        "why": "*its* — его, её (про предмет, животное): its name."
       },
       {
        "t": "our",
        "c": 2,
        "why": "*our* — наш: our car."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши нужную форму",
   "say": "Поставь слово из скобок в нужную форму.",
   "hint": "Смотри, что стоит рядом: дальше глагол — *I, he, she, we, they*; перед словом глагол или with, to, at — *me, him, her, us, them*; дальше существительное — *my, his, her, our, their*.",
   "items": [
    {
     "q": "Mum is in the garden. Can you see ___? (she)",
     "answers": [
      "her"
     ],
     "why": "После глагола see — форма «кого?»: *her* (её).",
     "wrong": [
      {
       "a": [
        "she"
       ],
       "why": "*she* ставится перед глаголом (She is in the garden). После see нужно *her*."
      },
      {
       "a": [
        "hers"
       ],
       "why": "Видишь — кого? Её: *her*."
      }
     ],
     "other": "Видишь — кого? Нужна форма «кого?» от she.",
     "retry": {
      "q": "Dad is at the door. Can you hear ___? (he)",
      "answers": [
       "him"
      ],
      "why": "После глагола hear — форма «кого?»: *him* (его).",
      "wrong": [
       {
        "a": [
         "he"
        ],
        "why": "*he* ставится перед глаголом (He is at the door). После hear нужно *him*."
       },
       {
        "a": [
         "his"
        ],
        "why": "*his* — «его» перед предметом (his car). Слышишь — кого? *him*."
       }
      ],
      "other": "Слышишь — кого? Нужна форма «кого?» от he."
     }
    },
    {
     "q": "This is our new house. ___ windows are very big. (it)",
     "answers": [
      "Its"
     ],
     "why": "Дальше существительное windows — «чьи окна?» Дома — *Its* (его).",
     "wrong": [
      {
       "a": [
        "it's",
        "it is"
       ],
       "why": "*it's* = it is (оно есть). «Чей?» — *its* без апострофа."
      },
      {
       "a": [
        "it"
       ],
       "why": "*it* — «он, оно». Перед windows нужно «чьи?»: *Its*."
      }
     ],
     "other": "Перед существительным нужна форма «чей?» от it.",
     "retry": {
      "q": "I like this bike. ___ colour is red. (it)",
      "answers": [
       "Its"
      ],
      "why": "Дальше существительное colour — «чей цвет?» Велосипеда — *Its* (его).",
      "wrong": [
       {
        "a": [
         "it's",
         "it is"
        ],
        "why": "*it's* = it is (оно есть). «Чей?» — *its* без апострофа."
       },
       {
        "a": [
         "it"
        ],
        "why": "*it* — «он, оно». Перед colour нужно «чей?»: *Its*."
       }
      ],
      "other": "Перед существительным нужна форма «чей?» от it."
     }
    },
    {
     "q": "Grandpa tells ___ funny stories every evening. (we)",
     "answers": [
      "us"
     ],
     "why": "Рассказывает — кому? Нам: *us*.",
     "wrong": [
      {
       "a": [
        "we"
       ],
       "why": "*we* ставится перед глаголом (We love Grandpa). Рассказывает — кому? *us*."
      },
      {
       "a": [
        "our"
       ],
       "why": "*our* — «наш» перед предметом (our house). Здесь «кому?» — *us*."
      }
     ],
     "other": "Рассказывает — кому? Нужна форма «кому?» от we.",
     "retry": {
      "q": "Our teacher gives ___ a lot of homework. (they)",
      "answers": [
       "them"
      ],
      "why": "Даёт — кому? Им: *them*.",
      "wrong": [
       {
        "a": [
         "they"
        ],
        "why": "*they* ставится перед глаголом (They have a lot of homework). Даёт — кому? *them*."
       },
       {
        "a": [
         "their"
        ],
        "why": "*their* — «их» перед предметом (their homework). Здесь «кому?» — *them*."
       }
      ],
      "other": "Даёт — кому? Нужна форма «кому?» от they."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Семейный альбом",
   "say": "Выбери местоимение в каждой реплике с пропуском.",
   "hint": "Смотри, что стоит рядом: дальше глагол — *I, he, she, we, they*; перед словом глагол или with, to, at — *me, him, her, us, them*; дальше существительное — *my, his, her, our, their*.",
   "items": [
    {
     "names": [
      "Lucy",
      "Max"
     ],
     "scene": "Люси показывает Максу фотографии своей семьи.",
     "lines": [
      {
       "who": 0,
       "t": "Look! This is ___ family.",
       "opts": [
        {
         "t": "my",
         "ok": true,
         "why": "Дальше family — «чья семья?»: *my*."
        },
        {
         "t": "me",
         "why": "*me* — «меня, мне», после глагола. Перед family — *my*."
        },
        {
         "t": "I",
         "why": "*I* — «я», перед глаголом. Перед family — *my*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Wow, it's a big family! Who is the tall man?"
      },
      {
       "who": 0,
       "t": "That's my uncle Jim. ___ is a pilot.",
       "opts": [
        {
         "t": "He",
         "ok": true,
         "why": "Дальше глагол is — кто? *He* (он)."
        },
        {
         "t": "Him",
         "why": "*him* — «его, ему», после глагола. Перед is — *He*."
        },
        {
         "t": "His",
         "why": "*his* — «его» перед предметом. Перед глаголом — *He*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! And who is the girl with the dog?"
      },
      {
       "who": 0,
       "t": "That's my cousin Ann. I often play with ___.",
       "opts": [
        {
         "t": "her",
         "ok": true,
         "why": "После with — «с кем?»: *her* (с ней)."
        },
        {
         "t": "she",
         "why": "*she* — перед глаголом. После with — *her*."
        },
        {
         "t": "its",
         "why": "*its* — «его, её» про предмет, перед существительным. Ann — девочка, после with: *her*."
        }
       ]
      },
      {
       "who": 1,
       "t": "They all look nice. I want to meet ___!",
       "opts": [
        {
         "t": "them",
         "ok": true,
         "why": "Познакомиться — с кем? С ними: *them*."
        },
        {
         "t": "they",
         "why": "*they* — «они», перед глаголом. После meet — *them*."
        },
        {
         "t": "their",
         "why": "*their* — «их» перед предметом (their house). После meet — *them*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Sure! Come to ___ house on Sunday.",
       "opts": [
        {
         "t": "our",
         "ok": true,
         "why": "Дальше house — «чей дом?»: *our* (наш)."
        },
        {
         "t": "us",
         "why": "*us* — «нас, нам», после глагола. Перед house — *our*."
        },
        {
         "t": "we",
         "why": "*we* — «мы», перед глаголом. Перед house — *our*."
        }
       ]
      }
     ],
     "why": "Перед глаголом — I, he, they; после глагола и with — her, them; перед предметом — my, our.",
     "retry": {
      "names": [
       "Ben",
       "Kate"
      ],
      "scene": "Бен рассказывает Кейт о своей семье.",
      "lines": [
       {
        "who": 0,
        "t": "This is a photo of ___ grandparents.",
        "opts": [
         {
          "t": "my",
          "ok": true,
          "why": "Дальше grandparents — «чьи?»: *my*."
         },
         {
          "t": "me",
          "why": "*me* — после глагола. Перед grandparents — *my*."
         },
         {
          "t": "I",
          "why": "*I* — перед глаголом. Перед grandparents — *my*."
         }
        ]
       },
       {
        "who": 1,
        "t": "They look nice! Where do ___ live?",
        "opts": [
         {
          "t": "they",
          "ok": true,
          "why": "Дальше глагол live — кто? *they* (они)."
         },
         {
          "t": "them",
          "why": "*them* — после глагола. Перед live — *they*."
         },
         {
          "t": "their",
          "why": "*their* — перед предметом. Перед live — *they*."
         }
        ]
       },
       {
        "who": 0,
        "t": "In a village. I visit ___ every summer.",
        "opts": [
         {
          "t": "them",
          "ok": true,
          "why": "Навещаю — кого? Их: *them*."
         },
         {
          "t": "they",
          "why": "*they* — перед глаголом. После visit — *them*."
         },
         {
          "t": "their",
          "why": "*their* — перед предметом (their house). После visit — *them*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And who is the boy with the guitar?"
       },
       {
        "who": 0,
        "t": "That's my brother Sam. ___ can play really well.",
        "opts": [
         {
          "t": "He",
          "ok": true,
          "why": "Дальше глагол can play — кто? *He* (он)."
         },
         {
          "t": "Him",
          "why": "*him* — после глагола. Перед can play — *He*."
         },
         {
          "t": "His",
          "why": "*his* — перед предметом. Перед глаголом — *He*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Great! Does he play for ___?",
        "opts": [
         {
          "t": "you",
          "ok": true,
          "why": "После for — «для кого?»: *you* (для тебя)."
         },
         {
          "t": "your",
          "why": "*your* — «твой» перед предметом. После for — *you*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, he often plays for ___ and my sister.",
        "opts": [
         {
          "t": "me",
          "ok": true,
          "why": "После for — «для кого?»: *me* (для меня)."
         },
         {
          "t": "I",
          "why": "*I* — перед глаголом. После for — *me*."
         },
         {
          "t": "my",
          "why": "*my* — перед предметом. После for — *me*."
         }
        ]
       }
      ],
      "why": "Перед глаголом — they, he; после глагола и for — them, you, me; перед предметом — my."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Одна семья — три формы",
   "say": "Соедини слово «кто?» с его формами «кого?» и «чей?».",
   "hint": "Вспомни таблицу: I — me — my; he — him — his; she — her — her…",
   "items": [
    {
     "pairs": [
      {
       "l": "I",
       "r": "me — my",
       "why": "я — меня — мой."
      },
      {
       "l": "he",
       "r": "him — his",
       "why": "он — его — его."
      },
      {
       "l": "she",
       "r": "her — her",
       "why": "она — её — её: обе формы одинаковые."
      },
      {
       "l": "we",
       "r": "us — our",
       "why": "мы — нас — наш."
      },
      {
       "l": "they",
       "r": "them — their",
       "why": "они — их — их."
      },
      {
       "l": "it",
       "r": "it — its",
       "why": "он/она/оно (предмет) — его/её — его/её."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "my",
        "r": "I — me",
        "why": "мой — я — меня."
       },
       {
        "l": "his",
        "r": "he — him",
        "why": "его — он — его."
       },
       {
        "l": "her",
        "r": "she — her",
        "why": "её — она — её."
       },
       {
        "l": "our",
        "r": "we — us",
        "why": "наш — мы — нас."
       },
       {
        "l": "their",
        "r": "they — them",
        "why": "их — они — их."
       },
       {
        "l": "its",
        "r": "it — it",
        "why": "его/её (предмет) — он/она/оно — его/её."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди «кого? кому?»",
   "hint": "«Кого? кому? с кем?» — слова после глагола или после about, for, with. Слово перед предметом (her cat, his bike) отвечает на «чей?».",
   "items": [
    {
     "task": "Нажми на все местоимения, которые отвечают на вопрос «кого? кому?». Слова «кто?» и «чей?» не отмечай.",
     "text": "My cousin Kate lives in York. I often call her and she tells me about her school. We love her and she loves us too.",
     "ok": [
      9,
      13,
      19,
      23
     ],
     "notes": {
      "0": "*My* — «чей?»: my cousin.",
      "6": "*I* — «кто?»: я звоню.",
      "11": "*she* — «кто?»: она рассказывает.",
      "15": "*her school* — «её школа», отвечает на «чья?».",
      "17": "*We* — «кто?»: мы любим.",
      "21": "*she* — «кто?»: она любит.",
      "9": "call *her* — звоню (кому?) ей.",
      "13": "tells *me* — рассказывает (кому?) мне.",
      "19": "love *her* — любим (кого?) её.",
      "23": "loves *us* — любит (кого?) нас."
     },
     "why": "Кого? кому?: her, me, her, us. Кто?: I, she, We, she. Чей?: My, her (school).",
     "retry": {
      "task": "Нажми на все местоимения, которые отвечают на вопрос «кого? кому?». Слова «кто?» и «чей?» не отмечай.",
      "text": "My grandpa is a doctor. People love him and he helps them a lot. His wife is my grandma. She bakes cakes for us every Sunday.",
      "ok": [
       7,
       11,
       23
      ],
      "notes": {
       "0": "*My* — «чей?»: my grandpa.",
       "9": "*he* — «кто?»: он помогает.",
       "14": "*His* — «чья?»: his wife.",
       "17": "*my* — «чья?»: my grandma.",
       "19": "*She* — «кто?»: она печёт.",
       "7": "love *him* — любят (кого?) его.",
       "11": "helps *them* — помогает (кому?) им.",
       "23": "for *us* — для (кого?) нас."
      },
      "why": "Кого? кому?: him, them, us. Кто?: he, She. Чей?: My, His, my."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Замени одним словом",
   "say": "Перепиши предложение: вместо выделенных слов поставь местоимение.",
   "hint": "Сначала реши, что это: «кто?», «кого?» или «чей?». Потом выбери he / him / his и т. д.",
   "items": [
    {
     "src": "I can see *Tom and Kate*.",
     "task": "Замени *Tom and Kate* одним словом.",
     "answers": [
      "I can see them."
     ],
     "why": "Вижу — кого? Их: *them*.",
     "wrong": [
      {
       "a": [
        "I can see they."
       ],
       "why": "*they* — перед глаголом. После see — *them*."
      },
      {
       "a": [
        "I can see their."
       ],
       "why": "*their* — «их» перед предметом. Здесь «кого?» — *them*."
      }
     ],
     "other": "Вижу — кого? Нужна форма «кого?» от they.",
     "retry": {
      "src": "We often visit *Grandma and Grandpa*.",
      "task": "Замени *Grandma and Grandpa* одним словом.",
      "answers": [
       "We often visit them."
      ],
      "why": "Навещаем — кого? Их: *them*.",
      "wrong": [
       {
        "a": [
         "We often visit they."
        ],
        "why": "*they* — перед глаголом. После visit — *them*."
       },
       {
        "a": [
         "We often visit their."
        ],
        "why": "*their* — «их» перед предметом. Здесь «кого?» — *them*."
       }
      ],
      "other": "Навещаем — кого? Нужна форма «кого?» от they."
     }
    },
    {
     "src": "*Ben's* dog is very big.",
     "task": "Замени *Ben's* одним словом.",
     "answers": [
      "His dog is very big."
     ],
     "why": "Чья собака? Его: *His*.",
     "wrong": [
      {
       "a": [
        "He dog is very big."
       ],
       "why": "*he* — «он», перед глаголом. Перед dog — «чья?»: *His*."
      },
      {
       "a": [
        "Him dog is very big."
       ],
       "why": "*him* — «его, ему» после глагола. Перед dog — *His*."
      }
     ],
     "other": "Перед dog нужна форма «чей?» от he.",
     "retry": {
      "src": "*Kate's* room is very nice.",
      "task": "Замени *Kate's* одним словом.",
      "answers": [
       "Her room is very nice."
      ],
      "why": "Чья комната? Её: *Her*.",
      "wrong": [
       {
        "a": [
         "She room is very nice."
        ],
        "why": "*she* — «она», перед глаголом. Перед room — «чья?»: *Her*."
       },
       {
        "a": [
         "Hers room is very nice."
        ],
        "why": "Перед room нужно просто *Her*."
       }
      ],
      "other": "Перед room нужна форма «чей?» от she."
     }
    },
    {
     "src": "*My sister and I* can swim well.",
     "task": "Замени *My sister and I* одним словом.",
     "answers": [
      "We can swim well."
     ],
     "why": "Сестра и я — это мы. Перед глаголом — *We*.",
     "wrong": [
      {
       "a": [
        "Us can swim well."
       ],
       "why": "*us* — «нас, нам», после глагола. Перед can — *We*."
      },
      {
       "a": [
        "Our can swim well."
       ],
       "why": "*our* — «наш» перед предметом. Перед can — *We*."
      }
     ],
     "other": "Сестра и я — это «мы». Перед глаголом — форма «кто?».",
     "retry": {
      "src": "*My brother* can play chess.",
      "task": "Замени *My brother* одним словом.",
      "answers": [
       "He can play chess."
      ],
      "why": "Брат — он. Перед глаголом — *He*.",
      "wrong": [
       {
        "a": [
         "Him can play chess."
        ],
        "why": "*him* — после глагола. Перед can — *He*."
       },
       {
        "a": [
         "His can play chess."
        ],
        "why": "*his* — «его» перед предметом. Перед can — *He*."
       }
      ],
      "other": "Брат — это «он». Перед глаголом — форма «кто?»."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Смотри, что стоит рядом: дальше глагол — *I, he, she, we, they*; перед словом глагол или with, to, at — *me, him, her, us, them*; дальше существительное — *my, his, her, our, their*.",
   "items": [
    {
     "q": "Правильно ли выбрано местоимение?",
     "rows": [
      {
       "s": "Look at him! He is very tall.",
       "ok": true,
       "why": "Верно: после at — *him*, перед is — *He*.",
       "brief": "at him, He is."
      },
      {
       "s": "Me brother is twelve.",
       "ok": false,
       "why": "Перед brother — «чей?»: *My brother is twelve.*",
       "brief": "нужно My brother."
      },
      {
       "s": "Can you help us, please?",
       "ok": true,
       "why": "Верно: помочь — кому? *us*.",
       "brief": "help us — помочь нам."
      },
      {
       "s": "Them live in Moscow.",
       "ok": false,
       "why": "Перед глаголом live — *They live in Moscow.*",
       "brief": "нужно They."
      },
      {
       "s": "I like this house. Its garden is big.",
       "ok": true,
       "why": "Верно: чей сад? Дома — *Its*.",
       "brief": "Its garden — его сад."
      },
      {
       "s": "My aunt is nice. I like she.",
       "ok": false,
       "why": "После like — «кого?»: *I like her.*",
       "brief": "нужно her."
      }
     ],
     "retry": {
      "q": "Правильно ли выбрано местоимение?",
      "rows": [
       {
        "s": "She can dance very well.",
        "ok": true,
        "why": "Верно: перед can — *She*.",
        "brief": "She can — она умеет."
       },
       {
        "s": "Him is my best friend.",
        "ok": false,
        "why": "Перед глаголом is — *He is my best friend.*",
        "brief": "нужно He."
       },
       {
        "s": "Sit with me, please.",
        "ok": true,
        "why": "Верно: после with — *me*.",
        "brief": "with me — со мной."
       },
       {
        "s": "Look at they!",
        "ok": false,
        "why": "После at — «на кого?»: *Look at them!*",
        "brief": "нужно them."
       },
       {
        "s": "Their house is very old.",
        "ok": true,
        "why": "Верно: чей дом? *Their*.",
        "brief": "Their house — их дом."
       },
       {
        "s": "Our cousins often play with we.",
        "ok": false,
        "why": "После with — «с кем?»: *with us*.",
        "brief": "нужно us."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "hint": "Смотри, что стоит рядом: дальше глагол — *I, he, she, we, they*; перед словом глагол или with, to, at — *me, him, her, us, them*; дальше существительное — *my, his, her, our, their*.",
   "items": [
    {
     "s": "My dad is great. I often play football with he.",
     "bad": 9,
     "fix": [
      "him"
     ],
     "opts": [
      "him",
      "his",
      "it"
     ],
     "why": "После with — «с кем?»: *him* (с ним).",
     "wrong": [
      {
       "a": [
        "his"
       ],
       "why": "*his* — «его» перед предметом (his car). После with — *him*."
      },
      {
       "a": [
        "it"
       ],
       "why": "*it* — про предмет или животное. Папа — *him*."
      }
     ],
     "pick": {
      "0": "*My dad* — «мой папа», верно.",
      "4": "*I* — верно: я играю, перед глаголом."
     },
     "retry": {
      "s": "My aunt lives in Paris. We often visit she.",
      "bad": 8,
      "fix": [
       "her"
      ],
      "opts": [
       "her",
       "us",
       "its"
      ],
      "why": "После visit — «кого?»: *her* (её).",
      "wrong": [
       {
        "a": [
         "us"
        ],
        "why": "*us* — «нас». Тётя одна, она — *her*."
       },
       {
        "a": [
         "its"
        ],
        "why": "*its* — «его, её» про предмет, перед существительным. Навещаем — кого? *her*."
       }
      ],
      "pick": {
       "0": "*My aunt* — «моя тётя», верно.",
       "5": "*We* — верно: мы навещаем, перед глаголом."
      }
     }
    },
    {
     "s": "Tom and Ann are here with them dog.",
     "bad": 6,
     "fix": [
      "their"
     ],
     "opts": [
      "their",
      "they",
      "him"
     ],
     "why": "Перед dog — «чья собака?»: *their* (их).",
     "wrong": [
      {
       "a": [
        "they"
       ],
       "why": "*they* — «они», перед глаголом. Перед dog — *their*."
      },
      {
       "a": [
        "him"
       ],
       "why": "*him* — «его, ему», перед существительным не ставится. Нужно *their*."
      }
     ],
     "pick": {
      "5": "*with* стоит верно. Ошибка в слове после него: «с их собакой» — with their dog."
     },
     "retry": {
      "s": "Me grandma can bake great cakes.",
      "bad": 0,
      "fix": [
       "My"
      ],
      "opts": [
       "My",
       "I",
       "Us"
      ],
      "why": "Перед grandma — «чья бабушка?»: *My* (моя).",
      "wrong": [
       {
        "a": [
         "I"
        ],
        "why": "*I* — «я», перед глаголом. Перед grandma — *My*."
       },
       {
        "a": [
         "Us"
        ],
        "why": "*us* — «нас, нам», перед существительным не ставится. Нужно *My*."
       }
      ],
      "pick": {
       "2": "*can* — верно: can bake (умеет печь)."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "«Кого? кому?» — me, him, her, us, them. «Чей?» — my, his, our, their. «Кто?» — I, he, we, they.",
   "items": [
    {
     "q": "Три слова отвечают на вопрос «кого? кому?». Какое лишнее?",
     "cards": [
      {
       "t": "me",
       "why": "*me* — меня, мне. Подходит."
      },
      {
       "t": "them",
       "why": "*them* — их, им. Подходит."
      },
      {
       "t": "us",
       "why": "*us* — нас, нам. Подходит."
      },
      {
       "t": "our",
       "ok": true,
       "why": "*our* — «наш», отвечает на «чей?» и стоит перед предметом."
      }
     ],
     "why": "me, them, us — «кого? кому?»; our — «чей?».",
     "retry": {
      "q": "Три слова отвечают на вопрос «кого? кому?». Какое лишнее?",
      "cards": [
       {
        "t": "him",
        "why": "*him* — его, ему. Подходит."
       },
       {
        "t": "me",
        "why": "*me* — меня, мне. Подходит."
       },
       {
        "t": "them",
        "why": "*them* — их, им. Подходит."
       },
       {
        "t": "they",
        "ok": true,
        "why": "*they* — «они», отвечает на «кто?» и стоит перед глаголом."
       }
      ],
      "why": "him, me, them — «кого? кому?»; they — «кто?»."
     }
    }
   ]
  }
 ]
};
