/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-present-perfect-just",
 "grade": 9,
 "group": "10+",
 "module": "Module 1 · Celebrations",
 "topic": "Present Perfect",
 "title": "Present Perfect с just: They've just arrived!",
 "video": "10+/Present Perfect already, just, yet+summer camp.mp4",
 "memo": {
  "rule": "*just* = «только что». Действие закончилось совсем недавно, и это свежая новость. Ставим {o:just} *между* {b:have / has} и третьей формой глагола.",
  "table": {
   "head": [
    "",
    "{b:have / has} + {o:just} + V3"
   ],
   "rows": [
    [
     "*I / you / we / they*",
     "The guests {b:have} {o:just} arrived.\nГости только что пришли."
    ],
    [
     "*he / she / it*",
     "The show {b:has} {o:just} started.\nШоу только что началось."
    ],
    [
     "*сокращения*",
     "I{b:'ve} {o:just} seen the bride!\nЯ только что видел невесту!"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "We just have arrived.",
    "good": "We have just arrived.",
    "why": "*just* — после have, перед V3."
   },
   {
    "bad": "The parade has started just.",
    "good": "The parade has just started.",
    "why": "*just* не ставят в конец — только посередине."
   },
   {
    "bad": "She has just went home.",
    "good": "She has just gone home.",
    "why": "После has — третья форма: go → went → *gone*."
   }
  ],
  "remember": "Порядок всегда один: {b:have / has} → {o:just} → V3. The bus {b:has} {o:just} left.",
  "note": "С just не ставят слов с точным временем: a minute ago, at 5 o'clock — это уже Past Simple. just и так значит «минуту назад».",
  "examples": [
   {
    "en": "Hurry up! The fireworks have just started.",
    "ru": "Быстрее! Салют только что начался."
   },
   {
    "en": "Grandma has just blown out the candles.",
    "ru": "Бабушка только что задула свечи."
   },
   {
    "en": "We've just got back from the carnival.",
    "ru": "Мы только что вернулись с карнавала."
   },
   {
    "en": "Guess what? Tom has just proposed to Kate!",
    "ru": "Представляешь? Том только что сделал Кейт предложение!"
   }
  ]
 },
 "exercises": [
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Кто + have / has + just + третья форма + остальное.",
   "items": [
    {
     "ru": "Гости только что пришли.",
     "words": [
      "The",
      "guests",
      "have",
      "just",
      "arrived."
     ],
     "extra": [
      "ago"
     ],
     "answer": "The guests have just arrived.",
     "why": "just — между have и V3: The guests *have just arrived*.",
     "extraWhy": {
      "ago": "*ago* — «назад», с ним нужен Past Simple. «Только что» — это *just*."
     },
     "wrong": [
      {
       "a": "The guests just have arrived.",
       "why": "just стоит после have: *have just arrived*."
      },
      {
       "a": "The guests have arrived just.",
       "why": "just не ставят в конец: *have just arrived*."
      }
     ],
     "other": "Начни с The guests have just …",
     "retry": {
      "ru": "Церемония только что закончилась.",
      "words": [
       "The",
       "ceremony",
       "has",
       "just",
       "finished."
      ],
      "extra": [
       "ago"
      ],
      "answer": "The ceremony has just finished.",
      "why": "just — между has и V3: The ceremony *has just finished*.",
      "extraWhy": {
       "ago": "*ago* — «назад», с ним нужен Past Simple. «Только что» — это *just*."
      },
      "wrong": [
       {
        "a": "The ceremony just has finished.",
        "why": "just стоит после has: *has just finished*."
       },
       {
        "a": "The ceremony has finished just.",
        "why": "just не ставят в конец: *has just finished*."
       }
      ],
      "other": "Начни с The ceremony has just …"
     }
    },
    {
     "ru": "Я только что видел невесту!",
     "words": [
      "I've",
      "just",
      "seen",
      "the",
      "bride!"
     ],
     "extra": [
      "saw"
     ],
     "answer": "I've just seen the bride!",
     "why": "I've + just + V3: I*'ve just seen* the bride!",
     "extraWhy": {
      "saw": "*saw* — вторая форма. После I've нужна третья: *seen*."
     },
     "other": "Начни с I've just …",
     "retry": {
      "ru": "Мы только что открыли подарки.",
      "words": [
       "We've",
       "just",
       "opened",
       "our",
       "presents."
      ],
      "extra": [
       "open"
      ],
      "answer": "We've just opened our presents.",
      "why": "We've + just + V3: We*'ve just opened* our presents.",
      "extraWhy": {
       "open": "После We've нужна третья форма: *opened*."
      },
      "other": "Начни с We've just …"
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "have / has → just → третья форма. just не ставят ни перед have, ни в конце.",
   "items": [
    {
     "q": "Quick, come and look! The parade ___ started!",
     "opts": [
      {
       "t": "has just",
       "ok": true,
       "why": "parade — он один (it) → *has*, потом *just*: has just started."
      },
      {
       "t": "just has",
       "why": "just стоит *после* has: *has just* started."
      },
      {
       "t": "have just",
       "why": "parade — один (it) → *has*, не have."
      }
     ],
     "retry": {
      "q": "Listen! The church bells ___ started ringing.",
      "opts": [
       {
        "t": "have just",
        "ok": true,
        "why": "bells — их много (they) → *have*, потом *just*: have just started."
       },
       {
        "t": "just have",
        "why": "just стоит *после* have: *have just* started."
       },
       {
        "t": "has just",
        "why": "bells — их много (they) → *have*, не has."
       }
      ]
     }
    },
    {
     "q": "I'm not hungry, thanks — I've ___ a huge piece of cake.",
     "opts": [
      {
       "t": "just eaten",
       "ok": true,
       "why": "I've + just + V3: I've *just eaten*."
      },
      {
       "t": "eaten just",
       "why": "just стоит *перед* третьей формой: *just eaten*."
      },
      {
       "t": "just ate",
       "why": "*ate* — вторая форма. После I've нужна третья: *eaten*."
      }
     ],
     "retry": {
      "q": "Sorry, Jo isn't here — she's ___ for the party.",
      "opts": [
       {
        "t": "just left",
        "ok": true,
        "why": "she's (= she has) + just + V3: she's *just left*."
       },
       {
        "t": "left just",
        "why": "just стоит *перед* третьей формой: *just left*."
       },
       {
        "t": "just leaved",
        "why": "leave — неправильный глагол: leave → left → *left*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол с just",
   "say": "Поставь глагол в Present Perfect с just. Сокращения тоже засчитаем.",
   "hint": "have / has + just + V3. he / she / it — has; I / you / we / they — have.",
   "items": [
    {
     "q": "Hurry up! The concert ___ (just / start).",
     "answers": [
      "has just started",
      "'s just started"
     ],
     "why": "concert — он один (it) → *has just started*.",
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
       "why": "concert — один (it) → *has*."
      }
     ],
     "other": "Нужно: has just started.",
     "retry": {
      "q": "Come in and sit down! The film ___ (just / begin).",
      "answers": [
       "has just begun",
       "'s just begun"
      ],
      "why": "film — он один (it) → *has just begun*. begin → began → begun.",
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
         "has begun just"
        ],
        "why": "just не ставят в конец: *has just begun*."
       }
      ],
      "other": "Нужно: has just begun."
     }
    },
    {
     "q": "We ___ (just / finish) decorating the hall.",
     "answers": [
      "have just finished",
      "'ve just finished"
     ],
     "why": "We → *have just finished*.",
     "wrong": [
      {
       "a": [
        "have finished just"
       ],
       "why": "just не ставят в конец: *have just finished*."
      },
      {
       "a": [
        "has just finished"
       ],
       "why": "С we — *have*."
      },
      {
       "a": [
        "just have finished"
       ],
       "why": "just стоит после have: *have just finished*."
      }
     ],
     "other": "Нужно: have just finished.",
     "retry": {
      "q": "I ___ (just / wrap) the last present.",
      "answers": [
       "have just wrapped",
       "'ve just wrapped"
      ],
      "why": "I → *have just wrapped*. wrap — короткий глагол: p удваивается.",
      "wrong": [
       {
        "a": [
         "have just wraped"
        ],
        "why": "wrap — короткий глагол: p удваивается → *wrapped*."
       },
       {
        "a": [
         "have wrapped just"
        ],
        "why": "just не ставят в конец: *have just wrapped*."
       },
       {
        "a": [
         "has just wrapped"
        ],
        "why": "С I — *have*."
       }
      ],
      "other": "Нужно: have just wrapped."
     }
    },
    {
     "q": "Look! Grandad ___ (just / blow) out all the candles.",
     "answers": [
      "has just blown",
      "'s just blown"
     ],
     "why": "Grandad — он (he) → *has just blown*. blow → blew → blown.",
     "wrong": [
      {
       "a": [
        "has just blew"
       ],
       "why": "*blew* — вторая форма. После has нужна третья: *blown*."
      },
      {
       "a": [
        "has just blowed"
       ],
       "why": "blow — неправильный глагол: blow → blew → *blown*."
      },
      {
       "a": [
        "have just blown"
       ],
       "why": "Grandad — он (he) → *has*."
      }
     ],
     "other": "Нужно: has just blown.",
     "retry": {
      "q": "Wow! Kate ___ (just / win) the dance competition!",
      "answers": [
       "has just won",
       "'s just won"
      ],
      "why": "Kate — она (she) → *has just won*. win → won → won.",
      "wrong": [
       {
        "a": [
         "has just winned"
        ],
        "why": "win — неправильный глагол: win → won → *won*."
       },
       {
        "a": [
         "have just won"
        ],
        "why": "Kate — она (she) → *has*."
       },
       {
        "a": [
         "just has won"
        ],
        "why": "just стоит после has: *has just won*."
       }
      ],
      "other": "Нужно: has just won."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где ты?",
   "hint": "have / has → just → V3. Следи и за порядком слов, и за третьей формой.",
   "items": [
    {
     "names": [
      "Amy",
      "Joe"
     ],
     "scene": "Эми звонит Джо: праздник в школе уже начался.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Joe! Where are you? The party's started."
      },
      {
       "who": 1,
       "t": "We're on our way. We ___ the house.",
       "opts": [
        {
         "t": "'ve just left",
         "ok": true,
         "why": "We've + just + V3: *we've just left*."
        },
        {
         "t": "'ve left just",
         "why": "just стоит перед третьей формой: *we've just left*."
        },
        {
         "t": "'ve just leaved",
         "why": "leave — неправильный глагол: leave → left → *left*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK, hurry! Mr Green ___ his speech.",
       "opts": [
        {
         "t": "has just started",
         "ok": true,
         "why": "Mr Green — он (he) → *has just started*."
        },
        {
         "t": "just has started",
         "why": "just стоит после has: *has just started*."
        },
        {
         "t": "has just start",
         "why": "После has just — третья форма: *started*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh no! What about the cake?"
      },
      {
       "who": 0,
       "t": "Don't worry. The waiters ___ it in.",
       "opts": [
        {
         "t": "have just brought",
         "ok": true,
         "why": "Официанты внесли торт: bring → brought → *brought*; waiters — они → *have*."
        },
        {
         "t": "have just bought",
         "why": "*bought* — от buy («купили»). Внесли — bring → *brought*."
        },
        {
         "t": "has just brought",
         "why": "waiters — их много (they) → *have*."
        }
       ]
      }
     ],
     "why": "We've just left, Mr Green has just started, the waiters have just brought: have / has → just → V3.",
     "retry": {
      "names": [
       "Ella",
       "Ben"
      ],
      "scene": "Элла ищет Бена на городском фестивале.",
      "lines": [
       {
        "who": 0,
        "t": "Ben, where are you?"
       },
       {
        "who": 1,
        "t": "I'm here! I ___ at the main gate.",
        "opts": [
         {
          "t": "'ve just arrived",
          "ok": true,
          "why": "I've + just + V3: *I've just arrived*."
         },
         {
          "t": "'ve arrived just",
          "why": "just стоит перед третьей формой: *I've just arrived*."
         },
         {
          "t": "'ve just arrive",
          "why": "После I've just — третья форма: *arrived*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! The band ___ playing.",
        "opts": [
         {
          "t": "has just started",
          "ok": true,
          "why": "band — одна группа (it) → *has just started*."
         },
         {
          "t": "has started just",
          "why": "just не ставят в конец: *has just started*."
         },
         {
          "t": "just has started",
          "why": "just стоит после has: *has just started*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I can hear them! And I ___ Tom — he's with me now.",
        "opts": [
         {
          "t": "'ve just met",
          "ok": true,
          "why": "I've + just + V3: meet → met → *met*."
         },
         {
          "t": "'ve just meet",
          "why": "После I've just — третья форма: *met*."
         },
         {
          "t": "'ve just meeted",
          "why": "meet — неправильный глагол: meet → met → *met*."
         }
        ]
       }
      ],
      "why": "I've just arrived, the band has just started, I've just met: have / has → just → V3."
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
     "text": "Listen! The band has just started. Ann is singing and Max has just finished his speech. Yesterday we decorated the hall.",
     "ok": [
      5,
      13
     ],
     "notes": {
      "8": "*is singing* — Энн поёт прямо сейчас, это ещё не закончилось.",
      "18": "*decorated* — это было вчера (yesterday): Past Simple, а не «только что».",
      "4": "*just* — само слово «только что». Нажимать нужно на глагол после него."
     },
     "why": "has just started, has just finished — только что закончились. is singing — идёт сейчас, decorated — вчера.",
     "retry": {
      "task": "Нажми на действия, которые *только что* закончились (третья форма после just).",
      "text": "Wow, look! Mum has just lit the candles. Dad is taking photos. The guests have just sung Happy Birthday. Last year we celebrated at a café.",
      "ok": [
       5,
       16
      ],
      "notes": {
       "10": "*is taking* — папа фотографирует прямо сейчас, это ещё не закончилось.",
       "22": "*celebrated* — это было в прошлом году (last year): Past Simple.",
       "4": "*just* — само слово «только что». Нажимать нужно на глагол после него."
      },
      "why": "has just lit, have just sung — только что закончились. is taking — идёт сейчас, celebrated — в прошлом году."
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
     "src": "Tom finished his cake a minute ago.",
     "task": "С just: Tom … his cake.",
     "answers": [
      "Tom has just finished his cake.",
      "Tom's just finished his cake."
     ],
     "why": "a minute ago → *just*: Tom *has just finished* his cake.",
     "wrong": [
      {
       "a": [
        "Tom has finished his cake just."
       ],
       "why": "just не ставят в конец: *has just finished*."
      },
      {
       "a": [
        "Tom just has finished his cake."
       ],
       "why": "just стоит после has: *has just finished*."
      },
      {
       "a": [
        "Tom has just finished his cake a minute ago."
       ],
       "why": "just и a minute ago вместе не ставят: ago — для Past Simple. Убери a minute ago."
      }
     ],
     "other": "Нужно: Tom has just finished his cake.",
     "retry": {
      "src": "The taxi arrived two minutes ago.",
      "task": "С just: The taxi …",
      "answers": [
       "The taxi has just arrived.",
       "The taxi's just arrived."
      ],
      "why": "two minutes ago → *just*: The taxi *has just arrived*.",
      "wrong": [
       {
        "a": [
         "The taxi has arrived just."
        ],
        "why": "just не ставят в конец: *has just arrived*."
       },
       {
        "a": [
         "The taxi just has arrived."
        ],
        "why": "just стоит после has: *has just arrived*."
       },
       {
        "a": [
         "The taxi has just arrived two minutes ago."
        ],
        "why": "just и ago вместе не ставят. Убери two minutes ago."
       }
      ],
      "other": "Нужно: The taxi has just arrived."
     }
    },
    {
     "src": "Mum and Dad came home a moment ago.",
     "task": "С just: Mum and Dad … home.",
     "answers": [
      "Mum and Dad have just come home."
     ],
     "why": "Mum and Dad — они (they) → *have just come*. come → came → come.",
     "wrong": [
      {
       "a": [
        "Mum and Dad have just came home."
       ],
       "why": "*came* — вторая форма. Нужна третья: *come*."
      },
      {
       "a": [
        "Mum and Dad has just come home."
       ],
       "why": "Mum and Dad — двое (they) → *have*."
      },
      {
       "a": [
        "Mum and Dad just have come home."
       ],
       "why": "just стоит после have: *have just come*."
      }
     ],
     "other": "Нужно: Mum and Dad have just come home.",
     "retry": {
      "src": "I saw the fireworks a second ago.",
      "task": "С just: I … the fireworks.",
      "answers": [
       "I have just seen the fireworks.",
       "I've just seen the fireworks."
      ],
      "why": "a second ago → *just*: I *have just seen* the fireworks. see → saw → seen.",
      "wrong": [
       {
        "a": [
         "I have just saw the fireworks."
        ],
        "why": "*saw* — вторая форма. Нужна третья: *seen*."
       },
       {
        "a": [
         "I just have seen the fireworks."
        ],
        "why": "just стоит после have: *have just seen*."
       },
       {
        "a": [
         "I has just seen the fireworks."
        ],
        "why": "С I — *have*."
       }
      ],
      "other": "Нужно: I have just seen the fireworks."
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
       "s": "The bride has just arrived.",
       "ok": true,
       "why": "has + just + V3: *has just arrived*. Всё верно.",
       "brief": "Порядок верный."
      },
      {
       "s": "They have arrived just.",
       "ok": false,
       "why": "just не ставят в конец: They *have just arrived*.",
       "brief": "just — перед V3."
      },
      {
       "s": "The show has just begun.",
       "ok": true,
       "why": "has + just + V3 (begin → began → begun). Всё верно.",
       "brief": "Порядок верный."
      },
      {
       "s": "He has just went home.",
       "ok": false,
       "why": "*went* — вторая форма. Нужна третья: He has just *gone* home.",
       "brief": "Нужно gone."
      },
      {
       "s": "We just have decorated the cake.",
       "ok": false,
       "why": "just стоит после have: We *have just decorated* the cake.",
       "brief": "just — после have."
      }
     ],
     "why": "have / has → just → V3: has just arrived, has just begun.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Mum has just phoned.",
        "ok": true,
        "why": "has + just + V3: *has just phoned*. Всё верно.",
        "brief": "Порядок верный."
       },
       {
        "s": "The kids have finished their cake just.",
        "ok": false,
        "why": "just не ставят в конец — только перед V3: The kids *have just finished* their cake.",
        "brief": "just — перед V3."
       },
       {
        "s": "I have just got a text from Lucy.",
        "ok": true,
        "why": "have + just + V3 (get → got → got). Всё верно.",
        "brief": "Порядок верный."
       },
       {
        "s": "Dad just has carved the turkey.",
        "ok": false,
        "why": "just стоит после has: Dad *has just carved* the turkey.",
        "brief": "just — после has."
       },
       {
        "s": "She has just took a photo.",
        "ok": false,
        "why": "*took* — вторая форма. Нужна третья: She has just *taken* a photo.",
        "brief": "Нужно taken."
       }
      ],
      "why": "have / has → just → V3: has just phoned, have just got."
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
     "s": "The bride have just arrived at the church.",
     "bad": 2,
     "fix": [
      "has"
     ],
     "why": "bride — она (she) → *has*: The bride *has* just arrived.",
     "wrong": [
      {
       "a": [
        "had"
       ],
       "why": "*had* — прошедшее время. В Present Perfect с she — *has*."
      }
     ],
     "pick": {
      "3": "*just* — на своём месте: между has и V3."
     },
     "retry": {
      "s": "My cousins has just come back from the festival.",
      "bad": 2,
      "fix": [
       "have"
      ],
      "why": "cousins — они (they) → *have*: My cousins *have* just come back.",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "*had* — прошедшее время. В Present Perfect с they — *have*."
       }
      ],
      "pick": {
       "3": "*just* — на своём месте: между have и V3."
      }
     }
    },
    {
     "s": "We have just ate the wedding cake.",
     "bad": 3,
     "fix": [
      "eaten"
     ],
     "why": "После have just — третья форма: eat → ate → *eaten*.",
     "wrong": [
      {
       "a": [
        "eated"
       ],
       "why": "eat — неправильный глагол: eat → ate → *eaten*."
      },
      {
       "a": [
        "eat"
       ],
       "why": "После have just — третья форма: *eaten*."
      }
     ],
     "pick": {
      "1": "*have* — верно: we → have."
     },
     "retry": {
      "s": "I've just forgot my speech!",
      "bad": 2,
      "fix": [
       "forgotten"
      ],
      "why": "После I've just — третья форма: forget → forgot → *forgotten*.",
      "wrong": [
       {
        "a": [
         "forgoten"
        ],
        "why": "В forgotten две t: *forgotten*."
       },
       {
        "a": [
         "forget"
        ],
        "why": "После I've just — третья форма: *forgotten*."
       }
      ],
      "pick": {
       "0": "*I've* = I have — верно."
      }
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
       "l": "Why is the room so quiet?",
       "r": "The guests have just left.",
       "why": "Гости только что ушли — поэтому тихо."
      },
      {
       "l": "Why are you so happy?",
       "r": "I've just got a puppy for my birthday!",
       "why": "Только что подарили щенка — поэтому радость."
      },
      {
       "l": "Why is everyone clapping?",
       "r": "The show has just finished.",
       "why": "Шоу только что закончилось — поэтому аплодируют."
      },
      {
       "l": "Why is the plate empty?",
       "r": "We've just eaten the last sandwich.",
       "why": "Только что съели последний бутерброд — тарелка пустая."
      },
      {
       "l": "Why are you out of breath?",
       "r": "I've just run all the way here.",
       "why": "Только что бежал всю дорогу — поэтому запыхался."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Why are your hands sticky?",
        "r": "I've just eaten some candyfloss.",
        "why": "Только что ел сахарную вату — руки липкие."
       },
       {
        "l": "Why is the floor wet?",
        "r": "Dad has just washed it.",
        "why": "Папа только что помыл пол — он мокрый."
       },
       {
        "l": "Why is Gran crying?",
        "r": "She's just read our birthday card.",
        "why": "Бабушка только что прочитала открытку — и растрогалась."
       },
       {
        "l": "Why is there no music?",
        "r": "The band has just gone home.",
        "why": "Музыканты только что ушли — музыки нет."
       },
       {
        "l": "Why is the cat hiding?",
        "r": "The fireworks have just started.",
        "why": "Только что начался салют — кот испугался."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "have / has + just + V3 — действие только что *закончилось*. am / is / are + V-ing — действие идёт прямо сейчас.",
   "items": [
    {
     "q": "Три фразы — о том, что *только что* случилось. Какая — о том, что идёт прямо сейчас?",
     "cards": [
      {
       "t": "The band is playing.",
       "ok": true,
       "why": "Лишнее: *is playing* — музыка играет прямо сейчас, действие ещё идёт."
      },
      {
       "t": "The bus has just left.",
       "why": "Подходит: автобус только что уехал."
      },
      {
       "t": "I've just finished.",
       "why": "Подходит: я только что закончил."
      },
      {
       "t": "The bride has just arrived.",
       "why": "Подходит: невеста только что приехала."
      }
     ],
     "why": "has just left, have just finished, has just arrived — только что закончились. is playing — идёт сейчас.",
     "retry": {
      "q": "Три фразы — о том, что *только что* случилось. Какая — о том, что идёт прямо сейчас?",
      "cards": [
       {
        "t": "They're dancing.",
        "ok": true,
        "why": "Лишнее: *are dancing* — танцуют прямо сейчас, действие ещё идёт."
       },
       {
        "t": "Dad has just cut the cake.",
        "why": "Подходит: папа только что разрезал торт."
       },
       {
        "t": "We've just sent the invitations.",
        "why": "Подходит: мы только что отправили приглашения."
       },
       {
        "t": "The guests have just sat down.",
        "why": "Подходит: гости только что сели."
       }
      ],
      "why": "has just cut, have just sent, have just sat down — только что закончились. are dancing — идёт сейчас."
     }
    }
   ]
  }
 ]
};
