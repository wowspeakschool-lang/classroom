/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-imperative",
 "grade": 2,
 "group": "7-9",
 "module": "Starter Module · Hello! My Family!",
 "topic": "Imperative",
 "title": "Sit down! Stand up!",
 "memo": {
  "rule": "Просим или командуем — начинаем *сразу с действия*: {b:Stand} up! — Встань!",
  "table": {
   "head": [
    "Сделай",
    "Сделай наоборот"
   ],
   "rows": [
    [
     "{b:Stand} up!\nВстань!",
     "{b:Sit} down!\nСядь!"
    ],
    [
     "{b:Open} your books!\nОткройте книги!",
     "{b:Close} your books!\nЗакройте книги!"
    ],
    [
     "{b:Open} your eyes!\nОткрой глаза!",
     "{b:Close} your eyes!\nЗакрой глаза!"
    ],
    [
     "{b:Put on} your hat!\nНадень шапку!",
     "{b:Take off} your hat!\nСними шапку!"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Your eyes close!",
    "good": "Close your eyes!",
    "why": "Действие — *первым*."
   },
   {
    "bad": "Up stand!",
    "good": "Stand up!",
    "why": "Сначала действие, *up* — после."
   }
  ],
  "remember": "Сначала *действие*, потом всё остальное. Хочешь вежливо — добавь {p:please}: Sit down, {p:please}!",
  "note": "Одному и всем сразу — одинаково: *Stand up!* — и «Встань!», и «Встаньте!»",
  "examples": [
   {
    "en": "Stand up, sit down, keep moving!",
    "ru": "Встаньте, сядьте, двигайтесь!"
   },
   {
    "en": "Open your books, please.",
    "ru": "Откройте книги, пожалуйста."
   },
   {
    "en": "Close your eyes! Open your eyes now!",
    "ru": "Закрой глаза! А теперь открой глаза!"
   },
   {
    "en": "Teddy bear, teddy bear, turn around!",
    "ru": "Мишка, мишка, повернись!"
   },
   {
    "en": "It's hot! Take off your jacket!",
    "ru": "Жарко! Сними куртку!"
   }
  ]
 },
 "exercises": [
  {
   "type": "highlight",
   "title": "Где действие?",
   "hint": "Действие — это то, что надо сделать: встать, сесть, повернуться. В команде оно обычно стоит первым.",
   "items": [
    {
     "task": "Нэнни Шайн даёт команды. Нажми на все *слова-действия*.",
     "text": "Good morning, children! Stand up, please! Turn around! Touch the ground! Now sit down!",
     "ok": [
      3,
      6,
      8,
      12
     ],
     "notes": {
      "0": "*Good morning* — это приветствие, а не действие.",
      "3": "*Stand* — встань. Это действие.",
      "4": "*up* — маленькое слово-помощник: stand up. Само действие — *stand*.",
      "5": "*please* — «пожалуйста», это не действие.",
      "6": "*Turn* — повернись. Это действие.",
      "7": "*around* — слово-помощник: turn around. Само действие — *turn*.",
      "8": "*Touch* — дотронься. Это действие.",
      "12": "*sit* — сядь. Это действие. Перед ним стоит *now* — «а теперь».",
      "13": "*down* — слово-помощник: sit down. Само действие — *sit*."
     },
     "why": "Команда начинается со слова-действия — того, что нужно сделать. Здесь это *stand, turn, touch, sit*.",
     "retry": {
      "task": "Нэнни Шайн будит Ларри. Нажми на все *слова-действия*.",
      "text": "Hello, Larry! Open your eyes! Eat your eggs, please! Drink your juice! Put on your coat!",
      "ok": [
       2,
       5,
       9,
       12
      ],
      "notes": {
       "0": "*Hello* — это приветствие, а не действие.",
       "2": "*Open* — открой. Это действие.",
       "5": "*Eat* — съешь. Это действие.",
       "8": "*please* — «пожалуйста», это не действие.",
       "9": "*Drink* — выпей. Это действие.",
       "12": "*Put on* — надень. Это действие.",
       "13": "*on* — маленькое слово-помощник: put on. Само действие — *put*."
      },
      "why": "Команда начинается со слова-действия — того, что нужно сделать. Здесь это *open, eat, drink, put*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три команды составлены правильно, а одна — нет. Найди её!",
   "hint": "Команда начинается с действия: сначала *что сделать*, потом всё остальное.",
   "items": [
    {
     "q": "Какая команда составлена неправильно?",
     "cards": [
      {
       "t": "Open your books!",
       "why": "Правильно: сначала действие *Open*, потом your books."
      },
      {
       "t": "Sit down!",
       "why": "Правильно: команда начинается с действия *Sit*."
      },
      {
       "t": "Your eyes close!",
       "ok": true,
       "why": "Действие должно стоять первым: *Close your eyes!*"
      },
      {
       "t": "Turn around!",
       "why": "Правильно: команда начинается с действия *Turn*."
      }
     ],
     "why": "В команде действие всегда стоит первым: *Close* your eyes!",
     "retry": {
      "q": "Какая команда составлена неправильно?",
      "cards": [
       {
        "t": "Up stand!",
        "ok": true,
        "why": "Действие должно стоять первым, а up — после него: *Stand up!*"
       },
       {
        "t": "Touch the ground!",
        "why": "Правильно: команда начинается с действия *Touch*."
       },
       {
        "t": "Close your books!",
        "why": "Правильно: сначала действие *Close*, потом your books."
       },
       {
        "t": "Say goodnight!",
        "why": "Правильно: команда начинается с действия *Say*."
       }
      ],
      "why": "В команде действие всегда стоит первым: *Stand* up!"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Доброе утро, Ларри!",
   "say": "Выбери, что скажет Нэнни Шайн.",
   "hint": "Подумай, что нужно сделать по смыслу. Пары: open — close, stand up — sit down, put on — take off.",
   "items": [
    {
     "names": [
      "Nanny Shine",
      "Larry"
     ],
     "scene": "Утро. Нэнни Шайн будит Ларри.",
     "lines": [
      {
       "who": 0,
       "t": "Good morning, Larry! ___ your eyes!",
       "opts": [
        {
         "t": "Open",
         "ok": true,
         "why": "Утром глаза *открывают*: Open your eyes!"
        },
        {
         "t": "Close",
         "why": "*Close* — закрой. А утром глаза надо открыть: *Open* your eyes!"
        }
       ]
      },
      {
       "who": 1,
       "t": "Good morning, Nanny Shine!"
      },
      {
       "who": 0,
       "t": "Now ___, please!",
       "opts": [
        {
         "t": "stand up",
         "ok": true,
         "why": "Ларри пора вставать с кровати: *stand up* — встань."
        },
        {
         "t": "sit down",
         "why": "*Sit down* — сядь. А Ларри пора встать с кровати: *stand up*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Eat your eggs and ___ your juice!",
       "opts": [
        {
         "t": "drink",
         "ok": true,
         "why": "Сок пьют: *drink* your juice — выпей сок."
        },
        {
         "t": "eat",
         "why": "Сок не едят, а пьют: *drink* your juice."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yummy!"
      },
      {
       "who": 0,
       "t": "It's cold! ___ your coat!",
       "opts": [
        {
         "t": "Put on",
         "ok": true,
         "why": "Холодно — пальто надо *надеть*: Put on your coat!"
        },
        {
         "t": "Take off",
         "why": "*Take off* — сними. В холод пальто не снимают, а надевают: *Put on* your coat!"
        }
       ]
      },
      {
       "who": 1,
       "t": "OK! Goodbye, Nanny Shine!"
      }
     ],
     "why": "Команда начинается с действия. Выбирай действие по смыслу: open — close, stand up — sit down, put on — take off.",
     "retry": {
      "names": [
       "Mum",
       "Lulu"
      ],
      "scene": "Вечер. Мама укладывает Лулу спать.",
      "lines": [
       {
        "who": 0,
        "t": "Lulu, ___ your milk, please!",
        "opts": [
         {
          "t": "drink",
          "ok": true,
          "why": "Молоко пьют: *drink* your milk — выпей молоко."
         },
         {
          "t": "eat",
          "why": "Молоко не едят, а пьют: *drink* your milk."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK, Mum! Yummy!"
       },
       {
        "who": 0,
        "t": "Now ___ the stairs!",
        "opts": [
         {
          "t": "climb",
          "ok": true,
          "why": "Спальня наверху: *climb* the stairs — поднимайся по лестнице."
         },
         {
          "t": "turn off",
          "why": "*Turn off* — выключи (свет). По лестнице поднимаются: *climb* the stairs."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ the lights!",
        "opts": [
         {
          "t": "Turn off",
          "ok": true,
          "why": "Перед сном свет выключают: *Turn off* the lights!"
         },
         {
          "t": "Take off",
          "why": "*Take off* — сними (куртку, шапку). Свет выключают: *Turn off* the lights!"
         }
        ]
       },
       {
        "who": 1,
        "t": "Goodnight, Mum!"
       },
       {
        "who": 0,
        "t": "Goodnight, Lulu! ___ your eyes!",
        "opts": [
         {
          "t": "Close",
          "ok": true,
          "why": "Чтобы уснуть, глаза *закрывают*: Close your eyes!"
         },
         {
          "t": "Open",
          "why": "*Open* — открой. А чтобы уснуть, глаза закрывают: *Close* your eyes!"
         }
        ]
       }
      ],
      "why": "Команда начинается с действия. Выбирай действие по смыслу: open — close, drink, climb, turn off."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери команду",
   "hint": "Команда начинается с действия. Потом — your и предмет.",
   "items": [
    {
     "ru": "Откройте книги!",
     "words": [
      "Open",
      "your",
      "books"
     ],
     "answer": "Open your books!",
     "why": "Сначала действие *Open*, потом — your books.",
     "wrong": [
      {
       "a": "Your books open",
       "why": "Так по-английски не говорят. Действие стоит первым: *Open* your books!"
      }
     ],
     "retry": {
      "ru": "Закройте книги!",
      "words": [
       "Close",
       "your",
       "books"
      ],
      "answer": "Close your books!",
      "why": "Сначала действие *Close*, потом — your books.",
      "wrong": [
       {
        "a": "Your books close",
        "why": "Так по-английски не говорят. Действие стоит первым: *Close* your books!"
       }
      ]
     }
    },
    {
     "ru": "Сними куртку!",
     "words": [
      "Take",
      "off",
      "your",
      "jacket"
     ],
     "answer": "Take off your jacket!",
     "alt": [
      "Take your jacket off!"
     ],
     "why": "Сначала действие *Take off*, потом — your jacket. Можно сказать и *Take your jacket off!*",
     "wrong": [
      {
       "a": "Your jacket take off",
       "why": "Так по-английски не говорят. Действие стоит первым: *Take off* your jacket!"
      }
     ],
     "retry": {
      "ru": "Надень шапку!",
      "words": [
       "Put",
       "on",
       "your",
       "hat"
      ],
      "answer": "Put on your hat!",
      "alt": [
       "Put your hat on!"
      ],
      "why": "Сначала действие *Put on*, потом — your hat. Можно сказать и *Put your hat on!*",
      "wrong": [
       {
        "a": "Your hat put on",
        "why": "Так по-английски не говорят. Действие стоит первым: *Put on* your hat!"
       }
      ]
     }
    },
    {
     "ru": "Закрой глаза!",
     "words": [
      "Close",
      "your",
      "eyes"
     ],
     "answer": "Close your eyes!",
     "why": "Сначала действие *Close*, потом — your eyes.",
     "wrong": [
      {
       "a": "Your eyes close",
       "why": "Так по-английски не говорят. Действие стоит первым: *Close* your eyes!"
      }
     ],
     "retry": {
      "ru": "Открой глаза!",
      "words": [
       "Open",
       "your",
       "eyes"
      ],
      "answer": "Open your eyes!",
      "why": "Сначала действие *Open*, потом — your eyes.",
      "wrong": [
       {
        "a": "Your eyes open",
        "why": "Так по-английски не говорят. Действие стоит первым: *Open* your eyes!"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Ларри понял правильно?",
   "hint": "Вспомни пары: stand up — sit down, open — close, put on — take off.",
   "items": [
    {
     "q": "Нэнни Шайн даёт команды. Верно ли переведено?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Stand up! — Встань!",
       "ok": true,
       "why": "*Stand up* — встань. Перевод верный.",
       "brief": "Stand up — встань."
      },
      {
       "s": "Sit down! — Встань!",
       "ok": false,
       "why": "*Sit down* — сядь. А «встань» — это stand up.",
       "brief": "Sit down — сядь."
      },
      {
       "s": "Close your eyes! — Открой глаза!",
       "ok": false,
       "why": "*Close* — закрой: Close your eyes! — Закрой глаза! А «открой» — open.",
       "brief": "Close — закрой."
      },
      {
       "s": "Turn around! — Повернись!",
       "ok": true,
       "why": "*Turn around* — повернись. Перевод верный.",
       "brief": "Turn around — повернись."
      },
      {
       "s": "Take off your jacket! — Надень куртку!",
       "ok": false,
       "why": "*Take off* — сними: Сними куртку! А «надень» — put on.",
       "brief": "Take off — сними."
      },
      {
       "s": "Open your books! — Откройте книги!",
       "ok": true,
       "why": "*Open* — откройте. Перевод верный.",
       "brief": "Open — откройте."
      }
     ],
     "why": "Пары-противоположности: stand up — sit down, open — close, put on — take off.",
     "retry": {
      "q": "Мама даёт команды. Верно ли переведено?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Sit down! — Сядь!",
        "ok": true,
        "why": "*Sit down* — сядь. Перевод верный.",
        "brief": "Sit down — сядь."
       },
       {
        "s": "Stand up! — Сядь!",
        "ok": false,
        "why": "*Stand up* — встань. А «сядь» — это sit down.",
        "brief": "Stand up — встань."
       },
       {
        "s": "Open your eyes! — Закрой глаза!",
        "ok": false,
        "why": "*Open* — открой: Open your eyes! — Открой глаза! А «закрой» — close.",
        "brief": "Open — открой."
       },
       {
        "s": "Put on your hat! — Надень шапку!",
        "ok": true,
        "why": "*Put on* — надень. Перевод верный.",
        "brief": "Put on — надень."
       },
       {
        "s": "Turn off the lights! — Выключи свет!",
        "ok": true,
        "why": "*Turn off* — выключи. Перевод верный.",
        "brief": "Turn off — выключи."
       },
       {
        "s": "Close your books! — Откройте книги!",
        "ok": false,
        "why": "*Close* — закройте: Закройте книги! А «откройте» — open.",
        "brief": "Close — закройте."
       }
      ],
      "why": "Пары-противоположности: stand up — sit down, open — close, put on — take off."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Сделай наоборот",
   "say": "Соедини команды-противоположности.",
   "hint": "Вспомни пары-противоположности: встать — сесть, открыть — закрыть, надеть — снять.",
   "items": [
    {
     "pairs": [
      {
       "l": "Stand up!",
       "r": "Sit down!",
       "why": "Встань ↔ сядь."
      },
      {
       "l": "Open your books!",
       "r": "Close your books!",
       "why": "Откройте книги ↔ закройте книги."
      },
      {
       "l": "Put on your hat!",
       "r": "Take off your hat!",
       "why": "Надень шапку ↔ сними шапку."
      },
      {
       "l": "Open your eyes!",
       "r": "Close your eyes!",
       "why": "Открой глаза ↔ закрой глаза."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Sit down!",
        "r": "Stand up!",
        "why": "Сядь ↔ встань."
       },
       {
        "l": "Close your eyes!",
        "r": "Open your eyes!",
        "why": "Закрой глаза ↔ открой глаза."
       },
       {
        "l": "Take off your coat!",
        "r": "Put on your coat!",
        "why": "Сними пальто ↔ надень пальто."
       },
       {
        "l": "Close your books!",
        "r": "Open your books!",
        "why": "Закройте книги ↔ откройте книги."
       }
      ]
     }
    }
   ]
  }
 ]
};
