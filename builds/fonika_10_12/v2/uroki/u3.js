const D = { n: 3, title: 'The Red Cup', old: 'satpinmdog', new: 'ckeur',
 anchor: { c: ['cat'], k: ['key'], e: ['egg'], u: ['umbrella'], r: ['rocket'] },
 trickyOld: ['I', 'the', 'a'], tricky: ['said', 'are', 'you'],
 message: 'Run! Get the red cup.', sceneMsg: 'u3t/scene_phone',
 pic: { cat: 'u3t/cat', kid: 'u3t/kid', pen: 'u3t/pen', ten: 'u3t/ten', sun: 'u3t/sun', cup: 'u3t/cup', red: 'u3t/red_paint', run: 'u3t/run', rat: 'u3t/rat', kit: 'u3t/kit', mat: 'u3t/mat', map: 'u3t/map', man: 'geroi/man_stand', pan: 'u3t/pan' },
 parts: [['u3t/cup', ['“Run! Get the red cup!” said Sam.', 'The red cup sits on a mat.']], ['u3t/scene_cup', ['Dan gets it. In the cup — a map!', 'Sam and Dan run.']]],
 can: ['I can read c, k, e, u, r', 'I can read cat, sun, red, cup', 'I can write new words', 'I can read a message'], words: '70+' };
//----
C.mission();
C.trickyOld();
C.chant('A dog, a pot, a map, a pan —<br>Dig it, Sam! Dig it, Dan!', 'whisper');
M['stopwatch']({ plus: true, items: ['sat', 'PIN', 'dog', 'MAP', 'top', 'DIG', 'tap', 'PIG', 'man', 'TIN', 'mop', 'SAD'] });
C.hwCheck();
C.newCode();
M['two doors ear']({ plus: true, sounds: ['e', 'u'], items: ['pen', 'sun', 'cup', 'ten', 'run', 'red'] });
C.writeIt();
M['blend map']({ items: ['cat', 'KID', 'pen', 'TEN', 'sun', 'CUP', 'red', 'RUN'] });
M['word chain']({ plus: true, items: ['rat', 'cat', 'mat', 'map', 'man', 'pan', 'pen', 'ten'] });
M['three cups']({ items: [['cup', 'cap', 'cut'], ['pen', 'pan', 'pin'], ['red', 'rod', 'rid'], ['sun', 'run', 'sum'], ['kid', 'kit', 'did']] });
C.trickyNew();
M['read pics']({ items: [['a red cup', ['u3t/cup']], ['a pet rat', ['u3t/rat']], ['“You are a cat!” said Sam', ['u3t/sam_surprised', 'u3t/cat']]] });
M['dictation gaps']({ keys: [...'aceiknprtu'], items: [['pen', '__n'], ['cup', 'c__'], ['rat', '__t'], ['kit', 'k__']] });
C.decode();
C.story();
M['finish the line']({ plus: true, items: [['Get the red', 'cup', 'cap', 'cut'], ['The cup sits on a', 'mat', 'map', 'man'], ['In the cup — a', 'map', 'mat', 'pan'], ['Sam and Dan', 'run', 'sun', 'red']] });
C.chant('Run, run, run in the sun!<br>Get a cup, get a nut!', 'roles', 'New chant');
C.nowICan();
C.homework();
C.feedback();
M['word search']({ grid: ['catik', 'umgre', 'pened', 'okidm', 'sunta'], items: [['cat', 0, 0, 1, 0], ['cup', 0, 0, 0, 1], ['pen', 0, 2, 1, 0], ['red', 3, 1, 0, 1], ['kid', 1, 3, 1, 0], ['sun', 0, 4, 1, 0]] });
M['missing letter']({ extra: true, items: [['cat', 1, 'u', 'o'], ['sun', 1, 'i', 'a'], ['red', 1, 'o', 'i'], ['pen', 1, 'a', 'i'], ['kid', 0, 'd', 'r']] });
M['domino']({ extra: true, items: [['cat', 'cut', 'kit'], ['pen', 'pan', 'pin'], ['cup', 'cap', 'pup'], ['rat', 'rug', 'cat'], ['net', 'nut', 'ten']] });
