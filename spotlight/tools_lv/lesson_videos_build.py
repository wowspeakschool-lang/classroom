import json,re,collections
D='/home/user/classroom/spotlight/data/'
sb={l.rstrip('\n').split('\t')[1]:int(l.split('\t')[0]) for l in open('sb.tsv')}
link=json.load(open('link.json'))
import difflib
for o,v in link.items():
    if len(v['yd'])>1:
        key=o.split('/')[-2] if o.count('/')>1 else o.split('/')[-1]
        v['yd']=[max(v['yd'],key=lambda p: difflib.SequenceMatcher(None,key.lower(),p.split('/')[-2].lower()).ratio())]
def ydate(obj):
    for p in link[obj]['yd']:
        m=re.search(r'/(2026-\d\d-\d\d) \d\d\.\d\d\.\d\d ',p)
        if m: return m.group(1),'yd zoom folder'
    for name in [obj.split('/')[-1]]+[p.split('/')[-1] for p in link[obj]['yd']]+[p.split('/')[-2] for p in link[obj]['yd']]:
        m=re.search(r'(?:^|[ /_])(\d\d)\.(\d\d)(?:\.(?:20)?26)?(?:[ .]|$)',name)
        if m: return f'2026-{m.group(2)}-{m.group(1)}','file name: '+name
    return None,None
EXTRA={
 '10+/10+/Tense overview (Present Simple, Past Simple, Present Perfect)/video1078674295.mp4':('2026-09-29','yd zoom folder: Tenses overview 1/2026-09-29 (тот же файл)'),  # CRM dates (videos_added_2026-11.json / schedule) for objects without dated path
 '7+/video1810923529.mp4':('2026-10-12','CRM videos_added'),
 '7+/Have to don_t have to + chores.mp4':('2026-10-19','CRM videos_added'),
 '7+/To_be_Negatives_Questions.mp4':('2026-11-02','CRM videos_added'),
 '7+/Present Simple questions and short answers.mp4':('2026-11-09','CRM videos_added'),
 '7+/Was, were negatives and questions.mp4':('2026-11-16','CRM videos_added'),
 '7+/Must, mustn\'t+school rules.mp4':('2026-11-23','CRM videos_added'),
 '7+/Plurals -es, -ies, -ves.mp4':('2026-10-05','CRM schedule_2026-10 (проведён), по теме'),
}
def date(obj):
    if obj in EXTRA: return EXTRA[obj]
    return ydate(obj)
P7='7+/'; P10='10+/10+/'; P13='10+/10+/13+/'
M={('7–9',k):v for k,v in {
 'A day in my life+adver...ency in Present Simple':[P7+'A day in my life+adverbs of frequency in Present Simple.mp4'],
 'A,An+This,That+various subjects':[P7+'A, an+This, that+various subjects.mp4'],
 'At the weekend+ prepositions of time':[P7+'At the weekend+prepositions of time.mp4'],
 'Can questions + actions':[P7+'Can questions + actions.mp4'],
 'Can requests+dinner':[P7+'Can requests+dinner.mp4'],
 'Fairy-tales+comparatives':[P7+'Fairy tales+comparatives.mp4'],
 'Farm animals+irregular plurals':[P7+'Farm animals+irregular plurals.mp4'],
 'Favourite activities Present Cont':[P7+'Favourite activities+Present Continuous.mp4'],
 'Food.Much.Many.A lot of.':[P7+'Food+much, many, a lot of.mp4'],
 'Free time Like _ing':[P7+'Free time+like -ing.mp4'],
 'Have got Yes No questions animals':[P7+'Have got Yes No questions  animals.mp4'],
 'Have got+3 лицо, е...о+игрушки+внешность':[P7+'Have got+3rd person+toys and appearance.mp4'],
 "Have to don't have to + chores":[P7+"Have to don't have to + chores.mp4",P7+'Have to don_t have to + chores.mp4'],
 'Holidays+going to':[P7+'Holidays+going to.mp4'],
 'Homes, rooms + prepositions of place':[P7+'Homes, rooms+prepositions of place.mp4'],
 'How much many a lot of not much not many':[P7+'How much many a lot of not much not many.mp4'],
 'Irregular plurals':[P7+'Irregular plurals.mp4'],
 'May I+dinner table situations':[P7+'May I+dinner table situations.mp4'],
 'May I+dinner table.':[P7+'May I+dinner table.mp4'],
 "Must mustn't + school rules":[P7+"Must, mustn't+school rules.mp4"],
 'My best Friend, numerals 30-100':[P7+'My best friend+numerals 30-100.mp4'],
 'Past Simple Regular+a funny story':[P7+'Past Simple regular+a funny story.mp4'],
 'Past Simple irregular verbs':[P7+'Past Simple irregular verbs.mp4'],
 'Past Simple regular questions and negatives':[P7+'Past Simple regular questions and negatives.mp4'],
 'Plurals -es, -ies, -ves':[P7+'Plurals -es, -ies, -ves.mp4'],
 'Plurals-es,ies,ves':[P7+'Plurals -es, -ies, -ves.mp4'],
 'Plurals+regular(s)+What is it? What are they?':[P7+'Plurals regular -s+What is it, What are they.mp4'],
 'Possesive adjectives+extended Family':[P7+'Possessive adjectives+extended family 1.mp4',P7+'Possessive adjectives+extended family 2.mp4'],
 'Possesive adjectives+extened':[P7+'Possessive adjectives+extended family 1.mp4',P7+'Possessive adjectives+extended family 2.mp4'],
 "Possessive case ('s) + Whose is this + toys":[P7+'Possessive case+Whose is this+toys 2.mp4',P7+'video1810923529.mp4'],
 'Prepositions of place+extended+object':[P7+'Prepositions of place extended+objects.mp4'],
 'Present Continuous+ activities':[P7+'Present Continuous+ activities.mp4'],
 'Present Simple vs Present Continuous':[P7+'Present Simple vs Present Continuous.mp4'],
 'Present Simple вопросы и краткие ответы':[P7+'Present Simple questions and short answers.mp4'],
 'Some, any+Can I have some food.22.10.2026':[P7+'Some, any+Can I have some food.mp4'],
 'Tea Party+порядковые числительные':[P7+'Tea party+ordinal numbers.mp4'],
 'Telling the time + sports, days of the week':[P7+'Telling the time + sports, days of the week.mp4'],
 'There is are furniture':[P7+'There is are furniture.mp4'],
 'There was there were + past scenes':[P7+'There was there were + past scenes.mp4'],
 'These those + room items':[P7+'These those + room items.mp4'],
 'To be (am is are) + school subjects':[P7+'To be am, is, are+school subjects.mp4'],
 'To_be_Negatives_Questions':[P7+'To_be_Negatives_Questions.mp4'],
 'Travelling+questions words':[P7+'Travelling+question words.mp4'],
 'Was were отрицание и вопросы':[P7+'Was, were negatives and questions.mp4'],
 'Was, were+your week':[P7+'Was, were+your week.mp4'],
 'Was,were+Feelings':[P7+'Was, were+feelings.mp4'],
 'Will(Future Simple)+weather,holiday items':[P7+'Will (Future Simple)+weather, holiday items.mp4'],
 'have got has got pets':[P7+'Have got, has got+pets.mp4'],
}.items()}
M.update({('10+',k):v for k,v in {
 'Adjectives -ing -ed + ...ons and characteristics':[P10+'Adjectives -ing  -ed + emotional reactions and characteristics/10.07 Adjectives -ing  -ed + emotional reactions and characteristics.mp4'],
 'Adjectives+Appearance':['10+/Adjectives+Appearance.mp4'],
 'Adverb comparatives + landmarks':[P10+'Adverb comparatives  + landmarks/17.07 Adverb comparatives  + landmarks.mp4'],
 'Adverbs of degree + p...ance and relationships':[P13+'Adverbs of degree + physical appearance and relationships/Adverbs of degree + physical appearance and relationships.mp4'],
 'Alternative questions + introducing yourself':[P10+'Alternative questions + introducing yourself/Alternative questions + introducing yourself.mp4','10+/Alternative questions + introducing yourself.mp4'],
 'Alternative questions+Introducing yourself':[P10+'Alternative questions + introducing yourself/Alternative questions + introducing yourself.mp4','10+/Alternative questions + introducing yourself.mp4'],
 'Animals body parts. Tag questions.':[P10+'Animals body parts. Tag questions/Tag questions + animal body parts.mp4'],
 'Articles review + travel and holidays':[P13+'Articles review + travel and holidays/17.08 Articles review + travel and holidays.mp4'],
 "Can can't — permission...f holiday travel rules":["10+/Can, can't - permission and possibility+holiday travel rules.mp4"],
 'Comparatives superlatives Places in town':[P10+'Comparatives superlatives Places in town/17.04 Webinar_10-12_Comparatives superlatives Places in town.mp4'],
 'Comparison extended+famous people':['10+/Comparison extended+famous people.mp4'],
 'Compound Nouns + free time':[P10+'Compound Nouns + free time/10.04 Webinar_10-12_10-12 Compound Nouns + free time.mp4'],
 'Conditionals type 0and type 1':['10+/Conditionals type 0 and type 1.mp4'],
 'Daily Activities. Adverbs of Frequency in Pr.S.':[P10+'Daily Activities. Adverbs of Frequency in Pr.S/Adverbs of frequency+Daily activities.mp4'],
 "Extreme sports have to and don't have to":[P10+"Extreme sports have to and don't have to/15.05 Extreme sports have to and don't have to.mp4",P10+"Extreme sports have to don't have to/Extreme sports have todon't have to.mp4"],
 "Extreme sports have to don't have to":[P10+"Extreme sports have to and don't have to/15.05 Extreme sports have to and don't have to.mp4",P10+"Extreme sports have to don't have to/Extreme sports have todon't have to.mp4"],
 'Farm animals+irregular plurals':[P13+'Farm animals+irregular plurals/video1498149066.mp4'],
 'Fashion trends+Causative have':[P13+'Fashion trends+Causative have/Fashion trends+Causative have.mp4'],
 'Food Quantifiers, countables-uncountables':[P10+'Food Quantifiers, countables-uncountables/video1675810654.mp4'],
 'Future tenses + school and jobs':[P10+'Future tenses + school and jobs/11.09 Future tenses + school and jobs.mp4'],
 'Gerunds and infinitives, experiences':[P13+'Gerunds and infinitives, experiences/06.04 Webinar_13+_Gerunds and infinitives, experiences.mp4'],
 'Hobbies. free time, idioms about free time':['10+/Hobbies, free time, idioms about free time.mp4'],
 'Holidays + Word formation':[P13+'Holidays + Word formation/13.04 Webinar_13+_Holidays + Word formation.mp4'],
 'Indirect Questions+Neighbours':[P10+'Indirect Questions+Neighbours/Webinar 10+ 09.10 Indirect questions+Neighbours.mp4'],
 'Inventions + Past PerfectPast Perfect Cont':[P13+'Inventions + Past PerfectPast Perfect Cont/Inventions + Past PerfectPast Perfect Cont.mp4'],
 'It sentences+seasons, months, weather':['10+/It sentences+seasons, months, weather.mp4'],
 'Linkers— time and seq...nce + your typical day':['10+/Linkers - time and sequence+your typical day.mp4'],
 'Media Modals of advice':[P13+'Media Modals of advice/Media Modals of advice.mp4'],
 'Movies+Irregular verbs':['10+/Movies+Irregular verbs.mp4'],
 "Mustn't have to do+rules about animals":["10+/Mustn't, have to+rules about animals.mp4"],
 'Object Pronounce+describing relashiionship':['10+/Object pronouns+describing relationships.mp4'],
 'Past Continuous + news stories':[P10+'Past Continuous + news stories/07.08 Past Continuous + news stories.mp4'],
 'Past Tenses Review + travel and holidays':[P10+'Past Tenses Review + travel and holidays/25.09 Webinar 10+ Past Tenses review + travel, holidays.mp4'],
 'Phrasal Verbs Movement and Travel':[P10+'Phrasal Verbs Movement and Travel/27.04 Webinar_10-12_Phrasal Verbs Movement and Travel.mp4'],
 'Places to go.Past Simple regular verbs.':['10+/Places to go+Past Simple regular verbs.mp4'],
 'Plans for summer + Going to':[P10+'Plans for summer + Going to/29.05 Plans for summer + Going to.mp4',P10+'Plans for summer+to be going to/video1174072724.mp4'],
 'Plans for summer+to be going to':[P10+'Plans for summer + Going to/29.05 Plans for summer + Going to.mp4',P10+'Plans for summer+to be going to/video1174072724.mp4'],
 'Possesive pronounce+f...tification_09.06.2026':['10+/Possessive pronouns+forms of identification.mp4'],
 "Possessive 's vs of":[P10+"Possessive 's vs of/Webinar 10+ 23.10 Possessive 's vs of.mp4"],
 'Pr.Perfect already+just+yet+summer camp':['10+/Present Perfect already, just, yet+summer camp.mp4'],
 'Present Perfect Contin... eco-helping activities':[P10+'Present Perfect Continuous + eco-helping activities/Webinar 10+ 02.10 Present Perfect Cont+eco helping activities.mp4'],
 'Present Perfect for since + experiences':[P10+'Present Perfect for since + experiences/21.08 Present Perfect for since + experiences.mp4'],
 'Present PerfectvsPast Simple+films':['10+/Present Perfect vs Past Simple+films.mp4'],
 'Present Simple Present Continuous + Clothes':[P13+'Present Simple Present Continuous + Clothes/30.03 Wowspeak Webinar_13+_Clothes.mp4','10+/Present Simple+Present Continuous+Clothes.mp4'],
 'Present Simple+Present Con-s+Clothes':[P13+'Present Simple Present Continuous + Clothes/30.03 Wowspeak Webinar_13+_Clothes.mp4','10+/Present Simple+Present Continuous+Clothes.mp4'],
 'Present Simple for shedules and timetables':['10+/Present Simple for schedules and timetables.mp4'],
 'Present tenses (review...cter and relationships':[P13+'Present tenses (review) + character and relationships/Present tenses (review) + character and relationships.mp4'],
 'Quantifiers extended + travel':[P13+'Quantifiers extended + travel/27.07 Quantifiers extended + travel.mp4'],
 'Quantifiers extended ...d and drinks shopping':[P10+'Quantifiers extended + food and drinks  shopping/24.07 Quantifiers extended + food and drinks  shopping.mp4'],
 'Question Tags особые случаи 13.11':['10+/Question tags special cases.mp4'],
 'Reflexive pronouns':[P10+'Reflexive pronouns/Reflexive pronouns.mp4'],
 'Relative Pronounce and Adverbs.16.10.2026':['10+/Relative pronouns and adverbs.mp4'],
 'Road safety + imperatives':[P10+'Road safety + imperatives/03.04 Webinar_10-12_Road safety + imperatives.mp4'],
 'Rules must-mustnt':[P10+'Rules must-mustnt/24.04 Webinar_10-12_Rules must-mustnt.mp4'],
 'Science, word formation (adjectives)':[P13+'Science, word formation (adjectives)/Science, word formation (adjectives).mp4'],
 'Shopping .Articles.':['10+/Shopping+Articles 1.mp4','10+/Shopping+Articles 2.mp4'],
 'Shopping. Articles.':['10+/Shopping+Articles 1.mp4','10+/Shopping+Articles 2.mp4'],
 'Shopping+Present Per...nt Perfect Continuous':[P13+'Shopping+Present Perfect Present Perfect Continuous/20.07 Shopping+Present Perfect Present Perfect Continuous.mp4'],
 'Should ought to had better':[P10+'Should ought to had better/Should ought to had better 20.11.mp4'],
 "Shouldn't + safety and crime prevention":["10+/Shouldn't+safety and crime prevention.mp4"],
 'Singular vs plural no... countable uncountable':[P13+'Singular vs plural nouns; countable uncountable/Singular vs plural nouns; countable uncountable.mp4'],
 'Socializing+forming nouns from verbs':[P13+'Socializing+forming nouns from verbs/10.08 Socializing+forming nouns from verbs.mp4'],
 'Sport + Conditionals 0-1':[P13+'Sport + Conditionals 0-1/Sport + Conditionals 0-1.mp4'],
 'Sport+Compound adjectives.':['10+/Sport+Compound adjectives.mp4'],
 'Stative verbs + perception and feelings':[P10+'Stative verbs + perception and feelings/31.07 Stative verbs + perception and feelings.mp4','10+/Stative verbs+perception and feelings 2.mp4'],
 'Stative verbs.Preceive+feelings.':[P10+'Stative verbs + perception and feelings/31.07 Stative verbs + perception and feelings.mp4','10+/Stative verbs+perception and feelings 2.mp4'],
 'Tense overview (Prese...mple, Present Perfect)':[P10+'Tense overview (Present Simple, Past Simple, Present Perfect)/video1078674295.mp4'],
 'Tenses overview 1':[P10+'Tense overview (Present Simple, Past Simple, Present Perfect)/video1078674295.mp4'],
 'Time Clauses about future 13.10.26':['10+/Time clauses about future.mp4'],
 'Too + Enough + clothes':[P13+'Too + Enough + clothes/video1787081155.mp4'],
 'Travelling Phrasal Verbs':[P13+'Travelling Phrasal Verbs/20.04 Webinar_13+_Travelling Phrasal Verbs.mp4'],
 'Used to + infinitive + vanished things':[P10+'Used to + infinitive + vanished things/14.08 Used to + infinitive + vanished things.mp4'],
 'Weekend fun + linkers':[P10+'Weekend fun + linkers/Weekend fun + linkers.mp4'],
 'Will (Future Simple) формы и значения':['10+/Will (Future Simple) forms and meanings.mp4'],
 'Your schedule + Prese...ous for future meaning':[P10+'Your schedule + Present Continuous for future meaning/Your schedule + Present Continuous for future meaning.mp4'],
 'Zero article,the.20.10.2026':['10+/Zero article vs the.mp4'],
}.items()})

M[('10+','Health+Conditionals 2, 3 27.11')]=['10+/10+/Health+Conditionals 2,3/Health+Conditionals 2, 3 27.11.mp4']
M[('10+','Present Perfect vs Present Perfect Continuous (06.11)')]=['10+/10+/Present Perfect vs Present Perfect Continuous/Present Perfect vs Present Perfect Continuous 06.11.mp4']
M[('7–9','Possessive case s + Whose is this + toys')]=['7+/video1810923529.mp4']
M[('7–9','Possessive adjectives+extended family 2')]=['7+/Possessive adjectives+extended family 2.mp4']
M[('7–9','Have to don_t have to + chores (19.10)')]=['7+/Have to don_t have to + chores.mp4']
for v in M.values():
    for o in v: assert o in sb, o
v=json.load(open(D+'videos.json'))
# undated videos from the original (pre-October) list are older than anything added in Nov list
res={}; issues=collections.defaultdict(list); unmapped=set()
for st,g in v.items():
    for grp,s in g.items():
        names=[re.sub(r' \(по названию\)$','',n).strip() for n in s.split('\n') if n.strip()]
        names=[n for n in names if n!='Get be used to + Global issues']
        objs=[]
        for n in names:
            if (grp,n) not in M: unmapped.add((grp,n)); continue
            for o in M[(grp,n)]:
                if o not in objs: objs.append(o)
        if not objs: continue
        dated=[(date(o)[0],o) for o in objs]
        known=[x for x in dated if x[0]]
        if known: best=max(known)[1]
        else: best=objs[0]
        d=date(best)[0]
        alts=[o for o in objs if o!=best]
        res.setdefault(st,{})[grp]={'object':best,'date':d,'alternatives':alts}
        if d is None: issues['undated'].append((grp,st,best))
        if any(not date(o)[0] for o in alts): issues['alt_undated'].append((grp,st,best,[o for o in alts if not date(o)[0]]))
# a/an для 7–9 — ролик NotebookLM, снятый под уроки a/an (решение 02.12); запись вебинара — только для this/that
res['a/an: a перед согласной, an перед гласной']['7–9']={'object':P7+'a, an.mp4','date':'2026-11-30','alternatives':[P7+'A, an+This, that+various subjects.mp4']}
for st in list(res):
    if '10+' in res[st] and 'Fashion trends+Causative have' in res[st]['10+']['object']: del res[st]['10+']
    if not res[st]: del res[st]
print('UNMAPPED',unmapped)
json.dump(res,open(D+'lesson_videos.json','w'),ensure_ascii=False,indent=1)
c=collections.Counter(g for s in res.values() for g in s)
print(c, len(res))
for k,l in issues.items():
    print('==',k,len(l))
    for x in l: print('  ',x)
# per-object summary
used=collections.Counter(x['object'] for s in res.values() for x in s.values())
for o,n in sorted(used.items()): print(n, date(o), o)
print('not chosen anywhere:',[o for o in sb if o not in used])
