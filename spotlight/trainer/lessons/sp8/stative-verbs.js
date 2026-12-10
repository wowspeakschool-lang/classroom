/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-stative-verbs",
 "grade": 8,
 "group": "10+",
 "module": "Module 1 · Socialising",
 "topic": "Stative verbs",
 "title": "Глаголы состояния: I know, но I'm thinking about it",
 "video": "10+/Stative verbs+perception and feelings 2.mp4",
 "memo": {
  "rule": "Некоторые глаголы называют не действие, а *состояние*: что мы знаем, любим, чувствуем, чем владеем. Их *не ставят* в Continuous, даже если речь о «сейчас»: I {b:know}, а не I'm knowing.",
  "table": {
   "head": [
    "",
    "Глаголы",
    "Пример"
   ],
   "rows": [
    [
     "*Восприятие*",
     "{b:see, hear, smell, taste, sound}\n{b:feel} (на ощупь)",
     "This soup {b:smells} great.\nЭтот суп отлично пахнет."
    ],
    [
     "*Мысли*",
     "{b:know, understand, remember, forget, believe, realise}",
     "I {b:don't understand} this word.\nЯ не понимаю это слово."
    ],
    [
     "*Чувства*",
     "{b:like, love, hate, detest, prefer, want}",
     "I {b:detest} spiders.\nЯ терпеть не могу пауков."
    ],
    [
     "*Другие*",
     "{b:be, have} (= владеть), {b:own, belong, need, cost, owe, weigh, fit, contain}",
     "This bag {b:weighs} five kilos.\nЭта сумка весит пять килограммов."
    ]
   ]
  },
  "tables": [
   {
    "title": "Одно слово — два значения",
    "head": [
     "",
     "Состояние — Simple",
     "Действие — Continuous"
    ],
    "rows": [
     [
      "think",
      "I {b:think} he's right.\nЯ считаю, что он прав.",
      "I{o:'m thinking} about the test.\nЯ обдумываю контрольную."
     ],
     [
      "have",
      "She {b:has} a dog.\nУ неё есть собака.",
      "She{o:'s having} lunch.\nОна обедает."
     ],
     [
      "see",
      "I {b:see} what you mean.\nЯ понимаю, о чём ты.",
      "I{o:'m seeing} Kate tonight.\nСегодня я встречаюсь с Кейт."
     ],
     [
      "taste",
      "The cake {b:tastes} sweet.\nТорт сладкий на вкус.",
      "Mum{o:'s tasting} the soup.\nМама пробует суп."
     ],
     [
      "smell",
      "The roses {b:smell} lovely.\nРозы чудесно пахнут.",
      "Why {o:are} you {o:smelling} the milk?\nЗачем ты нюхаешь молоко?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I'm knowing the answer.",
    "good": "I know the answer.",
    "why": "know — состояние: без *-ing*."
   },
   {
    "bad": "This bag is belonging to Mia.",
    "good": "This bag belongs to Mia.",
    "why": "belong — состояние: *belongs*."
   },
   {
    "bad": "I'm not understanding you.",
    "good": "I don't understand you.",
    "why": "Отрицание — через *don't*, без -ing."
   }
  ],
  "remember": "Знаю, понимаю, люблю, хочу, у меня есть → {b:без -ing}, даже «сейчас»: Now I {b:understand}! Но если это *действие* (обдумываю, обедаю, пробую) — можно {o:-ing}.",
  "note": "Ещё два слова с двумя значениями: He {b:appears} tired (кажется) — He{o:'s appearing} in a play (выступает); These jeans {b:fit} me (подходят по размеру) — They{o:'re fitting} a new door (ставят).",
  "examples": [
   {
    "en": "I know her name, but I can't remember her surname.",
    "ru": "Я знаю её имя, но не могу вспомнить фамилию."
   },
   {
    "en": "Do you want some tea?",
    "ru": "Хочешь чаю?"
   },
   {
    "en": "I think it's a great idea.",
    "ru": "Я считаю, это отличная идея."
   },
   {
    "en": "We're having a great time at the party.",
    "ru": "Мы отлично проводим время на вечеринке."
   }
  ]
 },
 "exercises": [
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Группы: восприятие (see, smell, taste…), мысли (know, remember…), чувства (like, hate…), другие (own, cost, weigh…).",
   "items": [
    {
     "q": "Три глагола — про мысли, один — из другой группы. Какой лишний?",
     "why": "know, understand, remember — мысли. smell — восприятие (запах).",
     "cards": [
      {
       "t": "smell",
       "ok": true,
       "why": "*smell* — «пахнуть»: это восприятие, а не мысли."
      },
      {
       "t": "know",
       "why": "*know* — «знать»: мысли."
      },
      {
       "t": "understand",
       "why": "*understand* — «понимать»: мысли."
      },
      {
       "t": "remember",
       "why": "*remember* — «помнить»: мысли."
      }
     ],
     "retry": {
      "q": "Три глагола — про чувства, один — из другой группы. Какой лишний?",
      "why": "like, hate, detest — чувства. weigh — «весить», это группа «другие».",
      "cards": [
       {
        "t": "weigh",
        "ok": true,
        "why": "*weigh* — «весить»: это не чувство, а группа «другие» (как cost, own)."
       },
       {
        "t": "like",
        "why": "*like* — «нравиться»: чувства."
       },
       {
        "t": "hate",
        "why": "*hate* — «ненавидеть»: чувства."
       },
       {
        "t": "detest",
        "why": "*detest* — «терпеть не мочь»: чувства."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "Знать, понимать, хотеть, принадлежать, содержать, пахнуть, звучать — это состояния: их не ставят в Continuous, даже если речь о «сейчас».",
   "items": [
    {
     "q": "Oh, now I ___ what you mean!",
     "opts": [
      {
       "t": "understand",
       "ok": true,
       "why": "*understand* — состояние: без -ing, даже со словом now."
      },
      {
       "t": "am understanding",
       "why": "understand — глагол состояния, его не ставят в Continuous: *I understand*."
      },
      {
       "t": "understanding",
       "why": "Без -ing и без am: *I understand*."
      }
     ],
     "retry": {
      "q": "This phone ___ to my brother, not to me.",
      "opts": [
       {
        "t": "belongs",
        "ok": true,
        "why": "*belong* — «принадлежать», состояние: *belongs*."
       },
       {
        "t": "is belonging",
        "why": "belong — глагол состояния, без -ing: *belongs*."
       },
       {
        "t": "belong",
        "why": "this phone — он один (it), нужно -s: *belongs*."
       }
      ]
     }
    },
    {
     "q": "I ___ a new phone for my birthday.",
     "opts": [
      {
       "t": "want",
       "ok": true,
       "why": "*want* — «хотеть», чувство, состояние: без -ing."
      },
      {
       "t": "am wanting",
       "why": "want — глагол состояния, его не ставят в Continuous: *I want*."
      },
      {
       "t": "wanting",
       "why": "Без -ing: *I want*."
      }
     ],
     "retry": {
      "q": "This dictionary ___ over 50,000 words.",
      "opts": [
       {
        "t": "contains",
        "ok": true,
        "why": "*contain* — «содержать», состояние: *contains*."
       },
       {
        "t": "is containing",
        "why": "contain — глагол состояния, без -ing: *contains*."
       },
       {
        "t": "contain",
        "why": "this dictionary — он один (it), нужно -s: *contains*."
       }
      ]
     }
    },
    {
     "q": "Mmm! Something ___ nice in the kitchen.",
     "opts": [
      {
       "t": "smells",
       "ok": true,
       "why": "*smell* = «пахнуть» — восприятие, состояние: *smells*."
      },
      {
       "t": "is smelling",
       "why": "smell = «пахнуть» — состояние, без -ing: *smells*."
      },
      {
       "t": "smell",
       "why": "something — «что-то», как it: нужно -s — *smells*."
      }
     ],
     "retry": {
      "q": "Your idea ___ great!",
      "opts": [
       {
        "t": "sounds",
        "ok": true,
        "why": "*sound* = «звучать» — восприятие, состояние: *sounds*."
       },
       {
        "t": "is sounding",
        "why": "sound = «звучать» — состояние, без -ing: *sounds*."
       },
       {
        "t": "sound",
        "why": "your idea — одна (it), нужно -s: *sounds*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Состояние или действие?",
   "hint": "think = «считаю», have = «у меня есть», taste = «на вкус» — состояние. think = «обдумываю», have = «обедаю, принимаю душ», taste = «пробую» — действие.",
   "items": [
    {
     "cols": [
      "Состояние",
      "Действие"
     ],
     "why": "Состояние: думаю = считаю, есть = владею, на вкус. Действие: обдумываю, принимаю душ, пробую.",
     "cards": [
      {
       "t": "I think you're right.",
       "c": 0,
       "why": "*think* = «считаю» — это мнение, состояние."
      },
      {
       "t": "Sam has two sisters.",
       "c": 0,
       "why": "*has* = «у него есть» — состояние."
      },
      {
       "t": "The soup tastes salty.",
       "c": 0,
       "why": "*tastes* = «на вкус» — состояние."
      },
      {
       "t": "I'm thinking about my holiday.",
       "c": 1,
       "why": "*thinking about* = «обдумываю» — действие."
      },
      {
       "t": "Sam is having a shower.",
       "c": 1,
       "why": "*having a shower* = «принимает душ» — действие."
      },
      {
       "t": "Dad is tasting the soup.",
       "c": 1,
       "why": "*tasting* = «пробует» — действие."
      }
     ],
     "retry": {
      "cols": [
       "Состояние",
       "Действие"
      ],
      "why": "Состояние: понимаю, пахнет, у нас есть. Действие: встречаюсь, нюхаешь, проводим время.",
      "cards": [
       {
        "t": "I see what you mean.",
        "c": 0,
        "why": "*see* = «понимаю» — состояние."
       },
       {
        "t": "The milk smells bad.",
        "c": 0,
        "why": "*smells* = «пахнет» — состояние."
       },
       {
        "t": "We have a big garden.",
        "c": 0,
        "why": "*have* = «у нас есть» — состояние."
       },
       {
        "t": "I'm seeing my friends tonight.",
        "c": 1,
        "why": "*seeing* = «встречаюсь» — действие."
       },
       {
        "t": "Why are you smelling the milk?",
        "c": 1,
        "why": "*smelling* = «нюхаешь» — действие."
       },
       {
        "t": "We're having a great time.",
        "c": 1,
        "why": "*having a great time* = «отлично проводим время» — действие."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "hint": "Сначала реши: это состояние (знаю, считаю) или действие (обдумываю)? Состояние — без -ing.",
   "items": [
    {
     "q": "Shh! I ___ (think) about my answer.",
     "answers": [
      "am thinking",
      "'m thinking"
     ],
     "why": "Здесь think = «обдумываю» — это действие, оно идёт сейчас: *am thinking*.",
     "wrong": [
      {
       "a": [
        "think"
       ],
       "why": "think без -ing — «считаю» (мнение). А здесь «обдумываю» прямо сейчас: *am thinking*."
      },
      {
       "a": [
        "is thinking",
        "are thinking"
       ],
       "why": "С I нужно am: *am thinking*."
      }
     ],
     "other": "Нужно два слова: am + think с -ing.",
     "retry": {
      "q": "Sorry, I ___ (not / know) her phone number.",
      "answers": [
       "don't know",
       "do not know"
      ],
      "why": "*know* — состояние, Continuous нет. Отрицание: *don't know*.",
      "wrong": [
       {
        "a": [
         "am not knowing",
         "'m not knowing",
         "not knowing"
        ],
        "why": "know — глагол состояния, без -ing: *don't know*."
       },
       {
        "a": [
         "doesn't know",
         "not know"
        ],
        "why": "С I отрицание — *don't know*."
       }
      ],
      "other": "Нужно: don't + know."
     }
    },
    {
     "q": "This bag ___ (belong) to my sister.",
     "answers": [
      "belongs"
     ],
     "why": "*belong* — «принадлежать», состояние: *belongs*.",
     "wrong": [
      {
       "a": [
        "is belonging",
        "'s belonging"
       ],
       "why": "belong — глагол состояния, без -ing: *belongs*."
      },
      {
       "a": [
        "belong"
       ],
       "why": "this bag — она одна (it), нужно -s: *belongs*."
      }
     ],
     "other": "Нужно одно слово: belong с окончанием -s.",
     "retry": {
      "q": "I ___ (owe) Sam 200 roubles.",
      "answers": [
       "owe"
      ],
      "why": "*owe* — «быть должным», состояние: *I owe*.",
      "wrong": [
       {
        "a": [
         "am owing",
         "'m owing"
        ],
        "why": "owe — глагол состояния, без -ing: *I owe*."
       },
       {
        "a": [
         "owes"
        ],
        "why": "С I окончание -s не нужно: *I owe*."
       }
      ],
      "other": "Нужно одно слово: owe."
     }
    },
    {
     "q": "We ___ (have) a great time at the party!",
     "answers": [
      "are having",
      "'re having"
     ],
     "why": "have a great time = «отлично проводить время» — действие, поэтому можно -ing: *are having*.",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "Здесь have — не «иметь», а «проводить время» — действие, идёт сейчас: *are having*."
      },
      {
       "a": [
        "is having"
       ],
       "why": "С we нужно are: *are having*."
      }
     ],
     "other": "Нужно два слова: are + have с -ing.",
     "retry": {
      "q": "Dad ___ (taste) the soup to see if it needs more salt.",
      "answers": [
       "is tasting",
       "'s tasting"
      ],
      "why": "Здесь taste = «пробовать» — действие, идёт сейчас: *is tasting*.",
      "wrong": [
       {
        "a": [
         "tastes"
        ],
        "why": "tastes — «на вкус» (The soup tastes good). А папа пробует суп — действие: *is tasting*."
       },
       {
        "a": [
         "are tasting"
        ],
        "why": "Dad — он один, поэтому *is tasting*."
       }
      ],
      "other": "Нужно два слова: is + taste с -ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "На дне рождения",
   "hint": "Вкус, чувства, «мне нужно» — это состояния: без -ing. А если глагол называет действие, которое идёт сейчас, — можно с -ing.",
   "items": [
    {
     "names": [
      "Mia",
      "Jack"
     ],
     "scene": "Мия и Джек на дне рождения у друга.",
     "lines": [
      {
       "who": 0,
       "t": "Mmm, this cake ___ delicious! Who made it?",
       "opts": [
        {
         "t": "tastes",
         "ok": true,
         "why": "*tastes* = «на вкус» — состояние, без -ing."
        },
        {
         "t": "is tasting",
         "why": "taste = «быть на вкус» — состояние, без -ing: *tastes*."
        },
        {
         "t": "taste",
         "why": "this cake — он один (it), нужно -s: *tastes*."
        }
       ]
      },
      {
       "who": 1,
       "t": "My mum. Do you want some more?"
      },
      {
       "who": 0,
       "t": "Yes, please! I ___ chocolate cake.",
       "opts": [
        {
         "t": "love",
         "ok": true,
         "why": "*love* — чувство, состояние: без -ing."
        },
        {
         "t": "am loving",
         "why": "love — глагол состояния: *I love*."
        },
        {
         "t": "loves",
         "why": "С I окончание -s не нужно: *I love*."
        }
       ]
      },
      {
       "who": 1,
       "t": "So, ___ a good time?",
       "opts": [
        {
         "t": "are you having",
         "ok": true,
         "why": "have a good time = «хорошо проводить время» — действие, поэтому можно -ing: *are you having*."
        },
        {
         "t": "do you have",
         "why": "Do you have …? — «У тебя есть …?». А спрашивают, весело ли сейчас: *are you having*."
        },
        {
         "t": "you are having",
         "why": "В вопросе are стоит перед you: *are you having*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, it's great! But I ___ to leave at nine — my dad is picking me up.",
       "opts": [
        {
         "t": "need",
         "ok": true,
         "why": "*need* — состояние: без -ing."
        },
        {
         "t": "am needing",
         "why": "need — глагол состояния, без -ing: *I need*."
        },
        {
         "t": "needing",
         "why": "Без -ing: *I need*."
        }
       ]
      }
     ],
     "why": "Состояния: tastes, love, need. Действие: are you having a good time?",
     "retry": {
      "names": [
       "Anna",
       "Tom"
      ],
      "scene": "Анна и Том в магазине одежды.",
      "lines": [
       {
        "who": 0,
        "t": "Look! These jeans ___ me perfectly!",
        "opts": [
         {
          "t": "fit",
          "ok": true,
          "why": "*fit* = «подходить по размеру» — состояние: *fit*."
         },
         {
          "t": "are fitting",
          "why": "fit = «подходить по размеру» — состояние, без -ing: *fit*."
         },
         {
          "t": "fits",
          "why": "these jeans — они (they), без -s: *fit*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Nice! How much are they?"
       },
       {
        "who": 0,
        "t": "They ___ 2,000 roubles.",
        "opts": [
         {
          "t": "cost",
          "ok": true,
          "why": "*cost* — «стоить», состояние: *They cost*."
         },
         {
          "t": "are costing",
          "why": "cost — глагол состояния, без -ing: *They cost*."
         },
         {
          "t": "costs",
          "why": "they — без -s: *They cost*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Not bad. But I ___ you're spending too much money this week.",
        "opts": [
         {
          "t": "think",
          "ok": true,
          "why": "think = «считаю» — мнение, состояние: *I think*."
         },
         {
          "t": "am thinking",
          "why": "Здесь think = «считаю» — это мнение, без -ing: *I think*."
         },
         {
          "t": "thinking",
          "why": "Без -ing: *I think*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Maybe you're right. I ___ about it.",
        "opts": [
         {
          "t": "am thinking",
          "ok": true,
          "why": "Здесь think = «обдумываю», это действие: *I am thinking about it*."
         },
         {
          "t": "think",
          "why": "Анна прямо сейчас обдумывает покупку — это действие: *am thinking*."
         },
         {
          "t": "is thinking",
          "why": "С I нужно am: *I am thinking*."
         }
        ]
       }
      ],
      "why": "Состояния: fit, cost, think (= считаю). Действие: I am thinking about it (= обдумываю)."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди глаголы состояния",
   "hint": "Глаголы состояния: знать, хотеть, любить, ненавидеть, пахнуть, быть на вкус, иметь (владеть), принадлежать, считать. Глаголы с -ing здесь — действия.",
   "items": [
    {
     "task": "Нажми на все глаголы *состояния* (знаю, люблю, пахнет…). Глаголы-действия не отмечай.",
     "text": "I'm sitting in a café with my friend Sam. I love this place! The coffee smells wonderful and the cakes taste great. Sam is reading the menu, but I know what I want.",
     "ok": [
      10,
      15,
      20,
      29,
      32
     ],
     "notes": {
      "1": "*sitting* — сижу: это действие, а не состояние.",
      "24": "*reading* — читает: это действие, а не состояние."
     },
     "why": "Состояния: love, smells, taste, know, want — все без -ing. Действия: I'm sitting, Sam is reading.",
     "retry": {
      "task": "Нажми на все глаголы *состояния* (у неё есть, ненавидит, считаю…). Глаголы-действия не отмечай.",
      "text": "My cousin Lena is visiting us this week. She has a cat called Puff. Puff hates dogs and belongs to the whole family! Right now Lena is playing with him, and I think he likes her.",
      "ok": [
       9,
       15,
       18,
       32,
       34
      ],
      "notes": {
       "4": "*visiting* — гостит: это действие, а не состояние.",
       "27": "*playing* — играет: это действие, а не состояние."
      },
      "why": "Состояния: has (= у неё есть), hates, belongs, think (= считаю), likes. Действия: is visiting, is playing."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Глаголы состояния (weigh = весить, owe = быть должным) — без am / is / are и без -ing.",
   "items": [
    {
     "ru": "Эта сумка весит пять килограммов.",
     "words": [
      "This",
      "bag",
      "weighs",
      "five",
      "kilos."
     ],
     "extra": [
      "is",
      "weighing"
     ],
     "answer": "This bag weighs five kilos.",
     "why": "weigh = «весить» — состояние: *This bag weighs*.",
     "extraWhy": {
      "is": "weigh = «весить» — состояние, is и -ing не нужны.",
      "weighing": "weigh = «весить» — состояние, без -ing: *weighs*."
     },
     "wrong": [
      {
       "a": "This bag five kilos weighs.",
       "why": "Глагол стоит сразу после того, о ком речь: *This bag weighs five kilos*."
      }
     ],
     "other": "Начни с This bag weighs …",
     "retry": {
      "ru": "Я должен тебе сто рублей.",
      "words": [
       "I",
       "owe",
       "you",
       "a",
       "hundred",
       "roubles."
      ],
      "extra": [
       "am",
       "owing"
      ],
      "answer": "I owe you a hundred roubles.",
      "why": "owe = «быть должным» — состояние: *I owe you*.",
      "extraWhy": {
       "am": "owe — состояние, am и -ing не нужны.",
       "owing": "owe — состояние, без -ing: *I owe*."
      },
      "wrong": [
       {
        "a": "I owe a hundred roubles you.",
        "why": "Сначала кому (you), потом сколько: *I owe you a hundred roubles*."
       }
      ],
      "other": "Начни с I owe you …"
     }
    },
    {
     "ru": "Я не помню его имя.",
     "words": [
      "I",
      "don't",
      "remember",
      "his",
      "name."
     ],
     "extra": [
      "remembering"
     ],
     "answer": "I don't remember his name.",
     "why": "remember — состояние: *I don't remember*.",
     "extraWhy": {
      "remembering": "remember — состояние, без -ing: *remember*."
     },
     "wrong": [
      {
       "a": "I remember don't his name.",
       "why": "don't стоит перед глаголом: *I don't remember*."
      }
     ],
     "other": "Начни с I don't …",
     "retry": {
      "ru": "Ты знаешь ответ?",
      "words": [
       "Do",
       "you",
       "know",
       "the",
       "answer?"
      ],
      "extra": [
       "knowing"
      ],
      "answer": "Do you know the answer?",
      "why": "know — состояние, вопрос с do: *Do you know* …?",
      "extraWhy": {
       "knowing": "know — состояние, без -ing: *know*."
      },
      "wrong": [
       {
        "a": "You do know the answer?",
        "why": "В вопросе do стоит в начале: *Do you know* …?"
       }
      ],
      "other": "Начни с Do you …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "Состояние (знаю, хочу, принадлежит, стоит) — без -ing. Действие (обдумываю, обедаю, пробую) — можно с -ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Глаголы состояния не ставят в Continuous; think, have, taste в значении действия — можно.",
     "rows": [
      {
       "s": "I'm wanting a new bike.",
       "ok": false,
       "why": "want — состояние, без -ing: I *want* a new bike.",
       "brief": "Нужно I want."
      },
      {
       "s": "We're having dinner at the moment.",
       "ok": true,
       "why": "have dinner = «ужинать» — действие, можно -ing. Всё верно.",
       "brief": "have dinner — действие."
      },
      {
       "s": "Do you remember my name?",
       "ok": true,
       "why": "remember — состояние, Present Simple. Всё верно.",
       "brief": "remember — без -ing."
      },
      {
       "s": "This dress is costing too much.",
       "ok": false,
       "why": "cost — состояние, без -ing: This dress *costs* too much.",
       "brief": "Нужно costs."
      },
      {
       "s": "Mum is tasting the sauce.",
       "ok": true,
       "why": "taste = «пробовать» — действие, можно -ing. Всё верно.",
       "brief": "taste = пробовать — действие."
      },
      {
       "s": "I'm believing you.",
       "ok": false,
       "why": "believe — состояние, без -ing: I *believe* you.",
       "brief": "Нужно I believe."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Глаголы состояния не ставят в Continuous; think, have, see в значении действия — можно.",
      "rows": [
       {
        "s": "She's knowing a lot about animals.",
        "ok": false,
        "why": "know — состояние, без -ing: She *knows* a lot.",
        "brief": "Нужно knows."
       },
       {
        "s": "I'm thinking about the summer holidays.",
        "ok": true,
        "why": "think about = «обдумываю» — действие, можно -ing. Всё верно.",
        "brief": "think about — действие."
       },
       {
        "s": "This car belongs to my uncle.",
        "ok": true,
        "why": "belong — состояние, без -ing. Всё верно.",
        "brief": "belongs — без -ing."
       },
       {
        "s": "Tom is having a new phone.",
        "ok": false,
        "why": "have = «иметь, владеть» — состояние: Tom *has* a new phone.",
        "brief": "Нужно has."
       },
       {
        "s": "I'm seeing my grandparents on Sunday.",
        "ok": true,
        "why": "see = «встречаться, навещать» — действие, можно -ing. Всё верно.",
        "brief": "see = встречаться — действие."
       },
       {
        "s": "Are you preferring tea or coffee?",
        "ok": false,
        "why": "prefer — состояние, без -ing: *Do you prefer* tea or coffee?",
        "brief": "Нужно Do you prefer."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Глаголы состояния (understand, belong) — без -ing. А think = «обдумываю», have = «принимать душ, отдыхать», taste = «пробовать» — действия: если идут сейчас, нужен am / is / are + -ing.",
   "items": [
    {
     "s": "Be quiet, please! I think about my answer.",
     "bad": 4,
     "fix": [
      "am thinking",
      "'m thinking"
     ],
     "why": "Здесь think = «обдумываю» — действие, идёт сейчас: I *am thinking* about my answer.",
     "wrong": [
      {
       "a": [
        "thinking"
       ],
       "why": "Одного -ing мало, нужен ещё am: *am thinking*."
      },
      {
       "a": [
        "is thinking",
        "are thinking"
       ],
       "why": "С I нужно am: *am thinking*."
      }
     ],
     "retry": {
      "s": "Dad can't come to the phone — he has a shower.",
      "bad": 8,
      "fix": [
       "is having",
       "'s having"
      ],
      "why": "have a shower = «принимать душ» — действие, идёт сейчас: he *is having* a shower.",
      "wrong": [
       {
        "a": [
         "having"
        ],
        "why": "Одного -ing мало, нужен ещё is: *is having*."
       },
       {
        "a": [
         "are having"
        ],
        "why": "he — один, поэтому *is having*."
       }
      ]
     }
    },
    {
     "s": "Do you understanding me?",
     "bad": 2,
     "fix": [
      "understand"
     ],
     "why": "understand — состояние, без -ing: Do you *understand* me?",
     "wrong": [
      {
       "a": [
        "understands"
       ],
       "why": "После do — глагол без окончаний: *understand*."
      }
     ],
     "retry": {
      "s": "Does this bag belonging to you?",
      "bad": 3,
      "fix": [
       "belong"
      ],
      "why": "belong — состояние, без -ing: Does this bag *belong* to you?",
      "wrong": [
       {
        "a": [
         "belongs"
        ],
        "why": "После does — глагол без -s: *belong*."
       }
      ]
     }
    },
    {
     "s": "Look! Mum tastes the cake.",
     "bad": 2,
     "fix": [
      "is tasting",
      "'s tasting"
     ],
     "why": "Здесь taste = «пробовать» — действие, идёт сейчас (Look!): Mum *is tasting* the cake.",
     "wrong": [
      {
       "a": [
        "tasting"
       ],
       "why": "Одного -ing мало, нужен ещё is: *is tasting*."
      }
     ],
     "retry": {
      "s": "Shh! Grandpa has a rest.",
      "bad": 2,
      "fix": [
       "is having",
       "'s having"
      ],
      "why": "have a rest = «отдыхать» — действие, идёт сейчас (Shh!): Grandpa *is having* a rest.",
      "wrong": [
       {
        "a": [
         "having"
        ],
        "why": "Одного -ing мало, нужен ещё is: *is having*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Исправь предложение",
   "hint": "Глаголы состояния — в Present Simple: I understand, I don't understand, it belongs.",
   "items": [
    {
     "src": "I'm not understanding this exercise.",
     "task": "В предложении ошибка. Перепиши его правильно.",
     "answers": [
      "I don't understand this exercise.",
      "I do not understand this exercise."
     ],
     "why": "understand — состояние, без -ing. Отрицание: I *don't understand*.",
     "wrong": [
      {
       "a": [
        "I'm not understand this exercise.",
        "I am not understand this exercise."
       ],
       "why": "Отрицание в Present Simple — через don't: *I don't understand*."
      },
      {
       "a": [
        "I doesn't understand this exercise."
       ],
       "why": "С I — don't, не doesn't."
      }
     ],
     "other": "Нужно: I don't understand this exercise.",
     "retry": {
      "src": "This laptop is belonging to my brother.",
      "task": "В предложении ошибка. Перепиши его правильно.",
      "answers": [
       "This laptop belongs to my brother."
      ],
      "why": "belong — состояние, без -ing: This laptop *belongs* to my brother.",
      "wrong": [
       {
        "a": [
         "This laptop belong to my brother."
        ],
        "why": "this laptop — он один (it), нужно -s: *belongs*."
       },
       {
        "a": [
         "This laptop is belong to my brother."
        ],
        "why": "is не нужен: *This laptop belongs*."
       }
      ],
      "other": "Нужно: This laptop belongs to my brother."
     }
    },
    {
     "src": "Are you wanting some juice?",
     "task": "В вопросе ошибка. Перепиши его правильно.",
     "answers": [
      "Do you want some juice?"
     ],
     "why": "want — состояние, без -ing. Вопрос: *Do you want* some juice?",
     "wrong": [
      {
       "a": [
        "Are you want some juice?"
       ],
       "why": "Вопрос в Present Simple — с do: *Do you want*?"
      },
      {
       "a": [
        "Does you want some juice?"
       ],
       "why": "С you — do, не does: *Do you want*?"
      }
     ],
     "other": "Нужно: Do you want some juice?",
     "retry": {
      "src": "She's not liking her new school.",
      "task": "В предложении ошибка. Перепиши его правильно.",
      "answers": [
       "She doesn't like her new school.",
       "She does not like her new school."
      ],
      "why": "like — состояние, без -ing. Отрицание: She *doesn't like* her new school.",
      "wrong": [
       {
        "a": [
         "She's not like her new school.",
         "She isn't like her new school."
        ],
        "why": "Отрицание в Present Simple — через doesn't: *She doesn't like*."
       },
       {
        "a": [
         "She don't like her new school."
        ],
        "why": "С she — doesn't, не don't."
       }
      ],
      "other": "Нужно: She doesn't like her new school."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что значит?",
   "hint": "Одно слово — два значения: think = считаю / обдумываю; have = у меня есть / обедаю; see = понимаю / встречаюсь; taste = на вкус / пробую.",
   "items": [
    {
     "pairs": [
      {
       "l": "I think it's a good idea.",
       "r": "Я считаю, это хорошая идея.",
       "why": "think без -ing — «считать» (мнение)."
      },
      {
       "l": "I'm thinking about the trip.",
       "r": "Я обдумываю поездку.",
       "why": "think с -ing — «обдумывать» (действие)."
      },
      {
       "l": "She has a lot of friends.",
       "r": "У неё много друзей.",
       "why": "has — «у неё есть» (состояние)."
      },
      {
       "l": "She's having lunch.",
       "r": "Она обедает.",
       "why": "having lunch — «обедает» (действие)."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I see what you mean.",
        "r": "Я понимаю, о чём ты.",
        "why": "see без -ing — «понимать, видеть» (состояние)."
       },
       {
        "l": "I'm seeing the doctor at five.",
        "r": "В пять у меня приём у врача.",
        "why": "seeing — «встречаться, идти на приём» (действие)."
       },
       {
        "l": "The soup tastes salty.",
        "r": "Суп солёный на вкус.",
        "why": "tastes — «быть на вкус» (состояние)."
       },
       {
        "l": "Mum is tasting the soup.",
        "r": "Мама пробует суп.",
        "why": "tasting — «пробовать» (действие)."
       }
      ]
     }
    }
   ]
  }
 ]
};
