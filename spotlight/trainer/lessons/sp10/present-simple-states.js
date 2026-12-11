/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-present-simple-states",
 "grade": 10,
 "group": "10+",
 "module": "Module 1 · Strong ties",
 "topic": "Present Simple",
 "title": "Present Simple: I live in…, she works as…",
 "video": "10+/10+/13+/Present tenses (review) + character and relationships/Present tenses (review) + character and relationships.mp4",
 "memo": {
  "rule": "То, что верно *всегда или долгое время* — где человек живёт, кем работает, откуда он, на каком языке говорит, какой у него характер, — говорим в *Present Simple*.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Где живёт",
     "My cousins {b:live} in Canada.\nМои двоюродные братья живут в Канаде."
    ],
    [
     "Кем работает",
     "Her mum {b:works} {p:as a} vet.\nЕё мама работает ветеринаром."
    ],
    [
     "Откуда родом",
     "Marco {b:comes} {p:from} Italy.\nМарко из Италии."
    ],
    [
     "Языки",
     "Richard {b:speaks} Polish.\nРичард говорит по-польски."
    ],
    [
     "Характер, вкусы",
     "Jo {b:loves} animals and {b:hates} lies.\nДжо обожает животных и терпеть не может ложь."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "My aunt is live in Paris.",
    "good": "My aunt lives in Paris.",
    "why": "*is* не нужен: просто глагол с -s."
   },
   {
    "bad": "He works as doctor.",
    "good": "He works as a doctor.",
    "why": "Профессия — с *a / an*: works as *a* doctor, as *an* engineer."
   },
   {
    "bad": "Marco come from Italy.",
    "good": "Marco comes from Italy.",
    "why": "Marco — he: глагол с *-s*."
   }
  ],
  "remember": "Кем работает: *works as a / an* + профессия. Откуда: *comes from* + страна или город.",
  "examples": [
   {
    "en": "My uncle works as a firefighter.",
    "ru": "Мой дядя работает пожарным."
   },
   {
    "en": "Our neighbours come from Ireland.",
    "ru": "Наши соседи из Ирландии."
   },
   {
    "en": "My grandma speaks three languages.",
    "ru": "Моя бабушка говорит на трёх языках."
   },
   {
    "en": "Kate is very kind and loves helping people.",
    "ru": "Кейт очень добрая и любит помогать людям."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "Постоянное — Present Simple: live, work as a…, come from, speak. he / she / it — с -s; без am / is / are.",
   "items": [
    {
     "q": "My uncle ___ as a firefighter in Glasgow.",
     "opts": [
      {
       "t": "works",
       "ok": true,
       "why": "Его работа — постоянное: Present Simple. my uncle — he: *works*."
      },
      {
       "t": "is work",
       "why": "*is / am / are* перед глаголом не нужен: в Present Simple просто глагол. My uncle *works*."
      },
      {
       "t": "work",
       "why": "my uncle — he: нужен *-s*: works."
      }
     ],
     "retry": {
      "q": "Their daughter ___ as a teacher at a primary school.",
      "opts": [
       {
        "t": "works",
        "ok": true,
        "why": "Её работа — постоянное: Present Simple. their daughter — she: *works*."
       },
       {
        "t": "is work",
        "why": "*is / am / are* перед глаголом не нужен: в Present Simple просто глагол. Their daughter *works*."
       },
       {
        "t": "work",
        "why": "their daughter — she: нужен *-s*: works."
       }
      ]
     }
    },
    {
     "q": "Emily and her family ___ in a flat in the city centre.",
     "opts": [
      {
       "t": "live",
       "ok": true,
       "why": "Где живут — постоянное. Emily and her family — they: *live*."
      },
      {
       "t": "lives",
       "why": "Emily and her family — они (they): без -s, *live*."
      },
      {
       "t": "are live",
       "why": "*are* перед глаголом не нужен. They *live*."
      }
     ],
     "retry": {
      "q": "My best friends ___ from Brazil.",
      "opts": [
       {
        "t": "come",
        "ok": true,
        "why": "Откуда родом — постоянное. my best friends — they: *come*."
       },
       {
        "t": "comes",
        "why": "my best friends — они (they): без -s, *come*."
       },
       {
        "t": "are come",
        "why": "*are* перед глаголом не нужен. Можно *are from* или *come from*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Откуда — на каком языке",
   "say": "Соедини: откуда человек — на каком языке он говорит.",
   "hint": "come from + город или страна; speak + язык. he / she — с -s.",
   "items": [
    {
     "pairs": [
      {
       "l": "Hans comes from Berlin.",
       "r": "He speaks German.",
       "why": "Берлин — Германия: *German*."
      },
      {
       "l": "Pablo comes from Madrid.",
       "r": "He speaks Spanish.",
       "why": "Мадрид — Испания: *Spanish*."
      },
      {
       "l": "Sophie comes from Paris.",
       "r": "She speaks French.",
       "why": "Париж — Франция: *French*."
      },
      {
       "l": "Marco comes from Rome.",
       "r": "He speaks Italian.",
       "why": "Рим — Италия: *Italian*."
      },
      {
       "l": "Agata comes from Warsaw.",
       "r": "She speaks Polish.",
       "why": "Варшава — Польша: *Polish*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Ann looks after sick people in a hospital.",
        "r": "She works as a nurse.",
        "why": "Ухаживает за больными в больнице — *nurse*, медсестра."
       },
       {
        "l": "Tom repairs cars.",
        "r": "He works as a mechanic.",
        "why": "Чинит машины — *mechanic*, механик."
       },
       {
        "l": "Lisa teaches children at school.",
        "r": "She works as a teacher.",
        "why": "Учит детей в школе — *teacher*."
       },
       {
        "l": "Mike cooks in a restaurant.",
        "r": "He works as a chef.",
        "why": "Готовит в ресторане — *chef*, повар."
       },
       {
        "l": "Kate looks after sick animals.",
        "r": "She works as a vet.",
        "why": "Лечит животных — *vet*, ветеринар."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Present Simple.",
   "hint": "Постоянное — Present Simple: live, work as a…, come from, speak. he / she / it — с -s; без am / is / are.",
   "items": [
    {
     "q": "Mr Brown ___ (teach) history at our school.",
     "answers": [
      "teaches"
     ],
     "why": "Его работа — постоянное. Mr Brown — he, после -ch: *teaches*.",
     "wrong": [
      {
       "a": [
        "teach"
       ],
       "why": "Mr Brown — he: нужно окончание — *teaches*."
      },
      {
       "a": [
        "teachs"
       ],
       "why": "После -ch пишем *-es*: teaches."
      },
      {
       "a": [
        "is teaching"
       ],
       "why": "Это его постоянная работа, а не «прямо сейчас»: *teaches*."
      }
     ],
     "other": "Постоянное — Present Simple: глагол или глагол + s/es.",
     "retry": {
      "q": "My aunt ___ (own) a small bookshop.",
      "answers": [
       "owns"
      ],
      "why": "Ей принадлежит магазин — постоянное. my aunt — she: *owns*.",
      "wrong": [
       {
        "a": [
         "own"
        ],
        "why": "my aunt — she: нужен *-s*: owns."
       },
       {
        "a": [
         "is owning"
        ],
        "why": "own — «владеть», это состояние: *owns*."
       }
      ],
      "other": "Постоянное — Present Simple: глагол или глагол + s/es."
     }
    },
    {
     "q": "My grandparents ___ (live) in a village near the sea.",
     "answers": [
      "live"
     ],
     "why": "Где живут — постоянное. my grandparents — they: *live*.",
     "wrong": [
      {
       "a": [
        "lives"
       ],
       "why": "my grandparents — они (they): без -s, *live*."
      },
      {
       "a": [
        "are living"
       ],
       "why": "Они живут там постоянно: Present Simple, *live*."
      }
     ],
     "other": "Постоянное — Present Simple: глагол или глагол + s/es.",
     "retry": {
      "q": "The twins Ben and Jack ___ (speak) three languages.",
      "answers": [
       "speak"
      ],
      "why": "Знание языков — постоянное. Ben and Jack — they: *speak*.",
      "wrong": [
       {
        "a": [
         "speaks"
        ],
        "why": "Ben and Jack — они (they): без -s, *speak*."
       },
       {
        "a": [
         "are speaking"
        ],
        "why": "Знают языки постоянно, а не говорят прямо сейчас: *speak*."
       }
      ],
      "other": "Постоянное — Present Simple: глагол или глагол + s/es."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "he / she / Tom / Alice → глагол с -s / -es; they → без -s.",
   "items": [
    {
     "task": "Нажми на все глаголы с ошибкой.",
     "text": "My best friend Tom come from Scotland. He lives in Leeds with his family. His dad work as an engineer. Tom speaks English and a bit of French. He love football and hates cold weather.",
     "ok": [
      4,
      16,
      29
     ],
     "notes": {
      "4": "Ошибка: Tom — he → *comes* from.",
      "16": "Ошибка: his dad — he → *works* as.",
      "29": "Ошибка: he → *loves*.",
      "8": "Верно: he → lives.",
      "21": "Верно: Tom → speaks.",
      "32": "Верно: he → hates."
     },
     "why": "О постоянном — Present Simple: he → comes, lives, works, speaks, loves, hates.",
     "retry": {
      "task": "Нажми на все глаголы с ошибкой.",
      "text": "My cousin Alice live in Australia. She works as a vet. Her husband teach science at a school. They have two children and a big dog. Alice miss her family in England a lot.",
      "ok": [
       3,
       13,
       27
      ],
      "notes": {
       "3": "Ошибка: Alice — she → *lives*.",
       "13": "Ошибка: her husband — he → *teaches*.",
       "27": "Ошибка: Alice → *misses* (после -ss → -es).",
       "7": "Верно: she → works.",
       "19": "Верно: they → have."
      },
      "why": "О постоянном — Present Simple: she / he → lives, works, teaches, misses; they → have."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новенькая в классе",
   "hint": "Постоянное — Present Simple: live, work as a…, come from, speak. he / she / it — с -s; без am / is / are.",
   "items": [
    {
     "names": [
      "Chloe",
      "Ryan"
     ],
     "scene": "Хлоя рассказывает Райану о новой девочке в классе.",
     "lines": [
      {
       "who": 0,
       "t": "There's a new girl in our class. Her name's Mei. She ___ from China.",
       "opts": [
        {
         "t": "comes",
         "ok": true,
         "why": "Откуда родом — постоянное; she: *comes*."
        },
        {
         "t": "come",
         "why": "she — нужен *-s*: comes."
        },
        {
         "t": "is come",
         "why": "*is come* — так нельзя. Можно *is from* или *comes from*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Does she speak English?"
      },
      {
       "who": 0,
       "t": "Yes, she ___ English really well. And Chinese, of course!",
       "opts": [
        {
         "t": "speaks",
         "ok": true,
         "why": "Знание языка — постоянное; she: *speaks*."
        },
        {
         "t": "speak",
         "why": "she — нужен *-s*: speaks."
        },
        {
         "t": "is speak",
         "why": "*is / am / are* перед глаголом не нужен: в Present Simple просто глагол. She *speaks*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Where does she live?"
      },
      {
       "who": 0,
       "t": "She ___ in Elm Street, near the park.",
       "opts": [
        {
         "t": "lives",
         "ok": true,
         "why": "Где живёт — постоянное; she: *lives*."
        },
        {
         "t": "live",
         "why": "she — нужен *-s*: lives."
        },
        {
         "t": "is live",
         "why": "*is / am / are* перед глаголом не нужен: в Present Simple просто глагол. She *lives*."
        }
       ]
      },
      {
       "who": 1,
       "t": "What do her parents do?"
      },
      {
       "who": 0,
       "t": "Her mum ___ a doctor, and her dad works as an architect.",
       "opts": [
        {
         "t": "is",
         "ok": true,
         "why": "Her mum *is* a doctor — «она врач»."
        },
        {
         "t": "works",
         "why": "Без *as a* так нельзя: works *as a* doctor. А здесь просто *is*."
        },
        {
         "t": "are",
         "why": "her mum — она одна (she): *is*."
        }
       ]
      }
     ],
     "why": "О постоянном — Present Simple: comes from, speaks, lives; is a doctor = works as a doctor.",
     "retry": {
      "names": [
       "Harry",
       "Zoe"
      ],
      "scene": "Гарри рассказывает Зои о своём дяде.",
      "lines": [
       {
        "who": 0,
        "t": "My uncle Bill is amazing. He ___ in a lighthouse!",
        "opts": [
         {
          "t": "lives",
          "ok": true,
          "why": "Где живёт — постоянное; he: *lives*."
         },
         {
          "t": "live",
          "why": "he — нужен *-s*: lives."
         },
         {
          "t": "is live",
          "why": "*is / am / are* перед глаголом не нужен: в Present Simple просто глагол. He *lives*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Really? What does he do?"
       },
       {
        "who": 0,
        "t": "He ___ as a fisherman.",
        "opts": [
         {
          "t": "works",
          "ok": true,
          "why": "Его работа — постоянное; he: *works*."
         },
         {
          "t": "work",
          "why": "he — нужен *-s*: works."
         },
         {
          "t": "is work",
          "why": "*is / am / are* перед глаголом не нужен: в Present Simple просто глагол. He *works*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Is he friendly?"
       },
       {
        "who": 0,
        "t": "Very! He ___ everyone in the village.",
        "opts": [
         {
          "t": "knows",
          "ok": true,
          "why": "know — «знать», это состояние: *knows*."
         },
         {
          "t": "know",
          "why": "he — нужен *-s*: knows."
         },
         {
          "t": "is knowing",
          "why": "know в Continuous не ставят — это состояние: *knows*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Does he live alone?"
       },
       {
        "who": 0,
        "t": "No, my aunt and cousins ___ there too.",
        "opts": [
         {
          "t": "live",
          "ok": true,
          "why": "my aunt and cousins — they: *live*."
         },
         {
          "t": "lives",
          "why": "my aunt and cousins — они (they): без -s."
         },
         {
          "t": "are live",
          "why": "*are* перед глаголом не нужен. They *live*."
         }
        ]
       }
      ],
      "why": "О постоянном — Present Simple: lives, works as, knows."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Постоянное — Present Simple: live, work as a…, come from, speak. he / she / it — с -s; без am / is / are.",
   "items": [
    {
     "ru": "Моя тётя работает медсестрой в больнице.",
     "words": [
      "my",
      "aunt",
      "works",
      "as",
      "a",
      "nurse",
      "in",
      "a",
      "hospital"
     ],
     "extra": [
      "is"
     ],
     "answer": "My aunt works as a nurse in a hospital.",
     "why": "Профессия: *works as a* nurse.",
     "extraWhy": {
      "is": "*is / am / are* перед глаголом не нужен: в Present Simple просто глагол."
     },
     "other": "Кто + works as a + профессия + где.",
     "retry": {
      "ru": "Его отец работает водителем автобуса.",
      "words": [
       "his",
       "father",
       "works",
       "as",
       "a",
       "bus",
       "driver"
      ],
      "extra": [
       "is"
      ],
      "answer": "His father works as a bus driver.",
      "why": "Профессия: *works as a* bus driver.",
      "extraWhy": {
       "is": "*is / am / are* перед глаголом не нужен: в Present Simple просто глагол."
      },
      "other": "Кто + works as a + профессия."
     }
    },
    {
     "ru": "Мои соседи родом из Ирландии.",
     "words": [
      "my",
      "neighbours",
      "come",
      "from",
      "Ireland"
     ],
     "extra": [
      "comes"
     ],
     "answer": "My neighbours come from Ireland.",
     "why": "my neighbours — they: *come* from.",
     "extraWhy": {
      "comes": "my neighbours — они (they): без -s."
     },
     "other": "Кто + come(s) from + страна.",
     "retry": {
      "ru": "Моя бабушка говорит на трёх языках.",
      "words": [
       "my",
       "grandma",
       "speaks",
       "three",
       "languages"
      ],
      "extra": [
       "speak"
      ],
      "answer": "My grandma speaks three languages.",
      "why": "my grandma — she: *speaks*.",
      "extraWhy": {
       "speak": "my grandma — she: нужен *-s*: speaks."
      },
      "other": "Кто + speaks + сколько языков."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "О чём это?",
   "say": "Все предложения — о постоянном. Разложи их по темам.",
   "hint": "come from, live — место; work as, teach, repair — работа; love, hate, be kind — характер и вкусы.",
   "items": [
    {
     "cols": [
      "Откуда и где живёт",
      "Работа",
      "Характер и вкусы"
     ],
     "why": "Всё это постоянное, поэтому Present Simple.",
     "cards": [
      {
       "t": "Mark comes from Dublin.",
       "c": 0,
       "why": "comes from — откуда он."
      },
      {
       "t": "We live in a small town.",
       "c": 0,
       "why": "live — где живём."
      },
      {
       "t": "My dad works as a pilot.",
       "c": 1,
       "why": "works as — кем работает."
      },
      {
       "t": "Mrs Smith teaches maths.",
       "c": 1,
       "why": "teaches — её работа."
      },
      {
       "t": "My sister hates spiders.",
       "c": 2,
       "why": "hates — что не любит."
      },
      {
       "t": "Jack is very generous.",
       "c": 2,
       "why": "is generous — какой у него характер."
      }
     ],
     "retry": {
      "cols": [
       "Откуда и где живёт",
       "Работа",
       "Характер и вкусы"
      ],
      "why": "Всё это постоянное, поэтому Present Simple.",
      "cards": [
       {
        "t": "Anna lives next door.",
        "c": 0,
        "why": "lives — где живёт."
       },
       {
        "t": "My grandparents come from Wales.",
        "c": 0,
        "why": "come from — откуда они."
       },
       {
        "t": "Uncle Tom repairs computers.",
        "c": 1,
        "why": "repairs computers — его работа."
       },
       {
        "t": "Her mum works as a journalist.",
        "c": 1,
        "why": "works as — кем работает."
       },
       {
        "t": "Paul loves rock music.",
        "c": 2,
        "why": "loves — что любит."
       },
       {
        "t": "Kate is shy but friendly.",
        "c": 2,
        "why": "is shy, friendly — характер."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "Постоянное — Present Simple: live, work as a…, come from, speak. he / she / it — с -s; без am / is / are.",
   "items": [
    {
     "s": "My cousin work as a waiter in a café.",
     "bad": 2,
     "fix": [
      "works"
     ],
     "why": "my cousin — he / she: *works*.",
     "wrong": [
      {
       "a": [
        "working"
       ],
       "why": "Нужен Present Simple: *works*."
      }
     ],
     "pick": {
      "3": "works *as* a — верно.",
      "4": "*a* перед профессией — верно."
     },
     "retry": {
      "s": "Our neighbour own three cats.",
      "bad": 2,
      "fix": [
       "owns"
      ],
      "why": "our neighbour — he / she: *owns*.",
      "wrong": [
       {
        "a": [
         "owning"
        ],
        "why": "Нужен Present Simple: *owns*."
       }
      ],
      "pick": {
       "3": "three cats — верно, ошибка в глаголе."
      }
     }
    },
    {
     "s": "Sam's parents comes from Scotland.",
     "bad": 2,
     "fix": [
      "come"
     ],
     "why": "Sam's parents — они (they): без -s, *come*.",
     "wrong": [
      {
       "a": [
        "coming"
       ],
       "why": "Нужен Present Simple: *come*."
      }
     ],
     "pick": {
      "0": "Sam's — «Сэма», здесь 's верно."
     },
     "retry": {
      "s": "My brothers speaks Spanish.",
      "bad": 2,
      "fix": [
       "speak"
      ],
      "why": "my brothers — они (they): без -s, *speak*.",
      "wrong": [
       {
        "a": [
         "speaking"
        ],
        "why": "Нужен Present Simple: *speak*."
       }
      ],
      "pick": {
       "1": "brothers — их несколько, поэтому глагол без -s."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи о человеке",
   "say": "Напиши одно предложение по образцу.",
   "hint": "Постоянное — Present Simple: live, work as a…, come from, speak. he / she / it — с -s; без am / is / are. Перед гласной — an: an engineer.",
   "items": [
    {
     "src": "Name: Laura. From: Spain. Job: doctor.",
     "task": "Напиши: Laura comes from … and works as …",
     "answers": [
      "Laura comes from Spain and works as a doctor.",
      "Laura is from Spain and works as a doctor."
     ],
     "why": "comes from Spain, works *as a* doctor.",
     "wrong": [
      {
       "a": [
        "Laura comes from Spain and works as doctor."
       ],
       "why": "Перед профессией — *a*: works as *a* doctor."
      },
      {
       "a": [
        "Laura come from Spain and work as a doctor."
       ],
       "why": "Laura — she: *comes*, *works*."
      }
     ],
     "other": "he / she — глагол с -s; профессия — works as a / an …",
     "retry": {
      "src": "Name: Oliver. From: Canada. Job: engineer.",
      "task": "Напиши: Oliver comes from … and works as …",
      "answers": [
       "Oliver comes from Canada and works as an engineer.",
       "Oliver is from Canada and works as an engineer."
      ],
      "why": "comes from Canada, works *as an* engineer (перед гласной — an).",
      "wrong": [
       {
        "a": [
         "Oliver comes from Canada and works as a engineer."
        ],
        "why": "engineer начинается с гласного звука: *an* engineer."
       },
       {
        "a": [
         "Oliver comes from Canada and works as engineer."
        ],
        "why": "Перед профессией — *an*: works as *an* engineer."
       },
       {
        "a": [
         "Oliver come from Canada and work as an engineer."
        ],
        "why": "Oliver — he: *comes*, *works*."
       }
      ],
      "other": "he / she — глагол с -s; профессия — works as a / an …"
     }
    },
    {
     "src": "I live in York and speak two languages.",
     "task": "Расскажи про Мэтта: Matt …",
     "answers": [
      "Matt lives in York and speaks two languages."
     ],
     "why": "Matt — he: *lives*, *speaks*.",
     "wrong": [
      {
       "a": [
        "Matt live in York and speak two languages."
       ],
       "why": "Matt — he: *lives*, *speaks*."
      },
      {
       "a": [
        "Matt lives in York and speak two languages."
       ],
       "why": "Второй глагол тоже с -s: *speaks*."
      }
     ],
     "other": "he / she — глагол с -s; профессия — works as a / an …",
     "retry": {
      "src": "We love animals and have a big dog.",
      "task": "Начни так: My aunt …",
      "answers": [
       "My aunt loves animals and has a big dog."
      ],
      "why": "my aunt — she: *loves*, have → *has*.",
      "wrong": [
       {
        "a": [
         "My aunt love animals and have a big dog."
        ],
        "why": "my aunt — she: *loves*, *has*."
       },
       {
        "a": [
         "My aunt loves animals and have a big dog."
        ],
        "why": "have с she → *has*."
       },
       {
        "a": [
         "My aunt loves animals and haves a big dog."
        ],
        "why": "У have особая форма: *has*."
       }
      ],
      "other": "he / she — глагол с -s; профессия — works as a / an …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "say": "Прочитай профиль и проверь утверждения.",
   "hint": "comes from — откуда родом, lives — где живёт сейчас и постоянно.",
   "items": [
    {
     "q": "*Профиль Ника:* «I'm Nick. I come from Leeds, but I live in London. My dad works as a taxi driver and my mum teaches music. I speak English and Spanish. I love jazz, but I hate pop music.»",
     "rows": [
      {
       "s": "Nick lives in Leeds.",
       "ok": false,
       "why": "Он *родом* из Лидса (come from), а *живёт* в Лондоне.",
       "brief": "Живёт в Лондоне."
      },
      {
       "s": "Nick's mum is a music teacher.",
       "ok": true,
       "why": "my mum *teaches music* — она учитель музыки.",
       "brief": "Да, учит музыке."
      },
      {
       "s": "Nick's dad drives a taxi.",
       "ok": true,
       "why": "My dad *works as a taxi driver* — да.",
       "brief": "Да, таксист."
      },
      {
       "s": "Nick speaks three languages.",
       "ok": false,
       "why": "I speak English and Spanish — два языка.",
       "brief": "Только два."
      },
      {
       "s": "Nick loves pop music.",
       "ok": false,
       "why": "I *hate* pop music — терпеть не может.",
       "brief": "Нет, он её не любит."
      }
     ],
     "why": "Present Simple рассказывает о постоянном: откуда, где живёт, кем работает, что любит.",
     "retry": {
      "q": "*Профиль Ханны:* «Hi, I'm Hannah. I live in Bristol with my parents and my little brother. My dad comes from Italy, so we speak Italian at home. My mum works as a nurse. I love horses.»",
      "rows": [
       {
        "s": "Hannah lives in Italy.",
        "ok": false,
        "why": "I live *in Bristol*. Из Италии — её папа.",
        "brief": "Нет, в Бристоле."
       },
       {
        "s": "Hannah's dad comes from Italy.",
        "ok": true,
        "why": "My dad *comes from Italy* — да.",
        "brief": "Да, из Италии."
       },
       {
        "s": "Hannah's family speaks Italian at home.",
        "ok": true,
        "why": "we speak Italian at home — да.",
        "brief": "Да, дома по-итальянски."
       },
       {
        "s": "Hannah's mum works as a doctor.",
        "ok": false,
        "why": "My mum works *as a nurse* — медсестрой.",
        "brief": "Нет, медсестрой."
       },
       {
        "s": "Hannah has got a little sister.",
        "ok": false,
        "why": "У неё *little brother* — младший брат.",
        "brief": "Нет, брат."
       }
      ],
      "why": "Present Simple рассказывает о постоянном: где живёт, откуда, кем работает, что любит."
     }
    }
   ]
  }
 ]
};
