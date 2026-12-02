"""Перерисовка 33 картинок, на которых был написан ответ (Анна, 02.12.2026). Листы из ChatGPT."""
S = [
 ('styleA-1', '', [(t, t, '') for t in ['go to a museum','go to a restaurant','piano','stay at a hotel','postcard','bill','post office','police office']]),
 ('styleA-2', '', [(t, t, '') for t in ['airport','this','that','start the engine','film director']]),
 ('styleB-1', '', [(t, t, '') for t in ['go to school','hospital','shop','cinema','train station','bus station','library','sports centre']]),
 ('styleB-2', '', [(t, t+' 2', '') for t in ['supermarket','bank','cinema','police station','shopping centre','sports centre','train station','Computer Studies']]),
 ('styleB-3', '', [(t, t, '') for t in ['History','dangerous','stay in a hotel','special offer','wait your turn']]),
]
REPL, SKIP, DIGITS = {}, set(), []
