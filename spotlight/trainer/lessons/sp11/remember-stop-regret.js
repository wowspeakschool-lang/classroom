/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "module": "Module 3 · Responsibility",
 "topic": "Infinitive / -ing form (difference in meaning)",
 "title": "to или -ing: remember, forget, stop, regret",
 "memo": {
  "rule": "После {p:remember, forget, stop, regret} бывает и {b:to + глагол}, и {o:-ing} — но смысл *разный*. {b:to} — дело *ещё впереди*, {o:-ing} — дело *уже было*.",
  "table": {
   "head": [
    "",
    "{b:+ to} + глагол\nдело впереди",
    "{o:+ -ing}\nдело уже было"
   ],
   "rows": [
    [
     "{p:remember}",
     "*не забыть* сделать\nRemember {b:to lock} the door.\nНе забудь запереть дверь.",
     "*помнить*, что было\nI remember {o:locking} it.\nПомню, что запирал её."
    ],
    [
     "{p:forget}",
     "*забыть* сделать\nI forgot {b:to call} Mum.\nЯ забыл позвонить маме.",
     "*никогда не забыть*, что было\nI'll never forget {o:meeting} him.\nНикогда не забуду нашу встречу."
    ],
    [
     "{p:stop}",
     "остановиться, *чтобы*\nHe stopped {b:to help} her.\nОн остановился, чтобы помочь ей.",
     "*перестать*\nHe stopped {o:shouting}.\nОн перестал кричать."
    ],
    [
     "{p:regret}",
     "*с сожалением сообщить*\nWe regret {b:to inform} you…\nС сожалением сообщаем вам…",
     "*жалеть* о том, что сделал\nShe regrets {o:lying}.\nОна жалеет, что солгала."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Don't forget locking the door.",
    "good": "Don't forget to lock the door.",
    "why": "Не забудь *сделать* (дело впереди) — *to* + глагол."
   },
   {
    "bad": "I regret to shout at you yesterday.",
    "good": "I regret shouting at you yesterday.",
    "why": "Жалею о том, что *уже сделал*, — *-ing*."
   },
   {
    "bad": "Stop to talk! The test has started.",
    "good": "Stop talking! The test has started.",
    "why": "«Перестань» — *stop -ing*."
   }
  ],
  "remember": "{b:to} — смотрим *вперёд*: дело ещё надо сделать. {o:-ing} — смотрим *назад*: дело уже было (или шло и прекратилось).",
  "note": "*regret to* — почти только в официальных объявлениях: regret *to say / to tell / to inform / to announce*.",
  "examples": [
   {
    "en": "Please remember to switch off your phones.",
    "ru": "Пожалуйста, не забудьте выключить телефоны."
   },
   {
    "en": "The witness remembers seeing a man near the bank.",
    "ru": "Свидетель помнит, что видел мужчину возле банка."
   },
   {
    "en": "I'll never forget visiting the law court with our class.",
    "ru": "Никогда не забуду, как мы с классом были в суде."
   },
   {
    "en": "The police officer stopped to talk to us.",
    "ru": "Полицейский остановился, чтобы поговорить с нами."
   },
   {
    "en": "Jack regrets breaking his neighbour's window.",
    "ru": "Джек жалеет, что разбил окно соседа."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что это значит?",
   "hint": "*to* — дело ещё впереди (не забыть, чтобы, сообщить). *-ing* — дело уже было (помнить, жалеть) или прекратилось.",
   "items": [
    {
     "pairs": [
      {
       "l": "remember to do",
       "r": "не забыть сделать",
       "why": "*remember to* — дело впереди: не забыть его сделать."
      },
      {
       "l": "remember doing",
       "r": "помнить, что делал",
       "why": "*remember -ing* — дело уже было, ты его помнишь."
      },
      {
       "l": "forget to do",
       "r": "забыть сделать",
       "why": "*forget to* — нужно было сделать, но забыл."
      },
      {
       "l": "stop to do",
       "r": "остановиться, чтобы сделать",
       "why": "*stop to* — остановиться *ради* другого дела."
      },
      {
       "l": "stop doing",
       "r": "перестать делать",
       "why": "*stop -ing* — дело прекратилось."
      },
      {
       "l": "regret doing",
       "r": "жалеть, что сделал",
       "why": "*regret -ing* — жалеть о том, что уже сделал."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Remember to buy stamps.",
        "r": "Не забудь купить марки.",
        "why": "*remember to* — не забыть сделать."
       },
       {
        "l": "I remember buying stamps.",
        "r": "Я помню, что покупал марки.",
        "why": "*remember -ing* — помнить, что уже было."
       },
       {
        "l": "I forgot to post the letter.",
        "r": "Я забыл отправить письмо.",
        "why": "*forgot to* — не сделал, потому что забыл."
       },
       {
        "l": "She stopped to read the sign.",
        "r": "Она остановилась, чтобы прочитать табличку.",
        "why": "*stopped to* — остановилась *ради* другого дела."
       },
       {
        "l": "She stopped reading.",
        "r": "Она перестала читать.",
        "why": "*stopped -ing* — чтение прекратилось."
       },
       {
        "l": "We regret to say that the shop is closed.",
        "r": "С сожалением сообщаем, что магазин закрыт.",
        "why": "*regret to say* — официально, с сожалением сообщить."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "remember и regret: выбери форму",
   "hint": "Дело *ещё надо сделать* или сообщить — *to*. Дело *уже было* — *-ing*.",
   "items": [
    {
     "q": "Did you remember ___ the back door? There have been a lot of burglaries in our street.",
     "opts": [
      {
       "t": "to lock",
       "ok": true,
       "why": "«Ты не забыл запереть?» — дело надо было сделать: *remember to* + глагол."
      },
      {
       "t": "locking",
       "why": "*remember locking* — «помнить, что запирал». А спрашивают, не забыл ли ты запереть: *remember to lock*."
      },
      {
       "t": "lock",
       "why": "После remember нужно *to* + глагол или *-ing*. «Не забыл запереть» — *to lock*."
      }
     ],
     "retry": {
      "q": "Please remember ___ the alarm before you leave the house.",
      "opts": [
       {
        "t": "to set",
        "ok": true,
        "why": "«Не забудь включить» — дело впереди: *remember to* + глагол."
       },
       {
        "t": "setting",
        "why": "*remember setting* — «помнить, что включал». А просят не забыть включить: *remember to set*."
       },
       {
        "t": "set",
        "why": "После remember нужно *to* + глагол или *-ing*. «Не забудь включить» — *to set*."
       }
      ]
     }
    },
    {
     "q": "The witness clearly remembers ___ a tall man near the bank at ten o'clock.",
     "opts": [
      {
       "t": "seeing",
       "ok": true,
       "why": "Свидетель *помнит, что видел* — это уже было: *remember -ing*."
      },
      {
       "t": "to see",
       "why": "*remember to see* — «не забыть увидеть». А свидетель помнит то, что уже видел: *remembers seeing*."
      },
      {
       "t": "see",
       "why": "После remember нужно *to* + глагол или *-ing*. «Помнит, что видел» — *seeing*."
      }
     ],
     "retry": {
      "q": "I'm sure I gave you the keys. I remember ___ them on your desk.",
      "opts": [
       {
        "t": "putting",
        "ok": true,
        "why": "«Помню, что положил» — это уже было: *remember -ing*."
       },
       {
        "t": "to put",
        "why": "*remember to put* — «не забыть положить». А человек помнит то, что уже сделал: *remember putting*."
       },
       {
        "t": "put",
        "why": "После remember нужно *to* + глагол или *-ing*. «Помню, что положил» — *putting*."
       }
      ]
     }
    },
    {
     "q": "Ben regrets ___ his friend's answers in the test. Now he has to take it again.",
     "opts": [
      {
       "t": "copying",
       "ok": true,
       "why": "Бен жалеет о том, что *уже сделал*: *regret -ing*."
      },
      {
       "t": "to copy",
       "why": "*regret to* — «с сожалением сообщить» (to say, to inform). А Бен жалеет о сделанном: *regrets copying*."
      },
      {
       "t": "copy",
       "why": "После regret нужно *to* + глагол или *-ing*. Жалеет о сделанном — *copying*."
      }
     ],
     "retry": {
      "q": "We regret ___ that the museum will be closed on Monday.",
      "opts": [
       {
        "t": "to announce",
        "ok": true,
        "why": "Официальное объявление «с сожалением сообщаем» — *regret to* + announce."
       },
       {
        "t": "announcing",
        "why": "*regret announcing* — «жалеем, что объявили». А здесь сообщают новость: *regret to announce*."
       },
       {
        "t": "announce",
        "why": "После regret нужно *to* + глагол или *-ing*. «С сожалением сообщаем» — *to announce*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "stop и forget: впиши глагол",
   "say": "Впиши глагол из скобок в нужной форме: to + глагол или -ing.",
   "hint": "*stop -ing* — перестать; *stop to* — остановиться, чтобы. *forget to* — забыть сделать.",
   "items": [
    {
     "q": "The man in the shop was so rude! He didn't stop ___ (shout) at the shop assistant.",
     "answers": [
      "shouting"
     ],
     "why": "Он не *переставал* кричать: *stop -ing* — shouting.",
     "wrong": [
      {
       "a": [
        "to shout"
       ],
       "why": "*stop to shout* — «остановиться, чтобы покричать». А он кричал не переставая: *didn't stop shouting*."
      },
      {
       "a": [
        "shout"
       ],
       "why": "После stop нужно *to* + глагол или *-ing*. «Не переставал кричать» — *shouting*."
      }
     ],
     "other": "«Не переставал» — stop + -ing.",
     "retry": {
      "q": "Our neighbours finally stopped ___ (play) loud music after the police came.",
      "answers": [
       "playing"
      ],
      "why": "Соседи *перестали* играть музыку: *stop -ing* — playing.",
      "wrong": [
       {
        "a": [
         "to play"
        ],
        "why": "*stopped to play* — «остановились, чтобы поиграть». А соседи перестали: *stopped playing*."
       },
       {
        "a": [
         "play"
        ],
        "why": "После stop нужно *to* + глагол или *-ing*. «Перестали» — *playing*."
       }
      ],
      "other": "«Перестали» — stop + -ing."
     }
    },
    {
     "q": "On his way to school, Tom saw an old lady with heavy bags and stopped ___ (help) her.",
     "answers": [
      "to help"
     ],
     "why": "Том остановился, *чтобы* помочь: *stop to* + глагол — to help.",
     "wrong": [
      {
       "a": [
        "helping"
       ],
       "why": "*stopped helping* — «перестал помогать». А Том остановился ради помощи: *stopped to help*."
      },
      {
       "a": [
        "help"
       ],
       "why": "После stop нужно *to* + глагол или *-ing*. «Остановился, чтобы помочь» — *to help*."
      }
     ],
     "other": "«Остановился, чтобы» — stop + to + глагол.",
     "retry": {
      "q": "The police officer saw two boys near the broken window and stopped ___ (ask) them a few questions.",
      "answers": [
       "to ask"
      ],
      "why": "Полицейский остановился, *чтобы* задать вопросы: *stop to* + глагол — to ask.",
      "wrong": [
       {
        "a": [
         "asking"
        ],
        "why": "*stopped asking* — «перестал спрашивать». А он остановился, чтобы спросить: *stopped to ask*."
       },
       {
        "a": [
         "ask"
        ],
        "why": "После stop нужно *to* + глагол или *-ing*. «Остановился, чтобы спросить» — *to ask*."
       }
      ],
      "other": "«Остановился, чтобы» — stop + to + глагол."
     }
    },
    {
     "q": "Oh no! I forgot ___ (feed) the dog this morning — he looks so hungry!",
     "answers": [
      "to feed"
     ],
     "why": "Надо было покормить, но забыл: *forget to* + глагол — to feed.",
     "wrong": [
      {
       "a": [
        "feeding"
       ],
       "why": "*forget feeding* — «забыть, что кормил». А собаку не покормили вовсе: *forgot to feed*."
      },
      {
       "a": [
        "feed"
       ],
       "why": "После forget нужно *to* + глагол или *-ing*. «Забыл покормить» — *to feed*."
      }
     ],
     "other": "«Забыл сделать» — forget + to + глагол.",
     "retry": {
      "q": "Don't forget ___ (switch) off the lights when you leave the classroom.",
      "answers": [
       "to switch"
      ],
      "why": "«Не забудь выключить» — дело впереди: *forget to* + глагол — to switch.",
      "wrong": [
       {
        "a": [
         "switching"
        ],
        "why": "*forget switching* — «забыть, что выключал». А просят не забыть выключить: *to switch*."
       },
       {
        "a": [
         "switch"
        ],
        "why": "После forget нужно *to* + глагол или *-ing*. «Не забудь выключить» — *to switch*."
       }
      ],
      "other": "«Не забудь сделать» — forget + to + глагол."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Перед отпуском",
   "hint": "Дело *впереди* (не забыть, остановиться, чтобы) — *to*. Дело *уже было* (помню, что сделал) или прекратилось — *-ing*.",
   "items": [
    {
     "names": [
      "Dad",
      "Kate"
     ],
     "scene": "Семья уезжает в отпуск. Папа волнуется, всё ли сделано.",
     "lines": [
      {
       "who": 0,
       "t": "Kate, did you remember ___ all the windows?",
       "opts": [
        {
         "t": "to close",
         "ok": true,
         "why": "«Не забыла закрыть?» — дело надо было сделать: *remember to*."
        },
        {
         "t": "closing",
         "why": "*remember closing* — «помнить, что закрывала». Папа спрашивает, не забыла ли она: *remember to close*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, Dad. I remember ___ every single one. And I locked the back door too.",
       "opts": [
        {
         "t": "closing",
         "ok": true,
         "why": "Кейт *помнит, что уже закрыла*: *remember -ing*."
        },
        {
         "t": "to close",
         "why": "*remember to close* — «не забыть закрыть». А Кейт уже закрыла и помнит это: *remember closing*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great. And don't forget ___ the alarm.",
       "opts": [
        {
         "t": "to set",
         "ok": true,
         "why": "«Не забудь включить» — дело впереди: *forget to*."
        },
        {
         "t": "setting",
         "why": "*forget setting* — «забыть, что включал». А просят не забыть включить: *don't forget to set*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Dad, please stop ___ so much! Everything is fine.",
       "opts": [
        {
         "t": "worrying",
         "ok": true,
         "why": "«Перестань волноваться» — *stop -ing*."
        },
        {
         "t": "to worry",
         "why": "*stop to worry* — «остановиться, чтобы поволноваться». Кейт просит перестать: *stop worrying*."
        }
       ]
      },
      {
       "who": 0,
       "t": "You're right. Oh, and let's stop ___ some petrol on the way.",
       "opts": [
        {
         "t": "to get",
         "ok": true,
         "why": "Остановиться, *чтобы* заправиться: *stop to* + глагол."
        },
        {
         "t": "getting",
         "why": "*stop getting petrol* — «перестать заправляться». А нужно остановиться ради заправки: *stop to get*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Good idea. I don't want to be on the motorway with an empty tank!"
      }
     ],
     "why": "*remember / forget to* — дело впереди; *remember -ing* — помню, что сделал; *stop -ing* — перестать; *stop to* — остановиться, чтобы.",
     "retry": {
      "names": [
       "Mum",
       "Leo"
      ],
      "scene": "Утро. Лео собирается в школу, мама проверяет, всё ли он взял.",
      "lines": [
       {
        "who": 0,
        "t": "Leo, did you remember ___ your PE kit?",
        "opts": [
         {
          "t": "to pack",
          "ok": true,
          "why": "«Не забыл положить?» — дело надо было сделать: *remember to*."
         },
         {
          "t": "packing",
          "why": "*remember packing* — «помнить, что клал». Мама спрашивает, не забыл ли он: *remember to pack*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I remember ___ it in my bag last night.",
        "opts": [
         {
          "t": "putting",
          "ok": true,
          "why": "Лео *помнит, что уже положил*: *remember -ing*."
         },
         {
          "t": "to put",
          "why": "*remember to put* — «не забыть положить». А Лео уже положил и помнит это: *remember putting*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good. And please stop ___ your sister — she's crying!",
        "opts": [
         {
          "t": "teasing",
          "ok": true,
          "why": "«Перестань дразнить» — *stop -ing*."
         },
         {
          "t": "to tease",
          "why": "*stop to tease* — «остановиться, чтобы подразнить». Мама просит перестать: *stop teasing*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Sorry! Can we stop ___ a sandwich at the café?",
        "opts": [
         {
          "t": "to buy",
          "ok": true,
          "why": "Остановиться, *чтобы* купить: *stop to* + глагол."
         },
         {
          "t": "buying",
          "why": "*stop buying* — «перестать покупать». А Лео хочет остановиться ради покупки: *stop to buy*."
         }
        ]
       },
       {
        "who": 0,
        "t": "No time today. And don't forget ___ me after school.",
        "opts": [
         {
          "t": "to call",
          "ok": true,
          "why": "«Не забудь позвонить» — дело впереди: *forget to*."
         },
         {
          "t": "calling",
          "why": "*forget calling* — «забыть, что звонил». А мама просит не забыть позвонить: *don't forget to call*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK, Mum. I promise!"
       }
      ],
      "why": "*remember / forget to* — дело впереди; *remember -ing* — помню, что сделал; *stop -ing* — перестать; *stop to* — остановиться, чтобы."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "to или -ing?",
   "hint": "Спроси себя: дело *впереди* (не забыть, чтобы, сообщить) — to. Дело *уже было* или прекратилось — -ing.",
   "items": [
    {
     "cols": [
      "to + глагол",
      "-ing"
     ],
     "cards": [
      {
       "t": "Remember … (take) your passport!",
       "c": 0,
       "why": "Не забудь взять — дело впереди: remember *to take*."
      },
      {
       "t": "I'll never forget … (see) the sea for the first time.",
       "c": 1,
       "why": "Не забуду то, что уже было: never forget *seeing*."
      },
      {
       "t": "The driver stopped … (let) the children cross the road.",
       "c": 0,
       "why": "Остановился, *чтобы* пропустить детей: stopped *to let*."
      },
      {
       "t": "Please stop … (interrupt) me!",
       "c": 1,
       "why": "Перестань перебивать: stop *interrupting*."
      },
      {
       "t": "We regret … (tell) you that your flight has been cancelled.",
       "c": 0,
       "why": "Официально «с сожалением сообщаем»: regret *to tell*."
      },
      {
       "t": "Jack regrets … (break) his neighbour's window.",
       "c": 1,
       "why": "Жалеет о сделанном: regrets *breaking*."
      }
     ],
     "why": "*to* — не забыть сделать, остановиться, чтобы, с сожалением сообщить. *-ing* — помнить / не забыть то, что было; перестать; жалеть о сделанном.",
     "retry": {
      "cols": [
       "to + глагол",
       "-ing"
      ],
      "cards": [
       {
        "t": "Don't forget … (return) your library books.",
        "c": 0,
        "why": "Не забудь вернуть — дело впереди: forget *to return*."
       },
       {
        "t": "I remember … (fall) off my bike when I was six.",
        "c": 1,
        "why": "Помню то, что было: remember *falling*."
       },
       {
        "t": "We stopped … (take) a photo of the castle.",
        "c": 0,
        "why": "Остановились, *чтобы* сфотографировать: stopped *to take*."
       },
       {
        "t": "My brother has stopped … (eat) junk food.",
        "c": 1,
        "why": "Перестал есть фастфуд: stopped *eating*."
       },
       {
        "t": "The school regrets … (inform) parents that the trip is cancelled.",
        "c": 0,
        "why": "Официально «с сожалением сообщает»: regrets *to inform*."
       },
       {
        "t": "Do you regret … (move) to the city?",
        "c": 1,
        "why": "Жалеешь о том, что уже сделал: regret *moving*."
       }
      ],
      "why": "*to* — не забыть сделать, остановиться, чтобы, с сожалением сообщить. *-ing* — помнить то, что было; перестать; жалеть о сделанном."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки в истории",
   "hint": "Дело впереди (не забыть сделать) — *to*. Жалеть о сделанном, помнить то, что было, перестать — *-ing*.",
   "items": [
    {
     "task": "В истории две ошибки: глагол после remember, forget, stop или regret стоит не в той форме. Нажми на эти глаголы.",
     "text": "Last month Mr Hall forgot to lock his garage, and a thief stole his new bike. He really regrets to leave the door open that night. Now he always remembers to lock it. He has also stopped to keep money in the garage.",
     "ok": [
      20,
      38
     ],
     "notes": {
      "6": "*forgot to lock* — верно: надо было запереть, но забыл.",
      "31": "*remembers to lock* — верно: не забывает запереть."
     },
     "why": "Ошибки: *regrets to leave* → regrets *leaving* (жалеет о сделанном); *stopped to keep* → stopped *keeping* (перестал хранить). А forgot *to lock* и remembers *to lock* — верно.",
     "retry": {
      "task": "В истории две ошибки: глагол после remember, forget, stop или regret стоит не в той форме. Нажми на эти глаголы.",
      "text": "When I was little, I forgot to close the gate, and our dog ran away. I still remember to look for him all night! Now I never forget checking the gate. And I've stopped leaving it open even for a minute.",
      "ok": [
       19,
       28
      ],
      "notes": {
       "7": "*forgot to close* — верно: надо было закрыть, но забыл.",
       "34": "*stopped leaving* — верно: перестал оставлять."
      },
      "why": "Ошибки: *remember to look* → remember *looking* (помню, как искал, — это было); *never forget checking* → never forget *to check* (не забываю проверить — дело впереди). А forgot *to close* и stopped *leaving* — верно."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи одним предложением",
   "hint": "Помню то, что было, — remember + -ing. Перестал — stop + -ing. Не забудь сделать — remember / don't forget + to.",
   "items": [
    {
     "src": "I locked the door. I remember it clearly.",
     "task": "Перепиши, начни так: I clearly remember …",
     "answers": [
      "I clearly remember locking the door."
     ],
     "why": "Помню то, что *уже сделал*: remember *locking*.",
     "wrong": [
      {
       "a": [
        "I clearly remember to lock the door."
       ],
       "why": "*remember to lock* — «не забыть запереть». А дверь уже заперта: *remember locking*."
      }
     ],
     "other": "Начни так: I clearly remember … и поставь глагол в форму -ing.",
     "retry": {
      "src": "I posted the letter. I remember it.",
      "task": "Перепиши, начни так: I remember …",
      "answers": [
       "I remember posting the letter."
      ],
      "why": "Помню то, что *уже сделал*: remember *posting*.",
      "wrong": [
       {
        "a": [
         "I remember to post the letter."
        ],
        "why": "*remember to post* — «не забыть отправить». А письмо уже отправлено: *remember posting*."
       }
      ],
      "other": "Начни так: I remember … и поставь глагол в форму -ing."
     }
    },
    {
     "src": "Lucy doesn't bite her nails any more.",
     "task": "Перепиши, начни так: Lucy has stopped …",
     "answers": [
      "Lucy has stopped biting her nails.",
      "Lucy's stopped biting her nails."
     ],
     "why": "«Больше не грызёт» — *перестала*: has stopped *biting*.",
     "wrong": [
      {
       "a": [
        "Lucy has stopped to bite her nails."
       ],
       "why": "*stopped to bite* — «остановилась, чтобы погрызть». А Люси перестала: *stopped biting*."
      }
     ],
     "other": "Начни так: Lucy has stopped … и поставь глагол в форму -ing.",
     "retry": {
      "src": "My cousin doesn't eat meat any more.",
      "task": "Перепиши, начни так: My cousin has stopped …",
      "answers": [
       "My cousin has stopped eating meat.",
       "My cousin's stopped eating meat."
      ],
      "why": "«Больше не ест» — *перестал*: has stopped *eating*.",
      "wrong": [
       {
        "a": [
         "My cousin has stopped to eat meat."
        ],
        "why": "*stopped to eat* — «остановился, чтобы поесть». А он перестал: *stopped eating*."
       }
      ],
      "other": "Начни так: My cousin has stopped … и поставь глагол в форму -ing."
     }
    },
    {
     "src": "You must call Gran tonight. Don't forget!",
     "task": "Перепиши, начни так: Don't forget …",
     "answers": [
      "Don't forget to call Gran tonight.",
      "Do not forget to call Gran tonight."
     ],
     "why": "Не забудь *сделать* — дело впереди: don't forget *to call*.",
     "wrong": [
      {
       "a": [
        "Don't forget calling Gran tonight."
       ],
       "why": "*forget calling* — «забыть, что звонил». А звонок впереди: *don't forget to call*."
      }
     ],
     "other": "Начни так: Don't forget … и дальше to + глагол.",
     "retry": {
      "src": "You have to buy bread on the way home. Remember!",
      "task": "Перепиши, начни так: Remember …",
      "answers": [
       "Remember to buy bread on the way home."
      ],
      "why": "Не забудь *сделать* — дело впереди: remember *to buy*.",
      "wrong": [
       {
        "a": [
         "Remember buying bread on the way home."
        ],
        "why": "*remember buying* — «помнить, что покупал». А покупка впереди: *remember to buy*."
       }
      ],
      "other": "Начни так: Remember … и дальше to + глагол."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*to* — дело впереди, его надо (было) сделать. *-ing* — дело уже было или прекратилось.",
   "items": [
    {
     "q": "В четырёх фразах речь о деле, которое *надо (было) сделать*. Какая фраза лишняя?",
     "cards": [
      {
       "t": "remember locking the door",
       "ok": true,
       "why": "*remember locking* — «помню, что запирал»: дело уже сделано. Поэтому лишняя."
      },
      {
       "t": "remember to lock the door",
       "why": "*remember to lock* — не забыть запереть: дело впереди."
      },
      {
       "t": "forget to feed the cat",
       "why": "*forget to feed* — забыть покормить: надо было сделать."
      },
      {
       "t": "stop to buy some bread",
       "why": "*stop to buy* — остановиться, чтобы купить: дело впереди."
      },
      {
       "t": "regret to tell you",
       "why": "*regret to tell* — с сожалением сообщить: сообщение впереди."
      }
     ],
     "why": "*to* — дело впереди; *-ing* — дело уже было.",
     "retry": {
      "q": "В четырёх фразах речь о том, что *уже было или прекратилось*. Какая фраза лишняя?",
      "cards": [
       {
        "t": "forget to bring the tickets",
        "ok": true,
        "why": "*forget to bring* — забыть взять билеты: это дело надо было сделать. Поэтому лишняя."
       },
       {
        "t": "remember meeting her",
        "why": "*remember meeting* — помню нашу встречу: она уже была."
       },
       {
        "t": "regret saying that",
        "why": "*regret saying* — жалею, что сказал: уже сказал."
       },
       {
        "t": "stop arguing",
        "why": "*stop arguing* — перестать спорить: спор прекращается."
       },
       {
        "t": "never forget seeing the sea",
        "why": "*never forget seeing* — не забуду, как увидел море: это было."
       }
      ],
      "why": "*-ing* — дело уже было или прекратилось; *to* — дело впереди."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Дело впереди — *to*. Уже было, перестать, жалеть о сделанном — *-ing*. *regret to* — только «с сожалением сообщаем».",
   "items": [
    {
     "q": "Правильно ли выбрана форма?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I'll never forget visiting the law court with our class.",
       "ok": true,
       "why": "Всё верно: не забуду то, что *было*, — never forget visiting.",
       "brief": "Уже было — -ing."
      },
      {
       "s": "Please remember switching off your phones in the cinema.",
       "ok": false,
       "why": "Просят не забыть *сделать* — remember *to switch off*.",
       "brief": "Не забыть сделать — to."
      },
      {
       "s": "We regret to inform you that the train is delayed.",
       "ok": true,
       "why": "Всё верно: официально «с сожалением сообщаем» — regret to inform.",
       "brief": "Сообщение — regret to."
      },
      {
       "s": "Kevin regrets to steal sweets from the shop.",
       "ok": false,
       "why": "Кевин жалеет о *сделанном* — regrets *stealing*.",
       "brief": "Жалеть о сделанном — -ing."
      },
      {
       "s": "The bus stopped to pick up more passengers.",
       "ok": true,
       "why": "Всё верно: автобус остановился, *чтобы* взять пассажиров, — stopped to pick up.",
       "brief": "Остановился, чтобы — to."
      },
      {
       "s": "Stop to text your friends and listen to me!",
       "ok": false,
       "why": "«Перестань переписываться» — stop *texting*.",
       "brief": "Перестать — -ing."
      }
     ],
     "why": "*to* — не забыть сделать, остановиться, чтобы, сообщить. *-ing* — помнить то, что было, перестать, жалеть о сделанном.",
     "retry": {
      "q": "Правильно ли выбрана форма?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "I remember reading this book when I was little.",
        "ok": true,
        "why": "Всё верно: помню то, что *было*, — remember reading.",
        "brief": "Уже было — -ing."
       },
       {
        "s": "Don't forget bringing your ID card to the exam.",
        "ok": false,
        "why": "Не забудь *сделать* — don't forget *to bring*.",
        "brief": "Не забыть сделать — to."
       },
       {
        "s": "Anna regrets lending her phone to a stranger.",
        "ok": true,
        "why": "Всё верно: жалеет о *сделанном* — regrets lending.",
        "brief": "Жалеть о сделанном — -ing."
       },
       {
        "s": "The theatre regrets announcing that tonight's show is cancelled.",
        "ok": false,
        "why": "Это официальное сообщение — regrets *to announce*.",
        "brief": "Сообщение — regret to."
       },
       {
        "s": "He stopped running because his leg hurt.",
        "ok": true,
        "why": "Всё верно: *перестал* бежать — stopped running.",
        "brief": "Перестать — -ing."
       },
       {
        "s": "On the way to the beach, we stopped buying some water at a petrol station.",
        "ok": false,
        "why": "Остановились, *чтобы* купить воды, — stopped *to buy*.",
        "brief": "Остановились, чтобы — to."
       }
      ],
      "why": "*to* — не забыть сделать, остановиться, чтобы, сообщить. *-ing* — помнить то, что было, перестать, жалеть о сделанном."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Подумай, что хотел сказать человек: дело впереди или уже было? Сожалеет о сделанном или официально сообщает?",
   "items": [
    {
     "s": "Ella forgot posting the letter, so it's still in her bag.",
     "bad": 2,
     "fix": [
      "to post"
     ],
     "why": "Письмо всё ещё в сумке — Элла *забыла его отправить*: forgot *to post*.",
     "wrong": [
      {
       "a": [
        "post"
       ],
       "why": "После forget нужно *to* + глагол или *-ing*. «Забыла отправить» — *to post*."
      }
     ],
     "pick": {
      "1": "*forgot* на месте. Ошибка в форме глагола после него."
     },
     "retry": {
      "s": "Max forgot buying a ticket, so he had to pay a fine on the bus.",
      "bad": 2,
      "fix": [
       "to buy"
      ],
      "why": "Макс заплатил штраф — он *забыл купить* билет: forgot *to buy*.",
      "wrong": [
       {
        "a": [
         "buy"
        ],
        "why": "После forget нужно *to* + глагол или *-ing*. «Забыл купить» — *to buy*."
       }
      ],
      "pick": {
       "1": "*forgot* на месте. Ошибка в форме глагола после него."
      }
     }
    },
    {
     "s": "We regret informing passengers that the 10:15 train to London is cancelled.",
     "bad": 2,
     "fix": [
      "to inform"
     ],
     "why": "Это официальное объявление «с сожалением сообщаем»: regret *to inform*.",
     "wrong": [
      {
       "a": [
        "inform"
       ],
       "why": "После regret нужно *to* + глагол или *-ing*. «С сожалением сообщаем» — *to inform*."
      }
     ],
     "pick": {
      "1": "*regret* на месте. Ошибка в форме глагола после него."
     },
     "retry": {
      "s": "The museum regrets telling visitors that the café is closed today.",
      "bad": 3,
      "fix": [
       "to tell"
      ],
      "why": "Это официальное объявление «с сожалением сообщает»: regrets *to tell*.",
      "wrong": [
       {
        "a": [
         "tell"
        ],
        "why": "После regret нужно *to* + глагол или *-ing*. «С сожалением сообщает» — *to tell*."
       }
      ],
      "pick": {
       "2": "*regrets* на месте. Ошибка в форме глагола после него."
      }
     }
    }
   ]
  }
 ],
 "id": "sp11-remember-stop-regret",
 "grade": 11,
 "group": "10+"
};
