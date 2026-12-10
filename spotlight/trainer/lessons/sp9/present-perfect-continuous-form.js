/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-present-perfect-continuous-form",
 "grade": 9,
 "group": "10+",
 "module": "Module 1 · Celebrations",
 "topic": "Present Perfect Continuous",
 "title": "Present Perfect Continuous: have / has been + V-ing",
 "video": "10+/10+/Present Perfect vs Present Perfect Continuous/Present Perfect vs Present Perfect Continuous 06.11.mp4",
 "memo": {
  "rule": "Present Perfect Continuous — «делаю какое-то время, и это длится до сих пор». Форма всегда из трёх частей: {g:have / has} + {b:been} + глагол с {o:-ing}.",
  "table": {
   "head": [
    "",
    "I, you, we, they",
    "he, she, it"
   ],
   "rows": [
    [
     "{g:+}",
     "We {g:have} {b:been} decorat{o:ing} the hall.\nМы украшаем зал.",
     "Mum {g:has} {b:been} bak{o:ing} since nine.\nМама печёт с девяти."
    ],
    [
     "{r:−}",
     "They {r:haven't} {b:been} sleep{o:ing} well.\nОни плохо спят.",
     "He {r:hasn't} {b:been} help{o:ing}.\nОн не помогает."
    ],
    [
     "?",
     "{g:Have} you {b:been} wait{o:ing} long?\nТы давно ждёшь?",
     "{p:How long} {g:has} she {b:been} danc{o:ing}?\nСколько она уже танцует?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Как пишется -ing",
    "head": [
     "Глагол",
     "Правило",
     "С -ing"
    ],
    "rows": [
     [
      "cook, sing,\nwait",
      "просто + ing",
      "cook{o:ing}, sing{o:ing},\nwait{o:ing}"
     ],
     [
      "dance, make,\ndecorate",
      "*e* на конце убираем",
      "danc{o:ing}, mak{o:ing},\ndecorat{o:ing}"
     ],
     [
      "plan, wrap,\nswim",
      "короткий: гласная + согласная → согласную *удваиваем*",
      "pla{o:nning}, wra{o:pping},\nswi{o:mming}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Grandma have been cooking all day.",
    "good": "Grandma has been cooking all day.",
    "why": "he / she / it (Grandma = she) → *has*."
   },
   {
    "bad": "We have decorating the tree for an hour.",
    "good": "We have been decorating the tree for an hour.",
    "why": "Без *been* нельзя — частей всегда три."
   },
   {
    "bad": "Have been you waiting long?",
    "good": "Have you been waiting long?",
    "why": "В вопросе впереди только *have / has*, *been* — после «кто»."
   }
  ],
  "remember": "Три части, ни одну не пропускай: {g:have / has} + {b:been} + V{o:‑ing}. Меняется только первая: {g:has} — для he / she / it.",
  "note": "Сокращения: I've been, you've been, she's been (= she has been). Отрицание: haven't been / hasn't been. Вопрос: Have / Has + кто + been + V-ing?",
  "examples": [
   {
    "en": "We've been preparing for the festival for two weeks.",
    "ru": "Мы готовимся к фестивалю уже две недели."
   },
   {
    "en": "Dad has been putting up decorations since breakfast.",
    "ru": "Папа развешивает украшения с самого завтрака."
   },
   {
    "en": "The guests haven't been waiting long.",
    "ru": "Гости ждут недолго."
   },
   {
    "en": "How long have you been planning the party?",
    "ru": "Сколько ты уже планируешь праздник?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "Три части: *have / has* + *been* + V-ing. *has* — для he / she / it (и для одного человека по имени), *have* — для I, you, we, they.",
   "items": [
    {
     "q": "Mum ___ the cake for Grandma's birthday since nine o'clock.",
     "opts": [
      {
       "t": "has been baking",
       "ok": true,
       "why": "Mum = she, поэтому *has*; дальше *been* и глагол с -ing: *has been baking*."
      },
      {
       "t": "have been baking",
       "why": "Mum — это she, а с he / she / it нужно *has*, не have."
      },
      {
       "t": "has baking",
       "why": "Пропущено *been*: в Present Perfect Continuous всегда три части — has *been* baking."
      }
     ],
     "retry": {
      "q": "My brother ___ the living room for the party all morning.",
      "opts": [
       {
        "t": "has been decorating",
        "ok": true,
        "why": "My brother = he, поэтому *has*; дальше *been* и глагол с -ing: *has been decorating*."
       },
       {
        "t": "have been decorating",
        "why": "My brother — это he, а с he / she / it нужно *has*, не have."
       },
       {
        "t": "has been decorate",
        "why": "После *been* глагол обязательно с -ing: *decorating* (e на конце убираем)."
       }
      ]
     }
    },
    {
     "q": "We ___ for the school festival for two weeks.",
     "opts": [
      {
       "t": "have been rehearsing",
       "ok": true,
       "why": "We → *have*; потом *been* и глагол с -ing: *have been rehearsing*."
      },
      {
       "t": "has been rehearsing",
       "why": "*has* — только для he / she / it. С we нужно *have*."
      },
      {
       "t": "have been rehearse",
       "why": "После *been* нужен глагол с -ing: *rehearsing* (e на конце убираем)."
      }
     ],
     "retry": {
      "q": "The girls ___ costumes for the carnival since Monday.",
      "opts": [
       {
        "t": "have been making",
        "ok": true,
        "why": "The girls = they → *have*; потом *been* и глагол с -ing: *have been making*."
       },
       {
        "t": "has been making",
        "why": "The girls — это they (их несколько), а с they нужно *have*."
       },
       {
        "t": "have making",
        "why": "Пропущено *been*: частей всегда три — have *been* making."
       }
      ]
     }
    },
    {
     "q": "I ___ invitations all afternoon — my hand hurts!",
     "opts": [
      {
       "t": "have been writing",
       "ok": true,
       "why": "I → *have been*, write теряет e: *writing*."
      },
      {
       "t": "have been writeing",
       "why": "У write на конце немое *e* — перед -ing оно убирается: *writing*."
      },
      {
       "t": "has been writing",
       "why": "С I нужно *have*: I have been writing (сокращённо I've been writing)."
      }
     ],
     "retry": {
      "q": "I ___ my dance for the party all week.",
      "opts": [
       {
        "t": "have been practising",
        "ok": true,
        "why": "I → *have been*, practise теряет e: *practising*."
       },
       {
        "t": "have been practiseing",
        "why": "У practise на конце немое *e* — перед -ing оно убирается: *practising*."
       },
       {
        "t": "has been practising",
        "why": "С I нужно *have*: I have been practising (сокращённо I've been practising)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Праздник на носу",
   "hint": "Present Perfect Continuous — *have / has + been + V-ing*. Ищи *been*: глагол с -ing стоит сразу после него. Не каждое слово на -ing — глагол!",
   "items": [
    {
     "task": "Нажми на все глаголы в Present Perfect Continuous — только на слово с -ing.",
     "text": "It's Saturday morning and our house is very busy. Mum has been cooking since seven. Dad has been putting up the decorations for an hour. My sisters have been wrapping presents all morning. I have finished my card for Grandma.",
     "ok": [
      12,
      18,
      29
     ],
     "notes": {
      "2": "*morning* — «утро». Это существительное, а не глагол, хоть и кончается на -ing.",
      "32": "*morning* — «утро». Это существительное, а не глагол, хоть и кончается на -ing.",
      "35": "*have finished* — это Present Perfect (have + V3), без *been* и без -ing."
     },
     "why": "Present Perfect Continuous: has been *cooking*, has been *putting* up, have been *wrapping*. *morning* — не глагол, *have finished* — другое время.",
     "retry": {
      "task": "Нажми на все глаголы в Present Perfect Continuous — только на слово с -ing.",
      "text": "Our school is ready for the evening concert. The teachers have been planning it since September. Jack has been practising his song every day. The younger children have been making paper lanterns. The head teacher has sent invitations to all the parents.",
      "ok": [
       12,
       19,
       29
      ],
      "notes": {
       "6": "*evening* — «вечер». Это существительное, а не глагол, хоть и кончается на -ing.",
       "36": "*has sent* — это Present Perfect (has + V3), без *been* и без -ing."
      },
      "why": "Present Perfect Continuous: have been *planning*, has been *practising*, have been *making*. *evening* — не глагол, *has sent* — другое время."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "В скобках — глагол. Можно писать полностью (has been dancing) или сокращённо ('s been dancing).",
   "hint": "Форма: *have / has + been + V-ing*. Отрицание: *haven't / hasn't been + V-ing*. Вопрос: *Have / Has* + кто + *been + V-ing*? Помни правила -ing: dance → dancing, plan → planning.",
   "items": [
    {
     "q": "Look at Tom! He ___ (dance) for two hours without a break.",
     "answers": [
      "has been dancing",
      "'s been dancing"
     ],
     "why": "He → *has been*; dance теряет e: *dancing*.",
     "wrong": [
      {
       "a": [
        "has been danceing",
        "'s been danceing"
       ],
       "why": "У dance на конце немое *e* — перед -ing оно убирается: *dancing*."
      },
      {
       "a": [
        "have been dancing"
       ],
       "why": "He — это he / she / it, поэтому *has*, а не have."
      },
      {
       "a": [
        "has danced",
        "has dancing",
        "'s dancing"
       ],
       "why": "Нужны все три части: *has been dancing*."
      }
     ],
     "other": "Нужна форма Present Perfect Continuous: *has been* + глагол с -ing.",
     "retry": {
      "q": "My aunt ___ (decorate) the wedding cake since early morning.",
      "answers": [
       "has been decorating",
       "'s been decorating"
      ],
      "why": "My aunt = she → *has been*; decorate теряет e: *decorating*.",
      "wrong": [
       {
        "a": [
         "has been decorateing",
         "'s been decorateing"
        ],
        "why": "У decorate на конце немое *e* — перед -ing оно убирается: *decorating*."
       },
       {
        "a": [
         "have been decorating"
        ],
        "why": "My aunt — это she, поэтому *has*, а не have."
       },
       {
        "a": [
         "has decorated",
         "has decorating",
         "'s decorating"
        ],
        "why": "Нужны все три части: *has been decorating*."
       }
      ],
      "other": "Нужна форма Present Perfect Continuous: *has been* + глагол с -ing."
     }
    },
    {
     "q": "We ___ (plan) the party for weeks.",
     "answers": [
      "have been planning",
      "'ve been planning"
     ],
     "why": "We → *have been*; в plan согласная удваивается: *planning*.",
     "wrong": [
      {
       "a": [
        "have been planing",
        "'ve been planing"
       ],
       "why": "plan — короткий глагол: гласная + согласная на конце, поэтому *n* удваивается: *planning*."
      },
      {
       "a": [
        "has been planning"
       ],
       "why": "*has* — только для he / she / it. С we нужно *have*."
      },
      {
       "a": [
        "have planning",
        "'ve planning",
        "have planned"
       ],
       "why": "Нужны все три части: *have been planning*."
      }
     ],
     "other": "Нужна форма Present Perfect Continuous: *have been* + глагол с -ing.",
     "retry": {
      "q": "The children ___ (wrap) presents since lunchtime.",
      "answers": [
       "have been wrapping",
       "'ve been wrapping"
      ],
      "why": "The children = they → *have been*; в wrap согласная удваивается: *wrapping*.",
      "wrong": [
       {
        "a": [
         "have been wraping",
         "'ve been wraping"
        ],
        "why": "wrap — короткий глагол: гласная + согласная на конце, поэтому *p* удваивается: *wrapping*."
       },
       {
        "a": [
         "has been wrapping"
        ],
        "why": "The children — это they, поэтому *have*, а не has."
       },
       {
        "a": [
         "have wrapping",
         "'ve wrapping",
         "have wrapped"
        ],
        "why": "Нужны все три части: *have been wrapping*."
       }
      ],
      "other": "Нужна форма Present Perfect Continuous: *have been* + глагол с -ing."
     }
    },
    {
     "q": "Kate ___ (not / practise) her song for the concert, so she's nervous.",
     "answers": [
      "hasn't been practising",
      "has not been practising"
     ],
     "why": "Отрицание: *hasn't been* + V-ing; practise теряет e: *practising*.",
     "wrong": [
      {
       "a": [
        "hasn't been practiseing",
        "has not been practiseing"
       ],
       "why": "У practise на конце немое *e* — перед -ing оно убирается: *practising*."
      },
      {
       "a": [
        "haven't been practising",
        "have not been practising"
       ],
       "why": "Kate = she → *hasn't*, а не haven't."
      },
      {
       "a": [
        "hasn't practising",
        "has not practising",
        "has been not practising"
       ],
       "why": "Отрицание: *hasn't been* + V-ing — not сразу после has, и been не пропускаем."
      }
     ],
     "other": "Нужно отрицание: *hasn't been* + глагол с -ing.",
     "retry": {
      "q": "The boys ___ (not / help) with the decorations — they've been playing computer games!",
      "answers": [
       "haven't been helping",
       "have not been helping"
      ],
      "why": "Отрицание: *haven't been* + V-ing: *haven't been helping*.",
      "wrong": [
       {
        "a": [
         "hasn't been helping",
         "has not been helping"
        ],
        "why": "The boys = they → *haven't*, а не hasn't."
       },
       {
        "a": [
         "haven't been help",
         "have not been help"
        ],
        "why": "После *been* — глагол с -ing: *helping*."
       },
       {
        "a": [
         "haven't helping",
         "have not helping",
         "have been not helping"
        ],
        "why": "Отрицание: *haven't been* + V-ing — not сразу после have, и been не пропускаем."
       }
      ],
      "other": "Нужно отрицание: *haven't been* + глагол с -ing."
     }
    },
    {
     "q": "How long ___ (you / wait) for the parade?",
     "answers": [
      "have you been waiting"
     ],
     "why": "Вопрос: *have* + you + *been* + V-ing: How long *have you been waiting*?",
     "wrong": [
      {
       "a": [
        "you have been waiting"
       ],
       "why": "В вопросе *have* ставим перед you: *have you been waiting*."
      },
      {
       "a": [
        "have been you waiting"
       ],
       "why": "Впереди только *have*, а *been* — после you: *have you been waiting*."
      },
      {
       "a": [
        "has you been waiting"
       ],
       "why": "С you нужно *have*, а не has."
      }
     ],
     "other": "Вопрос: *have / has* + кто + *been* + глагол с -ing.",
     "retry": {
      "q": "How long ___ (your sister / plan) her wedding?",
      "answers": [
       "has your sister been planning"
      ],
      "why": "Вопрос: *has* + your sister + *been* + V-ing; в plan *n* удваивается: *planning*.",
      "wrong": [
       {
        "a": [
         "your sister has been planning"
        ],
        "why": "В вопросе *has* ставим перед your sister: *has your sister been planning*."
       },
       {
        "a": [
         "has been your sister planning"
        ],
        "why": "Впереди только *has*, а *been* — после your sister."
       },
       {
        "a": [
         "has your sister been planing"
        ],
        "why": "plan — короткий глагол, *n* удваивается: *planning*."
       },
       {
        "a": [
         "have your sister been planning"
        ],
        "why": "Your sister = she → *has*, а не have."
       }
      ],
      "other": "Вопрос: *have / has* + кто + *been* + глагол с -ing."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Present Perfect Continuous — всегда *have / has + been + V-ing*. Правила -ing: немое e убираем (make → making), в коротких глаголах согласную удваиваем (swim → swimming).",
   "items": [
    {
     "q": "Какая форма — НЕ Present Perfect Continuous?",
     "cards": [
      {
       "t": "has sung",
       "ok": true,
       "why": "*has sung* — это Present Perfect (has + V3): нет ни *been*, ни -ing."
      },
      {
       "t": "has been singing",
       "why": "Все три части на месте: has + been + singing."
      },
      {
       "t": "have been dancing",
       "why": "Все три части на месте: have + been + dancing."
      },
      {
       "t": "'ve been cooking",
       "why": "*'ve* = have, дальше been + cooking — всё верно."
      },
      {
       "t": "has been shopping",
       "why": "Все три части на месте, и *p* в shop правильно удвоена."
      }
     ],
     "why": "Present Perfect Continuous = *have / has + been + V-ing*. *has sung* — Present Perfect.",
     "retry": {
      "q": "Какая форма — НЕ Present Perfect Continuous?",
      "cards": [
       {
        "t": "have baked",
        "ok": true,
        "why": "*have baked* — это Present Perfect (have + V3): нет ни *been*, ни -ing."
       },
       {
        "t": "have been baking",
        "why": "Все три части на месте: have + been + baking."
       },
       {
        "t": "has been decorating",
        "why": "Все три части на месте: has + been + decorating."
       },
       {
        "t": "'s been planning",
        "why": "*'s* = has, дальше been + planning — всё верно."
       },
       {
        "t": "have been wrapping",
        "why": "Все три части на месте, и *p* в wrap правильно удвоена."
       }
      ],
      "why": "Present Perfect Continuous = *have / has + been + V-ing*. *have baked* — Present Perfect."
     }
    },
    {
     "q": "В каком слове ошибка в написании -ing?",
     "cards": [
      {
       "t": "makeing",
       "ok": true,
       "why": "Ошибка: немое *e* перед -ing убирается — *making*."
      },
      {
       "t": "dancing",
       "why": "Верно: dance — e убрали, dancing."
      },
      {
       "t": "planning",
       "why": "Верно: plan — короткий глагол, n удвоили, planning."
      },
      {
       "t": "swimming",
       "why": "Верно: swim — короткий глагол, m удвоили, swimming."
      },
      {
       "t": "waiting",
       "why": "Верно: wait — две гласные перед t, ничего не удваиваем, просто + ing."
      }
     ],
     "why": "Немое e убираем: make → *making*. Короткий глагол с одной гласной и согласной на конце — согласную удваиваем.",
     "retry": {
      "q": "В каком слове ошибка в написании -ing?",
      "cards": [
       {
        "t": "wraping",
        "ok": true,
        "why": "Ошибка: wrap — короткий глагол, гласная + согласная на конце, *p* удваивается: *wrapping*."
       },
       {
        "t": "decorating",
        "why": "Верно: decorate — e убрали, decorating."
       },
       {
        "t": "shopping",
        "why": "Верно: shop — короткий глагол, p удвоили, shopping."
       },
       {
        "t": "practising",
        "why": "Верно: practise — e убрали, practising."
       },
       {
        "t": "singing",
        "why": "Верно: sing — просто + ing."
       }
      ],
      "why": "Короткий глагол: гласная + согласная на конце — согласную удваиваем: wrap → *wrapping*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Отрицание и вопросы",
   "hint": "Отрицание: *haven't / hasn't been + V-ing*. Вопрос: *Have / Has* + кто + *been + V-ing*? С How long — то же, только в начале How long.",
   "items": [
    {
     "src": "Mia has been making paper lanterns all afternoon.",
     "task": "Сделай отрицание.",
     "answers": [
      "Mia hasn't been making paper lanterns all afternoon.",
      "Mia has not been making paper lanterns all afternoon."
     ],
     "why": "Отрицание: *hasn't been* + V-ing.",
     "wrong": [
      {
       "a": [
        "Mia hasn't making paper lanterns all afternoon.",
        "Mia has not making paper lanterns all afternoon."
       ],
       "why": "Пропало *been*: hasn't *been* making."
      },
      {
       "a": [
        "Mia has been not making paper lanterns all afternoon."
       ],
       "why": "*not* ставится сразу после has: *hasn't been*."
      }
     ],
     "other": "Начни так: Mia hasn't been … — остальное не меняется.",
     "retry": {
      "src": "Our neighbours have been preparing for the street party all week.",
      "task": "Сделай отрицание.",
      "answers": [
       "Our neighbours haven't been preparing for the street party all week.",
       "Our neighbours have not been preparing for the street party all week."
      ],
      "why": "Отрицание: *haven't been* + V-ing.",
      "wrong": [
       {
        "a": [
         "Our neighbours haven't preparing for the street party all week.",
         "Our neighbours have not preparing for the street party all week."
        ],
        "why": "Пропало *been*: haven't *been* preparing."
       },
       {
        "a": [
         "Our neighbours have been not preparing for the street party all week."
        ],
        "why": "*not* ставится сразу после have: *haven't been*."
       },
       {
        "a": [
         "Our neighbours hasn't been preparing for the street party all week."
        ],
        "why": "Our neighbours = they → *haven't*, а не hasn't."
       }
      ],
      "other": "Начни так: Our neighbours haven't been … — остальное не меняется."
     }
    },
    {
     "src": "They have been rehearsing for the concert.",
     "task": "Задай общий вопрос (ответ — да или нет).",
     "answers": [
      "Have they been rehearsing for the concert?"
     ],
     "why": "Вопрос: *Have* + they + *been* + V-ing?",
     "wrong": [
      {
       "a": [
        "Have been they rehearsing for the concert?"
       ],
       "why": "Впереди только *Have*, а *been* — после they."
      },
      {
       "a": [
        "They have been rehearsing for the concert?"
       ],
       "why": "В вопросе *Have* ставим на первое место: *Have they been…?*"
      },
      {
       "a": [
        "Has they been rehearsing for the concert?"
       ],
       "why": "С they нужно *Have*, а не Has."
      }
     ],
     "other": "Начни так: Have they been …?",
     "retry": {
      "src": "Your brother has been learning a folk dance.",
      "task": "Задай общий вопрос (ответ — да или нет).",
      "answers": [
       "Has your brother been learning a folk dance?"
      ],
      "why": "Вопрос: *Has* + your brother + *been* + V-ing?",
      "wrong": [
       {
        "a": [
         "Has been your brother learning a folk dance?"
        ],
        "why": "Впереди только *Has*, а *been* — после your brother."
       },
       {
        "a": [
         "Your brother has been learning a folk dance?"
        ],
        "why": "В вопросе *Has* ставим на первое место: *Has your brother been…?*"
       },
       {
        "a": [
         "Have your brother been learning a folk dance?"
        ],
        "why": "Your brother = he → *Has*, а не Have."
       }
      ],
      "other": "Начни так: Has your brother been …?"
     }
    },
    {
     "src": "Leo has been blowing up balloons for twenty minutes.",
     "task": "Задай вопрос с How long (без for twenty minutes).",
     "answers": [
      "How long has Leo been blowing up balloons?"
     ],
     "why": "How long + *has* + Leo + *been* + V-ing?",
     "wrong": [
      {
       "a": [
        "How long Leo has been blowing up balloons?"
       ],
       "why": "После How long — сразу *has*, потом Leo: How long *has Leo* been…?"
      },
      {
       "a": [
        "How long has been Leo blowing up balloons?"
       ],
       "why": "*been* стоит после Leo: How long has Leo *been* blowing up…?"
      },
      {
       "a": [
        "How long have Leo been blowing up balloons?"
       ],
       "why": "Leo = he → *has*, а не have."
      },
      {
       "a": [
        "How long has Leo been blowing up balloons for twenty minutes?"
       ],
       "why": "Ответ (for twenty minutes) в вопрос не входит — его и спрашиваем через How long."
      }
     ],
     "other": "Начни так: How long has Leo been …?",
     "retry": {
      "src": "The girls have been dancing for an hour.",
      "task": "Задай вопрос с How long (без for an hour).",
      "answers": [
       "How long have the girls been dancing?"
      ],
      "why": "How long + *have* + the girls + *been* + V-ing?",
      "wrong": [
       {
        "a": [
         "How long the girls have been dancing?"
        ],
        "why": "После How long — сразу *have*, потом the girls: How long *have the girls* been dancing?"
       },
       {
        "a": [
         "How long have been the girls dancing?"
        ],
        "why": "*been* стоит после the girls: How long have the girls *been* dancing?"
       },
       {
        "a": [
         "How long has the girls been dancing?"
        ],
        "why": "The girls = they → *have*, а не has."
       },
       {
        "a": [
         "How long have the girls been dancing for an hour?"
        ],
        "why": "Ответ (for an hour) в вопрос не входит — его и спрашиваем через How long."
       }
      ],
      "other": "Начни так: How long have the girls been …?"
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Как пишется -ing?",
   "say": "Разложи глаголы по столбикам: как они пишутся с -ing?",
   "hint": "Немое *e* на конце — убираем (dance → dancing). Короткий глагол с одной гласной и согласной на конце — согласную удваиваем (plan → planning). Остальные — просто + ing.",
   "items": [
    {
     "cols": [
      "просто + ing",
      "e убираем",
      "согласную удваиваем"
     ],
     "cards": [
      {
       "t": "sing",
       "c": 0,
       "why": "sing → *singing*: просто + ing."
      },
      {
       "t": "cook",
       "c": 0,
       "why": "cook → *cooking*: две гласные перед k — просто + ing."
      },
      {
       "t": "celebrate",
       "c": 1,
       "why": "celebrate → *celebrating*: немое e убираем."
      },
      {
       "t": "dance",
       "c": 1,
       "why": "dance → *dancing*: немое e убираем."
      },
      {
       "t": "decorate",
       "c": 1,
       "why": "decorate → *decorating*: немое e убираем."
      },
      {
       "t": "plan",
       "c": 2,
       "why": "plan → *planning*: короткий глагол, гласная + согласная — n удваиваем."
      },
      {
       "t": "wrap",
       "c": 2,
       "why": "wrap → *wrapping*: короткий глагол, гласная + согласная — p удваиваем."
      },
      {
       "t": "shop",
       "c": 2,
       "why": "shop → *shopping*: короткий глагол, гласная + согласная — p удваиваем."
      }
     ],
     "why": "sing → singing, cook → cooking; celebrate → celebrating, dance → dancing, decorate → decorating; plan → planning, wrap → wrapping, shop → shopping.",
     "retry": {
      "cols": [
       "просто + ing",
       "e убираем",
       "согласную удваиваем"
      ],
      "cards": [
       {
        "t": "help",
        "c": 0,
        "why": "help → *helping*: на конце две согласные — просто + ing."
       },
       {
        "t": "wait",
        "c": 0,
        "why": "wait → *waiting*: две гласные перед t — просто + ing."
       },
       {
        "t": "bake",
        "c": 1,
        "why": "bake → *baking*: немое e убираем."
       },
       {
        "t": "write",
        "c": 1,
        "why": "write → *writing*: немое e убираем."
       },
       {
        "t": "invite",
        "c": 1,
        "why": "invite → *inviting*: немое e убираем."
       },
       {
        "t": "swim",
        "c": 2,
        "why": "swim → *swimming*: короткий глагол, гласная + согласная — m удваиваем."
       },
       {
        "t": "run",
        "c": 2,
        "why": "run → *running*: короткий глагол, гласная + согласная — n удваиваем."
       },
       {
        "t": "chat",
        "c": 2,
        "why": "chat → *chatting*: короткий глагол, гласная + согласная — t удваиваем."
       }
      ],
      "why": "help → helping, wait → waiting; bake → baking, write → writing, invite → inviting; swim → swimming, run → running, chat → chatting."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Проверь все три части: *have / has* (has — для he / she / it), *been*, глагол с -ing (и его написание).",
   "items": [
    {
     "s": "My grandparents has been dancing all evening.",
     "bad": 2,
     "fix": [
      "have"
     ],
     "why": "My grandparents = they → *have been dancing*.",
     "wrong": [
      {
       "a": [
        "is",
        "are"
       ],
       "why": "Нужна форма Present Perfect Continuous: *have been dancing*."
      }
     ],
     "retry": {
      "s": "Our teacher have been decorating the classroom since eight.",
      "bad": 2,
      "fix": [
       "has"
      ],
      "why": "Our teacher = he / she → *has been decorating*.",
      "wrong": [
       {
        "a": [
         "is",
         "are"
        ],
        "why": "Нужна форма Present Perfect Continuous: *has been decorating*."
       }
      ]
     }
    },
    {
     "s": "We have been prepare for the festival for a month.",
     "bad": 3,
     "fix": [
      "preparing"
     ],
     "why": "После *been* — глагол с -ing, немое e убираем: *preparing*.",
     "wrong": [
      {
       "a": [
        "prepared"
       ],
       "why": "*prepared* — 3-я форма, она без been: have prepared. После *been* нужен -ing: *preparing*."
      },
      {
       "a": [
        "prepareing"
       ],
       "why": "Немое *e* перед -ing убирается: *preparing*."
      }
     ],
     "pick": {
      "1": "*have* на месте: we → have. Ошибка в глаголе после been."
     },
     "retry": {
      "s": "Sam has been make a video for Mum's birthday.",
      "bad": 3,
      "fix": [
       "making"
      ],
      "why": "После *been* — глагол с -ing, немое e убираем: *making*.",
      "wrong": [
       {
        "a": [
         "made"
        ],
        "why": "*made* — 3-я форма, она без been: has made. После *been* нужен -ing: *making*."
       },
       {
        "a": [
         "makeing"
        ],
        "why": "Немое *e* перед -ing убирается: *making*."
       }
      ],
      "pick": {
       "1": "*has* на месте: Sam = he → has. Ошибка в глаголе после been."
      }
     }
    },
    {
     "s": "The children have been swiming in the lake all afternoon.",
     "bad": 4,
     "fix": [
      "swimming"
     ],
     "why": "swim — короткий глагол: гласная + согласная, *m* удваиваем: *swimming*.",
     "wrong": [
      {
       "a": [
        "swim"
       ],
       "why": "После *been* — глагол с -ing: *swimming*."
      }
     ],
     "retry": {
      "s": "Emma has been shoping for a party dress all day.",
      "bad": 3,
      "fix": [
       "shopping"
      ],
      "why": "shop — короткий глагол: гласная + согласная, *p* удваиваем: *shopping*.",
      "wrong": [
       {
        "a": [
         "shop"
        ],
        "why": "После *been* — глагол с -ing: *shopping*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где же ты?",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "Present Perfect Continuous: *have / has + been + V-ing*. I, you, we, they — have; he, she, it — has. В вопросе *Have / Has* — впереди.",
   "items": [
    {
     "names": [
      "Kate",
      "Leo"
     ],
     "scene": "Сегодня у бабушки день рождения. Все уже за столом, а Лео всё нет. Кейт ему звонит.",
     "lines": [
      {
       "who": 0,
       "t": "Leo, where are you? We ___ for you for ages!",
       "opts": [
        {
         "t": "have been waiting",
         "ok": true,
         "why": "We → *have been* + V-ing."
        },
        {
         "t": "have been wait",
         "why": "После *been* — глагол с -ing: *waiting*."
        },
        {
         "t": "has been waiting",
         "why": "С we нужно *have*, а не has."
        }
       ]
      },
      {
       "who": 1,
       "t": "Sorry! I ___ in a traffic jam for half an hour.",
       "opts": [
        {
         "t": "have been sitting",
         "ok": true,
         "why": "I → *have been* + V-ing; в sit *t* удваивается: *sitting*."
        },
        {
         "t": "have been siting",
         "why": "sit — короткий глагол, *t* удваивается: *sitting*."
        },
        {
         "t": "has been sitting",
         "why": "С I нужно *have*, а не has."
        }
       ]
      },
      {
       "who": 0,
       "t": "Don't worry. Grandma ___ funny stories about her wedding all evening — everyone's laughing!",
       "opts": [
        {
         "t": "has been telling",
         "ok": true,
         "why": "Grandma = she → *has been telling*."
        },
        {
         "t": "have been telling",
         "why": "Grandma = she, а с he / she / it нужно *has*."
        },
        {
         "t": "has been tell",
         "why": "После *been* — глагол с -ing: *telling*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Ha-ha, great! And you? ___ you been helping Mum in the kitchen?",
       "opts": [
        {
         "t": "Have",
         "ok": true,
         "why": "Вопрос: *Have* + you + been + V-ing?"
        },
        {
         "t": "Has",
         "why": "С you нужно *Have*, а не Has."
        },
        {
         "t": "Are",
         "why": "Present Perfect Continuous строится с *have / has*, а не с are: *Have you been helping…?*"
        }
       ]
      },
      {
       "who": 0,
       "t": "Of course! I've been setting the table since five. Hurry up!"
      }
     ],
     "why": "Present Perfect Continuous: we *have been waiting*, I *have been sitting*, Grandma *has been telling*, *Have* you been helping?",
     "retry": {
      "names": [
       "Anna",
       "Max"
      ],
      "scene": "Скоро школьный концерт. Анна пишет Максу, своему партнёру по танцу.",
      "lines": [
       {
        "who": 0,
        "t": "Max, where are you? I ___ for you in the hall since three!",
        "opts": [
         {
          "t": "have been waiting",
          "ok": true,
          "why": "I → *have been* + V-ing."
         },
         {
          "t": "have been wait",
          "why": "После *been* — глагол с -ing: *waiting*."
         },
         {
          "t": "has been waiting",
          "why": "С I нужно *have*, а не has."
         }
        ]
       },
       {
        "who": 1,
        "t": "Sorry, Anna! The teachers ___ the stage, so we can't go in.",
        "opts": [
         {
          "t": "have been painting",
          "ok": true,
          "why": "The teachers = they → *have been painting*."
         },
         {
          "t": "has been painting",
          "why": "The teachers — их несколько (they), поэтому *have*."
         },
         {
          "t": "have painting",
          "why": "Пропущено *been*: частей всегда три — have *been* painting."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no! But our teacher ___ for us for twenty minutes!",
        "opts": [
         {
          "t": "has been looking",
          "ok": true,
          "why": "Our teacher = he / she → *has been looking*."
         },
         {
          "t": "have been looking",
          "why": "Our teacher — один человек (he / she), поэтому *has*."
         },
         {
          "t": "has been look",
          "why": "После *been* — глагол с -ing: *looking*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK, I'm coming! ___ you been practising our dance at home?",
        "opts": [
         {
          "t": "Have",
          "ok": true,
          "why": "Вопрос: *Have* + you + been + V-ing?"
         },
         {
          "t": "Has",
          "why": "С you нужно *Have*, а не Has."
         },
         {
          "t": "Are",
          "why": "Present Perfect Continuous строится с *have / has*, а не с are: *Have you been practising…?*"
         }
        ]
       },
       {
        "who": 0,
        "t": "Every evening! See you in a minute."
       }
      ],
      "why": "Present Perfect Continuous: I *have been waiting*, the teachers *have been painting*, our teacher *has been looking*, *Have* you been practising?"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь три части: *have / has* (has — для he / she / it), *been*, глагол с -ing. В вопросе *Have / Has* — на первом месте, *been* — после «кто».",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Dad has been grilling sausages since six o'clock.",
       "ok": true,
       "why": "Всё верно: Dad = he → has been + grilling.",
       "brief": "has been + V-ing — всё на месте."
      },
      {
       "s": "My cousins has been playing music all night.",
       "ok": false,
       "why": "My cousins = they → *have been playing*.",
       "brief": "they → have, не has."
      },
      {
       "s": "We've been decorating the hall all morning.",
       "ok": true,
       "why": "Всё верно: we've = we have, дальше been + decorating.",
       "brief": "'ve been + V-ing — всё на месте."
      },
      {
       "s": "Have been you making a cake?",
       "ok": false,
       "why": "В вопросе впереди только *Have*, а *been* — после you: *Have you been making a cake?*",
       "brief": "Have you been making…?"
      },
      {
       "s": "She hasn't been sleeping well — she's so nervous about her wedding.",
       "ok": true,
       "why": "Всё верно: отрицание *hasn't been* + V-ing.",
       "brief": "hasn't been + V-ing — верно."
      }
     ],
     "why": "Present Perfect Continuous: *have / has + been + V-ing*; в вопросе *Have / Has* впереди, been — после «кто».",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Grandpa has been telling jokes all evening.",
        "ok": true,
        "why": "Всё верно: Grandpa = he → has been + telling.",
        "brief": "has been + V-ing — всё на месте."
       },
       {
        "s": "The guests have dancing for an hour.",
        "ok": false,
        "why": "Пропущено *been*: *The guests have been dancing*.",
        "brief": "have *been* dancing."
       },
       {
        "s": "I've been planning my birthday party for a week.",
        "ok": true,
        "why": "Всё верно: I've = I have, дальше been + planning (n удвоена).",
        "brief": "'ve been + V-ing — всё на месте."
       },
       {
        "s": "Has been she wrapping the presents?",
        "ok": false,
        "why": "В вопросе впереди только *Has*, а *been* — после she: *Has she been wrapping…?*",
        "brief": "Has she been wrapping…?"
       },
       {
        "s": "They haven't been rehearsing much this week.",
        "ok": true,
        "why": "Всё верно: отрицание *haven't been* + V-ing.",
        "brief": "haven't been + V-ing — верно."
       }
      ],
      "why": "Present Perfect Continuous: *have / has + been + V-ing*; в вопросе *Have / Has* впереди, been — после «кто»."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Порядок: кто + *have / has* + *been* + V-ing + остальное. В вопросе: (How long) + *have / has* + кто + *been* + V-ing?",
   "items": [
    {
     "ru": "Мы готовимся к празднику с понедельника.",
     "words": [
      "we",
      "have",
      "been",
      "preparing",
      "for",
      "the",
      "celebration",
      "since",
      "Monday"
     ],
     "extra": [
      "has"
     ],
     "answer": "We have been preparing for the celebration since Monday.",
     "why": "We → *have been preparing*.",
     "extraWhy": {
      "has": "*has* — для he / she / it. С we нужно *have*."
     },
     "other": "Начни с We have been …",
     "retry": {
      "ru": "Бабушка печёт пироги всё утро.",
      "words": [
       "Grandma",
       "has",
       "been",
       "baking",
       "pies",
       "all",
       "morning"
      ],
      "extra": [
       "have"
      ],
      "answer": "Grandma has been baking pies all morning.",
      "why": "Grandma = she → *has been baking*.",
      "extraWhy": {
       "have": "Grandma — это she, поэтому *has*, а не have."
      },
      "other": "Начни с Grandma has been …"
     }
    },
    {
     "ru": "Сколько ты уже репетируешь свою речь?",
     "words": [
      "how",
      "long",
      "have",
      "you",
      "been",
      "practising",
      "your",
      "speech"
     ],
     "extra": [
      "are"
     ],
     "answer": "How long have you been practising your speech?",
     "why": "How long + *have* you *been* + V-ing?",
     "extraWhy": {
      "are": "Present Perfect Continuous строится с *have*, а не с are."
     },
     "other": "Начни с How long have you …",
     "retry": {
      "ru": "Сколько твой брат уже украшает ёлку?",
      "words": [
       "how",
       "long",
       "has",
       "your",
       "brother",
       "been",
       "decorating",
       "the",
       "tree"
      ],
      "extra": [
       "is"
      ],
      "answer": "How long has your brother been decorating the tree?",
      "why": "How long + *has* your brother *been* + V-ing?",
      "extraWhy": {
       "is": "Present Perfect Continuous строится с *has*, а не с is."
      },
      "other": "Начни с How long has your brother …"
     }
    }
   ]
  }
 ]
};
