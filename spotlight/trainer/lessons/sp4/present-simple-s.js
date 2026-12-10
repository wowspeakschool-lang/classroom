/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-present-simple-s",
 "grade": 4,
 "group": "7-9",
 "module": "Module 2 · A working day",
 "topic": "Present Simple",
 "title": "he works, she watches: окончание -s / -es",
 "memo": {
  "rule": "Когда говорим про *одного* — he, she, it, Larry, Mum — к глаголу прибавляем {o:-s}. Иногда пишем {o:-es} или {o:-ies}. А звучит окончание по-разному: «с», «з» или «из».",
  "table": {
   "title": "Как писать",
   "head": [
    "Слово кончается",
    "Как пишем"
   ],
   "rows": [
    [
     "обычно",
     "+ {o:s}\nwork → work{o:s}\nplay → play{o:s}"
    ],
    [
     "на {p:sh, ch, ss, x, o}",
     "+ {o:es}\nwash → wash{o:es}\nwatch → watch{o:es}\ngo → go{o:es}"
    ],
    [
     "согласная + {p:y}",
     "{p:y} → {o:ies}\nfly → fl{o:ies}\nstudy → stud{o:ies}"
    ]
   ]
  },
  "tables": [
   {
    "title": "Как звучит",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{b:«с»} /s/\nпосле *p, t, k, f*",
      "help{o:s} «хэлпс»\neat{o:s} «итс»"
     ],
     [
      "{g:«з»} /z/\nпосле остальных звуков",
      "play{o:s} «плэйз»\nread{o:s} «ридз»\ngo{o:es} «гоуз»"
     ],
     [
      "{p:«из»} /ɪz/\nпосле *sh, ch, ss, x*\n(и *ce, se, ge*)",
      "wash{o:es} «уошиз»\nwatch{o:es} «уотчиз»"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He watchs TV.",
    "good": "He watches TV.",
    "why": "На конце *ch* — пишем *es*."
   },
   {
    "bad": "She studys English.",
    "good": "She studies English.",
    "why": "Перед *y* согласная — *y* → *ies*."
   },
   {
    "bad": "Larry plaies football.",
    "good": "Larry plays football.",
    "why": "Перед *y* гласная *a* — просто *s*."
   }
  ],
  "remember": "Лишний слог «{p:из}» слышим *после sh, ch, ss, x* (и ещё после *ce, se, ge*): wash{o:es}, watch{o:es}. В остальных словах окончание — просто «с» или «з».",
  "note": "go{o:es} пишем с *es*, но звучит оно коротко: «гоуз», без «из».",
  "examples": [
   {
    "en": "Dad washes the car on Sunday.",
    "ru": "Папа моет машину в воскресенье."
   },
   {
    "en": "Our uncle is a pilot. He flies planes.",
    "ru": "Наш дядя — лётчик. Он летает на самолётах."
   },
   {
    "en": "Lulu studies English at school.",
    "ru": "Лулу учит английский в школе."
   },
   {
    "en": "Larry plays with Chuckles every day.",
    "ru": "Ларри каждый день играет с Чаклзом."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Соедини пары",
   "say": "Найди для каждого глагола его форму для he / she.",
   "hint": "Посмотри на последние буквы: *sh, ch, x, o*? Согласная + *y*? Загляни в таблицу «Как писать».",
   "items": [
    {
     "pairs": [
      {
       "l": "watch",
       "r": "watches",
       "why": "На конце *ch* — пишем *es*."
      },
      {
       "l": "fly",
       "r": "flies",
       "why": "Согласная + *y* — *y* → *ies*."
      },
      {
       "l": "play",
       "r": "plays",
       "why": "Гласная + *y* — просто *s*."
      },
      {
       "l": "go",
       "r": "goes",
       "why": "На конце *o* — пишем *es*."
      },
      {
       "l": "work",
       "r": "works",
       "why": "Обычный глагол — просто *s*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "teach",
        "r": "teaches",
        "why": "На конце *ch* — пишем *es*."
       },
       {
        "l": "study",
        "r": "studies",
        "why": "Согласная + *y* — *y* → *ies*."
       },
       {
        "l": "stay",
        "r": "stays",
        "why": "Гласная + *y* — просто *s*."
       },
       {
        "l": "wash",
        "r": "washes",
        "why": "На конце *sh* — пишем *es*."
       },
       {
        "l": "help",
        "r": "helps",
        "why": "Обычный глагол — просто *s*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Как звучит окончание?",
   "say": "Разложи слова по столбикам: как звучит окончание.",
   "hint": "Закрой окончание пальцем и посмотри, чем кончается глагол. Потом загляни в таблицу «Как звучит».",
   "items": [
    {
     "cols": [
      "«с» /s/",
      "«з» /z/",
      "«из» /ɪz/"
     ],
     "why": "После *p, k* — «с» (helps, cooks). После *sh, ch* — «из» (washes, watches). После остальных звуков — «з» (plays, goes).",
     "cards": [
      {
       "t": "helps",
       "c": 0,
       "why": "help кончается на *p* — слышим «с»: «хэлпс»."
      },
      {
       "t": "cooks",
       "c": 0,
       "why": "cook кончается на *k* — слышим «с»: «кукс»."
      },
      {
       "t": "plays",
       "c": 1,
       "why": "play кончается на гласный звук — слышим «з»: «плэйз»."
      },
      {
       "t": "goes",
       "c": 1,
       "why": "go кончается на гласный звук — слышим «з»: «гоуз». Пишем *es*, но «из» нет."
      },
      {
       "t": "washes",
       "c": 2,
       "why": "wash кончается на *sh* — слышим «из»: «уошиз»."
      },
      {
       "t": "watches",
       "c": 2,
       "why": "watch кончается на *ch* — слышим «из»: «уотчиз»."
      }
     ],
     "retry": {
      "cols": [
       "«с» /s/",
       "«з» /z/",
       "«из» /ɪz/"
      ],
      "why": "После *t, p* — «с» (eats, jumps). После *sh, ch* — «из» (finishes, teaches). После остальных звуков — «з» (cleans, swims).",
      "cards": [
       {
        "t": "eats",
        "c": 0,
        "why": "eat кончается на *t* — слышим «с»: «итс»."
       },
       {
        "t": "jumps",
        "c": 0,
        "why": "jump кончается на *p* — слышим «с»: «джампс»."
       },
       {
        "t": "cleans",
        "c": 1,
        "why": "clean кончается на *n* — слышим «з»: «клинз»."
       },
       {
        "t": "swims",
        "c": 1,
        "why": "swim кончается на *m* — слышим «з»: «свимз»."
       },
       {
        "t": "finishes",
        "c": 2,
        "why": "finish кончается на *sh* — слышим «из»: «финишиз»."
       },
       {
        "t": "teaches",
        "c": 2,
        "why": "teach кончается на *ch* — слышим «из»: «тичиз»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Кто что делает?",
   "say": "Выбери, как правильно написать слово.",
   "hint": "Посмотри на последние буквы глагола: *sh, ch, o*? Согласная + *y* или гласная + *y*?",
   "items": [
    {
     "names": [
      "Lulu",
      "Larry"
     ],
     "scene": "Лулу и Ларри рассказывают, кто в их семье чем занимается.",
     "lines": [
      {
       "who": 0,
       "t": "Our uncle is a pilot. He ___ planes!",
       "opts": [
        {
         "t": "flies",
         "ok": true,
         "why": "fly: перед *y* согласная *l* — *y* меняем на *ies*: *flies*."
        },
        {
         "t": "flys",
         "why": "Перед *y* стоит согласная *l*. Тогда *y* → *ies*: *flies*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! And Mum is a teacher. She ___ children at school.",
       "opts": [
        {
         "t": "teaches",
         "ok": true,
         "why": "teach кончается на *ch* — пишем *es*: *teaches*."
        },
        {
         "t": "teachs",
         "why": "На конце *ch* — одной *s* мало, нужно *es*: *teaches*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes! She ___ to school at eight o'clock.",
       "opts": [
        {
         "t": "goes",
         "ok": true,
         "why": "go кончается на *o* — пишем *es*: *goes*."
        },
        {
         "t": "gos",
         "why": "Слово кончается на *o* — пишем *es*: *goes*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And Chuckles ___ with us after school!",
       "opts": [
        {
         "t": "plays",
         "ok": true,
         "why": "play: перед *y* гласная *a* — *y* не меняем, просто *s*: *plays*."
        },
        {
         "t": "plaies",
         "why": "*y* меняем на *ies* только после согласной (fly → flies). В play перед *y* гласная *a* — просто *plays*."
        }
       ]
      }
     ],
     "why": "fly → fl*ies*, teach → teach*es*, go → go*es*, play → play*s*.",
     "retry": {
      "names": [
       "Mum",
       "Larry"
      ],
      "scene": "Мама и Ларри говорят о том, что делают папа, Лулу и Чаклз.",
      "lines": [
       {
        "who": 0,
        "t": "Dad is a doctor. He ___ at the hospital.",
        "opts": [
         {
          "t": "works",
          "ok": true,
          "why": "work — обычный глагол: просто *s*: *works*."
         },
         {
          "t": "workes",
          "why": "*es* пишем только после *sh, ch, ss, x, o*. work кончается на *k* — просто *works*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And Lulu ___ English every day!",
        "opts": [
         {
          "t": "studies",
          "ok": true,
          "why": "study: перед *y* согласная *d* — *y* → *ies*: *studies*."
         },
         {
          "t": "studys",
          "why": "Перед *y* стоит согласная *d*. Тогда *y* → *ies*: *studies*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes. She ___ her homework at six.",
        "opts": [
         {
          "t": "finishes",
          "ok": true,
          "why": "finish кончается на *sh* — пишем *es*: *finishes*."
         },
         {
          "t": "finishs",
          "why": "На конце *sh* — одной *s* мало, нужно *es*: *finishes*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And Chuckles ___ TV all day!",
        "opts": [
         {
          "t": "watches",
          "ok": true,
          "why": "watch кончается на *ch* — пишем *es*: *watches*."
         },
         {
          "t": "watchs",
          "why": "На конце *ch* — одной *s* мало, нужно *es*: *watches*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh, Chuckles!"
       }
      ],
      "why": "work → work*s*, study → stud*ies*, finish → finish*es*, watch → watch*es*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три слова звучат одинаково, одно — нет.",
   "hint": "Лишний слог «из» слышим после *sh, ch, ss, x*. Посмотри в «Запомни!».",
   "items": [
    {
     "q": "В каком слове окончание звучит не так, как в остальных?",
     "cards": [
      {
       "t": "watches",
       "why": "watch + es — «уотчиз», с «из». Как washes и teaches."
      },
      {
       "t": "washes",
       "why": "wash + es — «уошиз», с «из». Как watches и teaches."
      },
      {
       "t": "plays",
       "ok": true,
       "why": "В play нет *sh* или *ch* — слышим просто «з»: «плэйз». У остальных — лишний слог «из»."
      },
      {
       "t": "teaches",
       "why": "teach + es — «тичиз», с «из». Как watches и washes."
      }
     ],
     "why": "После *sh, ch* окончание звучит «из»: watches, washes, teaches. В plays — просто «з».",
     "retry": {
      "q": "В каком слове окончание звучит не так, как в остальных?",
      "cards": [
       {
        "t": "finishes",
        "why": "finish + es — «финишиз», с «из». Как watches и washes."
       },
       {
        "t": "cooks",
        "ok": true,
        "why": "cook кончается на *k* — слышим просто «с»: «кукс». У остальных — лишний слог «из»."
       },
       {
        "t": "watches",
        "why": "watch + es — «уотчиз», с «из». Как finishes и washes."
       },
       {
        "t": "washes",
        "why": "wash + es — «уошиз», с «из». Как finishes и watches."
       }
      ],
      "why": "После *sh, ch* окончание звучит «из»: finishes, watches, washes. В cooks — просто «с»."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "*sh, ch, ss, x, o* — пишем *es*. Согласная + *y* — *ies*. Гласная + *y* — просто *s*.",
   "items": [
    {
     "q": "Правильно ли написан глагол?",
     "rows": [
      {
       "s": "Larry watchs TV in the evening.",
       "ok": false,
       "why": "watch кончается на *ch* — нужно *es*: Larry *watches* TV.",
       "brief": "После *ch* — *es*: watches."
      },
      {
       "s": "The pilot flies a plane.",
       "ok": true,
       "why": "fly: согласная + *y* → *ies*: *flies*. Всё написано верно.",
       "brief": "fly → flies. Верно."
      },
      {
       "s": "Lulu plaies with Chuckles.",
       "ok": false,
       "why": "В play перед *y* гласная *a* — *y* не меняем: Lulu *plays* with Chuckles.",
       "brief": "Гласная + *y* — просто *s*: plays."
      },
      {
       "s": "Dad washes the car on Sunday.",
       "ok": true,
       "why": "wash кончается на *sh* — пишем *es*: *washes*. Всё верно.",
       "brief": "После *sh* — *es*: washes. Верно."
      },
      {
       "s": "Lulu studys English at school.",
       "ok": false,
       "why": "Перед *y* согласная *d* — *y* → *ies*: Lulu *studies* English.",
       "brief": "Согласная + *y* — *ies*: studies."
      }
     ],
     "why": "*sh, ch, ss, x, o* → *es*; согласная + *y* → *ies*; остальные — просто *s*.",
     "retry": {
      "q": "Правильно ли написан глагол?",
      "rows": [
       {
        "s": "Granny goes to the shop every day.",
        "ok": true,
        "why": "go кончается на *o* — пишем *es*: *goes*. Всё верно.",
        "brief": "go → goes. Верно."
       },
       {
        "s": "Our teacher teachs English.",
        "ok": false,
        "why": "teach кончается на *ch* — нужно *es*: our teacher *teaches* English.",
        "brief": "После *ch* — *es*: teaches."
       },
       {
        "s": "The bird flys in the sky.",
        "ok": false,
        "why": "Перед *y* согласная *l* — *y* → *ies*: the bird *flies*.",
        "brief": "Согласная + *y* — *ies*: flies."
       },
       {
        "s": "Larry helps Dad in the garden.",
        "ok": true,
        "why": "help — обычный глагол, просто *s*: *helps*. Всё верно.",
        "brief": "help → helps. Верно."
       },
       {
        "s": "Mum finishs work at five o'clock.",
        "ok": false,
        "why": "finish кончается на *sh* — нужно *es*: Mum *finishes* work.",
        "brief": "После *sh* — *es*: finishes."
       }
      ],
      "why": "*sh, ch, ss, x, o* → *es*; согласная + *y* → *ies*; остальные — просто *s*."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Слушай «из»",
   "hint": "Лишний слог «из» слышим после *sh, ch, ss, x*. Посмотри, чем кончается каждый глагол.",
   "items": [
    {
     "task": "Нажми на все глаголы, в которых окончание звучит как «из».",
     "text": "On Sunday Dad washes the car. Mum reads a book and Larry watches TV. Lulu finishes her homework.",
     "ok": [
      3,
      12,
      15
     ],
     "notes": {
      "3": "wash + es — после *sh*: «уошиз».",
      "7": "read + s — после *d* просто «з»: «ридз».",
      "12": "watch + es — после *ch*: «уотчиз».",
      "15": "finish + es — после *sh*: «финишиз»."
     },
     "why": "«из» — после *sh, ch, ss, x*: washes, watches, finishes. А reads — «ридз».",
     "retry": {
      "task": "Нажми на все глаголы, в которых окончание звучит как «из».",
      "text": "Every day Granny teaches Lulu English. Larry helps Mum and Chuckles plays. Then Dad washes the car and Mum watches TV.",
      "ok": [
       3,
       14,
       19
      ],
      "notes": {
       "3": "teach + es — после *ch*: «тичиз».",
       "7": "help + s — после *p* просто «с»: «хэлпс».",
       "11": "play + s — после гласного звука просто «з»: «плэйз».",
       "14": "wash + es — после *sh*: «уошиз».",
       "19": "watch + es — после *ch*: «уотчиз»."
      },
      "why": "«из» — после *sh, ch, ss, x*: teaches, washes, watches. А helps и plays — без «из»."
     }
    }
   ]
  }
 ]
};
