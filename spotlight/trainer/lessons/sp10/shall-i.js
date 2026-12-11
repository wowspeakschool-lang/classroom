/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-shall-i",
 "grade": 10,
 "group": "10+",
 "module": "Module 4 · Earth Alert!",
 "topic": "should/shouldn't",
 "title": "Shall I…? Помощь и совет",
 "video": "10+/10+/Should ought to had better/Should ought to had better 20.11.mp4",
 "memo": {
  "rule": "{p:Shall I} + V? — так *предлагают помощь* («Давай я…?») и *просят совета* («Мне…? Что мне…?»).",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "Предлагаю\nпомощь",
     "{p:Shall I} + V?",
     "{p:Shall I} *give* you a lift?\nТебя подвезти?"
    ],
    [
     "Прошу\nсовета",
     "{p:Shall I} + V?",
     "{p:Shall I} *call* the vet?\nМне позвонить ветеринару?"
    ],
    [
     "Прошу\nсовета",
     "What / Where / Which…\n+ {p:shall I} + V?",
     "What {p:shall I} *do*?\nЧто мне делать?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Как ответить",
    "head": [
     "",
     "Да",
     "Нет"
    ],
    "rows": [
     [
      "На помощь",
      "{g:Yes, please.}\nДа, пожалуйста.",
      "{r:No, thanks.} I can manage.\nНет, спасибо, я справлюсь."
     ],
     [
      "На просьбу\nо совете",
      "{g:Yes, you should.}\nДа, стоит.",
      "{r:No, you shouldn't.}\nНет, не стоит."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Will I carry your bag?",
    "good": "Shall I carry your bag?",
    "why": "Предлагаешь помощь — *Shall I…?*"
   },
   {
    "bad": "Shall I to open the window?",
    "good": "Shall I open the window?",
    "why": "После shall — без *to*."
   },
   {
    "bad": "What I shall do?",
    "good": "What shall I do?",
    "why": "В вопросе shall стоит *перед* I."
   }
  ],
  "remember": "{p:Shall} + *I* + глагол как в словаре: Shall I *help*? What shall I *do*? Без to, shall — перед I.",
  "note": "Помощь — делаю что-то *для тебя*: Shall I carry your bag? Совет — спрашиваю, как лучше поступить *мне*: Shall I buy a new phone?",
  "examples": [
   {
    "en": "Shall I give you a lift to the station?",
    "ru": "Тебя подвезти до станции?"
   },
   {
    "en": "It's hot in here. Shall I open the window?",
    "ru": "Здесь жарко. Открыть окно?"
   },
   {
    "en": "I've found a hurt bird. What shall I do?",
    "ru": "Я нашёл раненую птицу. Что мне делать?"
   },
   {
    "en": "Shall I take my old phone to the recycling centre?",
    "ru": "Мне отнести мой старый телефон в пункт переработки?"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Предложи помощь",
   "say": "Соедини фразу и подходящее предложение помощи.",
   "hint": "Предлагаем помощь — *Shall I* + глагол? Подумай, чем можно помочь в каждой ситуации.",
   "items": [
    {
     "pairs": [
      {
       "l": "This bag is so heavy!",
       "r": "Shall I carry it for you?",
       "why": "Сумка тяжёлая — предлагаем понести: *Shall I carry…?*"
      },
      {
       "l": "It's really hot in here.",
       "r": "Shall I open the window?",
       "why": "Жарко — предлагаем открыть окно: *Shall I open…?*"
      },
      {
       "l": "I missed the last bus home.",
       "r": "Shall I give you a lift?",
       "why": "Автобус ушёл — предлагаем подвезти: *Shall I give you a lift?*"
      },
      {
       "l": "I don't understand this maths problem.",
       "r": "Shall I explain it to you?",
       "why": "Непонятна задача — предлагаем объяснить: *Shall I explain…?*"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I'm so thirsty!",
        "r": "Shall I get you some water?",
        "why": "Хочется пить — предлагаем воды: *Shall I get…?*"
       },
       {
        "l": "It's very dark in this room.",
        "r": "Shall I turn on the light?",
        "why": "Темно — предлагаем включить свет: *Shall I turn on…?*"
       },
       {
        "l": "My bike has got a flat tyre.",
        "r": "Shall I help you fix it?",
        "why": "Спущена шина — предлагаем помочь починить: *Shall I help…?*"
       },
       {
        "l": "I've got so many bottles to recycle.",
        "r": "Shall I take some to the recycling bin?",
        "why": "Много бутылок — предлагаем отнести часть: *Shall I take…?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Помощь или совет?",
   "say": "Разложи вопросы по столбикам.",
   "hint": "Помощь — делаю что-то *для собеседника*. Совет — спрашиваю, как лучше поступить *мне самому*.",
   "items": [
    {
     "cols": [
      "Предлагаю помощь",
      "Прошу совета"
     ],
     "cards": [
      {
       "t": "Shall I carry your bag?",
       "c": 0,
       "why": "Понести *твою* сумку — помощь собеседнику."
      },
      {
       "t": "Shall I make you a cup of tea?",
       "c": 0,
       "why": "Сделать *тебе* чай — помощь собеседнику."
      },
      {
       "t": "Shall I help you with the washing-up?",
       "c": 0,
       "why": "Помочь *тебе* с посудой — помощь."
      },
      {
       "t": "I've lost my ticket. What shall I do?",
       "c": 1,
       "why": "Спрашиваю, что делать *мне*, — прошу совета."
      },
      {
       "t": "Which jacket shall I wear to the party?",
       "c": 1,
       "why": "Спрашиваю, что надеть *мне*, — прошу совета."
      },
      {
       "t": "I feel ill. Shall I go to the doctor?",
       "c": 1,
       "why": "Спрашиваю, стоит ли *мне* идти к врачу, — прошу совета."
      }
     ],
     "why": "Shall I…? — и помощь, и совет. Помощь — для собеседника, совет — как лучше мне.",
     "retry": {
      "cols": [
       "Предлагаю помощь",
       "Прошу совета"
      ],
      "cards": [
       {
        "t": "Shall I get you a sandwich?",
        "c": 0,
        "why": "Принести *тебе* бутерброд — помощь."
       },
       {
        "t": "Shall I give you a lift home?",
        "c": 0,
        "why": "Подвезти *тебя* — помощь."
       },
       {
        "t": "Shall I take your coat?",
        "c": 0,
        "why": "Взять *твоё* пальто — помощь."
       },
       {
        "t": "Where shall I put my old batteries?",
        "c": 1,
        "why": "Спрашиваю, куда *мне* деть батарейки, — прошу совета."
       },
       {
        "t": "My phone is broken. Shall I buy a new one?",
        "c": 1,
        "why": "Спрашиваю, стоит ли *мне* покупать, — прошу совета."
       },
       {
        "t": "What shall I say to my teacher?",
        "c": 1,
        "why": "Спрашиваю, что сказать *мне*, — прошу совета."
       }
      ],
      "why": "Shall I…? — и помощь, и совет. Помощь — для собеседника, совет — как лучше мне."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужный вариант",
   "hint": "Предлагаем или просим совета — *Shall I* + V? (без to). На помощь отвечают *Yes, please / No, thanks*, на просьбу о совете — *Yes, you should / No, you shouldn't*.",
   "items": [
    {
     "q": "You look cold. ___ close the window?",
     "opts": [
      {
       "t": "Shall I",
       "ok": true,
       "why": "Предлагаем помощь — *Shall I…?*"
      },
      {
       "t": "Will I",
       "why": "*Will I…?* так помощь не предлагают. Нужно *Shall I…?*"
      },
      {
       "t": "Do I",
       "why": "*Do I…?* — вопрос о том, что я делаю обычно. Предлагаем — *Shall I…?*"
      }
     ],
     "retry": {
      "q": "Your suitcase looks heavy. ___ help you with it?",
      "opts": [
       {
        "t": "Shall I",
        "ok": true,
        "why": "Предлагаем помощь — *Shall I…?*"
       },
       {
        "t": "Will I",
        "why": "*Will I…?* так помощь не предлагают. Нужно *Shall I…?*"
       },
       {
        "t": "Do I",
        "why": "*Do I…?* — вопрос о том, что я делаю обычно. Предлагаем — *Shall I…?*"
       }
      ]
     }
    },
    {
     "q": "I've found a lost dog in the street. What ___?",
     "opts": [
      {
       "t": "shall I do",
       "ok": true,
       "why": "Просим совета: What *shall I* do? — shall перед I."
      },
      {
       "t": "I shall do",
       "why": "В вопросе shall стоит *перед* I: What shall I do?"
      },
      {
       "t": "shall I to do",
       "why": "После shall — без to: shall I *do*."
      }
     ],
     "retry": {
      "q": "I've got some old batteries. Where ___ them?",
      "opts": [
       {
        "t": "shall I put",
        "ok": true,
        "why": "Просим совета: Where *shall I* put them? — shall перед I."
       },
       {
        "t": "I shall put",
        "why": "В вопросе shall стоит *перед* I: Where shall I put them?"
       },
       {
        "t": "shall I to put",
        "why": "После shall — без to: shall I *put*."
       }
      ]
     }
    },
    {
     "q": "— Shall I carry your shopping? — ___ That's very kind of you.",
     "opts": [
      {
       "t": "Yes, please.",
       "ok": true,
       "why": "Это предложение помощи. Соглашаемся: *Yes, please.*"
      },
      {
       "t": "Yes, you should.",
       "why": "*Yes, you should* — ответ на просьбу о совете. А тут предлагают помощь: *Yes, please.*"
      },
      {
       "t": "No, you shouldn't.",
       "why": "Это ответ на просьбу о совете, да ещё и отказ. А человек благодарит: *Yes, please.*"
      }
     ],
     "retry": {
      "q": "— I've got a terrible toothache. Shall I go to the dentist? — ___",
      "opts": [
       {
        "t": "Yes, you should.",
        "ok": true,
        "why": "Человек просит совета. Советуем: *Yes, you should.*"
       },
       {
        "t": "Yes, please.",
        "why": "*Yes, please* — ответ на предложение помощи. А тут просят совета: *Yes, you should.*"
       },
       {
        "t": "No, thanks. I can manage.",
        "why": "Так отказываются от помощи. А тут просят совета: *Yes, you should.*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "После бури",
   "hint": "*Shall I* + V? — предлагаем помощь или просим совета. В вопросе с what / where — shall перед I.",
   "items": [
    {
     "names": [
      "Sophie",
      "Mr Hill"
     ],
     "scene": "Ночью была сильная буря. Софи заходит к пожилому соседу, мистеру Хиллу.",
     "lines": [
      {
       "who": 0,
       "t": "Mr Hill, the storm broke your fence! ___ help you clear up the garden?",
       "opts": [
        {
         "t": "Shall I",
         "ok": true,
         "why": "Софи предлагает помощь — *Shall I…?*"
        },
        {
         "t": "Will I",
         "why": "*Will I…?* так помощь не предлагают. Нужно *Shall I…?*"
        },
        {
         "t": "Do I",
         "why": "*Do I…?* — вопрос о привычке. Предлагаем — *Shall I…?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh, yes, please. That's very kind of you."
      },
      {
       "who": 0,
       "t": "There are lots of broken branches. Where ___ them?",
       "opts": [
        {
         "t": "shall I put",
         "ok": true,
         "why": "Софи спрашивает совета: Where *shall I* put them?"
        },
        {
         "t": "I shall put",
         "why": "В вопросе shall стоит *перед* I: Where shall I put them?"
        },
        {
         "t": "shall I to put",
         "why": "После shall — без to: shall I *put*."
        }
       ]
      },
      {
       "who": 1,
       "t": "By the gate, please. Oh no, the lights don't work! What ___ do?",
       "opts": [
        {
         "t": "shall I",
         "ok": true,
         "why": "Мистер Хилл просит совета: What *shall I* do?"
        },
        {
         "t": "I shall",
         "why": "В вопросе shall стоит *перед* I: What shall I do?"
        },
        {
         "t": "will I",
         "why": "Совета так не просят. Нужно *shall I*: What shall I do?"
        }
       ]
      },
      {
       "who": 0,
       "t": "Shall I call my dad? He's an electrician."
      },
      {
       "who": 1,
       "t": "___ Thank you, Sophie!",
       "opts": [
        {
         "t": "Yes, please.",
         "ok": true,
         "why": "Софи предлагает помощь — соглашаемся: *Yes, please.*"
        },
        {
         "t": "Yes, you should.",
         "why": "Так отвечают на просьбу о совете. А Софи предлагает помощь: *Yes, please.*"
        },
        {
         "t": "No, you shouldn't.",
         "why": "Это отказ, да ещё ответ на просьбу о совете. А мистер Хилл благодарит: *Yes, please.*"
        }
       ]
      }
     ],
     "why": "Shall I + V? — помощь или совет. На помощь отвечают Yes, please.",
     "retry": {
      "names": [
       "Leo",
       "Aunt Jane"
      ],
      "scene": "Тётя Джейн сажает деревья у дома, Лео пришёл в гости.",
      "lines": [
       {
        "who": 0,
        "t": "Aunt Jane, these trees look heavy. ___ carry them for you?",
        "opts": [
         {
          "t": "Shall I",
          "ok": true,
          "why": "Лео предлагает помощь — *Shall I…?*"
         },
         {
          "t": "Will I",
          "why": "*Will I…?* так помощь не предлагают. Нужно *Shall I…?*"
         },
         {
          "t": "Do I",
          "why": "*Do I…?* — вопрос о привычке. Предлагаем — *Shall I…?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "Thanks, Leo. You're very helpful."
       },
       {
        "who": 0,
        "t": "Where ___ this little apple tree?",
        "opts": [
         {
          "t": "shall I plant",
          "ok": true,
          "why": "Лео спрашивает совета: Where *shall I* plant…?"
         },
         {
          "t": "I shall plant",
          "why": "В вопросе shall стоит *перед* I: Where shall I plant…?"
         },
         {
          "t": "shall I to plant",
          "why": "После shall — без to: shall I *plant*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Near the fence. Hmm, the ground is very dry. What ___ do?",
        "opts": [
         {
          "t": "shall I",
          "ok": true,
          "why": "Тётя просит совета: What *shall I* do?"
         },
         {
          "t": "I shall",
          "why": "В вопросе shall стоит *перед* I: What shall I do?"
         },
         {
          "t": "will I",
          "why": "Совета так не просят. Нужно *shall I*: What shall I do?"
         }
        ]
       },
       {
        "who": 0,
        "t": "Shall I get the watering can?"
       },
       {
        "who": 1,
        "t": "___ Good idea!",
        "opts": [
         {
          "t": "Yes, please.",
          "ok": true,
          "why": "Лео предлагает помощь — соглашаемся: *Yes, please.*"
         },
         {
          "t": "Yes, you should.",
          "why": "Так отвечают на просьбу о совете. А Лео предлагает помощь: *Yes, please.*"
         },
         {
          "t": "No, you shouldn't.",
          "why": "Это отказ, да ещё ответ на просьбу о совете. А тётя рада: *Yes, please.*"
         }
        ]
       }
      ],
      "why": "Shall I + V? — помощь или совет. На помощь отвечают Yes, please."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "(What / Where…) + *shall* + *I* + глагол без to + остальное?",
   "items": [
    {
     "ru": "Тебя подвезти до станции?",
     "words": [
      "shall",
      "I",
      "give",
      "you",
      "a",
      "lift",
      "to",
      "the",
      "station"
     ],
     "extra": [
      "will"
     ],
     "answer": "Shall I give you a lift to the station?",
     "why": "Предлагаем помощь: *Shall I* give you a lift…?",
     "extraWhy": {
      "will": "Помощь предлагают с *shall*, а не will: Shall I…?"
     },
     "other": "Shall + I + give you a lift + куда?",
     "retry": {
      "ru": "Тебе помочь с проектом?",
      "words": [
       "shall",
       "I",
       "help",
       "you",
       "with",
       "your",
       "project"
      ],
      "extra": [
       "will"
      ],
      "answer": "Shall I help you with your project?",
      "why": "Предлагаем помощь: *Shall I* help you…?",
      "extraWhy": {
       "will": "Помощь предлагают с *shall*, а не will: Shall I…?"
      },
      "other": "Shall + I + help you + с чем?"
     }
    },
    {
     "ru": "Что мне надеть на вечеринку?",
     "words": [
      "what",
      "shall",
      "I",
      "wear",
      "to",
      "the",
      "party"
     ],
     "extra": [
      "do"
     ],
     "answer": "What shall I wear to the party?",
     "why": "Просим совета: What *shall I* wear…?",
     "extraWhy": {
      "do": "do здесь не нужен: What shall I wear…?"
     },
     "other": "What + shall + I + wear + куда?",
     "retry": {
      "ru": "Что мне подарить брату?",
      "words": [
       "what",
       "shall",
       "I",
       "give",
       "my",
       "brother"
      ],
      "extra": [
       "do"
      ],
      "answer": "What shall I give my brother?",
      "why": "Просим совета: What *shall I* give…?",
      "extraWhy": {
       "do": "do здесь не нужен: What shall I give…?"
      },
      "other": "What + shall + I + give + кому?"
     }
    },
    {
     "ru": "Мне выбросить эти старые журналы?",
     "words": [
      "shall",
      "I",
      "throw",
      "away",
      "these",
      "old",
      "magazines"
     ],
     "extra": [
      "to"
     ],
     "answer": "Shall I throw away these old magazines?",
     "alt": [
      "Shall I throw these old magazines away?"
     ],
     "why": "Просим совета: *Shall I* throw away…?",
     "extraWhy": {
      "to": "После shall — без to."
     },
     "other": "Shall + I + throw away + что?",
     "retry": {
      "ru": "Мне выключить компьютер?",
      "words": [
       "shall",
       "I",
       "switch",
       "off",
       "the",
       "computer"
      ],
      "extra": [
       "to"
      ],
      "answer": "Shall I switch off the computer?",
      "alt": [
       "Shall I switch the computer off?"
      ],
      "why": "*Shall I* switch off…?",
      "extraWhy": {
       "to": "После shall — без to."
      },
      "other": "Shall + I + switch off + что?"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Реши, правильно ли составлен каждый вопрос.",
   "hint": "Shall + I + глагол без to. С what / where shall стоит перед I. Помощь не предлагают с will.",
   "items": [
    {
     "q": "Правильно ли составлен вопрос?",
     "rows": [
      {
       "s": "Shall I open the window?",
       "ok": true,
       "why": "Shall I + глагол — верно.",
       "brief": "Верно."
      },
      {
       "s": "Shall I to call a taxi?",
       "ok": false,
       "why": "После shall — без to: Shall I *call* a taxi?",
       "brief": "Без to."
      },
      {
       "s": "What I shall cook for dinner?",
       "ok": false,
       "why": "В вопросе shall стоит перед I: What *shall I* cook…?",
       "brief": "shall перед I."
      },
      {
       "s": "Where shall I put these boxes?",
       "ok": true,
       "why": "Where + shall + I + глагол — верно.",
       "brief": "Верно."
      },
      {
       "s": "Will I carry your bag for you?",
       "ok": false,
       "why": "Помощь предлагают так: *Shall I* carry your bag?",
       "brief": "Нужно Shall I."
      }
     ],
     "why": "Shall I + V? и What / Where shall I + V? — без to.",
     "retry": {
      "q": "Правильно ли составлен вопрос?",
      "rows": [
       {
        "s": "Shall I make you some tea?",
        "ok": true,
        "why": "Shall I + глагол — верно.",
        "brief": "Верно."
       },
       {
        "s": "Where I shall leave my bike?",
        "ok": false,
        "why": "В вопросе shall стоит перед I: Where *shall I* leave…?",
        "brief": "shall перед I."
       },
       {
        "s": "Shall I to help you?",
        "ok": false,
        "why": "После shall — без to: Shall I *help* you?",
        "brief": "Без to."
       },
       {
        "s": "What shall I do with this old sofa?",
        "ok": true,
        "why": "What + shall + I + глагол — верно.",
        "brief": "Верно."
       },
       {
        "s": "Shall I helps you with the bags?",
        "ok": false,
        "why": "После shall — глагол как в словаре: Shall I *help*…?",
        "brief": "help, без -s."
       }
      ],
      "why": "Shall I + V? и What / Where shall I + V? — без to."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Спроси с Shall I",
   "say": "Прочитай ситуацию и задай вопрос, как сказано в задании.",
   "hint": "Помощь: *Shall I* + V…? Совет: *Shall I* + V…? или *What / Where shall I* + V?",
   "items": [
    {
     "src": "Your friend's bag is very heavy. Offer to carry it.",
     "task": "Начни так: Shall I …",
     "answers": [
      "Shall I carry your bag?",
      "Shall I carry your bag for you?",
      "Shall I carry it?",
      "Shall I carry it for you?"
     ],
     "why": "Предлагаем помощь: *Shall I carry* your bag?",
     "wrong": [
      {
       "a": [
        "Shall I to carry your bag?",
        "Shall I to carry it?",
        "Shall I to carry your bag for you?",
        "Shall I to carry it for you?"
       ],
       "why": "После shall — без to: Shall I *carry*…?"
      },
      {
       "a": [
        "Shall I carries your bag?",
        "Shall I carries it?",
        "Shall I carries your bag for you?",
        "Shall I carries it for you?"
       ],
       "why": "После shall — глагол как в словаре: *carry*."
      }
     ],
     "other": "Нужно: Shall I carry your bag?",
     "retry": {
      "src": "Your grandad can't find his glasses. Offer to look for them.",
      "task": "Начни так: Shall I …",
      "answers": [
       "Shall I look for your glasses?",
       "Shall I look for them?",
       "Shall I look for your glasses for you?",
       "Shall I look for them for you?"
      ],
      "why": "Предлагаем помощь: *Shall I look for* your glasses?",
      "wrong": [
       {
        "a": [
         "Shall I to look for your glasses?",
         "Shall I to look for them?"
        ],
        "why": "После shall — без to: Shall I *look for*…?"
       },
       {
        "a": [
         "Shall I looks for your glasses?",
         "Shall I looks for them?"
        ],
        "why": "После shall — глагол как в словаре: *look*."
       }
      ],
      "other": "Нужно: Shall I look for your glasses?"
     }
    },
    {
     "src": "You don't know what to buy for Mum's birthday. Ask a friend for advice.",
     "task": "Начни так: What …",
     "answers": [
      "What shall I buy for Mum's birthday?",
      "What shall I buy Mum for her birthday?",
      "What shall I buy for Mum for her birthday?",
      "What shall I buy Mum?",
      "What shall I buy for Mum?",
      "What shall I buy for my mum's birthday?",
      "What shall I buy my mum for her birthday?",
      "What shall I buy my mum?",
      "What shall I buy for my mum?"
     ],
     "why": "Просим совета: What *shall I* buy…?",
     "wrong": [
      {
       "a": [
        "What I shall buy for Mum's birthday?",
        "What I shall buy Mum for her birthday?",
        "What I shall buy Mum?",
        "What I shall buy for Mum?"
       ],
       "why": "В вопросе shall стоит *перед* I: What shall I buy…?"
      },
      {
       "a": [
        "What shall I to buy for Mum's birthday?",
        "What shall I to buy Mum for her birthday?",
        "What shall I to buy Mum?"
       ],
       "why": "После shall — без to: shall I *buy*."
      }
     ],
     "other": "Нужно: What shall I buy for Mum's birthday?",
     "retry": {
      "src": "You've got a free afternoon but you don't know where to go. Ask a friend for advice.",
      "task": "Начни так: Where …",
      "answers": [
       "Where shall I go?",
       "Where shall I go this afternoon?"
      ],
      "why": "Просим совета: Where *shall I* go?",
      "wrong": [
       {
        "a": [
         "Where I shall go?",
         "Where I shall go this afternoon?"
        ],
        "why": "В вопросе shall стоит *перед* I: Where shall I go?"
       },
       {
        "a": [
         "Where shall I to go?",
         "Where shall I to go this afternoon?"
        ],
        "why": "После shall — без to: shall I *go*."
       }
      ],
      "other": "Нужно: Where shall I go?"
     }
    },
    {
     "src": "You aren't sure if you should tell the teacher about the broken window. Ask for advice.",
     "task": "Начни так: Shall I …",
     "answers": [
      "Shall I tell the teacher about the broken window?",
      "Shall I tell the teacher?",
      "Shall I tell the teacher about the window?"
     ],
     "why": "Просим совета: *Shall I tell* the teacher…?",
     "wrong": [
      {
       "a": [
        "Shall I to tell the teacher about the broken window?",
        "Shall I to tell the teacher?"
       ],
       "why": "После shall — без to: Shall I *tell*…?"
      },
      {
       "a": [
        "Shall I tells the teacher about the broken window?",
        "Shall I tells the teacher?"
       ],
       "why": "После shall — глагол как в словаре: *tell*."
      }
     ],
     "other": "Нужно: Shall I tell the teacher about the broken window?",
     "retry": {
      "src": "You aren't sure if you should take your old phone to the recycling centre. Ask for advice.",
      "task": "Начни так: Shall I …",
      "answers": [
       "Shall I take my old phone to the recycling centre?",
       "Shall I take it to the recycling centre?",
       "Shall I take my phone to the recycling centre?"
      ],
      "why": "Просим совета: *Shall I take* my old phone…?",
      "wrong": [
       {
        "a": [
         "Shall I to take my old phone to the recycling centre?",
         "Shall I to take it to the recycling centre?"
        ],
        "why": "После shall — без to: Shall I *take*…?"
       },
       {
        "a": [
         "Shall I takes my old phone to the recycling centre?",
         "Shall I takes it to the recycling centre?"
        ],
        "why": "После shall — глагол как в словаре: *take*."
       }
      ],
      "other": "Нужно: Shall I take my old phone to the recycling centre?"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где предлагают помощь?",
   "hint": "Помощь — когда делаешь что-то *для другого человека*. Совет — когда спрашиваешь, как поступить *тебе*.",
   "items": [
    {
     "task": "Нажми на shall в тех вопросах, где предлагают помощь.",
     "text": "It's moving day at Grandma's house. I ask her: Shall I carry the boxes? Shall I clean the kitchen? Later I phone Mum: Grandma has got so many old books. What shall I do with them?",
     "ok": [
      9,
      14
     ],
     "notes": {
      "9": "Shall I carry — предлагаю бабушке помощь.",
      "14": "Shall I clean — предлагаю бабушке помощь.",
      "31": "What shall I do? — здесь я прошу у мамы совета, а не предлагаю помощь."
     },
     "why": "Shall I carry…? Shall I clean…? — помощь бабушке. What shall I do…? — просьба о совете.",
     "retry": {
      "task": "Нажми на shall в тех вопросах, где предлагают помощь.",
      "text": "My friend Jo has broken her arm. I say to her: Shall I do your shopping? Shall I walk your dog? Then I ask my mum: Shall I visit Jo again tomorrow? Mum says: Yes, you should.",
      "ok": [
       11,
       16
      ],
      "notes": {
       "11": "Shall I do your shopping? — предлагаю Джо помощь.",
       "16": "Shall I walk your dog? — предлагаю Джо помощь.",
       "26": "Shall I visit Jo…? — спрашиваю совета у мамы. Мама советует: Yes, you should."
      },
      "why": "Shall I do…? Shall I walk…? — помощь подруге. Shall I visit…? — просьба о совете."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Помощь — для собеседника (your bag, for you). Совет — как лучше поступить мне самому.",
   "items": [
    {
     "q": "Четыре вопроса — предложения помощи. Один — просьба о совете. Найди его.",
     "cards": [
      {
       "t": "Shall I carry your bag?",
       "why": "Подходит: понести твою сумку — помощь."
      },
      {
       "t": "Shall I open the door for you?",
       "why": "Подходит: открыть тебе дверь — помощь."
      },
      {
       "t": "Shall I make you a sandwich?",
       "why": "Подходит: сделать тебе бутерброд — помощь."
      },
      {
       "t": "What shall I wear tomorrow?",
       "ok": true,
       "why": "Лишнее: человек спрашивает, что надеть *ему самому*, — это просьба о совете."
      },
      {
       "t": "Shall I help you with your homework?",
       "why": "Подходит: помочь тебе с уроками — помощь."
      }
     ],
     "why": "Shall I…? — и помощь, и совет. Помощь — для собеседника, совет — как лучше мне.",
     "retry": {
      "q": "Четыре вопроса — просьбы о совете. Один — предложение помощи. Найди его.",
      "cards": [
       {
        "t": "What shall I do?",
        "why": "Подходит: что делать мне — просьба о совете."
       },
       {
        "t": "Where shall I go on holiday?",
        "why": "Подходит: куда поехать мне — просьба о совете."
       },
       {
        "t": "Shall I carry your shopping?",
        "ok": true,
        "why": "Лишнее: понести *твои* покупки — это предложение помощи."
       },
       {
        "t": "Which book shall I read next?",
        "why": "Подходит: какую книгу читать мне — просьба о совете."
       },
       {
        "t": "Shall I buy a new laptop?",
        "why": "Подходит: стоит ли мне покупать ноутбук — просьба о совете."
       }
      ],
      "why": "Shall I…? — и помощь, и совет. Помощь — для собеседника, совет — как лучше мне."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом вопросе одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Помощь и совет — с *shall*, не с will. После shall I — глагол как в словаре.",
   "items": [
    {
     "s": "Will I help you with the washing-up?",
     "bad": 0,
     "fix": [
      "Shall"
     ],
     "why": "Помощь предлагают с *shall*: Shall I help you…?",
     "wrong": [
      {
       "a": [
        "Do"
       ],
       "why": "Do I…? — вопрос о привычке. Предлагаем помощь — *Shall I…?*"
      }
     ],
     "pick": {
      "2": "help — верно: после shall I глагол как в словаре.",
      "6": "washing-up — верно: «мытьё посуды»."
     },
     "retry": {
      "s": "Will I make you a cup of tea?",
      "bad": 0,
      "fix": [
       "Shall"
      ],
      "why": "Помощь предлагают с *shall*: Shall I make you…?",
      "wrong": [
       {
        "a": [
         "Do"
        ],
        "why": "Do I…? — вопрос о привычке. Предлагаем — *Shall I…?*"
       }
      ],
      "pick": {
       "2": "make — верно: после shall I глагол как в словаре.",
       "7": "tea — верно."
      }
     }
    },
    {
     "s": "Shall I carrying your shopping bags?",
     "bad": 2,
     "fix": [
      "carry"
     ],
     "why": "После shall I — глагол как в словаре: Shall I *carry*…?",
     "wrong": [
      {
       "a": [
        "to carry"
       ],
       "why": "После shall — без to: Shall I *carry*…?"
      },
      {
       "a": [
        "carries"
       ],
       "why": "После shall I — без -s: *carry*."
      }
     ],
     "pick": {
      "0": "Shall — верно: так предлагают помощь.",
      "5": "bags — верно."
     },
     "retry": {
      "s": "Shall I cleans the windows for you?",
      "bad": 2,
      "fix": [
       "clean"
      ],
      "why": "После shall I — глагол как в словаре: Shall I *clean*…?",
      "wrong": [
       {
        "a": [
         "to clean"
        ],
        "why": "После shall — без to: Shall I *clean*…?"
       },
       {
        "a": [
         "cleaning"
        ],
        "why": "После shall I — без -ing: *clean*."
       }
      ],
      "pick": {
       "0": "Shall — верно: так предлагают помощь.",
       "4": "windows — верно."
      }
     }
    },
    {
     "s": "Where will I put these empty bottles?",
     "bad": 1,
     "fix": [
      "shall"
     ],
     "why": "Просим совета: Where *shall* I put…?",
     "wrong": [
      {
       "a": [
        "do"
       ],
       "why": "Where do I put…? — так спрашивают, куда положено класть по правилам. А совета просят с *shall*: Where shall I put…?"
      }
     ],
     "pick": {
      "0": "Where — верно: вопрос «куда».",
      "3": "put — верно: после shall I глагол как в словаре."
     },
     "retry": {
      "s": "What will I say to my teacher?",
      "bad": 1,
      "fix": [
       "shall"
      ],
      "why": "Просим совета: What *shall* I say…?",
      "wrong": [
       {
        "a": [
         "do"
        ],
        "why": "What do I say…? — так спрашивают, что положено говорить. А совета просят с *shall*: What shall I say…?"
       }
      ],
      "pick": {
       "0": "What — верно: вопрос «что».",
       "3": "say — верно: после shall I глагол как в словаре."
      }
     }
    }
   ]
  }
 ]
};
