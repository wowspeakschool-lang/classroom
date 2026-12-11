/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-stative-verbs-exceptions",
 "grade": 9,
 "group": "10+",
 "module": "Module 1 · Celebrations",
 "topic": "Stative verbs",
 "title": "Исключения: look, feel, hurt, ache и enjoy в Continuous",
 "memo": {
  "rule": "Глаголы состояния обычно не ставят в Continuous (I like, I want). Но есть исключения: {b:look}, {b:feel}, {b:hurt}, {b:ache} можно и в Simple, и в Continuous — смысл *не меняется*. А {b:enjoy} в Continuous — это удовольствие *прямо сейчас*.",
  "table": {
   "head": [
    "",
    "Simple",
    "Continuous"
   ],
   "rows": [
    [
     "*look*\nвыглядеть",
     "You {b:look} great!\nТы отлично выглядишь!",
     "You{o:'re looking} great!\n{g:= то же самое}"
    ],
    [
     "*feel*\nчувствовать себя",
     "I {b:feel} tired.\nЯ устал.",
     "I{o:'m feeling} tired.\n{g:= то же самое}"
    ],
    [
     "*hurt*\nболеть",
     "My feet {b:hurt}.\nУ меня болят ноги.",
     "My feet {o:are hurting}.\n{g:= то же самое}"
    ],
    [
     "*ache*\nныть, болеть",
     "My back {b:aches}.\nУ меня болит спина.",
     "My back {o:is aching}.\n{g:= то же самое}"
    ]
   ]
  },
  "tables": [
   {
    "title": "enjoy: вообще или прямо сейчас?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{b:enjoy}\nлюблю вообще, обычно",
      "Gran {b:enjoys} family celebrations.\nБабушка любит семейные праздники."
     ],
     [
      "{o:am / is / are enjoying}\nнравится прямо сейчас",
      "We{o:'re enjoying} the carnival!\nНам очень нравится карнавал!"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I'm liking this party.",
    "good": "I like this party. / I'm enjoying this party.",
    "why": "*like* в Continuous не бывает. «Нравится прямо сейчас» — *enjoying*."
   },
   {
    "bad": "My head is ache.",
    "good": "My head aches. / My head is aching.",
    "why": "После is — глагол с *-ing*. Или просто *aches*."
   },
   {
    "bad": "We're enjoying fireworks every New Year.",
    "good": "We enjoy fireworks every New Year.",
    "why": "every New Year — «всегда, обычно»: *enjoy* без -ing."
   }
  ],
  "remember": "*look, feel, hurt, ache* — верны обе формы, выбирай любую. *enjoy* + {o:-ing} — только когда удовольствие {o:прямо сейчас}.",
  "note": "look здесь — «выглядеть», feel — «чувствовать себя» (усталость, радость, волнение). know, want, like, need — только Simple: She's knowing, I'm wanting — ошибка.",
  "examples": [
   {
    "en": "You look great! = You're looking great!",
    "ru": "Ты отлично выглядишь!"
   },
   {
    "en": "My feet hurt. = My feet are hurting.",
    "ru": "У меня болят ноги."
   },
   {
    "en": "Are you enjoying the carnival?",
    "ru": "Тебе нравится карнавал?"
   },
   {
    "en": "My grandparents enjoy family celebrations.",
    "ru": "Мои бабушка и дедушка любят семейные праздники."
   }
  ]
 },
 "exercises": [
  {
   "type": "dialogue",
   "title": "На школьном карнавале",
   "hint": "look, feel, hurt, ache — можно и Simple, и Continuous. enjoy + -ing — удовольствие прямо сейчас; like в Continuous не бывает.",
   "items": [
    {
     "names": [
      "Lucy",
      "Dan"
     ],
     "scene": "Люси и Дэн встретились на школьном карнавале.",
     "lines": [
      {
       "who": 1,
       "t": "Hi, Lucy! ___ the carnival?",
       "opts": [
        {
         "t": "Are you enjoying",
         "ok": true,
         "why": "Карнавал идёт прямо сейчас — удовольствие сейчас: *Are you enjoying…?*"
        },
        {
         "t": "Do you enjoy",
         "why": "*Do you enjoy…?* — «Ты вообще любишь карнавалы?». А Дэн спрашивает про этот карнавал, прямо сейчас: *Are you enjoying*."
        },
        {
         "t": "Are you liking",
         "why": "*like* в Continuous не бывает. «Нравится прямо сейчас» — *Are you enjoying*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, it's brilliant! But my feet ___. These new shoes are too small.",
       "opts": [
        {
         "t": "are hurting",
         "ok": true,
         "why": "hurt можно в Continuous: my feet *are hurting* (и просто my feet hurt тоже верно)."
        },
        {
         "t": "is hurting",
         "why": "feet — много (they): *are hurting*, не is."
        },
        {
         "t": "are hurt",
         "why": "*are hurt* — «травмированы, ранены». А у Люси ноги болят от тесных туфель: *are hurting* (или просто *hurt*)."
        }
       ]
      },
      {
       "who": 1,
       "t": "Poor you! Still, you ___ fantastic in that costume.",
       "opts": [
        {
         "t": "look",
         "ok": true,
         "why": "С you — *look* (можно и you're looking — смысл тот же)."
        },
        {
         "t": "looks",
         "why": "С you окончание -s не нужно: you *look*."
        },
        {
         "t": "are look",
         "why": "Либо *look*, либо *are looking*. are look — так нельзя."
        }
       ]
      },
      {
       "who": 0,
       "t": "Thanks! Is your little sister here?"
      },
      {
       "who": 1,
       "t": "Yes, look — she ___ the fireworks over there.",
       "opts": [
        {
         "t": "is enjoying",
         "ok": true,
         "why": "Она смотрит салют прямо сейчас — удовольствие сейчас: *is enjoying*."
        },
        {
         "t": "enjoys",
         "why": "*enjoys* — «вообще любит». А сестра смотрит салют прямо сейчас: *is enjoying*."
        },
        {
         "t": "is enjoy",
         "why": "После is — глагол с -ing: *is enjoying*."
        }
       ]
      }
     ],
     "why": "Are you enjoying, are hurting, look, is enjoying: look, feel, hurt, ache — любая форма; enjoy + -ing — удовольствие прямо сейчас.",
     "retry": {
      "names": [
       "Jenny",
       "Max"
      ],
      "scene": "Дженни и Макс на свадьбе старшей сестры Дженни.",
      "lines": [
       {
        "who": 1,
        "t": "What a wedding! ___ yourself, Jenny?",
        "opts": [
         {
          "t": "Are you enjoying",
          "ok": true,
          "why": "Свадьба идёт прямо сейчас: *Are you enjoying yourself?* — «Тебе здесь нравится?»"
         },
         {
          "t": "Do you enjoy",
          "why": "*Do you enjoy…?* — «вообще, обычно». А Макс спрашивает про эту свадьбу, прямо сейчас: *Are you enjoying*."
         },
         {
          "t": "Are you enjoy",
          "why": "После Are you — глагол с -ing: *enjoying*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh yes! But I've been dancing for hours and my legs ___.",
        "opts": [
         {
          "t": "are aching",
          "ok": true,
          "why": "ache можно в Continuous: my legs *are aching* (и просто my legs ache тоже верно)."
         },
         {
          "t": "is aching",
          "why": "legs — много (they): *are aching*, не is."
         },
         {
          "t": "aching",
          "why": "Без are нельзя: *are aching* — или просто *ache*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Your sister ___ really beautiful in her dress.",
        "opts": [
         {
          "t": "looks",
          "ok": true,
          "why": "sister — она (she): *looks* (можно и is looking — смысл тот же)."
         },
         {
          "t": "look",
          "why": "sister — она (she): нужно -s: *looks*."
         },
         {
          "t": "is look",
          "why": "Либо *looks*, либо *is looking*. is look — так нельзя."
         }
        ]
       },
       {
        "who": 0,
        "t": "She does! And where's your brother?"
       },
       {
        "who": 1,
        "t": "Over there. He ___ the wedding cake!",
        "opts": [
         {
          "t": "is enjoying",
          "ok": true,
          "why": "Он ест торт с удовольствием прямо сейчас: *is enjoying*."
         },
         {
          "t": "enjoys",
          "why": "*enjoys* — «вообще любит». А брат ест торт прямо сейчас: *is enjoying*."
         },
         {
          "t": "is liking",
          "why": "*like* в Continuous не бывает. Прямо сейчас — *is enjoying*."
         }
        ]
       }
      ],
      "why": "Are you enjoying, are aching, looks, is enjoying: look, feel, hurt, ache — любая форма; enjoy + -ing — удовольствие прямо сейчас."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Впиши глагол из скобок в нужной форме.",
   "hint": "look, feel, hurt, ache — засчитаем и Simple, и Continuous. enjoy: прямо сейчас — am / is / are enjoying; вообще, обычно — enjoy(s).",
   "items": [
    {
     "q": "Grandad can't dance at the wedding — his knee ___ (hurt).",
     "answers": [
      "hurts",
      "is hurting",
      "'s hurting"
     ],
     "why": "Можно и *hurts*, и *is hurting* — смысл тот же: «болит».",
     "wrong": [
      {
       "a": [
        "hurt"
       ],
       "why": "his knee — одно колено (it): *hurts* или *is hurting*."
      },
      {
       "a": [
        "are hurting"
       ],
       "why": "his knee — одно (it): *is hurting* (или просто *hurts*)."
      },
      {
       "a": [
        "hurting"
       ],
       "why": "Без is нельзя: *is hurting* — или просто *hurts*."
      }
     ],
     "other": "Нужно: hurts или is hurting.",
     "retry": {
      "q": "I can't watch the fireworks any more — my neck ___ (ache).",
      "answers": [
       "aches",
       "is aching",
       "'s aching"
      ],
      "why": "Можно и *aches*, и *is aching* — смысл тот же: «болит».",
      "wrong": [
       {
        "a": [
         "ache"
        ],
        "why": "my neck — шея одна (it): *aches* или *is aching*."
       },
       {
        "a": [
         "aching"
        ],
        "why": "Без is нельзя: *is aching* — или просто *aches*."
       },
       {
        "a": [
         "is acheing"
        ],
        "why": "Перед -ing немое e выпадает: *aching*."
       }
      ],
      "other": "Нужно: aches или is aching."
     }
    },
    {
     "q": "Wow, Mia! You ___ (look) like a real princess in that dress!",
     "answers": [
      "look",
      "are looking",
      "'re looking"
     ],
     "why": "Можно и *look*, и *are looking* — смысл тот же: «выглядишь».",
     "wrong": [
      {
       "a": [
        "looks"
       ],
       "why": "С you окончание -s не нужно: *look*."
      },
      {
       "a": [
        "is looking"
       ],
       "why": "С you — *are looking*, не is."
      },
      {
       "a": [
        "looking"
       ],
       "why": "Без are нельзя: *are looking* — или просто *look*."
      }
     ],
     "other": "Нужно: look или are looking.",
     "retry": {
      "q": "Your parents ___ (look) so happy at their anniversary party!",
      "answers": [
       "look",
       "are looking",
       "'re looking"
      ],
      "why": "Можно и *look*, и *are looking* — смысл тот же: «выглядят».",
      "wrong": [
       {
        "a": [
         "looks"
        ],
        "why": "parents — они (they): *look*, без -s."
       },
       {
        "a": [
         "is looking"
        ],
        "why": "parents — они (they): *are looking*."
       }
      ],
      "other": "Нужно: look или are looking."
     }
    },
    {
     "q": "Listen to the guests laughing! They ___ (enjoy) the dinner.",
     "answers": [
      "are enjoying",
      "'re enjoying"
     ],
     "why": "Гости смеются прямо сейчас — удовольствие сейчас: *are enjoying*.",
     "wrong": [
      {
       "a": [
        "enjoy"
       ],
       "why": "*enjoy* — «вообще любят». А здесь удовольствие прямо сейчас: *are enjoying*."
      },
      {
       "a": [
        "is enjoying"
       ],
       "why": "They — много: *are enjoying*."
      },
      {
       "a": [
        "are enjoy"
       ],
       "why": "После are — глагол с -ing: *enjoying*."
      }
     ],
     "other": "Нужно: are enjoying.",
     "retry": {
      "q": "My little brother ___ (enjoy) Bonfire Night every year — he loves the big fire.",
      "answers": [
       "enjoys"
      ],
      "why": "every year — «каждый год, вообще»: *enjoys*.",
      "wrong": [
       {
        "a": [
         "is enjoying"
        ],
        "why": "every year — это «вообще, всегда», не «прямо сейчас»: *enjoys*."
       },
       {
        "a": [
         "enjoy"
        ],
        "why": "brother — он (he): *enjoys* с -s."
       }
      ],
      "other": "Нужно: enjoys."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Вообще или прямо сейчас?",
   "say": "Разложи предложения по смыслу.",
   "hint": "enjoy(s) без -ing — «люблю вообще, обычно». am / is / are enjoying — «нравится прямо сейчас, вот это».",
   "items": [
    {
     "cols": [
      "*enjoy* — вообще, обычно",
      "*enjoying* — прямо сейчас"
     ],
     "cards": [
      {
       "t": "Gran enjoys family celebrations.",
       "c": 0,
       "why": "*enjoys* — бабушка вообще любит семейные праздники."
      },
      {
       "t": "We're enjoying the street parade.",
       "c": 1,
       "why": "*are enjoying* — парад идёт прямо сейчас, и он нам нравится."
      },
      {
       "t": "Do you enjoy dressing up for Halloween?",
       "c": 0,
       "why": "*Do you enjoy* — вопрос «вообще»: любишь ли ты наряжаться."
      },
      {
       "t": "Look, the kids are enjoying the puppet show!",
       "c": 1,
       "why": "*are enjoying* — дети смотрят кукольный спектакль прямо сейчас."
      },
      {
       "t": "Tom enjoys making birthday cards.",
       "c": 0,
       "why": "*enjoys* — Том вообще любит делать открытки."
      },
      {
       "t": "I'm really enjoying this wedding!",
       "c": 1,
       "why": "*am enjoying* — свадьба идёт сейчас, мне нравится."
      }
     ],
     "why": "enjoy / enjoys — вообще, обычно; am / is / are enjoying — удовольствие прямо сейчас.",
     "retry": {
      "cols": [
       "*enjoy* — вообще, обычно",
       "*enjoying* — прямо сейчас"
      ],
      "cards": [
       {
        "t": "My parents enjoy dancing.",
        "c": 0,
        "why": "*enjoy* — родители вообще любят танцевать."
       },
       {
        "t": "Sam is enjoying his birthday party.",
        "c": 1,
        "why": "*is enjoying* — праздник идёт прямо сейчас."
       },
       {
        "t": "Does your sister enjoy surprises?",
        "c": 0,
        "why": "*Does … enjoy* — вопрос «вообще»: любит ли она сюрпризы."
       },
       {
        "t": "Shh! I'm enjoying the music.",
        "c": 1,
        "why": "*am enjoying* — музыка играет прямо сейчас."
       },
       {
        "t": "Jenny enjoys decorating the Christmas tree.",
        "c": 0,
        "why": "*enjoys* — Дженни вообще любит наряжать ёлку."
       },
       {
        "t": "Are you enjoying the festival?",
        "c": 1,
        "why": "*Are you enjoying* — вопрос про этот фестиваль, прямо сейчас."
       }
      ],
      "why": "enjoy / enjoys — вообще, обычно; am / is / are enjoying — удовольствие прямо сейчас."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Можно так сказать?",
   "hint": "look, feel, hurt, ache — обе формы верны. enjoy + -ing — только «прямо сейчас». like, want, know — в Continuous не бывают.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "You're looking lovely tonight!",
       "ok": true,
       "why": "look можно в Continuous: *You're looking* lovely. Всё верно.",
       "brief": "look — можно в Continuous."
      },
      {
       "s": "My back is aching after the long parade.",
       "ok": true,
       "why": "ache можно в Continuous: *is aching*. Всё верно.",
       "brief": "ache — можно в Continuous."
      },
      {
       "s": "I'm liking this carnival a lot.",
       "ok": false,
       "why": "*like* в Continuous не бывает: I *like* this carnival — или I*'m enjoying* this carnival.",
       "brief": "like — только Simple."
      },
      {
       "s": "Ben feels nervous before his speech.",
       "ok": true,
       "why": "feel можно в Simple: *Ben feels* nervous. Всё верно.",
       "brief": "feel — можно в Simple."
      },
      {
       "s": "We're enjoying fireworks every New Year.",
       "ok": false,
       "why": "every New Year — «каждый год, обычно»: *We enjoy* fireworks every New Year.",
       "brief": "Обычно — enjoy."
      },
      {
       "s": "My eyes hurting from the smoke.",
       "ok": false,
       "why": "Не хватает are: My eyes *are hurting* — или My eyes *hurt*.",
       "brief": "Нужно are hurting."
      }
     ],
     "why": "look, feel, hurt, ache — Simple и Continuous значат одно и то же; enjoy + -ing — прямо сейчас; like — только Simple.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Gran looks very elegant today.",
        "ok": true,
        "why": "look можно в Simple: *Gran looks*. Всё верно.",
        "brief": "look — можно в Simple."
       },
       {
        "s": "Are you feeling better now?",
        "ok": true,
        "why": "feel можно в Continuous: *Are you feeling*? Всё верно.",
        "brief": "feel — можно в Continuous."
       },
       {
        "s": "I'm wanting another piece of cake.",
        "ok": false,
        "why": "*want* в Continuous не бывает: *I want* another piece of cake.",
        "brief": "want — только Simple."
       },
       {
        "s": "My throat is hurting after all that singing.",
        "ok": true,
        "why": "hurt можно в Continuous: *is hurting*. Всё верно.",
        "brief": "hurt — можно в Continuous."
       },
       {
        "s": "Kate is enjoying costume parties every month.",
        "ok": false,
        "why": "every month — «каждый месяц, обычно»: *Kate enjoys* costume parties.",
        "brief": "Обычно — enjoys."
       },
       {
        "s": "His head ache after the party.",
        "ok": false,
        "why": "head — она одна (it): *His head aches* — или *His head is aching*.",
        "brief": "Нужно aches."
       }
      ],
      "why": "look, feel, hurt, ache — Simple и Continuous значат одно и то же; enjoy + -ing — прямо сейчас; want — только Simple."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "В Continuous нужны am / is / are и глагол с -ing. У ache перед -ing e выпадает.",
   "items": [
    {
     "s": "Are your guests enjoy the barbecue?",
     "bad": 3,
     "fix": [
      "enjoying"
     ],
     "why": "После Are your guests — глагол с -ing: Are your guests *enjoying* the barbecue?",
     "wrong": [
      {
       "a": [
        "enjoys",
        "enjoyed"
       ],
       "why": "В вопросе с Are нужен глагол с -ing: *enjoying*."
      }
     ],
     "pick": {
      "0": "*Are* — верно: guests — они, и спрашивают про «прямо сейчас»."
     },
     "retry": {
      "s": "Is your cousin enjoy the wedding?",
      "bad": 3,
      "fix": [
       "enjoying"
      ],
      "why": "После Is your cousin — глагол с -ing: Is your cousin *enjoying* the wedding?",
      "wrong": [
       {
        "a": [
         "enjoys",
         "enjoyed"
        ],
        "why": "В вопросе с Is нужен глагол с -ing: *enjoying*."
       }
      ],
      "pick": {
       "0": "*Is* — верно: cousin — он или она, один человек."
      }
     }
    },
    {
     "s": "My fingers are ache from playing the drums in the parade.",
     "bad": 3,
     "fix": [
      "aching"
     ],
     "why": "После are — глагол с -ing: My fingers are *aching* (у ache e выпадает).",
     "wrong": [
      {
       "a": [
        "acheing"
       ],
       "why": "Перед -ing немое e выпадает: *aching*."
      },
      {
       "a": [
        "aches"
       ],
       "why": "После are — только форма с -ing: *aching*. (Без are было бы My fingers ache.)"
      }
     ],
     "pick": {
      "2": "*are* — верно: fingers — много (they)."
     },
     "retry": {
      "s": "Grandad is feel much better after the party.",
      "bad": 2,
      "fix": [
       "feeling"
      ],
      "why": "После is — глагол с -ing: Grandad is *feeling* much better (или просто Grandad feels).",
      "wrong": [
       {
        "a": [
         "feels"
        ],
        "why": "После is — только форма с -ing: *feeling*. (Без is было бы Grandad feels.)"
       },
       {
        "a": [
         "feelling",
         "fealing"
        ],
        "why": "Пишется *feeling*: feel + ing."
       }
      ],
      "pick": {
       "1": "*is* — верно: Grandad — он (he)."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Можно и так, и так",
   "hint": "Без изменения смысла в Continuous ставят только look, feel, hurt, ache. know, want, need — только Simple.",
   "items": [
    {
     "task": "Нажми на глаголы, которые можно поставить в Continuous — и смысл *не изменится*.",
     "text": "Emma looks wonderful in her carnival costume. She feels a bit cold and her feet ache, but she knows all the songs. She wants to stay till the end.",
     "ok": [
      1,
      8,
      15
     ],
     "notes": {
      "18": "*knows* — know только в Simple: She's knowing — ошибка.",
      "23": "*wants* — want только в Simple: She's wanting — ошибка."
     },
     "why": "looks = is looking, feels = is feeling, ache = are aching. А know и want в Continuous не ставят.",
     "retry": {
      "task": "Нажми на глаголы, которые можно поставить в Continuous — и смысл *не изменится*.",
      "text": "Grandpa looks tired after the wedding. His back hurts and he feels sleepy. He needs a rest, but he wants one more dance!",
      "ok": [
       1,
       8,
       11
      ],
      "notes": {
       "14": "*needs* — need только в Simple: He's needing — ошибка.",
       "19": "*wants* — want только в Simple: He's wanting — ошибка."
      },
      "why": "looks = is looking, hurts = is hurting, feels = is feeling. А need и want в Continuous не ставят."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери предложение",
   "hint": "enjoy + -ing — удовольствие прямо сейчас; enjoy(s) — «люблю вообще». like, want — в Continuous не бывают. look, feel — можно и так, и так.",
   "items": [
    {
     "q": "Какое предложение *с ошибкой*?",
     "opts": [
      {
       "t": "I'm liking the decorations.",
       "ok": true,
       "why": "Вот ошибка: like в Continuous не бывает. Правильно: *I like* the decorations."
      },
      {
       "t": "I'm enjoying the show.",
       "why": "Это верно: enjoy + -ing — удовольствие прямо сейчас."
      },
      {
       "t": "I'm feeling great.",
       "why": "Это верно: feel можно в Continuous."
      }
     ],
     "retry": {
      "q": "Какое предложение *с ошибкой*?",
      "opts": [
       {
        "t": "We're wanting more cake.",
        "ok": true,
        "why": "Вот ошибка: want в Continuous не бывает. Правильно: *We want* more cake."
       },
       {
        "t": "We're enjoying the cake.",
        "why": "Это верно: enjoy + -ing — удовольствие прямо сейчас."
       },
       {
        "t": "We're looking smart today.",
        "why": "Это верно: look можно в Continuous."
       }
      ]
     }
    },
    {
     "q": "Элла на концерте и пишет подруге сообщение. Что она пишет?",
     "opts": [
      {
       "t": "I'm really enjoying it!",
       "ok": true,
       "why": "Концерт идёт прямо сейчас: *I'm enjoying it!* — «Мне очень нравится!»"
      },
      {
       "t": "I really enjoy it!",
       "why": "*I enjoy it* — «я вообще это люблю». А концерт идёт прямо сейчас: *I'm enjoying it!*"
      },
      {
       "t": "I'm really enjoy it!",
       "why": "После I'm — глагол с -ing: *enjoying*."
      }
     ],
     "retry": {
      "q": "Макс рассказывает, чем любит заниматься по выходным. Что он говорит?",
      "opts": [
       {
        "t": "I enjoy cooking for my family.",
        "ok": true,
        "why": "Это «люблю вообще, обычно»: *I enjoy*."
       },
       {
        "t": "I'm enjoying cooking for my family at weekends.",
        "why": "at weekends — регулярно, «вообще»: *I enjoy*. Continuous — только про «прямо сейчас»."
       },
       {
        "t": "I enjoying cooking for my family.",
        "why": "Так нельзя: без am форма с -ing не работает. Про «вообще» — просто *I enjoy*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение — смысл не должен измениться.",
   "hint": "look, feel, hurt, ache: Simple ↔ am / is / are + -ing, смысл тот же.",
   "items": [
    {
     "src": "Your sister looks amazing in that costume.",
     "task": "Перепиши в Continuous.",
     "answers": [
      "Your sister is looking amazing in that costume.",
      "Your sister's looking amazing in that costume."
     ],
     "why": "look можно в Continuous: Your sister *is looking* amazing — смысл тот же.",
     "wrong": [
      {
       "a": [
        "Your sister is look amazing in that costume."
       ],
       "why": "После is — глагол с -ing: *looking*."
      },
      {
       "a": [
        "Your sister are looking amazing in that costume."
       ],
       "why": "sister — она (she): *is looking*."
      },
      {
       "a": [
        "Your sister looking amazing in that costume."
       ],
       "why": "Без is нельзя: *is looking*."
      }
     ],
     "other": "Нужно: Your sister is looking amazing in that costume.",
     "retry": {
      "src": "My shoulders ache after the parade.",
      "task": "Перепиши в Continuous.",
      "answers": [
       "My shoulders are aching after the parade."
      ],
      "why": "ache можно в Continuous: My shoulders *are aching* — смысл тот же.",
      "wrong": [
       {
        "a": [
         "My shoulders are ache after the parade."
        ],
        "why": "После are — глагол с -ing: *aching*."
       },
       {
        "a": [
         "My shoulders is aching after the parade."
        ],
        "why": "shoulders — много (they): *are aching*."
       },
       {
        "a": [
         "My shoulders are acheing after the parade."
        ],
        "why": "Перед -ing немое e выпадает: *aching*."
       }
      ],
      "other": "Нужно: My shoulders are aching after the parade."
     }
    },
    {
     "src": "I'm feeling much happier today.",
     "task": "Перепиши в Simple.",
     "answers": [
      "I feel much happier today.",
      "Today I feel much happier."
     ],
     "why": "feel можно и в Simple: *I feel* — смысл тот же.",
     "wrong": [
      {
       "a": [
        "I'm feel much happier today.",
        "I am feel much happier today."
       ],
       "why": "В Simple am не нужен: просто *I feel*."
      },
      {
       "a": [
        "I feels much happier today."
       ],
       "why": "С I — без -s: *I feel*."
      }
     ],
     "other": "Нужно: I feel much happier today.",
     "retry": {
      "src": "My throat is hurting.",
      "task": "Перепиши в Simple.",
      "answers": [
       "My throat hurts."
      ],
      "why": "hurt можно и в Simple: My throat *hurts* — смысл тот же.",
      "wrong": [
       {
        "a": [
         "My throat hurt."
        ],
        "why": "throat — оно одно (it): *hurts* с -s."
       },
       {
        "a": [
         "My throat is hurt."
        ],
        "why": "В Simple is не нужен: просто *My throat hurts*."
       }
      ],
      "other": "Нужно: My throat hurts."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "В Continuous можно: look, feel, hurt, ache и enjoy (прямо сейчас). know, like, want — нельзя.",
   "items": [
    {
     "q": "В четырёх предложениях Continuous стоит верно. Где ошибка?",
     "cards": [
      {
       "t": "He's knowing everyone here.",
       "ok": true,
       "why": "Лишнее: know в Continuous не бывает. Правильно: *He knows* everyone here."
      },
      {
       "t": "I'm feeling sleepy.",
       "why": "Подходит: feel можно в Continuous."
      },
      {
       "t": "She's enjoying the party.",
       "why": "Подходит: enjoy + -ing — удовольствие прямо сейчас."
      },
      {
       "t": "My tooth is aching.",
       "why": "Подходит: ache можно в Continuous."
      },
      {
       "t": "You're looking great.",
       "why": "Подходит: look можно в Continuous."
      }
     ],
     "why": "feel, enjoy, ache, look — в Continuous можно. know — только Simple.",
     "retry": {
      "q": "В трёх предложениях Continuous стоит верно. Где ошибка?",
      "cards": [
       {
        "t": "They're liking the band.",
        "ok": true,
        "why": "Лишнее: like в Continuous не бывает. Правильно: *They like* the band (или They're enjoying the band)."
       },
       {
        "t": "My leg is hurting.",
        "why": "Подходит: hurt можно в Continuous."
       },
       {
        "t": "We're enjoying the parade.",
        "why": "Подходит: enjoy + -ing — удовольствие прямо сейчас."
       },
       {
        "t": "Dad's feeling better.",
        "why": "Подходит: feel можно в Continuous."
       }
      ],
      "why": "hurt, enjoy, feel — в Continuous можно. like — только Simple."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "am / is / are + глагол с -ing. В вопросе am / is / are стоит в начале.",
   "items": [
    {
     "ru": "Тебе нравится фестиваль?",
     "words": [
      "Are",
      "you",
      "enjoying",
      "the",
      "festival?"
     ],
     "extra": [
      "liking"
     ],
     "answer": "Are you enjoying the festival?",
     "why": "Удовольствие прямо сейчас: *Are you enjoying* the festival?",
     "extraWhy": {
      "liking": "like в Continuous не бывает. «Нравится прямо сейчас» — *enjoying*."
     },
     "wrong": [
      {
       "a": "You are enjoying the festival?",
       "why": "В вопросе are стоит в начале: *Are you enjoying…?*"
      }
     ],
     "other": "Начни с Are you …",
     "retry": {
      "ru": "Им нравится свадьба?",
      "words": [
       "Are",
       "they",
       "enjoying",
       "the",
       "wedding?"
      ],
      "extra": [
       "enjoy"
      ],
      "answer": "Are they enjoying the wedding?",
      "why": "Удовольствие прямо сейчас: *Are they enjoying* the wedding?",
      "extraWhy": {
       "enjoy": "После Are they — глагол с -ing: *enjoying*."
      },
      "wrong": [
       {
        "a": "They are enjoying the wedding?",
        "why": "В вопросе are стоит в начале: *Are they enjoying…?*"
       }
      ],
      "other": "Начни с Are they …"
     }
    },
    {
     "ru": "Сегодня вечером ты выглядишь потрясающе.",
     "words": [
      "You're",
      "looking",
      "fantastic",
      "tonight."
     ],
     "extra": [
      "look"
     ],
     "answer": "You're looking fantastic tonight.",
     "alt": [
      "Tonight you're looking fantastic."
     ],
     "why": "look можно в Continuous: *You're looking* fantastic tonight.",
     "extraWhy": {
      "look": "После You're — глагол с -ing: *looking*. (Без 're было бы You look fantastic.)"
     },
     "other": "Начни с You're looking …",
     "retry": {
      "ru": "У меня ужасно болит голова.",
      "words": [
       "My",
       "head",
       "is",
       "aching",
       "terribly."
      ],
      "extra": [
       "ache"
      ],
      "answer": "My head is aching terribly.",
      "why": "ache можно в Continuous: My head *is aching* terribly.",
      "extraWhy": {
       "ache": "После is — глагол с -ing: *aching*."
      },
      "other": "Начни с My head is …"
     }
    }
   ]
  }
 ]
};
