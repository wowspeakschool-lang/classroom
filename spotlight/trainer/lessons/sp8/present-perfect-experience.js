/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-present-perfect-experience",
 "grade": 8,
 "group": "10+",
 "module": "Module 2 · Food & Shopping",
 "topic": "Present Perfect",
 "title": "Present Perfect: ever, never, already, yet, for, since",
 "video": "10+/10+/Tense overview (Present Simple, Past Simple, Present Perfect)/video1078674295.mp4",
 "memo": {
  "rule": "Present Perfect ({g:have/has} + V3) — когда важен *опыт* («когда-нибудь / никогда»), *перемена* или то, что длится *до сих пор*. Точного времени в прошлом (yesterday, in 2020) нет.",
  "table": {
   "head": [
    "",
    "Слова",
    "Пример"
   ],
   "rows": [
    [
     "*опыт*",
     "{p:ever} — когда-нибудь?\n{p:never} — никогда",
     "Have you {p:ever} tried Thai food?\nТы когда-нибудь пробовал тайскую еду?"
    ],
    [
     "*перемена*",
     "что-то стало\nдругим",
     "Food prices {g:have gone} up.\nЦены на еду выросли."
    ],
    [
     "*уже / ещё*",
     "{p:just} — только что\n{p:already} — уже\n{p:yet} — уже? / ещё не",
     "I{g:'ve} {p:already} made the salad.\nЯ уже сделал салат."
    ],
    [
     "*до сих пор*",
     "{b:for} + срок\n{o:since} + начало",
     "I{g:'ve} known Sam {b:for} six years.\nЯ знаю Сэма шесть лет.\nI{g:'ve} known Sam {o:since} 2020.\nЯ знаю Сэма с 2020 года."
    ]
   ]
  },
  "tables": [
   {
    "title": "Где стоят эти слова",
    "head": [
     "Слово",
     "Где",
     "Пример"
    ],
    "rows": [
     [
      "{p:ever}, {p:never},\n{p:just}, {p:already}",
      "между have/has и V3",
      "She {g:has} {p:never} *tried* sushi.\nОна никогда не пробовала суши."
     ],
     [
      "{p:yet}",
      "в конце; только в вопросе и с «не»",
      "Has the shop opened {p:yet}?\nМагазин уже открылся?\nIt hasn't opened {p:yet}.\nОн ещё не открылся."
     ],
     [
      "{b:for} / {o:since}",
      "после глагола и слов при нём",
      "We{g:'ve} lived here {b:for} a year.\nМы живём здесь год."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I know Tom for five years.",
    "good": "I've known Tom for five years.",
    "why": "По-русски «знаю», но это длится до сих пор → *have known*."
   },
   {
    "bad": "I've known her since three years.",
    "good": "I've known her for three years.",
    "why": "three years — срок, значит *for*. since — с какого момента."
   },
   {
    "bad": "I haven't eaten already.",
    "good": "I haven't eaten yet.",
    "why": "«Ещё не» — *yet* в конце."
   }
  ],
  "remember": "{p:ever} — в вопросах, в утверждении его не ставят. {p:never} уже значит «не»: I{g:'ve} {p:never} tried it, а *не* I haven't never.",
  "note": "Глаголы-состояния (know, have, be, like) с for/since — в Present Perfect: «знаю его 5 лет» → I've known him for 5 years.",
  "examples": [
   {
    "en": "Have you ever tried Mexican food?",
    "ru": "Ты когда-нибудь пробовал мексиканскую еду?"
   },
   {
    "en": "I've never cooked a real meal.",
    "ru": "Я никогда не готовил настоящий обед."
   },
   {
    "en": "Mum has already bought the bread, but she hasn't made the sandwiches yet.",
    "ru": "Мама уже купила хлеб, но ещё не сделала бутерброды."
   },
   {
    "en": "We've had this cooker since 2019.",
    "ru": "У нас эта плита с 2019 года."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Соедини фразу с переводом",
   "hint": "just — «только что», already — «уже», haven't … yet — «ещё не», never — «никогда», ever в вопросе — «когда-нибудь».",
   "items": [
    {
     "pairs": [
      {
       "l": "Mum has just bought bread.",
       "r": "Мама только что купила хлеб.",
       "why": "*just* — «только что»."
      },
      {
       "l": "Mum has already bought bread.",
       "r": "Мама уже купила хлеб.",
       "why": "*already* — «уже»."
      },
      {
       "l": "Mum hasn't bought bread yet.",
       "r": "Мама ещё не купила хлеб.",
       "why": "*hasn't … yet* — «ещё не»."
      },
      {
       "l": "Mum has never bought bread here.",
       "r": "Мама никогда не покупала здесь хлеб.",
       "why": "*never* — «никогда»."
      },
      {
       "l": "Has Mum ever bought bread here?",
       "r": "Мама когда-нибудь покупала здесь хлеб?",
       "why": "*ever* в вопросе — «когда-нибудь»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I've just had lunch.",
        "r": "Я только что пообедал.",
        "why": "*just* — «только что»."
       },
       {
        "l": "I've already had lunch.",
        "r": "Я уже пообедал.",
        "why": "*already* — «уже»."
       },
       {
        "l": "I haven't had lunch yet.",
        "r": "Я ещё не обедал.",
        "why": "*haven't … yet* — «ещё не»."
       },
       {
        "l": "I've never had lunch here.",
        "r": "Я никогда здесь не обедал.",
        "why": "*never* — «никогда»."
       },
       {
        "l": "Have you ever had lunch here?",
        "r": "Ты когда-нибудь здесь обедал?",
        "why": "*ever* в вопросе — «когда-нибудь»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Какое слово подходит?",
   "hint": "ever — «когда-нибудь» (в вопросе), never — «никогда», yet — в конце вопроса или фразы с «не». for — срок (for two years), since — начало (since 2018).",
   "items": [
    {
     "q": "Have you ___ tried Thai food?",
     "opts": [
      {
       "t": "ever",
       "ok": true,
       "why": "Вопрос про опыт «когда-нибудь в жизни» — *ever*, между you и V3."
      },
      {
       "t": "yet",
       "why": "*yet* стоит в конце вопроса и значит «уже?» — про то, что мы ждём. «Когда-нибудь» — *ever*."
      },
      {
       "t": "since",
       "why": "*since* — «с (какого-то момента)», после него нужно начало: since 2018. Здесь нужно «когда-нибудь» — *ever*."
      }
     ],
     "retry": {
      "q": "Has your brother ___ cooked dinner for the family?",
      "opts": [
       {
        "t": "ever",
        "ok": true,
        "why": "Вопрос про опыт «когда-нибудь» — *ever*, между your brother и V3."
       },
       {
        "t": "yet",
        "why": "*yet* ставят в конец вопроса, не перед V3. «Когда-нибудь» — *ever*."
       },
       {
        "t": "for",
        "why": "*for* — «в течение», после него нужен срок: for a week. Здесь нужно «когда-нибудь» — *ever*."
       }
      ]
     }
    },
    {
     "q": "I've ___ eaten snails — and I don't want to!",
     "opts": [
      {
       "t": "never",
       "ok": true,
       "why": "«Никогда не ел» — *never*. Отдельное not не нужно: never уже значит «не»."
      },
      {
       "t": "ever",
       "why": "*ever* бывает в вопросах («когда-нибудь?»). В утверждении «никогда» — *never*."
      },
      {
       "t": "yet",
       "why": "*yet* стоит в конце и только в вопросе или с not. «Никогда» — *never*."
      }
     ],
     "retry": {
      "q": "My grandma has ___ been on a plane. She's scared of flying.",
      "opts": [
       {
        "t": "never",
        "ok": true,
        "why": "Бабушка боится летать — «никогда не летала»: *never*."
       },
       {
        "t": "ever",
        "why": "*ever* бывает в вопросах («когда-нибудь?»). В утверждении «никогда» — *never*."
       },
       {
        "t": "yet",
        "why": "*yet* стоит в конце и только в вопросе или с not. «Никогда» — *never*."
       }
      ]
     }
    },
    {
     "q": "We've had this fridge ___ 2018.",
     "opts": [
      {
       "t": "since",
       "ok": true,
       "why": "2018 — момент, с которого всё началось: *since 2018*."
      },
      {
       "t": "for",
       "why": "*for* — перед сроком (for eight years). 2018 — начало, значит *since*."
      },
      {
       "t": "ago",
       "why": "*ago* ставят после срока в Past Simple: eight years ago. С годом и Present Perfect — *since 2018*."
      }
     ],
     "retry": {
      "q": "Ben has worked at the supermarket ___ two years.",
      "opts": [
       {
        "t": "for",
        "ok": true,
        "why": "two years — срок, «в течение двух лет»: *for*."
       },
       {
        "t": "since",
        "why": "*since* — перед началом (since 2023). two years — срок, значит *for*."
       },
       {
        "t": "ago",
        "why": "*ago* — «назад», только в Past Simple: two years ago. «Работает два года» — *for two years*."
       }
      ]
     }
    },
    {
     "q": "Has the baker opened the shop ___?",
     "opts": [
      {
       "t": "yet",
       "ok": true,
       "why": "«Уже?» в конце вопроса — *yet*."
      },
      {
       "t": "never",
       "why": "*never* — «никогда», ставится перед V3. В конце вопроса «уже?» — *yet*."
      },
      {
       "t": "since",
       "why": "После *since* нужно начало (since 8 o'clock). В конце вопроса «уже?» — *yet*."
      }
     ],
     "retry": {
      "q": "I haven't made the dessert ___.",
      "opts": [
       {
        "t": "yet",
        "ok": true,
        "why": "«Ещё не сделал» — haven't … *yet*, yet в конце."
       },
       {
        "t": "already",
        "why": "*already* — «уже» в утверждении. С not «ещё не» — *yet*."
       },
       {
        "t": "ever",
        "why": "*ever* бывает в вопросах («когда-нибудь?»). «Ещё не» — haven't … *yet*."
       }
      ]
     }
    },
    {
     "q": "Food prices ___ up — bread costs more now.",
     "opts": [
      {
       "t": "have gone",
       "ok": true,
       "why": "Перемена: цены выросли, и сейчас всё дороже → *have gone up*. prices — это they, значит have."
      },
      {
       "t": "has gone",
       "why": "prices — много (they), значит *have*, а не has."
      },
      {
       "t": "have went",
       "why": "*went* — вторая форма (Past Simple). После have — третья: go – went – *gone*."
      }
     ],
     "retry": {
      "q": "Our little café ___ bigger — it's got twenty tables now.",
      "opts": [
       {
        "t": "has become",
        "ok": true,
        "why": "Перемена: кафе стало больше → *has become*. café — это it, значит has."
       },
       {
        "t": "has became",
        "why": "*became* — вторая форма. После has — третья: become – became – *become*."
       },
       {
        "t": "have become",
        "why": "café — одно (it), значит *has*, а не have."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Отметь слова-подсказки Present Perfect",
   "hint": "Слова-подсказки Present Perfect: ever, never, just, already, yet, for, since. Слова вроде often, usually — подсказки другого времени.",
   "items": [
    {
     "task": "Нажми на все слова-подсказки Present Perfect (их 5) в рассказе про Люси.",
     "text": "Lucy loves cooking. She has already made pancakes and she has just put a pie in the oven. She has never tried Japanese food, but she often cooks Italian dishes. Her parents have had a restaurant since 2015. They haven't opened their new café yet.",
     "ok": [
      5,
      11,
      20,
      36,
      44
     ],
     "notes": {
      "26": "*often* — «часто», это подсказка Present Simple (как usually, every day).",
      "1": "*loves* — Present Simple: Люси любит готовить вообще.",
      "37": "*2015* — это начало отсчёта, а подсказка — слово *since* перед ним."
     },
     "why": "Подсказки Present Perfect здесь: already, just, never, since, yet. often — подсказка Present Simple.",
     "retry": {
      "task": "Нажми на все слова-подсказки Present Perfect (их 5) в рассказе про Марка.",
      "text": "Mark is a chef. He has worked in this café for ten years and he has already cooked lunch for everyone. Have you ever tried his soup? He usually makes it on Fridays. I have never eaten a better soup, and I've known Mark since I was a child!",
      "ok": [
       10,
       16,
       23,
       35,
       44
      ],
      "notes": {
       "28": "*usually* — «обычно», это подсказка Present Simple.",
       "11": "*ten years* — срок, а подсказка — слово *for* перед ним.",
       "32": "*on Fridays* — «по пятницам», так говорят о регулярных делах в Present Simple.",
       "19": "*for everyone* — «для всех»: здесь for не про срок, это не подсказка."
      },
      "why": "Подсказки Present Perfect здесь: for, already, ever, never, since. usually — подсказка Present Simple."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в Present Perfect",
   "say": "В скобках — глагол. Можно писать полностью (have known) или сокращённо ('ve known).",
   "hint": "Present Perfect = have/has + V3. Опыт, never, for/since «до сих пор» → Present Perfect, даже если по-русски настоящее время.",
   "items": [
    {
     "q": "I ___ (know) Mia since we were six.",
     "answers": [
      "have known",
      "'ve known"
     ],
     "why": "Знаем друг друга с шести лет и до сих пор → *have known* (V3 от know — known).",
     "wrong": [
      {
       "a": [
        "know"
       ],
       "why": "По-русски «знаю», но с since «с шести лет и до сих пор» нужно Present Perfect: *have known*."
      },
      {
       "a": [
        "knew"
       ],
       "why": "*knew* — Past Simple, всё в прошлом. А мы знакомы до сих пор: *have known*."
      },
      {
       "a": [
        "have know",
        "have knew",
        "have knowed"
       ],
       "why": "После have нужна третья форма: know – knew – *known*."
      }
     ],
     "other": "Нужно have + третья форма know.",
     "retry": {
      "q": "My parents ___ (have) this car since 2017.",
      "answers": [
       "have had",
       "'ve had"
      ],
      "why": "Машина у них с 2017 года и до сих пор → *have had* (have – had – had).",
      "wrong": [
       {
        "a": [
         "have"
        ],
        "why": "По-русски «у них есть», но с since нужно Present Perfect: *have had*."
       },
       {
        "a": [
         "had"
        ],
        "why": "*had* — Past Simple, всё в прошлом. А машина у них до сих пор: *have had*."
       },
       {
        "a": [
         "has had"
        ],
        "why": "My parents — это they, значит *have*, а не has."
       },
       {
        "a": [
         "have have"
        ],
        "why": "После have нужна третья форма: have – had – *had*."
       }
      ],
      "other": "Нужно have + третья форма глагола have."
     }
    },
    {
     "q": "Have you ever ___ (eat) octopus?",
     "answers": [
      "eaten"
     ],
     "why": "После have нужна третья форма: eat – ate – *eaten*.",
     "wrong": [
      {
       "a": [
        "eat"
       ],
       "why": "После have нужна третья форма, не начальная: *eaten*."
      },
      {
       "a": [
        "ate"
       ],
       "why": "*ate* — вторая форма (Past Simple). После have — третья: *eaten*."
      },
      {
       "a": [
        "eated"
       ],
       "why": "eat — неправильный глагол: eat – ate – *eaten*."
      }
     ],
     "other": "Впиши третью форму глагола eat.",
     "retry": {
      "q": "Has Tom ever ___ (make) a cake?",
      "answers": [
       "made"
      ],
      "why": "После has нужна третья форма: make – made – *made*.",
      "wrong": [
       {
        "a": [
         "make",
         "makes"
        ],
        "why": "После has нужна третья форма: *made*."
       },
       {
        "a": [
         "maked"
        ],
        "why": "make — неправильный глагол: make – made – *made*."
       }
      ],
      "other": "Впиши третью форму глагола make."
     }
    },
    {
     "q": "She ___ (never / try) sushi.",
     "answers": [
      "has never tried",
      "'s never tried"
     ],
     "why": "Опыт за всю жизнь → Present Perfect: *has never tried*. never — между has и V3.",
     "wrong": [
      {
       "a": [
        "have never tried"
       ],
       "why": "She — значит *has*, а не have."
      },
      {
       "a": [
        "never tried"
       ],
       "why": "Так говорят про законченное прошлое. Про опыт за всю жизнь — Present Perfect: *has never tried*."
      },
      {
       "a": [
        "has never try",
        "has never tryed"
       ],
       "why": "После has нужна третья форма: try – tried (y → i)."
      },
      {
       "a": [
        "hasn't never tried"
       ],
       "why": "Двойное отрицание: never уже значит «не». Правильно: *has never tried*."
      }
     ],
     "other": "Нужно has + never + третья форма try.",
     "retry": {
      "q": "We ___ (never / buy) anything online.",
      "answers": [
       "have never bought",
       "'ve never bought"
      ],
      "why": "Опыт за всю жизнь → Present Perfect: *have never bought* (buy – bought – bought).",
      "wrong": [
       {
        "a": [
         "has never bought"
        ],
        "why": "We — значит *have*, а не has."
       },
       {
        "a": [
         "never bought"
        ],
        "why": "Так говорят про законченное прошлое. Про опыт за всю жизнь — *have never bought*."
       },
       {
        "a": [
         "have never buyed",
         "have never buy"
        ],
        "why": "buy — неправильный глагол: buy – bought – *bought*."
       },
       {
        "a": [
         "haven't never bought"
        ],
        "why": "Двойное отрицание: never уже значит «не». Правильно: *have never bought*."
       }
      ],
      "other": "Нужно have + never + третья форма buy."
     }
    },
    {
     "q": "Dad ___ (be) a cook for twenty years.",
     "answers": [
      "has been",
      "'s been"
     ],
     "why": "Работает поваром двадцать лет и до сих пор → *has been* (be – was/were – been).",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "По-русски «он повар уже 20 лет», но с for «и до сих пор» нужно Present Perfect: *has been*."
      },
      {
       "a": [
        "was"
       ],
       "why": "*was* — Past Simple: был когда-то и больше не повар. А он работает до сих пор: *has been*."
      },
      {
       "a": [
        "have been"
       ],
       "why": "Dad — это he, значит *has*."
      }
     ],
     "other": "Нужно has + третья форма be.",
     "retry": {
      "q": "Our teacher ___ (live) in this town since 2010.",
      "answers": [
       "has lived",
       "'s lived"
      ],
      "why": "Живёт здесь с 2010 года и до сих пор → *has lived*.",
      "wrong": [
       {
        "a": [
         "lives"
        ],
        "why": "По-русски «живёт», но с since «с 2010 года и до сих пор» нужно Present Perfect: *has lived*."
       },
       {
        "a": [
         "lived"
        ],
        "why": "*lived* — Past Simple, всё в прошлом. А учитель живёт здесь до сих пор: *has lived*."
       },
       {
        "a": [
         "have lived"
        ],
        "why": "Our teacher — это he/she, значит *has*."
       }
      ],
      "other": "Нужно has + третья форма live."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Куда пойдём обедать?",
   "hint": "ever — в вопросе, never — в утверждении. yet — в конце вопроса, already — «уже» в утверждении. «Существует до сих пор» с for → has been.",
   "items": [
    {
     "names": [
      "Kate",
      "Nick"
     ],
     "scene": "Кейт и Ник выбирают, куда пойти пообедать.",
     "lines": [
      {
       "who": 0,
       "t": "Have you ___ tried Indian food?",
       "opts": [
        {
         "t": "ever",
         "ok": true,
         "why": "Вопрос про опыт «когда-нибудь» — *ever*."
        },
        {
         "t": "yet",
         "why": "*yet* стоит в конце вопроса, а не перед V3. «Когда-нибудь» — *ever*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, I've ___ tried it. Is it very spicy?",
       "opts": [
        {
         "t": "never",
         "ok": true,
         "why": "«Никогда не пробовал» — *never*."
        },
        {
         "t": "ever",
         "why": "*ever* бывает в вопросах. В ответе «никогда» — *never*."
        },
        {
         "t": "yet",
         "why": "*yet* ставят в конец, и только с not или в вопросе. «Никогда» — *never*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Some dishes are. There's a great Indian restaurant near the station. It ___ been there for ten years.",
       "opts": [
        {
         "t": "has",
         "ok": true,
         "why": "Ресторан там десять лет и до сих пор → *has been*."
        },
        {
         "t": "is",
         "why": "По-русски «он там уже десять лет», но с for «и до сих пор» нужно Present Perfect: *has been*."
        },
        {
         "t": "was",
         "why": "*was* значит, что ресторана там больше нет. А он есть до сих пор: *has been*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great! Have you booked a table ___?",
       "opts": [
        {
         "t": "yet",
         "ok": true,
         "why": "«Уже?» в конце вопроса — *yet*."
        },
        {
         "t": "since",
         "why": "После *since* нужно начало (since Monday). В конце вопроса «уже?» — *yet*."
        },
        {
         "t": "never",
         "why": "*never* — «никогда», в конец вопроса его не ставят. «Уже?» — *yet*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, I've ___ booked it — for seven o'clock!",
       "opts": [
        {
         "t": "already",
         "ok": true,
         "why": "«Уже забронировала» — *already*, между have и V3."
        },
        {
         "t": "yet",
         "why": "*yet* не бывает в утверждении. «Уже» в утверждении — *already*."
        },
        {
         "t": "ever",
         "why": "*ever* бывает в вопросах. «Уже» в утверждении — *already*."
        }
       ]
      }
     ],
     "why": "Have you ever…? — I've never…; It has been there for ten years; Have you … yet? — I've already…",
     "retry": {
      "names": [
       "Emma",
       "Dan"
      ],
      "scene": "Эмма и Дэн говорят о фермерском рынке.",
      "lines": [
       {
        "who": 0,
        "t": "Dan, have you ___ bought anything at the farmers' market?",
        "opts": [
         {
          "t": "ever",
          "ok": true,
          "why": "Вопрос про опыт «когда-нибудь» — *ever*."
         },
         {
          "t": "since",
          "why": "После *since* нужно начало (since 2020). «Когда-нибудь» — *ever*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! We ___ known the farmers there for years.",
        "opts": [
         {
          "t": "have",
          "ok": true,
          "why": "Знаем фермеров много лет и до сих пор → *have known*; we — значит have."
         },
         {
          "t": "has",
          "why": "We — значит *have*, а не has."
         },
         {
          "t": "are",
          "why": "are — форма be, с V3 Present Perfect не строится. Нужно *have known*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I've ___ tried their honey. Is it good?",
        "opts": [
         {
          "t": "never",
          "ok": true,
          "why": "«Никогда не пробовала» — *never*."
         },
         {
          "t": "ever",
          "why": "*ever* бывает в вопросах. В утверждении «никогда» — *never*."
         },
         {
          "t": "yet",
          "why": "*yet* ставят в конец, и только с not или в вопросе. «Никогда» — *never*."
         }
        ]
       },
       {
        "who": 1,
        "t": "It's delicious! Mum has ___ bought a jar — it's on the table right now.",
        "opts": [
         {
          "t": "just",
          "ok": true,
          "why": "«Только что купила» — *just*, между has и V3."
         },
         {
          "t": "yet",
          "why": "*yet* не бывает в утверждении и стоит в конце. «Только что» — *just*."
         },
         {
          "t": "ever",
          "why": "*ever* бывает в вопросах. «Только что» — *just*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Have you opened it ___?",
        "opts": [
         {
          "t": "yet",
          "ok": true,
          "why": "«Уже?» в конце вопроса — *yet*."
         },
         {
          "t": "since",
          "why": "После *since* нужно начало (since lunch). «Уже?» в конце вопроса — *yet*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, not yet. Let's try it now!"
       }
      ],
      "why": "Have you ever…? — We've known … for years; I've never…; Mum has just…; Have you … yet?"
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "for или since?",
   "say": "Разложи по столбикам.",
   "hint": "for — «в течение», перед сроком (сколько времени?). since — «с», перед моментом начала (с какого времени?).",
   "items": [
    {
     "cols": [
      "for (сколько?)",
      "since (с какого момента?)"
     ],
     "why": "for + срок: ten minutes, two days, a long time, three years. since + начало: 2019, last summer, Monday, I was five.",
     "cards": [
      {
       "t": "ten minutes",
       "c": 0,
       "why": "Срок «десять минут» → *for*."
      },
      {
       "t": "2019",
       "c": 1,
       "why": "Год — момент начала → *since*."
      },
      {
       "t": "two days",
       "c": 0,
       "why": "Срок «два дня» → *for*."
      },
      {
       "t": "last summer",
       "c": 1,
       "why": "«С прошлого лета» — момент начала → *since*."
      },
      {
       "t": "a long time",
       "c": 0,
       "why": "Срок «долго» → *for*."
      },
      {
       "t": "Monday",
       "c": 1,
       "why": "«С понедельника» — момент начала → *since*."
      },
      {
       "t": "three years",
       "c": 0,
       "why": "Срок «три года» → *for*."
      },
      {
       "t": "I was five",
       "c": 1,
       "why": "«С тех пор, как мне было пять» — момент начала → *since*."
      }
     ],
     "retry": {
      "cols": [
       "for (сколько?)",
       "since (с какого момента?)"
      ],
      "why": "for + срок: a week, six months, ages, a year. since + начало: breakfast, Christmas, 8 o'clock, my birthday.",
      "cards": [
       {
        "t": "a week",
        "c": 0,
        "why": "Срок «неделя» → *for*."
       },
       {
        "t": "breakfast",
        "c": 1,
        "why": "«С завтрака» — момент начала → *since*."
       },
       {
        "t": "six months",
        "c": 0,
        "why": "Срок «шесть месяцев» → *for*."
       },
       {
        "t": "Christmas",
        "c": 1,
        "why": "«С Рождества» — момент начала → *since*."
       },
       {
        "t": "ages",
        "c": 0,
        "why": "«Целую вечность» — срок → *for*."
       },
       {
        "t": "8 o'clock",
        "c": 1,
        "why": "«С восьми часов» — момент начала → *since*."
       },
       {
        "t": "a year",
        "c": 0,
        "why": "Срок «год» → *for*."
       },
       {
        "t": "my birthday",
        "c": 1,
        "why": "«С моего дня рождения» — момент начала → *since*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Составь одно предложение",
   "hint": "Длится до сих пор → have/has + V3 + for (срок) или since (начало). never ставим между have/has и V3, отдельное not не нужно.",
   "items": [
    {
     "src": "I know Sam. We met five years ago. (for)",
     "task": "Одно предложение со словом из скобок.",
     "answers": [
      "I've known Sam for five years.",
      "I have known Sam for five years."
     ],
     "why": "Знаю пять лет и до сих пор → *have known* + *for five years*.",
     "wrong": [
      {
       "a": [
        "I know Sam for five years."
       ],
       "why": "По-русски «знаю», но с for «и до сих пор» нужно Present Perfect: *I've known*."
      },
      {
       "a": [
        "I knew Sam for five years."
       ],
       "why": "*knew* — Past Simple, всё в прошлом. А мы знакомы до сих пор: *I've known*."
      }
     ],
     "other": "Начни с I've known Sam … и добавь срок с for.",
     "retry": {
      "src": "Ann works at the bakery. She started there three years ago. (for)",
      "task": "Одно предложение со словом из скобок.",
      "answers": [
       "Ann has worked at the bakery for three years.",
       "Ann's worked at the bakery for three years."
      ],
      "why": "Работает три года и до сих пор → *has worked* + *for three years*.",
      "wrong": [
       {
        "a": [
         "Ann works at the bakery for three years."
        ],
        "why": "По-русски «работает», но с for «и до сих пор» нужно Present Perfect: *has worked*."
       },
       {
        "a": [
         "Ann worked at the bakery for three years."
        ],
        "why": "*worked* — Past Simple: значит, уже не работает. А она там до сих пор: *has worked*."
       }
      ],
      "other": "Начни с Ann has worked at the bakery … и добавь срок с for."
     }
    },
    {
     "src": "We have this oven. We bought it in 2020. (since)",
     "task": "Одно предложение со словом из скобок.",
     "answers": [
      "We've had this oven since 2020.",
      "We have had this oven since 2020."
     ],
     "why": "Духовка у нас с 2020 года и до сих пор → *have had* + *since 2020*.",
     "wrong": [
      {
       "a": [
        "We have this oven since 2020."
       ],
       "why": "По-русски «у нас есть», но с since нужно Present Perfect: *We've had*."
      },
      {
       "a": [
        "We had this oven since 2020."
       ],
       "why": "*had* — Past Simple. А духовка у нас до сих пор: *We've had*."
      }
     ],
     "other": "Начни с We've had this oven … и добавь начало с since.",
     "retry": {
      "src": "I've got this cookbook. I got it last Christmas. (since)",
      "task": "Одно предложение со словом из скобок.",
      "answers": [
       "I've had this cookbook since last Christmas.",
       "I have had this cookbook since last Christmas."
      ],
      "why": "Книга у меня с прошлого Рождества и до сих пор → *have had* + *since last Christmas*.",
      "wrong": [
       {
        "a": [
         "I've got this cookbook since last Christmas.",
         "I have this cookbook since last Christmas."
        ],
        "why": "have got / have — это «у меня есть сейчас». С since нужно Present Perfect от have: *I've had*."
       }
      ],
      "other": "Начни с I've had this cookbook … и добавь начало с since."
     }
    },
    {
     "src": "Mike has tried sushi. (never)",
     "task": "Вставь слово из скобок.",
     "answers": [
      "Mike has never tried sushi.",
      "Mike's never tried sushi."
     ],
     "why": "*never* стоит между has и V3; not не нужно.",
     "wrong": [
      {
       "a": [
        "Mike hasn't never tried sushi."
       ],
       "why": "Двойное отрицание: never уже значит «не». Правильно: *has never tried*."
      },
      {
       "a": [
        "Mike never has tried sushi.",
        "Mike has tried never sushi.",
        "Mike has tried sushi never."
       ],
       "why": "*never* стоит между has и V3: *has never tried*."
      }
     ],
     "other": "Поставь never между has и tried.",
     "retry": {
      "src": "My little sister has cooked dinner. (never)",
      "task": "Вставь слово из скобок.",
      "answers": [
       "My little sister has never cooked dinner.",
       "My little sister's never cooked dinner."
      ],
      "why": "*never* стоит между has и V3; not не нужно.",
      "wrong": [
       {
        "a": [
         "My little sister hasn't never cooked dinner."
        ],
        "why": "Двойное отрицание: never уже значит «не». Правильно: *has never cooked*."
       },
       {
        "a": [
         "My little sister never has cooked dinner.",
         "My little sister has cooked never dinner.",
         "My little sister has cooked dinner never."
        ],
        "why": "*never* стоит между has и V3: *has never cooked*."
       }
      ],
      "other": "Поставь never между has и cooked."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "for — срок, since — начало. ever — в вопросах (не в утверждении), never — без not. yet — в конце, с not или в вопросе. После have/has — третья форма.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "for + срок, since + начало; после have — V3; yet — в отрицании и вопросе.",
     "rows": [
      {
       "s": "I've known my best friend since five years.",
       "ok": false,
       "why": "five years — срок, нужно *for*: for five years.",
       "brief": "Нужно for five years."
      },
      {
       "s": "Have you ever tried Greek salad?",
       "ok": true,
       "why": "Вопрос про опыт с ever — всё верно.",
       "brief": "ever — в вопросе."
      },
      {
       "s": "We have lived in this flat for 2015.",
       "ok": false,
       "why": "2015 — момент начала, нужно *since*: since 2015.",
       "brief": "Нужно since 2015."
      },
      {
       "s": "She hasn't bought the tickets yet.",
       "ok": true,
       "why": "hasn't … yet — «ещё не», yet в конце. Всё верно.",
       "brief": "hasn't … yet — ещё не."
      },
      {
       "s": "I have never ate frogs' legs.",
       "ok": false,
       "why": "После have нужна третья форма: never *eaten* (eat – ate – eaten).",
       "brief": "Нужно never eaten."
      },
      {
       "s": "Tom has just washed the dishes.",
       "ok": true,
       "why": "just между has и V3 — «только что». Всё верно.",
       "brief": "just — только что."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Длится до сих пор → Present Perfect; ever — в вопросах, не в утверждении; never — без not.",
      "rows": [
       {
        "s": "My uncle has had his restaurant for twenty years.",
        "ok": true,
        "why": "Ресторан у дяди двадцать лет и до сих пор: has had + for. Всё верно.",
        "brief": "has had + for."
       },
       {
        "s": "I know Lily since 2021.",
        "ok": false,
        "why": "С since «и до сих пор» нужно Present Perfect: *I've known* Lily since 2021.",
        "brief": "Нужно I've known."
       },
       {
        "s": "Has she finished her pizza yet?",
        "ok": true,
        "why": "yet в конце вопроса — «уже?». Всё верно.",
        "brief": "yet — в конце вопроса."
       },
       {
        "s": "They have ever eaten Chinese food.",
        "ok": false,
        "why": "В утверждении *ever* не ставят. Можно: They have *never* eaten… или Have they ever eaten…?",
        "brief": "ever — не в утверждении."
       },
       {
        "s": "I have already cooked the rice.",
        "ok": true,
        "why": "already между have и V3 — «уже». Всё верно.",
        "brief": "already — уже."
       },
       {
        "s": "He hasn't never tried mango.",
        "ok": false,
        "why": "Двойное отрицание: never уже значит «не». Правильно: He *has never* tried mango.",
        "brief": "Нужно has never."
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
   "hint": "После have/has — третья форма глагола. for — срок, since — начало. «Ещё не» — haven't … yet.",
   "items": [
    {
     "s": "I have know Sarah for three years.",
     "bad": 2,
     "fix": [
      "known"
     ],
     "why": "После have нужна третья форма: know – knew – *known*.",
     "wrong": [
      {
       "a": [
        "knew",
        "knowed"
       ],
       "why": "know — неправильный глагол: know – knew – *known*. После have — третья форма."
      }
     ],
     "retry": {
      "s": "Has your mum ever make apple pie?",
      "bad": 4,
      "fix": [
       "made"
      ],
      "why": "После has нужна третья форма: make – made – *made*.",
      "wrong": [
       {
        "a": [
         "maked",
         "makes"
        ],
        "why": "make — неправильный глагол: make – made – *made*."
       }
      ]
     }
    },
    {
     "s": "We have had this fridge for 2016.",
     "bad": 5,
     "fix": [
      "since"
     ],
     "why": "2016 — момент начала, значит *since*.",
     "wrong": [
      {
       "a": [
        "ago"
       ],
       "why": "*ago* — «назад», только с Past Simple. С годом и Present Perfect — *since*."
      }
     ],
     "retry": {
      "s": "My parents have been married since fifteen years.",
      "bad": 5,
      "fix": [
       "for"
      ],
      "why": "fifteen years — срок, значит *for*.",
      "wrong": [
       {
        "a": [
         "ago"
        ],
        "why": "*ago* — «назад», только с Past Simple. Со сроком и Present Perfect — *for*."
       }
      ]
     }
    },
    {
     "s": "I haven't eaten breakfast already.",
     "bad": 4,
     "fix": [
      "yet"
     ],
     "why": "«Ещё не» — haven't … *yet*.",
     "wrong": [
      {
       "a": [
        "ever",
        "never"
       ],
       "why": "С haven't «ещё не» — *yet*. never с not не ставят, ever — для вопросов."
      }
     ],
     "retry": {
      "s": "Jack hasn't tidied his room already.",
      "bad": 5,
      "fix": [
       "yet"
      ],
      "why": "«Ещё не» — hasn't … *yet*.",
      "wrong": [
       {
        "a": [
         "ever",
         "never"
        ],
        "why": "С hasn't «ещё не» — *yet*. never с not не ставят, ever — для вопросов."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "ever ставим между have/has и V3. for или since — в конце: for + срок, since + начало.",
   "items": [
    {
     "ru": "Ты когда-нибудь готовил пиццу?",
     "words": [
      "Have",
      "you",
      "ever",
      "made",
      "pizza"
     ],
     "answer": "Have you ever made pizza?",
     "why": "Have + you + *ever* + V3: Have you ever made pizza?",
     "wrong": [
      {
       "a": "Have you made ever pizza",
       "why": "*ever* стоит перед V3: Have you ever made…"
      },
      {
       "a": "You have ever made pizza",
       "why": "В вопросе have ставим в начало: Have you…?"
      }
     ],
     "other": "Начни с Have you…, ever поставь перед made.",
     "retry": {
      "ru": "Твоя сестра когда-нибудь пробовала тайскую еду?",
      "words": [
       "Has",
       "your",
       "sister",
       "ever",
       "tried",
       "Thai",
       "food"
      ],
      "answer": "Has your sister ever tried Thai food?",
      "why": "Has + your sister + *ever* + V3.",
      "wrong": [
       {
        "a": "Has your sister tried ever Thai food",
        "why": "*ever* стоит перед V3: Has your sister ever tried…"
       },
       {
        "a": "Your sister has ever tried Thai food",
        "why": "В вопросе has ставим в начало: Has your sister…?"
       }
      ],
      "other": "Начни с Has your sister…, ever поставь перед tried."
     }
    },
    {
     "ru": "Мы знаем нашего соседа десять лет.",
     "words": [
      "We",
      "have",
      "known",
      "our",
      "neighbour",
      "for",
      "ten",
      "years"
     ],
     "extra": [
      "since"
     ],
     "extraWhy": {
      "since": "ten years — срок, а since ставят перед началом. Нужно *for*."
     },
     "answer": "We have known our neighbour for ten years.",
     "why": "Знаем до сих пор → have known; срок → *for ten years*.",
     "wrong": [
      {
       "a": "We have known for ten years our neighbour",
       "why": "Сначала кого знаем (our neighbour), потом срок: for ten years."
      }
     ],
     "other": "We have known our neighbour …, а срок с for — в конце.",
     "retry": {
      "ru": "У нас эта плита с 2019 года.",
      "words": [
       "We",
       "have",
       "had",
       "this",
       "cooker",
       "since",
       "2019"
      ],
      "extra": [
       "for"
      ],
      "extraWhy": {
       "for": "2019 — момент начала, а for ставят перед сроком. Нужно *since*."
      },
      "answer": "We have had this cooker since 2019.",
      "why": "Плита у нас до сих пор → have had; начало → *since 2019*.",
      "wrong": [
       {
        "a": "We have had since 2019 this cooker",
        "why": "Сначала что у нас (this cooker), потом since 2019."
       }
      ],
      "other": "We have had this cooker …, а since 2019 — в конце."
     }
    }
   ]
  }
 ]
};
