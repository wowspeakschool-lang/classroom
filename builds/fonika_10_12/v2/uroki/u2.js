const D = { n: 2, title: 'Dig in the Pit', old: 'satpi', new: 'nmdog',
 anchor: { n: ['nut'], m: ['moon'], d: ['drone'], o: ['octopus'], g: ['guitar'] },
 trickyOld: ['I'], tricky: ['the', 'a'],
 message: 'Sam and Dan: dig in the pit!', sceneMsg: 'sceny/u2_msg',
 pic: { dog: 'u3t/dog', map: 'u3t/map', pig: 'u3t/pig', top: 'obj/top', man: 'geroi/man_stand', pot: 'u3t/pot', pan: 'u3t/pan', sam: 'u3t/sam_stand', dan: 'u3t/dan_stand', dig: 'geroi/dan_dig' },
 read: [['the dog', 'u3t/dog'], ['a map', 'u3t/map'], ['the man and the dog', 'frazy/man_dog']],
 parts: [['sceny/u2_story', ['Sam and Dan dig in the pit.', 'Dig, dig, dig!']], ['obj/tin', ['Dan stops. A tin!', 'In the tin — a top!', 'Dan spins it: spin, spin, spin!']]],
 tf: [['Sam and Dan dig.', 'Sam and Dan dig.'], ['In the tin — a top.', 'In the tin — a pig.'], ['Dan stops.', 'Sam stops.'], ['Dan spins it.', 'Dan spins it.']],
 can: ['I can read n, m, d, o, g', 'I can read dog, map, pig', 'I can write new words', 'I can read a message'], words: '40+' };
//----
C.mission();
C.trickyOld();
C.chant('Pat sits. Pat taps.<br>Tap it, Pat! Tap it!');
M['flashlight']({ items: ['s', 'a', 't', 'p', 'i', 'sat', 'pit', 'tap', 'sip'] });
C.hwCheck();
C.newCode();
M['odd by ear']({ plus: true, items: [[['man', 'dog', 'map'], 'dog'], [['pig', 'pot', 'nut'], 'nut'], [['dig', 'Dan', 'mop'], 'mop']] });
C.writeIt();
M['blend train']({ items: ['man', 'dog', 'dig', 'map', 'pot', 'pig', 'Sam', 'Dan'] });
M['dig']({ items: ['dog', 'map', 'pig', 'pot'], extra: ['i', 'n', 'a', 'm'] });
M['sort boxes']({ plus: true, sounds: ['o', 'a'], items: ['mop', 'Dan', 'dog', 'map', 'pot', 'man'] });
C.trickyNew();
C.phrases();
M['dictation magnets']({ items: ['dog', 'map', 'pig', 'top'], extra: [['a', 'n'], ['o', 'd'], ['t', 'a'], ['i', 'm']] });
C.decode();
C.story();
C.tf();
C.chant('Sam and Dan, Sam and Dan!<br>Dig, dig, dig in the sand!', 'together', 'New chant');
C.nowICan();
C.homework();
C.feedback();
M['rhyme pick']({ extra: true, items: [['tap', 'map', 'top', 'pig'], ['dig', 'pig', 'dog', 'pit'], ['top', 'mop', 'tap', 'pot'], ['man', 'pan', 'map', 'mop']] });
M['secret word']({ extra: true, letters: [...'satpinmdog'], items: ['dog', 'map', 'pin', 'sand'] });
M['spot mistake']({ extra: true, items: [['dog', 'dig'], ['map', 'mop'], ['pit', 'pot'], ['man', 'min']] });
