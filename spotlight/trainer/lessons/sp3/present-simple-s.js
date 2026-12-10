/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-present-simple-s",
 "grade": 3,
 "group": "7-9",
 "module": "Module 8 · Day by day",
 "topic": "Present Simple",
 "title": "he plays, she watches, he studies",
 "memo": {
  "rule": "Говорим про *одного* (he, she, it, Lulu) — к действию добавляем на конце {o:s} или {o:es}. Смотри на *конец* слова!",
  "tables": [
   {
    "title": "Как написать",
    "head": [
     "",
     "Что делаем",
     "Пример"
    ],
    "rows": [
     [
      "Почти все слова",
      "+ {o:s}",
      "read → read{o:s}\nчитает"
     ],
     [
      "*ss, sh, ch,\nx, o*",
      "+ {o:es}",
      "watch → watch{o:es}\nсмотрит\ngo → go{o:es}\nидёт"
     ],
     [
      "Согласная + *y*",
      "{p:y} → {o:ies}",
      "study → stud{o:ies}\nучит"
     ],
     [
      "Гласная + *y*",
      "+ {o:s}",
      "play → play{o:s}\nиграет"
     ]
    ]
   },
   {
    "title": "Как сказать",
    "head": [
     "",
     "Слово кончается на",
     "Пример"
    ],
    "rows": [
     [
      "{b:[с]}",
      "[к], [п], [т], [ф]",
      "eat{o:s} [итс]\nест"
     ],
     [
      "{b:[из]}",
      "[ш], [ч], [с], [з]",
      "watch{o:es} [вочиз]\nсмотрит"
     ],
     [
      "{b:[з]}",
      "все другие звуки",
      "swim{o:s} [свимз]\nплавает"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Larry watchs TV.",
    "good": "Larry watches TV.",
    "why": "После *ch* пишем *-es*."
   },
   {
    "bad": "Chuckles studys English.",
    "good": "Chuckles studies English.",
    "why": "Перед y согласная — *ies*."
   },
   {
    "bad": "Lulu plaies with her doll.",
    "good": "Lulu plays with her doll.",
    "why": "Перед y гласная — просто *s*."
   }
  ],
  "remember": "{p:y} меняется на {o:ies}, только если перед ней *согласная*: stud{o:ies}, fl{o:ies}. Перед y *гласная* — просто {o:s}: play{o:s}.",
  "note": "go{o:es} пишется с -es, а звучит просто *[з]*: [гоуз].",
  "examples": [
   {
    "en": "Lulu gets up at seven o'clock.",
    "ru": "Лулу встаёт в семь часов."
   },
   {
    "en": "Larry watches TV every day.",
    "ru": "Ларри каждый день смотрит телевизор."
   },
   {
    "en": "Nanny Shine goes to the park.",
    "ru": "Нэнни Шайн идёт в парк."
   },
   {
    "en": "Chuckles studies English.",
    "ru": "Чаклз учит английский."
   },
   {
    "en": "Lulu plays with her doll.",
    "ru": "Лулу играет со своей куклой."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Как написать?",
   "say": "Как это слово изменится, если сказать про Лулу (she)? Разложи карточки.",
   "hint": "Посмотри на *конец* слова: ss, sh, ch, x, o — *+es*. Согласная + y — *ies*. Остальные — *+s*.",
   "items": [
    {
     "cols": [
      "+ *s*",
      "+ *es*",
      "*y* → *ies*"
     ],
     "why": "Почти все слова — просто *+s* (reads, plays). После *ss, sh, ch, x, o* — *+es* (watches, goes). Согласная + *y* → *ies* (studies). Гласная + *y* — просто *+s* (plays).",
     "cards": [
      {
       "t": "play",
       "c": 0,
       "why": "Перед *y* стоит гласная *a* — просто +s: *plays*."
      },
      {
       "t": "read",
       "c": 0,
       "why": "*read* кончается на *d* — просто +s: *reads*."
      },
      {
       "t": "watch",
       "c": 1,
       "why": "*watch* кончается на *ch* — пишем +es: *watches*."
      },
      {
       "t": "go",
       "c": 1,
       "why": "*go* кончается на *o* — пишем +es: *goes*."
      },
      {
       "t": "study",
       "c": 2,
       "why": "Перед *y* стоит согласная *d* — y меняется: *studies*."
      },
      {
       "t": "fly",
       "c": 2,
       "why": "Перед *y* стоит согласная *l* — y меняется: *flies*."
      }
     ],
     "retry": {
      "cols": [
       "+ *s*",
       "+ *es*",
       "*y* → *ies*"
      ],
      "why": "Почти все слова — просто *+s* (eats, plays). После *ss, sh, ch, x, o* — *+es* (washes, brushes). Согласная + *y* → *ies* (flies, studies). Гласная + *y* — просто *+s* (plays).",
      "cards": [
       {
        "t": "eat",
        "c": 0,
        "why": "*eat* кончается на *t* — просто +s: *eats*."
       },
       {
        "t": "play",
        "c": 0,
        "why": "Перед *y* стоит гласная *a* — просто +s: *plays*."
       },
       {
        "t": "wash",
        "c": 1,
        "why": "*wash* кончается на *sh* — пишем +es: *washes*."
       },
       {
        "t": "brush",
        "c": 1,
        "why": "*brush* кончается на *sh* — пишем +es: *brushes*."
       },
       {
        "t": "fly",
        "c": 2,
        "why": "Перед *y* стоит согласная *l* — y меняется: *flies*."
       },
       {
        "t": "study",
        "c": 2,
        "why": "Перед *y* стоит согласная *d* — y меняется: *studies*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "День Чаклза",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Про одного (he, she) — с окончанием. Посмотри на конец слова: ch, sh, o — *-es*; согласная + y — *-ies*.",
   "items": [
    {
     "names": [
      "Lulu",
      "Larry"
     ],
     "scene": "Лулу и Ларри рассказывают, что Чаклз делает каждый день.",
     "lines": [
      {
       "who": 0,
       "t": "Larry, tell me about Chuckles!"
      },
      {
       "who": 1,
       "t": "Every day he ___ up at nine o'clock!",
       "opts": [
        {
         "t": "gets",
         "why": "Чаклз — он один (he): get + s = *gets*.",
         "ok": true
        },
        {
         "t": "get",
         "why": "*get* — так говорим про I, you, we, they. Чаклз — он один (he), нужно *gets*."
        },
        {
         "t": "getes",
         "why": "После *t* просто +s: *gets*. -es пишем только после ss, sh, ch, x, o."
        }
       ]
      },
      {
       "who": 0,
       "t": "Then he ___ TV.",
       "opts": [
        {
         "t": "watches",
         "why": "*watch* кончается на *ch* — пишем +es: *watches*.",
         "ok": true
        },
        {
         "t": "watchs",
         "why": "После *ch* одной s мало — пишем +es: *watches*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And he ___ to the park with Nanny Shine.",
       "opts": [
        {
         "t": "goes",
         "why": "*go* кончается на *o* — пишем +es: *goes*.",
         "ok": true
        },
        {
         "t": "gos",
         "why": "После *o* пишем +es: go → *goes*."
        }
       ]
      },
      {
       "who": 0,
       "t": "In the evening he ___ English.",
       "opts": [
        {
         "t": "studies",
         "why": "Перед *y* согласная *d* — y меняется на ies: *studies*.",
         "ok": true
        },
        {
         "t": "studys",
         "why": "Перед *y* согласная *d* — значит, y меняется на ies: *studies*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Ha-ha! And then he ___ with his ball!",
       "opts": [
        {
         "t": "plays",
         "why": "Перед *y* гласная *a* — просто +s: *plays*.",
         "ok": true
        },
        {
         "t": "plaies",
         "why": "Перед *y* гласная *a* — y не меняем, просто +s: *plays*."
        }
       ]
      }
     ],
     "why": "Про одного (he, she) — с окончанием: *gets*, *watches*, *goes*, *studies*, *plays*. После ch, sh, o — *-es*; согласная + y — *-ies*; гласная + y — просто *-s*.",
     "retry": {
      "names": [
       "Nanny Shine",
       "Lulu"
      ],
      "scene": "Лулу рассказывает Нэнни Шайн, что Ларри делает каждый день.",
      "lines": [
       {
        "who": 0,
        "t": "Lulu, tell me about Larry's day."
       },
       {
        "who": 1,
        "t": "Every day he ___ up at seven o'clock.",
        "opts": [
         {
          "t": "gets",
          "why": "Ларри — он один (he): get + s = *gets*.",
          "ok": true
         },
         {
          "t": "get",
          "why": "*get* — так говорим про I, you, we, they. Ларри — он один (he), нужно *gets*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And then?"
       },
       {
        "who": 1,
        "t": "He ___ his face and goes to school.",
        "opts": [
         {
          "t": "washes",
          "why": "*wash* кончается на *sh* — пишем +es: *washes*.",
          "ok": true
         },
         {
          "t": "washs",
          "why": "После *sh* одной s мало — пишем +es: *washes*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What about the afternoon?"
       },
       {
        "who": 1,
        "t": "He ___ football with Chuckles.",
        "opts": [
         {
          "t": "plays",
          "why": "Перед *y* гласная *a* — просто +s: *plays*.",
          "ok": true
         },
         {
          "t": "plaies",
          "why": "Перед *y* гласная *a* — y не меняем, просто +s: *plays*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And in the evening Larry ___ English with me!",
        "opts": [
         {
          "t": "studies",
          "why": "Перед *y* согласная *d* — y меняется на ies: *studies*.",
          "ok": true
         },
         {
          "t": "studys",
          "why": "Перед *y* согласная *d* — значит, y меняется на ies: *studies*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! And then he ___ cartoons.",
        "opts": [
         {
          "t": "watches",
          "why": "*watch* кончается на *ch* — пишем +es: *watches*.",
          "ok": true
         },
         {
          "t": "watchs",
          "why": "После *ch* одной s мало — пишем +es: *watches*."
         }
        ]
       }
      ],
      "why": "Про одного (he) — с окончанием: *gets*, *washes*, *plays*, *studies*, *watches*. После ch, sh — *-es*; согласная + y — *-ies*; гласная + y — просто *-s*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Как звучит?",
   "say": "Прочитай слова вслух. Три звучат на конце одинаково, одно — нет.",
   "hint": "После [к], [п], [т], [ф] — звук *[с]*. После ш, ч, с, з — *[из]*. После остальных звуков — *[з]*.",
   "items": [
    {
     "q": "Какое слово на конце звучит НЕ так, как другие?",
     "cards": [
      {
       "t": "eats",
       "why": "*eats* — после [т] окончание звучит *[с]*: [итс]."
      },
      {
       "t": "gets",
       "why": "*gets* — после [т] окончание звучит *[с]*: [гетс]."
      },
      {
       "t": "likes",
       "why": "*likes* — после [к] окончание звучит *[с]*: [лайкс]."
      },
      {
       "t": "swims",
       "why": "*swims* — после [м] окончание звучит *[з]*: [свимз]. А у остальных — *[с]*.",
       "ok": true
      }
     ],
     "why": "После [т], [к] (eats, gets, likes) окончание звучит *[с]*. После [м] (swims) — *[з]*.",
     "retry": {
      "q": "Какое слово на конце звучит НЕ так, как другие?",
      "cards": [
       {
        "t": "watches",
        "why": "*watches* — после [ч] окончание звучит *[из]*: [вочиз]."
       },
       {
        "t": "washes",
        "why": "*washes* — после [ш] окончание звучит *[из]*: [вошиз]."
       },
       {
        "t": "brushes",
        "why": "*brushes* — после [ш] окончание звучит *[из]*: [брашиз]."
       },
       {
        "t": "reads",
        "why": "*reads* — после [д] окончание звучит *[з]*: [ридз]. А у остальных — *[из]*.",
        "ok": true
       }
      ],
      "why": "После [ч], [ш] (watches, washes, brushes) окончание звучит *[из]*. После [д] (reads) — *[з]*."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Проверь конец слова: ch, sh, o — *-es*; согласная + y — *-ies*; гласная + y — просто *-s*.",
   "items": [
    {
     "q": "Правильно ли написано предложение?",
     "rows": [
      {
       "s": "Larry watches TV.",
       "ok": true,
       "why": "*watch* кончается на *ch* — +es: watches. Всё верно.",
       "brief": "watches — верно."
      },
      {
       "s": "Lulu plaies with her doll.",
       "ok": false,
       "why": "Перед *y* гласная *a* — просто +s: Lulu *plays* with her doll.",
       "brief": "Нужно: plays."
      },
      {
       "s": "Chuckles studys English.",
       "ok": false,
       "why": "Перед *y* согласная *d* — y меняется: Chuckles *studies* English.",
       "brief": "Нужно: studies."
      },
      {
       "s": "Nanny Shine goes to the park.",
       "ok": true,
       "why": "*go* кончается на *o* — +es: goes. Всё верно.",
       "brief": "goes — верно."
      },
      {
       "s": "Grandma washs her face.",
       "ok": false,
       "why": "*wash* кончается на *sh* — +es: Grandma *washes* her face.",
       "brief": "Нужно: washes."
      }
     ],
     "why": "Почти все — *+s* (plays). После ss, sh, ch, x, o — *+es* (watches, goes, washes). Согласная + y — *-ies* (studies).",
     "retry": {
      "q": "Правильно ли написано предложение?",
      "rows": [
       {
        "s": "Lulu brushes her teeth.",
        "ok": true,
        "why": "*brush* кончается на *sh* — +es: brushes. Всё верно.",
        "brief": "brushes — верно."
       },
       {
        "s": "Larry gos to school.",
        "ok": false,
        "why": "*go* кончается на *o* — +es: Larry *goes* to school.",
        "brief": "Нужно: goes."
       },
       {
        "s": "Nanny Shine plays the piano.",
        "ok": true,
        "why": "Перед *y* гласная *a* — просто +s: plays. Всё верно.",
        "brief": "plays — верно."
       },
       {
        "s": "The bird flys.",
        "ok": false,
        "why": "Перед *y* согласная *l* — y меняется: The bird *flies*.",
        "brief": "Нужно: flies."
       },
       {
        "s": "Larry watchs cartoons.",
        "ok": false,
        "why": "*watch* кончается на *ch* — +es: Larry *watches* cartoons.",
        "brief": "Нужно: watches."
       }
      ],
      "why": "Почти все — *+s* (plays). После ss, sh, ch, x, o — *+es* (brushes, goes, watches). Согласная + y — *-ies* (flies)."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее — оно написано с ошибкой!",
   "hint": "Про одного — с окончанием. ch, sh, o — *-es*; согласная + y — *-ies*; гласная + y — просто *-s*.",
   "items": [
    {
     "ru": "Лулу ходит в школу в восемь часов.",
     "words": [
      "Lulu",
      "goes",
      "to",
      "school",
      "at",
      "eight",
      "o'clock"
     ],
     "extra": [
      "gos"
     ],
     "answer": "Lulu goes to school at eight o'clock.",
     "why": "Лулу — она одна, *go* кончается на *o* — пишем *goes*.",
     "extraWhy": {
      "gos": "«gos» так не пишут: после *o* нужно *-es* — *goes*."
     },
     "alt": [
      "At eight o'clock Lulu goes to school."
     ],
     "retry": {
      "ru": "Ларри смотрит телевизор каждый день.",
      "words": [
       "Larry",
       "watches",
       "TV",
       "every",
       "day"
      ],
      "extra": [
       "watchs"
      ],
      "answer": "Larry watches TV every day.",
      "why": "Ларри — он один, *watch* кончается на *ch* — пишем *watches*.",
      "extraWhy": {
       "watchs": "«watchs» так не пишут: после *ch* нужно *-es* — *watches*."
      },
      "alt": [
       "Every day Larry watches TV."
      ]
     }
    },
    {
     "ru": "Чаклз учит английский с Нэнни Шайн.",
     "words": [
      "Chuckles",
      "studies",
      "English",
      "with",
      "Nanny Shine"
     ],
     "extra": [
      "studys"
     ],
     "answer": "Chuckles studies English with Nanny Shine.",
     "why": "Чаклз — он один, в *study* перед y согласная *d* — пишем *studies*.",
     "extraWhy": {
      "studys": "«studys» так не пишут: перед y согласная, y меняется — *studies*."
     },
     "retry": {
      "ru": "Лулу играет с Чаклзом в саду.",
      "words": [
       "Lulu",
       "plays",
       "with",
       "Chuckles",
       "in",
       "the",
       "garden"
      ],
      "extra": [
       "plaies"
      ],
      "answer": "Lulu plays with Chuckles in the garden.",
      "why": "Лулу — она одна, в *play* перед y гласная *a* — просто *plays*.",
      "extraWhy": {
       "plaies": "«plaies» так не пишут: перед y гласная *a*, y не меняем — *plays*."
      },
      "alt": [
       "In the garden Lulu plays with Chuckles."
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Послушай окончание",
   "say": "Прочитай рассказ вслух.",
   "hint": "*[из]* звучит после ш, ч, с, з (wash, watch). После [к], [п], [т], [ф] — [с], после остальных — [з].",
   "items": [
    {
     "text": "Every day Lulu gets up at seven o'clock. She washes her face. Then she eats an apple and watches TV.",
     "ok": [
      9,
      18
     ],
     "notes": {
      "3": "После [т] окончание звучит *[с]*: [гетс].",
      "9": "После [ш] — *[из]*: [вошиз].",
      "14": "После [т] окончание звучит *[с]*: [итс].",
      "18": "После [ч] — *[из]*: [вочиз]."
     },
     "task": "Нажми на все слова, которые на конце звучат *[из]*.",
     "why": "*[из]* звучит после ш, ч, с, з: wash*es*, watch*es*. После [т] (gets, eats) — *[с]*.",
     "retry": {
      "text": "Larry gets up at nine o'clock. He brushes his teeth and washes his face. Then he rides his bike and watches TV.",
      "ok": [
       7,
       11,
       20
      ],
      "notes": {
       "1": "После [т] окончание звучит *[с]*: [гетс].",
       "7": "После [ш] — *[из]*: [брашиз].",
       "11": "После [ш] — *[из]*: [вошиз].",
       "16": "После [д] окончание звучит *[з]*: [райдз].",
       "20": "После [ч] — *[из]*: [вочиз]."
      },
      "task": "Нажми на все слова, которые на конце звучат *[из]*.",
      "why": "*[из]* звучит после ш, ч, с, з: brush*es*, wash*es*, watch*es*. После [т] (gets) — *[с]*, после [д] (rides) — *[з]*."
     }
    }
   ]
  }
 ]
};
