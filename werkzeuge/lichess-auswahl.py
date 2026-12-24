# python3 werkzeuge/lichess-auswahl.py <lichess_db_puzzle.csv.zst> [höchstens Zeilen]: wählt Aufgaben von https://database.lichess.org/ (CC0) aus und schreibt docs/lichess.js
import sys,csv,io,itertools,random,zstandard
from collections import defaultdict
KURZ={'mateIn1':'mt','mateIn2':'mt','mateIn3':'mt','mateIn4':'mt','fork':'ga','pin':'fe','skewer':'sp','discoveredAttack':'ab','doubleCheck':'ab','deflection':'al','attraction':'al','sacrifice':'op','backRankMate':'gr','trappedPiece':'ge','defensiveMove':'ve','endgame':'en'}
JE=lambda b:400 if 12<=b<21 else 200 # mehr Aufgaben im mittleren Bereich
MAX=int(sys.argv[2]) if len(sys.argv)>2 else None;random.seed(64);topf=defaultdict(list);n=0
with open(sys.argv[1],'rb') as f:
    for z in itertools.islice(csv.DictReader(io.TextIOWrapper(zstandard.ZstdDecompressor().stream_reader(f,read_across_frames=True),encoding='utf-8')),MAX):
        n+=1;w=int(z['Rating'])
        if not 800<=w<2400 or int(z['RatingDeviation'])>85 or int(z['Popularity'])<92 or int(z['NbPlays'])<2000:continue
        th=z['Themes'].split();t=sorted({KURZ[x] for x in th if x in KURZ});zg=z['Moves'].split()
        if not t or len(zg)>10 or ('mateIn1' in th and w>=1000) or ('oneMove' in th and w>=1100) or 'mateIn5' in th:continue
        topf[w//100].append((z['PuzzleId'],z['FEN'],z['Moves'],w,t))
out=[]
for b in sorted(topf):
    l=topf[b];random.shuffle(l);zahl=defaultdict(int);wahl=[]
    # jedes Mal das bisher seltenste Thema auffüllen, damit alle Themen vorkommen
    nach=defaultdict(list)
    for a in l:
        for t in a[4]:nach[t].append(a)
    da=set()
    while len(wahl)<JE(b):
        moeg=[t for t in nach if nach[t]]
        if not moeg:break
        t=min(moeg,key=lambda t:zahl[t]);a=nach[t].pop()
        if a[0] in da:continue
        da.add(a[0]);wahl.append(a)
        for x in a[4]:zahl[x]+=1
    print(b*100,len(l),len(wahl),dict(zahl));out+=wahl
open('docs/lichess.js','w').write('// Aufgaben von https://database.lichess.org/ (CC0), ausgewählt mit werkzeuge/lichess-auswahl.py\n// Kennung,FEN,Züge (der erste ist der des Gegners),Wertung,Themen\nwindow.LICHESS = `\n'+'\n'.join(','.join([a[0],a[1],a[2],str(a[3]),' '.join(a[4])]) for a in out)+'\n`;\n')
print(n,'gelesen,',len(out),'gewählt')
