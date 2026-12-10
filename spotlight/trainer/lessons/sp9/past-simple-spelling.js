/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-past-simple-spelling",
 "grade": 9,
 "group": "10+",
 "module": "Module 3 · See it to believe it",
 "topic": "Past Simple",
 "title": "Past Simple: как пишется -ed и was / were",
 "memo": {
  "rule": "У правильных глаголов в Past Simple окончание *-ed* — и эта форма *одна для всех*: I, he, they scream{o:ed}. Как пишется окончание, зависит от конца глагола. Единственный глагол с двумя формами — *be*: {b:was} / {o:were}.",
  "tables": [
   {
    "title": "Как пишется -ed",
    "head": [
     "Глагол кончается на…",
     "Что делаем",
     "Пример"
    ],
    "rows": [
     [
      "*-e*",
      "+ {o:d}",
      "smile → smile{o:d}\nулыбнулся"
     ],
     [
      "*согласная + y*",
      "y → {o:ied}",
      "cry → cr{o:ied}\nзаплакал"
     ],
     [
      "*гласная + y*",
      "просто + {o:ed}",
      "stay → stay{o:ed}\nостался"
     ],
     [
      "*ударная гласная + 1 согласная*",
      "согласную {o:удваиваем}",
      "stop → sto{o:pped}\nостановился"
     ],
     [
      "*одна гласная + l*",
      "l {o:удваиваем}",
      "travel → trave{o:lled}\nпутешествовал"
     ],
     [
      "всё остальное",
      "+ {o:ed}",
      "scream → scream{o:ed}\nзакричал"
     ]
    ]
   },
   {
    "title": "Одна форма для всех — кроме be",
    "head": [
     "",
     "be",
     "все другие глаголы"
    ],
    "rows": [
     [
      "I / he / she / it",
      "I {b:was} scared.\nМне было страшно.",
      "She {g:screamed}.\nОна закричала."
     ],
     [
      "you / we / they",
      "We {o:were} scared.\nНам было страшно.",
      "We {g:screamed}.\nМы закричали."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "The dog stoped and barked.",
    "good": "The dog stopped and barked.",
    "why": "stop: ударная гласная + одна согласная — удваиваем: *stopped*."
   },
   {
    "bad": "The baby cryed all night.",
    "good": "The baby cried all night.",
    "why": "Согласная + y: y → *ied*."
   },
   {
    "bad": "You was very brave.",
    "good": "You were very brave.",
    "why": "С *you* — всегда *were*, даже про одного человека."
   }
  ],
  "remember": "Окончание -ed не меняется по лицам: I / she / they {g:walked}. По лицам меняется только *be*: I / he / she / it {b:was}, you / we / they {o:were}.",
  "note": "Не удваиваем: если ударение не на последнем слоге (*visit → visited, open → opened, happen → happened*), если перед согласной две гласные (*scream → screamed*), и на конце -w, -x, -y (*snow → snowed, fix → fixed, play → played*).",
  "examples": [
   {
    "en": "We stayed in an old castle, and at night we heard strange footsteps.",
    "ru": "Мы остановились в старом замке, и ночью услышали странные шаги."
   },
   {
    "en": "My little sister cried and hurried to Mum's room.",
    "ru": "Моя младшая сестра заплакала и поспешила в комнату к маме."
   },
   {
    "en": "Suddenly the car stopped in the middle of the forest.",
    "ru": "Вдруг машина остановилась посреди леса."
   },
   {
    "en": "Grandad travelled to Scotland and visited Loch Ness.",
    "ru": "Дедушка ездил в Шотландию и побывал на озере Лох-Несс."
   },
   {
    "en": "I was scared, but my friends were calm.",
    "ru": "Мне было страшно, а мои друзья были спокойны."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Как пишется -ed?",
   "say": "Как образовать Past Simple от каждого глагола? Разложи по столбикам.",
   "hint": "Смотри на последние буквы: -e, согласная + y, гласная + y, ударная гласная + одна согласная, гласная + l.",
   "items": [
    {
     "cols": [
      "просто + d / + ed",
      "y → ied",
      "удвоить согласную + ed"
     ],
     "why": "-e → +d; согласная + y → ied; гласная + y → просто ed; ударная гласная + одна согласная и гласная + l — удваиваем.",
     "cards": [
      {
       "t": "smile",
       "c": 0,
       "why": "На конце -e — просто +d: *smiled*."
      },
      {
       "t": "stay",
       "c": 0,
       "why": "Перед y гласная (a) — просто +ed: *stayed*."
      },
      {
       "t": "hurry",
       "c": 1,
       "why": "Перед y согласная (r) — y → ied: *hurried*."
      },
      {
       "t": "cry",
       "c": 1,
       "why": "Перед y согласная (r) — y → ied: *cried*."
      },
      {
       "t": "stop",
       "c": 2,
       "why": "Ударная гласная + одна согласная — удваиваем: *stopped*."
      },
      {
       "t": "travel",
       "c": 2,
       "why": "Одна гласная + l — в британском английском l удваиваем: *travelled*."
      },
      {
       "t": "scream",
       "c": 0,
       "why": "Перед m две гласные (ea) — не удваиваем: *screamed*."
      }
     ],
     "retry": {
      "cols": [
       "просто + d / + ed",
       "y → ied",
       "удвоить согласную + ed"
      ],
      "why": "-e → +d; согласная + y → ied; гласная + y → просто ed; ударная гласная + одна согласная и гласная + l — удваиваем.",
      "cards": [
       {
        "t": "dance",
        "c": 0,
        "why": "На конце -e — просто +d: *danced*."
       },
       {
        "t": "enjoy",
        "c": 0,
        "why": "Перед y гласная (o) — просто +ed: *enjoyed*."
       },
       {
        "t": "carry",
        "c": 1,
        "why": "Перед y согласная (r) — y → ied: *carried*."
       },
       {
        "t": "study",
        "c": 1,
        "why": "Перед y согласная (d) — y → ied: *studied*."
       },
       {
        "t": "drop",
        "c": 2,
        "why": "Ударная гласная + одна согласная — удваиваем: *dropped*."
       },
       {
        "t": "plan",
        "c": 2,
        "why": "Ударная гласная + одна согласная — удваиваем: *planned*."
       },
       {
        "t": "open",
        "c": 0,
        "why": "Ударение на первом слоге (*o*pen) — не удваиваем: *opened*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильное написание",
   "hint": "y → ied только после согласной. Удваиваем одну согласную после ударной гласной. +d — только если глагол кончается на -e.",
   "items": [
    {
     "q": "Last night the dog ___ at the moon for hours.",
     "opts": [
      {
       "t": "howled",
       "ok": true,
       "why": "Перед l две буквы ow — удваивать нечего: *howled*."
      },
      {
       "t": "howlled",
       "why": "l удваиваем только после одной гласной (travel → travelled). В howl перед l — ow, поэтому *howled*."
      },
      {
       "t": "howld",
       "why": "+d только у глаголов на -e. У howl просто +ed: *howled*."
      }
     ],
     "retry": {
      "q": "Kate ___ over the wall to look at the old house.",
      "opts": [
       {
        "t": "jumped",
        "ok": true,
        "why": "На конце две согласные (mp) — не удваиваем: *jumped*."
       },
       {
        "t": "jumpped",
        "why": "Удваиваем только одну согласную после ударной гласной. В jump их две (mp): *jumped*."
       },
       {
        "t": "jumpd",
        "why": "+d только у глаголов на -e. У jump просто +ed: *jumped*."
       }
      ]
     }
    },
    {
     "q": "The children ___ when they saw the shadow on the wall.",
     "opts": [
      {
       "t": "cried",
       "ok": true,
       "why": "Перед y согласная (r) — y → ied: *cried*."
      },
      {
       "t": "cryed",
       "why": "Перед y согласная (r), значит y → i: *cried*."
      },
      {
       "t": "cryd",
       "why": "Окончание -d без -e не бывает. Здесь согласная + y — y → ied: *cried*."
      }
     ],
     "retry": {
      "q": "Ben ___ to open the door, but it was locked.",
      "opts": [
       {
        "t": "tried",
        "ok": true,
        "why": "Перед y согласная (r) — y → ied: *tried*."
       },
       {
        "t": "tryed",
        "why": "Перед y согласная (r), значит y → i: *tried*."
       },
       {
        "t": "tryd",
        "why": "Окончание -d без -e не бывает. Здесь согласная + y — y → ied: *tried*."
       }
      ]
     }
    },
    {
     "q": "Last summer we ___ in an old castle in Scotland.",
     "opts": [
      {
       "t": "stayed",
       "ok": true,
       "why": "Перед y гласная (a) — y не меняем, просто +ed: *stayed*."
      },
      {
       "t": "staied",
       "why": "y → i только после согласной (cry → cried). В stay перед y гласная: *stayed*."
      },
      {
       "t": "stayd",
       "why": "+d только у глаголов на -e. У stay — +ed: *stayed*."
      }
     ],
     "retry": {
      "q": "We ___ board games by candlelight because there was no electricity.",
      "opts": [
       {
        "t": "played",
        "ok": true,
        "why": "Перед y гласная (a) — y не меняем, просто +ed: *played*."
       },
       {
        "t": "plaied",
        "why": "y → i только после согласной (cry → cried). В play перед y гласная: *played*."
       },
       {
        "t": "playd",
        "why": "+d только у глаголов на -e. У play — +ed: *played*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в Past Simple",
   "say": "Поставь глагол из скобок в Past Simple.",
   "hint": "Ударная гласная + одна согласная — согласную удваиваем. Согласная + y — y → ied.",
   "items": [
    {
     "q": "We ___ (plan) a trip to Loch Ness last year.",
     "answers": [
      "planned"
     ],
     "why": "plan: ударная гласная + одна согласная — n удваиваем: *planned*.",
     "wrong": [
      {
       "a": [
        "planed"
       ],
       "why": "Одна n — ошибка: после ударной гласной одну согласную удваиваем — *planned*."
      },
      {
       "a": [
        "plan"
       ],
       "why": "Нужен Past Simple (last year): *planned*."
      }
     ],
     "other": "Поставь глагол в Past Simple и проверь, нужно ли удвоить согласную.",
     "retry": {
      "q": "Mum ___ (grab) my hand when we heard the scream.",
      "answers": [
       "grabbed"
      ],
      "why": "grab: ударная гласная + одна согласная — b удваиваем: *grabbed*.",
      "wrong": [
       {
        "a": [
         "grabed"
        ],
        "why": "Одна b — ошибка: после ударной гласной одну согласную удваиваем — *grabbed*."
       },
       {
        "a": [
         "grab"
        ],
        "why": "Нужен Past Simple: *grabbed*."
       }
      ],
      "other": "Поставь глагол в Past Simple и проверь, нужно ли удвоить согласную."
     }
    },
    {
     "q": "Suddenly Mia ___ (stop) and listened.",
     "answers": [
      "stopped"
     ],
     "why": "stop: ударная гласная + одна согласная — p удваиваем: *stopped*.",
     "wrong": [
      {
       "a": [
        "stoped"
       ],
       "why": "Одна p — ошибка: после ударной гласной одну согласную удваиваем — *stopped*."
      },
      {
       "a": [
        "stops"
       ],
       "why": "Рассказ о прошлом (listened) — нужен Past Simple: *stopped*."
      }
     ],
     "other": "Поставь глагол в Past Simple и проверь, нужно ли удвоить согласную.",
     "retry": {
      "q": "Tom ___ (drop) his torch and ran out of the cave.",
      "answers": [
       "dropped"
      ],
      "why": "drop: ударная гласная + одна согласная — p удваиваем: *dropped*.",
      "wrong": [
       {
        "a": [
         "droped"
        ],
        "why": "Одна p — ошибка: после ударной гласной одну согласную удваиваем — *dropped*."
       },
       {
        "a": [
         "drops"
        ],
        "why": "Рассказ о прошлом (ran) — нужен Past Simple: *dropped*."
       }
      ],
      "other": "Поставь глагол в Past Simple и проверь, нужно ли удвоить согласную."
     }
    },
    {
     "q": "The boy ___ (hurry) home before it got dark.",
     "answers": [
      "hurried"
     ],
     "why": "hurry: перед y согласная (r) — y → ied: *hurried*.",
     "wrong": [
      {
       "a": [
        "hurryed"
       ],
       "why": "Перед y согласная, значит y → i: *hurried*."
      },
      {
       "a": [
        "hurred"
       ],
       "why": "y не выбрасываем, а меняем на i: *hurried*."
      }
     ],
     "other": "Глагол на -y: посмотри, какая буква перед y.",
     "retry": {
      "q": "My sister ___ (study) the strange photo for an hour.",
      "answers": [
       "studied"
      ],
      "why": "study: перед y согласная (d) — y → ied: *studied*.",
      "wrong": [
       {
        "a": [
         "studyed"
        ],
        "why": "Перед y согласная, значит y → i: *studied*."
       },
       {
        "a": [
         "studed"
        ],
        "why": "y не выбрасываем, а меняем на i: *studied*."
       }
      ],
      "other": "Глагол на -y: посмотри, какая буква перед y."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где ты был вчера?",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "I / he / she / it — *was*, you / we / they — *were*. У других глаголов форма одна для всех.",
   "items": [
    {
     "names": [
      "Kate",
      "Leo"
     ],
     "scene": "Кейт не может дозвониться до Лео весь вечер. Утром она спрашивает, где он был.",
     "lines": [
      {
       "who": 0,
       "t": "Leo, where ___ you last night? I phoned you three times!",
       "opts": [
        {
         "t": "were",
         "ok": true,
         "why": "С *you* — всегда *were*: Where were you?"
        },
        {
         "t": "was",
         "why": "*was* — с I / he / she / it. С *you* нужно *were*, даже про одного человека."
        }
       ]
      },
      {
       "who": 1,
       "t": "I ___ at my grandma's house in the country. There's no signal there.",
       "opts": [
        {
         "t": "was",
         "ok": true,
         "why": "С *I* — *was*."
        },
        {
         "t": "were",
         "why": "*were* — с you / we / they. С *I* — *was*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Was it fun?"
      },
      {
       "who": 1,
       "t": "Fun? It was scary! At midnight we heard footsteps, so we ___ downstairs with a torch.",
       "opts": [
        {
         "t": "hurried",
         "ok": true,
         "why": "Перед y согласная (r) — y → ied: *hurried*."
        },
        {
         "t": "hurryed",
         "why": "Перед y согласная (r), значит y → i: *hurried*."
        },
        {
         "t": "hurries",
         "why": "Это рассказ о прошлом — нужен Past Simple: *hurried*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And? ___ it a ghost?",
       "opts": [
        {
         "t": "Was",
         "ok": true,
         "why": "*it* — значит *was*: Was it…?"
        },
        {
         "t": "Were",
         "why": "*were* — с you / we / they. С *it* — *was*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, it was only Grandma's old cat!"
      }
     ],
     "why": "Одна форма Past Simple для всех лиц — кроме be: I / he / she / it *was*, you / we / they *were*. hurry → hurried.",
     "retry": {
      "names": [
       "Mia",
       "Tom"
      ],
      "scene": "Том вернулся из летнего лагеря. Мия расспрашивает его о походе.",
      "lines": [
       {
        "who": 0,
        "t": "Tom! How ___ your camping trip?",
        "opts": [
         {
          "t": "was",
          "ok": true,
          "why": "*your camping trip* — это «оно» (it), значит *was*."
         },
         {
          "t": "were",
          "why": "*were* — с you / we / they. Поездка — одна, это it: *was*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Great! But on the last night my friends and I ___ really scared.",
        "opts": [
         {
          "t": "were",
          "ok": true,
          "why": "*my friends and I* — это «мы» (we), значит *were*."
         },
         {
          "t": "was",
          "why": "*my friends and I* — несколько человек, «мы»: нужно *were*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Why? What happened?"
       },
       {
        "who": 1,
        "t": "Something big ___ outside our tent for hours.",
        "opts": [
         {
          "t": "howled",
          "ok": true,
          "why": "В howl перед l две буквы (ow) — не удваиваем: *howled*."
         },
         {
          "t": "howlled",
          "why": "l удваиваем только после одной гласной (travel → travelled). В howl перед l — ow: *howled*."
         },
         {
          "t": "howls",
          "why": "Это рассказ о прошлом — нужен Past Simple: *howled*."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ you brave enough to look?",
        "opts": [
         {
          "t": "Were",
          "ok": true,
          "why": "С *you* — всегда *were*: Were you…?"
         },
         {
          "t": "Was",
          "why": "С *you* нужно *were*, даже про одного человека."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! It was just a dog from the farm."
       }
      ],
      "why": "Одна форма Past Simple для всех лиц — кроме be: I / he / she / it *was*, you / we / they *were*. howl → howled."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Ночь на ферме",
   "hint": "y → i только тогда, когда перед y стоит согласная.",
   "items": [
    {
     "task": "Нажми на все глаголы, в которых y превратилась в i.",
     "text": "Last summer we stayed at an old farm. One night my little sister cried in her sleep. Dad hurried to her room and carried her downstairs. We played cards, and she tried to forget her nightmare.",
     "ok": [
      13,
      18,
      23,
      31
     ],
     "notes": {
      "3": "*stayed* — перед y гласная (a), y остаётся: stay → stayed.",
      "27": "*played* — перед y гласная (a), y остаётся: play → played."
     },
     "why": "y → ied, если перед y согласная: cry → *cried*, hurry → *hurried*, carry → *carried*, try → *tried*. А stay, play — гласная + y: просто +ed.",
     "retry": {
      "task": "Нажми на все глаголы, в которых y превратилась в i.",
      "text": "On Saturday Ben and his dad stayed in a tent by the lake. At night Ben worried about strange noises and cried out. His dad hurried outside with a torch. It was only a fox, so they enjoyed the rest of the night.",
      "ok": [
       16,
       21,
       25
      ],
      "notes": {
       "6": "*stayed* — перед y гласная (a), y остаётся: stay → stayed.",
       "37": "*enjoyed* — перед y гласная (o), y остаётся: enjoy → enjoyed."
      },
      "why": "y → ied, если перед y согласная: worry → *worried*, cry → *cried*, hurry → *hurried*. А stay, enjoy — гласная + y: просто +ed."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Проверь окончание -ed (y → ied? удвоение?) и форму be: was или were.",
   "items": [
    {
     "s": "Last Saturday my friends was at a Halloween party.",
     "bad": 4,
     "fix": [
      "were"
     ],
     "why": "*my friends* — «они» (they), значит *were*.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "Это прошлое (Last Saturday) — нужно *were*."
      }
     ],
     "pick": {
      "3": "*friends* на месте. Ошибка в форме be после него."
     },
     "retry": {
      "s": "You was really brave in the haunted house yesterday!",
      "bad": 1,
      "fix": [
       "were"
      ],
      "why": "С *you* — всегда *were*, даже про одного человека.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "Это прошлое (yesterday) — нужно *were*."
       }
      ],
      "pick": {
       "3": "*brave* на месте. Ошибка в форме be."
      }
     }
    },
    {
     "s": "Ben stoped and looked at the strange light in the sky.",
     "bad": 1,
     "fix": [
      "stopped"
     ],
     "why": "stop: ударная гласная + одна согласная — p удваиваем: *stopped*.",
     "wrong": [
      {
       "a": [
        "stop"
       ],
       "why": "Рассказ о прошлом (looked) — нужен Past Simple: *stopped*."
      }
     ],
     "pick": {
      "3": "*looked* написан верно: перед k две гласные — ничего не удваиваем."
     },
     "retry": {
      "s": "The man droped his phone and ran away.",
      "bad": 2,
      "fix": [
       "dropped"
      ],
      "why": "drop: ударная гласная + одна согласная — p удваиваем: *dropped*.",
      "wrong": [
       {
        "a": [
         "drop"
        ],
        "why": "Рассказ о прошлом (ran) — нужен Past Simple: *dropped*."
       }
      ],
      "pick": {
       "6": "*ran* — верная форма неправильного глагола run. Ошибка в другом глаголе."
      }
     }
    },
    {
     "s": "The baby cryed all night because of the storm.",
     "bad": 2,
     "fix": [
      "cried"
     ],
     "why": "cry: перед y согласная (r) — y → ied: *cried*.",
     "wrong": [
      {
       "a": [
        "cry"
       ],
       "why": "Это прошлое — нужен Past Simple: *cried*."
      }
     ],
     "retry": {
      "s": "Lucy carryed the candles up to the attic.",
      "bad": 1,
      "fix": [
       "carried"
      ],
      "why": "carry: перед y согласная (r) — y → ied: *carried*.",
      "wrong": [
       {
        "a": [
         "carry"
        ],
        "why": "Это прошлое — нужен Past Simple: *carried*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Не удваиваем, если ударение не на последнем слоге. was — с I / he / she / it, were — с you / we / they.",
   "items": [
    {
     "q": "В каком глаголе согласная перед -ed НЕ удваивается?",
     "cards": [
      {
       "t": "visit",
       "ok": true,
       "why": "Ударение на первом слоге (*vi*sit) — не удваиваем: *visited*."
      },
      {
       "t": "stop",
       "why": "Ударная гласная + одна согласная — удваиваем: stopped."
      },
      {
       "t": "plan",
       "why": "Ударная гласная + одна согласная — удваиваем: planned."
      },
      {
       "t": "travel",
       "why": "Гласная + l — удваиваем: travelled."
      },
      {
       "t": "drop",
       "why": "Ударная гласная + одна согласная — удваиваем: dropped."
      }
     ],
     "retry": {
      "q": "В каком глаголе согласная перед -ed НЕ удваивается?",
      "cards": [
       {
        "t": "happen",
        "ok": true,
        "why": "Ударение на первом слоге (*hap*pen) — не удваиваем: *happened*."
       },
       {
        "t": "grab",
        "why": "Ударная гласная + одна согласная — удваиваем: grabbed."
       },
       {
        "t": "chat",
        "why": "Ударная гласная + одна согласная — удваиваем: chatted."
       },
       {
        "t": "travel",
        "why": "Гласная + l — удваиваем: travelled."
       },
       {
        "t": "shop",
        "why": "Ударная гласная + одна согласная — удваиваем: shopped."
       }
      ]
     }
    },
    {
     "q": "Какое сочетание неправильное?",
     "cards": [
      {
       "t": "you was",
       "ok": true,
       "why": "С *you* — всегда *were*: you were."
      },
      {
       "t": "I was",
       "why": "С I — was. Верно."
      },
      {
       "t": "she was",
       "why": "С she — was. Верно."
      },
      {
       "t": "they were",
       "why": "С they — were. Верно."
      },
      {
       "t": "we were",
       "why": "С we — were. Верно."
      }
     ],
     "retry": {
      "q": "Какое сочетание неправильное?",
      "cards": [
       {
        "t": "he were",
        "ok": true,
        "why": "С *he* — *was*: he was."
       },
       {
        "t": "it was",
        "why": "С it — was. Верно."
       },
       {
        "t": "you were",
        "why": "С you — were. Верно."
       },
       {
        "t": "my friends were",
        "why": "my friends = they — were. Верно."
       },
       {
        "t": "I was",
        "why": "С I — was. Верно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи в прошлом",
   "hint": "Меняется только глагол. Помни про y → ied и про was / were.",
   "items": [
    {
     "src": "Every night my little brother tries to scare me.",
     "task": "Перепиши в Past Simple, начни с Last night.",
     "answers": [
      "Last night my little brother tried to scare me."
     ],
     "why": "Past Simple от try: перед y согласная — y → ied: *tried*. После to глагол не меняется: to scare.",
     "wrong": [
      {
       "a": [
        "Last night my little brother tryed to scare me."
       ],
       "why": "Перед y согласная (r), значит y → i: *tried*."
      },
      {
       "a": [
        "Last night my little brother tries to scare me."
       ],
       "why": "Нужен Past Simple: *tried*."
      },
      {
       "a": [
        "Last night my little brother tried to scared me."
       ],
       "why": "После *to* — начальная форма: to *scare*."
      }
     ],
     "other": "Начни так: Last night my little brother … — меняется только глагол tries.",
     "retry": {
      "src": "Every night our dog carries my slippers into the garden.",
      "task": "Перепиши в Past Simple, начни с Last night.",
      "answers": [
       "Last night our dog carried my slippers into the garden."
      ],
      "why": "Past Simple от carry: перед y согласная — y → ied: *carried*.",
      "wrong": [
       {
        "a": [
         "Last night our dog carryed my slippers into the garden."
        ],
        "why": "Перед y согласная (r), значит y → i: *carried*."
       },
       {
        "a": [
         "Last night our dog carries my slippers into the garden."
        ],
        "why": "Нужен Past Simple: *carried*."
       }
      ],
      "other": "Начни так: Last night our dog … — меняется только глагол carries."
     }
    },
    {
     "src": "The streets are dark and empty.",
     "task": "Перепиши в Past Simple, начни с Yesterday evening.",
     "answers": [
      "Yesterday evening the streets were dark and empty."
     ],
     "why": "*the streets* — «они», значит *were*.",
     "wrong": [
      {
       "a": [
        "Yesterday evening the streets was dark and empty."
       ],
       "why": "*the streets* — много, «они»: *were*."
      },
      {
       "a": [
        "Yesterday evening the streets are dark and empty."
       ],
       "why": "Нужно прошедшее время: *were*."
      }
     ],
     "other": "Начни так: Yesterday evening the streets …",
     "retry": {
      "src": "The old castle is very quiet.",
      "task": "Перепиши в Past Simple, начни с Yesterday evening.",
      "answers": [
       "Yesterday evening the old castle was very quiet."
      ],
      "why": "*the old castle* — «оно» (it), значит *was*.",
      "wrong": [
       {
        "a": [
         "Yesterday evening the old castle were very quiet."
        ],
        "why": "Замок — один, it: *was*."
       },
       {
        "a": [
         "Yesterday evening the old castle is very quiet."
        ],
        "why": "Нужно прошедшее время: *was*."
       }
      ],
      "other": "Начни так: Yesterday evening the old castle …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Проверь окончание -ed и форму be в каждом предложении.",
   "items": [
    {
     "q": "Правильно ли написано предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "The wind howled all night.",
       "ok": true,
       "why": "Всё верно: howl → howled (перед l — ow, не удваиваем).",
       "brief": "howl → howled."
      },
      {
       "s": "Mia smiled and waveed at us.",
       "ok": false,
       "why": "wave кончается на -e — добавляем только -d: *waved*.",
       "brief": "wave → waved: на -e — только +d."
      },
      {
       "s": "We were scared, but Dad was calm.",
       "ok": true,
       "why": "Всё верно: we — were, Dad (he) — was.",
       "brief": "we were, he was."
      },
      {
       "s": "They planed a trip to Scotland.",
       "ok": false,
       "why": "plan: ударная гласная + одна согласная — удваиваем: *planned*.",
       "brief": "plan → planned."
      },
      {
       "s": "I tried to sleep, but the dog barked all night.",
       "ok": true,
       "why": "Всё верно: try → tried (согласная + y), bark → barked.",
       "brief": "try → tried."
      }
     ],
     "why": "-e → +d; согласная + y → ied; ударная гласная + одна согласная — удваиваем. was — I / he / she / it, were — you / we / they.",
     "retry": {
      "q": "Правильно ли написано предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "The children screamed and ran away.",
        "ok": true,
        "why": "Всё верно: scream → screamed (перед m две гласные — не удваиваем).",
        "brief": "scream → screamed."
       },
       {
        "s": "She stoped at the door of the old house.",
        "ok": false,
        "why": "stop: ударная гласная + одна согласная — удваиваем: *stopped*.",
        "brief": "stop → stopped."
       },
       {
        "s": "You was the bravest of us all.",
        "ok": false,
        "why": "С *you* — всегда *were*: You were the bravest.",
        "brief": "you were."
       },
       {
        "s": "Grandad travelled to Egypt in 1990.",
        "ok": true,
        "why": "Всё верно: гласная + l — удваиваем: travelled.",
        "brief": "travel → travelled."
       },
       {
        "s": "We carried the candles upstairs.",
        "ok": true,
        "why": "Всё верно: carry → carried (согласная + y).",
        "brief": "carry → carried."
       }
      ],
      "why": "-e → +d; согласная + y → ied; ударная гласная + одна согласная — удваиваем. was — I / he / she / it, were — you / we / they."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно или два слова лишние — в них ошибка.",
   "hint": "Проверь, как пишется -ed, и выбери was или were.",
   "items": [
    {
     "ru": "Нам было так страшно, что мы поспешили домой.",
     "words": [
      "we",
      "were",
      "so",
      "scared",
      "that",
      "we",
      "hurried",
      "home"
     ],
     "answer": "We were so scared that we hurried home.",
     "extra": [
      "was",
      "hurryed"
     ],
     "why": "*we* — *were*; hurry → *hurried* (согласная + y → ied).",
     "extraWhy": {
      "was": "С *we* — *were*, а не was.",
      "hurryed": "Перед y согласная — y → i: *hurried*."
     },
     "wrong": [
      {
       "a": "We were so scared that hurried we home.",
       "why": "Порядок: сначала кто (we), потом действие (hurried)."
      }
     ],
     "other": "Начни с We were so scared, потом that we + глагол.",
     "retry": {
      "ru": "Дети были в восторге, и они остались до полуночи.",
      "words": [
       "the",
       "children",
       "were",
       "excited",
       "and",
       "they",
       "stayed",
       "until",
       "midnight"
      ],
      "answer": "The children were excited and they stayed until midnight.",
      "extra": [
       "was",
       "staied"
      ],
      "why": "*the children* — «они»: *were*; stay → *stayed* (гласная + y — просто +ed).",
      "extraWhy": {
       "was": "*the children* — много, «они»: *were*.",
       "staied": "Перед y гласная (a) — y не меняем: *stayed*."
      },
      "other": "Начни с The children were excited, потом and they + глагол."
     }
    },
    {
     "ru": "Мальчик остановился и посмотрел на тень.",
     "words": [
      "the",
      "boy",
      "stopped",
      "and",
      "looked",
      "at",
      "the",
      "shadow"
     ],
     "answer": "The boy stopped and looked at the shadow.",
     "extra": [
      "stoped"
     ],
     "why": "stop → *stopped*: ударная гласная + одна согласная — удваиваем.",
     "extraWhy": {
      "stoped": "Одна p — ошибка: *stopped*."
     },
     "wrong": [
      {
       "a": "The boy looked and stopped at the shadow.",
       "why": "Сначала остановился, потом посмотрел: stopped and looked at the shadow."
      }
     ],
     "other": "Начни с The boy, потом два действия по порядку.",
     "retry": {
      "ru": "Девочка уронила фонарик и закричала.",
      "words": [
       "the",
       "girl",
       "dropped",
       "the",
       "torch",
       "and",
       "screamed"
      ],
      "answer": "The girl dropped the torch and screamed.",
      "extra": [
       "droped"
      ],
      "why": "drop → *dropped*: ударная гласная + одна согласная — удваиваем.",
      "extraWhy": {
       "droped": "Одна p — ошибка: *dropped*."
      },
      "other": "Начни с The girl, потом два действия по порядку."
     }
    }
   ]
  }
 ]
};
