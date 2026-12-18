<script>
/* ================= DATA ================= */
const C={pink:"#e8458b",blue:"#2f7cf6",green:"#21a35a"};
/* core vocabulary — New Year actions (Anna 18.12, «182») */
const SUITW=ADV?[["stay up until midnight","act_stay_up","not go to bed before twelve o'clock"],["count down to midnight","act_count_down","say ten, nine, eight … one before twelve o'clock"],["set off fireworks","w_fireworks","send rockets up into the night sky"],["make a wish","act_make_wish","close your eyes and wish for something good"],["make a New Year's resolution","a_notebook","promise yourself to do something better next year"],["bring good luck","a_clover","help you to be lucky — like a four-leaf clover"],["celebrate with family","u_dinner_v2","have a party at home with your family"],["see in the New Year","u_friends_v2","be awake and happy when the New Year starts"]]
 :[["decorate the tree","act_decorate"],["open presents","act_open_presents"],["watch fireworks","act_watch_fireworks"],["ring a bell","act_ring_bell"],["jump","j_boy_air"],["eat grapes","act_eat_grapes"],["make a wish","act_make_wish"],["count down","act_count_down"]];
/* clothes */
const CLOTH={hot:[["shorts","c_shorts"],["T-shirt","c_tshirt"],["sunglasses","c_sunglasses"],["cap","c_cap"],["sandals","c_sandals"],["sun cream","c_suncream"]],
  cold:[["coat","c_coat"],["hat","c_hat"],["scarf","c_scarf"],["gloves","c_gloves"],["boots","c_boots"],["umbrella","c_umbrella"]]};
const CL=Object.fromEntries([...CLOTH.hot,...CLOTH.cold]);
const NEEDP={shorts:"shorts","T-shirt":"a T-shirt",sunglasses:"sunglasses",cap:"a cap",sandals:"sandals","sun cream":"sun cream",coat:"a coat",hat:"a hat",scarf:"a scarf",gloves:"gloves",boots:"boots",umbrella:"an umbrella"};
const HOTC=[["Sydney","+20°"],["Rio","+30°"]],COLDC=[["Tokyo","+3°"],["Copenhagen","+2°"],["New York","0°"]];
/* gifts (beginners wishes) */
const GIFTS=[["a phone","g_phone"],["a bike","g_bike"],["a dog","g_dog"],["a cat","g_cat"],["a game console","g_console"],["headphones","g_headphones"],["a skateboard","g_skateboard"],["a guitar","g_guitar"],["a laptop","g_laptop"],["a camera","g_camera"],["new trainers","g_trainers"],["a watch","g_watch"],["a ball","g_ball"],["books","g_books"],["sweets","g_sweets"],["a trip","g_trip"]];
const RESL=["read more books","do more sport","learn a new language","eat healthy food","spend less time on my phone","help my parents","travel more","learn to cook","get up early","be kind to everyone"];
/* the seven cities */
const STOPS=[
{id:"Sydney",country:"AUSTRALIA",col:"#1f6fd1",br:"50%",ph:"c1_sydney",temp:"+20°C",wx:["sunglasses","gloves"],
 words:[["Opera House",20,58,C.pink],["Harbour Bridge",60,52,C.blue],["fireworks",55,15,C.green]],
 beg:"This is Sydney. People watch [fireworks] over the [Opera House] and the [Harbour Bridge].",
 adv:"Sydney is one of the first big cities to see the New Year. At midnight more than a million people watch the [fireworks] over the [Harbour Bridge] and the [Opera House]. The show lasts about twelve minutes.",
 q:["What's your name?","My name is Anna.","What's your name?"],
 food:["f_picnic","It's summer in Australia! Families have a picnic by the water and wait for the fireworks.","In Australia it's summer. Families have a picnic by the harbour and wait for the fireworks."],
 facts:[
  {beg:{t:"opt",q:"How many fireworks shows are there in Sydney on New Year's Eve?",o:["one","two","three"],a:1},adv:{t:"tf",q:"There are two fireworks shows in Sydney: at 9 p.m. for families with children and at midnight.",a:true},ans:"Two! At 9 p.m. for families with children — and at midnight."},
  {beg:{t:"opt",q:"How many people watch the fireworks?",o:["1,000","100,000","1,000,000"],a:2},adv:{t:"rng",q:"How many people watch the fireworks? Make a guess!",min:0,max:2000000,step:100000,a:1000000,tol:300000,fmt:"n"},ans:"More than a million people!"},
  {beg:{t:"opt",q:"How long is the midnight show?",o:["2 minutes","12 minutes","60 minutes"],a:1},adv:{t:"rng",q:"How long is the midnight show? Make a guess!",min:1,max:60,step:1,a:12,tol:3,fmt:"min"},ans:"About 12 minutes. Let's make our own fireworks!"}]},
{id:"Tokyo",country:"JAPAN",col:"#c8102e",br:"14px",ph:"c2_tokyo_bell",temp:"+3°C",wx:["coat","sandals"],
 words:[["temple",28,22,C.pink],["bell",76,48,C.blue],["queue",15,75,C.green]],
 beg:"This is a [temple] in Japan. On New Year's Eve the temple [bell] rings 108 times.",
 adv:"On New Year's Eve people in Japan go to Buddhist [temple]s and stand in a long [queue]. The big temple [bell] rings 108 times. Each ring sends away one bad thing from the old year, so people start the new year with a clean heart.",
 q:["How old are you?","I'm thirteen.","Where are you from?"],
 food:["f_soba","In Japan families eat long noodles — soba — for a long life.","On New Year's Eve Japanese families eat long noodles called soba. Long noodles mean a long life!"],
 facts:[
  {beg:{t:"opt",q:"When do New Year cards come in Japan?",o:["on 31 December","on 1 January","in March"],a:1},adv:{t:"tf",q:"In Japan people get their New Year cards in March.",a:false},ans:"On 1 January! The post brings all the New Year cards on the first morning of the year."},
  {beg:{t:"opt",q:"What do children get in Japan?",o:["money in envelopes","a dog","snow"],a:0},adv:{t:"opt",q:"Why do children in Japan love New Year?",o:["They get money in pretty envelopes.","They have no school for a month.","They get a new phone."],a:0},ans:"Children get money in pretty envelopes. It's called otoshidama."},
  {beg:{t:"opt",q:"How many times does the temple bell ring?",o:["8","108","1,000"],a:1},adv:{t:"hc",q:"How many times does the temple bell ring? Guess the number!",a:108},ans:"108 times! Let's ring the bell!"}]},
{id:"Copenhagen",country:"DENMARK",col:"#b0122b",br:"50%/40%",ph:"d1_chair_jump",temp:"+2°C",wx:["hat","cap"],
 words:[["chair",50,88,C.pink],["jump",48,30,C.blue],["family",65,40,C.green]],
 beg:"In Denmark the [family] stands on [chair]s. At midnight they [jump]!",
 adv:"In Denmark the whole [family] stands on [chair]s just before midnight. When the clock strikes twelve, they [jump] off together — they \"jump into the New Year\". Some people also smash old plates on their friends' doors: lots of broken plates mean lots of friends!",
 q:["Where are you from?","I'm from Russia.","Why are you here?"],
 food:["f_kransekage","In Denmark families eat a tall ring cake at midnight.","At midnight Danish families eat kransekage — a tall tower of sweet rings."],
 facts:[
  {beg:{t:"opt",q:"When does the King speak to the country on TV?",o:["at 6 p.m.","at midnight","in the morning"],a:0},adv:{t:"tf",q:"On New Year's Eve the King of Denmark speaks to the country on TV at 6 p.m.",a:true},ans:"At 6 p.m. Everybody watches the King on TV."},
  {beg:{t:"opt",q:"What do people break on their friends' doors?",o:["old plates","windows","eggs"],a:0},adv:{t:"tf",q:"Danish people smash old plates on their friends' doors.",a:true},ans:"Old plates! Lots of broken plates at your door mean lots of friends."},
  {beg:{t:"opt",q:"What do Danish people jump from at midnight?",o:["a chair","a table","a bed"],a:0,im:["j_chair","w_table","w_bed"]},adv:{t:"opt",q:"Why do Danish people jump off chairs at midnight?",o:["to jump into the New Year","to see the fireworks","because it's cold"],a:0},ans:"From a chair — they jump into the New Year! Let's jump too!"}]},
{id:"Madrid",country:"SPAIN",col:"#c47a00",br:"8px",ph:"c4_madrid",temp:"+4°C",wx:["scarf","shorts"],
 words:[["clock",54,28,C.pink],["grapes",56,88,C.blue],["square",30,62,C.green]],
 beg:"In Spain people eat 12 [grapes] at midnight — one grape on every chime of the [clock].",
 adv:"In Madrid thousands of people meet in the Puerta del Sol [square]. When the [clock] on the tower strikes twelve, they eat one grape on every chime: twelve [grapes] for twelve lucky months. It's not easy to eat them so fast!",
 q:["What can you do?","I can play football.","How long will you stay?"],
 food:["w_grapes","In Spain every family has 12 grapes ready for midnight.","In every Spanish home people get twelve grapes ready before midnight."],
 facts:[
  {beg:{t:"opt",q:"What is on the ground in this square?",o:["a sign: Kilometre Zero","a big tree","a pool"],a:0},adv:{t:"tf",q:"All roads in Spain are measured from a sign on the ground in Puerta del Sol.",a:true},ans:"A sign: Kilometre Zero. All roads in Spain start here!"},
  {beg:{t:"opt",q:"Who watches this clock at midnight?",o:["only Madrid","all of Spain, on TV","nobody"],a:1},adv:{t:"tf",q:"At midnight the whole of Spain watches this clock on TV.",a:true},ans:"All of Spain! People watch this clock on TV."},
  {beg:{t:"opt",q:"How many grapes do people eat?",o:["7","12","20"],a:1},adv:{t:"opt",q:"Why do people eat twelve grapes?",o:["for twelve lucky months","for twelve friends","because it's 12 o'clock"],a:0},ans:"Twelve grapes — for twelve lucky months! Let's eat them!"}]},
{id:"London",country:"UK",col:"#1b3d8f",br:"50%",ph:"c5_london",temp:"+6°C",wx:["umbrella","sun cream"],
 words:[["Big Ben",18,35,C.pink],["river",50,82,C.blue],["London Eye",73,40,C.green]],
 beg:"This is London. [Big Ben] rings at midnight, and there are fireworks over the [river].",
 adv:"In London people count down with [Big Ben]. When the great bell rings at midnight, fireworks start over the River Thames and the [London Eye]. Many people hold hands and sing an old Scottish song, \"Auld Lang Syne\". The fireworks shine on the [river].",
 q:["What do you like?","I like pizza.","What's in your bag?"],
 food:["f_shortbread","In Scotland people take shortbread to their friends after midnight.","In Scotland the first guest after midnight brings a gift — often shortbread — for good luck."],
 facts:[
  {beg:{t:"opt",q:"How many people watch the fireworks by the river?",o:["100","1,000","100,000"],a:2},adv:{t:"rng",q:"How many people watch the fireworks by the river? Make a guess!",min:0,max:300000,step:10000,a:100000,tol:30000,fmt:"n"},ans:"About 100,000 people — with tickets!"},
  {beg:{t:"opt",q:"What do people do after midnight?",o:["sing a song","go swimming","go to school"],a:0},adv:{t:"tf",q:"After midnight people sing an old Scottish song, \"Auld Lang Syne\".",a:true},ans:"They hold hands and sing \"Auld Lang Syne\"."},
  {beg:{t:"opt",q:"Big Ben is a…",o:["clock","bell","bus"],a:1,im:["w_clock","w_bell","s_bus"]},adv:{t:"opt",q:"Big Ben is…",o:["the clock","the great bell","the tower"],a:1,then:{q:"So what's the name of the tower?",o:["Elizabeth Tower","London Tower","Big Tower"],a:0}},ans:"Big Ben is the great bell inside the tower. The tower is called Elizabeth Tower. Let's count down with Big Ben!"}]},
{id:"Rio",country:"BRAZIL",col:"#13894a",br:"40% 10%",ph:"c6_rio",temp:"+30°C",wx:["T-shirt","coat"],
 words:[["white clothes",48,75,C.pink],["waves",66,92,C.blue],["flowers",88,85,C.green]],
 beg:"In Brazil people wear [white clothes]. They jump over seven [waves] and make wishes.",
 adv:"On New Year's Eve more than two million people come to Copacabana Beach. They wear [white clothes] for peace and good luck. At midnight they jump over seven [waves] and make a wish on every wave. Some people throw white [flowers] into the sea.",
 q:["Have you got a pet?","Yes, I have. I've got a dog. / No, I haven't.","Where are you going next?"],
 food:["f_lentils","In Brazil families eat lentils — for money in the new year!","Brazilian families eat lentils at midnight. Lentils look like little coins — for money in the new year!"],
 facts:[
  {beg:{t:"opt",q:"What season is it in Brazil on New Year's Eve?",o:["summer","winter"],a:0},adv:{t:"tf",q:"It's winter in Brazil on New Year's Eve.",a:false},ans:"Summer! It's about +30°C."},
  {beg:{t:"opt",q:"How many people come to the beach?",o:["2,000","200,000","2,000,000"],a:2},adv:{t:"rng",q:"How many people come to Copacabana Beach? Make a guess!",min:0,max:5000000,step:100000,a:2000000,tol:500000,fmt:"n"},ans:"More than two million people!"},
  {beg:{t:"opt",q:"What colour do people wear?",o:["white","red","black"],a:0,sw:["#ffffff","#e53935","#111111"],then:{q:"How many waves do they jump over?",o:["3","7","12"],a:1}},adv:{t:"opt",q:"Why do people wear white?",o:["for peace and good luck","because it's cold","for school"],a:0,then:{q:"How many waves do they jump over?",o:["3","7","12"],a:1}},ans:"White clothes — and seven waves! Let's jump!"}]},
{id:"New York",country:"USA",col:"#6b2bb0",br:"16px",ph:"c7_newyork",temp:"0°C",wx:["boots","sandals"],
 words:[["Times Square",35,45,C.pink],["ball",55,8,C.blue],["confetti",40,20,C.green]],
 beg:"In New York people watch a big [ball] in [Times Square]. It drops at midnight.",
 adv:"About a million people come to [Times Square] in New York. In the last sixty seconds of the year, a big glowing [ball] slowly goes down. When it reaches the bottom, everyone shouts \"Happy New Year!\" and lots of [confetti] falls from the sky. People have watched the ball drop since 1907.",
 q:["What's your favourite colour?","My favourite colour is blue.","What was your favourite city on this trip?"],
 food:["f_blackeyed","In the south of the USA families eat beans on 1 January — for good luck.","In the south of the USA families eat black-eyed peas on 1 January — for good luck in the new year."],
 facts:[
  {beg:{t:"opt",q:"How many crystal triangles are on the ball?",o:["26","268","2,688"],a:2},adv:{t:"rng",q:"How many crystal triangles are on the ball? Make a guess!",min:0,max:5000,step:50,a:2688,tol:400,fmt:"n"},ans:"2,688 crystal triangles!"},
  {beg:{t:"opt",q:"How much confetti falls on Times Square?",o:["1 kilo","1.4 tonnes","100 tonnes"],a:1},adv:{t:"tf",q:"About 1.4 tonnes of confetti falls on Times Square at midnight.",a:true},ans:"About 1.4 tonnes — that's 3,000 pounds of confetti!"},
  {beg:{t:"opt",q:"At midnight the ball goes…",o:["up","down"],a:1},adv:{t:"tl",q:"When was the first ball drop?",o:["1907","1957","2007"],a:0},ans:"The ball goes down — people have watched it since 1907. Let's count down!"}]}];
const HOL={"Sydney": ["fd_sydney_v1", [["h_santa_surf_v2", "Santa on a surfboard", "In Australia it's summer. Santa often comes in shorts — sometimes on a surfboard!", "Christmas in Australia is in summer, so Santa often wears shorts and sometimes even arrives on a surfboard. Children open presents on the morning of 25 December."], ["h_prawns", "Christmas on the beach", "Families have a barbecue and eat prawns on the beach.", "Many families don't eat a hot dinner. They have a barbecue with prawns on the beach or in the garden."], [null, "New Year's Eve", "On New Year's Eve families have a picnic by the water and watch the fireworks.", "On New Year's Eve families have a picnic by the harbour and wait for the fireworks."]]], "Tokyo": ["fd_tokyo_v1", [["h_chicken", "Christmas chicken", "At Christmas many Japanese families eat fried chicken from KFC!", "Christmas is not a big holiday in Japan, but many families order a bucket of fried chicken from KFC — some book it weeks before!"], ["h_kadomatsu", "Decorate the door", "For New Year people decorate their doors with bamboo and pine.", "For New Year people decorate their front doors with kadomatsu — bamboo and pine — to welcome good luck."], [null, "New Year's Eve", "On New Year's Eve families eat long noodles — soba — for a long life.", "On New Year's Eve Japanese families eat soba. Long noodles mean a long life!"]]], "Copenhagen": ["fd_copenhagen_v1", [["h_paper_heart", "Decorate the tree", "Danish families decorate the tree with paper hearts.", "Danish families make woven paper hearts and decorate the Christmas tree with them."], ["h_rice_pudding", "Find the almond", "At Christmas they eat rice pudding. Find the almond — get a present!", "At Christmas dinner there is rice pudding with one almond inside. The person who finds it gets a present — often a marzipan pig!"], [null, "Midnight cake", "At midnight families eat a tall ring cake.", "At midnight Danish families eat kransekage — a tall tower of sweet rings."]]], "Madrid": ["fd_madrid_v1", [["h_shoes_gifts", "Presents in shoes", "In Spain children get presents on 6 January. They put their shoes by the door.", "In Spain children get their main presents on 6 January from the Three Kings. The night before, they leave their shoes by the door."], ["h_roscon", "The Kings' cake", "Families eat a big ring cake. There is a little toy inside!", "On 6 January families eat roscón — a ring-shaped cake with a little toy hidden inside."], [null, "Twelve grapes", "On New Year's Eve every family gets twelve grapes ready.", "On New Year's Eve every Spanish family gets twelve grapes ready and watches the clock on TV."]]], "London": ["fd_london_v1", [["h_cracker_crown", "Crackers and crowns", "British families pull crackers and wear paper crowns at dinner.", "At Christmas dinner British families pull crackers. Inside there is a paper crown, a joke and a small toy."], ["h_mince_carrot", "For Santa", "Children leave a mince pie for Santa and a carrot for his reindeer.", "On Christmas Eve children leave a mince pie for Father Christmas and a carrot for his reindeer."], [null, "After midnight", "In Scotland people take shortbread to their friends after midnight.", "In Scotland the first guest after midnight brings a gift — often shortbread — for good luck."]]], "Rio": ["fd_rio_v1", [["h_papai_noel", "Papai Noel", "In Brazil Santa is called Papai Noel. It's hot, so he wears light clothes.", "In Brazil Santa is called Papai Noel. It's summer there, so he often wears light silk clothes."], ["h_cotton_tree", "Cotton snow", "People decorate trees with cotton — it looks like snow!", "There is no snow at Christmas, so people decorate artificial trees with cotton to look like snow."], [null, "Lucky lentils", "At midnight families eat lentils — for money in the new year!", "Brazilian families eat lentils at midnight. Lentils look like little coins — for money in the new year!"]]], "New York": ["fd_newyork_v1", [["h_milk_cookies", "Milk and cookies", "American children leave milk and cookies for Santa.", "On Christmas Eve American children leave milk and cookies for Santa Claus."], ["h_stockings", "Stockings", "They hang stockings. In the morning there are presents inside!", "They hang stockings by the fireplace, and in the morning the stockings are full of small presents."], [null, "Lucky beans", "In the south of the USA families eat beans on 1 January — for good luck.", "In the south of the USA families eat black-eyed peas on 1 January — for good luck in the new year."]]]};
STOPS.forEach(s=>{s.text=ADV?s.adv:s.beg;s.hol=HOL[s.id];});
const HOME="Moscow";
const EUROPE=["Moscow","Copenhagen","Madrid","London"];
const PCSEE={Sydney:["the Opera House","the Harbour Bridge","fireworks"],Tokyo:["a temple","a big bell","a long queue"],Copenhagen:["a family","chairs","fireworks"],Madrid:["a big clock","grapes","a square"],London:["Big Ben","the river","the London Eye"],Rio:["people in white","big waves","flowers"],"New York":["Times Square","a big ball","confetti"]};
const SHIPOK=[["Sydney","Tokyo"],["Rio","New York"]];
/* ship routes go through the ocean */
const OCEAN={"Sydney|Tokyo":[[160,-25],[165,-5]],"Rio|New York":[[-35,-20],[-28,2]]};
const VEH={plane:{img:"t_plane",top:false},ship:{img:"t_ship_top",top:true},train:{img:"t_train_top",top:true}};
const TRAILSTYLE={plane:{stroke:"#ffffff",w:3,dash:"10 9",glow:1},ship:{stroke:"#5fd3ff",w:3,dash:"2 7",glow:1},train:{stroke:"#ffb347",w:5,dash:"3 5",glow:0}};
function canGo(from,to,k){if(k==="plane")return true;
  if(k==="train")return EUROPE.includes(from)&&EUROPE.includes(to);
  return SHIPOK.some(p=>p.includes(from)&&p.includes(to));}
function whyNot(from,to,k){if(k==="train"){if(to==="Tokyo"||from==="Tokyo")return "Japan is an island — no train there!";return `There's an ocean — no train to ${to}!`;}
  if(from==="Madrid"||to==="Madrid")return "Madrid is not by the sea — no ship!";if(from==="Moscow")return `No sea route from Moscow to ${to}!`;
  return `It's too far by ship — midnight won't wait!`;}
/* who are the travellers */
let TRAV=1;const PEOPLE=[];/* [{name,fav}] */
const VISIT=[];/* visited city ids in order (leg k -> VISIT[k]) */
const LEG=[];/* LEG[k]={city,by,trail} */
const STAMPED=new Set();
const GEO={/* lon,lat of cities for ocean paths */Sydney:[151.2,-33.9],Tokyo:[139.7,35.7],Rio:[-43.2,-22.9],"New York":[-74,40.7]};
</script>
