/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-can-may-permission",
 "grade": 8,
 "group": "10+",
 "module": "Module 7 · Education",
 "topic": "can (permission/request)",
 "title": "Can I…? May I…? Shall I…? Would you like…? — permission and offers",
 "memo": {
  "rule": "Просим разрешения — {b:Can I…?} или вежливее {b:May I…?} Предлагаем помощь — {o:Shall I…?} Угощаем или приглашаем — {p:Would you like…?}",
  "table": {
   "title": "Разрешение: «можно мне?»",
   "head": [
    "",
    "Вопрос",
    "Ответ"
   ],
   "rows": [
    [
     "*с другом*",
     "{b:Can} I borrow your pen?\nМожно взять твою ручку?",
     "{g:Yes, you can.}\n{r:No, you can't.}"
    ],
    [
     "*вежливо*",
     "{b:May} I leave the room?\nМожно мне выйти?",
     "{g:Yes, you may.}\n{r:No, you may not.}"
    ]
   ]
  },
  "tables": [
   {
    "title": "Предложение: «давай я…», «хочешь…?»",
    "head": [
     "",
     "Вопрос",
     "Ответ"
    ],
    "rows": [
     [
      "*помочь*",
      "{o:Shall} I carry your bag?\nДавай я понесу твою сумку?\n{o:Can} I help you?\nЧем могу помочь?",
      "{g:Yes, please.}\n{r:No, thanks.}"
     ],
     [
      "*угостить, позвать*",
      "{p:Would you like} some tea?\nХочешь чаю?\n{p:Would you like} {p:to} come?\nХочешь прийти?",
      "{g:Yes, please.}\n{g:I'd love to.}\n{r:No, thank you.}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Shall I open the window? — Yes, you shall.",
    "good": "Shall I open the window? — Yes, please.",
    "why": "На предложение — *Yes, please*."
   },
   {
    "bad": "Do you like some cake?",
    "good": "Would you like some cake?",
    "why": "Do you like — «нравится?». Угощаем — *Would you like*."
   },
   {
    "bad": "May I use your phone? — Yes, I may.",
    "good": "May I use your phone? — Yes, you may.",
    "why": "Разрешаем тому, кто спросил: *you* may."
   }
  ],
  "remember": "{b:Can / May I…?} — «можно мне?» (прошу для себя). {o:Shall I…?} — «давай я…» (делаю для тебя). {p:Would you like…?} — «хочешь…?»",
  "note": "*may* вежливее и официальнее can: так говорят с учителем, директором, незнакомыми взрослыми. *Can I…?* бывает и предложением помощи: Can I help you? — Чем могу помочь?",
  "examples": [
   {
    "en": "May I ask a question, Mr Green? — Yes, you may.",
    "ru": "Можно задать вопрос, мистер Грин? — Да, можно."
   },
   {
    "en": "Can I use your calculator? — Sorry, you can't.",
    "ru": "Можно взять твой калькулятор? — Извини, нельзя."
   },
   {
    "en": "Shall I help you with your project? — Yes, please!",
    "ru": "Давай я помогу тебе с проектом? — Да, пожалуйста!"
   },
   {
    "en": "Would you like to come to the school concert? — I'd love to.",
    "ru": "Хочешь прийти на школьный концерт? — С удовольствием."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что сказать? Соедини",
   "hint": "Просишь для себя — Can I / May I (вежливо). Предлагаешь сделать для другого — Shall I. Угощаешь или зовёшь — Would you like.",
   "items": [
    {
     "pairs": [
      {
       "l": "Хочешь выйти из класса (спрашиваешь учителя)",
       "r": "May I leave the room?",
       "why": "Просишь разрешения у учителя — вежливо: *May I…?*"
      },
      {
       "l": "Просишь у друга ручку",
       "r": "Can I borrow your pen?",
       "why": "Просишь разрешения у друга — *Can I…?*"
      },
      {
       "l": "Предлагаешь другу понести его сумку",
       "r": "Shall I carry your bag?",
       "why": "Предлагаешь сделать что-то для другого — *Shall I…?*"
      },
      {
       "l": "Угощаешь гостя чаем",
       "r": "Would you like some tea?",
       "why": "Угощаешь — *Would you like…?*"
      },
      {
       "l": "Зовёшь друга в кино",
       "r": "Would you like to go to the cinema?",
       "why": "Приглашаешь — *Would you like to…?*"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Спрашиваешь директора, можно ли войти",
        "r": "May I come in?",
        "why": "Просишь разрешения у директора — вежливо: *May I…?*"
       },
       {
        "l": "Просишь у брата ноутбук",
        "r": "Can I use your laptop?",
        "why": "Просишь разрешения у брата — *Can I…?*"
       },
       {
        "l": "Предлагаешь бабушке открыть для неё окно",
        "r": "Shall I open the window?",
        "why": "Предлагаешь сделать что-то для другого — *Shall I…?*"
       },
       {
        "l": "Угощаешь друга пиццей",
        "r": "Would you like some pizza?",
        "why": "Угощаешь — *Would you like…?*"
       },
       {
        "l": "Зовёшь подругу поиграть в шахматы",
        "r": "Would you like to play chess?",
        "why": "Приглашаешь — *Would you like to…?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери, как сказать",
   "hint": "Прошу для себя вежливо — May I. Делаю для другого — Shall I. Угощаю или зову — Would you like.",
   "items": [
    {
     "q": "Ты просишь учителя отпустить тебя (вежливо): ___ I leave the room, please?",
     "opts": [
      {
       "t": "May",
       "ok": true,
       "why": "Просим разрешения вежливо, у учителя — *May I…?*"
      },
      {
       "t": "Shall",
       "why": "*Shall I…?* — «давай я…»: это предложение что-то сделать *для другого*, а не просьба о разрешении."
      },
      {
       "t": "Would",
       "why": "*Would I leave…?* — так не просят разрешения. Вежливо: *May I…?*"
      }
     ],
     "retry": {
      "q": "Ты просишь директора о разрешении (вежливо): ___ I use the phone in your office?",
      "opts": [
       {
        "t": "May",
        "ok": true,
        "why": "Просим разрешения вежливо, у директора — *May I…?*"
       },
       {
        "t": "Shall",
        "why": "*Shall I…?* — «давай я…»: это предложение что-то сделать *для другого*, а не просьба о разрешении."
       },
       {
        "t": "Would",
        "why": "*Would I use…?* — так не просят разрешения. Вежливо: *May I…?*"
       }
      ]
     }
    },
    {
     "q": "Бабушка несёт тяжёлую сумку. Ты предлагаешь: ___ carry it for you, Grandma?",
     "opts": [
      {
       "t": "Shall I",
       "ok": true,
       "why": "Предлагаем сделать что-то для другого — *Shall I…?*"
      },
      {
       "t": "Would you like",
       "why": "После Would you like нужно *to* (Would you like *me to* carry…?). Проще — *Shall I carry…?*"
      },
      {
       "t": "Do I",
       "why": "*Do I carry…?* — «я ношу?». Предлагаем помощь — *Shall I…?*"
      }
     ],
     "retry": {
      "q": "У друга не получается задача. Ты предлагаешь: ___ explain it to you?",
      "opts": [
       {
        "t": "Shall I",
        "ok": true,
        "why": "Предлагаем сделать что-то для другого — *Shall I…?*"
       },
       {
        "t": "Would you like",
        "why": "После Would you like нужно *to* (Would you like *me to* explain…?). Проще — *Shall I explain…?*"
       },
       {
        "t": "Do I",
        "why": "*Do I explain…?* — «я объясняю?». Предлагаем помощь — *Shall I…?*"
       }
      ]
     }
    },
    {
     "q": "К тебе пришёл друг. Ты угощаешь: ___ some orange juice?",
     "opts": [
      {
       "t": "Would you like",
       "ok": true,
       "why": "Угощаем — *Would you like…?* («хочешь…?»)."
      },
      {
       "t": "Do you like",
       "why": "*Do you like…?* — «тебе нравится?». Угощаем или приглашаем — *Would you like…?*"
      }
     ],
     "retry": {
      "q": "Ты зовёшь одноклассницу на день рождения: ___ to come to my party?",
      "opts": [
       {
        "t": "Would you like",
        "ok": true,
        "why": "Приглашаем — *Would you like to…?*"
       },
       {
        "t": "Do you like",
        "why": "*Do you like…?* — «тебе нравится?». Угощаем или приглашаем — *Would you like…?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Ужин в принимающей семье",
   "hint": "Угощают — Would you like…? Предлагают помочь — Shall I…? Просят разрешения вежливо — May I…? На предложение отвечаем Yes, please / No, thank you.",
   "items": [
    {
     "names": [
      "Mrs Brown",
      "Lisa"
     ],
     "scene": "Лиза живёт в английской семье по обмену. Миссис Браун приглашает её к ужину.",
     "lines": [
      {
       "who": 0,
       "t": "Here you are, Lisa. ___ you like some soup?",
       "opts": [
        {
         "t": "Would",
         "ok": true,
         "why": "Угощаем — *Would you like…?*"
        },
        {
         "t": "Do",
         "why": "*Do you like…?* — «тебе нравится?». Угощаем или приглашаем — *Would you like…?*"
        },
        {
         "t": "Shall",
         "why": "*Shall you…?* так не предлагают. Угощаем — *Would you like…?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, please. It smells great!"
      },
      {
       "who": 0,
       "t": "___ I get you some bread too?",
       "opts": [
        {
         "t": "Shall",
         "ok": true,
         "why": "Предлагаем сделать что-то для другого — *Shall I…?*"
        },
        {
         "t": "Would",
         "why": "*Would I get…?* — так не предлагают. «Давай я…» — *Shall I…?*"
        },
        {
         "t": "Do",
         "why": "*Do I get…?* — «я приношу?». Предлагаем — *Shall I…?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "No, ___. I'm fine.",
       "opts": [
        {
         "t": "thank you",
         "ok": true,
         "why": "На предложение (Shall I…? Would you like…?) отвечаем *Yes, please* или *No, thanks / No, thank you*."
        },
        {
         "t": "you shall not",
         "why": "На предложение (Shall I…? Would you like…?) отвечаем *Yes, please* или *No, thanks / No, thank you*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Mrs Brown, ___ I phone my parents after dinner?",
       "opts": [
        {
         "t": "may",
         "ok": true,
         "why": "Просим разрешения у взрослого вежливо — *may I…?*"
        },
        {
         "t": "shall",
         "why": "*Shall I…?* — «давай я…»: это предложение что-то сделать *для другого*, а не просьба о разрешении."
        },
        {
         "t": "would",
         "why": "*would I phone…?* — так не просят разрешения. Вежливо: *may I…?*"
        }
       ]
      },
      {
       "who": 0,
       "t": "Of course you ___!",
       "opts": [
        {
         "t": "may",
         "ok": true,
         "why": "Разрешаем: Of course you *may*."
        },
        {
         "t": "shall",
         "why": "*shall* в ответе на просьбу не говорят. Разрешаем: you *may* (или can)."
        },
        {
         "t": "would",
         "why": "*would* здесь не подходит. Разрешаем: you *may* (или can)."
        }
       ]
      }
     ],
     "why": "Would you like…? — угощаем; Shall I…? — предлагаем помощь; No, thank you; May I…? — Of course you may.",
     "retry": {
      "names": [
       "Max",
       "Mr Green"
      ],
      "scene": "Макс опоздал на урок к мистеру Грину.",
      "lines": [
       {
        "who": 0,
        "t": "Excuse me, Mr Green. ___ I come in?",
        "opts": [
         {
          "t": "May",
          "ok": true,
          "why": "Просим разрешения у учителя вежливо — *May I…?*"
         },
         {
          "t": "Shall",
          "why": "*Shall I…?* — «давай я…»: это предложение что-то сделать *для другого*, а не просьба о разрешении."
         },
         {
          "t": "Would",
          "why": "*Would I come in?* — так не просят разрешения. Вежливо: *May I…?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, you ___. Why are you late?",
        "opts": [
         {
          "t": "may",
          "ok": true,
          "why": "Разрешаем: Yes, you *may*."
         },
         {
          "t": "shall",
          "why": "*shall* в ответе на просьбу не говорят. Разрешаем: you *may* (или can)."
         },
         {
          "t": "would",
          "why": "*would* здесь не подходит. Разрешаем: you *may* (или can)."
         }
        ]
       },
       {
        "who": 0,
        "t": "The bus was late. Sorry! ___ I close the door?",
        "opts": [
         {
          "t": "Shall",
          "ok": true,
          "why": "Предлагаем сделать что-то для другого — *Shall I…?*"
         },
         {
          "t": "Would",
          "why": "*Would I close…?* — так не предлагают. «Давай я…» — *Shall I…?*"
         },
         {
          "t": "Do",
          "why": "*Do I close…?* — «я закрываю?». Предлагаем — *Shall I…?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, ___. It's cold today.",
        "opts": [
         {
          "t": "please",
          "ok": true,
          "why": "На предложение (Shall I…? Would you like…?) отвечаем *Yes, please* или *No, thanks / No, thank you*."
         },
         {
          "t": "you shall",
          "why": "На предложение (Shall I…? Would you like…?) отвечаем *Yes, please* или *No, thanks / No, thank you*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Now, ___ you like to read the next text for us?",
        "opts": [
         {
          "t": "would",
          "ok": true,
          "why": "Предлагаем, приглашаем — *would you like to…?*"
         },
         {
          "t": "do",
          "why": "*do you like to read* — «любишь ли ты читать?». Предлагаем — *would you like to…?*"
         },
         {
          "t": "shall",
          "why": "*shall you like* — так не говорят. Предлагаем — *would you like to…?*"
         }
        ]
       }
      ],
      "why": "May I come in? — Yes, you may; Shall I close…? — Yes, please; Would you like to read…?"
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Прошу, помогаю или угощаю?",
   "hint": "Can I / May I — прошу разрешения для себя. Shall I — предлагаю сделать что-то для другого. Would you like — угощаю или приглашаю.",
   "items": [
    {
     "cols": [
      "Прошу разрешения",
      "Предлагаю помощь",
      "Угощаю или приглашаю"
     ],
     "cards": [
      {
       "t": "May I leave the room?",
       "c": 0,
       "why": "*May I…?* — прошу разрешения (вежливо)."
      },
      {
       "t": "Can I borrow your pen?",
       "c": 0,
       "why": "*Can I borrow…?* — прошу разрешения взять."
      },
      {
       "t": "Shall I carry your bag?",
       "c": 1,
       "why": "*Shall I…?* — предлагаю понести сумку."
      },
      {
       "t": "Shall I help you with your homework?",
       "c": 1,
       "why": "*Shall I…?* — предлагаю помочь."
      },
      {
       "t": "Would you like some tea?",
       "c": 2,
       "why": "*Would you like…?* — угощаю."
      },
      {
       "t": "Would you like to come to my party?",
       "c": 2,
       "why": "*Would you like to…?* — приглашаю."
      }
     ],
     "why": "May / Can I — разрешение; Shall I — помощь; Would you like — угощение, приглашение.",
     "retry": {
      "cols": [
       "Прошу разрешения",
       "Предлагаю помощь",
       "Угощаю или приглашаю"
      ],
      "cards": [
       {
        "t": "May I use your phone?",
        "c": 0,
        "why": "*May I…?* — прошу разрешения (вежливо)."
       },
       {
        "t": "Can I sit here?",
        "c": 0,
        "why": "*Can I sit…?* — прошу разрешения сесть."
       },
       {
        "t": "Shall I open the window?",
        "c": 1,
        "why": "*Shall I…?* — предлагаю открыть окно."
       },
       {
        "t": "Shall I call a taxi for you?",
        "c": 1,
        "why": "*Shall I…?* — предлагаю вызвать такси."
       },
       {
        "t": "Would you like a biscuit?",
        "c": 2,
        "why": "*Would you like…?* — угощаю."
       },
       {
        "t": "Would you like to play chess?",
        "c": 2,
        "why": "*Would you like to…?* — приглашаю."
       }
      ],
      "why": "May / Can I — разрешение; Shall I — помощь; Would you like — угощение, приглашение."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Так отвечают?",
   "hint": "Разрешение: Yes, you can / may — No, you can't / may not. Предложение (Shall I…? Would you like…?): Yes, please — No, thanks.",
   "items": [
    {
     "q": "Правильно ли составлен мини-диалог?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Разрешаем — you can / may; на предложение — Yes, please / No, thanks.",
     "rows": [
      {
       "s": "May I use your dictionary? — Yes, you may.",
       "ok": true,
       "why": "Разрешение: Yes, you may — всё верно.",
       "brief": "Yes, you may."
      },
      {
       "s": "Shall I open the window? — Yes, you shall.",
       "ok": false,
       "why": "На предложение (Shall I…? Would you like…?) отвечаем *Yes, please* или *No, thanks / No, thank you*. Правильно: — *Yes, please.*",
       "brief": "Нужно Yes, please."
      },
      {
       "s": "Would you like some cake? — Yes, please.",
       "ok": true,
       "why": "На угощение — Yes, please. Всё верно.",
       "brief": "Yes, please."
      },
      {
       "s": "Can I borrow your bike? — Yes, I can.",
       "ok": false,
       "why": "В ответе говорим о том, кто спросил: *you* can / *you* may. Правильно: — Yes, *you* can.",
       "brief": "Нужно Yes, you can."
      },
      {
       "s": "Shall I help you? — No, thanks. I'm fine.",
       "ok": true,
       "why": "На предложение помощи — No, thanks. Всё верно.",
       "brief": "No, thanks."
      },
      {
       "s": "Do you like some juice? — Yes, please.",
       "ok": false,
       "why": "*Do you like…?* — «тебе нравится?». Угощаем или приглашаем — *Would you like…?* Правильно: *Would you like* some juice?",
       "brief": "Нужно Would you like."
      }
     ],
     "retry": {
      "q": "Правильно ли составлен мини-диалог?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Разрешаем — you can / may; на предложение — Yes, please / No, thanks.",
      "rows": [
       {
        "s": "Can I sit here? — Sorry, you can't.",
        "ok": true,
        "why": "Не разрешаем: you can't — всё верно.",
        "brief": "you can't."
       },
       {
        "s": "Would you like a sandwich? — Yes, I would like.",
        "ok": false,
        "why": "На предложение (Shall I…? Would you like…?) отвечаем *Yes, please* или *No, thanks / No, thank you*. Правильно: — *Yes, please.*",
        "brief": "Нужно Yes, please."
       },
       {
        "s": "May I come in? — Yes, I may.",
        "ok": false,
        "why": "В ответе говорим о том, кто спросил: *you* can / *you* may. Правильно: — Yes, *you* may.",
        "brief": "Нужно Yes, you may."
       },
       {
        "s": "Shall I carry your bag? — Yes, please.",
        "ok": true,
        "why": "На предложение помощи — Yes, please. Всё верно.",
        "brief": "Yes, please."
       },
       {
        "s": "Would you like to come with us? — I'd love to.",
        "ok": true,
        "why": "На приглашение — I'd love to. Всё верно.",
        "brief": "I'd love to."
       },
       {
        "s": "Shall I like some tea? — Yes, please.",
        "ok": false,
        "why": "*Shall I like…?* — так не говорят. Угощаем — *Would you like* some tea?",
        "brief": "Нужно Would you like."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово",
   "say": "Впиши недостающее слово.",
   "hint": "Would you like + to + глагол. Разрешаем — you may / can. На предложение — Yes, please / No, thanks.",
   "items": [
    {
     "q": "Would you like ___ (come) to my birthday party?",
     "answers": [
      "to come"
     ],
     "why": "Would you like + *to* + глагол: would you like to come.",
     "wrong": [
      {
       "a": [
        "come"
       ],
       "why": "После Would you like нужно *to*: to come."
      },
      {
       "a": [
        "coming"
       ],
       "why": "После Would you like — *to come*, не -ing."
      }
     ],
     "other": "Нужно два слова: to + глагол.",
     "retry": {
      "q": "Would you like ___ (watch) a film with us tonight?",
      "answers": [
       "to watch"
      ],
      "why": "Would you like + *to* + глагол: would you like to watch.",
      "wrong": [
       {
        "a": [
         "watch"
        ],
        "why": "После Would you like нужно *to*: to watch."
       },
       {
        "a": [
         "watching"
        ],
        "why": "После Would you like — *to watch*, не -ing."
       }
      ],
      "other": "Нужно два слова: to + глагол."
     }
    },
    {
     "q": "May I borrow your dictionary? — Yes, you ___.",
     "answers": [
      "may",
      "can"
     ],
     "why": "Разрешаем: Yes, you *may* (или can).",
     "wrong": [
      {
       "a": [
        "shall"
       ],
       "why": "*shall* в ответе на просьбу не говорят. Нужно *may* или *can*."
      },
      {
       "a": [
        "do",
        "will",
        "would"
       ],
       "why": "На «May I…?» отвечаем *you may* (или you can)."
      }
     ],
     "other": "Ответь тем же глаголом, что в вопросе.",
     "retry": {
      "q": "Can I sit here? — No, you ___. This seat is taken.",
      "answers": [
       "can't",
       "cannot",
       "can not",
       "may not"
      ],
      "why": "Не разрешаем: No, you *can't*.",
      "wrong": [
       {
        "a": [
         "shan't",
         "shall not"
        ],
        "why": "*shall* в ответе на просьбу не говорят. Нужно *can't*."
       },
       {
        "a": [
         "don't",
         "won't"
        ],
        "why": "На «Can I…?» отвечаем *you can't*."
       },
       {
        "a": [
         "can"
        ],
        "why": "Ответ «No» — значит, нужно отрицание: *can't*."
       }
      ],
      "other": "Ответь тем же глаголом, что в вопросе, с not."
     }
    },
    {
     "q": "Shall I help you with your homework? — Yes, ___!",
     "answers": [
      "please"
     ],
     "why": "На предложение (Shall I…? Would you like…?) отвечаем *Yes, please* или *No, thanks / No, thank you*.",
     "wrong": [
      {
       "a": [
        "you shall",
        "I shall",
        "you can",
        "you may"
       ],
       "why": "Тебе не разрешение дают, а предлагают помощь. На предложение (Shall I…? Would you like…?) отвечаем *Yes, please* или *No, thanks / No, thank you*."
      }
     ],
     "other": "Нужно одно вежливое слово.",
     "retry": {
      "q": "Would you like some more pizza? — No, ___. I'm full.",
      "answers": [
       "thanks",
       "thank you"
      ],
      "why": "На предложение (Shall I…? Would you like…?) отвечаем *Yes, please* или *No, thanks / No, thank you*.",
      "wrong": [
       {
        "a": [
         "I wouldn't",
         "I would not",
         "you wouldn't"
        ],
        "why": "На предложение (Shall I…? Would you like…?) отвечаем *Yes, please* или *No, thanks / No, thank you*."
       },
       {
        "a": [
         "please"
        ],
        "why": "Yes, please — когда соглашаемся. Отказываемся: No, *thanks*."
       }
      ],
      "other": "Нужно вежливое слово отказа."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Can I / May I — прошу для себя. Shall I — предлагаю сделать для другого. Would you like — предлагаю, зову.",
   "items": [
    {
     "q": "Три фразы — просьба о разрешении, одна — предложение помощи. Какая лишняя?",
     "cards": [
      {
       "t": "Shall I wash the dishes?",
       "ok": true,
       "why": "*Shall I…?* — «давай я помою посуду»: это предложение помощи, а не просьба."
      },
      {
       "t": "May I go out?",
       "why": "*May I…?* — прошу разрешения выйти."
      },
      {
       "t": "Can I use your ruler?",
       "why": "*Can I…?* — прошу разрешения взять линейку."
      },
      {
       "t": "May I ask a question?",
       "why": "*May I…?* — прошу разрешения задать вопрос."
      }
     ],
     "why": "May I / Can I — разрешение; Shall I — предложение помощи.",
     "retry": {
      "q": "Три фразы — предложения (помочь, угостить), одна — просьба о разрешении. Какая лишняя?",
      "cards": [
       {
        "t": "May I leave early?",
        "ok": true,
        "why": "*May I…?* — «можно мне уйти пораньше?»: это просьба о разрешении."
       },
       {
        "t": "Shall I carry this for you?",
        "why": "*Shall I…?* — предлагаю помощь."
       },
       {
        "t": "Would you like some juice?",
        "why": "*Would you like…?* — угощаю."
       },
       {
        "t": "Shall I call a taxi?",
        "why": "*Shall I…?* — предлагаю помощь."
       }
      ],
      "why": "Shall I / Would you like — предложения; May I — просьба о разрешении."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "hint": "May I / Can I / Shall I + глагол без to. Would you like + to + глагол. Одно слово лишнее.",
   "items": [
    {
     "ru": "Можно мне задать вопрос?",
     "words": [
      "May",
      "I",
      "ask",
      "a",
      "question"
     ],
     "answer": "May I ask a question?",
     "why": "Вежливая просьба: *May I* + глагол без to.",
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "После can / may / shall — глагол без to."
     },
     "wrong": [
      {
       "a": "I may ask a question?",
       "why": "В вопросе may стоит перед I: *May I*…?"
      }
     ],
     "other": "Начни с May …",
     "retry": {
      "ru": "Можно мне взять твой словарь?",
      "words": [
       "Can",
       "I",
       "borrow",
       "your",
       "dictionary"
      ],
      "answer": "Can I borrow your dictionary?",
      "why": "Просьба: *Can I* + глагол без to.",
      "extra": [
       "to"
      ],
      "extraWhy": {
       "to": "После can / may / shall — глагол без to."
      },
      "wrong": [
       {
        "a": "I can borrow your dictionary?",
        "why": "В вопросе can стоит перед I: *Can I*…?"
       }
      ],
      "other": "Начни с Can …"
     }
    },
    {
     "ru": "Хочешь пойти с нами в музей?",
     "words": [
      "Would",
      "you",
      "like",
      "to",
      "come",
      "to",
      "the",
      "museum",
      "with",
      "us"
     ],
     "answer": "Would you like to come to the museum with us?",
     "why": "Приглашаем: *Would you like to* + глагол.",
     "alt": [
      "Would you like to come with us to the museum?"
     ],
     "extra": [
      "do"
     ],
     "extraWhy": {
      "do": "*Do you like…?* — «тебе нравится?». Угощаем или приглашаем — *Would you like…?*"
     },
     "wrong": [],
     "other": "Начни с Would you like …",
     "retry": {
      "ru": "Давай я помогу тебе с проектом?",
      "words": [
       "Shall",
       "I",
       "help",
       "you",
       "with",
       "your",
       "project"
      ],
      "answer": "Shall I help you with your project?",
      "why": "Предлагаем помощь: *Shall I* + глагол без to.",
      "extra": [
       "to"
      ],
      "extraWhy": {
       "to": "После can / may / shall — глагол без to."
      },
      "wrong": [],
      "other": "Начни с Shall I …"
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи вежливее",
   "say": "Напиши вопрос целиком.",
   "hint": "Вежливая просьба — May I…? «Давай я…» — Shall I…? Угощаем и зовём — Would you like (to)…?",
   "items": [
    {
     "src": "Can I open the window?",
     "task": "Спроси вежливее — с may.",
     "answers": [
      "May I open the window?"
     ],
     "why": "Вежливая просьба — *May I…?*",
     "wrong": [
      {
       "a": [
        "Shall I open the window?"
       ],
       "why": "*Shall I…?* — «давай я…»: это предложение что-то сделать *для другого*, а не просьба о разрешении. А нужно вежливо попросить — *May I…?*"
      },
      {
       "a": [
        "May I to open the window?"
       ],
       "why": "После can / may / shall — глагол без to."
      }
     ],
     "other": "Замени Can на May.",
     "retry": {
      "src": "Can I leave my bag here?",
      "task": "Спроси вежливее — с may.",
      "answers": [
       "May I leave my bag here?"
      ],
      "why": "Вежливая просьба — *May I…?*",
      "wrong": [
       {
        "a": [
         "Shall I leave my bag here?"
        ],
        "why": "*Shall I…?* — «давай я…»: это предложение что-то сделать *для другого*, а не просьба о разрешении. А нужно вежливо попросить — *May I…?*"
       },
       {
        "a": [
         "May I to leave my bag here?"
        ],
        "why": "После can / may / shall — глагол без to."
       }
      ],
      "other": "Замени Can на May."
     }
    },
    {
     "src": "Let me carry your suitcase.",
     "task": "Предложи помощь вопросом, начни с Shall I …",
     "answers": [
      "Shall I carry your suitcase?"
     ],
     "why": "«Давай я…» — *Shall I* + глагол?",
     "wrong": [
      {
       "a": [
        "Shall I to carry your suitcase?"
       ],
       "why": "После can / may / shall — глагол без to."
      }
     ],
     "other": "Схема: Shall I + carry your suitcase?",
     "retry": {
      "src": "Let me make you a sandwich.",
      "task": "Предложи помощь вопросом, начни с Shall I …",
      "answers": [
       "Shall I make you a sandwich?"
      ],
      "why": "«Давай я…» — *Shall I* + глагол?",
      "wrong": [
       {
        "a": [
         "Shall I to make you a sandwich?"
        ],
        "why": "После can / may / shall — глагол без to."
       }
      ],
      "other": "Схема: Shall I + make you a sandwich?"
     }
    },
    {
     "src": "Do you want a cup of tea?",
     "task": "Предложи вежливо, начни с Would you like …",
     "answers": [
      "Would you like a cup of tea?"
     ],
     "why": "Вежливо угощаем — *Would you like* + что?",
     "wrong": [
      {
       "a": [
        "Would you like to a cup of tea?"
       ],
       "why": "to ставим только перед глаголом. Перед «чем угостить» — без to: Would you like *a cup of tea*?"
      },
      {
       "a": [
        "Would you want a cup of tea?"
       ],
       "why": "Говорят *Would you like*…?"
      }
     ],
     "other": "Замени Do you want на Would you like.",
     "retry": {
      "src": "Do you want to come to the school disco?",
      "task": "Пригласи вежливо, начни с Would you like …",
      "answers": [
       "Would you like to come to the school disco?"
      ],
      "why": "Вежливо приглашаем — *Would you like to* + глагол?",
      "wrong": [
       {
        "a": [
         "Would you like come to the school disco?"
        ],
        "why": "Перед глаголом нужно *to*: Would you like *to come*?"
       },
       {
        "a": [
         "Would you want to come to the school disco?"
        ],
        "why": "Говорят *Would you like*…?"
       }
      ],
      "other": "Замени Do you want на Would you like."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Разрешаем тому, кто спросил: you can / may. Угощаем и зовём — Would you like. После May I / Shall I — глагол как в словаре.",
   "items": [
    {
     "s": "Can I borrow your ruler? — Yes, I can.",
     "bad": 7,
     "fix": [
      "you"
     ],
     "why": "В ответе говорим о том, кто спросил: *you* can / *you* may.",
     "wrong": [
      {
       "a": [
        "we"
       ],
       "why": "В ответе говорим о том, кто спросил: *you* can / *you* may."
      }
     ],
     "retry": {
      "s": "May I open the window? — Yes, I may.",
      "bad": 7,
      "fix": [
       "you"
      ],
      "why": "В ответе говорим о том, кто спросил: *you* can / *you* may.",
      "wrong": [
       {
        "a": [
         "we"
        ],
        "why": "В ответе говорим о том, кто спросил: *you* can / *you* may."
       }
      ]
     }
    },
    {
     "s": "Do you like some cake? I made it myself.",
     "bad": 0,
     "fix": [
      "Would"
     ],
     "why": "*Do you like…?* — «тебе нравится?». Угощаем или приглашаем — *Would you like…?*",
     "wrong": [
      {
       "a": [
        "Shall",
        "Can"
       ],
       "why": "Угощаем — *Would you like…?*"
      }
     ],
     "retry": {
      "s": "Do you like to come to the concert with us?",
      "bad": 0,
      "fix": [
       "Would"
      ],
      "why": "*Do you like…?* — «тебе нравится?». Угощаем или приглашаем — *Would you like…?*",
      "wrong": [
       {
        "a": [
         "Shall",
         "Can"
        ],
        "why": "Приглашаем — *Would you like to…?*"
       }
      ]
     }
    },
    {
     "s": "Shall I helps you with the dishes?",
     "bad": 2,
     "fix": [
      "help"
     ],
     "why": "После Shall I — глагол без -s и без to: *help*.",
     "wrong": [
      {
       "a": [
        "to help"
       ],
       "why": "После can / may / shall — глагол без to."
      },
      {
       "a": [
        "helping"
       ],
       "why": "После Shall I — глагол как в словаре: *help*."
      }
     ],
     "retry": {
      "s": "May I uses your computer?",
      "bad": 2,
      "fix": [
       "use"
      ],
      "why": "После May I — глагол без -s и без to: *use*.",
      "wrong": [
       {
        "a": [
         "to use"
        ],
        "why": "После can / may / shall — глагол без to."
       },
       {
        "a": [
         "using"
        ],
        "why": "После May I — глагол как в словаре: *use*."
       }
      ]
     }
    }
   ]
  }
 ]
};
