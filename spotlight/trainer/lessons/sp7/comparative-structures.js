/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-comparative-structures",
 "grade": 7,
 "group": "10+",
 "module": "Module 7 · In the spotlight",
 "topic": "Comparative structures",
 "title": "as … as, not as … as, less … than, much bigger",
 "video": "10+/Comparison extended+famous people.mp4",
 "memo": {
  "rule": "Сравнивать можно не только через -er/more. «Такой же, как» — *as … as*, «не такой, как» — *not as … as*, «менее, чем» — *less … than*, а «намного» или «чуть-чуть» — словами *much, far, a bit* перед сравнительной формой.",
  "table": {
   "head": [
    "Как сказать",
    "По-русски",
    "Пример"
   ],
   "rows": [
    [
     "{g:as} … {g:as}",
     "*такой же …, как*",
     "Tom is {g:as} tall {g:as} his dad.\nТом такой же высокий, как его папа."
    ],
    [
     "{r:not as} … {g:as}\n{r:not so} … {g:as}",
     "*не такой …, как*",
     "Jazz {r:isn't as} popular {g:as} pop.\nДжаз не такой популярный, как поп."
    ],
    [
     "{r:less} … {b:than}",
     "*менее …, чем*",
     "The film is {r:less} exciting {b:than} the book.\nФильм менее увлекательный, чем книга."
    ],
    [
     "{b:the} {r:least} … {p:in / of}",
     "*наименее …* (из всех)",
     "It's {b:the} {r:least} popular club {p:in} our school.\nЭто наименее популярный кружок в нашей школе."
    ]
   ]
  },
  "tables": [
   {
    "title": "Насколько больше? Слово — перед сравнительной формой",
    "head": [
     "",
     "Слова",
     "Пример"
    ],
    "rows": [
     [
      "{o:Намного}",
      "{o:much}\n{o:a lot}\n{o:far}",
      "This song is {o:much} better.\nЭта песня намного лучше."
     ],
     [
      "{b:Чуть-чуть}",
      "{b:a bit}\n{b:a little}\n{b:slightly}",
      "Ann is {b:a bit} taller than me.\nАня чуть-чуть выше меня."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "as taller as",
    "good": "as tall as",
    "why": "Между *as … as* — обычная форма слова."
   },
   {
    "bad": "very bigger",
    "good": "much bigger",
    "why": "*very* со сравнительной формой не ставят."
   },
   {
    "bad": "the less popular in the class",
    "good": "the least popular in the class",
    "why": "«Наименее» из всех — *the least*."
   }
  ],
  "remember": "*as* + обычная форма + *as*; *less / more* + … + *than*; «намного» — *much, a lot, far*, «чуть-чуть» — *a bit, a little, slightly*.",
  "note": "После as и than в разговоре говорят *me, him, her*: She's as tall as me. «the least … of» — из числа (of all, of the three), «in» — в месте или группе (in the class, in the world).",
  "examples": [
   {
    "en": "My sister is as talented as our mum.",
    "ru": "Моя сестра такая же талантливая, как наша мама."
   },
   {
    "en": "This sitcom isn't as funny as the old one.",
    "ru": "Этот ситком не такой смешной, как старый."
   },
   {
    "en": "Documentaries are less exciting than action films.",
    "ru": "Документальные фильмы менее захватывающие, чем боевики."
   },
   {
    "en": "The concert was much louder than I expected.",
    "ru": "Концерт был намного громче, чем я ожидал."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужное слово",
   "hint": "*as … as* — «такой же, как», после сравнительной формы — *than*. «Намного» — *much/far*, а не very.",
   "items": [
    {
     "q": "Emma is as famous ___ her older sister.",
     "opts": [
      {
       "t": "as",
       "ok": true,
       "why": "Конструкция *as … as*: as famous *as* — «такая же известная, как»."
      },
      {
       "t": "than",
       "why": "*than* ставим после сравнительной формы (more famous than). Здесь в начале стоит *as* — значит, и в конце *as*."
      },
      {
       "t": "like",
       "why": "*like* в этой конструкции не используют. as famous *as* — «такая же известная, как»."
      }
     ],
     "retry": {
      "q": "The new album is as good ___ the first one.",
      "opts": [
       {
        "t": "as",
        "ok": true,
        "why": "Конструкция *as … as*: as good *as* — «такой же хороший, как»."
       },
       {
        "t": "than",
        "why": "*than* ставим после сравнительной формы (better than). Здесь в начале стоит *as* — значит, и в конце *as*."
       },
       {
        "t": "like",
        "why": "*like* в этой конструкции не используют. as good *as* — «такой же хороший, как»."
       }
      ]
     }
    },
    {
     "q": "The second film was ___ more exciting than the first.",
     "opts": [
      {
       "t": "much",
       "ok": true,
       "why": "«Намного интереснее» — *much* + сравнительная форма: much more exciting."
      },
      {
       "t": "very",
       "why": "*very* со сравнительной формой не ставят. «Намного» — *much, a lot* или *far*."
      },
      {
       "t": "as",
       "why": "*as* здесь лишнее: после more exciting идёт *than*, это обычное сравнение. «Намного» — *much*."
      }
     ],
     "retry": {
      "q": "Tickets for the concert were ___ cheaper this year.",
      "opts": [
       {
        "t": "far",
        "ok": true,
        "why": "«Намного дешевле» — *far* + сравнительная форма: far cheaper."
       },
       {
        "t": "very",
        "why": "*very* со сравнительной формой не ставят. «Намного» — *far, much* или *a lot*."
       },
       {
        "t": "most",
        "why": "*most* — для превосходной степени (the most …). Перед cheaper нужно слово «насколько»: *far*."
       }
      ]
     }
    },
    {
     "q": "This is the ___ interesting programme on TV tonight.",
     "opts": [
      {
       "t": "least",
       "ok": true,
       "why": "«Наименее интересная из всех» — *the least*."
      },
      {
       "t": "less",
       "why": "*less* — «менее», когда сравниваем двух (less … than). После *the* и «из всех» — *least*."
      },
      {
       "t": "little",
       "why": "*little* — «мало, маленький». «Наименее» — *the least*."
      }
     ],
     "retry": {
      "q": "Who is the ___ talented singer in the band?",
      "opts": [
       {
        "t": "least",
        "ok": true,
        "why": "«Наименее талантливый из всей группы» — *the least*."
       },
       {
        "t": "less",
        "why": "*less* — «менее», когда сравниваем двух (less … than). После *the* и in the band — *least*."
       },
       {
        "t": "little",
        "why": "*little* — «мало, маленький». «Наименее» — *the least*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини английское предложение с его смыслом.",
   "hint": "*as … as* — одинаково; *not as … as* — меньше; *much* — намного; *slightly* — чуть-чуть.",
   "items": [
    {
     "pairs": [
      {
       "l": "Ben is as tall as Max.",
       "r": "Бен и Макс одного роста.",
       "why": "*as tall as* — «такой же высокий, как»."
      },
      {
       "l": "Ben isn't as tall as Max.",
       "r": "Макс выше Бена.",
       "why": "*not as tall as* — «не такой высокий, как», значит Макс выше."
      },
      {
       "l": "Ben is much taller than Max.",
       "r": "Бен намного выше Макса.",
       "why": "*much taller* — «намного выше»."
      },
      {
       "l": "Ben is slightly taller than Max.",
       "r": "Бен чуть-чуть выше Макса.",
       "why": "*slightly taller* — «чуть-чуть выше»."
      },
      {
       "l": "Ben is less famous than Max.",
       "r": "Макс известнее Бена.",
       "why": "*less famous* — «менее известный», значит Макс известнее."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "The book is as exciting as the film.",
        "r": "Книга и фильм одинаково захватывающие.",
        "why": "*as exciting as* — «такой же захватывающий, как»."
       },
       {
        "l": "The book isn't as exciting as the film.",
        "r": "Фильм интереснее книги.",
        "why": "*not as exciting as* — «не такой захватывающий, как», значит фильм интереснее."
       },
       {
        "l": "The book is far more exciting than the film.",
        "r": "Книга гораздо интереснее фильма.",
        "why": "*far more exciting* — «гораздо интереснее»."
       },
       {
        "l": "The book is a bit more exciting than the film.",
        "r": "Книга чуть-чуть интереснее фильма.",
        "why": "*a bit more exciting* — «чуть-чуть интереснее»."
       },
       {
        "l": "The book is the least exciting of the three.",
        "r": "Из трёх книга — наименее захватывающая.",
        "why": "*the least exciting of the three* — «наименее захватывающая из трёх»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши одно слово",
   "say": "Если подходят два слова, засчитаем любое.",
   "hint": "«Не такой, как» — not as/so … as; «менее, чем» — less … than; «наименее» — the least.",
   "items": [
    {
     "q": "The new sitcom isn't ___ funny as the old one.",
     "answers": [
      "as",
      "so"
     ],
     "why": "«Не такой смешной, как» — *not as (so) … as*.",
     "wrong": [
      {
       "a": [
        "more",
        "less"
       ],
       "why": "После *more / less* нужно *than*, а здесь в конце *as*. Значит, перед funny тоже *as* (или so)."
      },
      {
       "a": [
        "than"
       ],
       "why": "*than* — после сравнительной формы. Конструкция здесь *not as … as*."
      }
     ],
     "other": "Подумай: в конце стоит *as*. Какое слово парное к нему?",
     "retry": {
      "q": "Classical music isn't ___ popular as pop music with teenagers.",
      "answers": [
       "as",
       "so"
      ],
      "why": "«Не такая популярная, как» — *not as (so) … as*.",
      "wrong": [
       {
        "a": [
         "more",
         "less"
        ],
        "why": "После *more / less* нужно *than*, а здесь в конце *as*. Значит, перед popular тоже *as* (или so)."
       },
       {
        "a": [
         "than"
        ],
        "why": "*than* — после сравнительной формы. Конструкция здесь *not as … as*."
       }
      ],
      "other": "Подумай: в конце стоит *as*. Какое слово парное к нему?"
     }
    },
    {
     "q": "I think documentaries are ___ exciting than action films.",
     "answers": [
      "less"
     ],
     "why": "«Менее захватывающие, чем» — *less … than*.",
     "wrong": [
      {
       "a": [
        "least"
       ],
       "why": "*least* — «наименее из всех», с the. Когда сравниваем двоих с than — *less*."
      },
      {
       "a": [
        "as"
       ],
       "why": "*as* — пара к *as*, а здесь в конце *than*. Перед прилагательным — *less* (или more)."
      }
     ],
     "other": "В конце стоит *than*, значит сравниваем двоих. «Менее» — какое слово?",
     "retry": {
      "q": "For me, rap is ___ interesting than rock.",
      "answers": [
       "less"
      ],
      "why": "«Менее интересный, чем» — *less … than*.",
      "wrong": [
       {
        "a": [
         "least"
        ],
        "why": "*least* — «наименее из всех», с the. Когда сравниваем двоих с than — *less*."
       },
       {
        "a": [
         "as"
        ],
        "why": "*as* — пара к *as*, а здесь в конце *than*. Перед прилагательным — *less* (или more)."
       }
      ],
      "other": "В конце стоит *than*, значит сравниваем двоих. «Менее» — какое слово?"
     }
    },
    {
     "q": "Tim is the ___ famous actor in the film, but he's my favourite.",
     "answers": [
      "least"
     ],
     "why": "«Наименее известный» из всех актёров — *the least*.",
     "wrong": [
      {
       "a": [
        "less"
       ],
       "why": "*less* — «менее», с than. После *the* и «из всех» (in the film) — *least*."
      },
      {
       "a": [
        "most"
       ],
       "why": "*most* грамматически возможно, но тогда смысл «самый известный», и *but* не подходит. Здесь «наименее известный, но любимый» — *least*."
      }
     ],
     "other": "Перед словом стоит *the*, а речь о всех актёрах фильма.",
     "retry": {
      "q": "This is the ___ expensive ticket, so let's buy it.",
      "answers": [
       "least"
      ],
      "why": "«Наименее дорогой» из всех билетов — *the least*.",
      "wrong": [
       {
        "a": [
         "less"
        ],
        "why": "*less* — «менее», с than. После *the*, когда выбираем из всех, — *least*."
       },
       {
        "a": [
         "most"
        ],
        "why": "Самый дорогой покупать незачем — по смыслу «наименее дорогой»: *least*."
       }
      ],
      "other": "Перед словом стоит *the*, а выбираем из всех билетов."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Насколько?",
   "hint": "Ищи слова *перед сравнительной формой* (-er или more): они показывают, намного или чуть-чуть.",
   "items": [
    {
     "task": "Нажми на все слова, которые показывают, *насколько* больше или лучше (much, far, slightly…).",
     "text": "Last night we watched the new action film. It was much longer than the first one, but far more exciting. The actors were slightly better too. My friend Tom says the music was very good.",
     "ok": [
      10,
      17,
      23
     ],
     "notes": {
      "10": "*much* longer — «намного длиннее».",
      "17": "*far* more exciting — «гораздо интереснее».",
      "23": "*slightly* better — «чуть-чуть лучше».",
      "18": "*more* — часть сравнительной формы (more exciting), а не слово «насколько».",
      "33": "*very* стоит перед обычной формой good, это не сравнение.",
      "11": "*longer* — сама сравнительная форма. Отмечать нужно слово перед ней."
     },
     "why": "«Намного» — *much, a lot, far*, «чуть-чуть» — *a bit, a little, slightly*. Они стоят перед сравнительной формой. *very* со сравнительной формой не ставят.",
     "retry": {
      "task": "Нажми на все слова, которые показывают, *насколько* больше или лучше (much, far, slightly…).",
      "text": "Our school band played at the concert yesterday. This year the band is much bigger, and the songs are far more interesting. Our singer is slightly older than the rest of us. Everybody says she is really talented.",
      "ok": [
       13,
       19,
       25
      ],
      "notes": {
       "13": "*much* bigger — «намного больше».",
       "19": "*far* more interesting — «гораздо интереснее».",
       "25": "*slightly* older — «чуть-чуть старше».",
       "20": "*more* — часть сравнительной формы (more interesting), а не слово «насколько».",
       "36": "*really* стоит перед обычной формой talented, это не сравнение.",
       "14": "*bigger* — сама сравнительная форма. Отмечать нужно слово перед ней."
      },
      "why": "«Намного» — *much, a lot, far*, «чуть-чуть» — *a bit, a little, slightly*. Они стоят перед сравнительной формой. *really, very* — перед обычной формой."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "Меняем местами, кого сравниваем: «A популярнее B» = «B не такой популярный, как A» = «B менее популярный, чем A».",
   "items": [
    {
     "src": "Rock is more popular than jazz.",
     "task": "Начни с *Jazz* и используй *not as … as*.",
     "answers": [
      "Jazz isn't as popular as rock.",
      "Jazz is not as popular as rock.",
      "Jazz isn't so popular as rock.",
      "Jazz is not so popular as rock."
     ],
     "why": "Рок популярнее → джаз *не такой популярный, как* рок: isn't as popular as.",
     "wrong": [
      {
       "a": [
        "Jazz isn't as more popular as rock.",
        "Jazz is not as more popular as rock."
       ],
       "why": "Между *as … as* — обычная форма: as *popular* as, без more."
      },
      {
       "a": [
        "Jazz isn't as popular than rock.",
        "Jazz is not as popular than rock."
       ],
       "why": "После *as … * в конце снова *as*, а не than."
      },
      {
       "a": [
        "Jazz is as popular as rock."
       ],
       "why": "Без *not* получится «такой же популярный» — а рок популярнее."
      }
     ],
     "other": "Схема: Jazz + isn't + as + popular + as + rock.",
     "retry": {
      "src": "The book is more interesting than the film.",
      "task": "Начни с *The film* и используй *not as … as*.",
      "answers": [
       "The film isn't as interesting as the book.",
       "The film is not as interesting as the book.",
       "The film isn't so interesting as the book.",
       "The film is not so interesting as the book."
      ],
      "why": "Книга интереснее → фильм *не такой интересный, как* книга: isn't as interesting as.",
      "wrong": [
       {
        "a": [
         "The film isn't as more interesting as the book.",
         "The film is not as more interesting as the book."
        ],
        "why": "Между *as … as* — обычная форма: as *interesting* as, без more."
       },
       {
        "a": [
         "The film isn't as interesting than the book.",
         "The film is not as interesting than the book."
        ],
        "why": "После *as …* в конце снова *as*, а не than."
       },
       {
        "a": [
         "The film is as interesting as the book."
        ],
        "why": "Без *not* получится «такой же интересный» — а книга интереснее."
       }
      ],
      "other": "Схема: The film + isn't + as + interesting + as + the book."
     }
    },
    {
     "src": "Football is more popular than tennis.",
     "task": "Начни с *Tennis* и используй *less … than*.",
     "answers": [
      "Tennis is less popular than football."
     ],
     "why": "Футбол популярнее → теннис *менее популярный, чем* футбол: less popular than.",
     "wrong": [
      {
       "a": [
        "Tennis is less popular as football."
       ],
       "why": "После *less …* нужно *than*, а не as."
      },
      {
       "a": [
        "Tennis is the least popular than football."
       ],
       "why": "*the least* — «наименее из всех», с than не ставится. Сравниваем двоих — *less*."
      },
      {
       "a": [
        "Tennis is less more popular than football."
       ],
       "why": "*less* уже значит «менее» — more не нужно."
      }
     ],
     "other": "Схема: Tennis + is + less + popular + than + football.",
     "retry": {
      "src": "Action films are more exciting than documentaries.",
      "task": "Начни с *Documentaries* и используй *less … than*.",
      "answers": [
       "Documentaries are less exciting than action films."
      ],
      "why": "Боевики интереснее → документальные фильмы *менее захватывающие, чем* боевики.",
      "wrong": [
       {
        "a": [
         "Documentaries are less exciting as action films."
        ],
        "why": "После *less …* нужно *than*, а не as."
       },
       {
        "a": [
         "Documentaries are the least exciting than action films."
        ],
        "why": "*the least* — «наименее из всех», с than не ставится. Сравниваем двоих — *less*."
       },
       {
        "a": [
         "Documentaries are less more exciting than action films."
        ],
        "why": "*less* уже значит «менее» — more не нужно."
       }
      ],
      "other": "Схема: Documentaries + are + less + exciting + than + action films."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Билеты на концерты",
   "hint": "*as … as* — одинаково; *slightly* — чуть-чуть, *much/far* — намного; *the least* — меньше всех.",
   "items": [
    {
     "q": "Цены на билеты: *rock concert* — £30, *pop concert* — £30, *jazz concert* — £15, *opera* — £90. Верно ли это?",
     "rows": [
      {
       "s": "The rock concert is as expensive as the pop concert.",
       "ok": true,
       "why": "Оба билета по £30 — значит, *as expensive as*, одинаково.",
       "brief": "£30 и £30 — одинаково."
      },
      {
       "s": "The jazz concert is less expensive than the pop concert.",
       "ok": true,
       "why": "£15 меньше, чем £30, — джаз *менее дорогой*.",
       "brief": "£15 < £30 — менее дорогой."
      },
      {
       "s": "The opera is slightly more expensive than the rock concert.",
       "ok": false,
       "why": "£90 — в три раза дороже £30. Это не «чуть-чуть» (slightly), а «намного»: *much / far more expensive*.",
       "brief": "В три раза дороже — это much, а не slightly."
      },
      {
       "s": "The jazz concert is the least expensive of the four.",
       "ok": true,
       "why": "£15 — самый дешёвый из четырёх: *the least expensive*.",
       "brief": "£15 — дешевле всех."
      },
      {
       "s": "The pop concert isn't as expensive as the jazz concert.",
       "ok": false,
       "why": "Поп — £30, джаз — £15. Поп *дороже*, так что «не такой дорогой, как джаз» — неправда.",
       "brief": "Поп дороже джаза."
      }
     ],
     "why": "*as … as* — одинаково, *not as … as* и *less … than* — меньше, *much/far* — намного, *slightly/a bit* — чуть-чуть.",
     "retry": {
      "q": "Рост: *Ben* — 160 см, *Sam* — 160 см, *Leo* — 162 см, *Max* — 185 см. Верно ли это?",
      "rows": [
       {
        "s": "Ben is as tall as Sam.",
        "ok": true,
        "why": "У обоих 160 см — значит, *as tall as*, одинаково.",
        "brief": "160 и 160 — одинаково."
       },
       {
        "s": "Leo is slightly taller than Sam.",
        "ok": true,
        "why": "Разница 2 см — «чуть-чуть»: *slightly taller*.",
        "brief": "2 см — это slightly."
       },
       {
        "s": "Max is a bit taller than Leo.",
        "ok": false,
        "why": "Разница больше 20 см — это не «чуть-чуть» (a bit), а «намного»: *much / far taller*.",
        "brief": "23 см — это much, а не a bit."
       },
       {
        "s": "Sam isn't as tall as Max.",
        "ok": true,
        "why": "Сэм ниже Макса — значит, *не такой высокий, как* Макс.",
        "brief": "Сэм ниже Макса."
       },
       {
        "s": "Max isn't as tall as Ben.",
        "ok": false,
        "why": "Макс — 185 см, Бен — 160 см. Макс выше, так что «не такой высокий, как Бен» — неправда.",
        "brief": "Макс выше Бена."
       }
      ],
      "why": "*as … as* — одинаково, *not as … as* — меньше, *much/far* — намного, *slightly/a bit* — чуть-чуть."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "«Намного» — much/far перед сравнительной формой; «не такой, как» — not as … as.",
   "items": [
    {
     "ru": "Этот фильм намного смешнее первого.",
     "words": [
      "this",
      "film",
      "is",
      "much",
      "funnier",
      "than",
      "the",
      "first",
      "one"
     ],
     "extra": [
      "very"
     ],
     "answer": "This film is much funnier than the first one.",
     "why": "«Намного смешнее» — *much funnier than*.",
     "extraWhy": {
      "very": "*very* со сравнительной формой не ставят. «Намного» — *much*."
     },
     "other": "Схема: This film is + much + funnier + than + the first one.",
     "retry": {
      "ru": "Эта песня гораздо лучше старой.",
      "words": [
       "this",
       "song",
       "is",
       "far",
       "better",
       "than",
       "the",
       "old",
       "one"
      ],
      "extra": [
       "very"
      ],
      "answer": "This song is far better than the old one.",
      "why": "«Гораздо лучше» — *far better than*.",
      "extraWhy": {
       "very": "*very* со сравнительной формой не ставят. «Гораздо» — *far*."
      },
      "other": "Схема: This song is + far + better + than + the old one."
     }
    },
    {
     "ru": "Моя сестра не такая общительная, как я.",
     "words": [
      "my",
      "sister",
      "isn't",
      "as",
      "sociable",
      "as",
      "me"
     ],
     "extra": [
      "than"
     ],
     "answer": "My sister isn't as sociable as me.",
     "why": "«Не такая …, как» — *isn't as sociable as*. После as в разговоре — *me*.",
     "extraWhy": {
      "than": "*than* — после сравнительной формы. В *not as … as* оба раза *as*."
     },
     "other": "Схема: My sister + isn't + as + sociable + as + me.",
     "retry": {
      "ru": "Мой папа не такой высокий, как дядя.",
      "words": [
       "my",
       "dad",
       "isn't",
       "as",
       "tall",
       "as",
       "my",
       "uncle"
      ],
      "extra": [
       "than"
      ],
      "answer": "My dad isn't as tall as my uncle.",
      "why": "«Не такой …, как» — *isn't as tall as*.",
      "extraWhy": {
       "than": "*than* — после сравнительной формы. В *not as … as* оба раза *as*."
      },
      "other": "Схема: My dad + isn't + as + tall + as + my uncle."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что посмотрим?",
   "hint": "*as … as* — одинаково, *much/far* — намного, *less … than* — менее.",
   "items": [
    {
     "names": [
      "Lucy",
      "Dan"
     ],
     "scene": "Люси и Дэн выбирают, что посмотреть вечером.",
     "lines": [
      {
       "who": 0,
       "t": "Let's watch the new superhero film tonight!"
      },
      {
       "who": 1,
       "t": "Hmm, I saw it. It isn't as good ___ the first one.",
       "opts": [
        {
         "t": "as",
         "ok": true,
         "why": "*not as good as* — «не такой хороший, как»."
        },
        {
         "t": "than",
         "why": "*than* — после сравнительной формы (better than). Здесь *as good* — значит, дальше *as*."
        },
        {
         "t": "that",
         "why": "*that* в сравнении не ставят. Пара к *as* — *as*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. What about a documentary? I love them."
      },
      {
       "who": 1,
       "t": "Documentaries are ___ exciting than cartoons for me.",
       "opts": [
        {
         "t": "less",
         "ok": true,
         "why": "«Менее захватывающие, чем» — *less … than*."
        },
        {
         "t": "least",
         "why": "*least* — «наименее из всех», с the. Сравниваем двоих с than — *less*."
        },
        {
         "t": "as",
         "why": "После *as* нужно *as*, а здесь *than*. Нужно *less*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Then let's watch a comedy. They're ___ funnier than cartoons!",
       "opts": [
        {
         "t": "much",
         "ok": true,
         "why": "«Намного смешнее» — *much funnier*."
        },
        {
         "t": "very",
         "why": "*very* со сравнительной формой не ставят. «Намного» — *much*."
        },
        {
         "t": "more",
         "why": "funnier уже сравнительная форма. *more funnier* — двойное сравнение, так нельзя."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great idea. Comedies are the ___ boring films of all!",
       "opts": [
        {
         "t": "least",
         "ok": true,
         "why": "«Наименее скучные из всех» — *the least boring … of all*."
        },
        {
         "t": "less",
         "why": "*less* — «менее», с than. После *the* и of all — *least*."
        },
        {
         "t": "little",
         "why": "*little* — «мало, маленький». «Наименее» — *least*."
        }
       ]
      }
     ],
     "why": "*not as … as* — не такой, как; *less … than* — менее, чем; *much* — намного; *the least … of all* — наименее из всех.",
     "retry": {
      "names": [
       "Kate",
       "Josh"
      ],
      "scene": "Кейт и Джош спорят о музыке.",
      "lines": [
       {
        "who": 0,
        "t": "Have you heard the new album by The Fireflies?"
       },
       {
        "who": 1,
        "t": "Yes. It's as good ___ their last one!",
        "opts": [
         {
          "t": "as",
          "ok": true,
          "why": "*as good as* — «такой же хороший, как»."
         },
         {
          "t": "than",
          "why": "*than* — после сравнительной формы (better than). Здесь *as good* — значит, дальше *as*."
         },
         {
          "t": "so",
          "why": "*so* бывает только в отрицании (not so … as), и не в конце. Пара к *as* — *as*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I don't agree. The songs are ___ interesting than before.",
        "opts": [
         {
          "t": "less",
          "ok": true,
          "why": "«Менее интересные, чем» — *less … than*."
         },
         {
          "t": "least",
          "why": "*least* — «наименее из всех», с the. Сравниваем двоих с than — *less*."
         },
         {
          "t": "as",
          "why": "После *as* нужно *as*, а здесь *than*. Нужно *less*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Really? But the singer is ___ better now. She took lessons.",
        "opts": [
         {
          "t": "far",
          "ok": true,
          "why": "«Гораздо лучше» — *far better*."
         },
         {
          "t": "very",
          "why": "*very* со сравнительной формой не ставят. «Гораздо» — *far*."
         },
         {
          "t": "more",
          "why": "better уже сравнительная форма. *more better* — двойное сравнение, так нельзя."
         }
        ]
       },
       {
        "who": 0,
        "t": "Maybe. But for me, it's the ___ exciting album of the year.",
        "opts": [
         {
          "t": "least",
          "ok": true,
          "why": "«Наименее захватывающий альбом года» — *the least exciting … of the year*."
         },
         {
          "t": "less",
          "why": "*less* — «менее», с than. После *the* и of the year — *least*."
         },
         {
          "t": "little",
          "why": "*little* — «мало, маленький». «Наименее» — *least*."
         }
        ]
       }
      ],
      "why": "*as … as* — такой же, как; *less … than* — менее, чем; *far* — гораздо; *the least … of* — наименее из всех."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь: между as … as — обычная форма; very со сравнительной формой не ставят; «наименее» — the least.",
   "items": [
    {
     "s": "My brother is as taller as my dad.",
     "bad": 4,
     "fix": [
      "tall"
     ],
     "why": "Между *as … as* — обычная форма: as *tall* as.",
     "wrong": [
      {
       "a": [
        "tallest"
       ],
       "why": "Между *as … as* — обычная форма, без -er и -est: *tall*."
      }
     ],
     "retry": {
      "s": "This show is as funnier as the old one.",
      "bad": 4,
      "fix": [
       "funny"
      ],
      "why": "Между *as … as* — обычная форма: as *funny* as.",
      "wrong": [
       {
        "a": [
         "funniest"
        ],
        "why": "Между *as … as* — обычная форма, без -er и -est: *funny*."
       }
      ]
     }
    },
    {
     "s": "The new phone is very better than my old one.",
     "bad": 4,
     "fix": [
      "much",
      "far",
      "a lot"
     ],
     "why": "«Намного лучше» — *much / far / a lot better*. very со сравнительной формой не ставят.",
     "wrong": [
      {
       "a": [
        "more"
       ],
       "why": "*more better* — двойное сравнение. Нужно слово «насколько»: *much*."
      }
     ],
     "retry": {
      "s": "Our new flat is very bigger than the old one.",
      "bad": 4,
      "fix": [
       "much",
       "far",
       "a lot"
      ],
      "why": "«Намного больше» — *much / far / a lot bigger*. very со сравнительной формой не ставят.",
      "wrong": [
       {
        "a": [
         "more"
        ],
        "why": "*more bigger* — двойное сравнение. Нужно слово «насколько»: *much*."
       }
      ]
     }
    },
    {
     "s": "It was the less exciting match of the season.",
     "bad": 3,
     "fix": [
      "least",
      "most"
     ],
     "why": "После *the* нужна превосходная степень: *the least* exciting — «наименее захватывающий» (или the most — «самый»). *less* — только с than.",
     "retry": {
      "s": "Maths is the less difficult subject for me.",
      "bad": 3,
      "fix": [
       "least",
       "most"
      ],
      "why": "После *the* нужна превосходная степень: *the least* difficult — «наименее трудный» (или the most — «самый»). *less* — только с than."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "«Намного» — much, a lot, far; «чуть-чуть» — a bit, a little, slightly.",
   "items": [
    {
     "q": "Четыре фразы значат «чуть-чуть больше», одна — «намного больше». Найди её.",
     "cards": [
      {
       "t": "slightly older",
       "why": "Подходит: *slightly* — «чуть-чуть»."
      },
      {
       "t": "a bit older",
       "why": "Подходит: *a bit* — «чуть-чуть»."
      },
      {
       "t": "a little older",
       "why": "Подходит: *a little* — «чуть-чуть»."
      },
      {
       "t": "far older",
       "ok": true,
       "why": "*far older* — «гораздо старше». Остальные — «чуть-чуть старше»."
      },
      {
       "t": "a bit more famous",
       "why": "Подходит: *a bit more famous* — «чуть-чуть известнее»."
      }
     ],
     "why": "*a bit, a little, slightly* — «чуть-чуть»; *much, a lot, far* — «намного».",
     "retry": {
      "q": "Четыре фразы значат «намного больше», одна — «чуть-чуть больше». Найди её.",
      "cards": [
       {
        "t": "much cheaper",
        "why": "Подходит: *much* — «намного»."
       },
       {
        "t": "a lot cheaper",
        "why": "Подходит: *a lot* — «намного»."
       },
       {
        "t": "far cheaper",
        "why": "Подходит: *far* — «гораздо»."
       },
       {
        "t": "slightly cheaper",
        "ok": true,
        "why": "*slightly cheaper* — «чуть-чуть дешевле». Остальные — «намного дешевле»."
       },
       {
        "t": "much more popular",
        "why": "Подходит: *much more popular* — «намного популярнее»."
       }
      ],
      "why": "*much, a lot, far* — «намного»; *a bit, a little, slightly* — «чуть-чуть»."
     }
    }
   ]
  }
 ]
};
