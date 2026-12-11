/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-ppc-more",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Present Perfect Continuous",
 "title": "Present Perfect Continuous: снова и снова и «Кто брал мои…?!»",
 "memo": {
  "rule": "Ещё два случая {g:have / has} {b:been} + V{o:‑ing}: действие *повторяется снова и снова* до сих пор — и *раздражение, критика*: кто-то всё время так делает, и это злит.",
  "table": {
   "head": [
    "",
    "Что значит",
    "Пример"
   ],
   "rows": [
    [
     "*Снова\nи снова*",
     "много раз за какое-то время — и до сих пор",
     "Ben{g:'s} {b:been} call{o:ing} me every day this week.\nБен всю неделю звонит мне каждый день."
    ],
    [
     "*Злюсь*",
     "кто-то всё время так делает, и это раздражает",
     "Who{g:'s} {b:been} read{o:ing} my diary?!\nКто читал мой дневник?!"
    ],
    [
     "*Сколько\nраз*",
     "считаем — тогда не been + V-ing, а {g:have / has} + {p:V3}",
     "Ben{g:'s} {p:called} me {p:five times}.\nБен звонил мне пять раз."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "He has been calling me five times today.",
    "good": "He has called me five times today.",
    "why": "Точное число раз — *have / has + V3*, без been и -ing."
   },
   {
    "bad": "My sister is taking my clothes all week!",
    "good": "My sister has been taking my clothes all week!",
    "why": "Снова и снова до сих пор (all week) — *has been* + V-ing."
   },
   {
    "bad": "Who have been using my laptop?",
    "good": "Who has been using my laptop?",
    "why": "После *Who* — *has*, как после he / she."
   }
  ],
  "remember": "Злюсь: Who{g:'s} {b:been} us{o:ing} my…?! / You{g:'ve} {b:been} tak{o:ing} my… all week! А если считаешь раз — {g:have / has} + {p:V3}: I{g:'ve} {p:told} you {p:three times}!",
  "note": "Часто вместе с all day, all week, lately, every day this week, every night.",
  "examples": [
   {
    "en": "My brother has been borrowing my bike all week.",
    "ru": "Брат всю неделю берёт мой велосипед."
   },
   {
    "en": "Who's been eating my chocolate?!",
    "ru": "Кто ел мой шоколад?!"
   },
   {
    "en": "You've been ignoring my messages lately!",
    "ru": "Ты в последнее время не отвечаешь на мои сообщения!"
   },
   {
    "en": "Mum has asked me three times to tidy my room.",
    "ru": "Мама три раза просила меня убрать в комнате."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Снова и снова до сих пор или «это злит» — *have / has been* + V-ing. Считаешь, сколько раз (twice, five times), — *have / has* + V3. После *Who* — has.",
   "items": [
    {
     "q": "My little brother ___ my headphones all week, and now they're broken!",
     "opts": [
      {
       "t": "has been borrowing",
       "why": "Берёт снова и снова всю неделю, и это злит → has been borrowing.",
       "ok": true
      },
      {
       "t": "is borrowing",
       "why": "is borrowing — только «сейчас». Снова и снова всю неделю → has been borrowing."
      },
      {
       "t": "borrows",
       "why": "borrows — просто привычка. «Всю неделю берёт, и это злит» → has been borrowing."
      }
     ],
     "retry": {
      "q": "My parents ___ me to help more at home lately.",
      "opts": [
       {
        "t": "have been asking",
        "why": "Просят снова и снова в последнее время (*lately*) → have been asking.",
        "ok": true
       },
       {
        "t": "are asking",
        "why": "are asking — только «сейчас». Снова и снова в последнее время → have been asking."
       },
       {
        "t": "ask",
        "why": "ask — просто привычка. «В последнее время всё просят» → have been asking."
       }
      ]
     }
    },
    {
     "q": "Sam ___ me three times today, but I didn't answer.",
     "opts": [
      {
       "t": "has called",
       "why": "Считаем, сколько раз (*three times*) → has called.",
       "ok": true
      },
      {
       "t": "has been calling",
       "why": "Число раз (three times) → has called, без been и -ing."
      },
      {
       "t": "is calling",
       "why": "is calling — «звонит прямо сейчас». Считаем раз → has called."
      }
     ],
     "retry": {
      "q": "I ___ you twice already! Turn the music down!",
      "opts": [
       {
        "t": "have told",
        "why": "Считаем, сколько раз (*twice*) → have told.",
        "ok": true
       },
       {
        "t": "have been telling",
        "why": "Число раз (twice) → have told, без been и -ing."
       },
       {
        "t": "am telling",
        "why": "am telling — «говорю прямо сейчас». Считаем раз → have told."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Снова и снова",
   "hint": "Снова и снова до сих пор или «это злит» — *have / has been* + V-ing. Считаешь, сколько раз (twice, five times), — *have / has* + V3. После *Who* — has.",
   "items": [
    {
     "task": "Нажми на глаголы, которые показывают: это повторяется снова и снова и злит (have / has been + V-ing).",
     "text": "My sister is driving me crazy! She has been wearing my clothes all week. She has taken my favourite jumper twice. And who has been eating my chocolate?",
     "ok": [
      9,
      25
     ],
     "notes": {
      "16": "*has taken twice* — считаем раз → have / has + V3, это не been + V-ing.",
      "3": "*is driving me crazy* — «сводит с ума прямо сейчас», перед ним is, а не has been.",
      "8": "*been* — часть формы. Нажимать нужно на глагол с -ing после него."
     },
     "why": "has been wearing, has been eating — снова и снова, злит. has taken twice — считаем раз.",
     "retry": {
      "task": "Нажми на глаголы, которые показывают: это повторяется снова и снова и злит (have / has been + V-ing).",
      "text": "My neighbours are so noisy! They have been playing loud music every night this week. They have woken me up three times. And who has been parking in my space?",
      "ok": [
       8,
       26
      ],
      "notes": {
       "17": "*have woken three times* — считаем раз → have / has + V3, это не been + V-ing.",
       "7": "*been* — часть формы. Нажимать нужно на глагол с -ing после него."
      },
      "why": "have been playing, has been parking — снова и снова, злит. have woken three times — считаем раз."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол: have / has been + V-ing или have / has + V3. Сокращения тоже засчитаем.",
   "hint": "Снова и снова до сих пор или «это злит» — *have / has been* + V-ing. Считаешь, сколько раз (twice, five times), — *have / has* + V3. После *Who* — has.",
   "items": [
    {
     "q": "Ugh! Someone ___ (use) my toothbrush every day this week!",
     "answers": [
      "has been using",
      "'s been using"
     ],
     "why": "Снова и снова всю неделю, и это злит → has been using.",
     "wrong": [
      {
       "a": [
        "is using"
       ],
       "why": "Сейчас никто не пользуется. Снова и снова всю неделю → has been using."
      },
      {
       "a": [
        "has used"
       ],
       "why": "has used — просто факт. Снова и снова, и это злит → has been using."
      },
      {
       "a": [
        "have been using"
       ],
       "why": "Someone — кто-то один (как he / she) → has."
      }
     ],
     "other": "Нужно has been using.",
     "retry": {
      "q": "You ___ (leave) your dirty socks on the floor all week!",
      "answers": [
       "have been leaving",
       "'ve been leaving"
      ],
      "why": "Снова и снова всю неделю, и это злит → have been leaving.",
      "wrong": [
       {
        "a": [
         "are leaving"
        ],
        "why": "are leaving — только «сейчас». Снова и снова всю неделю → have been leaving."
       },
       {
        "a": [
         "have left"
        ],
        "why": "have left — просто факт. Снова и снова, и это злит → have been leaving."
       },
       {
        "a": [
         "has been leaving"
        ],
        "why": "You → have."
       }
      ],
      "other": "Нужно have been leaving."
     }
    },
    {
     "q": "Ella ___ (text) me ten times today!",
     "answers": [
      "has texted",
      "'s texted"
     ],
     "why": "Считаем, сколько раз (*ten times*) → has texted.",
     "wrong": [
      {
       "a": [
        "has been texting"
       ],
       "why": "Число раз (ten times) → has texted, без been и -ing."
      },
      {
       "a": [
        "is texting"
       ],
       "why": "is texting — «пишет прямо сейчас». Считаем раз → has texted."
      },
      {
       "a": [
        "have texted"
       ],
       "why": "Ella — она → has."
      }
     ],
     "other": "Нужно has texted.",
     "retry": {
      "q": "Dad ___ (ask) me four times to tidy my room.",
      "answers": [
       "has asked",
       "'s asked"
      ],
      "why": "Считаем, сколько раз (*four times*) → has asked.",
      "wrong": [
       {
        "a": [
         "has been asking"
        ],
        "why": "Число раз (four times) → has asked, без been и -ing."
       },
       {
        "a": [
         "is asking"
        ],
        "why": "is asking — «просит прямо сейчас». Считаем раз → has asked."
       },
       {
        "a": [
         "have asked"
        ],
        "why": "Dad — он → has."
       }
      ],
      "other": "Нужно has asked."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Кто брал мой ноутбук?!",
   "hint": "Снова и снова до сих пор или «это злит» — *have / has been* + V-ing. Считаешь, сколько раз (twice, five times), — *have / has* + V3. После *Who* — has.",
   "items": [
    {
     "names": [
      "Kate",
      "Tom"
     ],
     "scene": "Кейт сердится на младшего брата Тома.",
     "lines": [
      {
       "who": 0,
       "t": "Tom! Who ___ my laptop without asking?!",
       "opts": [
        {
         "t": "has been using",
         "why": "Злюсь, что кто-то брал без спроса: Who *has been using*…?",
         "ok": true
        },
        {
         "t": "have been using",
         "why": "После Who — *has*: Who has been using…?"
        },
        {
         "t": "is using",
         "why": "Сейчас ноутбуком никто не пользуется. Злюсь, что кто-то брал → has been using."
        }
       ]
      },
      {
       "who": 1,
       "t": "Not me! Well... maybe once."
      },
      {
       "who": 0,
       "t": "Once? You ___ it every evening this week!",
       "opts": [
        {
         "t": "have been taking",
         "why": "Снова и снова всю неделю, и это злит → have been taking.",
         "ok": true
        },
        {
         "t": "are taking",
         "why": "are taking — только «сейчас». Каждый вечер всю неделю → have been taking."
        },
        {
         "t": "take",
         "why": "take — просто привычка. «Всю неделю берёшь» → have been taking."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK, sorry. But you ___ me about it three times already!",
       "opts": [
        {
         "t": "have told",
         "why": "Считаем раз (*three times*) → have told.",
         "ok": true
        },
        {
         "t": "have been telling",
         "why": "Число раз (three times) → have told, без been и -ing."
        },
        {
         "t": "are telling",
         "why": "are telling — «говоришь сейчас». Считаем раз → have told."
        }
       ]
      },
      {
       "who": 0,
       "t": "Because you never listen!"
      }
     ],
     "why": "Who has been using…? — злюсь; have been taking every evening — снова и снова; have told three times — считаем раз.",
     "retry": {
      "names": [
       "Mum",
       "Jack"
      ],
      "scene": "Мама недовольна сыном Джеком.",
      "lines": [
       {
        "who": 0,
        "t": "Jack, you ___ home late every night this week!",
        "opts": [
         {
          "t": "have been coming",
          "why": "Снова и снова всю неделю, и это злит → have been coming.",
          "ok": true
         },
         {
          "t": "are coming",
          "why": "are coming — только «сейчас». Каждый вечер всю неделю → have been coming."
         },
         {
          "t": "come",
          "why": "come — просто привычка. «Всю неделю приходишь поздно» → have been coming."
         }
        ]
       },
       {
        "who": 1,
        "t": "Sorry, Mum. I ___ Dan with his maths after school.",
        "opts": [
         {
          "t": "have been helping",
          "why": "Помогает снова и снова всю неделю → have been helping.",
          "ok": true
         },
         {
          "t": "am helping",
          "why": "am helping — «помогаю прямо сейчас». А он дома с мамой → have been helping."
         },
         {
          "t": "help",
          "why": "help — просто привычка. Всю эту неделю → have been helping."
         }
        ]
       },
       {
        "who": 0,
        "t": "Hmm. And who ___ my good scissors? They're never in the drawer!",
        "opts": [
         {
          "t": "has been taking",
          "why": "Злюсь, что кто-то всё время берёт: who *has been taking*…?",
          "ok": true
         },
         {
          "t": "have been taking",
          "why": "После who — *has*: who has been taking…?"
         },
         {
          "t": "is taking",
          "why": "Сейчас никто не берёт. Злюсь, что кто-то всё время брал → has been taking."
         }
        ]
       },
       {
        "who": 1,
        "t": "Not me, Mum! Ask Emma. She ___ them twice this week.",
        "opts": [
         {
          "t": "has borrowed",
          "why": "Считаем раз (*twice*) → has borrowed.",
          "ok": true
         },
         {
          "t": "has been borrowing",
          "why": "Число раз (twice) → has borrowed, без been и -ing."
         },
         {
          "t": "is borrowing",
          "why": "is borrowing — «берёт сейчас». Считаем раз → has borrowed."
         }
        ]
       }
      ],
      "why": "have been coming late — снова и снова; have been helping — снова и снова; who has been taking…? — злюсь; has borrowed twice — считаем раз."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Снова и снова или сколько раз?",
   "say": "Разложи предложения по столбикам.",
   "hint": "Снова и снова до сих пор или «это злит» — *have / has been* + V-ing. Считаешь, сколько раз (twice, five times), — *have / has* + V3. После *Who* — has.",
   "items": [
    {
     "cols": [
      "снова и снова / злюсь",
      "сколько раз"
     ],
     "why": "have / has been + V-ing — снова и снова или злюсь; have / has + V3 + twice, four times — считаем раз.",
     "cards": [
      {
       "t": "He's been phoning me all day.",
       "c": 0,
       "why": "*all day*, снова и снова → has been phoning."
      },
      {
       "t": "He's phoned me four times.",
       "c": 1,
       "why": "*four times* — считаем раз → has phoned."
      },
      {
       "t": "Who's been eating my sweets?!",
       "c": 0,
       "why": "Злюсь: Who's been eating…?!"
      },
      {
       "t": "I've asked you twice.",
       "c": 1,
       "why": "*twice* — считаем раз → have asked."
      },
      {
       "t": "You've been ignoring my messages lately.",
       "c": 0,
       "why": "*lately*, снова и снова, и это злит → have been ignoring."
      },
      {
       "t": "She's visited us three times this month.",
       "c": 1,
       "why": "*three times* — считаем раз → has visited."
      }
     ],
     "retry": {
      "cols": [
       "снова и снова / злюсь",
       "сколько раз"
      ],
      "why": "have / has been + V-ing — снова и снова или злюсь; have / has + V3 + twice, five times — считаем раз.",
      "cards": [
       {
        "t": "They've been arguing every evening.",
        "c": 0,
        "why": "*every evening*, снова и снова → have been arguing."
       },
       {
        "t": "They've argued twice today.",
        "c": 1,
        "why": "*twice* — считаем раз → have argued."
       },
       {
        "t": "Who's been reading my emails?!",
        "c": 0,
        "why": "Злюсь: Who's been reading…?!"
       },
       {
        "t": "I've reminded you five times!",
        "c": 1,
        "why": "*five times* — считаем раз → have reminded."
       },
       {
        "t": "My cousin has been staying with us a lot lately.",
        "c": 0,
        "why": "*lately*, снова и снова → has been staying."
       },
       {
        "t": "Grandma has made this cake three times this week.",
        "c": 1,
        "why": "*three times* — считаем раз → has made."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Переделай предложение, как сказано. Сокращения тоже засчитаем.",
   "hint": "Снова и снова до сих пор или «это злит» — *have / has been* + V-ing. Считаешь, сколько раз (twice, five times), — *have / has* + V3. После *Who* — has.",
   "items": [
    {
     "src": "My brother keeps eating my biscuits. (all week)",
     "task": "С all week: My brother … my biscuits all week.",
     "answers": [
      "My brother has been eating my biscuits all week.",
      "My brother's been eating my biscuits all week."
     ],
     "why": "Снова и снова всю неделю, и это злит → has been eating.",
     "wrong": [
      {
       "a": [
        "My brother is eating my biscuits all week."
       ],
       "why": "С all week (до сих пор) — не is, а *has been eating*."
      },
      {
       "a": [
        "My brother has eaten my biscuits all week."
       ],
       "why": "Снова и снова всю неделю → *has been eating*; has eaten — когда считаем раз."
      },
      {
       "a": [
        "My brother have been eating my biscuits all week."
       ],
       "why": "brother — он → *has*."
      }
     ],
     "other": "Нужно: My brother has been eating my biscuits all week.",
     "retry": {
      "src": "My friends keep calling me late at night. (lately)",
      "task": "С lately: My friends … me late at night lately.",
      "answers": [
       "My friends have been calling me late at night lately."
      ],
      "why": "Снова и снова в последнее время → have been calling.",
      "wrong": [
       {
        "a": [
         "My friends are calling me late at night lately."
        ],
        "why": "С lately (до сих пор) — не are, а *have been calling*."
       },
       {
        "a": [
         "My friends have called me late at night lately."
        ],
        "why": "Снова и снова → *have been calling*; have called — когда считаем раз."
       },
       {
        "a": [
         "My friends has been calling me late at night lately."
        ],
        "why": "friends — они → *have*."
       }
      ],
      "other": "Нужно: My friends have been calling me late at night lately."
     }
    },
    {
     "src": "Someone has been using my phone. (Who…?)",
     "task": "Спроси с возмущением: Who … my phone?",
     "answers": [
      "Who has been using my phone?",
      "Who's been using my phone?"
     ],
     "why": "Злюсь: Who + *has been* + using…?",
     "wrong": [
      {
       "a": [
        "Who have been using my phone?"
       ],
       "why": "После Who — *has*."
      },
      {
       "a": [
        "Who is using my phone?"
       ],
       "why": "Сейчас никто не пользуется. Злюсь, что кто-то брал → Who has been using…?"
      },
      {
       "a": [
        "Who has been use my phone?"
       ],
       "why": "После been — глагол с -ing: *using*."
      }
     ],
     "other": "Нужно: Who has been using my phone?",
     "retry": {
      "src": "Someone has been reading my diary. (Who…?)",
      "task": "Спроси с возмущением: Who … my diary?",
      "answers": [
       "Who has been reading my diary?",
       "Who's been reading my diary?"
      ],
      "why": "Злюсь: Who + *has been* + reading…?",
      "wrong": [
       {
        "a": [
         "Who have been reading my diary?"
        ],
        "why": "После Who — *has*."
       },
       {
        "a": [
         "Who is reading my diary?"
        ],
        "why": "Сейчас никто не читает. Злюсь, что кто-то читал → Who has been reading…?"
       },
       {
        "a": [
         "Who has been read my diary?"
        ],
        "why": "После been — глагол с -ing: *reading*."
       }
      ],
      "other": "Нужно: Who has been reading my diary?"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что значит фраза?",
   "say": "Соедини фразу с её смыслом.",
   "hint": "Снова и снова до сих пор или «это злит» — *have / has been* + V-ing. Считаешь, сколько раз (twice, five times), — *have / has* + V3. После *Who* — has.",
   "items": [
    {
     "pairs": [
      {
       "l": "She's been texting me all day.",
       "r": "пишет снова и снова",
       "why": "*has been texting all day* — много раз за день."
      },
      {
       "l": "She's texted me twice.",
       "r": "считаем, сколько раз",
       "why": "*twice* — точное число раз → has texted."
      },
      {
       "l": "Who's been wearing my jacket?!",
       "r": "злюсь: кто-то брал без спроса",
       "why": "*Who's been wearing…?!* — раздражение."
      },
      {
       "l": "She's been texting for an hour.",
       "r": "одно действие длится уже час",
       "why": "*for an hour* — как долго длится одно действие."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "He's been borrowing my bike lately.",
        "r": "берёт снова и снова",
        "why": "*lately* — много раз в последнее время."
       },
       {
        "l": "He's borrowed my bike three times.",
        "r": "считаем, сколько раз",
        "why": "*three times* — точное число раз → has borrowed."
       },
       {
        "l": "Who's been eating my pizza?!",
        "r": "злюсь: кто-то ел без спроса",
        "why": "*Who's been eating…?!* — раздражение."
       },
       {
        "l": "He's been fixing my bike for two hours.",
        "r": "одно действие длится уже два часа",
        "why": "*for two hours* — как долго длится одно действие."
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
   "hint": "Снова и снова до сих пор или «это злит» — *have / has been* + V-ing. Считаешь, сколько раз (twice, five times), — *have / has* + V3. После *Who* — has.",
   "items": [
    {
     "s": "Who have been leaving the door open all day?",
     "bad": 1,
     "fix": [
      "has"
     ],
     "why": "После Who — *has*: Who has been leaving…?",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "Злюсь, что кто-то всё время так делает → Who *has* been leaving…?"
      }
     ],
     "pick": {
      "2": "*been* — на месте. Ошибка в слове перед ним.",
      "3": "*leaving* — верно: после been глагол с -ing."
     },
     "retry": {
      "s": "Who have been drinking my orange juice?",
      "bad": 1,
      "fix": [
       "has"
      ],
      "why": "После Who — *has*: Who has been drinking…?",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "Злюсь, что кто-то пил → Who *has* been drinking…?"
       }
      ],
      "pick": {
       "2": "*been* — на месте. Ошибка в слове перед ним.",
       "3": "*drinking* — верно: после been глагол с -ing."
      }
     }
    },
    {
     "s": "My cousin is borrowing my things all month.",
     "bad": 2,
     "fix": [
      "has been",
      "'s been"
     ],
     "why": "Снова и снова весь месяц (до сих пор) → My cousin *has been* borrowing.",
     "wrong": [
      {
       "a": [
        "was"
       ],
       "why": "Берёт до сих пор → *has been* borrowing."
      },
      {
       "a": [
        "have been"
       ],
       "why": "cousin — он / она → *has* been."
      }
     ],
     "pick": {
      "3": "*borrowing* — на месте. Ошибка в слове перед ним.",
      "6": "*all month* — верно. Ошибка в глаголе."
     },
     "retry": {
      "s": "You are interrupting me all evening!",
      "bad": 1,
      "fix": [
       "have been",
       "'ve been"
      ],
      "why": "Снова и снова весь вечер, и это злит → You *have been* interrupting me.",
      "wrong": [
       {
        "a": [
         "were"
        ],
        "why": "Перебиваешь до сих пор → *have been* interrupting."
       },
       {
        "a": [
         "has been"
        ],
        "why": "You → *have* been."
       }
      ],
      "pick": {
       "2": "*interrupting* — на месте. Ошибка в слове перед ним.",
       "4": "*all evening* — верно. Ошибка в глаголе."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Снова и снова до сих пор или «это злит» — *have / has been* + V-ing. Считаешь, сколько раз (twice, five times), — *have / has* + V3. После *Who* — has.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "You've been leaving your clothes everywhere lately!",
       "ok": true,
       "why": "Снова и снова, и это злит → have been leaving. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Mum has been telling you three times!",
       "ok": false,
       "why": "Считаем раз (three times) → Mum *has told* you three times.",
       "brief": "Нужно has told."
      },
      {
       "s": "Who's been drinking my coffee?",
       "ok": true,
       "why": "Злюсь: Who's been drinking…? Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "My friends are inviting me to parties all month.",
       "ok": false,
       "why": "Снова и снова весь месяц → My friends *have been inviting* me.",
       "brief": "Нужно have been inviting."
      },
      {
       "s": "I've asked you twice to be quiet.",
       "ok": true,
       "why": "Считаем раз (twice) → have asked. Всё верно.",
       "brief": "Всё верно."
      }
     ],
     "why": "Снова и снова, злюсь — have / has been + V-ing; сколько раз — have / has + V3.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Our neighbours have been shouting every night this week.",
        "ok": true,
        "why": "Снова и снова → have been shouting. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "He's been breaking two cups today.",
        "ok": false,
        "why": "Считаем (two cups) → He *has broken* two cups today.",
        "brief": "Нужно has broken."
       },
       {
        "s": "Who have been taking my pens?",
        "ok": false,
        "why": "После Who — has: Who *has* been taking my pens?",
        "brief": "Нужно Who has."
       },
       {
        "s": "My sister has been borrowing my hairdryer lately.",
        "ok": true,
        "why": "Снова и снова в последнее время → has been borrowing. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "You've forgotten my birthday twice!",
        "ok": true,
        "why": "Считаем раз (twice) → have forgotten. Всё верно.",
        "brief": "Всё верно."
       }
      ],
      "why": "Снова и снова, злюсь — have / has been + V-ing; сколько раз — have / has + V3."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Снова и снова до сих пор или «это злит» — *have / has been* + V-ing. Считаешь, сколько раз (twice, five times), — *have / has* + V3. После *Who* — has.",
   "items": [
    {
     "q": "Три фразы — о том, что повторяется снова и снова или злит. Какая считает, сколько раз?",
     "cards": [
      {
       "t": "I've called her three times.",
       "ok": true,
       "why": "Лишнее: *three times* — считаем раз, поэтому have + V3 (called)."
      },
      {
       "t": "She's been ignoring me lately.",
       "why": "Подходит: в последнее время снова и снова не отвечает."
      },
      {
       "t": "Who's been touching my things?",
       "why": "Подходит: злюсь, что кто-то трогал мои вещи."
      },
      {
       "t": "You've been complaining all day.",
       "why": "Подходит: весь день снова и снова жалуешься."
      }
     ],
     "why": "has been ignoring, has been touching, have been complaining — снова и снова / злюсь. have called three times — сколько раз.",
     "retry": {
      "q": "Три фразы — о том, что повторяется снова и снова или злит. Какая считает, сколько раз?",
      "cards": [
       {
        "t": "He's sent me five messages.",
        "ok": true,
        "why": "Лишнее: *five messages* — считаем, поэтому have + V3 (sent)."
       },
       {
        "t": "He's been sending me messages all week.",
        "why": "Подходит: всю неделю снова и снова."
       },
       {
        "t": "Who's been using my towel?",
        "why": "Подходит: злюсь, что кто-то брал моё полотенце."
       },
       {
        "t": "They've been fighting a lot lately.",
        "why": "Подходит: в последнее время снова и снова ссорятся."
       }
      ],
      "why": "has been sending, has been using, have been fighting — снова и снова / злюсь. has sent five messages — считаем."
     }
    }
   ]
  }
 ]
};
