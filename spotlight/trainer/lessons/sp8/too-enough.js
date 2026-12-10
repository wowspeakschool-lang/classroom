/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-too-enough",
 "grade": 8,
 "group": "10+",
 "module": "Module 4 · Be Yourself",
 "topic": "too / enough",
 "title": "too / enough: too big, not big enough",
 "video": "10+/10+/13+/Too + Enough + clothes/video1787081155.mp4",
 "memo": {
  "rule": "*too* — «слишком» (больше, чем нужно, и это мешает). *enough* — «достаточно». Главное — место: {b:too} стоит *перед* прилагательным или наречием, {o:enough} — *после* него.",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "*слишком*",
     "{b:too} + прил./наречие",
     "These jeans are {b:too} *tight*.\nЭти джинсы слишком узкие."
    ],
    [
     "*достаточно*",
     "прил./наречие + {o:enough}",
     "This coat is *warm* {o:enough}.\nЭто пальто достаточно тёплое."
    ],
    [
     "*недостаточно*",
     "{r:not} … прил./наречие + {o:enough}",
     "He {r:isn't} *tall* {o:enough}.\nОн недостаточно высокий."
    ]
   ]
  },
  "tables": [
   {
    "title": "too или very?",
    "head": [
     "",
     "Пример",
     "Смысл"
    ],
    "rows": [
     [
      "{b:very}",
      "The jacket is {b:very} expensive, but I can buy it.\nКуртка очень дорогая, но я могу её купить.",
      "{g:много, но можно}"
     ],
     [
      "{b:too}",
      "The jacket is {b:too} expensive. I can't buy it.\nКуртка слишком дорогая. Я не могу её купить.",
      "{r:больше нормы — плохо}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "These boots are enough big.",
    "good": "These boots are big enough.",
    "why": "*enough* стоит *после* прилагательного."
   },
   {
    "bad": "It's to hot in here.",
    "good": "It's too hot in here.",
    "why": "«Слишком» — *too* (две o). *to* — это «к, в»."
   },
   {
    "bad": "Jack runs too fast, so he always wins.",
    "good": "Jack runs very fast, so he always wins.",
    "why": "Если это хорошо — *very*. *too* — когда мешает."
   }
  ],
  "remember": "{b:too} — *перед* словом: {b:too} big. {o:enough} — *после* слова: big {o:enough}.",
  "note": "С наречиями так же: You speak {b:too} *quickly*. He doesn't run *fast* {o:enough}.",
  "examples": [
   {
    "en": "These trousers are too long for me.",
    "ru": "Эти брюки мне слишком длинные."
   },
   {
    "en": "Is this T-shirt big enough for you?",
    "ru": "Эта футболка тебе достаточно большая?"
   },
   {
    "en": "I'm not tall enough for the basketball team.",
    "ru": "Я недостаточно высокий для баскетбольной команды."
   },
   {
    "en": "You're walking too slowly — we'll be late!",
    "ru": "Ты идёшь слишком медленно — мы опоздаем!"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "too или enough?",
   "hint": "*too* («слишком») — перед прилагательным: too small. *enough* («достаточно») — после: big enough.",
   "items": [
    {
     "q": "These shoes are ___ small. I need a bigger size.",
     "opts": [
      {
       "t": "too",
       "ok": true,
       "why": "Нужен размер больше — значит, туфли *слишком* маленькие: *too small*."
      },
      {
       "t": "enough",
       "why": "*enough* — «достаточно», и оно стоит *после* прилагательного (small enough). А здесь туфли «слишком маленькие»: *too small*."
      },
      {
       "t": "to",
       "why": "*to* — «к, в». «Слишком» пишется с двумя o: *too*."
      }
     ],
     "retry": {
      "q": "This skirt is ___ short. I don't want to wear it.",
      "opts": [
       {
        "t": "too",
        "ok": true,
        "why": "Не хочет надевать — юбка *слишком* короткая: *too short*."
       },
       {
        "t": "enough",
        "why": "*enough* — «достаточно», и оно стоит *после* прилагательного. А здесь «слишком короткая»: *too short*."
       },
       {
        "t": "to",
        "why": "*to* — «к, в». «Слишком» пишется с двумя o: *too*."
       }
      ]
     }
    },
    {
     "q": "The jacket fits me well. It's big ___.",
     "opts": [
      {
       "t": "enough",
       "ok": true,
       "why": "Куртка сидит хорошо — она *достаточно* большая: *big enough* (enough после прилагательного)."
      },
      {
       "t": "too",
       "why": "*too* ставят *перед* прилагательным, и значит оно «слишком». Здесь всё хорошо — «достаточно»: *big enough*."
      },
      {
       "t": "very",
       "why": "*very* тоже ставят *перед* прилагательным (very big). После big подходит только *enough*."
      }
     ],
     "retry": {
      "q": "Don't worry, the water isn't cold. It's warm ___ for a swim.",
      "opts": [
       {
        "t": "enough",
        "ok": true,
        "why": "Вода хорошая — *достаточно* тёплая: *warm enough*."
       },
       {
        "t": "too",
        "why": "*too* ставят *перед* прилагательным, и значит оно «слишком». Здесь «достаточно тёплая»: *warm enough*."
       },
       {
        "t": "very",
        "why": "*very* ставят *перед* прилагательным (very warm). После warm подходит только *enough*."
       }
      ]
     }
    },
    {
     "q": "My little brother can't go on this ride. He isn't ___.",
     "opts": [
      {
       "t": "tall enough",
       "ok": true,
       "why": "«Недостаточно высокий» — *not tall enough*: enough после прилагательного."
      },
      {
       "t": "enough tall",
       "why": "*enough* не ставят перед прилагательным. Правильно: *tall enough*."
      },
      {
       "t": "too tall",
       "why": "*too tall* — «слишком высокий». Но маленький брат как раз недостаточно высокий: *isn't tall enough*."
      }
     ],
     "retry": {
      "q": "I can't hear you. Your voice isn't ___.",
      "opts": [
       {
        "t": "loud enough",
        "ok": true,
        "why": "«Недостаточно громкий» — *not loud enough*: enough после прилагательного."
       },
       {
        "t": "enough loud",
        "why": "*enough* не ставят перед прилагательным. Правильно: *loud enough*."
       },
       {
        "t": "too loud",
        "why": "*too loud* — «слишком громкий». Но тебя *не слышно* — голос недостаточно громкий: *isn't loud enough*."
       }
      ]
     }
    },
    {
     "q": "This dress is ___ expensive, but it's beautiful, so I'm going to buy it.",
     "opts": [
      {
       "t": "very",
       "ok": true,
       "why": "Дорого, но купить можно и хочется — это *very* («очень»). *too* значило бы, что купить нельзя."
      },
      {
       "t": "too",
       "why": "*too* — «слишком»: больше нормы, купить *нельзя*. А платье всё-таки покупают — значит, просто *very expensive*."
      },
      {
       "t": "enough",
       "why": "*enough* не ставят перед прилагательным, да и смысл другой. Здесь «очень дорогое»: *very*."
      }
     ],
     "retry": {
      "q": "The film was ___ long, but it was great and I enjoyed every minute.",
      "opts": [
       {
        "t": "very",
        "ok": true,
        "why": "Длинный, но понравился — это *very* («очень»). *too long* значило бы, что это плохо."
       },
       {
        "t": "too",
        "why": "*too long* — «слишком длинный», то есть это мешало. А фильм понравился — значит, просто *very long*."
       },
       {
        "t": "enough",
        "why": "*enough* не ставят перед прилагательным, да и смысл другой. Здесь «очень длинный»: *very*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Проблема или всё в порядке?",
   "hint": "*too* + прилагательное и *not … enough* — это проблема: слишком много или мало. *… enough* без not — всё хорошо.",
   "items": [
    {
     "cols": [
      "Проблема",
      "Всё в порядке"
     ],
     "why": "*too* и *not … enough* — проблема; прилагательное + *enough* — всё в порядке.",
     "cards": [
      {
       "t": "The trousers are too short.",
       "c": 0,
       "why": "*too short* — слишком короткие: проблема."
      },
      {
       "t": "The coat is warm enough for winter.",
       "c": 1,
       "why": "*warm enough* — достаточно тёплое: всё хорошо."
      },
      {
       "t": "These boots aren't big enough.",
       "c": 0,
       "why": "*aren't big enough* — недостаточно большие: проблема."
      },
      {
       "t": "The music is too loud.",
       "c": 0,
       "why": "*too loud* — слишком громко: проблема."
      },
      {
       "t": "She speaks English well enough.",
       "c": 1,
       "why": "*well enough* — достаточно хорошо: всё в порядке."
      },
      {
       "t": "This T-shirt is long enough.",
       "c": 1,
       "why": "*long enough* — достаточно длинная: всё в порядке."
      }
     ],
     "retry": {
      "cols": [
       "Проблема",
       "Всё в порядке"
      ],
      "why": "*too* и *not … enough* — проблема; прилагательное + *enough* — всё в порядке.",
      "cards": [
       {
        "t": "The jumper is too tight.",
        "c": 0,
        "why": "*too tight* — слишком тесный: проблема."
       },
       {
        "t": "The room is big enough for a party.",
        "c": 1,
        "why": "*big enough* — достаточно большая: всё хорошо."
       },
       {
        "t": "The soup isn't hot enough.",
        "c": 0,
        "why": "*isn't hot enough* — недостаточно горячий: проблема."
       },
       {
        "t": "You're talking too quickly.",
        "c": 0,
        "why": "*too quickly* — слишком быстро: проблема."
       },
       {
        "t": "Your hair is long enough for a ponytail.",
        "c": 1,
        "why": "*long enough* — достаточно длинные: всё хорошо."
       },
       {
        "t": "The tea is cool enough now.",
        "c": 1,
        "why": "*cool enough* — достаточно остыл: всё в порядке."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "К какому слову относятся too и enough?",
   "hint": "*too* стоит прямо *перед* своим словом, *enough* — прямо *после* своего слова.",
   "items": [
    {
     "task": "Нажми на все прилагательные и наречия, к которым относятся too или enough.",
     "text": "My new jeans are too tight and the jacket isn't warm enough. The shop assistant spoke too quickly and I didn't understand her. But the boots are comfortable enough.",
     "ok": [
      5,
      10,
      17,
      27
     ],
     "why": "too стоит перед словом: too *tight*, too *quickly*. enough — после слова: *warm* enough, *comfortable* enough.",
     "notes": {
      "1": "*new* — прилагательное, но too и enough к нему не относятся.",
      "8": "*jacket* — существительное. enough стоит после *warm*: warm enough.",
      "14": "*assistant* — существительное. too относится к *quickly*: too quickly."
     },
     "retry": {
      "task": "Нажми на все прилагательные и наречия, к которым относятся too или enough.",
      "text": "This bag is too heavy and the handles aren't strong enough. My sister walks too slowly and we're late. But the weather is nice enough for a picnic.",
      "ok": [
       4,
       9,
       15,
       23
      ],
      "why": "too стоит перед словом: too *heavy*, too *slowly*. enough — после слова: *strong* enough, *nice* enough.",
      "notes": {
       "7": "*handles* — существительное. enough относится к *strong*: strong enough.",
       "12": "*sister* — существительное. too относится к *slowly*.",
       "18": "*late* — прилагательное, но too и enough к нему не относятся."
      }
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши too или enough",
   "hint": "*too* — «слишком», ставим *перед* словом. *enough* — «достаточно», ставим *после* слова.",
   "items": [
    {
     "q": "I can't wear these trainers. They're ___ big for me.",
     "answers": [
      "too"
     ],
     "why": "«Слишком большие» — *too big*: too перед прилагательным.",
     "wrong": [
      {
       "a": [
        "enough"
       ],
       "why": "*enough* стоит *после* прилагательного (big enough) и значит «достаточно». А кроссовки слишком большие: *too*."
      },
      {
       "a": [
        "to",
        "two"
       ],
       "why": "«Слишком» пишется *too* — с двумя o."
      }
     ],
     "other": "Нужно одно слово со значением «слишком».",
     "retry": {
      "q": "I don't want this hat. It's ___ small for my head.",
      "answers": [
       "too"
      ],
      "why": "«Слишком маленькая» — *too small*: too перед прилагательным.",
      "wrong": [
       {
        "a": [
         "enough"
        ],
        "why": "*enough* стоит *после* прилагательного и значит «достаточно». А шапка слишком маленькая: *too*."
       },
       {
        "a": [
         "to",
         "two"
        ],
        "why": "«Слишком» пишется *too* — с двумя o."
       }
      ],
      "other": "Нужно одно слово со значением «слишком»."
     }
    },
    {
     "q": "Take this sweater. It's warm ___ for a cold evening.",
     "answers": [
      "enough"
     ],
     "why": "«Достаточно тёплый» — *warm enough*: enough после прилагательного.",
     "wrong": [
      {
       "a": [
        "too"
       ],
       "why": "*too* ставят *перед* прилагательным, и оно значит «слишком». После warm — *enough*."
      },
      {
       "a": [
        "enougth",
        "enogh",
        "enouhg",
        "enuf"
       ],
       "why": "Пишется *enough*: e-n-o-u-g-h."
      }
     ],
     "other": "Нужно слово «достаточно».",
     "retry": {
      "q": "Don't worry, these gloves are big ___ for your hands.",
      "answers": [
       "enough"
      ],
      "why": "«Достаточно большие» — *big enough*: enough после прилагательного.",
      "wrong": [
       {
        "a": [
         "too"
        ],
        "why": "*too* ставят *перед* прилагательным, и оно значит «слишком». После big — *enough*."
       },
       {
        "a": [
         "enougth",
         "enogh",
         "enouhg",
         "enuf"
        ],
        "why": "Пишется *enough*: e-n-o-u-g-h."
       }
      ],
      "other": "Нужно слово «достаточно»."
     }
    },
    {
     "q": "Please speak more slowly. You're speaking ___ quickly.",
     "answers": [
      "too"
     ],
     "why": "«Слишком быстро» — *too quickly*: too перед наречием.",
     "wrong": [
      {
       "a": [
        "enough"
       ],
       "why": "*enough* стоит *после* наречия (quickly enough). Здесь «слишком быстро»: *too quickly*."
      },
      {
       "a": [
        "very"
       ],
       "why": "*very quickly* — просто «очень быстро». Но раз просят говорить медленнее — это *слишком* быстро: *too*."
      },
      {
       "a": [
        "to",
        "two"
       ],
       "why": "«Слишком» пишется *too* — с двумя o."
      }
     ],
     "other": "Нужно одно слово со значением «слишком».",
     "retry": {
      "q": "We missed the bus because you walked ___ slowly.",
      "answers": [
       "too"
      ],
      "why": "«Слишком медленно» — *too slowly*: too перед наречием.",
      "wrong": [
       {
        "a": [
         "enough"
        ],
        "why": "*enough* стоит *после* наречия (slowly enough). Здесь «слишком медленно»: *too slowly*."
       },
       {
        "a": [
         "very"
        ],
        "why": "*very slowly* — просто «очень медленно». Но из-за этого опоздали — значит, *слишком* медленно: *too*."
       },
       {
        "a": [
         "to",
         "two"
        ],
        "why": "«Слишком» пишется *too* — с двумя o."
       }
      ],
      "other": "Нужно одно слово со значением «слишком»."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В магазине одежды",
   "hint": "*too* — «слишком», перед словом (too tight). *enough* — «достаточно», после слова (long enough). Если всё хорошо — *very*, а не too.",
   "items": [
    {
     "names": [
      "Kate",
      "Mum"
     ],
     "scene": "Кейт с мамой выбирают ей новые джинсы и куртку.",
     "lines": [
      {
       "who": 1,
       "t": "How are the jeans, Kate?"
      },
      {
       "who": 0,
       "t": "They're ___ tight. I can't sit down in them!",
       "opts": [
        {
         "t": "too",
         "ok": true,
         "why": "Даже сесть нельзя — значит, *слишком* узкие: *too tight*."
        },
        {
         "t": "enough",
         "why": "*enough* — «достаточно», и оно стоит *после* прилагательного. А джинсы мешают — *too tight*."
        },
        {
         "t": "very",
         "why": "*very tight* — «очень узкие», но мешать не обязательно. Сесть нельзя — это *слишком*: *too*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Try these. They're a bigger size."
      },
      {
       "who": 0,
       "t": "Much better! And they're ___ now — not short like my old ones.",
       "opts": [
        {
         "t": "long enough",
         "ok": true,
         "why": "Не короткие, как старые, — *достаточно* длинные: *long enough*."
        },
        {
         "t": "enough long",
         "why": "*enough* стоит *после* прилагательного: *long enough*."
        },
        {
         "t": "too long",
         "why": "*too long* — «слишком длинные», это проблема. А Кейт довольна: джинсы не короткие — *long enough*."
        }
       ]
      },
      {
       "who": 1,
       "t": "What about this jacket? Is it warm enough for winter?"
      },
      {
       "who": 0,
       "t": "No, it isn't ___. It's really thin.",
       "opts": [
        {
         "t": "warm enough",
         "ok": true,
         "why": "Куртка тонкая — *недостаточно тёплая*: *isn't warm enough*."
        },
        {
         "t": "too warm",
         "why": "*too warm* — «слишком тёплая». А куртка тонкая — она *недостаточно* тёплая: *warm enough*."
        },
        {
         "t": "enough warm",
         "why": "*enough* стоит *после* прилагательного: *warm enough*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK, let's buy the jeans. They're ___ cheap today — only twenty pounds!",
       "opts": [
        {
         "t": "very",
         "ok": true,
         "why": "Дёшево — и это хорошо: *very cheap*. *too* — когда это плохо."
        },
        {
         "t": "too",
         "why": "*too cheap* — «слишком дешёвые», как будто это плохо. Мама рада цене — *very cheap*."
        }
       ]
      }
     ],
     "why": "too — перед словом и только когда «слишком, мешает»; enough — после слова; если просто «очень» — very.",
     "retry": {
      "names": [
       "Ben",
       "Dad"
      ],
      "scene": "Бен с папой выбирают ему кроссовки и спортивную куртку.",
      "lines": [
       {
        "who": 1,
        "t": "Do the trainers fit, Ben?"
       },
       {
        "who": 0,
        "t": "No, they're ___ small. My toes hurt!",
        "opts": [
         {
          "t": "too",
          "ok": true,
          "why": "Пальцам больно — значит, *слишком* маленькие: *too small*."
         },
         {
          "t": "enough",
          "why": "*enough* стоит *после* прилагательного и значит «достаточно». А кроссовки жмут — *too small*."
         },
         {
          "t": "very",
          "why": "*very small* — «очень маленькие», но не обязательно жмут. Больно — это *слишком*: *too*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Try a bigger size, then."
       },
       {
        "who": 0,
        "t": "These are great. They're ___ now.",
        "opts": [
         {
          "t": "big enough",
          "ok": true,
          "why": "Теперь как раз — *достаточно* большие: *big enough*."
         },
         {
          "t": "enough big",
          "why": "*enough* стоит *после* прилагательного: *big enough*."
         },
         {
          "t": "too big",
          "why": "*too big* — «слишком большие». А они отличные — значит, *big enough*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And this jacket? Is it light enough for running?"
       },
       {
        "who": 0,
        "t": "No, it isn't ___. It's really heavy.",
        "opts": [
         {
          "t": "light enough",
          "ok": true,
          "why": "Куртка тяжёлая — *недостаточно лёгкая*: *isn't light enough*."
         },
         {
          "t": "too light",
          "why": "*too light* — «слишком лёгкая». А она тяжёлая — значит, *недостаточно* лёгкая: *light enough*."
         },
         {
          "t": "enough light",
          "why": "*enough* стоит *после* прилагательного: *light enough*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Let's take the trainers. They're ___ comfortable, aren't they?",
        "opts": [
         {
          "t": "very",
          "ok": true,
          "why": "Удобно — и это хорошо: *very comfortable*. *too* — когда это плохо."
         },
         {
          "t": "too",
          "why": "*too comfortable* — «слишком удобные», как будто это плохо. Папа хвалит кроссовки — *very comfortable*."
         }
        ]
       }
      ],
      "why": "too — перед словом и только когда «слишком, мешает»; enough — после слова; если просто «очень» — very."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*too* стоит *перед* прилагательным или наречием, *enough* — *после*.",
   "items": [
    {
     "q": "Три фразы составлены правильно, одна — с ошибкой. Найди её.",
     "why": "too — перед словом (too short, too slowly), enough — после (big enough). «enough long» — ошибка.",
     "cards": [
      {
       "t": "enough long",
       "ok": true,
       "why": "Ошибка: *enough* стоит *после* прилагательного — *long enough*."
      },
      {
       "t": "too short",
       "why": "Верно: *too* перед прилагательным."
      },
      {
       "t": "big enough",
       "why": "Верно: *enough* после прилагательного."
      },
      {
       "t": "too slowly",
       "why": "Верно: *too* перед наречием."
      }
     ],
     "retry": {
      "q": "Три фразы составлены правильно, одна — с ошибкой. Найди её.",
      "why": "too — перед словом (too tight), enough — после (warm enough, fast enough). «tall too» — ошибка.",
      "cards": [
       {
        "t": "tall too",
        "ok": true,
        "why": "Ошибка: *too* стоит *перед* прилагательным — *too tall*."
       },
       {
        "t": "warm enough",
        "why": "Верно: *enough* после прилагательного."
       },
       {
        "t": "too tight",
        "why": "Верно: *too* перед прилагательным."
       },
       {
        "t": "fast enough",
        "why": "Верно: *enough* после наречия."
       }
      ]
     }
    },
    {
     "q": "В трёх предложениях говорится о проблеме, а в одном — всё хорошо. Какое лишнее?",
     "why": "too … и not … enough — проблема. Прилагательное + enough без not — всё в порядке.",
     "cards": [
      {
       "t": "The coat is warm enough.",
       "ok": true,
       "why": "Лишнее: *warm enough* — пальто достаточно тёплое, всё хорошо."
      },
      {
       "t": "The coat is too small.",
       "why": "Проблема: *too small* — слишком маленькое."
      },
      {
       "t": "The coat isn't long enough.",
       "why": "Проблема: *isn't long enough* — недостаточно длинное."
      },
      {
       "t": "The coat is too expensive.",
       "why": "Проблема: *too expensive* — слишком дорогое."
      }
     ],
     "retry": {
      "q": "В трёх предложениях говорится о проблеме, а в одном — всё хорошо. Какое лишнее?",
      "why": "too … и not … enough — проблема. Прилагательное + enough без not — всё в порядке.",
      "cards": [
       {
        "t": "The shoes are big enough.",
        "ok": true,
        "why": "Лишнее: *big enough* — туфли достаточно большие, всё хорошо."
       },
       {
        "t": "The shoes are too tight.",
        "why": "Проблема: *too tight* — слишком тесные."
       },
       {
        "t": "The shoes aren't comfortable enough.",
        "why": "Проблема: *aren't comfortable enough* — недостаточно удобные."
       },
       {
        "t": "The shoes are too old.",
        "why": "Проблема: *too old* — слишком старые."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "*too* — прямо перед прилагательным, *enough* — прямо после него. not — после is/are.",
   "items": [
    {
     "ru": "Эта куртка недостаточно тёплая для зимы.",
     "words": [
      "this",
      "jacket",
      "isn't",
      "warm",
      "enough",
      "for",
      "winter"
     ],
     "answer": "This jacket isn't warm enough for winter.",
     "why": "*isn't warm enough* — enough сразу после warm.",
     "extra": [
      "too"
     ],
     "extraWhy": {
      "too": "*too* — «слишком». А здесь «недостаточно тёплая» — это *isn't warm enough*, too не нужно."
     },
     "wrong": [
      {
       "a": "this jacket isn't enough warm for winter",
       "why": "*enough* стоит *после* прилагательного: *warm enough*."
      }
     ],
     "other": "Начни с This jacket isn't …, а enough поставь сразу после warm.",
     "retry": {
      "ru": "Эти брюки недостаточно длинные для моего брата.",
      "words": [
       "these",
       "trousers",
       "aren't",
       "long",
       "enough",
       "for",
       "my",
       "brother"
      ],
      "answer": "These trousers aren't long enough for my brother.",
      "why": "*aren't long enough* — enough сразу после long.",
      "extra": [
       "too"
      ],
      "extraWhy": {
       "too": "*too* — «слишком». А здесь «недостаточно длинные» — это *aren't long enough*, too не нужно."
      },
      "wrong": [
       {
        "a": "these trousers aren't enough long for my brother",
        "why": "*enough* стоит *после* прилагательного: *long enough*."
       }
      ],
      "other": "Начни с These trousers aren't …, а enough поставь сразу после long."
     }
    },
    {
     "ru": "Ты говоришь слишком быстро.",
     "words": [
      "you",
      "are",
      "speaking",
      "too",
      "quickly"
     ],
     "answer": "You are speaking too quickly.",
     "why": "*too quickly* — too прямо перед наречием.",
     "extra": [
      "enough"
     ],
     "extraWhy": {
      "enough": "*enough* — «достаточно». А здесь «слишком быстро» — *too quickly*."
     },
     "wrong": [
      {
       "a": "you are speaking quickly too",
       "why": "*too* стоит *перед* наречием: *too quickly*. В конце предложения too значит «тоже»."
      },
      {
       "a": "you are too speaking quickly",
       "why": "*too* относится к quickly — ставим его прямо перед ним: speaking *too quickly*."
      }
     ],
     "other": "Начни с You are speaking …, а too поставь перед quickly.",
     "retry": {
      "ru": "Мой дедушка водит слишком медленно.",
      "words": [
       "my",
       "grandad",
       "drives",
       "too",
       "slowly"
      ],
      "answer": "My grandad drives too slowly.",
      "why": "*too slowly* — too прямо перед наречием.",
      "extra": [
       "enough"
      ],
      "extraWhy": {
       "enough": "*enough* — «достаточно». А здесь «слишком медленно» — *too slowly*."
      },
      "wrong": [
       {
        "a": "my grandad drives slowly too",
        "why": "*too* стоит *перед* наречием: *too slowly*. В конце предложения too значит «тоже»."
       },
       {
        "a": "my grandad too drives slowly",
        "why": "*too* относится к slowly — ставим его прямо перед ним: drives *too slowly*."
       }
      ],
      "other": "Начни с My grandad drives …, а too поставь перед slowly."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "*too* — перед словом, *enough* — после. *too* — только когда «слишком, мешает»; если просто «очень» — very.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "too — перед прилагательным или наречием, enough — после; «слишком» пишется too.",
     "rows": [
      {
       "s": "These jeans are too tight.",
       "ok": true,
       "why": "*too* перед прилагательным tight — всё верно.",
       "brief": "too перед прилагательным."
      },
      {
       "s": "The room isn't enough big.",
       "ok": false,
       "why": "*enough* стоит *после* прилагательного: The room isn't *big enough*.",
       "brief": "Нужно big enough."
      },
      {
       "s": "She sings well enough.",
       "ok": true,
       "why": "*enough* после наречия well — всё верно.",
       "brief": "enough после наречия."
      },
      {
       "s": "It's to cold today.",
       "ok": false,
       "why": "«Слишком» — *too*: It's *too* cold today.",
       "brief": "Нужно too."
      },
      {
       "s": "He doesn't run fast enough.",
       "ok": true,
       "why": "*fast enough* — enough после наречия, отрицание через doesn't. Всё верно.",
       "brief": "enough после fast."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "too — перед прилагательным или наречием, enough — после; «слишком» пишется too.",
      "rows": [
       {
        "s": "This bag is too heavy.",
        "ok": true,
        "why": "*too* перед прилагательным heavy — всё верно.",
        "brief": "too перед прилагательным."
       },
       {
        "s": "My hair isn't enough long.",
        "ok": false,
        "why": "*enough* стоит *после* прилагательного: My hair isn't *long enough*.",
        "brief": "Нужно long enough."
       },
       {
        "s": "You don't speak loudly enough.",
        "ok": true,
        "why": "*enough* после наречия loudly — всё верно.",
        "brief": "enough после наречия."
       },
       {
        "s": "The tea is to hot.",
        "ok": false,
        "why": "«Слишком» — *too*: The tea is *too* hot.",
        "brief": "Нужно too."
       },
       {
        "s": "Is the coat warm enough?",
        "ok": true,
        "why": "*warm enough* — enough после прилагательного. Всё верно.",
        "brief": "enough после warm."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь написание *too* (две o) и смысл: *too* — «слишком, мешает», а если хорошо — *very*.",
   "items": [
    {
     "s": "These shoes are to small for me.",
     "bad": 3,
     "fix": [
      "too"
     ],
     "why": "«Слишком» пишется *too* — с двумя o.",
     "wrong": [
      {
       "a": [
        "two"
       ],
       "why": "*two* — «два». «Слишком» — *too*."
      },
      {
       "a": [
        "very"
       ],
       "why": "*very small* — просто «очень маленькие». «Мне малы» — это *too small*."
      }
     ],
     "pick": {
      "4": "*small* стоит правильно: too small.",
      "1": "*shoes* стоит правильно."
     },
     "retry": {
      "s": "You talk to quickly. I can't understand you.",
      "bad": 2,
      "fix": [
       "too"
      ],
      "why": "«Слишком» пишется *too* — с двумя o.",
      "wrong": [
       {
        "a": [
         "two"
        ],
        "why": "*two* — «два». «Слишком» — *too*."
       },
       {
        "a": [
         "very"
        ],
        "why": "*very quickly* — просто «очень быстро». Раз понять нельзя — *too quickly*."
       }
      ],
      "pick": {
       "3": "*quickly* стоит правильно: too quickly.",
       "1": "*talk* стоит правильно."
      }
     }
    },
    {
     "s": "Jack runs too fast, so he always wins the race.",
     "bad": 2,
     "fix": [
      "very",
      "really",
      "extremely"
     ],
     "why": "Бегает быстро — и поэтому побеждает, это хорошо. Значит, не «слишком», а «очень»: *very fast*.",
     "wrong": [
      {
       "a": [
        "enough"
       ],
       "why": "*enough* не ставят перед наречием (fast enough). Здесь нужно «очень»: *very*."
      },
      {
       "a": [
        "to"
       ],
       "why": "*to* — «к, в». Здесь нужно «очень»: *very*."
      }
     ],
     "pick": {
      "3": "*fast* стоит правильно. Ошибка в слове перед ним.",
      "7": "*wins* стоит правильно."
     },
     "retry": {
      "s": "This film is too funny. I love it!",
      "bad": 3,
      "fix": [
       "very",
       "really",
       "extremely",
       "so"
      ],
      "why": "Фильм нравится — это хорошо. Значит, не «слишком», а «очень»: *very funny*.",
      "wrong": [
       {
        "a": [
         "enough"
        ],
        "why": "*enough* не ставят перед прилагательным (funny enough). Здесь нужно «очень»: *very*."
       },
       {
        "a": [
         "to"
        ],
        "why": "*to* — «к, в». Здесь нужно «очень»: *very*."
       }
      ],
      "pick": {
       "4": "*funny* стоит правильно. Ошибка в слове перед ним.",
       "6": "*love* стоит правильно."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "«Слишком короткий» = «недостаточно длинный»: too short → *not long enough*. Возьми слово-противоположность.",
   "items": [
    {
     "src": "The skirt is too short. (long)",
     "task": "Скажи то же самое со словами *not … enough*.",
     "answers": [
      "The skirt isn't long enough.",
      "The skirt is not long enough."
     ],
     "why": "*too short* = *not long enough*: enough после long.",
     "wrong": [
      {
       "a": [
        "The skirt isn't enough long.",
        "The skirt is not enough long."
       ],
       "why": "*enough* стоит *после* прилагательного: *long enough*."
      },
      {
       "a": [
        "The skirt is long enough."
       ],
       "why": "Без *not* смысл обратный: «достаточно длинная». Нужно *isn't long enough*."
      }
     ],
     "other": "Начни с The skirt isn't … и поставь enough после long.",
     "retry": {
      "src": "The box is too small. (big)",
      "task": "Скажи то же самое со словами *not … enough*.",
      "answers": [
       "The box isn't big enough.",
       "The box is not big enough."
      ],
      "why": "*too small* = *not big enough*: enough после big.",
      "wrong": [
       {
        "a": [
         "The box isn't enough big.",
         "The box is not enough big."
        ],
        "why": "*enough* стоит *после* прилагательного: *big enough*."
       },
       {
        "a": [
         "The box is big enough."
        ],
        "why": "Без *not* смысл обратный: «достаточно большая». Нужно *isn't big enough*."
       }
      ],
      "other": "Начни с The box isn't … и поставь enough после big."
     }
    },
    {
     "src": "The water isn't warm enough. (cold)",
     "task": "Скажи то же самое со словом *too*.",
     "answers": [
      "The water is too cold.",
      "The water's too cold."
     ],
     "why": "*not warm enough* = *too cold*: too перед cold.",
     "wrong": [
      {
       "a": [
        "The water is cold too.",
        "The water is to cold."
       ],
       "why": "«Слишком» — *too*, и стоит оно *перед* прилагательным: *too cold*."
      },
      {
       "a": [
        "The water isn't too cold.",
        "The water is not too cold."
       ],
       "why": "*not* здесь не нужно: «недостаточно тёплая» = «*слишком* холодная» — *is too cold*."
      }
     ],
     "other": "Начни с The water is … и поставь too перед cold.",
     "retry": {
      "src": "Your sister isn't old enough. (young)",
      "task": "Скажи то же самое со словом *too*.",
      "answers": [
       "Your sister is too young.",
       "Your sister's too young."
      ],
      "why": "*not old enough* = *too young*: too перед young.",
      "wrong": [
       {
        "a": [
         "Your sister is young too.",
         "Your sister is to young."
        ],
        "why": "«Слишком» — *too*, и стоит оно *перед* прилагательным: *too young*."
       },
       {
        "a": [
         "Your sister isn't too young.",
         "Your sister is not too young."
        ],
        "why": "*not* здесь не нужно: «недостаточно взрослая» = «*слишком* маленькая» — *is too young*."
       }
      ],
      "other": "Начни с Your sister is … и поставь too перед young."
     }
    },
    {
     "src": "He speaks too quietly. (loudly)",
     "task": "Скажи то же самое со словами *not … enough*.",
     "answers": [
      "He doesn't speak loudly enough.",
      "He does not speak loudly enough."
     ],
     "why": "*too quietly* = *doesn't speak loudly enough*: enough после наречия loudly.",
     "wrong": [
      {
       "a": [
        "He doesn't speak enough loudly.",
        "He does not speak enough loudly."
       ],
       "why": "*enough* стоит *после* наречия: *loudly enough*."
      },
      {
       "a": [
        "He speaks loudly enough."
       ],
       "why": "Без *not* смысл обратный: «достаточно громко». Нужно *doesn't speak loudly enough*."
      },
      {
       "a": [
        "He isn't speak loudly enough.",
        "He don't speak loudly enough."
       ],
       "why": "Отрицание с he в Present Simple — *doesn't* + глагол."
      }
     ],
     "other": "Начни с He doesn't speak … и поставь enough после loudly.",
     "retry": {
      "src": "She drives too slowly. (fast)",
      "task": "Скажи то же самое со словами *not … enough*.",
      "answers": [
       "She doesn't drive fast enough.",
       "She does not drive fast enough."
      ],
      "why": "*too slowly* = *doesn't drive fast enough*: enough после наречия fast.",
      "wrong": [
       {
        "a": [
         "She doesn't drive enough fast.",
         "She does not drive enough fast."
        ],
        "why": "*enough* стоит *после* наречия: *fast enough*."
       },
       {
        "a": [
         "She drives fast enough."
        ],
        "why": "Без *not* смысл обратный: «достаточно быстро». Нужно *doesn't drive fast enough*."
       },
       {
        "a": [
         "She isn't drive fast enough.",
         "She don't drive fast enough."
        ],
        "why": "Отрицание с she в Present Simple — *doesn't* + глагол."
       }
      ],
      "other": "Начни с She doesn't drive … и поставь enough после fast."
     }
    }
   ]
  }
 ]
};
