const D = { n: 10, title: 'Agent X', old: 'satpinmdogckeurhbfljvwxyzq', new: '', anchor: {}, dgAll: ['sh', 'ch', 'th', 'ee', 'oo', 'ar'],
 trickyOld: ['I', 'the', 'a', 'said', 'are', 'you', 'is', 'he', 'she', 'to', 'was', 'my', 'go', 'no', 'have', 'one', 'do', 'some', 'come', 'your', 'who'], tricky: [],
 message: 'You did it! Come to the club!', sceneMsg: 'sceny/u9_msg',
 pic: { sit: 'geroi/sam_sit', dog: 'u3t/dog', cup: 'u3t/cup', bus: 'obj/bus', fox: 'obj/fox', bike: 'obj/bike', ship: 'obj/ship', tree: 'obj/tree', cake: 'obj/cake', home: 'obj/home', box: 'obj/box', kite: 'obj/kite', sheep: 'obj/sheep' },
 read: [['a cute fox in a box', 'frazy/fox_box'], ['fish and chips at the shop', 'frazy/fish_chips'], ['Meet at the park at noon!', 'sceny/u9_msg']],
 parts: [['sceny/u9_story', ['The teen in the green car is Agent X!', '“You did it!” she said.']], ['geroi/agx_card', ['“You can crack my code.', 'Come to the club!”']], ['sceny/u10_final', ['Sam and Dan get a card: “Code Club”.', 'Sam and Dan are in the club!']]],
 preload: ['geroi/agx_arms', 'geroi/agx_card', 'sceny/u1_story', 'sceny/u2_story', 'u3t/scene_cup', 'sceny/u4_story', 'sceny/u5_story', 'sceny/u6_story', 'sceny/u7_story', 'sceny/u8_story', 'obj/car', 'obj/book'],
 can: ['I can read all the code', 'I can spell my name', 'I can write in code', 'I can read a story'], words: '300+', show: ['sh', 'ch', 'ee', 'ar'] };
//----
C.mission();
M['u10 tricky deck']({ items: D.trickyOld });
C.chant('Sheep in the green, stars in the dark —<br>who is in the car at the park?', 'whisper');
M['u10 word wheel']({ plus: true, items: ['dog', 'red', 'jam', 'zip', 'kite', 'chip', 'green', 'dark'] });
M['u10 alphabet race']();
M['u10 agent name']({ demo: 'Max' });
C.hwCheck();
M['u10 code belt']({ groups: [[1, 's a t p i'], [2, 'n m d o g'], [3, 'c k e u r'], [4, 'h b f l j'], [5, 'v w x y z q'], [7, 'a_e i_e o_e u_e'], [8, 'sh ch th'], [9, 'ee oo ar']] });
M['u10 stamp blend']({ items: ['sit', 'dog', 'cup', 'bus', 'fox', 'bike', 'ship', 'tree'] });
M['u10 word ladder']({ plus: true, items: ['cat', 'hat', 'hate', 'gate', 'game', 'same', 'shame', 'shake'] });
C.phrases();
M['u10 secret message']({ ready: ['I', 'my', 'you', 'the', 'a', 'is', 'are', 'have', 'go', 'to', 'come', 'no'], demo: 'My d o g is a t _ h o m e' });
M['u10 paper phrase']({ phrase: 'My fish is in the box' });
M['u10 paper phrase']({ plus: true, phrase: 'I see a big green tree' });
C.decode();
M['u10 agent x']();
C.story();
M['u10 course film']({ items: [['sceny/u1_story', 'I tap it', 'sceny/u7_story', 'sceny/u4_story'], ['sceny/u2_story', 'Sam and Dan dig in the pit', 'sceny/u6_story', 'sceny/u9_story'], ['u3t/scene_cup', 'In the cup — a map!', 'sceny/u5_story', 'sceny/u2_story'], ['sceny/u4_story', 'Sam and Dan sit on the bus', 'sceny/u7_story', 'sceny/u9_story'], ['sceny/u5_story', 'In the box is a big list', 'sceny/u2_story', 'sceny/u8_story'], ['sceny/u6_story', 'The list is from A to Z', 'sceny/u1_story', 'sceny/u9_story'], ['sceny/u7_story', 'Sam hides the code', 'sceny/u8_story', 'sceny/u4_story'], ['sceny/u8_story', 'The man has fish and chips', 'u3t/scene_cup', 'sceny/u10_final'], ['sceny/u9_story', 'A teen is in the green car', 'sceny/u4_story', 'sceny/u6_story'], ['sceny/u10_final', 'Sam and Dan are in the club!', 'sceny/u1_story', 'sceny/u2_story']] });
C.chant('From A to Z, from sh to ar —<br>we can crack it! Yes, we can!', 'roles', 'New chant');
C.nowICan();
M['u10 certificate']();
C.feedback();
M['u10 bingo']({ extra: true, items: [{ card: ['ship', 'fox', 'cake', 'jam', 'tree', 'bike', 'chin', 'car', 'moon'], balls: ['TREE', 'SHOP', 'CAR', 'MOON', 'BOX', 'SHIP'] }, { card: ['zip', 'fish', 'home', 'park', 'sun', 'cube', 'web', 'book', 'chop'], balls: ['BOOK', 'WEB', 'HOPE', 'CHOP', 'DARK', 'FISH', 'SUN'] }] });
M['u10 crossword']({ extra: true, w: 6, h: 5, items: [['cake', 1, 0, 0], ['kite', 3, 0, 1], ['tree', 3, 2, 0], ['sheep', 5, 1, 1], ['box', 1, 2, 1], ['home', 0, 3, 0]] });
M['u10 quiz board']({ extra: true, cols: [['read', ['zip', 'a cute cube', 'Look at the sheep in the park!']], ['look', ['dog', 'moon', 'Run to the shop!']], ['write', ['jam', 'cake', 'fish and chips']]] });
