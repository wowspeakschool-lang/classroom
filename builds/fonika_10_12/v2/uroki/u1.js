const D = { n: 1, title: 'The Secret Note', old: '', new: 'satpi',
 anchor: { s: ['star'], a: ['apple'], t: ['tiger'], p: ['pizza'], i: ['igloo'] },
 trickyOld: [], tricky: ['I'],
 message: 'I sat. Tap it.', sceneMsg: 'sceny/u1_msg',
 pic: { sat: 'geroi/sam_sit', sit: 'geroi/sam_sit', sip: 'geroi/sam_sip', tap: 'obj/tap', pit: 'obj/pit',
  sun: 'u3t/sun', sam: 'u3t/sam_stand', pen: 'u3t/pen', top: 'obj/top', dog: 'u3t/dog', pig: 'u3t/pig', pan: 'u3t/pan', pot: 'u3t/pot', kid: 'u3t/kid', hen: 'obj/hen', bed: 'obj/bed' },
 read: [['I sit', 'geroi/sam_sit'], ['I sip', 'geroi/sam_sip'], ['I tap', 'sceny/u1_story']],
 parts: [['sceny/u1_story', ['Tap, tap, tap! I tap it.', 'I tip it.']], ['geroi/sam_sit', ['I sit.']], ['geroi/sam_sip', ['I sat.', 'I sip it.']]],
 can: ['I can read s, a, t, p, i', 'I can read sat, tap, pit', 'I can write new words', 'I can read a message'], words: '20+' };
//----
// ждём: 'rekv/phone' — пока картинки нет, C.homework берёт запасную вёрстку
M['meet']({ who: [['Sam', 'u3t/sam_wave'], ['Dan', 'u3t/dan_wave']] });
M['secret note']();
M['whole key']();
C.newCode();
M['hear and flip']({ items: [{ s: 's', yes: ['sun', 'Sam', 'sit'], all: ['pen', 'sun', 'top', 'Sam', 'sit', 'dog'] }, { s: 'p', yes: ['pig', 'pan', 'pot'], all: ['pig', 'kid', 'pan', 'hen', 'bed', 'pot'] }] });
C.writeIt();
M['blend slide']({ items: ['sat', 'sit', 'sip', 'tap', 'pit'] });
M['bingo ear']({ plus: true, grid: ['sat', 'tap', 'pit', 'tip', 'pat', 'sit', 'sip', 'at', 'it'], call: ['tap', 'sit', 'sip', 'pat', 'at', 'it'] });
M['invisible ink']({ items: ['it', 'at', 'tip', 'pat', 'TAP'] });
C.trickyNew();
C.phrases(); S[S.length - 1].plus = true;
M['dictation paper']({ items: ['sat', 'sip', 'pit', 'tap'] });
C.decode();
C.story();
C.chant('Tap, tap, tap!<br>I sit. I tap.', 'roles', 'New chant');
C.nowICan();
C.homework();
C.feedback();
M['memory pic']({ items: ['tap', 'pit', 'sit', 'sip'] });
M['tic tac teacher']({ grid: ['TIP', 'sat', 'pit', 'at', 'SIP', 'tap', 'pat', 'it', 'SIT'], moves: [4, 0, 2, 6, 3, 5, 1, 7, 8] });
M['break code']({ extra: true, keys: [...'satpi'], items: ['pit', 'sat', 'sip', 'taps'] });
