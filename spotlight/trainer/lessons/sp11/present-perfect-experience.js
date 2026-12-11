/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-present-perfect-experience",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Present Perfect",
 "title": "Present Perfect: опыт, for / since, маркеры",
 "video": "10+/10+/Tense overview (Present Simple, Past Simple, Present Perfect)/video1078674295.mp4",
 "memo": {
  "rule": "Present Perfect связывает прошлое с *сейчас*: опыт за всю жизнь, перемены и то, что длится до сих пор.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "*Опыт*\n{p:ever} / {p:never}",
     "Have you {p:ever} met a famous person?\nТы когда-нибудь встречал знаменитость?\nI've {p:never} been to Spain.\nЯ никогда не был в Испании."
    ],
    [
     "*Перемены*",
     "You've changed a lot!\nТы так изменился!"
    ],
    [
     "*До сих пор*\nknow, be, have, own\n+ {b:for} / {o:since}",
     "I've known Tom {b:for} ten years.\nЯ знаю Тома десять лет.\nWe've had our dog {o:since} 2020.\nУ нас собака с 2020 года."
    ]
   ]
  },
  "tables": [
   {
    "title": "for или since?",
    "head": [
     "",
     "Что после",
     "Пример"
    ],
    "rows": [
     [
      "{b:for}",
      "*сколько* времени",
      "for two years, for ages\nдва года, целую вечность"
     ],
     [
      "{o:since}",
      "*с какого* момента",
      "since 2019, since Monday, since I was five\nс 2019 года, с понедельника, с пяти лет"
     ]
    ]
   },
   {
    "title": "Слова-маркеры",
    "head": [
     "Слово",
     "Где стоит",
     "Пример"
    ],
    "rows": [
     [
      "{p:just}\nтолько что",
      "перед V3",
      "She's {p:just} left.\nОна только что ушла."
     ],
     [
      "{p:already}\nуже",
      "перед V3",
      "I've {p:already} told him.\nЯ уже сказал ему."
     ],
     [
      "{p:yet}\nуже? / ещё не",
      "в конце, в вопросе и с not",
      "Have you called Gran {p:yet}?\nТы уже позвонил бабушке?\nI haven't called her {p:yet}.\nЯ ещё не позвонил ей."
     ],
     [
      "{p:ever}\nкогда-нибудь",
      "перед V3, в вопросе",
      "Have you {p:ever} been to Paris?\nТы когда-нибудь был в Париже?"
     ],
     [
      "{p:never}\nникогда",
      "перед V3, вместо not",
      "I've {p:never} been to Paris.\nЯ никогда не был в Париже."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I know her for five years.",
    "good": "I've known her for five years.",
    "why": "Знаю до сих пор, с прошлого — Present Perfect: *have known*."
   },
   {
    "bad": "We've lived here since three years.",
    "good": "We've lived here for three years.",
    "why": "Три года — срок: *for*."
   },
   {
    "bad": "I haven't finished yet my project.",
    "good": "I haven't finished my project yet.",
    "why": "*yet* — в конце предложения."
   }
  ],
  "remember": "{b:for} + сколько, {o:since} + с какого момента. {p:yet} — в конце; {p:just, already, ever, never} — перед V3.",
  "note": "know, be, have (иметь), own не ставят в форму с -ing: I've known him for years (не I've been knowing).",
  "examples": [
   {
    "en": "Have you ever been to a family reunion?",
    "ru": "Ты когда-нибудь бывал на большой встрече родственников?"
   },
   {
    "en": "I've never met my great-uncle.",
    "ru": "Я никогда не встречался со своим двоюродным дедушкой."
   },
   {
    "en": "My parents have known each other since school.",
    "ru": "Мои родители знают друг друга со школы."
   },
   {
    "en": "We've already bought a present for Grandma, but we haven't wrapped it yet.",
    "ru": "Мы уже купили подарок бабушке, но ещё не завернули его."
   },
   {
    "en": "You've changed a lot since last summer!",
    "ru": "Ты так изменилась с прошлого лета!"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что значит?",
   "say": "Соедини слово с переводом.",
   "hint": "Вспомни таблицу «Слова-маркеры» и «for или since?».",
   "items": [
    {
     "pairs": [
      {
       "l": "ever",
       "r": "когда-нибудь",
       "why": "*ever* — когда-нибудь (в вопросе)."
      },
      {
       "l": "never",
       "r": "никогда",
       "why": "*never* — никогда."
      },
      {
       "l": "already",
       "r": "уже",
       "why": "*already* — уже."
      },
      {
       "l": "just",
       "r": "только что",
       "why": "*just* — только что."
      },
      {
       "l": "not … yet",
       "r": "ещё не",
       "why": "*not … yet* — ещё не."
      },
      {
       "l": "since Monday",
       "r": "с понедельника",
       "why": "*since* — с какого момента."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "for two years",
        "r": "два года",
        "why": "*for* + срок: сколько времени."
       },
       {
        "l": "since 2018",
        "r": "с 2018 года",
        "why": "*since* + момент: с какого времени."
       },
       {
        "l": "for ages",
        "r": "целую вечность",
        "why": "*for* + срок."
       },
       {
        "l": "since I was ten",
        "r": "с десяти лет",
        "why": "*since* + момент в прошлом."
       },
       {
        "l": "for a week",
        "r": "неделю",
        "why": "*for* + срок."
       },
       {
        "l": "since Christmas",
        "r": "с Рождества",
        "why": "*since* + момент."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши пропущенное",
   "say": "Впиши for или since — или глагол в Present Perfect.",
   "hint": "for + сколько времени, since + с какого момента. «Знаю, есть, имею до сих пор» — have / has + V3.",
   "items": [
    {
     "q": "My parents have been married ___ twenty years.",
     "answers": [
      "for"
     ],
     "why": "Двадцать лет — срок, сколько времени: *for*.",
     "wrong": [
      {
       "a": [
        "since"
       ],
       "why": "*since* — с какого момента (since 2005). Двадцать лет — срок: *for*."
      },
      {
       "a": [
        "during"
       ],
       "why": "Здесь нужно *for*: женаты двадцать лет до сих пор."
      }
     ],
     "other": "Нужно for.",
     "retry": {
      "q": "Grandma has lived in this village ___ 1975.",
      "answers": [
       "since"
      ],
      "why": "1975 — момент, с какого времени: *since*.",
      "wrong": [
       {
        "a": [
         "for"
        ],
        "why": "*for* — сколько времени (for fifty years). 1975 — момент: *since*."
       },
       {
        "a": [
         "from"
        ],
        "why": "С Present Perfect «с такого-то года» — *since*."
       }
      ],
      "other": "Нужно since."
     }
    },
    {
     "q": "I ___ (know) Emma since we were in primary school.",
     "answers": [
      "have known",
      "'ve known"
     ],
     "why": "Знаю с начальной школы и до сих пор — *have known* (know – knew – known).",
     "wrong": [
      {
       "a": [
        "know"
       ],
       "why": "Знаю с прошлого до сих пор — нужен Present Perfect: *have known*."
      },
      {
       "a": [
        "knew"
       ],
       "why": "*knew* — «знал раньше». А я знаю её до сих пор: *have known*."
      },
      {
       "a": [
        "have knew"
       ],
       "why": "После have — третья форма: *known*."
      },
      {
       "a": [
        "have been knowing"
       ],
       "why": "know не ставят в форму с -ing: *have known*."
      },
      {
       "a": [
        "has known"
       ],
       "why": "С I — *have*."
      }
     ],
     "other": "Нужно have + known.",
     "retry": {
      "q": "My uncle ___ (have) his old car for ten years.",
      "answers": [
       "has had",
       "'s had"
      ],
      "why": "Машина у него десять лет и до сих пор — *has had* (have – had – had).",
      "wrong": [
       {
        "a": [
         "has"
        ],
        "why": "Машина у него уже десять лет — нужен Present Perfect: *has had*."
       },
       {
        "a": [
         "have had"
        ],
        "why": "my uncle — he: *has*."
       },
       {
        "a": [
         "is having"
        ],
        "why": "have в значении «иметь» не ставят в форму с -ing: *has had*."
       },
       {
        "a": [
         "had"
        ],
        "why": "*had* — «была раньше». А машина у него до сих пор: *has had*."
       }
      ],
      "other": "Нужно has + had."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Подарок для бабушки",
   "say": "Выбери слово, которое подходит в пропуск.",
   "hint": "yet — в конце вопроса и с not; already — «уже» в утверждении, перед V3; ever — «когда-нибудь» в вопросе; just — «только что».",
   "items": [
    {
     "names": [
      "Alice",
      "Sam"
     ],
     "scene": "Элис и Сэм готовятся к бабушкиному дню рождения.",
     "lines": [
      {
       "who": 0,
       "t": "Have you bought a present for Grandma ___?",
       "opts": [
        {
         "t": "yet",
         "ok": true,
         "why": "В конце вопроса «уже?» — *yet*."
        },
        {
         "t": "ever",
         "why": "*ever* — «когда-нибудь» и стоит перед V3. Здесь «ты уже купил?» — *yet* в конце."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I've ___ bought her a scarf.",
       "opts": [
        {
         "t": "already",
         "ok": true,
         "why": "«Уже» в утверждении, перед V3 — *already*."
        },
        {
         "t": "yet",
         "why": "*yet* не ставят перед V3 в утверждении. «Уже» — *already*."
        },
        {
         "t": "ever",
         "why": "*ever* — «когда-нибудь», в утверждении так не говорят. Нужно *already*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! I haven't written the card ___.",
       "opts": [
        {
         "t": "yet",
         "ok": true,
         "why": "«Ещё не» — not … *yet*, в конце."
        },
        {
         "t": "never",
         "why": "*never* уже значит «никогда» — с haven't не ставят. Нужно not … *yet*."
        },
        {
         "t": "just",
         "why": "*just* — «только что», с haven't в конце не ставят. Нужно *yet*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Don't worry. Have you ___ made a birthday cake?",
       "opts": [
        {
         "t": "ever",
         "ok": true,
         "why": "«Когда-нибудь» в вопросе — *ever*."
        },
        {
         "t": "yet",
         "why": "*yet* ставят в конец вопроса, не перед V3. «Когда-нибудь» — *ever*."
        }
       ]
      },
      {
       "who": 0,
       "t": "No, never! But Mum has ___ shown me how — she's still in the kitchen!",
       "opts": [
        {
         "t": "just",
         "ok": true,
         "why": "Мама показала только что (она ещё на кухне): *just*."
        },
        {
         "t": "ever",
         "why": "*ever* — «когда-нибудь», в утверждении так не говорят. Нужно *just*."
        },
        {
         "t": "yet",
         "why": "*yet* не ставят перед V3 в утверждении. Нужно *just*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Then let's try!"
      }
     ],
     "why": "yet — в конце (вопрос, not); already, just, ever, never — перед V3.",
     "retry": {
      "names": [
       "Alice",
       "Sam"
      ],
      "scene": "Сэм собирается в гости к двоюродному брату в Шотландию.",
      "lines": [
       {
        "who": 0,
        "t": "Have you packed your bag ___?",
        "opts": [
         {
          "t": "yet",
          "ok": true,
          "why": "В конце вопроса «уже?» — *yet*."
         },
         {
          "t": "ever",
          "why": "*ever* — «когда-нибудь» и стоит перед V3. Здесь «ты уже собрал?» — *yet* в конце."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I've ___ packed everything.",
        "opts": [
         {
          "t": "already",
          "ok": true,
          "why": "«Уже» в утверждении, перед V3 — *already*."
         },
         {
          "t": "yet",
          "why": "*yet* не ставят перед V3 в утверждении. «Уже» — *already*."
         },
         {
          "t": "ever",
          "why": "*ever* — «когда-нибудь», в утверждении так не говорят. Нужно *already*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Have you ___ been to Scotland?",
        "opts": [
         {
          "t": "ever",
          "ok": true,
          "why": "«Когда-нибудь» в вопросе — *ever*."
         },
         {
          "t": "yet",
          "why": "*yet* ставят в конец вопроса, не перед V3. «Когда-нибудь» — *ever*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, I've ___ been there. It's my first time!",
        "opts": [
         {
          "t": "never",
          "ok": true,
          "why": "«Никогда» — *never*, перед V3."
         },
         {
          "t": "ever",
          "why": "*ever* в утверждении так не ставят. «Никогда» — *never*."
         },
         {
          "t": "yet",
          "why": "*yet* не ставят перед V3. Нужно *never*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And has your cousin sent you the address?"
       },
       {
        "who": 1,
        "t": "Not ___. I'll text him tonight.",
        "opts": [
         {
          "t": "yet",
          "ok": true,
          "why": "«Ещё нет» — *Not yet*."
         },
         {
          "t": "already",
          "why": "*already* — «уже», с not так не говорят. «Ещё нет» — *Not yet*."
         }
        ]
       }
      ],
      "why": "yet — в конце (вопрос, not); already, ever, never — перед V3."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "for или since?",
   "say": "Разложи выражения: после for или после since?",
   "hint": "for + сколько времени (срок). since + с какого момента (год, день, событие).",
   "items": [
    {
     "cols": [
      "*for*",
      "*since*"
     ],
     "why": "for + срок (сколько), since + момент (с какого времени).",
     "cards": [
      {
       "t": "ten years",
       "c": 0,
       "why": "Срок — *for* ten years."
      },
      {
       "t": "ages",
       "c": 0,
       "why": "Срок — *for* ages."
      },
      {
       "t": "a long time",
       "c": 0,
       "why": "Срок — *for* a long time."
      },
      {
       "t": "three weeks",
       "c": 0,
       "why": "Срок — *for* three weeks."
      },
      {
       "t": "last Christmas",
       "c": 1,
       "why": "Момент — *since* last Christmas."
      },
      {
       "t": "2010",
       "c": 1,
       "why": "Момент — *since* 2010."
      },
      {
       "t": "I was a child",
       "c": 1,
       "why": "Событие в прошлом — *since* I was a child."
      },
      {
       "t": "Monday",
       "c": 1,
       "why": "Момент — *since* Monday."
      }
     ],
     "retry": {
      "cols": [
       "*for*",
       "*since*"
      ],
      "why": "for + срок (сколько), since + момент (с какого времени).",
      "cards": [
       {
        "t": "a month",
        "c": 0,
        "why": "Срок — *for* a month."
       },
       {
        "t": "two days",
        "c": 0,
        "why": "Срок — *for* two days."
       },
       {
        "t": "half an hour",
        "c": 0,
        "why": "Срок — *for* half an hour."
       },
       {
        "t": "my birthday",
        "c": 1,
        "why": "Момент — *since* my birthday."
       },
       {
        "t": "this morning",
        "c": 1,
        "why": "Момент — *since* this morning."
       },
       {
        "t": "we moved here",
        "c": 1,
        "why": "Событие в прошлом — *since* we moved here."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Опыт и перемены",
   "hint": "Перемены и опыт — have / has + V3. never — «никогда», с not его не ставят; ever — только в вопросе.",
   "items": [
    {
     "q": "My cousin is so tall now! He ___ a lot since last summer.",
     "opts": [
      {
       "t": "has grown",
       "ok": true,
       "why": "Перемена с прошлого лета до сейчас — *has grown* (grow – grew – grown)."
      },
      {
       "t": "grows",
       "why": "*grows* — «растёт» вообще. А речь о перемене к сегодняшнему дню: *has grown*."
      },
      {
       "t": "has grew",
       "why": "*grew* — вторая форма. После has нужна третья: *grown*."
      }
     ],
     "retry": {
      "q": "Look at you! You ___ so much since I last saw you.",
      "opts": [
       {
        "t": "have changed",
        "ok": true,
        "why": "Перемена к сегодняшнему дню — *have changed*."
       },
       {
        "t": "change",
        "why": "*change* — настоящее время. Речь о перемене к сегодняшнему дню: *have changed*."
       },
       {
        "t": "has changed",
        "why": "С you — *have*."
       }
      ]
     }
    },
    {
     "q": "I ___ my cousins from Australia. I hope I'll meet them one day.",
     "opts": [
      {
       "t": "have never met",
       "ok": true,
       "why": "Опыта нет — *have never met*."
      },
      {
       "t": "have ever met",
       "why": "*ever* в утверждении так не ставят. «Никогда» — *never*."
      },
      {
       "t": "haven't never met",
       "why": "*never* уже значит «не» — второе not не нужно: *have never met*."
      }
     ],
     "retry": {
      "q": "My grandparents ___ on a plane. They're scared of flying.",
      "opts": [
       {
        "t": "have never been",
        "ok": true,
        "why": "Опыта нет — *have never been*."
       },
       {
        "t": "have ever been",
        "why": "*ever* в утверждении так не ставят. «Никогда» — *never*."
       },
       {
        "t": "haven't never been",
        "why": "*never* уже значит «не» — второе not не нужно: *have never been*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Слова-маркеры",
   "hint": "Маркеры Present Perfect: just, already, yet, ever, never, for, since. А yesterday, ago, last … — маркеры Past Simple.",
   "items": [
    {
     "task": "Нажми на все слова-маркеры Present Perfect.",
     "text": "My sister has just got engaged! She has known her boyfriend since school. I have never seen her so happy. They met again two years ago, and yesterday he asked her to marry him.",
     "ok": [
      3,
      11,
      15
     ],
     "notes": {
      "3": "just — «только что», маркер Present Perfect.",
      "11": "since — «с» (момента), маркер Present Perfect.",
      "15": "never — «никогда», маркер Present Perfect.",
      "25": "ago — «назад», маркер Past Simple (met).",
      "27": "yesterday — «вчера», маркер Past Simple (asked)."
     },
     "why": "Маркеры Present Perfect: *just*, *since*, *never*. ago и yesterday — маркеры Past Simple.",
     "retry": {
      "task": "Нажми на все слова-маркеры Present Perfect.",
      "text": "Have you ever been to a big family wedding? I have already been to three! My cousin got married last June. We have been friends for years.",
      "ok": [
       2,
       11,
       25
      ],
      "notes": {
       "2": "ever — «когда-нибудь», маркер Present Perfect.",
       "11": "already — «уже», маркер Present Perfect.",
       "25": "for — срок (for years), маркер Present Perfect.",
       "19": "last June — маркер Past Simple (got married)."
      },
      "why": "Маркеры Present Perfect: *ever*, *already*, *for*. last June — маркер Past Simple."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши предложение",
   "say": "Перепиши так, как сказано в задании.",
   "hint": "yet — в конце, с haven't / hasn't. since + момент, for + срок; «знаю / имею до сих пор» — have / has + V3.",
   "items": [
    {
     "src": "I have called Grandma.",
     "task": "Сделай отрицание с yet.",
     "answers": [
      "I haven't called Grandma yet.",
      "I have not called Grandma yet.",
      "I haven't yet called Grandma.",
      "I have not yet called Grandma."
     ],
     "why": "Отрицание — *haven't*, а *yet* — в конце: I haven't called Grandma yet.",
     "wrong": [
      {
       "a": [
        "I haven't called Grandma already."
       ],
       "why": "С not «ещё не» — *yet*, а не already."
      },
      {
       "a": [
        "I didn't call Grandma yet."
       ],
       "why": "С yet здесь нужен Present Perfect: *haven't called*."
      },
      {
       "a": [
        "I haven't call Grandma yet."
       ],
       "why": "После haven't — третья форма: *called*."
      }
     ],
     "other": "Нужно: I haven't called Grandma yet.",
     "retry": {
      "src": "My brother has tidied his room.",
      "task": "Сделай отрицание с yet.",
      "answers": [
       "My brother hasn't tidied his room yet.",
       "My brother has not tidied his room yet.",
       "My brother hasn't yet tidied his room.",
       "My brother has not yet tidied his room."
      ],
      "why": "Отрицание — *hasn't*, а *yet* — в конце: My brother hasn't tidied his room yet.",
      "wrong": [
       {
        "a": [
         "My brother hasn't tidied his room already."
        ],
        "why": "С not «ещё не» — *yet*, а не already."
       },
       {
        "a": [
         "My brother didn't tidy his room yet."
        ],
        "why": "С yet здесь нужен Present Perfect: *hasn't tidied*."
       },
       {
        "a": [
         "My brother haven't tidied his room yet."
        ],
        "why": "my brother — he: *hasn't*."
       }
      ],
      "other": "Нужно: My brother hasn't tidied his room yet."
     }
    },
    {
     "src": "I met Kate in 2018. I still know her. (since)",
     "task": "Одно предложение с since. Начни так: I have …",
     "answers": [
      "I have known Kate since 2018.",
      "I've known Kate since 2018."
     ],
     "why": "Знаю с 2018 года до сих пор — *have known … since 2018*.",
     "wrong": [
      {
       "a": [
        "I know Kate since 2018."
       ],
       "why": "Знаю с прошлого до сих пор — нужен Present Perfect: *have known*."
      },
      {
       "a": [
        "I have known Kate for 2018."
       ],
       "why": "2018 — момент: *since*."
      },
      {
       "a": [
        "I have knew Kate since 2018."
       ],
       "why": "После have — третья форма: *known*."
      }
     ],
     "other": "Нужно: I have known Kate since 2018.",
     "retry": {
      "src": "We got our dog three years ago. We still have it. (for)",
      "task": "Одно предложение с for. Начни так: We have …",
      "answers": [
       "We have had our dog for three years.",
       "We've had our dog for three years."
      ],
      "why": "Собака у нас три года и до сих пор — *have had … for three years*.",
      "wrong": [
       {
        "a": [
         "We have our dog for three years."
        ],
        "why": "Собака у нас с прошлого до сих пор — нужен Present Perfect: *have had*."
       },
       {
        "a": [
         "We have had our dog since three years."
        ],
        "why": "Три года — срок: *for*."
       },
       {
        "a": [
         "We have got our dog for three years."
        ],
        "why": "«Имеем до сих пор» — *have had*."
       }
      ],
      "other": "Нужно: We have had our dog for three years."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "just, already, ever, never — перед V3. yet — в конце, в вопросе или с not.",
   "items": [
    {
     "q": "В четырёх предложениях слово-маркер стоит верно. Где ошибка?",
     "cards": [
      {
       "t": "I've just seen your sister.",
       "why": "Верно: *just* перед V3."
      },
      {
       "t": "Have you ever met my aunt?",
       "why": "Верно: *ever* в вопросе перед V3."
      },
      {
       "t": "We haven't packed yet.",
       "why": "Верно: *yet* в конце, с not."
      },
      {
       "t": "She has already left.",
       "why": "Верно: *already* перед V3."
      },
      {
       "t": "I have been never to Rome.",
       "ok": true,
       "why": "Ошибка: *never* ставят перед V3: I have never been to Rome. Это предложение лишнее."
      }
     ],
     "why": "never — между have и V3: I have *never* been to Rome.",
     "retry": {
      "q": "В четырёх предложениях слово-маркер стоит верно. Где ошибка?",
      "cards": [
       {
        "t": "He's never told a lie.",
        "why": "Верно: *never* перед V3."
       },
       {
        "t": "Have you finished yet?",
        "why": "Верно: *yet* в конце вопроса."
       },
       {
        "t": "They've just got married.",
        "why": "Верно: *just* перед V3."
       },
       {
        "t": "I've already read that book.",
        "why": "Верно: *already* перед V3."
       },
       {
        "t": "She has finished yet her essay.",
        "ok": true,
        "why": "Ошибка: *yet* в утверждении не ставят. «Уже» — already: She has already finished her essay. Это предложение лишнее."
       }
      ],
      "why": "yet — только в конце вопроса или с not. В утверждении «уже» — *already*."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "for + срок, since + момент. После have / has — третья форма глагола.",
   "items": [
    {
     "s": "I have known my best friend since five years.",
     "bad": 6,
     "fix": [
      "for"
     ],
     "why": "Пять лет — срок: *for* five years.",
     "wrong": [
      {
       "a": [
        "from"
       ],
       "why": "С Present Perfect срок — *for*."
      },
      {
       "a": [
        "during"
       ],
       "why": "Здесь нужно *for*: знаю пять лет до сих пор."
      }
     ],
     "pick": {
      "2": "*known* — верно: have known.",
      "8": "*years* — верно. Ошибка в слове перед five."
     },
     "retry": {
      "s": "My grandparents have lived in Moscow for 1990.",
      "bad": 6,
      "fix": [
       "since"
      ],
      "why": "1990 — момент: *since* 1990.",
      "wrong": [
       {
        "a": [
         "from"
        ],
        "why": "С Present Perfect «с такого-то года» — *since*."
       },
       {
        "a": [
         "in"
        ],
        "why": "*in 1990* — это в Past Simple. Живут до сих пор — *since* 1990."
       }
      ],
      "pick": {
       "3": "*lived* — верно: have lived.",
       "2": "*have* — верно: grandparents — они."
      }
     }
    },
    {
     "s": "We have know each other since we were children.",
     "bad": 2,
     "fix": [
      "known"
     ],
     "why": "После have — третья форма: know – knew – *known*.",
     "wrong": [
      {
       "a": [
        "knew"
       ],
       "why": "*knew* — вторая форма. Нужна третья: *known*."
      },
      {
       "a": [
        "knowed"
       ],
       "why": "know — неправильный глагол: *known*."
      }
     ],
     "pick": {
      "1": "*have* — верно: we. Ошибка в глаголе после него.",
      "5": "*since* — верно: since we were children — момент."
     },
     "retry": {
      "s": "My uncle has own this farm for thirty years.",
      "bad": 3,
      "fix": [
       "owned"
      ],
      "why": "После has — третья форма: own – *owned*.",
      "wrong": [
       {
        "a": [
         "owns"
        ],
        "why": "После has нужна третья форма: *owned*."
       },
       {
        "a": [
         "owning"
        ],
        "why": "own не ставят в форму с -ing: *owned*."
       }
      ],
      "pick": {
       "2": "*has* — верно: my uncle — he.",
       "6": "*for* — верно: thirty years — срок."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "ever — в вопросе, never — в утверждении; оба стоят перед V3.",
   "items": [
    {
     "ru": "Ты когда-нибудь был на свадьбе?",
     "words": [
      "Have",
      "you",
      "ever",
      "been",
      "to",
      "a",
      "wedding"
     ],
     "answer": "Have you ever been to a wedding?",
     "extra": [
      "never"
     ],
     "extraWhy": {
      "never": "В вопросе об опыте — *ever*, а не never."
     },
     "why": "Have + you + *ever* + V3: Have you ever been…?",
     "other": "Начни с Have you ever…",
     "retry": {
      "ru": "Я никогда не встречался со своим прадедушкой.",
      "words": [
       "I",
       "have",
       "never",
       "met",
       "my",
       "great-grandfather"
      ],
      "answer": "I have never met my great-grandfather.",
      "extra": [
       "ever"
      ],
      "extraWhy": {
       "ever": "В утверждении «никогда» — *never*, а не ever."
      },
      "why": "have + *never* + V3: I have never met…",
      "other": "Начни с I have never met…"
     }
    }
   ]
  }
 ]
};
