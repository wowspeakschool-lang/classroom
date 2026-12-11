/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-ing-subject-spend",
 "grade": 11,
 "group": "10+",
 "module": "Module 3 · Responsibility",
 "topic": "Infinitive / -ing form",
 "title": "-ing form: Breaking the law is wrong. I spent hours looking.",
 "memo": {
  "rule": "Глагол с {o:‑ing} может стоять в начале предложения — как название действия: {o:Shoplifting} is a crime. После {p:spend / waste / lose} + время или деньги второй глагол тоже с {o:‑ing}.",
  "table": {
   "title": "‑ing в начале предложения",
   "head": [
    "",
    "Схема",
    "Пример"
   ],
   "rows": [
    [
     "*действие*",
     "{o:V‑ing} + {b:is}",
     "{o:Shoplifting} {b:is} a crime.\nМагазинная кража — преступление."
    ],
    [
     "*действие + что*",
     "{o:V‑ing} + что + {b:makes}",
     "{o:Helping} people {b:makes} me happy.\nМне приятно помогать людям."
    ],
    [
     "*не делать*",
     "{r:Not} + {o:V‑ing} + {b:is}",
     "{r:Not} {o:wearing} a helmet {b:is} dangerous.\nНе носить шлем — опасно."
    ]
   ]
  },
  "tables": [
   {
    "title": "spend / waste / lose + время + ‑ing",
    "head": [
     "Глагол",
     "Схема",
     "Пример"
    ],
    "rows": [
     [
      "{p:spend}\nпровести, потратить",
      "время + {o:V‑ing}",
      "I {p:spent} two hours {o:writing} my essay.\nЯ два часа писал сочинение."
     ],
     [
      "{p:waste}\nпотратить зря",
      "время, деньги\n+ {o:V‑ing}",
      "Don't {p:waste} time {o:worrying}.\nНе трать время на переживания."
     ],
     [
      "{p:lose}\nпотерять",
      "время + {o:V‑ing}",
      "We {p:lost} an hour {o:looking} for the keys.\nМы потеряли час на поиски ключей."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Help others is important.",
    "good": "Helping others is important.",
    "why": "В начале предложения — ‑ing: *Helping*."
   },
   {
    "bad": "I spent two hours to write my essay.",
    "good": "I spent two hours writing my essay.",
    "why": "После *spend* + время — ‑ing, не to."
   },
   {
    "bad": "Breaking the rules are wrong.",
    "good": "Breaking the rules is wrong.",
    "why": "‑ing-действие — это «оно»: *is*, не are."
   }
  ],
  "remember": "Действие с {o:‑ing} в начале — это «оно» (it): {o:Voting} {b:is} important. {o:Recycling} {b:helps} nature.",
  "note": "spend money *on* + предмет: I spent £20 *on* a book. Но spend money + V‑ing: I spent £20 *buying* presents.",
  "examples": [
   {
    "en": "Breaking the law is never a good idea.",
    "ru": "Нарушать закон — всегда плохая идея."
   },
   {
    "en": "Voting is both a right and a responsibility.",
    "ru": "Голосовать — это и право, и обязанность."
   },
   {
    "en": "She spent the weekend helping at the shelter.",
    "ru": "Она провела выходные, помогая в приюте."
   },
   {
    "en": "Don't waste your money buying junk food.",
    "ru": "Не трать деньги зря на вредную еду."
   },
   {
    "en": "We lost a lot of time waiting for the bus.",
    "ru": "Мы потеряли много времени в ожидании автобуса."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "В начале предложения действие — с -ing, и дальше глагол как после it. После *spend / waste / lose* + время — -ing.",
   "items": [
    {
     "q": "___ from shops is a serious crime.",
     "opts": [
      {
       "t": "Stealing",
       "ok": true,
       "why": "Название действия в начале предложения — с -ing: *Stealing*."
      },
      {
       "t": "Steal",
       "why": "Простой глагол в начале — это приказ «Воруй!». Нужно название действия: *Stealing*."
      },
      {
       "t": "Steals",
       "why": "*Steals* — «он ворует». Нужно название действия: *Stealing*."
      }
     ],
     "retry": {
      "q": "___ graffiti on other people's walls is vandalism.",
      "opts": [
       {
        "t": "Painting",
        "ok": true,
        "why": "Название действия в начале предложения — с -ing: *Painting*."
       },
       {
        "t": "Paint",
        "why": "Простой глагол в начале — это приказ. Нужно название действия: *Painting*."
       },
       {
        "t": "Paints",
        "why": "*Paints* — «он рисует». Нужно название действия: *Painting*."
       }
      ]
     }
    },
    {
     "q": "Recycling plastic ___ the environment.",
     "opts": [
      {
       "t": "helps",
       "ok": true,
       "why": "-ing-действие — это «оно» (it): *helps*."
      },
      {
       "t": "help",
       "why": "*Recycling* — одно действие, как it: нужно *helps*."
      },
      {
       "t": "are helping",
       "why": "*Recycling* — одно действие, как it: *helps*, не are."
      }
     ],
     "retry": {
      "q": "Following the rules ___ everyone safe.",
      "opts": [
       {
        "t": "keeps",
        "ok": true,
        "why": "-ing-действие — это «оно» (it): *keeps*."
       },
       {
        "t": "keep",
        "why": "*Following the rules* — одно действие, как it: нужно *keeps*."
       },
       {
        "t": "are keeping",
        "why": "*Following the rules* — одно действие, как it: *keeps*, не are."
       }
      ]
     }
    },
    {
     "q": "Jake spent the whole weekend ___ for his exams.",
     "opts": [
      {
       "t": "revising",
       "ok": true,
       "why": "После *spend / waste / lose* + время/деньги — глагол с -ing: *revising*."
      },
      {
       "t": "to revise",
       "why": "После *spend / waste / lose* + время/деньги — глагол с -ing, не to: *revising*."
      },
      {
       "t": "revise",
       "why": "После *spend / waste / lose* + время/деньги — глагол с -ing: *revising*."
      }
     ],
     "retry": {
      "q": "Don't waste your money ___ things you don't need.",
      "opts": [
       {
        "t": "buying",
        "ok": true,
        "why": "После *spend / waste / lose* + время/деньги — глагол с -ing: *buying*."
       },
       {
        "t": "to buy",
        "why": "После *spend / waste / lose* + время/деньги — глагол с -ing, не to: *buying*."
       },
       {
        "t": "buy",
        "why": "После *spend / waste / lose* + время/деньги — глагол с -ing: *buying*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Действие в начале",
   "hint": "Ищи -ing, которое отвечает на вопрос «что?» и стоит перед своим глаголом (is, makes…). -ing после am/is/are — это «сейчас», его не отмечай.",
   "items": [
    {
     "task": "Нажми на все -ing-формы, которые называют действие, о котором говорится в предложении.",
     "text": "Voting is a right and a responsibility. My sister is reading about it now. Learning about your rights is important, and taking part in elections makes you a real citizen.",
     "ok": [
      0,
      14,
      21
     ],
     "notes": {
      "10": "is *reading* — «читает сейчас», это не название действия."
     },
     "why": "Название действия: *Voting* is…, *Learning* … is…, *taking* part … makes…. А *is reading* — «читает сейчас».",
     "retry": {
      "task": "Нажми на все -ing-формы, которые называют действие, о котором говорится в предложении.",
      "text": "Volunteering is very popular in our town. Today my friends are cleaning the park. Picking up litter isn't fun, but helping the town feels great.",
      "ok": [
       0,
       14,
       20
      ],
      "notes": {
       "11": "are *cleaning* — «убирают сейчас», это не название действия."
      },
      "why": "Название действия: *Volunteering* is…, *Picking* up litter isn't…, *helping* the town feels…. А *are cleaning* — «убирают сейчас»."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "hint": "-ing-действие в начале — как it: is, makes, teaches. После *spend / waste / lose* + время — -ing.",
   "items": [
    {
     "q": "Breaking the law ___ (be) never a good idea.",
     "answers": [
      "is"
     ],
     "why": "*Breaking the law* — одно действие, как it: *is*.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "-ing-действие — как it: *is*, не are."
      },
      {
       "a": [
        "be"
       ],
       "why": "Нужна форма для it: *is*."
      }
     ],
     "other": "Нужна форма как после it: is.",
     "retry": {
      "q": "Doing community service ___ (teach) young people a lot.",
      "answers": [
       "teaches"
      ],
      "why": "*Doing community service* — одно действие, как it: *teaches*.",
      "wrong": [
       {
        "a": [
         "teach"
        ],
        "why": "-ing-действие — как it: нужно *teaches*."
       },
       {
        "a": [
         "are teaching"
        ],
        "why": "-ing-действие — как it: *teaches*."
       }
      ],
      "other": "Нужна форма как после it: teaches."
     }
    },
    {
     "q": "We wasted a whole hour ___ (wait) for the bus.",
     "answers": [
      "waiting"
     ],
     "why": "После *spend / waste / lose* + время/деньги — глагол с -ing: *waiting*.",
     "wrong": [
      {
       "a": [
        "to wait"
       ],
       "why": "После *spend / waste / lose* + время/деньги — глагол с -ing, не to: *waiting*."
      },
      {
       "a": [
        "wait"
       ],
       "why": "После *spend / waste / lose* + время/деньги — глагол с -ing: *waiting*."
      }
     ],
     "other": "Нужна -ing-форма: waiting.",
     "retry": {
      "q": "The police spent weeks ___ (look) for the stolen painting.",
      "answers": [
       "looking"
      ],
      "why": "После *spend / waste / lose* + время/деньги — глагол с -ing: *looking*.",
      "wrong": [
       {
        "a": [
         "to look"
        ],
        "why": "После *spend / waste / lose* + время/деньги — глагол с -ing, не to: *looking*."
       },
       {
        "a": [
         "look"
        ],
        "why": "После *spend / waste / lose* + время/деньги — глагол с -ing: *looking*."
       }
      ],
      "other": "Нужна -ing-форма: looking."
     }
    },
    {
     "q": "I lost a lot of time ___ (try) to fix my bike.",
     "answers": [
      "trying"
     ],
     "why": "После *spend / waste / lose* + время/деньги — глагол с -ing: *trying*.",
     "wrong": [
      {
       "a": [
        "to try"
       ],
       "why": "После *spend / waste / lose* + время/деньги — глагол с -ing, не to: *trying*."
      },
      {
       "a": [
        "try"
       ],
       "why": "После *spend / waste / lose* + время/деньги — глагол с -ing: *trying*."
      }
     ],
     "other": "Нужна -ing-форма: trying.",
     "retry": {
      "q": "Mum spent £50 ___ (buy) presents for the family.",
      "answers": [
       "buying"
      ],
      "why": "*spend* + деньги + -ing: *buying*.",
      "wrong": [
       {
        "a": [
         "to buy"
        ],
        "why": "После *spend* + деньги — -ing, не to: *buying*."
       },
       {
        "a": [
         "on buy"
        ],
        "why": "*on* ставят перед предметом (on presents). С глаголом — просто -ing: *buying*."
       }
      ],
      "other": "Нужна -ing-форма: buying."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини с переводом",
   "hint": "-ing в начале = название действия («голосовать», «помогать»). spend / waste / lose + время + -ing.",
   "items": [
    {
     "pairs": [
      {
       "l": "Voting is a responsibility.",
       "r": "Голосовать — это обязанность.",
       "why": "*Voting* — название действия «голосовать»."
      },
      {
       "l": "I spent an hour cleaning my room.",
       "r": "Я час убирал свою комнату.",
       "why": "*spent an hour cleaning* — провёл час, убирая."
      },
      {
       "l": "Don't waste time arguing.",
       "r": "Не трать время на споры.",
       "why": "*waste time arguing* — тратить время на споры."
      },
      {
       "l": "Not telling the truth is wrong.",
       "r": "Не говорить правду — плохо.",
       "why": "*Not telling* — «не говорить»."
      },
      {
       "l": "We lost two hours queuing.",
       "r": "Мы потеряли два часа в очереди.",
       "why": "*lost two hours queuing* — потеряли два часа, стоя в очереди."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Cycling keeps you fit.",
        "r": "Езда на велосипеде помогает быть в форме.",
        "why": "*Cycling* — название действия «ездить на велосипеде»."
       },
       {
        "l": "She spent the day helping at the shelter.",
        "r": "Она весь день помогала в приюте.",
        "why": "*spent the day helping* — провела день, помогая."
       },
       {
        "l": "He wasted his money buying junk food.",
        "r": "Он зря потратил деньги на вредную еду.",
        "why": "*wasted his money buying* — потратил зря, покупая."
       },
       {
        "l": "Being polite costs nothing.",
        "r": "Быть вежливым ничего не стоит.",
        "why": "*Being polite* — «быть вежливым»."
       },
       {
        "l": "I lost an hour looking for my phone.",
        "r": "Я потерял час на поиски телефона.",
        "why": "*lost an hour looking* — потерял час, ища."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как прошли выходные",
   "hint": "После *spend / waste* + время — -ing. Действие в начале предложения — с -ing и как it (is).",
   "items": [
    {
     "names": [
      "Olivia",
      "Daniel"
     ],
     "scene": "Оливия и Дэниел в понедельник рассказывают друг другу о выходных.",
     "lines": [
      {
       "who": 1,
       "t": "Hi Olivia! How was your weekend?"
      },
      {
       "who": 0,
       "t": "Awful! I spent the whole of Saturday ___ my history project.",
       "opts": [
        {
         "t": "finishing",
         "ok": true,
         "why": "После *spend / waste / lose* + время/деньги — глагол с -ing: *finishing*."
        },
        {
         "t": "to finish",
         "why": "После *spend / waste / lose* + время/деньги — глагол с -ing, не to: *finishing*."
        },
        {
         "t": "finish",
         "why": "После *spend / waste / lose* + время/деньги — глагол с -ing: *finishing*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh no. And Sunday?"
      },
      {
       "who": 0,
       "t": "Much better. ___ at the animal shelter is always fun.",
       "opts": [
        {
         "t": "Volunteering",
         "ok": true,
         "why": "Название действия в начале — с -ing: *Volunteering*."
        },
        {
         "t": "Volunteer",
         "why": "Простой глагол в начале — это приказ. Нужно *Volunteering*."
        },
        {
         "t": "Volunteers",
         "why": "*Volunteers* — «волонтёры», люди. Нужно действие: *Volunteering*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Lucky you! I wasted hours ___ for my lost phone.",
       "opts": [
        {
         "t": "looking",
         "ok": true,
         "why": "После *spend / waste / lose* + время/деньги — глагол с -ing: *looking*."
        },
        {
         "t": "to look",
         "why": "После *spend / waste / lose* + время/деньги — глагол с -ing, не to: *looking*."
        },
        {
         "t": "look",
         "why": "После *spend / waste / lose* + время/деньги — глагол с -ing: *looking*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Ha! Losing things ___ so annoying!",
       "opts": [
        {
         "t": "is",
         "ok": true,
         "why": "*Losing things* — одно действие, как it: *is*."
        },
        {
         "t": "are",
         "why": "-ing-действие — как it: *is*, не are."
        },
        {
         "t": "be",
         "why": "Нужна форма для it: *is*."
        }
       ]
      }
     ],
     "why": "*spend / waste* + время + -ing; -ing-действие в начале — как it: *is*.",
     "retry": {
      "names": [
       "Ella",
       "Ryan"
      ],
      "scene": "Элла и Райан готовят школьный проект о правах подростков.",
      "lines": [
       {
        "who": 0,
        "t": "Ryan, we've spent two lessons ___ about our project!",
        "opts": [
         {
          "t": "talking",
          "ok": true,
          "why": "После *spend / waste / lose* + время/деньги — глагол с -ing: *talking*."
         },
         {
          "t": "to talk",
          "why": "После *spend / waste / lose* + время/деньги — глагол с -ing, не to: *talking*."
         },
         {
          "t": "talk",
          "why": "После *spend / waste / lose* + время/деньги — глагол с -ing: *talking*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I know. ___ a topic is the hardest part.",
        "opts": [
         {
          "t": "Choosing",
          "ok": true,
          "why": "Название действия в начале — с -ing: *Choosing*."
         },
         {
          "t": "Choose",
          "why": "Простой глагол в начале — это приказ. Нужно *Choosing*."
         },
         {
          "t": "Chooses",
          "why": "*Chooses* — «он выбирает». Нужно действие: *Choosing*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What about voting? Voting at 16 ___ a hot topic.",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "*Voting at 16* — одно действие, как it: *is*."
         },
         {
          "t": "are",
          "why": "-ing-действие — как it: *is*, не are."
         },
         {
          "t": "be",
          "why": "Нужна форма для it: *is*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Good idea! Let's not waste any more time ___.",
        "opts": [
         {
          "t": "arguing",
          "ok": true,
          "why": "После *spend / waste / lose* + время/деньги — глагол с -ing: *arguing*."
         },
         {
          "t": "to argue",
          "why": "После *spend / waste / lose* + время/деньги — глагол с -ing, не to: *arguing*."
         },
         {
          "t": "argue",
          "why": "После *spend / waste / lose* + время/деньги — глагол с -ing: *arguing*."
         }
        ]
       }
      ],
      "why": "*spend / waste* + время + -ing; -ing-действие в начале — с -ing и как it: *is*."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "-ing или to?",
   "hint": "*spend / waste / lose* + время — -ing. *decide, want, hope, plan, promise, agree* — to.",
   "items": [
    {
     "cols": [
      "+ V-ing",
      "+ to + V"
     ],
     "why": "После *spend / waste / lose* + время — -ing. После *decide, want, hope* — to.",
     "cards": [
      {
       "t": "spend an hour …",
       "c": 0,
       "why": "*spend* + время + -ing: spend an hour *reading*."
      },
      {
       "t": "waste money …",
       "c": 0,
       "why": "*waste* + деньги + -ing: waste money *buying*."
      },
      {
       "t": "lose time …",
       "c": 0,
       "why": "*lose* + время + -ing: lose time *looking*."
      },
      {
       "t": "decide …",
       "c": 1,
       "why": "*decide* + to: decide *to go*."
      },
      {
       "t": "want …",
       "c": 1,
       "why": "*want* + to: want *to help*."
      },
      {
       "t": "hope …",
       "c": 1,
       "why": "*hope* + to: hope *to win*."
      }
     ],
     "retry": {
      "cols": [
       "+ V-ing",
       "+ to + V"
      ],
      "why": "После *spend / waste / lose* + время — -ing. После *plan, promise, agree* — to.",
      "cards": [
       {
        "t": "spend the day …",
        "c": 0,
        "why": "*spend* + время + -ing: spend the day *cleaning*."
       },
       {
        "t": "waste time …",
        "c": 0,
        "why": "*waste* + время + -ing: waste time *worrying*."
       },
       {
        "t": "lose a lot of time …",
        "c": 0,
        "why": "*lose* + время + -ing: lose time *waiting*."
       },
       {
        "t": "plan …",
        "c": 1,
        "why": "*plan* + to: plan *to visit*."
       },
       {
        "t": "promise …",
        "c": 1,
        "why": "*promise* + to: promise *to call*."
       },
       {
        "t": "agree …",
        "c": 1,
        "why": "*agree* + to: agree *to help*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "Начни с -ing и поставь глагол как после it. С *spend / waste* — время + -ing.",
   "items": [
    {
     "src": "It is dangerous to swim in this river.",
     "task": "Начни с -ing: Swimming …",
     "answers": [
      "Swimming in this river is dangerous."
     ],
     "why": "Действие в начале — с -ing, дальше *is*: *Swimming* in this river *is* dangerous.",
     "wrong": [
      {
       "a": [
        "Swim in this river is dangerous."
       ],
       "why": "В начале нужно название действия: *Swimming*."
      },
      {
       "a": [
        "Swimming in this river are dangerous."
       ],
       "why": "-ing-действие — как it: *is*."
      }
     ],
     "other": "Схема: Swimming … is dangerous.",
     "retry": {
      "src": "It is illegal to steal from shops.",
      "task": "Начни с -ing: Stealing …",
      "answers": [
       "Stealing from shops is illegal."
      ],
      "why": "Действие в начале — с -ing, дальше *is*: *Stealing* from shops *is* illegal.",
      "wrong": [
       {
        "a": [
         "Steal from shops is illegal."
        ],
        "why": "В начале нужно название действия: *Stealing*."
       },
       {
        "a": [
         "Stealing from shops are illegal."
        ],
        "why": "-ing-действие — как it: *is*."
       }
      ],
      "other": "Схема: Stealing … is illegal."
     }
    },
    {
     "src": "I cleaned my room. It took me two hours.",
     "task": "Используй spend: I spent …",
     "answers": [
      "I spent two hours cleaning my room."
     ],
     "why": "*spend* + время + -ing: I spent two hours *cleaning*.",
     "wrong": [
      {
       "a": [
        "I spent two hours to clean my room."
       ],
       "why": "После *spend / waste / lose* + время/деньги — глагол с -ing, не to: *cleaning*."
      },
      {
       "a": [
        "I spent two hours clean my room."
       ],
       "why": "После *spend / waste / lose* + время/деньги — глагол с -ing: *cleaning*."
      }
     ],
     "other": "Схема: I spent two hours + V-ing …",
     "retry": {
      "src": "We looked for a parking space. It took us half an hour.",
      "task": "Используй spend: We spent …",
      "answers": [
       "We spent half an hour looking for a parking space."
      ],
      "why": "*spend* + время + -ing: We spent half an hour *looking*.",
      "wrong": [
       {
        "a": [
         "We spent half an hour to look for a parking space."
        ],
        "why": "После *spend / waste / lose* + время/деньги — глагол с -ing, не to: *looking*."
       },
       {
        "a": [
         "We spent half an hour look for a parking space."
        ],
        "why": "После *spend / waste / lose* + время/деньги — глагол с -ing: *looking*."
       }
      ],
      "other": "Схема: We spent half an hour + V-ing …"
     }
    },
    {
     "src": "Don't argue with him. It's a waste of time.",
     "task": "Используй waste: Don't waste …",
     "answers": [
      "Don't waste time arguing with him.",
      "Don't waste your time arguing with him.",
      "Do not waste time arguing with him.",
      "Do not waste your time arguing with him."
     ],
     "why": "*waste* + время + -ing: Don't waste time *arguing*.",
     "wrong": [
      {
       "a": [
        "Don't waste time to argue with him.",
        "Don't waste your time to argue with him."
       ],
       "why": "После *spend / waste / lose* + время/деньги — глагол с -ing, не to: *arguing*."
      }
     ],
     "other": "Схема: Don't waste time + V-ing …",
     "retry": {
      "src": "Don't worry about the test. It's a waste of time.",
      "task": "Используй waste: Don't waste …",
      "answers": [
       "Don't waste time worrying about the test.",
       "Don't waste your time worrying about the test.",
       "Do not waste time worrying about the test.",
       "Do not waste your time worrying about the test."
      ],
      "why": "*waste* + время + -ing: Don't waste time *worrying*.",
      "wrong": [
       {
        "a": [
         "Don't waste time to worry about the test.",
         "Don't waste your time to worry about the test."
        ],
        "why": "После *spend / waste / lose* + время/деньги — глагол с -ing, не to: *worrying*."
       }
      ],
      "other": "Схема: Don't waste time + V-ing …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь первое слово предложения и глагол после *spend / waste* + время.",
   "items": [
    {
     "s": "Respect other people's rights is important.",
     "bad": 0,
     "fix": [
      "Respecting"
     ],
     "why": "Действие в начале — с -ing: *Respecting* other people's rights is important.",
     "wrong": [
      {
       "a": [
        "To respecting"
       ],
       "why": "Нужно просто -ing: *Respecting*."
      }
     ],
     "pick": {
      "4": "*is* стоит правильно: -ing-действие — как it.",
      "5": "*important* стоит правильно."
     },
     "retry": {
      "s": "Protect the environment is everyone's responsibility.",
      "bad": 0,
      "fix": [
       "Protecting"
      ],
      "why": "Действие в начале — с -ing: *Protecting* the environment is…",
      "wrong": [
       {
        "a": [
         "Protects"
        ],
        "why": "*Protects* — «он защищает». Нужно действие: *Protecting*."
       }
      ],
      "pick": {
       "3": "*is* стоит правильно: -ing-действие — как it.",
       "5": "*responsibility* стоит правильно."
      }
     }
    },
    {
     "s": "She spent all evening chat online.",
     "bad": 4,
     "fix": [
      "chatting"
     ],
     "why": "После *spend / waste / lose* + время/деньги — глагол с -ing: *chatting*.",
     "wrong": [
      {
       "a": [
        "to chat"
       ],
       "why": "После *spend / waste / lose* + время/деньги — глагол с -ing, не to: *chatting*."
      }
     ],
     "pick": {
      "1": "*spent* стоит правильно — ошибка в глаголе дальше.",
      "5": "*online* стоит правильно."
     },
     "retry": {
      "s": "They wasted a lot of money repair the old car.",
      "bad": 6,
      "fix": [
       "repairing"
      ],
      "why": "После *spend / waste / lose* + время/деньги — глагол с -ing: *repairing*.",
      "wrong": [
       {
        "a": [
         "to repair"
        ],
        "why": "После *spend / waste / lose* + время/деньги — глагол с -ing, не to: *repairing*."
       }
      ],
      "pick": {
       "1": "*wasted* стоит правильно — ошибка в глаголе дальше.",
       "9": "*car* стоит правильно."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Действие в начале — -ing + глагол как после it. После *spend / waste / lose* + время — -ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "-ing-действие в начале — как it (is, makes). *spend / waste / lose* + время + -ing.",
     "rows": [
      {
       "s": "Cheating in exams is wrong.",
       "ok": true,
       "why": "-ing-действие + *is* — верно.",
       "brief": "Верно."
      },
      {
       "s": "Learn about your rights is important.",
       "ok": false,
       "why": "В начале нужно название действия: *Learning* about your rights…",
       "brief": "Нужно Learning."
      },
      {
       "s": "I spent the morning tidying the garage.",
       "ok": true,
       "why": "*spent* + время + -ing — верно.",
       "brief": "Верно."
      },
      {
       "s": "Don't waste time to complain.",
       "ok": false,
       "why": "После *spend / waste / lose* + время/деньги — глагол с -ing: Don't waste time *complaining*.",
       "brief": "Нужно complaining."
      },
      {
       "s": "Not wearing a seatbelt is against the law.",
       "ok": true,
       "why": "*Not* + -ing в начале + *is* — верно.",
       "brief": "Верно."
      },
      {
       "s": "Helping others make me happy.",
       "ok": false,
       "why": "-ing-действие — как it: Helping others *makes* me happy.",
       "brief": "Нужно makes."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "-ing-действие в начале — как it (is). *spend / waste / lose* + время + -ing.",
      "rows": [
       {
        "s": "Picking flowers in the park is not allowed.",
        "ok": true,
        "why": "-ing-действие + *is* — верно.",
        "brief": "Верно."
       },
       {
        "s": "Break the rules is never cool.",
        "ok": false,
        "why": "В начале нужно название действия: *Breaking* the rules…",
        "brief": "Нужно Breaking."
       },
       {
        "s": "We lost an hour waiting for the train.",
        "ok": true,
        "why": "*lost* + время + -ing — верно.",
        "brief": "Верно."
       },
       {
        "s": "He spent his pocket money to buy sweets.",
        "ok": false,
        "why": "*spend* + деньги + -ing: He spent his pocket money *buying* sweets.",
        "brief": "Нужно buying."
       },
       {
        "s": "Being honest is important.",
        "ok": true,
        "why": "*Being honest* + *is* — верно.",
        "brief": "Верно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Одно слово лишнее. Действие в начале — с -ing; после *spend / waste* + время — -ing.",
   "items": [
    {
     "ru": "Помогать пожилым людям — наша обязанность.",
     "words": [
      "Helping",
      "elderly",
      "people",
      "is",
      "our",
      "responsibility"
     ],
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "В начале предложения нужно -ing, to не нужен: *Helping*."
     },
     "answer": "Helping elderly people is our responsibility.",
     "why": "Действие в начале — с -ing: *Helping* … is…",
     "other": "Начни с Helping …",
     "retry": {
      "ru": "Кататься здесь на скейте запрещено.",
      "words": [
       "Skateboarding",
       "here",
       "is",
       "not",
       "allowed"
      ],
      "extra": [
       "to"
      ],
      "extraWhy": {
       "to": "В начале предложения нужно -ing, to не нужен: *Skateboarding*."
      },
      "answer": "Skateboarding here is not allowed.",
      "why": "Действие в начале — с -ing: *Skateboarding* … is not allowed.",
      "other": "Начни с Skateboarding …",
      "alt": [
       "Skateboarding is not allowed here."
      ]
     }
    },
    {
     "ru": "Я потратил весь вечер на подготовку к тесту.",
     "words": [
      "I",
      "spent",
      "the",
      "whole",
      "evening",
      "preparing",
      "for",
      "the",
      "test"
     ],
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "После *spend* + время — -ing, to не нужен: *preparing*."
     },
     "answer": "I spent the whole evening preparing for the test.",
     "why": "*spend* + время + -ing: spent the whole evening *preparing*.",
     "other": "Начни с I spent …",
     "retry": {
      "ru": "Не тратьте время на жалобы.",
      "words": [
       "Don't",
       "waste",
       "time",
       "complaining"
      ],
      "extra": [
       "to"
      ],
      "extraWhy": {
       "to": "После *waste* + время — -ing, to не нужен: *complaining*."
      },
      "answer": "Don't waste time complaining.",
      "why": "*waste* + время + -ing: waste time *complaining*.",
      "other": "Начни с Don't waste …"
     }
    }
   ]
  }
 ]
};
