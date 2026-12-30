const D = { n: 8, title: 'The Chip Shop', old: 'satpinmdogckeurhbfljvwxyzq', new: '', dgAll: ['sh', 'ch', 'th'], show: ['sh', 'ch', 'th'],
 wait: ['rekv/tetrad', 'rekv/phone'], // чтобы сборщик увидел реквизит каркаса и поставил запасной вид
 trickyOld: ['have', 'one', 'was', 'my', 'said', 'you'], tricky: ['do', 'some', 'come'],
 message: 'Shh! Chat at the chip shop. Then run!', sceneMsg: 'sceny/u8_msg',
 pic: { ship: 'obj/ship', shop: 'sceny/u8_msg', fish: 'obj/fish', chips: 'obj/chips', chin: 'obj/chin', thin: 'obj/stick_thin', bath: 'obj/bath', bike: 'obj/bike', cake: 'obj/cake', home: 'obj/home', cube: 'obj/cube', kite: 'obj/kite', box: 'obj/box' },
 read: [['Come to the shop!', 'sceny/u8_msg'], ['Do you have some chips?', 'obj/chips'], ['I have some fish.', 'obj/food']],
 parts: [['sceny/u8_msg', ['Sam and Dan run to the chip shop. “Shh!”']], ['sceny/u8_msg', ['A man in a big hat sits with fish and chips.', 'It is the man from the bus!']], ['sceny/u8_story', ['He chats with a man in a cap.', 'Then he gets up and runs!', 'Sam and Dan run, run, run!']]],
 can: ['I can read sh, ch, th', 'I can read ship, chips, thin, this', 'I can write ship, fish, chips', 'I can read a message'], words: '200+' };
//----
C.mission();
C.trickyOld();
C.chant('Take the bike at nine —<br>hide the code at the big pine!', 'whisper');
M['vanish']({ plus: true, items: ['box', 'bike', 'cake', 'home', 'kite', 'cube'] });
M['abc rail']({ items: ['abcde', 'ghijkl', 'pqrst', 'uvwxyz'] });
C.hwCheck();
M['double code']({ items: [['sh', ['sh']], ['ch', ['ch']], ['th', ['th_thin', 'th_this']]] });
M['shop doors']({ sounds: ['sh', 'ch'], items: ['ship', 'chips', 'chin', 'shop', 'fish'] });
M['write pair']({ plus: true, items: ['sh', 'ch', 'th'] });
M['blend magnet']({ items: ['ship', 'shop', 'fish', 'chin', 'chips', 'thin', 'bath'] });
M['blend magnet']({ items: ['this', 'that', 'then'] });
M['waiter']({ menu: { fish: 'obj/food', chips: 'obj/chips', cake: 'obj/cake', jam: 'obj/jam', cup: 'u3t/cup' }, items: [['a cake', ['cake']], ['cake and jam', ['cake', 'jam']], ['fish and chips', ['fish', 'chips']], ['chips and a cup', ['chips', 'cup']], ['fish, chips and a cake', ['fish', 'chips', 'cake']]] });
C.trickyNew();
C.phrases();
M['sound cells']({ items: ['ship', 'fish', 'thin', 'shop', 'chips'] });
C.decode();
C.story();
M['who did it']({ plus: true, items: [['sits with fish and chips.', 1, 'A man in a big hat sits with fish and chips'], ['chats with the man in the hat.', 2, 'He chats with a man in a cap'], ['gets up and runs!', 1, 'Then he gets up and runs'], ['run, run, run!', 0, 'Sam and Dan run, run, run']] });
C.chant('Shh, shh, shh — a fish in a dish!<br>Chip, chip, chop — at the chip shop!', 'roles', 'New chant');
C.nowICan();
C.homework();
C.feedback();
M['missing code']({ extra: true, opts: ['sh', 'ch', 'th'], items: ['ship', 'thin', 'chips', 'bath', 'fish', 'chin'] });
M['sea battle 8']({ extra: true, ships: 4, items: ['shop', 'chin', 'this', 'fish', 'much', 'then', 'ship', 'chat', 'bath'] });
M['detector 8']({ extra: true, items: [['fish', 1], ['thip', 0], ['chin', 1], ['shub', 0], ['ship', 1], ['chom', 0], ['bath', 1], ['thish', 0]] });
