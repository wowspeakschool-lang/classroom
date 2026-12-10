/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-past-simple-regular",
 "grade": 5,
 "group": "10+",
 "module": "Module 9 · Modern living",
 "topic": "Past Simple",
 "title": "Past Simple: правильные глаголы (-ed)",
 "memo": {
  "rule": "*Past Simple* — прошедшее время: что было вчера, на прошлой неделе, два дня назад. Правильный глагол получает окончание *-ed* — одинаково для всех: I, you, he, she, we, they.",
  "table": {
   "title": "Как добавить -ed",
   "head": [
    "Глагол",
    "Что делаем",
    "Пример"
   ],
   "rows": [
    [
     "почти все",
     "+ {o:ed}",
     "play → play{o:ed}\nwatch → watch{o:ed}"
    ],
    [
     "на конце *e*",
     "+ {o:d}",
     "like → like{o:d}\ndance → dance{o:d}"
    ],
    [
     "согласная + *y*",
     "y → {o:ied}",
     "study → stud{o:ied}\ncry → cr{o:ied}"
    ],
    [
     "короткий: согласная–гласная–согласная",
     "удваиваем последнюю букву + {o:ed}",
     "stop → sto{o:pped}\nplan → pla{o:nned}"
    ]
   ]
  },
  "tables": [
   {
    "title": "Когда — слова-подсказки",
    "head": [
     "Подсказка",
     "Пример"
    ],
    "rows": [
     [
      "{p:yesterday}\nвчера",
      "I watch{o:ed} a film {p:yesterday}.\nВчера я смотрел фильм."
     ],
     [
      "{p:last} Sunday / week\nв прошлое воскресенье / на прошлой неделе",
      "We visit{o:ed} Granny {p:last} Sunday.\nМы навестили бабушку в прошлое воскресенье."
     ],
     [
      "two days {p:ago}\nдва дня назад",
      "She call{o:ed} me two days {p:ago}.\nОна звонила мне два дня назад."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Yesterday we play football.",
    "good": "Yesterday we played football.",
    "why": "*yesterday* — прошлое, нужно *-ed*."
   },
   {
    "bad": "She studyed for the test.",
    "good": "She studied for the test.",
    "why": "Согласная + *y* → *ied*."
   },
   {
    "bad": "The bus stoped here.",
    "good": "The bus stopped here.",
    "why": "*stop* — короткий, *p* удваиваем."
   }
  ],
  "remember": "Было в прошлом → глагол + {o:ed}. Форма одна для всех: I play{o:ed}, he play{o:ed}, they play{o:ed}.",
  "note": "Гласная + *y* — просто +ed: play → played, enjoy → enjoyed, stay → stayed.",
  "examples": [
   {
    "en": "We visited the museum last Saturday.",
    "ru": "В прошлую субботу мы ходили в музей."
   },
   {
    "en": "I watched a great film yesterday.",
    "ru": "Вчера я посмотрел отличный фильм."
   },
   {
    "en": "The film started two hours ago.",
    "ru": "Фильм начался два часа назад."
   },
   {
    "en": "She tidied her room last night.",
    "ru": "Вчера вечером она убрала свою комнату."
   },
   {
    "en": "The bus stopped near the cinema.",
    "ru": "Автобус остановился около кинотеатра."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Как пишется с -ed?",
   "say": "Разложи глаголы: как из них получить прошедшее время?",
   "hint": "На *-e* → +d. Согласная + *y* → ied (а гласная + y → просто +ed). Короткий глагол «согласная–гласная–согласная» → удвоить последнюю букву.",
   "items": [
    {
     "cols": [
      "*+ ed*",
      "*+ d*",
      "*y → ied*",
      "*удвоить + ed*"
     ],
     "why": "+ed — почти все; +d — на -e; согласная + y → ied; короткий глагол согласная–гласная–согласная — удваиваем последнюю букву.",
     "cards": [
      {
       "t": "watch",
       "c": 0,
       "why": "watch → watch*ed*."
      },
      {
       "t": "play",
       "c": 0,
       "why": "Перед y гласная (a) → просто +ed: play*ed*."
      },
      {
       "t": "like",
       "c": 1,
       "why": "Кончается на -e → +d: like*d*."
      },
      {
       "t": "dance",
       "c": 1,
       "why": "Кончается на -e → +d: dance*d*."
      },
      {
       "t": "study",
       "c": 2,
       "why": "Согласная d + y → stud*ied*."
      },
      {
       "t": "cry",
       "c": 2,
       "why": "Согласная r + y → cr*ied*."
      },
      {
       "t": "stop",
       "c": 3,
       "why": "stop кончается на t-o-p: согласная–гласная–согласная → sto*pped*."
      },
      {
       "t": "plan",
       "c": 3,
       "why": "Короткий: согласная–гласная–согласная → pla*nned*."
      }
     ],
     "retry": {
      "cols": [
       "*+ ed*",
       "*+ d*",
       "*y → ied*",
       "*удвоить + ed*"
      ],
      "why": "+ed — почти все; +d — на -e; согласная + y → ied; короткий глагол согласная–гласная–согласная — удваиваем последнюю букву.",
      "cards": [
       {
        "t": "walk",
        "c": 0,
        "why": "walk → walk*ed*."
       },
       {
        "t": "enjoy",
        "c": 0,
        "why": "Перед y гласная (o) → просто +ed: enjoy*ed*."
       },
       {
        "t": "love",
        "c": 1,
        "why": "Кончается на -e → +d: love*d*."
       },
       {
        "t": "arrive",
        "c": 1,
        "why": "Кончается на -e → +d: arrive*d*."
       },
       {
        "t": "tidy",
        "c": 2,
        "why": "Согласная d + y → tid*ied*."
       },
       {
        "t": "carry",
        "c": 2,
        "why": "Согласная r + y → carr*ied*."
       },
       {
        "t": "shop",
        "c": 3,
        "why": "Короткий: согласная–гласная–согласная → sho*pped*."
       },
       {
        "t": "chat",
        "c": 3,
        "why": "Короткий: согласная–гласная–согласная → cha*tted*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "Подсказки прошлого — *yesterday, last …, … ago*. Тогда глагол с *-ed*, одинаково для всех.",
   "items": [
    {
     "q": "We ___ basketball yesterday.",
     "opts": [
      {
       "t": "played",
       "ok": true,
       "why": "*yesterday* — прошлое → play*ed*."
      },
      {
       "t": "play",
       "why": "*yesterday* — это прошлое, нужно *played*."
      },
      {
       "t": "plays",
       "why": "-s — для настоящего времени с he/she/it. Тут прошлое: *played*."
      }
     ],
     "retry": {
      "q": "My sister ___ her room last Saturday.",
      "opts": [
       {
        "t": "cleaned",
        "ok": true,
        "why": "*last Saturday* — прошлое → clean*ed*."
       },
       {
        "t": "cleans",
        "why": "-s — для настоящего времени. *last Saturday* — прошлое: *cleaned*."
       },
       {
        "t": "clean",
        "why": "*last Saturday* — это прошлое, нужно *cleaned*."
       }
      ]
     }
    },
    {
     "q": "The film ___ two hours ago.",
     "opts": [
      {
       "t": "started",
       "ok": true,
       "why": "*two hours ago* — «два часа назад», прошлое → start*ed*."
      },
      {
       "t": "starts",
       "why": "*ago* — «назад», это прошлое: *started*."
      },
      {
       "t": "start",
       "why": "*ago* — «назад», это прошлое: *started*."
      }
     ],
     "retry": {
      "q": "They ___ to the radio an hour ago.",
      "opts": [
       {
        "t": "listened",
        "ok": true,
        "why": "*an hour ago* — «час назад», прошлое → listen*ed*."
       },
       {
        "t": "listen",
        "why": "*ago* — «назад», это прошлое: *listened*."
       },
       {
        "t": "listens",
        "why": "-s — для настоящего времени с he/she/it. Тут прошлое: *listened*."
       }
      ]
     }
    },
    {
     "q": "Tom ___ hard for his test last week.",
     "opts": [
      {
       "t": "studied",
       "ok": true,
       "why": "Согласная + y → *ied*: stud*ied*."
      },
      {
       "t": "studyed",
       "why": "После согласной d буква y меняется на i: *studied*."
      },
      {
       "t": "study",
       "why": "*last week* — прошлое, нужно *studied*."
      }
     ],
     "retry": {
      "q": "The baby ___ all night.",
      "opts": [
       {
        "t": "cried",
        "ok": true,
        "why": "Согласная + y → *ied*: cr*ied*."
       },
       {
        "t": "cryed",
        "why": "После согласной r буква y меняется на i: *cried*."
       },
       {
        "t": "cry",
        "why": "С the baby без окончания нельзя, а речь о прошлом — нужно *cried*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь глагол в прошедшее время",
   "say": "Напиши глагол из скобок в прошедшем времени.",
   "hint": "Почти все: +ed. На -e: +d. Согласная + y → ied. Короткий «согласная–гласная–согласная» — удвоить последнюю букву.",
   "items": [
    {
     "q": "Yesterday we ___ (watch) a comedy at the cinema.",
     "answers": [
      "watched"
     ],
     "why": "watch → watch*ed*.",
     "wrong": [
      {
       "a": [
        "watch"
       ],
       "why": "*Yesterday* — прошлое, добавь *-ed*: watched."
      },
      {
       "a": [
        "watchd"
       ],
       "why": "watch не кончается на -e, поэтому +ed: *watched*."
      }
     ],
     "other": "Добавь к глаголу окончание прошедшего времени.",
     "retry": {
      "q": "Last night I ___ (listen) to music.",
      "answers": [
       "listened"
      ],
      "why": "listen → listen*ed*.",
      "wrong": [
       {
        "a": [
         "listen"
        ],
        "why": "*Last night* — прошлое, добавь *-ed*: listened."
       },
       {
        "a": [
         "listend"
        ],
        "why": "listen не кончается на -e, поэтому +ed: *listened*."
       }
      ],
      "other": "Добавь к глаголу окончание прошедшего времени."
     }
    },
    {
     "q": "The bus ___ (stop) outside the museum ten minutes ago.",
     "answers": [
      "stopped"
     ],
     "why": "stop — короткий (согласная–гласная–согласная) → удваиваем p: sto*pped*.",
     "wrong": [
      {
       "a": [
        "stoped"
       ],
       "why": "stop — короткий глагол: последнюю p удваиваем: *stopped*."
      },
      {
       "a": [
        "stop"
       ],
       "why": "*ago* — прошлое, нужно *stopped*."
      }
     ],
     "other": "Глагол короткий — посмотри, что происходит с последней буквой.",
     "retry": {
      "q": "We ___ (shop) for presents last Saturday.",
      "answers": [
       "shopped"
      ],
      "why": "shop — короткий (согласная–гласная–согласная) → удваиваем p: sho*pped*.",
      "wrong": [
       {
        "a": [
         "shoped"
        ],
        "why": "shop — короткий глагол: последнюю p удваиваем: *shopped*."
       },
       {
        "a": [
         "shop"
        ],
        "why": "*last Saturday* — прошлое, нужно *shopped*."
       }
      ],
      "other": "Глагол короткий — посмотри, что происходит с последней буквой."
     }
    },
    {
     "q": "My brother ___ (try) to make a pizza yesterday.",
     "answers": [
      "tried"
     ],
     "why": "Согласная + y → *ied*: tr*ied*.",
     "wrong": [
      {
       "a": [
        "tryed"
       ],
       "why": "После согласной r буква y меняется на i: *tried*."
      },
      {
       "a": [
        "try"
       ],
       "why": "*yesterday* — прошлое, нужно *tried*."
      }
     ],
     "other": "Глагол кончается на согласную + y.",
     "retry": {
      "q": "She ___ (carry) the heavy bags home last night.",
      "answers": [
       "carried"
      ],
      "why": "Согласная + y → *ied*: carr*ied*.",
      "wrong": [
       {
        "a": [
         "carryed"
        ],
        "why": "После согласной r буква y меняется на i: *carried*."
       },
       {
        "a": [
         "carry"
        ],
        "why": "*last night* — прошлое, нужно *carried*."
       }
      ],
      "other": "Глагол кончается на согласную + y."
     }
    },
    {
     "q": "We ___ (dance) at the party last Friday.",
     "answers": [
      "danced"
     ],
     "why": "dance кончается на -e → +d: dance*d*.",
     "wrong": [
      {
       "a": [
        "danceed"
       ],
       "why": "dance уже кончается на -e — добавляем только *d*: danced."
      },
      {
       "a": [
        "dance"
       ],
       "why": "*last Friday* — прошлое, нужно *danced*."
      }
     ],
     "other": "Глагол кончается на -e.",
     "retry": {
      "q": "Lucy ___ (love) the film yesterday.",
      "answers": [
       "loved"
      ],
      "why": "love кончается на -e → +d: love*d*.",
      "wrong": [
       {
        "a": [
         "loveed"
        ],
        "why": "love уже кончается на -e — добавляем только *d*: loved."
       },
       {
        "a": [
         "loves"
        ],
        "why": "*yesterday* — прошлое, нужно *loved*."
       }
      ],
      "other": "Глагол кончается на -e."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди глаголы в прошедшем времени",
   "hint": "Ищи глаголы с окончанием *-ed* / *-d*. Слова yesterday, last, ago — подсказки, но не глаголы.",
   "items": [
    {
     "task": "Нажми на все глаголы в прошедшем времени.",
     "text": "Last Saturday Kate and her friends visited the new cinema. They watched an action film. The film started at five and finished at seven. Kate loved it!",
     "ok": [
      6,
      11,
      17,
      21,
      25
     ],
     "notes": {
      "0": "*Last* — подсказка прошлого, но это не глагол.",
      "1": "*Saturday* — день недели, не глагол.",
      "14": "*film* — это предмет, не глагол.",
      "26": "*it* — «его», не глагол."
     },
     "why": "visited, watched, started, finished, loved — глаголы с -ed / -d.",
     "retry": {
      "task": "Нажми на все глаголы в прошедшем времени.",
      "text": "Yesterday Tom tidied his room. Then he played computer games with his brother. They stopped at nine and Tom cooked dinner. Mum smiled!",
      "ok": [
       2,
       7,
       14,
       19,
       22
      ],
      "notes": {
       "0": "*Yesterday* — подсказка прошлого, но это не глагол.",
       "9": "*games* — это предмет, не глагол.",
       "20": "*dinner* — это ужин, не глагол.",
       "5": "*Then* — «потом», не глагол."
      },
      "why": "tidied, played, stopped, cooked, smiled — глаголы с -ed / -d."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как прошли выходные?",
   "say": "Выбери глагол в каждой реплике с пропуском.",
   "hint": "Было в прошлом → глагол + *-ed*. Не забывай про правила: +d, ied, удвоение.",
   "items": [
    {
     "names": [
      "Jack",
      "Emma"
     ],
     "scene": "Понедельник. Джек и Эмма рассказывают, как провели выходные.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Emma! How was your weekend?"
      },
      {
       "who": 1,
       "t": "Great! On Saturday I ___ my cousins.",
       "opts": [
        {
         "t": "visited",
         "ok": true,
         "why": "Суббота прошла → visit*ed*."
        },
        {
         "t": "visit",
         "why": "Речь о прошлой субботе — нужно *visited*."
        },
        {
         "t": "visitted",
         "why": "visit — не короткий глагол, t не удваиваем: *visited*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! I ___ at home and watched films.",
       "opts": [
        {
         "t": "stayed",
         "ok": true,
         "why": "Перед y гласная (a) → просто +ed: stay*ed*."
        },
        {
         "t": "staied",
         "why": "Перед y гласная a, поэтому y не меняем: *stayed*."
        },
        {
         "t": "stay",
         "why": "Джек рассказывает о прошлых выходных — нужно *stayed*."
        }
       ]
      },
      {
       "who": 1,
       "t": "On Sunday Dad and I ___ for a new bike.",
       "opts": [
        {
         "t": "shopped",
         "ok": true,
         "why": "shop — короткий глагол → удваиваем p: sho*pped*."
        },
        {
         "t": "shoped",
         "why": "shop — короткий глагол: p удваиваем: *shopped*."
        },
        {
         "t": "shop",
         "why": "Воскресенье прошло — нужно *shopped*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Lucky you! My mum and I ___ a cake for Granny.",
       "opts": [
        {
         "t": "baked",
         "ok": true,
         "why": "bake кончается на -e → +d: bake*d*."
        },
        {
         "t": "bakeed",
         "why": "bake уже кончается на -e — добавляем только d: *baked*."
        },
        {
         "t": "bakes",
         "why": "-s — для настоящего времени с he/she/it. Тут прошлое: *baked*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Mmm! I love cakes!"
      }
     ],
     "why": "visited, stayed, shopped, baked — прошедшее время правильных глаголов.",
     "retry": {
      "names": [
       "Mia",
       "Sam"
      ],
      "scene": "Понедельник. Мия и Сэм рассказывают, как провели выходные.",
      "lines": [
       {
        "who": 0,
        "t": "Hi, Sam! How was your weekend?"
       },
       {
        "who": 1,
        "t": "Busy! On Saturday I ___ my granny in the garden.",
        "opts": [
         {
          "t": "helped",
          "ok": true,
          "why": "Суббота прошла → help*ed*."
         },
         {
          "t": "help",
          "why": "Речь о прошлой субботе — нужно *helped*."
         },
         {
          "t": "helpped",
          "why": "help — не удваиваем: в конце две согласные (l, p). Правильно *helped*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Nice! I ___ computer games all day.",
        "opts": [
         {
          "t": "played",
          "ok": true,
          "why": "Перед y гласная (a) → просто +ed: play*ed*."
         },
         {
          "t": "plaied",
          "why": "Перед y гласная a, поэтому y не меняем: *played*."
         },
         {
          "t": "play",
          "why": "Мия рассказывает о прошлых выходных — нужно *played*."
         }
        ]
       },
       {
        "who": 1,
        "t": "On Sunday Dad and I ___ in the park.",
        "opts": [
         {
          "t": "jogged",
          "ok": true,
          "why": "jog — короткий глагол → удваиваем g: jo*gged*."
         },
         {
          "t": "joged",
          "why": "jog — короткий глагол: g удваиваем: *jogged*."
         },
         {
          "t": "jog",
          "why": "Воскресенье прошло — нужно *jogged*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! My sister and I ___ for our English test.",
        "opts": [
         {
          "t": "studied",
          "ok": true,
          "why": "Согласная + y → ied: stud*ied*."
         },
         {
          "t": "studyed",
          "why": "После согласной d буква y меняется на i: *studied*."
         },
         {
          "t": "studies",
          "why": "-es — для настоящего времени с he/she/it. Тут прошлое: *studied*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Good luck with the test!"
       }
      ],
      "why": "helped, played, jogged, studied — прошедшее время правильных глаголов."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Удваиваем последнюю букву, только если глагол короткий и кончается на «согласная–гласная–согласная»: stop, plan.",
   "items": [
    {
     "q": "У трёх глаголов в прошедшем времени последняя буква удваивается. Какой лишний?",
     "cards": [
      {
       "t": "stop",
       "why": "stop → sto*pped*. Подходит."
      },
      {
       "t": "shop",
       "why": "shop → sho*pped*. Подходит."
      },
      {
       "t": "plan",
       "why": "plan → pla*nned*. Подходит."
      },
      {
       "t": "play",
       "ok": true,
       "why": "play → play*ed*: перед y гласная, ничего не удваиваем. Это лишнее."
      }
     ],
     "why": "stopped, shopped, planned — с удвоением; played — без.",
     "retry": {
      "q": "У трёх глаголов в прошедшем времени последняя буква удваивается. Какой лишний?",
      "cards": [
       {
        "t": "chat",
        "why": "chat → cha*tted*. Подходит."
       },
       {
        "t": "drop",
        "why": "drop → dro*pped*. Подходит."
       },
       {
        "t": "jog",
        "why": "jog → jo*gged*. Подходит."
       },
       {
        "t": "cook",
        "ok": true,
        "why": "cook → cook*ed*: перед k две гласные (oo), ничего не удваиваем. Это лишнее."
       }
      ],
      "why": "chatted, dropped, jogged — с удвоением; cooked — без."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Это было вчера",
   "say": "Перепиши предложение целиком. Yesterday можно поставить в начало или в конец.",
   "hint": "Вместо *every day* поставь *yesterday*, а глагол — в прошедшее время с *-ed*. -s в прошедшем времени не нужно.",
   "items": [
    {
     "src": "I play tennis every day.",
     "task": "Расскажи, что было вчера: вместо every day — yesterday.",
     "answers": [
      "I played tennis yesterday.",
      "Yesterday I played tennis."
     ],
     "why": "play → play*ed*.",
     "wrong": [
      {
       "a": [
        "I play tennis yesterday.",
        "Yesterday I play tennis."
       ],
       "why": "*yesterday* — прошлое, нужно *played*."
      },
      {
       "a": [
        "I plaied tennis yesterday.",
        "Yesterday I plaied tennis."
       ],
       "why": "Перед y гласная — y не меняем: *played*."
      }
     ],
     "other": "Поменяй every day на yesterday и поставь глагол в прошедшее время.",
     "retry": {
      "src": "We watch cartoons every day.",
      "task": "Расскажи, что было вчера: вместо every day — yesterday.",
      "answers": [
       "We watched cartoons yesterday.",
       "Yesterday we watched cartoons."
      ],
      "why": "watch → watch*ed*.",
      "wrong": [
       {
        "a": [
         "We watch cartoons yesterday.",
         "Yesterday we watch cartoons."
        ],
        "why": "*yesterday* — прошлое, нужно *watched*."
       }
      ],
      "other": "Поменяй every day на yesterday и поставь глагол в прошедшее время."
     }
    },
    {
     "src": "She tidies her room every day.",
     "task": "Расскажи, что было вчера: вместо every day — yesterday.",
     "answers": [
      "She tidied her room yesterday.",
      "Yesterday she tidied her room."
     ],
     "why": "tidy → tid*ied*; -s в прошедшем не нужно.",
     "wrong": [
      {
       "a": [
        "She tidyed her room yesterday.",
        "Yesterday she tidyed her room."
       ],
       "why": "После согласной d буква y меняется на i: *tidied*."
      },
      {
       "a": [
        "She tidies her room yesterday.",
        "Yesterday she tidies her room."
       ],
       "why": "*yesterday* — прошлое, нужно *tidied*."
      }
     ],
     "other": "Поменяй every day на yesterday и поставь глагол в прошедшее время.",
     "retry": {
      "src": "He studies English every day.",
      "task": "Расскажи, что было вчера: вместо every day — yesterday.",
      "answers": [
       "He studied English yesterday.",
       "Yesterday he studied English."
      ],
      "why": "study → stud*ied*; -es в прошедшем не нужно.",
      "wrong": [
       {
        "a": [
         "He studyed English yesterday.",
         "Yesterday he studyed English."
        ],
        "why": "После согласной d буква y меняется на i: *studied*."
       },
       {
        "a": [
         "He studies English yesterday.",
         "Yesterday he studies English."
        ],
        "why": "*yesterday* — прошлое, нужно *studied*."
       }
      ],
      "other": "Поменяй every day на yesterday и поставь глагол в прошедшее время."
     }
    },
    {
     "src": "The bus stops here every day.",
     "task": "Расскажи, что было вчера: вместо every day — yesterday.",
     "answers": [
      "The bus stopped here yesterday.",
      "Yesterday the bus stopped here."
     ],
     "why": "stop → sto*pped*; -s в прошедшем не нужно.",
     "wrong": [
      {
       "a": [
        "The bus stoped here yesterday.",
        "Yesterday the bus stoped here."
       ],
       "why": "stop — короткий глагол: p удваиваем: *stopped*."
      },
      {
       "a": [
        "The bus stops here yesterday.",
        "Yesterday the bus stops here."
       ],
       "why": "*yesterday* — прошлое, нужно *stopped*."
      }
     ],
     "other": "Поменяй every day на yesterday и поставь глагол в прошедшее время.",
     "retry": {
      "src": "My dad jogs in the park every day.",
      "task": "Расскажи, что было вчера: вместо every day — yesterday.",
      "answers": [
       "My dad jogged in the park yesterday.",
       "Yesterday my dad jogged in the park."
      ],
      "why": "jog → jo*gged*; -s в прошедшем не нужно.",
      "wrong": [
       {
        "a": [
         "My dad joged in the park yesterday.",
         "Yesterday my dad joged in the park."
        ],
        "why": "jog — короткий глагол: g удваиваем: *jogged*."
       },
       {
        "a": [
         "My dad jogs in the park yesterday.",
         "Yesterday my dad jogs in the park."
        ],
        "why": "*yesterday* — прошлое, нужно *jogged*."
       }
      ],
      "other": "Поменяй every day на yesterday и поставь глагол в прошедшее время."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Есть yesterday, last, ago — глагол должен быть с *-ed*. Проверь правописание: +d, ied, удвоение.",
   "items": [
    {
     "q": "Правильно ли написано предложение?",
     "rows": [
      {
       "s": "We watched a cartoon yesterday.",
       "ok": true,
       "why": "Здесь всё верно: watch → *watched*.",
       "brief": "watch → watched."
      },
      {
       "s": "She studyed for her test.",
       "ok": false,
       "why": "Согласная + y → ied: She *studied* for her test.",
       "brief": "study → studied."
      },
      {
       "s": "They danced at the party last night.",
       "ok": true,
       "why": "Здесь всё верно: dance → *danced* (только +d).",
       "brief": "dance → danced."
      },
      {
       "s": "The car stoped at the cinema.",
       "ok": false,
       "why": "stop — короткий глагол, p удваиваем: The car *stopped* at the cinema.",
       "brief": "stop → stopped."
      },
      {
       "s": "I play football two days ago.",
       "ok": false,
       "why": "*two days ago* — прошлое: I *played* football two days ago.",
       "brief": "ago → played."
      },
      {
       "s": "Tom enjoyed the film.",
       "ok": true,
       "why": "Здесь всё верно: перед y гласная — просто +ed: *enjoyed*.",
       "brief": "enjoy → enjoyed."
      }
     ],
     "why": "Прошлое → -ed; на -e → +d; согласная + y → ied; короткий глагол — удвоение.",
     "retry": {
      "q": "Правильно ли написано предложение?",
      "rows": [
       {
        "s": "My mum cooked dinner last night.",
        "ok": true,
        "why": "Здесь всё верно: cook → *cooked*.",
        "brief": "cook → cooked."
       },
       {
        "s": "He cryed at the sad film.",
        "ok": false,
        "why": "Согласная + y → ied: He *cried* at the sad film.",
        "brief": "cry → cried."
       },
       {
        "s": "We played in the snow yesterday.",
        "ok": true,
        "why": "Здесь всё верно: перед y гласная — просто +ed: *played*.",
        "brief": "play → played."
       },
       {
        "s": "She planed a party last week.",
        "ok": false,
        "why": "plan — короткий глагол, n удваиваем: She *planned* a party last week.",
        "brief": "plan → planned."
       },
       {
        "s": "We visit the zoo last Sunday.",
        "ok": false,
        "why": "*last Sunday* — прошлое: We *visited* the zoo last Sunday.",
        "brief": "last Sunday → visited."
       },
       {
        "s": "They liked the music.",
        "ok": true,
        "why": "Здесь всё верно: like → *liked* (только +d).",
        "brief": "like → liked."
       }
      ],
      "why": "Прошлое → -ed; на -e → +d; согласная + y → ied; короткий глагол — удвоение."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "Нажми на неверное слово и напиши правильное.",
   "hint": "Проверь глагол: есть ли *-ed* и правильно ли он написан (+d, ied, удвоение).",
   "items": [
    {
     "s": "Yesterday we visit the new art gallery.",
     "bad": 2,
     "fix": [
      "visited"
     ],
     "why": "*Yesterday* — прошлое: visit*ed*.",
     "wrong": [
      {
       "a": [
        "visitted"
       ],
       "why": "visit — не короткий глагол, t не удваиваем: *visited*."
      }
     ],
     "pick": {
      "0": "*Yesterday* — верно: это подсказка, что нужно прошедшее время."
     },
     "retry": {
      "s": "Last week my dad wash his car.",
      "bad": 4,
      "fix": [
       "washed"
      ],
      "why": "*Last week* — прошлое: wash*ed*.",
      "wrong": [
       {
        "a": [
         "washd"
        ],
        "why": "wash не кончается на -e, поэтому +ed: *washed*."
       }
      ],
      "pick": {
       "0": "*Last* — верно: last week — подсказка прошлого."
      }
     }
    },
    {
     "s": "Kate tryed on a new dress last Saturday.",
     "bad": 1,
     "fix": [
      "tried"
     ],
     "why": "Согласная + y → ied: tr*ied*.",
     "wrong": [
      {
       "a": [
        "tryied"
       ],
       "why": "y меняется на i, а не остаётся: *tried*."
      }
     ],
     "pick": {
      "4": "*new* — верно, ошибка в глаголе."
     },
     "retry": {
      "s": "The baby cryed all night.",
      "bad": 2,
      "fix": [
       "cried"
      ],
      "why": "Согласная + y → ied: cr*ied*.",
      "wrong": [
       {
        "a": [
         "cryied"
        ],
        "why": "y меняется на i, а не остаётся: *cried*."
       }
      ],
      "pick": {
       "0": "*The* — верно, ошибка в глаголе."
      }
     }
    },
    {
     "s": "We shoped for presents yesterday.",
     "bad": 1,
     "fix": [
      "shopped"
     ],
     "why": "shop — короткий глагол, p удваиваем: sho*pped*.",
     "wrong": [
      {
       "a": [
        "shop"
       ],
       "why": "*yesterday* — прошлое, нужно *shopped*."
      }
     ],
     "pick": {
      "4": "*yesterday* — верно: подсказка прошлого."
     },
     "retry": {
      "s": "The bus stoped near our school.",
      "bad": 2,
      "fix": [
       "stopped"
      ],
      "why": "stop — короткий глагол, p удваиваем: sto*pped*.",
      "wrong": [
       {
        "a": [
         "stop"
        ],
        "why": "Речь о прошлом — нужно *stopped*."
       }
      ],
      "pick": {
       "3": "*near* — верно, ошибка в глаголе."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Сначала кто, потом глагол с *-ed*, в конце — когда (yesterday, last night, … ago).",
   "items": [
    {
     "ru": "Мы смотрели комедию вчера вечером.",
     "words": [
      "we",
      "watched",
      "a",
      "comedy",
      "last",
      "night"
     ],
     "extra": [
      "watch"
     ],
     "answer": "We watched a comedy last night.",
     "alt": [
      "Last night we watched a comedy."
     ],
     "why": "*last night* — прошлое → *watched*.",
     "extraWhy": {
      "watch": "*last night* — прошлое, нужно *watched*, а не watch."
     },
     "retry": {
      "ru": "Они играли в футбол в прошлую субботу.",
      "words": [
       "they",
       "played",
       "football",
       "last",
       "Saturday"
      ],
      "extra": [
       "play"
      ],
      "answer": "They played football last Saturday.",
      "alt": [
       "Last Saturday they played football."
      ],
      "why": "*last Saturday* — прошлое → *played*.",
      "extraWhy": {
       "play": "*last Saturday* — прошлое, нужно *played*, а не play."
      }
     }
    },
    {
     "ru": "Фильм начался десять минут назад.",
     "words": [
      "the",
      "film",
      "started",
      "ten",
      "minutes",
      "ago"
     ],
     "extra": [
      "starts"
     ],
     "answer": "The film started ten minutes ago.",
     "why": "*ago* — «назад», прошлое → *started*.",
     "extraWhy": {
      "starts": "*ago* — «назад», прошлое: нужно *started*."
     },
     "retry": {
      "ru": "Мы приехали в парк час назад.",
      "words": [
       "we",
       "arrived",
       "at",
       "the",
       "park",
       "an",
       "hour",
       "ago"
      ],
      "extra": [
       "arrive"
      ],
      "answer": "We arrived at the park an hour ago.",
      "why": "*ago* — «назад», прошлое → *arrived*.",
      "extraWhy": {
       "arrive": "*ago* — «назад», прошлое: нужно *arrived*."
      }
     }
    }
   ]
  }
 ]
};
