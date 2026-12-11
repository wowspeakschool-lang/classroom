/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-passive-uses",
 "grade": 11,
 "group": "10+",
 "module": "Module 4 · Danger!",
 "topic": "Passive Voice",
 "title": "Passive Voice: зачем — My bike was stolen",
 "memo": {
  "rule": "Пассив выбираем, когда главное — *что случилось*, а не *кто это сделал*. Если важно именно *кто* — ставим его в конец после *by*.",
  "table": {
   "head": [
    "",
    "Когда пассив",
    "Пример"
   ],
   "rows": [
    [
     "Не знаем, кто",
     "исполнитель *неизвестен*",
     "My bike {b:was stolen}.\nУ меня украли велосипед."
    ],
    [
     "И так ясно",
     "исполнитель *неважен* или *очевиден*",
     "The robber {b:was arrested}.\nГрабителя арестовали.\n(ясно, что полиция)"
    ],
    [
     "Новости, процессы",
     "главное — *событие* или *действие*",
     "Two people {b:were injured} in the fire.\nПри пожаре пострадали два человека."
    ],
    [
     "Важно, кто",
     "исполнитель — главное: в конце {p:by} + кто",
     "The museum {b:was opened} {p:by the Queen}.\nМузей открыла королева."
    ]
   ]
  },
  "tables": [
   {
    "title": "Когда by не пишем",
    "head": [
     "",
     "Активный",
     "Пассив"
    ],
    "rows": [
     [
      "{r:people}",
      "People speak English here.",
      "English {b:is spoken} here.\nЗдесь говорят по-английски."
     ],
     [
      "{r:someone}",
      "Someone has stolen my bike.",
      "My bike {b:has been stolen}.\nМой велосипед украли."
     ],
     [
      "{r:they}",
      "They will close the road.",
      "The road {b:will be closed}.\nДорогу закроют."
     ],
     [
      "{g:важное имя}",
      "Dickens wrote Oliver Twist.",
      "Oliver Twist {b:was written} {p:by Dickens}.\n«Оливера Твиста» написал Диккенс."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My bag was stolen by someone.",
    "good": "My bag was stolen.",
    "why": "Неизвестно, кто, — *by someone* не пишут."
   },
   {
    "bad": "English is spoken here by people.",
    "good": "English is spoken here.",
    "why": "*by people* ничего не добавляет."
   },
   {
    "bad": "Oliver Twist was written.",
    "good": "Oliver Twist was written by Charles Dickens.",
    "why": "Здесь важно, *кто* написал, — оставляем by."
   }
  ],
  "remember": "Неизвестно, неважно или и так ясно, кто, — {r:by} не пишем (не by someone, by people, by them). Важно, *кто* — {p:by} + имя в конце.",
  "examples": [
   {
    "en": "My phone was stolen at the concert.",
    "ru": "У меня на концерте украли телефон."
   },
   {
    "en": "Two climbers were rescued from the mountain last night.",
    "ru": "Вчера вечером с горы спасли двух альпинистов."
   },
   {
    "en": "Plastic bottles are collected, washed and cut into small pieces.",
    "ru": "Пластиковые бутылки собирают, моют и режут на мелкие кусочки."
   },
   {
    "en": "Penicillin was discovered by Alexander Fleming.",
    "ru": "Пенициллин открыл Александр Флеминг."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Как лучше сказать?",
   "hint": "Неизвестно или и так ясно, кто, — пассив без by. Важно, кто, — пассив с by + кто.",
   "items": [
    {
     "q": "Заголовок новости: главное — что случилось, кто спас — неважно. Выбери лучший вариант.",
     "opts": [
      {
       "t": "A man was rescued from the river yesterday.",
       "ok": true,
       "why": "Главное — событие, исполнитель неважен: пассив без by."
      },
      {
       "t": "Somebody rescued a man from the river yesterday.",
       "why": "В новостях главное — событие, а не «кто-то»: лучше пассив *A man was rescued*."
      },
      {
       "t": "A man was rescued from the river by somebody yesterday.",
       "why": "Неизвестно или неважно, кто, — *by someone / by people / by them* не пишут: A man was rescued from the river yesterday."
      }
     ],
     "retry": {
      "q": "Заголовок новости: главное — что случилось, кто нашёл — неважно. Выбери лучший вариант.",
      "opts": [
       {
        "t": "Two climbers were found on Ben Nevis last night.",
        "ok": true,
        "why": "Главное — событие, исполнитель неважен: пассив без by."
       },
       {
        "t": "Someone found two climbers on Ben Nevis last night.",
        "why": "В новостях главное — событие, а не «кто-то»: лучше пассив *Two climbers were found*."
       },
       {
        "t": "Two climbers were found on Ben Nevis last night by someone.",
        "why": "Неизвестно или неважно, кто, — *by someone / by people / by them* не пишут: Two climbers were found on Ben Nevis last night."
       }
      ]
     }
    },
    {
     "q": "Здесь важно, КТО это сделал. Выбери лучший вариант.",
     "opts": [
      {
       "t": "The new children's hospital was opened by a famous footballer.",
       "ok": true,
       "why": "Главная новость — кто открыл: *by a famous footballer*."
      },
      {
       "t": "The new children's hospital was opened.",
       "why": "Здесь главное — *кто* это сделал, поэтому исполнитель нужен: …was opened *by a famous footballer*."
      },
      {
       "t": "The new children's hospital was opened with a famous footballer.",
       "why": "*with* — чем (инструмент, материал). Кто сделал — *by*: by a famous footballer."
      }
     ],
     "retry": {
      "q": "Здесь важно, КТО это сделал. Выбери лучший вариант.",
      "opts": [
       {
        "t": "Oliver Twist was written by Charles Dickens.",
        "ok": true,
        "why": "Важно, кто написал: *by Charles Dickens*."
       },
       {
        "t": "Oliver Twist was written.",
        "why": "Здесь главное — *кто* это сделал, поэтому исполнитель нужен: Oliver Twist was written *by Charles Dickens*."
       },
       {
        "t": "Oliver Twist was written with Charles Dickens.",
        "why": "*with* — чем (инструмент, материал). Кто сделал — *by*: by Charles Dickens."
       }
      ]
     }
    },
    {
     "q": "Кто это сделал — и так ясно. Выбери лучший вариант.",
     "opts": [
      {
       "t": "The robber was arrested last night.",
       "ok": true,
       "why": "Ясно, что арестовала полиция, — by не нужен."
      },
      {
       "t": "The robber was arrested by the police last night.",
       "why": "Можно, но лишнее: и так ясно, кто это делает. Лучше без by: The robber was arrested last night."
      },
      {
       "t": "The police was arrested the robber last night.",
       "why": "Здесь смешались активный и пассив: был бы активный — The police arrested the robber. Лучше пассив без by: *The robber was arrested*."
      }
     ],
     "retry": {
      "q": "Кто это сделал — и так ясно. Выбери лучший вариант.",
      "opts": [
       {
        "t": "Our post is delivered at nine every morning.",
        "ok": true,
        "why": "Ясно, что приносит почтальон, — by не нужен."
       },
       {
        "t": "Our post is delivered by a postman at nine every morning.",
        "why": "Можно, но лишнее: и так ясно, кто это делает. Лучше без by: Our post is delivered at nine every morning."
       },
       {
        "t": "A postman is delivered our post at nine every morning.",
        "why": "Здесь смешались активный и пассив: был бы активный — A postman delivers our post. Лучше пассив без by: *Our post is delivered*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Нужен ли by?",
   "say": "Разложи: где исполнителя оставить, а где убрать.",
   "hint": "Знаменитый или важный исполнитель — оставляем by. someone, people, they, полиция, фермеры (и так ясно) — убираем.",
   "items": [
    {
     "cols": [
      "by + кто — оставить",
      "by — убрать"
     ],
     "why": "Важный, конкретный исполнитель — оставляем. Неизвестный, неважный или очевидный — убираем.",
     "cards": [
      {
       "t": "Oliver Twist was written … (Charles Dickens)",
       "c": 0,
       "why": "Важно, кто написал: by Charles Dickens."
      },
      {
       "t": "My wallet was stolen … (someone)",
       "c": 1,
       "why": "Неизвестно, кто: by someone не пишут."
      },
      {
       "t": "The telephone was invented … (Alexander Graham Bell)",
       "c": 0,
       "why": "Важно, кто изобрёл: by Alexander Graham Bell."
      },
      {
       "t": "English is spoken in many countries … (people)",
       "c": 1,
       "why": "by people ничего не добавляет."
      },
      {
       "t": "The new library was opened … (the Prime Minister)",
       "c": 0,
       "why": "Важно, кто открыл: by the Prime Minister."
      },
      {
       "t": "The road will be closed tomorrow … (they)",
       "c": 1,
       "why": "they — неважно кто: by them не пишут."
      }
     ],
     "retry": {
      "cols": [
       "by + кто — оставить",
       "by — убрать"
      ],
      "why": "Важный, конкретный исполнитель — оставляем. Неизвестный, неважный или очевидный — убираем.",
      "cards": [
       {
        "t": "Penicillin was discovered … (Alexander Fleming)",
        "c": 0,
        "why": "Важно, кто открыл: by Alexander Fleming."
       },
       {
        "t": "My bike has been damaged … (somebody)",
        "c": 1,
        "why": "Неизвестно, кто: by somebody не пишут."
       },
       {
        "t": "The Harry Potter books were written … (J. K. Rowling)",
        "c": 0,
        "why": "Важно, кто написал: by J. K. Rowling."
       },
       {
        "t": "Rice is grown in China … (farmers)",
        "c": 1,
        "why": "И так ясно, что выращивают фермеры."
       },
       {
        "t": "The thief was caught … (the police)",
        "c": 1,
        "why": "И так ясно, что поймала полиция."
       },
       {
        "t": "This song was written … (my little sister)",
        "c": 0,
        "why": "Главная новость — кто написал: by my little sister."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши без лишнего исполнителя",
   "say": "Напиши предложение целиком.",
   "hint": "В пассиве people, they, someone, somebody не пишут. Время сохраняем: speak → is spoken, has stolen → has been stolen.",
   "items": [
    {
     "src": "People speak English and French in Canada.",
     "task": "Перепиши в пассиве. Начни с English and French…",
     "answers": [
      "English and French are spoken in Canada."
     ],
     "why": "speak (обычно) → *are spoken*; people не пишем.",
     "wrong": [
      {
       "a": [
        "English and French are spoken in Canada by people.",
        "English and French are spoken by people in Canada."
       ],
       "why": "Неизвестно или неважно, кто, — *by someone / by people / by them* не пишут: English and French are spoken in Canada."
      },
      {
       "a": [
        "English and French is spoken in Canada."
       ],
       "why": "Два языка — *are* spoken."
      },
      {
       "a": [
        "English and French were spoken in Canada."
       ],
       "why": "Время сохраняем: speak — Present Simple, значит *are* spoken."
      }
     ],
     "other": "Начни с English and French are…",
     "retry": {
      "src": "They grow tea in India.",
      "task": "Перепиши в пассиве. Начни с Tea…",
      "answers": [
       "Tea is grown in India."
      ],
      "why": "grow (обычно) → *is grown*; they не пишем.",
      "wrong": [
       {
        "a": [
         "Tea is grown in India by them.",
         "Tea is grown by them in India."
        ],
        "why": "Неизвестно или неважно, кто, — *by someone / by people / by them* не пишут: Tea is grown in India."
       },
       {
        "a": [
         "Tea is grow in India.",
         "Tea is growed in India."
        ],
        "why": "После is — V3: *grown*."
       },
       {
        "a": [
         "Tea was grown in India."
        ],
        "why": "Время сохраняем: grow — Present Simple, значит *is* grown."
       }
      ],
      "other": "Начни с Tea is…"
     }
    },
    {
     "src": "Someone has stolen my phone!",
     "task": "Перепиши в пассиве. Начни с My phone…",
     "answers": [
      "My phone has been stolen!"
     ],
     "why": "has stolen → *has been stolen*; someone не пишем.",
     "wrong": [
      {
       "a": [
        "My phone has been stolen by someone!"
       ],
       "why": "Неизвестно или неважно, кто, — *by someone / by people / by them* не пишут: My phone has been stolen!"
      },
      {
       "a": [
        "My phone was stolen!"
       ],
       "why": "Время сохраняем: has stolen — Present Perfect, значит *has been* stolen."
      },
      {
       "a": [
        "My phone has stolen!"
       ],
       "why": "Телефон сам не крал — нужно *been*: has been stolen."
      }
     ],
     "other": "Начни с My phone has…",
     "retry": {
      "src": "Somebody broke the school window last night.",
      "task": "Перепиши в пассиве. Начни с The school window…",
      "answers": [
       "The school window was broken last night."
      ],
      "why": "broke → *was broken*; somebody не пишем.",
      "wrong": [
       {
        "a": [
         "The school window was broken by somebody last night.",
         "The school window was broken last night by somebody."
        ],
        "why": "Неизвестно или неважно, кто, — *by someone / by people / by them* не пишут: The school window was broken last night."
       },
       {
        "a": [
         "The school window has been broken last night."
        ],
        "why": "Last night — прошлое: *was* broken."
       },
       {
        "a": [
         "The school window was broke last night."
        ],
        "why": "После was — V3: *broken*."
       }
      ],
      "other": "Начни с The school window was…"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Лишние исполнители",
   "hint": "by someone / by people / by them — лишнее. Если исполнитель и так ясен (врачи лечат, рабочие строят) — тоже лишнее. Знаменитое имя — оставляем.",
   "items": [
    {
     "task": "Нажми на исполнителей после by, которых лучше убрать.",
     "text": "Last night a famous painting was stolen from the city museum by someone. The picture was painted by Van Gogh in 1888. The museum is visited by people every day. The thief has not been found yet.",
     "ok": [
      12,
      27
     ],
     "notes": {
      "12": "by someone — неизвестно, кто: убираем.",
      "27": "by people — ничего не добавляет: убираем.",
      "18": "by Van Gogh — важно, кто написал картину: оставляем.",
      "19": "by Van Gogh — важно, кто написал картину: оставляем.",
      "31": "the thief — это не исполнитель после by."
     },
     "why": "Убираем by someone и by people. Van Gogh — важное имя, его оставляем.",
     "retry": {
      "task": "Нажми на исполнителей после by, которых лучше убрать.",
      "text": "Yesterday a new children's hospital was opened in our town by a famous footballer. It was built by workers in only two years. Next week the first patients will be treated there by doctors. The old hospital has been sold by someone.",
      "ok": [
       18,
       33,
       41
      ],
      "notes": {
       "18": "by workers — и так ясно, кто строит: убираем.",
       "33": "by doctors — и так ясно, кто лечит: убираем.",
       "41": "by someone — неизвестно, кто: убираем.",
       "13": "by a famous footballer — главная новость, кто открыл: оставляем.",
       "12": "by a famous footballer — главная новость, кто открыл: оставляем.",
       "27": "the first patients — это не исполнитель после by."
      },
      "why": "Убираем by workers, by doctors, by someone. A famous footballer — главная новость, оставляем."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Кто это сделал?",
   "hint": "Не знаем кто или и так ясно — без by. Если спрашивают «кто?» — нужен by + кто.",
   "items": [
    {
     "names": [
      "Mia",
      "Josh"
     ],
     "scene": "Миа рассказывает Джошу, что случилось.",
     "lines": [
      {
       "who": 0,
       "t": "You won't believe it — my bike ___ yesterday!",
       "opts": [
        {
         "t": "was stolen",
         "ok": true,
         "why": "Неизвестно, кто украл, — пассив без by: *was stolen*."
        },
        {
         "t": "was stolen by someone",
         "why": "Неизвестно или неважно, кто, — *by someone / by people / by them* не пишут: my bike *was stolen*."
        },
        {
         "t": "was stolen by a thief",
         "why": "Можно, но лишнее: и так ясно, кто это делает. Лучше без by: my bike *was stolen*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh no! Did you call the police?"
      },
      {
       "who": 0,
       "t": "Yes. And guess what? The thief ___ this morning!",
       "opts": [
        {
         "t": "has been caught",
         "ok": true,
         "why": "Ясно, что поймала полиция, — без by: *has been caught*."
        },
        {
         "t": "has been caught by the police",
         "why": "Можно, но лишнее: и так ясно, кто это делает. Лучше без by: The thief *has been caught*."
        },
        {
         "t": "has caught",
         "why": "Так выходит, что вор *сам* кого-то поймал. Нужен пассив: *has been caught*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Wow! And who found your bike?"
      },
      {
       "who": 0,
       "t": "It ___. He lives next door!",
       "opts": [
        {
         "t": "was found by our neighbour, Mr Green",
         "ok": true,
         "why": "Джош спрашивает, *кто* нашёл, — исполнитель нужен: *by our neighbour, Mr Green*."
        },
        {
         "t": "was found",
         "why": "Здесь главное — *кто* это сделал, поэтому исполнитель нужен: was found *by our neighbour, Mr Green*."
        },
        {
         "t": "was found by someone",
         "why": "Джош спрашивает, *кто* нашёл, — by someone ничего не отвечает. Нужно: *by our neighbour, Mr Green*."
        }
       ]
      }
     ],
     "why": "Неизвестно или ясно, кто, — без by (was stolen, has been caught). Спрашивают «кто?» — by + кто.",
     "retry": {
      "names": [
       "Oscar",
       "Lucy"
      ],
      "scene": "Оскар читает Люси новости о пожаре.",
      "lines": [
       {
        "who": 0,
        "t": "Listen: 'A fire started in a flat on King Street last night. Two people ___.'",
        "opts": [
         {
          "t": "were injured",
          "ok": true,
          "why": "Главное — событие, кто поранил — неважно: *were injured*."
         },
         {
          "t": "were injured by people",
          "why": "Неизвестно или неважно, кто, — *by someone / by people / by them* не пишут: Two people *were injured*."
         },
         {
          "t": "were injured by someone",
          "why": "Неизвестно или неважно, кто, — *by someone / by people / by them* не пишут: Two people *were injured*."
         }
        ]
       },
       {
        "who": 1,
        "t": "How awful! Is the fire still burning?"
       },
       {
        "who": 0,
        "t": "No. 'The fire ___ in two hours.'",
        "opts": [
         {
          "t": "was put out",
          "ok": true,
          "why": "Ясно, что тушили пожарные, — без by: *was put out*."
         },
         {
          "t": "was put out by firefighters",
          "why": "Можно, но лишнее: и так ясно, кто это делает. Лучше без by: The fire *was put out*."
         },
         {
          "t": "put out",
          "why": "Пожар сам себя не тушил — нужен пассив: *was put out*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Does it say who saved the people?"
       },
       {
        "who": 0,
        "t": "Yes! 'They ___. He lives in the same building.'",
        "opts": [
         {
          "t": "were saved by a fifteen-year-old boy",
          "ok": true,
          "why": "Люси спрашивает, *кто* спас, — исполнитель нужен: *by a fifteen-year-old boy*."
         },
         {
          "t": "were saved",
          "why": "Здесь главное — *кто* это сделал, поэтому исполнитель нужен: were saved *by a fifteen-year-old boy*."
         },
         {
          "t": "were saved by someone",
          "why": "Люси спрашивает, *кто* спас, — by someone ничего не отвечает. Нужно: *by a fifteen-year-old boy*."
         }
        ]
       }
      ],
      "why": "Неизвестно или ясно, кто, — без by (were injured, was put out). Спрашивают «кто?» — by + кто."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Новости и процессы",
   "say": "Впиши глагол в пассиве.",
   "hint": "Главное — событие или действие: be + V3, без by. Посмотри на время (last night — was / were; всегда — is / are) и на число.",
   "items": [
    {
     "q": "Nobody saw the thief, but three laptops ___ (steal) from our school last night.",
     "answers": [
      "were stolen"
     ],
     "why": "Неизвестно, кто, прошлое, три ноутбука — *were stolen*.",
     "wrong": [
      {
       "a": [
        "was stolen"
       ],
       "why": "Three laptops — много: *were* stolen."
      },
      {
       "a": [
        "stole"
       ],
       "why": "Ноутбуки сами не крали — нужен пассив: *were stolen*."
      },
      {
       "a": [
        "were stolen by someone"
       ],
       "why": "Неизвестно или неважно, кто, — *by someone / by people / by them* не пишут: *were stolen*."
      }
     ],
     "other": "Впиши were и V3 глагола steal.",
     "retry": {
      "q": "Nobody knows who did it, but our car ___ (damage) last night.",
      "answers": [
       "was damaged"
      ],
      "why": "Неизвестно, кто, прошлое, машина одна — *was damaged*.",
      "wrong": [
       {
        "a": [
         "were damaged"
        ],
        "why": "Our car — одна: *was* damaged."
       },
       {
        "a": [
         "damaged"
        ],
        "why": "Машина сама не повреждала — нужен пассив: *was damaged*."
       },
       {
        "a": [
         "was damaged by someone"
        ],
        "why": "Неизвестно или неважно, кто, — *by someone / by people / by them* не пишут: *was damaged*."
       }
      ],
      "other": "Впиши was и V3 глагола damage."
     }
    },
    {
     "q": "First, the plastic bottles ___ (collect). Then they are washed and cut into small pieces.",
     "answers": [
      "are collected"
     ],
     "why": "Процесс, так делают всегда: *are collected*.",
     "wrong": [
      {
       "a": [
        "were collected"
       ],
       "why": "Процесс, так делают всегда (они are washed) — Present: *are* collected."
      },
      {
       "a": [
        "collect"
       ],
       "why": "Бутылки сами не собирают — нужен пассив: *are collected*."
      },
      {
       "a": [
        "is collected"
       ],
       "why": "Bottles — много: *are* collected."
      }
     ],
     "other": "Впиши are и V3 глагола collect.",
     "retry": {
      "q": "First, the tea leaves ___ (pick) by hand. Then they are dried in the sun.",
      "answers": [
       "are picked"
      ],
      "why": "Процесс, так делают всегда: *are picked*.",
      "wrong": [
       {
        "a": [
         "were picked"
        ],
        "why": "Процесс, так делают всегда (they are dried) — Present: *are* picked."
       },
       {
        "a": [
         "pick"
        ],
        "why": "Листья сами не собирают — нужен пассив: *are picked*."
       },
       {
        "a": [
         "is picked"
        ],
        "why": "Leaves — много: *are* picked."
       }
      ],
      "other": "Впиши are и V3 глагола pick."
     }
    },
    {
     "q": "Can you believe it? This beautiful bridge ___ (design) by a nineteen-year-old student!",
     "answers": [
      "was designed"
     ],
     "why": "Главная новость — кто спроектировал, поэтому by остаётся: *was designed*.",
     "wrong": [
      {
       "a": [
        "designed"
       ],
       "why": "Мост сам ничего не проектировал — нужен пассив: *was designed* by a student."
      },
      {
       "a": [
        "is designed"
       ],
       "why": "Мост уже стоит — его спроектировали в прошлом: *was* designed."
      }
     ],
     "other": "Впиши was и V3 глагола design.",
     "retry": {
      "q": "Every year, the first aid course at our school ___ (run) by a real paramedic!",
      "answers": [
       "is run"
      ],
      "why": "Главная новость — кто ведёт курс, поэтому by остаётся; так всегда: *is run*.",
      "wrong": [
       {
        "a": [
         "is ran",
         "is runned"
        ],
        "why": "V3 от run — *run*: is run."
       },
       {
        "a": [
         "runs"
        ],
        "why": "Курс сам ничего не ведёт — нужен пассив: *is run* by a paramedic."
       }
      ],
      "other": "Впиши is и V3 глагола run."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Почему здесь пассив?",
   "say": "Соедини предложение и причину, почему в нём пассив.",
   "hint": "Не знаем кто; и так ясно кто; главное — процесс; важно, кто (тогда есть by).",
   "items": [
    {
     "pairs": [
      {
       "l": "My phone was stolen at the concert.",
       "r": "Мы не знаем, кто это сделал.",
       "why": "Вора никто не видел."
      },
      {
       "l": "The robber was arrested.",
       "r": "И так ясно, кто это сделал.",
       "why": "Ясно, что полиция."
      },
      {
       "l": "Rubbish is collected, sorted and recycled.",
       "r": "Главное — сам процесс.",
       "why": "Описание процесса: что с мусором делают."
      },
      {
       "l": "Romeo and Juliet was written by Shakespeare.",
       "r": "Важно, кто это сделал.",
       "why": "by Shakespeare — главное."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Our house was broken into last night.",
        "r": "Мы не знаем, кто это сделал.",
        "why": "Воров никто не видел."
       },
       {
        "l": "The injured driver was taken to hospital.",
        "r": "И так ясно, кто это сделал.",
        "why": "Ясно, что отвезла скорая."
       },
       {
        "l": "Water is heated, cleaned and sent to homes.",
        "r": "Главное — сам процесс.",
        "why": "Описание процесса: что с водой делают."
       },
       {
        "l": "The telephone was invented by Alexander Graham Bell.",
        "r": "Важно, кто это сделал.",
        "why": "by Alexander Graham Bell — главное."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Важное имя — by + кто. Неизвестный или неважный исполнитель — без by.",
   "items": [
    {
     "q": "Где исполнитель важен и его нельзя убрать?",
     "cards": [
      {
       "t": "My wallet has been stolen.",
       "why": "Неизвестно, кто украл, — без by: подходит."
      },
      {
       "t": "The streets are cleaned every morning.",
       "why": "Неважно, кто убирает, — без by: подходит."
      },
      {
       "t": "The Mona Lisa was painted by Leonardo da Vinci.",
       "ok": true,
       "why": "Важно, кто написал картину: by Leonardo da Vinci оставляем. В остальных исполнитель не нужен."
      },
      {
       "t": "Coffee is grown in Brazil.",
       "why": "И так ясно, что фермеры, — без by: подходит."
      }
     ],
     "why": "Знаменитый исполнитель — главное, его оставляем; в остальных он неизвестен или неважен.",
     "retry": {
      "q": "Где by лучше убрать?",
      "cards": [
       {
        "t": "My bike was stolen by someone.",
        "ok": true,
        "why": "by someone ничего не сообщает — лучше My bike was stolen. В остальных by + важный исполнитель."
       },
       {
        "t": "The light bulb was invented by Thomas Edison.",
        "why": "Важно, кто изобрёл: by оставляем."
       },
       {
        "t": "Harry Potter was written by J. K. Rowling.",
        "why": "Важно, кто написал: by оставляем."
       },
       {
        "t": "This hospital was designed by a famous architect.",
        "why": "Важно, кто спроектировал: by оставляем."
       }
      ],
      "why": "by someone не пишут; знаменитые и важные исполнители — оставляем."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Лишние слова не бери.",
   "hint": "Пассив: что + be + V3 (+ by + кто, если это важно). people, they, someone не пишем.",
   "items": [
    {
     "ru": "Здесь говорят по-английски.",
     "words": [
      "English",
      "is",
      "spoken",
      "here."
     ],
     "extra": [
      "by",
      "people"
     ],
     "answer": "English is spoken here.",
     "alt": [],
     "why": "Неважно, кто говорит: *is spoken*, без by.",
     "wrong": [],
     "extraWhy": {
      "by": "by people не пишут — исполнитель неважен.",
      "people": "by people не пишут — исполнитель неважен."
     },
     "other": "Начни с English is…",
     "retry": {
      "ru": "В Индии выращивают чай.",
      "words": [
       "Tea",
       "is",
       "grown",
       "in",
       "India."
      ],
      "extra": [
       "by",
       "farmers"
      ],
      "answer": "Tea is grown in India.",
      "alt": [],
      "why": "И так ясно, кто выращивает: *is grown*, без by.",
      "wrong": [],
      "extraWhy": {
       "by": "by farmers не нужно — и так ясно.",
       "farmers": "by farmers не нужно — и так ясно."
      },
      "other": "Начни с Tea is…"
     }
    },
    {
     "ru": "Эту картину написал Ван Гог.",
     "words": [
      "This",
      "picture",
      "was",
      "painted",
      "by",
      "Van",
      "Gogh."
     ],
     "extra": [
      "with"
     ],
     "answer": "This picture was painted by Van Gogh.",
     "alt": [],
     "why": "Важно, кто написал: *by Van Gogh*.",
     "wrong": [],
     "extraWhy": {
      "with": "with — чем; кто сделал — by. with здесь лишнее."
     },
     "other": "Начни с This picture was…",
     "retry": {
      "ru": "Этот роман написал Чарльз Диккенс.",
      "words": [
       "This",
       "novel",
       "was",
       "written",
       "by",
       "Charles",
       "Dickens."
      ],
      "extra": [
       "with"
      ],
      "answer": "This novel was written by Charles Dickens.",
      "alt": [],
      "why": "Важно, кто написал: *by Charles Dickens*.",
      "wrong": [],
      "extraWhy": {
       "with": "with — чем; кто сделал — by. with здесь лишнее."
      },
      "other": "Начни с This novel was…"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли объяснение?",
   "hint": "Пассив без by — исполнитель неизвестен, неважен или очевиден. Пассив с by — важно, кто.",
   "items": [
    {
     "q": "Прочитай предложение и объяснение. Верно ли объяснение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "'My bike was stolen.' — пассив, потому что мы не знаем, кто украл.",
       "ok": true,
       "why": "Верно: исполнитель неизвестен.",
       "brief": "Исполнитель неизвестен."
      },
      {
       "s": "'Oliver Twist was written by Dickens.' — by Dickens можно убрать, это неважно.",
       "ok": false,
       "why": "Важно, кто написал книгу, — by Dickens оставляем.",
       "brief": "Имя автора важно."
      },
      {
       "s": "'English is spoken here by people.' — хорошее предложение.",
       "ok": false,
       "why": "by people ничего не добавляет: English is spoken here.",
       "brief": "by people лишнее."
      },
      {
       "s": "'Rice is grown in China.' — и так ясно, кто выращивает.",
       "ok": true,
       "why": "Верно: ясно, что фермеры, — by не нужен.",
       "brief": "Исполнитель очевиден."
      },
      {
       "s": "'The robber was arrested.' — надо добавить by someone, иначе непонятно.",
       "ok": false,
       "why": "Ясно, что арестовала полиция; by someone не пишут.",
       "brief": "by someone не пишут."
      }
     ],
     "why": "Без by — исполнитель неизвестен, неважен или очевиден; с by — важно, кто.",
     "retry": {
      "q": "Прочитай предложение и объяснение. Верно ли объяснение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "'Our car was damaged last night.' — пассив, потому что мы не знаем, кто это сделал.",
        "ok": true,
        "why": "Верно: исполнитель неизвестен.",
        "brief": "Исполнитель неизвестен."
       },
       {
        "s": "'Penicillin was discovered by Fleming.' — by Fleming можно убрать, это неважно.",
        "ok": false,
        "why": "Важно, кто открыл пенициллин, — by Fleming оставляем.",
        "brief": "Имя учёного важно."
       },
       {
        "s": "'Tea is grown in India by them.' — хорошее предложение.",
        "ok": false,
        "why": "by them ничего не добавляет: Tea is grown in India.",
        "brief": "by them лишнее."
       },
       {
        "s": "'The patients are treated in this hospital.' — и так ясно, кто лечит.",
        "ok": true,
        "why": "Верно: ясно, что врачи, — by не нужен.",
        "brief": "Исполнитель очевиден."
       },
       {
        "s": "'The fire was put out.' — надо добавить by someone, иначе непонятно.",
        "ok": false,
        "why": "Ясно, что тушили пожарные; by someone не пишут.",
        "brief": "by someone не пишут."
       }
      ],
      "why": "Без by — исполнитель неизвестен, неважен или очевиден; с by — важно, кто."
     }
    }
   ]
  }
 ]
};
