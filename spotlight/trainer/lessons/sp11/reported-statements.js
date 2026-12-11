/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-reported-statements",
 "grade": 11,
 "group": "10+",
 "module": "Module 6 · Communication",
 "topic": "Reported Speech",
 "title": "He said (that) he was tired: косвенная речь",
 "memo": {
  "rule": "Пересказываем чьи-то слова после {b:said} — глагол «шагает назад» в прошлое, а местоимения меняются по смыслу. Кавычки исчезают, {p:that} после said можно не говорить.",
  "table": {
   "head": [
    "Было",
    "Стало",
    "Пример"
   ],
   "rows": [
    [
     "{r:am / is / are}",
     "{g:was / were}",
     "«I'm tired.» → He said he {g:was} tired.\nОн сказал, что устал."
    ],
    [
     "{r:live / lives}",
     "{g:lived}",
     "«I live in Bath.» → She said she {g:lived} in Bath.\nОна сказала, что живёт в Бате."
    ],
    [
     "{r:am writing}",
     "{g:was writing}",
     "«I'm writing a blog.» → She said she {g:was writing} a blog.\nОна сказала, что пишет блог."
    ],
    [
     "{r:have / has} + V3",
     "{g:had} + V3",
     "«We've finished.» → They said they {g:had finished}.\nОни сказали, что закончили."
    ],
    [
     "{r:lost}",
     "{g:had lost}\n(или lost)",
     "«I lost my key.» → He said he {g:had lost} his key.\nОн сказал, что потерял ключ."
    ],
    [
     "{r:will} + V",
     "{g:would} + V",
     "«I'll call you.» → She said she {g:would call} me.\nОна сказала, что позвонит мне."
    ]
   ]
  },
  "tables": [
   {
    "title": "Местоимения — по смыслу",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{r:I} → {g:he / she}\n{r:my} → {g:his / her}",
      "Kate: «{r:I} love {r:my} job.»\nKate said {g:she} loved {g:her} job.\nКейт сказала, что любит свою работу."
     ],
     [
      "{r:we} → {g:they}\n{r:our} → {g:their}",
      "«{r:We} like {r:our} school.»\nThey said {g:they} liked {g:their} school.\nОни сказали, что им нравится их школа."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He said that he is tired.",
    "good": "He said that he was tired.",
    "why": "После said — время *назад*: is → was."
   },
   {
    "bad": "She said she will come.",
    "good": "She said she would come.",
    "why": "will → *would*."
   },
   {
    "bad": "Tom said that I had lost my keys.",
    "good": "Tom said that he had lost his keys.",
    "why": "Том говорил о себе: I → *he*, my → *his*."
   }
  ],
  "remember": "После *said* время на шаг назад: is → {g:was}, live → {g:lived}, has done → {g:had done}, did → {g:had done}, will → {g:would}.",
  "note": "Отрицание тоже сдвигается: «I don't know.» → He said he {g:didn't} know. that можно опустить: He said ({p:that}) he was tired.",
  "examples": [
   {
    "en": "Stella said (that) she had ordered pizza.",
    "ru": "Стелла сказала, что заказала пиццу."
   },
   {
    "en": "Mike said he worked for a TV channel.",
    "ru": "Майк сказал, что работает на телеканале."
   },
   {
    "en": "The girls said they were learning Spanish.",
    "ru": "Девочки сказали, что учат испанский."
   },
   {
    "en": "Dad said that he would fix my phone.",
    "ru": "Папа сказал, что починит мой телефон."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Перескажи",
   "hint": "После *said* время на шаг назад: am / is → was, will → would, have done → had done.",
   "items": [
    {
     "q": "«I am really busy,» said Jack. → Jack said that he ___ really busy.",
     "opts": [
      {
       "t": "was",
       "ok": true,
       "why": "После said время назад: am → *was*."
      },
      {
       "t": "is",
       "why": "Время не сдвинули. После said: am → *was*."
      },
      {
       "t": "has been",
       "why": "am → *was*, а не has been."
      }
     ],
     "retry": {
      "q": "«I'm hungry,» said Lucy. → Lucy said that she ___ hungry.",
      "opts": [
       {
        "t": "was",
        "ok": true,
        "why": "После said время назад: am → *was*."
       },
       {
        "t": "is",
        "why": "Время не сдвинули. После said: am → *was*."
       },
       {
        "t": "has been",
        "why": "am → *was*, а не has been."
       }
      ]
     }
    },
    {
     "q": "«I will send you the photos,» Sam said. → Sam said he ___ send me the photos.",
     "opts": [
      {
       "t": "would",
       "ok": true,
       "why": "will → *would*."
      },
      {
       "t": "will",
       "why": "Время не сдвинули. После said: will → *would*."
      },
      {
       "t": "had",
       "why": "will → *would*; had сюда не подходит."
      }
     ],
     "retry": {
      "q": "«We will win the match,» the players said. → The players said they ___ win the match.",
      "opts": [
       {
        "t": "would",
        "ok": true,
        "why": "will → *would*."
       },
       {
        "t": "will",
        "why": "Время не сдвинули. После said: will → *would*."
       },
       {
        "t": "had",
        "why": "will → *would*; had сюда не подходит."
       }
      ]
     }
    },
    {
     "q": "«I have finished my article,» said the journalist. → The journalist said she ___ her article.",
     "opts": [
      {
       "t": "had finished",
       "ok": true,
       "why": "have finished → *had finished*."
      },
      {
       "t": "has finished",
       "why": "Время не сдвинули. После said: has finished → *had finished*."
      },
      {
       "t": "would finish",
       "why": "would — это пересказ will. Здесь было have finished → had finished."
      }
     ],
     "retry": {
      "q": "«We have read the book,» said the students. → The students said they ___ the book.",
      "opts": [
       {
        "t": "had read",
        "ok": true,
        "why": "have read → *had read*."
       },
       {
        "t": "have read",
        "why": "Время не сдвинули. После said: have read → *had read*."
       },
       {
        "t": "would read",
        "why": "would — это пересказ will. Здесь было have read → had read."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что он сказал?",
   "say": "Соедини слова и их пересказ.",
   "hint": "am → was, like → liked, have lost → had lost, will → would.",
   "items": [
    {
     "pairs": [
      {
       "l": "«I like jazz.»",
       "r": "He said he liked jazz.",
       "why": "like → *liked*."
      },
      {
       "l": "«I'm watching the news.»",
       "r": "He said he was watching the news.",
       "why": "am watching → *was watching*."
      },
      {
       "l": "«I've lost my phone.»",
       "r": "He said he had lost his phone.",
       "why": "have lost → *had lost*, my → his."
      },
      {
       "l": "«I'll write to you.»",
       "r": "He said he would write to me.",
       "why": "will → *would*, you → me."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "«I speak three languages.»",
        "r": "She said she spoke three languages.",
        "why": "speak → *spoke*."
       },
       {
        "l": "«I'm learning Welsh.»",
        "r": "She said she was learning Welsh.",
        "why": "am learning → *was learning*."
       },
       {
        "l": "«I've read the article.»",
        "r": "She said she had read the article.",
        "why": "have read → *had read*."
       },
       {
        "l": "«I'll call back.»",
        "r": "She said she would call back.",
        "why": "will → *would*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Сдвинь время",
   "say": "Перескажи: впиши глагол в нужной форме. После said время шагает на шаг назад.",
   "hint": "После *said* время на шаг назад: work → worked, sent → had sent, is chatting → was chatting.",
   "items": [
    {
     "q": "«I work for a TV channel,» said Mike. → Mike said he ___ for a TV channel.",
     "answers": [
      "worked"
     ],
     "why": "work → *worked*: время на шаг назад.",
     "wrong": [
      {
       "a": [
        "works",
        "work"
       ],
       "why": "Время не сдвинули. После said: work → *worked*."
      },
      {
       "a": [
        "had worked"
       ],
       "why": "work → *worked*. had + V3 — это пересказ have worked или worked."
      }
     ],
     "other": "Нужно worked.",
     "retry": {
      "q": "«I know the answer,» said Amy. → Amy said she ___ the answer.",
      "answers": [
       "knew"
      ],
      "why": "know → *knew*: время на шаг назад.",
      "wrong": [
       {
        "a": [
         "knows",
         "know"
        ],
        "why": "Время не сдвинули. После said: know → *knew*."
       },
       {
        "a": [
         "knowed"
        ],
        "why": "know — неправильный глагол: *knew*."
       },
       {
        "a": [
         "had known"
        ],
        "why": "know → *knew*. had + V3 — это пересказ have known или knew."
       }
      ],
      "other": "Нужно knew."
     }
    },
    {
     "q": "«I sent the email,» said Paul. → Paul said he ___ the email.",
     "answers": [
      "had sent",
      "sent"
     ],
     "why": "sent → *had sent* (можно оставить и sent).",
     "wrong": [
      {
       "a": [
        "has sent"
       ],
       "why": "После said — had, а не has: *had sent*."
      },
      {
       "a": [
        "sends",
        "send"
       ],
       "why": "Он говорил о прошлом: had sent."
      }
     ],
     "other": "Нужно had sent.",
     "retry": {
      "q": "«I met a famous actor,» said Zoe. → Zoe said she ___ a famous actor.",
      "answers": [
       "had met",
       "met"
      ],
      "why": "met → *had met* (можно оставить и met).",
      "wrong": [
       {
        "a": [
         "has met"
        ],
        "why": "После said — had, а не has: *had met*."
       },
       {
        "a": [
         "had meet"
        ],
        "why": "После had — третья форма: met."
       },
       {
        "a": [
         "meets",
         "meet"
        ],
        "why": "Она говорила о прошлом: had met."
       }
      ],
      "other": "Нужно had met."
     }
    },
    {
     "q": "«My sister is chatting online,» said Ben. → Ben said his sister ___ online.",
     "answers": [
      "was chatting"
     ],
     "why": "is chatting → *was chatting*.",
     "wrong": [
      {
       "a": [
        "is chatting"
       ],
       "why": "Время не сдвинули. После said: is chatting → *was chatting*."
      },
      {
       "a": [
        "chatted"
       ],
       "why": "-ing остаётся: is chatting → *was chatting*."
      },
      {
       "a": [
        "were chatting"
       ],
       "why": "his sister — она одна: *was* chatting."
      }
     ],
     "other": "Нужно was chatting.",
     "retry": {
      "q": "«The children are sleeping,» said Mum. → Mum said the children ___.",
      "answers": [
       "were sleeping"
      ],
      "why": "are sleeping → *were sleeping*.",
      "wrong": [
       {
        "a": [
         "are sleeping"
        ],
        "why": "Время не сдвинули. После said: are sleeping → *were sleeping*."
       },
       {
        "a": [
         "slept"
        ],
        "why": "-ing остаётся: are sleeping → *were sleeping*."
       },
       {
        "a": [
         "was sleeping"
        ],
        "why": "the children — их много: *were* sleeping."
       }
      ],
      "other": "Нужно were sleeping."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Интервью для газеты",
   "hint": "Время на шаг назад: have → had, make → made, will → would. «my» в пересказе — по смыслу: *her* или *his*.",
   "items": [
    {
     "names": [
      "Ella",
      "Josh"
     ],
     "scene": "Элла взяла интервью у известной блогерши для школьной газеты. Джош спрашивает, что та рассказала.",
     "lines": [
      {
       "who": 1,
       "t": "So, how was the interview?"
      },
      {
       "who": 0,
       "t": "Great! She said she ___ three million followers.",
       "opts": [
        {
         "t": "had",
         "ok": true,
         "why": "«I have three million followers» → she *had*: have → had."
        },
        {
         "t": "has",
         "why": "Время не сдвинули. После said: have → *had*."
        },
        {
         "t": "would have",
         "why": "would — это пересказ will. Здесь было have → had."
        }
       ]
      },
      {
       "who": 1,
       "t": "Wow! What else?"
      },
      {
       "who": 0,
       "t": "She said she ___ a new video every day.",
       "opts": [
        {
         "t": "made",
         "ok": true,
         "why": "«I make a new video every day» → she *made*."
        },
        {
         "t": "makes",
         "why": "Время не сдвинули. После said: make → *made*."
        },
        {
         "t": "would make",
         "why": "would — это пересказ will. Здесь было make → made."
        }
       ]
      },
      {
       "who": 1,
       "t": "And what about her plans?"
      },
      {
       "who": 0,
       "t": "She said she ___ a book about her life.",
       "opts": [
        {
         "t": "would write",
         "ok": true,
         "why": "«I will write a book» → she *would write*."
        },
        {
         "t": "will write",
         "why": "Время не сдвинули. После said: will → *would*."
        },
        {
         "t": "wrote",
         "why": "Она говорила о будущем (will), а will → *would*: would write."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh, and she said ___ parents were her biggest fans.",
       "opts": [
        {
         "t": "her",
         "ok": true,
         "why": "Блогерша сказала «my parents», а в пересказе — *her* parents (её родители)."
        },
        {
         "t": "my",
         "why": "«my» — это слова блогерши. Элла пересказывает: *her* parents."
        },
        {
         "t": "their",
         "why": "Родители — блогерши (она одна): *her* parents."
        }
       ]
      },
      {
       "who": 1,
       "t": "Sweet! I can't wait to read the article."
      }
     ],
     "why": "После said время на шаг назад, местоимения — по смыслу.",
     "retry": {
      "names": [
       "Harry",
       "Nora"
      ],
      "scene": "Гарри смотрел по телевизору интервью с космонавтом и пересказывает его Норе.",
      "lines": [
       {
        "who": 0,
        "t": "The astronaut said he ___ on the International Space Station.",
        "opts": [
         {
          "t": "worked",
          "ok": true,
          "why": "«I work on the station» → he *worked*."
         },
         {
          "t": "works",
          "why": "Время не сдвинули. После said: work → *worked*."
         },
         {
          "t": "would work",
          "why": "would — это пересказ will. Здесь было work → worked."
         }
        ]
       },
       {
        "who": 1,
        "t": "Cool! What did he say about the food?"
       },
       {
        "who": 0,
        "t": "He said the food ___ terrible at first.",
        "opts": [
         {
          "t": "had been",
          "ok": true,
          "why": "«The food was terrible» → *had been* (было в прошлом — ещё шаг назад)."
         },
         {
          "t": "has been",
          "why": "После said — had, а не has: *had been*."
         },
         {
          "t": "is",
          "why": "Время не сдвинули, и речь о прошлом: was → *had been*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And is he going back?"
       },
       {
        "who": 0,
        "t": "Yes, he said he ___ to space again.",
        "opts": [
         {
          "t": "would go",
          "ok": true,
          "why": "«I will go to space again» → he *would go*."
         },
         {
          "t": "will go",
          "why": "Время не сдвинули. После said: will → *would*."
         },
         {
          "t": "went",
          "why": "Он говорил о будущем (will), а will → *would*: would go."
         }
        ]
       },
       {
        "who": 0,
        "t": "He also said ___ family missed him a lot.",
        "opts": [
         {
          "t": "his",
          "ok": true,
          "why": "Космонавт сказал «my family», а в пересказе — *his* family (его семья)."
         },
         {
          "t": "my",
          "why": "«my» — это слова космонавта. Гарри пересказывает: *his* family."
         },
         {
          "t": "their",
          "why": "Семья космонавта (он один): *his* family."
         }
        ]
       },
       {
        "who": 1,
        "t": "I'm not surprised!"
       }
      ],
      "why": "После said время на шаг назад, местоимения — по смыслу."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Во что превратится глагол?",
   "say": "Разложи слова по столбикам: каким станет глагол после said.",
   "hint": "am / is / are → was / were. have / has + V3 → had + V3. will → would.",
   "items": [
    {
     "cols": [
      "was / were",
      "had + V3",
      "would + V"
     ],
     "cards": [
      {
       "t": "«I am cold.»",
       "c": 0,
       "why": "am → *was*: He said he was cold."
      },
      {
       "t": "«We are tired.»",
       "c": 0,
       "why": "are → *were*: They said they were tired."
      },
      {
       "t": "«I have lost my key.»",
       "c": 1,
       "why": "have lost → *had lost*."
      },
      {
       "t": "«She has left.»",
       "c": 1,
       "why": "has left → *had left*."
      },
      {
       "t": "«I will help you.»",
       "c": 2,
       "why": "will help → *would help*."
      },
      {
       "t": "«It will rain.»",
       "c": 2,
       "why": "will rain → *would rain*."
      }
     ],
     "why": "am / is / are → was / were; have / has + V3 → had + V3; will → would.",
     "retry": {
      "cols": [
       "was / were",
       "had + V3",
       "would + V"
      ],
      "cards": [
       {
        "t": "«The film is boring.»",
        "c": 0,
        "why": "is → *was*: He said the film was boring."
       },
       {
        "t": "«They are at the cinema.»",
        "c": 0,
        "why": "are → *were*: She said they were at the cinema."
       },
       {
        "t": "«I have finished.»",
        "c": 1,
        "why": "have finished → *had finished*."
       },
       {
        "t": "«We have bought a new TV.»",
        "c": 1,
        "why": "have bought → *had bought*."
       },
       {
        "t": "«I'll be late.»",
        "c": 2,
        "why": "will be → *would be*."
       },
       {
        "t": "«Dad will drive us.»",
        "c": 2,
        "why": "will drive → *would drive*."
       }
      ],
      "why": "am / is / are → was / were; have / has + V3 → had + V3; will → would."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи полностью",
   "say": "Перескажи слова, начав с said. That можно писать или не писать.",
   "hint": "Время на шаг назад; I / my → he, she / his, her; we / our → they / their.",
   "items": [
    {
     "src": "Anna: «I am learning Chinese.»",
     "task": "Перескажи: Anna said (that) …",
     "answers": [
      "Anna said she was learning Chinese.",
      "Anna said that she was learning Chinese."
     ],
     "why": "am learning → *was learning*, I → she.",
     "wrong": [
      {
       "a": [
        "Anna said she is learning Chinese.",
        "Anna said that she is learning Chinese."
       ],
       "why": "Время не сдвинули: am learning → *was learning*."
      },
      {
       "a": [
        "Anna said I was learning Chinese.",
        "Anna said that I was learning Chinese."
       ],
       "why": "Анна говорила о себе: I → *she*."
      }
     ],
     "other": "Нужно: Anna said she was learning Chinese.",
     "retry": {
      "src": "Max: «I am writing a song.»",
      "task": "Перескажи: Max said (that) …",
      "answers": [
       "Max said he was writing a song.",
       "Max said that he was writing a song."
      ],
      "why": "am writing → *was writing*, I → he.",
      "wrong": [
       {
        "a": [
         "Max said he is writing a song.",
         "Max said that he is writing a song."
        ],
        "why": "Время не сдвинули: am writing → *was writing*."
       },
       {
        "a": [
         "Max said I was writing a song.",
         "Max said that I was writing a song."
        ],
        "why": "Макс говорил о себе: I → *he*."
       }
      ],
      "other": "Нужно: Max said he was writing a song."
     }
    },
    {
     "src": "Tom: «I have forgotten my password.»",
     "task": "Перескажи: Tom said (that) …",
     "answers": [
      "Tom said he had forgotten his password.",
      "Tom said that he had forgotten his password."
     ],
     "why": "have forgotten → *had forgotten*, I → he, my → his.",
     "wrong": [
      {
       "a": [
        "Tom said he has forgotten his password.",
        "Tom said that he has forgotten his password."
       ],
       "why": "После said — had: *had forgotten*."
      },
      {
       "a": [
        "Tom said he had forgotten my password.",
        "Tom said that he had forgotten my password."
       ],
       "why": "Пароль Тома: my → *his*."
      },
      {
       "a": [
        "Tom said I had forgotten my password.",
        "Tom said that I had forgotten my password."
       ],
       "why": "Том говорил о себе: I → *he*, my → *his*."
      }
     ],
     "other": "Нужно: Tom said he had forgotten his password.",
     "retry": {
      "src": "Kate: «I have broken my phone.»",
      "task": "Перескажи: Kate said (that) …",
      "answers": [
       "Kate said she had broken her phone.",
       "Kate said that she had broken her phone."
      ],
      "why": "have broken → *had broken*, I → she, my → her.",
      "wrong": [
       {
        "a": [
         "Kate said she has broken her phone.",
         "Kate said that she has broken her phone."
        ],
        "why": "После said — had: *had broken*."
       },
       {
        "a": [
         "Kate said she had broken my phone.",
         "Kate said that she had broken my phone."
        ],
        "why": "Телефон Кейт: my → *her*."
       },
       {
        "a": [
         "Kate said I had broken my phone.",
         "Kate said that I had broken my phone."
        ],
        "why": "Кейт говорила о себе: I → *she*, my → *her*."
       }
      ],
      "other": "Нужно: Kate said she had broken her phone."
     }
    },
    {
     "src": "The twins: «We will visit our grandparents.»",
     "task": "Перескажи: The twins said (that) …",
     "answers": [
      "The twins said they would visit their grandparents.",
      "The twins said that they would visit their grandparents."
     ],
     "why": "will → *would*, we → they, our → their.",
     "wrong": [
      {
       "a": [
        "The twins said they will visit their grandparents.",
        "The twins said that they will visit their grandparents."
       ],
       "why": "Время не сдвинули: will → *would*."
      },
      {
       "a": [
        "The twins said we would visit our grandparents.",
        "The twins said that we would visit our grandparents."
       ],
       "why": "Близнецы говорили о себе: we → *they*, our → *their*."
      },
      {
       "a": [
        "The twins said they would visit our grandparents.",
        "The twins said that they would visit our grandparents."
       ],
       "why": "Бабушка и дедушка близнецов: our → *their*."
      }
     ],
     "other": "Нужно: The twins said they would visit their grandparents.",
     "retry": {
      "src": "My friends: «We will bring our cameras.»",
      "task": "Перескажи: My friends said (that) …",
      "answers": [
       "My friends said they would bring their cameras.",
       "My friends said that they would bring their cameras."
      ],
      "why": "will → *would*, we → they, our → their.",
      "wrong": [
       {
        "a": [
         "My friends said they will bring their cameras.",
         "My friends said that they will bring their cameras."
        ],
        "why": "Время не сдвинули: will → *would*."
       },
       {
        "a": [
         "My friends said we would bring our cameras.",
         "My friends said that we would bring our cameras."
        ],
        "why": "Друзья говорили о себе: we → *they*, our → *their*."
       },
       {
        "a": [
         "My friends said they would bring our cameras.",
         "My friends said that they would bring our cameras."
        ],
        "why": "Камеры друзей: our → *their*."
       }
      ],
      "other": "Нужно: My friends said they would bring their cameras."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно пересказали?",
   "say": "Реши, правильно ли пересказаны слова.",
   "hint": "Проверь две вещи: сдвинулось ли время и правильные ли местоимения.",
   "items": [
    {
     "q": "Правильно ли пересказано?",
     "rows": [
      {
       "s": "«I'm tired.» → He said he was tired.",
       "ok": true,
       "why": "am → was, I → he — верно.",
       "brief": "Верно."
      },
      {
       "s": "«I'm looking for my keys.» → She said she is looking for her keys.",
       "ok": false,
       "why": "После said: am looking → *was looking*: She said she was looking for her keys.",
       "brief": "is → was."
      },
      {
       "s": "«I've lost my bag.» → Mia said she had lost her bag.",
       "ok": true,
       "why": "have lost → had lost, my → her — верно.",
       "brief": "Верно."
      },
      {
       "s": "«I'll help you.» → Ben said he will help me.",
       "ok": false,
       "why": "will → *would*: Ben said he would help me.",
       "brief": "will → would."
      },
      {
       "s": "«We are busy.» → They said that we were busy.",
       "ok": false,
       "why": "Они говорили о себе: we → *they*: They said that they were busy.",
       "brief": "we → they."
      },
      {
       "s": "«I don't eat meat.» → Lisa said she didn't eat meat.",
       "ok": true,
       "why": "don't → didn't — верно.",
       "brief": "Верно."
      }
     ],
     "why": "После said время на шаг назад, местоимения — по смыслу.",
     "retry": {
      "q": "Правильно ли пересказано?",
      "rows": [
       {
        "s": "«I'm hungry.» → Tom said he was hungry.",
        "ok": true,
        "why": "am → was, I → he — верно.",
        "brief": "Верно."
       },
       {
        "s": "«I'm making dinner.» → Jane said she is making dinner.",
        "ok": false,
        "why": "После said: am making → *was making*: Jane said she was making dinner.",
        "brief": "is → was."
       },
       {
        "s": "«We have finished.» → They said they had finished.",
        "ok": true,
        "why": "have finished → had finished, we → they — верно.",
        "brief": "Верно."
       },
       {
        "s": "«I'll be late.» → Sam said he will be late.",
        "ok": false,
        "why": "will → *would*: Sam said he would be late.",
        "brief": "will → would."
       },
       {
        "s": "«I love my dog.» → Amy said she loved my dog.",
        "ok": false,
        "why": "Собака Эми: my → *her*: Amy said she loved her dog.",
        "brief": "my → her."
       },
       {
        "s": "«I'm not ready.» → Leo said he wasn't ready.",
        "ok": true,
        "why": "am not → wasn't — верно.",
        "brief": "Верно."
       }
      ],
      "why": "После said время на шаг назад, местоимения — по смыслу."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "После *said* время на шаг назад: is → was, has → had, will → would.",
   "items": [
    {
     "s": "Lucy said that she is busy with her project.",
     "bad": 4,
     "fix": [
      "was"
     ],
     "why": "После said время назад: is → *was*.",
     "wrong": [
      {
       "a": [
        "were"
       ],
       "why": "she — одна: *was*."
      },
      {
       "a": [
        "has been"
       ],
       "why": "is → *was*, а не has been."
      }
     ],
     "pick": {
      "1": "said — верно: вводит пересказ.",
      "7": "her — верно: Люси говорит о своём проекте."
     },
     "retry": {
      "s": "Dan said that he has lost his ticket.",
      "bad": 4,
      "fix": [
       "had"
      ],
      "why": "После said: has lost → *had* lost.",
      "wrong": [
       {
        "a": [
         "have"
        ],
        "why": "После said — *had*: had lost."
       }
      ],
      "pick": {
       "1": "said — верно: вводит пересказ.",
       "6": "his — верно: Дэн говорит о своём билете."
      }
     }
    },
    {
     "s": "The singer said that she will sing a new song.",
     "bad": 5,
     "fix": [
      "would"
     ],
     "why": "После said: will → *would*.",
     "wrong": [
      {
       "a": [
        "will be"
       ],
       "why": "will → *would*: she would sing."
      },
      {
       "a": [
        "had"
       ],
       "why": "will → *would*; had сюда не подходит."
      }
     ],
     "pick": {
      "4": "she — верно: певица говорит о себе.",
      "8": "new — верно."
     },
     "retry": {
      "s": "Grandpa said he will phone us.",
      "bad": 3,
      "fix": [
       "would"
      ],
      "why": "После said: will → *would*.",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "will → *would*; had сюда не подходит."
       }
      ],
      "pick": {
       "2": "he — верно: дедушка говорит о себе.",
       "5": "us — верно: «нам»."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что изменилось?",
   "hint": "Ищи глаголы *после* said: они сдвинулись в прошлое.",
   "items": [
    {
     "task": "Нажми на глаголы, которые при пересказе «шагнули назад» (love → loved, will → would).",
     "text": "I interviewed our head teacher for the school blog. She said that she loved her job. She said the school needed a new library. She also said that she would start a film club.",
     "ok": [
      13,
      20,
      29
     ],
     "notes": {
      "1": "interviewed — это мой рассказ о том, что я сделал, а не пересказ её слов.",
      "13": "loved — «I love my job» → she loved: время шагнуло назад.",
      "20": "needed — «The school needs…» → needed: время шагнуло назад.",
      "29": "would — «I will start…» → would start: will → would."
     },
     "why": "При пересказе после said: love → loved, needs → needed, will → would.",
     "retry": {
      "task": "Нажми на глаголы, которые при пересказе «шагнули назад» (miss → missed, will → would).",
      "text": "Our class spoke to a famous astronaut online. He said that he missed his family. He said the view from space was amazing. He said that one day he would fly to the Moon.",
      "ok": [
       12,
       21,
       29
      ],
      "notes": {
       "2": "spoke — это рассказ о нашем классе, а не пересказ его слов.",
       "12": "missed — «I miss my family» → missed: время шагнуло назад.",
       "21": "was — «The view is amazing» → was: время шагнуло назад.",
       "29": "would — «I will fly…» → would fly: will → would."
      },
      "why": "При пересказе после said: miss → missed, is → was, will → would."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери пересказ",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Кто + said (that) + кто + глагол, сдвинутый назад.",
   "items": [
    {
     "ru": "Он сказал, что живёт в Лондоне.",
     "words": [
      "he",
      "said",
      "that",
      "he",
      "lived",
      "in",
      "London"
     ],
     "extra": [
      "lives"
     ],
     "answer": "He said that he lived in London.",
     "why": "После said: lives → *lived*.",
     "extraWhy": {
      "lives": "После said время назад: lives → lived."
     },
     "other": "He said that he + lived + где.",
     "retry": {
      "ru": "Она сказала, что работает в библиотеке.",
      "words": [
       "she",
       "said",
       "that",
       "she",
       "worked",
       "in",
       "a",
       "library"
      ],
      "extra": [
       "works"
      ],
      "answer": "She said that she worked in a library.",
      "why": "После said: works → *worked*.",
      "extraWhy": {
       "works": "После said время назад: works → worked."
      },
      "other": "She said that she + worked + где."
     }
    },
    {
     "ru": "Они сказали, что посмотрят новости.",
     "words": [
      "they",
      "said",
      "they",
      "would",
      "watch",
      "the",
      "news"
     ],
     "extra": [
      "will"
     ],
     "answer": "They said they would watch the news.",
     "why": "После said: will → *would*.",
     "extraWhy": {
      "will": "После said: will → would."
     },
     "other": "They said they + would + watch + что.",
     "retry": {
      "ru": "Мы сказали, что поможем ему.",
      "words": [
       "we",
       "said",
       "we",
       "would",
       "help",
       "him"
      ],
      "extra": [
       "will"
      ],
      "answer": "We said we would help him.",
      "why": "После said: will → *would*.",
      "extraWhy": {
       "will": "После said: will → would."
      },
      "other": "We said we + would + help + кому."
     }
    }
   ]
  }
 ]
};
