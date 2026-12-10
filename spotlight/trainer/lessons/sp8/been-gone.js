/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-been-gone",
 "grade": 8,
 "group": "10+",
 "module": "Module 2 · Food & Shopping",
 "topic": "have gone to / have been to / have been in",
 "title": "has gone to / has been to / has been in",
 "memo": {
  "rule": "Три похожие фразы — три разных смысла. Спроси себя: человек *сейчас там* или *уже вернулся*?",
  "table": {
   "head": [
    "",
    "Смысл",
    "Пример"
   ],
   "rows": [
    [
     "{o:has gone to}",
     "ушёл / уехал туда и *ещё не вернулся*",
     "Nick {o:has gone to} the bakery.\nНик ушёл в пекарню (его сейчас нет)."
    ],
    [
     "{b:has been to}",
     "побывал там и *вернулся*",
     "Mika {b:has been to} the beach.\nМика была на пляже (и уже вернулась)."
    ],
    [
     "{g:has been in}",
     "находится там *какое-то время* и сейчас там",
     "Tom {g:has been in} London for a week.\nТом уже неделю в Лондоне."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Dad has been to the shop. He'll be back soon.",
    "good": "Dad has gone to the shop. He'll be back soon.",
    "why": "Его ещё нет — *gone to*."
   },
   {
    "bad": "Have you ever gone to Paris?",
    "good": "Have you ever been to Paris?",
    "why": "«Бывал когда-нибудь» — *been to*."
   },
   {
    "bad": "She has been to Spain since May.",
    "good": "She has been in Spain since May.",
    "why": "Она там до сих пор, с since / for — *been in*."
   }
  ],
  "remember": "{o:gone to} — его *нет*, он там. {b:been to} — *был* и вернулся. {g:been in} + for / since — *там* уже какое-то время.",
  "note": "С ever / never — всегда been to: I've never been to Japan.",
  "examples": [
   {
    "en": "Where's Mum? — She's gone to the supermarket.",
    "ru": "Где мама? — Она ушла в супермаркет."
   },
   {
    "en": "I've been to the new market. It's great!",
    "ru": "Я был на новом рынке. Он классный!"
   },
   {
    "en": "Have you ever been to an Indian restaurant?",
    "ru": "Ты когда-нибудь бывал в индийском ресторане?"
   },
   {
    "en": "My cousins have been in Moscow since Monday.",
    "ru": "Мои двоюродные братья в Москве с понедельника."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "gone to, been to или been in?",
   "hint": "Ещё не вернулся → gone to. Был и вернулся, бывал когда-нибудь → been to. Сейчас там уже какое-то время (since, for) → been in.",
   "items": [
    {
     "q": "Where's Jack? — He ___ the butcher's. He'll be back in ten minutes.",
     "opts": [
      {
       "t": "has gone to",
       "ok": true,
       "why": "Джека нет, он ещё в мясной лавке → *has gone to*."
      },
      {
       "t": "has been to",
       "why": "been to — «сходил и вернулся», тогда бы Джек был дома. А его нет → *has gone to*."
      },
      {
       "t": "has been in",
       "why": "been in говорят со сроком (for, since): has been in the shop for an hour. Здесь «ушёл и ещё не вернулся» → *has gone to*."
      }
     ],
     "retry": {
      "q": "Where are your parents? — They ___ the market. They'll be home at five.",
      "opts": [
       {
        "t": "have gone to",
        "ok": true,
        "why": "Родителей нет, они ещё на рынке → *have gone to*."
       },
       {
        "t": "have been to",
        "why": "been to — «сходили и вернулись», тогда бы они были дома. А их нет → *have gone to*."
       },
       {
        "t": "have been in",
        "why": "been in говорят со сроком (for, since). Здесь «ушли и ещё не вернулись» → *have gone to*."
       }
      ]
     }
    },
    {
     "q": "I ___ that café twice. The pizza is great!",
     "opts": [
      {
       "t": "have been to",
       "ok": true,
       "why": "Был там два раза и вернулся — *have been to*."
      },
      {
       "t": "have gone to",
       "why": "gone to — «ушёл и ещё не вернулся». А я здесь и рассказываю → *have been to*."
      },
      {
       "t": "have been in",
       "why": "been in — «нахожусь там какое-то время». Здесь «бывал два раза» → *have been to*."
      }
     ],
     "retry": {
      "q": "Have you ever ___ a cooking class?",
      "opts": [
       {
        "t": "been to",
        "ok": true,
        "why": "«Бывал когда-нибудь» — *been to*."
       },
       {
        "t": "gone to",
        "why": "gone to — «ушёл и ещё не вернулся». С ever — *been to*."
       },
       {
        "t": "been in",
        "why": "been in — «нахожусь там какое-то время». «Бывал когда-нибудь» — *been to*."
       }
      ]
     }
    },
    {
     "q": "My aunt ___ Italy since May. She loves it there.",
     "opts": [
      {
       "t": "has been in",
       "ok": true,
       "why": "Она в Италии с мая и до сих пор → *has been in*."
      },
      {
       "t": "has been to",
       "why": "been to — «побывала и вернулась». А она там до сих пор, с since → *has been in*."
      },
      {
       "t": "has gone to",
       "why": "gone to со since не говорят. «Там с мая и до сих пор» → *has been in*."
      }
     ],
     "retry": {
      "q": "We ___ this town since 2020. We really like it.",
      "opts": [
       {
        "t": "have been in",
        "ok": true,
        "why": "Мы в этом городе с 2020 и до сих пор → *have been in*."
       },
       {
        "t": "have been to",
        "why": "been to — «побывали и вернулись». А мы здесь до сих пор → *have been in*."
       },
       {
        "t": "have gone to",
        "why": "gone to со since не говорят. «Здесь с 2020 и до сих пор» → *have been in*."
       }
      ]
     }
    },
    {
     "q": "Look at your tan! ___ the seaside?",
     "opts": [
      {
       "t": "Have you been to",
       "ok": true,
       "why": "Ты уже здесь, загар — след поездки → *Have you been to*…?"
      },
      {
       "t": "Have you gone to",
       "why": "gone to — «уехал и ещё не вернулся». Но ты здесь → *Have you been to*…?"
      },
      {
       "t": "Have you been in",
       "why": "been in — «находишься там какое-то время». Ты уже вернулся → *Have you been to*…?"
      }
     ],
     "retry": {
      "q": "You've got lots of bags! ___ the shopping centre?",
      "opts": [
       {
        "t": "Have you been to",
        "ok": true,
        "why": "Ты уже вернулся с покупками → *Have you been to*…?"
       },
       {
        "t": "Have you gone to",
        "why": "gone to — «ушёл и ещё не вернулся». Но ты здесь → *Have you been to*…?"
       },
       {
        "t": "Have you been in",
        "why": "been in — «находишься там какое-то время». Ты уже вернулся → *Have you been to*…?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "hint": "gone to — ещё не вернулся; been to — был и вернулся, бывал; been in + for / since — находится там какое-то время.",
   "items": [
    {
     "pairs": [
      {
       "l": "Sam has gone to the shop.",
       "r": "Сэм ушёл в магазин и ещё не вернулся.",
       "why": "*gone to* — ушёл и ещё не вернулся."
      },
      {
       "l": "Sam has been to the shop.",
       "r": "Сэм сходил в магазин и уже вернулся.",
       "why": "*been to* — был и вернулся."
      },
      {
       "l": "Sam has been in the shop for an hour.",
       "r": "Сэм уже час находится в магазине.",
       "why": "*been in* + for — находится там какое-то время."
      },
      {
       "l": "Has Sam ever been to Paris?",
       "r": "Сэм когда-нибудь бывал в Париже?",
       "why": "*ever been to* — «бывал когда-нибудь»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Lena has gone to Spain.",
        "r": "Лена уехала в Испанию, её здесь нет.",
        "why": "*gone to* — уехала и ещё не вернулась."
       },
       {
        "l": "Lena has been to Spain.",
        "r": "Лена бывала в Испании, сейчас она дома.",
        "why": "*been to* — была и вернулась."
       },
       {
        "l": "Lena has been in Spain since June.",
        "r": "Лена в Испании с июня.",
        "why": "*been in* + since — находится там с какого-то момента."
       },
       {
        "l": "Has Lena ever been to Rome?",
        "r": "Лена когда-нибудь бывала в Риме?",
        "why": "*ever been to* — «бывала когда-нибудь»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Телефонный звонок",
   "hint": "Человека нет, он ещё там → gone to. Бывал, был и вернулся → been to. Там с какого-то времени (since, for) → been in.",
   "items": [
    {
     "names": [
      "Sam",
      "Jack"
     ],
     "scene": "Сэм звонит Элле, но трубку берёт её брат Джек.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Jack! Can I speak to Ella, please?"
      },
      {
       "who": 1,
       "t": "Sorry, she isn't here. She ___ the library.",
       "opts": [
        {
         "t": "has gone to",
         "ok": true,
         "why": "Эллы нет дома, она ещё в библиотеке → *has gone to*."
        },
        {
         "t": "has been to",
         "why": "been to — «сходила и вернулась», тогда бы она была дома → *has gone to*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh. And are your parents at home?"
      },
      {
       "who": 1,
       "t": "No, they ___ Moscow since Friday. They're visiting Grandma.",
       "opts": [
        {
         "t": "have been in",
         "ok": true,
         "why": "В Москве с пятницы и до сих пор → *have been in*."
        },
        {
         "t": "have gone to",
         "why": "gone to со since не говорят. «Там с пятницы и до сих пор» → *have been in*."
        },
        {
         "t": "have been to",
         "why": "been to — «побывали и вернулись». А они там до сих пор → *have been in*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! I ___ Moscow only once.",
       "opts": [
        {
         "t": "have been to",
         "ok": true,
         "why": "Был один раз и вернулся → *have been to*."
        },
        {
         "t": "have gone to",
         "why": "gone to — «уехал и ещё не вернулся». Но Сэм дома и звонит → *have been to*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Really? I ___ there three times!",
       "opts": [
        {
         "t": "have been",
         "ok": true,
         "why": "Бывал три раза → *have been* there (с there — без to)."
        },
        {
         "t": "have gone",
         "why": "gone — «уехал и ещё не вернулся». Но Джек дома → *have been* there."
        }
       ]
      }
     ],
     "why": "Эллы нет → has gone to; родители там с пятницы → have been in; бывал → have been to / have been there.",
     "retry": {
      "names": [
       "Lucy",
       "Dan"
      ],
      "scene": "Урок начался, а учителя, мистера Грина, нет в классе.",
      "lines": [
       {
        "who": 0,
        "t": "Where's Mr Green? The lesson started ten minutes ago!"
       },
       {
        "who": 1,
        "t": "He ___ the staff room to get our tests.",
        "opts": [
         {
          "t": "has gone to",
          "ok": true,
          "why": "Учителя нет, он ещё в учительской → *has gone to*."
         },
         {
          "t": "has been to",
          "why": "been to — «сходил и вернулся», тогда бы он был в классе → *has gone to*."
         }
        ]
       },
       {
        "who": 0,
        "t": "By the way, have you ever ___ the new food market?",
        "opts": [
         {
          "t": "been to",
          "ok": true,
          "why": "«Бывал когда-нибудь» — *been to*."
         },
         {
          "t": "gone to",
          "why": "С ever — *been to*: gone to значит «ушёл и ещё не вернулся»."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I ___ there twice. The cakes are amazing!",
        "opts": [
         {
          "t": "have been",
          "ok": true,
          "why": "Бывал два раза → *have been* there (с there — без to)."
         },
         {
          "t": "have gone",
          "why": "gone — «ушёл и ещё не вернулся». Но Дэн в классе → *have been* there."
         }
        ]
       },
       {
        "who": 0,
        "t": "My sister makes them! She ___ the kitchen since six o'clock today.",
        "opts": [
         {
          "t": "has been in",
          "ok": true,
          "why": "На кухне с шести и до сих пор → *has been in*."
         },
         {
          "t": "has gone to",
          "why": "gone to со since не говорят. «Там с шести и до сих пор» → *has been in*."
         },
         {
          "t": "has been to",
          "why": "been to — «побывала и вернулась». А она там до сих пор → *has been in*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Wow! Let's go and buy one after school."
       }
      ],
      "why": "Учителя нет → has gone to; бывал → been to / have been there; на кухне с шести → has been in."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Ещё там или уже вернулся?",
   "say": "Прочитай ситуацию и реши, какая фраза к ней подходит.",
   "hint": "Человека нет, он ещё там → has gone to. Человек уже вернулся, рассказывает, показывает покупки → has been to.",
   "items": [
    {
     "cols": [
      "has gone to",
      "has been to"
     ],
     "why": "Ещё не вернулся → has gone to. Уже вернулся → has been to.",
     "cards": [
      {
       "t": "Tom isn't at home. He'll be back at six.",
       "c": 0,
       "why": "Тома нет, он ещё не вернулся → *has gone to*."
      },
      {
       "t": "Ann's back from the market with lots of fruit.",
       "c": 1,
       "why": "Анна уже вернулась → *has been to*."
      },
      {
       "t": "Dad isn't in the kitchen — he's at the butcher's now.",
       "c": 0,
       "why": "Папа сейчас в мясной лавке → *has gone to*."
      },
      {
       "t": "Grandma is showing us her photos from Rome.",
       "c": 1,
       "why": "Бабушка уже вернулась и показывает фото → *has been to*."
      },
      {
       "t": "My sister is in Paris right now.",
       "c": 0,
       "why": "Сестра сейчас там → *has gone to*."
      },
      {
       "t": "I know that café well — I was there last month.",
       "c": 1,
       "why": "Был там и вернулся → *has been to*."
      }
     ],
     "retry": {
      "cols": [
       "has gone to",
       "has been to"
      ],
      "why": "Ещё не вернулся → has gone to. Уже вернулся → has been to.",
      "cards": [
       {
        "t": "Mum isn't here. She's still at the supermarket.",
        "c": 0,
        "why": "Мама ещё в супермаркете → *has gone to*."
       },
       {
        "t": "Ben has just come home from the bakery with fresh bread.",
        "c": 1,
        "why": "Бен уже вернулся → *has been to*."
       },
       {
        "t": "The Smiths' house is empty. They're on holiday in Greece.",
        "c": 0,
        "why": "Смиты сейчас в Греции → *has gone to* (have gone to)."
       },
       {
        "t": "Kate is telling us about the new shopping centre. She's back now.",
        "c": 1,
        "why": "Кейт уже вернулась и рассказывает → *has been to*."
       },
       {
        "t": "Leo can't answer the phone — he's at the dentist's.",
        "c": 0,
        "why": "Лео сейчас у зубного → *has gone to*."
       },
       {
        "t": "Dad knows Japan well. He has visited it three times.",
        "c": 1,
        "why": "Бывал там и вернулся → *has been to*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши одно слово",
   "say": "Впиши gone, been или in / to — одно слово.",
   "hint": "Ещё не вернулся → gone to. Бывал, вернулся → been to. Находится там какое-то время (for, since) → been in.",
   "items": [
    {
     "q": "Kate isn't here. She has ___ to the shops.",
     "answers": [
      "gone"
     ],
     "why": "Кейт нет, она ещё в магазинах → has *gone* to.",
     "wrong": [
      {
       "a": [
        "been"
       ],
       "why": "been to — «сходила и вернулась», тогда бы Кейт была здесь → *gone*."
      },
      {
       "a": [
        "went",
        "go"
       ],
       "why": "После has — третья форма: go – went – *gone*."
      }
     ],
     "other": "Её нет — значит, gone или been?",
     "retry": {
      "q": "The boys aren't at home. They've ___ to the football match.",
      "answers": [
       "gone"
      ],
      "why": "Мальчиков нет, они ещё на матче → have *gone* to.",
      "wrong": [
       {
        "a": [
         "been"
        ],
        "why": "been to — «сходили и вернулись», тогда бы они были дома → *gone*."
       },
       {
        "a": [
         "went",
         "go"
        ],
        "why": "После have — третья форма: go – went – *gone*."
       }
      ],
      "other": "Их нет — значит, gone или been?"
     }
    },
    {
     "q": "I've ___ to that restaurant before. The food is great.",
     "answers": [
      "been"
     ],
     "why": "Бывал там раньше и вернулся → have *been* to.",
     "wrong": [
      {
       "a": [
        "gone"
       ],
       "why": "gone to — «ушёл и ещё не вернулся». А я здесь и рассказываю → *been*."
      },
      {
       "a": [
        "be",
        "was"
       ],
       "why": "После have — третья форма: be – was – *been*."
      }
     ],
     "other": "Бывал раньше — gone или been?",
     "retry": {
      "q": "Have you ever ___ to a farmers' market?",
      "answers": [
       "been"
      ],
      "why": "«Бывал когда-нибудь» → ever *been* to.",
      "wrong": [
       {
        "a": [
         "gone"
        ],
        "why": "С ever — *been* to: gone to значит «ушёл и ещё не вернулся»."
       },
       {
        "a": [
         "be",
         "was"
        ],
        "why": "После have — третья форма: be – was – *been*."
       }
      ],
      "other": "«Бывал когда-нибудь» — gone или been?"
     }
    },
    {
     "q": "My uncle has been ___ Spain for three weeks.",
     "answers": [
      "in"
     ],
     "why": "Он там уже три недели и до сих пор → been *in*.",
     "wrong": [
      {
       "a": [
        "to"
       ],
       "why": "been to — «побывал и вернулся». А он там уже три недели и сейчас там → been *in*."
      }
     ],
     "other": "Он сейчас там — нужен предлог in.",
     "retry": {
      "q": "We have been ___ this town since 2019.",
      "answers": [
       "in"
      ],
      "why": "Мы здесь с 2019 и до сих пор → been *in*.",
      "wrong": [
       {
        "a": [
         "to"
        ],
        "why": "been to — «побывали и вернулись». А мы здесь до сих пор → been *in*."
       }
      ],
      "other": "Мы сейчас здесь — нужен предлог in."
     }
    },
    {
     "q": "Where's Lily? — She's ___ to the dentist's. She'll be back soon.",
     "answers": [
      "gone"
     ],
     "why": "Лили нет, она ещё у зубного → she's (= she has) *gone* to.",
     "wrong": [
      {
       "a": [
        "been"
       ],
       "why": "been to — «сходила и вернулась». Но она ещё не вернулась → *gone*."
      },
      {
       "a": [
        "went",
        "go"
       ],
       "why": "she's = she has; после has — третья форма: *gone*."
      }
     ],
     "other": "Её нет — значит, gone или been?",
     "retry": {
      "q": "Can I talk to your dad? — Sorry, he's ___ to work.",
      "answers": [
       "gone"
      ],
      "why": "Папы нет, он на работе → he's (= he has) *gone* to.",
      "wrong": [
       {
        "a": [
         "been"
        ],
        "why": "been to — «сходил и вернулся». Но его нет → *gone*."
       },
       {
        "a": [
         "went",
         "go"
        ],
        "why": "he's = he has; после has — третья форма: *gone*."
       }
      ],
      "other": "Его нет — значит, gone или been?"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли понято?",
   "hint": "gone to — его нет, он там. been to — был и вернулся. been in + for / since — сейчас там какое-то время.",
   "items": [
    {
     "q": "Верно ли объяснение по-русски?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "gone to — ещё там; been to — уже вернулся; been in — там какое-то время.",
     "rows": [
      {
       "s": "«Nick has gone to the bakery.» — Ник сейчас дома.",
       "ok": false,
       "why": "gone to — Ник ушёл и ещё *не вернулся*, его нет дома.",
       "brief": "Ника нет дома."
      },
      {
       "s": "«Mika has been to the beach.» — Мика уже вернулась с пляжа.",
       "ok": true,
       "why": "been to — была и *вернулась*. Верно.",
       "brief": "been to — вернулась."
      },
      {
       "s": "«Tom has been in London for a week.» — Том сейчас в Лондоне.",
       "ok": true,
       "why": "been in + for — там уже неделю и сейчас там. Верно.",
       "brief": "been in — сейчас там."
      },
      {
       "s": "«Have you ever been to India?» — Ты сейчас в Индии?",
       "ok": false,
       "why": "ever been to — «бывал *когда-нибудь*?». Это вопрос про опыт.",
       "brief": "Это «бывал когда-нибудь?»."
      },
      {
       "s": "«My parents have gone to the market.» — Родителей нет дома.",
       "ok": true,
       "why": "gone to — ушли и ещё не вернулись. Верно.",
       "brief": "gone to — их нет."
      }
     ],
     "retry": {
      "q": "Верно ли объяснение по-русски?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "gone to — ещё там; been to — уже вернулся; been in — там какое-то время.",
      "rows": [
       {
        "s": "«Emma has been to the shop.» — Эмма ещё в магазине.",
        "ok": false,
        "why": "been to — была и *уже вернулась*. Если бы она ещё была там — has gone to.",
        "brief": "Эмма уже вернулась."
       },
       {
        "s": "«Dad has gone to work.» — Папа на работе.",
        "ok": true,
        "why": "gone to — ушёл и ещё не вернулся. Верно.",
        "brief": "gone to — он там."
       },
       {
        "s": "«We have been in this flat since 2015.» — Мы раньше жили в этой квартире.",
        "ok": false,
        "why": "been in + since — мы *до сих пор* здесь, с 2015 года.",
        "brief": "Мы здесь до сих пор."
       },
       {
        "s": "«I've never been to Japan.» — Я никогда не был в Японии.",
        "ok": true,
        "why": "never been to — «никогда не бывал». Верно.",
        "brief": "never been to — не бывал."
       },
       {
        "s": "«Has Leo gone to the park?» — Лео уже вернулся из парка?",
        "ok": false,
        "why": "gone to — «ушёл туда (и ещё там)?». «Вернулся из парка?» — Has Leo been to the park?",
        "brief": "Это «ушёл в парк?»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "gone to — ещё там; been to — уже вернулся; been in + for / since — там какое-то время.",
   "items": [
    {
     "q": "Три фразы значат «его сейчас нет, он там», одна — нет. Какая лишняя?",
     "why": "been to — «был и вернулся». Остальные — gone to: ещё не вернулись.",
     "cards": [
      {
       "t": "He's been to the shop.",
       "ok": true,
       "why": "been to — он *уже вернулся*. Остальные ещё там (gone to)."
      },
      {
       "t": "He's gone to the shop.",
       "why": "gone to — ушёл и ещё не вернулся."
      },
      {
       "t": "She's gone to Spain.",
       "why": "gone to — уехала и ещё не вернулась."
      },
      {
       "t": "They've gone to the cinema.",
       "why": "gone to — ушли и ещё не вернулись."
      }
     ],
     "retry": {
      "q": "Три фразы значат «был и вернулся», одна — нет. Какая лишняя?",
      "why": "been in + for — «находится там уже час». Остальные — been to: были и вернулись.",
      "cards": [
       {
        "t": "She's been in that café for an hour.",
        "ok": true,
        "why": "been in + for — она *сейчас там*, уже час. Остальные — были и вернулись."
       },
       {
        "t": "I've been to Rome.",
        "why": "been to — был и вернулся."
       },
       {
        "t": "We've been to the zoo.",
        "why": "been to — были и вернулись."
       },
       {
        "t": "She's been to that café.",
        "why": "been to — была и вернулась."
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
   "hint": "Его нет → gone to. «Бывал когда-нибудь» → been to. Там с since / for → been in.",
   "items": [
    {
     "s": "Dad is not here. He has been to the supermarket.",
     "bad": 6,
     "fix": [
      "gone"
     ],
     "why": "Папы нет, он ещё в супермаркете → has *gone* to.",
     "wrong": [
      {
       "a": [
        "go",
        "went"
       ],
       "why": "После has — третья форма: go – went – *gone*."
      }
     ],
     "retry": {
      "s": "Where's Emma? She has been to the post office.",
      "bad": 4,
      "fix": [
       "gone"
      ],
      "why": "Эммы нет, она ещё на почте → has *gone* to.",
      "wrong": [
       {
        "a": [
         "go",
         "went"
        ],
        "why": "После has — третья форма: go – went – *gone*."
       }
      ]
     }
    },
    {
     "s": "Have you ever gone to Japan?",
     "bad": 3,
     "fix": [
      "been"
     ],
     "why": "«Бывал когда-нибудь» → ever *been* to.",
     "wrong": [
      {
       "a": [
        "went",
        "go"
       ],
       "why": "После have — третья форма be: *been*. «Бывал» — been to."
      }
     ],
     "retry": {
      "s": "I have never gone to a Chinese restaurant.",
      "bad": 3,
      "fix": [
       "been"
      ],
      "why": "«Никогда не бывал» → never *been* to.",
      "wrong": [
       {
        "a": [
         "went",
         "go"
        ],
        "why": "После have — третья форма be: *been*. «Не бывал» — been to."
       }
      ]
     }
    },
    {
     "s": "My grandparents have been to Sochi since June.",
     "bad": 4,
     "fix": [
      "in"
     ],
     "why": "Они там с июня и до сих пор → been *in*.",
     "wrong": [
      {
       "a": [
        "at"
       ],
       "why": "С городом — *in*: have been in Sochi."
      }
     ],
     "retry": {
      "s": "Mike has been to hospital for a week.",
      "bad": 3,
      "fix": [
       "in"
      ],
      "why": "Он там уже неделю и до сих пор → been *in* hospital.",
      "wrong": [
       {
        "a": [
         "at"
        ],
        "why": "Лежит в больнице — *in* hospital: has been in hospital."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи одним предложением",
   "hint": "Ещё не вернулся → has/have gone to. Уже вернулся → has/have been to. Там с since / for → has/have been in.",
   "items": [
    {
     "src": "Mum went to the market. She isn't back yet. (gone)",
     "task": "Одно предложение со словом из скобок.",
     "answers": [
      "Mum has gone to the market.",
      "Mum's gone to the market."
     ],
     "why": "Ещё не вернулась → *has gone to*.",
     "wrong": [
      {
       "a": [
        "Mum has been to the market."
       ],
       "why": "been to — «уже вернулась». А мамы ещё нет → *has gone to*."
      },
      {
       "a": [
        "Mum has went to the market."
       ],
       "why": "После has — третья форма: *gone*."
      }
     ],
     "other": "Mum has gone to…",
     "retry": {
      "src": "Leo went to the bakery. He isn't back yet. (gone)",
      "task": "Одно предложение со словом из скобок.",
      "answers": [
       "Leo has gone to the bakery.",
       "Leo's gone to the bakery."
      ],
      "why": "Ещё не вернулся → *has gone to*.",
      "wrong": [
       {
        "a": [
         "Leo has been to the bakery."
        ],
        "why": "been to — «уже вернулся». А Лео ещё нет → *has gone to*."
       },
       {
        "a": [
         "Leo has went to the bakery."
        ],
        "why": "После has — третья форма: *gone*."
       }
      ],
      "other": "Leo has gone to…"
     }
    },
    {
     "src": "Tim went to London. Now he's back home. (been)",
     "task": "Одно предложение со словом из скобок.",
     "answers": [
      "Tim has been to London.",
      "Tim's been to London."
     ],
     "why": "Был и вернулся → *has been to*.",
     "wrong": [
      {
       "a": [
        "Tim has gone to London."
       ],
       "why": "gone to — «уехал и ещё не вернулся». А Тим дома → *has been to*."
      },
      {
       "a": [
        "Tim has been in London."
       ],
       "why": "been in — «находится там». А Тим вернулся → *has been to*."
      }
     ],
     "other": "Tim has been to…",
     "retry": {
      "src": "My parents visited the new shopping centre. Now they're back. (been)",
      "task": "Одно предложение со словом из скобок.",
      "answers": [
       "My parents have been to the new shopping centre."
      ],
      "why": "Были и вернулись → *have been to*.",
      "wrong": [
       {
        "a": [
         "My parents have gone to the new shopping centre."
        ],
        "why": "gone to — «ушли и ещё не вернулись». А они дома → *have been to*."
       },
       {
        "a": [
         "My parents has been to the new shopping centre."
        ],
        "why": "My parents — они → *have*."
       }
      ],
      "other": "My parents have been to…"
     }
    },
    {
     "src": "Anna arrived in Paris three days ago. She is still there. (been / for)",
     "task": "Одно предложение со словами из скобок.",
     "answers": [
      "Anna has been in Paris for three days.",
      "Anna's been in Paris for three days."
     ],
     "why": "Там три дня и до сих пор → *has been in* … for three days.",
     "wrong": [
      {
       "a": [
        "Anna has been to Paris for three days."
       ],
       "why": "been to — «побывала и вернулась». А она там до сих пор → *has been in*."
      },
      {
       "a": [
        "Anna is in Paris for three days."
       ],
       "why": "С for «и до сих пор» → *has been in* Paris for three days."
      }
     ],
     "other": "Anna has been in Paris…",
     "retry": {
      "src": "We came to this village in 2018. We are still here. (been / since)",
      "task": "Одно предложение со словами из скобок.",
      "answers": [
       "We have been in this village since 2018.",
       "We've been in this village since 2018."
      ],
      "why": "Здесь с 2018 и до сих пор → *have been in* … since 2018.",
      "wrong": [
       {
        "a": [
         "We have been to this village since 2018."
        ],
        "why": "been to — «побывали и вернулись». А мы здесь до сих пор → *have been in*."
       },
       {
        "a": [
         "We are in this village since 2018."
        ],
        "why": "С since «и до сих пор» → *have been in* this village since 2018."
       }
      ],
      "other": "We have been in this village…"
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "«Бывал» → been to. «Ушёл / уехал» (и ещё там) → gone to. Одно слово лишнее.",
   "items": [
    {
     "ru": "Ты когда-нибудь бывал в Лондоне?",
     "words": [
      "Have",
      "you",
      "ever",
      "been",
      "to",
      "London"
     ],
     "extra": [
      "gone"
     ],
     "extraWhy": {
      "gone": "«Бывал когда-нибудь» — *been to*, а не gone to."
     },
     "answer": "Have you ever been to London?",
     "why": "Have + you + ever + been to + London?",
     "wrong": [
      {
       "a": "Have you been ever to London",
       "why": "ever стоит перед been: Have you *ever been* to…?"
      }
     ],
     "other": "Начни с Have you ever…",
     "retry": {
      "ru": "Мой брат никогда не бывал в Китае.",
      "words": [
       "My",
       "brother",
       "has",
       "never",
       "been",
       "to",
       "China"
      ],
      "extra": [
       "gone"
      ],
      "extraWhy": {
       "gone": "«Никогда не бывал» — *been to*, а не gone to."
      },
      "answer": "My brother has never been to China.",
      "why": "My brother + has never been to + China.",
      "wrong": [
       {
        "a": "My brother has been never to China",
        "why": "never стоит перед been: has *never been* to…"
       }
      ],
      "other": "Начни с My brother has never…"
     }
    },
    {
     "ru": "Папа ушёл в магазин (и ещё не вернулся).",
     "words": [
      "Dad",
      "has",
      "gone",
      "to",
      "the",
      "shop"
     ],
     "extra": [
      "been"
     ],
     "extraWhy": {
      "been": "been to — «сходил и вернулся». Папы ещё нет → *gone to*."
     },
     "answer": "Dad has gone to the shop.",
     "why": "Ещё не вернулся → Dad has gone to the shop.",
     "wrong": [
      {
       "a": "Dad gone has to the shop",
       "why": "Сначала has, потом gone: Dad *has gone* to…"
      }
     ],
     "other": "Начни с Dad has…",
     "retry": {
      "ru": "Наши соседи уехали в Испанию (и ещё там).",
      "words": [
       "Our",
       "neighbours",
       "have",
       "gone",
       "to",
       "Spain"
      ],
      "extra": [
       "been"
      ],
      "extraWhy": {
       "been": "been to — «съездили и вернулись». Они ещё там → *gone to*."
      },
      "answer": "Our neighbours have gone to Spain.",
      "why": "Ещё не вернулись → Our neighbours have gone to Spain.",
      "wrong": [
       {
        "a": "Our neighbours gone have to Spain",
        "why": "Сначала have, потом gone: *have gone* to…"
       }
      ],
      "other": "Начни с Our neighbours have…"
     }
    }
   ]
  }
 ]
};
