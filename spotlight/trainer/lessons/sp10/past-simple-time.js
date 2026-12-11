/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-past-simple-time",
 "grade": 10,
 "group": "10+",
 "module": "Module 5 · Holidays",
 "topic": "Past Simple",
 "title": "Past Simple: yesterday, last week, two days ago, in 2010",
 "video": "10+/10+/Tense overview (Present Simple, Past Simple, Present Perfect)/video1078674295.mp4",
 "memo": {
  "rule": "Past Simple — когда действие *было и закончилось* в прошлом, и часто сказано, *когда*: {g:yesterday}, {g:last} week, two days {g:ago}, {g:in} 2010.",
  "table": {
   "head": [
    "Слово",
    "Как",
    "Пример"
   ],
   "rows": [
    [
     "{g:yesterday}",
     "вчера\n(yesterday morning, yesterday evening)",
     "We arrived in Rome {g:yesterday}.\nМы приехали в Рим вчера."
    ],
    [
     "{g:last}",
     "last night / week / summer / year\n(*без* предлога)",
     "I went to Spain {g:last summer}.\nЯ ездил в Испанию прошлым летом."
    ],
    [
     "{g:ago}",
     "срок + ago\n(ago — *после* срока)",
     "We met {g:two years ago}.\nМы познакомились два года назад."
    ],
    [
     "{g:in, at}",
     "in 2010, in May\nat 6 o'clock",
     "The plane landed {g:at 6 o'clock}.\nСамолёт приземлился в 6 часов."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "We went to Paris ago two years.",
    "good": "We went to Paris two years ago.",
    "why": "ago ставим *после* срока: two years ago."
   },
   {
    "bad": "I visited Gran on last Sunday.",
    "good": "I visited Gran last Sunday.",
    "why": "С last предлог не нужен."
   },
   {
    "bad": "Yesterday we go to the beach.",
    "good": "Yesterday we went to the beach.",
    "why": "yesterday — прошлое: *went*."
   }
  ],
  "remember": "Видишь {g:yesterday, last…, … ago, in 2010} — глагол в Past Simple. ago — всегда *после* срока: three days {g:ago} (= три дня назад).",
  "note": "in — с годом и месяцем (in 1961, in July), at — с часами (at 7 o'clock). А с last и yesterday предлог не нужен.",
  "examples": [
   {
    "en": "Yuri Gagarin flew into space in 1961.",
    "ru": "Юрий Гагарин полетел в космос в 1961 году."
   },
   {
    "en": "We came back from our holiday three days ago.",
    "ru": "Мы вернулись из отпуска три дня назад."
   },
   {
    "en": "Last night it rained, so we stayed in the tent.",
    "ru": "Вчера вечером шёл дождь, и мы остались в палатке."
   },
   {
    "en": "Our train left at 8 o'clock yesterday morning.",
    "ru": "Наш поезд ушёл вчера в 8 утра."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Когда это было?",
   "hint": "срок + ago; last + week / summer; yesterday + morning / evening; in + год; at + часы.",
   "items": [
    {
     "q": "We flew to Greece three weeks ___.",
     "opts": [
      {
       "t": "ago",
       "ok": true,
       "why": "«Три недели назад» → three weeks *ago*: ago после срока."
      },
      {
       "t": "last",
       "why": "last ставят *перед* словом: last week. «Три недели назад» → three weeks *ago*."
      },
      {
       "t": "before",
       "why": "«Назад от сегодняшнего дня» → *ago*: three weeks ago."
      }
     ],
     "retry": {
      "q": "My parents got married fifteen years ___.",
      "opts": [
       {
        "t": "ago",
        "ok": true,
        "why": "«Пятнадцать лет назад» → fifteen years *ago*."
       },
       {
        "t": "last",
        "why": "last ставят *перед* словом: last year. «Пятнадцать лет назад» → *ago*."
       },
       {
        "t": "before",
        "why": "«Назад от сегодняшнего дня» → *ago*: fifteen years ago."
       }
      ]
     }
    },
    {
     "q": "I saw a dolphin ___ morning!",
     "opts": [
      {
       "t": "yesterday",
       "ok": true,
       "why": "«Вчера утром» → *yesterday morning*."
      },
      {
       "t": "last",
       "why": "last morning не говорят. «Вчера утром» → *yesterday morning*."
      },
      {
       "t": "ago",
       "why": "ago ставят после срока (two days ago). «Вчера утром» → *yesterday morning*."
      }
     ],
     "retry": {
      "q": "We went camping ___ weekend.",
      "opts": [
       {
        "t": "last",
        "ok": true,
        "why": "«В прошлые выходные» → *last weekend*."
       },
       {
        "t": "yesterday",
        "why": "yesterday weekend не говорят. «В прошлые выходные» → *last weekend*."
       },
       {
        "t": "ago",
        "why": "ago ставят после срока (a week ago). Здесь → *last weekend*."
       }
      ]
     }
    },
    {
     "q": "The first Harry Potter film came out ___ 2001.",
     "opts": [
      {
       "t": "in",
       "ok": true,
       "why": "С годом — *in*: in 2001."
      },
      {
       "t": "on",
       "why": "on — с днём (on Monday). С годом — *in*."
      },
      {
       "t": "at",
       "why": "at — с часами (at 6 o'clock). С годом — *in*."
      }
     ],
     "retry": {
      "q": "Our plane landed ___ 7 o'clock in the morning.",
      "opts": [
       {
        "t": "at",
        "ok": true,
        "why": "С часами — *at*: at 7 o'clock."
       },
       {
        "t": "in",
        "why": "in — с годом и месяцем. С часами — *at*."
       },
       {
        "t": "on",
        "why": "on — с днём. С часами — *at*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Прошлое или нет?",
   "say": "Разложи слова: с какими нужен Past Simple?",
   "hint": "Было и закончилось: yesterday, last…, … ago, in 2015. Обычно, сейчас, в будущем — не Past Simple.",
   "items": [
    {
     "cols": [
      "Past Simple (уже было)",
      "Не прошлое"
     ],
     "why": "yesterday, ago, last, in 2015 — прошлое. every day, now, tomorrow, next week — нет.",
     "cards": [
      {
       "t": "yesterday",
       "c": 0,
       "why": "вчера — прошлое."
      },
      {
       "t": "two days ago",
       "c": 0,
       "why": "два дня назад — прошлое."
      },
      {
       "t": "in 2015",
       "c": 0,
       "why": "в 2015 году — прошлое."
      },
      {
       "t": "last summer",
       "c": 0,
       "why": "прошлым летом — прошлое."
      },
      {
       "t": "every day",
       "c": 1,
       "why": "каждый день — то, что бывает обычно."
      },
      {
       "t": "tomorrow",
       "c": 1,
       "why": "завтра — будущее."
      },
      {
       "t": "now",
       "c": 1,
       "why": "сейчас — настоящее."
      },
      {
       "t": "next week",
       "c": 1,
       "why": "на следующей неделе — будущее."
      }
     ],
     "retry": {
      "cols": [
       "Past Simple (уже было)",
       "Не прошлое"
      ],
      "why": "last night, ago, in 1999, yesterday evening — прошлое. usually, next year, at the moment, every summer — нет.",
      "cards": [
       {
        "t": "last night",
        "c": 0,
        "why": "вчера вечером — прошлое."
       },
       {
        "t": "an hour ago",
        "c": 0,
        "why": "час назад — прошлое."
       },
       {
        "t": "in 1999",
        "c": 0,
        "why": "в 1999 году — прошлое."
       },
       {
        "t": "yesterday evening",
        "c": 0,
        "why": "вчера вечером — прошлое."
       },
       {
        "t": "usually",
        "c": 1,
        "why": "обычно — то, что бывает регулярно."
       },
       {
        "t": "next year",
        "c": 1,
        "why": "в следующем году — будущее."
       },
       {
        "t": "at the moment",
        "c": 1,
        "why": "в данный момент — настоящее."
       },
       {
        "t": "every summer",
        "c": 1,
        "why": "каждое лето — то, что бывает регулярно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Past Simple.",
   "hint": "Есть yesterday, last…, ago, in + год — значит, Past Simple: правильные + -ed, неправильные — своя форма.",
   "items": [
    {
     "q": "We ___ at the hotel two hours ago. (arrive)",
     "answers": [
      "arrived"
     ],
     "why": "two hours ago — прошлое: *arrived*.",
     "wrong": [
      {
       "a": [
        "arrive",
        "arrives"
       ],
       "why": "ago — прошлое: нужно *arrived*."
      }
     ],
     "other": "arrive + d.",
     "retry": {
      "q": "My brother ___ his arm last winter. (break)",
      "answers": [
       "broke"
      ],
      "why": "last winter — прошлое: break — *broke*.",
      "wrong": [
       {
        "a": [
         "breaked"
        ],
        "why": "break — неправильный: *broke*."
       },
       {
        "a": [
         "broken"
        ],
        "why": "broken — третья форма. В Past Simple — *broke*."
       },
       {
        "a": [
         "break",
         "breaks"
        ],
        "why": "last winter — прошлое: *broke*."
       }
      ],
      "other": "Нужна вторая форма break."
     }
    },
    {
     "q": "Columbus ___ to America in 1492. (sail)",
     "answers": [
      "sailed"
     ],
     "why": "in 1492 — прошлое: *sailed*.",
     "wrong": [
      {
       "a": [
        "sail",
        "sails"
       ],
       "why": "in 1492 — давно в прошлом: *sailed*."
      },
      {
       "a": [
        "sailled"
       ],
       "why": "В sail две гласные (ai) — не удваиваем: *sailed*."
      }
     ],
     "other": "sail + ed.",
     "retry": {
      "q": "Yuri Gagarin ___ into space in 1961. (fly)",
      "answers": [
       "flew"
      ],
      "why": "in 1961 — прошлое: fly — *flew*.",
      "wrong": [
       {
        "a": [
         "flied",
         "flyed"
        ],
        "why": "fly — неправильный: *flew*."
       },
       {
        "a": [
         "fly",
         "flies"
        ],
        "why": "in 1961 — прошлое: *flew*."
       }
      ],
      "other": "Нужна вторая форма fly."
     }
    },
    {
     "q": "I ___ my best friend at a summer camp five years ago. (meet)",
     "answers": [
      "met"
     ],
     "why": "five years ago — прошлое: meet — *met*.",
     "wrong": [
      {
       "a": [
        "meeted"
       ],
       "why": "meet — неправильный: *met*."
      },
      {
       "a": [
        "meet",
        "meets"
       ],
       "why": "ago — прошлое: *met*."
      }
     ],
     "other": "Нужна вторая форма meet.",
     "retry": {
      "q": "We ___ to the mountains last July. (go)",
      "answers": [
       "went"
      ],
      "why": "last July — прошлое: go — *went*.",
      "wrong": [
       {
        "a": [
         "goed"
        ],
        "why": "go — неправильный: *went*."
       },
       {
        "a": [
         "go",
         "goes"
        ],
        "why": "last July — прошлое: *went*."
       }
      ],
      "other": "Нужна вторая форма go."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "ago — после срока: three days ago. С last предлог не нужен.",
   "items": [
    {
     "ru": "Мы приехали в Лондон три дня назад.",
     "words": [
      "we",
      "arrived",
      "in",
      "London",
      "three",
      "days",
      "ago"
     ],
     "extra": [
      "last"
     ],
     "answer": "We arrived in London three days ago.",
     "alt": [
      "Three days ago we arrived in London."
     ],
     "why": "«Три дня назад» → three days *ago*: ago после срока.",
     "extraWhy": {
      "last": "last — «прошлый» (last week). «Назад» → ago."
     },
     "wrong": [
      {
       "a": "We arrived in London ago three days.",
       "why": "ago ставим *после* срока: three days ago."
      }
     ],
     "other": "We + arrived + in London + three days ago.",
     "retry": {
      "ru": "Я ездил в Рим два года назад.",
      "words": [
       "I",
       "went",
       "to",
       "Rome",
       "two",
       "years",
       "ago"
      ],
      "extra": [
       "before"
      ],
      "answer": "I went to Rome two years ago.",
      "alt": [
       "Two years ago I went to Rome."
      ],
      "why": "«Два года назад» → two years *ago*.",
      "extraWhy": {
       "before": "«Назад от сегодняшнего дня» → ago, не before."
      },
      "wrong": [
       {
        "a": "I went to Rome ago two years.",
        "why": "ago ставим *после* срока: two years ago."
       }
      ],
      "other": "I + went + to Rome + two years ago."
     }
    },
    {
     "ru": "Прошлым летом мы ходили в поход.",
     "words": [
      "we",
      "went",
      "camping",
      "last",
      "summer"
     ],
     "extra": [
      "on"
     ],
     "answer": "We went camping last summer.",
     "alt": [
      "Last summer we went camping."
     ],
     "why": "*last summer* — без предлога.",
     "extraWhy": {
      "on": "С last предлог не нужен: last summer."
     },
     "other": "We + went camping + last summer.",
     "retry": {
      "ru": "В прошлую субботу я навестил бабушку.",
      "words": [
       "I",
       "visited",
       "my",
       "gran",
       "last",
       "Saturday"
      ],
      "extra": [
       "on"
      ],
      "answer": "I visited my gran last Saturday.",
      "alt": [
       "Last Saturday I visited my gran."
      ],
      "why": "*last Saturday* — без предлога.",
      "extraWhy": {
       "on": "С last предлог не нужен: last Saturday."
      },
      "other": "I + visited + my gran + last Saturday."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Фото с каникул",
   "hint": "yesterday, last…, … ago, in + год — Past Simple. ago — после срока.",
   "items": [
    {
     "names": [
      "Ella",
      "Tom"
     ],
     "scene": "Элла показывает Тому фотографии с каникул в Италии.",
     "lines": [
      {
       "who": 0,
       "t": "Look at this photo. I took it in Venice ___.",
       "opts": [
        {
         "t": "last summer",
         "ok": true,
         "why": "Фото уже сделано → прошлое: *last summer*."
        },
        {
         "t": "next summer",
         "why": "next summer — следующим летом, будущее. А фото уже есть, I *took* it → last summer."
        },
        {
         "t": "every summer",
         "why": "every summer — «каждое лето», так говорят о привычке. Здесь одна поездка → last summer."
        }
       ]
      },
      {
       "who": 1,
       "t": "Beautiful! When did you get back?"
      },
      {
       "who": 0,
       "t": "We ___ home two weeks ago.",
       "opts": [
        {
         "t": "came",
         "ok": true,
         "why": "two weeks ago — прошлое: come — *came*."
        },
        {
         "t": "come",
         "why": "ago — прошлое: нужно *came*."
        },
        {
         "t": "comed",
         "why": "come — неправильный: *came*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Was it your first time in Venice?"
      },
      {
       "who": 0,
       "t": "No, we were there ___ 2019 too.",
       "opts": [
        {
         "t": "in",
         "ok": true,
         "why": "С годом — *in*: in 2019."
        },
        {
         "t": "on",
         "why": "on — с днём недели. С годом — *in*."
        },
        {
         "t": "at",
         "why": "at — с часами. С годом — *in*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Lucky you! I ___ Venice a long time ago, when I was six.",
       "opts": [
        {
         "t": "visited",
         "ok": true,
         "why": "a long time ago — прошлое: *visited*."
        },
        {
         "t": "visit",
         "why": "ago — прошлое: нужно *visited*."
        }
       ]
      }
     ],
     "why": "last summer, two weeks ago, in 2019, a long time ago — прошлое, глаголы в Past Simple: took, came, visited.",
     "retry": {
      "names": [
       "Jake",
       "Mia"
      ],
      "scene": "Джейк рассказывает Мие, как они чуть не опоздали на самолёт.",
      "lines": [
       {
        "who": 0,
        "t": "We nearly missed our flight ___!",
        "opts": [
         {
          "t": "yesterday",
          "ok": true,
          "why": "Это уже случилось → *yesterday*."
         },
         {
          "t": "tomorrow",
          "why": "tomorrow — завтра. А они уже чуть не опоздали (missed) → yesterday."
         },
         {
          "t": "ago",
          "why": "ago нужен срок: two days ago. Одно слово «вчера» → yesterday."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh no! What happened?"
       },
       {
        "who": 0,
        "t": "Our taxi ___ late. It came at ten, not at nine.",
        "opts": [
         {
          "t": "was",
          "ok": true,
          "why": "Это было вчера: the taxi — *was*."
         },
         {
          "t": "is",
          "why": "is — настоящее. Это было вчера → *was*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And the plane left ___ half past ten!",
        "opts": [
         {
          "t": "at",
          "ok": true,
          "why": "С часами — *at*: at half past ten."
         },
         {
          "t": "in",
          "why": "in — с годом и месяцем. С часами — *at*."
         },
         {
          "t": "on",
          "why": "on — с днём. С часами — *at*."
         }
        ]
       },
       {
        "who": 1,
        "t": "So what did you do?"
       },
       {
        "who": 0,
        "t": "We ___ to the gate as fast as we could!",
        "opts": [
         {
          "t": "ran",
          "ok": true,
          "why": "Это было вчера: run — *ran*."
         },
         {
          "t": "run",
          "why": "run — настоящее время. Это было вчера → *ran*."
         },
         {
          "t": "runned",
          "why": "run — неправильный: *ran*."
         }
        ]
       }
      ],
      "why": "yesterday, at half past ten — прошлое и точное время. Глаголы — в Past Simple: was, came, left, ran."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "С ago, last, yesterday, in + год — Past Simple. С годом — in, с часами — at.",
   "items": [
    {
     "s": "Two years ago my family move to a new flat.",
     "bad": 5,
     "fix": [
      "moved"
     ],
     "why": "two years ago — прошлое: *moved*.",
     "wrong": [
      {
       "a": [
        "moves"
       ],
       "why": "ago — прошлое: *moved*."
      }
     ],
     "pick": {
      "2": "two years ago — верно: ago после срока.",
      "8": "new flat — верно."
     },
     "retry": {
      "s": "Last spring we go to Paris for a week.",
      "bad": 3,
      "fix": [
       "went"
      ],
      "why": "last spring — прошлое: *went*.",
      "wrong": [
       {
        "a": [
         "goed"
        ],
        "why": "go — неправильный: *went*."
       },
       {
        "a": [
         "goes"
        ],
        "why": "last spring — прошлое: *went*."
       }
      ],
      "pick": {
       "0": "Last spring — верно, без предлога."
      }
     }
    },
    {
     "s": "My grandad was born on 1955.",
     "bad": 4,
     "fix": [
      "in"
     ],
     "why": "С годом — *in*: in 1955.",
     "wrong": [
      {
       "a": [
        "at"
       ],
       "why": "at — с часами. С годом — *in*."
      }
     ],
     "pick": {
      "2": "was born — верно.",
      "3": "was born — верно."
     },
     "retry": {
      "s": "The concert started in 8 o'clock.",
      "bad": 3,
      "fix": [
       "at"
      ],
      "why": "С часами — *at*: at 8 o'clock.",
      "wrong": [
       {
        "a": [
         "on"
        ],
        "why": "on — с днём. С часами — *at*."
       }
      ],
      "pick": {
       "2": "started — верно: Past Simple."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Смотри на слова-подсказки: yesterday, ago, last — прошлое; now — сейчас.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые должны быть в Past Simple, но стоят в настоящем.",
     "text": "Yesterday we go to the zoo. We see a baby elephant there. It was born three weeks ago. Now it lives with its mum and plays all day.",
     "ok": [
      2,
      7
     ],
     "notes": {
      "20": "*Now* — сейчас: lives — верно.",
      "25": "*Now* — сейчас: plays — верно.",
      "13": "three weeks ago — прошлое: was born — верно."
     },
     "why": "Yesterday → went, saw. was born — верно (ago). lives, plays — верно: это происходит сейчас (now).",
     "retry": {
      "task": "Нажми на все глаголы, которые должны быть в Past Simple, но стоят в настоящем.",
      "text": "Last summer my cousin visit us. We take him to the lake every day. He lives in Canada now. He flew home two weeks ago.",
      "ok": [
       4,
       7
      ],
      "notes": {
       "15": "*now* — сейчас: lives — верно.",
       "20": "two weeks ago — прошлое: flew — верно."
      },
      "why": "Last summer → visited, took. flew — верно (ago). lives — верно: он живёт там сейчас."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи, когда это было",
   "say": "Перепиши предложение целиком с новым словом-подсказкой.",
   "hint": "Новое слово — прошлое, значит, глагол в Past Simple. ago — после срока; с last предлог не нужен.",
   "items": [
    {
     "src": "I go to the swimming pool every Saturday.",
     "task": "Замени every Saturday на *last Saturday*.",
     "answers": [
      "I went to the swimming pool last Saturday.",
      "Last Saturday I went to the swimming pool."
     ],
     "why": "last Saturday — прошлое: go → *went*.",
     "wrong": [
      {
       "a": [
        "I go to the swimming pool last Saturday."
       ],
       "why": "last Saturday — прошлое: *went*."
      },
      {
       "a": [
        "I went to the swimming pool on last Saturday."
       ],
       "why": "С last предлог не нужен: *last Saturday*."
      }
     ],
     "other": "I + went + to the swimming pool + last Saturday.",
     "retry": {
      "src": "We have pizza every Friday.",
      "task": "Замени every Friday на *last Friday*.",
      "answers": [
       "We had pizza last Friday.",
       "Last Friday we had pizza."
      ],
      "why": "last Friday — прошлое: have → *had*.",
      "wrong": [
       {
        "a": [
         "We have pizza last Friday."
        ],
        "why": "last Friday — прошлое: *had*."
       },
       {
        "a": [
         "We had pizza on last Friday."
        ],
        "why": "С last предлог не нужен: *last Friday*."
       }
      ],
      "other": "We + had + pizza + last Friday."
     }
    },
    {
     "src": "Kate is in Rome now.",
     "task": "Замени now на *two days ago*.",
     "answers": [
      "Kate was in Rome two days ago.",
      "Two days ago Kate was in Rome."
     ],
     "why": "two days ago — прошлое: is → *was*.",
     "wrong": [
      {
       "a": [
        "Kate is in Rome two days ago."
       ],
       "why": "ago — прошлое: *was*."
      },
      {
       "a": [
        "Kate was in Rome ago two days."
       ],
       "why": "ago ставим *после* срока: two days ago."
      }
     ],
     "other": "Kate + was + in Rome + two days ago.",
     "retry": {
      "src": "My cousins are in London now.",
      "task": "Замени now на *a week ago*.",
      "answers": [
       "My cousins were in London a week ago.",
       "A week ago my cousins were in London."
      ],
      "why": "a week ago — прошлое: are → *were*.",
      "wrong": [
       {
        "a": [
         "My cousins are in London a week ago."
        ],
        "why": "ago — прошлое: *were*."
       },
       {
        "a": [
         "My cousins were in London ago a week."
        ],
        "why": "ago ставим *после* срока: a week ago."
       },
       {
        "a": [
         "My cousins was in London a week ago."
        ],
        "why": "my cousins — они: *were*."
       }
      ],
      "other": "My cousins + were + in London + a week ago."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или ошибка?",
   "hint": "С yesterday, last, ago, in + год — Past Simple. ago — после срока, с last — без предлога.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "We went to Spain two years ago.",
       "ok": true,
       "why": "two years ago + went. Верно.",
       "brief": "two years ago — верно."
      },
      {
       "s": "I saw him on last Monday.",
       "ok": false,
       "why": "С last предлог не нужен: I saw him *last Monday*.",
       "brief": "Нужно: last Monday."
      },
      {
       "s": "My mum was born in 1985.",
       "ok": true,
       "why": "С годом — in. Верно.",
       "brief": "in 1985 — верно."
      },
      {
       "s": "We visit the museum yesterday.",
       "ok": false,
       "why": "yesterday — прошлое: We *visited* the museum.",
       "brief": "Нужно: visited."
      },
      {
       "s": "They left an hour ago.",
       "ok": true,
       "why": "an hour ago + left. Верно.",
       "brief": "an hour ago — верно."
      }
     ],
     "why": "ago — после срока; last — без предлога; in + год; с ними — Past Simple.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "The film started at 7 o'clock.",
        "ok": true,
        "why": "С часами — at. Верно.",
        "brief": "at 7 o'clock — верно."
       },
       {
        "s": "We met ago three years.",
        "ok": false,
        "why": "ago ставим после срока: We met *three years ago*.",
        "brief": "Нужно: three years ago."
       },
       {
        "s": "I bought this hat last summer.",
        "ok": true,
        "why": "last summer + bought. Верно.",
        "brief": "last summer — верно."
       },
       {
        "s": "He goes to Paris last week.",
        "ok": false,
        "why": "last week — прошлое: He *went* to Paris.",
        "brief": "Нужно: went."
       },
       {
        "s": "My grandparents got married in 1970.",
        "ok": true,
        "why": "in 1970 + got married. Верно.",
        "brief": "in 1970 — верно."
       }
      ],
      "why": "ago — после срока; last — без предлога; at + часы, in + год; с ними — Past Simple."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Слово-подсказка и перевод",
   "say": "Соедини английское выражение с переводом.",
   "hint": "ago — «назад», last — «прошлый», yesterday — «вчера».",
   "items": [
    {
     "pairs": [
      {
       "l": "two days ago",
       "r": "два дня назад",
       "why": "срок + ago = «… назад»."
      },
      {
       "l": "last night",
       "r": "вчера вечером",
       "why": "last night — вчера вечером, прошлой ночью."
      },
      {
       "l": "yesterday morning",
       "r": "вчера утром",
       "why": "yesterday + morning."
      },
      {
       "l": "in 2010",
       "r": "в 2010 году",
       "why": "in + год."
      },
      {
       "l": "last week",
       "r": "на прошлой неделе",
       "why": "last + week."
      },
      {
       "l": "an hour ago",
       "r": "час назад",
       "why": "срок + ago."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "a week ago",
        "r": "неделю назад",
        "why": "срок + ago = «… назад»."
       },
       {
        "l": "last summer",
        "r": "прошлым летом",
        "why": "last + summer."
       },
       {
        "l": "yesterday afternoon",
        "r": "вчера днём",
        "why": "yesterday + afternoon."
       },
       {
        "l": "in May",
        "r": "в мае",
        "why": "in + месяц."
       },
       {
        "l": "last year",
        "r": "в прошлом году",
        "why": "last + year."
       },
       {
        "l": "ten minutes ago",
        "r": "десять минут назад",
        "why": "срок + ago."
       }
      ]
     }
    }
   ]
  }
 ]
};
