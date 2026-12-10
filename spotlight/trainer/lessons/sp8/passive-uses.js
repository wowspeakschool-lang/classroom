/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-passive-uses",
 "grade": 8,
 "group": "10+",
 "module": "Module 4 · Be Yourself",
 "topic": "Passive Voice",
 "title": "Зачем пассив: новости, by … himself, Mistakes were made, Visitors are asked",
 "memo": {
  "rule": "Пассив (*be + V3*) выбираем, когда важнее, *что случилось*, а не кто это сделал. А ещё — чтобы *вежливо* попросить, *не назвать виновного* или, наоборот, *выделить исполнителя* через {p:by}.",
  "table": {
   "head": [
    "",
    "Пример",
    "Зачем пассив"
   ],
   "rows": [
    [
     "*Новость, реклама, инструкция*",
     "A new park {b:was opened} yesterday.\nВчера открыли новый парк.",
     "важно, *что* случилось, а не кто"
    ],
    [
     "*Выделяем исполнителя*",
     "The dress {b:was designed} {p:by} Coco Chanel {p:herself}.\nЭто платье придумала сама Коко Шанель.",
     "кто сделал — в конце, после *by*: на нём ударение"
    ],
    [
     "*Не называем виновного*",
     "Mistakes {b:were made}.\nБыли допущены ошибки.",
     "не говорим, *кто* виноват"
    ],
    [
     "*Вежливо, официально*",
     "Visitors {b:are asked} not to touch the exhibits.\nПосетителей просят не трогать экспонаты.",
     "объявления, правила, письма"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "The dress was designed from Coco Chanel.",
    "good": "The dress was designed by Coco Chanel.",
    "why": "Кто сделал — после *by*, а не from."
   },
   {
    "bad": "Visitors are ask not to take photos.",
    "good": "Visitors are asked not to take photos.",
    "why": "После am/is/are/was/were — третья форма: *asked*."
   },
   {
    "bad": "Mum, your vase was broken by me.",
    "good": "Mum, your vase was broken.",
    "why": "Хочешь не называть виновного — *by …* не добавляй."
   }
  ],
  "remember": "Пассив = {b:be} + {o:V3}: {b:is} {o:made}, {b:was} {o:opened}, {b:are} {o:asked}. Исполнителя называем через {p:by} — только когда он *важен*.",
  "note": "*himself, herself* после имени — «сам, сама»: by the president himself — сам президент.",
  "examples": [
   {
    "en": "Our T-shirts are made from organic cotton.",
    "ru": "Наши футболки сделаны из органического хлопка."
   },
   {
    "en": "This song was written by the singer herself.",
    "ru": "Эту песню написала сама певица."
   },
   {
    "en": "I'm afraid your bike was damaged.",
    "ru": "Боюсь, твой велосипед повредили."
   },
   {
    "en": "Passengers are requested to keep their bags with them.",
    "ru": "Пассажиров просят держать багаж при себе."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Зачем здесь пассив?",
   "hint": "Новость — важно событие. *by … himself/herself* — выделяем исполнителя. «Боюсь, …» и никто не назван — скрываем виновного. «Посетителей / пассажиров просят …» — вежливое объявление.",
   "items": [
    {
     "pairs": [
      {
       "l": "A new bridge was opened in the city yesterday.",
       "r": "Новость: важно, что случилось",
       "why": "Новость: главное — открыли мост. Кто именно открыл, неважно."
      },
      {
       "l": "This song was written by the singer herself.",
       "r": "Важно, кто сделал (by …)",
       "why": "*by the singer herself* — «сама певица»: на исполнителе ударение."
      },
      {
       "l": "Mum, I'm afraid your favourite cup was broken this morning.",
       "r": "Не хотим называть виновного",
       "why": "Ребёнок не говорит, *кто* разбил чашку, — скорее всего, сам."
      },
      {
       "l": "Guests are kindly asked to switch off their phones.",
       "r": "Вежливое официальное объявление",
       "why": "Вежливая официальная просьба: «Гостей любезно просят …»"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "A new sports centre was opened in our town last week.",
        "r": "Новость: важно, что случилось",
        "why": "Новость: главное — открыли спортивный центр."
       },
       {
        "l": "The opening speech was given by the mayor himself.",
        "r": "Важно, кто сделал (by …)",
        "why": "*by the mayor himself* — «сам мэр»: выделяем исполнителя."
       },
       {
        "l": "Dad, I think the window was broken during the game.",
        "r": "Не хотим называть виновного",
        "why": "Мальчик не называет, *кто* разбил окно."
       },
       {
        "l": "Passengers are requested to keep their bags with them.",
        "r": "Вежливое официальное объявление",
        "why": "Официальное объявление: «Пассажиров просят …»"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Что сказать в этой ситуации?",
   "hint": "Подумай, *зачем* здесь пассив: важно событие, нужно вежливо попросить, скрыть виновного или выделить исполнителя. Пассив = be + V3.",
   "items": [
    {
     "q": "Объявление в музее. Как написать вежливо и официально?",
     "opts": [
      {
       "t": "Visitors are asked not to take photos.",
       "ok": true,
       "why": "Официальная просьба — пассив: *are asked* — «посетителей просят»."
      },
      {
       "t": "Visitors ask not to take photos.",
       "why": "Без *are* получается «Посетители просят» — будто просят сами посетители. Нужно *are asked*."
      },
      {
       "t": "Visitors are ask not to take photos.",
       "why": "После *are* нужна третья форма: *asked*, а не ask."
      }
     ],
     "retry": {
      "q": "Объявление в аэропорту. Как написать вежливо и официально?",
      "opts": [
       {
        "t": "Passengers are requested to stay in their seats.",
        "ok": true,
        "why": "Официальная просьба — пассив: *are requested* — «пассажиров просят»."
       },
       {
        "t": "Passengers request to stay in their seats.",
        "why": "Без *are* получается «Пассажиры просят» — будто просят сами пассажиры. Нужно *are requested*."
       },
       {
        "t": "Passengers are request to stay in their seats.",
        "why": "После *are* нужна третья форма: *requested*."
       }
      ]
     }
    },
    {
     "q": "Ты разбил вазу и не хочешь признаваться. Что скажешь маме?",
     "opts": [
      {
       "t": "Mum, your vase was broken.",
       "ok": true,
       "why": "Пассив без *by* — никто не назван, виновный скрыт."
      },
      {
       "t": "Mum, I broke your vase.",
       "why": "Так ты сразу признаёшься. Чтобы не называть виновного, нужен пассив: *Your vase was broken.*"
      },
      {
       "t": "Mum, your vase was broken by me.",
       "why": "*by me* — сразу видно, кто виноват. Скрыть виновного — значит не добавлять by."
      }
     ],
     "retry": {
      "q": "Ты потерял книгу друга и не хочешь говорить прямо. Что скажешь?",
      "opts": [
       {
        "t": "I'm afraid your book was lost.",
        "ok": true,
        "why": "Пассив без *by* — не говоришь, кто потерял."
       },
       {
        "t": "I'm afraid I lost your book.",
        "why": "Так ты прямо признаёшься. Чтобы не называть виновного, нужен пассив: *Your book was lost.*"
       },
       {
        "t": "I'm afraid your book was lost by me.",
        "why": "*by me* выдаёт виновного. Если хочешь его скрыть, by не нужен."
       }
      ]
     }
    },
    {
     "q": "Хочешь подчеркнуть, что платье сшила *сама* известная дизайнер. Как сказать?",
     "opts": [
      {
       "t": "This dress was made by the designer herself.",
       "ok": true,
       "why": "*by the designer herself* — «сама дизайнер»: исполнитель выделен."
      },
      {
       "t": "This dress was made from the designer herself.",
       "why": "*from* — «из чего» (из хлопка, из шёлка). Кто сделал — *by*."
      },
      {
       "t": "This dress was made.",
       "why": "Тогда непонятно, кто сшил. А мы хотим это подчеркнуть — нужно *by the designer herself*."
      }
     ],
     "retry": {
      "q": "Хочешь подчеркнуть, что торт испёк *сам* шеф-повар. Как сказать?",
      "opts": [
       {
        "t": "This cake was baked by the chef himself.",
        "ok": true,
        "why": "*by the chef himself* — «сам шеф-повар»: исполнитель выделен."
       },
       {
        "t": "This cake was baked from the chef himself.",
        "why": "*from* — «из чего». Кто сделал — *by*."
       },
       {
        "t": "This cake was baked.",
        "why": "Тогда непонятно, кто испёк. А мы хотим это подчеркнуть — нужно *by the chef himself*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди пассив в новостях",
   "hint": "Пассив — это *be* (is, are, was, were) + третья форма глагола. Нажимай на третью форму.",
   "items": [
    {
     "task": "Нажми на все глаголы в третьей форме, которые стоят после is / are / was / were.",
     "text": "A new eco-fashion shop was opened in our town yesterday. All the clothes are made from recycled materials. The shop was designed by a famous young designer. Customers are kindly asked to bring their own bags.",
     "ok": [
      5,
      14,
      21,
      30
     ],
     "notes": {
      "32": "*bring* — обычный глагол после to, это не пассив.",
      "16": "*recycled* — «переработанные», описывает материалы; перед ним нет is / are / was / were.",
      "29": "*kindly* — «любезно», это не глагол."
     },
     "why": "Пассив: was opened, are made, was designed, are asked. Новость, реклама и вежливая просьба — всё в пассиве.",
     "retry": {
      "task": "Нажми на все глаголы в третьей форме, которые стоят после is / are / was / were.",
      "text": "A charity fashion show was held at our school last Friday. The dresses were made by the students themselves. The show was opened by the head teacher. Visitors are asked to give money to the local hospital.",
      "ok": [
       5,
       14,
       22,
       29
      ],
      "notes": {
       "31": "*give* — обычный глагол после to, это не пассив.",
       "35": "*local* — «местная», это не глагол."
      },
      "why": "Пассив: was held, were made, was opened, are asked."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в пассиве",
   "hint": "Пассив = *am/is/are* или *was/were* + V3. Один предмет — is/was, много — are/were. Сейчас, всегда — is/are; в прошлом — was/were.",
   "items": [
    {
     "q": "Our school T-shirts ___ (make) from organic cotton. Buy one today!",
     "answers": [
      "are made"
     ],
     "why": "Реклама: важен товар. T-shirts — много, сейчас: *are made*.",
     "wrong": [
      {
       "a": [
        "made"
       ],
       "why": "Без *are* получится «футболки сделали» — будто они сами что-то сделали. Нужно *are made*."
      },
      {
       "a": [
        "are make",
        "are maked"
       ],
       "why": "После are — третья форма: make – made – *made*."
      },
      {
       "a": [
        "is made"
       ],
       "why": "T-shirts — их много, поэтому *are*, а не is."
      }
     ],
     "other": "Две части: are + третья форма make.",
     "retry": {
      "q": "This jacket ___ (make) from recycled plastic bottles. Buy one today!",
      "answers": [
       "is made"
      ],
      "why": "Реклама: важен товар. Jacket — один, сейчас: *is made*.",
      "wrong": [
       {
        "a": [
         "made"
        ],
        "why": "Без *is* получится «куртка сделала». Нужно *is made*."
       },
       {
        "a": [
         "is make",
         "is maked"
        ],
        "why": "После is — третья форма: *made*."
       },
       {
        "a": [
         "are made"
        ],
        "why": "Jacket — одна куртка, поэтому *is*."
       }
      ],
      "other": "Две части: is + третья форма make."
     }
    },
    {
     "q": "The new museum ___ (open) by the President himself last Friday.",
     "answers": [
      "was opened"
     ],
     "why": "Выделяем исполнителя: *by the President himself*. Last Friday — прошлое, museum — один: *was opened*.",
     "wrong": [
      {
       "a": [
        "opened"
       ],
       "why": "Без *was* это не пассив. Музей открыли (сам президент) — *was opened*."
      },
      {
       "a": [
        "is opened"
       ],
       "why": "*last Friday* — это прошлое, нужно *was*."
      },
      {
       "a": [
        "were opened"
       ],
       "why": "Museum — один, поэтому *was*, а не were."
      }
     ],
     "other": "Две части: was + третья форма open.",
     "retry": {
      "q": "The song ___ (write) by the singer herself in 2020.",
      "answers": [
       "was written"
      ],
      "why": "Выделяем исполнителя: *by the singer herself*. 2020 — прошлое, song — одна: *was written*.",
      "wrong": [
       {
        "a": [
         "was wrote"
        ],
        "why": "*wrote* — вторая форма. После was нужна третья: write – wrote – *written*."
       },
       {
        "a": [
         "is written"
        ],
        "why": "*in 2020* — это прошлое, нужно *was*."
       },
       {
        "a": [
         "wrote"
        ],
        "why": "Песня ничего не писала — её написали: *was written*."
       }
      ],
      "other": "Две части: was + третья форма write."
     }
    },
    {
     "q": "Students ___ (ask) to leave their bags in the cloakroom.",
     "answers": [
      "are asked"
     ],
     "why": "Вежливое правило — пассив: «учеников просят». Students — много: *are asked*.",
     "wrong": [
      {
       "a": [
        "asked"
       ],
       "why": "*Students asked* — «ученики спросили». А их самих просят: *are asked*."
      },
      {
       "a": [
        "is asked"
       ],
       "why": "Students — их много, поэтому *are*."
      },
      {
       "a": [
        "are ask"
       ],
       "why": "После are — третья форма: *asked*."
      }
     ],
     "other": "Две части: are + третья форма ask.",
     "retry": {
      "q": "Passengers ___ (request) to show their tickets.",
      "answers": [
       "are requested"
      ],
      "why": "Официальное объявление — пассив: «пассажиров просят». Passengers — много: *are requested*.",
      "wrong": [
       {
        "a": [
         "requested"
        ],
        "why": "*Passengers requested* — «пассажиры попросили». А их самих просят: *are requested*."
       },
       {
        "a": [
         "is requested"
        ],
        "why": "Passengers — их много, поэтому *are*."
       },
       {
        "a": [
         "are request"
        ],
        "why": "После are — третья форма: *requested*."
       }
      ],
      "other": "Две части: are + третья форма request."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Кто испортил свитер?",
   "hint": "Бен не хочет называть виновного — значит, пассив без by. Ошибок много — were, одна вещь — was. После was/were — третья форма.",
   "items": [
    {
     "names": [
      "Kate",
      "Ben"
     ],
     "scene": "Кейт нашла пятно на своём новом свитере. Её брат Бен явно что-то знает.",
     "lines": [
      {
       "who": 0,
       "t": "Ben! What happened to my new white jumper?"
      },
      {
       "who": 1,
       "t": "Er... I'm afraid some juice ___ on it.",
       "opts": [
        {
         "t": "was spilt",
         "ok": true,
         "why": "Пассив *was spilt* — «сок пролили», а кто — не сказано. Бен скрывает виновного."
        },
        {
         "t": "were spilt",
         "why": "Juice — сок, его не посчитать, поэтому *was*, а не were."
        },
        {
         "t": "was spill",
         "why": "После was — третья форма: spill – spilt – *spilt*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Spilt? By whom?"
      },
      {
       "who": 1,
       "t": "Well... some mistakes ___. Sorry!",
       "opts": [
        {
         "t": "were made",
         "ok": true,
         "why": "Mistakes — их много: *were made*. Классическая фраза, чтобы не называть виновного."
        },
        {
         "t": "was made",
         "why": "Mistakes — много, поэтому *were*, а не was."
        },
        {
         "t": "made",
         "why": "*Mistakes made* — без were это не предложение. Нужно *were made*."
        }
       ]
      },
      {
       "who": 0,
       "t": "This jumper ___ by Grandma herself, you know!",
       "opts": [
        {
         "t": "was knitted",
         "ok": true,
         "why": "*was knitted by Grandma herself* — «связала сама бабушка»: Кейт выделяет, кто это сделал."
        },
        {
         "t": "knitted",
         "why": "*This jumper knitted* — «свитер вязал»? Свитер ничего не делал, его связали: *was knitted*."
        },
        {
         "t": "is knitted",
         "why": "Бабушка связала его раньше — прошлое: *was knitted*."
        }
       ]
      }
     ],
     "why": "Бен говорит пассивом, чтобы не называть себя: was spilt, were made. А Кейт выделяет исполнителя: by Grandma herself.",
     "retry": {
      "names": [
       "Dad",
       "Tom"
      ],
      "scene": "Папа видит в саду стекло. Том явно что-то знает.",
      "lines": [
       {
        "who": 0,
        "t": "Tom, why is there broken glass all over the garden?"
       },
       {
        "who": 1,
        "t": "Oh... the greenhouse window ___ this morning.",
        "opts": [
         {
          "t": "was broken",
          "ok": true,
          "why": "Пассив *was broken* — «окно разбили», а кто — не сказано. Том скрывает виновного."
         },
         {
          "t": "was broke",
          "why": "После was — третья форма: break – broke – *broken*."
         },
         {
          "t": "were broken",
          "why": "Window — одно окно, поэтому *was*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Was it broken by your football, by any chance?"
       },
       {
        "who": 1,
        "t": "Maybe. Some mistakes ___ during the game.",
        "opts": [
         {
          "t": "were made",
          "ok": true,
          "why": "Mistakes — их много: *were made*. Том не говорит, кто ошибся."
         },
         {
          "t": "was made",
          "why": "Mistakes — много, поэтому *were*."
         },
         {
          "t": "made",
          "why": "*Mistakes made* — без were это не предложение. Нужно *were made*."
         }
        ]
       },
       {
        "who": 0,
        "t": "That greenhouse ___ by your grandad himself!",
        "opts": [
         {
          "t": "was built",
          "ok": true,
          "why": "*was built by your grandad himself* — «построил сам дедушка»: папа выделяет исполнителя."
         },
         {
          "t": "built",
          "why": "*That greenhouse built* — «теплица построила»? Её построили: *was built*."
         },
         {
          "t": "was build",
          "why": "После was — третья форма: build – built – *built*."
         }
        ]
       }
      ],
      "why": "Том говорит пассивом, чтобы не называть себя: was broken, were made. А папа выделяет исполнителя: by your grandad himself."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Зачем пассив? Разложи по столбикам",
   "hint": "«Боюсь, …», «Ой, …» и никто не назван — скрываем виновного. *by … himself/herself* — выделяем исполнителя. «… are asked / requested to …» — вежливая просьба.",
   "items": [
    {
     "cols": [
      "Не называем виновного",
      "Выделяем исполнителя",
      "Вежливая просьба, правило"
     ],
     "why": "Виновного не называем — пассив без by. Исполнителя выделяем — by … himself/herself. Вежливая просьба — are asked / are requested.",
     "cards": [
      {
       "t": "I'm afraid your bike was damaged.",
       "c": 0,
       "why": "Не сказано, кто повредил велосипед, — виновного скрывают."
      },
      {
       "t": "Oops! Mistakes were made.",
       "c": 0,
       "why": "Классическая фраза, чтобы не называть, кто ошибся."
      },
      {
       "t": "The film was directed by Spielberg himself.",
       "c": 1,
       "why": "*by Spielberg himself* — «сам Спилберг»: исполнитель выделен."
      },
      {
       "t": "The cake was baked by Grandma herself.",
       "c": 1,
       "why": "*by Grandma herself* — «сама бабушка»: исполнитель выделен."
      },
      {
       "t": "Visitors are asked to keep quiet.",
       "c": 2,
       "why": "Вежливое объявление: «посетителей просят»."
      },
      {
       "t": "Pupils are requested to wear their uniform.",
       "c": 2,
       "why": "Официальное правило: «учеников просят»."
      }
     ],
     "retry": {
      "cols": [
       "Не называем виновного",
       "Выделяем исполнителя",
       "Вежливая просьба, правило"
      ],
      "why": "Виновного не называем — пассив без by. Исполнителя выделяем — by … himself/herself. Вежливая просьба — are asked / are requested.",
      "cards": [
       {
        "t": "I'm afraid your ball was lost.",
        "c": 0,
        "why": "Не сказано, кто потерял мяч, — виновного скрывают."
       },
       {
        "t": "Sorry, some of your sweets were eaten.",
        "c": 0,
        "why": "Не сказано, кто съел конфеты, — виновного скрывают."
       },
       {
        "t": "This dress was designed by the singer herself.",
        "c": 1,
        "why": "*by the singer herself* — «сама певица»: исполнитель выделен."
       },
       {
        "t": "The letter was signed by the head teacher himself.",
        "c": 1,
        "why": "*by the head teacher himself* — «сам директор»: исполнитель выделен."
       },
       {
        "t": "Guests are kindly asked not to smoke.",
        "c": 2,
        "why": "Вежливое объявление: «гостей любезно просят»."
       },
       {
        "t": "Customers are requested to pay at the desk.",
        "c": 2,
        "why": "Официальное правило: «покупателей просят»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "Начни с того, о ком или о чём речь (Visitors…, The window…), дальше — *be* + V3. Если надо скрыть виновного, *by* не добавляй.",
   "items": [
    {
     "src": "We ask visitors not to take photos.",
     "task": "Сделай официальное объявление. Начни с *Visitors…*",
     "answers": [
      "Visitors are asked not to take photos.",
      "Visitors are requested not to take photos.",
      "Visitors are kindly asked not to take photos."
     ],
     "why": "Вежливая официальная просьба — пассив: *Visitors are asked…*",
     "wrong": [
      {
       "a": [
        "Visitors ask not to take photos."
       ],
       "why": "*Visitors ask* — «посетители просят». Нужен пассив: *are asked*."
      },
      {
       "a": [
        "Visitors are asked not to take photos by us."
       ],
       "why": "*by us* в объявлении не нужен: и так понятно, кто просит."
      }
     ],
     "other": "Visitors + are + третья форма ask + not to take photos.",
     "retry": {
      "src": "We ask passengers to stay in their seats.",
      "task": "Сделай официальное объявление. Начни с *Passengers…*",
      "answers": [
       "Passengers are asked to stay in their seats.",
       "Passengers are requested to stay in their seats.",
       "Passengers are kindly asked to stay in their seats."
      ],
      "why": "Вежливая официальная просьба — пассив: *Passengers are asked…*",
      "wrong": [
       {
        "a": [
         "Passengers ask to stay in their seats."
        ],
        "why": "*Passengers ask* — «пассажиры просят». Нужен пассив: *are asked*."
       },
       {
        "a": [
         "Passengers are asked to stay in their seats by us."
        ],
        "why": "*by us* в объявлении не нужен: и так понятно, кто просит."
       }
      ],
      "other": "Passengers + are + третья форма ask + to stay in their seats."
     }
    },
    {
     "src": "I broke the window.",
     "task": "Скажи так, чтобы не называть себя. Начни с *The window…*",
     "answers": [
      "The window was broken.",
      "The window has been broken.",
      "The window got broken."
     ],
     "why": "Пассив без *by* — виновный не назван.",
     "wrong": [
      {
       "a": [
        "The window was broken by me."
       ],
       "why": "*by me* выдаёт виновного. Чтобы скрыть его, by не добавляем."
      },
      {
       "a": [
        "The window was broke."
       ],
       "why": "После was — третья форма: break – broke – *broken*."
      }
     ],
     "other": "The window + was + третья форма break.",
     "retry": {
      "src": "I lost your keys.",
      "task": "Скажи так, чтобы не называть себя. Начни с *Your keys…*",
      "answers": [
       "Your keys were lost.",
       "Your keys have been lost.",
       "Your keys got lost."
      ],
      "why": "Пассив без *by* — виновный не назван. Keys — много: *were*.",
      "wrong": [
       {
        "a": [
         "Your keys were lost by me."
        ],
        "why": "*by me* выдаёт виновного. Чтобы скрыть его, by не добавляем."
       },
       {
        "a": [
         "Your keys was lost."
        ],
        "why": "Keys — их много, поэтому *were*."
       }
      ],
      "other": "Your keys + were + третья форма lose."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Кто сделал — *by*, а не from. После be — третья форма. Один — is/was, много — are/were.",
   "items": [
    {
     "s": "The new collection was designed from a young designer.",
     "bad": 5,
     "fix": [
      "by"
     ],
     "why": "Кто сделал — после *by*. *from* — «из чего» или «откуда».",
     "wrong": [
      {
       "a": [
        "with"
       ],
       "why": "*with* — чем, каким инструментом. Кто сделал — *by*."
      }
     ],
     "retry": {
      "s": "This song was written from the singer himself.",
      "bad": 4,
      "fix": [
       "by"
      ],
      "why": "Кто сделал — после *by*. *from* — «из чего» или «откуда».",
      "wrong": [
       {
        "a": [
         "with"
        ],
        "why": "*with* — чем, каким инструментом. Кто сделал — *by*."
       }
      ]
     }
    },
    {
     "s": "Visitors are ask not to feed the animals.",
     "bad": 2,
     "fix": [
      "asked"
     ],
     "why": "После *are* — третья форма: *asked*.",
     "wrong": [
      {
       "a": [
        "asks",
        "asking"
       ],
       "why": "Пассив = are + третья форма: *asked*."
      }
     ],
     "retry": {
      "s": "Passengers are request to show their tickets.",
      "bad": 2,
      "fix": [
       "requested"
      ],
      "why": "После *are* — третья форма: *requested*.",
      "wrong": [
       {
        "a": [
         "requests",
         "requesting"
        ],
        "why": "Пассив = are + третья форма: *requested*."
       }
      ]
     }
    },
    {
     "s": "These sweaters is made from organic wool.",
     "bad": 2,
     "fix": [
      "are",
      "were"
     ],
     "why": "Sweaters — их много, поэтому *are made*.",
     "wrong": [
      {
       "a": [
        "was",
        "be"
       ],
       "why": "Это реклама про сейчас, и свитеров много: *are*."
      }
     ],
     "retry": {
      "s": "These shoes is made in Italy.",
      "bad": 2,
      "fix": [
       "are",
       "were"
      ],
      "why": "Shoes — много, поэтому *are made*.",
      "wrong": [
       {
        "a": [
         "was",
         "be"
        ],
        "why": "Это про сейчас, и туфель много: *are*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли объяснено?",
   "hint": "Новость — важно событие; *by … himself* — выделяем исполнителя; без by и «боюсь, …» — скрываем виновного; «… are asked to …» — вежливая просьба.",
   "items": [
    {
     "q": "Верно ли объяснено, зачем здесь пассив?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Пассив нужен, когда важно событие, когда выделяем исполнителя через by, когда скрываем виновного и когда вежливо просим.",
     "rows": [
      {
       "s": "*Mistakes were made.* — не хотят называть, кто виноват.",
       "ok": true,
       "why": "Верно: в этой фразе нет исполнителя — виновного скрывают.",
       "brief": "Да, виновного скрывают."
      },
      {
       "s": "*Guests are asked to arrive on time.* — вежливая официальная просьба.",
       "ok": true,
       "why": "Верно: «гостей просят прийти вовремя» — официальное объявление.",
       "brief": "Да, вежливая просьба."
      },
      {
       "s": "*The film was made by Tim Burton himself.* — исполнитель неважен.",
       "ok": false,
       "why": "Наоборот: *by Tim Burton himself* — «сам Тим Бёртон», исполнитель выделен.",
       "brief": "Исполнитель как раз важен."
      },
      {
       "s": "*A new hospital was opened in our town.* — важно событие, а не кто его открыл.",
       "ok": true,
       "why": "Верно: это новость, главное — открылась больница.",
       "brief": "Да, это новость."
      },
      {
       "s": "*This cake was baked by my granny.* — ошибка: после by людей не называют.",
       "ok": false,
       "why": "После *by* как раз называют, кто сделал: by my granny — «бабушка».",
       "brief": "После by и называют, кто сделал."
      }
     ],
     "retry": {
      "q": "Верно ли объяснено, зачем здесь пассив?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Пассив нужен, когда важно событие, когда выделяем исполнителя через by, когда скрываем виновного и когда вежливо просим.",
      "rows": [
       {
        "s": "*I'm afraid your phone was dropped.* — не хотят называть, кто уронил.",
        "ok": true,
        "why": "Верно: исполнителя нет — виновного скрывают.",
        "brief": "Да, виновного скрывают."
       },
       {
        "s": "*Passengers are requested to show their tickets.* — вежливая официальная просьба.",
        "ok": true,
        "why": "Верно: это официальное объявление.",
        "brief": "Да, вежливая просьба."
       },
       {
        "s": "*The speech was given by the President himself.* — исполнитель неважен.",
        "ok": false,
        "why": "Наоборот: *by the President himself* — «сам президент», исполнитель выделен.",
        "brief": "Исполнитель как раз важен."
       },
       {
        "s": "*A new bridge was built across the river.* — важно событие, а не кто строил.",
        "ok": true,
        "why": "Верно: это новость, главное — построили мост.",
        "brief": "Да, это новость."
       },
       {
        "s": "*The dress was made by my aunt.* — ошибка: после by людей не называют.",
        "ok": false,
        "why": "После *by* как раз называют, кто сделал: by my aunt — «тётя».",
        "brief": "После by и называют, кто сделал."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Сначала то, о чём речь, потом *be* + V3. Кто сделал — в конце, после *by*; himself / herself — сразу после имени.",
   "items": [
    {
     "ru": "Эту футболку придумала сама певица.",
     "words": [
      "This",
      "T-shirt",
      "was",
      "designed",
      "by",
      "the",
      "singer",
      "herself"
     ],
     "extra": [
      "from"
     ],
     "extraWhy": {
      "from": "*from* — «из чего». Кто сделал — *by*."
     },
     "answer": "This T-shirt was designed by the singer herself.",
     "why": "Пассив: *was designed*; кто сделал — *by the singer herself* в конце.",
     "wrong": [
      {
       "a": "The singer herself was designed this T-shirt",
       "why": "Так выходит «саму певицу придумали». Начинаем с футболки: *This T-shirt was designed…*"
      },
      {
       "a": "This T-shirt was designed herself by the singer",
       "why": "*herself* стоит сразу после имени: *by the singer herself*."
      }
     ],
     "other": "Начни с This T-shirt was designed …",
     "retry": {
      "ru": "Этот замок построил сам король.",
      "words": [
       "This",
       "castle",
       "was",
       "built",
       "by",
       "the",
       "king",
       "himself"
      ],
      "extra": [
       "from"
      ],
      "extraWhy": {
       "from": "*from* — «из чего». Кто сделал — *by*."
      },
      "answer": "This castle was built by the king himself.",
      "why": "Пассив: *was built*; кто сделал — *by the king himself* в конце.",
      "wrong": [
       {
        "a": "The king himself was built this castle",
        "why": "Так выходит «самого короля построили». Начинаем с замка: *This castle was built…*"
       },
       {
        "a": "This castle was built himself by the king",
        "why": "*himself* стоит сразу после слова king: *by the king himself*."
       }
      ],
      "other": "Начни с This castle was built …"
     }
    },
    {
     "ru": "Посетителей просят не трогать экспонаты.",
     "words": [
      "Visitors",
      "are",
      "asked",
      "not",
      "to",
      "touch",
      "the",
      "exhibits"
     ],
     "extra": [
      "ask"
     ],
     "extraWhy": {
      "ask": "*ask* — первая форма. После are нужна третья: *asked*."
     },
     "answer": "Visitors are asked not to touch the exhibits.",
     "why": "Вежливая просьба: *Visitors are asked not to…*",
     "wrong": [
      {
       "a": "Visitors are not asked to touch the exhibits",
       "why": "Так выходит «посетителей не просят трогать». А их просят *не трогать*: *are asked not to touch*."
      }
     ],
     "other": "Начни с Visitors are asked …",
     "retry": {
      "ru": "Учеников просят выключить телефоны.",
      "words": [
       "Students",
       "are",
       "asked",
       "to",
       "switch",
       "off",
       "their",
       "phones"
      ],
      "extra": [
       "ask"
      ],
      "extraWhy": {
       "ask": "*ask* — первая форма. После are нужна третья: *asked*."
      },
      "answer": "Students are asked to switch off their phones.",
      "why": "Вежливая просьба: *Students are asked to…*",
      "wrong": [
       {
        "a": "Are students asked to switch off their phones",
        "why": "Это вопрос. А нужно объявление: *Students are asked…*"
       }
      ],
      "other": "Начни с Students are asked …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Скрываем виновного — нет *by*. Выделяем исполнителя — *by … himself/herself*. Пассив — *be* + V3.",
   "items": [
    {
     "q": "Три предложения скрывают виновного, а одно называет его. Какое лишнее?",
     "why": "Чтобы скрыть виновного, *by* не добавляют. В лишнем предложении виновный назван: by Max.",
     "cards": [
      {
       "t": "The vase was broken by Max.",
       "ok": true,
       "why": "*by Max* — виновный назван. Остальные три его скрывают."
      },
      {
       "t": "Mistakes were made.",
       "why": "Не сказано, кто ошибся, — виновный скрыт."
      },
      {
       "t": "Your phone was dropped, sorry.",
       "why": "Не сказано, кто уронил, — виновный скрыт."
      },
      {
       "t": "I'm afraid the cake was burnt.",
       "why": "Не сказано, кто сжёг торт, — виновный скрыт."
      }
     ],
     "retry": {
      "q": "В трёх предложениях исполнитель выделен, а в одном — нет. Какое лишнее?",
      "why": "Выделяем исполнителя — *by … himself/herself*. В лишнем предложении исполнителя нет вовсе.",
      "cards": [
       {
        "t": "Mistakes were made.",
        "ok": true,
        "why": "Исполнителя нет — наоборот, его скрывают. Остальные три выделяют, кто сделал."
       },
       {
        "t": "The book was signed by the author herself.",
        "why": "*by the author herself* — «сама писательница»."
       },
       {
        "t": "The speech was given by the head teacher himself.",
        "why": "*by the head teacher himself* — «сам директор»."
       },
       {
        "t": "The dress was made by Coco Chanel herself.",
        "why": "*by Coco Chanel herself* — «сама Коко Шанель»."
       }
      ]
     }
    },
    {
     "q": "В трёх объявлениях всё верно, а в одном — ошибка. Найди её.",
     "why": "Пассив = be + V3: *are requested*, а не are request.",
     "cards": [
      {
       "t": "Visitors are request to queue.",
       "ok": true,
       "why": "Ошибка: после are нужна третья форма — *are requested*."
      },
      {
       "t": "Guests are asked to wait.",
       "why": "*are asked* — пассив, всё верно."
      },
      {
       "t": "Phones are not allowed.",
       "why": "*are not allowed* — пассив, всё верно."
      },
      {
       "t": "Tickets are sold at the door.",
       "why": "*are sold* — пассив, всё верно."
      }
     ],
     "retry": {
      "q": "В трёх объявлениях всё верно, а в одном — ошибка. Найди её.",
      "why": "Drinks — много, поэтому *are not allowed*.",
      "cards": [
       {
        "t": "Drinks is not allowed in the library.",
        "ok": true,
        "why": "Ошибка: drinks — много, нужно *are not allowed*."
       },
       {
        "t": "Bags are checked at the entrance.",
        "why": "*are checked* — пассив, всё верно."
       },
       {
        "t": "Pupils are asked to be quiet.",
        "why": "*are asked* — пассив, всё верно."
       },
       {
        "t": "Lunch is served at one o'clock.",
        "why": "*is served* — пассив, всё верно."
       }
      ]
     }
    }
   ]
  }
 ]
};
