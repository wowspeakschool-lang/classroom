/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-inf-ing-same-meaning",
 "grade": 9,
 "group": "10+",
 "module": "Module 2 · Life & Living",
 "topic": "Infinitive / -ing form (difference in meaning)",
 "title": "start to / start -ing, allow us to / allow -ing, hate",
 "memo": {
  "rule": "Некоторые глаголы дружат и с {b:to}, и с {o:-ing}. После *begin, start, continue, intend* смысл не меняется — только две -ing подряд нельзя. После *allow, advise, encourage, permit, require* всё решает, есть ли после глагола *кто-то*. А *hate* с -ing и с to значит немного разное.",
  "table": {
   "title": "begin, start, continue, intend — и так, и так",
   "head": [
    "С to",
    "С -ing"
   ],
   "rows": [
    [
     "It started {b:to rain}.",
     "It started {o:raining}.\nНачался дождь."
    ],
    [
     "We continued {b:to unpack}.",
     "We continued {o:unpacking}.\nМы продолжали распаковывать вещи."
    ],
    [
     "It's starting {b:to rain}.",
     "{r:It's starting raining.}\nдве -ing подряд — нельзя"
    ]
   ]
  },
  "tables": [
   {
    "title": "allow, advise, encourage, permit, require",
    "head": [
     "",
     "Модель",
     "Пример"
    ],
    "rows": [
     [
      "Есть кто",
      "allow + {p:кто} + {b:to} V",
      "They allow {p:us} {b:to swim} here.\nНам разрешают здесь плавать."
     ],
     [
      "Нет кого",
      "allow + V{o:-ing}",
      "They allow {o:swimming} here.\nЗдесь разрешают плавать."
     ],
     [
      "Пассив",
      "be allowed + {b:to} V",
      "We {g:are allowed} {b:to swim} here.\nНам разрешено здесь плавать."
     ]
    ]
   },
   {
    "title": "hate",
    "head": [
     "Модель",
     "Когда",
     "Пример"
    ],
    "rows": [
     [
      "hate + V{o:-ing}",
      "не люблю вообще",
      "I hate {o:getting up} early.\nТерпеть не могу рано вставать."
     ],
     [
      "hate + {b:to} V",
      "неловко, неприятно сейчас",
      "I hate {b:to say} this, but you're late.\nНе хочется это говорить, но ты опоздал."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "It's starting raining.",
    "good": "It's starting to rain.",
    "why": "Две -ing подряд нельзя."
   },
   {
    "bad": "They don't allow us eating here.",
    "good": "They don't allow us to eat here.",
    "why": "Есть *кто* (us) — дальше *to* + V."
   },
   {
    "bad": "We aren't allowed eating here.",
    "good": "We aren't allowed to eat here.",
    "why": "В пассиве — только *to* + V."
   }
  ],
  "remember": "allow / advise / encourage / permit / require: есть *кто* → {b:to} V; нет *кого* → V{o:-ing}; пассив → только {b:to} V.",
  "note": "*advise* — советовать, *encourage* — поощрять, *permit* — разрешать (официально), *require* — требовать, *intend* — собираться. *I hate to bother you, but…* — вежливое начало неприятной просьбы.",
  "examples": [
   {
    "en": "After dinner we continued unpacking the boxes.",
    "ru": "После ужина мы продолжили распаковывать коробки."
   },
   {
    "en": "Our landlord doesn't allow keeping pets in the flat.",
    "ru": "Хозяин не разрешает держать в квартире животных."
   },
   {
    "en": "The doctor advised my grandad to walk every day.",
    "ru": "Врач посоветовал дедушке гулять каждый день."
   },
   {
    "en": "Students are required to wear a uniform.",
    "ru": "Ученики обязаны носить форму."
   },
   {
    "en": "I hate to bother you, but could you move your car?",
    "ru": "Простите за беспокойство, но не могли бы вы переставить машину?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "Две -ing подряд нельзя: *It's starting to rain*. После *allow / permit* без «кого» — V-ing. *hate to* — неприятно сделать прямо сейчас.",
   "items": [
    {
     "q": "Look at those clouds! It's starting ___.",
     "opts": [
      {
       "t": "to rain",
       "ok": true,
       "why": "*It's starting* уже с -ing, поэтому дальше — *to rain*: две -ing подряд нельзя."
      },
      {
       "t": "raining",
       "why": "Получится *starting raining* — две -ing подряд. Так нельзя: *starting to rain*."
      },
      {
       "t": "rain",
       "why": "После *start* нужна частица *to* (или -ing): *to rain*."
      }
     ],
     "retry": {
      "q": "Put the pasta in now — the water is beginning ___.",
      "opts": [
       {
        "t": "to boil",
        "ok": true,
        "why": "*is beginning* уже с -ing, поэтому дальше — *to boil*: две -ing подряд нельзя."
       },
       {
        "t": "boiling",
        "why": "Получится *beginning boiling* — две -ing подряд. Так нельзя: *beginning to boil*."
       },
       {
        "t": "boil",
        "why": "После *begin* нужна частица *to* (или -ing): *to boil*."
       }
      ]
     }
    },
    {
     "q": "Our school doesn't allow ___ phones in lessons.",
     "opts": [
      {
       "t": "using",
       "ok": true,
       "why": "После *allow* нет «кого» — значит, V-ing: allow *using* phones."
      },
      {
       "t": "to use",
       "why": "*to use* — если после allow есть «кто»: allow *us* to use. Здесь «кого» нет — *using*."
      },
      {
       "t": "use",
       "why": "После *allow* без «кого» — V-ing: *using*."
      }
     ],
     "retry": {
      "q": "The library doesn't permit ___ in the reading room.",
      "opts": [
       {
        "t": "eating",
        "ok": true,
        "why": "После *permit* нет «кого» — значит, V-ing: permit *eating*."
       },
       {
        "t": "to eat",
        "why": "*to eat* — если после permit есть «кто»: permit *visitors* to eat. Здесь «кого» нет — *eating*."
       },
       {
        "t": "eat",
        "why": "После *permit* без «кого» — V-ing: *eating*."
       }
      ]
     }
    },
    {
     "q": "Sorry, I hate ___ you, but your music is too loud.",
     "opts": [
      {
       "t": "to tell",
       "ok": true,
       "why": "Неприятно сказать прямо сейчас — *hate + to V*: I hate *to tell* you, but…"
      },
      {
       "t": "telling",
       "why": "*hate + -ing* — «терпеть не могу вообще». А тут неловко сказать прямо сейчас: *hate to tell*."
      },
      {
       "t": "tell",
       "why": "После *hate* нужна частица *to*: *to tell*."
      }
     ],
     "retry": {
      "q": "Excuse me, I hate ___ you, but could you move your car?",
      "opts": [
       {
        "t": "to bother",
        "ok": true,
        "why": "Неловкая просьба прямо сейчас — *hate + to V*: I hate *to bother* you, but…"
       },
       {
        "t": "bothering",
        "why": "*hate + -ing* — «терпеть не могу вообще». А тут неловко побеспокоить прямо сейчас: *hate to bother*."
       },
       {
        "t": "bother",
        "why": "После *hate* нужна частица *to*: *to bother*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "to + V или V-ing?",
   "say": "Какая форма глагола нужна? Разложи по столбикам.",
   "hint": "После *allow, advise, encourage, permit* смотри, есть ли «кто». Есть — *to V*. Нет — *V-ing*. Пассив (*are permitted*) — только *to V*.",
   "items": [
    {
     "cols": [
      "to + V",
      "V-ing"
     ],
     "cards": [
      {
       "t": "The doctor advised Dad … (walk) more.",
       "c": 0,
       "why": "Есть «кто» — *Dad*: advised Dad *to walk*."
      },
      {
       "t": "The doctor advised … (walk) every day.",
       "c": 1,
       "why": "«Кого» нет: advised *walking*."
      },
      {
       "t": "Our landlord doesn't allow … (keep) pets.",
       "c": 1,
       "why": "«Кого» нет: doesn't allow *keeping*."
      },
      {
       "t": "Our landlord doesn't allow tenants … (keep) pets.",
       "c": 0,
       "why": "Есть «кто» — *tenants*: allow tenants *to keep*."
      },
      {
       "t": "We aren't permitted … (park) here.",
       "c": 0,
       "why": "Пассив (*aren't permitted*) — только *to park*."
      },
      {
       "t": "Our teachers encourage … (read) at home.",
       "c": 1,
       "why": "«Кого» нет: encourage *reading*."
      }
     ],
     "why": "Есть «кто» после allow / advise / encourage / permit или пассив — to + V. Нет «кого» — V-ing.",
     "retry": {
      "cols": [
       "to + V",
       "V-ing"
      ],
      "cards": [
       {
        "t": "The coach advised us … (rest) before the match.",
        "c": 0,
        "why": "Есть «кто» — *us*: advised us *to rest*."
       },
       {
        "t": "The coach advised … (rest) before the match.",
        "c": 1,
        "why": "«Кого» нет: advised *resting*."
       },
       {
        "t": "The museum doesn't permit … (touch) the paintings.",
        "c": 1,
        "why": "«Кого» нет: doesn't permit *touching*."
       },
       {
        "t": "The museum doesn't permit visitors … (touch) the paintings.",
        "c": 0,
        "why": "Есть «кто» — *visitors*: permit visitors *to touch*."
       },
       {
        "t": "Pupils are encouraged … (ask) questions.",
        "c": 0,
        "why": "Пассив (*are encouraged*) — только *to ask*."
       },
       {
        "t": "This school allows … (wear) jeans on Fridays.",
        "c": 1,
        "why": "«Кого» нет: allows *wearing*."
       }
      ],
      "why": "Есть «кто» после allow / advise / encourage / permit или пассив — to + V. Нет «кого» — V-ing."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол из скобок в нужную форму. Если подходят два варианта — впиши любой.",
   "hint": "*begin, start, continue, intend* — с to или с -ing, смысл тот же. Но если глагол уже с -ing (*is starting*) — дальше только *to V*. Пассив (*are required*) — только *to V*.",
   "items": [
    {
     "q": "When we moved to the country, my mum started ___ (grow) her own vegetables.",
     "answers": [
      "to grow",
      "growing"
     ],
     "why": "После *start* — и *to grow*, и *growing*: смысл одинаковый.",
     "wrong": [
      {
       "a": [
        "grow"
       ],
       "why": "После *start* нужна частица *to* или -ing: *to grow* / *growing*."
      },
      {
       "a": [
        "grew"
       ],
       "why": "Прошедшее время уже в *started*. Дальше — *to grow* или *growing*."
      }
     ],
     "other": "После start — to + V или V-ing.",
     "retry": {
      "q": "After dinner we continued ___ (unpack) the boxes.",
      "answers": [
       "to unpack",
       "unpacking"
      ],
      "why": "После *continue* — и *to unpack*, и *unpacking*: смысл одинаковый.",
      "wrong": [
       {
        "a": [
         "unpack"
        ],
        "why": "После *continue* нужна частица *to* или -ing: *to unpack* / *unpacking*."
       },
       {
        "a": [
         "unpacked"
        ],
        "why": "Прошедшее время уже в *continued*. Дальше — *to unpack* или *unpacking*."
       }
      ],
      "other": "После continue — to + V или V-ing."
     }
    },
    {
     "q": "It's beginning ___ (get) dark. Let's go home.",
     "answers": [
      "to get"
     ],
     "why": "*is beginning* уже с -ing — дальше только *to get*.",
     "wrong": [
      {
       "a": [
        "getting"
       ],
       "why": "Получится *beginning getting* — две -ing подряд. Так нельзя: *to get*."
      },
      {
       "a": [
        "get"
       ],
       "why": "После *begin* нужна частица *to*: *to get*."
      }
     ],
     "other": "Две -ing подряд нельзя.",
     "retry": {
      "q": "Listen! The baby next door is starting ___ (cry) again.",
      "answers": [
       "to cry"
      ],
      "why": "*is starting* уже с -ing — дальше только *to cry*.",
      "wrong": [
       {
        "a": [
         "crying"
        ],
        "why": "Получится *starting crying* — две -ing подряд. Так нельзя: *to cry*."
       },
       {
        "a": [
         "cry"
        ],
        "why": "После *start* нужна частица *to*: *to cry*."
       }
      ],
      "other": "Две -ing подряд нельзя."
     }
    },
    {
     "q": "All students are required ___ (wear) a school uniform.",
     "answers": [
      "to wear"
     ],
     "why": "Пассив *are required* — только *to V*: *to wear*.",
     "wrong": [
      {
       "a": [
        "wearing"
       ],
       "why": "В пассиве (*are required*) -ing не ставим — только *to wear*."
      },
      {
       "a": [
        "wear"
       ],
       "why": "Нужна частица *to*: are required *to wear*."
      }
     ],
     "other": "В пассиве — только to + V.",
     "retry": {
      "q": "Visitors are not permitted ___ (take) photos in the museum.",
      "answers": [
       "to take"
      ],
      "why": "Пассив *are permitted* — только *to V*: *to take*.",
      "wrong": [
       {
        "a": [
         "taking"
        ],
        "why": "В пассиве (*are permitted*) -ing не ставим — только *to take*."
       },
       {
        "a": [
         "take"
        ],
        "why": "Нужна частица *to*: are permitted *to take*."
       }
      ],
      "other": "В пассиве — только to + V."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Правила нового дома",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "*allow* без «кого» — V-ing; пассив *are required* — *to V*; *hate to* — неловко сказать сейчас; *is beginning* — дальше *to V*.",
   "items": [
    {
     "names": [
      "Grace",
      "Oliver"
     ],
     "scene": "Грейс переехала в новую квартиру. Оливер спрашивает, как ей там.",
     "lines": [
      {
       "who": 1,
       "t": "So how's your new flat?"
      },
      {
       "who": 0,
       "t": "Lovely, but the rules are strict. They don't allow ___ music after ten.",
       "opts": [
        {
         "t": "playing",
         "ok": true,
         "why": "После *allow* нет «кого» — V-ing: allow *playing*."
        },
        {
         "t": "to play",
         "why": "*to play* — если есть «кто»: allow *us* to play. Здесь «кого» нет — *playing*."
        },
        {
         "t": "play",
         "why": "После *allow* без «кого» — V-ing: *playing*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And what about your cat?"
      },
      {
       "who": 0,
       "t": "Tenants are required ___ the landlord about pets.",
       "opts": [
        {
         "t": "to tell",
         "ok": true,
         "why": "Пассив *are required* — только *to V*: *to tell*."
        },
        {
         "t": "telling",
         "why": "В пассиве -ing не ставим — только *to tell*."
        },
        {
         "t": "tell",
         "why": "Нужна частица *to*: are required *to tell*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Well, I hate ___ it, but my building has even more rules!",
       "opts": [
        {
         "t": "to say",
         "ok": true,
         "why": "Неловко сказать прямо сейчас — *hate + to V*: I hate *to say* it, but…"
        },
        {
         "t": "saying",
         "why": "*hate + -ing* — «терпеть не могу вообще». Тут неловко сказать прямо сейчас: *hate to say*."
        },
        {
         "t": "say",
         "why": "После *hate* нужна частица *to*: *to say*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Ha-ha! It's beginning ___ like a competition!",
       "opts": [
        {
         "t": "to sound",
         "ok": true,
         "why": "*is beginning* уже с -ing — дальше *to sound*."
        },
        {
         "t": "sounding",
         "why": "Две -ing подряд (*beginning sounding*) нельзя: *to sound*."
        },
        {
         "t": "sound",
         "why": "После *begin* нужна частица *to*: *to sound*."
        }
       ]
      }
     ],
     "why": "allow + V-ing (без «кого»); пассив — только to V; hate to — неловко сказать сейчас; две -ing подряд нельзя.",
     "retry": {
      "names": [
       "Nick",
       "Zoe"
      ],
      "scene": "Ник и Зоя обсуждают правила в летнем лагере.",
      "lines": [
       {
        "who": 0,
        "t": "Did you like the summer camp?"
       },
       {
        "who": 1,
        "t": "Mostly. But they didn't permit ___ in the lake without a teacher.",
        "opts": [
         {
          "t": "swimming",
          "ok": true,
          "why": "После *permit* нет «кого» — V-ing: permit *swimming*."
         },
         {
          "t": "to swim",
          "why": "*to swim* — если есть «кто»: permit *us* to swim. Здесь «кого» нет — *swimming*."
         },
         {
          "t": "swim",
          "why": "После *permit* без «кого» — V-ing: *swimming*."
         }
        ]
       },
       {
        "who": 0,
        "t": "That's fair. What else?"
       },
       {
        "who": 1,
        "t": "We were advised ___ our phones at home!",
        "opts": [
         {
          "t": "to leave",
          "ok": true,
          "why": "Пассив *were advised* — только *to V*: *to leave*."
         },
         {
          "t": "leaving",
          "why": "В пассиве -ing не ставим — только *to leave*."
         },
         {
          "t": "leave",
          "why": "Нужна частица *to*: were advised *to leave*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I hate ___ you this, but our camp had the same rule.",
        "opts": [
         {
          "t": "to tell",
          "ok": true,
          "why": "Неловко сказать прямо сейчас — *hate + to V*: I hate *to tell* you…"
         },
         {
          "t": "telling",
          "why": "*hate + -ing* — «терпеть не могу вообще». Тут неловко сказать прямо сейчас: *hate to tell*."
         },
         {
          "t": "tell",
          "why": "После *hate* нужна частица *to*: *to tell*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Really? I'm starting ___ it's a good rule!",
        "opts": [
         {
          "t": "to think",
          "ok": true,
          "why": "*am starting* уже с -ing — дальше *to think*."
         },
         {
          "t": "thinking",
          "why": "Две -ing подряд (*starting thinking*) нельзя: *to think*."
         },
         {
          "t": "think",
          "why": "После *start* нужна частица *to*: *to think*."
         }
        ]
       }
      ],
      "why": "permit + V-ing (без «кого»); пассив — только to V; hate to — неловко сказать сейчас; две -ing подряд нельзя."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "Пассив: *They don't allow us to…* → *We aren't allowed to…* Если добавляешь «кого»: *advised walking* → *advised my grandad to walk*.",
   "items": [
    {
     "src": "They don't allow us to eat in the classroom.",
     "task": "Перестрой в пассив. Начни: We aren't allowed…",
     "answers": [
      "We aren't allowed to eat in the classroom.",
      "We are not allowed to eat in the classroom."
     ],
     "why": "Пассив *be allowed* — только *to V*: We aren't allowed *to eat*.",
     "wrong": [
      {
       "a": [
        "We aren't allowed eating in the classroom.",
        "We are not allowed eating in the classroom."
       ],
       "why": "В пассиве -ing не ставим — только *to eat*."
      },
      {
       "a": [
        "We aren't allowed eat in the classroom.",
        "We are not allowed eat in the classroom."
       ],
       "why": "Нужна частица *to*: allowed *to eat*."
      }
     ],
     "other": "Начни так: We aren't allowed to … — дальше без изменений.",
     "retry": {
      "src": "The school requires students to wear a uniform.",
      "task": "Перестрой в пассив. Начни: Students are required…",
      "answers": [
       "Students are required to wear a uniform."
      ],
      "why": "Пассив *be required* — только *to V*: Students are required *to wear*.",
      "wrong": [
       {
        "a": [
         "Students are required wearing a uniform."
        ],
        "why": "В пассиве -ing не ставим — только *to wear*."
       },
       {
        "a": [
         "Students are required wear a uniform."
        ],
        "why": "Нужна частица *to*: required *to wear*."
       }
      ],
      "other": "Начни так: Students are required to … — дальше без изменений."
     }
    },
    {
     "src": "The doctor advised walking every day.",
     "task": "Добавь, кому посоветовали: my grandad.",
     "answers": [
      "The doctor advised my grandad to walk every day."
     ],
     "why": "Появился «кто» — значит, *to V*: advised my grandad *to walk*.",
     "wrong": [
      {
       "a": [
        "The doctor advised my grandad walking every day."
       ],
       "why": "Когда после *advise* есть «кто», -ing не ставим: *to walk*."
      },
      {
       "a": [
        "The doctor advised to my grandad to walk every day.",
        "The doctor advised to my grandad walking every day."
       ],
       "why": "После *advise* «кто» идёт сразу, без *to*: advised *my grandad* to walk."
      }
     ],
     "other": "Начни так: The doctor advised my grandad to … ",
     "retry": {
      "src": "Our teacher encourages reading in English.",
      "task": "Добавь, кого поощряют: us.",
      "answers": [
       "Our teacher encourages us to read in English."
      ],
      "why": "Появился «кто» — значит, *to V*: encourages us *to read*.",
      "wrong": [
       {
        "a": [
         "Our teacher encourages us reading in English."
        ],
        "why": "Когда после *encourage* есть «кто», -ing не ставим: *to read*."
       },
       {
        "a": [
         "Our teacher encourages we to read in English."
        ],
        "why": "После глагола — *us*, а не we."
       }
      ],
      "other": "Начни так: Our teacher encourages us to … "
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Две -ing подряд нельзя. В пассиве (*be allowed*) — только *to V*.",
   "items": [
    {
     "q": "Какое предложение составлено неправильно?",
     "cards": [
      {
       "t": "It's starting snowing.",
       "ok": true,
       "why": "Две -ing подряд (*starting snowing*) нельзя: It's starting *to snow*. Поэтому лишнее."
      },
      {
       "t": "It's starting to snow.",
       "why": "Верно: после *starting* — *to snow*."
      },
      {
       "t": "It started snowing.",
       "why": "Верно: *started* без -ing, дальше можно *snowing*."
      },
      {
       "t": "It started to snow.",
       "why": "Верно: после *start* можно *to V*."
      },
      {
       "t": "It began to snow.",
       "why": "Верно: после *begin* можно *to V*."
      }
     ],
     "why": "start / begin + to V или V-ing — смысл одинаковый, но две -ing подряд нельзя.",
     "retry": {
      "q": "Какое предложение составлено неправильно?",
      "cards": [
       {
        "t": "We aren't allowed taking photos.",
        "ok": true,
        "why": "В пассиве -ing нельзя: We aren't allowed *to take* photos. Поэтому лишнее."
       },
       {
        "t": "We aren't allowed to take photos.",
        "why": "Верно: пассив — *to V*."
       },
       {
        "t": "They don't allow taking photos.",
        "why": "Верно: «кого» нет — V-ing."
       },
       {
        "t": "They don't allow us to take photos.",
        "why": "Верно: есть «кто» (us) — *to V*."
       },
       {
        "t": "Taking photos isn't allowed.",
        "why": "Верно: «Фотографировать не разрешается». Здесь -ing стоит в начале как название действия."
       }
      ],
      "why": "allow без «кого» — V-ing; allow + кто — to V; пассив — только to V."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После *allow, advise, encourage, permit, require* + кто — *to V*. Пассив — только *to V*. Две -ing подряд нельзя.",
   "items": [
    {
     "s": "Our teacher encouraged us writing a blog in English.",
     "bad": 4,
     "fix": [
      "to write"
     ],
     "why": "Есть «кто» (us) — значит, *to V*: encouraged us *to write*.",
     "wrong": [
      {
       "a": [
        "write"
       ],
       "why": "Нужна частица *to*: *to write*."
      }
     ],
     "pick": {
      "3": "*us* на месте. Ошибка в глаголе после него: есть «кто» — нужен to V."
     },
     "retry": {
      "s": "Mum advised me taking an umbrella.",
      "bad": 3,
      "fix": [
       "to take"
      ],
      "why": "Есть «кто» (me) — значит, *to V*: advised me *to take*.",
      "wrong": [
       {
        "a": [
         "take"
        ],
        "why": "Нужна частица *to*: *to take*."
       }
      ],
      "pick": {
       "2": "*me* на месте. Ошибка в глаголе после него: есть «кто» — нужен to V."
      }
     }
    },
    {
     "s": "Is it starting snowing again?",
     "bad": 3,
     "fix": [
      "to snow"
     ],
     "why": "*starting* уже с -ing — дальше *to snow*: две -ing подряд нельзя.",
     "wrong": [
      {
       "a": [
        "snow"
       ],
       "why": "Нужна частица *to*: *to snow*."
      }
     ],
     "pick": {
      "2": "*starting* на месте. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "Hurry up! It's beginning getting dark.",
      "bad": 4,
      "fix": [
       "to get"
      ],
      "why": "*beginning* уже с -ing — дальше *to get*: две -ing подряд нельзя.",
      "wrong": [
       {
        "a": [
         "get"
        ],
        "why": "Нужна частица *to*: *to get*."
       }
      ],
      "pick": {
       "3": "*beginning* на месте. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "You are not permitted bringing food into the cinema.",
     "bad": 4,
     "fix": [
      "to bring"
     ],
     "why": "Пассив *are permitted* — только *to V*: *to bring*.",
     "wrong": [
      {
       "a": [
        "bring"
       ],
       "why": "Нужна частица *to*: *to bring*."
      }
     ],
     "pick": {
      "3": "*permitted* на месте. Ошибка в глаголе после него: в пассиве — только to V."
     },
     "retry": {
      "s": "All visitors are required showing their tickets.",
      "bad": 4,
      "fix": [
       "to show"
      ],
      "why": "Пассив *are required* — только *to V*: *to show*.",
      "wrong": [
       {
        "a": [
         "show"
        ],
        "why": "Нужна частица *to*: *to show*."
       }
      ],
      "pick": {
       "3": "*required* на месте. Ошибка в глаголе после него: в пассиве — только to V."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "begin / start / continue / intend — с to или -ing, кроме двух -ing подряд. allow и т. п.: «кто» → to V, нет «кого» → V-ing, пассив → to V.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "We intend to paint the kitchen yellow.",
       "ok": true,
       "why": "Всё верно: после *intend* можно *to V*.",
       "brief": "intend + to V."
      },
      {
       "s": "The landlord doesn't allow us having parties.",
       "ok": false,
       "why": "Есть «кто» (us) — значит, *to V*: allow us *to have* parties.",
       "brief": "Нужно allow us to have."
      },
      {
       "s": "She continued talking on the phone.",
       "ok": true,
       "why": "Всё верно: после *continue* можно V-ing.",
       "brief": "continue + V-ing."
      },
      {
       "s": "Drivers are required wearing seat belts.",
       "ok": false,
       "why": "Пассив — только *to V*: are required *to wear*.",
       "brief": "Нужно required to wear."
      },
      {
       "s": "It's beginning to look like winter.",
       "ok": true,
       "why": "Всё верно: *is beginning* + *to V* — две -ing подряд не получилось.",
       "brief": "beginning to look."
      }
     ],
     "why": "begin / start / continue / intend — to или -ing; allow / advise / permit / require: «кто» → to V, без «кого» → V-ing, пассив → to V.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "My brother started learning Spanish last year.",
        "ok": true,
        "why": "Всё верно: после *start* можно V-ing.",
        "brief": "start + V-ing."
       },
       {
        "s": "The doctor advised her resting for a week.",
        "ok": false,
        "why": "Есть «кто» (her) — значит, *to V*: advised her *to rest*.",
        "brief": "Нужно advised her to rest."
       },
       {
        "s": "The weather is starting getting warmer.",
        "ok": false,
        "why": "Две -ing подряд нельзя: is starting *to get* warmer.",
        "brief": "Нужно starting to get."
       },
       {
        "s": "We were encouraged to bring our own lunch.",
        "ok": true,
        "why": "Всё верно: пассив — *to V*.",
        "brief": "were encouraged to bring."
       },
       {
        "s": "This hotel doesn't permit smoking.",
        "ok": true,
        "why": "Всё верно: «кого» нет — V-ing.",
        "brief": "permit + V-ing."
       }
      ],
      "why": "begin / start / continue / intend — to или -ing; allow / advise / permit / require: «кто» → to V, без «кого» → V-ing, пассив → to V."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини английскую фразу с переводом.",
   "hint": "*hate + -ing* — не люблю вообще; *hate to* — неловко сейчас. *be allowed to* — разрешено; *advised us to* — посоветовали нам.",
   "items": [
    {
     "pairs": [
      {
       "l": "It started to rain.",
       "r": "Начался дождь.",
       "why": "*start to V* = *start V-ing* — «начать»."
      },
      {
       "l": "We aren't allowed to swim here.",
       "r": "Нам здесь нельзя купаться.",
       "why": "*aren't allowed to* — «не разрешено»."
      },
      {
       "l": "They advised us to leave early.",
       "r": "Нам посоветовали выехать пораньше.",
       "why": "*advised us to* — «посоветовали нам»."
      },
      {
       "l": "I hate waiting for buses.",
       "r": "Терпеть не могу ждать автобус.",
       "why": "*hate + -ing* — не люблю вообще, всегда."
      },
      {
       "l": "I hate to say it, but the cake is burnt.",
       "r": "Не хочется это говорить, но пирог сгорел.",
       "why": "*hate to* — неловко сказать прямо сейчас."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "We continued to walk.",
        "r": "Мы продолжали идти.",
        "why": "*continue to V* = *continue V-ing* — «продолжать»."
       },
       {
        "l": "Pets aren't permitted in the flat.",
        "r": "Животных в квартире держать нельзя.",
        "why": "*aren't permitted* — «не разрешается» (официально)."
       },
       {
        "l": "The coach encouraged us to try again.",
        "r": "Тренер подбодрил нас попробовать ещё раз.",
        "why": "*encouraged us to* — «поощрил, подбодрил нас»."
       },
       {
        "l": "I hate cleaning windows.",
        "r": "Терпеть не могу мыть окна.",
        "why": "*hate + -ing* — не люблю вообще, всегда."
       },
       {
        "l": "I hate to wake you, but it's time to go.",
        "r": "Не хочется тебя будить, но пора идти.",
        "why": "*hate to* — неловко сделать прямо сейчас."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Пассив *be allowed / be encouraged* + *to V*. *I hate to…, but…* — вежливо о неприятном.",
   "items": [
    {
     "ru": "Нам не разрешают пользоваться телефонами на уроках.",
     "words": [
      "we",
      "aren't",
      "allowed",
      "to",
      "use",
      "our",
      "phones",
      "in",
      "lessons"
     ],
     "extra": [
      "using"
     ],
     "answer": "We aren't allowed to use our phones in lessons.",
     "why": "Пассив *aren't allowed* — только *to V*: *to use*.",
     "extraWhy": {
      "using": "В пассиве -ing не ставим: aren't allowed *to use*."
     },
     "other": "Начни с We aren't allowed, потом to + глагол.",
     "retry": {
      "ru": "Учеников поощряют задавать вопросы.",
      "words": [
       "students",
       "are",
       "encouraged",
       "to",
       "ask",
       "questions"
      ],
      "extra": [
       "asking"
      ],
      "answer": "Students are encouraged to ask questions.",
      "why": "Пассив *are encouraged* — только *to V*: *to ask*.",
      "extraWhy": {
       "asking": "В пассиве -ing не ставим: are encouraged *to ask*."
      },
      "other": "Начни с Students are encouraged, потом to + глагол."
     }
    },
    {
     "ru": "Не хочется тебя беспокоить, но мне нужна помощь.",
     "words": [
      "I",
      "hate",
      "to",
      "bother",
      "you,",
      "but",
      "I",
      "need",
      "some",
      "help"
     ],
     "extra": [
      "bothering"
     ],
     "answer": "I hate to bother you, but I need some help.",
     "why": "Неловкая просьба прямо сейчас — *hate to V*: I hate *to bother* you, but…",
     "extraWhy": {
      "bothering": "*hate + -ing* — «не люблю вообще». Здесь неловко сейчас: *to bother*."
     },
     "other": "Начни с I hate to bother you, потом but …",
     "retry": {
      "ru": "Не хочется тебя перебивать, но нам пора идти.",
      "words": [
       "I",
       "hate",
       "to",
       "interrupt",
       "you,",
       "but",
       "we",
       "have",
       "to",
       "go"
      ],
      "extra": [
       "interrupting"
      ],
      "answer": "I hate to interrupt you, but we have to go.",
      "why": "Неловко прямо сейчас — *hate to V*: I hate *to interrupt* you, but…",
      "extraWhy": {
       "interrupting": "*hate + -ing* — «не люблю вообще». Здесь неловко сейчас: *to interrupt*."
      },
      "other": "Начни с I hate to interrupt you, потом but …"
     }
    }
   ]
  }
 ]
};
