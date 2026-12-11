/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-reported-commands",
 "grade": 10,
 "group": "10+",
 "module": "Module 8 · Technology",
 "topic": "Reported commands/requests",
 "title": "Reported commands: told me to…, asked me not to…, advised, suggested",
 "memo": {
  "rule": "Приказы, просьбы и советы пересказываем так: глагол + *кому* + *to* + глагол. Если просили *не* делать — *not to*.",
  "table": {
   "head": [
    "Сказали",
    "Пересказываем"
   ],
   "rows": [
    [
     "*приказ:*\n\"Switch it off!\"",
     "He {b:told} me {g:to switch} it off.\nОн велел мне выключить его."
    ],
    [
     "*запрет:*\n\"Don't touch the wires!\"",
     "He {b:ordered} us {r:not to touch} the wires.\nОн приказал нам не трогать провода."
    ],
    [
     "*просьба:*\n\"Please help me.\"",
     "She {b:asked} me {g:to help} her.\nОна попросила меня помочь ей."
    ],
    [
     "*очень просит:*\n\"Please, please don't tell Mum!\"",
     "He {b:begged} me {r:not to tell} Mum.\nОн умолял меня не говорить маме."
    ],
    [
     "*совет:*\n\"You should buy a new one.\"",
     "Dad {b:advised} me {g:to buy} a new one.\nПапа посоветовал мне купить новый."
    ]
   ]
  },
  "tables": [
   {
    "title": "«Давай…» — suggest, без «кому + to»",
    "head": [
     "Как",
     "Пересказываем"
    ],
    "rows": [
     [
      "{p:suggested}\n+ -{o:ing}",
      "\"Let's watch a film.\" → She {p:suggested} watch{o:ing} a film.\nОна предложила посмотреть фильм."
     ],
     [
      "{p:suggested that}\n+ кто + (should) + глагол",
      "She {p:suggested that} we (should) watch a film.\nОна предложила нам посмотреть фильм."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He told me don't touch it.",
    "good": "He told me not to touch it.",
    "why": "Запрет — *not to* + глагол."
   },
   {
    "bad": "Dad advised me buy a new one.",
    "good": "Dad advised me to buy a new one.",
    "why": "После advised me — *to*."
   },
   {
    "bad": "She suggested me to watch a film.",
    "good": "She suggested watching a film.",
    "why": "После suggest — -ing или that…"
   }
  ],
  "remember": "Кому — сразу после глагола: told *me*, asked *us*, advised *Tom*. Потом {g:to} + глагол, а запрет — {r:not to} + глагол. У {p:suggest} так не бывает.",
  "note": "please при пересказе пропадает: \"Please help me\" → She asked me to help her. Просьба «Could you…, please?» — тоже asked me to…",
  "examples": [
   {
    "en": "\"Turn off your phones!\" → The teacher told us to turn off our phones.",
    "ru": "Учитель велел нам выключить телефоны."
   },
   {
    "en": "\"Please don't use my laptop.\" → Steve asked me not to use his laptop.",
    "ru": "Стив попросил меня не пользоваться его ноутбуком."
   },
   {
    "en": "\"You should back up your photos.\" → Dad advised me to back up my photos.",
    "ru": "Папа посоветовал мне сделать копию фотографий."
   },
   {
    "en": "\"Let's build a robot.\" → Laura suggested building a robot.",
    "ru": "Лора предложила построить робота."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Приказ — *told / ordered*, просьба — *asked / begged*, совет — *advised*: глагол + кому + *to* + глагол, запрет — *not to* + глагол. «Давай…» — *suggested* + -ing или *suggested that* + кто + (should) + глагол.",
   "items": [
    {
     "q": "\"Don't touch the wires!\" the electrician said to us. → The electrician told us ___ the wires.",
     "opts": [
      {
       "t": "not to touch",
       "ok": true,
       "why": "Запрет при пересказе — *not to* + глагол."
      },
      {
       "t": "don't touch",
       "why": "*don't* остаётся только в прямой речи. При пересказе — *not to touch*."
      },
      {
       "t": "to not touch",
       "why": "*not* ставим перед to: *not to touch*."
      }
     ],
     "retry": {
      "q": "\"Don't leave your phone on the desk!\" Mr Harris said to Kate. → Mr Harris told Kate ___ her phone on the desk.",
      "opts": [
       {
        "t": "not to leave",
        "ok": true,
        "why": "Запрет при пересказе — *not to* + глагол."
       },
       {
        "t": "don't leave",
        "why": "*don't* остаётся только в прямой речи. При пересказе — *not to leave*."
       },
       {
        "t": "to not leave",
        "why": "*not* ставим перед to: *not to leave*."
       }
      ]
     }
    },
    {
     "q": "\"Please, please help me with my website!\" Mark said to me. → Mark ___ me to help him with his website.",
     "opts": [
      {
       "t": "begged",
       "ok": true,
       "why": "«Please, please» — очень просит, умоляет: *begged* me to help."
      },
      {
       "t": "said",
       "why": "После said не ставят «кому + to». Просьбу пересказывают с *asked / begged*."
      },
      {
       "t": "suggested",
       "why": "*suggested* — для «давай…», и после него не бывает «me to». Здесь умоляют: *begged*."
      }
     ],
     "retry": {
      "q": "\"Please, please don't tell Dad about the broken screen!\" my sister said to me. → My sister ___ me not to tell Dad about the broken screen.",
      "opts": [
       {
        "t": "begged",
        "ok": true,
        "why": "«Please, please» — очень просит, умоляет: *begged* me not to tell."
       },
       {
        "t": "said",
        "why": "После said не ставят «кому + to». Просьбу пересказывают с *asked / begged*."
       },
       {
        "t": "suggested",
        "why": "*suggested* — для «давай…», и после него не бывает «me not to». Здесь умоляют: *begged*."
       }
      ]
     }
    },
    {
     "q": "\"Let's build a robot for the science fair,\" said Laura. → Laura suggested ___ a robot for the science fair.",
     "opts": [
      {
       "t": "building",
       "ok": true,
       "why": "«Давай…» → *suggested* + -ing: suggested building."
      },
      {
       "t": "to build",
       "why": "После suggest не ставят to. Нужно -ing: *building*."
      },
      {
       "t": "us to build",
       "why": "После suggest не бывает «кому + to». Нужно *building* (или that we build)."
      }
     ],
     "retry": {
      "q": "\"Let's go to the technology museum,\" said Dan. → Dan suggested ___ to the technology museum.",
      "opts": [
       {
        "t": "going",
        "ok": true,
        "why": "«Давай…» → *suggested* + -ing: suggested going."
       },
       {
        "t": "to go",
        "why": "После suggest не ставят to. Нужно -ing: *going*."
       },
       {
        "t": "us to go",
        "why": "После suggest не бывает «кому + to». Нужно *going* (или that we go)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что сказали — как пересказали",
   "say": "Соедини слова с пересказом.",
   "hint": "Приказ — *told / ordered*, просьба — *asked / begged*, совет — *advised*: глагол + кому + *to* + глагол, запрет — *not to* + глагол. «Давай…» — *suggested* + -ing или *suggested that* + кто + (should) + глагол.",
   "items": [
    {
     "pairs": [
      {
       "l": "\"Turn off your phones!\"",
       "r": "She told us to turn off our phones.",
       "why": "Приказ → told us to…"
      },
      {
       "l": "\"Could you lend me your charger, please?\"",
       "r": "She asked me to lend her my charger.",
       "why": "Просьба → asked me to…"
      },
      {
       "l": "\"Please, please don't delete my game!\"",
       "r": "She begged me not to delete her game.",
       "why": "Умоляет не делать → begged me not to…"
      },
      {
       "l": "\"You should update your apps.\"",
       "r": "She advised me to update my apps.",
       "why": "Совет → advised me to…"
      },
      {
       "l": "\"Let's play a video game.\"",
       "r": "She suggested playing a video game.",
       "why": "«Давай…» → suggested + -ing."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "\"Save your work now!\"",
        "r": "He told us to save our work.",
        "why": "Приказ → told us to…"
       },
       {
        "l": "\"Could you help me, please?\"",
        "r": "He asked me to help him.",
        "why": "Просьба → asked me to…"
       },
       {
        "l": "\"Please, please don't tell anyone!\"",
        "r": "He begged me not to tell anyone.",
        "why": "Умоляет не делать → begged me not to…"
       },
       {
        "l": "\"You should get some sleep.\"",
        "r": "He advised me to get some sleep.",
        "why": "Совет → advised me to…"
       },
       {
        "l": "\"Let's ask the teacher.\"",
        "r": "He suggested asking the teacher.",
        "why": "«Давай…» → suggested + -ing."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Впиши глагол в нужной форме — с to, not to или -ing.",
   "hint": "Приказ — *told / ordered*, просьба — *asked / begged*, совет — *advised*: глагол + кому + *to* + глагол, запрет — *not to* + глагол. «Давай…» — *suggested* + -ing или *suggested that* + кто + (should) + глагол.",
   "items": [
    {
     "q": "\"Don't use my laptop!\" Steve said to me. → Steve told me ___ his laptop.",
     "answers": [
      "not to use"
     ],
     "why": "Запрет → told me *not to* + глагол: not to use.",
     "wrong": [
      {
       "a": [
        "don't use",
        "do not use"
       ],
       "why": "*don't* бывает только в прямой речи. При пересказе — *not to use*."
      },
      {
       "a": [
        "to not use"
       ],
       "why": "*not* ставим перед to: *not to use*."
      },
      {
       "a": [
        "to use"
       ],
       "why": "Стив запретил, а не попросил: *not to use*."
      },
      {
       "a": [
        "not use"
       ],
       "why": "Не хватает to: *not to use*."
      }
     ],
     "other": "Запрет: not to + глагол.",
     "retry": {
      "q": "\"Don't eat near the computers!\" Mr Harris said to us. → Mr Harris told us ___ near the computers.",
      "answers": [
       "not to eat"
      ],
      "why": "Запрет → told us *not to* + глагол: not to eat.",
      "wrong": [
       {
        "a": [
         "don't eat",
         "do not eat"
        ],
        "why": "*don't* бывает только в прямой речи. При пересказе — *not to eat*."
       },
       {
        "a": [
         "to not eat"
        ],
        "why": "*not* ставим перед to: *not to eat*."
       },
       {
        "a": [
         "to eat"
        ],
        "why": "Учитель запретил, а не попросил: *not to eat*."
       },
       {
        "a": [
         "not eat"
        ],
        "why": "Не хватает to: *not to eat*."
       }
      ],
      "other": "Запрет: not to + глагол."
     }
    },
    {
     "q": "\"Please send me the photos,\" Grandma said to me. → Grandma asked me ___ her the photos.",
     "answers": [
      "to send"
     ],
     "why": "Просьба → asked me *to* + глагол: to send.",
     "wrong": [
      {
       "a": [
        "send"
       ],
       "why": "После asked me нужен *to*: to send."
      },
      {
       "a": [
        "sending"
       ],
       "why": "После asked me — *to* + глагол, а не -ing: to send."
      },
      {
       "a": [
        "not to send"
       ],
       "why": "Бабушка просила прислать, а не «не присылать»: *to send*."
      }
     ],
     "other": "Просьба: asked + кому + to + глагол.",
     "retry": {
      "q": "\"Please fix my printer,\" Mum said to Dad. → Mum asked Dad ___ her printer.",
      "answers": [
       "to fix"
      ],
      "why": "Просьба → asked Dad *to* + глагол: to fix.",
      "wrong": [
       {
        "a": [
         "fix"
        ],
        "why": "После asked Dad нужен *to*: to fix."
       },
       {
        "a": [
         "fixing"
        ],
        "why": "После asked Dad — *to* + глагол, а не -ing: to fix."
       },
       {
        "a": [
         "not to fix"
        ],
        "why": "Мама просила починить, а не «не чинить»: *to fix*."
       }
      ],
      "other": "Просьба: asked + кому + to + глагол."
     }
    },
    {
     "q": "\"Let's ask Mr Harris for help,\" Kate said. → Kate suggested ___ Mr Harris for help.",
     "answers": [
      "asking",
      "that we ask",
      "that we should ask",
      "we ask",
      "we should ask"
     ],
     "why": "«Давай…» → *suggested* + -ing: suggested asking (или that we (should) ask).",
     "wrong": [
      {
       "a": [
        "to ask"
       ],
       "why": "После suggest не ставят to. Нужно *asking*."
      },
      {
       "a": [
        "us to ask",
        "me to ask"
       ],
       "why": "После suggest не бывает «кому + to». Нужно *asking*."
      },
      {
       "a": [
        "ask"
       ],
       "why": "После suggested нужно -ing: *asking*."
      }
     ],
     "other": "suggest + -ing или suggest that + кто + (should) + глагол.",
     "retry": {
      "q": "\"Let's download the new app,\" said Mark. → Mark suggested ___ the new app.",
      "answers": [
       "downloading",
       "that we download",
       "that we should download",
       "we download",
       "we should download"
      ],
      "why": "«Давай…» → *suggested* + -ing: suggested downloading (или that we (should) download).",
      "wrong": [
       {
        "a": [
         "to download"
        ],
        "why": "После suggest не ставят to. Нужно *downloading*."
       },
       {
        "a": [
         "us to download",
         "me to download"
        ],
        "why": "После suggest не бывает «кому + to». Нужно *downloading*."
       },
       {
        "a": [
         "download"
        ],
        "why": "После suggested нужно -ing: *downloading*."
       }
      ],
      "other": "suggest + -ing или suggest that + кто + (should) + глагол."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Кружок робототехники",
   "hint": "Приказ — *told / ordered*, просьба — *asked / begged*, совет — *advised*: глагол + кому + *to* + глагол, запрет — *not to* + глагол. «Давай…» — *suggested* + -ing или *suggested that* + кто + (should) + глагол.",
   "items": [
    {
     "names": [
      "Kate",
      "Mark"
     ],
     "scene": "Марк рассказывает Кейт, как прошёл кружок робототехники.",
     "lines": [
      {
       "who": 0,
       "t": "How was the robotics club?"
      },
      {
       "who": 1,
       "t": "Great! Mr Harris told us ___ our robots by Friday.",
       "opts": [
        {
         "t": "to finish",
         "ok": true,
         "why": "Приказ → told us *to* + глагол."
        },
        {
         "t": "finish",
         "why": "После told us нужен *to*: to finish."
        }
       ]
      },
      {
       "who": 0,
       "t": "Is yours ready?"
      },
      {
       "who": 1,
       "t": "Not yet. It kept falling over, so I asked Mr Harris ___ me.",
       "opts": [
        {
         "t": "to help",
         "ok": true,
         "why": "Просьба → asked + кому + *to* + глагол."
        },
        {
         "t": "helping",
         "why": "После asked + кому — *to* + глагол, а не -ing: to help."
        }
       ]
      },
      {
       "who": 1,
       "t": "He advised me ___ such heavy batteries.",
       "opts": [
        {
         "t": "not to use",
         "ok": true,
         "why": "Совет «не делай» → advised me *not to* + глагол."
        },
        {
         "t": "don't use",
         "why": "*don't* бывает только в прямой речи. При пересказе — *not to use*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And does it work now?"
      },
      {
       "who": 1,
       "t": "Yes! And then he suggested ___ it at the science fair.",
       "opts": [
        {
         "t": "showing",
         "ok": true,
         "why": "«Давай…» → suggested + -ing: showing."
        },
        {
         "t": "me to show",
         "why": "После suggest не бывает «кому + to». Нужно *showing*."
        }
       ]
      }
     ],
     "why": "told / asked / advised + кому + (not) to + глагол; suggested + -ing.",
     "retry": {
      "names": [
       "Emma",
       "Dan"
      ],
      "scene": "Дэн рассказывает Эмме, как он собирал компьютер с дядей.",
      "lines": [
       {
        "who": 0,
        "t": "Did your uncle help you with the new computer?"
       },
       {
        "who": 1,
        "t": "Yes. First he told me ___ the cables carefully.",
        "opts": [
         {
          "t": "to check",
          "ok": true,
          "why": "Приказ → told me *to* + глагол."
         },
         {
          "t": "check",
          "why": "После told me нужен *to*: to check."
         }
        ]
       },
       {
        "who": 1,
        "t": "He ordered me ___ anything while it was plugged in.",
        "opts": [
         {
          "t": "not to touch",
          "ok": true,
          "why": "Запрет → ordered me *not to* + глагол."
         },
         {
          "t": "to not touch",
          "why": "*not* ставим перед to: *not to touch*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Sounds serious! Did it work?"
       },
       {
        "who": 1,
        "t": "Not at first. I begged him ___ a new fan for me.",
        "opts": [
         {
          "t": "to buy",
          "ok": true,
          "why": "Умоляет → begged + кому + *to* + глагол."
         },
         {
          "t": "buying",
          "why": "После begged + кому — *to* + глагол, а не -ing: to buy."
         }
        ]
       },
       {
        "who": 1,
        "t": "In the end he suggested ___ it to a repair shop.",
        "opts": [
         {
          "t": "taking",
          "ok": true,
          "why": "«Давай…» → suggested + -ing: taking."
         },
         {
          "t": "me to take",
          "why": "После suggest не бывает «кому + to». Нужно *taking*."
         }
        ]
       }
      ],
      "why": "told / ordered / begged + кому + (not) to + глагол; suggested + -ing."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Приказ, просьба или совет?",
   "say": "Каким глаголом ты перескажешь эти слова?",
   "hint": "Приказ — *told / ordered*, просьба — *asked / begged*, совет — *advised*: глагол + кому + *to* + глагол, запрет — *not to* + глагол. «Давай…» — *suggested* + -ing или *suggested that* + кто + (should) + глагол.",
   "items": [
    {
     "cols": [
      "told / ordered",
      "asked / begged",
      "advised"
     ],
     "why": "Приказ или запрет — told / ordered; просьба с please, Could you…? — asked / begged; совет (should, had better) — advised.",
     "cards": [
      {
       "t": "Switch off your computer!",
       "c": 0,
       "why": "Приказ → told me to switch off…"
      },
      {
       "t": "Don't touch the screen!",
       "c": 0,
       "why": "Запрет → told me not to touch…"
      },
      {
       "t": "Please lend me your pen.",
       "c": 1,
       "why": "Просьба с please → asked me to lend…"
      },
      {
       "t": "Could you help me, please?",
       "c": 1,
       "why": "Вежливая просьба → asked me to help…"
      },
      {
       "t": "You should take a break.",
       "c": 2,
       "why": "should — совет → advised me to take…"
      },
      {
       "t": "You'd better charge your phone.",
       "c": 2,
       "why": "had better — совет → advised me to charge…"
      }
     ],
     "retry": {
      "cols": [
       "told / ordered",
       "asked / begged",
       "advised"
      ],
      "why": "Приказ или запрет — told / ordered; просьба с please, Could you…? — asked / begged; совет (should, had better) — advised.",
      "cards": [
       {
        "t": "Close the window!",
        "c": 0,
        "why": "Приказ → told me to close…"
       },
       {
        "t": "Don't run in the corridor!",
        "c": 0,
        "why": "Запрет → told me not to run…"
       },
       {
        "t": "Please wait for me.",
        "c": 1,
        "why": "Просьба с please → asked me to wait…"
       },
       {
        "t": "Please, please don't go!",
        "c": 1,
        "why": "Умоляет → begged me not to go."
       },
       {
        "t": "You should see a doctor.",
        "c": 2,
        "why": "should — совет → advised me to see…"
       },
       {
        "t": "You'd better leave early.",
        "c": 2,
        "why": "had better — совет → advised me to leave…"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи",
   "say": "Перепиши в косвенной речи. Не забудь поменять местоимения.",
   "hint": "Приказ — *told / ordered*, просьба — *asked / begged*, совет — *advised*: глагол + кому + *to* + глагол, запрет — *not to* + глагол. «Давай…» — *suggested* + -ing или *suggested that* + кто + (should) + глагол.",
   "items": [
    {
     "src": "\"Don't open that email!\" Dad said to me.",
     "task": "Начни так: Dad told me …",
     "answers": [
      "Dad told me not to open that email."
     ],
     "why": "Запрет → told me *not to* + глагол.",
     "wrong": [
      {
       "a": [
        "Dad told me don't open that email.",
        "Dad told me do not open that email."
       ],
       "why": "*don't* бывает только в прямой речи. При пересказе — *not to open*."
      },
      {
       "a": [
        "Dad told me to not open that email."
       ],
       "why": "*not* ставим перед to: *not to open*."
      }
     ],
     "other": "told + кому + not to + глагол.",
     "retry": {
      "src": "\"Don't play games all night!\" Mum said to my brother.",
      "task": "Начни так: Mum told my brother …",
      "answers": [
       "Mum told my brother not to play games all night."
      ],
      "why": "Запрет → told my brother *not to* + глагол.",
      "wrong": [
       {
        "a": [
         "Mum told my brother don't play games all night.",
         "Mum told my brother do not play games all night."
        ],
        "why": "*don't* бывает только в прямой речи. При пересказе — *not to play*."
       },
       {
        "a": [
         "Mum told my brother to not play games all night."
        ],
        "why": "*not* ставим перед to: *not to play*."
       }
      ],
      "other": "told + кому + not to + глагол."
     }
    },
    {
     "src": "\"Please call me after school,\" Laura said to Mark.",
     "task": "Начни так: Laura asked Mark …",
     "answers": [
      "Laura asked Mark to call her after school."
     ],
     "why": "Просьба → asked Mark *to call*; please пропадает; me → *her* (Лора просит позвонить ей).",
     "wrong": [
      {
       "a": [
        "Laura asked Mark to call me after school."
       ],
       "why": "me меняется: Лора просила позвонить *ей* — her."
      },
      {
       "a": [
        "Laura asked Mark please to call her after school.",
        "Laura asked Mark to please call her after school."
       ],
       "why": "please при пересказе пропадает: asked Mark to call her."
      },
      {
       "a": [
        "Laura asked Mark call her after school."
       ],
       "why": "После asked Mark нужен *to*: to call."
      }
     ],
     "other": "asked + кому + to + глагол; please пропадает.",
     "retry": {
      "src": "\"Please wait for me,\" Kate said to Steve.",
      "task": "Начни так: Kate asked Steve …",
      "answers": [
       "Kate asked Steve to wait for her."
      ],
      "why": "Просьба → asked Steve *to wait*; please пропадает; me → *her*.",
      "wrong": [
       {
        "a": [
         "Kate asked Steve to wait for me."
        ],
        "why": "me меняется: Кейт просила подождать *её* — her."
       },
       {
        "a": [
         "Kate asked Steve please to wait for her.",
         "Kate asked Steve to please wait for her."
        ],
        "why": "please при пересказе пропадает: asked Steve to wait for her."
       },
       {
        "a": [
         "Kate asked Steve wait for her."
        ],
        "why": "После asked Steve нужен *to*: to wait."
       }
      ],
      "other": "asked + кому + to + глагол; please пропадает."
     }
    },
    {
     "src": "\"You should switch off your laptop at night,\" Mr Harris said to me.",
     "task": "Начни так: Mr Harris advised me …",
     "answers": [
      "Mr Harris advised me to switch off my laptop at night.",
      "Mr Harris advised me to switch my laptop off at night.",
      "Mr Harris advised me that I should switch off my laptop at night."
     ],
     "why": "Совет → advised me *to* + глагол; your → *my*.",
     "wrong": [
      {
       "a": [
        "Mr Harris advised me to switch off your laptop at night."
       ],
       "why": "your меняется: учитель советовал мне — *my* laptop."
      },
      {
       "a": [
        "Mr Harris advised me switch off my laptop at night."
       ],
       "why": "После advised me нужен *to*."
      }
     ],
     "other": "advised + кому + to + глагол.",
     "retry": {
      "src": "\"You should check your spelling,\" the teacher said to Emma.",
      "task": "Начни так: The teacher advised Emma …",
      "answers": [
       "The teacher advised Emma to check her spelling.",
       "The teacher advised Emma that she should check her spelling."
      ],
      "why": "Совет → advised Emma *to* + глагол; your → *her*.",
      "wrong": [
       {
        "a": [
         "The teacher advised Emma to check your spelling."
        ],
        "why": "your меняется: учитель советовал Эмме — *her* spelling."
       },
       {
        "a": [
         "The teacher advised Emma check her spelling."
        ],
        "why": "После advised Emma нужен *to*."
       }
      ],
      "other": "advised + кому + to + глагол."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "Приказ — *told / ordered*, просьба — *asked / begged*, совет — *advised*: глагол + кому + *to* + глагол, запрет — *not to* + глагол. «Давай…» — *suggested* + -ing или *suggested that* + кто + (should) + глагол.",
   "items": [
    {
     "s": "Steve told me don't use his password.",
     "bad": 3,
     "fix": [
      "not to"
     ],
     "why": "Запрет при пересказе — *not to* + глагол.",
     "wrong": [
      {
       "a": [
        "to not"
       ],
       "why": "*not* ставим перед to: *not to*."
      },
      {
       "a": [
        "do not"
       ],
       "why": "do not — тоже прямая речь. При пересказе — *not to*."
      }
     ],
     "pick": {
      "1": "told стоит правильно: это приказ-запрет.",
      "4": "use стоит правильно. Ошибка перед ним."
     },
     "retry": {
      "s": "The doctor told Dad don't sit at the computer all day.",
      "bad": 4,
      "fix": [
       "not to"
      ],
      "why": "Запрет при пересказе — *not to* + глагол.",
      "wrong": [
       {
        "a": [
         "to not"
        ],
        "why": "*not* ставим перед to: *not to*."
       },
       {
        "a": [
         "do not"
        ],
        "why": "do not — тоже прямая речь. При пересказе — *not to*."
       }
      ],
      "pick": {
       "2": "told стоит правильно: это совет-запрет врача.",
       "5": "sit стоит правильно. Ошибка перед ним."
      }
     }
    },
    {
     "s": "Mum suggested buy a new charger.",
     "bad": 2,
     "fix": [
      "buying"
     ],
     "why": "После suggested — -ing: suggested *buying*.",
     "wrong": [
      {
       "a": [
        "to buy"
       ],
       "why": "После suggest не ставят to: *buying*."
      },
      {
       "a": [
        "bought"
       ],
       "why": "После suggested — -ing: *buying*."
      }
     ],
     "pick": {
      "1": "suggested стоит правильно. Ошибка в следующем слове."
     },
     "retry": {
      "s": "Dan suggested meet at the computer club.",
      "bad": 2,
      "fix": [
       "meeting"
      ],
      "why": "После suggested — -ing: suggested *meeting*.",
      "wrong": [
       {
        "a": [
         "to meet"
        ],
        "why": "После suggest не ставят to: *meeting*."
       },
       {
        "a": [
         "met"
        ],
        "why": "После suggested — -ing: *meeting*."
       }
      ],
      "pick": {
       "1": "suggested стоит правильно. Ошибка в следующем слове."
      }
     }
    },
    {
     "s": "The teacher said us to save our work.",
     "bad": 2,
     "fix": [
      "told",
      "asked",
      "ordered"
     ],
     "why": "После said не ставят «кому + to». Нужно *told* (или asked, ordered) us to…",
     "wrong": [
      {
       "a": [
        "say",
        "says"
       ],
       "why": "После say тоже не ставят «кому + to»: *told* us to save."
      },
      {
       "a": [
        "suggested"
       ],
       "why": "После suggest не бывает «кому + to»: *told* us to save."
      }
     ],
     "pick": {
      "4": "to стоит правильно: told us *to* save. Ошибка раньше.",
      "3": "us стоит правильно — ошибка в глаголе перед ним."
     },
     "retry": {
      "s": "Laura said me to call her later.",
      "bad": 1,
      "fix": [
       "told",
       "asked"
      ],
      "why": "После said не ставят «кому + to». Нужно *asked* (или told) me to…",
      "wrong": [
       {
        "a": [
         "say",
         "says"
        ],
        "why": "После say тоже не ставят «кому + to»: *asked* me to call."
       },
       {
        "a": [
         "suggested"
        ],
        "why": "После suggest не бывает «кому + to»: *asked* me to call."
       }
      ],
      "pick": {
       "3": "to стоит правильно: asked me *to* call. Ошибка раньше.",
       "2": "me стоит правильно — ошибка в глаголе перед ним."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Приказ — *told / ordered*, просьба — *asked / begged*, совет — *advised*: глагол + кому + *to* + глагол, запрет — *not to* + глагол. «Давай…» — *suggested* + -ing или *suggested that* + кто + (should) + глагол.",
   "items": [
    {
     "ru": "Он попросил меня не трогать его телефон.",
     "words": [
      "he",
      "asked",
      "me",
      "not",
      "to",
      "touch",
      "his",
      "phone"
     ],
     "extra": [
      "don't"
     ],
     "answer": "He asked me not to touch his phone.",
     "why": "asked + кому + *not to* + глагол.",
     "extraWhy": {
      "don't": "don't бывает только в прямой речи. При пересказе — not to."
     },
     "other": "asked me not to + глагол.",
     "retry": {
      "ru": "Она попросила нас не шуметь.",
      "words": [
       "she",
       "asked",
       "us",
       "not",
       "to",
       "make",
       "a",
       "noise"
      ],
      "extra": [
       "don't"
      ],
      "answer": "She asked us not to make a noise.",
      "why": "asked + кому + *not to* + глагол.",
      "extraWhy": {
       "don't": "don't бывает только в прямой речи. При пересказе — not to."
      },
      "other": "asked us not to + глагол."
     }
    },
    {
     "ru": "Папа посоветовал мне купить новую клавиатуру.",
     "words": [
      "Dad",
      "advised",
      "me",
      "to",
      "buy",
      "a",
      "new",
      "keyboard"
     ],
     "extra": [
      "buying"
     ],
     "answer": "Dad advised me to buy a new keyboard.",
     "why": "advised + кому + *to* + глагол.",
     "extraWhy": {
      "buying": "После advised me — to + глагол, а не -ing."
     },
     "other": "advised me to + глагол.",
     "retry": {
      "ru": "Учитель посоветовал нам проверить ответы.",
      "words": [
       "the",
       "teacher",
       "advised",
       "us",
       "to",
       "check",
       "our",
       "answers"
      ],
      "extra": [
       "checking"
      ],
      "answer": "The teacher advised us to check our answers.",
      "why": "advised + кому + *to* + глагол.",
      "extraWhy": {
       "checking": "После advised us — to + глагол, а не -ing."
      },
      "other": "advised us to + глагол."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Приказ — *told / ordered*, просьба — *asked / begged*, совет — *advised*: глагол + кому + *to* + глагол, запрет — *not to* + глагол. «Давай…» — *suggested* + -ing или *suggested that* + кто + (should) + глагол.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "told / asked / advised / begged + кому + (not) to + глагол; suggested + -ing или that…",
     "rows": [
      {
       "s": "She told me to close the window.",
       "ok": true,
       "why": "told + кому + to + глагол. Верно.",
       "brief": "told me to…"
      },
      {
       "s": "He asked me don't be late.",
       "ok": false,
       "why": "При пересказе запрет — *not to*: He asked me not to be late.",
       "brief": "Нужно not to."
      },
      {
       "s": "Mum advised me to take an umbrella.",
       "ok": true,
       "why": "advised + кому + to + глагол. Верно.",
       "brief": "advised me to…"
      },
      {
       "s": "Tom suggested going to the cinema.",
       "ok": true,
       "why": "suggested + -ing. Верно.",
       "brief": "suggested + -ing."
      },
      {
       "s": "Ann suggested me to buy a tablet.",
       "ok": false,
       "why": "После suggest не бывает «кому + to»: Ann suggested buying a tablet.",
       "brief": "suggested + -ing."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "told / asked / advised / begged + кому + (not) to + глагол; suggested + -ing или that…",
      "rows": [
       {
        "s": "The coach ordered us to run faster.",
        "ok": true,
        "why": "ordered + кому + to + глагол. Верно.",
        "brief": "ordered us to…"
       },
       {
        "s": "Dad told me to not stay up late.",
        "ok": false,
        "why": "*not* ставим перед to: Dad told me not to stay up late.",
        "brief": "not перед to."
       },
       {
        "s": "My friend begged me to lend him my bike.",
        "ok": true,
        "why": "begged + кому + to + глагол. Верно.",
        "brief": "begged me to…"
       },
       {
        "s": "Kate suggested to meet at six.",
        "ok": false,
        "why": "После suggest не ставят to: Kate suggested meeting at six.",
        "brief": "suggested + -ing."
       },
       {
        "s": "Ben suggested that we should take the bus.",
        "ok": true,
        "why": "suggested that + кто + should + глагол. Верно.",
        "brief": "suggested that we should…"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Приказ — *told / ordered*, просьба — *asked / begged*, совет — *advised*: глагол + кому + *to* + глагол, запрет — *not to* + глагол. «Давай…» — *suggested* + -ing или *suggested that* + кто + (should) + глагол.",
   "items": [
    {
     "q": "Четыре пересказа построены по схеме «глагол + кому + to». Один — по-другому. Найди его.",
     "cards": [
      {
       "t": "told me to wait",
       "why": "Подходит: told + кому + to."
      },
      {
       "t": "asked me to wait",
       "why": "Подходит: asked + кому + to."
      },
      {
       "t": "advised me to wait",
       "why": "Подходит: advised + кому + to."
      },
      {
       "t": "begged me to wait",
       "why": "Подходит: begged + кому + to."
      },
      {
       "t": "suggested waiting",
       "ok": true,
       "why": "Лишнее: suggest — без «кому + to», после него -ing."
      }
     ],
     "why": "told / asked / advised / begged + кому + to; suggested + -ing.",
     "retry": {
      "q": "Четыре пересказа построены по схеме «глагол + кому + not to». Один — по-другому. Найди его.",
      "cards": [
       {
        "t": "ordered us not to run",
        "why": "Подходит: ordered + кому + not to."
       },
       {
        "t": "asked us not to run",
        "why": "Подходит: asked + кому + not to."
       },
       {
        "t": "begged us not to run",
        "why": "Подходит: begged + кому + not to."
       },
       {
        "t": "advised us not to run",
        "why": "Подходит: advised + кому + not to."
       },
       {
        "t": "suggested that we walk",
        "ok": true,
        "why": "Лишнее: suggest — без «кому + to», после него that + кто + глагол (или -ing)."
       }
      ],
      "why": "ordered / asked / begged / advised + кому + not to; suggested that…"
     }
    }
   ]
  }
 ]
};
