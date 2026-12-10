/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-articles",
 "grade": 8,
 "group": "10+",
 "module": "Module 2 · Food & Shopping",
 "topic": "Articles (a/an/the/zero)",
 "title": "Articles: a cake, the moon, play the piano, cats like milk",
 "video": "10+/10+/13+/Articles review + travel and holidays/17.08 Articles review + travel and holidays.mp4",
 "memo": {
  "rule": "Артикль подсказывает, *о чём* речь: {b:a / an} — какой-то один предмет, {p:the} — единственный такой на свете, а без артикля говорим о чём-то *вообще*.",
  "table": {
   "head": [
    "",
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "{b:a / an}",
     "*один*, какой-то, впервые\nan — перед гласным звуком",
     "I bought {b:a} cake and {b:an} apple.\nЯ купил торт и яблоко."
    ],
    [
     "{p:the}",
     "*единственный* на свете:\nthe sun, the moon, the sky, the world",
     "{p:The} moon is very bright tonight.\nЛуна сегодня очень яркая."
    ],
    [
     "{p:the}",
     "*музыкальный инструмент*:\nplay the …",
     "Tom plays {p:the} guitar.\nТом играет на гитаре."
    ],
    [
     "{p:the}",
     "*историческое событие*",
     "{p:the} Great Fire of London\nВеликий лондонский пожар"
    ],
    [
     "*без артикля*",
     "много или вещество *вообще*",
     "Cats like milk.\nКошки любят молоко."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "The vegetables are good for you.",
    "good": "Vegetables are good for you.",
    "why": "Овощи *вообще*, любые — без артикля."
   },
   {
    "bad": "My sister plays a violin.",
    "good": "My sister plays the violin.",
    "why": "Играть на инструменте — всегда *play the* + инструмент."
   },
   {
    "bad": "Look at a sky!",
    "good": "Look at the sky!",
    "why": "Небо одно на всех — *the sky*."
   }
  ],
  "remember": "Говорим *вообще* о многих предметах (cats, apples) или о веществе (milk, sugar, bread) — артикль *не нужен*.",
  "note": "a — перед согласным звуком (a cake, a lemon), an — перед гласным звуком (an apple, an egg, an orange).",
  "examples": [
   {
    "en": "Can I have a sandwich and an apple, please?",
    "ru": "Можно мне сэндвич и яблоко?"
   },
   {
    "en": "The sun is shining and the sky is blue.",
    "ru": "Светит солнце, и небо голубое."
   },
   {
    "en": "My brother plays the drums in a band.",
    "ru": "Мой брат играет на барабанах в группе."
   },
   {
    "en": "Children usually love chocolate.",
    "ru": "Дети обычно любят шоколад."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "a/an, the или ничего? Разложи по столбикам",
   "say": "Что нужно на месте точек?",
   "hint": "Один, какой-то → *a/an*. Единственный на свете, инструмент, историческое событие → *the*. Много или вещество вообще → ничего.",
   "items": [
    {
     "cols": [
      "*a / an*",
      "*the*",
      "*без артикля*"
     ],
     "why": "a/an — один, какой-то; the — единственный на свете, инструмент, историческое событие; без артикля — много или вещество вообще.",
     "cards": [
      {
       "t": "I'd like … sandwich, please.",
       "c": 0,
       "why": "Один сэндвич, какой-нибудь → *a sandwich*."
      },
      {
       "t": "We need … loaf of bread.",
       "c": 0,
       "why": "Одна буханка → *a loaf of bread*."
      },
      {
       "t": "Can you play … piano?",
       "c": 1,
       "why": "Музыкальный инструмент → *the piano*."
      },
      {
       "t": "… moon goes round the Earth.",
       "c": 1,
       "why": "Луна одна на всех → *The moon*."
      },
      {
       "t": "… Great Fire of London was in 1666.",
       "c": 1,
       "why": "Историческое событие → *The Great Fire of London*."
      },
      {
       "t": "… bananas are rich in vitamins.",
       "c": 2,
       "why": "Бананы вообще, любые → без артикля: *Bananas are…*"
      },
      {
       "t": "I never put … sugar in my tea.",
       "c": 2,
       "why": "Сахар — вещество, говорим вообще → без артикля."
      }
     ],
     "retry": {
      "cols": [
       "*a / an*",
       "*the*",
       "*без артикля*"
      ],
      "why": "a/an — один, какой-то; the — единственный на свете, инструмент, историческое событие; без артикля — много или вещество вообще.",
      "cards": [
       {
        "t": "There's … egg in the fridge.",
        "c": 0,
        "why": "Одно яйцо, какое-то → *an egg* (гласный звук)."
       },
       {
        "t": "Mum bought … new frying pan.",
        "c": 0,
        "why": "Одна сковородка, впервые → *a new frying pan*."
       },
       {
        "t": "Dan is learning to play … drums.",
        "c": 1,
        "why": "Музыкальный инструмент → *the drums*."
       },
       {
        "t": "… sun is a star.",
        "c": 1,
        "why": "Солнце одно → *The sun*."
       },
       {
        "t": "… French Revolution began in 1789.",
        "c": 1,
        "why": "Историческое событие → *The French Revolution*."
       },
       {
        "t": "… carrots are good for your eyes.",
        "c": 2,
        "why": "Морковь вообще, любая → без артикля: *Carrots are…*"
       },
       {
        "t": "Do you like … cheese?",
        "c": 2,
        "why": "Сыр — вещество, говорим вообще → без артикля."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери артикль",
   "say": "«Без артикля» — значит ничего не ставим.",
   "hint": "Один, какой-то → *a/an*. Единственный на свете, инструмент, историческое событие → *the*. Вообще → ничего.",
   "items": [
    {
     "q": "Grandad, can you tell us about ___ Second World War?",
     "opts": [
      {
       "t": "the",
       "ok": true,
       "why": "Историческое событие → *the Second World War*."
      },
      {
       "t": "a",
       "why": "*a* — «какой-то один». А это известное историческое событие → *the Second World War*."
      },
      {
       "t": "без артикля",
       "why": "Перед историческими событиями нужен *the*: *the Second World War*.",
       "fill": ""
      }
     ],
     "retry": {
      "q": "Our history teacher told us about ___ Battle of Borodino.",
      "opts": [
       {
        "t": "the",
        "ok": true,
        "why": "Историческое событие → *the Battle of Borodino*."
       },
       {
        "t": "a",
        "why": "*a* — «какой-то один». А это известное историческое событие → *the Battle of Borodino*."
       },
       {
        "t": "без артикля",
        "why": "Перед историческими событиями нужен *the*: *the Battle of Borodino*.",
        "fill": ""
       }
      ]
     }
    },
    {
     "q": "___ tomatoes are full of vitamins.",
     "opts": [
      {
       "t": "без артикля",
       "ok": true,
       "why": "Помидоры вообще, любые → без артикля: *Tomatoes are full of vitamins.*",
       "fill": ""
      },
      {
       "t": "The",
       "why": "Мы не говорим о каких-то известных помидорах — это помидоры вообще → без артикля."
      },
      {
       "t": "A",
       "why": "*a* — только перед одним предметом, а помидоров много."
      }
     ],
     "retry": {
      "q": "___ milk is good for your bones.",
      "opts": [
       {
        "t": "без артикля",
        "ok": true,
        "why": "Молоко — вещество, говорим вообще → без артикля: *Milk is good…*",
        "fill": ""
       },
       {
        "t": "The",
        "why": "Речь о молоке вообще, а не о каком-то конкретном → без артикля."
       },
       {
        "t": "A",
        "why": "*a* не ставят перед веществом: молоко нельзя посчитать."
       }
      ]
     }
    },
    {
     "q": "Would you like ___ orange?",
     "opts": [
      {
       "t": "an",
       "ok": true,
       "why": "Один апельсин, какой-нибудь. orange начинается с гласного звука → *an orange*."
      },
      {
       "t": "a",
       "why": "orange начинается с гласного звука → *an*, а не a."
      },
      {
       "t": "the",
       "why": "Апельсин здесь — любой, один из многих, а не единственный → *an orange*."
      }
     ],
     "retry": {
      "q": "Can I have ___ apple, please?",
      "opts": [
       {
        "t": "an",
        "ok": true,
        "why": "Одно яблоко, какое-нибудь. apple начинается с гласного звука → *an apple*."
       },
       {
        "t": "a",
        "why": "apple начинается с гласного звука → *an*, а не a."
       },
       {
        "t": "the",
        "why": "Яблоко здесь — любое, одно из многих → *an apple*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Вообще — без артикля",
   "hint": "Ищи существительные без a/an/the: много предметов (cows, carrots) или вещество (milk, sugar), о которых говорят вообще.",
   "items": [
    {
     "task": "Нажми на все существительные, которые стоят *без артикля*, потому что речь о них вообще.",
     "text": "Bees make honey and cows give milk. Honey is sweet, and milk is good for children. On the farm we also saw a goat and an old horse.",
     "ok": [
      0,
      2,
      4,
      6,
      7,
      11,
      15
     ],
     "notes": {
      "18": "*farm* — с артиклем the: речь о той ферме, где мы были.",
      "23": "*goat* — с артиклем a: одна коза.",
      "27": "*horse* — с артиклем an (перед old): одна лошадь.",
      "9": "*sweet* — «сладкий», это не существительное."
     },
     "why": "Bees, honey, cows, milk, children — много или вещество вообще, поэтому без артикля. a goat, an old horse — по одной; the farm — конкретная ферма.",
     "retry": {
      "task": "Нажми на все существительные, которые стоят *без артикля*, потому что речь о них вообще.",
      "text": "Children love chocolate, but sugar is bad for you. Carrots and apples are much healthier. Look, there's a big basket of plums on the table!",
      "ok": [
       0,
       2,
       4,
       9,
       11
      ],
      "notes": {
       "19": "*basket* — с артиклем a: одна корзина.",
       "24": "*table* — с артиклем the: понятно, о каком столе речь.",
       "21": "*plums* — здесь не вообще, а сливы в этой корзине («корзина слив»).",
       "14": "*healthier* — «полезнее», это не существительное."
      },
      "why": "Children, chocolate, sugar, Carrots, apples — много или вещество вообще, поэтому без артикля. a big basket — одна корзина, the table — понятно какой."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Печём торт",
   "hint": "Один, какой-то → *a/an*. Инструмент, единственное на свете → *the*. Вещество или много вообще → без артикля («—»).",
   "items": [
    {
     "names": [
      "Kate",
      "Dan"
     ],
     "scene": "Кейт и Дэн пекут торт на день рождения мамы.",
     "lines": [
      {
       "who": 0,
       "t": "Let's make ___ chocolate cake for Mum!",
       "opts": [
        {
         "t": "a",
         "ok": true,
         "why": "Один торт, какой-то, о нём говорим впервые → *a chocolate cake*."
        },
        {
         "t": "the",
         "why": "О торте ещё не говорили, это не единственный торт на свете → *a chocolate cake*."
        },
        {
         "t": "an",
         "why": "chocolate начинается с согласного звука → *a*, а не an."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great idea! Have we got everything? We need ___ and butter.",
       "opts": [
        {
         "t": "flour",
         "ok": true,
         "why": "Мука — вещество → без артикля: *flour and butter*."
        },
        {
         "t": "a flour",
         "why": "Муку нельзя посчитать — *a* перед ней не ставят."
        },
        {
         "t": "the flours",
         "why": "flour — вещество, у него нет мн. ч. Говорим просто *flour*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And we need ___ egg. Oh no, there's only one!",
       "opts": [
        {
         "t": "an",
         "ok": true,
         "why": "Одно яйцо, egg начинается с гласного звука → *an egg*."
        },
        {
         "t": "a",
         "why": "egg начинается с гласного звука → *an*, а не a."
        }
       ]
      },
      {
       "who": 1,
       "t": "One is enough. While it's baking, I can play ___ piano for you.",
       "opts": [
        {
         "t": "the",
         "ok": true,
         "why": "Музыкальный инструмент → *play the piano*."
        },
        {
         "t": "a",
         "why": "Играть на инструменте — всегда *play the …*: *play the piano*."
        },
        {
         "t": "—",
         "why": "Перед инструментом нужен *the*: *play the piano*.",
         "fill": ""
        }
       ]
      },
      {
       "who": 0,
       "t": "OK, but first wash your hands!"
      }
     ],
     "why": "a chocolate cake, an egg — один, какой-то; flour, butter — вещество; play the piano — инструмент.",
     "retry": {
      "names": [
       "Kate",
       "Dan"
      ],
      "scene": "Кейт и Дэн готовят завтрак.",
      "lines": [
       {
        "who": 1,
        "t": "I'm hungry! Let's make ___ omelette.",
        "opts": [
         {
          "t": "an",
          "ok": true,
          "why": "Один омлет, какой-то. omelette начинается с гласного звука → *an omelette*."
         },
         {
          "t": "a",
          "why": "omelette начинается с гласного звука → *an*, а не a."
         },
         {
          "t": "the",
          "why": "Об омлете ещё не говорили, он не единственный на свете → *an omelette*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good idea. We need ___ and some cheese.",
        "opts": [
         {
          "t": "eggs",
          "ok": true,
          "why": "Яйца — много, какие-то → без артикля: *eggs*."
         },
         {
          "t": "an eggs",
          "why": "*an* — только перед одним предметом, а яиц много."
         },
         {
          "t": "the egg",
          "why": "Об этих яйцах ещё не говорили, и для омлета нужно больше одного → *eggs*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Look out of the window! ___ sun is shining.",
        "opts": [
         {
          "t": "The",
          "ok": true,
          "why": "Солнце одно на всех → *The sun*."
         },
         {
          "t": "A",
          "why": "Солнце единственное — нужно *the*: *The sun*."
         },
         {
          "t": "—",
          "why": "Перед единственными в мире предметами нужен *the*: *The sun*.",
          "fill": ""
         }
        ]
       },
       {
        "who": 0,
        "t": "Then let's have breakfast in the garden. I'll play ___ guitar!",
        "opts": [
         {
          "t": "the",
          "ok": true,
          "why": "Музыкальный инструмент → *play the guitar*."
         },
         {
          "t": "a",
          "why": "Играть на инструменте — всегда *play the …*: *play the guitar*."
         }
        ]
       }
      ],
      "why": "an omelette — один, какой-то; eggs — много, какие-то; the sun — один на всех; play the guitar — инструмент."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши артикль",
   "say": "Напиши одно слово: a, an или the.",
   "hint": "Один, какой-то → *a/an* (an — перед гласным звуком). Единственный на свете, инструмент, историческое событие → *the*.",
   "items": [
    {
     "q": "At night we looked at ___ stars and the moon.",
     "answers": [
      "the"
     ],
     "why": "Звёзды на небе и луна — единственные, все знают, о чём речь → *the stars and the moon*.",
     "wrong": [
      {
       "a": [
        "a",
        "an"
       ],
       "why": "*a/an* — только перед одним предметом, а звёзд много. И они единственные на небе → *the stars*."
      }
     ],
     "other": "Звёзды на небе — то, что видят все. Какой артикль ставят перед единственными в мире вещами?",
     "retry": {
      "q": "Astronauts can see ___ Earth from space.",
      "answers": [
       "the"
      ],
      "why": "Земля одна → *the Earth*.",
      "wrong": [
       {
        "a": [
         "a",
         "an"
        ],
        "why": "*a/an* — «какой-то один из многих». А Земля одна → *the Earth*."
       }
      ],
      "other": "Земля одна на всех. Какой артикль ставят перед единственными в мире вещами?"
     }
    },
    {
     "q": "My cousin plays ___ violin in the school orchestra.",
     "answers": [
      "the"
     ],
     "why": "Музыкальный инструмент → *play the violin*.",
     "wrong": [
      {
       "a": [
        "a",
        "an"
       ],
       "why": "Играть на инструменте — всегда *play the …*: *plays the violin*."
      }
     ],
     "other": "Здесь говорят об игре на музыкальном инструменте.",
     "retry": {
      "q": "Can you play ___ flute?",
      "answers": [
       "the"
      ],
      "why": "Музыкальный инструмент → *play the flute*.",
      "wrong": [
       {
        "a": [
         "a",
         "an"
        ],
        "why": "Играть на инструменте — всегда *play the …*: *play the flute*."
       }
      ],
      "other": "Здесь говорят об игре на музыкальном инструменте."
     }
    },
    {
     "q": "I'd like ___ banana and a glass of water, please.",
     "answers": [
      "a"
     ],
     "why": "Один банан, какой-нибудь. banana начинается с согласного звука → *a banana*.",
     "wrong": [
      {
       "a": [
        "an"
       ],
       "why": "banana начинается с согласного звука [b] → *a*."
      },
      {
       "a": [
        "the"
       ],
       "why": "Банан здесь любой, один из многих → *a banana*."
      }
     ],
     "other": "Просим один банан, любой.",
     "retry": {
      "q": "There's ___ apple and a pear in my lunchbox.",
      "answers": [
       "an"
      ],
      "why": "Одно яблоко, какое-то. apple начинается с гласного звука → *an apple*.",
      "wrong": [
       {
        "a": [
         "a"
        ],
        "why": "apple начинается с гласного звука → *an*."
       },
       {
        "a": [
         "the"
        ],
        "why": "О яблоке говорим впервые, оно одно из многих → *an apple*."
       }
      ],
      "other": "Одно яблоко, о нём говорим впервые."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "the — перед единственным на свете, инструментом, историческим событием. Много или вещество вообще — без артикля.",
   "items": [
    {
     "q": "В трёх фразах на месте точек нужен the. В какой — нет?",
     "why": "the sky, the drums, the French Revolution — единственное, инструмент, событие. Vegetables — вообще, без артикля.",
     "cards": [
      {
       "t": "… vegetables are healthy.",
       "ok": true,
       "why": "Овощи вообще → без артикля: *Vegetables are healthy.* Это лишнее."
      },
      {
       "t": "Look at … sky!",
       "why": "Небо одно → *the sky*. Подходит."
      },
      {
       "t": "He plays … drums.",
       "why": "Инструмент → *the drums*. Подходит."
      },
      {
       "t": "… French Revolution",
       "why": "Историческое событие → *the French Revolution*. Подходит."
      }
     ],
     "retry": {
      "q": "В трёх фразах на месте точек артикль не нужен. В какой нужен?",
      "why": "sugar, apples, juice — вещество или много вообще. the guitar — инструмент.",
      "cards": [
       {
        "t": "Can you play … guitar?",
        "ok": true,
        "why": "Инструмент → *the guitar*. Здесь артикль нужен — это лишнее."
       },
       {
        "t": "… sugar is bad for your teeth.",
        "why": "Сахар вообще → без артикля. Подходит."
       },
       {
        "t": "I love … apples.",
        "why": "Яблоки вообще → без артикля. Подходит."
       },
       {
        "t": "Kids like … juice.",
        "why": "Сок — вещество, говорим вообще → без артикля. Подходит."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Один, какой-то → *a/an*. Единственный, инструмент, историческое событие → *the*. Вообще → без артикля.",
   "items": [
    {
     "q": "Правильно ли стоят артикли?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "a/an — один, какой-то; the — единственный, инструмент, историческое событие; вообще — без артикля.",
     "rows": [
      {
       "s": "The moon looks huge tonight.",
       "ok": true,
       "why": "Луна одна → *The moon*. Всё верно.",
       "brief": "Луна одна → the."
      },
      {
       "s": "The cheese is made from milk.",
       "ok": false,
       "why": "Сыр вообще, любой → без артикля: *Cheese is made from milk.*",
       "brief": "Вообще → без артикля."
      },
      {
       "s": "Ben plays the saxophone.",
       "ok": true,
       "why": "Инструмент → *the saxophone*. Всё верно.",
       "brief": "Инструмент → the."
      },
      {
       "s": "I've got a idea!",
       "ok": false,
       "why": "idea начинается с гласного звука → *an idea*.",
       "brief": "Перед гласным звуком → an."
      },
      {
       "s": "Oranges are full of vitamin C.",
       "ok": true,
       "why": "Апельсины вообще → без артикля. Всё верно.",
       "brief": "Вообще → без артикля."
      }
     ],
     "retry": {
      "q": "Правильно ли стоят артикли?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "a/an — один, какой-то; the — единственный, инструмент, историческое событие; вообще — без артикля.",
      "rows": [
       {
        "s": "Rice is popular in Asia.",
        "ok": true,
        "why": "Рис — вещество, говорим вообще → без артикля. Всё верно.",
        "brief": "Вообще → без артикля."
       },
       {
        "s": "My dad plays a guitar.",
        "ok": false,
        "why": "Инструмент → *play the guitar*.",
        "brief": "Инструмент → the."
       },
       {
        "s": "The sky is grey today.",
        "ok": true,
        "why": "Небо одно → *The sky*. Всё верно.",
        "brief": "Небо одно → the."
       },
       {
        "s": "Can I have an sandwich?",
        "ok": false,
        "why": "sandwich начинается с согласного звука → *a sandwich*.",
        "brief": "Перед согласным звуком → a."
       },
       {
        "s": "The lemons are usually sour.",
        "ok": false,
        "why": "Лимоны вообще, любые → без артикля: *Lemons are usually sour.*",
        "brief": "Вообще → без артикля."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверный артикль и впиши правильный.",
   "hint": "Инструмент, единственный на свете, историческое событие → *the*. Один, какой-то → *a* (перед согласным звуком) или *an* (перед гласным).",
   "items": [
    {
     "s": "Lucy plays a cello and her brother plays the trumpet.",
     "bad": 2,
     "fix": [
      "the"
     ],
     "why": "Инструмент → *play the cello*.",
     "wrong": [
      {
       "a": [
        "an"
       ],
       "why": "Перед инструментом нужен *the*, а не a/an."
      }
     ],
     "pick": {
      "8": "*the* перед trumpet — верно: это инструмент."
     },
     "retry": {
      "s": "Mike is learning to play a keyboard and the drums.",
      "bad": 5,
      "fix": [
       "the"
      ],
      "why": "Инструмент → *play the keyboard*.",
      "wrong": [
       {
        "a": [
         "an"
        ],
        "why": "Перед инструментом нужен *the*, а не a/an."
       }
      ],
      "pick": {
       "8": "*the* перед drums — верно: это инструмент."
      }
     }
    },
    {
     "s": "Can I have a apple and a carrot, please?",
     "bad": 3,
     "fix": [
      "an"
     ],
     "why": "Одно яблоко, какое-нибудь, apple начинается с гласного звука → *an apple*.",
     "wrong": [
      {
       "a": [
        "the"
       ],
       "why": "Яблоко любое, какое-нибудь, о нём говорим впервые → *an apple*."
      }
     ],
     "pick": {
      "6": "*a* перед carrot — верно: одна морковка, согласный звук."
     },
     "retry": {
      "s": "I'd like a egg and a slice of toast.",
      "bad": 2,
      "fix": [
       "an"
      ],
      "why": "Одно яйцо, какое-нибудь, egg начинается с гласного звука → *an egg*.",
      "wrong": [
       {
        "a": [
         "the"
        ],
        "why": "Яйцо любое, какое-нибудь, о нём говорим впервые → *an egg*."
       }
      ],
      "pick": {
       "5": "*a* перед slice — верно: один кусочек, согласный звук."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи вообще",
   "say": "Перепиши предложение так, чтобы оно было про все такие предметы вообще.",
   "hint": "Вообще о многих предметах — мн. ч. *без артикля*: A cat likes… → Cats like…",
   "items": [
    {
     "src": "A carrot is good for you.",
     "task": "Перепиши во мн. ч. — про морковь вообще.",
     "answers": [
      "Carrots are good for you."
     ],
     "why": "Морковь вообще — мн. ч. без артикля, и *is* меняется на *are*.",
     "wrong": [
      {
       "a": [
        "The carrots are good for you."
       ],
       "why": "*the* — «эти, известные». Про морковь вообще — без артикля: *Carrots are…*"
      },
      {
       "a": [
        "Carrots is good for you."
       ],
       "why": "Во мн. ч. нужен *are*: *Carrots are…*"
      }
     ],
     "other": "Нужно: мн. ч. без артикля + are.",
     "retry": {
      "src": "A banana is sweet.",
      "task": "Перепиши во мн. ч. — про бананы вообще.",
      "answers": [
       "Bananas are sweet."
      ],
      "why": "Бананы вообще — мн. ч. без артикля, и *is* меняется на *are*.",
      "wrong": [
       {
        "a": [
         "The bananas are sweet."
        ],
        "why": "*the* — «эти, известные». Про бананы вообще — без артикля: *Bananas are…*"
       },
       {
        "a": [
         "Bananas is sweet."
        ],
        "why": "Во мн. ч. нужен *are*: *Bananas are…*"
       }
      ],
      "other": "Нужно: мн. ч. без артикля + are."
     }
    },
    {
     "src": "A cat likes fish.",
     "task": "Перепиши во мн. ч. — про кошек вообще.",
     "answers": [
      "Cats like fish."
     ],
     "why": "Кошки вообще — мн. ч. без артикля; глагол теряет -s: *like*.",
     "wrong": [
      {
       "a": [
        "The cats like fish.",
        "The cats like the fish."
       ],
       "why": "*the* — «эти, известные». Про кошек вообще — без артикля: *Cats like fish.*"
      },
      {
       "a": [
        "Cats likes fish."
       ],
       "why": "Во мн. ч. глагол без -s: *Cats like…*"
      }
     ],
     "other": "Нужно: Cats + like + fish (без артиклей).",
     "retry": {
      "src": "A child likes sweets.",
      "task": "Перепиши во мн. ч. — про детей вообще.",
      "answers": [
       "Children like sweets."
      ],
      "why": "Дети вообще — мн. ч. (children) без артикля; глагол теряет -s: *like*.",
      "wrong": [
       {
        "a": [
         "The children like sweets.",
         "The children like the sweets."
        ],
        "why": "*the* — «эти, известные». Про детей вообще — без артикля: *Children like sweets.*"
       },
       {
        "a": [
         "Children likes sweets."
        ],
        "why": "Во мн. ч. глагол без -s: *Children like…*"
       },
       {
        "a": [
         "Childs like sweets."
        ],
        "why": "Мн. ч. от child — *children*."
       }
      ],
      "other": "Нужно: Children + like + sweets (без артиклей)."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини русское и английское",
   "hint": "Обрати внимание на артикль: один → a/an; единственный, инструмент, событие → the; вообще → ничего.",
   "items": [
    {
     "pairs": [
      {
       "l": "луна",
       "r": "the moon",
       "why": "Луна одна → *the moon*."
      },
      {
       "l": "играть на скрипке",
       "r": "play the violin",
       "why": "Инструмент → *play the violin*."
      },
      {
       "l": "одно яйцо",
       "r": "an egg",
       "why": "Одно, гласный звук → *an egg*."
      },
      {
       "l": "молоко (вообще)",
       "r": "milk",
       "why": "Вещество вообще → без артикля."
      },
      {
       "l": "Великий лондонский пожар",
       "r": "the Great Fire of London",
       "why": "Историческое событие → *the*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "солнце",
        "r": "the sun",
        "why": "Солнце одно → *the sun*."
       },
       {
        "l": "играть на барабанах",
        "r": "play the drums",
        "why": "Инструмент → *play the drums*."
       },
       {
        "l": "один лимон",
        "r": "a lemon",
        "why": "Один, согласный звук → *a lemon*."
       },
       {
        "l": "сахар (вообще)",
        "r": "sugar",
        "why": "Вещество вообще → без артикля."
       },
       {
        "l": "Французская революция",
        "r": "the French Revolution",
        "why": "Историческое событие → *the*."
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
   "hint": "Вообще — без артикля. Инструмент и единственное на свете — с *the*.",
   "items": [
    {
     "ru": "Мой дедушка играет на аккордеоне.",
     "words": [
      "My",
      "grandad",
      "plays",
      "the",
      "accordion"
     ],
     "extra": [
      "an"
     ],
     "answer": "My grandad plays the accordion.",
     "why": "Инструмент → *plays the accordion*.",
     "extraWhy": {
      "an": "Перед инструментом нужен *the*, а не an: *the accordion*."
     },
     "retry": {
      "ru": "Моя тётя играет на арфе.",
      "words": [
       "My",
       "aunt",
       "plays",
       "the",
       "harp"
      ],
      "extra": [
       "a"
      ],
      "answer": "My aunt plays the harp.",
      "why": "Инструмент → *plays the harp*.",
      "extraWhy": {
       "a": "Перед инструментом нужен *the*, а не a: *the harp*."
      }
     }
    },
    {
     "ru": "Пчёлы делают мёд.",
     "words": [
      "Bees",
      "make",
      "honey"
     ],
     "extra": [
      "the"
     ],
     "answer": "Bees make honey.",
     "why": "Пчёлы и мёд вообще → без артикля.",
     "extraWhy": {
      "the": "Речь о пчёлах и мёде вообще — артикль не нужен."
     },
     "retry": {
      "ru": "Коровы едят траву.",
      "words": [
       "Cows",
       "eat",
       "grass"
      ],
      "extra": [
       "the"
      ],
      "answer": "Cows eat grass.",
      "why": "Коровы и трава вообще → без артикля.",
      "extraWhy": {
       "the": "Речь о коровах и траве вообще — артикль не нужен."
      }
     }
    }
   ]
  }
 ]
};
