/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-past-simple-ed",
 "grade": 7,
 "group": "10+",
 "module": "Module 2 · Tale time",
 "topic": "Past Simple",
 "title": "Past Simple: окончание -ed и слова yesterday, ago",
 "memo": {
  "rule": "*Past Simple* — действие, которое случилось и закончилось в прошлом: вчера, неделю назад, в 2006 году. У правильных глаголов в конце {o:-ed}, и форма одна для всех: I, he, they play{o:ed}.",
  "table": {
   "title": "Как пишется -ed",
   "head": [
    "Глагол кончается на…",
    "Что делаем",
    "Пример"
   ],
   "rows": [
    [
     "почти любую букву",
     "+ {o:ed}",
     "walk → walk{o:ed}\nгулял"
    ],
    [
     "{b:-e}",
     "+ только {o:d}",
     "love → love{o:d}\nлюбил"
    ],
    [
     "согласная + {b:y}",
     "y → {o:ied}",
     "try → tr{o:ied}\nпытался"
    ],
    [
     "гласная + {b:y}",
     "+ {o:ed}, y остаётся",
     "play → play{o:ed}\nиграл"
    ],
    [
     "короткий ударный слог: согласная–гласная–согласная",
     "*удваиваем* последнюю букву",
     "stop → sto{o:pped}\nостановился\nplan → pla{o:nned}\nпланировал"
    ],
    [
     "{b:-l}",
     "*удваиваем* l",
     "travel → trave{o:lled}\nпутешествовал\ncancel → cance{o:lled}\nотменил"
    ]
   ]
  },
  "tables": [
   {
    "title": "Слова-подсказки: это было в прошлом",
    "head": [
     "Подсказка",
     "Пример"
    ],
    "rows": [
     [
      "{p:yesterday}\nвчера",
      "I watch{o:ed} a film {p:yesterday}.\nЯ вчера смотрел фильм."
     ],
     [
      "{p:last} week / year\nна прошлой неделе / в прошлом году",
      "We visit{o:ed} the castle {p:last} week.\nМы ездили в замок на прошлой неделе."
     ],
     [
      "two days {p:ago}\nдва дня назад",
      "She mov{o:ed} here two years {p:ago}.\nОна переехала сюда два года назад."
     ],
     [
      "{p:in} 2006\nв 2006 году",
      "They open{o:ed} the library {p:in} 2006.\nОни открыли библиотеку в 2006 году."
     ],
     [
      "{p:the other day}\nна днях",
      "I finish{o:ed} the book {p:the other day}.\nЯ на днях дочитал книгу."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "The bus stoped.",
    "good": "The bus stopped.",
    "why": "stop — короткий ударный слог: удваиваем p."
   },
   {
    "bad": "He studyed hard.",
    "good": "He studied hard.",
    "why": "Согласная + y → ied."
   },
   {
    "bad": "I visit my gran ago two days.",
    "good": "I visited my gran two days ago.",
    "why": "Прошлое — -ed; ago стоит после срока."
   }
  ],
  "remember": "Видишь {p:yesterday}, {p:last} …, … {p:ago}, {p:in} 2006, {p:the other day} — это прошлое: глагол с {o:-ed}. А {p:ago} всегда ставим *после* срока: two days {p:ago}.",
  "note": "Если гласная безударная, букву не удваиваем: visit → visited, open → opened. Если перед последней согласной две гласные — тоже: rain → rained, need → needed.",
  "examples": [
   {
    "en": "The Brothers Grimm collected hundreds of old fairy tales.",
    "ru": "Братья Гримм собрали сотни старых сказок."
   },
   {
    "en": "I stopped reading at midnight.",
    "ru": "Я перестал читать в полночь."
   },
   {
    "en": "We travelled to Edinburgh two years ago.",
    "ru": "Мы ездили в Эдинбург два года назад."
   },
   {
    "en": "The other day my cousin tried to scare me with a ghost story.",
    "ru": "На днях мой двоюродный брат пытался напугать меня страшной историей."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Как пишется прошедшая форма?",
   "say": "Нажми на глагол, потом на столбик: как он пишется в Past Simple?",
   "hint": "Посмотри на конец глагола: -e? согласная + y? гласная + y? короткий ударный слог согласная–гласная–согласная?",
   "items": [
    {
     "cols": [
      "+ ed",
      "+ d",
      "y → ied",
      "удвоить букву + ed"
     ],
     "why": "-e → +d; согласная + y → ied; гласная + y → +ed; короткий ударный слог «согласная–гласная–согласная» → удваиваем букву; остальное → +ed.",
     "cards": [
      {
       "t": "watch",
       "c": 0,
       "why": "watch → *watched*: просто +ed."
      },
      {
       "t": "play",
       "c": 0,
       "why": "Перед y гласная a — y не меняем: *played*."
      },
      {
       "t": "love",
       "c": 1,
       "why": "love кончается на -e — добавляем только d: *loved*."
      },
      {
       "t": "decide",
       "c": 1,
       "why": "decide кончается на -e — добавляем только d: *decided*."
      },
      {
       "t": "study",
       "c": 2,
       "why": "Перед y согласная d — y → ied: *studied*."
      },
      {
       "t": "carry",
       "c": 2,
       "why": "Перед y согласная r — y → ied: *carried*."
      },
      {
       "t": "stop",
       "c": 3,
       "why": "stop — короткий ударный слог, в конце t-o-p: удваиваем p, *stopped*."
      },
      {
       "t": "plan",
       "c": 3,
       "why": "plan — короткий слог: удваиваем n, *planned*."
      }
     ],
     "retry": {
      "cols": [
       "+ ed",
       "+ d",
       "y → ied",
       "удвоить букву + ed"
      ],
      "why": "-e → +d; согласная + y → ied; гласная + y → +ed; короткий ударный слог «согласная–гласная–согласная» или -l → удваиваем букву; остальное → +ed.",
      "cards": [
       {
        "t": "open",
        "c": 0,
        "why": "В open ударение на первом слоге (ˈopen), последний слог безударный — не удваиваем: *opened*."
       },
       {
        "t": "enjoy",
        "c": 0,
        "why": "Перед y гласная o — y не меняем: *enjoyed*."
       },
       {
        "t": "like",
        "c": 1,
        "why": "like кончается на -e — добавляем только d: *liked*."
       },
       {
        "t": "arrive",
        "c": 1,
        "why": "arrive кончается на -e — добавляем только d: *arrived*."
       },
       {
        "t": "try",
        "c": 2,
        "why": "Перед y согласная r — y → ied: *tried*."
       },
       {
        "t": "worry",
        "c": 2,
        "why": "Перед y согласная r — y → ied: *worried*."
       },
       {
        "t": "drop",
        "c": 3,
        "why": "drop — короткий ударный слог: удваиваем p, *dropped*."
       },
       {
        "t": "travel",
        "c": 3,
        "why": "Глагол кончается на -l — удваиваем l: *travelled*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в Past Simple",
   "say": "Поставь глагол в скобках в Past Simple.",
   "hint": "-e → +d; согласная + y → ied; короткий ударный слог — удвоить последнюю букву; -l — удвоить l; остальное — +ed.",
   "items": [
    {
     "q": "The Brothers Grimm ___ (collect) hundreds of fairy tales.",
     "answers": [
      "collected"
     ],
     "why": "Это было в прошлом — *collected*: просто +ed.",
     "wrong": [
      {
       "a": [
        "collect",
        "collects"
       ],
       "why": "Это настоящее время. А здесь рассказ о прошлом — нужен Past Simple."
      }
     ],
     "other": "Добавь к collect окончание прошедшего времени.",
     "retry": {
      "q": "Charles Perrault ___ (publish) his fairy tales in 1697.",
      "answers": [
       "published"
      ],
      "why": "in 1697 — прошлое: *published*, просто +ed.",
      "wrong": [
       {
        "a": [
         "publish",
         "publishes"
        ],
        "why": "Это настоящее время. А здесь рассказ о прошлом — нужен Past Simple."
       }
      ],
      "other": "Добавь к publish окончание прошедшего времени."
     }
    },
    {
     "q": "Suddenly the train ___ (stop) in the middle of the forest.",
     "answers": [
      "stopped"
     ],
     "why": "stop — короткий ударный слог: удваиваем p, *stopped*.",
     "wrong": [
      {
       "a": [
        "stoped"
       ],
       "why": "В stop короткий ударный слог «согласная–гласная–согласная» — последнюю букву удваиваем: *stopped*."
      },
      {
       "a": [
        "stop",
        "stops"
       ],
       "why": "Это настоящее время. А здесь рассказ о прошлом — нужен Past Simple."
      }
     ],
     "other": "Это прошлое. Посмотри, как кончается stop.",
     "retry": {
      "q": "Ben ___ (drop) his book in a puddle.",
      "answers": [
       "dropped"
      ],
      "why": "drop — короткий ударный слог: удваиваем p, *dropped*.",
      "wrong": [
       {
        "a": [
         "droped"
        ],
        "why": "В drop короткий ударный слог — последнюю букву удваиваем: *dropped*."
       },
       {
        "a": [
         "drop",
         "drops"
        ],
        "why": "Это настоящее время. А здесь рассказ о прошлом — нужен Past Simple."
       }
      ],
      "other": "Это прошлое. Посмотри, как кончается drop."
     }
    },
    {
     "q": "My little brother ___ (cry) at the end of the story.",
     "answers": [
      "cried"
     ],
     "why": "Перед y согласная r — y меняем на ied: *cried*.",
     "wrong": [
      {
       "a": [
        "cryed"
       ],
       "why": "Перед y стоит согласная r, поэтому y → ied: *cried*."
      },
      {
       "a": [
        "cry",
        "cries"
       ],
       "why": "Это настоящее время. А здесь рассказ о прошлом — нужен Past Simple."
      }
     ],
     "other": "Это прошлое. Перед y согласная или гласная?",
     "retry": {
      "q": "We ___ (hurry) to the cinema.",
      "answers": [
       "hurried"
      ],
      "why": "Перед y согласная r — y меняем на ied: *hurried*.",
      "wrong": [
       {
        "a": [
         "hurryed"
        ],
        "why": "Перед y стоит согласная r, поэтому y → ied: *hurried*."
       },
       {
        "a": [
         "hurry",
         "hurries"
        ],
        "why": "Это настоящее время. А здесь рассказ о прошлом — нужен Past Simple."
       }
      ],
      "other": "Это прошлое. Перед y согласная или гласная?"
     }
    },
    {
     "q": "Last summer we ___ (travel) around Scotland.",
     "answers": [
      "travelled",
      "traveled"
     ],
     "why": "В британском английском l удваивается: *travelled* (в американском пишут traveled — тоже засчитываем).",
     "wrong": [
      {
       "a": [
        "travelld"
       ],
       "why": "Нужно окончание -ed целиком: *travelled*."
      },
      {
       "a": [
        "travel",
        "travels"
       ],
       "why": "Это настоящее время. А здесь рассказ о прошлом — нужен Past Simple."
      }
     ],
     "other": "last summer — прошлое. Глагол кончается на -l.",
     "retry": {
      "q": "Yesterday our teacher ___ (cancel) the test.",
      "answers": [
       "cancelled",
       "canceled"
      ],
      "why": "В британском английском l удваивается: *cancelled* (в американском пишут canceled — тоже засчитываем).",
      "wrong": [
       {
        "a": [
         "cancelld"
        ],
        "why": "Нужно окончание -ed целиком: *cancelled*."
       },
       {
        "a": [
         "cancel",
         "cancels"
        ],
        "why": "Это настоящее время. А здесь рассказ о прошлом — нужен Past Simple."
       }
      ],
      "other": "Это прошлое. Глагол кончается на -l."
     }
    },
    {
     "q": "I ___ (plan) a surprise party for Mum last week.",
     "answers": [
      "planned"
     ],
     "why": "plan — короткий ударный слог: удваиваем n, *planned*.",
     "wrong": [
      {
       "a": [
        "planed"
       ],
       "why": "В plan короткий ударный слог «согласная–гласная–согласная» — удваиваем n: *planned*."
      },
      {
       "a": [
        "plan",
        "plans"
       ],
       "why": "Это настоящее время. А здесь рассказ о прошлом — нужен Past Simple."
      }
     ],
     "other": "last week — прошлое. Посмотри, как кончается plan.",
     "retry": {
      "q": "The cat ___ (jump) onto the table.",
      "answers": [
       "jumped"
      ],
      "why": "jump кончается на две согласные (mp) — просто +ed: *jumped*.",
      "wrong": [
       {
        "a": [
         "jumpped"
        ],
        "why": "Удваиваем, только если в конце «согласная–гласная–согласная». В jump в конце две согласные — просто *jumped*."
       },
       {
        "a": [
         "jump",
         "jumps"
        ],
        "why": "Это настоящее время. А здесь рассказ о прошлом — нужен Past Simple."
       }
      ],
      "other": "Это прошлое. Посмотри, как кончается jump."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Вспомни правила из памятки: когда удваиваем букву и когда y меняется на ied.",
   "items": [
    {
     "q": "У четырёх глаголов в Past Simple последняя буква удваивается. У какого — нет?",
     "cards": [
      {
       "t": "stop",
       "why": "*stopped* — короткий ударный слог, удваиваем."
      },
      {
       "t": "chat",
       "why": "*chatted* — короткий ударный слог, удваиваем."
      },
      {
       "t": "rain",
       "why": "Перед n две гласные (ai) — не удваиваем: *rained*.",
       "ok": true
      },
      {
       "t": "drop",
       "why": "*dropped* — короткий ударный слог, удваиваем."
      },
      {
       "t": "plan",
       "why": "*planned* — короткий ударный слог, удваиваем."
      }
     ],
     "why": "Удваиваем последнюю букву, когда в конце короткий ударный слог «согласная–гласная–согласная». В rain две гласные: rained.",
     "retry": {
      "q": "У четырёх глаголов в Past Simple последняя буква удваивается. У какого — нет?",
      "cards": [
       {
        "t": "shop",
        "why": "*shopped* — короткий ударный слог, удваиваем."
       },
       {
        "t": "rob",
        "why": "*robbed* — короткий ударный слог, удваиваем."
       },
       {
        "t": "clean",
        "why": "Перед n две гласные (ea) — не удваиваем: *cleaned*.",
        "ok": true
       },
       {
        "t": "jog",
        "why": "*jogged* — короткий ударный слог, удваиваем."
       },
       {
        "t": "hug",
        "why": "*hugged* — короткий ударный слог, удваиваем."
       }
      ],
      "why": "Удваиваем последнюю букву, когда в конце короткий ударный слог «согласная–гласная–согласная». В clean две гласные: cleaned."
     }
    },
    {
     "q": "У четырёх глаголов y в Past Simple меняется на ied. У какого — нет?",
     "cards": [
      {
       "t": "try",
       "why": "Перед y согласная r — *tried*."
      },
      {
       "t": "cry",
       "why": "Перед y согласная r — *cried*."
      },
      {
       "t": "study",
       "why": "Перед y согласная d — *studied*."
      },
      {
       "t": "enjoy",
       "why": "Перед y гласная o — y остаётся: *enjoyed*.",
       "ok": true
      },
      {
       "t": "carry",
       "why": "Перед y согласная r — *carried*."
      }
     ],
     "why": "y → ied только после согласной. После гласной просто +ed: enjoyed.",
     "retry": {
      "q": "У четырёх глаголов y в Past Simple меняется на ied. У какого — нет?",
      "cards": [
       {
        "t": "hurry",
        "why": "Перед y согласная r — *hurried*."
       },
       {
        "t": "copy",
        "why": "Перед y согласная p — *copied*."
       },
       {
        "t": "stay",
        "why": "Перед y гласная a — y остаётся: *stayed*.",
        "ok": true
       },
       {
        "t": "worry",
        "why": "Перед y согласная r — *worried*."
       },
       {
        "t": "marry",
        "why": "Перед y согласная r — *married*."
       }
      ],
      "why": "y → ied только после согласной. После гласной просто +ed: stayed."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди глаголы в Past Simple",
   "hint": "Ищи глаголы, которые отвечают на вопрос «что сделал(а)?». Осторожно: не каждое слово на -ed — глагол.",
   "items": [
    {
     "task": "Нажми на все глаголы в Past Simple.",
     "text": "Yesterday Kate stayed in bed with a cold. She needed something to do, so she opened an old book of fairy tales. She loved the story about a red dragon. Then she tried to draw it.",
     "ok": [
      2,
      9,
      15,
      23,
      32
     ],
     "notes": {
      "2": "*stayed* — stay + ed (перед y гласная, y остаётся).",
      "9": "*needed* — need + ed: «ей было нужно».",
      "15": "*opened* — open + ed.",
      "23": "*loved* — love + d.",
      "32": "*tried* — try → tried.",
      "4": "*bed* — «кровать». Буквы ed на конце есть, но это не глагол.",
      "28": "*red* — «красный». Это не глагол, хотя кончается на ed.",
      "12": "*do* стоит после to — это начальная форма, не прошедшая.",
      "0": "*Yesterday* — слово-подсказка прошлого, а не глагол."
     },
     "why": "Глаголы в Past Simple: stayed, needed, opened, loved, tried. Слова bed и red только кончаются на ed — это не глаголы.",
     "retry": {
      "task": "Нажми на все глаголы в Past Simple.",
      "text": "Last week Mr Brown cleaned his garden shed. He opened an old box and noticed a tiny key. Mrs Brown wanted to see it. They tried the key in the old red door!",
      "ok": [
       4,
       9,
       14,
       20,
       25
      ],
      "notes": {
       "4": "*cleaned* — clean + ed.",
       "9": "*opened* — open + ed.",
       "14": "*noticed* — notice + d.",
       "20": "*wanted* — want + ed.",
       "25": "*tried* — try → tried.",
       "7": "*shed* — «сарай». Буквы ed на конце есть, но это не глагол.",
       "31": "*red* — «красный». Это не глагол, хотя кончается на ed.",
       "22": "*see* стоит после to — это начальная форма, не прошедшая.",
       "0": "*Last week* — слово-подсказка прошлого, а не глагол."
      },
      "why": "Глаголы в Past Simple: cleaned, opened, noticed, wanted, tried. Слова shed и red только кончаются на ed — это не глаголы."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Когда это было?",
   "say": "Найди слово-подсказку и выбери нужную форму.",
   "hint": "yesterday, last …, … ago, in + год, the other day — это прошлое. В Past Simple форма одна для всех, без -s.",
   "items": [
    {
     "q": "We ___ the castle museum two days ago.",
     "opts": [
      {
       "t": "visited",
       "ok": true,
       "why": "two days ago — прошлое: *visited*."
      },
      {
       "t": "visit",
       "why": "Это настоящее время. two days ago — прошлое: *visited*."
      },
      {
       "t": "visits",
       "why": "Это настоящее время, да ещё и с -s для he/she. Нужно *visited*."
      }
     ],
     "retry": {
      "q": "My parents ___ to London three years ago.",
      "opts": [
       {
        "t": "moved",
        "ok": true,
        "why": "three years ago — прошлое: *moved* (move + d)."
       },
       {
        "t": "move",
        "why": "Это настоящее время. three years ago — прошлое: *moved*."
       },
       {
        "t": "moves",
        "why": "Это настоящее время с -s. Нужно *moved*."
       }
      ]
     }
    },
    {
     "q": "My grandad ___ in a small village in 1965.",
     "opts": [
      {
       "t": "lived",
       "ok": true,
       "why": "in 1965 — прошлое: *lived* (live + d)."
      },
      {
       "t": "lives",
       "why": "Это настоящее время. in 1965 — прошлое: *lived*."
      },
      {
       "t": "liveed",
       "why": "live кончается на -e — добавляем только d: *lived*."
      }
     ],
     "retry": {
      "q": "We ___ a film about King Arthur last night.",
      "opts": [
       {
        "t": "watched",
        "ok": true,
        "why": "last night — прошлое: *watched*."
       },
       {
        "t": "watch",
        "why": "Это настоящее время. last night — прошлое: *watched*."
       },
       {
        "t": "watchd",
        "why": "Нужно окончание -ed целиком: *watched*."
       }
      ]
     }
    },
    {
     "q": "The other day Tom ___ to scare me with a ghost story.",
     "opts": [
      {
       "t": "tried",
       "ok": true,
       "why": "the other day — «на днях», прошлое. Согласная + y → *tried*."
      },
      {
       "t": "tries",
       "why": "Это настоящее время. the other day — прошлое: *tried*."
      },
      {
       "t": "tryed",
       "why": "Перед y согласная r — y меняем на ied: *tried*."
      }
     ],
     "retry": {
      "q": "The other day I ___ my phone in the bath!",
      "opts": [
       {
        "t": "dropped",
        "ok": true,
        "why": "the other day — прошлое. drop — короткий ударный слог: *dropped*."
       },
       {
        "t": "droped",
        "why": "В drop нужно удвоить p: *dropped*."
       },
       {
        "t": "drop",
        "why": "Это настоящее время. the other day — прошлое: *dropped*."
       }
      ]
     }
    },
    {
     "q": "The first Sherlock Holmes story ___ in 1887.",
     "opts": [
      {
       "t": "appeared",
       "ok": true,
       "why": "in 1887 — прошлое: *appeared*."
      },
      {
       "t": "appears",
       "why": "Это настоящее время. in 1887 — прошлое: *appeared*."
      },
      {
       "t": "appearred",
       "why": "Перед r две гласные (ea) — букву не удваиваем: *appeared*."
      }
     ],
     "retry": {
      "q": "The Adventures of Tom Sawyer first ___ in 1876.",
      "opts": [
       {
        "t": "appeared",
        "ok": true,
        "why": "in 1876 — прошлое: *appeared*."
       },
       {
        "t": "appear",
        "why": "Это настоящее время. in 1876 — прошлое: *appeared*."
       },
       {
        "t": "appearred",
        "why": "Перед r две гласные (ea) — букву не удваиваем: *appeared*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи о прошлом",
   "say": "Перепиши предложение так, будто это было в прошлом. Начни со слов в задании.",
   "hint": "Убери usually / often / every day, поставь слово-подсказку прошлого и глагол с -ed. Помни правила написания.",
   "items": [
    {
     "src": "Every day Tom walks his dog in the park.",
     "task": "Начни с Yesterday …",
     "answers": [
      "Yesterday Tom walked his dog in the park."
     ],
     "why": "yesterday — прошлое: walks → *walked*.",
     "wrong": [
      {
       "a": [
        "Yesterday Tom walks his dog in the park."
       ],
       "why": "walks — настоящее время. После yesterday нужен Past Simple: *walked*."
      },
      {
       "a": [
        "Yesterday Tom walkes his dog in the park.",
        "Yesterday Tom walk his dog in the park."
       ],
       "why": "Нужно прошедшее время: *walked*."
      }
     ],
     "other": "Начни так: Yesterday Tom … — и поставь walk в Past Simple.",
     "retry": {
      "src": "Every morning Ann watches cartoons.",
      "task": "Начни с Yesterday morning …",
      "answers": [
       "Yesterday morning Ann watched cartoons."
      ],
      "why": "yesterday morning — прошлое: watches → *watched*.",
      "wrong": [
       {
        "a": [
         "Yesterday morning Ann watches cartoons."
        ],
        "why": "watches — настоящее время. Нужен Past Simple: *watched*."
       }
      ],
      "other": "Начни так: Yesterday morning Ann … — и поставь watch в Past Simple."
     }
    },
    {
     "src": "My sister usually tidies her room on Sundays.",
     "task": "Начни с Last Sunday …",
     "answers": [
      "Last Sunday my sister tidied her room."
     ],
     "why": "last Sunday — прошлое. Перед y согласная d — *tidied*. Слово usually уходит.",
     "wrong": [
      {
       "a": [
        "Last Sunday my sister tidyed her room."
       ],
       "why": "Перед y согласная d — y меняем на ied: *tidied*."
      },
      {
       "a": [
        "Last Sunday my sister tidies her room.",
        "Last Sunday my sister usually tidied her room."
       ],
       "why": "Нужен Past Simple *tidied*, а usually здесь лишнее: это было один раз — в прошлое воскресенье."
      }
     ],
     "other": "Начни так: Last Sunday my sister … — и поставь tidy в Past Simple.",
     "retry": {
      "src": "Dad usually carries the shopping bags.",
      "task": "Начни с Last Saturday …",
      "answers": [
       "Last Saturday Dad carried the shopping bags."
      ],
      "why": "last Saturday — прошлое. Перед y согласная r — *carried*. Слово usually уходит.",
      "wrong": [
       {
        "a": [
         "Last Saturday Dad carryed the shopping bags."
        ],
        "why": "Перед y согласная r — y меняем на ied: *carried*."
       },
       {
        "a": [
         "Last Saturday Dad carries the shopping bags.",
         "Last Saturday Dad usually carried the shopping bags."
        ],
        "why": "Нужен Past Simple *carried*, а usually здесь лишнее."
       }
      ],
      "other": "Начни так: Last Saturday Dad … — и поставь carry в Past Simple."
     }
    },
    {
     "src": "We often chat online after school.",
     "task": "Начни с Yesterday …",
     "answers": [
      "Yesterday we chatted online after school."
     ],
     "why": "yesterday — прошлое. chat — короткий ударный слог: *chatted*. Слово often уходит.",
     "wrong": [
      {
       "a": [
        "Yesterday we chated online after school."
       ],
       "why": "В chat короткий ударный слог — удваиваем t: *chatted*."
      },
      {
       "a": [
        "Yesterday we chat online after school.",
        "Yesterday we often chatted online after school."
       ],
       "why": "Нужен Past Simple *chatted*, а often здесь лишнее."
      }
     ],
     "other": "Начни так: Yesterday we … — и поставь chat в Past Simple.",
     "retry": {
      "src": "We usually shop at the market.",
      "task": "Начни с Yesterday …",
      "answers": [
       "Yesterday we shopped at the market."
      ],
      "why": "yesterday — прошлое. shop — короткий ударный слог: *shopped*. Слово usually уходит.",
      "wrong": [
       {
        "a": [
         "Yesterday we shoped at the market."
        ],
        "why": "В shop короткий ударный слог — удваиваем p: *shopped*."
       },
       {
        "a": [
         "Yesterday we shop at the market.",
         "Yesterday we usually shopped at the market."
        ],
        "why": "Нужен Past Simple *shopped*, а usually здесь лишнее."
       }
      ],
      "other": "Начни так: Yesterday we … — и поставь shop в Past Simple."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Слова-подсказки прошлого",
   "say": "Соедини английское выражение с переводом.",
   "hint": "ago — «назад» (стоит после срока), last — «прошлый», the other day — «на днях».",
   "items": [
    {
     "pairs": [
      {
       "l": "yesterday evening",
       "r": "вчера вечером",
       "why": "*yesterday* — вчера, evening — вечер."
      },
      {
       "l": "last Monday",
       "r": "в прошлый понедельник",
       "why": "*last* — прошлый."
      },
      {
       "l": "two weeks ago",
       "r": "две недели назад",
       "why": "*ago* — назад, стоит после срока."
      },
      {
       "l": "in 2006",
       "r": "в 2006 году",
       "why": "*in* + год."
      },
      {
       "l": "the other day",
       "r": "на днях",
       "why": "*the other day* — на днях, недавно."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "last night",
        "r": "вчера вечером (ночью)",
        "why": "*last night* — вчера вечером или ночью."
       },
       {
        "l": "three days ago",
        "r": "три дня назад",
        "why": "*ago* — назад, стоит после срока."
       },
       {
        "l": "last summer",
        "r": "прошлым летом",
        "why": "*last* — прошлый."
       },
       {
        "l": "in 1998",
        "r": "в 1998 году",
        "why": "*in* + год."
       },
       {
        "l": "the day before yesterday",
        "r": "позавчера",
        "why": "*the day before yesterday* — дословно «день перед вчерашним», то есть позавчера."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как прошли выходные?",
   "hint": "Это всё было в прошлом — нужен Past Simple. -e → +d; гласная + y → +ed; удваиваем только после короткого ударного слога.",
   "items": [
    {
     "names": [
      "Sam",
      "Lily"
     ],
     "scene": "Понедельник, школа. Сэм и Лили рассказывают друг другу, как прошли выходные.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Lily! What did you do at the weekend?"
      },
      {
       "who": 1,
       "t": "I ___ my cousins in Brighton.",
       "opts": [
        {
         "t": "visited",
         "ok": true,
         "why": "Это было на выходных — прошлое: *visited*. В visit ударный первый слог, t не удваиваем."
        },
        {
         "t": "visitted",
         "why": "В visit ударение на первом слоге (ˈvisit), конец безударный — t не удваиваем: *visited*."
        },
        {
         "t": "visit",
         "why": "Это настоящее время, а выходные уже прошли: *visited*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! Did you go to the beach?"
      },
      {
       "who": 1,
       "t": "Yes, we ___ volleyball on the beach all Saturday.",
       "opts": [
        {
         "t": "played",
         "ok": true,
         "why": "Перед y гласная a — просто +ed: *played*."
        },
        {
         "t": "plaied",
         "why": "y → ied только после согласной. В play перед y гласная a: *played*."
        },
        {
         "t": "play",
         "why": "Это настоящее время. Нужно *played*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And you?"
      },
      {
       "who": 0,
       "t": "I stayed at home. On Sunday I ___ a big chocolate cake!",
       "opts": [
        {
         "t": "baked",
         "ok": true,
         "why": "bake кончается на -e — добавляем только d: *baked*."
        },
        {
         "t": "bakeed",
         "why": "bake уже кончается на -e — добавляем только d: *baked*."
        },
        {
         "t": "bake",
         "why": "Это настоящее время. Нужно *baked*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yum! Was it nice?"
      },
      {
       "who": 0,
       "t": "Not really. I ___ salt instead of sugar!",
       "opts": [
        {
         "t": "added",
         "ok": true,
         "why": "Это было в прошлом: *added*."
        },
        {
         "t": "add",
         "why": "Это настоящее время. Нужно *added*."
        },
        {
         "t": "adds",
         "why": "Это настоящее время с -s. Нужно *added*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh no! I'm glad I ___ in Brighton!",
       "opts": [
        {
         "t": "stayed",
         "ok": true,
         "why": "Перед y гласная a — просто +ed: *stayed*."
        },
        {
         "t": "staied",
         "why": "y → ied только после согласной. В stay перед y гласная a: *stayed*."
        },
        {
         "t": "stay",
         "why": "Это настоящее время, а выходные прошли: *stayed*."
        }
       ]
      }
     ],
     "why": "Все действия уже случились на выходных — везде Past Simple: visited, played, baked, added, stayed.",
     "retry": {
      "names": [
       "Jack",
       "Emma"
      ],
      "scene": "Джек и Эмма вспоминают школьную поездку в замок на прошлой неделе.",
      "lines": [
       {
        "who": 0,
        "t": "Emma, did you like the trip to the castle?"
       },
       {
        "who": 1,
        "t": "Yes! I ___ the old towers.",
        "opts": [
         {
          "t": "loved",
          "ok": true,
          "why": "love кончается на -e — добавляем только d: *loved*."
         },
         {
          "t": "loveed",
          "why": "love уже кончается на -e — добавляем только d: *loved*."
         },
         {
          "t": "love",
          "why": "Это настоящее время, а поездка была на прошлой неделе: *loved*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Me too. The guide ___ us a secret tunnel.",
        "opts": [
         {
          "t": "showed",
          "ok": true,
          "why": "Это было в прошлом: *showed*."
         },
         {
          "t": "shows",
          "why": "Это настоящее время. Нужно *showed*."
         },
         {
          "t": "showwed",
          "why": "w не удваивается: *showed*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And then Max ___ into the old well!",
        "opts": [
         {
          "t": "looked",
          "ok": true,
          "why": "Это было в прошлом: *looked*."
         },
         {
          "t": "lookked",
          "why": "В look две гласные (oo) — k не удваиваем: *looked*."
         },
         {
          "t": "look",
          "why": "Это настоящее время. Нужно *looked*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, and he ___ his cap into it!",
        "opts": [
         {
          "t": "dropped",
          "ok": true,
          "why": "drop — короткий ударный слог, удваиваем p: *dropped*."
         },
         {
          "t": "droped",
          "why": "В drop нужно удвоить p: *dropped*."
         },
         {
          "t": "drops",
          "why": "Это настоящее время. Нужно *dropped*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Poor Max! He ___ to get it back, but he couldn't.",
        "opts": [
         {
          "t": "tried",
          "ok": true,
          "why": "Перед y согласная r — *tried*."
         },
         {
          "t": "tryed",
          "why": "Перед y согласная r — y меняем на ied: *tried*."
         },
         {
          "t": "tries",
          "why": "Это настоящее время. Нужно *tried*."
         }
        ]
       }
      ],
      "why": "Поездка уже была — везде Past Simple: loved, showed, looked, dropped, tried."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь каждый глагол: прошлое ли это и правильно ли написано окончание -ed.",
   "items": [
    {
     "s": "Last week our teacher planed a trip to the castle.",
     "bad": 4,
     "fix": [
      "planned"
     ],
     "why": "plan — короткий ударный слог: удваиваем n.",
     "wrong": [
      {
       "a": [
        "plan",
        "plans"
       ],
       "why": "last week — прошлое, нужно *planned*."
      }
     ],
     "retry": {
      "s": "Yesterday Max stoped at the bookshop.",
      "bad": 2,
      "fix": [
       "stopped"
      ],
      "why": "stop — короткий ударный слог: удваиваем p.",
      "wrong": [
       {
        "a": [
         "stop",
         "stops"
        ],
        "why": "yesterday — прошлое, нужно *stopped*."
       }
      ]
     }
    },
    {
     "s": "My brother studyed for the test the other day.",
     "bad": 2,
     "fix": [
      "studied"
     ],
     "why": "Перед y согласная d — y меняем на ied.",
     "wrong": [
      {
       "a": [
        "study",
        "studies"
       ],
       "why": "the other day — прошлое, нужно *studied*."
      }
     ],
     "retry": {
      "s": "Our cat carryed a mouse into the kitchen.",
      "bad": 2,
      "fix": [
       "carried"
      ],
      "why": "Перед y согласная r — y меняем на ied.",
      "wrong": [
       {
        "a": [
         "carry",
         "carries"
        ],
        "why": "Это прошлое, нужно *carried*."
       }
      ]
     }
    },
    {
     "s": "Two years ago we live in Moscow.",
     "bad": 4,
     "fix": [
      "lived"
     ],
     "why": "two years ago — прошлое: live + d.",
     "wrong": [
      {
       "a": [
        "liveed"
       ],
       "why": "live кончается на -e — добавляем только d: *lived*."
      },
      {
       "a": [
        "lives"
       ],
       "why": "lives — настоящее время. two years ago — прошлое: *lived*."
      }
     ],
     "retry": {
      "s": "Three days ago I finish my project.",
      "bad": 4,
      "fix": [
       "finished"
      ],
      "why": "three days ago — прошлое: finish + ed.",
      "wrong": [
       {
        "a": [
         "finishd"
        ],
        "why": "Нужно окончание -ed целиком: *finished*."
       },
       {
        "a": [
         "finishes"
        ],
        "why": "finishes — настоящее время. three days ago — прошлое: *finished*."
       }
      ]
     }
    },
    {
     "s": "Jane enjoied the story about Robin Hood.",
     "bad": 1,
     "fix": [
      "enjoyed"
     ],
     "why": "Перед y гласная o — y остаётся, просто +ed.",
     "wrong": [
      {
       "a": [
        "enjoy",
        "enjoys"
       ],
       "why": "Это прошлое, нужно *enjoyed*."
      }
     ],
     "retry": {
      "s": "We stayied at a hotel in York.",
      "bad": 1,
      "fix": [
       "stayed"
      ],
      "why": "Перед y гласная a — y остаётся, просто +ed.",
      "wrong": [
       {
        "a": [
         "stay",
         "stays"
        ],
        "why": "Это прошлое, нужно *stayed*."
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
   "hint": "Слово-подсказку прошлого можно поставить в начало или в конец. ago — после срока.",
   "items": [
    {
     "ru": "Мы переехали в этот город три года назад.",
     "words": [
      "we",
      "moved",
      "to",
      "this",
      "town",
      "three",
      "years",
      "ago"
     ],
     "answer": "We moved to this town three years ago.",
     "alt": [
      "Three years ago we moved to this town."
     ],
     "extra": [
      "before"
     ],
     "extraWhy": {
      "before": "«Назад» по-английски — *ago*, и оно стоит после срока: three years ago."
     },
     "why": "Past Simple *moved*, а «назад» — *ago* после срока.",
     "wrong": [
      {
       "a": "we moved to this town ago three years",
       "why": "*ago* стоит после срока: three years ago."
      }
     ],
     "other": "Начни с We moved … и закончи сроком с ago.",
     "retry": {
      "ru": "Они открыли кафе два месяца назад.",
      "words": [
       "they",
       "opened",
       "the",
       "café",
       "two",
       "months",
       "ago"
      ],
      "answer": "They opened the café two months ago.",
      "alt": [
       "Two months ago they opened the café."
      ],
      "extra": [
       "before"
      ],
      "extraWhy": {
       "before": "«Назад» по-английски — *ago*, и оно стоит после срока: two months ago."
      },
      "why": "Past Simple *opened*, а «назад» — *ago* после срока.",
      "wrong": [
       {
        "a": "they opened the café ago two months",
        "why": "*ago* стоит после срока: two months ago."
       }
      ],
      "other": "Начни с They opened … и закончи сроком с ago."
     }
    },
    {
     "ru": "Вчера вечером она дочитала книгу.",
     "words": [
      "she",
      "finished",
      "the",
      "book",
      "yesterday",
      "evening"
     ],
     "answer": "She finished the book yesterday evening.",
     "alt": [
      "Yesterday evening she finished the book."
     ],
     "extra": [
      "finish"
     ],
     "extraWhy": {
      "finish": "yesterday — прошлое, поэтому *finished*, а не finish."
     },
     "why": "yesterday evening — прошлое: *finished*.",
     "other": "Начни с She finished … или с Yesterday evening …",
     "retry": {
      "ru": "Вчера утром я опоздал на автобус.",
      "words": [
       "I",
       "missed",
       "the",
       "bus",
       "yesterday",
       "morning"
      ],
      "answer": "I missed the bus yesterday morning.",
      "alt": [
       "Yesterday morning I missed the bus."
      ],
      "extra": [
       "miss"
      ],
      "extraWhy": {
       "miss": "yesterday — прошлое, поэтому *missed*, а не miss."
      },
      "why": "yesterday morning — прошлое: *missed*.",
      "other": "Начни с I missed … или с Yesterday morning …"
     }
    },
    {
     "ru": "На днях папа починил мой велосипед.",
     "words": [
      "the",
      "other",
      "day",
      "Dad",
      "repaired",
      "my",
      "bike"
     ],
     "answer": "The other day Dad repaired my bike.",
     "alt": [
      "Dad repaired my bike the other day."
     ],
     "extra": [
      "repairred"
     ],
     "extraWhy": {
      "repairred": "Перед r две гласные (ai) — букву не удваиваем: *repaired*."
     },
     "why": "the other day — «на днях», прошлое: *repaired*.",
     "other": "Начни с The other day … или с Dad repaired …",
     "retry": {
      "ru": "На днях Анна позвонила мне.",
      "words": [
       "the",
       "other",
       "day",
       "Anna",
       "phoned",
       "me"
      ],
      "answer": "The other day Anna phoned me.",
      "alt": [
       "Anna phoned me the other day."
      ],
      "extra": [
       "phoneed"
      ],
      "extraWhy": {
       "phoneed": "phone кончается на -e — добавляем только d: *phoned*."
      },
      "why": "the other day — прошлое: *phoned* (phone + d).",
      "other": "Начни с The other day … или с Anna phoned …"
     }
    }
   ]
  }
 ]
};
