/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-question-tags",
 "grade": 5,
 "group": "10+",
 "module": "Module 5 · World animals",
 "topic": "Question tags",
 "title": "Question tags: разделительные вопросы",
 "memo": {
  "rule": "*Question tag* — короткий «хвостик» в конце: «…, правда?», «…, да?». Так мы просим собеседника согласиться.",
  "table": {
   "head": [
    "Глагол",
    "Предложение {g:+}\nхвостик {r:−}",
    "Предложение {r:−}\nхвостик {g:+}"
   ],
   "rows": [
    [
     "*is / are*",
     "A giraffe {b:is} tall, {b:is}{r:n't} {p:it}?\nЖираф высокий, правда?",
     "Penguins {b:are}{r:n't} big, {b:are} {p:they}?\nПингвины небольшие, да?"
    ],
    [
     "*can*",
     "Parrots {b:can} talk, {b:can}{r:'t} {p:they}?\nПопугаи умеют говорить, да?",
     "A snake {b:can}{r:'t} walk, {b:can} {p:it}?\nЗмея не умеет ходить, да?"
    ],
    [
     "like, live…\n*I, you, we, they*",
     "Monkeys like bananas, {b:do}{r:n't} {p:they}?\nОбезьяны любят бананы, да?",
     "Elephants {b:do}{r:n't} eat meat, {b:do} {p:they}?\nСлоны не едят мясо, да?"
    ],
    [
     "like{o:s}, live{o:s}…\n*he, she, it*",
     "Your cat sleep{o:s} a lot, {b:does}{r:n't} {p:it}?\nТвоя кошка много спит, да?",
     "A koala {b:does}{r:n't} eat meat, {b:does} {p:it}?\nКоала не ест мясо, да?"
    ],
    [
     "*there is*",
     "There {b:is} a lion, {b:is}{r:n't} {p:there}?\nТам есть лев, да?",
     "There {b:is} {r:no} TV, {b:is} {p:there}?\nТелевизора нет, да?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Кто в хвостике",
    "head": [
     "В предложении",
     "В хвостике"
    ],
    "rows": [
     [
      "Jane, my sister",
      "{p:she} — она"
     ],
     [
      "Tom, your brother",
      "{p:he} — он"
     ],
     [
      "a giraffe, your cat, this",
      "{p:it} — оно (одно животное, предмет)"
     ],
     [
      "lions, monkeys",
      "{p:they} — они"
     ],
     [
      "you, we",
      "{p:you}, {p:we} — так и остаются"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Owls sleep in the day, doesn't they?",
    "good": "Owls sleep in the day, don't they?",
    "why": "С *they* — *don't*."
   },
   {
    "bad": "Elephants are big, don't they?",
    "good": "Elephants are big, aren't they?",
    "why": "В предложении *are* — его и повторяем."
   },
   {
    "bad": "There is no water, isn't there?",
    "good": "There is no water, is there?",
    "why": "*no* — это уже минус, хвостик с плюсом."
   }
  ],
  "remember": "Плюс → минус, минус → плюс. Есть *is, are, can* — повторяем их. Нет — берём {b:do} / {b:does}.",
  "note": "*This is …* → хвостик *isn't it?* Перед хвостиком — запятая, в конце — знак вопроса.",
  "examples": [
   {
    "en": "Crocodiles swim in rivers, don't they?",
    "ru": "Крокодилы плавают в реках, правда?"
   },
   {
    "en": "Jane is from England, isn't she?",
    "ru": "Джейн из Англии, не так ли?"
   },
   {
    "en": "Your grandma can cook very well, can't she?",
    "ru": "Твоя бабушка очень хорошо готовит, правда?"
   },
   {
    "en": "He doesn't like rain, does he?",
    "ru": "Он не любит дождь, да?"
   },
   {
    "en": "There is no TV in the living room, is there?",
    "ru": "В гостиной нет телевизора, да?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери хвостик",
   "say": "В этих предложениях обычный глагол — значит, в хвостике будет do или does.",
   "hint": "I, you, we, they → *do*; he, she, it → *does*. Предложение утвердительное — хвостик с *n't*, отрицательное — без *n't*.",
   "items": [
    {
     "q": "Monkeys like bananas, ___?",
     "opts": [
      {
       "t": "don't they",
       "ok": true,
       "why": "Monkeys — их много, это *they* → *do*. Предложение утвердительное, значит хвостик отрицательный: *don't they?*"
      },
      {
       "t": "doesn't they",
       "why": "*doesn't* — для he, she, it. А обезьян много — это *they*, поэтому *don't they?*"
      },
      {
       "t": "do they",
       "why": "Предложение утвердительное (обезьяны любят), значит хвостик отрицательный: *don't they?*"
      },
      {
       "t": "aren't they",
       "why": "В предложении нет is или are. Глагол *like* — обычный, поэтому помощник *do*: *don't they?*"
      }
     ],
     "retry": {
      "q": "Kangaroos live in Australia, ___?",
      "opts": [
       {
        "t": "don't they",
        "ok": true,
        "why": "Kangaroos — их много, это *they* → *do*. Предложение утвердительное, значит хвостик отрицательный: *don't they?*"
       },
       {
        "t": "doesn't they",
        "why": "*doesn't* — для he, she, it. А кенгуру много — это *they*, поэтому *don't they?*"
       },
       {
        "t": "do they",
        "why": "Предложение утвердительное (кенгуру живут), значит хвостик отрицательный: *don't they?*"
       },
       {
        "t": "aren't they",
        "why": "В предложении нет is или are. Глагол *live* — обычный, поэтому помощник *do*: *don't they?*"
       }
      ]
     }
    },
    {
     "q": "Your cat sleeps a lot, ___?",
     "opts": [
      {
       "t": "doesn't it",
       "ok": true,
       "why": "Кошка одна — это *it*. Глагол с -s (sleeps) → помощник *does*. Утверждение → отрицательный хвостик: *doesn't it?*"
      },
      {
       "t": "don't it",
       "why": "*don't* — для I, you, we, they. Кошка одна — *it*, поэтому *doesn't it?*"
      },
      {
       "t": "does it",
       "why": "Предложение утвердительное, значит хвостик отрицательный: *doesn't it?*"
      },
      {
       "t": "isn't it",
       "why": "В предложении нет is. Глагол *sleeps* — обычный, поэтому помощник *does*: *doesn't it?*"
      }
     ],
     "retry": {
      "q": "Your sister feeds the rabbit every day, ___?",
      "opts": [
       {
        "t": "doesn't she",
        "ok": true,
        "why": "Sister — это *she*. Глагол с -s (feeds) → помощник *does*. Утверждение → отрицательный хвостик: *doesn't she?*"
       },
       {
        "t": "doesn't it",
        "why": "*it* — про животное или предмет. Подлежащее здесь *your sister* — это *she*: *doesn't she?*"
       },
       {
        "t": "does she",
        "why": "Предложение утвердительное, значит хвостик отрицательный: *doesn't she?*"
       },
       {
        "t": "don't she",
        "why": "*don't* — для I, you, we, they. Sister — *she*, поэтому *doesn't she?*"
       }
      ]
     }
    },
    {
     "q": "Elephants don't eat meat, ___?",
     "opts": [
      {
       "t": "do they",
       "ok": true,
       "why": "В предложении уже есть *don't* — оно отрицательное. Значит хвостик утвердительный: *do they?*"
      },
      {
       "t": "don't they",
       "why": "Предложение уже отрицательное (don't eat). Минус → плюс: хвостик *do they?*"
      },
      {
       "t": "does they",
       "why": "*does* — для he, she, it. Слонов много — *they*, поэтому *do they?*"
      },
      {
       "t": "are they",
       "why": "В предложении стоит *don't*, значит в хвостике тоже *do*, а не are: *do they?*"
      }
     ],
     "retry": {
      "q": "A koala doesn't eat meat, ___?",
      "opts": [
       {
        "t": "does it",
        "ok": true,
        "why": "В предложении уже есть *doesn't* — оно отрицательное. Значит хвостик утвердительный: *does it?*"
       },
       {
        "t": "doesn't it",
        "why": "Предложение уже отрицательное (doesn't eat). Минус → плюс: хвостик *does it?*"
       },
       {
        "t": "do it",
        "why": "*do* — для I, you, we, they. Коала одна — *it*, поэтому *does it?*"
       },
       {
        "t": "is it",
        "why": "В предложении стоит *doesn't*, значит в хвостике тоже *does*, а не is: *does it?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какой глагол будет в хвостике?",
   "say": "Разложи предложения: с каким глаголом-помощником будет хвостик.",
   "hint": "Есть *is / are* или *there is* — хвостик с is / are. Есть *can* — хвостик с can. Обычный глагол или don't / doesn't — хвостик с do / does.",
   "items": [
    {
     "cols": [
      "*do / does* (don't, doesn't)",
      "*is / are* (isn't, aren't)",
      "*can* (can't)"
     ],
     "why": "Глагол в хвостике берём из предложения: is/are → is/are, can → can, обычный глагол → do/does.",
     "cards": [
      {
       "t": "Lions sleep a lot, …",
       "c": 0,
       "why": "*sleep* — обычный глагол → *don't they?*"
      },
      {
       "t": "Your hamster doesn't bite, …",
       "c": 0,
       "why": "В предложении *doesn't* → хвостик *does it?*"
      },
      {
       "t": "A dolphin is very clever, …",
       "c": 1,
       "why": "В предложении *is* → *isn't it?*"
      },
      {
       "t": "Polar bears aren't brown, …",
       "c": 1,
       "why": "В предложении *aren't* → *are they?*"
      },
      {
       "t": "There is a snake in the box, …",
       "c": 1,
       "why": "*There is* → *isn't there?*"
      },
      {
       "t": "Owls can see at night, …",
       "c": 2,
       "why": "В предложении *can* → *can't they?*"
      },
      {
       "t": "A tortoise can't run fast, …",
       "c": 2,
       "why": "В предложении *can't* → *can it?*"
      }
     ],
     "retry": {
      "cols": [
       "*do / does* (don't, doesn't)",
       "*is / are* (isn't, aren't)",
       "*can* (can't)"
      ],
      "why": "Глагол в хвостике берём из предложения: is/are → is/are, can → can, обычный глагол → do/does.",
      "cards": [
       {
        "t": "Monkeys climb trees, …",
        "c": 0,
        "why": "*climb* — обычный глагол → *don't they?*"
       },
       {
        "t": "Your rabbit likes carrots, …",
        "c": 0,
        "why": "*likes* — обычный глагол → *doesn't it?*"
       },
       {
        "t": "A whale is very big, …",
        "c": 1,
        "why": "В предложении *is* → *isn't it?*"
       },
       {
        "t": "Crocodiles aren't friendly, …",
        "c": 1,
        "why": "В предложении *aren't* → *are they?*"
       },
       {
        "t": "There is a bat in the cave, …",
        "c": 1,
        "why": "*There is* → *isn't there?*"
       },
       {
        "t": "Parrots can talk, …",
        "c": 2,
        "why": "В предложении *can* → *can't they?*"
       },
       {
        "t": "A snake can't walk, …",
        "c": 2,
        "why": "В предложении *can't* → *can it?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и хвостик",
   "hint": "Посмотри на глагол (is, are, can, don't, doesn't или обычный) и на того, о ком речь. Плюс → минус, минус → плюс.",
   "items": [
    {
     "pairs": [
      {
       "l": "A giraffe is very tall,",
       "r": "isn't it?",
       "why": "*is* → *isn't*; жираф один — *it*."
      },
      {
       "l": "Kangaroos can jump high,",
       "r": "can't they?",
       "why": "*can* → *can't*; кенгуру много — *they*."
      },
      {
       "l": "Your parrot doesn't talk,",
       "r": "does it?",
       "why": "*doesn't* — минус, значит хвостик плюс: *does it?*"
      },
      {
       "l": "Lions live in Africa,",
       "r": "don't they?",
       "why": "*live* — обычный глагол, львов много: *don't they?*"
      },
      {
       "l": "There is a crocodile in the river,",
       "r": "isn't there?",
       "why": "*There is* → *isn't there?*"
      },
      {
       "l": "Penguins aren't big,",
       "r": "are they?",
       "why": "*aren't* — минус, значит хвостик плюс: *are they?*"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "This is a koala,",
        "r": "isn't it?",
        "why": "*This is* → *isn't it?*"
       },
       {
        "l": "Dolphins can swim fast,",
        "r": "can't they?",
        "why": "*can* → *can't*; дельфинов много — *they*."
       },
       {
        "l": "A snake doesn't have legs,",
        "r": "does it?",
        "why": "*doesn't* — минус, значит хвостик плюс: *does it?*"
       },
       {
        "l": "Monkeys eat fruit,",
        "r": "don't they?",
        "why": "*eat* — обычный глагол, обезьян много: *don't they?*"
       },
       {
        "l": "There is no zoo in our town,",
        "r": "is there?",
        "why": "*There is no* — уже минус (no), значит хвостик плюс: *is there?*"
       },
       {
        "l": "Elephants are very strong,",
        "r": "aren't they?",
        "why": "*are* → *aren't*; слонов много — *they*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Разговор в зоопарке",
   "say": "Выбери хвостик в каждой реплике с пропуском.",
   "hint": "Хвостик повторяет глагол предложения (is, can) или берёт do / does. Плюс → минус, минус → плюс.",
   "items": [
    {
     "names": [
      "Kate",
      "Sam"
     ],
     "scene": "Кейт и Сэм пришли в зоопарк.",
     "lines": [
      {
       "who": 0,
       "t": "Look! That's a kangaroo, ___?",
       "opts": [
        {
         "t": "isn't it",
         "ok": true,
         "why": "*That's* = That is → *isn't it?*"
        },
        {
         "t": "is it",
         "why": "Предложение утвердительное, значит хвостик отрицательный: *isn't it?*"
        },
        {
         "t": "doesn't it",
         "why": "В предложении есть *is* ('s) — его и повторяем: *isn't it?* do/does — только для обычных глаголов."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, it is. Kangaroos can jump very high, ___?",
       "opts": [
        {
         "t": "can't they",
         "ok": true,
         "why": "*can* → *can't*; кенгуру много — *they*."
        },
        {
         "t": "don't they",
         "why": "В предложении есть *can* — в хвостике повторяем can: *can't they?*"
        },
        {
         "t": "can they",
         "why": "Предложение утвердительное (могут прыгать), значит хвостик отрицательный: *can't they?*"
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes! And they live in Australia."
      },
      {
       "who": 1,
       "t": "You like kangaroos, ___?",
       "opts": [
        {
         "t": "don't you",
         "ok": true,
         "why": "*like* — обычный глагол, *you* → *do*. Утверждение → *don't you?*"
        },
        {
         "t": "do you",
         "why": "Предложение утвердительное, значит хвостик отрицательный: *don't you?*"
        },
        {
         "t": "aren't you",
         "why": "В предложении нет are. *like* — обычный глагол, поэтому *don't you?*"
        }
       ]
      },
      {
       "who": 0,
       "t": "I love them! But we can't take one home, ___?",
       "opts": [
        {
         "t": "can we",
         "ok": true,
         "why": "*can't* — минус, значит хвостик плюс: *can we?*"
        },
        {
         "t": "can't we",
         "why": "Предложение уже отрицательное (can't take), поэтому хвостик утвердительный: *can we?*"
        },
        {
         "t": "do we",
         "why": "В предложении *can't* — в хвостике повторяем can: *can we?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "No, we can't! Let's go and see the penguins."
      }
     ],
     "why": "Хвостик повторяет is / can из предложения, а с обычным глаголом берёт do / does. Плюс → минус, минус → плюс.",
     "retry": {
      "names": [
       "Ann",
       "Max"
      ],
      "scene": "Анна и Макс в зоомагазине.",
      "lines": [
       {
        "who": 0,
        "t": "This is a hamster, ___?",
        "opts": [
         {
          "t": "isn't it",
          "ok": true,
          "why": "*This is* → *isn't it?*"
         },
         {
          "t": "is it",
          "why": "Предложение утвердительное, значит хвостик отрицательный: *isn't it?*"
         },
         {
          "t": "doesn't it",
          "why": "В предложении есть *is* — его и повторяем: *isn't it?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, it is. Hamsters sleep in the day, ___?",
        "opts": [
         {
          "t": "don't they",
          "ok": true,
          "why": "*sleep* — обычный глагол, хомяков много — *they* → *don't they?*"
         },
         {
          "t": "doesn't they",
          "why": "*doesn't* — для he, she, it. Хомяков много — *they*: *don't they?*"
         },
         {
          "t": "aren't they",
          "why": "В предложении нет are. *sleep* — обычный глагол: *don't they?*"
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, and they play at night."
       },
       {
        "who": 1,
        "t": "Your sister likes rabbits, ___?",
        "opts": [
         {
          "t": "doesn't she",
          "ok": true,
          "why": "*likes* — обычный глагол с -s, sister — *she*: *doesn't she?*"
         },
         {
          "t": "does she",
          "why": "Предложение утвердительное, значит хвостик отрицательный: *doesn't she?*"
         },
         {
          "t": "don't she",
          "why": "*don't* — для I, you, we, they. Sister — *she*: *doesn't she?*"
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, she does. But we can't buy one today, ___?",
        "opts": [
         {
          "t": "can we",
          "ok": true,
          "why": "*can't* — минус, значит хвостик плюс: *can we?*"
         },
         {
          "t": "can't we",
          "why": "Предложение уже отрицательное (can't buy), поэтому хвостик утвердительный: *can we?*"
         },
         {
          "t": "do we",
          "why": "В предложении *can't* — в хвостике повторяем can: *can we?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "No, we can't. That's sad!"
       }
      ],
      "why": "Хвостик повторяет is / can из предложения, а с обычным глаголом берёт do / does. Плюс → минус, минус → плюс."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди главный глагол",
   "hint": "Ищи в каждом предложении *is / are / isn't / aren't*, *can / can't* или обычный глагол. Хвостик после запятой не трогай.",
   "items": [
    {
     "task": "В каждом предложении нажми на глагол, по которому выбран хвостик. Слова в самих хвостиках не отмечай.",
     "text": "Lions live in Africa, don't they? This snake is very long, isn't it? A giraffe can run fast, can't it? Polar bears aren't brown, are they?",
     "ok": [
      1,
      8,
      15,
      22
     ],
     "notes": {
      "1": "*live* — обычный глагол, поэтому в хвостике *don't*.",
      "4": "*don't* — это уже хвостик. Его выбрали по глаголу *live*.",
      "11": "*isn't* — это уже хвостик. Его выбрали по глаголу *is*.",
      "16": "*run* стоит после can. Хвостик строим по *can*, а не по run.",
      "18": "*can't* — это уже хвостик. Его выбрали по глаголу *can*.",
      "22": "*aren't* — отрицание, поэтому хвостик утвердительный: *are they?*",
      "24": "*are* — это уже хвостик. Его выбрали по глаголу *aren't*."
     },
     "why": "live → don't they; is → isn't it; can → can't it; aren't → are they.",
     "retry": {
      "task": "В каждом предложении нажми на глагол, по которому выбран хвостик. Слова в самих хвостиках не отмечай.",
      "text": "Monkeys climb trees, don't they? A koala isn't a bear, is it? Bats can fly, can't they? This zebra is very young, isn't it?",
      "ok": [
       1,
       7,
       13,
       19
      ],
      "notes": {
       "1": "*climb* — обычный глагол, поэтому в хвостике *don't*.",
       "3": "*don't* — это уже хвостик. Его выбрали по глаголу *climb*.",
       "7": "*isn't* — отрицание, поэтому хвостик утвердительный: *is it?*",
       "10": "*is* — это уже хвостик. Его выбрали по глаголу *isn't*.",
       "14": "*fly* стоит после can. Хвостик строим по *can*, а не по fly.",
       "15": "*can't* — это уже хвостик. Его выбрали по глаголу *can*.",
       "22": "*isn't* — это уже хвостик. Его выбрали по глаголу *is*."
      },
      "why": "climb → don't they; isn't → is it; can → can't they; is → isn't it."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши хвостик",
   "say": "Напиши два слова: глагол и местоимение, например: aren't they.",
   "hint": "Возьми глагол из предложения (is, can) или do / does. Подлежащее замени местоимением. Плюс → минус, минус → плюс.",
   "items": [
    {
     "q": "Dogs can swim, ___?",
     "answers": [
      "can't they",
      "can they not"
     ],
     "why": "*can* → *can't*; собак много — *they*.",
     "wrong": [
      {
       "a": [
        "can they"
       ],
       "why": "Предложение утвердительное, значит хвостик отрицательный: *can't they?*"
      },
      {
       "a": [
        "don't they"
       ],
       "why": "В предложении есть *can* — его и повторяем: *can't they?*"
      },
      {
       "a": [
        "can't it"
       ],
       "why": "Dogs — их много, это *they*, а не it: *can't they?*"
      }
     ],
     "other": "Глагол в предложении — *can*. Возьми его с n't и добавь местоимение вместо *dogs*.",
     "retry": {
      "q": "Parrots can talk, ___?",
      "answers": [
       "can't they",
       "can they not"
      ],
      "why": "*can* → *can't*; попугаев много — *they*.",
      "wrong": [
       {
        "a": [
         "can they"
        ],
        "why": "Предложение утвердительное, значит хвостик отрицательный: *can't they?*"
       },
       {
        "a": [
         "don't they"
        ],
        "why": "В предложении есть *can* — его и повторяем: *can't they?*"
       },
       {
        "a": [
         "can't it"
        ],
        "why": "Parrots — их много, это *they*, а не it: *can't they?*"
       }
      ],
      "other": "Глагол в предложении — *can*. Возьми его с n't и добавь местоимение вместо *parrots*."
     }
    },
    {
     "q": "Anna doesn't like snakes, ___?",
     "answers": [
      "does she"
     ],
     "why": "*doesn't* — минус, значит хвостик плюс: *does*. Anna — *she*.",
     "wrong": [
      {
       "a": [
        "doesn't she"
       ],
       "why": "Предложение уже отрицательное (doesn't like), поэтому хвостик утвердительный: *does she?*"
      },
      {
       "a": [
        "do she"
       ],
       "why": "*do* — для I, you, we, they. Anna — *she*: *does she?*"
      },
      {
       "a": [
        "does it",
        "does anna"
       ],
       "why": "В хвостике вместо имени — местоимение. Anna — *she*: *does she?*"
      }
     ],
     "other": "В предложении *doesn't* — в хвостике будет *does* + местоимение вместо Anna.",
     "retry": {
      "q": "Your brother doesn't feed the fish, ___?",
      "answers": [
       "does he"
      ],
      "why": "*doesn't* — минус, значит хвостик плюс: *does*. Brother — *he*.",
      "wrong": [
       {
        "a": [
         "doesn't he"
        ],
        "why": "Предложение уже отрицательное (doesn't feed), поэтому хвостик утвердительный: *does he?*"
       },
       {
        "a": [
         "do he"
        ],
        "why": "*do* — для I, you, we, they. Brother — *he*: *does he?*"
       },
       {
        "a": [
         "does it",
         "does she"
        ],
        "why": "Your brother — это *he*: *does he?*"
       }
      ],
      "other": "В предложении *doesn't* — в хвостике будет *does* + местоимение вместо your brother."
     }
    },
    {
     "q": "There is a big lake at the zoo, ___?",
     "answers": [
      "isn't there",
      "is there not"
     ],
     "why": "*There is* → хвостик *isn't there?* — слово there повторяем.",
     "wrong": [
      {
       "a": [
        "is there"
       ],
       "why": "Предложение утвердительное, значит хвостик отрицательный: *isn't there?*"
      },
      {
       "a": [
        "isn't it"
       ],
       "why": "С *there is* в хвостике тоже *there*, а не it: *isn't there?*"
      }
     ],
     "other": "Предложение начинается с *There is* — в хвостике будет *isn't there*.",
     "retry": {
      "q": "There is a parrot in the cage, ___?",
      "answers": [
       "isn't there",
       "is there not"
      ],
      "why": "*There is* → хвостик *isn't there?* — слово there повторяем.",
      "wrong": [
       {
        "a": [
         "is there"
        ],
        "why": "Предложение утвердительное, значит хвостик отрицательный: *isn't there?*"
       },
       {
        "a": [
         "isn't it"
        ],
        "why": "С *there is* в хвостике тоже *there*, а не it: *isn't there?*"
       }
      ],
      "other": "Предложение начинается с *There is* — в хвостике будет *isn't there*."
     }
    },
    {
     "q": "This is your rabbit, ___?",
     "answers": [
      "isn't it",
      "is it not"
     ],
     "why": "*This is* → *isn't it?* Вместо this в хвостике — *it*.",
     "wrong": [
      {
       "a": [
        "is it"
       ],
       "why": "Предложение утвердительное, значит хвостик отрицательный: *isn't it?*"
      },
      {
       "a": [
        "isn't this"
       ],
       "why": "В хвостике *this* заменяем на *it*: *isn't it?*"
      }
     ],
     "other": "В предложении *is* — в хвостике *isn't* + местоимение *it*.",
     "retry": {
      "q": "This is a tiger, ___?",
      "answers": [
       "isn't it",
       "is it not"
      ],
      "why": "*This is* → *isn't it?* Вместо this в хвостике — *it*.",
      "wrong": [
       {
        "a": [
         "is it"
        ],
        "why": "Предложение утвердительное, значит хвостик отрицательный: *isn't it?*"
       },
       {
        "a": [
         "isn't this"
        ],
        "why": "В хвостике *this* заменяем на *it*: *isn't it?*"
       }
      ],
      "other": "В предложении *is* — в хвостике *isn't* + местоимение *it*."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Хвостик правильный?",
   "hint": "Проверь три вещи: тот ли глагол (is / can / do / does), то ли местоимение и плюс → минус, минус → плюс.",
   "items": [
    {
     "q": "Правильно ли поставлен хвостик?",
     "rows": [
      {
       "s": "A tortoise is slow, isn't it?",
       "ok": true,
       "why": "Здесь всё верно: *is* → *isn't*, черепаха одна — *it*.",
       "brief": "is → isn't, a tortoise → it."
      },
      {
       "s": "Owls sleep in the day, doesn't they?",
       "ok": false,
       "why": "Сов много — *they*, а с they нужно *don't*: Owls sleep in the day, *don't they?*",
       "brief": "с they — don't."
      },
      {
       "s": "There is no water here, is there?",
       "ok": true,
       "why": "Здесь всё верно: *no* уже делает предложение отрицательным, поэтому хвостик утвердительный: *is there?*",
       "brief": "no — это минус, значит хвостик плюс."
      },
      {
       "s": "Your cat can climb trees, can it?",
       "ok": false,
       "why": "Предложение утвердительное, значит хвостик отрицательный: Your cat can climb trees, *can't it?*",
       "brief": "плюс → минус: can't it."
      },
      {
       "s": "Bats don't like light, do they?",
       "ok": true,
       "why": "Здесь всё верно: *don't* — минус, хвостик плюс: *do they?*",
       "brief": "don't → do they."
      },
      {
       "s": "Elephants are big, don't they?",
       "ok": false,
       "why": "В предложении есть *are* — его и повторяем: Elephants are big, *aren't they?*",
       "brief": "are → aren't they."
      }
     ],
     "why": "Хвостик повторяет is / are / can или берёт do / does; местоимение — вместо подлежащего; плюс → минус, минус → плюс.",
     "retry": {
      "q": "Правильно ли поставлен хвостик?",
      "rows": [
       {
        "s": "A rabbit is small, isn't it?",
        "ok": true,
        "why": "Здесь всё верно: *is* → *isn't*, кролик один — *it*.",
        "brief": "is → isn't, a rabbit → it."
       },
       {
        "s": "Lions eat meat, doesn't they?",
        "ok": false,
        "why": "Львов много — *they*, а с they нужно *don't*: Lions eat meat, *don't they?*",
        "brief": "с they — don't."
       },
       {
        "s": "There isn't a bear in the forest, is there?",
        "ok": true,
        "why": "Здесь всё верно: *isn't* — минус, хвостик плюс: *is there?*",
        "brief": "isn't → is there."
       },
       {
        "s": "Monkeys can climb trees, can they?",
        "ok": false,
        "why": "Предложение утвердительное, значит хвостик отрицательный: Monkeys can climb trees, *can't they?*",
        "brief": "плюс → минус: can't they."
       },
       {
        "s": "Your hamster doesn't bite, does it?",
        "ok": true,
        "why": "Здесь всё верно: *doesn't* — минус, хвостик плюс: *does it?*",
        "brief": "doesn't → does it."
       },
       {
        "s": "Dolphins are clever, don't they?",
        "ok": false,
        "why": "В предложении есть *are* — его и повторяем: Dolphins are clever, *aren't they?*",
        "brief": "are → aren't they."
       }
      ],
      "why": "Хвостик повторяет is / are / can или берёт do / does; местоимение — вместо подлежащего; плюс → минус, минус → плюс."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение с хвостиком",
   "hint": "Сначала само предложение, потом хвостик: *глагол + местоимение*. Плюс → минус, минус → плюс.",
   "items": [
    {
     "ru": "Жирафы едят листья, правда?",
     "words": [
      "giraffes",
      "eat",
      "leaves",
      "don't",
      "they"
     ],
     "extra": [
      "doesn't"
     ],
     "answer": "Giraffes eat leaves, don't they?",
     "why": "Предложение утвердительное, жирафов много — хвостик *don't they?*",
     "wrong": [
      {
       "a": "giraffes eat leaves they don't",
       "why": "В хвостике глагол стоит *перед* местоимением: *don't they?*"
      },
      {
       "a": "don't giraffes eat leaves they",
       "why": "Сначала идёт само предложение (Giraffes eat leaves), а хвостик — в конце: *don't they?*"
      }
     ],
     "extraWhy": {
      "doesn't": "Жирафов много — *they*, поэтому *don't*. doesn't — для he, she, it."
     },
     "retry": {
      "ru": "Кошки любят молоко, правда?",
      "words": [
       "cats",
       "like",
       "milk",
       "don't",
       "they"
      ],
      "extra": [
       "doesn't"
      ],
      "answer": "Cats like milk, don't they?",
      "why": "Предложение утвердительное, кошек много — хвостик *don't they?*",
      "wrong": [
       {
        "a": "cats like milk they don't",
        "why": "В хвостике глагол стоит *перед* местоимением: *don't they?*"
       },
       {
        "a": "don't cats like milk they",
        "why": "Сначала идёт само предложение (Cats like milk), а хвостик — в конце: *don't they?*"
       }
      ],
      "extraWhy": {
       "doesn't": "Кошек много — *they*, поэтому *don't*. doesn't — для he, she, it."
      }
     }
    },
    {
     "ru": "Пингвин не умеет летать, да?",
     "words": [
      "a",
      "penguin",
      "can't",
      "fly",
      "can",
      "it"
     ],
     "extra": [
      "does"
     ],
     "answer": "A penguin can't fly, can it?",
     "why": "В предложении *can't* — минус, значит хвостик плюс: *can it?*",
     "wrong": [
      {
       "a": "a penguin can fly can't it",
       "why": "Получилось «Пингвин умеет летать, правда?» — а он не умеет. Нужно *can't fly*, и тогда хвостик *can it?*"
      },
      {
       "a": "a penguin can't fly it can",
       "why": "В хвостике глагол стоит *перед* местоимением: *can it?*"
      }
     ],
     "extraWhy": {
      "does": "В предложении *can't* — в хвостике повторяем can, а не does: *can it?*"
     },
     "retry": {
      "ru": "Змея не умеет ходить, да?",
      "words": [
       "a",
       "snake",
       "can't",
       "walk",
       "can",
       "it"
      ],
      "extra": [
       "does"
      ],
      "answer": "A snake can't walk, can it?",
      "why": "В предложении *can't* — минус, значит хвостик плюс: *can it?*",
      "wrong": [
       {
        "a": "a snake can walk can't it",
        "why": "Получилось «Змея умеет ходить, правда?» — а она не умеет. Нужно *can't walk*, и тогда хвостик *can it?*"
       },
       {
        "a": "a snake can't walk it can",
        "why": "В хвостике глагол стоит *перед* местоимением: *can it?*"
       }
      ],
      "extraWhy": {
       "does": "В предложении *can't* — в хвостике повторяем can, а не does: *can it?*"
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Добавь хвостик",
   "say": "Перепиши предложение целиком и добавь хвостик.",
   "hint": "*There is* → *isn't there?*; *There is no* → *is there?* С обычным глаголом — do / does.",
   "items": [
    {
     "src": "There is a lion at the zoo.",
     "answers": [
      "There is a lion at the zoo, isn't there?",
      "There's a lion at the zoo, isn't there?",
      "There is a lion at the zoo, is there not?"
     ],
     "why": "*There is* → хвостик *isn't there?*",
     "wrong": [
      {
       "a": [
        "There is a lion at the zoo, is there?",
        "There's a lion at the zoo, is there?"
       ],
       "why": "Предложение утвердительное, значит хвостик отрицательный: *isn't there?*"
      },
      {
       "a": [
        "There is a lion at the zoo, isn't it?",
        "There's a lion at the zoo, isn't it?"
       ],
       "why": "С *there is* в хвостике тоже *there*, а не it: *isn't there?*"
      }
     ],
     "other": "Перепиши предложение, поставь запятую и добавь хвостик с *there*.",
     "retry": {
      "src": "There is a monkey in the tree.",
      "answers": [
       "There is a monkey in the tree, isn't there?",
       "There's a monkey in the tree, isn't there?",
       "There is a monkey in the tree, is there not?"
      ],
      "why": "*There is* → хвостик *isn't there?*",
      "wrong": [
       {
        "a": [
         "There is a monkey in the tree, is there?",
         "There's a monkey in the tree, is there?"
        ],
        "why": "Предложение утвердительное, значит хвостик отрицательный: *isn't there?*"
       },
       {
        "a": [
         "There is a monkey in the tree, isn't it?",
         "There's a monkey in the tree, isn't it?"
        ],
        "why": "С *there is* в хвостике тоже *there*, а не it: *isn't there?*"
       }
      ],
      "other": "Перепиши предложение, поставь запятую и добавь хвостик с *there*."
     }
    },
    {
     "src": "There is no water in the bowl.",
     "answers": [
      "There is no water in the bowl, is there?",
      "There's no water in the bowl, is there?"
     ],
     "why": "*no* уже делает предложение отрицательным, поэтому хвостик утвердительный: *is there?*",
     "wrong": [
      {
       "a": [
        "There is no water in the bowl, isn't there?",
        "There's no water in the bowl, isn't there?"
       ],
       "why": "В предложении уже есть отрицание — слово *no*. Минус → плюс: *is there?*"
      },
      {
       "a": [
        "There is no water in the bowl, is it?",
        "There's no water in the bowl, is it?"
       ],
       "why": "С *there is* в хвостике тоже *there*, а не it: *is there?*"
      }
     ],
     "other": "Перепиши предложение и добавь хвостик с *there*. Помни: *no* — это уже минус.",
     "retry": {
      "src": "There is no snake in the garden.",
      "answers": [
       "There is no snake in the garden, is there?",
       "There's no snake in the garden, is there?"
      ],
      "why": "*no* уже делает предложение отрицательным, поэтому хвостик утвердительный: *is there?*",
      "wrong": [
       {
        "a": [
         "There is no snake in the garden, isn't there?",
         "There's no snake in the garden, isn't there?"
        ],
        "why": "В предложении уже есть отрицание — слово *no*. Минус → плюс: *is there?*"
       },
       {
        "a": [
         "There is no snake in the garden, is it?",
         "There's no snake in the garden, is it?"
        ],
        "why": "С *there is* в хвостике тоже *there*, а не it: *is there?*"
       }
      ],
      "other": "Перепиши предложение и добавь хвостик с *there*. Помни: *no* — это уже минус."
     }
    },
    {
     "src": "Your rabbit likes carrots.",
     "answers": [
      "Your rabbit likes carrots, doesn't it?",
      "Your rabbit likes carrots, does it not?"
     ],
     "why": "*likes* — обычный глагол с -s, кролик один — *it*: *doesn't it?*",
     "wrong": [
      {
       "a": [
        "Your rabbit likes carrots, don't it?"
       ],
       "why": "*don't* — для I, you, we, they. Кролик один — *it*: *doesn't it?*"
      },
      {
       "a": [
        "Your rabbit likes carrots, isn't it?"
       ],
       "why": "В предложении нет is. *likes* — обычный глагол, поэтому *doesn't it?*"
      },
      {
       "a": [
        "Your rabbit likes carrots, does it?"
       ],
       "why": "Предложение утвердительное, значит хвостик отрицательный: *doesn't it?*"
      }
     ],
     "other": "Перепиши предложение и добавь хвостик: does с n't + местоимение вместо *your rabbit*.",
     "retry": {
      "src": "Your parrot eats seeds.",
      "answers": [
       "Your parrot eats seeds, doesn't it?",
       "Your parrot eats seeds, does it not?"
      ],
      "why": "*eats* — обычный глагол с -s, попугай один — *it*: *doesn't it?*",
      "wrong": [
       {
        "a": [
         "Your parrot eats seeds, don't it?"
        ],
        "why": "*don't* — для I, you, we, they. Попугай один — *it*: *doesn't it?*"
       },
       {
        "a": [
         "Your parrot eats seeds, isn't it?"
        ],
        "why": "В предложении нет is. *eats* — обычный глагол, поэтому *doesn't it?*"
       },
       {
        "a": [
         "Your parrot eats seeds, does it?"
        ],
        "why": "Предложение утвердительное, значит хвостик отрицательный: *doesn't it?*"
       }
      ],
      "other": "Перепиши предложение и добавь хвостик: does с n't + местоимение вместо *your parrot*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "С обычным глаголом (lives, likes) — *doesn't it?* Если в предложении is или can — хвостик с ними.",
   "items": [
    {
     "q": "У трёх предложений хвостик *doesn't it?* Какое лишнее?",
     "cards": [
      {
       "t": "A zebra lives in Africa, …",
       "why": "*lives* — обычный глагол → *doesn't it?* Подходит."
      },
      {
       "t": "A dolphin swims very fast, …",
       "why": "*swims* — обычный глагол → *doesn't it?* Подходит."
      },
      {
       "t": "My cat likes fish, …",
       "why": "*likes* — обычный глагол → *doesn't it?* Подходит."
      },
      {
       "t": "A tortoise is very slow, …",
       "ok": true,
       "why": "Здесь глагол *is*, поэтому хвостик *isn't it?*, а не doesn't it."
      }
     ],
     "why": "Обычный глагол с -s → *doesn't it?*; *is* → *isn't it?*",
     "retry": {
      "q": "У трёх предложений хвостик *doesn't it?* Какое лишнее?",
      "cards": [
       {
        "t": "A parrot talks a lot, …",
        "why": "*talks* — обычный глагол → *doesn't it?* Подходит."
       },
       {
        "t": "A whale eats fish, …",
        "why": "*eats* — обычный глагол → *doesn't it?* Подходит."
       },
       {
        "t": "Your hamster sleeps all day, …",
        "why": "*sleeps* — обычный глагол → *doesn't it?* Подходит."
       },
       {
        "t": "A kangaroo can jump high, …",
        "ok": true,
        "why": "Здесь глагол *can*, поэтому хвостик *can't it?*, а не doesn't it."
       }
      ],
      "why": "Обычный глагол с -s → *doesn't it?*; *can* → *can't it?*"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку в хвостике",
   "hint": "Проверь: тот ли глагол (is / are / can / do / does) и соблюдено ли правило «плюс → минус, минус → плюс».",
   "items": [
    {
     "s": "Zebras eat grass, doesn't they?",
     "bad": 3,
     "fix": [
      "don't"
     ],
     "opts": [
      "don't",
      "do",
      "isn't"
     ],
     "why": "Зебр много — *they*, а с they нужно *don't*.",
     "wrong": [
      {
       "a": [
        "do"
       ],
       "why": "Предложение утвердительное, значит хвостик отрицательный: *don't they?*"
      },
      {
       "a": [
        "isn't"
       ],
       "why": "В предложении нет is. *eat* — обычный глагол: *don't they?*"
      }
     ],
     "pick": {
      "1": "*eat* — верно: zebras eat (они едят)."
     },
     "retry": {
      "s": "Owls fly at night, doesn't they?",
      "bad": 4,
      "fix": [
       "don't"
      ],
      "opts": [
       "don't",
       "do",
       "aren't"
      ],
      "why": "Сов много — *they*, а с they нужно *don't*.",
      "wrong": [
       {
        "a": [
         "do"
        ],
        "why": "Предложение утвердительное, значит хвостик отрицательный: *don't they?*"
       },
       {
        "a": [
         "aren't"
        ],
        "why": "В предложении нет are. *fly* — обычный глагол: *don't they?*"
       }
      ],
      "pick": {
       "1": "*fly* — верно: owls fly (они летают)."
      }
     }
    },
    {
     "s": "Your parrot can talk, can it?",
     "bad": 4,
     "fix": [
      "can't"
     ],
     "opts": [
      "can't",
      "doesn't",
      "isn't"
     ],
     "why": "Предложение утвердительное, значит хвостик отрицательный: *can't it?*",
     "wrong": [
      {
       "a": [
        "doesn't"
       ],
       "why": "В предложении есть *can* — его и повторяем: *can't it?*"
      },
      {
       "a": [
        "isn't"
       ],
       "why": "В предложении нет is, есть *can*: *can't it?*"
      }
     ],
     "pick": {
      "2": "Здесь *can* верно: попугай умеет говорить. Ошибка в хвостике."
     },
     "retry": {
      "s": "Monkeys can climb trees, can they?",
      "bad": 4,
      "fix": [
       "can't"
      ],
      "opts": [
       "can't",
       "don't",
       "aren't"
      ],
      "why": "Предложение утвердительное, значит хвостик отрицательный: *can't they?*",
      "wrong": [
       {
        "a": [
         "don't"
        ],
        "why": "В предложении есть *can* — его и повторяем: *can't they?*"
       },
       {
        "a": [
         "aren't"
        ],
        "why": "В предложении нет are, есть *can*: *can't they?*"
       }
      ],
      "pick": {
       "1": "Здесь *can* верно: обезьяны умеют лазить. Ошибка в хвостике."
      }
     }
    },
    {
     "s": "This giraffe isn't very tall, isn't it?",
     "bad": 5,
     "fix": [
      "is"
     ],
     "opts": [
      "is",
      "does",
      "are"
     ],
     "why": "*isn't* в предложении — минус, значит хвостик плюс: *is it?*",
     "wrong": [
      {
       "a": [
        "does"
       ],
       "why": "В предложении *isn't* — в хвостике повторяем is: *is it?*"
      },
      {
       "a": [
        "are"
       ],
       "why": "Жираф один — *it*, а с it нужно *is*: *is it?*"
      }
     ],
     "pick": {
      "2": "*isn't* в предложении — можно: жираф невысокий. Но тогда хвостик должен быть утвердительным."
     },
     "retry": {
      "s": "These lions aren't hungry, aren't they?",
      "bad": 4,
      "fix": [
       "are"
      ],
      "opts": [
       "are",
       "do",
       "is"
      ],
      "why": "*aren't* в предложении — минус, значит хвостик плюс: *are they?*",
      "wrong": [
       {
        "a": [
         "do"
        ],
        "why": "В предложении *aren't* — в хвостике повторяем are: *are they?*"
       },
       {
        "a": [
         "is"
        ],
        "why": "Львов много — *they*, а с they нужно *are*: *are they?*"
       }
      ],
      "pick": {
       "2": "*aren't* в предложении — можно: львы не голодные. Но тогда хвостик должен быть утвердительным."
      }
     }
    }
   ]
  }
 ]
};
