/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-reporting-verbs",
 "grade": 10,
 "group": "10+",
 "module": "Module 8 · Technology",
 "topic": "Reporting verbs (special introductory verbs)",
 "title": "Reporting verbs: refused to, warned me to, explained how to",
 "memo": {
  "rule": "Вместо said можно взять глагол, который сразу показывает, *что* человек сделал: пообещал, отказался, предупредил… После каждого — своя схема.",
  "tables": [
   {
    "title": "Сам что-то сделает: глагол + to",
    "head": [
     "Глагол",
     "Пример"
    ],
    "rows": [
     [
      "{b:offered}\nвызвался",
      "\"I'll fix it.\" → He {b:offered} {g:to fix} it.\nОн вызвался починить."
     ],
     [
      "{b:agreed}\nсогласился",
      "\"OK, I'll come.\" → She {b:agreed} {g:to come}.\nОна согласилась прийти."
     ],
     [
      "{b:promised}\nпообещал",
      "\"I'll call you.\" → He {b:promised} {g:to call} me.\nОн пообещал мне позвонить."
     ],
     [
      "{b:refused}\nотказался",
      "\"I won't lend it!\" → He {b:refused} {g:to lend} it.\nОн отказался его одолжить."
     ],
     [
      "{b:threatened}\nпригрозил",
      "\"Stop, or I'll tell Mum!\" → She {b:threatened} {g:to tell} Mum.\nОна пригрозила рассказать маме."
     ],
     [
      "{b:claimed}\nзаявил",
      "\"I'm a hacker.\" → He {b:claimed} {g:to be} a hacker.\nОн заявил, что он хакер."
     ]
    ]
   },
   {
    "title": "Другой должен что-то сделать: глагол + кому + to",
    "head": [
     "Глагол",
     "Пример"
    ],
    "rows": [
     [
      "{o:advised}\nпосоветовал",
      "\"You should rest.\" → She {o:advised} *me* {g:to rest}.\nОна посоветовала мне отдохнуть."
     ],
     [
      "{o:allowed}\nразрешил",
      "\"You can use my laptop.\" → Dad {o:allowed} *me* {g:to use} his laptop.\nПапа разрешил мне взять его ноутбук."
     ],
     [
      "{o:encouraged}\nподбодрил",
      "\"Go on, try it!\" → He {o:encouraged} *us* {g:to try} it.\nОн подбодрил нас попробовать."
     ],
     [
      "{o:ordered}\nприказал",
      "\"Sit down!\" → He {o:ordered} *us* {g:to sit} down.\nОн приказал нам сесть."
     ],
     [
      "{o:reminded}\nнапомнил",
      "\"Don't forget to charge it.\" → Mum {o:reminded} *me* {g:to charge} it.\nМама напомнила мне зарядить его."
     ],
     [
      "{o:warned}\nпредупредил",
      "\"Don't touch the wires!\" → He {o:warned} *us* {r:not to touch} the wires.\nОн предупредил нас не трогать провода."
     ]
    ]
   },
   {
    "title": "explain, wonder + how, what, why…",
    "head": [
     "Как",
     "Пример"
    ],
    "rows": [
     [
      "{p:explained} *to sb*\n{p:how} + to",
      "He {p:explained} to us {p:how} {g:to install} the app.\nОн объяснил нам, как установить приложение."
     ],
     [
      "{p:wondered}\n{p:what / where} + to",
      "I {p:wondered} {p:what} {g:to do}.\nЯ не знал, что делать."
     ],
     [
      "{p:wondered}\n{p:why / how} + кто + глагол",
      "She {p:wondered} {p:why} the app kept crashing.\nЕй было непонятно, почему приложение всё время вылетает."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He refused lending me his phone.",
    "good": "He refused to lend me his phone.",
    "why": "refuse + *to*."
   },
   {
    "bad": "Dad allowed me use the 3D printer.",
    "good": "Dad allowed me to use the 3D printer.",
    "why": "allowed + кому + *to*."
   },
   {
    "bad": "He explained me how to do it.",
    "good": "He explained to me how to do it.",
    "why": "explain *to* sb."
   }
  ],
  "remember": "Сам сделает — {b:offered / agreed / promised / refused / threatened / claimed} + {g:to}. Другой должен — {o:advised / allowed / encouraged / ordered / reminded / warned} + *кому* + {g:to}. «Не делай» — {r:not to}.",
  "note": "explain — всегда *to sb*: explained *to me*, а не explained me. wonder о себе: «Что же мне делать?» → I wondered what to do.",
  "examples": [
   {
    "en": "\"I'll help you with the slides.\" → Steve offered to help me with the slides.",
    "ru": "Стив вызвался помочь мне со слайдами."
   },
   {
    "en": "\"No, I won't share my password!\" → Kate refused to share her password.",
    "ru": "Кейт отказалась сообщить свой пароль."
   },
   {
    "en": "\"Don't open that email!\" → Dad warned me not to open that email.",
    "ru": "Папа предупредил меня не открывать это письмо."
   },
   {
    "en": "\"This is how you scan a photo.\" → Mr Harris explained to us how to scan a photo.",
    "ru": "Мистер Харрис объяснил нам, как сканировать фотографию."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери глагол или форму",
   "hint": "Сам что-то делает — *agreed / offered / promised / refused / threatened / claimed* + to + глагол. Другого просят, предупреждают, разрешают — *advised / allowed / encouraged / ordered / reminded / warned* + кому + (not) to + глагол. *explained to sb how to…*, *wondered what to… / why + кто + глагол*.",
   "items": [
    {
     "q": "\"I'll help you with your website,\" Steve said to me. → Steve ___ to help me with my website.",
     "opts": [
      {
       "t": "offered",
       "ok": true,
       "why": "Стив сам вызвался помочь: *offered* + to."
      },
      {
       "t": "advised",
       "why": "advised — «посоветовал» другому, и после него нужно «кому»: advised me to… Стив сам вызвался: *offered*."
      },
      {
       "t": "suggested",
       "why": "После suggest не ставят to. Стив вызвался сам: *offered* to help."
      }
     ],
     "retry": {
      "q": "\"I'll fix your printer tomorrow,\" Dad said to Mum. → Dad ___ to fix Mum's printer the next day.",
      "opts": [
       {
        "t": "promised",
        "ok": true,
        "why": "Папа пообещал: *promised* + to."
       },
       {
        "t": "reminded",
        "why": "reminded — «напомнил» другому, и после него нужно «кому»: reminded her to… Папа пообещал: *promised*."
       },
       {
        "t": "suggested",
        "why": "После suggest не ставят to. Папа пообещал: *promised* to fix."
       }
      ]
     }
    },
    {
     "q": "\"Don't open emails from strangers,\" the teacher said to us. → The teacher warned us ___ emails from strangers.",
     "opts": [
      {
       "t": "not to open",
       "ok": true,
       "why": "«Не делай» → warned us *not to* + глагол."
      },
      {
       "t": "don't open",
       "why": "don't бывает только в прямой речи. При пересказе — *not to open*."
      },
      {
       "t": "not opening",
       "why": "После warned us — to + глагол: *not to open*."
      }
     ],
     "retry": {
      "q": "\"Don't forget to save your work,\" Mr Harris said to us. → Mr Harris reminded us ___ our work.",
      "opts": [
       {
        "t": "to save",
        "ok": true,
        "why": "reminded + кому + *to* + глагол: to save."
       },
       {
        "t": "saving",
        "why": "После reminded us — to + глагол: *to save*."
       },
       {
        "t": "save",
        "why": "После reminded us нужен to: *to save*."
       }
      ]
     }
    },
    {
     "q": "\"Click here, then type your password,\" Laura said to me. → Laura explained ___ how to log in.",
     "opts": [
      {
       "t": "to me",
       "ok": true,
       "why": "explain *to* sb: explained to me."
      },
      {
       "t": "me",
       "why": "После explain «кому» — только с to: *to me*."
      },
      {
       "t": "for me",
       "why": "С explain «кому» — *to*, а не for: *to me*."
      }
     ],
     "retry": {
      "q": "\"What should I buy Dad for his birthday?\" Kate thought. → Kate wondered what ___ Dad for his birthday.",
      "opts": [
       {
        "t": "to buy",
        "ok": true,
        "why": "wondered + what + *to* + глагол."
       },
       {
        "t": "buy",
        "why": "После wondered what нужен to: *to buy*."
       },
       {
        "t": "buying",
        "why": "После wondered what — to + глагол: *to buy*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Нужно «кому» или нет?",
   "say": "Разложи глаголы по схемам.",
   "hint": "Сам что-то делает — *agreed / offered / promised / refused / threatened / claimed* + to + глагол. Другого просят, предупреждают, разрешают — *advised / allowed / encouraged / ordered / reminded / warned* + кому + (not) to + глагол. *explained to sb how to…*, *wondered what to… / why + кто + глагол*.",
   "items": [
    {
     "cols": [
      "глагол + to",
      "глагол + кому + to"
     ],
     "why": "agreed, refused, promised, threatened, offered, claimed — сам что-то делает: + to. advised, allowed, warned, reminded, encouraged, ordered — другой должен: + кому + to.",
     "cards": [
      {
       "t": "agreed",
       "c": 0,
       "why": "agreed to help."
      },
      {
       "t": "refused",
       "c": 0,
       "why": "refused to help."
      },
      {
       "t": "promised",
       "c": 0,
       "why": "promised to help."
      },
      {
       "t": "threatened",
       "c": 0,
       "why": "threatened to tell."
      },
      {
       "t": "advised",
       "c": 1,
       "why": "advised me to rest."
      },
      {
       "t": "allowed",
       "c": 1,
       "why": "allowed me to go."
      },
      {
       "t": "warned",
       "c": 1,
       "why": "warned us not to touch."
      },
      {
       "t": "reminded",
       "c": 1,
       "why": "reminded me to call."
      }
     ],
     "retry": {
      "cols": [
       "глагол + to",
       "глагол + кому + to"
      ],
      "why": "agreed, refused, promised, threatened, offered, claimed — сам что-то делает: + to. advised, allowed, warned, reminded, encouraged, ordered — другой должен: + кому + to.",
      "cards": [
       {
        "t": "offered",
        "c": 0,
        "why": "offered to help."
       },
       {
        "t": "claimed",
        "c": 0,
        "why": "claimed to be a hacker."
       },
       {
        "t": "agreed",
        "c": 0,
        "why": "agreed to come."
       },
       {
        "t": "refused",
        "c": 0,
        "why": "refused to pay."
       },
       {
        "t": "encouraged",
        "c": 1,
        "why": "encouraged me to try."
       },
       {
        "t": "ordered",
        "c": 1,
        "why": "ordered us to stop."
       },
       {
        "t": "advised",
        "c": 1,
        "why": "advised me to wait."
       },
       {
        "t": "warned",
        "c": 1,
        "why": "warned me not to go."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Впиши глагол с to.",
   "hint": "Сам что-то делает — *agreed / offered / promised / refused / threatened / claimed* + to + глагол. Другого просят, предупреждают, разрешают — *advised / allowed / encouraged / ordered / reminded / warned* + кому + (not) to + глагол. *explained to sb how to…*, *wondered what to… / why + кто + глагол*.",
   "items": [
    {
     "q": "\"No, I won't lend you my laptop!\" said Mark. → Mark refused ___ me his laptop.",
     "answers": [
      "to lend"
     ],
     "why": "refuse + *to* + глагол: to lend.",
     "wrong": [
      {
       "a": [
        "lending"
       ],
       "why": "После refuse — to + глагол, а не -ing: *to lend*."
      },
      {
       "a": [
        "lend"
       ],
       "why": "После refused нужен to: *to lend*."
      },
      {
       "a": [
        "not to lend"
       ],
       "why": "refused уже значит «отказался» — not не нужен: *to lend*."
      }
     ],
     "other": "refuse + to + глагол.",
     "retry": {
      "q": "\"No, I won't delete the photos!\" said my brother. → My brother refused ___ the photos.",
      "answers": [
       "to delete"
      ],
      "why": "refuse + *to* + глагол: to delete.",
      "wrong": [
       {
        "a": [
         "deleting"
        ],
        "why": "После refuse — to + глагол, а не -ing: *to delete*."
       },
       {
        "a": [
         "delete"
        ],
        "why": "После refused нужен to: *to delete*."
       },
       {
        "a": [
         "not to delete"
        ],
        "why": "refused уже значит «отказался» — not не нужен: *to delete*."
       }
      ],
      "other": "refuse + to + глагол."
     }
    },
    {
     "q": "\"Give me back my phone, or I'll tell the teacher!\" Kate said to Steve. → Kate threatened ___ the teacher.",
     "answers": [
      "to tell"
     ],
     "why": "threaten + *to* + глагол: to tell.",
     "wrong": [
      {
       "a": [
        "telling"
       ],
       "why": "После threaten — to + глагол: *to tell*."
      },
      {
       "a": [
        "tell"
       ],
       "why": "После threatened нужен to: *to tell*."
      }
     ],
     "other": "threaten + to + глагол.",
     "retry": {
      "q": "\"Stop playing, or I'll switch off the Wi-Fi!\" Mum said. → Mum threatened ___ off the Wi-Fi.",
      "answers": [
       "to switch"
      ],
      "why": "threaten + *to* + глагол: to switch.",
      "wrong": [
       {
        "a": [
         "switching"
        ],
        "why": "После threaten — to + глагол: *to switch*."
       },
       {
        "a": [
         "switch"
        ],
        "why": "После threatened нужен to: *to switch*."
       }
      ],
      "other": "threaten + to + глагол."
     }
    },
    {
     "q": "\"You can use my tablet,\" Grandma said to me. → Grandma allowed me ___ her tablet.",
     "answers": [
      "to use"
     ],
     "why": "allow + кому + *to* + глагол: to use.",
     "wrong": [
      {
       "a": [
        "use"
       ],
       "why": "После allowed me нужен to: *to use*."
      },
      {
       "a": [
        "using"
       ],
       "why": "После allowed me — to + глагол: *to use*."
      }
     ],
     "other": "allow + кому + to + глагол.",
     "retry": {
      "q": "\"Go on, enter the robot competition!\" Mr Harris said to us. → Mr Harris encouraged us ___ the robot competition.",
      "answers": [
       "to enter"
      ],
      "why": "encourage + кому + *to* + глагол: to enter.",
      "wrong": [
       {
        "a": [
         "enter"
        ],
        "why": "После encouraged us нужен to: *to enter*."
       },
       {
        "a": [
         "entering"
        ],
        "why": "После encouraged us — to + глагол: *to enter*."
       }
      ],
      "other": "encourage + кому + to + глагол."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новая приставка",
   "hint": "Сам что-то делает — *agreed / offered / promised / refused / threatened / claimed* + to + глагол. Другого просят, предупреждают, разрешают — *advised / allowed / encouraged / ordered / reminded / warned* + кому + (not) to + глагол. *explained to sb how to…*, *wondered what to… / why + кто + глагол*.",
   "items": [
    {
     "names": [
      "Kate",
      "Mark"
     ],
     "scene": "Марк очень хочет новую игровую приставку. Кейт спрашивает, что сказали родители.",
     "lines": [
      {
       "who": 0,
       "t": "Did your dad buy you the new games console?"
      },
      {
       "who": 1,
       "t": "No, he ___ to buy it.",
       "opts": [
        {
         "t": "refused",
         "ok": true,
         "why": "Отказался сам: *refused* + to."
        },
        {
         "t": "warned",
         "why": "После warned нужно «кому»: warned me (not) to… А папа сам отказался: *refused*."
        }
       ]
      },
      {
       "who": 1,
       "t": "But he ___ to pay half if I save the rest.",
       "opts": [
        {
         "t": "agreed",
         "ok": true,
         "why": "Согласился сам: *agreed* + to."
        },
        {
         "t": "allowed",
         "why": "После allowed нужно «кому»: allowed me to… Здесь папа сам согласился: *agreed*."
        }
       ]
      },
      {
       "who": 0,
       "t": "That's fair. And what did your mum say?"
      },
      {
       "who": 1,
       "t": "She warned me ___ all my money on games.",
       "opts": [
        {
         "t": "not to spend",
         "ok": true,
         "why": "«Не делай» → warned me *not to* + глагол."
        },
        {
         "t": "don't spend",
         "why": "don't бывает только в прямой речи. При пересказе — *not to spend*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And she wondered where ___ it in our tiny flat!",
       "opts": [
        {
         "t": "to put",
         "ok": true,
         "why": "wondered + where + *to* + глагол."
        },
        {
         "t": "putting",
         "why": "После wondered where — to + глагол: *to put*."
        }
       ]
      }
     ],
     "why": "refused / agreed + to; warned + кому + not to; wondered where + to.",
     "retry": {
      "names": [
       "Emma",
       "Dan"
      ],
      "scene": "Сестра Дэна помогает ему делать сайт для школы. Эмма спрашивает, как дела.",
      "lines": [
       {
        "who": 0,
        "t": "Is your sister still helping you with the school website?"
       },
       {
        "who": 1,
        "t": "Yes, she ___ to design the main page.",
        "opts": [
         {
          "t": "offered",
          "ok": true,
          "why": "Вызвалась сама: *offered* + to."
         },
         {
          "t": "suggested",
          "why": "После suggest не ставят to. Сестра вызвалась: *offered*."
         }
        ]
       },
       {
        "who": 1,
        "t": "She even claimed ___ a computer genius!",
        "opts": [
         {
          "t": "to be",
          "ok": true,
          "why": "claim + *to* + глагол: claimed to be."
         },
         {
          "t": "being",
          "why": "После claim — to + глагол: *to be*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Ha! And what do you have to do?"
       },
       {
        "who": 1,
        "t": "She ordered me ___ all the photos by Friday.",
        "opts": [
         {
          "t": "to find",
          "ok": true,
          "why": "ordered + кому + *to* + глагол."
         },
         {
          "t": "find",
          "why": "После ordered me нужен to: *to find*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And she explained ___ how to make them smaller.",
        "opts": [
         {
          "t": "to me",
          "ok": true,
          "why": "explain *to* sb: explained to me."
         },
         {
          "t": "me",
          "why": "После explain «кому» — только с to: *to me*."
         }
        ]
       }
      ],
      "why": "offered / claimed + to; ordered + кому + to; explained to me how…"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что он сделал?",
   "say": "Соедини слова с пересказом.",
   "hint": "Сам что-то делает — *agreed / offered / promised / refused / threatened / claimed* + to + глагол. Другого просят, предупреждают, разрешают — *advised / allowed / encouraged / ordered / reminded / warned* + кому + (not) to + глагол. *explained to sb how to…*, *wondered what to… / why + кто + глагол*.",
   "items": [
    {
     "pairs": [
      {
       "l": "\"I'll carry your bag.\"",
       "r": "He offered to carry my bag.",
       "why": "Вызвался сам → offered to…"
      },
      {
       "l": "\"I'll be on time, I promise.\"",
       "r": "He promised to be on time.",
       "why": "Обещание → promised to…"
      },
      {
       "l": "\"No, I won't help.\"",
       "r": "He refused to help.",
       "why": "Отказ → refused to…"
      },
      {
       "l": "\"Remember to buy milk.\"",
       "r": "He reminded me to buy milk.",
       "why": "Напоминание → reminded me to…"
      },
      {
       "l": "\"Be careful, the floor is wet!\"",
       "r": "He warned me to be careful.",
       "why": "Предупреждение → warned me to…"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "\"OK, I'll come with you.\"",
        "r": "She agreed to come with me.",
        "why": "Согласие → agreed to…"
       },
       {
        "l": "\"Stop it, or I'll call Dad!\"",
        "r": "She threatened to call Dad.",
        "why": "Угроза → threatened to…"
       },
       {
        "l": "\"You can go to the party.\"",
        "r": "She allowed me to go to the party.",
        "why": "Разрешение → allowed me to…"
       },
       {
        "l": "\"You should rest.\"",
        "r": "She advised me to rest.",
        "why": "Совет → advised me to…"
       },
       {
        "l": "\"Shut the door!\"",
        "r": "She ordered me to shut the door.",
        "why": "Приказ → ordered me to…"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи",
   "say": "Перескажи с данным глаголом.",
   "hint": "Сам что-то делает — *agreed / offered / promised / refused / threatened / claimed* + to + глагол. Другого просят, предупреждают, разрешают — *advised / allowed / encouraged / ordered / reminded / warned* + кому + (not) to + глагол. *explained to sb how to…*, *wondered what to… / why + кто + глагол*.",
   "items": [
    {
     "src": "\"I'll send you the link,\" Laura said to me.",
     "task": "Начни так: Laura promised …",
     "answers": [
      "Laura promised to send me the link.",
      "Laura promised to send the link to me.",
      "Laura promised that she would send me the link.",
      "Laura promised she would send me the link."
     ],
     "why": "promise + *to* + глагол; you → me.",
     "wrong": [
      {
       "a": [
        "Laura promised sending me the link."
       ],
       "why": "После promise — to + глагол: *to send*."
      },
      {
       "a": [
        "Laura promised me to send the link."
       ],
       "why": "promise — «сам пообещал»: promised *to send me* the link."
      },
      {
       "a": [
        "Laura promised to send you the link."
       ],
       "why": "you меняется: Лора обещала прислать *мне* — me."
      }
     ],
     "other": "promise + to + глагол.",
     "retry": {
      "src": "\"I'll show you the new app,\" Steve said to Kate.",
      "task": "Начни так: Steve offered …",
      "answers": [
       "Steve offered to show Kate the new app.",
       "Steve offered to show the new app to Kate.",
       "Steve offered to show her the new app."
      ],
      "why": "offer + *to* + глагол; you → Kate / her.",
      "wrong": [
       {
        "a": [
         "Steve offered Kate to show the new app.",
         "Steve offered Kate to show her the new app."
        ],
        "why": "offer — «сам вызвался»: offered *to show* Kate the app."
       },
       {
        "a": [
         "Steve offered showing Kate the new app."
        ],
        "why": "После offer — to + глагол: *to show*."
       },
       {
        "a": [
         "Steve offered to show you the new app."
        ],
        "why": "you меняется: Стив говорил Кейт — *Kate* / her."
       }
      ],
      "other": "offer + to + глагол."
     }
    },
    {
     "src": "\"Don't click on that link!\" Dad said to me.",
     "task": "Начни так: Dad warned me …",
     "answers": [
      "Dad warned me not to click on that link."
     ],
     "why": "warn + кому + *not to* + глагол.",
     "wrong": [
      {
       "a": [
        "Dad warned me don't click on that link.",
        "Dad warned me do not click on that link."
       ],
       "why": "don't бывает только в прямой речи. При пересказе — *not to click*."
      },
      {
       "a": [
        "Dad warned me to not click on that link."
       ],
       "why": "*not* ставим перед to: *not to click*."
      }
     ],
     "other": "warn + кому + not to + глагол.",
     "retry": {
      "src": "\"Remember to turn off the computer,\" Mum said to me.",
      "task": "Начни так: Mum reminded me …",
      "answers": [
       "Mum reminded me to turn off the computer.",
       "Mum reminded me to turn the computer off."
      ],
      "why": "remind + кому + *to* + глагол.",
      "wrong": [
       {
        "a": [
         "Mum reminded me remember to turn off the computer."
        ],
        "why": "remind уже значит «напомнить» — remember не нужен: reminded me *to turn off*."
       },
       {
        "a": [
         "Mum reminded me turning off the computer.",
         "Mum reminded me turn off the computer."
        ],
        "why": "После reminded me — to + глагол: *to turn off*."
       }
      ],
      "other": "remind + кому + to + глагол."
     }
    },
    {
     "src": "\"This is how you use the scanner,\" Mr Harris said to us.",
     "task": "Начни так: Mr Harris explained to us …",
     "answers": [
      "Mr Harris explained to us how to use the scanner."
     ],
     "why": "explained to us + *how to* + глагол.",
     "wrong": [
      {
       "a": [
        "Mr Harris explained to us how use the scanner."
       ],
       "why": "После how нужен to: *how to use*."
      },
      {
       "a": [
        "Mr Harris explained to us how using the scanner."
       ],
       "why": "После how — to + глагол: *how to use*."
      }
     ],
     "other": "explain to sb + how to + глагол.",
     "retry": {
      "src": "\"Where should I go?\" the new student thought.",
      "task": "Начни так: The new student wondered …",
      "answers": [
       "The new student wondered where to go.",
       "The new student wondered where she should go.",
       "The new student wondered where he should go."
      ],
      "why": "wondered + where + *to* + глагол.",
      "wrong": [
       {
        "a": [
         "The new student wondered where to going.",
         "The new student wondered where going."
        ],
        "why": "После where — to + глагол: *where to go*."
       },
       {
        "a": [
         "The new student wondered where should she go.",
         "The new student wondered where should he go."
        ],
        "why": "Это порядок вопроса. Проще: *where to go*."
       }
      ],
      "other": "wonder + where + to + глагол."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где нужно «кому»?",
   "say": "Прочитай, что рассказал Марк.",
   "hint": "Сам что-то делает — *agreed / offered / promised / refused / threatened / claimed* + to + глагол. Другого просят, предупреждают, разрешают — *advised / allowed / encouraged / ordered / reminded / warned* + кому + (not) to + глагол. *explained to sb how to…*, *wondered what to… / why + кто + глагол*.",
   "items": [
    {
     "task": "Нажми на все глаголы, после которых стоит «кому» (кого-то просят, предупреждают, разрешают).",
     "text": "Mum reminded me to charge my phone. Dad offered to drive me to school. My teacher warned us not to be late. Steve agreed to help. Grandma allowed me to stay up late.",
     "ok": [
      1,
      16,
      27
     ],
     "notes": {
      "8": "offered — сам вызвался: offered to drive, без «кому».",
      "23": "agreed — сам согласился: agreed to help, без «кому»."
     },
     "why": "reminded, warned, allowed + кому + to. offered и agreed — сам что-то делает: + to, без «кому».",
     "retry": {
      "task": "Нажми на все глаголы, после которых стоит «кому» (кого-то просят, советуют, приказывают).",
      "text": "Laura promised to call me. The coach encouraged us to train harder. My brother refused to share his games. Mr Harris ordered us to switch off our phones. Kate advised me to buy a cheaper phone.",
      "ok": [
       7,
       21,
       29
      ],
      "notes": {
       "1": "promised — сама пообещала: promised to call, без «кому».",
       "14": "refused — сам отказался: refused to share, без «кому»."
      },
      "why": "encouraged, ordered, advised + кому + to. promised и refused — сам что-то делает: + to, без «кому»."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "Сам что-то делает — *agreed / offered / promised / refused / threatened / claimed* + to + глагол. Другого просят, предупреждают, разрешают — *advised / allowed / encouraged / ordered / reminded / warned* + кому + (not) to + глагол. *explained to sb how to…*, *wondered what to… / why + кто + глагол*.",
   "items": [
    {
     "s": "He refused lending me his phone.",
     "bad": 2,
     "fix": [
      "to lend"
     ],
     "why": "refuse + *to* + глагол: refused to lend.",
     "wrong": [
      {
       "a": [
        "lend"
       ],
       "why": "После refused нужен to: *to lend*."
      }
     ],
     "pick": {
      "1": "refused стоит правильно. Ошибка в следующем слове.",
      "5": "phone стоит правильно."
     },
     "retry": {
      "s": "She agreed helping me with the video.",
      "bad": 2,
      "fix": [
       "to help"
      ],
      "why": "agree + *to* + глагол: agreed to help.",
      "wrong": [
       {
        "a": [
         "help"
        ],
        "why": "После agreed нужен to: *to help*."
       }
      ],
      "pick": {
       "1": "agreed стоит правильно. Ошибка в следующем слове.",
       "6": "video стоит правильно."
      }
     }
    },
    {
     "s": "The teacher allowed us use the 3D printer.",
     "bad": 4,
     "fix": [
      "to use"
     ],
     "why": "allow + кому + *to* + глагол: allowed us to use.",
     "wrong": [
      {
       "a": [
        "using"
       ],
       "why": "После allowed us — to + глагол: *to use*."
      }
     ],
     "pick": {
      "2": "allowed стоит правильно.",
      "3": "us стоит правильно: allowed *us* — кому разрешили. Ошибка дальше."
     },
     "retry": {
      "s": "Dad encouraged me join the coding club.",
      "bad": 3,
      "fix": [
       "to join"
      ],
      "why": "encourage + кому + *to* + глагол: encouraged me to join.",
      "wrong": [
       {
        "a": [
         "joining"
        ],
        "why": "После encouraged me — to + глагол: *to join*."
       }
      ],
      "pick": {
       "1": "encouraged стоит правильно.",
       "2": "me стоит правильно: encouraged *me* — кого подбодрили. Ошибка дальше."
      }
     }
    },
    {
     "s": "Mr Harris explained us how to back up files.",
     "bad": 3,
     "fix": [
      "to us"
     ],
     "why": "explain *to* sb: explained to us.",
     "wrong": [
      {
       "a": [
        "for us"
       ],
       "why": "С explain «кому» — *to*, а не for: *to us*."
      }
     ],
     "pick": {
      "2": "explained стоит правильно. Ошибка в следующем слове.",
      "4": "how стоит правильно: explained to us how to…"
     },
     "retry": {
      "s": "Kate explained me how to edit videos.",
      "bad": 2,
      "fix": [
       "to me"
      ],
      "why": "explain *to* sb: explained to me.",
      "wrong": [
       {
        "a": [
         "for me"
        ],
        "why": "С explain «кому» — *to*, а не for: *to me*."
       }
      ],
      "pick": {
       "1": "explained стоит правильно. Ошибка в следующем слове.",
       "3": "how стоит правильно: explained to me how to…"
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Сам что-то делает — *agreed / offered / promised / refused / threatened / claimed* + to + глагол. Другого просят, предупреждают, разрешают — *advised / allowed / encouraged / ordered / reminded / warned* + кому + (not) to + глагол. *explained to sb how to…*, *wondered what to… / why + кто + глагол*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "offered / agreed / promised / refused / threatened / claimed + to; advised / allowed / encouraged / ordered / reminded / warned + кому + to; explained to sb.",
     "rows": [
      {
       "s": "Tom promised to fix my bike.",
       "ok": true,
       "why": "promise + to. Верно.",
       "brief": "promised to…"
      },
      {
       "s": "She advised to buy a new phone.",
       "ok": false,
       "why": "После advise нужно «кому»: She advised *me* to buy a new phone.",
       "brief": "advised + кому + to."
      },
      {
       "s": "Mum warned me not to stay up late.",
       "ok": true,
       "why": "warn + кому + not to. Верно.",
       "brief": "warned me not to…"
      },
      {
       "s": "He claimed being an expert.",
       "ok": false,
       "why": "claim + to: He claimed *to be* an expert.",
       "brief": "claimed to be."
      },
      {
       "s": "Ann explained to me how to use the app.",
       "ok": true,
       "why": "explain to sb how to. Верно.",
       "brief": "explained to me how to…"
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "offered / agreed / promised / refused / threatened / claimed + to; advised / allowed / encouraged / ordered / reminded / warned + кому + to; explained to sb.",
      "rows": [
       {
        "s": "Dad agreed to drive us to the match.",
        "ok": true,
        "why": "agree + to. Верно.",
        "brief": "agreed to…"
       },
       {
        "s": "The coach reminded to bring water.",
        "ok": false,
        "why": "После remind нужно «кому»: The coach reminded *us* to bring water.",
        "brief": "reminded + кому + to."
       },
       {
        "s": "She refused to answer the question.",
        "ok": true,
        "why": "refuse + to. Верно.",
        "brief": "refused to…"
       },
       {
        "s": "Ben explained me how to play.",
        "ok": false,
        "why": "explain *to* sb: Ben explained to me how to play.",
        "brief": "explained to me."
       },
       {
        "s": "I wondered what to say.",
        "ok": true,
        "why": "wonder + what + to. Верно.",
        "brief": "wondered what to…"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Сам что-то делает — *agreed / offered / promised / refused / threatened / claimed* + to + глагол. Другого просят, предупреждают, разрешают — *advised / allowed / encouraged / ordered / reminded / warned* + кому + (not) to + глагол. *explained to sb how to…*, *wondered what to… / why + кто + глагол*.",
   "items": [
    {
     "ru": "Брат пообещал не трогать мой ноутбук.",
     "words": [
      "my",
      "brother",
      "promised",
      "not",
      "to",
      "touch",
      "my",
      "laptop"
     ],
     "extra": [
      "don't"
     ],
     "answer": "My brother promised not to touch my laptop.",
     "why": "promise + *not to* + глагол.",
     "extraWhy": {
      "don't": "don't бывает только в прямой речи. При пересказе — not to."
     },
     "other": "promised not to + глагол.",
     "retry": {
      "ru": "Она отказалась отвечать на мой вопрос.",
      "words": [
       "she",
       "refused",
       "to",
       "answer",
       "my",
       "question"
      ],
      "extra": [
       "answering"
      ],
      "answer": "She refused to answer my question.",
      "why": "refuse + *to* + глагол.",
      "extraWhy": {
       "answering": "После refuse — to + глагол, а не -ing."
      },
      "other": "refused to + глагол."
     }
    },
    {
     "ru": "Мама напомнила мне взять зарядку.",
     "words": [
      "Mum",
      "reminded",
      "me",
      "to",
      "take",
      "my",
      "charger"
     ],
     "extra": [
      "taking"
     ],
     "answer": "Mum reminded me to take my charger.",
     "why": "remind + кому + *to* + глагол.",
     "extraWhy": {
      "taking": "После reminded me — to + глагол, а не -ing."
     },
     "other": "reminded me to + глагол.",
     "retry": {
      "ru": "Папа разрешил мне поиграть в новую игру.",
      "words": [
       "Dad",
       "allowed",
       "me",
       "to",
       "play",
       "the",
       "new",
       "game"
      ],
      "extra": [
       "playing"
      ],
      "answer": "Dad allowed me to play the new game.",
      "why": "allow + кому + *to* + глагол.",
      "extraWhy": {
       "playing": "После allowed me — to + глагол, а не -ing."
      },
      "other": "allowed me to + глагол."
     }
    }
   ]
  }
 ]
};
