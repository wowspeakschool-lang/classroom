/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "module": "Module 3 · Responsibility",
 "topic": "Infinitive / -ing form (difference in meaning)",
 "title": "to или -ing: hate, be sorry, be afraid",
 "memo": {
  "rule": "После {p:hate, be sorry, be afraid} бывает {b:to + глагол} или {o:-ing} — смысл разный. Перед -ing у *sorry* и *afraid* стоит предлог: sorry {p:for}, afraid {p:of}.",
  "table": {
   "head": [
    "",
    "{b:+ to} + глагол",
    "{o:+ -ing}"
   ],
   "rows": [
    [
     "{p:hate}",
     "*не хочется* (сейчас придётся) сказать или сделать\nI hate {b:to say} this, but…\nНе хочется это говорить, но…",
     "*неловко* за то, что делаю\nI hate {o:making} you wait.\nМне неловко, что ты из-за меня ждёшь."
    ],
    [
     "{p:be sorry}",
     "*жаль* (сейчас)\nI'm sorry {b:to hear} that.\nМне жаль это слышать.",
     "*извини* за то, что сделал\nSorry {p:for} {o:being} late.\nИзвини, что опоздал."
    ],
    [
     "{p:be afraid}",
     "*боюсь* и поэтому *не решаюсь*\nShe's afraid {b:to walk} home alone.\nОна не решается идти домой одна.",
     "*боюсь, что случится*\nShe's afraid {p:of} {o:getting} lost.\nОна боится заблудиться."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Sorry for shout at you.",
    "good": "Sorry for shouting at you.",
    "why": "После *for* и *of* — глагол с *-ing*."
   },
   {
    "bad": "I'm sorry to break your vase yesterday.",
    "good": "I'm sorry for breaking your vase yesterday.",
    "why": "Извиняюсь за то, что *уже сделал*, — *sorry for -ing*."
   },
   {
    "bad": "He's afraid to fall off the horse.",
    "good": "He's afraid of falling off the horse.",
    "why": "Боится, что это *случится* (само), — *afraid of -ing*."
   }
  ],
  "remember": "{b:to} — то, что я *сейчас* говорю или *не решаюсь* сделать. {p:for} / {p:of} + {o:-ing} — *за что* извиняюсь и *чего* боюсь.",
  "note": "*I hate to say / tell / interrupt / bother you, but…* — вежливое начало неприятной фразы или просьбы.",
  "examples": [
   {
    "en": "I hate to tell you this, but your bike has been stolen.",
    "ru": "Не хочется тебе это говорить, но твой велосипед украли."
   },
   {
    "en": "We were so sorry to hear about the burglary.",
    "ru": "Нам было очень жаль узнать о краже."
   },
   {
    "en": "Sorry for taking your phone without asking.",
    "ru": "Извини, что взял твой телефон без спроса."
   },
   {
    "en": "The witness was afraid to speak to the police.",
    "ru": "Свидетель боялся (не решался) говорить с полицией."
   },
   {
    "en": "Grandma is afraid of slipping on the ice.",
    "ru": "Бабушка боится поскользнуться на льду."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что это значит?",
   "hint": "*to* — сейчас говорю или не решаюсь сделать. *for -ing* — извиняюсь за сделанное. *of -ing* — боюсь, что случится.",
   "items": [
    {
     "pairs": [
      {
       "l": "I hate to say this, but…",
       "r": "Не хочется это говорить, но…",
       "why": "*hate to* — не хочется (но сейчас скажу)."
      },
      {
       "l": "I hate making you wait.",
       "r": "Мне неловко, что ты меня ждёшь.",
       "why": "*hate -ing* — неловко за то, что делаю."
      },
      {
       "l": "I'm sorry to hear that.",
       "r": "Мне жаль это слышать.",
       "why": "*sorry to* — жаль сейчас."
      },
      {
       "l": "I'm sorry for shouting.",
       "r": "Извини, что накричал.",
       "why": "*sorry for -ing* — извиняюсь за сделанное."
      },
      {
       "l": "I'm afraid to ask.",
       "r": "Боюсь спросить (и не спрашиваю).",
       "why": "*afraid to* — боюсь и не решаюсь."
      },
      {
       "l": "I'm afraid of getting lost.",
       "r": "Боюсь заблудиться.",
       "why": "*afraid of -ing* — боюсь, что случится."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I hate to interrupt, but…",
        "r": "Не хочу перебивать, но…",
        "why": "*hate to* — не хочется (но сейчас перебью)."
       },
       {
        "l": "I hate asking you for money.",
        "r": "Мне неловко просить у тебя денег.",
        "why": "*hate -ing* — неловко за то, что делаю."
       },
       {
        "l": "We're sorry to hear about the burglary.",
        "r": "Нам жаль, что вас ограбили.",
        "why": "*sorry to hear* — жаль сейчас."
       },
       {
        "l": "Sorry for losing your book.",
        "r": "Извини, что потерял твою книгу.",
        "why": "*sorry for -ing* — извиняюсь за сделанное."
       },
       {
        "l": "He's afraid to jump into the water.",
        "r": "Он не решается прыгнуть в воду.",
        "why": "*afraid to* — боится и не решается."
       },
       {
        "l": "He's afraid of being bitten by the dog.",
        "r": "Он боится, что его укусит собака.",
        "why": "*afraid of -ing* — боится, что случится."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "sorry и afraid: выбери форму",
   "hint": "Извиняюсь за сделанное — *sorry for -ing*; жаль сейчас — *sorry to*. Не решаюсь — *afraid to*; боюсь, что случится, — *afraid of -ing*.",
   "items": [
    {
     "q": "Sorry ___ so rude to you yesterday. I was in a bad mood.",
     "opts": [
      {
       "t": "for being",
       "ok": true,
       "why": "Извиняется за то, что *было вчера*: *sorry for -ing*."
      },
      {
       "t": "to be",
       "why": "*sorry to be* — «жаль быть» сейчас. А извиняются за вчерашнее: *sorry for being*."
      },
      {
       "t": "for be",
       "why": "После *for* глагол ставят с -ing: *for being*."
      }
     ],
     "retry": {
      "q": "I'm really sorry ___ your bike without asking last week.",
      "opts": [
       {
        "t": "for taking",
        "ok": true,
        "why": "Извиняется за то, что *уже сделал*: *sorry for -ing*."
       },
       {
        "t": "to take",
        "why": "*sorry to take* — «жаль брать» сейчас. А извиняются за прошлую неделю: *sorry for taking*."
       },
       {
        "t": "for take",
        "why": "После *for* глагол ставят с -ing: *for taking*."
       }
      ]
     }
    },
    {
     "q": "I was sorry ___ that your house had been burgled.",
     "opts": [
      {
       "t": "to hear",
       "ok": true,
       "why": "«Мне было жаль это узнать» — *sorry to hear*."
      },
      {
       "t": "for hearing",
       "why": "*sorry for hearing* — «извини, что услышал», как будто это проступок. «Жаль слышать» — *sorry to hear*."
      },
      {
       "t": "hearing",
       "why": "После sorry — *to* + глагол или *for* + -ing. «Жаль слышать» — *to hear*."
      }
     ],
     "retry": {
      "q": "We're so sorry ___ that your grandad is in hospital.",
      "opts": [
       {
        "t": "to hear",
        "ok": true,
        "why": "«Нам жаль это слышать» — *sorry to hear*."
       },
       {
        "t": "for hearing",
        "why": "*sorry for hearing* — «извините, что услышали», как будто это проступок. «Жаль слышать» — *sorry to hear*."
       },
       {
        "t": "of hearing",
        "why": "После sorry предлог *of* не ставят. «Жаль слышать» — *sorry to hear*."
       }
      ]
     }
    },
    {
     "q": "Tim is afraid ___ his parents about the broken window, so he says nothing.",
     "opts": [
      {
       "t": "to tell",
       "ok": true,
       "why": "Тим боится и потому *не решается* сказать: *afraid to* + глагол."
      },
      {
       "t": "telling",
       "why": "После afraid — *to* + глагол или *of* + -ing, без предлога -ing нельзя. Не решается сказать — *afraid to tell*."
      },
      {
       "t": "for telling",
       "why": "После afraid предлог *for* не ставят. Не решается сказать — *afraid to tell*."
      }
     ],
     "retry": {
      "q": "The witness was afraid ___ to the police, so she stayed at home.",
      "opts": [
       {
        "t": "to go",
        "ok": true,
        "why": "Свидетельница боялась и потому *не решилась* пойти: *afraid to* + глагол."
       },
       {
        "t": "going",
        "why": "После afraid — *to* + глагол или *of* + -ing, без предлога -ing нельзя. Не решилась пойти — *afraid to go*."
       },
       {
        "t": "for going",
        "why": "После afraid предлог *for* не ставят. Не решилась пойти — *afraid to go*."
       }
      ]
     }
    },
    {
     "q": "Grandma doesn't go out when it's icy. She's afraid ___.",
     "opts": [
      {
       "t": "of falling",
       "ok": true,
       "why": "Бабушка боится, что *упадёт* — это может случиться само: *afraid of -ing*."
      },
      {
       "t": "to fall",
       "why": "*afraid to* — «не решаюсь сделать». Но падать никто не решает — это случается само: *afraid of falling*."
      },
      {
       "t": "for falling",
       "why": "После afraid нужен предлог *of*, а не for: *afraid of falling*."
      }
     ],
     "retry": {
      "q": "Don't leave your bag on the bus seat. Aren't you afraid ___ it?",
      "opts": [
       {
        "t": "of losing",
        "ok": true,
        "why": "Боишься, что *потеряешь* — это может случиться само: *afraid of -ing*."
       },
       {
        "t": "to lose",
        "why": "*afraid to* — «не решаюсь сделать». Но терять никто не решает — это случается само: *afraid of losing*."
       },
       {
        "t": "for losing",
        "why": "После afraid нужен предлог *of*, а не for: *afraid of losing*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Впиши глагол из скобок в нужной форме.",
   "hint": "*I hate to …, but* — вежливое начало просьбы. После *for* и *of* — глагол с -ing.",
   "items": [
    {
     "q": "I hate ___ (bother) you, but could you help me with this heavy box?",
     "answers": [
      "to bother"
     ],
     "why": "Вежливое начало просьбы «не хочу беспокоить, но…» — *I hate to bother you, but*.",
     "wrong": [
      {
       "a": [
        "bothering"
       ],
       "why": "*hate bothering* — «неловко, что я (всё время) беспокою». Перед просьбой говорят *I hate to bother you, but…*"
      },
      {
       "a": [
        "bother"
       ],
       "why": "После hate нужно *to* + глагол или *-ing*. Перед просьбой — *to bother*."
      }
     ],
     "other": "Перед просьбой: I hate to …, but",
     "retry": {
      "q": "I hate ___ (interrupt), but your phone is ringing.",
      "answers": [
       "to interrupt"
      ],
      "why": "Вежливое начало «не хочу перебивать, но…» — *I hate to interrupt, but*.",
      "wrong": [
       {
        "a": [
         "interrupting"
        ],
        "why": "*hate interrupting* — «неловко, что я перебиваю». Перед неприятной фразой говорят *I hate to interrupt, but…*"
       },
       {
        "a": [
         "interrupt"
        ],
        "why": "После hate нужно *to* + глагол или *-ing*. Здесь — *to interrupt*."
       }
      ],
      "other": "Перед неприятной фразой: I hate to …, but"
     }
    },
    {
     "q": "My little brother never swims in the sea. He's afraid of ___ (be) stung by a jellyfish.",
     "answers": [
      "being"
     ],
     "why": "После *of* — глагол с -ing: afraid of *being* stung.",
     "wrong": [
      {
       "a": [
        "be"
       ],
       "why": "После предлога *of* глагол ставят с -ing: *being*."
      },
      {
       "a": [
        "to be"
       ],
       "why": "После *of* частица to не ставится: afraid of *being*."
      }
     ],
     "other": "После of — глагол с -ing.",
     "retry": {
      "q": "Anna doesn't walk through the park at night. She's afraid of ___ (get) robbed.",
      "answers": [
       "getting"
      ],
      "why": "После *of* — глагол с -ing: afraid of *getting* robbed.",
      "wrong": [
       {
        "a": [
         "get"
        ],
        "why": "После предлога *of* глагол ставят с -ing: *getting*."
       },
       {
        "a": [
         "to get"
        ],
        "why": "После *of* частица to не ставится: afraid of *getting*."
       }
      ],
      "other": "После of — глагол с -ing."
     }
    },
    {
     "q": "I'm sorry for ___ (lose) your umbrella yesterday.",
     "answers": [
      "losing"
     ],
     "why": "Извиняется за сделанное: *sorry for -ing* — losing.",
     "wrong": [
      {
       "a": [
        "lose"
       ],
       "why": "После предлога *for* глагол ставят с -ing: *losing*."
      },
      {
       "a": [
        "lost"
       ],
       "why": "После *for* не ставят прошедшее время — только -ing: *losing*."
      }
     ],
     "other": "После for — глагол с -ing.",
     "retry": {
      "q": "Sorry for ___ (forget) your birthday last week!",
      "answers": [
       "forgetting"
      ],
      "why": "Извиняется за сделанное: *sorry for -ing* — forgetting.",
      "wrong": [
       {
        "a": [
         "forget"
        ],
        "why": "После предлога *for* глагол ставят с -ing: *forgetting*."
       },
       {
        "a": [
         "forgot"
        ],
        "why": "После *for* не ставят прошедшее время — только -ing: *forgetting*."
       },
       {
        "a": [
         "forgeting"
        ],
        "why": "Перед -ing последняя t удваивается: forge*tt*ing."
       }
      ],
      "other": "После for — глагол с -ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Разбитое стекло",
   "hint": "*I hate to …, but* — вежливое начало. *sorry to hear* — жаль; *sorry for -ing* — извини за сделанное. *afraid to* — не решаюсь; *afraid of -ing* — боюсь, что случится.",
   "items": [
    {
     "names": [
      "Mr Clark",
      "Emma"
     ],
     "scene": "Ночью кто-то разбил стекло в машине мистера Кларка. Он спрашивает соседку Эмму.",
     "lines": [
      {
       "who": 0,
       "t": "Emma, I hate ___ you, but did you see anyone near my car last night? Someone broke the window.",
       "opts": [
        {
         "t": "to bother",
         "ok": true,
         "why": "Вежливое начало вопроса: *I hate to bother you, but…*"
        },
        {
         "t": "bothering",
         "why": "*hate bothering* — «неловко, что я (всё время) беспокою». Перед вопросом говорят *I hate to bother you, but…*"
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh no, I'm sorry ___ that!",
       "opts": [
        {
         "t": "to hear",
         "ok": true,
         "why": "«Жаль это слышать» — *sorry to hear*."
        },
        {
         "t": "for hearing",
         "why": "*sorry for hearing* — «извините, что услышала», как будто это проступок. Нужно *sorry to hear*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I saw two boys near it, but I was afraid ___ outside. It was very dark.",
       "opts": [
        {
         "t": "to go",
         "ok": true,
         "why": "Боялась и потому *не решилась* выйти: *afraid to*."
        },
        {
         "t": "going",
         "why": "После afraid — *to* + глагол или *of* + -ing; без предлога -ing нельзя. Не решилась выйти — *afraid to go*."
        }
       ]
      },
      {
       "who": 0,
       "t": "You were right to stay inside. Could you tell the police? Don't be afraid ___ into trouble.",
       "opts": [
        {
         "t": "of getting",
         "ok": true,
         "why": "Бояться, что *случится* неприятность, — *afraid of -ing*."
        },
        {
         "t": "to get",
         "why": "*afraid to* — «не решаюсь сделать». Но в неприятности не попадают нарочно: *afraid of getting*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK, I'll call them now. And I'm sorry ___ you about it this morning.",
       "opts": [
        {
         "t": "for not telling",
         "ok": true,
         "why": "Извиняется за то, чего *не сделала*: *sorry for not + -ing*."
        },
        {
         "t": "to not tell",
         "why": "*sorry to* — «жаль сейчас». А Эмма извиняется за утро: *sorry for not telling*."
        }
       ]
      },
      {
       "who": 0,
       "t": "That's all right, Emma. Thank you!"
      }
     ],
     "why": "*I hate to …, but* — вежливое начало; *sorry to hear* — жаль; *afraid to* — не решаюсь; *afraid of -ing* — боюсь, что случится; *sorry for -ing* — извиняюсь за сделанное.",
     "retry": {
      "names": [
       "Sam",
       "Olivia"
      ],
      "scene": "Сэм болел и пропустил день рождения подруги. Теперь они говорят по телефону.",
      "lines": [
       {
        "who": 0,
        "t": "Olivia, I'm really sorry ___ your birthday party on Saturday.",
        "opts": [
         {
          "t": "for missing",
          "ok": true,
          "why": "Извиняется за то, что *уже было*: *sorry for -ing*."
         },
         {
          "t": "to miss",
          "why": "*sorry to miss* — «жаль пропускать» (сейчас). А праздник уже прошёл: *sorry for missing*."
         }
        ]
       },
       {
        "who": 1,
        "t": "That's OK. I was sorry ___ you were ill.",
        "opts": [
         {
          "t": "to hear",
          "ok": true,
          "why": "«Мне было жаль узнать» — *sorry to hear*."
         },
         {
          "t": "for hearing",
          "why": "*sorry for hearing* — «извини, что услышала», как будто это проступок. Нужно *sorry to hear*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Thanks. I hate ___ again, but can you lend me your notes from Monday?",
        "opts": [
         {
          "t": "to ask",
          "ok": true,
          "why": "Вежливое начало просьбы: *I hate to ask, but…*"
         },
         {
          "t": "asking",
          "why": "*hate asking* — «неловко, что (всё время) прошу». Перед просьбой говорят *I hate to ask, but…*"
         }
        ]
       },
       {
        "who": 1,
        "t": "Sure. Are you coming to the climbing club on Friday? Or are you still afraid ___?",
        "opts": [
         {
          "t": "of falling",
          "ok": true,
          "why": "Боится, что *упадёт*, — это может случиться само: *afraid of -ing*."
         },
         {
          "t": "to fall",
          "why": "*afraid to* — «не решаюсь сделать». Но падать никто не решает: *afraid of falling*."
         }
        ]
       },
       {
        "who": 0,
        "t": "A bit! I'm afraid ___ to the top of the wall.",
        "opts": [
         {
          "t": "to climb",
          "ok": true,
          "why": "Боится и потому *не решается* залезть: *afraid to*."
         },
         {
          "t": "climbing",
          "why": "После afraid — *to* + глагол или *of* + -ing; без предлога -ing нельзя. Не решается — *afraid to climb*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Don't worry. The ropes are very safe!"
       }
      ],
      "why": "*sorry for -ing* — извиняюсь за сделанное; *sorry to hear* — жаль; *I hate to ask, but* — вежливая просьба; *afraid of -ing* — боюсь, что случится; *afraid to* — не решаюсь."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*sorry for -ing* — извиняюсь за сделанное; *sorry to* — жаль сейчас. *afraid of -ing* — боюсь, что случится; *afraid to* — не решаюсь.",
   "items": [
    {
     "q": "Четыре фразы — извинение за то, что человек *уже сделал*. Какая лишняя?",
     "cards": [
      {
       "t": "I'm sorry to hear that.",
       "ok": true,
       "why": "*sorry to hear* — «жаль это слышать»: сочувствие, а не извинение. Поэтому лишняя."
      },
      {
       "t": "Sorry for being late.",
       "why": "*for being late* — извиняется за опоздание."
      },
      {
       "t": "Sorry for shouting at you.",
       "why": "*for shouting* — извиняется, что накричал."
      },
      {
       "t": "I'm sorry for breaking your cup.",
       "why": "*for breaking* — извиняется, что разбил чашку."
      },
      {
       "t": "Sorry for not calling you.",
       "why": "*for not calling* — извиняется, что не позвонил."
      }
     ],
     "why": "*sorry for -ing* — извинение за сделанное; *sorry to hear* — сочувствие.",
     "retry": {
      "q": "В четырёх фразах человек боится, что *что-то случится само*. Какая лишняя?",
      "cards": [
       {
        "t": "afraid to ask the teacher",
        "ok": true,
        "why": "*afraid to ask* — боится и *не решается* спросить: это его собственное действие. Поэтому лишняя."
       },
       {
        "t": "afraid of falling",
        "why": "*of falling* — боится упасть: это случается само."
       },
       {
        "t": "afraid of getting lost",
        "why": "*of getting lost* — боится заблудиться."
       },
       {
        "t": "afraid of being bitten",
        "why": "*of being bitten* — боится, что укусят."
       },
       {
        "t": "afraid of missing the bus",
        "why": "*of missing the bus* — боится опоздать на автобус."
       }
      ],
      "why": "*afraid of -ing* — боюсь, что случится; *afraid to* — не решаюсь сделать."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "Извиняюсь за сделанное — *I'm sorry for + -ing*. Не решается — *afraid to*. Боится, что случится, — *afraid of + -ing*.",
   "items": [
    {
     "src": "I broke your vase. I apologise.",
     "task": "Перепиши, начни так: I'm sorry for …",
     "answers": [
      "I'm sorry for breaking your vase.",
      "I am sorry for breaking your vase."
     ],
     "why": "Извиняюсь за сделанное — sorry for *breaking*.",
     "wrong": [
      {
       "a": [
        "I'm sorry for break your vase."
       ],
       "why": "После *for* — глагол с -ing: for *breaking*."
      },
      {
       "a": [
        "I'm sorry for broke your vase."
       ],
       "why": "После *for* не ставят прошедшее время — только -ing: for *breaking*."
      }
     ],
     "other": "Начни так: I'm sorry for … и поставь глагол в форму -ing.",
     "retry": {
      "src": "I was rude to you. I apologise.",
      "task": "Перепиши, начни так: I'm sorry for …",
      "answers": [
       "I'm sorry for being rude to you.",
       "I am sorry for being rude to you."
      ],
      "why": "Извиняюсь за сделанное — sorry for *being* rude.",
      "wrong": [
       {
        "a": [
         "I'm sorry for be rude to you."
        ],
        "why": "После *for* — глагол с -ing: for *being*."
       },
       {
        "a": [
         "I'm sorry for was rude to you."
        ],
        "why": "После *for* не ставят прошедшее время — только -ing: for *being*."
       }
      ],
      "other": "Начни так: I'm sorry for … и поставь глагол в форму -ing."
     }
    },
    {
     "src": "Jim is scared. He doesn't want to jump into the river.",
     "task": "Перепиши одним предложением, начни так: Jim is afraid …",
     "answers": [
      "Jim is afraid to jump into the river.",
      "Jim's afraid to jump into the river."
     ],
     "why": "Боится и *не решается* прыгнуть — afraid *to jump*.",
     "wrong": [
      {
       "a": [
        "Jim is afraid of jump into the river."
       ],
       "why": "После *of* нужен -ing. А здесь Джим не решается прыгнуть: *afraid to jump*."
      },
      {
       "a": [
        "Jim is afraid jumping into the river."
       ],
       "why": "После afraid без предлога -ing не ставят. Не решается — *afraid to jump*."
      }
     ],
     "other": "Начни так: Jim is afraid … — дальше to + глагол.",
     "retry": {
      "src": "Lucy is scared. She doesn't want to speak in front of the class.",
      "task": "Перепиши одним предложением, начни так: Lucy is afraid …",
      "answers": [
       "Lucy is afraid to speak in front of the class.",
       "Lucy's afraid to speak in front of the class."
      ],
      "why": "Боится и *не решается* выступить — afraid *to speak*.",
      "wrong": [
       {
        "a": [
         "Lucy is afraid of speak in front of the class."
        ],
        "why": "После *of* нужен -ing. А здесь Люси не решается: *afraid to speak*."
       },
       {
        "a": [
         "Lucy is afraid speaking in front of the class."
        ],
        "why": "После afraid без предлога -ing не ставят. Не решается — *afraid to speak*."
       }
      ],
      "other": "Начни так: Lucy is afraid … — дальше to + глагол."
     }
    },
    {
     "src": "Mia is scared that she might get lost in the big city.",
     "task": "Перепиши, начни так: Mia is afraid of …",
     "answers": [
      "Mia is afraid of getting lost in the big city.",
      "Mia's afraid of getting lost in the big city."
     ],
     "why": "Боится, что *случится*, — afraid of *getting* lost.",
     "wrong": [
      {
       "a": [
        "Mia is afraid of get lost in the big city."
       ],
       "why": "После *of* — глагол с -ing: of *getting*."
      },
      {
       "a": [
        "Mia is afraid of to get lost in the big city."
       ],
       "why": "После *of* частица to не ставится: of *getting*."
      }
     ],
     "other": "Начни так: Mia is afraid of … и поставь глагол в форму -ing.",
     "retry": {
      "src": "Dan is scared that he might fail the exam.",
      "task": "Перепиши, начни так: Dan is afraid of …",
      "answers": [
       "Dan is afraid of failing the exam.",
       "Dan's afraid of failing the exam."
      ],
      "why": "Боится, что *случится*, — afraid of *failing*.",
      "wrong": [
       {
        "a": [
         "Dan is afraid of fail the exam."
        ],
        "why": "После *of* — глагол с -ing: of *failing*."
       },
       {
        "a": [
         "Dan is afraid of to fail the exam."
        ],
        "why": "После *of* частица to не ставится: of *failing*."
       }
      ],
      "other": "Начни так: Dan is afraid of … и поставь глагол в форму -ing."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Жаль сейчас — *sorry to*; извиняюсь за сделанное — *sorry for -ing*. Не решаюсь — *afraid to*; боюсь, что случится, — *afraid of -ing*.",
   "items": [
    {
     "q": "Правильно ли построено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I'm sorry to hear that you lost your wallet.",
       "ok": true,
       "why": "Всё верно: «жаль это слышать» — sorry to hear.",
       "brief": "Жаль — sorry to."
      },
      {
       "s": "Sorry for be so late!",
       "ok": false,
       "why": "После *for* — -ing: Sorry for *being* so late!",
       "brief": "После for — -ing."
      },
      {
       "s": "I'm sorry to shout at you yesterday.",
       "ok": false,
       "why": "Извиняется за вчерашнее — sorry *for shouting*.",
       "brief": "За сделанное — for -ing."
      },
      {
       "s": "She's afraid of getting lost in the forest.",
       "ok": true,
       "why": "Всё верно: боится, что заблудится, — afraid of getting lost.",
       "brief": "Боюсь, что случится, — of -ing."
      },
      {
       "s": "He's afraid to be bitten by the neighbour's dog.",
       "ok": false,
       "why": "Укус случается не по его решению — afraid *of being bitten*.",
       "brief": "Случится само — of -ing."
      },
      {
       "s": "I hate to say this, but you're wrong.",
       "ok": true,
       "why": "Всё верно: вежливое начало неприятной фразы — I hate to say this, but…",
       "brief": "I hate to …, but."
      }
     ],
     "why": "sorry to — жаль; sorry for -ing — извиняюсь за сделанное. afraid to — не решаюсь; afraid of -ing — боюсь, что случится.",
     "retry": {
      "q": "Правильно ли построено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "We're sorry to hear about your accident.",
        "ok": true,
        "why": "Всё верно: «жаль слышать» — sorry to hear.",
        "brief": "Жаль — sorry to."
       },
       {
        "s": "I'm sorry to lose your book last week.",
        "ok": false,
        "why": "Извиняется за прошлую неделю — sorry *for losing*.",
        "brief": "За сделанное — for -ing."
       },
       {
        "s": "Sorry for not answering your message last night.",
        "ok": true,
        "why": "Всё верно: извиняется, что не ответил, — sorry for not answering.",
        "brief": "За сделанное — for -ing."
       },
       {
        "s": "Are you afraid falling off your skateboard?",
        "ok": false,
        "why": "После afraid нужен предлог: afraid *of falling*.",
        "brief": "afraid of + -ing."
       },
       {
        "s": "Ella was afraid to open the door to a stranger.",
        "ok": true,
        "why": "Всё верно: боялась и не решилась открыть — afraid to open.",
        "brief": "Не решилась — afraid to."
       },
       {
        "s": "I hate to interrupt, but dinner is ready.",
        "ok": true,
        "why": "Всё верно: вежливое начало — I hate to interrupt, but…",
        "brief": "I hate to …, but."
       }
      ],
      "why": "sorry to — жаль; sorry for -ing — извиняюсь за сделанное. afraid to — не решаюсь; afraid of -ing — боюсь, что случится."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "to или for / of + -ing?",
   "hint": "*to*: жаль слышать, не решаюсь, I hate to …, but. *for -ing*: извиняюсь за сделанное. *of -ing*: боюсь, что случится.",
   "items": [
    {
     "cols": [
      "to + глагол",
      "for / of + -ing"
     ],
     "cards": [
      {
       "t": "I'm sorry … (hear) about your grandad.",
       "c": 0,
       "why": "«Жаль слышать» — sorry *to hear*."
      },
      {
       "t": "Sorry … (eat) all the biscuits yesterday!",
       "c": 1,
       "why": "Извиняется за вчерашнее — sorry *for eating*."
      },
      {
       "t": "The new girl was afraid … (ask) for help, so she sat quietly.",
       "c": 0,
       "why": "Боялась и не решилась — afraid *to ask*."
      },
      {
       "t": "Grandad is afraid … (slip) on the ice.",
       "c": 1,
       "why": "Боится, что поскользнётся, — afraid *of slipping*."
      },
      {
       "t": "I hate … (tell) you this, but the shop is closed.",
       "c": 0,
       "why": "Вежливое начало — I hate *to tell* you, but…"
      },
      {
       "t": "Sam is afraid … (fail) his driving test.",
       "c": 1,
       "why": "Боится, что провалит, — afraid *of failing*."
      }
     ],
     "why": "*to* — жаль, не решаюсь, I hate to …, but. *for / of + -ing* — извиняюсь за сделанное, боюсь, что случится.",
     "retry": {
      "cols": [
       "to + глагол",
       "for / of + -ing"
      ],
      "cards": [
       {
        "t": "We're sorry … (learn) that the museum is closed.",
        "c": 0,
        "why": "«Жаль узнать» — sorry *to learn*."
       },
       {
        "t": "I'm sorry … (forget) your birthday last week.",
        "c": 1,
        "why": "Извиняется за прошлое — sorry *for forgetting*."
       },
       {
        "t": "She was afraid … (walk) home alone, so she called a taxi.",
        "c": 0,
        "why": "Не решилась идти одна — afraid *to walk*."
       },
       {
        "t": "Many people are afraid … (fly).",
        "c": 1,
        "why": "Боятся полётов — afraid *of flying*."
       },
       {
        "t": "I hate … (interrupt), but your taxi is here.",
        "c": 0,
        "why": "Вежливое начало — I hate *to interrupt*, but…"
       },
       {
        "t": "Are you afraid … (get) lost in the city?",
        "c": 1,
        "why": "Боишься, что заблудишься, — afraid *of getting* lost."
       }
      ],
      "why": "*to* — жаль, не решаюсь, I hate to …, but. *for / of + -ing* — извиняюсь за сделанное, боюсь, что случится."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После предлогов *for* и *of* глагол всегда с *-ing*.",
   "items": [
    {
     "s": "I'm really sorry for shout at you this morning.",
     "bad": 4,
     "fix": [
      "shouting"
     ],
     "why": "После *for* — глагол с -ing: sorry for *shouting*.",
     "wrong": [
      {
       "a": [
        "shouted"
       ],
       "why": "После *for* не ставят прошедшее время — только -ing: *shouting*."
      },
      {
       "a": [
        "to shout"
       ],
       "why": "После *for* частица to не ставится: *shouting*."
      }
     ],
     "pick": {
      "2": "*sorry* на месте. Ошибка в форме глагола после for."
     },
     "retry": {
      "s": "Sorry for interrupt you during the lesson.",
      "bad": 2,
      "fix": [
       "interrupting"
      ],
      "why": "После *for* — глагол с -ing: sorry for *interrupting*.",
      "wrong": [
       {
        "a": [
         "interrupted"
        ],
        "why": "После *for* не ставят прошедшее время — только -ing: *interrupting*."
       },
       {
        "a": [
         "to interrupt"
        ],
        "why": "После *for* частица to не ставится: *interrupting*."
       }
      ],
      "pick": {
       "0": "*Sorry* на месте. Ошибка в форме глагола после for."
      }
     }
    },
    {
     "s": "Many children are afraid of be alone in the dark.",
     "bad": 5,
     "fix": [
      "being"
     ],
     "why": "После *of* — глагол с -ing: afraid of *being* alone.",
     "wrong": [
      {
       "a": [
        "to be"
       ],
       "why": "После *of* частица to не ставится: *being*."
      }
     ],
     "pick": {
      "3": "*afraid* на месте. Ошибка в форме глагола после of."
     },
     "retry": {
      "s": "My dog is afraid of go to the vet.",
      "bad": 5,
      "fix": [
       "going"
      ],
      "why": "После *of* — глагол с -ing: afraid of *going*.",
      "wrong": [
       {
        "a": [
         "to go"
        ],
        "why": "После *of* частица to не ставится: *going*."
       }
      ],
      "pick": {
       "3": "*afraid* на месте. Ошибка в форме глагола после of."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Жаль — *sorry to*. Извиняюсь — *sorry for + -ing*. Боюсь, что случится, — *afraid of + -ing*.",
   "items": [
    {
     "ru": "Мне жаль это слышать.",
     "words": [
      "I'm",
      "sorry",
      "to",
      "hear",
      "that"
     ],
     "extra": [
      "for"
     ],
     "extraWhy": {
      "for": "*sorry for* — извинение за сделанное. «Жаль слышать» — *sorry to hear*."
     },
     "answer": "I'm sorry to hear that.",
     "why": "«Жаль слышать» — sorry *to hear*.",
     "other": "Начни с I'm sorry …",
     "retry": {
      "ru": "Извини, что потерял твою ручку.",
      "words": [
       "Sorry",
       "for",
       "losing",
       "your",
       "pen"
      ],
      "extra": [
       "lose"
      ],
      "extraWhy": {
       "lose": "После *for* — глагол с -ing: for *losing*."
      },
      "answer": "Sorry for losing your pen.",
      "why": "Извиняюсь за сделанное — sorry *for losing*.",
      "other": "Начни с Sorry for …"
     }
    },
    {
     "ru": "Она боится заблудиться.",
     "words": [
      "She's",
      "afraid",
      "of",
      "getting",
      "lost"
     ],
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "Боится, что случится, — *afraid of + -ing*; to здесь не нужно."
     },
     "answer": "She's afraid of getting lost.",
     "why": "Боится, что случится, — afraid *of getting* lost.",
     "other": "Начни с She's afraid …",
     "retry": {
      "ru": "Мой брат боится упасть с лошади.",
      "words": [
       "My",
       "brother",
       "is",
       "afraid",
       "of",
       "falling",
       "off",
       "the",
       "horse"
      ],
      "extra": [
       "to"
      ],
      "extraWhy": {
       "to": "Боится, что случится, — *afraid of + -ing*; to здесь не нужно."
      },
      "answer": "My brother is afraid of falling off the horse.",
      "why": "Боится, что случится, — afraid *of falling*.",
      "other": "Начни с My brother is afraid …"
     }
    }
   ]
  }
 ],
 "id": "sp11-hate-sorry-afraid",
 "grade": 11,
 "group": "10+"
};
