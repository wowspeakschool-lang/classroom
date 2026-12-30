const D = { n: 9, title: 'The Green Car', old: 'satpinmdogckeurhbfljvwxyzq', new: '', dgAll: ['sh', 'ch', 'th', 'ee', 'oo', 'ar'], show: ['ee', 'oo', 'ar'],
 wait: ['rekv/tetrad', 'rekv/phone'], // чтобы сборщик увидел реквизит каркаса и поставил запасной вид
 trickyOld: ['do', 'some', 'come', 'have', 'one', 'said', 'you'], tricky: ['your', 'who'],
 message: 'Meet at the park at noon. Look at the green car.', sceneMsg: 'sceny/u9_msg',
 pic: { tree: 'obj/tree', moon: 'obj/moon', book: 'obj/book', car: 'obj/car', food: 'obj/food', sheep: 'obj/sheep', park: 'sceny/u9_msg', look: 'geroi/sam_peek' },
 read: [['Who is in the car?', 'obj/car'], ['Is it your book?', 'obj/book'], ['Who has your food?', 'obj/food']],
 parts: [['sceny/u9_msg', ['Sam and Dan get to the park at noon.', 'A green car is at the park.', 'Who is in the car?']], ['sceny/u9_story', ['Sam looks in. In the car is a teen with a book.', 'On the book — a mark: X!']], ['sceny/u9_story', ['The teen looks at Sam and Dan. “Good!” she said.']]],
 find: [['Sam and Dan get to the park at noon.', 'A green car is at the park.', 'Who is in the car?'], ['Sam looks in. In the car is a teen with a book.', 'On the book — a mark: X!', 'The teen looks at Sam and Dan. “Good!” she said.']],
 can: ['I can read ee, oo, ar', 'I can read tree, moon, book, car', 'I can write tree, book, car', 'I can read a message'], words: '250+' };
//----
C.mission();
C.trickyOld();
C.chant('Thin and thick, this and that —<br>a moth on a big red hat!', 'together');
M['balloons']({ plus: true, items: [['sh', 'sh', ['s', 'k', 'm']], ['ch', 'ch', ['sh', 'f', 'd']], ['th', 'th_thin', ['sh', 'k', 'n']], ['j', 'j', ['g', 'y', 'ch']], ['w', 'w', ['v', 'h', 'r']], ['y', 'y', ['u', 'l', 'j']]] });
M['abc leaves']({ items: [['e', 'aeiyuo'], ['g', 'gjdhqk'], ['a', 'raeihk'], ['j', 'ygjivt'], ['w', 'vuwmny'], ['r', 'lraohq']] });
C.hwCheck();
M['plate code']({ items: [['ee', ['ee']], ['oo', ['oo_moon', 'oo_book']], ['ar', ['ar']]] });
M['metro']({ sounds: ['ee', 'oo_moon', 'oo_book', 'ar'], items: ['tree', 'moon', 'car', 'book', 'sheep', 'food', 'look', 'park'] });
M['write pair']({ plus: true, items: ['ee', 'oo', 'ar'] });
M['blend road']({ items: ['tree', 'car', 'moon', 'book', 'park', 'food', 'sheep'] });
M['foggy window']({ scene: 'sceny/u9_story', items: ['look', 'green', 'star', 'cool', 'see', 'dark', 'noon', 'good'] });
M['phone jumble']({ items: [[['Look', 'at', 'the moon!'], 'obj/moon'], [['The car', 'is', 'green.'], 'obj/car'], [['a sheep', 'in', 'the park'], 'frazy/sheep_park2'], [['Sam', 'has', 'a good', 'book.'], ['u3t/sam_stand', 'obj/book']]] });
C.trickyNew();
C.phrases();
M['phone type']({ items: [['tree', ['oo', 'ar', 'e', 'm', 'd']], ['car', ['ee', 'oo', 'a', 'n', 't']], ['moon', ['ee', 'ar', 'o', 'k', 'u']], ['book', ['ar', 'ee', 'o', 'd', 'p']], ['food', ['ar', 'ee', 'o', 'b', 't']]] });
C.decode();
C.story();
M['find line']({ plus: true, items: [['Is the car green?', 0, 1], ['Who gets to the park at noon?', 0, 0], ['Who is in the car?', 1, 0], ['Who said “Good!”?', 1, 2]] });
C.chant('Look, look, look at the moon!<br>Meet, meet, meet at the park at noon!', 'gaps', 'New chant');
C.nowICan();
C.homework();
C.feedback();
M['park road']({ extra: true, finish: 'sceny/u9_msg', items: ['tree', 'book', 'star', 'moon', 'sheep', 'green', 'look', 'dark', 'food'] });
M['two cards']({ extra: true, items: [[['moon', 'book', 'car', 'tree'], ['noon', 'look', 'car', 'three']], [['food', 'see', 'park', 'cook'], ['good', 'see', 'dark', 'cool']], [['star', 'look', 'green', 'soon'], ['stars', 'book', 'green', 'moon']], [['feet', 'took', 'farm', 'zoo'], ['feed', 'took', 'far', 'too']], [['sheep', 'cook', 'dark', 'bee'], ['sheet', 'cool', 'dark', 'seen']]] });
M['message mistake']({ extra: true, items: [['Look at the green car!', 3, 'groon'], ['Meet at the park.', 3, 'peek.'], ['The moon is big.', 1, 'man'], ['Your book is in the car.', 5, 'coo.'], ['We have good food.', 3, 'feed.']] });
