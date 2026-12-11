/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-passive-voice",
 "grade": 10,
 "group": "10+",
 "module": "Module 7 · Let's have fun",
 "topic": "Passive Voice",
 "title": "Passive Voice: is made, was built",
 "memo": {
  "rule": "*Пассив* — когда важно не *кто* делает, а *что происходит* с предметом. Предмет выходит вперёд: Tickets {b:are sold} online. — Билеты продают онлайн.",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "Present Simple",
     "{b:am / is / are}\n+ V3",
     "The film {b:is shown} at 7 pm.\nФильм показывают в 7 вечера."
    ],
    [
     "Past Simple",
     "{o:was / were}\n+ V3",
     "The theatre {o:was built} in 1890.\nТеатр построили в 1890 году."
    ],
    [
     "Нет",
     "is{r:n't} / are{r:n't}\nwas{r:n't} / were{r:n't}\n+ V3",
     "Photos {r:aren't allowed} here.\nФотографировать здесь нельзя."
    ],
    [
     "Вопрос",
     "{b:Is} … V3?\n{o:Was} … V3?",
     "{o:Was} the play {o:written} in 1600?\nПьесу написали в 1600 году?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Active → Passive: предмет вперёд, время то же",
    "head": [
     "Active",
     "Passive"
    ],
    "rows": [
     [
      "{g:Millions of people} visit {p:the museum}.\nМиллионы людей посещают музей.",
      "{p:The museum} {b:is visited} by {g:millions of people}.\nМузей посещают миллионы людей."
     ],
     [
      "{g:Gaston Leroux} wrote {p:the novel}.\nГастон Леру написал роман.",
      "{p:The novel} {o:was written} by {g:Gaston Leroux}.\nРоман написал Гастон Леру."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "The tickets is sold online.",
    "good": "The tickets are sold online.",
    "why": "Билетов много — *are*."
   },
   {
    "bad": "The castle was build in 1500.",
    "good": "The castle was built in 1500.",
    "why": "После be — V3: build — built — *built*."
   },
   {
    "bad": "The museum visited by millions of people.",
    "good": "The museum is visited by millions of people.",
    "why": "Без *am / is / are / was / were* пассива нет."
   }
  ],
  "remember": "Три шага: 1) {p:предмет} — в начало; 2) {b:be} в *том же времени* + V3 (visit → {b:is visited}, wrote → {o:was written}); 3) кто делал — после *by*, если это важно.",
  "note": "V3 неправильных глаголов из урока: build — *built*, write — *written*, make — *made*, sell — *sold*, hold — *held*, speak — *spoken*, show — *shown*, take — *taken*.",
  "examples": [
   {
    "en": "The Phantom of the Opera was written by Gaston Leroux.",
    "ru": "«Призрак Оперы» написал Гастон Леру."
   },
   {
    "en": "The figures at Madame Tussauds are made of wax.",
    "ru": "Фигуры в музее мадам Тюссо сделаны из воска."
   },
   {
    "en": "Tickets aren't sold at the door.",
    "ru": "Билеты у входа не продают."
   },
   {
    "en": "Was the theme park opened last year?",
    "ru": "Парк развлечений открыли в прошлом году?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "say": "Выбери, что подходит в пропуск.",
   "hint": "С предметом что-то делают — *be* + V3. Сейчас, обычно — *am / is / are*. В прошлом — *was / were*.",
   "items": [
    {
     "q": "The new theme park ___ by thousands of people every summer.",
     "opts": [
      {
       "t": "is visited",
       "ok": true,
       "why": "Парк посещают люди, а не он сам — пассив. Каждое лето — Present: *is visited*."
      },
      {
       "t": "visits",
       "why": "*visits* — как будто парк сам кого-то посещает. Его посещают: *is visited*."
      },
      {
       "t": "was visited",
       "why": "*was* — о прошлом. А every summer — так бывает всегда: *is visited*."
      }
     ],
     "retry": {
      "q": "Popcorn and drinks ___ in the cinema foyer every day.",
      "opts": [
       {
        "t": "are sold",
        "ok": true,
        "why": "Попкорн продают, а не он сам продаёт — пассив. Каждый день — Present: *are sold*."
       },
       {
        "t": "sell",
        "why": "*sell* — как будто попкорн сам продаёт. Его продают: *are sold*."
       },
       {
        "t": "were sold",
        "why": "*were* — о прошлом. А every day — так бывает всегда: *are sold*."
       }
      ]
     }
    },
    {
     "q": "Our town's theatre ___ in 1885.",
     "opts": [
      {
       "t": "was built",
       "ok": true,
       "why": "Театр построили давно — Past: *was built*."
      },
      {
       "t": "is built",
       "why": "*is built* — о том, что бывает сейчас, обычно. А 1885 — прошлое: *was built*."
      },
      {
       "t": "built",
       "why": "Без *was* получается, что театр сам что-то построил. Нужно *was built*."
      }
     ],
     "retry": {
      "q": "The first Harry Potter book ___ in 1997.",
      "opts": [
       {
        "t": "was published",
        "ok": true,
        "why": "Книгу издали давно — Past: *was published*."
       },
       {
        "t": "is published",
        "why": "*is published* — о том, что бывает сейчас, обычно. А 1997 — прошлое: *was published*."
       },
       {
        "t": "published",
        "why": "Без *was* получается, что книга сама что-то издала. Нужно *was published*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди пассив",
   "hint": "Пассив — это *am / is / are / was / were* + V3. Ищи третью форму сразу после be.",
   "items": [
    {
     "task": "Нажми на все глаголы в третьей форме (V3), которые стоят в пассиве — после am / is / are / was / were.",
     "text": "Madame Tussauds is a famous museum in London. It was opened in 1835. Today the wax figures are made by a team of artists. Each figure takes months to finish. The museum is visited by millions of people every year.",
     "ok": [
      10,
      18,
      33
     ],
     "notes": {
      "2": "*is* здесь — просто «является». После него нет V3, это не пассив.",
      "10": "was *opened* — пассив, Past Simple: музей открыли.",
      "18": "are *made* — пассив, Present Simple: фигуры делают.",
      "26": "*takes* — обычный глагол: фигура «занимает» месяцы работы. Здесь нет be + V3.",
      "33": "is *visited* — пассив, Present Simple: музей посещают."
     },
     "why": "Пассив: was opened, are made, is visited — be + V3. is a museum и takes — не пассив.",
     "retry": {
      "task": "Нажми на все глаголы в третьей форме (V3), которые стоят в пассиве — после am / is / are / was / were.",
      "text": "The Phantom of the Opera is a famous musical. Its music was written by Andrew Lloyd Webber. The story is based on a novel by Gaston Leroux. The show is performed in many countries, and audiences love it.",
      "ok": [
       12,
       20,
       30
      ],
      "notes": {
       "5": "*is* здесь — просто «является». После него нет V3, это не пассив.",
       "12": "was *written* — пассив, Past Simple: музыку написали.",
       "20": "is *based* — пассив, Present Simple: история основана на романе.",
       "30": "is *performed* — пассив, Present Simple: мюзикл ставят.",
       "36": "*love* — обычный глагол: зрители любят мюзикл. Здесь нет be + V3."
      },
      "why": "Пассив: was written, is based, is performed — be + V3. is a musical и love — не пассив."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в пассиве: am / is / are / was / were + V3. Сокращения (aren't, wasn't) тоже засчитаем.",
   "hint": "Сначала время: обычно, каждый год — *is / are*; в прошлом — *was / were*. Потом число: один — is / was, много — are / were. В конце — V3.",
   "items": [
    {
     "q": "These days, tickets for most concerts ___ (sell) online.",
     "answers": [
      "are sold"
     ],
     "why": "Билеты продают (обычно, сейчас), билетов много — *are sold*.",
     "wrong": [
      {
       "a": [
        "sell",
        "sold"
       ],
       "why": "Билеты сами не продают — нужен пассив: *are sold*."
      },
      {
       "a": [
        "is sold"
       ],
       "why": "Билетов много — *are*: are sold."
      },
      {
       "a": [
        "were sold"
       ],
       "why": "*were* — о прошлом. These days — сейчас: *are sold*."
      },
      {
       "a": [
        "are sell",
        "are selled"
       ],
       "why": "После are — V3: sell — sold — *sold*."
      }
     ],
     "other": "Нужно: are + V3.",
     "retry": {
      "q": "In our town, the summer festival ___ (hold) in the main square every year.",
      "answers": [
       "is held"
      ],
      "why": "Фестиваль проводят (каждый год), он один — *is held*.",
      "wrong": [
       {
        "a": [
         "holds",
         "held"
        ],
        "why": "Фестиваль сам себя не проводит — нужен пассив: *is held*."
       },
       {
        "a": [
         "are held"
        ],
        "why": "Фестиваль один — *is*: is held."
       },
       {
        "a": [
         "was held"
        ],
        "why": "*was* — о прошлом. Every year — так бывает всегда: *is held*."
       },
       {
        "a": [
         "is hold",
         "is holded"
        ],
        "why": "После is — V3: hold — held — *held*."
       }
      ],
      "other": "Нужно: is + V3."
     }
    },
    {
     "q": "The old cinema in our street ___ (destroy) by a fire in 2010.",
     "answers": [
      "was destroyed"
     ],
     "why": "Кинотеатр разрушил пожар, в 2010 — Past, он один: *was destroyed*.",
     "wrong": [
      {
       "a": [
        "destroyed"
       ],
       "why": "Без was получается, что кинотеатр сам что-то разрушил. Нужно *was destroyed*."
      },
      {
       "a": [
        "is destroyed"
       ],
       "why": "*is* — о настоящем. В 2010 — прошлое: *was destroyed*."
      },
      {
       "a": [
        "were destroyed"
       ],
       "why": "Кинотеатр один — *was*: was destroyed."
      }
     ],
     "other": "Нужно: was + V3.",
     "retry": {
      "q": "These pictures ___ (paint) by a local artist in 1920.",
      "answers": [
       "were painted"
      ],
      "why": "Картины написал художник, в 1920 — Past, их много: *were painted*.",
      "wrong": [
       {
        "a": [
         "painted"
        ],
        "why": "Без were получается, что картины сами что-то нарисовали. Нужно *were painted*."
       },
       {
        "a": [
         "are painted"
        ],
        "why": "*are* — о настоящем. В 1920 — прошлое: *were painted*."
       },
       {
        "a": [
         "was painted"
        ],
        "why": "Картин много — *were*: were painted."
       }
      ],
      "other": "Нужно: were + V3."
     }
    },
    {
     "q": "Sorry, photos ___ (not / allow) inside the theatre.",
     "answers": [
      "aren't allowed",
      "are not allowed"
     ],
     "why": "Фотографировать нельзя (сейчас, всегда), фото много — *aren't allowed*.",
     "wrong": [
      {
       "a": [
        "don't allow",
        "do not allow"
       ],
       "why": "Фото сами ничего не разрешают — нужен пассив: *aren't allowed*."
      },
      {
       "a": [
        "isn't allowed",
        "is not allowed"
       ],
       "why": "photos — много: *aren't allowed*."
      },
      {
       "a": [
        "not allowed"
       ],
       "why": "Не хватает be: *aren't allowed*."
      }
     ],
     "other": "Нужно: aren't + V3.",
     "retry": {
      "q": "The Phantom of the Opera ___ (not / write) by Shakespeare!",
      "answers": [
       "wasn't written",
       "was not written"
      ],
      "why": "Роман написан давно — Past, отрицание: *wasn't written*.",
      "wrong": [
       {
        "a": [
         "didn't write",
         "did not write"
        ],
        "why": "Роман сам ничего не писал — нужен пассив: *wasn't written*."
       },
       {
        "a": [
         "isn't written",
         "is not written"
        ],
        "why": "Роман написали в прошлом: *wasn't written*."
       },
       {
        "a": [
         "wasn't wrote",
         "was not wrote",
         "wasn't writed"
        ],
        "why": "После wasn't — V3: write — wrote — *written*."
       }
      ],
      "other": "Нужно: wasn't + V3."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Active или Passive?",
   "say": "Разложи предложения по столбикам.",
   "hint": "Active — кто-то делает сам (The band plays). Passive — с предметом что-то делают: *be* + V3 (The songs are written).",
   "items": [
    {
     "cols": [
      "Active: делает сам",
      "Passive: с ним что-то делают"
     ],
     "why": "В пассиве всегда есть am / is / are / was / were + V3. В активе — обычный глагол.",
     "cards": [
      {
       "t": "The band plays every Friday.",
       "c": 0,
       "why": "Группа играет *сама* — Active."
      },
      {
       "t": "The songs are written by the singer.",
       "c": 1,
       "why": "*are written* — песни пишет певец: Passive."
      },
      {
       "t": "Thousands of fans visited the festival.",
       "c": 0,
       "why": "Фанаты *сами* посетили фестиваль — Active."
      },
      {
       "t": "The festival was visited by thousands of fans.",
       "c": 1,
       "why": "*was visited* — фестиваль посетили: Passive."
      },
      {
       "t": "The theatre was built in 1900.",
       "c": 1,
       "why": "*was built* — театр построили: Passive."
      },
      {
       "t": "We bought our tickets online.",
       "c": 0,
       "why": "Мы *сами* купили билеты — Active."
      }
     ],
     "retry": {
      "cols": [
       "Active: делает сам",
       "Passive: с ним что-то делают"
      ],
      "why": "В пассиве всегда есть am / is / are / was / were + V3. В активе — обычный глагол.",
      "cards": [
       {
        "t": "My brother collects comics.",
        "c": 0,
        "why": "Брат *сам* собирает комиксы — Active."
       },
       {
        "t": "The comics are drawn by hand.",
        "c": 1,
        "why": "*are drawn* — комиксы рисуют: Passive."
       },
       {
        "t": "The children enjoyed the show.",
        "c": 0,
        "why": "Дети *сами* получили удовольствие — Active."
       },
       {
        "t": "The show was watched by the whole school.",
        "c": 1,
        "why": "*was watched* — шоу смотрели: Passive."
       },
       {
        "t": "The park was opened in 2015.",
        "c": 1,
        "why": "*was opened* — парк открыли: Passive."
       },
       {
        "t": "We watched a great film last night.",
        "c": 0,
        "why": "Мы *сами* смотрели фильм — Active."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Экскурсия в театр",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Пассив: *be* + V3. Вопрос: *Is / Are / Was / Were* + предмет + V3? Один — is / was, много — are / were.",
   "items": [
    {
     "names": [
      "Alex",
      "Zoe"
     ],
     "scene": "Алекс и Зоя на экскурсии в старом театре.",
     "lines": [
      {
       "who": 1,
       "t": "Wow, this theatre is beautiful! When ___ it built?",
       "opts": [
        {
         "t": "was",
         "ok": true,
         "why": "Вопрос в пассиве о прошлом: *Was* it built?"
        },
        {
         "t": "is",
         "why": "*is* — о настоящем. Строили театр в прошлом: *was*."
        },
        {
         "t": "did",
         "why": "В пассиве вопрос строят с be, а не с did: When *was* it built?"
        }
       ]
      },
      {
       "who": 0,
       "t": "In 1905. It ___ by a famous architect.",
       "opts": [
        {
         "t": "was designed",
         "ok": true,
         "why": "Театр спроектировал архитектор, давно — *was designed*."
        },
        {
         "t": "designed",
         "why": "Без was получается, что театр сам что-то спроектировал. Нужно *was designed*."
        },
        {
         "t": "is designed",
         "why": "*is* — о настоящем. Это было в 1905 году: *was designed*."
        }
       ]
      },
      {
       "who": 1,
       "t": "How often ___ plays performed here?",
       "opts": [
        {
         "t": "are",
         "ok": true,
         "why": "Спектакли ставят обычно, их много — *are* performed."
        },
        {
         "t": "do",
         "why": "В пассиве вопрос строят с be, а не с do: How often *are* plays performed?"
        },
        {
         "t": "is",
         "why": "plays — много: *are* performed."
        }
       ]
      },
      {
       "who": 0,
       "t": "Every evening. And the best seats ___ months before the show!",
       "opts": [
        {
         "t": "are booked",
         "ok": true,
         "why": "Места бронируют (обычно), их много — *are booked*."
        },
        {
         "t": "book",
         "why": "Места сами себя не бронируют — нужен пассив: *are booked*."
        },
        {
         "t": "are book",
         "why": "После are — V3: *booked*."
        }
       ]
      }
     ],
     "why": "О прошлом — was + V3 (was built, was designed); о том, что бывает обычно, — are + V3 (are performed, are booked).",
     "retry": {
      "names": [
       "Ben",
       "Lucy"
      ],
      "scene": "Бен и Люси в музее восковых фигур мадам Тюссо.",
      "lines": [
       {
        "who": 0,
        "t": "Look at that footballer! Wait… is he real?"
       },
       {
        "who": 1,
        "t": "No, silly! All the figures here ___ of wax.",
        "opts": [
         {
          "t": "are made",
          "ok": true,
          "why": "Фигуры делают из воска, их много — *are made*."
         },
         {
          "t": "make",
          "why": "Фигуры сами ничего не делают — нужен пассив: *are made*."
         },
         {
          "t": "is made",
          "why": "figures — много: *are made*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Amazing! When ___ the museum opened?",
        "opts": [
         {
          "t": "was",
          "ok": true,
          "why": "Вопрос в пассиве о прошлом: When *was* the museum opened?"
         },
         {
          "t": "did",
          "why": "В пассиве вопрос строят с be, а не с did: When *was* the museum opened?"
         },
         {
          "t": "is",
          "why": "*is* — о настоящем. Музей открыли в прошлом: *was*."
         }
        ]
       },
       {
        "who": 1,
        "t": "It ___ in London in 1835.",
        "opts": [
         {
          "t": "was opened",
          "ok": true,
          "why": "Музей открыли давно — *was opened*."
         },
         {
          "t": "is opened",
          "why": "*is* — о настоящем. Это было в 1835 году: *was opened*."
         },
         {
          "t": "was open",
          "why": "*open* — не V3. После was нужна третья форма: *opened*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Can I take a selfie with him?"
       },
       {
        "who": 1,
        "t": "Sure, photos ___ here.",
        "opts": [
         {
          "t": "are allowed",
          "ok": true,
          "why": "Фотографировать разрешают (всегда), фото много — *are allowed*."
         },
         {
          "t": "allow",
          "why": "Фото сами ничего не разрешают — нужен пассив: *are allowed*."
         },
         {
          "t": "is allowed",
          "why": "photos — много: *are allowed*."
         }
        ]
       }
      ],
      "why": "О прошлом — was + V3 (was opened); о том, что бывает обычно, — are + V3 (are made, are allowed)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Active → Passive",
   "say": "Перепиши предложение в пассиве.",
   "hint": "Предмет — в начало. Время не меняй: Present → *am / is / are* + V3, Past → *was / were* + V3. Кто делал — после *by*.",
   "items": [
    {
     "src": "People speak English all over the world.",
     "task": "Начни с *English*. Кто говорит (people), не называй.",
     "answers": [
      "English is spoken all over the world."
     ],
     "why": "speak — Present Simple → *is spoken*. People — «люди вообще», их не называем.",
     "wrong": [
      {
       "a": [
        "English speaks all over the world."
       ],
       "why": "Язык сам не говорит — нужен пассив: *is spoken*."
      },
      {
       "a": [
        "English was spoken all over the world."
       ],
       "why": "Время не меняем: speak — Present → *is spoken*."
      },
      {
       "a": [
        "English is speaked all over the world.",
        "English is spoke all over the world.",
        "English is speak all over the world."
       ],
       "why": "После is — V3: speak — spoke — *spoken*."
      },
      {
       "a": [
        "English is spoken by people all over the world."
       ],
       "why": "by people не нужно: и так ясно, что говорят люди. Правильно: English is spoken all over the world."
      }
     ],
     "other": "Схема: English is + V3 all over the world.",
     "retry": {
      "src": "They show cartoons on Saturday mornings.",
      "task": "Начни с *Cartoons*. Кто показывает (they), не называй.",
      "answers": [
       "Cartoons are shown on Saturday mornings."
      ],
      "why": "show — Present Simple, мультфильмов много → *are shown*.",
      "wrong": [
       {
        "a": [
         "Cartoons is shown on Saturday mornings."
        ],
        "why": "Мультфильмов много — *are shown*."
       },
       {
        "a": [
         "Cartoons were shown on Saturday mornings."
        ],
        "why": "Время не меняем: show — Present → *are shown*."
       },
       {
        "a": [
         "Cartoons are showed on Saturday mornings.",
         "Cartoons are show on Saturday mornings."
        ],
        "why": "После are — V3: show — showed — *shown*."
       },
       {
        "a": [
         "Cartoons are shown by them on Saturday mornings."
        ],
        "why": "by them не нужно: they — «кто-то», их не называем."
       }
      ],
      "other": "Схема: Cartoons are + V3 on Saturday mornings."
     }
    },
    {
     "src": "Gaston Leroux wrote The Phantom of the Opera.",
     "task": "Начни с *The Phantom of the Opera* и назови автора после *by*.",
     "answers": [
      "The Phantom of the Opera was written by Gaston Leroux."
     ],
     "why": "wrote — Past Simple → *was written*; автор — после *by*.",
     "wrong": [
      {
       "a": [
        "The Phantom of the Opera is written by Gaston Leroux."
       ],
       "why": "Время не меняем: wrote — Past → *was written*."
      },
      {
       "a": [
        "The Phantom of the Opera was wrote by Gaston Leroux.",
        "The Phantom of the Opera was writed by Gaston Leroux."
       ],
       "why": "После was — V3: write — wrote — *written*."
      },
      {
       "a": [
        "The Phantom of the Opera written by Gaston Leroux.",
        "The Phantom of the Opera wrote by Gaston Leroux."
       ],
       "why": "Не хватает *was*: was written."
      }
     ],
     "other": "Схема: The Phantom of the Opera was + V3 by Gaston Leroux.",
     "retry": {
      "src": "Leonardo da Vinci painted the Mona Lisa.",
      "task": "Начни с *The Mona Lisa* и назови художника после *by*.",
      "answers": [
       "The Mona Lisa was painted by Leonardo da Vinci."
      ],
      "why": "painted — Past Simple → *was painted*; художник — после *by*.",
      "wrong": [
       {
        "a": [
         "The Mona Lisa is painted by Leonardo da Vinci."
        ],
        "why": "Время не меняем: painted — Past → *was painted*."
       },
       {
        "a": [
         "The Mona Lisa was paint by Leonardo da Vinci."
        ],
        "why": "После was — V3: *painted*."
       },
       {
        "a": [
         "The Mona Lisa painted by Leonardo da Vinci."
        ],
        "why": "Не хватает *was*: was painted."
       }
      ],
      "other": "Схема: The Mona Lisa was + V3 by Leonardo da Vinci."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Пассив узнаём по *am / is / are / was / were* + V3.",
   "items": [
    {
     "q": "Какое предложение НЕ в пассиве?",
     "cards": [
      {
       "t": "The tickets were sold in an hour.",
       "why": "Пассив: *were sold* — билеты продали."
      },
      {
       "t": "The show is watched by millions.",
       "why": "Пассив: *is watched* — шоу смотрят."
      },
      {
       "t": "The actors performed brilliantly.",
       "ok": true,
       "why": "Здесь актёры *сами* играли — обычный глагол performed, без be. Это Active."
      },
      {
       "t": "The stage was decorated for the show.",
       "why": "Пассив: *was decorated* — сцену украсили."
      },
      {
       "t": "Popcorn is sold in the foyer.",
       "why": "Пассив: *is sold* — попкорн продают."
      }
     ],
     "why": "В пассиве — be + V3. The actors performed — актёры делали сами, это Active.",
     "retry": {
      "q": "Какое предложение НЕ в пассиве?",
      "cards": [
       {
        "t": "The band was formed in 2010.",
        "why": "Пассив: *was formed* — группу создали."
       },
       {
        "t": "The museum is visited by tourists.",
        "why": "Пассив: *is visited* — музей посещают."
       },
       {
        "t": "The children sang a song.",
        "ok": true,
        "why": "Здесь дети *сами* пели — обычный глагол sang, без be. Это Active."
       },
       {
        "t": "The film was shown on TV.",
        "why": "Пассив: *was shown* — фильм показали."
       },
       {
        "t": "The rides are checked every morning.",
        "why": "Пассив: *are checked* — аттракционы проверяют."
       }
      ],
      "why": "В пассиве — be + V3. The children sang — дети пели сами, это Active."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неё и впиши правильное слово.",
   "hint": "Проверь две вещи: после be — *V3*; be согласуется с предметом: один — is / was, много — are / were.",
   "items": [
    {
     "s": "The new skate park was build last summer.",
     "bad": 5,
     "fix": [
      "built"
     ],
     "why": "После was — V3: build — built — *built*.",
     "wrong": [
      {
       "a": [
        "builded",
        "building"
       ],
       "why": "Нужна третья форма: build — built — *built*."
      }
     ],
     "pick": {
      "4": "*was* стоит верно: парк один, это было в прошлом. Ошибка в глаголе после was."
     },
     "retry": {
      "s": "The castle was destroy in a storm in 1703.",
      "bad": 3,
      "fix": [
       "destroyed"
      ],
      "why": "После was — V3: *destroyed*.",
      "wrong": [
       {
        "a": [
         "destroying",
         "destroys"
        ],
        "why": "Нужна третья форма: *destroyed*."
       }
      ],
      "pick": {
       "2": "*was* стоит верно: замок один, это было в прошлом. Ошибка в глаголе после was."
      }
     }
    },
    {
     "s": "The tickets is sold at the box office.",
     "bad": 2,
     "fix": [
      "are"
     ],
     "why": "tickets — много: *are* sold.",
     "wrong": [
      {
       "a": [
        "were"
       ],
       "why": "Билеты продают обычно, сейчас — Present: *are*."
      }
     ],
     "pick": {
      "1": "*tickets* стоит верно. Посмотри, какое слово к нему не подходит."
     },
     "retry": {
      "s": "The rides at the funfair was checked yesterday.",
      "bad": 5,
      "fix": [
       "were"
      ],
      "why": "rides — много: *were* checked.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "Это было вчера — Past: *were*."
       }
      ],
      "pick": {
       "1": "*rides* стоит верно. Посмотри, какое слово к нему не подходит."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь: есть ли be, согласован ли он (is / are, was / were) и стоит ли после него V3.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "The play is performed every evening.",
       "ok": true,
       "why": "Всё верно: is + V3.",
       "brief": "is performed — верно."
      },
      {
       "s": "The tickets was sold in ten minutes.",
       "ok": false,
       "why": "tickets — много: *were* sold.",
       "brief": "Нужно: were sold."
      },
      {
       "s": "The museum was opened in 1990.",
       "ok": true,
       "why": "Всё верно: was + V3.",
       "brief": "was opened — верно."
      },
      {
       "s": "Romeo and Juliet written by Shakespeare.",
       "ok": false,
       "why": "Не хватает be: Romeo and Juliet *was written* by Shakespeare.",
       "brief": "Нужно: was written."
      },
      {
       "s": "Was the film made in Hollywood?",
       "ok": true,
       "why": "Всё верно: вопрос в пассиве — Was + предмет + V3.",
       "brief": "Вопрос — верно."
      }
     ],
     "why": "Пассив: am / is / are / was / were + V3. Без be — ошибка; tickets — were.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "The festival is held every August.",
        "ok": true,
        "why": "Всё верно: is + V3 (hold — held — held).",
        "brief": "is held — верно."
       },
       {
        "s": "These photos was taken in Paris.",
        "ok": false,
        "why": "photos — много: *were* taken.",
        "brief": "Нужно: were taken."
       },
       {
        "s": "The concert wasn't cancelled.",
        "ok": true,
        "why": "Всё верно: wasn't + V3.",
        "brief": "wasn't cancelled — верно."
       },
       {
        "s": "Harry Potter was write by J. K. Rowling.",
        "ok": false,
        "why": "После was — V3: was *written*.",
        "brief": "Нужно: was written."
       },
       {
        "s": "Are the costumes made by hand?",
        "ok": true,
        "why": "Всё верно: вопрос в пассиве — Are + предмет + V3.",
        "brief": "Вопрос — верно."
       }
      ],
      "why": "Пассив: am / is / are / was / were + V3. photos — were; после was — written."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Предмет + *was / were* + V3 (+ by + кто).",
   "items": [
    {
     "ru": "Пьесу «Ромео и Джульетта» написал Шекспир.",
     "words": [
      "Romeo",
      "and",
      "Juliet",
      "was",
      "written",
      "by",
      "Shakespeare"
     ],
     "extra": [
      "wrote"
     ],
     "answer": "Romeo and Juliet was written by Shakespeare.",
     "why": "Пьеса — предмет, она впереди: *was written* by Shakespeare.",
     "extraWhy": {
      "wrote": "*wrote* — вторая форма. После was нужна третья: *written*."
     },
     "other": "Начни с Romeo and Juliet, потом was + V3 и by.",
     "retry": {
      "ru": "Этот фильм сняли в Новой Зеландии.",
      "words": [
       "The",
       "film",
       "was",
       "made",
       "in",
       "New",
       "Zealand"
      ],
      "extra": [
       "make"
      ],
      "answer": "The film was made in New Zealand.",
      "why": "Фильм — предмет, он впереди: *was made*.",
      "extraWhy": {
       "make": "*make* — первая форма. После was нужна третья: *made*."
      },
      "other": "Начни с The film, потом was + V3."
     }
    }
   ]
  }
 ]
};
