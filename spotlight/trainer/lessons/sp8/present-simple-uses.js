/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-present-simple-uses",
 "grade": 8,
 "group": "10+",
 "module": "Module 1 · Socialising",
 "topic": "Present Simple",
 "title": "Present Simple: every day, I live in…, I get up and go",
 "memo": {
  "rule": "*Present Simple* — не про «прямо сейчас», а про то, что бывает *регулярно* или *так есть всегда*. И ещё — когда рассказываем, что делаем *одно за другим*.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Привычка,\nраспорядок дня",
     "He walk{o:s} his dog {p:every evening}.\nОн гуляет с собакой каждый вечер."
    ],
    [
     "Так есть\nпостоянно",
     "My aunt live{o:s} in Moscow.\nМоя тётя живёт в Москве.\nShe work{o:s} as a vet.\nОна работает ветеринаром."
    ],
    [
     "Одно\nза другим",
     "I get up, have a shower and leave.\nЯ встаю, принимаю душ и ухожу."
    ]
   ]
  },
  "tables": [
   {
    "title": "Слова-подсказки",
    "head": [
     "",
     "Слова"
    ],
    "rows": [
     [
      "Как часто",
      "{p:always} всегда · {p:usually} обычно · {p:often} часто · {p:sometimes} иногда"
     ],
     [
      "Когда",
      "{p:every day / morning / evening / summer} — каждый…\n{p:on Sundays}, {p:on Tuesdays} — по воскресеньям, по вторникам"
     ],
     [
      "Одно за другим",
      "{p:first} сначала · {p:then} потом · {p:and} и"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I am go to school every day.",
    "good": "I go to school every day.",
    "why": "Лишнее *am*: в Present Simple глагол стоит один."
   },
   {
    "bad": "He gets up, wash and go to school.",
    "good": "He gets up, washes and goes to school.",
    "why": "Одно за другим — окончание у *каждого* глагола."
   }
  ],
  "remember": "Видишь *every…, usually, often, on Sundays* или говоришь о том, что *так есть всегда* (где живёт, кем работает), — бери Present Simple.",
  "note": "always, usually, often, sometimes ставим *перед* глаголом: She *often* chats online.",
  "examples": [
   {
    "en": "Mark lives in New Zealand with his family.",
    "ru": "Марк живёт в Новой Зеландии со своей семьёй."
   },
   {
    "en": "We usually meet our friends on Saturdays.",
    "ru": "Обычно мы встречаемся с друзьями по субботам."
   },
   {
    "en": "My mum works as a doctor.",
    "ru": "Моя мама работает врачом."
   },
   {
    "en": "Every morning I get up, have breakfast and catch the bus.",
    "ru": "Каждое утро я встаю, завтракаю и сажусь на автобус."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Что здесь описано?",
   "say": "Разложи предложения по значениям.",
   "hint": "Present Simple — про то, что бывает *регулярно* (every day, usually, on Sundays), что *так есть всегда* (живёт, работает), и про несколько действий *одно за другим*.",
   "items": [
    {
     "cols": [
      "Привычка, распорядок",
      "Так есть постоянно",
      "Несколько действий подряд"
     ],
     "cards": [
      {
       "t": "Tom walks his dog every evening.",
       "c": 0,
       "why": "*every evening* — каждый вечер: это распорядок дня."
      },
      {
       "t": "We often chat online after school.",
       "c": 0,
       "why": "*often* — часто: это привычка."
      },
      {
       "t": "On Sundays I visit my grandma.",
       "c": 0,
       "why": "*On Sundays* — по воскресеньям: это повторяется регулярно."
      },
      {
       "t": "My aunt lives in Kazan.",
       "c": 1,
       "why": "Где живёт — так есть постоянно, это не одно действие."
      },
      {
       "t": "Mr Green works as a vet.",
       "c": 1,
       "why": "Кем работает — так есть постоянно."
      },
      {
       "t": "Emma speaks three languages.",
       "c": 1,
       "why": "Эмма знает три языка — так есть всегда, а не время от времени."
      },
      {
       "t": "He gets up, washes and gets dressed.",
       "c": 2,
       "why": "Три действия одно за другим: встаёт, умывается, одевается."
      },
      {
       "t": "First I make tea, then I call Kate.",
       "c": 2,
       "why": "*First … then* — сначала одно, потом другое."
      }
     ],
     "why": "Привычка — со словами «как часто / когда»; постоянное — где живёт, кем работает; подряд — несколько глаголов один за другим.",
     "retry": {
      "cols": [
       "Привычка, распорядок",
       "Так есть постоянно",
       "Несколько действий подряд"
      ],
      "cards": [
       {
        "t": "Lucy usually takes the bus to school.",
        "c": 0,
        "why": "*usually* — обычно: это привычка."
       },
       {
        "t": "My dad plays tennis on Tuesdays.",
        "c": 0,
        "why": "*on Tuesdays* — по вторникам: повторяется регулярно."
       },
       {
        "t": "We sometimes eat out at the weekend.",
        "c": 0,
        "why": "*sometimes* — иногда: это повторяется время от времени."
       },
       {
        "t": "Our neighbours live in a big house.",
        "c": 1,
        "why": "Где живут — так есть постоянно."
       },
       {
        "t": "My uncle works in a bank.",
        "c": 1,
        "why": "Где работает — так есть постоянно."
       },
       {
        "t": "I open the door, say hello and smile.",
        "c": 2,
        "why": "Три действия одно за другим: открываю, здороваюсь, улыбаюсь."
       },
       {
        "t": "She comes home and turns on her laptop.",
        "c": 2,
        "why": "Два действия одно за другим: приходит и включает ноутбук."
       }
      ],
      "why": "Привычка — со словами «как часто / когда»; постоянное — где живёт, кем работает; подряд — несколько глаголов один за другим."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Что это значит?",
   "hint": "Present Simple — про то, что бывает *регулярно* (every day, usually, on Sundays), что *так есть всегда* (живёт, работает), и про несколько действий *одно за другим*.",
   "items": [
    {
     "q": "*Mark lives in New Zealand.* Что значит это предложение?",
     "opts": [
      {
       "t": "Марк живёт там постоянно — это его дом.",
       "ok": true,
       "why": "Где живёт — так есть постоянно, поэтому Present Simple."
      },
      {
       "t": "Марк сейчас ненадолго приехал в Новую Зеландию.",
       "why": "Present Simple — не про «прямо сейчас». lives — значит, это его постоянное место жительства."
      },
      {
       "t": "Марк переедет туда в будущем году.",
       "why": "О переезде в будущем так не говорят. lives — он уже живёт там постоянно."
      }
     ],
     "retry": {
      "q": "*My uncle works as a pilot.* Что значит это предложение?",
      "opts": [
       {
        "t": "Дядя — пилот, это его постоянная работа.",
        "ok": true,
        "why": "Кем работает — так есть постоянно, поэтому Present Simple."
       },
       {
        "t": "Дядя прямо сейчас ведёт самолёт.",
        "why": "Present Simple — не про «прямо сейчас». works as — это его профессия вообще."
       },
       {
        "t": "Дядя мечтает стать пилотом.",
        "why": "Про мечту было бы wants to be. works as — он уже пилот."
       }
      ]
     }
    },
    {
     "q": "*I get up, have a shower and make breakfast.* Что здесь описано?",
     "opts": [
      {
       "t": "Несколько действий одно за другим — как обычно проходит утро.",
       "ok": true,
       "why": "Три глагола подряд: сначала встаю, потом душ, потом завтрак."
      },
      {
       "t": "Три дела, которые я делаю прямо сейчас, в эту минуту.",
       "why": "Present Simple — не про «прямо сейчас». Это рассказ о том, что я делаю одно за другим."
      },
      {
       "t": "Что я сделал вчера утром.",
       "why": "Про вчера говорят в прошедшем времени (got up, had…). А здесь Present Simple."
      }
     ],
     "retry": {
      "q": "*He comes home, has dinner and watches TV.* Что здесь описано?",
      "opts": [
       {
        "t": "Несколько действий одно за другим — как обычно проходит его вечер.",
        "ok": true,
        "why": "Три глагола подряд: приходит, ужинает, смотрит телевизор."
       },
       {
        "t": "Он прямо сейчас ужинает и смотрит телевизор.",
        "why": "Present Simple — не про «прямо сейчас». Это рассказ о том, что он делает одно за другим."
       },
       {
        "t": "Что он делал вчера вечером.",
        "why": "Про вчера говорят в прошедшем времени (got up, had…). А здесь Present Simple."
       }
      ]
     }
    },
    {
     "q": "*Kate often chats with her friends online.* Почему здесь Present Simple?",
     "opts": [
      {
       "t": "Это привычка: often — «часто».",
       "ok": true,
       "why": "*often* — слово-подсказка: так бывает часто, регулярно."
      },
      {
       "t": "Кейт переписывается прямо сейчас.",
       "why": "Present Simple — не про «прямо сейчас». often — «часто», это привычка."
      },
      {
       "t": "Кейт будет переписываться завтра.",
       "why": "Здесь нет ничего про завтра. often — «часто», это привычка."
      }
     ],
     "retry": {
      "q": "*We visit our grandparents every summer.* Почему здесь Present Simple?",
      "opts": [
       {
        "t": "Это повторяется регулярно: every summer — «каждое лето».",
        "ok": true,
        "why": "*every summer* — слово-подсказка: так бывает каждый год."
       },
       {
        "t": "Мы сейчас гостим у бабушки и дедушки.",
        "why": "Present Simple — не про «прямо сейчас». every summer — «каждое лето»."
       },
       {
        "t": "Мы поедем к ним только один раз.",
        "why": "every summer — «каждое лето», значит, не один раз, а регулярно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Как часто?",
   "hint": "Слова «как часто»: always — всегда, usually — обычно, often — часто, sometimes — иногда. Они стоят перед глаголом.",
   "items": [
    {
     "task": "Нажми на все слова, которые говорят, как часто это бывает.",
     "text": "My grandad always gets up at six. He usually walks in the park and sometimes meets his old friends there. He often tells me funny stories about them.",
     "ok": [
      2,
      8,
      14,
      21
     ],
     "why": "Слова «как часто»: always, usually, sometimes, often. Они стоят перед глаголом.",
     "notes": {
      "3": "*gets* — это сам глагол. Слово «как часто» перед ним — always.",
      "9": "*walks* — это сам глагол. Слово «как часто» перед ним — usually.",
      "6": "*at six* — «в шесть», это время, а не «как часто».",
      "24": "*funny* — «смешные», это не слово «как часто»."
     },
     "retry": {
      "task": "Нажми на все слова, которые говорят, как часто это бывает.",
      "text": "My best friend Sam often comes to my house after school. We usually do our homework together. He always helps me with maths, and I sometimes help him with English.",
      "ok": [
       4,
       12,
       18,
       25
      ],
      "why": "Слова «как часто»: often, usually, always, sometimes. Они стоят перед глаголом.",
      "notes": {
       "5": "*comes* — это сам глагол. Слово «как часто» перед ним — often.",
       "9": "*after school* — «после школы», это когда, а не как часто.",
       "16": "*together* — «вместе», это не слово «как часто».",
       "19": "*helps* — это сам глагол. Слово «как часто» перед ним — always."
      }
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Одно за другим",
   "say": "Впиши глагол из скобок в Present Simple.",
   "hint": "Несколько действий подряд — каждый глагол в Present Simple. С he / she / it — окончание -s у каждого глагола, с I / we / they — ни у одного.",
   "items": [
    {
     "q": "Every morning Ben gets up, ___ (wash) his face and has breakfast.",
     "answers": [
      "washes"
     ],
     "why": "Ben — «он»: все глаголы с окончанием — gets, *washes*, has.",
     "wrong": [
      {
       "a": [
        "wash"
       ],
       "why": "Ben — «он», окончание нужно и здесь: *washes*."
      },
      {
       "a": [
        "washs"
       ],
       "why": "После -sh пишем -es: *washes*."
      }
     ],
     "retry": {
      "q": "After school Kate comes home, ___ (eat) a sandwich and calls her friends.",
      "answers": [
       "eats"
      ],
      "why": "Kate — «она»: все глаголы с окончанием — comes, *eats*, calls.",
      "wrong": [
       {
        "a": [
         "eat"
        ],
        "why": "Kate — «она», окончание нужно и здесь: *eats*."
       },
       {
        "a": [
         "is eating",
         "eating"
        ],
        "why": "Одно за другим, как обычно, — Present Simple: *eats*."
       }
      ]
     }
    },
    {
     "q": "First my mum makes coffee, then she ___ (read) the news.",
     "answers": [
      "reads"
     ],
     "why": "she — нужно окончание: *reads*.",
     "wrong": [
      {
       "a": [
        "read"
       ],
       "why": "she — «она», нужно окончание: *reads*."
      },
      {
       "a": [
        "is reading",
        "reading"
       ],
       "why": "Одно за другим, как обычно, — Present Simple: *reads*."
      }
     ],
     "retry": {
      "q": "First Dad feeds the cat, then he ___ (go) to work.",
      "answers": [
       "goes"
      ],
      "why": "he — нужно окончание; go → *goes*.",
      "wrong": [
       {
        "a": [
         "go"
        ],
        "why": "he — «он», нужно окончание: *goes*."
       },
       {
        "a": [
         "gos"
        ],
        "why": "После -o пишем -es: *goes*."
       }
      ]
     }
    },
    {
     "q": "We get to school at half past eight, ___ (hang) up our coats and go to class.",
     "answers": [
      "hang"
     ],
     "why": "we — окончания нет ни у одного глагола: get, *hang*, go.",
     "wrong": [
      {
       "a": [
        "hangs"
       ],
       "why": "we — «мы», окончание -s не нужно: *hang*."
      },
      {
       "a": [
        "are hanging",
        "hanging"
       ],
       "why": "Одно за другим, как обычно, — Present Simple: *hang*."
      }
     ],
     "retry": {
      "q": "My friends and I meet in the park, ___ (play) football and go home at six.",
      "answers": [
       "play"
      ],
      "why": "My friends and I — «мы»: окончания нет ни у одного глагола: meet, *play*, go.",
      "wrong": [
       {
        "a": [
         "plays"
        ],
        "why": "My friends and I — «мы», окончание -s не нужно: *play*."
       },
       {
        "a": [
         "are playing",
         "playing"
        ],
        "why": "Одно за другим, как обычно, — Present Simple: *play*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Интервью для школьной газеты",
   "hint": "Present Simple — про то, что бывает *регулярно* (every day, usually, on Sundays), что *так есть всегда* (живёт, работает), и про несколько действий *одно за другим*. am / is / are с обычным глаголом не нужны: I *go*, she *goes*. С he / she / it — окончание -s у *каждого* глагола.",
   "items": [
    {
     "names": [
      "Jack",
      "Emma"
     ],
     "scene": "Джек берёт у Эммы интервью для школьной газеты — о её обычном дне.",
     "lines": [
      {
       "who": 0,
       "t": "Where do you live, Emma?"
      },
      {
       "who": 1,
       "t": "I ___ in a flat near the school.",
       "opts": [
        {
         "t": "live",
         "ok": true,
         "why": "Где живу — так есть постоянно: *I live*."
        },
        {
         "t": "am live",
         "why": "am с обычным глаголом не нужен: *I live*."
        },
        {
         "t": "lives",
         "why": "После I окончания -s нет: *I live*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What do you usually do after school?"
      },
      {
       "who": 1,
       "t": "I ___ my dog, then I do my homework.",
       "opts": [
        {
         "t": "walk",
         "ok": true,
         "why": "Спрашивают про «обычно» (usually) — Present Simple: *I walk*."
        },
        {
         "t": "am walking",
         "why": "am walking — «прямо сейчас». А речь о том, что бывает обычно: *I walk*."
        },
        {
         "t": "walks",
         "why": "После I окончания -s нет: *I walk*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Does your brother help you with the dog?"
      },
      {
       "who": 1,
       "t": "Sometimes. He ___ him to the park on Saturdays.",
       "opts": [
        {
         "t": "takes",
         "ok": true,
         "why": "on Saturdays — по субботам, регулярно; he → *takes*."
        },
        {
         "t": "take",
         "why": "he — «он», нужно окончание: *takes*."
        },
        {
         "t": "is take",
         "why": "is с обычным глаголом не нужен: He *takes*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And what does your mum do?"
      },
      {
       "who": 1,
       "t": "She ___ as a nurse at the city hospital.",
       "opts": [
        {
         "t": "works",
         "ok": true,
         "why": "Кем работает — так есть постоянно; she → *works*."
        },
        {
         "t": "work",
         "why": "she — «она», нужно окончание: *works*."
        },
        {
         "t": "is work",
         "why": "is с обычным глаголом не нужен: She *works*."
        }
       ]
      }
     ],
     "why": "Где живёт и кем работает — постоянно; что делает обычно и по субботам — регулярно. Везде Present Simple.",
     "retry": {
      "names": [
       "Sam",
       "Lucy"
      ],
      "scene": "Сэм берёт у Люси интервью для школьного блога.",
      "lines": [
       {
        "who": 0,
        "t": "Where does your family live, Lucy?"
       },
       {
        "who": 1,
        "t": "We ___ in a house by the sea.",
        "opts": [
         {
          "t": "live",
          "ok": true,
          "why": "Где живём — так есть постоянно: *We live*."
         },
         {
          "t": "lives",
          "why": "После we окончания -s нет: *We live*."
         },
         {
          "t": "are live",
          "why": "are с обычным глаголом не нужен: *We live*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What do you do in the evenings?"
       },
       {
        "who": 1,
        "t": "I ___ dinner with my family, then I read.",
        "opts": [
         {
          "t": "have",
          "ok": true,
          "why": "Речь о том, что бывает обычно по вечерам: *I have dinner*."
         },
         {
          "t": "am having",
          "why": "am having — «прямо сейчас». А речь о том, что бывает обычно: *I have*."
         },
         {
          "t": "has",
          "why": "has — для he, she, it. После I — *have*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Does your dad cook?"
       },
       {
        "who": 1,
        "t": "Yes, he ___ every Sunday.",
        "opts": [
         {
          "t": "cooks",
          "ok": true,
          "why": "every Sunday — каждое воскресенье, регулярно; he → *cooks*."
         },
         {
          "t": "cook",
          "why": "he — «он», нужно окончание: *cooks*."
         },
         {
          "t": "is cook",
          "why": "is с обычным глаголом не нужен: he *cooks*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What does your sister do?"
       },
       {
        "who": 1,
        "t": "She ___ at a bookshop in town.",
        "opts": [
         {
          "t": "works",
          "ok": true,
          "why": "Где работает — так есть постоянно; she → *works*."
         },
         {
          "t": "work",
          "why": "she — «она», нужно окончание: *works*."
         },
         {
          "t": "is work",
          "why": "is с обычным глаголом не нужен: She *works*."
         }
        ]
       }
      ],
      "why": "Где живут и где работают — постоянно; что делают по вечерам и по воскресеньям — регулярно. Везде Present Simple."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Слова-подсказки",
   "say": "Соедини слово с переводом.",
   "hint": "Это слова «как часто» и «когда» — с ними говорят о том, что бывает регулярно.",
   "items": [
    {
     "pairs": [
      {
       "l": "every summer",
       "r": "каждое лето",
       "why": "*every* — «каждый»: every summer — каждое лето."
      },
      {
       "l": "on Tuesdays",
       "r": "по вторникам",
       "why": "*on* + день недели с -s — «по вторникам»."
      },
      {
       "l": "usually",
       "r": "обычно",
       "why": "*usually* — «обычно»."
      },
      {
       "l": "every evening",
       "r": "каждый вечер",
       "why": "*every evening* — каждый вечер."
      },
      {
       "l": "sometimes",
       "r": "иногда",
       "why": "*sometimes* — «иногда»."
      },
      {
       "l": "always",
       "r": "всегда",
       "why": "*always* — «всегда»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "every morning",
        "r": "каждое утро",
        "why": "*every morning* — каждое утро."
       },
       {
        "l": "on Sundays",
        "r": "по воскресеньям",
        "why": "*on* + день недели с -s — «по воскресеньям»."
       },
       {
        "l": "often",
        "r": "часто",
        "why": "*often* — «часто»."
       },
       {
        "l": "every month",
        "r": "каждый месяц",
        "why": "*every month* — каждый месяц."
       },
       {
        "l": "first",
        "r": "сначала",
        "why": "*first* — «сначала»: с него начинают рассказ «одно за другим»."
       },
       {
        "l": "then",
        "r": "потом",
        "why": "*then* — «потом»: следующее действие."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи одним предложением",
   "say": "Повторять she / he / I / we не нужно — назови один раз в начале.",
   "hint": "Перечисли глаголы через запятую, перед последним — *and*. Кто делает, называем один раз в начале. С he / she / it — окончание у каждого глагола.",
   "items": [
    {
     "src": "Kate comes home. She eats a sandwich. She calls her friend.",
     "task": "Объедини в одно предложение: действия одно за другим.",
     "answers": [
      "Kate comes home, eats a sandwich and calls her friend.",
      "Kate comes home and eats a sandwich and calls her friend."
     ],
     "why": "Kate — «она»: у каждого глагола окончание — comes, eats, calls.",
     "wrong": [
      {
       "a": [
        "Kate comes home, eat a sandwich and call her friend.",
        "Kate comes home eat a sandwich and call her friend."
       ],
       "why": "Окончание нужно у *каждого* глагола: comes, *eats*, *calls*."
      }
     ],
     "other": "Начни с Kate comes home, … и перед последним действием поставь and.",
     "retry": {
      "src": "My dad opens the shop. He makes coffee. He waits for the first customers.",
      "task": "Объедини в одно предложение: действия одно за другим.",
      "answers": [
       "My dad opens the shop, makes coffee and waits for the first customers.",
       "My dad opens the shop and makes coffee and waits for the first customers."
      ],
      "why": "My dad — «он»: у каждого глагола окончание — opens, makes, waits.",
      "wrong": [
       {
        "a": [
         "My dad opens the shop, make coffee and wait for the first customers.",
         "My dad opens the shop make coffee and wait for the first customers."
        ],
        "why": "Окончание нужно у *каждого* глагола: opens, *makes*, *waits*."
       }
      ],
      "other": "Начни с My dad opens the shop, … и перед последним действием поставь and."
     }
    },
    {
     "src": "I wake up. I switch off the alarm. I go back to sleep!",
     "task": "Объедини в одно предложение: действия одно за другим.",
     "answers": [
      "I wake up, switch off the alarm and go back to sleep!",
      "I wake up and switch off the alarm and go back to sleep!"
     ],
     "why": "I — окончания нет ни у одного глагола: wake up, switch off, go.",
     "wrong": [
      {
       "a": [
        "I wake up, switches off the alarm and goes back to sleep!"
       ],
       "why": "После I окончания -s нет ни у одного глагола: *switch*, *go*."
      }
     ],
     "other": "Начни с I wake up, … и перед последним действием поставь and.",
     "retry": {
      "src": "We get off the bus. We cross the road. We go into the school.",
      "task": "Объедини в одно предложение: действия одно за другим.",
      "answers": [
       "We get off the bus, cross the road and go into the school.",
       "We get off the bus and cross the road and go into the school."
      ],
      "why": "we — окончания нет ни у одного глагола: get off, cross, go.",
      "wrong": [
       {
        "a": [
         "We get off the bus, crosses the road and goes into the school."
        ],
        "why": "После we окончания -s нет ни у одного глагола: *cross*, *go*."
       }
      ],
      "other": "Начни с We get off the bus, … и перед последним действием поставь and."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Present Simple — про то, что бывает *регулярно* (every day, usually, on Sundays), что *так есть всегда* (живёт, работает), и про несколько действий *одно за другим*. am / is / are с обычным глаголом не нужны: I *go*, she *goes*. С he / she / it — окончание -s у *каждого* глагола.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Present Simple — привычки, постоянное и одно за другим. Без am / is / are, с -s у каждого глагола после he / she / it.",
     "rows": [
      {
       "s": "My aunt lives in Kazan.",
       "ok": true,
       "why": "Где живёт — постоянно; aunt — «она» → lives. Всё верно.",
       "brief": "Постоянно — lives."
      },
      {
       "s": "I am go to the gym on Tuesdays.",
       "ok": false,
       "why": "am не нужен: I *go* to the gym on Tuesdays.",
       "brief": "Нужно I go."
      },
      {
       "s": "Every evening he does his homework, has dinner and watch TV.",
       "ok": false,
       "why": "Окончание нужно у каждого глагола: does, has и *watches*.",
       "brief": "Нужно watches."
      },
      {
       "s": "We often visit our cousins in summer.",
       "ok": true,
       "why": "often — привычка; we → visit. Всё верно.",
       "brief": "Привычка — visit."
      },
      {
       "s": "She is usually walk to school.",
       "ok": false,
       "why": "is не нужен: She usually *walks* to school.",
       "brief": "Нужно usually walks."
      },
      {
       "s": "First I feed the cat, then I make breakfast.",
       "ok": true,
       "why": "Одно за другим, I → feed, make. Всё верно.",
       "brief": "Одно за другим."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Present Simple — привычки, постоянное и одно за другим. Без am / is / are, с -s у каждого глагола после he / she / it.",
      "rows": [
       {
        "s": "My cousin works as a teacher.",
        "ok": true,
        "why": "Кем работает — постоянно; cousin — один → works. Всё верно.",
        "brief": "Постоянно — works."
       },
       {
        "s": "We are play chess every Friday.",
        "ok": false,
        "why": "are не нужен: We *play* chess every Friday.",
        "brief": "Нужно We play."
       },
       {
        "s": "He comes home, take a shower and goes to bed.",
        "ok": false,
        "why": "Окончание нужно у каждого глагола: comes, *takes*, goes.",
        "brief": "Нужно takes."
       },
       {
        "s": "They sometimes eat out at the weekend.",
        "ok": true,
        "why": "sometimes — привычка; they → eat. Всё верно.",
        "brief": "Привычка — eat."
       },
       {
        "s": "Ben is often help his mum.",
        "ok": false,
        "why": "is не нужен: Ben often *helps* his mum.",
        "brief": "Нужно often helps."
       },
       {
        "s": "First she opens the window, then she waters the plants.",
        "ok": true,
        "why": "Одно за другим, she → opens, waters. Всё верно.",
        "brief": "Одно за другим."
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
   "hint": "am / is / are с обычным глаголом не нужны: I *go*, she *goes*. С he / she / it — окончание -s у *каждого* глагола.",
   "items": [
    {
     "s": "Every summer my grandparents comes to visit us.",
     "bad": 4,
     "fix": [
      "come"
     ],
     "why": "grandparents — «они»: окончания нет — *come*.",
     "pick": {
      "3": "*grandparents* — верно. Они — «они», поэтому ошибка в глаголе."
     },
     "retry": {
      "s": "On Saturdays my friends plays football in the park.",
      "bad": 4,
      "fix": [
       "play"
      ],
      "why": "friends — «они»: окончания нет — *play*.",
      "pick": {
       "3": "*friends* — верно. Они — «они», поэтому ошибка в глаголе."
      }
     }
    },
    {
     "s": "He gets up at seven, have breakfast and leaves at eight.",
     "bad": 5,
     "fix": [
      "has"
     ],
     "why": "he — окончание у каждого глагола: gets, *has*, leaves (have → has).",
     "wrong": [
      {
       "a": [
        "haves"
       ],
       "why": "have с he / she / it — особая форма: *has*."
      }
     ],
     "pick": {
      "1": "*gets* — верно. Ошибка во втором глаголе.",
      "8": "*leaves* — верно. Ошибка во втором глаголе."
     },
     "retry": {
      "s": "She finishes school at two, go home and has lunch.",
      "bad": 5,
      "fix": [
       "goes"
      ],
      "why": "she — окончание у каждого глагола: finishes, *goes*, has.",
      "wrong": [
       {
        "a": [
         "gos"
        ],
        "why": "После -o пишем -es: *goes*."
       }
      ],
      "pick": {
       "1": "*finishes* — верно. Ошибка во втором глаголе.",
       "8": "*has* — верно. Ошибка во втором глаголе."
      }
     }
    },
    {
     "s": "My uncle live in Canada.",
     "bad": 2,
     "fix": [
      "lives"
     ],
     "why": "uncle — «он», живёт постоянно → *lives*.",
     "retry": {
      "s": "Our teacher speak four languages.",
      "bad": 2,
      "fix": [
       "speaks"
      ],
      "why": "teacher — один, «он/она» → *speaks*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Present Simple — про то, что бывает *регулярно* (every day, usually, on Sundays), что *так есть всегда* (живёт, работает), и про несколько действий *одно за другим*. am / is / are с обычным глаголом не нужны: I *go*, she *goes*. С he / she / it — окончание -s у *каждого* глагола.",
   "items": [
    {
     "ru": "По воскресеньям мы обычно обедаем у бабушки.",
     "words": [
      "On",
      "Sundays",
      "we",
      "usually",
      "have",
      "lunch",
      "at",
      "Granny's"
     ],
     "answer": "On Sundays we usually have lunch at Granny's.",
     "why": "usually стоит перед глаголом; am / is / are не нужны.",
     "extra": [
      "are"
     ],
     "extraWhy": {
      "are": "are с обычным глаголом не нужен: we usually *have* lunch."
     },
     "alt": [
      "We usually have lunch at Granny's on Sundays."
     ],
     "wrong": [
      {
       "a": "On Sundays we have usually lunch at Granny's.",
       "why": "usually ставим *перед* глаголом: we *usually have*."
      }
     ],
     "retry": {
      "ru": "Каждое утро Сэм гуляет с собакой.",
      "words": [
       "Sam",
       "walks",
       "his",
       "dog",
       "every",
       "morning"
      ],
      "answer": "Sam walks his dog every morning.",
      "why": "Sam — «он» → walks.",
      "extra": [
       "walk"
      ],
      "extraWhy": {
       "walk": "Sam — «он», нужно окончание: *walks*."
      },
      "alt": [
       "Every morning Sam walks his dog."
      ]
     }
    },
    {
     "ru": "Я прихожу домой, обедаю и делаю уроки.",
     "words": [
      "I",
      "come",
      "home,",
      "have",
      "lunch",
      "and",
      "do",
      "my",
      "homework"
     ],
     "answer": "I come home, have lunch and do my homework.",
     "why": "Одно за другим: три глагола подряд, перед последним — and.",
     "extra": [
      "am"
     ],
     "extraWhy": {
      "am": "am с обычным глаголом не нужен: I *come* home."
     },
     "retry": {
      "ru": "Она встаёт, одевается и идёт в школу.",
      "words": [
       "She",
       "gets",
       "up,",
       "gets",
       "dressed",
       "and",
       "goes",
       "to",
       "school"
      ],
      "answer": "She gets up, gets dressed and goes to school.",
      "why": "Одно за другим, she → окончание у каждого глагола: gets, gets, goes.",
      "extra": [
       "go"
      ],
      "extraWhy": {
       "go": "she — «она», нужно окончание: *goes*."
      }
     }
    }
   ]
  }
 ]
};
