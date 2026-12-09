# WORD BANK — vocabulary already used across WOW Speak speaking-club themes

Purpose: when choosing words for a NEW theme, scan this so the WORD LIST is not a repeat.

Anna's rule, 07.12.2026: «даже повтор темы допустим, но если с другими словами. Если у нас
зимних хобби много, то почему бы не сделать ещё одну часть про зимние хобби, но выучить
новые слова».

Значит сторожим словарь, а не название. Вторая часть пройденной темы законна и даже полезна,
если слова новые. Недопустимо другое: новая тема, чей список почти совпадает с уже
пройденным. Повтор отдельного слова между разными темами — не проблема вообще.

Одинаковое название при этом создаёт техническую беду: файлы перезапишут друг друга.
Второй части нужен признак в названии («… part 2», «… more words»).

`wowspeak_lint.py` проверяет это сам: сравнивает словарь каждой темы со всеми строками ниже
и ругается, если совпало четыре слова или половина списка.
Words are merged across all 4 versions of each theme (Beginners icons + Advanced definitions).

## Themes already built (theme → words used)
- **A place where I feel happy** — peaceful, relaxing, comfortable, safe, cozy, quiet, welcoming, spacious, refreshing, lively, familiar, private, inspiring
- **The best surprise ever** — magical, practical, creative, heartwarming, happy, fun, cool, special, unexpected, thoughtful
- **Outside Fun** — picnic, ball, scooter, hide-and-seek, bike, cycling, skateboarding, rollerblading, hiking, having a picnic, hanging out with friends, walking the dog
- **A perfect weekend** — explore, adventure, nap, stroll, play, sleep, walk, chill, hang out
- **Travelling Mexico** — taco, cactus, sombrero, guitar, piñata, chili pepper, mariachi, sugar skull, pyramid
- **Gaming club (My favourite computer games)** — character, skills, mission, levels, multiplayer, respawn, player, game, win, team, score, strategy, achievement
- **My ideal home** — colorful, modern, smart, magical, spacious, cozy, stylish, luxurious, minimalist
- **My biggest fear** — thunder, insects, wild animals, doctors, heights, the dark, spiders, public speaking, exams, failure, the unknown, rejection, deep water
- **A typical school day in my country** — lessons, break, homework, uniform, canteen, timetable, free period, classmates, schedule, assignment, subjects, cafeteria, assembly, locker, routine, workload, deadlines, motivation, pressure, priorities
- **This school year I want to…** — read, draw, swim, run, study, make friends, join a club, be more active, get organised, try new things, take part, play sport, read more, have fun, set goals, build good habits, stay focused, manage time
- **A summer festival or event** — music, dancing, food stall, balloons, fireworks, crowd, performance, stage, costume, celebration, souvenir, attraction, lights, friends, selfie, atmosphere, tradition, line-up, vendor, highlight, memorable
- **Autumn vibes** — leaves, rain, umbrella, pumpkin, jacket, wind, harvest, foggy, chilly, cozy, bonfire, crunchy, hoodie, hot drink, candles, blanket, atmosphere, nostalgic, crisp, gloomy, seasonal, cosy
- **What I'd change about my hometown** — park, road, shop, school, playground, bus, build, improve, traffic, pollution, litter, facilities, shops, café, sports centre, bus stop, wifi, infrastructure, environment, community, safety, development, nightlife
- **A time I helped someone** — fall, cry, hurt, lost, sad, sick, injured, struggle, stuck, upset, accident, worried, tired, scared, emergency, misunderstanding, overwhelmed, conflict, crisis
- **My phone habits** — call friends, play games, watch videos, take photos, listen to music, send texts, scroll endlessly, check notifications, download apps, charge the phone, text back, watch clips, text friends, scroll feed, take selfies, waste time, get distracted, stay up late, reply instantly, doomscroll, take a break
- **What I always carry with me** — phone, keys, wallet, water bottle, headphones, snack, charger, umbrella, notebook, ID card, tissues, power bank, earphones, lip balm, gadget, emergency kit, everyday carry, reusable bottle, hand sanitiser
- **My superpower fantasy** — fly, super strength, invisible, super speed, read minds, shoot ice, time travel, teleport, heal, shapeshift, control time, telekinesis, force field, immortality, mind control, telepathy, invincibility, manipulate reality, precognition
- **A mystery I want to solve** — clue, treasure, map, ghost, footprints, secret, code, UFO, investigate, evidence, suspect, disappear, unexplained, reveal, witness, unsolved, uncover
- **Sports I like to watch** — football, basketball, tennis, ice hockey, volleyball, gymnastics, motor racing, boxing, esports, match, score, team, referee, champion, tournament, opponent, victory, defeat, rivalry, championship, comeback
- **A ghost story I heard** — ghost, haunted house, whisper, shiver, chill, freaked out, footsteps, creepy, mysterious, rumour, believe, atmosphere, haunted, eerie, convince
- **A Halloween memory** — costume, party, decorate, scare, friends, laugh, candy, memory, embarrassing, unforgettable, celebrate, nostalgic, hilarious, spooky
- **Autumn playlist** — playlist, headphones, track, favourite, slow, mood, earbuds, volume, vibe, melancholy, background, remind, soundtrack, relaxing, atmospheric
- **My funny dream** — castle, dragon, fairy, monster, rocket, unicorn, maze, staircase, dream, funny, strange, fly, wake up, nightmare, vivid, surreal, recurring, subconscious, drift off
- **Things I Can't Live Without** — bed, fridge, wifi, shower, kettle, lamp, laptop, washing machine, rely on, daily, convenient, useless, replace, appreciate, indispensable, take for granted, luxury, dependent, bare minimum, manage without
- **How often do you take photos** — camera, phone, selfie, photo album, tripod, photo frame, polaroid, ring light, capture, pose, blurry, share, delete, moment, candid, curate, aesthetic, filter, archive, document
- **My neighborhood** — bakery, pharmacy, library, playground, bus stop, park, gym, café, supermarket, neighbour, nearby, noisy, safe, local, crowded, residential, commute, lively, run-down, community, isolated
- **Ordering at a café** — menu, juice, croissant, cake, sandwich, tea, ice cream, smoothie, hot chocolate, order, allergy, to go, tip, refill, recommend, split the bill, takeaway, bill, receipt, card
- **Asking for directions** — cinema, museum, post office, zoo, hospital, bus stop, station, stadium, shopping centre, left, right, straight on, traffic lights, block, landmark, nearby, far, opposite, next to, intersection, go past, around the corner, get lost
- **Shopping for clothes** — t-shirt, jeans, trainers, jacket, dress, cap, hoodie, shirt, bag, try on, fit, size, discount, exchange, return, style, loose, tight, refund, fitting room, price tag, receipt
- **My online persona vs real me** — quiet, loud, shy, confident, serious, funny, talkative, lazy, active, online, offline, real, honest, pretend, show off, image, fake, pressure, likes, be yourself
- **My ideal road trip** — car, map, snacks, suitcase, mountains, beach, petrol station, sea, route, destination, view, stop, driver, passenger, detour, scenic, worth it, take turns, get lost, traffic
- **Books I'd recommend** — comic, fairy tale, adventure, fantasy, detective story, animal story, thriller, romance, sci-fi, true story, story, character, exciting, boring, recommend, ending, plot, twist, worth reading
- **A song that gets me every time** — song, guitar, drums, microphone, concert, dancing, singer, band, speaker, lyrics, chorus, beat, catchy, cheer up, sing along, emotional, memories, on repeat
- **My ideal study spot** — desk, lamp, headphones, notebook, laptop, library, café, quiet, noisy, focus, comfortable, light, break, distraction, get things done
- **My current obsession** — series, video game, puzzle, collection, baking, sport, podcast, gym, drawing, obsessed, into, lately, can't stop, every day, recommend, addicted, binge, phase, worth trying
- **Who I was 5 years ago** — teddy bear, toy car, cartoon, school bag, old phone, bike, school photo, diary, skateboard, braces, toy, used to, back then, change, grow up, remember, different, embarrassing, proud
- **Inventions That Changed the World** — wheel, light bulb, telephone, bicycle, plane, computer, printing press, internet, smartphone, invent, inventor, useful, modern, everyday, save time, improve, replace, invention, handy, in the past, these days
- **My favourite computer games (the game I'd design)** — controller, keyboard, headset, screen, treasure map, trophy, streaming setup, level, unlock, beat, teammate, win, lose, reaction, patience, teamwork, practice, tricky, fair play
- **Traditions in My Family** — cake, candles, present, dinner table, flowers, fireworks, toast, tradition, celebrate, every year, gather, special, family, custom, grandparents, recipe, dress up
- **What makes a good friend?** — kind, funny, honest, helpful, patient, friendly, loyal, reliable, calm, listen, share, help, argue, say sorry, trust, keep a secret, make up, help out, be honest
- **Can boys and girls be best friends?** — friends talking, playing football together, doing homework together, laughing together, sharing lunch, walking home, sports team, studying together, sharing food, gaming together, same, different, tease, join in, fair, normal, gossip, awkward, comfortable, best friends
- **Memes that make you laugh** — funny cat, laughing kid, silly dog, surprised face, banana peel, thumbs up, laughing teen, phone with laughing emoji, facepalm, funny, joke, laugh, share, silly, boring, screenshot, inside joke, laugh out loud, too much
- **My morning routine** — wake up, brush teeth, get dressed, have breakfast, pack the bag, catch the bus, shower, check the phone, early, late, in a hurry, sleepy, tidy, on time, oversleep, snooze, get ready, be late, rush, make the bed
- **My favourite computer games** — controller, keyboard, headset, screen, treasure map, trophy, streaming setup, level, unlock, beat, teammate, win, lose, reaction, patience, teamwork, practice, tricky, fair play
- **My favourite smell** — rain, pumpkin, wood, leaves, coffee, candle, cinnamon, smell, scent, fresh, sweet, strong, remind me of, aroma, can't stand
- **Something I'm good at** — drawing, swimming, cooking, football, singing, maths, baking, chess, playing guitar, editing videos, good at, practise, learn, teach, better, show someone how, pick it up, teach someone, take years, give up
- **My 2026 in Review: Highs and Lows** — birthday, new school, holiday, new friend, football match, school trip, concert, exam, trip, new phone, best day, worst day, proud of, lucky, difficult, better at, highlight, low point, hardest part, got better at, turned out well
- **New Year's Resolutions: Do They Actually Work?** — read more, eat fruit, go to bed early, do sport, help at home, learn a word every day, go to the gym, study more, less screen time, drink water, save money, learn a skill, promise, keep, give up, start, habit, remind, keep it up, excuse, realistic
- **Winter Survival Hacks** — warm socks, hat, gloves, hot tea, blanket, hot water bottle, thermos, hand warmer, layers, lip balm, hoodie, warm boots, freezing, warm up, stay dry, slippery, layer up, windy, keep warm, hack, trick
- **Holiday Movies: Are They All the Same?** — snow, family, present, Santa, happy ending, dog, family dinner, love story, soundtrack, plot, character, easy to guess, funny, boring, ending, predictable, remake, worth watching
- **Fake or Real? Spotting Fake News Online** — news, photo, video, true, false, check, headline, source, believe, share, proof, trick, check the date, screenshot, clickbait, too good to be true
- **Saver or Spender? Me and Money** — money, pocket money, save, spend, buy, piggy bank, price, sale, bank card, save up, afford, cheap, expensive, worth the money, budget, on sale, a waste of money, treat yourself
- **End-of-Term Pressure: Deadlines and Tests** — test, homework, timetable, study, break, sleep, deadline, revision, busy, tired, plan, forget, ask for help, finish on time, revise, put off, catch up, panic, take a break
- **At the Ice Rink: Renting Skates** — skates, helmet, size, ticket, locker, ice rink, gloves, Can I rent skates, please?, What size do you need?, Size 36, please., How much is an hour?, Where can I leave my bag?, They are too tight., I would like to rent skates for two hours., What size are you?, Could I try a bigger pair?, Is the helmet included?, Where do I pay the deposit?, These are too loose.
- **Making Holiday Plans with Friends** — cinema, park, skating, cafe, my house, tomorrow, bowling, my place, at six, Are you free on Friday?, Do you want to come?, Let us meet at six., What time works for you?, I cannot, I am busy., See you there!, Are you around this week?, How about Saturday instead?, Let us say six at the cinema., I am free after five., Something came up., Let me check and text you.
- **Giving and Receiving Gifts** — present, card, box, ribbon, surprise, thank you, gift voucher, wrapping paper, This is for you., Happy birthday!, Thank you so much!, You should not have!, I hope you like it., It is just what I wanted., I got you something small., You really should not have., It is the thought that counts., Where did you get it?, Can I swap it for another size?, I will use it all the time.
- **Christmas** — Christmas tree, Santa, present, stocking, snowman, Christmas dinner, decorations, Christmas lights, Christmas market, decorate, wrap, invite, bake, stay up, the best part, leftovers, get together, catch up, overrated
- **New Year** — fireworks, clock, midnight, party, balloons, wish, countdown, sparkler, photo, stay up, make a wish, noisy, crowded, favourite moment, low-key, nothing special
- **Myths & Legends** — dragon, giant, hero, castle, sword, monster, island, king, legend, magic, brave, save, creature, myth, curse, prove, believe
- **My Role Model** — mum, dad, teacher, sister, football player, singer, parent, older brother, athlete, blogger, hard-working, talented, brave, never give up, look up to, famous, achieve, famous for, set an example, make it
- **Would you live on Mars?** — red planet, rocket, spacesuit, oxygen, robot, Earth, oxygen tank, space station, survive, far away, dangerous, miss, volunteer, one-way, one-way trip, risk, leave behind, cut off

## Heavily reused words — try to AVOID these in new themes
`cozy/cosy`, `atmosphere`, `nostalgic`, `remind`, `chill`, `vibe`, `friends`, `score`, `team`, `magical`, `spacious`, `relaxing`, `mood`.

## Note for the CURRENT theme "What autumn smells like"
The theme is about **smells**, which keeps it clear of "Autumn vibes" (weather/cosy) and
"Autumn playlist" (music), so the few shared words (`rain`, `leaves`, `candle`) are fine.
Approved set — Beginners: rain · pumpkin · wood · leaves · coffee · candle (13+: cinnamon
instead of wood). Advanced: smell · scent · damp · earthy · fresh · comforting
(13+: scent · aroma · damp · earthy · linger · evoke).

## Декабрь — иконки на месте

`icons/<тема>/<1012|13>/<слово>.png`, по шесть на группу.
Темы: year2026 · resolutions · winter · movies · fakenews · money · pressure ·
icerink · plans · gifts · christmas · newyear · myths · rolemodel.

Крупные сцены (1280 px) лежат там же, под именем слова: `family.png`,
`happy ending.png`, `ice rink.png`, `thank you.png`, `party.png`,
`Christmas dinner.png`, `Christmas market.png`, `concert.png`, `love story.png`,
`school trip.png`, `football match.png`, `new friend.png`, `family dinner.png`.
Это не предметные иконки, а сцены на весь слайд — в играх «что пропало»
и «найди пару» их не ставить.

`christmas/1012/snowman.png` заменён 16.11.2026: на первой генерации у
снеговика был один глаз. Нашла Анна, не вычитка — лиц и анатомии скрипт не
проверяет, это смотрят глазами.
- **Lucky and unlucky things** — black cat, ladder, mirror, clover, horseshoe, number 13, umbrella, lucky, unlucky, believe, bring luck, cross your fingers, touch wood, superstition, believe in, bring bad luck, pass on, make it up, sign
- **Cats vs dogs** — cat, dog, food, lead, brush, toy, bowl, vet, collar, loyal, independent, train, take care of, prefer, gentle, low-maintenance, a dog person
- **Online school vs real school** — laptop, webcam, desk at home, school desk, classmates, headphones, mute, focus, advantages, at home, miss out, on mute, break, drawbacks, self-discipline, screen time
- **My favourite trainers** — trainers, logo, laces, shoebox, sole, insole, heel, brand, price, trend, worth it, comfortable, save up, limited edition, hype, resell, out of style
- **At the doctor's** — doctor, sore throat, headache, temperature, medicine, cough, prescription, it hurts here, how long have you had it, take this twice a day, allergic, swallow, come back
- **Small things to help the planet** — bin, bottle, plastic bag, light switch, tap, bike, recycling bin, tote bag, paper straw, waste, recycle, reuse, save energy, turn off, litter, single-use, cut down on, carbon footprint, make a difference, greenwashing, throwaway culture
- **Buying train tickets** — ticket, train, platform, station, timetable, seat, luggage, seat number, a return ticket to, single or return, what time is the next train, which platform, do I have to change, delayed
- **Dinner with three famous guests** — invitation, place card, dinner table, question, autograph, menu, empty chair, invite, guest, inspire, would like to meet, in person, seating plan, bring together, awkward
- **At the shop: it doesn't fit** — size, receipt, money, bag, delivery, parcel, item, exchange, queue, I would like to return this, it does not fit, can I get a refund, delivery note, it was a present
- **Something I collect** — badge, sticker, coin, collection, album, box, display case, postcard, shelf, keyring, collect, swap, rare, complete, look after, display, track down, worth something, obsessed, part with
- **Dream gadgets: what are they?** — smart watch, remote, tablet, button, battery, charger, smart glasses, touchscreen, gadget, invent, useful, save time, charge, come up with, pointless, battery life, time-saving, gimmick, catch on
- **Buildings & Architecture** — house, roof, tower, window, door, stairs, office block, balcony, bridge, dome, building, modern, old-fashioned, ugly, view, fit in, landmark, out of place, restore, skyline, eyesore, knock down
