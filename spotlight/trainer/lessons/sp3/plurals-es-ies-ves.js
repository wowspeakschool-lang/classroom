/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-plurals-es-ies-ves",
 "grade": 3,
 "group": "7-9",
 "module": "Module 6 · Home, sweet home!",
 "topic": "Plurals (regular)",
 "title": "Много: buses, babies, shelves",
 "video": "7+/Plurals -es, -ies, -ves.mp4",
 "memo": {
  "rule": "Когда предметов *много*, обычно добавляем {o:‑s}. Но сначала посмотри на *конец* слова: иногда пишем {o:‑es}, {o:‑ies} или {o:‑ves}.",
  "table": {
   "head": [
    "",
    "{b:Один}",
    "{o:Много}"
   ],
   "rows": [
    [
     "на {p:s, ss,\nx, o}",
     "a bu{p:s}, a bo{p:x}\nавтобус, коробка",
     "bus{o:es}, box{o:es}\nавтобусы, коробки"
    ],
    [
     "{p:y} после\nсогласной",
     "a bab{p:y}\nмалыш",
     "bab{o:ies}\nмалыши"
    ],
    [
     "{p:y} после\na, e, o, u",
     "a bo{p:y}, a ke{p:y}\nмальчик, ключ",
     "boy{o:s}, key{o:s}\nмальчики, ключи"
    ],
    [
     "на {p:f, fe}",
     "a shel{p:f}, a kni{p:fe}\nполка, нож",
     "shel{o:ves}, kni{o:ves}\nполки, ножи"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "boxs",
    "good": "boxes",
    "why": "Конец *x* — пишем *-es*."
   },
   {
    "bad": "babys",
    "good": "babies",
    "why": "Перед y согласная *b* — пишем *-ies*."
   },
   {
    "bad": "shelfs",
    "good": "shelves",
    "why": "Конец *f* — пишем *-ves*."
   }
  ],
  "remember": "Перед {p:y} стоит *a, e, o, u*? Тогда просто {o:‑s}: bo{p:y} → boy{o:s}, to{p:y} → toy{o:s}.\nПеред {p:y} другая буква? Тогда {o:‑ies}: bab{p:y} → bab{o:ies}.",
  "note": "Ещё слова на {p:s, ss, x, o}: glass → glass{o:es} (стаканы), fox → fox{o:es} (лисы), potato → potato{o:es} (картофелины), tomato → tomato{o:es} (помидоры).",
  "examples": [
   {
    "en": "There are two buses in the street.",
    "ru": "На улице два автобуса."
   },
   {
    "en": "My toys are in the boxes.",
    "ru": "Мои игрушки в коробках."
   },
   {
    "en": "There are three shelves in my room.",
    "ru": "В моей комнате три полки."
   },
   {
    "en": "The babies are in the garden.",
    "ru": "Малыши в саду."
   },
   {
    "en": "The boys are in the living room.",
    "ru": "Мальчики в гостиной."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "-es, -ies или -ves?",
   "say": "Разложи слова: как они пишутся, когда предметов много?",
   "hint": "Смотри на *конец* слова: s, ss, x, o → *-es*; согласная + y → *-ies*; f, fe → *-ves*. А если перед y стоит a, e, o, u — просто *-s*.",
   "items": [
    {
     "cols": [
      "*-es*",
      "*-ies*",
      "*-ves*"
     ],
     "why": "s, ss, x, o → *-es* (buses, boxes). Согласная + y → *-ies* (babies). f, fe → *-ves* (shelves, knives).",
     "cards": [
      {
       "t": "bus",
       "c": 0,
       "why": "*bus* кончается на *s* → bus*es*."
      },
      {
       "t": "baby",
       "c": 1,
       "why": "*baby*: перед y согласная b → bab*ies*."
      },
      {
       "t": "shelf",
       "c": 2,
       "why": "*shelf* кончается на *f* → shel*ves*."
      },
      {
       "t": "box",
       "c": 0,
       "why": "*box* кончается на *x* → box*es*."
      },
      {
       "t": "puppy",
       "c": 1,
       "why": "*puppy*: перед y согласная p → pupp*ies*."
      },
      {
       "t": "knife",
       "c": 2,
       "why": "*knife* кончается на *fe* → kni*ves*."
      }
     ],
     "retry": {
      "cols": [
       "*-es*",
       "*-ies*",
       "*-ves*"
      ],
      "why": "s, ss, x, o → *-es* (glasses, potatoes). Согласная + y → *-ies* (parties). f → *-ves* (wolves, leaves).",
      "cards": [
       {
        "t": "glass",
        "c": 0,
        "why": "*glass* кончается на *ss* → glass*es*."
       },
       {
        "t": "party",
        "c": 1,
        "why": "*party*: перед y согласная t → part*ies*."
       },
       {
        "t": "wolf",
        "c": 2,
        "why": "*wolf* кончается на *f* → wol*ves*."
       },
       {
        "t": "potato",
        "c": 0,
        "why": "*potato* кончается на *o* → potato*es*."
       },
       {
        "t": "family",
        "c": 1,
        "why": "*family*: перед y согласная l → famil*ies*."
       },
       {
        "t": "leaf",
        "c": 2,
        "why": "*leaf* кончается на *f* → lea*ves*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Как написать «много»?",
   "say": "Выбери, как правильно написать слово.",
   "hint": "Смотри на *конец* слова: s, ss, x, o → *-es*; согласная + y → *-ies*; f, fe → *-ves*. А если перед y стоит a, e, o, u — просто *-s*.",
   "items": [
    {
     "q": "a shelf — three ___",
     "opts": [
      {
       "t": "shelves",
       "ok": true,
       "why": "*shelf* кончается на *f* → f меняем на *-ves*: shelves."
      },
      {
       "t": "shelfs",
       "why": "На конце *f* просто -s не пишем: f меняем на *-ves* — shelves."
      },
      {
       "t": "shelfes",
       "why": "На конце *f* не добавляем -es: f меняем на *-ves* — shelves."
      }
     ],
     "retry": {
      "q": "a knife — two ___",
      "opts": [
       {
        "t": "knives",
        "ok": true,
        "why": "*knife* кончается на *fe* → fe меняем на *-ves*: knives."
       },
       {
        "t": "knifes",
        "why": "На конце *fe* просто -s не пишем: fe меняем на *-ves* — knives."
       },
       {
        "t": "knifies",
        "why": "*-ies* — для слов на y, а knife кончается на *fe* → knives."
       }
      ]
     }
    },
    {
     "q": "a boy — two ___",
     "opts": [
      {
       "t": "boys",
       "ok": true,
       "why": "Перед y стоит *o* → просто *-s*: boys."
      },
      {
       "t": "boies",
       "why": "*-ies* — только если перед y согласная (baby → babies). В *boy* перед y стоит o → boys."
      },
      {
       "t": "boyes",
       "why": "Слово кончается на y, а не на s, x или o, поэтому не -es. Перед y стоит o → просто *-s*: boys."
      }
     ],
     "retry": {
      "q": "a toy — three ___",
      "opts": [
       {
        "t": "toys",
        "ok": true,
        "why": "Перед y стоит *o* → просто *-s*: toys."
       },
       {
        "t": "toies",
        "why": "*-ies* — только если перед y согласная (baby → babies). В *toy* перед y стоит o → toys."
       },
       {
        "t": "toyes",
        "why": "Слово кончается на y, а не на s, x или o, поэтому не -es. Перед y стоит o → просто *-s*: toys."
       }
      ]
     }
    },
    {
     "q": "a baby — two ___",
     "opts": [
      {
       "t": "babies",
       "ok": true,
       "why": "Перед y согласная *b* → y меняем на *-ies*: babies."
      },
      {
       "t": "babys",
       "why": "Перед y стоит согласная b, поэтому просто -s нельзя: y меняем на *-ies* — babies."
      },
      {
       "t": "babyes",
       "why": "y не оставляем: перед ним согласная b, значит y меняем на *-ies* — babies."
      }
     ],
     "retry": {
      "q": "a puppy — four ___",
      "opts": [
       {
        "t": "puppies",
        "ok": true,
        "why": "Перед y согласная *p* → y меняем на *-ies*: puppies."
       },
       {
        "t": "puppys",
        "why": "Перед y стоит согласная p, поэтому просто -s нельзя: y меняем на *-ies* — puppies."
       },
       {
        "t": "puppyes",
        "why": "y не оставляем: перед ним согласная p, значит y меняем на *-ies* — puppies."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новая комната Лулу",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Смотри на *конец* слова: s, ss, x, o → *-es*; согласная + y → *-ies*; f, fe → *-ves*. А если перед y стоит a, e, o, u — просто *-s*.",
   "items": [
    {
     "names": [
      "Lulu",
      "Nanny Shine"
     ],
     "scene": "Лулу показывает Нэнни Шайн свою новую комнату.",
     "lines": [
      {
       "who": 0,
       "t": "Look, Nanny Shine! This is my new room!"
      },
      {
       "who": 1,
       "t": "It's lovely, Lulu! Oh, there are three ___ on the wall.",
       "opts": [
        {
         "t": "shelves",
         "ok": true,
         "why": "*shelf* кончается на *f* → shelves."
        },
        {
         "t": "shelfs",
         "why": "На конце *f* пишем *-ves*: shelf → shelves."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes! And my toys are in these two ___.",
       "opts": [
        {
         "t": "boxes",
         "ok": true,
         "why": "*box* кончается на *x* → boxes."
        },
        {
         "t": "boxs",
         "why": "На конце *x* пишем *-es*: box → boxes."
        }
       ]
      },
      {
       "who": 1,
       "t": "And look out of the window! I can see two ___.",
       "opts": [
        {
         "t": "buses",
         "ok": true,
         "why": "*bus* кончается на *s* → buses."
        },
        {
         "t": "buss",
         "why": "На конце *s* пишем *-es*: bus → buses."
        }
       ]
      },
      {
       "who": 0,
       "t": "And there are two ___ in the garden. It's Larry and his friend!",
       "opts": [
        {
         "t": "boys",
         "ok": true,
         "why": "Перед y стоит *o* → просто *-s*: boys."
        },
        {
         "t": "boies",
         "why": "*-ies* — только если перед y согласная. В *boy* перед y стоит o → boys."
        }
       ]
      }
     ],
     "why": "shelf → shel*ves*, box → box*es*, bus → bus*es*. А boy → boy*s*: перед y стоит o.",
     "retry": {
      "names": [
       "Larry",
       "Lulu"
      ],
      "scene": "Ларри и Лулу помогают Нэнни Шайн на кухне.",
      "lines": [
       {
        "who": 0,
        "t": "Lulu, where are the ___?",
        "opts": [
         {
          "t": "knives",
          "ok": true,
          "why": "*knife* кончается на *fe* → knives."
         },
         {
          "t": "knifes",
          "why": "На конце *fe* пишем *-ves*: knife → knives."
         }
        ]
       },
       {
        "who": 1,
        "t": "They're next to the ___ on the table.",
        "opts": [
         {
          "t": "glasses",
          "ok": true,
          "why": "*glass* кончается на *ss* → glasses."
         },
         {
          "t": "glases",
          "why": "В *glass* на конце две s — обе остаются, и добавляем *-es*: glasses."
         }
        ]
       },
       {
        "who": 0,
        "t": "Thanks! Nanny Shine wants five ___ for the soup.",
        "opts": [
         {
          "t": "potatoes",
          "ok": true,
          "why": "*potato* кончается на *o* → potatoes."
         },
         {
          "t": "potatos",
          "why": "На конце *o* пишем *-es*: potato → potatoes."
         }
        ]
       },
       {
        "who": 1,
        "t": "Here you are! Oh, look! The ___ are hungry too!",
        "opts": [
         {
          "t": "puppies",
          "ok": true,
          "why": "Перед y согласная *p* → puppies."
         },
         {
          "t": "puppys",
          "why": "Перед y согласная p — y меняем на *-ies*: puppies."
         }
        ]
       }
      ],
      "why": "knife → kni*ves*, glass → glass*es*, potato → potato*es*, puppy → pupp*ies*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три слова пишутся по одному правилу, одно — нет.",
   "hint": "Посмотри на букву *перед y*: согласная — *-ies*; a, e, o, u — просто *-s*.",
   "items": [
    {
     "q": "Какое слово, когда их *много*, пишется *не* на -ies?",
     "cards": [
      {
       "t": "baby",
       "why": "Перед y согласная b → babies."
      },
      {
       "t": "puppy",
       "why": "Перед y согласная p → puppies."
      },
      {
       "t": "boy",
       "ok": true,
       "why": "Перед y стоит *o* → просто *-s*: boys. Поэтому оно лишнее."
      },
      {
       "t": "party",
       "why": "Перед y согласная t → parties."
      }
     ],
     "why": "baby, puppy, party → *-ies*: перед y согласная. А boy → boy*s*: перед y стоит o.",
     "retry": {
      "q": "Какое слово, когда их *много*, пишется *не* на -ies?",
      "cards": [
       {
        "t": "family",
        "why": "Перед y согласная l → families."
       },
       {
        "t": "key",
        "ok": true,
        "why": "Перед y стоит *e* → просто *-s*: keys. Поэтому оно лишнее."
       },
       {
        "t": "cherry",
        "why": "Перед y согласная r → cherries."
       },
       {
        "t": "story",
        "why": "Перед y согласная r → stories."
       }
      ],
      "why": "family, cherry, story → *-ies*: перед y согласная. А key → key*s*: перед y стоит e."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Смотри на *конец* слова: s, ss, x, o → *-es*; согласная + y → *-ies*; f, fe → *-ves*. А если перед y стоит a, e, o, u — просто *-s*.",
   "items": [
    {
     "task": "Нажми на все слова, которые написаны *с ошибкой*.",
     "text": "Lulu's room is big. There are two shelfs on the wall. There are toys and three boxs on the shelves. Under the bed there are two toy buss.",
     "ok": [
      7,
      16,
      27
     ],
     "notes": {
      "7": "На конце *f* пишем *-ves*: shelves.",
      "13": "Перед y стоит *o* → просто -s: *toys* написано правильно.",
      "16": "На конце *x* пишем *-es*: boxes.",
      "19": "f → ves: *shelves* написано правильно.",
      "27": "На конце *s* пишем *-es*: buses."
     },
     "why": "shelf → shel*ves*, box → box*es*, bus → bus*es*. toy → toy*s* — перед y стоит o.",
     "retry": {
      "task": "Нажми на все слова, которые написаны *с ошибкой*.",
      "text": "Larry and his friend are in the kitchen. The two boies are hungry. There are potatoes and tomatos on the table. The knifes are in the box.",
      "ok": [
       10,
       17,
       22
      ],
      "notes": {
       "10": "Перед y стоит *o* → просто -s: boys.",
       "15": "o → es: *potatoes* написано правильно.",
       "17": "На конце *o* пишем *-es*: tomatoes.",
       "22": "На конце *fe* пишем *-ves*: knives."
      },
      "why": "boy → boy*s* (перед y стоит o), tomato → tomato*es*, knife → kni*ves*."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Смотри на *конец* слова: s, ss, x, o → *-es*; согласная + y → *-ies*; f, fe → *-ves*. А если перед y стоит a, e, o, u — просто *-s*.",
   "items": [
    {
     "q": "Правильно ли написано, когда предметов много?",
     "rows": [
      {
       "s": "a glass — two glasses",
       "ok": true,
       "why": "*glass* кончается на *ss* → glasses. Всё верно.",
       "brief": "ss → *-es*."
      },
      {
       "s": "a wolf — two wolfs",
       "ok": false,
       "why": "На конце *f* пишем *-ves*: wolves.",
       "brief": "f → *-ves*: wolves."
      },
      {
       "s": "a key — two keys",
       "ok": true,
       "why": "Перед y стоит *e* → просто -s: keys. Всё верно.",
       "brief": "e + y → *-s*."
      },
      {
       "s": "a party — two partys",
       "ok": false,
       "why": "Перед y согласная t → *-ies*: parties.",
       "brief": "Согласная + y → *-ies*."
      },
      {
       "s": "a potato — two potatoes",
       "ok": true,
       "why": "*potato* кончается на *o* → potatoes. Всё верно.",
       "brief": "o → *-es*."
      },
      {
       "s": "a fox — two foxs",
       "ok": false,
       "why": "На конце *x* пишем *-es*: foxes.",
       "brief": "x → *-es*: foxes."
      }
     ],
     "why": "s, ss, x, o → *-es*; согласная + y → *-ies*; a, e, o, u + y → *-s*; f, fe → *-ves*.",
     "retry": {
      "q": "Правильно ли написано, когда предметов много?",
      "rows": [
       {
        "s": "a bus — two buses",
        "ok": true,
        "why": "*bus* кончается на *s* → buses. Всё верно.",
        "brief": "s → *-es*."
       },
       {
        "s": "a leaf — two leafs",
        "ok": false,
        "why": "На конце *f* пишем *-ves*: leaves.",
        "brief": "f → *-ves*: leaves."
       },
       {
        "s": "a monkey — two monkeys",
        "ok": true,
        "why": "Перед y стоит *e* → просто -s: monkeys. Всё верно.",
        "brief": "e + y → *-s*."
       },
       {
        "s": "a cherry — two cherrys",
        "ok": false,
        "why": "Перед y согласная r → *-ies*: cherries.",
        "brief": "Согласная + y → *-ies*."
       },
       {
        "s": "a tomato — two tomatoes",
        "ok": true,
        "why": "*tomato* кончается на *o* → tomatoes. Всё верно.",
        "brief": "o → *-es*."
       },
       {
        "s": "a box — two boxies",
        "ok": false,
        "why": "*-ies* — для слов на y. *box* кончается на x → boxes.",
        "brief": "x → *-es*: boxes."
       }
      ],
      "why": "s, ss, x, o → *-es*; согласная + y → *-ies*; a, e, o, u + y → *-s*; f, fe → *-ves*."
     }
    }
   ]
  }
 ]
};
