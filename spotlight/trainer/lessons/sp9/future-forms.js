/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-future-forms",
 "grade": 9,
 "group": "10+",
 "module": "Module 4 · Technology",
 "topic": "Future forms (comparison)",
 "title": "will, be going to или Present Continuous?",
 "video": "10+/10+/Future tenses + school and jobs/11.09 Future tenses + school and jobs.mp4",
 "memo": {
  "rule": "Три способа сказать о будущем. Выбор зависит от того, *когда* ты решил и *откуда* знаешь, что так будет.",
  "table": {
   "head": [
    "",
    "Когда → пример"
   ],
   "rows": [
    [
     "{b:will}\n+ V",
     "решаю *прямо сейчас* или *думаю*, что так будет\n— No milk! — I{b:'ll buy} some.\n— Молока нет! — Я куплю.\nI think robots {b:will teach} us.\nДумаю, нас будут учить роботы."
    ],
    [
     "{o:be going to}\n+ V",
     "*план* (решил заранее) или вижу *признаки*\nI{o:'m going to learn} Chinese.\nСобираюсь учить китайский.\nLook! It{o:'s going to rain}.\nСмотри! Сейчас пойдёт дождь."
    ],
    [
     "{g:Present}\n{g:Continuous}",
     "*договорился*: есть время, место, билеты, другие люди\nI{g:'m meeting} Tom at 5 today.\nСегодня в 5 я встречаюсь с Томом."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "— The phone's ringing. — I'm going to answer it.",
    "good": "— The phone's ringing. — I'll answer it.",
    "why": "Решил только что — *will*."
   },
   {
    "bad": "Look at that dark sky! It will snow.",
    "good": "Look at that dark sky! It's going to snow.",
    "why": "Видны признаки — *be going to*."
   },
   {
    "bad": "I meet my friends at the cinema tonight.",
    "good": "I'm meeting my friends at the cinema tonight.",
    "why": "Уже договорились — Present Continuous."
   }
  ],
  "remember": "Решил {b:сейчас} или просто думаешь — {b:will}. Решил {o:заранее} или видишь признаки — {o:going to}. Уже {g:договорился} — {g:Present Continuous}.",
  "note": "Для договорённости можно сказать и *going to* (I'm going to meet Tom at 5 — тоже не ошибка), но лучше всего — Present Continuous. А *will* и Present Simple (I meet) здесь не подходят.",
  "examples": [
   {
    "en": "— This box is heavy. — I'll help you with it.",
    "ru": "— Эта коробка тяжёлая. — Я тебе помогу."
   },
   {
    "en": "I'm sure smartphones will be even smarter in ten years.",
    "ru": "Уверен, через десять лет смартфоны станут ещё умнее."
   },
   {
    "en": "I'm going to save up for a drone this year.",
    "ru": "В этом году я собираюсь копить на дрон."
   },
   {
    "en": "Watch out! You're going to drop the laptop!",
    "ru": "Осторожно! Ты сейчас уронишь ноутбук!"
   },
   {
    "en": "We're having a video call with Grandma at 7 tonight.",
    "ru": "Сегодня в 7 вечера у нас видеозвонок с бабушкой."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Решил сейчас или мнение — *will*. План или признаки — *going to*. Договорился (время, место, люди) — Present Continuous.",
   "items": [
    {
     "q": "— We've run out of printer paper. — Oh, really? ___ some on my way home.",
     "opts": [
      {
       "t": "I'll buy",
       "why": "*Oh, really?* — человек только что узнал и тут же решает: *I'll buy*.",
       "ok": true
      },
      {
       "t": "I'm going to buy",
       "why": "*going to* — для плана, решённого заранее. А здесь человек узнал о проблеме только сейчас (*Oh, really?*): *I'll buy*."
      },
      {
       "t": "I buy",
       "why": "*I buy* — о привычке. Решение в момент разговора — *I'll buy*."
      }
     ],
     "retry": {
      "q": "— I can't find my charger anywhere! — Don't worry, ___ you mine.",
      "opts": [
       {
        "t": "I'll lend",
        "why": "Человек узнал о проблеме и тут же решает: *I'll lend you mine*.",
        "ok": true
       },
       {
        "t": "I'm going to lend",
        "why": "*going to* — для плана, решённого заранее. А тут решение принято только что: *I'll lend*."
       },
       {
        "t": "I lend",
        "why": "*I lend* — о привычке. Решение в момент разговора — *I'll lend*."
       }
      ]
     }
    },
    {
     "q": "I've booked a table at the pizza place. We ___ there at 7 tonight.",
     "opts": [
      {
       "t": "are having dinner",
       "why": "Столик заказан, время известно — договорённость: Present Continuous, *are having dinner*.",
       "ok": true
      },
      {
       "t": "will have dinner",
       "why": "*will* — для решения прямо сейчас или мнения. А здесь всё уже договорено (столик заказан): *are having dinner*."
      },
      {
       "t": "have dinner",
       "why": "*We have dinner* — о том, что бывает обычно. Тут договорённость на сегодня: *are having dinner*."
      }
     ],
     "retry": {
      "q": "I've got an appointment with the dentist. ___ him tomorrow at 10.",
      "opts": [
       {
        "t": "I'm seeing",
        "why": "Есть запись к врачу на точное время — договорённость: Present Continuous, *I'm seeing*.",
        "ok": true
       },
       {
        "t": "I'll see",
        "why": "*will* — для решения прямо сейчас или мнения. А тут всё уже договорено (есть запись): *I'm seeing*."
       },
       {
        "t": "I see",
        "why": "*I see* — о том, что бывает обычно. Тут договорённость на завтра: *I'm seeing*."
       }
      ]
     }
    },
    {
     "q": "I think people ___ on the Moon one day.",
     "opts": [
      {
       "t": "will live",
       "why": "*I think* — мнение о далёком будущем: *will live*.",
       "ok": true
      },
      {
       "t": "are living",
       "why": "Present Continuous — для договорённостей (время, место, билеты). А это просто мнение: *will live*."
      },
      {
       "t": "live",
       "why": "*people live* — о том, что есть сейчас. Это мнение о будущем: *will live*."
      }
     ],
     "retry": {
      "q": "Maybe one day cars ___ without drivers everywhere.",
      "opts": [
       {
        "t": "will drive",
        "why": "*Maybe* — мнение о будущем: *will drive*.",
        "ok": true
       },
       {
        "t": "are driving",
        "why": "Present Continuous — для договорённостей. А это просто мнение о будущем: *will drive*."
       },
       {
        "t": "drive",
        "why": "*cars drive* — о том, что есть сейчас. *Maybe one day* — мнение о будущем: *will drive*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Что значит эта форма?",
   "say": "Прочитай фразу и реши, почему здесь выбрана именно эта форма будущего.",
   "hint": "will — решаю прямо сейчас или просто думаю. going to — решил заранее или вижу признаки. Present Continuous (am / is / are + V-ing) — уже договорился.",
   "items": [
    {
     "cols": [
      "Решаю сейчас / мнение",
      "План / признаки",
      "Договорённость"
     ],
     "why": "*will* — решение прямо сейчас или мнение. *be going to* — план, решённый заранее, или видимые признаки. Present Continuous — договорённость: есть время, место, билеты, другие люди.",
     "cards": [
      {
       "t": "— I'm cold. — I'll close the window.",
       "c": 0,
       "why": "Друг сказал, что ему холодно, и решение принято тут же — *will*."
      },
      {
       "t": "I'm going to learn to code this year.",
       "c": 1,
       "why": "Решил заранее — план: *going to*."
      },
      {
       "t": "I'm meeting Kate at the cinema at 7 tonight.",
       "c": 2,
       "why": "Есть время, место и другой человек — договорённость: Present Continuous."
      },
      {
       "t": "Look! That boy is going to fall off his bike.",
       "c": 1,
       "why": "*Look!* — видны признаки: *going to*."
      },
      {
       "t": "I think cars will fly in 50 years.",
       "c": 0,
       "why": "*I think* — мнение о будущем: *will*."
      },
      {
       "t": "I'm seeing the doctor at 10 tomorrow.",
       "c": 2,
       "why": "Запись к врачу на точное время — договорённость: Present Continuous."
      }
     ],
     "retry": {
      "cols": [
       "Решаю сейчас / мнение",
       "План / признаки",
       "Договорённость"
      ],
      "why": "*will* — решение прямо сейчас или мнение. *be going to* — план, решённый заранее, или видимые признаки. Present Continuous — договорённость: есть время, место, билеты, другие люди.",
      "cards": [
       {
        "t": "— Someone's at the door. — I'll get it.",
        "c": 0,
        "why": "Позвонили в дверь, и решение принято тут же — *will*."
       },
       {
        "t": "I'm going to save up for a new phone.",
        "c": 1,
        "why": "Решил заранее — план: *going to*."
       },
       {
        "t": "We're meeting outside the cinema at 6.",
        "c": 2,
        "why": "Договорились о месте и времени — Present Continuous."
       },
       {
        "t": "My phone is at 1%. It's going to die.",
        "c": 1,
        "why": "Заряд 1% — видны признаки: *going to*."
       },
       {
        "t": "I'm sure you'll love my present.",
        "c": 0,
        "why": "*I'm sure* — мнение о будущем: *will*."
       },
       {
        "t": "We're flying to Rome on Friday. Mum has bought the tickets.",
        "c": 2,
        "why": "Билеты куплены на точный день — договорённость: Present Continuous."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши нужную форму",
   "say": "Поставь глагол из скобок в подходящую форму будущего: will, be going to или Present Continuous.",
   "hint": "Ищи подсказку в ситуации: *Oh, really?* — решение сейчас; *I've decided* — план; *Look!* — признаки; билеты, время, договорились — Present Continuous.",
   "items": [
    {
     "q": "Look at that man on the ladder! He ___ (fall)!",
     "answers": [
      "is going to fall",
      "'s going to fall"
     ],
     "why": "*Look!* — видно, что человек вот-вот упадёт: признаки, *is going to fall*.",
     "wrong": [
      {
       "a": [
        "will fall",
        "'ll fall"
       ],
       "why": "*will* — для мнения или решения прямо сейчас. Здесь видны признаки (*Look!*): *is going to fall*."
      },
      {
       "a": [
        "is falling"
       ],
       "why": "*is falling* — «падает прямо сейчас». А он ещё не падает, но вот-вот упадёт: *is going to fall*."
      },
      {
       "a": [
        "falls"
       ],
       "why": "*falls* — о том, что бывает обычно. Тут видно, что он вот-вот упадёт: *is going to fall*."
      }
     ],
     "other": "Видны признаки — нужно *is going to* + глагол.",
     "retry": {
      "q": "Watch out! The ball ___ (hit) the window!",
      "answers": [
       "is going to hit",
       "'s going to hit"
      ],
      "why": "*Watch out!* — видно, что мяч вот-вот попадёт в окно: признаки, *is going to hit*.",
      "wrong": [
       {
        "a": [
         "will hit",
         "'ll hit"
        ],
        "why": "*will* — для мнения или решения прямо сейчас. Здесь видны признаки (*Watch out!*): *is going to hit*."
       },
       {
        "a": [
         "is hitting"
        ],
        "why": "*is hitting* — «попадает прямо сейчас». А мяч ещё летит: *is going to hit*."
       },
       {
        "a": [
         "hits"
        ],
        "why": "*hits* — о том, что бывает обычно. Тут видно, что вот-вот попадёт: *is going to hit*."
       }
      ],
      "other": "Видны признаки — нужно *is going to* + глагол."
     }
    },
    {
     "q": "We've got the tickets! We ___ (fly) to London on Friday morning.",
     "answers": [
      "are flying",
      "'re flying",
      "are going to fly",
      "'re going to fly"
     ],
     "why": "Билеты куплены, день известен — договорённость: лучше всего Present Continuous, *are flying* (*are going to fly* — тоже не ошибка).",
     "wrong": [
      {
       "a": [
        "will fly",
        "'ll fly"
       ],
       "why": "*will* — для решения прямо сейчас или мнения. А билеты уже куплены — договорённость: *are flying*."
      },
      {
       "a": [
        "fly"
       ],
       "why": "*We fly* — о том, что бывает обычно. Тут договорённость на пятницу: *are flying*."
      },
      {
       "a": [
        "is flying"
       ],
       "why": "*we* — *are*, а не is: *are flying*."
      }
     ],
     "other": "Есть договорённость — нужно Present Continuous: *are* + глагол с *-ing*.",
     "retry": {
      "q": "Mum has booked a table. We ___ (have) lunch with Grandma on Sunday.",
      "answers": [
       "are having",
       "'re having",
       "are going to have",
       "'re going to have"
      ],
      "why": "Столик заказан, день известен — договорённость: лучше всего Present Continuous, *are having* (*are going to have* — тоже не ошибка).",
      "wrong": [
       {
        "a": [
         "will have",
         "'ll have"
        ],
        "why": "*will* — для решения прямо сейчас или мнения. А столик уже заказан — договорённость: *are having*."
       },
       {
        "a": [
         "have"
        ],
        "why": "*We have* — о том, что бывает обычно. Тут договорённость на воскресенье: *are having*."
       },
       {
        "a": [
         "are haveing"
        ],
        "why": "*have* теряет немое e: *having*."
       }
      ],
      "other": "Есть договорённость — нужно Present Continuous: *are* + глагол с *-ing*."
     }
    },
    {
     "q": "— I don't understand this maths problem. — Oh, it's easy. I ___ (explain) it to you.",
     "answers": [
      "will explain",
      "'ll explain"
     ],
     "why": "Человек узнал о проблеме и тут же решает помочь: *I'll explain*.",
     "wrong": [
      {
       "a": [
        "am going to explain",
        "'m going to explain"
       ],
       "why": "*going to* — для плана, решённого заранее. А тут решение принято только что: *I'll explain*."
      },
      {
       "a": [
        "explain"
       ],
       "why": "*I explain* — о привычке. Решение в момент разговора — *I'll explain*."
      },
      {
       "a": [
        "am explaining",
        "'m explaining"
       ],
       "why": "Present Continuous — для договорённостей. Здесь решение прямо сейчас: *I'll explain*."
      }
     ],
     "other": "Решение прямо сейчас — *will* + глагол.",
     "retry": {
      "q": "— My bag is so heavy! — Give it to me. I ___ (carry) it.",
      "answers": [
       "will carry",
       "'ll carry"
      ],
      "why": "Человек видит, что сумка тяжёлая, и тут же решает помочь: *I'll carry it*.",
      "wrong": [
       {
        "a": [
         "am going to carry",
         "'m going to carry"
        ],
        "why": "*going to* — для плана, решённого заранее. А тут решение принято только что: *I'll carry*."
       },
       {
        "a": [
         "carry"
        ],
        "why": "*I carry* — о привычке. Решение в момент разговора — *I'll carry*."
       },
       {
        "a": [
         "am carrying",
         "'m carrying"
        ],
        "why": "Present Continuous — для договорённостей. Здесь решение прямо сейчас: *I'll carry*."
       }
      ],
      "other": "Решение прямо сейчас — *will* + глагол."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Выходные Сэма",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Договорился — Present Continuous. Решил заранее — going to. Решаешь прямо сейчас или просто думаешь — will.",
   "items": [
    {
     "names": [
      "Lily",
      "Sam"
     ],
     "scene": "Лили зовёт Сэма в субботу на выставку роботов, но у него уже есть дела.",
     "lines": [
      {
       "who": 0,
       "t": "Sam, do you want to come to the robot show on Saturday?"
      },
      {
       "who": 1,
       "t": "Sorry, I can't. ___ my cousins in the morning. We arranged it last week.",
       "opts": [
        {
         "t": "I'm meeting",
         "why": "Договорились на прошлой неделе — договорённость: *I'm meeting*.",
         "ok": true
        },
        {
         "t": "I'll meet",
         "why": "*will* — для решения прямо сейчас или мнения. А встречу договорили ещё на прошлой неделе: *I'm meeting*."
        },
        {
         "t": "I meet",
         "why": "*I meet* — о том, что бывает обычно. Тут договорённость на субботу: *I'm meeting*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What about the afternoon?"
      },
      {
       "who": 1,
       "t": "I've decided to tidy my room. ___ all my old cables and gadgets.",
       "opts": [
        {
         "t": "I'm going to sort out",
         "why": "*I've decided* — план, решённый заранее: *I'm going to sort out*.",
         "ok": true
        },
        {
         "t": "I'll sort out",
         "why": "*will* — для решения прямо сейчас. А Сэм уже решил (*I've decided*): *I'm going to sort out*."
        },
        {
         "t": "I sort out",
         "why": "*I sort out* — о привычке. Тут план на субботу: *I'm going to sort out*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Boring! Come with me instead. I'm sure ___ the robots.",
       "opts": [
        {
         "t": "you'll love",
         "why": "*I'm sure* — мнение о будущем: *you'll love*.",
         "ok": true
        },
        {
         "t": "you're loving",
         "why": "Present Continuous — для договорённостей, а *love* так обычно не употребляют. Это мнение: *you'll love*."
        },
        {
         "t": "you love",
         "why": "*you love* — о том, что есть сейчас. Сэм роботов ещё не видел — мнение о будущем: *you'll love*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK, you win. ___ my room on Sunday!",
       "opts": [
        {
         "t": "I'll tidy",
         "why": "Сэм передумал прямо сейчас, в разговоре: *I'll tidy*.",
         "ok": true
        },
        {
         "t": "I tidy",
         "why": "*I tidy* — о привычке. Решение в момент разговора — *I'll tidy*."
        },
        {
         "t": "I'm tidy",
         "why": "*I'm tidy* значит «я аккуратный». Решение прямо сейчас — *I'll tidy*."
        }
       ]
      }
     ],
     "why": "Договорённость — *I'm meeting*. План, решённый заранее, — *I'm going to sort out*. Мнение — *you'll love*. Решение прямо в разговоре — *I'll tidy*.",
     "retry": {
      "names": [
       "Max",
       "Anna"
      ],
      "scene": "Макс и Анна собираются на день рождения друга.",
      "lines": [
       {
        "who": 0,
        "t": "Are you ready for Ben's party?"
       },
       {
        "who": 1,
        "t": "Almost! My dad ___ us there at 6. We arranged it yesterday.",
        "opts": [
         {
          "t": "is driving",
          "why": "Договорились ещё вчера, время известно — договорённость: *is driving*.",
          "ok": true
         },
         {
          "t": "will drive",
          "why": "*will* — для решения прямо сейчас или мнения. А договорились ещё вчера: *is driving*."
         },
         {
          "t": "drives",
          "why": "*drives* — о том, что бывает обычно. Тут договорённость на сегодня: *is driving*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great. Have you got a present?"
       },
       {
        "who": 1,
        "t": "Yes, I've already chosen it. ___ him a new phone case.",
        "opts": [
         {
          "t": "I'm going to give",
          "why": "Подарок уже выбран — план, решённый заранее: *I'm going to give*.",
          "ok": true
         },
         {
          "t": "I'll give",
          "why": "*will* — для решения прямо сейчас. А подарок уже выбран: *I'm going to give*."
         },
         {
          "t": "I give",
          "why": "*I give* — о привычке. Тут план на вечер: *I'm going to give*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no, I haven't got a card for him!"
       },
       {
        "who": 1,
        "t": "Don't worry. ___ one on my computer right now.",
        "opts": [
         {
          "t": "I'll make",
          "why": "Решение прямо сейчас, в разговоре: *I'll make*.",
          "ok": true
         },
         {
          "t": "I'm going to make",
          "why": "*going to* — для плана, решённого заранее. А Анна решила только что: *I'll make*."
         },
         {
          "t": "I make",
          "why": "*I make* — о привычке. Решение в момент разговора — *I'll make*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Thanks! I think Ben ___ it.",
        "opts": [
         {
          "t": "will like",
          "why": "*I think* — мнение о будущем: *will like*.",
          "ok": true
         },
         {
          "t": "is liking",
          "why": "*like* в Present Continuous обычно не употребляют, да и это не договорённость. Мнение — *will like*."
         },
         {
          "t": "likes",
          "why": "*likes* — о том, что есть сейчас. Открытки ещё нет — мнение о будущем: *will like*."
         }
        ]
       }
      ],
      "why": "Договорённость — *is driving*. План, решённый заранее, — *I'm going to give*. Решение прямо в разговоре — *I'll make*. Мнение — *will like*."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Подбери ответ",
   "say": "Соедини ситуацию с подходящей фразой.",
   "hint": "Посмотри, что в ситуации: решение прямо сейчас, план, признаки или договорённость?",
   "items": [
    {
     "pairs": [
      {
       "l": "It's so hot in here!",
       "r": "I'll open the window.",
       "why": "Решение прямо сейчас — *will*."
      },
      {
       "l": "I've bought all the paint.",
       "r": "I'm going to paint my room.",
       "why": "Краска уже куплена — план: *going to*."
      },
      {
       "l": "Look at the dark clouds!",
       "r": "It's going to rain.",
       "why": "Видны признаки — *going to*."
      },
      {
       "l": "I've phoned my friend Jack.",
       "r": "We're meeting at the café at 4.",
       "why": "Договорились о месте и времени — договорённость: Present Continuous."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Someone's knocking at the door.",
        "r": "I'll get it.",
        "why": "Решение прямо сейчас — *will*."
       },
       {
        "l": "I've made up my mind.",
        "r": "I'm going to learn Spanish.",
        "why": "Решение принято заранее — план: *going to*."
       },
       {
        "l": "Look at the score — 5–0!",
        "r": "We're going to win!",
        "why": "По счёту видно — признаки: *going to*."
       },
       {
        "l": "We've booked a court for Saturday.",
        "r": "We're playing tennis at 10.",
        "why": "Корт забронирован на время — договорённость: Present Continuous."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Составь предложение",
   "say": "Напиши предложение из слов в скобках в нужной форме будущего.",
   "hint": "Договорённость (билеты, запись, время) — am / is / are + V-ing. Решение прямо сейчас — will.",
   "items": [
    {
     "src": "Kate has booked a table. (she / have dinner with her parents / tonight)",
     "task": "Договорённость — Present Continuous.",
     "answers": [
      "She's having dinner with her parents tonight.",
      "She is having dinner with her parents tonight.",
      "Tonight she's having dinner with her parents.",
      "Tonight she is having dinner with her parents."
     ],
     "why": "Столик заказан — договорённость: *She's having dinner*.",
     "wrong": [
      {
       "a": [
        "She will have dinner with her parents tonight.",
        "She'll have dinner with her parents tonight."
       ],
       "why": "*will* — для решения прямо сейчас или мнения. А столик уже заказан: *She's having dinner*."
      },
      {
       "a": [
        "She is haveing dinner with her parents tonight.",
        "She's haveing dinner with her parents tonight."
       ],
       "why": "*have* теряет немое e: *having*."
      },
      {
       "a": [
        "She's going to have dinner with her parents tonight.",
        "She is going to have dinner with her parents tonight."
       ],
       "why": "*going to* здесь тоже не ошибка, но в задании просят Present Continuous — для договорённости он лучше всего: *She's having dinner*."
      }
     ],
     "other": "She + is + having dinner with her parents tonight.",
     "retry": {
      "src": "We've bought the tickets. (we / fly / to Rome / on Friday)",
      "task": "Договорённость — Present Continuous.",
      "answers": [
       "We're flying to Rome on Friday.",
       "We are flying to Rome on Friday.",
       "On Friday we're flying to Rome.",
       "On Friday we are flying to Rome."
      ],
      "why": "Билеты куплены — договорённость: *We're flying to Rome*.",
      "wrong": [
       {
        "a": [
         "We will fly to Rome on Friday.",
         "We'll fly to Rome on Friday."
        ],
        "why": "*will* — для решения прямо сейчас или мнения. А билеты уже куплены: *We're flying*."
       },
       {
        "a": [
         "We fly to Rome on Friday."
        ],
        "why": "*We fly* — о том, что бывает обычно. Тут договорённость: *We're flying*."
       },
       {
        "a": [
         "We're going to fly to Rome on Friday.",
         "We are going to fly to Rome on Friday."
        ],
        "why": "*going to* здесь тоже не ошибка, но в задании просят Present Continuous — для договорённости он лучше всего: *We're flying*."
       }
      ],
      "other": "We + are + flying to Rome on Friday."
     }
    },
    {
     "src": "— I can't open this file. (I / help / you)",
     "task": "Ответь: ты решаешь помочь прямо сейчас.",
     "answers": [
      "I'll help you.",
      "I will help you."
     ],
     "why": "Решение прямо сейчас — *I'll help you*.",
     "wrong": [
      {
       "a": [
        "I'm going to help you.",
        "I am going to help you."
       ],
       "why": "*going to* — для плана, решённого заранее. А тут решение принято только что: *I'll help you*."
      },
      {
       "a": [
        "I help you."
       ],
       "why": "*I help you* — о привычке. Решение в момент разговора — *I'll help you*."
      }
     ],
     "other": "I + will ('ll) + help you.",
     "retry": {
      "src": "— It's really hot in here. (I / open / the window)",
      "task": "Ответь: ты решаешь это прямо сейчас.",
      "answers": [
       "I'll open the window.",
       "I will open the window."
      ],
      "why": "Решение прямо сейчас — *I'll open the window*.",
      "wrong": [
       {
        "a": [
         "I'm going to open the window.",
         "I am going to open the window."
        ],
        "why": "*going to* — для плана, решённого заранее. А тут решение принято только что: *I'll open*."
       },
       {
        "a": [
         "I open the window."
        ],
        "why": "*I open* — о привычке. Решение в момент разговора — *I'll open*."
       }
      ],
      "other": "I + will ('ll) + open the window."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди ошибку",
   "hint": "Решение прямо сейчас — will. Решил заранее или видишь признаки — going to. Договорился — Present Continuous.",
   "items": [
    {
     "q": "Где форма будущего выбрана неправильно?",
     "cards": [
      {
       "t": "— There's no milk. — Really? I'm going to buy some.",
       "why": "*Really?* — человек узнал только сейчас и решает на ходу. Нужно *I'll buy some*. Поэтому лишнее.",
       "ok": true
      },
      {
       "t": "Look out! You're going to fall!",
       "why": "Видны признаки — *going to*. Верно."
      },
      {
       "t": "I'm seeing the doctor at 10 tomorrow.",
       "why": "Запись к врачу — договорённость: Present Continuous. Верно."
      },
      {
       "t": "— It's cold. — I'll close the window.",
       "why": "Решение прямо сейчас — *will*. Верно."
      },
      {
       "t": "I think people will live on the Moon.",
       "why": "Мнение о будущем — *will*. Верно."
      }
     ],
     "why": "Четыре предложения верны. В лишнем решение принято прямо в разговоре — нужно *will*, а не going to.",
     "retry": {
      "q": "Где форма будущего выбрана неправильно?",
      "cards": [
       {
        "t": "— You've lost your pen? I'm going to lend you mine.",
        "why": "Человек узнал о проблеме только сейчас и решает на ходу. Нужно *I'll lend you mine*. Поэтому лишнее.",
        "ok": true
       },
       {
        "t": "Watch out! The ladder is going to fall!",
        "why": "Видны признаки — *going to*. Верно."
       },
       {
        "t": "I'm flying to London on Monday. I've got my ticket.",
        "why": "Билет куплен — договорённость: Present Continuous. Верно."
       },
       {
        "t": "I'm sure you'll love the new game.",
        "why": "Мнение о будущем — *will*. Верно."
       },
       {
        "t": "My sister is going to study IT at university.",
        "why": "План, решённый заранее, — *going to*. Верно."
       }
      ],
      "why": "Четыре предложения верны. В лишнем решение принято прямо в разговоре — нужно *will*, а не going to."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Исправь ошибку",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильную форму (можно несколько слов).",
   "hint": "Видны признаки (Look!, Watch out!) — *is / are going to*. Договорился — *am / is / are* + V-ing.",
   "items": [
    {
     "s": "Look at the sky! It will rain any minute.",
     "bad": 5,
     "pick": {
      "0": "*Look* — верно: это признак. Ошибка в форме будущего."
     },
     "fix": [
      "is going to",
      "'s going to"
     ],
     "why": "*Look at the sky!* — видны признаки: *It's going to rain*.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "*It is rain* — так нельзя. Признаки — *It is going to rain*."
      }
     ],
     "retry": {
      "s": "Watch out! You will fall off your skateboard!",
      "bad": 3,
      "pick": {
       "0": "*Watch out* — верно: это признак. Ошибка в форме будущего."
      },
      "fix": [
       "are going to",
       "'re going to"
      ],
      "why": "*Watch out!* — видны признаки: *You're going to fall*.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "*You are fall* — так нельзя. Признаки — *You are going to fall*."
       }
      ]
     }
    },
    {
     "s": "I meet Kate at the cinema at 7 tonight. We've already got the tickets.",
     "bad": 1,
     "fix": [
      "am meeting",
      "'m meeting",
      "am going to meet",
      "'m going to meet"
     ],
     "why": "Билеты уже есть — договорённость: лучше всего *I'm meeting Kate* (можно и *I'm going to meet*).",
     "wrong": [
      {
       "a": [
        "will meet",
        "'ll meet"
       ],
       "why": "*will* — для решения прямо сейчас или мнения. А билеты уже куплены: *I'm meeting*."
      }
     ],
     "retry": {
      "s": "I see the dentist tomorrow at 9. Mum has made the appointment.",
      "bad": 1,
      "fix": [
       "am seeing",
       "'m seeing",
       "am going to see",
       "'m going to see"
      ],
      "why": "Есть запись к врачу — договорённость: лучше всего *I'm seeing the dentist* (можно и *I'm going to see*).",
      "wrong": [
       {
        "a": [
         "will see",
         "'ll see"
        ],
        "why": "*will* — для решения прямо сейчас или мнения. А запись уже есть: *I'm seeing*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "will — решаю сейчас или думаю. going to — решил заранее или вижу признаки. Present Continuous — договорился.",
   "items": [
    {
     "q": "Верно ли утверждение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "will — решение прямо сейчас и мнение; going to — план и признаки; Present Continuous — договорённость.",
     "rows": [
      {
       "s": "Если решаешь что-то прямо в разговоре, нужно *will*.",
       "ok": true,
       "why": "Да: — It's cold. — *I'll close* the window.",
       "brief": "Решение сейчас — will."
      },
      {
       "s": "Для договорённости с точным временем лучше всего подходит Present Continuous.",
       "ok": true,
       "why": "Да: *I'm meeting* Tom at 5.",
       "brief": "Договорённость — V-ing."
      },
      {
       "s": "Фраза «Look! The bus is leaving. We will miss it!» — форма выбрана верно.",
       "ok": false,
       "why": "*Look!* — видны признаки: *We're going to miss it!*",
       "brief": "Нужно going to."
      },
      {
       "s": "Фраза «I think robots will clean our houses» — форма выбрана верно.",
       "ok": true,
       "why": "Да: *I think* — мнение, *will*.",
       "brief": "Мнение — will."
      },
      {
       "s": "Фраза «I play football with Tom tomorrow at 5 — we've arranged it» — форма выбрана верно.",
       "ok": false,
       "why": "Договорились — Present Continuous: *I'm playing football with Tom tomorrow*.",
       "brief": "Нужно I'm playing."
      }
     ],
     "retry": {
      "q": "Верно ли утверждение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "will — решение прямо сейчас и мнение; going to — план и признаки; Present Continuous — договорённость.",
      "rows": [
       {
        "s": "Если план решён заранее, нужно *be going to*.",
        "ok": true,
        "why": "Да: I've decided — *I'm going to learn* Chinese.",
        "brief": "План — going to."
       },
       {
        "s": "Для мнения о будущем (I think, I'm sure) нужно Present Continuous.",
        "ok": false,
        "why": "Мнение — *will*: I'm sure you'*ll* love it.",
        "brief": "Мнение — will."
       },
       {
        "s": "Фраза «— I'm hungry. — I'll make you a sandwich» — форма выбрана верно.",
        "ok": true,
        "why": "Да: решение прямо сейчас — *will*.",
        "brief": "Решение сейчас — will."
       },
       {
        "s": "Фраза «We're having a party on Saturday. We've invited everyone» — форма выбрана верно.",
        "ok": true,
        "why": "Да: все приглашены — договорённость, Present Continuous.",
        "brief": "Договорённость — V-ing."
       },
       {
        "s": "Фраза «Watch out! The glass will fall!» — форма выбрана верно.",
        "ok": false,
        "why": "*Watch out!* — видны признаки: *The glass is going to fall!*",
        "brief": "Нужно going to."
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
   "hint": "Договорённость — am / is / are + глагол с -ing.",
   "items": [
    {
     "ru": "В шесть я встречаюсь с друзьями на вокзале (мы договорились).",
     "words": [
      "I'm",
      "meeting",
      "my",
      "friends",
      "at",
      "the",
      "station",
      "at",
      "six"
     ],
     "answer": "I'm meeting my friends at the station at six.",
     "alt": [
      "At six I'm meeting my friends at the station.",
      "I'm meeting my friends at six at the station."
     ],
     "extra": [
      "will"
     ],
     "extraWhy": {
      "will": "Договорённость — Present Continuous: *I'm meeting*. *will* здесь не нужен."
     },
     "why": "Договорились — Present Continuous: *I'm meeting* + кого + где + когда.",
     "wrong": [
      {
       "a": "I'm meeting at the station my friends at six.",
       "why": "Сначала кого (*my friends*), потом где (*at the station*): *I'm meeting my friends at the station*."
      }
     ],
     "retry": {
      "ru": "В субботу вечером мы устраиваем вечеринку (все уже приглашены).",
      "words": [
       "we're",
       "having",
       "a",
       "party",
       "on",
       "Saturday",
       "evening"
      ],
      "answer": "We're having a party on Saturday evening.",
      "alt": [
       "On Saturday evening we're having a party."
      ],
      "extra": [
       "will"
      ],
      "extraWhy": {
       "will": "Договорённость — Present Continuous: *We're having*. *will* здесь не нужен."
      },
      "why": "Договорились — Present Continuous: *We're having a party* + когда.",
      "wrong": [
       {
        "a": "We're having on Saturday evening a party.",
        "why": "Сначала что (*a party*), потом когда: *We're having a party on Saturday evening*."
       }
      ]
     }
    }
   ]
  }
 ]
};
