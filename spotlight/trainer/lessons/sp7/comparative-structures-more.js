/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-comparative-structures-more",
 "grade": 7,
 "group": "10+",
 "module": "Module 7 · In the spotlight",
 "topic": "Comparative structures",
 "title": "the more …, the better; bigger and bigger; by far the best",
 "video": "10+/Comparison extended+famous people.mp4",
 "memo": {
  "rule": "Ещё три приёма сравнения: «чем …, тем …» — *the …, the …*; «всё … и …» — сравнительная форма два раза через *and*; «безусловно самый» — *by far the …*.",
  "table": {
   "head": [
    "Как сказать",
    "По-русски",
    "Пример"
   ],
   "rows": [
    [
     "{b:the} + сравн. …,\n{b:the} + сравн. …",
     "*чем …, тем …*",
     "{b:The} more you practise, {b:the} better you play.\nЧем больше тренируешься, тем лучше играешь."
    ],
    [
     "сравн. {o:and} сравн.",
     "*всё … и …*",
     "The music got louder {o:and} louder.\nМузыка становилась всё громче и громче."
    ],
    [
     "{o:more and more} + длинное слово",
     "*всё более …*",
     "The show is getting {o:more and more} popular.\nШоу становится всё популярнее."
    ],
    [
     "{p:by far} {b:the} + превосх.",
     "*безусловно самый*",
     "She's {p:by far} {b:the} best singer in the band.\nОна, безусловно, лучшая певица в группе."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "The more you practise, better you play.",
    "good": "The more you practise, the better you play.",
    "why": "*the* нужен в обеих частях."
   },
   {
    "bad": "popular and popular",
    "good": "more and more popular",
    "why": "Длинные слова: *more and more* + слово."
   },
   {
    "bad": "by far best",
    "good": "by far the best",
    "why": "После by far — *the* + превосходная степень."
   }
  ],
  "remember": "В «чем …, тем …» *the* ставим в обе части: The sooner, the better. — Чем скорее, тем лучше.",
  "note": "Части «чем …, тем …» разделяет запятая. by far можно поставить и в конец: She's the best singer by far.",
  "examples": [
   {
    "en": "The more you read, the more you know.",
    "ru": "Чем больше читаешь, тем больше знаешь."
   },
   {
    "en": "The days are getting longer and longer.",
    "ru": "Дни становятся всё длиннее и длиннее."
   },
   {
    "en": "Their songs are becoming more and more popular.",
    "ru": "Их песни становятся всё популярнее."
   },
   {
    "en": "This is by far the funniest sitcom on TV.",
    "ru": "Это, безусловно, самый смешной ситком на телевидении."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужное",
   "hint": "«Чем …, тем …» — *the* в обеих частях; «всё … и …» — сравнительная форма два раза; после *by far* — *the* + превосходная.",
   "items": [
    {
     "q": "The more you read, ___ more you know.",
     "opts": [
      {
       "t": "the",
       "ok": true,
       "why": "«Чем больше читаешь, *тем* больше знаешь» — *the* нужен в обеих частях."
      },
      {
       "t": "than",
       "why": "*than* — «чем» в обычном сравнении (bigger than). В «чем …, тем …» обе части начинаются с *the*."
      },
      {
       "t": "a",
       "why": "*a* здесь не ставят. В «чем …, тем …» обе части начинаются с *the*."
      }
     ],
     "retry": {
      "q": "The harder you train, ___ faster you run.",
      "opts": [
       {
        "t": "the",
        "ok": true,
        "why": "«Чем больше тренируешься, *тем* быстрее бегаешь» — *the* нужен в обеих частях."
       },
       {
        "t": "than",
        "why": "*than* — «чем» в обычном сравнении (faster than). В «чем …, тем …» обе части начинаются с *the*."
       },
       {
        "t": "a",
        "why": "*a* здесь не ставят. В «чем …, тем …» обе части начинаются с *the*."
       }
      ]
     }
    },
    {
     "q": "It's getting ___ and darker. Let's go home.",
     "opts": [
      {
       "t": "darker",
       "ok": true,
       "why": "«Всё темнее и темнее» — сравнительная форма два раза: *darker and darker*."
      },
      {
       "t": "dark",
       "why": "Нужна сравнительная форма в обеих частях: *darker* and darker."
      },
      {
       "t": "more dark",
       "why": "dark — короткое слово, к нему добавляем -er: *darker* and darker."
      }
     ],
     "retry": {
      "q": "The film got ___ and funnier.",
      "opts": [
       {
        "t": "funnier",
        "ok": true,
        "why": "«Всё смешнее и смешнее» — сравнительная форма два раза: *funnier and funnier*."
       },
       {
        "t": "funny",
        "why": "Нужна сравнительная форма в обеих частях: *funnier* and funnier."
       },
       {
        "t": "more funny",
        "why": "funny кончается на -y, поэтому *funnier*: funnier and funnier."
       }
      ]
     }
    },
    {
     "q": "Lisa is by far ___ best dancer in our school.",
     "opts": [
      {
       "t": "the",
       "ok": true,
       "why": "*by far the best* — «безусловно лучшая». Перед превосходной степенью — *the*."
      },
      {
       "t": "a",
       "why": "Перед превосходной степенью (best) ставим *the*, а не a."
      },
      {
       "t": "more",
       "why": "best уже превосходная степень, more не нужно. Нужно *the*: by far the best."
      }
     ],
     "retry": {
      "q": "This is by far ___ most popular song of the summer.",
      "opts": [
       {
        "t": "the",
        "ok": true,
        "why": "*by far the most popular* — «безусловно самая популярная». Перед превосходной степенью — *the*."
       },
       {
        "t": "a",
        "why": "Перед превосходной степенью (most popular) ставим *the*, а не a."
       },
       {
        "t": "much",
        "why": "*much* ставят перед сравнительной формой (much more). С превосходной — *by far the*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Разложи по конструкциям",
   "hint": "Две части с *the* — «чем …, тем …». Слово повторяется через *and* — «всё … и …». *by far* — «безусловно самый».",
   "items": [
    {
     "cols": [
      "чем …, тем …",
      "всё … и …",
      "by far the …"
     ],
     "why": "*the …, the …* — «чем …, тем …»; *X-er and X-er / more and more* — «всё … и …»; *by far the* + превосходная — «безусловно самый».",
     "cards": [
      {
       "t": "The more I practise, the better I sing.",
       "c": 0,
       "why": "*The more …, the better …* — «чем больше …, тем лучше …»."
      },
      {
       "t": "The bigger the city, the noisier the streets.",
       "c": 0,
       "why": "*The bigger …, the noisier …* — «чем больше город, тем шумнее улицы»."
      },
      {
       "t": "The music is getting louder and louder.",
       "c": 1,
       "why": "*louder and louder* — «всё громче и громче»."
      },
      {
       "t": "Their concerts are getting more and more popular.",
       "c": 1,
       "why": "*more and more popular* — «всё популярнее»."
      },
      {
       "t": "She's by far the funniest actor in the show.",
       "c": 2,
       "why": "*by far the funniest* — «безусловно самая смешная»."
      },
      {
       "t": "This is by far the worst film of the year.",
       "c": 2,
       "why": "*by far the worst* — «безусловно худший»."
      }
     ],
     "retry": {
      "cols": [
       "чем …, тем …",
       "всё … и …",
       "by far the …"
      ],
      "why": "*the …, the …* — «чем …, тем …»; *X-er and X-er / more and more* — «всё … и …»; *by far the* + превосходная — «безусловно самый».",
      "cards": [
       {
        "t": "The older you get, the wiser you become.",
        "c": 0,
        "why": "*The older …, the wiser …* — «чем старше, тем мудрее»."
       },
       {
        "t": "The sooner we leave, the sooner we arrive.",
        "c": 0,
        "why": "*The sooner …, the sooner …* — «чем раньше выедем, тем раньше приедем»."
       },
       {
        "t": "The queue got longer and longer.",
        "c": 1,
        "why": "*longer and longer* — «всё длиннее и длиннее»."
       },
       {
        "t": "The story became more and more exciting.",
        "c": 1,
        "why": "*more and more exciting* — «всё увлекательнее»."
       },
       {
        "t": "He's by far the richest actor in Hollywood.",
        "c": 2,
        "why": "*by far the richest* — «безусловно самый богатый»."
       },
       {
        "t": "It's by far the most famous band in the world.",
        "c": 2,
        "why": "*by far the most famous* — «безусловно самая известная»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши одно слово",
   "say": "Если в скобках дано слово, поставь его в нужную форму.",
   "hint": "«Чем …, тем …» — *the* + сравнительная форма; «всё … и …» — сравнительная форма два раза; «безусловно самый» — by far the.",
   "items": [
    {
     "q": "The ___ (hard) you work, the better your marks will be.",
     "answers": [
      "harder"
     ],
     "why": "«*Чем* больше работаешь, тем лучше оценки» — после the нужна сравнительная форма: *harder*.",
     "wrong": [
      {
       "a": [
        "hardest"
       ],
       "why": "*hardest* — превосходная степень. В «чем …, тем …» — сравнительная: *harder*."
      },
      {
       "a": [
        "more hard"
       ],
       "why": "hard — короткое слово: *harder*, без more."
      },
      {
       "a": [
        "hard"
       ],
       "why": "После the нужна сравнительная форма: *harder*."
      }
     ],
     "other": "После *the* в «чем …, тем …» — сравнительная форма слова в скобках.",
     "retry": {
      "q": "The ___ (early) we leave, the sooner we'll get to the concert.",
      "answers": [
       "earlier"
      ],
      "why": "«*Чем* раньше выедем, тем скорее приедем» — сравнительная форма: *earlier* (y → i).",
      "wrong": [
       {
        "a": [
         "earliest"
        ],
        "why": "*earliest* — превосходная степень. В «чем …, тем …» — сравнительная: *earlier*."
       },
       {
        "a": [
         "more early"
        ],
        "why": "early кончается на -y: *earlier*, без more."
       },
       {
        "a": [
         "earlyer"
        ],
        "why": "y после согласной меняется на i: *earlier*."
       },
       {
        "a": [
         "early"
        ],
        "why": "После the нужна сравнительная форма: *earlier*."
       }
      ],
      "other": "После *the* в «чем …, тем …» — сравнительная форма слова в скобках."
     }
    },
    {
     "q": "Her songs are getting ___ and better.",
     "answers": [
      "better"
     ],
     "why": "«Всё лучше и лучше» — *better and better*: сравнительная форма два раза.",
     "wrong": [
      {
       "a": [
        "good"
       ],
       "why": "Нужна сравнительная форма в обеих частях: *better* and better."
      },
      {
       "a": [
        "more",
        "best"
       ],
       "why": "«Всё лучше и лучше» — повторяем одно и то же слово: *better* and better."
      }
     ],
     "other": "Посмотри на слово после and — повтори его.",
     "retry": {
      "q": "In spring the days get ___ and longer.",
      "answers": [
       "longer"
      ],
      "why": "«Всё длиннее и длиннее» — *longer and longer*: сравнительная форма два раза.",
      "wrong": [
       {
        "a": [
         "long"
        ],
        "why": "Нужна сравнительная форма в обеих частях: *longer* and longer."
       },
       {
        "a": [
         "more",
         "longest"
        ],
        "why": "«Всё длиннее и длиннее» — повторяем одно и то же слово: *longer* and longer."
       }
      ],
      "other": "Посмотри на слово после and — повтори его."
     }
    },
    {
     "q": "Ella is ___ far the best singer in our class.",
     "answers": [
      "by"
     ],
     "why": "«Безусловно лучшая» — *by far the best*.",
     "wrong": [
      {
       "a": [
        "so",
        "very"
       ],
       "why": "Устойчивое сочетание — *by far*: by far the best."
      },
      {
       "a": [
        "the"
       ],
       "why": "*the* уже стоит после far. Перед far нужно *by*."
      }
     ],
     "other": "Это устойчивое сочетание из двух слов: … far.",
     "retry": {
      "q": "This is ___ far the most exciting match of the season.",
      "answers": [
       "by"
      ],
      "why": "«Безусловно самый захватывающий» — *by far the most exciting*.",
      "wrong": [
       {
        "a": [
         "so",
         "very"
        ],
        "why": "Устойчивое сочетание — *by far*: by far the most exciting."
       },
       {
        "a": [
         "the"
        ],
        "why": "*the* уже стоит после far. Перед far нужно *by*."
       }
      ],
      "other": "Это устойчивое сочетание из двух слов: … far."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Звезда школы",
   "hint": "«Чем …, тем …» — the + сравн.; «всё … и …» — more and more / X-er and X-er; «безусловно самый» — by far the.",
   "items": [
    {
     "names": [
      "Mia",
      "Jack"
     ],
     "scene": "Миа и Джек обсуждают одноклассницу, которая поёт в группе.",
     "lines": [
      {
       "who": 0,
       "t": "Have you heard Zoe's band? They're getting ___ popular!",
       "opts": [
        {
         "t": "more and more",
         "ok": true,
         "why": "«Всё популярнее» — *more and more popular*: popular длинное слово."
        },
        {
         "t": "popular and",
         "why": "Длинные слова не повторяют: «всё популярнее» — *more and more popular*."
        },
        {
         "t": "the more",
         "why": "*the more* — для «чем …, тем …», а второй части здесь нет. Нужно *more and more*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I know! Zoe is by far ___ singer in our school.",
       "opts": [
        {
         "t": "the best",
         "ok": true,
         "why": "*by far the best* — «безусловно лучшая»."
        },
        {
         "t": "best",
         "why": "После by far нужно *the*: by far *the best*."
        },
        {
         "t": "better",
         "why": "После by far — превосходная степень: *the best*."
        }
       ]
      },
      {
       "who": 0,
       "t": "She practises every day. She says the more she sings, ___ her voice gets.",
       "opts": [
        {
         "t": "the stronger",
         "ok": true,
         "why": "«Чем больше поёт, *тем сильнее* голос» — the + сравнительная форма."
        },
        {
         "t": "stronger",
         "why": "*the* нужен в обеих частях: the more …, *the stronger* …"
        },
        {
         "t": "the strongest",
         "why": "В «чем …, тем …» — сравнительная форма: *the stronger*, не превосходная."
        }
       ]
      },
      {
       "who": 1,
       "t": "And their concerts are getting ___ and bigger. Maybe she'll be famous one day!",
       "opts": [
        {
         "t": "bigger",
         "ok": true,
         "why": "«Всё больше и больше» — *bigger and bigger*."
        },
        {
         "t": "big",
         "why": "Нужна сравнительная форма в обеих частях: *bigger* and bigger."
        },
        {
         "t": "more big",
         "why": "big — короткое слово: *bigger*, без more."
        }
       ]
      }
     ],
     "why": "*more and more popular* — всё популярнее; *by far the best* — безусловно лучшая; *the more …, the stronger* — чем больше, тем сильнее; *bigger and bigger* — всё больше.",
     "retry": {
      "names": [
       "Leo",
       "Anna"
      ],
      "scene": "Лео и Анна смотрят шоу талантов по телевизору.",
      "lines": [
       {
        "who": 0,
        "t": "This talent show is getting ___ exciting every week!",
        "opts": [
         {
          "t": "more and more",
          "ok": true,
          "why": "«Всё интереснее» — *more and more exciting*: exciting длинное слово."
         },
         {
          "t": "exciting and",
          "why": "Длинные слова не повторяют: «всё интереснее» — *more and more exciting*."
         },
         {
          "t": "the more",
          "why": "*the more* — для «чем …, тем …», а второй части здесь нет. Нужно *more and more*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! And that boy with the guitar is by far ___ performer.",
        "opts": [
         {
          "t": "the most talented",
          "ok": true,
          "why": "*by far the most talented* — «безусловно самый талантливый»."
         },
         {
          "t": "most talented",
          "why": "После by far нужно *the*: by far *the most talented*."
         },
         {
          "t": "more talented",
          "why": "После by far — превосходная степень: *the most talented*."
         }
        ]
       },
       {
        "who": 0,
        "t": "The judges love him. The longer he plays, ___ they look.",
        "opts": [
         {
          "t": "the happier",
          "ok": true,
          "why": "«Чем дольше играет, *тем довольнее* они выглядят» — the + сравнительная форма."
         },
         {
          "t": "happier",
          "why": "*the* нужен в обеих частях: the longer …, *the happier* …"
         },
         {
          "t": "the happiest",
          "why": "В «чем …, тем …» — сравнительная форма: *the happier*, не превосходная."
         }
        ]
       },
       {
        "who": 1,
        "t": "Listen, the audience is clapping ___ and louder!",
        "opts": [
         {
          "t": "louder",
          "ok": true,
          "why": "«Всё громче и громче» — *louder and louder*."
         },
         {
          "t": "loud",
          "why": "Нужна сравнительная форма в обеих частях: *louder* and louder."
         },
         {
          "t": "more loud",
          "why": "loud — короткое слово: *louder*, без more."
         }
        ]
       }
      ],
      "why": "*more and more exciting* — всё интереснее; *by far the most talented* — безусловно самый талантливый; *the longer …, the happier* — чем дольше, тем довольнее; *louder and louder* — всё громче."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "«Чем …, тем …»: The + сравн. + кто + глагол, the + сравн. + кто + глагол. «Всё … и …»: X-er and X-er или more and more + длинное слово.",
   "items": [
    {
     "src": "You practise more. You play better.",
     "task": "Соедини в одно предложение: *The more …, the better …*",
     "answers": [
      "The more you practise, the better you play."
     ],
     "why": "*The more* you practise, *the better* you play. — Чем больше тренируешься, тем лучше играешь.",
     "wrong": [
      {
       "a": [
        "The more you practise, better you play."
       ],
       "why": "*the* нужен в обеих частях: …, *the better* you play."
      },
      {
       "a": [
        "More you practise, the better you play."
       ],
       "why": "*the* нужен и в начале: *The more* you practise …"
      },
      {
       "a": [
        "The more you practise, the best you play."
       ],
       "why": "В «чем …, тем …» — сравнительная форма: *better*, а не best."
      }
     ],
     "other": "Схема: The more + you practise, the better + you play.",
     "retry": {
      "src": "You sleep more. You feel better.",
      "task": "Соедини в одно предложение: *The more …, the better …*",
      "answers": [
       "The more you sleep, the better you feel."
      ],
      "why": "*The more* you sleep, *the better* you feel. — Чем больше спишь, тем лучше себя чувствуешь.",
      "wrong": [
       {
        "a": [
         "The more you sleep, better you feel."
        ],
        "why": "*the* нужен в обеих частях: …, *the better* you feel."
       },
       {
        "a": [
         "More you sleep, the better you feel."
        ],
        "why": "*the* нужен и в начале: *The more* you sleep …"
       },
       {
        "a": [
         "The more you sleep, the best you feel."
        ],
        "why": "В «чем …, тем …» — сравнительная форма: *better*, а не best."
       }
      ],
      "other": "Схема: The more + you sleep, the better + you feel."
     }
    },
    {
     "src": "The music got louder.",
     "task": "Покажи, что музыка становилась *всё громче и громче*.",
     "answers": [
      "The music got louder and louder."
     ],
     "why": "loud — короткое слово, поэтому повторяем сравнительную форму: *louder and louder*.",
     "wrong": [
      {
       "a": [
        "The music got more and more loud."
       ],
       "why": "loud — короткое слово: *louder and louder*. more and more — для длинных слов."
      },
      {
       "a": [
        "The music got loud and loud.",
        "The music got loud and louder."
       ],
       "why": "Нужна сравнительная форма в обеих частях: *louder and louder*."
      }
     ],
     "other": "Схема: The music got + louder + and + louder.",
     "retry": {
      "src": "The film got more exciting.",
      "task": "Покажи, что фильм становился *всё интереснее и интереснее*.",
      "answers": [
       "The film got more and more exciting."
      ],
      "why": "exciting — длинное слово, поэтому *more and more exciting*.",
      "wrong": [
       {
        "a": [
         "The film got excitinger and excitinger."
        ],
        "why": "exciting — длинное слово, -er к нему не добавляют: *more and more exciting*."
       },
       {
        "a": [
         "The film got exciting and exciting.",
         "The film got more exciting and exciting."
        ],
        "why": "С длинным словом повторяем *more*: more and more exciting."
       }
      ],
      "other": "Схема: The film got + more and more + exciting."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Чем …, тем …",
   "say": "Соедини начало и логичный конец.",
   "hint": "Обе части начинаются с *the* + сравнительная форма. Подумай, что из чего следует.",
   "items": [
    {
     "pairs": [
      {
       "l": "The more you read,",
       "r": "the more you know.",
       "why": "Чем больше читаешь, тем больше знаешь."
      },
      {
       "l": "The longer we waited,",
       "r": "the more nervous we got.",
       "why": "Чем дольше мы ждали, тем больше нервничали."
      },
      {
       "l": "The more famous the singer became,",
       "r": "the more photographers followed her.",
       "why": "Чем знаменитее становилась певица, тем больше фотографов ходило за ней."
      },
      {
       "l": "The sooner we start,",
       "r": "the sooner we finish.",
       "why": "Чем раньше начнём, тем раньше закончим."
      },
      {
       "l": "The hotter the weather,",
       "r": "the more ice cream people buy.",
       "why": "Чем жарче погода, тем больше мороженого покупают."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "The harder you train,",
        "r": "the faster you run.",
        "why": "Чем больше тренируешься, тем быстрее бегаешь."
       },
       {
        "l": "The higher we climbed,",
        "r": "the colder it got.",
        "why": "Чем выше мы поднимались, тем холоднее становилось."
       },
       {
        "l": "The more I listened to the song,",
        "r": "the more I liked it.",
        "why": "Чем больше я слушал песню, тем больше она мне нравилась."
       },
       {
        "l": "The more she smiled at the camera,",
        "r": "the more fans she got.",
        "why": "Чем больше она улыбалась в камеру, тем больше у неё было поклонников."
       },
       {
        "l": "The bigger the cinema screen,",
        "r": "the more exciting the film looks.",
        "why": "Чем больше экран в кинотеатре, тем зрелищнее выглядит фильм."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди «чем …, тем …»",
   "hint": "Нужные *the* стоят прямо перед сравнительной формой (more, better, bigger…). *the* перед предметом — обычный артикль.",
   "items": [
    {
     "task": "Нажми на все *the*, которые входят в конструкцию «чем …, тем …».",
     "text": "The more Jake practised the guitar, the better he played. Soon the band asked him to join. The bigger the concerts were, the happier he felt.",
     "ok": [
      0,
      6,
      17,
      22
     ],
     "notes": {
      "1": "*more* — сама сравнительная форма. Отмечать нужно *the* перед ней.",
      "0": "*The more* — «чем больше».",
      "6": "*the better* — «тем лучше».",
      "17": "*The bigger* — «чем больше».",
      "22": "*the happier* — «тем счастливее».",
      "4": "the guitar — обычный артикль перед предметом, после него нет сравнительной формы.",
      "11": "the band — обычный артикль перед словом band.",
      "19": "the concerts — обычный артикль перед словом concerts."
     },
     "why": "В «чем …, тем …» *the* стоит перед сравнительной формой: The more …, the better … Перед предметами (the guitar, the band) — обычный артикль.",
     "retry": {
      "task": "Нажми на все *the*, которые входят в конструкцию «чем …, тем …».",
      "text": "The longer Amy sang in the choir, the more confident she became. Then the teacher gave her a solo. The louder the audience clapped, the wider she smiled.",
      "ok": [
       0,
       7,
       19,
       24
      ],
      "notes": {
       "1": "*longer* — сама сравнительная форма. Отмечать нужно *the* перед ней.",
       "0": "*The longer* — «чем дольше».",
       "7": "*the more confident* — «тем увереннее».",
       "19": "*The louder* — «чем громче».",
       "24": "*the wider* — «тем шире».",
       "5": "the choir — обычный артикль перед предметом, после него нет сравнительной формы.",
       "13": "the teacher — обычный артикль перед словом teacher.",
       "21": "the audience — обычный артикль перед словом audience."
      },
      "why": "В «чем …, тем …» *the* стоит перед сравнительной формой: The longer …, the more confident … Перед людьми и предметами (the choir, the teacher) — обычный артикль."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После *by far the* — превосходная степень; в «чем …, тем …» — сравнительная. «Безусловно» — только *by far*.",
   "items": [
    {
     "s": "She is by far the better singer in the band.",
     "bad": 5,
     "fix": [
      "best"
     ],
     "why": "После *by far the* — превосходная степень: by far the *best* singer in the band.",
     "wrong": [
      {
       "a": [
        "good"
       ],
       "why": "Нужна превосходная степень: good — better — *best*."
      }
     ],
     "retry": {
      "s": "It's by far the more interesting book in the series.",
      "bad": 4,
      "fix": [
       "most"
      ],
      "why": "После *by far the* — превосходная степень: by far the *most* interesting book.",
      "wrong": [
       {
        "a": [
         "much"
        ],
        "why": "Нужна превосходная степень: *the most* interesting."
       }
      ]
     }
    },
    {
     "s": "The more you sleep, the best you feel.",
     "bad": 5,
     "fix": [
      "better"
     ],
     "why": "В «чем …, тем …» — сравнительная форма: the more …, the *better* …",
     "wrong": [
      {
       "a": [
        "good"
       ],
       "why": "Нужна сравнительная форма: good — *better*."
      }
     ],
     "retry": {
      "s": "The harder we worked, the most tired we got.",
      "bad": 5,
      "fix": [
       "more"
      ],
      "why": "В «чем …, тем …» — сравнительная форма: the harder …, the *more* tired …",
      "wrong": [
       {
        "a": [
         "much"
        ],
        "why": "Нужна сравнительная форма: the *more* tired."
       }
      ]
     }
    },
    {
     "s": "Ella is by much the best dancer in our school.",
     "bad": 3,
     "fix": [
      "far"
     ],
     "why": "«Безусловно лучшая» — устойчивое сочетание *by far* the best.",
     "wrong": [
      {
       "a": [
        "very"
       ],
       "why": "*by very* не говорят. Нужно *by far*."
      }
     ],
     "retry": {
      "s": "This is by much the longest film I've ever seen.",
      "bad": 3,
      "fix": [
       "far"
      ],
      "why": "«Безусловно самый длинный» — устойчивое сочетание *by far* the longest.",
      "wrong": [
       {
        "a": [
         "very"
        ],
        "why": "*by very* не говорят. Нужно *by far*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли составлено?",
   "hint": "Проверь: *the* в обеих частях «чем …, тем …»; *by far the* + превосходная; короткие слова — X-er and X-er, длинные — more and more.",
   "items": [
    {
     "q": "Реши, правильно ли составлено каждое предложение.",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "The more you laugh, the happier you are.",
       "ok": true,
       "why": "Всё верно: *The more …, the happier …* — «чем больше смеёшься, тем счастливее».",
       "brief": "the … , the … — верно."
      },
      {
       "s": "Our team is getting stronger and stronger.",
       "ok": true,
       "why": "Всё верно: *stronger and stronger* — «всё сильнее и сильнее».",
       "brief": "stronger and stronger — верно."
      },
      {
       "s": "This is by far best film I've ever seen.",
       "ok": false,
       "why": "После by far пропущен *the*: by far *the best* film.",
       "brief": "Нужно by far the best."
      },
      {
       "s": "The older he gets, wiser he becomes.",
       "ok": false,
       "why": "*the* нужен в обеих частях: …, *the wiser* he becomes.",
       "brief": "Нужно the wiser."
      },
      {
       "s": "The weather is getting more and more hot.",
       "ok": false,
       "why": "hot — короткое слово: *hotter and hotter*.",
       "brief": "Нужно hotter and hotter."
      },
      {
       "s": "Mia is by far the most talented girl in our class.",
       "ok": true,
       "why": "Всё верно: *by far the most talented* — «безусловно самая талантливая».",
       "brief": "by far the most — верно."
      }
     ],
     "why": "*The* + сравн. …, *the* + сравн. …; *by far the* + превосходная; X-er and X-er / more and more + длинное слово.",
     "retry": {
      "q": "Реши, правильно ли составлено каждое предложение.",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "The sooner we leave, the earlier we arrive.",
        "ok": true,
        "why": "Всё верно: *The sooner …, the earlier …* — «чем раньше выедем, тем раньше приедем».",
        "brief": "the … , the … — верно."
       },
       {
        "s": "The queue is getting longer and longer.",
        "ok": true,
        "why": "Всё верно: *longer and longer* — «всё длиннее и длиннее».",
        "brief": "longer and longer — верно."
       },
       {
        "s": "He is by far the richer man in our town.",
        "ok": false,
        "why": "После by far the — превосходная степень: by far *the richest* man.",
        "brief": "Нужно the richest."
       },
       {
        "s": "The longer I wait, more nervous I get.",
        "ok": false,
        "why": "*the* нужен в обеих частях: …, *the more nervous* I get.",
        "brief": "Нужно the more nervous."
       },
       {
        "s": "The story is getting interesting and interesting.",
        "ok": false,
        "why": "interesting — длинное слово: *more and more interesting*.",
        "brief": "Нужно more and more interesting."
       },
       {
        "s": "It's by far the coldest winter in ten years.",
        "ok": true,
        "why": "Всё верно: *by far the coldest* — «безусловно самая холодная».",
        "brief": "by far the coldest — верно."
       }
      ],
      "why": "*The* + сравн. …, *the* + сравн. …; *by far the* + превосходная; X-er and X-er / more and more + длинное слово."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "«Всё … и …» — сравнительная форма два раза через and. «Чем …, тем …» — две части с the.",
   "items": [
    {
     "q": "Четыре фразы значат «всё … и …», одна — нет. Найди её.",
     "cards": [
      {
       "t": "louder and louder",
       "why": "Подходит: «всё громче и громче»."
      },
      {
       "t": "bigger and bigger",
       "why": "Подходит: «всё больше и больше»."
      },
      {
       "t": "more and more famous",
       "why": "Подходит: «всё известнее»."
      },
      {
       "t": "the bigger, the better",
       "ok": true,
       "why": "*the bigger, the better* — «чем больше, тем лучше». Остальные — «всё … и …»."
      },
      {
       "t": "faster and faster",
       "why": "Подходит: «всё быстрее и быстрее»."
      }
     ],
     "why": "X-er *and* X-er, more *and* more — «всё … и …»; *the* …, *the* … — «чем …, тем …».",
     "retry": {
      "q": "Четыре предложения значат «чем …, тем …», одно — нет. Найди его.",
      "cards": [
       {
        "t": "The sooner, the better.",
        "why": "Подходит: «чем скорее, тем лучше»."
       },
       {
        "t": "The older he gets, the quieter he is.",
        "why": "Подходит: «чем старше он становится, тем он тише»."
       },
       {
        "t": "The more I eat, the hungrier I get.",
        "why": "Подходит: «чем больше ем, тем голоднее становлюсь»."
       },
       {
        "t": "It's getting warmer and warmer.",
        "ok": true,
        "why": "*warmer and warmer* — «всё теплее и теплее». Остальные — «чем …, тем …»."
       },
       {
        "t": "The faster you drive, the more dangerous it is.",
        "why": "Подходит: «чем быстрее едешь, тем опаснее»."
       }
      ],
      "why": "*the* …, *the* … — «чем …, тем …»; X-er *and* X-er — «всё … и …»."
     }
    }
   ]
  }
 ]
};
