const D = { n: 7, title: 'Magic E', old: 'satpinmdogckeurhbfljvwxyzq', new: '', anchor: {},
 trickyOld: ['was', 'my', 'go', 'no', 'said', 'are', 'you'], tricky: ['have', 'one'],
 message: 'Hide the code at nine. Take the bike.', sceneMsg: 'sceny/u7_msg',
 pic: { cake: 'obj/cake', bike: 'obj/bike', bone: 'obj/bone', cube: 'obj/cube', kite: 'obj/kite', home: 'obj/home', tape: 'obj/tape', map: 'u3t/map', sun: 'u3t/sun', pig: 'u3t/pig' },
 read: [['I have one bike.', 'obj/bike'], ['One cake, one cube.', 'frazy/cake_cube'], ['The cube is in the box.', 'frazy/cube_box'], ['a cake at home', 'frazy/cake_home']],
 parts: [['geroi/dan_bike', ['Sam and Dan have one bike.', '“Take the bike!” said Sam.', 'Dan rides it to the big pine.']], ['sceny/u7_story', ['Sam hides the code', 'in a hole at the pine.', '“At nine — at the pine!”', 'said Dan.']]],
 can: ['I can read tape, bike, home, cube', 'I can read have, one', 'I can write: tap or tape', 'I can read a message'], words: '150+', show: [...'aioue'], rekv: ['rekv/tetrad', 'rekv/phone'] };
//----
C.mission();
C.trickyOld();
C.chant('A, E, I, O, U —<br>Spell it! I can! Can you?', 'roles');
M['abc gaps']({ items: [['abcdefg', 'ae', 'io'], ['ghijk', 'i', 'ea'], ['mnopq', 'o', 'ua'], ['stuvw', 'u', 'oe']] });
M['vowel names']({});
M['fog']({ plus: true, items: ['six', 'web', 'jam', 'quiz', 'hug'] });
C.hwCheck();
M['magic e']({ items: [['tap', 'tape'], ['pin', 'pine'], ['hop', 'hope'], ['cub', 'cube']] });
M['apple basket']({ items: [['a', ['cake', 'lake'], ['cat', 'map']], ['i', ['bike', 'nine', 'kite'], ['pig']], ['o', ['home', 'bone'], ['dog', 'top']], ['u', ['cute', 'cube'], ['sun', 'bus']]] });
M['magic blend']({ items: ['cake', 'bike', 'home', 'cube', 'tape', 'kite', 'bone'] });
M['e switch']({ plus: true, items: [['kit', 'kite'], ['not', 'note'], ['can', 'cane'], ['cut', 'cute']] });
M['fork road']({ items: ['bike', 'map', 'bone', 'sun', 'cube', 'pig', 'cake'] });
C.trickyNew();
C.phrases();
M['e or not']({ items: ['tape', 'pin', 'cube', 'hop', 'cake', 'kit'] });
C.decode();
C.story();
M['magic hunt']({ plus: true });
M['lie detector']({ items: [['Sam and Dan have one bike.', 'Sam and Dan have one bike.'], ['Dan rides the bike.', 'Sam rides the bike.'], ['The code is in a hole.', 'The code is in a hole.'], ['Sam hides the code.', 'Dan hides the code.']] });
C.chant('Tap — tape! Pin — pine!<br>Hop — hope! Cub — cube!', 'gaps', 'New chant');
C.nowICan();
C.homework();
C.feedback();
M['word domino']({ items: ['cake', 'nine', 'home', 'cube', 'bike', 'lake', 'bone'] });
M['cipher hint']({ items: ['bike', 'cube', 'home', 'cake', 'kite'] });
M['snake search']({ grid: ['ucems', 'bkeog', 'eithb', 'cedki', 'akden'], items: [['cake', [15, 20, 21, 16]], ['bike', [14, 19, 18, 23]], ['home', [13, 8, 3, 2]], ['kite', [6, 11, 12, 7]], ['cube', [1, 0, 5, 10]]] });
