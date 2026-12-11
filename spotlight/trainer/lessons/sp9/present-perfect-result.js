/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-present-perfect-result",
 "grade": 9,
 "group": "10+",
 "module": "Module 1 · Celebrations",
 "topic": "Present Perfect",
 "title": "Present Perfect: результат сейчас (I've lost my ticket!)",
 "memo": {
  "rule": "Present Perfect рассказывает о прошлом действии, но смотрит *в сейчас*: важен {g:результат} или сам факт. *Когда* это случилось — неважно, время не называем.",
  "table": {
   "head": [
    "",
    "Пример",
    "А что сейчас?"
   ],
   "rows": [
    [
     "{g:Результат}\nвиден сейчас",
     "I{b:'ve lost} my invitation.\nЯ потерял приглашение.",
     "Приглашения нет — на праздник не пустят."
    ],
    [
     "{g:Результат}\nвиден сейчас",
     "Dad {b:has decorated} the tree.\nПапа нарядил ёлку.",
     "Ёлка стоит нарядная."
    ],
    [
     "{p:Время неважно}\nважно, что это было",
     "Someone {b:has taken} my mask.\nКто-то взял мою маску.",
     "Когда — не знаю, и это неважно."
    ]
   ]
  },
  "tables": [
   {
    "title": "Время назвали — это уже не Present Perfect",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:Время не названо}",
      "I{b:'ve lost} my ticket.\nЯ потерял билет (и его нет)."
     ],
     [
      "{r:Время названо}\nyesterday, last week, in 2020",
      "I {r:lost} my ticket yesterday.\nЯ потерял билет вчера. (Past Simple)"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Oh no, I lose my ticket!",
    "good": "Oh no, I've lost my ticket!",
    "why": "Потерял — и билета сейчас нет: *have lost*."
   },
   {
    "bad": "Look! Somebody break the window.",
    "good": "Look! Somebody has broken the window.",
    "why": "Результат виден сейчас — *has* + V3."
   },
   {
    "bad": "I've lost my keys yesterday.",
    "good": "I lost my keys yesterday.",
    "why": "Назвали время (yesterday) — Present Perfect нельзя."
   }
  ],
  "remember": "Спроси себя: *что сейчас?* Билета нет, торт готов, окно разбито — значит {b:have / has + V3}.",
  "note": "На русский Present Perfect обычно переводим прошедшим временем: I've lost — «я потерял». Но по-английски мы смотрим на то, что есть сейчас.",
  "examples": [
   {
    "en": "Oh no! I've lost my invitation.",
    "ru": "О нет! Я потерял приглашение."
   },
   {
    "en": "Look! Dad has decorated the tree.",
    "ru": "Смотри! Папа нарядил ёлку."
   },
   {
    "en": "Someone has eaten all the cake!",
    "ru": "Кто-то съел весь торт!"
   },
   {
    "en": "Have you heard? Anna has won the costume contest.",
    "ru": "Слышал? Анна победила в конкурсе костюмов."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что случилось — и что теперь?",
   "say": "Соедини действие с его результатом сейчас.",
   "hint": "Present Perfect: действие уже было, а результат — сейчас. Подумай, что из этого получилось.",
   "items": [
    {
     "pairs": [
      {
       "l": "I've lost my invitation.",
       "r": "I can't get into the party.",
       "why": "Приглашение потеряно — сейчас не пустят на праздник."
      },
      {
       "l": "Dad has cooked a turkey.",
       "r": "Dinner is ready.",
       "why": "Индейка приготовлена — ужин сейчас готов."
      },
      {
       "l": "Mia has broken her leg.",
       "r": "She can't dance at the ball.",
       "why": "Нога сломана — сейчас Мия не может танцевать."
      },
      {
       "l": "We've decorated the living room.",
       "r": "The room looks beautiful.",
       "why": "Комнату украсили — сейчас она красивая."
      },
      {
       "l": "Tom has missed the bus.",
       "r": "He's going to be late for the parade.",
       "why": "Автобус ушёл — Том сейчас опоздает на парад."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Someone has eaten all the sweets.",
        "r": "The bowl is empty.",
        "why": "Конфеты съели — сейчас ваза пустая."
       },
       {
        "l": "I've forgotten my costume.",
        "r": "I can't join the fancy dress parade.",
        "why": "Костюм забыт — сейчас не попасть на костюмированный парад."
       },
       {
        "l": "The band has arrived.",
        "r": "The concert can start.",
        "why": "Музыканты приехали — концерт сейчас может начаться."
       },
       {
        "l": "Max has cut his finger.",
        "r": "He needs a plaster.",
        "why": "Палец порезан — сейчас нужен пластырь."
       },
       {
        "l": "The snow has melted.",
        "r": "We can't build a snowman.",
        "why": "Снег растаял — сейчас снеговика не слепить."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "Результат виден сейчас — have / has + V3. Present Simple (eats, lose) — про то, что бывает обычно.",
   "items": [
    {
     "q": "Look! Someone ___ all the cake! The plate is empty.",
     "opts": [
      {
       "t": "has eaten",
       "ok": true,
       "why": "Тарелка пустая сейчас — результат: *has eaten*."
      },
      {
       "t": "eats",
       "why": "*eats* — Present Simple: «ест обычно». А торта нет сейчас — это результат: *has eaten*."
      },
      {
       "t": "has ate",
       "why": "*ate* — вторая форма. После has нужна третья: *eaten*."
      }
     ],
     "retry": {
      "q": "Look! The children ___ a snowman in the garden!",
      "opts": [
       {
        "t": "have built",
        "ok": true,
        "why": "Снеговик стоит сейчас — результат: *have built*."
       },
       {
        "t": "build",
        "why": "*build* — Present Simple: «строят обычно». А снеговик уже стоит — результат: *have built*."
       },
       {
        "t": "have builded",
        "why": "build — неправильный глагол: build → built → *built*."
       }
      ]
     }
    },
    {
     "q": "Oh no, I ___ my mask. I can't go to the carnival without it!",
     "opts": [
      {
       "t": "have lost",
       "ok": true,
       "why": "Маски сейчас нет — результат: *have lost*."
      },
      {
       "t": "lose",
       "why": "*lose* — Present Simple: «теряю обычно». А маски нет сейчас — результат: *have lost*."
      },
      {
       "t": "has lost",
       "why": "С I — *have*, не has."
      }
     ],
     "retry": {
      "q": "I can't open the door — I ___ my keys at school!",
      "opts": [
       {
        "t": "have left",
        "ok": true,
        "why": "Ключей сейчас нет с собой — результат: *have left*."
       },
       {
        "t": "leave",
        "why": "*leave* — Present Simple: «оставляю обычно». А ключей нет сейчас — результат: *have left*."
       },
       {
        "t": "has left",
        "why": "С I — *have*, не has."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол из скобок в Present Perfect. Сокращения тоже засчитаем.",
   "hint": "have / has + V3. he / she / it, someone — *has*; I / you / we / they — *have*.",
   "items": [
    {
     "q": "The guests ___ (arrive). Let's start the party!",
     "answers": [
      "have arrived",
      "'ve arrived"
     ],
     "why": "Гости уже пришли и сейчас здесь: *have arrived*.",
     "wrong": [
      {
       "a": [
        "arrive"
       ],
       "why": "*arrive* — Present Simple, «приходят обычно». А гости уже здесь — результат: *have arrived*."
      },
      {
       "a": [
        "has arrived"
       ],
       "why": "guests — они (they) → *have*."
      },
      {
       "a": [
        "have arrive"
       ],
       "why": "После have — третья форма: *arrived*."
      }
     ],
     "other": "Нужно: have arrived.",
     "retry": {
      "q": "The fireworks ___ (start)! Look at the sky!",
      "answers": [
       "have started",
       "'ve started"
      ],
      "why": "Салют уже начался и идёт сейчас: *have started*.",
      "wrong": [
       {
        "a": [
         "start"
        ],
        "why": "*start* — Present Simple, «начинаются обычно». А салют уже начался — результат: *have started*."
       },
       {
        "a": [
         "has started"
        ],
        "why": "fireworks — их много (they) → *have*."
       },
       {
        "a": [
         "have start"
        ],
        "why": "После have — третья форма: *started*."
       }
      ],
      "other": "Нужно: have started."
     }
    },
    {
     "q": "Sorry, I can't come to the party — I ___ (break) my arm.",
     "answers": [
      "have broken",
      "'ve broken"
     ],
     "why": "Рука сломана сейчас — поэтому не приду: *have broken*.",
     "wrong": [
      {
       "a": [
        "have broke"
       ],
       "why": "*broke* — вторая форма. После have нужна третья: *broken*."
      },
      {
       "a": [
        "has broken"
       ],
       "why": "С I — *have*."
      },
      {
       "a": [
        "break"
       ],
       "why": "*break* — Present Simple. А рука уже сломана — результат: *have broken*."
      }
     ],
     "other": "Нужно: have broken.",
     "retry": {
      "q": "Emma can't dance tonight — she ___ (hurt) her foot.",
      "answers": [
       "has hurt",
       "'s hurt"
      ],
      "why": "Нога болит сейчас — поэтому не может танцевать: *has hurt*. hurt — hurt — hurt.",
      "wrong": [
       {
        "a": [
         "have hurt"
        ],
        "why": "she → *has*."
       },
       {
        "a": [
         "has hurted"
        ],
        "why": "hurt — неправильный глагол, все формы одинаковые: hurt → hurt → *hurt*."
       }
      ],
      "other": "Нужно: has hurt."
     }
    },
    {
     "q": "Someone ___ (take) my umbrella! I don't know who.",
     "answers": [
      "has taken",
      "'s taken"
     ],
     "why": "Кто и когда — неизвестно, важно, что зонта нет: *has taken*.",
     "wrong": [
      {
       "a": [
        "has took"
       ],
       "why": "*took* — вторая форма. После has нужна третья: *taken*."
      },
      {
       "a": [
        "have taken"
       ],
       "why": "someone — один человек → *has*."
      },
      {
       "a": [
        "has taked"
       ],
       "why": "take — неправильный глагол: take → took → *taken*."
      }
     ],
     "other": "Нужно: has taken.",
     "retry": {
      "q": "Somebody ___ (leave) a present on our doorstep!",
      "answers": [
       "has left",
       "'s left"
      ],
      "why": "Кто и когда — неизвестно, важно, что подарок лежит: *has left*.",
      "wrong": [
       {
        "a": [
         "has leaved"
        ],
        "why": "leave — неправильный глагол: leave → left → *left*."
       },
       {
        "a": [
         "have left"
        ],
        "why": "somebody — один человек → *has*."
       }
      ],
      "other": "Нужно: has left."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "А что сейчас?",
   "hint": "Present Perfect — смотрим на результат сейчас. Когда это случилось, неважно.",
   "items": [
    {
     "q": "Прочитай предложение. Верно ли то, что сказано после стрелки?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "«I've lost my phone.» → Телефона у меня сейчас нет.",
       "ok": true,
       "why": "Потерял — и сейчас его нет. Это и есть результат.",
       "brief": "Да, телефона нет."
      },
      {
       "s": "«Dad has fixed the lights.» → Гирлянда сейчас не работает.",
       "ok": false,
       "why": "Папа починил гирлянду — сейчас она *работает*.",
       "brief": "Нет — работает."
      },
      {
       "s": "«The guests have left.» → Гости сейчас здесь.",
       "ok": false,
       "why": "Гости ушли — сейчас их *нет*.",
       "brief": "Нет — гостей нет."
      },
      {
       "s": "«Someone has opened the window.» → Важно, во сколько его открыли.",
       "ok": false,
       "why": "Время в Present Perfect неважно — важно, что окно открыто сейчас.",
       "brief": "Нет — время неважно."
      },
      {
       "s": "«Mum has made a cake.» → Торт сейчас есть.",
       "ok": true,
       "why": "Мама испекла торт — и он есть сейчас.",
       "brief": "Да, торт есть."
      }
     ],
     "why": "Present Perfect: прошлое действие — результат сейчас. Время не называем и не важно.",
     "retry": {
      "q": "Прочитай предложение. Верно ли то, что сказано после стрелки?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "«We've sold all the tickets.» → Билетов больше нет.",
        "ok": true,
        "why": "Все билеты проданы — сейчас их нет.",
        "brief": "Да, билетов нет."
       },
       {
        "s": "«Jack has cut his hair.» → У Джека, как и раньше, длинные волосы.",
        "ok": false,
        "why": "Джек подстригся — сейчас волосы *короче*.",
        "brief": "Нет — он подстригся."
       },
       {
        "s": "«The snow has melted.» → Снега сейчас нет.",
        "ok": true,
        "why": "Снег растаял — и сейчас его нет.",
        "brief": "Да, снега нет."
       },
       {
        "s": "«The bride has arrived.» → Невесты ещё нет.",
        "ok": false,
        "why": "Невеста приехала — сейчас она *здесь*.",
        "brief": "Нет — она здесь."
       },
       {
        "s": "«Someone has eaten my sandwich.» → Важно, во сколько его съели.",
        "ok": false,
        "why": "Время в Present Perfect неважно — важно, что бутерброда нет.",
        "brief": "Нет — время неважно."
       }
      ],
      "why": "Present Perfect: прошлое действие — результат сейчас. Время не называем и не важно."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Опаздываем на вечеринку!",
   "hint": "Результат сейчас — have / has + V3. Present Simple (lose, starts) — про то, что бывает обычно.",
   "items": [
    {
     "names": [
      "Chloe",
      "Ryan"
     ],
     "scene": "Хлоя звонит Райану: они опаздывают на вечеринку.",
     "lines": [
      {
       "who": 0,
       "t": "Ryan, we're late! Where are you?"
      },
      {
       "who": 1,
       "t": "I'm still at home. I ___ my invitation and I can't find it!",
       "opts": [
        {
         "t": "'ve lost",
         "ok": true,
         "why": "Приглашения сейчас нет — результат: *I've lost*."
        },
        {
         "t": "lose",
         "why": "*I lose* — «я обычно теряю». А приглашения нет сейчас — результат: *I've lost*."
        },
        {
         "t": "'ve losed",
         "why": "lose — неправильный глагол: lose → lost → *lost*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Don't worry, I've got mine. Is your brother coming?"
      },
      {
       "who": 1,
       "t": "No, he can't. He ___ a cold.",
       "opts": [
        {
         "t": "has caught",
         "ok": true,
         "why": "Он простужен сейчас — результат: *has caught*. catch → caught → caught."
        },
        {
         "t": "has catched",
         "why": "catch — неправильный глагол: catch → caught → *caught*."
        },
        {
         "t": "catches",
         "why": "*catches* — «обычно простужается». А он болен сейчас — результат: *has caught*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Poor thing! OK, hurry up — the party ___!",
       "opts": [
        {
         "t": "has started",
         "ok": true,
         "why": "Праздник уже начался и идёт сейчас: *has started*."
        },
        {
         "t": "have started",
         "why": "party — одна (it) → *has*."
        },
        {
         "t": "starts",
         "why": "*starts* — «начинается обычно, по расписанию». А праздник уже идёт — результат: *has started*."
        }
       ]
      }
     ],
     "why": "I've lost, he has caught, the party has started — во всех трёх важен результат сейчас.",
     "retry": {
      "names": [
       "Zoe",
       "Liam"
      ],
      "scene": "Зои и Лиам на городском празднике.",
      "lines": [
       {
        "who": 1,
        "t": "Zoe, what's wrong? You look upset."
       },
       {
        "who": 0,
        "t": "Somebody ___ my bag! My phone is in it.",
        "opts": [
         {
          "t": "has taken",
          "ok": true,
          "why": "Сумки сейчас нет — результат: *has taken*."
         },
         {
          "t": "takes",
          "why": "*takes* — «берёт обычно». А сумки нет сейчас — результат: *has taken*."
         },
         {
          "t": "have taken",
          "why": "somebody — один человек → *has*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh no! Let's tell the police officer over there."
       },
       {
        "who": 0,
        "t": "Wait... look! He ___ it!",
        "opts": [
         {
          "t": "has found",
          "ok": true,
          "why": "Сумка снова у полицейского сейчас — результат: *has found*."
         },
         {
          "t": "has finded",
          "why": "find — неправильный глагол: find → found → *found*."
         },
         {
          "t": "finds",
          "why": "*finds* — «находит обычно». А сумка уже нашлась — результат: *has found*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Brilliant! And look — Mum ___ us some hot chocolate.",
        "opts": [
         {
          "t": "has bought",
          "ok": true,
          "why": "Какао уже у мамы в руках — результат: *has bought*."
         },
         {
          "t": "have bought",
          "why": "Mum — она (she) → *has*."
         },
         {
          "t": "buys",
          "why": "*buys* — «покупает обычно». А какао уже куплено — результат: *has bought*."
         }
        ]
       }
      ],
      "why": "has taken, has found, has bought — во всех трёх важен результат сейчас."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Есть или нет?",
   "say": "Подумай, что получилось сейчас, и разложи предложения.",
   "hint": "Present Perfect — это результат сейчас. Потеряли, съели, ушли — чего-то нет. Купили, испекли, починили — что-то есть.",
   "items": [
    {
     "cols": [
      "Сейчас чего-то *нет*",
      "Сейчас что-то *есть* / готово"
     ],
     "cards": [
      {
       "t": "I've lost my ticket.",
       "c": 0,
       "why": "Билет потерян — сейчас его *нет*."
      },
      {
       "t": "Mum has made a cake.",
       "c": 1,
       "why": "Торт испекли — сейчас он *есть*."
      },
      {
       "t": "The children have eaten all the sweets.",
       "c": 0,
       "why": "Конфеты съели — сейчас их *нет*."
      },
      {
       "t": "We've bought the balloons.",
       "c": 1,
       "why": "Шары купили — сейчас они *есть*."
      },
      {
       "t": "Someone has taken my umbrella.",
       "c": 0,
       "why": "Зонт взяли — сейчас его *нет*."
      },
      {
       "t": "Dad has repaired the speakers.",
       "c": 1,
       "why": "Колонки починили — сейчас они *работают*."
      }
     ],
     "why": "lost, eaten, taken — чего-то нет; made, bought, repaired — что-то есть или готово.",
     "retry": {
      "cols": [
       "Сейчас чего-то *нет*",
       "Сейчас что-то *есть* / готово"
      ],
      "cards": [
       {
        "t": "The guests have left.",
        "c": 0,
        "why": "Гости ушли — сейчас их *нет*."
       },
       {
        "t": "Gran has knitted me a scarf.",
        "c": 1,
        "why": "Шарф связан — сейчас он *есть*."
       },
       {
        "t": "We've spent all our money.",
        "c": 0,
        "why": "Деньги потрачены — сейчас их *нет*."
       },
       {
        "t": "I've finished my costume.",
        "c": 1,
        "why": "Костюм доделан — сейчас он *готов*."
       },
       {
        "t": "The snow has melted.",
        "c": 0,
        "why": "Снег растаял — сейчас его *нет*."
       },
       {
        "t": "Tom has put up the decorations.",
        "c": 1,
        "why": "Украшения повесили — сейчас они *есть*."
       }
      ],
      "why": "left, spent, melted — чего-то нет; knitted, finished, put up — что-то есть или готово."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди результат",
   "hint": "Present Perfect — have / has + V3. Нажимай на третью форму, которая стоит после have / has.",
   "items": [
    {
     "task": "Нажми на глаголы в Present Perfect (третью форму после have / has).",
     "text": "Our street looks amazing! The neighbours have hung lights on every house. Someone has built a big snowman next to the gate. I love it here in winter. We have finished the decorations, so the party can start.",
     "ok": [
      7,
      14,
      30
     ],
     "notes": {
      "2": "*looks* — Present Simple: «выглядит» сейчас.",
      "23": "*love* — Present Simple: «люблю» вообще.",
      "37": "*start* — после can стоит обычная форма глагола."
     },
     "why": "have hung, has built, have finished — действия уже были, а результат виден сейчас.",
     "retry": {
      "task": "Нажми на глаголы в Present Perfect (третью форму после have / has).",
      "text": "Oh no, what a mess! The dog has knocked over the Christmas tree. It has broken three decorations. Dad is angry, and Mum has hidden the dog in the kitchen.",
      "ok": [
       8,
       15,
       24
      ],
      "notes": {
       "19": "*is* — Present Simple: папа «злится» сейчас. Это не третья форма.",
       "4": "*mess* — «беспорядок», это не глагол."
      },
      "why": "has knocked over, has broken, has hidden — действия уже были, а результат виден сейчас."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Present Perfect: has — he / she / it, have — остальные; после них — третья форма.",
   "items": [
    {
     "s": "I've lose my invitation, so I can't go in.",
     "bad": 1,
     "fix": [
      "lost"
     ],
     "why": "После I've (= I have) — третья форма: lose → lost → *lost*.",
     "wrong": [
      {
       "a": [
        "losed"
       ],
       "why": "lose — неправильный глагол: lose → lost → *lost*."
      },
      {
       "a": [
        "loose"
       ],
       "why": "*loose* — это «свободный, болтающийся». Потерять: lose → *lost*."
      }
     ],
     "pick": {
      "0": "*I've* = I have — верно."
     },
     "retry": {
      "s": "Look, Dad has bake a cake for us!",
      "bad": 3,
      "fix": [
       "baked"
      ],
      "why": "После has — третья форма: *baked*.",
      "wrong": [
       {
        "a": [
         "bakes"
        ],
        "why": "После has — третья форма: *baked*."
       }
      ],
      "pick": {
       "2": "*has* — верно: Dad — он (he)."
      }
     }
    },
    {
     "s": "Look! It have snowed!",
     "bad": 2,
     "fix": [
      "has"
     ],
     "why": "It → *has*: It *has* snowed — и всё вокруг белое.",
     "wrong": [
      {
       "a": [
        "had"
       ],
       "why": "*had* — прошедшее время. Present Perfect с it — *has*."
      }
     ],
     "pick": {
      "3": "*snowed* — верно: snow → +ed."
     },
     "retry": {
      "s": "Hooray! The postman have brought a parcel for me!",
      "bad": 3,
      "fix": [
       "has"
      ],
      "why": "The postman — он (he) → *has*: The postman *has* brought…",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "*had* — прошедшее время. Present Perfect с he — *has*."
       }
      ],
      "pick": {
       "4": "*brought* — верно: bring → brought → brought."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Что произошло?",
   "say": "Прочитай, что было и что сейчас, и напиши предложение в Present Perfect. Сокращения тоже засчитаем.",
   "hint": "have / has + V3. Время не называй — важен результат сейчас.",
   "items": [
    {
     "src": "Tom had a ticket. Now he hasn't got it. (lose)",
     "task": "Present Perfect: Tom … his ticket.",
     "answers": [
      "Tom has lost his ticket.",
      "Tom's lost his ticket."
     ],
     "why": "Билета сейчас нет — результат: Tom *has lost* his ticket.",
     "wrong": [
      {
       "a": [
        "Tom lost his ticket."
       ],
       "why": "Это Past Simple — просто событие в прошлом. Нужен Present Perfect: *has lost*."
      },
      {
       "a": [
        "Tom have lost his ticket."
       ],
       "why": "Tom — он (he) → *has*."
      },
      {
       "a": [
        "Tom has losed his ticket."
       ],
       "why": "lose → lost → *lost*."
      }
     ],
     "other": "Нужно: Tom has lost his ticket.",
     "retry": {
      "src": "Lily's arm was fine this morning. Now it's in plaster. (break)",
      "task": "Present Perfect: Lily … her arm.",
      "answers": [
       "Lily has broken her arm.",
       "Lily's broken her arm."
      ],
      "why": "Рука в гипсе сейчас — результат: Lily *has broken* her arm.",
      "wrong": [
       {
        "a": [
         "Lily broke her arm."
        ],
        "why": "Это Past Simple — просто событие в прошлом. Нужен Present Perfect: *has broken*."
       },
       {
        "a": [
         "Lily has broke her arm."
        ],
        "why": "*broke* — вторая форма. Нужна третья: *broken*."
       },
       {
        "a": [
         "Lily have broken her arm."
        ],
        "why": "Lily — она (she) → *has*."
       }
      ],
      "other": "Нужно: Lily has broken her arm."
     }
    },
    {
     "src": "The table was empty. Now there's a big cake on it. (Mum / bake)",
     "task": "Present Perfect: Mum … a big cake.",
     "answers": [
      "Mum has baked a big cake.",
      "Mum's baked a big cake."
     ],
     "why": "Торт стоит на столе сейчас — результат: Mum *has baked* a big cake.",
     "wrong": [
      {
       "a": [
        "Mum have baked a big cake."
       ],
       "why": "Mum — она (she) → *has*."
      },
      {
       "a": [
        "Mum has bake a big cake."
       ],
       "why": "После has — третья форма: *baked*."
      },
      {
       "a": [
        "Mum baked a big cake."
       ],
       "why": "Это Past Simple. Нужен Present Perfect: *has baked*."
      }
     ],
     "other": "Нужно: Mum has baked a big cake.",
     "retry": {
      "src": "The tree had no lights. Now it's shining with lights. (we / decorate)",
      "task": "Present Perfect: We … the tree.",
      "answers": [
       "We have decorated the tree.",
       "We've decorated the tree."
      ],
      "why": "Ёлка сияет сейчас — результат: We *have decorated* the tree.",
      "wrong": [
       {
        "a": [
         "We has decorated the tree."
        ],
        "why": "С we — *have*."
       },
       {
        "a": [
         "We have decorate the tree."
        ],
        "why": "После have — третья форма: *decorated*."
       },
       {
        "a": [
         "We decorated the tree."
        ],
        "why": "Это Past Simple. Нужен Present Perfect: *have decorated*."
       }
      ],
      "other": "Нужно: We have decorated the tree."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Кто + have / has + третья форма + остальное.",
   "items": [
    {
     "ru": "Кто-то съел мой кусок торта!",
     "words": [
      "Someone",
      "has",
      "eaten",
      "my",
      "piece",
      "of",
      "cake!"
     ],
     "extra": [
      "ate"
     ],
     "answer": "Someone has eaten my piece of cake!",
     "why": "Торта нет сейчас: Someone *has eaten* my piece of cake!",
     "extraWhy": {
      "ate": "*ate* — вторая форма. После has нужна третья: *eaten*."
     },
     "other": "Начни с Someone has …",
     "retry": {
      "ru": "Гости ушли домой.",
      "words": [
       "The",
       "guests",
       "have",
       "gone",
       "home."
      ],
      "extra": [
       "went"
      ],
      "answer": "The guests have gone home.",
      "why": "Гостей сейчас нет: The guests *have gone* home.",
      "extraWhy": {
       "went": "*went* — вторая форма. После have нужна третья: *gone*."
      },
      "other": "Начни с The guests have …"
     }
    },
    {
     "ru": "Смотри! Папа починил гирлянду.",
     "words": [
      "Look!",
      "Dad",
      "has",
      "fixed",
      "the",
      "fairy",
      "lights."
     ],
     "extra": [
      "have"
     ],
     "answer": "Look! Dad has fixed the fairy lights.",
     "why": "Гирлянда работает сейчас: Dad *has fixed* the fairy lights.",
     "extraWhy": {
      "have": "Dad — он (he) → нужен *has*, а не have."
     },
     "other": "Начни с Look! Dad has …",
     "retry": {
      "ru": "О нет! Я забыл свой костюм.",
      "words": [
       "Oh",
       "no!",
       "I've",
       "forgotten",
       "my",
       "costume."
      ],
      "extra": [
       "forgot"
      ],
      "answer": "Oh no! I've forgotten my costume.",
      "why": "Костюма сейчас нет с собой: I*'ve forgotten* my costume.",
      "extraWhy": {
       "forgot": "*forgot* — вторая форма. После I've нужна третья: *forgotten*."
      },
      "other": "Начни с Oh no! I've …"
     }
    }
   ]
  }
 ]
};
