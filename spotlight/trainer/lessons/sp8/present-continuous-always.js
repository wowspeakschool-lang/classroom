/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-present-continuous-always",
 "grade": 8,
 "group": "10+",
 "module": "Module 1 · Socialising",
 "topic": "Present Continuous",
 "title": "Present Continuous: перемены и раздражение (always, constantly)",
 "memo": {
  "rule": "Present Continuous ({b:am / is / are} + {o:-ing}) нужен ещё в двух случаях: что-то *меняется* (становится лучше, хуже, холоднее), и нас *раздражает*, что кто-то вечно делает одно и то же — тогда добавляем {p:always, constantly, continually}.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "*Меняется*",
     "Her Spanish {b:is} improv{o:ing}.\nЕё испанский становится лучше.\n\nIt{b:'s} get{o:ting} colder and colder.\nСтановится всё холоднее."
    ],
    [
     "*Раздражает*\nвечно!",
     "He{b:'s} {p:always} los{o:ing} his keys!\nОн вечно теряет ключи!\n\nYou{b:'re} {p:constantly} interrupt{o:ing} me!\nТы постоянно меня перебиваешь!"
    ]
   ]
  },
  "tables": [
   {
    "title": "Спокойно или с раздражением?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Просто факт",
      "He {p:always} *gets* up at seven.\nОн всегда встаёт в семь."
     ],
     [
      "Раздражает",
      "He{b:'s} {p:always} *borrowing* my pen!\nВечно он берёт мою ручку!"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He always is losing his keys!",
    "good": "He's always losing his keys!",
    "why": "always стоит *между* is и глаголом с -ing."
   },
   {
    "bad": "You're always interrupt me!",
    "good": "You're always interrupting me!",
    "why": "После always — глагол с *-ing*."
   },
   {
    "bad": "My English gets better these days.",
    "good": "My English is getting better these days.",
    "why": "Меняется в эти дни — *is getting*."
   }
  ],
  "remember": "Раздражает → {b:am / is / are} + {p:always} + {o:-ing}: You{b:'re} {p:always} forgett{o:ing} my birthday!",
  "note": "Слова про перемены: get better / worse / colder / dark, improve, grow, change, go up. Часто — с повтором: colder and colder, better and better.",
  "examples": [
   {
    "en": "It's getting dark. Let's go home.",
    "ru": "Темнеет. Пойдём домой."
   },
   {
    "en": "More and more people are riding bikes these days.",
    "ru": "В наши дни всё больше людей ездит на велосипеде."
   },
   {
    "en": "My little brother is always taking my things!",
    "ru": "Мой младший брат вечно берёт мои вещи!"
   },
   {
    "en": "Our neighbours are continually making noise!",
    "ru": "Наши соседи непрерывно шумят!"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Меняется или раздражает?",
   "hint": "Меняется — становится лучше, хуже, больше, холоднее (get, improve, grow, go up). Раздражает — always, constantly, continually + -ing.",
   "items": [
    {
     "cols": [
      "Меняется",
      "Раздражает"
     ],
     "why": "Перемены: getting colder, improving, going up, growing. Раздражение: always / constantly + -ing.",
     "cards": [
      {
       "t": "It's getting colder every day.",
       "c": 0,
       "why": "*getting colder* — погода меняется: становится холоднее."
      },
      {
       "t": "Her Spanish is improving.",
       "c": 0,
       "why": "*improving* — испанский становится лучше: перемена."
      },
      {
       "t": "Prices are going up.",
       "c": 0,
       "why": "*going up* — цены растут: перемена."
      },
      {
       "t": "You're always losing your phone!",
       "c": 1,
       "why": "*always losing* — вечно теряешь: раздражает."
      },
      {
       "t": "My brother is constantly taking my things!",
       "c": 1,
       "why": "*constantly taking* — постоянно берёт: раздражает."
      },
      {
       "t": "Dad is always telling the same jokes!",
       "c": 1,
       "why": "*always telling* — вечно одни и те же шутки: раздражает."
      }
     ],
     "retry": {
      "cols": [
       "Меняется",
       "Раздражает"
      ],
      "why": "Перемены: getting longer, getting better, more and more people. Раздражение: always / constantly / continually + -ing.",
      "cards": [
       {
        "t": "The days are getting longer.",
        "c": 0,
        "why": "*getting longer* — дни становятся длиннее: перемена."
       },
       {
        "t": "My English is getting better.",
        "c": 0,
        "why": "*getting better* — английский становится лучше: перемена."
       },
       {
        "t": "More and more people are using bikes.",
        "c": 0,
        "why": "*more and more* — людей всё больше: перемена."
       },
       {
        "t": "She's always interrupting me!",
        "c": 1,
        "why": "*always interrupting* — вечно перебивает: раздражает."
       },
       {
        "t": "You're constantly complaining!",
        "c": 1,
        "why": "*constantly complaining* — постоянно жалуешься: раздражает."
       },
       {
        "t": "Our neighbours are continually making noise!",
        "c": 1,
        "why": "*continually making noise* — непрерывно шумят: раздражает."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "hint": "Меняется — am / is / are + глагол с -ing. Раздражает — am / is / are + always / constantly + глагол с -ing. Проверь, не надо ли удвоить букву или убрать e.",
   "items": [
    {
     "q": "Look outside! It ___ (get) dark.",
     "answers": [
      "is getting",
      "'s getting"
     ],
     "why": "Темнеет прямо сейчас — меняется: It *is getting* dark. У get удваиваем t.",
     "wrong": [
      {
       "a": [
        "gets"
       ],
       "why": "gets — так говорят об обычном (It gets dark at six in winter). А здесь темнеет прямо сейчас: *is getting*."
      },
      {
       "a": [
        "is geting"
       ],
       "why": "get — короткий, гласная + согласная: t удваиваем — *getting*."
      },
      {
       "a": [
        "are getting"
       ],
       "why": "it — одно, поэтому *is getting*."
      }
     ],
     "other": "Нужно два слова: is + get с -ing.",
     "retry": {
      "q": "Food prices ___ (rise) these days.",
      "answers": [
       "are rising"
      ],
      "why": "Цены растут, меняются в этот период: *are rising*. У rise e выпадает.",
      "wrong": [
       {
        "a": [
         "rise"
        ],
        "why": "*these days* — перемена идёт в эти дни: *are rising*."
       },
       {
        "a": [
         "are riseing"
        ],
        "why": "У rise перед -ing e выпадает: *rising*."
       },
       {
        "a": [
         "is rising"
        ],
        "why": "prices — их много (they), поэтому *are rising*."
       }
      ],
      "other": "Нужно два слова: are + rise с -ing."
     }
    },
    {
     "q": "Hurry up! Your ice cream ___ (melt)!",
     "answers": [
      "is melting",
      "'s melting"
     ],
     "why": "Мороженое тает прямо сейчас — меняется: *is melting*.",
     "wrong": [
      {
       "a": [
        "melts"
       ],
       "why": "melts — так говорят об обычном (Ice cream melts in the sun). А здесь тает прямо сейчас: *is melting*."
      },
      {
       "a": [
        "are melting"
       ],
       "why": "ice cream — одно (it), поэтому *is melting*."
      },
      {
       "a": [
        "is melt"
       ],
       "why": "После is — глагол с -ing: *is melting*."
      }
     ],
     "other": "Нужно два слова: is + melt с -ing.",
     "retry": {
      "q": "Your little sister ___ (grow) so fast!",
      "answers": [
       "is growing",
       "'s growing"
      ],
      "why": "Сестра растёт — меняется: *is growing*.",
      "wrong": [
       {
        "a": [
         "grows"
        ],
        "why": "Здесь удивляются перемене, которая идёт сейчас: *is growing*."
       },
       {
        "a": [
         "are growing"
        ],
        "why": "your little sister — одна (she), поэтому *is growing*."
       },
       {
        "a": [
         "is grow"
        ],
        "why": "После is — глагол с -ing: *is growing*."
       }
      ],
      "other": "Нужно два слова: is + grow с -ing."
     }
    },
    {
     "q": "You ___ (always / lose) your keys!",
     "answers": [
      "are always losing",
      "'re always losing"
     ],
     "why": "Раздражение: You *are always losing* your keys! always — между are и -ing.",
     "wrong": [
      {
       "a": [
        "always lose"
       ],
       "why": "always lose — спокойный факт. Раздражение — *are always losing*."
      },
      {
       "a": [
        "always are losing"
       ],
       "why": "always ставим после are: *are always losing*."
      },
      {
       "a": [
        "are always loseing"
       ],
       "why": "У lose перед -ing e выпадает: *losing*."
      }
     ],
     "other": "Нужно: are + always + lose с -ing.",
     "retry": {
      "q": "My brother ___ (constantly / play) loud music!",
      "answers": [
       "is constantly playing",
       "'s constantly playing"
      ],
      "why": "Раздражение: My brother *is constantly playing* loud music! constantly — между is и -ing.",
      "wrong": [
       {
        "a": [
         "constantly plays"
        ],
        "why": "constantly plays — звучит спокойно. Раздражение — *is constantly playing*."
       },
       {
        "a": [
         "constantly is playing"
        ],
        "why": "constantly ставим после is: *is constantly playing*."
       },
       {
        "a": [
         "is constantly play"
        ],
        "why": "После constantly — глагол с -ing: *playing*."
       }
      ],
      "other": "Нужно: is + constantly + play с -ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Брат и сестра спорят",
   "hint": "Раздражает: am / is / are + always / constantly + -ing. Меняется (становится больше, лучше, грязнее…): am / is / are + -ing.",
   "items": [
    {
     "names": [
      "Ann",
      "Max"
     ],
     "scene": "Аня заходит в комнату брата.",
     "lines": [
      {
       "who": 0,
       "t": "Max! You ___ my headphones without asking!",
       "opts": [
        {
         "t": "are always taking",
         "ok": true,
         "why": "Аня раздражена: вечно берёшь! — *are always taking*."
        },
        {
         "t": "always are taking",
         "why": "always ставим между are и глаголом с -ing: *are always taking*."
        },
        {
         "t": "are always take",
         "why": "После always нужен глагол с -ing: *are always taking*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I only borrowed them for a minute! And you ___ about everything!",
       "opts": [
        {
         "t": "are constantly complaining",
         "ok": true,
         "why": "Макс раздражён: ты постоянно жалуешься — *are constantly complaining*."
        },
        {
         "t": "are constantly complain",
         "why": "После constantly нужен глагол с -ing: *complaining*."
        },
        {
         "t": "is constantly complaining",
         "why": "С you нужно are: *you are constantly complaining*."
        }
       ]
      },
      {
       "who": 0,
       "t": "That's not true! And Mum says your room ___ messier and messier.",
       "opts": [
        {
         "t": "is getting",
         "ok": true,
         "why": "Комната меняется — становится всё грязнее: *is getting* messier and messier."
        },
        {
         "t": "getting",
         "why": "Без is нельзя: your room *is getting*."
        },
        {
         "t": "are getting",
         "why": "your room — одна комната (it), поэтому *is getting*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK, OK. I'll tidy it today."
      }
     ],
     "why": "Раздражение: you are always taking, you are constantly complaining. Перемена: your room is getting messier and messier.",
     "retry": {
      "names": [
       "Grandma",
       "Kate"
      ],
      "scene": "Кейт приехала к бабушке на каникулы.",
      "lines": [
       {
        "who": 0,
        "t": "Kate! You ___ so fast! You're taller than me now!",
        "opts": [
         {
          "t": "are growing",
          "ok": true,
          "why": "Кейт растёт, меняется: *are growing*."
         },
         {
          "t": "is growing",
          "why": "С you нужно are: *you are growing*."
         },
         {
          "t": "are grow",
          "why": "После are нужен глагол с -ing: *are growing*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And my English ___ better too. I got an A yesterday!",
        "opts": [
         {
          "t": "is getting",
          "ok": true,
          "why": "Английский становится лучше — перемена: *is getting* better."
         },
         {
          "t": "are getting",
          "why": "my English — одно (it), поэтому *is getting*."
         },
         {
          "t": "is geting",
          "why": "У get перед -ing t удваивается: *getting*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Wonderful! And how is your little brother?"
       },
       {
        "who": 1,
        "t": "He's fine, but he ___ my things! It's so annoying.",
        "opts": [
         {
          "t": "is always taking",
          "ok": true,
          "why": "Кейт раздражена: вечно берёт — *is always taking*."
         },
         {
          "t": "always is taking",
          "why": "always ставим между is и глаголом с -ing: *is always taking*."
         },
         {
          "t": "is always take",
          "why": "После always нужен глагол с -ing: *is always taking*."
         }
        ]
       }
      ],
      "why": "Перемена: you are growing, my English is getting better. Раздражение: he is always taking my things."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Какое предложение подходит?",
   "hint": "always + Present Simple — спокойный факт. am / is / are + always + -ing — «вечно, всё время!», это раздражает. Перемена — is getting …er, is improving, more and more.",
   "items": [
    {
     "q": "В каком предложении говорящий *раздражён*?",
     "opts": [
      {
       "t": "My brother is always eating my sweets!",
       "ok": true,
       "why": "*is always eating* — вечно ест мои конфеты! Это раздражение."
      },
      {
       "t": "My brother always gets up at seven.",
       "why": "always + gets — спокойный факт о привычке, без раздражения."
      },
      {
       "t": "My brother is eating sweets now.",
       "why": "*now* — просто что происходит сейчас, раздражения нет."
      }
     ],
     "retry": {
      "q": "В каком предложении говорящий *раздражён*?",
      "opts": [
       {
        "t": "Dad is always singing in the shower!",
        "ok": true,
        "why": "*is always singing* — вечно поёт в душе! Это раздражение."
       },
       {
        "t": "Dad always has a shower in the morning.",
        "why": "always + has — спокойный факт о привычке, без раздражения."
       },
       {
        "t": "Dad is singing in the shower now.",
        "why": "*now* — просто что происходит сейчас, раздражения нет."
       }
      ]
     }
    },
    {
     "q": "В каком предложении говорящий *раздражён*?",
     "opts": [
      {
       "t": "You're always leaving the door open!",
       "ok": true,
       "why": "*are always leaving* — вечно оставляешь дверь открытой! Это раздражение."
      },
      {
       "t": "You always close the door quietly.",
       "why": "always + close — спокойный факт (даже похвала), без раздражения."
      },
      {
       "t": "You're closing the door now.",
       "why": "*now* — просто что происходит сейчас, раздражения нет."
      }
     ],
     "retry": {
      "q": "В каком предложении говорящий *раздражён*?",
      "opts": [
       {
        "t": "Our neighbours are constantly arguing!",
        "ok": true,
        "why": "*are constantly arguing* — постоянно ругаются! Это раздражение."
       },
       {
        "t": "Our neighbours often have barbecues.",
        "why": "often have — спокойный факт о том, как бывает обычно."
       },
       {
        "t": "Our neighbours are having a barbecue now.",
        "why": "*now* — просто что происходит сейчас, раздражения нет."
       }
      ]
     }
    },
    {
     "q": "Какое предложение говорит, что что-то *меняется*?",
     "opts": [
      {
       "t": "Life in our town is getting better.",
       "ok": true,
       "why": "*is getting better* — жизнь становится лучше: перемена."
      },
      {
       "t": "Life in our town is quiet.",
       "why": "Это просто описание, как есть, а не перемена."
      },
      {
       "t": "My brother is always complaining about our town!",
       "why": "*is always complaining* — раздражение («вечно он жалуется!»), а не перемена."
      }
     ],
     "retry": {
      "q": "Какое предложение говорит, что что-то *меняется*?",
      "opts": [
       {
        "t": "More and more teenagers are learning Chinese.",
        "ok": true,
        "why": "*more and more … are learning* — таких подростков всё больше: перемена."
       },
       {
        "t": "Many teenagers learn English at school.",
        "why": "Это обычное положение дел, а не перемена."
       },
       {
        "t": "My sister is always talking about Chinese films!",
        "why": "*is always talking* — раздражение, а не перемена."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Кто + am / is / are + always + глагол с -ing. Про перемены: It's getting + …er.",
   "items": [
    {
     "ru": "Ты вечно теряешь свои ключи!",
     "words": [
      "You're",
      "always",
      "losing",
      "your",
      "keys!"
     ],
     "extra": [
      "lose"
     ],
     "answer": "You're always losing your keys!",
     "why": "Раздражение: *You're always losing* — always между you're и глаголом с -ing.",
     "extraWhy": {
      "lose": "После always нужен глагол с -ing: *losing*."
     },
     "wrong": [
      {
       "a": "You're losing always your keys!",
       "why": "always стоит перед глаголом с -ing: *always losing*."
      },
      {
       "a": "Always you're losing your keys!",
       "why": "always ставим после you're: *You're always losing*."
      }
     ],
     "other": "Начни с You're always …",
     "retry": {
      "ru": "Становится всё холоднее и холоднее.",
      "words": [
       "It's",
       "getting",
       "colder",
       "and",
       "colder."
      ],
      "extra": [
       "gets"
      ],
      "answer": "It's getting colder and colder.",
      "why": "Перемена: *It's getting* colder and colder.",
      "extraWhy": {
       "gets": "Погода меняется прямо в эти дни: *It's getting*, а не gets."
      },
      "wrong": [
       {
        "a": "It's colder and colder getting.",
        "why": "Сначала It's getting, потом colder and colder."
       }
      ],
      "other": "Начни с It's getting …"
     }
    },
    {
     "ru": "Её испанский становится лучше.",
     "words": [
      "Her",
      "Spanish",
      "is",
      "getting",
      "better."
     ],
     "extra": [
      "gets"
     ],
     "answer": "Her Spanish is getting better.",
     "why": "Перемена: Her Spanish *is getting* better.",
     "extraWhy": {
      "gets": "Перемена идёт в эти дни: *is getting*, а не gets."
     },
     "wrong": [
      {
       "a": "Her Spanish is better getting.",
       "why": "Сначала is getting, потом better."
      }
     ],
     "other": "Начни с Her Spanish is …",
     "retry": {
      "ru": "Мой брат вечно оставляет свет включённым!",
      "words": [
       "My",
       "brother",
       "is",
       "always",
       "leaving",
       "the",
       "lights",
       "on!"
      ],
      "extra": [
       "leaves"
      ],
      "answer": "My brother is always leaving the lights on!",
      "why": "Раздражение: My brother *is always leaving* the lights on!",
      "extraWhy": {
       "leaves": "Раздражение — is always + -ing: *leaving*, а не leaves."
      },
      "wrong": [
       {
        "a": "My brother always is leaving the lights on!",
        "why": "always ставим после is: *is always leaving*."
       }
      ],
      "other": "Начни с My brother is always …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "always / constantly стоят между am / is / are и глаголом с -ing. Перемены — am / is / are + -ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Раздражение: am / is / are + always + -ing. Перемена: am / is / are + -ing.",
     "rows": [
      {
       "s": "She's always forgetting her homework!",
       "ok": true,
       "why": "always — между she's и forgetting. Всё верно.",
       "brief": "is always forgetting — верно."
      },
      {
       "s": "He always is borrowing my pen!",
       "ok": false,
       "why": "always стоит после is: He *is always* borrowing my pen!",
       "brief": "Нужно is always."
      },
      {
       "s": "My English is getting better.",
       "ok": true,
       "why": "Перемена: is getting better. Всё верно.",
       "brief": "Перемена — is getting."
      },
      {
       "s": "The town grows bigger and bigger these days.",
       "ok": false,
       "why": "Перемена в эти дни: The town *is growing* bigger and bigger.",
       "brief": "Нужно is growing."
      },
      {
       "s": "You're constantly playing computer games!",
       "ok": true,
       "why": "constantly — между you're и playing. Всё верно.",
       "brief": "Раздражение — верно."
      },
      {
       "s": "They're always argue!",
       "ok": false,
       "why": "После always — глагол с -ing: They're always *arguing*!",
       "brief": "Нужно arguing."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Раздражение: am / is / are + always + -ing. Перемена: am / is / are + -ing.",
      "rows": [
       {
        "s": "Prices are going up.",
        "ok": true,
        "why": "Перемена: are going up. Всё верно.",
        "brief": "Перемена — are going up."
       },
       {
        "s": "You always are making a mess!",
        "ok": false,
        "why": "always стоит после are: You *are always* making a mess!",
        "brief": "Нужно are always."
       },
       {
        "s": "My sister is constantly using my phone!",
        "ok": true,
        "why": "constantly — между is и using. Всё верно.",
        "brief": "Раздражение — верно."
       },
       {
        "s": "It getting dark.",
        "ok": false,
        "why": "Без is нельзя: It*'s getting* dark.",
        "brief": "Нужно It's getting."
       },
       {
        "s": "Our team is getting stronger.",
        "ok": true,
        "why": "Перемена: is getting stronger. Всё верно.",
        "brief": "Перемена — is getting."
       },
       {
        "s": "He's always tell the same jokes!",
        "ok": false,
        "why": "После always — глагол с -ing: He's always *telling*.",
        "brief": "Нужно telling."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди перемены",
   "hint": "Перемена — что-то становится другим: change, grow, get + …er. always / constantly + -ing — это «вечно», а не перемена.",
   "items": [
    {
     "task": "Нажми на глаголы с -ing, которые рассказывают о *переменах* (что становится другим).",
     "text": "Our town is changing fast. It's growing bigger every year, and the streets are getting busier. My little brother is always complaining about the noise. But I think life here is getting better!",
     "ok": [
      3,
      6,
      14,
      31
     ],
     "notes": {
      "21": "*always complaining* — брат вечно жалуется: это раздражение, а не перемена."
     },
     "why": "Перемены: is changing, is growing bigger, are getting busier, is getting better. А is always complaining — раздражение.",
     "retry": {
      "task": "Нажми на глаголы с -ing, которые рассказывают о *переменах* (что становится другим).",
      "text": "The weather is changing. The days are getting shorter and it's getting colder every day. My dog is always sleeping by the fire now. And my sister is constantly asking for hot chocolate!",
      "ok": [
       3,
       7,
       11
      ],
      "notes": {
       "19": "*always sleeping* — собака вечно спит у камина: это «всё время», а не перемена.",
       "29": "*constantly asking* — сестра постоянно просит какао: это «всё время», а не перемена."
      },
      "why": "Перемены: is changing, are getting shorter, is getting colder. А always sleeping и constantly asking — «вечно, всё время»."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "I — am, he / she / it — is, we / you / they — are. После am / is / are (и после always / constantly) — глагол с -ing; у глаголов на -e буква e перед -ing выпадает, у get t удваивается.",
   "items": [
    {
     "s": "My sister is always borrow my clothes!",
     "bad": 4,
     "fix": [
      "borrowing"
     ],
     "why": "После always нужен глагол с -ing: is always *borrowing*.",
     "wrong": [
      {
       "a": [
        "borrows",
        "borrowed"
       ],
       "why": "После is always — только глагол с -ing: *borrowing*."
      },
      {
       "a": [
        "borowing"
       ],
       "why": "borrow пишется с двумя r: *borrowing*."
      }
     ],
     "retry": {
      "s": "You're constantly lose your phone!",
      "bad": 2,
      "fix": [
       "losing"
      ],
      "why": "После constantly нужен глагол с -ing: you're constantly *losing*. У lose e выпадает.",
      "wrong": [
       {
        "a": [
         "loseing"
        ],
        "why": "У lose перед -ing e выпадает: *losing*."
       },
       {
        "a": [
         "loosing"
        ],
        "why": "lose пишется с одной o: *losing*."
       }
      ]
     }
    },
    {
     "s": "My parents is always telling me to tidy my room!",
     "bad": 2,
     "fix": [
      "are"
     ],
     "why": "my parents — они (they), поэтому *are* always telling.",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "am — только с I. С my parents (they) — *are*."
      }
     ],
     "retry": {
      "s": "Tom are always making jokes in class!",
      "bad": 1,
      "fix": [
       "is"
      ],
      "why": "Tom — он один, поэтому *is* always making.",
      "wrong": [
       {
        "a": [
         "am"
        ],
        "why": "am — только с I. С Tom (he) — *is*."
       }
      ]
     }
    },
    {
     "s": "The weather is get worse.",
     "bad": 3,
     "fix": [
      "getting"
     ],
     "why": "После is нужен глагол с -ing: The weather is *getting* worse. У get t удваивается.",
     "wrong": [
      {
       "a": [
        "geting"
       ],
       "why": "У get перед -ing t удваивается: *getting*."
      }
     ],
     "retry": {
      "s": "My English is improve.",
      "bad": 3,
      "fix": [
       "improving"
      ],
      "why": "После is нужен глагол с -ing: My English is *improving*.",
      "wrong": [
       {
        "a": [
         "improveing"
        ],
        "why": "У improve перед -ing e выпадает: *improving*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с раздражением",
   "hint": "Раздражение: кто + am / is / are + слово из скобок + глагол с -ing.",
   "items": [
    {
     "src": "My brother takes my things. (always)",
     "task": "Перепиши так, чтобы было слышно раздражение: «вечно он берёт мои вещи!»",
     "answers": [
      "My brother is always taking my things!",
      "My brother's always taking my things!"
     ],
     "why": "Раздражение: My brother *is always taking* my things!",
     "wrong": [
      {
       "a": [
        "My brother always takes my things!",
        "My brother always takes my things."
       ],
       "why": "always takes — спокойный факт. Раздражение — *is always taking*."
      },
      {
       "a": [
        "My brother always is taking my things!",
        "My brother always is taking my things."
       ],
       "why": "always ставим после is: *is always taking*."
      },
      {
       "a": [
        "My brother is always takeing my things!",
        "My brother is always takeing my things."
       ],
       "why": "У take перед -ing e выпадает: *taking*."
      }
     ],
     "other": "Поставь is always перед глаголом и добавь -ing.",
     "retry": {
      "src": "You interrupt me. (constantly)",
      "task": "Перепиши так, чтобы было слышно раздражение: «ты постоянно меня перебиваешь!»",
      "answers": [
       "You're constantly interrupting me!",
       "You are constantly interrupting me!"
      ],
      "why": "Раздражение: You *are constantly interrupting* me!",
      "wrong": [
       {
        "a": [
         "You constantly interrupt me!",
         "You constantly interrupt me."
        ],
        "why": "Так звучит спокойно. Раздражение — *are constantly interrupting*."
       },
       {
        "a": [
         "You constantly are interrupting me!",
         "You constantly are interrupting me."
        ],
        "why": "constantly ставим после are: *are constantly interrupting*."
       }
      ],
      "other": "Поставь are constantly перед глаголом и добавь -ing."
     }
    },
    {
     "src": "Our neighbours make noise. (always)",
     "task": "Перепиши так, чтобы было слышно раздражение: «вечно они шумят!»",
     "answers": [
      "Our neighbours are always making noise!"
     ],
     "why": "Раздражение: Our neighbours *are always making* noise!",
     "wrong": [
      {
       "a": [
        "Our neighbours always make noise!",
        "Our neighbours always make noise."
       ],
       "why": "always make — звучит спокойно. Раздражение — *are always making*."
      },
      {
       "a": [
        "Our neighbours always are making noise!",
        "Our neighbours always are making noise."
       ],
       "why": "always ставим после are: *are always making*."
      },
      {
       "a": [
        "Our neighbours are always makeing noise!",
        "Our neighbours are always makeing noise."
       ],
       "why": "У make перед -ing e выпадает: *making*."
      }
     ],
     "other": "Поставь are always перед глаголом и добавь -ing.",
     "retry": {
      "src": "My little sister asks silly questions. (constantly)",
      "task": "Перепиши так, чтобы было слышно раздражение: «она постоянно задаёт глупые вопросы!»",
      "answers": [
       "My little sister is constantly asking silly questions!",
       "My little sister's constantly asking silly questions!"
      ],
      "why": "Раздражение: My little sister *is constantly asking* silly questions!",
      "wrong": [
       {
        "a": [
         "My little sister constantly asks silly questions!",
         "My little sister constantly asks silly questions."
        ],
        "why": "constantly asks — звучит спокойно. Раздражение — *is constantly asking*."
       },
       {
        "a": [
         "My little sister constantly is asking silly questions!",
         "My little sister constantly is asking silly questions."
        ],
        "why": "constantly ставим после is: *is constantly asking*."
       }
      ],
      "other": "Поставь is constantly перед глаголом и добавь -ing."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Собери предложения",
   "hint": "Смотри, кто делает и что уже есть в начале: am / is / are, always, getting. Соединяй так, чтобы получилось правильно и со смыслом.",
   "items": [
    {
     "pairs": [
      {
       "l": "It's getting",
       "r": "dark — let's go home.",
       "why": "It's getting dark — темнеет (перемена)."
      },
      {
       "l": "You're always",
       "r": "forgetting my birthday!",
       "why": "You're always forgetting — вечно забываешь (раздражение)."
      },
      {
       "l": "Her Spanish",
       "r": "is improving fast.",
       "why": "Her Spanish is improving — испанский становится лучше (перемена)."
      },
      {
       "l": "More and more people",
       "r": "are riding bikes these days.",
       "why": "people — они, поэтому are riding (перемена: всё больше людей)."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "The weather is",
        "r": "getting warmer.",
        "why": "The weather is getting warmer — теплеет (перемена)."
       },
       {
        "l": "My little brother is constantly",
        "r": "asking silly questions!",
        "why": "is constantly asking — постоянно задаёт глупые вопросы (раздражение)."
       },
       {
        "l": "Our town",
        "r": "is growing very fast.",
        "why": "Our town is growing — город растёт (перемена)."
       },
       {
        "l": "Food prices",
        "r": "are going up.",
        "why": "prices — их много, поэтому are going up (перемена: цены растут)."
       }
      ]
     }
    }
   ]
  }
 ]
};
