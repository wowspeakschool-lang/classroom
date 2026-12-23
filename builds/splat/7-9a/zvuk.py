"""Реплики урока Breaking News (Piper). Запуск: venv/python zvuk.py <папка с моделями> <куда>. Ключ → (голос, текст)."""
Z = {
'ed1': ('alan', "Help! Our live show starts in thirty minutes!"), 'ed2': ('alan', "Oh no! My coffee!"),
'ed3': ('alan', "We have got six news stories. But some of them are myths!"), 'ed4': ('alan', "Thank you! You are the best!"),
'ed5': ('alan', "You are back! Show me your news!"), 'ed6': ('alan', "Fantastic! What a show!"),
'den0': ('amy', "Hello! I am Doctor Smile. Ask me a question!"),
'den1': ('amy', "No, you shouldn't! Brush softly. Hard brushing is bad for your teeth."),
'den2': ('amy', "Yes, you should! Change your toothbrush every three or four months."),
'den3': ('amy', "No, you shouldn't! There are germs on your toothbrush."), 'den4': ('amy', "Now try it! Brush softly."),
'sci0': ('ryan', "Welcome to my lab! Let's test dirty hands!"), 'sci1': ('ryan', "Cold water is OK. But you should use soap!"),
'sci2': ('ryan', "Oh no! My sandwich! Let's watch the video."), 'sci3': ('ryan', "Stop! Do not eat it! Germs jump on food in less than one second!"),
'co0': ('alba', "Hi! One of my bottles is lying. Which one?"), 'co1': ('alba', "Good job! You should drink water. Let's play!"),
'bw': ('amy', "I have got no sugar!"), 'bm': ('alan', "I am good for your teeth!"),
'bj': ('joe', "I have got no added sugar! Drink me all day!"), 'bj2': ('joe', "Oops! Yes, I have got a lot of sugar. Sorry!"),
'bl0': ('joe', "Hi, guys! I am Rocky Star, the best blogger in the world!"),
'bl1': ('joe', "I love my blue hair!"), 'bl2': ('joe', "I brush my teeth for five seconds. That is enough!"),
'bl3': ('joe', "My toothbrush is new!"), 'bl4': ('joe', "I have got a lot of fans!"),
'bl5': ('joe', "I can eat food from the floor. It is clean for five seconds!"),
'bl6': ('joe', "OK, OK! I am sorry! What should I do?"), 'bl7': ('joe', "Thank you! I will make a new video!"),
'call': ('amy+', "Hello! My name is Tim. Can I share my toothbrush with my friend?"),
}
if __name__ == '__main__':
    import subprocess, sys, os
    from concurrent.futures import ThreadPoolExecutor as T
    m, o = sys.argv[1:3]
    def g(k):
        v, t = Z[k]; w = f'{o}/{k}.wav'
        subprocess.run([m + '/v/bin/piper', '-m', f'{m}/{v.strip("+")}.onnx', '-f', w], input=t.encode(), check=True, capture_output=True)
        f = ['-af', 'asetrate=22050*1.22,aresample=22050,atempo=0.88'] if v.endswith('+') else []
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w, *f, '-codec:a', 'libmp3lame', '-q:a', '4', f'{o}/{k}.mp3'], check=True); os.remove(w)
    with T(4) as e: list(e.map(g, sys.argv[3:] or Z))
    print(len(Z), 'готово')
