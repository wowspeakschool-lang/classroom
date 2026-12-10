/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-past-simple-vs-continuous",
 "grade": 8,
 "group": "10+",
 "module": "Module 1 · Socialising",
 "topic": "Past Simple vs Past Continuous",
 "title": "Past Simple или Past Continuous: walked или was walking?",
 "memo": {
  "rule": "{b:Past Simple} — действие *случилось* (целиком, коротко, одно за другим). {o:Past Continuous} — действие *шло*, было в процессе.",
  "table": {
   "head": [
    "",
    "{b:Past Simple} — сделал",
    "{o:Past Continuous} — делал, шло"
   ],
   "rows": [
    [
     "*Время указано*",
     "At 7 we {b:had} dinner.\nВ 7 мы поужинали (сели ужинать в 7).",
     "At 7 we {o:were having} dinner.\nВ 7 мы ужинали (ужин уже шёл)."
    ],
    [
     "*Одно прервало другое*",
     "короткое, вмешалось:\n…when the phone {b:rang}.\n…когда зазвонил телефон.",
     "длинное, его прервали:\nI {o:was sleeping}…\nЯ спал…"
    ],
    [
     "*Несколько действий*",
     "по очереди:\nHe {b:got} up, {b:dressed} and {b:left}.\nОн встал, оделся и ушёл.",
     "в одно время, разные люди:\nI {o:was reading} while Sam {o:was playing}.\nЯ читал, а Сэм играл."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I was walking home when I was seeing a fox.",
    "good": "I was walking home when I saw a fox.",
    "why": "Короткое действие, которое прервало, — Past Simple."
   },
   {
    "bad": "While I did my homework, my sister was playing the piano.",
    "good": "While I was doing my homework, my sister was playing the piano.",
    "why": "Одновременно — Past Continuous в обеих частях."
   },
   {
    "bad": "He was getting up, was dressing and was leaving.",
    "good": "He got up, dressed and left.",
    "why": "Одно за другим — Past Simple."
   }
  ],
  "remember": "Обычно {p:while} + длинное действие ({o:was cooking}), {p:when} + короткое ({b:came}): I {o:was cooking} {p:when} Tom {b:came}. {p:While} I {o:was cooking}, Tom {b:came}.",
  "note": "*as* = «когда, пока» — работает как when или while (смотри первый пример).",
  "examples": [
   {
    "en": "As Alex was dancing, he slipped and fell down.",
    "ru": "Когда Алекс танцевал, он поскользнулся и упал."
   },
   {
    "en": "I was walking home when it started to rain.",
    "ru": "Я шёл домой, когда начался дождь."
   },
   {
    "en": "Chris came in, said hello and sat down.",
    "ru": "Крис вошёл, поздоровался и сел."
   },
   {
    "en": "Emma was singing while her friends were playing the guitar.",
    "ru": "Эмма пела, а её друзья играли на гитаре."
   },
   {
    "en": "At seven o'clock we were having dinner.",
    "ru": "В семь часов мы ужинали."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Одно за другим или в одно время?",
   "hint": "Глаголы через запятую и and, всё по порядку — Past Simple. Двое делают каждый своё, связка while — Past Continuous.",
   "items": [
    {
     "cols": [
      "Одно за другим (Past Simple)",
      "В одно время (Past Continuous)"
     ],
     "why": "По очереди — Past Simple (did, did, did). Одновременно, разные люди — Past Continuous в обеих частях (was doing while … was doing).",
     "cards": [
      {
       "t": "Kate opened the box, took out a card and read it.",
       "c": 0,
       "why": "Открыла → достала → прочитала: по очереди, Past Simple."
      },
      {
       "t": "Leo got off the bus, crossed the road and went into the café.",
       "c": 0,
       "why": "Вышел → перешёл → зашёл: по очереди, Past Simple."
      },
      {
       "t": "The guests arrived, said hello and sat down.",
       "c": 0,
       "why": "Пришли → поздоровались → сели: по очереди, Past Simple."
      },
      {
       "t": "Kate was reading while her brother was playing a game.",
       "c": 1,
       "why": "Кейт читала, а брат играл — в одно время, Past Continuous."
      },
      {
       "t": "Dad was washing up while Mum was drying the plates.",
       "c": 1,
       "why": "Папа мыл, а мама вытирала — в одно время."
      },
      {
       "t": "The girls were chatting while the boys were playing football.",
       "c": 1,
       "why": "Девочки болтали, а мальчики играли — в одно время."
      }
     ],
     "retry": {
      "cols": [
       "Одно за другим (Past Simple)",
       "В одно время (Past Continuous)"
      ],
      "why": "По очереди — Past Simple (did, did, did). Одновременно, разные люди — Past Continuous в обеих частях (was doing while … was doing).",
      "cards": [
       {
        "t": "Mia woke up, had a shower and got dressed.",
        "c": 0,
        "why": "Проснулась → приняла душ → оделась: по очереди."
       },
       {
        "t": "The teacher came in, opened the window and smiled.",
        "c": 0,
        "why": "Вошла → открыла окно → улыбнулась: по очереди."
       },
       {
        "t": "We bought tickets, found our seats and watched the film.",
        "c": 0,
        "why": "Купили → нашли места → посмотрели: по очереди."
       },
       {
        "t": "Ann was singing while Tom was playing the guitar.",
        "c": 1,
        "why": "Анна пела, а Том играл — в одно время."
       },
       {
        "t": "I was cooking while my friends were decorating the room.",
        "c": 1,
        "why": "Я готовил, а друзья украшали комнату — в одно время."
       },
       {
        "t": "The kids were swimming while their parents were sunbathing.",
        "c": 1,
        "why": "Дети плавали, а родители загорали — в одно время."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Шло или случилось?",
   "hint": "Длинное, шло в тот момент — was/were + -ing. Короткое, прервало другое — Past Simple.",
   "items": [
    {
     "q": "I ___ along the street when I met my old teacher.",
     "opts": [
      {
       "t": "was walking",
       "ok": true,
       "why": "Прогулка *шла*, и её прервала встреча — Past Continuous."
      },
      {
       "t": "walked",
       "why": "*walked* — «прошёл» целиком. Но встреча случилась *во время* прогулки: was walking."
      },
      {
       "t": "were walking",
       "why": "С I — *was*."
      }
     ],
     "retry": {
      "q": "Dad ___ the car when it started to rain.",
      "opts": [
       {
        "t": "was washing",
        "ok": true,
        "why": "Мытьё *шло*, и тут начался дождь — Past Continuous."
       },
       {
        "t": "washed",
        "why": "*washed* — «помыл» целиком. Но дождь начался *во время* мытья: was washing."
       },
       {
        "t": "were washing",
        "why": "Папа один — *was*."
       }
      ]
     }
    },
    {
     "q": "We were watching a film when the lights suddenly ___ out.",
     "opts": [
      {
       "t": "went",
       "ok": true,
       "why": "Свет погас разом — короткое действие, прервало фильм: Past Simple *went*."
      },
      {
       "t": "were going",
       "why": "Свет не гас долго — он погас в один миг: *went*."
      },
      {
       "t": "go",
       "why": "Это было в прошлом: *went*."
      }
     ],
     "retry": {
      "q": "Sam was skating when he ___ over.",
      "opts": [
       {
        "t": "fell",
        "ok": true,
        "why": "Падение — миг, короткое действие: Past Simple *fell*."
       },
       {
        "t": "was falling",
        "why": "Сэм не падал долго — он упал в один миг: *fell*."
       },
       {
        "t": "falls",
        "why": "Это было в прошлом: *fell*."
       }
      ]
     }
    },
    {
     "q": "Yesterday at 6 pm we ___ dinner, so I couldn't answer your call.",
     "opts": [
      {
       "t": "were having",
       "ok": true,
       "why": "В 6 ужин уже *шёл* — поэтому не смог ответить: were having."
      },
      {
       "t": "had",
       "why": "*had dinner at 6* — «поужинали в 6», просто факт. А тут ужин шёл как раз в тот момент: were having."
      },
      {
       "t": "was having",
       "why": "С we — *were*."
      }
     ],
     "retry": {
      "q": "At midnight my little brother ___, so we talked quietly.",
      "opts": [
       {
        "t": "was sleeping",
        "ok": true,
        "why": "В полночь сон уже *шёл* — поэтому говорили тихо: was sleeping."
       },
       {
        "t": "slept",
        "why": "*slept at midnight* — «поспал в полночь», просто факт. А тут он спал как раз в тот момент: was sleeping."
       },
       {
        "t": "were sleeping",
        "why": "Брат один — *was*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что случилось на дискотеке",
   "hint": "Что шло — was/were + -ing. Что случилось вдруг или по очереди — Past Simple.",
   "items": [
    {
     "names": [
      "Ella",
      "Sam"
     ],
     "scene": "Сэм рассказывает Элле, что случилось на школьной дискотеке.",
     "lines": [
      {
       "who": 0,
       "t": "Sam, what happened to your arm?"
      },
      {
       "who": 1,
       "t": "I hurt it at the school disco. I ___ with Lucy when I slipped on some juice.",
       "opts": [
        {
         "t": "was dancing",
         "ok": true,
         "why": "Танец *шёл* — и его прервало падение: was dancing."
        },
        {
         "t": "danced",
         "why": "*danced* — «потанцевал» целиком. А поскользнулся он *во время* танца: was dancing."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! What did you do?"
      },
      {
       "who": 1,
       "t": "I ___ up, said 'I'm fine!' and went on dancing.",
       "opts": [
        {
         "t": "got",
         "ok": true,
         "why": "Действия по очереди: got up → said → went on. Все — Past Simple."
        },
        {
         "t": "was getting",
         "why": "Это цепочка действий одно за другим — Past Simple: *got* up."
        }
       ]
      },
      {
       "who": 0,
       "t": "Did anyone see you fall?"
      },
      {
       "who": 1,
       "t": "Not many people. When I fell, the DJ ___ a really loud song.",
       "opts": [
        {
         "t": "was playing",
         "ok": true,
         "why": "Песня уже *играла*, когда он упал: was playing."
        },
        {
         "t": "played",
         "why": "*played* — песня началась бы после падения. А она звучала уже в тот момент: was playing."
        }
       ]
      },
      {
       "who": 0,
       "t": "Poor you! And I ___ at home while you were having fun.",
       "opts": [
        {
         "t": "was studying",
         "ok": true,
         "why": "С I — *was*; два дела шли одновременно: was studying … were having."
        },
        {
         "t": "were studying",
         "why": "С I — *was*: I was studying."
        },
        {
         "t": "was study",
         "why": "После was — глагол с -ing: *studying*."
        }
       ]
      }
     ],
     "why": "Что шло (was dancing, was playing, was studying) — Past Continuous. Что случилось вдруг или по очереди (slipped, got up, said) — Past Simple.",
     "retry": {
      "names": [
       "Kate",
       "Jack"
      ],
      "scene": "Джек рассказывает Кейт про вчерашний поход.",
      "lines": [
       {
        "who": 0,
        "t": "How was the hike yesterday?"
       },
       {
        "who": 1,
        "t": "Amazing! We ___ through the forest when we saw a huge deer.",
        "opts": [
         {
          "t": "were walking",
          "ok": true,
          "why": "Прогулка *шла*, и тут они увидели оленя: were walking."
         },
         {
          "t": "walked",
          "why": "*walked* — «прошли» целиком. А оленя увидели *во время* прогулки: were walking."
         }
        ]
       },
       {
        "who": 0,
        "t": "Wow! What did it do?"
       },
       {
        "who": 1,
        "t": "It looked at us, ___ around and ran away.",
        "opts": [
         {
          "t": "turned",
          "ok": true,
          "why": "По очереди: looked → turned → ran. Все — Past Simple."
         },
         {
          "t": "was turning",
          "why": "Это цепочка действий одно за другим — Past Simple: *turned*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you take a photo?"
       },
       {
        "who": 1,
        "t": "No! At that moment I ___ a sandwich, so my hands were busy.",
        "opts": [
         {
          "t": "was eating",
          "ok": true,
          "why": "В тот момент еда *шла* — руки были заняты: was eating."
         },
         {
          "t": "ate",
          "why": "*ate* — «съел» целиком. А тут бутерброд был в руках как раз в тот момент: was eating."
         }
        ]
       },
       {
        "who": 0,
        "t": "Ha! I ___ my room while you were having adventures.",
        "opts": [
         {
          "t": "was tidying",
          "ok": true,
          "why": "С I — *was*; два дела шли одновременно: was tidying … were having."
         },
         {
          "t": "were tidying",
          "why": "С I — *was*: I was tidying."
         },
         {
          "t": "was tidy",
          "why": "После was — глагол с -ing: *tidying*."
         }
        ]
       }
      ],
      "why": "Что шло (were walking, was eating, was tidying) — Past Continuous. Что случилось вдруг или по очереди (saw, looked, turned, ran) — Past Simple."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь глагол в нужное время",
   "say": "Впиши глагол из скобок: Past Simple или Past Continuous.",
   "hint": "Шло, было в процессе — was/were + -ing. Короткое, прервало — Past Simple. «В 9 часов» + в процессе — тоже Past Continuous.",
   "items": [
    {
     "q": "I ___ (read) in bed when I heard a strange noise.",
     "answers": [
      "was reading"
     ],
     "why": "Чтение *шло*, его прервал шум (heard) — Past Continuous: was reading.",
     "wrong": [
      {
       "a": [
        "read"
       ],
       "why": "Чтение *шло*, когда раздался шум — нужен Past Continuous: was reading."
      },
      {
       "a": [
        "were reading"
       ],
       "why": "С I — *was*."
      }
     ],
     "other": "Длинное действие, его прервали: was + read + -ing.",
     "retry": {
      "q": "Kate ___ (cook) dinner when she cut her finger.",
      "answers": [
       "was cooking"
      ],
      "why": "Готовка *шла*, её прервал порез (cut) — Past Continuous: was cooking.",
      "wrong": [
       {
        "a": [
         "cooked"
        ],
        "why": "Готовка *шла*, когда она порезалась — нужен Past Continuous: was cooking."
       },
       {
        "a": [
         "were cooking"
        ],
        "why": "Кейт одна — *was*."
       }
      ],
      "other": "Длинное действие, его прервали: was + cook + -ing."
     }
    },
    {
     "q": "Tom was skateboarding in the park when he ___ (fall) off.",
     "answers": [
      "fell"
     ],
     "why": "Падение — короткое, прервало катание: Past Simple *fell*.",
     "wrong": [
      {
       "a": [
        "was falling"
       ],
       "why": "Падение — миг, оно прервало катание: Past Simple *fell*."
      },
      {
       "a": [
        "falled"
       ],
       "why": "*fall* — неправильный глагол: *fell*."
      }
     ],
     "other": "Короткое действие — Past Simple от fall.",
     "retry": {
      "q": "We were playing tennis when it ___ (start) to rain.",
      "answers": [
       "started"
      ],
      "why": "Дождь начался — короткое действие, прервало игру: Past Simple *started*.",
      "wrong": [
       {
        "a": [
         "was starting"
        ],
        "why": "Дождь начался в один миг и прервал игру: Past Simple *started*."
       },
       {
        "a": [
         "start",
         "starts"
        ],
        "why": "Это было в прошлом: *started*."
       }
      ],
      "other": "Короткое действие — Past Simple от start."
     }
    },
    {
     "q": "At nine o'clock this morning Dad ___ (drive) to work, so he couldn't answer my call.",
     "answers": [
      "was driving"
     ],
     "why": "В 9 часов папа уже был в дороге — Past Continuous: was driving.",
     "wrong": [
      {
       "a": [
        "drove"
       ],
       "why": "*drove at nine* — «поехал в 9». А в 9 он уже был в пути, поэтому не ответил: was driving."
      },
      {
       "a": [
        "were driving"
       ],
       "why": "Папа один — *was*."
      }
     ],
     "other": "В тот момент действие шло: was + drive + -ing.",
     "retry": {
      "q": "At this time yesterday we ___ (fly) to Spain.",
      "answers": [
       "were flying"
      ],
      "why": "Вчера в это время полёт *шёл* — Past Continuous: were flying.",
      "wrong": [
       {
        "a": [
         "flew"
        ],
        "why": "*flew* — «слетали» целиком. А тут: вчера в это время мы были в полёте — were flying."
       },
       {
        "a": [
         "was flying"
        ],
        "why": "С we — *were*."
       }
      ],
      "other": "В тот момент действие шло: were + fly + -ing."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Что это значит?",
   "hint": "Past Continuous — действие уже шло в тот момент. Past Simple в обеих частях — по очереди: сначала одно, потом другое.",
   "items": [
    {
     "q": "Прочитай предложение. Верно ли объяснение после стрелки?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Past Continuous — уже шло; Past Simple — случилось (и если два действия, то по очереди).",
     "rows": [
      {
       "s": "When Tom arrived, we were having dinner. → Ужин уже шёл, когда пришёл Том.",
       "ok": true,
       "why": "were having — ужин уже шёл, Том пришёл посреди него.",
       "brief": "Ужин уже шёл."
      },
      {
       "s": "When Tom arrived, we had dinner. → Ужин уже шёл, когда пришёл Том.",
       "ok": false,
       "why": "Past Simple в обеих частях — по очереди: Том пришёл, *потом* мы поужинали.",
       "brief": "Сначала пришёл Том, потом поужинали."
      },
      {
       "s": "At 7 o'clock I was doing my homework. → В 7 часов я как раз делал уроки.",
       "ok": true,
       "why": "was doing — в 7 уроки уже шли.",
       "brief": "В 7 уроки шли."
      },
      {
       "s": "At 7 o'clock I did my homework. → В 7 часов я был в самой середине уроков.",
       "ok": false,
       "why": "did — «сделал (сел делать) в 7», просто факт. В середине процесса — was doing.",
       "brief": "В 7 сел за уроки."
      },
      {
       "s": "I was crossing the road when I dropped my phone. → Телефон упал, пока я переходил дорогу.",
       "ok": true,
       "why": "was crossing — шёл через дорогу, dropped — короткое, случилось посреди этого.",
       "brief": "Уронил, пока переходил."
      }
     ],
     "retry": {
      "q": "Прочитай предложение. Верно ли объяснение после стрелки?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Past Continuous — уже шло; Past Simple — случилось (и если два действия, то по очереди).",
      "rows": [
       {
        "s": "When Mum came in, we were watching TV. → Мы уже смотрели телевизор, когда вошла мама.",
        "ok": true,
        "why": "were watching — телевизор уже шёл, мама вошла посреди этого.",
        "brief": "Уже смотрели."
       },
       {
        "s": "When Mum came in, we turned off the TV. → Мы выключили телевизор ещё до прихода мамы.",
        "ok": false,
        "why": "Past Simple в обеих частях — по очереди: мама вошла, *потом* мы выключили.",
        "brief": "Сначала вошла мама, потом выключили."
       },
       {
        "s": "At noon the children were having lunch. → В полдень обед уже шёл.",
        "ok": true,
        "why": "were having — в полдень обед уже шёл.",
        "brief": "Обед шёл."
       },
       {
        "s": "At noon the children had lunch. → В полдень дети были в самой середине обеда.",
        "ok": false,
        "why": "had lunch at noon — «пообедали (сели обедать) в полдень», просто факт. В середине процесса — were having.",
        "brief": "В полдень сели обедать."
       },
       {
        "s": "Ann was skiing when she broke her leg. → Анна сломала ногу во время катания.",
        "ok": true,
        "why": "was skiing — катание шло, broke — короткое, случилось посреди него.",
        "brief": "Сломала во время катания."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что прервало?",
   "hint": "Короткое действие, которое прервало то, что шло, — в Past Simple (started, ran). То, что шло, — was/were + -ing.",
   "items": [
    {
     "task": "Нажми на глаголы в Past Simple — короткие действия, которые прервали то, что шло.",
     "text": "Yesterday I was having a picnic with my friends when it started to rain. We were packing our things when a dog ran up and took our sandwiches! While we were chasing the dog, Mia fell into a puddle.",
     "ok": [
      11,
      22,
      25,
      35
     ],
     "notes": {
      "3": "*was having* — Past Continuous: пикник шёл, его прервали.",
      "16": "*were packing* — Past Continuous: сборы шли, их прервала собака.",
      "31": "*were chasing* — Past Continuous: погоня шла, и тут Мия упала."
     },
     "why": "Past Simple — started, ran, took, fell: короткие действия. Они прервали то, что шло (was having, were packing, were chasing).",
     "retry": {
      "task": "Нажми на глаголы в Past Simple — короткие действия, которые прервали то, что шло.",
      "text": "Last Saturday Dad was painting the fence when our cat jumped on it. While Dad was shouting at the cat, my little brother knocked over the paint. Mum was taking photos and laughing!",
      "ok": [
       10,
       23
      ],
      "notes": {
       "4": "*was painting* — Past Continuous: покраска шла, её прервала кошка.",
       "16": "*was shouting* — Past Continuous: папа кричал, и тут брат опрокинул краску.",
       "29": "*was taking* — Past Continuous: мама в это время фотографировала. Это шло, а не прервало.",
       "32": "*(was) laughing* — Past Continuous: мама смеялась, это шло."
      },
      "why": "Past Simple — jumped, knocked: короткие действия. Они прервали то, что шло (was painting, was shouting)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини два предложения",
   "hint": "when + короткое действие (Past Simple), длинное — was/were + -ing. while — два длинных действия, оба в Past Continuous.",
   "items": [
    {
     "src": "I was riding my bike. I fell off.",
     "task": "Соедини в одно предложение через *when*.",
     "answers": [
      "I was riding my bike when I fell off.",
      "When I was riding my bike, I fell off."
     ],
     "why": "Короткое fell off прервало длинное was riding: … *when* I fell off.",
     "wrong": [
      {
       "a": [
        "I rode my bike when I fell off."
       ],
       "why": "Катание *шло* — нужен Past Continuous: was riding."
      },
      {
       "a": [
        "I was riding my bike when I was falling off."
       ],
       "why": "Падение — короткое: *fell* off."
      }
     ],
     "other": "I was riding my bike when … — после when короткое действие.",
     "retry": {
      "src": "We were walking home. We saw a rainbow.",
      "task": "Соедини в одно предложение через *when*.",
      "answers": [
       "We were walking home when we saw a rainbow.",
       "When we were walking home, we saw a rainbow."
      ],
      "why": "Короткое saw прервало длинное were walking: … *when* we saw a rainbow.",
      "wrong": [
       {
        "a": [
         "We walked home when we saw a rainbow."
        ],
        "why": "Дорога домой *шла* — нужен Past Continuous: were walking."
       },
       {
        "a": [
         "We were walking home when we were seeing a rainbow."
        ],
        "why": "Увидели — короткое действие: *saw*."
       }
      ],
      "other": "We were walking home when … — после when короткое действие."
     }
    },
    {
     "src": "Mum cooked dinner. Dad watched the news.",
     "task": "Это было *в одно время*. Соедини через *while*, глаголы — в Past Continuous.",
     "answers": [
      "Mum was cooking dinner while Dad was watching the news.",
      "While Mum was cooking dinner, Dad was watching the news.",
      "Dad was watching the news while Mum was cooking dinner.",
      "While Dad was watching the news, Mum was cooking dinner."
     ],
     "why": "Двое, каждый своё, в одно время: was cooking … while … was watching.",
     "wrong": [
      {
       "a": [
        "Mum cooked dinner while Dad watched the news."
       ],
       "why": "Нужно показать, что оба действия *шли*: was cooking, was watching."
      },
      {
       "a": [
        "Mum was cooking dinner while Dad watched the news."
       ],
       "why": "Обе части — в Past Continuous: … while Dad *was watching*."
      }
     ],
     "other": "Mum was cooking dinner while … — и вторая часть тоже в Past Continuous.",
     "retry": {
      "src": "Lucy did her homework. Her brother played computer games.",
      "task": "Это было *в одно время*. Соедини через *while*, глаголы — в Past Continuous.",
      "answers": [
       "Lucy was doing her homework while her brother was playing computer games.",
       "While Lucy was doing her homework, her brother was playing computer games.",
       "Her brother was playing computer games while Lucy was doing her homework.",
       "While her brother was playing computer games, Lucy was doing her homework."
      ],
      "why": "Двое, каждый своё, в одно время: was doing … while … was playing.",
      "wrong": [
       {
        "a": [
         "Lucy did her homework while her brother played computer games."
        ],
        "why": "Нужно показать, что оба действия *шли*: was doing, was playing."
       },
       {
        "a": [
         "Lucy was doing her homework while her brother played computer games."
        ],
        "why": "Обе части — в Past Continuous: … while her brother *was playing*."
       }
      ],
      "other": "Lucy was doing her homework while … — и вторая часть тоже в Past Continuous."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Прерванное — Past Continuous, прервавшее — Past Simple. По очереди — Past Simple, одновременно — Past Continuous.",
   "items": [
    {
     "q": "В каком предложении время выбрано неверно?",
     "cards": [
      {
       "t": "I was sleeping when the alarm clock rang.",
       "why": "Сон шёл (was sleeping), звонок прервал его (rang) — верно."
      },
      {
       "t": "She opened the door, smiled and said hello.",
       "why": "Цепочка по очереди — Past Simple. Верно."
      },
      {
       "t": "We were playing cards while Mum was cooking.",
       "why": "Одновременно — Past Continuous в обеих частях. Верно."
      },
      {
       "t": "He was falling off his bike when he rode in the park.",
       "ok": true,
       "why": "Наоборот! Катание шло — was riding, падение короткое — fell: He fell off his bike when he was riding in the park."
      }
     ],
     "why": "Длинное, шло — Past Continuous; короткое, прервало или по очереди — Past Simple.",
     "retry": {
      "q": "В каком предложении время выбрано неверно?",
      "cards": [
       {
        "t": "Dad was reading when the phone rang.",
        "why": "Чтение шло (was reading), звонок прервал его (rang) — верно."
       },
       {
        "t": "Kate got up, had breakfast and left.",
        "why": "Цепочка по очереди — Past Simple. Верно."
       },
       {
        "t": "The boys were swimming while the girls were playing volleyball.",
        "why": "Одновременно — Past Continuous в обеих частях. Верно."
       },
       {
        "t": "I was dropping my phone when I crossed the road.",
        "ok": true,
        "why": "Наоборот! Переход шёл — was crossing, телефон упал разом — dropped: I dropped my phone when I was crossing the road."
       }
      ],
      "why": "Длинное, шло — Past Continuous; короткое, прервало или по очереди — Past Simple."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное (можно два слова).",
   "hint": "Что шло в тот момент — was/were + -ing; короткое, прервавшее, — Past Simple.",
   "items": [
    {
     "s": "I walked home when I saw an accident.",
     "bad": 1,
     "fix": [
      "was walking"
     ],
     "why": "Я *шёл*, и тут увидел аварию — длинное действие прервали: *was walking*.",
     "wrong": [
      {
       "a": [
        "were walking"
       ],
       "why": "С I — *was*."
      },
      {
       "a": [
        "walking"
       ],
       "why": "Без was нельзя: *was walking*."
      }
     ],
     "pick": {
      "5": "*saw* — верно: увидел — короткое действие, Past Simple."
     },
     "retry": {
      "s": "Emma waited for the bus when it started to snow.",
      "bad": 1,
      "fix": [
       "was waiting"
      ],
      "why": "Эмма *ждала* автобус, и тут пошёл снег — длинное действие прервали: *was waiting*.",
      "wrong": [
       {
        "a": [
         "were waiting"
        ],
        "why": "Эмма одна — *was*."
       },
       {
        "a": [
         "waiting"
        ],
        "why": "Без was нельзя: *was waiting*."
       }
      ],
      "pick": {
       "7": "*started* — верно: снег начался — короткое действие, Past Simple."
      }
     }
    },
    {
     "s": "At 8 pm yesterday I did my homework, so I didn't hear the phone.",
     "bad": 5,
     "fix": [
      "was doing"
     ],
     "why": "В 8 вечера уроки *шли*, поэтому я не слышал телефон: *was doing*.",
     "wrong": [
      {
       "a": [
        "were doing"
       ],
       "why": "С I — *was*."
      },
      {
       "a": [
        "doing"
       ],
       "why": "Без was нельзя: *was doing*."
      }
     ],
     "pick": {
      "11": "*hear* — верно: didn't + глагол без окончания."
     },
     "retry": {
      "s": "At midnight Dad drove home, so he didn't answer my message.",
      "bad": 3,
      "fix": [
       "was driving"
      ],
      "why": "В полночь папа *был в дороге*, поэтому не ответил: *was driving*.",
      "wrong": [
       {
        "a": [
         "were driving"
        ],
        "why": "Папа один — *was*."
       },
       {
        "a": [
         "driving"
        ],
        "why": "Без was нельзя: *was driving*."
       }
      ],
      "pick": {
       "8": "*answer* — верно: didn't + глагол без окончания."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Длинное действие — was/were + -ing, короткое после when — Past Simple. Два длинных одновременно — while и Past Continuous в обеих частях.",
   "items": [
    {
     "ru": "Я шёл в школу, когда встретил Тома.",
     "words": [
      "I",
      "was",
      "walking",
      "to",
      "school",
      "when",
      "I",
      "met",
      "Tom"
     ],
     "extra": [
      "walked"
     ],
     "extraWhy": {
      "walked": "*walked* — «прошёл» целиком. А путь *шёл*, когда я встретил Тома: was walking."
     },
     "answer": "I was walking to school when I met Tom.",
     "alt": [
      "When I was walking to school, I met Tom.",
      "I met Tom when I was walking to school."
     ],
     "why": "Короткое (met) прервало длинное (was walking).",
     "other": "Начни с I was walking to school …",
     "retry": {
      "ru": "Мы играли в футбол, когда начался дождь.",
      "words": [
       "We",
       "were",
       "playing",
       "football",
       "when",
       "it",
       "started",
       "to",
       "rain"
      ],
      "extra": [
       "played"
      ],
      "extraWhy": {
       "played": "*played* — «сыграли» целиком. А игра *шла*, когда начался дождь: were playing."
      },
      "answer": "We were playing football when it started to rain.",
      "alt": [
       "When we were playing football, it started to rain.",
       "It started to rain when we were playing football."
      ],
      "why": "Короткое (started) прервало длинное (were playing).",
      "other": "Начни с We were playing football …"
     }
    },
    {
     "ru": "Лиза пела, а её друзья танцевали.",
     "words": [
      "Lisa",
      "was",
      "singing",
      "while",
      "her",
      "friends",
      "were",
      "dancing"
     ],
     "extra": [
      "sang"
     ],
     "extraWhy": {
      "sang": "*sang* — «спела». Но двое делали каждый своё в одно время — оба действия в Past Continuous: was singing."
     },
     "answer": "Lisa was singing while her friends were dancing.",
     "alt": [
      "While her friends were dancing, Lisa was singing.",
      "Her friends were dancing while Lisa was singing.",
      "While Lisa was singing, her friends were dancing."
     ],
     "why": "Одновременно, разные люди — Past Continuous в обеих частях.",
     "other": "Начни с Lisa was singing while …",
     "retry": {
      "ru": "Папа читал, а дети играли в саду.",
      "words": [
       "Dad",
       "was",
       "reading",
       "while",
       "the",
       "children",
       "were",
       "playing",
       "in",
       "the",
       "garden"
      ],
      "extra": [
       "read"
      ],
      "extraWhy": {
       "read": "*read* — «прочитал». Но двое делали каждый своё в одно время — оба действия в Past Continuous: was reading."
      },
      "answer": "Dad was reading while the children were playing in the garden.",
      "alt": [
       "While the children were playing in the garden, Dad was reading.",
       "The children were playing in the garden while Dad was reading.",
       "While Dad was reading, the children were playing in the garden."
      ],
      "why": "Одновременно, разные люди — Past Continuous в обеих частях.",
      "other": "Начни с Dad was reading while …"
     }
    }
   ]
  }
 ]
};
