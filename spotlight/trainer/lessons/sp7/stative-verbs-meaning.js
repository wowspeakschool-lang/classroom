/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-stative-verbs-meaning",
 "grade": 7,
 "group": "10+",
 "module": "Module 1 · Lifestyles",
 "topic": "Stative verbs",
 "title": "Глаголы состояния: I think или I'm thinking?",
 "memo": {
  "rule": "Некоторые глаголы бывают и *состоянием*, и *действием* — и тогда {p:меняют значение}. А look, feel, hurt, ache значение {g:не меняют}: можно сказать и так, и так.",
  "table": {
   "head": [
    "",
    "Simple — состояние",
    "Continuous — действие"
   ],
   "rows": [
    [
     "{p:think}",
     "I {b:think} it's great.\nЯ *считаю*, это здорово.",
     "{o:I'm thinking} about the trip.\nЯ *обдумываю* поездку."
    ],
    [
     "{p:have}",
     "She {b:has} a dog.\nУ неё *есть* собака.",
     "She {o:is having} lunch.\nОна *обедает*."
    ],
    [
     "{p:see}",
     "I {b:see} what you mean.\nЯ *понимаю*, о чём ты.",
     "{o:I'm seeing} Kate later.\nЯ *встречаюсь* с Кейт позже."
    ],
    [
     "{p:taste}",
     "The soup {b:tastes} good.\nСуп *вкусный*.",
     "Mum {o:is tasting} the soup.\nМама *пробует* суп."
    ],
    [
     "{p:smell}",
     "The roses {b:smell} nice.\nРозы приятно *пахнут*.",
     "The dog {o:is smelling} my bag.\nСобака *нюхает* мою сумку."
    ],
    [
     "{p:appear}",
     "He {b:appears} tired.\nОн *кажется* уставшим.",
     "She {o:is appearing} in a new film.\nОна *снимается* в новом фильме."
    ],
    [
     "{p:fit}",
     "These jeans {b:fit} me.\nЭти джинсы мне *впору*.",
     "Dad {o:is fitting} a new lock.\nПапа *ставит* новый замок."
    ]
   ]
  },
  "tables": [
   {
    "title": "Можно и так, и так — смысл тот же",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:look}\n(внешность)",
      "You {b:look} great! = {o:You're looking} great!\nТы отлично выглядишь!"
     ],
     [
      "{g:feel}\n(самочувствие)",
      "I {b:feel} tired. = {o:I'm feeling} tired.\nЯ чувствую себя уставшим."
     ],
     [
      "{g:hurt, ache}\n(боль)",
      "My leg {b:hurts}. = My leg {o:is hurting}.\nУ меня болит нога."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I'm thinking you're right.",
    "good": "I think you're right.",
    "why": "«Я считаю» — это мнение: *think* без -ing."
   },
   {
    "bad": "Sorry, I can't talk. We have dinner.",
    "good": "Sorry, I can't talk. We're having dinner.",
    "why": "*have dinner* — действие, и оно идёт сейчас: *are having*."
   },
   {
    "bad": "Mmm! This cake is tasting delicious!",
    "good": "Mmm! This cake tastes delicious!",
    "why": "«Вкусный» — это свойство торта, а не действие: *tastes*."
   }
  ],
  "remember": "Спроси себя: это *действие* — обдумываю, обедаю, пробую, нюхаю? Тогда -ing можно. Это *мнение или свойство* — считаю, есть у меня, на вкус, пахнет? Тогда только Simple.",
  "note": "look в значении «смотреть» — обычное действие: She's looking at the photos.",
  "examples": [
   {
    "en": "I think village life is boring. — Really? I'm thinking of moving to a village!",
    "ru": "Я считаю, жизнь в деревне скучная. — Правда? А я подумываю переехать в деревню!"
   },
   {
    "en": "We have a big garden. Today we're having a barbecue in it.",
    "ru": "У нас большой сад. Сегодня мы устраиваем в нём барбекю."
   },
   {
    "en": "Mum is tasting the jam. It tastes sweet.",
    "ru": "Мама пробует варенье. Оно сладкое на вкус."
   },
   {
    "en": "How do you feel? = How are you feeling?",
    "ru": "Как ты себя чувствуешь?"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что здесь значит глагол?",
   "hint": "Simple — мнение, обладание, свойство. Continuous — действие, процесс.",
   "items": [
    {
     "pairs": [
      {
       "l": "I think it's a good idea.",
       "r": "считаю (это моё мнение)",
       "why": "*think* в Simple — мнение: «считаю»."
      },
      {
       "l": "I'm thinking about my holiday.",
       "r": "обдумываю",
       "why": "*think* в Continuous — процесс: «обдумываю»."
      },
      {
       "l": "She has a big garden.",
       "r": "у неё есть",
       "why": "*have* в Simple — обладание: «у неё есть»."
      },
      {
       "l": "She's having a shower.",
       "r": "принимает душ",
       "why": "*have a shower* — действие: «принимает душ»."
      },
      {
       "l": "The soup tastes salty.",
       "r": "солёный на вкус",
       "why": "*taste* в Simple — свойство: «на вкус»."
      },
      {
       "l": "Dad is tasting the soup.",
       "r": "пробует",
       "why": "*taste* в Continuous — действие: «пробует»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "The flowers smell lovely.",
        "r": "пахнут",
        "why": "*smell* в Simple — свойство: «пахнут»."
       },
       {
        "l": "The dog is smelling the flowers.",
        "r": "нюхает",
        "why": "*smell* в Continuous — действие: «нюхает»."
       },
       {
        "l": "I see what you mean.",
        "r": "понимаю",
        "why": "*see* в Simple — «понимаю»."
       },
       {
        "l": "I'm seeing my friends tonight.",
        "r": "встречаюсь",
        "why": "*see* в Continuous — «встречаюсь»."
       },
       {
        "l": "These shoes fit me.",
        "r": "впору (по размеру)",
        "why": "*fit* в Simple — «впору, по размеру»."
       },
       {
        "l": "Dad is fitting a new lock.",
        "r": "устанавливает",
        "why": "*fit* в Continuous — действие: «устанавливает»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Действие (обдумывает, обедает, пробует) — -ing. Мнение, обладание, вкус, запах — Simple.",
   "items": [
    {
     "q": "Shh! Grandpa ___ about his next move in chess.",
     "opts": [
      {
       "t": "is thinking",
       "ok": true,
       "why": "Дедушка *обдумывает* ход — это процесс, он идёт сейчас: *is thinking*."
      },
      {
       "t": "thinks",
       "why": "*thinks* — «считает», мнение. А здесь дедушка *обдумывает* ход прямо сейчас: *is thinking*."
      },
      {
       "t": "is think",
       "why": "В Continuous нужен глагол с -ing: *is thinking*."
      }
     ],
     "retry": {
      "q": "I ___ this is the best café in town.",
      "opts": [
       {
        "t": "think",
        "ok": true,
        "why": "«Я *считаю*» — это мнение: *think* без -ing."
       },
       {
        "t": "am thinking",
        "why": "*am thinking* — «обдумываю». А здесь мнение, «считаю»: *I think*."
       },
       {
        "t": "thinks",
        "why": "С *I* окончание -s не нужно: *I think*."
       }
      ]
     }
    },
    {
     "q": "Can I call you back? We ___ dinner.",
     "opts": [
      {
       "t": "are having",
       "ok": true,
       "why": "*have dinner* — «ужинать», это действие, и оно идёт сейчас: *are having*."
      },
      {
       "t": "have",
       "why": "*have dinner* — действие, а не обладание, и оно идёт *прямо сейчас* — поэтому нельзя ответить по телефону: *are having*."
      },
      {
       "t": "has",
       "why": "*has* — для he, she, it. И нужно действие сейчас: *are having*."
      }
     ],
     "retry": {
      "q": "Tom ___ two older sisters.",
      "opts": [
       {
        "t": "has",
        "ok": true,
        "why": "*have* в значении «иметь» — состояние: *has*."
       },
       {
        "t": "is having",
        "why": "«У него есть сёстры» — это обладание, состояние. -ing не бывает: *has*."
       },
       {
        "t": "have",
        "why": "Том — он, поэтому *has*."
       }
      ]
     }
    },
    {
     "q": "Mmm, these cookies ___ delicious!",
     "opts": [
      {
       "t": "smell",
       "ok": true,
       "why": "«Пахнут» — это свойство печенья, состояние: *smell*."
      },
      {
       "t": "are smelling",
       "why": "*are smelling* — «нюхают». Печенье ничего не нюхает — оно *пахнет*: *smell*."
      },
      {
       "t": "smells",
       "why": "*cookies* — их много, поэтому без -s: *smell*."
      }
     ],
     "retry": {
      "q": "Mum, this milk ___ strange.",
      "opts": [
       {
        "t": "tastes",
        "ok": true,
        "why": "«На вкус странное» — это свойство молока, состояние: *tastes*."
       },
       {
        "t": "is tasting",
        "why": "*is tasting* — «пробует». Молоко ничего не пробует — оно странное *на вкус*: *tastes*."
       },
       {
        "t": "taste",
        "why": "Молоко — оно (it), нужно окончание -s: *tastes*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Меняется ли смысл?",
   "say": "В каждой карточке — две фразы с одним глаголом. Значат ли они одно и то же?",
   "hint": "look (внешность), feel (самочувствие), hurt и ache не меняют смысла. think, have, see, taste, smell, appear, fit — меняют.",
   "items": [
    {
     "cols": [
      "Смысл тот же",
      "Смысл меняется"
     ],
     "why": "look, feel, hurt, ache — Simple = Continuous. think, have, taste в Continuous значат действие и меняют смысл.",
     "cards": [
      {
       "t": "You look great. / You're looking great.",
       "c": 0,
       "why": "*look* о внешности — смысл тот же: «выглядишь»."
      },
      {
       "t": "I feel happy. / I'm feeling happy.",
       "c": 0,
       "why": "*feel* о самочувствии — смысл тот же."
      },
      {
       "t": "My tooth aches. / My tooth is aching.",
       "c": 0,
       "why": "*ache* — смысл тот же: «болит»."
      },
      {
       "t": "I think it's easy. / I'm thinking about it.",
       "c": 1,
       "why": "«Считаю» и «обдумываю» — разный смысл."
      },
      {
       "t": "She has a car. / She's having a party.",
       "c": 1,
       "why": "«У неё есть машина» и «она устраивает вечеринку» — разный смысл."
      },
      {
       "t": "It tastes sweet. / He's tasting it.",
       "c": 1,
       "why": "«Сладкое на вкус» и «он пробует» — разный смысл."
      }
     ],
     "retry": {
      "cols": [
       "Смысл тот же",
       "Смысл меняется"
      ],
      "why": "hurt, look, feel — Simple = Continuous. see, smell, fit в Continuous значат действие и меняют смысл.",
      "cards": [
       {
        "t": "My back hurts. / My back is hurting.",
        "c": 0,
        "why": "*hurt* — смысл тот же: «болит»."
       },
       {
        "t": "He looks tired. / He's looking tired.",
        "c": 0,
        "why": "*look* о внешности — смысл тот же: «выглядит»."
       },
       {
        "t": "We feel great. / We're feeling great.",
        "c": 0,
        "why": "*feel* о самочувствии — смысл тот же."
       },
       {
        "t": "I see the problem. / I'm seeing Ann later.",
        "c": 1,
        "why": "«Понимаю» и «встречаюсь» — разный смысл."
       },
       {
        "t": "It smells nice. / The dog is smelling it.",
        "c": 1,
        "why": "«Пахнет» и «нюхает» — разный смысл."
       },
       {
        "t": "They fit well. / Dad is fitting a lock.",
        "c": 1,
        "why": "«Впору» и «устанавливает» — разный смысл."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Present Simple или Present Continuous? Сокращения (I'm, she's) тоже засчитаем.",
   "hint": "Действие, процесс — Continuous. Мнение, обладание, свойство (вкус, запах, размер) — Simple.",
   "items": [
    {
     "q": "I ___ (think) about joining the drama club.",
     "answers": [
      "am thinking",
      "'m thinking"
     ],
     "why": "«Я *обдумываю*, не записаться ли» — процесс: *am thinking*.",
     "wrong": [
      {
       "a": [
        "think"
       ],
       "why": "*I think* — «я считаю», мнение. Здесь процесс, «обдумываю»: *am thinking*."
      },
      {
       "a": [
        "thinking"
       ],
       "why": "Без *am* не обойтись: *am thinking*."
      }
     ],
     "other": "think about — «обдумывать», это действие.",
     "retry": {
      "q": "My sister ___ (think) of a name for her new puppy.",
      "answers": [
       "is thinking",
       "'s thinking"
      ],
      "why": "Сестра *придумывает* имя — это процесс: *is thinking*.",
      "wrong": [
       {
        "a": [
         "thinks"
        ],
        "why": "*thinks* — «считает», мнение. Здесь процесс, «придумывает»: *is thinking*."
       },
       {
        "a": [
         "thinking"
        ],
        "why": "Без *is* не обойтись: *is thinking*."
       }
      ],
      "other": "think of — «придумывать, обдумывать», это действие."
     }
    },
    {
     "q": "This perfume ___ (smell) of roses.",
     "answers": [
      "smells"
     ],
     "why": "«Пахнут розами» — свойство духов: *smells*.",
     "wrong": [
      {
       "a": [
        "is smelling"
       ],
       "why": "*is smelling* — «нюхает». Духи не нюхают, они *пахнут*: *smells*."
      },
      {
       "a": [
        "smell"
       ],
       "why": "Духи (this perfume) — оно, нужно -s: *smells*."
      }
     ],
     "other": "Здесь smell — «пахнуть», это состояние.",
     "retry": {
      "q": "These boots ___ (fit) me perfectly.",
      "answers": [
       "fit"
      ],
      "why": "«Впору» — это размер, состояние: *fit*.",
      "wrong": [
       {
        "a": [
         "are fitting"
        ],
        "why": "*are fitting* — «устанавливают». А ботинки *впору* — это состояние: *fit*."
       },
       {
        "a": [
         "fits"
        ],
        "why": "*boots* — их много, без -s: *fit*."
       }
      ],
      "other": "Здесь fit — «быть впору», это состояние."
     }
    },
    {
     "q": "Ann can't come to the phone — she ___ (have) a shower.",
     "answers": [
      "is having",
      "'s having"
     ],
     "why": "*have a shower* — «принимать душ», действие, оно идёт сейчас: *is having*.",
     "wrong": [
      {
       "a": [
        "has"
       ],
       "why": "*has* — «у неё есть». А здесь Энн *принимает* душ прямо сейчас: *is having*."
      },
      {
       "a": [
        "having"
       ],
       "why": "Без *is* не обойтись: *is having*."
      }
     ],
     "other": "have a shower — это действие.",
     "retry": {
      "q": "We ___ (have) a great time at the party!",
      "answers": [
       "are having",
       "'re having"
      ],
      "why": "*have a great time* — «отлично проводить время», действие, оно идёт сейчас: *are having*.",
      "wrong": [
       {
        "a": [
         "have"
        ],
        "why": "*have* в Simple — «иметь». А здесь «*проводим* время» прямо сейчас: *are having*."
       },
       {
        "a": [
         "having"
        ],
        "why": "Без *are* не обойтись: *are having*."
       }
      ],
      "other": "have a good time — это действие."
     }
    },
    {
     "q": "Our neighbour ___ (appear) in a TV show this week.",
     "answers": [
      "is appearing",
      "'s appearing"
     ],
     "why": "«*Выступает, снимается* в шоу» — действие: *is appearing*.",
     "wrong": [
      {
       "a": [
        "appears"
       ],
       "why": "*appears* — «кажется». Здесь «*выступает* в шоу» — действие: *is appearing*."
      },
      {
       "a": [
        "appearing"
       ],
       "why": "Без *is* не обойтись: *is appearing*."
      }
     ],
     "other": "appear в значении «выступать» — это действие.",
     "retry": {
      "q": "Look! The farmer ___ (taste) the apples from his garden.",
      "answers": [
       "is tasting",
       "'s tasting"
      ],
      "why": "Фермер *пробует* яблоки — действие, оно идёт сейчас: *is tasting*.",
      "wrong": [
       {
        "a": [
         "tastes"
        ],
        "why": "*tastes* — «на вкус». Здесь фермер *пробует* яблоки прямо сейчас: *is tasting*."
       },
       {
        "a": [
         "tasting"
        ],
        "why": "Без *is* не обойтись: *is tasting*."
       }
      ],
      "other": "taste в значении «пробовать» — это действие."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что-то мне нехорошо",
   "hint": "feel, look, hurt, ache — можно и Simple, и Continuous. have (иметь), think (считать), smell (пахнуть) — только Simple.",
   "items": [
    {
     "names": [
      "Mum",
      "Jack"
     ],
     "scene": "Утро. Мама заходит в комнату к Джеку — он всё ещё в кровати.",
     "lines": [
      {
       "who": 0,
       "t": "Jack, you ___ pale. Are you OK?",
       "opts": [
        {
         "t": "look",
         "ok": true,
         "why": "*look* о внешности — «выглядишь». Можно сказать и *you're looking pale* — смысл тот же."
        },
        {
         "t": "are look",
         "why": "После *are* нужен глагол с -ing: *are looking*. Или просто *look* — смысл тот же."
        }
       ]
      },
      {
       "who": 1,
       "t": "Not really. My head ___ and I feel sick.",
       "opts": [
        {
         "t": "is aching",
         "ok": true,
         "why": "*ache* — «болеть». Можно и *My head aches* — смысл тот же."
        },
        {
         "t": "is ache",
         "why": "После *is* нужен глагол с -ing: *is aching*. Или просто *aches*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Let me check… Oh dear, you ___ a temperature.",
       "opts": [
        {
         "t": "have",
         "ok": true,
         "why": "*have* — «у тебя есть» (температура): обладание, только Simple."
        },
        {
         "t": "are having",
         "why": "Здесь *have* — «у тебя есть», это состояние, а не действие: *you have*."
        }
       ]
      },
      {
       "who": 1,
       "t": "But the school trip is today! I ___ I can go.",
       "opts": [
        {
         "t": "think",
         "ok": true,
         "why": "«Я *считаю*, что могу пойти» — мнение: *think*."
        },
        {
         "t": "am thinking",
         "why": "*am thinking* — «обдумываю». А Джек высказывает мнение: *I think*."
        }
       ]
      },
      {
       "who": 0,
       "t": "No, you're staying at home. Here's some tea with honey."
      },
      {
       "who": 1,
       "t": "Thanks, Mum. Mmm, it ___ lovely.",
       "opts": [
        {
         "t": "smells",
         "ok": true,
         "why": "«Пахнет чудесно» — свойство чая: *smells*."
        },
        {
         "t": "is smelling",
         "why": "*is smelling* — «нюхает». Чай ничего не нюхает — он *пахнет*: *smells*."
        }
       ]
      }
     ],
     "why": "look, ache — смысл тот же в Simple и Continuous. have (есть температура), think (считаю), smell (пахнет) — состояния, только Simple.",
     "retry": {
      "names": [
       "Kate",
       "Dan"
      ],
      "scene": "Кейт и Дэн варят суп на кухне.",
      "lines": [
       {
        "who": 1,
        "t": "What are you doing, Kate?"
       },
       {
        "who": 0,
        "t": "I ___ the soup.",
        "opts": [
         {
          "t": "am tasting",
          "ok": true,
          "why": "Кейт *пробует* суп — это действие, оно идёт сейчас: *am tasting*."
         },
         {
          "t": "taste",
          "why": "*taste* в Simple — «быть на вкус». А Кейт *пробует* суп прямо сейчас: *am tasting*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Well? How is it?"
       },
       {
        "who": 0,
        "t": "It ___ a bit salty.",
        "opts": [
         {
          "t": "tastes",
          "ok": true,
          "why": "«Солёный на вкус» — свойство супа: *tastes*."
         },
         {
          "t": "is tasting",
          "why": "*is tasting* — «пробует». Суп ничего не пробует — он солёный *на вкус*: *tastes*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I ___ we need more potatoes.",
        "opts": [
         {
          "t": "think",
          "ok": true,
          "why": "«Я *считаю*» — мнение: *think*."
         },
         {
          "t": "am thinking",
          "why": "*am thinking* — «обдумываю». А Дэн высказывает мнение: *I think*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good idea. Ouch! My finger ___ — I cut it!",
        "opts": [
         {
          "t": "hurts",
          "ok": true,
          "why": "*hurt* — «болеть». Можно и *is hurting* — смысл тот же."
         },
         {
          "t": "are hurting",
          "why": "Палец один (it), поэтому не *are*, а *is hurting*. Или просто *hurts* — смысл тот же."
         }
        ]
       }
      ],
      "why": "taste меняет смысл: is tasting — «пробует», tastes — «на вкус». think (считаю) — только Simple. hurt — смысл тот же в Simple и Continuous."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Состояние или действие?",
   "hint": "Глагол в Simple со значением «есть», «считаю», «на вкус», «пахнет», «выглядит», «впору» — состояние. -ing — действие.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые здесь значат состояние: «есть у кого-то», «считаю», «на вкус», «пахнет», «выглядит», «впору».",
     "text": "Today Grandma is having a party. She has a big kitchen and she's making pancakes. Grandad is tasting the jam. He thinks it tastes amazing! The whole house smells of pancakes.",
     "ok": [
      7,
      21,
      23,
      28
     ],
     "notes": {
      "7": "has — «у неё есть»: обладание, состояние.",
      "21": "thinks — «считает»: мнение, состояние.",
      "23": "tastes — «на вкус»: свойство, состояние.",
      "28": "smells — «пахнет»: свойство, состояние.",
      "3": "having a party — «устраивает вечеринку»: действие.",
      "13": "making — «печёт»: действие.",
      "17": "tasting — «пробует»: действие.",
      "2": "is — часть Continuous (am / is / are + -ing). Отмечать нужно глаголы состояния.",
      "12": "she's — часть Continuous (am / is / are + -ing). Отмечать нужно глаголы состояния.",
      "16": "is — часть Continuous (am / is / are + -ing). Отмечать нужно глаголы состояния."
     },
     "why": "Состояния: has, thinks, tastes, smells. Действия: is having (a party), is making, is tasting.",
     "retry": {
      "task": "Нажми на все глаголы, которые здесь значат состояние: «есть у кого-то», «считаю», «на вкус», «пахнет», «выглядит», «впору».",
      "text": "This week our family is having lots of fun. We have a new puppy, Rex! Right now Rex is smelling Dad's shoes. I think Rex looks very funny. His new collar fits him perfectly.",
      "ok": [
       10,
       23,
       25,
       31
      ],
      "notes": {
       "10": "have — «у нас есть»: обладание, состояние.",
       "23": "think — «считаю»: мнение, состояние.",
       "25": "looks — «выглядит»: внешность, состояние.",
       "31": "fits — «впору»: размер, состояние.",
       "5": "having fun — «весело проводит время»: действие.",
       "19": "smelling — «нюхает»: действие.",
       "4": "is — часть Continuous (am / is / are + -ing). Отмечать нужно глаголы состояния.",
       "18": "is — часть Continuous (am / is / are + -ing). Отмечать нужно глаголы состояния."
      },
      "why": "Состояния: have, think, looks, fits. Действия: is having (fun), is smelling."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Исправление может быть из двух слов.",
   "hint": "Глагол здесь значит действие, которое идёт прямо сейчас? Значит, нужен Continuous.",
   "items": [
    {
     "s": "Be quiet! Grandpa thinks about his next move.",
     "bad": 3,
     "fix": [
      "is thinking"
     ],
     "why": "Дедушка *обдумывает* ход прямо сейчас (*Be quiet!*): *is thinking*.",
     "wrong": [
      {
       "a": [
        "thinking"
       ],
       "why": "Без *is* не обойтись: *is thinking*."
      },
      {
       "a": [
        "think"
       ],
       "why": "Здесь нужен процесс «обдумывает»: *is thinking*."
      }
     ],
     "pick": {
      "0": "*Be quiet!* — верно. Это подсказка: действие идёт сейчас."
     },
     "retry": {
      "s": "Wait, please! Ann thinks about the question.",
      "bad": 3,
      "fix": [
       "is thinking"
      ],
      "why": "Энн *обдумывает* вопрос прямо сейчас (*Wait, please!*): *is thinking*.",
      "wrong": [
       {
        "a": [
         "thinking"
        ],
        "why": "Без *is* не обойтись: *is thinking*."
       },
       {
        "a": [
         "think"
        ],
        "why": "Здесь нужен процесс «обдумывает»: *is thinking*."
       }
      ],
      "pick": {
       "0": "*Wait* — верно. Это подсказка: действие идёт сейчас."
      }
     }
    },
    {
     "s": "Sorry, Mum is busy. She has a shower.",
     "bad": 5,
     "fix": [
      "is having"
     ],
     "why": "*have a shower* — «принимать душ», действие прямо сейчас: *is having*.",
     "wrong": [
      {
       "a": [
        "having"
       ],
       "why": "Без *is* не обойтись: *is having*."
      },
      {
       "a": [
        "have"
       ],
       "why": "Мама — она, и она *принимает* душ сейчас: *is having*."
      }
     ],
     "pick": {
      "2": "*is busy* — верно: мама занята."
     },
     "retry": {
      "s": "I can't talk now — we have lunch.",
      "bad": 6,
      "fix": [
       "are having"
      ],
      "why": "*have lunch* — «обедать», действие прямо сейчас: *are having*.",
      "wrong": [
       {
        "a": [
         "having"
        ],
        "why": "Без *are* не обойтись: *are having*."
       },
       {
        "a": [
         "is having"
        ],
        "why": "*we* — мы, поэтому *are*: *are having*."
       }
      ],
      "pick": {
       "1": "*can't talk* — верно: говорить сейчас не могу."
      }
     }
    },
    {
     "s": "Look! Our dog smells my new shoes.",
     "bad": 3,
     "fix": [
      "is smelling"
     ],
     "why": "Собака *нюхает* туфли прямо сейчас (*Look!*): *is smelling*.",
     "wrong": [
      {
       "a": [
        "smelling"
       ],
       "why": "Без *is* не обойтись: *is smelling*."
      },
      {
       "a": [
        "smell"
       ],
       "why": "*Look!* — действие идёт сейчас: *is smelling*."
      }
     ],
     "pick": {
      "0": "*Look!* — верно. Это подсказка: действие идёт сейчас."
     },
     "retry": {
      "s": "Look! The cook tastes the sauce.",
      "bad": 3,
      "fix": [
       "is tasting"
      ],
      "why": "Повар *пробует* соус прямо сейчас (*Look!*): *is tasting*.",
      "wrong": [
       {
        "a": [
         "tasting"
        ],
        "why": "Без *is* не обойтись: *is tasting*."
       },
       {
        "a": [
         "taste"
        ],
        "why": "*Look!* — действие идёт сейчас: *is tasting*."
       }
      ],
      "pick": {
       "0": "*Look!* — верно. Это подсказка: действие идёт сейчас."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Мнение, обладание, вкус, размер — без -ing. Действие сейчас — -ing. look, feel, hurt, ache — можно и так, и так.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "I'm thinking you're right.",
       "ok": false,
       "why": "«Я считаю» — мнение. Правильно: I *think* you're right.",
       "brief": "Мнение — think без -ing."
      },
      {
       "s": "We're having lunch in the garden.",
       "ok": true,
       "why": "*have lunch* — действие, оно идёт сейчас. Всё верно.",
       "brief": "have lunch — действие."
      },
      {
       "s": "This pie is tasting great!",
       "ok": false,
       "why": "«Вкусный» — свойство пирога. Правильно: This pie *tastes* great!",
       "brief": "На вкус — tastes."
      },
      {
       "s": "My leg is hurting.",
       "ok": true,
       "why": "*hurt* — можно и *hurts*, и *is hurting*: смысл тот же. Всё верно.",
       "brief": "hurt — можно и так, и так."
      },
      {
       "s": "I have a shower every morning.",
       "ok": true,
       "why": "*every morning* — привычка, поэтому Simple. Всё верно. А прямо сейчас было бы: I'm having a shower.",
       "brief": "Привычка — Simple."
      }
     ],
     "why": "think «считать» и taste «быть на вкус» — без -ing. have lunch / have a shower — действия. hurt — смысл тот же в обеих формах.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "She is having two brothers.",
        "ok": false,
        "why": "«У неё есть братья» — обладание. Правильно: She *has* two brothers.",
        "brief": "Обладание — has."
       },
       {
        "s": "I think this film is boring.",
        "ok": true,
        "why": "«Я считаю» — мнение, *think* без -ing. Всё верно.",
        "brief": "Мнение — think."
       },
       {
        "s": "Look! The dog is smelling the flowers.",
        "ok": true,
        "why": "Собака *нюхает* цветы — действие сейчас. Всё верно.",
        "brief": "Нюхает — is smelling."
       },
       {
        "s": "These jeans are fitting me.",
        "ok": false,
        "why": "«Впору» — это размер, состояние. Правильно: These jeans *fit* me.",
        "brief": "Впору — fit."
       },
       {
        "s": "I'm feeling great today.",
        "ok": true,
        "why": "*feel* — можно и *I feel*, и *I'm feeling*: смысл тот же. Всё верно.",
        "brief": "feel — можно и так, и так."
       }
      ],
      "why": "have «иметь» и fit «быть впору» — без -ing. smell «нюхать» — действие. think «считать» — Simple. feel — смысл тот же в обеих формах."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение в Present Continuous — смысл не изменится. Сокращения тоже засчитаем.",
   "hint": "look, feel, hurt, ache: Simple = Continuous. Нужно am / is / are + глагол с -ing.",
   "items": [
    {
     "src": "My head aches.",
     "task": "Перепиши в Present Continuous.",
     "answers": [
      "My head is aching.",
      "My head's aching."
     ],
     "why": "*ache* — смысл тот же: *is aching*.",
     "wrong": [
      {
       "a": [
        "My head is ache.",
        "My head is aches."
       ],
       "why": "После *is* нужен глагол с -ing: *is aching*."
      },
      {
       "a": [
        "My head are aching."
       ],
       "why": "Голова — она одна (it): *is aching*."
      }
     ],
     "other": "Начни так: My head is …",
     "retry": {
      "src": "My foot hurts.",
      "task": "Перепиши в Present Continuous.",
      "answers": [
       "My foot is hurting.",
       "My foot's hurting."
      ],
      "why": "*hurt* — смысл тот же: *is hurting*.",
      "wrong": [
       {
        "a": [
         "My foot is hurts."
        ],
        "why": "После *is* нужен глагол с -ing: *is hurting*."
       },
       {
        "a": [
         "My foot is hurt."
        ],
        "why": "*is hurt* — «поранена», это не Present Continuous. Нужно *is hurting* — «болит»."
       },
       {
        "a": [
         "My foot are hurting."
        ],
        "why": "Нога — она одна (it): *is hurting*."
       }
      ],
      "other": "Начни так: My foot is …"
     }
    },
    {
     "src": "You look great today.",
     "task": "Перепиши в Present Continuous.",
     "answers": [
      "You're looking great today.",
      "You are looking great today."
     ],
     "why": "*look* о внешности — смысл тот же: *are looking*.",
     "wrong": [
      {
       "a": [
        "You is looking great today."
       ],
       "why": "С *you* — *are*: You're looking…"
      },
      {
       "a": [
        "You are look great today.",
        "You're look great today."
       ],
       "why": "После *are* нужен глагол с -ing: *are looking*."
      }
     ],
     "other": "Начни так: You're …",
     "retry": {
      "src": "I feel much better now.",
      "task": "Перепиши в Present Continuous.",
      "answers": [
       "I'm feeling much better now.",
       "I am feeling much better now."
      ],
      "why": "*feel* о самочувствии — смысл тот же: *am feeling*.",
      "wrong": [
       {
        "a": [
         "I is feeling much better now.",
         "I are feeling much better now."
        ],
        "why": "С *I* — *am*: I'm feeling…"
       },
       {
        "a": [
         "I am feel much better now.",
         "I'm feel much better now."
        ],
        "why": "После *am* нужен глагол с -ing: *am feeling*."
       }
      ],
      "other": "Начни так: I'm …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Где глагол значит не действие, а мнение, обладание или свойство?",
   "items": [
    {
     "q": "В четырёх предложениях -ing стоит правильно, в одном — нет. Найди его.",
     "cards": [
      {
       "t": "I'm thinking about the trip.",
       "why": "Подходит: «обдумываю» — действие."
      },
      {
       "t": "She's having a shower.",
       "why": "Подходит: «принимает душ» — действие."
      },
      {
       "t": "The chef is tasting the soup.",
       "why": "Подходит: «пробует» — действие."
      },
      {
       "t": "I'm having a new phone.",
       "ok": true,
       "why": "«У меня есть новый телефон» — обладание, без -ing: I *have* a new phone."
      },
      {
       "t": "You're looking great.",
       "why": "Подходит: look о внешности бывает и в Continuous."
      }
     ],
     "why": "have в значении «иметь» — только Simple. Остальные -ing здесь на месте.",
     "retry": {
      "q": "В четырёх предложениях -ing стоит правильно, в одном — нет. Найди его.",
      "cards": [
       {
        "t": "The dog is smelling the bag.",
        "why": "Подходит: «нюхает» — действие."
       },
       {
        "t": "Dad is fitting a lock.",
        "why": "Подходит: «устанавливает» — действие."
       },
       {
        "t": "My leg is hurting.",
        "why": "Подходит: hurt бывает и в Continuous, смысл тот же."
       },
       {
        "t": "This soup is tasting salty.",
        "ok": true,
        "why": "«Суп солёный на вкус» — свойство, без -ing: This soup *tastes* salty."
       },
       {
        "t": "We're having fun.",
        "why": "Подходит: «весело проводим время» — действие."
       }
      ],
      "why": "taste в значении «быть на вкус» — только Simple. Остальные -ing здесь на месте."
     }
    }
   ]
  }
 ]
};
