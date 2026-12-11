/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-present-simple-narrative",
 "grade": 10,
 "group": "10+",
 "module": "Module 1 · Strong ties",
 "topic": "Present Simple",
 "title": "Present Simple: He shoots… he scores! Here comes the bus!",
 "memo": {
  "rule": "Present Simple бывает «живым»: им ведут *спортивный репортаж*, пишут *обзоры* книг и фильмов, рассказывают историю *драматично* — как будто всё происходит у нас на глазах. И восклицаем: *Here comes …!*",
  "table": {
   "head": [
    "Где",
    "Пример"
   ],
   "rows": [
    [
     "*Спортивный\nрепортаж*",
     "Owen {b:passes} to Clark. Clark {b:shoots}… and {b:scores}!\nОуэн пасует Кларку. Кларк бьёт… и забивает!"
    ],
    [
     "*Обзор книги\nили фильма*",
     "The film {b:tells} the story of four sisters.\nФильм рассказывает историю четырёх сестёр."
    ],
    [
     "*Драматичный\nрассказ*",
     "The door {b:opens}. A tall man {b:walks} in.\nДверь открывается. Входит высокий мужчина."
    ],
    [
     "*Восклицание*",
     "{p:Here comes} the bus!\nА вот и автобус!"
    ]
   ]
  },
  "tables": [
   {
    "title": "Here comes … — порядок слов",
    "head": [
     "",
     "Порядок",
     "Пример"
    ],
    "rows": [
     [
      "Имя или предмет",
      "Here + {b:comes} + кто",
      "Here {b:comes} Elaine!\nА вот и Элейн!"
     ],
     [
      "Двое и больше",
      "Here + {b:come} + кто",
      "Here {b:come} Jack and Lily!\nА вот и Джек с Лили!"
     ],
     [
      "he, she, they…",
      "Here + кто + {b:comes / come}",
      "Here {o:she} {b:comes}!\nА вот и она!\nHere {o:they} {b:come}!\nА вот и они!"
     ]
    ]
   },
   {
    "title": "Окончание у he / she / it",
    "head": [
     "Глагол",
     "he / she / it"
    ],
    "rows": [
     [
      "pass, catch, miss, go",
      "pass{o:es}, catch{o:es}, miss{o:es}, go{o:es}"
     ],
     [
      "try, cry, fly",
      "tr{o:ies}, cr{o:ies}, fl{o:ies}"
     ],
     [
      "play, run, kick",
      "play{o:s}, run{o:s}, kick{o:s}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Owen is passing to Clark… and Clark is scoring!",
    "good": "Owen passes to Clark… and Clark scores!",
    "why": "Репортаж и пересказ — короткие быстрые действия: Present Simple."
   },
   {
    "bad": "Here comes she!",
    "good": "Here she comes!",
    "why": "he, she, they ставим *перед* comes."
   },
   {
    "bad": "In the book, Jo want to be a writer.",
    "good": "In the book, Jo wants to be a writer.",
    "why": "Jo = she: у глагола окончание -s."
   }
  ],
  "remember": "Действия идут одно за другим, «прямо сейчас перед глазами» — Present Simple: {b:passes, shoots, scores}. А вот и… — {p:Here comes} + имя, но {p:Here} + she/he/they + {p:comes/come}.",
  "examples": [
   {
    "en": "Smith gets the ball, runs past two players and shoots!",
    "ru": "Смит получает мяч, обходит двух игроков и бьёт!"
   },
   {
    "en": "In Little Women, Jo dreams of becoming a writer.",
    "ru": "В «Маленьких женщинах» Джо мечтает стать писательницей."
   },
   {
    "en": "Suddenly the lights go out and someone screams.",
    "ru": "Вдруг гаснет свет, и кто-то кричит."
   },
   {
    "en": "Look! Here comes Elaine!",
    "ru": "Смотри! А вот и Элейн!"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Репортаж с матча",
   "say": "Ты комментатор школьного футбольного матча. Выбери, как сказать.",
   "hint": "Комментатор описывает быстрые действия одно за другим — короткой формой Present Simple. У he/she/it — окончание -s/-es.",
   "items": [
    {
     "q": "Wilson gets the ball and ___ it to Harris.",
     "opts": [
      {
       "t": "passes",
       "ok": true,
       "why": "Репортаж: быстрые действия одно за другим — Present Simple. Wilson = he → *passes* (после -ss окончание -es)."
      },
      {
       "t": "is passing",
       "why": "Комментатор не растягивает действие: передача — мгновенное событие. В репортаже — Present Simple: *passes*."
      },
      {
       "t": "pass",
       "why": "Wilson — это he, значит, нужно окончание: *passes*."
      }
     ],
     "retry": {
      "q": "Harris runs down the left and ___ the ball into the box.",
      "opts": [
       {
        "t": "kicks",
        "ok": true,
        "why": "Репортаж: действия идут одно за другим — Present Simple. Harris = he → *kicks*."
       },
       {
        "t": "is kicking",
        "why": "Удар — мгновенное действие, а в репортаже такие действия называют в Present Simple: *kicks*."
       },
       {
        "t": "kick",
        "why": "Harris — это he, значит, нужно окончание -s: *kicks*."
       }
      ]
     }
    },
    {
     "q": "Harris shoots… and he ___!",
     "opts": [
      {
       "t": "scores",
       "ok": true,
       "why": "Гол — короткое действие в репортаже: Present Simple, *scores*."
      },
      {
       "t": "is scoring",
       "why": "Гол не длится — он случается в одно мгновение. Комментатор говорит *scores*."
      },
      {
       "t": "scored",
       "why": "Комментатор описывает то, что происходит прямо на глазах, а не вспоминает прошлое: *scores*."
      }
     ],
     "retry": {
      "q": "The goalkeeper jumps… and he ___ the ball!",
      "opts": [
       {
        "t": "catches",
        "ok": true,
        "why": "Короткое действие в репортаже — Present Simple. После -ch окончание -es: *catches*."
       },
       {
        "t": "is catching",
        "why": "Поймать мяч — мгновенное действие. В репортаже — Present Simple: *catches*."
       },
       {
        "t": "caught",
        "why": "Комментатор говорит о том, что происходит прямо сейчас на поле, а не о прошлом: *catches*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди глаголы репортажа",
   "say": "Последние секунды баскетбольного матча.",
   "hint": "Ищи глаголы, которые называют действия игроков, одно за другим. У he/she/it у них окончание -s/-es.",
   "items": [
    {
     "task": "Нажми на все глаголы в Present Simple, которыми комментатор описывает игру.",
     "text": "Ten seconds to go! Kate takes the ball and runs towards the basket. She jumps, she throws… and the ball goes in! What a game!",
     "ok": [
      5,
      9,
      14,
      16,
      20
     ],
     "notes": {
      "0": "Это не глагол, а число.",
      "3": "Ten seconds to go — «осталось десять секунд». Это не действие игрока.",
      "12": "basket — существительное (корзина), а не действие.",
      "24": "game — существительное (игра). Глагола в этом восклицании нет.",
      "22": "What — вопросительное слово, здесь в восклицании «Вот это игра!»."
     },
     "why": "Комментатор называет действия одно за другим в Present Simple: *takes, runs, jumps, throws, goes*.",
     "retry": {
      "task": "Нажми на все глаголы в Present Simple, которыми комментатор описывает игру.",
      "text": "One minute left! Tom gets the ball and passes it to Ben. Ben turns, he shoots… and he misses! Oh no!",
      "ok": [
       4,
       8,
       13,
       15,
       18
      ],
      "notes": {
       "0": "Это не глагол, а число.",
       "2": "One minute left — «осталась минута». Это не действие игрока.",
       "6": "ball — существительное (мяч).",
       "19": "Oh — просто восклицание, не глагол."
      },
      "why": "Действия идут одно за другим — Present Simple: *gets, passes, turns, shoots, misses*."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Обзор книги",
   "say": "Ученица пишет обзоры книг и фильмов. Впиши глагол в нужной форме.",
   "hint": "Сюжет книги или фильма пересказывают в Present Simple. Помни: he/she/it → -s; после -ss, -sh, -ch, -x, -o → -es; согласная + y → -ies.",
   "items": [
    {
     "q": "Little Women ___ (tell) the story of the four March sisters.",
     "answers": [
      "tells"
     ],
     "why": "В обзоре сюжет пересказывают в Present Simple. Little Women (книга) = it → *tells*.",
     "wrong": [
      {
       "a": [
        "tell"
       ],
       "why": "Книга — это it, нужно окончание -s: *tells*."
      },
      {
       "a": [
        "is telling"
       ],
       "why": "Пересказ сюжета в обзоре — Present Simple, а не Continuous: *tells*."
      },
      {
       "a": [
        "told"
       ],
       "why": "В обзоре сюжет пересказывают в настоящем времени: *tells*."
      }
     ],
     "other": "В обзоре книги или фильма — Present Simple. У he/she/it — окончание -s/-es/-ies.",
     "retry": {
      "q": "The film ___ (follow) a young girl on a long journey.",
      "answers": [
       "follows"
      ],
      "why": "В обзоре фильма — Present Simple. The film = it → *follows*.",
      "wrong": [
       {
        "a": [
         "follow"
        ],
        "why": "Фильм — это it, нужно окончание -s: *follows*."
       },
       {
        "a": [
         "is following"
        ],
        "why": "Пересказ сюжета в обзоре — Present Simple: *follows*."
       },
       {
        "a": [
         "followed"
        ],
        "why": "В обзоре сюжет пересказывают в настоящем времени: *follows*."
       }
      ],
      "other": "В обзоре книги или фильма — Present Simple. У he/she/it — окончание -s/-es/-ies."
     }
    },
    {
     "q": "Jo, the second sister, ___ (want) to become a famous writer.",
     "answers": [
      "wants"
     ],
     "why": "Пересказ сюжета — Present Simple. Jo = she → *wants*.",
     "wrong": [
      {
       "a": [
        "want"
       ],
       "why": "Jo — это she, нужно окончание -s: *wants*."
      },
      {
       "a": [
        "is wanting"
       ],
       "why": "want не ставят в Continuous, а сюжет пересказывают в Present Simple: *wants*."
      },
      {
       "a": [
        "wanted"
       ],
       "why": "В обзоре — настоящее время: *wants*."
      }
     ],
     "other": "В обзоре книги или фильма — Present Simple. У he/she/it — окончание -s/-es/-ies.",
     "retry": {
      "q": "Every day the girl ___ (miss) her family more and more.",
      "answers": [
       "misses"
      ],
      "why": "Пересказ сюжета — Present Simple. После -ss окончание -es: *misses*.",
      "wrong": [
       {
        "a": [
         "miss"
        ],
        "why": "the girl = she; после -ss добавляем -es: *misses*."
       },
       {
        "a": [
         "is missing"
        ],
        "why": "Сюжет пересказываем в Present Simple: *misses*."
       },
       {
        "a": [
         "missed"
        ],
        "why": "В обзоре — настоящее время: *misses*."
       }
      ],
      "other": "В обзоре книги или фильма — Present Simple. У he/she/it — окончание -s/-es/-ies."
     }
    },
    {
     "q": "Beth is kind and quiet, and she ___ (try) to help everyone.",
     "answers": [
      "tries"
     ],
     "why": "Present Simple, she → согласная + y меняется на -ies: *tries*.",
     "wrong": [
      {
       "a": [
        "trys"
       ],
       "why": "Перед y стоит согласная (r), поэтому y → i + es: *tries*."
      },
      {
       "a": [
        "try"
       ],
       "why": "she — нужно окончание: try → *tries*."
      },
      {
       "a": [
        "is trying"
       ],
       "why": "Сюжет пересказываем в Present Simple: *tries*."
      }
     ],
     "other": "В обзоре книги или фильма — Present Simple. У he/she/it — окончание -s/-es/-ies.",
     "retry": {
      "q": "In the end, the girl ___ (fly) home to her parents.",
      "answers": [
       "flies"
      ],
      "why": "Present Simple, she → согласная + y меняется на -ies: *flies*.",
      "wrong": [
       {
        "a": [
         "flys"
        ],
        "why": "Перед y стоит согласная (l), поэтому y → i + es: *flies*."
       },
       {
        "a": [
         "fly"
        ],
        "why": "the girl = she — нужно окончание: fly → *flies*."
       },
       {
        "a": [
         "flew"
        ],
        "why": "В обзоре — настоящее время: *flies*."
       }
      ],
      "other": "В обзоре книги или фильма — Present Simple. У he/she/it — окончание -s/-es/-ies."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "А вот и…!",
   "hint": "Here + comes + имя/предмет. Если это he, she, it или they — они встают перед глаголом: Here she comes! Много людей — come.",
   "items": [
    {
     "names": [
      "Mia",
      "Sam"
     ],
     "scene": "Мия и Сэм ждут автобус и друзей у школы.",
     "lines": [
      {
       "who": 0,
       "t": "We're going to be late. Where's the bus?"
      },
      {
       "who": 1,
       "t": "Look! Here ___ the bus!",
       "opts": [
        {
         "t": "comes",
         "ok": true,
         "why": "Восклицание: *Here comes* + предмет. the bus = it → comes."
        },
        {
         "t": "is coming",
         "why": "В восклицании с Here — короткая форма Present Simple: *Here comes the bus!*"
        },
        {
         "t": "come",
         "why": "the bus — один, нужно окончание -s: *comes*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! But where are Jack and Lily?"
      },
      {
       "who": 1,
       "t": "Don't worry. Here ___ Jack and Lily now!",
       "opts": [
        {
         "t": "come",
         "ok": true,
         "why": "Jack and Lily = they, их двое, поэтому без -s: *Here come Jack and Lily!*"
        },
        {
         "t": "comes",
         "why": "Jack and Lily — двое (they), окончание -s не нужно: *come*."
        },
        {
         "t": "are coming",
         "why": "В восклицании с Here — Present Simple: *Here come…*"
        }
       ]
      },
      {
       "who": 0,
       "t": "And Elaine? Oh, ___!",
       "opts": [
        {
         "t": "here she comes",
         "ok": true,
         "why": "she стоит *перед* глаголом: *Here she comes!*"
        },
        {
         "t": "here comes she",
         "why": "Если вместо имени he, she, they — они встают перед глаголом: *Here she comes!*"
        },
        {
         "t": "here she come",
         "why": "she — нужно окончание -s: *Here she comes!*"
        }
       ]
      }
     ],
     "why": "Here comes + имя или предмет; Here come + двое и больше; Here she/he/it/they + comes/come.",
     "retry": {
      "names": [
       "Kate",
       "Ben"
      ],
      "scene": "Кейт и Бен смотрят забег на школьных соревнованиях.",
      "lines": [
       {
        "who": 0,
        "t": "Can you see the runners?"
       },
       {
        "who": 1,
        "t": "Yes! Here ___ the runners!",
        "opts": [
         {
          "t": "come",
          "ok": true,
          "why": "the runners — много (they), поэтому без -s: *Here come the runners!*"
         },
         {
          "t": "comes",
          "why": "Бегунов много (they) — окончание -s не нужно: *come*."
         },
         {
          "t": "are coming",
          "why": "В восклицании с Here — Present Simple: *Here come…*"
         }
        ]
       },
       {
        "who": 0,
        "t": "Where's Emma? Oh, ___! She's first!",
        "opts": [
         {
          "t": "here she comes",
          "ok": true,
          "why": "she стоит *перед* глаголом: *Here she comes!*"
         },
         {
          "t": "here comes she",
          "why": "he, she, they ставим перед глаголом: *Here she comes!*"
         },
         {
          "t": "here she is coming",
          "why": "В восклицании с Here — Present Simple: *Here she comes!*"
         }
        ]
       },
       {
        "who": 1,
        "t": "And look, here ___ Mr Brown with the medals!",
        "opts": [
         {
          "t": "comes",
          "ok": true,
          "why": "Mr Brown = he, один: *Here comes Mr Brown!*"
         },
         {
          "t": "come",
          "why": "Mr Brown — один человек, нужно окончание -s: *comes*."
         },
         {
          "t": "is coming",
          "why": "В восклицании с Here — Present Simple: *Here comes…*"
         }
        ]
       }
      ],
      "why": "Here comes + имя; Here come + много; Here she comes!"
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери восклицание",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Here + comes + имя или предмет. he, she, they — перед глаголом.",
   "items": [
    {
     "ru": "Смотри! А вот и наш учитель!",
     "words": [
      "look",
      "here",
      "comes",
      "our",
      "teacher"
     ],
     "answer": "Look, here comes our teacher!",
     "why": "Восклицание: *Here comes* + кто. Без is и без -ing.",
     "extra": [
      "is"
     ],
     "extraWhy": {
      "is": "В восклицании с Here не нужно is: *here comes our teacher*."
     },
     "other": "Порядок: Look, here + comes + кто.",
     "retry": {
      "ru": "Ура! А вот и пицца!",
      "words": [
       "great",
       "here",
       "comes",
       "the",
       "pizza"
      ],
      "answer": "Great, here comes the pizza!",
      "why": "Восклицание: *Here comes* + предмет. Без is и без -ing.",
      "extra": [
       "is"
      ],
      "extraWhy": {
       "is": "В восклицании с Here не нужно is: *here comes the pizza*."
      },
      "other": "Порядок: Great, here + comes + что."
     }
    },
    {
     "ru": "Тихо! А вот и они!",
     "words": [
      "shh",
      "here",
      "they",
      "come"
     ],
     "answer": "Shh, here they come!",
     "why": "they ставим *перед* глаголом: *here they come*. Их много — без -s.",
     "extra": [
      "comes"
     ],
     "extraWhy": {
      "comes": "they — без окончания -s: *here they come*."
     },
     "wrong": [
      {
       "a": "shh here come they",
       "why": "Если вместо имени they, оно встаёт перед глаголом: *here they come*."
      }
     ],
     "other": "Порядок: Shh, here + they + come.",
     "retry": {
      "ru": "Тихо! А вот и он!",
      "words": [
       "shh",
       "here",
       "he",
       "comes"
      ],
      "answer": "Shh, here he comes!",
      "why": "he ставим *перед* глаголом: *here he comes*.",
      "extra": [
       "come"
      ],
      "extraWhy": {
       "come": "he — нужно окончание -s: *here he comes*."
      },
      "wrong": [
       {
        "a": "shh here comes he",
        "why": "Если вместо имени he, оно встаёт перед глаголом: *here he comes*."
       }
      ],
      "other": "Порядок: Shh, here + he + comes."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Репортаж, обзор, драматичный рассказ — Present Simple. Here comes + имя/предмет; Here + he/she/they + comes/come.",
   "items": [
    {
     "q": "Это строчки из обзоров, репортажей и рассказов. Правильно ли они написаны?",
     "rows": [
      {
       "s": "The book tells the story of a girl who lives on a farm.",
       "ok": true,
       "why": "Обзор книги — Present Simple: *tells, lives*. Всё верно.",
       "brief": "Обзор — Present Simple."
      },
      {
       "s": "Smith is getting the ball, he is running and he is scoring!",
       "ok": false,
       "why": "В репортаже быстрые действия называют в Present Simple: *Smith gets the ball, he runs and he scores!*",
       "brief": "Репортаж — Present Simple: gets, runs, scores."
      },
      {
       "s": "Here is coming the bus!",
       "ok": false,
       "why": "Восклицание строится с Present Simple: *Here comes the bus!*",
       "brief": "Правильно: Here comes the bus!"
      },
      {
       "s": "Here they come!",
       "ok": true,
       "why": "they стоит перед глаголом, и без -s — всё верно.",
       "brief": "Here + they + come — верно."
      },
      {
       "s": "In the film, the hero loses his memory and tries to find his family.",
       "ok": true,
       "why": "Пересказ сюжета — Present Simple: *loses, tries*.",
       "brief": "Сюжет — Present Simple."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Обзоры, репортажи и драматичные рассказы — в Present Simple; Here comes…! — тоже.",
     "retry": {
      "q": "Это строчки из обзоров, репортажей и рассказов. Правильно ли они написаны?",
      "rows": [
       {
        "s": "The film shows the life of a young footballer.",
        "ok": true,
        "why": "Обзор фильма — Present Simple: *shows*.",
        "brief": "Обзор — Present Simple."
       },
       {
        "s": "Jones is passing to Owen and Owen is shooting!",
        "ok": false,
        "why": "Репортаж — Present Simple: *Jones passes to Owen and Owen shoots!*",
        "brief": "Репортаж — passes, shoots."
       },
       {
        "s": "Here comes they!",
        "ok": false,
        "why": "they ставим перед глаголом и без -s: *Here they come!*",
        "brief": "Правильно: Here they come!"
       },
       {
        "s": "Here comes the winner!",
        "ok": true,
        "why": "Here comes + кто — верно.",
        "brief": "Here comes + кто — верно."
       },
       {
        "s": "In the story, an old man finds a box of gold and hides it.",
        "ok": true,
        "why": "Пересказ истории — Present Simple: *finds, hides*.",
        "brief": "Рассказ — Present Simple."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Обзоры, репортажи и рассказы — в Present Simple; Here comes…! — тоже."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "Проверь окончание -s/-es у he/she/it, время (рассказ и репортаж — в Present Simple) и come/comes после Here.",
   "items": [
    {
     "s": "In the novel, Meg work hard and helps her family.",
     "bad": 4,
     "fix": [
      "works"
     ],
     "why": "Meg = she: в Present Simple нужно окончание -s.",
     "wrong": [
      {
       "a": [
        "worked",
        "is working"
       ],
       "why": "Сюжет пересказываем в Present Simple: *works*."
      }
     ],
     "pick": {
      "7": "*helps* — верно: Meg = she, окончание -s есть."
     },
     "retry": {
      "s": "In the film, the hero lose his job and starts a new life.",
      "bad": 5,
      "fix": [
       "loses"
      ],
      "why": "the hero = he: в Present Simple нужно окончание -s.",
      "wrong": [
       {
        "a": [
         "lost",
         "is losing"
        ],
        "why": "Сюжет пересказываем в Present Simple: *loses*."
       }
      ],
      "pick": {
       "9": "*starts* — верно: the hero = he, окончание -s есть."
      }
     }
    },
    {
     "s": "Look! Here come the train!",
     "bad": 2,
     "fix": [
      "comes"
     ],
     "why": "the train — один (it): *Here comes the train!*",
     "wrong": [
      {
       "a": [
        "is coming",
        "coming"
       ],
       "why": "В восклицании с Here — Present Simple: *comes*."
      }
     ],
     "pick": {
      "1": "*Here* стоит на месте: восклицание начинается с него."
     },
     "retry": {
      "s": "Look! Here comes the twins!",
      "bad": 2,
      "fix": [
       "come"
      ],
      "why": "the twins — двое (they), поэтому без -s: *Here come the twins!*",
      "wrong": [
       {
        "a": [
         "are coming",
         "coming"
        ],
        "why": "В восклицании с Here — Present Simple: *come*."
       }
      ],
      "pick": {
       "1": "*Here* стоит на месте: восклицание начинается с него."
      }
     }
    },
    {
     "s": "Brown kicked the ball… and it goes into the net!",
     "bad": 1,
     "fix": [
      "kicks"
     ],
     "why": "В репортаже все действия — в Present Simple: *kicks… goes*.",
     "wrong": [
      {
       "a": [
        "kick",
        "is kicking"
       ],
       "why": "Brown = he, и это быстрое действие в репортаже: *kicks*."
      }
     ],
     "pick": {
      "6": "*goes* — верно: Present Simple, it → -es."
     },
     "retry": {
      "s": "Davis jumped high… and he heads the ball into the goal!",
      "bad": 1,
      "fix": [
       "jumps"
      ],
      "why": "В репортаже все действия — в Present Simple: *jumps… heads*.",
      "wrong": [
       {
        "a": [
         "jump",
         "is jumping"
        ],
        "why": "Davis = he, и это быстрое действие в репортаже: *jumps*."
       }
      ],
      "pick": {
       "5": "*heads* — верно: Present Simple, he → -s."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Откуда эта фраза?",
   "say": "Соедини фразу с тем, где её можно услышать или прочитать.",
   "hint": "Репортаж — действия игроков; обзор — о чём книга или фильм; драматичный рассказ — события истории; восклицание начинается с Here.",
   "items": [
    {
     "pairs": [
      {
       "l": "Owen shoots… and scores!",
       "r": "спортивный репортаж",
       "why": "Действия игрока одно за другим — репортаж."
      },
      {
       "l": "The film tells the story of a boy and his dog.",
       "r": "обзор фильма",
       "why": "О чём фильм — это обзор."
      },
      {
       "l": "The phone rings. Nobody answers it.",
       "r": "драматичный рассказ",
       "why": "События истории в Present Simple — так рассказ звучит напряжённо."
      },
      {
       "l": "Look! Here comes the bus!",
       "r": "восклицание",
       "why": "Here comes…! — восклицание: «А вот и…!»"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Garcia passes to Lee. Lee shoots… goal!",
        "r": "спортивный репортаж",
        "why": "Действия игроков одно за другим — репортаж."
       },
       {
        "l": "The book describes the life of four sisters.",
        "r": "обзор книги",
        "why": "О чём книга — это обзор."
       },
       {
        "l": "Suddenly the lights go out and somebody screams.",
        "r": "драматичный рассказ",
        "why": "События истории в Present Simple — так рассказ звучит напряжённо."
       },
       {
        "l": "Here comes the winner!",
        "r": "восклицание",
        "why": "Here comes…! — восклицание: «А вот и…!»"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сделай рассказ живым",
   "say": "Рассказчик хочет, чтобы история звучала так, будто всё происходит прямо сейчас.",
   "hint": "Глаголы в прошедшем времени замени на Present Simple. he/she/it → окончание -s/-es.",
   "items": [
    {
     "src": "Jack opened the box and saw a strange key.",
     "task": "Перепиши в Present Simple.",
     "answers": [
      "Jack opens the box and sees a strange key."
     ],
     "why": "Драматичный рассказ — Present Simple: *opens, sees* (Jack = he → -s).",
     "wrong": [
      {
       "a": [
        "Jack open the box and see a strange key."
       ],
       "why": "Jack = he: нужны окончания *opens, sees*."
      },
      {
       "a": [
        "Jack is opening the box and is seeing a strange key.",
        "Jack is opening the box and sees a strange key."
       ],
       "why": "События рассказа одно за другим — Present Simple: *opens, sees*. see к тому же не ставят в Continuous."
      }
     ],
     "other": "Поменяй оба глагола: opened → opens, saw → sees.",
     "retry": {
      "src": "The girl ran to the window and looked out.",
      "task": "Перепиши в Present Simple.",
      "answers": [
       "The girl runs to the window and looks out."
      ],
      "why": "Драматичный рассказ — Present Simple: *runs, looks* (the girl = she → -s).",
      "wrong": [
       {
        "a": [
         "The girl run to the window and look out."
        ],
        "why": "the girl = she: нужны окончания *runs, looks*."
       },
       {
        "a": [
         "The girl is running to the window and is looking out.",
         "The girl is running to the window and looking out."
        ],
        "why": "События рассказа одно за другим — Present Simple: *runs, looks*."
       }
      ],
      "other": "Поменяй оба глагола: ran → runs, looked → looks."
     }
    },
    {
     "src": "Smith took the ball and shot.",
     "task": "Скажи как комментатор, в Present Simple.",
     "answers": [
      "Smith takes the ball and shoots."
     ],
     "why": "Репортаж — Present Simple: *takes, shoots*.",
     "wrong": [
      {
       "a": [
        "Smith take the ball and shoot."
       ],
       "why": "Smith = he: нужны окончания *takes, shoots*."
      },
      {
       "a": [
        "Smith is taking the ball and is shooting.",
        "Smith is taking the ball and shooting."
       ],
       "why": "Комментатор называет быстрые действия в Present Simple: *takes, shoots*."
      }
     ],
     "other": "Поменяй оба глагола: took → takes, shot → shoots.",
     "retry": {
      "src": "Brown caught the ball and threw it to Jones.",
      "task": "Скажи как комментатор, в Present Simple.",
      "answers": [
       "Brown catches the ball and throws it to Jones."
      ],
      "why": "Репортаж — Present Simple: *catches* (после -ch → -es), *throws*.",
      "wrong": [
       {
        "a": [
         "Brown catchs the ball and throws it to Jones."
        ],
        "why": "После -ch окончание -es: *catches*."
       },
       {
        "a": [
         "Brown catch the ball and throw it to Jones."
        ],
        "why": "Brown = he: нужны окончания *catches, throws*."
       },
       {
        "a": [
         "Brown is catching the ball and is throwing it to Jones.",
         "Brown is catching the ball and throwing it to Jones."
        ],
        "why": "Комментатор называет быстрые действия в Present Simple: *catches, throws*."
       }
      ],
      "other": "Поменяй оба глагола: caught → catches, threw → throws."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Here comes + имя или предмет. he, she, it, they — перед глаголом.",
   "items": [
    {
     "q": "Четыре восклицания составлены правильно, одно — с ошибкой. Найди его.",
     "cards": [
      {
       "t": "Here comes the bus!",
       "why": "Подходит: Here comes + предмет."
      },
      {
       "t": "Here comes Elaine!",
       "why": "Подходит: Here comes + имя."
      },
      {
       "t": "Here they come!",
       "why": "Подходит: they перед глаголом, без -s."
      },
      {
       "t": "Here comes he!",
       "why": "Ошибка: he ставим перед глаголом — *Here he comes!*",
       "ok": true
      },
      {
       "t": "Here comes the winner!",
       "why": "Подходит: Here comes + кто."
      }
     ],
     "why": "Имя или предмет — после comes; he, she, it, they — перед глаголом.",
     "retry": {
      "q": "Четыре восклицания составлены правильно, одно — с ошибкой. Найди его.",
      "cards": [
       {
        "t": "Here comes the pizza!",
        "why": "Подходит: Here comes + предмет."
       },
       {
        "t": "Here she comes!",
        "why": "Подходит: she перед глаголом."
       },
       {
        "t": "Here comes Mr Brown!",
        "why": "Подходит: Here comes + имя."
       },
       {
        "t": "Here come Jack and Lily!",
        "why": "Подходит: двое — come без -s."
       },
       {
        "t": "Here comes they!",
        "why": "Ошибка: they ставим перед глаголом и без -s — *Here they come!*",
        "ok": true
       }
      ],
      "why": "Имя или предмет — после comes; he, she, it, they — перед глаголом."
     }
    }
   ]
  }
 ]
};
