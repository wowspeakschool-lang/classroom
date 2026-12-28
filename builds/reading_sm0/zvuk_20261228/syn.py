import sys,wave,json
sys.path=[p for p in sys.path if p]
from piper import PiperVoice, SynthesisConfig
T='/tmp/claude-0/s/329328240487/scratchpad/tts/'
W={'cap':'kˈæp','pan':'pˈæn','van':'vˈæn','bug':'bˈʌɡ','sat':'sˈæt','pin':'pˈɪn','sit':'sˈɪt','nut':'nˈʌt','at':'ˈæt','bag':'bˈæɡ','ham':'hˈæm','tan':'tˈæn','tin':'tˈɪn','wig':'wˈɪɡ','zap':'zˈæp','stop':'stˈɑːp'}
v=sys.argv[1]; m=PiperVoice.load(T+('en_US-amy' if v=='us' else 'en_GB-alba')+'-medium.onnx')
for w,ph in W.items():
    for k,(t,ls) in enumerate([(w+'.',1.0),(w+'.',1.3),(f'[[{ph}]].',1.0),(f'[[{ph}]].',1.3)] if v=='us' else [(w+'.',1.0),(w+'.',1.3)]):
        with wave.open(f'novye/{w}_{v}{k}.wav','wb') as f: m.synthesize_wav(t,f,syn_config=SynthesisConfig(length_scale=ls))
