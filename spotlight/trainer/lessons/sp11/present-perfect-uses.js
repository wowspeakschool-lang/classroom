/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-present-perfect-uses",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Present Perfect",
 "title": "Present Perfect: результат, just, время не важно",
 "memo": {
  "rule": "Present Perfect ({b:have / has + V3}) — когда важно, *что сделано* и что из этого *сейчас*, а не *когда* это было.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "*Результат сейчас*\nбыло раньше —\nвидно сейчас",
     "I {b:have lost} my keys. I can't get in.\nЯ потерял ключи. Не могу войти."
    ],
    [
     "*Когда — неважно*\nважно, что это было",
     "My aunt {b:has written} a book.\nМоя тётя написала книгу."
    ],
    [
     "*Только что*\n{b:have / has} + {p:just} + V3",
     "Grandma {b:has} {p:just} {b:arrived}.\nБабушка только что приехала."
    ]
   ]
  },
  "tables": [
   {
    "title": "Время названо — это уже Past Simple",
    "head": [
     "{b:Present Perfect}",
     "{o:Past Simple}"
    ],
    "rows": [
     [
      "Kate {b:has broken} her arm.\nКейт сломала руку (рука в гипсе).",
      "Kate {o:broke} her arm {o:last winter}.\nКейт сломала руку прошлой зимой."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I have lost my keys yesterday.",
    "good": "I lost my keys yesterday.",
    "why": "Есть *yesterday* — значит, Past Simple."
   },
   {
    "bad": "She has arrived just.",
    "good": "She has just arrived.",
    "why": "*just* — между has и V3."
   },
   {
    "bad": "We have just finish dinner.",
    "good": "We have just finished dinner.",
    "why": "После have — V3."
   }
  ],
  "remember": "{p:just} стоит между {b:have / has} и V3: She {b:has} {p:just} {b:left}.",
  "note": "Если названо время в прошлом (yesterday, last week, in 2020, two days ago), Present Perfect не ставят — нужен Past Simple.",
  "examples": [
   {
    "en": "Oh no! I've lost my phone.",
    "ru": "Ой! Я потерял телефон."
   },
   {
    "en": "Tom has fallen out with his best friend.",
    "ru": "Том поссорился с лучшим другом."
   },
   {
    "en": "My cousin has just had a baby.",
    "ru": "У моей двоюродной сестры только что родился ребёнок."
   },
   {
    "en": "Have you heard? Our neighbours have sold their house.",
    "ru": "Ты слышал? Наши соседи продали свой дом."
   }
  ]
 },
 "exercises": [
  {
   "type": "dialogue",
   "title": "Что случилось?",
   "say": "Выбери, что подходит в пропуск.",
   "hint": "have / has + V3. just — между have / has и V3. he / she / it — has.",
   "items": [
    {
     "names": [
      "Mia",
      "Ben"
     ],
     "scene": "Миа встречает Бена у его дома.",
     "lines": [
      {
       "who": 0,
       "t": "Ben, you look upset. What's wrong?"
      },
      {
       "who": 1,
       "t": "I ___ my house keys, and nobody's at home.",
       "opts": [
        {
         "t": "have lost",
         "ok": true,
         "why": "Ключей нет сейчас — результат: *have lost* (lose – lost – lost)."
        },
        {
         "t": "have losed",
         "why": "lose — неправильный глагол: *lost*."
        },
        {
         "t": "has lost",
         "why": "С I — *have*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! Have you called your mum?"
      },
      {
       "who": 1,
       "t": "Yes, and she ___ me a message.",
       "opts": [
        {
         "t": "has just sent",
         "ok": true,
         "why": "*just* — между has и V3: *has just sent*."
        },
        {
         "t": "has sent just",
         "why": "*just* не ставят в конец — только между has и V3: *has just sent*."
        },
        {
         "t": "have just sent",
         "why": "she — *has*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What does it say?"
      },
      {
       "who": 1,
       "t": "Wait — look! My sister ___ home!",
       "opts": [
        {
         "t": "has just come",
         "ok": true,
         "why": "Сестра только что пришла: *has just come* (come – came – come)."
        },
        {
         "t": "has just came",
         "why": "*came* — вторая форма. После has нужна третья: *come*."
        },
        {
         "t": "have just come",
         "why": "my sister — she: *has*."
        }
       ]
      }
     ],
     "why": "Результат сейчас и только что — Present Perfect: have / has (+ just) + V3.",
     "retry": {
      "names": [
       "Mia",
       "Ben"
      ],
      "scene": "Бен звонит Мие перед семейным ужином.",
      "lines": [
       {
        "who": 1,
        "t": "Mia, are you ready for dinner at your gran's?"
       },
       {
        "who": 0,
        "t": "Not really. I ___ coffee on my new dress!",
        "opts": [
         {
          "t": "have spilt",
          "ok": true,
          "why": "Пятно видно сейчас — результат: *have spilt* (spill – spilt – spilt)."
         },
         {
          "t": "have spill",
          "why": "После have нужна третья форма: *spilt*."
         },
         {
          "t": "has spilt",
          "why": "С I — *have*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh dear! Can your sister help?"
       },
       {
        "who": 0,
        "t": "She ___ for Gran's house.",
        "opts": [
         {
          "t": "has just left",
          "ok": true,
          "why": "*just* — между has и V3: *has just left*."
         },
         {
          "t": "has left just",
          "why": "*just* не ставят в конец — только между has и V3: *has just left*."
         },
         {
          "t": "have just left",
          "why": "she — *has*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And your mum?"
       },
       {
        "who": 0,
        "t": "Good news! Mum ___ me her blue dress.",
        "opts": [
         {
          "t": "has just given",
          "ok": true,
          "why": "Мама только что дала платье: *has just given* (give – gave – given)."
         },
         {
          "t": "has just gave",
          "why": "*gave* — вторая форма. После has нужна третья: *given*."
         },
         {
          "t": "have just given",
          "why": "Mum — she: *has*."
         }
        ]
       }
      ],
      "why": "Результат сейчас и только что — Present Perfect: have / has (+ just) + V3."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь глагол в Present Perfect",
   "say": "Впиши глагол в Present Perfect.",
   "hint": "have / has + V3. Если в скобках есть just — он стоит перед V3.",
   "items": [
    {
     "q": "Look! Somebody ___ (break) the window in our classroom.",
     "answers": [
      "has broken",
      "'s broken"
     ],
     "why": "Разбитое окно видно сейчас — результат: *has broken* (break – broke – broken).",
     "wrong": [
      {
       "a": [
        "has broke"
       ],
       "why": "*broke* — вторая форма. Нужна третья: *broken*."
      },
      {
       "a": [
        "have broken"
       ],
       "why": "somebody — he / she: *has*."
      },
      {
       "a": [
        "broke"
       ],
       "why": "Окно разбито — это видно сейчас (Look!). Нужен Present Perfect: *has broken*."
      }
     ],
     "other": "Нужно has + broken.",
     "retry": {
      "q": "I can't play tennis today — I ___ (hurt) my arm.",
      "answers": [
       "have hurt",
       "'ve hurt"
      ],
      "why": "Рука болит сейчас — результат: *have hurt* (hurt – hurt – hurt).",
      "wrong": [
       {
        "a": [
         "have hurted"
        ],
        "why": "hurt — неправильный глагол, все три формы одинаковые: *hurt*."
       },
       {
        "a": [
         "has hurt"
        ],
        "why": "С I — *have*."
       },
       {
        "a": [
         "hurt"
        ],
        "why": "Из-за этого я не могу играть сейчас — нужен Present Perfect: *have hurt*."
       }
      ],
      "other": "Нужно have + hurt."
     }
    },
    {
     "q": "Don't call Lucy now — she has ___ (just / go) to bed.",
     "answers": [
      "just gone"
     ],
     "why": "*just* — перед V3; go – went – *gone*.",
     "wrong": [
      {
       "a": [
        "gone just"
       ],
       "why": "*just* стоит перед V3: *just gone*."
      },
      {
       "a": [
        "just went"
       ],
       "why": "*went* — вторая форма. После has нужна третья: *gone*."
      },
      {
       "a": [
        "just go"
       ],
       "why": "После has нужна третья форма: *gone*."
      }
     ],
     "other": "Нужно just + gone.",
     "retry": {
      "q": "You can't talk to Dad — he has ___ (just / leave) for work.",
      "answers": [
       "just left"
      ],
      "why": "*just* — перед V3; leave – left – *left*.",
      "wrong": [
       {
        "a": [
         "left just"
        ],
        "why": "*just* стоит перед V3: *just left*."
       },
       {
        "a": [
         "just leaved"
        ],
        "why": "leave — неправильный глагол: *left*."
       },
       {
        "a": [
         "just leave"
        ],
        "why": "После has нужна третья форма: *left*."
       }
      ],
      "other": "Нужно just + left."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Почему так?",
   "say": "Соедини: что видно сейчас — и что случилось.",
   "hint": "Present Perfect объясняет, откуда взялся результат. Смотри на he / she / they.",
   "items": [
    {
     "pairs": [
      {
       "l": "Grandma can't read the letter.",
       "r": "She has broken her glasses.",
       "why": "Не может читать — сломала очки."
      },
      {
       "l": "My cousin is very happy.",
       "r": "He has passed his driving test.",
       "why": "Радуется — сдал на права."
      },
      {
       "l": "The kitchen smells wonderful.",
       "r": "Mum has baked a cake.",
       "why": "Пахнет — мама испекла торт."
      },
      {
       "l": "Tom and Ella aren't talking to each other.",
       "r": "They have fallen out.",
       "why": "Не разговаривают — поссорились."
      },
      {
       "l": "I can't open the front door.",
       "r": "I've lost my key.",
       "why": "Не могу открыть — потерял ключ."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Dad looks very tired.",
        "r": "He has just run ten kilometres.",
        "why": "Устал — только что пробежал 10 км."
       },
       {
        "l": "Our living room looks different.",
        "r": "My parents have bought a new sofa.",
        "why": "Комната другая — купили диван."
       },
       {
        "l": "Lily is crying.",
        "r": "She has lost her favourite toy.",
        "why": "Плачет — потеряла игрушку."
       },
       {
        "l": "There's no milk in the fridge.",
        "r": "My brother has drunk it all.",
        "why": "Молока нет — брат всё выпил."
       },
       {
        "l": "Max can't play in the match.",
        "r": "He has hurt his leg.",
        "why": "Не может играть — повредил ногу."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери верный вариант",
   "hint": "Время не названо, важен сам факт — Present Perfect. Названо время в прошлом (yesterday, last week, in 2005) — Past Simple.",
   "items": [
    {
     "q": "My aunt is a famous writer. She ___ five books.",
     "opts": [
      {
       "t": "has written",
       "ok": true,
       "why": "Когда — неважно, важно, что книги есть: *has written*."
      },
      {
       "t": "writes",
       "why": "*writes* — «пишет» (обычно, регулярно). А речь об итоге: пять книг уже написаны — *has written*."
      },
      {
       "t": "was writing",
       "why": "Это «писала в какой-то момент». Важен итог — книги написаны: *has written*."
      }
     ],
     "retry": {
      "q": "My grandfather is a great traveller. He ___ many countries.",
      "opts": [
       {
        "t": "has visited",
        "ok": true,
        "why": "Когда — неважно, важно, что побывал: *has visited*."
       },
       {
        "t": "visits",
        "why": "*visits* — «бывает» (регулярно). А речь об итоге: много стран уже посетил — *has visited*."
       },
       {
        "t": "was visiting",
        "why": "Это «посещал в какой-то момент». Важен итог: *has visited*."
       }
      ]
     }
    },
    {
     "q": "My parents ___ married in 2005.",
     "opts": [
      {
       "t": "got",
       "ok": true,
       "why": "Названо время — *in 2005*. Значит, Past Simple: *got*."
      },
      {
       "t": "have got",
       "why": "С точным временем в прошлом (in 2005) Present Perfect не ставят: *got*."
      },
      {
       "t": "get",
       "why": "*get* — настоящее время. Это было в 2005 году: *got*."
      }
     ],
     "retry": {
      "q": "My sister ___ her driving test last week.",
      "opts": [
       {
        "t": "passed",
        "ok": true,
        "why": "Названо время — *last week*. Значит, Past Simple: *passed*."
       },
       {
        "t": "has passed",
        "why": "С last week Present Perfect не ставят: *passed*."
       },
       {
        "t": "passes",
        "why": "*passes* — настоящее время. Это было на прошлой неделе: *passed*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди Present Perfect",
   "hint": "Present Perfect — have / has (+ just) + V3. Нажимай на сам глагол в третьей форме.",
   "items": [
    {
     "task": "Нажми на все глаголы в третьей форме, которые стоят в Present Perfect.",
     "text": "Our house is a mess today. My little brother has broken a vase, and the dog has eaten my homework! Dad came home late yesterday, so he didn't see it. Mum has just called and she is on her way.",
     "ok": [
      10,
      17,
      33
     ],
     "notes": {
      "2": "is — настоящее время глагола be.",
      "10": "has broken — ваза разбита: результат сейчас.",
      "17": "has eaten — домашки больше нет: результат.",
      "21": "came — Past Simple: названо время (yesterday).",
      "28": "didn't see — Past Simple.",
      "33": "has just called — только что позвонила."
     },
     "why": "Present Perfect: *has broken*, *has eaten*, *has just called*. came и didn't see — Past Simple: есть yesterday.",
     "retry": {
      "task": "Нажми на все глаголы в третьей форме, которые стоят в Present Perfect.",
      "text": "What a morning! I have lost my bus pass, and my sister has taken my umbrella. It rained a lot last night. Luckily, Dad has just offered to drive us to school.",
      "ok": [
       5,
       13,
       26
      ],
      "notes": {
       "5": "have lost — проездного нет: результат сейчас.",
       "13": "has taken — зонта нет: результат.",
       "17": "rained — Past Simple: названо время (last night).",
       "26": "has just offered — только что предложил.",
       "28": "drive — просто глагол после to, не Present Perfect."
      },
      "why": "Present Perfect: *have lost*, *has taken*, *has just offered*. rained — Past Simple: есть last night."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши предложение",
   "say": "Перепиши предложение так, как сказано в задании.",
   "hint": "just — между have / has и V3. Результат сейчас — have / has + V3.",
   "items": [
    {
     "src": "Grandma has arrived. (just)",
     "task": "Добавь just.",
     "answers": [
      "Grandma has just arrived.",
      "Grandma's just arrived."
     ],
     "why": "*just* — между has и V3: *has just arrived*.",
     "wrong": [
      {
       "a": [
        "Grandma has arrived just."
       ],
       "why": "*just* не ставят в конец: *has just arrived*."
      },
      {
       "a": [
        "Just Grandma has arrived."
       ],
       "why": "*just* не ставят в начало: *has just arrived*."
      },
      {
       "a": [
        "Grandma just has arrived."
       ],
       "why": "*just* — после has, перед V3: *has just arrived*."
      }
     ],
     "other": "Нужно: Grandma has just arrived.",
     "retry": {
      "src": "The film has started. (just)",
      "task": "Добавь just.",
      "answers": [
       "The film has just started.",
       "The film's just started."
      ],
      "why": "*just* — между has и V3: *has just started*.",
      "wrong": [
       {
        "a": [
         "The film has started just."
        ],
        "why": "*just* не ставят в конец: *has just started*."
       },
       {
        "a": [
         "Just the film has started."
        ],
        "why": "*just* не ставят в начало: *has just started*."
       },
       {
        "a": [
         "The film just has started."
        ],
        "why": "*just* — после has, перед V3: *has just started*."
       }
      ],
      "other": "Нужно: The film has just started."
     }
    },
    {
     "src": "Mum is happy. (I / clean / my room)",
     "task": "Объясни, почему: составь предложение в Present Perfect из слов в скобках.",
     "answers": [
      "I have cleaned my room.",
      "I've cleaned my room."
     ],
     "why": "Результат виден сейчас (мама довольна): *I have cleaned my room*.",
     "wrong": [
      {
       "a": [
        "I has cleaned my room."
       ],
       "why": "С I — *have*."
      },
      {
       "a": [
        "I have clean my room."
       ],
       "why": "После have нужна третья форма: *cleaned*."
      },
      {
       "a": [
        "I cleaned my room."
       ],
       "why": "Это Past Simple. Нужен Present Perfect: *have cleaned*."
      }
     ],
     "other": "Нужно: I have cleaned my room.",
     "retry": {
      "src": "Dad is angry. (my brother / break / his phone)",
      "task": "Объясни, почему: составь предложение в Present Perfect из слов в скобках.",
      "answers": [
       "My brother has broken his phone.",
       "My brother's broken his phone."
      ],
      "why": "Результат виден сейчас (папа сердится): *My brother has broken his phone* (break – broke – broken).",
      "wrong": [
       {
        "a": [
         "My brother has broke his phone."
        ],
        "why": "*broke* — вторая форма. Нужна третья: *broken*."
       },
       {
        "a": [
         "My brother have broken his phone."
        ],
        "why": "my brother — he: *has*."
       },
       {
        "a": [
         "My brother broke his phone."
        ],
        "why": "Это Past Simple. Нужен Present Perfect: *has broken*."
       }
      ],
      "other": "Нужно: My brother has broken his phone."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Present Perfect или Past Simple?",
   "say": "Какое время нужно в пропуске? Разложи предложения.",
   "hint": "Названо время в прошлом (yesterday, ago, last…, when he was young) — Past Simple. Не названо, важен результат или сам факт — Present Perfect.",
   "items": [
    {
     "cols": [
      "Present Perfect",
      "Past Simple"
     ],
     "why": "Время в прошлом названо — Past Simple. Не названо — Present Perfect.",
     "cards": [
      {
       "t": "I ___ my phone — can you call it? (lose)",
       "c": 0,
       "why": "Телефона нет сейчас: *have lost*."
      },
      {
       "t": "Look! Someone ___ the door open. (leave)",
       "c": 0,
       "why": "Дверь открыта сейчас: *has left*."
      },
      {
       "t": "My aunt ___ three cookbooks. (write)",
       "c": 0,
       "why": "Когда — неважно: *has written*."
      },
      {
       "t": "We ___ our grandparents last weekend. (visit)",
       "c": 1,
       "why": "Есть *last weekend*: *visited*."
      },
      {
       "t": "Grandpa ___ in the army when he was young. (serve)",
       "c": 1,
       "why": "Есть *when he was young*: *served*."
      },
      {
       "t": "Tom ___ his arm two weeks ago. (break)",
       "c": 1,
       "why": "Есть *two weeks ago*: *broke*."
      }
     ],
     "retry": {
      "cols": [
       "Present Perfect",
       "Past Simple"
      ],
      "why": "Время в прошлом названо — Past Simple. Не названо — Present Perfect.",
      "cards": [
       {
        "t": "Oh no! I ___ my homework at home. (forget)",
        "c": 0,
        "why": "Домашки нет с собой сейчас: *have forgotten*."
       },
       {
        "t": "My uncle ___ two films. (make)",
        "c": 0,
        "why": "Когда — неважно: *has made*."
       },
       {
        "t": "The guests ___ just ___. (arrive)",
        "c": 0,
        "why": "*just* — только что: *have just arrived*."
       },
       {
        "t": "My cousins ___ to Spain in 2019. (move)",
        "c": 1,
        "why": "Есть *in 2019*: *moved*."
       },
       {
        "t": "I ___ Granny yesterday. (phone)",
        "c": 1,
        "why": "Есть *yesterday*: *phoned*."
       },
       {
        "t": "We ___ a new car a month ago. (buy)",
        "c": 1,
        "why": "Есть *a month ago*: *bought*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Проверь have / has и третью форму глагола (V3).",
   "items": [
    {
     "s": "My brother has broke his tablet, so he can't play.",
     "bad": 3,
     "fix": [
      "broken"
     ],
     "why": "*broke* — вторая форма. После has нужна третья: break – broke – *broken*.",
     "wrong": [
      {
       "a": [
        "breaked"
       ],
       "why": "break — неправильный глагол: *broken*."
      },
      {
       "a": [
        "break"
       ],
       "why": "После has нужна третья форма: *broken*."
      }
     ],
     "pick": {
      "2": "*has* — верно: my brother — he. Ошибка в глаголе после него.",
      "8": "*can't* — верно."
     },
     "retry": {
      "s": "Kate has just went home.",
      "bad": 3,
      "fix": [
       "gone"
      ],
      "why": "*went* — вторая форма. После has нужна третья: go – went – *gone*.",
      "wrong": [
       {
        "a": [
         "goed"
        ],
        "why": "go — неправильный глагол: *gone*."
       },
       {
        "a": [
         "go"
        ],
        "why": "После has нужна третья форма: *gone*."
       }
      ],
      "pick": {
       "1": "*has* — верно: Kate — she.",
       "2": "*just* — на месте: между has и V3."
      }
     }
    },
    {
     "s": "Our neighbours has just bought a dog.",
     "bad": 2,
     "fix": [
      "have"
     ],
     "why": "neighbours — они, много: *have* just bought.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "Present Perfect строится с have / has: *have*."
      }
     ],
     "pick": {
      "3": "*just* — на месте: между have и V3.",
      "4": "*bought* — верно: buy – bought – bought."
     },
     "retry": {
      "s": "Lucy have just phoned you.",
      "bad": 1,
      "fix": [
       "has"
      ],
      "why": "Lucy — she: *has* just phoned.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "Present Perfect строится с have / has: *has*."
       }
      ],
      "pick": {
       "2": "*just* — на месте: между has и V3.",
       "3": "*phoned* — верно: phone – phoned."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Что это значит?",
   "say": "Прочитай предложение и реши, верно ли утверждение после стрелки.",
   "hint": "Present Perfect: результат виден сейчас; just — только что; время не важно.",
   "items": [
    {
     "q": "Верно ли понято предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Grandma has just left. → She left a few minutes ago.",
       "ok": true,
       "why": "*just* — только что.",
       "brief": "Только что — верно."
      },
      {
       "s": "I've lost my glasses. → I have them now.",
       "ok": false,
       "why": "Результат сейчас: очков нет, я их потерял.",
       "brief": "Очков сейчас нет."
      },
      {
       "s": "My uncle has written two books. → We know exactly when he wrote them.",
       "ok": false,
       "why": "Present Perfect — время не важно и не названо.",
       "brief": "Когда — не сказано."
      },
      {
       "s": "Mum has made a pie. → There is a pie now.",
       "ok": true,
       "why": "Результат сейчас: пирог есть.",
       "brief": "Пирог есть — верно."
      }
     ],
     "why": "Present Perfect говорит о результате сейчас и не называет время.",
     "retry": {
      "q": "Верно ли понято предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "The kids have eaten all the sweets. → There are no sweets now.",
        "ok": true,
        "why": "Результат сейчас: конфет нет.",
        "brief": "Конфет нет — верно."
       },
       {
        "s": "The bus has just gone. → The bus left an hour ago.",
        "ok": false,
        "why": "*just* — только что, а не час назад.",
        "brief": "Только что, а не час назад."
       },
       {
        "s": "Ann has fallen out with her sister. → They are friends again now.",
        "ok": false,
        "why": "Результат сейчас: они в ссоре.",
        "brief": "Они в ссоре."
       },
       {
        "s": "Dad has fixed my bike. → I can ride it now.",
        "ok": true,
        "why": "Результат сейчас: велосипед работает.",
        "brief": "Можно кататься — верно."
       }
      ],
      "why": "Present Perfect говорит о результате сейчас и не называет время."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Кто + have / has + just + V3 + остальное.",
   "items": [
    {
     "ru": "Мой брат только что вернулся из школы.",
     "words": [
      "My",
      "brother",
      "has",
      "just",
      "come",
      "back",
      "from",
      "school"
     ],
     "answer": "My brother has just come back from school.",
     "extra": [
      "came"
     ],
     "extraWhy": {
      "came": "*came* — вторая форма. После has нужна третья: *come*."
     },
     "why": "*has just* + V3: come – came – *come*.",
     "other": "Начни с My brother has just…",
     "retry": {
      "ru": "Мы только что познакомились с нашими новыми соседями.",
      "words": [
       "We",
       "have",
       "just",
       "met",
       "our",
       "new",
       "neighbours"
      ],
      "answer": "We have just met our new neighbours.",
      "extra": [
       "meet"
      ],
      "extraWhy": {
       "meet": "После have нужна третья форма: *met*."
      },
      "why": "*have just* + V3: meet – met – *met*.",
      "other": "Начни с We have just met…"
     }
    }
   ]
  }
 ]
};
