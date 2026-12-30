const D = { n: 6, title: 'From A to Z', old: 'satpinmdogckeurhbfljvwxyzq', new: '', anchor: {},
 trickyOld: ['was', 'my', 'go', 'no', 'is', 'he', 'she', 'to'], tricky: [],
 message: 'From A to Z.', sceneMsg: 'sceny/u5_story',
 pic: { box: 'obj/box', zip: 'obj/zip', hat: 'obj/hat', cup: 'u3t/cup', leg: 'obj/leg', sun: 'u3t/sun', jet: 'obj/jet', fox: 'obj/fox', web: 'obj/web', hug: 'obj/hug', bed: 'obj/bed', van: 'obj/van', sam: 'u3t/sam_stand', dan: 'u3t/dan_stand', dog: 'u3t/dog', bus: 'obj/bus', jam: 'obj/jam', kid: 'u3t/kid', pen: 'u3t/pen', cat: 'u3t/cat', log: 'obj/log' },
 parts: [['geroi/sam_paper', ['Sam spells it: S-A-M.', 'Dan spells it: D-A-N.']], ['sceny/u6_story', ['Dan has the list', 'from the box: A to Z!', 'Sam and Dan can crack it!']]],
 can: ['I can go from A to Z', 'I can spell S-A-M', 'A, E, I, O, U', 'TV, PE, DJ'], words: '130+', show: [...'aeiou'], rekv: ['rekv/tetrad', 'rekv/phone'] };
//----
C.mission();
C.trickyOld();
C.chant('A van, a vet, a wet red web —<br>Quick, quick, quick! Go, go, go!', 'whisper');
M['word safe']({ items: ['box', 'hat', 'leg', 'cup', 'zip', 'sun'] });
C.hwCheck();
M['name and sound']({ items: [...'abcdefghijklm'] });
M['name and sound']({ items: [...'nopqrstuvwxyz'] });
M['name or sound']({ plus: true, items: [['a', 1], ['b', 0], ['s', 1], ['e', 1], ['m', 0], ['i', 0]] });
M['vowel shelf']({ items: [['abcd', 'a'], ['defg', 'e'], ['ghij', 'i'], ['mnop', 'o'], ['stuv', 'u']] });
M['abc dots']({});
M['big and small']({ plus: true, items: [['d', [...'dbp']], ['g', [...'gqj']], ['r', [...'rnt']], ['q', [...'qgp']], ['e', [...'eac']], ['b', [...'bdh']]] });
M['name flip']({ items: ['jet', 'fox', 'web', 'hug', 'bed', 'van'] });
M['by names']({ items: [['TV', 'tv'], ['PE', 'b'], ['DJ', 'h']] });
M['my secret word']({ example: 'frog' });
M['spell keys']({ items: [['Sam', 'eno'], ['dog', 'jae'], ['fox', 'isu'], ['jet', 'gia'], ['bus', 'vcy']] });
C.decode();
C.story();
M['swapped word']({ items: [['Sam spells it: S-A-M.', 3, 'S-I-T.'], ['Dan spells it: D-A-N.', 0, 'Sam'], ['Dan has the list from the box.', 6, 'bus.'], ['Sam and Dan can crack it!', 4, 'pack']] });
C.chant('A, B, C, D — from A to Z!<br>S-A-M, Sam! D-A-N, Dan!', 'together', 'New chant');
C.nowICan();
C.homework();
C.feedback();
M['xo two']({ items: ['jet', 'bus', 'fox', 'web', 'quiz', 'hug', 'leg', 'zip', 'jam'] });
M['crack timed']({ items: ['jam', 'pen', 'kid', 'log', 'cat', 'fox', 'van', 'bus'] });
M['catch rhymes']({ items: [[['fox', 'box'], ['jet', 'wet'], ['van', 'can']], [['zip', 'hip'], ['wig', 'big'], ['bug', 'hug']]] });
