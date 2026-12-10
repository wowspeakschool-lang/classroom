/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-present-perfect-ever",
 "grade": 5,
 "group": "10+",
 "module": "Module 10 · Holidays",
 "topic": "Present Perfect",
 "title": "Present Perfect: ever, never, already, just, yet",
 "video": "10+/10+/Tense overview (Present Simple, Past Simple, Present Perfect)/video1078674295.mp4",
 "memo": {
  "rule": "У Present Perfect есть слова-спутники. *ever / never* — про опыт в жизни: было ли такое хоть раз. *already, just, yet* — сделано ли дело к этому моменту.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{p:ever}\nкогда-нибудь",
     "Have you {p:ever} been to London?\nТы когда-нибудь был в Лондоне?"
    ],
    [
     "{p:never}\nникогда (не)",
     "My granny has {p:never} travelled to other countries.\nМоя бабушка никогда не ездила в другие страны."
    ],
    [
     "{p:already}\nуже",
     "I have {p:already} had lunch.\nЯ уже пообедал."
    ],
    [
     "{p:just}\nтолько что",
     "I have {p:just} finished my homework.\nЯ только что сделал домашнее задание."
    ],
    [
     "{p:yet}\nещё (не)",
     "Tom {r:hasn't} come {p:yet}.\nТом ещё не пришёл."
    ]
   ]
  },
  "tables": [
   {
    "title": "Где стоит слово",
    "head": [
     "",
     "Где стоит"
    ],
    "rows": [
     [
      "ever, never,\nalready, just",
      "между have / has и 3-й формой:\nhas {p:never} seen, have {p:just} arrived"
     ],
     [
      "yet",
      "в самом *конце* отрицания:\nhaven't seen it {p:yet}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I haven't never been to Paris.",
    "good": "I have never been to Paris.",
    "why": "*never* уже значит «не» — второе not не нужно."
   },
   {
    "bad": "We have been never to Moscow.",
    "good": "We have never been to Moscow.",
    "why": "*never* стоит перед 3-й формой."
   },
   {
    "bad": "I haven't packed my bag already.",
    "good": "I haven't packed my bag yet.",
    "why": "«Ещё не» — *yet* в конце."
   }
  ],
  "remember": "*never* — само по себе отрицание: has {p:never} seen, без not. *yet* в утверждении не бывает: «ещё не» — haven't finished {p:yet}, и yet всегда *в конце*.",
  "note": "have *been* to London — «побывал в Лондоне» (съездил и вернулся).",
  "examples": [
   {
    "en": "Have you ever seen Big Ben?",
    "ru": "Ты когда-нибудь видел Биг-Бен?"
   },
   {
    "en": "I have never travelled by plane.",
    "ru": "Я никогда не летал на самолёте."
   },
   {
    "en": "We have already bought the tickets.",
    "ru": "Мы уже купили билеты."
   },
   {
    "en": "The bus has just arrived.",
    "ru": "Автобус только что приехал."
   },
   {
    "en": "Kate hasn't packed her bag yet.",
    "ru": "Кейт ещё не собрала сумку."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Какое слово подходит?",
   "say": "Прочитай предложение целиком и выбери слово-спутник.",
   "hint": "Вопрос про опыт — *ever*. «Только что» — *just*. «Ещё не», в конце отрицания — *yet*.",
   "items": [
    {
     "q": "Have you ___ been to Scotland?",
     "opts": [
      {
       "t": "ever",
       "ok": true,
       "why": "Вопрос про опыт: «Ты *когда-нибудь* был…?» — *ever*."
      },
      {
       "t": "yet",
       "why": "*yet* стоит в конце, а не перед been. Вопрос про опыт — *ever*."
      },
      {
       "t": "just",
       "why": "*just* — «только что». Здесь спрашивают, бывал ли ты там хоть раз: *ever*."
      }
     ],
     "retry": {
      "q": "Have you ___ ridden a camel?",
      "opts": [
       {
        "t": "ever",
        "ok": true,
        "why": "Вопрос про опыт: «Ты *когда-нибудь* катался…?» — *ever*."
       },
       {
        "t": "yet",
        "why": "*yet* стоит в конце, а не перед ridden. Вопрос про опыт — *ever*."
       },
       {
        "t": "just",
        "why": "*just* — «только что». Здесь спрашивают, было ли такое хоть раз: *ever*."
       }
      ]
     }
    },
    {
     "q": "Look! The bus has ___ arrived. Quick, run!",
     "opts": [
      {
       "t": "just",
       "ok": true,
       "why": "Автобус пришёл *только что*, надо бежать: *has just arrived*."
      },
      {
       "t": "yet",
       "why": "*yet* бывает в отрицании и в конце. Здесь «только что»: *just*."
      },
      {
       "t": "never",
       "why": "*never* — «никогда». Но автобус пришёл, вот он: *just*."
      }
     ],
     "retry": {
      "q": "Mmm! Mum has ___ made pancakes. They're still hot!",
      "opts": [
       {
        "t": "just",
        "ok": true,
        "why": "Блинчики ещё горячие — испечены *только что*: *has just made*."
       },
       {
        "t": "yet",
        "why": "*yet* бывает в отрицании и в конце. Здесь «только что»: *just*."
       },
       {
        "t": "never",
        "why": "*never* — «никогда». Но блинчики есть: *just*."
       }
      ]
     }
    },
    {
     "q": "We haven't bought the tickets ___.",
     "opts": [
      {
       "t": "yet",
       "ok": true,
       "why": "«Мы *ещё не* купили» — *yet* в конце отрицания."
      },
      {
       "t": "already",
       "why": "*already* — «уже», в отрицании «ещё не» говорят *yet*."
      },
      {
       "t": "just",
       "why": "*just* — «только что», стоит перед 3-й формой. В конце отрицания — *yet*."
      }
     ],
     "retry": {
      "q": "Ben hasn't written to his granny ___.",
      "opts": [
       {
        "t": "yet",
        "ok": true,
        "why": "«Бен *ещё не* написал» — *yet* в конце отрицания."
       },
       {
        "t": "already",
        "why": "*already* — «уже», в отрицании «ещё не» говорят *yet*."
       },
       {
        "t": "just",
        "why": "*just* — «только что», стоит перед 3-й формой. В конце отрицания — *yet*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Найди перевод",
   "say": "Соедини русское предложение с английским.",
   "hint": "уже — *already*, только что — *just*, ещё не — *…n't … yet*, когда-нибудь — *ever*, никогда — *never*.",
   "items": [
    {
     "pairs": [
      {
       "l": "Я только что пообедал.",
       "r": "I've just had lunch.",
       "why": "только что — *just*."
      },
      {
       "l": "Я уже пообедал.",
       "r": "I've already had lunch.",
       "why": "уже — *already*."
      },
      {
       "l": "Я ещё не обедал.",
       "r": "I haven't had lunch yet.",
       "why": "ещё не — *haven't … yet*."
      },
      {
       "l": "Ты когда-нибудь был в Лондоне?",
       "r": "Have you ever been to London?",
       "why": "когда-нибудь — *ever*."
      },
      {
       "l": "Я никогда не был в Лондоне.",
       "r": "I've never been to London.",
       "why": "никогда — *never* (без not)."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Она только что посмотрела этот фильм.",
        "r": "She has just seen the film.",
        "why": "только что — *just*."
       },
       {
        "l": "Она уже посмотрела этот фильм.",
        "r": "She has already seen the film.",
        "why": "уже — *already*."
       },
       {
        "l": "Она ещё не посмотрела этот фильм.",
        "r": "She hasn't seen the film yet.",
        "why": "ещё не — *hasn't … yet*."
       },
       {
        "l": "Ты когда-нибудь видел дельфина?",
        "r": "Have you ever seen a dolphin?",
        "why": "когда-нибудь — *ever*."
       },
       {
        "l": "Она никогда не видела дельфина.",
        "r": "She has never seen a dolphin.",
        "why": "никогда — *never* (без not)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово-спутник",
   "say": "Впиши одно слово: ever, never, already, just или yet.",
   "hint": "Подумай о смысле: опыт (ever / never), «уже» (already), «только что» (just), «ещё не» в конце (yet).",
   "items": [
    {
     "q": "I've ___ been to Paris. I'd love to go there one day!",
     "answers": [
      "never"
     ],
     "why": "Хочу когда-нибудь поехать — значит, *никогда* не был: *I've never been*.",
     "wrong": [
      {
       "a": [
        "ever"
       ],
       "why": "*ever* — для вопроса. В утверждении «никогда не был» — *never*."
      },
      {
       "a": [
        "already"
       ],
       "why": "Получилось «уже был». Но человек только мечтает поехать: *never*."
      },
      {
       "a": [
        "just"
       ],
       "why": "Получилось «только что был». Но человек там не был: *never*."
      },
      {
       "a": [
        "yet"
       ],
       "why": "*yet* стоит в конце отрицания. Здесь — *never* перед been."
      }
     ],
     "other": "Впиши одно слово: ever, never, already, just или yet.",
     "retry": {
      "q": "My little sister has ___ seen the sea. She's very excited about our trip!",
      "answers": [
       "never"
      ],
      "why": "Она ждёт поездку — значит, *никогда* не видела моря: *has never seen*.",
      "wrong": [
       {
        "a": [
         "ever"
        ],
        "why": "*ever* — для вопроса. В утверждении «никогда не видела» — *never*."
       },
       {
        "a": [
         "already"
        ],
        "why": "Получилось «уже видела». Но она очень ждёт поездку: *never*."
       },
       {
        "a": [
         "just"
        ],
        "why": "Получилось «только что видела». Но моря она не видела: *never*."
       },
       {
        "a": [
         "yet"
        ],
        "why": "*yet* стоит в конце отрицания. Здесь — *never* перед seen."
       }
      ],
      "other": "Впиши одно слово: ever, never, already, just или yet."
     }
    },
    {
     "q": "Have you ___ tried Chinese food?",
     "answers": [
      "ever"
     ],
     "why": "Вопрос про опыт: *Have you ever tried…?*",
     "wrong": [
      {
       "a": [
        "never"
       ],
       "why": "*never* — «никогда» — для утверждения. В вопросе «когда-нибудь» — *ever*."
      },
      {
       "a": [
        "already"
       ],
       "why": "*already* здесь не подходит: спрашивают про опыт — *ever*."
      },
      {
       "a": [
        "just"
       ],
       "why": "*just* — «только что». Спрашивают, пробовал ли хоть раз: *ever*."
      },
      {
       "a": [
        "yet"
       ],
       "why": "*yet* ставят в конце. Перед tried — *ever*."
      }
     ],
     "other": "Впиши одно слово: ever, never, already, just или yet.",
     "retry": {
      "q": "Has your dad ___ climbed a mountain?",
      "answers": [
       "ever"
      ],
      "why": "Вопрос про опыт: *Has your dad ever climbed…?*",
      "wrong": [
       {
        "a": [
         "never"
        ],
        "why": "*never* — «никогда» — для утверждения. В вопросе «когда-нибудь» — *ever*."
       },
       {
        "a": [
         "already"
        ],
        "why": "*already* здесь не подходит: спрашивают про опыт — *ever*."
       },
       {
        "a": [
         "just"
        ],
        "why": "*just* — «только что». Спрашивают, было ли это хоть раз: *ever*."
       },
       {
        "a": [
         "yet"
        ],
        "why": "*yet* ставят в конце. Перед climbed — *ever*."
       }
      ],
      "other": "Впиши одно слово: ever, never, already, just или yet."
     }
    },
    {
     "q": "Kate hasn't written her postcards ___.",
     "answers": [
      "yet"
     ],
     "why": "«Ещё не написала» — *yet* в конце отрицания.",
     "wrong": [
      {
       "a": [
        "ever"
       ],
       "why": "*ever* — для вопросов про опыт. «Ещё не» — *yet*."
      },
      {
       "a": [
        "never"
       ],
       "why": "В предложении уже есть hasn't. Второе отрицание не нужно: *yet*."
      },
      {
       "a": [
        "already"
       ],
       "why": "*already* — «уже». «Ещё не» в отрицании — *yet*."
      },
      {
       "a": [
        "just"
       ],
       "why": "*just* стоит перед 3-й формой. В конце отрицания — *yet*."
      }
     ],
     "other": "Впиши одно слово: ever, never, already, just или yet.",
     "retry": {
      "q": "The guests haven't arrived ___.",
      "answers": [
       "yet"
      ],
      "why": "«Ещё не приехали» — *yet* в конце отрицания.",
      "wrong": [
       {
        "a": [
         "ever"
        ],
        "why": "*ever* — для вопросов про опыт. «Ещё не» — *yet*."
       },
       {
        "a": [
         "never"
        ],
        "why": "В предложении уже есть haven't. Второе отрицание не нужно: *yet*."
       },
       {
        "a": [
         "already"
        ],
        "why": "*already* — «уже». «Ещё не» в отрицании — *yet*."
       },
       {
        "a": [
         "just"
        ],
        "why": "*just* стоит перед 3-й формой. В конце отрицания — *yet*."
       }
      ],
      "other": "Впиши одно слово: ever, never, already, just или yet."
     }
    },
    {
     "q": "We don't need to buy bread. Dad has ___ bought some.",
     "answers": [
      "already",
      "just"
     ],
     "why": "Покупать не надо — папа *уже* купил: *has already bought*. *has just bought* («только что купил») — тоже верно.",
     "wrong": [
      {
       "a": [
        "ever"
       ],
       "why": "*ever* — для вопросов. Здесь «уже купил»: *already*."
      },
      {
       "a": [
        "never"
       ],
       "why": "Получилось «никогда не покупал». Но хлеб есть: *already*."
      },
      {
       "a": [
        "yet"
       ],
       "why": "*yet* — в конце отрицания. Здесь утверждение «уже купил»: *already*."
      }
     ],
     "other": "Впиши одно слово: ever, never, already, just или yet.",
     "retry": {
      "q": "Let's choose another film. We have ___ seen this one.",
      "answers": [
       "already",
       "just"
      ],
      "why": "Мы *уже* видели этот фильм — выберем другой: *have already seen*. *have just seen* («только что посмотрели») — тоже верно.",
      "wrong": [
       {
        "a": [
         "ever"
        ],
        "why": "*ever* — для вопросов. Здесь «уже видели»: *already*."
       },
       {
        "a": [
         "never"
        ],
        "why": "Получилось «никогда не видели» — тогда можно было бы смотреть. Нужно *already*."
       },
       {
        "a": [
         "yet"
        ],
        "why": "*yet* — в конце отрицания. Здесь утверждение «уже видели»: *already*."
       }
      ],
      "other": "Впиши одно слово: ever, never, already, just или yet."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Разговор о каникулах",
   "say": "Выбери верный вариант в каждой реплике с пропуском.",
   "hint": "ever — в вопросе про опыт; never — «никогда», без not; just — «только что»; yet — в конце отрицания.",
   "items": [
    {
     "names": [
      "Sam",
      "Lily"
     ],
     "scene": "Сэм и Лили обсуждают летние каникулы.",
     "lines": [
      {
       "who": 0,
       "t": "Lily, have you ___ been to the seaside?",
       "opts": [
        {
         "t": "ever",
         "ok": true,
         "why": "Вопрос про опыт: *have you ever been…?*"
        },
        {
         "t": "never",
         "why": "*never* — для утверждения. В вопросе — *ever*."
        },
        {
         "t": "yet",
         "why": "*yet* стоит в конце. Перед been в вопросе про опыт — *ever*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, I ___ been there. But we're going to Sochi in July!",
       "opts": [
        {
         "t": "have never",
         "ok": true,
         "why": "«Никогда не была»: *I have never been*."
        },
        {
         "t": "haven't never",
         "why": "*never* уже значит «не» — второе отрицание не нужно: *have never*."
        },
        {
         "t": "have ever",
         "why": "*ever* — для вопросов. «Никогда не была» — *have never*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! Have you bought the tickets?"
      },
      {
       "who": 1,
       "t": "Yes, Dad has ___ bought them. He showed me five minutes ago!",
       "opts": [
        {
         "t": "just",
         "ok": true,
         "why": "Пять минут назад — *только что*: *has just bought*."
        },
        {
         "t": "yet",
         "why": "*yet* — в конце отрицания. Здесь «только что»: *just*."
        },
        {
         "t": "ever",
         "why": "*ever* — для вопросов про опыт. Здесь «только что»: *just*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! And have you packed?"
      },
      {
       "who": 1,
       "t": "No, I haven't packed ___. There's lots of time!",
       "opts": [
        {
         "t": "yet",
         "ok": true,
         "why": "«Ещё не собрала» — *yet* в конце отрицания."
        },
        {
         "t": "already",
         "why": "*already* — «уже». В отрицании «ещё не» — *yet*."
        },
        {
         "t": "never",
         "why": "В предложении уже есть haven't. Второе отрицание не нужно: *yet*."
        }
       ]
      }
     ],
     "why": "ever — вопрос про опыт; never — «никогда», без not; just — «только что»; yet — «ещё не», в конце.",
     "retry": {
      "names": [
       "Max",
       "Emma"
      ],
      "scene": "Макс и Эмма собираются в зоопарк.",
      "lines": [
       {
        "who": 0,
        "t": "Emma, have you ___ seen a real elephant?",
        "opts": [
         {
          "t": "ever",
          "ok": true,
          "why": "Вопрос про опыт: *have you ever seen…?*"
         },
         {
          "t": "never",
          "why": "*never* — для утверждения. В вопросе — *ever*."
         },
         {
          "t": "yet",
          "why": "*yet* стоит в конце. Перед seen в вопросе про опыт — *ever*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, I ___ seen one. I can't wait!",
        "opts": [
         {
          "t": "have never",
          "ok": true,
          "why": "«Никогда не видела»: *I have never seen*."
         },
         {
          "t": "haven't never",
          "why": "*never* уже значит «не» — второе отрицание не нужно: *have never*."
         },
         {
          "t": "have ever",
          "why": "*ever* — для вопросов. «Никогда не видела» — *have never*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Is your mum coming with us?"
       },
       {
        "who": 1,
        "t": "Yes, she has ___ phoned me. She's on her way!",
        "opts": [
         {
          "t": "just",
          "ok": true,
          "why": "Только что позвонила — *has just phoned*."
         },
         {
          "t": "yet",
          "why": "*yet* — в конце отрицания. Здесь «только что»: *just*."
         },
         {
          "t": "ever",
          "why": "*ever* — для вопросов про опыт. Здесь «только что»: *just*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good. Have you got your camera?"
       },
       {
        "who": 1,
        "t": "Oh no! I haven't charged it ___.",
        "opts": [
         {
          "t": "yet",
          "ok": true,
          "why": "«Ещё не зарядила» — *yet* в конце отрицания."
         },
         {
          "t": "already",
          "why": "*already* — «уже». В отрицании «ещё не» — *yet*."
         },
         {
          "t": "never",
          "why": "В предложении уже есть haven't. Второе отрицание не нужно: *yet*."
         }
        ]
       }
      ],
      "why": "ever — вопрос про опыт; never — «никогда», без not; just — «только что»; yet — «ещё не», в конце."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "ever, never, already, just — между have / has и 3-й формой. yet — в самом конце.",
   "items": [
    {
     "ru": "Я никогда не был в Лондоне.",
     "words": [
      "I",
      "have",
      "never",
      "been",
      "to",
      "London"
     ],
     "extra": [
      "not"
     ],
     "answer": "I have never been to London.",
     "why": "*never* — между have и been, без not.",
     "wrong": [
      {
       "a": "I have been never to London",
       "why": "*never* стоит перед 3-й формой: *have never been*."
      },
      {
       "a": "I never have been to London",
       "why": "*never* стоит после have: *have never been*."
      }
     ],
     "extraWhy": {
      "not": "*never* уже значит «не» — not не нужно."
     },
     "retry": {
      "ru": "Мой дедушка никогда не летал на самолёте.",
      "words": [
       "my",
       "grandad",
       "has",
       "never",
       "travelled",
       "by",
       "plane"
      ],
      "extra": [
       "not"
      ],
      "answer": "My grandad has never travelled by plane.",
      "why": "*never* — между has и travelled, без not.",
      "wrong": [
       {
        "a": "my grandad has travelled never by plane",
        "why": "*never* стоит перед 3-й формой: *has never travelled*."
       },
       {
        "a": "my grandad never has travelled by plane",
        "why": "*never* стоит после has: *has never travelled*."
       }
      ],
      "extraWhy": {
       "not": "*never* уже значит «не» — not не нужно."
      }
     }
    },
    {
     "ru": "Мы ещё не собрали чемоданы.",
     "words": [
      "we",
      "haven't",
      "packed",
      "our",
      "suitcases",
      "yet"
     ],
     "extra": [
      "already"
     ],
     "answer": "We haven't packed our suitcases yet.",
     "why": "«Ещё не» — *haven't … yet*, yet в самом конце.",
     "wrong": [
      {
       "a": "we haven't yet packed our suitcases",
       "why": "*yet* ставим в самом конце: *…our suitcases yet*."
      },
      {
       "a": "yet we haven't packed our suitcases",
       "why": "*yet* ставим в самом конце: *…our suitcases yet*."
      }
     ],
     "extraWhy": {
      "already": "*already* — «уже». «Ещё не» — *yet*."
     },
     "retry": {
      "ru": "Том ещё не сделал домашнее задание.",
      "words": [
       "Tom",
       "hasn't",
       "done",
       "his",
       "homework",
       "yet"
      ],
      "extra": [
       "already"
      ],
      "answer": "Tom hasn't done his homework yet.",
      "why": "«Ещё не» — *hasn't … yet*, yet в самом конце.",
      "wrong": [
       {
        "a": "Tom hasn't yet done his homework",
        "why": "*yet* ставим в самом конце: *…his homework yet*."
       },
       {
        "a": "yet Tom hasn't done his homework",
        "why": "*yet* ставим в самом конце: *…his homework yet*."
       }
      ],
      "extraWhy": {
       "already": "*already* — «уже». «Ещё не» — *yet*."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Всё ли верно?",
   "hint": "never — без not; yet — в конце отрицания; ever — в вопросе; already и just — перед 3-й формой.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "Have you ever been to Moscow?",
       "ok": true,
       "why": "Всё верно: вопрос про опыт с *ever*.",
       "brief": "ever в вопросе — верно."
      },
      {
       "s": "I haven't never seen snow.",
       "ok": false,
       "why": "never уже значит «не»: *I have never seen snow.*",
       "brief": "без not: have never."
      },
      {
       "s": "We have already visited the castle.",
       "ok": true,
       "why": "Всё верно: *already* между have и V3.",
       "brief": "have already visited — верно."
      },
      {
       "s": "Mum has yet bought the tickets.",
       "ok": false,
       "why": "yet бывает в конце отрицания. «Уже купила» — *Mum has already bought the tickets.*",
       "brief": "нужно already."
      },
      {
       "s": "The film has just started.",
       "ok": true,
       "why": "Всё верно: *just* между has и V3.",
       "brief": "has just started — верно."
      },
      {
       "s": "Ann hasn't finished her picture yet.",
       "ok": true,
       "why": "Всё верно: *yet* в конце отрицания.",
       "brief": "hasn't … yet — верно."
      }
     ],
     "why": "ever — вопрос; never — без not; already / just — между have и V3; yet — в конце отрицания.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Has your brother ever ridden a horse?",
        "ok": true,
        "why": "Всё верно: вопрос про опыт с *ever*.",
        "brief": "ever в вопросе — верно."
       },
       {
        "s": "She hasn't never travelled by train.",
        "ok": false,
        "why": "never уже значит «не»: *She has never travelled by train.*",
        "brief": "без not: has never."
       },
       {
        "s": "I have just finished my lunch.",
        "ok": true,
        "why": "Всё верно: *just* между have и V3.",
        "brief": "have just finished — верно."
       },
       {
        "s": "They have yet arrived at the hotel.",
        "ok": false,
        "why": "yet бывает в конце отрицания. «Уже приехали» — *They have already arrived at the hotel.*",
        "brief": "нужно already."
       },
       {
        "s": "We haven't seen the new film yet.",
        "ok": true,
        "why": "Всё верно: *yet* в конце отрицания.",
        "brief": "haven't … yet — верно."
       },
       {
        "s": "Dad has already booked the hotel.",
        "ok": true,
        "why": "Всё верно: *already* между has и V3.",
        "brief": "has already booked — верно."
       }
      ],
      "why": "ever — вопрос; never — без not; already / just — между have и V3; yet — в конце отрицания."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какое слово пропущено?",
   "say": "Разложи предложения: какое слово нужно в пропуске.",
   "hint": "«Никогда» — never. «Только что» — just. «Ещё не», в конце отрицания — yet.",
   "items": [
    {
     "cols": [
      "never",
      "just",
      "yet"
     ],
     "why": "never — «никогда»; just — «только что»; yet — «ещё не», в конце отрицания.",
     "cards": [
      {
       "t": "I have … been on a plane. I'm scared!",
       "c": 0,
       "why": "Боится — значит никогда не летал: *have never been*."
      },
      {
       "t": "Granny has … used a computer. She doesn't know how!",
       "c": 0,
       "why": "Бабушка никогда не пользовалась компьютером: *has never used*."
      },
      {
       "t": "Listen! The baby has … woken up.",
       "c": 1,
       "why": "Малыш проснулся только что: *has just woken up*."
      },
      {
       "t": "Hurry! The train has … arrived.",
       "c": 1,
       "why": "Поезд только что пришёл: *has just arrived*."
      },
      {
       "t": "I haven't done my homework … .",
       "c": 2,
       "why": "«Ещё не сделал» — *yet* в конце."
      },
      {
       "t": "The shop hasn't opened … .",
       "c": 2,
       "why": "«Ещё не открылся» — *yet* в конце."
      }
     ],
     "retry": {
      "cols": [
       "never",
       "just",
       "yet"
      ],
      "why": "never — «никогда»; just — «только что»; yet — «ещё не», в конце отрицания.",
      "cards": [
       {
        "t": "My cat has … seen a mouse. It lives in a flat.",
        "c": 0,
        "why": "Кошка ни разу не видела мышь: *has never seen*."
       },
       {
        "t": "We have … been to Africa. We'd love to go!",
        "c": 0,
        "why": "Мы никогда не были в Африке: *have never been*."
       },
       {
        "t": "Look! Dad has … caught a fish!",
        "c": 1,
        "why": "Папа только что поймал рыбу: *has just caught*."
       },
       {
        "t": "The rain has … stopped. Let's go out!",
        "c": 1,
        "why": "Дождь только что кончился: *has just stopped*."
       },
       {
        "t": "Ben hasn't called me … .",
        "c": 2,
        "why": "«Ещё не позвонил» — *yet* в конце."
       },
       {
        "t": "They haven't found their dog … .",
        "c": 2,
        "why": "«Ещё не нашли» — *yet* в конце."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "hint": "Проверь слово-спутник: подходит ли оно по смыслу и нет ли двух отрицаний.",
   "items": [
    {
     "s": "I haven't never been to Rome.",
     "bad": 1,
     "fix": [
      "have"
     ],
     "opts": [
      "have",
      "has",
      "am"
     ],
     "why": "never уже значит «не»: *I have never been to Rome.*",
     "wrong": [
      {
       "a": [
        "has"
       ],
       "why": "С I — *have*: I have never been."
      },
      {
       "a": [
        "am"
       ],
       "why": "Present Perfect строят с have: *I have never been*."
      }
     ],
     "pick": {
      "2": "*never* оставляем — оно уже значит «не». Лишнее отрицание — в слове перед ним."
     },
     "retry": {
      "s": "My dad hasn't never eaten sushi.",
      "bad": 2,
      "fix": [
       "has"
      ],
      "opts": [
       "has",
       "have",
       "is"
      ],
      "why": "never уже значит «не»: *My dad has never eaten sushi.*",
      "wrong": [
       {
        "a": [
         "have"
        ],
        "why": "My dad — he, поэтому *has*."
       },
       {
        "a": [
         "is"
        ],
        "why": "Present Perfect строят с has: *has never eaten*."
       }
      ],
      "pick": {
       "3": "*never* оставляем — оно уже значит «не». Лишнее отрицание — в слове перед ним."
      }
     }
    },
    {
     "s": "We haven't bought the souvenirs already.",
     "bad": 5,
     "fix": [
      "yet"
     ],
     "opts": [
      "yet",
      "just",
      "ever"
     ],
     "why": "«Ещё не купили» — *yet* в конце отрицания.",
     "wrong": [
      {
       "a": [
        "just"
       ],
       "why": "*just* — «только что», перед 3-й формой. В конце отрицания — *yet*."
      },
      {
       "a": [
        "ever"
       ],
       "why": "*ever* — для вопросов про опыт. Здесь — *yet*."
      }
     ],
     "pick": {
      "1": "*haven't* стоит верно — это отрицание. Неверно слово в конце."
     },
     "retry": {
      "s": "Kate hasn't sent the postcard already.",
      "bad": 5,
      "fix": [
       "yet"
      ],
      "opts": [
       "yet",
       "just",
       "ever"
      ],
      "why": "«Ещё не отправила» — *yet* в конце отрицания.",
      "wrong": [
       {
        "a": [
         "just"
        ],
        "why": "*just* — «только что», перед 3-й формой. В конце отрицания — *yet*."
       },
       {
        "a": [
         "ever"
        ],
        "why": "*ever* — для вопросов про опыт. Здесь — *yet*."
       }
      ],
      "pick": {
       "1": "*hasn't* стоит верно — это отрицание. Неверно слово в конце."
      }
     }
    },
    {
     "s": "My granny has ever travelled abroad. She doesn't like planes.",
     "bad": 3,
     "fix": [
      "never"
     ],
     "opts": [
      "never",
      "yet",
      "just"
     ],
     "why": "Бабушка не любит самолёты — *никогда* не ездила за границу: *has never travelled*.",
     "wrong": [
      {
       "a": [
        "yet"
       ],
       "why": "*yet* ставят в конце отрицания, а не перед travelled. Здесь — *never*."
      },
      {
       "a": [
        "just"
       ],
       "why": "Получилось «только что ездила». Но она не любит самолёты: *never*."
      }
     ],
     "pick": {
      "4": "*travelled* стоит верно: travel → travelled. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "I have ever seen a real tiger. I'd love to!",
      "bad": 2,
      "fix": [
       "never"
      ],
      "opts": [
       "never",
       "yet",
       "just"
      ],
      "why": "«Очень хочу увидеть» — значит, *никогда* не видел: *I have never seen*.",
      "wrong": [
       {
        "a": [
         "yet"
        ],
        "why": "*yet* ставят в конце отрицания, а не перед seen. Здесь — *never*."
       },
       {
        "a": [
         "just"
        ],
        "why": "Получилось «только что видел». Но человек только мечтает: *never*."
       }
      ],
      "pick": {
       "3": "*seen* стоит верно: see — saw — seen. Ошибка в слове перед ним."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Открытка с каникул",
   "hint": "Слова-спутники: ever, never, already, just, yet. Осторожно с похожими словами!",
   "items": [
    {
     "task": "Нажми на все слова-спутники Present Perfect: ever, never, already, just, yet.",
     "text": "We are in London! We have already seen Big Ben. I have never been on a boat before. Dad has just bought ice cream for everyone. We haven't visited the Tower yet.",
     "ok": [
      6,
      12,
      20,
      31
     ],
     "notes": {
      "6": "*already* — «уже».",
      "12": "*never* — «никогда».",
      "20": "*just* — «только что».",
      "31": "*yet* — «ещё не», в конце.",
      "17": "*before* — «раньше». Не из нашего списка.",
      "25": "*everyone* — «все». Похоже на ever, но это другое слово.",
      "7": "*seen* — это 3-я форма глагола, а не слово-спутник."
     },
     "why": "Слова-спутники здесь: already, never, just, yet.",
     "retry": {
      "task": "Нажми на все слова-спутники Present Perfect: ever, never, already, just, yet.",
      "text": "Our trip to the lake is great! We have already put up the tent. My brother has never slept in a tent before. Mum has just made dinner for everybody. We haven't swum in the lake yet.",
      "ok": [
       9,
       17,
       25,
       36
      ],
      "notes": {
       "9": "*already* — «уже».",
       "17": "*never* — «никогда».",
       "25": "*just* — «только что».",
       "36": "*yet* — «ещё не», в конце.",
       "22": "*before* — «раньше». Не из нашего списка.",
       "29": "*everybody* — «все». Похоже на ever, но это другое слово.",
       "6": "*great* — «отличный». Не слово-спутник."
      },
      "why": "Слова-спутники здесь: already, never, just, yet."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Подумай, где стоит каждое слово: между have и 3-й формой или в конце.",
   "items": [
    {
     "q": "Три слова стоят между have / has и 3-й формой. Какое слово ставят в конце?",
     "cards": [
      {
       "t": "already",
       "why": "have *already* seen — между have и V3. Подходит."
      },
      {
       "t": "just",
       "why": "has *just* left — между has и V3. Подходит."
      },
      {
       "t": "never",
       "why": "have *never* been — между have и V3. Подходит."
      },
      {
       "t": "yet",
       "ok": true,
       "why": "*yet* ставят в самом конце: haven't seen it *yet*. Поэтому оно лишнее."
      }
     ],
     "why": "already, just, never — между have и V3; yet — в конце отрицания.",
     "retry": {
      "q": "Три слова подходят в пропуск: I have ___ seen a whale. Какое — нет?",
      "cards": [
       {
        "t": "never",
        "why": "I have *never* seen a whale. — Я никогда не видел кита. Подходит."
       },
       {
        "t": "already",
        "why": "I have *already* seen a whale. — Я уже видел кита. Подходит."
       },
       {
        "t": "just",
        "why": "I have *just* seen a whale! — Я только что видел кита! Подходит."
       },
       {
        "t": "yet",
        "ok": true,
        "why": "*yet* не ставят перед 3-й формой, и в утверждении его не бывает: haven't seen it *yet*. Поэтому оно лишнее."
       }
      ],
      "why": "never, already, just — между have и V3; yet — в конце отрицания."
     }
    }
   ]
  }
 ]
};
