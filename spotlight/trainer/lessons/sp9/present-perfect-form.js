/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-present-perfect-form",
 "grade": 9,
 "group": "10+",
 "module": "Module 1 · Celebrations",
 "topic": "Present Perfect",
 "title": "Present Perfect: have / has + третья форма",
 "memo": {
  "rule": "Present Perfect = *have / has* + *третья форма глагола* (V3). У правильных глаголов V3 — это глагол + {o:-ed}. У неправильных — *третья колонка* таблицы.",
  "table": {
   "title": "have или has?",
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "*I / you / we / they*",
     "We {b:have} decorat{o:ed} the hall.\n= We{b:'ve} decorated…\nМы украсили зал."
    ],
    [
     "*he / she / it*\nодин человек",
     "Mum {b:has} {o:made} a cake.\n= Mum{b:'s} made…\nМама испекла торт."
    ]
   ]
  },
  "tables": [
   {
    "title": "Правильные глаголы: V3 = + ed",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "обычно {o:+ed}",
      "post → post{o:ed}, play → play{o:ed}\nотправить, играть"
     ],
     [
      "на -e → {o:+d}",
      "invite → invite{o:d}\ndecorate → decorate{o:d}\nпригласить, украсить"
     ],
     [
      "согласная + y → {o:ied}",
      "tidy → tid{o:ied}, carry → carr{o:ied}\nубрать, нести"
     ],
     [
      "короткий глагол, в конце гласная + согласная → *удвоить*",
      "plan → plan{o:ned}, wrap → wrap{o:ped}\nпланировать, заворачивать"
     ]
    ]
   },
   {
    "title": "Неправильные глаголы: третья колонка",
    "head": [
     "V1",
     "V2",
     "V3"
    ],
    "rows": [
     [
      "make\nделать",
      "made",
      "{o:made}"
     ],
     [
      "buy\nпокупать",
      "bought",
      "{o:bought}"
     ],
     [
      "give\nдарить, давать",
      "gave",
      "{o:given}"
     ],
     [
      "write\nписать",
      "wrote",
      "{o:written}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She have sent the invitations.",
    "good": "She has sent the invitations.",
    "why": "he / she / it — *has*."
   },
   {
    "bad": "We have wraped the presents.",
    "good": "We have wrapped the presents.",
    "why": "wrap — короткий глагол: p удваивается."
   },
   {
    "bad": "Dad has gave me a present.",
    "good": "Dad has given me a present.",
    "why": "После has — *третья* форма: give → gave → *given*."
   }
  ],
  "remember": "*has* — с he / she / it и с одним человеком: Mum has, my friend has. Все остальные — *have*. После have / has — всегда {o:V3}, а не вторая форма.",
  "note": "Сокращения: I've, you've, we've, they've; he's, she's, it's (здесь 's = has). Бывает, что V2 и V3 одинаковые (made — made, bought — bought), а бывает, что разные (gave — given).",
  "examples": [
   {
    "en": "We've decorated the hall with balloons.",
    "ru": "Мы украсили зал воздушными шарами."
   },
   {
    "en": "Mum has made a huge birthday cake.",
    "ru": "Мама испекла огромный праздничный торт."
   },
   {
    "en": "I've written all the invitations.",
    "ru": "Я написал все приглашения."
   },
   {
    "en": "The guests have brought lots of presents.",
    "ru": "Гости принесли много подарков."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Как пишется V3?",
   "say": "Разложи глаголы по тому, как образуется их третья форма.",
   "hint": "Обычно +ed; на -e → +d; согласная + y → ied; короткий глагол с гласной + согласной в конце → удвой последнюю букву.",
   "items": [
    {
     "cols": [
      "*+ed*",
      "*+d*",
      "*y → ied*",
      "*удвоить*"
     ],
     "cards": [
      {
       "t": "post",
       "c": 0,
       "why": "Обычный глагол → *posted*."
      },
      {
       "t": "play",
       "c": 0,
       "why": "Перед y гласная a → просто +ed: *played*."
      },
      {
       "t": "invite",
       "c": 1,
       "why": "Кончается на -e → +d: *invited*."
      },
      {
       "t": "celebrate",
       "c": 1,
       "why": "Кончается на -e → +d: *celebrated*."
      },
      {
       "t": "tidy",
       "c": 2,
       "why": "Согласная d + y → ied: *tidied*."
      },
      {
       "t": "carry",
       "c": 2,
       "why": "Согласная r + y → ied: *carried*."
      },
      {
       "t": "plan",
       "c": 3,
       "why": "Короткий, в конце гласная + согласная → *planned*."
      },
      {
       "t": "wrap",
       "c": 3,
       "why": "Короткий, в конце гласная + согласная → *wrapped*."
      }
     ],
     "why": "post, play → +ed; invite, celebrate → +d; tidy, carry → ied; plan, wrap → удвоение.",
     "retry": {
      "cols": [
       "*+ed*",
       "*+d*",
       "*y → ied*",
       "*удвоить*"
      ],
      "cards": [
       {
        "t": "paint",
        "c": 0,
        "why": "Обычный глагол → *painted*."
       },
       {
        "t": "stay",
        "c": 0,
        "why": "Перед y гласная a → просто +ed: *stayed*."
       },
       {
        "t": "decorate",
        "c": 1,
        "why": "Кончается на -e → +d: *decorated*."
       },
       {
        "t": "prepare",
        "c": 1,
        "why": "Кончается на -e → +d: *prepared*."
       },
       {
        "t": "hurry",
        "c": 2,
        "why": "Согласная r + y → ied: *hurried*."
       },
       {
        "t": "try",
        "c": 2,
        "why": "Согласная r + y → ied: *tried*."
       },
       {
        "t": "drop",
        "c": 3,
        "why": "Короткий, в конце гласная + согласная → *dropped*."
       },
       {
        "t": "clap",
        "c": 3,
        "why": "Короткий, в конце гласная + согласная → *clapped*."
       }
      ],
      "why": "paint, stay → +ed; decorate, prepare → +d; hurry, try → ied; drop, clap → удвоение."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши have / has и V3",
   "say": "Поставь глагол из скобок в Present Perfect. Сокращения (we've, she's) тоже засчитаем.",
   "hint": "he / she / it, один человек → *has*; I / you / we / they → *have*. Дальше — третья форма: +ed или третья колонка таблицы.",
   "items": [
    {
     "q": "Grandma ___ (bake) three apple pies for the family dinner.",
     "answers": [
      "has baked",
      "'s baked"
     ],
     "why": "Grandma — она (she) → *has*; bake кончается на -e → *baked*.",
     "wrong": [
      {
       "a": [
        "have baked"
       ],
       "why": "Grandma — она (she) → *has*, не have."
      },
      {
       "a": [
        "has baken",
        "has bakeed",
        "has bakd"
       ],
       "why": "bake — правильный глагол на -e: просто +d → *baked*."
      }
     ],
     "other": "Нужно: has + третья форма bake.",
     "retry": {
      "q": "Dad ___ (decorate) the garden with lanterns.",
      "answers": [
       "has decorated",
       "'s decorated"
      ],
      "why": "Dad — он (he) → *has*; decorate кончается на -e → *decorated*.",
      "wrong": [
       {
        "a": [
         "have decorated"
        ],
        "why": "Dad — он (he) → *has*, не have."
       },
       {
        "a": [
         "has decorateed",
         "has decoratted"
        ],
        "why": "decorate кончается на -e → просто +d: *decorated*."
       }
      ],
      "other": "Нужно: has + третья форма decorate."
     }
    },
    {
     "q": "We ___ (send) all the wedding invitations.",
     "answers": [
      "have sent",
      "'ve sent"
     ],
     "why": "We → *have*; send — неправильный: send → sent → *sent*.",
     "wrong": [
      {
       "a": [
        "has sent"
       ],
       "why": "С we — *have*, не has."
      },
      {
       "a": [
        "have sended",
        "have send"
       ],
       "why": "send — неправильный глагол: send → sent → *sent*."
      }
     ],
     "other": "Нужно: have + третья форма send.",
     "retry": {
      "q": "My friends ___ (buy) a present for Kate.",
      "answers": [
       "have bought",
       "'ve bought"
      ],
      "why": "My friends — они (they) → *have*; buy → bought → *bought*.",
      "wrong": [
       {
        "a": [
         "has bought"
        ],
        "why": "friends — они (they) → *have*."
       },
       {
        "a": [
         "have buyed",
         "have buy"
        ],
        "why": "buy — неправильный глагол: buy → bought → *bought*."
       },
       {
        "a": [
         "have brought"
        ],
        "why": "*brought* — это от bring (принести). Купить: buy → bought → *bought*."
       }
      ],
      "other": "Нужно: have + третья форма buy."
     }
    },
    {
     "q": "Jack ___ (write) a funny poem for his grandad's birthday.",
     "answers": [
      "has written",
      "'s written"
     ],
     "why": "Jack — он (he) → *has*; write → wrote → *written*.",
     "wrong": [
      {
       "a": [
        "has wrote"
       ],
       "why": "*wrote* — вторая форма. После has нужна третья: *written*."
      },
      {
       "a": [
        "has writen",
        "has writed"
       ],
       "why": "write → wrote → *written* (две t)."
      },
      {
       "a": [
        "have written"
       ],
       "why": "Jack — он (he) → *has*."
      }
     ],
     "other": "Нужно: has + третья форма write.",
     "retry": {
      "q": "Olivia ___ (choose) a costume for the carnival.",
      "answers": [
       "has chosen",
       "'s chosen"
      ],
      "why": "Olivia — она (she) → *has*; choose → chose → *chosen*.",
      "wrong": [
       {
        "a": [
         "has chose"
        ],
        "why": "*chose* — вторая форма. После has нужна третья: *chosen*."
       },
       {
        "a": [
         "has choosed"
        ],
        "why": "choose — неправильный глагол: choose → chose → *chosen*."
       },
       {
        "a": [
         "have chosen"
        ],
        "why": "Olivia — она (she) → *has*."
       }
      ],
      "other": "Нужно: has + третья форма choose."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Неправильные глаголы: V1 и V3",
   "say": "Соедини глагол с его третьей формой.",
   "hint": "Третья форма неправильного глагола — третья колонка таблицы: give — gave — given.",
   "items": [
    {
     "pairs": [
      {
       "l": "make",
       "r": "made",
       "why": "make — made — *made*."
      },
      {
       "l": "give",
       "r": "given",
       "why": "give — gave — *given*."
      },
      {
       "l": "bring",
       "r": "brought",
       "why": "bring — brought — *brought*."
      },
      {
       "l": "wear",
       "r": "worn",
       "why": "wear — wore — *worn*."
      },
      {
       "l": "hang",
       "r": "hung",
       "why": "hang — hung — *hung* (вешать украшения)."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "buy",
        "r": "bought",
        "why": "buy — bought — *bought*."
       },
       {
        "l": "write",
        "r": "written",
        "why": "write — wrote — *written*."
       },
       {
        "l": "send",
        "r": "sent",
        "why": "send — sent — *sent*."
       },
       {
        "l": "eat",
        "r": "eaten",
        "why": "eat — ate — *eaten*."
       },
       {
        "l": "choose",
        "r": "chosen",
        "why": "choose — chose — *chosen*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Всё готово к празднику?",
   "hint": "I / we / they → *have*, he / she / it → *has*. После have / has — третья форма: decorated, made, brought.",
   "items": [
    {
     "names": [
      "Lily",
      "Sam"
     ],
     "scene": "Лили и Сэм готовят школьный новогодний вечер.",
     "lines": [
      {
       "who": 1,
       "t": "Is the hall ready for the New Year party?"
      },
      {
       "who": 0,
       "t": "Almost! We ___ the tree.",
       "opts": [
        {
         "t": "have decorated",
         "ok": true,
         "why": "We → *have*; decorate на -e → *decorated*."
        },
        {
         "t": "has decorated",
         "why": "С we — *have*, не has."
        },
        {
         "t": "have decorate",
         "why": "После have — третья форма: *decorated*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great! And what about the food?"
      },
      {
       "who": 0,
       "t": "Mrs Brown ___ lots of sandwiches.",
       "opts": [
        {
         "t": "has made",
         "ok": true,
         "why": "Mrs Brown — она (she) → *has*; make → made → *made*."
        },
        {
         "t": "has maked",
         "why": "make — неправильный глагол: make → made → *made*."
        },
        {
         "t": "have made",
         "why": "Mrs Brown — один человек (she) → *has*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And music?"
      },
      {
       "who": 0,
       "t": "Tom ___ his guitar from home. Everything's ready!",
       "opts": [
        {
         "t": "has brought",
         "ok": true,
         "why": "Том принёс гитару: bring → brought → *brought*."
        },
        {
         "t": "has bought",
         "why": "*bought* — от buy («купил»). Том принёс гитару из дома: bring → *brought*."
        },
        {
         "t": "has bringed",
         "why": "bring — неправильный глагол: bring → brought → *brought*."
        }
       ]
      }
     ],
     "why": "We have decorated, Mrs Brown has made, Tom has brought: has — he / she / it, have — остальные; дальше — третья форма.",
     "retry": {
      "names": [
       "Kate",
       "Alex"
      ],
      "scene": "Кейт и Алекс готовят сюрприз на день рождения мамы.",
      "lines": [
       {
        "who": 0,
        "t": "Mum's coming home at six. Are we ready?"
       },
       {
        "who": 1,
        "t": "Yes! I ___ the balloons.",
        "opts": [
         {
          "t": "have blown up",
          "ok": true,
          "why": "I → *have*; blow → blew → *blown*."
         },
         {
          "t": "have blew up",
          "why": "*blew* — вторая форма. После have нужна третья: *blown*."
         },
         {
          "t": "has blown up",
          "why": "С I — *have*, не has."
         }
        ]
       },
       {
        "who": 0,
        "t": "And Dad ___ a cake from her favourite café.",
        "opts": [
         {
          "t": "has ordered",
          "ok": true,
          "why": "Dad — он (he) → *has*; order → *ordered*."
         },
         {
          "t": "have ordered",
          "why": "Dad — он (he) → *has*."
         },
         {
          "t": "has order",
          "why": "После has — третья форма: *ordered*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Brilliant. What about Gran?"
       },
       {
        "who": 0,
        "t": "She ___ a lovely card.",
        "opts": [
         {
          "t": "has sent",
          "ok": true,
          "why": "She → *has*; send → sent → *sent*."
         },
         {
          "t": "has sended",
          "why": "send — неправильный глагол: send → sent → *sent*."
         },
         {
          "t": "has send",
          "why": "После has — третья форма: *sent*."
         }
        ]
       }
      ],
      "why": "I have blown up, Dad has ordered, she has sent: has — he / she / it, have — остальные; дальше — третья форма."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди третью форму",
   "hint": "Третья форма стоит сразу после have / has. У правильных глаголов она на -ed, у неправильных — из третьей колонки.",
   "items": [
    {
     "task": "Нажми на все глаголы в третьей форме (V3).",
     "text": "Everything is ready for Gran's birthday. Dad has bought flowers and I have wrapped her present. My cousins have written a funny poem. We have hung balloons all over the house!",
     "ok": [
      8,
      13,
      19,
      25
     ],
     "notes": {
      "2": "*ready* — «готов», это не глагол.",
      "7": "*has* — помощник. Третья форма стоит сразу после него.",
      "26": "*balloons* — «воздушные шары», это не глагол."
     },
     "why": "После have / has: bought (buy), wrapped (wrap), written (write), hung (hang).",
     "retry": {
      "task": "Нажми на все глаголы в третьей форме (V3).",
      "text": "The street looks amazing for the festival. The neighbours have put lanterns in every window. Max has painted a big sign, and his sisters have tidied the garden.",
      "ok": [
       10,
       17,
       25
      ],
      "notes": {
       "2": "*looks* — «выглядит», это Present Simple, а не третья форма.",
       "9": "*have* — помощник. Третья форма стоит сразу после него.",
       "3": "*amazing* — «потрясающая», это не глагол."
      },
      "why": "После have / has: put (put — put — put), painted (paint), tidied (tidy)."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "has — he / she / it и один человек; have — остальные. V3: +ed (с правилами написания) или третья колонка.",
   "items": [
    {
     "q": "Our neighbours ___ us to their wedding!",
     "opts": [
      {
       "t": "have invited",
       "ok": true,
       "why": "neighbours — они (they) → *have*; invite на -e → *invited*."
      },
      {
       "t": "have invitted",
       "why": "invite кончается на -e → просто +d: *invited*."
      },
      {
       "t": "has invited",
       "why": "neighbours — они (they) → *have*, не has."
      }
     ],
     "retry": {
      "q": "My cousin ___ a big party for her sixteenth birthday.",
      "opts": [
       {
        "t": "has planned",
        "ok": true,
        "why": "cousin — она (she) → *has*; plan — короткий глагол → *planned*."
       },
       {
        "t": "has planed",
        "why": "plan — короткий глагол, гласная + согласная в конце: n удваивается → *planned*."
       },
       {
        "t": "have planned",
        "why": "cousin — один человек (she) → *has*."
       }
      ]
     }
    },
    {
     "q": "Grandad ___ me a lovely watch for my birthday.",
     "opts": [
      {
       "t": "has given",
       "ok": true,
       "why": "После has — третья форма: give → gave → *given*."
      },
      {
       "t": "has gave",
       "why": "*gave* — вторая форма. После has нужна третья: *given*."
      },
      {
       "t": "has gived",
       "why": "give — неправильный глагол: give → gave → *given*."
      }
     ],
     "retry": {
      "q": "The children ___ all the birthday cake!",
      "opts": [
       {
        "t": "have eaten",
        "ok": true,
        "why": "После have — третья форма: eat → ate → *eaten*."
       },
       {
        "t": "have ate",
        "why": "*ate* — вторая форма. После have нужна третья: *eaten*."
       },
       {
        "t": "have eated",
        "why": "eat — неправильный глагол: eat → ate → *eaten*."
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
   "hint": "Проверь have / has (he / she / it — has) и третью форму: не путай её со второй.",
   "items": [
    {
     "s": "Lucy has choosed a costume for the carnival.",
     "bad": 2,
     "fix": [
      "chosen"
     ],
     "why": "choose — неправильный глагол: choose → chose → *chosen*.",
     "wrong": [
      {
       "a": [
        "chose"
       ],
       "why": "*chose* — вторая форма. После has нужна третья: *chosen*."
      },
      {
       "a": [
        "choosen"
       ],
       "why": "Пишется с одной o: *chosen*."
      }
     ],
     "pick": {
      "1": "*has* — верно: Lucy — она (she)."
     },
     "retry": {
      "s": "Tom has writed all the party invitations.",
      "bad": 2,
      "fix": [
       "written"
      ],
      "why": "write — неправильный глагол: write → wrote → *written*.",
      "wrong": [
       {
        "a": [
         "wrote"
        ],
        "why": "*wrote* — вторая форма. После has нужна третья: *written*."
       },
       {
        "a": [
         "writen"
        ],
        "why": "В written две t: *written*."
       }
      ],
      "pick": {
       "1": "*has* — верно: Tom — он (he)."
      }
     }
    },
    {
     "s": "We has decorated the hall with paper lanterns.",
     "bad": 1,
     "fix": [
      "have"
     ],
     "why": "С we — *have*: We *have* decorated the hall.",
     "wrong": [
      {
       "a": [
        "had"
       ],
       "why": "*had* — это уже прошедшее время. В Present Perfect с we — *have*."
      }
     ],
     "pick": {
      "2": "*decorated* — верно: decorate на -e → +d."
     },
     "retry": {
      "s": "My parents has prepared a special dinner.",
      "bad": 2,
      "fix": [
       "have"
      ],
      "why": "parents — они (they) → *have*: My parents *have* prepared…",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "*had* — это уже прошедшее время. В Present Perfect с they — *have*."
       }
      ],
      "pick": {
       "3": "*prepared* — верно: prepare на -e → +d."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Сравни вторую и третью колонки таблицы неправильных глаголов.",
   "items": [
    {
     "q": "У четырёх глаголов вторая и третья формы одинаковые. У какого — разные?",
     "cards": [
      {
       "t": "write",
       "ok": true,
       "why": "Лишнее: write — wrote — *written*, формы разные."
      },
      {
       "t": "make",
       "why": "Подходит: make — made — made."
      },
      {
       "t": "buy",
       "why": "Подходит: buy — bought — bought."
      },
      {
       "t": "send",
       "why": "Подходит: send — sent — sent."
      },
      {
       "t": "bring",
       "why": "Подходит: bring — brought — brought."
      }
     ],
     "why": "made, bought, sent, brought — V2 = V3. А write — wrote — written.",
     "retry": {
      "q": "У четырёх глаголов третья форма кончается на -en. У какого — нет?",
      "cards": [
       {
        "t": "hang",
        "ok": true,
        "why": "Лишнее: hang — hung — *hung*, без -en."
       },
       {
        "t": "give",
        "why": "Подходит: give — gave — given."
       },
       {
        "t": "eat",
        "why": "Подходит: eat — ate — eaten."
       },
       {
        "t": "choose",
        "why": "Подходит: choose — chose — chosen."
       },
       {
        "t": "write",
        "why": "Подходит: write — wrote — written."
       }
      ],
      "why": "given, eaten, chosen, written — на -en. А hang — hung — hung."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Составь предложение",
   "say": "Составь предложение в Present Perfect из данных слов. Сокращения (I've, she's) тоже засчитаем.",
   "hint": "Кто + have / has + третья форма + остальное.",
   "items": [
    {
     "src": "I / buy / a present for Dad",
     "task": "Present Perfect: I … a present for Dad.",
     "answers": [
      "I have bought a present for Dad.",
      "I've bought a present for Dad."
     ],
     "why": "I → *have*; buy → bought → *bought*.",
     "wrong": [
      {
       "a": [
        "I has bought a present for Dad."
       ],
       "why": "С I — *have*, не has."
      },
      {
       "a": [
        "I have buyed a present for Dad.",
        "I have buy a present for Dad."
       ],
       "why": "buy — неправильный: buy → bought → *bought*."
      },
      {
       "a": [
        "I have brought a present for Dad."
       ],
       "why": "*brought* — от bring (принести). Купить: buy → *bought*."
      }
     ],
     "other": "Нужно: I have bought a present for Dad.",
     "retry": {
      "src": "We / put up / the decorations",
      "task": "Present Perfect: We … the decorations.",
      "answers": [
       "We have put up the decorations.",
       "We've put up the decorations."
      ],
      "why": "We → *have*; put → put → *put*.",
      "wrong": [
       {
        "a": [
         "We has put up the decorations."
        ],
        "why": "С we — *have*, не has."
       },
       {
        "a": [
         "We have putted up the decorations."
        ],
        "why": "put — неправильный глагол, все три формы одинаковые: put → put → *put*."
       }
      ],
      "other": "Нужно: We have put up the decorations."
     }
    },
    {
     "src": "My sister / plan / a surprise party",
     "task": "Present Perfect: My sister … a surprise party.",
     "answers": [
      "My sister has planned a surprise party.",
      "My sister's planned a surprise party."
     ],
     "why": "My sister — она (she) → *has*; plan → *planned*.",
     "wrong": [
      {
       "a": [
        "My sister has planed a surprise party."
       ],
       "why": "plan — короткий глагол: n удваивается → *planned*."
      },
      {
       "a": [
        "My sister have planned a surprise party."
       ],
       "why": "sister — она (she) → *has*."
      }
     ],
     "other": "Нужно: My sister has planned a surprise party.",
     "retry": {
      "src": "Dad / carry / the chairs into the garden",
      "task": "Present Perfect: Dad … the chairs into the garden.",
      "answers": [
       "Dad has carried the chairs into the garden.",
       "Dad's carried the chairs into the garden."
      ],
      "why": "Dad — он (he) → *has*; carry → *carried*.",
      "wrong": [
       {
        "a": [
         "Dad has carryed the chairs into the garden."
        ],
        "why": "Согласная r + y → ied: *carried*."
       },
       {
        "a": [
         "Dad have carried the chairs into the garden."
        ],
        "why": "Dad — он (he) → *has*."
       }
      ],
      "other": "Нужно: Dad has carried the chairs into the garden."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "has — he / she / it, have — остальные. После have / has — третья форма, а не вторая.",
   "items": [
    {
     "q": "Правильно ли написано предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "The guests have arrived.",
       "ok": true,
       "why": "guests — они → have; arrive на -e → *arrived*. Всё верно.",
       "brief": "have arrived — верно."
      },
      {
       "s": "Gran has knitted a scarf for me.",
       "ok": true,
       "why": "Gran — она → has; knit — короткий → *knitted*. Всё верно.",
       "brief": "knit → knitted."
      },
      {
       "s": "They have wore their costumes.",
       "ok": false,
       "why": "*wore* — вторая форма. Нужна третья: They have *worn* their costumes.",
       "brief": "Нужно worn."
      },
      {
       "s": "Mum's lit the candles on the cake.",
       "ok": true,
       "why": "Mum's = Mum has; light → lit → *lit*. Всё верно.",
       "brief": "Mum's = Mum has."
      },
      {
       "s": "I has sent the cards.",
       "ok": false,
       "why": "С I — *have*: I *have* sent the cards.",
       "brief": "С I — have."
      },
      {
       "s": "Sara has wraped the presents.",
       "ok": false,
       "why": "wrap — короткий глагол: p удваивается → *wrapped*.",
       "brief": "Нужно wrapped."
      }
     ],
     "why": "have / has + третья форма: has — he / she / it, have — остальные. Правильные — +ed по правилам, неправильные — третья колонка.",
     "retry": {
      "q": "Правильно ли написано предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "We've tidied the living room.",
        "ok": true,
        "why": "We've = We have; tidy → *tidied*. Всё верно.",
        "brief": "tidy → tidied."
       },
       {
        "s": "He has forgot the tickets.",
        "ok": false,
        "why": "*forgot* — вторая форма. Нужна третья: He has *forgotten* the tickets.",
        "brief": "Нужно forgotten."
       },
       {
        "s": "The kids have hung up their stockings.",
        "ok": true,
        "why": "kids — они → have; hang → hung → *hung*. Всё верно.",
        "brief": "hang → hung."
       },
       {
        "s": "Sara have baked cupcakes.",
        "ok": false,
        "why": "Sara — она (she) → *has*: Sara *has* baked cupcakes.",
        "brief": "Sara — has."
       },
       {
        "s": "My brother's brought his guitar.",
        "ok": true,
        "why": "brother's = brother has; bring → brought → *brought*. Всё верно.",
        "brief": "brother's = brother has."
       },
       {
        "s": "They have plaied party games.",
        "ok": false,
        "why": "Перед y гласная a → просто +ed: They have *played*.",
        "brief": "Нужно played."
       }
      ],
      "why": "have / has + третья форма: has — he / she / it, have — остальные. Правильные — +ed по правилам, неправильные — третья колонка."
     }
    }
   ]
  }
 ]
};
