/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-comparatives",
 "grade": 4,
 "group": "7-9",
 "module": "Module 4 · At the zoo!",
 "topic": "Comparatives & Superlatives",
 "title": "Bigger, nicer, funnier",
 "memo": {
  "rule": "Сравниваем *двоих*: кто больше, выше, смешнее. К слову добавляем {o:-er}, а «чем» — это {b:than}.",
  "table": {
   "head": [
    "",
    "Слово",
    "Сравниваем"
   ],
   "rows": [
    [
     "Обычно\n*+ er*",
     "small, tall\nмаленький, высокий",
     "small{o:er}, tall{o:er}\nменьше, выше"
    ],
    [
     "На *e*\n*+ r*",
     "nice, large\nмилый, большой",
     "nice{o:r}, large{o:r}\nмилее, больше"
    ],
    [
     "Удвой\nбукву",
     "big, fat, thin\nбольшой, толстый, худой",
     "bi{o:gger}, fa{o:tter}, thi{o:nner}\nбольше, толще, худее"
    ],
    [
     "*y → i*\n+ er",
     "funny, happy, busy\nсмешной, весёлый, занятой",
     "funn{o:ier}, happ{o:ier}, bus{o:ier}\nсмешнее, веселее, более занятой"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "A giraffe is tall than a zebra.",
    "good": "A giraffe is taller than a zebra.",
    "why": "Сравниваем — нужно *-er*: tall*er*."
   },
   {
    "bad": "A hippo is biger than a monkey.",
    "good": "A hippo is bigger than a monkey.",
    "why": "В big удваиваем g: bi*gg*er."
   },
   {
    "bad": "Chuckles is funnyer than Larry.",
    "good": "Chuckles is funnier than Larry.",
    "why": "y меняем на i: funn*ier*."
   }
  ],
  "remember": "Сравниваем двоих — слово с {o:-er}, потом {b:than}: An elephant is bigg{o:er} {b:than} a hippo. — Слон больше, чем бегемот.",
  "note": "Букву удваиваем в коротких словах, где в конце *одна гласная + одна согласная*: b-i-g, f-a-t, t-h-i-n, h-o-t. В small, tall, long ничего не удваиваем.",
  "examples": [
   {
    "en": "An elephant is bigger than a hippo.",
    "ru": "Слон больше, чем бегемот."
   },
   {
    "en": "A giraffe is taller than a zebra.",
    "ru": "Жираф выше, чем зебра."
   },
   {
    "en": "Chuckles is funnier than the parrot.",
    "ru": "Чаклз смешнее, чем попугай."
   },
   {
    "en": "Lulu is happier than Larry today.",
    "ru": "Лулу сегодня веселее, чем Ларри."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Слово и его пара",
   "say": "Соедини слово и его форму для сравнения.",
   "hint": "Обычно *+er*. На e — только *r*. big, fat, thin, hot — удвой последнюю букву. На y — *y → i* и er.",
   "items": [
    {
     "pairs": [
      {
       "l": "small",
       "r": "smaller",
       "why": "Обычное слово — просто +er: small*er*."
      },
      {
       "l": "nice",
       "r": "nicer",
       "why": "Слово уже кончается на e — добавляем только r: nice*r*."
      },
      {
       "l": "big",
       "r": "bigger",
       "why": "big — короткое слово, в конце i + g: удваиваем g — bi*gg*er."
      },
      {
       "l": "funny",
       "r": "funnier",
       "why": "На конце y — меняем на i: funn*ier*."
      },
      {
       "l": "thin",
       "r": "thinner",
       "why": "thin — в конце i + n: удваиваем n — thi*nn*er."
      },
      {
       "l": "busy",
       "r": "busier",
       "why": "На конце y — меняем на i: bus*ier*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "tall",
        "r": "taller",
        "why": "Обычное слово — просто +er: tall*er*."
       },
       {
        "l": "large",
        "r": "larger",
        "why": "Слово уже кончается на e — добавляем только r: large*r*."
       },
       {
        "l": "fat",
        "r": "fatter",
        "why": "fat — в конце a + t: удваиваем t — fa*tt*er."
       },
       {
        "l": "happy",
        "r": "happier",
        "why": "На конце y — меняем на i: happ*ier*."
       },
       {
        "l": "hot",
        "r": "hotter",
        "why": "hot — в конце o + t: удваиваем t — ho*tt*er."
       },
       {
        "l": "long",
        "r": "longer",
        "why": "В конце две согласные (ng) — ничего не удваиваем: long*er*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Нажми на карточку, которая не подходит к остальным.",
   "hint": "Посмотри на конец слова: просто +er? удвоили букву? поменяли y на i?",
   "items": [
    {
     "q": "Три слова сделаны по одному правилу, одно — по-другому.",
     "cards": [
      {
       "t": "bigger",
       "why": "big → bi*gg*er: удвоили g."
      },
      {
       "t": "fatter",
       "why": "fat → fa*tt*er: удвоили t."
      },
      {
       "t": "thinner",
       "why": "thin → thi*nn*er: удвоили n."
      },
      {
       "t": "smaller",
       "ok": true,
       "why": "small → small*er*: тут ничего не удваиваем, просто +er. А в остальных словах букву удвоили."
      }
     ],
     "why": "big, fat, thin — короткие, в конце гласная + согласная: удваиваем букву. small — просто +er.",
     "retry": {
      "q": "Три слова сделаны по одному правилу, одно — по-другому.",
      "cards": [
       {
        "t": "funnier",
        "why": "funny → funn*ier*: y поменяли на i."
       },
       {
        "t": "happier",
        "why": "happy → happ*ier*: y поменяли на i."
       },
       {
        "t": "busier",
        "why": "busy → bus*ier*: y поменяли на i."
       },
       {
        "t": "taller",
        "ok": true,
        "why": "tall → tall*er*: буквы y тут нет, просто +er. А в остальных словах y поменяли на i."
       }
      ],
      "why": "funny, happy, busy кончаются на y — меняем y на i и добавляем er. tall — просто +er."
     }
    },
    {
     "q": "Три слова написаны правильно, одно — с ошибкой. Найди его.",
     "cards": [
      {
       "t": "taller",
       "why": "tall → tall*er* — написано правильно."
      },
      {
       "t": "nicer",
       "why": "nice → nice*r* — на e добавляем только r, правильно."
      },
      {
       "t": "funnier",
       "why": "funny → funn*ier* — y поменяли на i, правильно."
      },
      {
       "t": "biger",
       "ok": true,
       "why": "Ошибка! big — короткое, в конце i + g: удваиваем — bi*gg*er."
      }
     ],
     "why": "Проверяй конец слова: обычно +er, на e — +r, big/fat/thin — удвой букву, y → i.",
     "retry": {
      "q": "Три слова написаны правильно, одно — с ошибкой. Найди его.",
      "cards": [
       {
        "t": "smaller",
        "why": "small → small*er* — написано правильно."
       },
       {
        "t": "larger",
        "why": "large → large*r* — на e добавляем только r, правильно."
       },
       {
        "t": "happier",
        "why": "happy → happ*ier* — y поменяли на i, правильно."
       },
       {
        "t": "thiner",
        "ok": true,
        "why": "Ошибка! thin — в конце i + n: удваиваем — thi*nn*er."
       }
      ],
      "why": "Проверяй конец слова: обычно +er, на e — +r, big/fat/thin — удвой букву, y → i."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В зоопарке",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Сравниваем двоих: слово с *-er* + *than*. big → bigger, funny → funnier.",
   "items": [
    {
     "names": [
      "Lulu",
      "Larry"
     ],
     "scene": "Лулу и Ларри в зоопарке. Они сравнивают животных.",
     "lines": [
      {
       "who": 0,
       "t": "Look, Larry! The giraffe is ___ than the zebra!",
       "opts": [
        {
         "t": "taller",
         "ok": true,
         "why": "Сравниваем жирафа и зебру — tall + *er*: taller."
        },
        {
         "t": "tall",
         "why": "Перед than нужно слово для сравнения: tall*er*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes! And the elephant is ___ than the hippo.",
       "opts": [
        {
         "t": "bigger",
         "ok": true,
         "why": "big — удваиваем g: bi*gg*er."
        },
        {
         "t": "biger",
         "why": "В big удваиваем g: bi*gg*er, а не biger."
        },
        {
         "t": "big",
         "why": "Перед than нужно слово для сравнения: bi*gg*er."
        }
       ]
      },
      {
       "who": 0,
       "t": "Look at the monkeys! They are ___ than the parrots!",
       "opts": [
        {
         "t": "funnier",
         "ok": true,
         "why": "funny — y меняем на i: funn*ier*."
        },
        {
         "t": "funnyer",
         "why": "На конце y — меняем его на i: funn*ier*, а не funnyer."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, but the parrots are nicer ___ the monkeys.",
       "opts": [
        {
         "t": "than",
         "ok": true,
         "why": "«чем» — это *than*: nicer than the monkeys."
        },
        {
         "t": "that",
         "why": "*that* — это «тот, то». «Чем» — *than*."
        }
       ]
      },
      {
       "who": 0,
       "t": "I love the zoo!"
      }
     ],
     "why": "Сравниваем двоих: слово с *-er* + *than*. big → bigger, funny → funnier.",
     "retry": {
      "names": [
       "Larry",
       "Mum"
      ],
      "scene": "Ларри с мамой в зоопарке.",
      "lines": [
       {
        "who": 0,
        "t": "Mum, the kangaroo is ___ than the hippo!",
        "opts": [
         {
          "t": "faster",
          "ok": true,
          "why": "Сравниваем кенгуру и бегемота — fast + *er*: faster."
         },
         {
          "t": "fast",
          "why": "Перед than нужно слово для сравнения: fast*er*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes. And the hippo is ___ than the kangaroo.",
        "opts": [
         {
          "t": "fatter",
          "ok": true,
          "why": "fat — удваиваем t: fa*tt*er."
         },
         {
          "t": "fater",
          "why": "В fat удваиваем t: fa*tt*er, а не fater."
         },
         {
          "t": "fat",
          "why": "Перед than нужно слово для сравнения: fa*tt*er."
         }
        ]
       },
       {
        "who": 0,
        "t": "Look at the penguins! They are ___ than the lions!",
        "opts": [
         {
          "t": "happier",
          "ok": true,
          "why": "happy — y меняем на i: happ*ier*."
         },
         {
          "t": "happyer",
          "why": "На конце y — меняем его на i: happ*ier*, а не happyer."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, and they are smaller ___ the lions.",
        "opts": [
         {
          "t": "than",
          "ok": true,
          "why": "«чем» — это *than*: smaller than the lions."
         },
         {
          "t": "that",
          "why": "*that* — это «тот, то». «Чем» — *than*."
         }
        ]
       },
       {
        "who": 0,
        "t": "The zoo is great!"
       }
      ],
      "why": "Сравниваем двоих: слово с *-er* + *than*. fat → fatter, happy → happier."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Сначала кто, потом *is / are*, слово с *-er*, *than* и с кем сравниваем.",
   "items": [
    {
     "ru": "Жираф выше, чем слон.",
     "words": [
      "A",
      "giraffe",
      "is",
      "taller",
      "than",
      "an",
      "elephant"
     ],
     "extra": [
      "tall"
     ],
     "answer": "A giraffe is taller than an elephant.",
     "why": "Сравниваем двоих: is + tall*er* + *than*.",
     "wrong": [
      {
       "a": "An elephant is taller than a giraffe",
       "why": "Так получилось «Слон выше, чем жираф». А надо наоборот: жираф выше."
      }
     ],
     "extraWhy": {
      "tall": "Сравниваем — нужно *taller*, а не tall."
     },
     "other": "Порядок такой: кто + is + taller + than + с кем сравниваем.",
     "retry": {
      "ru": "Бегемот толще, чем зебра.",
      "words": [
       "A",
       "hippo",
       "is",
       "fatter",
       "than",
       "a",
       "zebra"
      ],
      "extra": [
       "fater"
      ],
      "answer": "A hippo is fatter than a zebra.",
      "why": "Сравниваем двоих: is + fa*tt*er + *than*.",
      "wrong": [
       {
        "a": "A zebra is fatter than a hippo",
        "why": "Так получилось «Зебра толще, чем бегемот». А надо наоборот: бегемот толще."
       }
      ],
      "extraWhy": {
       "fater": "В fat удваиваем t: fa*tt*er."
      },
      "other": "Порядок такой: кто + is + fatter + than + с кем сравниваем."
     }
    },
    {
     "ru": "Обезьянки смешнее, чем попугаи.",
     "words": [
      "Monkeys",
      "are",
      "funnier",
      "than",
      "parrots"
     ],
     "extra": [
      "funnyer"
     ],
     "answer": "Monkeys are funnier than parrots.",
     "why": "Сравниваем: are + funn*ier* + *than*.",
     "wrong": [
      {
       "a": "Parrots are funnier than monkeys",
       "why": "Так получилось «Попугаи смешнее, чем обезьянки». А надо наоборот."
      }
     ],
     "extraWhy": {
      "funnyer": "На конце y — меняем на i: funn*ier*."
     },
     "other": "Порядок такой: кто + are + funnier + than + с кем сравниваем.",
     "retry": {
      "ru": "Пингвины меньше, чем львы.",
      "words": [
       "Penguins",
       "are",
       "smaller",
       "than",
       "lions"
      ],
      "extra": [
       "small"
      ],
      "answer": "Penguins are smaller than lions.",
      "why": "Сравниваем: are + small*er* + *than*.",
      "wrong": [
       {
        "a": "Lions are smaller than penguins",
        "why": "Так получилось «Львы меньше, чем пингвины». А надо наоборот."
       }
      ],
      "extraWhy": {
       "small": "Сравниваем — нужно *smaller*, а не small."
      },
      "other": "Порядок такой: кто + are + smaller + than + с кем сравниваем."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Проверь конец каждого слова на -er: нужно ли удвоить букву? поменять y на i?",
   "items": [
    {
     "task": "Нажми на все слова, которые написаны *с ошибкой*.",
     "text": "We are at the zoo. The hippo is biger than the zebra. Chuckles is funnier and happyer than the parrot. The baby elephant is smaller than its mum, but it is fater than me!",
     "ok": [
      8,
      16,
      31
     ],
     "notes": {
      "8": "big — удваиваем g: bi*gg*er.",
      "14": "funny → funn*ier* — написано правильно.",
      "16": "happy — y меняем на i: happ*ier*.",
      "24": "small → small*er* — написано правильно.",
      "31": "fat — удваиваем t: fa*tt*er."
     },
     "why": "Обычно +er, на e — +r, big/fat/thin — удвой букву, y → i + er.",
     "retry": {
      "task": "Нажми на все слова, которые написаны *с ошибкой*.",
      "text": "Lulu is at the zoo with Mum. The giraffe is taler than the zebra. The zebra is thiner than the hippo. The monkeys are busyer than the lions, and the penguins are nicer than the crocodiles!",
      "ok": [
       10,
       17,
       24
      ],
      "notes": {
       "10": "В tall уже две l — просто +er: tall*er*.",
       "17": "thin — удваиваем n: thi*nn*er.",
       "24": "busy — y меняем на i: bus*ier*.",
       "32": "nice → nice*r* — написано правильно."
      },
      "why": "Обычно +er, на e — +r, big/fat/thin — удвой букву, y → i + er."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Сравниваем двоих: слово с *-er* + *than*. Проверь, как написан конец слова.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "An elephant is bigger than a monkey.",
       "ok": true,
       "why": "big → bi*gg*er, потом than — всё верно.",
       "brief": "bi*gg*er than — верно."
      },
      {
       "s": "A giraffe is tall than a zebra.",
       "ok": false,
       "why": "Сравниваем — нужно tall*er*: A giraffe is taller than a zebra.",
       "brief": "Нужно *taller*."
      },
      {
       "s": "Chuckles is funnier than Larry.",
       "ok": true,
       "why": "funny → funn*ier*, потом than — всё верно.",
       "brief": "funn*ier* than — верно."
      },
      {
       "s": "A hippo is fater than a zebra.",
       "ok": false,
       "why": "В fat удваиваем t: A hippo is fa*tt*er than a zebra.",
       "brief": "Нужно *fatter*."
      },
      {
       "s": "The parrot is nicer than the crocodile.",
       "ok": true,
       "why": "nice → nice*r*, потом than — всё верно.",
       "brief": "nice*r* than — верно."
      },
      {
       "s": "Penguins are smaller that lions.",
       "ok": false,
       "why": "«Чем» — это *than*: Penguins are smaller than lions.",
       "brief": "Нужно *than*."
      }
     ],
     "why": "Сравниваем двоих: слово с *-er* + *than*. big → bigger, funny → funnier, nice → nicer.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "A lion is faster than a hippo.",
        "ok": true,
        "why": "fast → fast*er*, потом than — всё верно.",
        "brief": "fast*er* than — верно."
       },
       {
        "s": "A kangaroo is happyer than a crocodile.",
        "ok": false,
        "why": "y меняем на i: A kangaroo is happ*ier* than a crocodile.",
        "brief": "Нужно *happier*."
       },
       {
        "s": "A zebra is thinner than a hippo.",
        "ok": true,
        "why": "thin → thi*nn*er, потом than — всё верно.",
        "brief": "thi*nn*er than — верно."
       },
       {
        "s": "A monkey is small than an elephant.",
        "ok": false,
        "why": "Сравниваем — нужно small*er*: A monkey is smaller than an elephant.",
        "brief": "Нужно *smaller*."
       },
       {
        "s": "Larry is busier than Lulu today.",
        "ok": true,
        "why": "busy → bus*ier*, потом than — всё верно.",
        "brief": "bus*ier* than — верно."
       },
       {
        "s": "An elephant is biger than a giraffe.",
        "ok": false,
        "why": "В big удваиваем g: An elephant is bi*gg*er than a giraffe.",
        "brief": "Нужно *bigger*."
       }
      ],
      "why": "Сравниваем двоих: слово с *-er* + *than*. thin → thinner, happy → happier."
     }
    }
   ]
  }
 ]
};
