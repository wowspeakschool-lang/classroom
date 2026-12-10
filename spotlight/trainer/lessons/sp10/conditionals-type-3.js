/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-conditionals-type-3",
 "grade": 10,
 "group": "10+",
 "module": "Module 6 · Food & Health",
 "topic": "Conditionals (Type 3)",
 "title": "Conditionals Type 3: If I had known…, I would have…",
 "video": "10+/10+/Health+Conditionals 2,3/Health+Conditionals 2, 3 27.11.mp4",
 "memo": {
  "rule": "*Если бы тогда…* — 3-й тип условных предложений. Это о прошлом, которое уже не изменить. На самом деле всё было *наоборот*.",
  "table": {
   "head": [
    "Часть",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "*if* — условие\n«если бы»",
     "{b:had} + V3\n{b:hadn't} + V3",
     "If I {b:had eaten} breakfast,\nЕсли бы я позавтракал,"
    ],
    [
     "результат\n«было бы»",
     "{p:would have} + V3",
     "I {p:would have felt} better.\nя бы чувствовал себя лучше."
    ],
    [
     "«мог бы»",
     "{p:could have} + V3",
     "you {p:could have won}.\nты мог бы выиграть."
    ],
    [
     "«возможно,\n…бы»",
     "{p:might have} + V3",
     "she {p:might not have caught} a cold.\nона, возможно, не простудилась бы."
    ]
   ]
  },
  "tables": [
   {
    "title": "Что было на самом деле — всё наоборот",
    "head": [
     "Факт",
     "Если бы…"
    ],
    "rows": [
     [
      "I {r:didn't take} my medicine.\nЯ не выпил лекарство.",
      "If I {g:had taken} it,\nЕсли бы я его выпил,"
     ],
     [
      "I {g:felt} ill.\nМне было плохо.",
      "I {r:wouldn't have felt} ill.\nмне не было бы плохо."
     ]
    ]
   },
   {
    "title": "Сожаление или упрёк?",
    "head": [
     "",
     "Чей поступок",
     "Пример"
    ],
    "rows": [
     [
      "Сожаление",
      "свой:\n*I, we*",
      "If *I* had gone to bed earlier, I wouldn't have overslept.\nЕсли бы я лёг раньше, я бы не проспал."
     ],
     [
      "Упрёк",
      "чужой:\n*you, he, Tom…*",
      "If *you* had washed your hands, you wouldn't have got ill.\nЕсли бы ты помыл руки, ты бы не заболел."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "If Ben ate breakfast, he wouldn't have felt dizzy.",
    "good": "If Ben had eaten breakfast, he wouldn't have felt dizzy.",
    "why": "*ate* — это 2-й тип, о настоящем. О прошлом — *had* + V3."
   },
   {
    "bad": "If Dad would have gone to the doctor, …",
    "good": "If Dad had gone to the doctor, …",
    "why": "В части с *if* would не бывает."
   },
   {
    "bad": "If I had taken it, I could win the race.",
    "good": "If I had taken it, I could have won the race.",
    "why": "О прошлом — *could have* + V3."
   }
  ],
  "remember": "В обеих частях — V3: {b:had} + V3, потом {p:would / could / might have} + V3. Если часть с *if* стоит первой — после неё запятая.",
  "note": "V3 неправильных глаголов из урока: eat — ate — *eaten*, go — went — *gone*, drink — drank — *drunk*, wear — wore — *worn*, forget — forgot — *forgotten*, buy — bought — *bought*, win — won — *won*, have — had — *had* (If I *had had* breakfast…).",
  "examples": [
   {
    "en": "If I had studied harder, I would have passed the exams.",
    "ru": "Если бы я больше занимался, я бы сдал экзамены. (сожаление)"
   },
   {
    "en": "If Tom hadn't eaten so much junk food, he wouldn't have put on weight.",
    "ru": "Если бы Том не ел столько вредной еды, он бы не поправился."
   },
   {
    "en": "If you had gone to the dentist earlier, you could have saved your tooth.",
    "ru": "Если бы ты сходил к стоматологу раньше, ты мог бы спасти зуб. (упрёк)"
   },
   {
    "en": "If she had worn a warm coat, she might not have caught a cold.",
    "ru": "Если бы она надела тёплое пальто, она, возможно, не простудилась бы."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "В части с if — *had* + V3. В части с результатом — *would / could / might + have* + V3.",
   "items": [
    {
     "q": "If Ben ___ breakfast, he wouldn't have felt dizzy at school.",
     "opts": [
      {
       "t": "had eaten",
       "ok": true,
       "why": "В части с if в 3-м типе — Past Perfect: *had* + V3 (had eaten)."
      },
      {
       "t": "ate",
       "why": "*ate* — Past Simple. Так строят 2-й тип (воображаемое настоящее). Здесь речь о прошлом — нужно *had eaten*."
      },
      {
       "t": "would have eaten",
       "why": "*would have* в часть с if не ставят. Там нужен Past Perfect: *had* + V3. Правильно: *had eaten*."
      }
     ],
     "retry": {
      "q": "If Lucy ___ more water, she wouldn't have got a headache.",
      "opts": [
       {
        "t": "had drunk",
        "ok": true,
        "why": "В части с if в 3-м типе — Past Perfect: *had* + V3 (had drunk)."
       },
       {
        "t": "drank",
        "why": "*drank* — Past Simple. Так строят 2-й тип (воображаемое настоящее). Здесь речь о прошлом — нужно *had drunk*."
       },
       {
        "t": "would have drunk",
        "why": "*would have* в часть с if не ставят. Там нужен Past Perfect: *had* + V3. Правильно: *had drunk*."
       }
      ]
     }
    },
    {
     "q": "If you had worn a hat, you ___ sunstroke.",
     "opts": [
      {
       "t": "wouldn't have got",
       "ok": true,
       "why": "Результат в прошлом: *wouldn't have* + V3 — «не получил бы» солнечный удар."
      },
      {
       "t": "won't get",
       "why": "*won't get* — 1-й тип, о реальном будущем. А это уже случилось в прошлом: *wouldn't have got*."
      },
      {
       "t": "hadn't got",
       "why": "*had* + V3 — для части с if. В результате нужно *would(n't) have* + V3: *wouldn't have got*."
      }
     ],
     "retry": {
      "q": "If Mark had warmed up before the match, he ___ his leg.",
      "opts": [
       {
        "t": "wouldn't have hurt",
        "ok": true,
        "why": "Результат в прошлом: *wouldn't have* + V3 — «не повредил бы» ногу."
       },
       {
        "t": "won't hurt",
        "why": "*won't hurt* — 1-й тип, о реальном будущем. А это уже случилось в прошлом: *wouldn't have hurt*."
       },
       {
        "t": "hadn't hurt",
        "why": "*had* + V3 — для части с if. В результате нужно *would(n't) have* + V3: *wouldn't have hurt*."
       }
      ]
     }
    },
    {
     "q": "Ann went to the doctor too late. If she had gone earlier, the doctor ___ her quickly.",
     "opts": [
      {
       "t": "could have helped",
       "ok": true,
       "why": "*could have* + V3 — «мог бы помочь»: возможность в прошлом, которую упустили."
      },
      {
       "t": "could help",
       "why": "*could help* — о настоящем или будущем. О прошлом нужно *could have helped*."
      },
      {
       "t": "could helped",
       "why": "После could о прошлом ставим *have* + V3, а не просто V3: *could have helped*."
      }
     ],
     "retry": {
      "q": "Sam didn't train much. If he had trained more, he ___ the race.",
      "opts": [
       {
        "t": "could have won",
        "ok": true,
        "why": "*could have* + V3 — «мог бы выиграть»: возможность в прошлом, которую упустили."
       },
       {
        "t": "could win",
        "why": "*could win* — о настоящем или будущем. О прошлом нужно *could have won*."
       },
       {
        "t": "could won",
        "why": "После could о прошлом ставим *have* + V3, а не просто V3: *could have won*."
       }
      ]
     }
    },
    {
     "q": "If Kate had put on a warm jacket, she ___ a cold.",
     "opts": [
      {
       "t": "might not have caught",
       "ok": true,
       "why": "*might not have* + V3 — «возможно, не простудилась бы» — мы не уверены в результате."
      },
      {
       "t": "might not catch",
       "why": "*might not catch* — о настоящем или будущем. О прошлом нужно *might not have caught*."
      },
      {
       "t": "might not caught",
       "why": "После might о прошлом ставим *have* + V3, а не просто V3: *might not have caught*."
      }
     ],
     "retry": {
      "q": "If Dan had washed the vegetables, he ___ ill.",
      "opts": [
       {
        "t": "might not have got",
        "ok": true,
        "why": "*might not have* + V3 — «возможно, не заболел бы» — мы не уверены в результате."
       },
       {
        "t": "might not get",
        "why": "*might not get* — о настоящем или будущем. О прошлом нужно *might not have got*."
       },
       {
        "t": "might not got",
        "why": "После might о прошлом ставим *have* + V3, а не просто V3: *might not have got*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и конец",
   "say": "Обе части — о прошлом, которое уже не изменить. Подбери логичный конец.",
   "hint": "Условие: *had* + V3. Результат: *would (not) have* + V3. Подумай, что из чего следует.",
   "items": [
    {
     "pairs": [
      {
       "l": "If Jim had brushed his teeth properly,",
       "r": "he wouldn't have needed a filling.",
       "why": "Чистил бы зубы как следует — не понадобилась бы пломба."
      },
      {
       "l": "If I had known about Ann's nut allergy,",
       "r": "I wouldn't have made a peanut cake.",
       "why": "Знал бы про аллергию на орехи — не испёк бы торт с арахисом."
      },
      {
       "l": "If we had cooked the chicken longer,",
       "r": "we wouldn't have got food poisoning.",
       "why": "Готовили бы курицу дольше — не отравились бы."
      },
      {
       "l": "If Sue had followed a balanced diet,",
       "r": "she would have had more energy.",
       "why": "Питалась бы сбалансированно — было бы больше сил."
      },
      {
       "l": "If you had gone to bed earlier,",
       "r": "you wouldn't have been so tired.",
       "why": "Лёг бы спать раньше — не устал бы так."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "If Max hadn't skipped lunch,",
        "r": "he wouldn't have been so hungry.",
        "why": "Не пропустил бы обед — не был бы таким голодным."
       },
       {
        "l": "If Lily had taken her medicine,",
        "r": "her temperature would have gone down.",
        "why": "Выпила бы лекарство — температура бы спала."
       },
       {
        "l": "If they had worn sun cream,",
        "r": "they wouldn't have got sunburnt.",
        "why": "Намазались бы кремом от солнца — не обгорели бы."
       },
       {
        "l": "If I hadn't eaten all those sweets,",
        "r": "I wouldn't have got toothache.",
        "why": "Не съел бы все эти конфеты — зуб бы не заболел."
       },
       {
        "l": "If Tom had warmed up,",
        "r": "he wouldn't have hurt his knee.",
        "why": "Сделал бы разминку — не повредил бы колено."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Что было на самом деле?",
   "say": "Прочитай, что говорит герой, и реши: это было или не было?",
   "hint": "3-й тип описывает то, чего *не было*. Утверждение в нём означает «не было», отрицание — «было».",
   "items": [
    {
     "q": "*Mia:* «If I had known the fish wasn't fresh, I wouldn't have ordered it. And if I hadn't eaten it, I wouldn't have spent the night in hospital.» Верно ли это?",
     "rows": [
      {
       "s": "Mia knew the fish wasn't fresh.",
       "ok": false,
       "why": "If I *had known* — «если бы я знала». Значит, на самом деле она *не знала*.",
       "brief": "«Если бы знала» — значит, не знала."
      },
      {
       "s": "Mia ordered the fish.",
       "ok": true,
       "why": "I *wouldn't have ordered* it — «я бы его не заказала». Значит, на деле она его *заказала*.",
       "brief": "«Не заказала бы» — значит, заказала."
      },
      {
       "s": "Mia ate the fish.",
       "ok": true,
       "why": "if I *hadn't eaten* it — «если бы я его не съела». Значит, она его *съела*.",
       "brief": "«Если бы не съела» — значит, съела."
      },
      {
       "s": "Mia spent the night in hospital.",
       "ok": true,
       "why": "I *wouldn't have spent* the night in hospital — «не провела бы ночь в больнице». Значит, *провела*.",
       "brief": "«Не провела бы» — значит, провела."
      },
      {
       "s": "Mia is talking about her plans for tomorrow.",
       "ok": false,
       "why": "3-й тип — о прошлом, которое уже не изменить, а не о планах. Mia жалеет о том, что уже случилось.",
       "brief": "Это сожаление о прошлом, а не планы."
      }
     ],
     "why": "В 3-м типе всё наоборот: *had known* → на деле не знала; *wouldn't have ordered* → на деле заказала.",
     "retry": {
      "q": "*Leo:* «If I had warmed up before the match, I wouldn't have hurt my knee. And if the coach hadn't been there, I couldn't have got to hospital so quickly.» Верно ли это?",
      "rows": [
       {
        "s": "Leo warmed up before the match.",
        "ok": false,
        "why": "If I *had warmed up* — «если бы я размялся». Значит, на самом деле он *не размялся*.",
        "brief": "«Если бы размялся» — значит, не размялся."
       },
       {
        "s": "Leo hurt his knee.",
        "ok": true,
        "why": "I *wouldn't have hurt* my knee — «не повредил бы колено». Значит, *повредил*.",
        "brief": "«Не повредил бы» — значит, повредил."
       },
       {
        "s": "The coach was there.",
        "ok": true,
        "why": "if the coach *hadn't been* there — «если бы тренера там не было». Значит, тренер *был*.",
        "brief": "«Если бы не было» — значит, был."
       },
       {
        "s": "Leo got to hospital quickly.",
        "ok": true,
        "why": "I *couldn't have got* to hospital so quickly — «не смог бы так быстро добраться». Значит, *добрался быстро*.",
        "brief": "«Не смог бы так быстро» — значит, добрался быстро."
       },
       {
        "s": "Leo is talking about next week's match.",
        "ok": false,
        "why": "3-й тип — о прошлом, которое уже не изменить. Leo говорит о матче, который уже прошёл.",
        "brief": "Речь о прошедшем матче."
       }
      ],
      "why": "В 3-м типе всё наоборот: *had warmed up* → на деле не размялся; *wouldn't have hurt* → на деле повредил."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в нужной форме. Сокращения (hadn't, wouldn't) тоже засчитаем.",
   "hint": "Часть с if — *had (not)* + V3. Результат — *would (not) have* + V3; can → *could have* + V3. Помни о неправильных глаголах.",
   "items": [
    {
     "q": "If Paul ___ (eat) fewer crisps, he wouldn't have put on weight.",
     "answers": [
      "had eaten"
     ],
     "why": "Часть с if в 3-м типе — Past Perfect: *had eaten*.",
     "wrong": [
      {
       "a": [
        "ate"
       ],
       "why": "*ate* — Past Simple, так строят 2-й тип (о настоящем). О прошлом в части с if — *had eaten*."
      },
      {
       "a": [
        "would have eaten",
        "would eat"
       ],
       "why": "*would* не ставят в часть с if. Нужно *had eaten*."
      },
      {
       "a": [
        "had ate",
        "had eat",
        "had eated"
       ],
       "why": "После *had* — третья форма глагола: *eaten*."
      }
     ],
     "other": "Нужен Past Perfect: had + V3.",
     "retry": {
      "q": "If Jenny ___ (drink) more water, she wouldn't have felt so tired.",
      "answers": [
       "had drunk"
      ],
      "why": "Часть с if в 3-м типе — Past Perfect: *had drunk*.",
      "wrong": [
       {
        "a": [
         "drank"
        ],
        "why": "*drank* — Past Simple, так строят 2-й тип (о настоящем). О прошлом в части с if — *had drunk*."
       },
       {
        "a": [
         "would have drunk",
         "would drink"
        ],
        "why": "*would* не ставят в часть с if. Нужно *had drunk*."
       },
       {
        "a": [
         "had drank",
         "had drink",
         "had drinked"
        ],
        "why": "После *had* — третья форма глагола: *drunk*."
       }
      ],
      "other": "Нужен Past Perfect: had + V3."
     }
    },
    {
     "q": "If you had read the label, you ___ (not/buy) that unhealthy snack.",
     "answers": [
      "wouldn't have bought",
      "would not have bought"
     ],
     "why": "Результат в прошлом: *wouldn't have* + V3. buy — bought — *bought*.",
     "wrong": [
      {
       "a": [
        "didn't buy",
        "hadn't bought",
        "had not bought"
       ],
       "why": "*didn't buy* — Past Simple, *hadn't bought* — форма для части с if. А это часть с результатом: *wouldn't have* + V3 — wouldn't have bought."
      },
      {
       "a": [
        "wouldn't buy",
        "would not buy"
       ],
       "why": "*wouldn't buy* — 2-й тип, о настоящем. О прошлом — *wouldn't have bought*."
      },
      {
       "a": [
        "wouldn't have buyed",
        "wouldn't have buy",
        "would not have buy",
        "would not have buyed"
       ],
       "why": "buy — неправильный глагол: buy — bought — *bought*."
      }
     ],
     "other": "Схема результата: wouldn't have + V3.",
     "retry": {
      "q": "If Nick had checked the date on the yoghurt, he ___ (not/get) ill.",
      "answers": [
       "wouldn't have got",
       "would not have got"
      ],
      "why": "Результат в прошлом: *wouldn't have* + V3. get — got — *got*.",
      "wrong": [
       {
        "a": [
         "didn't get",
         "hadn't got",
         "had not got"
        ],
        "why": "*didn't get* — Past Simple, *hadn't got* — форма для части с if. А это часть с результатом: *wouldn't have* + V3 — wouldn't have got."
       },
       {
        "a": [
         "wouldn't get",
         "would not get"
        ],
        "why": "*wouldn't get* — 2-й тип, о настоящем. О прошлом — *wouldn't have got*."
       },
       {
        "a": [
         "wouldn't have get",
         "would not have get",
         "wouldn't have getted"
        ],
        "why": "После have — третья форма: get — got — *got*."
       }
      ],
      "other": "Схема результата: wouldn't have + V3."
     }
    },
    {
     "q": "If Grandma ___ (not/forget) her glasses, she would have read the recipe correctly.",
     "answers": [
      "hadn't forgotten",
      "had not forgotten"
     ],
     "why": "Часть с if в 3-м типе — Past Perfect: *hadn't* + V3. forget — forgot — *forgotten*.",
     "wrong": [
      {
       "a": [
        "didn't forget",
        "did not forget"
       ],
       "why": "*didn't forget* — Past Simple (2-й тип). О прошлом в части с if — *hadn't forgotten*."
      },
      {
       "a": [
        "wouldn't have forgotten",
        "wouldn't forget",
        "would not have forgotten"
       ],
       "why": "*would* не ставят в часть с if. Нужно *hadn't forgotten*."
      },
      {
       "a": [
        "hadn't forgot",
        "had not forgot",
        "hadn't forget"
       ],
       "why": "Третья форма: forget — forgot — *forgotten*."
      }
     ],
     "other": "Нужен Past Perfect с отрицанием: hadn't + V3.",
     "retry": {
      "q": "If Emma ___ (not/skip) breakfast, she wouldn't have felt hungry all morning.",
      "answers": [
       "hadn't skipped",
       "had not skipped"
      ],
      "why": "Часть с if в 3-м типе — Past Perfect: *hadn't* + V3 (skipped).",
      "wrong": [
       {
        "a": [
         "didn't skip",
         "did not skip"
        ],
        "why": "*didn't skip* — Past Simple (2-й тип). О прошлом в части с if — *hadn't skipped*."
       },
       {
        "a": [
         "wouldn't have skipped",
         "wouldn't skip",
         "would not have skipped"
        ],
        "why": "*would* не ставят в часть с if. Нужно *hadn't skipped*."
       },
       {
        "a": [
         "hadn't skip",
         "had not skip",
         "hadn't skiped"
        ],
        "why": "После hadn't — третья форма: skip — *skipped* (согласная удваивается)."
       }
      ],
      "other": "Нужен Past Perfect с отрицанием: hadn't + V3."
     }
    },
    {
     "q": "We missed the yoga class. If we had left home earlier, we ___ (can/get) there on time.",
     "answers": [
      "could have got"
     ],
     "why": "*could have* + V3 — «могли бы успеть»: возможность в прошлом, которую упустили.",
     "wrong": [
      {
       "a": [
        "could get",
        "can get"
       ],
       "why": "*could get* — о настоящем или будущем. О прошлом — *could have got*."
      },
      {
       "a": [
        "could got",
        "can have got",
        "could have get"
       ],
       "why": "О прошлом после can → *could have* + V3: could have got."
      },
      {
       "a": [
        "would have got"
       ],
       "why": "Форма верная, но в скобках *can* — значит, «могли бы»: *could have got*."
      }
     ],
     "other": "can в 3-м типе превращается в could have + V3.",
     "retry": {
      "q": "Lucas lost the tennis match. If he had trained harder, he ___ (can/win).",
      "answers": [
       "could have won"
      ],
      "why": "*could have* + V3 — «мог бы выиграть»: возможность в прошлом, которую упустили.",
      "wrong": [
       {
        "a": [
         "could win",
         "can win"
        ],
        "why": "*could win* — о настоящем или будущем. О прошлом — *could have won*."
       },
       {
        "a": [
         "could won",
         "can have won",
         "could have win",
         "could have winned"
        ],
        "why": "О прошлом после can → *could have* + V3: win — won — *won*."
       },
       {
        "a": [
         "would have won"
        ],
        "why": "Форма верная, но в скобках *can* — значит, «мог бы»: *could have won*."
       }
      ],
      "other": "can в 3-м типе превращается в could have + V3."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди третью форму",
   "hint": "Ищи глаголы сразу после *had* и после *would / could / might have*. Глаголы без had/have — это Past Simple.",
   "items": [
    {
     "task": "Нажми на все глаголы в третьей форме (V3), которые входят в условные предложения 3-го типа.",
     "text": "Last Saturday Dan ate a huge burger and drank two fizzy drinks. Later he felt awful. If he had chosen a salad, he would have felt fine. If he had drunk water, his stomach wouldn't have hurt.",
     "ok": [
      19,
      25,
      30,
      36
     ],
     "notes": {
      "3": "ate — Past Simple: что Дэн *на самом деле* сделал. Третья форма — eaten.",
      "8": "drank — Past Simple (V2). Третья форма — drunk.",
      "14": "Здесь felt — Past Simple: как Дэн *на самом деле* себя чувствовал. Стоит без had/have.",
      "18": "had — вспомогательный глагол. Отмечать нужно V3 после него.",
      "24": "have — вспомогательный глагол. Отмечать нужно V3 после него.",
      "19": "chosen — V3 после had (choose — chose — chosen).",
      "25": "felt — V3 после would have (feel — felt — felt).",
      "30": "drunk — V3 после had (drink — drank — drunk).",
      "36": "hurt — V3 после wouldn't have (hurt — hurt — hurt)."
     },
     "why": "В 3-м типе V3 стоит после *had* (условие) и после *would / could / might have* (результат). То, что было на самом деле, — в Past Simple.",
     "retry": {
      "task": "Нажми на все глаголы в третьей форме (V3), которые входят в условные предложения 3-го типа.",
      "text": "Yesterday Ella skipped lunch and ran in the park. She got a terrible headache. If she had eaten something, she wouldn't have felt so weak. If she had taken a bottle of water, she might have avoided the headache.",
      "ok": [
       17,
       22,
       28,
       36
      ],
      "notes": {
       "2": "Здесь skipped — Past Simple: что Элла *на самом деле* сделала. Стоит без had/have.",
       "5": "ran — Past Simple (V2). Третья форма — run.",
       "10": "Здесь got — Past Simple: что было на самом деле. Стоит без had/have.",
       "16": "had — вспомогательный глагол. Отмечать нужно V3 после него.",
       "21": "have — вспомогательный глагол. Отмечать нужно V3 после него.",
       "17": "eaten — V3 после had (eat — ate — eaten).",
       "22": "felt — V3 после wouldn't have (feel — felt — felt).",
       "28": "taken — V3 после had (take — took — taken).",
       "36": "avoided — V3 после might have."
      },
      "why": "В 3-м типе V3 стоит после *had* (условие) и после *would / could / might have* (результат). То, что было на самом деле, — в Past Simple."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Сначала часть с *if*: had (not) + V3. Потом результат: would / could / might (not) have + V3.",
   "items": [
    {
     "ru": "Если бы ты сходил к стоматологу раньше, у тебя бы не болел зуб.",
     "words": [
      "if",
      "you",
      "had",
      "gone",
      "to",
      "the",
      "dentist",
      "earlier",
      "you",
      "wouldn't",
      "have",
      "had",
      "toothache"
     ],
     "extra": [
      "went"
     ],
     "answer": "If you had gone to the dentist earlier, you wouldn't have had toothache.",
     "why": "Условие: *had gone*; результат: *wouldn't have had*. Это упрёк: ты не сходил к врачу.",
     "extraWhy": {
      "went": "*went* — Past Simple. После had нужна третья форма: go — went — *gone*."
     },
     "other": "Начни с *If* + кто + had + V3, потом вторая часть: кто + would / could / might (not) have + V3.",
     "alt": [
      "You wouldn't have had toothache if you had gone to the dentist earlier."
     ],
     "retry": {
      "ru": "Если бы ты послушался врача, ты бы быстрее поправился.",
      "words": [
       "if",
       "you",
       "had",
       "listened",
       "to",
       "the",
       "doctor",
       "you",
       "would",
       "have",
       "got",
       "better",
       "faster"
      ],
      "extra": [
       "will"
      ],
      "answer": "If you had listened to the doctor, you would have got better faster.",
      "why": "Условие: *had listened*; результат: *would have got*. Это упрёк: ты не послушался врача.",
      "extraWhy": {
       "will": "*will* — для реального будущего (1-й тип). О прошлом — *would have* + V3."
      },
      "other": "Начни с *If* + кто + had + V3, потом вторая часть: кто + would / could / might (not) have + V3.",
      "alt": [
       "You would have got better faster if you had listened to the doctor."
      ]
     }
    },
    {
     "ru": "Если бы Сара не пила столько газировки, у неё бы не было проблем с зубами.",
     "words": [
      "if",
      "Sarah",
      "hadn't",
      "drunk",
      "so",
      "many",
      "fizzy",
      "drinks",
      "she",
      "wouldn't",
      "have",
      "had",
      "problems",
      "with",
      "her",
      "teeth"
     ],
     "extra": [
      "drank"
     ],
     "answer": "If Sarah hadn't drunk so many fizzy drinks, she wouldn't have had problems with her teeth.",
     "why": "Условие: *hadn't drunk*; результат: *wouldn't have had*.",
     "extraWhy": {
      "drank": "*drank* — Past Simple. После hadn't нужна третья форма: drink — drank — *drunk*."
     },
     "other": "Начни с *If* + кто + had + V3, потом вторая часть: кто + would / could / might (not) have + V3.",
     "retry": {
      "ru": "Если бы Том не ел столько бургеров, он бы не поправился.",
      "words": [
       "if",
       "Tom",
       "hadn't",
       "eaten",
       "so",
       "many",
       "burgers",
       "he",
       "wouldn't",
       "have",
       "put",
       "on",
       "weight"
      ],
      "extra": [
       "ate"
      ],
      "answer": "If Tom hadn't eaten so many burgers, he wouldn't have put on weight.",
      "why": "Условие: *hadn't eaten*; результат: *wouldn't have put on*.",
      "extraWhy": {
       "ate": "*ate* — Past Simple. После hadn't нужна третья форма: eat — ate — *eaten*."
      },
      "other": "Начни с *If* + кто + had + V3, потом вторая часть: кто + would / could / might (not) have + V3."
     }
    },
    {
     "ru": "Если бы Джек надел шапку, он, возможно, не простудился бы.",
     "words": [
      "if",
      "Jack",
      "had",
      "worn",
      "a",
      "hat",
      "he",
      "might",
      "not",
      "have",
      "caught",
      "a",
      "cold"
     ],
     "extra": [
      "wore"
     ],
     "answer": "If Jack had worn a hat, he might not have caught a cold.",
     "why": "Условие: *had worn*; результат: *might not have caught* — «возможно, не простудился бы».",
     "extraWhy": {
      "wore": "*wore* — Past Simple. После had нужна третья форма: wear — wore — *worn*."
     },
     "other": "Начни с *If* + кто + had + V3, потом вторая часть: кто + would / could / might (not) have + V3.",
     "retry": {
      "ru": "Если бы Эмма сделала зарядку, она, возможно, чувствовала бы себя лучше.",
      "words": [
       "if",
       "Emma",
       "had",
       "done",
       "her",
       "exercises",
       "she",
       "might",
       "have",
       "felt",
       "better"
      ],
      "extra": [
       "did"
      ],
      "answer": "If Emma had done her exercises, she might have felt better.",
      "why": "Условие: *had done*; результат: *might have felt* — «возможно, чувствовала бы себя лучше».",
      "extraWhy": {
       "did": "*did* — Past Simple. После had нужна третья форма: do — did — *done*."
      },
      "other": "Начни с *If* + кто + had + V3, потом вторая часть: кто + would / could / might (not) have + V3."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Сожаление и упрёк",
   "hint": "В части с if — *had* + V3. В результате — *would / could / might (not) have* + V3.",
   "items": [
    {
     "names": [
      "Kate",
      "Mum"
     ],
     "scene": "Кейт вернулась с соревнований по бегу. Она жалеет о своих ошибках, а мама её критикует.",
     "lines": [
      {
       "who": 0,
       "t": "Mum, I feel awful. I came last in the race today."
      },
      {
       "who": 1,
       "t": "Oh dear! Did you have breakfast this morning?"
      },
      {
       "who": 0,
       "t": "No, I didn't. If I ___ breakfast, I would have had more energy.",
       "opts": [
        {
         "t": "had had",
         "ok": true,
         "why": "Past Perfect от have — *had had*. Кейт сожалеет о своём поступке."
        },
        {
         "t": "had",
         "why": "*had* здесь — Past Simple, так строят 2-й тип (о настоящем). О прошлом — Past Perfect: *had had*."
        },
        {
         "t": "would have had",
         "why": "*would have* в часть с if не ставят. Нужно *had had*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And you went to bed after midnight! If you had gone to bed earlier, you ___ so tired.",
       "opts": [
        {
         "t": "wouldn't have been",
         "ok": true,
         "why": "Мама критикует Кейт. Результат в прошлом: *wouldn't have been*."
        },
        {
         "t": "won't be",
         "why": "*won't be* — о будущем (1-й тип). А усталость уже была: *wouldn't have been*."
        },
        {
         "t": "weren't",
         "why": "*weren't* — Past Simple. В результате нужно *wouldn't have* + V3: wouldn't have been."
        }
       ]
      },
      {
       "who": 0,
       "t": "I know. And I forgot my water bottle. If I had taken it, I ___ the race!",
       "opts": [
        {
         "t": "could have won",
         "ok": true,
         "why": "*could have won* — «могла бы выиграть»: возможность в прошлом, которую упустили."
        },
        {
         "t": "could win",
         "why": "*could win* — о настоящем или будущем. Забег уже прошёл: *could have won*."
        },
        {
         "t": "could have win",
         "why": "После have — третья форма: win — won — *won*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Well, next time listen to me! If you ___ to me, none of this would have happened.",
       "opts": [
        {
         "t": "had listened",
         "ok": true,
         "why": "Упрёк: «если бы ты меня послушала» — в части с if *had listened*."
        },
        {
         "t": "listened",
         "why": "*listened* — Past Simple (2-й тип, о настоящем). О прошлом — *had listened*."
        },
        {
         "t": "would have listened",
         "why": "*would have* в часть с if не ставят. Нужно *had listened*."
        }
       ]
      }
     ],
     "why": "Кейт сожалеет о своих поступках (If I had…), мама её критикует (If you had…). Форма одна: had + V3 → would / could have + V3.",
     "retry": {
      "names": [
       "Olivia",
       "Ryan"
      ],
      "scene": "Райан отравился на пикнике. Оливия пришла его навестить.",
      "lines": [
       {
        "who": 0,
        "t": "How are you feeling, Ryan?"
       },
       {
        "who": 1,
        "t": "Terrible. The chicken at the barbecue wasn't cooked properly. If I ___ at it more carefully, I wouldn't have eaten it.",
        "opts": [
         {
          "t": "had looked",
          "ok": true,
          "why": "Райан сожалеет о своём поступке. В части с if — *had looked*."
         },
         {
          "t": "looked",
          "why": "*looked* — Past Simple (2-й тип, о настоящем). О прошлом — *had looked*."
         },
         {
          "t": "would have looked",
          "why": "*would have* в часть с if не ставят. Нужно *had looked*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Why didn't you ask Tom? If you had asked him, he ___ you something else.",
        "opts": [
         {
          "t": "would have cooked",
          "ok": true,
          "why": "Результат в прошлом: *would have cooked* — «приготовил бы»."
         },
         {
          "t": "will cook",
          "why": "*will cook* — о будущем (1-й тип). Пикник уже прошёл: *would have cooked*."
         },
         {
          "t": "cooked",
          "why": "*cooked* — Past Simple. В результате нужно *would have* + V3."
         }
        ]
       },
       {
        "who": 1,
        "t": "You're right. And I didn't take any medicine with me. If I had taken some, I ___ the night in hospital.",
        "opts": [
         {
          "t": "might not have spent",
          "ok": true,
          "why": "*might not have spent* — «возможно, не провёл бы»: Райан не уверен в результате."
         },
         {
          "t": "might not spend",
          "why": "*might not spend* — о настоящем или будущем. Ночь уже прошла: *might not have spent*."
         },
         {
          "t": "might not have spend",
          "why": "После have — третья форма: spend — spent — *spent*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Well, if you ___ to my advice, you would have stayed at home!",
        "opts": [
         {
          "t": "had listened",
          "ok": true,
          "why": "Упрёк: «если бы ты меня послушал» — в части с if *had listened*."
         },
         {
          "t": "listened",
          "why": "*listened* — Past Simple (2-й тип, о настоящем). О прошлом — *had listened*."
         },
         {
          "t": "would have listened",
          "why": "*would have* в часть с if не ставят. Нужно *had listened*."
         }
        ]
       }
      ],
      "why": "Райан сожалеет о своих поступках (If I had…), Оливия его критикует (If you had…). Форма одна: had + V3 → would / might have + V3."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Сожаление или критика?",
   "say": "Разложи предложения: говорящий жалеет о своём поступке или упрекает другого?",
   "hint": "Посмотри, *чей* поступок в части с if: свой (I, we) или чужой (you, he, Tom…).",
   "items": [
    {
     "cols": [
      "Сожаление (о своём поступке)",
      "Критика (упрёк другому)"
     ],
     "why": "Форма одна и та же, а смысл зависит от того, чей это был поступок: свой — сожаление, чужой — критика, упрёк.",
     "cards": [
      {
       "t": "If I had gone to bed earlier, I wouldn't have overslept.",
       "c": 0,
       "why": "Говорящий жалеет о *своём* поступке (I) — сожаление."
      },
      {
       "t": "If you had listened to the doctor, you would have got better sooner.",
       "c": 1,
       "why": "Упрёк собеседнику (*you*): не послушался врача — критика."
      },
      {
       "t": "If I hadn't eaten that second burger, I wouldn't have felt sick.",
       "c": 0,
       "why": "Говорящий жалеет, что *сам* съел второй бургер, — сожаление."
      },
      {
       "t": "If you had washed your hands, you wouldn't have got ill.",
       "c": 1,
       "why": "Упрёк собеседнику (*you*): не помыл руки — критика."
      },
      {
       "t": "If we had bought fresh vegetables, we could have made a healthy salad.",
       "c": 0,
       "why": "Говорящие жалеют о *своём* поступке (we) — сожаление."
      },
      {
       "t": "If your brother hadn't left the milk out of the fridge, it wouldn't have gone off.",
       "c": 1,
       "why": "Упрёк другому человеку (*your brother*) — критика."
      }
     ],
     "retry": {
      "cols": [
       "Сожаление (о своём поступке)",
       "Критика (упрёк другому)"
      ],
      "why": "Форма одна и та же, а смысл зависит от того, чей это был поступок: свой — сожаление, чужой — критика, упрёк.",
      "cards": [
       {
        "t": "If I had dressed warmly, I wouldn't have caught a cold.",
        "c": 0,
        "why": "Говорящий жалеет о *своём* поступке (I) — сожаление."
       },
       {
        "t": "If you had brushed your teeth, you wouldn't have needed a filling.",
        "c": 1,
        "why": "Упрёк собеседнику (*you*): не почистил зубы — критика."
       },
       {
        "t": "If I hadn't drunk so much cola, I would have slept better.",
        "c": 0,
        "why": "Говорящий жалеет, что *сам* выпил много колы, — сожаление."
       },
       {
        "t": "If you had read the recipe, the cake wouldn't have burnt.",
        "c": 1,
        "why": "Упрёк собеседнику (*you*): не прочитал рецепт — критика."
       },
       {
        "t": "If we had walked to school, we would have got more exercise.",
        "c": 0,
        "why": "Говорящие жалеют о *своём* выборе (we) — сожаление."
       },
       {
        "t": "If Tom hadn't put so much salt in the soup, we could have eaten it.",
        "c": 1,
        "why": "Упрёк другому человеку (*Tom*) — критика."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Если бы всё было иначе…",
   "say": "Перепиши факт как условное предложение 3-го типа. Сокращения (hadn't, wouldn't, I'd) тоже засчитаем.",
   "hint": "Было «да» — в условии станет «не», было «не» — станет «да». Условие: had (not) + V3; результат: would (not) have + V3.",
   "items": [
    {
     "src": "Max ate too many sweets, so he got toothache.",
     "task": "Начни так: If …",
     "answers": [
      "If Max hadn't eaten so many sweets, he wouldn't have got toothache.",
      "If Max had not eaten so many sweets, he would not have got toothache.",
      "If Max had not eaten so many sweets, he wouldn't have got toothache.",
      "If Max hadn't eaten so many sweets, he would not have got toothache.",
      "If Max hadn't eaten too many sweets, he wouldn't have got toothache.",
      "If Max had not eaten too many sweets, he would not have got toothache.",
      "If Max had not eaten too many sweets, he wouldn't have got toothache.",
      "If Max hadn't eaten too many sweets, he would not have got toothache."
     ],
     "why": "Факт «переворачиваем»: ел конфеты → *hadn't eaten*; зуб заболел → *wouldn't have got*.",
     "wrong": [
      {
       "a": [
        "If Max didn't eat so many sweets, he wouldn't get toothache.",
        "If Max didn't eat so many sweets, he would not get toothache.",
        "If Max didn't eat too many sweets, he wouldn't get toothache.",
        "If Max didn't eat too many sweets, he would not get toothache."
       ],
       "why": "Это 2-й тип — о настоящем. Здесь речь о прошлом: *hadn't eaten*, *wouldn't have got*."
      },
      {
       "a": [
        "If Max hadn't eaten so many sweets, he wouldn't get toothache.",
        "If Max had not eaten so many sweets, he would not get toothache.",
        "If Max had not eaten so many sweets, he wouldn't get toothache.",
        "If Max hadn't eaten so many sweets, he would not get toothache.",
        "If Max hadn't eaten too many sweets, he wouldn't get toothache.",
        "If Max had not eaten too many sweets, he would not get toothache.",
        "If Max had not eaten too many sweets, he wouldn't get toothache.",
        "If Max hadn't eaten too many sweets, he would not get toothache."
       ],
       "why": "Результат тоже в прошлом: *wouldn't have got*."
      },
      {
       "a": [
        "If Max had eaten so many sweets, he would have got toothache.",
        "If Max had eaten so many sweets, he'd have got toothache.",
        "If Max had eaten too many sweets, he would have got toothache.",
        "If Max had eaten too many sweets, he'd have got toothache."
       ],
       "why": "Факт нужно «перевернуть»: Макс ел конфеты → *hadn't eaten*; зуб заболел → *wouldn't have got*."
      }
     ],
     "other": "Схема: If Max *hadn't* + V3 …, he *wouldn't have* + V3 …",
     "retry": {
      "src": "Sophie didn't wear sun cream, so she got sunburnt.",
      "task": "Начни так: If …",
      "answers": [
       "If Sophie had worn sun cream, she wouldn't have got sunburnt.",
       "If Sophie had worn sun cream, she would not have got sunburnt."
      ],
      "why": "Факт «переворачиваем»: не намазалась → *had worn*; обгорела → *wouldn't have got*.",
      "wrong": [
       {
        "a": [
         "If Sophie wore sun cream, she wouldn't get sunburnt.",
         "If Sophie wore sun cream, she would not get sunburnt."
        ],
        "why": "Это 2-й тип — о настоящем. Здесь речь о прошлом: *had worn*, *wouldn't have got*."
       },
       {
        "a": [
         "If Sophie had worn sun cream, she wouldn't get sunburnt.",
         "If Sophie had worn sun cream, she would not get sunburnt."
        ],
        "why": "Результат тоже в прошлом: *wouldn't have got*."
       },
       {
        "a": [
         "If Sophie hadn't worn sun cream, she would have got sunburnt.",
         "If Sophie had not worn sun cream, she would have got sunburnt.",
         "If Sophie had not worn sun cream, she'd have got sunburnt.",
         "If Sophie hadn't worn sun cream, she'd have got sunburnt.",
         "If Sophie had wore sun cream, she wouldn't have got sunburnt.",
         "If Sophie had wore sun cream, she would not have got sunburnt."
        ],
        "why": "Факт нужно «перевернуть» (не намазалась → *had worn*), а после had — третья форма: wear — wore — *worn*."
       }
      ],
      "other": "Схема: If Sophie *had* + V3 …, she *wouldn't have* + V3 …"
     }
    },
    {
     "src": "Dad didn't go to the doctor, so his cough got worse.",
     "task": "Начни так: If …",
     "answers": [
      "If Dad had gone to the doctor, his cough wouldn't have got worse.",
      "If Dad had gone to the doctor, his cough would not have got worse."
     ],
     "why": "Не пошёл к врачу → *had gone*; кашель усилился → *wouldn't have got worse*.",
     "wrong": [
      {
       "a": [
        "If Dad went to the doctor, his cough wouldn't get worse.",
        "If Dad went to the doctor, his cough would not get worse."
       ],
       "why": "Это 2-й тип — о настоящем. Здесь речь о прошлом: *had gone*, *wouldn't have got*."
      },
      {
       "a": [
        "If Dad had went to the doctor, his cough wouldn't have got worse.",
        "If Dad had went to the doctor, his cough would not have got worse."
       ],
       "why": "После had — третья форма: go — went — *gone*."
      },
      {
       "a": [
        "If Dad would have gone to the doctor, his cough wouldn't have got worse.",
        "If Dad would have gone to the doctor, his cough would not have got worse."
       ],
       "why": "*would have* в часть с if не ставят: If Dad *had gone*…"
      }
     ],
     "other": "Схема: If Dad *had* + V3 …, his cough *wouldn't have* + V3 …",
     "retry": {
      "src": "We didn't check the date on the milk, so we got ill.",
      "task": "Начни так: If …",
      "answers": [
       "If we had checked the date on the milk, we wouldn't have got ill.",
       "If we had checked the date on the milk, we would not have got ill.",
       "If we'd checked the date on the milk, we would not have got ill.",
       "If we'd checked the date on the milk, we wouldn't have got ill."
      ],
      "why": "Не проверили → *had checked*; заболели → *wouldn't have got ill*.",
      "wrong": [
       {
        "a": [
         "If we checked the date on the milk, we wouldn't get ill.",
         "If we checked the date on the milk, we would not get ill."
        ],
        "why": "Это 2-й тип — о настоящем. Здесь речь о прошлом: *had checked*, *wouldn't have got*."
       },
       {
        "a": [
         "If we had checked the date on the milk, we wouldn't get ill.",
         "If we had checked the date on the milk, we would not get ill.",
         "If we'd checked the date on the milk, we would not get ill.",
         "If we'd checked the date on the milk, we wouldn't get ill."
        ],
        "why": "Результат тоже в прошлом: *wouldn't have got*."
       },
       {
        "a": [
         "If we would have checked the date on the milk, we wouldn't have got ill.",
         "If we would have checked the date on the milk, we would not have got ill.",
         "If we'd have checked the date on the milk, we would not have got ill.",
         "If we'd have checked the date on the milk, we wouldn't have got ill."
        ],
        "why": "*would have* в часть с if не ставят: If we *had checked*…"
       }
      ],
      "other": "Схема: If we *had* + V3 …, we *wouldn't have* + V3 …"
     }
    },
    {
     "src": "I didn't know Kate was a vegetarian, so I cooked meat for her.",
     "task": "Начни так: If …",
     "answers": [
      "If I had known Kate was a vegetarian, I wouldn't have cooked meat for her.",
      "If I had known Kate was a vegetarian, I would not have cooked meat for her.",
      "If I'd known Kate was a vegetarian, I would not have cooked meat for her.",
      "If I'd known Kate was a vegetarian, I wouldn't have cooked meat for her.",
      "If I had known that Kate was a vegetarian, I wouldn't have cooked meat for her.",
      "If I had known that Kate was a vegetarian, I would not have cooked meat for her.",
      "If I'd known that Kate was a vegetarian, I would not have cooked meat for her.",
      "If I'd known that Kate was a vegetarian, I wouldn't have cooked meat for her."
     ],
     "why": "Не знал → *had known*; приготовил мясо → *wouldn't have cooked*. Это сожаление о своём поступке.",
     "wrong": [
      {
       "a": [
        "If I knew Kate was a vegetarian, I wouldn't cook meat for her.",
        "If I knew Kate was a vegetarian, I would not cook meat for her."
       ],
       "why": "Это 2-й тип — о настоящем. Здесь речь о прошлом: *had known*, *wouldn't have cooked*."
      },
      {
       "a": [
        "If I had knew Kate was a vegetarian, I wouldn't have cooked meat for her.",
        "If I had knew Kate was a vegetarian, I would not have cooked meat for her.",
        "If I'd knew Kate was a vegetarian, I would not have cooked meat for her.",
        "If I'd knew Kate was a vegetarian, I wouldn't have cooked meat for her.",
        "If I had knowed Kate was a vegetarian, I wouldn't have cooked meat for her.",
        "If I had knowed Kate was a vegetarian, I would not have cooked meat for her.",
        "If I'd knowed Kate was a vegetarian, I would not have cooked meat for her.",
        "If I'd knowed Kate was a vegetarian, I wouldn't have cooked meat for her."
       ],
       "why": "После had — третья форма: know — knew — *known*."
      },
      {
       "a": [
        "If I had known Kate was a vegetarian, I would have cooked meat for her.",
        "If I had known Kate was a vegetarian, I'd have cooked meat for her.",
        "If I'd known Kate was a vegetarian, I would have cooked meat for her.",
        "If I'd known Kate was a vegetarian, I'd have cooked meat for her."
       ],
       "why": "Результат нужно «перевернуть»: приготовил мясо → *wouldn't have cooked*."
      }
     ],
     "other": "Схема: If I *had* + V3 …, I *wouldn't have* + V3 …",
     "retry": {
      "src": "Jack didn't warm up, so he hurt his back.",
      "task": "Начни так: If …",
      "answers": [
       "If Jack had warmed up, he wouldn't have hurt his back.",
       "If Jack had warmed up, he would not have hurt his back."
      ],
      "why": "Не размялся → *had warmed up*; повредил спину → *wouldn't have hurt*.",
      "wrong": [
       {
        "a": [
         "If Jack warmed up, he wouldn't hurt his back.",
         "If Jack warmed up, he would not hurt his back."
        ],
        "why": "Это 2-й тип — о настоящем. Здесь речь о прошлом: *had warmed up*, *wouldn't have hurt*."
       },
       {
        "a": [
         "If Jack had warmed up, he wouldn't hurt his back.",
         "If Jack had warmed up, he would not hurt his back."
        ],
        "why": "Результат тоже в прошлом: *wouldn't have hurt*."
       },
       {
        "a": [
         "If Jack had warmed up, he would have hurt his back.",
         "If Jack had warmed up, he'd have hurt his back."
        ],
        "why": "Результат нужно «перевернуть»: повредил спину → *wouldn't have hurt*."
       }
      ],
      "other": "Схема: If Jack *had* + V3 …, he *wouldn't have* + V3 …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "Проверь обе части: в if — *had* + V3, в результате — *would / could / might have* + V3. Помни о неправильных глаголах.",
   "items": [
    {
     "s": "If Lisa had ate more vegetables, she would have been healthier.",
     "bad": 3,
     "fix": [
      "eaten"
     ],
     "why": "После *had* — третья форма: eat — ate — *eaten*.",
     "wrong": [
      {
       "a": [
        "eat",
        "eated"
       ],
       "why": "После had нужна третья форма: eat — ate — *eaten*."
      }
     ],
     "pick": {
      "2": "Здесь *had* стоит правильно: в части с if нужен Past Perfect.",
      "7": "*would have* + V3 в результате — верно."
     },
     "retry": {
      "s": "If Tom had took his medicine, he would have felt better.",
      "bad": 3,
      "fix": [
       "taken"
      ],
      "why": "После *had* — третья форма: take — took — *taken*.",
      "wrong": [
       {
        "a": [
         "take",
         "taked"
        ],
        "why": "После had нужна третья форма: take — took — *taken*."
       }
      ],
      "pick": {
       "2": "Здесь *had* стоит правильно: в части с if нужен Past Perfect.",
       "7": "*would have* + V3 в результате — верно."
      }
     }
    },
    {
     "s": "If you had warmed up, you won't have hurt your ankle.",
     "bad": 6,
     "fix": [
      "wouldn't"
     ],
     "why": "*won't* — будущее (1-й тип). Травма уже случилась: *wouldn't* have hurt.",
     "wrong": [
      {
       "a": [
        "didn't",
        "don't",
        "hadn't"
       ],
       "why": "В результате 3-го типа нужен *would*: wouldn't have hurt."
      }
     ],
     "pick": {
      "2": "Здесь *had* стоит правильно: в части с if нужен Past Perfect."
     },
     "retry": {
      "s": "If Amy had gone to bed earlier, she won't have felt so sleepy.",
      "bad": 8,
      "fix": [
       "wouldn't"
      ],
      "why": "*won't* — будущее (1-й тип). Это уже было: *wouldn't* have felt.",
      "wrong": [
       {
        "a": [
         "didn't",
         "don't",
         "hadn't"
        ],
        "why": "В результате 3-го типа нужен *would*: wouldn't have felt."
       }
      ],
      "pick": {
       "2": "Здесь *had* стоит правильно: в части с if нужен Past Perfect."
      }
     }
    },
    {
     "s": "If I had known about your allergy, I wouldn't have make a nut cake.",
     "bad": 10,
     "fix": [
      "made"
     ],
     "why": "После *have* — третья форма: make — made — *made*.",
     "wrong": [
      {
       "a": [
        "maked",
        "making",
        "makes"
       ],
       "why": "После have нужна третья форма: make — made — *made*."
      }
     ],
     "pick": {
      "9": "*have* после would — верно для результата.",
      "2": "Здесь *had* стоит правильно: в части с if нужен Past Perfect."
     },
     "retry": {
      "s": "If you had read the label, you wouldn't have buy those crisps.",
      "bad": 9,
      "fix": [
       "bought"
      ],
      "why": "После *have* — третья форма: buy — bought — *bought*.",
      "wrong": [
       {
        "a": [
         "buyed",
         "buying",
         "buys"
        ],
        "why": "После have нужна третья форма: buy — bought — *bought*."
       }
      ],
      "pick": {
       "8": "*have* после would — верно для результата.",
       "2": "Здесь *had* стоит правильно: в части с if нужен Past Perfect."
      }
     }
    },
    {
     "s": "If Sam has eaten breakfast, he wouldn't have felt hungry all morning.",
     "bad": 2,
     "fix": [
      "had"
     ],
     "why": "В части с if — Past Perfect: *had* eaten. has eaten — это Present Perfect.",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "have eaten — Present Perfect. В части с if нужен Past Perfect: *had* eaten."
      },
      {
       "a": [
        "would"
       ],
       "why": "*would* в часть с if не ставят. Нужно *had* eaten."
      }
     ],
     "pick": {
      "6": "*wouldn't have* + V3 в результате — верно."
     },
     "retry": {
      "s": "If they have checked the date, they wouldn't have drunk the sour milk.",
      "bad": 2,
      "fix": [
       "had"
      ],
      "why": "В части с if — Past Perfect: *had* checked. have checked — это Present Perfect.",
      "wrong": [
       {
        "a": [
         "has"
        ],
        "why": "has checked — Present Perfect. В части с if нужен Past Perfect: *had* checked."
       },
       {
        "a": [
         "would"
        ],
        "why": "*would* в часть с if не ставят. Нужно *had* checked."
       }
      ],
      "pick": {
       "7": "*wouldn't have* + V3 в результате — верно."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "3-й тип узнаём по *had* + V3 и *would / could / might have* + V3.",
   "items": [
    {
     "q": "Четыре предложения — о прошлом, которое уже не изменить. Одно — нет. Найди его.",
     "cards": [
      {
       "t": "If I had known, I would have helped you.",
       "why": "Подходит: had known → would have helped — 3-й тип, о прошлом."
      },
      {
       "t": "If she had eaten less sugar, she wouldn't have had toothache.",
       "why": "Подходит: had eaten → wouldn't have had — 3-й тип, о прошлом."
      },
      {
       "t": "If we had trained harder, we could have won.",
       "why": "Подходит: had trained → could have won — 3-й тип, о прошлом."
      },
      {
       "t": "If I ate less sugar, I would feel healthier.",
       "ok": true,
       "why": "Это 2-й тип: *ate* → *would feel* — воображаемое *настоящее* (сейчас я ем много сахара). Остальные — о прошлом."
      },
      {
       "t": "If they had left earlier, they might have caught the train.",
       "why": "Подходит: had left → might have caught — 3-й тип, о прошлом."
      }
     ],
     "why": "3-й тип: *had* + V3 → *would / could / might have* + V3. 2-й тип: Past Simple → *would* + глагол — о настоящем.",
     "retry": {
      "q": "Четыре предложения — о прошлом, которое уже не изменить. Одно — нет. Найди его.",
      "cards": [
       {
        "t": "If you had asked me, I would have cooked dinner.",
        "why": "Подходит: had asked → would have cooked — 3-й тип, о прошлом."
       },
       {
        "t": "If Tom hadn't eaten fast food every day, he wouldn't have put on weight.",
        "why": "Подходит: hadn't eaten → wouldn't have put on — 3-й тип, о прошлом."
       },
       {
        "t": "If I were you, I would eat more fruit.",
        "ok": true,
        "why": "Это 2-й тип: *were* → *would eat* — совет о *настоящем* (If I were you…). Остальные — о прошлом."
       },
       {
        "t": "If they had followed the recipe, the cake might have been better.",
        "why": "Подходит: had followed → might have been — 3-й тип, о прошлом."
       },
       {
        "t": "If Ann had gone to the gym, she could have met her friends there.",
        "why": "Подходит: had gone → could have met — 3-й тип, о прошлом."
       }
      ],
      "why": "3-й тип: *had* + V3 → *would / could / might have* + V3. 2-й тип: Past Simple / were → *would* + глагол — о настоящем."
     }
    }
   ]
  }
 ]
};
