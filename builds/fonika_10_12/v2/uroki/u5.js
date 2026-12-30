const D = { n: 5, title: 'The Box in the Van', old: 'satpinmdogckeurhbflj', new: 'vwxyzq', dgAll: ['qu'], show: ['v', 'w', 'x', 'y', 'z', 'qu'],
 anchor: { v: ['volcano'], w: ['watch'], x: ['fox'], y: ['yacht'], z: ['zebra'], q: ['queen'] },
 trickyOld: ['is', 'he', 'she', 'to', 'said', 'are', 'you'], tricky: ['was', 'my', 'go', 'no'],
 message: 'Zip up the box. It is in the van.', sceneMsg: 'sceny/u5_msg',
 pic: { van: 'obj/van', box: 'obj/box', zip: 'obj/zip', web: 'obj/web', fox: 'obj/fox', jet: 'obj/jet' },
 preload: ['obj/box_zip', 'u3t/dan_stand', 'geroi/man_run'],
 read: [['My van.', 'obj/van'], ['Go, go, go!', 'geroi/man_run'], ['No! It was in the box.', 'obj/box_zip']],
 parts: [['sceny/u5_msg', ['Sam and Dan get off the bus. Dan has the bag.', 'A van is at the stop.']], ['sceny/u5_msg', ['“Quick! The box is in the van!” said Sam.']],
  ['sceny/u5_story', ['The box is big. It has a zip.', 'Dan unzips it.', 'In the box is a big list: A, B, C … Z!']]],
 can: ['I can read v, w, x, y, z, qu', 'I can read van, box, quiz', 'I can read was, my, go, no', 'I can read a message'], words: '100+' };
//----
C.mission();
C.trickyOld();
C.chant('A big hat, a hot hen, a bug on a bun —<br>Run to the bus! Run, run, run!', 'whisper');
M['fly swat']({ items: ['hat', 'bus', 'leg', 'jam', 'hen', 'fun'] });
C.hwCheck();
C.newCode();
M['parcel sounds']({ plus: true, items: [['van', 'v', 'wz'], ['wet', 'w', 'vy'], ['zip', 'z', 'vx'], ['yes', 'y', 'wz'], ['quiz', 'q', 'wy'], ['box', 'x', 'zv']] });
C.writeIt();
M['blend lock']({ items: ['van', 'wet', 'box', 'yes', 'zip', 'quiz', 'web', 'fox'] });
M['zip box']({ items: ['web', 'zip', 'jet', 'fox', 'van', 'box'] });
M['swap words']({ plus: true, items: [['Zip up the box.', 1, 2], ['My dog is wet.', 1, 3], ['Go to the van!', 0, 3], ['The fox is in the box.', 1, 3]] });
C.trickyNew();
C.phrases();
M['ear crossword']({ size: [5, 5], items: [['van', 2, 0, 0, 'ew'], ['vet', 2, 0, 1, 'wi'], ['wet', 0, 2, 0, 'vi'], ['web', 0, 2, 1, 'vd'], ['box', 0, 4, 0, 'zu']] });
C.decode();
C.story();
M['where is it']({ plus: true, places: ['u3t/dan_stand', 'obj/van', 'obj/box_zip'], items: [['the bag', 0, 'Dan has the bag.'], ['the box', 1, 'The box is in the van.'], ['the list', 2, 'The list is in the box.']] });
C.chant('Zip, zap, zip, zap — zip up the box!<br>A fox in a box — yes, yes, yes!', 'together', 'New chant');
C.nowICan();
C.homework();
C.feedback();
M['memory ear']({ extra: true, items: ['van', 'wet', 'quiz', 'yes'] });
M['passport']({ extra: true, items: [['van', 1], ['wib', 0], ['box', 1], ['yed', 0], ['vop', 0], ['zip', 1], ['zun', 0], ['web', 1]] });
M['fishing']({ extra: true, items: ['wax', 'six', 'vet', '', 'win', 'quiz', 'zap', 'yes'] });
