/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-adverbs-of-frequency",
 "grade": 6,
 "group": "10+",
 "module": "Module 4 · Day after day",
 "topic": "Adverbs of frequency",
 "title": "Adverbs of frequency: always, usually, often, sometimes, never",
 "video": "10+/10+/Daily Activities. Adverbs of Frequency in Pr.S/Adverbs of frequency+Daily activities.mp4",
 "memo": {
  "rule": "На вопрос *«Как часто?»* отвечают слова always, usually, often, sometimes, never. Важно и само слово, и его *место* в предложении.",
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
     "I {p:always} brush my teeth in the morning.\nЯ всегда чищу зубы утром."
    ],
    [
     "{p:usually}",
     "обычно",
     "We {p:usually} have lunch at school.\nМы обычно обедаем в школе."
    ],
    [
     "{p:often}",
     "часто",
     "Kate {p:often} meets her friends.\nКейт часто видится с друзьями."
    ],
    [
     "{p:sometimes}",
     "иногда",
     "My dad {p:sometimes} cooks dinner.\nПапа иногда готовит ужин."
    ],
    [
     "{p:never}",
     "никогда (не)",
     "I {p:never} get up late on weekdays.\nВ будни я никогда не встаю поздно."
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
      "She {p:usually} {b:gets up} at seven.\nОна обычно встаёт в семь."
     ],
     [
      "am / is / are",
      "*после* am / is / are",
      "He {b:is} {p:always} late.\nОн всегда опаздывает."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I get up usually at seven.",
    "good": "I usually get up at seven.",
    "why": "Наречие — *перед* обычным глаголом."
   },
   {
    "bad": "Tom always is tired.",
    "good": "Tom is always tired.",
    "why": "С *is* — наречие *после* него."
   },
   {
    "bad": "I don't never watch TV.",
    "good": "I never watch TV.",
    "why": "*never* уже значит «никогда не»."
   }
  ],
  "remember": "Обычный глагол → наречие *перед* ним. am / is / are → наречие *после* них.",
  "note": "От «всегда» к «никогда»: always → usually → often → sometimes → never.",
  "examples": [
   {
    "en": "I usually get up at half past seven.",
    "ru": "Обычно я встаю в половине восьмого."
   },
   {
    "en": "My little sister is never late for school.",
    "ru": "Моя младшая сестра никогда не опаздывает в школу."
   },
   {
    "en": "We often play football in the afternoon.",
    "ru": "Днём мы часто играем в футбол."
   },
   {
    "en": "Dad sometimes takes the dog for a walk in the evening.",
    "ru": "Вечером папа иногда выгуливает собаку."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Как часто?",
   "say": "Соедини предложение и слово, которое передаёт выделенное.",
   "hint": "always — всегда, usually — обычно, often — часто, sometimes — иногда, never — никогда (не).",
   "items": [
    {
     "pairs": [
      {
       "l": "Я *всегда* завтракаю дома.",
       "r": "always",
       "why": "«всегда» — *always*."
      },
      {
       "l": "Мы *обычно* ходим в школу пешком.",
       "r": "usually",
       "why": "«обычно» — *usually*."
      },
      {
       "l": "Брат *часто* играет в компьютерные игры.",
       "r": "often",
       "why": "«часто» — *often*."
      },
      {
       "l": "Мама *иногда* смотрит телевизор.",
       "r": "sometimes",
       "why": "«иногда» — *sometimes*."
      },
      {
       "l": "Папа *никогда не* пьёт кофе.",
       "r": "never",
       "why": "«никогда не» — одно слово *never*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Сестра *обычно* ложится спать в десять.",
        "r": "usually",
        "why": "«обычно» — *usually*."
       },
       {
        "l": "Дедушка *никогда не* опаздывает.",
        "r": "never",
        "why": "«никогда не» — одно слово *never*."
       },
       {
        "l": "Я *иногда* готовлю ужин.",
        "r": "sometimes",
        "why": "«иногда» — *sometimes*."
       },
       {
        "l": "Мы *всегда* делаем уроки после обеда.",
        "r": "always",
        "why": "«всегда» — *always*."
       },
       {
        "l": "Друзья *часто* звонят мне вечером.",
        "r": "often",
        "why": "«часто» — *often*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Какое слово подходит?",
   "say": "Прочитай и выбери слово по смыслу.",
   "hint": "Подумай, как часто это бывает: каждый раз — always, совсем не бывает — never.",
   "items": [
    {
     "q": "Kate gets up at seven every day — on weekdays and at the weekend. She ___ gets up at seven.",
     "opts": [
      {
       "t": "always",
       "ok": true,
       "why": "Каждый день, без исключений — *always* (всегда)."
      },
      {
       "t": "sometimes",
       "why": "*sometimes* — «иногда». А Кейт встаёт в семь каждый день — *always*."
      },
      {
       "t": "never",
       "why": "*never* — «никогда». А Кейт встаёт в семь каждый день — *always*."
      }
     ],
     "retry": {
      "q": "Mr Black takes the bus to work every morning, Monday to Sunday. He ___ takes the bus.",
      "opts": [
       {
        "t": "always",
        "ok": true,
        "why": "Каждое утро, без исключений — *always* (всегда)."
       },
       {
        "t": "sometimes",
        "why": "*sometimes* — «иногда». А он ездит на автобусе каждое утро — *always*."
       },
       {
        "t": "never",
        "why": "*never* — «никогда». А он ездит на автобусе каждое утро — *always*."
       }
      ]
     }
    },
    {
     "q": "Ben hates coffee. He ___ drinks it.",
     "opts": [
      {
       "t": "never",
       "ok": true,
       "why": "Ненавидит — значит, не пьёт совсем: *never* (никогда не)."
      },
      {
       "t": "always",
       "why": "*always* — «всегда». Но Бен ненавидит кофе — значит, *never*."
      },
      {
       "t": "usually",
       "why": "*usually* — «обычно». Но Бен ненавидит кофе — значит, *never*."
      }
     ],
     "retry": {
      "q": "Lucy is afraid of water. She ___ swims in the sea.",
      "opts": [
       {
        "t": "never",
        "ok": true,
        "why": "Боится воды — значит, не плавает совсем: *never* (никогда не)."
       },
       {
        "t": "often",
        "why": "*often* — «часто». Но Люси боится воды — значит, *never*."
       },
       {
        "t": "always",
        "why": "*always* — «всегда». Но Люси боится воды — значит, *never*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди слова «как часто»",
   "hint": "Ищи always, usually, often, sometimes, never.",
   "items": [
    {
     "task": "Нажми на все слова, которые отвечают на вопрос «Как часто?».",
     "text": "My dad is a doctor. He always gets up at six. He usually has breakfast at work. He is often tired in the evening, but he never goes to bed early.",
     "ok": [
      6,
      12,
      19,
      26
     ],
     "notes": {
      "10": "*at six* отвечает на вопрос «Когда?», а не «Как часто?»."
     },
     "why": "«Как часто?» — *always, usually, often, never*.",
     "retry": {
      "task": "Нажми на все слова, которые отвечают на вопрос «Как часто?».",
      "text": "My best friend Jack is never late for school. He usually walks there with his brother. After school he often plays tennis. In the evening he sometimes reads comics.",
      "ok": [
       5,
       10,
       19,
       26
      ],
      "notes": {
       "24": "*In the evening* отвечает на вопрос «Когда?», а не «Как часто?»."
      },
      "why": "«Как часто?» — *never, usually, often, sometimes*."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Куда поставить наречие?",
   "say": "Куда встанет слово в скобках? Разложи карточки.",
   "hint": "Есть am / is / are — наречие после них. Обычный глагол — наречие перед ним.",
   "items": [
    {
     "cols": [
      "Наречие *перед* глаголом",
      "Наречие *после* am / is / are"
     ],
     "why": "Обычный глагол — наречие *перед* ним. am / is / are — наречие *после*.",
     "cards": [
      {
       "t": "My sister … late for school. *(always)*",
       "c": 1,
       "why": "Есть *is*: My sister *is always* late."
      },
      {
       "t": "We … walk to school. *(usually)*",
       "c": 0,
       "why": "Обычный глагол *walk*: We *usually walk*…"
      },
      {
       "t": "I … tired after PE. *(often)*",
       "c": 1,
       "why": "Есть *am*: I *am often* tired…"
      },
      {
       "t": "Tom … watches cartoons. *(sometimes)*",
       "c": 0,
       "why": "Обычный глагол *watches*: Tom *sometimes watches*…"
      },
      {
       "t": "They … busy on Mondays. *(usually)*",
       "c": 1,
       "why": "Есть *are*: They *are usually* busy…"
      },
      {
       "t": "Ann … drinks milk. *(never)*",
       "c": 0,
       "why": "Обычный глагол *drinks*: Ann *never drinks* milk."
      }
     ],
     "retry": {
      "cols": [
       "Наречие *перед* глаголом",
       "Наречие *после* am / is / are"
      ],
      "why": "Обычный глагол — наречие *перед* ним. am / is / are — наречие *после*.",
      "cards": [
       {
        "t": "Our teacher … happy on Fridays. *(always)*",
        "c": 1,
        "why": "Есть *is*: Our teacher *is always* happy…"
       },
       {
        "t": "I … have a shower in the morning. *(usually)*",
        "c": 0,
        "why": "Обычный глагол *have*: I *usually have*…"
       },
       {
        "t": "My friends … in the park. *(often)*",
        "c": 1,
        "why": "Есть *are*: My friends *are often* in the park."
       },
       {
        "t": "Dad … makes pizza. *(sometimes)*",
        "c": 0,
        "why": "Обычный глагол *makes*: Dad *sometimes makes*…"
       },
       {
        "t": "I … hungry after school. *(always)*",
        "c": 1,
        "why": "Есть *am*: I *am always* hungry…"
       },
       {
        "t": "We … go to bed late. *(never)*",
        "c": 0,
        "why": "Обычный глагол *go*: We *never go* to bed late."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши два слова",
   "say": "Поставь слова из скобок в пропуск в правильном порядке и в нужной форме.",
   "hint": "Обычный глагол — наречие *перед* ним. am / is / are — наречие *после*.",
   "items": [
    {
     "q": "We ___ lunch at one o'clock. *(usually / have)*",
     "answers": [
      "usually have"
     ],
     "why": "Обычный глагол *have* — наречие перед ним: *usually have*.",
     "wrong": [
      {
       "a": [
        "have usually"
       ],
       "why": "Наречие ставится *перед* обычным глаголом."
      },
      {
       "a": [
        "usually has"
       ],
       "why": "We — это «мы», глагол без -s: *usually have*."
      }
     ],
     "other": "Наречие ставится *перед* обычным глаголом.",
     "retry": {
      "q": "I ___ my homework after dinner. *(often / do)*",
      "answers": [
       "often do"
      ],
      "why": "Обычный глагол *do* — наречие перед ним: *often do*.",
      "wrong": [
       {
        "a": [
         "do often"
        ],
        "why": "Наречие ставится *перед* обычным глаголом."
       },
       {
        "a": [
         "often does"
        ],
        "why": "I — глагол без -s: *often do*."
       }
      ],
      "other": "Наречие ставится *перед* обычным глаголом."
     }
    },
    {
     "q": "My granny ___ happy to see us. *(be / always)*",
     "answers": [
      "is always",
      "'s always"
     ],
     "why": "С *is* наречие после него: *is always*.",
     "wrong": [
      {
       "a": [
        "always is"
       ],
       "why": "С am / is / are наречие ставится *после* них."
      },
      {
       "a": [
        "always be",
        "be always",
        "are always"
       ],
       "why": "Granny — «она», нужно *is*: *is always*."
      }
     ],
     "other": "С am / is / are наречие ставится *после* них.",
     "retry": {
      "q": "My brothers ___ hungry after football. *(be / always)*",
      "answers": [
       "are always",
       "'re always"
      ],
      "why": "С *are* наречие после него: *are always*.",
      "wrong": [
       {
        "a": [
         "always are"
        ],
        "why": "С am / is / are наречие ставится *после* них."
       },
       {
        "a": [
         "always be",
         "be always",
         "is always"
        ],
        "why": "Brothers — «они», нужно *are*: *are always*."
       }
      ],
      "other": "С am / is / are наречие ставится *после* них."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Выходные Люси и Марка",
   "say": "Выбери слова для реплик с пропуском.",
   "hint": "Смотри на смысл и на место: обычный глагол — наречие *перед* ним, am / is / are — *после*.",
   "items": [
    {
     "names": [
      "Lucy",
      "Mark"
     ],
     "scene": "Люси и Марк рассказывают, как проходят их выходные.",
     "lines": [
      {
       "who": 0,
       "t": "What time do you get up on Saturdays, Mark?"
      },
      {
       "who": 1,
       "t": "I ___ get up at ten. I love sleeping!",
       "opts": [
        {
         "t": "usually",
         "ok": true,
         "why": "Он любит поспать — обычно встаёт в десять: *usually*."
        },
        {
         "t": "never",
         "why": "«Никогда не встаю в десять. Обожаю спать!» — не сходится. Нужно *usually*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Really? ___ up at seven, even at the weekend.",
       "opts": [
        {
         "t": "I'm always",
         "ok": true,
         "why": "С *am* наречие после него: *I'm always up*."
        },
        {
         "t": "I always am",
         "why": "С am наречие ставим *после*: *I'm always up*."
        },
        {
         "t": "I always",
         "why": "Не хватает am: *I'm always up*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Why so early?"
      },
      {
       "who": 0,
       "t": "I ___ my dog for a walk before breakfast.",
       "opts": [
        {
         "t": "always take",
         "ok": true,
         "why": "Обычный глагол *take* — наречие перед ним: *always take*."
        },
        {
         "t": "take always",
         "why": "Наречие ставится *перед* обычным глаголом: *always take*."
        },
        {
         "t": "always takes",
         "why": "I — «я», глагол без -s: *always take*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! I ___ have breakfast at the weekend. I just have a big lunch at twelve!",
       "opts": [
        {
         "t": "never",
         "ok": true,
         "why": "Он встаёт в десять, а в двенадцать уже обедает — завтрака нет: *never*."
        },
        {
         "t": "always",
         "why": "«Всегда завтракаю… я просто плотно обедаю» — не сходится. Нужно *never*."
        }
       ]
      }
     ],
     "why": "Обычный глагол — наречие перед ним (*always take*). С am / is / are — после (*I'm always*). Слово выбираем по смыслу.",
     "retry": {
      "names": [
       "Emma",
       "Sam"
      ],
      "scene": "Эмма и Сэм говорят о том, как ходят в школу.",
      "lines": [
       {
        "who": 0,
        "t": "How do you get to school, Sam?"
       },
       {
        "who": 1,
        "t": "I ___ go by bus. It stops near my house.",
        "opts": [
         {
          "t": "usually",
          "ok": true,
          "why": "Автобус останавливается у дома — обычно он ездит на нём: *usually*."
         },
         {
          "t": "never",
          "why": "«Никогда не езжу на автобусе. Он останавливается у дома» — не сходится. Нужно *usually*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Lucky you! ___ late because my bus is slow.",
        "opts": [
         {
          "t": "I'm often",
          "ok": true,
          "why": "С *am* наречие после него: *I'm often late*."
         },
         {
          "t": "I often am",
          "why": "С am наречие ставим *после*: *I'm often late*."
         },
         {
          "t": "I often",
          "why": "Не хватает am: *I'm often late*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Why don't you walk?"
       },
       {
        "who": 0,
        "t": "I ___ when the weather is nice.",
        "opts": [
         {
          "t": "sometimes walk",
          "ok": true,
          "why": "Обычный глагол *walk* — наречие перед ним: *sometimes walk*."
         },
         {
          "t": "sometimes am walk",
          "why": "am здесь не нужен: обычный глагол *walk*, наречие перед ним — *sometimes walk*."
         },
         {
          "t": "sometimes walks",
          "why": "I — «я», глагол без -s: *sometimes walk*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Me too. But I ___ walk in the rain. I hate it!",
        "opts": [
         {
          "t": "never",
          "ok": true,
          "why": "Он ненавидит дождь — значит, в дождь не ходит пешком: *never*."
         },
         {
          "t": "always",
          "why": "«Всегда хожу пешком в дождь. Ненавижу его!» — не сходится. Нужно *never*."
         }
        ]
       }
      ],
      "why": "Обычный глагол — наречие перед ним (*sometimes walk*). С am / is / are — после (*I'm often*). Слово выбираем по смыслу."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Обычный глагол — наречие *перед* ним. am / is / are — наречие *после*.",
   "items": [
    {
     "ru": "Он никогда не опаздывает в школу.",
     "words": [
      "he",
      "is",
      "never",
      "late",
      "for",
      "school"
     ],
     "extra": [
      "don't"
     ],
     "extraWhy": {
      "don't": "*never* уже значит «никогда не» — don't не нужен."
     },
     "answer": "He is never late for school.",
     "why": "С *is* наречие после него: *is never*.",
     "wrong": [
      {
       "a": "he never is late for school",
       "why": "С is наречие ставим *после*: *He is never late*."
      }
     ],
     "other": "С is наречие ставим после него.",
     "retry": {
      "ru": "Мы обычно ужинаем в семь.",
      "words": [
       "we",
       "usually",
       "have",
       "dinner",
       "at",
       "seven"
      ],
      "extra": [
       "are"
      ],
      "extraWhy": {
       "are": "Здесь обычный глагол *have*, are не нужен."
      },
      "answer": "We usually have dinner at seven.",
      "why": "Обычный глагол *have* — наречие перед ним: *usually have*.",
      "wrong": [
       {
        "a": "we have usually dinner at seven",
        "why": "Наречие ставится *перед* обычным глаголом: *usually have*."
       }
      ],
      "other": "Наречие ставится перед обычным глаголом."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Вставь наречие",
   "say": "Напиши предложение целиком.",
   "hint": "Обычный глагол — наречие *перед* ним. am / is / are — наречие *после*.",
   "items": [
    {
     "src": "I walk to school. *(usually)*",
     "task": "Вставь слово из скобок на правильное место.",
     "answers": [
      "I usually walk to school.",
      "Usually I walk to school."
     ],
     "why": "Обычный глагол *walk* — наречие перед ним.",
     "wrong": [
      {
       "a": [
        "I walk usually to school.",
        "I walk to school usually."
       ],
       "why": "Наречие ставится *перед* обычным глаголом."
      }
     ],
     "other": "Наречие ставится *перед* обычным глаголом.",
     "retry": {
      "src": "My mum makes pancakes on Sundays. *(often)*",
      "task": "Вставь слово из скобок на правильное место.",
      "answers": [
       "My mum often makes pancakes on Sundays."
      ],
      "why": "Обычный глагол *makes* — наречие перед ним.",
      "wrong": [
       {
        "a": [
         "My mum makes often pancakes on Sundays.",
         "My mum makes pancakes often on Sundays."
        ],
        "why": "Наречие ставится *перед* обычным глаголом."
       }
      ],
      "other": "Наречие ставится *перед* обычным глаголом."
     }
    },
    {
     "src": "Our teacher is late. *(never)*",
     "task": "Вставь слово из скобок на правильное место.",
     "answers": [
      "Our teacher is never late."
     ],
     "why": "С *is* наречие после него: *is never*.",
     "wrong": [
      {
       "a": [
        "Our teacher never is late."
       ],
       "why": "С am / is / are наречие ставится *после* них."
      },
      {
       "a": [
        "Our teacher isn't never late."
       ],
       "why": "*never* уже значит «никогда не», not не нужно."
      }
     ],
     "other": "С am / is / are наречие ставится *после* них.",
     "retry": {
      "src": "My cat is hungry in the morning. *(always)*",
      "task": "Вставь слово из скобок на правильное место.",
      "answers": [
       "My cat is always hungry in the morning."
      ],
      "why": "С *is* наречие после него: *is always*.",
      "wrong": [
       {
        "a": [
         "My cat always is hungry in the morning."
        ],
        "why": "С am / is / are наречие ставится *после* них."
       }
      ],
      "other": "С am / is / are наречие ставится *после* них."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Обычный глагол — наречие перед ним, am / is / are — после.",
   "items": [
    {
     "q": "В одном предложении наречие стоит не на месте. Найди его.",
     "cards": [
      {
       "t": "He is always busy.",
       "why": "С *is* — после: *is always*. Верно."
      },
      {
       "t": "I often read comics.",
       "why": "Обычный глагол *read* — перед ним: *often read*. Верно."
      },
      {
       "t": "She never is late.",
       "why": "Лишнее: с *is* наречие ставят после — *She is never late.*",
       "ok": true
      },
      {
       "t": "We sometimes play tennis.",
       "why": "Обычный глагол *play* — перед ним. Верно."
      },
      {
       "t": "They usually walk home.",
       "why": "Обычный глагол *walk* — перед ним. Верно."
      }
     ],
     "why": "Обычный глагол — наречие перед ним, am / is / are — после.",
     "retry": {
      "q": "В одном предложении наречие стоит не на месте. Найди его.",
      "cards": [
       {
        "t": "My dog is often hungry.",
        "why": "С *is* — после: *is often*. Верно."
       },
       {
        "t": "I usually get up at seven.",
        "why": "Обычный глагол *get up* — перед ним. Верно."
       },
       {
        "t": "We always are happy at weekends.",
        "why": "Лишнее: с *are* наречие ставят после — *We are always happy…*",
        "ok": true
       },
       {
        "t": "Dad never drinks tea.",
        "why": "Обычный глагол *drinks* — перед ним. Верно."
       },
       {
        "t": "You are sometimes funny.",
        "why": "С *are* — после: *are sometimes*. Верно."
       }
      ],
      "why": "Обычный глагол — наречие перед ним, am / is / are — после."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку по смыслу",
   "say": "Одно слово не подходит по смыслу. Нажми на него и напиши правильное.",
   "hint": "Прочитай первую часть: как часто это бывает? Каждый день — always, совсем не бывает — never.",
   "items": [
    {
     "s": "Ben has football practice every day, so he is never busy after school.",
     "bad": 9,
     "fix": [
      "always"
     ],
     "why": "Тренировка *каждый* день — значит, после школы он занят *всегда*: *always*.",
     "wrong": [
      {
       "a": [
        "often",
        "usually",
        "sometimes"
       ],
       "why": "Тренировка *каждый* день, без исключений — значит, *always*."
      }
     ],
     "pick": {
      "10": "*busy* — верно: «занят».",
      "8": "*is* — верно: Бен — he."
     },
     "retry": {
      "s": "Sue hates milk, so she always drinks it for breakfast.",
      "bad": 5,
      "fix": [
       "never"
      ],
      "why": "Сью ненавидит молоко — значит, не пьёт его *никогда*: *never*.",
      "wrong": [
       {
        "a": [
         "often",
         "usually",
         "sometimes"
        ],
        "why": "Она молоко *ненавидит* — значит, не пьёт его вообще: *never*."
       }
      ],
      "pick": {
       "1": "*hates* — верно: «ненавидит».",
       "6": "*drinks* — верно: Сью — she, глагол с -s."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "Обычный глагол — наречие *перед* ним. am / is / are — наречие *после*. never уже значит «никогда не».",
   "items": [
    {
     "q": "Правильно ли стоит наречие?",
     "rows": [
      {
       "s": "I usually have a shower in the morning.",
       "ok": true,
       "why": "Верно: перед обычным глаголом *have*.",
       "brief": "перед have."
      },
      {
       "s": "My brother is never tidy.",
       "ok": true,
       "why": "Верно: после *is*.",
       "brief": "после is."
      },
      {
       "s": "We go often to the cinema.",
       "ok": false,
       "why": "Перед обычным глаголом: *We often go to the cinema.*",
       "brief": "often go."
      },
      {
       "s": "They always are at home on Sundays.",
       "ok": false,
       "why": "После *are*: *They are always at home…*",
       "brief": "are always."
      },
      {
       "s": "I don't never eat chips.",
       "ok": false,
       "why": "*never* уже «никогда не»: *I never eat chips.*",
       "brief": "never без don't."
      }
     ],
     "why": "Обычный глагол — наречие перед ним, am / is / are — после.",
     "retry": {
      "q": "Правильно ли стоит наречие?",
      "rows": [
       {
        "s": "My sister often helps Mum in the kitchen.",
        "ok": true,
        "why": "Верно: перед обычным глаголом *helps*.",
        "brief": "перед helps."
       },
       {
        "s": "I am sometimes sleepy in the morning.",
        "ok": true,
        "why": "Верно: после *am*.",
        "brief": "после am."
       },
       {
        "s": "He watches usually TV after dinner.",
        "ok": false,
        "why": "Перед обычным глаголом: *He usually watches TV…*",
        "brief": "usually watches."
       },
       {
        "s": "Our cat never is hungry.",
        "ok": false,
        "why": "После *is*: *Our cat is never hungry.*",
        "brief": "is never."
       },
       {
        "s": "We always get up early.",
        "ok": true,
        "why": "Верно: перед обычным глаголом *get up*.",
        "brief": "перед get up."
       }
      ],
      "why": "Обычный глагол — наречие перед ним, am / is / are — после."
     }
    }
   ]
  }
 ]
};
