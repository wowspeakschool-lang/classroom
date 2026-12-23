import importlib.util, os
_s = importlib.util.spec_from_file_location('zb', os.path.dirname(os.path.abspath(__file__)) + '/zvuk.py'); _m = importlib.util.module_from_spec(_s); _s.loader.exec_module(_m)
KEYS = list(_m.Z)
