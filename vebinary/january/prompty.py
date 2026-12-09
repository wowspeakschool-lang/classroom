# Промпты на картинки, январь 2027: лист на тему, прозрачный фон.
C = 'an animated film character, a child '
BG = ('on a fully transparent background, no background at all, cut-out PNG with alpha channel, '
      'wide empty gaps between the items, every item complete and not touching any other item or the edge, no ground shadows.')
ST = {'7–9': 'Style: semi-cartoon illustration, soft shading, clean outlines, bright friendly colours, the same style for every item.',
      '10+': 'Style: semi-realistic 3D render, natural proportions, detailed fabric and hair, soft cinematic lighting, '
             'restrained natural colours, people are teenagers and adults (not little children, not cartoon characters), the same style for every item.'}
END = 'No text, no letters, no labels, no numbers.'
NUM = {3: 'three', 4: 'four', 5: 'five', 6: 'six'}
T = [
 ('7–9', '04.01 It weather', [
   ('a small house with snow falling, as a small rounded scene', 'snowy'),
   ('a tree and a window covered with white frost, as a small rounded scene', 'frosty'),
   ('a tree bending in a strong wind with flying leaves, as a small rounded scene', 'windy'),
   ('a small house hidden in thick grey fog, as a small rounded scene', 'foggy'),
   ('a bright sun over a snowy hill, blue sky, as a small rounded scene', 'sunny'),
   ('heavy grey clouds over a field, as a small rounded scene', 'cloudy')]),
 ('7–9', '07.01 What are you wearing', [
   ('a warm winter coat', 'coat'), ('a knitted winter hat with a pompom', 'hat'), ('a long striped scarf', 'scarf'),
   ('a pair of warm gloves', 'gloves'), ('a pair of winter boots', 'boots'), ('a knitted jumper', 'jumper')]),
 ('7–9', '11.01 me him her us them', [
   ('a smiling young woman, a mum', 'mum'), ('a smiling man, a dad', 'dad'), (C.replace('child', 'boy') + 'about ten years old', 'brother'),
   (C.replace('child', 'girl') + 'about eight years old', 'sister'), ('a smiling grandmother with glasses', 'grandma'),
   ('two animated film characters, a boy and a girl, friends waving together', 'friends')]),
 ('7–9', '14.01 like likes', [
   ('a bowl of soup', 'soup'), ('a piece of cheese', 'cheese'), ('a plate with roast chicken', 'chicken'),
   ('a bowl of rice', 'rice'), ('three carrots', 'carrots'), ('a jar of honey with a honey dipper', 'honey')]),
 ('7–9', '18.01 Adjectives animals', [
   ('a soft white rabbit with a child hand stroking it', 'soft'), ('a prickly hedgehog', 'prickly'),
   ('a penguin standing on ice with frost around it', 'cold'), ('a lion roaring loudly with its mouth open', 'loud'),
   ('a slow snail on a leaf', 'slow'), ('a wet frog in the rain with water drops', 'wet')]),
 ('7–9', '21.01 love enjoy hate', [
   (C + 'skiing down a snowy hill', 'ski'), (C + 'snowboarding', 'snowboard'),
   (C + 'playing ice hockey with a stick and a puck', 'play hockey')]),
 ('7–9', '25.01 Past Simple questions', [
   ('two animated film characters, children in cinema seats with popcorn', 'go to the cinema'),
   (C + 'hugging a grandmother at her front door', 'visit Granny'),
   ('two animated film characters, children playing a board game at a table', 'play board games'),
   (C + 'holding a tray of fresh cookies in a kitchen', 'bake cookies'),
   (C + 'at the zoo looking at a giraffe', 'go to the zoo')]),
 ('7–9', '28.01 mine yours Whose', [
   ('a pencil case', 'pencil case'), ('a ruler without any numbers or marks', 'ruler'), ('a rubber (eraser)', 'rubber'),
   ('a pair of scissors with two rings and two blades', 'scissors'), ('a glue stick', 'glue stick'), ('a closed notebook with a plain cover', 'notebook')]),
 ('10+', '01.01 will', [
   ('a teenage boy jogging in a park', 'get fit'), ('a teenage girl with headphones studying a language with a plain textbook', 'learn a language'),
   ('a teenage boy putting coins into a glass jar', 'save money'), ('a teenage girl reading a book on a sofa', 'read more'),
   ('a teenage boy eating a bowl of salad', 'eat healthily'), ('a teenage girl switching off a bedside lamp and going to bed', 'go to bed early')]),
 ('10+', '05.01 Past Simple negatives questions', [
   ('a teenage girl ice skating on an outdoor rink', 'go ice skating'), ('two teenagers watching colourful fireworks in the night sky', 'watch fireworks'),
   ('a teenage boy at home on a sofa under a blanket with a cup of tea', 'stay at home'), ('a teenage boy going down a snowy hill on a sledge', 'go sledging')]),
 ('10+', '08.01 Past Simple childhood', [
   ('an animated film character, a small child riding a little bike', 'ride a bike'), ('an animated film character, a child climbing a tree', 'climb trees'),
   ('an animated film character, a child playing with toy cars on the floor', 'play with toy cars'),
   ('animated film characters, small children playing with a teacher in a kindergarten', 'go to kindergarten'),
   ('an animated film character, a child putting stickers into an album', 'collect stickers'),
   ('an animated film character, a small child having a nap in a bed', 'have a nap')]),
 ('10+', '12.01 Imperative recipes', [
   ('hands chopping a carrot on a wooden board with a knife', 'chop'), ('a bowl with a whisk mixing batter', 'mix'),
   ('a hand pouring milk into a glass', 'pour'), ('a pot of boiling water on a stove', 'boil'),
   ('hands putting a tray of buns into an oven', 'bake'), ('an egg frying in a pan', 'fry')]),
 ('10+', '15.01 some any cafe', [
   ('a bowl of soup', 'soup'), ('a bowl of green salad', 'salad'), ('a glass of lemonade with ice', 'lemonade'),
   ('two croissants on a plate', 'croissants'), ('three muffins', 'muffins'), ('a portion of chips in a paper cone', 'chips')]),
 ('10+', '19.01 a few a little', [
   ('three small pots of paint', 'paint'), ('a bottle of glue', 'glue'), ('a stack of coloured paper', 'paper'),
   ('a small pile of glitter', 'glitter'), ('a handful of colourful buttons', 'buttons'), ('rolls of ribbon', 'ribbons')]),
 ('10+', '22.01 Adverbs of frequency', [
   ('a teenage girl drinking a glass of water', 'drink water'), ('a burger and fries on a tray', 'eat fast food'),
   ('a teenage boy sleeping peacefully at night', 'sleep eight hours'),
   ('a teenage girl rushing past a table with breakfast, late for school', 'skip breakfast'), ('a plate of fresh vegetables', 'eat vegetables')]),
 ('10+', '26.01 must detective', [
   ('a detective in a long coat and a hat', 'detective'), ('a single dropped glove on a carpet, a clue', 'clue'),
   ('muddy footprints on a floor', 'footprints'), ('a fingerprint on a glass', 'fingerprints'),
   ('a magnifying glass', 'magnifying glass'), ('a torch shining a beam of light', 'torch')]),
 ('10+', '29.01 Articles health money', [
   ('a teenage boy sneezing into a tissue', 'a cold'), ('a woman holding her head with a headache', 'a headache'),
   ('a teenage girl holding her throat, it hurts', 'a sore throat'), ('a man holding his cheek with a toothache', 'a toothache'),
   ('a teenage boy with a thermometer without any numbers in his mouth, red cheeks', 'a temperature'),
   ('a teenage girl ill in bed under a blanket with tissues', 'flu')]),
]

def prompt(g, items, name=''):
    n = len(items)
    cols = 3 if n in (3, 5, 6) else 2
    rows = [items[i:i + cols] for i in range(0, n, cols)]
    grid = f'{cols}×{len(rows)}'
    rt = ' '.join(f'Row {k + 1}, left to right: ' + '; '.join(d for d, _ in r) + '.' for k, r in enumerate(rows))
    st = ST[g]
    if 'childhood' in name:   # 08.01: дети на картинке — по теме (детство), не подростки
        st = ('Style: semi-realistic 3D render, natural proportions, detailed fabric and hair, soft cinematic lighting, '
              'restrained natural colours, the same style for every item.')
    return f'A {grid} grid of {NUM[n]} separate illustrations {BG} {rt} {st} {END}'

if __name__ == '__main__':
    out = []
    for g, name, items in T:
        out.append(f'### {g} · {name}\n```\n{prompt(g, items, name)}\n```\n' + ' · '.join(f'{k + 1} {w}' for k, (_, w) in enumerate(items)) + '\n')
    open('january/prompty.md', 'w').write('\n'.join(out))
    print('\n'.join(out))
