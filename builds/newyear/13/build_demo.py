"""Демо путешествия New Year 13+: карта (Natural Earth через world-atlas, map.json), табло, паспорт, перелёты.
python3 builds/newyear/13/build_demo.py → builds/newyear/13/13plus_journey_demo.html"""
import os
H = os.path.dirname(os.path.abspath(__file__))
s = open(H + '/journey.html').read(); m = open(H + '/map.json').read()
open(H + '/13plus_journey_demo.html', 'w').write(s.replace('/*MAP*/null', m))
print('ok')
