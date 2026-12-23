import os
from measure import path
P='https://app.wowteach.ru/trainer/media/'
def loc(u):
    p='/home/user/gp/trainer/media/'+u[len(P):] if u.startswith(P) else ''
    return p if p and os.path.exists(p) else path(u)
