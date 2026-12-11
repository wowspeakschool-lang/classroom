/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-present-simple-form",
 "grade": 9,
 "group": "10+",
 "module": "Module 1 · Celebrations",
 "topic": "Present Simple",
 "title": "He celebrates, she watches: -s, -es, -ies",
 "memo": {
  "rule": "Present Simple — утверждение. С I / you / we / they глагол как в словаре. С he / she / it (один человек, одна вещь) — глагол + {o:-s}.",
  "table": {
   "head": [
    "Кто",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "I / you / we / they\nmy parents, my friends",
     "V",
     "We {b:decorate} the house.\nМы украшаем дом."
    ],
    [
     "he / she / it\nmy mum, the town",
     "V + {o:s}",
     "She decorate{o:s} the house.\nОна украшает дом."
    ]
   ]
  },
  "tables": [
   {
    "title": "Как пишется окончание с he / she / it",
    "head": [
     "Глагол кончается на",
     "Что делаем",
     "Пример"
    ],
    "rows": [
     [
      "почти все глаголы",
      "+ {o:s}",
      "make{o:s}\ncelebrate{o:s}"
     ],
     [
      "-ss, -sh, -ch,\n-x, -o",
      "+ {o:es}",
      "miss{o:es}\nwash{o:es}\nwatch{o:es}\nmix{o:es}\ngo{o:es}"
     ],
     [
      "согласная + y",
      "y → {o:ies}",
      "fr{o:ies}\ncarr{o:ies}"
     ],
     [
      "гласная + y",
      "+ {o:s}",
      "pay{o:s}, play{o:s}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My sister watchs TV.",
    "good": "My sister watches TV.",
    "why": "После *-ch* — *-es*."
   },
   {
    "bad": "The baby crys.",
    "good": "The baby cries.",
    "why": "Согласная + *y* → *-ies*."
   },
   {
    "bad": "They goes to the parade.",
    "good": "They go to the parade.",
    "why": "С *they* окончание не нужно."
   }
  ],
  "remember": "{o:-s} — только когда речь об одном: he, she, it, my dad, the shop. С I, you, we, they — глагол без окончания.",
  "note": "*have* → {o:has}: She *has* a big family. *do* → {o:does}.",
  "examples": [
   {
    "en": "My grandma fries doughnuts for Hanukkah.",
    "ru": "Бабушка жарит пончики на Хануку."
   },
   {
    "en": "Dad watches the parade on TV.",
    "ru": "Папа смотрит парад по телевизору."
   },
   {
    "en": "My little brother plays the drums at the carnival.",
    "ru": "Мой младший брат играет на барабанах на карнавале."
   },
   {
    "en": "We go to the bonfire with our neighbours.",
    "ru": "Мы ходим на костёр с соседями."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "-s, -es или -ies?",
   "say": "Как пишется глагол с he / she / it? Разложи глаголы по столбикам.",
   "hint": "Посмотри на конец глагола: -ss, -sh, -ch, -x, -o — особый случай; y после согласной — тоже. Остальные просто получают -s.",
   "items": [
    {
     "cols": [
      "+ s",
      "+ es",
      "y → ies"
     ],
     "why": "+ s — почти все глаголы и гласная + y (play → plays). + es — после -ss, -sh, -ch, -x, -o. Согласная + y → -ies.",
     "cards": [
      {
       "t": "decorate",
       "c": 0,
       "why": "Обычный глагол: *decorates*."
      },
      {
       "t": "watch",
       "c": 1,
       "why": "Кончается на *-ch*: *watches*."
      },
      {
       "t": "carry",
       "c": 2,
       "why": "Согласная *r* + *y*: *carries*."
      },
      {
       "t": "play",
       "c": 0,
       "why": "Гласная *a* + *y* — просто +s: *plays*."
      },
      {
       "t": "go",
       "c": 1,
       "why": "Кончается на *-o*: *goes*."
      },
      {
       "t": "fry",
       "c": 2,
       "why": "Согласная *r* + *y*: *fries*."
      }
     ],
     "retry": {
      "cols": [
       "+ s",
       "+ es",
       "y → ies"
      ],
      "why": "+ s — почти все глаголы и гласная + y (enjoy → enjoys). + es — после -ss, -sh, -ch, -x, -o. Согласная + y → -ies.",
      "cards": [
       {
        "t": "enjoy",
        "c": 0,
        "why": "Гласная *o* + *y* — просто +s: *enjoys*."
       },
       {
        "t": "wash",
        "c": 1,
        "why": "Кончается на *-sh*: *washes*."
       },
       {
        "t": "hurry",
        "c": 2,
        "why": "Согласная *r* + *y*: *hurries*."
       },
       {
        "t": "dance",
        "c": 0,
        "why": "Обычный глагол: *dances*."
       },
       {
        "t": "mix",
        "c": 1,
        "why": "Кончается на *-x*: *mixes*."
       },
       {
        "t": "fly",
        "c": 2,
        "why": "Согласная *l* + *y*: *flies*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "Кто делает? Один (he / she / it) — глагол с -s / -es / -ies. Много (we / they) или I / you — без окончания.",
   "items": [
    {
     "q": "Every December my mum ___ the whole house with lights.",
     "opts": [
      {
       "t": "decorates",
       "why": "*my mum* — она: глагол + *s* — *decorates*.",
       "ok": true
      },
      {
       "t": "decorate",
       "why": "*my mum* — она, одна: нужно окончание — *decorates*."
      },
      {
       "t": "decorating",
       "why": "Одна *-ing* форма не может быть сказуемым. Привычка каждый декабрь — Present Simple: *decorates*."
      }
     ],
     "retry": {
      "q": "On Diwali, my friend Priya ___ small oil lamps.",
      "opts": [
       {
        "t": "lights",
        "why": "*my friend Priya* — она: глагол + *s* — *lights*.",
        "ok": true
       },
       {
        "t": "light",
        "why": "*Priya* — она, одна: нужно окончание — *lights*."
       },
       {
        "t": "lighting",
        "why": "Одна *-ing* форма не может быть сказуемым. Каждый год на Дивали — Present Simple: *lights*."
       }
      ]
     }
    },
    {
     "q": "My grandparents ___ to the carnival every year.",
     "opts": [
      {
       "t": "go",
       "why": "*my grandparents* — они: глагол без окончания — *go*.",
       "ok": true
      },
      {
       "t": "goes",
       "why": "*goes* — для одного (he / she). *my grandparents* — они: *go*."
      },
      {
       "t": "gos",
       "why": "Такой формы нет: с he / she — *goes*, а с *they* вообще без окончания — *go*."
      }
     ],
     "retry": {
      "q": "My cousins ___ to our house for Thanksgiving.",
      "opts": [
       {
        "t": "come",
        "why": "*my cousins* — они: глагол без окончания — *come*.",
        "ok": true
       },
       {
        "t": "comes",
        "why": "*comes* — для одного (he / she). *my cousins* — они: *come*."
       },
       {
        "t": "comming",
        "why": "Такого слова нет (правильно пишется *coming*), и это не Present Simple. С *they* — просто *come*."
       }
      ]
     }
    },
    {
     "q": "Grandma ___ doughnuts for Hanukkah.",
     "opts": [
      {
       "t": "fries",
       "why": "*fry*: согласная + *y* → *-ies*: *fries*.",
       "ok": true
      },
      {
       "t": "frys",
       "why": "Согласная *r* + *y* → *-ies*: *fries*."
      },
      {
       "t": "fry",
       "why": "*Grandma* — она: нужно окончание — *fries*."
      }
     ],
     "retry": {
      "q": "My little brother ___ when the fireworks start.",
      "opts": [
       {
        "t": "cries",
        "why": "*cry*: согласная + *y* → *-ies*: *cries*.",
        "ok": true
       },
       {
        "t": "crys",
        "why": "Согласная *r* + *y* → *-ies*: *cries*."
       },
       {
        "t": "cry",
        "why": "*my little brother* — он: нужно окончание — *cries*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол из скобок в Present Simple.",
   "hint": "Один (he / she / it) — окончание: -s, после -ss, -sh, -ch, -x, -o — -es, согласная + y — -ies. Много — без окончания.",
   "items": [
    {
     "q": "My uncle ___ the parade from his balcony. (watch)",
     "answers": [
      "watches"
     ],
     "why": "*my uncle* — он; *watch* кончается на *-ch*: *watches*.",
     "wrong": [
      {
       "a": [
        "watchs"
       ],
       "why": "После *-ch* пишем *-es*: *watches*."
      },
      {
       "a": [
        "watch"
       ],
       "why": "*my uncle* — он, один: нужно окончание — *watches*."
      }
     ],
     "other": "Он — окончание; после -ch — -es.",
     "retry": {
      "q": "Our teacher ___ us a happy New Year. (wish)",
      "answers": [
       "wishes"
      ],
      "why": "*our teacher* — он / она; *wish* кончается на *-sh*: *wishes*.",
      "wrong": [
       {
        "a": [
         "wishs"
        ],
        "why": "После *-sh* пишем *-es*: *wishes*."
       },
       {
        "a": [
         "wish"
        ],
        "why": "*our teacher* — один человек: нужно окончание — *wishes*."
       }
      ],
      "other": "Один человек — окончание; после -sh — -es."
     }
    },
    {
     "q": "Every spring our town ___ a big flower festival. (have)",
     "answers": [
      "has"
     ],
     "why": "*our town* — it: *have* → *has*.",
     "wrong": [
      {
       "a": [
        "haves"
       ],
       "why": "У *have* особая форма: *has*."
      },
      {
       "a": [
        "have"
       ],
       "why": "*our town* — it, один: *has*."
      }
     ],
     "other": "have с he / she / it — особая форма.",
     "retry": {
      "q": "My sister ___ a party for her friends every summer. (have)",
      "answers": [
       "has"
      ],
      "why": "*my sister* — она: *have* → *has*.",
      "wrong": [
       {
        "a": [
         "haves"
        ],
        "why": "У *have* особая форма: *has*."
       },
       {
        "a": [
         "have"
        ],
        "why": "*my sister* — она, одна: *has*."
       }
      ],
      "other": "have с he / she / it — особая форма."
     }
    },
    {
     "q": "Lucy ___ for the birthday cake. (pay)",
     "answers": [
      "pays"
     ],
     "why": "*pay*: гласная *a* + *y* — просто *+s*: *pays*.",
     "wrong": [
      {
       "a": [
        "paies",
        "payes"
       ],
       "why": "Перед *y* гласная *a*, поэтому просто *+s*: *pays*."
      },
      {
       "a": [
        "pay"
       ],
       "why": "*Lucy* — она: нужно окончание — *pays*."
      }
     ],
     "other": "Гласная + y — просто -s.",
     "retry": {
      "q": "Tom ___ in the school band at every celebration. (play)",
      "answers": [
       "plays"
      ],
      "why": "*play*: гласная *a* + *y* — просто *+s*: *plays*.",
      "wrong": [
       {
        "a": [
         "plaies",
         "playes"
        ],
        "why": "Перед *y* гласная *a*, поэтому просто *+s*: *plays*."
       },
       {
        "a": [
         "play"
        ],
        "why": "*Tom* — он: нужно окончание — *plays*."
       }
      ],
      "other": "Гласная + y — просто -s."
     }
    },
    {
     "q": "We ___ to the bonfire with our neighbours. (go)",
     "answers": [
      "go"
     ],
     "why": "*we* — мы: глагол без окончания — *go*.",
     "wrong": [
      {
       "a": [
        "goes"
       ],
       "why": "*goes* — для одного (he / she / it). С *we* — без окончания: *go*."
      }
     ],
     "other": "We — без окончания.",
     "retry": {
      "q": "My friends ___ funny costumes at Halloween. (wear)",
      "answers": [
       "wear"
      ],
      "why": "*my friends* — они: глагол без окончания — *wear*.",
      "wrong": [
       {
        "a": [
         "wears"
        ],
        "why": "*wears* — для одного. *my friends* — они: *wear*."
       }
      ],
      "other": "They — без окончания."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки в рассказе",
   "hint": "Проверь каждый глагол: кто его делает — один или много? И правильно ли написано окончание?",
   "items": [
    {
     "task": "Нажми на все глаголы, в которых ошибка.",
     "text": "My family loves Christmas. Mum decorate the tree and Dad buys the presents. My brothers make a snowman, and my little sister watchs them from the window. Grandma always cry when she opens our cards.",
     "ok": [
      5,
      22,
      29
     ],
     "notes": {
      "2": "*loves* — верно: my family — it, + s.",
      "10": "*buys* — верно: гласная + y, просто + s.",
      "15": "*make* — верно: my brothers — они, без окончания.",
      "32": "*opens* — верно: she — + s."
     },
     "why": "Ошибки: Mum *decorates* (она — + s), my sister *watches* (после -ch — -es), Grandma *cries* (согласная + y → -ies).",
     "retry": {
      "task": "Нажми на все глаголы, в которых ошибка.",
      "text": "On Bonfire Night our town has a big party. My dad carrys the wood, and my brothers help him. Mum make hot soup for everyone. The fireworks start at eight, and my dog hides under the bed. He hate the noise!",
      "ok": [
       11,
       20,
       38
      ],
      "notes": {
       "5": "*has* — верно: our town — it, have → has.",
       "17": "*help* — верно: my brothers — они, без окончания.",
       "27": "*start* — верно: the fireworks — они, без окончания.",
       "33": "*hides* — верно: my dog — it, + s."
      },
      "why": "Ошибки: my dad *carries* (согласная + y → -ies), Mum *makes* (она — + s), he *hates* (он — + s)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи про другого",
   "say": "Перепиши предложение, начав со слов из задания. Остальное не меняй.",
   "hint": "Новый «кто» — один (he / she)? Добавь окончание и проверь, как оно пишется. Много — убери окончание.",
   "items": [
    {
     "src": "I watch the fireworks from the roof.",
     "task": "Начни с My brother …",
     "answers": [
      "My brother watches the fireworks from the roof."
     ],
     "why": "*my brother* — он: *watch* → *watches* (после -ch — -es).",
     "wrong": [
      {
       "a": [
        "My brother watchs the fireworks from the roof."
       ],
       "why": "После *-ch* пишем *-es*: *watches*."
      },
      {
       "a": [
        "My brother watch the fireworks from the roof."
       ],
       "why": "*my brother* — он: нужно окончание — *watches*."
      }
     ],
     "other": "Начни так: My brother watches …",
     "retry": {
      "src": "I wash the dishes after the party.",
      "task": "Начни с My sister …",
      "answers": [
       "My sister washes the dishes after the party."
      ],
      "why": "*my sister* — она: *wash* → *washes* (после -sh — -es).",
      "wrong": [
       {
        "a": [
         "My sister washs the dishes after the party."
        ],
        "why": "После *-sh* пишем *-es*: *washes*."
       },
       {
        "a": [
         "My sister wash the dishes after the party."
        ],
        "why": "*my sister* — она: нужно окончание — *washes*."
       }
      ],
      "other": "Начни так: My sister washes …"
     }
    },
    {
     "src": "I carry the lanterns in the parade.",
     "task": "Начни с Anna …",
     "answers": [
      "Anna carries the lanterns in the parade."
     ],
     "why": "*Anna* — она: *carry* → *carries* (согласная + y → -ies).",
     "wrong": [
      {
       "a": [
        "Anna carrys the lanterns in the parade."
       ],
       "why": "Согласная *r* + *y* → *-ies*: *carries*."
      },
      {
       "a": [
        "Anna carry the lanterns in the parade."
       ],
       "why": "*Anna* — она: нужно окончание — *carries*."
      }
     ],
     "other": "Начни так: Anna carries …",
     "retry": {
      "src": "I try all the traditional food at the festival.",
      "task": "Начни с Dad …",
      "answers": [
       "Dad tries all the traditional food at the festival."
      ],
      "why": "*Dad* — он: *try* → *tries* (согласная + y → -ies).",
      "wrong": [
       {
        "a": [
         "Dad trys all the traditional food at the festival."
        ],
        "why": "Согласная *r* + *y* → *-ies*: *tries*."
       },
       {
        "a": [
         "Dad try all the traditional food at the festival."
        ],
        "why": "*Dad* — он: нужно окончание — *tries*."
       }
      ],
      "other": "Начни так: Dad tries …"
     }
    },
    {
     "src": "My cousin plays the drums at the carnival.",
     "task": "Начни с My cousins …",
     "answers": [
      "My cousins play the drums at the carnival."
     ],
     "why": "*my cousins* — они: окончание убираем — *play*.",
     "wrong": [
      {
       "a": [
        "My cousins plays the drums at the carnival."
       ],
       "why": "*my cousins* — их несколько: глагол без окончания — *play*."
      }
     ],
     "other": "Начни так: My cousins play …",
     "retry": {
      "src": "My aunt goes to the Rio Carnival every year.",
      "task": "Начни с My aunt and uncle …",
      "answers": [
       "My aunt and uncle go to the Rio Carnival every year."
      ],
      "why": "*my aunt and uncle* — они: окончание убираем — *go*.",
      "wrong": [
       {
        "a": [
         "My aunt and uncle goes to the Rio Carnival every year."
        ],
        "why": "*my aunt and uncle* — двое, они: глагол без окончания — *go*."
       }
      ],
      "other": "Начни так: My aunt and uncle go …"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Китайский Новый год",
   "say": "Выбери правильную форму в каждой реплике.",
   "hint": "Один (he / she / it, everyone) — глагол с окончанием. Много (they, my parents) — без окончания. Помни правила -es и -ies.",
   "items": [
    {
     "names": [
      "Mia",
      "Leo"
     ],
     "scene": "Мия рассказывает Лео, как её семья встречает Китайский Новый год.",
     "lines": [
      {
       "who": 1,
       "t": "How does your family celebrate Chinese New Year, Mia?"
      },
      {
       "who": 0,
       "t": "My grandma ___ the whole house a week before.",
       "opts": [
        {
         "t": "cleans",
         "why": "*my grandma* — она: + s — *cleans*.",
         "ok": true
        },
        {
         "t": "clean",
         "why": "*my grandma* — она, одна: нужно окончание — *cleans*."
        },
        {
         "t": "cleanes",
         "why": "*-es* пишем только после -ss, -sh, -ch, -x, -o. Здесь просто + s: *cleans*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Why?"
      },
      {
       "who": 0,
       "t": "To sweep away bad luck! Then my parents ___ red lanterns everywhere.",
       "opts": [
        {
         "t": "hang",
         "why": "*my parents* — они: без окончания — *hang*.",
         "ok": true
        },
        {
         "t": "hangs",
         "why": "*my parents* — двое, они: окончание не нужно — *hang*."
        },
        {
         "t": "hanges",
         "why": "*my parents* — они: окончание не нужно — *hang*."
        }
       ]
      },
      {
       "who": 1,
       "t": "What about food?"
      },
      {
       "who": 0,
       "t": "My aunt ___ a big fish. It means a lucky year!",
       "opts": [
        {
         "t": "fries",
         "why": "*fry*: согласная + *y* → *-ies*: *fries*.",
         "ok": true
        },
        {
         "t": "frys",
         "why": "Согласная *r* + *y* → *-ies*: *fries*."
        },
        {
         "t": "fry",
         "why": "*my aunt* — она: нужно окончание — *fries*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And at midnight?"
      },
      {
       "who": 0,
       "t": "Everyone ___ outside to watch the fireworks.",
       "opts": [
        {
         "t": "goes",
         "why": "*everyone* («все») по-английски — как *he / she*: *goes*.",
         "ok": true
        },
        {
         "t": "go",
         "why": "*everyone* в английском — как один человек: нужно окончание — *goes*."
        },
        {
         "t": "gos",
         "why": "После *-o* пишем *-es*: *goes*."
        }
       ]
      }
     ],
     "why": "Один (she, my aunt, everyone) — глагол с окончанием; много (my parents) — без. -es после -o, согласная + y → -ies.",
     "retry": {
      "names": [
       "Ella",
       "Sam"
      ],
      "scene": "Сэм рассказывает Элле, как его семья отмечает день рождения младшей сестры.",
      "lines": [
       {
        "who": 0,
        "t": "What do you do on your sister's birthday, Sam?"
       },
       {
        "who": 1,
        "t": "Mum ___ a huge chocolate cake.",
        "opts": [
         {
          "t": "bakes",
          "why": "*Mum* — она: + s — *bakes*.",
          "ok": true
         },
         {
          "t": "bake",
          "why": "*Mum* — она, одна: нужно окончание — *bakes*."
         },
         {
          "t": "baking",
          "why": "Одна *-ing* форма не может быть сказуемым. Каждый год — Present Simple: *bakes*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yum! And the party?"
       },
       {
        "who": 1,
        "t": "My sister and her friends ___ games in the garden.",
        "opts": [
         {
          "t": "play",
          "why": "*my sister and her friends* — они: без окончания — *play*.",
          "ok": true
         },
         {
          "t": "plays",
          "why": "Тут несколько человек — они: окончание не нужно — *play*."
         },
         {
          "t": "plaies",
          "why": "Такой формы нет: гласная + y — просто + s, а с *they* окончания нет вообще: *play*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What about presents?"
       },
       {
        "who": 1,
        "t": "Grandpa always ___ her a funny toy.",
        "opts": [
         {
          "t": "buys",
          "why": "*buy*: гласная *u* + *y* — просто + s: *buys*.",
          "ok": true
         },
         {
          "t": "buies",
          "why": "Перед *y* гласная *u*, поэтому просто + s: *buys*."
         },
         {
          "t": "buy",
          "why": "*Grandpa* — он: нужно окончание — *buys*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And then?"
       },
       {
        "who": 1,
        "t": "She ___ out the candles, and we all sing!",
        "opts": [
         {
          "t": "blows",
          "why": "*she* — + s: *blows*.",
          "ok": true
         },
         {
          "t": "blowes",
          "why": "*-es* пишем только после -ss, -sh, -ch, -x, -o. Здесь просто + s: *blows*."
         },
         {
          "t": "blow",
          "why": "*she* — нужно окончание: *blows*."
         }
        ]
       }
      ],
      "why": "Один (Mum, Grandpa, she) — глагол с окончанием; много (my sister and her friends) — без. Гласная + y — просто + s."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Найди её и исправь.",
   "hint": "Найди, кто делает действие, — один или много. Потом проверь, как написано окончание.",
   "items": [
    {
     "s": "Every Christmas my aunt send us a card from Australia.",
     "bad": 4,
     "fix": [
      "sends"
     ],
     "why": "*my aunt* — она: *sends*.",
     "pick": {
      "5": "*us* на месте. Ошибка в глаголе: кто отправляет — одна тётя."
     },
     "wrong": [
      {
       "a": [
        "sendes"
       ],
       "why": "*-es* — только после -ss, -sh, -ch, -x, -o. Здесь просто + s: *sends*."
      }
     ],
     "retry": {
      "s": "Every Easter my grandma paint eggs with us.",
      "bad": 4,
      "fix": [
       "paints"
      ],
      "why": "*my grandma* — она: *paints*.",
      "pick": {
       "5": "*eggs* на месте. Ошибка в глаголе: кто красит — одна бабушка."
      },
      "wrong": [
       {
        "a": [
         "paintes"
        ],
        "why": "*-es* — только после -ss, -sh, -ch, -x, -o. Здесь просто + s: *paints*."
       }
      ]
     }
    },
    {
     "s": "My little brother trys on his costume ten times a day!",
     "bad": 3,
     "fix": [
      "tries"
     ],
     "why": "Согласная *r* + *y* → *-ies*: *tries*.",
     "pick": {
      "6": "*costume* на месте. Ошибка в написании глагола."
     },
     "wrong": [
      {
       "a": [
        "tryes",
        "try"
       ],
       "why": "*my little brother* — он: нужно окончание, а после согласной *y* меняем на *i* и добавляем *-es* — *tries*."
      }
     ],
     "retry": {
      "s": "The baby crys when the music is loud.",
      "bad": 2,
      "fix": [
       "cries"
      ],
      "why": "Согласная *r* + *y* → *-ies*: *cries*.",
      "pick": {
       "6": "*is* на месте: the music — it. Ошибка в написании другого глагола."
      },
      "wrong": [
       {
        "a": [
         "cryes",
         "cry"
        ],
        "why": "*the baby* — один (it): нужно окончание, а после согласной *y* меняем на *i* и добавляем *-es* — *cries*."
       }
      ]
     }
    },
    {
     "s": "Our neighbours watches the parade from their window.",
     "bad": 2,
     "fix": [
      "watch"
     ],
     "why": "*our neighbours* — они: без окончания — *watch*.",
     "pick": {
      "6": "*their* на месте. Ошибка в глаголе: соседей много."
     },
     "wrong": [
      {
       "a": [
        "watchs"
       ],
       "why": "*our neighbours* — они: окончание не нужно совсем — *watch*."
      }
     ],
     "retry": {
      "s": "My parents goes to the market before the festival.",
      "bad": 2,
      "fix": [
       "go"
      ],
      "why": "*my parents* — они: без окончания — *go*.",
      "pick": {
       "5": "*market* на месте. Ошибка в глаголе: родителей двое."
      },
      "wrong": [
       {
        "a": [
         "gos"
        ],
        "why": "*my parents* — они: окончание не нужно совсем — *go*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Представь, как пишется каждый глагол с he / she / it. Смотри на последнюю букву (и на букву перед y).",
   "items": [
    {
     "q": "Какой глагол с he / she / it пишется НЕ так, как остальные?",
     "cards": [
      {
       "t": "play",
       "ok": true,
       "why": "Гласная + *y* — просто + s: *plays*. У остальных — *-es*."
      },
      {
       "t": "watch",
       "why": "*-ch* → *watches*."
      },
      {
       "t": "wash",
       "why": "*-sh* → *washes*."
      },
      {
       "t": "mix",
       "why": "*-x* → *mixes*."
      },
      {
       "t": "go",
       "why": "*-o* → *goes*."
      }
     ],
     "why": "-es — после -ss, -sh, -ch, -x, -o. Гласная + y — просто -s.",
     "retry": {
      "q": "Какой глагол с he / she / it пишется НЕ так, как остальные?",
      "cards": [
       {
        "t": "stay",
        "ok": true,
        "why": "Гласная *a* + *y* — просто + s: *stays*. У остальных — *-ies*."
       },
       {
        "t": "cry",
        "why": "Согласная + *y* → *cries*."
       },
       {
        "t": "fly",
        "why": "Согласная + *y* → *flies*."
       },
       {
        "t": "carry",
        "why": "Согласная + *y* → *carries*."
       },
       {
        "t": "study",
        "why": "Согласная + *y* → *studies*."
       }
      ],
      "why": "Согласная + y → -ies. Гласная + y — просто -s."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли написано?",
   "hint": "Один — окончание (-s, -es, -ies), много — без окончания. -es после -ss, -sh, -ch, -x, -o; согласная + y → -ies; гласная + y → -s.",
   "items": [
    {
     "q": "Правильно ли написана форма глагола?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Один — окончание (-s, -es, -ies), много — без окончания.",
     "rows": [
      {
       "s": "she enjoys",
       "ok": true,
       "why": "Да: гласная + y — просто + s.",
       "brief": "enjoy → enjoys."
      },
      {
       "s": "he dos",
       "ok": false,
       "why": "После *-o* — *-es*: *does*.",
       "brief": "do → does."
      },
      {
       "s": "it flies",
       "ok": true,
       "why": "Да: согласная + y → -ies.",
       "brief": "fly → flies."
      },
      {
       "s": "they celebrates",
       "ok": false,
       "why": "*they* — без окончания: *they celebrate*.",
       "brief": "they — без -s."
      },
      {
       "s": "Mum relaxes",
       "ok": true,
       "why": "Да: после *-x* — *-es*.",
       "brief": "relax → relaxes."
      }
     ],
     "retry": {
      "q": "Правильно ли написана форма глагола?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Один — окончание (-s, -es, -ies), много — без окончания.",
      "rows": [
       {
        "s": "he pays",
        "ok": true,
        "why": "Да: гласная + y — просто + s.",
        "brief": "pay → pays."
       },
       {
        "s": "she studys",
        "ok": false,
        "why": "Согласная + y → *-ies*: *studies*.",
        "brief": "study → studies."
       },
       {
        "s": "my friends dance",
        "ok": true,
        "why": "Да: *my friends* — они, без окончания.",
        "brief": "they — без -s."
       },
       {
        "s": "Dad finishs",
        "ok": false,
        "why": "После *-sh* — *-es*: *finishes*.",
        "brief": "finish → finishes."
       },
       {
        "s": "the bus goes",
        "ok": true,
        "why": "Да: после *-o* — *-es*.",
        "brief": "go → goes."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Найди, кто делает действие: один — глагол с окончанием, много — без. Время (every year) — в конце или в начале.",
   "items": [
    {
     "ru": "Моя сестра каждый год украшает ёлку.",
     "words": [
      "my",
      "sister",
      "decorates",
      "the",
      "Christmas",
      "tree",
      "every",
      "year"
     ],
     "answer": "My sister decorates the Christmas tree every year.",
     "why": "*my sister* — она: *decorates*.",
     "extra": [
      "decorate"
     ],
     "extraWhy": {
      "decorate": "*my sister* — она: нужна форма с окончанием — *decorates*."
     },
     "alt": [
      "Every year my sister decorates the Christmas tree."
     ],
     "retry": {
      "ru": "Мой папа каждое лето ездит на джазовый фестиваль.",
      "words": [
       "my",
       "dad",
       "goes",
       "to",
       "a",
       "jazz",
       "festival",
       "every",
       "summer"
      ],
      "answer": "My dad goes to a jazz festival every summer.",
      "why": "*my dad* — он: *goes* (после -o — -es).",
      "extra": [
       "go"
      ],
      "extraWhy": {
       "go": "*my dad* — он: нужна форма с окончанием — *goes*."
      },
      "alt": [
       "Every summer my dad goes to a jazz festival."
      ]
     }
    },
    {
     "ru": "Мы с друзьями смотрим салют с моста.",
     "words": [
      "my",
      "friends",
      "and",
      "I",
      "watch",
      "the",
      "fireworks",
      "from",
      "the",
      "bridge"
     ],
     "answer": "My friends and I watch the fireworks from the bridge.",
     "why": "*my friends and I* — мы: без окончания — *watch*.",
     "extra": [
      "watches"
     ],
     "extraWhy": {
      "watches": "*my friends and I* — мы: окончание не нужно — *watch*."
     },
     "retry": {
      "ru": "Мои родители танцуют на каждой свадьбе.",
      "words": [
       "my",
       "parents",
       "dance",
       "at",
       "every",
       "wedding"
      ],
      "answer": "My parents dance at every wedding.",
      "why": "*my parents* — они: без окончания — *dance*.",
      "extra": [
       "dances"
      ],
      "extraWhy": {
       "dances": "*my parents* — они: окончание не нужно — *dance*."
      }
     }
    }
   ]
  }
 ]
};
