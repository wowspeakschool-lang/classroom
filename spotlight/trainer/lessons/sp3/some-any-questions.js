/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-some-any-questions",
 "grade": 3,
 "group": "7-9",
 "module": "Module 3 · All the things I like!",
 "topic": "a/an/some/any",
 "title": "Are there any…? Can I have some…?",
 "video": "7+/Some, any+Can I have some food.mp4",
 "memo": {
  "rule": "Спрашиваем, *есть ли* что-то, — {p:any}. Просим *дать* — {g:some}.",
  "table": {
   "head": [
    "{p:Есть ли?}",
    "{g:Можно мне?}"
   ],
   "rows": [
    [
     "{b:Is} there {p:any} milk?\nЕсть молоко?",
     "Can I have {g:some} milk, please?\nМожно мне молока, пожалуйста?"
    ],
    [
     "{o:Are} there {p:any} apple{o:s}?\nЕсть яблоки?",
     "Can I have {g:some} apple{o:s}, please?\nМожно мне яблок, пожалуйста?"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Can I have any milk, please?",
    "good": "Can I have some milk, please?",
    "why": "Просим — значит *some*."
   },
   {
    "bad": "Are there any cheese?",
    "good": "Is there any cheese?",
    "why": "Сыр не считают — *Is there*."
   }
  ],
  "remember": "Вопрос «есть ли?» — {p:any}. Просьба *Can I have …, please?* — {g:some}.",
  "note": "Молоко, сыр, сок не считают — {b:Is} there any milk? Яблоки, яйца считают — {o:Are} there any apple{o:s}?",
  "examples": [
   {
    "en": "Are there any biscuits?",
    "ru": "Есть печенье?"
   },
   {
    "en": "Is there any chocolate?",
    "ru": "Есть шоколад?"
   },
   {
    "en": "Can I have some milk, please?",
    "ru": "Можно мне молока, пожалуйста?"
   },
   {
    "en": "Can I have some apples, please?",
    "ru": "Можно мне яблок, пожалуйста?"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Спросить или попросить?",
   "say": "Найди перевод для каждого предложения.",
   "hint": "«Есть ли …?» — вопрос с *any*. «Можно мне …, пожалуйста?» — просьба с *some*.",
   "items": [
    {
     "pairs": [
      {
       "l": "Is there any milk?",
       "r": "Есть молоко?",
       "why": "*Is there any …?* — спрашиваем, есть ли молоко."
      },
      {
       "l": "Can I have some milk, please?",
       "r": "Можно мне молока, пожалуйста?",
       "why": "*Can I have some …, please?* — просим дать молока."
      },
      {
       "l": "Are there any apples?",
       "r": "Есть яблоки?",
       "why": "*Are there any …?* — спрашиваем, есть ли яблоки."
      },
      {
       "l": "Can I have some apples, please?",
       "r": "Можно мне яблок, пожалуйста?",
       "why": "*Can I have some …, please?* — просим дать яблок."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Is there any juice?",
        "r": "Есть сок?",
        "why": "*Is there any …?* — спрашиваем, есть ли сок."
       },
       {
        "l": "Can I have some juice, please?",
        "r": "Можно мне сока, пожалуйста?",
        "why": "*Can I have some …, please?* — просим дать сока."
       },
       {
        "l": "Are there any bananas?",
        "r": "Есть бананы?",
        "why": "*Are there any …?* — спрашиваем, есть ли бананы."
       },
       {
        "l": "Can I have some bananas, please?",
        "r": "Можно мне бананов, пожалуйста?",
        "why": "*Can I have some …, please?* — просим дать бананов."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "На кухне",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Вопрос «есть ли?» (*Is there / Are there*) — *any*. Просьба *Can I have …, please?* — *some*.",
   "items": [
    {
     "names": [
      "Larry",
      "Nanny Shine"
     ],
     "scene": "Ларри проголодался и спрашивает Нэнни Шайн, что есть на кухне.",
     "lines": [
      {
       "who": 0,
       "t": "Nanny Shine, I'm hungry! Are there ___ biscuits?",
       "opts": [
        {
         "t": "any",
         "ok": true,
         "why": "Спрашиваем, есть ли печенье, — *any*."
        },
        {
         "t": "some",
         "why": "*some* — когда просим: Can I have some …, please? А здесь спрашиваем, есть ли печенье, — нужно *any*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, there are. They're on the table."
      },
      {
       "who": 0,
       "t": "Great! Can I have ___ biscuits, please?",
       "opts": [
        {
         "t": "some",
         "ok": true,
         "why": "Просим дать печенья — *Can I have some …, please?*"
        },
        {
         "t": "any",
         "why": "*any* — когда спрашиваем, есть ли. А здесь просим дать печенья — нужно *some*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Of course! Here you are."
      },
      {
       "who": 0,
       "t": "Thank you! Is there ___ lemonade?",
       "opts": [
        {
         "t": "any",
         "ok": true,
         "why": "Спрашиваем, есть ли лимонад, — *any*."
        },
        {
         "t": "some",
         "why": "*some* — когда просим: Can I have some …, please? А здесь спрашиваем, есть ли лимонад, — нужно *any*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, there isn't. But there's some milk."
      },
      {
       "who": 0,
       "t": "OK. Can I have ___ milk, please?",
       "opts": [
        {
         "t": "some",
         "ok": true,
         "why": "Просим дать молока — *Can I have some …, please?*"
        },
        {
         "t": "any",
         "why": "*any* — когда спрашиваем, есть ли. А здесь просим дать молока — нужно *some*."
        }
       ]
      }
     ],
     "why": "Спрашиваем, есть ли, — *any*: Are there any biscuits? Is there any lemonade? Просим дать — *some*: Can I have some biscuits, please?",
     "retry": {
      "names": [
       "Lulu",
       "Nanny Shine"
      ],
      "scene": "Лулу пришла на кухню и спрашивает Нэнни Шайн про сладкое.",
      "lines": [
       {
        "who": 0,
        "t": "Nanny Shine, is there ___ chocolate?",
        "opts": [
         {
          "t": "any",
          "ok": true,
          "why": "Спрашиваем, есть ли шоколад, — *any*."
         },
         {
          "t": "some",
          "why": "*some* — когда просим: Can I have some …, please? А здесь спрашиваем, есть ли шоколад, — нужно *any*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, there is. It's in the fridge."
       },
       {
        "who": 0,
        "t": "Yummy! Can I have ___ chocolate, please?",
        "opts": [
         {
          "t": "some",
          "ok": true,
          "why": "Просим дать шоколада — *Can I have some …, please?*"
         },
         {
          "t": "any",
          "why": "*any* — когда спрашиваем, есть ли. А здесь просим дать шоколада — нужно *some*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, here you are."
       },
       {
        "who": 0,
        "t": "Thank you! Are there ___ bananas?",
        "opts": [
         {
          "t": "any",
          "ok": true,
          "why": "Спрашиваем, есть ли бананы, — *any*."
         },
         {
          "t": "some",
          "why": "*some* — когда просим: Can I have some …, please? А здесь спрашиваем, есть ли бананы, — нужно *any*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, there aren't. But there are some apples."
       },
       {
        "who": 0,
        "t": "OK. Can I have ___ apples, please?",
        "opts": [
         {
          "t": "some",
          "ok": true,
          "why": "Просим дать яблок — *Can I have some …, please?*"
         },
         {
          "t": "any",
          "why": "*any* — когда спрашиваем, есть ли. А здесь просим дать яблок — нужно *some*."
         }
        ]
       }
      ],
      "why": "Спрашиваем, есть ли, — *any*: Is there any chocolate? Are there any bananas? Просим дать — *some*: Can I have some apples, please?"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три карточки подходят, одна — нет.",
   "hint": "*any* — в вопросе «есть ли?». В просьбе *Can I have …, please?* — *some*.",
   "items": [
    {
     "q": "В какой фразе на месте пропуска НЕ нужно *any*?",
     "cards": [
      {
       "t": "Is there ___ milk?",
       "why": "Спрашиваем, есть ли молоко, — здесь нужно *any*."
      },
      {
       "t": "Are there ___ eggs?",
       "why": "Спрашиваем, есть ли яйца, — здесь нужно *any*."
      },
      {
       "t": "Can I have ___ juice, please?",
       "ok": true,
       "why": "Это просьба: «Можно мне сока?» В просьбе нужно *some*: Can I have some juice, please?"
      },
      {
       "t": "Are there ___ bananas?",
       "why": "Спрашиваем, есть ли бананы, — здесь нужно *any*."
      }
     ],
     "why": "Вопрос «есть ли?» — *any*: Is there any milk? Просьба — *some*: Can I have some juice, please?",
     "retry": {
      "q": "В какой фразе на месте пропуска НЕ нужно *some*?",
      "cards": [
       {
        "t": "Can I have ___ cheese, please?",
        "why": "Просьба: «Можно мне сыра?» — здесь нужно *some*."
       },
       {
        "t": "Is there ___ water?",
        "ok": true,
        "why": "Это вопрос «есть ли вода?» — здесь нужно *any*: Is there any water?"
       },
       {
        "t": "Can I have ___ biscuits, please?",
        "why": "Просьба: «Можно мне печенья?» — здесь нужно *some*."
       },
       {
        "t": "Can I have ___ lemonade, please?",
        "why": "Просьба: «Можно мне лимонада?» — здесь нужно *some*."
       }
      ],
      "why": "Просьба *Can I have …, please?* — *some*. Вопрос «есть ли?» — *any*: Is there any water?"
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Вопрос «есть ли?» начинается с *Is there / Are there* — и в нём *any*. Просьба начинается с *Can I have* — и в ней *some*.",
   "items": [
    {
     "ru": "Есть ли яйца в холодильнике?",
     "words": [
      "are",
      "there",
      "any",
      "eggs",
      "in",
      "the",
      "fridge"
     ],
     "extra": [
      "some"
     ],
     "answer": "Are there any eggs in the fridge?",
     "why": "Спрашиваем, есть ли яйца, — *Are there any* eggs …?",
     "extraWhy": {
      "some": "*some* — в просьбе (Can I have some …?). А здесь спрашиваем, есть ли яйца, — *any*."
     },
     "wrong": [
      {
       "a": "there are any eggs in the fridge",
       "why": "Так получается не вопрос. В вопросе *are* стоит первым: *Are there any* eggs in the fridge?"
      }
     ],
     "retry": {
      "ru": "Есть ли вода в стакане?",
      "words": [
       "is",
       "there",
       "any",
       "water",
       "in",
       "the",
       "glass"
      ],
      "extra": [
       "some"
      ],
      "answer": "Is there any water in the glass?",
      "why": "Спрашиваем, есть ли вода, — *Is there any* water …?",
      "extraWhy": {
       "some": "*some* — в просьбе (Can I have some …?). А здесь спрашиваем, есть ли вода, — *any*."
      },
      "wrong": [
       {
        "a": "there is any water in the glass",
        "why": "Так получается не вопрос. В вопросе *is* стоит первым: *Is there any* water in the glass?"
       }
      ]
     }
    },
    {
     "ru": "Можно мне сыра, пожалуйста?",
     "words": [
      "can",
      "I",
      "have",
      "some",
      "cheese",
      "please"
     ],
     "extra": [
      "any"
     ],
     "answer": "Can I have some cheese, please?",
     "alt": [
      "Please, can I have some cheese?"
     ],
     "why": "Просим дать сыра — *Can I have some* cheese, please?",
     "extraWhy": {
      "any": "*any* — когда спрашиваем, есть ли. А здесь просим — *some*."
     },
     "retry": {
      "ru": "Можно мне бананов, пожалуйста?",
      "words": [
       "can",
       "I",
       "have",
       "some",
       "bananas",
       "please"
      ],
      "extra": [
       "any"
      ],
      "answer": "Can I have some bananas, please?",
      "alt": [
       "Please, can I have some bananas?"
      ],
      "why": "Просим дать бананов — *Can I have some* bananas, please?",
      "extraWhy": {
       "any": "*any* — когда спрашиваем, есть ли. А здесь просим — *some*."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Нажми «Верно» или «Неверно» у каждого предложения.",
   "hint": "Вопрос это или просьба? И что после *there*: то, что считают (*-s*), или нет?",
   "items": [
    {
     "q": "Правильно ли сказано?",
     "why": "Вопрос «есть ли?» — *any*; молоко, сыр — *Is there*, яблоки, яйца — *Are there*. Просьба — *Can I have some …, please?*",
     "rows": [
      {
       "s": "Are there any apples?",
       "ok": true,
       "why": "Всё верно: спрашиваем, есть ли яблоки, — *Are there any* apples?",
       "brief": "Вопрос — *any*, яблок много — *Are*."
      },
      {
       "s": "Can I have any milk, please?",
       "ok": false,
       "why": "Это просьба, а в просьбе нужно *some*: Can I have *some* milk, please?",
       "brief": "Просьба — *some*: Can I have some milk, please?"
      },
      {
       "s": "Is there any juice?",
       "ok": true,
       "why": "Всё верно: спрашиваем, есть ли сок, — *Is there any* juice?",
       "brief": "Сок не считают — *Is there any*."
      },
      {
       "s": "Are there any cheese?",
       "ok": false,
       "why": "Сыр не считают поштучно — нужно *Is*: *Is there any* cheese?",
       "brief": "Сыр не считают — *Is there any* cheese?"
      },
      {
       "s": "Can I have some biscuits, please?",
       "ok": true,
       "why": "Всё верно: просим печенья — *Can I have some* biscuits, please?",
       "brief": "Просьба — *some*."
      }
     ],
     "retry": {
      "q": "Правильно ли сказано?",
      "why": "Вопрос «есть ли?» — *any*; молоко, сыр — *Is there*, яблоки, яйца — *Are there*. Просьба — *Can I have some …, please?*",
      "rows": [
       {
        "s": "Is there any lemonade?",
        "ok": true,
        "why": "Всё верно: спрашиваем, есть ли лимонад, — *Is there any* lemonade?",
        "brief": "Лимонад не считают — *Is there any*."
       },
       {
        "s": "Can I have any bananas, please?",
        "ok": false,
        "why": "Это просьба, а в просьбе нужно *some*: Can I have *some* bananas, please?",
        "brief": "Просьба — *some*: Can I have some bananas, please?"
       },
       {
        "s": "Are there any eggs?",
        "ok": true,
        "why": "Всё верно: спрашиваем, есть ли яйца, — *Are there any* eggs?",
        "brief": "Вопрос — *any*, яиц много — *Are*."
       },
       {
        "s": "Is there any sandwiches?",
        "ok": false,
        "why": "Бутербродов много (*-s*) — нужно *Are*: *Are there any* sandwiches?",
        "brief": "Их много — *Are there any* sandwiches?"
       },
       {
        "s": "Can I have some water, please?",
        "ok": true,
        "why": "Всё верно: просим воды — *Can I have some* water, please?",
        "brief": "Просьба — *some*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "*any* — в вопросе «есть ли?». В просьбе *Can I have …, please?* — *some*.",
   "items": [
    {
     "task": "Нажми на все *any*, которые стоят неправильно.",
     "text": "Larry is hungry. Is there any cheese? Can I have any cheese, please? Are there any bananas? Can I have any bananas, please?",
     "ok": [
      10,
      20
     ],
     "notes": {
      "5": "Спрашиваем, есть ли сыр, — *any* стоит правильно.",
      "10": "Это просьба — нужно *some*: Can I have some cheese, please?",
      "15": "Спрашиваем, есть ли бананы, — *any* стоит правильно.",
      "20": "Это просьба — нужно *some*: Can I have some bananas, please?"
     },
     "why": "*Is there any …? / Are there any …?* — вопрос «есть ли?», здесь *any*. *Can I have …, please?* — просьба, здесь *some*.",
     "retry": {
      "task": "Нажми на все *any*, которые стоят неправильно.",
      "text": "Lulu is at a picnic. Are there any sandwiches? Can I have any sandwiches, please? Is there any lemonade? Can I have any lemonade, please?",
      "ok": [
       12,
       22
      ],
      "notes": {
       "7": "Спрашиваем, есть ли бутерброды, — *any* стоит правильно.",
       "12": "Это просьба — нужно *some*: Can I have some sandwiches, please?",
       "17": "Спрашиваем, есть ли лимонад, — *any* стоит правильно.",
       "22": "Это просьба — нужно *some*: Can I have some lemonade, please?"
      },
      "why": "*Are there any …? / Is there any …?* — вопрос «есть ли?», здесь *any*. *Can I have …, please?* — просьба, здесь *some*."
     }
    }
   ]
  }
 ]
};
