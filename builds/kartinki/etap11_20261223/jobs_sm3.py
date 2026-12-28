"""Задания генератору, SM3."""
U='sm3/'
S='3D rendered cartoon illustration, soft rounded shapes, bright friendly colours, clean studio lighting. No text, no letters, no numbers, no logos.'
F=' Full scene filling the whole frame. '+S
def g(u,d,*b): return [[str(u),str(d),str(x)] for x in b]
J={
 'sm3_sea_seal':dict(ref=[U+'u5/sea_dolphin.webp',U+'u5/sea_seal.webp'],w=896,h=704,kuda=U+'u5/sea_seal_v2.webp',n=[181],gde=g(5,1,2,3,4,7),
  klyuch='seal: серый пятнистый тюлень лежит на камне, виден целиком - ласты и хвост',
  p='A grey spotted seal lying on its belly on a flat grey rock, side view, head raised and turned to the viewer, two front flippers and the tail flippers clearly visible, round dark eyes, whiskers. A real seal shape: long smooth body, no arms, no legs, no white chest patch. In the 3D style of the first reference picture. Plain pure white background, the whole animal and the whole rock inside the frame, wide white margins. '+S),
 'sm3_weather_foggy':dict(ref=[U+'u9/weather_windy.webp'],w=800,h=800,kuda=U+'u9/weather_foggy_v2.webp',n=[299],gde=g(9,1,2,3,6),
  klyuch='foggy: дорога и деревья в густом тумане; ни облака, ни дождя, ни солнца',
  p='A country road with a wooden fence and trees in very thick white fog: the nearest tree is pale, the trees further away are only faint grey silhouettes, the end of the road disappears completely in the fog. Low mist lies on the ground. No cloud shape in the sky, no rain, no sun, no wind, no people, no kite.'+F),
 'sm3_i_spy':dict(ref=[U+'u2/scene_i_spy.webp'],w=1024,h=576,kuda=U+'u2/scene_i_spy_v2.webp',n=[91],gde=g(2,5,4),
  klyuch='I spy: телевизор, кролик, змей, рыбка в аквариуме, мороженое, корзина для пикника, бутерброд, велосипед, мишка, кукла. После генерации скриптом вернуть стрелки с пустыми строчками и подпись bike: текст задания на них ссылается',
  p='The same living room as in the reference picture, cleaned up: remove every white patch, every line, every arrow and the handwritten word, and paint the furniture, floor and window behind them. Keep all the objects in the same places: a television on a cabinet, a kite in the sky outside the window, a rabbit reading a blue book on the red sofa, a picture of a carrot on the wall, a teddy bear and a doll on the floor, a goldfish in a round bowl, an ice cream on the low green table, an open picnic basket, a sandwich on the floor next to it, a red bike on the right.'+F),
 'sm3_mouse_near_tv':dict(ref=[U+'u4/prep_mouse_near_tv.webp'],w=896,h=784,kuda=U+'u4/prep_mouse_near_tv_v2.webp',n=[173],gde=g(4,7,6),
  klyuch='near (принимается и next to): мышь сбоку от телевизора, повёрнута к зрителю, а не к экрану - чтобы не читалось opposite и in front of',
  p='The same grey mouse and the same black television on a wooden cabinet, same plain violet background. The television faces the viewer straight on. The mouse sits on the floor to the left of the cabinet with a small gap between them, on the same line as the cabinet, not in front of it. The mouse faces the viewer and does not look at the television. Mouse with its tail and television both complete inside the frame with margins. '+S),
 'sm3_tidy_up':dict(ref=[U+'u3/chore_tidy_up.webp'],w=800,h=800,kuda=U+'u3/chore_tidy_up_v2.webp',n=[100],gde=g(3,1,2,3,4,6),
  klyuch='tidy up: ребёнок убирает игрушки в коробку, действие видно сразу',
  p='The same child\'s room with the bookshelf and the blue bed. A girl about eight years old with a brown ponytail, yellow T-shirt and jeans kneels on the rug and puts a red toy car into a big blue toy box that is already half full of toys. A few coloured blocks and a ball still lie on the floor around her. Only one child, two arms, whole figure inside the frame.'+F),
}
