/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-plurals-s",
 "grade": 2,
 "group": "7-9",
 "module": "Module 2 · My Birthday!",
 "topic": "Plurals (regular)",
 "title": "Много: + -s",
 "video": "7+/Plurals regular -s+What is it, What are they.mp4",
 "memo": {
  "rule": "Предмет *один* — перед ним {b:a} или {b:an}. Предметов *много* — в конце {o:-s}.",
  "table": {
   "head": [
    "{b:Один}",
    "{o:Много}"
   ],
   "rows": [
    [
     "{b:a} cat\nкошка",
     "two cat{o:s}\nдве кошки"
    ],
    [
     "{b:an} apple\nяблоко",
     "three apple{o:s}\nтри яблока"
    ],
    [
     "{b:a} doll\nкукла",
     "four doll{o:s}\nчетыре куклы"
    ],
    [
     "{b:a} burger\nбургер",
     "five burger{o:s}\nпять бургеров"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "three doll",
    "good": "three dolls",
    "why": "Кукол три — это много, нужно *-s*."
   },
   {
    "bad": "I've got a balloons.",
    "good": "I've got a balloon.",
    "why": "*a* — значит, один. Тогда без -s."
   },
   {
    "bad": "Chuckles likes banana.",
    "good": "Chuckles likes bananas.",
    "why": "Любит бананы вообще — с *-s*."
   }
  ],
  "remember": "{b:a} и {o:-s} вместе не бывают: {b:a} balloon или two balloon{o:s}.",
  "note": "Говорим, что любим какую-то еду, — тоже с {o:-s}: I like burger{o:s}. — Я люблю бургеры.",
  "examples": [
   {
    "en": "I've got a ball. Larry has got two balls.",
    "ru": "У меня есть мяч. А у Ларри два мяча."
   },
   {
    "en": "Look! Three cats!",
    "ru": "Смотри! Три кошки!"
   },
   {
    "en": "I like burgers.",
    "ru": "Я люблю бургеры."
   },
   {
    "en": "They are candles.",
    "ru": "Это свечи."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Один или много?",
   "say": "Разложи карточки по столбикам.",
   "hint": "Есть *a* или *an* — предмет один. Есть *-s* в конце — предметов много.",
   "items": [
    {
     "cols": [
      "*Один*",
      "*Много*"
     ],
     "why": "*a / an* — значит, предмет один. Буква *-s* в конце — значит, предметов много.",
     "cards": [
      {
       "t": "a burger",
       "c": 0,
       "why": "*a* burger — один бургер. В конце нет -s."
      },
      {
       "t": "burgers",
       "c": 1,
       "why": "burger*s* — в конце -s, значит, бургеров много."
      },
      {
       "t": "an egg",
       "c": 0,
       "why": "*an* egg — одно яйцо. В конце нет -s."
      },
      {
       "t": "eggs",
       "c": 1,
       "why": "egg*s* — в конце -s, значит, яиц много."
      },
      {
       "t": "a cake",
       "c": 0,
       "why": "*a* cake — один торт."
      },
      {
       "t": "bananas",
       "c": 1,
       "why": "banana*s* — в конце -s, значит, бананов много."
      },
      {
       "t": "an apple",
       "c": 0,
       "why": "*an* apple — одно яблоко."
      },
      {
       "t": "candles",
       "c": 1,
       "why": "candle*s* — в конце -s, значит, свечей много."
      }
     ],
     "retry": {
      "cols": [
       "*Один*",
       "*Много*"
      ],
      "why": "*a / an* — значит, предмет один. Буква *-s* в конце — значит, предметов много.",
      "cards": [
       {
        "t": "a ball",
        "c": 0,
        "why": "*a* ball — один мяч. В конце нет -s."
       },
       {
        "t": "cars",
        "c": 1,
        "why": "car*s* — в конце -s, значит, машинок много."
       },
       {
        "t": "a dog",
        "c": 0,
        "why": "*a* dog — одна собака."
       },
       {
        "t": "presents",
        "c": 1,
        "why": "present*s* — в конце -s, значит, подарков много."
       },
       {
        "t": "an ice cream",
        "c": 0,
        "why": "*an* ice cream — одно мороженое."
       },
       {
        "t": "dolls",
        "c": 1,
        "why": "doll*s* — в конце -s, значит, кукол много."
       },
       {
        "t": "a candle",
        "c": 0,
        "why": "*a* candle — одна свеча."
       },
       {
        "t": "balloons",
        "c": 1,
        "why": "balloon*s* — в конце -s, значит, шариков много."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Один предмет — *a* или *an* и слово без -s. Много (two, three…) — в конце слова *-s*.",
   "items": [
    {
     "q": "Три карточки — про *много* предметов, одна — про *один*. Найди лишнюю.",
     "cards": [
      {
       "t": "cakes",
       "why": "cake*s* — тортов много: в конце -s."
      },
      {
       "t": "balloons",
       "why": "balloon*s* — шариков много: в конце -s."
      },
      {
       "t": "a candle",
       "ok": true,
       "why": "*a* candle — свеча одна: есть a и нет -s. Остальные карточки — про много."
      },
      {
       "t": "presents",
       "why": "present*s* — подарков много: в конце -s."
      }
     ],
     "why": "Много — в конце *-s*: cakes, balloons, presents. Один — *a* и слово без -s: a candle.",
     "retry": {
      "q": "Три карточки — про *много* предметов, одна — про *один*. Найди лишнюю.",
      "cards": [
       {
        "t": "dolls",
        "why": "doll*s* — кукол много: в конце -s."
       },
       {
        "t": "an egg",
        "ok": true,
        "why": "*an* egg — яйцо одно: есть an и нет -s. Остальные карточки — про много."
       },
       {
        "t": "cars",
        "why": "car*s* — машинок много: в конце -s."
       },
       {
        "t": "burgers",
        "why": "burger*s* — бургеров много: в конце -s."
       }
      ],
      "why": "Много — в конце *-s*: dolls, cars, burgers. Один — *an* и слово без -s: an egg."
     }
    },
    {
     "q": "Три карточки написаны правильно, а в одной ошибка. Найди её.",
     "cards": [
      {
       "t": "two cats",
       "why": "two — много, и в конце cat*s* есть -s. Верно."
      },
      {
       "t": "five eggs",
       "why": "five — много, и в конце egg*s* есть -s. Верно."
      },
      {
       "t": "three doll",
       "ok": true,
       "why": "three — это много, значит, нужно -s: three doll*s*."
      },
      {
       "t": "four balls",
       "why": "four — много, и в конце ball*s* есть -s. Верно."
      }
     ],
     "why": "После two, three, four… предметов много — в конце слова нужно *-s*.",
     "retry": {
      "q": "Три карточки написаны правильно, а в одной ошибка. Найди её.",
      "cards": [
       {
        "t": "six apples",
        "why": "six — много, и в конце apple*s* есть -s. Верно."
       },
       {
        "t": "two ball",
        "ok": true,
        "why": "two — это много, значит, нужно -s: two ball*s*."
       },
       {
        "t": "three dogs",
        "why": "three — много, и в конце dog*s* есть -s. Верно."
       },
       {
        "t": "ten candles",
        "why": "ten — много, и в конце candle*s* есть -s. Верно."
       }
      ],
      "why": "После two, three, four… предметов много — в конце слова нужно *-s*."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Праздник для Ларри",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Посмотри, что стоит перед пропуском: *a* — один, без -s. *two, three…* — много, нужно -s.",
   "items": [
    {
     "names": [
      "Lulu",
      "Mum"
     ],
     "scene": "Сегодня у Ларри день рождения. Лулу и мама готовят праздник.",
     "lines": [
      {
       "who": 0,
       "t": "Mum, look! I've got two ___!",
       "opts": [
        {
         "t": "balloons",
         "ok": true,
         "why": "two — это много, значит, в конце -s: two balloons."
        },
        {
         "t": "balloon",
         "why": "Шариков два — это много. Нужно -s: two balloon*s*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great! And I've got a big ___.",
       "opts": [
        {
         "t": "cake",
         "ok": true,
         "why": "*a* — значит, торт один. Поэтому без -s: a big cake."
        },
        {
         "t": "cakes",
         "why": "Перед словом стоит *a* — торт один. А с -s — много. Нужно a big cake."
        }
       ]
      },
      {
       "who": 0,
       "t": "I've got ___ for Larry, too.",
       "opts": [
        {
         "t": "three presents",
         "ok": true,
         "why": "three — много, и в конце -s: three presents."
        },
        {
         "t": "three present",
         "why": "Подарков три — это много. Нужно -s: three present*s*."
        },
        {
         "t": "a presents",
         "why": "*a* — это один, а presents — много. Вместе нельзя: a present или three presents."
        }
       ]
      },
      {
       "who": 1,
       "t": "Larry likes ___!",
       "opts": [
        {
         "t": "burgers",
         "ok": true,
         "why": "Когда говорим, что любим какую-то еду, берём слово с -s: likes burgers. Как в учебнике: I like burgers."
        },
        {
         "t": "burger",
         "why": "Так не говорят. Любят бургеры вообще — нужно -s: likes burger*s*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And Chuckles likes ___!",
       "opts": [
        {
         "t": "bananas",
         "ok": true,
         "why": "Любит бананы вообще — слово с -s: likes bananas."
        },
        {
         "t": "a bananas",
         "why": "*a* — это один, а bananas — много. Вместе нельзя. Нужно просто bananas."
        }
       ]
      }
     ],
     "why": "Один предмет — *a* + слово без -s: a big cake. Много — слово с *-s*: balloons, presents, burgers, bananas.",
     "retry": {
      "names": [
       "Grandma",
       "Larry"
      ],
      "scene": "Бабушка пришла к Ларри на день рождения.",
      "lines": [
       {
        "who": 0,
        "t": "Happy birthday, Larry! I've got a ___ for you.",
        "opts": [
         {
          "t": "present",
          "ok": true,
          "why": "*a* — значит, подарок один. Поэтому без -s: a present."
         },
         {
          "t": "presents",
          "why": "Перед словом стоит *a* — подарок один. Нужно a present, без -s."
         }
        ]
       },
       {
        "who": 1,
        "t": "Thank you, Grandma! Oh, three toy ___!",
        "opts": [
         {
          "t": "cars",
          "ok": true,
          "why": "three — много, значит, в конце -s: three toy cars."
         },
         {
          "t": "car",
          "why": "Машинок три — это много. Нужно -s: three toy car*s*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And I've got ten ___ for your party.",
        "opts": [
         {
          "t": "balloons",
          "ok": true,
          "why": "ten — много, значит, в конце -s: ten balloons."
         },
         {
          "t": "balloon",
          "why": "Шариков десять — это много. Нужно -s: ten balloon*s*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Hooray! I like ___!",
        "opts": [
         {
          "t": "balloons",
          "ok": true,
          "why": "Говорим про шарики вообще — слово с -s: I like balloons."
         },
         {
          "t": "a balloons",
          "why": "*a* — это один, а balloons — много. Вместе нельзя. Нужно просто balloons."
         }
        ]
       }
      ],
      "why": "Один предмет — *a* + слово без -s: a present. Много — слово с *-s*: cars, balloons."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее!",
   "hint": "Предметов много — выбирай слово с *-s* на конце.",
   "items": [
    {
     "ru": "У меня две куклы.",
     "words": [
      "I've",
      "got",
      "two",
      "dolls"
     ],
     "extra": [
      "doll"
     ],
     "answer": "I've got two dolls.",
     "why": "Кукол две — это много, поэтому *dolls* с -s.",
     "extraWhy": {
      "doll": "*doll* — одна кукла. А их две — нужно *dolls*."
     },
     "retry": {
      "ru": "У меня три мяча.",
      "words": [
       "I've",
       "got",
       "three",
       "balls"
      ],
      "extra": [
       "ball"
      ],
      "answer": "I've got three balls.",
      "why": "Мячей три — это много, поэтому *balls* с -s.",
      "extraWhy": {
       "ball": "*ball* — один мяч. А их три — нужно *balls*."
      }
     }
    },
    {
     "ru": "Лулу любит яблоки.",
     "words": [
      "Lulu",
      "likes",
      "apples"
     ],
     "extra": [
      "apple"
     ],
     "answer": "Lulu likes apples.",
     "why": "Любим яблоки вообще — берём слово с -s: *apples*.",
     "extraWhy": {
      "apple": "*apple* — одно яблоко. Когда говорим, что любим яблоки вообще, нужно *apples*."
     },
     "retry": {
      "ru": "Чаклз любит бананы.",
      "words": [
       "Chuckles",
       "likes",
       "bananas"
      ],
      "extra": [
       "banana"
      ],
      "answer": "Chuckles likes bananas.",
      "why": "Любим бананы вообще — берём слово с -s: *bananas*.",
      "extraWhy": {
       "banana": "*banana* — один банан. Когда говорим, что любим бананы вообще, нужно *bananas*."
      }
     }
    },
    {
     "ru": "Это свечи.",
     "words": [
      "they",
      "are",
      "candles"
     ],
     "extra": [
      "candle"
     ],
     "answer": "They are candles.",
     "why": "Свечей много: *they are* и слово с -s — *candles*.",
     "wrong": [
      {
       "a": "are they candles",
       "why": "Так получился вопрос. А нужно просто сказать: They are candles."
      }
     ],
     "extraWhy": {
      "candle": "*candle* — одна свеча. А их много — нужно *candles*."
     },
     "retry": {
      "ru": "Это подарки.",
      "words": [
       "they",
       "are",
       "presents"
      ],
      "extra": [
       "present"
      ],
      "answer": "They are presents.",
      "why": "Подарков много: *they are* и слово с -s — *presents*.",
      "wrong": [
       {
        "a": "are they presents",
        "why": "Так получился вопрос. А нужно просто сказать: They are presents."
       }
      ],
      "extraWhy": {
       "present": "*present* — один подарок. А их много — нужно *presents*."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где много?",
   "hint": "Ищи слова-предметы с *-s* на конце. Числа и имена нажимать не нужно.",
   "items": [
    {
     "task": "Нажми на все слова, которые значат *много* предметов.",
     "text": "Larry has got a red ball and three cars. Lulu has got two dolls and a teddy bear. Chuckles has got five bananas!",
     "ok": [
      8,
      13,
      22
     ],
     "notes": {
      "5": "*a* red ball — мяч один, -s нет.",
      "17": "*a* teddy bear — мишка один, -s нет.",
      "18": "Chuckles — это имя. Чаклз один, хоть в конце и есть s.",
      "7": "three — это число. Нажимать нужно на сами предметы: cars.",
      "12": "two — это число. Нажимать нужно на сами предметы: dolls.",
      "21": "five — это число. Нажимать нужно на сами предметы: bananas.",
      "8": "car*s* — машинок три, в конце -s.",
      "13": "doll*s* — кукол две, в конце -s.",
      "22": "banana*s* — бананов пять, в конце -s."
     },
     "why": "Много — слово с *-s* на конце: cars, dolls, bananas. Один — *a* + слово без -s: a red ball, a teddy bear.",
     "retry": {
      "task": "Нажми на все слова, которые значат *много* предметов.",
      "text": "Grandma has got two cats and a dog. Grandpa has got a car and six balloons. Lulu has got four hats!",
      "ok": [
       4,
       15,
       20
      ],
      "notes": {
       "7": "*a* dog — собака одна, -s нет.",
       "12": "*a* car — машина одна, -s нет.",
       "3": "two — это число. Нажимать нужно на сами предметы: cats.",
       "14": "six — это число. Нажимать нужно на сами предметы: balloons.",
       "19": "four — это число. Нажимать нужно на сами предметы: hats.",
       "4": "cat*s* — кошек две, в конце -s.",
       "15": "balloon*s* — шариков шесть, в конце -s.",
       "20": "hat*s* — шляп четыре, в конце -s."
      },
      "why": "Много — слово с *-s* на конце: cats, balloons, hats. Один — *a* + слово без -s: a dog, a car."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Один предмет — *a* или *an* и слово без -s. Много (two, three…) — в конце слова *-s*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "I've got three cats.",
       "ok": true,
       "why": "three — много, и в конце cat*s* есть -s. Всё верно.",
       "brief": "three — и -s на месте."
      },
      {
       "s": "Lulu has got two doll.",
       "ok": false,
       "why": "two — это много, нужно -s: Lulu has got two doll*s*.",
       "brief": "Кукол две — нужно dolls."
      },
      {
       "s": "I've got a balloons.",
       "ok": false,
       "why": "*a* — это один, а balloons — много. Нужно a balloon или two balloons.",
       "brief": "С a — только один: a balloon."
      },
      {
       "s": "Chuckles likes bananas.",
       "ok": true,
       "why": "Любит бананы вообще — слово с -s: bananas. Всё верно.",
       "brief": "likes bananas — верно."
      },
      {
       "s": "Look! Five egg!",
       "ok": false,
       "why": "five — это много, нужно -s: Five egg*s*!",
       "brief": "Яиц пять — нужно eggs."
      }
     ],
     "why": "Много — слово с *-s*. Один — *a / an* + слово без -s. Перед «много» a не ставим: не a balloons.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "I've got two balls.",
        "ok": true,
        "why": "two — много, и в конце ball*s* есть -s. Всё верно.",
        "brief": "two — и -s на месте."
       },
       {
        "s": "Larry has got four car.",
        "ok": false,
        "why": "four — это много, нужно -s: Larry has got four car*s*.",
        "brief": "Машинок четыре — нужно cars."
       },
       {
        "s": "They are candles.",
        "ok": true,
        "why": "Свечей много — candle*s* с -s. Всё верно.",
        "brief": "candles — верно."
       },
       {
        "s": "I've got a cakes.",
        "ok": false,
        "why": "*a* — это один, а cakes — много. Нужно a cake или two cakes.",
        "brief": "С a — только один: a cake."
       },
       {
        "s": "Grandpa likes apples.",
        "ok": true,
        "why": "Любит яблоки вообще — слово с -s: apples. Всё верно.",
        "brief": "likes apples — верно."
       }
      ],
      "why": "Много — слово с *-s*. Один — *a / an* + слово без -s. Перед «много» a не ставим: не a cakes."
     }
    }
   ]
  }
 ]
};
