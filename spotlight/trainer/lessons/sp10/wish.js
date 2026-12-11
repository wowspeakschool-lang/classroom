/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-wish",
 "grade": 10,
 "group": "10+",
 "module": "Module 6 · Food & Health",
 "topic": "Wishes (I wish / If only)",
 "title": "I wish / If only: I wish I were taller, I wish I had listened",
 "memo": {
  "rule": "*I wish / If only* = «жаль, что…», «вот бы…». После них глагол делает *шаг назад* во времени, а смысл — *наоборот*: I wish I {b:had} a dog = жаль, что у меня *нет* собаки.",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "О сейчас:\nтак есть, привычка",
     "{b:V2}\n(Past Simple)",
     "I wish I {b:ate} less junk food.\nЖаль, что я ем столько вредной еды."
    ],
    [
     "О сейчас:\nидёт в эту минуту",
     "{b:were} + V{o:‑ing}\n(Past Continuous)",
     "I wish it {b:weren't} rain{o:ing}.\nЖаль, что идёт дождь."
    ],
    [
     "О прошлом:\nсожаление",
     "{p:had} + V3\n(Past Perfect)",
     "I wish I {p:had slept} more.\nЖаль, что я мало спал."
    ]
   ]
  },
  "tables": [
   {
    "title": "Факт → желание: наоборот и на шаг назад",
    "head": [
     "Факт",
     "Желание"
    ],
    "rows": [
     [
      "I {r:am} tired.\nЯ устал.",
      "I wish I {g:weren't} tired.\nЖаль, что я устал."
     ],
     [
      "He {r:isn't} fit.\nОн не в форме.",
      "He wishes he {g:were} fitter.\nОн хотел бы быть в лучшей форме."
     ],
     [
      "We {r:don't have} a car.\nУ нас нет машины.",
      "If only we {g:had} a car!\nВот бы у нас была машина!"
     ],
     [
      "I {r:ate} too much.\nЯ переел.",
      "I wish I {g:hadn't eaten} so much.\nЖаль, что я столько съел."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I wish I have more free time.",
    "good": "I wish I had more free time.",
    "why": "О сейчас — шаг назад: have → *had*."
   },
   {
    "bad": "I wish I didn't eat that burger yesterday.",
    "good": "I wish I hadn't eaten that burger yesterday.",
    "why": "О прошлом (yesterday) — *had* + V3."
   },
   {
    "bad": "She wishes she is healthier.",
    "good": "She wishes she were healthier.",
    "why": "be → *were*, и для she тоже."
   }
  ],
  "remember": "Жалеем о *сейчас* → {b:Past Simple / Past Continuous}. Жалеем о *прошлом* → {p:had + V3}. *If only* — то же, что I wish, только эмоциональнее.",
  "note": "were — для всех: I / he / she / it were. В разговоре можно услышать и was (I wish I was taller), но were — правильнее.",
  "examples": [
   {
    "en": "I wish I were better at sport.",
    "ru": "Жаль, что я не очень хорош в спорте."
   },
   {
    "en": "If only it weren't raining!",
    "ru": "Если бы только не шёл дождь!"
   },
   {
    "en": "I wish I hadn't eaten so much cake.",
    "ru": "Жаль, что я съел так много торта."
   },
   {
    "en": "She wishes she lived closer to her school.",
    "ru": "Ей жаль, что она живёт далеко от школы."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Сейчас или в прошлом?",
   "say": "Выбери форму после I wish / If only.",
   "hint": "Жалеем о том, что есть *сейчас*, — Past Simple. Жалеем о том, что *уже случилось*, — *had* + V3.",
   "items": [
    {
     "q": "I eat too much junk food. I wish I ___ more vegetables.",
     "opts": [
      {
       "t": "ate",
       "ok": true,
       "why": "Жалеем о привычке *сейчас* — шаг назад: eat → *ate*."
      },
      {
       "t": "eat",
       "why": "*eat* — настоящее время. После I wish о сейчас — шаг назад: *ate*."
      },
      {
       "t": "had eaten",
       "why": "*had eaten* — сожаление о прошлом. А здесь привычка сейчас: *ate*."
      }
     ],
     "retry": {
      "q": "My brother drinks too much cola. I wish he ___ more water.",
      "opts": [
       {
        "t": "drank",
        "ok": true,
        "why": "Жалеем о привычке *сейчас* — шаг назад: drink → *drank*."
       },
       {
        "t": "drinks",
        "why": "*drinks* — настоящее время. После I wish о сейчас — шаг назад: *drank*."
       },
       {
        "t": "had drunk",
        "why": "*had drunk* — сожаление о прошлом. А здесь привычка сейчас: *drank*."
       }
      ]
     }
    },
    {
     "q": "I ate a huge pizza last night and felt sick. I wish I ___ so much.",
     "opts": [
      {
       "t": "hadn't eaten",
       "ok": true,
       "why": "Пиццу съели вчера — сожаление о прошлом: *hadn't eaten*."
      },
      {
       "t": "didn't eat",
       "why": "*didn't eat* — так жалеют о том, что есть сейчас. Ужин был вчера: *hadn't eaten*."
      },
      {
       "t": "don't eat",
       "why": "*don't eat* — настоящее время, после wish так не бывает. О прошлом: *hadn't eaten*."
      }
     ],
     "retry": {
      "q": "I didn't revise for yesterday's test, and I failed it. If only I ___ harder!",
      "opts": [
       {
        "t": "had studied",
        "ok": true,
        "why": "Тест был вчера — сожаление о прошлом: *had studied*."
       },
       {
        "t": "studied",
        "why": "*studied* — так жалеют о том, что есть сейчас. Тест был вчера: *had studied*."
       },
       {
        "t": "study",
        "why": "*study* — настоящее время, после If only так не бывает. О прошлом: *had studied*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Сейчас или прошлое?",
   "say": "Какая форма нужна в пропуске? Разложи по столбикам.",
   "hint": "Ищи подсказки: *now, right now*, привычки — это сейчас. *yesterday, last night, at the party* — это прошлое.",
   "items": [
    {
     "cols": [
      "О сейчас: had, knew, weren't raining",
      "О прошлом: had + V3"
     ],
     "why": "О сейчас — Past Simple или Past Continuous. О том, что уже случилось, — Past Perfect: had + V3.",
     "cards": [
      {
       "t": "I wish I … (have) more free time.",
       "c": 0,
       "why": "Свободного времени мало *сейчас*: *had*."
      },
      {
       "t": "I wish I … (not / eat) that ice cream yesterday.",
       "c": 1,
       "why": "Мороженое съел *вчера*: *hadn't eaten*."
      },
      {
       "t": "If only it … (not / rain) right now!",
       "c": 0,
       "why": "Дождь идёт *прямо сейчас*: *weren't raining*."
      },
      {
       "t": "I wish I … (go) to bed earlier last night.",
       "c": 1,
       "why": "Спать лёг поздно *вчера*: *had gone*."
      },
      {
       "t": "She wishes she … (know) how to cook.",
       "c": 0,
       "why": "Не умеет готовить *сейчас*: *knew*."
      },
      {
       "t": "If only we … (take) the doctor's advice last month!",
       "c": 1,
       "why": "Совет был *в прошлом месяце*: *had taken*."
      }
     ],
     "retry": {
      "cols": [
       "О сейчас: had, knew, weren't raining",
       "О прошлом: had + V3"
      ],
      "why": "О сейчас — Past Simple или Past Continuous. О том, что уже случилось, — Past Perfect: had + V3.",
      "cards": [
       {
        "t": "I wish I … (live) closer to the sports centre.",
        "c": 0,
        "why": "Живу далеко *сейчас*: *lived*."
       },
       {
        "t": "I wish I … (not / drink) so much cola at the party.",
        "c": 1,
        "why": "Колу пил *на вечеринке*, она уже прошла: *hadn't drunk*."
       },
       {
        "t": "If only my sister … (not / sing) so loudly right now!",
        "c": 0,
        "why": "Сестра поёт *прямо сейчас*: *weren't singing*."
       },
       {
        "t": "He wishes he … (listen) to his coach before the match.",
        "c": 1,
        "why": "Матч уже был: *had listened*."
       },
       {
        "t": "I wish I … (be) fitter.",
        "c": 0,
        "why": "Не в форме *сейчас*: *were*."
       },
       {
        "t": "If only I … (not / forget) my lunch this morning!",
        "c": 1,
        "why": "Забыл *сегодня утром* — это уже прошло: *hadn't forgotten*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в нужной форме. Сокращения (weren't, hadn't) тоже засчитаем.",
   "hint": "О сейчас: be → *were*, have → *had*; идёт в эту минуту — *were* + V-ing. О прошлом — *had* + V3.",
   "items": [
    {
     "q": "I'm so stressed about my exams. I wish I ___ (be) calmer.",
     "answers": [
      "were",
      "was"
     ],
     "why": "Жалеем о том, что есть сейчас: be → *were* (в разговоре можно и was).",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "*am* — настоящее время. После I wish о сейчас — шаг назад: *were*."
      },
      {
       "a": [
        "had been"
       ],
       "why": "*had been* — о прошлом. А волнуешься ты сейчас: *were*."
      },
      {
       "a": [
        "would be"
       ],
       "why": "*I wish I would…* не говорят. О себе сейчас: *were*."
      }
     ],
     "other": "Нужна прошедшая форма be: were.",
     "retry": {
      "q": "Tom always worries about his weight. He wishes he ___ (not / be) so worried.",
      "answers": [
       "weren't",
       "were not",
       "wasn't",
       "was not"
      ],
      "why": "Жалеем о том, что есть сейчас: isn't → *weren't* (в разговоре можно и wasn't).",
      "wrong": [
       {
        "a": [
         "isn't",
         "is not"
        ],
        "why": "*isn't* — настоящее время. После wishes о сейчас — шаг назад: *weren't*."
       },
       {
        "a": [
         "hadn't been",
         "had not been"
        ],
        "why": "*hadn't been* — о прошлом. А волнуется он сейчас: *weren't*."
       }
      ],
      "other": "Нужна прошедшая форма be с not: weren't."
     }
    },
    {
     "q": "It's pouring outside, and we want to go for a run. If only it ___ (not / rain) right now!",
     "answers": [
      "weren't raining",
      "were not raining",
      "wasn't raining",
      "was not raining"
     ],
     "why": "Дождь идёт прямо сейчас — Past Continuous: *weren't raining*.",
     "wrong": [
      {
       "a": [
        "isn't raining",
        "is not raining"
       ],
       "why": "*isn't raining* — настоящее время. После If only — шаг назад: *weren't raining*."
      },
      {
       "a": [
        "didn't rain",
        "did not rain"
       ],
       "why": "Дождь идёт *в эту минуту* — нужен Past Continuous: *weren't raining*."
      },
      {
       "a": [
        "hadn't rained",
        "had not rained"
       ],
       "why": "*hadn't rained* — о прошлом. А дождь идёт сейчас: *weren't raining*."
      }
     ],
     "other": "Идёт прямо сейчас: weren't + V-ing.",
     "retry": {
      "q": "I'm trying to sleep, but my neighbours are having a party. I wish they ___ (not / shout) right now!",
      "answers": [
       "weren't shouting",
       "were not shouting"
      ],
      "why": "Кричат прямо сейчас — Past Continuous: *weren't shouting*.",
      "wrong": [
       {
        "a": [
         "aren't shouting",
         "are not shouting"
        ],
        "why": "*aren't shouting* — настоящее время. После I wish — шаг назад: *weren't shouting*."
       },
       {
        "a": [
         "didn't shout",
         "did not shout"
        ],
        "why": "Кричат *в эту минуту* — нужен Past Continuous: *weren't shouting*."
       },
       {
        "a": [
         "hadn't shouted",
         "had not shouted"
        ],
        "why": "*hadn't shouted* — о прошлом. А кричат сейчас: *weren't shouting*."
       }
      ],
      "other": "Идёт прямо сейчас: weren't + V-ing."
     }
    },
    {
     "q": "I didn't wear a hat in the sun yesterday, and now I've got a headache. I wish I ___ (wear) one.",
     "answers": [
      "had worn"
     ],
     "why": "Шляпу не надел вчера — сожаление о прошлом: *had worn* (wear — wore — worn).",
     "wrong": [
      {
       "a": [
        "wore"
       ],
       "why": "*wore* — так жалеют о том, что есть сейчас. Это было вчера: *had worn*."
      },
      {
       "a": [
        "had wore",
        "had weared",
        "had wear"
       ],
       "why": "После had — третья форма: wear — wore — *worn*."
      }
     ],
     "other": "О прошлом: had + V3.",
     "retry": {
      "q": "Kate skipped breakfast this morning, and now she feels weak. She wishes she ___ (have) breakfast.",
      "answers": [
       "had had"
      ],
      "why": "Завтрак пропустила утром — сожаление о прошлом: *had had* (have — had — had).",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "Одно *had* — так жалеют о том, что есть сейчас. Утро уже прошло: *had had*."
       },
       {
        "a": [
         "has had",
         "have had"
        ],
        "why": "После wishes — шаг назад: не has had, а *had had*."
       }
      ],
      "other": "О прошлом: had + V3 (have — had — had)."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Жаль, что…",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "Жалеем о *сейчас* — Past Simple. Жалеем о *вчера, прошлой ночи* — *had* + V3.",
   "items": [
    {
     "names": [
      "Emma",
      "Jack"
     ],
     "scene": "Эмма и Джек встретились в школьной столовой.",
     "lines": [
      {
       "who": 0,
       "t": "You look really tired, Jack."
      },
      {
       "who": 1,
       "t": "I am. I played video games till two in the morning. I wish I ___ to bed earlier.",
       "opts": [
        {
         "t": "had gone",
         "ok": true,
         "why": "Это было ночью — сожаление о прошлом: *had gone*."
        },
        {
         "t": "went",
         "why": "*went* — так жалеют о том, что есть сейчас. Ночь уже прошла: *had gone*."
        },
        {
         "t": "go",
         "why": "*go* — настоящее время, после wish так не бывает. О прошлом: *had gone*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And you're eating crisps for lunch again!"
      },
      {
       "who": 1,
       "t": "I know. I wish I ___ healthy food, but I just love crisps!",
       "opts": [
        {
         "t": "liked",
         "ok": true,
         "why": "Не любит полезную еду *сейчас* — шаг назад: *liked*."
        },
        {
         "t": "had liked",
         "why": "*had liked* — о прошлом. А Джек говорит о том, что сейчас: *liked*."
        },
        {
         "t": "like",
         "why": "*like* — настоящее время. После I wish — шаг назад: *liked*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Come to the gym with me after school."
      },
      {
       "who": 1,
       "t": "I can't. I've got a test tomorrow. If only I ___ more free time!",
       "opts": [
        {
         "t": "had",
         "ok": true,
         "why": "Мало времени *сейчас* — шаг назад: have → *had*."
        },
        {
         "t": "have",
         "why": "*have* — настоящее время. После If only — шаг назад: *had*."
        },
        {
         "t": "had had",
         "why": "*had had* — о прошлом. А времени мало сейчас: *had*."
        }
       ]
      }
     ],
     "why": "Джек жалеет и о прошлом (вчера лёг поздно — had gone), и о том, что сейчас (liked, had).",
     "retry": {
      "names": [
       "Lily",
       "Sam"
      ],
      "scene": "У Лили болит зуб. Сэм пришёл её проведать.",
      "lines": [
       {
        "who": 1,
        "t": "What's wrong, Lily?"
       },
       {
        "who": 0,
        "t": "I've got a terrible toothache. I wish I ___ all those sweets at the party yesterday.",
        "opts": [
         {
          "t": "hadn't eaten",
          "ok": true,
          "why": "Вечеринка была вчера — сожаление о прошлом: *hadn't eaten*."
         },
         {
          "t": "didn't eat",
          "why": "*didn't eat* — так жалеют о том, что есть сейчас. Это было вчера: *hadn't eaten*."
         },
         {
          "t": "don't eat",
          "why": "*don't eat* — настоящее время, после wish так не бывает: *hadn't eaten*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Have you been to the dentist?"
       },
       {
        "who": 0,
        "t": "Not yet. I'm scared of dentists. I wish I ___ so scared.",
        "opts": [
         {
          "t": "weren't",
          "ok": true,
          "why": "Боится *сейчас* — шаг назад: am → *weren't*."
         },
         {
          "t": "am not",
          "why": "*am not* — настоящее время. После I wish — шаг назад: *weren't*."
         },
         {
          "t": "hadn't been",
          "why": "*hadn't been* — о прошлом. А боится она сейчас: *weren't*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Your mum told you not to eat too many sweets, didn't she?"
       },
       {
        "who": 0,
        "t": "Yes, she did. If only I ___ to her!",
        "opts": [
         {
          "t": "had listened",
          "ok": true,
          "why": "Мама предупреждала до вечеринки — сожаление о прошлом: *had listened*."
         },
         {
          "t": "listened",
          "why": "*listened* — так жалеют о том, что есть сейчас. Это было до вечеринки: *had listened*."
         },
         {
          "t": "listen",
          "why": "*listen* — настоящее время, после If only так не бывает: *had listened*."
         }
        ]
       }
      ],
      "why": "Лили жалеет и о прошлом (hadn't eaten, had listened), и о том, что сейчас (weren't scared)."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "О чём жалеют?",
   "hint": "Сожаление о прошлом — это *had* + V3 после wish / If only. Глагол без had после wish — желание о сейчас.",
   "items": [
    {
     "task": "Нажми на глаголы в третьей форме (V3), которыми герой жалеет о прошлом.",
     "text": "Ben feels awful today. He wishes he felt better. Yesterday he ate a big burger and drank three milkshakes. Now he wishes he had eaten a salad. If only he hadn't drunk all those milkshakes!",
     "ok": [
      24,
      31
     ],
     "notes": {
      "7": "*felt* — после wishes, но это желание о *сейчас* (Past Simple). Сожаление о прошлом — had + V3.",
      "11": "*ate* — просто факт: что Бен съел вчера. Это Past Simple, не после wish.",
      "16": "*drank* — просто факт: что Бен выпил вчера. Это Past Simple, не после wish.",
      "24": "had *eaten* — сожаление о прошлом: Past Perfect.",
      "31": "hadn't *drunk* — сожаление о прошлом: Past Perfect."
     },
     "why": "О прошлом жалеют так: wish / If only + *had* + V3 (had eaten, hadn't drunk). wishes he felt — желание о сейчас.",
     "retry": {
      "task": "Нажми на глаголы в третьей форме (V3), которыми героиня жалеет о прошлом.",
      "text": "Anna is at home with a cold. She wishes she were at school with her friends. Last weekend she went swimming in a cold lake. Now she wishes she had stayed at home. If only she had listened to her mum!",
      "ok": [
       30,
       37
      ],
      "notes": {
       "10": "*were* — после wishes, но это желание о *сейчас*: be → were. Сожаление о прошлом — had + V3.",
       "19": "*went* — просто факт: что Анна сделала. Это Past Simple, не после wish.",
       "30": "had *stayed* — сожаление о прошлом: Past Perfect.",
       "37": "had *listened* — сожаление о прошлом: Past Perfect."
      },
      "why": "О прошлом жалеют так: wish / If only + *had* + V3 (had stayed, had listened). wishes she were — желание о сейчас."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи желание",
   "say": "Перепиши факт как желание. Сокращения (hadn't) тоже засчитаем.",
   "hint": "Факт наоборот и на шаг назад: I'm not → I wish I *were*; I didn't → I wish I *had* + V3; I did → I wish I *hadn't* + V3.",
   "items": [
    {
     "src": "I'm not good at cooking.",
     "task": "Начни с *I wish I*.",
     "answers": [
      "I wish I were good at cooking.",
      "I wish I was good at cooking."
     ],
     "why": "Факт наоборот и на шаг назад: I'm not → I wish I *were*.",
     "wrong": [
      {
       "a": [
        "I wish I am good at cooking."
       ],
       "why": "*am* — настоящее время. После I wish — шаг назад: *were*."
      },
      {
       "a": [
        "I wish I had been good at cooking."
       ],
       "why": "*had been* — о прошлом. А готовить не умеешь сейчас: *were*."
      },
      {
       "a": [
        "I wish I weren't good at cooking.",
        "I wish I wasn't good at cooking."
       ],
       "why": "Смысл наоборот: ты *не* умеешь готовить, значит, желание — I wish I *were* good."
      }
     ],
     "other": "Схема: I wish I were good at cooking.",
     "retry": {
      "src": "My sister doesn't like vegetables.",
      "task": "Начни с *I wish my sister*.",
      "answers": [
       "I wish my sister liked vegetables."
      ],
      "why": "Факт наоборот и на шаг назад: doesn't like → I wish my sister *liked*.",
      "wrong": [
       {
        "a": [
         "I wish my sister likes vegetables."
        ],
        "why": "*likes* — настоящее время. После I wish — шаг назад: *liked*."
       },
       {
        "a": [
         "I wish my sister didn't like vegetables."
        ],
        "why": "Смысл наоборот: сестра *не* любит овощи, значит, желание — *liked*."
       },
       {
        "a": [
         "I wish my sister had liked vegetables."
        ],
        "why": "*had liked* — о прошлом. А не любит она сейчас: *liked*."
       }
      ],
      "other": "Схема: I wish my sister liked …"
     }
    },
    {
     "src": "I didn't go to the doctor's when I felt ill.",
     "task": "Начни с *If only I* и закончи словами *to the doctor's*.",
     "answers": [
      "If only I had gone to the doctor's.",
      "If only I'd gone to the doctor's."
     ],
     "why": "Не пошёл (в прошлом) → If only I *had gone*.",
     "wrong": [
      {
       "a": [
        "If only I went to the doctor's."
       ],
       "why": "*went* — так жалеют о том, что есть сейчас. Это было в прошлом: *had gone*."
      },
      {
       "a": [
        "If only I had went to the doctor's.",
        "If only I'd went to the doctor's."
       ],
       "why": "После had — третья форма: go — went — *gone*."
      },
      {
       "a": [
        "If only I hadn't gone to the doctor's."
       ],
       "why": "Смысл наоборот: ты *не* пошёл, значит, желание — *had gone*."
      }
     ],
     "other": "Схема: If only I had + V3 …",
     "retry": {
      "src": "I spent all my pocket money on sweets.",
      "task": "Начни с *I wish I* и закончи словами *on sweets*.",
      "answers": [
       "I wish I hadn't spent all my pocket money on sweets.",
       "I wish I had not spent all my pocket money on sweets."
      ],
      "why": "Потратил (в прошлом) → I wish I *hadn't spent*.",
      "wrong": [
       {
        "a": [
         "I wish I didn't spend all my pocket money on sweets."
        ],
        "why": "*didn't spend* — так жалеют о том, что есть сейчас. Деньги уже потрачены: *hadn't spent*."
       },
       {
        "a": [
         "I wish I hadn't spend all my pocket money on sweets.",
         "I wish I had not spend all my pocket money on sweets."
        ],
        "why": "После had — третья форма: spend — spent — *spent*."
       },
       {
        "a": [
         "I wish I had spent all my pocket money on sweets."
        ],
        "why": "Смысл наоборот: ты *потратил* деньги, значит, жалеешь — *hadn't spent*."
       }
      ],
      "other": "Схема: I wish I hadn't + V3 …"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Факт и желание",
   "say": "Соедини факт с подходящим желанием.",
   "hint": "Смотри на время факта: привычка или то, что идёт сейчас, — Past Simple / Continuous; то, что уже случилось, — *had* + V3.",
   "items": [
    {
     "pairs": [
      {
       "l": "I eat too many sweets.",
       "r": "I wish I didn't eat so many sweets.",
       "why": "Привычка *сейчас* → didn't eat."
      },
      {
       "l": "I ate too many sweets at the party.",
       "r": "I wish I hadn't eaten so many sweets.",
       "why": "Вечеринка уже прошла → hadn't eaten."
      },
      {
       "l": "It's raining, so we can't go for a run.",
       "r": "If only it weren't raining!",
       "why": "Дождь идёт *сейчас* → weren't raining."
      },
      {
       "l": "I don't know any healthy recipes.",
       "r": "If only I knew some healthy recipes!",
       "why": "Не знаю *сейчас* → knew."
      },
      {
       "l": "I missed my PE lesson yesterday.",
       "r": "I wish I hadn't missed it.",
       "why": "Это было *вчера* → hadn't missed."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I'm not very fit.",
        "r": "I wish I were fitter.",
        "why": "Не в форме *сейчас* → were."
       },
       {
        "l": "I lost the race because I didn't train.",
        "r": "I wish I had trained harder.",
        "why": "Гонка уже прошла → had trained."
       },
       {
        "l": "My brother is playing loud music right now.",
        "r": "I wish he weren't playing it now.",
        "why": "Играет *в эту минуту* → weren't playing."
       },
       {
        "l": "My brother plays loud music every evening.",
        "r": "I wish he didn't play it every evening.",
        "why": "Привычка *каждый вечер* → didn't play."
       },
       {
        "l": "I forgot my water bottle this morning.",
        "r": "If only I had brought it!",
        "why": "Это было *утром* → had brought."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неё и впиши правильное слово.",
   "hint": "О сейчас: have → *had*, know → *knew*, be → *were*. О прошлом: had + *V3* (eaten, gone).",
   "items": [
    {
     "s": "I wish I have a healthier diet.",
     "bad": 3,
     "fix": [
      "had"
     ],
     "why": "Жалеем о том, что есть сейчас, — шаг назад: have → *had*.",
     "wrong": [
      {
       "a": [
        "had had"
       ],
       "why": "*had had* — о прошлом. А питание плохое сейчас: *had*."
      }
     ],
     "pick": {
      "1": "*wish* стоит верно. Ошибка в глаголе после I."
     },
     "retry": {
      "s": "I wish I know how to make a healthy smoothie.",
      "bad": 3,
      "fix": [
       "knew"
      ],
      "why": "Не умею *сейчас* — шаг назад: know → *knew*.",
      "wrong": [
       {
        "a": [
         "had known"
        ],
        "why": "*had known* — о прошлом. А не умеешь ты сейчас: *knew*."
       }
      ],
      "pick": {
       "1": "*wish* стоит верно. Ошибка в глаголе после I."
      }
     }
    },
    {
     "s": "If only I hadn't ate that fish yesterday!",
     "bad": 4,
     "fix": [
      "eaten"
     ],
     "why": "После *hadn't* — третья форма: eat — ate — *eaten*.",
     "wrong": [
      {
       "a": [
        "eat",
        "eated"
       ],
       "why": "После had — третья форма: eat — ate — *eaten*."
      }
     ],
     "pick": {
      "3": "*hadn't* стоит верно: рыбу съели вчера — сожаление о прошлом. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "I wish I had went to bed earlier last night.",
      "bad": 4,
      "fix": [
       "gone"
      ],
      "why": "После *had* — третья форма: go — went — *gone*.",
      "wrong": [
       {
        "a": [
         "go",
         "goed"
        ],
        "why": "После had — третья форма: go — went — *gone*."
       }
      ],
      "pick": {
       "3": "*had* стоит верно: это было прошлой ночью — сожаление о прошлом. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "She wishes she is taller.",
     "bad": 3,
     "fix": [
      "were",
      "was"
     ],
     "why": "be → *were*, и для she тоже (в разговоре можно was).",
     "wrong": [
      {
       "a": [
        "be",
        "had been"
       ],
       "why": "Рост — то, что есть сейчас: be → *were*."
      }
     ],
     "pick": {
      "1": "*wishes* стоит верно: she wishes. Ошибка в глаголе после she."
     },
     "retry": {
      "s": "He wishes he isn't so stressed about his exams.",
      "bad": 3,
      "fix": [
       "weren't",
       "wasn't",
       "were not",
       "was not"
      ],
      "why": "Волнуется сейчас: isn't → *weren't* (в разговоре можно wasn't).",
      "wrong": [
       {
        "a": [
         "hadn't been",
         "had not been"
        ],
        "why": "*hadn't been* — о прошлом. А волнуется он сейчас: *weren't*."
       }
      ],
      "pick": {
       "1": "*wishes* стоит верно: he wishes. Ошибка в глаголе после he."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Как на самом деле?",
   "say": "Прочитай, что говорит герой, и реши: верно или нет?",
   "hint": "После wish смысл *наоборот*: I wish I didn't have = у меня *есть*. I wish I hadn't done = я это *сделал*.",
   "items": [
    {
     "q": "*Sophie:* «I wish I didn't have so much homework. And I wish I hadn't stayed up so late last night.» Верно ли это?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Sophie has a lot of homework.",
       "ok": true,
       "why": "I wish I *didn't have* — «жаль, что у меня есть». Значит, домашки *много*.",
       "brief": "«Жаль, что есть» — значит, есть."
      },
      {
       "s": "Sophie went to bed early last night.",
       "ok": false,
       "why": "I wish I *hadn't stayed up* so late — «жаль, что я так поздно легла». Значит, легла она *поздно*.",
       "brief": "Жалеет, что легла поздно."
      },
      {
       "s": "Sophie is happy about her homework.",
       "ok": false,
       "why": "I wish — это «жаль». Софи недовольна, что домашки много.",
       "brief": "Она недовольна."
      },
      {
       "s": "Sophie regrets something she did last night.",
       "ok": true,
       "why": "*hadn't stayed up* — had + V3: сожаление о прошлом, о прошлой ночи.",
       "brief": "had + V3 — сожаление о прошлом."
      }
     ],
     "why": "После wish смысл наоборот: didn't have → домашки много; hadn't stayed up → легла поздно.",
     "retry": {
      "q": "*Dan:* «If only I were taller! And I wish I had joined the basketball team last year.» Верно ли это?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Dan is tall.",
        "ok": false,
        "why": "If only I *were* taller — «вот бы я был выше». Значит, сейчас он *невысокий*.",
        "brief": "Он невысокий."
       },
       {
        "s": "Dan joined the basketball team last year.",
        "ok": false,
        "why": "I wish I *had joined* — «жаль, что я не записался». Значит, *не записался*.",
        "brief": "«Жаль, что не записался» — значит, не записался."
       },
       {
        "s": "Dan regrets something from last year.",
        "ok": true,
        "why": "*had joined* — had + V3: сожаление о прошлом, о прошлом годе.",
        "brief": "had + V3 — сожаление о прошлом."
       },
       {
        "s": "Dan wants to be taller.",
        "ok": true,
        "why": "If only I were taller — он мечтает быть выше.",
        "brief": "Да, мечтает быть выше."
       }
      ],
      "why": "После wish / If only смысл наоборот: were taller → он невысокий; had joined → не записался."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "О прошлом: I wish / If only + кто + *had (not)* + V3.",
   "items": [
    {
     "ru": "Если бы только я не съел вчера столько фастфуда!",
     "words": [
      "If",
      "only",
      "I",
      "hadn't",
      "eaten",
      "so",
      "much",
      "fast",
      "food",
      "yesterday"
     ],
     "extra": [
      "ate"
     ],
     "answer": "If only I hadn't eaten so much fast food yesterday!",
     "why": "Это было вчера — сожаление о прошлом: *hadn't eaten*.",
     "extraWhy": {
      "ate": "*ate* — вторая форма. После hadn't нужна третья: eat — ate — *eaten*."
     },
     "other": "Начни с If only I, потом hadn't + V3.",
     "retry": {
      "ru": "Жаль, что я не взял с собой зонтик.",
      "words": [
       "I",
       "wish",
       "I",
       "had",
       "brought",
       "an",
       "umbrella"
      ],
      "extra": [
       "bring"
      ],
      "answer": "I wish I had brought an umbrella.",
      "why": "Сожаление о прошлом: *had brought*.",
      "extraWhy": {
       "bring": "*bring* — первая форма. После had нужна третья: bring — brought — *brought*."
      },
      "other": "Начни с I wish I, потом had + V3."
     }
    }
   ]
  }
 ]
};
