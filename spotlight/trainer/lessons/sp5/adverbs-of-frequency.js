/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-adverbs-of-frequency",
 "grade": 5,
 "group": "10+",
 "module": "Module 6 · Round the clock",
 "topic": "Adverbs of frequency",
 "title": "Adverbs of frequency: always, usually, often, sometimes, never",
 "memo": {
  "rule": "*Наречия частотности* отвечают на вопрос «как часто?». Важно не только слово, но и *место* в предложении.",
  "table": {
   "title": "Как часто",
   "head": [
    "Слово",
    "По-русски",
    "Пример"
   ],
   "rows": [
    [
     "{p:always}",
     "всегда",
     "I {p:always} get up at seven.\nЯ всегда встаю в семь."
    ],
    [
     "{p:usually}",
     "обычно",
     "We {p:usually} walk to school.\nМы обычно ходим в школу пешком."
    ],
    [
     "{p:often}",
     "часто",
     "Tom {p:often} plays chess.\nТом часто играет в шахматы."
    ],
    [
     "{p:sometimes}",
     "иногда",
     "She {p:sometimes} reads comics.\nОна иногда читает комиксы."
    ],
    [
     "{p:never}",
     "никогда (не)",
     "My dad {p:never} drinks coffee.\nПапа никогда не пьёт кофе."
    ]
   ]
  },
  "tables": [
   {
    "title": "Куда поставить",
    "head": [
     "",
     "Куда",
     "Пример"
    ],
    "rows": [
     [
      "обычный глагол",
      "*перед* глаголом",
      "I {p:usually} {b:get up} at seven.\nЯ обычно встаю в семь."
     ],
     [
      "am / is / are",
      "*после* am / is / are",
      "She {b:is} {p:always} happy.\nОна всегда весёлая."
     ],
     [
      "don't / doesn't",
      "*после* don't / doesn't",
      "He {b:doesn't} {p:often} read.\nОн нечасто читает."
     ],
     [
      "can / can't",
      "*после* can / can't",
      "I {b:can} {p:never} sleep in the afternoon.\nЯ никак не могу уснуть днём."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I go usually to school by bus.",
    "good": "I usually go to school by bus.",
    "why": "Наречие — *перед* обычным глаголом."
   },
   {
    "bad": "She always is late.",
    "good": "She is always late.",
    "why": "С *is* — наречие *после* него."
   },
   {
    "bad": "I don't never eat fish.",
    "good": "I never eat fish.",
    "why": "*never* уже значит «никогда не», don't не нужен."
   }
  ],
  "remember": "Обычный глагол — наречие *перед* ним. am / is / are, don't / doesn't, can / can't — наречие *после* них.",
  "note": "Слова идут от «всегда» к «никогда»: always → usually → often → sometimes → never.",
  "examples": [
   {
    "en": "I usually have breakfast at eight.",
    "ru": "Я обычно завтракаю в восемь."
   },
   {
    "en": "Our teacher is never late.",
    "ru": "Наш учитель никогда не опаздывает."
   },
   {
    "en": "He doesn't often watch TV.",
    "ru": "Он нечасто смотрит телевизор."
   },
   {
    "en": "My little brother can never sleep in the afternoon.",
    "ru": "Мой младший брат никак не может уснуть днём."
   },
   {
    "en": "We sometimes go to the park on Sundays.",
    "ru": "Мы иногда ходим в парк по воскресеньям."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Переведи",
   "say": "Соедини предложение с переводом.",
   "hint": "always — всегда, usually — обычно, often — часто, sometimes — иногда, never — никогда.",
   "items": [
    {
     "pairs": [
      {
       "l": "Tom always gets up early.",
       "r": "Том всегда встаёт рано.",
       "why": "*always* — всегда."
      },
      {
       "l": "I usually walk to school.",
       "r": "Я обычно хожу в школу пешком.",
       "why": "*usually* — обычно."
      },
      {
       "l": "We often play chess.",
       "r": "Мы часто играем в шахматы.",
       "why": "*often* — часто."
      },
      {
       "l": "She sometimes reads comics.",
       "r": "Она иногда читает комиксы.",
       "why": "*sometimes* — иногда."
      },
      {
       "l": "My dad never drinks coffee.",
       "r": "Мой папа никогда не пьёт кофе.",
       "why": "*never* — никогда (не)."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Ann is always happy.",
        "r": "Энн всегда весёлая.",
        "why": "*always* — всегда."
       },
       {
        "l": "They usually have lunch at school.",
        "r": "Они обычно обедают в школе.",
        "why": "*usually* — обычно."
       },
       {
        "l": "He often goes to the park.",
        "r": "Он часто ходит в парк.",
        "why": "*often* — часто."
       },
       {
        "l": "I sometimes help my mum.",
        "r": "Я иногда помогаю маме.",
        "why": "*sometimes* — иногда."
       },
       {
        "l": "Our cat never sleeps on the bed.",
        "r": "Наш кот никогда не спит на кровати.",
        "why": "*never* — никогда (не)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Как часто?",
   "say": "Прочитай и выбери подходящее слово.",
   "hint": "Каждый раз — always; чаще всего — usually; много раз — often; не каждый раз — sometimes; ни разу — never.",
   "items": [
    {
     "q": "Kate swims every day — on weekdays and at the weekend. She ___ goes swimming.",
     "opts": [
      {
       "t": "always",
       "ok": true,
       "why": "Каждый день, без пропусков — *always*, всегда."
      },
      {
       "t": "sometimes",
       "why": "sometimes — «иногда», а Кейт плавает каждый день: *always*."
      },
      {
       "t": "never",
       "why": "never — «никогда», а Кейт плавает каждый день: *always*."
      }
     ],
     "retry": {
      "q": "Ben walks his dog every morning, even when it rains. He ___ walks his dog in the morning.",
      "opts": [
       {
        "t": "always",
        "ok": true,
        "why": "Каждое утро, без пропусков — *always*, всегда."
       },
       {
        "t": "sometimes",
        "why": "sometimes — «иногда», а Бен гуляет с собакой каждое утро: *always*."
       },
       {
        "t": "never",
        "why": "never — «никогда», а Бен гуляет с собакой каждое утро: *always*."
       }
      ]
     }
    },
    {
     "q": "Tom hates fish. He ___ eats it.",
     "opts": [
      {
       "t": "never",
       "ok": true,
       "why": "Том терпеть не может рыбу — он её никогда не ест: *never*."
      },
      {
       "t": "often",
       "why": "often — «часто». Но Том рыбу терпеть не может: *never*."
      },
      {
       "t": "usually",
       "why": "usually — «обычно». Но Том рыбу терпеть не может: *never*."
      }
     ],
     "retry": {
      "q": "Ann doesn't like TV. She ___ watches it.",
      "opts": [
       {
        "t": "never",
        "ok": true,
        "why": "Энн не любит телевизор — она его никогда не смотрит: *never*."
       },
       {
        "t": "usually",
        "why": "usually — «обычно». Но Энн не любит телевизор: *never*."
       },
       {
        "t": "always",
        "why": "always — «всегда». Но Энн не любит телевизор: *never*."
       }
      ]
     }
    },
    {
     "q": "Max plays football on some Saturdays, but not on every Saturday. He ___ plays football on Saturdays.",
     "opts": [
      {
       "t": "sometimes",
       "ok": true,
       "why": "Не каждую субботу, а время от времени — *sometimes*, иногда."
      },
      {
       "t": "always",
       "why": "always — «всегда», а Макс играет не каждую субботу: *sometimes*."
      },
      {
       "t": "never",
       "why": "never — «никогда», а Макс всё-таки играет: *sometimes*."
      }
     ],
     "retry": {
      "q": "My dad cooks dinner on some Fridays, but not on every Friday. He ___ cooks dinner on Fridays.",
      "opts": [
       {
        "t": "sometimes",
        "ok": true,
        "why": "Не каждую пятницу, а время от времени — *sometimes*, иногда."
       },
       {
        "t": "always",
        "why": "always — «всегда», а папа готовит не каждую пятницу: *sometimes*."
       },
       {
        "t": "never",
        "why": "never — «никогда», а папа всё-таки готовит: *sometimes*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди наречия",
   "hint": "Ищи пять слов: always, usually, often, sometimes, never. Они стоят то перед глаголом, то после is, can, doesn't.",
   "items": [
    {
     "task": "Нажми на все слова, которые говорят, *как часто*.",
     "text": "Max is always busy. He usually gets up at seven. He doesn't often watch TV. He can never sleep in the afternoon. At the weekend he sometimes plays football.",
     "ok": [
      2,
      5,
      12,
      17,
      26
     ],
     "notes": {
      "3": "*busy* — «занят», это не «как часто».",
      "24": "*at the weekend* — «в выходные», это когда, а не как часто.",
      "11": "*doesn't* — это «не», а «как часто» — следующее слово."
     },
     "why": "always — после is; usually, sometimes — перед глаголом; often — после doesn't; never — после can.",
     "retry": {
      "task": "Нажми на все слова, которые говорят, *как часто*.",
      "text": "My sister Lucy is never late for school. She always gets up early. She doesn't usually eat much for breakfast. She can often help me with Maths. On Sundays she sometimes sleeps till ten.",
      "ok": [
       4,
       9,
       15,
       22,
       30
      ],
      "notes": {
       "12": "*early* — «рано», это когда, а не как часто.",
       "28": "*on Sundays* — «по воскресеньям», это когда, а не как часто.",
       "5": "*late* — «опаздывает», это не «как часто»."
      },
      "why": "never — после is; always, sometimes — перед глаголом; usually — после doesn't; often — после can."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Перед или после?",
   "say": "Куда встанет наречие (always, often…) относительно синего слова?",
   "hint": "Обычный глагол — наречие перед ним. am / is / are, can / can't, don't / doesn't — наречие после них.",
   "items": [
    {
     "cols": [
      "Наречие *перед* синим словом",
      "Наречие *после* синего слова"
     ],
     "why": "Перед обычным глаголом, но после am / is / are, can / can't, don't / doesn't.",
     "cards": [
      {
       "t": "I {b:play} chess.",
       "c": 0,
       "why": "*play* — обычный глагол: I often *play* chess."
      },
      {
       "t": "We {b:get up} early.",
       "c": 0,
       "why": "*get up* — обычный глагол: We usually *get up* early."
      },
      {
       "t": "She {b:walks} to school.",
       "c": 0,
       "why": "*walks* — обычный глагол: She always *walks* to school."
      },
      {
       "t": "Tom {b:is} late.",
       "c": 1,
       "why": "*is* — наречие после него: Tom *is* never late."
      },
      {
       "t": "They {b:are} happy.",
       "c": 1,
       "why": "*are* — наречие после него: They *are* always happy."
      },
      {
       "t": "I {b:can} swim in the sea.",
       "c": 1,
       "why": "*can* — наречие после него: I *can* sometimes swim in the sea."
      },
      {
       "t": "He {b:doesn't} watch TV.",
       "c": 1,
       "why": "*doesn't* — наречие после него: He *doesn't* often watch TV."
      }
     ],
     "retry": {
      "cols": [
       "Наречие *перед* синим словом",
       "Наречие *после* синего слова"
      ],
      "why": "Перед обычным глаголом, но после am / is / are, can / can't, don't / doesn't.",
      "cards": [
       {
        "t": "I {b:drink} tea.",
        "c": 0,
        "why": "*drink* — обычный глагол: I usually *drink* tea."
       },
       {
        "t": "We {b:go} to bed at ten.",
        "c": 0,
        "why": "*go* — обычный глагол: We always *go* to bed at ten."
       },
       {
        "t": "Kate {b:reads} comics.",
        "c": 0,
        "why": "*reads* — обычный глагол: Kate sometimes *reads* comics."
       },
       {
        "t": "I {b:am} tired.",
        "c": 1,
        "why": "*am* — наречие после него: I *am* often tired."
       },
       {
        "t": "My dog {b:is} hungry.",
        "c": 1,
        "why": "*is* — наречие после него: My dog *is* always hungry."
       },
       {
        "t": "She {b:can't} sleep.",
        "c": 1,
        "why": "*can't* — наречие после него: She *can't* always sleep."
       },
       {
        "t": "We {b:don't} eat meat.",
        "c": 1,
        "why": "*don't* — наречие после него: We *don't* often eat meat."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Вставь наречие",
   "say": "Перепиши предложение и поставь слово из скобок на своё место.",
   "hint": "Обычный глагол — наречие перед ним. am / is / are, can, don't / doesn't — наречие после них.",
   "items": [
    {
     "src": "I walk to school. (usually)",
     "task": "Перепиши предложение со словом *usually*.",
     "answers": [
      "I usually walk to school.",
      "Usually I walk to school."
     ],
     "why": "*walk* — обычный глагол, наречие перед ним.",
     "wrong": [
      {
       "a": [
        "I walk usually to school."
       ],
       "why": "Наречие ставим *перед* обычным глаголом: I usually walk."
      }
     ],
     "other": "Найди глагол walk и поставь usually перед ним.",
     "retry": {
      "src": "We have pizza on Fridays. (sometimes)",
      "task": "Перепиши предложение со словом *sometimes*.",
      "answers": [
       "We sometimes have pizza on Fridays.",
       "Sometimes we have pizza on Fridays.",
       "We have pizza on Fridays sometimes."
      ],
      "why": "*have* — обычный глагол, наречие перед ним.",
      "wrong": [
       {
        "a": [
         "We have sometimes pizza on Fridays."
        ],
        "why": "Наречие ставим *перед* обычным глаголом: We sometimes have."
       }
      ],
      "other": "Найди глагол have и поставь sometimes перед ним."
     }
    },
    {
     "src": "My dad is tired in the evening. (often)",
     "task": "Перепиши предложение со словом *often*.",
     "answers": [
      "My dad is often tired in the evening."
     ],
     "why": "Есть *is* — наречие после него.",
     "wrong": [
      {
       "a": [
        "My dad often is tired in the evening."
       ],
       "why": "С *is* наречие ставим *после* него: is often tired."
      }
     ],
     "other": "Найди is и поставь often сразу после него.",
     "retry": {
      "src": "Our teacher is late. (never)",
      "task": "Перепиши предложение со словом *never*.",
      "answers": [
       "Our teacher is never late."
      ],
      "why": "Есть *is* — наречие после него.",
      "wrong": [
       {
        "a": [
         "Our teacher never is late."
        ],
        "why": "С *is* наречие ставим *после* него: is never late."
       },
       {
        "a": [
         "Our teacher isn't never late.",
         "Our teacher is not never late."
        ],
        "why": "*never* уже значит «никогда не», n't не нужен: is never late."
       }
      ],
      "other": "Найди is и поставь never сразу после него."
     }
    },
    {
     "src": "He doesn't watch TV. (often)",
     "task": "Перепиши предложение со словом *often*.",
     "answers": [
      "He doesn't often watch TV.",
      "He does not often watch TV.",
      "He doesn't watch TV often."
     ],
     "why": "Есть *doesn't* — наречие после него, перед глаголом.",
     "wrong": [
      {
       "a": [
        "He doesn't watch often TV."
       ],
       "why": "Наречие ставим сразу после doesn't: doesn't often watch."
      }
     ],
     "other": "Поставь often между doesn't и watch.",
     "retry": {
      "src": "I can sleep in the afternoon. (never)",
      "task": "Перепиши предложение со словом *never*.",
      "answers": [
       "I can never sleep in the afternoon."
      ],
      "why": "Есть *can* — наречие после него, перед глаголом.",
      "wrong": [
       {
        "a": [
         "I never can sleep in the afternoon."
        ],
        "why": "С *can* наречие ставим *после* него: can never sleep."
       },
       {
        "a": [
         "I can't never sleep in the afternoon."
        ],
        "why": "*never* уже значит «никогда не», can't не нужен: can never sleep."
       }
      ],
      "other": "Поставь never между can и sleep."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Субботнее утро",
   "say": "Выбери, где стоит наречие.",
   "hint": "Наречие — перед обычным глаголом, но после am / is / are. never — уже «никогда не».",
   "items": [
    {
     "names": [
      "Kate",
      "Sam"
     ],
     "scene": "Кейт и Сэм обсуждают, как проходит их субботнее утро.",
     "lines": [
      {
       "who": 0,
       "t": "What do you do on Saturday mornings, Sam?"
      },
      {
       "who": 1,
       "t": "I ___ late. I love sleeping!",
       "opts": [
        {
         "t": "usually get up",
         "ok": true,
         "why": "*get up* — обычный глагол, наречие перед ним."
        },
        {
         "t": "get up usually",
         "why": "Наречие ставим перед обычным глаголом: *usually get up*."
        },
        {
         "t": "am usually get up",
         "why": "am перед обычным глаголом не нужен: *I usually get up*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Lucky you! My mum ___ me up at seven.",
       "opts": [
        {
         "t": "always wakes",
         "ok": true,
         "why": "*wakes* — обычный глагол, наречие перед ним."
        },
        {
         "t": "wakes always",
         "why": "Наречие ставим перед обычным глаголом: *always wakes*."
        },
        {
         "t": "is always wakes",
         "why": "is перед обычным глаголом не нужен: *My mum always wakes*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Poor you! Are you tired on Saturdays?"
      },
      {
       "who": 0,
       "t": "No, I ___ tired. I go to bed early.",
       "opts": [
        {
         "t": "am never",
         "ok": true,
         "why": "С *am* наречие после него: *I am never tired*."
        },
        {
         "t": "never am",
         "why": "С am наречие ставим после него: *am never*."
        },
        {
         "t": "don't never",
         "why": "never уже значит «никогда не», а с tired нужен am: *I am never tired*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Good for you!"
      }
     ],
     "why": "usually get up, always wakes — перед обычным глаголом; am never — после am.",
     "retry": {
      "names": [
       "Lucy",
       "Max"
      ],
      "scene": "Люси и Макс обсуждают домашнее задание.",
      "lines": [
       {
        "who": 1,
        "t": "What do you do after school, Lucy?"
       },
       {
        "who": 0,
        "t": "I ___ my homework first.",
        "opts": [
         {
          "t": "always do",
          "ok": true,
          "why": "*do* — обычный глагол, наречие перед ним."
         },
         {
          "t": "do always",
          "why": "Наречие ставим перед обычным глаголом: *always do*."
         },
         {
          "t": "am always do",
          "why": "am перед обычным глаголом не нужен: *I always do*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Really? My brother ___ his homework! He plays football.",
        "opts": [
         {
          "t": "never finishes",
          "ok": true,
          "why": "*finishes* — обычный глагол, наречие перед ним."
         },
         {
          "t": "finishes never",
          "why": "Наречие ставим перед обычным глаголом: *never finishes*."
         },
         {
          "t": "doesn't never finish",
          "why": "never уже значит «никогда не», doesn't не нужен: *never finishes*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no! What about his teacher?"
       },
       {
        "who": 1,
        "t": "She ___ angry with him.",
        "opts": [
         {
          "t": "is often",
          "ok": true,
          "why": "С *is* наречие после него: *is often angry*."
         },
         {
          "t": "often is",
          "why": "С is наречие ставим после него: *is often*."
         },
         {
          "t": "does often",
          "why": "angry — это не глагол, нужен is: *She is often angry*."
         }
        ]
       }
      ],
      "why": "always do, never finishes — перед обычным глаголом; is often — после is."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Напиши наречие",
   "say": "Напиши по-английски слово, выделенное в русском предложении.",
   "hint": "всегда — always, обычно — usually, часто — often, иногда — sometimes, никогда — never.",
   "items": [
    {
     "q": "Я *никогда* не пью кофе. → I ___ drink coffee.",
     "answers": [
      "never"
     ],
     "why": "«никогда не» — *never*. Отдельное не (don't) не нужно.",
     "wrong": [
      {
       "a": [
        "don't",
        "not",
        "don't never"
       ],
       "why": "*never* уже значит «никогда не»: I never drink coffee."
      }
     ],
     "other": "«Никогда» по-английски — never.",
     "retry": {
      "q": "Они *никогда* не опаздывают. → They are ___ late.",
      "answers": [
       "never"
      ],
      "why": "«никогда не» — *never*, после are.",
      "wrong": [
       {
        "a": [
         "not",
         "not never"
        ],
        "why": "*never* уже значит «никогда не»: They are never late."
       }
      ],
      "other": "«Никогда» по-английски — never."
     }
    },
    {
     "q": "Она *обычно* встаёт в семь. → She ___ gets up at seven.",
     "answers": [
      "usually"
     ],
     "why": "«обычно» — *usually*.",
     "wrong": [
      {
       "a": [
        "always",
        "often",
        "sometimes"
       ],
       "why": "Это другое слово. «обычно» — *usually*."
      }
     ],
     "other": "«Обычно» по-английски — usually.",
     "retry": {
      "q": "Мы *всегда* завтракаем вместе. → We ___ have breakfast together.",
      "answers": [
       "always"
      ],
      "why": "«всегда» — *always*.",
      "wrong": [
       {
        "a": [
         "usually",
         "often",
         "sometimes"
        ],
        "why": "Это другое слово. «всегда» — *always*."
       }
      ],
      "other": "«Всегда» по-английски — always."
     }
    },
    {
     "q": "Он *часто* устаёт. → He is ___ tired.",
     "answers": [
      "often"
     ],
     "why": "«часто» — *often*, после is.",
     "wrong": [
      {
       "a": [
        "always",
        "usually",
        "sometimes"
       ],
       "why": "Это другое слово. «часто» — *often*."
      }
     ],
     "other": "«Часто» по-английски — often.",
     "retry": {
      "q": "Я *иногда* гуляю с собакой. → I ___ walk the dog.",
      "answers": [
       "sometimes"
      ],
      "why": "«иногда» — *sometimes*.",
      "wrong": [
       {
        "a": [
         "always",
         "usually",
         "often"
        ],
        "why": "Это другое слово. «иногда» — *sometimes*."
       }
      ],
      "other": "«Иногда» по-английски — sometimes."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Проверь место наречия: перед обычным глаголом, после is / are, can, don't / doesn't.",
   "items": [
    {
     "q": "Три предложения составлены правильно. Какое — с ошибкой?",
     "cards": [
      {
       "t": "I usually get up at seven.",
       "why": "Верно: usually перед глаголом get up."
      },
      {
       "t": "She is always happy.",
       "why": "Верно: always после is."
      },
      {
       "t": "He can never sleep in the afternoon.",
       "why": "Верно: never после can."
      },
      {
       "t": "We go often to the cinema.",
       "ok": true,
       "why": "Ошибка: often ставим перед глаголом — *We often go* to the cinema."
      }
     ],
     "why": "Перед обычным глаголом, после is / can.",
     "retry": {
      "q": "Три предложения составлены правильно. Какое — с ошибкой?",
      "cards": [
       {
        "t": "Tom often plays tennis.",
        "why": "Верно: often перед глаголом plays."
       },
       {
        "t": "They are never late.",
        "why": "Верно: never после are."
       },
       {
        "t": "I don't often eat sweets.",
        "why": "Верно: often после don't."
       },
       {
        "t": "My dad drinks always coffee.",
        "ok": true,
        "why": "Ошибка: always ставим перед глаголом — My dad *always drinks* coffee."
       }
      ],
      "why": "Перед обычным глаголом, после are / don't."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Сначала кто, потом is / don't (если есть), потом наречие, потом глагол или прилагательное. Одно слово лишнее.",
   "items": [
    {
     "ru": "Мой брат никогда не опаздывает в школу.",
     "words": [
      "my",
      "brother",
      "is",
      "never",
      "late",
      "for",
      "school"
     ],
     "extra": [
      "doesn't"
     ],
     "answer": "My brother is never late for school.",
     "why": "«Опаздывать» — be late. С *is* наречие после него: is never late.",
     "extraWhy": {
      "doesn't": "*never* уже значит «никогда не», а late — не глагол: is never late."
     },
     "wrong": [
      {
       "a": "my brother never is late for school",
       "why": "С *is* наречие ставим после него: *is never* late."
      }
     ],
     "retry": {
      "ru": "Я нечасто смотрю телевизор.",
      "words": [
       "I",
       "don't",
       "often",
       "watch",
       "TV"
      ],
      "extra": [
       "never"
      ],
      "answer": "I don't often watch TV.",
      "why": "«нечасто» — don't often; наречие после don't, перед глаголом.",
      "extraWhy": {
       "never": "*never* — «никогда», а нужно «нечасто»: don't often."
      },
      "alt": [
       "I don't watch TV often."
      ],
      "wrong": [
       {
        "a": "I don't watch often TV",
        "why": "Наречие ставим сразу после don't: *don't often watch*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Перед обычным глаголом, после am / is / are, can, don't / doesn't. never не ставим вместе с don't.",
   "items": [
    {
     "q": "Правильно ли стоит наречие?",
     "rows": [
      {
       "s": "I usually have breakfast at eight.",
       "ok": true,
       "why": "Здесь всё верно: usually перед глаголом have.",
       "brief": "перед глаголом."
      },
      {
       "s": "She always is late for school.",
       "ok": false,
       "why": "С is наречие после него: She *is always* late for school.",
       "brief": "после is."
      },
      {
       "s": "He can never sleep in the afternoon.",
       "ok": true,
       "why": "Здесь всё верно: never после can.",
       "brief": "после can."
      },
      {
       "s": "We go often to the park.",
       "ok": false,
       "why": "Наречие перед обычным глаголом: We *often go* to the park.",
       "brief": "перед глаголом."
      },
      {
       "s": "My dad doesn't often watch TV.",
       "ok": true,
       "why": "Здесь всё верно: often после doesn't.",
       "brief": "после doesn't."
      },
      {
       "s": "I don't never eat fish.",
       "ok": false,
       "why": "never уже значит «никогда не»: I *never eat* fish.",
       "brief": "never без don't."
      }
     ],
     "why": "Перед обычным глаголом; после am / is / are, can, don't / doesn't.",
     "retry": {
      "q": "Правильно ли стоит наречие?",
      "rows": [
       {
        "s": "They are always happy.",
        "ok": true,
        "why": "Здесь всё верно: always после are.",
        "brief": "после are."
       },
       {
        "s": "Tom plays sometimes football.",
        "ok": false,
        "why": "Наречие перед обычным глаголом: Tom *sometimes plays* football.",
        "brief": "перед глаголом."
       },
       {
        "s": "She doesn't usually walk to school.",
        "ok": true,
        "why": "Здесь всё верно: usually после doesn't.",
        "brief": "после doesn't."
       },
       {
        "s": "I never am tired.",
        "ok": false,
        "why": "С am наречие после него: I *am never* tired.",
        "brief": "после am."
       },
       {
        "s": "Kate often helps her mum.",
        "ok": true,
        "why": "Здесь всё верно: often перед глаголом helps.",
        "brief": "перед глаголом."
       },
       {
        "s": "He doesn't never drink milk.",
        "ok": false,
        "why": "never уже значит «никогда не»: He *never drinks* milk.",
        "brief": "never без doesn't."
       }
      ],
      "why": "Перед обычным глаголом; после am / is / are, can, don't / doesn't."
     }
    }
   ]
  }
 ]
};
