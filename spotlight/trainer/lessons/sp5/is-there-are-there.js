/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-is-there-are-there",
 "grade": 5,
 "group": "10+",
 "module": "Module 3 · My home, my castle",
 "topic": "There is / There are",
 "title": "Is there…? Are there any…?",
 "memo": {
  "rule": "Спрашиваем, *есть ли* что-то где-то: ставим *is / are* перед there. *some* («несколько») — в утверждении, *any* — в вопросе и отрицании.",
  "table": {
   "head": [
    "",
    "{b:Один} предмет",
    "{o:Много} предметов"
   ],
   "rows": [
    [
     "{g:Есть}",
     "There {b:is} a lamp in the room.\nВ комнате есть лампа.",
     "There {o:are} {g:some} chairs in the room.\nВ комнате есть стулья."
    ],
    [
     "{r:Нет}",
     "There {b:isn't} a lamp in the room.\nВ комнате нет лампы.",
     "There {o:aren't} {p:any} chairs in the room.\nВ комнате нет стульев."
    ],
    [
     "{p:Вопрос}",
     "{b:Is} there a lamp in the room?\nВ комнате есть лампа?",
     "{o:Are} there {p:any} chairs in the room?\nВ комнате есть стулья?"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "There is a lamp in the room?",
    "good": "Is there a lamp in the room?",
    "why": "В вопросе *is* — перед there."
   },
   {
    "bad": "Are there some chairs in the room?",
    "good": "Are there any chairs in the room?",
    "why": "В вопросе — *any*."
   },
   {
    "bad": "Is there any lamp in the room?",
    "good": "Is there a lamp in the room?",
    "why": "Один предмет — *a / an*."
   }
  ],
  "remember": "{g:some} — только в утверждении. В вопросе и отрицании — {p:any}. Один предмет — {b:a / an}.",
  "note": "По-русски вопрос звучит как утверждение, только с вопросительной интонацией: «В комнате есть лампа?». По-английски меняем порядок слов: *Is there…?*",
  "examples": [
   {
    "en": "Is there a lift in your block of flats?",
    "ru": "В твоём многоквартирном доме есть лифт?"
   },
   {
    "en": "Are there any armchairs in the living room?",
    "ru": "В гостиной есть кресла?"
   },
   {
    "en": "There are some cushions on the sofa.",
    "ru": "На диване лежат подушки."
   },
   {
    "en": "There aren't any towels in the bathroom.",
    "ru": "В ванной нет полотенец."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Is there или Are there?",
   "say": "Выбери начало вопроса.",
   "hint": "В вопросе *is / are* стоит перед there. Один предмет (*a / an*) — *Is there*; много (any, two, слово на -s) — *Are there*.",
   "items": [
    {
     "q": "___ a lift in your block of flats?",
     "opts": [
      {
       "t": "Is there",
       "ok": true,
       "why": "*a lift* — один предмет, поэтому *Is there*…?"
      },
      {
       "t": "Are there",
       "why": "*a lift* — один предмет, а *Are there* — для многих. Нужно *Is there*…?"
      },
      {
       "t": "There is",
       "why": "Это вопрос: *is* ставим перед there — *Is there*…?"
      }
     ],
     "retry": {
      "q": "___ a balcony in your flat?",
      "opts": [
       {
        "t": "Is there",
        "ok": true,
        "why": "*a balcony* — один предмет, поэтому *Is there*…?"
       },
       {
        "t": "Are there",
        "why": "*a balcony* — один предмет, а *Are there* — для многих. Нужно *Is there*…?"
       },
       {
        "t": "There is",
        "why": "Это вопрос: *is* ставим перед there — *Is there*…?"
       }
      ]
     }
    },
    {
     "q": "___ any shelves in your bedroom?",
     "opts": [
      {
       "t": "Are there",
       "ok": true,
       "why": "*any shelves* — предметов много, поэтому *Are there*…?"
      },
      {
       "t": "Is there",
       "why": "*any shelves* — предметов много, а *Is there* — для одного. Нужно *Are there*…?"
      },
      {
       "t": "There are",
       "why": "Это вопрос: *are* ставим перед there — *Are there*…?"
      }
     ],
     "retry": {
      "q": "___ any pictures in the hall?",
      "opts": [
       {
        "t": "Are there",
        "ok": true,
        "why": "*any pictures* — предметов много, поэтому *Are there*…?"
       },
       {
        "t": "Is there",
        "why": "*any pictures* — предметов много, а *Is there* — для одного. Нужно *Are there*…?"
       },
       {
        "t": "There are",
        "why": "Это вопрос: *are* ставим перед there — *Are there*…?"
       }
      ]
     }
    },
    {
     "q": "___ two bathrooms in the house?",
     "opts": [
      {
       "t": "Are there",
       "ok": true,
       "why": "*two bathrooms* — предметов много, поэтому *Are there*…?"
      },
      {
       "t": "Is there",
       "why": "*two bathrooms* — предметов много, а *Is there* — для одного. Нужно *Are there*…?"
      },
      {
       "t": "There are",
       "why": "Это вопрос: *are* ставим перед there — *Are there*…?"
      }
     ],
     "retry": {
      "q": "___ three bedrooms in the flat?",
      "opts": [
       {
        "t": "Are there",
        "ok": true,
        "why": "*three bedrooms* — предметов много, поэтому *Are there*…?"
       },
       {
        "t": "Is there",
        "why": "*three bedrooms* — предметов много, а *Is there* — для одного. Нужно *Are there*…?"
       },
       {
        "t": "There are",
        "why": "Это вопрос: *are* ставим перед there — *Are there*…?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "some или any?",
   "say": "Разложи предложения: какое слово встанет на место «…».",
   "hint": "Посмотри на начало: это утверждение, вопрос или отрицание?",
   "items": [
    {
     "cols": [
      "*some*",
      "*any*"
     ],
     "why": "*some* — в утверждении (+); *any* — в вопросе (?) и в отрицании (−).",
     "cards": [
      {
       "t": "There are … cushions on the sofa.",
       "c": 0,
       "why": "Утверждение (There are …) — *some*."
      },
      {
       "t": "There are … plants in the kitchen.",
       "c": 0,
       "why": "Утверждение (There are …) — *some*."
      },
      {
       "t": "There are … pictures in the hall.",
       "c": 0,
       "why": "Утверждение (There are …) — *some*."
      },
      {
       "t": "Are there … towels in the bathroom?",
       "c": 1,
       "why": "Вопрос (Are there …?) — *any*."
      },
      {
       "t": "Are there … chairs on the balcony?",
       "c": 1,
       "why": "Вопрос (Are there …?) — *any*."
      },
      {
       "t": "There aren't … books on the shelf.",
       "c": 1,
       "why": "Отрицание (There aren't …) — *any*."
      }
     ],
     "retry": {
      "cols": [
       "*some*",
       "*any*"
      ],
      "why": "*some* — в утверждении (+); *any* — в вопросе (?) и в отрицании (−).",
      "cards": [
       {
        "t": "There are … flowers in the garden.",
        "c": 0,
        "why": "Утверждение (There are …) — *some*."
       },
       {
        "t": "There are … toys under the bed.",
        "c": 0,
        "why": "Утверждение (There are …) — *some*."
       },
       {
        "t": "There are … posters on the wall.",
        "c": 0,
        "why": "Утверждение (There are …) — *some*."
       },
       {
        "t": "Are there … trees in the garden?",
        "c": 1,
        "why": "Вопрос (Are there …?) — *any*."
       },
       {
        "t": "Are there … lamps in the living room?",
        "c": 1,
        "why": "Вопрос (Are there …?) — *any*."
       },
       {
        "t": "There aren't … curtains in the kitchen.",
        "c": 1,
        "why": "Отрицание (There aren't …) — *any*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши одно слово",
   "say": "Впиши is, are, some или any.",
   "hint": "Один предмет — *Is there*; много — *Are there*. *some* — в утверждении, *any* — в вопросе и отрицании.",
   "items": [
    {
     "q": "___ there a garage next to your house?",
     "answers": [
      "Is"
     ],
     "why": "Гараж один (*a* garage) — *Is there*…?",
     "wrong": [
      {
       "a": [
        "Are"
       ],
       "why": "Гараж один (*a* garage), а *Are* — для многих. Нужно *Is*."
      }
     ],
     "other": "Вопрос про один предмет начинается с *Is there*.",
     "retry": {
      "q": "___ there a fireplace in your living room?",
      "answers": [
       "Is"
      ],
      "why": "Камин один (*a* fireplace) — *Is there*…?",
      "wrong": [
       {
        "a": [
         "Are"
        ],
        "why": "Камин один (*a* fireplace), а *Are* — для многих. Нужно *Is*."
       }
      ],
      "other": "Вопрос про один предмет начинается с *Is there*."
     }
    },
    {
     "q": "Are there ___ cushions on your bed?",
     "answers": [
      "any"
     ],
     "why": "Это вопрос — *any*: Are there any cushions…?",
     "wrong": [
      {
       "a": [
        "some"
       ],
       "why": "*some* — для утверждений. В вопросе — *any*."
      },
      {
       "a": [
        "a"
       ],
       "why": "Подушек много (cushion*s*), *a* не ставим. В вопросе — *any*."
      }
     ],
     "other": "Это вопрос, предметов много. Какое слово ставим в вопросе?",
     "retry": {
      "q": "Are there ___ posters in your room?",
      "answers": [
       "any"
      ],
      "why": "Это вопрос — *any*: Are there any posters…?",
      "wrong": [
       {
        "a": [
         "some"
        ],
        "why": "*some* — для утверждений. В вопросе — *any*."
       },
       {
        "a": [
         "a"
        ],
        "why": "Постеров много (poster*s*), *a* не ставим. В вопросе — *any*."
       }
      ],
      "other": "Это вопрос, предметов много. Какое слово ставим в вопросе?"
     }
    },
    {
     "q": "There are ___ plants on our balcony. (На нашем балконе есть несколько растений.)",
     "answers": [
      "some"
     ],
     "why": "Утверждение — *some* («несколько»).",
     "wrong": [
      {
       "a": [
        "any"
       ],
       "why": "*any* — для вопросов и отрицаний. Здесь утверждение — *some*."
      }
     ],
     "other": "Это утверждение. Какое слово значит «несколько»?",
     "retry": {
      "q": "There are ___ books on my desk. (На моём столе лежит несколько книг.)",
      "answers": [
       "some"
      ],
      "why": "Утверждение — *some* («несколько»).",
      "wrong": [
       {
        "a": [
         "any"
        ],
        "why": "*any* — для вопросов и отрицаний. Здесь утверждение — *some*."
       }
      ],
      "other": "Это утверждение. Какое слово значит «несколько»?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Домик на каникулы",
   "say": "Выбери верный вариант в каждой реплике с пропуском.",
   "hint": "Вопрос начинается с *Is there / Are there*. *some* — в утверждении, *any* — в вопросе и отрицании.",
   "items": [
    {
     "names": [
      "Sophie",
      "Mr Brown"
     ],
     "scene": "Софи с семьёй хочет снять на каникулы домик у моря. Она звонит хозяину, мистеру Брауну.",
     "lines": [
      {
       "who": 0,
       "t": "Hello! I'm calling about your holiday house. ___ a garden?",
       "opts": [
        {
         "t": "Is there",
         "ok": true,
         "why": "Сад один, и это вопрос — *Is there* a garden?"
        },
        {
         "t": "Are there",
         "why": "Сад один (*a* garden), а *Are there* — для многих. Нужно *Is there*."
        },
        {
         "t": "There is",
         "why": "Это вопрос: *is* ставим перед there — *Is there*…?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, there is a big garden with a lot of flowers."
      },
      {
       "who": 0,
       "t": "Great! Are there ___ bikes for the children?",
       "opts": [
        {
         "t": "any",
         "ok": true,
         "why": "Это вопрос — *any*: Are there any bikes…?"
        },
        {
         "t": "some",
         "why": "*some* — для утверждений. В вопросе — *any*."
        },
        {
         "t": "a",
         "why": "Велосипедов много (bike*s*), *a* не ставим. В вопросе — *any*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, there are two bikes in the garage."
      },
      {
       "who": 0,
       "t": "___ a TV in the living room?",
       "opts": [
        {
         "t": "Is there",
         "ok": true,
         "why": "Телевизор один, и это вопрос — *Is there* a TV…?"
        },
        {
         "t": "Are there",
         "why": "Телевизор один (*a* TV), а *Are there* — для многих. Нужно *Is there*."
        },
        {
         "t": "Is it",
         "why": "*Is it…?* — «Это…?». А нам нужно «Там есть телевизор?» — *Is there*…?"
        }
       ]
      },
      {
       "who": 1,
       "t": "No, there isn't a TV, but there are ___ board games.",
       "opts": [
        {
         "t": "some",
         "ok": true,
         "why": "Утверждение (there are) — *some*."
        },
        {
         "t": "any",
         "why": "*any* — для вопросов и отрицаний. Здесь утверждение — *some*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Perfect! Thank you, Mr Brown!"
      }
     ],
     "why": "*Is there / Are there* — в вопросе; *some* — в утверждении, *any* — в вопросе и отрицании.",
     "retry": {
      "names": [
       "Dan",
       "Mrs White"
      ],
      "scene": "Дэн с родителями хочет снять квартиру в Лондоне на неделю. Он звонит хозяйке, миссис Уайт.",
      "lines": [
       {
        "who": 0,
        "t": "Hello! I'm calling about your flat. ___ a lift in the building?",
        "opts": [
         {
          "t": "Is there",
          "ok": true,
          "why": "Лифт один, и это вопрос — *Is there* a lift…?"
         },
         {
          "t": "Are there",
          "why": "Лифт один (*a* lift), а *Are there* — для многих. Нужно *Is there*."
         },
         {
          "t": "There is",
          "why": "Это вопрос: *is* ставим перед there — *Is there*…?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, there's a lift. The flat is on the fifth floor."
       },
       {
        "who": 0,
        "t": "OK. Are there ___ beds for three people?",
        "opts": [
         {
          "t": "any",
          "ok": true,
          "why": "Это вопрос — *any*: Are there any beds…?"
         },
         {
          "t": "some",
          "why": "*some* — для утверждений. В вопросе — *any*."
         },
         {
          "t": "a",
          "why": "Кроватей много (bed*s*), *a* не ставим. В вопросе — *any*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, there are three beds in two bedrooms."
       },
       {
        "who": 0,
        "t": "___ a washing machine in the kitchen?",
        "opts": [
         {
          "t": "Is there",
          "ok": true,
          "why": "Стиральная машина одна, и это вопрос — *Is there* a washing machine…?"
         },
         {
          "t": "Are there",
          "why": "Стиральная машина одна (*a* washing machine), а *Are there* — для многих. Нужно *Is there*."
         },
         {
          "t": "Is it",
          "why": "*Is it…?* — «Это…?». А нам нужно «Там есть стиральная машина?» — *Is there*…?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes. And there are ___ towels in the bathroom for you.",
        "opts": [
         {
          "t": "some",
          "ok": true,
          "why": "Утверждение (there are) — *some*."
         },
         {
          "t": "any",
          "why": "*any* — для вопросов и отрицаний. Здесь утверждение — *some*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! Thank you, Mrs White!"
       }
      ],
      "why": "*Is there / Are there* — в вопросе; *some* — в утверждении, *any* — в вопросе и отрицании."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Задай вопрос",
   "say": "Переделай утверждение в вопрос.",
   "hint": "Поставь *is / are* перед there. В вопросе *some* меняется на *any*, а *a / an* остаётся.",
   "items": [
    {
     "src": "There is a fireplace in the living room.",
     "task": "Спроси: в гостиной есть камин?",
     "answers": [
      "Is there a fireplace in the living room?"
     ],
     "why": "Вопрос: *Is there* a fireplace…? — is встаёт перед there.",
     "wrong": [
      {
       "a": [
        "There is a fireplace in the living room?"
       ],
       "why": "В вопросе *is* ставим перед there: *Is there*…?"
      },
      {
       "a": [
        "Are there a fireplace in the living room?"
       ],
       "why": "Камин один (*a* fireplace) — *Is there*, а не are."
      },
      {
       "a": [
        "Is there any fireplace in the living room?"
       ],
       "why": "Камин один — оставляем *a*: Is there *a* fireplace…?"
      }
     ],
     "other": "Поменяй местами there и is, остальное оставь как было.",
     "retry": {
      "src": "There is a bookcase in your room.",
      "task": "Спроси: в твоей комнате есть книжный шкаф?",
      "answers": [
       "Is there a bookcase in your room?"
      ],
      "why": "Вопрос: *Is there* a bookcase…? — is встаёт перед there.",
      "wrong": [
       {
        "a": [
         "There is a bookcase in your room?"
        ],
        "why": "В вопросе *is* ставим перед there: *Is there*…?"
       },
       {
        "a": [
         "Are there a bookcase in your room?"
        ],
        "why": "Шкаф один (*a* bookcase) — *Is there*, а не are."
       },
       {
        "a": [
         "Is there any bookcase in your room?"
        ],
        "why": "Шкаф один — оставляем *a*: Is there *a* bookcase…?"
       }
      ],
      "other": "Поменяй местами there и is, остальное оставь как было."
     }
    },
    {
     "src": "There are some plants on the balcony.",
     "task": "Спроси: на балконе есть растения?",
     "answers": [
      "Are there any plants on the balcony?",
      "Are there plants on the balcony?"
     ],
     "why": "Вопрос: *Are there any* plants…? — are встаёт перед there, some меняется на any.",
     "wrong": [
      {
       "a": [
        "Are there some plants on the balcony?"
       ],
       "why": "В вопросе *some* меняем на *any*."
      },
      {
       "a": [
        "There are any plants on the balcony?",
        "There are some plants on the balcony?"
       ],
       "why": "В вопросе *are* ставим перед there: *Are there*…?"
      },
      {
       "a": [
        "Is there any plants on the balcony?",
        "Is there some plants on the balcony?"
       ],
       "why": "Растений много (plant*s*) — *Are there*, а не is."
      }
     ],
     "other": "Поменяй местами there и are, а some замени на any.",
     "retry": {
      "src": "There are some cushions on the sofa.",
      "task": "Спроси: на диване есть подушки?",
      "answers": [
       "Are there any cushions on the sofa?",
       "Are there cushions on the sofa?"
      ],
      "why": "Вопрос: *Are there any* cushions…? — are встаёт перед there, some меняется на any.",
      "wrong": [
       {
        "a": [
         "Are there some cushions on the sofa?"
        ],
        "why": "В вопросе *some* меняем на *any*."
       },
       {
        "a": [
         "There are any cushions on the sofa?",
         "There are some cushions on the sofa?"
        ],
        "why": "В вопросе *are* ставим перед there: *Are there*…?"
       },
       {
        "a": [
         "Is there any cushions on the sofa?",
         "Is there some cushions on the sofa?"
        ],
        "why": "Подушек много (cushion*s*) — *Are there*, а не is."
       }
      ],
      "other": "Поменяй местами there и are, а some замени на any."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Один предмет (*a / an*) — *Is there*; много (any, число, слово на -s) — *Are there*.",
   "items": [
    {
     "q": "Три вопроса начинаются с *Are there*. Какой лишний?",
     "cards": [
      {
       "t": "… any shelves in the hall?",
       "why": "Предметов много — *Are there*. Подходит."
      },
      {
       "t": "… two bathrooms in the flat?",
       "why": "Предметов много — *Are there*. Подходит."
      },
      {
       "t": "… a lift in the building?",
       "ok": true,
       "why": "*a lift* — один предмет, поэтому *Is there* a lift…?"
      },
      {
       "t": "… any towels in the bathroom?",
       "why": "Предметов много — *Are there*. Подходит."
      }
     ],
     "why": "Много предметов — *Are there*; один (a / an) — *Is there*.",
     "retry": {
      "q": "Три вопроса начинаются с *Are there*. Какой лишний?",
      "cards": [
       {
        "t": "… any curtains in the bedroom?",
        "why": "Предметов много — *Are there*. Подходит."
       },
       {
        "t": "… a cooker in the kitchen?",
        "ok": true,
        "why": "*a cooker* — один предмет, поэтому *Is there* a cooker…?"
       },
       {
        "t": "… three bedrooms in the house?",
        "why": "Предметов много — *Are there*. Подходит."
       },
       {
        "t": "… any flowers in the garden?",
        "why": "Предметов много — *Are there*. Подходит."
       }
      ],
      "why": "Много предметов — *Are there*; один (a / an) — *Is there*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Вопрос начинается с *Is / Are*, потом *there*, потом — что, в конце — где.",
   "items": [
    {
     "ru": "В гостиной есть кресла?",
     "words": [
      "are",
      "there",
      "any",
      "armchairs",
      "in",
      "the",
      "living",
      "room"
     ],
     "extra": [
      "some"
     ],
     "answer": "Are there any armchairs in the living room?",
     "why": "Кресел много — *Are there any* armchairs…?",
     "wrong": [
      {
       "a": "there are any armchairs in the living room",
       "why": "Это вопрос: *Are* ставим перед there."
      }
     ],
     "extraWhy": {
      "some": "В вопросе — *any*, а не some."
     },
     "other": "Начни с *Is there / Are there*, потом — что, в конце — где.",
     "retry": {
      "ru": "В спальне есть полки?",
      "words": [
       "are",
       "there",
       "any",
       "shelves",
       "in",
       "the",
       "bedroom"
      ],
      "extra": [
       "some"
      ],
      "answer": "Are there any shelves in the bedroom?",
      "why": "Полок много — *Are there any* shelves…?",
      "wrong": [
       {
        "a": "there are any shelves in the bedroom",
        "why": "Это вопрос: *Are* ставим перед there."
       }
      ],
      "extraWhy": {
       "some": "В вопросе — *any*, а не some."
      },
      "other": "Начни с *Is there / Are there*, потом — что, в конце — где."
     }
    },
    {
     "ru": "На кухне есть стиральная машина?",
     "words": [
      "is",
      "there",
      "a",
      "washing",
      "machine",
      "in",
      "the",
      "kitchen"
     ],
     "extra": [
      "are"
     ],
     "answer": "Is there a washing machine in the kitchen?",
     "why": "Машина одна — *Is there a* washing machine…?",
     "wrong": [
      {
       "a": "there is a washing machine in the kitchen",
       "why": "Это вопрос: *Is* ставим перед there."
      }
     ],
     "extraWhy": {
      "are": "Машина одна (*a* washing machine) — *Is there*, а не are."
     },
     "other": "Начни с *Is there / Are there*, потом — что, в конце — где.",
     "retry": {
      "ru": "В ванной есть зеркало?",
      "words": [
       "is",
       "there",
       "a",
       "mirror",
       "in",
       "the",
       "bathroom"
      ],
      "extra": [
       "are"
      ],
      "answer": "Is there a mirror in the bathroom?",
      "why": "Зеркало одно — *Is there a* mirror…?",
      "wrong": [
       {
        "a": "there is a mirror in the bathroom",
        "why": "Это вопрос: *Is* ставим перед there."
       }
      ],
      "extraWhy": {
       "are": "Зеркало одно (*a* mirror) — *Is there*, а не are."
      },
      "other": "Начни с *Is there / Are there*, потом — что, в конце — где."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "some или any — где ошибки?",
   "hint": "Для каждого some / any посмотри: это утверждение, вопрос или отрицание?",
   "items": [
    {
     "task": "Нажми на все *some* и *any*, которые стоят неправильно.",
     "text": "Ann's new flat is nice. There are some big windows in the living room. Are there some shelves in her room? No, there aren't any shelves yet. There aren't some pictures on the walls, but there are any plants on the balcony.",
     "ok": [
      16,
      29,
      37
     ],
     "notes": {
      "7": "Утверждение (There are) — *some* верно.",
      "16": "Это вопрос — нужно *any*: Are there any shelves…?",
      "24": "Отрицание (aren't) — *any* верно.",
      "29": "Отрицание (aren't) — нужно *any*: There aren't any pictures.",
      "37": "Утверждение (there are) — нужно *some*: there are some plants."
     },
     "why": "Ошибки: Are there *any* shelves…?; There aren't *any* pictures…; there are *some* plants…",
     "retry": {
      "task": "Нажми на все *some* и *any*, которые стоят неправильно.",
      "text": "Tom's house is old but cosy. Are there some trees in the garden? Yes, there are some apple trees. There aren't some chairs in the kitchen, but there are any stools. There is a big fireplace in the living room.",
      "ok": [
       8,
       21,
       29
      ],
      "notes": {
       "8": "Это вопрос — нужно *any*: Are there any trees…?",
       "16": "Утверждение (there are) — *some* верно.",
       "21": "Отрицание (aren't) — нужно *any*: There aren't any chairs.",
       "29": "Утверждение (there are) — нужно *some*: there are some stools."
      },
      "why": "Ошибки: Are there *any* trees…?; There aren't *any* chairs…; there are *some* stools."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь порядок слов в вопросе, is или are и some или any.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Неправильно"
     ],
     "why": "Вопрос — *Is there / Are there*; один предмет — *a / an*; *some* — в утверждении, *any* — в вопросе и отрицании.",
     "rows": [
      {
       "s": "Is there a garage next to your house?",
       "ok": true,
       "why": "Здесь всё верно: гараж один — *Is there a*…?",
       "brief": "Один — Is there a…?"
      },
      {
       "s": "Are there some cushions on the sofa?",
       "ok": false,
       "why": "В вопросе — *any*: Are there *any* cushions on the sofa?",
       "brief": "В вопросе — any."
      },
      {
       "s": "There are some flowers in the garden.",
       "ok": true,
       "why": "Здесь всё верно: утверждение — *some*.",
       "brief": "Утверждение — some."
      },
      {
       "s": "Are there a lamp on your desk?",
       "ok": false,
       "why": "Лампа одна (*a* lamp) — *Is there* a lamp on your desk?",
       "brief": "Один — Is there."
      },
      {
       "s": "There aren't any towels in the bathroom.",
       "ok": true,
       "why": "Здесь всё верно: отрицание — *any*.",
       "brief": "Отрицание — any."
      },
      {
       "s": "There is a sofa in the living room?",
       "ok": false,
       "why": "В вопросе *is* ставим перед there: *Is there* a sofa in the living room?",
       "brief": "Вопрос — Is there…?"
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Неправильно"
      ],
      "why": "Вопрос — *Is there / Are there*; один предмет — *a / an*; *some* — в утверждении, *any* — в вопросе и отрицании.",
      "rows": [
       {
        "s": "Are there any pictures in the hall?",
        "ok": true,
        "why": "Здесь всё верно: картин много, вопрос — *Are there any*…?",
        "brief": "Много, вопрос — any."
       },
       {
        "s": "There aren't some plates in the cupboard.",
        "ok": false,
        "why": "В отрицании — *any*: There aren't *any* plates in the cupboard.",
        "brief": "Отрицание — any."
       },
       {
        "s": "Is there a fridge in the kitchen?",
        "ok": true,
        "why": "Здесь всё верно: холодильник один — *Is there a*…?",
        "brief": "Один — Is there a…?"
       },
       {
        "s": "There are any toys in the box.",
        "ok": false,
        "why": "Утверждение — *some*: There are *some* toys in the box.",
        "brief": "Утверждение — some."
       },
       {
        "s": "Is there two bedrooms in the flat?",
        "ok": false,
        "why": "Спален две — *Are there* two bedrooms in the flat?",
        "brief": "Много — Are there."
       },
       {
        "s": "There are some chairs on the balcony.",
        "ok": true,
        "why": "Здесь всё верно: утверждение — *some*.",
        "brief": "Утверждение — some."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди и исправь ошибку",
   "hint": "Проверь: Is или Are (один предмет или много)? some или any (утверждение или вопрос)?",
   "items": [
    {
     "s": "Are there some posters in your room?",
     "bad": 2,
     "fix": [
      "any"
     ],
     "opts": [
      "any",
      "a",
      "is"
     ],
     "why": "Это вопрос — *any*: Are there any posters…?",
     "wrong": [
      {
       "a": [
        "a"
       ],
       "why": "Постеров много (poster*s*), *a* не ставим. В вопросе — *any*."
      },
      {
       "a": [
        "is"
       ],
       "why": "*is* здесь лишнее: вопрос уже начинается с Are there. Нужно *any*."
      }
     ],
     "pick": {
      "0": "*Are* — верно: постеров много. Ошибка в другом слове.",
      "3": "*posters* — верно. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "Are there some books on your desk?",
      "bad": 2,
      "fix": [
       "any"
      ],
      "opts": [
       "any",
       "a",
       "is"
      ],
      "why": "Это вопрос — *any*: Are there any books…?",
      "wrong": [
       {
        "a": [
         "a"
        ],
        "why": "Книг много (book*s*), *a* не ставим. В вопросе — *any*."
       },
       {
        "a": [
         "is"
        ],
        "why": "*is* здесь лишнее: вопрос уже начинается с Are there. Нужно *any*."
       }
      ],
      "pick": {
       "0": "*Are* — верно: книг много. Ошибка в другом слове.",
       "3": "*books* — верно. Ошибка в слове перед ним."
      }
     }
    },
    {
     "s": "Are there a TV in your bedroom?",
     "bad": 0,
     "fix": [
      "Is"
     ],
     "opts": [
      "Is",
      "Do",
      "Has"
     ],
     "why": "Телевизор один (*a* TV) — *Is there*…?",
     "wrong": [
      {
       "a": [
        "Do"
       ],
       "why": "С there вопрос строим без do: *Is there*…?"
      },
      {
       "a": [
        "Has"
       ],
       "why": "*Has there* так не спрашивают. Один предмет — *Is there*…?"
      }
     ],
     "pick": {
      "2": "*a* — верно: телевизор один. Поэтому и глагол должен быть для одного предмета.",
      "1": "*there* — верно: Is there…? Ошибка в первом слове."
     },
     "retry": {
      "s": "Are there a computer in your room?",
      "bad": 0,
      "fix": [
       "Is"
      ],
      "opts": [
       "Is",
       "Do",
       "Has"
      ],
      "why": "Компьютер один (*a* computer) — *Is there*…?",
      "wrong": [
       {
        "a": [
         "Do"
        ],
        "why": "С there вопрос строим без do: *Is there*…?"
       },
       {
        "a": [
         "Has"
        ],
        "why": "*Has there* так не спрашивают. Один предмет — *Is there*…?"
       }
      ],
      "pick": {
       "2": "*a* — верно: компьютер один. Поэтому и глагол должен быть для одного предмета.",
       "1": "*there* — верно: Is there…? Ошибка в первом слове."
      }
     }
    }
   ]
  }
 ]
};
