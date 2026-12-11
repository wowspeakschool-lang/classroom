/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-indefinite-pronouns",
 "grade": 10,
 "group": "10+",
 "module": "Module 5 · Holidays",
 "topic": "Indefinite pronouns (some-/any-/no-/every-)",
 "title": "somebody, anything, nowhere: люди, вещи, места; Nobody came",
 "video": "10+/10+/13+/Quantifiers extended + travel/27.07 Quantifiers extended + travel.mp4",
 "memo": {
  "rule": "Слова на *some- / any- / no- / every-* показывают, о ком речь: {o:-body / -one} — люди, {o:-thing} — вещи, {o:-where} — места. С *no-* глагол {g:утвердительный}: «не» второй раз не нужно.",
  "table": {
   "head": [
    "",
    "Окончание",
    "Пример"
   ],
   "rows": [
    [
     "Человек\n(кто?)",
     "{o:-body}\nили {o:-one}",
     "Some{o:body} took my towel.\nКто-то взял моё полотенце."
    ],
    [
     "Вещь\n(что?)",
     "{o:-thing}",
     "Is there any{o:thing} to eat?\nЕсть что-нибудь поесть?"
    ],
    [
     "Место\n(где? куда?)",
     "{o:-where}",
     "There was no{o:where} to sit.\nСесть было негде."
    ]
   ]
  },
  "tables": [
   {
    "title": "Какое начало выбрать",
    "head": [
     "",
     "Когда",
     "Пример"
    ],
    "rows": [
     [
      "{b:some-}\nкто-то, что-то",
      "в обычном утверждении",
      "Let's go {b:some}where warm.\nДавай поедем куда-нибудь, где тепло."
     ],
     [
      "{b:any-}\nкто-нибудь, что-нибудь",
      "в вопросе и с not",
      "I {r:can't} find it {b:any}where.\nЯ нигде не могу его найти."
     ],
     [
      "{r:no-}\nникто, ничего, нигде",
      "глагол без not",
      "{r:No}body answered.\nНикто не ответил."
     ],
     [
      "{p:every-}\nвсе, всё, везде",
      "обо всех сразу",
      "I looked {p:every}where.\nЯ искал везде."
     ]
    ]
   },
   {
    "title": "not … any- = no-",
    "head": [
     "{r:not} + any-",
     "= {r:no-}"
    ],
    "rows": [
     [
      "There {r:wasn't} {b:any}body there.\nТам никого не было.",
      "There was {r:no}body there."
     ],
     [
      "We {r:didn't} buy {b:any}thing.\nМы ничего не купили.",
      "We bought {r:no}thing."
     ],
     [
      "They {r:haven't} got {b:any} money.\nУ них нет денег.",
      "They've got {r:no} money."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I didn't see nobody at the pool.",
    "good": "I didn't see anybody at the pool. / I saw nobody at the pool.",
    "why": "Два «не» в одном предложении нельзя: либо *not + any-*, либо *no-*."
   },
   {
    "bad": "Nobody didn't answer.",
    "good": "Nobody answered.",
    "why": "В *nobody* «не» уже есть — глагол без not."
   },
   {
    "bad": "Somewhere is knocking at the door.",
    "good": "Somebody is knocking at the door.",
    "why": "Стучит человек → *-body*. -where — это место."
   }
  ],
  "remember": "В английском предложении только *одно* «нет»: {r:not} + any- *или* {r:no-}. По-русски «никто не пришёл», а по-английски {r:Nobody} came.",
  "note": "-body и -one значат одно и то же: somebody = someone, nobody = no one (пишется в два слова).",
  "examples": [
   {
    "en": "Somebody has taken my sunbed!",
    "ru": "Кто-то занял мой лежак!"
   },
   {
    "en": "Is there anything to eat on the plane?",
    "ru": "В самолёте есть что-нибудь поесть?"
   },
   {
    "en": "There was nowhere to park near the beach.",
    "ru": "Возле пляжа негде было припарковаться."
   },
   {
    "en": "We looked everywhere, but we found nothing.",
    "ru": "Мы искали везде, но ничего не нашли."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Человек, вещь или место?",
   "hint": "Человек — -body / -one, вещь — -thing, место — -where. Сначала спроси себя: кто? что? где?",
   "items": [
    {
     "q": "I can't find my passport ___! Have you seen it?",
     "opts": [
      {
       "t": "anywhere",
       "ok": true,
       "why": "Ищем паспорт в разных *местах* → -where. С can't — any-: *anywhere*."
      },
      {
       "t": "anything",
       "why": "anything — «что-нибудь», вещь. Но паспорт мы уже назвали, а ищем его *где* → anywhere."
      },
      {
       "t": "anybody",
       "why": "anybody — «кто-нибудь», человек. А здесь речь о месте → anywhere."
      }
     ],
     "retry": {
      "q": "Let's go ___ warm this winter. Maybe Egypt?",
      "opts": [
       {
        "t": "somewhere",
        "ok": true,
        "why": "Куда поехать — *место* → -where: *somewhere* warm."
       },
       {
        "t": "something",
        "why": "something — «что-то», вещь. А поехать можно в место → somewhere."
       },
       {
        "t": "somebody",
        "why": "somebody — «кто-то», человек. А поехать можно в место → somewhere."
       }
      ]
     }
    },
    {
     "q": "Mum, ___ is on the phone for you! It's Aunt Kate.",
     "opts": [
      {
       "t": "somebody",
       "ok": true,
       "why": "Звонит человек (тётя Кейт) → -body: *somebody*."
      },
      {
       "t": "something",
       "why": "something — вещь. А звонит человек → somebody."
      },
      {
       "t": "somewhere",
       "why": "somewhere — место. А звонит человек → somebody."
      }
     ],
     "retry": {
      "q": "Did you buy ___ at the souvenir shop?",
      "opts": [
       {
        "t": "anything",
        "ok": true,
        "why": "Купить можно *вещь* → -thing. Это вопрос → *anything*."
       },
       {
        "t": "anybody",
        "why": "anybody — человек. В магазине сувениров покупают вещи → anything."
       },
       {
        "t": "anywhere",
        "why": "anywhere — место. А купить можно вещь → anything."
       }
      ]
     }
    },
    {
     "q": "The hotel was full, so there was ___ to sleep.",
     "opts": [
      {
       "t": "nowhere",
       "ok": true,
       "why": "Спать негде — нет *места* → -where: *nowhere*."
      },
      {
       "t": "nothing",
       "why": "nothing — «ничего», вещь. А спать было негде — это место → nowhere."
      },
      {
       "t": "nobody",
       "why": "nobody — «никто», человек. А не хватало места → nowhere."
      }
     ],
     "retry": {
      "q": "Our room was empty: there was ___ in it, not even a chair.",
      "opts": [
       {
        "t": "nothing",
        "ok": true,
        "why": "Не было ни одной *вещи* (даже стула) → -thing: *nothing*."
       },
       {
        "t": "nowhere",
        "why": "nowhere — «нигде», место. А в комнате не было вещей → nothing."
       },
       {
        "t": "nobody",
        "why": "nobody — «никого». Но речь о мебели (not even a chair) — о вещах → nothing."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди места",
   "hint": "Место — то, что отвечает на вопрос «где?» или «куда?». У таких слов окончание -where.",
   "items": [
    {
     "task": "Нажми на все слова, которые обозначают *место* (где? куда?).",
     "text": "Last summer we wanted to go somewhere new. Dad found something cheap online: a tiny island. But there was nowhere to swim, and nobody spoke English. We didn't go anywhere interesting all week!",
     "ok": [
      6,
      19,
      29
     ],
     "notes": {
      "10": "*something* — вещь (-thing), не место.",
      "23": "*nobody* — человек (-body), не место.",
      "15": "island — остров, но это обычное слово, не на some- / any- / no-."
     },
     "why": "Места — это слова на -where: somewhere, nowhere, anywhere. something — вещь, nobody — человек.",
     "retry": {
      "task": "Нажми на все слова, которые обозначают *место* (где? куда?).",
      "text": "My little brother hid my phone somewhere in our hotel room. I looked everywhere, but I found nothing. Then I heard somebody laugh under the bed. The phone wasn't anywhere special: it was in his pocket!",
      "ok": [
       6,
       13,
       29
      ],
      "notes": {
       "17": "*nothing* — «ничего», вещь (-thing), не место.",
       "21": "*somebody* — человек (-body), не место.",
       "10": "room — комната, но это обычное слово, не на some- / any- / every-."
      },
      "why": "Места — это слова на -where: somewhere, everywhere, anywhere. nothing — вещь, somebody — человек."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши одно слово",
   "say": "Русская подсказка в скобках. no one пишем в два слова — засчитаем и nobody, и no one.",
   "hint": "Есть not → any-. Нет not, а по-русски «никто, ничего, нигде» → no-. Человек -body / -one, вещь -thing, место -where.",
   "items": [
    {
     "q": "I knocked on the door of the room, but ___ answered. (никто)",
     "answers": [
      "nobody",
      "no one",
      "no-one"
     ],
     "why": "Глагол *answered* без not, а по-русски «никто» → *nobody* (или no one).",
     "wrong": [
      {
       "a": [
        "anybody",
        "anyone"
       ],
       "why": "В предложении нет not. «Никто» без not → *nobody*."
      },
      {
       "a": [
        "noone"
       ],
       "why": "no one пишется в *два* слова: no one. Или одним словом — nobody."
      },
      {
       "a": [
        "nothing"
       ],
       "why": "nothing — «ничего», вещь. А ответить может только человек → nobody."
      }
     ],
     "other": "Нужно слово «никто»: no- + -body.",
     "retry": {
      "q": "We were hungry, but there was ___ in the fridge. (ничего)",
      "answers": [
       "nothing"
      ],
      "why": "was без not, по-русски «ничего» → *nothing*.",
      "wrong": [
       {
        "a": [
         "anything"
        ],
        "why": "В предложении нет not. «Ничего» без not → *nothing*."
       },
       {
        "a": [
         "something"
        ],
        "why": "something — «что-то». А в холодильнике было пусто → nothing."
       },
       {
        "a": [
         "nowhere",
         "nobody"
        ],
        "why": "Речь о еде — о вещах → -thing: nothing."
       }
      ],
      "other": "Нужно слово «ничего»: no- + -thing."
     }
    },
    {
     "q": "Is there ___ interesting to see in this town? (что-нибудь)",
     "answers": [
      "anything"
     ],
     "why": "Вопрос + вещь («что-нибудь») → *anything*.",
     "wrong": [
      {
       "a": [
        "nothing"
       ],
       "why": "nothing — «ничего». А в вопросе «что-нибудь» → anything."
      },
      {
       "a": [
        "anywhere"
       ],
       "why": "anywhere — «где-нибудь», место. По-русски «что-нибудь» → anything."
      }
     ],
     "other": "В вопросе — any-, вещь — -thing.",
     "retry": {
      "q": "Did you meet ___ nice at the campsite? (кого-нибудь)",
      "answers": [
       "anybody",
       "anyone"
      ],
      "why": "Вопрос + человек («кого-нибудь») → *anybody* (или anyone).",
      "wrong": [
       {
        "a": [
         "nobody",
         "no one"
        ],
        "why": "nobody — «никого». А в вопросе «кого-нибудь» → anybody."
       },
       {
        "a": [
         "anything"
        ],
        "why": "anything — вещь. Познакомиться можно с человеком → anybody."
       }
      ],
      "other": "В вопросе — any-, человек — -body / -one."
     }
    },
    {
     "q": "My bag is packed, and ___ is ready for the trip! (всё)",
     "answers": [
      "everything"
     ],
     "why": "«Всё» — все вещи сразу → *everything*.",
     "wrong": [
      {
       "a": [
        "all"
       ],
       "why": "«Всё» здесь — одно слово every- + -thing: *everything*."
      },
      {
       "a": [
        "anything"
       ],
       "why": "anything — «что-нибудь». А нужно «всё» → everything."
      },
      {
       "a": [
        "everybody",
        "everyone"
       ],
       "why": "everybody — «все люди». А готовы вещи → everything."
      }
     ],
     "other": "«Всё» — every- + -thing.",
     "retry": {
      "q": "It's a great hotel. ___ is so friendly here! (все)",
      "answers": [
       "everybody",
       "everyone"
      ],
      "why": "«Все» — все люди → *everybody* (или everyone).",
      "wrong": [
       {
        "a": [
         "all"
        ],
        "why": "«Все люди» здесь — одно слово every- + -body: *everybody*."
       },
       {
        "a": [
         "everything"
        ],
        "why": "everything — «всё», вещи. Дружелюбными бывают люди → everybody."
       }
      ],
      "other": "«Все (люди)» — every- + -body / -one."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где мой чемодан?",
   "hint": "С not и в вопросе — any-, без not «никто / ничего / нигде» — no-. Человек -body, вещь -thing, место -where.",
   "items": [
    {
     "names": [
      "Ben",
      "Clerk"
     ],
     "scene": "Бен прилетел в Рим, а его чемодана нет. Он подходит к стойке в аэропорту.",
     "lines": [
      {
       "who": 1,
       "t": "Good morning. Can I help you?"
      },
      {
       "who": 0,
       "t": "I hope so. I can't find my suitcase ___.",
       "opts": [
        {
         "t": "anywhere",
         "ok": true,
         "why": "can't + место → *anywhere*."
        },
        {
         "t": "nowhere",
         "why": "В can't уже есть «не». Два «не» нельзя → can't find it *anywhere*."
        },
        {
         "t": "anything",
         "why": "anything — вещь. Ищем чемодан *где* → anywhere."
        }
       ]
      },
      {
       "who": 1,
       "t": "I'm sorry. Did you put ___ valuable in it?",
       "opts": [
        {
         "t": "anything",
         "ok": true,
         "why": "Вопрос + вещь («что-нибудь ценное») → *anything*."
        },
        {
         "t": "anywhere",
         "why": "anywhere — место. А положить можно вещь → anything."
        },
        {
         "t": "anybody",
         "why": "anybody — человек. В чемодан кладут вещи → anything."
        }
       ]
      },
      {
       "who": 0,
       "t": "No, ___. Just some clothes and a book.",
       "opts": [
        {
         "t": "nothing",
         "ok": true,
         "why": "Короткий ответ «Нет, ничего» → *No, nothing.*"
        },
        {
         "t": "anything",
         "why": "Без not «ничего» → nothing. anything в таком ответе не говорят."
        },
        {
         "t": "nowhere",
         "why": "nowhere — «нигде». А речь о вещах → nothing."
        }
       ]
      },
      {
       "who": 1,
       "t": "Don't worry. ___ from our office will call you tomorrow.",
       "opts": [
        {
         "t": "Somebody",
         "ok": true,
         "why": "Позвонит человек → *Somebody* (кто-то из офиса)."
        },
        {
         "t": "Something",
         "why": "something — вещь. Звонит человек → Somebody."
        },
        {
         "t": "Somewhere",
         "why": "somewhere — место. Звонит человек → Somebody."
        }
       ]
      },
      {
       "who": 0,
       "t": "Thanks. But I've got ___ to wear tonight!",
       "opts": [
        {
         "t": "nothing",
         "ok": true,
         "why": "have got без not, а по-русски «нечего надеть» → *nothing*."
        },
        {
         "t": "anything",
         "why": "Здесь нет not, а нужно «нечего» → nothing."
        },
        {
         "t": "nobody",
         "why": "nobody — человек. Надеть можно вещь → nothing."
        }
       ]
      }
     ],
     "why": "can't … anywhere, Did you … anything? — с not и в вопросе any-. No, nothing; I've got nothing — без not no-.",
     "retry": {
      "names": [
       "Mia",
       "Receptionist"
      ],
      "scene": "Мия с мамой приехали в отель, но их брони не находят.",
      "lines": [
       {
        "who": 0,
        "t": "Hello. We booked a room for tonight. Our name is Hall."
       },
       {
        "who": 1,
        "t": "Sorry, I can't see your name ___ on the list.",
        "opts": [
         {
          "t": "anywhere",
          "ok": true,
          "why": "can't + место (в списке) → *anywhere*."
         },
         {
          "t": "nowhere",
          "why": "В can't уже есть «не». Два «не» нельзя → can't see it *anywhere*."
         },
         {
          "t": "anything",
          "why": "anything — вещь. Ищем, *где* в списке имя → anywhere."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no! Is there ___ else we can stay?",
        "opts": [
         {
          "t": "anywhere",
          "ok": true,
          "why": "Вопрос + место («где-нибудь ещё») → *anywhere*."
         },
         {
          "t": "anything",
          "why": "anything — вещь. Остановиться можно в месте → anywhere."
         },
         {
          "t": "anybody",
          "why": "anybody — человек. Остановиться можно в месте → anywhere."
         }
        ]
       },
       {
        "who": 1,
        "t": "I'm afraid ___ is free tonight. All the rooms are booked.",
        "opts": [
         {
          "t": "nothing",
          "ok": true,
          "why": "Свободных номеров нет, глагол is без not → *nothing* is free."
         },
         {
          "t": "anything",
          "why": "Без not «ничего» → nothing. anything is free значит совсем другое."
         },
         {
          "t": "nobody",
          "why": "nobody — люди. А свободных нет номеров → nothing."
         }
        ]
       },
       {
        "who": 0,
        "t": "So we've got ___ to sleep tonight!",
        "opts": [
         {
          "t": "nowhere",
          "ok": true,
          "why": "Спать негде — нет места, глагол без not → *nowhere*."
         },
         {
          "t": "anywhere",
          "why": "Здесь нет not, а нужно «негде» → nowhere."
         },
         {
          "t": "nothing",
          "why": "nothing — вещь. Спать негде — это место → nowhere."
         }
        ]
       },
       {
        "who": 1,
        "t": "Wait, I'll phone ___ at the hotel next door.",
        "opts": [
         {
          "t": "somebody",
          "ok": true,
          "why": "Позвонить можно человеку → *somebody*."
         },
         {
          "t": "something",
          "why": "something — вещь. Звонят человеку → somebody."
         },
         {
          "t": "somewhere",
          "why": "somewhere — место. Звонят человеку → somebody."
         }
        ]
       }
      ],
      "why": "can't … anywhere, Is there anywhere…? — с not и в вопросе any-. Nothing is free, nowhere to sleep — без not no-."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение целиком: убери not и поставь no-. Сокращения (they've) тоже засчитаем.",
   "hint": "not + any- = no-. Убираем not — и глагол становится утвердительным: wasn't → was, didn't buy → bought.",
   "items": [
    {
     "src": "There wasn't anybody at the beach.",
     "task": "Скажи то же самое с *no-*.",
     "answers": [
      "There was nobody at the beach.",
      "There was no one at the beach.",
      "There was no-one at the beach."
     ],
     "why": "wasn't anybody = *was nobody*: not убрали, any- → no-.",
     "wrong": [
      {
       "a": [
        "There wasn't nobody at the beach.",
        "There wasn't no one at the beach."
       ],
       "why": "Два «не» нельзя: с nobody глагол без not — *was* nobody."
      },
      {
       "a": [
        "There was anybody at the beach."
       ],
       "why": "not убрали — значит, any- меняем на no-: was *nobody*."
      }
     ],
     "other": "Нужно: There was + nobody + at the beach.",
     "retry": {
      "src": "We didn't buy anything at the market.",
      "task": "Скажи то же самое с *no-*.",
      "answers": [
       "We bought nothing at the market."
      ],
      "why": "didn't buy anything = *bought nothing*: not убрали, глагол в прошедшем — bought.",
      "wrong": [
       {
        "a": [
         "We didn't buy nothing at the market."
        ],
        "why": "Два «не» нельзя: с nothing глагол без not — *bought* nothing."
       },
       {
        "a": [
         "We buy nothing at the market.",
         "We didn't bought nothing at the market."
        ],
        "why": "Без didn't прошедшее время показывает сам глагол: buy → *bought*. И не два «не»: bought *nothing*."
       },
       {
        "a": [
         "We bought anything at the market."
        ],
        "why": "not убрали — any- меняем на no-: *nothing*."
       }
      ],
      "other": "Нужно: We bought + nothing + at the market."
     }
    },
    {
     "src": "They haven't got any money for the trip.",
     "task": "Скажи то же самое с *no*.",
     "answers": [
      "They've got no money for the trip.",
      "They have got no money for the trip."
     ],
     "why": "haven't got any = *'ve got no*: not убрали, any → no.",
     "wrong": [
      {
       "a": [
        "They haven't got no money for the trip."
       ],
       "why": "Два «не» нельзя: с no глагол без not — *have got* no money."
      },
      {
       "a": [
        "They have got any money for the trip.",
        "They've got any money for the trip."
       ],
       "why": "not убрали — any меняем на *no*."
      }
     ],
     "other": "Нужно: They've got + no money + for the trip.",
     "retry": {
      "src": "There wasn't anywhere to sit on the bus.",
      "task": "Скажи то же самое с *no-*.",
      "answers": [
       "There was nowhere to sit on the bus."
      ],
      "why": "wasn't anywhere = *was nowhere*: not убрали, any- → no-.",
      "wrong": [
       {
        "a": [
         "There wasn't nowhere to sit on the bus."
        ],
        "why": "Два «не» нельзя: с nowhere глагол без not — *was* nowhere."
       },
       {
        "a": [
         "There was anywhere to sit on the bus."
        ],
        "why": "not убрали — any- меняем на no-: *nowhere*."
       }
      ],
      "other": "Нужно: There was + nowhere + to sit on the bus."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Кто, что или где?",
   "say": "Какое слово пропущено: про человека, про вещь или про место? Разложи предложения.",
   "hint": "Подставь вопрос: кто? → -body / -one; что? → -thing; где? куда? → -where.",
   "items": [
    {
     "cols": [
      "Человек (-body / -one)",
      "Вещь (-thing)",
      "Место (-where)"
     ],
     "why": "Кто? — -body / -one, что? — -thing, где? куда? — -where.",
     "cards": [
      {
       "t": "Has ___ seen my sunglasses?",
       "c": 0,
       "why": "Видеть может *человек*: anybody."
      },
      {
       "t": "I want to buy ___ for Gran at the gift shop.",
       "c": 1,
       "why": "Купить можно *вещь*: something."
      },
      {
       "t": "Let's go ___ quiet this weekend.",
       "c": 2,
       "why": "Поехать можно в *место*: somewhere."
      },
      {
       "t": "___ took a photo of us at the waterfall.",
       "c": 0,
       "why": "Фотографирует *человек*: somebody."
      },
      {
       "t": "There's ___ in my shoe. Is it a stone?",
       "c": 1,
       "why": "В ботинке *вещь* (камешек): something."
      },
      {
       "t": "We couldn't find ___ to park.",
       "c": 2,
       "why": "Парковаться — где? *Место*: anywhere."
      }
     ],
     "retry": {
      "cols": [
       "Человек (-body / -one)",
       "Вещь (-thing)",
       "Место (-where)"
      ],
      "why": "Кто? — -body / -one, что? — -thing, где? куда? — -where.",
      "cards": [
       {
        "t": "___ left a towel on my sunbed.",
        "c": 0,
        "why": "Оставил *человек*: somebody."
       },
       {
        "t": "Is there ___ to drink on the train?",
        "c": 1,
        "why": "Пить — что? *Вещь*: anything."
       },
       {
        "t": "I can't see my hat ___.",
        "c": 2,
        "why": "Шляпу не видно — где? *Место*: anywhere."
       },
       {
        "t": "___ in our group spoke French.",
        "c": 0,
        "why": "Говорят *люди*: nobody in our group."
       },
       {
        "t": "We had ___ to do on the rainy day.",
        "c": 1,
        "why": "Делать — что? *Вещь*: nothing."
       },
       {
        "t": "Have you been ___ exciting this year?",
        "c": 2,
        "why": "Побывать — где? *Место*: anywhere."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "Два «не» в одном предложении нельзя. И проверь окончание: человек -body, вещь -thing, место -where.",
   "items": [
    {
     "s": "I didn't see nobody at the pool this morning.",
     "bad": 3,
     "fix": [
      "anybody",
      "anyone"
     ],
     "why": "С didn't нужно any-: didn't see *anybody*. (Или без not: I saw nobody.)",
     "wrong": [
      {
       "a": [
        "somebody",
        "someone"
       ],
       "why": "С not — any-: didn't see *anybody*."
      },
      {
       "a": [
        "no one"
       ],
       "why": "no one — то же «никто», снова два «не». С didn't — *anybody*."
      }
     ],
     "pick": {
      "1": "didn't можно убрать, но тогда придётся менять и see → saw. Здесь меняем одно слово: nobody → anybody."
     },
     "retry": {
      "s": "There isn't nothing interesting on TV tonight.",
      "bad": 2,
      "fix": [
       "anything"
      ],
      "why": "С isn't нужно any-: isn't *anything* interesting. (Или без not: There's nothing.)",
      "wrong": [
       {
        "a": [
         "something"
        ],
        "why": "С not — any-: isn't *anything*."
       }
      ],
      "pick": {
       "1": "isn't можно заменить на is, но здесь исправляем nothing → anything."
      }
     }
    },
    {
     "s": "I've lost my key. I've looked somebody, but I can't find it.",
     "bad": 6,
     "fix": [
      "everywhere"
     ],
     "why": "Ключ ищут в разных *местах* → -where: I've looked *everywhere*.",
     "wrong": [
      {
       "a": [
        "everybody",
        "everything"
       ],
       "why": "Ищем ключ *где* — нужно место: everywhere."
      },
      {
       "a": [
        "somewhere",
        "anywhere"
       ],
       "why": "По смыслу — «я искал *везде*»: everywhere."
      }
     ],
     "pick": {
      "1": "lost — верно: lose — lost — lost.",
      "9": "can't find it — верно."
     },
     "retry": {
      "s": "Somewhere is singing in the next room. Who is it?",
      "bad": 0,
      "fix": [
       "Somebody",
       "Someone"
      ],
      "why": "Поёт *человек* → -body: *Somebody* is singing.",
      "wrong": [
       {
        "a": [
         "Something"
        ],
        "why": "something — вещь. Поёт человек → Somebody."
       },
       {
        "a": [
         "Anybody",
         "Nobody"
        ],
        "why": "«Кто-то поёт» в утверждении → *Somebody*."
       }
      ],
      "pick": {
       "7": "Who is it? — верно: спрашиваем, кто это."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Слово и перевод",
   "say": "Соедини английское слово с переводом.",
   "hint": "some- — кто-то / что-то, any- — кто-нибудь (в вопросе), no- — никто / ничего, every- — все / всё / везде.",
   "items": [
    {
     "pairs": [
      {
       "l": "nowhere",
       "r": "нигде, никуда",
       "why": "no- + -where (место) = нигде."
      },
      {
       "l": "everything",
       "r": "всё",
       "why": "every- + -thing (вещь) = всё."
      },
      {
       "l": "somebody",
       "r": "кто-то",
       "why": "some- + -body (человек) = кто-то."
      },
      {
       "l": "anything",
       "r": "что-нибудь (в вопросе)",
       "why": "any- + -thing (вещь) = что-нибудь."
      },
      {
       "l": "everywhere",
       "r": "везде",
       "why": "every- + -where (место) = везде."
      },
      {
       "l": "nobody",
       "r": "никто",
       "why": "no- + -body (человек) = никто."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "something",
        "r": "что-то",
        "why": "some- + -thing (вещь) = что-то."
       },
       {
        "l": "everybody",
        "r": "все (люди)",
        "why": "every- + -body (человек) = все."
       },
       {
        "l": "anywhere",
        "r": "где-нибудь (в вопросе)",
        "why": "any- + -where (место) = где-нибудь."
       },
       {
        "l": "nothing",
        "r": "ничего",
        "why": "no- + -thing (вещь) = ничего."
       },
       {
        "l": "somewhere",
        "r": "где-то",
        "why": "some- + -where (место) = где-то."
       },
       {
        "l": "no one",
        "r": "никто",
        "why": "no one = nobody = никто (два слова)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или ошибка?",
   "say": "Ищи два «не» в одном предложении.",
   "hint": "not + any- — правильно. no- без not — правильно. not + no- — ошибка.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "I saw nobody at the bus stop.",
       "ok": true,
       "why": "*saw nobody* — no- и глагол без not. Верно.",
       "brief": "saw nobody — верно."
      },
      {
       "s": "We didn't find nothing in the old castle.",
       "ok": false,
       "why": "Два «не». Нужно: We didn't find *anything* или We found *nothing*.",
       "brief": "Нужно: didn't find anything."
      },
      {
       "s": "Nobody knew the way to the hotel.",
       "ok": true,
       "why": "*Nobody knew* — глагол без not. Верно.",
       "brief": "Nobody knew — верно."
      },
      {
       "s": "There wasn't nowhere to sit.",
       "ok": false,
       "why": "Два «не». Нужно: There wasn't *anywhere* или There was *nowhere* to sit.",
       "brief": "Нужно: wasn't anywhere."
      },
      {
       "s": "I didn't buy anything at the airport.",
       "ok": true,
       "why": "*didn't buy anything* — not + any-. Верно.",
       "brief": "didn't … anything — верно."
      }
     ],
     "why": "В предложении одно «нет»: либо not + any-, либо no-.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "There was nothing in the box.",
        "ok": true,
        "why": "*was nothing* — no- и глагол без not. Верно.",
        "brief": "was nothing — верно."
       },
       {
        "s": "I can't find my glasses nowhere.",
        "ok": false,
        "why": "Два «не». Нужно: I can't find my glasses *anywhere*.",
        "brief": "Нужно: can't … anywhere."
       },
       {
        "s": "Nobody came to the beach party.",
        "ok": true,
        "why": "*Nobody came* — глагол без not. Верно.",
        "brief": "Nobody came — верно."
       },
       {
        "s": "She didn't tell nobody about the trip.",
        "ok": false,
        "why": "Два «не». Нужно: She didn't tell *anybody* или She told *nobody*.",
        "brief": "Нужно: didn't tell anybody."
       },
       {
        "s": "We didn't see anybody on the mountain.",
        "ok": true,
        "why": "*didn't see anybody* — not + any-. Верно.",
        "brief": "didn't … anybody — верно."
       }
      ],
      "why": "В предложении одно «нет»: либо not + any-, либо no-."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "С no- глагол без not. Человек — -body, вещь — -thing, место — -where.",
   "items": [
    {
     "ru": "На пляже никого не было.",
     "words": [
      "there",
      "was",
      "nobody",
      "on",
      "the",
      "beach"
     ],
     "extra": [
      "wasn't"
     ],
     "answer": "There was nobody on the beach.",
     "why": "С *nobody* глагол без not: There *was* nobody.",
     "extraWhy": {
      "wasn't": "С nobody not не нужен: два «не» нельзя."
     },
     "wrong": [
      {
       "a": "Nobody was there on the beach.",
       "why": "Нужно «На пляже никого не было»: *There was nobody* on the beach."
      }
     ],
     "other": "There + was + nobody + где.",
     "retry": {
      "ru": "Я ничего не купил в аэропорту.",
      "words": [
       "I",
       "bought",
       "nothing",
       "at",
       "the",
       "airport"
      ],
      "extra": [
       "didn't"
      ],
      "answer": "I bought nothing at the airport.",
      "why": "С *nothing* глагол без not: I *bought* nothing.",
      "extraWhy": {
       "didn't": "С nothing not не нужен: два «не» нельзя."
      },
      "other": "I + bought + nothing + где."
     }
    },
    {
     "ru": "Кто-нибудь видел мой паспорт?",
     "words": [
      "has",
      "anybody",
      "seen",
      "my",
      "passport"
     ],
     "extra": [
      "anywhere"
     ],
     "answer": "Has anybody seen my passport?",
     "why": "Вопрос о человеке → *anybody*: Has anybody seen…?",
     "extraWhy": {
      "anywhere": "anywhere — «где-нибудь», место. А нужен человек: anybody."
     },
     "other": "Has + anybody + seen + что?",
     "retry": {
      "ru": "Давай сходим куда-нибудь поужинать!",
      "words": [
       "let's",
       "go",
       "somewhere",
       "for",
       "dinner"
      ],
      "extra": [
       "something"
      ],
      "answer": "Let's go somewhere for dinner!",
      "why": "Пойти можно в место → *somewhere*.",
      "extraWhy": {
       "something": "something — «что-то», вещь. А пойти можно в место: somewhere."
      },
      "other": "Let's go + somewhere + for dinner."
     }
    }
   ]
  }
 ]
};
