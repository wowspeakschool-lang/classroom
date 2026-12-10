/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-wishes-past-would",
 "grade": 9,
 "group": "10+",
 "module": "Module 7 · Staying safe",
 "topic": "Wishes (I wish / If only)",
 "title": "I wish I had listened, I wish you would stop: сожаление и просьба",
 "memo": {
  "rule": "Жалеем о том, что *уже случилось*, — I wish / If only + {b:had} + V3. Хотим, чтобы *кто-то другой* изменил своё поведение, — I wish + кто + {o:would} + глагол.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Жаль, что было (не было)\n{b:had} + V3",
     "I wish I {b:had listened} to you.\nЖаль, что я тебя не послушал."
    ],
    [
     "Хоть бы кто-то изменился\nкто + {o:would} + V",
     "I wish you {o:would stop} shouting!\nХоть бы ты перестал кричать!"
    ],
    [
     "{p:If only} — эмоциональнее",
     "{p:If only} I {b:had listened}!\nАх, если бы я только послушал!"
    ]
   ]
  },
  "tables": [
   {
    "title": "Факт → сожаление",
    "head": [
     "Факт",
     "Сожаление"
    ],
    "rows": [
     [
      "I {r:didn't take} a map.\nЯ не взял карту.",
      "I wish I {g:had taken} a map.\nЖаль, что я не взял карту."
     ],
     [
      "I {r:ate} too much.\nЯ слишком много съел.",
      "If only I {g:hadn't eaten} so much!\nЗачем я только столько съел!"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I wish I didn't go to that party yesterday.",
    "good": "I wish I hadn't gone to that party yesterday.",
    "why": "О прошлом — *had* + V3."
   },
   {
    "bad": "I wish you will stop talking.",
    "good": "I wish you would stop talking.",
    "why": "Хотим, чтобы кто-то изменил поведение, — *would*."
   },
   {
    "bad": "I wish I would have listened.",
    "good": "I wish I had listened.",
    "why": "О своём прошлом — *had* + V3, would здесь не нужен."
   }
  ],
  "remember": "О прошлом — {b:had} + V3: I wish I {b:had known}. О том, что раздражает в других, — {o:would} + V: I wish he {o:would stop}. *If only* — то же самое, только эмоциональнее.",
  "note": "would с I не говорят (не I wish I would…). А о погоде и вещах — можно: I wish it would stop raining.",
  "examples": [
   {
    "en": "I wish I had worn my helmet.",
    "ru": "Жаль, что я не надел шлем."
   },
   {
    "en": "If only we had checked the weather forecast!",
    "ru": "Если бы только мы посмотрели прогноз погоды!"
   },
   {
    "en": "I wish my brother would stop taking my things.",
    "ru": "Хоть бы брат перестал брать мои вещи."
   },
   {
    "en": "I wish it would stop raining.",
    "ru": "Хоть бы дождь перестал."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери верное",
   "say": "Выбери вариант, который подходит.",
   "hint": "Жаль, что было, — *had* + V3. Хоть бы кто-то перестал — *would* + V. If only — то же, что I wish, только эмоциональнее.",
   "items": [
    {
     "q": "I didn't take a map and we got lost. I wish I ___ a map.",
     "opts": [
      {
       "t": "had taken",
       "ok": true,
       "why": "Жалеем о прошлом — *had* + V3: had taken."
      },
      {
       "t": "took",
       "why": "*took* после wish — о сейчас. А карту не взяли в прошлом: had taken."
      },
      {
       "t": "would take",
       "why": "*would* — о поведении других. О своём прошлом — had taken."
      }
     ],
     "retry": {
      "q": "I didn't wear my helmet and hurt my head. I wish I ___ it.",
      "opts": [
       {
        "t": "had worn",
        "ok": true,
        "why": "Жалеем о прошлом — *had* + V3: had worn."
       },
       {
        "t": "wore",
        "why": "*wore* после wish — о сейчас. А шлем не надел в прошлом: had worn."
       },
       {
        "t": "would wear",
        "why": "*would* — о поведении других. О своём прошлом — had worn."
       }
      ]
     }
    },
    {
     "q": "My brother keeps taking my things without asking. I wish he ___ that!",
     "opts": [
      {
       "t": "would stop doing",
       "ok": true,
       "why": "Брат *всё время* так делает, это раздражает — *would* + V."
      },
      {
       "t": "had stopped doing",
       "why": "*had stopped* — сожаление о прошлом. А брат делает так и сейчас: would stop."
      },
      {
       "t": "stops doing",
       "why": "*stops* — настоящее. После wish о чужом поведении — would stop."
      }
     ],
     "retry": {
      "q": "You never close the gate and the dog runs out. I wish you ___ the gate!",
      "opts": [
       {
        "t": "would close",
        "ok": true,
        "why": "Ты *всё время* забываешь, это раздражает — *would* + V: would close."
       },
       {
        "t": "will close",
        "why": "После wish *will* не ставят. Нужно: would close."
       },
       {
        "t": "are closing",
        "why": "*are closing* — настоящее. После wish о чужом поведении — would close."
       }
      ]
     }
    },
    {
     "q": "Какая фраза звучит эмоциональнее?",
     "opts": [
      {
       "t": "If only I had listened to you!",
       "ok": true,
       "why": "*If only* — «ах, если бы только…»: эмоциональнее, чем I wish."
      },
      {
       "t": "I wish I had listened to you.",
       "why": "Тоже верно, но спокойнее. Эмоциональнее — *If only*."
      }
     ],
     "retry": {
      "q": "Какая фраза звучит эмоциональнее?",
      "opts": [
       {
        "t": "If only you would stop shouting!",
        "ok": true,
        "why": "*If only* — «ах, если бы только…»: эмоциональнее, чем I wish."
       },
       {
        "t": "I wish you would stop shouting.",
        "why": "Тоже верно, но спокойнее. Эмоциональнее — *If only*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Сожаление или просьба?",
   "say": "Какая форма нужна в пропуске? Разложи по столбикам.",
   "hint": "О том, что уже случилось, — *had* + V3. О том, что кто-то всё время делает (и это раздражает), — *would* + V.",
   "items": [
    {
     "cols": [
      "had + V3 (жаль, что было)",
      "would + V (хоть бы кто-то изменился)"
     ],
     "cards": [
      {
       "t": "I wish I … (not / eat) so much cake yesterday.",
       "c": 0,
       "why": "Вчера — уже случилось: *hadn't eaten*."
      },
      {
       "t": "I wish you … (stop) talking during the film.",
       "c": 1,
       "why": "Ты всё время болтаешь — *would stop*."
      },
      {
       "t": "We missed the train. If only we … (leave) earlier!",
       "c": 0,
       "why": "Поезд уже ушёл: *had left*."
      },
      {
       "t": "I wish it … (stop) raining.",
       "c": 1,
       "why": "Хотим, чтобы дождь перестал, — *would stop*."
      },
      {
       "t": "I wish my sister … (not / play) her music so loud.",
       "c": 1,
       "why": "Сестра всё время так делает — *wouldn't play*."
      },
      {
       "t": "I wish I … (call) the doctor sooner.",
       "c": 0,
       "why": "Уже не позвонил вовремя: *had called*."
      }
     ],
     "why": "Прошлое — had + V3; чужое поведение — would + V.",
     "retry": {
      "cols": [
       "had + V3 (жаль, что было)",
       "would + V (хоть бы кто-то изменился)"
      ],
      "cards": [
       {
        "t": "I wish I … (not / forget) my keys this morning.",
        "c": 0,
        "why": "Утром — уже случилось: *hadn't forgotten*."
       },
       {
        "t": "I wish Dad … (drive) more slowly.",
        "c": 1,
        "why": "Папа всё время гоняет — *would drive*."
       },
       {
        "t": "We got sunburnt. If only we … (bring) sun cream!",
        "c": 0,
        "why": "Уже обгорели: *had brought*."
       },
       {
        "t": "I wish the dog … (stop) barking.",
        "c": 1,
        "why": "Хотим, чтобы собака перестала, — *would stop*."
       },
       {
        "t": "I wish my friends … (not / call) me so late at night.",
        "c": 1,
        "why": "Друзья всё время так делают — *wouldn't call*."
       },
       {
        "t": "I wish I … (listen) to the instructor.",
        "c": 0,
        "why": "Уже не послушал: *had listened*."
       }
      ],
      "why": "Прошлое — had + V3; чужое поведение — would + V."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в нужной форме.",
   "hint": "Жалею о прошлом — *had* / *hadn't* + V3. Хочу, чтобы кто-то изменил поведение, — *would* + V.",
   "items": [
    {
     "q": "I feel sick. I wish I ___ (not / eat) all those sweets.",
     "answers": [
      "hadn't eaten",
      "had not eaten"
     ],
     "why": "Сладости уже съедены — сожаление о прошлом: *hadn't eaten*.",
     "wrong": [
      {
       "a": [
        "didn't eat"
       ],
       "why": "*didn't eat* после wish — о сейчас. А съел уже: hadn't eaten."
      },
      {
       "a": [
        "wouldn't eat",
        "would not eat"
       ],
       "why": "*would* — о поведении других. О своём прошлом — hadn't eaten."
      },
      {
       "a": [
        "hadn't ate"
       ],
       "why": "После had — 3-я форма: eat — ate — *eaten*."
      }
     ],
     "other": "Нужно: hadn't + V3.",
     "retry": {
      "q": "We missed the bus. If only we ___ (get up) earlier!",
      "answers": [
       "had got up"
      ],
      "why": "Автобус уже ушёл — сожаление о прошлом: *had got up*.",
      "wrong": [
       {
        "a": [
         "got up"
        ],
        "why": "*got up* после If only — о сейчас. А опоздали уже: had got up."
       },
       {
        "a": [
         "would get up"
        ],
        "why": "*would* — о поведении других. О своём прошлом — had got up."
       },
       {
        "a": [
         "had get up"
        ],
        "why": "После had — 3-я форма: get — got — *got*."
       }
      ],
      "other": "Нужно: had + V3."
     }
    },
    {
     "q": "Dad always drives too fast. I wish he ___ (slow down).",
     "answers": [
      "would slow down"
     ],
     "why": "Папа *всё время* гоняет, это беспокоит — *would* + V: would slow down.",
     "wrong": [
      {
       "a": [
        "slows down"
       ],
       "why": "*slows down* — настоящее. О чужом поведении — would slow down."
      },
      {
       "a": [
        "had slowed down"
       ],
       "why": "*had slowed down* — о прошлом. А папа гоняет и сейчас: would slow down."
      },
      {
       "a": [
        "will slow down"
       ],
       "why": "После wish *will* не ставят: would slow down."
      }
     ],
     "other": "Нужно: would + глагол.",
     "retry": {
      "q": "My friends keep calling me late at night. I wish they ___ (stop) calling so late.",
      "answers": [
       "would stop"
      ],
      "why": "Друзья *всё время* так делают — *would* + V: would stop.",
      "wrong": [
       {
        "a": [
         "stop",
         "stopped"
        ],
        "why": "О чужом поведении после wish — would stop."
       },
       {
        "a": [
         "had stopped"
        ],
        "why": "*had stopped* — о прошлом. А друзья звонят и сейчас: would stop."
       },
       {
        "a": [
         "will stop"
        ],
        "why": "После wish *will* не ставят: would stop."
       }
      ],
      "other": "Нужно: would + глагол."
     }
    },
    {
     "q": "I wish I ___ (listen) to the instructor before the climb.",
     "answers": [
      "had listened"
     ],
     "why": "Восхождение уже было — сожаление о прошлом: *had listened*.",
     "wrong": [
      {
       "a": [
        "listened"
       ],
       "why": "*listened* после wish — о сейчас. А восхождение уже было: had listened."
      },
      {
       "a": [
        "would listen"
       ],
       "why": "*would* — о поведении других. О своём прошлом — had listened."
      }
     ],
     "other": "Нужно: had + V3.",
     "retry": {
      "q": "Ann broke her arm. She wishes she ___ (not / climb) that tree.",
      "answers": [
       "hadn't climbed",
       "had not climbed"
      ],
      "why": "Рука уже сломана — сожаление о прошлом: *hadn't climbed*.",
      "wrong": [
       {
        "a": [
         "didn't climb"
        ],
        "why": "*didn't climb* после wish — о сейчас. А всё уже случилось: hadn't climbed."
       },
       {
        "a": [
         "wouldn't climb",
         "would not climb"
        ],
        "why": "*would* — о поведении других. О своём прошлом — hadn't climbed."
       }
      ],
      "other": "Нужно: hadn't + V3."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Неудачный день",
   "hint": "О том, что уже случилось, — *had* + V3. О том, что кто-то делает сейчас и это раздражает, — *would* + V.",
   "items": [
    {
     "names": [
      "Emma",
      "Mark"
     ],
     "scene": "Эмма встречает Марка с ногой в гипсе.",
     "lines": [
      {
       "who": 0,
       "t": "Mark! What happened to your leg?"
      },
      {
       "who": 1,
       "t": "I fell while I was skiing. I wish I ___ the easy slope!",
       "opts": [
        {
         "t": "had chosen",
         "ok": true,
         "why": "Падение уже случилось — *had chosen*."
        },
        {
         "t": "chose",
         "why": "*chose* после wish — о сейчас. А катался он раньше: had chosen."
        },
        {
         "t": "would choose",
         "why": "*would* — о поведении других. О своём прошлом — had chosen."
        }
       ]
      },
      {
       "who": 0,
       "t": "Didn't the instructor tell you to stay on the blue slope?"
      },
      {
       "who": 1,
       "t": "Yes. If only I ___ to him!",
       "opts": [
        {
         "t": "had listened",
         "ok": true,
         "why": "Уже не послушал — *had listened*."
        },
        {
         "t": "listened",
         "why": "*listened* после If only — о сейчас. А это было на склоне: had listened."
        },
        {
         "t": "would listen",
         "why": "*would* — о поведении других. О своём прошлом — had listened."
        }
       ]
      },
      {
       "who": 0,
       "t": "Well, now you need to rest. But I heard your brother keeps asking you to play football!"
      },
      {
       "who": 1,
       "t": "Yes! I wish he ___ asking me — I can't even walk!",
       "opts": [
        {
         "t": "would stop",
         "ok": true,
         "why": "Брат *всё время* зовёт, это раздражает — *would stop*."
        },
        {
         "t": "had stopped",
         "why": "*had stopped* — о прошлом. А брат зовёт и сейчас: would stop."
        },
        {
         "t": "stops",
         "why": "*stops* — настоящее. О чужом поведении после wish — would stop."
        }
       ]
      }
     ],
     "why": "О прошлом — had + V3; о чужом поведении — would + V.",
     "retry": {
      "names": [
       "Sam",
       "Kate"
      ],
      "scene": "Сэм видит, что Кейт расстроена.",
      "lines": [
       {
        "who": 0,
        "t": "Kate, why are you so upset?"
       },
       {
        "who": 1,
        "t": "Someone stole my bike from the garden last night. I wish I ___ it!",
        "opts": [
         {
          "t": "had locked",
          "ok": true,
          "why": "Кража уже случилась — *had locked*."
         },
         {
          "t": "locked",
          "why": "*locked* после wish — о сейчас. А велосипед украли ночью: had locked."
         },
         {
          "t": "would lock",
          "why": "*would* — о поведении других. О своём прошлом — had locked."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no! Did you leave the gate open too?"
       },
       {
        "who": 1,
        "t": "Yes. If only I ___ it!",
        "opts": [
         {
          "t": "had closed",
          "ok": true,
          "why": "Уже не закрыла — *had closed*."
         },
         {
          "t": "closed",
          "why": "*closed* после If only — о сейчас. А это было вчера: had closed."
         },
         {
          "t": "would close",
          "why": "*would* — о поведении других. О своём прошлом — had closed."
         }
        ]
       },
       {
        "who": 0,
        "t": "And your little brother is still playing with the gate, isn't he?"
       },
       {
        "who": 1,
        "t": "Yes, all the time. I wish he ___ it alone!",
        "opts": [
         {
          "t": "would leave",
          "ok": true,
          "why": "Брат *всё время* играет с калиткой, это раздражает — *would leave*."
         },
         {
          "t": "had left",
          "why": "*had left* — о прошлом. А брат играет и сейчас: would leave."
         },
         {
          "t": "leaves",
          "why": "*leaves* — настоящее. О чужом поведении после wish — would leave."
         }
        ]
       }
      ],
      "why": "О прошлом — had + V3; о чужом поведении — would + V."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение, смысл не меняется.",
   "hint": "I'm sorry I didn't… → I wish I *had* + V3. Please stop…! → I wish you *would* stop… I regret that… → If only + *had* + V3!",
   "items": [
    {
     "src": "I'm sorry I didn't wear a helmet.",
     "task": "Начни с *I wish I*.",
     "answers": [
      "I wish I had worn a helmet.",
      "I wish I'd worn a helmet."
     ],
     "why": "Сожаление о прошлом — *had* + V3: wear — wore — *worn*.",
     "wrong": [
      {
       "a": [
        "I wish I wore a helmet."
       ],
       "why": "*wore* после wish — о сейчас. О прошлом — had worn."
      },
      {
       "a": [
        "I wish I had wore a helmet."
       ],
       "why": "После had — 3-я форма: worn."
      },
      {
       "a": [
        "I wish I hadn't worn a helmet."
       ],
       "why": "Смысл наоборот: ты жалеешь, что *не* надел. Нужно: had worn."
      }
     ],
     "other": "Схема: I wish I had worn a helmet.",
     "retry": {
      "src": "I'm sorry I didn't bring a torch.",
      "task": "Начни с *I wish I*.",
      "answers": [
       "I wish I had brought a torch.",
       "I wish I'd brought a torch."
      ],
      "why": "Сожаление о прошлом — *had* + V3: bring — brought — *brought*.",
      "wrong": [
       {
        "a": [
         "I wish I brought a torch."
        ],
        "why": "*brought* без had после wish — о сейчас. О прошлом — had brought."
       },
       {
        "a": [
         "I wish I had bringed a torch.",
         "I wish I had brang a torch."
        ],
        "why": "bring — brought — *brought*."
       },
       {
        "a": [
         "I wish I hadn't brought a torch."
        ],
        "why": "Смысл наоборот: ты жалеешь, что *не* взял. Нужно: had brought."
       }
      ],
      "other": "Схема: I wish I had brought a torch."
     }
    },
    {
     "src": "Please stop shouting! It annoys me.",
     "task": "Начни с *I wish you*.",
     "answers": [
      "I wish you would stop shouting.",
      "I wish you'd stop shouting.",
      "I wish you wouldn't shout."
     ],
     "why": "Хотим, чтобы человек изменил поведение, — *would* + V: I wish you would stop shouting.",
     "wrong": [
      {
       "a": [
        "I wish you will stop shouting."
       ],
       "why": "После wish *will* не ставят: would stop."
      },
      {
       "a": [
        "I wish you had stopped shouting."
       ],
       "why": "*had stopped* — о прошлом. А он кричит сейчас: would stop."
      }
     ],
     "other": "Схема: I wish you would stop shouting.",
     "retry": {
      "src": "My brother keeps leaving the door open. It annoys me.",
      "task": "Начни с *I wish my brother*.",
      "answers": [
       "I wish my brother would stop leaving the door open.",
       "I wish my brother wouldn't leave the door open.",
       "I wish my brother would not leave the door open.",
       "I wish my brother would close the door."
      ],
      "why": "Хотим, чтобы брат изменил поведение, — *would* + V: I wish my brother wouldn't leave the door open.",
      "wrong": [
       {
        "a": [
         "I wish my brother will stop leaving the door open.",
         "I wish my brother won't leave the door open."
        ],
        "why": "После wish *will* не ставят: would."
       },
       {
        "a": [
         "I wish my brother had stopped leaving the door open."
        ],
        "why": "*had stopped* — о прошлом. А брат так делает постоянно: would."
       }
      ],
      "other": "Схема: I wish my brother wouldn't leave the door open."
     }
    },
    {
     "src": "I regret that I didn't call the ambulance sooner.",
     "task": "Начни с *If only I*.",
     "answers": [
      "If only I had called the ambulance sooner!",
      "If only I'd called the ambulance sooner!"
     ],
     "why": "Сожаление о прошлом — If only + *had* + V3: had called.",
     "wrong": [
      {
       "a": [
        "If only I called the ambulance sooner!"
       ],
       "why": "*called* без had после If only — о сейчас. О прошлом — had called."
      },
      {
       "a": [
        "If only I would call the ambulance sooner!"
       ],
       "why": "*would* — о поведении других. О своём прошлом — had called."
      }
     ],
     "other": "Схема: If only I had called the ambulance sooner!",
     "retry": {
      "src": "I regret that we didn't check the weather forecast.",
      "task": "Начни с *If only we*.",
      "answers": [
       "If only we had checked the weather forecast!",
       "If only we'd checked the weather forecast!"
      ],
      "why": "Сожаление о прошлом — If only + *had* + V3: had checked.",
      "wrong": [
       {
        "a": [
         "If only we checked the weather forecast!"
        ],
        "why": "*checked* без had после If only — о сейчас. О прошлом — had checked."
       },
       {
        "a": [
         "If only we would check the weather forecast!"
        ],
        "why": "*would* — о поведении других. О своём прошлом — had checked."
       }
      ],
      "other": "Схема: If only we had checked the weather forecast!"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что сказать?",
   "say": "Соедини ситуацию с подходящей фразой.",
   "hint": "Случилось в прошлом — I wish / If only + *had* + V3. Кто-то всё время делает что-то раздражающее — I wish + кто + *would* + V.",
   "items": [
    {
     "pairs": [
      {
       "l": "We got lost in the forest.",
       "r": "I wish we had taken a map.",
       "why": "Заблудились — уже случилось: *had taken* a map."
      },
      {
       "l": "My friend is always late.",
       "r": "I wish she would come on time.",
       "why": "Подруга всё время опаздывает — *would come*."
      },
      {
       "l": "It's been raining for three days.",
       "r": "I wish it would stop raining.",
       "why": "Хотим, чтобы дождь перестал, — *would stop*."
      },
      {
       "l": "I hurt my ankle playing football.",
       "r": "If only I hadn't played that match!",
       "why": "Травма уже случилась — *hadn't played*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I burnt my hand on the cooker.",
        "r": "I wish I had been more careful.",
        "why": "Ожог уже случился — *had been* more careful."
       },
       {
        "l": "My neighbour's dog barks all night.",
        "r": "I wish the dog would stop barking.",
        "why": "Собака лает каждую ночь — *would stop*."
       },
       {
        "l": "I missed the last bus home.",
        "r": "If only I had left the party earlier!",
        "why": "Автобус уже ушёл — *had left* earlier."
       },
       {
        "l": "My sister never answers her phone.",
        "r": "I wish she would answer her phone.",
        "why": "Сестра никогда не отвечает — *would answer*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "После *had* — V3. После wish о чужом поведении — *would*, а не will.",
   "items": [
    {
     "s": "I wish I hadn't went to that party.",
     "bad": 4,
     "fix": [
      "gone"
     ],
     "why": "После *had* — 3-я форма: go — went — *gone*.",
     "wrong": [
      {
       "a": [
        "go"
       ],
       "why": "После had — 3-я форма: gone."
      }
     ],
     "pick": {
      "3": "*hadn't* — верно: сожаление о прошлом. Ошибка в глаголе."
     },
     "retry": {
      "s": "If only I hadn't ate that fish!",
      "bad": 4,
      "fix": [
       "eaten"
      ],
      "why": "После *had* — 3-я форма: eat — ate — *eaten*.",
      "wrong": [
       {
        "a": [
         "eat"
        ],
        "why": "После had — 3-я форма: eaten."
       }
      ],
      "pick": {
       "3": "*hadn't* — верно: сожаление о прошлом. Ошибка в глаголе."
      }
     }
    },
    {
     "s": "I wish you will stop making so much noise.",
     "bad": 3,
     "fix": [
      "would"
     ],
     "why": "Хотим, чтобы человек изменил поведение, — *would*: I wish you would stop.",
     "wrong": [
      {
       "a": [
        "had"
       ],
       "why": "*had stop* — неверно, да и речь не о прошлом: would."
      }
     ],
     "pick": {
      "4": "*stop* — верно: после would глагол без изменений. Ошибка раньше."
     },
     "retry": {
      "s": "I wish the neighbours will turn their music down.",
      "bad": 4,
      "fix": [
       "would"
      ],
      "why": "Хотим, чтобы соседи изменили поведение, — *would*: I wish the neighbours would turn…",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "*had turn* — неверно, да и речь не о прошлом: would."
       }
      ],
      "pick": {
       "5": "*turn* — верно: после would глагол без изменений. Ошибка раньше."
      }
     }
    },
    {
     "s": "I wish I had listen to my parents.",
     "bad": 4,
     "fix": [
      "listened"
     ],
     "why": "После *had* — 3-я форма: listened.",
     "wrong": [
      {
       "a": [
        "listening"
       ],
       "why": "После had — 3-я форма: listened."
      }
     ],
     "pick": {
      "3": "*had* — верно: сожаление о прошлом. Ошибка в глаголе."
     },
     "retry": {
      "s": "If only we had check the weather!",
      "bad": 4,
      "fix": [
       "checked"
      ],
      "why": "После *had* — 3-я форма: checked.",
      "wrong": [
       {
        "a": [
         "checking"
        ],
        "why": "После had — 3-я форма: checked."
       }
      ],
      "pick": {
       "3": "*had* — верно: сожаление о прошлом. Ошибка в глаголе."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Жаль, что так вышло",
   "hint": "Сожаление о прошлом — wish / If only + *had* + V3. would + V — это уже не о прошлом.",
   "items": [
    {
     "task": "Нажми на глаголы в 3-й форме (V3), которые стоят после I wish / If only + had.",
     "text": "Last weekend Tom went climbing without a guide. He fell and broke his arm. Now he wishes he had stayed at home. If only he had listened to his mum! He also wishes his little brother would stop laughing at him.",
     "ok": [
      19,
      26
     ],
     "notes": {
      "3": "*went* — просто рассказ о прошлом, не после wish.",
      "11": "*broke* — просто рассказ о прошлом, не после wish.",
      "37": "*would stop* — хотим, чтобы брат изменил поведение, а не сожаление о прошлом."
     },
     "why": "Сожаление о прошлом: *had stayed*, *had listened*.",
     "retry": {
      "task": "Нажми на глаголы в 3-й форме (V3), которые стоят после I wish / If only + had.",
      "text": "On Saturday Lucy went to the beach and forgot her sun cream. She got badly sunburnt. Now she wishes she had taken the cream. If only she had sat in the shade! And she wishes her friends would stop laughing at her red face.",
      "ok": [
       21,
       28
      ],
      "notes": {
       "3": "*went* — просто рассказ о прошлом, не после wish.",
       "8": "*forgot* — просто рассказ о прошлом, не после wish.",
       "38": "*would stop* — хотим, чтобы друзья изменили поведение, а не сожаление о прошлом."
      },
      "why": "Сожаление о прошлом: *had taken*, *had sat*."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "О прошлом — had + V3 (не Past Simple и не would). О чужом поведении — would (не will). С I would после wish не ставят.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I wish I had taken an umbrella.",
       "ok": true,
       "why": "Всё верно: сожаление о прошлом — had taken.",
       "brief": "had + V3."
      },
      {
       "s": "If only I didn't fall off my bike yesterday!",
       "ok": false,
       "why": "О прошлом — *had* + V3: If only I *hadn't fallen*.",
       "brief": "Нужно: hadn't fallen."
      },
      {
       "s": "I wish you would stop texting during dinner.",
       "ok": true,
       "why": "Всё верно: хотим, чтобы человек изменил поведение, — would stop.",
       "brief": "would + V."
      },
      {
       "s": "I wish I would be at the beach now.",
       "ok": false,
       "why": "С I would после wish не ставят. О сейчас — *I wish I were* at the beach.",
       "brief": "Нужно: I wish I were."
      },
      {
       "s": "If only we had listened to the guide!",
       "ok": true,
       "why": "Всё верно: If only + had listened.",
       "brief": "If only + had + V3."
      }
     ],
     "why": "Прошлое — had + V3; чужое поведение — would + V.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "I wish I hadn't eaten that fish.",
        "ok": true,
        "why": "Всё верно: сожаление о прошлом — hadn't eaten.",
        "brief": "hadn't + V3."
       },
       {
        "s": "I wish I didn't lose my keys last week.",
        "ok": false,
        "why": "О прошлом — *had* + V3: I wish I *hadn't lost*.",
        "brief": "Нужно: hadn't lost."
       },
       {
        "s": "I wish the neighbours would turn their music down.",
        "ok": true,
        "why": "Всё верно: хотим, чтобы соседи изменили поведение, — would turn.",
        "brief": "would + V."
       },
       {
        "s": "I wish you will call me more often.",
        "ok": false,
        "why": "После wish — *would*, а не will: I wish you would call.",
        "brief": "Нужно: would call."
       },
       {
        "s": "If only I had checked the map!",
        "ok": true,
        "why": "Всё верно: If only + had checked.",
        "brief": "If only + had + V3."
       }
      ],
      "why": "Прошлое — had + V3; чужое поведение — would + V."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "I wish / If only + кто + had + V3 — о прошлом. I wish + кто + would + V — о чужом поведении. Одно слово лишнее.",
   "items": [
    {
     "ru": "Жаль, что я тебя не послушал.",
     "words": [
      "I",
      "wish",
      "I",
      "had",
      "listened",
      "to",
      "you"
     ],
     "extra": [
      "would"
     ],
     "answer": "I wish I had listened to you.",
     "why": "Сожаление о прошлом: *had listened*.",
     "extraWhy": {
      "would": "О своём прошлом *would* не нужен: had listened."
     },
     "wrong": [
      {
       "a": "I had wish I listened to you.",
       "why": "Сначала *I wish*, потом I had listened."
      }
     ],
     "other": "Начни с I wish I had…",
     "retry": {
      "ru": "Если бы только мы взяли с собой воду!",
      "words": [
       "If",
       "only",
       "we",
       "had",
       "taken",
       "some",
       "water"
      ],
      "extra": [
       "took"
      ],
      "answer": "If only we had taken some water!",
      "why": "Сожаление о прошлом: *had taken*.",
      "extraWhy": {
       "took": "После had — 3-я форма: taken."
      },
      "wrong": [
       {
        "a": "If we only had taken some water!",
        "why": "Вместе: *If only*."
       }
      ],
      "other": "Начни с If only we had…"
     }
    },
    {
     "ru": "Хоть бы ты перестал жаловаться!",
     "words": [
      "I",
      "wish",
      "you",
      "would",
      "stop",
      "complaining"
     ],
     "extra": [
      "will"
     ],
     "answer": "I wish you would stop complaining!",
     "why": "Хотим, чтобы человек изменил поведение, — *would stop*.",
     "extraWhy": {
      "will": "После wish *will* не ставят: would."
     },
     "wrong": [
      {
       "a": "I would wish you stop complaining!",
       "why": "Порядок: I wish *you would* stop."
      }
     ],
     "other": "Начни с I wish you would…",
     "retry": {
      "ru": "Хоть бы дождь перестал!",
      "words": [
       "I",
       "wish",
       "it",
       "would",
       "stop",
       "raining"
      ],
      "extra": [
       "will"
      ],
      "answer": "I wish it would stop raining!",
      "why": "Хотим, чтобы дождь перестал, — *would stop*.",
      "extraWhy": {
       "will": "После wish *will* не ставят: would."
      },
      "wrong": [
       {
        "a": "I would wish it stop raining!",
        "why": "Порядок: I wish *it would* stop."
       }
      ],
      "other": "Начни с I wish it would…"
     }
    }
   ]
  }
 ]
};
