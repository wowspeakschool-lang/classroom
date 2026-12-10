/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-present-perfect-continuous-more",
 "grade": 9,
 "group": "10+",
 "module": "Module 1 · Celebrations",
 "topic": "Present Perfect Continuous",
 "title": "Present Perfect Continuous: снова и снова, раздражение",
 "memo": {
  "rule": "Ещё два случая Present Perfect Continuous ({g:have / has} {b:been} V{o:‑ing}): действие *повторяется снова и снова* до сих пор — и *раздражение*: кто-то всё время что-то делает, и это злит.",
  "table": {
   "head": [
    "",
    "Что значит",
    "Пример"
   ],
   "rows": [
    [
     "*снова\nи снова*",
     "много раз, до сих пор",
     "Kate{g:'s} {b:been} call{o:ing} me all day.\nКейт звонит мне весь день."
    ],
    [
     "*злюсь*",
     "кто-то всё время так делает",
     "Who{g:'s} {b:been} eat{o:ing} my cake?!\nКто ел мой торт?!"
    ],
    [
     "*сколько\nраз*",
     "не Continuous, а {g:have / has} + {p:V3}",
     "Kate{g:'s} {p:called} me {p:five times}.\nКейт звонила мне пять раз."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "She has been calling me five times today.",
    "good": "She has called me five times today.",
    "why": "Точное число раз — *have / has + V3*, без been и -ing."
   },
   {
    "bad": "My brother is taking my things all week!",
    "good": "My brother has been taking my things all week!",
    "why": "Повторяется до сих пор (all week) — *has been* + V‑ing."
   },
   {
    "bad": "Who have been using my phone?",
    "good": "Who has been using my phone?",
    "why": "После *Who* — *has*, как после he / she."
   }
  ],
  "remember": "Злюсь, что кто-то всё время так делает: *Who{g:'s} {b:been} us{o:ing} my…?!* А если считаешь, сколько раз, — {g:have / has} + {p:V3}: I{g:'ve} {p:asked} you {p:three times}!",
  "note": "Часто вместе с all day, all week, every day this week, lately, again and again.",
  "examples": [
   {
    "en": "My friends have been sending me birthday messages all day.",
    "ru": "Друзья весь день присылают мне поздравления."
   },
   {
    "en": "Who's been using my glitter? There's none left!",
    "ru": "Кто брал мои блёстки? Ничего не осталось!"
   },
   {
    "en": "You've been borrowing my bike without asking all week!",
    "ru": "Ты всю неделю берёшь мой велосипед без спроса!"
   },
   {
    "en": "I've asked you three times to turn the music down!",
    "ru": "Я тебя уже три раза просил сделать музыку потише!"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Снова и снова до сих пор или «кто-то всё время так делает!» — *have / has been + V-ing*. Точное число раз (three times, twice) — *have / has + V3*.",
   "items": [
    {
     "q": "My little brother ___ my felt-tip pens all week, and now half of them don't work!",
     "opts": [
      {
       "t": "has been taking",
       "ok": true,
       "why": "Берёт снова и снова всю неделю — и это злит: *has been taking*."
      },
      {
       "t": "takes",
       "why": "*takes* — «берёт обычно, вообще». А здесь — всю неделю раз за разом, до сих пор: *has been taking*."
      },
      {
       "t": "have been taking",
       "why": "My little brother = he → *has*, а не have."
      }
     ],
     "retry": {
      "q": "Our neighbours ___ loud music every night this week — I can't sleep!",
      "opts": [
       {
        "t": "have been playing",
        "ok": true,
        "why": "Каждый вечер на этой неделе, снова и снова — и это злит: *have been playing*."
       },
       {
        "t": "play",
        "why": "*play* — «играют обычно». А здесь — раз за разом на этой неделе, до сих пор: *have been playing*."
       },
       {
        "t": "has been playing",
        "why": "Our neighbours = they → *have*, а не has."
       }
      ]
     }
    },
    {
     "q": "Kate ___ me four times today about her birthday party.",
     "opts": [
      {
       "t": "has phoned",
       "ok": true,
       "why": "*four times* — точное число раз, поэтому Present Perfect: *has phoned*."
      },
      {
       "t": "has been phoning",
       "why": "Когда считаем, сколько раз, Continuous не ставят. Нужно *has phoned*."
      },
      {
       "t": "is phoning",
       "why": "*is phoning* — «звонит прямо сейчас». А четыре раза за сегодня — *has phoned*."
      }
     ],
     "retry": {
      "q": "I ___ three birthday cards today.",
      "opts": [
       {
        "t": "have written",
        "ok": true,
        "why": "*three cards* — точное число, поэтому Present Perfect: *have written*."
       },
       {
        "t": "have been writing",
        "why": "Когда считаем, сколько штук готово, Continuous не ставят. Нужно *have written*."
       },
       {
        "t": "am writing",
        "why": "*am writing* — «пишу прямо сейчас». А три открытки за сегодня — *have written*."
       }
      ]
     }
    },
    {
     "q": "Who ___ my phone? The battery is dead!",
     "opts": [
      {
       "t": "has been using",
       "ok": true,
       "why": "«Кто это всё время брал мой телефон?!» — раздражение: *Who has been using…?*"
      },
      {
       "t": "have been using",
       "why": "После *Who* — *has*, как после he / she."
      },
      {
       "t": "is been using",
       "why": "Present Perfect Continuous строится с *has*, а не с is: *has been using*."
      }
     ],
     "retry": {
      "q": "Who ___ my chocolates? There are only two left!",
      "opts": [
       {
        "t": "has been eating",
        "ok": true,
        "why": "«Кто это таскал мои конфеты?!» — раздражение: *Who has been eating…?*"
       },
       {
        "t": "have been eating",
        "why": "После *Who* — *has*, как после he / she."
       },
       {
        "t": "has been eat",
        "why": "После *been* — глагол с -ing: *eating*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Ну сколько можно!",
   "hint": "Снова и снова до сих пор — *have / has been + V-ing*. Ищи *been*: нужный глагол стоит сразу после него. Точное число раз (three times) — *have / has + V3*, это другое.",
   "items": [
    {
     "task": "Нажми на глаголы, которые показывают, что действие повторяется снова и снова (have / has been + V-ing), — только на слово с -ing.",
     "text": "I'm so annoyed! My sister has been borrowing my clothes all week. She has been taking my things without asking. This morning she wore my new party dress. I've asked her three times to stop!",
     "ok": [
      7,
      15
     ],
     "notes": {
      "23": "*wore* — Past Simple: один раз сегодня утром, а не снова и снова.",
      "29": "*have asked three times* — точное число раз, это Present Perfect (have + V3)."
     },
     "why": "Снова и снова: has been *borrowing*, has been *taking*. *wore* — один раз в прошлом, *have asked three times* — точное число раз.",
     "retry": {
      "task": "Нажми на глаголы, которые показывают, что действие повторяется снова и снова (have / has been + V-ing), — только на слово с -ing.",
      "text": "Our family chat is crazy today. Aunt Mary has been sending photos of her cat all day. My cousins have been posting silly videos since the morning. Mum has sent five messages about Grandma's party.",
      "ok": [
       10,
       21
      ],
      "notes": {
       "26": "*morning* — «утро», это не глагол, хоть и кончается на -ing.",
       "29": "*has sent five messages* — точное число, это Present Perfect (has + V3)."
      },
      "why": "Снова и снова: has been *sending*, have been *posting*. *morning* — не глагол, *has sent five messages* — точное число."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "В скобках — глагол. Можно писать полностью (has been complaining) или сокращённо ('s been complaining).",
   "hint": "Снова и снова до сих пор, раздражение — *have / has been + V-ing*. Точное число раз — *have / has + V3*. После *Who* — *has*.",
   "items": [
    {
     "q": "Dad ___ (complain) about the noise from the street party all evening.",
     "answers": [
      "has been complaining",
      "'s been complaining"
     ],
     "why": "Жалуется снова и снова весь вечер — *has been complaining*.",
     "wrong": [
      {
       "a": [
        "complains"
       ],
       "why": "*complains* — «жалуется обычно». А здесь — весь вечер раз за разом: *has been complaining*."
      },
      {
       "a": [
        "have been complaining"
       ],
       "why": "Dad = he → *has*, а не have."
      },
      {
       "a": [
        "has been complain",
        "'s been complain"
       ],
       "why": "После *been* — глагол с -ing: *complaining*."
      }
     ],
     "other": "Нужно *has been* + глагол с -ing.",
     "retry": {
      "q": "My friends ___ (send) me birthday messages all day!",
      "answers": [
       "have been sending",
       "'ve been sending"
      ],
      "why": "Присылают снова и снова весь день — *have been sending*.",
      "wrong": [
       {
        "a": [
         "send"
        ],
        "why": "*send* — «присылают обычно». А здесь — весь день раз за разом: *have been sending*."
       },
       {
        "a": [
         "has been sending"
        ],
        "why": "My friends = they → *have*, а не has."
       },
       {
        "a": [
         "have been send",
         "'ve been send"
        ],
        "why": "После *been* — глагол с -ing: *sending*."
       }
      ],
      "other": "Нужно *have been* + глагол с -ing."
     }
    },
    {
     "q": "You ___ (leave) your dirty plates in the living room all week!",
     "answers": [
      "have been leaving",
      "'ve been leaving"
     ],
     "why": "Раздражение: всю неделю раз за разом — *have been leaving*.",
     "wrong": [
      {
       "a": [
        "leave"
       ],
       "why": "*leave* — «оставляешь обычно». А здесь — злюсь, что всю неделю так: *have been leaving*."
      },
      {
       "a": [
        "has been leaving"
       ],
       "why": "С you нужно *have*, а не has."
      },
      {
       "a": [
        "have been leaveing",
        "'ve been leaveing"
       ],
       "why": "У leave немое e перед -ing убирается: *leaving*."
      }
     ],
     "other": "Нужно *have been* + глагол с -ing.",
     "retry": {
      "q": "Someone ___ (use) my glitter for their cards — there's none left!",
      "answers": [
       "has been using",
       "'s been using"
      ],
      "why": "Раздражение: кто-то всё время брал — *has been using*.",
      "wrong": [
       {
        "a": [
         "have been using"
        ],
        "why": "Someone — как he / she, поэтому *has*."
       },
       {
        "a": [
         "has been useing",
         "'s been useing"
        ],
        "why": "У use немое e перед -ing убирается: *using*."
       },
       {
        "a": [
         "uses"
        ],
        "why": "*uses* — «пользуется обычно». А здесь — злюсь, что кто-то всё время брал: *has been using*."
       }
      ],
      "other": "Нужно *has been* + глагол с -ing."
     }
    },
    {
     "q": "I ___ (call) Leo five times, but he isn't answering.",
     "answers": [
      "have called",
      "'ve called"
     ],
     "why": "*five times* — точное число раз, поэтому Present Perfect: *have called*.",
     "wrong": [
      {
       "a": [
        "have been calling",
        "'ve been calling"
       ],
       "why": "Когда считаем, сколько раз, Continuous не ставят: *have called*."
      },
      {
       "a": [
        "am calling"
       ],
       "why": "*am calling* — «звоню прямо сейчас». А пять раз уже — *have called*."
      },
      {
       "a": [
        "has called"
       ],
       "why": "С I нужно *have*."
      }
     ],
     "other": "Точное число раз — *have / has + V3*.",
     "retry": {
      "q": "Mum ___ (ask) you three times to tidy your room!",
      "answers": [
       "has asked",
       "'s asked"
      ],
      "why": "*three times* — точное число раз, поэтому Present Perfect: *has asked*.",
      "wrong": [
       {
        "a": [
         "has been asking",
         "'s been asking"
        ],
        "why": "Когда считаем, сколько раз, Continuous не ставят: *has asked*."
       },
       {
        "a": [
         "asks"
        ],
        "why": "*asks* — «просит обычно». А три раза уже — *has asked*."
       },
       {
        "a": [
         "have asked"
        ],
        "why": "Mum = she → *has*."
       }
      ],
      "other": "Точное число раз — *have / has + V3*."
     }
    },
    {
     "q": "Who ___ (wear) my new trainers? They're all muddy!",
     "answers": [
      "has been wearing",
      "'s been wearing"
     ],
     "why": "Раздражение: «Кто это носил мои кроссовки?!» — *Who has been wearing…?*",
     "wrong": [
      {
       "a": [
        "have been wearing"
       ],
       "why": "После *Who* — *has*, как после he / she."
      },
      {
       "a": [
        "is wearing"
       ],
       "why": "*is wearing* — «носит прямо сейчас». А мы видим грязь и злимся — *has been wearing*."
      },
      {
       "a": [
        "has been wear",
        "'s been wear"
       ],
       "why": "После *been* — глагол с -ing: *wearing*."
      }
     ],
     "other": "Нужно *has been* + глагол с -ing.",
     "retry": {
      "q": "Who ___ (play) with my camera? All my photos are gone!",
      "answers": [
       "has been playing",
       "'s been playing"
      ],
      "why": "Раздражение: «Кто это всё время играл с моей камерой?!» — *Who has been playing…?*",
      "wrong": [
       {
        "a": [
         "have been playing"
        ],
        "why": "После *Who* — *has*, как после he / she."
       },
       {
        "a": [
         "is playing"
        ],
        "why": "*is playing* — «играет прямо сейчас». А мы видим, что фото пропали, и злимся — *has been playing*."
       },
       {
        "a": [
         "has been play",
         "'s been play"
        ],
        "why": "После *been* — глагол с -ing: *playing*."
       }
      ],
      "other": "Нужно *has been* + глагол с -ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Кто трогал мои шарики?",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "Злюсь, что кто-то всё время так делает, — *have / has been + V-ing*. После *Who / someone* — *has*. Точное число раз — *have / has + V3*.",
   "items": [
    {
     "names": [
      "Mia",
      "Sam"
     ],
     "scene": "Завтра у Мии день рождения. Она злится на младшего брата Сэма.",
     "lines": [
      {
       "who": 0,
       "t": "Sam! Someone ___ my party decorations all week! Was it you?",
       "opts": [
        {
         "t": "has been taking",
         "ok": true,
         "why": "Раздражение: кто-то всю неделю раз за разом брал — *has been taking*."
        },
        {
         "t": "have been taking",
         "why": "Someone — как he / she, поэтому *has*."
        },
        {
         "t": "is taking",
         "why": "*is taking* — «берёт прямо сейчас». А злимся на то, что повторялось всю неделю: *has been taking*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Me? No! I ___ my homework every evening this week!",
       "opts": [
        {
         "t": "have been doing",
         "ok": true,
         "why": "Каждый вечер на этой неделе, снова и снова — *have been doing*."
        },
        {
         "t": "has been doing",
         "why": "С I нужно *have*, а не has."
        },
        {
         "t": "have been do",
         "why": "После *been* — глагол с -ing: *doing*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Really? Then why ___ you been going into my room every day?",
       "opts": [
        {
         "t": "have",
         "ok": true,
         "why": "Вопрос: *have* + you + been + V-ing?"
        },
        {
         "t": "has",
         "why": "С you нужно *have*, а не has."
        },
        {
         "t": "are",
         "why": "Present Perfect Continuous строится с *have*, а не с are."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK, OK… I borrowed some balloons. Just three!"
      },
      {
       "who": 0,
       "t": "Three? I ___ you twice not to touch them!",
       "opts": [
        {
         "t": "have told",
         "ok": true,
         "why": "*twice* — точное число раз, поэтому Present Perfect: *have told*."
        },
        {
         "t": "have been telling",
         "why": "Когда считаем, сколько раз, Continuous не ставят: *have told*."
        },
        {
         "t": "am telling",
         "why": "*am telling* — «говорю прямо сейчас». А дважды уже — *have told*."
        }
       ]
      }
     ],
     "why": "Раздражение и «снова и снова» — *has been taking*, *have been doing*, *have you been going*. Точное число раз — *have told you twice*.",
     "retry": {
      "names": [
       "Anna",
       "Tom"
      ],
      "scene": "Анна заходит в комнату к брату Тому и видит у него свой телефон.",
      "lines": [
       {
        "who": 0,
        "t": "Tom, ___ my phone again? The battery is almost dead!",
        "opts": [
         {
          "t": "have you been using",
          "ok": true,
          "why": "Злюсь, что он раз за разом берёт: *have you been using*."
         },
         {
          "t": "do you use",
          "why": "*do you use* — «пользуешься обычно». А мы злимся на то, что повторяется до сих пор: *have you been using*."
         },
         {
          "t": "has you been using",
          "why": "С you нужно *have*, а не has."
         }
        ]
       },
       {
        "who": 1,
        "t": "Sorry! I ___ photos of the decorations for the school website all morning.",
        "opts": [
         {
          "t": "have been taking",
          "ok": true,
          "why": "Всё утро снова и снова — *have been taking*."
         },
         {
          "t": "has been taking",
          "why": "С I нужно *have*, а не has."
         },
         {
          "t": "have been take",
          "why": "После *been* — глагол с -ing: *taking*."
         }
        ]
       },
       {
        "who": 0,
        "t": "But you ___ my things without asking all week!",
        "opts": [
         {
          "t": "have been borrowing",
          "ok": true,
          "why": "Раздражение: всю неделю раз за разом — *have been borrowing*."
         },
         {
          "t": "borrow",
          "why": "*borrow* — «берёшь обычно». А злимся на то, что повторялось всю неделю: *have been borrowing*."
         },
         {
          "t": "has been borrowing",
          "why": "С you нужно *have*, а не has."
         }
        ]
       },
       {
        "who": 1,
        "t": "That's not true! I ___ your phone only twice this week.",
        "opts": [
         {
          "t": "have taken",
          "ok": true,
          "why": "*twice* — точное число раз, поэтому Present Perfect: *have taken*."
         },
         {
          "t": "have been taking",
          "why": "Когда считаем, сколько раз, Continuous не ставят: *have taken*."
         },
         {
          "t": "am taking",
          "why": "*am taking* — «беру прямо сейчас». А дважды за неделю — *have taken*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Twice is too many! Use your own!"
       }
      ],
      "why": "Раздражение и «снова и снова» — *have you been using*, *have been taking*, *have been borrowing*. Точное число раз — *have taken it twice*."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Снова и снова или сколько раз?",
   "say": "Какая форма нужна в каждом предложении? Разложи по столбикам.",
   "hint": "Снова и снова, без счёта (all day, all week, lately) — *have / has been + V-ing*. Считаем, сколько раз (twice, six times), — *have / has + V3*.",
   "items": [
    {
     "cols": [
      "снова и снова:\nhave / has been + V-ing",
      "сколько раз:\nhave / has + V3"
     ],
     "cards": [
      {
       "t": "Max … (text) me all day.",
       "c": 0,
       "why": "all day — снова и снова, без счёта: Max *has been texting* me all day."
      },
      {
       "t": "Max … (text) me six times today.",
       "c": 1,
       "why": "six times — точное число: Max *has texted* me six times today."
      },
      {
       "t": "The baby … (wake up) every night this week.",
       "c": 0,
       "why": "every night this week — снова и снова: The baby *has been waking up* every night this week."
      },
      {
       "t": "I … (watch) this film three times.",
       "c": 1,
       "why": "three times — точное число: I *have watched* this film three times."
      },
      {
       "t": "Our cat … (bring) mice into the house lately.",
       "c": 0,
       "why": "lately — снова и снова в последнее время: Our cat *has been bringing* mice into the house."
      },
      {
       "t": "We … (be) to this festival twice.",
       "c": 1,
       "why": "twice — точное число: We *have been* to this festival twice."
      }
     ],
     "why": "Без счёта (all day, every night, lately) — have / has been + V-ing. Со счётом (six times, three times, twice) — have / has + V3.",
     "retry": {
      "cols": [
       "снова и снова:\nhave / has been + V-ing",
       "сколько раз:\nhave / has + V3"
      ],
      "cards": [
       {
        "t": "My phone … (ring) all morning.",
        "c": 0,
        "why": "all morning — снова и снова, без счёта: My phone *has been ringing* all morning."
       },
       {
        "t": "It … (ring) four times since breakfast.",
        "c": 1,
        "why": "four times — точное число: It *has rung* four times since breakfast."
       },
       {
        "t": "Someone … (knock) on our door again and again.",
        "c": 0,
        "why": "again and again — снова и снова: Someone *has been knocking* on our door."
       },
       {
        "t": "Kate … (send) me two invitations.",
        "c": 1,
        "why": "two invitations — точное число: Kate *has sent* me two invitations."
       },
       {
        "t": "The kids … (ask) for sweets all afternoon.",
        "c": 0,
        "why": "all afternoon — снова и снова: The kids *have been asking* for sweets all afternoon."
       },
       {
        "t": "Grandpa … (tell) us this story a hundred times!",
        "c": 1,
        "why": "a hundred times — число раз: Grandpa *has told* us this story a hundred times!"
       }
      ],
      "why": "Без счёта (all morning, again and again, all afternoon) — have / has been + V-ing. Со счётом (four times, two, a hundred times) — have / has + V3."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай предложение",
   "hint": "Злюсь, что кто-то всё время так делает: *Who has been + V-ing…?* Снова и снова без счёта — *have / has been + V-ing*; убираешь число раз — убирай и V3. Вопрос: *Have / Has* + кто + *been + V-ing*?",
   "items": [
    {
     "src": "Someone keeps eating my biscuits.",
     "task": "Ты злишься. Спроси, кто это делает, — Who…? в Present Perfect Continuous.",
     "answers": [
      "Who has been eating my biscuits?",
      "Who's been eating my biscuits?"
     ],
     "why": "Раздражение: *Who has been eating…?*",
     "wrong": [
      {
       "a": [
        "Who is eating my biscuits?"
       ],
       "why": "*Who is eating?* — «Кто ест прямо сейчас?» А злимся на то, что повторяется: *Who has been eating…?*"
      },
      {
       "a": [
        "Who have been eating my biscuits?"
       ],
       "why": "После *Who* — *has*, как после he / she."
      },
      {
       "a": [
        "Who has been eat my biscuits?"
       ],
       "why": "После *been* — глагол с -ing: *eating*."
      }
     ],
     "other": "Начни так: Who has been …?",
     "retry": {
      "src": "Someone keeps reading my diary.",
      "task": "Ты злишься. Спроси, кто это делает, — Who…? в Present Perfect Continuous.",
      "answers": [
       "Who has been reading my diary?",
       "Who's been reading my diary?"
      ],
      "why": "Раздражение: *Who has been reading…?*",
      "wrong": [
       {
        "a": [
         "Who is reading my diary?"
        ],
        "why": "*Who is reading?* — «Кто читает прямо сейчас?» А злимся на то, что повторяется: *Who has been reading…?*"
       },
       {
        "a": [
         "Who have been reading my diary?"
        ],
        "why": "После *Who* — *has*, как после he / she."
       },
       {
        "a": [
         "Who has been read my diary?"
        ],
        "why": "После *been* — глагол с -ing: *reading*."
       }
      ],
      "other": "Начни так: Who has been …?"
     }
    },
    {
     "src": "Leo has called me five times today.",
     "task": "Убери «five times today»: скажи, что он звонит снова и снова весь день (all day).",
     "answers": [
      "Leo has been calling me all day.",
      "Leo's been calling me all day."
     ],
     "why": "Без счёта, снова и снова: *has been calling … all day*.",
     "wrong": [
      {
       "a": [
        "Leo has called me all day."
       ],
       "why": "Когда не считаем, а говорим «снова и снова весь день», нужно *has been calling*."
      },
      {
       "a": [
        "Leo is calling me all day."
       ],
       "why": "«Весь день до сих пор, снова и снова» — *has been calling*, а не is calling."
      },
      {
       "a": [
        "Leo has been calling me five times all day."
       ],
       "why": "Число раз убираем: с ним Continuous не ставят."
      }
     ],
     "other": "Начни так: Leo has been calling me …",
     "retry": {
      "src": "My sister has borrowed my jeans three times this week.",
      "task": "Убери «three times this week»: скажи, что она берёт их снова и снова всю неделю (all week).",
      "answers": [
       "My sister has been borrowing my jeans all week.",
       "My sister's been borrowing my jeans all week."
      ],
      "why": "Без счёта, снова и снова: *has been borrowing … all week*.",
      "wrong": [
       {
        "a": [
         "My sister has borrowed my jeans all week."
        ],
        "why": "Когда не считаем, а говорим «снова и снова всю неделю», нужно *has been borrowing*."
       },
       {
        "a": [
         "My sister is borrowing my jeans all week."
        ],
        "why": "«Всю неделю до сих пор, снова и снова» — *has been borrowing*, а не is borrowing."
       },
       {
        "a": [
         "My sister has been borrowing my jeans three times all week."
        ],
        "why": "Число раз убираем: с ним Continuous не ставят."
       }
      ],
      "other": "Начни так: My sister has been borrowing …"
     }
    },
    {
     "src": "Your little brother has been playing with your phone.",
     "task": "Задай общий вопрос (ответ — да или нет).",
     "answers": [
      "Has your little brother been playing with your phone?"
     ],
     "why": "Вопрос: *Has* + your little brother + *been* + V-ing?",
     "wrong": [
      {
       "a": [
        "Has been your little brother playing with your phone?"
       ],
       "why": "Впереди только *Has*, а *been* — после your little brother."
      },
      {
       "a": [
        "Have your little brother been playing with your phone?"
       ],
       "why": "Your little brother = he → *Has*."
      }
     ],
     "other": "Начни так: Has your little brother been …?",
     "retry": {
      "src": "The neighbours have been complaining about the noise.",
      "task": "Задай общий вопрос (ответ — да или нет).",
      "answers": [
       "Have the neighbours been complaining about the noise?"
      ],
      "why": "Вопрос: *Have* + the neighbours + *been* + V-ing?",
      "wrong": [
       {
        "a": [
         "Have been the neighbours complaining about the noise?"
        ],
        "why": "Впереди только *Have*, а *been* — после the neighbours."
       },
       {
        "a": [
         "Has the neighbours been complaining about the noise?"
        ],
        "why": "The neighbours = they → *Have*."
       }
      ],
      "other": "Начни так: Have the neighbours been …?"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Кто это сделал?!",
   "say": "Нажми на то, что ты видишь, слева, потом — на подходящий вопрос справа.",
   "hint": "Видишь результат и злишься? Спроси: *Who's been + V-ing…?* Подбери, что подходит по смыслу.",
   "items": [
    {
     "pairs": [
      {
       "l": "My felt-tip pens don't work.",
       "r": "Who's been using my felt-tip pens?",
       "why": "Ручки не пишут — кто-то ими всё время пользовался."
      },
      {
       "l": "My jeans are dirty, but I haven't worn them.",
       "r": "Who's been wearing my jeans?",
       "why": "Джинсы грязные, хотя я их не надевал(-а), — кто-то их носил."
      },
      {
       "l": "My phone battery is dead.",
       "r": "Who's been playing games on my phone?",
       "why": "Телефон разряжен — кто-то играл в игры."
      },
      {
       "l": "My diary is open on the desk.",
       "r": "Who's been reading my diary?",
       "why": "Дневник открыт — кто-то его читал."
      },
      {
       "l": "My bike's tyres are flat.",
       "r": "Who's been riding my bike?",
       "why": "Шины спущены — кто-то катался на моём велосипеде."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "The biscuit tin is empty.",
        "r": "Who's been eating my biscuits?",
        "why": "Банка пустая — кто-то ел печенье."
       },
       {
        "l": "My guitar sounds terrible.",
        "r": "Who's been playing my guitar?",
        "why": "Гитара звучит ужасно — кто-то на ней играл."
       },
       {
        "l": "My perfume bottle is almost empty.",
        "r": "Who's been using my perfume?",
        "why": "Флакон почти пустой — кто-то брал мои духи."
       },
       {
        "l": "My photos are all over the floor.",
        "r": "Who's been looking through my photos?",
        "why": "Фото на полу — кто-то их разглядывал."
       },
       {
        "l": "My bed is a mess, and I made it this morning.",
        "r": "Who's been sleeping in my bed?",
        "why": "Кровать смята, хотя я её заправлял(-а), — кто-то в ней спал."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Проверь: *has* — для he / she / it, после *Who* и *someone*; *have* — для I, you, we, they; после *been* — глагол с -ing (и его написание).",
   "items": [
    {
     "s": "My cousin have been sending me silly videos all day.",
     "bad": 2,
     "fix": [
      "has"
     ],
     "why": "My cousin = he / she → *has been sending*.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "Present Perfect Continuous строится с *has*: *has been sending*."
      }
     ],
     "retry": {
      "s": "Our neighbours has been having noisy parties every weekend lately.",
      "bad": 2,
      "fix": [
       "have"
      ],
      "why": "Our neighbours = they → *have been having*.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "Present Perfect Continuous строится с *have*: *have been having*."
       }
      ]
     }
    },
    {
     "s": "Who is been taking my sweets?",
     "bad": 1,
     "fix": [
      "has"
     ],
     "why": "Раздражение: *Who has been taking…?*",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "После *Who* — *has*, как после he / she."
      }
     ],
     "retry": {
      "s": "Who have been opening my presents?",
      "bad": 1,
      "fix": [
       "has"
      ],
      "why": "После *Who* — *has*: *Who has been opening…?*",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "Present Perfect Continuous строится с *has*: *Who has been opening…?*"
       }
      ]
     }
    },
    {
     "s": "Someone has been useing my laptop.",
     "bad": 3,
     "fix": [
      "using"
     ],
     "why": "У use немое e перед -ing убирается: *using*.",
     "wrong": [
      {
       "a": [
        "use"
       ],
       "why": "После *been* — глагол с -ing: *using*."
      }
     ],
     "retry": {
      "s": "The kids have been runing around the house all afternoon.",
      "bad": 4,
      "fix": [
       "running"
      ],
      "why": "run — короткий глагол: гласная + согласная, *n* удваивается: *running*.",
      "wrong": [
       {
        "a": [
         "run"
        ],
        "why": "После *been* — глагол с -ing: *running*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Снова и снова, раздражение — *have / has been + V-ing*. Точное число раз — *have / has + V3*. После *Who* — *has*.",
   "items": [
    {
     "q": "Правильно ли употреблено время?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Jack has been calling me all evening — what does he want?",
       "ok": true,
       "why": "Всё верно: звонит снова и снова весь вечер — *has been calling*.",
       "brief": "Снова и снова → has been + V-ing."
      },
      {
       "s": "Jack has been calling me ten times today.",
       "ok": false,
       "why": "*ten times* — точное число раз: *Jack has called me ten times today*.",
       "brief": "Число раз → has called."
      },
      {
       "s": "Who's been eating my sweets? There are only two left!",
       "ok": true,
       "why": "Всё верно: раздражение — *Who's been eating…?*",
       "brief": "Раздражение → Who's been + V-ing."
      },
      {
       "s": "My brother is taking my things without asking all week.",
       "ok": false,
       "why": "Всю неделю до сих пор, снова и снова — *My brother has been taking my things…*",
       "brief": "all week → has been taking."
      },
      {
       "s": "I've asked you three times to turn the music down!",
       "ok": true,
       "why": "Всё верно: *three times* — точное число раз, Present Perfect.",
       "brief": "Число раз → have asked."
      }
     ],
     "why": "Снова и снова, раздражение — have / has been + V-ing; точное число раз — have / has + V3.",
     "retry": {
      "q": "Правильно ли употреблено время?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Our dog has been barking at the neighbours all week.",
        "ok": true,
        "why": "Всё верно: лает снова и снова всю неделю — *has been barking*.",
        "brief": "Снова и снова → has been + V-ing."
       },
       {
        "s": "She has been sending me four messages this morning.",
        "ok": false,
        "why": "*four messages* — точное число: *She has sent me four messages this morning*.",
        "brief": "Число → has sent."
       },
       {
        "s": "Who's been using my shampoo? The bottle is nearly empty!",
        "ok": true,
        "why": "Всё верно: раздражение — *Who's been using…?*",
        "brief": "Раздражение → Who's been + V-ing."
       },
       {
        "s": "Who have been playing with my camera?",
        "ok": false,
        "why": "После *Who* — *has*: *Who has been playing with my camera?*",
        "brief": "Who → has been."
       },
       {
        "s": "I've watched this video five times today!",
        "ok": true,
        "why": "Всё верно: *five times* — точное число раз, Present Perfect.",
        "brief": "Число раз → have watched."
       }
      ],
      "why": "Снова и снова, раздражение — have / has been + V-ing; точное число раз — have / has + V3; после Who — has."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Раздражение: *Who + has + been + V-ing…?* Снова и снова: кто + *have / has been* + V-ing + all day / all week. Одно слово лишнее.",
   "items": [
    {
     "ru": "Кто ел мой шоколад?!",
     "words": [
      "who",
      "has",
      "been",
      "eating",
      "my",
      "chocolate"
     ],
     "extra": [
      "is"
     ],
     "answer": "Who has been eating my chocolate?",
     "why": "Раздражение: *Who has been eating…?*",
     "extraWhy": {
      "is": "Present Perfect Continuous строится с *has*, а не с is."
     },
     "other": "Начни с Who has been …",
     "retry": {
      "ru": "Кто брал мои наушники?!",
      "words": [
       "who",
       "has",
       "been",
       "taking",
       "my",
       "headphones"
      ],
      "extra": [
       "have"
      ],
      "answer": "Who has been taking my headphones?",
      "why": "Раздражение: *Who has been taking…?*",
      "extraWhy": {
       "have": "После *Who* — *has*, как после he / she."
      },
      "other": "Начни с Who has been …"
     }
    },
    {
     "ru": "Соседи звонят нам весь вечер.",
     "words": [
      "the",
      "neighbours",
      "have",
      "been",
      "calling",
      "us",
      "all",
      "evening"
     ],
     "extra": [
      "has"
     ],
     "answer": "The neighbours have been calling us all evening.",
     "why": "Снова и снова весь вечер: *have been calling*.",
     "extraWhy": {
      "has": "The neighbours = they → *have*, а не has."
     },
     "other": "Начни с The neighbours have been …",
     "retry": {
      "ru": "Моя сестра всю неделю носит мои вещи.",
      "words": [
       "my",
       "sister",
       "has",
       "been",
       "wearing",
       "my",
       "clothes",
       "all",
       "week"
      ],
      "extra": [
       "is"
      ],
      "answer": "My sister has been wearing my clothes all week.",
      "why": "Снова и снова всю неделю: *has been wearing*.",
      "extraWhy": {
       "is": "С all week (до сих пор) — *has been wearing*, а не is."
      },
      "other": "Начни с My sister has been …"
     }
    }
   ]
  }
 ]
};
