/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-passive-verbs",
 "grade": 8,
 "group": "10+",
 "module": "Module 4 · Be Yourself",
 "topic": "Passive Voice",
 "title": "I was given a book / A book was given to me; fit, suit, resemble — без пассива",
 "memo": {
  "rule": "У глаголов *give, send, offer* и похожих два дополнения — *кому* и *что*. Поэтому пассив строится *двумя способами*. А у некоторых глаголов пассива *нет вовсе*.",
  "tables": [
   {
    "title": "Два способа: give, send, offer, show, tell, teach, lend, promise, bring, sell",
    "head": [
     "",
     "Пример",
     "Начинаем с …"
    ],
    "rows": [
     [
      "*1 способ*",
      "Kate {b:was given} a prize.\nКейт дали приз.",
      "с *человека* — так говорят чаще"
     ],
     [
      "*2 способ*",
      "A prize {b:was given} {p:to} Kate.\nПриз вручили Кейт.",
      "с *предмета*; перед человеком — {p:to}"
     ]
    ]
   },
   {
    "title": "Один способ: explain, announce",
    "head": [
     "",
     "Пример",
     "Почему"
    ],
    "rows": [
     [
      "{g:Так}",
      "The rule {b:was explained} {p:to} us.\nНам объяснили правило.",
      "только с *предмета* + {p:to}"
     ],
     [
      "{r:Не так}",
      "We were explained the rule.",
      "с человека начинать нельзя"
     ]
    ]
   },
   {
    "title": "Пассива нет",
    "head": [
     "Глагол",
     "{g:Так}",
     "{r:Не так}"
    ],
    "rows": [
     [
      "*have* — иметь",
      "Tom has a new bike.\nУ Тома новый велосипед.",
      "A new bike is had by Tom."
     ],
     [
      "*fit* — впору\n*suit* — идёт",
      "This dress suits you.\nТебе идёт это платье.",
      "You are suited by this dress."
     ],
     [
      "*resemble* — быть похожим",
      "Ann resembles her mum.\nАня похожа на маму.",
      "Her mum is resembled by Ann."
     ],
     [
      "*arrive, happen, come* — без «кого? что?»",
      "The train arrived late.\nПоезд опоздал.",
      "The train was arrived late."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "We were explained the rule.",
    "good": "The rule was explained to us.",
    "why": "*explain* — только «что объяснили + to кому»."
   },
   {
    "bad": "A prize was given Kate.",
    "good": "A prize was given to Kate.",
    "why": "Начали с предмета — перед человеком нужен *to*."
   },
   {
    "bad": "The accident was happened at night.",
    "good": "The accident happened at night.",
    "why": "*happen* — без «кого? что?», пассива нет."
   }
  ],
  "remember": "С человека: {b:I was given} a book. С предмета: a book {b:was given} {p:to} me. *have, fit, suit, resemble* — {r:без пассива}.",
  "note": "Начать с человека можно и с другими глаголами из первого списка: I was sent a letter, Tom was shown the way, we were told a story.",
  "examples": [
   {
    "en": "Kate was offered a part in the school play.",
    "ru": "Кейт предложили роль в школьном спектакле."
   },
   {
    "en": "A part in the play was offered to Kate.",
    "ru": "Роль в спектакле предложили Кейт."
   },
   {
    "en": "The new rules were explained to the pupils.",
    "ru": "Ученикам объяснили новые правила."
   },
   {
    "en": "These jeans don't fit me any more.",
    "ru": "Эти джинсы мне уже не впору."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Можно ли сказать в пассиве?",
   "hint": "Пассив бывает, только если у глагола есть «кого? что?». Но *have, fit, suit, resemble* — исключения: пассива у них нет.",
   "items": [
    {
     "cols": [
      "Пассив есть",
      "Пассива нет"
     ],
     "why": "give, send, offer, lend — пассив есть (даже двумя способами). have, fit, resemble и arrive — пассива нет.",
     "cards": [
      {
       "t": "give a present",
       "c": 0,
       "why": "*give* — «кому? что?»: I was given a present."
      },
      {
       "t": "send a letter",
       "c": 0,
       "why": "*send* — «кому? что?»: She was sent a letter."
      },
      {
       "t": "offer a job",
       "c": 0,
       "why": "*offer* — «кому? что?»: Tom was offered a job."
      },
      {
       "t": "lend some money",
       "c": 0,
       "why": "*lend* — «кому? что?»: I was lent some money."
      },
      {
       "t": "have a new phone",
       "c": 1,
       "why": "*have* в значении «иметь» пассива не имеет."
      },
      {
       "t": "fit me",
       "c": 1,
       "why": "*fit* (быть впору) — пассива нет: This coat fits me."
      },
      {
       "t": "resemble her dad",
       "c": 1,
       "why": "*resemble* (быть похожим) — пассива нет."
      },
      {
       "t": "arrive at the station",
       "c": 1,
       "why": "*arrive* — без «кого? что?», пассива нет."
      }
     ],
     "retry": {
      "cols": [
       "Пассив есть",
       "Пассива нет"
      ],
      "why": "show, teach, sell, promise — пассив есть. suit, have, happen и come — пассива нет.",
      "cards": [
       {
        "t": "show the photos",
        "c": 0,
        "why": "*show* — «кому? что?»: We were shown the photos."
       },
       {
        "t": "teach English",
        "c": 0,
        "why": "*teach* — «кому? что?»: They were taught English."
       },
       {
        "t": "sell the house",
        "c": 0,
        "why": "*sell* — «что?»: The house was sold."
       },
       {
        "t": "promise a new bike",
        "c": 0,
        "why": "*promise* — «кому? что?»: I was promised a new bike."
       },
       {
        "t": "suit you",
        "c": 1,
        "why": "*suit* (идти, быть к лицу) — пассива нет: Red suits you."
       },
       {
        "t": "have long hair",
        "c": 1,
        "why": "*have* в значении «иметь» пассива не имеет."
       },
       {
        "t": "happen yesterday",
        "c": 1,
        "why": "*happen* — без «кого? что?», пассива нет."
       },
       {
        "t": "come home",
        "c": 1,
        "why": "*come* — без «кого? что?», пассива нет."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Какое предложение верное?",
   "hint": "Начали с предмета — перед человеком *to*. *explain, announce* — только с предмета. *have, fit, suit, resemble* — без пассива.",
   "items": [
    {
     "q": "Нам объяснили правило.",
     "opts": [
      {
       "t": "The rule was explained to us.",
       "ok": true,
       "why": "*explain* — только один способ: что объяснили + *to* кому."
      },
      {
       "t": "We were explained the rule.",
       "why": "С *explain* нельзя начинать с человека. Только: The rule was explained *to us*."
      },
      {
       "t": "The rule was explained us.",
       "why": "Начали с предмета — перед человеком нужен *to*: explained *to us*."
      }
     ],
     "retry": {
      "q": "Ученикам объявили результаты.",
      "opts": [
       {
        "t": "The results were announced to the students.",
        "ok": true,
        "why": "*announce* — только один способ: что объявили + *to* кому."
       },
       {
        "t": "The students were announced the results.",
        "why": "С *announce* нельзя начинать с человека. Только: The results were announced *to the students*."
       },
       {
        "t": "The results were announced the students.",
        "why": "Начали с предмета — перед человеком нужен *to*."
       }
      ]
     }
    },
    {
     "q": "Кейт дали приз.",
     "opts": [
      {
       "t": "Kate was given a prize.",
       "ok": true,
       "why": "Начали с человека: *Kate was given* + что."
      },
      {
       "t": "Kate was given to a prize.",
       "why": "*to* ставят перед человеком, а не перед предметом. Kate was given *a prize*."
      },
      {
       "t": "A prize was given Kate.",
       "why": "Начали с предмета — перед человеком нужен *to*: given *to Kate*."
      }
     ],
     "retry": {
      "q": "Тому предложили работу.",
      "opts": [
       {
        "t": "Tom was offered a job.",
        "ok": true,
        "why": "Начали с человека: *Tom was offered* + что."
       },
       {
        "t": "Tom was offered to a job.",
        "why": "*to* ставят перед человеком, а не перед предметом. Tom was offered *a job*."
       },
       {
        "t": "A job was offered Tom.",
        "why": "Начали с предмета — перед человеком нужен *to*: offered *to Tom*."
       }
      ]
     }
    },
    {
     "q": "Эта рубашка мне не впору.",
     "opts": [
      {
       "t": "This shirt doesn't fit me.",
       "ok": true,
       "why": "*fit* пассива не имеет — только актив: *doesn't fit me*."
      },
      {
       "t": "I am not fitted by this shirt.",
       "why": "У *fit* (быть впору) пассива нет."
      },
      {
       "t": "This shirt isn't fitted me.",
       "why": "У *fit* пассива нет, нужно просто *doesn't fit me*."
      }
     ],
     "retry": {
      "q": "Тебе идёт этот цвет.",
      "opts": [
       {
        "t": "This colour suits you.",
        "ok": true,
        "why": "*suit* пассива не имеет — только актив: *suits you*."
       },
       {
        "t": "You are suited by this colour.",
        "why": "У *suit* (идти, быть к лицу) пассива нет."
       },
       {
        "t": "This colour is suited you.",
        "why": "У *suit* пассива нет, нужно просто *suits you*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сделай пассив",
   "hint": "Начинаешь с человека — потом сразу *was/were + V3* и предмет. Начинаешь с предмета — перед человеком *to*. *explain, announce* — только с предмета.",
   "items": [
    {
     "src": "They offered Tom a job.",
     "task": "Начни с *Tom…*",
     "answers": [
      "Tom was offered a job."
     ],
     "why": "С человека: *Tom was offered* + a job.",
     "wrong": [
      {
       "a": [
        "Tom was offered to a job."
       ],
       "why": "*to* перед предметом не нужен: Tom was offered *a job*."
      },
      {
       "a": [
        "Tom offered a job."
       ],
       "why": "Без *was* получится «Том предложил работу». Нужно *was offered*."
      }
     ],
     "other": "Tom + was + третья форма offer + a job.",
     "retry": {
      "src": "They sent Mia a parcel.",
      "task": "Начни с *Mia…*",
      "answers": [
       "Mia was sent a parcel."
      ],
      "why": "С человека: *Mia was sent* + a parcel.",
      "wrong": [
       {
        "a": [
         "Mia was sent to a parcel."
        ],
        "why": "*to* перед предметом не нужен: Mia was sent *a parcel*."
       },
       {
        "a": [
         "Mia sent a parcel."
        ],
        "why": "Без *was* получится «Мия отправила посылку». Нужно *was sent*."
       }
      ],
      "other": "Mia + was + третья форма send + a parcel."
     }
    },
    {
     "src": "They offered Tom a job.",
     "task": "Теперь начни с *A job…*",
     "answers": [
      "A job was offered to Tom."
     ],
     "why": "С предмета: *A job was offered* + *to Tom*.",
     "wrong": [
      {
       "a": [
        "A job was offered Tom."
       ],
       "why": "Начали с предмета — перед человеком нужен *to*: offered *to Tom*."
      }
     ],
     "other": "A job + was offered + to + кому.",
     "retry": {
      "src": "They showed the visitors the new gym.",
      "task": "Начни с *The new gym…*",
      "answers": [
       "The new gym was shown to the visitors."
      ],
      "why": "С предмета: *The new gym was shown* + *to the visitors*.",
      "wrong": [
       {
        "a": [
         "The new gym was shown the visitors."
        ],
        "why": "Начали с предмета — перед людьми нужен *to*: shown *to the visitors*."
       },
       {
        "a": [
         "The new gym was showed to the visitors."
        ],
        "why": "Третья форма show — *shown*."
       }
      ],
      "other": "The new gym + was shown + to + кому."
     }
    },
    {
     "src": "The teacher explained the task to the class.",
     "task": "Сделай пассив без by.",
     "answers": [
      "The task was explained to the class."
     ],
     "why": "*explain* — только с предмета: *The task was explained to the class*.",
     "wrong": [
      {
       "a": [
        "The class was explained the task."
       ],
       "why": "С *explain* нельзя начинать с человека. Только: The task was explained *to the class*."
      },
      {
       "a": [
        "The task was explained the class."
       ],
       "why": "Перед человеком нужен *to*: explained *to the class*."
      }
     ],
     "other": "The task + was explained + to the class.",
     "retry": {
      "src": "The head teacher announced the results to the students.",
      "task": "Сделай пассив без by.",
      "answers": [
       "The results were announced to the students."
      ],
      "why": "*announce* — только с предмета. Results — много: *were announced*.",
      "wrong": [
       {
        "a": [
         "The students were announced the results."
        ],
        "why": "С *announce* нельзя начинать с человека. Только: The results were announced *to the students*."
       },
       {
        "a": [
         "The results was announced to the students."
        ],
        "why": "Results — много, поэтому *were*."
       }
      ],
      "other": "The results + were announced + to the students."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В магазине одежды",
   "hint": "*fit* (впору) и *suit* (идёт) — без пассива. Начали с человека — was given, are offered. Начали с предмета — перед человеком *to*.",
   "items": [
    {
     "names": [
      "Emma",
      "Lucy"
     ],
     "scene": "Эмма и Люси выбирают одежду в торговом центре.",
     "lines": [
      {
       "who": 0,
       "t": "Lucy, that blue dress really ___ you!",
       "opts": [
        {
         "t": "suits",
         "ok": true,
         "why": "*suit* пассива не имеет: «тебе идёт» — *suits you*."
        },
        {
         "t": "is suited",
         "why": "У *suit* (идти, быть к лицу) пассива нет: просто *suits you*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Thanks! But it ___ me — it's too small.",
       "opts": [
        {
         "t": "doesn't fit",
         "ok": true,
         "why": "*fit* пассива не имеет: «не впору» — *doesn't fit me*."
        },
        {
         "t": "isn't fitted",
         "why": "У *fit* (быть впору) пассива нет: просто *doesn't fit me*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Ask for a bigger size. Oh, look — I ___ this voucher for my birthday!",
       "opts": [
        {
         "t": "was given",
         "ok": true,
         "why": "С человека: *I was given* + this voucher — «мне подарили сертификат»."
        },
        {
         "t": "gave",
         "why": "*I gave this voucher* — «я подарила сертификат». А подарили ей: *was given*."
        },
        {
         "t": "was given to",
         "why": "*to* ставят перед человеком, а не перед предметом: I was given *this voucher*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Lucky you! And look at the sign: 'All students ___ a 20% discount today.'",
       "opts": [
        {
         "t": "are offered",
         "ok": true,
         "why": "С людей: *All students are offered* + a discount — «всем студентам предлагают скидку»."
        },
        {
         "t": "are offered to",
         "why": "*to* перед предметом не нужен: are offered *a 20% discount*."
        },
        {
         "t": "offer",
         "why": "*All students offer* — «студенты предлагают». А скидку предлагают им: *are offered*."
        }
       ]
      }
     ],
     "why": "suit и fit — без пассива; I was given a voucher — с человека; All students are offered a discount — с человека, без to.",
     "retry": {
      "names": [
       "Jack",
       "Sam"
      ],
      "scene": "Джек и Сэм в спортивном магазине.",
      "lines": [
       {
        "who": 0,
        "t": "These trainers ___ me perfectly!",
        "opts": [
         {
          "t": "fit",
          "ok": true,
          "why": "*fit* пассива не имеет: «отлично сидят» — *fit me*."
         },
         {
          "t": "are fitted",
          "why": "У *fit* (быть впору) пассива нет: просто *fit me*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Cool. I ___ some money by my grandma, so I'll buy a cap.",
        "opts": [
         {
          "t": "was given",
          "ok": true,
          "why": "С человека: *I was given* + some money — «мне дали денег»."
         },
         {
          "t": "gave",
          "why": "*I gave some money by my grandma* — бессмыслица. Деньги дали ему: *was given*."
         },
         {
          "t": "was given to",
          "why": "*to* ставят перед человеком, а не перед предметом: I was given *some money*."
         }
        ]
       },
       {
        "who": 0,
        "t": "That red cap really ___ you. Red is your colour.",
        "opts": [
         {
          "t": "suits",
          "ok": true,
          "why": "*suit* пассива не имеет: «тебе идёт» — *suits you*."
         },
         {
          "t": "is suited",
          "why": "У *suit* (идти, быть к лицу) пассива нет: просто *suits you*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And look: 'Free socks ___ every customer today!'",
        "opts": [
         {
          "t": "are given to",
          "ok": true,
          "why": "Начали с предмета (free socks) — перед человеком нужен *to*: *are given to every customer*."
         },
         {
          "t": "are given",
          "why": "Начали с предмета — перед человеком нужен *to*: are given *to* every customer."
         },
         {
          "t": "give",
          "why": "*Free socks give* — «носки дарят»? Носки ничего не делают — их дарят: *are given to*."
         }
        ]
       }
      ],
      "why": "fit и suit — без пассива; I was given some money — с человека; Free socks are given to every customer — с предмета, перед человеком to."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в пассиве",
   "hint": "Пассив = *was/were* (прошлое) или *is/are* (сейчас) + V3. Один — was/is, много — were/are.",
   "items": [
    {
     "q": "The new rules ___ (explain) to the students yesterday.",
     "answers": [
      "were explained"
     ],
     "why": "Rules — много, yesterday — прошлое: *were explained*.",
     "wrong": [
      {
       "a": [
        "was explained"
       ],
       "why": "Rules — их много, поэтому *were*."
      },
      {
       "a": [
        "explained"
       ],
       "why": "*The rules explained* — будто правила сами что-то объяснили. Нужен пассив: *were explained*."
      },
      {
       "a": [
        "were explain"
       ],
       "why": "После were — третья форма: *explained*."
      }
     ],
     "other": "were + третья форма explain.",
     "retry": {
      "q": "The results ___ (announce) to the class on Monday.",
      "answers": [
       "were announced"
      ],
      "why": "Results — много, on Monday — прошлое: *were announced*.",
      "wrong": [
       {
        "a": [
         "was announced"
        ],
        "why": "Results — их много, поэтому *were*."
       },
       {
        "a": [
         "announced"
        ],
        "why": "*The results announced* — будто результаты сами что-то объявили. Нужен пассив: *were announced*."
       },
       {
        "a": [
         "were announce"
        ],
        "why": "После were — третья форма: *announced*."
       }
      ],
      "other": "were + третья форма announce."
     }
    },
    {
     "q": "I ___ (send) a strange email last week.",
     "answers": [
      "was sent"
     ],
     "why": "С человека: *I was sent* + an email. Last week — прошлое.",
     "wrong": [
      {
       "a": [
        "sent"
       ],
       "why": "*I sent an email* — «я отправил». А письмо прислали тебе: *was sent*."
      },
      {
       "a": [
        "was send"
       ],
       "why": "После was — третья форма: send – sent – *sent*."
      },
      {
       "a": [
        "were sent"
       ],
       "why": "С *I* в прошлом — *was*."
      }
     ],
     "other": "was + третья форма send.",
     "retry": {
      "q": "Max ___ (offer) a place in the football team last year.",
      "answers": [
       "was offered"
      ],
      "why": "С человека: *Max was offered* + a place. Last year — прошлое.",
      "wrong": [
       {
        "a": [
         "offered"
        ],
        "why": "*Max offered a place* — «Макс предложил место». А место предложили ему: *was offered*."
       },
       {
        "a": [
         "was offer"
        ],
        "why": "После was — третья форма: *offered*."
       },
       {
        "a": [
         "is offered"
        ],
        "why": "*last year* — прошлое, нужно *was*."
       }
      ],
      "other": "was + третья форма offer."
     }
    },
    {
     "q": "The prize ___ (give) to the youngest girl in our class yesterday.",
     "answers": [
      "was given"
     ],
     "why": "С предмета: *The prize was given* + to кому. Yesterday — прошлое.",
     "wrong": [
      {
       "a": [
        "was gave"
       ],
       "why": "*gave* — вторая форма. После was нужна третья: give – gave – *given*."
      },
      {
       "a": [
        "gave"
       ],
       "why": "Приз сам ничего не дарил — его вручили: *was given*."
      },
      {
       "a": [
        "were given"
       ],
       "why": "Prize — один, поэтому *was*."
      }
     ],
     "other": "was + третья форма give.",
     "retry": {
      "q": "These photos ___ (show) to the police last night.",
      "answers": [
       "were shown"
      ],
      "why": "С предмета: *These photos were shown* + to кому. Photos — много, last night — прошлое.",
      "wrong": [
       {
        "a": [
         "were showed"
        ],
        "why": "Третья форма show — *shown*."
       },
       {
        "a": [
         "showed"
        ],
        "why": "Фотографии сами ничего не показывали — их показали: *were shown*."
       },
       {
        "a": [
         "was shown"
        ],
        "why": "Photos — их много, поэтому *were*."
       }
      ],
      "other": "were + третья форма show."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Перед человеком в пассиве — *to* (не for). После was/were — третья форма глагола.",
   "items": [
    {
     "s": "The new rules were explained for the students.",
     "bad": 5,
     "fix": [
      "to"
     ],
     "why": "Кому объяснили — *to the students*. Не «для», а «кому».",
     "wrong": [
      {
       "a": [
        "at",
        "with"
       ],
       "why": "Кому объяснили — *to*."
      }
     ],
     "retry": {
      "s": "The results were announced for the class.",
      "bad": 4,
      "fix": [
       "to"
      ],
      "why": "Кому объявили — *to the class*.",
      "wrong": [
       {
        "a": [
         "at",
         "with"
        ],
        "why": "Кому объявили — *to*."
       }
      ]
     }
    },
    {
     "s": "Tom was offer a job at the cafe.",
     "bad": 2,
     "fix": [
      "offered"
     ],
     "why": "После *was* — третья форма: *offered*.",
     "wrong": [
      {
       "a": [
        "offers",
        "offering"
       ],
       "why": "Пассив = was + третья форма: *offered*."
      }
     ],
     "retry": {
      "s": "Mia was send a parcel from Spain.",
      "bad": 2,
      "fix": [
       "sent"
      ],
      "why": "После *was* — третья форма: send – sent – *sent*.",
      "wrong": [
       {
        "a": [
         "sended",
         "sends"
        ],
        "why": "Третья форма send — *sent*."
       }
      ]
     }
    },
    {
     "s": "Kate was gave a prize for her drawing.",
     "bad": 2,
     "fix": [
      "given"
     ],
     "why": "После *was* — третья форма: give – gave – *given*.",
     "wrong": [
      {
       "a": [
        "give",
        "gived"
       ],
       "why": "Третья форма give — *given*."
      }
     ],
     "retry": {
      "s": "I was teached to swim by my dad.",
      "bad": 2,
      "fix": [
       "taught"
      ],
      "why": "Третья форма teach — *taught*.",
      "wrong": [
       {
        "a": [
         "teach",
         "teaches"
        ],
        "why": "После was — третья форма: teach – taught – *taught*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "*explain, announce* — только с предмета + to. *have, fit, suit, resemble, arrive, happen* — без пассива. give, offer, send — двумя способами.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "give — два способа пассива; explain — только с предмета + to; resemble, arrive — без пассива.",
     "rows": [
      {
       "s": "Kate was given a new phone.",
       "ok": true,
       "why": "Верно: с человека — *Kate was given* + что.",
       "brief": "Да, с человека."
      },
      {
       "s": "A new phone was given to Kate.",
       "ok": true,
       "why": "Верно: с предмета — перед человеком *to*.",
       "brief": "Да, с предмета + to."
      },
      {
       "s": "We were explained the rules.",
       "ok": false,
       "why": "С *explain* нельзя начинать с человека: *The rules were explained to us*.",
       "brief": "Нужно: The rules were explained to us."
      },
      {
       "s": "Her mum is resembled by Ann.",
       "ok": false,
       "why": "У *resemble* пассива нет: *Ann resembles her mum*.",
       "brief": "Нужно: Ann resembles her mum."
      },
      {
       "s": "The bus was arrived late.",
       "ok": false,
       "why": "У *arrive* пассива нет: *The bus arrived late*.",
       "brief": "Нужно: The bus arrived late."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "lend — два способа пассива; announce — только с предмета + to; suit, happen — без пассива.",
      "rows": [
       {
        "s": "Tom was lent some money.",
        "ok": true,
        "why": "Верно: с человека — *Tom was lent* + что.",
        "brief": "Да, с человека."
       },
       {
        "s": "Some money was lent to Tom.",
        "ok": true,
        "why": "Верно: с предмета — перед человеком *to*.",
        "brief": "Да, с предмета + to."
       },
       {
        "s": "The students were announced the news.",
        "ok": false,
        "why": "С *announce* нельзя начинать с человека: *The news was announced to the students*.",
        "brief": "Нужно: The news was announced to the students."
       },
       {
        "s": "You are suited by this hat.",
        "ok": false,
        "why": "У *suit* пассива нет: *This hat suits you*.",
        "brief": "Нужно: This hat suits you."
       },
       {
        "s": "The accident was happened at night.",
        "ok": false,
        "why": "У *happen* пассива нет: *The accident happened at night*.",
        "brief": "Нужно: The accident happened at night."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Пассива нет у *have, fit, suit, resemble* и у глаголов без «кого? что?». *explain, announce* — пассив только одним способом.",
   "items": [
    {
     "q": "У трёх глаголов есть пассив, а у одного — нет. Какой лишний?",
     "why": "give, send, offer — пассив есть. resemble — без пассива.",
     "cards": [
      {
       "t": "resemble",
       "ok": true,
       "why": "У *resemble* (быть похожим) пассива нет. У остальных — есть."
      },
      {
       "t": "give",
       "why": "*give* — пассив есть: I was given a present."
      },
      {
       "t": "send",
       "why": "*send* — пассив есть: I was sent a letter."
      },
      {
       "t": "offer",
       "why": "*offer* — пассив есть: She was offered a job."
      }
     ],
     "retry": {
      "q": "У трёх глаголов есть пассив, а у одного — нет. Какой лишний?",
      "why": "show, teach, lend — пассив есть. suit — без пассива.",
      "cards": [
       {
        "t": "suit",
        "ok": true,
        "why": "У *suit* (идти, быть к лицу) пассива нет. У остальных — есть."
       },
       {
        "t": "show",
        "why": "*show* — пассив есть: We were shown the way."
       },
       {
        "t": "teach",
        "why": "*teach* — пассив есть: They were taught French."
       },
       {
        "t": "lend",
        "why": "*lend* — пассив есть: I was lent a book."
       }
      ]
     }
    },
    {
     "q": "Три глагола дают пассив двумя способами, а один — только одним. Какой лишний?",
     "why": "give, offer, send — два способа (с человека и с предмета). explain — только с предмета + to.",
     "cards": [
      {
       "t": "explain",
       "ok": true,
       "why": "*explain* — только один способ: The rule was explained *to us*. С человека начать нельзя."
      },
      {
       "t": "give",
       "why": "*give* — два способа: Kate was given a prize / A prize was given to Kate."
      },
      {
       "t": "offer",
       "why": "*offer* — два способа: Tom was offered a job / A job was offered to Tom."
      },
      {
       "t": "send",
       "why": "*send* — два способа: Mia was sent a card / A card was sent to Mia."
      }
     ],
     "retry": {
      "q": "Три глагола дают пассив двумя способами, а один — только одним. Какой лишний?",
      "why": "tell, show, lend — два способа. announce — только с предмета + to.",
      "cards": [
       {
        "t": "announce",
        "ok": true,
        "why": "*announce* — только один способ: The news was announced *to us*. С человека начать нельзя."
       },
       {
        "t": "tell",
        "why": "*tell* — два способа: We were told a story / A story was told to us."
       },
       {
        "t": "show",
        "why": "*show* — два способа: I was shown the photos / The photos were shown to me."
       },
       {
        "t": "lend",
        "why": "*lend* — два способа: Tom was lent a bike / A bike was lent to Tom."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Собери предложения",
   "hint": "Начали с предмета — дальше *to* + кому. Начали с человека — дальше сразу что. fit, suit, resemble — без пассива.",
   "items": [
    {
     "pairs": [
      {
       "l": "The rules were explained",
       "r": "to the new students.",
       "why": "*explain* — что объяснили + *to* кому: The rules were explained to the new students."
      },
      {
       "l": "Max was offered",
       "r": "a part in the play.",
       "why": "С человека — дальше сразу что: Max was offered a part in the play."
      },
      {
       "l": "This jacket doesn't",
       "r": "fit me any more.",
       "why": "*fit* — без пассива: This jacket doesn't fit me any more."
      },
      {
       "l": "Ann looks like her mum. She",
       "r": "resembles her a lot.",
       "why": "*resemble* — без пассива: She resembles her a lot."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "The news was announced",
        "r": "to the whole school.",
        "why": "*announce* — что объявили + *to* кому."
       },
       {
        "l": "Lucy was sent",
        "r": "a birthday card.",
        "why": "С человека — дальше сразу что: Lucy was sent a birthday card."
       },
       {
        "l": "Your new haircut really",
        "r": "suits you.",
        "why": "*suit* — без пассива: Your new haircut really suits you."
       },
       {
        "l": "These shoes are too small. They don't",
        "r": "fit me.",
        "why": "*fit* — без пассива: They don't fit me."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "С человека: I was given + что. С предмета: что + was given + *to* + кому. *explain* — только с предмета + to.",
   "items": [
    {
     "ru": "Мне подарили новую сумку.",
     "words": [
      "I",
      "was",
      "given",
      "a",
      "new",
      "bag"
     ],
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "*to* ставят перед человеком, если начали с предмета. Здесь начинаем с человека — to не нужен."
     },
     "answer": "I was given a new bag.",
     "why": "С человека: *I was given* + a new bag.",
     "wrong": [
      {
       "a": "A new bag was given I",
       "why": "Начали с предмета — тогда нужно *to me*, а не I. Здесь начинаем с *I*."
      }
     ],
     "other": "Начни с I was given …",
     "retry": {
      "ru": "Мне прислали странное письмо.",
      "words": [
       "I",
       "was",
       "sent",
       "a",
       "strange",
       "email"
      ],
      "extra": [
       "to"
      ],
      "extraWhy": {
       "to": "*to* ставят перед человеком, если начали с предмета. Здесь начинаем с человека — to не нужен."
      },
      "answer": "I was sent a strange email.",
      "why": "С человека: *I was sent* + a strange email.",
      "wrong": [
       {
        "a": "A strange email was sent I",
        "why": "Начали с предмета — тогда нужно *to me*. Здесь начинаем с *I*."
       }
      ],
      "other": "Начни с I was sent …"
     }
    },
    {
     "ru": "Новые правила объяснили ученикам.",
     "words": [
      "The",
      "new",
      "rules",
      "were",
      "explained",
      "to",
      "the",
      "pupils"
     ],
     "extra": [
      "was"
     ],
     "extraWhy": {
      "was": "Rules — много, поэтому *were*, а не was."
     },
     "answer": "The new rules were explained to the pupils.",
     "why": "*explain* — только с предмета: *The new rules were explained to the pupils*.",
     "wrong": [
      {
       "a": "The pupils were explained to the new rules",
       "why": "С *explain* начинать с человека нельзя: начни с *The new rules*."
      }
     ],
     "other": "Начни с The new rules were explained …",
     "retry": {
      "ru": "Результаты объявили всему классу.",
      "words": [
       "The",
       "results",
       "were",
       "announced",
       "to",
       "the",
       "whole",
       "class"
      ],
      "extra": [
       "was"
      ],
      "extraWhy": {
       "was": "Results — много, поэтому *were*, а не was."
      },
      "answer": "The results were announced to the whole class.",
      "why": "*announce* — только с предмета: *The results were announced to the whole class*.",
      "wrong": [
       {
        "a": "The whole class were announced to the results",
        "why": "С *announce* начинать с человека нельзя: начни с *The results*."
       }
      ],
      "other": "Начни с The results were announced …"
     }
    }
   ]
  }
 ]
};
