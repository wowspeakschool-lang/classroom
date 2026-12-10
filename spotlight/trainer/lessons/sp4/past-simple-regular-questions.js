/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-past-simple-regular-questions",
 "grade": 4,
 "group": "7-9",
 "module": "Module 6 · Tell the tale!",
 "topic": "Past Simple",
 "title": "Past Simple: didn't play, Did you play?",
 "video": "7+/Past Simple regular questions and negatives.mp4",
 "memo": {
  "rule": "Говорим «*не* делал» или спрашиваем «делал?» — нужно слово {p:did}. А {o:-ed} у глагола тогда *убираем*.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{g:Да +}",
     "Lulu play{o:ed}.\nЛулу играла."
    ],
    [
     "{r:Нет −}",
     "Lulu {r:didn't} play.\nЛулу не играла."
    ],
    [
     "*Вопрос ?*",
     "{p:Did} Lulu play?\nЛулу играла?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Короткий ответ",
    "head": [
     "Вопрос",
     "{g:Да}",
     "{r:Нет}"
    ],
    "rows": [
     [
      "{p:Did} you …?\nТы …?",
      "Yes, I {g:did}.",
      "No, I {r:didn't}."
     ],
     [
      "{p:Did} Larry …?\nЛарри …?",
      "Yes, he {g:did}.",
      "No, he {r:didn't}."
     ],
     [
      "{p:Did} Lulu …?\nЛулу …?",
      "Yes, she {g:did}.",
      "No, she {r:didn't}."
     ],
     [
      "{p:Did} the hare …?\nЗаяц …?",
      "Yes, it {g:did}.",
      "No, it {r:didn't}."
     ],
     [
      "{p:Did} they …?\nОни …?",
      "Yes, they {g:did}.",
      "No, they {r:didn't}."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She didn't danced.",
    "good": "She didn't dance.",
    "why": "После *didn't* — без *-ed*."
   },
   {
    "bad": "Did you helped Mum?",
    "good": "Did you help Mum?",
    "why": "После *Did you* — без *-ed*."
   },
   {
    "bad": "Did they play? — Yes, they do.",
    "good": "Did they play? — Yes, they did.",
    "why": "Спросили с *Did* — отвечаем с *did*."
   }
  ],
  "remember": "{p:did} уже значит «в прошлом». Поэтому глагол — *без* {o:-ed}: I {r:didn't} play, {p:Did} you play?",
  "note": "didn't = did not. Для всех одинаково: I, you, he, she, it, we, they {r:didn't} play.",
  "examples": [
   {
    "en": "Lulu didn't watch TV yesterday.",
    "ru": "Лулу вчера не смотрела телевизор."
   },
   {
    "en": "Did you help Granny? — Yes, I did.",
    "ru": "Ты помог бабушке? — Да."
   },
   {
    "en": "Did the tortoise stop? — No, it didn't.",
    "ru": "Черепаха остановилась? — Нет."
   },
   {
    "en": "We didn't play in the garden.",
    "ru": "Мы не играли в саду."
   }
  ]
 },
 "exercises": [
  {
   "type": "dialogue",
   "title": "Что ты делал вчера?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Вопрос о прошлом начинается с *Did*. В коротком ответе — *did* или *didn't*. После *didn't* глагол без *-ed*.",
   "items": [
    {
     "names": [
      "Mum",
      "Larry"
     ],
     "scene": "Мама спрашивает Ларри, что он делал вчера.",
     "lines": [
      {
       "who": 0,
       "t": "___ you help Granny yesterday, Larry?",
       "opts": [
        {
         "t": "Did",
         "why": "*yesterday* — это прошлое. Вопрос о прошлом начинается с *Did*: Did you help…?",
         "ok": true
        },
        {
         "t": "Do",
         "why": "*Do* — вопрос про «обычно, всегда». А тут *yesterday* — прошлое: *Did* you help…?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I ___! I cleaned her kitchen.",
       "opts": [
        {
         "t": "did",
         "why": "Ларри говорит *Yes* — значит *did*: Yes, I did.",
         "ok": true
        },
        {
         "t": "didn't",
         "why": "*didn't* — это «нет». А Ларри говорит *Yes* — нужно *did*."
        },
        {
         "t": "helped",
         "why": "В коротком ответе повторяем *did*, а не глагол: *Yes, I did*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good boy! Did Lulu help her too?"
      },
      {
       "who": 1,
       "t": "No, she ___. She played with her friends.",
       "opts": [
        {
         "t": "didn't",
         "why": "Ларри говорит *No* — значит *didn't*: No, she didn't.",
         "ok": true
        },
        {
         "t": "did",
         "why": "*did* — это «да». А Ларри говорит *No* — нужно *didn't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And did you walk the dog?"
      },
      {
       "who": 1,
       "t": "No, I didn't ___ the dog. It rained all day!",
       "opts": [
        {
         "t": "walk",
         "why": "После *didn't* глагол без *-ed*: didn't *walk*.",
         "ok": true
        },
        {
         "t": "walked",
         "why": "*didn't* уже говорит «в прошлом». Второй раз *-ed* не нужно: didn't *walk*."
        }
       ]
      }
     ],
     "why": "Вопрос — *Did* you …? Ответ — Yes, I *did* / No, she *didn't*. После *didn't* — глагол без *-ed*.",
     "retry": {
      "names": [
       "Lulu",
       "Granny"
      ],
      "scene": "Лулу спрашивает бабушку про вчерашний день.",
      "lines": [
       {
        "who": 0,
        "t": "___ you cook pancakes yesterday, Granny?",
        "opts": [
         {
          "t": "Did",
          "why": "*yesterday* — это прошлое. Вопрос о прошлом начинается с *Did*: Did you cook…?",
          "ok": true
         },
         {
          "t": "Do",
          "why": "*Do* — вопрос про «обычно, всегда». А тут *yesterday* — прошлое: *Did* you cook…?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I ___. Larry helped me.",
        "opts": [
         {
          "t": "did",
          "why": "Бабушка говорит *Yes* — значит *did*: Yes, I did.",
          "ok": true
         },
         {
          "t": "didn't",
          "why": "*didn't* — это «нет». А бабушка говорит *Yes* — нужно *did*."
         },
         {
          "t": "cooked",
          "why": "В коротком ответе повторяем *did*, а не глагол: *Yes, I did*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did Grandpa like them?"
       },
       {
        "who": 1,
        "t": "No, he ___. He wanted a cake!",
        "opts": [
         {
          "t": "didn't",
          "why": "Бабушка говорит *No* — значит *didn't*: No, he didn't.",
          "ok": true
         },
         {
          "t": "did",
          "why": "*did* — это «да». А бабушка говорит *No* — нужно *didn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh! I didn't ___ them. Can I have some now?",
        "opts": [
         {
          "t": "try",
          "why": "После *didn't* глагол без *-ed*: didn't *try*.",
          "ok": true
         },
         {
          "t": "tried",
          "why": "*didn't* уже говорит «в прошлом». Второй раз прошлое не нужно: didn't *try*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, of course!"
       }
      ],
      "why": "Вопрос — *Did* you …? Ответ — Yes, I *did* / No, he *didn't*. После *didn't* — глагол без *-ed*."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Да, нет или вопрос?",
   "say": "Разложи предложения по столбикам.",
   "hint": "Посмотри на начало и на глагол: есть ли *-ed*, есть ли *didn't*, стоит ли *Did* первым.",
   "items": [
    {
     "cols": [
      "{g:Да +}",
      "{r:Нет −}",
      "*Вопрос ?*"
     ],
     "cards": [
      {
       "t": "The hare stopped.",
       "c": 0,
       "why": "Глагол с *-ed*, без did — это «да»: заяц остановился."
      },
      {
       "t": "The tortoise didn't stop.",
       "c": 1,
       "why": "*didn't* — это «нет»: черепаха не остановилась."
      },
      {
       "t": "Did the hare wait?",
       "c": 2,
       "why": "Начинается с *Did* и кончается *?* — это вопрос."
      },
      {
       "t": "Larry laughed.",
       "c": 0,
       "why": "Глагол с *-ed*, без did — это «да»: Ларри смеялся."
      },
      {
       "t": "Lulu didn't shout.",
       "c": 1,
       "why": "*didn't* — это «нет»: Лулу не кричала."
      },
      {
       "t": "Did you like the story?",
       "c": 2,
       "why": "Начинается с *Did* и кончается *?* — это вопрос."
      }
     ],
     "why": "«Да» — глагол с *-ed*. «Нет» — *didn't* + глагол без -ed. Вопрос — *Did* в начале.",
     "retry": {
      "cols": [
       "{g:Да +}",
       "{r:Нет −}",
       "*Вопрос ?*"
      ],
      "cards": [
       {
        "t": "Granny cooked pancakes.",
        "c": 0,
        "why": "Глагол с *-ed*, без did — это «да»: бабушка готовила блины."
       },
       {
        "t": "Grandpa didn't like them.",
        "c": 1,
        "why": "*didn't* — это «нет»: дедушке они не понравились."
       },
       {
        "t": "Did Larry help?",
        "c": 2,
        "why": "Начинается с *Did* и кончается *?* — это вопрос."
       },
       {
        "t": "We played football.",
        "c": 0,
        "why": "Глагол с *-ed*, без did — это «да»: мы играли в футбол."
       },
       {
        "t": "They didn't dance.",
        "c": 1,
        "why": "*didn't* — это «нет»: они не танцевали."
       },
       {
        "t": "Did she visit Granny?",
        "c": 2,
        "why": "Начинается с *Did* и кончается *?* — это вопрос."
       }
      ],
      "why": "«Да» — глагол с *-ed*. «Нет» — *didn't* + глагол без -ed. Вопрос — *Did* в начале."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Нажми «Верно» или «Неверно» у каждого предложения.",
   "hint": "*did* уже значит «в прошлом». Нужно ли тогда *-ed* у глагола? И как ответить на вопрос с *Did*?",
   "items": [
    {
     "q": "Правильно ли сказано?",
     "rows": [
      {
       "s": "The tortoise didn't stop.",
       "ok": true,
       "why": "*didn't* + *stop* без -ed. Всё верно.",
       "brief": "didn't + stop."
      },
      {
       "s": "Did the hare jumped?",
       "ok": false,
       "why": "После *Did the hare* глагол без *-ed*. Правильно: Did the hare *jump*?",
       "brief": "Нужно Did … jump."
      },
      {
       "s": "Did you like the story? — Yes, I did.",
       "ok": true,
       "why": "Спросили с *Did* — ответили с *did*. Всё верно.",
       "brief": "Did? — Yes, I did."
      },
      {
       "s": "We didn't listened to the story.",
       "ok": false,
       "why": "После *didn't* глагол без *-ed*. Правильно: We didn't *listen* to the story.",
       "brief": "Нужно didn't listen."
      },
      {
       "s": "Did Lulu laugh? — No, she doesn't.",
       "ok": false,
       "why": "Спросили с *Did* — отвечаем с *didn't*: No, she *didn't*.",
       "brief": "Нужно No, she didn't."
      }
     ],
     "why": "После *didn't* и *Did* глагол без *-ed*. На вопрос с *Did* отвечаем: Yes, I did / No, I didn't.",
     "retry": {
      "q": "Правильно ли сказано?",
      "rows": [
       {
        "s": "Larry didn't clean his room.",
        "ok": true,
        "why": "*didn't* + *clean* без -ed. Всё верно.",
        "brief": "didn't + clean."
       },
       {
        "s": "Did Mum cooked dinner?",
        "ok": false,
        "why": "После *Did Mum* глагол без *-ed*. Правильно: Did Mum *cook* dinner?",
        "brief": "Нужно Did … cook."
       },
       {
        "s": "Did they play football? — No, they didn't.",
        "ok": true,
        "why": "Спросили с *Did* — ответили с *didn't*. Всё верно.",
        "brief": "Did? — No, they didn't."
       },
       {
        "s": "Lulu didn't danced at the party.",
        "ok": false,
        "why": "После *didn't* глагол без *-ed*. Правильно: Lulu didn't *dance* at the party.",
        "brief": "Нужно didn't dance."
       },
       {
        "s": "Did you help Dad? — Yes, I do.",
        "ok": false,
        "why": "Спросили с *Did* — отвечаем с *did*: Yes, I *did*.",
        "brief": "Нужно Yes, I did."
       }
      ],
      "why": "После *didn't* и *Did* глагол без *-ed*. На вопрос с *Did* отвечаем: Yes, I did / No, I didn't."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос — короткий ответ",
   "say": "Найди к каждому вопросу ответ.",
   "hint": "Смотри, про кого вопрос: ты — *I*, мальчик — *he*, девочка — *she*, животное — *it*, много — *they*.",
   "items": [
    {
     "pairs": [
      {
       "l": "Did you like the story?",
       "r": "Yes, I did.",
       "why": "Спросили *you* (ты) — отвечаем *I*: Yes, I did."
      },
      {
       "l": "Did Lulu shout?",
       "r": "No, she didn't.",
       "why": "Лулу — девочка, это *she*: No, she didn't."
      },
      {
       "l": "Did Larry laugh?",
       "r": "Yes, he did.",
       "why": "Ларри — мальчик, это *he*: Yes, he did."
      },
      {
       "l": "Did the hare wait?",
       "r": "No, it didn't.",
       "why": "Заяц — животное, это *it*: No, it didn't."
      },
      {
       "l": "Did your friends dance?",
       "r": "Yes, they did.",
       "why": "Друзей много — это *they*: Yes, they did."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Did you watch TV?",
        "r": "No, I didn't.",
        "why": "Спросили *you* (ты) — отвечаем *I*: No, I didn't."
       },
       {
        "l": "Did Granny cook?",
        "r": "Yes, she did.",
        "why": "Бабушка — это *she*: Yes, she did."
       },
       {
        "l": "Did Dad help?",
        "r": "No, he didn't.",
        "why": "Папа — это *he*: No, he didn't."
       },
       {
        "l": "Did the dog jump?",
        "r": "Yes, it did.",
        "why": "Собака — животное, это *it*: Yes, it did."
       },
       {
        "l": "Did Larry and Lulu play?",
        "r": "No, they didn't.",
        "why": "Ларри и Лулу — их двое, это *they*: No, they didn't."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Вопрос о прошлом начинается с *Did*. Глагол после него — самый простой, без *-ed*.",
   "items": [
    {
     "ru": "Лулу вчера помогала маме?",
     "words": [
      "did",
      "Lulu",
      "help",
      "her",
      "mum",
      "yesterday"
     ],
     "extra": [
      "helped"
     ],
     "answer": "Did Lulu help her mum yesterday?",
     "why": "Вопрос о прошлом: *Did* + Lulu + *help* (без -ed).",
     "extraWhy": {
      "helped": "После *Did Lulu* глагол без *-ed*: Did Lulu *help*?"
     },
     "wrong": [
      {
       "a": "Lulu did help her mum yesterday",
       "why": "В вопросе *Did* ставим первым: *Did Lulu* help…?"
      }
     ],
     "retry": {
      "ru": "Твои друзья танцевали на празднике?",
      "words": [
       "did",
       "your",
       "friends",
       "dance",
       "at",
       "the",
       "party"
      ],
      "extra": [
       "danced"
      ],
      "answer": "Did your friends dance at the party?",
      "why": "Вопрос о прошлом: *Did* + your friends + *dance* (без -d).",
      "extraWhy": {
       "danced": "После *Did your friends* глагол без *-d*: Did your friends *dance*?"
      },
      "wrong": [
       {
        "a": "your friends did dance at the party",
        "why": "В вопросе *Did* ставим первым: *Did your friends* dance…?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди глаголы после didn't и Did",
   "say": "Прочитай, что было вчера, и отметь глаголы.",
   "hint": "Ищи слова *didn't* и *Did*. Какое слово-действие идёт за ними?",
   "items": [
    {
     "task": "Нажми на все глаголы, которые стоят после *didn't* или *Did …*.",
     "text": "Yesterday Larry didn't clean his room. He didn't help Mum. Did he walk the dog? No, he didn't. He played and watched cartoons all day!",
     "ok": [
      3,
      8,
      12
     ],
     "notes": {
      "3": "После *didn't* — *clean* без -ed.",
      "8": "После *didn't* — *help* без -ed.",
      "12": "После *Did he* — *walk* без -ed.",
      "19": "*played* — с -ed: тут нет didn't, это «да».",
      "21": "*watched* — с -ed: тут нет didn't, это «да».",
      "2": "*didn't* — это «не». Нажимать нужно на глагол после него."
     },
     "why": "После *didn't* и *Did* — глагол без -ed: clean, help, walk. А played и watched — это «да», там -ed есть.",
     "retry": {
      "task": "Нажми на все глаголы, которые стоят после *didn't* или *Did …*.",
      "text": "Last Sunday Lulu didn't play in the garden. Did she watch TV? No, she didn't. She cooked pancakes with Granny. Grandpa didn't like them!",
      "ok": [
       4,
       10,
       22
      ],
      "notes": {
       "4": "После *didn't* — *play* без -ed.",
       "10": "После *Did she* — *watch* без -ed.",
       "22": "После *didn't* — *like* без -d.",
       "16": "*cooked* — с -ed: тут нет didn't, это «да».",
       "3": "*didn't* — это «не». Нажимать нужно на глагол после него."
      },
      "why": "После *didn't* и *Did* — глагол без -ed: play, watch, like. А cooked — это «да», там -ed есть."
     }
    }
   ]
  }
 ]
};
