/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-comparatives-more",
 "grade": 4,
 "group": "7-9",
 "module": "Module 4 · At the zoo!",
 "topic": "Comparatives & Superlatives",
 "title": "More beautiful",
 "video": "7+/Fairy tales+comparatives.mp4",
 "memo": {
  "rule": "Длинное слово (beau-ti-ful) не меняем — ставим перед ним {p:more}. Короткое (big) получает {o:-er}. «Чем» — {b:than}.",
  "table": {
   "head": [
    "",
    "Короткое слово",
    "Длинное слово"
   ],
   "rows": [
    [
     "Слово",
     "big, funny\nбольшой, смешной",
     "beautiful, dangerous\nкрасивый, опасный"
    ],
    [
     "Сравниваем",
     "bigg{o:er}, funn{o:ier}\nбольше, смешнее",
     "{p:more} beautiful,\n{p:more} dangerous\nкрасивее, опаснее"
    ],
    [
     "Пример",
     "A hippo is bigg{o:er} {b:than} a monkey.\nБегемот больше, чем обезьяна.",
     "A parrot is {p:more} beautiful {b:than} a hippo.\nПопугай красивее, чем бегемот."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "A crocodile is dangerouser than a zebra.",
    "good": "A crocodile is more dangerous than a zebra.",
    "why": "Длинное слово — *more* dangerous, без -er."
   },
   {
    "bad": "Chuckles is more funnier than Larry.",
    "good": "Chuckles is funnier than Larry.",
    "why": "Или -er, или more — вместе нельзя."
   },
   {
    "bad": "A giraffe is more tall than a zebra.",
    "good": "A giraffe is taller than a zebra.",
    "why": "tall — короткое слово: tall*er*."
   }
  ],
  "remember": "Только что-то одно: {p:more} beautiful или bigg{o:er}. «More bigger» не бывает!",
  "note": "Как узнать длинное слово? Похлопай: beau-ti-ful, dan-ge-rous, po-pu-lar, in-te-res-ting, ex-ci-ting — три хлопка и больше → *more*.",
  "examples": [
   {
    "en": "A parrot is more beautiful than a hippo.",
    "ru": "Попугай красивее, чем бегемот."
   },
   {
    "en": "A crocodile is more dangerous than a zebra.",
    "ru": "Крокодил опаснее, чем зебра."
   },
   {
    "en": "This book is more interesting than that book.",
    "ru": "Эта книга интереснее, чем та."
   },
   {
    "en": "Chuckles is funnier than Larry.",
    "ru": "Чаклз смешнее, чем Ларри."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "-er или more?",
   "say": "Разложи слова по столбикам.",
   "hint": "Короткие слова (big, tall) и слова на y (funny) — *-er*. Длинные, три хлопка и больше (beau-ti-ful), — *more*.",
   "items": [
    {
     "cols": [
      "*-er*: короткое слово",
      "*more*: длинное слово"
     ],
     "why": "Короткие слова получают -er (smaller, funnier). Перед длинными ставим more (more beautiful).",
     "cards": [
      {
       "t": "small",
       "c": 0,
       "why": "small — короткое: small*er*."
      },
      {
       "t": "fast",
       "c": 0,
       "why": "fast — короткое: fast*er*."
      },
      {
       "t": "funny",
       "c": 0,
       "why": "funny — короткое, на y: funn*ier*."
      },
      {
       "t": "big",
       "c": 0,
       "why": "big — короткое: bi*gg*er."
      },
      {
       "t": "beautiful",
       "c": 1,
       "why": "beau-ti-ful — длинное: *more* beautiful."
      },
      {
       "t": "dangerous",
       "c": 1,
       "why": "dan-ge-rous — длинное: *more* dangerous."
      },
      {
       "t": "interesting",
       "c": 1,
       "why": "in-te-res-ting — длинное: *more* interesting."
      },
      {
       "t": "popular",
       "c": 1,
       "why": "po-pu-lar — длинное: *more* popular."
      }
     ],
     "retry": {
      "cols": [
       "*-er*: короткое слово",
       "*more*: длинное слово"
      ],
      "why": "Короткие слова получают -er (taller, happier). Перед длинными ставим more (more exciting).",
      "cards": [
       {
        "t": "tall",
        "c": 0,
        "why": "tall — короткое: tall*er*."
       },
       {
        "t": "happy",
        "c": 0,
        "why": "happy — короткое, на y: happ*ier*."
       },
       {
        "t": "thin",
        "c": 0,
        "why": "thin — короткое: thi*nn*er."
       },
       {
        "t": "nice",
        "c": 0,
        "why": "nice — короткое: nice*r*."
       },
       {
        "t": "exciting",
        "c": 1,
        "why": "ex-ci-ting — длинное: *more* exciting."
       },
       {
        "t": "wonderful",
        "c": 1,
        "why": "won-der-ful — длинное: *more* wonderful."
       },
       {
        "t": "colourful",
        "c": 1,
        "why": "co-lour-ful — длинное: *more* colourful."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Кого посмотреть?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Короткое слово — *-er*. Длинное — *more* + слово. Вместе more и -er не бывают.",
   "items": [
    {
     "names": [
      "Larry",
      "Lulu"
     ],
     "scene": "Ларри и Лулу в зоопарке выбирают, к кому пойти.",
     "lines": [
      {
       "who": 0,
       "t": "Let's see the crocodiles! They are ___ than the zebras!",
       "opts": [
        {
         "t": "more dangerous",
         "ok": true,
         "why": "dan-ge-rous — длинное слово: *more* dangerous."
        },
        {
         "t": "dangerouser",
         "why": "К длинному слову -er не добавляем: *more* dangerous."
        },
        {
         "t": "more dangerouser",
         "why": "Или more, или -er — вместе нельзя. Правильно: *more* dangerous."
        }
       ]
      },
      {
       "who": 1,
       "t": "No! The parrots are ___ than the crocodiles!",
       "opts": [
        {
         "t": "more beautiful",
         "ok": true,
         "why": "beau-ti-ful — длинное слово: *more* beautiful."
        },
        {
         "t": "beautifuller",
         "why": "К длинному слову -er не добавляем: *more* beautiful."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. But the monkeys are ___ than the parrots!",
       "opts": [
        {
         "t": "funnier",
         "ok": true,
         "why": "funny — короткое слово: funn*ier*."
        },
        {
         "t": "more funnier",
         "why": "В funnier уже есть -er, more не нужно: *funnier*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes! The monkeys are ___ than the parrots!",
       "opts": [
        {
         "t": "more interesting",
         "ok": true,
         "why": "in-te-res-ting — длинное слово: *more* interesting."
        },
        {
         "t": "interestinger",
         "why": "К длинному слову -er не добавляем: *more* interesting."
        }
       ]
      },
      {
       "who": 0,
       "t": "Let's go!"
      }
     ],
     "why": "Короткое слово — -er (funnier). Длинное — more + слово (more beautiful). Вместе нельзя.",
     "retry": {
      "names": [
       "Lulu",
       "Mum"
      ],
      "scene": "Лулу с мамой в зоопарке.",
      "lines": [
       {
        "who": 0,
        "t": "Mum, look at the parrots! They are ___ than the penguins!",
        "opts": [
         {
          "t": "more colourful",
          "ok": true,
          "why": "co-lour-ful — длинное слово: *more* colourful."
         },
         {
          "t": "colourfuller",
          "why": "К длинному слову -er не добавляем: *more* colourful."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! And the lions are ___ than the zebras.",
        "opts": [
         {
          "t": "more dangerous",
          "ok": true,
          "why": "dan-ge-rous — длинное слово: *more* dangerous."
         },
         {
          "t": "dangerouser",
          "why": "К длинному слову -er не добавляем: *more* dangerous."
         },
         {
          "t": "more dangerouser",
          "why": "Или more, или -er — вместе нельзя. Правильно: *more* dangerous."
         }
        ]
       },
       {
        "who": 0,
        "t": "But the zebras are ___ than the lions!",
        "opts": [
         {
          "t": "nicer",
          "ok": true,
          "why": "nice — короткое слово: nice*r*."
         },
         {
          "t": "more nicer",
          "why": "В nicer уже есть -r, more не нужно: *nicer*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Look! The elephants are ___ than the hippos.",
        "opts": [
         {
          "t": "bigger",
          "ok": true,
          "why": "big — короткое слово: bi*gg*er."
         },
         {
          "t": "more big",
          "why": "big — короткое слово, more не нужно: bi*gg*er."
         }
        ]
       }
      ],
      "why": "Короткое слово — -er (nicer, bigger). Длинное — more + слово (more colourful). Вместе нельзя."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Нажми на карточку, которая не подходит к остальным.",
   "hint": "Похлопай слово: длинное — *more*, короткое — *-er*. more и -er вместе не бывают.",
   "items": [
    {
     "q": "С тремя словами сравниваем через *more*, с одним — через *-er*. Какое лишнее?",
     "cards": [
      {
       "t": "beautiful",
       "why": "beau-ti-ful — длинное: *more* beautiful."
      },
      {
       "t": "dangerous",
       "why": "dan-ge-rous — длинное: *more* dangerous."
      },
      {
       "t": "interesting",
       "why": "in-te-res-ting — длинное: *more* interesting."
      },
      {
       "t": "small",
       "ok": true,
       "why": "small — короткое слово: small*er*, без more."
      }
     ],
     "why": "Длинные слова — more beautiful, more dangerous. Короткие — smaller.",
     "retry": {
      "q": "С тремя словами сравниваем через *more*, с одним — через *-er*. Какое лишнее?",
      "cards": [
       {
        "t": "popular",
        "why": "po-pu-lar — длинное: *more* popular."
       },
       {
        "t": "exciting",
        "why": "ex-ci-ting — длинное: *more* exciting."
       },
       {
        "t": "wonderful",
        "why": "won-der-ful — длинное: *more* wonderful."
       },
       {
        "t": "fast",
        "ok": true,
        "why": "fast — короткое слово: fast*er*, без more."
       }
      ],
      "why": "Длинные слова — more popular, more exciting. Короткие — faster."
     }
    },
    {
     "q": "Три сравнения правильные, одно — с ошибкой. Найди его.",
     "cards": [
      {
       "t": "more beautiful",
       "why": "Длинное слово + more — правильно."
      },
      {
       "t": "taller",
       "why": "Короткое слово + er — правильно."
      },
      {
       "t": "funnier",
       "why": "Короткое слово на y: funn*ier* — правильно."
      },
      {
       "t": "more bigger",
       "ok": true,
       "why": "Ошибка! Или more, или -er. big — короткое: *bigger*."
      }
     ],
     "why": "Короткое — только -er (bigger), длинное — только more (more beautiful).",
     "retry": {
      "q": "Три сравнения правильные, одно — с ошибкой. Найди его.",
      "cards": [
       {
        "t": "more popular",
        "why": "Длинное слово + more — правильно."
       },
       {
        "t": "happier",
        "why": "Короткое слово на y: happ*ier* — правильно."
       },
       {
        "t": "more interesting",
        "why": "Длинное слово + more — правильно."
       },
       {
        "t": "dangerouser",
        "ok": true,
        "why": "Ошибка! dangerous — длинное слово: *more dangerous*."
       }
      ],
      "why": "Короткое — только -er (happier), длинное — только more (more popular)."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Длинное слово: *more* + слово + *than*. Короткое: слово с -er + *than*, more не нужно.",
   "items": [
    {
     "ru": "Крокодилы опаснее, чем зебры.",
     "words": [
      "Crocodiles",
      "are",
      "more",
      "dangerous",
      "than",
      "zebras"
     ],
     "extra": [
      "dangerouser"
     ],
     "answer": "Crocodiles are more dangerous than zebras.",
     "why": "dangerous — длинное слово: *more* dangerous *than*.",
     "wrong": [
      {
       "a": "Zebras are more dangerous than crocodiles",
       "why": "Так получилось «Зебры опаснее, чем крокодилы». А надо наоборот."
      }
     ],
     "extraWhy": {
      "dangerouser": "К длинному слову -er не добавляем: *more* dangerous."
     },
     "other": "Порядок такой: кто + are + more dangerous + than + с кем сравниваем.",
     "retry": {
      "ru": "Попугаи красивее, чем пингвины.",
      "words": [
       "Parrots",
       "are",
       "more",
       "beautiful",
       "than",
       "penguins"
      ],
      "extra": [
       "beautifuller"
      ],
      "answer": "Parrots are more beautiful than penguins.",
      "why": "beautiful — длинное слово: *more* beautiful *than*.",
      "wrong": [
       {
        "a": "Penguins are more beautiful than parrots",
        "why": "Так получилось «Пингвины красивее, чем попугаи». А надо наоборот."
       }
      ],
      "extraWhy": {
       "beautifuller": "К длинному слову -er не добавляем: *more* beautiful."
      },
      "other": "Порядок такой: кто + are + more beautiful + than + с кем сравниваем."
     }
    },
    {
     "ru": "Чаклз смешнее, чем Ларри.",
     "words": [
      "Chuckles",
      "is",
      "funnier",
      "than",
      "Larry"
     ],
     "extra": [
      "more"
     ],
     "answer": "Chuckles is funnier than Larry.",
     "why": "funny — короткое слово: funn*ier* *than*, без more.",
     "wrong": [
      {
       "a": "Larry is funnier than Chuckles",
       "why": "Так получилось «Ларри смешнее, чем Чаклз». А надо наоборот."
      }
     ],
     "extraWhy": {
      "more": "В funnier уже есть -er, more не нужно."
     },
     "other": "Порядок такой: кто + is + funnier + than + с кем сравниваем.",
     "retry": {
      "ru": "Жираф выше, чем зебра.",
      "words": [
       "A",
       "giraffe",
       "is",
       "taller",
       "than",
       "a",
       "zebra"
      ],
      "extra": [
       "more"
      ],
      "answer": "A giraffe is taller than a zebra.",
      "why": "tall — короткое слово: tall*er* *than*, без more.",
      "wrong": [
       {
        "a": "A zebra is taller than a giraffe",
        "why": "Так получилось «Зебра выше, чем жираф». А надо наоборот."
       }
      ],
      "extraWhy": {
       "more": "В taller уже есть -er, more не нужно."
      },
      "other": "Порядок такой: кто + is + taller + than + с кем сравниваем."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Короткое слово — только -er. Длинное — только more. more и -er вместе — ошибка.",
   "items": [
    {
     "task": "Нажми на все *лишние или неправильные* слова.",
     "text": "Lulu and Larry are at the zoo. The parrot is beautifuller than the penguin. The crocodile is more dangerous than the zebra. Chuckles is more funnier than the parrot. The zoo is interestinger than the park!",
     "ok": [
      10,
      24,
      32
     ],
     "notes": {
      "10": "beautiful — длинное слово: *more beautiful*.",
      "17": "Здесь more на месте: dangerous — длинное слово.",
      "24": "more здесь лишнее: в funnier уже есть -er.",
      "25": "funnier — правильно. Лишнее тут слово *more*.",
      "32": "interesting — длинное слово: *more interesting*."
     },
     "why": "Короткое слово — только -er (funnier). Длинное — только more (more beautiful).",
     "retry": {
      "task": "Нажми на все *лишние или неправильные* слова.",
      "text": "Mum and Lulu are at the zoo. The monkeys are more happier than the lions. The parrots are colourfuller than the penguins. The elephant is bigger than the hippo, and it is popularer, too!",
      "ok": [
       10,
       18,
       32
      ],
      "notes": {
       "10": "more здесь лишнее: в happier уже есть -er.",
       "11": "happier — правильно. Лишнее тут слово *more*.",
       "18": "colourful — длинное слово: *more colourful*.",
       "25": "big — короткое слово: bigger — правильно.",
       "32": "popular — длинное слово: *more popular*."
      },
      "why": "Короткое слово — только -er (happier, bigger). Длинное — только more (more colourful)."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Длинное слово — *more*, короткое — *-er*. Вместе — нельзя.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "A parrot is more beautiful than a hippo.",
       "ok": true,
       "why": "beautiful — длинное слово, more beautiful — верно.",
       "brief": "*more* beautiful — верно."
      },
      {
       "s": "A crocodile is dangerouser than a monkey.",
       "ok": false,
       "why": "dangerous — длинное слово: A crocodile is *more dangerous* than a monkey.",
       "brief": "Нужно *more dangerous*."
      },
      {
       "s": "Chuckles is more funnier than Larry.",
       "ok": false,
       "why": "Или more, или -er: Chuckles is *funnier* than Larry.",
       "brief": "Нужно просто *funnier*."
      },
      {
       "s": "This book is more interesting than that book.",
       "ok": true,
       "why": "interesting — длинное слово, more interesting — верно.",
       "brief": "*more* interesting — верно."
      },
      {
       "s": "A giraffe is taller than a zebra.",
       "ok": true,
       "why": "tall — короткое слово, taller — верно.",
       "brief": "tall*er* — верно."
      },
      {
       "s": "An elephant is more big than a monkey.",
       "ok": false,
       "why": "big — короткое слово: An elephant is *bigger* than a monkey.",
       "brief": "Нужно *bigger*."
      }
     ],
     "why": "Короткое слово — -er (taller). Длинное — more (more beautiful). Вместе нельзя.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "This game is more popular than that game.",
        "ok": true,
        "why": "popular — длинное слово, more popular — верно.",
        "brief": "*more* popular — верно."
       },
       {
        "s": "The lion is more dangerous than the zebra.",
        "ok": true,
        "why": "dangerous — длинное слово, more dangerous — верно.",
        "brief": "*more* dangerous — верно."
       },
       {
        "s": "Parrots are colourfuller than penguins.",
        "ok": false,
        "why": "colourful — длинное слово: Parrots are *more colourful* than penguins.",
        "brief": "Нужно *more colourful*."
       },
       {
        "s": "A hippo is more fatter than a zebra.",
        "ok": false,
        "why": "Или more, или -er: A hippo is *fatter* than a zebra.",
        "brief": "Нужно просто *fatter*."
       },
       {
        "s": "Lulu is happier than Larry today.",
        "ok": true,
        "why": "happy — короткое слово, happier — верно.",
        "brief": "happ*ier* — верно."
       },
       {
        "s": "The film is excitinger than the book.",
        "ok": false,
        "why": "exciting — длинное слово: The film is *more exciting* than the book.",
        "brief": "Нужно *more exciting*."
       }
      ],
      "why": "Короткое слово — -er (happier). Длинное — more (more popular). Вместе нельзя."
     }
    }
   ]
  }
 ]
};
