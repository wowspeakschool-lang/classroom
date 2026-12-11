/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-present-perfect-result",
 "grade": 10,
 "group": "10+",
 "module": "Module 1 · Strong ties",
 "topic": "Present Perfect",
 "title": "Present Perfect: результат сейчас — I've lost my key",
 "video": "10+/10+/13+/Present tenses (review) + character and relationships/Present tenses (review) + character and relationships.mp4",
 "memo": {
  "rule": "Present Perfect (have / has + V3) показывает: действие *уже произошло*, и его *результат виден сейчас*. Когда именно это было — неважно, время не называем.",
  "table": {
   "title": "Что сделано → что сейчас",
   "head": [
    "Present Perfect",
    "Результат сейчас"
   ],
   "rows": [
    [
     "I{b:'ve lost} my key.\nЯ потерял ключ.",
     "{g:I can't get into the house.}\nНе могу попасть домой."
    ],
    [
     "Tom {b:has broken} his leg.\nТом сломал ногу.",
     "{g:He can't play football.}\nОн не может играть в футбол."
    ],
    [
     "Mia {b:has dyed} her hair.\nМия покрасила волосы.",
     "{g:It's pink now.}\nТеперь они розовые."
    ],
    [
     "We{b:'ve missed} the bus.\nМы опоздали на автобус.",
     "{g:We have to walk.}\nПридётся идти пешком."
    ]
   ]
  },
  "tables": [
   {
    "title": "Как строится",
    "head": [
     "Кто",
     "Форма"
    ],
    "rows": [
     [
      "I, you, we, they",
      "{b:have} ('ve) + V3"
     ],
     [
      "he, she, it",
      "{b:has} ('s) + V3"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Look! I've cleaned my trainers yesterday.",
    "good": "Look! I've cleaned my trainers.",
    "why": "Важен результат — время (yesterday) не называем."
   },
   {
    "bad": "Oh no, Max has broke the vase!",
    "good": "Oh no, Max has broken the vase!",
    "why": "После has — третья форма: break — broke — *broken*."
   },
   {
    "bad": "My friends has arrived.",
    "good": "My friends have arrived.",
    "why": "friends — они: *have*."
   }
  ],
  "remember": "Видишь результат *сейчас* (ключа нет, нога в гипсе, волосы розовые) — объясняй его через {b:have / has} + V3.",
  "note": "Русский перевод — обычно прошедшее время совершенного вида: потерял, сломал, покрасила. Но по-английски это Present Perfect, потому что важно то, что сейчас.",
  "examples": [
   {
    "en": "Oh no! I've left my bag on the bus!",
    "ru": "О нет! Я оставил сумку в автобусе! (и сейчас её у меня нет)"
   },
   {
    "en": "Hooray! We've won the match!",
    "ru": "Ура! Мы выиграли матч!"
   },
   {
    "en": "Jess has grown five centimetres. She's taller than me now.",
    "ru": "Джесс выросла на пять сантиметров. Теперь она выше меня."
   },
   {
    "en": "Somebody has eaten my sandwich!",
    "ru": "Кто-то съел мой бутерброд!"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что было и что теперь",
   "say": "Соедини: что произошло — и какой от этого результат сейчас.",
   "hint": "Подумай, к чему привело действие. Например, потерял ключ — не может попасть домой.",
   "items": [
    {
     "pairs": [
      {
       "l": "I've lost my key.",
       "r": "I can't get into the house.",
       "why": "Ключа нет — домой не попасть."
      },
      {
       "l": "Tom has broken his leg.",
       "r": "He can't play in the match.",
       "why": "Нога сломана — играть нельзя."
      },
      {
       "l": "Mia has dyed her hair.",
       "r": "It's bright pink now.",
       "why": "Покрасила — теперь волосы розовые."
      },
      {
       "l": "We've missed the last bus.",
       "r": "We have to walk home.",
       "why": "Автобус ушёл — идём пешком."
      },
      {
       "l": "Dad has washed the car.",
       "r": "It looks like new.",
       "why": "Помыл — машина как новая."
      },
      {
       "l": "Ella has made a new friend.",
       "r": "She isn't lonely any more.",
       "why": "Появился друг — больше не одиноко."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I've forgotten my homework.",
        "r": "The teacher is angry with me.",
        "why": "Забыл домашку — учитель сердится."
       },
       {
        "l": "Jack has grown a lot.",
        "r": "His old jeans are too short.",
        "why": "Вырос — джинсы коротки."
       },
       {
        "l": "They've moved to London.",
        "r": "Their old house is empty.",
        "why": "Переехали — старый дом пустой."
       },
       {
        "l": "Sue has lost her glasses.",
        "r": "She can't read the board.",
        "why": "Нет очков — не видно доску."
       },
       {
        "l": "We've eaten all the cake.",
        "r": "There's nothing left for Dad.",
        "why": "Всё съели — папе не осталось."
       },
       {
        "l": "Ben has fallen out with his best friend.",
        "r": "They aren't speaking to each other.",
        "why": "Поссорились — не разговаривают."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Объясни, что случилось",
   "hint": "Результат виден сейчас — объясняем его через have / has + V3.",
   "items": [
    {
     "q": "Why can't you open the door? — I ___ my key.",
     "opts": [
      {
       "t": "have lost",
       "ok": true,
       "why": "Ключ потерян, и поэтому сейчас дверь не открыть — результат: *have lost*."
      },
      {
       "t": "lose",
       "why": "*I lose* — «я обычно теряю». А здесь объясняем, почему сейчас не открыть дверь: *have lost*."
      },
      {
       "t": "am losing",
       "why": "*am losing* — «теряю прямо сейчас». А ключ уже потерян: *have lost*."
      }
     ],
     "retry": {
      "q": "Why are you walking like that? — I ___ my ankle.",
      "opts": [
       {
        "t": "have hurt",
        "ok": true,
        "why": "Лодыжка повреждена, и сейчас больно идти — результат: *have hurt*."
       },
       {
        "t": "am hurting",
        "why": "*am hurting* здесь не подходит: травма уже случилась, результат виден сейчас — *have hurt*."
       },
       {
        "t": "hurts",
        "why": "После *I* окончание -s не ставят, и нужно объяснить результат: *have hurt*."
       }
      ]
     }
    },
    {
     "q": "Look! Somebody ___ the window. There's glass everywhere.",
     "opts": [
      {
       "t": "has broken",
       "ok": true,
       "why": "Окно уже разбито, и стекло лежит сейчас — результат: *has broken*. somebody — has."
      },
      {
       "t": "have broken",
       "why": "*somebody* — «кто-то», один: нужно *has*."
      },
      {
       "t": "breaks",
       "why": "*breaks* — «разбивает обычно». А здесь видно то, что уже случилось: *has broken*."
      }
     ],
     "retry": {
      "q": "Wow, your room looks different! — Yes, I ___ the walls blue.",
      "opts": [
       {
        "t": "have painted",
        "ok": true,
        "why": "Стены уже покрашены, комната выглядит иначе — результат: *have painted*."
       },
       {
        "t": "paint",
        "why": "*I paint* — «я обычно крашу». А здесь объясняем, почему комната выглядит иначе: *have painted*."
       },
       {
        "t": "has painted",
        "why": "С *I* — *have*, не has."
       }
      ]
     }
    },
    {
     "q": "Kate can't come to the party. She ___ a bad cold.",
     "opts": [
      {
       "t": "has caught",
       "ok": true,
       "why": "Простудилась — и поэтому сейчас не может прийти: *has caught*. catch — caught — caught."
      },
      {
       "t": "has catched",
       "why": "catch — неправильный глагол: caught — *caught*."
      },
      {
       "t": "catches",
       "why": "*catches* — «обычно простужается». А здесь причина того, что она не придёт сейчас: *has caught*."
      }
     ],
     "retry": {
      "q": "Oliver can't go online. He ___ his password.",
      "opts": [
       {
        "t": "has forgotten",
        "ok": true,
        "why": "Забыл пароль — и сейчас не может войти: *has forgotten*. forget — forgot — forgotten."
       },
       {
        "t": "has forgot",
        "why": "После has — третья форма: forget — forgot — *forgotten*."
       },
       {
        "t": "forgets",
        "why": "*forgets* — «обычно забывает». А здесь причина того, что сейчас он не может войти: *has forgotten*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Что верно сейчас?",
   "say": "Прочитай, что говорит герой, и реши, верно ли каждое утверждение.",
   "hint": "Present Perfect говорит о результате сейчас. А вот когда это произошло — не говорит.",
   "items": [
    {
     "q": "*Ann:* «I've lost my phone, and I've missed the bus. But I've found a pound in my pocket!» Верно ли это?",
     "rows": [
      {
       "s": "Ann has her phone with her now.",
       "ok": false,
       "why": "*I've lost my phone* — телефон потерян, сейчас его у неё нет.",
       "brief": "Телефона сейчас нет."
      },
      {
       "s": "Ann is not on the bus.",
       "ok": true,
       "why": "*I've missed the bus* — автобус ушёл без неё.",
       "brief": "Опоздала — не в автобусе."
      },
      {
       "s": "Ann has a pound now.",
       "ok": true,
       "why": "*I've found a pound* — фунт найден, теперь он у неё.",
       "brief": "Нашла — фунт у неё."
      },
      {
       "s": "Ann is looking for a pound.",
       "ok": false,
       "why": "Она его уже *нашла* (have found) — искать не нужно.",
       "brief": "Уже нашла."
      },
      {
       "s": "We know when Ann lost her phone.",
       "ok": false,
       "why": "Present Perfect не называет время: важен результат, а не когда.",
       "brief": "Время не названо."
      }
     ],
     "why": "Present Perfect показывает результат сейчас: телефона нет, автобус ушёл, фунт у неё. Время не называется.",
     "retry": {
      "q": "*Max:* «We've painted the kitchen, and Dad has fixed the old lamp. But my little sister has broken a cup!» Верно ли это?",
      "rows": [
       {
        "s": "The kitchen looks different now.",
        "ok": true,
        "why": "*We've painted the kitchen* — кухня покрашена, она выглядит иначе.",
        "brief": "Покрасили — выглядит иначе."
       },
       {
        "s": "The old lamp works now.",
        "ok": true,
        "why": "*Dad has fixed the lamp* — лампа починена, работает.",
        "brief": "Починил — работает."
       },
       {
        "s": "The cup is fine.",
        "ok": false,
        "why": "*has broken a cup* — чашка разбита.",
        "brief": "Чашка разбита."
       },
       {
        "s": "Max says when they painted the kitchen.",
        "ok": false,
        "why": "Время не названо: Present Perfect говорит о результате.",
        "brief": "Время не названо."
       },
       {
        "s": "The family is going to paint the kitchen.",
        "ok": false,
        "why": "Кухня *уже* покрашена (have painted) — это не план.",
        "brief": "Уже покрасили."
       }
      ],
      "why": "Present Perfect: кухня покрашена, лампа работает, чашка разбита — всё это результат сейчас. Время не называется."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Present Perfect. Сокращения ('ve, 's) тоже засчитаем.",
   "hint": "I, you, we, they — have; he, she, it — has. Потом третья форма глагола.",
   "items": [
    {
     "q": "Oh no! I ___ (leave) my bag on the bus!",
     "answers": [
      "have left",
      "'ve left"
     ],
     "why": "Сумка осталась в автобусе — её нет сейчас: *have left*. leave — left — left.",
     "wrong": [
      {
       "a": [
        "has left"
       ],
       "why": "С *I* — *have*."
      },
      {
       "a": [
        "have leaved",
        "have leave"
       ],
       "why": "leave — неправильный глагол: *left*."
      },
      {
       "a": [
        "left"
       ],
       "why": "Нужен Present Perfect: *have left*."
      }
     ],
     "other": "Нужно have + V3 от leave.",
     "retry": {
      "q": "Hooray! We ___ (win) the match!",
      "answers": [
       "have won",
       "'ve won"
      ],
      "why": "Победа уже есть, радуемся сейчас: *have won*. win — won — won.",
      "wrong": [
       {
        "a": [
         "has won"
        ],
        "why": "С *we* — *have*."
       },
       {
        "a": [
         "have winned",
         "have win"
        ],
        "why": "win — неправильный глагол: *won*."
       },
       {
        "a": [
         "won"
        ],
        "why": "Нужен Present Perfect: *have won*."
       }
      ],
      "other": "Нужно have + V3 от win."
     }
    },
    {
     "q": "Look at Sam's face! He ___ (fall) off his bike.",
     "answers": [
      "has fallen",
      "'s fallen"
     ],
     "why": "Синяки видны сейчас — результат падения: *has fallen*. fall — fell — fallen.",
     "wrong": [
      {
       "a": [
        "has fell",
        "has falled"
       ],
       "why": "fall — fell — *fallen*: после has — третья форма."
      },
      {
       "a": [
        "have fallen"
       ],
       "why": "*He* — он: нужно *has*."
      },
      {
       "a": [
        "fell"
       ],
       "why": "Нужен Present Perfect: *has fallen*."
      }
     ],
     "other": "Нужно has + V3 от fall.",
     "retry": {
      "q": "Lisa can't call you. Her phone ___ (break).",
      "answers": [
       "has broken",
       "'s broken"
      ],
      "why": "Телефон сломан сейчас, поэтому она не может позвонить: *has broken*.",
      "wrong": [
       {
        "a": [
         "has broke",
         "has breaked"
        ],
        "why": "break — broke — *broken*: после has — третья форма."
       },
       {
        "a": [
         "have broken"
        ],
        "why": "*Her phone* — он (it): нужно *has*."
       },
       {
        "a": [
         "broke"
        ],
        "why": "Нужен Present Perfect: *has broken*."
       }
      ],
      "other": "Нужно has + V3 от break."
     }
    },
    {
     "q": "My parents ___ (buy) a dog, so now we go for walks every day.",
     "answers": [
      "have bought",
      "'ve bought"
     ],
     "why": "Собака уже есть, и поэтому теперь мы гуляем: *have bought*.",
     "wrong": [
      {
       "a": [
        "has bought"
       ],
       "why": "*My parents* — они: *have*."
      },
      {
       "a": [
        "have buyed",
        "have brought"
       ],
       "why": "buy — bought — *bought* (brought — от bring)."
      },
      {
       "a": [
        "bought"
       ],
       "why": "Нужен Present Perfect: *have bought*."
      }
     ],
     "other": "Нужно have + V3 от buy.",
     "retry": {
      "q": "Jack ___ (cut) his finger. It's bleeding.",
      "answers": [
       "has cut",
       "'s cut"
      ],
      "why": "Палец порезан, кровь идёт сейчас: *has cut*. cut — cut — cut.",
      "wrong": [
       {
        "a": [
         "has cutted"
        ],
        "why": "cut — неправильный глагол, все формы одинаковые: *cut*."
       },
       {
        "a": [
         "have cut"
        ],
        "why": "*Jack* — он: нужно *has*."
       },
       {
        "a": [
         "cut"
        ],
        "why": "Нужен Present Perfect: *has cut*."
       }
      ],
      "other": "Нужно has + V3 от cut."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Ты так изменилась!",
   "hint": "Видишь перемену сейчас — объясняй её через have / has + V3.",
   "items": [
    {
     "names": [
      "Amy",
      "Jess"
     ],
     "scene": "Эми не видела подругу всё лето и замечает в ней перемены.",
     "lines": [
      {
       "who": 0,
       "t": "Jess! You look so different!"
      },
      {
       "who": 1,
       "t": "Do I? Well, I ___ my hair.",
       "opts": [
        {
         "t": "have cut",
         "ok": true,
         "why": "Волосы короче сейчас — результат: *have cut*."
        },
        {
         "t": "am cutting",
         "why": "*am cutting* — «стригу прямо сейчас». А стрижка уже сделана: *have cut*."
        },
        {
         "t": "have cutted",
         "why": "cut — неправильный глагол: *cut*."
        }
       ]
      },
      {
       "who": 0,
       "t": "It looks great! And you're taller!"
      },
      {
       "who": 1,
       "t": "Yes, I ___ five centimetres!",
       "opts": [
        {
         "t": "have grown",
         "ok": true,
         "why": "Выросла — и теперь выше: *have grown*. grow — grew — grown."
        },
        {
         "t": "have grew",
         "why": "После have — третья форма: *grown*."
        },
        {
         "t": "has grown",
         "why": "С *I* — *have*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wow! And how's your brother?"
      },
      {
       "who": 1,
       "t": "He ___ to university in Edinburgh, so the house is very quiet now.",
       "opts": [
        {
         "t": "has gone",
         "ok": true,
         "why": "Уехал — и сейчас его нет дома: *has gone*. go — went — gone."
        },
        {
         "t": "has went",
         "why": "*went* — вторая форма. После has — *gone*."
        },
        {
         "t": "goes",
         "why": "*goes* — «ходит обычно». А брат уехал, и дома тихо: *has gone*."
        }
       ]
      },
      {
       "who": 1,
       "t": "But we ___ a kitten, so I'm not lonely!",
       "opts": [
        {
         "t": "have adopted",
         "ok": true,
         "why": "Котёнок уже живёт у них — результат: *have adopted*."
        },
        {
         "t": "has adopted",
         "why": "С *we* — *have*."
        },
        {
         "t": "have adopt",
         "why": "После have — третья форма: *adopted*."
        }
       ]
      }
     ],
     "why": "Все перемены видны сейчас (короткие волосы, рост, тихий дом, котёнок) — поэтому have / has + V3.",
     "retry": {
      "names": [
       "Dad",
       "Ruby"
      ],
      "scene": "Папа приходит домой и видит беспорядок.",
      "lines": [
       {
        "who": 0,
        "t": "Ruby, why is there water on the floor?"
       },
       {
        "who": 1,
        "t": "Sorry, Dad! I ___ a glass of water.",
        "opts": [
         {
          "t": "have dropped",
          "ok": true,
          "why": "Вода на полу сейчас — результат: *have dropped*. drop — удваиваем p."
         },
         {
          "t": "have droped",
          "why": "В drop согласную удваивают: *dropped*."
         },
         {
          "t": "am dropping",
          "why": "*am dropping* — «роняю прямо сейчас». А стакан уже упал: *have dropped*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And where's the cake?"
       },
       {
        "who": 1,
        "t": "Max ___ it all!",
        "opts": [
         {
          "t": "has eaten",
          "ok": true,
          "why": "Торта нет — результат: *has eaten*. eat — ate — eaten."
         },
         {
          "t": "has ate",
          "why": "*ate* — вторая форма. После has — *eaten*."
         },
         {
          "t": "have eaten",
          "why": "*Max* — он: нужно *has*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no! And why isn't the TV working?"
       },
       {
        "who": 1,
        "t": "The cat ___ the remote control.",
        "opts": [
         {
          "t": "has broken",
          "ok": true,
          "why": "Пульт сломан — телевизор не работает: *has broken*."
         },
         {
          "t": "has broke",
          "why": "После has — третья форма: *broken*."
         },
         {
          "t": "breaks",
          "why": "*breaks* — «обычно ломает». А пульт уже сломан: *has broken*."
         }
        ]
       }
      ],
      "why": "Беспорядок виден сейчас (вода, нет торта, пульт сломан) — поэтому have / has + V3."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Причина или результат?",
   "say": "Разложи предложения: что произошло (Present Perfect) — и что из-за этого сейчас.",
   "hint": "Причина — have / has + V3. Результат — то, что мы видим сейчас (обычно Present Simple, can't).",
   "items": [
    {
     "cols": [
      "Что произошло",
      "Результат сейчас"
     ],
     "why": "Present Perfect называет то, что уже случилось. Результат — то, что из-за этого сейчас.",
     "cards": [
      {
       "t": "Jack has broken his leg.",
       "c": 0,
       "why": "*has broken* — что случилось."
      },
      {
       "t": "He can't play football.",
       "c": 1,
       "why": "Результат сейчас: играть нельзя."
      },
      {
       "t": "Ann has lost her phone.",
       "c": 0,
       "why": "*has lost* — что случилось."
      },
      {
       "t": "She can't call her mum.",
       "c": 1,
       "why": "Результат сейчас: позвонить нельзя."
      },
      {
       "t": "We've painted the fence.",
       "c": 0,
       "why": "*have painted* — что сделали."
      },
      {
       "t": "It's white now.",
       "c": 1,
       "why": "Результат сейчас: забор белый."
      }
     ],
     "retry": {
      "cols": [
       "Что произошло",
       "Результат сейчас"
      ],
      "why": "Present Perfect называет то, что уже случилось. Результат — то, что из-за этого сейчас.",
      "cards": [
       {
        "t": "Leo has failed his driving test.",
        "c": 0,
        "why": "*has failed* — что случилось."
       },
       {
        "t": "He can't drive a car.",
        "c": 1,
        "why": "Результат сейчас: водить нельзя."
       },
       {
        "t": "Somebody has eaten my sandwich.",
        "c": 0,
        "why": "*has eaten* — что случилось."
       },
       {
        "t": "My lunch box is empty.",
        "c": 1,
        "why": "Результат сейчас: коробка пустая."
       },
       {
        "t": "Grandma has knitted me a scarf.",
        "c": 0,
        "why": "*has knitted* — что сделала бабушка."
       },
       {
        "t": "My neck is warm now.",
        "c": 1,
        "why": "Результат сейчас: шее тепло."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Объясни одним предложением",
   "say": "Было — стало. Объясни перемену одним предложением в Present Perfect, с глаголом из скобок. Сокращения тоже засчитаем.",
   "hint": "Кто + have / has + V3 + что. Например: Ann has cut her hair.",
   "items": [
    {
     "src": "Ann had long hair. Now it's short. (cut)",
     "task": "Начни так: Ann …",
     "answers": [
      "Ann has cut her hair.",
      "Ann's cut her hair."
     ],
     "why": "Результат виден сейчас (волосы короткие): *Ann has cut her hair*.",
     "wrong": [
      {
       "a": [
        "Ann have cut her hair."
       ],
       "why": "*Ann* — она: нужно *has*."
      },
      {
       "a": [
        "Ann has cutted her hair."
       ],
       "why": "cut — неправильный глагол: *cut*."
      },
      {
       "a": [
        "Ann cut her hair."
       ],
       "why": "Нужен Present Perfect: *has cut*."
      }
     ],
     "other": "Нужно: Ann has cut her hair.",
     "retry": {
      "src": "Tom had a bike. Now he hasn't got it. (sell)",
      "task": "Начни так: Tom …",
      "answers": [
       "Tom has sold his bike.",
       "Tom's sold his bike."
      ],
      "why": "Велосипеда сейчас нет: *Tom has sold his bike*.",
      "wrong": [
       {
        "a": [
         "Tom have sold his bike."
        ],
        "why": "*Tom* — он: нужно *has*."
       },
       {
        "a": [
         "Tom has selled his bike."
        ],
        "why": "sell — sold — *sold*."
       },
       {
        "a": [
         "Tom sold his bike."
        ],
        "why": "Нужен Present Perfect: *has sold*."
       }
      ],
      "other": "Нужно: Tom has sold his bike."
     }
    },
    {
     "src": "I had my keys this morning. Now I can't find them. (lose)",
     "task": "Начни так: I …",
     "answers": [
      "I have lost my keys.",
      "I've lost my keys."
     ],
     "why": "Ключей сейчас нет: *I have lost my keys*. lose — lost — lost.",
     "wrong": [
      {
       "a": [
        "I has lost my keys."
       ],
       "why": "С *I* — *have*."
      },
      {
       "a": [
        "I have losed my keys.",
        "I have lose my keys."
       ],
       "why": "lose — lost — *lost*."
      },
      {
       "a": [
        "I lost my keys."
       ],
       "why": "Нужен Present Perfect: *have lost*."
      }
     ],
     "other": "Нужно: I have lost my keys.",
     "retry": {
      "src": "The window was fine this morning. Now it's broken. (somebody / break)",
      "task": "Начни так: Somebody …",
      "answers": [
       "Somebody has broken the window.",
       "Somebody's broken the window."
      ],
      "why": "Окно разбито сейчас: *Somebody has broken the window*.",
      "wrong": [
       {
        "a": [
         "Somebody have broken the window."
        ],
        "why": "*Somebody* — один: нужно *has*."
       },
       {
        "a": [
         "Somebody has broke the window."
        ],
        "why": "break — broke — *broken*."
       },
       {
        "a": [
         "Somebody broke the window."
        ],
        "why": "Нужен Present Perfect: *has broken*."
       }
      ],
      "other": "Нужно: Somebody has broken the window."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Проверь have / has и третью форму глагола.",
   "items": [
    {
     "s": "Oh no, Max has broke the vase!",
     "bad": 4,
     "fix": [
      "broken"
     ],
     "why": "После has — третья форма: break — broke — *broken*.",
     "wrong": [
      {
       "a": [
        "breaked",
        "break"
       ],
       "why": "break — неправильный глагол: *broken*."
      }
     ],
     "pick": {
      "3": "*has* с Max — верно. Ошибка в форме глагола."
     },
     "retry": {
      "s": "I've forget my lunch at home.",
      "bad": 1,
      "fix": [
       "forgotten"
      ],
      "why": "После have — третья форма: forget — forgot — *forgotten*.",
      "wrong": [
       {
        "a": [
         "forgot",
         "forgetted"
        ],
        "why": "Нужна третья форма: *forgotten*."
       }
      ],
      "pick": {
       "0": "*I've* = I have — верно. Ошибка в форме глагола."
      }
     }
    },
    {
     "s": "My friends has arrived. They're at the door.",
     "bad": 2,
     "fix": [
      "have"
     ],
     "why": "*My friends* — они: *have arrived*.",
     "wrong": [
      {
       "a": [
        "had",
        "is"
       ],
       "why": "Нужен Present Perfect: *have arrived*."
      }
     ],
     "pick": {
      "3": "*arrived* — верная V3. Ошибка в слове перед ней."
     },
     "retry": {
      "s": "Kate have dyed her hair green!",
      "bad": 1,
      "fix": [
       "has"
      ],
      "why": "*Kate* — она: *has dyed*.",
      "wrong": [
       {
        "a": [
         "had",
         "is"
        ],
        "why": "Нужен Present Perfect: *has dyed*."
       }
      ],
      "pick": {
       "2": "*dyed* — верная V3 (dye + d). Ошибка в слове перед ней."
      }
     }
    },
    {
     "s": "We have miss the train, so we'll be late.",
     "bad": 2,
     "fix": [
      "missed"
     ],
     "why": "После have — третья форма: *missed*.",
     "wrong": [
      {
       "a": [
        "mised",
        "missing"
       ],
       "why": "miss + ed: *missed*."
      }
     ],
     "pick": {
      "1": "*have* с we — верно. Ошибка в форме глагола."
     },
     "retry": {
      "s": "Dad has lose his wallet.",
      "bad": 2,
      "fix": [
       "lost"
      ],
      "why": "После has — третья форма: lose — lost — *lost*.",
      "wrong": [
       {
        "a": [
         "losed",
         "losing"
        ],
        "why": "lose — неправильный глагол: *lost*."
       }
      ],
      "pick": {
       "1": "*has* с Dad — верно. Ошибка в форме глагола."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Present Perfect (have / has + V3) — действие уже произошло, результат виден сейчас.",
   "items": [
    {
     "q": "В четырёх предложениях действие уже произошло, и важен результат сейчас. Какое предложение лишнее?",
     "cards": [
      {
       "t": "I've lost my phone.",
       "why": "Подходит: телефон потерян, сейчас его нет."
      },
      {
       "t": "She has broken the vase.",
       "why": "Подходит: ваза разбита — результат сейчас."
      },
      {
       "t": "They've painted the fence.",
       "why": "Подходит: забор покрашен — результат сейчас."
      },
      {
       "t": "We've missed the bus.",
       "why": "Подходит: автобус ушёл — результат сейчас."
      },
      {
       "t": "He plays tennis every Sunday.",
       "ok": true,
       "why": "Это Present Simple — о том, что бывает регулярно, а не о результате. Лишнее."
      }
     ],
     "why": "have / has + V3 — результат сейчас. Present Simple (plays every Sunday) — регулярное действие.",
     "retry": {
      "q": "В четырёх предложениях действие уже произошло, и важен результат сейчас. Какое предложение лишнее?",
      "cards": [
       {
        "t": "Ben has cut his finger.",
        "why": "Подходит: палец порезан — результат сейчас."
       },
       {
        "t": "Mum has made a cake.",
        "why": "Подходит: торт готов — результат сейчас."
       },
       {
        "t": "The kids have tidied their room.",
        "why": "Подходит: в комнате порядок — результат сейчас."
       },
       {
        "t": "I've found my keys!",
        "why": "Подходит: ключи нашлись — результат сейчас."
       },
       {
        "t": "She is reading a book now.",
        "ok": true,
        "why": "Это Present Continuous — действие идёт сейчас и ещё не закончено. Лишнее."
       }
      ],
      "why": "have / has + V3 — действие закончилось, результат сейчас. Present Continuous — действие ещё идёт."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Кто + have / has + V3 + что.",
   "items": [
    {
     "ru": "Я потерял ключ и не могу попасть домой.",
     "words": [
      "I",
      "have",
      "lost",
      "my",
      "key",
      "and",
      "I",
      "can't",
      "get",
      "into",
      "the",
      "house"
     ],
     "answer": "I have lost my key and I can't get into the house.",
     "why": "Ключа нет сейчас — *I have lost my key*.",
     "extra": [
      "lose"
     ],
     "extraWhy": {
      "lose": "После have — третья форма: *lost*, а не lose."
     },
     "other": "Начни с I have lost my key, потом and I can't…",
     "retry": {
      "ru": "Сэм сломал руку и не может писать.",
      "words": [
       "Sam",
       "has",
       "broken",
       "his",
       "arm",
       "and",
       "he",
       "can't",
       "write"
      ],
      "answer": "Sam has broken his arm and he can't write.",
      "why": "Рука сломана сейчас — *Sam has broken his arm*.",
      "extra": [
       "broke"
      ],
      "extraWhy": {
       "broke": "*broke* — вторая форма. После has — *broken*."
      },
      "other": "Начни с Sam has broken his arm, потом and he can't…"
     }
    },
    {
     "ru": "Кто-то съел мой бутерброд!",
     "words": [
      "Somebody",
      "has",
      "eaten",
      "my",
      "sandwich"
     ],
     "answer": "Somebody has eaten my sandwich!",
     "why": "Бутерброда нет — *Somebody has eaten my sandwich!*",
     "extra": [
      "have"
     ],
     "extraWhy": {
      "have": "*Somebody* — один: нужно *has*."
     },
     "other": "Начни с Somebody has + V3.",
     "retry": {
      "ru": "Мы опоздали на последний автобус!",
      "words": [
       "We",
       "have",
       "missed",
       "the",
       "last",
       "bus"
      ],
      "answer": "We have missed the last bus!",
      "why": "Автобус ушёл — *We have missed the last bus!*",
      "extra": [
       "has"
      ],
      "extraWhy": {
       "has": "С *we* — *have*."
      },
      "other": "Начни с We have + V3."
     }
    }
   ]
  }
 ]
};
