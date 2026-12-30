const D = { n: 4, title: 'The Big Red Bus', old: 'satpinmdogckeur', new: 'hbflj',
 anchor: { h: ['headphones'], b: ['basketball'], f: ['fire'], l: ['laptop'], j: ['jeans'] },
 trickyOld: ['I', 'the', 'a', 'said', 'are', 'you'], tricky: ['is', 'he', 'she', 'to'],
 message: 'Get on the big red bus. Sit at the top.', sceneMsg: 'sceny/u4_msg',
 pic: { cat: 'u3t/cat', cup: 'u3t/cup', pen: 'u3t/pen', kid: 'u3t/kid', run: 'u3t/run', hat: 'obj/hat', bus: 'obj/bus', bag: 'obj/bag', leg: 'obj/leg', jam: 'obj/jam', bed: 'obj/bed', hen: 'obj/hen', log: 'obj/log', hug: 'obj/hug', jet: 'obj/jet', fish: 'obj/fish', 'a big bus': 'obj/bus' },
 preload: ['frazy/run_bus', 'frazy/bag_bed', 'obj/ship', 'obj/van'],
 read: [['He is on the bus.', 'sceny/u4_story'], ['She is at the bus stop.', 'sceny/u4_msg'], ['Run to the bus!', 'frazy/run_bus']],
 parts: [['sceny/u4_msg', ['Sam and Dan run to the bus stop.', 'The big red bus is at the stop.']],
  ['sceny/u4_story', ['Sam and Dan get on the bus and sit at the top.']],
  ['sceny/u4_story', ['A man in a big hat sits at the top, and his bag is on his lap.']],
  ['geroi/man_walk', ['He gets off the bus — but his bag is on the bus!']],
  ['geroi/dan_bag', ['Dan gets the bag. “Stop! Stop!”', 'But the man is not at the stop.']]],
 can: ['I can read h, b, f, l, j', 'I can read hat, bus, jam', 'I can read he, she, is, to', 'I can read a message'], words: '90+' };
//----
C.mission();
C.trickyOld();
C.chant('A red cat, a red pen,<br>Ten red cups — run, run, run!', 'gaps');
M['drum beat']({ items: [['cat', 'tcrag'], ['cup', 'pucon'], ['pen', 'enpim'], ['run', 'nudra'], ['kid', 'gikde']] });
C.hwCheck();
C.newCode();
M['stop button']({ items: [['bus', 'b'], ['hat', 'h'], ['fish', 'f'], ['jam', 'j'], ['leg', 'l'], ['bed', 'b'], ['hug', 'h']] });
C.writeIt();
M['blend lift']({ items: ['hat', 'bus', 'bag', 'leg', 'jam', 'bed', 'hen', 'log'] });
M['decoder']({ plus: true, items: ['hug', 'jet', 'bag', 'log'], extra: ['ba', 'lu', 'dh', 'fi'] });
M['bus driver']({ items: [['hat', 'hot', 'hut'], ['leg', 'lap', 'log'], ['bag', 'big', 'bug'], ['bed', 'bad', 'red'], ['hen', 'hug', 'hop']] });
M['phrase cards']({ plus: true, items: [['a big red bus', 'a big|red|bus', 'obj/bus'], ['a hen in a hat', 'a hen|in|a hat', 'frazy/hen_hat2'], ['a bag on a bed', 'a bag|on|a bed', 'frazy/bag_bed'], ['Run to the bus!', 'Run|to|the bus!', 'frazy/run_bus']] });
C.trickyNew();
C.phrases();
M['radio dictation']({ items: ['bus', 'hat', 'leg', 'jam', 'a big bus'] });
C.decode();
C.story();
M['route retell']({ plus: true, items: ['Sam and Dan run to the bus stop.', 'Sam and Dan sit at the top.', 'The man gets off the bus.', 'Dan gets the bag.'] });
C.chant('Hop, hop, hop on the big red bus!<br>Hot dog, hot dog — fun, fun, fun!', 'roles', 'New chant');
C.nowICan();
C.homework();
C.feedback();
M['sea battle']({ extra: true, ships: 4, items: ['hat', 'hot', 'hug', 'bag', 'bug', 'bed', 'log', 'leg', 'lap'] });
M['bus race']({ extra: true, items: ['hat', 'fun', 'leg', 'jam', 'bus', 'hen', 'job', 'log', 'bed'] });
M['quiz show']({ extra: true, read: ['jam', 'a red hat', 'He is on the bus.'], ear: [['bug', 'bag', 'big'], ['fan', 'fun', 'fin'], ['leg', 'log', 'lap']], write: ['hot', 'job', 'a big bed'] });
