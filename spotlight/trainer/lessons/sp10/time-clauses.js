/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-time-clauses",
 "grade": 10,
 "group": "10+",
 "module": "Module 3 · Schooldays & Work",
 "topic": "Time clauses",
 "title": "Time clauses: when I get home, as soon as I've finished",
 "video": "10+/Time clauses about future.mp4",
 "memo": {
  "rule": "После *when, as soon as, before, after, until, while, by the time, as* о будущем говорим *настоящим* временем. {b:will} — только в главной части.",
  "table": {
   "head": [
    "Главная часть: {b:will}",
    "После when, as soon as…: {g:настоящее}"
   ],
   "rows": [
    [
     "I{b:'ll call} you\nЯ позвоню тебе,",
     "when I {g:get} home.\nкогда приду домой."
    ],
    [
     "We{b:'ll go} out\nМы пойдём гулять,",
     "as soon as it {g:stops} raining.\nкак только кончится дождь."
    ],
    [
     "I{b:'ll wait} here\nЯ подожду здесь,",
     "until you {g:come} back.\nпока ты не вернёшься."
    ]
   ]
  },
  "tables": [
   {
    "title": "Present Perfect — «когда уже сделаю»",
    "head": [
     "Когда",
     "Пример"
    ],
    "rows": [
     [
      "сначала одно *закончится*, потом будет другое",
      "I'll go out {p:as soon as} I{p:'ve finished} my homework.\nЯ пойду гулять, как только сделаю домашнее задание."
     ],
     [
      "{p:have / has} + V3",
      "You can watch TV {p:after} you{p:'ve done} the washing-up.\nМожешь смотреть телевизор, после того как помоешь посуду."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I'll call you when I will get home.",
    "good": "I'll call you when I get home.",
    "why": "После *when* — Present Simple, не will."
   },
   {
    "bad": "Wait here until I will come back.",
    "good": "Wait here until I come back.",
    "why": "После *until* — Present Simple, не will."
   },
   {
    "bad": "When I finish school, I study Medicine.",
    "good": "When I finish school, I will study Medicine.",
    "why": "В главной части о будущем — *will*."
   }
  ],
  "remember": "В части со словом времени (when, as soon as, before, after, until, by the time) — {r:никогда не will}. Только {g:Present Simple} (I get) или {p:Present Perfect} (I've finished).",
  "note": "when — когда; as soon as — как только; before — перед тем как; after — после того как; until / till — пока не; while — пока, в то время как; by the time — к тому времени как; as — когда, по мере того как. Если часть со словом времени стоит первой, после неё запятая: When I get home, I'll call you.",
  "examples": [
   {
    "en": "I'll call you when I finish work.",
    "ru": "Я позвоню тебе, когда закончу работу."
   },
   {
    "en": "As soon as I get my results, I'll tell you.",
    "ru": "Как только получу результаты, я тебе скажу."
   },
   {
    "en": "Don't start until the teacher tells you.",
    "ru": "Не начинай, пока учитель не скажет."
   },
   {
    "en": "You can go out after you've done your homework.",
    "ru": "Можешь пойти гулять, после того как сделаешь уроки."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери подходящую форму",
   "hint": "После when, as soon as, before, after, until — настоящее время: Present Simple (I get) или Present Perfect (I've done), не will.",
   "items": [
    {
     "q": "I'll phone you as soon as I ___ my exam results.",
     "opts": [
      {
       "t": "get",
       "ok": true,
       "why": "После *as soon as* о будущем говорят настоящим временем, will не ставят: as soon as I *get*."
      },
      {
       "t": "will get",
       "why": "После *as soon as* о будущем говорят настоящим временем, will не ставят: as soon as I *get*."
      },
      {
       "t": "got",
       "why": "Это прошедшее время. Речь о будущем, а после слова времени нужно настоящее: as soon as I *get*."
      }
     ],
     "retry": {
      "q": "We'll start the lesson when everyone ___ here.",
      "opts": [
       {
        "t": "is",
        "ok": true,
        "why": "После *when* о будущем говорят настоящим временем, will не ставят: when everyone *is* here."
       },
       {
        "t": "will be",
        "why": "После *when* о будущем говорят настоящим временем, will не ставят: when everyone *is* here."
       },
       {
        "t": "was",
        "why": "Это прошедшее время. Речь о будущем, а после слова времени нужно настоящее: when everyone *is* here."
       }
      ]
     }
    },
    {
     "q": "Before you ___ the classroom, close the windows, please.",
     "opts": [
      {
       "t": "leave",
       "ok": true,
       "why": "После *before* о будущем говорят настоящим временем, will не ставят: before you *leave*."
      },
      {
       "t": "will leave",
       "why": "После *before* о будущем говорят настоящим временем, will не ставят: before you *leave*."
      },
      {
       "t": "left",
       "why": "Это прошедшее время. Речь о будущем, а после слова времени нужно настоящее: before you *leave*."
      }
     ],
     "retry": {
      "q": "Don't start the test until the teacher ___ you.",
      "opts": [
       {
        "t": "tells",
        "ok": true,
        "why": "После *until* о будущем говорят настоящим временем, will не ставят: until the teacher *tells* you."
       },
       {
        "t": "will tell",
        "why": "После *until* о будущем говорят настоящим временем, will не ставят: until the teacher *tells* you."
       },
       {
        "t": "tell",
        "why": "*the teacher* — это he / she: нужно -s, *tells*."
       }
      ]
     }
    },
    {
     "q": "You can go out as soon as you ___ your homework.",
     "opts": [
      {
       "t": "have done",
       "ok": true,
       "why": "Сначала домашнее задание должно быть *сделано*, потом гулять — Present Perfect: as soon as you *have done*."
      },
      {
       "t": "will have done",
       "why": "После *as soon as* о будущем говорят настоящим временем, will не ставят: as soon as you *have done*."
      },
      {
       "t": "will do",
       "why": "После *as soon as* о будущем говорят настоящим временем, will не ставят: as soon as you *have done*."
      }
     ],
     "retry": {
      "q": "I'll lend you the book after I ___ it.",
      "opts": [
       {
        "t": "have read",
        "ok": true,
        "why": "Сначала книга должна быть *прочитана* — Present Perfect: after I *have read* it."
       },
       {
        "t": "will have read",
        "why": "После *after* о будущем говорят настоящим временем, will не ставят: after I *have read* it."
       },
       {
        "t": "will read",
        "why": "После *after* о будущем говорят настоящим временем, will не ставят: after I *have read* it."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди глаголы после слов времени",
   "hint": "Смотри на часть, которая начинается с when, as soon as, before, after, until. В другой части — will.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые стоят после when, as soon as, before, after, until (они в настоящем времени, хотя речь о будущем).",
     "text": "Next year Max will leave school. When he finishes his exams, he will travel around Europe. He will look for a job as soon as he comes back. Before he starts university, he will save some money.",
     "ok": [
      8,
      26,
      30
     ],
     "notes": {
      "8": "When he *finishes* — после when настоящее время, хотя это будущее.",
      "26": "as soon as he *comes* back — после as soon as настоящее время.",
      "30": "Before he *starts* — после before настоящее время.",
      "4": "will leave — обычное предложение о будущем, слова времени тут нет.",
      "13": "will travel — главная часть, здесь как обычно will.",
      "18": "will look — главная часть, здесь как обычно will.",
      "34": "will save — главная часть, здесь как обычно will."
     },
     "why": "После when, as soon as, before — настоящее время: finishes, comes, starts. В главной части — will.",
     "retry": {
      "task": "Нажми на все глаголы, которые стоят после when, as soon as, before, after, until (они в настоящем времени, хотя речь о будущем).",
      "text": "Ann is nervous about her job interview tomorrow. She will check her CV again before she goes to bed. When she arrives at the office, she will smile and say hello. She won't relax until the interview is over.",
      "ok": [
       16,
       21,
       37
      ],
      "notes": {
       "16": "before she *goes* to bed — после before настоящее время.",
       "21": "When she *arrives* — после when настоящее время.",
       "37": "until the interview *is* over — после until настоящее время.",
       "1": "Ann is nervous — Энн волнуется сейчас, слова времени тут нет.",
       "10": "will check — главная часть, здесь как обычно will.",
       "27": "will smile — главная часть, здесь как обычно will.",
       "33": "won't relax — главная часть, здесь как обычно will (won't)."
      },
      "why": "После before, when, until — настоящее время: goes, arrives, is over. В главной части — will / won't."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Впиши глагол из скобок в нужной форме. Подумай, в какой части предложения пропуск.",
   "hint": "После when, as soon as, before, after, until — Present Simple или Present Perfect. В главной части — will.",
   "items": [
    {
     "q": "I'll text you when I ___ (arrive) at the station.",
     "answers": [
      "arrive"
     ],
     "why": "После *when* о будущем говорят настоящим временем, will не ставят: when I *arrive*.",
     "wrong": [
      {
       "a": [
        "will arrive",
        "'ll arrive"
       ],
       "why": "После *when* о будущем говорят настоящим временем, will не ставят: when I *arrive*."
      },
      {
       "a": [
        "arrived"
       ],
       "why": "Это прошедшее время. Речь о будущем, а после слова времени нужно настоящее: when I *arrive*."
      }
     ],
     "other": "Впиши глагол в Present Simple.",
     "retry": {
      "q": "We'll have lunch after the lesson ___ (finish).",
      "answers": [
       "finishes",
       "has finished",
       "'s finished"
      ],
      "why": "После *after* о будущем говорят настоящим временем, will не ставят: after the lesson *finishes*.",
      "wrong": [
       {
        "a": [
         "will finish",
         "'ll finish"
        ],
        "why": "После *after* о будущем говорят настоящим временем, will не ставят: after the lesson *finishes*."
       },
       {
        "a": [
         "finish"
        ],
        "why": "*the lesson* — это it: нужно -s, *finishes*."
       }
      ],
      "other": "Впиши глагол в Present Simple."
     }
    },
    {
     "q": "As soon as I get my results, I ___ (call) you.",
     "answers": [
      "will call",
      "'ll call",
      "am going to call",
      "'m going to call"
     ],
     "why": "В главной части о будущем говорят как обычно — с *will*: *I'll call* you.",
     "wrong": [
      {
       "a": [
        "call"
       ],
       "why": "*I call* — «я (обычно) звоню». Это главная часть, а не часть с as soon as: о будущем — *I'll call*."
      }
     ],
     "other": "Это главная часть — впиши will и глагол.",
     "retry": {
      "q": "When she finishes school, she ___ (study) Law.",
      "answers": [
       "will study",
       "'ll study",
       "is going to study",
       "'s going to study"
      ],
      "why": "В главной части о будущем говорят как обычно — с *will*: she *will study* Law.",
      "wrong": [
       {
        "a": [
         "studies"
        ],
        "why": "*she studies* — «она (обычно) изучает». Это главная часть, а не часть с when: о будущем — *she'll study*."
       }
      ],
      "other": "Это главная часть — впиши will и глагол."
     }
    },
    {
     "q": "You can't go to the party until you ___ (do) the washing-up.",
     "answers": [
      "have done",
      "'ve done",
      "do"
     ],
     "why": "После *until* — настоящее время: until you *have done* (Present Perfect — «пока не сделаешь до конца»). Можно и until you do.",
     "wrong": [
      {
       "a": [
        "will do",
        "'ll do",
        "will have done"
       ],
       "why": "После *until* о будущем говорят настоящим временем, will не ставят: until you *have done*."
      },
      {
       "a": [
        "did"
       ],
       "why": "Это прошедшее время. Речь о будущем, а после слова времени нужно настоящее: until you *have done*."
      }
     ],
     "other": "Впиши have и третью форму глагола (Present Perfect).",
     "retry": {
      "q": "I'll give you my notes as soon as I ___ (write) them.",
      "answers": [
       "have written",
       "'ve written",
       "write"
      ],
      "why": "После *as soon as* — настоящее время: as soon as I *have written* them (Present Perfect — «как только допишу»).",
      "wrong": [
       {
        "a": [
         "will write",
         "'ll write",
         "will have written"
        ],
        "why": "После *as soon as* о будущем говорят настоящим временем, will не ставят: as soon as I *have written*."
       },
       {
        "a": [
         "wrote"
        ],
        "why": "Это прошедшее время. Речь о будущем, а после слова времени нужно настоящее: as soon as I *have written*."
       },
       {
        "a": [
         "have wrote",
         "'ve wrote"
        ],
        "why": "*wrote* — вторая форма. После *have* нужна третья: *written*."
       }
      ],
      "other": "Впиши have и третью форму глагола (Present Perfect)."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Собери предложения",
   "say": "Соедини начало и конец предложения.",
   "hint": "После слова времени — настоящее время (I come, she sees, I'm away). Подбирай по смыслу.",
   "items": [
    {
     "pairs": [
      {
       "l": "Wait here until",
       "r": "I come back.",
       "why": "«Жди здесь, пока я не вернусь» — until I come (не will come)."
      },
      {
       "l": "Mum will be angry when",
       "r": "she sees this mess.",
       "why": "«Мама рассердится, когда увидит этот беспорядок» — when she sees."
      },
      {
       "l": "Switch off the lights before",
       "r": "you leave the room.",
       "why": "«Выключи свет, перед тем как выйти» — before you leave."
      },
      {
       "l": "I'll tell you the news as soon as",
       "r": "I hear from the university.",
       "why": "«Расскажу, как только получу ответ из университета» — as soon as I hear."
      },
      {
       "l": "Can you feed the cat while",
       "r": "I'm away?",
       "why": "«Покормишь кота, пока меня не будет?» — while I'm away (не will be)."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Don't open the envelope until",
        "r": "the teacher tells you.",
        "why": "«Не открывай конверт, пока учитель не скажет» — until the teacher tells."
       },
       {
        "l": "We'll buy a new laptop when",
        "r": "Dad gets paid.",
        "why": "«Купим новый ноутбук, когда папа получит зарплату» — when Dad gets paid."
       },
       {
        "l": "Have a good breakfast before",
        "r": "you go to your exam.",
        "why": "«Хорошо позавтракай перед экзаменом» — before you go."
       },
       {
        "l": "I'll send you a message as soon as",
        "r": "the train arrives.",
        "why": "«Напишу, как только поезд прибудет» — as soon as the train arrives."
       },
       {
        "l": "Please look after my bag while",
        "r": "I'm in the shop.",
        "why": "«Присмотри за сумкой, пока я в магазине» — while I'm in the shop."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "После when, as soon as, before, after, until, by the time — без will.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I'll call you when I get home.",
       "ok": true,
       "why": "Всё верно: when I get — настоящее время, I'll call — главная часть.",
       "brief": "Всё на месте."
      },
      {
       "s": "We'll wait until the rain will stop.",
       "ok": false,
       "why": "После *until* о будущем говорят настоящим временем, will не ставят: until the rain *stops*.",
       "brief": "После until — без will."
      },
      {
       "s": "As soon as I've finished my essay, I'll help you.",
       "ok": true,
       "why": "Всё верно: as soon as + Present Perfect, потом I'll help.",
       "brief": "Всё на месте."
      },
      {
       "s": "Before you will go, close the door.",
       "ok": false,
       "why": "После *before* о будущем говорят настоящим временем, will не ставят: Before you *go*.",
       "brief": "После before — без will."
      },
      {
       "s": "She'll be happy when she hears the news.",
       "ok": true,
       "why": "Всё верно: when she hears — настоящее время.",
       "brief": "Всё на месте."
      }
     ],
     "why": "После when, as soon as, before, after, until — Present Simple или Present Perfect, а will — в главной части.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "I'll lend you my notes after I've read them.",
        "ok": true,
        "why": "Всё верно: after + Present Perfect.",
        "brief": "Всё на месте."
       },
       {
        "s": "Call me as soon as you will arrive.",
        "ok": false,
        "why": "После *as soon as* о будущем говорят настоящим временем, will не ставят: as soon as you *arrive*.",
        "brief": "После as soon as — без will."
       },
       {
        "s": "We'll start when everyone is here.",
        "ok": true,
        "why": "Всё верно: when everyone is — настоящее время.",
        "brief": "Всё на месте."
       },
       {
        "s": "By the time we will get there, the film will have started.",
        "ok": false,
        "why": "После *by the time* о будущем говорят настоящим временем, will не ставят: By the time we *get* there.",
        "brief": "После by the time — без will."
       },
       {
        "s": "Don't leave until the bell rings.",
        "ok": true,
        "why": "Всё верно: until the bell rings — настоящее время.",
        "brief": "Всё на месте."
       }
      ],
      "why": "После when, as soon as, before, after, until, by the time — Present Simple или Present Perfect, а will — в главной части."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Составь предложение",
   "hint": "Главная часть — will (won't). После as soon as, when, after, until — Present Simple или Present Perfect.",
   "items": [
    {
     "src": "(I / go on holiday / as soon as / I / finish / my exams)",
     "task": "Составь предложение о будущем. Слова — в том же порядке.",
     "answers": [
      "I'll go on holiday as soon as I finish my exams.",
      "I will go on holiday as soon as I finish my exams.",
      "I'll go on holiday as soon as I've finished my exams.",
      "I will go on holiday as soon as I've finished my exams.",
      "I'll go on holiday as soon as I have finished my exams.",
      "I will go on holiday as soon as I have finished my exams."
     ],
     "why": "Главная часть — *I'll go*, после as soon as — *I finish* (или I've finished).",
     "wrong": [
      {
       "a": [
        "I'll go on holiday as soon as I will finish my exams.",
        "I will go on holiday as soon as I will finish my exams."
       ],
       "why": "После *as soon as* о будущем говорят настоящим временем, will не ставят: as soon as I *finish*."
      },
      {
       "a": [
        "I go on holiday as soon as I finish my exams."
       ],
       "why": "В главной части о будущем говорят как обычно — с *will*: *I'll go* on holiday."
      }
     ],
     "other": "Начни с I'll go on holiday as soon as…",
     "retry": {
      "src": "(We / have dinner / when / Dad / come home)",
      "task": "Составь предложение о будущем. Слова — в том же порядке.",
      "answers": [
       "We'll have dinner when Dad comes home.",
       "We will have dinner when Dad comes home.",
       "We'll have dinner when Dad has come home.",
       "We will have dinner when Dad has come home.",
       "We'll have dinner when Dad's come home.",
       "We will have dinner when Dad's come home."
      ],
      "why": "Главная часть — *We'll have* dinner, после when — *Dad comes* home.",
      "wrong": [
       {
        "a": [
         "We'll have dinner when Dad will come home.",
         "We will have dinner when Dad will come home."
        ],
        "why": "После *when* о будущем говорят настоящим временем, will не ставят: when Dad *comes* home."
       },
       {
        "a": [
         "We'll have dinner when Dad come home.",
         "We will have dinner when Dad come home."
        ],
        "why": "*Dad* — это he: нужно -s, *comes*."
       }
      ],
      "other": "Начни с We'll have dinner when…"
     }
    },
    {
     "src": "(Tom / play / computer games / after / he / do / his homework)",
     "task": "Составь предложение о будущем. Слова — в том же порядке.",
     "answers": [
      "Tom will play computer games after he has done his homework.",
      "Tom'll play computer games after he has done his homework.",
      "Tom will play computer games after he's done his homework.",
      "Tom'll play computer games after he's done his homework.",
      "Tom will play computer games after he does his homework.",
      "Tom'll play computer games after he does his homework."
     ],
     "why": "Главная часть — *Tom will play*, после after — *he has done* (Present Perfect: сначала закончит уроки).",
     "wrong": [
      {
       "a": [
        "Tom will play computer games after he will do his homework.",
        "Tom will play computer games after he will have done his homework."
       ],
       "why": "После *after* о будущем говорят настоящим временем, will не ставят: after he *has done*."
      },
      {
       "a": [
        "Tom will play computer games after he have done his homework."
       ],
       "why": "*he* — нужно *has*: after he has done."
      }
     ],
     "other": "Начни с Tom will play computer games after…",
     "retry": {
      "src": "(I / not / leave / until / you / finish / your test)",
      "task": "Учитель говорит ученику. Составь предложение. Слова — в том же порядке.",
      "answers": [
       "I won't leave until you have finished your test.",
       "I will not leave until you have finished your test.",
       "I won't leave until you've finished your test.",
       "I will not leave until you've finished your test.",
       "I won't leave until you finish your test.",
       "I will not leave until you finish your test."
      ],
      "why": "Главная часть — *I won't leave*, после until — *you have finished* (или you finish).",
      "wrong": [
       {
        "a": [
         "I won't leave until you will finish your test.",
         "I won't leave until you will have finished your test."
        ],
        "why": "После *until* о будущем говорят настоящим временем, will не ставят: until you *have finished*."
       },
       {
        "a": [
         "I don't leave until you finish your test."
        ],
        "why": "В главной части о будущем говорят как обычно — с *will*: *I won't leave*."
       }
      ],
      "other": "Начни с I won't leave until…"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Собеседование",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "После when, as soon as, before, after, until — настоящее время (или Present Perfect), без will.",
   "items": [
    {
     "names": [
      "Ryan",
      "Mum"
     ],
     "scene": "Завтра у Райана собеседование: он хочет летом подработать в кафе.",
     "lines": [
      {
       "who": 0,
       "t": "Mum, my job interview at the café is tomorrow!"
      },
      {
       "who": 1,
       "t": "Great! Will you call me when it ___?",
       "opts": [
        {
         "t": "finishes",
         "ok": true,
         "why": "После *when* о будущем говорят настоящим временем, will не ставят: when it *finishes*."
        },
        {
         "t": "will finish",
         "why": "После *when* о будущем говорят настоящим временем, will не ставят: when it *finishes*."
        },
        {
         "t": "finished",
         "why": "Это прошедшее время. Речь о будущем, а после слова времени нужно настоящее: when it *finishes*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Of course. I'll call you as soon as I ___ the café.",
       "opts": [
        {
         "t": "leave",
         "ok": true,
         "why": "После *as soon as* о будущем говорят настоящим временем, will не ставят: as soon as I *leave*."
        },
        {
         "t": "will leave",
         "why": "После *as soon as* о будущем говорят настоящим временем, will не ставят: as soon as I *leave*."
        },
        {
         "t": "left",
         "why": "Это прошедшее время. Речь о будущем, а после слова времени нужно настоящее: as soon as I *leave*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And before you ___, have a good breakfast!",
       "opts": [
        {
         "t": "go",
         "ok": true,
         "why": "После *before* о будущем говорят настоящим временем, will не ставят: before you *go*."
        },
        {
         "t": "will go",
         "why": "После *before* о будущем говорят настоящим временем, will не ставят: before you *go*."
        },
        {
         "t": "went",
         "why": "Это прошедшее время. Речь о будущем, а после слова времени нужно настоящее: before you *go*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK! I'll practise my answers after I ___ my homework.",
       "opts": [
        {
         "t": "have finished",
         "ok": true,
         "why": "Сначала домашнее задание будет *закончено* — Present Perfect: after I *have finished*."
        },
        {
         "t": "will have finished",
         "why": "После *after* о будущем говорят настоящим временем, will не ставят: after I *have finished*."
        },
        {
         "t": "will finish",
         "why": "После *after* о будущем говорят настоящим временем, will не ставят: after I *have finished*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Good! Good luck, Ryan!"
      }
     ],
     "why": "После when, as soon as, before, after — Present Simple или Present Perfect. will — только в главной части (I'll call you).",
     "retry": {
      "names": [
       "Ella",
       "Dad"
      ],
      "scene": "Завтра Элла уезжает в летний лагерь.",
      "lines": [
       {
        "who": 0,
        "t": "Dad, the camp bus leaves at 8 tomorrow."
       },
       {
        "who": 1,
        "t": "OK. Wake me up when you ___.",
        "opts": [
         {
          "t": "get up",
          "ok": true,
          "why": "После *when* о будущем говорят настоящим временем, will не ставят: when you *get up*."
         },
         {
          "t": "will get up",
          "why": "После *when* о будущем говорят настоящим временем, will не ставят: when you *get up*."
         },
         {
          "t": "got up",
          "why": "Это прошедшее время. Речь о будущем, а после слова времени нужно настоящее: when you *get up*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Sure. And I'll text you as soon as we ___ at the camp.",
        "opts": [
         {
          "t": "arrive",
          "ok": true,
          "why": "После *as soon as* о будущем говорят настоящим временем, will не ставят: as soon as we *arrive*."
         },
         {
          "t": "will arrive",
          "why": "После *as soon as* о будущем говорят настоящим временем, will не ставят: as soon as we *arrive*."
         },
         {
          "t": "arrived",
          "why": "Это прошедшее время. Речь о будущем, а после слова времени нужно настоящее: as soon as we *arrive*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Thanks! And don't go swimming until the teacher ___ it's OK.",
        "opts": [
         {
          "t": "says",
          "ok": true,
          "why": "После *until* о будущем говорят настоящим временем, will не ставят: until the teacher *says*."
         },
         {
          "t": "will say",
          "why": "После *until* о будущем говорят настоящим временем, will не ставят: until the teacher *says*."
         },
         {
          "t": "say",
          "why": "*the teacher* — это he / she: нужно -s, *says*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Dad! I'll go swimming after I ___ my things.",
        "opts": [
         {
          "t": "have unpacked",
          "ok": true,
          "why": "Сначала вещи будут *разобраны* — Present Perfect: after I *have unpacked*."
         },
         {
          "t": "will have unpacked",
          "why": "После *after* о будущем говорят настоящим временем, will не ставят: after I *have unpacked*."
         },
         {
          "t": "will unpack",
          "why": "После *after* о будущем говорят настоящим временем, will не ставят: after I *have unpacked*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Ha-ha! Have fun!"
       }
      ],
      "why": "После when, as soon as, until, after — Present Simple или Present Perfect. will — только в главной части (I'll text you)."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное (можно два слова).",
   "hint": "После when, as soon as, before, after, until — без will. В главной части — will. После have — третья форма.",
   "items": [
    {
     "s": "I'll text you when I'll be at the station.",
     "bad": 4,
     "fix": [
      "I'm",
      "I am"
     ],
     "why": "После *when* о будущем говорят настоящим временем, will не ставят: when *I'm* at the station.",
     "wrong": [
      {
       "a": [
        "I will"
       ],
       "why": "После *when* о будущем говорят настоящим временем, will не ставят: when *I'm* at the station."
      },
      {
       "a": [
        "I was"
       ],
       "why": "Это прошедшее время. Речь о будущем, а после слова времени нужно настоящее: when *I'm* at the station."
      }
     ],
     "retry": {
      "s": "We'll go out as soon as it'll be dry.",
      "bad": 6,
      "fix": [
       "it's",
       "it is"
      ],
      "why": "После *as soon as* о будущем говорят настоящим временем, will не ставят: as soon as *it's* dry.",
      "wrong": [
       {
        "a": [
         "it will"
        ],
        "why": "После *as soon as* о будущем говорят настоящим временем, will не ставят: as soon as *it's* dry."
       },
       {
        "a": [
         "it was"
        ],
        "why": "Это прошедшее время. Речь о будущем, а после слова времени нужно настоящее: as soon as *it's* dry."
       }
      ]
     }
    },
    {
     "s": "When I finish school, I study Medicine.",
     "bad": 5,
     "fix": [
      "will study",
      "am going to study"
     ],
     "why": "В главной части о будущем говорят как обычно — с *will*: I *will study* Medicine.",
     "wrong": [
      {
       "a": [
        "studies"
       ],
       "why": "С *I* окончание -s не ставят. Да и нужно будущее: I *will study*."
      }
     ],
     "retry": {
      "s": "As soon as I get my first salary, I buy a new phone.",
      "bad": 9,
      "fix": [
       "will buy",
       "am going to buy"
      ],
      "why": "В главной части о будущем говорят как обычно — с *will*: I *will buy* a new phone.",
      "wrong": [
       {
        "a": [
         "bought"
        ],
        "why": "Это прошлое. В главной части о будущем — *will buy*."
       }
      ]
     }
    },
    {
     "s": "You can watch TV after you have finish your homework.",
     "bad": 7,
     "fix": [
      "finished"
     ],
     "why": "Present Perfect: have + третья форма — after you have *finished*.",
     "wrong": [
      {
       "a": [
        "finishing"
       ],
       "why": "После *have* — третья форма: *finished*."
      }
     ],
     "retry": {
      "s": "I'll help you as soon as I've wrote my essay.",
      "bad": 7,
      "fix": [
       "written"
      ],
      "why": "*wrote* — вторая форма. После *I've* нужна третья: *written*.",
      "wrong": [
       {
        "a": [
         "write"
        ],
        "why": "После *I've* — третья форма: *written*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Главная часть — will ('ll). После when, as soon as, after — настоящее время, без will. Часть со словом времени может стоять и первой — тогда после неё запятая.",
   "items": [
    {
     "ru": "Я позвоню тебе, когда приду домой.",
     "words": [
      "I'll",
      "call",
      "you",
      "when",
      "I",
      "get",
      "home."
     ],
     "extra": [
      "will"
     ],
     "answer": "I'll call you when I get home.",
     "alt": [
      "When I get home, I'll call you."
     ],
     "why": "Главная часть — *I'll call*, после when — *I get*.",
     "wrong": [
      {
       "a": "I'll call you I get home when.",
       "why": "*when* стоит перед I get home: when I get home."
      }
     ],
     "extraWhy": {
      "will": "После *when* will не ставят: when I get home. Будущее уже есть в I'll call."
     },
     "other": "Начни с I'll call you… или с When I get home,…",
     "retry": {
      "ru": "Мы начнём, как только все придут.",
      "words": [
       "We'll",
       "start",
       "as",
       "soon",
       "as",
       "everyone",
       "arrives."
      ],
      "extra": [
       "will"
      ],
      "answer": "We'll start as soon as everyone arrives.",
      "alt": [
       "As soon as everyone arrives, we'll start."
      ],
      "why": "Главная часть — *We'll start*, после as soon as — *everyone arrives*.",
      "wrong": [
       {
        "a": "We'll start everyone arrives as soon as.",
        "why": "*as soon as* стоит перед everyone arrives."
       }
      ],
      "extraWhy": {
       "will": "После *as soon as* will не ставят: as soon as everyone arrives. Будущее уже есть в We'll start."
      },
      "other": "Начни с We'll start… или с As soon as everyone arrives,…"
     }
    },
    {
     "ru": "Я помогу тебе, как только закончу сочинение.",
     "words": [
      "I'll",
      "help",
      "you",
      "as",
      "soon",
      "as",
      "I've",
      "finished",
      "my",
      "essay."
     ],
     "extra": [
      "will"
     ],
     "answer": "I'll help you as soon as I've finished my essay.",
     "alt": [
      "As soon as I've finished my essay, I'll help you."
     ],
     "why": "Главная часть — *I'll help*, после as soon as — Present Perfect: *I've finished*.",
     "wrong": [
      {
       "a": "I'll help you I've finished as soon as my essay.",
       "why": "*as soon as* стоит перед I've finished."
      }
     ],
     "extraWhy": {
      "will": "После *as soon as* will не ставят: as soon as I've finished."
     },
     "other": "Начни с I'll help you… или с As soon as I've finished…",
     "retry": {
      "ru": "Можешь пойти гулять, после того как сделаешь уроки.",
      "words": [
       "You",
       "can",
       "go",
       "out",
       "after",
       "you've",
       "done",
       "your",
       "homework."
      ],
      "extra": [
       "will"
      ],
      "answer": "You can go out after you've done your homework.",
      "alt": [
       "After you've done your homework, you can go out."
      ],
      "why": "После after — Present Perfect: *you've done*.",
      "wrong": [
       {
        "a": "You can go out you've done after your homework.",
        "why": "*after* стоит перед you've done."
       }
      ],
      "extraWhy": {
       "will": "После *after* will не ставят: after you've done."
      },
      "other": "Начни с You can go out… или с After you've done…"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После when, as soon as, before, after, until — настоящее время. В главной части и в обычном предложении о будущем — will.",
   "items": [
    {
     "q": "В трёх предложениях вместо «…» нужно настоящее время, а в одном — will. Найди его.",
     "cards": [
      {
       "t": "I'll phone you when I … (get) home.",
       "why": "После when — настоящее время: when I get home."
      },
      {
       "t": "Wait until the bell … (ring).",
       "why": "После until — настоящее время: until the bell rings."
      },
      {
       "t": "I'm sure you … (pass) the test.",
       "ok": true,
       "why": "Здесь нет слова времени, это мнение (I'm sure): you'll pass. Нужно will."
      },
      {
       "t": "Before you … (leave), switch off the computer.",
       "why": "После before — настоящее время: before you leave."
      }
     ],
     "why": "После when, until, before — настоящее время. Лишнее — обычное предложение о будущем с will.",
     "retry": {
      "q": "В трёх предложениях вместо «…» нужно настоящее время, а в одном — will. Найди его.",
      "cards": [
       {
        "t": "We'll start as soon as Tom … (arrive).",
        "why": "После as soon as — настоящее время: as soon as Tom arrives."
       },
       {
        "t": "After the lesson … (end), we'll go to the park.",
        "why": "После after — настоящее время: after the lesson ends."
       },
       {
        "t": "When I finish school, I … (go) to university.",
        "ok": true,
        "why": "Пропуск — в главной части (I … to university): о будущем — I'll go. Нужно will."
       },
       {
        "t": "Don't open the door until I … (say) so.",
        "why": "После until — настоящее время: until I say so."
       }
      ],
      "why": "После as soon as, after, until — настоящее время. Лишнее — главная часть, там нужно will."
     }
    }
   ]
  }
 ]
};
