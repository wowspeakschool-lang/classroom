/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-past-simple-ed",
 "grade": 3,
 "group": "7-9",
 "module": "Module 4 · Come in and play!",
 "topic": "Past Simple",
 "title": "-ed: как писать и как произносить",
 "memo": {
  "rule": "Обычно к глаголу просто прибавляем {o:-ed}. Но смотри на *последнюю букву* — иногда пишем чуть иначе. А звучит {o:-ed} по-разному: «т», «д» или «ид».",
  "table": {
   "title": "Как писать",
   "head": [
    "Слово кончается",
    "Что делаем",
    "Пример"
   ],
   "rows": [
    [
     "обычно",
     "+ {o:ed}",
     "work → work{o:ed}\nplay → play{o:ed}"
    ],
    [
     "на {p:e}",
     "+ только {o:d}",
     "dance → danc{p:e}{o:d}\nsmile → smil{p:e}{o:d}"
    ],
    [
     "согласная + {p:y}",
     "{p:y} → {o:ied}",
     "study → stud{o:ied}\ncry → cr{o:ied}"
    ],
    [
     "на {p:l}",
     "{p:l} → {o:ll} + ed",
     "travel → travel{o:led}"
    ],
    [
     "коротко: согласная, гласная, согласная",
     "последняя буква *два раза*",
     "plan → plan{o:ned}\nclap → clap{o:ped}"
    ]
   ]
  },
  "tables": [
   {
    "title": "Как произносить",
    "head": [
     "",
     "После…",
     "Пример"
    ],
    "rows": [
     [
      "{p:«ид»}\n/ɪd/",
      "*t*, *d*",
      "want{o:ed}, visit{o:ed}\n«вонтид», «визитид»"
     ],
     [
      "{b:«т»}\n/t/",
      "*p, k, s, sh, ch* (глухие звуки)",
      "jump{o:ed}, work{o:ed}, wash{o:ed}\n«джампт», «уошт»"
     ],
     [
      "{g:«д»}\n/d/",
      "всех остальных звуков",
      "play{o:ed}, open{o:ed}, clean{o:ed}\n«плэйд», «оупэнд»"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "danceed",
    "good": "danced",
    "why": "*e* на конце уже есть — добавляем только *d*."
   },
   {
    "bad": "studyed",
    "good": "studied",
    "why": "Перед *y* согласная — *y* меняем на *i*."
   },
   {
    "bad": "planed",
    "good": "planned",
    "why": "Короткое слово: *n* пишем два раза."
   }
  ],
  "remember": "Лишний слог «{p:ид}» слышим *только после t и d*: want{o:ed}, visit{o:ed}. Во всех остальных словах {o:-ed} — просто «т» или «д».",
  "note": "play → play{o:ed}: перед *y* гласная *a*, поэтому *y* не меняем.",
  "examples": [
   {
    "en": "Lulu danced at the party.",
    "ru": "Лулу танцевала на празднике."
   },
   {
    "en": "Larry studied English yesterday.",
    "ru": "Ларри вчера учил английский."
   },
   {
    "en": "We planned a picnic last week.",
    "ru": "На прошлой неделе мы задумали пикник."
   },
   {
    "en": "They wanted some cake.",
    "ru": "Они хотели торта."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Как звучит -ed?",
   "say": "Разложи слова по столбикам: как звучит окончание.",
   "hint": "Закрой *-ed* пальцем и посмотри на последнюю букву глагола. Потом загляни в таблицу «Как произносить».",
   "items": [
    {
     "cols": [
      "/t/ «т»",
      "/d/ «д»",
      "/ɪd/ «ид»"
     ],
     "why": "После *t, d* — «ид» (wanted, visited). После *k, sh* — «т» (worked, washed). После остальных — «д» (played, opened).",
     "cards": [
      {
       "t": "worked",
       "c": 0,
       "why": "work кончается на *k* — глухой звук: на конце слышим «т», /t/."
      },
      {
       "t": "washed",
       "c": 0,
       "why": "wash кончается на *sh* — глухой звук: «уошт», /t/."
      },
      {
       "t": "played",
       "c": 1,
       "why": "play кончается на гласный звук: «плэйд», /d/."
      },
      {
       "t": "opened",
       "c": 1,
       "why": "open кончается на *n* — звонкий звук: «оупэнд», /d/."
      },
      {
       "t": "wanted",
       "c": 2,
       "why": "want кончается на *t*: «вонтид», /ɪd/."
      },
      {
       "t": "visited",
       "c": 2,
       "why": "visit кончается на *t*: «визитид», /ɪd/."
      }
     ],
     "retry": {
      "cols": [
       "/t/ «т»",
       "/d/ «д»",
       "/ɪd/ «ид»"
      ],
      "why": "После *t* — «ид» (painted, started). После *p* — «т» (jumped, helped). После остальных — «д» (cleaned, listened).",
      "cards": [
       {
        "t": "jumped",
        "c": 0,
        "why": "jump кончается на *p* — глухой звук: «джампт», /t/."
       },
       {
        "t": "helped",
        "c": 0,
        "why": "help кончается на *p* — глухой звук: «хэлпт», /t/."
       },
       {
        "t": "cleaned",
        "c": 1,
        "why": "clean кончается на *n* — звонкий звук: «клинд», /d/."
       },
       {
        "t": "listened",
        "c": 1,
        "why": "listen кончается на *n* — звонкий звук: «лисэнд», /d/."
       },
       {
        "t": "painted",
        "c": 2,
        "why": "paint кончается на *t*: «пэйнтид», /ɪd/."
       },
       {
        "t": "started",
        "c": 2,
        "why": "start кончается на *t*: на конце слышим «ид», /ɪd/."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Праздник у бабушки",
   "say": "Выбери, как правильно написать слово.",
   "hint": "Посмотри на последнюю букву глагола: *e*? *y*? короткое слово? Загляни в таблицу «Как писать».",
   "items": [
    {
     "names": [
      "Nanny Shine",
      "Lulu"
     ],
     "scene": "Лулу рассказывает Нэнни Шайн, как прошёл праздник у бабушки.",
     "lines": [
      {
       "who": 0,
       "t": "Hello, Lulu! Tell me about Granny's party!"
      },
      {
       "who": 1,
       "t": "Larry and I ___ it last week.",
       "opts": [
        {
         "t": "planned",
         "ok": true,
         "why": "plan — короткое слово (p-l-a-n): *n* пишем два раза — *planned*."
        },
        {
         "t": "planed",
         "why": "plan — короткое слово: согласная, гласная, согласная. Последнюю *n* удваиваем — *planned*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh, lovely!"
      },
      {
       "who": 1,
       "t": "Chuckles ___ with Granny!",
       "opts": [
        {
         "t": "danced",
         "ok": true,
         "why": "dance уже кончается на *e* — добавляем только *d*: *danced*."
        },
        {
         "t": "danceed",
         "why": "На конце dance уже есть *e*. Второе *e* не нужно — только *d*: *danced*."
        }
       ]
      },
      {
       "who": 0,
       "t": "How funny!"
      },
      {
       "who": 1,
       "t": "We all ___ our hands!",
       "opts": [
        {
         "t": "clapped",
         "ok": true,
         "why": "clap — короткое слово: *p* пишем два раза — *clapped*."
        },
        {
         "t": "claped",
         "why": "clap — короткое слово: согласная, гласная, согласная. Последнюю *p* удваиваем — *clapped*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What fun!"
      },
      {
       "who": 1,
       "t": "Then we ___ at Granny's house.",
       "opts": [
        {
         "t": "stayed",
         "ok": true,
         "why": "stay: перед *y* гласная *a* — *y* не меняем, просто *+ed*: *stayed*."
        },
        {
         "t": "staied",
         "why": "*y* меняем на *i* только после согласной (study → studied). В stay перед *y* гласная *a* — *stayed*."
        }
       ]
      }
     ],
     "why": "plan → plan*n*ed, clap → clap*p*ed (короткие слова); dance → dance*d* (уже есть e); stay → stay*ed* (гласная + y).",
     "retry": {
      "names": [
       "Nanny Shine",
       "Larry"
      ],
      "scene": "Ларри рассказывает Нэнни Шайн про вчерашний день.",
      "lines": [
       {
        "who": 0,
        "t": "Hello, Larry! What a happy face!"
       },
       {
        "who": 1,
        "t": "I ___ in the park yesterday!",
        "opts": [
         {
          "t": "skipped",
          "ok": true,
          "why": "skip — короткое слово (s-k-i-p): *p* пишем два раза — *skipped*."
         },
         {
          "t": "skiped",
          "why": "skip — короткое слово: согласная, гласная, согласная. Последнюю *p* удваиваем — *skipped*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great!"
       },
       {
        "who": 1,
        "t": "Dad ___ at me.",
        "opts": [
         {
          "t": "smiled",
          "ok": true,
          "why": "smile уже кончается на *e* — добавляем только *d*: *smiled*."
         },
         {
          "t": "smileed",
          "why": "На конце smile уже есть *e*. Второе *e* не нужно — только *d*: *smiled*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And after dinner?"
       },
       {
        "who": 1,
        "t": "I ___ English.",
        "opts": [
         {
          "t": "studied",
          "ok": true,
          "why": "study: перед *y* согласная *d* — *y* меняем на *i*: *studied*."
         },
         {
          "t": "studyed",
          "why": "В study перед *y* согласная *d*. Значит *y* → *i*: *studied*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good boy!"
       },
       {
        "who": 1,
        "t": "Then I ___ with Chuckles.",
        "opts": [
         {
          "t": "played",
          "ok": true,
          "why": "play: перед *y* гласная *a* — *y* не меняем: *played*."
         },
         {
          "t": "plaied",
          "why": "*y* меняем на *i* только после согласной. В play перед *y* гласная *a* — *played*."
         }
        ]
       }
      ],
      "why": "skip → skip*p*ed (короткое слово); smile → smile*d* (уже есть e); study → stud*ied* (согласная + y); play → play*ed* (гласная + y)."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три слова звучат одинаково, одно — нет.",
   "hint": "Посмотри на букву перед *-ed*. После каких букв слышим лишний слог «ид»?",
   "items": [
    {
     "q": "В каком слове *-ed* звучит не так, как в остальных?",
     "cards": [
      {
       "t": "played",
       "why": "play + ed — «плэйд», /d/. Как cleaned и opened."
      },
      {
       "t": "cleaned",
       "why": "clean + ed — «клинд», /d/. Как played и opened."
      },
      {
       "t": "wanted",
       "ok": true,
       "why": "want кончается на *t* — слышим «ид»: «вонтид». У остальных — просто «д»."
      },
      {
       "t": "opened",
       "why": "open + ed — «оупэнд», /d/. Как played и cleaned."
      }
     ],
     "why": "После *t* и *d* -ed звучит «ид»: wanted. В played, cleaned, opened — просто «д».",
     "retry": {
      "q": "В каком слове *-ed* звучит не так, как в остальных?",
      "cards": [
       {
        "t": "jumped",
        "why": "jump + ed — «джампт», /t/. Как washed и worked."
       },
       {
        "t": "washed",
        "why": "wash + ed — «уошт», /t/. Как jumped и worked."
       },
       {
        "t": "worked",
        "why": "work + ed — на конце слышим «т», /t/. Как jumped и washed."
       },
       {
        "t": "visited",
        "ok": true,
        "why": "visit кончается на *t* — слышим «ид»: «визитид». У остальных — просто «т»."
       }
      ],
      "why": "После *t* и *d* -ed звучит «ид»: visited. В jumped, washed, worked — просто «т»."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Ошибка в написании глагола. Посмотри на его последние буквы и вспомни таблицу «Как писать».",
   "items": [
    {
     "s": "Yesterday Larry stoped his toy car.",
     "bad": 2,
     "fix": [
      "stopped"
     ],
     "opts": [
      "stopped",
      "stop"
     ],
     "why": "stop — короткое слово: *p* пишем два раза.",
     "wrong": [
      {
       "a": [
        "stop"
       ],
       "why": "Это было вчера — нужно *-ed*. И не забудь удвоить *p*: *stopped*."
      }
     ],
     "pick": {
      "0": "*Yesterday* написано верно. Ошибка в глаголе.",
      "5": "*car* написано верно. Ошибка в глаголе — что сделал Ларри?"
     },
     "retry": {
      "s": "Yesterday Chuckles claped his hands.",
      "bad": 2,
      "fix": [
       "clapped"
      ],
      "opts": [
       "clapped",
       "clap"
      ],
      "why": "clap — короткое слово: *p* пишем два раза.",
      "wrong": [
       {
        "a": [
         "clap"
        ],
        "why": "Это было вчера — нужно *-ed*. И не забудь удвоить *p*: *clapped*."
       }
      ],
      "pick": {
       "0": "*Yesterday* написано верно. Ошибка в глаголе.",
       "4": "*hands* написано верно. Ошибка в глаголе — что сделал Чаклз?"
      }
     }
    },
    {
     "s": "Lulu danceed at the party.",
     "bad": 1,
     "fix": [
      "danced"
     ],
     "opts": [
      "danced",
      "dance"
     ],
     "why": "dance уже кончается на *e* — добавляем только *d*.",
     "wrong": [
      {
       "a": [
        "dance"
       ],
       "why": "Это было на празднике, в прошлом — нужно *-ed*. Но *e* уже есть, добавляем только *d*: *danced*."
      }
     ],
     "pick": {
      "4": "*party* написано верно. Ошибка в глаголе."
     },
     "retry": {
      "s": "Nanny Shine smileed at Lulu.",
      "bad": 2,
      "fix": [
       "smiled"
      ],
      "opts": [
       "smiled",
       "smile"
      ],
      "why": "smile уже кончается на *e* — добавляем только *d*.",
      "wrong": [
       {
        "a": [
         "smile"
        ],
        "why": "Это было в прошлом — нужно *-ed*. Но *e* уже есть, добавляем только *d*: *smiled*."
       }
      ],
      "pick": {
       "0": "*Nanny* написано верно. Ошибка в глаголе.",
       "1": "*Shine* написано верно. Ошибка в глаголе."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини пары",
   "say": "Найди для каждого глагола его форму с -ed.",
   "hint": "Смотри на последние буквы: *e*? согласная + *y*? *l*? короткое слово?",
   "items": [
    {
     "pairs": [
      {
       "l": "dance",
       "r": "danced",
       "why": "На конце *e* — только *d*."
      },
      {
       "l": "study",
       "r": "studied",
       "why": "Согласная + *y* — *y* → *ied*."
      },
      {
       "l": "travel",
       "r": "travelled",
       "why": "На конце *l* — *l* пишем два раза."
      },
      {
       "l": "plan",
       "r": "planned",
       "why": "Короткое слово — *n* пишем два раза."
      },
      {
       "l": "play",
       "r": "played",
       "why": "Гласная + *y* — просто *+ed*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "like",
        "r": "liked",
        "why": "На конце *e* — только *d*."
       },
       {
        "l": "cry",
        "r": "cried",
        "why": "Согласная + *y* — *y* → *ied*."
       },
       {
        "l": "stop",
        "r": "stopped",
        "why": "Короткое слово — *p* пишем два раза."
       },
       {
        "l": "open",
        "r": "opened",
        "why": "open — два слога (o-pen), это не короткое слово: просто *+ed*."
       },
       {
        "l": "stay",
        "r": "stayed",
        "why": "Гласная + *y* — просто *+ed*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Слушай «ид»",
   "hint": "Лишний слог «ид» слышим только после двух букв. Каких? Посмотри в «Запомни!».",
   "items": [
    {
     "task": "Нажми на все глаголы, в которых *-ed* звучит как «ид».",
     "text": "Yesterday Lulu visited Granny. They painted a picture and played with the cat. Then Lulu wanted some juice.",
     "ok": [
      2,
      5,
      15
     ],
     "notes": {
      "2": "visit + ed — после *t*: «визитид».",
      "5": "paint + ed — после *t*: «пэйнтид».",
      "9": "play + ed — после гласного звука: «плэйд», просто «д».",
      "15": "want + ed — после *t*: «вонтид»."
     },
     "why": "«ид» — только после *t* и *d*: visited, painted, wanted. А played — «плэйд».",
     "retry": {
      "task": "Нажми на все глаголы, в которых *-ed* звучит как «ид».",
      "text": "Last week Larry started a new game. He jumped and shouted. Chuckles needed help, so Larry helped him.",
      "ok": [
       3,
       10,
       12
      ],
      "notes": {
       "3": "start + ed — после *t*: на конце слышим «ид».",
       "8": "jump + ed — после *p*: «джампт», просто «т».",
       "10": "shout + ed — после *t*: «шаутид».",
       "12": "need + ed — после *d*: «нидид».",
       "16": "help + ed — после *p*: «хэлпт», просто «т»."
      },
      "why": "«ид» — только после *t* и *d*: started, shouted, needed. А jumped и helped — с «т» на конце."
     }
    }
   ]
  }
 ]
};
