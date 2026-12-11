/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-present-perfect-just",
 "grade": 10,
 "group": "10+",
 "module": "Module 1 · Strong ties",
 "topic": "Present Perfect",
 "title": "Present Perfect с just: I've just met her!",
 "video": "10+/Present Perfect already, just, yet+summer camp.mp4",
 "memo": {
  "rule": "*just* = «только что». Действие закончилось совсем недавно — это свежая новость. {o:just} ставим *между* {b:have / has} и третьей формой глагола (V3).",
  "table": {
   "head": [
    "",
    "{b:have / has} + {o:just} + V3"
   ],
   "rows": [
    [
     "*I / you / we / they*",
     "We {b:have} {o:just} joined the climbing club.\nМы только что записались в клуб скалолазания."
    ],
    [
     "*he / she / it*",
     "Kate {b:has} {o:just} texted me.\nКейт только что написала мне."
    ],
    [
     "*сокращения*",
     "I{b:'ve} {o:just} met my new neighbour.\nЯ только что познакомился с новым соседом.\nShe{b:'s} {o:just} left.\nОна только что ушла."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I just have finished my project.",
    "good": "I have just finished my project.",
    "why": "*just* — после have, перед V3."
   },
   {
    "bad": "Tom has called just.",
    "good": "Tom has just called.",
    "why": "*just* не ставят в конец — только посередине."
   },
   {
    "bad": "She has just wrote to me.",
    "good": "She has just written to me.",
    "why": "После has — третья форма: write → wrote → *written*."
   }
  ],
  "remember": "Порядок всегда один: {b:have / has} → {o:just} → V3. My friend {b:has} {o:just} arrived.",
  "note": "С just не ставят точное время: a minute ago, at six o'clock — это уже Past Simple. just и так значит «только что».",
  "examples": [
   {
    "en": "Guess what! Max and Lily have just made up.",
    "ru": "Угадай что! Макс и Лили только что помирились."
   },
   {
    "en": "I've just finished my rock-climbing lesson.",
    "ru": "Я только что закончил занятие по скалолазанию."
   },
   {
    "en": "Sam has just sent me a funny video.",
    "ru": "Сэм только что прислал мне смешное видео."
   },
   {
    "en": "Hurry up! The film has just started.",
    "ru": "Быстрее! Фильм только что начался."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "have / has → just → третья форма. he / she / it — has; I / you / we / they — have.",
   "items": [
    {
     "q": "Look at Emma's face! She ___ some good news.",
     "opts": [
      {
       "t": "has just got",
       "ok": true,
       "why": "Emma — она (she) → *has*, потом *just*: has just got."
      },
      {
       "t": "just has got",
       "why": "just стоит *после* has: *has just* got."
      },
      {
       "t": "have just got",
       "why": "Emma — одна (she) → *has*, не have."
      }
     ],
     "retry": {
      "q": "The boys are all wet. They ___ back from the swimming pool.",
      "opts": [
       {
        "t": "have just come",
        "ok": true,
        "why": "boys — они (they) → *have*, потом *just*: have just come."
       },
       {
        "t": "has just come",
        "why": "boys — их много (they) → *have*, не has."
       },
       {
        "t": "have just came",
        "why": "*came* — вторая форма. После have нужна третья: come → came → *come*."
       }
      ]
     }
    },
    {
     "q": "Mark is so happy — he ___ the school chess club.",
     "opts": [
      {
       "t": "has just joined",
       "ok": true,
       "why": "Mark — он (he) → *has just joined*."
      },
      {
       "t": "has joined just",
       "why": "just не ставят в конец: *has just joined*."
      },
      {
       "t": "have just joined",
       "why": "Mark — он (he) → *has*, не have."
      }
     ],
     "retry": {
      "q": "I ___ a message from my pen friend in Canada!",
      "opts": [
       {
        "t": "have just got",
        "ok": true,
        "why": "I → *have*, потом *just*: have just got."
       },
       {
        "t": "has just got",
        "why": "С I — *have*, не has."
       },
       {
        "t": "have got just",
        "why": "just стоит перед третьей формой: *have just got*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Только что",
   "hint": "«Только что» — have / has + just + V3. Нажимай на третью форму после just.",
   "items": [
    {
     "task": "Нажми на действия, которые *только что* закончились (третья форма после just).",
     "text": "Great news! Kate and Ben have just made up. Ben has just bought Kate an ice cream and now they are laughing. Last week they fell out over a silly game.",
     "ok": [
      7,
      12
     ],
     "notes": {
      "21": "*are laughing* — смеются прямо сейчас, это ещё не закончилось.",
      "25": "*fell out* — это было на прошлой неделе (last week): Past Simple, а не «только что».",
      "6": "*just* — само слово «только что». Нажимать нужно на глагол после него."
     },
     "why": "have just made up, has just bought — только что закончились. are laughing — идёт сейчас, fell out — на прошлой неделе.",
     "retry": {
      "task": "Нажми на действия, которые *только что* закончились (третья форма после just).",
      "text": "Look! Our new neighbours have just moved in. Mum has just taken them a cake, and now they are chatting in the garden. Yesterday we helped them with the boxes.",
      "ok": [
       6,
       11
      ],
      "notes": {
       "19": "*are chatting* — болтают прямо сейчас, это ещё не закончилось.",
       "25": "*helped* — это было вчера (yesterday): Past Simple, а не «только что».",
       "5": "*just* — само слово «только что». Нажимать нужно на глагол после него."
      },
      "why": "have just moved in, has just taken — только что закончились. are chatting — идёт сейчас, helped — вчера."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол с just",
   "say": "Поставь глагол в Present Perfect с just. Сокращения тоже засчитаем.",
   "hint": "have / has + just + V3. Не забудь третью форму неправильных глаголов.",
   "items": [
    {
     "q": "Hurry up! The basketball match ___ (just / start).",
     "answers": [
      "has just started",
      "'s just started"
     ],
     "why": "match — он один (it) → *has just started*.",
     "wrong": [
      {
       "a": [
        "just has started"
       ],
       "why": "just стоит после has: *has just started*."
      },
      {
       "a": [
        "has started just"
       ],
       "why": "just не ставят в конец: *has just started*."
      },
      {
       "a": [
        "have just started"
       ],
       "why": "match — один (it) → *has*."
      }
     ],
     "other": "Нужно: has just started.",
     "retry": {
      "q": "Turn on the TV! The new episode ___ (just / begin).",
      "answers": [
       "has just begun",
       "'s just begun"
      ],
      "why": "episode — он один (it) → *has just begun*. begin → began → begun.",
      "wrong": [
       {
        "a": [
         "has just began"
        ],
        "why": "*began* — вторая форма. После has нужна третья: *begun*."
       },
       {
        "a": [
         "just has begun"
        ],
        "why": "just стоит после has: *has just begun*."
       },
       {
        "a": [
         "have just begun"
        ],
        "why": "episode — один (it) → *has*."
       }
      ],
      "other": "Нужно: has just begun."
     }
    },
    {
     "q": "I'm so tired! I ___ (just / run) five kilometres.",
     "answers": [
      "have just run",
      "'ve just run"
     ],
     "why": "I → *have just run*. run → ran → *run*.",
     "wrong": [
      {
       "a": [
        "have just ran"
       ],
       "why": "*ran* — вторая форма. После have нужна третья: run → ran → *run*."
      },
      {
       "a": [
        "has just run"
       ],
       "why": "С I — *have*, не has."
      },
      {
       "a": [
        "just have run"
       ],
       "why": "just стоит после have: *have just run*."
      }
     ],
     "other": "Нужно: have just run.",
     "retry": {
      "q": "We're starving! We ___ (just / come) back from rock climbing.",
      "answers": [
       "have just come",
       "'ve just come"
      ],
      "why": "We → *have just come*. come → came → *come*.",
      "wrong": [
       {
        "a": [
         "have just came"
        ],
        "why": "*came* — вторая форма. После have нужна третья: come → came → *come*."
       },
       {
        "a": [
         "has just come"
        ],
        "why": "С we — *have*, не has."
       },
       {
        "a": [
         "just have come"
        ],
        "why": "just стоит после have: *have just come*."
       }
      ],
      "other": "Нужно: have just come."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Свежие новости",
   "hint": "have / has → just → V3. Следи и за порядком слов, и за третьей формой.",
   "items": [
    {
     "names": [
      "Mia",
      "Leo"
     ],
     "scene": "Мия рассказывает Лео новости о новенькой в классе.",
     "lines": [
      {
       "who": 0,
       "t": "Leo, guess what! A new girl ___ our class.",
       "opts": [
        {
         "t": "has just joined",
         "ok": true,
         "why": "girl — она (she) → *has just joined*."
        },
        {
         "t": "just has joined",
         "why": "just стоит после has: *has just joined*."
        },
        {
         "t": "has joined just",
         "why": "just не ставят в конец: *has just joined*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Really? What's her name?"
      },
      {
       "who": 0,
       "t": "Anna. She's really friendly. She ___ me to her party!",
       "opts": [
        {
         "t": "has just invited",
         "ok": true,
         "why": "Anna — она (she) → *has just invited*."
        },
        {
         "t": "have just invited",
         "why": "Anna — она (she) → *has*, не have."
        },
        {
         "t": "has just invite",
         "why": "После has just — третья форма: *invited*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! Is she in the basketball team?"
      },
      {
       "who": 0,
       "t": "Not yet. But she ___ to the coach about it.",
       "opts": [
        {
         "t": "has just spoken",
         "ok": true,
         "why": "speak → spoke → *spoken*: she *has just spoken*."
        },
        {
         "t": "has just spoke",
         "why": "*spoke* — вторая форма. После has нужна третья: *spoken*."
        },
        {
         "t": "just has spoken",
         "why": "just стоит после has: *has just spoken*."
        }
       ]
      }
     ],
     "why": "has just joined, has just invited, has just spoken: have / has → just → V3.",
     "retry": {
      "names": [
       "Sam",
       "Zoe"
      ],
      "scene": "Сэм звонит Зои из спортзала.",
      "lines": [
       {
        "who": 0,
        "t": "Hi, Zoe! I'm at the gym. ___ my first aerobics class!",
        "opts": [
         {
          "t": "I've just finished",
          "ok": true,
          "why": "I've + just + V3: *I've just finished*."
         },
         {
          "t": "I've finished just",
          "why": "just стоит перед третьей формой: *I've just finished*."
         },
         {
          "t": "I has just finished",
          "why": "С I — *have* (I've), не has."
         }
        ]
       },
       {
        "who": 1,
        "t": "Well done! How do you feel?"
       },
       {
        "who": 0,
        "t": "Tired but happy. And Tom and Jack ___ here too.",
        "opts": [
         {
          "t": "have just arrived",
          "ok": true,
          "why": "Tom and Jack — они (they) → *have just arrived*."
         },
         {
          "t": "has just arrived",
          "why": "Tom and Jack — их двое (they) → *have*."
         },
         {
          "t": "have just arrive",
          "why": "После have just — третья форма: *arrived*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Great! Oh, and Kate ___ me. She wants to come too.",
        "opts": [
         {
          "t": "has just texted",
          "ok": true,
          "why": "Kate — она (she) → *has just texted*."
         },
         {
          "t": "has just text",
          "why": "После has just — третья форма: *texted*."
         },
         {
          "t": "have just texted",
          "why": "Kate — она (she) → *has*, не have."
         }
        ]
       }
      ],
      "why": "I've just finished, Tom and Jack have just arrived, Kate has just texted: have / has → just → V3."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Кто + have / has + just + третья форма + остальное.",
   "items": [
    {
     "ru": "Мой брат только что начал новое хобби.",
     "words": [
      "My",
      "brother",
      "has",
      "just",
      "started",
      "a",
      "new",
      "hobby."
     ],
     "extra": [
      "ago"
     ],
     "answer": "My brother has just started a new hobby.",
     "why": "just — между has и V3: My brother *has just started* a new hobby.",
     "extraWhy": {
      "ago": "*ago* — «назад», с ним нужен Past Simple. «Только что» — это *just*."
     },
     "wrong": [
      {
       "a": "My brother just has started a new hobby.",
       "why": "just стоит после has: *has just started*."
      }
     ],
     "other": "Начни с My brother has just …",
     "retry": {
      "ru": "Мы только что поссорились с Томом.",
      "words": [
       "We've",
       "just",
       "fallen",
       "out",
       "with",
       "Tom."
      ],
      "extra": [
       "fell"
      ],
      "answer": "We've just fallen out with Tom.",
      "why": "We've + just + V3: *We've just fallen out* with Tom. fall → fell → fallen.",
      "extraWhy": {
       "fell": "*fell* — вторая форма. После we've нужна третья: fall → fell → *fallen*."
      },
      "wrong": [
       {
        "a": "We've fallen out just with Tom.",
        "why": "just стоит перед третьей формой: *We've just fallen out*."
       }
      ],
      "other": "Начни с We've just …"
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с just",
   "say": "Перескажи с just — вместо «минуту назад». Сокращения тоже засчитаем.",
   "hint": "have / has + just + V3. Слова ago в новом предложении быть не должно.",
   "items": [
    {
     "src": "Jess sent me a message a minute ago.",
     "task": "С just: Jess … me a message.",
     "answers": [
      "Jess has just sent me a message.",
      "Jess's just sent me a message."
     ],
     "why": "a minute ago → *just*: Jess *has just sent* me a message.",
     "wrong": [
      {
       "a": [
        "Jess has sent me a message just."
       ],
       "why": "just не ставят в конец: *has just sent*."
      },
      {
       "a": [
        "Jess just has sent me a message."
       ],
       "why": "just стоит после has: *has just sent*."
      },
      {
       "a": [
        "Jess has just sent me a message a minute ago."
       ],
       "why": "just и a minute ago вместе не ставят: ago — для Past Simple. Убери a minute ago."
      }
     ],
     "other": "Нужно: Jess has just sent me a message.",
     "retry": {
      "src": "The film started two minutes ago.",
      "task": "С just: The film …",
      "answers": [
       "The film has just started.",
       "The film's just started."
      ],
      "why": "two minutes ago → *just*: The film *has just started*.",
      "wrong": [
       {
        "a": [
         "The film has started just."
        ],
        "why": "just не ставят в конец: *has just started*."
       },
       {
        "a": [
         "The film just has started."
        ],
        "why": "just стоит после has: *has just started*."
       },
       {
        "a": [
         "The film has just started two minutes ago."
        ],
        "why": "just и ago вместе не ставят. Убери two minutes ago."
       }
      ],
      "other": "Нужно: The film has just started."
     }
    },
    {
     "src": "My friends arrived a moment ago.",
     "task": "С just: My friends …",
     "answers": [
      "My friends have just arrived."
     ],
     "why": "friends — они (they) → *have just arrived*.",
     "wrong": [
      {
       "a": [
        "My friends has just arrived."
       ],
       "why": "friends — их много (they) → *have*."
      },
      {
       "a": [
        "My friends have arrived just."
       ],
       "why": "just не ставят в конец: *have just arrived*."
      },
      {
       "a": [
        "My friends have just arrived a moment ago."
       ],
       "why": "just и ago вместе не ставят. Убери a moment ago."
      }
     ],
     "other": "Нужно: My friends have just arrived.",
     "retry": {
      "src": "I finished my homework a minute ago.",
      "task": "С just: I … my homework.",
      "answers": [
       "I have just finished my homework.",
       "I've just finished my homework."
      ],
      "why": "I → *have just finished* my homework.",
      "wrong": [
       {
        "a": [
         "I has just finished my homework."
        ],
        "why": "С I — *have*, не has."
       },
       {
        "a": [
         "I have finished just my homework."
        ],
        "why": "just стоит перед третьей формой: *have just finished*."
       },
       {
        "a": [
         "I have just finished my homework a minute ago."
        ],
        "why": "just и ago вместе не ставят. Убери a minute ago."
       }
      ],
      "other": "Нужно: I have just finished my homework."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Почему?",
   "say": "Соедини вопрос с ответом — что только что случилось?",
   "hint": "Ответ — то, что только что произошло: have / has + just + V3.",
   "items": [
    {
     "pairs": [
      {
       "l": "Why are you smiling?",
       "r": "My best friend has just called me.",
       "why": "Только что позвонил лучший друг — поэтому улыбаюсь."
      },
      {
       "l": "Why is Max so upset?",
       "r": "He has just lost his phone.",
       "why": "Только что потерял телефон — поэтому расстроен."
      },
      {
       "l": "Why are your clothes so dirty?",
       "r": "I've just played football in the rain.",
       "why": "Только что играл в футбол под дождём — одежда грязная."
      },
      {
       "l": "Why is the kitchen so messy?",
       "r": "We've just made pizza.",
       "why": "Только что делали пиццу — на кухне беспорядок."
      },
      {
       "l": "Why is Anna out of breath?",
       "r": "She has just run up the stairs.",
       "why": "Только что взбежала по лестнице — запыхалась."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Why is Ben so happy?",
        "r": "He has just won the tennis match.",
        "why": "Только что выиграл матч — поэтому радуется."
       },
       {
        "l": "Why are you crying?",
        "r": "I've just watched a very sad film.",
        "why": "Только что посмотрел грустный фильм — поэтому плачу."
       },
       {
        "l": "Why is the fridge empty?",
        "r": "My brothers have just eaten everything.",
        "why": "Братья только что всё съели — холодильник пустой."
       },
       {
        "l": "Why are Kate and Tom smiling at each other?",
        "r": "They've just made up.",
        "why": "Только что помирились — поэтому улыбаются друг другу."
       },
       {
        "l": "Why is your hair wet?",
        "r": "I've just had a shower.",
        "why": "Только что принял душ — волосы мокрые."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Проверь have / has (he / she / it — has) и третью форму после just.",
   "items": [
    {
     "s": "My best friend have just moved to another town.",
     "bad": 3,
     "fix": [
      "has"
     ],
     "why": "friend — он или она (he / she) → *has*: My best friend *has* just moved.",
     "wrong": [
      {
       "a": [
        "had"
       ],
       "why": "*had* — прошедшее время. В Present Perfect с he / she — *has*."
      }
     ],
     "pick": {
      "4": "*just* — на своём месте: между has и V3."
     },
     "retry": {
      "s": "We have just took some great photos at the concert.",
      "bad": 3,
      "fix": [
       "taken"
      ],
      "why": "После have — третья форма: take → took → *taken*.",
      "wrong": [
       {
        "a": [
         "taked"
        ],
        "why": "take — неправильный глагол: take → took → *taken*."
       }
      ],
      "pick": {
       "2": "*just* — на своём месте: между have и V3."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Порядок: have / has → just → V3. После have / has — третья форма.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "Lily has just joined a drama club.",
       "ok": true,
       "why": "has + just + V3: *has just joined*. Всё верно.",
       "brief": "Порядок верный."
      },
      {
       "s": "Max has phoned just.",
       "ok": false,
       "why": "just не ставят в конец: Max *has just phoned*.",
       "brief": "just — перед V3."
      },
      {
       "s": "I have just seen your sister in the park.",
       "ok": true,
       "why": "have + just + V3 (see → saw → seen). Всё верно.",
       "brief": "Порядок верный."
      },
      {
       "s": "They have just went to the cinema.",
       "ok": false,
       "why": "*went* — вторая форма. Нужна третья: They have just *gone* to the cinema.",
       "brief": "Нужно gone."
      },
      {
       "s": "We just have finished the game.",
       "ok": false,
       "why": "just стоит после have: We *have just finished* the game.",
       "brief": "just — после have."
      }
     ],
     "why": "have / has → just → V3: has just joined, have just seen.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Tom has just told me a secret.",
        "ok": true,
        "why": "has + just + V3 (tell → told → told). Всё верно.",
        "brief": "Порядок верный."
       },
       {
        "s": "My friends has just left.",
        "ok": false,
        "why": "friends — они (they) → *have*: My friends *have* just left.",
        "brief": "Нужно have."
       },
       {
        "s": "She has just bought a new skateboard.",
        "ok": true,
        "why": "has + just + V3 (buy → bought → bought). Всё верно.",
        "brief": "Порядок верный."
       },
       {
        "s": "I have read just your message.",
        "ok": false,
        "why": "just стоит перед V3: I *have just read* your message.",
        "brief": "just — перед V3."
       },
       {
        "s": "Kate has just wrote a song.",
        "ok": false,
        "why": "*wrote* — вторая форма. Нужна третья: Kate has just *written* a song.",
        "brief": "Нужно written."
       }
      ],
      "why": "have / has → just → V3: has just told, has just bought."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "just — «только что», время не называем. yesterday, last year — точное время → Past Simple.",
   "items": [
    {
     "q": "Три фразы — о том, что *только что* случилось. Какая — о прошлом с точным временем?",
     "cards": [
      {
       "t": "I met him last year.",
       "ok": true,
       "why": "Лишнее: *last year* — точное время в прошлом, поэтому Past Simple (met). Это не «только что»."
      },
      {
       "t": "She's just called.",
       "why": "Подходит: она только что позвонила."
      },
      {
       "t": "We've just met.",
       "why": "Подходит: мы только что познакомились."
      },
      {
       "t": "The game has just finished.",
       "why": "Подходит: игра только что закончилась."
      }
     ],
     "why": "has just called, have just met, has just finished — только что. met last year — в прошлом году.",
     "retry": {
      "q": "Три фразы — о том, что *только что* случилось. Какая — о прошлом с точным временем?",
      "cards": [
       {
        "t": "They fell out yesterday.",
        "ok": true,
        "why": "Лишнее: *yesterday* — точное время в прошлом, поэтому Past Simple (fell out). Это не «только что»."
       },
       {
        "t": "He has just left.",
        "why": "Подходит: он только что ушёл."
       },
       {
        "t": "I've just seen Mia.",
        "why": "Подходит: я только что видел Мию."
       },
       {
        "t": "The bus has just arrived.",
        "why": "Подходит: автобус только что пришёл."
       }
      ],
      "why": "has just left, have just seen, has just arrived — только что. fell out yesterday — вчера."
     }
    }
   ]
  }
 ]
};
