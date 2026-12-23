"""Реплики «The Atlas of Smiles» 10–12 beginners. Озвучка — ../golosa.py (Kokoro). Один герой — один голос."""
B, OM, PR, YU, EL, LU, MI, JA, W, MO = 'k:af_bella', 'k:am_echo^1.14', 'k:af_nova@1.0', 'k:af_sarah^1.1', 'k:bm_fable^1.14', 'k:bf_lily^1.06', 'k:am_puck^1.12', 'k:am_michael^1.14', 'k:af_heart@0.9', 'k:am_puck@0.9^1.32'
Z = {
'bos1': (B, "Welcome to the lab! Are you ready?"), 'bos2': (B, "Look! Seven boxes! They are from seven countries."), 'bos3': (B, "Read this letter! One story is not true. Can you find it?"),
'bos4': (B, "Seven stories! But one is not true. Which one?"), 'bos5': (B, "No! This story is true!"), 'bos6': (B, "Yes! You are right! Good job!"), 'bos7': (B, "Fantastic! The atlas is ready! Thank you!"),
'omar1': (OM, "Hello! I am Omar. I am from Saudi Arabia."), 'omar2': (OM, "This is a stick. I brush my teeth with it!"), 'omar3': (OM, "Wow! Clean teeth!"), 'omar4': (OM, "Have you got an electric toothbrush?"),
'priya1': (PR, "Hi! I am Priya. I am from India."), 'pc1': (PR, "It is for my hair."), 'pc2': (PR, "It is for soup."), 'pc3': (PR, "It is for the door."), 'pc4': (PR, "It is for my tongue!"), 'priya2': (PR, "I clean my tongue every morning!"), 'priya4': (PR, "Look! This is for my tongue!"), 'priya3': (PR, "Do you clean your tongue?"),
'yuki1': (YU, "Hello! I am Yuki. I am from Japan."), 'yuki2': (YU, "Look at my day! First, I go to school. Then, I write. Then, I have lunch. After lunch, I brush my teeth!"), 'yuki3': (YU, "Yes! We brush our teeth at school!"), 'yuki4': (YU, "Do you brush your teeth after lunch?"),
'elias1': (EL, "Hi! I am Elias. I am from Finland."), 'elias2': (EL, "White gum has got no sugar. It is good for my teeth!"), 'elias3': (EL, "Great! But gum is not a toothbrush!"), 'elias4': (EL, "Do you brush your teeth two times a day?"),
'lucia1': (LU, "Hi! I am Lucia. I am from Spain."), 'lucia2': (LU, "My tooth is under the pillow. A little mouse takes it at night!"), 'lucia3': (LU, "Who is it?"), 'lucia4': (LU, "Look! A present! Thank you, little mouse!"), 'lucia5': (LU, "Where is your toothbrush?"),
'minho1': (MI, "Hi! I am Minho. I am from South Korea."), 'minho2': (MI, "This is my old tooth. I throw it on the roof!"), 'minho3': (MI, "Magpie, magpie! Take my old tooth! Give me a new tooth!"), 'minho4': (MI, "What colour is your toothbrush?"),
'jack1': (JA, "Hello! I am Jack. I am from Australia."), 'jack2': (JA, "A kangaroo takes my old tooth. It gives me a new toothbrush!"), 'jc1': (JA, "It can brush its teeth!"), 'jc2': (JA, "It sleeps in my bed!"), 'jc3': (JA, "It has got a phone!"), 'jack3': (JA, "Ha ha ha! It is a joke! Sorry!"), 'jack4': (JA, "The Tooth Fairy takes my tooth. She gives me a coin!"),
'h_saudi': (OM, "Marhaba!"), 'h_india': (PR, "Namaste!"), 'h_japan': (YU, "Konnichiwa!"), 'h_finland': (EL, "Moy!"), 'h_spain': (LU, "Hola!"), 'h_korea': (MI, "Ahn-nyung!"), 'h_australia': (JA, "Good day!"),
'mou1': (MO, "Oh! A tooth! Thank you!"),
'w_box': (W, "A box."), 'w_stick': (W, "A stick."), 'w_tongue': (W, "A tongue."), 'w_gum': (W, "Gum."), 'w_mouse': (W, "A mouse."), 'w_pillow': (W, "A pillow."), 'w_roof': (W, "A roof."), 'w_tooth': (W, "A tooth."),
}
