/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-adverbs-of-frequency",
 "grade": 8,
 "group": "10+",
 "module": "Module 1 · Socialising",
 "topic": "Adverbs of frequency",
 "title": "Adverbs of frequency: always 100% … never 0% — и где их ставить",
 "memo": {
  "rule": "Как часто? *always, usually, often, sometimes, never* ставим *перед* обычным глаголом, но *после* am / is / are, can и don't / doesn't.",
  "table": {
   "title": "Шкала: как часто",
   "head": [
    "",
    "Слово",
    "Пример"
   ],
   "rows": [
    [
     "*100%*",
     "{b:always}\nвсегда",
     "She {b:always} smiles.\nОна всегда улыбается."
    ],
    [
     "*75%*",
     "{b:usually}\nобычно",
     "I {b:usually} text my friends.\nЯ обычно пишу друзьям."
    ],
    [
     "*50%*",
     "{b:often}\nчасто",
     "We {b:often} chat online.\nМы часто общаемся онлайн."
    ],
    [
     "*25%*",
     "{b:sometimes}\nиногда",
     "He {b:sometimes} forgets names.\nОн иногда забывает имена."
    ],
    [
     "*0%*",
     "{b:never}\nникогда",
     "They {b:never} argue.\nОни никогда не ссорятся."
    ]
   ]
  },
  "tables": [
   {
    "title": "Где стоит",
    "head": [
     "",
     "Пример",
     "Куда ставим"
    ],
    "rows": [
     [
      "обычный глагол",
      "Tom {b:often} {o:helps} his friends.\nТом часто помогает друзьям.",
      "{g:перед} глаголом"
     ],
     [
      "am / is / are",
      "Tom {o:is} {b:often} late.\nТом часто опаздывает.",
      "{g:после} is"
     ],
     [
      "can, don't,\ndoesn't, do",
      "I {o:can} {b:never} remember names.\nЯ никак не могу запомнить имена.\nDo you {b:often} go out?\nТы часто куда-нибудь ходишь?",
      "{g:после} can, don't;\nв вопросе — {g:перед} глаголом"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Kate goes always to bed late.",
    "good": "Kate always goes to bed late.",
    "why": "Обычный глагол — наречие *перед* ним: *always goes*."
   },
   {
    "bad": "He never is late.",
    "good": "He is never late.",
    "why": "С am / is / are — наречие *после* них: *is never*."
   },
   {
    "bad": "I can't never say no.",
    "good": "I can never say no.",
    "why": "*never* уже значит «никогда не» — второе *not* не нужно."
   }
  ],
  "remember": "Обычный глагол — наречие *перед* ним. am / is / are, can, don't / doesn't — наречие *после* них. В вопросе — перед глаголом: Do you *often* go out?",
  "note": "Проценты — примерные, как в учебнике: always — каждый раз, never — ни разу.",
  "examples": [
   {
    "en": "My best friend is always honest with me.",
    "ru": "Мой лучший друг всегда честен со мной."
   },
   {
    "en": "We usually meet at the café after school.",
    "ru": "Мы обычно встречаемся в кафе после школы."
   },
   {
    "en": "I can never say no to my little brother.",
    "ru": "Я никогда не могу отказать младшему брату."
   },
   {
    "en": "Do you often argue with your parents?",
    "ru": "Ты часто споришь с родителями?"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Как часто? Соедини слово и проценты",
   "hint": "Представь шкалу от «каждый раз» до «ни разу». always — 100%, usually — 75%, often — 50%, sometimes — 25%, never — 0%.",
   "items": [
    {
     "pairs": [
      {
       "l": "always",
       "r": "100%",
       "why": "*always* — «всегда», каждый раз: 100%."
      },
      {
       "l": "usually",
       "r": "75%",
       "why": "*usually* — «обычно», почти всегда: 75%."
      },
      {
       "l": "often",
       "r": "50%",
       "why": "*often* — «часто»: около 50%."
      },
      {
       "l": "sometimes",
       "r": "25%",
       "why": "*sometimes* — «иногда»: около 25%."
      },
      {
       "l": "never",
       "r": "0%",
       "why": "*never* — «никогда», ни разу: 0%."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "каждый раз, без исключений",
        "r": "always",
        "why": "Каждый раз, 100% — *always*."
       },
       {
        "l": "почти всегда, кроме редких дней",
        "r": "usually",
        "why": "Почти всегда, 75% — *usually* («обычно»)."
       },
       {
        "l": "примерно в половине случаев",
        "r": "often",
        "why": "Около 50% — *often* («часто»)."
       },
       {
        "l": "время от времени",
        "r": "sometimes",
        "why": "Время от времени, около 25% — *sometimes* («иногда»)."
       },
       {
        "l": "ни разу",
        "r": "never",
        "why": "Ни разу, 0% — *never* («никогда»)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Обычный глагол — наречие *перед* ним (always goes). am / is / are, can, don't / doesn't — наречие *после* них (is never, can never); в вопросе — перед глаголом (Do you often…?).",
   "items": [
    {
     "ru": "Моя сестра всегда опаздывает на вечеринки.",
     "words": [
      "My",
      "sister",
      "is",
      "always",
      "late",
      "for",
      "parties"
     ],
     "answer": "My sister is always late for parties.",
     "why": "С *is* наречие стоит после него: *is always late*.",
     "wrong": [
      {
       "a": "My sister always is late for parties",
       "why": "С am / is / are наречие ставим *после* них: *is always*."
      },
      {
       "a": "My sister is late always for parties",
       "why": "*always* не ставим после прилагательного — сразу после is: *is always late*."
      }
     ],
     "other": "Начни с My sister is …, а always поставь сразу после is.",
     "retry": {
      "ru": "Наш учитель никогда не бывает груб.",
      "words": [
       "Our",
       "teacher",
       "is",
       "never",
       "rude"
      ],
      "answer": "Our teacher is never rude.",
      "why": "С *is* наречие стоит после него: *is never rude*.",
      "wrong": [
       {
        "a": "Our teacher never is rude",
        "why": "С am / is / are наречие ставим *после* них: *is never*."
       },
       {
        "a": "Our teacher is rude never",
        "why": "*never* не ставим в конец — сразу после is: *is never rude*."
       }
      ],
      "other": "Начни с Our teacher is …, а never поставь сразу после is."
     }
    },
    {
     "ru": "Джек никогда не забывает дни рождения друзей.",
     "words": [
      "Jack",
      "never",
      "forgets",
      "his",
      "friends'",
      "birthdays"
     ],
     "answer": "Jack never forgets his friends' birthdays.",
     "why": "forgets — обычный глагол, *never* стоит перед ним.",
     "wrong": [
      {
       "a": "Jack forgets never his friends' birthdays",
       "why": "Наречие частоты не ставим после обычного глагола — только *перед* ним: *never forgets*."
      }
     ],
     "other": "Начни с Jack, а never поставь прямо перед глаголом forgets.",
     "retry": {
      "ru": "Бен всегда пожимает руку моему папе.",
      "words": [
       "Ben",
       "always",
       "shakes",
       "hands",
       "with",
       "my",
       "dad"
      ],
      "answer": "Ben always shakes hands with my dad.",
      "why": "shakes — обычный глагол, *always* стоит перед ним.",
      "wrong": [
       {
        "a": "Ben shakes always hands with my dad",
        "why": "Наречие частоты не ставим после обычного глагола — только *перед* ним: *always shakes*."
       }
      ],
      "other": "Начни с Ben, а always поставь прямо перед глаголом shakes."
     }
    },
    {
     "ru": "Я никак не могу запомнить его имя.",
     "words": [
      "I",
      "can",
      "never",
      "remember",
      "his",
      "name"
     ],
     "answer": "I can never remember his name.",
     "why": "С *can* наречие стоит после него: *can never remember*.",
     "wrong": [
      {
       "a": "I never can remember his name",
       "why": "С can наречие ставим *после* него: *can never*."
      },
      {
       "a": "I can remember never his name",
       "why": "*never* не ставим после глагола remember — сразу после can: *can never remember*."
      }
     ],
     "other": "Начни с I can …, а never поставь сразу после can.",
     "retry": {
      "ru": "Мия никогда не может хранить секреты.",
      "words": [
       "Mia",
       "can",
       "never",
       "keep",
       "secrets"
      ],
      "answer": "Mia can never keep secrets.",
      "why": "С *can* наречие стоит после него: *can never keep*.",
      "wrong": [
       {
        "a": "Mia never can keep secrets",
        "why": "С can наречие ставим *после* него: *can never*."
       },
       {
        "a": "Mia can keep never secrets",
        "why": "*never* не ставим после глагола keep — сразу после can: *can never keep*."
       }
      ],
      "other": "Начни с Mia can …, а never поставь сразу после can."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери верный вариант",
   "hint": "always — 100%, usually — 75%, often — 50%, sometimes — 25%, never — 0%. Обычный глагол — наречие *перед* ним (always goes). am / is / are, can, don't / doesn't — наречие *после* них (is never, can never); в вопросе — перед глаголом (Do you often…?).",
   "items": [
    {
     "q": "Lucy loves meeting people. She goes to parties *most* weekends — she ___ goes out on Saturdays.",
     "opts": [
      {
       "t": "usually",
       "ok": true,
       "why": "*Почти* каждые выходные — это «обычно», около 75%: *usually*."
      },
      {
       "t": "never",
       "why": "*never* — «никогда», 0%. А Люси ходит на вечеринки почти каждые выходные: *usually*."
      },
      {
       "t": "sometimes",
       "why": "*sometimes* — «иногда», около 25%. А тут почти каждые выходные — это *usually*."
      }
     ],
     "retry": {
      "q": "Sam hates being late. He ___ arrives on time — every single day.",
      "opts": [
       {
        "t": "always",
        "ok": true,
        "why": "*Каждый* день, без исключений — это 100%: *always*."
       },
       {
        "t": "often",
        "why": "*often* — «часто», около 50%. А тут каждый день — это *always*."
       },
       {
        "t": "never",
        "why": "*never* — «никогда», 0%. А Сэм приходит вовремя каждый день: *always*."
       }
      ]
     }
    },
    {
     "q": "Какое предложение составлено верно?",
     "opts": [
      {
       "t": "Tom is never rude to people.",
       "ok": true,
       "why": "С *is* наречие стоит после него: *is never rude*."
      },
      {
       "t": "Tom never is rude to people.",
       "why": "С am / is / are наречие ставим *после* них: Tom *is never* rude."
      },
      {
       "t": "Tom is rude never to people.",
       "why": "*never* не ставим после прилагательного — сразу после is: Tom *is never* rude."
      }
     ],
     "retry": {
      "q": "Какое предложение составлено верно?",
      "opts": [
       {
        "t": "My parents are usually busy at weekends.",
        "ok": true,
        "why": "С *are* наречие стоит после него: *are usually busy*."
       },
       {
        "t": "My parents usually are busy at weekends.",
        "why": "С am / is / are наречие ставим *после* них: *are usually* busy."
       },
       {
        "t": "My parents are busy usually at weekends.",
        "why": "*usually* не ставим после прилагательного — сразу после are: *are usually* busy."
       }
      ]
     }
    },
    {
     "q": "Какой вопрос составлен верно?",
     "opts": [
      {
       "t": "Do you often see your cousins?",
       "ok": true,
       "why": "В вопросе наречие стоит после *you* и перед глаголом see: Do you *often see*…?"
      },
      {
       "t": "Do often you see your cousins?",
       "why": "*often* стоит не сразу после Do, а перед глаголом see: Do you *often see*…?"
      },
      {
       "t": "Often do you see your cousins?",
       "why": "Вопрос начинается с *Do*, а *often* стоит перед глаголом: Do you *often see*…?"
      }
     ],
     "retry": {
      "q": "Какой вопрос составлен верно?",
      "opts": [
       {
        "t": "Does Kate always tell the truth?",
        "ok": true,
        "why": "Наречие стоит после *Kate* и перед глаголом tell: Does Kate *always tell*…?"
       },
       {
        "t": "Does always Kate tell the truth?",
        "why": "*always* стоит не сразу после Does, а перед глаголом tell: Does Kate *always tell*…?"
       },
       {
        "t": "Does Kate tell always the truth?",
        "why": "Наречие не ставим после обычного глагола — только *перед* ним: Does Kate *always tell*…?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Отметь все наречия частоты",
   "hint": "Наречие частоты отвечает на вопрос «как часто?»: always, usually, often, sometimes, never.",
   "items": [
    {
     "task": "Нажми на все слова, которые отвечают на вопрос «как часто?», в рассказе про Софи.",
     "text": "My best friend Sophie is always cheerful. She usually texts me in the morning and we often walk to school together. Sometimes we argue, but we never stay angry for long.",
     "ok": [
      5,
      8,
      16,
      21,
      26
     ],
     "notes": {
      "6": "*cheerful* — «весёлая», это прилагательное, а не «как часто».",
      "20": "*together* — «вместе», это не частота.",
      "30": "*for long* — «долго», это «сколько времени», а не «как часто»."
     },
     "why": "Как часто: always (100%), usually (75%), often (50%), sometimes (25%), never (0%).",
     "retry": {
      "task": "Нажми на все слова, которые отвечают на вопрос «как часто?», в рассказе про мистера Грина.",
      "text": "Our neighbour Mr Green is usually very friendly. He often says hello and sometimes helps us in the garden. He is never rude, and he always remembers our names.",
      "ok": [
       5,
       9,
       13,
       21,
       25
      ],
      "notes": {
       "6": "*very* — «очень», отвечает на вопрос «насколько?», а не «как часто?».",
       "7": "*friendly* — «дружелюбный», это прилагательное.",
       "22": "*rude* — «грубый», это прилагательное."
      },
      "why": "Как часто: usually (75%), often (50%), sometimes (25%), never (0%), always (100%)."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши наречие частоты",
   "say": "В скобках — подсказка по-русски.",
   "hint": "always — 100%, usually — 75%, often — 50%, sometimes — 25%, never — 0%.",
   "items": [
    {
     "q": "Sam is very shy. He ___ (никогда не) speaks first in class.",
     "answers": [
      "never"
     ],
     "why": "«Никогда не» — *never*. Второе not не нужно: He *never speaks*.",
     "wrong": [
      {
       "a": [
        "don't never",
        "doesn't never",
        "not never"
       ],
       "why": "*never* уже значит «никогда не» — второе отрицание не нужно: He *never speaks*."
      },
      {
       "a": [
        "always",
        "often",
        "usually",
        "sometimes"
       ],
       "why": "В скобках «никогда не» — это 0%: *never*."
      },
      {
       "a": [
        "newer",
        "nevet"
       ],
       "why": "Проверь написание: *never*."
      }
     ],
     "other": "Нужно одно слово со значением «никогда».",
     "retry": {
      "q": "Kate is very honest. She ___ (никогда не) tells lies.",
      "answers": [
       "never"
      ],
      "why": "«Никогда не» — *never*. Второе not не нужно: She *never tells* lies.",
      "wrong": [
       {
        "a": [
         "doesn't never",
         "don't never",
         "not never"
        ],
        "why": "*never* уже значит «никогда не» — второе отрицание не нужно: She *never tells* lies."
       },
       {
        "a": [
         "always",
         "often",
         "usually",
         "sometimes"
        ],
        "why": "В скобках «никогда не» — это 0%: *never*."
       },
       {
        "a": [
         "newer",
         "nevet"
        ],
        "why": "Проверь написание: *never*."
       }
      ],
      "other": "Нужно одно слово со значением «никогда»."
     }
    },
    {
     "q": "My parents are ___ (обычно) at home in the evening.",
     "answers": [
      "usually"
     ],
     "why": "«Обычно» — *usually*, после are: *are usually* at home.",
     "wrong": [
      {
       "a": [
        "always",
        "often",
        "sometimes",
        "never"
       ],
       "why": "В скобках «обычно» — это 75%: *usually*."
      },
      {
       "a": [
        "usualy",
        "usally",
        "usual"
       ],
       "why": "Пишется *usually*: usual + ly, два l."
      }
     ],
     "other": "Нужно одно слово со значением «обычно».",
     "retry": {
      "q": "Our coach is ___ (обычно) in a good mood on Fridays.",
      "answers": [
       "usually"
      ],
      "why": "«Обычно» — *usually*, после is: *is usually* in a good mood.",
      "wrong": [
       {
        "a": [
         "always",
         "often",
         "sometimes",
         "never"
        ],
        "why": "В скобках «обычно» — это 75%: *usually*."
       },
       {
        "a": [
         "usualy",
         "usally",
         "usual"
        ],
        "why": "Пишется *usually*: usual + ly, два l."
       }
      ],
      "other": "Нужно одно слово со значением «обычно»."
     }
    },
    {
     "q": "I can ___ (всегда) trust my best friend.",
     "answers": [
      "always"
     ],
     "why": "«Всегда» — *always*, после can: *can always* trust.",
     "wrong": [
      {
       "a": [
        "usually",
        "often",
        "sometimes",
        "never"
       ],
       "why": "В скобках «всегда» — это 100%: *always*."
      },
      {
       "a": [
        "allways",
        "alway",
        "all ways"
       ],
       "why": "Пишется *always*: одно l и s на конце."
      }
     ],
     "other": "Нужно одно слово со значением «всегда».",
     "retry": {
      "q": "You can ___ (всегда) ask me for help.",
      "answers": [
       "always"
      ],
      "why": "«Всегда» — *always*, после can: *can always* ask.",
      "wrong": [
       {
        "a": [
         "usually",
         "often",
         "sometimes",
         "never"
        ],
        "why": "В скобках «всегда» — это 100%: *always*."
       },
       {
        "a": [
         "allways",
         "alway",
         "all ways"
        ],
        "why": "Пишется *always*: одно l и s на конце."
       }
      ],
      "other": "Нужно одно слово со значением «всегда»."
     }
    },
    {
     "q": "Does your brother ___ (часто) borrow your things?",
     "answers": [
      "often"
     ],
     "why": "«Часто» — *often*, перед глаголом borrow: Does your brother *often borrow*…?",
     "wrong": [
      {
       "a": [
        "always",
        "usually",
        "sometimes",
        "never"
       ],
       "why": "В скобках «часто» — это около 50%: *often*."
      },
      {
       "a": [
        "offen",
        "oftin",
        "ofen"
       ],
       "why": "Пишется *often* — с буквой t."
      }
     ],
     "other": "Нужно одно слово со значением «часто».",
     "retry": {
      "q": "Do you ___ (часто) chat with your friends online?",
      "answers": [
       "often"
      ],
      "why": "«Часто» — *often*, перед глаголом chat: Do you *often chat*…?",
      "wrong": [
       {
        "a": [
         "always",
         "usually",
         "sometimes",
         "never"
        ],
        "why": "В скобках «часто» — это около 50%: *often*."
       },
       {
        "a": [
         "offen",
         "oftin",
         "ofen"
        ],
        "why": "Пишется *often* — с буквой t."
       }
      ],
      "other": "Нужно одно слово со значением «часто»."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Обычный глагол — наречие *перед* ним (always goes). am / is / are, can, don't / doesn't — наречие *после* них (is never, can never); в вопросе — перед глаголом (Do you often…?).",
   "items": [
    {
     "q": "Правильно ли стоит наречие частоты?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Перед обычным глаголом; после am / is / are, can, don't / doesn't.",
     "rows": [
      {
       "s": "Leo often helps his classmates.",
       "ok": true,
       "why": "helps — обычный глагол, *often* перед ним — верно.",
       "brief": "often перед глаголом."
      },
      {
       "s": "My cousin never is on time.",
       "ok": false,
       "why": "С is наречие ставим *после* него: My cousin *is never* on time.",
       "brief": "Нужно is never."
      },
      {
       "s": "We can always talk about our problems.",
       "ok": true,
       "why": "*always* после can — верно.",
       "brief": "can always."
      },
      {
       "s": "Anna goes sometimes to the cinema with her friends.",
       "ok": false,
       "why": "Перед обычным глаголом: Anna *sometimes goes* to the cinema.",
       "brief": "Нужно sometimes goes."
      },
      {
       "s": "She doesn't often call me.",
       "ok": true,
       "why": "*often* после doesn't и перед call — верно.",
       "brief": "doesn't often."
      },
      {
       "s": "They are usually polite.",
       "ok": true,
       "why": "*usually* после are — верно.",
       "brief": "are usually."
      }
     ],
     "retry": {
      "q": "Правильно ли стоит наречие частоты?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Перед обычным глаголом; после am / is / are, can, don't / doesn't.",
      "rows": [
       {
        "s": "Mia always shares her sweets.",
        "ok": true,
        "why": "shares — обычный глагол, *always* перед ним — верно.",
        "brief": "always перед глаголом."
       },
       {
        "s": "I usually am tired after school.",
        "ok": false,
        "why": "С am наречие ставим *после* него: I *am usually* tired.",
        "brief": "Нужно am usually."
       },
       {
        "s": "Jack can never sit still.",
        "ok": true,
        "why": "*never* после can — верно.",
        "brief": "can never."
       },
       {
        "s": "My dad tells often funny stories.",
        "ok": false,
        "why": "Перед обычным глаголом: My dad *often tells* funny stories.",
        "brief": "Нужно often tells."
       },
       {
        "s": "We don't usually go out on school nights.",
        "ok": true,
        "why": "*usually* после don't и перед go — верно.",
        "brief": "don't usually."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Поставь наречие на место",
   "say": "Перепиши предложение со словом из скобок.",
   "hint": "Обычный глагол — наречие *перед* ним (always goes). am / is / are, can, don't / doesn't — наречие *после* них (is never, can never); в вопросе — перед глаголом (Do you often…?).",
   "items": [
    {
     "src": "Emma is late for school. (never)",
     "task": "Вставь слово из скобок.",
     "answers": [
      "Emma is never late for school."
     ],
     "why": "С *is* наречие стоит после него: *is never late*.",
     "wrong": [
      {
       "a": [
        "Emma never is late for school."
       ],
       "why": "С am / is / are наречие ставим *после* них: *is never*."
      },
      {
       "a": [
        "Emma isn't never late for school.",
        "Emma is not never late for school."
       ],
       "why": "*never* уже «никогда не» — второе not не нужно: Emma *is never* late."
      }
     ],
     "other": "Перепиши предложение и поставь never сразу после is.",
     "retry": {
      "src": "Our coach is in a bad mood. (never)",
      "task": "Вставь слово из скобок.",
      "answers": [
       "Our coach is never in a bad mood."
      ],
      "why": "С *is* наречие стоит после него: *is never* in a bad mood.",
      "wrong": [
       {
        "a": [
         "Our coach never is in a bad mood."
        ],
        "why": "С am / is / are наречие ставим *после* них: *is never*."
       },
       {
        "a": [
         "Our coach isn't never in a bad mood.",
         "Our coach is not never in a bad mood."
        ],
        "why": "*never* уже «никогда не» — второе not не нужно: Our coach *is never*…"
       }
      ],
      "other": "Перепиши предложение и поставь never сразу после is."
     }
    },
    {
     "src": "My dad shakes hands with my friends. (always)",
     "task": "Вставь слово из скобок.",
     "answers": [
      "My dad always shakes hands with my friends."
     ],
     "why": "shakes — обычный глагол, *always* стоит перед ним.",
     "wrong": [
      {
       "a": [
        "My dad shakes always hands with my friends.",
        "My dad shakes hands always with my friends.",
        "My dad shakes hands with my friends always."
       ],
       "why": "Наречие частоты ставим *перед* обычным глаголом: My dad *always shakes*…"
      },
      {
       "a": [
        "My dad always shake hands with my friends."
       ],
       "why": "Место верное, но глагол не меняется: My dad — he, значит *shakes*."
      }
     ],
     "other": "Перепиши предложение и поставь always прямо перед глаголом shakes.",
     "retry": {
      "src": "Jack forgets my name. (always)",
      "task": "Вставь слово из скобок.",
      "answers": [
       "Jack always forgets my name."
      ],
      "why": "forgets — обычный глагол, *always* стоит перед ним.",
      "wrong": [
       {
        "a": [
         "Jack forgets always my name.",
         "Jack forgets my name always."
        ],
        "why": "Наречие частоты ставим *перед* обычным глаголом: Jack *always forgets*."
       },
       {
        "a": [
         "Jack always forget my name."
        ],
        "why": "Место верное, но глагол не меняется: Jack — he, значит *forgets*."
       }
      ],
      "other": "Перепиши предложение и поставь always прямо перед глаголом forgets."
     }
    },
    {
     "src": "I can say no to my best friend. (never)",
     "task": "Вставь слово из скобок.",
     "answers": [
      "I can never say no to my best friend."
     ],
     "why": "С *can* наречие стоит после него: *can never say*.",
     "wrong": [
      {
       "a": [
        "I never can say no to my best friend."
       ],
       "why": "С can наречие ставим *после* него: *can never*."
      },
      {
       "a": [
        "I can't never say no to my best friend.",
        "I cannot never say no to my best friend."
       ],
       "why": "*never* уже «никогда не» — второе not не нужно: I *can never* say no."
      }
     ],
     "other": "Перепиши предложение и поставь never сразу после can.",
     "retry": {
      "src": "My little brother can sit still. (never)",
      "task": "Вставь слово из скобок.",
      "answers": [
       "My little brother can never sit still."
      ],
      "why": "С *can* наречие стоит после него: *can never sit*.",
      "wrong": [
       {
        "a": [
         "My little brother never can sit still."
        ],
        "why": "С can наречие ставим *после* него: *can never*."
       },
       {
        "a": [
         "My little brother can't never sit still.",
         "My little brother cannot never sit still."
        ],
        "why": "*never* уже «никогда не» — второе not не нужно: *can never* sit still."
       }
      ],
      "other": "Перепиши предложение и поставь never сразу после can."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новый друг",
   "hint": "always — 100%, usually — 75%, often — 50%, sometimes — 25%, never — 0%. Обычный глагол — наречие *перед* ним (always goes). am / is / are, can, don't / doesn't — наречие *после* них (is never, can never); в вопросе — перед глаголом (Do you often…?).",
   "items": [
    {
     "names": [
      "Kate",
      "Leo"
     ],
     "scene": "Кейт расспрашивает Лео о его новом друге Максе.",
     "lines": [
      {
       "who": 0,
       "t": "So what is your new friend Max like?"
      },
      {
       "who": 1,
       "t": "He's great! He ___ funny — he makes everyone laugh.",
       "opts": [
        {
         "t": "is always",
         "ok": true,
         "why": "С is наречие ставим после него: *is always* funny."
        },
        {
         "t": "always is",
         "why": "С am / is / are наречие стоит *после* них: *is always*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Do you ___ meet after school?",
       "opts": [
        {
         "t": "often",
         "ok": true,
         "why": "Do you *often* meet…? — наречие перед глаголом meet."
        },
        {
         "t": "always",
         "why": "*always* — каждый раз, 100%. А Лео отвечает «около трёх раз в неделю» — это *often*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, about three times a week. But he ___ late — it's so annoying!",
       "opts": [
        {
         "t": "sometimes is",
         "why": "С is наречие стоит *после* него: he *is sometimes* late."
        },
        {
         "t": "is sometimes",
         "ok": true,
         "why": "С is наречие ставим после него: he *is sometimes* late."
        }
       ]
      },
      {
       "who": 0,
       "t": "Does he keep secrets?"
      },
      {
       "who": 1,
       "t": "Oh yes. He ___ tells anyone what I say. He's a real friend.",
       "opts": [
        {
         "t": "never",
         "ok": true,
         "why": "*never* — «никогда не», 0%: он ни разу не выдал секрет."
        },
        {
         "t": "doesn't never",
         "why": "*never* уже значит «никогда не» — второе отрицание не нужно: He *never tells*."
        },
        {
         "t": "often",
         "why": "*often* — «часто». Но настоящий друг секреты не выдаёт: *never*."
        }
       ]
      }
     ],
     "retry": {
      "names": [
       "Emma",
       "Ben"
      ],
      "scene": "Эмма и Бен говорят о старшей сестре Бена.",
      "lines": [
       {
        "who": 0,
        "t": "Do you get on well with your sister?"
       },
       {
        "who": 1,
        "t": "Yes, we ___ argue. Well, almost never!",
        "opts": [
         {
          "t": "never",
          "ok": true,
          "why": "*never* — «никогда не»: we *never argue*. Второе not не нужно."
         },
         {
          "t": "don't never",
          "why": "*never* уже значит «никогда не» — второе отрицание не нужно: we *never argue*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Does she ___ help you with your homework?",
        "opts": [
         {
          "t": "often",
          "ok": true,
          "why": "Does she *often* help…? — наречие перед глаголом help."
         },
         {
          "t": "never",
          "why": "*never* — «никогда». Но Бен отвечает «Yes, she does» — она помогает. Нужно *often*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, she does. She ___ busy, but she finds time for me.",
        "opts": [
         {
          "t": "usually is",
          "why": "С is наречие стоит *после* него: She *is usually* busy."
         },
         {
          "t": "is usually",
          "ok": true,
          "why": "С is наречие ставим после него: She *is usually* busy."
         }
        ]
       },
       {
        "who": 0,
        "t": "You are lucky!"
       },
       {
        "who": 1,
        "t": "I know! I can ___ count on her — every single time.",
        "opts": [
         {
          "t": "always",
          "ok": true,
          "why": "Каждый раз, 100% — *always*; после can: I *can always* count on her."
         },
         {
          "t": "sometimes",
          "why": "*sometimes* — «иногда». А тут «каждый раз» — это *always*."
         },
         {
          "t": "always can",
          "why": "can уже есть в предложении, а наречие ставим после него: I *can always*."
         }
        ]
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Где стоит наречие? Разложи по столбикам",
   "hint": "Посмотри, что стоит рядом с наречием: обычный глагол, am / is / are или can / don't / does.",
   "items": [
    {
     "cols": [
      "Перед глаголом",
      "После am / is / are",
      "После can, don't, do / does"
     ],
     "why": "Перед обычным глаголом: often tells. После am / is / are: is always. После can, don't, do / does: can never.",
     "cards": [
      {
       "t": "Max *often* tells jokes.",
       "c": 0,
       "why": "tells — обычный глагол, *often* перед ним."
      },
      {
       "t": "My parents *usually* go out on Fridays.",
       "c": 0,
       "why": "go — обычный глагол, *usually* перед ним."
      },
      {
       "t": "Anna is *always* polite.",
       "c": 1,
       "why": "*always* стоит после is."
      },
      {
       "t": "They are *never* late.",
       "c": 1,
       "why": "*never* стоит после are."
      },
      {
       "t": "Tom can *never* keep a secret.",
       "c": 2,
       "why": "*never* стоит после can."
      },
      {
       "t": "She doesn't *often* go to parties.",
       "c": 2,
       "why": "*often* стоит после doesn't."
      }
     ],
     "retry": {
      "cols": [
       "Перед глаголом",
       "После am / is / are",
       "После can, don't, do / does"
      ],
      "why": "Перед обычным глаголом: always says. После am / is / are: am usually. После can, don't, do / does: can always.",
      "cards": [
       {
        "t": "Ben *always* says hello.",
        "c": 0,
        "why": "says — обычный глагол, *always* перед ним."
       },
       {
        "t": "We *sometimes* chat online.",
        "c": 0,
        "why": "chat — обычный глагол, *sometimes* перед ним."
       },
       {
        "t": "I am *usually* calm.",
        "c": 1,
        "why": "*usually* стоит после am."
       },
       {
        "t": "Lucy is *often* busy.",
        "c": 1,
        "why": "*often* стоит после is."
       },
       {
        "t": "You can *always* call me.",
        "c": 2,
        "why": "*always* стоит после can."
       },
       {
        "t": "We don't *usually* argue.",
        "c": 2,
        "why": "*usually* стоит после don't."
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
   "hint": "Подумай, как часто это бывает по смыслу (каждый раз — always, ни разу — never). И помни: never уже значит «никогда не».",
   "items": [
    {
     "s": "Mark hates noisy parties, so he always goes to them.",
     "bad": 6,
     "fix": [
      "never"
     ],
     "why": "Марк *ненавидит* шумные вечеринки — значит, он *никогда* на них не ходит: *never*.",
     "wrong": [
      {
       "a": [
        "often",
        "usually",
        "sometimes"
       ],
       "why": "Он вечеринки *ненавидит* — значит, не ходит на них вообще: *never*."
      }
     ],
     "pick": {
      "1": "*hates* — верно: «ненавидит».",
      "7": "*goes* — верно: Mark — he, глагол с -s."
     },
     "retry": {
      "s": "Sam is extremely polite — he always forgets to say thank you.",
      "bad": 6,
      "fix": [
       "never"
      ],
      "why": "Сэм *очень вежливый* — значит, он *никогда* не забывает сказать спасибо: *never*.",
      "wrong": [
       {
        "a": [
         "often",
         "usually",
         "sometimes"
        ],
        "why": "Он очень вежливый — значит, не забывает вообще: *never*."
       }
      ],
      "pick": {
       "3": "*polite* — верно: «вежливый».",
       "7": "*forgets* — верно: Sam — he, глагол с -s."
      }
     }
    },
    {
     "s": "Our teacher can't never remember my name.",
     "bad": 2,
     "fix": [
      "can"
     ],
     "why": "*never* уже значит «никогда не», поэтому второе not не нужно: *can never*.",
     "wrong": [
      {
       "a": [
        "cannot",
        "don't",
        "doesn't"
       ],
       "why": "*never* уже «никогда не» — второе отрицание не нужно: *can never*."
      }
     ],
     "pick": {
      "3": "*never* на месте — сразу после can. Ошибка рядом.",
      "4": "*remember* — верно: глагол без to после can."
     },
     "retry": {
      "s": "My little sister can't never keep a secret.",
      "bad": 3,
      "fix": [
       "can"
      ],
      "why": "*never* уже значит «никогда не», поэтому второе not не нужно: *can never*.",
      "wrong": [
       {
        "a": [
         "cannot",
         "don't",
         "doesn't"
        ],
        "why": "*never* уже «никогда не» — второе отрицание не нужно: *can never*."
       }
      ],
      "pick": {
       "4": "*never* на месте — сразу после can. Ошибка рядом.",
       "5": "*keep* — верно: глагол без to после can."
      }
     }
    },
    {
     "s": "My cousin is very honest — she never tells the truth.",
     "bad": 7,
     "fix": [
      "always"
     ],
     "why": "Она *очень честная* — значит, *всегда* говорит правду: *always*.",
     "wrong": [
      {
       "a": [
        "sometimes",
        "often"
       ],
       "why": "Честный человек говорит правду не иногда, а каждый раз: *always*."
      }
     ],
     "pick": {
      "4": "*honest* — верно: «честная».",
      "8": "*tells* — верно: she, глагол с -s."
     },
     "retry": {
      "s": "Grandpa phones us every Sunday without fail — he often forgets.",
      "bad": 9,
      "fix": [
       "never"
      ],
      "why": "Дедушка звонит *каждое* воскресенье без исключений — значит, он *никогда* не забывает: *never*.",
      "wrong": [
       {
        "a": [
         "sometimes",
         "usually",
         "always"
        ],
        "why": "Звонит каждое воскресенье, без пропусков — значит, не забывает ни разу: *never*."
       }
      ],
      "pick": {
       "1": "*phones* — верно: Grandpa — he, глагол с -s.",
       "10": "*forgets* — верно: he, глагол с -s."
      }
     }
    }
   ]
  }
 ]
};
