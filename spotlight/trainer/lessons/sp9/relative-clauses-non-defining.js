/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-relative-clauses-non-defining",
 "grade": 9,
 "group": "10+",
 "module": "Module 1 · Celebrations",
 "topic": "Relative pronouns / Relative clauses",
 "title": "Relative clauses с запятыми: My aunt, who…; …, which surprised us",
 "memo": {
  "rule": "Уточнение после человека или предмета бывает *нужным* (без него непонятно, о ком речь) — пишем без запятых. А бывает *дополнительным* (и так ясно, о ком речь, просто добавляем сведения) — тогда оно в {o:запятых}, и {r:that} в нём не бывает.",
  "table": {
   "head": [
    "",
    "Без запятых\n(defining)",
    "С запятыми\n(non-defining)"
   ],
   "rows": [
    [
     "Зачем",
     "показывает, *о ком / о чём* речь",
     "*добавляет* сведения; без него всё понятно"
    ],
    [
     "Пример",
     "The girl {b:who} sang is my cousin.\nДевочка, которая пела, — моя двоюродная сестра.",
     "My mum{o:,} {b:who} is a cook{o:,} made the cake.\nМоя мама, которая работает поваром, испекла торт."
    ],
    [
     "that",
     "{g:можно}:\nthe cake {b:that} we ate",
     "{r:нельзя} — только\n{b:who / which / whose / where / when}"
    ],
    [
     "Без связки",
     "{g:можно}, если дальше кто-то другой: the cake (that) *we* ate",
     "{r:нельзя} — связка нужна всегда"
    ]
   ]
  },
  "tables": [
   {
    "title": "Ещё два правила",
    "head": [
     "",
     "Пример",
     "Как"
    ],
    "rows": [
     [
      "После предлога",
      "the friend {p:to whom} I wrote\nдруг, которому я написал\nthe hall {p:in which} we danced\nзал, в котором мы танцевали",
      "{b:whom} — люди,\n{b:which} — предметы;\n{r:не that, не who}"
     ],
     [
      "which про всё",
      "We won{o:,} {b:which} surprised us.\nМы победили, что нас удивило.",
      "{b:which} = «что»: про всю мысль, всегда после {o:запятой}; {r:не what}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My grandma, that lives in Kazan, …",
    "good": "My grandma, who lives in Kazan, …",
    "why": "После запятой *that* не ставят."
   },
   {
    "bad": "the village in that we stayed",
    "good": "the village in which we stayed",
    "why": "После предлога — *which* (о людях — *whom*)."
   },
   {
    "bad": "He forgot my birthday, what upset me.",
    "good": "He forgot my birthday, which upset me.",
    "why": "Про всю мысль — *, which*, а не what."
   }
  ],
  "remember": "Имя, *my mum*, единственный в мире предмет (Red Square, Diwali) — и так ясно, о ком речь: уточнение в {o:запятых}. После {o:запятой} — {r:никогда не that}.",
  "note": "*whom* — книжная форма who после предлога: to whom, with whom. В разговоре предлог часто уносят в конец: the friend (who) I wrote to.",
  "examples": [
   {
    "en": "My grandfather, who was born in 1950, still dances at every wedding.",
    "ru": "Мой дедушка, который родился в 1950 году, до сих пор танцует на каждой свадьбе."
   },
   {
    "en": "Diwali, which is the Indian festival of lights, takes place in autumn.",
    "ru": "Дивали, индийский праздник огней, отмечают осенью."
   },
   {
    "en": "The people with whom we celebrated New Year were very friendly.",
    "ru": "Люди, с которыми мы встречали Новый год, были очень дружелюбными."
   },
   {
    "en": "It snowed on Christmas Eve, which made the children very happy.",
    "ru": "В сочельник пошёл снег, что очень обрадовало детей."
   }
  ]
 },
 "exercises": [
  {
   "type": "truefalse",
   "title": "Запятые и that: правильно или нет?",
   "hint": "Имя, my mum, единственный предмет (Red Square, Diwali) — и так ясно, о ком речь: уточнение в запятых. После запятой — who / which, не that. Про всю мысль — «, which».",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Уточнение про того, кто и так понятен, — в запятых, без that. Уточнение, которое показывает, о ком речь, — без запятых. Про всю мысль — «, which».",
     "rows": [
      {
       "s": "My grandmother, who lives in Kazan, makes the best pancakes.",
       "ok": true,
       "why": "Верно: бабушка и так понятна, уточнение дополнительное — в запятых, связка who.",
       "brief": "Да: в запятых и с who."
      },
      {
       "s": "The boy who won the costume competition is my neighbour.",
       "ok": true,
       "why": "Верно: без уточнения непонятно, какой мальчик, — запятые не нужны.",
       "brief": "Да: уточнение нужное, без запятых."
      },
      {
       "s": "Diwali, that is the Indian festival of lights, takes place in autumn.",
       "ok": false,
       "why": "После запятой that не ставят: Diwali, *which* is the Indian festival of lights, …",
       "brief": "Нужно: Diwali, which…"
      },
      {
       "s": "The Eiffel Tower which is in Paris was lit up for the festival.",
       "ok": false,
       "why": "Эйфелева башня одна — уточнение дополнительное, нужны запятые: The Eiffel Tower*,* which is in Paris*,* was lit up…",
       "brief": "Нужны запятые: The Eiffel Tower, which…"
      },
      {
       "s": "Our teacher gave us a day off, which was a nice surprise.",
       "ok": true,
       "why": "Верно: which относится ко всей мысли (дали выходной — это сюрприз), после запятой.",
       "brief": "Да: «, which» про всю мысль."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Уточнение про того, кто и так понятен, — в запятых, без that. Уточнение, которое показывает, о ком речь, — без запятых. Про всю мысль — «, which».",
      "rows": [
       {
        "s": "Thanksgiving, which is celebrated in November, is a family holiday.",
        "ok": true,
        "why": "Верно: праздник один, уточнение дополнительное — в запятых, связка which.",
        "brief": "Да: в запятых и с which."
       },
       {
        "s": "The cake that Mum made for my birthday was delicious.",
        "ok": true,
        "why": "Верно: уточнение показывает, какой торт, — без запятых, that можно.",
        "brief": "Да: уточнение нужное, that можно."
       },
       {
        "s": "My best friend Kate, that I've known since I was five, is coming to my party.",
        "ok": false,
        "why": "После запятой that не ставят: Kate, *who* I've known since I was five, …",
        "brief": "Нужно: Kate, who…"
       },
       {
        "s": "Hanami which is a Japanese festival celebrates cherry blossom.",
        "ok": false,
        "why": "Ханами — один праздник, уточнение дополнительное — нужны запятые: Hanami*,* which is a Japanese festival*,* celebrates…",
        "brief": "Нужны запятые: Hanami, which…"
       },
       {
        "s": "Leo forgot my birthday, what upset me a lot.",
        "ok": false,
        "why": "Про всю мысль говорят *which*, а не what: …, *which* upset me a lot.",
        "brief": "Нужно: …, which upset me."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери связку",
   "hint": "После запятой — who (люди) или which (предметы, вся мысль), не that. После предлога — whom (люди) или which (предметы).",
   "items": [
    {
     "q": "My uncle Tom, ___ is a chef, made the cake for the wedding.",
     "opts": [
      {
       "t": "who",
       "ok": true,
       "why": "Дядя Том и так понятен, уточнение в запятых. О человеке — *who*."
      },
      {
       "t": "that",
       "why": "После запятой that не ставят. О человеке — *who*."
      },
      {
       "t": "which",
       "why": "*which* — о предметах, а дядя Том — человек: *who*."
      }
     ],
     "retry": {
      "q": "The Rio Carnival, ___ millions of people watch on TV, lasts for five days.",
      "opts": [
       {
        "t": "which",
        "ok": true,
        "why": "Карнавал один, уточнение в запятых. О предмете или событии — *which*."
       },
       {
        "t": "that",
        "why": "После запятой that не ставят: *which*."
       },
       {
        "t": "who",
        "why": "*who* — только о людях. Карнавал — событие: *which*."
       }
      ]
     }
    },
    {
     "q": "We danced all night, ___ made us very tired.",
     "opts": [
      {
       "t": "which",
       "ok": true,
       "why": "*which* относится ко всей мысли: «мы танцевали всю ночь — и это нас утомило»."
      },
      {
       "t": "what",
       "why": "*what* так не используют. Про всю мысль — *, which*."
      },
      {
       "t": "that",
       "why": "После запятой that не ставят. Про всю мысль — *which*."
      }
     ],
     "retry": {
      "q": "The fireworks started an hour late, ___ annoyed the little kids.",
      "opts": [
       {
        "t": "which",
        "ok": true,
        "why": "*which* относится ко всей мысли: «салют начался на час позже — и это раздражало малышей»."
       },
       {
        "t": "what",
        "why": "*what* так не используют. Про всю мысль — *, which*."
       },
       {
        "t": "that",
        "why": "После запятой that не ставят. Про всю мысль — *which*."
       }
      ]
     }
    },
    {
     "q": "The friend with ___ I went to the parade is from Brazil.",
     "opts": [
      {
       "t": "whom",
       "ok": true,
       "why": "После предлога *with* о человеке — *whom*."
      },
      {
       "t": "that",
       "why": "После предлога that не ставят: with *whom*."
      },
      {
       "t": "who",
       "why": "Сразу после предлога ставят *whom*, а не who: with *whom*."
      }
     ],
     "retry": {
      "q": "The town in ___ the festival takes place is very small.",
      "opts": [
       {
        "t": "which",
        "ok": true,
        "why": "После предлога *in* о предмете или месте — *which*: in which."
       },
       {
        "t": "that",
        "why": "После предлога that не ставят: in *which*."
       },
       {
        "t": "where",
        "why": "*where* уже значит «в котором», предлог с ним не нужен: in *which* или просто where — без in."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Ставить ли запятые?",
   "hint": "Человек или предмет и так понятен (имя, my dad, единственный в мире) — уточнение дополнительное, в запятых. Без уточнения непонятно, о ком речь, — без запятых.",
   "items": [
    {
     "cols": [
      "Нужны запятые (и так ясно, о ком речь)",
      "Без запятых (показывает, о ком речь)"
     ],
     "why": "Папа, Москва, Марди Гра — их и так понятно, уточнение в запятых. «Гости, которые опоздали», «подарок, который ты подарил», «костюм, который ты надевал» — без уточнения непонятно, какие именно.",
     "cards": [
      {
       "t": "My dad who is a photographer took pictures at the wedding.",
       "c": 0,
       "why": "Папа у меня один — уточнение дополнительное: My dad*,* who is a photographer*,* …"
      },
      {
       "t": "Moscow which is the capital of Russia has a big New Year fair.",
       "c": 0,
       "why": "Москва одна — уточнение дополнительное: Moscow*,* which is the capital of Russia*,* …"
      },
      {
       "t": "Mardi Gras which is celebrated in New Orleans is famous for its parades.",
       "c": 0,
       "why": "Праздник один — уточнение дополнительное: Mardi Gras*,* which is celebrated in New Orleans*,* …"
      },
      {
       "t": "The guests who came late missed the speeches.",
       "c": 1,
       "why": "Какие гости? Те, что опоздали. Без уточнения непонятно — запятые не нужны."
      },
      {
       "t": "The present that you gave me is in my room.",
       "c": 1,
       "why": "Какой подарок? Тот, что ты подарил. Уточнение нужное — без запятых (и that можно)."
      },
      {
       "t": "Is this the costume which you wore at Halloween?",
       "c": 1,
       "why": "Какой костюм? Тот, что ты надевал на Хэллоуин. Уточнение нужное — без запятых."
      }
     ],
     "retry": {
      "cols": [
       "Нужны запятые (и так ясно, о ком речь)",
       "Без запятых (показывает, о ком речь)"
      ],
      "why": "Директор, Байкал, Ночь костров — и так понятны, уточнение в запятых. «Люди, которые живут рядом», «песня, которую мы пели», «открытка, которую прислала бабушка» — без уточнения непонятно, какие именно.",
      "cards": [
       {
        "t": "Our head teacher who loves music organised the school concert.",
        "c": 0,
        "why": "Директор в школе один — уточнение дополнительное: Our head teacher*,* who loves music*,* …"
       },
       {
        "t": "Lake Baikal which is very deep freezes in winter.",
        "c": 0,
        "why": "Байкал один — уточнение дополнительное: Lake Baikal*,* which is very deep*,* …"
       },
       {
        "t": "Bonfire Night which is on 5th November is celebrated with fireworks.",
        "c": 0,
        "why": "Праздник один — уточнение дополнительное: Bonfire Night*,* which is on 5th November*,* …"
       },
       {
        "t": "The people who live next door have a big party every summer.",
        "c": 1,
        "why": "Какие люди? Те, что живут рядом. Без уточнения непонятно — запятые не нужны."
       },
       {
        "t": "The song that we sang at the party was by The Beatles.",
        "c": 1,
        "why": "Какая песня? Та, что мы пели. Уточнение нужное — без запятых (и that можно)."
       },
       {
        "t": "I've lost the card which Grandma sent me.",
        "c": 1,
        "why": "Какая открытка? Та, что прислала бабушка. Уточнение нужное — без запятых."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши связку",
   "hint": "После предлога: о людях — whom, о предметах — which (не that, не who). Про всю мысль — «, which» (не what).",
   "items": [
    {
     "q": "The family with ___ we celebrated Christmas lives in Scotland.",
     "answers": [
      "whom"
     ],
     "why": "После предлога *with* о людях — *whom*.",
     "wrong": [
      {
       "a": [
        "that"
       ],
       "why": "После предлога that не ставят: with *whom*."
      },
      {
       "a": [
        "who"
       ],
       "why": "Сразу после предлога — *whom*, а не who."
      },
      {
       "a": [
        "which"
       ],
       "why": "*which* — о предметах, а семья здесь — люди: with *whom*."
      }
     ],
     "other": "Одно слово — связка о людях после предлога.",
     "retry": {
      "q": "The girl to ___ I gave my invitation didn't come to the party.",
      "answers": [
       "whom"
      ],
      "why": "После предлога *to* о человеке — *whom*.",
      "wrong": [
       {
        "a": [
         "that"
        ],
        "why": "После предлога that не ставят: to *whom*."
       },
       {
        "a": [
         "who"
        ],
        "why": "Сразу после предлога — *whom*, а не who."
       },
       {
        "a": [
         "which"
        ],
        "why": "*which* — о предметах, а девочка — человек: to *whom*."
       }
      ],
      "other": "Одно слово — связка о людях после предлога."
     }
    },
    {
     "q": "The hall in ___ the party was held looked amazing.",
     "answers": [
      "which"
     ],
     "why": "После предлога *in* о предмете или месте — *which*.",
     "wrong": [
      {
       "a": [
        "that"
       ],
       "why": "После предлога that не ставят: in *which*."
      },
      {
       "a": [
        "where"
       ],
       "why": "*where* уже значит «в котором» — с предлогом in его не ставят. Здесь нужно in *which*."
      },
      {
       "a": [
        "whom"
       ],
       "why": "*whom* — о людях, а зал — место: in *which*."
      }
     ],
     "other": "Одно слово — связка о предметах после предлога.",
     "retry": {
      "q": "The table on ___ we put the presents suddenly broke!",
      "answers": [
       "which"
      ],
      "why": "После предлога *on* о предмете — *which*.",
      "wrong": [
       {
        "a": [
         "that"
        ],
        "why": "После предлога that не ставят: on *which*."
       },
       {
        "a": [
         "whom"
        ],
        "why": "*whom* — о людях, а стол — предмет: on *which*."
       },
       {
        "a": [
         "where"
        ],
        "why": "*where* с предлогом on не ставят: on *which*."
       }
      ],
      "other": "Одно слово — связка о предметах после предлога."
     }
    },
    {
     "q": "Everyone forgot their costumes, ___ was really funny.",
     "answers": [
      "which"
     ],
     "why": "*which* относится ко всей мысли: «все забыли костюмы — и это было смешно».",
     "wrong": [
      {
       "a": [
        "what"
       ],
       "why": "*what* так не используют. Про всю мысль — *, which*."
      },
      {
       "a": [
        "that"
       ],
       "why": "После запятой that не ставят: *which*."
      },
      {
       "a": [
        "it"
       ],
       "why": "С *it* получится два предложения без союза. Чтобы связать их в одно, нужно *which*."
      }
     ],
     "other": "Одно слово — связка про всю мысль.",
     "retry": {
      "q": "My cousins came from Canada for my birthday, ___ made me very happy.",
      "answers": [
       "which"
      ],
      "why": "*which* относится ко всей мысли: «двоюродные братья приехали — и это меня обрадовало».",
      "wrong": [
       {
        "a": [
         "what"
        ],
        "why": "*what* так не используют. Про всю мысль — *, which*."
       },
       {
        "a": [
         "that"
        ],
        "why": "После запятой that не ставят: *which*."
       },
       {
        "a": [
         "who"
        ],
        "why": "*who* относилось бы к людям (cousins), а обрадовал меня сам их приезд — вся мысль: *which*."
       }
      ],
      "other": "Одно слово — связка про всю мысль."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Фото со свадьбы",
   "hint": "Человек и так понятен — «, who». Про всю мысль — «, which». Уточнение без запятых показывает, о ком речь.",
   "items": [
    {
     "names": [
      "Sophie",
      "Dan"
     ],
     "scene": "Софи показывает Дэну фото со свадьбы тёти.",
     "lines": [
      {
       "who": 0,
       "t": "Look at this photo from my aunt's wedding!"
      },
      {
       "who": 1,
       "t": "Nice! Who's the man in the grey suit?"
      },
      {
       "who": 0,
       "t": "That's my uncle Jack, ___ is the groom's brother.",
       "opts": [
        {
         "t": "who",
         "ok": true,
         "why": "Дядя Джек и так понятен, уточнение после запятой. О человеке — *who*."
        },
        {
         "t": "that",
         "why": "После запятой that не ставят: *who*."
        },
        {
         "t": "which",
         "why": "*which* — о предметах, а дядя — человек: *who*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And the woman ___ is holding the flowers?",
       "opts": [
        {
         "t": "who",
         "ok": true,
         "why": "Уточнение показывает, какая женщина, — без запятой. О человеке — *who*."
        },
        {
         "t": "which",
         "why": "*which* — о предметах. О человеке — *who*."
        },
        {
         "t": "whose",
         "why": "*whose* — «чей». А здесь «которая держит цветы» — *who*."
        }
       ]
      },
      {
       "who": 0,
       "t": "She's the bride's best friend. And the band played until 2 am, ___ the neighbours didn't like at all.",
       "opts": [
        {
         "t": "which",
         "ok": true,
         "why": "*which* — про всю мысль: «группа играла до двух ночи — и это не понравилось соседям»."
        },
        {
         "t": "what",
         "why": "*what* так не используют. Про всю мысль — *, which*."
        },
        {
         "t": "that",
         "why": "После запятой that не ставят: *which*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Where was the party?"
      },
      {
       "who": 0,
       "t": "In an old castle, ___ my aunt booked a year ago.",
       "opts": [
        {
         "t": "which",
         "ok": true,
         "why": "Замок — предмет, уточнение после запятой: *which* («который тётя заказала»)."
        },
        {
         "t": "that",
         "why": "После запятой that не ставят: *which*."
        },
        {
         "t": "where",
         "why": "*where* — «где». А здесь «который тётя заказала» (заказала что? замок) — нужно *which*."
        }
       ]
      }
     ],
     "why": "my uncle Jack, who… — дядя и так понятен; the woman who is holding… — уточнение показывает, какая женщина; …, which the neighbours didn't like — про всю мысль; an old castle, which my aunt booked — замок, который тётя заказала.",
     "retry": {
      "names": [
       "Mia",
       "Oliver"
      ],
      "scene": "Мия рассказывает Оливеру, как ходила на праздник китайского Нового года в Лондоне.",
      "lines": [
       {
        "who": 0,
        "t": "We went to the Chinese New Year parade in London last Sunday."
       },
       {
        "who": 1,
        "t": "Cool! Did you go with your parents?"
       },
       {
        "who": 0,
        "t": "No, with my neighbour Mrs Lee, ___ was born in Beijing.",
        "opts": [
         {
          "t": "who",
          "ok": true,
          "why": "Миссис Ли и так понятна, уточнение после запятой. О человеке — *who*."
         },
         {
          "t": "that",
          "why": "После запятой that не ставят: *who*."
         },
         {
          "t": "which",
          "why": "*which* — о предметах, а миссис Ли — человек: *who*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Was it crowded?"
       },
       {
        "who": 0,
        "t": "Very! The street ___ the dragons danced was full of people.",
        "opts": [
         {
          "t": "where",
          "ok": true,
          "why": "Уточнение показывает, какая улица, — без запятых. О месте — *where* («где танцевали драконы»)."
         },
         {
          "t": "which",
          "why": "*which* без предлога здесь не подходит: танцевали *на* улице — нужно where (или on which)."
         },
         {
          "t": "who",
          "why": "*who* — о людях, а улица — место: *where*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And the weather?"
       },
       {
        "who": 0,
        "t": "It rained all afternoon, ___ didn't stop anyone from dancing.",
        "opts": [
         {
          "t": "which",
          "ok": true,
          "why": "*which* — про всю мысль: «дождь шёл до самого вечера — и это никому не помешало»."
         },
         {
          "t": "what",
          "why": "*what* так не используют. Про всю мысль — *, which*."
         },
         {
          "t": "that",
          "why": "После запятой that не ставят: *which*."
         }
        ]
       }
      ],
      "why": "my neighbour Mrs Lee, who… — соседка и так понятна; the street where… — уточнение показывает, какая улица; …, which didn't stop anyone — про всю мысль."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Which про всю мысль",
   "hint": "Спроси себя: «что именно?» Если ответ — целое событие (приехали, съел половину торта), which относится ко всей мысли. Если один предмет (торт, салют) — к этому слову.",
   "items": [
    {
     "task": "Нажми на каждое which, которое относится ко всей мысли (= «что»), а не к одному слову.",
     "text": "My cousins from Canada came for my birthday, which made me really happy. They brought a cake which looked like a castle. My little brother ate half of it, which was really funny. Then we watched the fireworks, which lit up the whole sky.",
     "ok": [
      8,
      29
     ],
     "notes": {
      "17": "*a cake which looked like a castle* — «торт, который был похож на замок»: which относится к слову cake.",
      "38": "*the fireworks, which lit up the whole sky* — «салют, который осветил небо»: which относится к слову fireworks."
     },
     "why": "Ко всей мысли: «приехали на мой день рождения — что меня обрадовало», «брат съел половину — что было смешно». А «торт, который был похож на замок» и «салют, который осветил небо» — про один предмет.",
     "retry": {
      "task": "Нажми на каждое which, которое относится ко всей мысли (= «что»), а не к одному слову.",
      "text": "Our school had a talent show on Friday and I won first prize, which I didn't expect at all. Anna sang a song which she wrote herself. Then the lights went out, which made everyone laugh. Luckily, Mr Brown fixed them in a minute.",
      "ok": [
       13,
       32
      ],
      "notes": {
       "23": "*a song which she wrote herself* — «песня, которую она написала»: which относится к слову song."
      },
      "why": "Ко всей мысли: «я выиграл первый приз — чего я совсем не ожидал», «погас свет — что всех рассмешило». А «песня, которую она сама написала» — про одно слово song."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После запятой — who / which, не that. После предлога — whom / which, не that. Про всю мысль — which, не what.",
   "items": [
    {
     "s": "My grandmother, that is 80, still dances at every family party.",
     "bad": 2,
     "fix": [
      "who"
     ],
     "why": "После запятой that не ставят. О человеке — *who*: My grandmother, *who* is 80, …",
     "wrong": [
      {
       "a": [
        "which"
       ],
       "why": "*which* — о предметах, а бабушка — человек: *who*."
      }
     ],
     "retry": {
      "s": "Our new neighbours, that moved in last week, invited us to a barbecue.",
      "bad": 3,
      "fix": [
       "who"
      ],
      "why": "После запятой that не ставят. О людях — *who*: Our new neighbours, *who* moved in…",
      "wrong": [
       {
        "a": [
         "which"
        ],
        "why": "*which* — о предметах, а соседи — люди: *who*."
       }
      ]
     }
    },
    {
     "s": "The village in that I spent the holidays has a famous summer fair.",
     "bad": 3,
     "fix": [
      "which"
     ],
     "why": "После предлога that не ставят: in *which*.",
     "wrong": [
      {
       "a": [
        "where"
       ],
       "why": "*where* с предлогом in не ставят. Оставляем in и меняем that на *which*."
      },
      {
       "a": [
        "whom"
       ],
       "why": "*whom* — о людях, а деревня — место: in *which*."
      }
     ],
     "pick": {
      "2": "*in* на месте: провели каникулы *в* деревне. Ошибка — в связке после него."
     },
     "retry": {
      "s": "The person to that I sent the card never replied.",
      "bad": 3,
      "fix": [
       "whom"
      ],
      "why": "После предлога that не ставят. О человеке — *whom*: to *whom*.",
      "wrong": [
       {
        "a": [
         "who"
        ],
        "why": "Сразу после предлога — *whom*, а не who."
       },
       {
        "a": [
         "which"
        ],
        "why": "*which* — о предметах, а здесь человек: to *whom*."
       }
      ],
      "pick": {
       "2": "*to* на месте: отправил открытку *кому*. Ошибка — в связке после него."
      }
     }
    },
    {
     "s": "Max lost the tickets, what ruined our evening.",
     "bad": 4,
     "fix": [
      "which"
     ],
     "why": "Про всю мысль — *, which*: Max lost the tickets, *which* ruined our evening.",
     "wrong": [
      {
       "a": [
        "that"
       ],
       "why": "После запятой that не ставят: *which*."
      }
     ],
     "retry": {
      "s": "It snowed on Christmas Day, what made the children happy.",
      "bad": 5,
      "fix": [
       "which"
      ],
      "why": "Про всю мысль — *, which*: It snowed on Christmas Day, *which* made the children happy.",
      "wrong": [
       {
        "a": [
         "that"
        ],
        "why": "После запятой that не ставят: *which*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини в одно предложение",
   "hint": "Про всю мысль — «, which». Уточнение про того, кто и так понятен, — в запятых: «, who … ,» / «, which … ,».",
   "items": [
    {
     "src": "The parade started an hour late. This annoyed the tourists.",
     "task": "Соедини с помощью which.",
     "answers": [
      "The parade started an hour late, which annoyed the tourists."
     ],
     "why": "*This* — вся первая мысль. Заменяем его на *, which*: …, which annoyed the tourists.",
     "wrong": [
      {
       "a": [
        "The parade started an hour late, that annoyed the tourists."
       ],
       "why": "После запятой that не ставят: *which*."
      },
      {
       "a": [
        "The parade started an hour late, what annoyed the tourists."
       ],
       "why": "*what* так не используют. Про всю мысль — *which*."
      }
     ],
     "other": "Первое предложение без изменений, потом «, which annoyed the tourists».",
     "retry": {
      "src": "We won the dance competition. This surprised everyone.",
      "task": "Соедини с помощью which.",
      "answers": [
       "We won the dance competition, which surprised everyone."
      ],
      "why": "*This* — вся первая мысль. Заменяем его на *, which*: …, which surprised everyone.",
      "wrong": [
       {
        "a": [
         "We won the dance competition, that surprised everyone."
        ],
        "why": "После запятой that не ставят: *which*."
       },
       {
        "a": [
         "We won the dance competition, what surprised everyone."
        ],
        "why": "*what* так не используют. Про всю мысль — *which*."
       }
      ],
      "other": "Первое предложение без изменений, потом «, which surprised everyone»."
     }
    },
    {
     "src": "My aunt Lucy lives in Spain. She sends us a card every Christmas.",
     "task": "Соедини в одно предложение. Начни с *My aunt Lucy, who…*",
     "answers": [
      "My aunt Lucy, who lives in Spain, sends us a card every Christmas.",
      "My aunt Lucy, who sends us a card every Christmas, lives in Spain."
     ],
     "why": "Тётя Люси и так понятна — уточнение в запятых: My aunt Lucy, *who lives in Spain*, sends…",
     "wrong": [
      {
       "a": [
        "My aunt Lucy, that lives in Spain, sends us a card every Christmas."
       ],
       "why": "После запятой that не ставят: *who*."
      },
      {
       "a": [
        "My aunt Lucy, who lives in Spain, she sends us a card every Christmas."
       ],
       "why": "*she* лишнее: who уже заменило её. Убери she."
      }
     ],
     "other": "My aunt Lucy, who lives in Spain, … — дальше вторая часть без she.",
     "retry": {
      "src": "The Notting Hill Carnival takes place in August. It attracts thousands of visitors.",
      "task": "Соедини в одно предложение. Начни с *The Notting Hill Carnival, which…*",
      "answers": [
       "The Notting Hill Carnival, which takes place in August, attracts thousands of visitors.",
       "The Notting Hill Carnival, which attracts thousands of visitors, takes place in August."
      ],
      "why": "Карнавал один — уточнение в запятых: The Notting Hill Carnival, *which takes place in August*, attracts…",
      "wrong": [
       {
        "a": [
         "The Notting Hill Carnival, that takes place in August, attracts thousands of visitors."
        ],
        "why": "После запятой that не ставят: *which*."
       },
       {
        "a": [
         "The Notting Hill Carnival, which takes place in August, it attracts thousands of visitors."
        ],
        "why": "*it* лишнее: which уже заменило его. Убери it."
       }
      ],
      "other": "The Notting Hill Carnival, which takes place in August, … — дальше вторая часть без it."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Где можно that?",
   "hint": "that можно только в уточнении без запятых и не сразу после предлога.",
   "items": [
    {
     "q": "В каком предложении вместо who / which можно поставить that?",
     "why": "that бывает только в уточнении без запятых и не после предлога.",
     "cards": [
      {
       "t": "The costume which I made is on the chair.",
       "ok": true,
       "why": "Уточнение без запятых (какой костюм? тот, что я сделал) — that можно: The costume *that* I made…"
      },
      {
       "t": "My brother Sam, who is 12, loves Halloween.",
       "why": "Здесь запятые — после запятой that нельзя."
      },
      {
       "t": "We sang carols, which was fun.",
       "why": "which про всю мысль, после запятой — that нельзя."
      },
      {
       "t": "The man to whom I spoke was kind.",
       "why": "Сразу после предлога that нельзя: to *whom*."
      },
      {
       "t": "Red Square, which is in Moscow, was full of people.",
       "why": "Здесь запятые — после запятой that нельзя."
      }
     ],
     "retry": {
      "q": "В каком предложении вместо who / which можно поставить that?",
      "why": "that бывает только в уточнении без запятых и не после предлога.",
      "cards": [
       {
        "t": "The girl who sang at the party is my cousin.",
        "ok": true,
        "why": "Уточнение без запятых (какая девочка? та, что пела) — that можно: The girl *that* sang…"
       },
       {
        "t": "Our head teacher, who loves music, played the piano.",
        "why": "Здесь запятые — после запятой that нельзя."
       },
       {
        "t": "The hotel in which we stayed was near the beach.",
        "why": "Сразу после предлога that нельзя: in *which*."
       },
       {
        "t": "It snowed all night, which was great for skiing.",
        "why": "which про всю мысль, после запятой — that нельзя."
       },
       {
        "t": "London, which is the capital of the UK, has many festivals.",
        "why": "Здесь запятые — после запятой that нельзя."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Уточнение про того, кто и так понятен, — сразу после него, в запятых. Связка — who / which, не that и не what.",
   "items": [
    {
     "ru": "Моя тётя Мэри, которая живёт в Лондоне, прислала мне подарок.",
     "words": [
      "My",
      "aunt",
      "Mary,",
      "who",
      "lives",
      "in",
      "London,",
      "sent",
      "me",
      "a",
      "present"
     ],
     "extra": [
      "that"
     ],
     "extraWhy": {
      "that": "После запятой that не ставят — нужно *who*."
     },
     "answer": "My aunt Mary, who lives in London, sent me a present.",
     "why": "Тётя Мэри и так понятна — уточнение в запятых сразу после неё: My aunt Mary, *who lives in London*, sent me a present.",
     "wrong": [
      {
       "a": "My aunt Mary sent me a present, who lives in London.",
       "why": "Уточнение стоит сразу после того, о ком оно: My aunt Mary, who lives in London, …"
      }
     ],
     "other": "Начни с My aunt Mary, who …",
     "retry": {
      "ru": "Мой дедушка, которому 70 лет, всё ещё катается на коньках.",
      "words": [
       "My",
       "grandfather,",
       "who",
       "is",
       "70,",
       "still",
       "goes",
       "ice",
       "skating"
      ],
      "extra": [
       "that"
      ],
      "extraWhy": {
       "that": "После запятой that не ставят — нужно *who*."
      },
      "answer": "My grandfather, who is 70, still goes ice skating.",
      "why": "Дедушка и так понятен — уточнение в запятых сразу после него: My grandfather, *who is 70*, still goes ice skating.",
      "wrong": [
       {
        "a": "My grandfather still goes ice skating, who is 70.",
        "why": "Уточнение стоит сразу после того, о ком оно: My grandfather, who is 70, …"
       }
      ],
      "other": "Начни с My grandfather, who …"
     }
    },
    {
     "ru": "Мы опоздали на поезд, что испортило всю поездку.",
     "words": [
      "We",
      "missed",
      "the",
      "train,",
      "which",
      "spoiled",
      "the",
      "whole",
      "trip"
     ],
     "extra": [
      "what"
     ],
     "extraWhy": {
      "what": "*what* так не используют. Про всю мысль — *, which*."
     },
     "answer": "We missed the train, which spoiled the whole trip.",
     "why": "*which* после запятой относится ко всей мысли: «опоздали на поезд — и это испортило поездку».",
     "other": "Начни с We missed the train, which …",
     "retry": {
      "ru": "Музыка была слишком громкой, что раздражало наших соседей.",
      "words": [
       "The",
       "music",
       "was",
       "too",
       "loud,",
       "which",
       "annoyed",
       "our",
       "neighbours"
      ],
      "extra": [
       "what"
      ],
      "extraWhy": {
       "what": "*what* так не используют. Про всю мысль — *, which*."
      },
      "answer": "The music was too loud, which annoyed our neighbours.",
      "why": "*which* после запятой относится ко всей мысли: «музыка была громкой — и это раздражало соседей».",
      "other": "Начни с The music was too loud, which …"
     }
    }
   ]
  }
 ]
};
