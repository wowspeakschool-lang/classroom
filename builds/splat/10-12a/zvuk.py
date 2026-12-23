"""Реплики «The Time Machine» (Piper). python3 zvuk.py <папка с моделями> <куда>. '+r' — голос робота."""
Z = {
'dir1': ('alba', "Welcome to the museum! Would you like to travel in time?"), 'dir2': ('alba', "Oh no! Somebody has stolen our treasures!"),
'dir3': ('alba', "Look out of the window! The world is different now!"), 'dir4': ('alba', "Please, take the time machine and bring them back!"),
'dir5': ('alba', "You are back! Let's put everything in the right order."), 'dir6': ('alba', "You are a real time traveller! Thank you!"),
'mach1': ('alan+r', "Time machine is ready. Where would you like to go?"), 'mach2': ('alan+r', "Earlier!"), 'mach3': ('alan+r', "Later!"), 'mach4': ('alan+r', "Correct! Hold on tight!"),
'mer1': ('joe', "Welcome to Babylon! I have got something special. Ten coins, please!"), 'mer2': ('joe', "Tell me about it, and I will give you a better price!"),
'mer3': ('joe', "You are very clever! Take it for free, my friend!"), 'mer4': ('joe', "Hm, no! Now it is more expensive!"),
'scr1': ('amy', "Hello! I have lost some words in my recipe. Can you help me?"), 'scr2': ('amy', "It is white. There is a lot of it in the sea."),
'scr3': ('amy', "It is a green plant. It smells fresh."), 'scr4': ('amy', "It is a dry purple flower."), 'scr5': ('amy', "It is black and very hot. It can make you sneeze!"),
'scr6': ('amy', "Perfect! Now mix it! My friend is an actor. He wants to try it."), 'pha1': ('joe', "Aah, aah, achoo! Too much pepper! And I am the pharaoh in a show tonight!"),
'mas1': ('ryan', "Good morning! I am making a new kind of brush. Help me choose!"), 'mas2': ('ryan', "Excellent! This brush will be famous all over the world."),
'add1': ('alan', "My name is William Addis. I want to make a better toothbrush. What should I use?"), 'add2': ('alan', "Eureka! It works! Thank you, my friend!"),
'sel1': ('ryan', "Good afternoon! Something is wrong with my shop. Some things are not from our time!"), 'sel2': ('ryan', "Thank you! And look, toothpaste in a tube! It is the latest thing!"),
'thi1': ('ryan', "You have found me! I am sorry. I am not a bad person."), 'thi2': ('ryan', "I come from the year two thousand one hundred. People have forgotten about toothbrushes. I wanted to save them for my museum."),
'thi3': ('ryan', "You are right. Take everything back! But can you invent a toothbrush for my time?"),
'rob1': ('alan+r', "Amazing! I love it!"), 'rob2': ('alan+r', "Interesting. How does it work?"), 'rob3': ('amy+r', "Wonderful! I want two of them!"),
}
if __name__ == '__main__':
    import subprocess, sys, os
    from concurrent.futures import ThreadPoolExecutor as T
    m, o = sys.argv[1:3]; only = sys.argv[3:]
    def g(k):
        v, t = Z[k]; w = f'{o}/{k}.wav'
        subprocess.run([m + '/v/bin/piper', '-m', f'{m}/{v.split("+")[0]}.onnx', '-f', w], input=t.encode(), check=True, capture_output=True)
        f = ['-af', "asetrate=22050*1.08,aresample=22050,flanger=delay=3:depth=1:speed=6,aecho=0.8:0.7:14|23:0.45|0.3,volume=1.3"] if v.endswith('+r') else []
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w, *f, '-codec:a', 'libmp3lame', '-q:a', '4', f'{o}/{k}.mp3'], check=True); os.remove(w)
    with T(4) as e: list(e.map(g, only or Z))
    print(len(only or Z), 'готово')
