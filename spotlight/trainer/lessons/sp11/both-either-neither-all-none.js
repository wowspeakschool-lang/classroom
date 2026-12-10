/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-both-either-neither-all-none",
 "grade": 11,
 "group": "10+",
 "module": "Module 8 · Travel",
 "topic": "Determiners (both/either/neither/all/none)",
 "title": "Both, either, neither, all, none, whole",
 "memo": {
  "rule": "Сначала посчитай: речь о {b:двух} или о {o:трёх и больше}? Потом реши: «все — да», «никто — нет» или «любой»?",
  "table": {
   "head": [
    "",
    "О {b:двух}",
    "О {o:трёх и больше}"
   ],
   "rows": [
    [
     "{g:Все — да}",
     "{b:both} — оба\nBoth hotels are near the beach.\nОбе гостиницы у пляжа.",
     "{o:all} — все\nAll four of us love camping.\nМы все четверо любим походы."
    ],
    [
     "{r:Никто — нет}",
     "{b:neither} — ни один из двух\nNeither flight was late.\nНи один из двух рейсов не опоздал.",
     "{o:none} — ни один\nNone of us has a map.\nНи у кого из нас нет карты."
    ],
    [
     "Любой",
     "{b:either} — любой из двух\nYou can take either bus.\nМожно сесть на любой из двух автобусов.",
     "—"
    ]
   ]
  },
  "tables": [
   {
    "title": "Что идёт после",
    "head": [
     "Слово",
     "После него",
     "Пример"
    ],
    "rows": [
     [
      "*both*",
      "много: ticket{o:s}\nглагол без -s",
      "Both of them {o:are} from Canada.\nОни оба из Канады."
     ],
     [
      "*either*\n*neither*",
      "один: ticket",
      "Neither country {b:was} cheap.\nНи одна из двух стран не была дешёвой."
     ],
     [
      "*neither of*\n*none of*",
      "глагол можно и так, и так",
      "None of us {b:has} / {o:have} been to Japan.\nНикто из нас не был в Японии."
     ],
     [
      "*none of*",
      "{g:us, you, them}\nне we",
      "None of {g:us} had a guidebook.\nНи у кого из нас не было путеводителя."
     ]
    ]
   },
   {
    "title": "Особые случаи",
    "head": [
     "Слово",
     "Пример",
     "Важно"
    ],
    "rows": [
     [
      "{p:whole}",
      "the whole day = all day\nвесь день",
      "перед whole — *the / a / my*"
     ],
     [
      "{p:All I want}",
      "All I want *is* a holiday.\nВсё, чего я хочу, — отдых.",
      "«единственное, что»; глагол *is*; не all what"
     ],
     [
      "{p:None.}",
      "— Any souvenirs? — No, *none*.\n— Сувениры купил? — Нет, ни одного.",
      "можно одним словом"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Neither of my friends didn't come.",
    "good": "Neither of my friends came.",
    "why": "*neither* и *none* уже значат «нет» — второе not не нужно."
   },
   {
    "bad": "None of we had a map.",
    "good": "None of us had a map.",
    "why": "После *none of* — us, you, them."
   },
   {
    "bad": "We spent whole day in the museum.",
    "good": "We spent the whole day in the museum.",
    "why": "Перед *whole* — the (или скажи all day)."
   }
  ],
  "remember": "{b:both, either, neither} — только о *двух*. {o:all, none} — о *трёх и больше*.",
  "note": "*both* можно поставить после we / they: We *both* want to go. = Both of us want to go.",
  "examples": [
   {
    "en": "Both of my parents love travelling.",
    "ru": "Оба моих родителя любят путешествовать."
   },
   {
    "en": "Neither of the hotels had a pool.",
    "ru": "Ни в одной из двух гостиниц не было бассейна."
   },
   {
    "en": "All four of us went on the cruise.",
    "ru": "Мы вчетвером (все четверо) отправились в круиз."
   },
   {
    "en": "'Did you buy any souvenirs?' — 'No, none.'",
    "ru": "«Ты купил сувениры?» — «Нет, ни одного»."
   },
   {
    "en": "We waited at the airport the whole morning (= all morning).",
    "ru": "Мы ждали в аэропорту всё утро."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "both, either или neither?",
   "say": "Во всех предложениях речь о двух людях или предметах.",
   "hint": "*both* — оба (+), *either* — любой из двух, *neither* — ни тот, ни другой (уже отрицание). Читай предложение до конца — смысл подскажет.",
   "items": [
    {
     "q": "There are two seats left by the window. I don't mind which — ___ seat is fine.",
     "opts": [
      {
       "t": "either",
       "ok": true,
       "why": "«Мне всё равно, какое» — подойдёт *любое из двух*: either seat (ед. ч.)."
      },
      {
       "t": "both",
       "why": "После *both* нужно мн. ч.: both seats are. И смысл другой: сесть сразу на два места нельзя — подойдёт любое, *either*."
      },
      {
       "t": "neither",
       "why": "*neither* — «ни одно не подходит». А тут «мне всё равно, какое» — значит подходит любое: *either*."
      }
     ],
     "retry": {
      "q": "There are two cafés at the station. We can have lunch in ___ café — the food is good in both.",
      "opts": [
       {
        "t": "either",
        "ok": true,
        "why": "Еда хорошая в обоих — значит можно пообедать в *любом из двух*: either café (ед. ч.)."
       },
       {
        "t": "both",
        "why": "После *both* нужно мн. ч.: both cafés. И обедать сразу в двух кафе не получится — подойдёт любое, *either*."
       },
       {
        "t": "neither",
        "why": "*neither* — «ни в одном». Но еда хорошая в обоих — значит подойдёт любое: *either*."
       }
      ]
     }
    },
    {
     "q": "___ of my parents likes flying, so we always go on holiday by train.",
     "opts": [
      {
       "t": "Neither",
       "ok": true,
       "why": "Раз ездим только поездом, летать не любит *ни тот, ни другой* — neither. Not после него не нужен: neither уже отрицание."
      },
      {
       "t": "Both",
       "why": "*Both* — «оба любят». Тогда непонятно, почему мы всегда ездим поездом. И после both глагол во мн. ч. (like), а здесь likes."
      },
      {
       "t": "Either",
       "why": "*Either* — «любой из двух»: в утвердительном предложении о том, как есть на самом деле, так не говорят. Смысл — «никто из двоих не любит»: *neither*."
      }
     ],
     "retry": {
      "q": "___ of the two hotels had a pool, so we swam in the sea every day.",
      "opts": [
       {
        "t": "Neither",
        "ok": true,
        "why": "Купались в море, потому что бассейна не было *ни в одной из двух* гостиниц — neither."
       },
       {
        "t": "Both",
        "why": "*Both* — «в обеих был бассейн». Тогда при чём тут «поэтому купались в море»? По смыслу — ни в одной: *neither*."
       },
       {
        "t": "Either",
        "why": "*Either* — «любая из двух»: в утвердительном предложении о том, что было на самом деле, так не говорят. Смысл — «ни в одной»: *neither*."
       }
      ]
     }
    },
    {
     "q": "I asked two guides, and ___ of them knew the way — so we found the castle quickly.",
     "opts": [
      {
       "t": "both",
       "ok": true,
       "why": "Нашли быстро, потому что дорогу знали *оба* гида — both of them."
      },
      {
       "t": "neither",
       "why": "*neither* — «ни один не знал». Тогда быстро бы не нашли — по смыслу *both*."
      },
      {
       "t": "all",
       "why": "*all* — о трёх и более, а гидов двое. О двух — *both*."
      }
     ],
     "retry": {
      "q": "My two cousins live in London, and ___ of them are coming to meet us at the airport. Great!",
      "opts": [
       {
        "t": "both",
        "ok": true,
        "why": "Встречать едут *оба* кузена — both of them, глагол во мн. ч. (are coming)."
       },
       {
        "t": "neither",
        "why": "*neither* — «ни один не едет». Но тогда было бы не «Great!». По смыслу — *both*."
       },
       {
        "t": "all",
        "why": "*all* — о трёх и более, а кузенов двое. О двух — *both*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В аэропорту",
   "hint": "Сначала посчитай: двое или больше? both / either / neither — о двух, all / none — о многих. Перед whole нужен the.",
   "items": [
    {
     "names": [
      "Kate",
      "Dan"
     ],
     "scene": "Kate and Dan are at the airport. Their flight to Lisbon is delayed.",
     "lines": [
      {
       "who": 0,
       "t": "Our flight's delayed again! We've been sitting here ___ morning.",
       "opts": [
        {
         "t": "all",
         "ok": true,
         "why": "*all morning* = the whole morning — «всё утро»."
        },
        {
         "t": "whole",
         "why": "*whole* не ставят без артикля: нужно *the whole morning* или *all morning*."
        },
        {
         "t": "both",
         "why": "*both* — «оба», о двух предметах. «Всё утро» — *all morning*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I know. Shall we get something to eat? There are two cafés over there."
      },
      {
       "who": 0,
       "t": "Hmm, ___ of them looks nice, to be honest.",
       "opts": [
        {
         "t": "neither",
         "ok": true,
         "why": "Кафе два, и не нравится *ни одно* — neither. Отрицание уже в слове, поэтому looks без not."
        },
        {
         "t": "either",
         "why": "*either* — «любое из двух», а Кейт говорит, что ни одно не нравится: *neither*."
        },
        {
         "t": "none",
         "why": "*none* — о трёх и более, а кафе два. О двух — *neither*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK, let's just buy sandwiches. Do you want cheese or chicken?"
      },
      {
       "who": 0,
       "t": "I don't mind — ___ is fine.",
       "opts": [
        {
         "t": "either",
         "ok": true,
         "why": "«Мне всё равно» — подойдёт *любой из двух*: either."
        },
        {
         "t": "both",
         "why": "После *both* глагол во мн. ч. (are), да и Кейт нужен один бутерброд — любой: *either*."
        },
        {
         "t": "neither",
         "why": "*neither is fine* — «ни один не подходит». А «I don't mind» значит, что подходит любой: *either*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Look! The other passengers are going to Gate 12. Are they on our flight?"
      },
      {
       "who": 0,
       "t": "Yes, ___ of them are. Come on, let's go!",
       "opts": [
        {
         "t": "all",
         "ok": true,
         "why": "Пассажиров много, и *все* летят нашим рейсом — all of them are."
        },
        {
         "t": "both",
         "why": "*both* — о двух, а пассажиров много. О многих — *all*."
        },
        {
         "t": "none",
         "why": "*none* — «ни один». Но Кейт отвечает «Yes» и торопится к выходу — значит *all*."
        }
       ]
      },
      {
       "who": 1,
       "t": "At last! ___ I want now is a seat by the window.",
       "opts": [
        {
         "t": "All",
         "ok": true,
         "why": "*All (that) I want* = «единственное, что я хочу», поэтому дальше *is*."
        },
        {
         "t": "Whole",
         "why": "*whole* так не употребляют. «Единственное, что я хочу» — *All I want is…*"
        },
        {
         "t": "Both",
         "why": "*both* — «оба», о двух. «Единственное, что я хочу» — *All I want is…*"
        }
       ]
      }
     ],
     "why": "both / either / neither — о двух, all / none — о трёх и более; all morning = the whole morning; All I want is… — «единственное, что».",
     "retry": {
      "names": [
       "Mia",
       "Josh"
      ],
      "scene": "Mia and Josh have just arrived at a small hotel in Crete.",
      "lines": [
       {
        "who": 0,
        "t": "We've walked round the old town ___ day. I'm so tired!",
        "opts": [
         {
          "t": "all",
          "ok": true,
          "why": "*all day* = the whole day — «весь день»."
         },
         {
          "t": "whole",
          "why": "*whole* не ставят без артикля: нужно *the whole day* или *all day*."
         },
         {
          "t": "both",
          "why": "*both* — «оба», о двух. «Весь день» — *all day*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Me too. The receptionist says there are two rooms free tonight."
       },
       {
        "who": 0,
        "t": "Does ___ of them have a sea view?",
        "opts": [
         {
          "t": "either",
          "ok": true,
          "why": "Вопрос о двух комнатах: «хоть *одна из двух*?» — either."
         },
         {
          "t": "none",
          "why": "*none* — о трёх и более и со смыслом «ни одна». В вопросе о двух комнатах — *either*."
         },
         {
          "t": "all",
          "why": "*all* — о трёх и более, и с ним глагол во мн. ч. (Do all of them…). Комнат две — *either*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, ___ of them does, I'm afraid. But they're both very quiet.",
        "opts": [
         {
          "t": "neither",
          "ok": true,
          "why": "«Нет, *ни одна из двух*» — neither, и глагол без not: neither уже отрицание."
         },
         {
          "t": "either",
          "why": "*either* — «любая из двух». Ответ «нет, ни одна» — *neither*."
         },
         {
          "t": "none",
          "why": "*none* — о трёх и более, а комнат две. О двух — *neither*."
         }
        ]
       },
       {
        "who": 0,
        "t": "That's fine. ___ I need is a hot shower and a bed.",
        "opts": [
         {
          "t": "All",
          "ok": true,
          "why": "*All (that) I need* = «единственное, что мне нужно», поэтому дальше *is*."
         },
         {
          "t": "Whole",
          "why": "*whole* так не употребляют. «Единственное, что нужно» — *All I need is…*"
         },
         {
          "t": "Both",
          "why": "*both* — «оба». «Единственное, что нужно» — *All I need is…*"
         }
        ]
       },
       {
        "who": 1,
        "t": "Are any of the other guests in the hotel tonight?"
       },
       {
        "who": 0,
        "t": "No, ___. They've all gone to the beach party.",
        "opts": [
         {
          "t": "none",
          "ok": true,
          "why": "Гостей много, и в гостинице *ни одного* — «No, none.» Без существительного — none."
         },
         {
          "t": "neither",
          "why": "*neither* — о двух, а гостей много. О многих — *none*."
         },
         {
          "t": "all",
          "why": "*all* — «все». Но Миа говорит «No» и что все ушли на вечеринку — значит *none*."
         }
        ]
       }
      ],
      "why": "both / either / neither — о двух, all / none — о трёх и более; all day = the whole day; All I need is… — «единственное, что»."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "О двух или о многих?",
   "hint": "*both, either, neither* — всегда о двух. *all, none* — о трёх и более.",
   "items": [
    {
     "cols": [
      "О двух",
      "О трёх и более"
     ],
     "why": "both, either, neither — о двух; all, none — о трёх и более.",
     "cards": [
      {
       "t": "*Both* of my suitcases are heavy.",
       "c": 0,
       "why": "*both* — «оба», только о двух."
      },
      {
       "t": "*Neither* of my parents speaks French.",
       "c": 0,
       "why": "*neither* — «ни тот, ни другой»: родителей двое."
      },
      {
       "t": "*All four* of us went on the cruise.",
       "c": 1,
       "why": "*all* — о трёх и более: нас четверо."
      },
      {
       "t": "*None* of the six tours was cheap.",
       "c": 1,
       "why": "*none* — «ни один» из многих: экскурсий шесть."
      },
      {
       "t": "You can sit on *either* side of the plane.",
       "c": 0,
       "why": "*either* — «любой из двух»: у самолёта две стороны."
      },
      {
       "t": "We *all* loved the safari.",
       "c": 1,
       "why": "*all* — «все», больше двух."
      }
     ],
     "retry": {
      "cols": [
       "О двух",
       "О трёх и более"
      ],
      "why": "both, either, neither — о двух; all, none — о трёх и более.",
      "cards": [
       {
        "t": "*Both* of the guides were friendly.",
        "c": 0,
        "why": "*both* — «оба», о двух гидах."
       },
       {
        "t": "*Neither* museum was open on Monday.",
        "c": 0,
        "why": "*neither* — «ни тот, ни другой»: музеев два."
       },
       {
        "t": "*All* of us got sunburnt.",
        "c": 1,
        "why": "*all* — «все», больше двух."
       },
       {
        "t": "*None* of my friends has been to Peru.",
        "c": 1,
        "why": "*none* — «ни один» из многих друзей."
       },
       {
        "t": "*Either* date suits me.",
        "c": 0,
        "why": "*either* — «любая из двух дат»."
       },
       {
        "t": "*All five* passengers missed the flight.",
        "c": 1,
        "why": "*all* — о трёх и более: пассажиров пять."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши подходящее слово",
   "say": "Подходящие слова: whole, all, both, none.",
   "hint": "the + *whole* + существительное = *all* + существительное без the. *both* — о двух, *none* — «ни один» из многих, можно без существительного.",
   "items": [
    {
     "q": "It rained the ___ week, so we stayed in the hotel and played cards.",
     "answers": [
      "whole"
     ],
     "why": "После *the* — *whole*: the whole week = all week.",
     "wrong": [
      {
       "a": [
        "all"
       ],
       "why": "*all* не ставят после the. Можно сказать all week или *the whole* week."
      },
      {
       "a": [
        "both"
       ],
       "why": "*both* — «оба», о двух. «Всю неделю» — the *whole* week."
      }
     ],
     "other": "Перед пропуском стоит the — какое слово ставится после него?",
     "retry": {
      "q": "We spent the ___ afternoon on the beach.",
      "answers": [
       "whole"
      ],
      "why": "После *the* — *whole*: the whole afternoon = all afternoon.",
      "wrong": [
       {
        "a": [
         "all"
        ],
        "why": "*all* не ставят после the. Можно сказать all afternoon или *the whole* afternoon."
       },
       {
        "a": [
         "both"
        ],
        "why": "*both* — «оба», о двух. «Всю вторую половину дня» — the *whole* afternoon."
       }
      ],
      "other": "Перед пропуском стоит the — какое слово ставится после него?"
     }
    },
    {
     "q": "We were on the plane ___ night and nobody could sleep.",
     "answers": [
      "all",
      "the whole"
     ],
     "why": "Без артикля — *all night* (= the whole night).",
     "wrong": [
      {
       "a": [
        "whole"
       ],
       "why": "*whole* ставят только после a / the / my: the whole night. Без артикля — all night."
      }
     ],
     "other": "Подумай, какое слово значит «всю» без артикля перед ним.",
     "retry": {
      "q": "My brother played video games ___ day instead of going sightseeing.",
      "answers": [
       "all",
       "the whole"
      ],
      "why": "Без артикля — *all day* (= the whole day).",
      "wrong": [
       {
        "a": [
         "whole"
        ],
        "why": "*whole* ставят только после a / the / my: the whole day. Без артикля — all day."
       }
      ],
      "other": "Подумай, какое слово значит «весь» без артикля перед ним."
     }
    },
    {
     "q": "'How many souvenirs did you buy?' — '___. They were all too expensive.'",
     "answers": [
      "None"
     ],
     "why": "«Ни одного» из многих и без существительного — *None*.",
     "wrong": [
      {
       "a": [
        "neither"
       ],
       "why": "*neither* — о двух, а сувениров много. О многих — *none*."
      },
      {
       "a": [
        "no"
       ],
       "why": "*no* ставят перед существительным (no souvenirs). Одним словом, без существительного, — *none*."
      }
     ],
     "other": "Нужно слово «ни одного» о многих предметах, без существительного после него.",
     "retry": {
      "q": "'Were any of the beaches clean?' — 'No, ___. There was rubbish everywhere.'",
      "answers": [
       "none"
      ],
      "why": "«Ни один» из многих пляжей, без существительного — *none*.",
      "wrong": [
       {
        "a": [
         "neither"
        ],
        "why": "*neither* — о двух, а пляжей много. О многих — *none*."
       },
       {
        "a": [
         "no"
        ],
        "why": "*no* ставят перед существительным (no beaches). Без существительного — *none*."
       }
      ],
      "other": "Нужно слово «ни один» о многих, без существительного после него."
     }
    },
    {
     "q": "My sister and I ___ want to go to Iceland next summer.",
     "answers": [
      "both"
     ],
     "why": "Нас двое, и хотим *оба*: we both want (both — перед смысловым глаголом).",
     "wrong": [
      {
       "a": [
        "all"
       ],
       "why": "*all* — о трёх и более, а нас двое: *both*."
      },
      {
       "a": [
        "either",
        "neither"
       ],
       "why": "Смысл «хотим и я, и сестра» — *both*. either / neither здесь не подходят."
      }
     ],
     "other": "Сестра и я — двое, и оба хотим. Какое это слово?",
     "retry": {
      "q": "Tom and Sue have ___ got their passports, so we're ready to go.",
      "answers": [
       "both"
      ],
      "why": "Их двое, и паспорта есть у *обоих*: have both got (both — после вспомогательного глагола).",
      "wrong": [
       {
        "a": [
         "all"
        ],
        "why": "*all* — о трёх и более, а их двое: *both*."
       },
       {
        "a": [
         "either",
         "neither"
        ],
        "why": "Смысл «у обоих есть» — *both*. either / neither здесь не подходят."
       }
      ],
      "other": "Том и Сью — двое, и паспорта есть у обоих. Какое это слово?"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли составлено предложение?",
   "hint": "Проверь три вещи: о скольких речь, нет ли лишнего not после neither / none, стоит ли артикль перед whole.",
   "items": [
    {
     "q": "Оцени каждое предложение.",
     "labels": [
      "Правильно",
      "Есть ошибка"
     ],
     "rows": [
      {
       "s": "Neither of the flights was delayed.",
       "ok": true,
       "why": "Верно: после *neither of* глагол может быть в ед. ч. (was) — и во мн. ч. (were) тоже.",
       "brief": "neither of + was / were — оба варианта верны."
      },
      {
       "s": "Neither of my friends didn't come to the airport.",
       "ok": false,
       "why": "*neither* уже значит «ни один» — второе отрицание не нужно: Neither of my friends *came*…",
       "brief": "Да: neither + didn't — двойное отрицание."
      },
      {
       "s": "Both of them is from Canada.",
       "ok": false,
       "why": "После *both* глагол во мн. ч.: Both of them *are*…",
       "brief": "Да: both — глагол во мн. ч. (are)."
      },
      {
       "s": "None of us has been to Japan.",
       "ok": true,
       "why": "Верно: после *none of* глагол в ед. ч. (has) или во мн. ч. (have).",
       "brief": "none of us + has / have — оба верны."
      },
      {
       "s": "All I want is a week by the sea.",
       "ok": true,
       "why": "Верно: *All (that) I want* = «единственное, что я хочу», глагол в ед. ч. — is.",
       "brief": "all + придаточное = «единственное, что», глагол is."
      },
      {
       "s": "We spent whole day in the museum.",
       "ok": false,
       "why": "Перед *whole* нужен артикль: the whole day (или all day).",
       "brief": "Да: нужно the whole day или all day."
      }
     ],
     "why": "both — глагол во мн. ч.; neither / none — уже отрицание; all + придаточное — глагол в ед. ч.; перед whole — a / the / my.",
     "retry": {
      "q": "Оцени каждое предложение.",
      "labels": [
       "Правильно",
       "Есть ошибка"
      ],
      "rows": [
       {
        "s": "Neither of the hotels were full.",
        "ok": true,
        "why": "Верно: после *neither of* глагол может быть и во мн. ч. (were), и в ед. ч. (was).",
        "brief": "neither of + was / were — оба варианта верны."
       },
       {
        "s": "Neither of us doesn't like camping.",
        "ok": false,
        "why": "*neither* уже значит «никто из двоих» — второе отрицание не нужно: Neither of us *likes* camping.",
        "brief": "Да: neither + doesn't — двойное отрицание."
       },
       {
        "s": "Both hotels was near the beach.",
        "ok": false,
        "why": "После *both* глагол во мн. ч.: Both hotels *were*…",
        "brief": "Да: both — глагол во мн. ч. (were)."
       },
       {
        "s": "None of the passengers were hurt.",
        "ok": true,
        "why": "Верно: после *none of* глагол во мн. ч. (were) или в ед. ч. (was).",
        "brief": "none of + was / were — оба верны."
       },
       {
        "s": "All you have to do is book online.",
        "ok": true,
        "why": "Верно: *All (that) you have to do* = «единственное, что нужно сделать», глагол в ед. ч. — is.",
        "brief": "all + придаточное = «единственное, что», глагол is."
       },
       {
        "s": "It snowed whole week in the Alps.",
        "ok": false,
        "why": "Перед *whole* нужен артикль: the whole week (или all week).",
        "brief": "Да: нужно the whole week или all week."
       }
      ],
      "why": "both — глагол во мн. ч.; neither / none — уже отрицание; all + придаточное — глагол в ед. ч.; перед whole — a / the / my."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Только о двух",
   "hint": "О двух говорят *both*, *either*, *neither*. all и none — о трёх и более.",
   "items": [
    {
     "task": "Нажми на все слова, которые говорят ровно о двух (оба, любой из двух, ни один из двух).",
     "text": "My parents both love travelling. Last summer they wanted to go to Spain or Italy, but neither country was cheap. In the end all four of us went to Greece. Both of them speak a little Greek, so none of us got lost.",
     "ok": [
      2,
      16,
      30
     ],
     "notes": {
      "23": "*all four* — о четверых, это не о двух.",
      "38": "*none of us* — нас четверо, это о многих."
     },
     "why": "both — родителей двое; neither country — стран две (Испания или Италия); Both of them — снова о двух родителях. all и none — о четверых.",
     "retry": {
      "task": "Нажми на все слова, которые говорят ровно о двух (оба, любой из двух, ни один из двух).",
      "text": "Our guides, Ann and Mike, were both very friendly. On the first day we visited all the islands near the coast. My friend and I didn't like either hotel, so we moved to a campsite. Neither of us regrets it, but none of the other tourists did the same.",
      "ok": [
       6,
       27,
       35
      ],
      "notes": {
       "15": "*all the islands* — островов много, это не о двух.",
       "41": "*none of the other tourists* — туристов много."
      },
      "why": "both — гидов двое (Ann and Mike); not … either hotel — «ни одна из двух гостиниц»; Neither of us — нас двое (я и друг). all и none — о многих."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перефразируй",
   "hint": "the whole + сущ. = all + сущ.; neither / none — уже отрицание; после all — that или ничего, а не what; both — глагол во мн. ч.",
   "items": [
    {
     "src": "We waited at the airport all morning.",
     "task": "Перепиши со словом whole.",
     "answers": [
      "We waited at the airport the whole morning.",
      "We waited at the airport for the whole morning.",
      "We waited the whole morning at the airport."
     ],
     "why": "all morning = *the whole morning*.",
     "wrong": [
      {
       "a": [
        "We waited at the airport whole morning.",
        "We waited at the airport all the whole morning."
       ],
       "why": "Перед whole нужен только *the*: the whole morning."
      }
     ],
     "other": "Замени all morning на выражение с whole — не забудь артикль.",
     "retry": {
      "src": "It rained all day.",
      "task": "Перепиши со словом whole.",
      "answers": [
       "It rained the whole day.",
       "It rained for the whole day."
      ],
      "why": "all day = *the whole day*.",
      "wrong": [
       {
        "a": [
         "It rained whole day.",
         "It rained all the whole day."
        ],
        "why": "Перед whole нужен только *the*: the whole day."
       }
      ],
      "other": "Замени all day на выражение с whole — не забудь артикль."
     }
    },
    {
     "src": "Tom didn't pack a map. Ann didn't pack a map.",
     "task": "Одно предложение, начни с Neither of them…",
     "answers": [
      "Neither of them packed a map."
     ],
     "why": "*Neither* уже отрицание, поэтому глагол утвердительный: packed.",
     "wrong": [
      {
       "a": [
        "Neither of them didn't pack a map."
       ],
       "why": "Двойное отрицание: neither уже значит «ни один» — didn't не нужно. Neither of them *packed*…"
      }
     ],
     "other": "Начни с Neither of them и поставь глагол в прошедшее время без didn't.",
     "retry": {
      "src": "Kate hasn't got a visa. Max hasn't got a visa.",
      "task": "Одно предложение, начни с Neither of them…",
      "answers": [
       "Neither of them has got a visa.",
       "Neither of them have got a visa.",
       "Neither of them has a visa.",
       "Neither of them have a visa."
      ],
      "why": "*Neither* уже отрицание, поэтому has got без not (после neither of можно и have).",
      "wrong": [
       {
        "a": [
         "Neither of them hasn't got a visa.",
         "Neither of them haven't got a visa."
        ],
        "why": "Двойное отрицание: neither уже значит «ни один» — not не нужно. Neither of them *has got*…"
       }
      ],
      "other": "Начни с Neither of them и поставь has got без not."
     }
    },
    {
     "src": "The only thing I want is a cup of tea.",
     "task": "Начни с All…",
     "answers": [
      "All I want is a cup of tea.",
      "All that I want is a cup of tea."
     ],
     "why": "*All (that) I want is…* = «единственное, что я хочу», глагол в ед. ч.",
     "wrong": [
      {
       "a": [
        "All what I want is a cup of tea."
       ],
       "why": "После all — *that* или ничего, а не what: All (that) I want…"
      }
     ],
     "other": "All заменяет the only thing: All (that) I want is…",
     "retry": {
      "src": "The only thing we need is a good guide.",
      "task": "Начни с All…",
      "answers": [
       "All we need is a good guide.",
       "All that we need is a good guide."
      ],
      "why": "*All (that) we need is…* = «единственное, что нам нужно», глагол в ед. ч.",
      "wrong": [
       {
        "a": [
         "All what we need is a good guide."
        ],
        "why": "После all — *that* или ничего, а не what: All (that) we need…"
       }
      ],
      "other": "All заменяет the only thing: All (that) we need is…"
     }
    },
    {
     "src": "My brother likes camping. My sister likes camping too.",
     "task": "Одно предложение со словом both.",
     "answers": [
      "Both my brother and my sister like camping.",
      "Both my brother and sister like camping.",
      "My brother and my sister both like camping.",
      "My brother and sister both like camping."
     ],
     "why": "Both … and … или … both + глагол во мн. ч.: *like*, а не likes.",
     "wrong": [
      {
       "a": [
        "Both my brother and my sister likes camping.",
        "Both my brother and sister likes camping.",
        "My brother and my sister both likes camping.",
        "My brother and sister both likes camping."
       ],
       "why": "Их двое — глагол во мн. ч.: like, без -s."
      }
     ],
     "other": "Варианты: Both my brother and my sister… или My brother and my sister both… — и глагол во мн. ч.",
     "retry": {
      "src": "Liz speaks Spanish. Pete speaks Spanish too.",
      "task": "Одно предложение со словом both.",
      "answers": [
       "Both Liz and Pete speak Spanish.",
       "Liz and Pete both speak Spanish."
      ],
      "why": "Both … and … или … both + глагол во мн. ч.: *speak*, а не speaks.",
      "wrong": [
       {
        "a": [
         "Both Liz and Pete speaks Spanish.",
         "Liz and Pete both speaks Spanish."
        ],
        "why": "Их двое — глагол во мн. ч.: speak, без -s."
       }
      ],
      "other": "Варианты: Both Liz and Pete… или Liz and Pete both… — и глагол во мн. ч."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "both + мн. ч.; either / neither + ед. ч.; neither и none — отрицание, both и all — нет.",
   "items": [
    {
     "q": "Три сочетания верные, одно — с ошибкой. Найди его.",
     "cards": [
      {
       "t": "both tickets",
       "why": "Верно: после both — мн. ч."
      },
      {
       "t": "either ticket",
       "why": "Верно: после either — ед. ч."
      },
      {
       "t": "neither ticket",
       "why": "Верно: после neither — ед. ч."
      },
      {
       "t": "both ticket",
       "ok": true,
       "why": "Ошибка: после *both* нужно мн. ч. — both tickets."
      }
     ],
     "why": "both — с мн. ч., either / neither без of — с ед. ч.",
     "retry": {
      "q": "Три сочетания верные, одно — с ошибкой. Найди его.",
      "cards": [
       {
        "t": "both passengers",
        "why": "Верно: после both — мн. ч."
       },
       {
        "t": "either passenger",
        "why": "Верно: после either — ед. ч."
       },
       {
        "t": "neither passengers",
        "ok": true,
        "why": "Ошибка: после *neither* без of нужно ед. ч. — neither passenger (или neither of the passengers)."
       },
       {
        "t": "neither passenger",
        "why": "Верно: после neither — ед. ч."
       }
      ],
      "why": "both — с мн. ч., either / neither без of — с ед. ч."
     }
    },
    {
     "q": "Три выражения отрицательные по смыслу, одно — нет. Найди его.",
     "cards": [
      {
       "t": "neither of us",
       "why": "Отрицание: «никто из нас двоих»."
      },
      {
       "t": "none of us",
       "why": "Отрицание: «никто из нас» (нас больше двух)."
      },
      {
       "t": "both of us",
       "ok": true,
       "why": "Лишнее: *both* — «мы оба», смысл положительный."
      },
      {
       "t": "No, none.",
       "why": "Отрицание: «Нет, ни одного»."
      }
     ],
     "why": "neither и none уже содержат «нет»; both и all — положительные.",
     "retry": {
      "q": "Три выражения отрицательные по смыслу, одно — нет. Найди его.",
      "cards": [
       {
        "t": "neither hotel",
        "why": "Отрицание: «ни одна из двух гостиниц»."
       },
       {
        "t": "none of the hotels",
        "why": "Отрицание: «ни одна из гостиниц» (их больше двух)."
       },
       {
        "t": "all the hotels",
        "ok": true,
        "why": "Лишнее: *all* — «все», смысл положительный."
       },
       {
        "t": "didn't like either hotel",
        "why": "Отрицание: not … either = «ни одна из двух не понравилась»."
       }
      ],
      "why": "neither и none уже содержат «нет»; not … either тоже отрицание; both и all — положительные."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "both — глагол во мн. ч.; после none of — us / them; whole — только после the / my; после neither — без not.",
   "items": [
    {
     "s": "Both of my friends was late for the flight.",
     "bad": 4,
     "fix": [
      "were"
     ],
     "why": "После *both* глагол во мн. ч.: were.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "После both нужен глагол во мн. ч., и речь о прошлом: *were*."
      }
     ],
     "retry": {
      "s": "Both of the museums was closed on Monday.",
      "bad": 4,
      "fix": [
       "were"
      ],
      "why": "После *both* глагол во мн. ч.: were.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "После both нужен глагол во мн. ч., и речь о прошлом: *were*."
       }
      ]
     }
    },
    {
     "s": "None of we had a guidebook.",
     "bad": 2,
     "fix": [
      "us"
     ],
     "why": "После *none of* — объектное местоимение: us, you, them.",
     "wrong": [
      {
       "a": [
        "our",
        "ours"
       ],
       "why": "После none of нужно местоимение *us*: none of us."
      }
     ],
     "retry": {
      "s": "None of they wanted to go on the excursion.",
      "bad": 2,
      "fix": [
       "them"
      ],
      "why": "После *none of* — объектное местоимение: us, you, them.",
      "wrong": [
       {
        "a": [
         "their",
         "theirs"
        ],
        "why": "После none of нужно местоимение *them*: none of them."
       }
      ]
     }
    },
    {
     "s": "We stayed in Paris whole week.",
     "bad": 4,
     "fix": [
      "all",
      "the whole",
      "a whole"
     ],
     "why": "Без артикля нельзя: *all week* (или the whole week, a whole week).",
     "wrong": [
      {
       "a": [
        "both"
       ],
       "why": "*both* — о двух. «Всю неделю» — all week."
      }
     ],
     "retry": {
      "s": "I've wanted to see Venice whole my life.",
      "bad": 5,
      "fix": [
       "all"
      ],
      "why": "*all my life* (= my whole life). Whole ставят после my, а не перед ним.",
      "wrong": [
       {
        "a": [
         "both"
        ],
        "why": "*both* — о двух. «Всю жизнь» — all my life."
       }
      ]
     }
    },
    {
     "s": "Neither of the flights wasn't on time.",
     "bad": 4,
     "fix": [
      "was",
      "were"
     ],
     "why": "*Neither* уже отрицание — второе not не нужно: Neither of the flights was on time.",
     "wrong": [
      {
       "a": [
        "weren't"
       ],
       "why": "Снова двойное отрицание. После neither — утвердительный глагол: was / were."
      }
     ],
     "retry": {
      "s": "Neither of my brothers isn't coming on the trip.",
      "bad": 4,
      "fix": [
       "is",
       "are"
      ],
      "why": "*Neither* уже отрицание — второе not не нужно: Neither of my brothers is coming.",
      "wrong": [
       {
        "a": [
         "aren't"
        ],
        "why": "Снова двойное отрицание. После neither — утвердительный глагол: is / are."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини предложение с переводом",
   "hint": "Сначала посчитай: двое (both / either / neither) или больше (all / none)? Потом — плюс или минус.",
   "items": [
    {
     "pairs": [
      {
       "l": "Both of the hotels are by the sea.",
       "r": "Обе гостиницы у моря.",
       "why": "*both* — «обе», о двух."
      },
      {
       "l": "All of the hotels are by the sea.",
       "r": "Все гостиницы у моря.",
       "why": "*all* — «все», гостиниц больше двух."
      },
      {
       "l": "Neither of the hotels is by the sea.",
       "r": "Ни одна из двух гостиниц не у моря.",
       "why": "*neither* — «ни одна из двух»."
      },
      {
       "l": "None of the hotels is by the sea.",
       "r": "Ни одна из гостиниц (а их много) не у моря.",
       "why": "*none* — «ни одна» из многих."
      },
      {
       "l": "You can stay at either hotel.",
       "r": "Можно остановиться в любой из двух гостиниц.",
       "why": "*either* — «любая из двух»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Both of us love the mountains.",
        "r": "Мы оба любим горы.",
        "why": "*both* — «оба», нас двое."
       },
       {
        "l": "All of us love the mountains.",
        "r": "Мы все любим горы.",
        "why": "*all* — «все», нас больше двух."
       },
       {
        "l": "Neither of us likes the heat.",
        "r": "Никто из нас двоих не любит жару.",
        "why": "*neither* — «никто из двоих»."
       },
       {
        "l": "None of us likes the heat.",
        "r": "Никто из нас (а нас больше двух) не любит жару.",
        "why": "*none* — «никто» из многих."
       },
       {
        "l": "We spent the whole day in the mountains.",
        "r": "Мы провели в горах весь день.",
        "why": "*the whole day* — «весь день» (= all day)."
       }
      ]
     }
    }
   ]
  }
 ]
};
