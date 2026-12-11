/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-have-gone-been",
 "grade": 10,
 "group": "10+",
 "module": "Module 1 · Strong ties",
 "topic": "have gone to / have been to / have been in",
 "title": "has gone to / has been to / has been in: где он сейчас?",
 "memo": {
  "rule": "Где человек сейчас? *has gone to* — уехал и ещё не вернулся. *has been to* — побывал и уже вернулся. *has been in* — находится там уже какое-то время.",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "Уехал,\nещё там",
     "{o:has gone to}",
     "Kate {o:has gone to} Spain.\nКейт уехала в Испанию (она сейчас там)."
    ],
    [
     "Побывал,\nвернулся",
     "{b:has been to}",
     "Kate {b:has been to} Spain twice.\nКейт дважды была в Испании (она уже дома)."
    ],
    [
     "Там уже\nкакой-то срок",
     "{g:has been in}",
     "Kate {g:has been in} Spain for a month.\nКейт уже месяц в Испании."
    ]
   ]
  },
  "tables": [
   {
    "title": "Подсказки в предложении",
    "head": [
     "Подсказка",
     "Что выбираем"
    ],
    "rows": [
     [
      "She isn't here. He'll be back soon.\nего нет, он скоро вернётся",
      "{o:gone to}"
     ],
     [
      "ever, never, twice, three times\nбывал ли когда-нибудь, сколько раз",
      "{b:been to}"
     ],
     [
      "for a week, since May\nуже неделю, с мая",
      "{g:been in}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I have gone to London three times.",
    "good": "I have been to London three times.",
    "why": "Ты здесь и рассказываешь — значит, вернулся: *been to*."
   },
   {
    "bad": "Grandpa has been to hospital since Monday.",
    "good": "Grandpa has been in hospital since Monday.",
    "why": "Находится там с понедельника — *been in* + for/since."
   },
   {
    "bad": "Tom has gone in Paris.",
    "good": "Tom has gone to Paris.",
    "why": "После *gone* — всегда *to*: куда уехал."
   }
  ],
  "remember": "Вернулся — {b:been to}. Ещё не вернулся — {o:gone to}. Находится там уже какое-то время — {g:been in} + for / since.",
  "note": "С I, you, we, they — *have*: I have been, they have gone. Вопрос: Have you ever *been to* Italy? Сокращения: she's gone, I've been.",
  "examples": [
   {
    "en": "Where's Dad? — He's gone to work.",
    "ru": "Где папа? — Он ушёл на работу (его сейчас нет)."
   },
   {
    "en": "Have you ever been to Scotland?",
    "ru": "Ты когда-нибудь был в Шотландии?"
   },
   {
    "en": "We have been to that café many times.",
    "ru": "Мы много раз ходили в то кафе."
   },
   {
    "en": "My cousin has been in Canada since 2024.",
    "ru": "Мой двоюродный брат в Канаде с 2024 года."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "gone или been?",
   "hint": "Человека сейчас нет — *gone to*. Побывал и вернулся — *been to*. Находится там уже какой-то срок (for, since) — *been in*.",
   "items": [
    {
     "q": "Lucy isn't at school today. She has ___ London with her parents.",
     "opts": [
      {
       "t": "gone to",
       "ok": true,
       "why": "Люси нет в школе — она уехала и ещё не вернулась: *gone to*."
      },
      {
       "t": "been to",
       "why": "*been to* — побывала и уже вернулась. Но Люси нет в школе, она ещё в Лондоне: *gone to*."
      },
      {
       "t": "gone in",
       "why": "После *gone* ставим *to*: куда уехал. А *in* бывает только после *been*."
      }
     ],
     "retry": {
      "q": "Where's Mike? — He has ___ the shops. He'll be back in ten minutes.",
      "opts": [
       {
        "t": "gone to",
        "ok": true,
        "why": "Майка нет, он вернётся через десять минут — ушёл и ещё не вернулся: *gone to*."
       },
       {
        "t": "been to",
        "why": "*been to* — сходил и уже вернулся. А Майк ещё в магазине: *gone to*."
       },
       {
        "t": "gone in",
        "why": "После *gone* ставим *to*: куда уехал. А *in* бывает только после *been*."
       }
      ]
     }
    },
    {
     "q": "I have ___ Scotland twice. It's my favourite place.",
     "opts": [
      {
       "t": "been to",
       "ok": true,
       "why": "*twice* — сколько раз побывал. Говорящий дома и рассказывает: *been to*."
      },
      {
       "t": "gone to",
       "why": "*gone to* значит «уехал и ещё там». Но говорящий рассказывает о двух поездках — он вернулся: *been to*."
      },
      {
       "t": "been in",
       "why": "*been in* — находится там какой-то срок. А *twice* — сколько раз побывал: *been to*."
      }
     ],
     "retry": {
      "q": "My parents have ___ Turkey three times. They always stay in the same hotel.",
      "opts": [
       {
        "t": "been to",
        "ok": true,
        "why": "*three times* — сколько раз побывали, и они вернулись: *been to*."
       },
       {
        "t": "gone to",
        "why": "*gone to* — уехали и ещё там. Но речь о трёх поездках: *been to*."
       },
       {
        "t": "been in",
        "why": "*been in* — находятся там какой-то срок. А *three times* — сколько раз ездили: *been to*."
       }
      ]
     }
    },
    {
     "q": "My cousin has ___ Canada since 2024. He studies at a college there.",
     "opts": [
      {
       "t": "been in",
       "ok": true,
       "why": "*since 2024* — с 2024 года он там и сейчас: *been in*."
      },
      {
       "t": "gone to",
       "why": "*gone to* — просто «уехал». Со *since* говорим, сколько уже человек там находится: *been in*."
      },
      {
       "t": "been to",
       "why": "*been to* — побывал и вернулся. А брат всё ещё учится там: *been in*."
      }
     ],
     "retry": {
      "q": "Grandma has ___ hospital for a week. We visit her every day.",
      "opts": [
       {
        "t": "been in",
        "ok": true,
        "why": "*for a week* — неделю она там и сейчас: *been in*."
       },
       {
        "t": "gone to",
        "why": "*gone to* не говорит, сколько времени. С *for a week* — *been in*."
       },
       {
        "t": "been to",
        "why": "*been to* — побывала и вернулась. А бабушка ещё в больнице, её навещают: *been in*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини предложение с его смыслом.",
   "hint": "gone to — ещё там; been to — уже вернулся; been in — там какой-то срок.",
   "items": [
    {
     "pairs": [
      {
       "l": "Dan has gone to the sports centre.",
       "r": "Дэна нет: он ушёл в спортцентр и ещё там.",
       "why": "*gone to* — ушёл и ещё не вернулся."
      },
      {
       "l": "Dan has been to the sports centre.",
       "r": "Дэн сходил в спортцентр и уже дома.",
       "why": "*been to* — побывал и вернулся."
      },
      {
       "l": "Dan has been in the sports centre for two hours.",
       "r": "Дэн уже два часа в спортцентре.",
       "why": "*been in* + for — сколько времени он там."
      },
      {
       "l": "Dan has never been to a skatepark.",
       "r": "Дэн ни разу не был в скейтпарке.",
       "why": "*never been to* — ни разу не бывал."
      },
      {
       "l": "Dan's parents have gone to work.",
       "r": "Родители Дэна ушли на работу, их нет дома.",
       "why": "*have gone to* — ушли и ещё не вернулись."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Ella has gone to Paris.",
        "r": "Элла уехала в Париж и ещё там.",
        "why": "*gone to* — уехала и ещё не вернулась."
       },
       {
        "l": "Ella has been to Paris.",
        "r": "Элла побывала в Париже и вернулась.",
        "why": "*been to* — побывала и вернулась."
       },
       {
        "l": "Ella has been in Paris since Monday.",
        "r": "Элла в Париже с понедельника.",
        "why": "*been in* + since — с какого времени она там."
       },
       {
        "l": "Ella has been to Paris three times.",
        "r": "Элла ездила в Париж три раза.",
        "why": "*been to* + three times — сколько раз побывала."
       },
       {
        "l": "Ella's brother has gone to the cinema.",
        "r": "Брат Эллы ушёл в кино, его нет дома.",
        "why": "*has gone to* — ушёл и ещё не вернулся."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши gone или been",
   "say": "Впиши одно слово.",
   "hint": "Человека нет — *gone*. Побывал и вернулся — *been to*. Со словом *in* и сроком — *been in*.",
   "items": [
    {
     "q": "Where's Sam? — He has ___ to the park with his dog.",
     "answers": [
      "gone"
     ],
     "why": "Сэма нет — он ушёл и ещё в парке: has *gone* to.",
     "wrong": [
      {
       "a": [
        "been"
       ],
       "why": "*been to* — уже вернулся. А Сэма нет: *gone*."
      },
      {
       "a": [
        "went",
        "go",
        "goes"
       ],
       "why": "После *has / have* нужна третья форма: go — went — *gone*."
      }
     ],
     "other": "Нужна третья форма: gone или been.",
     "retry": {
      "q": "Mum isn't here. She has ___ to the hairdresser's.",
      "answers": [
       "gone"
      ],
      "why": "Мамы нет — ушла и ещё не вернулась: has *gone* to.",
      "wrong": [
       {
        "a": [
         "been"
        ],
        "why": "*been to* — уже вернулась. А мамы нет: *gone*."
       },
       {
        "a": [
         "went",
         "go",
         "goes"
        ],
        "why": "После *has / have* нужна третья форма: go — went — *gone*."
       }
      ],
      "other": "Нужна третья форма: gone или been."
     }
    },
    {
     "q": "We have ___ to that café many times. The pizza there is great.",
     "answers": [
      "been"
     ],
     "why": "*many times* — сколько раз побывали, и мы здесь: have *been* to.",
     "wrong": [
      {
       "a": [
        "gone"
       ],
       "why": "*gone to* — ушли и ещё там. Но речь о многих посещениях: *been*."
      },
      {
       "a": [
        "was",
        "were",
        "be",
        "being"
       ],
       "why": "После *has / have* нужна третья форма: be — was — *been*."
      }
     ],
     "other": "Нужна третья форма: gone или been.",
     "retry": {
      "q": "My best friend has ___ to Japan twice.",
      "answers": [
       "been"
      ],
      "why": "*twice* — сколько раз побывал: has *been* to.",
      "wrong": [
       {
        "a": [
         "gone"
        ],
        "why": "*gone to* — уехал и ещё там. А *twice* — сколько раз ездил: *been*."
       },
       {
        "a": [
         "was",
         "were",
         "be",
         "being"
        ],
        "why": "После *has / have* нужна третья форма: be — was — *been*."
       }
      ],
      "other": "Нужна третья форма: gone или been."
     }
    },
    {
     "q": "Our English teacher has ___ in London since June. She'll come back in September.",
     "answers": [
      "been"
     ],
     "why": "*in* + *since June* — она там с июня: has *been* in.",
     "wrong": [
      {
       "a": [
        "gone"
       ],
       "why": "После *gone* не бывает *in*, и *since* с ним не говорят. Сколько времени там — *been in*."
      },
      {
       "a": [
        "was",
        "were",
        "be",
        "being"
       ],
       "why": "После *has / have* нужна третья форма: be — was — *been*."
      }
     ],
     "other": "Нужна третья форма: gone или been.",
     "retry": {
      "q": "My uncle and aunt have ___ in Sochi for three days.",
      "answers": [
       "been"
      ],
      "why": "*in* + *for three days* — уже три дня там: have *been* in.",
      "wrong": [
       {
        "a": [
         "gone"
        ],
        "why": "После *gone* не бывает *in*, и *for* с ним не говорят. Сколько времени там — *been in*."
       },
       {
        "a": [
         "was",
         "were",
         "be",
         "being"
        ],
        "why": "После *has / have* нужна третья форма: be — was — *been*."
       }
      ],
      "other": "Нужна третья форма: gone или been."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где Олли?",
   "hint": "Человека сейчас нет — *gone to*. Бывал ли, сколько раз — *been to*. Сколько уже там (for, since) — *been in*.",
   "items": [
    {
     "names": [
      "Emma",
      "Jack"
     ],
     "scene": "Эмма звонит Джеку и ищет их общего друга Олли.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Jack! Is Ollie with you? I can't find him."
      },
      {
       "who": 1,
       "t": "No, he isn't here. He's ___ the swimming pool.",
       "opts": [
        {
         "t": "gone to",
         "ok": true,
         "why": "Олли нет — ушёл и ещё в бассейне: *gone to*."
        },
        {
         "t": "been to",
         "why": "*been to* — сходил и вернулся. А Олли сейчас нет: *gone to*."
        },
        {
         "t": "gone in",
         "why": "После *gone* ставим *to*: куда уехал. А *in* бывает только после *been*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! I wanted to ask him about Paris. Has he ever ___ Paris?",
       "opts": [
        {
         "t": "been to",
         "ok": true,
         "why": "*ever* — «бывал ли когда-нибудь»: *been to*."
        },
        {
         "t": "gone to",
         "why": "Спрашиваем, бывал ли он там вообще. Это *been to*."
        },
        {
         "t": "went to",
         "why": "После *has* — третья форма: *been to*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, he's ___ Paris three times! His aunt lives there.",
       "opts": [
        {
         "t": "been to",
         "ok": true,
         "why": "*three times* — сколько раз побывал и вернулся: *been to*."
        },
        {
         "t": "gone to",
         "why": "*gone to* — уехал и ещё там. А Олли в бассейне здесь, и речь о трёх поездках: *been to*."
        },
        {
         "t": "been in",
         "why": "*been in* — находится там какой-то срок. А *three times* — сколько раз ездил: *been to*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Lucky Ollie! And where's your brother? I haven't seen him for ages."
      },
      {
       "who": 1,
       "t": "He's ___ Edinburgh for a year now. He's studying at the university there.",
       "opts": [
        {
         "t": "been in",
         "ok": true,
         "why": "*for a year* — сколько он уже там: *been in*."
        },
        {
         "t": "gone to",
         "why": "С *for a year* говорим, сколько он уже там: *been in*."
        },
        {
         "t": "been to",
         "why": "*been to* — побывал и вернулся. А брат всё ещё учится там: *been in*."
        }
       ]
      }
     ],
     "why": "Олли нет — *gone to*; бывал ли, три раза — *been to*; год уже там — *been in*.",
     "retry": {
      "names": [
       "Mia",
       "Leo"
      ],
      "scene": "Мия заходит к Лео и спрашивает, где его родные.",
      "lines": [
       {
        "who": 0,
        "t": "Hi, Leo! Is your sister at home? I've got her book."
       },
       {
        "who": 1,
        "t": "Sorry, she isn't. She's ___ the library. She'll be back at six.",
        "opts": [
         {
          "t": "gone to",
          "ok": true,
          "why": "Сестры нет, вернётся в шесть — ушла и ещё там: *gone to*."
         },
         {
          "t": "been to",
          "why": "*been to* — сходила и вернулась. А её нет дома: *gone to*."
         },
         {
          "t": "gone in",
          "why": "После *gone* ставим *to*: куда уехал. А *in* бывает только после *been*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. By the way, have you ever ___ Kazan? We're going there in May.",
        "opts": [
         {
          "t": "been to",
          "ok": true,
          "why": "*ever* — «бывал ли когда-нибудь»: *been to*."
         },
         {
          "t": "gone to",
          "why": "Спрашиваем об опыте — бывал ли вообще. Это *been to*."
         },
         {
          "t": "went to",
          "why": "После *have* — третья форма: *been to*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I've ___ Kazan twice. It's a beautiful city!",
        "opts": [
         {
          "t": "been to",
          "ok": true,
          "why": "*twice* — сколько раз побывал и вернулся: *been to*."
         },
         {
          "t": "gone to",
          "why": "Лео дома и рассказывает о двух поездках — он вернулся: *been to*."
         },
         {
          "t": "been in",
          "why": "*been in* — находится там какой-то срок. А *twice* — сколько раз ездил: *been to*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! And where's your grandad? He usually sits in the garden."
       },
       {
        "who": 1,
        "t": "He's ___ the countryside since April. He loves his little house there.",
        "opts": [
         {
          "t": "been in",
          "ok": true,
          "why": "*since April* — с апреля он там и сейчас: *been in*."
         },
         {
          "t": "gone to",
          "why": "Со *since April* говорим, сколько он уже там: *been in*."
         },
         {
          "t": "been to",
          "why": "*been to* — побывал и вернулся. А дедушка всё ещё за городом: *been in*."
         }
        ]
       }
      ],
      "why": "Сестры нет — *gone to*; бывал ли, два раза — *been to*; с апреля там — *been in*."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какую форму взять?",
   "say": "Прочитай ситуацию и реши, как сказать это по-английски.",
   "hint": "Где человек сейчас? Его нет — gone to. Он вернулся — been to. Он там с какого-то времени — been in.",
   "items": [
    {
     "cols": [
      "gone to — ещё не вернулся",
      "been to — побывал и вернулся",
      "been in — там уже какое-то время"
     ],
     "why": "Нет на месте — *gone to*; побывал и вернулся (ever, twice) — *been to*; там уже какой-то срок (for, since) — *been in*.",
     "cards": [
      {
       "t": "Тома нет дома — он уехал в лагерь.",
       "c": 0,
       "why": "Тома нет, он ещё в лагере — *has gone to*."
      },
      {
       "t": "Мама ушла в магазин, скоро придёт.",
       "c": 0,
       "why": "Мамы сейчас нет — *has gone to*."
      },
      {
       "t": "Я ездил в Лондон и теперь показываю фото.",
       "c": 1,
       "why": "Съездил и вернулся — *have been to*."
      },
      {
       "t": "Ты когда-нибудь был в зоопарке?",
       "c": 1,
       "why": "«Бывал ли когда-нибудь» — *Have you ever been to…?*"
      },
      {
       "t": "Сестра уже полгода в Англии по обмену.",
       "c": 2,
       "why": "Уже полгода там — *has been in* + for."
      },
      {
       "t": "Дедушка с понедельника в больнице.",
       "c": 2,
       "why": "С понедельника там — *has been in* + since."
      }
     ],
     "retry": {
      "cols": [
       "gone to — ещё не вернулся",
       "been to — побывал и вернулся",
       "been in — там уже какое-то время"
      ],
      "why": "Нет на месте — *gone to*; побывал и вернулся (ever, twice) — *been to*; там уже какой-то срок (for, since) — *been in*.",
      "cards": [
       {
        "t": "Папы нет — он уехал в командировку в Москву.",
        "c": 0,
        "why": "Папы нет, он ещё там — *has gone to*."
       },
       {
        "t": "Друзья ушли на каток, их пока нет.",
        "c": 0,
        "why": "Их сейчас нет — *have gone to*."
       },
       {
        "t": "Я три раза был в Санкт-Петербурге.",
        "c": 1,
        "why": "Сколько раз побывал — *have been to*."
       },
       {
        "t": "Аня никогда не была в театре.",
        "c": 1,
        "why": "Ни разу не бывала — *has never been to*."
       },
       {
        "t": "Тётя живёт в Испании уже пять лет.",
        "c": 2,
        "why": "Уже пять лет там — *has been in* + for."
       },
       {
        "t": "Брат в спортлагере с 1 июля.",
        "c": 2,
        "why": "С 1 июля там — *has been in* + since."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка: нажми на неё и впиши верное слово.",
   "hint": "Вернулся — been to; ещё не вернулся — gone to; там какой-то срок — been in. После has / have — третья форма.",
   "items": [
    {
     "s": "I have gone to Spain twice and I loved it.",
     "bad": 2,
     "fix": [
      "been"
     ],
     "why": "Говорящий вернулся и рассказывает о двух поездках — *been to*.",
     "wrong": [
      {
       "a": [
        "went"
       ],
       "why": "После *have* — третья форма, и нужна *been*: побывал."
      }
     ],
     "pick": {
      "1": "*have* на месте — нужно только *been* вместо gone.",
      "3": "*to* на месте: been to."
     },
     "retry": {
      "s": "My dad has gone to Turkey three times.",
      "bad": 3,
      "fix": [
       "been"
      ],
      "why": "*three times* — сколько раз побывал и вернулся: *been to*.",
      "wrong": [
       {
        "a": [
         "went"
        ],
        "why": "После *has* — третья форма, и нужна *been*: побывал."
       }
      ],
      "pick": {
       "2": "*has* на месте — нужно только *been* вместо gone.",
       "4": "*to* на месте: been to."
      }
     }
    },
    {
     "s": "Lily has been to hospital since Friday.",
     "bad": 3,
     "fix": [
      "in"
     ],
     "why": "*since Friday* — она там до сих пор: *been in*.",
     "wrong": [
      {
       "a": [
        "at"
       ],
       "why": "Говорим *been in hospital*: находится в больнице."
      }
     ],
     "pick": {
      "2": "*been* верно, но после него нужно *in*: been in.",
      "5": "*since Friday* — верно. Из-за него и нужно *been in*."
     },
     "retry": {
      "s": "My aunt has been to Australia for two years now.",
      "bad": 4,
      "fix": [
       "in"
      ],
      "why": "*for two years now* — она там до сих пор: *been in*.",
      "wrong": [
       {
        "a": [
         "at"
        ],
        "why": "О стране говорим *in*: been in Australia."
       }
      ],
      "pick": {
       "3": "*been* верно, но после него нужно *in*: been in.",
       "6": "*for two years* — верно. Из-за него и нужно *been in*."
      }
     }
    },
    {
     "s": "Max isn't here. He has went to the gym.",
     "bad": 5,
     "fix": [
      "gone"
     ],
     "why": "После *has* — третья форма: go — went — *gone*. Макса нет — значит, *gone to*.",
     "wrong": [
      {
       "a": [
        "been"
       ],
       "why": "*been to* — уже вернулся. А Макса нет: *gone*."
      },
      {
       "a": [
        "go",
        "goes"
       ],
       "why": "После *has* — третья форма: *gone*."
      }
     ],
     "pick": {
      "4": "*has* на месте. Ошибка в форме глагола после него."
     },
     "retry": {
      "s": "Dad isn't home yet. He has went to the bank.",
      "bad": 6,
      "fix": [
       "gone"
      ],
      "why": "После *has* — третья форма: go — went — *gone*. Папы нет — значит, *gone to*.",
      "wrong": [
       {
        "a": [
         "been"
        ],
        "why": "*been to* — уже вернулся. А папы нет: *gone*."
       },
       {
        "a": [
         "go",
         "goes"
        ],
        "why": "После *has* — третья форма: *gone*."
       }
      ],
      "pick": {
       "5": "*has* на месте. Ошибка в форме глагола после него."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Кто где?",
   "say": "Прочитай рассказ и реши, верно ли утверждение.",
   "hint": "gone to — человек ещё там; been to — уже вернулся; been in + for/since — живёт или находится там.",
   "items": [
    {
     "q": "*Ben:* «My sister Amy has gone to Rome on a school trip. My parents have been to Rome too — they loved it. And my uncle has been in Rome for five years — he works there.» Верно или неверно?",
     "rows": [
      {
       "s": "Amy is in Rome now.",
       "ok": true,
       "why": "*has gone to* — уехала и ещё не вернулась. Эми в Риме.",
       "brief": "gone to — она ещё там."
      },
      {
       "s": "Ben's parents are in Rome now.",
       "ok": false,
       "why": "*have been to* — побывали и вернулись. Родители дома.",
       "brief": "been to — уже вернулись."
      },
      {
       "s": "Ben's uncle lives in Rome.",
       "ok": true,
       "why": "*has been in Rome for five years* — пять лет там и работает там.",
       "brief": "been in + for — он там уже пять лет."
      },
      {
       "s": "Amy has already come back home.",
       "ok": false,
       "why": "*has gone to* — ещё не вернулась.",
       "brief": "gone to — она ещё в Риме."
      },
      {
       "s": "Ben's parents went to Rome and came back.",
       "ok": true,
       "why": "*have been to* — съездили и вернулись.",
       "brief": "been to — побывали и вернулись."
      }
     ],
     "why": "*gone to* — ещё там (Эми); *been to* — побывали и вернулись (родители); *been in* + for — там уже долго (дядя).",
     "retry": {
      "q": "*Kate:* «My brother Sam has gone to London for a football match. My grandparents have been to London twice. And my cousin has been in London since September — she's at college there.» Верно или неверно?",
      "rows": [
       {
        "s": "Sam is at home now.",
        "ok": false,
        "why": "*has gone to* — уехал и ещё не вернулся. Сэм в Лондоне.",
        "brief": "gone to — он ещё в Лондоне."
       },
       {
        "s": "Kate's grandparents are in London now.",
        "ok": false,
        "why": "*have been to* — побывали и вернулись.",
        "brief": "been to — они уже дома."
       },
       {
        "s": "Kate's grandparents have visited London two times.",
        "ok": true,
        "why": "*have been to London twice* — ездили два раза.",
        "brief": "twice — два раза."
       },
       {
        "s": "Kate's cousin is in London now.",
        "ok": true,
        "why": "*has been in London since September* — там с сентября и сейчас.",
        "brief": "been in + since — она там."
       },
       {
        "s": "Sam has never been to London.",
        "ok": false,
        "why": "Сэм как раз сейчас в Лондоне: *has gone to London*.",
        "brief": "Он сейчас там."
       }
      ],
      "why": "*gone to* — ещё там (Сэм); *been to* — побывали и вернулись (бабушка и дедушка); *been in* + since — там с сентября (кузина)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи одной фразой",
   "say": "Перескажи ситуацию одним предложением. Сокращения (she's, he's) тоже засчитаем.",
   "hint": "Ещё там — has gone to. Вернулся — has been to. Там с какого-то времени — has been in + for / since.",
   "items": [
    {
     "src": "Kate went to Spain. She is still there.",
     "task": "Начни так: Kate has …",
     "answers": [
      "Kate has gone to Spain.",
      "Kate's gone to Spain."
     ],
     "why": "Кейт уехала и ещё там — *has gone to*.",
     "wrong": [
      {
       "a": [
        "Kate has been to Spain.",
        "Kate's been to Spain."
       ],
       "why": "*has been to* — побывала и вернулась. А Кейт ещё в Испании: *has gone to*."
      },
      {
       "a": [
        "Kate has went to Spain."
       ],
       "why": "После *has* — третья форма: *gone*."
      }
     ],
     "other": "Используй has gone to, has been to или has been in.",
     "retry": {
      "src": "Tom went to the cinema. He isn't back yet.",
      "task": "Начни так: Tom has …",
      "answers": [
       "Tom has gone to the cinema.",
       "Tom's gone to the cinema."
      ],
      "why": "Том ушёл и ещё не вернулся — *has gone to*.",
      "wrong": [
       {
        "a": [
         "Tom has been to the cinema.",
         "Tom's been to the cinema."
        ],
        "why": "*has been to* — сходил и вернулся. А Том ещё в кино: *has gone to*."
       },
       {
        "a": [
         "Tom has went to the cinema."
        ],
        "why": "После *has* — третья форма: *gone*."
       }
      ],
      "other": "Используй has gone to, has been to или has been in."
     }
    },
    {
     "src": "Ann went to Italy last summer. Now she is at home again.",
     "task": "Начни так: Ann has …",
     "answers": [
      "Ann has been to Italy.",
      "Ann's been to Italy."
     ],
     "why": "Энн съездила и вернулась — *has been to*.",
     "wrong": [
      {
       "a": [
        "Ann has gone to Italy.",
        "Ann's gone to Italy."
       ],
       "why": "*has gone to* — уехала и ещё там. А Энн уже дома: *has been to*."
      },
      {
       "a": [
        "Ann has been to Italy last summer."
       ],
       "why": "С *last summer* Present Perfect не говорят. Просто: Ann has been to Italy."
      }
     ],
     "other": "Используй has gone to, has been to или has been in.",
     "retry": {
      "src": "Mark visited Berlin in 2025. He came back after a week.",
      "task": "Начни так: Mark has …",
      "answers": [
       "Mark has been to Berlin.",
       "Mark's been to Berlin."
      ],
      "why": "Марк побывал и вернулся — *has been to*.",
      "wrong": [
       {
        "a": [
         "Mark has gone to Berlin.",
         "Mark's gone to Berlin."
        ],
        "why": "*has gone to* — уехал и ещё там. А Марк вернулся: *has been to*."
       },
       {
        "a": [
         "Mark has been to Berlin in 2025."
        ],
        "why": "С *in 2025* Present Perfect не говорят. Просто: Mark has been to Berlin."
       }
      ],
      "other": "Используй has gone to, has been to или has been in."
     }
    },
    {
     "src": "My cousin moved to Paris in May. She still lives there.",
     "task": "Начни так: My cousin has … since May.",
     "answers": [
      "My cousin has been in Paris since May.",
      "My cousin's been in Paris since May."
     ],
     "why": "С мая она там и сейчас — *has been in* + since.",
     "wrong": [
      {
       "a": [
        "My cousin has gone to Paris since May.",
        "My cousin's gone to Paris since May."
       ],
       "why": "*gone to* со *since* не говорят. Сколько уже там — *has been in*."
      },
      {
       "a": [
        "My cousin has been to Paris since May.",
        "My cousin's been to Paris since May."
       ],
       "why": "*been to* — побывала и вернулась. А она всё ещё там: *been in*."
      }
     ],
     "other": "Используй has gone to, has been to или has been in.",
     "retry": {
      "src": "Grandpa went into hospital a week ago. He is still there.",
      "task": "Начни так: Grandpa has … for a week.",
      "answers": [
       "Grandpa has been in hospital for a week.",
       "Grandpa's been in hospital for a week."
      ],
      "why": "Неделю он там и сейчас — *has been in* + for.",
      "wrong": [
       {
        "a": [
         "Grandpa has gone to hospital for a week.",
         "Grandpa's gone to hospital for a week."
        ],
        "why": "Сколько уже там — *has been in*: has been in hospital for a week."
       },
       {
        "a": [
         "Grandpa has been to hospital for a week.",
         "Grandpa's been to hospital for a week."
        ],
        "why": "*been to* — побывал и вернулся. А дедушка ещё в больнице: *been in*."
       }
      ],
      "other": "Используй has gone to, has been to или has been in."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Кого нет дома?",
   "hint": "Человека нет дома, если он *has gone to* или *has been in* (там уже какое-то время). *been to* — уже вернулся.",
   "items": [
    {
     "task": "Кого из семьи сейчас нет дома? Нажми на имена тех, кто уехал и ещё там.",
     "text": "Dad has been to Japan twice. Mum has gone to Paris for work. My brother Nick has been in Oxford since September. Granny has been to Oxford too.",
     "ok": [
      6,
      15
     ],
     "notes": {
      "6": "*has gone to Paris* — уехала и ещё там.",
      "15": "*has been in Oxford since September* — живёт там с сентября.",
      "0": "*has been to Japan* — побывал и вернулся, папа дома.",
      "22": "*has been to Oxford* — съездила и вернулась.",
      "14": "Отмечай само имя: Nick."
     },
     "why": "Нет дома: Mum (*gone to*) и Nick (*been in* + since). Dad и Granny — *been to*: съездили и вернулись.",
     "retry": {
      "task": "Кого из друзей сейчас нет в городе? Нажми на имена тех, кто уехал и ещё там.",
      "text": "Sam has gone to the mountains with his friends. Kate has been to the mountains twice. Uncle Joe has been in Scotland for a month. Aunt Liz has been to Scotland too.",
      "ok": [
       0,
       17
      ],
      "notes": {
       "0": "*has gone to the mountains* — уехал и ещё там.",
       "17": "*has been in Scotland for a month* — уже месяц там.",
       "9": "*has been to the mountains* — побывала и вернулась.",
       "26": "*has been to Scotland* — съездила и вернулась.",
       "16": "Отмечай само имя: Joe.",
       "25": "Это не имя, и тётя Лиз уже вернулась: *been to*."
      },
      "why": "Нет в городе: Sam (*gone to*) и Joe (*been in* + for). Kate и Liz — *been to*: съездили и вернулись."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Бывал ли — been to; ещё там — gone to; там какой-то срок — been in + for / since.",
   "items": [
    {
     "ru": "Ты когда-нибудь был в Шотландии?",
     "words": [
      "have",
      "you",
      "ever",
      "been",
      "to",
      "Scotland"
     ],
     "extra": [
      "gone"
     ],
     "answer": "Have you ever been to Scotland?",
     "why": "Спрашиваем об опыте — «бывал ли когда-нибудь»: *Have you ever been to…?*",
     "extraWhy": {
      "gone": "*gone to* — уехал и ещё там. Об опыте поездок — *been to*."
     },
     "other": "Вопрос начинается с Have, потом you ever been to.",
     "retry": {
      "ru": "Лизы нет — она ушла в библиотеку.",
      "words": [
       "Liz",
       "has",
       "gone",
       "to",
       "the",
       "library"
      ],
      "extra": [
       "been"
      ],
      "answer": "Liz has gone to the library.",
      "why": "Лизы нет — ушла и ещё не вернулась: *has gone to*.",
      "extraWhy": {
       "been": "*been to* — уже вернулась. А Лизы нет: *gone to*."
      },
      "other": "Кто + has gone to + куда."
     }
    },
    {
     "ru": "Мой двоюродный брат уже два года в Лондоне.",
     "words": [
      "my",
      "cousin",
      "has",
      "been",
      "in",
      "London",
      "for",
      "two",
      "years"
     ],
     "extra": [
      "to"
     ],
     "answer": "My cousin has been in London for two years.",
     "why": "Уже два года там — *has been in* + for.",
     "extraWhy": {
      "to": "Сколько уже там — been *in*, а не to."
     },
     "other": "Кто + has been in + где + for + срок.",
     "retry": {
      "ru": "Мои родители в Москве с понедельника.",
      "words": [
       "my",
       "parents",
       "have",
       "been",
       "in",
       "Moscow",
       "since",
       "Monday"
      ],
      "extra": [
       "gone"
      ],
      "answer": "My parents have been in Moscow since Monday.",
      "why": "С понедельника там — *have been in* + since.",
      "extraWhy": {
       "gone": "*gone* с *in* и *since* не говорят. Сколько уже там — *been in*."
      },
      "other": "Кто + have been in + где + since + когда."
     }
    }
   ]
  }
 ]
};
