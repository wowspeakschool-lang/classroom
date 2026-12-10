/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-some-any-more",
 "grade": 6,
 "group": "10+",
 "module": "Module 2 · Here we are!",
 "topic": "a/an/some/any",
 "title": "Would you like some…? Как перевести some",
 "memo": {
  "rule": "В вопросах обычно {p:any}: «Есть ли…?» Но когда мы *угощаем* (Would you like…?) или *просим* (Can I have…?), в вопросе ставим {g:some}.",
  "table": {
   "head": [
    "",
    "Пример",
    "Какое слово"
   ],
   "rows": [
    [
     "*Угощаем*",
     "Would you like {g:some} lemonade?\nХочешь лимонада?",
     "{g:some}"
    ],
    [
     "*Просим*",
     "Can I have {g:some} bread, please?\nМожно мне хлеба, пожалуйста?",
     "{g:some}"
    ],
    [
     "*Узнаём, есть ли*",
     "Have you got {p:any} eggs?\nУ тебя есть яйца?",
     "{p:any}"
    ]
   ]
  },
  "tables": [
   {
    "title": "Как перевести some",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "*Много штук*\n(мн. ч.)",
      "{g:some} apple{o:s}\n*несколько* яблок"
     ],
     [
      "*Вещество*\n(не считаем)",
      "{g:some} bread\n*немного* хлеба"
     ],
     [
      "*Часто не\nпереводим*",
      "Would you like {g:some} tea?\nХочешь чаю?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Would you like any cake?",
    "good": "Would you like some cake?",
    "why": "Угощаем — *some*."
   },
   {
    "bad": "Can I have any milk, please?",
    "good": "Can I have some milk, please?",
    "why": "Просим — *some*."
   },
   {
    "bad": "some milk — несколько молока",
    "good": "some milk — немного молока",
    "why": "Вещество не считаем: «немного»."
   }
  ],
  "remember": "Would you like {g:some}…? Can I have {g:some}…? — угощаем и просим всегда с {g:some}. А «Есть ли…?» — с {p:any}: Have you got {p:any}…?",
  "note": "В угощении и просьбе some часто вообще не переводят: «Хочешь чаю?», «Можно мне хлеба?».",
  "examples": [
   {
    "en": "Would you like some lemonade?",
    "ru": "Хочешь лимонада?"
   },
   {
    "en": "Can I have some biscuits, please?",
    "ru": "Можно мне печенья, пожалуйста?"
   },
   {
    "en": "There are some nice shops in our street.",
    "ru": "На нашей улице есть несколько хороших магазинов."
   },
   {
    "en": "Let's buy some bread at the baker's.",
    "ru": "Давай купим немного хлеба в булочной."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "some или any?",
   "say": "Выбери слово для пропуска.",
   "hint": "Угощаем (Would you like…?) или просим (Can I have…?) — *some*. Просто узнаём, есть ли что-то, — *any*.",
   "items": [
    {
     "q": "Mum, our new neighbours are here! — Oh, how nice! Would you like ___ tea?",
     "opts": [
      {
       "t": "some",
       "ok": true,
       "why": "Угощаем — *Would you like some…?* В предложении угостить — *some*."
      },
      {
       "t": "any",
       "why": "Это не вопрос «есть ли?», а угощение. Когда предлагаем, в вопросе стоит *some*, а не any."
      },
      {
       "t": "an",
       "why": "Чай не считаем штуками, *an* с ним не ставят (и an — только перед гласным звуком). Угощаем — *some tea*."
      }
     ],
     "retry": {
      "q": "Here we are! This is my room. Would you like ___ biscuits?",
      "opts": [
       {
        "t": "some",
        "ok": true,
        "why": "Угощаем — *Would you like some…?* В предложении угостить — *some*."
       },
       {
        "t": "any",
        "why": "Это не вопрос «есть ли?», а угощение. Когда предлагаем, в вопросе стоит *some*, а не any."
       },
       {
        "t": "a",
        "why": "biscuits — мн. ч., а *a* ставится только перед одной штукой. Угощаем — *some biscuits*."
       }
      ]
     }
    },
    {
     "q": "I'm really hungry. Can I have ___ bread, please?",
     "opts": [
      {
       "t": "some",
       "ok": true,
       "why": "Просим — *Can I have some…?* В просьбе — *some*."
      },
      {
       "t": "any",
       "why": "Это не вопрос «есть ли?», а просьба. Когда просим, в вопросе стоит *some*, а не any."
      },
      {
       "t": "a",
       "why": "Хлеб здесь — вещество, его не считаем штуками. Просим — *some bread*."
      }
     ],
     "retry": {
      "q": "It's very hot today. Can I have ___ water, please?",
      "opts": [
       {
        "t": "some",
        "ok": true,
        "why": "Просим — *Can I have some…?* В просьбе — *some*."
       },
       {
        "t": "any",
        "why": "Это не вопрос «есть ли?», а просьба. Когда просим, в вопросе стоит *some*, а не any."
       },
       {
        "t": "an",
        "why": "Воду не считаем штуками, *an* с ней не ставят (и an — только перед гласным звуком). Просим — *some water*."
       }
      ]
     }
    },
    {
     "q": "— Have you got ___ eggs in the fridge? — No, we haven't. Let's buy some.",
     "opts": [
      {
       "t": "any",
       "ok": true,
       "why": "Здесь не угощают и не просят — просто узнают, есть ли яйца. Такой вопрос — с *any*."
      },
      {
       "t": "some",
       "why": "*some* в вопросе — только когда угощаем или просим. Здесь узнают, есть ли яйца, — нужно *any*."
      }
     ],
     "retry": {
      "q": "— Are there ___ cafés near your new flat? — Yes, there's one opposite the bank.",
      "opts": [
       {
        "t": "any",
        "ok": true,
        "why": "Здесь не угощают и не просят — просто узнают, есть ли кафе. Такой вопрос — с *any*."
       },
       {
        "t": "some",
        "why": "*some* в вопросе — только когда угощаем или просим. Здесь узнают, есть ли кафе, — нужно *any*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Как это по-русски?",
   "say": "Соедини английскую фразу с переводом.",
   "hint": "Перед мн. ч. some — «несколько», перед веществом — «немного». В угощении и просьбе some часто не переводят.",
   "items": [
    {
     "pairs": [
      {
       "l": "some apples",
       "r": "несколько яблок",
       "why": "apples — мн. ч., поэтому some = «несколько»."
      },
      {
       "l": "some bread",
       "r": "немного хлеба",
       "why": "Хлеб не считаем штуками, поэтому some = «немного»."
      },
      {
       "l": "Would you like some tea?",
       "r": "Хочешь чаю?",
       "why": "Угощение: some не переводим — «Хочешь чаю?»"
      },
      {
       "l": "Can I have some juice, please?",
       "r": "Можно мне сока, пожалуйста?",
       "why": "Просьба: some не переводим — «Можно мне сока?»"
      },
      {
       "l": "There are some chairs in the kitchen.",
       "r": "На кухне несколько стульев.",
       "why": "chairs — мн. ч.: some = «несколько»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "some eggs",
        "r": "несколько яиц",
        "why": "eggs — мн. ч., поэтому some = «несколько»."
       },
       {
        "l": "some sugar",
        "r": "немного сахара",
        "why": "Сахар не считаем штуками, поэтому some = «немного»."
       },
       {
        "l": "Would you like some biscuits?",
        "r": "Хочешь печенья?",
        "why": "Угощение: some не переводим — «Хочешь печенья?»"
       },
       {
        "l": "Can I have some milk, please?",
        "r": "Можно мне молока, пожалуйста?",
        "why": "Просьба: some не переводим — «Можно мне молока?»"
       },
       {
        "l": "There are some books on the shelf.",
        "r": "На полке несколько книг.",
        "why": "books — мн. ч.: some = «несколько»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В гостях на новой квартире",
   "say": "Выбери слово для каждой реплики с пропуском.",
   "hint": "Угощаем и просим — *some*. Рассказываем, что есть, — тоже *some*. Узнаём, есть ли, — *any*.",
   "items": [
    {
     "names": [
      "Lucy",
      "Emma"
     ],
     "scene": "Люси переехала в новую квартиру. Эмма пришла к ней в гости.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Emma! Come in. Here we are — this is our new flat!"
      },
      {
       "who": 1,
       "t": "Wow, it's great! And your room is so big!"
      },
      {
       "who": 0,
       "t": "Thanks! Would you like ___ lemonade?",
       "opts": [
        {
         "t": "some",
         "ok": true,
         "why": "Угощаем — *Would you like some…?* В предложении угостить — *some*."
        },
        {
         "t": "any",
         "why": "Это не вопрос «есть ли?», а угощение. Когда предлагаем, в вопросе стоит *some*, а не any."
        },
        {
         "t": "an",
         "why": "Лимонад — жидкость, его не считаем штуками, *an* с ним не ставят (и an — только перед гласным звуком). Угощаем — *some lemonade*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, please. And can I have ___ biscuits too? I'm really hungry!",
       "opts": [
        {
         "t": "some",
         "ok": true,
         "why": "Просим — *Can I have some…?* В просьбе — *some*."
        },
        {
         "t": "any",
         "why": "Это не вопрос «есть ли?», а просьба. Когда просим, в вопросе стоит *some*, а не any."
        },
        {
         "t": "a",
         "why": "biscuits — мн. ч., *a* с ним не ставят. Просим — *some biscuits*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Sure! And there are ___ sandwiches in the kitchen.",
       "opts": [
        {
         "t": "some",
         "ok": true,
         "why": "Это обычное утверждение «есть несколько бутербродов» — *some*."
        },
        {
         "t": "any",
         "why": "В утверждении any не ставят. «Есть несколько бутербродов» — *some sandwiches*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great! Lucy, have you got ___ photos of your old house?",
       "opts": [
        {
         "t": "any",
         "ok": true,
         "why": "Эмма не просит и не угощает — просто узнаёт, есть ли фото. Такой вопрос — с *any*."
        },
        {
         "t": "some",
         "why": "*some* в вопросе — когда угощаем или просим. Здесь Эмма узнаёт, есть ли фото, — нужно *any*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, I have. Look!"
      }
     ],
     "why": "Would you like *some*…? Can I have *some*…? — угощение и просьба. Have you got *any*…? — вопрос «есть ли?».",
     "retry": {
      "names": [
       "Tom",
       "Mike"
      ],
      "scene": "Майк зашёл к Тому в гости после школы.",
      "lines": [
       {
        "who": 0,
        "t": "Hi, Mike! Come into the kitchen. Would you like ___ orange juice?",
        "opts": [
         {
          "t": "some",
          "ok": true,
          "why": "Угощаем — *Would you like some…?* В предложении угостить — *some*."
         },
         {
          "t": "any",
          "why": "Это не вопрос «есть ли?», а угощение. Когда предлагаем, в вопросе стоит *some*, а не any."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, please! Can I have ___ crisps too?",
        "opts": [
         {
          "t": "some",
          "ok": true,
          "why": "Просим — *Can I have some…?* В просьбе — *some*."
         },
         {
          "t": "any",
          "why": "Это не вопрос «есть ли?», а просьба. Когда просим, в вопросе стоит *some*, а не any."
         },
         {
          "t": "a",
          "why": "crisps — мн. ч., *a* с ним не ставят. Просим — *some crisps*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Of course. And there are ___ apples on the table.",
        "opts": [
         {
          "t": "some",
          "ok": true,
          "why": "Это обычное утверждение «есть несколько яблок» — *some*."
         },
         {
          "t": "any",
          "why": "В утверждении any не ставят. «Есть несколько яблок» — *some apples*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Thanks! Have you got ___ new computer games?",
        "opts": [
         {
          "t": "any",
          "ok": true,
          "why": "Майк не просит и не угощает — просто узнаёт, есть ли игры. Такой вопрос — с *any*."
         },
         {
          "t": "some",
          "why": "*some* в вопросе — когда угощаем или просим. Здесь Майк узнаёт, есть ли игры, — нужно *any*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, I've got two. Let's play!"
       }
      ],
      "why": "Would you like *some*…? Can I have *some*…? — угощение и просьба. Have you got *any*…? — вопрос «есть ли?»."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши some или any",
   "say": "Впиши одно слово.",
   "hint": "Сначала пойми, что за вопрос: угощают, просят — *some*; узнают, есть ли, — *any*.",
   "items": [
    {
     "q": "Would you like ___ pizza, Dad? — Yes, please. Just a small piece.",
     "answers": [
      "some"
     ],
     "why": "Угощаем папу: *Would you like some pizza?*",
     "wrong": [
      {
       "a": [
        "any"
       ],
       "why": "Это не вопрос «есть ли?», а угощение. Когда предлагаем, в вопросе стоит *some*, а не any."
      }
     ],
     "other": "Впиши some или any.",
     "retry": {
      "q": "Would you like ___ cherries? They're from our garden.",
      "answers": [
       "some"
      ],
      "why": "Угощаем вишней: *Would you like some cherries?*",
      "wrong": [
       {
        "a": [
         "any"
        ],
        "why": "Это не вопрос «есть ли?», а угощение. Когда предлагаем, в вопросе стоит *some*, а не any."
       }
      ],
      "other": "Впиши some или any."
     }
    },
    {
     "q": "Excuse me, can I have ___ water, please? — Of course. Here you are.",
     "answers": [
      "some"
     ],
     "why": "Это просьба: *Can I have some water, please?*",
     "wrong": [
      {
       "a": [
        "any"
       ],
       "why": "Это не вопрос «есть ли?», а просьба. Когда просим, в вопросе стоит *some*, а не any."
      }
     ],
     "other": "Впиши some или any.",
     "retry": {
      "q": "Mum, can I have ___ money for the cinema, please?",
      "answers": [
       "some"
      ],
      "why": "Это просьба: *Can I have some money, please?*",
      "wrong": [
       {
        "a": [
         "any"
        ],
        "why": "Это не вопрос «есть ли?», а просьба. Когда просим, в вопросе стоит *some*, а не any."
       }
      ],
      "other": "Впиши some или any."
     }
    },
    {
     "q": "— Have you got ___ sugar? — Yes, there's some in the cupboard.",
     "answers": [
      "any"
     ],
     "why": "Здесь просто узнают, есть ли сахар, — вопрос с *any*.",
     "wrong": [
      {
       "a": [
        "some"
       ],
       "why": "*some* в вопросе — только когда угощаем или просим. Здесь узнают, есть ли сахар, — *any*."
      }
     ],
     "other": "Впиши some или any.",
     "retry": {
      "q": "— Are there ___ shops near your house? — Yes, there's a baker's and a chemist's.",
      "answers": [
       "any"
      ],
      "why": "Здесь просто узнают, есть ли магазины, — вопрос с *any*.",
      "wrong": [
       {
        "a": [
         "some"
        ],
        "why": "*some* в вопросе — только когда угощаем или просим. Здесь узнают, есть ли магазины, — *any*."
       }
      ],
      "other": "Впиши some или any."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "«Несколько» или «немного»?",
   "say": "Разложи карточки по столбикам.",
   "hint": "Если предметы можно посчитать (они во мн. ч.) — «несколько». Если это вещество или еда, которую не считают штуками, — «немного».",
   "items": [
    {
     "cols": [
      "some = «несколько»",
      "some = «немного»"
     ],
     "why": "Перед мн. ч. some — «несколько», перед тем, что не считаем, — «немного».",
     "cards": [
      {
       "t": "some apples",
       "c": 0,
       "why": "apples — мн. ч.: *несколько* яблок."
      },
      {
       "t": "some bread",
       "c": 1,
       "why": "Хлеб не считаем: *немного* хлеба."
      },
      {
       "t": "some books",
       "c": 0,
       "why": "books — мн. ч.: *несколько* книг."
      },
      {
       "t": "some milk",
       "c": 1,
       "why": "Молоко — жидкость: *немного* молока."
      },
      {
       "t": "some friends",
       "c": 0,
       "why": "friends — мн. ч.: *несколько* друзей."
      },
      {
       "t": "some cheese",
       "c": 1,
       "why": "Сыр не считаем штуками: *немного* сыра."
      }
     ],
     "retry": {
      "cols": [
       "some = «несколько»",
       "some = «немного»"
      ],
      "why": "Перед мн. ч. some — «несколько», перед тем, что не считаем, — «немного».",
      "cards": [
       {
        "t": "some eggs",
        "c": 0,
        "why": "eggs — мн. ч.: *несколько* яиц."
       },
       {
        "t": "some sugar",
        "c": 1,
        "why": "Сахар не считаем: *немного* сахара."
       },
       {
        "t": "some shops",
        "c": 0,
        "why": "shops — мн. ч.: *несколько* магазинов."
       },
       {
        "t": "some juice",
        "c": 1,
        "why": "Сок — жидкость: *немного* сока."
       },
       {
        "t": "some pens",
        "c": 0,
        "why": "pens — мн. ч.: *несколько* ручек."
       },
       {
        "t": "some butter",
        "c": 1,
        "why": "Масло не считаем штуками: *немного* масла."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где some — «несколько»?",
   "hint": "«Несколько» — только перед мн. ч. (shops, apples). Перед тем, что не считаем (bread, juice), some — «немного» или не переводится.",
   "items": [
    {
     "task": "Нажми на все *some*, которые переводятся «несколько».",
     "text": "Here we are! This is our new street. There are some nice shops and some cafés here. Let's buy some bread and some apples. Can I have some lemonade?",
     "ok": [
      10,
      14,
      22
     ],
     "notes": {
      "10": "*some nice shops* — мн. ч.: «несколько хороших магазинов».",
      "14": "*some cafés* — мн. ч.: «несколько кафе».",
      "19": "*some bread* — хлеб не считаем: «немного хлеба», не «несколько».",
      "22": "*some apples* — мн. ч.: «несколько яблок».",
      "27": "*some lemonade* — просьба: «Можно мне лимонада?» Здесь some не переводится."
     },
     "why": "some = «несколько» только перед мн. ч.: shops, cafés, apples.",
     "retry": {
      "task": "Нажми на все *some*, которые переводятся «несколько».",
      "text": "This is my new room. There are some posters on the wall and some books on the shelf. There's some juice on my desk. Would you like some juice? I've also got some new games!",
      "ok": [
       7,
       13,
       32
      ],
      "notes": {
       "7": "*some posters* — мн. ч.: «несколько плакатов».",
       "13": "*some books* — мн. ч.: «несколько книг».",
       "19": "*some juice* — сок не считаем: «немного сока», не «несколько».",
       "27": "*Would you like some juice?* — угощение: «Хочешь сока?» some не переводится.",
       "32": "*some new games* — мн. ч.: «несколько новых игр»."
      },
      "why": "some = «несколько» только перед мн. ч.: posters, books, games."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Угости или попроси",
   "say": "Напиши вопрос целиком.",
   "hint": "Угощаем: *Would you like some + еда?* Просим: *Can I have some + еда, please?*",
   "items": [
    {
     "src": "There's some cake on the table.",
     "task": "Угости друга тортом. Начни с Would you like.",
     "answers": [
      "Would you like some cake?"
     ],
     "why": "Угощаем: *Would you like some cake?* — «Хочешь торта?»",
     "wrong": [
      {
       "a": [
        "Would you like any cake?"
       ],
       "why": "Это не вопрос «есть ли?», а угощение. Когда предлагаем, в вопросе стоит *some*, а не any."
      },
      {
       "a": [
        "Would you like a cake?"
       ],
       "why": "*a cake* — это целый торт. Угощаем кусочком — *some cake*."
      }
     ],
     "other": "Начни с Would you like, потом some и cake.",
     "retry": {
      "src": "There are some sandwiches on the plate.",
      "task": "Угости гостя бутербродами. Начни с Would you like.",
      "answers": [
       "Would you like some sandwiches?"
      ],
      "why": "Угощаем: *Would you like some sandwiches?* — «Хотите бутербродов?»",
      "wrong": [
       {
        "a": [
         "Would you like any sandwiches?"
        ],
        "why": "Это не вопрос «есть ли?», а угощение. Когда предлагаем, в вопросе стоит *some*, а не any."
       },
       {
        "a": [
         "Would you like a sandwiches?"
        ],
        "why": "sandwiches — мн. ч., *a* с ним не ставят. Нужно *some sandwiches*."
       }
      ],
      "other": "Начни с Would you like, потом some и sandwiches."
     }
    },
    {
     "src": "I'm thirsty. There's some orange juice in the fridge.",
     "task": "Попроси сока. Начни с Can I have, в конце можно добавить please.",
     "answers": [
      "Can I have some orange juice, please?",
      "Can I have some juice, please?",
      "Can I have some orange juice?",
      "Can I have some juice?"
     ],
     "why": "Просим: *Can I have some orange juice, please?* — «Можно мне апельсинового сока, пожалуйста?»",
     "wrong": [
      {
       "a": [
        "Can I have any orange juice, please?",
        "Can I have any juice, please?"
       ],
       "why": "Это не вопрос «есть ли?», а просьба. Когда просим, в вопросе стоит *some*, а не any."
      },
      {
       "a": [
        "I can have some orange juice, please?",
        "I can have some juice, please?"
       ],
       "why": "В просьбе *Can* идёт первым: *Can I have…?*"
      }
     ],
     "other": "Начни с Can I have, потом some, orange juice и please.",
     "retry": {
      "src": "I'm hungry. There's some pizza in the kitchen.",
      "task": "Попроси пиццы. Начни с Can I have, в конце можно добавить please.",
      "answers": [
       "Can I have some pizza, please?",
       "Can I have some pizza?"
      ],
      "why": "Просим: *Can I have some pizza, please?* — «Можно мне пиццы, пожалуйста?»",
      "wrong": [
       {
        "a": [
         "Can I have any pizza, please?"
        ],
        "why": "Это не вопрос «есть ли?», а просьба. Когда просим, в вопросе стоит *some*, а не any."
       },
       {
        "a": [
         "I can have some pizza, please?"
        ],
        "why": "В просьбе *Can* идёт первым: *Can I have…?*"
       }
      ],
      "other": "Начни с Can I have, потом some, pizza и please."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Угощение и просьба — *some*. Вопрос «есть ли?» — *any*. some + мн. ч. — «несколько», some + вещество — «немного».",
   "items": [
    {
     "q": "Правильно ли составлено предложение или перевод?",
     "rows": [
      {
       "s": "Would you like some tea?",
       "ok": true,
       "why": "Верно: угощаем — *some*.",
       "brief": "угощение — some."
      },
      {
       "s": "Can I have any bread, please?",
       "ok": false,
       "why": "Это просьба — нужно *some*: Can I have some bread, please?",
       "brief": "просьба — some."
      },
      {
       "s": "Have you got any eggs?",
       "ok": true,
       "why": "Верно: просто узнаём, есть ли яйца, — *any*.",
       "brief": "«есть ли?» — any."
      },
      {
       "s": "Would you like any biscuits?",
       "ok": false,
       "why": "Это угощение — нужно *some*: Would you like some biscuits?",
       "brief": "угощение — some."
      },
      {
       "s": "some apples — несколько яблок",
       "ok": true,
       "why": "Верно: apples — мн. ч., some = «несколько».",
       "brief": "мн. ч. — «несколько»."
      },
      {
       "s": "some milk — несколько молока",
       "ok": false,
       "why": "Молоко не считаем: *немного* молока.",
       "brief": "вещество — «немного»."
      }
     ],
     "why": "Would you like some…? Can I have some…? Have you got any…? some apples — несколько, some milk — немного.",
     "retry": {
      "q": "Правильно ли составлено предложение или перевод?",
      "rows": [
       {
        "s": "Can I have some water, please?",
        "ok": true,
        "why": "Верно: просим — *some*.",
        "brief": "просьба — some."
       },
       {
        "s": "Would you like any juice?",
        "ok": false,
        "why": "Это угощение — нужно *some*: Would you like some juice?",
        "brief": "угощение — some."
       },
       {
        "s": "Are there any cafés in your street?",
        "ok": true,
        "why": "Верно: просто узнаём, есть ли кафе, — *any*.",
        "brief": "«есть ли?» — any."
       },
       {
        "s": "Can I have any sandwiches, please?",
        "ok": false,
        "why": "Это просьба — нужно *some*: Can I have some sandwiches, please?",
        "brief": "просьба — some."
       },
       {
        "s": "some cheese — несколько сыра",
        "ok": false,
        "why": "Сыр не считаем штуками: *немного* сыра.",
        "brief": "вещество — «немного»."
       },
       {
        "s": "some pens — несколько ручек",
        "ok": true,
        "why": "Верно: pens — мн. ч., some = «несколько».",
        "brief": "мн. ч. — «несколько»."
       }
      ],
      "why": "Can I have some…? Would you like some…? Are there any…? some pens — несколько, some cheese — немного."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Нажимай на слова по порядку.",
   "hint": "Угощение начинается с *Would you like*, просьба — с *Can I have*. Дальше *some*. Лишнее слово не бери.",
   "items": [
    {
     "ru": "Хочешь лимонада?",
     "words": [
      "would",
      "you",
      "like",
      "some",
      "lemonade"
     ],
     "extra": [
      "any"
     ],
     "answer": "Would you like some lemonade?",
     "why": "Угощаем: *Would you like some lemonade?*",
     "extraWhy": {
      "any": "Это не вопрос «есть ли?», а угощение. Когда предлагаем, в вопросе стоит *some*, а не any."
     },
     "retry": {
      "ru": "Хочешь бутербродов?",
      "words": [
       "would",
       "you",
       "like",
       "some",
       "sandwiches"
      ],
      "extra": [
       "any"
      ],
      "answer": "Would you like some sandwiches?",
      "why": "Угощаем: *Would you like some sandwiches?*",
      "extraWhy": {
       "any": "Это не вопрос «есть ли?», а угощение. Когда предлагаем, в вопросе стоит *some*, а не any."
      }
     }
    },
    {
     "ru": "Можно мне немного сыра, пожалуйста?",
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
      "Please can I have some cheese?"
     ],
     "why": "Просим: *Can I have some cheese, please?*",
     "wrong": [
      {
       "a": "I can have some cheese please",
       "why": "Получилось утверждение «я могу взять». В просьбе *Can* идёт первым: *Can I have…?*"
      }
     ],
     "extraWhy": {
      "any": "Это не вопрос «есть ли?», а просьба. Когда просим, в вопросе стоит *some*, а не any."
     },
     "retry": {
      "ru": "Можно мне воды, пожалуйста?",
      "words": [
       "can",
       "I",
       "have",
       "some",
       "water",
       "please"
      ],
      "extra": [
       "any"
      ],
      "answer": "Can I have some water, please?",
      "alt": [
       "Please can I have some water?"
      ],
      "why": "Просим: *Can I have some water, please?*",
      "wrong": [
       {
        "a": "I can have some water please",
        "why": "Получилось утверждение «я могу взять». В просьбе *Can* идёт первым: *Can I have…?*"
       }
      ],
      "extraWhy": {
       "any": "Это не вопрос «есть ли?», а просьба. Когда просим, в вопросе стоит *some*, а не any."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Угощение — Would you like…? Просьба — Can I have…? А «Есть ли…?» — это другой вопрос.",
   "items": [
    {
     "q": "В трёх вопросах угощают или просят. Какой вопрос лишний?",
     "cards": [
      {
       "t": "Would you like some tea?",
       "why": "Угощение: «Хочешь чаю?» — подходит."
      },
      {
       "t": "Can I have some bread, please?",
       "why": "Просьба: «Можно мне хлеба?» — подходит."
      },
      {
       "t": "Would you like some grapes?",
       "why": "Угощение: «Хочешь винограда?» — подходит."
      },
      {
       "t": "Have you got any milk?",
       "ok": true,
       "why": "Здесь не угощают и не просят, а узнают, есть ли молоко. Поэтому здесь *any*, и этот вопрос лишний."
      }
     ],
     "why": "Угощаем и просим с *some*. Вопрос «есть ли?» — с *any*.",
     "retry": {
      "q": "В трёх вопросах угощают или просят. Какой вопрос лишний?",
      "cards": [
       {
        "t": "Can I have some water, please?",
        "why": "Просьба: «Можно мне воды?» — подходит."
       },
       {
        "t": "Would you like some cake?",
        "why": "Угощение: «Хочешь торта?» — подходит."
       },
       {
        "t": "Can I have some apples, please?",
        "why": "Просьба: «Можно мне яблок?» — подходит."
       },
       {
        "t": "Are there any shops in your street?",
        "ok": true,
        "why": "Здесь не угощают и не просят, а узнают, есть ли магазины. Поэтому здесь *any*, и этот вопрос лишний."
       }
      ],
      "why": "Угощаем и просим с *some*. Вопрос «есть ли?» — с *any*."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди и исправь ошибку",
   "say": "Нажми на слово с ошибкой и выбери правильное.",
   "hint": "Посмотри, угощают тут или просят. Тогда в вопросе нужно *some*.",
   "items": [
    {
     "s": "Would you like any sandwiches, Mrs Green?",
     "bad": 3,
     "fix": [
      "some"
     ],
     "opts": [
      "some",
      "a",
      "an"
     ],
     "why": "Это угощение: *Would you like some sandwiches?*",
     "wrong": [
      {
       "a": [
        "a"
       ],
       "why": "sandwiches — мн. ч., *a* с ним не ставят. Угощаем — *some*."
      },
      {
       "a": [
        "an"
       ],
       "why": "sandwiches — мн. ч., *an* с ним не ставят (и an — только перед гласным звуком). Угощаем — *some*."
      }
     ],
     "pick": {
      "0": "Would you like — верно: так угощают. Ошибка в другом слове."
     },
     "retry": {
      "s": "Would you like any grapes? They're very sweet.",
      "bad": 3,
      "fix": [
       "some"
      ],
      "opts": [
       "some",
       "a",
       "an"
      ],
      "why": "Это угощение: *Would you like some grapes?*",
      "wrong": [
       {
        "a": [
         "a"
        ],
        "why": "grapes — мн. ч., *a* с ним не ставят. Угощаем — *some*."
       },
       {
        "a": [
         "an"
        ],
        "why": "grapes — мн. ч., *an* с ним не ставят (и an — только перед гласным звуком). Угощаем — *some*."
       }
      ],
      "pick": {
       "0": "Would you like — верно: так угощают. Ошибка в другом слове."
      }
     }
    },
    {
     "s": "Mum, can I have any bread, please?",
     "bad": 4,
     "fix": [
      "some"
     ],
     "opts": [
      "some",
      "a",
      "an"
     ],
     "why": "Это просьба: *Can I have some bread, please?*",
     "wrong": [
      {
       "a": [
        "a"
       ],
       "why": "Хлеб не считаем штуками, *a* с ним не ставят. Просим — *some*."
      },
      {
       "a": [
        "an"
       ],
       "why": "Хлеб не считаем штуками, *an* с ним не ставят. Просим — *some*."
      }
     ],
     "pick": {
      "1": "*can I have* — верно: так просят. Ошибка в другом слове."
     },
     "retry": {
      "s": "Excuse me, can I have any biscuits, please?",
      "bad": 5,
      "fix": [
       "some"
      ],
      "opts": [
       "some",
       "a",
       "an"
      ],
      "why": "Это просьба: *Can I have some biscuits, please?*",
      "wrong": [
       {
        "a": [
         "a"
        ],
        "why": "biscuits — мн. ч., *a* с ними не ставят. Просим — *some*."
       },
       {
        "a": [
         "an"
        ],
        "why": "biscuits — мн. ч., *an* с ними не ставят (и an — только перед гласным звуком). Просим — *some*."
       }
      ],
      "pick": {
       "2": "*can I have* — верно: так просят. Ошибка в другом слове."
      }
     }
    }
   ]
  }
 ]
};
