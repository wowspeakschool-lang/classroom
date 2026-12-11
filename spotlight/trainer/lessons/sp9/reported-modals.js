/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-reported-modals",
 "grade": 9,
 "group": "10+",
 "module": "Module 8 · Challenges",
 "topic": "Reported Speech",
 "title": "Reported Speech: can → could, may → might, must → had to",
 "memo": {
  "rule": "Пересказываем чужие слова после {b:said} / {b:told} (прошедшее время) — модальный глагол тоже «отступает» в прошлое.",
  "table": {
   "head": [
    "",
    "Сказали",
    "Пересказали"
   ],
   "rows": [
    [
     "{p:can}",
     "\"I {p:can} swim.\"",
     "He said he {o:could} swim.\nОн сказал, что умеет плавать."
    ],
    [
     "{p:can}\n(о будущем)",
     "\"I {p:can} help you tomorrow.\"",
     "She said she {o:would be able to} help me the next day.\nОна сказала, что сможет помочь мне на следующий день."
    ],
    [
     "{p:may}",
     "\"It {p:may} rain.\"",
     "The guide said it {o:might} rain.\nГид сказал, что может пойти дождь."
    ],
    [
     "{p:must}\n(надо)",
     "\"We {p:must} leave.\"",
     "They said they {o:had to} leave.\nОни сказали, что им надо уйти."
    ],
    [
     "{p:must}\n(наверное)",
     "\"He {p:must} be tired.\"",
     "She said he {g:must} be tired.\nОна сказала, что он, наверное, устал."
    ],
    [
     "{p:needn't}",
     "\"You {p:needn't} hurry.\"",
     "Mum said I {o:didn't need to} / {o:didn't have to} hurry.\nМама сказала, что мне не нужно спешить."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "The guide said we must to take a map.",
    "good": "The guide said we had to take a map.",
    "why": "После *must* не бывает *to*. «Надо было» — *had to*."
   },
   {
    "bad": "She said she can't come.",
    "good": "She said she couldn't come.",
    "why": "После *said* — *can* → *could*."
   },
   {
    "bad": "He said I needn't to bring a tent.",
    "good": "He said I didn't need to bring a tent.",
    "why": "*needn't* → *didn't need to* / *didn't have to*."
   }
  ],
  "remember": "{p:can} → {o:could}, {p:may} → {o:might}, {p:must} (надо) → {o:had to}, {p:needn't} → {o:didn't need to}. А {p:must} в значении «наверное» не меняется.",
  "note": "Если речь о будущем: can → {o:would be able to}, needn't → {o:wouldn't have to}. Если must значит «надо», его иногда оставляют: He said we {g:must} leave — тоже верно.",
  "examples": [
   {
    "en": "Sam said he could light a fire without matches.",
    "ru": "Сэм сказал, что умеет разжигать костёр без спичек."
   },
   {
    "en": "The instructor said we had to stay together.",
    "ru": "Инструктор сказал, что нам надо держаться вместе."
   },
   {
    "en": "Kate said the climbers must be exhausted.",
    "ru": "Кейт сказала, что альпинисты, наверное, без сил."
   },
   {
    "en": "Dad said I didn't need to bring a sleeping bag.",
    "ru": "Папа сказал, что мне не нужно брать спальник."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Кто что сказал?",
   "hint": "*can* → could, *may* → might, *must* (надо) → had to, *must* (наверное) → must, *needn't* → didn't need to / didn't have to.",
   "items": [
    {
     "pairs": [
      {
       "l": "Sam: \"I can climb this rock.\"",
       "r": "Sam said he could climb the rock.",
       "why": "*can* → *could*."
      },
      {
       "l": "Guide: \"It may rain tonight.\"",
       "r": "The guide said it might rain that night.",
       "why": "*may* → *might*."
      },
      {
       "l": "Instructor: \"You must take enough water.\"",
       "r": "The instructor said we had to take enough water.",
       "why": "*must* в значении «надо» → *had to*."
      },
      {
       "l": "Mia: \"You needn't bring a tent.\"",
       "r": "Mia said I didn't need to bring a tent.",
       "why": "*needn't* → *didn't need to*."
      },
      {
       "l": "Kate: \"He must be exhausted.\"",
       "r": "Kate said he must be exhausted.",
       "why": "*must* здесь значит «наверное» — он не меняется."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Ann: \"I can't swim very well.\"",
        "r": "Ann said she couldn't swim very well.",
        "why": "*can't* → *couldn't*."
       },
       {
        "l": "Guide: \"We may see some bears.\"",
        "r": "The guide said they might see some bears.",
        "why": "*may* → *might*."
       },
       {
        "l": "Dad: \"I must call the rescue team.\"",
        "r": "Dad said he had to call the rescue team.",
        "why": "*must* в значении «надо» → *had to*."
       },
       {
        "l": "Mum: \"You needn't worry.\"",
        "r": "Mum said I didn't have to worry.",
        "why": "*needn't* → *didn't have to*."
       },
       {
        "l": "Leo: \"That must be our camp!\"",
        "r": "Leo said that must be their camp.",
        "why": "*must* здесь значит «наверное» — он не меняется."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Подумай, что значит глагол: *may* «может быть» → might; *must* «надо» → had to; *must* «наверное» → must.",
   "items": [
    {
     "q": "\"We may get lost in the forest,\" said Tom. → Tom said they ___ get lost in the forest.",
     "opts": [
      {
       "t": "might",
       "ok": true,
       "why": "*may* («может быть») после said → *might*."
      },
      {
       "t": "must",
       "why": "*must* значит «наверное» или «надо». А Том сказал «может быть» — *may* → *might*."
      },
      {
       "t": "had to",
       "why": "*had to* — «надо было». А Том говорил о возможности: *may* → *might*."
      }
     ],
     "retry": {
      "q": "\"It may snow tomorrow,\" said the guide. → The guide said it ___ snow the next day.",
      "opts": [
       {
        "t": "might",
        "ok": true,
        "why": "*may* («может быть») после said → *might*."
       },
       {
        "t": "must",
        "why": "*must* значит «наверное» или «надо». А гид сказал «может быть» — *may* → *might*."
       },
       {
        "t": "had to",
        "why": "*had to* — «надо было». А гид говорил о возможности: *may* → *might*."
       }
      ]
     }
    },
    {
     "q": "\"You must be very tired after the climb,\" Mum said to me. → Mum said I ___ be very tired after the climb.",
     "opts": [
      {
       "t": "must",
       "ok": true,
       "why": "Мама не приказывает, а *предполагает*: «ты, наверное, устал». Такой *must* не меняется."
      },
      {
       "t": "had to",
       "why": "*had to* значило бы «был обязан устать». А мама предполагает — «наверное»: *must* остаётся."
      },
      {
       "t": "can",
       "why": "*can* — «могу, умею», это другой смысл. И после said он стал бы could. Здесь «наверное» — *must*."
      }
     ],
     "retry": {
      "q": "\"The guide must be at the camp already,\" said Ben. → Ben said the guide ___ be at the camp already.",
      "opts": [
       {
        "t": "must",
        "ok": true,
        "why": "Бен *предполагает*: «гид, наверное, уже в лагере». Такой *must* не меняется."
       },
       {
        "t": "had to",
        "why": "*had to* значило бы «гид был обязан». А Бен предполагает — «наверное»: *must* остаётся."
       },
       {
        "t": "can",
        "why": "*can* — «может, умеет», это другой смысл. И после said он стал бы could. Здесь «наверное» — *must*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что сказал инструктор?",
   "hint": "После said: *must* (надо) → had to, *needn't* → didn't need to, *may* → might, *can* → could.",
   "items": [
    {
     "names": [
      "Kate",
      "Sam"
     ],
     "scene": "Сэм пропустил собрание перед походом. Кейт пересказывает, что говорил инструктор мистер Грант.",
     "lines": [
      {
       "who": 1,
       "t": "So what did Mr Grant say about the trip?"
      },
      {
       "who": 0,
       "t": "He said we ___ take a compass and a torch.",
       "opts": [
        {
         "t": "had to",
         "ok": true,
         "why": "«Надо» в прошлом — *had to*."
        },
        {
         "t": "must to",
         "why": "После *must* никогда не ставят *to*. Правильно: *had to*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Did he say anything about tents?"
      },
      {
       "who": 0,
       "t": "Yes. He said we ___ bring tents. There are huts at the camp.",
       "opts": [
        {
         "t": "didn't need to",
         "ok": true,
         "why": "*needn't* → *didn't need to*: «не нужно было»."
        },
        {
         "t": "needn't to",
         "why": "После *needn't* не ставят *to*. В пересказе — *didn't need to*."
        }
       ]
      },
      {
       "who": 1,
       "t": "What about the weather?"
      },
      {
       "who": 0,
       "t": "He said it ___ rain on Saturday, so we should pack raincoats.",
       "opts": [
        {
         "t": "might",
         "ok": true,
         "why": "«Может пойти дождь» — *may* → *might*."
        },
        {
         "t": "had to",
         "why": "*had to* — «надо было», а дождь «может пойти»: *might*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great. And can my sister come too?"
      },
      {
       "who": 0,
       "t": "He said she ___ join us if she was over twelve.",
       "opts": [
        {
         "t": "could",
         "ok": true,
         "why": "Разрешение *can* → *could*."
        },
        {
         "t": "must",
         "why": "*must* — «должна» или «наверное». Мистер Грант разрешил: *can* → *could*."
        }
       ]
      }
     ],
     "why": "can → could, may → might, must (надо) → had to, needn't → didn't need to.",
     "retry": {
      "names": [
       "Mia",
       "Leo"
      ],
      "scene": "Лео пропустил инструктаж перед сплавом по реке. Мия пересказывает, что говорила инструктор.",
      "lines": [
       {
        "who": 1,
        "t": "What did the instructor tell you?"
       },
       {
        "who": 0,
        "t": "She said we ___ wear helmets all the time.",
        "opts": [
         {
          "t": "had to",
          "ok": true,
          "why": "«Надо» в прошлом — *had to*."
         },
         {
          "t": "must to",
          "why": "После *must* никогда не ставят *to*. Правильно: *had to*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Do we need wetsuits?"
       },
       {
        "who": 0,
        "t": "She said we ___ bring them. The centre gives them to everyone.",
        "opts": [
         {
          "t": "didn't have to",
          "ok": true,
          "why": "*needn't* → *didn't have to*: «не нужно было»."
         },
         {
          "t": "hadn't to",
          "why": "Так не говорят. Отрицание от had to — *didn't have to*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Is the river dangerous?"
       },
       {
        "who": 0,
        "t": "She said it ___ be dangerous after heavy rain.",
        "opts": [
         {
          "t": "might",
          "ok": true,
          "why": "«Может быть опасной» — *may* → *might*."
         },
         {
          "t": "had to",
          "why": "*had to* — «надо было», а река «может быть» опасной: *might*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I'm a beginner. Is that a problem?"
       },
       {
        "who": 0,
        "t": "No, she said beginners ___ go on the easy part of the river.",
        "opts": [
         {
          "t": "could",
          "ok": true,
          "why": "Разрешение *can* → *could*."
         },
         {
          "t": "must",
          "why": "*must* — «должны» или «наверное». Инструктор разрешила: *can* → *could*."
         }
        ]
       }
      ],
      "why": "can → could, may → might, must (надо) → had to, needn't → didn't have to."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "hint": "После said *can* → could. Если речь о будущем, можно и *would be able to*.",
   "items": [
    {
     "q": "\"I can carry the heavy bag,\" said Jack. → Jack said he ___ carry the heavy bag.",
     "answers": [
      "could"
     ],
     "why": "После said *can* → *could*.",
     "wrong": [
      {
       "a": [
        "can"
       ],
       "why": "После *said* глагол сдвигается в прошлое: *can* → *could*."
      },
      {
       "a": [
        "was able"
       ],
       "why": "Не хватает *to*. Проще всего — *could*."
      }
     ],
     "other": "Впиши одно слово: прошедшая форма от can.",
     "retry": {
      "q": "\"We can't find the path,\" the boys said. → The boys said they ___ find the path.",
      "answers": [
       "couldn't",
       "could not"
      ],
      "why": "После said *can't* → *couldn't*.",
      "wrong": [
       {
        "a": [
         "can't",
         "cannot",
         "can not"
        ],
        "why": "После *said* глагол сдвигается в прошлое: *can't* → *couldn't*."
       },
       {
        "a": [
         "didn't can"
        ],
        "why": "У can нет формы с did. Правильно: *couldn't*."
       }
      ],
      "other": "Впиши прошедшую форму от can't."
     }
    },
    {
     "q": "\"I can help you next week,\" said Emma. → Emma said she ___ help me the following week.",
     "answers": [
      "would be able to",
      "could",
      "'d be able to"
     ],
     "why": "Речь о будущем: *can* → *would be able to* (или *could*).",
     "wrong": [
      {
       "a": [
        "can"
       ],
       "why": "После *said* *can* сдвигается: *would be able to* или *could*."
      },
      {
       "a": [
        "will be able to"
       ],
       "why": "После said *will* → *would*: *would be able to*."
      }
     ],
     "other": "Подойдёт could или would be able to.",
     "retry": {
      "q": "\"You can see the mountains tomorrow,\" said the guide. → The guide said we ___ see the mountains the next day.",
      "answers": [
       "would be able to",
       "could",
       "'d be able to"
      ],
      "why": "Речь о будущем: *can* → *would be able to* (или *could*).",
      "wrong": [
       {
        "a": [
         "can"
        ],
        "why": "После *said* *can* сдвигается: *would be able to* или *could*."
       },
       {
        "a": [
         "will be able to"
        ],
        "why": "После said *will* → *would*: *would be able to*."
       }
      ],
      "other": "Подойдёт could или would be able to."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "must — «надо» или «наверное»?",
   "hint": "Если must — правило, обязанность, это «надо» → *had to*. Если must — догадка («наверное»), он не меняется.",
   "items": [
    {
     "cols": [
      "→ had to (надо)",
      "→ must (наверное)"
     ],
     "cards": [
      {
       "t": "\"You must wear a helmet.\"",
       "c": 0,
       "why": "Правило, обязанность — «надо»: *had to*."
      },
      {
       "t": "\"She must be lost.\"",
       "c": 1,
       "why": "Догадка — «наверное, заблудилась»: *must* остаётся."
      },
      {
       "t": "\"We must leave at six.\"",
       "c": 0,
       "why": "Обязанность — «надо уйти»: *had to*."
      },
      {
       "t": "\"They must be at home now.\"",
       "c": 1,
       "why": "Догадка — «наверное, дома»: *must* остаётся."
      },
      {
       "t": "\"I must finish my project.\"",
       "c": 0,
       "why": "Обязанность — «надо закончить»: *had to*."
      },
      {
       "t": "\"That must be the guide.\"",
       "c": 1,
       "why": "Догадка — «наверное, это гид»: *must* остаётся."
      }
     ],
     "why": "«Надо» → had to; «наверное» → must без изменений.",
     "retry": {
      "cols": [
       "→ had to (надо)",
       "→ must (наверное)"
      ],
      "cards": [
       {
        "t": "\"You must stay on the path.\"",
        "c": 0,
        "why": "Правило — «надо»: *had to*."
       },
       {
        "t": "\"He must be hungry.\"",
        "c": 1,
        "why": "Догадка — «наверное, голоден»: *must* остаётся."
       },
       {
        "t": "\"I must phone my parents.\"",
        "c": 0,
        "why": "Обязанность — «надо позвонить»: *had to*."
       },
       {
        "t": "\"This must be the right way.\"",
        "c": 1,
        "why": "Догадка — «наверное, правильная дорога»: *must* остаётся."
       },
       {
        "t": "\"We must be back by nine.\"",
        "c": 0,
        "why": "Обязанность — «надо вернуться»: *had to*."
       },
       {
        "t": "\"You must be Tom's brother.\"",
        "c": 1,
        "why": "Догадка — «вы, наверное, брат Тома»: *must* остаётся."
       }
      ],
      "why": "«Надо» → had to; «наверное» → must без изменений."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи",
   "hint": "*needn't* в пересказе → *didn't need to* / *didn't have to*. Если речь о будущем — можно *wouldn't have to*.",
   "items": [
    {
     "src": "\"You needn't take a sleeping bag,\" Mr Grant told us.",
     "task": "Перескажи: Mr Grant told us …",
     "answers": [
      "Mr Grant told us that we didn't need to take a sleeping bag.",
      "Mr Grant told us that we didn't have to take a sleeping bag.",
      "Mr Grant told us that we did not need to take a sleeping bag.",
      "Mr Grant told us that we did not have to take a sleeping bag.",
      "Mr Grant told us we didn't need to take a sleeping bag.",
      "Mr Grant told us we didn't have to take a sleeping bag.",
      "Mr Grant told us we did not need to take a sleeping bag.",
      "Mr Grant told us we did not have to take a sleeping bag."
     ],
     "why": "*needn't* → *didn't need to* / *didn't have to*; *you* → *we*.",
     "wrong": [
      {
       "a": [
        "Mr Grant told us that we needn't to take a sleeping bag.",
        "Mr Grant told us we needn't to take a sleeping bag."
       ],
       "why": "После *needn't* не ставят *to*. В пересказе — *didn't need to*."
      },
      {
       "a": [
        "Mr Grant told us that we needn't take a sleeping bag.",
        "Mr Grant told us we needn't take a sleeping bag."
       ],
       "why": "В этом уроке тренируем сдвиг: *needn't* → *didn't need to* / *didn't have to*."
      },
      {
       "a": [
        "Mr Grant told us that you didn't need to take a sleeping bag.",
        "Mr Grant told us that you didn't have to take a sleeping bag.",
        "Mr Grant told us you didn't need to take a sleeping bag.",
        "Mr Grant told us you didn't have to take a sleeping bag."
       ],
       "why": "Он говорил *нам*: you → *we*."
      }
     ],
     "other": "Начни: Mr Grant told us we didn't need to …",
     "retry": {
      "src": "\"You needn't pay for the map,\" the guide told me.",
      "task": "Перескажи: The guide told me …",
      "answers": [
       "The guide told me that I didn't need to pay for the map.",
       "The guide told me that I didn't have to pay for the map.",
       "The guide told me that I did not need to pay for the map.",
       "The guide told me that I did not have to pay for the map.",
       "The guide told me I didn't need to pay for the map.",
       "The guide told me I didn't have to pay for the map.",
       "The guide told me I did not need to pay for the map.",
       "The guide told me I did not have to pay for the map."
      ],
      "why": "*needn't* → *didn't need to* / *didn't have to*; *you* → *I*.",
      "wrong": [
       {
        "a": [
         "The guide told me that I needn't to pay for the map.",
         "The guide told me I needn't to pay for the map."
        ],
        "why": "После *needn't* не ставят *to*. В пересказе — *didn't need to*."
       },
       {
        "a": [
         "The guide told me that I needn't pay for the map.",
         "The guide told me I needn't pay for the map."
        ],
        "why": "В этом уроке тренируем сдвиг: *needn't* → *didn't need to* / *didn't have to*."
       },
       {
        "a": [
         "The guide told me that you didn't need to pay for the map.",
         "The guide told me that you didn't have to pay for the map.",
         "The guide told me you didn't need to pay for the map.",
         "The guide told me you didn't have to pay for the map."
        ],
        "why": "Гид говорил *мне*: you → *I*."
       }
      ],
      "other": "Начни: The guide told me I didn't need to …"
     }
    },
    {
     "src": "\"We needn't get up early tomorrow,\" said Lucy.",
     "task": "Перескажи: Lucy said they …",
     "answers": [
      "Lucy said that they wouldn't have to get up early the next day.",
      "Lucy said that they wouldn't have to get up early the following day.",
      "Lucy said that they would not have to get up early the next day.",
      "Lucy said that they would not have to get up early the following day.",
      "Lucy said that they didn't need to get up early the next day.",
      "Lucy said that they didn't need to get up early the following day.",
      "Lucy said that they didn't have to get up early the next day.",
      "Lucy said that they didn't have to get up early the following day.",
      "Lucy said they wouldn't have to get up early the next day.",
      "Lucy said they wouldn't have to get up early the following day.",
      "Lucy said they would not have to get up early the next day.",
      "Lucy said they would not have to get up early the following day.",
      "Lucy said they didn't need to get up early the next day.",
      "Lucy said they didn't need to get up early the following day.",
      "Lucy said they didn't have to get up early the next day.",
      "Lucy said they didn't have to get up early the following day."
     ],
     "why": "Речь о будущем: *needn't* → *wouldn't have to*; *tomorrow* → *the next day*.",
     "wrong": [
      {
       "a": [
        "Lucy said that they wouldn't have to get up early tomorrow.",
        "Lucy said that they didn't need to get up early tomorrow.",
        "Lucy said that they didn't have to get up early tomorrow.",
        "Lucy said they wouldn't have to get up early tomorrow.",
        "Lucy said they didn't need to get up early tomorrow.",
        "Lucy said they didn't have to get up early tomorrow."
       ],
       "why": "*tomorrow* в пересказе → *the next day*."
      },
      {
       "a": [
        "Lucy said that they needn't to get up early the next day.",
        "Lucy said they needn't to get up early the next day."
       ],
       "why": "После *needn't* не ставят *to*. Здесь — *wouldn't have to*."
      }
     ],
     "other": "Начни: Lucy said they wouldn't have to … И не забудь заменить tomorrow.",
     "retry": {
      "src": "\"You needn't do the test tomorrow,\" the teacher said to us.",
      "task": "Перескажи: The teacher said we …",
      "answers": [
       "The teacher said that we wouldn't have to do the test the next day.",
       "The teacher said that we wouldn't have to do the test the following day.",
       "The teacher said that we would not have to do the test the next day.",
       "The teacher said that we would not have to do the test the following day.",
       "The teacher said that we didn't need to do the test the next day.",
       "The teacher said that we didn't need to do the test the following day.",
       "The teacher said that we didn't have to do the test the next day.",
       "The teacher said that we didn't have to do the test the following day.",
       "The teacher said we wouldn't have to do the test the next day.",
       "The teacher said we wouldn't have to do the test the following day.",
       "The teacher said we would not have to do the test the next day.",
       "The teacher said we would not have to do the test the following day.",
       "The teacher said we didn't need to do the test the next day.",
       "The teacher said we didn't need to do the test the following day.",
       "The teacher said we didn't have to do the test the next day.",
       "The teacher said we didn't have to do the test the following day."
      ],
      "why": "Речь о будущем: *needn't* → *wouldn't have to*; *tomorrow* → *the next day*.",
      "wrong": [
       {
        "a": [
         "The teacher said that we wouldn't have to do the test tomorrow.",
         "The teacher said that we didn't need to do the test tomorrow.",
         "The teacher said that we didn't have to do the test tomorrow.",
         "The teacher said we wouldn't have to do the test tomorrow.",
         "The teacher said we didn't need to do the test tomorrow.",
         "The teacher said we didn't have to do the test tomorrow."
        ],
        "why": "*tomorrow* в пересказе → *the next day*."
       },
       {
        "a": [
         "The teacher said that we needn't to do the test the next day.",
         "The teacher said we needn't to do the test the next day."
        ],
        "why": "После *needn't* не ставят *to*. Здесь — *wouldn't have to*."
       }
      ],
      "other": "Начни: The teacher said we wouldn't have to … И не забудь заменить tomorrow."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Сафари и скалолазание",
   "hint": "Ищи прошедшие формы: could (из can), might (из may), had (to) (из must «надо»). *must* «наверное» не меняется.",
   "items": [
    {
     "task": "Нажми на все слова, которые в пересказе появились вместо can, may и must «надо».",
     "text": "Our guide said we had to stay together. He said we might see wild animals, but we could take photos from the jeep. He also said the driver must be very experienced, because the road was so dangerous.",
     "ok": [
      4,
      11,
      17
     ],
     "notes": {
      "28": "*must* здесь значит «наверное» (догадка) — он не меняется, его не заменяли.",
      "5": "*to* — часть *had to*, но нажимать нужно только *had*."
     },
     "why": "*had to* ← must («надо»), *might* ← may, *could* ← can. А *must be very experienced* — догадка, must остался.",
     "retry": {
      "task": "Нажми на все слова, которые в пересказе появились вместо can, may и must «надо».",
      "text": "The instructor said we had to check our ropes. She said it might be windy at the top, but we could stop for a rest at any time. She said Tom must be the strongest climber in the group, because he was carrying two bags.",
      "ok": [
       4,
       12,
       20
      ],
      "notes": {
       "31": "*must* здесь значит «наверное» (догадка) — он не меняется, его не заменяли.",
       "5": "*to* — часть *had to*, но нажимать нужно только *had*."
      },
      "why": "*had to* ← must («надо»), *might* ← may, *could* ← can. А *must be the strongest* — догадка, must остался."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После said модальный глагол сдвигается: must (надо) → had to, can → could. После must никогда нет to.",
   "items": [
    {
     "s": "The coach said we must to train every day.",
     "bad": 4,
     "fix": [
      "had"
     ],
     "why": "После *must* не ставят *to*. «Надо было» в пересказе — *had to*: we had to train.",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "*have to* — настоящее время. После said нужен сдвиг: *had to*."
      }
     ],
     "pick": {
      "2": "*said* — верно. Ошибка в модальном глаголе.",
      "5": "Можно было бы просто убрать *to* (we must train), но в пересказе сдвигаем: *must* → *had*, и тогда *to* на месте."
     },
     "retry": {
      "s": "The teacher said we must to bring our own lunch.",
      "bad": 4,
      "fix": [
       "had"
      ],
      "why": "После *must* не ставят *to*. «Надо было» в пересказе — *had to*: we had to bring.",
      "wrong": [
       {
        "a": [
         "have"
        ],
        "why": "*have to* — настоящее время. После said нужен сдвиг: *had to*."
       }
      ],
      "pick": {
       "2": "*said* — верно. Ошибка в модальном глаголе.",
       "5": "Можно было бы просто убрать *to* (we must bring), но в пересказе сдвигаем: *must* → *had*, и тогда *to* на месте."
      }
     }
    },
    {
     "s": "Jenny said she can't come to the camp because she was ill.",
     "bad": 3,
     "fix": [
      "couldn't",
      "could not"
     ],
     "why": "После said *can't* → *couldn't*.",
     "wrong": [
      {
       "a": [
        "cannot"
       ],
       "why": "Это та же форма настоящего времени. Нужен сдвиг: *couldn't*."
      }
     ],
     "pick": {
      "10": "*was* — верно, здесь сдвиг уже есть. Ошибка раньше."
     },
     "retry": {
      "s": "Mark said he can climb that rock without a rope.",
      "bad": 3,
      "fix": [
       "could"
      ],
      "why": "После said *can* → *could*.",
      "wrong": [
       {
        "a": [
         "may"
        ],
        "why": "*may* — «может быть», другой смысл. Нужен сдвиг от can: *could*."
       }
      ],
      "pick": {
       "1": "*said* — верно. Ошибка дальше."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь: сдвинулся ли модальный глагол и нет ли лишнего *to* после must / needn't / might.",
   "items": [
    {
     "q": "Правильно ли составлен пересказ?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Ann said she could speak three languages.",
       "ok": true,
       "why": "Всё верно: *can* → *could*.",
       "brief": "can → could."
      },
      {
       "s": "The guide said we must to stay on the path.",
       "ok": false,
       "why": "После *must* не ставят *to*. Правильно: *had to stay*.",
       "brief": "had to stay."
      },
      {
       "s": "Tom said the box must be empty because it was so light.",
       "ok": true,
       "why": "Всё верно: *must* — догадка («наверное»), не меняется.",
       "brief": "must «наверное» — как было."
      },
      {
       "s": "Dad said I didn't have to wash the dishes.",
       "ok": true,
       "why": "Всё верно: *needn't* → *didn't have to*.",
       "brief": "needn't → didn't have to."
      },
      {
       "s": "Kate said she might came to the party.",
       "ok": false,
       "why": "После *might* — глагол без окончаний: *might come*.",
       "brief": "might come."
      },
      {
       "s": "The coach said we needn't to wear our uniforms.",
       "ok": false,
       "why": "После *needn't* не ставят *to*. В пересказе лучше *didn't need to wear*.",
       "brief": "didn't need to wear."
      }
     ],
     "why": "can → could, may → might, must (надо) → had to, needn't → didn't need to; после модальных — глагол без to.",
     "retry": {
      "q": "Правильно ли составлен пересказ?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Max said he couldn't find his compass.",
        "ok": true,
        "why": "Всё верно: *can't* → *couldn't*.",
        "brief": "can't → couldn't."
       },
       {
        "s": "The doctor said I must to stay in bed.",
        "ok": false,
        "why": "После *must* не ставят *to*. Правильно: *had to stay*.",
        "brief": "had to stay."
       },
       {
        "s": "Lily said the boys must be very cold.",
        "ok": true,
        "why": "Всё верно: *must* — догадка («наверное»), не меняется.",
        "brief": "must «наверное» — как было."
       },
       {
        "s": "Mum said we didn't need to hurry.",
        "ok": true,
        "why": "Всё верно: *needn't* → *didn't need to*.",
        "brief": "needn't → didn't need to."
       },
       {
        "s": "The guide said it might to snow.",
        "ok": false,
        "why": "После *might* не ставят *to*: *might snow*.",
        "brief": "might snow."
       },
       {
        "s": "Ben said he can't swim when he was five.",
        "ok": false,
        "why": "После said — *couldn't*: he couldn't swim.",
        "brief": "couldn't swim."
       }
      ],
      "why": "can → could, may → might, must (надо) → had to, needn't → didn't need to; после модальных — глагол без to."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "*needn't* → *didn't need to*; *may* → *might*. Одно слово лишнее.",
   "items": [
    {
     "ru": "Инструктор сказал, что нам не нужно брать еду.",
     "words": [
      "the",
      "instructor",
      "said",
      "we",
      "didn't",
      "need",
      "to",
      "bring",
      "any",
      "food"
     ],
     "extra": [
      "needn't"
     ],
     "answer": "The instructor said we didn't need to bring any food.",
     "why": "*needn't* в пересказе → *didn't need to*.",
     "extraWhy": {
      "needn't": "*needn't* в пересказе сдвигается: *didn't need to*. И после needn't не бывает to."
     },
     "wrong": [],
     "other": "Начни: The instructor said we …",
     "retry": {
      "ru": "Гид сказал, что мы, возможно, увидим орлов.",
      "words": [
       "the",
       "guide",
       "said",
       "we",
       "might",
       "see",
       "eagles"
      ],
      "extra": [
       "may"
      ],
      "answer": "The guide said we might see eagles.",
      "why": "«Возможно» — *may*, после said → *might*.",
      "extraWhy": {
       "may": "После *said* *may* сдвигается в *might*."
      },
      "wrong": [],
      "other": "Начни: The guide said we …"
     }
    }
   ]
  }
 ]
};
