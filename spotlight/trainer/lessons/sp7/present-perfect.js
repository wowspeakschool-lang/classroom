/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-present-perfect",
 "grade": 7,
 "group": "10+",
 "module": "Module 6 · Having fun",
 "topic": "Present Perfect",
 "title": "Present Perfect: have / has + V3",
 "memo": {
  "rule": "Present Perfect — *have / has + V3*. Говорим о том, что *уже случилось* и важно *сейчас* (есть результат), а *когда* именно — не говорим.",
  "table": {
   "head": [
    "",
    "I / you / we / they",
    "he / she / it"
   ],
   "rows": [
    [
     "{g:+}",
     "I {o:have} lost my ticket.\nЯ потерял билет.",
     "Kate {b:has} lost her ticket.\nКейт потеряла билет."
    ],
    [
     "Коротко",
     "I{o:'ve}, you{o:'ve}, we{o:'ve}, they{o:'ve}",
     "he{b:'s}, she{b:'s}, it{b:'s}"
    ]
   ]
  },
  "tables": [
   {
    "title": "V3 — третья форма глагола",
    "head": [
     "Глагол",
     "V3",
     "Пример"
    ],
    "rows": [
     [
      "visit\nplay",
      "visit{o:ed}\nplay{o:ed}",
      "We've {o:visited} a theme park.\nМы побывали в парке развлечений."
     ],
     [
      "lose\nbuy",
      "{p:lost}\n{p:bought}",
      "I've {p:bought} a new camera.\nЯ купил новый фотоаппарат."
     ],
     [
      "break\ntake",
      "{p:broken}\n{p:taken}",
      "She's {p:broken} her arm.\nОна сломала руку."
     ],
     [
      "see\nwrite",
      "{p:seen}\n{p:written}",
      "I've {p:seen} this film.\nЯ смотрел этот фильм."
     ]
    ]
   },
   {
    "title": "Когда нужен Present Perfect",
    "head": [
     "",
     "Пример",
     "Что важно"
    ],
    "rows": [
     [
      "Результат",
      "I've lost my key.\nЯ потерял ключ.",
      "ключа нет *сейчас* — не могу открыть дверь"
     ],
     [
      "Когда — не сказано",
      "I've seen this film.\nЯ видел этот фильм.",
      "важен сам факт, а не день"
     ],
     [
      "{r:Время названо}",
      "I saw it {r:yesterday}.\nЯ видел его вчера.",
      "это уже *Past Simple*"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She have broken her arm.",
    "good": "She has broken her arm.",
    "why": "he / she / it — *has*."
   },
   {
    "bad": "I have lose my key.",
    "good": "I have lost my key.",
    "why": "После have — V3: lose — lost — *lost*."
   },
   {
    "bad": "Tom has took lots of photos.",
    "good": "Tom has taken lots of photos.",
    "why": "V3, а не V2: take — took — *taken*."
   }
  ],
  "remember": "have / has + *V3*. У правильных глаголов V3 = +ed (visited), у неправильных — третья колонка таблицы: see — saw — *seen*.",
  "note": "Если называем, *когда* это было (yesterday, last week, in 2020), — это уже Past Simple: I saw it yesterday.",
  "examples": [
   {
    "en": "Oh no! I've lost my ticket.",
    "ru": "Ой, нет! Я потерял билет."
   },
   {
    "en": "Kate has broken her arm, so she can't go canoeing.",
    "ru": "Кейт сломала руку, поэтому не может кататься на каноэ."
   },
   {
    "en": "We have visited lots of theme parks.",
    "ru": "Мы побывали во многих парках развлечений."
   },
   {
    "en": "I've seen this film. It's great!",
    "ru": "Я видел этот фильм. Он отличный!"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Соедини глагол и его V3",
   "hint": "V3 — третья колонка таблицы неправильных глаголов: see — saw — *seen*.",
   "items": [
    {
     "pairs": [
      {
       "l": "lose",
       "r": "lost",
       "why": "lose — lost — *lost*: V2 и V3 одинаковые."
      },
      {
       "l": "break",
       "r": "broken",
       "why": "break — broke — *broken*."
      },
      {
       "l": "take",
       "r": "taken",
       "why": "take — took — *taken*."
      },
      {
       "l": "see",
       "r": "seen",
       "why": "see — saw — *seen*."
      },
      {
       "l": "buy",
       "r": "bought",
       "why": "buy — bought — *bought*."
      },
      {
       "l": "write",
       "r": "written",
       "why": "write — wrote — *written* (две t)."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "eat",
        "r": "eaten",
        "why": "eat — ate — *eaten*."
       },
       {
        "l": "go",
        "r": "gone",
        "why": "go — went — *gone*."
       },
       {
        "l": "ride",
        "r": "ridden",
        "why": "ride — rode — *ridden* (две d)."
       },
       {
        "l": "win",
        "r": "won",
        "why": "win — won — *won*."
       },
       {
        "l": "make",
        "r": "made",
        "why": "make — made — *made*."
       },
       {
        "l": "swim",
        "r": "swum",
        "why": "swim — swam — *swum*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "I / you / we / they (и несколько человек) — *have*, he / she / it (одно лицо или предмет) — *has*. После них — V3.",
   "items": [
    {
     "q": "My brother ___ his leg, so he can't play football.",
     "opts": [
      {
       "t": "has broken",
       "ok": true,
       "why": "My brother — он (he): *has* + V3 broken. Результат сейчас: не может играть."
      },
      {
       "t": "have broken",
       "why": "My brother — он (he), поэтому *has*, а не have."
      },
      {
       "t": "has broke",
       "why": "*broke* — это V2. После has нужна V3: *broken*."
      }
     ],
     "retry": {
      "q": "Mum ___ a cake for the party. It looks delicious!",
      "opts": [
       {
        "t": "has made",
        "ok": true,
        "why": "Mum — она (she): *has* + V3 made. Торт уже готов — результат сейчас."
       },
       {
        "t": "have made",
        "why": "Mum — она (she), поэтому *has*, а не have."
       },
       {
        "t": "has make",
        "why": "После has нужна V3: make — made — *made*."
       }
      ]
     }
    },
    {
     "q": "We ___ all the rides in the park!",
     "opts": [
      {
       "t": "have tried",
       "ok": true,
       "why": "We — *have* + V3 tried (try → tri{o:ed})."
      },
      {
       "t": "has tried",
       "why": "*has* — только для he / she / it. С we — *have*."
      },
      {
       "t": "have try",
       "why": "После have нужна V3: try → *tried*."
      }
     ],
     "retry": {
      "q": "My friends ___ a big sandcastle on the beach.",
      "opts": [
       {
        "t": "have built",
        "ok": true,
        "why": "My friends — они (they): *have* + V3 built."
       },
       {
        "t": "has built",
        "why": "My friends — они (they), поэтому *have*, а не has."
       },
       {
        "t": "have build",
        "why": "После have нужна V3: build — built — *built*."
       }
      ]
     }
    },
    {
     "q": "Look! Somebody ___ the window.",
     "opts": [
      {
       "t": "has broken",
       "ok": true,
       "why": "Somebody — «кто-то», один человек: *has* + V3 broken. Окно разбито — результат виден сейчас."
      },
      {
       "t": "have broken",
       "why": "*somebody* — это один человек (как he), поэтому *has*."
      },
      {
       "t": "has broke",
       "why": "*broke* — это V2. После has нужна V3: *broken*."
      }
     ],
     "retry": {
      "q": "Oh no! The dog ___ my sandwich!",
      "opts": [
       {
        "t": "has eaten",
        "ok": true,
        "why": "The dog — it: *has* + V3 eaten. Бутерброда нет — результат сейчас."
       },
       {
        "t": "have eaten",
        "why": "The dog — оно (it), поэтому *has*."
       },
       {
        "t": "has ate",
        "why": "*ate* — это V2. После has нужна V3: *eaten*."
       }
      ]
     }
    },
    {
     "q": "I ___ my homework. Can I go out now?",
     "opts": [
      {
       "t": "have done",
       "ok": true,
       "why": "I — *have* + V3 done. Уроки сделаны — поэтому можно гулять."
      },
      {
       "t": "have did",
       "why": "*did* — это V2. После have нужна V3: do — did — *done*."
      },
      {
       "t": "has done",
       "why": "*has* — только для he / she / it. С I — *have*."
      }
     ],
     "retry": {
      "q": "You ___ lots of photos today!",
      "opts": [
       {
        "t": "have taken",
        "ok": true,
        "why": "You — *have* + V3 taken."
       },
       {
        "t": "have took",
        "why": "*took* — это V2. После have нужна V3: take — took — *taken*."
       },
       {
        "t": "has taken",
        "why": "*has* — только для he / she / it. С you — *have*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Поставь глагол в Present Perfect. Можно писать полностью (has made) или коротко ('s made).",
   "hint": "I / you / we / they (и несколько человек) — *have*, he / she / it (одно лицо или предмет) — *has*. Дальше — V3 (правильные: +ed).",
   "items": [
    {
     "q": "Look! Dad ___ (make) pancakes for breakfast.",
     "answers": [
      "has made",
      "'s made"
     ],
     "why": "Dad — он (he): *has* + V3 made.",
     "wrong": [
      {
       "a": [
        "have made",
        "'ve made"
       ],
       "why": "Dad — он (he), поэтому *has*."
      },
      {
       "a": [
        "has make",
        "made",
        "has maked"
       ],
       "why": "Нужно has + V3: make — made — *made*."
      }
     ],
     "other": "has + V3 глагола make.",
     "retry": {
      "q": "Hurry up! The film ___ (start).",
      "answers": [
       "has started",
       "'s started"
      ],
      "why": "The film — оно (it): *has* + V3 started.",
      "wrong": [
       {
        "a": [
         "have started",
         "'ve started"
        ],
        "why": "The film — оно (it), поэтому *has*."
       },
       {
        "a": [
         "has start",
         "started",
         "starts"
        ],
        "why": "Нужно has + V3: start → *started*."
       }
      ],
      "other": "has + V3 глагола start."
     }
    },
    {
     "q": "We ___ (visit) Legoland three times.",
     "answers": [
      "have visited",
      "'ve visited"
     ],
     "why": "We — *have* + V3 visited.",
     "wrong": [
      {
       "a": [
        "has visited",
        "'s visited"
       ],
       "why": "*has* — только для he / she / it. С we — *have*."
      },
      {
       "a": [
        "have visit",
        "visited"
       ],
       "why": "Нужно have + V3: visit → *visited*."
      }
     ],
     "other": "have + V3 глагола visit.",
     "retry": {
      "q": "My cousins ___ (move) to a new flat.",
      "answers": [
       "have moved",
       "'ve moved"
      ],
      "why": "My cousins — они (they): *have* + V3 moved.",
      "wrong": [
       {
        "a": [
         "has moved",
         "'s moved"
        ],
        "why": "My cousins — они (they), поэтому *have*."
       },
       {
        "a": [
         "have move",
         "moved"
        ],
        "why": "Нужно have + V3: move → *moved*."
       }
      ],
      "other": "have + V3 глагола move."
     }
    },
    {
     "q": "Oh no! I ___ (lose) my ticket for the roller coaster.",
     "answers": [
      "have lost",
      "'ve lost"
     ],
     "why": "I — *have* + V3 lost. Результат: билета нет — не пустят на горку.",
     "wrong": [
      {
       "a": [
        "has lost",
        "'s lost"
       ],
       "why": "*has* — только для he / she / it. С I — *have*."
      },
      {
       "a": [
        "have lose",
        "have losed",
        "lost"
       ],
       "why": "Нужно have + V3: lose — lost — *lost*."
      }
     ],
     "other": "have + V3 глагола lose.",
     "retry": {
      "q": "Sorry, I ___ (forget) your name.",
      "answers": [
       "have forgotten",
       "'ve forgotten"
      ],
      "why": "I — *have* + V3 forgotten: forget — forgot — *forgotten*.",
      "wrong": [
       {
        "a": [
         "have forgot",
         "'ve forgot",
         "forgot"
        ],
        "why": "*forgot* — это V2. После have нужна V3: *forgotten*."
       },
       {
        "a": [
         "has forgotten",
         "'s forgotten"
        ],
        "why": "*has* — только для he / she / it. С I — *have*."
       }
      ],
      "other": "have + V3 глагола forget."
     }
    },
    {
     "q": "Ann ___ (write) a story about her summer camp.",
     "answers": [
      "has written",
      "'s written"
     ],
     "why": "Ann — она (she): *has* + V3 written (две t).",
     "wrong": [
      {
       "a": [
        "has wrote",
        "'s wrote",
        "wrote"
       ],
       "why": "*wrote* — это V2. После has нужна V3: *written*."
      },
      {
       "a": [
        "have written",
        "'ve written"
       ],
       "why": "Ann — она (she), поэтому *has*."
      },
      {
       "a": [
        "has writen",
        "'s writen"
       ],
       "why": "В written две t: writ{o:t}en."
      }
     ],
     "other": "has + V3 глагола write.",
     "retry": {
      "q": "Tom ___ (win) a prize in the drama competition.",
      "answers": [
       "has won",
       "'s won"
      ],
      "why": "Tom — он (he): *has* + V3 won.",
      "wrong": [
       {
        "a": [
         "have won",
         "'ve won"
        ],
        "why": "Tom — он (he), поэтому *has*."
       },
       {
        "a": [
         "has win",
         "has winned",
         "won"
        ],
        "why": "Нужно has + V3: win — won — *won*."
       }
      ],
      "other": "has + V3 глагола win."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "День в парке развлечений",
   "hint": "have / has + V3. Ищи результат «сейчас»: чего-то уже нет или что-то уже готово.",
   "items": [
    {
     "names": [
      "Ella",
      "Sam"
     ],
     "scene": "Элла и Сэм весь день в парке развлечений. Пора на последний аттракцион.",
     "lines": [
      {
       "who": 0,
       "t": "Let's go on the roller coaster again!"
      },
      {
       "who": 1,
       "t": "Wait… Oh no! I ___ my ticket!",
       "opts": [
        {
         "t": "'ve lost",
         "ok": true,
         "why": "I — have ('ve) + V3 lost. Билета нет сейчас — это результат."
        },
        {
         "t": "'s lost",
         "why": "'s = has — только для he / she / it. С I — *'ve* (have)."
        },
        {
         "t": "'ve lose",
         "why": "После have нужна V3: lose — lost — *lost*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Don't worry. Dad ___ the tickets in his bag.",
       "opts": [
        {
         "t": "has put",
         "ok": true,
         "why": "Dad — он (he): *has* + V3 put (put — put — put)."
        },
        {
         "t": "have put",
         "why": "Dad — он (he), поэтому *has*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Phew! Look, Ella! We ___ so many photos today.",
       "opts": [
        {
         "t": "have taken",
         "ok": true,
         "why": "We — *have* + V3 taken."
        },
        {
         "t": "have took",
         "why": "*took* — V2. После have нужна V3: *taken*."
        },
        {
         "t": "has taken",
         "why": "*has* — только для he / she / it. С we — *have*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And I ___ the best day ever!",
       "opts": [
        {
         "t": "'ve had",
         "ok": true,
         "why": "I — have ('ve) + V3 had: have — had — *had*."
        },
        {
         "t": "'ve have",
         "why": "После have нужна V3: have — had — *had*."
        }
       ]
      }
     ],
     "why": "Present Perfect: have / has + V3. Говорим о том, что уже случилось и важно сейчас.",
     "retry": {
      "names": [
       "Mia",
       "Jack"
      ],
      "scene": "Мия и Джек в летнем лагере. Мия опоздала к обеду.",
      "lines": [
       {
        "who": 0,
        "t": "Hi, Jack! Where is everybody?"
       },
       {
        "who": 1,
        "t": "They ___ to the lake. The canoeing starts at two.",
        "opts": [
         {
          "t": "'ve gone",
          "ok": true,
          "why": "They — have ('ve) + V3 gone: go — went — *gone*. Их нет здесь сейчас — результат."
         },
         {
          "t": "'ve went",
          "why": "*went* — V2. После have нужна V3: *gone*."
         },
         {
          "t": "'s gone",
          "why": "'s = has — только для he / she / it. С they — *'ve* (have)."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no! I'm hungry. Is there any food left?"
       },
       {
        "who": 1,
        "t": "Sorry, the boys ___ all the pizza.",
        "opts": [
         {
          "t": "have eaten",
          "ok": true,
          "why": "The boys — они (they): *have* + V3 eaten. Пиццы нет — результат."
         },
         {
          "t": "has eaten",
          "why": "The boys — они (they), поэтому *have*."
         },
         {
          "t": "have ate",
          "why": "*ate* — V2. После have нужна V3: *eaten*."
         }
        ]
       },
       {
        "who": 1,
        "t": "But don't worry. The cook ___ you a sandwich.",
        "opts": [
         {
          "t": "has made",
          "ok": true,
          "why": "The cook — он/она (he / she): *has* + V3 made."
         },
         {
          "t": "have made",
          "why": "The cook — один человек (he / she), поэтому *has*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! Thanks, Jack!"
       }
      ],
      "why": "Present Perfect: have / has + V3. Говорим о том, что уже случилось и важно сейчас."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди V3",
   "hint": "V3 стоит сразу после have / has ('ve / 's). У правильных глаголов она на -ed.",
   "items": [
    {
     "task": "Нажми на все глаголы в форме V3 после have / has.",
     "text": "What a day at the camp! Tom has fallen into the lake. Kate and Mia have built a raft, and I have taken lots of photos. Our teacher has made a big fire, and now we are cooking sausages.",
     "ok": [
      8,
      16,
      22,
      29
     ],
     "notes": {
      "8": "fall — fell — *fallen*.",
      "16": "build — built — *built*.",
      "21": "*have* — это часть Present Perfect, но не V3. Отмечать нужно слово после него.",
      "22": "take — took — *taken*.",
      "29": "make — made — *made*.",
      "37": "*cooking* — форма на -ing (are cooking — «жарим сейчас»), это не V3."
     },
     "why": "Present Perfect = have / has + V3. V3 — слово сразу после have / has.",
     "retry": {
      "task": "Нажми на все глаголы в форме V3 после have / has.",
      "text": "Look at our new house! Dad has painted the kitchen, and Mum has bought new curtains. My brother and I have chosen our rooms. We have put all our books on the shelves, and now we are having a party.",
      "ok": [
       7,
       13,
       21,
       26
      ],
      "notes": {
       "7": "paint → paint{o:ed} — правильный глагол.",
       "12": "*has* — это часть Present Perfect, но не V3. Отмечать нужно слово после него.",
       "13": "buy — bought — *bought*.",
       "21": "choose — chose — *chosen*.",
       "26": "put — put — *put*: все три формы одинаковые.",
       "37": "*having* — форма на -ing (are having — «устраиваем сейчас»), это не V3."
      },
      "why": "Present Perfect = have / has + V3. V3 — слово сразу после have / has."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Что случилось?",
   "say": "Объясни, что произошло, — используй слова в скобках и Present Perfect.",
   "hint": "Результат виден сейчас → have / has + V3. he / she / it — has.",
   "items": [
    {
     "src": "Kate can't walk. (break her leg)",
     "task": "Начни с *She*.",
     "answers": [
      "She has broken her leg.",
      "She's broken her leg."
     ],
     "why": "She — *has* + V3 broken. Результат: не может ходить.",
     "wrong": [
      {
       "a": [
        "She has broke her leg.",
        "She's broke her leg."
       ],
       "why": "*broke* — V2. После has нужна V3: *broken*."
      },
      {
       "a": [
        "She have broken her leg.",
        "She broke her leg."
       ],
       "why": "Нужен Present Perfect: She *has* broken her leg."
      }
     ],
     "other": "She + has + V3 (break — broke — broken) + her leg.",
     "retry": {
      "src": "Tom can't open the door. (lose his key)",
      "task": "Начни с *He*.",
      "answers": [
       "He has lost his key.",
       "He's lost his key."
      ],
      "why": "He — *has* + V3 lost. Результат: не может открыть дверь.",
      "wrong": [
       {
        "a": [
         "He have lost his key.",
         "He lost his key."
        ],
        "why": "Нужен Present Perfect: He *has* lost his key."
       },
       {
        "a": [
         "He has lose his key.",
         "He's lose his key."
        ],
        "why": "После has нужна V3: lose — lost — *lost*."
       }
      ],
      "other": "He + has + V3 (lose — lost — lost) + his key."
     }
    },
    {
     "src": "The children are tired. (swim across the lake)",
     "task": "Начни с *They*.",
     "answers": [
      "They have swum across the lake.",
      "They've swum across the lake."
     ],
     "why": "They — *have* + V3 swum: swim — swam — *swum*.",
     "wrong": [
      {
       "a": [
        "They have swam across the lake.",
        "They've swam across the lake."
       ],
       "why": "*swam* — V2. После have нужна V3: *swum*."
      },
      {
       "a": [
        "They has swum across the lake.",
        "They swam across the lake."
       ],
       "why": "Нужен Present Perfect с *have*: They have swum."
      }
     ],
     "other": "They + have + V3 (swim — swam — swum) + across the lake.",
     "retry": {
      "src": "We aren't hungry. (eat a big lunch)",
      "task": "Начни с *We*.",
      "answers": [
       "We have eaten a big lunch.",
       "We've eaten a big lunch."
      ],
      "why": "We — *have* + V3 eaten: eat — ate — *eaten*.",
      "wrong": [
       {
        "a": [
         "We have ate a big lunch.",
         "We've ate a big lunch."
        ],
        "why": "*ate* — V2. После have нужна V3: *eaten*."
       },
       {
        "a": [
         "We has eaten a big lunch.",
         "We ate a big lunch."
        ],
        "why": "Нужен Present Perfect с *have*: We have eaten."
       }
      ],
      "other": "We + have + V3 (eat — ate — eaten) + a big lunch."
     }
    },
    {
     "src": "Your room looks great! (tidy it)",
     "task": "Начни с *You*.",
     "answers": [
      "You have tidied it.",
      "You've tidied it."
     ],
     "why": "You — *have* + V3 tidied: tidy → tid{o:ied} (y после согласной → ied).",
     "wrong": [
      {
       "a": [
        "You have tidyed it.",
        "You've tidyed it."
       ],
       "why": "y после согласной меняется на i: tid*ied*."
      },
      {
       "a": [
        "You has tidied it.",
        "You tidied it."
       ],
       "why": "Нужен Present Perfect с *have*: You have tidied it."
      }
     ],
     "other": "You + have + V3 (tidy → tidied) + it.",
     "retry": {
      "src": "Dad has got a new phone. (buy a new phone)",
      "task": "Начни с *He*.",
      "answers": [
       "He has bought a new phone.",
       "He's bought a new phone."
      ],
      "why": "He — *has* + V3 bought: buy — bought — *bought*.",
      "wrong": [
       {
        "a": [
         "He has buyed a new phone.",
         "He's buyed a new phone."
        ],
        "why": "buy — неправильный глагол: V3 *bought*."
       },
       {
        "a": [
         "He have bought a new phone.",
         "He bought a new phone."
        ],
        "why": "Нужен Present Perfect с *has*: He has bought."
       }
      ],
      "other": "He + has + V3 (buy — bought — bought) + a new phone."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После have / has — только V3. И Present Perfect не дружит с точным временем в прошлом (yesterday, last year).",
   "items": [
    {
     "q": "Какая форма НЕ может стоять после have / has?",
     "cards": [
      {
       "t": "seen",
       "why": "*seen* — V3 от see: I have seen."
      },
      {
       "t": "taken",
       "why": "*taken* — V3 от take: I have taken."
      },
      {
       "t": "went",
       "ok": true,
       "why": "Лишнее: *went* — это V2. После have нужна V3: go — went — *gone*."
      },
      {
       "t": "written",
       "why": "*written* — V3 от write: I have written."
      },
      {
       "t": "broken",
       "why": "*broken* — V3 от break: I have broken."
      }
     ],
     "why": "После have / has — V3: seen, taken, written, broken. went — это V2.",
     "retry": {
      "q": "Какая форма НЕ может стоять после have / has?",
      "cards": [
       {
        "t": "eaten",
        "why": "*eaten* — V3 от eat: I have eaten."
       },
       {
        "t": "bought",
        "why": "*bought* — V3 от buy: I have bought."
       },
       {
        "t": "swam",
        "ok": true,
        "why": "Лишнее: *swam* — это V2. После have нужна V3: swim — swam — *swum*."
       },
       {
        "t": "ridden",
        "why": "*ridden* — V3 от ride: I have ridden."
       },
       {
        "t": "made",
        "why": "*made* — V3 от make: I have made."
       }
      ],
      "why": "После have / has — V3: eaten, bought, ridden, made. swam — это V2."
     }
    },
    {
     "q": "Какое предложение лишнее — в нём Present Perfect не подходит?",
     "cards": [
      {
       "t": "I have seen this film.",
       "why": "Верно: когда — не сказано, важен факт."
      },
      {
       "t": "She has lost her bag.",
       "why": "Верно: сумки нет сейчас — результат."
      },
      {
       "t": "We have visited Paris last year.",
       "ok": true,
       "why": "Лишнее: названо время (*last year*) — нужен Past Simple: We visited Paris last year."
      },
      {
       "t": "They have bought a new car.",
       "why": "Верно: когда — не сказано, машина у них есть сейчас."
      }
     ],
     "why": "Present Perfect — когда время не названо. С last year, yesterday, in 2020 — Past Simple.",
     "retry": {
      "q": "Какое предложение лишнее — в нём Present Perfect не подходит?",
      "cards": [
       {
        "t": "Tom has broken his arm.",
        "why": "Верно: рука сломана сейчас — результат."
       },
       {
        "t": "I have read this book.",
        "why": "Верно: когда — не сказано, важен факт."
       },
       {
        "t": "We have made a cake.",
        "why": "Верно: торт готов сейчас — результат."
       },
       {
        "t": "Kate has won a prize yesterday.",
        "ok": true,
        "why": "Лишнее: названо время (*yesterday*) — нужен Past Simple: Kate won a prize yesterday."
       }
      ],
      "why": "Present Perfect — когда время не названо. С yesterday, last week, in 2020 — Past Simple."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "I / you / we / they (и несколько человек) — *have*, he / she / it (одно лицо или предмет) — *has*. После них — V3, а не V2 и не начальная форма.",
   "items": [
    {
     "s": "Sally have bought a new camera.",
     "bad": 1,
     "fix": [
      "has"
     ],
     "why": "Sally — она (she), поэтому *has*.",
     "wrong": [
      {
       "a": [
        "had"
       ],
       "why": "had — прошедшее время. Present Perfect с she: *has* bought."
      }
     ],
     "pick": {
      "2": "*bought* — правильная V3 (buy — bought — bought). Ошибка в другом слове."
     },
     "retry": {
      "s": "My parents has booked a holiday in Spain.",
      "bad": 2,
      "fix": [
       "have"
      ],
      "why": "My parents — они (they), поэтому *have*.",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "had — прошедшее время. Present Perfect с they: *have* booked."
       }
      ],
      "pick": {
       "3": "*booked* — правильная V3 (book → booked). Ошибка в другом слове."
      }
     }
    },
    {
     "s": "We have swam in the lake.",
     "bad": 2,
     "fix": [
      "swum"
     ],
     "why": "После have — V3: swim — swam — *swum*.",
     "wrong": [
      {
       "a": [
        "swimmed",
        "swim"
       ],
       "why": "swim — неправильный глагол: swim — swam — *swum*."
      }
     ],
     "pick": {
      "1": "*have* стоит верно: we — have. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "Tom has took lots of photos.",
      "bad": 2,
      "fix": [
       "taken"
      ],
      "why": "После has — V3: take — took — *taken*.",
      "wrong": [
       {
        "a": [
         "taked",
         "take"
        ],
        "why": "take — неправильный глагол: take — took — *taken*."
       }
      ],
      "pick": {
       "1": "*has* стоит верно: Tom — has. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "I've finish my project. Can I go out now?",
     "bad": 1,
     "fix": [
      "finished"
     ],
     "why": "После have ('ve) — V3: finish → *finished*.",
     "wrong": [
      {
       "a": [
        "finishing"
       ],
       "why": "После have — V3 на -ed: finished."
      }
     ],
     "pick": {
      "0": "*I've* = I have — верно. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "Mum has cook a big dinner for us.",
      "bad": 2,
      "fix": [
       "cooked"
      ],
      "why": "После has — V3: cook → *cooked*.",
      "wrong": [
       {
        "a": [
         "cooking",
         "cooks"
        ],
        "why": "После has — V3 на -ed: cooked."
       }
      ],
      "pick": {
       "1": "*has* стоит верно: Mum — has. Ошибка в глаголе после него."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "Проверь три вещи: have или has, V3 после них и нет ли точного времени в прошлом (yesterday, last week).",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "My sister has broken my headphones.",
       "ok": true,
       "why": "Всё верно: sister — has, break — *broken*.",
       "brief": "has + broken."
      },
      {
       "s": "I have seen this film yesterday.",
       "ok": false,
       "why": "Названо время (*yesterday*) — нужен Past Simple: I saw this film yesterday.",
       "brief": "С yesterday — I saw."
      },
      {
       "s": "I have forgot my password.",
       "ok": false,
       "why": "*forgot* — V2. После have нужна V3: I have *forgotten* my password.",
       "brief": "Нужно: have forgotten."
      },
      {
       "s": "The boys have built a tree house.",
       "ok": true,
       "why": "Всё верно: the boys — have, build — *built*.",
       "brief": "have + built."
      },
      {
       "s": "Jack have lost his phone.",
       "ok": false,
       "why": "Jack — он (he): Jack *has* lost his phone.",
       "brief": "Нужно: Jack has."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Our teacher has given us a lot of homework.",
        "ok": true,
        "why": "Всё верно: teacher — has, give — *given*.",
        "brief": "has + given."
       },
       {
        "s": "They has finished the game.",
        "ok": false,
        "why": "They — *have*: They have finished the game.",
        "brief": "Нужно: They have."
       },
       {
        "s": "I have bought these trainers last week.",
        "ok": false,
        "why": "Названо время (*last week*) — нужен Past Simple: I bought these trainers last week.",
        "brief": "С last week — I bought."
       },
       {
        "s": "We've eaten all the biscuits!",
        "ok": true,
        "why": "Всё верно: we — have ('ve), eat — *eaten*.",
        "brief": "'ve + eaten."
       },
       {
        "s": "She has wrote an email to her friend.",
        "ok": false,
        "why": "*wrote* — V2. После has нужна V3: She has *written* an email.",
        "brief": "Нужно: has written."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Порядок: кто + have / has + V3 + остальное.",
   "items": [
    {
     "ru": "Мы покатались на всех аттракционах!",
     "words": [
      "we",
      "have",
      "tried",
      "all",
      "the",
      "rides"
     ],
     "extra": [
      "has"
     ],
     "answer": "We have tried all the rides!",
     "why": "We + *have* + V3 tried + all the rides.",
     "extraWhy": {
      "has": "Лишнее слово *has*: с we — have."
     },
     "other": "Начни с We have …",
     "retry": {
      "ru": "Мама испекла торт.",
      "words": [
       "Mum",
       "has",
       "made",
       "a",
       "cake"
      ],
      "extra": [
       "have"
      ],
      "answer": "Mum has made a cake.",
      "why": "Mum + *has* + V3 made + a cake.",
      "extraWhy": {
       "have": "Лишнее слово *have*: Mum — она (she), нужно has."
      },
      "other": "Начни с Mum has …"
     }
    },
    {
     "ru": "Мой брат сломал мой велосипед.",
     "words": [
      "my",
      "brother",
      "has",
      "broken",
      "my",
      "bike"
     ],
     "extra": [
      "broke"
     ],
     "answer": "My brother has broken my bike.",
     "why": "My brother + *has* + V3 broken + my bike.",
     "extraWhy": {
      "broke": "Лишнее слово *broke* — это V2. После has нужна V3: broken."
     },
     "other": "Начни с My brother has …",
     "retry": {
      "ru": "Они ушли на озеро.",
      "words": [
       "they",
       "have",
       "gone",
       "to",
       "the",
       "lake"
      ],
      "extra": [
       "went"
      ],
      "answer": "They have gone to the lake.",
      "why": "They + *have* + V3 gone + to the lake. Их нет здесь — результат сейчас.",
      "extraWhy": {
       "went": "Лишнее слово *went* — это V2. После have нужна V3: gone."
      },
      "other": "Начни с They have …"
     }
    }
   ]
  }
 ]
};
