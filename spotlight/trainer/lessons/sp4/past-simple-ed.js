/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-past-simple-ed",
 "grade": 4,
 "group": "7-9",
 "module": "Module 6 · Tell the tale!",
 "topic": "Past Simple",
 "title": "-ed: как писать и как произносить",
 "memo": {
  "rule": "Обычно к глаголу просто прибавляем {o:-ed}. Но смотри на *конец слова* — иногда пишем чуть иначе. А звучит {o:-ed} по-разному: «т», «д» или «ид».",
  "table": {
   "title": "Как писать",
   "head": [
    "Слово кончается",
    "Как пишем"
   ],
   "rows": [
    [
     "обычно",
     "+ {o:ed}\nwalk → walk{o:ed}\nplay → play{o:ed}"
    ],
    [
     "на {p:e}",
     "+ только {o:d}\ndance → dance{o:d}\nlike → like{o:d}"
    ],
    [
     "согласная + {p:y}",
     "{p:y} → {o:ied}\nstudy → stud{o:ied}\ntry → tr{o:ied}"
    ],
    [
     "на {p:l}",
     "{p:l} пишем два раза\ntravel → travel{o:led}"
    ],
    [
     "короткое слово,\nна конце: согласная,\nгласная, согласная",
     "последнюю букву — два раза\nstop → stop{o:ped}\nplan → plan{o:ned}"
    ]
   ]
  },
  "tables": [
   {
    "title": "Как произносить",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{p:«ид»} /ɪd/\nпосле *t, d*",
      "want{o:ed} «вонтид»\nstart{o:ed} «стартид»"
     ],
     [
      "{b:«т»} /t/\nпосле *p, k, f, s, sh, ch*",
      "jump{o:ed} «джампт»\nwalk{o:ed} «уокт»"
     ],
     [
      "{g:«д»} /d/\nпосле всех остальных звуков",
      "play{o:ed} «плэйд»\nclean{o:ed} «клиинд»"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "danceed",
    "good": "danced",
    "why": "*e* на конце уже есть — добавляем только *d*."
   },
   {
    "bad": "studyed",
    "good": "studied",
    "why": "Перед *y* согласная — *y* меняем на *i*."
   },
   {
    "bad": "stoped",
    "good": "stopped",
    "why": "Короткое слово: *p* пишем два раза."
   }
  ],
  "remember": "Лишний слог «{p:ид}» слышим *только после t и d*: want{o:ed}, start{o:ed}. В остальных словах {o:-ed} — просто «т» или «д».",
  "note": "play → play{o:ed}: перед *y* гласная *a*, поэтому *y* не меняем.",
  "examples": [
   {
    "en": "The hare stopped under a tree.",
    "ru": "Заяц остановился под деревом."
   },
   {
    "en": "Lulu danced at the party.",
    "ru": "Лулу танцевала на празднике."
   },
   {
    "en": "Larry studied English yesterday.",
    "ru": "Ларри вчера учил английский."
   },
   {
    "en": "The tortoise wanted to win the race.",
    "ru": "Черепаха хотела выиграть гонку."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Соедини пары",
   "say": "Найди для каждого глагола его форму с -ed.",
   "hint": "Посмотри на конец слова: *e*, *y*, *l* или короткое слово — пишем по-особому.",
   "items": [
    {
     "pairs": [
      {
       "l": "dance",
       "r": "danced",
       "why": "На конце *e* — добавляем только *d*: danced."
      },
      {
       "l": "study",
       "r": "studied",
       "why": "Перед *y* согласная *d* — *y* меняем на *i*: studied."
      },
      {
       "l": "stop",
       "r": "stopped",
       "why": "Короткое слово на «согласная, гласная, согласная» — *p* два раза: stopped."
      },
      {
       "l": "travel",
       "r": "travelled",
       "why": "На конце *l* — пишем его два раза: travelled."
      },
      {
       "l": "play",
       "r": "played",
       "why": "Перед *y* гласная *a* — *y* не меняем: played."
      },
      {
       "l": "clap",
       "r": "clapped",
       "why": "Короткое слово на «согласная, гласная, согласная» — *p* два раза: clapped."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "like",
        "r": "liked",
        "why": "На конце *e* — добавляем только *d*: liked."
       },
       {
        "l": "try",
        "r": "tried",
        "why": "Перед *y* согласная *r* — *y* меняем на *i*: tried."
       },
       {
        "l": "plan",
        "r": "planned",
        "why": "Короткое слово на «согласная, гласная, согласная» — *n* два раза: planned."
       },
       {
        "l": "stay",
        "r": "stayed",
        "why": "Перед *y* гласная *a* — *y* не меняем: stayed."
       },
       {
        "l": "cook",
        "r": "cooked",
        "why": "Обычное слово — просто *+ed*: cooked."
       },
       {
        "l": "smile",
        "r": "smiled",
        "why": "На конце *e* — добавляем только *d*: smiled."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Как звучит -ed?",
   "say": "Скажи слово вслух и разложи по столбикам.",
   "hint": "«ид» — только после *t* и *d*. После *p, k, s, sh, ch* — «т». После остальных звуков — «д».",
   "items": [
    {
     "cols": [
      "{b:«т»}",
      "{g:«д»}",
      "{p:«ид»}"
     ],
     "why": "«ид» — после t и d (wanted). «т» — после p, k, s, sh, ch (jumped). «д» — после остальных звуков (played).",
     "cards": [
      {
       "t": "jumped",
       "c": 0,
       "why": "Перед -ed звук *p* — звучит «т»: «джампт»."
      },
      {
       "t": "walked",
       "c": 0,
       "why": "Перед -ed звук *k* — звучит «т»: «уокт»."
      },
      {
       "t": "watched",
       "c": 0,
       "why": "Перед -ed звук *ch* — звучит «т»: «вочт»."
      },
      {
       "t": "played",
       "c": 1,
       "why": "Перед -ed гласный звук — звучит «д»: «плэйд»."
      },
      {
       "t": "cleaned",
       "c": 1,
       "why": "Перед -ed звук *n* — звучит «д»: «клиинд»."
      },
      {
       "t": "listened",
       "c": 1,
       "why": "Перед -ed звук *n* — звучит «д»: «лиснд»."
      },
      {
       "t": "wanted",
       "c": 2,
       "why": "Перед -ed звук *t* — получается лишний слог «ид»: «вонтид»."
      },
      {
       "t": "started",
       "c": 2,
       "why": "Перед -ed звук *t* — получается лишний слог «ид»: «стартид»."
      },
      {
       "t": "visited",
       "c": 2,
       "why": "Перед -ed звук *t* — получается лишний слог «ид»: «визитид»."
      }
     ],
     "retry": {
      "cols": [
       "{b:«т»}",
       "{g:«д»}",
       "{p:«ид»}"
      ],
      "why": "«ид» — после t и d (painted). «т» — после p, k, s, sh, ch (cooked). «д» — после остальных звуков (stayed).",
      "cards": [
       {
        "t": "cooked",
        "c": 0,
        "why": "Перед -ed звук *k* — звучит «т»: «кукт»."
       },
       {
        "t": "helped",
        "c": 0,
        "why": "Перед -ed звук *p* — звучит «т»: «хэлпт»."
       },
       {
        "t": "washed",
        "c": 0,
        "why": "Перед -ed звук *sh* — звучит «т»: «уошт»."
       },
       {
        "t": "stayed",
        "c": 1,
        "why": "Перед -ed гласный звук — звучит «д»: «стэйд»."
       },
       {
        "t": "lived",
        "c": 1,
        "why": "Перед -ed звук *v* — звучит «д»: «ливд»."
       },
       {
        "t": "opened",
        "c": 1,
        "why": "Перед -ed звук *n* — звучит «д»: «оупэнд»."
       },
       {
        "t": "painted",
        "c": 2,
        "why": "Перед -ed звук *t* — получается лишний слог «ид»: «пэйнтид»."
       },
       {
        "t": "shouted",
        "c": 2,
        "why": "Перед -ed звук *t* — получается лишний слог «ид»: «шаутид»."
       },
       {
        "t": "needed",
        "c": 2,
        "why": "Перед -ed звук *d* — получается лишний слог «ид»: «нидид»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Праздник у Лулу",
   "say": "Выбери, как правильно написать слово.",
   "hint": "Посмотри на конец глагола: *e*, *y* после согласной, короткое слово — пишем по-особому.",
   "items": [
    {
     "names": [
      "Larry",
      "Lulu"
     ],
     "scene": "Вчера у Лулу был праздник. Ларри на него не попал и расспрашивает Лулу.",
     "lines": [
      {
       "who": 0,
       "t": "Lulu, was your party good?"
      },
      {
       "who": 1,
       "t": "Yes! We ___ all evening.",
       "opts": [
        {
         "t": "danced",
         "ok": true,
         "why": "*dance* кончается на *e* — добавляем только *d*: danced."
        },
        {
         "t": "danceed",
         "why": "*e* на конце уже есть — второе e не нужно. Добавляем только *d*: danced."
        }
       ]
      },
      {
       "who": 0,
       "t": "And Chuckles?"
      },
      {
       "who": 1,
       "t": "He ___ his hands and jumped!",
       "opts": [
        {
         "t": "clapped",
         "ok": true,
         "why": "*clap* — короткое слово, на конце «согласная, гласная, согласная» — *p* пишем два раза: clapped."
        },
        {
         "t": "claped",
         "why": "В коротком слове *clap* последнюю букву удваиваем: clap*p*ed."
        }
       ]
      },
      {
       "who": 0,
       "t": "I wasn't there. I ___ English with Granny.",
       "opts": [
        {
         "t": "studied",
         "ok": true,
         "why": "В *study* перед *y* согласная — *y* меняем на *i*: studied."
        },
        {
         "t": "studyed",
         "why": "Перед *y* согласная *d* — *y* меняем на *i*: studied."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh, Larry! I ___ for you.",
       "opts": [
        {
         "t": "waited",
         "ok": true,
         "why": "*wait* — просто *+ed*: waited."
        },
        {
         "t": "waitted",
         "why": "В *wait* перед *t* две гласные (*ai*) — букву не удваиваем: waited."
        }
       ]
      }
     ],
     "why": "dance → danc*ed* (только d), clap → clap*ped* (удвоение), study → stud*ied* (y → i), wait → wait*ed* (просто +ed).",
     "retry": {
      "names": [
       "Lulu",
       "Granny"
      ],
      "scene": "Лулу нашла старую фотографию и расспрашивает бабушку.",
      "lines": [
       {
        "who": 0,
        "t": "Granny, who's this girl in the photo?"
       },
       {
        "who": 1,
        "t": "It's me! I ___ in a little village then.",
        "opts": [
         {
          "t": "lived",
          "ok": true,
          "why": "*live* кончается на *e* — добавляем только *d*: lived."
         },
         {
          "t": "liveed",
          "why": "*e* на конце уже есть — второе e не нужно. Добавляем только *d*: lived."
         }
        ]
       },
       {
        "who": 0,
        "t": "And who's this boy?"
       },
       {
        "who": 1,
        "t": "That's Grandpa! We ___ together every day.",
        "opts": [
         {
          "t": "played",
          "ok": true,
          "why": "В *play* перед *y* гласная *a* — *y* не меняем: played."
         },
         {
          "t": "plaied",
          "why": "*y* меняем на *i*, только если перед ним согласная. В *play* перед *y* гласная *a* — played."
         }
        ]
       },
       {
        "who": 0,
        "t": "You ___ a lot in the photo!",
        "opts": [
         {
          "t": "smiled",
          "ok": true,
          "why": "*smile* кончается на *e* — добавляем только *d*: smiled."
         },
         {
          "t": "smileed",
          "why": "*e* на конце уже есть — второе e не нужно. Добавляем только *d*: smiled."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! That day we ___ a big picnic.",
        "opts": [
         {
          "t": "planned",
          "ok": true,
          "why": "*plan* — короткое слово, на конце «согласная, гласная, согласная» — *n* пишем два раза: planned."
         },
         {
          "t": "planed",
          "why": "В коротком слове *plan* последнюю букву удваиваем: plan*n*ed."
         }
        ]
       }
      ],
      "why": "live → liv*ed* (только d), play → play*ed* (y не меняем), smile → smil*ed* (только d), plan → plan*ned* (удвоение)."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Скажи слова вслух. В трёх -ed звучит одинаково, в одном — по-другому.",
   "hint": "Посмотри, какой звук стоит *перед* -ed: t или d — «ид»; p, k, s, sh, ch — «т»; остальные — «д».",
   "items": [
    {
     "q": "Найди слово, в котором -ed звучит по-другому.",
     "cards": [
      {
       "t": "wanted",
       "why": "Перед -ed звук *t* — «ид»: «вонтид»."
      },
      {
       "t": "started",
       "why": "Перед -ed звук *t* — «ид»: «стартид»."
      },
      {
       "t": "visited",
       "why": "Перед -ed звук *t* — «ид»: «визитид»."
      },
      {
       "t": "played",
       "ok": true,
       "why": "Перед -ed гласный звук, не t и не d — лишнего слога нет, звучит «д»: «плэйд». Поэтому лишнее."
      }
     ],
     "why": "В wanted, started, visited перед -ed звук *t* — слышим «ид». В played — просто «д».",
     "retry": {
      "q": "Найди слово, в котором -ed звучит по-другому.",
      "cards": [
       {
        "t": "painted",
        "why": "Перед -ed звук *t* — «ид»: «пэйнтид»."
       },
       {
        "t": "shouted",
        "why": "Перед -ed звук *t* — «ид»: «шаутид»."
       },
       {
        "t": "needed",
        "why": "Перед -ed звук *d* — «ид»: «нидид»."
       },
       {
        "t": "jumped",
        "ok": true,
        "why": "Перед -ed звук *p*, а не t или d — лишнего слога нет, звучит «т»: «джампт». Поэтому лишнее."
       }
      ],
      "why": "В painted, shouted, needed перед -ed звук *t* или *d* — слышим «ид». В jumped — просто «т»."
     }
    },
    {
     "q": "Найди слово, в котором -ed звучит по-другому.",
     "cards": [
      {
       "t": "jumped",
       "why": "Перед -ed звук *p* — «т»: «джампт»."
      },
      {
       "t": "walked",
       "why": "Перед -ed звук *k* — «т»: «уокт»."
      },
      {
       "t": "cooked",
       "why": "Перед -ed звук *k* — «т»: «кукт»."
      },
      {
       "t": "opened",
       "ok": true,
       "why": "Перед -ed звук *n* — звучит «д»: «оупэнд». Поэтому лишнее."
      }
     ],
     "why": "В jumped, walked, cooked перед -ed звуки *p* и *k* — слышим «т». В opened — «д».",
     "retry": {
      "q": "Найди слово, в котором -ed звучит по-другому.",
      "cards": [
       {
        "t": "helped",
        "why": "Перед -ed звук *p* — «т»: «хэлпт»."
       },
       {
        "t": "watched",
        "why": "Перед -ed звук *ch* — «т»: «вочт»."
       },
       {
        "t": "washed",
        "why": "Перед -ed звук *sh* — «т»: «уошт»."
       },
       {
        "t": "cleaned",
        "ok": true,
        "why": "Перед -ed звук *n* — звучит «д»: «клиинд». Поэтому лишнее."
       }
      ],
      "why": "В helped, watched, washed перед -ed звуки *p*, *ch*, *sh* — слышим «т». В cleaned — «д»."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одно слово написано с ошибкой.",
   "hint": "Ищи глагол с -ed и проверь конец слова: *e*, *y* после согласной, короткое слово.",
   "items": [
    {
     "s": "The hare stoped under a tree.",
     "bad": 2,
     "fix": [
      "stopped"
     ],
     "opts": [
      "stopped",
      "stop"
     ],
     "why": "*stop* — короткое слово, на конце «согласная, гласная, согласная»: *p* пишем два раза.",
     "wrong": [
      {
       "a": [
        "stop"
       ],
       "why": "*stop* — так бывает обычно. А заяц уже остановился — нужно *stopped*, с двумя p."
      }
     ],
     "pick": {
      "0": "*The* стоит правильно — ошибка в глаголе.",
      "1": "*hare* — заяц, здесь всё верно.",
      "3": "*under* — «под», здесь всё верно.",
      "5": "*tree* — дерево, здесь всё верно."
     },
     "retry": {
      "s": "Lulu and Larry claped their hands.",
      "bad": 3,
      "fix": [
       "clapped"
      ],
      "opts": [
       "clapped",
       "clap"
      ],
      "why": "*clap* — короткое слово, на конце «согласная, гласная, согласная»: *p* пишем два раза.",
      "wrong": [
       {
        "a": [
         "clap"
        ],
        "why": "*clap* — так бывает обычно. А это уже было — нужно *clapped*, с двумя p."
       }
      ],
      "pick": {
       "0": "*Lulu* стоит правильно — ошибка в глаголе.",
       "2": "*Larry* стоит правильно — ошибка в глаголе.",
       "4": "*their* — «свои», здесь всё верно.",
       "5": "*hands* — руки, здесь всё верно."
      }
     }
    },
    {
     "s": "Larry studyed English yesterday.",
     "bad": 1,
     "fix": [
      "studied"
     ],
     "opts": [
      "studied",
      "studies"
     ],
     "why": "В *study* перед *y* согласная *d* — *y* меняем на *i*: studied.",
     "wrong": [
      {
       "a": [
        "studies"
       ],
       "why": "*studies* — так бывает обычно. А *yesterday* — вчера, уже было: *studied*."
      }
     ],
     "pick": {
      "0": "*Larry* стоит правильно — ошибка в глаголе.",
      "2": "*English* — английский, здесь всё верно.",
      "3": "*yesterday* — вчера, здесь всё верно."
     },
     "retry": {
      "s": "Granny smileed at Lulu.",
      "bad": 1,
      "fix": [
       "smiled"
      ],
      "opts": [
       "smiled",
       "smiles"
      ],
      "why": "*smile* кончается на *e* — добавляем только *d*: smiled.",
      "wrong": [
       {
        "a": [
         "smiles"
        ],
        "why": "*smiles* — так бывает обычно. А это уже было — нужно *smiled*."
       }
      ],
      "pick": {
       "0": "*Granny* стоит правильно — ошибка в глаголе.",
       "2": "*at* стоит правильно: smile at — улыбаться кому-то.",
       "3": "*Lulu* стоит правильно — ошибка в глаголе."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли написано?",
   "hint": "Проверь конец глагола: *e* — только d; согласная + *y* — ied; гласная + *y* — просто ed; *l* и короткое слово — последняя буква два раза.",
   "items": [
    {
     "q": "Правильно ли написан глагол с -ed?",
     "rows": [
      {
       "s": "Grandpa travelled to London last year.",
       "ok": true,
       "why": "На конце *l* — пишем его два раза: travelled. Всё верно.",
       "brief": "*l* два раза — travelled."
      },
      {
       "s": "Lulu plaied with Chuckles.",
       "ok": false,
       "why": "В *play* перед *y* гласная *a* — *y* не меняем: *played*.",
       "brief": "Нужно *played*."
      },
      {
       "s": "The tortoise wanted to win the race.",
       "ok": true,
       "why": "*want* — просто *+ed*: wanted. Всё верно.",
       "brief": "Просто +ed — wanted."
      },
      {
       "s": "We danceed at the party.",
       "ok": false,
       "why": "*dance* кончается на *e* — добавляем только *d*: *danced*.",
       "brief": "Нужно *danced*."
      },
      {
       "s": "The children clapped and shouted.",
       "ok": true,
       "why": "clap — короткое слово, *p* два раза: clapped. shout — просто +ed: shouted. Всё верно.",
       "brief": "clapped, shouted — верно."
      },
      {
       "s": "Larry tryed to jump high.",
       "ok": false,
       "why": "В *try* перед *y* согласная *r* — *y* меняем на *i*: *tried*.",
       "brief": "Нужно *tried*."
      }
     ],
     "why": "Смотри на конец глагола: *e* — только d; согласная + *y* — ied; гласная + *y* — ed; *l* и короткое слово — последняя буква два раза.",
     "retry": {
      "q": "Правильно ли написан глагол с -ed?",
      "rows": [
       {
        "s": "We stayed at home yesterday.",
        "ok": true,
        "why": "В *stay* перед *y* гласная *a* — *y* не меняем: stayed. Всё верно.",
        "brief": "*y* не меняем — stayed."
       },
       {
        "s": "Granny liveed in a village.",
        "ok": false,
        "why": "*live* кончается на *e* — добавляем только *d*: *lived*.",
        "brief": "Нужно *lived*."
       },
       {
        "s": "The hare stopped and laughed.",
        "ok": true,
        "why": "stop — короткое слово, *p* два раза: stopped. laugh — просто +ed: laughed. Всё верно.",
        "brief": "stopped, laughed — верно."
       },
       {
        "s": "Chuckles jumpped on the bed.",
        "ok": false,
        "why": "В *jump* на конце две согласные (*mp*) — ничего не удваиваем: *jumped*.",
        "brief": "Нужно *jumped*."
       },
       {
        "s": "Lulu studied English with Larry.",
        "ok": true,
        "why": "В *study* перед *y* согласная — *y* → *i*: studied. Всё верно.",
        "brief": "*y* → *i* — studied."
       },
       {
        "s": "They planed a picnic.",
        "ok": false,
        "why": "*plan* — короткое слово, на конце «согласная, гласная, согласная» — *n* пишем два раза: *planned*.",
        "brief": "Нужно *planned*."
       }
      ],
      "why": "Смотри на конец глагола: *e* — только d; согласная + *y* — ied; гласная + *y* — ed; *l* и короткое слово — последняя буква два раза."
     }
    }
   ]
  }
 ]
};
