/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-like-as",
 "grade": 10,
 "group": "10+",
 "module": "Module 3 · Schooldays & Work",
 "topic": "Like / As",
 "title": "Like / As: works like a dog, works as a clerk",
 "memo": {
  "rule": "*like* — «как, похож на»: только похоже, на самом деле не так. *as* — «в качестве, кем»: это правда его роль или профессия.",
  "table": {
   "head": [
    "",
    "Значение",
    "Пример"
   ],
   "rows": [
    [
     "{b:like}",
     "похоже на,\nкак будто",
     "He works {b:like} a dog.\nОн работает как вол. (Он не собака.)"
    ],
    [
     "{o:as}",
     "в роли,\nкем работает",
     "She works {o:as} a clerk.\nОна работает клерком. (Это её работа.)"
    ]
   ]
  },
  "tables": [
   {
    "title": "look, sound, smell, taste, feel + like",
    "head": [
     "Глагол",
     "Пример"
    ],
    "rows": [
     [
      "look {b:like}",
      "You look {b:like} your mum.\nТы похожа на маму."
     ],
     [
      "sound {b:like}",
      "That sounds {b:like} a great idea!\nЗвучит как отличная идея!"
     ],
     [
      "smell / taste {b:like}",
      "This soup tastes {b:like} chicken.\nЭтот суп на вкус как курица."
     ],
     [
      "feel {b:like}",
      "I feel {b:like} a film star!\nЯ чувствую себя кинозвездой!"
     ]
    ]
   },
   {
    "title": "as в устойчивых выражениях",
    "head": [
     "Выражение",
     "Значение",
     "Пример"
    ],
    "rows": [
     [
      "{o:as usual}",
      "как обычно",
      "He was late, {o:as usual}.\nОн, как обычно, опоздал."
     ],
     [
      "{o:such as}",
      "такие как",
      "subjects {o:such as} Maths\nпредметы, такие как математика"
     ],
     [
      "{o:be known as}",
      "известен как",
      "She is {o:known as} a great teacher.\nОна известна как прекрасный учитель."
     ],
     [
      "{o:regard / describe\n… as}",
      "считать /\nописывать как",
      "They {o:regard} him {o:as} the best player.\nЕго считают лучшим игроком."
     ],
     [
      "{o:the same as}",
      "такой же, как",
      "My job is {o:the same as} yours.\nУ меня такая же работа, как у тебя."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She works like a nurse.",
    "good": "She works as a nurse.",
    "why": "Это её профессия — *as*."
   },
   {
    "bad": "You look like tired.",
    "good": "You look tired.",
    "why": "like ставят перед *существительным*: look like a doctor. Перед tired — без like."
   },
   {
    "bad": "I like subjects such like History.",
    "good": "I like subjects such as History.",
    "why": "Устойчиво: *such as*."
   }
  ],
  "remember": "Правда его роль или профессия → {o:as}. Только похоже, «как будто» → {b:like}. look / sound / smell / taste / feel + {b:like} + существительное.",
  "note": "После like может стоять -ing: It's like talking to a wall. — Это как говорить со стеной. as бывает и «так, как»: Do as I say. — Делай, как я говорю.",
  "examples": [
   {
    "en": "My uncle works as a lawyer.",
    "ru": "Мой дядя работает юристом."
   },
   {
    "en": "This classroom looks like a museum!",
    "ru": "Этот класс похож на музей!"
   },
   {
    "en": "As your teacher, I must check your homework.",
    "ru": "Как твой учитель, я должен проверить твоё домашнее задание. (Я и есть учитель.)"
   },
   {
    "en": "My elder sister checks my homework like a real teacher.",
    "ru": "Старшая сестра проверяет мою домашку, как настоящая учительница. (Она не учитель.)"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "like или as?",
   "say": "Какое слово нужно вставить в пропуск?",
   "hint": "Спроси себя: человек (или вещь) *на самом деле* в этой роли? Да — as. Нет, только похоже — like.",
   "items": [
    {
     "cols": [
      "like — только похоже",
      "as — это правда его роль"
     ],
     "why": "as — реальная роль или профессия, предмет в реальной функции. like — сходство: «как будто».",
     "cards": [
      {
       "t": "She works ___ a nurse at the local hospital.",
       "c": 1,
       "why": "Это её профессия — *as* a nurse."
      },
      {
       "t": "He eats ___ a horse!",
       "c": 0,
       "why": "Он не лошадь, только ест как лошадь — *like*."
      },
      {
       "t": "___ a teacher, I can't let you cheat.",
       "c": 1,
       "why": "Говорящий и правда учитель — *As* a teacher."
      },
      {
       "t": "Our new school looks ___ a palace.",
       "c": 0,
       "why": "Школа не дворец, только похожа — *like*."
      },
      {
       "t": "He used his coat ___ a blanket.",
       "c": 1,
       "why": "Пальто правда служило одеялом — *as* a blanket."
      },
      {
       "t": "Don't behave ___ a baby!",
       "c": 0,
       "why": "Он не младенец, только ведёт себя похоже — *like*."
      }
     ],
     "retry": {
      "cols": [
       "like — только похоже",
       "as — это правда его роль"
      ],
      "why": "as — реальная роль или профессия, предмет в реальной функции. like — сходство: «как будто».",
      "cards": [
       {
        "t": "My cousin got a job ___ a waiter.",
        "c": 1,
        "why": "Это его работа — *as* a waiter."
       },
       {
        "t": "She sings ___ an angel.",
        "c": 0,
        "why": "Она не ангел, только поёт похоже — *like*."
       },
       {
        "t": "___ your doctor, I advise you to rest.",
        "c": 1,
        "why": "Говорящий и правда врач — *As* your doctor."
       },
       {
        "t": "After the rain, the playground looks ___ a lake.",
        "c": 0,
        "why": "Площадка не озеро, только похожа — *like*."
       },
       {
        "t": "We used the box ___ a table.",
        "c": 1,
        "why": "Коробка правда служила столом — *as* a table."
       },
       {
        "t": "He talks ___ a famous politician.",
        "c": 0,
        "why": "Он не политик, только говорит похоже — *like*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужный вариант",
   "hint": "Профессия, роль, be known / regard — as. Сходство и look / sound / taste + существительное — like.",
   "items": [
    {
     "q": "My mum works ___ a dentist.",
     "opts": [
      {
       "t": "as",
       "ok": true,
       "why": "Это её профессия — *as* a dentist."
      },
      {
       "t": "like",
       "why": "*like* — «как будто»: она не дантист, а только похожа. Но это её работа — *as*."
      },
      {
       "t": "for",
       "why": "*for* — «на кого-то» (works for a company). Профессия — *as* a dentist."
      }
     ],
     "retry": {
      "q": "Tom got a summer job ___ a lifeguard.",
      "opts": [
       {
        "t": "as",
        "ok": true,
        "why": "Это его работа — *as* a lifeguard."
       },
       {
        "t": "like",
        "why": "*like* — «как будто». Но он правда спасатель — *as*."
       },
       {
        "t": "for",
        "why": "*for* — «на кого-то». Профессия — *as* a lifeguard."
       }
      ]
     }
    },
    {
     "q": "That ___ a good idea!",
     "opts": [
      {
       "t": "sounds like",
       "ok": true,
       "why": "sound + существительное → *sounds like* a good idea."
      },
      {
       "t": "sounds as",
       "why": "После sound перед существительным — *like*."
      },
      {
       "t": "sounds",
       "why": "Перед существительным (a good idea) после sound нужен *like*."
      }
     ],
     "retry": {
      "q": "This soup ___ chicken.",
      "opts": [
       {
        "t": "tastes like",
        "ok": true,
        "why": "taste + существительное → *tastes like* chicken."
       },
       {
        "t": "tastes as",
        "why": "После taste перед существительным — *like*."
       },
       {
        "t": "tastes",
        "why": "Перед существительным (chicken) после taste нужен *like*."
       }
      ]
     }
    },
    {
     "q": "She is known ___ the best Maths teacher in our town.",
     "opts": [
      {
       "t": "as",
       "ok": true,
       "why": "be known *as* — «известна как»."
      },
      {
       "t": "like",
       "why": "be known — только с *as*: known as the best teacher."
      },
      {
       "t": "for",
       "why": "known *for* — «известна чем-то» (known for her kindness). «Известна как» — *as*."
      }
     ],
     "retry": {
      "q": "We all regard him ___ the leader of our team.",
      "opts": [
       {
        "t": "as",
        "ok": true,
        "why": "regard … *as* — «считать кем-то»."
       },
       {
        "t": "like",
        "why": "regard — только с *as*: regard him as the leader."
       },
       {
        "t": "for",
        "why": "После regard … ставят *as*: regard him as the leader."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "like или as?",
   "say": "Впиши like или as.",
   "hint": "look / sound / smell / taste + существительное — like. as usual, such as — устойчивые выражения.",
   "items": [
    {
     "q": "You look ___ your dad — you've got the same eyes.",
     "answers": [
      "like"
     ],
     "why": "look + существительное → *look like* — «похож на».",
     "wrong": [
      {
       "a": [
        "as"
       ],
       "why": "После look перед существительным — *like*."
      }
     ],
     "other": "Сходство после look.",
     "retry": {
      "q": "This bread smells ___ my grandma's kitchen.",
      "answers": [
       "like"
      ],
      "why": "smell + существительное → *smells like*.",
      "wrong": [
       {
        "a": [
         "as"
        ],
        "why": "После smell перед существительным — *like*."
       }
      ],
      "other": "Сходство после smell."
     }
    },
    {
     "q": "___ usual, Ben forgot his homework.",
     "answers": [
      "as"
     ],
     "why": "Устойчивое выражение: *As usual* — «как обычно».",
     "wrong": [
      {
       "a": [
        "like"
       ],
       "why": "«Как обычно» — только *as usual*."
      }
     ],
     "other": "Устойчивое выражение «как обычно».",
     "retry": {
      "q": "The bus was late, ___ usual.",
      "answers": [
       "as"
      ],
      "why": "Устойчивое выражение: *as usual* — «как обычно».",
      "wrong": [
       {
        "a": [
         "like"
        ],
        "why": "«Как обычно» — только *as usual*."
       }
      ],
      "other": "Устойчивое выражение «как обычно»."
     }
    },
    {
     "q": "At school we study many sciences, such ___ Biology and Chemistry.",
     "answers": [
      "as"
     ],
     "why": "Устойчивое выражение: *such as* — «такие как».",
     "wrong": [
      {
       "a": [
        "like"
       ],
       "why": "После such — только *as*: such as."
      }
     ],
     "other": "Устойчивое выражение «такие как».",
     "retry": {
      "q": "I'd like a job outdoors, such ___ gardening.",
      "answers": [
       "as"
      ],
      "why": "Устойчивое выражение: *such as* — «например, такая как».",
      "wrong": [
       {
        "a": [
         "like"
        ],
        "why": "После such — только *as*: such as."
       }
      ],
      "other": "Устойчивое выражение «такие как»."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Работа у моря",
   "hint": "Профессия, be known — as. Сходство (looks / tastes + существительное) — like. such as — устойчивое.",
   "items": [
    {
     "names": [
      "Max",
      "Ella"
     ],
     "scene": "Элла рассказывает Максу о своей летней работе в кафе у моря.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Ella! I heard you've got a summer job."
      },
      {
       "who": 1,
       "t": "Yes! I work ___ a waitress in a café by the sea.",
       "opts": [
        {
         "t": "as",
         "ok": true,
         "why": "Это её работа — *as* a waitress."
        },
        {
         "t": "like",
         "why": "*like* — «как будто». Но она правда официантка — *as*."
        },
        {
         "t": "for",
         "why": "*for* — «на кого-то». Профессия — *as* a waitress."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! What's it like?"
      },
      {
       "who": 1,
       "t": "Busy! On Saturdays the café looks ___ a train station.",
       "opts": [
        {
         "t": "like",
         "ok": true,
         "why": "Кафе не вокзал, только похоже — *looks like*."
        },
        {
         "t": "as",
         "why": "Кафе не вокзал на самом деле — это сходство: *like*."
        },
        {
         "t": "such as",
         "why": "*such as* приводит примеры. Здесь сходство — *like*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Ha-ha! And what about your boss?"
      },
      {
       "who": 1,
       "t": "She's great. She's known ___ the friendliest boss in town.",
       "opts": [
        {
         "t": "as",
         "ok": true,
         "why": "be known *as* — «известна как»."
        },
        {
         "t": "like",
         "why": "be known — только с *as*."
        },
        {
         "t": "for",
         "why": "known *for* — «известна чем-то». «Известна как» — *as*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And the food?"
      },
      {
       "who": 1,
       "t": "Amazing! The fish soup tastes ___ heaven!",
       "opts": [
        {
         "t": "like",
         "ok": true,
         "why": "taste + существительное → *tastes like*."
        },
        {
         "t": "as",
         "why": "После taste перед существительным — *like*."
        },
        {
         "t": "such as",
         "why": "*such as* приводит примеры. Здесь сходство — *like*."
        }
       ]
      },
      {
       "who": 0,
       "t": "I must try it!"
      }
     ],
     "why": "works as a waitress; looks like a train station; known as; tastes like heaven.",
     "retry": {
      "names": [
       "Mr Hall",
       "Zoe"
      ],
      "scene": "Учитель, мистер Холл, расспрашивает Зои о планах на будущее.",
      "lines": [
       {
        "who": 0,
        "t": "Zoe, what would you like to do after school?"
       },
       {
        "who": 1,
        "t": "I'd like to work ___ a vet.",
        "opts": [
         {
          "t": "as",
          "ok": true,
          "why": "Это будущая профессия — *as* a vet."
         },
         {
          "t": "like",
          "why": "*like* — «как будто». А она хочет правда быть ветеринаром — *as*."
         },
         {
          "t": "for",
          "why": "*for* — «на кого-то». Профессия — *as* a vet."
         }
        ]
       },
       {
        "who": 0,
        "t": "That ___ a great choice!",
        "opts": [
         {
          "t": "sounds like",
          "ok": true,
          "why": "sound + существительное → *sounds like*."
         },
         {
          "t": "sounds as",
          "why": "После sound перед существительным — *like*."
         },
         {
          "t": "sounds",
          "why": "Перед существительным (a great choice) нужен *like*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Thanks! I'm good at subjects such ___ Biology and Chemistry.",
        "opts": [
         {
          "t": "as",
          "ok": true,
          "why": "Устойчивое выражение: *such as*."
         },
         {
          "t": "like",
          "why": "После such — только *as*."
         },
         {
          "t": "that",
          "why": "После such — *as*: such as Biology."
         }
        ]
       },
       {
        "who": 0,
        "t": "And you're so calm with animals — you're ___ a real vet already!",
        "opts": [
         {
          "t": "like",
          "ok": true,
          "why": "Зои ещё не ветеринар, только похожа на него — *like*."
         },
         {
          "t": "as",
          "why": "Зои пока не ветеринар на самом деле — это сходство: *like*."
         },
         {
          "t": "such as",
          "why": "*such as* приводит примеры. Здесь сходство — *like*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Ha-ha! Thank you, Mr Hall."
       }
      ],
      "why": "work as a vet; sounds like; such as; like a real vet (ещё не ветеринар)."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "Реальная профессия, as usual, be known — as. Сходство после look / taste + существительное — like.",
   "items": [
    {
     "s": "My sister works like an engineer at a big company.",
     "bad": 3,
     "fix": [
      "as"
     ],
     "why": "Это её профессия — *as* an engineer.",
     "wrong": [
      {
       "a": [
        "for"
       ],
       "why": "*for* — «на кого-то». Профессия — *as*."
      }
     ],
     "pick": {
      "2": "works — верно. Ошибка в слове после него.",
      "6": "at a big company — верно."
     },
     "retry": {
      "s": "He got a job like a cook in a restaurant.",
      "bad": 4,
      "fix": [
       "as"
      ],
      "why": "Это его работа — *as* a cook.",
      "wrong": [
       {
        "a": [
         "for"
        ],
        "why": "*for* — «на кого-то». Профессия — *as*."
       }
      ],
      "pick": {
       "3": "job — верно. Ошибка в слове после него.",
       "7": "in a restaurant — верно."
      }
     }
    },
    {
     "s": "You look as a real businessman in that suit!",
     "bad": 2,
     "fix": [
      "like"
     ],
     "why": "Он не бизнесмен, только похож: look *like*.",
     "wrong": [
      {
       "a": [
        "such as"
       ],
       "why": "Здесь сходство после look: *like*."
      }
     ],
     "pick": {
      "1": "look — верно. Ошибка в слове после него.",
      "4": "real — верно."
     },
     "retry": {
      "s": "This cake tastes as chocolate.",
      "bad": 3,
      "fix": [
       "like"
      ],
      "why": "taste + существительное → tastes *like*.",
      "wrong": [
       {
        "a": [
         "such as"
        ],
        "why": "Здесь сходство после taste: *like*."
       }
      ],
      "pick": {
       "2": "tastes — верно. Ошибка в слове после него."
      }
     }
    },
    {
     "s": "Like usual, our teacher started the lesson with a joke.",
     "bad": 0,
     "fix": [
      "As"
     ],
     "why": "«Как обычно» — *As usual*.",
     "wrong": [
      {
       "a": [
        "such as"
       ],
       "why": "«Как обычно» — *As usual*."
      }
     ],
     "pick": {
      "1": "usual — верно. Ошибка в слове перед ним.",
      "4": "started — верно."
     },
     "retry": {
      "s": "He's known like the funniest boy in our class.",
      "bad": 2,
      "fix": [
       "as"
      ],
      "why": "be known *as* — «известен как».",
      "wrong": [
       {
        "a": [
         "for"
        ],
        "why": "known for — «известен чем-то». «Известен как» — *as*."
       }
      ],
      "pick": {
       "1": "known — верно. Ошибка в слове после него.",
       "4": "funniest — верно."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Сходство или роль?",
   "hint": "like — «похоже на, как будто». as — реальная роль, профессия или выражение (as usual).",
   "items": [
    {
     "task": "Нажми на все слова *like* и *as*, которые значат «похоже на, как будто» (сходство, а не настоящая роль).",
     "text": "My uncle works as a chef. His kitchen looks like a spaceship, and he cooks like a magician. As usual, he made a cake for my birthday. It looked like a castle and tasted like a dream! My aunt works as a nurse.",
     "ok": [
      9,
      15,
      29,
      34
     ],
     "notes": {
      "3": "works as a chef — это его настоящая профессия, а не сходство.",
      "18": "As usual — «как обычно», устойчивое выражение.",
      "40": "works as a nurse — это её настоящая профессия."
     },
     "why": "Сходство — like: looks like a spaceship, cooks like a magician, looked like a castle, tasted like a dream. as — настоящая профессия и as usual.",
     "retry": {
      "task": "Нажми на все слова *like* и *as*, которые значат «похоже на, как будто» (сходство, а не настоящая роль).",
      "text": "My cousin Kate works as a teacher. Her classroom looks like a jungle — it's full of plants! She sings like a bird, and when she's angry, she sounds like a lion. As usual, she is taking her class to the zoo today, and she's dressed like a zookeeper!",
      "ok": [
       10,
       20,
       29,
       46
      ],
      "notes": {
       "4": "works as a teacher — это её настоящая профессия.",
       "32": "As usual — «как обычно», устойчивое выражение."
      },
      "why": "Сходство — like: looks like a jungle, sings like a bird, sounds like a lion, dressed like a zookeeper. as — профессия и as usual."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши, сохранив смысл.",
   "hint": "Профессия — work as + a / an + профессия. «Похож на» — look like + существительное.",
   "items": [
    {
     "src": "Sarah is a nurse. She works at a hospital.",
     "task": "Начни так: Sarah works …",
     "answers": [
      "Sarah works as a nurse at a hospital.",
      "Sarah works at a hospital as a nurse.",
      "Sarah works as a nurse in a hospital.",
      "Sarah works in a hospital as a nurse."
     ],
     "why": "Профессия — *works as a nurse*.",
     "wrong": [
      {
       "a": [
        "Sarah works like a nurse at a hospital.",
        "Sarah works like a nurse in a hospital.",
        "Sarah works at a hospital like a nurse."
       ],
       "why": "*like* — «как будто». Но она правда медсестра — *as*."
      },
      {
       "a": [
        "Sarah works as nurse at a hospital.",
        "Sarah works as nurse in a hospital."
       ],
       "why": "Перед профессией нужен *a*: as *a* nurse."
      }
     ],
     "other": "work as + a + профессия.",
     "retry": {
      "src": "My uncle is a pilot. He works for a big airline.",
      "task": "Начни так: My uncle works …",
      "answers": [
       "My uncle works as a pilot for a big airline.",
       "My uncle works for a big airline as a pilot."
      ],
      "why": "Профессия — *works as a pilot*.",
      "wrong": [
       {
        "a": [
         "My uncle works like a pilot for a big airline.",
         "My uncle works for a big airline like a pilot."
        ],
        "why": "*like* — «как будто». Но он правда пилот — *as*."
       },
       {
        "a": [
         "My uncle works as pilot for a big airline.",
         "My uncle works for a big airline as pilot."
        ],
        "why": "Перед профессией нужен *a*: as *a* pilot."
       }
      ],
      "other": "work as + a + профессия."
     }
    },
    {
     "src": "Your bag is very similar to a small suitcase.",
     "task": "Начни так: Your bag looks …",
     "answers": [
      "Your bag looks like a small suitcase."
     ],
     "why": "«Похожа на» — *looks like* + существительное.",
     "wrong": [
      {
       "a": [
        "Your bag looks as a small suitcase."
       ],
       "why": "Сумка не чемодан, только похожа — *like*."
      },
      {
       "a": [
        "Your bag looks a small suitcase."
       ],
       "why": "Перед существительным после look нужен *like*."
      }
     ],
     "other": "look like + существительное.",
     "retry": {
      "src": "In this photo, you are very similar to your grandad.",
      "task": "Начни так: In this photo, you look …",
      "answers": [
       "In this photo, you look like your grandad.",
       "In this photo you look like your grandad."
      ],
      "why": "«Похож на» — *look like* + существительное.",
      "wrong": [
       {
        "a": [
         "In this photo, you look as your grandad.",
         "In this photo you look as your grandad."
        ],
        "why": "Ты не дедушка, только похож — *like*."
       },
       {
        "a": [
         "In this photo, you look your grandad.",
         "In this photo you look your grandad."
        ],
        "why": "Перед существительным после look нужен *like*."
       }
      ],
      "other": "look like + существительное."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Без ошибок?",
   "hint": "Профессия, known, such, usual — as. Сходство перед существительным — like. Перед прилагательным (tired) like не нужен.",
   "items": [
    {
     "q": "Правильно ли составлено каждое предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "works as; look tired (без like); sounds like + существительное; known as; used … as.",
     "rows": [
      {
       "s": "My dad works as a taxi driver.",
       "ok": true,
       "why": "Профессия — as, верно.",
       "brief": "works as — верно."
      },
      {
       "s": "You look like tired today.",
       "ok": false,
       "why": "Перед tired like не нужен: You look *tired* today.",
       "brief": "Без like."
      },
      {
       "s": "That sounds like fun!",
       "ok": true,
       "why": "sound + существительное → sounds like fun, верно.",
       "brief": "sounds like — верно."
      },
      {
       "s": "She is known like a great singer.",
       "ok": false,
       "why": "be known *as*: She is known as a great singer.",
       "brief": "Нужно known as."
      },
      {
       "s": "We used an old box as a table.",
       "ok": true,
       "why": "Коробка правда служила столом — as, верно.",
       "brief": "used … as — верно."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено каждое предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "looks like + существительное; works as; as usual; such as; tastes like.",
      "rows": [
       {
        "s": "Your new phone looks like mine.",
        "ok": true,
        "why": "look like + mine — «похож на мой», верно.",
        "brief": "looks like — верно."
       },
       {
        "s": "Mark works like a waiter in the evenings.",
        "ok": false,
        "why": "Это его работа: Mark works *as* a waiter.",
        "brief": "Нужно as."
       },
       {
        "s": "As usual, the bus was late.",
        "ok": true,
        "why": "As usual — «как обычно», верно.",
        "brief": "As usual — верно."
       },
       {
        "s": "I love sports such like tennis and swimming.",
        "ok": false,
        "why": "Устойчиво: *such as* tennis and swimming.",
        "brief": "Нужно such as."
       },
       {
        "s": "This tea tastes like strawberries.",
        "ok": true,
        "why": "taste + существительное → tastes like, верно.",
        "brief": "tastes like — верно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и конец",
   "hint": "После as — роль или профессия; после like — то, на что похоже. as usual и such as — устойчивые.",
   "items": [
    {
     "pairs": [
      {
       "l": "She works as",
       "r": "a nurse at the city hospital.",
       "why": "Профессия — works as a nurse."
      },
      {
       "l": "Our classroom looks like",
       "r": "a museum.",
       "why": "Класс похож на музей — looks like."
      },
      {
       "l": "As usual,",
       "r": "Tom was the last to arrive.",
       "why": "As usual — «как обычно»."
      },
      {
       "l": "I love subjects such as",
       "r": "History and Geography.",
       "why": "such as — «такие как» + примеры."
      },
      {
       "l": "That sounds like",
       "r": "a great plan!",
       "why": "sounds like + существительное."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "My brother got a job as",
        "r": "a waiter in a café.",
        "why": "Работа — a job as a waiter."
       },
       {
        "l": "Your new bag looks like",
        "r": "a small suitcase.",
        "why": "Похожа на чемодан — looks like."
       },
       {
        "l": "He is known as",
        "r": "the best football player in our school.",
        "why": "be known as — «известен как»."
       },
       {
        "l": "This chocolate tastes like",
        "r": "oranges.",
        "why": "tastes like + существительное."
       },
       {
        "l": "Stop shouting! You sound like",
        "r": "an angry lion.",
        "why": "sound like — «звучишь как»; ты не лев — сходство."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "like — сходство (look / sound / taste like, eat like a horse). as — профессия, роль, as usual, such as, known as.",
   "items": [
    {
     "q": "В четыре фразы нужно вставить like, в одну — as. Найди её.",
     "cards": [
      {
       "t": "look ___ a film star",
       "why": "like: «выглядеть как кинозвезда» — сходство."
      },
      {
       "t": "sound ___ fun",
       "why": "like: sound + существительное."
      },
      {
       "t": "taste ___ honey",
       "why": "like: taste + существительное."
      },
      {
       "t": "eat ___ a horse",
       "why": "like: «есть как лошадь» — сходство."
      },
      {
       "t": "work ___ a clerk",
       "why": "Лишнее: это профессия — *work as a clerk*.",
       "ok": true
      }
     ],
     "why": "Сходство — like; профессия — as.",
     "retry": {
      "q": "В четыре фразы нужно вставить as, в одну — like. Найди её.",
      "cards": [
       {
        "t": "___ usual",
        "why": "as: устойчивое as usual."
       },
       {
        "t": "such ___",
        "why": "as: устойчивое such as."
       },
       {
        "t": "known ___ a hero",
        "why": "as: be known as."
       },
       {
        "t": "work ___ a doctor",
        "why": "as: профессия."
       },
       {
        "t": "smell ___ roses",
        "why": "Лишнее: smell + существительное — *smell like roses*.",
        "ok": true
       }
      ],
      "why": "as usual, such as, known as, work as — с as; smell like — сходство."
     }
    }
   ]
  }
 ]
};
