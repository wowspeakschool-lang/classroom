/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-passive-uses",
 "grade": 9,
 "group": "10+",
 "module": "Module 6 · Town & Community",
 "topic": "Passive Voice",
 "title": "Зачем нужен пассив: My bike was stolen; designed by…",
 "memo": {
  "rule": "Пассив выбираем, когда главное — *что случилось*, а не кто это сделал. Исполнителя называем через *by*, только если это *важно или интересно*.",
  "table": {
   "head": [
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "кто — {r:неизвестно}",
     "My bike {b:was stolen}.\nМой велосипед украли."
    ],
    [
     "кто — {r:неважно}",
     "The streets {b:are cleaned} every day.\nУлицы убирают каждый день."
    ],
    [
     "кто — {r:и так понятно}",
     "The thief {b:was arrested}.\nВора арестовали (ясно, что полиция)."
    ],
    [
     "{g:главное — действие}:\nновости, правила, реклама",
     "Two people {b:were injured} in the storm.\nВо время бури пострадали два человека."
    ],
    [
     "{p:by} + кто:\nважно, интересно",
     "The park {b:was designed} {p:by a famous architect}.\nПарк спроектировал знаменитый архитектор."
    ]
   ]
  },
  "tables": [
   {
    "title": "they, people, someone → без by",
    "head": [
     "Обычное",
     "Пассив"
    ],
    "rows": [
     [
      "{r:Someone} broke the window.\nКто-то разбил окно.",
      "The window was broken.\nОкно разбили."
     ],
     [
      "{r:People} speak English here.\nЗдесь говорят по-английски.",
      "English is spoken here.\nЗдесь говорят по-английски."
     ],
     [
      "{r:They} built the bridge in 1890.\nМост построили в 1890 году.",
      "The bridge was built in 1890.\nМост построили в 1890 году."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My bike was stolen by someone.",
    "good": "My bike was stolen.",
    "why": "*by someone* ничего не добавляет — убираем."
   },
   {
    "bad": "English is spoken here by people.",
    "good": "English is spoken here.",
    "why": "*by people* — и так ясно, убираем."
   },
   {
    "bad": "The bridge was designed from a famous engineer.",
    "good": "The bridge was designed by a famous engineer.",
    "why": "Кем — всегда *by*."
   }
  ],
  "remember": "*by* + кто оставляем, только если это новое и важное: {p:by a famous architect}. *by someone, by people, by them* — убираем.",
  "note": "Самое важное и новое в английском предложении обычно стоит в конце — поэтому *by a famous architect* ставят последним.",
  "examples": [
   {
    "en": "Our car was stolen last night.",
    "ru": "Нашу машину угнали прошлой ночью."
   },
   {
    "en": "The rubbish is collected on Mondays.",
    "ru": "Мусор вывозят по понедельникам."
   },
   {
    "en": "Fresh bread is baked here every morning.",
    "ru": "Здесь каждое утро пекут свежий хлеб."
   },
   {
    "en": "This mural was painted by local schoolchildren.",
    "ru": "Эту роспись на стене сделали местные школьники."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Почему здесь пассив?",
   "hint": "Спроси себя: известно ли, кто это сделал? Важно ли это? Понятно ли и так?",
   "items": [
    {
     "pairs": [
      {
       "l": "My phone was stolen at the station.",
       "r": "Неизвестно, кто это сделал.",
       "why": "Кто украл телефон — неизвестно, поэтому пассив без *by*."
      },
      {
       "l": "The rubbish is collected on Mondays.",
       "r": "Неважно, кто это делает.",
       "why": "Кто именно вывозит мусор — неважно: главное, что по понедельникам."
      },
      {
       "l": "The robber was arrested an hour later.",
       "r": "И так понятно, кто это сделал.",
       "why": "Арестовывает полиция — это и так понятно."
      },
      {
       "l": "The Mona Lisa was painted by Leonardo da Vinci.",
       "r": "Важно, кто это сделал.",
       "why": "Знаменитый художник — важная информация, поэтому *by Leonardo da Vinci*."
      },
      {
       "l": "Ten people were injured in the storm.",
       "r": "Новости: главное — что случилось.",
       "why": "В новостях главное — событие и пострадавшие."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Our car was damaged last night.",
        "r": "Неизвестно, кто это сделал.",
        "why": "Кто повредил машину — неизвестно, поэтому пассив без *by*."
       },
       {
        "l": "The streets are cleaned every morning.",
        "r": "Неважно, кто это делает.",
        "why": "Кто именно убирает улицы — неважно."
       },
       {
        "l": "The thief was sent to prison.",
        "r": "И так понятно, кто это сделал.",
        "why": "В тюрьму отправляет суд — это и так понятно."
       },
       {
        "l": "The first telephone was invented by Alexander Graham Bell.",
        "r": "Важно, кто это сделал.",
        "why": "Имя изобретателя — важная информация, поэтому *by Alexander Graham Bell*."
       },
       {
        "l": "Three swimmers were rescued from the sea.",
        "r": "Новости: главное — что случилось.",
        "why": "В новостях главное — событие и спасённые."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Как лучше сказать?",
   "hint": "Неизвестно / неважно / понятно, кто — пассив без *by*. Важно, кто — пассив с *by* в конце.",
   "items": [
    {
     "q": "Как сообщить об этом в новостях?",
     "opts": [
      {
       "t": "A new bridge was opened in our town yesterday.",
       "ok": true,
       "why": "Главное — событие: мост открыли. Пассив без *by* — так и пишут в новостях."
      },
      {
       "t": "Someone opened a new bridge in our town yesterday.",
       "why": "*Someone* звучит странно: в новостях главное — событие. Лучше пассив: *was opened*."
      },
      {
       "t": "A new bridge was opened in our town yesterday by someone.",
       "why": "*by someone* ничего не добавляет — убираем."
      }
     ],
     "retry": {
      "q": "Как сообщить об этом в новостях?",
      "opts": [
       {
        "t": "Three people were rescued from the river.",
        "ok": true,
        "why": "Главное — спасённые люди. Пассив без *by* — так и пишут в новостях."
       },
       {
        "t": "Someone rescued three people from the river.",
        "why": "*Someone* звучит странно: в новостях главное — кто спасён. Лучше пассив: *were rescued*."
       },
       {
        "t": "Three people were rescued from the river by someone.",
        "why": "*by someone* ничего не добавляет — убираем."
       }
      ]
     }
    },
    {
     "q": "Гид рассказывает о соборе. Главное — кто его спроектировал. Как сказать?",
     "opts": [
      {
       "t": "The cathedral was designed by Christopher Wren.",
       "ok": true,
       "why": "Важно, кто: *by Christopher Wren* в конце — самое главное."
      },
      {
       "t": "The cathedral was designed.",
       "why": "Самое важное — кто спроектировал — не сказано. Нужно *by Christopher Wren*."
      },
      {
       "t": "The cathedral designed Christopher Wren.",
       "why": "Так получается «собор спроектировал Рена». Нужен пассив: *was designed by*."
      }
     ],
     "retry": {
      "q": "Учитель рассказывает о книге. Главное — кто её написал. Как сказать?",
      "opts": [
       {
        "t": "Alice in Wonderland was written by Lewis Carroll.",
        "ok": true,
        "why": "Важно, кто: *by Lewis Carroll* в конце — самое главное."
       },
       {
        "t": "Alice in Wonderland was written.",
        "why": "Самое важное — кто написал — не сказано. Нужно *by Lewis Carroll*."
       },
       {
        "t": "Alice in Wonderland wrote Lewis Carroll.",
        "why": "Так получается «Алиса написала Кэрролла». Нужен пассив: *was written by*."
       }
      ]
     }
    },
    {
     "q": "Что написать в правилах бассейна?",
     "opts": [
      {
       "t": "Running is not allowed.",
       "ok": true,
       "why": "В правилах главное — что запрещено. Пассив без *by*."
      },
      {
       "t": "People don't allow running.",
       "why": "Неясно, какие *people*. В правилах пишут пассивом: *is not allowed*."
      },
      {
       "t": "Running is not allowed by people.",
       "why": "*by people* — лишнее, его убираем."
      }
     ],
     "retry": {
      "q": "Что написать в объявлении кафе?",
      "opts": [
       {
        "t": "Breakfast is served from 7 to 10.",
        "ok": true,
        "why": "В объявлении главное — когда завтрак. Пассив без *by*."
       },
       {
        "t": "Someone serves breakfast from 7 to 10.",
        "why": "*Someone* звучит странно: важно не кто, а когда. Пишем: *is served*."
       },
       {
        "t": "Breakfast is served from 7 to 10 by people.",
        "why": "*by people* — лишнее, его убираем."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в пассиве",
   "hint": "Пассив: *am / is / are* или *was / were* + V3. Время — по смыслу предложения.",
   "items": [
    {
     "q": "Our school ___ (build) in 1965.",
     "answers": [
      "was built"
     ],
     "why": "Прошлое, школу построили: *was built* (build – built – built).",
     "wrong": [
      {
       "a": [
        "built"
       ],
       "why": "*Our school built* — «школа построила». Нужен пассив: *was built*."
      },
      {
       "a": [
        "was builded"
       ],
       "why": "*build* — неправильный глагол: build – built – *built*."
      },
      {
       "a": [
        "is built"
       ],
       "why": "Это было в 1965 году — прошедшее время: *was built*."
      }
     ],
     "other": "Нужно was / were + 3-я форма.",
     "retry": {
      "q": "These cakes ___ (make) fresh every morning.",
      "answers": [
       "are made"
      ],
      "why": "Каждое утро, торты (их много): *are made*.",
      "wrong": [
       {
        "a": [
         "make"
        ],
        "why": "Торты не сами делают — их делают: *are made*."
       },
       {
        "a": [
         "is made"
        ],
        "why": "*these cakes* — их много: *are*."
       },
       {
        "a": [
         "were made"
        ],
        "why": "*every morning* — так бывает всегда, настоящее время: *are made*."
       }
      ],
      "other": "Нужно am / is / are + 3-я форма."
     }
    },
    {
     "q": "The thief ___ (catch) at the station yesterday.",
     "answers": [
      "was caught"
     ],
     "why": "Вчера, вора поймали: *was caught* (catch – caught – caught).",
     "wrong": [
      {
       "a": [
        "caught"
       ],
       "why": "*The thief caught* — «вор поймал». Нужен пассив: *was caught*."
      },
      {
       "a": [
        "was catched"
       ],
       "why": "*catch* — неправильный глагол: catch – caught – *caught*."
      }
     ],
     "other": "Нужно was / were + 3-я форма.",
     "retry": {
      "q": "The walls of the old school ___ (paint) last week.",
      "answers": [
       "were painted"
      ],
      "why": "На прошлой неделе, стен много: *were painted*.",
      "wrong": [
       {
        "a": [
         "painted"
        ],
        "why": "*The walls painted* — «стены покрасили (что-то)». Нужен пассив: *were painted*."
       },
       {
        "a": [
         "was painted"
        ],
        "why": "*the walls* — их много: *were*."
       },
       {
        "a": [
         "were paint"
        ],
        "why": "После *were* — 3-я форма: *painted*."
       }
      ],
      "other": "Нужно was / were + 3-я форма."
     }
    },
    {
     "q": "The Mona Lisa ___ (paint) by Leonardo da Vinci.",
     "answers": [
      "was painted"
     ],
     "why": "Картина написана в прошлом: *was painted*. *by Leonardo da Vinci* — важно, кто.",
     "wrong": [
      {
       "a": [
        "painted"
       ],
       "why": "*The Mona Lisa painted* — «Мона Лиза нарисовала». Нужен пассив: *was painted*."
      },
      {
       "a": [
        "is painted"
       ],
       "why": "Картину написали давно — прошедшее время: *was painted*."
      }
     ],
     "other": "Нужно was + 3-я форма.",
     "retry": {
      "q": "The Harry Potter books ___ (write) by J. K. Rowling.",
      "answers": [
       "were written"
      ],
      "why": "Книги написаны в прошлом, их много: *were written* (write – wrote – written).",
      "wrong": [
       {
        "a": [
         "wrote"
        ],
        "why": "*The books wrote* — «книги написали». Нужен пассив: *were written*."
       },
       {
        "a": [
         "was written"
        ],
        "why": "*the books* — их много: *were*."
       },
       {
        "a": [
         "were wrote"
        ],
        "why": "После *were* — 3-я форма: write – wrote – *written*."
       }
      ],
      "other": "Нужно were + 3-я форма."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*by + кто* оставляем, если это важно или интересно. *by someone, by people, by them* — убираем.",
   "items": [
    {
     "q": "В каком предложении *by + кто* лучше убрать?",
     "cards": [
      {
       "t": "My wallet was stolen by someone.",
       "ok": true,
       "why": "*by someone* ничего не добавляет: My wallet was stolen. Поэтому лишнее."
      },
      {
       "t": "The bridge was designed by a famous engineer.",
       "why": "*by a famous engineer* — интересная информация, оставляем."
      },
      {
       "t": "This song was written by my older brother.",
       "why": "Кто написал песню — важно и интересно, оставляем."
      },
      {
       "t": "The film was directed by Steven Spielberg.",
       "why": "Имя режиссёра — важная информация, оставляем."
      }
     ],
     "why": "by + кто — только если это важно. by someone — убираем.",
     "retry": {
      "q": "В каком предложении *by + кто* лучше убрать?",
      "cards": [
       {
        "t": "English is spoken here by people.",
        "ok": true,
        "why": "*by people* — и так ясно: English is spoken here. Поэтому лишнее."
       },
       {
        "t": "The museum was opened by the Queen.",
        "why": "Королева — важный гость, оставляем."
       },
       {
        "t": "This mural was painted by local schoolchildren.",
        "why": "Кто расписал стену — интересно, оставляем."
       },
       {
        "t": "Penicillin was discovered by Alexander Fleming.",
        "why": "Имя учёного — важная информация, оставляем."
       }
      ],
      "why": "by + кто — только если это важно. by people — убираем."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перестрой в пассив",
   "hint": "*someone, people, they* в пассиве не называем. Важного исполнителя — оставляем с *by* в конце.",
   "items": [
    {
     "src": "Someone has stolen my bike!",
     "task": "Перестрой в пассив. Начни: My bike…",
     "answers": [
      "My bike has been stolen!"
     ],
     "why": "Present Perfect в пассиве: *has been* + V3. *by someone* не пишем — кто, неизвестно.",
     "wrong": [
      {
       "a": [
        "My bike has been stolen by someone!"
       ],
       "why": "*by someone* ничего не добавляет — убираем."
      },
      {
       "a": [
        "My bike has stolen!",
        "My bike has been stole!"
       ],
       "why": "Нужно *has been* + 3-я форма: *has been stolen*."
      }
     ],
     "other": "Схема: My bike + has been + V3.",
     "retry": {
      "src": "People grow rice in China.",
      "task": "Перестрой в пассив. Начни: Rice…",
      "answers": [
       "Rice is grown in China."
      ],
      "why": "Пассив: *is grown* (grow – grew – grown). *by people* не пишем — и так ясно.",
      "wrong": [
       {
        "a": [
         "Rice is grown in China by people."
        ],
        "why": "*by people* — и так ясно, убираем."
       },
       {
        "a": [
         "Rice is grew in China.",
         "Rice is growed in China."
        ],
        "why": "После *is* — 3-я форма: grow – grew – *grown*."
       }
      ],
      "other": "Схема: Rice + is + V3 + in China."
     }
    },
    {
     "src": "They will open the new park next month.",
     "task": "Перестрой в пассив. Начни: The new park…",
     "answers": [
      "The new park will be opened next month."
     ],
     "why": "Будущее в пассиве: *will be* + V3. *by them* не пишем.",
     "wrong": [
      {
       "a": [
        "The new park will be opened next month by them."
       ],
       "why": "*by them* ничего не добавляет — убираем."
      },
      {
       "a": [
        "The new park will opened next month.",
        "The new park will be open next month."
       ],
       "why": "Нужно *will be* + 3-я форма: *will be opened* (*will be open* — «будет открыт», это уже не пассив)."
      }
     ],
     "other": "Схема: The new park + will be + V3.",
     "retry": {
      "src": "Someone broke the window last night.",
      "task": "Перестрой в пассив. Начни: The window…",
      "answers": [
       "The window was broken last night."
      ],
      "why": "Прошлое в пассиве: *was* + V3 (break – broke – broken). *by someone* не пишем.",
      "wrong": [
       {
        "a": [
         "The window was broken last night by someone.",
         "The window was broken by someone last night."
        ],
        "why": "*by someone* ничего не добавляет — убираем."
       },
       {
        "a": [
         "The window was broke last night."
        ],
        "why": "После *was* — 3-я форма: *broken*."
       }
      ],
      "other": "Схема: The window + was + V3."
     }
    },
    {
     "src": "A famous artist painted this mural.",
     "task": "Перестрой в пассив, оставь исполнителя. Начни: This mural…",
     "answers": [
      "This mural was painted by a famous artist."
     ],
     "why": "Знаменитый художник — важно, поэтому *by a famous artist* в конце.",
     "wrong": [
      {
       "a": [
        "This mural was painted."
       ],
       "why": "Знаменитый художник — важная информация, её не убираем: *by a famous artist*."
      },
      {
       "a": [
        "This mural was painted from a famous artist."
       ],
       "why": "Кем — всегда *by*."
      }
     ],
     "other": "Схема: This mural + was + V3 + by a famous artist.",
     "retry": {
      "src": "Volunteers built the new playground.",
      "task": "Перестрой в пассив, оставь исполнителя. Начни: The new playground…",
      "answers": [
       "The new playground was built by volunteers."
      ],
      "why": "Площадку построили волонтёры — это главное, поэтому *by volunteers* в конце.",
      "wrong": [
       {
        "a": [
         "The new playground was built."
        ],
        "why": "Здесь важно, что это сделали волонтёры: *by volunteers*."
       },
       {
        "a": [
         "The new playground was built from volunteers."
        ],
        "why": "Кем — всегда *by*."
       }
      ],
      "other": "Схема: The new playground + was + V3 + by volunteers."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Городские новости",
   "hint": "Неизвестно или понятно, кто — пассив без *by*. Если с предметом что-то сделали — пассив, а не обычная форма.",
   "items": [
    {
     "names": [
      "Kate",
      "Ben"
     ],
     "scene": "Кейт и Бен читают новости своего города.",
     "lines": [
      {
       "who": 0,
       "t": "Did you hear? The town museum ___ last night!",
       "opts": [
        {
         "t": "was robbed",
         "ok": true,
         "why": "Музей ограбили, кто — неизвестно: *was robbed*."
        },
        {
         "t": "robbed",
         "why": "*The museum robbed* — «музей ограбил». Нужен пассив: *was robbed*."
        },
        {
         "t": "was robbed by someone",
         "why": "*by someone* ничего не добавляет — убираем."
        }
       ]
      },
      {
       "who": 1,
       "t": "Really? What ___?",
       "opts": [
        {
         "t": "was taken",
         "ok": true,
         "why": "Что-то унесли, кто — неизвестно: *was taken*."
        },
        {
         "t": "took",
         "why": "*What took?* — «что взяло?». Нужен пассив: *was taken*."
        },
        {
         "t": "was taken by them",
         "why": "*by them* ничего не добавляет — убираем."
        }
       ]
      },
      {
       "who": 0,
       "t": "An old painting of the town. It ___ by a famous local artist.",
       "opts": [
        {
         "t": "was painted",
         "ok": true,
         "why": "Картину написали, художник — важно: *was painted by*."
        },
        {
         "t": "painted",
         "why": "*It painted* — «она нарисовала». Нужен пассив: *was painted*."
        },
        {
         "t": "is painting",
         "why": "Картина сама не рисует. Нужен пассив: *was painted*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Have the thieves ___ yet?",
       "opts": [
        {
         "t": "been caught",
         "ok": true,
         "why": "Воров поймали ли — пассив Present Perfect: *have been caught*. Кто ловит — понятно (полиция)."
        },
        {
         "t": "caught",
         "why": "*Have the thieves caught* — «поймали ли воры (кого-то)». Нужно: *been caught*."
        },
        {
         "t": "been caught by someone",
         "why": "*by someone* — лишнее: ловит полиция, это и так понятно."
        }
       ]
      },
      {
       "who": 0,
       "t": "Not yet. But the police are looking for them."
      }
     ],
     "why": "Неизвестно кто — was robbed, was taken; понятно кто — have been caught; важно кто — was painted by a famous artist.",
     "retry": {
      "names": [
       "Mia",
       "Jack"
      ],
      "scene": "Миа и Джек гуляют по новому парку.",
      "lines": [
       {
        "who": 0,
        "t": "This park is great! And it ___ in only three months.",
        "opts": [
         {
          "t": "was built",
          "ok": true,
          "why": "Парк построили, кто — неважно: *was built*."
         },
         {
          "t": "built",
          "why": "*It built* — «он построил». Нужен пассив: *was built*."
         },
         {
          "t": "was built by people",
          "why": "*by people* — и так ясно, убираем."
         }
        ]
       },
       {
        "who": 1,
        "t": "Who designed it?"
       },
       {
        "who": 0,
        "t": "It ___ by a young architect from our town.",
        "opts": [
         {
          "t": "was designed",
          "ok": true,
          "why": "Важно, кто: *was designed by a young architect*."
         },
         {
          "t": "designed",
          "why": "*It designed* — «он спроектировал». Нужен пассив: *was designed*."
         },
         {
          "t": "is designing",
          "why": "Парк не проектирует сам. Нужен пассив: *was designed*."
         }
        ]
       },
       {
        "who": 1,
        "t": "It's so clean! I think it ___ every night.",
        "opts": [
         {
          "t": "is cleaned",
          "ok": true,
          "why": "Убирают каждую ночь, кто — неважно: *is cleaned*."
         },
         {
          "t": "cleans",
          "why": "*It cleans* — «он убирает». Нужен пассив: *is cleaned*."
         },
         {
          "t": "is cleaned by people",
          "why": "*by people* — и так ясно, убираем."
         }
        ]
       },
       {
        "who": 0,
        "t": "Look at that sign: \"Cycling ___ on the grass.\"",
        "opts": [
         {
          "t": "is not allowed",
          "ok": true,
          "why": "В правилах — пассив без *by*: *is not allowed*."
         },
         {
          "t": "doesn't allow",
          "why": "*Cycling doesn't allow* — «езда на велосипеде не разрешает». Нужно: *is not allowed*."
         },
         {
          "t": "is not allowed by people",
          "why": "*by people* — лишнее, его убираем."
         }
        ]
       }
      ],
      "why": "Неважно кто — was built, is cleaned; правила — is not allowed; важно кто — was designed by a young architect."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Лишние исполнители",
   "hint": "*by someone, by them, by people* ничего не добавляют. *by* + важный или интересный человек — оставляем.",
   "items": [
    {
     "task": "Нажми на все слова после by, которые лучше убрать вместе с by.",
     "text": "Yesterday a bank in the town centre was robbed by someone. The money was taken by them in two big bags. The robbers were seen by people in the street. Luckily, they were caught by a brave taxi driver!",
     "ok": [
      10,
      16,
      26
     ],
     "notes": {
      "38": "*by a brave taxi driver* — оставляем: это неожиданно и интересно."
     },
     "why": "Убираем: *by someone, by them, by people*. Оставляем *by a brave taxi driver* — это важная новость.",
     "retry": {
      "task": "Нажми на все слова после by, которые лучше убрать вместе с by.",
      "text": "Last night a strange statue was put in the park by someone. It is made of old bikes, and it was painted bright pink by them. All morning it was photographed by people. In the end, the mystery was solved by a local art student!",
      "ok": [
       11,
       25,
       32
      ],
      "notes": {
       "44": "*by a local art student* — оставляем: это и есть разгадка."
      },
      "why": "Убираем: *by someone, by them, by people*. Оставляем *by a local art student* — это главное."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Кем — всегда *by*. После *am / is / are, was / were* — 3-я форма.",
   "items": [
    {
     "s": "My bike was stole outside the library.",
     "bad": 3,
     "fix": [
      "stolen"
     ],
     "why": "После *was* — 3-я форма: steal – stole – *stolen*.",
     "wrong": [
      {
       "a": [
        "steal"
       ],
       "why": "После *was* — 3-я форма: *stolen*."
      }
     ],
     "pick": {
      "2": "*was* на месте: was stolen. Ошибка в форме глагола."
     },
     "retry": {
      "s": "The thief was catch at the station.",
      "bad": 3,
      "fix": [
       "caught"
      ],
      "why": "После *was* — 3-я форма: catch – caught – *caught*.",
      "wrong": [
       {
        "a": [
         "catched"
        ],
        "why": "*catch* — неправильный глагол: catch – caught – *caught*."
       }
      ],
      "pick": {
       "2": "*was* на месте: was caught. Ошибка в форме глагола."
      }
     }
    },
    {
     "s": "The castle was built from King Edward.",
     "bad": 4,
     "fix": [
      "by"
     ],
     "why": "Кем — всегда *by*: built *by* King Edward.",
     "wrong": [
      {
       "a": [
        "with"
       ],
       "why": "*with* — «чем», а здесь «кем»: *by*."
      }
     ],
     "pick": {
      "3": "*built* — 3-я форма, верно. Ошибка в предлоге."
     },
     "retry": {
      "s": "This song was written from a teenager.",
      "bad": 4,
      "fix": [
       "by"
      ],
      "why": "Кем — всегда *by*: written *by* a teenager.",
      "wrong": [
       {
        "a": [
         "with"
        ],
        "why": "*with* — «чем», а здесь «кем»: *by*."
       }
      ],
      "pick": {
       "3": "*written* — 3-я форма, верно. Ошибка в предлоге."
      }
     }
    },
    {
     "s": "English is speak in many countries.",
     "bad": 2,
     "fix": [
      "spoken"
     ],
     "why": "После *is* — 3-я форма: speak – spoke – *spoken*.",
     "wrong": [
      {
       "a": [
        "spoke"
       ],
       "why": "*spoke* — 2-я форма. После *is* нужна 3-я: *spoken*."
      }
     ],
     "pick": {
      "1": "*is* на месте: is spoken. Ошибка в форме глагола."
     },
     "retry": {
      "s": "Fresh bread is bake here every day.",
      "bad": 3,
      "fix": [
       "baked"
      ],
      "why": "После *is* — 3-я форма: *baked*.",
      "wrong": [
       {
        "a": [
         "bakes"
        ],
        "why": "После *is* — 3-я форма: *baked*."
       }
      ],
      "pick": {
       "2": "*is* на месте: is baked. Ошибка в форме глагола."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Пассив — когда главное действие. *by* + кто — только если это важно.",
   "items": [
    {
     "q": "Верно ли утверждение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "В «My bike was stolen» не сказано, кто украл, потому что это неизвестно.",
       "ok": true,
       "why": "Да: кто украл — неизвестно, поэтому пассив без *by*.",
       "brief": "Неизвестно кто — без by."
      },
      {
       "s": "В «The window was broken by someone» слова *by someone* лучше убрать.",
       "ok": true,
       "why": "Да: *by someone* ничего не добавляет.",
       "brief": "by someone — убираем."
      },
      {
       "s": "В новостях пассив почти не используют.",
       "ok": false,
       "why": "Наоборот: в новостях главное — событие, поэтому пассив там очень частый.",
       "brief": "В новостях пассив частый."
      },
      {
       "s": "В «The bridge was designed by Gustave Eiffel» слова *by Gustave Eiffel* лучше убрать.",
       "ok": false,
       "why": "Нет: имя инженера — важная информация, её оставляем.",
       "brief": "Важный исполнитель — оставляем."
      },
      {
       "s": "«English is spoken here» значит «Здесь говорят по-английски».",
       "ok": true,
       "why": "Да, именно так.",
       "brief": "Верно."
      }
     ],
     "why": "Неизвестно / неважно кто — без by; важно кто — с by; в новостях и правилах пассив частый.",
     "retry": {
      "q": "Верно ли утверждение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "В «The thief was arrested» не сказано, кто арестовал, потому что это и так понятно.",
        "ok": true,
        "why": "Да: арестовывает полиция — это понятно.",
        "brief": "Понятно кто — без by."
       },
       {
        "s": "В «Rice is grown in China by people» слова *by people* нужны.",
        "ok": false,
        "why": "Нет: *by people* — и так ясно, их убираем.",
        "brief": "by people — убираем."
       },
       {
        "s": "В правилах и объявлениях часто пишут пассивом: «Smoking is not allowed».",
        "ok": true,
        "why": "Да: в правилах главное — что можно и что нельзя.",
        "brief": "Верно."
       },
       {
        "s": "В «Hamlet was written by Shakespeare» слова *by Shakespeare* — самое важное.",
        "ok": true,
        "why": "Да: имя автора — главная новость, поэтому оно в конце.",
        "brief": "Важный исполнитель — в конце."
       },
       {
        "s": "Исполнителя в пассиве всегда называют через *from*.",
        "ok": false,
        "why": "Нет: кем — всегда *by*.",
        "brief": "Кем — by."
       }
      ],
      "why": "Понятно кто — без by; by people — убираем; кем — by."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Неизвестно или неважно, кто — без *by*. Кем — *by* в конце.",
   "items": [
    {
     "ru": "Здесь говорят по-английски.",
     "words": [
      "English",
      "is",
      "spoken",
      "here"
     ],
     "extra": [
      "people"
     ],
     "answer": "English is spoken here.",
     "why": "Пассив: English *is spoken* here. Кто говорит — и так ясно.",
     "extraWhy": {
      "people": "*people* здесь лишнее: в пассиве его не называем."
     },
     "wrong": [
      {
       "a": "English spoken is here.",
       "why": "Пассив: *is spoken*, а не spoken is."
      }
     ],
     "retry": {
      "ru": "Мою сумку украли в автобусе.",
      "words": [
       "My",
       "bag",
       "was",
       "stolen",
       "on",
       "the",
       "bus"
      ],
      "extra": [
       "someone"
      ],
      "answer": "My bag was stolen on the bus.",
      "why": "Пассив: My bag *was stolen*. Кто украл — неизвестно.",
      "extraWhy": {
       "someone": "*someone* здесь лишнее: в пассиве неизвестного не называем."
      },
      "wrong": [
       {
        "a": "My bag stolen was on the bus.",
        "why": "Пассив: *was stolen*, а не stolen was."
       }
      ],
      "alt": [
       "On the bus my bag was stolen."
      ]
     }
    },
    {
     "ru": "Этот парк спроектировал знаменитый архитектор.",
     "words": [
      "This",
      "park",
      "was",
      "designed",
      "by",
      "a",
      "famous",
      "architect"
     ],
     "extra": [
      "from"
     ],
     "answer": "This park was designed by a famous architect.",
     "why": "Важно, кто: *by a famous architect* — в конце.",
     "extraWhy": {
      "from": "Кем — всегда *by*, а не from."
     },
     "wrong": [
      {
       "a": "This park was designed a famous architect by.",
       "why": "*by* стоит перед исполнителем: *by a famous architect*."
      }
     ],
     "retry": {
      "ru": "Эту роспись сделали местные школьники.",
      "words": [
       "This",
       "mural",
       "was",
       "painted",
       "by",
       "local",
       "schoolchildren"
      ],
      "extra": [
       "with"
      ],
      "answer": "This mural was painted by local schoolchildren.",
      "why": "Важно, кто: *by local schoolchildren* — в конце.",
      "extraWhy": {
       "with": "Кем — всегда *by*, а не with."
      },
      "wrong": [
       {
        "a": "This mural was painted local schoolchildren by.",
        "why": "*by* стоит перед исполнителем: *by local schoolchildren*."
       }
      ]
     }
    }
   ]
  }
 ]
};
