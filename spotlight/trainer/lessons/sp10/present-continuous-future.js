/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-present-continuous-future",
 "grade": 10,
 "group": "10+",
 "module": "Module 1 · Strong ties",
 "topic": "Present Continuous",
 "title": "Present Continuous о будущем: I'm meeting Tom tonight",
 "video": "10+/10+/Your schedule + Present Continuous for future meaning/Your schedule + Present Continuous for future meaning.mp4",
 "memo": {
  "rule": "Present Continuous бывает и о *будущем* — когда мы уже *договорились*: знаем, когда и где. По-русски тоже так говорят: «Завтра я встречаюсь с Томом».",
  "table": {
   "head": [
    "",
    "Пример",
    "Как понять"
   ],
   "rows": [
    [
     "*Сейчас*",
     "I {b:am meeting} Tom {g:now}.\nЯ сейчас встречаюсь с Томом.",
     "слова {g:now, Look!}\nили их нет"
    ],
    [
     "*Будущее*,\nуже договорились",
     "I {b:am meeting} Tom {p:at the café at 6 tomorrow}.\nЯ завтра в 6 встречаюсь с Томом в кафе.",
     "есть *когда*:\n{p:tomorrow, tonight, on Saturday, next week}"
    ]
   ]
  },
  "tables": [
   {
    "title": "Признаки договорённости",
    "head": [
     "Признак",
     "Пример"
    ],
    "rows": [
     [
      "Есть время",
      "We {b:are having} a party {p:on Saturday}.\nВ субботу у нас вечеринка."
     ],
     [
      "Есть место / с кем",
      "Dad {b:is taking} us {p:to the zoo} tomorrow.\nПапа завтра везёт нас в зоопарк."
     ],
     [
      "Уже всё готово:\nбилеты, запись",
      "I {b:am seeing} the dentist at ten. I've got an appointment.\nЯ в десять иду к зубному. Я записан."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I meet Tom at the cinema tonight.",
    "good": "I'm meeting Tom at the cinema tonight.",
    "why": "Договорились заранее — am/is/are + V-ing."
   },
   {
    "bad": "We having a barbecue on Sunday.",
    "good": "We are having a barbecue on Sunday.",
    "why": "Без are нельзя."
   }
  ],
  "remember": "Форма та же, что «сейчас»: {b:am / is / are} + V-ing. О будущем говорит слово времени: {p:tonight, tomorrow, on Friday, next week}.",
  "examples": [
   {
    "en": "I'm meeting my friends at the shopping centre on Saturday.",
    "ru": "В субботу я встречаюсь с друзьями в торговом центре."
   },
   {
    "en": "We're flying to Spain next Monday.",
    "ru": "В следующий понедельник мы летим в Испанию."
   },
   {
    "en": "My sister is having a party tonight.",
    "ru": "Сегодня вечером у моей сестры вечеринка."
   },
   {
    "en": "Dad is picking us up after school tomorrow.",
    "ru": "Завтра после школы папа нас забирает."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Почему я не могу?",
   "say": "Друзья приглашают, а у тебя уже есть планы.",
   "hint": "Договорился заранее, есть время — am/is/are + V-ing.",
   "items": [
    {
     "q": "I can't come to your party on Saturday. I ___ my grandparents.",
     "opts": [
      {
       "t": "am visiting",
       "ok": true,
       "why": "Договорились заранее, на субботу: *am visiting*."
      },
      {
       "t": "visit",
       "why": "Present Simple не подходит для личных договорённостей. Нужно *am visiting*."
      },
      {
       "t": "visiting",
       "why": "Без am нельзя: *am visiting*."
      }
     ],
     "retry": {
      "q": "Sorry, I can't play tennis tomorrow. I ___ the dentist at ten.",
      "opts": [
       {
        "t": "am seeing",
        "ok": true,
        "why": "Записан к врачу на завтра — договорённость: *am seeing*."
       },
       {
        "t": "see",
        "why": "Present Simple не подходит для личных договорённостей. Нужно *am seeing*."
       },
       {
        "t": "seeing",
        "why": "Без am нельзя: *am seeing*."
       }
      ]
     }
    },
    {
     "q": "We can't meet on Friday evening — my parents ___ us to a concert.",
     "opts": [
      {
       "t": "are taking",
       "ok": true,
       "why": "Планы на пятницу уже есть — *are taking*."
      },
      {
       "t": "take",
       "why": "Present Simple — о том, что бывает обычно. А это договорённость на пятницу: *are taking*."
      },
      {
       "t": "is taking",
       "why": "my parents — они (they): *are taking*."
      }
     ],
     "retry": {
      "q": "Sorry, I can't go to the park on Sunday — my cousins ___ to stay with us.",
      "opts": [
       {
        "t": "are coming",
        "ok": true,
        "why": "Приезд кузенов уже назначен — *are coming*."
       },
       {
        "t": "come",
        "why": "Present Simple — о том, что бывает обычно. А это договорённость на воскресенье: *are coming*."
       },
       {
        "t": "is coming",
        "why": "my cousins — они (they): *are coming*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди планы",
   "hint": "О будущем говорят слова tomorrow, on Wednesday, on Friday. Right now — это о настоящем моменте.",
   "items": [
    {
     "task": "Нажми на глаголы с -ing, которые говорят о будущем.",
     "text": "It's Monday evening and I'm writing my plans for the week. Tomorrow I'm meeting Jane at the library at four. On Wednesday we're having a party for Dad's birthday. On Friday Mum is taking us to the theatre. Right now my brother is watching TV.",
     "ok": [
      13,
      23,
      33
     ],
     "notes": {
      "5": "Пишу прямо сейчас (It's Monday evening) — не о будущем.",
      "43": "Right now — смотрит прямо сейчас, не о будущем."
     },
     "why": "О будущих договорённостях: *meeting* (tomorrow), *having* (on Wednesday), *taking* (on Friday). writing и watching — о том, что происходит сейчас.",
     "retry": {
      "task": "Нажми на глаголы с -ing, которые говорят о будущем.",
      "text": "I'm sitting on the train and texting you. Tonight I'm staying at a hotel in York. Tomorrow my uncle is showing me the city, and on Sunday we're going to a football match. The man next to me is sleeping!",
      "ok": [
       10,
       20,
       28
      ],
      "notes": {
       "1": "Сижу в поезде прямо сейчас — не о будущем.",
       "6": "Пишу прямо сейчас — не о будущем.",
       "39": "Спит прямо сейчас — не о будущем."
      },
      "why": "О будущих договорённостях: *staying* (tonight), *showing* (tomorrow), *going* (on Sunday). Остальные — о том, что происходит сейчас."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Планы на выходные",
   "say": "Впиши глагол в Present Continuous.",
   "hint": "Кто + am/is/are + V-ing. Проверь -e и удвоение.",
   "items": [
    {
     "q": "Sue ___ (have) a birthday party on Saturday afternoon.",
     "answers": [
      "is having"
     ],
     "why": "Договорённость на субботу: *is having* (e выпадает).",
     "wrong": [
      {
       "a": [
        "has"
       ],
       "why": "Это договорённость на субботу — *is having*."
      },
      {
       "a": [
        "is haveing"
       ],
       "why": "Немое -e выпадает: *having*."
      },
      {
       "a": [
        "having"
       ],
       "why": "Не хватает is: *is having*."
      }
     ],
     "other": "Договорённость — am / is / are + V-ing.",
     "retry": {
      "q": "Mark ___ (play) in a football match on Sunday morning.",
      "answers": [
       "is playing"
      ],
      "why": "Договорённость на воскресенье: *is playing*.",
      "wrong": [
       {
        "a": [
         "plays"
        ],
        "why": "Это договорённость на воскресенье — *is playing*."
       },
       {
        "a": [
         "playing"
        ],
        "why": "Не хватает is: *is playing*."
       },
       {
        "a": [
         "are playing"
        ],
        "why": "Mark — один (he): *is playing*."
       }
      ],
      "other": "Договорённость — am / is / are + V-ing."
     }
    },
    {
     "q": "My friends and I ___ (meet) at the café at five tomorrow.",
     "answers": [
      "are meeting"
     ],
     "why": "Договорились на завтра, есть время и место: *are meeting*.",
     "wrong": [
      {
       "a": [
        "meet"
       ],
       "why": "Договорённость — *are meeting*."
      },
      {
       "a": [
        "am meeting",
        "is meeting"
       ],
       "why": "My friends and I = we → *are meeting*."
      },
      {
       "a": [
        "meeting"
       ],
       "why": "Не хватает are: *are meeting*."
      }
     ],
     "other": "Договорённость — am / is / are + V-ing.",
     "retry": {
      "q": "Jack and his dad ___ (go) fishing next weekend.",
      "answers": [
       "are going"
      ],
      "why": "Договорённость на следующие выходные: *are going*.",
      "wrong": [
       {
        "a": [
         "go"
        ],
        "why": "Договорённость — *are going*."
       },
       {
        "a": [
         "is going"
        ],
        "why": "Jack and his dad = they → *are going*."
       },
       {
        "a": [
         "going"
        ],
        "why": "Не хватает are: *are going*."
       }
      ],
      "other": "Договорённость — am / is / are + V-ing."
     }
    },
    {
     "q": "I ___ (get) my hair cut at 11 on Saturday. I've got an appointment.",
     "answers": [
      "am getting"
     ],
     "why": "Есть запись — договорённость: *am getting* (t удваивается).",
     "wrong": [
      {
       "a": [
        "get"
       ],
       "why": "Есть запись — договорённость: *am getting*."
      },
      {
       "a": [
        "am geting"
       ],
       "why": "get: t удваивается — *getting*."
      },
      {
       "a": [
        "getting"
       ],
       "why": "Не хватает am: *am getting*."
      }
     ],
     "other": "Договорённость — am / is / are + V-ing.",
     "retry": {
      "q": "I ___ (swim) in a competition next Friday. My coach has already sent the forms.",
      "answers": [
       "am swimming"
      ],
      "why": "Всё оформлено заранее — договорённость: *am swimming* (m удваивается).",
      "wrong": [
       {
        "a": [
         "swim"
        ],
        "why": "Договорённость — *am swimming*."
       },
       {
        "a": [
         "am swiming"
        ],
        "why": "swim: m удваивается — *swimming*."
       },
       {
        "a": [
         "swimming"
        ],
        "why": "Не хватает am: *am swimming*."
       }
      ],
      "other": "Договорённость — am / is / are + V-ing."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Сейчас или в будущем?",
   "say": "Форма одинаковая. Разложи предложения по смыслу.",
   "hint": "Look!, now, at the moment — сейчас. tomorrow, tonight, on Saturday, next week — будущее.",
   "items": [
    {
     "cols": [
      "сейчас",
      "в будущем (договорились)"
     ],
     "cards": [
      {
       "t": "Look! Tom is talking to Sue.",
       "c": 0,
       "why": "Look! — видим прямо сейчас."
      },
      {
       "t": "Shh! I'm listening to the news.",
       "c": 0,
       "why": "Shh! — слушаю в эту минуту."
      },
      {
       "t": "We're doing a test at the moment.",
       "c": 0,
       "why": "at the moment — сейчас."
      },
      {
       "t": "I'm visiting my aunt tomorrow.",
       "c": 1,
       "why": "tomorrow — договорённость на завтра."
      },
      {
       "t": "They're getting married in June.",
       "c": 1,
       "why": "in June — свадьба назначена на июнь."
      },
      {
       "t": "Is Ann coming to the party tonight?",
       "c": 1,
       "why": "tonight — договорённость на вечер."
      }
     ],
     "why": "Форма am/is/are + V-ing одна; о будущем говорят слова времени: tomorrow, tonight, in June.",
     "retry": {
      "cols": [
       "сейчас",
       "в будущем (договорились)"
      ],
      "cards": [
       {
        "t": "Listen! The birds are singing.",
        "c": 0,
        "why": "Listen! — слышим прямо сейчас."
       },
       {
        "t": "Mum is making lunch now.",
        "c": 0,
        "why": "now — сейчас."
       },
       {
        "t": "Where's Dad? He's washing the car.",
        "c": 0,
        "why": "Где он сейчас — моет машину."
       },
       {
        "t": "We're flying to Rome next week.",
        "c": 1,
        "why": "next week — договорённость на следующую неделю."
       },
       {
        "t": "Kate is starting a new job on Monday.",
        "c": 1,
        "why": "on Monday — договорённость на понедельник."
       },
       {
        "t": "Are you doing anything this evening?",
        "c": 1,
        "why": "this evening — о планах на вечер."
       }
      ],
      "why": "Форма am/is/are + V-ing одна; о будущем говорят слова времени: next week, on Monday, this evening."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Найдём время?",
   "hint": "Планы, о которых уже договорились, — am/is/are + V-ing.",
   "items": [
    {
     "names": [
      "Ben",
      "Lucy"
     ],
     "scene": "Бен хочет позвать Люси в кино на выходных.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Lucy! What are you doing on Saturday?"
      },
      {
       "who": 1,
       "t": "In the morning I ___ in a volleyball match.",
       "opts": [
        {
         "t": "am playing",
         "ok": true,
         "why": "Матч назначен на субботу — договорённость: *am playing*."
        },
        {
         "t": "play",
         "why": "Это договорённость на субботу — *am playing*."
        },
        {
         "t": "am plaing",
         "why": "play + ing: y сохраняется — *playing*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And in the afternoon?"
      },
      {
       "who": 1,
       "t": "My aunt and I ___ shopping for a new dress.",
       "opts": [
        {
         "t": "are going",
         "ok": true,
         "why": "My aunt and I = we → *are going*."
        },
        {
         "t": "am going",
         "why": "My aunt and I — это we: *are going*."
        },
        {
         "t": "go",
         "why": "Это договорённость — *are going*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What about Sunday? There's a great film on at the cinema."
      },
      {
       "who": 1,
       "t": "Sunday is fine! My brother ___ me there at six.",
       "opts": [
        {
         "t": "is driving",
         "ok": true,
         "why": "Брат уже согласился отвезти — *is driving* (e выпадает)."
        },
        {
         "t": "drives",
         "why": "Это договорённость на воскресенье — *is driving*."
        },
        {
         "t": "is driveing",
         "why": "Немое -e выпадает: *driving*."
        }
       ]
      }
     ],
     "why": "Договорённости на субботу и воскресенье — am/is/are + V-ing.",
     "retry": {
      "names": [
       "Emma",
       "Max"
      ],
      "scene": "Эмма пытается договориться с Максом о встрече.",
      "lines": [
       {
        "who": 0,
        "t": "Max, are you free tomorrow afternoon?"
       },
       {
        "who": 1,
        "t": "Sorry, I ___ my grandma at the hospital.",
        "opts": [
         {
          "t": "am visiting",
          "ok": true,
          "why": "Договорённость на завтра — *am visiting*."
         },
         {
          "t": "visit",
          "why": "Это договорённость — *am visiting*."
         },
         {
          "t": "am visitting",
          "why": "VI-sit: t не удваиваем — *visiting*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh, OK. And tomorrow evening?"
       },
       {
        "who": 1,
        "t": "My parents ___ some friends over for dinner.",
        "opts": [
         {
          "t": "are having",
          "ok": true,
          "why": "Ужин с гостями уже назначен — *are having*."
         },
         {
          "t": "is having",
          "why": "My parents — они (they): *are having*."
         },
         {
          "t": "have",
          "why": "Это договорённость — *are having*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What about Thursday?"
       },
       {
        "who": 1,
        "t": "On Thursday I ___ my cousin at the station at four, but I'm free after five.",
        "opts": [
         {
          "t": "am meeting",
          "ok": true,
          "why": "Встреча с кузеном на четверг уже назначена — *am meeting*."
         },
         {
          "t": "meet",
          "why": "Это договорённость на четверг — *am meeting*."
         },
         {
          "t": "is meeting",
          "why": "С I — *am*: am meeting."
         }
        ]
       }
      ],
      "why": "Договорённости — am/is/are + V-ing."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Ответь на вопрос",
   "say": "Подбери ответ к каждому вопросу.",
   "hint": "Все ответы — о будущих договорённостях. Смотри на смысл.",
   "items": [
    {
     "pairs": [
      {
       "l": "Can you come to my party on Friday?",
       "r": "Sorry, I'm flying to Paris on Friday.",
       "why": "На пятницу уже есть билеты — договорённость."
      },
      {
       "l": "Are you free tomorrow afternoon?",
       "r": "No, I'm meeting my cousin at the station.",
       "why": "Встреча на завтра назначена."
      },
      {
       "l": "What are you doing tonight?",
       "r": "We're having pizza at Tom's.",
       "why": "Планы на вечер."
      },
      {
       "l": "Who's driving you to the airport?",
       "r": "Dad is taking us.",
       "why": "Кто отвезёт — уже договорились с папой."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Shall we play tennis on Sunday?",
        "r": "I can't. I'm visiting my grandma on Sunday.",
        "why": "На воскресенье уже есть планы."
       },
       {
        "l": "Is Lisa coming with us tonight?",
        "r": "No, she's babysitting her little brother.",
        "why": "У Лизы на вечер другие планы."
       },
       {
        "l": "What are you doing after school?",
        "r": "I'm going to the dentist.",
        "why": "Записан к врачу — договорённость."
       },
       {
        "l": "When are your cousins arriving?",
        "r": "They're arriving on Thursday morning.",
        "why": "Приезд назначен на четверг."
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
   "hint": "Кто + am/is/are + V-ing + с кем / где + когда.",
   "items": [
    {
     "ru": "Я встречаюсь с Джейн в кафе в пять.",
     "words": [
      "I",
      "am",
      "meeting",
      "Jane",
      "at",
      "the",
      "café",
      "at",
      "five"
     ],
     "answer": "I am meeting Jane at the café at five.",
     "why": "Договорённость: *am meeting*, есть место и время.",
     "extra": [
      "meet"
     ],
     "extraWhy": {
      "meet": "Нужна форма с -ing: *am meeting*."
     },
     "alt": [
      "At five I am meeting Jane at the café."
     ],
     "other": "Порядок: I + am meeting + Jane + at the café + at five.",
     "retry": {
      "ru": "В воскресенье у нас барбекю.",
      "words": [
       "we",
       "are",
       "having",
       "a",
       "barbecue",
       "on",
       "Sunday"
      ],
      "answer": "We are having a barbecue on Sunday.",
      "why": "Договорённость: *are having*, есть время.",
      "extra": [
       "have"
      ],
      "extraWhy": {
       "have": "Нужна форма с -ing: *are having*."
      },
      "alt": [
       "On Sunday we are having a barbecue."
      ],
      "other": "Порядок: We + are having + a barbecue + on Sunday."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Страничка ежедневника",
   "say": "Расскажи о планах по записи в ежедневнике. Сокращения (he's, they're) тоже засчитаем.",
   "hint": "Кто + am/is/are + V-ing + остальное + когда.",
   "items": [
    {
     "src": "Kate's diary — Saturday: play tennis with Max",
     "task": "Начни так: Kate …",
     "answers": [
      "Kate is playing tennis with Max on Saturday.",
      "Kate's playing tennis with Max on Saturday."
     ],
     "why": "Договорённость: *Kate is playing tennis with Max on Saturday*.",
     "wrong": [
      {
       "a": [
        "Kate plays tennis with Max on Saturday.",
        "Kate play tennis with Max on Saturday."
       ],
       "why": "Это договорённость — *is playing*."
      },
      {
       "a": [
        "Kate playing tennis with Max on Saturday."
       ],
       "why": "Не хватает is: *Kate is playing…*"
      }
     ],
     "other": "Kate + is playing + tennis with Max + on Saturday.",
     "retry": {
      "src": "Tom's diary — Friday: see the doctor at 9",
      "task": "Начни так: Tom …",
      "answers": [
       "Tom is seeing the doctor at 9 on Friday.",
       "Tom's seeing the doctor at 9 on Friday.",
       "Tom is seeing the doctor on Friday at 9.",
       "Tom's seeing the doctor on Friday at 9.",
       "Tom is seeing the doctor at nine on Friday.",
       "Tom's seeing the doctor at nine on Friday.",
       "Tom is seeing the doctor on Friday at nine.",
       "Tom's seeing the doctor on Friday at nine."
      ],
      "why": "Запись к врачу — договорённость: *Tom is seeing the doctor…*",
      "wrong": [
       {
        "a": [
         "Tom sees the doctor at 9 on Friday.",
         "Tom sees the doctor on Friday at 9."
        ],
        "why": "Это договорённость — *is seeing*."
       },
       {
        "a": [
         "Tom seeing the doctor at 9 on Friday.",
         "Tom seeing the doctor on Friday at 9."
        ],
        "why": "Не хватает is: *Tom is seeing…*"
       }
      ],
      "other": "Tom + is seeing + the doctor + at 9 + on Friday."
     }
    },
    {
     "src": "The Browns' diary — Sunday: fly to Madrid",
     "task": "Начни так: The Browns …",
     "answers": [
      "The Browns are flying to Madrid on Sunday."
     ],
     "why": "Договорённость: *The Browns are flying to Madrid on Sunday*.",
     "wrong": [
      {
       "a": [
        "The Browns fly to Madrid on Sunday."
       ],
       "why": "Это договорённость — *are flying*."
      },
      {
       "a": [
        "The Browns is flying to Madrid on Sunday."
       ],
       "why": "The Browns — много (they): *are flying*."
      }
     ],
     "other": "The Browns + are flying + to Madrid + on Sunday.",
     "retry": {
      "src": "Our diary — Wednesday: have a picnic in the park",
      "task": "Начни так: We …",
      "answers": [
       "We are having a picnic in the park on Wednesday.",
       "We're having a picnic in the park on Wednesday."
      ],
      "why": "Договорённость: *We are having a picnic in the park on Wednesday*.",
      "wrong": [
       {
        "a": [
         "We have a picnic in the park on Wednesday."
        ],
        "why": "Это договорённость — *are having*."
       },
       {
        "a": [
         "We are haveing a picnic in the park on Wednesday."
        ],
        "why": "Немое -e выпадает: *having*."
       }
      ],
      "other": "We + are having + a picnic + in the park + on Wednesday."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Исправление может состоять из двух слов.",
   "hint": "Договорились заранее — am/is/are + V-ing.",
   "items": [
    {
     "s": "I meet Tom at the cinema tonight. We've got the tickets.",
     "bad": 1,
     "fix": [
      "am meeting",
      "'m meeting"
     ],
     "why": "Договорённость, есть билеты: *am meeting*.",
     "wrong": [
      {
       "a": [
        "meeting",
        "is meeting",
        "are meeting"
       ],
       "why": "С I — *am meeting*."
      }
     ],
     "pick": {
      "6": "*tonight* стоит верно — это подсказка, что речь о будущем."
     },
     "retry": {
      "s": "My parents fly to Rome next Monday. They booked the tickets yesterday.",
      "bad": 2,
      "fix": [
       "are flying",
       "'re flying"
      ],
      "why": "Билеты куплены — договорённость: *are flying*.",
      "wrong": [
       {
        "a": [
         "flying",
         "is flying"
        ],
        "why": "My parents — они (they): *are flying*."
       }
      ],
      "pick": {
       "8": "*booked* — верно: билеты купили вчера, это прошлое."
      }
     }
    },
    {
     "s": "We having a barbecue on Sunday. Can you come?",
     "bad": 1,
     "fix": [
      "are having",
      "'re having"
     ],
     "why": "Не хватает are: *are having*.",
     "wrong": [
      {
       "a": [
        "have",
        "is having"
       ],
       "why": "We → *are having*."
      }
     ],
     "pick": {
      "8": "*come* — верно: Can you come?"
     },
     "retry": {
      "s": "Kate meeting her new boss on Monday.",
      "bad": 1,
      "fix": [
       "is meeting",
       "'s meeting"
      ],
      "why": "Не хватает is: *is meeting*.",
      "wrong": [
       {
        "a": [
         "meets",
         "are meeting"
        ],
        "why": "Kate = she, договорённость: *is meeting*."
       }
      ],
      "pick": {
       "6": "*on Monday* стоит верно — это подсказка, что речь о будущем."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Это о будущем?",
   "hint": "Форма одна. Ищи слово времени: tomorrow, tonight, next week — будущее; Look!, Shh!, now — сейчас.",
   "items": [
    {
     "q": "Говорит ли предложение о будущем?",
     "rows": [
      {
       "s": "I'm meeting Sue tomorrow.",
       "ok": true,
       "why": "tomorrow — договорённость на завтра.",
       "brief": "Да: tomorrow."
      },
      {
       "s": "Shh! I'm watching the news.",
       "ok": false,
       "why": "Shh! — смотрю прямо сейчас.",
       "brief": "Нет: прямо сейчас."
      },
      {
       "s": "We're having a party next Saturday.",
       "ok": true,
       "why": "next Saturday — вечеринка назначена.",
       "brief": "Да: next Saturday."
      },
      {
       "s": "Look! They're dancing!",
       "ok": false,
       "why": "Look! — танцуют прямо сейчас.",
       "brief": "Нет: прямо сейчас."
      },
      {
       "s": "Dad is picking me up after school today.",
       "ok": true,
       "why": "after school today — ещё не наступило, папа договорился.",
       "brief": "Да: после уроков."
      }
     ],
     "labels": [
      "Да, о будущем",
      "Нет, о сейчас"
     ],
     "why": "Форма am/is/are + V-ing одна; о будущем говорит слово времени.",
     "retry": {
      "q": "Говорит ли предложение о будущем?",
      "rows": [
       {
        "s": "My cousins are arriving on Friday.",
        "ok": true,
        "why": "on Friday — приезд назначен.",
        "brief": "Да: on Friday."
       },
       {
        "s": "Listen! Someone is playing the drums.",
        "ok": false,
        "why": "Listen! — играют прямо сейчас.",
        "brief": "Нет: прямо сейчас."
       },
       {
        "s": "I'm seeing the dentist next Tuesday.",
        "ok": true,
        "why": "next Tuesday — есть запись.",
        "brief": "Да: next Tuesday."
       },
       {
        "s": "Mum is talking on the phone at the moment.",
        "ok": false,
        "why": "at the moment — сейчас.",
        "brief": "Нет: сейчас."
       },
       {
        "s": "We're going to the theatre tonight.",
        "ok": true,
        "why": "tonight — договорённость на вечер.",
        "brief": "Да: tonight."
       }
      ],
      "labels": [
       "Да, о будущем",
       "Нет, о сейчас"
      ],
      "why": "Форма am/is/are + V-ing одна; о будущем говорит слово времени."
     }
    }
   ]
  }
 ]
};
