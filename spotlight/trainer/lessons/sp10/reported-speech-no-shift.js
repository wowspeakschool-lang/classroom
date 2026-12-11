/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-reported-speech-no-shift",
 "grade": 10,
 "group": "10+",
 "module": "Module 8 · Technology",
 "topic": "Reported Speech",
 "title": "Reported Speech без шага назад: He says he is…; water boils at 100°C",
 "memo": {
  "rule": "Обычно в пересказе время делает шаг назад. Но иногда оно {g:не меняется}: когда пересказываем словом *says* (сейчас), когда это правда *всегда* и когда в словах уже есть «бы» (if, wish).",
  "table": {
   "head": [
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "Вводим словом\n{g:says / has said}",
     "\"I {b:am} hungry.\"\nHe {g:says} he {b:is} hungry.\nОн говорит, что голоден."
    ],
    [
     "Это правда\n*всегда*",
     "\"Water {b:boils} at 100°C.\"\nThe teacher said water {b:boils} at 100°C.\nУчитель сказал, что вода кипит при 100°C."
    ],
    [
     "«Бы»: if\n2-го и 3-го типа",
     "\"If I {b:had} a robot, I {b:would} relax.\"\nTom said if he {b:had} a robot, he {b:would} relax.\nТом сказал, что, будь у него робот, он бы отдыхал."
    ],
    [
     "После {b:wish}",
     "\"I wish I {b:knew} the answer.\"\nShe said she wished she {b:knew} the answer.\nОна сказала, что жалеет, что не знает ответа."
    ]
   ]
  },
  "tables": [
   {
    "title": "Сравни",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{o:said}\nдавно",
      "Last year Tom said he {o:was} twelve.\nВ прошлом году Том сказал, что ему двенадцать."
     ],
     [
      "{g:says}\nсейчас",
      "Tom says he {b:is} thirteen.\nТом говорит, что ему тринадцать."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Mum says she was busy right now.",
    "good": "Mum says she is busy right now.",
    "why": "*says* — сейчас: время не сдвигаем."
   },
   {
    "bad": "The teacher said light had travelled faster than sound.",
    "good": "The teacher said light travels faster than sound.",
    "why": "Это правда всегда — шаг назад не нужен."
   },
   {
    "bad": "Ann said if she had had a dog, she would walk it.",
    "good": "Ann said if she had a dog, she would walk it.",
    "why": "If 2-го типа в пересказе не меняется."
   }
  ],
  "remember": "Шаг назад делаем, только когда пересказываем через *said* то, что могло измениться. {g:says / has said}, вечные истины, if 2–3 и wish — время {g:не трогаем}. Сам глагол wish всё равно меняется: said she {o:wished}.",
  "note": "Если пересказываем сразу и это всё ещё правда, можно и так, и так: She said she *likes* / *liked* my phone. Про вечные истины шаг назад тоже допустим (said water boiled), но лучше не менять.",
  "examples": [
   {
    "en": "\"I'm bored,\" says Ben. → Ben says he is bored.",
    "ru": "Бен говорит, что ему скучно."
   },
   {
    "en": "Our teacher said that the Earth goes round the Sun.",
    "ru": "Учитель сказал, что Земля вращается вокруг Солнца."
   },
   {
    "en": "Sam said that if he had a 3D printer, he would make his own toys.",
    "ru": "Сэм сказал, что, будь у него 3D-принтер, он делал бы игрушки сам."
   },
   {
    "en": "Lucy said she wished she could fly.",
    "ru": "Люси сказала, что ей хотелось бы уметь летать."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Менять или не менять?",
   "hint": "says — время не меняется. Вечная истина — не меняется. If 2-го и 3-го типа — не меняется.",
   "items": [
    {
     "q": "\"I'm really busy,\" says Mum. → Mum says she ___ really busy.",
     "opts": [
      {
       "t": "is",
       "ok": true,
       "why": "*says* — пересказываем сейчас, мама занята сейчас: время не меняется — *is*."
      },
      {
       "t": "was",
       "why": "Шаг назад делают после *said*. После *says* время не меняется: *is*."
      },
      {
       "t": "had been",
       "why": "После *says* время не меняется: *is*. Had been — «была занята раньше»."
      }
     ],
     "retry": {
      "q": "\"The Wi-Fi doesn't work,\" says Dad. → Dad says the Wi-Fi ___.",
      "opts": [
       {
        "t": "doesn't work",
        "ok": true,
        "why": "*says* — пересказываем сейчас: время не меняется — *doesn't work*."
       },
       {
        "t": "didn't work",
        "why": "Шаг назад делают после *said*. После *says* время не меняется: *doesn't work*."
       },
       {
        "t": "hadn't worked",
        "why": "После *says* время не меняется: *doesn't work*."
       }
      ]
     }
    },
    {
     "q": "\"Water boils at 100°C,\" said the teacher. → The teacher said water ___ at 100°C.",
     "opts": [
      {
       "t": "boils",
       "ok": true,
       "why": "Это правда всегда — время можно не менять: *boils*."
      },
      {
       "t": "had boiled",
       "why": "had boiled — «вскипела когда-то раньше». А это закон природы — *boils*."
      },
      {
       "t": "will boil",
       "why": "*will* после said стало бы would. А закон природы просто оставляем: *boils*."
      }
     ],
     "retry": {
      "q": "\"Light travels faster than sound,\" said our physics teacher. → Our physics teacher said light ___ faster than sound.",
      "opts": [
       {
        "t": "travels",
        "ok": true,
        "why": "Это правда всегда — время можно не менять: *travels*."
       },
       {
        "t": "had travelled",
        "why": "had travelled — «двигался когда-то раньше». А это закон природы — *travels*."
       },
       {
        "t": "will travel",
        "why": "*will* после said стало бы would. А закон природы просто оставляем: *travels*."
       }
      ]
     }
    },
    {
     "q": "\"If I had a 3D printer, I would make my own toys,\" said Sam. → Sam said if he ___ a 3D printer, he would make his own toys.",
     "opts": [
      {
       "t": "had",
       "ok": true,
       "why": "If 2-го типа в пересказе не меняется: *had* остаётся had."
      },
      {
       "t": "had had",
       "why": "If 2-го типа не меняется. *had had* — уже 3-й тип, о прошлом, а Сэм мечтал о настоящем."
      },
      {
       "t": "has",
       "why": "Сэм сказал had — это «если бы». В пересказе так и остаётся: *had*."
      }
     ],
     "retry": {
      "q": "\"If I knew the password, I would tell you,\" said Kate. → Kate said if she ___ the password, she would tell me.",
      "opts": [
       {
        "t": "knew",
        "ok": true,
        "why": "If 2-го типа в пересказе не меняется: *knew* остаётся knew."
       },
       {
        "t": "had known",
        "why": "If 2-го типа не меняется. *had known* — уже 3-й тип, о прошлом."
       },
       {
        "t": "knows",
        "why": "Кейт сказала knew — это «если бы знала». В пересказе так и остаётся: *knew*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Шаг назад или нет?",
   "say": "Реши, как пересказать эти слова.",
   "hint": "Шаг назад — только после *said*, когда это было давно и могло измениться. says, вечные истины, if и wish — без изменений.",
   "items": [
    {
     "cols": [
      "Меняем время\n(шаг назад)",
      "Время не меняем"
     ],
     "cards": [
      {
       "t": "Tom says: \"I'm tired.\"",
       "c": 1,
       "why": "*says* — пересказываем сейчас: Tom says he is tired."
      },
      {
       "t": "Last year Tom said: \"I'm ten.\"",
       "c": 0,
       "why": "Это было давно, Тому уже не десять: Tom said he was ten."
      },
      {
       "t": "The teacher said: \"Metal conducts electricity.\"",
       "c": 1,
       "why": "Это правда всегда: The teacher said metal conducts electricity."
      },
      {
       "t": "Ann said: \"If I were you, I'd buy it.\"",
       "c": 1,
       "why": "If 2-го типа не меняется: Ann said if she were me, she'd buy it."
      },
      {
       "t": "A month ago Dad said: \"I'll fix the printer.\"",
       "c": 0,
       "why": "Было давно: will → would. Dad said he would fix the printer."
      },
      {
       "t": "Last week Max said: \"I've lost my keys.\"",
       "c": 0,
       "why": "Было давно: have lost → had lost."
      }
     ],
     "why": "Время сдвигаем после said, когда пересказываем то, что было и могло измениться. says, вечные истины, if 2–3 и wish — без изменений.",
     "retry": {
      "cols": [
       "Меняем время\n(шаг назад)",
       "Время не меняем"
      ],
      "cards": [
       {
        "t": "Lucy says: \"I love this game.\"",
        "c": 1,
        "why": "*says* — пересказываем сейчас: Lucy says she loves this game."
       },
       {
        "t": "Two years ago Lucy said: \"I'm in Year 5.\"",
        "c": 0,
        "why": "Было давно, Люси уже не в 5-м классе: Lucy said she was in Year 5."
       },
       {
        "t": "Our teacher said: \"The Earth goes round the Sun.\"",
        "c": 1,
        "why": "Это правда всегда: the Earth goes round the Sun."
       },
       {
        "t": "Ben said: \"I wish I had a robot.\"",
        "c": 1,
        "why": "После wish время не меняется: Ben said he wished he had a robot."
       },
       {
        "t": "Last month Mum said: \"I'll buy you a laptop.\"",
        "c": 0,
        "why": "Было давно: will → would."
       },
       {
        "t": "Last week Ben said: \"I've finished my project.\"",
        "c": 0,
        "why": "Было давно: have finished → had finished."
       }
      ],
      "why": "Время сдвигаем после said, когда пересказываем то, что было и могло измениться. says, вечные истины, if 2–3 и wish — без изменений."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "hint": "После *says* — как в прямой речи. После wish и в if 2-го / 3-го типа — тоже как в прямой речи.",
   "items": [
    {
     "q": "\"My computer is too slow,\" says Max. → Max says his computer ___ too slow.",
     "answers": [
      "is"
     ],
     "why": "*says* — время не меняется: *is*.",
     "wrong": [
      {
       "a": [
        "was"
       ],
       "why": "Шаг назад делают после *said*. После *says* — *is*."
      },
      {
       "a": [
        "has been",
        "had been"
       ],
       "why": "После *says* время не меняется: *is*."
      }
     ],
     "other": "says — время не меняем.",
     "retry": {
      "q": "\"I can't find my charger,\" says Lily. → Lily says she ___ find her charger.",
      "answers": [
       "can't",
       "cannot",
       "can not"
      ],
      "why": "*says* — время не меняется: *can't*.",
      "wrong": [
       {
        "a": [
         "couldn't",
         "could not"
        ],
        "why": "Шаг назад (couldn't) делают после *said*. После *says* — *can't*."
       }
      ],
      "other": "says — время не меняем."
     }
    },
    {
     "q": "\"I wish I had a faster laptop,\" said Jane. → Jane said she wished she ___ a faster laptop.",
     "answers": [
      "had"
     ],
     "why": "После *wish* время не меняется: *had*.",
     "wrong": [
      {
       "a": [
        "had had"
       ],
       "why": "had had — «жалела, что не было *раньше*». Джейн жалела о настоящем — после wish остаётся *had*."
      },
      {
       "a": [
        "has",
        "have"
       ],
       "why": "После wish о настоящем — *had*, как и в прямой речи."
      }
     ],
     "other": "После wish — как в прямой речи.",
     "retry": {
      "q": "\"I wish I were better at maths,\" said Tim. → Tim said he wished he ___ better at maths.",
      "answers": [
       "were",
       "was"
      ],
      "why": "После *wish* время не меняется: *were* (можно и was).",
      "wrong": [
       {
        "a": [
         "had been"
        ],
        "why": "had been — «жалел о прошлом». Тим жалел о настоящем — после wish остаётся *were*."
       },
       {
        "a": [
         "is",
         "am"
        ],
        "why": "После wish о настоящем — *were*, как и в прямой речи."
       }
      ],
      "other": "После wish — как в прямой речи."
     }
    },
    {
     "q": "\"If I had known about the virus, I wouldn't have opened the email,\" said Ann. → Ann said that if she ___ about the virus, she wouldn't have opened the email.",
     "answers": [
      "had known"
     ],
     "why": "If 3-го типа в пересказе не меняется: *had known*.",
     "wrong": [
      {
       "a": [
        "knew"
       ],
       "why": "*knew* — это 2-й тип, о настоящем. Анна говорила о прошлом — *had known*."
      },
      {
       "a": [
        "had had known",
        "has known"
       ],
       "why": "Дальше назад, чем had known, некуда: оставляем *had known*."
      }
     ],
     "other": "If 3-го типа — без изменений.",
     "retry": {
      "q": "\"If I had saved my work, I wouldn't have lost it,\" said Paul. → Paul said that if he ___ his work, he wouldn't have lost it.",
      "answers": [
       "had saved"
      ],
      "why": "If 3-го типа в пересказе не меняется: *had saved*.",
      "wrong": [
       {
        "a": [
         "saved"
        ],
        "why": "*saved* — это 2-й тип, о настоящем. Пол говорил о прошлом — *had saved*."
       },
       {
        "a": [
         "had had saved",
         "has saved"
        ],
        "why": "Дальше назад, чем had saved, некуда: оставляем *had saved*."
       }
      ],
      "other": "If 3-го типа — без изменений."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Звонок по телефону",
   "hint": "Пересказываем сразу словом *says* — время не меняется, меняются только местоимения.",
   "items": [
    {
     "names": [
      "Dad",
      "Anna"
     ],
     "scene": "Бабушка звонит Анне: «I've bought a new tablet. I don't know how to use it. I'll be happy if you help me.» Папа спрашивает, что она говорит.",
     "lines": [
      {
       "who": 0,
       "t": "Is that Grandma? What does she say?"
      },
      {
       "who": 1,
       "t": "She says she ___ a new tablet!",
       "opts": [
        {
         "t": "has bought",
         "ok": true,
         "why": "*says* — время не меняется: I've bought → she *has bought*."
        },
        {
         "t": "had bought",
         "why": "Шаг назад делают после *said*. После *says* — *has bought*."
        },
        {
         "t": "have bought",
         "why": "Время то же, но к *she* нужно *has*: she has bought."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! Does she like it?"
      },
      {
       "who": 1,
       "t": "Yes, but she says she ___ how to use it.",
       "opts": [
        {
         "t": "doesn't know",
         "ok": true,
         "why": "*says* — время не меняется: I don't know → she *doesn't know*."
        },
        {
         "t": "didn't know",
         "why": "Шаг назад делают после *said*. После *says* — *doesn't know*."
        },
        {
         "t": "don't know",
         "why": "Время то же, но к *she* нужно *doesn't*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And she says she ___ happy if I help her.",
       "opts": [
        {
         "t": "will be",
         "ok": true,
         "why": "*says* — время не меняется: I'll be → she *will be*."
        },
        {
         "t": "would be",
         "why": "will → would — шаг назад после *said*. После *says* — *will be*."
        },
        {
         "t": "was",
         "why": "Бабушка говорит о будущем («буду рада»). После *says* — *will be*."
        }
       ]
      }
     ],
     "why": "Пересказываем словом says — время остаётся как в прямой речи, меняем только I → she, you → I.",
     "retry": {
      "names": [
       "Tom",
       "Mum"
      ],
      "scene": "Из мастерской звонят маме: «Your son's laptop is ready. We have changed the screen. He can collect it tomorrow.» Том спрашивает, что говорят.",
      "lines": [
       {
        "who": 0,
        "t": "Who's on the phone, Mum?"
       },
       {
        "who": 1,
        "t": "The repair shop. They say your laptop ___ ready.",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "*say* (сейчас) — время не меняется: *is*."
         },
         {
          "t": "was",
          "why": "Шаг назад делают после *said*. После *say* — *is*."
         },
         {
          "t": "had been",
          "why": "После *say* время не меняется: *is*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Have they fixed it?"
       },
       {
        "who": 1,
        "t": "Yes, they say they ___ the screen.",
        "opts": [
         {
          "t": "have changed",
          "ok": true,
          "why": "*say* — время не меняется: *have changed*."
         },
         {
          "t": "had changed",
          "why": "Шаг назад делают после *said*. После *say* — *have changed*."
         },
         {
          "t": "would change",
          "why": "Экран уже заменили. После *say* — *have changed*."
         }
        ]
       },
       {
        "who": 0,
        "t": "When can I get it?"
       },
       {
        "who": 1,
        "t": "They say you ___ collect it tomorrow.",
        "opts": [
         {
          "t": "can",
          "ok": true,
          "why": "*say* — время не меняется: *can*."
         },
         {
          "t": "could",
          "why": "can → could — шаг назад после *said*. После *say* — *can*."
         },
         {
          "t": "would",
          "why": "В прямой речи было *can* («можно»). Так и остаётся: *can*."
         }
        ]
       }
      ],
      "why": "Пересказываем словом say(s) — время остаётся как в прямой речи, меняем только местоимения."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Можно так пересказать?",
   "hint": "says — без изменений; вечная истина — без изменений; if и wish — без изменений. Слова now / right now показывают, что речь о «сейчас».",
   "items": [
    {
     "q": "Правильно ли построены эти пересказы?",
     "rows": [
      {
       "s": "Our teacher said that the Moon goes round the Earth.",
       "ok": true,
       "why": "Это правда всегда — время можно не менять. Верно.",
       "brief": "Вечная истина — верно."
      },
      {
       "s": "Max says he was hungry right now.",
       "ok": false,
       "why": "*says* и right now — значит, Макс голоден сейчас: he *is* hungry.",
       "brief": "После says — is."
      },
      {
       "s": "Sam said if he had a robot, it would do his homework.",
       "ok": true,
       "why": "If 2-го типа в пересказе не меняется. Верно.",
       "brief": "If 2-го типа — верно."
      },
      {
       "s": "Ann said she wished she had a smartphone.",
       "ok": true,
       "why": "После wish время не меняется: wished she had. Верно.",
       "brief": "wish — верно."
      },
      {
       "s": "The teacher said metal had conducted electricity.",
       "ok": false,
       "why": "Это правда всегда: metal *conducts* electricity. had conducted — «когда-то раньше проводил».",
       "brief": "Нужно conducts."
      }
     ],
     "why": "Время не меняется после says, в вечных истинах, в if 2–3 и после wish.",
     "retry": {
      "q": "Правильно ли построены эти пересказы?",
      "rows": [
       {
        "s": "Lily says her phone is broken.",
        "ok": true,
        "why": "*says* — время не меняется. Верно.",
        "brief": "says + is — верно."
       },
       {
        "s": "The scientist said that light had travelled faster than sound.",
        "ok": false,
        "why": "Это правда всегда: light *travels* faster than sound.",
        "brief": "Нужно travels."
       },
       {
        "s": "Jack said that if he were rich, he would buy a robot.",
        "ok": true,
        "why": "If 2-го типа в пересказе не меняется. Верно.",
        "brief": "If 2-го типа — верно."
       },
       {
        "s": "Dad says he was very busy at the moment.",
        "ok": false,
        "why": "*says* и at the moment — папа занят сейчас: he *is* very busy.",
        "brief": "После says — is."
       },
       {
        "s": "Mia said she wished she could code.",
        "ok": true,
        "why": "После wish время не меняется. Верно.",
        "brief": "wish — верно."
       }
      ],
      "why": "Время не меняется после says, в вечных истинах, в if 2–3 и после wish."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка: нажми на неё и впиши правильное слово.",
   "hint": "После *says* (сейчас) время не меняется — ни is, ни will.",
   "items": [
    {
     "s": "My brother says he was bored right now.",
     "bad": 4,
     "fix": [
      "is"
     ],
     "why": "*says* и right now — время не меняется: *is*.",
     "wrong": [
      {
       "a": [
        "had been"
       ],
       "why": "После *says* время не меняется: *is*."
      }
     ],
     "pick": {
      "2": "*says* — верно: брат говорит это сейчас."
     },
     "retry": {
      "s": "Mum says dinner was ready, so come to the table!",
      "bad": 3,
      "fix": [
       "is"
      ],
      "why": "*says* — время не меняется: ужин готов сейчас — *is*.",
      "wrong": [
       {
        "a": [
         "had been"
        ],
        "why": "После *says* время не меняется: *is*."
       }
      ],
      "pick": {
       "6": "*come* — верно: это просьба «идите к столу»."
      }
     }
    },
    {
     "s": "Kate says she would come to the party tonight.",
     "bad": 3,
     "fix": [
      "will"
     ],
     "why": "*says* — время не меняется: Кейт говорит «I *will* come» → she *will* come.",
     "wrong": [
      {
       "a": [
        "shall"
       ],
       "why": "shall с she не ставят. Было will — так и остаётся: *will*."
      }
     ],
     "pick": {
      "8": "*tonight* — верно: после says слова времени тоже не меняются."
     },
     "retry": {
      "s": "Dad says he would be home late today.",
      "bad": 3,
      "fix": [
       "will"
      ],
      "why": "*says* — время не меняется: папа говорит «I *will* be late» → he *will* be late.",
      "wrong": [
       {
        "a": [
         "shall"
        ],
        "why": "shall с he не ставят. Было will — так и остаётся: *will*."
       }
      ],
      "pick": {
       "7": "*today* — верно: после says слова времени тоже не меняются."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Вечные истины",
   "hint": "Вечная истина — то, что верно всегда, а не только в тот день.",
   "items": [
    {
     "task": "Нажми на все глаголы в пересказе, которые НЕ сделали шаг назад, потому что это правда всегда.",
     "text": "Our teacher said that light travels faster than sound. She said she had read an interesting article about it the day before. She said that sound needs air to travel. She also said that the next lesson would be in the lab.",
     "ok": [
      5,
      26
     ],
     "notes": {
      "5": "Это правда всегда — время не меняем: travels.",
      "12": "had read — шаг назад: учительница говорила «I read…». Это не вечная истина.",
      "26": "Это правда всегда — время не меняем: needs.",
      "37": "would be — шаг назад от will be: урок в лаборатории — не вечная истина."
     },
     "why": "Законы природы остаются в настоящем: travels, needs. Остальное после said делает шаг назад.",
     "retry": {
      "task": "Нажми на все глаголы в пересказе, которые НЕ сделали шаг назад, потому что это правда всегда.",
      "text": "Our IT teacher said that computers use electricity. He said he had bought a new projector. He said that the Internet connects millions of computers. He told us we would have a test the next day.",
      "ok": [
       6,
       21
      ],
      "notes": {
       "6": "Это правда всегда — время не меняем: use.",
       "11": "had bought — шаг назад: учитель говорил «I've bought». Это не вечная истина.",
       "21": "Это правда всегда — время не меняем: connects.",
       "29": "would have — шаг назад от will have: контрольная — не вечная истина."
      },
      "why": "То, что правда всегда, остаётся в настоящем: use, connects. Остальное после said делает шаг назад."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи",
   "say": "that после said / says — по желанию.",
   "hint": "says — время как в прямой речи. If 2-го типа и were после if — тоже без изменений. Местоимения — по смыслу.",
   "items": [
    {
     "src": "\"I'm learning to code,\" says Ella.",
     "task": "Начни так: Ella says …",
     "answers": [
      "Ella says she is learning to code.",
      "Ella says she's learning to code.",
      "Ella says that she is learning to code.",
      "Ella says that she's learning to code."
     ],
     "why": "*says* — время не меняется, меняем только I → she: Ella says she is learning to code.",
     "wrong": [
      {
       "a": [
        "Ella says she was learning to code.",
        "Ella says that she was learning to code."
       ],
       "why": "Шаг назад делают после *said*. После *says* — *is* learning."
      },
      {
       "a": [
        "Ella says I am learning to code.",
        "Ella says I'm learning to code.",
        "Ella says that I am learning to code.",
        "Ella says that I'm learning to code."
       ],
       "why": "Элла говорила о себе — в пересказе *she*."
      }
     ],
     "other": "Схема: Ella says (that) she is …",
     "retry": {
      "src": "\"I don't like video games,\" says my sister.",
      "task": "Начни так: My sister says …",
      "answers": [
       "My sister says she doesn't like video games.",
       "My sister says she does not like video games.",
       "My sister says that she doesn't like video games.",
       "My sister says that she does not like video games."
      ],
      "why": "*says* — время не меняется, меняем только I → she: My sister says she doesn't like video games.",
      "wrong": [
       {
        "a": [
         "My sister says she didn't like video games.",
         "My sister says she did not like video games.",
         "My sister says that she didn't like video games.",
         "My sister says that she did not like video games."
        ],
        "why": "Шаг назад делают после *said*. После *says* — *doesn't* like."
       },
       {
        "a": [
         "My sister says she don't like video games.",
         "My sister says that she don't like video games."
        ],
        "why": "К *she* — *doesn't*."
       }
      ],
      "other": "Схема: My sister says (that) she doesn't …"
     }
    },
    {
     "src": "\"If I lived near the sea, I would go surfing every day,\" said Leo.",
     "task": "Начни так: Leo said …",
     "answers": [
      "Leo said if he lived near the sea, he would go surfing every day.",
      "Leo said if he lived near the sea, he'd go surfing every day.",
      "Leo said that if he lived near the sea, he would go surfing every day.",
      "Leo said that if he lived near the sea, he'd go surfing every day."
     ],
     "why": "If 2-го типа в пересказе не меняется, меняем только I → he.",
     "wrong": [
      {
       "a": [
        "Leo said if he had lived near the sea, he would have gone surfing every day.",
        "Leo said that if he had lived near the sea, he would have gone surfing every day."
       ],
       "why": "Это уже 3-й тип — о прошлом. Лео мечтал о настоящем: lived, would go."
      },
      {
       "a": [
        "Leo said if he lives near the sea, he will go surfing every day.",
        "Leo said that if he lives near the sea, he will go surfing every day."
       ],
       "why": "Лео сказал «если бы» — lived, would go. Так и оставляем."
      }
     ],
     "other": "Схема: Leo said (that) if he lived …, he would …",
     "retry": {
      "src": "\"If I were you, I would buy the cheaper phone,\" said Mum.",
      "task": "Начни так: Mum said …",
      "answers": [
       "Mum said if she were me, she would buy the cheaper phone.",
       "Mum said if she was me, she would buy the cheaper phone.",
       "Mum said if she were me, she'd buy the cheaper phone.",
       "Mum said if she was me, she'd buy the cheaper phone.",
       "Mum said that if she were me, she would buy the cheaper phone.",
       "Mum said that if she was me, she would buy the cheaper phone.",
       "Mum said that if she were me, she'd buy the cheaper phone.",
       "Mum said that if she was me, she'd buy the cheaper phone."
      ],
      "why": "If 2-го типа в пересказе не меняется. Меняем местоимения: I → she, you → me.",
      "wrong": [
       {
        "a": [
         "Mum said if she had been me, she would have bought the cheaper phone.",
         "Mum said that if she had been me, she would have bought the cheaper phone."
        ],
        "why": "Это уже 3-й тип — о прошлом. Мама давала совет сейчас: were, would buy."
       },
       {
        "a": [
         "Mum said if I were you, I would buy the cheaper phone.",
         "Mum said if she were you, she would buy the cheaper phone.",
         "Mum said that if I were you, I would buy the cheaper phone.",
         "Mum said that if she were you, she would buy the cheaper phone."
        ],
        "why": "Местоимения — по смыслу: мама говорила мне «if I were you» → if *she* were *me*."
       }
      ],
      "other": "Схема: Mum said (that) if she were me, she would …"
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Вечная истина и пересказ через says — время как в прямой речи.",
   "items": [
    {
     "ru": "Учитель сказал, что свет движется быстрее звука.",
     "words": [
      "the",
      "teacher",
      "said",
      "that",
      "light",
      "travels",
      "faster",
      "than",
      "sound"
     ],
     "extra": [
      "travelled"
     ],
     "answer": "The teacher said that light travels faster than sound.",
     "why": "Это правда всегда — время не меняем: *travels*.",
     "extraWhy": {
      "travelled": "Закон природы лучше оставить в настоящем: *travels*."
     },
     "other": "Схема: The teacher said that + light travels …",
     "retry": {
      "ru": "Наша учительница сказала, что металл проводит электричество.",
      "words": [
       "our",
       "teacher",
       "said",
       "that",
       "metal",
       "conducts",
       "electricity"
      ],
      "extra": [
       "conducted"
      ],
      "answer": "Our teacher said that metal conducts electricity.",
      "why": "Это правда всегда — время не меняем: *conducts*.",
      "extraWhy": {
       "conducted": "Закон природы лучше оставить в настоящем: *conducts*."
      },
      "other": "Схема: Our teacher said that + metal conducts …"
     }
    },
    {
     "ru": "Брат говорит, что починил мой телефон.",
     "words": [
      "my",
      "brother",
      "says",
      "he",
      "has",
      "fixed",
      "my",
      "phone"
     ],
     "extra": [
      "had"
     ],
     "answer": "My brother says he has fixed my phone.",
     "why": "*says* — время не меняется: *has fixed*.",
     "extraWhy": {
      "had": "Шаг назад (had) делают после said. После *says* — *has* fixed."
     },
     "other": "Схема: My brother says + he has fixed …",
     "retry": {
      "ru": "Папа говорит, что купил новый принтер.",
      "words": [
       "dad",
       "says",
       "he",
       "has",
       "bought",
       "a",
       "new",
       "printer"
      ],
      "extra": [
       "had"
      ],
      "answer": "Dad says he has bought a new printer.",
      "why": "*says* — время не меняется: *has bought*.",
      "extraWhy": {
       "had": "Шаг назад (had) делают после said. После *says* — *has* bought."
      },
      "other": "Схема: Dad says + he has bought …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Подумай: могло ли сказанное измениться с тех пор? Если да — после said нужен шаг назад.",
   "items": [
    {
     "q": "В четырёх предложениях время правильно оставили как в прямой речи. В одном — его нужно было сдвинуть. Найди его.",
     "cards": [
      {
       "t": "Max says he is busy.",
       "why": "Подходит: says — время не меняется."
      },
      {
       "t": "The teacher said that ice melts at 0°C.",
       "why": "Подходит: это правда всегда."
      },
      {
       "t": "Ann said that if she had a dog, she would walk it every day.",
       "why": "Подходит: if 2-го типа не меняется."
      },
      {
       "t": "Last year Tom said he is twelve.",
       "ok": true,
       "why": "Это было год назад — Тому уже не двенадцать. Нужен шаг назад: he *was* twelve."
      },
      {
       "t": "Mum has said she will help us.",
       "why": "Подходит: has said — время не меняется."
      }
     ],
     "why": "Без изменений: says / has said, вечные истины, if 2–3, wish. Шаг назад — после said о том, что могло измениться.",
     "retry": {
      "q": "В четырёх предложениях время правильно оставили как в прямой речи. В одном — его нужно было сдвинуть. Найди его.",
      "cards": [
       {
        "t": "Lily says she loves her new tablet.",
        "why": "Подходит: says — время не меняется."
       },
       {
        "t": "Our teacher said that the Sun is a star.",
        "why": "Подходит: это правда всегда."
       },
       {
        "t": "Jack said he wished he could fly.",
        "why": "Подходит: после wish время не меняется."
       },
       {
        "t": "Two years ago Ann said she is in Year 5.",
        "ok": true,
        "why": "Это было два года назад — Анна уже не в 5-м классе. Нужен шаг назад: she *was* in Year 5."
       },
       {
        "t": "Dad says the printer doesn't work.",
        "why": "Подходит: says — время не меняется."
       }
      ],
      "why": "Без изменений: says / has said, вечные истины, if 2–3, wish. Шаг назад — после said о том, что могло измениться."
     }
    }
   ]
  }
 ]
};
