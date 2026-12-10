/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-pp-already-just-yet",
 "grade": 7,
 "group": "10+",
 "module": "Module 6 · Having fun",
 "topic": "Present Perfect",
 "title": "Present Perfect: already / just / yet",
 "video": "10+/Present Perfect already, just, yet+summer camp.mp4",
 "memo": {
  "rule": "Present Perfect: *have / has + V3* (3-я форма глагола). Маленькие слова *already*, *just*, *yet* говорят, *когда* это случилось, — и у каждого своё место.",
  "table": {
   "head": [
    "Слово",
    "Где стоит",
    "Пример"
   ],
   "rows": [
    [
     "{p:already}\n«уже»",
     "в утверждении:\nмежду have/has и V3",
     "We have {p:already} put up the tent.\nМы уже поставили палатку."
    ],
    [
     "{p:just}\n«только что»",
     "в утверждении:\nмежду have/has и V3",
     "The bus has {p:just} arrived.\nАвтобус только что пришёл."
    ],
    [
     "{p:yet}\n«уже?»",
     "в вопросе:\nв самом *конце*",
     "Have you unpacked {p:yet}?\nТы уже распаковал вещи?"
    ],
    [
     "{p:yet}\n«ещё не»",
     "в отрицании:\nв самом *конце*",
     "I {r:haven't} unpacked {p:yet}.\nЯ ещё не распаковал вещи."
    ],
    [
     "{p:ever}\n«когда-нибудь»",
     "в вопросе:\nперед V3",
     "Have you {p:ever} ridden a horse?\nТы когда-нибудь катался на лошади?"
    ]
   ]
  },
  "tables": [
   {
    "title": "have или has?",
    "head": [
     "",
     "I / you / we / they",
     "he / she / it"
    ],
    "rows": [
     [
      "{g:+}",
      "We *have* just won.\nМы только что выиграли.",
      "Kate {b:has} just won.\nКейт только что выиграла."
     ],
     [
      "{r:−}",
      "We *haven't* seen it yet.\nМы ещё этого не видели.",
      "Dan {b:hasn't} seen it yet.\nДэн ещё этого не видел."
     ],
     [
      "{p:?}",
      "*Have* you written yet?\nТы уже написал?",
      "{b:Has} Lucy written yet?\nЛюси уже написала?"
     ]
    ]
   },
   {
    "title": "После have / has — только V3",
    "head": [
     "Глагол",
     "{r:V2 — не сюда}",
     "{g:V3 — после have}"
    ],
    "rows": [
     [
      "finish\nзакончить",
      "finished",
      "{g:finished}"
     ],
     [
      "go\nидти",
      "{r:went}",
      "{g:gone}"
     ],
     [
      "see\nвидеть",
      "{r:saw}",
      "{g:seen}"
     ],
     [
      "swim\nплавать",
      "{r:swam}",
      "{g:swum}"
     ],
     [
      "write\nписать",
      "{r:wrote}",
      "{g:written}"
     ],
     [
      "break\nломать",
      "{r:broke}",
      "{g:broken}"
     ],
     [
      "do\nделать",
      "{r:did}",
      "{g:done}"
     ],
     [
      "win\nвыигрывать",
      "won",
      "{g:won}"
     ],
     [
      "buy\nпокупать",
      "bought",
      "{g:bought}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I haven't packed my bag already.",
    "good": "I haven't packed my bag yet.",
    "why": "В отрицании — *yet*, а не already."
   },
   {
    "bad": "Tom has yet left the camp.",
    "good": "Tom has just left the camp.",
    "why": "*yet* не бывает в утверждении."
   },
   {
    "bad": "We have just swam in the lake.",
    "good": "We have just swum in the lake.",
    "why": "После have — V3: swim — swam — *swum*."
   }
  ],
  "remember": "*already* и *just* — в середине: have {p:just} V3. *yet* — только в вопросе или в отрицании, и всегда в *конце*. «Ещё нет» — *Not yet.*",
  "note": "*already* в вопросе — это удивление: Have you already finished?! — Ты что, уже закончил?! Обычный вопрос «уже?» — с *yet*.",
  "examples": [
   {
    "en": "We've already put up the tent.",
    "ru": "Мы уже поставили палатку."
   },
   {
    "en": "Kate has just come back from the lake.",
    "ru": "Кейт только что вернулась с озера."
   },
   {
    "en": "Have you sent a postcard to Grandma yet?",
    "ru": "Ты уже отправил открытку бабушке?"
   },
   {
    "en": "I haven't tried rock climbing yet.",
    "ru": "Я ещё не пробовал скалолазание."
   },
   {
    "en": "Have you already finished? You only started five minutes ago!",
    "ru": "Ты что, уже закончил? Ты же начал всего пять минут назад!"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Что значит? Выбери перевод",
   "hint": "*already* — «уже», *just* — «только что», *yet* в вопросе — «уже?», в отрицании — «ещё не».",
   "items": [
    {
     "q": "We've just finished the project.",
     "opts": [
      {
       "t": "Мы только что закончили проект.",
       "ok": true,
       "why": "*just* — «только что»."
      },
      {
       "t": "Мы уже закончили проект.",
       "why": "«Уже» — это *already*. А *just* — «только что»."
      },
      {
       "t": "Мы ещё не закончили проект.",
       "why": "Здесь нет отрицания (haven't), так что «ещё не» не подходит."
      }
     ],
     "retry": {
      "q": "We've just packed our bags.",
      "opts": [
       {
        "t": "Мы только что собрали сумки.",
        "ok": true,
        "why": "*just* — «только что»."
       },
       {
        "t": "Мы уже собрали сумки.",
        "why": "«Уже» — это *already*. А *just* — «только что»."
       },
       {
        "t": "Мы ещё не собрали сумки.",
        "why": "Здесь нет отрицания (haven't), так что «ещё не» не подходит."
       }
      ]
     }
    },
    {
     "q": "Have you finished the project yet?",
     "opts": [
      {
       "t": "Вы уже закончили проект?",
       "ok": true,
       "why": "*yet* в вопросе — «уже?»."
      },
      {
       "t": "Вы только что закончили проект?",
       "why": "«Только что» — это *just*. А *yet* в вопросе — «уже?»."
      },
      {
       "t": "Вы ещё не закончили проект?",
       "why": "В английском вопросе нет not, значит это просто «уже?», а не «ещё не»."
      }
     ],
     "retry": {
      "q": "Have you packed your bags yet?",
      "opts": [
       {
        "t": "Вы уже собрали сумки?",
        "ok": true,
        "why": "*yet* в вопросе — «уже?»."
       },
       {
        "t": "Вы только что собрали сумки?",
        "why": "«Только что» — это *just*. А *yet* в вопросе — «уже?»."
       },
       {
        "t": "Вы ещё не собрали сумки?",
        "why": "В английском вопросе нет not, значит это просто «уже?», а не «ещё не»."
       }
      ]
     }
    },
    {
     "q": "We haven't finished the project yet.",
     "opts": [
      {
       "t": "Мы ещё не закончили проект.",
       "ok": true,
       "why": "*haven't … yet* — «ещё не»."
      },
      {
       "t": "Мы уже закончили проект.",
       "why": "*haven't* — это отрицание, так что не «уже», а «ещё не»."
      },
      {
       "t": "Мы только что закончили проект.",
       "why": "*haven't* — это отрицание, а «только что» — это *just* в утверждении."
      }
     ],
     "retry": {
      "q": "We haven't packed our bags yet.",
      "opts": [
       {
        "t": "Мы ещё не собрали сумки.",
        "ok": true,
        "why": "*haven't … yet* — «ещё не»."
       },
       {
        "t": "Мы уже собрали сумки.",
        "why": "*haven't* — это отрицание, так что не «уже», а «ещё не»."
       },
       {
        "t": "Мы только что собрали сумки.",
        "why": "*haven't* — это отрицание, а «только что» — это *just* в утверждении."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "already или yet?",
   "hint": "*yet* — в вопросах и отрицаниях, в конце. *already* — в утверждениях (и в вопросе-удивлении), между have/has и V3.",
   "items": [
    {
     "q": "I haven't sent a postcard to my grandparents ___.",
     "opts": [
      {
       "t": "yet",
       "ok": true,
       "why": "Отрицание (*haven't*) — значит *yet*, в конце: «ещё не отправил»."
      },
      {
       "t": "already",
       "why": "*already* — для утверждений. В отрицании (haven't) говорим *yet*."
      }
     ],
     "retry": {
      "q": "We haven't seen the dolphins ___.",
      "opts": [
       {
        "t": "yet",
        "ok": true,
        "why": "Отрицание (*haven't*) — значит *yet*, в конце: «ещё не видели»."
       },
       {
        "t": "already",
        "why": "*already* — для утверждений. В отрицании (haven't) говорим *yet*."
       }
      ]
     }
    },
    {
     "q": "It's only nine o'clock, but the children have ___ put up their tents.",
     "opts": [
      {
       "t": "already",
       "ok": true,
       "why": "Утверждение, и всё случилось раньше, чем ждали, — *already*, между have и V3."
      },
      {
       "t": "yet",
       "why": "*yet* не бывает в утвердительных предложениях и не ставится между have и V3."
      }
     ],
     "retry": {
      "q": "It's only Monday, but Tom has ___ spent all his pocket money.",
      "opts": [
       {
        "t": "already",
        "ok": true,
        "why": "Утверждение, и всё случилось раньше, чем ждали, — *already*, между has и V3."
       },
       {
        "t": "yet",
        "why": "*yet* не бывает в утвердительных предложениях и не ставится между has и V3."
       }
      ]
     }
    },
    {
     "q": "Has Nick ___ packed his rucksack? He got up two minutes ago!",
     "opts": [
      {
       "t": "already",
       "ok": true,
       "why": "Мы удивляемся, что так быстро, — в вопросе это *already*, между has и V3."
      },
      {
       "t": "yet",
       "why": "*yet* ставится в конце вопроса, а не перед V3. И здесь удивление — это *already*."
      }
     ],
     "retry": {
      "q": "Have you ___ read the whole book? You only got it this morning!",
      "opts": [
       {
        "t": "already",
        "ok": true,
        "why": "Мы удивляемся, что так быстро, — в вопросе это *already*, между have и V3."
       },
       {
        "t": "yet",
        "why": "*yet* ставится в конце вопроса, а не перед V3. И здесь удивление — это *already*."
       }
      ]
     }
    },
    {
     "q": "— Can we go swimming now? — Not ___. The instructor hasn't arrived yet.",
     "opts": [
      {
       "t": "yet",
       "ok": true,
       "why": "*Not yet* — «ещё нет»: действие ещё не случилось."
      },
      {
       "t": "already",
       "why": "«Not already» не говорят. «Ещё нет» — *not yet*."
      }
     ],
     "retry": {
      "q": "— Have you finished your project? — Not ___. I need one more day.",
      "opts": [
       {
        "t": "yet",
        "ok": true,
        "why": "*Not yet* — «ещё нет»: действие ещё не случилось."
       },
       {
        "t": "already",
        "why": "«Not already» не говорят. «Ещё нет» — *not yet*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "just, yet или ever?",
   "hint": "*just* — «только что», между have/has и V3. *yet* — в вопросах и отрицаниях, в конце. *ever* — «когда-нибудь», в вопросах: Have you ever…?",
   "items": [
    {
     "q": "— Your hair is wet! — Yes, I've ___ come out of the lake.",
     "opts": [
      {
       "t": "just",
       "ok": true,
       "why": "Действие закончилось только что, и результат виден (мокрые волосы), — *just*."
      },
      {
       "t": "yet",
       "why": "*yet* не бывает в утвердительных предложениях — только в вопросах и отрицаниях."
      },
      {
       "t": "ever",
       "why": "*ever* — «когда-либо»: Have you ever…? В утвердительном предложении так не говорят."
      }
     ],
     "retry": {
      "q": "The cake is still warm. Mum has ___ taken it out of the oven.",
      "opts": [
       {
        "t": "just",
        "ok": true,
        "why": "Действие закончилось только что, и результат виден (пирог ещё тёплый), — *just*."
       },
       {
        "t": "yet",
        "why": "*yet* не бывает в утвердительных предложениях — только в вопросах и отрицаниях."
       },
       {
        "t": "ever",
        "why": "*ever* — «когда-либо»: Have you ever…? В утвердительном предложении так не говорят."
       }
      ]
     }
    },
    {
     "q": "Hurry up! The bus has ___ arrived, and everyone is getting on.",
     "opts": [
      {
       "t": "just",
       "ok": true,
       "why": "Автобус подошёл только что — *just*."
      },
      {
       "t": "yet",
       "why": "*yet* не бывает в утвердительных предложениях — только в вопросах и отрицаниях."
      },
      {
       "t": "ever",
       "why": "*ever* — «когда-либо»: Have you ever…? В утвердительном предложении так не говорят."
      }
     ],
     "retry": {
      "q": "Shh! The concert has ___ started.",
      "opts": [
       {
        "t": "just",
        "ok": true,
        "why": "Концерт начался только что — *just*."
       },
       {
        "t": "yet",
        "why": "*yet* не бывает в утвердительных предложениях — только в вопросах и отрицаниях."
       },
       {
        "t": "ever",
        "why": "*ever* — «когда-либо»: Have you ever…? В утвердительном предложении так не говорят."
       }
      ]
     }
    },
    {
     "q": "Have you made any new friends at the camp ___?",
     "opts": [
      {
       "t": "yet",
       "ok": true,
       "why": "Вопрос «уже?» — *yet* в конце."
      },
      {
       "t": "just",
       "why": "*just* — «только что», и стоит оно между have и V3, а не в конце."
      },
      {
       "t": "ever",
       "why": "*ever* ставится перед V3 (Have you ever…?) и значит «когда-нибудь в жизни». Здесь спрашивают «уже?» — это *yet*."
      }
     ],
     "retry": {
      "q": "Has Anna written to her parents ___?",
      "opts": [
       {
        "t": "yet",
        "ok": true,
        "why": "Вопрос «уже?» — *yet* в конце."
       },
       {
        "t": "just",
        "why": "*just* — «только что», и стоит оно между has и V3, а не в конце."
       },
       {
        "t": "ever",
        "why": "*ever* ставится перед V3 (Has she ever…?) и значит «когда-нибудь в жизни». Здесь спрашивают «уже?» — это *yet*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Поставь слово в скобках на место",
   "say": "Перепиши предложение целиком.",
   "hint": "*already* и *just* — между have/has и V3. *yet* — в конце.",
   "items": [
    {
     "src": "We have finished breakfast. (just)",
     "answers": [
      "We have just finished breakfast.",
      "We've just finished breakfast."
     ],
     "why": "*just* — между have и V3.",
     "wrong": [
      {
       "a": [
        "We just have finished breakfast.",
        "We have finished breakfast just."
       ],
       "why": "*just* стоит не там: его место — между have и V3."
      }
     ],
     "other": "Слово стоит не на своём месте: *already* и *just* — между have/has и V3, *yet* — в конце.",
     "retry": {
      "src": "Max has scored a goal. (just)",
      "answers": [
       "Max has just scored a goal.",
       "Max's just scored a goal."
      ],
      "why": "*just* — между has и V3.",
      "wrong": [
       {
        "a": [
         "Max just has scored a goal.",
         "Max has scored a goal just."
        ],
        "why": "*just* стоит не там: его место — между has и V3."
       }
      ],
      "other": "Слово стоит не на своём месте: *already* и *just* — между have/has и V3, *yet* — в конце."
     }
    },
    {
     "src": "Have you unpacked your suitcase? (yet)",
     "answers": [
      "Have you unpacked your suitcase yet?"
     ],
     "why": "*yet* в вопросе — в самом конце.",
     "wrong": [
      {
       "a": [
        "Have you yet unpacked your suitcase?",
        "Have yet you unpacked your suitcase?"
       ],
       "why": "*yet* не ставится в середину — только в конец."
      }
     ],
     "other": "Слово стоит не на своём месте: *already* и *just* — между have/has и V3, *yet* — в конце.",
     "retry": {
      "src": "Has the bus left? (yet)",
      "answers": [
       "Has the bus left yet?"
      ],
      "why": "*yet* в вопросе — в самом конце.",
      "wrong": [
       {
        "a": [
         "Has the bus yet left?",
         "Has yet the bus left?"
        ],
        "why": "*yet* не ставится в середину — только в конец."
       }
      ],
      "other": "Слово стоит не на своём месте: *already* и *just* — между have/has и V3, *yet* — в конце."
     }
    },
    {
     "src": "I have booked the tickets. (already)",
     "answers": [
      "I have already booked the tickets.",
      "I've already booked the tickets.",
      "I have booked the tickets already.",
      "I've booked the tickets already."
     ],
     "why": "*already* обычно ставим между have и V3 (можно и в конце).",
     "wrong": [
      {
       "a": [
        "I have booked already the tickets."
       ],
       "why": "*already* не встаёт между глаголом и тем, что после него. Место — между have и V3."
      }
     ],
     "other": "Слово стоит не на своём месте: *already* и *just* — между have/has и V3, *yet* — в конце.",
     "retry": {
      "src": "She has seen this film. (already)",
      "answers": [
       "She has already seen this film.",
       "She's already seen this film.",
       "She has seen this film already.",
       "She's seen this film already."
      ],
      "why": "*already* обычно ставим между has и V3 (можно и в конце).",
      "wrong": [
       {
        "a": [
         "She has seen already this film."
        ],
        "why": "*already* не встаёт между глаголом и тем, что после него. Место — между has и V3."
       }
      ],
      "other": "Слово стоит не на своём месте: *already* и *just* — между have/has и V3, *yet* — в конце."
     }
    },
    {
     "src": "They haven't put up the tent. (yet)",
     "answers": [
      "They haven't put up the tent yet.",
      "They have not put up the tent yet.",
      "They haven't put the tent up yet.",
      "They have not put the tent up yet.",
      "They haven't yet put up the tent.",
      "They have not yet put up the tent."
     ],
     "why": "Отрицание + *yet* в конце: «ещё не поставили». (Вариант haven't yet put up тоже верный, но книжный — обычно yet ставят в конец.)",
     "wrong": [
      {
       "a": [
        "They haven't put yet up the tent."
       ],
       "why": "*yet* не разрывает put up — его место в самом конце предложения."
      }
     ],
     "other": "Слово стоит не на своём месте: *already* и *just* — между have/has и V3, *yet* — в конце.",
     "retry": {
      "src": "We haven't visited the castle. (yet)",
      "answers": [
       "We haven't visited the castle yet.",
       "We have not visited the castle yet.",
       "We haven't yet visited the castle.",
       "We have not yet visited the castle."
      ],
      "why": "Отрицание + *yet* в конце: «ещё не были». (Вариант haven't yet visited тоже верный, но книжный — обычно yet ставят в конец.)",
      "wrong": [
       {
        "a": [
         "We haven't visited yet the castle."
        ],
        "why": "*yet* не встаёт между глаголом и тем, что после него, — его место в самом конце предложения."
       }
      ],
      "other": "Слово стоит не на своём месте: *already* и *just* — между have/has и V3, *yet* — в конце."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Вопрос: *Have/Has* + кто + V3 … *yet*? Утверждение: кто + have/has + *already/just* + V3.",
   "items": [
    {
     "ru": "Вы уже купили билеты?",
     "words": [
      "have",
      "you",
      "bought",
      "the",
      "tickets",
      "yet"
     ],
     "answer": "Have you bought the tickets yet?",
     "why": "Вопрос: Have + you + V3 …, *yet* — в конце.",
     "wrong": [
      {
       "a": "you have bought the tickets yet",
       "why": "В вопросе *have* стоит перед you."
      },
      {
       "a": "have you yet bought the tickets",
       "why": "*yet* ставится в конец, а не перед V3."
      }
     ],
     "retry": {
      "ru": "Сэм уже позвонил родителям?",
      "words": [
       "has",
       "Sam",
       "called",
       "his",
       "parents",
       "yet"
      ],
      "answer": "Has Sam called his parents yet?",
      "why": "Вопрос: Has + Sam + V3 …, *yet* — в конце.",
      "wrong": [
       {
        "a": "Sam has called his parents yet",
        "why": "В вопросе *has* стоит перед Sam."
       },
       {
        "a": "has Sam yet called his parents",
        "why": "*yet* ставится в конец, а не перед V3."
       }
      ]
     }
    },
    {
     "ru": "Она уже каталась на лошади.",
     "words": [
      "she",
      "has",
      "already",
      "ridden",
      "a",
      "horse"
     ],
     "answer": "She has already ridden a horse.",
     "alt": [
      "She has ridden a horse already."
     ],
     "why": "*already* — между has и V3 (ridden).",
     "wrong": [
      {
       "a": "she already has ridden a horse",
       "why": "*already* ставится после has, перед V3."
      }
     ],
     "retry": {
      "ru": "Мы уже попробовали скалолазание.",
      "words": [
       "we",
       "have",
       "already",
       "tried",
       "rock",
       "climbing"
      ],
      "answer": "We have already tried rock climbing.",
      "alt": [
       "We have tried rock climbing already."
      ],
      "why": "*already* — между have и V3 (tried).",
      "wrong": [
       {
        "a": "we already have tried rock climbing",
        "why": "*already* ставится после have, перед V3."
       }
      ]
     }
    },
    {
     "ru": "Фильм только что начался.",
     "words": [
      "the",
      "film",
      "has",
      "just",
      "started"
     ],
     "answer": "The film has just started.",
     "why": "*just* — между has и V3.",
     "wrong": [
      {
       "a": "the film just has started",
       "why": "*just* ставится после has, перед V3."
      },
      {
       "a": "the film has started just",
       "why": "*just* не ставится в конец — его место между has и V3."
      }
     ],
     "retry": {
      "ru": "Мальчики только что вернулись.",
      "words": [
       "the",
       "boys",
       "have",
       "just",
       "come",
       "back"
      ],
      "answer": "The boys have just come back.",
      "why": "*just* — между have и V3.",
      "wrong": [
       {
        "a": "the boys just have come back",
        "why": "*just* ставится после have, перед V3."
       },
       {
        "a": "the boys have come back just",
        "why": "*just* не ставится в конец — его место между have и V3."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь глагол в Present Perfect",
   "say": "Впиши have/has, слово из скобок и V3.",
   "hint": "have/has + already/just + V3. Отрицание: haven't/hasn't + V3. Вопрос: Have/Has + кто + V3?",
   "items": [
    {
     "q": "Kate ___ (just / win) the race! Let's go and say well done.",
     "answers": [
      "has just won",
      "'s just won"
     ],
     "why": "Kate — она, значит *has*; win — won — *won*.",
     "wrong": [
      {
       "a": [
        "has just win",
        "has just winned"
       ],
       "why": "Нужна 3-я форма: win — won — *won*."
      },
      {
       "a": [
        "have just won"
       ],
       "why": "Kate — она (she), поэтому *has*, а не have."
      },
      {
       "a": [
        "just has won",
        "has won just"
       ],
       "why": "*just* стоит между has и V3."
      }
     ],
     "retry": {
      "q": "Oh no! Dan ___ (just / break) his glasses.",
      "answers": [
       "has just broken",
       "'s just broken"
      ],
      "why": "Dan — он, значит *has*; break — broke — *broken*.",
      "wrong": [
       {
        "a": [
         "has just broke",
         "has just breaked"
        ],
        "why": "Нужна 3-я форма: break — broke — *broken*."
       },
       {
        "a": [
         "have just broken"
        ],
        "why": "Dan — он (he), поэтому *has*, а не have."
       },
       {
        "a": [
         "just has broken",
         "has broken just"
        ],
        "why": "*just* стоит между has и V3."
       }
      ]
     }
    },
    {
     "q": "I ___ (not / swim) in the lake yet. The water is too cold.",
     "answers": [
      "haven't swum",
      "have not swum"
     ],
     "why": "Отрицание: haven't + V3. swim — swam — *swum*.",
     "wrong": [
      {
       "a": [
        "haven't swam",
        "have not swam"
       ],
       "why": "*swam* — 2-я форма (Past Simple). После have нужна 3-я: *swum*."
      },
      {
       "a": [
        "haven't swimmed",
        "have not swimmed"
       ],
       "why": "swim — неправильный глагол: swim — swam — *swum*."
      },
      {
       "a": [
        "hasn't swum",
        "has not swum"
       ],
       "why": "С *I* — have: I haven't."
      }
     ],
     "retry": {
      "q": "We ___ (not / see) the waterfall yet.",
      "answers": [
       "haven't seen",
       "have not seen"
      ],
      "why": "Отрицание: haven't + V3. see — saw — *seen*.",
      "wrong": [
       {
        "a": [
         "haven't saw",
         "have not saw"
        ],
        "why": "*saw* — 2-я форма (Past Simple). После have нужна 3-я: *seen*."
       },
       {
        "a": [
         "haven't seed",
         "have not seed"
        ],
        "why": "see — неправильный глагол: see — saw — *seen*."
       },
       {
        "a": [
         "hasn't seen",
         "has not seen"
        ],
        "why": "С *we* — have: we haven't."
       }
      ]
     }
    },
    {
     "q": "— ___ (you / write) to your grandma yet? — No, I'll do it tonight.",
     "answers": [
      "Have you written"
     ],
     "why": "Вопрос: *Have* + you + V3. write — wrote — *written*.",
     "wrong": [
      {
       "a": [
        "Have you wrote"
       ],
       "why": "*wrote* — 2-я форма. После have нужна 3-я: *written*."
      },
      {
       "a": [
        "Has you written"
       ],
       "why": "С *you* — have."
      },
      {
       "a": [
        "You have written"
       ],
       "why": "В вопросе *have* стоит перед you."
      }
     ],
     "retry": {
      "q": "— ___ (Lucy / buy) any souvenirs yet? — Yes, she has. She's bought a T-shirt.",
      "answers": [
       "Has Lucy bought"
      ],
      "why": "Вопрос: *Has* + Lucy + V3. buy — bought — *bought*.",
      "wrong": [
       {
        "a": [
         "Has Lucy buyed",
         "Has Lucy buy"
        ],
        "why": "buy — неправильный глагол: buy — bought — *bought*."
       },
       {
        "a": [
         "Have Lucy bought"
        ],
        "why": "Lucy — она (she), поэтому *has*."
       },
       {
        "a": [
         "Lucy has bought"
        ],
        "why": "В вопросе *has* стоит перед Lucy."
       }
      ]
     }
    },
    {
     "q": "We ___ (already / visit) the museum, so let's go to the beach today.",
     "answers": [
      "have already visited",
      "'ve already visited"
     ],
     "why": "We — значит *have*; *already* — между have и V3.",
     "wrong": [
      {
       "a": [
        "have visited already"
       ],
       "why": "*already* не встаёт между глаголом и тем, что после него (the museum). Место — между have и V3."
      },
      {
       "a": [
        "has already visited"
       ],
       "why": "С *we* — have."
      },
      {
       "a": [
        "already have visited"
       ],
       "why": "*already* ставится после have, перед V3."
      }
     ],
     "retry": {
      "q": "My brother ___ (already / do) his homework, so he can play now.",
      "answers": [
       "has already done",
       "'s already done"
      ],
      "why": "Brother — он, значит *has*; do — did — *done*.",
      "wrong": [
       {
        "a": [
         "has already did"
        ],
        "why": "*did* — 2-я форма. После has нужна 3-я: *done*."
       },
       {
        "a": [
         "have already done"
        ],
        "why": "My brother — он (he), поэтому *has*."
       },
       {
        "a": [
         "has done already"
        ],
        "why": "*already* не встаёт между глаголом и тем, что после него. Место — между has и V3."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "already/just — между have/has и V3; yet — в вопросах и отрицаниях, в конце; после have/has — 3-я форма глагола.",
   "items": [
    {
     "s": "I haven't packed my bag already.",
     "bad": 5,
     "fix": [
      "yet"
     ],
     "why": "В отрицании — *yet*: «ещё не собрал».",
     "wrong": [
      {
       "a": [
        "just"
       ],
       "why": "*just* — для утверждений, и в конце оно не стоит."
      }
     ],
     "retry": {
      "s": "We haven't had dinner already.",
      "bad": 4,
      "fix": [
       "yet"
      ],
      "why": "В отрицании — *yet*: «ещё не ужинали».",
      "wrong": [
       {
        "a": [
         "just"
        ],
        "why": "*just* — для утверждений, и в конце оно не стоит."
       }
      ]
     }
    },
    {
     "s": "We have just swam in the lake.",
     "bad": 3,
     "fix": [
      "swum"
     ],
     "why": "После have — 3-я форма: swim — swam — *swum*.",
     "wrong": [
      {
       "a": [
        "swim",
        "swimmed"
       ],
       "why": "Нужна 3-я форма: swim — swam — *swum*."
      }
     ],
     "retry": {
      "s": "She has just went to the shop.",
      "bad": 3,
      "fix": [
       "gone"
      ],
      "why": "После has — 3-я форма: go — went — *gone*.",
      "wrong": [
       {
        "a": [
         "go",
         "goed"
        ],
        "why": "Нужна 3-я форма: go — went — *gone*."
       }
      ]
     }
    },
    {
     "s": "Has he finish his lunch yet?",
     "bad": 2,
     "fix": [
      "finished"
     ],
     "why": "После has — V3: finish → *finished*.",
     "wrong": [
      {
       "a": [
        "finishes"
       ],
       "why": "После has нужна 3-я форма: *finished*."
      }
     ],
     "retry": {
      "s": "Have they visit the castle yet?",
      "bad": 2,
      "fix": [
       "visited"
      ],
      "why": "После have — V3: visit → *visited*.",
      "wrong": [
       {
        "a": [
         "visits"
        ],
        "why": "После have нужна 3-я форма: *visited*."
       }
      ]
     }
    },
    {
     "s": "Tom has yet left the camp.",
     "bad": 2,
     "fix": [
      "just",
      "already",
      "never"
     ],
     "why": "*yet* не бывает в утверждениях. Подойдёт *just* («только что») или *already* («уже»); по смыслу возможно и never («никогда»).",
     "wrong": [
      {
       "a": [
        "ever"
       ],
       "why": "*ever* — для вопросов (Have you ever…?), в утверждении так не говорят."
      }
     ],
     "retry": {
      "s": "My sister has yet learnt to dive.",
      "bad": 3,
      "fix": [
       "already",
       "just",
       "never"
      ],
      "why": "*yet* не бывает в утверждениях. Подойдёт *already* («уже») или *just* («только что»); по смыслу возможно и never («никогда»).",
      "wrong": [
       {
        "a": [
         "ever"
        ],
        "why": "*ever* — для вопросов (Has she ever…?), в утверждении так не говорят."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сделай отрицание или вопрос с yet",
   "hint": "Отрицание: haven't/hasn't + V3 … *yet*. Вопрос: *Have/Has* + кто + V3 … *yet*?",
   "items": [
    {
     "src": "The children have had lunch.",
     "answers": [
      "The children haven't had lunch yet.",
      "The children have not had lunch yet."
     ],
     "why": "haven't + V3, *yet* — в конце.",
     "task": "Отрицание с *yet*",
     "wrong": [
      {
       "a": [
        "The children haven't had lunch already."
       ],
       "why": "В отрицании — *yet*, а не already."
      },
      {
       "a": [
        "The children haven't have lunch yet."
       ],
       "why": "После haven't — 3-я форма: *had*."
      },
      {
       "a": [
        "The children hasn't had lunch yet."
       ],
       "why": "The children — они, поэтому *haven't*."
      }
     ],
     "retry": {
      "src": "Mike has found his torch.",
      "answers": [
       "Mike hasn't found his torch yet.",
       "Mike has not found his torch yet."
      ],
      "why": "hasn't + V3, *yet* — в конце.",
      "task": "Отрицание с *yet*",
      "wrong": [
       {
        "a": [
         "Mike hasn't found his torch already."
        ],
        "why": "В отрицании — *yet*, а не already."
       },
       {
        "a": [
         "Mike hasn't find his torch yet."
        ],
        "why": "После hasn't — 3-я форма: *found*."
       },
       {
        "a": [
         "Mike haven't found his torch yet."
        ],
        "why": "Mike — он, поэтому *hasn't*."
       }
      ]
     }
    },
    {
     "src": "Anna has sent the photos.",
     "answers": [
      "Has Anna sent the photos yet?"
     ],
     "why": "*Has* — перед Anna, *yet* — в конце.",
     "task": "Вопрос с *yet*",
     "wrong": [
      {
       "a": [
        "Anna has sent the photos yet?"
       ],
       "why": "В вопросе *has* стоит на первом месте."
      },
      {
       "a": [
        "Have Anna sent the photos yet?"
       ],
       "why": "Anna — она, поэтому *Has*."
      },
      {
       "a": [
        "Has Anna sent the photos already?"
       ],
       "why": "Так спрашивают с удивлением. Обычный вопрос «уже?» — с *yet*."
      }
     ],
     "retry": {
      "src": "Your friends have arrived.",
      "answers": [
       "Have your friends arrived yet?"
      ],
      "why": "*Have* — перед your friends, *yet* — в конце.",
      "task": "Вопрос с *yet*",
      "wrong": [
       {
        "a": [
         "Your friends have arrived yet?"
        ],
        "why": "В вопросе *have* стоит на первом месте."
       },
       {
        "a": [
         "Has your friends arrived yet?"
        ],
        "why": "Friends — их много, поэтому *Have*."
       }
      ]
     }
    },
    {
     "src": "You have tidied your room.",
     "answers": [
      "Have you tidied your room yet?"
     ],
     "why": "*Have* — перед you, *yet* — в конце.",
     "task": "Вопрос с *yet*",
     "wrong": [
      {
       "a": [
        "You have tidied your room yet?"
       ],
       "why": "В вопросе *have* стоит на первом месте."
      },
      {
       "a": [
        "Have you tidy your room yet?"
       ],
       "why": "После have — 3-я форма: *tidied*."
      }
     ],
     "retry": {
      "src": "The guide has told you the plan.",
      "answers": [
       "Has the guide told you the plan yet?"
      ],
      "why": "*Has* — перед the guide, *yet* — в конце.",
      "task": "Вопрос с *yet*",
      "wrong": [
       {
        "a": [
         "The guide has told you the plan yet?"
        ],
        "why": "В вопросе *has* стоит на первом месте."
       },
       {
        "a": [
         "Has the guide tell you the plan yet?"
        ],
        "why": "После has — 3-я форма: *told*."
       }
      ]
     }
    }
   ]
  }
 ]
};
