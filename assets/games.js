const GAMES=[
 {id:'snake',title:'Snake',cat:'arcade',catLabel:'Arcade',color:'#6ac100',icon:'🐍',diff:'Easy',time:'2–5 min',desc:'Eat food, grow longer and survive as long as you can in the timeless arcade classic.',help:'Arrow keys / WASD / swipe buttons. Eat the red food. Avoid walls and your own tail.'},
 {id:'g2048',title:'2048',cat:'puzzle',catLabel:'Puzzle',color:'#1366ff',icon:'🔢',diff:'Hard',time:'5–15 min',desc:'Slide numbered tiles, merge matching numbers and try to reach the legendary 2048 tile.',help:'Arrow keys or WASD to slide tiles. Merge equal numbers. Game ends when no moves remain.'},
 {id:'digballs',title:'Dig Balls — Sort Puzzle',cat:'puzzle',catLabel:'Puzzle',color:'#92400e',icon:'⚪',diff:'Medium',time:'2–5 min',desc:'Dig tunnels through the soil and roll the silver and gold balls down into their matching cups.',help:'Drag on the soil to dig tunnels. Roll every silver ball into the silver cup and every gold ball into the gold cup — a ball in the wrong cup ends the level.'},
 {id:'neon-bay-city',title:'Neon Bay City',cat:'action',catLabel:'Action',color:'#d6336c',icon:'🌆',diff:'Medium',time:'3–8 min',desc:'Explore a neon beach city on foot or behind the wheel — hop into any parked car, cruise the sunset streets and grab every cash pickup you can find.',help:'Move with WASD / arrow keys or the buttons. Press E (or the 🚗 button) near a parked car to get in and drive; E again to get out. Collect the glowing $ pickups on foot or by car to raise your cash total.'},
 {id:'neon-rain-racing',title:'Neon Rain Racing',cat:'racing',catLabel:'Racing',color:'#7c3aed',icon:'🏎️',diff:'Medium',time:'2–5 min',desc:'Race a neon-lit car through a rainy cyberpunk city in full 3D — weave through traffic, overtake for bonus points and chase the highest score.',help:'Steer with ← → or A/D, accelerate with ↑/W, brake with ↓/S. On mobile use the touch buttons. Overtake traffic for +50 bonus — one crash ends the run.'},
 {id:'neon-ar-shooter',title:'Neon AR Shooter',cat:'action',catLabel:'Action',color:'#00b0ff',icon:'🤖',diff:'Medium',time:'2–5 min',desc:'Turn your phone camera into an AR battlefield — robot enemies invade your real room, aim the crosshair and blast them wave after wave.',help:'Tap ENABLE CAMERA to play in your real room, or play without camera. Aim with touch/mouse, tap FIRE or tap an enemy to shoot. Reload with the RELOAD button. Clear waves before time and health run out.'},
 {id:'memory',title:'Memory Match',cat:'brain',catLabel:'Brain',color:'#00a896',icon:'🧠',diff:'Medium',time:'2–4 min',desc:'Flip cards and find all 8 matching pairs in as few moves as you can.',help:'Tap a card to flip it. Match all 8 pairs. Fewer moves and faster time is better.'},
 {id:'breakout',title:'Breakout',cat:'arcade',catLabel:'Arcade',color:'#ff4d1c',icon:'🧱',diff:'Medium',time:'3–6 min',desc:'Move the paddle, bounce the ball and smash every brick. Don\'t let the ball fall.',help:'Mouse, finger drag, or ← → keys move the paddle. Clear all bricks to win. You have 3 lives.'},
 {id:'flappy',title:'Flappy Jump',cat:'arcade',catLabel:'Arcade',color:'#ffb800',icon:'🐦',diff:'Hard',time:'1–3 min',desc:'Tap to flap through the gaps. One tap too late and it\'s game over — how far can you go?',help:'Click, tap, or press Space to flap. Pass through pipe gaps to score.'},
 {id:'ttt',title:'Tic Tac Toe',cat:'classic',catLabel:'Classic',color:'#111827',icon:'❌',diff:'Easy',time:'1–2 min',desc:'Play X against the computer. Get three in a row before the computer blocks you.',help:'You are X. Tap any empty square. First to make 3 in a row wins.'},
 {id:'mine',title:'Minesweeper',cat:'puzzle',catLabel:'Puzzle',color:'#ff2e7e',icon:'💣',diff:'Hard',time:'5–10 min',desc:'Reveal safe squares and deduce where the 10 hidden mines are hiding.',help:'Click/tap to reveal — your first tap is always safe. Numbers show nearby mines. Use the Flag Mode button below the board to flag suspected mines. Avoid all 10 mines.'},
{id:'pong',title:'Pong Classic',cat:'arcade',catLabel:'Arcade',color:'#0ea5e9',icon:'🏓',diff:'Medium',time:'3–6 min',desc:'The original video game. Move your paddle, beat the computer — first to 7 wins.',help:'Move mouse / finger, or ↑ ↓ keys, to control the left paddle. First to 7 points wins.',eng:'pong'},
 {id:'whack',title:'Whack-a-Mole',cat:'arcade',catLabel:'Arcade',color:'#84cc16',icon:'🔨',diff:'Easy',time:'1 min',desc:'Moles pop up for 30 seconds — whack as many as you can.',help:'Click the mole as fast as you can. 30 seconds on the clock.',eng:'target',cfg:{icon:'🦫',speed:750,secs:30}},
 {id:'balloonpop',title:'Balloon Pop Party',cat:'arcade',catLabel:'Arcade',color:'#ec4899',icon:'🎈',diff:'Easy',time:'1 min',desc:'Pop balloons before they vanish — but never pop the bomb balloon.',help:'Click balloons to score. The 💣 balloon costs 2 points.',eng:'target',cfg:{icon:'🎈',bad:'💣',speed:650,secs:30}},
 {id:'zombietap',title:'Zombie Tap Defense',cat:'action',catLabel:'Action',color:'#365314',icon:'🧟',diff:'Medium',time:'1 min',desc:'Tap the zombies to defend your base. Do not tap the survivors!',help:'Click zombies to score. The 🧑 survivor costs 2 points.',eng:'target',cfg:{icon:'🧟',bad:'🧑',speed:700,secs:30}},
 {id:'duckhunt',title:'Duck Hunt',cat:'action',catLabel:'Action',color:'#0284c7',icon:'🦆',diff:'Medium',time:'1 min',desc:'Ducks flash across the range — tap them before they escape.',help:'Click each duck quickly. Faster ducks later in the round.',eng:'target',cfg:{icon:'🦆',speed:600,secs:30}},
 {id:'goalkeeper',title:'Goalkeeper Challenge',cat:'sports',catLabel:'Sports',color:'#16a34a',icon:'🧤',diff:'Medium',time:'1 min',desc:'Shots come at your goal — dive to the right square and save them.',help:'Click the square where the ⚽ appears to save it. 30 seconds.',eng:'target',cfg:{icon:'⚽',speed:800,secs:30}},
 {id:'fruittap',title:'Fruit Tap Rush',cat:'arcade',catLabel:'Arcade',color:'#f97316',icon:'🍓',diff:'Easy',time:'1 min',desc:'Tap the fruit, dodge the rotten one — a 30-second reflex rush.',help:'Click fruit to score. The 🤢 rotten fruit costs 2 points.',eng:'target',cfg:{icon:'🍓',bad:'🤢',speed:680,secs:30}},
 {id:'catchstars',title:'Catch the Stars',cat:'arcade',catLabel:'Arcade',color:'#7c3aed',icon:'⭐',diff:'Easy',time:'2–4 min',desc:'Slide your basket and catch falling stars. Miss three and it is over.',help:'Move with mouse, finger or arrow keys. Catch stars, avoid missing them — 3 misses ends the game.',eng:'catch',cfg:{icon:'⭐',basket:'🧺',rate:55,speed:2.4}},
 {id:'applecatch',title:'Apple Harvest',cat:'arcade',catLabel:'Arcade',color:'#dc2626',icon:'🍎',diff:'Medium',time:'2–4 min',desc:'Harvest falling apples in your crate — faster than Catch the Stars.',help:'Move with mouse, finger or arrow keys. Catch apples; 3 misses ends the harvest.',eng:'catch',cfg:{icon:'🍎',basket:'🧺',rate:46,speed:3}},
 {id:'coincatch',title:'Coin Catcher',cat:'action',catLabel:'Action',color:'#b45309',icon:'🪙',diff:'Medium',time:'2–4 min',desc:'Catch gold coins in your chest — but bombs cost you a life.',help:'Move with mouse, finger or arrow keys. Coins score; 💣 bombs and missed coins cost lives.',eng:'catch',cfg:{icon:'🪙',bad:'💣',basket:'💰',rate:48,speed:2.8}},
 {id:'heli',title:'Helicopter Rescue',cat:'action',catLabel:'Action',color:'#0369a1',icon:'🚁',diff:'Medium',time:'2–4 min',desc:'Pilot under falling supplies and catch them in the rescue net.',help:'Move with mouse, finger or arrow keys. Catch supply crates; 3 misses ends the rescue.',eng:'catch',cfg:{icon:'📦',basket:'🚁',rate:50,speed:2.7}},
 {id:'asteroid',title:'Asteroid Dodge',cat:'action',catLabel:'Action',color:'#334155',icon:'☄️',diff:'Hard',time:'2–5 min',desc:'Weave your ship through an asteroid field. How long can you survive?',help:'Arrow keys or on-screen buttons move your ship in all directions. Avoid every asteroid.',eng:'dodge',cfg:{icon:'🚀',obs:'☄️',rate:38,speed:3.2}},
 {id:'meteor',title:'Meteor Shower',cat:'action',catLabel:'Action',color:'#7f1d1d',icon:'🌠',diff:'Hard',time:'2–5 min',desc:'A denser, faster asteroid field for expert pilots.',help:'Arrow keys or buttons move your UFO. Survive the shower as long as you can.',eng:'dodge',cfg:{icon:'🛸',obs:'🔥',rate:30,speed:3.8}},
 {id:'submarine',title:'Submarine Dive',cat:'action',catLabel:'Action',color:'#0e7490',icon:'🐠',diff:'Medium',time:'2–5 min',desc:'Dodge mines and rocks on the ocean floor in your little submarine.',help:'Arrow keys or buttons move in all directions. Avoid the mines.',eng:'dodge',cfg:{icon:'🛥️',obs:'💣',rate:42,speed:2.7,bg:'#082f49'}},
 {id:'spaceshoot',title:'Space Shooter',cat:'action',catLabel:'Action',color:'#4c1d95',icon:'👾',diff:'Medium',time:'2–5 min',desc:'Blast waves of invaders before they break through your line.',help:'Arrow keys move, Space or click fires. Do not let invaders land — you have 3 hull points.',eng:'shooter'},
 {id:'dinorun',title:'Dino Runner',cat:'arcade',catLabel:'Arcade',color:'#a16207',icon:'🦖',diff:'Medium',time:'1–3 min',desc:'Jump the cacti and run as far as your little legs can carry you.',help:'Space, ↑, tap, or the Jump button. One hit ends the run.',eng:'jump',cfg:{icon:'🦖',obs:'🌵',speed:4.4,rate:105}},
 {id:'frogjump',title:'Frog Leap',cat:'arcade',catLabel:'Arcade',color:'#15803d',icon:'🐸',diff:'Medium',time:'1–3 min',desc:'A higher, floatier jump — hop over every log on the pond path.',help:'Space, ↑, tap, or the Jump button to leap the logs.',eng:'jump',cfg:{icon:'🐸',obs:'🪵',speed:4,grav:0.6,jump:14.5,rate:115,bg:'#dcfce7'}},
 {id:'cardodge',title:'Traffic Racer',cat:'racing',catLabel:'Racing',color:'#b91c1c',icon:'🚗',diff:'Medium',time:'2–5 min',desc:'Switch lanes, dodge traffic and rack up the metres.',help:'← → keys, tap left/right of the road, or the buttons to change lane. Avoid other cars.',eng:'race',cfg:{icon:'🏎️',obs:'🚙',speed:3.2,rate:52}},
 {id:'bikerush',title:'Bike Rush',cat:'racing',catLabel:'Racing',color:'#c2410c',icon:'🏍️',diff:'Hard',time:'2–5 min',desc:'Faster traffic, tighter gaps — a racer for quick thumbs.',help:'← → keys or taps to change lane. Avoid the trucks.',eng:'race',cfg:{icon:'🏍️',obs:'🚚',speed:4.2,rate:44}},
 {id:'boatrace',title:'Boat Slalom',cat:'racing',catLabel:'Racing',color:'#0e7490',icon:'⛵',diff:'Easy',time:'2–5 min',desc:'A gentler race — steer your boat between the buoys and rocks.',help:'← → keys or taps to change lane. Avoid the rocks.',eng:'race',cfg:{icon:'⛵',obs:'🪨',speed:2.6,rate:58}},
 {id:'f1dash',title:'Formula Dash',cat:'racing',catLabel:'Racing',color:'#991b1b',icon:'🏁',diff:'Hard',time:'2–5 min',desc:'Top-speed lane racing. Blink and you crash.',help:'← → keys or taps to change lane at full speed. Avoid rival cars.',eng:'race',cfg:{icon:'🏎️',obs:'🚗',speed:5,rate:40}},
 {id:'horserace',title:'Horse Gallop',cat:'racing',catLabel:'Racing',color:'#92400e',icon:'🐎',diff:'Medium',time:'2–5 min',desc:'Gallop down the track and dodge the hay bales and fences.',help:'← → keys or taps to change lane. Avoid the obstacles.',eng:'race',cfg:{icon:'🐎',obs:'🌾',speed:3.4,rate:50}},
 {id:'penalty',title:'Penalty Shootout',cat:'sports',catLabel:'Sports',color:'#15803d',icon:'⚽',diff:'Easy',time:'2 min',desc:'Five penalties against the computer keeper. Pick your corner wisely.',help:'Click a target zone to shoot. The keeper dives to a random zone — outsmart him 5 times.',eng:'penalty'},
 {id:'basketball',title:'Basketball Shot',cat:'sports',catLabel:'Sports',color:'#ea580c',icon:'🏀',diff:'Medium',time:'2–3 min',desc:'Stop the power bar in the sweet spot to sink each shot.',help:'Press Stop when the marker is inside the green zone. Closer to the middle = more points. 5 shots.',eng:'timing',cfg:{icon:'🏀',zone:[44,56],speed:1.3,btn:'🏀 Shoot!',zoneLabel:'SWISH ZONE'}},
 {id:'archery',title:'Archery Target',cat:'sports',catLabel:'Sports',color:'#166534',icon:'🏹',diff:'Medium',time:'2–3 min',desc:'Five arrows, one moving aim — land them all in the gold.',help:'Press Stop when the aim crosses the gold zone. 5 arrows.',eng:'timing',cfg:{icon:'🏹',zone:[45,55],speed:1.5,btn:'🏹 Release!',zoneLabel:'GOLD'}},
 {id:'bowling',title:'Bowling Alley',cat:'sports',catLabel:'Sports',color:'#1d4ed8',icon:'🎳',diff:'Medium',time:'2–3 min',desc:'Line up the perfect throw and knock the pins down.',help:'Press Stop inside the green zone for a strike line. 5 throws.',eng:'timing',cfg:{icon:'🎳',zone:[40,60],speed:1.2,btn:'🎳 Bowl!',zoneLabel:'STRIKE LINE'}},
 {id:'golf',title:'Mini Golf Putt',cat:'sports',catLabel:'Sports',color:'#16a34a',icon:'⛳',diff:'Easy',time:'2–3 min',desc:'Judge the power just right — too soft or too hard and you miss the hole.',help:'Press Stop inside the green zone for the perfect putt power. 5 putts.',eng:'timing',cfg:{icon:'⛳',zone:[38,62],speed:0.9,btn:'⛳ Putt!',zoneLabel:'PERFECT POWER'}},
 {id:'cricket',title:'Cricket Timing Shot',cat:'sports',catLabel:'Sports',color:'#065f46',icon:'🏏',diff:'Medium',time:'2–3 min',desc:'Time your swing as the marker sweeps — sweet-spot hits score big.',help:'Press Stop inside the green zone to time the shot. 5 balls.',eng:'timing',cfg:{icon:'🏏',zone:[43,57],speed:1.6,btn:'🏏 Swing!',zoneLabel:'SWEET SPOT'}},
 {id:'darts',title:'Darts Master',cat:'sports',catLabel:'Sports',color:'#9f1239',icon:'🎯',diff:'Hard',time:'2–3 min',desc:'A tiny bullseye zone and a fast-moving aim. Five darts — good luck.',help:'Press Stop inside the small green zone to hit the bull. 5 darts.',eng:'timing',cfg:{icon:'🎯',zone:[47,53],speed:1.7,btn:'🎯 Throw!',zoneLabel:'BULL'}},
 {id:'sniper',title:'Sniper Timing',cat:'action',catLabel:'Action',color:'#3f3f46',icon:'🎯',diff:'Hard',time:'2–3 min',desc:'Hold your nerve and stop the drifting scope dead on target.',help:'Press Stop inside the small zone. 5 shots, faster scope than Darts.',eng:'timing',cfg:{icon:'🔭',zone:[46,54],speed:2,btn:'🔭 Fire!',zoneLabel:'TARGET'}},
 {id:'reaction',title:'Reaction Test',cat:'brain',catLabel:'Brain',color:'#0d9488',icon:'⚡',diff:'Easy',time:'1–2 min',desc:'Wait for green, then tap as fast as humanly possible. Measures real milliseconds.',help:'Tap to arm, wait for the pad to turn green, then tap instantly. Early taps restart the wait.',eng:'reaction'},
 {id:'boxing',title:'Boxing Reflex',cat:'sports',catLabel:'Sports',color:'#b45309',icon:'🥊',diff:'Easy',time:'1–2 min',desc:'A reaction test with a boxer twist — strike the pad the instant it flashes.',help:'Tap to start, wait for green, then strike fast. Measures your reflex time.',eng:'reaction'},
 {id:'cookie',title:'Cookie Clicker',cat:'arcade',catLabel:'Arcade',color:'#b45309',icon:'🍪',diff:'Easy',time:'Open-ended',desc:'Click the cookie, buy upgrades and auto-bakers, and watch the numbers fly.',help:'Click the cookie to earn. Spend cookies on stronger clicks and auto-bakers.',eng:'clicker',cfg:{icon:'🍪',label:'Cookies'}},
 {id:'miner',title:'Diamond Miner',cat:'arcade',catLabel:'Arcade',color:'#0891b2',icon:'💎',diff:'Easy',time:'Open-ended',desc:'Mine diamonds click by click, then hire drills to dig for you.',help:'Click the gem to mine. Buy upgrades and auto-drills with your diamonds.',eng:'clicker',cfg:{icon:'💎',label:'Diamonds'}},
 {id:'simon',title:'Simon Colors',cat:'brain',catLabel:'Brain',color:'#7c3aed',icon:'🎨',diff:'Medium',time:'2–5 min',desc:'Watch the colour sequence grow, then repeat it from memory.',help:'Press Start, watch the pads flash, then tap them back in the same order.',eng:'simon'},
 {id:'simonpro',title:'Simon Pro — 6 Pads',cat:'brain',catLabel:'Brain',color:'#581c87',icon:'🌈',diff:'Hard',time:'3–6 min',desc:'Six pads, longer sequences — the memory master version of Simon.',help:'Press Start, watch carefully, then repeat the sequence on six pads.',eng:'simon',cfg:{pads:['🟥','🟦','🟩','🟨','🟪','🟧']}},
 {id:'bombdefuse',title:'Bomb Defuse Sequence',cat:'action',catLabel:'Action',color:'#7f1d1d',icon:'💣',diff:'Hard',time:'2–5 min',desc:'Memorise the flashing wire order and repeat it to defuse the bomb.',help:'Watch the numbered sequence flash, then tap the pads in the same order.',eng:'simon',cfg:{pads:['1️⃣','2️⃣','3️⃣','4️⃣']}},
 {id:'memanimals',title:'Memory Animals',cat:'brain',catLabel:'Brain',color:'#059669',icon:'🦁',diff:'Easy',time:'2–4 min',desc:'Find all 8 animal pairs hiding under the cards.',help:'Tap cards to flip them and match all 8 animal pairs.',eng:'memgrid',cfg:{items:['🦁','🐼','🦊','🐸','🦉','🐙','🦋','🐢'],cols:4}},
 {id:'memspace',title:'Memory Space — 12 Pairs',cat:'brain',catLabel:'Brain',color:'#312e81',icon:'🚀',diff:'Hard',time:'4–7 min',desc:'A bigger 24-card board with 12 space pairs to find.',help:'Tap cards to flip them and match all 12 space pairs.',eng:'memgrid',cfg:{items:['🚀','🪐','⭐','🌙','☄️','🛸','👽','🔭','🌍','☀️','🌌','🛰️'],cols:6}},
 {id:'memfood',title:'Memory Food',cat:'brain',catLabel:'Brain',color:'#ea580c',icon:'🍔',diff:'Easy',time:'2–4 min',desc:'Match 8 tasty pairs — burgers, pizza, sushi and more.',help:'Tap cards to flip them and match all 8 food pairs.',eng:'memgrid',cfg:{items:['🍔','🍕','🍣','🌮','🍩','🍦','🥑','🍿'],cols:4}},
 {id:'memsport',title:'Memory Sports',cat:'brain',catLabel:'Brain',color:'#0369a1',icon:'🏆',diff:'Medium',time:'2–4 min',desc:'Eight sports pairs to match, from football to archery.',help:'Tap cards to flip them and match all 8 sports pairs.',eng:'memgrid',cfg:{items:['⚽','🏀','🎾','🏏','🥊','🏹','🚴','🏊'],cols:4}},
 {id:'memocean',title:'Memory Ocean',cat:'brain',catLabel:'Brain',color:'#0e7490',icon:'🐠',diff:'Easy',time:'2–4 min',desc:'Match the sea creatures hiding under the waves.',help:'Tap cards to flip them and match all 8 ocean pairs.',eng:'memgrid',cfg:{items:['🐠','🐙','🦈','🐬','🦀','🐳','🦑','🐡'],cols:4}},
 {id:'memnum',title:'Memory Numbers',cat:'brain',catLabel:'Brain',color:'#334155',icon:'🔟',diff:'Medium',time:'2–4 min',desc:'Number pairs instead of pictures — a sterner memory test.',help:'Tap cards to flip them and match all 8 number pairs.',eng:'memgrid',cfg:{items:['11','22','33','44','55','66','77','88'],cols:4}},
 {id:'mathadd',title:'Math Sprint: Addition',cat:'brain',catLabel:'Brain',color:'#2563eb',icon:'➕',diff:'Easy',time:'2–3 min',desc:'Ten quick addition questions against your own speed and accuracy.',help:'Read each question and click the correct answer. 10 questions.',eng:'quiz',cfg:{q:[['What is 27 + 48?',['65','75','85','72'],1],['What is 136 + 289?',['415','425','435','405'],1],['What is 59 + 67?',['116','126','136','122'],1],['What is 450 + 378?',['818','828','838','808'],1],['What is 93 + 58?',['141','151','161','131'],1],['What is 204 + 197?',['391','401','411','381'],1],['What is 76 + 85?',['151','161','171','141'],1],['What is 999 + 1?',['1000','990','1001','999'],0],['What is 345 + 456?',['791','801','811','781'],1],['What is 18 + 24 + 30?',['62','72','82','70'],1]]}},
 {id:'mathmul',title:'Math Sprint: Multiplication',cat:'brain',catLabel:'Brain',color:'#7c3aed',icon:'✖️',diff:'Medium',time:'2–3 min',desc:'Ten multiplication questions — tables knowledge put to the test.',help:'Read each question and click the correct product. 10 questions.',eng:'quiz',cfg:{q:[['What is 7 × 8?',['54','56','64','48'],1],['What is 12 × 6?',['66','72','84','60'],1],['What is 9 × 9?',['81','72','99','90'],0],['What is 15 × 4?',['45','50','60','70'],2],['What is 23 × 3?',['69','63','79','66'],0],['What is 11 × 11?',['111','121','131','101'],1],['What is 8 × 125?',['800','900','1000','925'],2],['What is 14 × 5?',['60','70','75','80'],1],['What is 19 × 2?',['36','38','42','28'],1],['What is 25 × 16?',['350','375','400','425'],2]]}},
 {id:'capitals',title:'World Capitals Quiz',cat:'brain',catLabel:'Brain',color:'#0369a1',icon:'🌍',diff:'Medium',time:'2–3 min',desc:'From Paris to Canberra — how many world capitals do you know?',help:'Pick the capital city for each country. 10 questions.',eng:'quiz',cfg:{q:[['Capital of Japan?',['Seoul','Tokyo','Beijing','Bangkok'],1],['Capital of Australia?',['Sydney','Melbourne','Canberra','Perth'],2],['Capital of Canada?',['Toronto','Ottawa','Vancouver','Montreal'],1],['Capital of Brazil?',['Rio de Janeiro','São Paulo','Brasília','Salvador'],2],['Capital of Egypt?',['Cairo','Alexandria','Giza','Luxor'],0],['Capital of Germany?',['Munich','Hamburg','Berlin','Frankfurt'],2],['Capital of Pakistan?',['Karachi','Lahore','Islamabad','Peshawar'],2],['Capital of Spain?',['Barcelona','Madrid','Seville','Valencia'],1],['Capital of Turkey?',['Istanbul','Ankara','Izmir','Antalya'],1],['Capital of Kenya?',['Mombasa','Nairobi','Kisumu','Nakuru'],1]]}},
 {id:'flags',title:'Flag Quiz',cat:'brain',catLabel:'Brain',color:'#dc2626',icon:'🚩',diff:'Easy',time:'2–3 min',desc:'Recognise the country from its flag emoji.',help:'Look at the flag and pick the right country. 10 questions.',eng:'quiz',cfg:{q:[['🇵🇰 is the flag of…',['India','Pakistan','Bangladesh','Turkey'],1],['🇬🇧 is the flag of…',['USA','Australia','United Kingdom','Canada'],2],['🇯🇵 is the flag of…',['China','Japan','South Korea','Vietnam'],1],['🇫🇷 is the flag of…',['Italy','France','Belgium','Netherlands'],1],['🇧🇷 is the flag of…',['Argentina','Mexico','Brazil','Chile'],2],['🇨🇦 is the flag of…',['Canada','USA','Denmark','Austria'],0],['🇹🇷 is the flag of…',['Greece','Turkey','Tunisia','Algeria'],1],['🇮🇳 is the flag of…',['Pakistan','Nepal','India','Sri Lanka'],2],['🇩🇪 is the flag of…',['Germany','Belgium','Austria','Poland'],0],['🇸🇦 is the flag of…',['UAE','Qatar','Oman','Saudi Arabia'],3]]}},
 {id:'animalquiz',title:'Animal Quiz',cat:'brain',catLabel:'Brain',color:'#15803d',icon:'🦒',diff:'Easy',time:'2–3 min',desc:'Fastest land animal? Largest mammal? Test your animal knowledge.',help:'Pick the correct answer for each animal question. 10 questions.',eng:'quiz',cfg:{q:[['Fastest land animal?',['Lion','Cheetah','Horse','Gazelle'],1],['Largest land animal?',['Hippo','African elephant','Giraffe','Rhino'],1],['Which animal sleeps standing up?',['Cow','Horse','Pig','Goat'],1],['A baby frog is called a…',['Cub','Pup','Tadpole','Kit'],2],['Which bird cannot fly but swims?',['Ostrich','Penguin','Kiwi','Emu'],1],['How many legs does a spider have?',['6','8','10','12'],1],['Which animal is called the ship of the desert?',['Horse','Camel','Donkey','Llama'],1],['The only mammal that can fly is the…',['Bat','Squirrel','Owl','Bee'],0],['A group of wolves is a…',['Herd','Flock','Pack','Swarm'],2],['Which sea animal has 8 arms?',['Squid','Octopus','Starfish','Jellyfish'],1]]}},
 {id:'science',title:'Science Quiz',cat:'brain',catLabel:'Brain',color:'#0f766e',icon:'🔬',diff:'Medium',time:'2–3 min',desc:'Planets, water, gravity and gases — everyday science questions.',help:'Pick the correct answer for each science question. 10 questions.',eng:'quiz',cfg:{q:[['Chemical symbol for water?',['O2','CO2','H2O','H2'],2],['Planet closest to the Sun?',['Venus','Mercury','Mars','Earth'],1],['Gas that plants absorb?',['Oxygen','Nitrogen','Carbon dioxide','Helium'],2],['How many bones in an adult human?',['186','206','226','250'],1],['Force that pulls objects to Earth?',['Magnetism','Friction','Gravity','Inertia'],2],['Hottest planet in our solar system?',['Mars','Mercury','Venus','Jupiter'],2],['What do bees produce?',['Milk','Silk','Honey','Wax only'],2],['Unit of force is the…',['Joule','Newton','Watt','Pascal'],1],['Ice is water in which state?',['Gas','Liquid','Solid','Plasma'],2],['Which organ pumps blood?',['Liver','Brain','Heart','Lung'],2]]}},
 {id:'gk',title:'General Knowledge Quiz',cat:'brain',catLabel:'Brain',color:'#9333ea',icon:'🧩',diff:'Medium',time:'2–3 min',desc:'A mixed bag — history, sports, geography and everyday facts.',help:'Pick the correct answer. 10 mixed questions.',eng:'quiz',cfg:{q:[['How many continents are there?',['5','6','7','8'],2],['Who painted the Mona Lisa?',['Van Gogh','Picasso','Da Vinci','Rembrandt'],2],['Largest ocean on Earth?',['Atlantic','Indian','Arctic','Pacific'],3],['How many players in a football team on the pitch?',['9','10','11','12'],2],['First month of the year?',['December','January','March','June'],1],['Currency of Japan?',['Won','Yuan','Yen','Ringgit'],2],['Tallest mountain on Earth?',['K2','Everest','Kilimanjaro','Denali'],1],['How many sides does a hexagon have?',['5','6','7','8'],1],['Which language is most spoken worldwide by native speakers?',['English','Hindi','Spanish','Mandarin Chinese'],3],['Freezing point of water is…',['0°C','10°C','-10°C','32°C'],0]]}},
 {id:'sportsquiz',title:'Sports Quiz',cat:'sports',catLabel:'Sports',color:'#0369a1',icon:'🏅',diff:'Medium',time:'2–3 min',desc:'Football, cricket, the Olympics and more sporting knowledge.',help:'Pick the correct answer for each sports question. 10 questions.',eng:'quiz',cfg:{q:[['How long is a football match (regular time)?',['80 min','90 min','100 min','120 min'],1],['In cricket, a score of 100 by a batter is a…',['Half-century','Century','Duck','Sixer'],1],['Olympic rings count?',['4','5','6','7'],1],['In tennis, zero points is called…',['Love','Duck','Nil','Ace'],0],['Basketball hoop height is…',['2.5 m','3.05 m','3.5 m','2.8 m'],1],['Which country invented chess (earliest form)?',['China','India','Persia','Egypt'],1],['A marathon is about…',['26 km','32 km','42 km','50 km'],2],['In golf, one under par is a…',['Bogey','Birdie','Eagle','Albatross'],1],['Boxing ring shape?',['Circle','Square','Triangle','Hexagon'],1],['World Cup football is held every…',['2 years','3 years','4 years','5 years'],2]]}},
 {id:'vocab',title:'Vocabulary Quiz',cat:'word',catLabel:'Word',color:'#7c2d12',icon:'📖',diff:'Medium',time:'2–3 min',desc:'What does "rapid" mean? Sharpen your English word power.',help:'Pick the word with the closest meaning. 8 questions.',eng:'quiz',cfg:{q:[['"Rapid" means…',['Slow','Fast','Quiet','Weak'],1],['"Ancient" means…',['New','Very old','Broken','Shiny'],1],['"Generous" means…',['Selfish','Giving freely','Angry','Careful'],1],['"Brave" means…',['Afraid','Courageous','Lazy','Proud'],1],['Opposite of "ancient"?',['Old','Modern','Antique','Historic'],1],['"Tiny" means…',['Huge','Very small','Loud','Heavy'],1],['"Victory" means…',['Defeat','Win','Journey','Battle'],1],['Opposite of "brave"?',['Bold','Cowardly','Strong','Calm'],1]]}},
 {id:'spelling',title:'Spelling Bee',cat:'word',catLabel:'Word',color:'#9a3412',icon:'🐝',diff:'Medium',time:'2–3 min',desc:'Pick the correctly spelled word — harder than it looks.',help:'Choose the correctly spelled option. 8 questions.',eng:'quiz',cfg:{q:[['Which spelling is correct?',['Occured','Occurred','Ocurred','Occurrred'],1],['Which spelling is correct?',['Necesary','Neccessary','Necessary','Necessery'],2],['Which spelling is correct?',['Accomodate','Accommodate','Acommodate','Accommmodate'],1],['Which spelling is correct?',['Seperate','Separate','Seprate','Seperatte'],1],['Which spelling is correct?',['Goverment','Government','Governence','Govermant'],1],['Which spelling is correct?',['Tommorrow','Tomorrow','Tommorow','Toomorrow'],1],['Which spelling is correct?',['Definitely','Definately','Definitly','Defenitely'],0],['Which spelling is correct?',['Enviroment','Envirnoment','Environment','Environmant'],2]]}},
 {id:'sayings',title:'Complete the Saying',cat:'word',catLabel:'Word',color:'#713f12',icon:'💬',diff:'Easy',time:'2–3 min',desc:'Finish the famous proverbs and sayings.',help:'Pick the correct ending for each saying. 8 questions.',eng:'quiz',cfg:{q:[['"Actions speak louder than…"',['words','music','silence','thoughts'],0],['"Practice makes…"',['perfect','problems','prizes','peace'],0],['"A stitch in time saves…"',['seven','eight','nine','ten'],2],['"Honesty is the best…"',['policy','answer','habit','choice'],0],['"Too many cooks spoil the…"',['soup','broth','meal','kitchen'],1],['"When in Rome, do as the…"',['tourists do','Romans do','kings do','locals say'],1],['"Better late than…"',['early','never','sorry','always'],1],['"The early bird catches the…"',['fish','train','worm','bus'],2]]}},
 {id:'anagram',title:'Word Scramble',cat:'word',catLabel:'Word',color:'#be185d',icon:'🔤',diff:'Medium',time:'3–5 min',desc:'Unscramble the jumbled letters into real English words.',help:'Look at the scrambled letters and type the real word, then press Check.',eng:'anagram',cfg:{words:['PLANET','GARDEN','WINDOW','ORANGE','BRIDGE','SILVER','TIGER','SCHOOL','FRIEND','MARKET']}},
 {id:'anagramfood',title:'Food Scramble',cat:'word',catLabel:'Word',color:'#c2410c',icon:'🍕',diff:'Easy',time:'3–5 min',desc:'Every scrambled word is something you can eat or drink.',help:'Unscramble each food word and type it, then press Check.',eng:'anagram',cfg:{words:['BANANA','CHEESE','CARROT','COFFEE','MUFFIN','SALMON','PAPAYA','WALNUT','YOGURT','LEMON']}},
 {id:'anagramgeo',title:'Geography Scramble',cat:'word',catLabel:'Word',color:'#0f766e',icon:'🗺️',diff:'Medium',time:'3–5 min',desc:'Countries and places, all scrambled up.',help:'Unscramble each place name and type it, then press Check.',eng:'anagram',cfg:{words:['FRANCE','BRAZIL','CANADA','EGYPT','TURKEY','NORWAY','MEXICO','JAPAN','SPAIN','INDIA']}},
 {id:'hangman',title:'Hangman: Animals',cat:'word',catLabel:'Word',color:'#44403c',icon:'🐘',diff:'Medium',time:'2–4 min',desc:'Guess the animal letter by letter before your 6 lives run out.',help:'Tap letters to guess the hidden animal. Wrong letters cost a life — you have 6.',eng:'hangman',cfg:{words:['ELEPHANT','GIRAFFE','PENGUIN','DOLPHIN','OCTOPUS','CHEETAH','RACCOON','BUFFALO']}},
 {id:'hangcountry',title:'Hangman: Countries',cat:'word',catLabel:'Word',color:'#57534e',icon:'🌏',diff:'Hard',time:'2–4 min',desc:'Guess the country before your lives run out.',help:'Tap letters to guess the hidden country. Wrong letters cost a life — you have 6.',eng:'hangman',cfg:{words:['PAKISTAN','AUSTRALIA','GERMANY','ARGENTINA','THAILAND','PORTUGAL','ETHIOPIA','COLOMBIA']}},
 {id:'typing',title:'Typing Sprint',cat:'word',catLabel:'Word',color:'#1e40af',icon:'⌨️',diff:'Medium',time:'1–3 min',desc:'Type the sentence perfectly and get your real words-per-minute score.',help:'Type the sentence exactly as shown. Your WPM is calculated when you finish.',eng:'typing',cfg:{texts:['The quick brown fox jumps over the lazy dog near the river bank.','Practice every day and your typing speed will grow faster than you expect.','A journey of a thousand miles begins with a single step forward.','Good games are easy to learn and hard to master completely.']}},
 {id:'wordle',title:'Word Guess — 5 Letters',cat:'word',catLabel:'Word',color:'#166534',icon:'🟩',diff:'Medium',time:'2–4 min',desc:'Guess the hidden 5-letter word in 6 tries with colour clues.',help:'Type a 5-letter word and press Guess. Green = right letter, right place. Yellow = right letter, wrong place.',eng:'wordle',cfg:{words:['APPLE','BRAVE','CHAIR','DREAM','EAGLE','FLAME','GRAPE','HOUSE','LIGHT','MUSIC','PLANT','RIVER','STONE','TIGER','WATER','SMILE','BEACH','CLOUD','PIZZA','TRAIN']}},
 {id:'seqnum',title:'Number Sequences',cat:'brain',catLabel:'Brain',color:'#155e75',icon:'🔢',diff:'Medium',time:'2–4 min',desc:'Spot the pattern and find the next number in each sequence.',help:'Work out the pattern and pick the next number.',eng:'seq',cfg:{q:[['2, 4, 8, 16, … ?',['20','24','32','64'],2],['1, 1, 2, 3, 5, 8, … ?',['11','12','13','15'],2],['100, 90, 81, 73, … ?',['66','65','64','60'],0],['3, 6, 11, 18, 27, … ?',['36','38','40','35'],1],['1, 4, 9, 16, 25, … ?',['30','32','36','49'],2],['5, 10, 20, 40, … ?',['50','60','80','100'],2],['81, 27, 9, 3, … ?',['1','2','0','6'],0],['2, 3, 5, 7, 11, … ?',['12','13','15','17'],1]]}},
 {id:'evenodd',title:'Even or Odd Rush',cat:'brain',catLabel:'Brain',color:'#0e7490',icon:'⚖️',diff:'Easy',time:'1 min',desc:'Numbers flash up — tap Even or Odd as fast as you can for 30 seconds.',help:'Tap Even or Odd for each number. Correct +1, wrong −1. 30 seconds.',eng:'reflex',cfg:{secs:30,gen:()=>{const n=2+Math.floor(Math.random()*98);return{q:''+n,opts:['Even','Odd'],a:n%2===0?0:1};}}},
 {id:'tfmath',title:'True or False Math',cat:'brain',catLabel:'Brain',color:'#7e22ce',icon:'✔️',diff:'Medium',time:'1 min',desc:'Equations appear — some are wrong. Judge each one in 30 seconds.',help:'Tap True if the equation is correct, False if not. Correct +1, wrong −1.',eng:'reflex',cfg:{secs:30,gen:()=>{const a=2+Math.floor(Math.random()*12),b=2+Math.floor(Math.random()*12);const real=a+b;const show=Math.random()<0.5?real:real+(Math.random()<0.5?1:-1)*(1+Math.floor(Math.random()*3));return{q:a+' + '+b+' = '+show,opts:['True','False'],a:show===real?0:1};}}},
 {id:'primehunt',title:'Prime Hunt',cat:'brain',catLabel:'Brain',color:'#86198f',icon:'🎯',diff:'Hard',time:'1 min',desc:'Is it prime or not? Decide fast — the clock only gives you 30 seconds.',help:'Tap Prime if the number has exactly two divisors, Not Prime otherwise.',eng:'reflex',cfg:{secs:30,gen:()=>{const primes=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47];const comps=[4,6,8,9,10,12,14,15,16,18,20,21,22,24,25,27,28,33,35,39,45,49];const p=Math.random()<0.5;const n=p?primes[Math.floor(Math.random()*primes.length)]:comps[Math.floor(Math.random()*comps.length)];return{q:''+n,opts:['Prime','Not Prime'],a:p?0:1};}}},
 {id:'stroop',title:'Color Stroop Test',cat:'brain',catLabel:'Brain',color:'#be123c',icon:'🌈',diff:'Hard',time:'1 min',desc:'The word says one colour, the ink says another. Tap the INK colour.',help:'Ignore what the word says — tap the button matching the colour of the ink. 30 seconds.',eng:'stroop',cfg:{}},
 {id:'colormatch',title:'Word Color Match',cat:'brain',catLabel:'Brain',color:'#a21caf',icon:'🎨',diff:'Hard',time:'1 min',desc:'The reverse Stroop: tap the colour the WORD names, not the ink.',help:'Tap the button matching what the word SAYS, ignoring its ink colour. 30 seconds.',eng:'stroop',cfg:{mode:'word'}},
 {id:'oddone',title:'Odd One Out',cat:'puzzle',catLabel:'Puzzle',color:'#4d7c0f',icon:'🔍',diff:'Easy',time:'2–3 min',desc:'Twenty-five lookalikes and one impostor. Find it, ten rounds in a row.',help:'Tap the one emoji that is different from all the others. 10 rounds.',eng:'odd',cfg:{same:'🍎',odd:'🍏',rounds:10}},
 {id:'spotcat',title:'Spot the Cat',cat:'puzzle',catLabel:'Puzzle',color:'#a16207',icon:'🐱',diff:'Easy',time:'2–3 min',desc:'One cat hides among the dogs. Ten rounds of seek-and-find.',help:'Tap the single cat hiding among the dogs. 10 rounds.',eng:'odd',cfg:{same:'🐶',odd:'🐱',rounds:10}},
 {id:'numguess',title:'Guess the Number',cat:'puzzle',catLabel:'Puzzle',color:'#1e3a8a',icon:'❓',diff:'Easy',time:'1–3 min',desc:'The computer hides a number from 1 to 100. Binary-search your way to it.',help:'Type a guess and press Guess. Hints tell you higher or lower. Fewest tries wins.',eng:'numguess'},
 {id:'rps',title:'Rock Paper Scissors',cat:'classic',catLabel:'Classic',color:'#57534e',icon:'✂️',diff:'Easy',time:'2–3 min',desc:'First to 5 against the computer in the timeless hand game.',help:'Pick rock, paper or scissors each round. First to 5 round-wins takes the match.',eng:'rps'},
 {id:'diceduel',title:'Dice Duel',cat:'classic',catLabel:'Classic',color:'#b91c1c',icon:'🎲',diff:'Easy',time:'2–4 min',desc:'Roll against the computer — the higher roll banks its points. First to 30.',help:'Press Roll. Higher roll scores its own value. First to 30 points wins.',eng:'dice',cfg:{target:30}},
 {id:'dice100',title:'Dice Race to 100',cat:'classic',catLabel:'Classic',color:'#7f1d1d',icon:'🎯',diff:'Easy',time:'4–7 min',desc:'The long version of Dice Duel — first to 100 points.',help:'Press Roll. Higher roll scores its own value. First to 100 wins.',eng:'dice',cfg:{target:100}},
 {id:'higherlower',title:'Higher or Lower',cat:'classic',catLabel:'Classic',color:'#6d28d9',icon:'🃏',diff:'Easy',time:'2–4 min',desc:'Guess whether the next card beats the current one. How long is your streak?',help:'Look at the current card and guess if the next is higher or lower. Wrong guess ends the run.',eng:'hl'},
 {id:'coinflip',title:'Coin Flip Streak',cat:'classic',catLabel:'Classic',color:'#a16207',icon:'🪙',diff:'Easy',time:'Open-ended',desc:'Call the coin flip right again and again — build the longest streak you can.',help:'Guess heads or tails before each flip. A wrong call resets your streak.',eng:'coin'},
 {id:'cardwar',title:'Card War',cat:'classic',catLabel:'Classic',color:'#7e22ce',icon:'⚔️',diff:'Easy',time:'3–6 min',desc:'Battle cards against the computer until one side captures the whole deck.',help:'Press Draw Battle Card. The higher card wins a card from the loser. Capture all 52 to win.',eng:'war'},
 {id:'blackjack',title:'Blackjack 21',cat:'classic',catLabel:'Classic',color:'#14532d',icon:'♠️',diff:'Medium',time:'2–4 min',desc:'Beat the dealer to 21 without going bust in this casino classic.',help:'Hit for another card or Stand to hold. Dealer draws to 17. Closest to 21 without busting wins.',eng:'blackjack'},
 {id:'connect4',title:'Connect Four',cat:'classic',catLabel:'Classic',color:'#1d4ed8',icon:'🔴',diff:'Medium',time:'3–6 min',desc:'Drop discs and connect four before the computer does.',help:'Click a column to drop your red disc. The computer blocks and attacks — connect 4 to win.',eng:'connect4'},
 {id:'ttt4',title:'Tic Tac Toe 4×4',cat:'classic',catLabel:'Classic',color:'#374151',icon:'⭕',diff:'Medium',time:'2–4 min',desc:'A bigger board: get 4 in a row on a 4×4 grid against the computer.',help:'You are X. Tap an empty square. Four in a row — across, down or diagonal — wins.',eng:'tttx',cfg:{n:4,need:4}},
 {id:'tttconnect3',title:'Grid Three — 4×4, 3 to Win',cat:'classic',catLabel:'Classic',color:'#4b5563',icon:'❎',diff:'Easy',time:'2–3 min',desc:'On a wide 4×4 board you only need 3 in a row — quicker and trickier.',help:'You are X. Tap an empty square. Three in a row anywhere wins.',eng:'tttx',cfg:{n:4,need:3}},
 {id:'ttt2p',title:'Tic Tac Toe: 2 Players',cat:'classic',catLabel:'Classic',color:'#111827',icon:'👥',diff:'Easy',time:'1–2 min',desc:'Pass-and-play against a friend on the same screen.',help:'Take turns tapping empty squares — X first, then O. Three in a row wins.',eng:'tttx',cfg:{n:3,need:3,twoP:true}},
 {id:'reversi',title:'Reversi Mini',cat:'classic',catLabel:'Classic',color:'#166534',icon:'⚫',diff:'Hard',time:'4–8 min',desc:'Outflank and flip discs on a 6×6 board. Most discs at the end wins.',help:'Tap a square that outflanks white discs to flip them. The CPU plays white. Most discs when no moves remain wins.',eng:'reversi'},
 {id:'lightsout',title:'Lights Out',cat:'puzzle',catLabel:'Puzzle',color:'#854d0e',icon:'💡',diff:'Hard',time:'3–8 min',desc:'Tap a light and its neighbours toggle too. Turn every light off.',help:'Tapping a cell toggles it and its up/down/left/right neighbours. Turn all 25 lights off.',eng:'lights'},
 {id:'sliding',title:'Sliding Puzzle',cat:'puzzle',catLabel:'Puzzle',color:'#0f766e',icon:'🧩',diff:'Medium',time:'2–6 min',desc:'Slide the tiles into order — 1 to 8 — using the one empty space.',help:'Click a tile next to the empty space to slide it. Arrange 1–8 in order to solve.',eng:'sliding'},
 {id:'hanoi',title:'Tower of Hanoi',cat:'puzzle',catLabel:'Puzzle',color:'#92400e',icon:'🗼',diff:'Medium',time:'3–6 min',desc:'Move the whole stack of 4 discs to peg 3 — never put a big disc on a small one.',help:'Click a peg to pick its top disc, then click another peg to drop it. A perfect game takes 15 moves.',eng:'hanoi'},
 {id:'sudoku4',title:'Sudoku 4×4',cat:'puzzle',catLabel:'Puzzle',color:'#1e40af',icon:'🔷',diff:'Medium',time:'3–6 min',desc:'The friendly mini Sudoku: every row, column and 2×2 box needs 1–4.',help:'Tap an empty cell, then tap a number. Wrong numbers flash red and count as errors.',eng:'sudoku'},
 {id:'flood',title:'Color Flood',cat:'puzzle',catLabel:'Puzzle',color:'#db2777',icon:'🌊',diff:'Medium',time:'2–5 min',desc:'Flood the whole board one colour at a time, starting from the corner.',help:'Tap a colour button to change the top-left region. Spread it across the whole board in 16 moves.',eng:'flood',cfg:{n:8,max:16}},
 {id:'floodpro',title:'Color Flood Pro — 12×12',cat:'puzzle',catLabel:'Puzzle',color:'#9d174d',icon:'🎆',diff:'Hard',time:'4–8 min',desc:'A bigger board and the same tight move limit for flood masters.',help:'Tap a colour button to change the top-left region. Flood all 144 cells in 22 moves.',eng:'flood',cfg:{n:12,max:22}},
 {id:'maze',title:'Maze Runner',cat:'puzzle',catLabel:'Puzzle',color:'#365314',icon:'🧭',diff:'Medium',time:'1–3 min',desc:'A fresh maze every game. Reach the flag in as few moves as you can.',help:'Arrow keys, WASD or the buttons move you. Reach the 🏁 at the bottom-right.',eng:'maze',cfg:{n:11}},
 {id:'mazepro',title:'Maze Master — 17×17',cat:'puzzle',catLabel:'Puzzle',color:'#1a2e05',icon:'🌀',diff:'Hard',time:'3–6 min',desc:'A much bigger maze with longer dead ends. True navigation test.',help:'Arrow keys, WASD or the buttons move you. Reach the 🏁 at the bottom-right.',eng:'maze',cfg:{n:17}},
 {id:'snaketurbo',title:'Snake Turbo',cat:'arcade',catLabel:'Arcade',color:'#65a30d',icon:'🐍',diff:'Hard',time:'2–5 min',desc:'Classic Snake at double speed. Same rules, half the thinking time.',help:'Arrow keys / WASD / buttons. Eat food, avoid walls and yourself — at turbo speed.',eng:'snake2',cfg:{speed:80}},
 {id:'snakewrap',title:'Snake: Wrap World',cat:'arcade',catLabel:'Arcade',color:'#059669',icon:'🌍',diff:'Medium',time:'2–5 min',desc:'Walls cannot kill you here — pass through one side and out the other.',help:'Arrow keys / WASD / buttons. You wrap around the edges; only your own body is deadly.',eng:'snake2',cfg:{speed:120,wrap:true}},
 {id:'snakewalls',title:'Snake: Wall Trap',cat:'arcade',catLabel:'Arcade',color:'#78716c',icon:'🧱',diff:'Hard',time:'2–5 min',desc:'Grey wall blocks split the arena. Thread the gaps and do not get trapped.',help:'Arrow keys / WASD / buttons. Grey blocks are deadly walls — plan your route.',eng:'snake2',cfg:{speed:125,walls:[[10,4],[10,5],[10,6],[10,13],[10,14],[10,15],[4,10],[5,10],[14,10],[15,10]]}},
 {id:'rocketflap',title:'Rocket Flight',cat:'arcade',catLabel:'Arcade',color:'#4338ca',icon:'🚀',diff:'Hard',time:'1–3 min',desc:'Pilot a rocket through the asteroid gates in this Flappy-style flight.',help:'Click, tap or press Space to thrust. Pass through the purple gates to score.',eng:'flappy2',cfg:{icon:'🚀',pipe:'#7c3aed',bg:'#1e1b4b'}},
 {id:'beeflap',title:'Bee Flight',cat:'arcade',catLabel:'Arcade',color:'#a16207',icon:'🐝',diff:'Medium',time:'1–3 min',desc:'A gentler flight with wider gates — buzz the bee through the vines.',help:'Click, tap or press Space to flap. Wider gates than Rocket Flight.',eng:'flappy2',cfg:{icon:'🐝',pipe:'#16a34a',bg:'#fefce8',gap:150,speed:2.3}},
 {id:'breakoutturbo',title:'Breakout Turbo',cat:'arcade',catLabel:'Arcade',color:'#c2410c',icon:'🔥',diff:'Hard',time:'3–6 min',desc:'Six rows of bricks and a faster ball — Breakout for experts.',help:'Mouse, finger or click to launch. Clear all 48 bricks with 3 lives.',eng:'breakout2',cfg:{rows:6,speed:4.4}},
 {id:'piano',title:'Piano Tiles',cat:'arcade',catLabel:'Arcade',color:'#111827',icon:'🎹',diff:'Medium',time:'1–3 min',desc:'Tap the falling tiles before they hit the bottom. Three misses ends the song.',help:'Click each falling tile before it leaves the screen. Miss 3 and the song ends.',eng:'tiles'},
 {id:'bubblepop',title:'Bubble Pop',cat:'puzzle',catLabel:'Puzzle',color:'#0284c7',icon:'🫧',diff:'Easy',time:'3–6 min',desc:'Click connected bubbles of the same colour to pop them in big chains.',help:'Click any bubble in a group of 2+ same-colour neighbours. Bigger groups score far more.',eng:'pop',cfg:{n:8,colors:4}},
 {id:'gemcrush',title:'Gem Crush',cat:'puzzle',catLabel:'Puzzle',color:'#9333ea',icon:'💠',diff:'Medium',time:'3–6 min',desc:'A 10×10 field of gems — chain the biggest colour groups you can find.',help:'Click a gem in a group of 2+ same-colour neighbours to crush the whole group.',eng:'pop',cfg:{n:10,colors:5}},
 {id:'stacktower',title:'Stack Tower',cat:'arcade',catLabel:'Arcade',color:'#b45309',icon:'🏗️',diff:'Medium',time:'2–4 min',desc:'Drop moving blocks onto the tower — overhangs get sliced off.',help:'Click Drop (or tap the canvas) when the moving block lines up. Misalignment shrinks the next block.',eng:'stack',cfg:{speed:3.2}},
 {id:'blockdrop',title:'Block Drop Pro',cat:'arcade',catLabel:'Arcade',color:'#7c2d12',icon:'🧱',diff:'Hard',time:'2–4 min',desc:'Stack Tower at double pace — precision or a very short tower.',help:'Click Drop when the fast block lines up. Overhangs are sliced away.',eng:'stack',cfg:{speed:5}},
 {id:'mosquito-smash',title:'Mosquito Smash',cat:'arcade',catLabel:'Arcade',color:'#e11d48',icon:'🦟',diff:'Easy',time:'1–3 min',desc:'Mosquitoes are diving at a sleeping man — tap to squash them before they bite. Three bites and he wakes up furious!',help:'Tap or click each mosquito to squash it. Do not let them reach the sleeper — 3 bites ends the game.',eng:'mosquito'},
 {id:'ammi-ki-chappal',title:'Ammi Ki Chappal',cat:'arcade',catLabel:'Arcade',color:'#d97706',icon:'🩴',diff:'Easy',time:'1–3 min',desc:'Ammi is throwing chappals and you are right in the line of fire — dodge the flying slippers, milk the near-miss bonuses and survive as long as you can!',help:'Move with ← → keys, A/D, drag on the screen, or the ◀ ▶ buttons. Dodge every slipper — 3 hits and Ammi wins!',eng:'chappal'},
 {id:'ball-merge-2048',title:'Ball Merge 2048',cat:'puzzle',catLabel:'Puzzle',color:'#a855f7',icon:'🔮',diff:'Easy',time:'3–6 min',desc:'Drop cute numbered balls into the jar — when two matching numbers touch, they merge into the next one. Chain your way up to the legendary 2048 ball!',help:'Move the dropper with your mouse, finger, or ← → keys, then click, tap, or press Space to drop. Two balls with the same number merge into the next number. Do not let the pile cross the dashed line!',eng:'ballmerge'},
 {id:'block-craft-builder',title:'Block Craft Builder',cat:'arcade',catLabel:'Arcade',color:'#65a30d',icon:'⛏️',diff:'Easy',time:'3–6 min',desc:'A pocket block world that is yours to shape — dig through grass, dirt and stone, hunt the 5 hidden star blocks, and build anything you imagine before the timer runs out!',help:'Pick Break or a block below (or keys 1-6, B to switch), then tap or drag on the world to dig or build. Break stone to find 5 hidden star blocks before the 240s timer ends!',eng:'blockcraft'},
 {id:'super-pip-adventure',title:'Super Pip Adventure',cat:'arcade',catLabel:'Arcade',color:'#f97316',icon:'🦊',diff:'Medium',time:'3–6 min',desc:'Run, jump and stomp your way across the Sunny Meadows with Pip — grab coins, pop star blocks, bounce the slimes and race to the flag!',help:'Move with ← → or A/D, jump with ↑ / W / Space or the buttons. Land on slimes to stomp them. Hit ? blocks from below for stars. Reach the flag to win — mind the pits!',eng:'pip'},
 {id:'bomb-maze-blast',title:'Bomb Maze Blast',cat:'action',catLabel:'Action',color:'#334155',icon:'💣',diff:'Medium',time:'3–6 min',desc:'Trap the rogue bots in a maze of crates and steel — drop bombs, blast a path, and clear every bot without catching your own blast!',help:'Move with arrow keys / WASD / buttons. Press Space or BOMB to drop a bomb — blasts travel 2 cells and break crates. Blast all 4 bots to win, and keep clear of your own explosions!',eng:'bombmaze'},
 {id:'maze-muncher',title:'Maze Muncher',cat:'classic',catLabel:'Classic',color:'#eab308',icon:'🟡',diff:'Medium',time:'3–6 min',desc:'The timeless pellet chase — munch every dot in the maze, dodge the four spooks, and turn the tables with a power pellet!',help:'Steer with arrow keys / WASD / buttons or swipe. Eat every pellet to clear the level. Power pellets make the spooks flee — eat them for bonus points!',eng:'muncher'},
 {id:'hero-of-olympus',title:'Hero of Olympus',cat:'action',catLabel:'Action',color:'#0ea5e9',icon:'🏛️',diff:'Medium',time:'3–6 min',desc:'Take up the sword of a Greek hero — leap marble ruins, cut down the skeleton legion, gather golden laurels and reach the great temple!',help:'Move with ← → or A/D, jump with ↑ / W / Space, swing your sword with J / X or the ⚔ button. Skeletons take 2 hits. Reach the temple to win — do not fall in the lava!',eng:'olympus'},
 {id:'bubble-pop-mania',title:'Bubble Pop Mania',cat:'puzzle',catLabel:'Puzzle',color:'#ec4899',icon:'🫧',diff:'Easy',time:'3–6 min',desc:'Aim the bubble cannon and pop your way down — match 3 or more bubbles of a colour, drop whole clusters, and never let them cross the line!',help:'Aim with mouse, finger or ← → keys, then click, tap or press Space to shoot. Match 3+ of a colour to pop. Every 8 shots the bubbles drop a row — do not let them cross the red line!',eng:'bubblemania'},
]
GAMES.push(
{"id": "xqcap1", "title": "World Capitals Quiz 1", "cat": "brain", "catLabel": "Brain", "color": "#0ea5e9", "icon": "🏛️", "diff": "Medium", "time": "3–5 min", "desc": "Ten capital-city questions, round 1. How many world capitals do you really know?", "help": "Pick the correct capital for each country. 10 questions per round.", "eng": "quiz", "cfg": {"q": [["Capital of Japan?", ["Reykjavik", "Cairo", "Tokyo", "Athens"], 2], ["Capital of Australia?", ["Warsaw", "Beijing", "Kampala", "Canberra"], 3], ["Capital of Canada?", ["Helsinki", "Cairo", "Ottawa", "Paris"], 2], ["Capital of Brazil?", ["Kuala Lumpur", "Bern", "Brasília", "Addis Ababa"], 2], ["Capital of Egypt?", ["Muscat", "Sofia", "Pretoria", "Cairo"], 3], ["Capital of France?", ["Muscat", "Paris", "Islamabad", "Astana"], 1], ["Capital of Germany?", ["Berlin", "Copenhagen", "Helsinki", "Naypyidaw"], 0], ["Capital of Italy?", ["Pretoria", "Rome", "Paris", "Dodoma"], 1], ["Capital of Spain?", ["Madrid", "Naypyidaw", "Brussels", "Stockholm"], 0], ["Capital of Portugal?", ["Budapest", "Hanoi", "Khartoum", "Lisbon"], 3]]}},
{"id": "xqcap2", "title": "World Capitals Quiz 2", "cat": "brain", "catLabel": "Brain", "color": "#22c55e", "icon": "🏛️", "diff": "Medium", "time": "3–5 min", "desc": "Ten capital-city questions, round 2. How many world capitals do you really know?", "help": "Pick the correct capital for each country. 10 questions per round.", "eng": "quiz", "cfg": {"q": [["Capital of Norway?", ["Beirut", "Stockholm", "Oslo", "Luanda"], 2], ["Capital of Sweden?", ["Reykjavik", "Muscat", "Stockholm", "Asunción"], 2], ["Capital of Finland?", ["Dushanbe", "Helsinki", "Bratislava", "Jakarta"], 1], ["Capital of Denmark?", ["Reykjavik", "Colombo", "Copenhagen", "Minsk"], 2], ["Capital of Poland?", ["Warsaw", "Reykjavik", "Kuwait City", "Naypyidaw"], 0], ["Capital of Greece?", ["Lusaka", "Rome", "Athens", "Luanda"], 2], ["Capital of Turkey?", ["Ankara", "Madrid", "Kuwait City", "Buenos Aires"], 0], ["Capital of Russia?", ["Moscow", "Manila", "Zagreb", "Panama City"], 0], ["Capital of China?", ["Beijing", "Moscow", "Doha", "New Delhi"], 0], ["Capital of India?", ["Bucharest", "New Delhi", "Abuja", "Bogotá"], 1]]}},
{"id": "xqcap3", "title": "World Capitals Quiz 3", "cat": "brain", "catLabel": "Brain", "color": "#eab308", "icon": "🏛️", "diff": "Medium", "time": "3–5 min", "desc": "Ten capital-city questions, round 3. How many world capitals do you really know?", "help": "Pick the correct capital for each country. 10 questions per round.", "eng": "quiz", "cfg": {"q": [["Capital of Pakistan?", ["Moscow", "Guatemala City", "Panama City", "Islamabad"], 3], ["Capital of Bangladesh?", ["New Delhi", "Dhaka", "Tallinn", "Islamabad"], 1], ["Capital of Sri Lanka?", ["Colombo", "Phnom Penh", "Naypyidaw", "Kyiv"], 0], ["Capital of Nepal?", ["Algiers", "Brussels", "Canberra", "Kathmandu"], 3], ["Capital of Thailand?", ["Astana", "Belgrade", "Luanda", "Bangkok"], 3], ["Capital of Vietnam?", ["Islamabad", "Hanoi", "Tokyo", "Asunción"], 1], ["Capital of Malaysia?", ["San José", "Kuala Lumpur", "Tallinn", "Copenhagen"], 1], ["Capital of Indonesia?", ["Dakar", "Jakarta", "Ulaanbaatar", "New Delhi"], 1], ["Capital of Philippines?", ["Kabul", "Kyiv", "Kingston", "Manila"], 3], ["Capital of South Korea?", ["Pretoria", "Damascus", "Baghdad", "Seoul"], 3]]}},
{"id": "xqcap4", "title": "World Capitals Quiz 4", "cat": "brain", "catLabel": "Brain", "color": "#ec4899", "icon": "🏛️", "diff": "Medium", "time": "3–5 min", "desc": "Ten capital-city questions, round 4. How many world capitals do you really know?", "help": "Pick the correct capital for each country. 10 questions per round.", "eng": "quiz", "cfg": {"q": [["Capital of Iran?", ["Oslo", "Kingston", "Dodoma", "Tehran"], 3], ["Capital of Iraq?", ["Baghdad", "Ljubljana", "Mexico City", "Ankara"], 0], ["Capital of Saudi Arabia?", ["Riyadh", "Accra", "Amsterdam", "Jakarta"], 0], ["Capital of UAE?", ["Abu Dhabi", "Zagreb", "Buenos Aires", "Bratislava"], 0], ["Capital of Qatar?", ["Baghdad", "Manila", "Athens", "Doha"], 3], ["Capital of Kuwait?", ["Seoul", "Brussels", "Kuwait City", "Sofia"], 2], ["Capital of Oman?", ["Rome", "Tallinn", "Muscat", "Khartoum"], 2], ["Capital of Jordan?", ["Amman", "Lisbon", "Guatemala City", "Tashkent"], 0], ["Capital of Lebanon?", ["Amsterdam", "Jakarta", "Beirut", "Ankara"], 2], ["Capital of Israel?", ["Santiago", "Pretoria", "Bangkok", "Jerusalem"], 3]]}},
{"id": "xqcap5", "title": "World Capitals Quiz 5", "cat": "brain", "catLabel": "Brain", "color": "#8b5cf6", "icon": "🏛️", "diff": "Medium", "time": "3–5 min", "desc": "Ten capital-city questions, round 5. How many world capitals do you really know?", "help": "Pick the correct capital for each country. 10 questions per round.", "eng": "quiz", "cfg": {"q": [["Capital of Syria?", ["Dushanbe", "Damascus", "Bogotá", "Santiago"], 1], ["Capital of Yemen?", ["Zagreb", "Rabat", "Belgrade", "Sanaa"], 3], ["Capital of Afghanistan?", ["Dodoma", "Astana", "Antananarivo", "Kabul"], 3], ["Capital of Uzbekistan?", ["Dublin", "Tashkent", "Sucre", "Bangkok"], 1], ["Capital of Kazakhstan?", ["Montevideo", "Baghdad", "Kuwait City", "Astana"], 3], ["Capital of Kyrgyzstan?", ["Berlin", "Zagreb", "Amsterdam", "Bishkek"], 3], ["Capital of Tajikistan?", ["Santiago", "Dhaka", "Dushanbe", "Kingston"], 2], ["Capital of Turkmenistan?", ["Naypyidaw", "Dhaka", "Rome", "Ashgabat"], 3], ["Capital of Mongolia?", ["Ulaanbaatar", "Harare", "Asunción", "Muscat"], 0], ["Capital of Myanmar?", ["Amman", "Bangkok", "Naypyidaw", "New Delhi"], 2]]}},
{"id": "xqcap6", "title": "World Capitals Quiz 6", "cat": "brain", "catLabel": "Brain", "color": "#ef4444", "icon": "🏛️", "diff": "Medium", "time": "3–5 min", "desc": "Ten capital-city questions, round 6. How many world capitals do you really know?", "help": "Pick the correct capital for each country. 10 questions per round.", "eng": "quiz", "cfg": {"q": [["Capital of Cambodia?", ["Rome", "Abuja", "Damascus", "Phnom Penh"], 3], ["Capital of Laos?", ["San José", "Islamabad", "London", "Vientiane"], 3], ["Capital of Argentina?", ["Kathmandu", "Kyiv", "Madrid", "Buenos Aires"], 3], ["Capital of Chile?", ["Vienna", "Santiago", "Athens", "Vientiane"], 1], ["Capital of Peru?", ["Santiago", "Lima", "Riga", "Oslo"], 1], ["Capital of Colombia?", ["Bogotá", "Addis Ababa", "Damascus", "Bratislava"], 0], ["Capital of Venezuela?", ["Caracas", "Belgrade", "Ankara", "Bratislava"], 0], ["Capital of Ecuador?", ["Accra", "Quito", "Lisbon", "Canberra"], 1], ["Capital of Bolivia?", ["Jakarta", "Lisbon", "Sucre", "Dublin"], 2], ["Capital of Paraguay?", ["Ashgabat", "Madrid", "Asunción", "Baghdad"], 2]]}},
{"id": "xqcap7", "title": "World Capitals Quiz 7", "cat": "brain", "catLabel": "Brain", "color": "#14b8a6", "icon": "🏛️", "diff": "Medium", "time": "3–5 min", "desc": "Ten capital-city questions, round 7. How many world capitals do you really know?", "help": "Pick the correct capital for each country. 10 questions per round.", "eng": "quiz", "cfg": {"q": [["Capital of Uruguay?", ["Beirut", "Amsterdam", "Khartoum", "Montevideo"], 3], ["Capital of Mexico?", ["Ljubljana", "Moscow", "Mexico City", "Copenhagen"], 2], ["Capital of Cuba?", ["New Delhi", "Havana", "Abuja", "Brussels"], 1], ["Capital of Jamaica?", ["Kingston", "Addis Ababa", "Kuala Lumpur", "Tashkent"], 0], ["Capital of Panama?", ["Berlin", "Panama City", "Riyadh", "Stockholm"], 1], ["Capital of Costa Rica?", ["San José", "Luanda", "Kabul", "Tokyo"], 0], ["Capital of Guatemala?", ["Islamabad", "Guatemala City", "Kampala", "Caracas"], 1], ["Capital of USA?", ["Tunis", "Washington, D.C.", "Lisbon", "Warsaw"], 1], ["Capital of United Kingdom?", ["Bucharest", "London", "Brussels", "Ashgabat"], 1], ["Capital of Ireland?", ["Jerusalem", "Dushanbe", "Paris", "Dublin"], 3]]}},
{"id": "xqcap8", "title": "World Capitals Quiz 8", "cat": "brain", "catLabel": "Brain", "color": "#f43f5e", "icon": "🏛️", "diff": "Medium", "time": "3–5 min", "desc": "Ten capital-city questions, round 8. How many world capitals do you really know?", "help": "Pick the correct capital for each country. 10 questions per round.", "eng": "quiz", "cfg": {"q": [["Capital of Netherlands?", ["Bratislava", "Baghdad", "Algiers", "Amsterdam"], 3], ["Capital of Belgium?", ["New Delhi", "Abuja", "Brussels", "Riga"], 2], ["Capital of Switzerland?", ["Colombo", "Bern", "Buenos Aires", "Brasília"], 1], ["Capital of Austria?", ["Islamabad", "Harare", "Doha", "Vienna"], 3], ["Capital of Hungary?", ["Budapest", "Manila", "Montevideo", "Hanoi"], 0], ["Capital of Romania?", ["Seoul", "Maputo", "Bucharest", "Suva"], 2], ["Capital of Bulgaria?", ["Kuwait City", "Kabul", "Vientiane", "Sofia"], 3], ["Capital of Ukraine?", ["Belgrade", "Vientiane", "Kyiv", "San José"], 2], ["Capital of Belarus?", ["Abu Dhabi", "Budapest", "Minsk", "Colombo"], 2], ["Capital of Lithuania?", ["Astana", "Vilnius", "Sofia", "Bogotá"], 1]]}},
{"id": "xqcap9", "title": "World Capitals Quiz 9", "cat": "brain", "catLabel": "Brain", "color": "#3b82f6", "icon": "🏛️", "diff": "Medium", "time": "3–5 min", "desc": "Ten capital-city questions, round 9. How many world capitals do you really know?", "help": "Pick the correct capital for each country. 10 questions per round.", "eng": "quiz", "cfg": {"q": [["Capital of Latvia?", ["Bangkok", "Naypyidaw", "Riga", "Vienna"], 2], ["Capital of Estonia?", ["Tallinn", "Guatemala City", "Pretoria", "Tokyo"], 0], ["Capital of Iceland?", ["Madrid", "Reykjavik", "Kabul", "Bratislava"], 1], ["Capital of Serbia?", ["Belgrade", "Nairobi", "Panama City", "Beirut"], 0], ["Capital of Croatia?", ["Sanaa", "Zagreb", "Tripoli", "Vientiane"], 1], ["Capital of Slovenia?", ["Bangkok", "Ljubljana", "Santiago", "Bratislava"], 1], ["Capital of Slovakia?", ["Minsk", "Bratislava", "Bern", "Beirut"], 1], ["Capital of Morocco?", ["Rabat", "Beirut", "Muscat", "Kuala Lumpur"], 0], ["Capital of Algeria?", ["Algiers", "Bratislava", "Caracas", "Asunción"], 0], ["Capital of Tunisia?", ["Dhaka", "Kampala", "Maputo", "Tunis"], 3]]}},
{"id": "xqcap10", "title": "World Capitals Quiz 10", "cat": "brain", "catLabel": "Brain", "color": "#84cc16", "icon": "🏛️", "diff": "Medium", "time": "3–5 min", "desc": "Ten capital-city questions, round 10. How many world capitals do you really know?", "help": "Pick the correct capital for each country. 10 questions per round.", "eng": "quiz", "cfg": {"q": [["Capital of Libya?", ["Tripoli", "Accra", "Wellington", "Stockholm"], 0], ["Capital of Sudan?", ["Hanoi", "Pretoria", "Khartoum", "Manila"], 2], ["Capital of Ethiopia?", ["Minsk", "Montevideo", "Baghdad", "Addis Ababa"], 3], ["Capital of Kenya?", ["Nairobi", "Vienna", "Riga", "Bangkok"], 0], ["Capital of Tanzania?", ["Beijing", "Baghdad", "Belgrade", "Dodoma"], 3], ["Capital of Uganda?", ["Manila", "Colombo", "Kampala", "Antananarivo"], 2], ["Capital of Nigeria?", ["Abuja", "Athens", "Sucre", "Moscow"], 0], ["Capital of Ghana?", ["Accra", "Abuja", "Caracas", "Minsk"], 0], ["Capital of Senegal?", ["Kampala", "Dakar", "Islamabad", "Montevideo"], 1], ["Capital of Angola?", ["Tallinn", "Luanda", "Kuwait City", "Dakar"], 1]]}},
{"id": "xqflag1", "title": "Flag Quiz 1", "cat": "brain", "catLabel": "Brain", "color": "#06b6d4", "icon": "🚩", "diff": "Medium", "time": "3–5 min", "desc": "Name the country from its flag — round 1 of the flag challenge.", "help": "Look at the flag emoji and pick the right country. 10 questions.", "eng": "quiz", "cfg": {"q": [["Which country has this flag? 🇵🇰", ["Canada", "Nigeria", "Pakistan", "Ireland"], 2], ["Which country has this flag? 🇮🇳", ["Colombia", "Chile", "Mongolia", "India"], 3], ["Which country has this flag? 🇺🇸", ["Austria", "Iran", "USA", "Philippines"], 2], ["Which country has this flag? 🇬🇧", ["Colombia", "United Kingdom", "Denmark", "Mongolia"], 1], ["Which country has this flag? 🇯🇵", ["Austria", "Indonesia", "Finland", "Japan"], 3], ["Which country has this flag? 🇫🇷", ["France", "Poland", "Bulgaria", "Pakistan"], 0], ["Which country has this flag? 🇩🇪", ["Mongolia", "Germany", "Ghana", "Laos"], 1], ["Which country has this flag? 🇮🇹", ["Croatia", "Portugal", "Tunisia", "Italy"], 3], ["Which country has this flag? 🇪🇸", ["Romania", "Spain", "Afghanistan", "Norway"], 1], ["Which country has this flag? 🇧🇷", ["Sudan", "Sweden", "Jordan", "Brazil"], 3]]}},
{"id": "xqflag2", "title": "Flag Quiz 2", "cat": "brain", "catLabel": "Brain", "color": "#f97316", "icon": "🚩", "diff": "Medium", "time": "3–5 min", "desc": "Name the country from its flag — round 2 of the flag challenge.", "help": "Look at the flag emoji and pick the right country. 10 questions.", "eng": "quiz", "cfg": {"q": [["Which country has this flag? 🇨🇦", ["Sri Lanka", "Romania", "Kuwait", "Canada"], 3], ["Which country has this flag? 🇦🇺", ["Australia", "Ukraine", "Peru", "Thailand"], 0], ["Which country has this flag? 🇨🇳", ["Finland", "Morocco", "Nigeria", "China"], 3], ["Which country has this flag? 🇷🇺", ["Cuba", "Russia", "Germany", "Mongolia"], 1], ["Which country has this flag? 🇹🇷", ["Egypt", "United Kingdom", "Turkey", "France"], 2], ["Which country has this flag? 🇸🇦", ["South Korea", "Hungary", "Qatar", "Saudi Arabia"], 3], ["Which country has this flag? 🇦🇪", ["Belgium", "UAE", "Morocco", "Romania"], 1], ["Which country has this flag? 🇶🇦", ["Russia", "Argentina", "Iraq", "Qatar"], 3], ["Which country has this flag? 🇰🇼", ["Malaysia", "Brazil", "Kuwait", "Sweden"], 2], ["Which country has this flag? 🇴🇲", ["Jordan", "Saudi Arabia", "Libya", "Oman"], 3]]}},
{"id": "xqflag3", "title": "Flag Quiz 3", "cat": "brain", "catLabel": "Brain", "color": "#0ea5e9", "icon": "🚩", "diff": "Medium", "time": "3–5 min", "desc": "Name the country from its flag — round 3 of the flag challenge.", "help": "Look at the flag emoji and pick the right country. 10 questions.", "eng": "quiz", "cfg": {"q": [["Which country has this flag? 🇮🇷", ["New Zealand", "Belgium", "Iran", "Spain"], 2], ["Which country has this flag? 🇮🇶", ["Iraq", "Croatia", "Portugal", "Russia"], 0], ["Which country has this flag? 🇦🇫", ["Afghanistan", "Oman", "Bangladesh", "Portugal"], 0], ["Which country has this flag? 🇧🇩", ["Sudan", "Bangladesh", "Romania", "Portugal"], 1], ["Which country has this flag? 🇱🇰", ["Sri Lanka", "Nigeria", "Iceland", "Australia"], 0], ["Which country has this flag? 🇳🇵", ["Serbia", "Mexico", "Nepal", "United Kingdom"], 2], ["Which country has this flag? 🇲🇾", ["Malaysia", "Algeria", "Thailand", "Poland"], 0], ["Which country has this flag? 🇮🇩", ["Myanmar", "India", "Indonesia", "Uzbekistan"], 2], ["Which country has this flag? 🇹🇭", ["Thailand", "Uzbekistan", "Croatia", "Denmark"], 0], ["Which country has this flag? 🇻🇳", ["Iceland", "USA", "Croatia", "Vietnam"], 3]]}},
{"id": "xqflag4", "title": "Flag Quiz 4", "cat": "brain", "catLabel": "Brain", "color": "#22c55e", "icon": "🚩", "diff": "Medium", "time": "3–5 min", "desc": "Name the country from its flag — round 4 of the flag challenge.", "help": "Look at the flag emoji and pick the right country. 10 questions.", "eng": "quiz", "cfg": {"q": [["Which country has this flag? 🇵🇭", ["Philippines", "Argentina", "Norway", "Egypt"], 0], ["Which country has this flag? 🇰🇷", ["South Korea", "Greece", "Colombia", "Kazakhstan"], 0], ["Which country has this flag? 🇪🇬", ["Morocco", "Argentina", "Egypt", "Tunisia"], 2], ["Which country has this flag? 🇲🇦", ["Laos", "Saudi Arabia", "Morocco", "Chile"], 2], ["Which country has this flag? 🇩🇿", ["Bulgaria", "Sudan", "Algeria", "Nigeria"], 2], ["Which country has this flag? 🇹🇳", ["Vietnam", "Tunisia", "Netherlands", "South Africa"], 1], ["Which country has this flag? 🇳🇬", ["UAE", "Laos", "Tunisia", "Nigeria"], 3], ["Which country has this flag? 🇰🇪", ["Russia", "UAE", "Croatia", "Kenya"], 3], ["Which country has this flag? 🇿🇦", ["Hungary", "Ireland", "South Africa", "Bulgaria"], 2], ["Which country has this flag? 🇪🇹", ["Turkey", "Bulgaria", "Egypt", "Ethiopia"], 3]]}},
{"id": "xqflag5", "title": "Flag Quiz 5", "cat": "brain", "catLabel": "Brain", "color": "#eab308", "icon": "🚩", "diff": "Medium", "time": "3–5 min", "desc": "Name the country from its flag — round 5 of the flag challenge.", "help": "Look at the flag emoji and pick the right country. 10 questions.", "eng": "quiz", "cfg": {"q": [["Which country has this flag? 🇦🇷", ["Lebanon", "Germany", "Argentina", "Brazil"], 2], ["Which country has this flag? 🇨🇱", ["Canada", "Chile", "South Korea", "Saudi Arabia"], 1], ["Which country has this flag? 🇵🇪", ["Peru", "Switzerland", "Myanmar", "Iceland"], 0], ["Which country has this flag? 🇨🇴", ["Ethiopia", "Jordan", "Italy", "Colombia"], 3], ["Which country has this flag? 🇲🇽", ["Iran", "Canada", "Mexico", "Morocco"], 2], ["Which country has this flag? 🇨🇺", ["Cuba", "Iran", "Pakistan", "Denmark"], 0], ["Which country has this flag? 🇵🇱", ["Poland", "Kenya", "Vietnam", "Japan"], 0], ["Which country has this flag? 🇳🇱", ["Ukraine", "Netherlands", "Vietnam", "Brazil"], 1], ["Which country has this flag? 🇧🇪", ["Mongolia", "Belgium", "Turkey", "Greece"], 1], ["Which country has this flag? 🇨🇭", ["Kuwait", "Algeria", "Brazil", "Switzerland"], 3]]}},
{"id": "xqflag6", "title": "Flag Quiz 6", "cat": "brain", "catLabel": "Brain", "color": "#ec4899", "icon": "🚩", "diff": "Medium", "time": "3–5 min", "desc": "Name the country from its flag — round 6 of the flag challenge.", "help": "Look at the flag emoji and pick the right country. 10 questions.", "eng": "quiz", "cfg": {"q": [["Which country has this flag? 🇦🇹", ["Jordan", "Libya", "Austria", "Nigeria"], 2], ["Which country has this flag? 🇸🇪", ["Norway", "Sweden", "South Africa", "Algeria"], 1], ["Which country has this flag? 🇳🇴", ["Norway", "Libya", "Portugal", "France"], 0], ["Which country has this flag? 🇩🇰", ["Vietnam", "United Kingdom", "Australia", "Denmark"], 3], ["Which country has this flag? 🇫🇮", ["Finland", "Lebanon", "France", "Afghanistan"], 0], ["Which country has this flag? 🇬🇷", ["Greece", "Tunisia", "Bangladesh", "Yemen"], 0], ["Which country has this flag? 🇵🇹", ["Portugal", "Hungary", "Australia", "Mexico"], 0], ["Which country has this flag? 🇮🇪", ["Ireland", "Russia", "Iran", "Peru"], 0], ["Which country has this flag? 🇮🇸", ["Sweden", "Kazakhstan", "Nigeria", "Iceland"], 3], ["Which country has this flag? 🇺🇦", ["Egypt", "Chile", "Argentina", "Ukraine"], 3]]}},
{"id": "xqflag7", "title": "Flag Quiz 7", "cat": "brain", "catLabel": "Brain", "color": "#8b5cf6", "icon": "🚩", "diff": "Medium", "time": "3–5 min", "desc": "Name the country from its flag — round 7 of the flag challenge.", "help": "Look at the flag emoji and pick the right country. 10 questions.", "eng": "quiz", "cfg": {"q": [["Which country has this flag? 🇷🇴", ["Ukraine", "Mongolia", "Norway", "Romania"], 3], ["Which country has this flag? 🇭🇺", ["Portugal", "Hungary", "Germany", "Serbia"], 1], ["Which country has this flag? 🇧🇬", ["Nigeria", "Portugal", "Croatia", "Bulgaria"], 3], ["Which country has this flag? 🇭🇷", ["Kazakhstan", "Iran", "Ethiopia", "Croatia"], 3], ["Which country has this flag? 🇷🇸", ["Australia", "Thailand", "Serbia", "Turkey"], 2], ["Which country has this flag? 🇳🇿", ["New Zealand", "Singapore", "Croatia", "Kenya"], 0], ["Which country has this flag? 🇸🇬", ["South Korea", "Singapore", "Iceland", "Romania"], 1], ["Which country has this flag? 🇲🇲", ["Qatar", "New Zealand", "Libya", "Myanmar"], 3], ["Which country has this flag? 🇰🇭", ["Algeria", "Serbia", "Colombia", "Cambodia"], 3], ["Which country has this flag? 🇱🇦", ["Laos", "Yemen", "Bulgaria", "Sudan"], 0]]}},
{"id": "xqflag8", "title": "Flag Quiz 8", "cat": "brain", "catLabel": "Brain", "color": "#ef4444", "icon": "🚩", "diff": "Medium", "time": "3–5 min", "desc": "Name the country from its flag — round 8 of the flag challenge.", "help": "Look at the flag emoji and pick the right country. 10 questions.", "eng": "quiz", "cfg": {"q": [["Which country has this flag? 🇲🇳", ["Mongolia", "Peru", "Mexico", "Kazakhstan"], 0], ["Which country has this flag? 🇰🇿", ["Philippines", "Sri Lanka", "Kazakhstan", "Lebanon"], 2], ["Which country has this flag? 🇺🇿", ["Argentina", "Uzbekistan", "France", "Romania"], 1], ["Which country has this flag? 🇯🇴", ["UAE", "Croatia", "Jordan", "Japan"], 2], ["Which country has this flag? 🇱🇧", ["China", "Iceland", "Myanmar", "Lebanon"], 3], ["Which country has this flag? 🇾🇪", ["Yemen", "Oman", "Norway", "Brazil"], 0], ["Which country has this flag? 🇸🇩", ["Sudan", "Canada", "Austria", "Peru"], 0], ["Which country has this flag? 🇱🇾", ["Libya", "Spain", "Japan", "Laos"], 0], ["Which country has this flag? 🇬🇭", ["Vietnam", "Greece", "Australia", "Ghana"], 3], ["Which country has this flag? 🇸🇳", ["Iraq", "Portugal", "South Africa", "Senegal"], 3]]}},
{"id": "xqel1", "title": "Element Symbols 1", "cat": "brain", "catLabel": "Brain", "color": "#14b8a6", "icon": "⚗️", "diff": "Hard", "time": "3–5 min", "desc": "Match chemical elements with their symbols — a quick chemistry workout.", "help": "Pick the correct symbol or element name. 9 questions per round.", "eng": "quiz", "cfg": {"q": [["What is the chemical symbol for Hydrogen?", ["Sn", "H", "N", "Ni"], 1], ["Which element has the symbol He?", ["Gold", "Boron", "Helium", "Calcium"], 2], ["What is the chemical symbol for Lithium?", ["F", "Li", "Ba", "Ca"], 1], ["Which element has the symbol C?", ["Uranium", "Carbon", "Potassium", "Iron"], 1], ["What is the chemical symbol for Nitrogen?", ["Ni", "Br", "N", "U"], 2], ["Which element has the symbol O?", ["Oxygen", "Mercury", "Tin", "Copper"], 0], ["What is the chemical symbol for Fluorine?", ["Ba", "S", "W", "F"], 3], ["Which element has the symbol Ne?", ["Nickel", "Neon", "Tin", "Helium"], 1], ["What is the chemical symbol for Sodium?", ["Na", "Ni", "Cr", "C"], 0]]}},
{"id": "xqel2", "title": "Element Symbols 2", "cat": "brain", "catLabel": "Brain", "color": "#f43f5e", "icon": "⚗️", "diff": "Hard", "time": "3–5 min", "desc": "Match chemical elements with their symbols — a quick chemistry workout.", "help": "Pick the correct symbol or element name. 9 questions per round.", "eng": "quiz", "cfg": {"q": [["What is the chemical symbol for Magnesium?", ["Fe", "Mg", "S", "K"], 1], ["Which element has the symbol Al?", ["Lead", "Lithium", "Copper", "Aluminium"], 3], ["What is the chemical symbol for Silicon?", ["Si", "Na", "Ni", "O"], 0], ["Which element has the symbol P?", ["Phosphorus", "Silicon", "Sodium", "Sulfur"], 0], ["What is the chemical symbol for Sulfur?", ["S", "Al", "W", "Fe"], 0], ["Which element has the symbol Cl?", ["Uranium", "Nitrogen", "Chlorine", "Neon"], 2], ["What is the chemical symbol for Potassium?", ["O", "Pt", "I", "K"], 3], ["Which element has the symbol Ca?", ["Calcium", "Uranium", "Iodine", "Iron"], 0], ["What is the chemical symbol for Iron?", ["W", "F", "Cl", "Fe"], 3]]}},
{"id": "xqel3", "title": "Element Symbols 3", "cat": "brain", "catLabel": "Brain", "color": "#3b82f6", "icon": "⚗️", "diff": "Hard", "time": "3–5 min", "desc": "Match chemical elements with their symbols — a quick chemistry workout.", "help": "Pick the correct symbol or element name. 9 questions per round.", "eng": "quiz", "cfg": {"q": [["What is the chemical symbol for Cobalt?", ["Co", "Cl", "U", "N"], 0], ["Which element has the symbol Ni?", ["Lithium", "Sodium", "Neon", "Nickel"], 3], ["What is the chemical symbol for Copper?", ["Cu", "F", "K", "Ne"], 0], ["Which element has the symbol Zn?", ["Bromine", "Zinc", "Gold", "Iodine"], 1], ["What is the chemical symbol for Silver?", ["Fe", "Cr", "Au", "Ag"], 3], ["Which element has the symbol Sn?", ["Potassium", "Sulfur", "Tin", "Lead"], 2], ["What is the chemical symbol for Iodine?", ["Ag", "I", "Br", "C"], 1], ["Which element has the symbol Ba?", ["Oxygen", "Barium", "Uranium", "Neon"], 1], ["What is the chemical symbol for Platinum?", ["K", "Pt", "Zn", "C"], 1]]}},
{"id": "xqel4", "title": "Element Symbols 4", "cat": "brain", "catLabel": "Brain", "color": "#84cc16", "icon": "⚗️", "diff": "Hard", "time": "3–5 min", "desc": "Match chemical elements with their symbols — a quick chemistry workout.", "help": "Pick the correct symbol or element name. 9 questions per round.", "eng": "quiz", "cfg": {"q": [["What is the chemical symbol for Gold?", ["N", "Cl", "Au", "S"], 2], ["Which element has the symbol Hg?", ["Iron", "Sodium", "Mercury", "Magnesium"], 2], ["What is the chemical symbol for Lead?", ["H", "He", "Pb", "Na"], 2], ["Which element has the symbol U?", ["Silicon", "Helium", "Calcium", "Uranium"], 3], ["What is the chemical symbol for Tungsten?", ["W", "Ne", "B", "N"], 0], ["Which element has the symbol Cr?", ["Mercury", "Chromium", "Fluorine", "Manganese"], 1], ["What is the chemical symbol for Manganese?", ["Ni", "B", "Pb", "Mn"], 3], ["Which element has the symbol B?", ["Boron", "Barium", "Gold", "Fluorine"], 0], ["What is the chemical symbol for Bromine?", ["Cu", "O", "Br", "N"], 2]]}},
{"id": "xqvoc1", "title": "Vocabulary Builder 1", "cat": "word", "catLabel": "Word", "color": "#06b6d4", "icon": "📖", "diff": "Medium", "time": "3–5 min", "desc": "Grow your English vocabulary — set 1 of ten words with meanings.", "help": "Pick the correct meaning of each word. 10 questions.", "eng": "quiz", "cfg": {"q": [["What does 'rapid' mean?", ["very fast", "over there (old word)", "quick and light in movement", "a small waterfall"], 0], ["What does 'ancient' mean?", ["freedom", "a cure or solution", "very old", "a narrow sea inlet"], 2], ["What does 'brave' mean?", ["very weak", "over there (old word)", "not afraid", "extremely large"], 2], ["What does 'curious' mean?", ["empty, not occupied", "wanting to know", "freedom", "graceful and stylish"], 1], ["What does 'fragile' mean?", ["to light a fire", "hard to find", "easily broken", "gathering of crops"], 2], ["What does 'generous' mean?", ["easy to see", "not wide", "always faithful", "happy to give"], 3], ["What does 'honest' mean?", ["great enthusiasm", "to leave behind", "shy and nervous", "always truthful"], 3], ["What does 'journey' mean?", ["truly meant", "a long trip", "great wealth or luck", "to long for something"], 1], ["What does 'keen' mean?", ["not see-through", "strong and healthy", "very interested", "a glowing piece of coal"], 2], ["What does 'loyal' mean?", ["feeling thankful", "normal, usual", "very rich", "always faithful"], 3]]}},
{"id": "xqvoc2", "title": "Vocabulary Builder 2", "cat": "word", "catLabel": "Word", "color": "#f97316", "icon": "📖", "diff": "Medium", "time": "3–5 min", "desc": "Grow your English vocabulary — set 2 of ten words with meanings.", "help": "Pick the correct meaning of each word. 10 questions.", "eng": "quiz", "cfg": {"q": [["What does 'modest' mean?", ["quick and light in movement", "not boastful", "a guiding light", "stiff, not bending"], 1], ["What does 'narrow' mean?", ["not wide", "to copy someone", "wanting to know", "a narrow sea inlet"], 0], ["What does 'obvious' mean?", ["to walk without a goal", "very fast", "easy to see", "empty, not occupied"], 2], ["What does 'precise' mean?", ["very interested", "wanting to know", "bright and clear", "exact and accurate"], 3], ["What does 'quiet' mean?", ["freedom", "an advantage", "making little noise", "a quick look"], 2], ["What does 'rigid' mean?", ["strong and healthy", "boring and long", "a covered passage with shops", "stiff, not bending"], 3], ["What does 'sincere' mean?", ["truly meant", "not boastful", "looking young", "always truthful"], 0], ["What does 'timid' mean?", ["a narrow sea inlet", "shy and nervous", "being very poor", "fair treatment"], 1], ["What does 'urgent' mean?", ["making little noise", "a place of protection", "needing quick action", "to walk without a goal"], 2], ["What does 'vivid' mean?", ["light rain", "the same throughout", "bright and clear", "being very poor"], 2]]}},
{"id": "xqvoc3", "title": "Vocabulary Builder 3", "cat": "word", "catLabel": "Word", "color": "#0ea5e9", "icon": "📖", "diff": "Medium", "time": "3–5 min", "desc": "Grow your English vocabulary — set 3 of ten words with meanings.", "help": "Pick the correct meaning of each word. 10 questions.", "eng": "quiz", "cfg": {"q": [["What does 'wealthy' mean?", ["a glowing piece of coal", "to go down or refuse", "a long trip", "very rich"], 3], ["What does 'youthful' mean?", ["to light a fire", "looking young", "very weak", "shy and nervous"], 1], ["What does 'zealous' mean?", ["how good something is", "extremely large", "full of energy for a cause", "very fast"], 2], ["What does 'absurd' mean?", ["a cure or solution", "winning a contest", "silly, unreasonable", "not proud"], 2], ["What does 'banish' mean?", ["extremely large", "happy to give", "to send away forever", "not afraid"], 2], ["What does 'candid' mean?", ["gathering of crops", "frank and honest", "a guiding light", "graceful and stylish"], 1], ["What does 'drowsy' mean?", ["feeling sleepy", "boring and long", "not afraid", "graceful and stylish"], 0], ["What does 'eager' mean?", ["not wide", "the highest point", "extremely large", "wanting very much"], 3], ["What does 'feeble' mean?", ["the same throughout", "graceful and stylish", "light rain", "very weak"], 3], ["What does 'grateful' mean?", ["the only one of its kind", "very weak", "feeling thankful", "empty, not occupied"], 2]]}},
{"id": "xqvoc4", "title": "Vocabulary Builder 4", "cat": "word", "catLabel": "Word", "color": "#22c55e", "icon": "📖", "diff": "Medium", "time": "3–5 min", "desc": "Grow your English vocabulary — set 4 of ten words with meanings.", "help": "Pick the correct meaning of each word. 10 questions.", "eng": "quiz", "cfg": {"q": [["What does 'humble' mean?", ["to send away forever", "not proud", "the same throughout", "a place of protection"], 1], ["What does 'idle' mean?", ["not proud", "needing quick action", "not working", "exact and accurate"], 2], ["What does 'jolly' mean?", ["happy and cheerful", "always faithful", "bright and clear", "a narrow sea inlet"], 0], ["What does 'kindle' mean?", ["to light a fire", "grand and impressive", "a covered passage with shops", "a small waterfall"], 0], ["What does 'lucid' mean?", ["fair treatment", "bright and clear", "hard to find", "clear and understandable"], 3], ["What does 'mimic' mean?", ["quick and light in movement", "light rain", "to satisfy thirst", "to copy someone"], 3], ["What does 'nimble' mean?", ["grand and impressive", "strong and healthy", "land ruled by a king", "quick and light in movement"], 3], ["What does 'opaque' mean?", ["always faithful", "not see-through", "quick and light in movement", "not wide"], 1], ["What does 'plenty' mean?", ["a large amount", "land ruled by a king", "to send away forever", "a guiding light"], 0], ["What does 'quench' mean?", ["bright and clear", "a cure or solution", "to satisfy thirst", "a long trip"], 2]]}},
{"id": "xqvoc5", "title": "Vocabulary Builder 5", "cat": "word", "catLabel": "Word", "color": "#eab308", "icon": "📖", "diff": "Medium", "time": "3–5 min", "desc": "Grow your English vocabulary — set 5 of ten words with meanings.", "help": "Pick the correct meaning of each word. 10 questions.", "eng": "quiz", "cfg": {"q": [["What does 'robust' mean?", ["a cure or solution", "not boastful", "full of energy for a cause", "strong and healthy"], 3], ["What does 'scarce' mean?", ["hard to find", "the same throughout", "a great victory", "fair treatment"], 0], ["What does 'tedious' mean?", ["quick and light in movement", "boring and long", "great wealth or luck", "to catch and hold"], 1], ["What does 'unique' mean?", ["the only one of its kind", "very interested", "boring and long", "easy to see"], 0], ["What does 'vacant' mean?", ["a narrow sea inlet", "boring and long", "bright and clear", "empty, not occupied"], 3], ["What does 'wander' mean?", ["to go down or refuse", "to walk without a goal", "to satisfy thirst", "empty, not occupied"], 1], ["What does 'yearn' mean?", ["to satisfy thirst", "an advantage", "to long for something", "great enthusiasm"], 2], ["What does 'zenith' mean?", ["to long for something", "a place of protection", "gathering of crops", "the highest point"], 3], ["What does 'abandon' mean?", ["silly, unreasonable", "wanting very much", "to leave behind", "the only one of its kind"], 2], ["What does 'benefit' mean?", ["shy and nervous", "always faithful", "an advantage", "bright and clear"], 2]]}},
{"id": "xqvoc6", "title": "Vocabulary Builder 6", "cat": "word", "catLabel": "Word", "color": "#ec4899", "icon": "📖", "diff": "Medium", "time": "3–5 min", "desc": "Grow your English vocabulary — set 6 of ten words with meanings.", "help": "Pick the correct meaning of each word. 10 questions.", "eng": "quiz", "cfg": {"q": [["What does 'capture' mean?", ["the only one of its kind", "truly meant", "to catch and hold", "a glowing piece of coal"], 2], ["What does 'decline' mean?", ["fair treatment", "looking young", "silly, unreasonable", "to go down or refuse"], 3], ["What does 'elegant' mean?", ["graceful and stylish", "not proud", "a small group of trees", "fair treatment"], 0], ["What does 'fortune' mean?", ["not proud", "great wealth or luck", "feeling thankful", "winning a contest"], 1], ["What does 'glimpse' mean?", ["a quick look", "a guiding light", "the highest point", "fair treatment"], 0], ["What does 'harvest' mean?", ["great wealth or luck", "the same throughout", "gathering of crops", "a cure or solution"], 2], ["What does 'immense' mean?", ["happy and cheerful", "extremely large", "normal, usual", "always truthful"], 1], ["What does 'justice' mean?", ["stiff, not bending", "a great victory", "quick and light in movement", "fair treatment"], 3], ["What does 'kingdom' mean?", ["fair treatment", "a place of protection", "land ruled by a king", "needing quick action"], 2], ["What does 'liberty' mean?", ["empty, not occupied", "fair treatment", "freedom", "wanting to know"], 2]]}},
{"id": "xqvoc7", "title": "Vocabulary Builder 7", "cat": "word", "catLabel": "Word", "color": "#8b5cf6", "icon": "📖", "diff": "Medium", "time": "3–5 min", "desc": "Grow your English vocabulary — set 7 of ten words with meanings.", "help": "Pick the correct meaning of each word. 10 questions.", "eng": "quiz", "cfg": {"q": [["What does 'majestic' mean?", ["the highest point", "a cure or solution", "grand and impressive", "not proud"], 2], ["What does 'noble' mean?", ["strong and healthy", "very weak", "wanting to know", "having high moral qualities"], 3], ["What does 'ordinary' mean?", ["easily broken", "normal, usual", "needing quick action", "shy and nervous"], 1], ["What does 'poverty' mean?", ["grand and impressive", "fair treatment", "a small group of trees", "being very poor"], 3], ["What does 'quality' mean?", ["wanting very much", "happy and cheerful", "how good something is", "bright and clear"], 2], ["What does 'remedy' mean?", ["a large amount", "not proud", "stiff, not bending", "a cure or solution"], 3], ["What does 'shelter' mean?", ["land ruled by a king", "a place of protection", "very interested", "making little noise"], 1], ["What does 'triumph' mean?", ["a great victory", "a guiding light", "not proud", "a cure or solution"], 0], ["What does 'uniform' mean?", ["the same throughout", "to walk without a goal", "a small group of trees", "very fast"], 0], ["What does 'victory' mean?", ["silly, unreasonable", "a great victory", "winning a contest", "not boastful"], 2]]}},
{"id": "xqvoc8", "title": "Vocabulary Builder 8", "cat": "word", "catLabel": "Word", "color": "#ef4444", "icon": "📖", "diff": "Medium", "time": "3–5 min", "desc": "Grow your English vocabulary — set 8 of ten words with meanings.", "help": "Pick the correct meaning of each word. 10 questions.", "eng": "quiz", "cfg": {"q": [["What does 'wisdom' mean?", ["deep knowledge and judgment", "grand and impressive", "an advantage", "happy to give"], 0], ["What does 'yonder' mean?", ["not afraid", "very interested", "over there (old word)", "to walk without a goal"], 2], ["What does 'zeal' mean?", ["shy and nervous", "boring and long", "a small waterfall", "great enthusiasm"], 3], ["What does 'arcade' mean?", ["having high moral qualities", "freedom", "a covered passage with shops", "full of energy for a cause"], 2], ["What does 'beacon' mean?", ["not see-through", "easily broken", "a guiding light", "land ruled by a king"], 2], ["What does 'cascade' mean?", ["a small waterfall", "happy to give", "strong and healthy", "to satisfy thirst"], 0], ["What does 'drizzle' mean?", ["to send away forever", "light rain", "happy and cheerful", "easily broken"], 1], ["What does 'ember' mean?", ["a glowing piece of coal", "stiff, not bending", "boring and long", "clear and understandable"], 0], ["What does 'fjord' mean?", ["a narrow sea inlet", "an advantage", "the only one of its kind", "extremely large"], 0], ["What does 'grove' mean?", ["clear and understandable", "the highest point", "a place of protection", "a small group of trees"], 3]]}},
{"id": "xqsyn1", "title": "Synonyms Challenge 1", "cat": "word", "catLabel": "Word", "color": "#14b8a6", "icon": "🔤", "diff": "Medium", "time": "3–5 min", "desc": "Find the word with the same meaning — a classic vocabulary workout.", "help": "Pick the synonym for each word. 10 questions.", "eng": "quiz", "cfg": {"q": [["Which word means the same as 'happy'?", ["glad", "youthful", "choose", "finish"], 0], ["Which word means the same as 'fast'?", ["quick", "thought", "finish", "purchase"], 0], ["Which word means the same as 'big'?", ["silent", "difficult", "huge", "youthful"], 2], ["Which word means the same as 'smart'?", ["clever", "retain", "huge", "silent"], 0], ["Which word means the same as 'brave'?", ["clever", "hilarious", "weak", "bold"], 3], ["Which word means the same as 'begin'?", ["rapid", "drowsy", "start", "enormous"], 2], ["Which word means the same as 'end'?", ["youthful", "lazy", "silent", "finish"], 3], ["Which word means the same as 'buy'?", ["enormous", "purchase", "simple", "rude"], 1], ["Which word means the same as 'ask'?", ["inquire", "display", "youthful", "lazy"], 0], ["Which word means the same as 'help'?", ["assist", "bold", "vast", "silent"], 0]]}},
{"id": "xqsyn2", "title": "Synonyms Challenge 2", "cat": "word", "catLabel": "Word", "color": "#f43f5e", "icon": "🔤", "diff": "Medium", "time": "3–5 min", "desc": "Find the word with the same meaning — a classic vocabulary workout.", "help": "Pick the synonym for each word. 10 questions.", "eng": "quiz", "cfg": {"q": [["Which word means the same as 'show'?", ["tidy", "rude", "display", "thought"], 2], ["Which word means the same as 'build'?", ["construct", "quick", "rapid", "shatter"], 0], ["Which word means the same as 'break'?", ["shatter", "slim", "renowned", "purchase"], 0], ["Which word means the same as 'calm'?", ["chilly", "slow", "peaceful", "present"], 2], ["Which word means the same as 'cold'?", ["chilly", "silent", "bold", "inquire"], 0], ["Which word means the same as 'dark'?", ["start", "dim", "thought", "lazy"], 1], ["Which word means the same as 'easy'?", ["slim", "present", "simple", "sturdy"], 2], ["Which word means the same as 'famous'?", ["enormous", "drowsy", "chilly", "renowned"], 3], ["Which word means the same as 'funny'?", ["hilarious", "dim", "quick", "yell"], 0], ["Which word means the same as 'gift'?", ["slim", "wealthy", "inquire", "present"], 3]]}},
{"id": "xqsyn3", "title": "Synonyms Challenge 3", "cat": "word", "catLabel": "Word", "color": "#3b82f6", "icon": "🔤", "diff": "Medium", "time": "3–5 min", "desc": "Find the word with the same meaning — a classic vocabulary workout.", "help": "Pick the synonym for each word. 10 questions.", "eng": "quiz", "cfg": {"q": [["Which word means the same as 'hard'?", ["difficult", "tidy", "proud", "gentle"], 0], ["Which word means the same as 'idea'?", ["correct", "thought", "bold", "ancient"], 1], ["Which word means the same as 'join'?", ["silent", "lazy", "connect", "wealthy"], 2], ["Which word means the same as 'keep'?", ["inquire", "choose", "drowsy", "retain"], 3], ["Which word means the same as 'large'?", ["enormous", "display", "difficult", "present"], 0], ["Which word means the same as 'mistake'?", ["shatter", "start", "error", "simple"], 2], ["Which word means the same as 'neat'?", ["start", "tidy", "sturdy", "slow"], 1], ["Which word means the same as 'old'?", ["display", "ancient", "slow", "cruel"], 1], ["Which word means the same as 'pick'?", ["quick", "choose", "huge", "start"], 1], ["Which word means the same as 'quiet'?", ["slow", "tidy", "correct", "silent"], 3]]}},
{"id": "xqsyn4", "title": "Synonyms Challenge 4", "cat": "word", "catLabel": "Word", "color": "#84cc16", "icon": "🔤", "diff": "Medium", "time": "3–5 min", "desc": "Find the word with the same meaning — a classic vocabulary workout.", "help": "Pick the synonym for each word. 10 questions.", "eng": "quiz", "cfg": {"q": [["Which word means the same as 'rich'?", ["wealthy", "gloomy", "present", "rude"], 0], ["Which word means the same as 'sad'?", ["silent", "present", "bold", "gloomy"], 3], ["Which word means the same as 'shout'?", ["wealthy", "yell", "silent", "tidy"], 1], ["Which word means the same as 'sleepy'?", ["gentle", "drowsy", "difficult", "proud"], 1], ["Which word means the same as 'small'?", ["retain", "yell", "vast", "tiny"], 3], ["Which word means the same as 'strong'?", ["silent", "purchase", "sturdy", "renowned"], 2], ["Which word means the same as 'thin'?", ["slim", "finish", "clever", "hilarious"], 0], ["Which word means the same as 'true'?", ["dim", "difficult", "correct", "display"], 2], ["Which word means the same as 'win'?", ["triumph", "yell", "gloomy", "silent"], 0], ["Which word means the same as 'young'?", ["quick", "start", "youthful", "error"], 2]]}},
{"id": "xqant1", "title": "Antonyms Challenge 1", "cat": "word", "catLabel": "Word", "color": "#06b6d4", "icon": "🔀", "diff": "Medium", "time": "3–5 min", "desc": "Find the opposite meaning — opposites attract in this word game.", "help": "Pick the antonym for each word. 10 questions.", "eng": "quiz", "cfg": {"q": [["What is the opposite of 'hot'?", ["dim", "senior", "defeat", "cold"], 3], ["What is the opposite of 'fast'?", ["loose", "slow", "narrow", "smooth"], 1], ["What is the opposite of 'happy'?", ["sad", "modern", "departure", "pessimist"], 0], ["What is the opposite of 'brave'?", ["minimum", "cruel", "thin", "cowardly"], 3], ["What is the opposite of 'bright'?", ["dim", "division", "safety", "opaque"], 0], ["What is the opposite of 'begin'?", ["end", "dim", "cry", "gradual"], 0], ["What is the opposite of 'buy'?", ["smooth", "refuse", "sell", "warm"], 2], ["What is the opposite of 'ancient'?", ["cruel", "opaque", "modern", "export"], 2], ["What is the opposite of 'accept'?", ["narrow", "gradual", "minimum", "refuse"], 3], ["What is the opposite of 'arrival'?", ["departure", "refuse", "sweet", "export"], 0]]}},
{"id": "xqant2", "title": "Antonyms Challenge 2", "cat": "word", "catLabel": "Word", "color": "#f97316", "icon": "🔀", "diff": "Medium", "time": "3–5 min", "desc": "Find the opposite meaning — opposites attract in this word game.", "help": "Pick the antonym for each word. 10 questions.", "eng": "quiz", "cfg": {"q": [["What is the opposite of 'beautiful'?", ["ugly", "narrow", "gradual", "departure"], 0], ["What is the opposite of 'certain'?", ["unsure", "ugly", "warm", "minimum"], 0], ["What is the opposite of 'create'?", ["answer", "destroy", "gradual", "failure"], 1], ["What is the opposite of 'danger'?", ["smooth", "export", "cruel", "safety"], 3], ["What is the opposite of 'deep'?", ["bright", "sour", "rough", "shallow"], 3], ["What is the opposite of 'early'?", ["defeat", "late", "loose", "shrink"], 1], ["What is the opposite of 'easy'?", ["defeat", "private", "difficult", "ugly"], 2], ["What is the opposite of 'expand'?", ["sad", "division", "rough", "shrink"], 3], ["What is the opposite of 'fact'?", ["conflict", "fiction", "artificial", "temporary"], 1], ["What is the opposite of 'generous'?", ["artificial", "stingy", "gradual", "warm"], 1]]}},
{"id": "xqant3", "title": "Antonyms Challenge 3", "cat": "word", "catLabel": "Word", "color": "#0ea5e9", "icon": "🔀", "diff": "Medium", "time": "3–5 min", "desc": "Find the opposite meaning — opposites attract in this word game.", "help": "Pick the antonym for each word. 10 questions.", "eng": "quiz", "cfg": {"q": [["What is the opposite of 'guilty'?", ["innocent", "forget", "refuse", "sweet"], 0], ["What is the opposite of 'harmony'?", ["private", "conflict", "sharp", "forget"], 1], ["What is the opposite of 'import'?", ["export", "rude", "conflict", "failure"], 0], ["What is the opposite of 'junior'?", ["senior", "private", "destroy", "warm"], 0], ["What is the opposite of 'kind'?", ["cruel", "fiction", "stingy", "shallow"], 0], ["What is the opposite of 'laugh'?", ["export", "cry", "innocent", "private"], 1], ["What is the opposite of 'maximum'?", ["minimum", "smooth", "division", "failure"], 0], ["What is the opposite of 'natural'?", ["departure", "artificial", "sad", "fiction"], 1], ["What is the opposite of 'optimist'?", ["pessimist", "export", "loose", "temporary"], 0], ["What is the opposite of 'permanent'?", ["temporary", "safety", "failure", "destroy"], 0]]}},
{"id": "xqant4", "title": "Antonyms Challenge 4", "cat": "word", "catLabel": "Word", "color": "#22c55e", "icon": "🔀", "diff": "Medium", "time": "3–5 min", "desc": "Find the opposite meaning — opposites attract in this word game.", "help": "Pick the antonym for each word. 10 questions.", "eng": "quiz", "cfg": {"q": [["What is the opposite of 'polite'?", ["warm", "sell", "rude", "refuse"], 2], ["What is the opposite of 'public'?", ["shallow", "forget", "private", "sharp"], 2], ["What is the opposite of 'question'?", ["minimum", "conflict", "answer", "sweet"], 2], ["What is the opposite of 'rapid'?", ["gradual", "cold", "opaque", "ugly"], 0], ["What is the opposite of 'remember'?", ["forget", "destroy", "rude", "loose"], 0], ["What is the opposite of 'success'?", ["end", "failure", "cowardly", "loose"], 1], ["What is the opposite of 'transparent'?", ["minimum", "opaque", "unsure", "sad"], 1], ["What is the opposite of 'unity'?", ["fiction", "sad", "thick", "division"], 3], ["What is the opposite of 'victory'?", ["fiction", "conflict", "defeat", "temporary"], 2], ["What is the opposite of 'wide'?", ["modern", "shrink", "narrow", "destroy"], 2]]}},
{"id": "xqgk1", "title": "Science GK Quiz", "cat": "brain", "catLabel": "Brain", "color": "#eab308", "icon": "🔬", "diff": "Medium", "time": "3–5 min", "desc": "Ten questions on science gk — test your knowledge and learn something new.", "help": "Pick the correct answer for each question. 10 questions.", "eng": "quiz", "cfg": {"q": [["Which planet is known as the Red Planet?", ["Venus", "Mars", "Jupiter", "Mercury"], 1], ["What is H2O more commonly known as?", ["Salt", "Oxygen", "Water", "Hydrogen"], 2], ["How many legs does a spider have?", ["6", "8", "10", "4"], 1], ["What force keeps us on the ground?", ["Magnetism", "Friction", "Gravity", "Inertia"], 2], ["Which gas do plants absorb from the air?", ["Oxygen", "Nitrogen", "Carbon dioxide", "Helium"], 2], ["What is the boiling point of water at sea level?", ["90°C", "100°C", "120°C", "80°C"], 1], ["Which part of the cell contains DNA?", ["Ribosome", "Nucleus", "Membrane", "Cytoplasm"], 1], ["How many colours are in a rainbow?", ["5", "6", "7", "8"], 2], ["Which metal is liquid at room temperature?", ["Iron", "Mercury", "Copper", "Aluminium"], 1], ["What do bees produce?", ["Milk", "Silk", "Honey", "Wax only"], 2]]}},
{"id": "xqgk2", "title": "Space Explorer Quiz", "cat": "brain", "catLabel": "Brain", "color": "#ec4899", "icon": "🚀", "diff": "Medium", "time": "3–5 min", "desc": "Ten questions on space explorer — test your knowledge and learn something new.", "help": "Pick the correct answer for each question. 10 questions.", "eng": "quiz", "cfg": {"q": [["Who was the first person on the Moon?", ["Yuri Gagarin", "Neil Armstrong", "Buzz Aldrin", "Michael Collins"], 1], ["Which planet is biggest in our solar system?", ["Saturn", "Neptune", "Jupiter", "Earth"], 2], ["What is the closest star to Earth?", ["Proxima Centauri", "The Sun", "Sirius", "Vega"], 1], ["How many planets are in our solar system?", ["7", "8", "9", "10"], 1], ["Which planet has the largest rings?", ["Jupiter", "Uranus", "Saturn", "Neptune"], 2], ["What galaxy is Earth in?", ["Andromeda", "Milky Way", "Triangulum", "Whirlpool"], 1], ["Which planet is known as the Morning Star?", ["Mars", "Venus", "Mercury", "Jupiter"], 1], ["How long does Earth take to orbit the Sun?", ["30 days", "365 days", "12 weeks", "400 days"], 1], ["What does NASA stand for? (4th word)", ["Agency", "Administration", "Association", "Authority"], 1], ["Which moon is Earth's only natural satellite?", ["Titan", "Europa", "The Moon", "Phobos"], 2]]}},
{"id": "xqgk3", "title": "Animal Kingdom Quiz", "cat": "brain", "catLabel": "Brain", "color": "#8b5cf6", "icon": "🦁", "diff": "Medium", "time": "3–5 min", "desc": "Ten questions on animal kingdom — test your knowledge and learn something new.", "help": "Pick the correct answer for each question. 10 questions.", "eng": "quiz", "cfg": {"q": [["Which animal is the largest land animal?", ["Hippo", "African elephant", "Giraffe", "Rhino"], 1], ["How many hearts does an octopus have?", ["1", "2", "3", "4"], 2], ["Which bird cannot fly but swims?", ["Ostrich", "Penguin", "Kiwi", "Emu"], 1], ["What is a baby frog called?", ["Cub", "Pup", "Tadpole", "Calf"], 2], ["Which animal has black and white stripes?", ["Tiger", "Zebra", "Skunk", "Okapi"], 1], ["How many legs does an insect have?", ["8", "6", "4", "10"], 1], ["Which is the fastest land animal?", ["Lion", "Horse", "Cheetah", "Gazelle"], 2], ["What do pandas mainly eat?", ["Leaves", "Bamboo", "Grass", "Fruit"], 1], ["Which animal is known as man's best friend?", ["Cat", "Horse", "Dog", "Parrot"], 2], ["How long can a camel go without water? (approx)", ["2 days", "1 week", "2 weeks", "2 months"], 2]]}},
{"id": "xqgk4", "title": "Human Body Quiz", "cat": "brain", "catLabel": "Brain", "color": "#ef4444", "icon": "🫀", "diff": "Medium", "time": "3–5 min", "desc": "Ten questions on human body — test your knowledge and learn something new.", "help": "Pick the correct answer for each question. 10 questions.", "eng": "quiz", "cfg": {"q": [["How many bones are in the adult human body?", ["106", "206", "306", "406"], 1], ["Which organ pumps blood around the body?", ["Liver", "Brain", "Heart", "Lung"], 2], ["What is the largest organ of the human body?", ["Liver", "Skin", "Heart", "Brain"], 1], ["How many teeth does an adult usually have?", ["28", "30", "32", "36"], 2], ["Which sense do the ears give us?", ["Sight", "Hearing", "Smell", "Taste"], 1], ["What colour is blood inside veins before oxygen?", ["Blue-ish dark red", "Bright green", "Purple", "Black"], 0], ["Which part of the body produces insulin?", ["Liver", "Pancreas", "Kidney", "Spleen"], 1], ["How many chambers does the heart have?", ["2", "3", "4", "5"], 2], ["What do we call the bones of the back?", ["Ribs", "Skull", "Spine", "Femur"], 2], ["Which blood cells carry oxygen?", ["White cells", "Platelets", "Red cells", "Plasma"], 2]]}},
{"id": "xqgk5", "title": "Sports World Quiz", "cat": "brain", "catLabel": "Brain", "color": "#14b8a6", "icon": "🏆", "diff": "Medium", "time": "3–5 min", "desc": "Ten questions on sports world — test your knowledge and learn something new.", "help": "Pick the correct answer for each question. 10 questions.", "eng": "quiz", "cfg": {"q": [["How many players are in a football (soccer) team on the field?", ["9", "10", "11", "12"], 2], ["In which sport would you use a shuttlecock?", ["Tennis", "Badminton", "Squash", "Table tennis"], 1], ["How often are the Olympic Games held?", ["Every 2 years", "Every 3 years", "Every 4 years", "Every 5 years"], 2], ["Which country invented cricket?", ["India", "Australia", "England", "Pakistan"], 2], ["How many rings are on the Olympic flag?", ["4", "5", "6", "7"], 1], ["In tennis, what is a score of zero called?", ["Duck", "Love", "Nil", "Ace"], 1], ["Which sport is played at Wimbledon?", ["Golf", "Tennis", "Cricket", "Rugby"], 1], ["How long is a marathon, approximately?", ["26 km", "36 km", "42 km", "50 km"], 2], ["In which sport do players use a puck?", ["Lacrosse", "Ice hockey", "Curling", "Polo"], 1], ["How many holes are played in a standard round of golf?", ["9", "12", "18", "24"], 2]]}},
{"id": "xqgk6", "title": "Pakistan GK Quiz", "cat": "brain", "catLabel": "Brain", "color": "#f43f5e", "icon": "🇵🇰", "diff": "Medium", "time": "3–5 min", "desc": "Ten questions on pakistan gk — test your knowledge and learn something new.", "help": "Pick the correct answer for each question. 10 questions.", "eng": "quiz", "cfg": {"q": [["Who founded Pakistan?", ["Allama Iqbal", "Muhammad Ali Jinnah", "Liaquat Ali Khan", "Ayub Khan"], 1], ["In which year did Pakistan become independent?", ["1945", "1946", "1947", "1948"], 2], ["What is the national language of Pakistan?", ["Punjabi", "Urdu", "Sindhi", "Pashto"], 1], ["Which is the highest mountain in Pakistan?", ["Nanga Parbat", "K2", "Broad Peak", "Gasherbrum"], 1], ["What is the currency of Pakistan?", ["Taka", "Rupee", "Riyal", "Dinar"], 1], ["Which city is called the City of Lights?", ["Lahore", "Islamabad", "Karachi", "Multan"], 2], ["What is the national sport of Pakistan?", ["Cricket", "Hockey", "Football", "Squash"], 1], ["Which river is the longest in Pakistan?", ["Jhelum", "Chenab", "Indus", "Beas"], 2], ["Who wrote the national anthem of Pakistan?", ["Faiz Ahmed Faiz", "Hafeez Jalandhari", "Allama Iqbal", "Josh Malihabadi"], 1], ["Which desert is in Sindh, Pakistan?", ["Thal", "Thar", "Cholistan", "Kharan"], 1]]}},
{"id": "xqgk7", "title": "Islamic GK Quiz", "cat": "brain", "catLabel": "Brain", "color": "#3b82f6", "icon": "🕌", "diff": "Medium", "time": "3–5 min", "desc": "Ten questions on islamic gk — test your knowledge and learn something new.", "help": "Pick the correct answer for each question. 10 questions.", "eng": "quiz", "cfg": {"q": [["How many pillars of Islam are there?", ["3", "4", "5", "6"], 2], ["In which month do Muslims fast?", ["Shawwal", "Ramadan", "Muharram", "Rajab"], 1], ["How many chapters (surahs) are in the Quran?", ["110", "114", "116", "120"], 1], ["Which city is the holiest in Islam?", ["Madinah", "Jerusalem", "Makkah", "Baghdad"], 2], ["How many times a day do Muslims pray?", ["3", "4", "5", "7"], 2], ["Who was the first caliph of Islam?", ["Umar ibn Khattab", "Abu Bakr as-Siddiq", "Uthman ibn Affan", "Ali ibn Abi Talib"], 1], ["What is the first chapter of the Quran called?", ["Al-Baqarah", "Al-Fatiha", "Ya-Sin", "Al-Ikhlas"], 1], ["In which cave was the first revelation received?", ["Thawr", "Hira", "Nur", "Safa"], 1], ["What is Eid al-Fitr celebrated at the end of?", ["Ramadan", "Hajj season", "Muharram", "Safar"], 0], ["What does \"Islam\" literally mean?", ["Peace through submission", "Holy war", "Brotherhood", "Charity"], 0]]}},
{"id": "xqgk8", "title": "World History Quiz", "cat": "brain", "catLabel": "Brain", "color": "#84cc16", "icon": "📜", "diff": "Medium", "time": "3–5 min", "desc": "Ten questions on world history — test your knowledge and learn something new.", "help": "Pick the correct answer for each question. 10 questions.", "eng": "quiz", "cfg": {"q": [["In which year did World War II end?", ["1943", "1944", "1945", "1946"], 2], ["Who built the Great Wall?", ["Japan", "China", "Mongolia", "Korea"], 1], ["Which ancient civilisation built the pyramids of Giza?", ["Romans", "Greeks", "Egyptians", "Aztecs"], 2], ["Who was the first President of the USA?", ["Abraham Lincoln", "George Washington", "Thomas Jefferson", "John Adams"], 1], ["The Titanic sank in which year?", ["1905", "1912", "1918", "1923"], 1], ["Which empire was ruled by Julius Caesar?", ["Greek", "Ottoman", "Roman", "Persian"], 2], ["In which country did the Olympic Games begin?", ["Italy", "Greece", "France", "Egypt"], 1], ["Who painted the Mona Lisa?", ["Van Gogh", "Picasso", "Leonardo da Vinci", "Rembrandt"], 2], ["The Berlin Wall fell in which year?", ["1985", "1989", "1991", "1979"], 1], ["Which ship brought the Pilgrims to America in 1620?", ["Santa Maria", "Mayflower", "Endeavour", "Beagle"], 1]]}},
{"id": "xqgk9", "title": "Great Inventions Quiz", "cat": "brain", "catLabel": "Brain", "color": "#06b6d4", "icon": "💡", "diff": "Medium", "time": "3–5 min", "desc": "Ten questions on great inventions — test your knowledge and learn something new.", "help": "Pick the correct answer for each question. 10 questions.", "eng": "quiz", "cfg": {"q": [["Who is credited with inventing the telephone?", ["Edison", "Alexander Graham Bell", "Tesla", "Marconi"], 1], ["The first aeroplane flight was by which brothers?", ["Wright brothers", "Montgolfier brothers", "Lumière brothers", "Grimm brothers"], 0], ["Who invented the World Wide Web?", ["Bill Gates", "Tim Berners-Lee", "Steve Jobs", "Alan Turing"], 1], ["Penicillin, the first antibiotic, was discovered by?", ["Pasteur", "Fleming", "Lister", "Koch"], 1], ["Which invention is James Watt famous for improving?", ["Steam engine", "Telegraph", "Light bulb", "Radio"], 0], ["The printing press was developed by?", ["Da Vinci", "Gutenberg", "Galileo", "Newton"], 1], ["Who is known for the theory of relativity?", ["Newton", "Einstein", "Bohr", "Darwin"], 1], ["The first computer programmer was?", ["Ada Lovelace", "Charles Babbage", "Alan Turing", "Grace Hopper"], 0], ["Vaccination was pioneered by?", ["Edward Jenner", "Louis Pasteur", "Jonas Salk", "Robert Koch"], 0], ["Which device did Edison famously perfect in 1879?", ["Telephone", "Light bulb", "Phonograph", "Camera"], 1]]}},
{"id": "xqgk10", "title": "Food & Cooking Quiz", "cat": "brain", "catLabel": "Brain", "color": "#f97316", "icon": "🍳", "diff": "Medium", "time": "3–5 min", "desc": "Ten questions on food & cooking — test your knowledge and learn something new.", "help": "Pick the correct answer for each question. 10 questions.", "eng": "quiz", "cfg": {"q": [["Which fruit keeps the doctor away, according to the saying?", ["Banana", "Apple", "Orange", "Pear"], 1], ["Sushi is a traditional dish from which country?", ["China", "Korea", "Japan", "Thailand"], 2], ["What is the main ingredient in guacamole?", ["Tomato", "Avocado", "Onion", "Pepper"], 1], ["Which spice is known as the red gold?", ["Paprika", "Turmeric", "Saffron", "Chilli"], 2], ["How many minutes should you boil an egg for hard-boiled? (approx)", ["3", "5", "10", "20"], 2], ["Which country drinks the most tea per person?", ["India", "China", "Turkey", "UK"], 2], ["What is tofu made from?", ["Rice", "Soybeans", "Wheat", "Almonds"], 1], ["Which vegetable makes you cry when cut?", ["Potato", "Onion", "Garlic", "Leek"], 1], ["Pasta comes originally from which country?", ["France", "Italy", "Greece", "Spain"], 1], ["What is the hottest chilli pepper in the world? (well-known)", ["Jalapeño", "Habanero", "Carolina Reaper", "Ghost pepper"], 2]]}},
{"id": "xqgk11", "title": "Movies & Music Quiz", "cat": "brain", "catLabel": "Brain", "color": "#0ea5e9", "icon": "🎬", "diff": "Medium", "time": "3–5 min", "desc": "Ten questions on movies & music — test your knowledge and learn something new.", "help": "Pick the correct answer for each question. 10 questions.", "eng": "quiz", "cfg": {"q": [["Which film features a ship called the Titanic?", ["Avatar", "Titanic", "Poseidon", "Jaws"], 1], ["How many strings does a standard guitar have?", ["4", "5", "6", "7"], 2], ["Which instrument has 88 keys?", ["Organ", "Piano", "Accordion", "Harpsichord"], 1], ["Who played Jack in Titanic?", ["Brad Pitt", "Leonardo DiCaprio", "Tom Cruise", "Matt Damon"], 1], ["Which animated film features a snowman named Olaf?", ["Moana", "Frozen", "Tangled", "Brave"], 1], ["The Beatles were from which city?", ["London", "Liverpool", "Manchester", "Dublin"], 1], ["How many notes are in a musical octave?", ["7", "8", "10", "12"], 1], ["Which film series features Darth Vader?", ["Star Trek", "Star Wars", "Avatar", "Alien"], 1], ["A violin belongs to which instrument family?", ["Brass", "Woodwind", "Strings", "Percussion"], 2], ["Which singer is known as the King of Pop?", ["Elvis Presley", "Michael Jackson", "Prince", "Freddie Mercury"], 1]]}},
{"id": "xqgk12", "title": "Geography Quest Quiz", "cat": "brain", "catLabel": "Brain", "color": "#22c55e", "icon": "🌍", "diff": "Medium", "time": "3–5 min", "desc": "Ten questions on geography quest — test your knowledge and learn something new.", "help": "Pick the correct answer for each question. 10 questions.", "eng": "quiz", "cfg": {"q": [["Which is the largest continent by area?", ["Africa", "Asia", "Europe", "North America"], 1], ["Which is the longest river in the world?", ["Amazon", "Nile", "Yangtze", "Mississippi"], 1], ["Which is the largest desert in the world?", ["Sahara", "Gobi", "Antarctic desert", "Arabian"], 2], ["Mount Everest lies on the border of Nepal and?", ["India", "China", "Bhutan", "Pakistan"], 1], ["Which ocean is the largest?", ["Atlantic", "Indian", "Pacific", "Arctic"], 2], ["The Great Barrier Reef is near which country?", ["Brazil", "Australia", "South Africa", "Japan"], 1], ["Which country has the largest population?", ["China", "India", "USA", "Indonesia"], 1], ["Which is the smallest continent?", ["Europe", "Australia", "Antarctica", "Africa"], 1], ["The Panama Canal connects which two oceans?", ["Atlantic & Indian", "Pacific & Indian", "Atlantic & Pacific", "Arctic & Atlantic"], 2], ["Which African country was formerly known as Abyssinia?", ["Sudan", "Ethiopia", "Eritrea", "Somalia"], 1]]}},
{"id": "xqm1", "title": "Subtraction Sprint Quiz", "cat": "brain", "catLabel": "Brain", "color": "#eab308", "icon": "➖", "diff": "Medium", "time": "3–5 min", "desc": "Twelve subtraction problems against your own best score.", "help": "Pick the correct difference. 10 questions shown.", "eng": "quiz", "cfg": {"q": [["What is 376 − 166?", ["220", "223", "210", "209"], 2], ["What is 468 − 253?", ["215", "226", "212", "217"], 0], ["What is 172 − 38?", ["140", "134", "126", "141"], 1], ["What is 369 − 178?", ["183", "203", "191", "190"], 2], ["What is 396 − 292?", ["110", "93", "104", "116"], 2], ["What is 289 − 113?", ["183", "189", "176", "188"], 2], ["What is 314 − 263?", ["50", "53", "51", "41"], 2], ["What is 311 − 261?", ["38", "52", "50", "39"], 2], ["What is 297 − 112?", ["176", "185", "196", "193"], 1], ["What is 247 − 165?", ["81", "82", "72", "70"], 1], ["What is 322 − 65?", ["242", "258", "257", "264"], 2], ["What is 236 − 230?", ["6", "13", "20", "8"], 0]]}},
{"id": "xqm2", "title": "Division Drill Quiz", "cat": "brain", "catLabel": "Brain", "color": "#ec4899", "icon": "➗", "diff": "Medium", "time": "3–5 min", "desc": "Division practice with clean, fair numbers.", "help": "Pick the correct quotient. 10 questions shown.", "eng": "quiz", "cfg": {"q": [["What is 88 ÷ 11?", ["12", "5", "8", "7"], 2], ["What is 150 ÷ 10?", ["11", "12", "14", "15"], 3], ["What is 28 ÷ 4?", ["5", "3", "7", "9"], 2], ["What is 143 ÷ 11?", ["15", "13", "9", "10"], 1], ["What is 99 ÷ 11?", ["13", "9", "12", "6"], 1], ["What is 112 ÷ 7?", ["12", "18", "16", "14"], 2], ["What is 180 ÷ 9?", ["17", "21", "20", "16"], 2], ["What is 45 ÷ 9?", ["1", "3", "5", "2"], 2], ["What is 42 ÷ 6?", ["7", "4", "9", "3"], 0], ["What is 165 ÷ 11?", ["18", "15", "16", "19"], 1], ["What is 112 ÷ 8?", ["12", "14", "11", "15"], 1], ["What is 84 ÷ 6?", ["10", "17", "14", "18"], 2]]}},
{"id": "xqm3", "title": "Mixed Maths Quiz", "cat": "brain", "catLabel": "Brain", "color": "#8b5cf6", "icon": "🧮", "diff": "Medium", "time": "3–5 min", "desc": "A mix of addition, subtraction and multiplication.", "help": "Work out each answer and pick it. 10 questions shown.", "eng": "quiz", "cfg": {"q": [["What is 111 + 280?", ["378", "382", "377", "391"], 3], ["What is 6 × 4?", ["23", "15", "30", "24"], 3], ["What is 10 × 3?", ["31", "39", "30", "21"], 2], ["What is 94 + 79?", ["173", "187", "169", "163"], 0], ["What is 231 + 237?", ["456", "463", "478", "468"], 3], ["What is 247 + 224?", ["459", "472", "471", "480"], 2], ["What is 199 − 164?", ["21", "35", "26", "31"], 1], ["What is 390 + 173?", ["563", "564", "553", "560"], 0], ["What is 193 + 113?", ["317", "306", "313", "296"], 1], ["What is 14 × 8?", ["116", "112", "106", "110"], 1], ["What is 7 × 10?", ["70", "79", "77", "74"], 0], ["What is 356 + 181?", ["540", "537", "525", "535"], 1]]}},
{"id": "xqm4", "title": "Percentages Quiz", "cat": "brain", "catLabel": "Brain", "color": "#ef4444", "icon": "%", "diff": "Hard", "time": "3–5 min", "desc": "Percentage questions on round, friendly numbers.", "help": "Find the percentage of each amount. 10 questions shown.", "eng": "quiz", "cfg": {"q": [["What is 30% of 240?", ["71", "72", "76", "87"], 1], ["What is 10% of 80?", ["12", "7", "4", "8"], 3], ["What is 75% of 500?", ["282", "375", "425", "337"], 1], ["What is 15% of 240?", ["39", "41", "31", "36"], 3], ["What is 40% of 150?", ["48", "60", "76", "68"], 1], ["What is 10% of 300?", ["30", "23", "25", "37"], 0], ["What is 75% of 240?", ["149", "160", "180", "219"], 2], ["What is 25% of 200?", ["44", "50", "60", "55"], 1], ["What is 20% of 500?", ["100", "76", "78", "123"], 0], ["What is 40% of 50?", ["22", "20", "26", "14"], 1], ["What is 75% of 300?", ["260", "225", "263", "174"], 1], ["What is 20% of 50?", ["12", "6", "14", "10"], 3]]}},
{"id": "xqm5", "title": "Squares & Cubes Quiz", "cat": "brain", "catLabel": "Brain", "color": "#14b8a6", "icon": "🔢", "diff": "Hard", "time": "3–5 min", "desc": "Squares and cubes — how many do you know by heart?", "help": "Pick the correct value. 10 questions shown.", "eng": "quiz", "cfg": {"q": [["What is 11² (n squared)?", ["113", "121", "131", "128"], 1], ["What is 7² (n squared)?", ["46", "49", "54", "51"], 1], ["What is 4³ (n cubed)?", ["76", "70", "66", "64"], 3], ["What is 2³ (n cubed)?", ["1", "2", "8", "16"], 2], ["What is 14² (n squared)?", ["203", "196", "188", "192"], 1], ["What is 6³ (n cubed)?", ["216", "218", "220", "210"], 0], ["What is 7³ (n cubed)?", ["343", "351", "353", "337"], 0], ["What is 6³ (n cubed)?", ["210", "205", "216", "212"], 2], ["What is 5² (n squared)?", ["15", "25", "17", "32"], 1], ["What is 5² (n squared)?", ["19", "17", "25", "35"], 2], ["What is 6³ (n cubed)?", ["214", "224", "223", "216"], 3], ["What is 6² (n squared)?", ["45", "39", "46", "36"], 3]]}},
{"id": "xqm6", "title": "Fractions Quiz", "cat": "brain", "catLabel": "Brain", "color": "#f43f5e", "icon": "🍕", "diff": "Hard", "time": "3–5 min", "desc": "Compare fractions and pick the bigger slice.", "help": "Decide which fraction is larger. 10 questions shown.", "eng": "quiz", "cfg": {"q": [["Which fraction is bigger?", ["3/8", "3/4", "They are equal", "Cannot tell"], 1], ["Which fraction is bigger?", ["1/5", "4/5", "They are equal", "Cannot tell"], 1], ["Which fraction is bigger?", ["3/8", "1/2", "They are equal", "Cannot tell"], 1], ["Which fraction is bigger?", ["2/3", "4/5", "They are equal", "Cannot tell"], 1], ["Which fraction is bigger?", ["1/8", "1/3", "They are equal", "Cannot tell"], 1], ["Which fraction is bigger?", ["3/8", "2/3", "They are equal", "Cannot tell"], 1], ["Which fraction is bigger?", ["1/2", "3/5", "They are equal", "Cannot tell"], 1], ["Which fraction is bigger?", ["5/8", "5/8", "They are equal", "Cannot tell"], 1], ["Which fraction is bigger?", ["1/3", "5/8", "They are equal", "Cannot tell"], 1], ["Which fraction is bigger?", ["2/3", "2/3", "They are equal", "Cannot tell"], 1], ["Which fraction is bigger?", ["1/8", "1/6", "They are equal", "Cannot tell"], 1], ["Which fraction is bigger?", ["1/8", "1/6", "They are equal", "Cannot tell"], 1]]}},
{"id": "xqm7", "title": "Times Tables Pro Quiz", "cat": "brain", "catLabel": "Brain", "color": "#3b82f6", "icon": "✖️", "diff": "Medium", "time": "3–5 min", "desc": "The harder times tables — 6s to 15s.", "help": "Pick the correct product. 10 questions shown.", "eng": "quiz", "cfg": {"q": [["What is 8 × 12?", ["105", "96", "95", "92"], 1], ["What is 12 × 7?", ["81", "84", "85", "89"], 1], ["What is 8 × 6?", ["48", "41", "51", "42"], 0], ["What is 13 × 10?", ["130", "139", "128", "136"], 0], ["What is 6 × 4?", ["30", "28", "24", "15"], 2], ["What is 11 × 8?", ["89", "80", "94", "88"], 3], ["What is 6 × 4?", ["24", "28", "25", "16"], 0], ["What is 8 × 7?", ["58", "59", "50", "56"], 3], ["What is 9 × 9?", ["79", "81", "77", "83"], 1], ["What is 15 × 10?", ["152", "153", "150", "149"], 2], ["What is 13 × 4?", ["50", "58", "52", "55"], 2], ["What is 7 × 11?", ["85", "83", "77", "74"], 2]]}},
{"id": "xqm8", "title": "Money Maths Quiz", "cat": "brain", "catLabel": "Brain", "color": "#84cc16", "icon": "💰", "diff": "Medium", "time": "3–5 min", "desc": "Everyday money maths — totals, quantities and prices.", "help": "Work out the total cost. 10 questions shown.", "eng": "quiz", "cfg": {"q": [["If one item costs 200, what do 3 items cost?", ["584", "600", "623", "621"], 1], ["If one item costs 250, what do 6 items cost?", ["1452", "1500", "1514", "1445"], 1], ["If one item costs 250, what do 9 items cost?", ["2216", "2258", "2218", "2250"], 3], ["If one item costs 200, what do 8 items cost?", ["1624", "1650", "1551", "1600"], 3], ["If one item costs 120, what do 6 items cost?", ["720", "753", "669", "717"], 0], ["If one item costs 400, what do 8 items cost?", ["3180", "3159", "3182", "3200"], 3], ["If one item costs 200, what do 7 items cost?", ["1447", "1438", "1400", "1380"], 2], ["If one item costs 150, what do 8 items cost?", ["1192", "1180", "1170", "1200"], 3], ["If one item costs 800, what do 2 items cost?", ["1611", "1568", "1600", "1634"], 2], ["If one item costs 800, what do 3 items cost?", ["2383", "2418", "2378", "2400"], 3], ["If one item costs 500, what do 7 items cost?", ["3476", "3468", "3483", "3500"], 3], ["If one item costs 250, what do 2 items cost?", ["445", "500", "469", "484"], 1]]}},
{"id": "xqs1", "title": "Sequences: Adding Up", "cat": "brain", "catLabel": "Brain", "color": "#06b6d4", "icon": "🔢", "diff": "Hard", "time": "3–6 min", "desc": "Spot the pattern and find the next number in each sequence.", "help": "Work out the rule, then pick the next number. 10 sequences.", "eng": "seq", "cfg": {"q": [["13, 28, 43, 58, … ?", ["78", "66", "67", "73"], 3], ["9, 19, 29, 39, … ?", ["49", "51", "48", "46"], 0], ["22, 25, 28, 31, … ?", ["34", "38", "39", "35"], 0], ["39, 48, 57, 66, … ?", ["75", "71", "76", "74"], 0], ["2, 9, 16, 23, … ?", ["26", "30", "32", "23"], 1], ["11, 24, 37, 50, … ?", ["65", "63", "59", "69"], 1], ["39, 42, 45, 48, … ?", ["51", "44", "54", "50"], 0], ["22, 36, 50, 64, … ?", ["82", "84", "86", "78"], 3], ["39, 42, 45, 48, … ?", ["43", "49", "51", "57"], 2], ["15, 24, 33, 42, … ?", ["48", "51", "53", "59"], 1]]}},
{"id": "xqs2", "title": "Sequences: Doubling Up", "cat": "brain", "catLabel": "Brain", "color": "#f97316", "icon": "🔢", "diff": "Hard", "time": "3–6 min", "desc": "Spot the pattern and find the next number in each sequence.", "help": "Work out the rule, then pick the next number. 10 sequences.", "eng": "seq", "cfg": {"q": [["2, 6, 18, 54, … ?", ["159", "179", "150", "162"], 3], ["3, 6, 12, 24, … ?", ["66", "35", "48", "44"], 2], ["1, 2, 4, 8, … ?", ["28", "8", "9", "16"], 3], ["1, 2, 4, 8, … ?", ["5", "9", "21", "16"], 3], ["1, 2, 4, 8, … ?", ["29", "16", "30", "17"], 1], ["2, 6, 18, 54, … ?", ["162", "177", "160", "152"], 0], ["1, 2, 4, 8, … ?", ["16", "29", "2", "3"], 0], ["3, 9, 27, 81, … ?", ["252", "263", "243", "242"], 2], ["1, 3, 9, 27, … ?", ["75", "81", "100", "73"], 1], ["2, 6, 18, 54, … ?", ["174", "168", "154", "162"], 3]]}},
{"id": "xqs3", "title": "Sequences: Square Numbers", "cat": "brain", "catLabel": "Brain", "color": "#0ea5e9", "icon": "🔢", "diff": "Hard", "time": "3–6 min", "desc": "Spot the pattern and find the next number in each sequence.", "help": "Work out the rule, then pick the next number. 10 sequences.", "eng": "seq", "cfg": {"q": [["9, 16, 25, 36, … ?", ["41", "50", "52", "49"], 3], ["16, 25, 36, 49, … ?", ["74", "55", "64", "65"], 2], ["9, 16, 25, 36, … ?", ["47", "50", "49", "46"], 2], ["49, 64, 81, 100, … ?", ["121", "115", "118", "127"], 0], ["36, 49, 64, 81, … ?", ["100", "88", "93", "104"], 0], ["9, 16, 25, 36, … ?", ["59", "49", "46", "37"], 1], ["4, 9, 16, 25, … ?", ["39", "36", "48", "32"], 1], ["4, 9, 16, 25, … ?", ["31", "44", "32", "36"], 3], ["4, 9, 16, 25, … ?", ["36", "44", "35", "39"], 0], ["36, 49, 64, 81, … ?", ["97", "110", "100", "102"], 2]]}},
{"id": "xqs4", "title": "Sequences: Fibonacci Style", "cat": "brain", "catLabel": "Brain", "color": "#22c55e", "icon": "🔢", "diff": "Hard", "time": "3–6 min", "desc": "Spot the pattern and find the next number in each sequence.", "help": "Work out the rule, then pick the next number. 10 sequences.", "eng": "seq", "cfg": {"q": [["3, 1, 4, 5, 9, … ?", ["16", "17", "14", "13"], 2], ["5, 1, 6, 7, 13, … ?", ["20", "26", "25", "16"], 0], ["2, 1, 3, 4, 7, … ?", ["11", "8", "17", "9"], 0], ["3, 2, 5, 7, 12, … ?", ["18", "21", "24", "19"], 3], ["4, 1, 5, 6, 11, … ?", ["19", "23", "17", "16"], 2], ["1, 4, 5, 9, 14, … ?", ["29", "27", "23", "20"], 2], ["2, 3, 5, 8, 13, … ?", ["21", "17", "24", "18"], 0], ["2, 3, 5, 8, 13, … ?", ["26", "21", "19", "20"], 1], ["5, 1, 6, 7, 13, … ?", ["16", "20", "25", "21"], 1], ["5, 5, 10, 15, 25, … ?", ["39", "38", "40", "42"], 2]]}},
{"id": "xqs5", "title": "Sequences: Counting Down", "cat": "brain", "catLabel": "Brain", "color": "#eab308", "icon": "🔢", "diff": "Hard", "time": "3–6 min", "desc": "Spot the pattern and find the next number in each sequence.", "help": "Work out the rule, then pick the next number. 10 sequences.", "eng": "seq", "cfg": {"q": [["87, 83, 79, 75, … ?", ["75", "66", "73", "71"], 3], ["95, 87, 79, 71, … ?", ["56", "60", "71", "63"], 3], ["110, 103, 96, 89, … ?", ["79", "82", "89", "90"], 1], ["99, 87, 75, 63, … ?", ["51", "50", "57", "52"], 0], ["61, 53, 45, 37, … ?", ["29", "34", "37", "25"], 0], ["109, 101, 93, 85, … ?", ["77", "81", "73", "84"], 0], ["108, 97, 86, 75, … ?", ["71", "64", "62", "65"], 1], ["71, 65, 59, 53, … ?", ["47", "46", "48", "51"], 0], ["92, 83, 74, 65, … ?", ["56", "50", "55", "64"], 0], ["82, 77, 72, 67, … ?", ["63", "62", "58", "64"], 1]]}},
{"id": "xqs6", "title": "Sequences: Up and Down", "cat": "brain", "catLabel": "Brain", "color": "#ec4899", "icon": "🔢", "diff": "Hard", "time": "3–6 min", "desc": "Spot the pattern and find the next number in each sequence.", "help": "Work out the rule, then pick the next number. 10 sequences.", "eng": "seq", "cfg": {"q": [["9, 15, 9, 15, … ?", ["14", "9", "5", "3"], 1], ["3, 8, 5, 10, … ?", ["11", "7", "10", "13"], 1], ["17, 23, 17, 23, … ?", ["20", "22", "16", "17"], 3], ["13, 19, 13, 19, … ?", ["15", "13", "19", "16"], 1], ["4, 12, 6, 14, … ?", ["8", "14", "2", "11"], 0], ["15, 17, 12, 14, … ?", ["9", "3", "15", "6"], 0], ["8, 12, 9, 13, … ?", ["10", "6", "4", "16"], 0], ["5, 10, 7, 12, … ?", ["9", "3", "13", "12"], 0], ["17, 20, 16, 19, … ?", ["11", "9", "10", "15"], 3], ["19, 25, 21, 27, … ?", ["25", "23", "21", "27"], 1]]}},
{"id": "xqs7", "title": "Sequences: Cube Numbers", "cat": "brain", "catLabel": "Brain", "color": "#8b5cf6", "icon": "🔢", "diff": "Hard", "time": "3–6 min", "desc": "Spot the pattern and find the next number in each sequence.", "help": "Work out the rule, then pick the next number. 10 sequences.", "eng": "seq", "cfg": {"q": [["1, 8, 27, 64, … ?", ["114", "125", "136", "124"], 1], ["8, 27, 64, 125, … ?", ["216", "211", "200", "237"], 0], ["64, 125, 216, 343, … ?", ["494", "488", "512", "513"], 2], ["125, 216, 343, 512, … ?", ["708", "729", "728", "721"], 1], ["1, 8, 27, 64, … ?", ["142", "131", "98", "125"], 3], ["64, 125, 216, 343, … ?", ["501", "526", "512", "524"], 2], ["1, 8, 27, 64, … ?", ["117", "118", "125", "106"], 2], ["1, 8, 27, 64, … ?", ["105", "150", "154", "125"], 3], ["1, 8, 27, 64, … ?", ["111", "138", "102", "125"], 3], ["64, 125, 216, 343, … ?", ["534", "505", "502", "512"], 3]]}},
{"id": "xqs8", "title": "Sequences: Prime Numbers", "cat": "brain", "catLabel": "Brain", "color": "#ef4444", "icon": "🔢", "diff": "Hard", "time": "3–6 min", "desc": "Spot the pattern and find the next number in each sequence.", "help": "Work out the rule, then pick the next number. 10 sequences.", "eng": "seq", "cfg": {"q": [["29, 31, 37, 41, … ?", ["38", "40", "39", "43"], 3], ["7, 11, 13, 17, … ?", ["18", "16", "19", "22"], 2], ["13, 17, 19, 23, … ?", ["28", "23", "31", "29"], 3], ["3, 5, 7, 11, … ?", ["16", "9", "13", "19"], 2], ["5, 7, 11, 13, … ?", ["21", "14", "23", "17"], 3], ["2, 3, 5, 7, … ?", ["8", "11", "15", "5"], 1], ["13, 17, 19, 23, … ?", ["29", "31", "25", "33"], 0], ["17, 19, 23, 29, … ?", ["30", "29", "25", "31"], 3], ["29, 31, 37, 41, … ?", ["43", "45", "46", "37"], 0], ["3, 5, 7, 11, … ?", ["17", "12", "13", "19"], 2]]}},
{"id": "xh1", "title": "Hangman: Animal World", "cat": "word", "catLabel": "Word", "color": "#14b8a6", "icon": "🐘", "diff": "Medium", "time": "2–4 min", "desc": "Guess the animals word letter by letter before the drawing is complete.", "help": "Tap letters to guess the word. Wrong guesses add to the hangman — 6 wrong and it is over.", "eng": "hangman", "cfg": {"words": ["ELEPHANT", "GIRAFFE", "PENGUIN", "DOLPHIN", "OCTOPUS", "CHEETAH", "BUFFALO", "RACCOON", "ZEBRA", "KOALA", "PANDA", "OTTER", "WALRUS", "CAMEL", "DONKEY", "TURTLE", "RABBIT", "MONKEY", "GORILLA", "JAGUAR"]}},
{"id": "xh2", "title": "Hangman: Birds", "cat": "word", "catLabel": "Word", "color": "#f43f5e", "icon": "🦅", "diff": "Medium", "time": "2–4 min", "desc": "Guess the birds word letter by letter before the drawing is complete.", "help": "Tap letters to guess the word. Wrong guesses add to the hangman — 6 wrong and it is over.", "eng": "hangman", "cfg": {"words": ["PARROT", "SPARROW", "EAGLE", "FALCON", "PIGEON", "PEACOCK", "FLAMINGO", "OSTRICH", "VULTURE", "SEAGULL", "WOODPECKER", "KINGFISHER", "NIGHTINGALE", "PELICAN", "TOUCAN", "ROBIN", "RAVEN", "HERON", "STORK", "PUFFIN"]}},
{"id": "xh3", "title": "Hangman: Fruits", "cat": "word", "catLabel": "Word", "color": "#3b82f6", "icon": "🍌", "diff": "Medium", "time": "2–4 min", "desc": "Guess the fruits word letter by letter before the drawing is complete.", "help": "Tap letters to guess the word. Wrong guesses add to the hangman — 6 wrong and it is over.", "eng": "hangman", "cfg": {"words": ["BANANA", "ORANGE", "MANGO", "PAPAYA", "GUAVA", "LYCHEE", "PEACH", "MELON", "APRICOT", "COCONUT", "AVOCADO", "CHERRY", "LEMON", "GRAPE", "APPLE", "WALNUT", "ALMOND", "CASHEW", "RAISIN", "TAMARIND"]}},
{"id": "xh4", "title": "Hangman: Vegetables", "cat": "word", "catLabel": "Word", "color": "#84cc16", "icon": "🥕", "diff": "Medium", "time": "2–4 min", "desc": "Guess the vegetables word letter by letter before the drawing is complete.", "help": "Tap letters to guess the word. Wrong guesses add to the hangman — 6 wrong and it is over.", "eng": "hangman", "cfg": {"words": ["CARROT", "POTATO", "TOMATO", "ONION", "GARLIC", "GINGER", "PEPPER", "CABBAGE", "SPINACH", "PUMPKIN", "CUCUMBER", "RADISH", "BEETROOT", "BRINJAL", "OKRA", "CAULIFLOWER", "LETTUCE", "TURNIP", "YAM", "PEAS"]}},
{"id": "xh5", "title": "Hangman: World Countries", "cat": "word", "catLabel": "Word", "color": "#06b6d4", "icon": "🌍", "diff": "Medium", "time": "2–4 min", "desc": "Guess the countries word letter by letter before the drawing is complete.", "help": "Tap letters to guess the word. Wrong guesses add to the hangman — 6 wrong and it is over.", "eng": "hangman", "cfg": {"words": ["PAKISTAN", "AUSTRALIA", "GERMANY", "ARGENTINA", "THAILAND", "PORTUGAL", "ETHIOPIA", "COLOMBIA", "MALAYSIA", "INDONESIA", "PHILIPPINES", "UKRAINE", "MOROCCO", "ALGERIA", "NIGERIA", "KENYA", "UGANDA", "TANZANIA", "ZIMBABWE", "MOZAMBIQUE"]}},
{"id": "xh6", "title": "Hangman: Cities", "cat": "word", "catLabel": "Word", "color": "#f97316", "icon": "🏙️", "diff": "Medium", "time": "2–4 min", "desc": "Guess the cities word letter by letter before the drawing is complete.", "help": "Tap letters to guess the word. Wrong guesses add to the hangman — 6 wrong and it is over.", "eng": "hangman", "cfg": {"words": ["LONDON", "PARIS", "TOKYO", "DUBAI", "SYDNEY", "TORONTO", "BERLIN", "MADRID", "LISBON", "CAIRO", "DELHI", "MUMBAI", "KARACHI", "LAHORE", "DHAKA", "KABUL", "TEHRAN", "RIYADH", "VIENNA", "PRAGUE"]}},
{"id": "xh7", "title": "Hangman: Jobs", "cat": "word", "catLabel": "Word", "color": "#0ea5e9", "icon": "💼", "diff": "Medium", "time": "2–4 min", "desc": "Guess the jobs word letter by letter before the drawing is complete.", "help": "Tap letters to guess the word. Wrong guesses add to the hangman — 6 wrong and it is over.", "eng": "hangman", "cfg": {"words": ["DOCTOR", "TEACHER", "FARMER", "PILOT", "LAWYER", "BAKER", "TAILOR", "BARBER", "DRIVER", "WRITER", "SINGER", "ACTOR", "PAINTER", "PLUMBER", "ENGINEER", "SCIENTIST", "JOURNALIST", "PHOTOGRAPHER", "ELECTRICIAN", "CARPENTER"]}},
{"id": "xh8", "title": "Hangman: Sports", "cat": "word", "catLabel": "Word", "color": "#22c55e", "icon": "🏅", "diff": "Medium", "time": "2–4 min", "desc": "Guess the sports word letter by letter before the drawing is complete.", "help": "Tap letters to guess the word. Wrong guesses add to the hangman — 6 wrong and it is over.", "eng": "hangman", "cfg": {"words": ["CRICKET", "FOOTBALL", "HOCKEY", "TENNIS", "BOXING", "WRESTLING", "BADMINTON", "SQUASH", "RUGBY", "CYCLING", "SWIMMING", "SKATING", "ARCHERY", "FENCING", "ROWING", "SAILING", "CLIMBING", "KARATE", "JUDO", "GOLF"]}},
{"id": "xh9", "title": "Hangman: Vehicles", "cat": "word", "catLabel": "Word", "color": "#eab308", "icon": "🚁", "diff": "Medium", "time": "2–4 min", "desc": "Guess the vehicles word letter by letter before the drawing is complete.", "help": "Tap letters to guess the word. Wrong guesses add to the hangman — 6 wrong and it is over.", "eng": "hangman", "cfg": {"words": ["HELICOPTER", "AIRPLANE", "BICYCLE", "MOTORCYCLE", "TRACTOR", "FERRY", "YACHT", "SUBMARINE", "SCOOTER", "RICKSHAW", "BALLOON", "TRAIN", "TRUCK", "AMBULANCE", "CARAVAN", "CANOES", "ROCKET", "GLIDER", "TRAM", "JEEP"]}},
{"id": "xh10", "title": "Hangman: Kitchen", "cat": "word", "catLabel": "Word", "color": "#ec4899", "icon": "🍳", "diff": "Medium", "time": "2–4 min", "desc": "Guess the kitchen word letter by letter before the drawing is complete.", "help": "Tap letters to guess the word. Wrong guesses add to the hangman — 6 wrong and it is over.", "eng": "hangman", "cfg": {"words": ["KETTLE", "TOASTER", "BLENDER", "FREEZER", "STOVE", "KNIFE", "SPOON", "PLATE", "BOTTLE", "LADLE", "COLANDER", "GRATER", "PEELER", "SKILLET", "SAUCEPAN", "CUTLERY", "NAPKIN", "APRON", "OVEN", "JUG"]}},
{"id": "xh11", "title": "Hangman: Body Parts", "cat": "word", "catLabel": "Word", "color": "#8b5cf6", "icon": "🦵", "diff": "Medium", "time": "2–4 min", "desc": "Guess the body parts word letter by letter before the drawing is complete.", "help": "Tap letters to guess the word. Wrong guesses add to the hangman — 6 wrong and it is over.", "eng": "hangman", "cfg": {"words": ["SHOULDER", "ELBOW", "WRIST", "ANKLE", "KIDNEY", "LIVER", "HEART", "BRAIN", "MUSCLE", "FOREHEAD", "EYELASH", "NOSTRIL", "TONGUE", "FINGER", "THUMB", "CHEEK", "RIBCAGE", "COLLAR", "PALM", "HEEL"]}},
{"id": "xh12", "title": "Hangman: Nature", "cat": "word", "catLabel": "Word", "color": "#ef4444", "icon": "🏔️", "diff": "Medium", "time": "2–4 min", "desc": "Guess the nature word letter by letter before the drawing is complete.", "help": "Tap letters to guess the word. Wrong guesses add to the hangman — 6 wrong and it is over.", "eng": "hangman", "cfg": {"words": ["MOUNTAIN", "RIVER", "VALLEY", "DESERT", "FOREST", "ISLAND", "VOLCANO", "GLACIER", "WATERFALL", "MEADOW", "JUNGLE", "TUNDRA", "CANYON", "LAGOON", "OASIS", "BEACH", "COAST", "CLIFF", "CAVE", "POND"]}},
{"id": "xh13", "title": "Hangman: Space", "cat": "word", "catLabel": "Word", "color": "#14b8a6", "icon": "🪐", "diff": "Medium", "time": "2–4 min", "desc": "Guess the space word letter by letter before the drawing is complete.", "help": "Tap letters to guess the word. Wrong guesses add to the hangman — 6 wrong and it is over.", "eng": "hangman", "cfg": {"words": ["PLANET", "GALAXY", "COMET", "ASTEROID", "METEOR", "SATURN", "JUPITER", "VENUS", "MERCURY", "NEPTUNE", "URANUS", "TELESCOPE", "ASTRONAUT", "ORBIT", "ECLIPSE", "NEBULA", "COSMOS", "ROCKET", "SATELLITE", "LUNAR"]}},
{"id": "xh14", "title": "Hangman: School", "cat": "word", "catLabel": "Word", "color": "#f43f5e", "icon": "🎒", "diff": "Medium", "time": "2–4 min", "desc": "Guess the school word letter by letter before the drawing is complete.", "help": "Tap letters to guess the word. Wrong guesses add to the hangman — 6 wrong and it is over.", "eng": "hangman", "cfg": {"words": ["TEACHER", "STUDENT", "PENCIL", "ERASER", "RULER", "NOTEBOOK", "BACKPACK", "LESSON", "HOMEWORK", "LIBRARY", "CLASSROOM", "BLACKBOARD", "COMPASS", "GEOMETRY", "ALGEBRA", "HISTORY", "SCIENCE", "GEOGRAPHY", "GRAMMAR", "EXAM"]}},
{"id": "xh15", "title": "Hangman: Weather", "cat": "word", "catLabel": "Word", "color": "#3b82f6", "icon": "⛈️", "diff": "Medium", "time": "2–4 min", "desc": "Guess the weather word letter by letter before the drawing is complete.", "help": "Tap letters to guess the word. Wrong guesses add to the hangman — 6 wrong and it is over.", "eng": "hangman", "cfg": {"words": ["THUNDER", "LIGHTNING", "RAINBOW", "CYCLONE", "MONSOON", "BREEZE", "DRIZZLE", "HAILSTORM", "SNOWFALL", "TEMPEST", "HURRICANE", "TORNADO", "FROST", "CLOUD", "SUNSHINE", "OVERCAST", "HUMIDITY", "PRESSURE", "SHOWER", "GALE"]}},
{"id": "xh16", "title": "Hangman: Music", "cat": "word", "catLabel": "Word", "color": "#84cc16", "icon": "🎸", "diff": "Medium", "time": "2–4 min", "desc": "Guess the music word letter by letter before the drawing is complete.", "help": "Tap letters to guess the word. Wrong guesses add to the hangman — 6 wrong and it is over.", "eng": "hangman", "cfg": {"words": ["GUITAR", "PIANO", "VIOLIN", "TRUMPET", "FLUTE", "DRUMS", "HARMONIUM", "TABLA", "SITAR", "SAXOPHONE", "CLARINET", "CELLO", "BANJO", "ORGAN", "ACCORDION", "CONCERT", "MELODY", "RHYTHM", "TEMPO", "CHORUS"]}},
{"id": "xh17", "title": "Hangman: Sea Life", "cat": "word", "catLabel": "Word", "color": "#06b6d4", "icon": "🐙", "diff": "Medium", "time": "2–4 min", "desc": "Guess the sea life word letter by letter before the drawing is complete.", "help": "Tap letters to guess the word. Wrong guesses add to the hangman — 6 wrong and it is over.", "eng": "hangman", "cfg": {"words": ["OCTOPUS", "JELLYFISH", "STARFISH", "SEAHORSE", "CRAB", "LOBSTER", "SHRIMP", "OYSTER", "CORAL", "SHARK", "WHALE", "DOLPHIN", "TURTLE", "PENGUIN", "SEAGULL", "PELICAN", "WALRUS", "SQUID", "ANCHOR", "CLAM"]}},
{"id": "xh18", "title": "Hangman: Insects", "cat": "word", "catLabel": "Word", "color": "#f97316", "icon": "🦋", "diff": "Medium", "time": "2–4 min", "desc": "Guess the insects word letter by letter before the drawing is complete.", "help": "Tap letters to guess the word. Wrong guesses add to the hangman — 6 wrong and it is over.", "eng": "hangman", "cfg": {"words": ["BUTTERFLY", "DRAGONFLY", "LADYBIRD", "GRASSHOPPER", "CRICKET", "BEETLE", "SPIDER", "SCORPION", "CENTIPEDE", "EARTHWORM", "SNAIL", "MOSQUITO", "FIREFLY", "HORNET", "TERMITE", "COCKROACH", "SILKWORM", "MOTH", "WASP", "ANT"]}},
{"id": "xh19", "title": "Hangman: At Home", "cat": "word", "catLabel": "Word", "color": "#0ea5e9", "icon": "🏠", "diff": "Medium", "time": "2–4 min", "desc": "Guess the at home word letter by letter before the drawing is complete.", "help": "Tap letters to guess the word. Wrong guesses add to the hangman — 6 wrong and it is over.", "eng": "hangman", "cfg": {"words": ["SOFA", "ARMCHAIR", "CURTAIN", "CARPET", "MIRROR", "CLOCK", "CANDLE", "PILLOW", "BLANKET", "MATTRESS", "WARDROBE", "BOOKSHELF", "DOORBELL", "WINDOW", "BALCONY", "TERRACE", "GARDEN", "GARAGE", "BASEMENT", "LAMP"]}},
{"id": "xh20", "title": "Hangman: Colours", "cat": "word", "catLabel": "Word", "color": "#22c55e", "icon": "🎨", "diff": "Medium", "time": "2–4 min", "desc": "Guess the colours word letter by letter before the drawing is complete.", "help": "Tap letters to guess the word. Wrong guesses add to the hangman — 6 wrong and it is over.", "eng": "hangman", "cfg": {"words": ["CRIMSON", "SCARLET", "VIOLET", "INDIGO", "TURQUOISE", "MAGENTA", "MAROON", "BEIGE", "GOLDEN", "SILVER", "BRONZE", "COPPER", "AZURE", "IVORY", "CORAL", "LILAC", "OLIVE", "AMBER", "TEAL", "RUBY"]}},
{"id": "xa1", "title": "Anagram: Animals", "cat": "word", "catLabel": "Word", "color": "#eab308", "icon": "🦓", "diff": "Medium", "time": "2–4 min", "desc": "Unscramble ten animals words against the clock in your head.", "help": "Rearrange the scrambled letters to form the word. Type or tap the letters in order.", "eng": "anagram", "cfg": {"words": ["TIGER", "ZEBRA", "CAMEL", "OTTER", "PANDA", "KOALA", "MOOSE", "BISON", "HYENA", "LLAMA"]}},
{"id": "xa2", "title": "Anagram: Food", "cat": "word", "catLabel": "Word", "color": "#ec4899", "icon": "🍔", "diff": "Medium", "time": "2–4 min", "desc": "Unscramble ten food words against the clock in your head.", "help": "Rearrange the scrambled letters to form the word. Type or tap the letters in order.", "eng": "anagram", "cfg": {"words": ["BURGER", "MANGO", "APPLE", "GRAPE", "LEMON", "MELON", "PEACH", "OLIVE", "CURRY", "KEBAB"]}},
{"id": "xa3", "title": "Anagram: Countries", "cat": "word", "catLabel": "Word", "color": "#8b5cf6", "icon": "🗺️", "diff": "Medium", "time": "2–4 min", "desc": "Unscramble ten countries words against the clock in your head.", "help": "Rearrange the scrambled letters to form the word. Type or tap the letters in order.", "eng": "anagram", "cfg": {"words": ["JAPAN", "CHINA", "INDIA", "SPAIN", "ITALY", "WALES", "SUDAN", "YEMEN", "QATAR", "NEPAL"]}},
{"id": "xa4", "title": "Anagram: School", "cat": "word", "catLabel": "Word", "color": "#ef4444", "icon": "✏️", "diff": "Medium", "time": "2–4 min", "desc": "Unscramble ten school words against the clock in your head.", "help": "Rearrange the scrambled letters to form the word. Type or tap the letters in order.", "eng": "anagram", "cfg": {"words": ["PENCIL", "ERASER", "RULER", "ATLAS", "GLOBE", "CHALK", "BOARD", "PAPER", "STUDY", "LEARN"]}},
{"id": "xa5", "title": "Anagram: Nature", "cat": "word", "catLabel": "Word", "color": "#14b8a6", "icon": "🌊", "diff": "Medium", "time": "2–4 min", "desc": "Unscramble ten nature words against the clock in your head.", "help": "Rearrange the scrambled letters to form the word. Type or tap the letters in order.", "eng": "anagram", "cfg": {"words": ["RIVER", "OCEAN", "BEACH", "CLOUD", "STORM", "FROST", "FLAME", "SMOKE", "WAVES", "CORAL"]}},
{"id": "xa6", "title": "Anagram: Jobs", "cat": "word", "catLabel": "Word", "color": "#f43f5e", "icon": "🧑‍🍳", "diff": "Medium", "time": "2–4 min", "desc": "Unscramble ten jobs words against the clock in your head.", "help": "Rearrange the scrambled letters to form the word. Type or tap the letters in order.", "eng": "anagram", "cfg": {"words": ["PILOT", "BAKER", "ACTOR", "NURSE", "JUDGE", "SINGER", "DANCER", "FARMER", "DRIVER", "WRITER"]}},
{"id": "xa7", "title": "Anagram: Sports", "cat": "word", "catLabel": "Word", "color": "#3b82f6", "icon": "⚽", "diff": "Medium", "time": "2–4 min", "desc": "Unscramble ten sports words against the clock in your head.", "help": "Rearrange the scrambled letters to form the word. Type or tap the letters in order.", "eng": "anagram", "cfg": {"words": ["TENNIS", "SOCCER", "HOCKEY", "SKATE", "CLIMB", "DIVER", "ROWING", "BOXER", "RACER", "JUMPER"]}},
{"id": "xa8", "title": "Anagram: Home", "cat": "word", "catLabel": "Word", "color": "#84cc16", "icon": "🪑", "diff": "Medium", "time": "2–4 min", "desc": "Unscramble ten home words against the clock in your head.", "help": "Rearrange the scrambled letters to form the word. Type or tap the letters in order.", "eng": "anagram", "cfg": {"words": ["CHAIR", "TABLE", "COUCH", "CLOCK", "SHELF", "STOVE", "MIXER", "CURTAIN", "PILLOW", "CARPET"]}},
{"id": "xa9", "title": "Anagram: Colours", "cat": "word", "catLabel": "Word", "color": "#06b6d4", "icon": "🌈", "diff": "Medium", "time": "2–4 min", "desc": "Unscramble ten colours words against the clock in your head.", "help": "Rearrange the scrambled letters to form the word. Type or tap the letters in order.", "eng": "anagram", "cfg": {"words": ["GREEN", "BLACK", "WHITE", "BROWN", "PURPLE", "ORANGE", "YELLOW", "SILVER", "GOLDEN", "VIOLET"]}},
{"id": "xa10", "title": "Anagram: Vehicles", "cat": "word", "catLabel": "Word", "color": "#f97316", "icon": "🚂", "diff": "Medium", "time": "2–4 min", "desc": "Unscramble ten vehicles words against the clock in your head.", "help": "Rearrange the scrambled letters to form the word. Type or tap the letters in order.", "eng": "anagram", "cfg": {"words": ["TRUCK", "TRAIN", "PLANE", "CYCLE", "SCOOTER", "WAGON", "YACHT", "CANOE", "KAYAK", "FERRY"]}},
{"id": "xa11", "title": "Anagram: Body", "cat": "word", "catLabel": "Word", "color": "#0ea5e9", "icon": "❤️", "diff": "Medium", "time": "2–4 min", "desc": "Unscramble ten body words against the clock in your head.", "help": "Rearrange the scrambled letters to form the word. Type or tap the letters in order.", "eng": "anagram", "cfg": {"words": ["HEART", "BRAIN", "LUNGS", "LIVER", "ELBOW", "WRIST", "ANKLE", "THUMB", "CHEEK", "TOOTH"]}},
{"id": "xa12", "title": "Anagram: Space", "cat": "word", "catLabel": "Word", "color": "#22c55e", "icon": "🌠", "diff": "Medium", "time": "2–4 min", "desc": "Unscramble ten space words against the clock in your head.", "help": "Rearrange the scrambled letters to form the word. Type or tap the letters in order.", "eng": "anagram", "cfg": {"words": ["COMET", "ORBIT", "LUNAR", "SOLAR", "VENUS", "EARTH", "STARS", "PLANET", "ROCKET", "GALAXY"]}},
{"id": "xa13", "title": "Anagram: Music", "cat": "word", "catLabel": "Word", "color": "#eab308", "icon": "🎹", "diff": "Medium", "time": "2–4 min", "desc": "Unscramble ten music words against the clock in your head.", "help": "Rearrange the scrambled letters to form the word. Type or tap the letters in order.", "eng": "anagram", "cfg": {"words": ["PIANO", "DRUMS", "FLUTE", "GUITAR", "VIOLIN", "BANJO", "ORGAN", "CELLO", "TEMPO", "TUNES"]}},
{"id": "xa14", "title": "Anagram: Fruits", "cat": "word", "catLabel": "Word", "color": "#ec4899", "icon": "🍇", "diff": "Medium", "time": "2–4 min", "desc": "Unscramble ten fruits words against the clock in your head.", "help": "Rearrange the scrambled letters to form the word. Type or tap the letters in order.", "eng": "anagram", "cfg": {"words": ["APPLE", "MANGO", "GRAPE", "LEMON", "MELON", "PEACH", "BERRY", "GUAVA", "OLIVE", "DATES"]}},
{"id": "xa15", "title": "Anagram: Kitchen", "cat": "word", "catLabel": "Word", "color": "#8b5cf6", "icon": "🔪", "diff": "Medium", "time": "2–4 min", "desc": "Unscramble ten kitchen words against the clock in your head.", "help": "Rearrange the scrambled letters to form the word. Type or tap the letters in order.", "eng": "anagram", "cfg": {"words": ["KNIFE", "SPOON", "PLATE", "GLASS", "SAUCER", "KETTLE", "TOASTER", "BLENDER", "FREEZER", "SKILLET"]}},
{"id": "xa16", "title": "Anagram: Weather", "cat": "word", "catLabel": "Word", "color": "#ef4444", "icon": "🌦️", "diff": "Medium", "time": "2–4 min", "desc": "Unscramble ten weather words against the clock in your head.", "help": "Rearrange the scrambled letters to form the word. Type or tap the letters in order.", "eng": "anagram", "cfg": {"words": ["STORM", "CLOUD", "FROST", "SUNNY", "RAINY", "WINDY", "SNOWY", "FOGGY", "HUMID", "BREEZE"]}},
{"id": "xw1", "title": "Wordle: Everyday", "cat": "word", "catLabel": "Word", "color": "#14b8a6", "icon": "🏠", "diff": "Medium", "time": "3–6 min", "desc": "Guess the hidden five-letter word — everyday theme. Six tries, colour clues.", "help": "Type a 5-letter word. Green = right letter, right place. Yellow = right letter, wrong place.", "eng": "wordle", "cfg": {"words": ["APPLE", "BRAVE", "CHAIR", "DREAM", "EAGLE", "FLAME", "GRAPE", "HOUSE", "LIGHT", "MUSIC", "PLANT", "RIVER", "STONE", "TIGER", "WATER", "SMILE"]}},
{"id": "xw2", "title": "Wordle: Food", "cat": "word", "catLabel": "Word", "color": "#f43f5e", "icon": "🍕", "diff": "Medium", "time": "3–6 min", "desc": "Guess the hidden five-letter word — food theme. Six tries, colour clues.", "help": "Type a 5-letter word. Green = right letter, right place. Yellow = right letter, wrong place.", "eng": "wordle", "cfg": {"words": ["PIZZA", "PASTA", "SALAD", "BREAD", "CREAM", "SUGAR", "HONEY", "LEMON", "MANGO", "BERRY", "TOAST", "CURRY", "SOUPS", "CAKES", "CANDY", "JUICE"]}},
{"id": "xw3", "title": "Wordle: Animals", "cat": "word", "catLabel": "Word", "color": "#3b82f6", "icon": "🐴", "diff": "Medium", "time": "3–6 min", "desc": "Guess the hidden five-letter word — animals theme. Six tries, colour clues.", "help": "Type a 5-letter word. Green = right letter, right place. Yellow = right letter, wrong place.", "eng": "wordle", "cfg": {"words": ["HORSE", "SHEEP", "MOUSE", "SNAKE", "WHALE", "SHARK", "ZEBRA", "CAMEL", "OTTER", "PANDA", "KOALA", "LLAMA", "BISON", "HYENA", "MOOSE", "GOOSE"]}},
{"id": "xw4", "title": "Wordle: Nature", "cat": "word", "catLabel": "Word", "color": "#84cc16", "icon": "🌿", "diff": "Medium", "time": "3–6 min", "desc": "Guess the hidden five-letter word — nature theme. Six tries, colour clues.", "help": "Type a 5-letter word. Green = right letter, right place. Yellow = right letter, wrong place.", "eng": "wordle", "cfg": {"words": ["BEACH", "CLOUD", "STORM", "RAINY", "FROST", "FLAME", "OCEAN", "RIVER", "CLIFF", "GROVE", "MARSH", "DUNES", "PEAKS", "CORAL", "SHADE", "BLOOM"]}},
{"id": "xw5", "title": "Wordle: Travel", "cat": "word", "catLabel": "Word", "color": "#06b6d4", "icon": "🧳", "diff": "Medium", "time": "3–6 min", "desc": "Guess the hidden five-letter word — travel theme. Six tries, colour clues.", "help": "Type a 5-letter word. Green = right letter, right place. Yellow = right letter, wrong place.", "eng": "wordle", "cfg": {"words": ["TRAIN", "PLANE", "HOTEL", "BEACH", "TOURS", "GUIDE", "ROUTE", "FERRY", "CANOE", "KAYAK", "SAILS", "HIKES", "CAMPS", "TRIPS", "VISAS", "HOSTS"]}},
{"id": "xw6", "title": "Wordle: School", "cat": "word", "catLabel": "Word", "color": "#f97316", "icon": "🏫", "diff": "Medium", "time": "3–6 min", "desc": "Guess the hidden five-letter word — school theme. Six tries, colour clues.", "help": "Type a 5-letter word. Green = right letter, right place. Yellow = right letter, wrong place.", "eng": "wordle", "cfg": {"words": ["CLASS", "TEACH", "STUDY", "LEARN", "BOOKS", "PAPER", "CHALK", "DESKS", "TESTS", "MATHS", "READS", "WRITE", "SPELL", "COUNT", "ATLAS", "GLOBE"]}},
{"id": "xw7", "title": "Wordle: Sports", "cat": "word", "catLabel": "Word", "color": "#0ea5e9", "icon": "🏟️", "diff": "Medium", "time": "3–6 min", "desc": "Guess the hidden five-letter word — sports theme. Six tries, colour clues.", "help": "Type a 5-letter word. Green = right letter, right place. Yellow = right letter, wrong place.", "eng": "wordle", "cfg": {"words": ["BOXER", "RACER", "SKATE", "DIVER", "CLIMB", "JUMPS", "THROW", "CATCH", "GOALS", "SCORE", "TEAMS", "MATCH", "COACH", "RUGBY", "SURFS", "ROWER"]}},
{"id": "xw8", "title": "Wordle: Home", "cat": "word", "catLabel": "Word", "color": "#22c55e", "icon": "🛋️", "diff": "Medium", "time": "3–6 min", "desc": "Guess the hidden five-letter word — home theme. Six tries, colour clues.", "help": "Type a 5-letter word. Green = right letter, right place. Yellow = right letter, wrong place.", "eng": "wordle", "cfg": {"words": ["CHAIR", "TABLE", "COUCH", "CLOCK", "SHELF", "STOVE", "OVENS", "PLATE", "GLASS", "TOWEL", "BASIN", "BATHS", "ROOMS", "WALLS", "FLOOR", "ROOFS"]}},
{"id": "xw9", "title": "Wordle: Feelings", "cat": "word", "catLabel": "Word", "color": "#eab308", "icon": "😊", "diff": "Medium", "time": "3–6 min", "desc": "Guess the hidden five-letter word — feelings theme. Six tries, colour clues.", "help": "Type a 5-letter word. Green = right letter, right place. Yellow = right letter, wrong place.", "eng": "wordle", "cfg": {"words": ["HAPPY", "PROUD", "BRAVE", "MERRY", "JOLLY", "SILLY", "ANGRY", "SADLY", "EAGER", "TENSE", "UPSET", "SHYLY", "TIMID", "WITTY", "ZESTY", "PERKY"]}},
{"id": "xw10", "title": "Wordle: Tech", "cat": "word", "catLabel": "Word", "color": "#ec4899", "icon": "📱", "diff": "Medium", "time": "3–6 min", "desc": "Guess the hidden five-letter word — tech theme. Six tries, colour clues.", "help": "Type a 5-letter word. Green = right letter, right place. Yellow = right letter, wrong place.", "eng": "wordle", "cfg": {"words": ["PHONE", "MOUSE", "MODEM", "CABLE", "PIXEL", "ROBOT", "VIDEO", "AUDIO", "FILES", "EMAIL", "CLOUD", "RADIO", "LASER", "VIRUS", "BYTES", "CHIPS"]}},
{"id": "xw11", "title": "Wordle: Weather", "cat": "word", "catLabel": "Word", "color": "#8b5cf6", "icon": "🌤️", "diff": "Medium", "time": "3–6 min", "desc": "Guess the hidden five-letter word — weather theme. Six tries, colour clues.", "help": "Type a 5-letter word. Green = right letter, right place. Yellow = right letter, wrong place.", "eng": "wordle", "cfg": {"words": ["SUNNY", "RAINY", "WINDY", "SNOWY", "FOGGY", "HUMID", "STORM", "CLOUD", "FROST", "GUSTS", "MISTY", "SLEET", "DUSTY", "MUGGY", "CHILL", "BALMY"]}},
{"id": "xw12", "title": "Wordle: Actions", "cat": "word", "catLabel": "Word", "color": "#ef4444", "icon": "🏃", "diff": "Medium", "time": "3–6 min", "desc": "Guess the hidden five-letter word — actions theme. Six tries, colour clues.", "help": "Type a 5-letter word. Green = right letter, right place. Yellow = right letter, wrong place.", "eng": "wordle", "cfg": {"words": ["JUMPS", "LEAPS", "WALKS", "SWIMS", "CLIMB", "DANCE", "SINGS", "READS", "WRITE", "COOKS", "BAKES", "DRIVE", "RIDES", "THROW", "CATCH", "BUILD"]}},
{"id": "xt1", "title": "Typing Test: Proverbs", "cat": "word", "catLabel": "Word", "color": "#14b8a6", "icon": "📜", "diff": "Medium", "time": "1–2 min", "desc": "Measure your typing speed and accuracy with proverbs texts.", "help": "Type the shown text as fast and accurately as you can. Your WPM is scored at the end.", "eng": "typing", "cfg": {"texts": ["A stitch in time saves nine, so mend the small tear before it grows.", "Actions speak louder than words, so let your work do the talking.", "The early bird catches the worm, but the patient hunter eats best.", "Where there is a will, there is always a way forward.", "Honesty is the best policy in every deal and every promise."]}},
{"id": "xt2", "title": "Typing Test: Famous Quotes", "cat": "word", "catLabel": "Word", "color": "#f43f5e", "icon": "💬", "diff": "Medium", "time": "1–2 min", "desc": "Measure your typing speed and accuracy with famous quotes texts.", "help": "Type the shown text as fast and accurately as you can. Your WPM is scored at the end.", "eng": "typing", "cfg": {"texts": ["The only thing we have to fear is fear itself, nothing more.", "To be or not to be, that is the question we all must answer.", "I have a dream that one day every valley shall be exalted.", "Knowledge is power, and power begins with a curious mind.", "In the middle of difficulty lies opportunity for those who look."]}},
{"id": "xt3", "title": "Typing Test: Pangrams", "cat": "word", "catLabel": "Word", "color": "#3b82f6", "icon": "🔤", "diff": "Medium", "time": "1–2 min", "desc": "Measure your typing speed and accuracy with pangrams texts.", "help": "Type the shown text as fast and accurately as you can. Your WPM is scored at the end.", "eng": "typing", "cfg": {"texts": ["The quick brown fox jumps over the lazy dog near the river.", "Pack my box with five dozen liquor jugs before noon today.", "How vexingly quick daft zebras jump over the fence at dawn.", "Jack amazed a few girls by dropping the antique snake vase.", "Bright vixens jump while dozy fowl quack near the pond."]}},
{"id": "xt4", "title": "Typing Test: Tongue Twisters", "cat": "word", "catLabel": "Word", "color": "#84cc16", "icon": "👅", "diff": "Medium", "time": "1–2 min", "desc": "Measure your typing speed and accuracy with tongue twisters texts.", "help": "Type the shown text as fast and accurately as you can. Your WPM is scored at the end.", "eng": "typing", "cfg": {"texts": ["She sells seashells by the seashore on sunny summer days.", "Peter Piper picked a peck of pickled peppers this morning.", "How much wood would a woodchuck chuck if it could chuck wood.", "Betty Botter bought some butter but the butter was bitter.", "Six slippery snails slid slowly seaward at sunset today."]}},
{"id": "xt5", "title": "Typing Test: Science Facts", "cat": "word", "catLabel": "Word", "color": "#06b6d4", "icon": "🔬", "diff": "Medium", "time": "1–2 min", "desc": "Measure your typing speed and accuracy with science facts texts.", "help": "Type the shown text as fast and accurately as you can. Your WPM is scored at the end.", "eng": "typing", "cfg": {"texts": ["Water covers about seventy one percent of the surface of Earth.", "The human brain has around eighty six billion nerve cells.", "Light travels at nearly three hundred thousand kilometres a second.", "Honey never spoils and can stay edible for thousands of years.", "Octopuses have three hearts and blue blood in their bodies."]}},
{"id": "xt6", "title": "Typing Test: Pakistan Facts", "cat": "word", "catLabel": "Word", "color": "#f97316", "icon": "🇵🇰", "diff": "Medium", "time": "1–2 min", "desc": "Measure your typing speed and accuracy with pakistan facts texts.", "help": "Type the shown text as fast and accurately as you can. Your WPM is scored at the end.", "eng": "typing", "cfg": {"texts": ["Pakistan is home to K2, the second highest mountain on Earth.", "The Indus River flows for over three thousand kilometres.", "Karachi is one of the largest cities in the whole world.", "Pakistan has five of the fourteen tallest peaks on the planet.", "The Thar Desert is among the largest deserts in South Asia."]}},
{"id": "xt7", "title": "Typing Test: Animal Facts", "cat": "word", "catLabel": "Word", "color": "#0ea5e9", "icon": "🐾", "diff": "Medium", "time": "1–2 min", "desc": "Measure your typing speed and accuracy with animal facts texts.", "help": "Type the shown text as fast and accurately as you can. Your WPM is scored at the end.", "eng": "typing", "cfg": {"texts": ["A group of wolves is called a pack and they hunt together.", "Elephants are the only animals that cannot jump at all.", "A snail can sleep for up to three years at a stretch.", "Cows have best friends and get stressed when separated.", "The heart of a shrimp is located inside its small head."]}},
{"id": "xt8", "title": "Typing Test: Motivation", "cat": "word", "catLabel": "Word", "color": "#22c55e", "icon": "💪", "diff": "Medium", "time": "1–2 min", "desc": "Measure your typing speed and accuracy with motivation texts.", "help": "Type the shown text as fast and accurately as you can. Your WPM is scored at the end.", "eng": "typing", "cfg": {"texts": ["Success is not final and failure is not fatal, keep going.", "The best time to start was yesterday, the second best is now.", "Small steps every day beat big plans that never begin.", "Discipline is choosing what you want most over what you want now.", "Your only limit is the story you keep telling yourself."]}},
{"id": "xt9", "title": "Typing Test: Technology", "cat": "word", "catLabel": "Word", "color": "#eab308", "icon": "💻", "diff": "Medium", "time": "1–2 min", "desc": "Measure your typing speed and accuracy with technology texts.", "help": "Type the shown text as fast and accurately as you can. Your WPM is scored at the end.", "eng": "typing", "cfg": {"texts": ["The first computer bug was an actual moth found in a machine.", "There are more phones on Earth than there are people today.", "The first email was sent over fifty years ago in 1971.", "A single Google search uses more power than you might think.", "The QWERTY keyboard was designed for typewriters long ago."]}},
{"id": "xt10", "title": "Typing Test: Geography Facts", "cat": "word", "catLabel": "Word", "color": "#ec4899", "icon": "🌍", "diff": "Medium", "time": "1–2 min", "desc": "Measure your typing speed and accuracy with geography facts texts.", "help": "Type the shown text as fast and accurately as you can. Your WPM is scored at the end.", "eng": "typing", "cfg": {"texts": ["Russia is the largest country in the world by land area.", "The Sahara is almost as large as the entire United States.", "Australia is wider than the moon by several hundred kilometres.", "The Nile and the Amazon are the two longest rivers on Earth.", "Canada has more lakes than every other country combined."]}},
{"id": "xt11", "title": "Typing Test: Health Tips", "cat": "word", "catLabel": "Word", "color": "#8b5cf6", "icon": "💚", "diff": "Medium", "time": "1–2 min", "desc": "Measure your typing speed and accuracy with health tips texts.", "help": "Type the shown text as fast and accurately as you can. Your WPM is scored at the end.", "eng": "typing", "cfg": {"texts": ["Drink a glass of water first thing when you wake up daily.", "Walk for thirty minutes a day to keep your heart strong.", "Sleep seven to eight hours to help your brain recover well.", "Take short breaks from screens to rest your tired eyes.", "Eat slowly and chew well to help your digestion work better."]}},
{"id": "xt12", "title": "Typing Test: Sports Facts", "cat": "word", "catLabel": "Word", "color": "#ef4444", "icon": "🏅", "diff": "Medium", "time": "1–2 min", "desc": "Measure your typing speed and accuracy with sports facts texts.", "help": "Type the shown text as fast and accurately as you can. Your WPM is scored at the end.", "eng": "typing", "cfg": {"texts": ["The first modern Olympics were held in Athens in 1896.", "A golf ball has around three hundred and thirty six dimples.", "Cricket was once played in the Olympic Games in 1900.", "The fastest recorded tennis serve was over 263 kilometres per hour.", "Football is played in more countries than any other sport."]}},
{"id": "xmg1", "title": "Memory Match: Pets", "cat": "brain", "catLabel": "Brain", "color": "#14b8a6", "icon": "🐾", "diff": "Medium", "time": "2–4 min", "desc": "Flip the cards and match all 8 pets pairs in as few moves as you can.", "help": "Tap a card to flip it. Match all 8 pairs — fewer moves is better.", "eng": "memgrid", "cfg": {"items": ["🐶", "🐱", "🐭", "🐹", "🐰", "🦊", "🐻", "🐼"], "cols": 4}},
{"id": "xmg2", "title": "Memory Match: Sea Creatures", "cat": "brain", "catLabel": "Brain", "color": "#f43f5e", "icon": "🌊", "diff": "Medium", "time": "2–4 min", "desc": "Flip the cards and match all 8 sea creatures pairs in as few moves as you can.", "help": "Tap a card to flip it. Match all 8 pairs — fewer moves is better.", "eng": "memgrid", "cfg": {"items": ["🐠", "🐙", "🦀", "🐳", "🦑", "🐡", "🦐", "🐚"], "cols": 4}},
{"id": "xmg3", "title": "Memory Match: Fast Food", "cat": "brain", "catLabel": "Brain", "color": "#3b82f6", "icon": "🍔", "diff": "Medium", "time": "2–4 min", "desc": "Flip the cards and match all 8 fast food pairs in as few moves as you can.", "help": "Tap a card to flip it. Match all 8 pairs — fewer moves is better.", "eng": "memgrid", "cfg": {"items": ["🍔", "🍟", "🌭", "🍕", "🌮", "🌯", "🥪", "🍗"], "cols": 4}},
{"id": "xmg4", "title": "Memory Match: Fruits Basket", "cat": "brain", "catLabel": "Brain", "color": "#84cc16", "icon": "🧺", "diff": "Medium", "time": "2–4 min", "desc": "Flip the cards and match all 8 fruits basket pairs in as few moves as you can.", "help": "Tap a card to flip it. Match all 8 pairs — fewer moves is better.", "eng": "memgrid", "cfg": {"items": ["🍎", "🍇", "🍓", "🍑", "🍍", "🥝", "🍒", "🍉"], "cols": 4}},
{"id": "xmg5", "title": "Memory Match: Vegetables", "cat": "brain", "catLabel": "Brain", "color": "#06b6d4", "icon": "🥗", "diff": "Medium", "time": "2–4 min", "desc": "Flip the cards and match all 8 vegetables pairs in as few moves as you can.", "help": "Tap a card to flip it. Match all 8 pairs — fewer moves is better.", "eng": "memgrid", "cfg": {"items": ["🥕", "🌽", "🥦", "🍆", "🥒", "🧅", "🥔", "🍅"], "cols": 4}},
{"id": "xmg6", "title": "Memory Match: Sports Balls", "cat": "brain", "catLabel": "Brain", "color": "#f97316", "icon": "🏅", "diff": "Medium", "time": "2–4 min", "desc": "Flip the cards and match all 8 sports balls pairs in as few moves as you can.", "help": "Tap a card to flip it. Match all 8 pairs — fewer moves is better.", "eng": "memgrid", "cfg": {"items": ["⚽", "🏀", "🎾", "🏐", "🏈", "⚾", "🏉", "🎱"], "cols": 4}},
{"id": "xmg7", "title": "Memory Match: Birds", "cat": "brain", "catLabel": "Brain", "color": "#0ea5e9", "icon": "🐦", "diff": "Medium", "time": "2–4 min", "desc": "Flip the cards and match all 8 birds pairs in as few moves as you can.", "help": "Tap a card to flip it. Match all 8 pairs — fewer moves is better.", "eng": "memgrid", "cfg": {"items": ["🦅", "🦉", "🦜", "🦩", "🦚", "🦢", "🐧", "🦆"], "cols": 4}},
{"id": "xmg8", "title": "Memory Match: Insects", "cat": "brain", "catLabel": "Brain", "color": "#22c55e", "icon": "🐛", "diff": "Medium", "time": "2–4 min", "desc": "Flip the cards and match all 8 insects pairs in as few moves as you can.", "help": "Tap a card to flip it. Match all 8 pairs — fewer moves is better.", "eng": "memgrid", "cfg": {"items": ["🦋", "🐝", "🐞", "🦗", "🐜", "🪲", "🦟", "🐛"], "cols": 4}},
{"id": "xmg9", "title": "Memory Match: Flowers", "cat": "brain", "catLabel": "Brain", "color": "#eab308", "icon": "💐", "diff": "Medium", "time": "2–4 min", "desc": "Flip the cards and match all 8 flowers pairs in as few moves as you can.", "help": "Tap a card to flip it. Match all 8 pairs — fewer moves is better.", "eng": "memgrid", "cfg": {"items": ["🌸", "🌻", "🌹", "🌷", "🌼", "🌺", "💐", "🌿"], "cols": 4}},
{"id": "xmg10", "title": "Memory Match: Vehicles", "cat": "brain", "catLabel": "Brain", "color": "#ec4899", "icon": "🚗", "diff": "Medium", "time": "2–4 min", "desc": "Flip the cards and match all 8 vehicles pairs in as few moves as you can.", "help": "Tap a card to flip it. Match all 8 pairs — fewer moves is better.", "eng": "memgrid", "cfg": {"items": ["🚗", "🚕", "🚙", "🚌", "🚑", "🚒", "🚓", "🏎️"], "cols": 4}},
{"id": "xmg11", "title": "Memory Match: Weather", "cat": "brain", "catLabel": "Brain", "color": "#8b5cf6", "icon": "🌦️", "diff": "Medium", "time": "2–4 min", "desc": "Flip the cards and match all 8 weather pairs in as few moves as you can.", "help": "Tap a card to flip it. Match all 8 pairs — fewer moves is better.", "eng": "memgrid", "cfg": {"items": ["☀️", "🌧️", "⛈️", "❄️", "🌈", "🌪️", "🌊", "🔥"], "cols": 4}},
{"id": "xmg12", "title": "Memory Match: Faces", "cat": "brain", "catLabel": "Brain", "color": "#ef4444", "icon": "😀", "diff": "Medium", "time": "2–4 min", "desc": "Flip the cards and match all 8 faces pairs in as few moves as you can.", "help": "Tap a card to flip it. Match all 8 pairs — fewer moves is better.", "eng": "memgrid", "cfg": {"items": ["😀", "😎", "🤠", "🥳", "😺", "🤖", "👻", "😴"], "cols": 4}},
{"id": "xmg13", "title": "Memory Match: Desserts", "cat": "brain", "catLabel": "Brain", "color": "#14b8a6", "icon": "🍰", "diff": "Medium", "time": "2–4 min", "desc": "Flip the cards and match all 8 desserts pairs in as few moves as you can.", "help": "Tap a card to flip it. Match all 8 pairs — fewer moves is better.", "eng": "memgrid", "cfg": {"items": ["🍩", "🍦", "🍰", "🧁", "🍪", "🍫", "🍮", "🍭"], "cols": 4}},
{"id": "xmg14", "title": "Memory Match: Drinks", "cat": "brain", "catLabel": "Brain", "color": "#f43f5e", "icon": "🥤", "diff": "Medium", "time": "2–4 min", "desc": "Flip the cards and match all 8 drinks pairs in as few moves as you can.", "help": "Tap a card to flip it. Match all 8 pairs — fewer moves is better.", "eng": "memgrid", "cfg": {"items": ["🧃", "🥤", "🍵", "☕", "🥛", "🧋", "🍹", "🍺"], "cols": 4}},
{"id": "xmg15", "title": "Memory Match: Music", "cat": "brain", "catLabel": "Brain", "color": "#3b82f6", "icon": "🎵", "diff": "Medium", "time": "2–4 min", "desc": "Flip the cards and match all 8 music pairs in as few moves as you can.", "help": "Tap a card to flip it. Match all 8 pairs — fewer moves is better.", "eng": "memgrid", "cfg": {"items": ["🎸", "🎺", "🥁", "🎻", "🎹", "🎷", "🪕", "🎤"], "cols": 4}},
{"id": "xmg16", "title": "Memory Match: Tools", "cat": "brain", "catLabel": "Brain", "color": "#84cc16", "icon": "🧰", "diff": "Medium", "time": "2–4 min", "desc": "Flip the cards and match all 8 tools pairs in as few moves as you can.", "help": "Tap a card to flip it. Match all 8 pairs — fewer moves is better.", "eng": "memgrid", "cfg": {"items": ["🔨", "🔧", "🪛", "🔩", "🪚", "🧰", "🪓", "🔑"], "cols": 4}},
{"id": "xmg17", "title": "Memory Match: Farm Animals", "cat": "brain", "catLabel": "Brain", "color": "#06b6d4", "icon": "🚜", "diff": "Medium", "time": "2–4 min", "desc": "Flip the cards and match all 8 farm animals pairs in as few moves as you can.", "help": "Tap a card to flip it. Match all 8 pairs — fewer moves is better.", "eng": "memgrid", "cfg": {"items": ["🐮", "🐷", "🐔", "🐴", "🐑", "🐐", "🦆", "🐥"], "cols": 4}},
{"id": "xmg18", "title": "Memory Match: Wild Animals", "cat": "brain", "catLabel": "Brain", "color": "#f97316", "icon": "🦒", "diff": "Medium", "time": "2–4 min", "desc": "Flip the cards and match all 8 wild animals pairs in as few moves as you can.", "help": "Tap a card to flip it. Match all 8 pairs — fewer moves is better.", "eng": "memgrid", "cfg": {"items": ["🦓", "🦒", "🦏", "🦛", "🐘", "🦘", "🦙", "🐆"], "cols": 4}},
{"id": "xmg19", "title": "Memory Match: Sweets", "cat": "brain", "catLabel": "Brain", "color": "#0ea5e9", "icon": "🍬", "diff": "Medium", "time": "2–4 min", "desc": "Flip the cards and match all 8 sweets pairs in as few moves as you can.", "help": "Tap a card to flip it. Match all 8 pairs — fewer moves is better.", "eng": "memgrid", "cfg": {"items": ["🍬", "🍭", "🍫", "🍪", "🍯", "🧁", "🍡", "🍧"], "cols": 4}},
{"id": "xmg20", "title": "Memory Match: Ocean Life", "cat": "brain", "catLabel": "Brain", "color": "#22c55e", "icon": "🐬", "diff": "Medium", "time": "2–4 min", "desc": "Flip the cards and match all 8 ocean life pairs in as few moves as you can.", "help": "Tap a card to flip it. Match all 8 pairs — fewer moves is better.", "eng": "memgrid", "cfg": {"items": ["🦈", "🐬", "🐋", "🦭", "🐢", "🦩", "🦀", "🦑"], "cols": 4}},
{"id": "xmg21", "title": "Memory Match: Garden", "cat": "brain", "catLabel": "Brain", "color": "#eab308", "icon": "🌻", "diff": "Medium", "time": "2–4 min", "desc": "Flip the cards and match all 8 garden pairs in as few moves as you can.", "help": "Tap a card to flip it. Match all 8 pairs — fewer moves is better.", "eng": "memgrid", "cfg": {"items": ["🐌", "🐞", "🌱", "🍄", "🌾", "🦔", "🐿️", "🌼"], "cols": 4}},
{"id": "xmg22", "title": "Memory Match: Winter Fun", "cat": "brain", "catLabel": "Brain", "color": "#ec4899", "icon": "⛄", "diff": "Medium", "time": "2–4 min", "desc": "Flip the cards and match all 8 winter fun pairs in as few moves as you can.", "help": "Tap a card to flip it. Match all 8 pairs — fewer moves is better.", "eng": "memgrid", "cfg": {"items": ["⛄", "🎿", "🏂", "🧣", "🧤", "❄️", "🏔️", "🛷"], "cols": 4}},
{"id": "xmg23", "title": "Memory Match: Beach Day", "cat": "brain", "catLabel": "Brain", "color": "#8b5cf6", "icon": "🏖️", "diff": "Medium", "time": "2–4 min", "desc": "Flip the cards and match all 8 beach day pairs in as few moves as you can.", "help": "Tap a card to flip it. Match all 8 pairs — fewer moves is better.", "eng": "memgrid", "cfg": {"items": ["🏖️", "🍉", "🦀", "🐚", "🌴", "🏄", "🩴", "☀️"], "cols": 4}},
{"id": "xmg24", "title": "Memory Match: World Flags", "cat": "brain", "catLabel": "Brain", "color": "#ef4444", "icon": "🚩", "diff": "Medium", "time": "2–4 min", "desc": "Flip the cards and match all 12 world flags pairs in as few moves as you can.", "help": "Tap a card to flip it. Match all 12 pairs — fewer moves is better.", "eng": "memgrid", "cfg": {"items": ["🇵🇰", "🇮🇳", "🇺🇸", "🇬🇧", "🇯🇵", "🇫🇷", "🇩🇪", "🇮🇹", "🇪🇸", "🇧🇷", "🇨🇦", "🇦🇺"], "cols": 6}},
{"id": "xtg1", "title": "Dog Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#14b8a6", "icon": "🐶", "diff": "Easy", "time": "1 min", "desc": "Dog Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🐶 to score. The 💣 costs 2 points. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🐶", "speed": 720, "secs": 30, "bad": "💣"}},
{"id": "xtg2", "title": "Cat Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#f43f5e", "icon": "🐱", "diff": "Easy", "time": "1 min", "desc": "Cat Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🐱 to score. The 🐭 costs 2 points. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🐱", "speed": 700, "secs": 30, "bad": "🐭"}},
{"id": "xtg3", "title": "Mouse Hunt", "cat": "arcade", "catLabel": "Arcade", "color": "#3b82f6", "icon": "🐭", "diff": "Medium", "time": "1 min", "desc": "Mouse Hunt: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🐭 to score. The 🐱 costs 2 points. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🐭", "speed": 640, "secs": 30, "bad": "🐱"}},
{"id": "xtg4", "title": "Hamster Pop", "cat": "arcade", "catLabel": "Arcade", "color": "#84cc16", "icon": "🐹", "diff": "Easy", "time": "1 min", "desc": "Hamster Pop: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🐹 to score. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🐹", "speed": 680, "secs": 30}},
{"id": "xtg5", "title": "Rabbit Rush", "cat": "arcade", "catLabel": "Arcade", "color": "#06b6d4", "icon": "🐰", "diff": "Medium", "time": "1 min", "desc": "Rabbit Rush: targets pop up for 45 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🐰 to score. The 🦊 costs 2 points. 45 seconds on the clock.", "eng": "target", "cfg": {"icon": "🐰", "speed": 660, "secs": 45, "bad": "🦊", "pts": 1}},
{"id": "xtg6", "title": "Fox Hunt", "cat": "arcade", "catLabel": "Arcade", "color": "#f97316", "icon": "🦊", "diff": "Easy", "time": "1 min", "desc": "Fox Hunt: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🦊 to score. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🦊", "speed": 700, "secs": 30}},
{"id": "xtg7", "title": "Bear Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#0ea5e9", "icon": "🐻", "diff": "Easy", "time": "1 min", "desc": "Bear Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🐻 to score. The 🐝 costs 2 points. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🐻", "speed": 740, "secs": 30, "bad": "🐝"}},
{"id": "xtg8", "title": "Panda Pop", "cat": "arcade", "catLabel": "Arcade", "color": "#22c55e", "icon": "🐼", "diff": "Easy", "time": "1 min", "desc": "Panda Pop: targets pop up for 45 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🐼 to score. 45 seconds on the clock.", "eng": "target", "cfg": {"icon": "🐼", "speed": 760, "secs": 45, "pts": 1}},
{"id": "xtg9", "title": "Koala Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#eab308", "icon": "🐨", "diff": "Easy", "time": "1 min", "desc": "Koala Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🐨 to score. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🐨", "speed": 780, "secs": 30}},
{"id": "xtg10", "title": "Tiger Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#ec4899", "icon": "🐯", "diff": "Medium", "time": "1 min", "desc": "Tiger Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🐯 to score. The 💣 costs 2 points. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🐯", "speed": 620, "secs": 30, "bad": "💣"}},
{"id": "xtg11", "title": "Lion Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#8b5cf6", "icon": "🦁", "diff": "Medium", "time": "1 min", "desc": "Lion Tap: targets pop up for 45 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🦁 to score. 45 seconds on the clock.", "eng": "target", "cfg": {"icon": "🦁", "speed": 640, "secs": 45, "pts": 1}},
{"id": "xtg12", "title": "Cow Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#ef4444", "icon": "🐮", "diff": "Easy", "time": "1 min", "desc": "Cow Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🐮 to score. The 💣 costs 2 points. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🐮", "speed": 800, "secs": 30, "bad": "💣"}},
{"id": "xtg13", "title": "Pig Pop", "cat": "arcade", "catLabel": "Arcade", "color": "#14b8a6", "icon": "🐷", "diff": "Easy", "time": "1 min", "desc": "Pig Pop: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🐷 to score. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🐷", "speed": 720, "secs": 30}},
{"id": "xtg14", "title": "Frog Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#f43f5e", "icon": "🐸", "diff": "Medium", "time": "1 min", "desc": "Frog Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🐸 to score. The 🦟 costs 2 points. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🐸", "speed": 600, "secs": 30, "bad": "🦟"}},
{"id": "xtg15", "title": "Monkey Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#3b82f6", "icon": "🐵", "diff": "Medium", "time": "1 min", "desc": "Monkey Tap: targets pop up for 45 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🐵 to score. The 🍌 costs 2 points. 45 seconds on the clock.", "eng": "target", "cfg": {"icon": "🐵", "speed": 580, "secs": 45, "bad": "🍌", "pts": 1}},
{"id": "xtg16", "title": "Burger Bonanza", "cat": "arcade", "catLabel": "Arcade", "color": "#84cc16", "icon": "🍔", "diff": "Medium", "time": "1 min", "desc": "Burger Bonanza: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🍔 to score. The 🤢 costs 2 points. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🍔", "speed": 660, "secs": 30, "bad": "🤢"}},
{"id": "xtg17", "title": "Pizza Party Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#06b6d4", "icon": "🍕", "diff": "Easy", "time": "1 min", "desc": "Pizza Party Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🍕 to score. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🍕", "speed": 680, "secs": 30}},
{"id": "xtg18", "title": "Donut Dash Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#f97316", "icon": "🍩", "diff": "Medium", "time": "1 min", "desc": "Donut Dash Tap: targets pop up for 45 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🍩 to score. The 💣 costs 2 points. 45 seconds on the clock.", "eng": "target", "cfg": {"icon": "🍩", "speed": 620, "secs": 45, "bad": "💣", "pts": 1}},
{"id": "xtg19", "title": "Ice Cream Rush", "cat": "arcade", "catLabel": "Arcade", "color": "#0ea5e9", "icon": "🍦", "diff": "Easy", "time": "1 min", "desc": "Ice Cream Rush: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🍦 to score. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🍦", "speed": 700, "secs": 30}},
{"id": "xtg20", "title": "Candy Tap Rush", "cat": "arcade", "catLabel": "Arcade", "color": "#22c55e", "icon": "🍬", "diff": "Medium", "time": "1 min", "desc": "Candy Tap Rush: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🍬 to score. The 🦷 costs 2 points. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🍬", "speed": 600, "secs": 30, "bad": "🦷"}},
{"id": "xtg21", "title": "Cookie Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#eab308", "icon": "🍪", "diff": "Medium", "time": "1 min", "desc": "Cookie Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🍪 to score. The 💣 costs 2 points. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🍪", "speed": 640, "secs": 30, "bad": "💣"}},
{"id": "xtg22", "title": "Taco Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#ec4899", "icon": "🌮", "diff": "Easy", "time": "1 min", "desc": "Taco Tap: targets pop up for 45 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🌮 to score. 45 seconds on the clock.", "eng": "target", "cfg": {"icon": "🌮", "speed": 700, "secs": 45, "pts": 1}},
{"id": "xtg23", "title": "Sushi Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#8b5cf6", "icon": "🍣", "diff": "Medium", "time": "1 min", "desc": "Sushi Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🍣 to score. The 🦠 costs 2 points. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🍣", "speed": 660, "secs": 30, "bad": "🦠"}},
{"id": "xtg24", "title": "Popcorn Pop", "cat": "arcade", "catLabel": "Arcade", "color": "#ef4444", "icon": "🍿", "diff": "Medium", "time": "1 min", "desc": "Popcorn Pop: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🍿 to score. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🍿", "speed": 560, "secs": 30}},
{"id": "xtg25", "title": "Fish Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#14b8a6", "icon": "🐠", "diff": "Medium", "time": "1 min", "desc": "Fish Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🐠 to score. The 🦈 costs 2 points. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🐠", "speed": 620, "secs": 30, "bad": "🦈"}},
{"id": "xtg26", "title": "Octopus Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#f43f5e", "icon": "🐙", "diff": "Easy", "time": "1 min", "desc": "Octopus Tap: targets pop up for 45 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🐙 to score. 45 seconds on the clock.", "eng": "target", "cfg": {"icon": "🐙", "speed": 680, "secs": 45, "pts": 1}},
{"id": "xtg27", "title": "Crab Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#3b82f6", "icon": "🦀", "diff": "Medium", "time": "1 min", "desc": "Crab Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🦀 to score. The 💣 costs 2 points. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🦀", "speed": 640, "secs": 30, "bad": "💣"}},
{"id": "xtg28", "title": "Shark Tap", "cat": "action", "catLabel": "Action", "color": "#84cc16", "icon": "🦈", "diff": "Medium", "time": "1 min", "desc": "Shark Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🦈 to score. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🦈", "speed": 560, "secs": 30}},
{"id": "xtg29", "title": "Alien Tap", "cat": "action", "catLabel": "Action", "color": "#06b6d4", "icon": "👽", "diff": "Medium", "time": "1 min", "desc": "Alien Tap: targets pop up for 45 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 👽 to score. The ☄️ costs 2 points. 45 seconds on the clock.", "eng": "target", "cfg": {"icon": "👽", "speed": 600, "secs": 45, "bad": "☄️", "pts": 1}},
{"id": "xtg30", "title": "Rocket Tap", "cat": "action", "catLabel": "Action", "color": "#f97316", "icon": "🚀", "diff": "Medium", "time": "1 min", "desc": "Rocket Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🚀 to score. The 💣 costs 2 points. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🚀", "speed": 580, "secs": 30, "bad": "💣"}},
{"id": "xtg31", "title": "UFO Tap", "cat": "action", "catLabel": "Action", "color": "#0ea5e9", "icon": "🛸", "diff": "Medium", "time": "1 min", "desc": "UFO Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🛸 to score. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🛸", "speed": 620, "secs": 30}},
{"id": "xtg32", "title": "Ghost Tap", "cat": "action", "catLabel": "Action", "color": "#22c55e", "icon": "👻", "diff": "Medium", "time": "1 min", "desc": "Ghost Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 👻 to score. The 💣 costs 2 points. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "👻", "speed": 540, "secs": 30, "bad": "💣"}},
{"id": "xtg33", "title": "Pumpkin Smash", "cat": "arcade", "catLabel": "Arcade", "color": "#eab308", "icon": "🎃", "diff": "Medium", "time": "1 min", "desc": "Pumpkin Smash: targets pop up for 45 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🎃 to score. The 👻 costs 2 points. 45 seconds on the clock.", "eng": "target", "cfg": {"icon": "🎃", "speed": 660, "secs": 45, "bad": "👻", "pts": 1}},
{"id": "xtg34", "title": "Egg Hunt Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#ec4899", "icon": "🥚", "diff": "Easy", "time": "1 min", "desc": "Egg Hunt Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🥚 to score. The 🪨 costs 2 points. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🥚", "speed": 700, "secs": 30, "bad": "🪨"}},
{"id": "xtg35", "title": "Gem Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#8b5cf6", "icon": "💎", "diff": "Medium", "time": "1 min", "desc": "Gem Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 💎 to score. The 💣 costs 2 points. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "💎", "speed": 520, "secs": 30, "bad": "💣"}},
{"id": "xtg36", "title": "Heart Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#ef4444", "icon": "❤️", "diff": "Medium", "time": "1 min", "desc": "Heart Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the ❤️ to score. The 💔 costs 2 points. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "❤️", "speed": 640, "secs": 30, "bad": "💔"}},
{"id": "xtg37", "title": "Mushroom Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#14b8a6", "icon": "🍄", "diff": "Easy", "time": "1 min", "desc": "Mushroom Tap: targets pop up for 45 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🍄 to score. The 🍄‍🟫 costs 2 points. 45 seconds on the clock.", "eng": "target", "cfg": {"icon": "🍄", "speed": 680, "secs": 45, "bad": "🍄‍🟫", "pts": 1}},
{"id": "xtg38", "title": "Bee Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#f43f5e", "icon": "🐝", "diff": "Medium", "time": "1 min", "desc": "Bee Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🐝 to score. The 🦟 costs 2 points. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🐝", "speed": 540, "secs": 30, "bad": "🦟"}},
{"id": "xtg39", "title": "Butterfly Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#3b82f6", "icon": "🦋", "diff": "Easy", "time": "1 min", "desc": "Butterfly Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🦋 to score. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🦋", "speed": 720, "secs": 30}},
{"id": "xtg40", "title": "Ladybird Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#84cc16", "icon": "🐞", "diff": "Medium", "time": "1 min", "desc": "Ladybird Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🐞 to score. The 🐜 costs 2 points. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🐞", "speed": 660, "secs": 30, "bad": "🐜"}},
{"id": "xtg41", "title": "Snail Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#06b6d4", "icon": "🐌", "diff": "Easy", "time": "1 min", "desc": "Snail Tap: targets pop up for 45 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🐌 to score. 45 seconds on the clock.", "eng": "target", "cfg": {"icon": "🐌", "speed": 820, "secs": 45, "pts": 1}},
{"id": "xtg42", "title": "Chick Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#f97316", "icon": "🐤", "diff": "Medium", "time": "1 min", "desc": "Chick Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🐤 to score. The 🦊 costs 2 points. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🐤", "speed": 620, "secs": 30, "bad": "🦊"}},
{"id": "xtg43", "title": "Owl Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#0ea5e9", "icon": "🦉", "diff": "Easy", "time": "1 min", "desc": "Owl Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🦉 to score. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🦉", "speed": 700, "secs": 30}},
{"id": "xtg44", "title": "Football Tap", "cat": "sports", "catLabel": "Sports", "color": "#22c55e", "icon": "⚽", "diff": "Medium", "time": "1 min", "desc": "Football Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the ⚽ to score. The 💣 costs 2 points. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "⚽", "speed": 600, "secs": 30, "bad": "💣"}},
{"id": "xtg45", "title": "Basketball Tap", "cat": "sports", "catLabel": "Sports", "color": "#eab308", "icon": "🏀", "diff": "Medium", "time": "1 min", "desc": "Basketball Tap: targets pop up for 45 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🏀 to score. 45 seconds on the clock.", "eng": "target", "cfg": {"icon": "🏀", "speed": 620, "secs": 45, "pts": 1}},
{"id": "xtg46", "title": "Tennis Tap", "cat": "sports", "catLabel": "Sports", "color": "#ec4899", "icon": "🎾", "diff": "Medium", "time": "1 min", "desc": "Tennis Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🎾 to score. The 💣 costs 2 points. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🎾", "speed": 580, "secs": 30, "bad": "💣"}},
{"id": "xtg47", "title": "Baseball Tap", "cat": "sports", "catLabel": "Sports", "color": "#8b5cf6", "icon": "⚾", "diff": "Medium", "time": "1 min", "desc": "Baseball Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the ⚾ to score. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "⚾", "speed": 640, "secs": 30}},
{"id": "xtg48", "title": "Apple Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#ef4444", "icon": "🍎", "diff": "Medium", "time": "1 min", "desc": "Apple Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🍎 to score. The 🐛 costs 2 points. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "🍎", "speed": 660, "secs": 30, "bad": "🐛"}},
{"id": "xtg49", "title": "Banana Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#14b8a6", "icon": "🍌", "diff": "Medium", "time": "1 min", "desc": "Banana Tap: targets pop up for 45 seconds — tap fast, score big, avoid the traps.", "help": "Tap the 🍌 to score. The 💣 costs 2 points. 45 seconds on the clock.", "eng": "target", "cfg": {"icon": "🍌", "speed": 620, "secs": 45, "bad": "💣", "pts": 1}},
{"id": "xtg50", "title": "Star Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#f43f5e", "icon": "⭐", "diff": "Medium", "time": "1 min", "desc": "Star Tap: targets pop up for 30 seconds — tap fast, score big, avoid the traps.", "help": "Tap the ⭐ to score. The ☄️ costs 2 points. 30 seconds on the clock.", "eng": "target", "cfg": {"icon": "⭐", "speed": 560, "secs": 30, "bad": "☄️"}},
{"id": "xct1", "title": "Gem Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#3b82f6", "icon": "💎", "diff": "Medium", "time": "2–4 min", "desc": "Gem Catch: slide your catcher and grab the falling 💎 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; avoid 💣 — 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "💎", "basket": "🧺", "rate": 50, "speed": 2.6, "bad": "💣"}},
{"id": "xct2", "title": "Strawberry Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#84cc16", "icon": "🍓", "diff": "Medium", "time": "2–4 min", "desc": "Strawberry Catch: slide your catcher and grab the falling 🍓 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "🍓", "basket": "🧺", "rate": 52, "speed": 2.5}},
{"id": "xct3", "title": "Orange Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#06b6d4", "icon": "🍊", "diff": "Medium", "time": "2–4 min", "desc": "Orange Catch: slide your catcher and grab the falling 🍊 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; avoid 🍋 — 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "🍊", "basket": "🧺", "rate": 50, "speed": 2.6, "bad": "🍋"}},
{"id": "xct4", "title": "Grape Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#f97316", "icon": "🍇", "diff": "Medium", "time": "2–4 min", "desc": "Grape Catch: slide your catcher and grab the falling 🍇 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "🍇", "basket": "🧺", "rate": 48, "speed": 2.7}},
{"id": "xct5", "title": "Cherry Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#0ea5e9", "icon": "🍒", "diff": "Medium", "time": "2–4 min", "desc": "Cherry Catch: slide your catcher and grab the falling 🍒 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; avoid 🪨 — 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "🍒", "basket": "🧺", "rate": 46, "speed": 2.8, "bad": "🪨"}},
{"id": "xct6", "title": "Peach Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#22c55e", "icon": "🍑", "diff": "Medium", "time": "2–4 min", "desc": "Peach Catch: slide your catcher and grab the falling 🍑 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "🍑", "basket": "🧺", "rate": 52, "speed": 2.5}},
{"id": "xct7", "title": "Watermelon Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#eab308", "icon": "🍉", "diff": "Medium", "time": "2–4 min", "desc": "Watermelon Catch: slide your catcher and grab the falling 🍉 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; avoid 💣 — 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "🍉", "basket": "🧺", "rate": 54, "speed": 2.4, "bad": "💣"}},
{"id": "xct8", "title": "Pineapple Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#ec4899", "icon": "🍍", "diff": "Medium", "time": "2–4 min", "desc": "Pineapple Catch: slide your catcher and grab the falling 🍍 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "🍍", "basket": "🧺", "rate": 50, "speed": 2.6}},
{"id": "xct9", "title": "Banana Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#8b5cf6", "icon": "🍌", "diff": "Medium", "time": "2–4 min", "desc": "Banana Catch: slide your catcher and grab the falling 🍌 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; avoid 🕷️ — 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "🍌", "basket": "🧺", "rate": 47, "speed": 2.8, "bad": "🕷️"}},
{"id": "xct10", "title": "Candy Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#ef4444", "icon": "🍬", "diff": "Medium", "time": "2–4 min", "desc": "Candy Catch: slide your catcher and grab the falling 🍬 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; avoid 🦠 — 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "🍬", "basket": "🎃", "rate": 45, "speed": 2.9, "bad": "🦠"}},
{"id": "xct11", "title": "Chocolate Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#14b8a6", "icon": "🍫", "diff": "Medium", "time": "2–4 min", "desc": "Chocolate Catch: slide your catcher and grab the falling 🍫 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "🍫", "basket": "🧺", "rate": 51, "speed": 2.6}},
{"id": "xct12", "title": "Donut Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#f43f5e", "icon": "🍩", "diff": "Medium", "time": "2–4 min", "desc": "Donut Catch: slide your catcher and grab the falling 🍩 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; avoid 💣 — 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "🍩", "basket": "🧺", "rate": 48, "speed": 2.7, "bad": "💣"}},
{"id": "xct13", "title": "Cookie Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#3b82f6", "icon": "🍪", "diff": "Medium", "time": "2–4 min", "desc": "Cookie Catch: slide your catcher and grab the falling 🍪 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "🍪", "basket": "🧺", "rate": 50, "speed": 2.6}},
{"id": "xct14", "title": "Egg Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#84cc16", "icon": "🥚", "diff": "Medium", "time": "2–4 min", "desc": "Egg Catch: slide your catcher and grab the falling 🥚 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; avoid 🪨 — 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "🥚", "basket": "🧺", "rate": 44, "speed": 3.0, "bad": "🪨"}},
{"id": "xct15", "title": "Ball Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#06b6d4", "icon": "⚽", "diff": "Medium", "time": "2–4 min", "desc": "Ball Catch: slide your catcher and grab the falling ⚽ — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "⚽", "basket": "🧤", "rate": 46, "speed": 2.9}},
{"id": "xct16", "title": "Snowflake Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#f97316", "icon": "❄️", "diff": "Medium", "time": "2–4 min", "desc": "Snowflake Catch: slide your catcher and grab the falling ❄️ — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; avoid 🔥 — 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "❄️", "basket": "🧤", "rate": 52, "speed": 2.5, "bad": "🔥"}},
{"id": "xct17", "title": "Leaf Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#0ea5e9", "icon": "🍂", "diff": "Medium", "time": "2–4 min", "desc": "Leaf Catch: slide your catcher and grab the falling 🍂 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "🍂", "basket": "🧺", "rate": 55, "speed": 2.3}},
{"id": "xct18", "title": "Flower Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#22c55e", "icon": "🌸", "diff": "Medium", "time": "2–4 min", "desc": "Flower Catch: slide your catcher and grab the falling 🌸 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; avoid 🐝 — 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "🌸", "basket": "🧺", "rate": 50, "speed": 2.6, "bad": "🐝"}},
{"id": "xct19", "title": "Heart Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#eab308", "icon": "❤️", "diff": "Medium", "time": "2–4 min", "desc": "Heart Catch: slide your catcher and grab the falling ❤️ — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; avoid 💔 — 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "❤️", "basket": "💝", "rate": 47, "speed": 2.8, "bad": "💔"}},
{"id": "xct20", "title": "Butterfly Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#ec4899", "icon": "🦋", "diff": "Medium", "time": "2–4 min", "desc": "Butterfly Catch: slide your catcher and grab the falling 🦋 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; avoid 🕷️ — 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "🦋", "basket": "🥅", "rate": 49, "speed": 2.7, "bad": "🕷️"}},
{"id": "xct21", "title": "Raindrop Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#8b5cf6", "icon": "💧", "diff": "Medium", "time": "2–4 min", "desc": "Raindrop Catch: slide your catcher and grab the falling 💧 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; avoid 🍂 — 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "💧", "basket": "🪣", "rate": 45, "speed": 2.9, "bad": "🍂"}},
{"id": "xct22", "title": "Bubble Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#ef4444", "icon": "🫧", "diff": "Medium", "time": "2–4 min", "desc": "Bubble Catch: slide your catcher and grab the falling 🫧 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; avoid 📌 — 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "🫧", "basket": "🪣", "rate": 53, "speed": 2.4, "bad": "📌"}},
{"id": "xct23", "title": "Fish Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#14b8a6", "icon": "🐟", "diff": "Medium", "time": "2–4 min", "desc": "Fish Catch: slide your catcher and grab the falling 🐟 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; avoid 🦈 — 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "🐟", "basket": "🪣", "rate": 46, "speed": 2.9, "bad": "🦈"}},
{"id": "xct24", "title": "Pearl Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#f43f5e", "icon": "🦪", "diff": "Medium", "time": "2–4 min", "desc": "Pearl Catch: slide your catcher and grab the falling 🦪 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "🦪", "basket": "🪣", "rate": 51, "speed": 2.6}},
{"id": "xct25", "title": "Acorn Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#3b82f6", "icon": "🌰", "diff": "Medium", "time": "2–4 min", "desc": "Acorn Catch: slide your catcher and grab the falling 🌰 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; avoid 🐛 — 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "🌰", "basket": "🧺", "rate": 50, "speed": 2.6, "bad": "🐛"}},
{"id": "xct26", "title": "Mushroom Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#84cc16", "icon": "🍄", "diff": "Medium", "time": "2–4 min", "desc": "Mushroom Catch: slide your catcher and grab the falling 🍄 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; avoid 🍄‍🟫 — 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "🍄", "basket": "🧺", "rate": 48, "speed": 2.7, "bad": "🍄‍🟫"}},
{"id": "xct27", "title": "Coin Shower", "cat": "arcade", "catLabel": "Arcade", "color": "#06b6d4", "icon": "🪙", "diff": "Medium", "time": "2–4 min", "desc": "Coin Shower: slide your catcher and grab the falling 🪙 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; avoid 🪨 — 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "🪙", "basket": "💰", "rate": 43, "speed": 3.1, "bad": "🪨"}},
{"id": "xct28", "title": "Star Shower", "cat": "arcade", "catLabel": "Arcade", "color": "#f97316", "icon": "🌟", "diff": "Medium", "time": "2–4 min", "desc": "Star Shower: slide your catcher and grab the falling 🌟 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; avoid ☄️ — 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "🌟", "basket": "🧺", "rate": 45, "speed": 3.0, "bad": "☄️"}},
{"id": "xct29", "title": "Gift Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#0ea5e9", "icon": "🎁", "diff": "Medium", "time": "2–4 min", "desc": "Gift Catch: slide your catcher and grab the falling 🎁 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; avoid 💣 — 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "🎁", "basket": "🧺", "rate": 49, "speed": 2.7, "bad": "💣"}},
{"id": "xct30", "title": "Honey Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#22c55e", "icon": "🍯", "diff": "Medium", "time": "2–4 min", "desc": "Honey Catch: slide your catcher and grab the falling 🍯 — miss three and it ends.", "help": "Move with mouse, finger or arrow keys. Catch the falling items; avoid 🐝 — 3 misses or lost lives ends the game.", "eng": "catch", "cfg": {"icon": "🍯", "basket": "🧺", "rate": 52, "speed": 2.5, "bad": "🐝"}},
{"id": "xd1", "title": "Rocket Meteor Dodge", "cat": "action", "catLabel": "Action", "color": "#eab308", "icon": "🚀", "diff": "Hard", "time": "2–5 min", "desc": "Rocket Meteor Dodge: weave through danger and survive as long as you can.", "help": "Arrow keys or on-screen buttons move in all directions. Avoid every obstacle.", "eng": "dodge", "cfg": {"icon": "🚀", "obs": "🌠", "rate": 36, "speed": 3.4}},
{"id": "xd2", "title": "UFO Rocket Dodge", "cat": "action", "catLabel": "Action", "color": "#ec4899", "icon": "🛸", "diff": "Hard", "time": "2–5 min", "desc": "UFO Rocket Dodge: weave through danger and survive as long as you can.", "help": "Arrow keys or on-screen buttons move in all directions. Avoid every obstacle.", "eng": "dodge", "cfg": {"icon": "🛸", "obs": "🚀", "rate": 34, "speed": 3.5}},
{"id": "xd3", "title": "Knight Escape", "cat": "action", "catLabel": "Action", "color": "#8b5cf6", "icon": "🏇", "diff": "Hard", "time": "2–5 min", "desc": "Knight Escape: weave through danger and survive as long as you can.", "help": "Arrow keys or on-screen buttons move in all directions. Avoid every obstacle.", "eng": "dodge", "cfg": {"icon": "🏇", "obs": "🐉", "rate": 40, "speed": 3.0, "bg": "#1e293b"}},
{"id": "xd4", "title": "Bee Escape", "cat": "action", "catLabel": "Action", "color": "#ef4444", "icon": "🐝", "diff": "Hard", "time": "2–5 min", "desc": "Bee Escape: weave through danger and survive as long as you can.", "help": "Arrow keys or on-screen buttons move in all directions. Avoid every obstacle.", "eng": "dodge", "cfg": {"icon": "🐝", "obs": "🕸️", "rate": 38, "speed": 3.1, "bg": "#422006"}},
{"id": "xd5", "title": "Penguin Ice Dodge", "cat": "action", "catLabel": "Action", "color": "#14b8a6", "icon": "🐧", "diff": "Hard", "time": "2–5 min", "desc": "Penguin Ice Dodge: weave through danger and survive as long as you can.", "help": "Arrow keys or on-screen buttons move in all directions. Avoid every obstacle.", "eng": "dodge", "cfg": {"icon": "🐧", "obs": "🧊", "rate": 42, "speed": 2.8, "bg": "#0c4a6e"}},
{"id": "xd6", "title": "Turtle Reef Dive", "cat": "action", "catLabel": "Action", "color": "#f43f5e", "icon": "🐢", "diff": "Hard", "time": "2–5 min", "desc": "Turtle Reef Dive: weave through danger and survive as long as you can.", "help": "Arrow keys or on-screen buttons move in all directions. Avoid every obstacle.", "eng": "dodge", "cfg": {"icon": "🐢", "obs": "🦈", "rate": 40, "speed": 2.9, "bg": "#082f49"}},
{"id": "xd7", "title": "Bat Cave Escape", "cat": "action", "catLabel": "Action", "color": "#3b82f6", "icon": "🦇", "diff": "Hard", "time": "2–5 min", "desc": "Bat Cave Escape: weave through danger and survive as long as you can.", "help": "Arrow keys or on-screen buttons move in all directions. Avoid every obstacle.", "eng": "dodge", "cfg": {"icon": "🦇", "obs": "🪨", "rate": 36, "speed": 3.3, "bg": "#1e1b4b"}},
{"id": "xd8", "title": "Witch Flight", "cat": "action", "catLabel": "Action", "color": "#84cc16", "icon": "🧙", "diff": "Hard", "time": "2–5 min", "desc": "Witch Flight: weave through danger and survive as long as you can.", "help": "Arrow keys or on-screen buttons move in all directions. Avoid every obstacle.", "eng": "dodge", "cfg": {"icon": "🧙", "obs": "🌲", "rate": 38, "speed": 3.2, "bg": "#14532d"}},
{"id": "xd9", "title": "Santa Sleigh Dodge", "cat": "action", "catLabel": "Action", "color": "#06b6d4", "icon": "🎅", "diff": "Hard", "time": "2–5 min", "desc": "Santa Sleigh Dodge: weave through danger and survive as long as you can.", "help": "Arrow keys or on-screen buttons move in all directions. Avoid every obstacle.", "eng": "dodge", "cfg": {"icon": "🎅", "obs": "🎄", "rate": 42, "speed": 2.8, "bg": "#7f1d1d"}},
{"id": "xd10", "title": "Dragon Flight", "cat": "action", "catLabel": "Action", "color": "#f97316", "icon": "🐲", "diff": "Hard", "time": "2–5 min", "desc": "Dragon Flight: weave through danger and survive as long as you can.", "help": "Arrow keys or on-screen buttons move in all directions. Avoid every obstacle.", "eng": "dodge", "cfg": {"icon": "🐲", "obs": "🗡️", "rate": 34, "speed": 3.5, "bg": "#450a0a"}},
{"id": "xd11", "title": "Swimmer Shark Waters", "cat": "action", "catLabel": "Action", "color": "#0ea5e9", "icon": "🏊", "diff": "Hard", "time": "2–5 min", "desc": "Swimmer Shark Waters: weave through danger and survive as long as you can.", "help": "Arrow keys or on-screen buttons move in all directions. Avoid every obstacle.", "eng": "dodge", "cfg": {"icon": "🏊", "obs": "🦈", "rate": 38, "speed": 3.1, "bg": "#082f49"}},
{"id": "xd12", "title": "Parrot Jungle Dodge", "cat": "action", "catLabel": "Action", "color": "#22c55e", "icon": "🦜", "diff": "Hard", "time": "2–5 min", "desc": "Parrot Jungle Dodge: weave through danger and survive as long as you can.", "help": "Arrow keys or on-screen buttons move in all directions. Avoid every obstacle.", "eng": "dodge", "cfg": {"icon": "🦜", "obs": "🐍", "rate": 40, "speed": 3.0, "bg": "#14532d"}},
{"id": "xd13", "title": "Monkey Swing Dodge", "cat": "action", "catLabel": "Action", "color": "#eab308", "icon": "🐒", "diff": "Hard", "time": "2–5 min", "desc": "Monkey Swing Dodge: weave through danger and survive as long as you can.", "help": "Arrow keys or on-screen buttons move in all directions. Avoid every obstacle.", "eng": "dodge", "cfg": {"icon": "🐒", "obs": "🪵", "rate": 39, "speed": 3.1, "bg": "#14532d"}},
{"id": "xd14", "title": "Frog Pond Dodge", "cat": "action", "catLabel": "Action", "color": "#ec4899", "icon": "🐸", "diff": "Hard", "time": "2–5 min", "desc": "Frog Pond Dodge: weave through danger and survive as long as you can.", "help": "Arrow keys or on-screen buttons move in all directions. Avoid every obstacle.", "eng": "dodge", "cfg": {"icon": "🐸", "obs": "🐊", "rate": 41, "speed": 2.9, "bg": "#14532d"}},
{"id": "xd15", "title": "Cat Alley Dodge", "cat": "action", "catLabel": "Action", "color": "#8b5cf6", "icon": "🐈", "diff": "Hard", "time": "2–5 min", "desc": "Cat Alley Dodge: weave through danger and survive as long as you can.", "help": "Arrow keys or on-screen buttons move in all directions. Avoid every obstacle.", "eng": "dodge", "cfg": {"icon": "🐈", "obs": "🐕", "rate": 37, "speed": 3.2, "bg": "#1e293b"}},
{"id": "xd16", "title": "Mouse Run Dodge", "cat": "action", "catLabel": "Action", "color": "#ef4444", "icon": "🐭", "diff": "Hard", "time": "2–5 min", "desc": "Mouse Run Dodge: weave through danger and survive as long as you can.", "help": "Arrow keys or on-screen buttons move in all directions. Avoid every obstacle.", "eng": "dodge", "cfg": {"icon": "🐭", "obs": "🐈", "rate": 35, "speed": 3.4, "bg": "#1e293b"}},
{"id": "xd17", "title": "Rabbit Burrow Dodge", "cat": "action", "catLabel": "Action", "color": "#14b8a6", "icon": "🐇", "diff": "Hard", "time": "2–5 min", "desc": "Rabbit Burrow Dodge: weave through danger and survive as long as you can.", "help": "Arrow keys or on-screen buttons move in all directions. Avoid every obstacle.", "eng": "dodge", "cfg": {"icon": "🐇", "obs": "🦊", "rate": 38, "speed": 3.1, "bg": "#422006"}},
{"id": "xd18", "title": "Snail Trail Dodge", "cat": "action", "catLabel": "Action", "color": "#f43f5e", "icon": "🐌", "diff": "Hard", "time": "2–5 min", "desc": "Snail Trail Dodge: weave through danger and survive as long as you can.", "help": "Arrow keys or on-screen buttons move in all directions. Avoid every obstacle.", "eng": "dodge", "cfg": {"icon": "🐌", "obs": "🐦", "rate": 44, "speed": 2.6, "bg": "#14532d"}},
{"id": "xd19", "title": "Balloon Sky Dodge", "cat": "action", "catLabel": "Action", "color": "#3b82f6", "icon": "🎈", "diff": "Hard", "time": "2–5 min", "desc": "Balloon Sky Dodge: weave through danger and survive as long as you can.", "help": "Arrow keys or on-screen buttons move in all directions. Avoid every obstacle.", "eng": "dodge", "cfg": {"icon": "🎈", "obs": "🦅", "rate": 40, "speed": 2.9, "bg": "#0c4a6e"}},
{"id": "xd20", "title": "Paper Plane Storm", "cat": "action", "catLabel": "Action", "color": "#84cc16", "icon": "✈️", "diff": "Hard", "time": "2–5 min", "desc": "Paper Plane Storm: weave through danger and survive as long as you can.", "help": "Arrow keys or on-screen buttons move in all directions. Avoid every obstacle.", "eng": "dodge", "cfg": {"icon": "✈️", "obs": "🌩️", "rate": 36, "speed": 3.3, "bg": "#1e293b"}},
{"id": "xd21", "title": "Boat Rock Dodge", "cat": "action", "catLabel": "Action", "color": "#06b6d4", "icon": "🚤", "diff": "Hard", "time": "2–5 min", "desc": "Boat Rock Dodge: weave through danger and survive as long as you can.", "help": "Arrow keys or on-screen buttons move in all directions. Avoid every obstacle.", "eng": "dodge", "cfg": {"icon": "🚤", "obs": "🪨", "rate": 41, "speed": 2.9, "bg": "#082f49"}},
{"id": "xd22", "title": "Miner Cave Dodge", "cat": "action", "catLabel": "Action", "color": "#f97316", "icon": "⛏️", "diff": "Hard", "time": "2–5 min", "desc": "Miner Cave Dodge: weave through danger and survive as long as you can.", "help": "Arrow keys or on-screen buttons move in all directions. Avoid every obstacle.", "eng": "dodge", "cfg": {"icon": "⛏️", "obs": "🪨", "rate": 37, "speed": 3.2, "bg": "#1c1917"}},
{"id": "xd23", "title": "Firefly Night Dodge", "cat": "action", "catLabel": "Action", "color": "#0ea5e9", "icon": "✨", "diff": "Hard", "time": "2–5 min", "desc": "Firefly Night Dodge: weave through danger and survive as long as you can.", "help": "Arrow keys or on-screen buttons move in all directions. Avoid every obstacle.", "eng": "dodge", "cfg": {"icon": "✨", "obs": "🦇", "rate": 39, "speed": 3.0, "bg": "#1e1b4b"}},
{"id": "xd24", "title": "Ladybird Garden Dodge", "cat": "action", "catLabel": "Action", "color": "#22c55e", "icon": "🐞", "diff": "Hard", "time": "2–5 min", "desc": "Ladybird Garden Dodge: weave through danger and survive as long as you can.", "help": "Arrow keys or on-screen buttons move in all directions. Avoid every obstacle.", "eng": "dodge", "cfg": {"icon": "🐞", "obs": "🐜", "rate": 43, "speed": 2.7, "bg": "#14532d"}},
{"id": "xr1", "title": "Taxi Rush", "cat": "racing", "catLabel": "Racing", "color": "#eab308", "icon": "🚕", "diff": "Medium", "time": "2–5 min", "desc": "Taxi Rush: switch lanes, dodge traffic and rack up the metres.", "help": "← → keys, tap left/right of the road, or the buttons to change lane. Avoid the obstacles.", "eng": "race", "cfg": {"icon": "🚕", "obs": "🚗", "speed": 3.4, "rate": 50}},
{"id": "xr2", "title": "Bus Derby", "cat": "racing", "catLabel": "Racing", "color": "#ec4899", "icon": "🚌", "diff": "Medium", "time": "2–5 min", "desc": "Bus Derby: switch lanes, dodge traffic and rack up the metres.", "help": "← → keys, tap left/right of the road, or the buttons to change lane. Avoid the obstacles.", "eng": "race", "cfg": {"icon": "🚌", "obs": "🚙", "speed": 3.0, "rate": 56}},
{"id": "xr3", "title": "Police Chase", "cat": "racing", "catLabel": "Racing", "color": "#8b5cf6", "icon": "🚓", "diff": "Hard", "time": "2–5 min", "desc": "Police Chase: switch lanes, dodge traffic and rack up the metres.", "help": "← → keys, tap left/right of the road, or the buttons to change lane. Avoid the obstacles.", "eng": "race", "cfg": {"icon": "🚓", "obs": "🚗", "speed": 3.8, "rate": 46}},
{"id": "xr4", "title": "Ambulance Rush", "cat": "racing", "catLabel": "Racing", "color": "#ef4444", "icon": "🚑", "diff": "Medium", "time": "2–5 min", "desc": "Ambulance Rush: switch lanes, dodge traffic and rack up the metres.", "help": "← → keys, tap left/right of the road, or the buttons to change lane. Avoid the obstacles.", "eng": "race", "cfg": {"icon": "🚑", "obs": "🚐", "speed": 3.7, "rate": 47}},
{"id": "xr5", "title": "Fire Truck Rush", "cat": "racing", "catLabel": "Racing", "color": "#14b8a6", "icon": "🚒", "diff": "Medium", "time": "2–5 min", "desc": "Fire Truck Rush: switch lanes, dodge traffic and rack up the metres.", "help": "← → keys, tap left/right of the road, or the buttons to change lane. Avoid the obstacles.", "eng": "race", "cfg": {"icon": "🚒", "obs": "🚕", "speed": 3.6, "rate": 48}},
{"id": "xr6", "title": "Tractor Run", "cat": "racing", "catLabel": "Racing", "color": "#f43f5e", "icon": "🚜", "diff": "Medium", "time": "2–5 min", "desc": "Tractor Run: switch lanes, dodge traffic and rack up the metres.", "help": "← → keys, tap left/right of the road, or the buttons to change lane. Avoid the obstacles.", "eng": "race", "cfg": {"icon": "🚜", "obs": "🛻", "speed": 2.8, "rate": 58}},
{"id": "xr7", "title": "Truck Highway", "cat": "racing", "catLabel": "Racing", "color": "#3b82f6", "icon": "🚚", "diff": "Medium", "time": "2–5 min", "desc": "Truck Highway: switch lanes, dodge traffic and rack up the metres.", "help": "← → keys, tap left/right of the road, or the buttons to change lane. Avoid the obstacles.", "eng": "race", "cfg": {"icon": "🚚", "obs": "🚗", "speed": 3.3, "rate": 51}},
{"id": "xr8", "title": "Van Adventure", "cat": "racing", "catLabel": "Racing", "color": "#84cc16", "icon": "🚐", "diff": "Medium", "time": "2–5 min", "desc": "Van Adventure: switch lanes, dodge traffic and rack up the metres.", "help": "← → keys, tap left/right of the road, or the buttons to change lane. Avoid the obstacles.", "eng": "race", "cfg": {"icon": "🚐", "obs": "🚙", "speed": 3.2, "rate": 52}},
{"id": "xr9", "title": "Scooter Zip", "cat": "racing", "catLabel": "Racing", "color": "#06b6d4", "icon": "🛵", "diff": "Hard", "time": "2–5 min", "desc": "Scooter Zip: switch lanes, dodge traffic and rack up the metres.", "help": "← → keys, tap left/right of the road, or the buttons to change lane. Avoid the obstacles.", "eng": "race", "cfg": {"icon": "🛵", "obs": "🚗", "speed": 3.9, "rate": 45}},
{"id": "xr10", "title": "Bicycle Sprint", "cat": "racing", "catLabel": "Racing", "color": "#f97316", "icon": "🚲", "diff": "Medium", "time": "2–5 min", "desc": "Bicycle Sprint: switch lanes, dodge traffic and rack up the metres.", "help": "← → keys, tap left/right of the road, or the buttons to change lane. Avoid the obstacles.", "eng": "race", "cfg": {"icon": "🚲", "obs": "🛵", "speed": 3.1, "rate": 54}},
{"id": "xr11", "title": "Rocket Roadster", "cat": "racing", "catLabel": "Racing", "color": "#0ea5e9", "icon": "🚀", "diff": "Hard", "time": "2–5 min", "desc": "Rocket Roadster: switch lanes, dodge traffic and rack up the metres.", "help": "← → keys, tap left/right of the road, or the buttons to change lane. Avoid the obstacles.", "eng": "race", "cfg": {"icon": "🚀", "obs": "🛸", "speed": 4.4, "rate": 42}},
{"id": "xr12", "title": "UFO Highway", "cat": "racing", "catLabel": "Racing", "color": "#22c55e", "icon": "🛸", "diff": "Hard", "time": "2–5 min", "desc": "UFO Highway: switch lanes, dodge traffic and rack up the metres.", "help": "← → keys, tap left/right of the road, or the buttons to change lane. Avoid the obstacles.", "eng": "race", "cfg": {"icon": "🛸", "obs": "🚀", "speed": 4.3, "rate": 43}},
{"id": "xr13", "title": "Santa Sleigh Ride", "cat": "racing", "catLabel": "Racing", "color": "#eab308", "icon": "🎅", "diff": "Medium", "time": "2–5 min", "desc": "Santa Sleigh Ride: switch lanes, dodge traffic and rack up the metres.", "help": "← → keys, tap left/right of the road, or the buttons to change lane. Avoid the obstacles.", "eng": "race", "cfg": {"icon": "🎅", "obs": "🎄", "speed": 3.0, "rate": 55}},
{"id": "xr14", "title": "Train Express", "cat": "racing", "catLabel": "Racing", "color": "#ec4899", "icon": "🚂", "diff": "Medium", "time": "2–5 min", "desc": "Train Express: switch lanes, dodge traffic and rack up the metres.", "help": "← → keys, tap left/right of the road, or the buttons to change lane. Avoid the obstacles.", "eng": "race", "cfg": {"icon": "🚂", "obs": "🚧", "speed": 3.5, "rate": 49}},
{"id": "xr15", "title": "Monster Truck Jam", "cat": "racing", "catLabel": "Racing", "color": "#8b5cf6", "icon": "🛻", "diff": "Medium", "time": "2–5 min", "desc": "Monster Truck Jam: switch lanes, dodge traffic and rack up the metres.", "help": "← → keys, tap left/right of the road, or the buttons to change lane. Avoid the obstacles.", "eng": "race", "cfg": {"icon": "🛻", "obs": "🚜", "speed": 3.4, "rate": 50}},
{"id": "xr16", "title": "Horse Gallop Race", "cat": "racing", "catLabel": "Racing", "color": "#ef4444", "icon": "🏇", "diff": "Medium", "time": "2–5 min", "desc": "Horse Gallop Race: switch lanes, dodge traffic and rack up the metres.", "help": "← → keys, tap left/right of the road, or the buttons to change lane. Avoid the obstacles.", "eng": "race", "cfg": {"icon": "🏇", "obs": "🪵", "speed": 3.3, "rate": 51}},
{"id": "xr17", "title": "Pirate Ship Race", "cat": "racing", "catLabel": "Racing", "color": "#14b8a6", "icon": "🏴‍☠️", "diff": "Medium", "time": "2–5 min", "desc": "Pirate Ship Race: switch lanes, dodge traffic and rack up the metres.", "help": "← → keys, tap left/right of the road, or the buttons to change lane. Avoid the obstacles.", "eng": "race", "cfg": {"icon": "🏴‍☠️", "obs": "🪨", "speed": 2.7, "rate": 57}},
{"id": "xr18", "title": "Jeep Safari Race", "cat": "racing", "catLabel": "Racing", "color": "#f43f5e", "icon": "🚙", "diff": "Medium", "time": "2–5 min", "desc": "Jeep Safari Race: switch lanes, dodge traffic and rack up the metres.", "help": "← → keys, tap left/right of the road, or the buttons to change lane. Avoid the obstacles.", "eng": "race", "cfg": {"icon": "🚙", "obs": "🦁", "speed": 3.2, "rate": 52}},
{"id": "xr19", "title": "Limousine Cruise", "cat": "racing", "catLabel": "Racing", "color": "#3b82f6", "icon": "🚘", "diff": "Medium", "time": "2–5 min", "desc": "Limousine Cruise: switch lanes, dodge traffic and rack up the metres.", "help": "← → keys, tap left/right of the road, or the buttons to change lane. Avoid the obstacles.", "eng": "race", "cfg": {"icon": "🚘", "obs": "🚗", "speed": 3.1, "rate": 53}},
{"id": "xr20", "title": "Go-Kart Rush", "cat": "racing", "catLabel": "Racing", "color": "#84cc16", "icon": "🏎️", "diff": "Hard", "time": "2–5 min", "desc": "Go-Kart Rush: switch lanes, dodge traffic and rack up the metres.", "help": "← → keys, tap left/right of the road, or the buttons to change lane. Avoid the obstacles.", "eng": "race", "cfg": {"icon": "🏎️", "obs": "🛞", "speed": 4.0, "rate": 44}},
{"id": "xj1", "title": "Bunny Hop", "cat": "arcade", "catLabel": "Arcade", "color": "#06b6d4", "icon": "🐰", "diff": "Medium", "time": "1–3 min", "desc": "Bunny Hop: jump the obstacles and run as far as you can.", "help": "Space, ↑, tap, or the Jump button. One hit ends the run.", "eng": "jump", "cfg": {"icon": "🐰", "obs": "🪨", "speed": 4.0, "grav": 0.8, "jump": 15, "rate": 110}},
{"id": "xj2", "title": "Kangaroo Jump", "cat": "arcade", "catLabel": "Arcade", "color": "#f97316", "icon": "🦘", "diff": "Medium", "time": "1–3 min", "desc": "Kangaroo Jump: jump the obstacles and run as far as you can.", "help": "Space, ↑, tap, or the Jump button. One hit ends the run.", "eng": "jump", "cfg": {"icon": "🦘", "obs": "🪵", "speed": 4.2, "grav": 0.75, "jump": 15.5, "rate": 108}},
{"id": "xj3", "title": "Horse Leap", "cat": "arcade", "catLabel": "Arcade", "color": "#0ea5e9", "icon": "🐴", "diff": "Medium", "time": "1–3 min", "desc": "Horse Leap: jump the obstacles and run as far as you can.", "help": "Space, ↑, tap, or the Jump button. One hit ends the run.", "eng": "jump", "cfg": {"icon": "🐴", "obs": "🪵", "speed": 4.4, "grav": 0.85, "jump": 15, "rate": 105}},
{"id": "xj4", "title": "Deer Dash", "cat": "arcade", "catLabel": "Arcade", "color": "#22c55e", "icon": "🦌", "diff": "Medium", "time": "1–3 min", "desc": "Deer Dash: jump the obstacles and run as far as you can.", "help": "Space, ↑, tap, or the Jump button. One hit ends the run.", "eng": "jump", "cfg": {"icon": "🦌", "obs": "🌲", "speed": 4.3, "grav": 0.8, "jump": 15, "rate": 107, "bg": "#dcfce7"}},
{"id": "xj5", "title": "Cheetah Sprint", "cat": "arcade", "catLabel": "Arcade", "color": "#eab308", "icon": "🐆", "diff": "Medium", "time": "1–3 min", "desc": "Cheetah Sprint: jump the obstacles and run as far as you can.", "help": "Space, ↑, tap, or the Jump button. One hit ends the run.", "eng": "jump", "cfg": {"icon": "🐆", "obs": "🪨", "speed": 5.0, "grav": 0.9, "jump": 15, "rate": 100}},
{"id": "xj6", "title": "Tiger Leap", "cat": "arcade", "catLabel": "Arcade", "color": "#ec4899", "icon": "🐅", "diff": "Medium", "time": "1–3 min", "desc": "Tiger Leap: jump the obstacles and run as far as you can.", "help": "Space, ↑, tap, or the Jump button. One hit ends the run.", "eng": "jump", "cfg": {"icon": "🐅", "obs": "🔥", "speed": 4.8, "grav": 0.85, "jump": 15.5, "rate": 102}},
{"id": "xj7", "title": "Zebra Run", "cat": "arcade", "catLabel": "Arcade", "color": "#8b5cf6", "icon": "🦓", "diff": "Medium", "time": "1–3 min", "desc": "Zebra Run: jump the obstacles and run as far as you can.", "help": "Space, ↑, tap, or the Jump button. One hit ends the run.", "eng": "jump", "cfg": {"icon": "🦓", "obs": "🪵", "speed": 4.3, "grav": 0.8, "jump": 15, "rate": 106}},
{"id": "xj8", "title": "Llama Hop", "cat": "arcade", "catLabel": "Arcade", "color": "#ef4444", "icon": "🦙", "diff": "Medium", "time": "1–3 min", "desc": "Llama Hop: jump the obstacles and run as far as you can.", "help": "Space, ↑, tap, or the Jump button. One hit ends the run.", "eng": "jump", "cfg": {"icon": "🦙", "obs": "🌵", "speed": 4.1, "grav": 0.75, "jump": 15, "rate": 109}},
{"id": "xj9", "title": "Goat Climb", "cat": "arcade", "catLabel": "Arcade", "color": "#14b8a6", "icon": "🐐", "diff": "Medium", "time": "1–3 min", "desc": "Goat Climb: jump the obstacles and run as far as you can.", "help": "Space, ↑, tap, or the Jump button. One hit ends the run.", "eng": "jump", "cfg": {"icon": "🐐", "obs": "🪨", "speed": 4.2, "grav": 0.85, "jump": 15, "rate": 108}},
{"id": "xj10", "title": "Sheep Jump", "cat": "arcade", "catLabel": "Arcade", "color": "#f43f5e", "icon": "🐑", "diff": "Medium", "time": "1–3 min", "desc": "Sheep Jump: jump the obstacles and run as far as you can.", "help": "Space, ↑, tap, or the Jump button. One hit ends the run.", "eng": "jump", "cfg": {"icon": "🐑", "obs": "🪵", "speed": 3.9, "grav": 0.8, "jump": 14.5, "rate": 112, "bg": "#dcfce7"}},
{"id": "xj11", "title": "Cat Leap", "cat": "arcade", "catLabel": "Arcade", "color": "#3b82f6", "icon": "🐈", "diff": "Medium", "time": "1–3 min", "desc": "Cat Leap: jump the obstacles and run as far as you can.", "help": "Space, ↑, tap, or the Jump button. One hit ends the run.", "eng": "jump", "cfg": {"icon": "🐈", "obs": "🪨", "speed": 4.5, "grav": 0.8, "jump": 15, "rate": 104}},
{"id": "xj12", "title": "Puppy Run", "cat": "arcade", "catLabel": "Arcade", "color": "#84cc16", "icon": "🐕", "diff": "Medium", "time": "1–3 min", "desc": "Puppy Run: jump the obstacles and run as far as you can.", "help": "Space, ↑, tap, or the Jump button. One hit ends the run.", "eng": "jump", "cfg": {"icon": "🐕", "obs": "🪵", "speed": 4.0, "grav": 0.8, "jump": 14.5, "rate": 110}},
{"id": "xj13", "title": "Panda Roll", "cat": "arcade", "catLabel": "Arcade", "color": "#06b6d4", "icon": "🐼", "diff": "Medium", "time": "1–3 min", "desc": "Panda Roll: jump the obstacles and run as far as you can.", "help": "Space, ↑, tap, or the Jump button. One hit ends the run.", "eng": "jump", "cfg": {"icon": "🐼", "obs": "🎋", "speed": 3.8, "grav": 0.7, "jump": 14, "rate": 114, "bg": "#dcfce7"}},
{"id": "xj14", "title": "Koala Climb", "cat": "arcade", "catLabel": "Arcade", "color": "#f97316", "icon": "🐨", "diff": "Medium", "time": "1–3 min", "desc": "Koala Climb: jump the obstacles and run as far as you can.", "help": "Space, ↑, tap, or the Jump button. One hit ends the run.", "eng": "jump", "cfg": {"icon": "🐨", "obs": "🪨", "speed": 3.9, "grav": 0.75, "jump": 14.5, "rate": 112}},
{"id": "xj15", "title": "Penguin Jump", "cat": "arcade", "catLabel": "Arcade", "color": "#0ea5e9", "icon": "🐧", "diff": "Medium", "time": "1–3 min", "desc": "Penguin Jump: jump the obstacles and run as far as you can.", "help": "Space, ↑, tap, or the Jump button. One hit ends the run.", "eng": "jump", "cfg": {"icon": "🐧", "obs": "🧊", "speed": 4.0, "grav": 0.8, "jump": 15, "rate": 110, "bg": "#e0f2fe"}},
{"id": "xj16", "title": "Moon Jump", "cat": "arcade", "catLabel": "Arcade", "color": "#22c55e", "icon": "🧑‍🚀", "diff": "Medium", "time": "1–3 min", "desc": "Moon Jump: jump the obstacles and run as far as you can.", "help": "Space, ↑, tap, or the Jump button. One hit ends the run.", "eng": "jump", "cfg": {"icon": "🧑‍🚀", "obs": "🪨", "speed": 3.6, "grav": 0.35, "jump": 12, "rate": 116, "bg": "#111827"}},
{"id": "xtm1", "title": "Penalty Kick Pro", "cat": "sports", "catLabel": "Sports", "color": "#eab308", "icon": "⚽", "diff": "Medium", "time": "1–2 min", "desc": "Penalty Kick Pro: stop the moving marker inside the top corner to score.", "help": "Press the button when the marker is inside the TOP CORNER zone.", "eng": "timing", "cfg": {"icon": "⚽", "zone": [42, 58], "speed": 1.6, "btn": "⚽ Shoot!", "zoneLabel": "TOP CORNER"}},
{"id": "xtm2", "title": "Free Throw Master", "cat": "sports", "catLabel": "Sports", "color": "#ec4899", "icon": "🏀", "diff": "Medium", "time": "1–2 min", "desc": "Free Throw Master: stop the moving marker inside the swish zone to score.", "help": "Press the button when the marker is inside the SWISH ZONE zone.", "eng": "timing", "cfg": {"icon": "🏀", "zone": [44, 56], "speed": 1.4, "btn": "🏀 Shoot!", "zoneLabel": "SWISH ZONE"}},
{"id": "xtm3", "title": "Darts Champion", "cat": "sports", "catLabel": "Sports", "color": "#8b5cf6", "icon": "🎯", "diff": "Medium", "time": "1–2 min", "desc": "Darts Champion: stop the moving marker inside the bullseye to score.", "help": "Press the button when the marker is inside the BULLSEYE zone.", "eng": "timing", "cfg": {"icon": "🎯", "zone": [46, 54], "speed": 1.8, "btn": "🎯 Throw!", "zoneLabel": "BULLSEYE"}},
{"id": "xtm4", "title": "Golf Putting Pro", "cat": "sports", "catLabel": "Sports", "color": "#ef4444", "icon": "⛳", "diff": "Medium", "time": "1–2 min", "desc": "Golf Putting Pro: stop the moving marker inside the hole line to score.", "help": "Press the button when the marker is inside the HOLE LINE zone.", "eng": "timing", "cfg": {"icon": "⛳", "zone": [43, 57], "speed": 1.3, "btn": "⛳ Putt!", "zoneLabel": "HOLE LINE"}},
{"id": "xtm5", "title": "Fishing Strike", "cat": "sports", "catLabel": "Sports", "color": "#14b8a6", "icon": "🎣", "diff": "Medium", "time": "1–2 min", "desc": "Fishing Strike: stop the moving marker inside the bite zone to score.", "help": "Press the button when the marker is inside the BITE ZONE zone.", "eng": "timing", "cfg": {"icon": "🎣", "zone": [40, 60], "speed": 1.2, "btn": "🎣 Reel!", "zoneLabel": "BITE ZONE"}},
{"id": "xtm6", "title": "Volleyball Spike", "cat": "sports", "catLabel": "Sports", "color": "#f43f5e", "icon": "🏐", "diff": "Medium", "time": "1–2 min", "desc": "Volleyball Spike: stop the moving marker inside the power zone to score.", "help": "Press the button when the marker is inside the POWER ZONE zone.", "eng": "timing", "cfg": {"icon": "🏐", "zone": [41, 59], "speed": 1.5, "btn": "🏐 Spike!", "zoneLabel": "POWER ZONE"}},
{"id": "xtm7", "title": "Rugby Kick", "cat": "sports", "catLabel": "Sports", "color": "#3b82f6", "icon": "🏈", "diff": "Medium", "time": "1–2 min", "desc": "Rugby Kick: stop the moving marker inside the between posts to score.", "help": "Press the button when the marker is inside the BETWEEN POSTS zone.", "eng": "timing", "cfg": {"icon": "🏈", "zone": [44, 56], "speed": 1.5, "btn": "🏈 Kick!", "zoneLabel": "BETWEEN POSTS"}},
{"id": "xtm8", "title": "Tennis Serve Ace", "cat": "sports", "catLabel": "Sports", "color": "#84cc16", "icon": "🎾", "diff": "Medium", "time": "1–2 min", "desc": "Tennis Serve Ace: stop the moving marker inside the ace zone to score.", "help": "Press the button when the marker is inside the ACE ZONE zone.", "eng": "timing", "cfg": {"icon": "🎾", "zone": [45, 55], "speed": 1.7, "btn": "🎾 Serve!", "zoneLabel": "ACE ZONE"}},
{"id": "xtm9", "title": "Boxing Jab Timer", "cat": "sports", "catLabel": "Sports", "color": "#06b6d4", "icon": "🥊", "diff": "Medium", "time": "1–2 min", "desc": "Boxing Jab Timer: stop the moving marker inside the knockout zone to score.", "help": "Press the button when the marker is inside the KNOCKOUT ZONE zone.", "eng": "timing", "cfg": {"icon": "🥊", "zone": [42, 58], "speed": 1.6, "btn": "🥊 Jab!", "zoneLabel": "KNOCKOUT ZONE"}},
{"id": "xtm10", "title": "Badminton Smash", "cat": "sports", "catLabel": "Sports", "color": "#f97316", "icon": "🏸", "diff": "Medium", "time": "1–2 min", "desc": "Badminton Smash: stop the moving marker inside the smash zone to score.", "help": "Press the button when the marker is inside the SMASH ZONE zone.", "eng": "timing", "cfg": {"icon": "🏸", "zone": [43, 57], "speed": 1.5, "btn": "🏸 Smash!", "zoneLabel": "SMASH ZONE"}},
{"id": "xtm11", "title": "Hockey Flick Shot", "cat": "sports", "catLabel": "Sports", "color": "#0ea5e9", "icon": "🏒", "diff": "Medium", "time": "1–2 min", "desc": "Hockey Flick Shot: stop the moving marker inside the top shelf to score.", "help": "Press the button when the marker is inside the TOP SHELF zone.", "eng": "timing", "cfg": {"icon": "🏒", "zone": [44, 56], "speed": 1.6, "btn": "🏒 Shoot!", "zoneLabel": "TOP SHELF"}},
{"id": "xtm12", "title": "Table Tennis Smash", "cat": "sports", "catLabel": "Sports", "color": "#22c55e", "icon": "🏓", "diff": "Medium", "time": "1–2 min", "desc": "Table Tennis Smash: stop the moving marker inside the edge zone to score.", "help": "Press the button when the marker is inside the EDGE ZONE zone.", "eng": "timing", "cfg": {"icon": "🏓", "zone": [46, 54], "speed": 1.9, "btn": "🏓 Smash!", "zoneLabel": "EDGE ZONE"}},
{"id": "xtm13", "title": "Cricket Cover Drive", "cat": "sports", "catLabel": "Sports", "color": "#eab308", "icon": "🏏", "diff": "Medium", "time": "1–2 min", "desc": "Cricket Cover Drive: stop the moving marker inside the gap zone to score.", "help": "Press the button when the marker is inside the GAP ZONE zone.", "eng": "timing", "cfg": {"icon": "🏏", "zone": [41, 59], "speed": 1.4, "btn": "🏏 Drive!", "zoneLabel": "GAP ZONE"}},
{"id": "xtm14", "title": "Baseball Home Swing", "cat": "sports", "catLabel": "Sports", "color": "#ec4899", "icon": "⚾", "diff": "Medium", "time": "1–2 min", "desc": "Baseball Home Swing: stop the moving marker inside the home run zone to score.", "help": "Press the button when the marker is inside the HOME RUN ZONE zone.", "eng": "timing", "cfg": {"icon": "⚾", "zone": [43, 57], "speed": 1.7, "btn": "⚾ Swing!", "zoneLabel": "HOME RUN ZONE"}},
{"id": "xtm15", "title": "Ski Jump Timing", "cat": "sports", "catLabel": "Sports", "color": "#8b5cf6", "icon": "⛷️", "diff": "Medium", "time": "1–2 min", "desc": "Ski Jump Timing: stop the moving marker inside the flight zone to score.", "help": "Press the button when the marker is inside the FLIGHT ZONE zone.", "eng": "timing", "cfg": {"icon": "⛷️", "zone": [40, 60], "speed": 1.3, "btn": "⛷️ Jump!", "zoneLabel": "FLIGHT ZONE"}},
{"id": "xtm16", "title": "Skateboard Trick", "cat": "sports", "catLabel": "Sports", "color": "#ef4444", "icon": "🛹", "diff": "Medium", "time": "1–2 min", "desc": "Skateboard Trick: stop the moving marker inside the trick zone to score.", "help": "Press the button when the marker is inside the TRICK ZONE zone.", "eng": "timing", "cfg": {"icon": "🛹", "zone": [42, 58], "speed": 1.6, "btn": "🛹 Ollie!", "zoneLabel": "TRICK ZONE"}},
{"id": "xtm17", "title": "Cycling Sprint Finish", "cat": "sports", "catLabel": "Sports", "color": "#14b8a6", "icon": "🚴", "diff": "Medium", "time": "1–2 min", "desc": "Cycling Sprint Finish: stop the moving marker inside the photo finish to score.", "help": "Press the button when the marker is inside the PHOTO FINISH zone.", "eng": "timing", "cfg": {"icon": "🚴", "zone": [44, 56], "speed": 1.8, "btn": "🚴 Sprint!", "zoneLabel": "PHOTO FINISH"}},
{"id": "xtm18", "title": "Swimming Dive Start", "cat": "sports", "catLabel": "Sports", "color": "#f43f5e", "icon": "🏊", "diff": "Medium", "time": "1–2 min", "desc": "Swimming Dive Start: stop the moving marker inside the perfect start to score.", "help": "Press the button when the marker is inside the PERFECT START zone.", "eng": "timing", "cfg": {"icon": "🏊", "zone": [45, 55], "speed": 1.5, "btn": "🏊 Dive!", "zoneLabel": "PERFECT START"}},
{"id": "xtm19", "title": "Weightlift Lockout", "cat": "sports", "catLabel": "Sports", "color": "#3b82f6", "icon": "🏋️", "diff": "Medium", "time": "1–2 min", "desc": "Weightlift Lockout: stop the moving marker inside the lockout zone to score.", "help": "Press the button when the marker is inside the LOCKOUT ZONE zone.", "eng": "timing", "cfg": {"icon": "🏋️", "zone": [41, 59], "speed": 1.4, "btn": "🏋️ Lift!", "zoneLabel": "LOCKOUT ZONE"}},
{"id": "xtm20", "title": "Fencing Touch", "cat": "sports", "catLabel": "Sports", "color": "#84cc16", "icon": "🤺", "diff": "Medium", "time": "1–2 min", "desc": "Fencing Touch: stop the moving marker inside the target zone to score.", "help": "Press the button when the marker is inside the TARGET ZONE zone.", "eng": "timing", "cfg": {"icon": "🤺", "zone": [46, 54], "speed": 1.9, "btn": "🤺 Touch!", "zoneLabel": "TARGET ZONE"}},
{"id": "xsm1", "title": "Simon: Fruits", "cat": "brain", "catLabel": "Brain", "color": "#06b6d4", "icon": "🍎", "diff": "Medium", "time": "2–5 min", "desc": "Watch the flashing sequence, then repeat it from memory. It grows every round.", "help": "Watch the pads flash, then tap them in the same order. One mistake ends the run.", "eng": "simon", "cfg": {"pads": ["🍎", "🍌", "🍇", "🍊"]}},
{"id": "xsm2", "title": "Simon: Animals", "cat": "brain", "catLabel": "Brain", "color": "#f97316", "icon": "🐶", "diff": "Medium", "time": "2–5 min", "desc": "Watch the flashing sequence, then repeat it from memory. It grows every round.", "help": "Watch the pads flash, then tap them in the same order. One mistake ends the run.", "eng": "simon", "cfg": {"pads": ["🐶", "🐱", "🐭", "🐹"]}},
{"id": "xsm3", "title": "Simon: Sports", "cat": "brain", "catLabel": "Brain", "color": "#0ea5e9", "icon": "⚽", "diff": "Medium", "time": "2–5 min", "desc": "Watch the flashing sequence, then repeat it from memory. It grows every round.", "help": "Watch the pads flash, then tap them in the same order. One mistake ends the run.", "eng": "simon", "cfg": {"pads": ["⚽", "🏀", "🎾", "🏐"]}},
{"id": "xsm4", "title": "Simon: Flowers", "cat": "brain", "catLabel": "Brain", "color": "#22c55e", "icon": "🌸", "diff": "Medium", "time": "2–5 min", "desc": "Watch the flashing sequence, then repeat it from memory. It grows every round.", "help": "Watch the pads flash, then tap them in the same order. One mistake ends the run.", "eng": "simon", "cfg": {"pads": ["🌸", "🌼", "🌻", "🌺"]}},
{"id": "xsm5", "title": "Simon: Vehicles", "cat": "brain", "catLabel": "Brain", "color": "#eab308", "icon": "🚗", "diff": "Medium", "time": "2–5 min", "desc": "Watch the flashing sequence, then repeat it from memory. It grows every round.", "help": "Watch the pads flash, then tap them in the same order. One mistake ends the run.", "eng": "simon", "cfg": {"pads": ["🚗", "🚕", "🚙", "🚌"]}},
{"id": "xsm6", "title": "Simon: Fast Food", "cat": "brain", "catLabel": "Brain", "color": "#ec4899", "icon": "🍕", "diff": "Medium", "time": "2–5 min", "desc": "Watch the flashing sequence, then repeat it from memory. It grows every round.", "help": "Watch the pads flash, then tap them in the same order. One mistake ends the run.", "eng": "simon", "cfg": {"pads": ["🍕", "🍔", "🍟", "🌭"]}},
{"id": "xsm7", "title": "Simon: Shapes Pro", "cat": "brain", "catLabel": "Brain", "color": "#8b5cf6", "icon": "🔴", "diff": "Medium", "time": "2–5 min", "desc": "Watch the flashing sequence, then repeat it from memory. It grows every round.", "help": "Watch the pads flash, then tap them in the same order. One mistake ends the run.", "eng": "simon", "cfg": {"pads": ["🔴", "🔵", "🟢", "🟡", "🟣", "🟠"]}},
{"id": "xsm8", "title": "Simon: Sea", "cat": "brain", "catLabel": "Brain", "color": "#ef4444", "icon": "🐠", "diff": "Medium", "time": "2–5 min", "desc": "Watch the flashing sequence, then repeat it from memory. It grows every round.", "help": "Watch the pads flash, then tap them in the same order. One mistake ends the run.", "eng": "simon", "cfg": {"pads": ["🐠", "🐙", "🦀", "🐳"]}},
{"id": "xsm9", "title": "Simon: Sky", "cat": "brain", "catLabel": "Brain", "color": "#14b8a6", "icon": "⭐", "diff": "Medium", "time": "2–5 min", "desc": "Watch the flashing sequence, then repeat it from memory. It grows every round.", "help": "Watch the pads flash, then tap them in the same order. One mistake ends the run.", "eng": "simon", "cfg": {"pads": ["⭐", "🌟", "✨", "💫", "☀️", "🌙"]}},
{"id": "xck1", "title": "Burger Clicker", "cat": "arcade", "catLabel": "Arcade", "color": "#f43f5e", "icon": "🍔", "diff": "Easy", "time": "2–5 min", "desc": "Tap the 🍔 to earn burgers, buy upgrades and grow your total faster and faster.", "help": "Tap the big icon to earn. Spend earnings on upgrades to earn even faster.", "eng": "clicker", "cfg": {"icon": "🍔", "label": "Burgers"}},
{"id": "xck2", "title": "Pizza Clicker", "cat": "arcade", "catLabel": "Arcade", "color": "#3b82f6", "icon": "🍕", "diff": "Easy", "time": "2–5 min", "desc": "Tap the 🍕 to earn pizzas, buy upgrades and grow your total faster and faster.", "help": "Tap the big icon to earn. Spend earnings on upgrades to earn even faster.", "eng": "clicker", "cfg": {"icon": "🍕", "label": "Pizzas"}},
{"id": "xck3", "title": "Coin Clicker", "cat": "arcade", "catLabel": "Arcade", "color": "#84cc16", "icon": "💰", "diff": "Easy", "time": "2–5 min", "desc": "Tap the 💰 to earn gold coins, buy upgrades and grow your total faster and faster.", "help": "Tap the big icon to earn. Spend earnings on upgrades to earn even faster.", "eng": "clicker", "cfg": {"icon": "💰", "label": "Gold Coins"}},
{"id": "xck4", "title": "Star Clicker", "cat": "arcade", "catLabel": "Arcade", "color": "#06b6d4", "icon": "⭐", "diff": "Easy", "time": "2–5 min", "desc": "Tap the ⭐ to earn stars, buy upgrades and grow your total faster and faster.", "help": "Tap the big icon to earn. Spend earnings on upgrades to earn even faster.", "eng": "clicker", "cfg": {"icon": "⭐", "label": "Stars"}},
{"id": "xck5", "title": "Heart Clicker", "cat": "arcade", "catLabel": "Arcade", "color": "#f97316", "icon": "❤️", "diff": "Easy", "time": "2–5 min", "desc": "Tap the ❤️ to earn hearts, buy upgrades and grow your total faster and faster.", "help": "Tap the big icon to earn. Spend earnings on upgrades to earn even faster.", "eng": "clicker", "cfg": {"icon": "❤️", "label": "Hearts"}},
{"id": "xck6", "title": "Gift Clicker", "cat": "arcade", "catLabel": "Arcade", "color": "#0ea5e9", "icon": "🎁", "diff": "Easy", "time": "2–5 min", "desc": "Tap the 🎁 to earn gifts, buy upgrades and grow your total faster and faster.", "help": "Tap the big icon to earn. Spend earnings on upgrades to earn even faster.", "eng": "clicker", "cfg": {"icon": "🎁", "label": "Gifts"}},
{"id": "xck7", "title": "Ice Cream Clicker", "cat": "arcade", "catLabel": "Arcade", "color": "#22c55e", "icon": "🍦", "diff": "Easy", "time": "2–5 min", "desc": "Tap the 🍦 to earn ice creams, buy upgrades and grow your total faster and faster.", "help": "Tap the big icon to earn. Spend earnings on upgrades to earn even faster.", "eng": "clicker", "cfg": {"icon": "🍦", "label": "Ice Creams"}},
{"id": "xck8", "title": "Cupcake Clicker", "cat": "arcade", "catLabel": "Arcade", "color": "#eab308", "icon": "🧁", "diff": "Easy", "time": "2–5 min", "desc": "Tap the 🧁 to earn cupcakes, buy upgrades and grow your total faster and faster.", "help": "Tap the big icon to earn. Spend earnings on upgrades to earn even faster.", "eng": "clicker", "cfg": {"icon": "🧁", "label": "Cupcakes"}},
{"id": "xck9", "title": "Trophy Clicker", "cat": "arcade", "catLabel": "Arcade", "color": "#ec4899", "icon": "🏆", "diff": "Easy", "time": "2–5 min", "desc": "Tap the 🏆 to earn trophies, buy upgrades and grow your total faster and faster.", "help": "Tap the big icon to earn. Spend earnings on upgrades to earn even faster.", "eng": "clicker", "cfg": {"icon": "🏆", "label": "Trophies"}},
{"id": "xck10", "title": "Donut Clicker", "cat": "arcade", "catLabel": "Arcade", "color": "#8b5cf6", "icon": "🍩", "diff": "Easy", "time": "2–5 min", "desc": "Tap the 🍩 to earn donuts, buy upgrades and grow your total faster and faster.", "help": "Tap the big icon to earn. Spend earnings on upgrades to earn even faster.", "eng": "clicker", "cfg": {"icon": "🍩", "label": "Donuts"}},
{"id": "xdc1", "title": "Dice Race: First to 15", "cat": "classic", "catLabel": "Classic", "color": "#ef4444", "icon": "🎲", "diff": "Easy", "time": "2–4 min", "desc": "Roll against the computer — first to reach 15 points wins the race.", "help": "Tap Roll to throw your dice and add to your total. First to the target wins.", "eng": "dice", "cfg": {"target": 15}},
{"id": "xdc2", "title": "Dice Race: First to 20", "cat": "classic", "catLabel": "Classic", "color": "#14b8a6", "icon": "🎲", "diff": "Easy", "time": "2–4 min", "desc": "Roll against the computer — first to reach 20 points wins the race.", "help": "Tap Roll to throw your dice and add to your total. First to the target wins.", "eng": "dice", "cfg": {"target": 20}},
{"id": "xdc3", "title": "Dice Race: First to 40", "cat": "classic", "catLabel": "Classic", "color": "#f43f5e", "icon": "🎲", "diff": "Easy", "time": "2–4 min", "desc": "Roll against the computer — first to reach 40 points wins the race.", "help": "Tap Roll to throw your dice and add to your total. First to the target wins.", "eng": "dice", "cfg": {"target": 40}},
{"id": "xdc4", "title": "Dice Race: First to 50", "cat": "classic", "catLabel": "Classic", "color": "#3b82f6", "icon": "🎲", "diff": "Easy", "time": "2–4 min", "desc": "Roll against the computer — first to reach 50 points wins the race.", "help": "Tap Roll to throw your dice and add to your total. First to the target wins.", "eng": "dice", "cfg": {"target": 50}},
{"id": "xdc5", "title": "Dice Race: First to 60", "cat": "classic", "catLabel": "Classic", "color": "#84cc16", "icon": "🎲", "diff": "Easy", "time": "2–4 min", "desc": "Roll against the computer — first to reach 60 points wins the race.", "help": "Tap Roll to throw your dice and add to your total. First to the target wins.", "eng": "dice", "cfg": {"target": 60}},
{"id": "xdc6", "title": "Dice Race: First to 100", "cat": "classic", "catLabel": "Classic", "color": "#06b6d4", "icon": "🎲", "diff": "Easy", "time": "2–4 min", "desc": "Roll against the computer — first to reach 100 points wins the race.", "help": "Tap Roll to throw your dice and add to your total. First to the target wins.", "eng": "dice", "cfg": {"target": 100}},
{"id": "xmz1", "title": "Mini Maze", "cat": "puzzle", "catLabel": "Puzzle", "color": "#f97316", "icon": "🧩", "diff": "Medium", "time": "2–6 min", "desc": "Find your way through a 9×9 maze as fast as you can.", "help": "Arrow keys or on-screen buttons move you through the maze to the exit.", "eng": "maze", "cfg": {"n": 9}},
{"id": "xmz2", "title": "Maze Explorer", "cat": "puzzle", "catLabel": "Puzzle", "color": "#0ea5e9", "icon": "🧩", "diff": "Medium", "time": "2–6 min", "desc": "Find your way through a 13×13 maze as fast as you can.", "help": "Arrow keys or on-screen buttons move you through the maze to the exit.", "eng": "maze", "cfg": {"n": 13}},
{"id": "xmz3", "title": "Maze Master", "cat": "puzzle", "catLabel": "Puzzle", "color": "#22c55e", "icon": "🧩", "diff": "Medium", "time": "2–6 min", "desc": "Find your way through a 15×15 maze as fast as you can.", "help": "Arrow keys or on-screen buttons move you through the maze to the exit.", "eng": "maze", "cfg": {"n": 15}},
{"id": "xmz4", "title": "Mega Maze", "cat": "puzzle", "catLabel": "Puzzle", "color": "#eab308", "icon": "🧩", "diff": "Hard", "time": "2–6 min", "desc": "Find your way through a 17×17 maze as fast as you can.", "help": "Arrow keys or on-screen buttons move you through the maze to the exit.", "eng": "maze", "cfg": {"n": 17}},
{"id": "xmz5", "title": "Giant Maze", "cat": "puzzle", "catLabel": "Puzzle", "color": "#ec4899", "icon": "🧩", "diff": "Hard", "time": "2–6 min", "desc": "Find your way through a 19×19 maze as fast as you can.", "help": "Arrow keys or on-screen buttons move you through the maze to the exit.", "eng": "maze", "cfg": {"n": 19}},
{"id": "xmz6", "title": "Ultimate Maze", "cat": "puzzle", "catLabel": "Puzzle", "color": "#8b5cf6", "icon": "🧩", "diff": "Hard", "time": "2–6 min", "desc": "Find your way through a 21×21 maze as fast as you can.", "help": "Arrow keys or on-screen buttons move you through the maze to the exit.", "eng": "maze", "cfg": {"n": 21}},
{"id": "xod1", "title": "Odd Apples", "cat": "brain", "catLabel": "Brain", "color": "#ef4444", "icon": "🍎", "diff": "Easy", "time": "1–3 min", "desc": "Spot the one different emoji in each grid — 10 rounds of sharp eyes.", "help": "Tap the single tile that is different from all the rest.", "eng": "odd", "cfg": {"same": "🍎", "odd": "🍏", "rounds": 10}},
{"id": "xod2", "title": "Odd Smiles", "cat": "brain", "catLabel": "Brain", "color": "#14b8a6", "icon": "😀", "diff": "Easy", "time": "1–3 min", "desc": "Spot the one different emoji in each grid — 12 rounds of sharp eyes.", "help": "Tap the single tile that is different from all the rest.", "eng": "odd", "cfg": {"same": "😀", "odd": "😃", "rounds": 12}},
{"id": "xod3", "title": "Odd Balls", "cat": "brain", "catLabel": "Brain", "color": "#f43f5e", "icon": "⚽", "diff": "Easy", "time": "1–3 min", "desc": "Spot the one different emoji in each grid — 15 rounds of sharp eyes.", "help": "Tap the single tile that is different from all the rest.", "eng": "odd", "cfg": {"same": "⚽", "odd": "🏀", "rounds": 15}},
{"id": "xod4", "title": "Odd Pups", "cat": "brain", "catLabel": "Brain", "color": "#3b82f6", "icon": "🐶", "diff": "Easy", "time": "1–3 min", "desc": "Spot the one different emoji in each grid — 15 rounds of sharp eyes.", "help": "Tap the single tile that is different from all the rest.", "eng": "odd", "cfg": {"same": "🐶", "odd": "🐱", "rounds": 15}},
{"id": "xod5", "title": "Odd Berries", "cat": "brain", "catLabel": "Brain", "color": "#84cc16", "icon": "🍓", "diff": "Easy", "time": "1–3 min", "desc": "Spot the one different emoji in each grid — 20 rounds of sharp eyes.", "help": "Tap the single tile that is different from all the rest.", "eng": "odd", "cfg": {"same": "🍓", "odd": "🍒", "rounds": 20}},
{"id": "xod6", "title": "Odd Cars", "cat": "brain", "catLabel": "Brain", "color": "#06b6d4", "icon": "🚗", "diff": "Easy", "time": "1–3 min", "desc": "Spot the one different emoji in each grid — 20 rounds of sharp eyes.", "help": "Tap the single tile that is different from all the rest.", "eng": "odd", "cfg": {"same": "🚗", "odd": "🚕", "rounds": 20}},
{"id": "xpp1", "title": "Bubble Pop Jr", "cat": "puzzle", "catLabel": "Puzzle", "color": "#f97316", "icon": "🫧", "diff": "Medium", "time": "3–6 min", "desc": "Pop matching colour groups on a 6×6 board — bigger groups, bigger scores.", "help": "Tap a group of 2+ same-colour bubbles to pop them. Groups score more the bigger they are.", "eng": "pop", "cfg": {"n": 6, "colors": 3}},
{"id": "xpp2", "title": "Bubble Pop 7", "cat": "puzzle", "catLabel": "Puzzle", "color": "#0ea5e9", "icon": "🫧", "diff": "Medium", "time": "3–6 min", "desc": "Pop matching colour groups on a 7×7 board — bigger groups, bigger scores.", "help": "Tap a group of 2+ same-colour bubbles to pop them. Groups score more the bigger they are.", "eng": "pop", "cfg": {"n": 7, "colors": 4}},
{"id": "xpp3", "title": "Bubble Pop 9", "cat": "puzzle", "catLabel": "Puzzle", "color": "#22c55e", "icon": "🫧", "diff": "Medium", "time": "3–6 min", "desc": "Pop matching colour groups on a 9×9 board — bigger groups, bigger scores.", "help": "Tap a group of 2+ same-colour bubbles to pop them. Groups score more the bigger they are.", "eng": "pop", "cfg": {"n": 9, "colors": 4}},
{"id": "xpp4", "title": "Bubble Pop 10", "cat": "puzzle", "catLabel": "Puzzle", "color": "#eab308", "icon": "🫧", "diff": "Medium", "time": "3–6 min", "desc": "Pop matching colour groups on a 10×10 board — bigger groups, bigger scores.", "help": "Tap a group of 2+ same-colour bubbles to pop them. Groups score more the bigger they are.", "eng": "pop", "cfg": {"n": 10, "colors": 4}},
{"id": "xpp5", "title": "Bubble Pop 11", "cat": "puzzle", "catLabel": "Puzzle", "color": "#ec4899", "icon": "🫧", "diff": "Medium", "time": "3–6 min", "desc": "Pop matching colour groups on a 11×11 board — bigger groups, bigger scores.", "help": "Tap a group of 2+ same-colour bubbles to pop them. Groups score more the bigger they are.", "eng": "pop", "cfg": {"n": 11, "colors": 5}},
{"id": "xpp6", "title": "Bubble Pop Rainbow", "cat": "puzzle", "catLabel": "Puzzle", "color": "#8b5cf6", "icon": "🫧", "diff": "Medium", "time": "3–6 min", "desc": "Pop matching colour groups on a 12×12 board — bigger groups, bigger scores.", "help": "Tap a group of 2+ same-colour bubbles to pop them. Groups score more the bigger they are.", "eng": "pop", "cfg": {"n": 12, "colors": 5}},
{"id": "xrf1", "title": "Bigger Number Battle", "cat": "brain", "catLabel": "Brain", "color": "#ef4444", "icon": "🔢", "diff": "Medium", "time": "1 min", "desc": "Bigger Number Battle: thirty seconds of rapid-fire questions — answer fast, score big.", "help": "Two numbers appear — tap the bigger one as fast as you can. Wrong answers cost 1 point.", "eng": "reflex", "cfg": {"secs": 30, "gen": ()=>{let a=2+Math.floor(Math.random()*98),b=2+Math.floor(Math.random()*98);if(a===b)b+=3;const hi=Math.max(a,b),lo=Math.min(a,b),f=Math.random()<0.5;return{q:a+' or '+b+' — which is bigger?',opts:f?[''+lo,''+hi]:[''+hi,''+lo],a:f?1:0};}}},
{"id": "xrf2", "title": "Prime or Not", "cat": "brain", "catLabel": "Brain", "color": "#14b8a6", "icon": "🔢", "diff": "Medium", "time": "1 min", "desc": "Prime or Not: thirty seconds of rapid-fire questions — answer fast, score big.", "help": "Decide if the number is prime. Wrong answers cost 1 point.", "eng": "reflex", "cfg": {"secs": 30, "gen": ()=>{const n=2+Math.floor(Math.random()*48);let p=true;for(let i=2;i*i<=n;i++){if(n%i===0){p=false;break;}}const f=Math.random()<0.5;return{q:'Is '+n+' a prime number?',opts:f?['Prime','Not prime']:['Not prime','Prime'],a:f?(p?0:1):(p?1:0)};}}},
{"id": "xrf3", "title": "Divisible by 3", "cat": "brain", "catLabel": "Brain", "color": "#f43f5e", "icon": "➗", "diff": "Medium", "time": "1 min", "desc": "Divisible by 3: thirty seconds of rapid-fire questions — answer fast, score big.", "help": "A number is divisible by 3 if its digits add up to a multiple of 3. Wrong answers cost 1 point.", "eng": "reflex", "cfg": {"secs": 30, "gen": ()=>{const n=3+Math.floor(Math.random()*120);const d=n%3===0;const f=Math.random()<0.5;return{q:'Is '+n+' divisible by 3?',opts:f?['Yes','No']:['No','Yes'],a:f?(d?0:1):(d?1:0)};}}},
{"id": "xrf4", "title": "Square Root Sprint", "cat": "brain", "catLabel": "Brain", "color": "#3b82f6", "icon": "√", "diff": "Medium", "time": "1 min", "desc": "Square Root Sprint: thirty seconds of rapid-fire questions — answer fast, score big.", "help": "Tap the correct square root. Wrong answers cost 1 point.", "eng": "reflex", "cfg": {"secs": 30, "gen": ()=>{const n=3+Math.floor(Math.random()*13);const o=[n-1,n,n+1,n+2].sort(()=>Math.random()-0.5);return{q:'√'+(n*n)+' = ?',opts:o.map(String),a:o.indexOf(n)};}}},
{"id": "xrf5", "title": "Cube It Fast", "cat": "brain", "catLabel": "Brain", "color": "#84cc16", "icon": "🧊", "diff": "Medium", "time": "1 min", "desc": "Cube It Fast: thirty seconds of rapid-fire questions — answer fast, score big.", "help": "Tap the correct cube. Wrong answers cost 1 point.", "eng": "reflex", "cfg": {"secs": 30, "gen": ()=>{const n=2+Math.floor(Math.random()*5);const o=[(n-1)*(n-1)*(n-1),n*n*n,(n+1)*(n+1)*(n+1)].sort(()=>Math.random()-0.5);return{q:n+'³ = ?',opts:o.map(String),a:o.indexOf(n*n*n)};}}},
{"id": "xrf6", "title": "Capital or Country", "cat": "brain", "catLabel": "Brain", "color": "#06b6d4", "icon": "🏛️", "diff": "Medium", "time": "1 min", "desc": "Capital or Country: thirty seconds of rapid-fire questions — answer fast, score big.", "help": "Is the name a capital city or a country? Tap fast — wrong answers cost 1 point.", "eng": "reflex", "cfg": {"secs": 30, "gen": ()=>{const T=[['Paris',0],['France',1],['Tokyo',0],['Japan',1],['London',0],['Spain',1],['Cairo',0],['Egypt',1],['Berlin',0],['Brazil',1],['Islamabad',0],['Pakistan',1],['Rome',0],['Italy',1],['Oslo',0],['Norway',1],['Lima',0],['Peru',1],['Doha',0],['Qatar',1],['Canberra',0],['Australia',1],['Ottawa',0],['Canada',1]];const it=T[Math.floor(Math.random()*T.length)];const f=Math.random()<0.5;return{q:it[0],opts:f?['Capital','Country']:['Country','Capital'],a:f?it[1]:(it[1]?0:1)};}}},
{"id": "xrf7", "title": "Vowel Start Words", "cat": "brain", "catLabel": "Brain", "color": "#f97316", "icon": "🔤", "diff": "Medium", "time": "1 min", "desc": "Vowel Start Words: thirty seconds of rapid-fire questions — answer fast, score big.", "help": "Does the word start with a vowel (A E I O U) or a consonant? Wrong answers cost 1 point.", "eng": "reflex", "cfg": {"secs": 30, "gen": ()=>{const W=['Apple','Banana','Orange','Table','Elephant','Chair','Umbrella','Dog','Igloo','Fish','Ocean','Goat','Anchor','Kite','Eagle','Lamp','Island','Mango','Onion','Nest'];const w=W[Math.floor(Math.random()*W.length)];const v='AEIOU'.includes(w[0]);const f=Math.random()<0.5;return{q:w,opts:f?['Vowel start','Consonant start']:['Consonant start','Vowel start'],a:f?(v?0:1):(v?1:0)};}}},
{"id": "xrf8", "title": "Square Number Check", "cat": "brain", "catLabel": "Brain", "color": "#0ea5e9", "icon": "🔲", "diff": "Medium", "time": "1 min", "desc": "Square Number Check: thirty seconds of rapid-fire questions — answer fast, score big.", "help": "Square numbers are 4, 9, 16, 25, 36… Decide fast. Wrong answers cost 1 point.", "eng": "reflex", "cfg": {"secs": 30, "gen": ()=>{const k=3+Math.floor(Math.random()*13);const sq=Math.random()<0.5;const n=sq?k*k:k*k+1+Math.floor(Math.random()*5);const f=Math.random()<0.5;return{q:'Is '+n+' a square number?',opts:f?['Yes','No']:['No','Yes'],a:f?(sq?0:1):(sq?1:0)};}}},
{"id": "xrf9", "title": "Bigger Fraction", "cat": "brain", "catLabel": "Brain", "color": "#22c55e", "icon": "🍕", "diff": "Medium", "time": "1 min", "desc": "Bigger Fraction: thirty seconds of rapid-fire questions — answer fast, score big.", "help": "Tap the bigger fraction. Wrong answers cost 1 point.", "eng": "reflex", "cfg": {"secs": 30, "gen": ()=>{const F=[[1,2],[1,3],[1,4],[2,3],[3,4],[1,5],[2,5],[3,5],[4,5],[5,6],[3,8],[5,8]];let i=Math.floor(Math.random()*F.length),j=Math.floor(Math.random()*F.length);if(i===j)j=(j+1)%F.length;const A=F[i],B=F[j];const big=A[0]/A[1]>B[0]/B[1]?0:1;return{q:'Which is bigger?',opts:[A[0]+'/'+A[1],B[0]+'/'+B[1]],a:big};}}},
{"id": "xrf10", "title": "Roman Numerals Rush", "cat": "brain", "catLabel": "Brain", "color": "#eab308", "icon": "🏛️", "diff": "Medium", "time": "1 min", "desc": "Roman Numerals Rush: thirty seconds of rapid-fire questions — answer fast, score big.", "help": "Convert the Roman numeral to a number. Wrong answers cost 1 point.", "eng": "reflex", "cfg": {"secs": 30, "gen": ()=>{const T=[['I',1],['II',2],['III',3],['IV',4],['V',5],['VI',6],['VII',7],['VIII',8],['IX',9],['X',10],['XI',11],['XII',12],['XIII',13],['XIV',14],['XV',15],['XVI',16],['XVII',17],['XVIII',18],['XIX',19],['XX',20]];const it=T[Math.floor(Math.random()*T.length)];const o=[it[1],it[1]+2,it[1]+5,it[1]-1].sort(()=>Math.random()-0.5);return{q:it[0]+' = ?',opts:o.map(String),a:o.indexOf(it[1])};}}},
{"id": "xrf11", "title": "Times Table Reflex", "cat": "brain", "catLabel": "Brain", "color": "#ec4899", "icon": "✖️", "diff": "Medium", "time": "1 min", "desc": "Times Table Reflex: thirty seconds of rapid-fire questions — answer fast, score big.", "help": "Tap the correct product as fast as you can. Wrong answers cost 1 point.", "eng": "reflex", "cfg": {"secs": 30, "gen": ()=>{const a=3+Math.floor(Math.random()*10),b=3+Math.floor(Math.random()*7);const p=a*b;const o=[p,p+a,p-a,p+10].sort(()=>Math.random()-0.5);return{q:a+' × '+b+' = ?',opts:o.map(String),a:o.indexOf(p)};}}},
{"id": "xrf12", "title": "Even or Odd Product", "cat": "brain", "catLabel": "Brain", "color": "#8b5cf6", "icon": "🎲", "diff": "Medium", "time": "1 min", "desc": "Even or Odd Product: thirty seconds of rapid-fire questions — answer fast, score big.", "help": "A product is odd only when both numbers are odd. Wrong answers cost 1 point.", "eng": "reflex", "cfg": {"secs": 30, "gen": ()=>{const a=2+Math.floor(Math.random()*11),b=2+Math.floor(Math.random()*11);const ev=(a*b)%2===0;const f=Math.random()<0.5;return{q:a+' × '+b+' is…',opts:f?['Even','Odd']:['Odd','Even'],a:f?(ev?0:1):(ev?1:0)};}}},
{"id": "xpd1", "title": "Pineapple Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#ef4444", "icon": "🍍", "diff": "Medium", "time": "1–3 min", "desc": "Pineapple Tap: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "target", "cfg": {"icon": "🍍", "bad": "💣", "speed": 640, "secs": 30}},
{"id": "xpd2", "title": "Watermelon Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#14b8a6", "icon": "🍉", "diff": "Medium", "time": "1–3 min", "desc": "Watermelon Tap: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "target", "cfg": {"icon": "🍉", "speed": 660, "secs": 45}},
{"id": "xpd3", "title": "Lemon Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#f43f5e", "icon": "🍋", "diff": "Medium", "time": "1–3 min", "desc": "Lemon Tap: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "target", "cfg": {"icon": "🍋", "bad": "💣", "speed": 600, "secs": 30}},
{"id": "xpd4", "title": "Peacock Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#3b82f6", "icon": "🦚", "diff": "Medium", "time": "1–3 min", "desc": "Peacock Tap: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "target", "cfg": {"icon": "🦚", "speed": 700, "secs": 30}},
{"id": "xpd5", "title": "Turtle Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#84cc16", "icon": "🐢", "diff": "Medium", "time": "1–3 min", "desc": "Turtle Tap: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "target", "cfg": {"icon": "🐢", "speed": 840, "secs": 45}},
{"id": "xpd6", "title": "Shark Fin Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#06b6d4", "icon": "🦈", "diff": "Medium", "time": "1–3 min", "desc": "Shark Fin Tap: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "target", "cfg": {"icon": "🦈", "bad": "🪨", "speed": 540, "secs": 45}},
{"id": "xpd7", "title": "Dragon Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#f97316", "icon": "🐉", "diff": "Medium", "time": "1–3 min", "desc": "Dragon Tap: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "target", "cfg": {"icon": "🐉", "bad": "🗡️", "speed": 560, "secs": 30}},
{"id": "xpd8", "title": "Wizard Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#0ea5e9", "icon": "🧙", "diff": "Medium", "time": "1–3 min", "desc": "Wizard Tap: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "target", "cfg": {"icon": "🧙", "speed": 620, "secs": 30}},
{"id": "xpd9", "title": "Ninja Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#22c55e", "icon": "🥷", "diff": "Medium", "time": "1–3 min", "desc": "Ninja Tap: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "target", "cfg": {"icon": "🥷", "bad": "💣", "speed": 520, "secs": 30}},
{"id": "xpd10", "title": "Robot Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#eab308", "icon": "🤖", "diff": "Medium", "time": "1–3 min", "desc": "Robot Tap: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "target", "cfg": {"icon": "🤖", "speed": 600, "secs": 45}},
{"id": "xpd11", "title": "Kiwi Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#ec4899", "icon": "🥝", "diff": "Medium", "time": "1–3 min", "desc": "Kiwi Catch: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "catch", "cfg": {"icon": "🥝", "basket": "🧺", "rate": 50, "speed": 2.6}},
{"id": "xpd12", "title": "Lemon Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#8b5cf6", "icon": "🍋", "diff": "Medium", "time": "1–3 min", "desc": "Lemon Catch: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "catch", "cfg": {"icon": "🍋", "basket": "🧺", "bad": "🪨", "rate": 48, "speed": 2.7}},
{"id": "xpd13", "title": "Plum Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#ef4444", "icon": "🫐", "diff": "Medium", "time": "1–3 min", "desc": "Plum Catch: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "catch", "cfg": {"icon": "🫐", "basket": "🧺", "rate": 51, "speed": 2.6}},
{"id": "xpd14", "title": "Melon Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#14b8a6", "icon": "🍈", "diff": "Medium", "time": "1–3 min", "desc": "Melon Catch: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "catch", "cfg": {"icon": "🍈", "basket": "🧺", "bad": "💣", "rate": 49, "speed": 2.7}},
{"id": "xpd15", "title": "Taco Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#f43f5e", "icon": "🌮", "diff": "Medium", "time": "1–3 min", "desc": "Taco Catch: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "catch", "cfg": {"icon": "🌮", "basket": "🧺", "rate": 47, "speed": 2.8}},
{"id": "xpd16", "title": "Pizza Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#3b82f6", "icon": "🍕", "diff": "Medium", "time": "1–3 min", "desc": "Pizza Catch: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "catch", "cfg": {"icon": "🍕", "basket": "🧺", "bad": "🦠", "rate": 46, "speed": 2.9}},
{"id": "xpd17", "title": "Bee Hive Dodge", "cat": "action", "catLabel": "Action", "color": "#84cc16", "icon": "🐝", "diff": "Medium", "time": "1–3 min", "desc": "Bee Hive Dodge: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "dodge", "cfg": {"icon": "🐝", "obs": "🐻", "rate": 39, "speed": 3.0}},
{"id": "xpd18", "title": "Comet Dodge", "cat": "action", "catLabel": "Action", "color": "#06b6d4", "icon": "☄️", "diff": "Medium", "time": "1–3 min", "desc": "Comet Dodge: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "dodge", "cfg": {"icon": "☄️", "obs": "🪐", "rate": 37, "speed": 3.2}},
{"id": "xpd19", "title": "Convertible Cruise", "cat": "racing", "catLabel": "Racing", "color": "#f97316", "icon": "🚗", "diff": "Medium", "time": "1–3 min", "desc": "Convertible Cruise: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "race", "cfg": {"icon": "🚗", "obs": "🚙", "speed": 3.3, "rate": 51}},
{"id": "xpd20", "title": "Pickup Truck Run", "cat": "racing", "catLabel": "Racing", "color": "#0ea5e9", "icon": "🛻", "diff": "Medium", "time": "1–3 min", "desc": "Pickup Truck Run: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "race", "cfg": {"icon": "🛻", "obs": "🚗", "speed": 3.4, "rate": 50}},
{"id": "xpd21", "title": "Fox Forest Run", "cat": "arcade", "catLabel": "Arcade", "color": "#22c55e", "icon": "🦊", "diff": "Medium", "time": "1–3 min", "desc": "Fox Forest Run: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "jump", "cfg": {"icon": "🦊", "obs": "🪵", "speed": 4.3, "grav": 0.8, "jump": 15, "rate": 106}},
{"id": "xpd22", "title": "Bear Cub Run", "cat": "arcade", "catLabel": "Arcade", "color": "#eab308", "icon": "🐻", "diff": "Medium", "time": "1–3 min", "desc": "Bear Cub Run: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "jump", "cfg": {"icon": "🐻", "obs": "🪨", "speed": 4.1, "grav": 0.85, "jump": 15, "rate": 109}},
{"id": "xpd23", "title": "Volcano Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#ec4899", "icon": "🌋", "diff": "Medium", "time": "1–3 min", "desc": "Volcano Tap: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "target", "cfg": {"icon": "🌋", "bad": "💣", "speed": 580, "secs": 30}},
{"id": "xpd24", "title": "Snowman Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#8b5cf6", "icon": "⛄", "diff": "Medium", "time": "1–3 min", "desc": "Snowman Tap: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "target", "cfg": {"icon": "⛄", "speed": 720, "secs": 45}},
{"id": "xpd25", "title": "Cactus Tap", "cat": "arcade", "catLabel": "Arcade", "color": "#ef4444", "icon": "🌵", "diff": "Medium", "time": "1–3 min", "desc": "Cactus Tap: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "target", "cfg": {"icon": "🌵", "bad": "🦂", "speed": 640, "secs": 30}},
{"id": "xpd26", "title": "Cupcake Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#14b8a6", "icon": "🧁", "diff": "Medium", "time": "1–3 min", "desc": "Cupcake Catch: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "catch", "cfg": {"icon": "🧁", "basket": "🧺", "rate": 50, "speed": 2.6}},
{"id": "xpd27", "title": "Ice Cream Catch", "cat": "arcade", "catLabel": "Arcade", "color": "#f43f5e", "icon": "🍦", "diff": "Medium", "time": "1–3 min", "desc": "Ice Cream Catch: a fast, fun round — play it right here, no downloads needed.", "help": "Follow the on-screen action and score as much as you can. Good luck!", "eng": "catch", "cfg": {"icon": "🍦", "basket": "🧺", "bad": "☀️", "rate": 45, "speed": 2.9}}
);
;
const grid=document.getElementById('gameGrid');
function renderGrid(){
 grid.innerHTML=GAMES.map(g=>`<article class="card" data-title="${g.title.toLowerCase()}" data-search="${(g.title+' '+g.catLabel+' '+g.cat+' '+g.desc).toLowerCase()}" data-cat="${g.cat}">
  <div class="thumb" style="background:${g.color}"><span class="big">${g.icon}</span><b>${g.catLabel.toUpperCase()}</b></div>
  <div class="card-body"><h3>${g.title}</h3><p>${g.desc}</p>
  <div class="meta"><span class="tag">${g.diff}</span><span class="tag">${g.time}</span><span class="tag">Free • No Download</span></div>
  <a class="btn btn-orange play" href="/games/${g.id}.html">▶ Play Now</a></div></article>`).join('');
}
if(grid)renderGrid();

let cleanup=null, paused=false, currentId='snake';
const stage=document.getElementById('stage');
var _pills=document.getElementById('pills');
if(_pills)_pills.addEventListener('click',e=>{
 if(!e.target.matches('.pill'))return;
 document.querySelectorAll('.pill').forEach(p=>p.classList.remove('active')); e.target.classList.add('active');
 filterGames();
});
var _srch=document.getElementById('search');
if(_srch)_srch.addEventListener('input',filterGames);
function filterGames(){
 const q=document.getElementById('search').value.trim().toLowerCase();
 const f=document.querySelector('.pill.active').dataset.f; let vis=0;
 document.querySelectorAll('.card').forEach(c=>{
   const ok=(f==='all'||c.dataset.cat===f)&&(!q||c.dataset.search.includes(q));
   c.style.display=ok?'':'none'; if(ok)vis++;
 });
 document.getElementById('noResult').style.display=vis?'none':'block';
}
var _rb=document.getElementById('restartBtn');
if(_rb)_rb.addEventListener('click',()=>openGame(currentId,true));
var _pb2=document.getElementById('pauseBtn');
if(_pb2)_pb2.addEventListener('click',function(){paused=!paused;this.textContent=paused?'▶ Resume':'⏸ Pause';});

function setStage(html){ if(cleanup){try{cleanup()}catch(e){} cleanup=null;} paused=false; var _pb=document.getElementById('pauseBtn'); if(_pb)_pb.textContent='⏸ Pause'; stage.innerHTML=html; }
function hud(items){return `<div class="hud">${items.map(i=>`<span>${i}</span>`).join('')}</div>`}
function openGame(id,stay){
 const g=GAMES.find(x=>x.id===id); if(!g)return; currentId=id;
 var _pt=document.getElementById('playerTitle'); if(_pt)_pt.textContent='Game Player — '+g.title;
 var _pd=document.getElementById('playerDesc'); if(_pd)_pd.textContent=g.help;
 var _np=document.getElementById('nowPlaying'); if(_np)_np.textContent='Now Playing: '+g.title;
 if(!stay){var _pl=document.getElementById('player'); if(_pl)_pl.scrollIntoView({behavior:'smooth'});}
 const classicMap={snake:initSnake,memory:initMemory,g2048:init2048,breakout:initBreakout,flappy:initFlappy,ttt:initTTT,mine:initMine};
 if(classicMap[id])classicMap[id]();else initGeneric(id);
}

/* SNAKE */
function initSnake(){
 setStage(`${hud(['Score: <b id="sScore">0</b>','Best: <b id="sBest">0</b>','Speed: Normal'])}<canvas id="cv" width="400" height="400"></canvas><p class="help">Press Start, then steer with arrow keys / WASD.</p><button class="pbtn primary" id="sStart">▶ Start Game</button><div class="touch"><button data-d="left">←</button><button data-d="up">↑</button><button data-d="down">↓</button><button data-d="right">→</button></div>`);
 const ctx=stage.querySelector('#cv').getContext('2d'), N=20, S=20;
 const cv=stage.querySelector('#cv');
 const _lw=cv.width,_lh=cv.height,HDS=Math.min(3,1280/Math.max(_lw,_lh));cv.style.width=_lw+'px';cv.width=Math.round(_lw*HDS);cv.height=Math.round(_lh*HDS);ctx.setTransform(HDS,0,0,HDS,0,0);
 let snake,dir,queue,food,score=0,best=0,timer=null,alive=false,running=false;
 function place(){ // food never lands on the snake's body
  const free=[]; for(let x=0;x<N;x++)for(let y=0;y<N;y++) if(!snake.some(p=>p.x===x&&p.y===y)) free.push({x,y});
  food=free[Math.floor(Math.random()*free.length)];
 }
 function turn(d){ // queue turns, but never allow a 180° reversal into your own neck
  const last=queue.length?queue[queue.length-1]:dir;
  if(!last||(d.x!==-last.x||d.y!==-last.y)&&(d.x!==last.x||d.y!==last.y)&&queue.length<3) queue.push(d);
 }
 function draw(){ctx.fillStyle='#0f172a';ctx.fillRect(0,0,400,400);ctx.fillStyle='#ef4444';ctx.fillRect(food.x*S+2,food.y*S+2,16,16);snake.forEach((p,i)=>{ctx.fillStyle=i?'#22c55e':'#bbf7d0';ctx.fillRect(p.x*S+1,p.y*S+1,18,18)});}
 function reset(){snake=[{x:9,y:10},{x:8,y:10},{x:7,y:10}];dir={x:1,y:0};queue=[];score=0;alive=true;place();stage.querySelector('#sScore').textContent=0;draw();}
 function step(){ if(paused||!alive)return; if(queue.length)dir=queue.shift(); const h={x:snake[0].x+dir.x,y:snake[0].y+dir.y};
  const willEat=h.x===food.x&&h.y===food.y;
  const body=willEat?snake:snake.slice(0,-1); // the tail cell you are leaving is not a collision
  if(h.x<0||h.y<0||h.x>=N||h.y>=N||body.some(p=>p.x===h.x&&p.y===h.y)){alive=false;running=false;best=Math.max(best,score);stage.querySelector('#sBest').textContent=best;alertInStage('Game Over! Score: '+score+' — press Start to play again.');clearInterval(timer);timer=null;return;}
  snake.unshift(h); if(willEat){score+=10;stage.querySelector('#sScore').textContent=score;place();}else snake.pop(); draw();}
 function start(){reset();clearInterval(timer);timer=setInterval(step,130);running=true;}
 const DIRS={arrowup:{x:0,y:-1},w:{x:0,y:-1},arrowdown:{x:0,y:1},s:{x:0,y:1},arrowleft:{x:-1,y:0},a:{x:-1,y:0},arrowright:{x:1,y:0},d:{x:1,y:0}};
 const kd=e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.target.isContentEditable)return; const k=e.key.toLowerCase(); if(DIRS[k]){if(!running)start(); turn(DIRS[k]); e.preventDefault();} if(k===' ')e.preventDefault();};
 document.addEventListener('keydown',kd);
 stage.querySelector('#sStart').onclick=start;
 stage.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const d=b.dataset.d; if(!running)start(); turn(d==='up'?{x:0,y:-1}:d==='down'?{x:0,y:1}:d==='left'?{x:-1,y:0}:{x:1,y:0});});
 reset(); cleanup=()=>{clearInterval(timer);document.removeEventListener('keydown',kd);};
}
function alertInStage(msg){const p=document.createElement('p');p.className='help';p.style.color='#fca5a5';p.style.fontWeight='900';p.textContent=msg;stage.appendChild(p);}

/* MEMORY */
function initMemory(){
 const em=['🍎','🍌','🍇','🍓','🍊','🍉','🥝','🍒']; let cards=[...em,...em].sort(()=>Math.random()-.5),done=0,moves=0,lock=false,first=null,flipTimer=null;
 setStage(`${hud(['Moves: <b id="mMoves">0</b>','Pairs: <b id="mPairs">0</b> / 8'])}<div class="mem">${cards.map((c,i)=>`<button data-i="${i}">?</button>`).join('')}</div><p class="help">Find all 8 pairs.</p>`);
 stage.querySelectorAll('.mem button').forEach(btn=>btn.onclick=()=>{
  if(paused||lock||btn.classList.contains('open')||btn.classList.contains('done'))return;
  const i=+btn.dataset.i; btn.textContent=cards[i]; btn.classList.add('open');
  if(first===null){first={i,btn};return;}
  moves++; stage.querySelector('#mMoves').textContent=moves;
  if(cards[first.i]===cards[i]){first.btn.classList.add('done');btn.classList.add('done');done++;stage.querySelector('#mPairs').textContent=done;first=null;if(done===8)alertInStage('🎉 You win in '+moves+' moves! Press Restart to play again.');}
  else{lock=true;const f=first;first=null;flipTimer=setTimeout(()=>{f.btn.textContent='?';btn.textContent='?';f.btn.classList.remove('open');btn.classList.remove('open');lock=false;flipTimer=null;},650);}
 }); cleanup=()=>{if(flipTimer)clearTimeout(flipTimer);};
}

/* 2048 */
function init2048(){
 let b=Array(16).fill(0),score=0,over=false,won=false;
 setStage(`${hud(['Score: <b id="gScore">0</b>'])}<div class="g2048" id="gBoard"></div><p class="help">Use arrow keys / WASD. On mobile, use the buttons below.</p><div class="touch always"><button data-m="left">←</button><button data-m="up">↑</button><button data-m="down">↓</button><button data-m="right">→</button></div>`);
 const board=stage.querySelector('#gBoard');
 const colors={0:'#334155',2:'#fef3c7',4:'#fde68a',8:'#f59e0b',16:'#f97316',32:'#ef4444',64:'#dc2626',128:'#facc15',256:'#eab308',512:'#22c55e',1024:'#0ea5e9',2048:'#ff4d1c'};
 function add(){const e=b.map((v,i)=>v?null:i).filter(v=>v!==null); if(e.length)b[e[Math.floor(Math.random()*e.length)]]=Math.random()<.9?2:4;}
 function draw(){board.innerHTML=b.map(v=>`<div style="background:${colors[v]||'#7c3aed'};color:${v<=4&&v?'#0f172a':'#fff'}">${v||''}</div>`).join(''); stage.querySelector('#gScore').textContent=score;}
 function slide(row){row=row.filter(Boolean); for(let i=0;i<row.length-1;i++){if(row[i]===row[i+1]){row[i]*=2;score+=row[i];row.splice(i+1,1);}} return [...row,...Array(4-row.length).fill(0)];}
 function move(dir){ if(over||paused)return; const old=b.join(','); let nb=Array(16).fill(0);
  const idx=(i,j)=>dir==='left'?i*4+j:dir==='right'?i*4+(3-j):dir==='up'?j*4+i:(3-j)*4+i;
  for(let i=0;i<4;i++){const line=[0,1,2,3].map(j=>b[idx(i,j)]); const s=slide(line); for(let j=0;j<4;j++)nb[idx(i,j)]=s[j];}
  b=nb; if(b.join(',')!==old){add();draw();
   if(!won&&b.includes(2048)){won=true;alertInStage('🎉 You made the 2048 tile! Keep going for a higher score, or press Restart.');}
   if(!can()){over=true;alertInStage('Game Over! Final score: '+score);}}}
 function can(){if(b.includes(0))return true; for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=b[i*4+j]; if(j<3&&b[i*4+j+1]===v)return true; if(i<3&&b[(i+1)*4+j]===v)return true;} return false;}
 const kd=e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.target.isContentEditable)return; const k=e.key.toLowerCase(); const m={arrowleft:'left',a:'left',arrowright:'right',d:'right',arrowup:'up',w:'up',arrowdown:'down',s:'down'}[k]; if(m){e.preventDefault();move(m);}};
 document.addEventListener('keydown',kd);
 stage.querySelectorAll('[data-m]').forEach(x=>x.onclick=()=>move(x.dataset.m));
 add();add();draw(); cleanup=()=>document.removeEventListener('keydown',kd);
}

/* BREAKOUT */
function initBreakout(){
 setStage(`${hud(['Score: <b id="bScore">0</b>','Lives: <b id="bLives">3</b>'])}<canvas id="bcv" width="480" height="360"></canvas><p class="help">Move mouse / finger / ← → keys. Click canvas to launch the ball.</p>`);
 const cv=stage.querySelector('#bcv'),ctx=cv.getContext('2d'); let px=190,bx=240,by=330,dx=3,dy=-3,score=0,lives=3,raf,started=false,over=false;
 const _lw=cv.width,_lh=cv.height,HDS=Math.min(3,1280/Math.max(_lw,_lh));cv.style.width=_lw+'px';cv.width=Math.round(_lw*HDS);cv.height=Math.round(_lh*HDS);ctx.setTransform(HDS,0,0,HDS,0,0);
 let bricks=[]; for(let r=0;r<5;r++)for(let c=0;c<8;c++)bricks.push({x:12+c*57,y:30+r*24,w:50,h:16,on:true,c:['#ef4444','#f59e0b','#22c55e','#3b82f6','#ec4899'][r]});
 function draw(){ctx.fillStyle='#0f172a';ctx.fillRect(0,0,480,360); bricks.forEach(br=>{if(br.on){ctx.fillStyle=br.c;ctx.fillRect(br.x,br.y,br.w,br.h);}}); ctx.fillStyle='#fff';ctx.fillRect(px,340,100,12); ctx.beginPath();ctx.arc(bx,by,8,0,7);ctx.fill();
  if(!paused&&started&&!over){bx+=dx;by+=dy; if(bx<8){bx=8;dx=Math.abs(dx);} if(bx>472){bx=472;dx=-Math.abs(dx);} if(by<8){by=8;dy=Math.abs(dy);}
   if(dy>0&&by>=332&&by<=352&&bx>px-8&&bx<px+108){const rel=Math.max(-1,Math.min(1,(bx-(px+50))/50)); dx=4*rel; dy=-Math.sqrt(Math.max(4,25-dx*dx)); by=332;} // edge hits rebound at a sharper angle
   for(const br of bricks){if(br.on&&bx+8>br.x&&bx-8<br.x+br.w&&by+8>br.y&&by-8<br.y+br.h){br.on=false;dy*=-1;score+=10;stage.querySelector('#bScore').textContent=score;break;}} // one brick per frame, so the ball can't tunnel through two
   if(by>368){lives--;stage.querySelector('#bLives').textContent=lives; if(lives<=0){over=true;alertInStage('Game Over! Score: '+score+' — press Restart to play again.');} else {bx=px+50;by=330;dx=3;dy=-3;started=false;}}
   else if(bricks.every(b=>!b.on)){over=true;alertInStage('🎉 You cleared all bricks! Score: '+score);}}
  raf=requestAnimationFrame(draw);}
 const mm=e=>{const r=cv.getBoundingClientRect(); const x=(e.touches?e.touches[0].clientX:e.clientX)-r.left; px=Math.max(0,Math.min(380,x*(480/r.width)-50)); if(!started&&!over){bx=px+50;by=330;}};
 cv.addEventListener('mousemove',mm); cv.addEventListener('touchmove',mm,{passive:true}); cv.addEventListener('click',()=>{if(!over)started=true;});
 const kd=e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.target.isContentEditable)return; if(e.key==='ArrowLeft'){px=Math.max(0,px-24);e.preventDefault();} if(e.key==='ArrowRight'){px=Math.min(380,px+24);e.preventDefault();} if(e.key===' '){e.preventDefault(); if(!over)started=true;}};
 document.addEventListener('keydown',kd); draw(); cleanup=()=>{cancelAnimationFrame(raf);document.removeEventListener('keydown',kd);};
}

/* FLAPPY */
function initFlappy(){
 setStage(`${hud(['Score: <b id="fScore">0</b>'])}<canvas id="fcv" width="400" height="480"></canvas><button class="pbtn primary" id="fStart">▶ Start / Flap</button><p class="help">Click the canvas, tap Start, or press Space.</p>`);
 const cv=stage.querySelector('#fcv'),ctx=cv.getContext('2d'); let y=220,v=0,pipes=[],score=0,raf,run=false,frame=0;
 const _lw=cv.width,_lh=cv.height,HDS=Math.min(3,1280/Math.max(_lw,_lh));cv.style.width=_lw+'px';cv.width=Math.round(_lw*HDS);cv.height=Math.round(_lh*HDS);ctx.setTransform(HDS,0,0,HDS,0,0);
 function reset(){y=220;v=0;pipes=[];score=0;frame=0;run=true;stage.querySelector('#fScore').textContent=0;}
 function loop(){ctx.fillStyle='#7dd3fc';ctx.fillRect(0,0,400,480);ctx.fillStyle='#22c55e';ctx.fillRect(0,440,400,40);
  if(run&&!paused){v+=0.45;y+=v; if(y<16){y=16;v=0;} frame++; if(frame%95===0)pipes.push({x:400,top:60+Math.random()*220,passed:false});
   pipes.forEach(p=>{p.x-=2.6; if(!p.passed&&p.x+52<110){p.passed=true;score++;stage.querySelector('#fScore').textContent=score;}});
   pipes=pipes.filter(p=>p.x>-60);
   // collision uses the bird's real radius (16px), not a single point — no more unfair deaths at the pipe edge
   if(y>424||pipes.some(p=>110+16>p.x&&110-16<p.x+52&&(y-16<p.top||y+16>p.top+130))){run=false;alertInStage('Game Over! Score: '+score+' — tap Start / Flap to try again.');}}
  ctx.fillStyle='#16a34a'; pipes.forEach(p=>{ctx.fillRect(p.x,0,52,p.top);ctx.fillRect(p.x,p.top+130,52,480);});
  ctx.fillStyle='#facc15';ctx.beginPath();ctx.arc(110,y,16,0,7);ctx.fill();ctx.fillStyle='#0f172a';ctx.fillRect(118,y-3,4,4);
  raf=requestAnimationFrame(loop);}
 function flap(){if(!run)reset(); v=-7.5;}
 cv.addEventListener('pointerdown',flap); stage.querySelector('#fStart').onclick=flap;
 const kd=e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.target.isContentEditable)return; if(e.key===' '){e.preventDefault();flap();}}; document.addEventListener('keydown',kd);
 loop(); cleanup=()=>{cancelAnimationFrame(raf);document.removeEventListener('keydown',kd);};
}

/* TIC TAC TOE */
function initTTT(){
 let board=Array(9).fill(''),turn='X',done=false;
 setStage(`${hud(['You: X','Computer: O','Status: <b id="tStatus">Your move</b>'])}<div class="ttt">${board.map((_,i)=>`<button data-i="${i}"></button>`).join('')}</div>`);
 const btns=[...stage.querySelectorAll('.ttt button')];
 function win(b){const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]; return L.find(l=>b[l[0]]&&b[l[0]]===b[l[1]]&&b[l[1]]===b[l[2]]);}
 function end(msg){done=true;stage.querySelector('#tStatus').textContent=msg;alertInStage(msg+' — Press Restart for a new game.');}
 function ai(){const empty=board.map((v,i)=>v?null:i).filter(v=>v!==null); if(!empty.length||done)return;
  // win if possible, block if needed, else centre/random
  let pick=null; for(const mark of ['O','X']){for(const i of empty){board[i]=mark; if(win(board)){pick=i;board[i]='';break;} board[i]='';} if(pick!==null)break;}
  if(pick===null)pick=board[4]===''?4:empty[Math.floor(Math.random()*empty.length)];
  board[pick]='O'; btns[pick].textContent='O';}
 btns.forEach(b=>b.onclick=()=>{const i=+b.dataset.i; if(paused||done||board[i])return; board[i]='X';b.textContent='X';
  if(win(board))return end('🎉 You win!'); if(board.every(Boolean))return end('Draw!');
  ai(); if(win(board))return end('Computer wins!'); if(board.every(Boolean))return end('Draw!'); stage.querySelector('#tStatus').textContent='Your move';});
 cleanup=()=>{};
}

/* MINESWEEPER */
function initMine(){
 const MINES=10; let mines=null,revealed=new Set(),flagMode=false,dead=false,wonGame=false;
 setStage(`${hud(['Mines: 10','Revealed: <b id="mnR">0</b> / 71'])}<div class="mine">${Array.from({length:81},(_,i)=>`<button data-i="${i}"></button>`).join('')}</div><button class="pbtn" id="flagBtn">🚩 Flag Mode: OFF</button><p class="help">Tap to reveal — your first tap is always safe. Turn Flag Mode ON, then tap a square to flag a suspected mine.</p>`);
 const btns=[...stage.querySelectorAll('.mine button')];
 stage.querySelector('#flagBtn').onclick=function(){flagMode=!flagMode;this.textContent='🚩 Flag Mode: '+(flagMode?'ON':'OFF');this.classList.toggle('primary',flagMode);};
 function neighbors(i){const x=i%9,y=Math.floor(i/9),out=[]; for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue; const nx=x+dx,ny=y+dy; if(nx>=0&&nx<9&&ny>=0&&ny<9)out.push(ny*9+nx);} return out;}
 function placeMines(safe){ // mines are placed on the first click, away from that square and its neighbours
  mines=new Set(); const banned=new Set([safe,...neighbors(safe)]);
  while(mines.size<MINES){const m=Math.floor(Math.random()*81); if(!banned.has(m))mines.add(m);}
 }
 function count(i){return neighbors(i).filter(n=>mines.has(n)).length;}
 function reveal(i){if(revealed.has(i)||dead||wonGame)return; const b=btns[i]; if(b.textContent==='🚩')return; // flags are respected, including during flood-fill
  revealed.add(i); b.classList.add('open');
  if(mines.has(i)){b.textContent='💣';dead=true;alertInStage('💥 Boom! You hit a mine. Press Restart to try again.'); mines.forEach(m=>{if(btns[m].textContent!=='🚩')btns[m].textContent='💣';}); return;}
  const c=count(i); b.textContent=c||''; stage.querySelector('#mnR').textContent=revealed.size;
  if(c===0)neighbors(i).forEach(reveal);
  if(revealed.size===71){wonGame=true;alertInStage('🎉 You cleared the board! You win!');}}
 btns.forEach(b=>b.onclick=()=>{const i=+b.dataset.i; if(paused||dead||wonGame)return; if(flagMode){if(!revealed.has(i))b.textContent=b.textContent==='🚩'?'':'🚩';return;} if(b.textContent==='🚩')return; if(!mines)placeMines(i); reveal(i);});
 cleanup=()=>{};
}


/* ===== GENERIC ENGINES for the extended catalogue ===== */
/* MOSQUITO SMASH */
function engMosquito(g){
 setStage(`${hud(['TOTAL KILLS: <b id="mqKills">0</b>','Bites: <b id="mqBites">0</b> / 3','Best: <b id="mqBest">0</b>'])}<canvas id="mqcv" width="400" height="520" style="touch-action:none"></canvas><p class="help">Tap or click each mosquito to squash it before it reaches the sleeper. Three bites and he wakes up!</p>`);
 const cv=stage.querySelector('#mqcv'),ctx=cv.getContext('2d');
 const _lw=cv.width,_lh=cv.height,HDS=Math.min(3,1280/Math.max(_lw,_lh));cv.style.width=_lw+'px';cv.width=Math.round(_lw*HDS);cv.height=Math.round(_lh*HDS);ctx.setTransform(HDS,0,0,HDS,0,0);
 const W=400,H=520,headX=86,headY=H-104;
 let bugs=[],fx=[],kills=0,bites=0,best=0,state='start',raf=0,lastT=0,spawnIn=0,overAt=0,biteFlash=-9999,t=0;
 try{best=+localStorage.getItem('mqBest')||0;}catch(e){}
 stage.querySelector('#mqBest').textContent=best;
 let AC=null;
 function blip(f){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const o=AC.createOscillator(),gn=AC.createGain();o.type='square';o.frequency.value=f;gn.gain.setValueAtTime(0.05,AC.currentTime);gn.gain.exponentialRampToValueAtTime(0.0001,AC.currentTime+0.09);o.connect(gn);gn.connect(AC.destination);o.start();o.stop(AC.currentTime+0.1);}catch(e){}}
 function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
 function spawnInt(){return Math.max(350,1150-kills*22);}
 function spawn(){
  const r=Math.random();let x,y;
  if(r<0.45){x=24+Math.random()*(W-48);y=-18;}
  else if(r<0.72){x=-18;y=26+Math.random()*190;}
  else{x=W+18;y=26+Math.random()*190;}
  const onHead=Math.random()<0.55;
  const tx=onHead?headX+(Math.random()*24-12):150+Math.random()*180;
  const ty=onHead?headY+(Math.random()*16-8):headY+18+Math.random()*20;
  bugs.push({x:x,y:y,tx:tx,ty:ty,sp:0.55+Math.min(1.6,kills*0.03)+Math.random()*0.35,ph:Math.random()*6.283,wob:12+Math.random()*18,age:0});
 }
 function reset(){bugs=[];fx=[];kills=0;bites=0;spawnIn=300;stage.querySelector('#mqKills').textContent='0';stage.querySelector('#mqBites').textContent='0';state='play';}
 function drawBug(b){
  const flap=Math.sin(b.age*0.9)*0.7;
  ctx.save();ctx.translate(b.x,b.y);
  ctx.rotate(Math.atan2(b.ty-b.y,b.tx-b.x)+Math.PI/2);
  ctx.fillStyle='rgba(255,255,255,0.8)';
  ctx.save();ctx.rotate(-0.7-flap*0.4);ctx.beginPath();ctx.ellipse(-9,-8,10,4.5,0,0,7);ctx.fill();ctx.restore();
  ctx.save();ctx.rotate(0.7+flap*0.4);ctx.beginPath();ctx.ellipse(9,-8,10,4.5,0,0,7);ctx.fill();ctx.restore();
  ctx.strokeStyle='#1f2937';ctx.lineWidth=1.6;
  for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(-4,2+i*5);ctx.lineTo(-11,7+i*6);ctx.stroke();ctx.beginPath();ctx.moveTo(4,2+i*5);ctx.lineTo(11,7+i*6);ctx.stroke();}
  ctx.fillStyle='#374151';ctx.beginPath();ctx.ellipse(0,2,6,11,0,0,7);ctx.fill();
  ctx.fillStyle='#dc2626';ctx.beginPath();ctx.ellipse(0,9,5,6.5,0,0,7);ctx.fill();
  ctx.fillStyle='#111827';ctx.beginPath();ctx.arc(0,-10,4.6,0,7);ctx.fill();
  ctx.strokeStyle='#111827';ctx.beginPath();ctx.moveTo(0,-13);ctx.lineTo(0,-21);ctx.stroke();
  ctx.restore();
 }
 function drawMan(){
  ctx.fillStyle='#fef3c7';ctx.fillRect(0,0,W,H-70);
  ctx.fillStyle='#fde68a';ctx.fillRect(0,H-70,W,70);
  ctx.fillStyle='#1e3a5f';rr(276,30,92,92,8);ctx.fill();
  ctx.fillStyle='#fde68a';ctx.beginPath();ctx.arc(338,58,15,0,7);ctx.fill();
  ctx.fillStyle='#1e3a5f';ctx.beginPath();ctx.arc(347,52,13,0,7);ctx.fill();
  ctx.strokeStyle='#92400e';ctx.lineWidth=4;rr(276,30,92,92,8);ctx.stroke();
  ctx.fillStyle='#92400e';ctx.fillRect(20,H-58,360,14);
  ctx.fillRect(28,H-44,12,26);ctx.fillRect(360,H-44,12,26);
  ctx.fillStyle='#7c2d12';ctx.fillRect(20,H-118,16,74);
  ctx.fillStyle='#f8fafc';rr(30,H-92,344,36,10);ctx.fill();
  ctx.fillStyle='#e0f2fe';rr(40,H-112,88,32,12);ctx.fill();
  ctx.fillStyle='#3b82f6';rr(116,H-100,246,46,14);ctx.fill();
  ctx.fillStyle='#1d4ed8';rr(116,H-100,246,15,8);ctx.fill();
  ctx.fillStyle='#fcd9b8';ctx.beginPath();ctx.arc(headX,headY,27,0,7);ctx.fill();
  ctx.fillStyle='#6b7280';ctx.beginPath();ctx.arc(headX,headY-7,27,Math.PI*1.08,Math.PI*1.92);ctx.fill();
  const awake=state==='over';
  ctx.strokeStyle='#1f2937';ctx.lineWidth=2.4;ctx.lineCap='round';
  if(awake){
   ctx.fillStyle='#1f2937';
   ctx.beginPath();ctx.arc(headX-10,headY-2,3.2,0,7);ctx.fill();
   ctx.beginPath();ctx.arc(headX+10,headY-2,3.2,0,7);ctx.fill();
   ctx.beginPath();ctx.moveTo(headX-16,headY-13);ctx.lineTo(headX-4,headY-9);ctx.stroke();
   ctx.beginPath();ctx.moveTo(headX+16,headY-13);ctx.lineTo(headX+4,headY-9);ctx.stroke();
   ctx.beginPath();ctx.arc(headX,headY+20,9,Math.PI*1.15,Math.PI*1.85);ctx.stroke();
  }else{
   ctx.beginPath();ctx.arc(headX-10,headY-5,6,Math.PI*0.15,Math.PI*0.85);ctx.stroke();
   ctx.beginPath();ctx.arc(headX+10,headY-5,6,Math.PI*0.15,Math.PI*0.85);ctx.stroke();
   ctx.beginPath();ctx.arc(headX,headY+7,5,Math.PI*0.1,Math.PI*0.9);ctx.stroke();
   ctx.fillStyle='#64748b';const zo=Math.sin(t*0.002)*3;
   ctx.font='900 14px sans-serif';ctx.fillText('Z',headX+32,headY-24+zo);
   ctx.font='900 19px sans-serif';ctx.fillText('Z',headX+45,headY-40+zo);
   ctx.font='900 25px sans-serif';ctx.fillText('Z',headX+61,headY-60+zo);
  }
  if(bites>0){const bp=[[17,-14],[23,5],[-21,-11]];for(let i=0;i<bites&&i<3;i++){ctx.fillStyle='#ef4444';ctx.beginPath();ctx.arc(headX+bp[i][0],headY+bp[i][1],5.5,0,7);ctx.fill();ctx.fillStyle='#fca5a5';ctx.beginPath();ctx.arc(headX+bp[i][0]-1.5,headY+bp[i][1]-1.5,2,0,7);ctx.fill();}}
  if(t-biteFlash<350){ctx.strokeStyle='rgba(239,68,68,'+(1-(t-biteFlash)/350)+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(headX,headY,34,0,7);ctx.stroke();}
 }
 function drawFx(){
  for(const s of fx){const a=Math.max(0,1-s.age/s.life);ctx.save();ctx.globalAlpha=a;
   if(s.kind==='splat'){ctx.fillStyle='#65a30d';for(let i=0;i<7;i++){const an=i/7*6.283+s.seed,d=6+(s.age/s.life)*16;ctx.beginPath();ctx.arc(s.x+Math.cos(an)*d,s.y+Math.sin(an)*d,3.4,0,7);ctx.fill();}ctx.fillStyle='#4d7c0f';ctx.beginPath();ctx.arc(s.x,s.y,6,0,7);ctx.fill();}
   else{ctx.strokeStyle='#f59e0b';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(s.x,s.y,6+(s.age/s.life)*22,0,7);ctx.stroke();}
   ctx.restore();}
 }
 function panel(l1,l2,l3){
  ctx.fillStyle='rgba(15,23,42,0.72)';ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font='900 30px sans-serif';ctx.fillText(l1,W/2,196);
  ctx.font='700 16px sans-serif';ctx.fillText(l2,W/2,232);
  ctx.fillStyle='#facc15';ctx.font='900 21px sans-serif';ctx.fillText(l3,W/2,292);
  ctx.textAlign='left';
 }
 function loop(ts){
  raf=requestAnimationFrame(loop);
  const dt=lastT?Math.min(50,ts-lastT):16;lastT=ts;t=ts;
  if(!paused){
   if(state==='play'){
    spawnIn-=dt;if(spawnIn<=0){spawn();spawnIn=spawnInt()*(0.75+Math.random()*0.5);}
    for(let i=bugs.length-1;i>=0;i--){const b=bugs[i];b.age+=dt*0.06;
     const dx=b.tx-b.x,dy=b.ty-b.y,d=Math.hypot(dx,dy)||1;
     const wob=Math.sin(b.age*0.55+b.ph)*b.wob*0.03,step=dt/16.7;
     b.x+=(dx/d*b.sp+(-dy/d)*wob*b.sp)*step;
     b.y+=(dy/d*b.sp+(dx/d)*wob*b.sp)*step;
     if(d<20){bugs.splice(i,1);bites++;biteFlash=t;stage.querySelector('#mqBites').textContent=bites;blip(140);
      if(bites>=3){state='over';overAt=t;if(kills>best){best=kills;try{localStorage.setItem('mqBest',best);}catch(e){}stage.querySelector('#mqBest').textContent=best;}}}
    }
   }
   for(let i=fx.length-1;i>=0;i--){fx[i].age+=dt;if(fx[i].age>=fx[i].life)fx.splice(i,1);}
  }
  ctx.clearRect(0,0,W,H);
  drawMan();
  bugs.forEach(drawBug);
  drawFx();
  if(state==='start')panel('🦟 Mosquito Smash','Squash the mosquitoes before they bite!','▶ Tap to Start');
  else if(state==='over')panel('😡 He woke up!','TOTAL KILLS: '+kills+'  •  Best: '+best,'↻ Tap to Play Again');
 }
 function tap(e){
  e.preventDefault();
  const r=cv.getBoundingClientRect();
  const p={x:(e.clientX-r.left)*(W/r.width),y:(e.clientY-r.top)*(H/r.height)};
  if(state==='start'){reset();blip(520);return;}
  if(state==='over'){if(t-overAt>700)reset();return;}
  if(paused)return;
  for(let i=bugs.length-1;i>=0;i--){const b=bugs[i];
   if(Math.hypot(b.x-p.x,b.y-p.y)<32){bugs.splice(i,1);kills++;stage.querySelector('#mqKills').textContent=kills;fx.push({kind:'splat',x:b.x,y:b.y,age:0,life:380,seed:Math.random()*6});blip(760);return;}}
  fx.push({kind:'ring',x:p.x,y:p.y,age:0,life:260,seed:0});
 }
 cv.addEventListener('pointerdown',tap);
 raf=requestAnimationFrame(loop);
 cleanup=()=>{cancelAnimationFrame(raf);cv.removeEventListener('pointerdown',tap);};
}
/* AMMI KI CHAPPAL */
function engChappal(g){
 setStage(`${hud(['Score: <b id="akScore">0</b>','Hearts: <b id="akHearts">❤️❤️❤️</b>','Best: <b id="akBest">0</b>'])}<canvas id="akcv" width="400" height="520" style="touch-action:none"></canvas><p class="help">Dodge the flying chappals! Move with ← → keys, A/D, drag on the screen, or the buttons. 3 hits and Ammi wins!</p><div class="touch always"><button id="akL">◀</button><button id="akR">▶</button></div>`);
 const cv=stage.querySelector('#akcv'),ctx=cv.getContext('2d');
 const _lw=cv.width,_lh=cv.height,HDS=Math.min(3,1280/Math.max(_lw,_lh));cv.style.width=_lw+'px';cv.width=Math.round(_lw*HDS);cv.height=Math.round(_lh*HDS);ctx.setTransform(HDS,0,0,HDS,0,0);
 const W=400,H=520,groundY=118,kidFeet=H-46,kidPlane=kidFeet-84;
 let slips=[],fx=[],hearts=3,bonus=0,score=0,shownScore=-1,best=0,state='start',raf=0,lastT=0,spawnIn=0,overAt=0,hitFlash=-9999,invulnUntil=0,elapsed=0,t=0;
 let kidX=W/2,dragX=null,throwAt=-9999;
 const keys={l:false,r:false};
 try{best=+localStorage.getItem('akBest')||0;}catch(e){}
 stage.querySelector('#akBest').textContent=best;
 let AC=null;
 function blip(f){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const o=AC.createOscillator(),gn=AC.createGain();o.type='square';o.frequency.value=f;gn.gain.setValueAtTime(0.05,AC.currentTime);gn.gain.exponentialRampToValueAtTime(0.0001,AC.currentTime+0.09);o.connect(gn);gn.connect(AC.destination);o.start();o.stop(AC.currentTime+0.1);}catch(e){}}
 function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
 function heartsTxt(){return '❤️'.repeat(hearts)+'🖤'.repeat(Math.max(0,3-hearts));}
 function spawnInt(){return Math.max(340,880-elapsed*0.014);}
 function fallSpeed(){return Math.min(6.4,2.25+elapsed*0.000052+Math.random()*0.7);}
 function spawn(ox){
  const sx=W/2+(Math.random()*16-8)+(ox||0);
  const aimed=Math.random()<0.55;
  const tx=aimed?kidX+(Math.random()*76-38):34+Math.random()*(W-68);
  const vy=fallSpeed();
  const frames=Math.max(20,(kidPlane-104)/vy);
  slips.push({x:sx,y:104,vx:(tx-sx)/frames*0.85,vy:vy,rot:Math.random()*6.28,vr:(Math.random()*0.16-0.08),crossed:false});
  throwAt=t;
 }
 function throwSlippers(){
  spawn(0);
  if(elapsed>22000&&Math.random()<0.3)spawn(Math.random()<0.5?-64:64);
 }
 function reset(){slips=[];fx=[];hearts=3;bonus=0;score=0;shownScore=-1;elapsed=0;kidX=W/2;dragX=null;spawnIn=650;invulnUntil=0;stage.querySelector('#akScore').textContent='0';stage.querySelector('#akHearts').textContent=heartsTxt();state='play';}
 function drawChappalAt(x,y,rot){
  ctx.save();ctx.translate(x,y);ctx.rotate(rot);
  ctx.fillStyle='#b45309';ctx.beginPath();ctx.ellipse(0,0,15,7.5,0,0,7);ctx.fill();
  ctx.fillStyle='#d97706';ctx.beginPath();ctx.ellipse(-1.5,-1,12.5,5.6,0,0,7);ctx.fill();
  ctx.strokeStyle='#dc2626';ctx.lineWidth=2.6;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(-6,-2);ctx.lineTo(3,-6);ctx.lineTo(9,-1);ctx.stroke();
  ctx.restore();
 }
 function drawMom(){
  const cx=W/2;
  ctx.fillStyle='#be185d';rr(cx-27,64,54,56,12);ctx.fill();
  ctx.fillStyle='#fbbf24';rr(cx-27,64,54,9,5);ctx.fill();
  ctx.fillStyle='#fcd9b8';ctx.beginPath();ctx.arc(cx,46,17,0,7);ctx.fill();
  ctx.fillStyle='#1f2937';ctx.beginPath();ctx.arc(cx,39,17,Math.PI*1.02,Math.PI*1.98);ctx.fill();
  ctx.beginPath();ctx.arc(cx,23,7.5,0,7);ctx.fill();
  ctx.strokeStyle='#1f2937';ctx.lineWidth=2.2;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(cx-11,42);ctx.lineTo(cx-4,45);ctx.stroke();
  ctx.beginPath();ctx.moveTo(cx+11,42);ctx.lineTo(cx+4,45);ctx.stroke();
  ctx.fillStyle='#1f2937';ctx.beginPath();ctx.arc(cx-6,49,2.1,0,7);ctx.fill();ctx.beginPath();ctx.arc(cx+6,49,2.1,0,7);ctx.fill();
  const throwing=t-throwAt<200;
  if(throwing){ctx.beginPath();ctx.arc(cx,58,4.2,0,7);ctx.stroke();}
  else{ctx.beginPath();ctx.arc(cx,59,5,Math.PI*1.15,Math.PI*1.85);ctx.stroke();}
  ctx.strokeStyle='#fcd9b8';ctx.lineWidth=7;
  ctx.beginPath();ctx.moveTo(cx+22,72);
  if(throwing)ctx.lineTo(cx+38,102);else ctx.lineTo(cx+34,88);
  ctx.stroke();
  if(!throwing)drawChappalAt(cx+37,91,0.5);
  ctx.beginPath();ctx.moveTo(cx-22,72);ctx.lineTo(cx-32,94);ctx.stroke();
 }
 function drawScene(){
  ctx.fillStyle='#fde7bd';ctx.fillRect(0,groundY,W,H-groundY);
  ctx.strokeStyle='rgba(180,120,50,0.25)';ctx.lineWidth=2;
  for(let y=groundY+38;y<H;y+=38){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
  ctx.fillStyle='#fef3c7';ctx.fillRect(0,0,W,groundY);
  ctx.fillStyle='#e0f2fe';rr(34,26,54,54,6);ctx.fill();rr(312,26,54,54,6);ctx.fill();
  ctx.strokeStyle='#92400e';ctx.lineWidth=4;rr(34,26,54,54,6);ctx.stroke();rr(312,26,54,54,6);ctx.stroke();
  ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(61,26);ctx.lineTo(61,80);ctx.moveTo(34,53);ctx.lineTo(88,53);ctx.stroke();
  ctx.beginPath();ctx.moveTo(339,26);ctx.lineTo(339,80);ctx.moveTo(312,53);ctx.lineTo(366,53);ctx.stroke();
  ctx.fillStyle='#7c2d12';rr(156,10,88,108,10);ctx.fill();
  ctx.fillStyle='#451a03';rr(163,17,74,101,8);ctx.fill();
  drawMom();
  ctx.fillStyle='#f59e0b';ctx.fillRect(0,groundY-10,W,10);
  for(const px of [16,352]){
   ctx.fillStyle='#b45309';ctx.beginPath();ctx.moveTo(px,H-26);ctx.lineTo(px+32,H-26);ctx.lineTo(px+26,H-4);ctx.lineTo(px+6,H-4);ctx.closePath();ctx.fill();
   ctx.fillStyle='#16a34a';ctx.beginPath();ctx.arc(px+9,H-32,8,0,7);ctx.arc(px+16,H-38,9,0,7);ctx.arc(px+24,H-31,8,0,7);ctx.fill();
  }
 }
 function drawKid(){
  const bob=state==='play'?Math.abs(Math.sin(t*0.018))*3:0;
  const blink=invulnUntil>t&&Math.floor(t/110)%2===0;
  ctx.save();ctx.translate(kidX,kidFeet-bob);
  if(blink)ctx.globalAlpha=0.4;
  const run=state==='play'?Math.sin(t*0.02):0;
  ctx.strokeStyle='#1e3a8a';ctx.lineWidth=6;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(-4,-26);ctx.lineTo(-4+run*7,-2);ctx.stroke();
  ctx.beginPath();ctx.moveTo(5,-26);ctx.lineTo(5-run*7,-2);ctx.stroke();
  ctx.fillStyle='#dc2626';
  ctx.beginPath();ctx.ellipse(-4+run*7,-1,6,3,0,0,7);ctx.fill();
  ctx.beginPath();ctx.ellipse(5-run*7,-1,6,3,0,0,7);ctx.fill();
  ctx.fillStyle='#0d9488';rr(-13,-52,26,28,8);ctx.fill();
  ctx.strokeStyle='#fcd9b8';ctx.lineWidth=5.5;
  ctx.beginPath();ctx.moveTo(-12,-48);ctx.lineTo(-17,-34-run*4);ctx.stroke();
  ctx.beginPath();ctx.moveTo(12,-48);ctx.lineTo(17,-34+run*4);ctx.stroke();
  ctx.fillStyle='#fcd9b8';ctx.beginPath();ctx.arc(0,-64,13.5,0,7);ctx.fill();
  ctx.fillStyle='#111827';ctx.beginPath();ctx.arc(0,-69,13.5,Math.PI*1.05,Math.PI*1.95);ctx.fill();
  if(t<hitFlash+300){
   ctx.strokeStyle='#1f2937';ctx.lineWidth=1.8;
   ctx.beginPath();ctx.moveTo(-8,-66);ctx.lineTo(-3,-61);ctx.moveTo(-3,-66);ctx.lineTo(-8,-61);ctx.stroke();
   ctx.beginPath();ctx.moveTo(3,-66);ctx.lineTo(8,-61);ctx.moveTo(8,-66);ctx.lineTo(3,-61);ctx.stroke();
   ctx.beginPath();ctx.arc(0,-53,3.4,0,7);ctx.stroke();
  }else{
   ctx.fillStyle='#1f2937';
   ctx.beginPath();ctx.arc(-5,-63,1.9,0,7);ctx.fill();
   ctx.beginPath();ctx.arc(5,-63,1.9,0,7);ctx.fill();
   ctx.strokeStyle='#1f2937';ctx.lineWidth=1.8;
   ctx.beginPath();ctx.arc(0,-60,5.5,Math.PI*0.15,Math.PI*0.85);ctx.stroke();
  }
  ctx.restore();
  if(t-hitFlash<350){ctx.strokeStyle='rgba(239,68,68,'+(1-(t-hitFlash)/350)+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(kidX,kidFeet-40,40,0,7);ctx.stroke();}
 }
 function drawFx(){
  for(const s of fx){const a=Math.max(0,1-s.age/s.life);ctx.save();ctx.globalAlpha=a;ctx.fillStyle=s.col;ctx.font='900 15px sans-serif';ctx.textAlign='center';ctx.fillText(s.txt,s.x,s.y-s.age*0.03);ctx.restore();}
 }
 function panel(l1,l2,l3){
  ctx.fillStyle='rgba(15,23,42,0.72)';ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font='900 30px sans-serif';ctx.fillText(l1,W/2,196);
  ctx.font='700 16px sans-serif';ctx.fillText(l2,W/2,232);
  ctx.fillStyle='#facc15';ctx.font='900 21px sans-serif';ctx.fillText(l3,W/2,292);
  ctx.textAlign='left';
 }
 function loop(ts){
  raf=requestAnimationFrame(loop);
  const dt=lastT?Math.min(50,ts-lastT):16;lastT=ts;t=ts;
  if(!paused){
   if(state==='play'){
    elapsed+=dt;
    let mv=0;if(keys.l)mv-=1;if(keys.r)mv+=1;
    const step=dt/16.7;
    if(mv!==0)kidX+=mv*4.6*step;
    else if(dragX!==null){const dx=dragX-kidX;kidX+=Math.max(-6.2*step,Math.min(6.2*step,dx*0.35*step));}
    kidX=Math.max(26,Math.min(W-26,kidX));
    spawnIn-=dt;if(spawnIn<=0){throwSlippers();spawnIn=spawnInt()*(0.8+Math.random()*0.45);}
    for(let i=slips.length-1;i>=0;i--){const s=slips[i];
     s.x+=s.vx*step;s.y+=s.vy*step;s.rot+=s.vr*step;
     if(!s.crossed&&s.y>=kidPlane){s.crossed=true;
      const adx=Math.abs(s.x-kidX);
      if(adx>=27&&adx<62){bonus+=5;fx.push({x:s.x,y:kidPlane-8,txt:'Close! +5',col:'#d97706',age:0,life:800});blip(980);}}
     let hit=false;
     if(s.y>=kidPlane&&s.y<=kidFeet+6&&Math.abs(s.x-kidX)<27&&t>invulnUntil)hit=true;
     if(hit){
      slips.splice(i,1);hearts--;hitFlash=t;invulnUntil=t+900;
      stage.querySelector('#akHearts').textContent=heartsTxt();blip(130);
      fx.push({x:kidX,y:kidPlane-26,txt:'Ouch!',col:'#dc2626',age:0,life:800});
      if(hearts<=0){state='over';overAt=t;score=Math.floor(elapsed/1000)*10+bonus;if(score>best){best=score;try{localStorage.setItem('akBest',best);}catch(e){}stage.querySelector('#akBest').textContent=best;}}
     }
     else if(s.y>H+26)slips.splice(i,1);
    }
    score=Math.floor(elapsed/1000)*10+bonus;
    if(score!==shownScore){shownScore=score;stage.querySelector('#akScore').textContent=score;}
   }
   for(let i=fx.length-1;i>=0;i--){fx[i].age+=dt;if(fx[i].age>=fx[i].life)fx.splice(i,1);}
  }
  ctx.clearRect(0,0,W,H);
  drawScene();
  slips.forEach(s=>drawChappalAt(s.x,s.y,s.rot));
  drawKid();
  drawFx();
  if(state==='start')panel('🩴 Ammi Ki Chappal','Dodge the flying slippers!','▶ Tap to Start');
  else if(state==='over')panel('😂 Ammi wins!','Score: '+score+'  •  Best: '+best,'↻ Tap to Play Again');
 }
 function pPos(e){const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*(W/r.width),y:(e.clientY-r.top)*(H/r.height)};}
 function pDown(e){
  e.preventDefault();
  if(state==='start'){reset();blip(520);return;}
  if(state==='over'){if(t-overAt>700)reset();return;}
  dragX=pPos(e).x;
 }
 function pMove(e){if(dragX!==null)dragX=pPos(e).x;}
 function pUp(){dragX=null;}
 cv.addEventListener('pointerdown',pDown);
 cv.addEventListener('pointermove',pMove);
 document.addEventListener('pointerup',pUp);
 const kd=e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.target.isContentEditable)return;const k=e.key.toLowerCase();
  if(k==='arrowleft'||k==='a'){keys.l=true;e.preventDefault();}
  if(k==='arrowright'||k==='d'){keys.r=true;e.preventDefault();}};
 const ku=e=>{const k=e.key.toLowerCase();
  if(k==='arrowleft'||k==='a')keys.l=false;
  if(k==='arrowright'||k==='d')keys.r=false;};
 document.addEventListener('keydown',kd);
 document.addEventListener('keyup',ku);
 const hold=(btn,prop)=>{if(!btn)return;const on=e=>{e.preventDefault();keys[prop]=true;};const off=()=>{keys[prop]=false;};btn.addEventListener('pointerdown',on);btn.addEventListener('pointerup',off);btn.addEventListener('pointerleave',off);btn.addEventListener('pointercancel',off);};
 hold(stage.querySelector('#akL'),'l');
 hold(stage.querySelector('#akR'),'r');
 raf=requestAnimationFrame(loop);
 cleanup=()=>{cancelAnimationFrame(raf);document.removeEventListener('keydown',kd);document.removeEventListener('keyup',ku);document.removeEventListener('pointerup',pUp);cv.removeEventListener('pointerdown',pDown);cv.removeEventListener('pointermove',pMove);};
}
function engBallMerge(g){
 setStage(`${hud(['Score: <b id="bmScore">0</b>','Next: <b id="bmNext">2</b>','Biggest: <b id="bmHigh">2</b>','Best: <b id="bmBest">0</b>'])}<canvas id="bmcv" width="400" height="520" style="touch-action:none"></canvas><p class="help">Move the dropper, click / tap / Space to drop. Two balls with the same number merge into the next — do not let the pile cross the dashed line!</p>`);
 const cv=stage.querySelector('#bmcv'),ctx=cv.getContext('2d');
 const _lw=cv.width,_lh=cv.height,HDS=Math.min(3,1280/Math.max(_lw,_lh));cv.style.width=_lw+'px';cv.width=Math.round(_lw*HDS);cv.height=Math.round(_lh*HDS);ctx.setTransform(HDS,0,0,HDS,0,0);
 const W=400,H=520,JL=56,JR=344,FY=492,LINE=160,DROPY=88;
 const VALS=[2,4,8,16,32,64,128,256,512,1024,2048];
 const COLS=['#facc15','#fb923c','#f87171','#e879f9','#a78bfa','#60a5fa','#34d399','#2dd4bf','#4ade80','#f472b6','#fbbf24'];
 const RAD=t=>14+t*2.4;
 let balls=[],fx=[],score=0,shownScore=-1,best=0,state='start',raf=0,lastT=0,tNow=0,overAt=0;
 let cur=0,next=0,highest=0,dropX=W/2,targetX=W/2,lastDrop=-9999,danger=0;
 const keys={l:false,r:false};
 try{best=+localStorage.getItem('bmBest')||0;}catch(e){}
 stage.querySelector('#bmBest').textContent=best;
 let AC=null;
 function blip(f){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const o=AC.createOscillator(),gn=AC.createGain();o.type='square';o.frequency.value=f;gn.gain.setValueAtTime(0.05,AC.currentTime);gn.gain.exponentialRampToValueAtTime(0.0001,AC.currentTime+0.09);o.connect(gn);gn.connect(AC.destination);o.start();o.stop(AC.currentTime+0.1);}catch(e){}}
 function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
 function randTier(){
  const r=Math.random()*100;
  if(highest>=5)return r<38?0:r<67?1:r<85?2:r<94?3:4;
  return r<44?0:r<74?1:r<91?2:3;
 }
 function updNext(){stage.querySelector('#bmNext').textContent=VALS[next];}
 function updHigh(){stage.querySelector('#bmHigh').textContent=VALS[highest];}
 function reset(){balls=[];fx=[];score=0;shownScore=-1;highest=0;cur=randTier();next=randTier();dropX=W/2;targetX=W/2;danger=0;lastDrop=-9999;stage.querySelector('#bmScore').textContent='0';updNext();updHigh();state='play';}
 function drop(){
  if(state!=='play'||tNow-lastDrop<420)return;
  lastDrop=tNow;
  const r=RAD(cur);
  const x=Math.max(JL+r,Math.min(JR-r,dropX));
  balls.push({x:x,y:DROPY,vx:0,vy:0,r:r,tier:cur,born:tNow,cd:tNow+150,pop:tNow});
  blip(240);
  cur=next;next=randTier();updNext();
 }
 function mergePass(){
  let merged=true,guard=0;
  while(merged&&guard++<4){
   merged=false;
   outer:
   for(let i=0;i<balls.length;i++)for(let j=i+1;j<balls.length;j++){
    const a=balls[i],b=balls[j];
    if(a.tier!==b.tier||a.tier>=10)continue;
    if(tNow<a.cd||tNow<b.cd)continue;
    const dx=b.x-a.x,dy=b.y-a.y,rr2=(a.r+b.r)*1.01;
    if(dx*dx+dy*dy<rr2*rr2){
     const nt=a.tier+1;
     const nb={x:(a.x+b.x)/2,y:(a.y+b.y)/2,vx:(a.vx+b.vx)/2,vy:(a.vy+b.vy)/2,r:RAD(nt),tier:nt,born:tNow,cd:tNow+110,pop:tNow};
     balls.splice(j,1);balls.splice(i,1);balls.push(nb);
     score+=VALS[nt];
     if(nt>highest){highest=nt;updHigh();}
     fx.push({x:nb.x,y:nb.y,txt:'+'+VALS[nt],col:COLS[nt],age:0,life:750});
     fx.push({x:nb.x,y:nb.y,ring:1,r0:nb.r*0.5,col:COLS[nt],age:0,life:320});
     blip(360+nt*55);
     merged=true;break outer;
    }
   }
  }
 }
 function phys(dt){
  const sub=2,sd=dt/sub;
  for(let s=0;s<sub;s++){
   for(const b of balls){
    b.vy+=1700*sd;if(b.vy>1400)b.vy=1400;
    b.x+=b.vx*sd;b.y+=b.vy*sd;
   }
   for(let it=0;it<3;it++){
    for(const b of balls){
     if(b.x<JL+b.r){b.x=JL+b.r;if(b.vx<0)b.vx=-b.vx*0.25;}
     if(b.x>JR-b.r){b.x=JR-b.r;if(b.vx>0)b.vx=-b.vx*0.25;}
     if(b.y>FY-b.r){b.y=FY-b.r;if(b.vy>0)b.vy=-b.vy*0.18;if(Math.abs(b.vy)<26)b.vy=0;b.vx*=0.94;}
    }
    for(let i=0;i<balls.length;i++)for(let j=i+1;j<balls.length;j++){
     const a=balls[i],b=balls[j];
     const dx=b.x-a.x,dy=b.y-a.y,rs=a.r+b.r,d2=dx*dx+dy*dy;
     if(d2>=rs*rs||d2===0)continue;
     const d=Math.sqrt(d2),nx=dx/d,ny=dy/d,ov=rs-d;
     const ima=1/(a.r*a.r),imb=1/(b.r*b.r),im=ima+imb;
     const corr=Math.max(0,ov-0.4)*0.85;
     a.x-=nx*corr*(ima/im);a.y-=ny*corr*(ima/im);
     b.x+=nx*corr*(imb/im);b.y+=ny*corr*(imb/im);
     const rvn=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;
     if(rvn<0){
      const rest=rvn<-60?0.16:0;
      const jn=-(1+rest)*rvn/im;
      a.vx-=jn*nx*ima;a.vy-=jn*ny*ima;
      b.vx+=jn*nx*imb;b.vy+=jn*ny*imb;
      const tx=-ny,ty=nx,rvt=(b.vx-a.vx)*tx+(b.vy-a.vy)*ty,jt=-rvt*0.08/im;
      a.vx-=jt*tx*ima;a.vy-=jt*ty*ima;
      b.vx+=jt*tx*imb;b.vy+=jt*ty*imb;
     }
    }
   }
   mergePass();
   for(const b of balls){
    const sp2=b.vx*b.vx+b.vy*b.vy;
    if(sp2<64){b.vx*=0.86;b.vy*=0.86;if(sp2<4){b.vx=0;if(Math.abs(b.vy)<2)b.vy=0;}}
   }
  }
 }
 function drawBall(x,y,r,tier,ghost){
  ctx.save();
  if(ghost)ctx.globalAlpha=0.9;
  if(tier>=10){ctx.shadowColor='#f59e0b';ctx.shadowBlur=18;}
  ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fillStyle=COLS[tier];ctx.fill();
  ctx.shadowBlur=0;
  ctx.lineWidth=Math.max(2,r*0.09);ctx.strokeStyle='rgba(0,0,0,0.18)';ctx.stroke();
  ctx.beginPath();ctx.ellipse(x-r*0.34,y-r*0.44,r*0.30,r*0.17,-0.6,0,7);ctx.fillStyle='rgba(255,255,255,0.5)';ctx.fill();
  ctx.fillStyle='#1f2937';
  ctx.beginPath();ctx.arc(x-r*0.30,y-r*0.18,Math.max(1.1,r*0.085),0,7);ctx.fill();
  ctx.beginPath();ctx.arc(x+r*0.30,y-r*0.18,Math.max(1.1,r*0.085),0,7);ctx.fill();
  ctx.strokeStyle='#1f2937';ctx.lineWidth=Math.max(1.3,r*0.07);ctx.lineCap='round';
  ctx.beginPath();ctx.arc(x,y+r*0.0,r*0.30,Math.PI*0.2,Math.PI*0.8);ctx.stroke();
  if(tier>=10){
   ctx.fillStyle='#f59e0b';
   ctx.beginPath();ctx.moveTo(x-r*0.42,y-r*0.78);ctx.lineTo(x-r*0.42,y-r*1.08);ctx.lineTo(x-r*0.14,y-r*0.9);ctx.lineTo(x,y-r*1.14);ctx.lineTo(x+r*0.14,y-r*0.9);ctx.lineTo(x+r*0.42,y-r*1.08);ctx.lineTo(x+r*0.42,y-r*0.78);ctx.closePath();ctx.fill();
  }
  const txt=''+VALS[tier];
  ctx.font='900 '+Math.max(8,Math.round(r*0.6))+'px sans-serif';ctx.textAlign='center';
  ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,0.28)';
  ctx.strokeText(txt,x,y+r*0.74);ctx.fillStyle='rgba(255,255,255,0.95)';ctx.fillText(txt,x,y+r*0.74);
  ctx.restore();
 }
 function drawJar(){
  const grd=ctx.createLinearGradient(0,0,0,H);
  grd.addColorStop(0,'#fdf4ff');grd.addColorStop(1,'#e0f2fe');
  ctx.fillStyle=grd;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(168,85,247,0.10)';
  ctx.beginPath();ctx.arc(36,436,17,0,7);ctx.fill();
  ctx.beginPath();ctx.arc(370,60,13,0,7);ctx.fill();
  ctx.beginPath();ctx.arc(356,452,9,0,7);ctx.fill();
  ctx.fillStyle='rgba(125,211,252,0.16)';ctx.fillRect(JL,110,JR-JL,FY-110);
  ctx.fillStyle='#0ea5e9';
  rr(JL-10,108,10,H-108,5);ctx.fill();
  rr(JR,108,10,H-108,5);ctx.fill();
  rr(JL-10,FY,JR-JL+20,12,5);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,0.35)';
  ctx.fillRect(JL-7,116,3,120);ctx.fillRect(JR+4,116,3,120);
  const warn=danger>0;
  ctx.save();
  ctx.setLineDash([9,8]);
  ctx.strokeStyle=warn?'rgba(220,38,38,'+(0.65+0.35*Math.sin(tNow*0.02))+')':'rgba(239,68,68,0.55)';
  ctx.lineWidth=warn?3.5:2.5;
  ctx.beginPath();ctx.moveTo(JL-6,LINE);ctx.lineTo(JR+6,LINE);ctx.stroke();
  ctx.setLineDash([]);
  if(warn){ctx.fillStyle='#dc2626';ctx.font='900 13px sans-serif';ctx.textAlign='right';ctx.fillText('⚠ DANGER',JR+4,LINE-8);}
  ctx.restore();
 }
 function drawFx(){
  for(const s of fx){
   const p=s.age/s.life,a=Math.max(0,1-p);
   ctx.save();ctx.globalAlpha=a;
   if(s.ring){ctx.strokeStyle=s.col;ctx.lineWidth=3;ctx.beginPath();ctx.arc(s.x,s.y,s.r0+p*26,0,7);ctx.stroke();}
   else{ctx.fillStyle=s.col;ctx.font='900 15px sans-serif';ctx.textAlign='center';ctx.fillText(s.txt,s.x,s.y-s.age*0.03);}
   ctx.restore();
  }
 }
 function panel(l1,l2,l3,l4){
  ctx.fillStyle='rgba(15,23,42,0.72)';ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font='900 29px sans-serif';ctx.fillText(l1,W/2,190);
  ctx.font='700 16px sans-serif';ctx.fillText(l2,W/2,224);
  if(l4){ctx.font='700 15px sans-serif';ctx.fillText(l4,W/2,250);}
  ctx.fillStyle='#facc15';ctx.font='900 21px sans-serif';ctx.fillText(l3,W/2,296);
  ctx.textAlign='left';
 }
 function draw(){
  drawJar();
  for(const b of balls){
   let s=1;const pa=(tNow-b.pop)/130;
   if(pa<1)s=0.55+0.45*(1-Math.pow(1-Math.max(0,pa),3));
   drawBall(b.x,b.y,b.r*s,b.tier,false);
  }
  if(state==='play'){
   ctx.save();
   ctx.setLineDash([4,7]);ctx.strokeStyle='rgba(15,23,42,0.25)';ctx.lineWidth=2;
   ctx.beginPath();ctx.moveTo(dropX,DROPY+RAD(cur)+4);ctx.lineTo(dropX,FY);ctx.stroke();
   ctx.setLineDash([]);
   ctx.fillStyle='#0ea5e9';
   ctx.beginPath();ctx.moveTo(dropX-9,26);ctx.lineTo(dropX+9,26);ctx.lineTo(dropX,38);ctx.closePath();ctx.fill();
   ctx.restore();
   drawBall(dropX,DROPY+Math.sin(tNow*0.005)*2,RAD(cur),cur,true);
   ctx.save();
   ctx.fillStyle='rgba(255,255,255,0.85)';rr(8,8,50,50,10);ctx.fill();
   ctx.strokeStyle='rgba(2,132,199,0.5)';ctx.lineWidth=2;rr(8,8,50,50,10);ctx.stroke();
   ctx.fillStyle='#334155';ctx.font='900 10px sans-serif';ctx.textAlign='center';ctx.fillText('NEXT',33,21);
   drawBall(33,40,Math.min(13,RAD(next)),next,false);
   ctx.restore();
  }
  drawFx();
  if(state==='start')panel('🔮 Ball Merge 2048','Drop, merge, reach 2048!','▶ Tap to Start');
  else if(state==='over')panel('😵 Game Over!','Score: '+score+'  •  Best: '+best,'↻ Tap to Play Again','Biggest ball: '+VALS[highest]);
 }
 function loop(ts){
  raf=requestAnimationFrame(loop);
  const dtms=lastT?Math.min(40,ts-lastT):16;lastT=ts;
  if(!paused){
   tNow+=dtms;
   if(state==='play'){
    const step=dtms/16.7;
    if(keys.l)targetX-=5.6*step;
    if(keys.r)targetX+=5.6*step;
    const cr=RAD(cur);
    targetX=Math.max(JL+cr,Math.min(JR-cr,targetX));
    dropX+=(targetX-dropX)*Math.min(1,dtms*0.03);
    dropX=Math.max(JL+cr,Math.min(JR-cr,dropX));
    phys(dtms/1000);
    let high=false;
    for(const b of balls){
     if(tNow-b.born>1200&&(b.y-b.r)<LINE&&(b.vx*b.vx+b.vy*b.vy)<12100){high=true;break;}
    }
    if(high){
     danger+=dtms;
     if(danger>=2000){
      state='over';overAt=tNow;
      if(score>best){best=score;try{localStorage.setItem('bmBest',best);}catch(e){}stage.querySelector('#bmBest').textContent=best;}
      blip(130);
     }
    }else danger=Math.max(0,danger-dtms*2.2);
    if(score!==shownScore){shownScore=score;stage.querySelector('#bmScore').textContent=score;}
   }
   for(let i=fx.length-1;i>=0;i--){fx[i].age+=dtms;if(fx[i].age>=fx[i].life)fx.splice(i,1);}
  }
  draw();
 }
 function pPos(e){const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*(W/r.width),y:(e.clientY-r.top)*(H/r.height)};}
 function pDown(e){
  e.preventDefault();
  if(state==='start'){reset();blip(520);return;}
  if(state==='over'){if(tNow-overAt>700)reset();return;}
  const p=pPos(e);targetX=p.x;dropX=p.x;
  const cr=RAD(cur);
  dropX=Math.max(JL+cr,Math.min(JR-cr,dropX));targetX=dropX;
  drop();
 }
 function pMove(e){targetX=pPos(e).x;}
 cv.addEventListener('pointerdown',pDown);
 cv.addEventListener('pointermove',pMove);
 const kd=e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.target.isContentEditable)return;const k=e.key.toLowerCase();
  if(k==='arrowleft'||k==='a'){keys.l=true;e.preventDefault();}
  if(k==='arrowright'||k==='d'){keys.r=true;e.preventDefault();}
  if(k===' '||k==='arrowdown'){
   e.preventDefault();
   if(state==='start'){reset();blip(520);}
   else if(state==='over'){if(tNow-overAt>700)reset();}
   else drop();
  }};
 const ku=e=>{const k=e.key.toLowerCase();
  if(k==='arrowleft'||k==='a')keys.l=false;
  if(k==='arrowright'||k==='d')keys.r=false;};
 document.addEventListener('keydown',kd);
 document.addEventListener('keyup',ku);
 raf=requestAnimationFrame(loop);
 cleanup=()=>{cancelAnimationFrame(raf);document.removeEventListener('keydown',kd);document.removeEventListener('keyup',ku);cv.removeEventListener('pointerdown',pDown);cv.removeEventListener('pointermove',pMove);};
}
/* BLOCK CRAFT BUILDER */
function engBlockCraft(g){
 setStage(`${hud(['Score: <b id="bcScore">0</b>','Stars: <b id="bcStars">0</b> / 5','Time: <b id="bcTime">240</b>s'])}<canvas id="bccv" width="400" height="425" style="touch-action:none"></canvas><div class="touch always" style="flex-wrap:wrap"><button id="bcMode">⛏ Break</button><button data-bc="1">🟩 Grass</button><button data-bc="2">🟫 Dirt</button><button data-bc="3">⬜ Stone</button><button data-bc="4">🪵 Wood</button><button data-bc="5">🍃 Leaves</button><button data-bc="6">🧱 Brick</button></div><p class="help">${g.help}</p>`);
 const cv=stage.querySelector('#bccv'),ctx=cv.getContext('2d');
 const _lw=cv.width,_lh=cv.height,HDS=Math.min(3,1280/Math.max(_lw,_lh));cv.style.width=_lw+'px';cv.width=Math.round(_lw*HDS);cv.height=Math.round(_lh*HDS);ctx.setTransform(HDS,0,0,HDS,0,0);
 const COLS=16,ROWS=17,CELL=25,W=400,H=425;
 const skyGr=ctx.createLinearGradient(0,0,0,H);skyGr.addColorStop(0,'#0284c7');skyGr.addColorStop(0.45,'#38bdf8');skyGr.addColorStop(1,'#e0f2fe');
 const sunGr=ctx.createRadialGradient(356,36,4,356,36,36);sunGr.addColorStop(0,'rgba(253,224,71,0.6)');sunGr.addColorStop(1,'rgba(253,224,71,0)');
 const COLB={1:'#22c55e',2:'#92400e',3:'#9ca3af',4:'#b45309',5:'#16a34a',6:'#b91c1c',8:'#374151'};
 let grid=[],fx=[],score=0,stars=0,timeLeft=240,state='start',raf=0,lastT=0,tNow=0,overAt=0,mode='break',sel=1,painting=false,lastCell='';
 let AC=null;
 function blip(f){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const o=AC.createOscillator(),gn=AC.createGain();o.type='square';o.frequency.value=f;gn.gain.setValueAtTime(0.04,AC.currentTime);gn.gain.exponentialRampToValueAtTime(0.0001,AC.currentTime+0.08);o.connect(gn);gn.connect(AC.destination);o.start();o.stop(AC.currentTime+0.09);}catch(e){}}
 function gen(){
  grid=Array.from({length:ROWS},()=>Array(COLS).fill(0));
  const surf=[];
  for(let c=0;c<COLS;c++){const s=9+Math.floor(Math.random()*3);surf.push(s);
   grid[s][c]=1;for(let r=s+1;r<Math.min(ROWS-1,s+4);r++)grid[r][c]=2;
   for(let r=s+4;r<ROWS-1;r++)grid[r][c]=3;grid[ROWS-1][c]=8;}
  let placed=0,guard=0;
  while(placed<5&&guard++<400){const c=1+Math.floor(Math.random()*(COLS-2)),r=surf[c]+4+Math.floor(Math.random()*Math.max(1,ROWS-2-(surf[c]+4)));if(grid[r]&&grid[r][c]===3){grid[r][c]=7;placed++;}}
  const trees=[2+Math.floor(Math.random()*3),7+Math.floor(Math.random()*3),12+Math.floor(Math.random()*3)];
  for(const c of trees){const s=surf[c];grid[s-1][c]=4;grid[s-2][c]=4;grid[s-3][c]=4;
   for(let r=s-5;r<=s-3;r++)for(let dc=-1;dc<=1;dc++){const cc=c+dc;if(cc<0||cc>=COLS)continue;if(r===s-3&&dc===0)continue;if(grid[r][cc]===0)grid[r][cc]=5;}}
 }
 function upd(){stage.querySelector('#bcScore').textContent=score;stage.querySelector('#bcStars').textContent=stars;stage.querySelector('#bcTime').textContent=Math.max(0,Math.ceil(timeLeft));}
 function reset(){gen();fx=[];score=0;stars=0;timeLeft=240;upd();state='play';}
 function drawBlock(c,r,t){
  const x=c*CELL,y=r*CELL;
  if(t===1){ctx.fillStyle='#8a5a2b';ctx.fillRect(x,y,CELL,CELL);ctx.fillStyle='#22c55e';ctx.fillRect(x,y,CELL,9);ctx.fillStyle='#16a34a';ctx.fillRect(x,y+7,CELL,3);}
  else if(t===2){ctx.fillStyle='#92400e';ctx.fillRect(x,y,CELL,CELL);ctx.fillStyle='#78350f';if((c*7+r*13)%3===0)ctx.fillRect(x+5,y+6,5,4);if((c*3+r*7)%4===1)ctx.fillRect(x+15,y+15,6,4);}
  else if(t===3||t===7){ctx.fillStyle='#9ca3af';ctx.fillRect(x,y,CELL,CELL);ctx.strokeStyle='#6b7280';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(x+3,y+16);ctx.lineTo(x+11,y+9);ctx.lineTo(x+19,y+13);ctx.stroke();ctx.fillStyle='#d1d5db';ctx.fillRect(x+2,y+2,7,4);}
  else if(t===4){ctx.fillStyle='#b45309';ctx.fillRect(x,y,CELL,CELL);ctx.fillStyle='#92400e';ctx.fillRect(x+5,y,3,CELL);ctx.fillRect(x+17,y,3,CELL);}
  else if(t===5){ctx.fillStyle='#16a34a';ctx.fillRect(x,y,CELL,CELL);ctx.fillStyle='#15803d';ctx.beginPath();ctx.arc(x+7,y+8,3.4,0,7);ctx.fill();ctx.beginPath();ctx.arc(x+17,y+16,3.8,0,7);ctx.fill();ctx.fillStyle='#4ade80';ctx.beginPath();ctx.arc(x+15,y+6,2.4,0,7);ctx.fill();}
  else if(t===6){ctx.fillStyle='#b91c1c';ctx.fillRect(x,y,CELL,CELL);ctx.fillStyle='#e5e7eb';ctx.fillRect(x,y+11,CELL,2.4);ctx.fillRect(x+(r%2?6:16),y,2.4,11);ctx.fillRect(x+(r%2?16:6),y+13,2.4,12);}
  else if(t===8){ctx.fillStyle='#374151';ctx.fillRect(x,y,CELL,CELL);ctx.fillStyle='#1f2937';ctx.fillRect(x+3,y+3,8,6);ctx.fillRect(x+14,y+13,8,6);}
  ctx.fillStyle='rgba(255,255,255,0.16)';ctx.fillRect(x+1,y+1,CELL-2,3);ctx.fillStyle='rgba(0,0,0,0.15)';ctx.fillRect(x+1,y+CELL-4,CELL-2,3);
  ctx.strokeStyle='rgba(0,0,0,0.13)';ctx.lineWidth=1;ctx.strokeRect(x+0.5,y+0.5,CELL-1,CELL-1);
 }
 function draw(){
  ctx.fillStyle=skyGr;ctx.fillRect(0,0,W,H);
  ctx.fillStyle=sunGr;ctx.beginPath();ctx.arc(356,36,36,0,7);ctx.fill();
  ctx.fillStyle='#fde047';ctx.beginPath();ctx.arc(356,36,18,0,7);ctx.fill();
  ctx.fillStyle='#fef9c3';ctx.beginPath();ctx.arc(356,36,12,0,7);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,0.9)';
  for(const [cx,cy,s] of [[60,42,1],[210,26,0.7],[300,74,0.55]]){ctx.beginPath();ctx.arc(cx,cy,13*s,0,7);ctx.arc(cx+14*s,cy+2,10*s,0,7);ctx.arc(cx-14*s,cy+3,9*s,0,7);ctx.fill();}
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const t=grid[r][c];if(t)drawBlock(c,r,t);}
  for(const p of fx){ctx.globalAlpha=Math.max(0,1-p.age/p.life);ctx.fillStyle=p.col;ctx.fillRect(p.x-2.5,p.y-2.5,5,5);ctx.globalAlpha=1;}
  if(state!=='play')panel(state==='start'?'⛏ Block Craft Builder':state==='win'?'⭐ Master Builder!':'⏰ Time Up!',
   state==='start'?'Dig for 5 hidden stars — then build anything!':state==='win'?'All 5 stars found! Score: '+score:'Stars found: '+stars+' / 5  •  Score: '+score,
   state==='start'?'▶ Tap to Start':'↻ Tap to Play Again');
 }
 function panel(l1,l2,l3){ctx.fillStyle='rgba(15,23,42,0.72)';ctx.fillRect(0,0,W,H);ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font='900 27px sans-serif';ctx.fillText(l1,W/2,176);ctx.font='700 15px sans-serif';ctx.fillText(l2,W/2,212);ctx.fillStyle='#facc15';ctx.font='900 20px sans-serif';ctx.fillText(l3,W/2,268);ctx.textAlign='left';}
 function act(cx,cy){
  const c=Math.floor(cx/CELL),r=Math.floor(cy/CELL);if(c<0||c>=COLS||r<0||r>=ROWS)return;
  const key=c+','+r;if(key===lastCell&&painting)return;lastCell=key;
  const t=grid[r][c];
  if(mode==='break'){
   if(!t||t===8)return;
   grid[r][c]=0;
   for(let i=0;i<7;i++)fx.push({x:c*CELL+12,y:r*CELL+12,vx:(Math.random()-0.5)*90,vy:-Math.random()*90-20,col:COLB[t]||'#999',age:0,life:420});
   if(t===7){stars++;score+=100;blip(880);if(stars>=5){state='win';overAt=tNow;}}
   else score+=1;blip(300);upd();
  }else{
   if(t)return;
   let adj=false;for(const [dc,dr] of [[1,0],[-1,0],[0,1],[0,-1]]){const cc=c+dc,rr2=r+dr;if(cc<0||cc>=COLS||rr2<0||rr2>=ROWS||grid[rr2][cc]){adj=true;break;}}
   if(!adj)return;
   grid[r][c]=sel;score+=2;blip(520);upd();
  }
 }
 function loop(ts){
  raf=requestAnimationFrame(loop);
  const dt=lastT?Math.min(50,ts-lastT):16;lastT=ts;tNow=ts;
  if(!paused&&state==='play'){timeLeft-=dt/1000;if(Math.ceil(timeLeft)!==+stage.querySelector('#bcTime').textContent)upd();
   if(timeLeft<=0){timeLeft=0;upd();state='over';overAt=tNow;}}
  if(!paused)for(let i=fx.length-1;i>=0;i--){const p=fx[i];p.age+=dt;p.x+=p.vx*dt/1000;p.y+=p.vy*dt/1000;p.vy+=300*dt/1000;if(p.age>=p.life)fx.splice(i,1);}
  draw();
 }
 function pos(e){const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*(W/r.width),y:(e.clientY-r.top)*(H/r.height)};}
 const pd=e=>{e.preventDefault();const p=pos(e);
  if(state==='start'){reset();return;}
  if(state!=='play'){if(tNow-overAt>700)reset();return;}
  if(paused)return;painting=true;lastCell='';act(p.x,p.y);};
 const pm=e=>{if(!painting||state!=='play'||paused)return;const p=pos(e);act(p.x,p.y);};
 const pu=()=>{painting=false;};
 cv.addEventListener('pointerdown',pd);cv.addEventListener('pointermove',pm);window.addEventListener('pointerup',pu);
 const modeBtn=stage.querySelector('#bcMode');
 function setMode(m){mode=m;modeBtn.textContent=m==='break'?'⛏ Break':'🧱 Place: '+['','Grass','Dirt','Stone','Wood','Leaves','Brick'][sel];}
 modeBtn.onclick=()=>setMode(mode==='break'?'place':'break');
 stage.querySelectorAll('[data-bc]').forEach(b=>b.onclick=()=>{sel=+b.dataset.bc;setMode('place');});
 const kd=e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.target.isContentEditable)return;const k=e.key.toLowerCase();
  if(k>='1'&&k<='6'){sel=+k;setMode('place');}
  if(k==='b'||k==='m')setMode(mode==='break'?'place':'break');};
 document.addEventListener('keydown',kd);
 gen();raf=requestAnimationFrame(loop);
 cleanup=()=>{cancelAnimationFrame(raf);cv.removeEventListener('pointerdown',pd);cv.removeEventListener('pointermove',pm);window.removeEventListener('pointerup',pu);document.removeEventListener('keydown',kd);};
}
/* SUPER PIP ADVENTURE */
function engPip(g){
 setStage(`${hud(['Score: <b id="ppScore">0</b>','Hearts: <b id="ppHearts">❤️❤️❤️</b>','Stars: <b id="ppStars">0</b>'])}<canvas id="ppcv" width="400" height="400" style="touch-action:none"></canvas><div class="touch always"><button id="ppL">◀</button><button id="ppJ">⤒ Jump</button><button id="ppR">▶</button></div><p class="help">${g.help}</p>`);
 const cv=stage.querySelector('#ppcv'),ctx=cv.getContext('2d');
 const _lw=cv.width,_lh=cv.height,HDS=Math.min(3,1280/Math.max(_lw,_lh));cv.style.width=_lw+'px';cv.width=Math.round(_lw*HDS);cv.height=Math.round(_lh*HDS);ctx.setTransform(HDS,0,0,HDS,0,0);
 const W=400,H=400,T=40,ROWS=10,LW=66;
 const skyGr=ctx.createLinearGradient(0,0,0,H);skyGr.addColorStop(0,'#0284c7');skyGr.addColorStop(0.55,'#38bdf8');skyGr.addColorStop(1,'#bae6fd');
 const sunGr=ctx.createRadialGradient(352,40,6,352,40,64);sunGr.addColorStop(0,'rgba(254,240,138,0.85)');sunGr.addColorStop(0.4,'rgba(253,224,71,0.32)');sunGr.addColorStop(1,'rgba(253,224,71,0)');
 const solids=new Set(),blockT={},origT=[];
 function S(x,y,t){solids.add(x+','+y);if(t){blockT[x+','+y]=t;origT.push([x+','+y,t]);}}
 for(const [a,b] of [[0,11],[16,27],[32,43],[48,65]])for(let x=a;x<=b;x++){S(x,8);S(x,9);}
 for(const [x,t] of [[5,'?'],[6,'B'],[7,'?'],[8,'B'],[9,'?'],[20,'B'],[21,'?'],[22,'B'],[23,'B'],[52,'?']])S(x,5,t);
 S(34,7,'X');S(35,6,'X');S(35,7,'X');S(36,5,'X');S(36,6,'X');S(36,7,'X');S(37,7,'X');
 for(const x of [50,51,53,54,55])S(x,5,'X');
 const COINS=['6,4','7,4','8,4','13,6','14,6','29,6','30,6','45,6','46,6','35,3','36,3','51,4','53,4','54,4','2,7','18,7','24,7','40,7','58,7','61,7'];
 let coinSet=new Set(COINS);
 const FLAGX=63*T+16;
 let p,slimes,score,stars,hearts,state='start',raf=0,lastT=0,tNow=0,overAt=0,camX=0,invT=0;
 const keys={l:false,r:false,j:false};
 let AC=null;
 function blip(f){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const o=AC.createOscillator(),gn=AC.createGain();o.type='square';o.frequency.value=f;gn.gain.setValueAtTime(0.04,AC.currentTime);gn.gain.exponentialRampToValueAtTime(0.0001,AC.currentTime+0.08);o.connect(gn);gn.connect(AC.destination);o.start();o.stop(AC.currentTime+0.09);}catch(e){}}
 function upd(){stage.querySelector('#ppScore').textContent=score;stage.querySelector('#ppStars').textContent=stars;stage.querySelector('#ppHearts').textContent='❤️'.repeat(Math.max(0,hearts))||'—';}
 function segOf(x){const tx=Math.floor(x/T);for(let i=0;i<4;i++){const sg=[[0,11],[16,27],[32,43],[48,65]][i];if(tx>=sg[0]-2&&tx<=sg[1])return i;}return 0;}
 function reset(){
  p={x:1.2*T,y:7*T-36,w:28,h:36,vx:0,vy:0,face:1,ground:false,seg:0};
  slimes=[8,19,26,40,52,60].map(c=>({x:c*T+6,y:8*T-24,w:28,h:24,dir:Math.random()<0.5?-1:1,seg:segOf(c*T),dead:false}));
  score=0;stars=0;hearts=3;invT=0;camX=0;
  coinSet=new Set(COINS);
  for(const k in blockT)delete blockT[k];
  for(const [k,t] of origT)blockT[k]=t;
  upd();state='play';
 }
 function solidAt(tx,ty){return solids.has(tx+','+ty);}
 function moveEntity(e,step){
  e.x+=e.vx*step;
  let x0=Math.floor(e.x/T),x1=Math.floor((e.x+e.w-1)/T),y0=Math.floor(e.y/T),y1=Math.floor((e.y+e.h-1)/T);
  for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++)if(solidAt(tx,ty)){
   if(e.vx>0)e.x=tx*T-e.w-0.01;else if(e.vx<0)e.x=(tx+1)*T+0.01;}
  e.y+=e.vy*step;e.ground=false;
  x0=Math.floor(e.x/T);x1=Math.floor((e.x+e.w-1)/T);y0=Math.floor(e.y/T);y1=Math.floor((e.y+e.h-1)/T);
  for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++)if(solidAt(tx,ty)){
   if(e.vy>0){e.y=ty*T-e.h-0.01;e.vy=0;e.ground=true;}
   else if(e.vy<0){e.y=(ty+1)*T+0.01;e.vy=0;
    const bt=blockT[tx+','+ty];
    if(bt==='?'){blockT[tx+','+ty]='X';stars++;score+=50;upd();blip(920);}}}
 }
 function hurt(){
  if(invT>0)return;hearts--;upd();blip(150);
  if(hearts<=0){state='over';overAt=tNow;return;}
  invT=130;p.vy=-7;
 }
 function respawn(){
  const sg=[[0,11],[16,27],[32,43],[48,65]][p.seg];
  p.x=(sg[0]+0.4)*T;p.y=7*T-36;p.vx=0;p.vy=0;invT=130;
 }
 function step(dt){
  const s=dt/16.7;
  p.vx=(keys.l?-2.6:0)+(keys.r?2.6:0);
  if(p.vx)p.face=p.vx>0?1:-1;
  if(keys.j&&p.ground){p.vy=-12.6;p.ground=false;blip(440);}
  p.vy=Math.min(14,p.vy+0.62*s);
  moveEntity(p,s);
  if(p.x<0)p.x=0;if(p.x>LW*T-p.w)p.x=LW*T-p.w;
  const _ptx=Math.floor(p.x/T);for(let i=0;i<4;i++)if(_ptx>=[[0,11],[16,27],[32,43],[48,65]][i][0])p.seg=i;
  if(p.y>H+60){hearts--;upd();if(hearts<=0){state='over';overAt=tNow;}else respawn();return;}
  if(invT>0)invT-=s;
  for(const c of [...coinSet]){const [cx,cy]=c.split(',').map(Number);
   if(p.x+p.w>cx*T+8&&p.x<cx*T+32&&p.y+p.h>cy*T+8&&p.y<cy*T+32){coinSet.delete(c);score+=10;upd();blip(1180);}}
  for(const sl of slimes){if(sl.dead)continue;
   sl.x+=sl.dir*0.85*s;
   const sg=[[0,11],[16,27],[32,43],[48,65]][sl.seg];
   if(sl.x<sg[0]*T+2){sl.x=sg[0]*T+2;sl.dir=1;}
   if(sl.x+sl.w>(sg[1]+1)*T-2){sl.x=(sg[1]+1)*T-2-sl.w;sl.dir=-1;}
   if(p.x<sl.x+sl.w&&p.x+p.w>sl.x&&p.y<sl.y+sl.h&&p.y+p.h>sl.y){
    if(p.vy>0.6&&(p.y+p.h)-sl.y<17){sl.dead=true;score+=100;p.vy=-8.4;upd();blip(700);}
    else hurt();
   }}
  if(p.x+p.w>=FLAGX&&p.ground){score+=250;state='win';overAt=tNow;upd();}
  camX=Math.max(0,Math.min(LW*T-W,p.x+p.w/2-W*0.42));
 }
 function drawTile(tx,ty,t){
  const x=tx*T-camX,y=ty*T;if(x<-T||x>W)return;
  if(ty>=8){ctx.fillStyle='#8a5a2b';ctx.fillRect(x,y,T,T);ctx.fillStyle='#a06a35';ctx.fillRect(x+6,y+18,10,7);ctx.fillStyle='rgba(0,0,0,0.14)';ctx.fillRect(x,y+T-5,T,5);if(ty===8){ctx.fillStyle='#22c55e';ctx.fillRect(x,y,T,11);ctx.fillStyle='#16a34a';ctx.fillRect(x,y+9,T,4);}}
  else if(t==='B'){ctx.fillStyle='#c2410c';ctx.fillRect(x,y,T,T);ctx.strokeStyle='#7c2d12';ctx.lineWidth=2;ctx.strokeRect(x+2,y+2,T-4,T-4);ctx.beginPath();ctx.moveTo(x,y+20);ctx.lineTo(x+T,y+20);ctx.moveTo(x+20,y);ctx.lineTo(x+20,y+20);ctx.moveTo(x+10,y+20);ctx.lineTo(x+10,y+T);ctx.moveTo(x+30,y+20);ctx.lineTo(x+30,y+T);ctx.stroke();}
  else if(t==='?'){ctx.fillStyle='#f59e0b';ctx.fillRect(x+1,y+1,T-2,T-2);ctx.strokeStyle='#b45309';ctx.lineWidth=2.4;ctx.strokeRect(x+2,y+2,T-4,T-4);ctx.fillStyle='#fff';ctx.font='900 24px sans-serif';ctx.textAlign='center';ctx.fillText('?',x+T/2,y+29);ctx.textAlign='left';}
  else{ctx.fillStyle='#78716c';ctx.fillRect(x,y,T,T);ctx.fillStyle='#a8a29e';ctx.fillRect(x+3,y+3,T-6,7);ctx.strokeStyle='#57534e';ctx.lineWidth=1.6;ctx.strokeRect(x+1.5,y+1.5,T-3,T-3);}
 }
 function draw(){
  ctx.fillStyle=skyGr;ctx.fillRect(0,0,W,H);
  ctx.fillStyle=sunGr;ctx.fillRect(288,-24,128,128);
  ctx.fillStyle='#fde047';ctx.beginPath();ctx.arc(352,40,17,0,7);ctx.fill();
  ctx.fillStyle='#fef9c3';ctx.beginPath();ctx.arc(352,40,11,0,7);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,0.92)';
  for(const [cx,cy,s] of [[80,52,1],[330,34,0.7],[560,66,0.85],[980,40,0.75],[1500,58,1],[2050,36,0.8],[2450,62,0.7]]){const x=cx-camX*0.55;if(x<-70||x>W+70)continue;ctx.beginPath();ctx.arc(x,cy,15*s,0,7);ctx.arc(x+17*s,cy+2,11*s,0,7);ctx.arc(x-16*s,cy+3,10*s,0,7);ctx.fill();}
  ctx.fillStyle='#22c55e';
  for(const hx of [40,620,1180,1740,2260]){const x=hx-camX*0.65;if(x<-300||x>W+80)continue;ctx.beginPath();ctx.arc(x,362,150,Math.PI,0);ctx.fill();}
  ctx.fillStyle='#4ade80';
  for(const hx of [120,700,1250,1800,2300]){const x=hx-camX*0.8;if(x<-260||x>W+60)continue;ctx.beginPath();ctx.arc(x,352,120,Math.PI,0);ctx.fill();}
  for(const k of solids){const [tx,ty]=k.split(',').map(Number);drawTile(tx,ty,blockT[k]);}
  for(const c of coinSet){const [cx,cy]=c.split(',').map(Number);const x=cx*T+20-camX;if(x<-30||x>W+30)continue;const sq=Math.abs(Math.sin(tNow*0.005+cx));ctx.fillStyle='#facc15';ctx.beginPath();ctx.ellipse(x,cy*T+20,4+7*sq,11,0,0,7);ctx.fill();ctx.fillStyle='#eab308';ctx.beginPath();ctx.ellipse(x,cy*T+20,2+3*sq,7,0,0,7);ctx.fill();}
  ctx.strokeStyle='#d6d3d1';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(FLAGX-camX,3*T);ctx.lineTo(FLAGX-camX,8*T);ctx.stroke();
  ctx.fillStyle='#16a34a';ctx.beginPath();ctx.moveTo(FLAGX-camX,3*T);ctx.lineTo(FLAGX-camX+34,3*T+13);ctx.lineTo(FLAGX-camX,3*T+26);ctx.closePath();ctx.fill();
  ctx.fillStyle='#facc15';ctx.beginPath();ctx.arc(FLAGX-camX,3*T-5,5.5,0,7);ctx.fill();
  for(const sl of slimes){if(sl.dead)continue;const x=sl.x-camX,y=sl.y;if(x<-40||x>W+10)continue;
   ctx.fillStyle='rgba(0,0,0,0.16)';ctx.beginPath();ctx.ellipse(x+14,y+25,13,3,0,0,7);ctx.fill();
   ctx.fillStyle='#22c55e';ctx.beginPath();ctx.arc(x+14,y+24,14,Math.PI,0);ctx.fill();ctx.fillRect(x,y+10,28,14);
   ctx.fillStyle='#bbf7d0';ctx.beginPath();ctx.arc(x+9,y+13,3.4,0,7);ctx.arc(x+19,y+13,3.4,0,7);ctx.fill();
   ctx.fillStyle='#14532d';ctx.beginPath();ctx.arc(x+9,y+13,1.8,0,7);ctx.arc(x+19,y+13,1.8,0,7);ctx.fill();}
  if(!(invT>0&&Math.floor(tNow/90)%2===0)){
   const x=p.x-camX,y=p.y;
   ctx.fillStyle='rgba(0,0,0,0.18)';ctx.beginPath();ctx.ellipse(x+14,y+37,13,3.4,0,0,7);ctx.fill();
   ctx.fillStyle='#f97316';ctx.beginPath();ctx.arc(x+14,y+21,13.5,0,7);ctx.fill();ctx.fillRect(x+1,y+20,26,13);
   ctx.fillStyle='#fff7ed';ctx.fillRect(x+4,y+24,20,8);
   ctx.fillStyle='#dc2626';ctx.beginPath();ctx.arc(x+14,y+9,11.5,Math.PI,0);ctx.fill();ctx.fillRect(x+(p.face>0?10:-4),y+6,16,5);
   ctx.fillStyle='#1f2937';const ex=p.face>0?19:9;ctx.beginPath();ctx.arc(x+ex,y+19,2.6,0,7);ctx.fill();
   ctx.fillStyle='#7c2d12';ctx.fillRect(x+2,y+33,9,4);ctx.fillRect(x+17,y+33,9,4);
  }
  if(state!=='play')panel(state==='start'?'🦊 Super Pip Adventure':state==='win'?'🏁 You Win!':'💔 Game Over',
   state==='start'?'Stomp slimes, grab coins, reach the flag!':state==='win'?'Flag reached! Final score: '+score:'Final score: '+score+'  •  Stars: '+stars,
   state==='start'?'▶ Tap to Start':'↻ Tap to Play Again');
 }
 function panel(l1,l2,l3){ctx.fillStyle='rgba(15,23,42,0.72)';ctx.fillRect(0,0,W,H);ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font='900 26px sans-serif';ctx.fillText(l1,W/2,166);ctx.font='700 15px sans-serif';ctx.fillText(l2,W/2,202);ctx.fillStyle='#facc15';ctx.font='900 20px sans-serif';ctx.fillText(l3,W/2,256);ctx.textAlign='left';}
 function loop(ts){
  raf=requestAnimationFrame(loop);
  const dt=lastT?Math.min(50,ts-lastT):16;lastT=ts;tNow=ts;
  if(!paused&&state==='play')step(dt);
  draw();
 }
 const kd=e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.target.isContentEditable)return;const k=e.key.toLowerCase();
  if(k==='arrowleft'||k==='a'){keys.l=true;e.preventDefault();}
  if(k==='arrowright'||k==='d'){keys.r=true;e.preventDefault();}
  if(k==='arrowup'||k==='w'||k===' '){keys.j=true;e.preventDefault();}};
 const ku=e=>{const k=e.key.toLowerCase();
  if(k==='arrowleft'||k==='a')keys.l=false;
  if(k==='arrowright'||k==='d')keys.r=false;
  if(k==='arrowup'||k==='w'||k===' ')keys.j=false;};
 document.addEventListener('keydown',kd);document.addEventListener('keyup',ku);
 function hold(id,prop){const b=stage.querySelector(id);const on=e=>{e.preventDefault();keys[prop]=true;};const off=e=>{e.preventDefault();keys[prop]=false;};
  b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointerleave',off);b.addEventListener('pointercancel',off);}
 hold('#ppL','l');hold('#ppR','r');hold('#ppJ','j');
 const tap=e=>{if(state==='start'){reset();blip(520);}else if(state!=='play'&&tNow-overAt>700){reset();}};
 cv.addEventListener('pointerdown',tap);
 p={x:1.2*T,y:7*T-36,w:28,h:36,vx:0,vy:0,face:1,ground:false,seg:0};
 slimes=[8,19,26,40,52,60].map(c=>({x:c*T+6,y:8*T-24,w:28,h:24,dir:1,seg:segOf(c*T),dead:false}));
 score=0;stars=0;hearts=3;upd();
 raf=requestAnimationFrame(loop);
 cleanup=()=>{cancelAnimationFrame(raf);document.removeEventListener('keydown',kd);document.removeEventListener('keyup',ku);cv.removeEventListener('pointerdown',tap);};
}
/* BOMB MAZE BLAST */
function engBombMaze(g){
 setStage(`${hud(['Score: <b id="bzScore">0</b>','Lives: <b id="bzLives">3</b>','Bots: <b id="bzBots">4</b>'])}<canvas id="bzcv" width="400" height="400" style="touch-action:none"></canvas><div class="touch always"><button id="bzU">▲</button><button id="bzL">◀</button><button id="bzBomb">💣 BOMB</button><button id="bzR">▶</button><button id="bzD">▼</button></div><p class="help">${g.help}</p>`);
 const cv=stage.querySelector('#bzcv'),ctx=cv.getContext('2d');
 const _lw=cv.width,_lh=cv.height,HDS=Math.min(3,1280/Math.max(_lw,_lh));cv.style.width=_lw+'px';cv.width=Math.round(_lw*HDS);cv.height=Math.round(_lh*HDS);ctx.setTransform(HDS,0,0,HDS,0,0);
 const COLS=13,ROWS=13,CELL=30,OX=5,OY=5,W=400,H=400;
 let wall,brk,bombs,blasts,bots,pl,score,lives,state='start',raf=0,lastT=0,tNow=0,overAt=0,invT=0;
 const keys={l:false,r:false,u:false,d:false};
 let AC=null;
 function blip(f){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const o=AC.createOscillator(),gn=AC.createGain();o.type='square';o.frequency.value=f;gn.gain.setValueAtTime(0.05,AC.currentTime);gn.gain.exponentialRampToValueAtTime(0.0001,AC.currentTime+0.12);o.connect(gn);gn.connect(AC.destination);o.start();o.stop(AC.currentTime+0.13);}catch(e){}}
 function upd(){stage.querySelector('#bzScore').textContent=score;stage.querySelector('#bzLives').textContent=lives;stage.querySelector('#bzBots').textContent=bots.filter(b=>!b.dead).length;}
 function bombAt(c,r){return bombs.find(b=>b.c===c&&b.r===r);}
 function blocked(c,r,selfBomb){
  if(c<0||c>=COLS||r<0||r>=ROWS)return true;
  if(wall[r][c]||brk[r][c])return true;
  const b=bombAt(c,r);if(b&&b!==selfBomb)return true;
  return false;
 }
 function reset(){
  wall=Array.from({length:ROWS},(_,r)=>Array.from({length:COLS},(_,c)=>c===0||r===0||c===COLS-1||r===ROWS-1||(c%2===0&&r%2===0)));
  brk=Array.from({length:ROWS},()=>Array(COLS).fill(false));
  const safe=new Set(['1,1','2,1','1,2','11,1','10,1','11,2','1,11','2,11','1,10','11,11','10,11','11,10','6,11','5,11','7,11','6,10']);
  for(let r=1;r<ROWS-1;r++)for(let c=1;c<COLS-1;c++)if(!wall[r][c]&&!safe.has(c+','+r)&&Math.random()<0.42)brk[r][c]=true;
  bombs=[];blasts=[];
  pl={x:OX+1*CELL+3,y:OY+1*CELL+3,w:24,h:24,passBomb:null};
  bots=[[11,1],[1,11],[11,11],[6,11]].map(([c,r])=>({x:OX+c*CELL+3,y:OY+r*CELL+3,w:24,h:24,dir:[[1,0],[-1,0],[0,1],[0,-1]][Math.floor(Math.random()*4)],dead:false}));
  score=0;lives=3;invT=0;upd();state='play';
 }
 function moveEnt(e,dx,dy,selfBomb){
  if(dx){const nx=e.x+dx;const y0=Math.floor((e.y-OY)/CELL),y1=Math.floor((e.y+e.h-1-OY)/CELL);
   let hit=false;const c0=Math.floor((nx-OX)/CELL),c1=Math.floor((nx+e.w-1-OX)/CELL);
   for(let r=y0;r<=y1;r++)for(let c=c0;c<=c1;c++)if(blocked(c,r,selfBomb))hit=true;
   if(!hit)e.x=nx;else e.x=dx>0?Math.min(e.x,Math.floor((e.x-OX)/CELL)*CELL+OX+CELL-e.w-0.01):Math.max(e.x,(Math.floor((e.x-OX)/CELL))*CELL+OX+0.01);}
  if(dy){const ny=e.y+dy;const x0=Math.floor((e.x-OX)/CELL),x1=Math.floor((e.x+e.w-1-OX)/CELL);
   let hit=false;const r0=Math.floor((ny-OY)/CELL),r1=Math.floor((ny+e.h-1-OY)/CELL);
   for(let r=r0;r<=r1;r++)for(let c=x0;c<=x1;c++)if(blocked(c,r,selfBomb))hit=true;
   if(!hit)e.y=ny;else e.y=dy>0?Math.min(e.y,Math.floor((e.y-OY)/CELL)*CELL+OY+CELL-e.h-0.01):Math.max(e.y,(Math.floor((e.y-OY)/CELL))*CELL+OY+0.01);}
 }
 function cellOf(e){return {c:Math.floor((e.x+e.w/2-OX)/CELL),r:Math.floor((e.y+e.h/2-OY)/CELL)};}
 function explode(b){
  bombs.splice(bombs.indexOf(b),1);
  const cells=[{c:b.c,r:b.r}];
  for(const [dc,dr] of [[1,0],[-1,0],[0,1],[0,-1]]){
   for(let i=1;i<=2;i++){const c=b.c+dc*i,r=b.r+dr*i;
    if(wall[r]&&wall[r][c])break;
    cells.push({c,r});
    const ob=bombAt(c,r);if(ob&&ob!==b)ob.fuse=Math.min(ob.fuse,110);
    if(brk[r][c]){brk[r][c]=false;score+=10;break;}
   }}
  blasts.push({cells,until:tNow+380});
  blip(120);upd();
 }
 function inBlast(e){
  const {c,r}=cellOf(e);
  return blasts.some(bl=>tNow<bl.until&&bl.cells.some(cc=>cc.c===c&&cc.r===r));
 }
 function dropBomb(){
  if(state!=='play')return;
  const {c,r}=cellOf(pl);
  if(bombAt(c,r)||bombs.length>=2)return;
  const b={c,r,fuse:2000};bombs.push(b);pl.passBomb=b;blip(500);
 }
 function step(dt){
  const s=dt/1000;
  const spd=132;
  let dx=0,dy=0;
  if(keys.l)dx-=spd*s;if(keys.r)dx+=spd*s;if(keys.u)dy-=spd*s;if(keys.d)dy+=spd*s;
  moveEnt(pl,dx,dy,pl.passBomb);
  if(pl.passBomb){const {c,r}=cellOf(pl);if(c!==pl.passBomb.c||r!==pl.passBomb.r)pl.passBomb=null;}
  for(const b of bots){if(b.dead)continue;
   const cx=b.x+b.w/2-OX,cy=b.y+b.h/2-OY;
   const atCenter=Math.abs(cx%CELL-CELL/2)<3&&Math.abs(cy%CELL-CELL/2)<3;
   if(atCenter){
    const {c,r}=cellOf(b);
    const opts=[[1,0],[-1,0],[0,1],[0,-1]].filter(([dc,dr])=>!blocked(c+dc,r+dr,null)&&!(dc===-b.dir[0]&&dr===-b.dir[1]));
    const straight=!blocked(c+b.dir[0],r+b.dir[1],null);
    if(!straight||Math.random()<0.25){if(opts.length)b.dir=opts[Math.floor(Math.random()*opts.length)];
     else{const rev=[-b.dir[0],-b.dir[1]];if(!blocked(c+rev[0],r+rev[1],null))b.dir=rev;}}
   }
   moveEnt(b,b.dir[0]*80*s,b.dir[1]*80*s,null);
  }
  for(const b of [...bombs]){b.fuse-=dt;if(b.fuse<=0)explode(b);}
  blasts=blasts.filter(bl=>tNow<bl.until);
  if(invT>0)invT-=dt;
  for(const b of bots){if(!b.dead&&inBlast(b)){b.dead=true;score+=100;upd();blip(760);
   if(bots.every(x=>x.dead)){score+=lives*100;state='win';overAt=tNow;upd();}}}
  if(state==='play'&&inBlast(pl)&&invT<=0){
   lives--;upd();blip(160);
   if(lives<=0){state='over';overAt=tNow;}
   else{pl.x=OX+CELL+3;pl.y=OY+CELL+3;pl.passBomb=null;invT=2000;}
  }
  if(state==='play'){
   const {c,r}=cellOf(pl);
   for(const b of bots){if(b.dead)continue;const bc=cellOf(b);
    if(bc.c===c&&bc.r===r&&invT<=0){lives--;upd();blip(160);
     if(lives<=0){state='over';overAt=tNow;}
     else{pl.x=OX+CELL+3;pl.y=OY+CELL+3;invT=2000;}
     break;}}
  }
 }
 function draw(){
  ctx.fillStyle='#0f172a';ctx.fillRect(0,0,W,H);
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){
   const x=OX+c*CELL,y=OY+r*CELL;
   ctx.fillStyle=(c+r)%2?'#1e293b':'#243447';ctx.fillRect(x,y,CELL,CELL);
   if(wall[r][c]){ctx.fillStyle='#64748b';ctx.fillRect(x+1,y+1,CELL-2,CELL-2);ctx.fillStyle='#94a3b8';ctx.fillRect(x+3,y+3,CELL-6,6);ctx.fillStyle='rgba(0,0,0,0.20)';ctx.fillRect(x+3,y+CELL-9,CELL-6,6);ctx.strokeStyle='#475569';ctx.lineWidth=1.4;ctx.strokeRect(x+2.5,y+2.5,CELL-5,CELL-5);}
   else if(brk[r][c]){ctx.fillStyle='#b45309';ctx.fillRect(x+1,y+1,CELL-2,CELL-2);ctx.fillStyle='rgba(255,220,160,0.35)';ctx.fillRect(x+2,y+2,CELL-4,4);ctx.fillStyle='rgba(0,0,0,0.20)';ctx.fillRect(x+2,y+CELL-6,CELL-4,4);ctx.strokeStyle='#78350f';ctx.lineWidth=2;ctx.strokeRect(x+4,y+4,CELL-8,CELL-8);ctx.beginPath();ctx.moveTo(x+4,y+4);ctx.lineTo(x+CELL-4,y+CELL-4);ctx.moveTo(x+CELL-4,y+4);ctx.lineTo(x+4,y+CELL-4);ctx.stroke();}
  }
  for(const b of bombs){const x=OX+b.c*CELL+CELL/2,y=OY+b.r*CELL+CELL/2;const pu=1+Math.sin(tNow*0.02)*0.06;
   const bg2=ctx.createRadialGradient(x-4,y-5,2,x,y,11*pu);bg2.addColorStop(0,'#6b7280');bg2.addColorStop(0.5,'#1f2937');bg2.addColorStop(1,'#030712');ctx.fillStyle=bg2;ctx.beginPath();ctx.arc(x,y,11*pu,0,7);ctx.fill();
   ctx.fillStyle='#6b7280';ctx.fillRect(x-2.5,y-15,5,5);
   ctx.fillStyle='#fbbf24';ctx.beginPath();ctx.arc(x+3,y-17,2.6+Math.random()*1.6,0,7);ctx.fill();
   ctx.fillStyle='rgba(255,255,255,0.55)';ctx.beginPath();ctx.arc(x-4,y-4,3,0,7);ctx.fill();}
  for(const bl of blasts){if(tNow>=bl.until)continue;const a=1-(bl.until-tNow)/380;
   for(const {c,r} of bl.cells){const x=OX+c*CELL,y=OY+r*CELL;
    ctx.fillStyle=a<0.5?'rgba(249,115,22,0.92)':'rgba(250,204,21,0.85)';ctx.fillRect(x+1,y+1,CELL-2,CELL-2);
    ctx.fillStyle='rgba(255,255,255,0.75)';ctx.fillRect(x+9,y+9,CELL-18,CELL-18);}}
  for(const b of bots){if(b.dead)continue;const x=b.x,y=b.y;
   ctx.fillStyle='#dc2626';ctx.beginPath();ctx.arc(x+12,y+12,11.5,0,7);ctx.fill();
   ctx.fillStyle='#7f1d1d';ctx.fillRect(x+3,y+17,18,5);
   ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x+8,y+10,3.4,0,7);ctx.arc(x+16,y+10,3.4,0,7);ctx.fill();
   ctx.fillStyle='#111827';ctx.beginPath();ctx.arc(x+8,y+10,1.8,0,7);ctx.arc(x+16,y+10,1.8,0,7);ctx.fill();
   ctx.strokeStyle='#111827';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x+4,y+3);ctx.lineTo(x+9,y+6);ctx.moveTo(x+20,y+3);ctx.lineTo(x+15,y+6);ctx.stroke();}
  if(!(invT>0&&Math.floor(tNow/110)%2===0)){
   const x=pl.x,y=pl.y;
   ctx.fillStyle='rgba(0,0,0,0.30)';ctx.beginPath();ctx.ellipse(x+12,y+23,10,3,0,0,7);ctx.fill();
   ctx.fillStyle='#2563eb';ctx.beginPath();ctx.arc(x+12,y+12,11.5,0,7);ctx.fill();
   ctx.fillStyle='#93c5fd';ctx.fillRect(x+4,y+8,16,6);
   ctx.fillStyle='#0f172a';ctx.fillRect(x+6,y+9.5,12,3);
   ctx.fillStyle='#facc15';ctx.beginPath();ctx.arc(x+12,y+19,2.6,0,7);ctx.fill();
  }
  if(state!=='play')panel(state==='start'?'💣 Bomb Maze Blast':state==='win'?'🏆 Maze Cleared!':'💔 Game Over',
   state==='start'?'Blast the 4 rogue bots — mind your own bombs!':state==='win'?'All bots blasted! Final score: '+score:'Final score: '+score,
   state==='start'?'▶ Tap to Start':'↻ Tap to Play Again');
 }
 function panel(l1,l2,l3){ctx.fillStyle='rgba(15,23,42,0.78)';ctx.fillRect(0,0,W,H);ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font='900 26px sans-serif';ctx.fillText(l1,W/2,166);ctx.font='700 15px sans-serif';ctx.fillText(l2,W/2,202);ctx.fillStyle='#facc15';ctx.font='900 20px sans-serif';ctx.fillText(l3,W/2,256);ctx.textAlign='left';}
 function loop(ts){
  raf=requestAnimationFrame(loop);
  const dt=lastT?Math.min(50,ts-lastT):16;lastT=ts;tNow=ts;
  if(!paused&&state==='play')step(dt);
  draw();
 }
 const kd=e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.target.isContentEditable)return;const k=e.key.toLowerCase();
  if(k==='arrowleft'||k==='a'){keys.l=true;e.preventDefault();}
  if(k==='arrowright'||k==='d'){keys.r=true;e.preventDefault();}
  if(k==='arrowup'||k==='w'){keys.u=true;e.preventDefault();}
  if(k==='arrowdown'||k==='s'){keys.d=true;e.preventDefault();}
  if(k===' '){dropBomb();e.preventDefault();}};
 const ku=e=>{const k=e.key.toLowerCase();
  if(k==='arrowleft'||k==='a')keys.l=false;if(k==='arrowright'||k==='d')keys.r=false;
  if(k==='arrowup'||k==='w')keys.u=false;if(k==='arrowdown'||k==='s')keys.d=false;};
 document.addEventListener('keydown',kd);document.addEventListener('keyup',ku);
 function hold(id,prop){const b=stage.querySelector(id);const on=e=>{e.preventDefault();keys[prop]=true;};const off=e=>{e.preventDefault();keys[prop]=false;};
  b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointerleave',off);b.addEventListener('pointercancel',off);}
 hold('#bzL','l');hold('#bzR','r');hold('#bzU','u');hold('#bzD','d');
 stage.querySelector('#bzBomb').addEventListener('pointerdown',e=>{e.preventDefault();dropBomb();});
 const tap=()=>{if(state==='start'){reset();blip(520);}else if(state!=='play'&&tNow-overAt>700)reset();};
 cv.addEventListener('pointerdown',tap);
 wall=[];brk=[];bombs=[];blasts=[];bots=[];pl={x:OX+CELL+3,y:OY+CELL+3,w:24,h:24,passBomb:null};score=0;lives=3;
 reset();state='start';upd();
 raf=requestAnimationFrame(loop);
 cleanup=()=>{cancelAnimationFrame(raf);document.removeEventListener('keydown',kd);document.removeEventListener('keyup',ku);cv.removeEventListener('pointerdown',tap);};
}
/* MAZE MUNCHER */
function engMuncher(g){
 setStage(`${hud(['Score: <b id="mmScore">0</b>','Lives: <b id="mmLives">3</b>','Left: <b id="mmLeft">0</b>','Level: <b id="mmLevel">1</b>'])}<canvas id="mmcv" width="400" height="472" style="touch-action:none"></canvas><div class="touch always"><button id="mmU">▲</button><button id="mmL">◀</button><button id="mmD">▼</button><button id="mmR">▶</button></div><p class="help">${g.help}</p>`);
 const cv=stage.querySelector('#mmcv'),ctx=cv.getContext('2d');
 const _lw=cv.width,_lh=cv.height,HDS=Math.min(3,1280/Math.max(_lw,_lh));cv.style.width=_lw+'px';cv.width=Math.round(_lw*HDS);cv.height=Math.round(_lh*HDS);ctx.setTransform(HDS,0,0,HDS,0,0);
 const COLS=15,ROWS=19,CELL=24,OX=20,OY=8,W=400,H=472;
 const wallGr=ctx.createLinearGradient(0,OY,0,OY+ROWS*CELL);wallGr.addColorStop(0,'#2f5fd0');wallGr.addColorStop(0.5,'#1e3a8a');wallGr.addColorStop(1,'#16296b');
 const MAP=[
  '###############',
  '#o....#.....o.#',
  '#.##..#..##.#.#',
  '#.............#',
  '#.##.##.##.##.#',
  '#....#...#....#',
  '####.#.#.#.####',
  '#....#...#....#',
  '#.##.#---#.##.#',
  '#....#   #....#',
  '#.##.#   #.##.#',
  '#....#####....#',
  '####.#...#.####',
  '#....#...#....#',
  '#.##.##.##.##.#',
  '#.............#',
  '#.##..#..##.#.#',
  '#o....#.....o.#',
  '###############'];
 const GCOLORS=['#ef4444','#f472b6','#22d3ee','#fb923c'];
 let pellets,pl,ghosts,score,lives,level,left,state='start',raf=0,lastT=0,tNow=0,overAt=0,frightT=0,chain=0,freezeT=0;
 let wantDir={x:1,y:0};
 let AC=null;
 function blip(f){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const o=AC.createOscillator(),gn=AC.createGain();o.type='square';o.frequency.value=f;gn.gain.setValueAtTime(0.035,AC.currentTime);gn.gain.exponentialRampToValueAtTime(0.0001,AC.currentTime+0.07);o.connect(gn);gn.connect(AC.destination);o.start();o.stop(AC.currentTime+0.08);}catch(e){}}
 function tileAt(c,r){if(c<0||c>=COLS||r<0||r>=ROWS)return '#';return MAP[r][c];}
 function openFor(c,r,who){const t=tileAt(c,r);if(t==='#')return false;if(who==='p')return t!==''&&t!=='-'&&t!==' ';return true;}
 function center(c,r){return {x:OX+c*CELL+CELL/2,y:OY+r*CELL+CELL/2};}
 function upd(){stage.querySelector('#mmScore').textContent=score;stage.querySelector('#mmLives').textContent=lives;stage.querySelector('#mmLeft').textContent=left;stage.querySelector('#mmLevel').textContent=level;}
 function buildPellets(){pellets=new Set();for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const t=MAP[r][c];if(t==='.'||t==='o')pellets.add(c+','+r);}left=pellets.size;}
 function spawnPos(){
  const pc=center(7,15);pl={x:pc.x,y:pc.y,dir:{x:0,y:0},spd:112};
  ghosts=[[6,9],[7,9],[8,9],[7,10]].map(([c,r],i)=>{const p0=center(c,r);return {x:p0.x,y:p0.y,dir:{x:0,y:-1},col:GCOLORS[i],mode:'in',timer:i*900,spd:96+level*4};});
  wantDir={x:1,y:0};frightT=0;chain=0;
 }
 function reset(full){
  if(full){score=0;lives=3;level=1;}
  buildPellets();spawnPos();upd();state='play';
 }
 function nextLevel(){level++;buildPellets();spawnPos();upd();}
 function atCenter(e){const c=Math.round((e.x-OX-CELL/2)/CELL),r=Math.round((e.y-OY-CELL/2)/CELL);const ctr=center(c,r);return {c,r,near:Math.abs(e.x-ctr.x)<3.4&&Math.abs(e.y-ctr.y)<3.4,ctr};}
 function bfsStep(c0,r0,c1,r1){
  if(c0===c1&&r0===r1)return null;
  const sk=c0+','+r0,prev=new Map([[sk,null]]),q=[[c0,r0]];
  while(q.length){
   const [c,r]=q.shift();
   for(const [dc,dr] of [[1,0],[-1,0],[0,1],[0,-1]]){
    const nc=c+dc,nr=r+dr,k=nc+','+nr;
    if(prev.has(k)||!openFor(nc,nr,'g'))continue;
    prev.set(k,c+','+r);
    if(nc===c1&&nr===r1){
     let node=[nc,nr];
     while(prev.get(node[0]+','+node[1])!==sk)node=prev.get(node[0]+','+node[1]).split(',').map(Number);
     return [node[0]-c0,node[1]-r0];
    }
    q.push([nc,nr]);
   }
  }
  return null;
 }
 function tryMove(e,dt,who){
  const sp=(e.spd)*(who==='g'&&frightT>0?0.62:1);
  let moved=false;
  const {c,r,near,ctr}=atCenter(e);
  if(near){
   if(e.dir.x)e.y=ctr.y;else if(e.dir.y)e.x=ctr.x;
   if(who==='p'){
    if(openFor(c+wantDir.x,r+wantDir.y,'p'))e.dir={...wantDir};
    if(!openFor(c+e.dir.x,r+e.dir.y,'p'))e.dir={x:0,y:0};
   }else{
    const inHouse=r>=8&&r<=10&&c>=5&&c<=9;
    const opts=[[1,0],[-1,0],[0,1],[0,-1]].filter(([dc,dr])=>openFor(c+dc,r+dr,'g')&&!(dc===-e.dir.x&&dr===-e.dir.y&&!(e.dir.x===0&&e.dir.y===0)));
    let pick=null;
    if(e.mode==='in'||inHouse){pick=opts.find(([dc,dr])=>dc===0&&dr===-1)||opts[0];}
    else if(frightT>0&&opts.length){
     if(Math.random()<0.1)pick=opts[Math.floor(Math.random()*opts.length)];
     else{const pc=atCenter(pl);let best=null,bd=-1e9;
      for(const [dc,dr] of opts){const d=Math.abs(c+dc-pc.c)+Math.abs(r+dr-pc.r);
       if(d>bd){bd=d;best=[dc,dr];}}
      pick=best||opts[0];}
    }
    else{
     const pc=atCenter(pl);
     pick=bfsStep(c,r,pc.c,pc.r);
     if(!pick&&opts.length)pick=opts[Math.floor(Math.random()*opts.length)];
    }
    if(pick)e.dir={x:pick[0],y:pick[1]};
    else{const rev={x:-e.dir.x,y:-e.dir.y};if(openFor(c+rev.x,r+rev.y,'g'))e.dir=rev;}
   }
  }
  if(e.dir.x||e.dir.y){
   const nx=e.x+e.dir.x*sp*dt/1000,ny=e.y+e.dir.y*sp*dt/1000;
   const nc=Math.round((nx-OX-CELL/2)/CELL),nr=Math.round((ny-OY-CELL/2)/CELL);
   const cur=atCenter(e);
   if(e.dir.x&&nc!==cur.c&&!openFor(nc,cur.r,who))return;
   if(e.dir.y&&nr!==cur.r&&!openFor(cur.c,nr,who))return;
   e.x=nx;e.y=ny;moved=true;
  }
  return moved;
 }
 function step(dt){
  if(freezeT>0){freezeT-=dt;return;}
  if(frightT>0){frightT-=dt;if(frightT<=0)chain=0;}
  tryMove(pl,dt,'p');
  const pc=atCenter(pl);
  const key=pc.c+','+pc.r;
  if(pellets.has(key)){
   const t=tileAt(pc.c,pc.r);
   pellets.delete(key);left--;
   if(t==='o'){score+=50;frightT=Math.max(2600,6800-level*450);chain=0;blip(300);}
   else{score+=10;blip(840);}
   upd();
   if(left<=0){nextLevel();return;}
  }
  for(const gh of ghosts){
   if(gh.mode==='in'){gh.timer-=dt;if(gh.timer<=0)gh.mode='out';continue;}
   if(gh.mode==='back'){gh.timer-=dt;if(gh.timer<=0){gh.mode='in';gh.timer=600;const hp=center(7,9);gh.x=hp.x;gh.y=hp.y;}continue;}
   tryMove(gh,dt,'g');
   const d=Math.hypot(gh.x-pl.x,gh.y-pl.y);
   if(d<15){
    if(frightT>0){chain++;score+=200*Math.pow(2,chain-1);gh.mode='back';gh.timer=1400;upd();blip(1150);}
    else{
     lives--;upd();blip(150);
     if(lives<=0){state='over';overAt=tNow;}
     else{spawnPos();freezeT=800;}
     return;
    }
   }
  }
 }
 function drawGhost(x,y,col,mode){
  if(mode==='back'){ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x-4,y-2,2.6,0,7);ctx.arc(x+4,y-2,2.6,0,7);ctx.fill();return;}
  const fr=frightT>0&&mode!=='in';
  ctx.fillStyle=fr?'#1e3a8a':col;
  ctx.save();ctx.shadowColor=fr?'#3b82f6':col;ctx.shadowBlur=10;
  ctx.beginPath();ctx.arc(x,y,10.5,Math.PI,0);ctx.lineTo(x+10.5,y+10);
  for(let i=0;i<3;i++){ctx.lineTo(x+7-i*7,y+6.5);ctx.lineTo(x+3.5-i*7,y+10);}
  ctx.lineTo(x-10.5,y+10);ctx.closePath();ctx.fill();ctx.restore();
  if(fr){ctx.fillStyle='#fda4af';ctx.beginPath();ctx.arc(x-4,y-1,2.2,0,7);ctx.arc(x+4,y-1,2.2,0,7);ctx.fill();ctx.strokeStyle='#fda4af';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(x,y+4.5,3.6,Math.PI*1.1,Math.PI*1.9);ctx.stroke();}
  else{ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x-4,y-2,3.1,0,7);ctx.arc(x+4,y-2,3.1,0,7);ctx.fill();
   ctx.fillStyle='#1e40af';ctx.beginPath();ctx.arc(x-4,y-2,1.7,0,7);ctx.arc(x+4,y-2,1.7,0,7);ctx.fill();}
 }
 function draw(){
  ctx.fillStyle='#020617';ctx.fillRect(0,0,W,H);
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){
   const t=MAP[r][c],x=OX+c*CELL,y=OY+r*CELL;
   if(t==='#'){ctx.fillStyle=wallGr;ctx.fillRect(x+1.5,y+1.5,CELL-3,CELL-3);ctx.strokeStyle='#3b82f6';ctx.lineWidth=1.3;ctx.strokeRect(x+4,y+4,CELL-8,CELL-8);}
   else if(t==='-'){ctx.fillStyle='#f9a8d4';ctx.fillRect(x+2,y+CELL/2-2,CELL-4,4);}
  }
  for(const k of pellets){const [c,r]=k.split(',').map(Number);const ctr=center(c,r);const t=tileAt(c,r);
   if(t==='o'){const pu=5.4+Math.sin(tNow*0.008)*1.6;ctx.save();ctx.shadowColor='rgba(254,240,138,0.95)';ctx.shadowBlur=15;ctx.fillStyle='#fef08a';ctx.beginPath();ctx.arc(ctr.x,ctr.y,pu,0,7);ctx.fill();ctx.restore();}
   else{ctx.fillStyle='#fde68a';ctx.fillRect(ctr.x-1.8,ctr.y-1.8,3.6,3.6);}}
  if(pl){
   const mouth=0.22+Math.abs(Math.sin(tNow*0.011))*0.22;
   const ang=Math.atan2(pl.dir.y,pl.dir.x);
   ctx.save();ctx.shadowColor='rgba(250,204,21,0.95)';ctx.shadowBlur=13;
   ctx.fillStyle='#facc15';ctx.beginPath();
   if(pl.dir.x===0&&pl.dir.y===0){ctx.arc(pl.x,pl.y,10.5,0,7);}
   else{ctx.moveTo(pl.x,pl.y);ctx.arc(pl.x,pl.y,10.5,ang+mouth*Math.PI,ang+(2-mouth)*Math.PI);}
   ctx.closePath();ctx.fill();ctx.restore();
  }
  if(ghosts)for(const gh of ghosts)drawGhost(gh.x,gh.y,gh.col,gh.mode);
  if(state!=='play')panel(state==='start'?'🟡 Maze Muncher':state==='win'?'🏆 You Win!':'💔 Game Over',
   state==='start'?'Eat every pellet — beware the four spooks!':'Final score: '+score+'  •  Level: '+level,
   state==='start'?'▶ Tap to Start':'↻ Tap to Play Again');
 }
 function panel(l1,l2,l3){ctx.fillStyle='rgba(2,6,23,0.8)';ctx.fillRect(0,0,W,H);ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font='900 26px sans-serif';ctx.fillText(l1,W/2,196);ctx.font='700 15px sans-serif';ctx.fillText(l2,W/2,232);ctx.fillStyle='#facc15';ctx.font='900 20px sans-serif';ctx.fillText(l3,W/2,286);ctx.textAlign='left';}
 function loop(ts){
  raf=requestAnimationFrame(loop);
  const dt=lastT?Math.min(50,ts-lastT):16;lastT=ts;tNow=ts;
  if(!paused&&state==='play')step(dt);
  draw();
 }
 function setWant(x,y){wantDir={x,y};}
 const kd=e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.target.isContentEditable)return;const k=e.key.toLowerCase();
  if(k==='arrowleft'||k==='a'){setWant(-1,0);e.preventDefault();}
  if(k==='arrowright'||k==='d'){setWant(1,0);e.preventDefault();}
  if(k==='arrowup'||k==='w'){setWant(0,-1);e.preventDefault();}
  if(k==='arrowdown'||k==='s'){setWant(0,1);e.preventDefault();}};
 document.addEventListener('keydown',kd);
 const binds=[['#mmL',-1,0],['#mmR',1,0],['#mmU',0,-1],['#mmD',0,1]];
 for(const [id,x,y] of binds){const b=stage.querySelector(id);b.addEventListener('pointerdown',e=>{e.preventDefault();setWant(x,y);});}
 let tsx=0,tsy=0;
 cv.addEventListener('pointerdown',e=>{tsx=e.clientX;tsy=e.clientY;
  if(state==='start'){reset(true);blip(520);}
  else if(state!=='play'&&tNow-overAt>700)reset(true);});
 cv.addEventListener('pointerup',e=>{const dx=e.clientX-tsx,dy=e.clientY-tsy;if(Math.abs(dx)<12&&Math.abs(dy)<12)return;
  if(Math.abs(dx)>Math.abs(dy))setWant(dx>0?1:-1,0);else setWant(0,dy>0?1:-1);});
 buildPellets();
 const pc0=center(7,15);pl={x:pc0.x,y:pc0.y,dir:{x:0,y:0},spd:112};
 ghosts=[[6,9],[7,9],[8,9],[7,10]].map(([c,r],i)=>{const p0=center(c,r);return {x:p0.x,y:p0.y,dir:{x:0,y:-1},col:GCOLORS[i],mode:'out',timer:0,spd:96};});
 score=0;lives=3;level=1;upd();
 raf=requestAnimationFrame(loop);
 cleanup=()=>{cancelAnimationFrame(raf);document.removeEventListener('keydown',kd);};
}
/* HERO OF OLYMPUS */
function engOlympus(g){
 setStage(`${hud(['Score: <b id="olScore">0</b>','Hearts: <b id="olHearts">❤️❤️❤️</b>','Laurels: <b id="olLaurels">0</b>'])}<canvas id="olcv" width="400" height="400" style="touch-action:none"></canvas><div class="touch always"><button id="olL">◀</button><button id="olJ">⤒ Jump</button><button id="olA">⚔ Sword</button><button id="olR">▶</button></div><p class="help">${g.help}</p>`);
 const cv=stage.querySelector('#olcv'),ctx=cv.getContext('2d');
 const _lw=cv.width,_lh=cv.height,HDS=Math.min(3,1280/Math.max(_lw,_lh));cv.style.width=_lw+'px';cv.width=Math.round(_lw*HDS);cv.height=Math.round(_lh*HDS);ctx.setTransform(HDS,0,0,HDS,0,0);
 const W=400,H=400,T=40,ROWS=10,LW=56;
 const skyGr=ctx.createLinearGradient(0,0,0,H);skyGr.addColorStop(0,'#ea580c');skyGr.addColorStop(0.45,'#f59e0b');skyGr.addColorStop(0.72,'#fda4af');skyGr.addColorStop(1,'#7dd3fc');
 const sunGr=ctx.createRadialGradient(330,58,6,330,58,52);sunGr.addColorStop(0,'rgba(254,243,199,0.9)');sunGr.addColorStop(0.4,'rgba(253,224,71,0.38)');sunGr.addColorStop(1,'rgba(253,224,71,0)');
 const lavaGr=ctx.createLinearGradient(0,320,0,400);lavaGr.addColorStop(0,'#fb923c');lavaGr.addColorStop(0.3,'#dc2626');lavaGr.addColorStop(1,'#7f1d1d');
 const SEGS=[[0,10],[15,24],[29,38],[43,55]];
 const solids=new Set(),blockT={},origT=[];
 function S(x,y,t){solids.add(x+','+y);if(t){blockT[x+','+y]=t;origT.push([x+','+y,t]);}}
 for(const [a,b] of SEGS)for(let x=a;x<=b;x++){S(x,8);S(x,9);}
 for(const [x,t] of [[17,'B'],[18,'?'],[19,'B'],[46,'M'],[47,'?'],[48,'M']])S(x,5,t);
 S(30,7,'M');S(31,6,'M');S(31,7,'M');S(32,5,'M');S(32,6,'M');S(32,7,'M');
 for(const x of [44,45,49])S(x,5,'M');
 const LAURELS=['3,7','8,7','12,6','13,6','21,7','26,6','27,6','34,3','35,3','45,4','52,7','40,7'];
 let laurelSet=new Set(LAURELS);
 const TEMPLEX=51*T;
 let p,skels,score,laurels,hearts,state='start',raf=0,lastT=0,tNow=0,overAt=0,camX=0,invT=0,atkT=0,atkCD=0;
 const keys={l:false,r:false,j:false};
 let AC=null;
 function blip(f){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const o=AC.createOscillator(),gn=AC.createGain();o.type='square';o.frequency.value=f;gn.gain.setValueAtTime(0.04,AC.currentTime);gn.gain.exponentialRampToValueAtTime(0.0001,AC.currentTime+0.08);o.connect(gn);gn.connect(AC.destination);o.start();o.stop(AC.currentTime+0.09);}catch(e){}}
 function upd(){stage.querySelector('#olScore').textContent=score;stage.querySelector('#olLaurels').textContent=laurels;stage.querySelector('#olHearts').textContent='❤️'.repeat(Math.max(0,hearts))||'—';}
 function segIdx(x){const tx=Math.floor(x/T);let s=0;for(let i=0;i<SEGS.length;i++)if(tx>=SEGS[i][0])s=i;return s;}
 function reset(){
  p={x:1.2*T,y:7*T-36,w:28,h:36,vx:0,vy:0,face:1,ground:false,seg:0};
  skels=[6,17,22,33,40,48].map(c=>({x:c*T+5,y:8*T-34,w:26,h:34,dir:Math.random()<0.5?-1:1,hp:2,seg:segIdx(c*T),dead:false,flash:0}));
  score=0;laurels=0;hearts=3;invT=0;camX=0;atkT=0;atkCD=0;
  laurelSet=new Set(LAURELS);
  for(const k in blockT)delete blockT[k];
  for(const [k,t] of origT)blockT[k]=t;
  upd();state='play';
 }
 function solidAt(tx,ty){return solids.has(tx+','+ty);}
 function moveEntity(e,step){
  e.x+=e.vx*step;
  let x0=Math.floor(e.x/T),x1=Math.floor((e.x+e.w-1)/T),y0=Math.floor(e.y/T),y1=Math.floor((e.y+e.h-1)/T);
  for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++)if(solidAt(tx,ty)){
   if(e.vx>0)e.x=tx*T-e.w-0.01;else if(e.vx<0)e.x=(tx+1)*T+0.01;}
  e.y+=e.vy*step;e.ground=false;
  x0=Math.floor(e.x/T);x1=Math.floor((e.x+e.w-1)/T);y0=Math.floor(e.y/T);y1=Math.floor((e.y+e.h-1)/T);
  for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++)if(solidAt(tx,ty)){
   if(e.vy>0){e.y=ty*T-e.h-0.01;e.vy=0;e.ground=true;}
   else if(e.vy<0){e.y=(ty+1)*T+0.01;e.vy=0;
    if(blockT[tx+','+ty]==='?'){blockT[tx+','+ty]='M';laurels++;score+=50;upd();blip(920);}}}
 }
 function hurt(){
  if(invT>0||state!=='play')return;hearts--;upd();blip(150);
  if(hearts<=0){state='over';overAt=tNow;return;}
  invT=130;p.vy=-7;
 }
 function respawn(){const sg=SEGS[p.seg];p.x=(sg[0]+0.4)*T;p.y=7*T-36;p.vx=0;p.vy=0;invT=130;}
 function attack(){
  if(state!=='play'||atkCD>0)return;
  atkT=200;atkCD=380;blip(660);
  const hx=p.face>0?p.x+p.w-4:p.x-42,hy=p.y+2,hw=46,hh=30;
  for(const sk of skels){if(sk.dead)continue;
   if(hx<sk.x+sk.w&&hx+hw>sk.x&&hy<sk.y+sk.h&&hy+hh>sk.y){
    sk.hp--;sk.flash=140;sk.x+=p.face*10;
    if(sk.hp<=0){sk.dead=true;score+=150;upd();blip(980);}
    else blip(300);
   }}
 }
 function step(dt){
  const s=dt/16.7;
  p.vx=(keys.l?-2.7:0)+(keys.r?2.7:0);
  if(p.vx)p.face=p.vx>0?1:-1;
  if(keys.j&&p.ground){p.vy=-12.6;p.ground=false;blip(440);}
  p.vy=Math.min(14,p.vy+0.62*s);
  moveEntity(p,s);
  if(p.x<0)p.x=0;if(p.x>LW*T-p.w)p.x=LW*T-p.w;
  p.seg=segIdx(p.x);
  if(p.y>H+60){hearts--;upd();if(hearts<=0){state='over';overAt=tNow;}else respawn();return;}
  if(invT>0)invT-=dt/16.7;
  if(atkT>0)atkT-=dt;if(atkCD>0)atkCD-=dt;
  for(const c of [...laurelSet]){const [cx,cy]=c.split(',').map(Number);
   if(p.x+p.w>cx*T+8&&p.x<cx*T+32&&p.y+p.h>cy*T+8&&p.y<cy*T+32){laurelSet.delete(c);laurels++;score+=25;upd();blip(1180);}}
  for(const sk of skels){if(sk.dead)continue;
   if(sk.flash>0)sk.flash-=dt;
   const dx=p.x-sk.x,dy=Math.abs(p.y-sk.y);
   let sp=0.55;
   if(Math.abs(dx)<150&&dy<46){sk.dir=dx>0?1:-1;sp=0.95;}
   sk.x+=sk.dir*sp*s;
   const sg=SEGS[sk.seg];
   if(sk.x<sg[0]*T+2){sk.x=sg[0]*T+2;sk.dir=1;}
   if(sk.x+sk.w>(sg[1]+1)*T-2){sk.x=(sg[1]+1)*T-2-sk.w;sk.dir=-1;}
   if(p.x<sk.x+sk.w-3&&p.x+p.w>sk.x+3&&p.y<sk.y+sk.h&&p.y+p.h>sk.y)hurt();
  }
  if(p.x+p.w>=TEMPLEX&&p.ground){score+=300;state='win';overAt=tNow;upd();}
  camX=Math.max(0,Math.min(LW*T-W,p.x+p.w/2-W*0.42));
 }
 function drawTile(tx,ty,t){
  const x=tx*T-camX,y=ty*T;if(x<-T||x>W)return;
  if(ty>=8){ctx.fillStyle='#d6d3d1';ctx.fillRect(x,y,T,T);ctx.fillStyle='#a8a29e';ctx.fillRect(x,y+26,T,5);if(ty===8){ctx.fillStyle='#facc15';ctx.fillRect(x,y,T,6);}}
  else if(t==='B'){ctx.fillStyle='#c2410c';ctx.fillRect(x,y,T,T);ctx.strokeStyle='#7c2d12';ctx.lineWidth=2;ctx.strokeRect(x+2,y+2,T-4,T-4);ctx.beginPath();ctx.moveTo(x,y+20);ctx.lineTo(x+T,y+20);ctx.stroke();}
  else if(t==='?'){ctx.fillStyle='#f59e0b';ctx.fillRect(x+1,y+1,T-2,T-2);ctx.strokeStyle='#b45309';ctx.lineWidth=2.4;ctx.strokeRect(x+2,y+2,T-4,T-4);ctx.fillStyle='#fff';ctx.font='900 22px sans-serif';ctx.textAlign='center';ctx.fillText('?',x+T/2,y+28);ctx.textAlign='left';}
  else{ctx.fillStyle='#e7e5e4';ctx.fillRect(x,y,T,T);ctx.fillStyle='#f5f5f4';ctx.fillRect(x+3,y+3,T-6,8);ctx.strokeStyle='#a8a29e';ctx.lineWidth=1.6;ctx.strokeRect(x+1.5,y+1.5,T-3,T-3);}
 }
 function draw(){
  ctx.fillStyle=skyGr;ctx.fillRect(0,0,W,H);
  ctx.fillStyle=sunGr;ctx.beginPath();ctx.arc(330,58,52,0,7);ctx.fill();
  ctx.fillStyle='#fef3c7';ctx.beginPath();ctx.arc(330,58,22,0,7);ctx.fill();
  ctx.fillStyle='#fde68a';ctx.beginPath();ctx.arc(330,58,15,0,7);ctx.fill();
  ctx.fillStyle='rgba(87,83,78,0.5)';
  for(const hx of [300,900,1500,2050]){const x=hx-camX*0.7;if(x<-320||x>W+80)continue;
   ctx.fillRect(x,210,10,110);ctx.fillRect(x+42,210,10,110);ctx.fillRect(x+84,210,10,110);ctx.fillRect(x-8,196,118,12);}
  const lavaY=8*T;
  ctx.fillStyle=lavaGr;ctx.fillRect(0,lavaY,W,80);
  ctx.fillStyle='#f97316';for(let i=0;i<9;i++){const bx=(i*53+((tNow*0.02+i*37)%29))%W;ctx.beginPath();ctx.arc(bx,lavaY+16+((i*23)%44),6+((i*7)%5),0,7);ctx.fill();}
  for(const k of solids){const [tx,ty]=k.split(',').map(Number);drawTile(tx,ty,blockT[k]);}
  for(const c of laurelSet){const [cx,cy]=c.split(',').map(Number);const x=cx*T+20-camX;if(x<-30||x>W+30)continue;
   ctx.strokeStyle='#16a34a';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,cy*T+20,9,Math.PI*0.15,Math.PI*0.95);ctx.stroke();
   ctx.fillStyle='#22c55e';ctx.beginPath();ctx.ellipse(x-8,cy*T+15,4.5,2.6,-0.6,0,7);ctx.ellipse(x+8,cy*T+15,4.5,2.6,0.6,0,7);ctx.fill();}
  const tx0=TEMPLEX-camX;
  if(tx0<W+190){
   ctx.fillStyle='#f5f5f4';ctx.fillRect(tx0-6,2*T-14,178,12);
   ctx.beginPath();ctx.moveTo(tx0-14,2*T-14);ctx.lineTo(tx0+83,2*T-52);ctx.lineTo(tx0+180,2*T-14);ctx.closePath();ctx.fillStyle='#e7e5e4';ctx.fill();
   ctx.strokeStyle='#a8a29e';ctx.lineWidth=2;ctx.stroke();
   for(let i=0;i<4;i++){const cx=tx0+8+i*44;ctx.fillStyle='#fafaf9';ctx.fillRect(cx,2*T,20,6*T);ctx.fillStyle='#d6d3d1';ctx.fillRect(cx,2*T,4,6*T);ctx.fillRect(cx-3,2*T-2,26,6);ctx.fillRect(cx-3,8*T-8,26,8);}
  }
  for(const sk of skels){if(sk.dead)continue;const x=sk.x-camX,y=sk.y;if(x<-40||x>W+10)continue;
   ctx.fillStyle='rgba(0,0,0,0.20)';ctx.beginPath();ctx.ellipse(x+13,y+35,12,3.2,0,0,7);ctx.fill();
   ctx.fillStyle=sk.flash>0?'#fca5a5':'#f5f5f4';
   ctx.beginPath();ctx.arc(x+13,y+9,8,0,7);ctx.fill();
   ctx.fillRect(x+5,y+16,16,13);
   ctx.strokeStyle=sk.flash>0?'#fca5a5':'#e7e5e4';ctx.lineWidth=2.6;
   ctx.beginPath();ctx.moveTo(x+6,y+22);ctx.lineTo(x+20,y+22);ctx.moveTo(x+6,y+27);ctx.lineTo(x+20,y+27);ctx.stroke();
   ctx.beginPath();ctx.moveTo(x+8,y+29);ctx.lineTo(x+7,y+34);ctx.moveTo(x+18,y+29);ctx.lineTo(x+19,y+34);ctx.stroke();
   ctx.fillStyle='#111827';ctx.beginPath();ctx.arc(x+10,y+9,2.2,0,7);ctx.arc(x+16,y+9,2.2,0,7);ctx.fill();
   if(sk.hp===1){ctx.strokeStyle='#dc2626';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(x+6,y+3);ctx.lineTo(x+13,y+10);ctx.stroke();}
  }
  if(!(invT>0&&Math.floor(tNow/90)%2===0)){
   const x=p.x-camX,y=p.y;
   ctx.fillStyle='rgba(0,0,0,0.20)';ctx.beginPath();ctx.ellipse(x+14,y+37,13,3.4,0,0,7);ctx.fill();
   ctx.fillStyle='#fcd9b8';ctx.beginPath();ctx.arc(x+14,y+8,8,0,7);ctx.fill();
   ctx.fillStyle='#7c2d12';ctx.beginPath();ctx.arc(x+14,y+5,8,Math.PI*1.05,Math.PI*1.95);ctx.fill();
   ctx.fillStyle='#f8fafc';ctx.fillRect(x+4,y+15,20,13);
   ctx.fillStyle='#0d9488';ctx.fillRect(x+4,y+15,20,5);
   ctx.fillStyle='#fcd9b8';ctx.fillRect(x+5,y+27,6,7);ctx.fillRect(x+17,y+27,6,7);
   ctx.fillStyle='#b45309';ctx.fillRect(x+2,y+33,10,3.4);ctx.fillRect(x+16,y+33,10,3.4);
   ctx.strokeStyle='#d6d3d1';ctx.lineWidth=3.4;ctx.lineCap='round';
   const sx=x+14+(p.face>0?13:-13),sy=y+18;
   if(atkT>0){ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx+p.face*30,sy-10+(200-atkT)/200*22);ctx.stroke();}
   else{ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx+p.face*7,sy+13);ctx.stroke();}
   ctx.lineCap='butt';
  }
  if(state!=='play')panel(state==='start'?'🏛️ Hero of Olympus':state==='win'?'🏆 Temple Reached!':'💔 Game Over',
   state==='start'?'Cut down the skeletons and reach the temple!':state==='win'?'The gods applaud you! Final score: '+score:'Final score: '+score+'  •  Laurels: '+laurels,
   state==='start'?'▶ Tap to Start':'↻ Tap to Play Again');
 }
 function panel(l1,l2,l3){ctx.fillStyle='rgba(15,23,42,0.72)';ctx.fillRect(0,0,W,H);ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font='900 26px sans-serif';ctx.fillText(l1,W/2,166);ctx.font='700 15px sans-serif';ctx.fillText(l2,W/2,202);ctx.fillStyle='#facc15';ctx.font='900 20px sans-serif';ctx.fillText(l3,W/2,256);ctx.textAlign='left';}
 function loop(ts){
  raf=requestAnimationFrame(loop);
  const dt=lastT?Math.min(50,ts-lastT):16;lastT=ts;tNow=ts;
  if(!paused&&state==='play')step(dt);
  draw();
 }
 const kd=e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.target.isContentEditable)return;const k=e.key.toLowerCase();
  if(k==='arrowleft'||k==='a'){keys.l=true;e.preventDefault();}
  if(k==='arrowright'||k==='d'){keys.r=true;e.preventDefault();}
  if(k==='arrowup'||k==='w'||k===' '){keys.j=true;e.preventDefault();}
  if(k==='j'||k==='x')attack();};
 const ku=e=>{const k=e.key.toLowerCase();
  if(k==='arrowleft'||k==='a')keys.l=false;
  if(k==='arrowright'||k==='d')keys.r=false;
  if(k==='arrowup'||k==='w'||k===' ')keys.j=false;};
 document.addEventListener('keydown',kd);document.addEventListener('keyup',ku);
 function hold(id,prop){const b=stage.querySelector(id);const on=e=>{e.preventDefault();keys[prop]=true;};const off=e=>{e.preventDefault();keys[prop]=false;};
  b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointerleave',off);b.addEventListener('pointercancel',off);}
 hold('#olL','l');hold('#olR','r');hold('#olJ','j');
 stage.querySelector('#olA').addEventListener('pointerdown',e=>{e.preventDefault();attack();});
 const tap=()=>{if(state==='start'){reset();blip(520);}else if(state!=='play'&&tNow-overAt>700)reset();};
 cv.addEventListener('pointerdown',tap);
 p={x:1.2*T,y:7*T-36,w:28,h:36,vx:0,vy:0,face:1,ground:false,seg:0};
 skels=[6,17,22,33,40,48].map(c=>({x:c*T+5,y:8*T-34,w:26,h:34,dir:1,hp:2,seg:segIdx(c*T),dead:false,flash:0}));
 score=0;laurels=0;hearts=3;upd();
 raf=requestAnimationFrame(loop);
 cleanup=()=>{cancelAnimationFrame(raf);document.removeEventListener('keydown',kd);document.removeEventListener('keyup',ku);cv.removeEventListener('pointerdown',tap);};
}
/* BUBBLE POP MANIA */
function engBubbleMania(g){
 setStage(`${hud(['Score: <b id="bpScore">0</b>','Level: <b id="bpLevel">1</b>','Drop in: <b id="bpDrop">8</b> shots'])}<canvas id="bpcv" width="400" height="520" style="touch-action:none"></canvas><p class="help">${g.help}</p>`);
 const cv=stage.querySelector('#bpcv'),ctx=cv.getContext('2d');
 const _lw=cv.width,_lh=cv.height,HDS=Math.min(3,1280/Math.max(_lw,_lh));cv.style.width=_lw+'px';cv.width=Math.round(_lw*HDS);cv.height=Math.round(_lh*HDS);ctx.setTransform(HDS,0,0,HDS,0,0);
 const W=400,H=520,R=19,ROWH=33,TOP0=30,DEADY=448;
 const BCOLS=['#ef4444','#3b82f6','#22c55e','#facc15','#a855f7','#f97316'];
 const bgGr=ctx.createLinearGradient(0,0,0,H);bgGr.addColorStop(0,'#312e81');bgGr.addColorStop(0.55,'#4c1d95');bgGr.addColorStop(1,'#581c87');
 function shade(hex,f){const n=parseInt(hex.slice(1),16);let r=(n>>16)&255,g2=(n>>8)&255,b=n&255;if(f<1){r=Math.round(r*f);g2=Math.round(g2*f);b=Math.round(b*f);}else{r=Math.round(r+(255-r)*(f-1));g2=Math.round(g2+(255-g2)*(f-1));b=Math.round(b+(255-b)*(f-1));}return 'rgb('+r+','+g2+','+b+')';}
 const bspr=BCOLS.map(col=>{const d=Math.ceil(2*R*HDS)+6,s=document.createElement('canvas');s.width=d;s.height=d;const b2=s.getContext('2d');const cx=d/2,cy=d/2,rr=R*HDS-1.5;const rg=b2.createRadialGradient(cx-rr*0.38,cy-rr*0.42,rr*0.12,cx,cy,rr);rg.addColorStop(0,shade(col,1.75));rg.addColorStop(0.38,col);rg.addColorStop(1,shade(col,0.55));b2.beginPath();b2.arc(cx,cy,rr,0,7);b2.fillStyle=rg;b2.fill();b2.lineWidth=2*HDS;b2.strokeStyle='rgba(0,0,0,0.22)';b2.stroke();b2.beginPath();b2.ellipse(cx-rr*0.34,cy-rr*0.42,rr*0.30,rr*0.17,-0.6,0,7);b2.fillStyle='rgba(255,255,255,0.75)';b2.fill();b2.beginPath();b2.arc(cx-rr*0.42,cy-rr*0.55,rr*0.09,0,7);b2.fillStyle='rgba(255,255,255,0.9)';b2.fill();return s;});
 const bsprL=bspr[0].width/HDS;
 let grid,shot,fx,score,level,nColors,shotsLeft,state='start',raf=0,lastT=0,tNow=0,overAt=0,angle=0,curC,nextC,clearT=0;
 const keys={l:false,r:false};
 let AC=null;
 function blip(f){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const o=AC.createOscillator(),gn=AC.createGain();o.type='square';o.frequency.value=f;gn.gain.setValueAtTime(0.04,AC.currentTime);gn.gain.exponentialRampToValueAtTime(0.0001,AC.currentTime+0.08);o.connect(gn);gn.connect(AC.destination);o.start();o.stop(AC.currentTime+0.09);}catch(e){}}
 function colsIn(off){return off?9:10;}
 function cellXY(r,c){const row=grid[r];return {x:R+c*2*R+(row.off?R:0),y:TOP0+r*ROWH+R};}
 function upd(){stage.querySelector('#bpScore').textContent=score;stage.querySelector('#bpLevel').textContent=level;stage.querySelector('#bpDrop').textContent=shotsLeft;}
 function presentColors(){const s=new Set();for(const row of grid)for(const v of row.cells)if(v>=0)s.add(v);return [...s];}
 function pickColor(){const p=presentColors();if(!p.length)return Math.floor(Math.random()*nColors);return p[Math.floor(Math.random()*p.length)];}
 function makeRow(off){const n=colsIn(off),cells=[];for(let i=0;i<n;i++)cells.push(Math.floor(Math.random()*nColors));return {off,cells};}
 function setup(keepScore){
  nColors=Math.min(6,3+level);
  grid=[];let off=0;
  for(let r=0;r<5;r++){grid.push(makeRow(off));off=1-off;}
  fx=[];shot=null;shotsLeft=8;
  if(!keepScore)score=0;
  curC=pickColor();nextC=pickColor();
  upd();
 }
 function reset(){level=1;setup(false);state='play';}
 function neighbors(r,c){
  const out=[];const row=grid[r];if(!row)return out;
  out.push([r,c-1],[r,c+1]);
  for(const dr of [-1,1]){const nr=r+dr;if(nr<0||nr>=grid.length)continue;const nrow=grid[nr];
   if(nrow.off===row.off)continue;
   if(row.off===0){out.push([nr,c-1],[nr,c]);}
   else{out.push([nr,c],[nr,c+1]);}}
  return out.filter(([nr,nc])=>nr>=0&&nr<grid.length&&nc>=0&&nc<grid[nr].cells.length);
 }
 function groupAt(r,c){
  const col=grid[r].cells[c];if(col<0)return [];
  const seen=new Set([r+','+c]),stack=[[r,c]],out=[];
  while(stack.length){const [cr,cc]=stack.pop();out.push([cr,cc]);
   for(const [nr,nc] of neighbors(cr,cc)){const k=nr+','+nc;
    if(!seen.has(k)&&grid[nr].cells[nc]===col){seen.add(k);stack.push([nr,nc]);}}}
  return out;
 }
 function dropFloating(){
  const reach=new Set(),stack=[];
  grid[0].cells.forEach((v,c)=>{if(v>=0){reach.add('0,'+c);stack.push([0,c]);}});
  while(stack.length){const [cr,cc]=stack.pop();
   for(const [nr,nc] of neighbors(cr,cc)){const k=nr+','+nc;
    if(!reach.has(k)&&grid[nr].cells[nc]>=0){reach.add(k);stack.push([nr,nc]);}}}
  let dropped=0;
  for(let r=0;r<grid.length;r++)for(let c=0;c<grid[r].cells.length;c++){
   if(grid[r].cells[c]>=0&&!reach.has(r+','+c)){const p=cellXY(r,c);fx.push({x:p.x,y:p.y,vy:60,col:grid[r].cells[c],age:0,life:600,fall:true});grid[r].cells[c]=-1;dropped++;}}
  return dropped;
 }
 function checkEnd(){
  for(let r=0;r<grid.length;r++)for(let c=0;c<grid[r].cells.length;c++){
   if(grid[r].cells[c]>=0&&TOP0+r*ROWH+2*R>DEADY+6){state='over';overAt=tNow;return true;}}
  if(presentColors().length===0){score+=500;level++;state='clear';clearT=tNow;upd();return true;}
  return false;
 }
 function attach(bx,by){
  if(grid.length&&grid[grid.length-1].cells.some(v=>v>=0)){
   const off=1-grid[grid.length-1].off;grid.push({off,cells:Array(colsIn(off)).fill(-1)});
  }
  let best=null,bd=1e9;
  for(let r=0;r<grid.length;r++)for(let c=0;c<grid[r].cells.length;c++){
   if(grid[r].cells[c]>=0)continue;
   let ok=r===0;
   if(!ok)for(const [nr,nc] of neighbors(r,c))if(grid[nr].cells[nc]>=0){ok=true;break;}
   if(!ok)continue;
   const p=cellXY(r,c),d=(p.x-bx)*(p.x-bx)+(p.y-by)*(p.y-by);
   if(d<bd){bd=d;best=[r,c];}
  }
  if(!best){state='over';overAt=tNow;shot=null;return;}
  const [r,c]=best;const col=shot.col;grid[r].cells[c]=col;shot=null;
  const grp=groupAt(r,c);
  if(grp.length>=3){
   for(const [gr,gc] of grp){const p=cellXY(gr,gc);fx.push({x:p.x,y:p.y,vy:-24,col,age:0,life:380,fall:false});grid[gr].cells[gc]=-1;}
   score+=grp.length*10;blip(760);
   const dr=dropFloating();if(dr){score+=dr*20;blip(520);}
  }else blip(240);
  shotsLeft--;
  if(shotsLeft<=0){
   shotsLeft=8;
   const off=grid.length?1-grid[0].off:0;
   grid.unshift(makeRow(off));
  }
  upd();
  checkEnd();
 }
 function shoot(){
  if(state!=='play'||shot)return;
  shot={x:200,y:478,vx:Math.sin(angle)*540,vy:-Math.cos(angle)*540,col:curC};
  curC=nextC;nextC=pickColor();blip(420);
 }
 function step(dt){
  if(state==='clear'){if(tNow-clearT>400&&keys.shootReq){keys.shootReq=false;setup(true);state='play';}return;}
  if(keys.l)angle=Math.max(-1.12,angle-dt*0.0022);
  if(keys.r)angle=Math.min(1.12,angle+dt*0.0022);
  if(keys.shootReq){keys.shootReq=false;shoot();}
  if(shot){
   const s=dt/1000;let nx=shot.x+shot.vx*s,ny=shot.y+shot.vy*s;
   if(nx<R){nx=R;shot.vx=Math.abs(shot.vx);}
   if(nx>W-R){nx=W-R;shot.vx=-Math.abs(shot.vx);}
   shot.x=nx;shot.y=ny;
   let hit=ny<=TOP0+R;
   if(!hit)outer:
    for(let r=0;r<grid.length;r++)for(let c=0;c<grid[r].cells.length;c++){
     if(grid[r].cells[c]<0)continue;const p=cellXY(r,c);
     if((p.x-shot.x)*(p.x-shot.x)+(p.y-shot.y)*(p.y-shot.y)<(2*R-3)*(2*R-3)){hit=true;break outer;}}
   if(hit)attach(shot.x,shot.y);
  }
  for(let i=fx.length-1;i>=0;i--){const p=fx[i];p.age+=dt;if(p.fall)p.y+=p.vy*dt/1000,p.vy+=500*dt/1000;if(p.age>=p.life)fx.splice(i,1);}
 }
 function drawBubble(x,y,col,big){
  ctx.drawImage(bspr[col],x-bsprL/2,y-bsprL/2,bsprL,bsprL);
 }
 function draw(){
  ctx.fillStyle=bgGr;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#f8fafc';ctx.fillRect(0,TOP0-8,W,5);
  ctx.strokeStyle='#ef4444';ctx.lineWidth=2;ctx.setLineDash([8,6]);ctx.beginPath();ctx.moveTo(0,DEADY);ctx.lineTo(W,DEADY);ctx.stroke();ctx.setLineDash([]);
  for(let r=0;r<grid.length;r++)for(let c=0;c<grid[r].cells.length;c++){const v=grid[r].cells[c];if(v<0)continue;const p=cellXY(r,c);drawBubble(p.x,p.y,v);}
  for(const p of fx){ctx.globalAlpha=Math.max(0,1-p.age/p.life);drawBubble(p.x,p.y,p.col);ctx.globalAlpha=1;}
  if(shot)drawBubble(shot.x,shot.y,shot.col);
  // cannon
  ctx.save();ctx.translate(200,494);
  ctx.fillStyle='#475569';ctx.fillRect(-30,2,60,16);
  ctx.rotate(angle);
  const cg=ctx.createLinearGradient(-7,0,7,0);cg.addColorStop(0,'#64748b');cg.addColorStop(0.5,'#e2e8f0');cg.addColorStop(1,'#64748b');ctx.fillStyle=cg;ctx.fillRect(-7,-34,14,34);
  ctx.fillStyle='#64748b';ctx.fillRect(-9,-36,18,8);
  ctx.restore();
  ctx.fillStyle='#334155';ctx.beginPath();ctx.arc(200,494,15,0,7);ctx.fill();
  if(state==='play'&&!shot){
   ctx.save();ctx.translate(200,478);ctx.rotate(angle);ctx.translate(0,-16);drawBubble(0,0,curC);ctx.restore();
   ctx.strokeStyle='rgba(255,255,255,0.5)';ctx.lineWidth=2;ctx.setLineDash([3,9]);
   ctx.beginPath();let gx=200,gy=478,dxx=Math.sin(angle),dyy=-Math.cos(angle);
   ctx.moveTo(gx,gy);gx+=dxx*86;gy+=dyy*86;ctx.lineTo(gx,gy);ctx.stroke();ctx.setLineDash([]);
  }
  ctx.fillStyle='rgba(255,255,255,0.85)';ctx.font='700 12px sans-serif';ctx.fillText('NEXT',336,478);
  drawBubble(356,500,nextC);
  if(state==='start')panel('🫧 Bubble Pop Mania','Match 3+ bubbles of a colour to pop them!','▶ Tap to Start');
  else if(state==='over')panel('💔 Game Over','The bubbles crossed the line! Score: '+score,'↻ Tap to Play Again');
  else if(state==='clear')panel('🎉 Level '+ (level-1) +' Clear!','Bonus +500! Score: '+score,'▶ Tap for Level '+level);
 }
 function panel(l1,l2,l3){ctx.fillStyle='rgba(15,23,42,0.74)';ctx.fillRect(0,0,W,H);ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font='900 26px sans-serif';ctx.fillText(l1,W/2,216);ctx.font='700 15px sans-serif';ctx.fillText(l2,W/2,252);ctx.fillStyle='#facc15';ctx.font='900 20px sans-serif';ctx.fillText(l3,W/2,306);ctx.textAlign='left';}
 function loop(ts){
  raf=requestAnimationFrame(loop);
  const dt=lastT?Math.min(50,ts-lastT):16;lastT=ts;tNow=ts;
  if(!paused&&state==='play')step(dt);
  else if(!paused&&state==='clear')step(dt);
  draw();
 }
 function aimAt(e){const r=cv.getBoundingClientRect();const x=(e.clientX-r.left)*(W/r.width),y=(e.clientY-r.top)*(H/r.height);
  angle=Math.max(-1.12,Math.min(1.12,Math.atan2(x-200,-(y-478))));}
 const pd=e=>{e.preventDefault();
  if(state==='start'){reset();blip(520);return;}
  if(state==='over'){if(tNow-overAt>700)reset();return;}
  if(state==='clear'){keys.shootReq=true;return;}
  aimAt(e);keys.shootReq=true;};
 const pm=e=>{if(state==='play')aimAt(e);};
 cv.addEventListener('pointerdown',pd);cv.addEventListener('pointermove',pm);
 const kd=e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.target.isContentEditable)return;const k=e.key.toLowerCase();
  if(k==='arrowleft'||k==='a'){keys.l=true;e.preventDefault();}
  if(k==='arrowright'||k==='d'){keys.r=true;e.preventDefault();}
  if(k===' '||k==='arrowup'){keys.shootReq=true;e.preventDefault();}};
 const ku=e=>{const k=e.key.toLowerCase();
  if(k==='arrowleft'||k==='a')keys.l=false;if(k==='arrowright'||k==='d')keys.r=false;};
 document.addEventListener('keydown',kd);document.addEventListener('keyup',ku);
 level=1;setup(false);state='start';
 raf=requestAnimationFrame(loop);
 cleanup=()=>{cancelAnimationFrame(raf);document.removeEventListener('keydown',kd);document.removeEventListener('keyup',ku);cv.removeEventListener('pointerdown',pd);cv.removeEventListener('pointermove',pm);};
}
function initGeneric(id){const g=GAMES.find(x=>x.id===id);if(!g)return;const E={target:engTarget,catch:engCatch,dodge:engDodge,race:engRace,shooter:engShooter,pong:engPong,jump:engJump,timing:engTiming,reaction:engReaction,quiz:engQuiz,simon:engSimon,memgrid:engMemgrid,anagram:engAnagram,hangman:engHangman,typing:engTyping,numguess:engNumguess,rps:engRPS,dice:engDice,hl:engHL,connect4:engConnect4,tttx:engTTTX,reversi:engReversi,lights:engLights,sliding:engSliding,hanoi:engHanoi,sudoku:engSudoku,flood:engFlood,maze:engMaze,snake2:engSnake2,flappy2:engFlappy2,breakout2:engBreakout2,tiles:engTiles,stroop:engStroop,reflex:engReflex,odd:engOdd,pop:engPop,stack:engStack,penalty:engPenalty,coin:engCoin,war:engWar,blackjack:engBlackjack,wordle:engWordle,seq:engSeq,clicker:engClicker,mosquito:engMosquito,chappal:engChappal,ballmerge:engBallMerge,blockcraft:engBlockCraft,pip:engPip,bombmaze:engBombMaze,muncher:engMuncher,olympus:engOlympus,bubblemania:engBubbleMania}[g.eng];if(E)E(g);}
function rand(a){return a[Math.floor(Math.random()*a.length)];}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}

function engTarget(g){const c=g.cfg||{};const secs=c.secs||30,size=c.size||9;let score=0,time=secs,cur=-1,t1,t2,over=false;
 setStage(`${hud(['Score: <b id="tSc">0</b>','Time: <b id="tTm">'+secs+'</b>s'])}<div style="display:grid;grid-template-columns:repeat(3,84px);gap:10px">${Array.from({length:size},(_,i)=>`<button data-i="${i}" style="height:84px;border-radius:14px;border:0;font-size:38px;background:#1e293b;cursor:pointer;color:#fff"></button>`).join('')}</div><p class="help">${g.help}</p>`);
 const btns=[...stage.querySelectorAll('button[data-i]')];
 function spawn(){btns.forEach(b=>{b.textContent='';b.style.background='#1e293b';});cur=Math.floor(Math.random()*size);const bad=c.bad&&Math.random()<0.22;btns[cur].textContent=bad?c.bad:c.icon;btns[cur].dataset.bad=bad?'1':'';btns[cur].style.background=bad?'#7f1d1d':'#334155';}
 btns.forEach(b=>b.onclick=()=>{if(paused||over||+b.dataset.i!==cur)return;if(b.dataset.bad){score=Math.max(0,score-2);}else{score+=(c.pts||1);}stage.querySelector('#tSc').textContent=score;spawn();});
 spawn();
 t1=setInterval(()=>{if(paused||over)return;spawn();},c.speed||800);
 t2=setInterval(()=>{if(paused||over)return;time--;stage.querySelector('#tTm').textContent=time;if(time<=0){over=true;clearInterval(t1);clearInterval(t2);alertInStage('Time up! Final score: '+score+' — press Restart to play again.');}},1000);
 cleanup=()=>{clearInterval(t1);clearInterval(t2);};}
function engCatch(g){const c=g.cfg||{};setStage(`${hud(['Score: <b id="cSc">0</b>','Lives: <b id="cLv">3</b>'])}<canvas width="400" height="440"></canvas><p class="help">${g.help}</p><div class="touch"><button data-m="l">←</button><button data-m="r">→</button></div>`);
 const cv=stage.querySelector('canvas'),ctx=cv.getContext('2d');let px=170,items=[],score=0,lives=3,raf,frame=0,over=false;
 const _lw=cv.width,_lh=cv.height,HDS=Math.min(3,1280/Math.max(_lw,_lh));cv.style.width=_lw+'px';cv.width=Math.round(_lw*HDS);cv.height=Math.round(_lh*HDS);ctx.setTransform(HDS,0,0,HDS,0,0);
 function loop(){ctx.fillStyle=c.bg||'#0f172a';ctx.fillRect(0,0,400,440);ctx.font='34px serif';ctx.fillText(c.basket||'🧺',px,428);
  if(!paused&&!over){frame++;if(frame%(c.rate||55)===0){const bad=c.bad&&Math.random()<0.2;items.push({x:20+Math.random()*350,y:-20,bad,sp:(c.speed||2.4)+Math.random()*1.4});}
   items.forEach(it=>{it.y+=it.sp;ctx.fillText(it.bad?c.bad:c.icon,it.x,it.y);});
   items=items.filter(it=>{if(it.y>400&&it.y<440&&Math.abs(it.x-px)<46){if(it.bad){lives--;}else{score+=(c.pts||1);}stage.querySelector('#cSc').textContent=score;stage.querySelector('#cLv').textContent=lives;if(lives<=0){over=true;alertInStage('Game over! Score: '+score+' — press Restart.');}return false;}if(it.y>448){if(!it.bad){lives--;stage.querySelector('#cLv').textContent=lives;if(lives<=0){over=true;alertInStage('Game over! Score: '+score+' — press Restart.');}}return false;}return true;});}
  raf=requestAnimationFrame(loop);}
 const mv=e=>{const r=cv.getBoundingClientRect();const x=(e.touches?e.touches[0].clientX:e.clientX)-r.left;px=Math.max(0,Math.min(360,x*(400/r.width)-20));};
 cv.addEventListener('mousemove',mv);cv.addEventListener('touchmove',mv,{passive:true});
 const kd=e=>{if(e.key==='ArrowLeft')px=Math.max(0,px-26);if(e.key==='ArrowRight')px=Math.min(360,px+26);};document.addEventListener('keydown',kd);
 stage.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{px=b.dataset.m==='l'?Math.max(0,px-40):Math.min(360,px+40);});
 loop();cleanup=()=>{cancelAnimationFrame(raf);document.removeEventListener('keydown',kd);};}
function engDodge(g){const c=g.cfg||{};setStage(`${hud(['Score: <b id="dSc">0</b>'])}<canvas width="400" height="440"></canvas><p class="help">${g.help}</p><div class="touch"><button data-m="l">←</button><button data-m="u">↑</button><button data-m="d">↓</button><button data-m="r">→</button></div>`);
 const cv=stage.querySelector('canvas'),ctx=cv.getContext('2d');let px=185,py=380,obs=[],score=0,raf,frame=0,over=false;
 const _lw=cv.width,_lh=cv.height,HDS=Math.min(3,1280/Math.max(_lw,_lh));cv.style.width=_lw+'px';cv.width=Math.round(_lw*HDS);cv.height=Math.round(_lh*HDS);ctx.setTransform(HDS,0,0,HDS,0,0);
 function loop(){ctx.fillStyle=c.bg||'#020617';ctx.fillRect(0,0,400,440);ctx.font='32px serif';ctx.fillText(c.icon,px,py+30);
  if(!paused&&!over){frame++;score=Math.floor(frame/10);stage.querySelector('#dSc').textContent=score;if(frame%(c.rate||38)===0)obs.push({x:Math.random()*360,y:-30,sp:(c.speed||3)+Math.random()*2});
   obs.forEach(o=>{o.y+=o.sp;ctx.fillText(c.obs,o.x,o.y+26);if(Math.abs(o.x-px)<30&&Math.abs(o.y-py)<30){over=true;alertInStage('Crash! Score: '+score+' — press Restart.');}});
   obs=obs.filter(o=>o.y<450);}
  raf=requestAnimationFrame(loop);}
 const kd=e=>{const k=e.key;if(k==='ArrowLeft')px=Math.max(0,px-24);if(k==='ArrowRight')px=Math.min(365,px+24);if(k==='ArrowUp')py=Math.max(0,py-24);if(k==='ArrowDown')py=Math.min(405,py+24);if(k.startsWith('Arrow'))e.preventDefault();};document.addEventListener('keydown',kd);
 stage.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const m=b.dataset.m;if(m==='l')px=Math.max(0,px-34);if(m==='r')px=Math.min(365,px+34);if(m==='u')py=Math.max(0,py-34);if(m==='d')py=Math.min(405,py+34);});
 loop();cleanup=()=>{cancelAnimationFrame(raf);document.removeEventListener('keydown',kd);};}
function engRace(g){const c=g.cfg||{};setStage(`${hud(['Distance: <b id="rSc">0</b>m'])}<canvas width="360" height="460"></canvas><p class="help">${g.help}</p><div class="touch"><button data-m="l">←</button><button data-m="r">→</button></div>`);
 const cv=stage.querySelector('canvas'),ctx=cv.getContext('2d');let lane=1,obs=[],dist=0,raf,frame=0,over=false;const LX=[50,155,260];
 const _lw=cv.width,_lh=cv.height,HDS=Math.min(3,1280/Math.max(_lw,_lh));cv.style.width=_lw+'px';cv.width=Math.round(_lw*HDS);cv.height=Math.round(_lh*HDS);ctx.setTransform(HDS,0,0,HDS,0,0);
 function loop(){ctx.fillStyle='#1f2937';ctx.fillRect(0,0,360,460);ctx.strokeStyle='#facc15';ctx.setLineDash([24,18]);ctx.lineDashOffset=frame*4;[120,240].forEach(x=>{ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,460);ctx.stroke();});ctx.setLineDash([]);
  ctx.font='40px serif';ctx.fillText(c.icon,LX[lane],420);
  if(!paused&&!over){frame++;dist+=c.speed||3;stage.querySelector('#rSc').textContent=Math.floor(dist);
   if(frame%(c.rate||52)===0)obs.push({lane:Math.floor(Math.random()*3),y:-50});
   obs.forEach(o=>{o.y+=c.speed||3;ctx.fillText(c.obs,LX[o.lane],o.y+40);if(o.lane===lane&&o.y>340&&o.y<420){over=true;alertInStage('Crash! You covered '+Math.floor(dist)+'m — press Restart.');}});
   obs=obs.filter(o=>o.y<480);}
  raf=requestAnimationFrame(loop);}
 const kd=e=>{if(e.key==='ArrowLeft'){lane=Math.max(0,lane-1);e.preventDefault();}if(e.key==='ArrowRight'){lane=Math.min(2,lane+1);e.preventDefault();}};document.addEventListener('keydown',kd);
 cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect();lane=(e.clientX-r.left)<r.width/2?Math.max(0,lane-1):Math.min(2,lane+1);});
 stage.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{lane=b.dataset.m==='l'?Math.max(0,lane-1):Math.min(2,lane+1);});
 loop();cleanup=()=>{cancelAnimationFrame(raf);document.removeEventListener('keydown',kd);};}
function engShooter(g){setStage(`${hud(['Score: <b id="shSc">0</b>','Hull: <b id="shLv">3</b>'])}<canvas width="400" height="440"></canvas><p class="help">${g.help}</p><div class="touch"><button data-m="l">←</button><button data-m="f">🔥</button><button data-m="r">→</button></div>`);
 const cv=stage.querySelector('canvas'),ctx=cv.getContext('2d');let px=180,shots=[],foes=[],score=0,lives=3,raf,frame=0,over=false;
 const _lw=cv.width,_lh=cv.height,HDS=Math.min(3,1280/Math.max(_lw,_lh));cv.style.width=_lw+'px';cv.width=Math.round(_lw*HDS);cv.height=Math.round(_lh*HDS);ctx.setTransform(HDS,0,0,HDS,0,0);
 function fire(){if(!over)shots.push({x:px+14,y:370});}
 function loop(){ctx.fillStyle='#020617';ctx.fillRect(0,0,400,440);ctx.font='32px serif';ctx.fillText('🚀',px,412);
  if(!paused&&!over){frame++;if(frame%55===0)foes.push({x:Math.random()*360,y:-30});
   shots.forEach(s=>{s.y-=7;ctx.fillStyle='#facc15';ctx.fillRect(s.x,s.y,4,12);});
   foes.forEach(f=>{f.y+=1.7;ctx.fillText('👾',f.x,f.y+28);if(f.y>390){lives--;stage.querySelector('#shLv').textContent=lives;f.y=9999;if(lives<=0){over=true;alertInStage('Ship destroyed! Score: '+score+' — press Restart.');}}});
   shots=shots.filter(s=>s.y>-14);foes=foes.filter(f=>f.y<450);
   shots.forEach(s=>{foes.forEach(f=>{if(Math.abs(s.x-f.x-12)<24&&Math.abs(s.y-f.y-12)<24){f.y=9999;s.y=-99;score+=10;stage.querySelector('#shSc').textContent=score;}});});
   foes=foes.filter(f=>f.y<450);}
  raf=requestAnimationFrame(loop);}
 const kd=e=>{if(e.key==='ArrowLeft')px=Math.max(0,px-22);if(e.key==='ArrowRight')px=Math.min(360,px+22);if(e.key===' '){e.preventDefault();fire();}};document.addEventListener('keydown',kd);
 cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect();px=Math.max(0,Math.min(360,(e.clientX-r.left)*(400/r.width)-18));fire();});
 stage.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const m=b.dataset.m;if(m==='l')px=Math.max(0,px-34);if(m==='r')px=Math.min(360,px+34);if(m==='f')fire();});
 loop();cleanup=()=>{cancelAnimationFrame(raf);document.removeEventListener('keydown',kd);};}
function engPong(g){setStage(`${hud(['You: <b id="pYou">0</b>','CPU: <b id="pCpu">0</b>'])}<canvas width="440" height="320"></canvas><p class="help">${g.help}</p>`);
 const cv=stage.querySelector('canvas'),ctx=cv.getContext('2d');let py=120,cy=120,bx=220,by=160,dx=3.4,dy=2.6,you=0,cpu=0,raf;
 const _lw=cv.width,_lh=cv.height,HDS=Math.min(3,1280/Math.max(_lw,_lh));cv.style.width=_lw+'px';cv.width=Math.round(_lw*HDS);cv.height=Math.round(_lh*HDS);ctx.setTransform(HDS,0,0,HDS,0,0);
 function loop(){ctx.fillStyle='#0f172a';ctx.fillRect(0,0,440,320);ctx.fillStyle='#fff';ctx.fillRect(8,py,10,64);ctx.fillRect(422,cy,10,64);ctx.beginPath();ctx.arc(bx,by,8,0,7);ctx.fill();
  if(!paused){cy+=Math.max(-3.1,Math.min(3.1,(by-32)-cy));bx+=dx;by+=dy;if(by<8||by>312)dy*=-1;
   if(bx<26&&by>py&&by<py+64){dx=Math.abs(dx)*1.03;} if(bx>414&&by>cy&&by<cy+64){dx=-Math.abs(dx)*1.03;}
   if(bx<-10){cpu++;stage.querySelector('#pCpu').textContent=cpu;bx=220;by=160;dx=3.4;} if(bx>450){you++;stage.querySelector('#pYou').textContent=you;bx=220;by=160;dx=-3.4;if(you>=7)alertInStage('You win the match 7 points! Press Restart for a rematch.');}}
  raf=requestAnimationFrame(loop);}
 const mv=e=>{const r=cv.getBoundingClientRect();py=Math.max(0,Math.min(256,((e.touches?e.touches[0].clientY:e.clientY)-r.top)*(320/r.height)-32));};
 cv.addEventListener('mousemove',mv);cv.addEventListener('touchmove',mv,{passive:true});
 const kd=e=>{if(e.key==='ArrowUp'){py=Math.max(0,py-20);e.preventDefault();}if(e.key==='ArrowDown'){py=Math.min(256,py+20);e.preventDefault();}};document.addEventListener('keydown',kd);
 loop();cleanup=()=>{cancelAnimationFrame(raf);document.removeEventListener('keydown',kd);};}
function engJump(g){const c=g.cfg||{};setStage(`${hud(['Score: <b id="jSc">0</b>'])}<canvas width="440" height="260"></canvas><button class="pbtn primary" id="jBtn">⤒ Jump</button><p class="help">${g.help}</p>`);
 const cv=stage.querySelector('canvas'),ctx=cv.getContext('2d');let y=196,vy=0,obs=[],score=0,raf,frame=0,over=false;const GY=196;
 const _lw=cv.width,_lh=cv.height,HDS=Math.min(3,1280/Math.max(_lw,_lh));cv.style.width=_lw+'px';cv.width=Math.round(_lw*HDS);cv.height=Math.round(_lh*HDS);ctx.setTransform(HDS,0,0,HDS,0,0);
 function loop(){ctx.fillStyle=c.bg||'#fef9c3';ctx.fillRect(0,0,440,260);ctx.fillStyle='#78716c';ctx.fillRect(0,232,440,28);ctx.font='36px serif';ctx.fillText(c.icon,50,y);
  if(!paused&&!over){vy+=(c.grav||0.75);y+=vy;if(y>=GY){y=GY;vy=0;}frame++;score=Math.floor(frame/12);stage.querySelector('#jSc').textContent=score;
   if(frame%(c.rate||105)===0)obs.push({x:450});
   obs.forEach(o=>{o.x-=(c.speed||4.4);ctx.fillText(c.obs,o.x,232);if(o.x>42&&o.x<88&&y>GY-26){over=true;alertInStage('Tripped! Score: '+score+' — press Restart.');}});
   obs=obs.filter(o=>o.x>-40);}
  raf=requestAnimationFrame(loop);}
 function jump(){if(y>=GY&&!over)vy=-(c.jump||13);}
 stage.querySelector('#jBtn').onclick=jump;cv.addEventListener('pointerdown',jump);
 const kd=e=>{if(e.key===' '||e.key==='ArrowUp'){e.preventDefault();jump();}};document.addEventListener('keydown',kd);
 loop();cleanup=()=>{cancelAnimationFrame(raf);document.removeEventListener('keydown',kd);};}

function engTiming(g){const c=g.cfg||{};const zone=c.zone||[42,58],rounds=c.rounds||5;let pos=0,dir=1,round=1,total=0,raf,locked=false;
 setStage(`${hud(['Round: <b id="tmR">1</b>/'+rounds,'Points: <b id="tmP">0</b>'])}<canvas width="440" height="150"></canvas><button class="pbtn primary" id="tmBtn">${c.btn||'⏺ Stop!'}</button><p class="help">${g.help}</p>`);
 const ctx=stage.querySelector('canvas').getContext('2d');
 const cv=stage.querySelector('canvas');
 const _lw=cv.width,_lh=cv.height,HDS=Math.min(3,1280/Math.max(_lw,_lh));cv.style.width=_lw+'px';cv.width=Math.round(_lw*HDS);cv.height=Math.round(_lh*HDS);ctx.setTransform(HDS,0,0,HDS,0,0);
 function draw(){ctx.fillStyle='#0f172a';ctx.fillRect(0,0,440,150);ctx.fillStyle='#14532d';ctx.fillRect(30+zone[0]*3.8,55,((zone[1]-zone[0])*3.8),40);ctx.fillStyle='#22c55e';ctx.font='bold 13px sans-serif';ctx.fillText(c.zoneLabel||'SWEET SPOT',30+zone[0]*3.8+4,48);ctx.fillStyle='#e2e8f0';ctx.fillRect(30,55,380,40);ctx.fillStyle='#14532d';ctx.fillRect(30+zone[0]*3.8,55,(zone[1]-zone[0])*3.8,40);ctx.fillStyle='#ef4444';ctx.fillRect(30+pos*3.8-3,42,6,66);ctx.font='30px serif';ctx.fillText(c.icon||'🎯',30+pos*3.8-14,135);}
 function loop(){if(!paused&&!locked){pos+=dir*(c.speed||1.1);if(pos>=100||pos<=0)dir*=-1;pos=Math.max(0,Math.min(100,pos));}draw();raf=requestAnimationFrame(loop);}
 stage.querySelector('#tmBtn').onclick=()=>{if(locked||paused)return;locked=true;let pts=0;const mid=(zone[0]+zone[1])/2;if(pos>=zone[0]&&pos<=zone[1])pts=Math.max(40,100-Math.round(Math.abs(pos-mid)*4));total+=pts;stage.querySelector('#tmP').textContent=total;alertInStage(pts?('Great timing! +'+pts+' points.'):'Missed the zone — 0 points.');
  setTimeout(()=>{if(round>=rounds){alertInStage('Finished! Total: '+total+' / '+(rounds*100)+' — press Restart to play again.');return;}round++;stage.querySelector('#tmR').textContent=round;locked=false;pos=0;},900);};
 loop();cleanup=()=>cancelAnimationFrame(raf);}
function engReaction(g){let state='wait',t0=0,tries=[];
 setStage(`${hud(['Best: <b id="rxB">—</b>','Tries: <b id="rxT">0</b>'])}<button id="rxPad" style="width:min(340px,90%);height:210px;border-radius:16px;border:0;font-size:21px;font-weight:900;background:#334155;color:#fff;cursor:pointer">Tap to start — wait for GREEN, then tap fast!</button><p class="help">${g.help}</p>`);
 const pad=stage.querySelector('#rxPad');let timer=null;
 pad.onclick=()=>{if(paused)return;
  if(state==='wait'){state='armed';pad.style.background='#b91c1c';pad.textContent='Wait for green…';timer=setTimeout(()=>{state='go';t0=performance.now();pad.style.background='#16a34a';pad.textContent='TAP!';},900+Math.random()*2600);}
  else if(state==='armed'){clearTimeout(timer);state='wait';pad.style.background='#334155';pad.textContent='Too soon! Tap to try again.';}
  else if(state==='go'){const ms=Math.round(performance.now()-t0);tries.push(ms);state='wait';pad.style.background='#334155';pad.textContent=ms+' ms — tap to go again';stage.querySelector('#rxT').textContent=tries.length;stage.querySelector('#rxB').textContent=Math.min(...tries)+' ms';}};
 cleanup=()=>{if(timer)clearTimeout(timer);};}
function engQuiz(g){const qs=shuffle(g.cfg.q).slice(0,10);let i=0,score=0;
 setStage(`${hud(['Question: <b id="qN">1</b>/'+qs.length,'Score: <b id="qS">0</b>'])}<div class="box" style="width:min(520px,100%);text-align:left"><h3 id="qQ" style="margin-top:0"></h3><div id="qOpts" style="display:grid;gap:8px"></div><p class="help" id="qMsg"></p></div>`);
 function show(){if(i>=qs.length){stage.querySelector('#qQ').textContent='Quiz complete!';stage.querySelector('#qOpts').innerHTML='';stage.querySelector('#qMsg').textContent='You scored '+score+' / '+qs.length+'. Press Restart to play again with shuffled questions.';return;}
  stage.querySelector('#qN').textContent=i+1;stage.querySelector('#qQ').textContent=qs[i][0];stage.querySelector('#qMsg').textContent='';
  stage.querySelector('#qOpts').innerHTML=qs[i][1].map((o,j)=>`<button class="pbtn" data-j="${j}" style="text-align:left">${o}</button>`).join('');
  stage.querySelectorAll('#qOpts button').forEach(b=>b.onclick=()=>{const j=+b.dataset.j;if(j===qs[i][2]){score++;stage.querySelector('#qS').textContent=score;stage.querySelector('#qMsg').textContent='✅ Correct!';}else{stage.querySelector('#qMsg').textContent='❌ Correct answer: '+qs[i][1][qs[i][2]];}setTimeout(()=>{i++;show();},850);});}
 show();cleanup=()=>{};}
function engSimon(g){const c=g.cfg||{};const pads=c.pads||['🟥','🟦','🟩','🟨'];let seq=[],idx=0,accept=false,round=0;
 setStage(`${hud(['Round: <b id="smR">0</b>'])}<div style="display:grid;grid-template-columns:repeat(${pads.length>4?3:2},84px);gap:10px">${pads.map((p,i)=>`<button data-i="${i}" style="height:84px;font-size:40px;border-radius:14px;border:0;background:#1e293b;cursor:pointer">${p}</button>`).join('')}</div><button class="pbtn primary" id="smGo">▶ Start</button><p class="help" id="smMsg">${g.help}</p>`);
 const btns=[...stage.querySelectorAll('button[data-i]')];let timers=[];
 function flash(i,on){btns[i].style.background=on?'#facc15':'#1e293b';}
 function playSeq(){accept=false;stage.querySelector('#smMsg').textContent='Watch the sequence…';seq.forEach((s,k)=>{timers.push(setTimeout(()=>flash(s,true),500+k*550));timers.push(setTimeout(()=>flash(s,false),850+k*550));});timers.push(setTimeout(()=>{accept=true;idx=0;stage.querySelector('#smMsg').textContent='Your turn — repeat it!';},600+seq.length*550));}
 stage.querySelector('#smGo').onclick=()=>{seq=[];round=0;next();};
 function next(){round++;stage.querySelector('#smR').textContent=round;seq.push(Math.floor(Math.random()*pads.length));playSeq();}
 btns.forEach(b=>b.onclick=()=>{if(!accept||paused)return;const i=+b.dataset.i;flash(i,true);setTimeout(()=>flash(i,false),180);
  if(i===seq[idx]){idx++;if(idx===seq.length){accept=false;stage.querySelector('#smMsg').textContent='✅ Round cleared!';timers.push(setTimeout(next,800));}}
  else{accept=false;stage.querySelector('#smMsg').textContent='❌ Wrong pad! You reached round '+round+'. Press Start to retry.';}});
 cleanup=()=>timers.forEach(clearTimeout);}
function engMemgrid(g){const c=g.cfg||{};const items=c.items;const cols=c.cols||4;let cards=shuffle([...items,...items]),done=0,moves=0,lock=false,first=null,ft=null;
 setStage(`${hud(['Moves: <b id="mgM">0</b>','Pairs: <b id="mgP">0</b>/'+items.length])}<div style="display:grid;grid-template-columns:repeat(${cols},64px);gap:9px">${cards.map((x,i)=>`<button data-i="${i}" style="height:64px;border-radius:12px;border:0;font-size:28px;background:#1e293b;color:#fff;cursor:pointer">?</button>`).join('')}</div><p class="help">${g.help}</p>`);
 stage.querySelectorAll('button[data-i]').forEach(btn=>btn.onclick=()=>{if(paused||lock||btn.dataset.done||btn.classList.contains('open'))return;const i=+btn.dataset.i;btn.textContent=cards[i];btn.classList.add('open');btn.style.background='#f8fafc';btn.style.color='#0f172a';
  if(first===null){first={i,btn};return;}moves++;stage.querySelector('#mgM').textContent=moves;
  if(cards[first.i]===cards[i]){first.btn.dataset.done='1';btn.dataset.done='1';first.btn.style.background='#0d9488';btn.style.background='#0d9488';first.btn.style.color='#fff';btn.style.color='#fff';done++;stage.querySelector('#mgP').textContent=done;first=null;if(done===items.length)alertInStage('🎉 All pairs found in '+moves+' moves! Press Restart.');}
  else{lock=true;const f=first;first=null;ft=setTimeout(()=>{[f.btn,btn].forEach(b=>{b.textContent='?';b.classList.remove('open');b.style.background='#1e293b';b.style.color='#fff';});lock=false;},620);}});
 cleanup=()=>{if(ft)clearTimeout(ft);};}
function engAnagram(g){const words=shuffle(g.cfg.words);let i=0,score=0;
 setStage(`${hud(['Word: <b id="anN">1</b>/'+words.length,'Score: <b id="anS">0</b>'])}<div style="font-size:40px;letter-spacing:8px;font-weight:900" id="anW"></div><div style="display:flex;gap:8px"><input id="anIn" placeholder="Your answer" style="padding:11px 14px;border-radius:10px;border:1.5px solid #334155;background:#0f172a;color:#fff;text-transform:uppercase"><button class="pbtn primary" id="anGo">Check</button></div><p class="help" id="anMsg">${g.help}</p>`);
 function show(){if(i>=words.length){stage.querySelector('#anMsg').textContent='Done! Score: '+score+' / '+words.length+'. Press Restart.';stage.querySelector('#anW').textContent='🏁';return;}
  let s=shuffle(words[i].split('')).join('');if(s===words[i])s=shuffle(words[i].split('')).join('');
  stage.querySelector('#anW').textContent=s;stage.querySelector('#anN').textContent=i+1;stage.querySelector('#anIn').value='';}
 stage.querySelector('#anGo').onclick=()=>{const v=stage.querySelector('#anIn').value.trim().toUpperCase();if(v===words[i]){score++;stage.querySelector('#anS').textContent=score;stage.querySelector('#anMsg').textContent='✅ Correct!';}else stage.querySelector('#anMsg').textContent='❌ It was '+words[i]+'.';i++;setTimeout(show,700);};
 show();cleanup=()=>{};}
function engHangman(g){const word=rand(g.cfg.words);let lives=6,guessed=new Set(),over=false;
 setStage(`${hud(['Lives: <b id="hmL">6</b>'])}<div id="hmW" style="font-size:34px;letter-spacing:10px;font-weight:900"></div><div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:480px">${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(l=>`<button class="pbtn" data-l="${l}" style="padding:8px 11px">${l}</button>`).join('')}</div><p class="help" id="hmMsg">${g.help}</p>`);
 function draw(){stage.querySelector('#hmW').textContent=word.split('').map(ch=>guessed.has(ch)?ch:'_').join('');stage.querySelector('#hmL').textContent=lives;
  if(word.split('').every(ch=>guessed.has(ch))){over=true;stage.querySelector('#hmMsg').textContent='🎉 You guessed "'+word+'"! Press Restart.';}
  else if(lives<=0){over=true;stage.querySelector('#hmMsg').textContent='❌ The word was "'+word+'". Press Restart.';}}
 stage.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{if(over||paused||b.disabled)return;const l=b.dataset.l;b.disabled=true;b.style.opacity='.35';guessed.add(l);if(!word.includes(l))lives--;draw();});
 draw();cleanup=()=>{};}
function engTyping(g){const texts=g.cfg.texts;const txt=rand(texts);let started=null;
 setStage(`${hud(['Time: <b id="tyT">0</b>s','WPM: <b id="tyW">0</b>'])}<div class="box" style="width:min(540px,100%)"><p style="font-size:18px;margin:0" id="tyTxt">${txt}</p></div><textarea id="tyIn" rows="3" placeholder="Start typing the sentence above…" style="width:min(540px,100%);padding:12px;border-radius:12px;border:1.5px solid #334155;background:#0f172a;color:#fff;font:inherit"></textarea><p class="help">${g.help}</p>`);
 const inp=stage.querySelector('#tyIn');let iv=null;
 inp.addEventListener('input',()=>{if(!started){started=Date.now();iv=setInterval(()=>{const s=Math.floor((Date.now()-started)/1000);stage.querySelector('#tyT').textContent=s;const words=inp.value.trim().split(/\s+/).filter(Boolean).length;stage.querySelector('#tyW').textContent=s>2?Math.round(words/(s/60)):0;},500);}
  if(inp.value.trim()===txt){clearInterval(iv);const s=Math.max(1,(Date.now()-started)/1000);alertInStage('✅ Perfect! '+Math.round(txt.split(' ').length/(s/60))+' WPM in '+Math.round(s)+'s. Press Restart for a new sentence.');}});
 cleanup=()=>{if(iv)clearInterval(iv);};}
function engNumguess(g){const target=1+Math.floor(Math.random()*100);let tries=0,over=false;
 setStage(`${hud(['Tries: <b id="ngT">0</b>','Range: 1–100'])}<div style="display:flex;gap:8px"><input id="ngIn" type="number" min="1" max="100" placeholder="Your guess" style="padding:11px 14px;border-radius:10px;border:1.5px solid #334155;background:#0f172a;color:#fff;width:150px"><button class="pbtn primary" id="ngGo">Guess</button></div><p class="help" id="ngMsg">${g.help}</p>`);
 stage.querySelector('#ngGo').onclick=()=>{if(over)return;const v=+stage.querySelector('#ngIn').value;if(!v||v<1||v>100){stage.querySelector('#ngMsg').textContent='Enter a number from 1 to 100.';return;}tries++;stage.querySelector('#ngT').textContent=tries;
  if(v===target){over=true;stage.querySelector('#ngMsg').textContent='🎉 Correct! The number was '+target+', found in '+tries+' tries. Press Restart.';}
  else stage.querySelector('#ngMsg').textContent=v<target?'📈 Too low — go higher.':'📉 Too high — go lower.';};
 cleanup=()=>{};}
function engRPS(g){let you=0,cpu=0;const names={rock:'🪨 Rock',paper:'📄 Paper',scissors:'✂️ Scissors'};const beats={rock:'scissors',paper:'rock',scissors:'paper'};
 setStage(`${hud(['You: <b id="rpY">0</b>','CPU: <b id="rpC">0</b>','First to 5'])}<div style="display:flex;gap:10px">${Object.keys(names).map(k=>`<button class="pbtn" data-k="${k}" style="font-size:17px;padding:14px 18px">${names[k]}</button>`).join('')}</div><p class="help" id="rpMsg">${g.help}</p>`);
 stage.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{if(you>=5||cpu>=5)return;const mine=b.dataset.k, theirs=rand(Object.keys(names));let msg='CPU picked '+names[theirs]+'. ';
  if(mine===theirs)msg+='Draw!';else if(beats[mine]===theirs){you++;msg+='You win the round!';}else{cpu++;msg+='CPU wins the round.';}
  stage.querySelector('#rpY').textContent=you;stage.querySelector('#rpC').textContent=cpu;
  if(you>=5)msg+=' 🎉 You win the match! Press Restart.';if(cpu>=5)msg+=' CPU wins the match. Press Restart.';
  stage.querySelector('#rpMsg').textContent=msg;});
 cleanup=()=>{};}

function engDice(g){const c=g.cfg||{};const target=c.target||30;let you=0,cpu=0,over=false;
 setStage(`${hud(['You: <b id="dcY">0</b>','CPU: <b id="dcC">0</b>','First to '+target])}<div style="font-size:64px" id="dcFace">🎲</div><button class="pbtn primary" id="dcGo">🎲 Roll Both Dice</button><p class="help" id="dcMsg">${g.help}</p>`);
 const faces=['⚀','⚁','⚂','⚃','⚄','⚅'];
 stage.querySelector('#dcGo').onclick=()=>{if(over)return;const a=1+Math.floor(Math.random()*6),b=1+Math.floor(Math.random()*6);stage.querySelector('#dcFace').textContent=faces[a-1]+' vs '+faces[b-1];
  if(a>b){you+=a;}else if(b>a){cpu+=b;}
  stage.querySelector('#dcY').textContent=you;stage.querySelector('#dcC').textContent=cpu;
  let msg=a>b?('You win the roll +'+a+'.'):b>a?('CPU wins the roll +'+b+'.'):'Tie — nobody scores.';
  if(you>=target){over=true;msg+=' 🎉 You reach '+target+' first — you win! Press Restart.';}if(cpu>=target){over=true;msg+=' CPU reaches '+target+' first. Press Restart.';}
  stage.querySelector('#dcMsg').textContent=msg;};
 cleanup=()=>{};}
function engHL(g){let cur=1+Math.floor(Math.random()*13),score=0,streak=0,over=false;const disp=v=>v===1?'A':v===11?'J':v===12?'Q':v===13?'K':''+v;
 setStage(`${hud(['Score: <b id="hlS">0</b>','Streak: <b id="hlK">0</b>'])}<div style="font-size:70px" id="hlCard">🂡</div><div style="font-size:26px;font-weight:900">Current card: <span id="hlCur"></span></div><div style="display:flex;gap:10px"><button class="pbtn primary" data-g="higher">⬆ Higher</button><button class="pbtn primary" data-g="lower">⬇ Lower</button></div><p class="help" id="hlMsg">${g.help}</p>`);
 stage.querySelector('#hlCur').textContent=disp(cur);
 stage.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{if(over)return;const next=1+Math.floor(Math.random()*13);const guess=b.dataset.g;let ok=next!==cur&&((guess==='higher'&&next>cur)||(guess==='lower'&&next<cur));
  if(next===cur){stage.querySelector('#hlMsg').textContent='Same value ('+disp(next)+') — no points, card stays in play.';cur=next;stage.querySelector('#hlCur').textContent=disp(cur);return;}
  if(ok){score+=10;streak++;stage.querySelector('#hlMsg').textContent='✅ Right! Next card was '+disp(next)+'.';}else{streak=0;over=true;stage.querySelector('#hlMsg').textContent='❌ Wrong — next card was '+disp(next)+'. Final score: '+score+'. Press Restart.';}
  stage.querySelector('#hlS').textContent=score;stage.querySelector('#hlK').textContent=streak;cur=next;stage.querySelector('#hlCur').textContent=disp(cur);});
 cleanup=()=>{};}
function engConnect4(g){let b=Array.from({length:6},()=>Array(7).fill(0)),over=false;
 setStage(`${hud(['You: 🔴','CPU: 🟡'])}<div style="display:grid;grid-template-columns:repeat(7,52px);gap:6px;background:#1d4ed8;padding:10px;border-radius:14px">${b.flatMap((row,r)=>row.map((_,col)=>`<button data-c="${col}" style="height:52px;border-radius:50%;border:0;background:#e2e8f0;cursor:pointer;font-size:26px" data-r="${r}"></button>`)).join('')}</div><p class="help" id="c4Msg">${g.help}</p>`);
 const btns=[...stage.querySelectorAll('button[data-c]')];
 function win(bb,p){for(let r=0;r<6;r++)for(let c2=0;c2<7;c2++){if(bb[r][c2]!==p)continue;for(const[dr,dc]of[[0,1],[1,0],[1,1],[1,-1]]){let ok=true;for(let k=1;k<4;k++){const rr=r+dr*k,cc=c2+dc*k;if(rr<0||rr>5||cc<0||cc>6||bb[rr][cc]!==p){ok=false;break;}}if(ok)return true;}}return false;}
 function drop(col,p){for(let r=5;r>=0;r--)if(!b[r][col]){b[r][col]=p;return r;}return -1;}
 function draw(){btns.forEach(bt=>{const r=+bt.dataset.r,c2=+bt.dataset.c;bt.textContent=b[r][c2]===1?'🔴':b[r][c2]===2?'🟡':'';});}
 function aiCol(){for(let c2=0;c2<7;c2++){const bb=b.map(r=>[...r]);for(let r=5;r>=0;r--)if(!bb[r][c2]){bb[r][c2]=2;if(win(bb,2))return c2;bb[r][c2]=0;break;}}
  for(let c2=0;c2<7;c2++){const bb=b.map(r=>[...r]);for(let r=5;r>=0;r--)if(!bb[r][c2]){bb[r][c2]=1;if(win(bb,1))return c2;bb[r][c2]=0;break;}}
  const open=[0,1,2,3,4,5,6].filter(c2=>!b[0][c2]);return rand(open);}
 btns.forEach(bt=>bt.onclick=()=>{if(over||paused)return;const col=+bt.dataset.c;if(b[0][col])return;drop(col,1);draw();
  if(win(b,1)){over=true;stage.querySelector('#c4Msg').textContent='🎉 You win — four in a row! Press Restart.';return;}
  if(b[0].every(v=>v)){over=true;stage.querySelector('#c4Msg').textContent='Board full — draw! Press Restart.';return;}
  drop(aiCol(),2);draw();
  if(win(b,2)){over=true;stage.querySelector('#c4Msg').textContent='CPU wins this time. Press Restart.';}});
 draw();cleanup=()=>{};}
function engTTTX(g){const c=g.cfg||{};const N=c.n||3,need=c.need||3,twoP=!!c.twoP;let board=Array(N*N).fill(''),turn='X',done=false;
 setStage(`${hud(['Status: <b id="txS">X to move</b>'])}<div style="display:grid;grid-template-columns:repeat(${N},${N>3?64:84}px);gap:7px">${board.map((_,i)=>`<button data-i="${i}" style="height:${N>3?64:84}px;font-size:32px;font-weight:900;border-radius:12px;border:0;background:#f8fafc;color:#0f172a;cursor:pointer"></button>`).join('')}</div><p class="help">${g.help}</p>`);
 const btns=[...stage.querySelectorAll('button[data-i]')];
 function isWin(p){const lines=[];for(let r=0;r<N;r++)for(let c2=0;c2<=N-need;c2++)lines.push(Array.from({length:need},(_,k)=>r*N+c2+k));for(let c2=0;c2<N;c2++)for(let r=0;r<=N-need;r++)lines.push(Array.from({length:need},(_,k)=>(r+k)*N+c2));for(let r=0;r<=N-need;r++)for(let c2=0;c2<=N-need;c2++){lines.push(Array.from({length:need},(_,k)=>(r+k)*N+c2+k));lines.push(Array.from({length:need},(_,k)=>(r+k)*N+(N-1-c2-k)));}
  return lines.some(l=>l.every(i=>board[i]===p));}
 function aiMove(){const empty=board.map((v,i)=>v?null:i).filter(v=>v!==null);if(!empty.length)return;
  for(const mark of['O','X']){for(const i of empty){board[i]=mark;const w=isWin(mark);board[i]='';if(w){board[i]='O';btns[i].textContent='O';return;}}}
  const pick=empty.includes(4)&&N===3?4:rand(empty);board[pick]='O';btns[pick].textContent='O';}
 btns.forEach(bt=>bt.onclick=()=>{const i=+bt.dataset.i;if(paused||done||board[i])return;board[i]=turn;bt.textContent=turn;
  if(isWin(turn)){done=true;stage.querySelector('#txS').textContent=turn+' wins!';alertInStage('🎉 '+turn+' wins! Press Restart.');return;}
  if(board.every(Boolean)){done=true;stage.querySelector('#txS').textContent='Draw!';alertInStage('Draw! Press Restart.');return;}
  if(twoP){turn=turn==='X'?'O':'X';stage.querySelector('#txS').textContent=turn+' to move';}
  else{aiMove();if(isWin('O')){done=true;stage.querySelector('#txS').textContent='CPU wins!';alertInStage('Computer wins! Press Restart.');return;}if(board.every(Boolean)){done=true;stage.querySelector('#txS').textContent='Draw!';alertInStage('Draw! Press Restart.');return;}stage.querySelector('#txS').textContent='Your move';}});
 cleanup=()=>{};}
function engReversi(g){const N=6;let b=Array.from({length:N},()=>Array(N).fill(0));b[2][2]=2;b[3][3]=2;b[2][3]=1;b[3][2]=1;let over=false;
 const DIRS=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
 function flips(bb,r,c2,p){let out=[];for(const[dr,dc]of DIRS){const line=[];let rr=r+dr,cc=c2+dc;while(rr>=0&&rr<N&&cc>=0&&cc<N&&bb[rr][cc]===3-p){line.push([rr,cc]);rr+=dr;cc+=dc;}if(line.length&&rr>=0&&rr<N&&cc>=0&&cc<N&&bb[rr][cc]===p)out=out.concat(line);}return out;}
 function moves(bb,p){const m=[];for(let r=0;r<N;r++)for(let c2=0;c2<N;c2++)if(!bb[r][c2]&&flips(bb,r,c2,p).length)m.push([r,c2]);return m;}
 setStage(`${hud(['You ⚫: <b id="rvY">2</b>','CPU ⚪: <b id="rvC">2</b>'])}<div style="display:grid;grid-template-columns:repeat(6,52px);gap:5px;background:#166534;padding:10px;border-radius:14px">${Array.from({length:36},(_,i)=>`<button data-i="${i}" style="height:52px;border-radius:10px;border:0;background:#15803d;cursor:pointer;font-size:26px"></button>`).join('')}</div><p class="help" id="rvMsg">${g.help}</p>`);
 const btns=[...stage.querySelectorAll('button[data-i]')];
 function draw(){btns.forEach((bt,i)=>{const r=Math.floor(i/N),c2=i%N;bt.textContent=b[r][c2]===1?'⚫':b[r][c2]===2?'⚪':'';});const flat=b.flat();stage.querySelector('#rvY').textContent=flat.filter(v=>v===1).length;stage.querySelector('#rvC').textContent=flat.filter(v=>v===2).length;}
 function finish(){over=true;const flat=b.flat(),y=flat.filter(v=>v===1).length,cp=flat.filter(v=>v===2).length;stage.querySelector('#rvMsg').textContent=(y>cp?'🎉 You win ':'CPU wins ')+y+'–'+cp+'. Press Restart.';}
 function place(r,c2,p){flips(b,r,c2,p).forEach(([rr,cc])=>b[rr][cc]=p);b[r][c2]=p;draw();}
 function cpuTurn(){const m=moves(b,2);if(!m.length){if(!moves(b,1).length)finish();else stage.querySelector('#rvMsg').textContent='CPU has no move — your turn again.';return;}
  m.sort((a,z)=>flips(b,z[0],z[1],2).length-flips(b,a[0],a[1],2).length);place(m[0][0],m[0][1],2);
  if(!moves(b,1).length&&!moves(b,2).length)finish();else if(!moves(b,1).length){stage.querySelector('#rvMsg').textContent='You have no legal move — CPU plays again.';setTimeout(cpuTurn,600);}}
 btns.forEach(bt=>bt.onclick=()=>{if(over||paused)return;const i=+bt.dataset.i,r=Math.floor(i/N),c2=i%N;if(b[r][c2]||!flips(b,r,c2,1).length){stage.querySelector('#rvMsg').textContent='That square flips nothing — pick a highlighted legal move.';return;}place(r,c2,1);setTimeout(cpuTurn,350);});
 draw();cleanup=()=>{};}
function engLights(g){const N=5;let b=Array(25).fill(0),moves=0;
 function scramble(){b=Array(25).fill(0);for(let k=0;k<7;k++)toggle(Math.floor(Math.random()*25),true);moves=0;}
 function toggle(i,silent){const r=Math.floor(i/N),c2=i%N;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(([dr,dc])=>{const rr=r+dr,cc=c2+dc;if(rr>=0&&rr<N&&cc>=0&&cc<N)b[rr*N+cc]^=1;});if(!silent){moves++;draw();if(b.every(v=>!v))alertInStage('🎉 All lights out in '+moves+' moves! Press Restart.');}}
 setStage(`${hud(['Moves: <b id="loM">0</b>','Goal: all dark'])}<div style="display:grid;grid-template-columns:repeat(5,54px);gap:7px">${b.map((_,i)=>`<button data-i="${i}" style="height:54px;border-radius:12px;border:0;cursor:pointer;font-size:22px"></button>`).join('')}</div><p class="help">${g.help}</p>`);
 const btns=[...stage.querySelectorAll('button[data-i]')];
 function draw(){btns.forEach((bt,i)=>{bt.textContent=b[i]?'💡':'';bt.style.background=b[i]?'#facc15':'#1e293b';});stage.querySelector('#loM').textContent=moves;}
 btns.forEach(bt=>bt.onclick=()=>{if(!paused)toggle(+bt.dataset.i);});
 scramble();draw();cleanup=()=>{};}
function engSliding(g){let b=[1,2,3,4,5,6,7,8,0],moves=0;
 function shuffleB(){b=[1,2,3,4,5,6,7,8,0];let blank=8;for(let k=0;k<60;k++){const r=Math.floor(blank/3),c2=blank%3;const opts=[];if(r>0)opts.push(blank-3);if(r<2)opts.push(blank+3);if(c2>0)opts.push(blank-1);if(c2<2)opts.push(blank+1);const p=rand(opts);[b[blank],b[p]]=[b[p],b[blank]];blank=p;}moves=0;}
 setStage(`${hud(['Moves: <b id="slM">0</b>'])}<div style="display:grid;grid-template-columns:repeat(3,76px);gap:8px">${b.map((_,i)=>`<button data-i="${i}" style="height:76px;border-radius:12px;border:0;font-size:28px;font-weight:900;cursor:pointer"></button>`).join('')}</div><p class="help">${g.help}</p>`);
 const btns=[...stage.querySelectorAll('button[data-i]')];
 function draw(){btns.forEach((bt,i)=>{bt.textContent=b[i]||'';bt.style.background=b[i]?'#f8fafc':'#1e293b';bt.style.color='#0f172a';});stage.querySelector('#slM').textContent=moves;}
 btns.forEach(bt=>bt.onclick=()=>{if(paused)return;const i=+bt.dataset.i,blank=b.indexOf(0);const r=Math.floor(i/3),c2=i%3,br=Math.floor(blank/3),bc=blank%3;if(Math.abs(r-br)+Math.abs(c2-bc)!==1)return;[b[i],b[blank]]=[b[blank],b[i]];moves++;draw();if(b.join(',')==='1,2,3,4,5,6,7,8,0')alertInStage('🎉 Puzzle solved in '+moves+' moves! Press Restart.');});
 shuffleB();draw();cleanup=()=>{};}
function engHanoi(g){let pegs=[[4,3,2,1],[],[]],moves=0,sel=null,won=false;
 setStage(`${hud(['Moves: <b id="hnM">0</b>','Goal: stack on peg 3'])}<div style="display:flex;gap:14px;align-items:flex-end">${pegs.map((_,p)=>`<button data-p="${p}" style="width:110px;min-height:170px;border-radius:12px;border:2px solid #334155;background:#0f172a;color:#fff;cursor:pointer;display:flex;flex-direction:column-reverse;align-items:center;gap:5px;padding:10px"></button>`).join('')}</div><p class="help">${g.help}</p>`);
 const btns=[...stage.querySelectorAll('button[data-p]')];
 function draw(){btns.forEach((bt,p)=>{bt.innerHTML=pegs[p].map(d=>`<span style="display:block;background:#f59e0b;color:#0f172a;border-radius:6px;padding:4px 0;width:${30+d*18}px;font-weight:900">${d}</span>`).join('')+`<span style="opacity:.6;font-size:12px">Peg ${p+1}${sel===p?' • selected':''}</span>`;bt.style.borderColor=sel===p?'#facc15':'#334155';});stage.querySelector('#hnM').textContent=moves;}
 btns.forEach(bt=>bt.onclick=()=>{if(won||paused)return;const p=+bt.dataset.p;
  if(sel===null){if(pegs[p].length)sel=p;}
  else if(sel===p)sel=null;
  else{const d=pegs[sel][pegs[sel].length-1];const top=pegs[p][pegs[p].length-1];if(top===undefined||d<top){pegs[p].push(pegs[sel].pop());moves++;if(pegs[2].length===4){won=true;draw();alertInStage('🎉 Solved in '+moves+' moves (perfect is 15)! Press Restart.');return;}}sel=null;}
  draw();});
 draw();cleanup=()=>{};}

function engSudoku(g){const data=[
 {p:[[1,0,3,0],[0,4,0,2],[2,0,4,0],[0,3,0,1]],s:[[1,2,3,4],[3,4,1,2],[2,1,4,3],[4,3,2,1]]},
 {p:[[0,2,0,4],[3,0,1,0],[0,1,0,3],[4,0,2,0]],s:[[1,2,3,4],[3,4,1,2],[2,1,4,3],[4,3,2,1]]},
 {p:[[2,0,1,0],[0,3,0,2],[0,2,3,0],[3,0,0,4]],s:[[2,4,1,3],[1,3,4,2],[4,2,3,1],[3,1,2,4]]}];
 const pick=data[Math.floor(Math.random()*data.length)];const P=pick.p,S=pick.s;let sel=null,errors=0;
 setStage(`${hud(['Errors: <b id="sdE">0</b>'])}<div style="display:grid;grid-template-columns:repeat(4,58px);gap:6px">${Array.from({length:16},(_,i)=>{const r=Math.floor(i/4),c2=i%4;return `<button data-i="${i}" data-fixed="${P[r][c2]?1:0}" style="height:58px;border-radius:10px;border:0;font-size:24px;font-weight:900;cursor:pointer;background:${P[r][c2]?'#e2e8f0':'#1e293b'};color:${P[r][c2]?'#0f172a':'#facc15'}">${P[r][c2]||''}</button>`;}).join('')}</div><div style="display:flex;gap:8px">${[1,2,3,4].map(n=>`<button class="pbtn" data-n="${n}" style="font-size:18px">${n}</button>`).join('')}</div><p class="help">${g.help}</p>`);
 const btns=[...stage.querySelectorAll('button[data-i]')];
 btns.forEach(bt=>bt.onclick=()=>{if(bt.dataset.fixed==='1')return;sel=+bt.dataset.i;btns.forEach(x=>x.style.outline='');bt.style.outline='3px solid #facc15';});
 stage.querySelectorAll('[data-n]').forEach(nb=>nb.onclick=()=>{if(sel===null||paused)return;const r=Math.floor(sel/4),c2=sel%4,n=+nb.dataset.n;const bt=btns[sel];
  if(n===S[r][c2]){bt.textContent=n;bt.dataset.fixed='1';bt.style.background='#bbf7d0';if(btns.every(x=>x.dataset.fixed==='1'))alertInStage('Sudoku solved with '+errors+' errors! Press Restart.');}
  else{errors++;stage.querySelector('#sdE').textContent=errors;bt.textContent=n;bt.style.background='#fecaca';setTimeout(()=>{if(bt.dataset.fixed!=='1'){bt.textContent='';bt.style.background='#1e293b';}},600);}});
 cleanup=()=>{};}
function engFlood(g){const c=g.cfg||{};const N=c.n||8,COLS=['#ef4444','#3b82f6','#22c55e','#facc15','#a855f7','#f97316'];const maxMoves=c.max||16;let b=[],moves=0,over=false;
 function gen(){b=Array.from({length:N*N},()=>Math.floor(Math.random()*4));}
 setStage(`${hud(['Moves: <b id="flM">0</b>/'+maxMoves])}<div style="display:grid;grid-template-columns:repeat(${N},${N>8?30:38}px);gap:3px" id="flB"></div><div style="display:flex;gap:8px">${COLS.slice(0,4).map((col,i)=>`<button data-col="${i}" style="width:46px;height:46px;border-radius:50%;border:3px solid #fff;background:${col};cursor:pointer"></button>`).join('')}</div><p class="help">${g.help}</p>`);
 const board=stage.querySelector('#flB');
 function draw(){board.innerHTML=b.map(v=>`<div style="height:${N>8?30:38}px;border-radius:6px;background:${COLS[v]}"></div>`).join('');stage.querySelector('#flM').textContent=moves;}
 stage.querySelectorAll('[data-col]').forEach(bt=>bt.onclick=()=>{if(over||paused)return;const target=+bt.dataset.col,cur=b[0];if(target===cur)return;
  const seen=new Set([0]),stack=[0];while(stack.length){const i=stack.pop();b[i]=target;const r=Math.floor(i/N),c2=i%N;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dr,dc])=>{const rr=r+dr,cc=c2+dc,ni=rr*N+cc;if(rr>=0&&rr<N&&cc>=0&&cc<N&&!seen.has(ni)&&b[ni]===cur){seen.add(ni);stack.push(ni);}});}
  moves++;draw();
  if(b.every(v=>v===target)){over=true;alertInStage('🎉 Whole board flooded in '+moves+' moves! Press Restart.');}
  else if(moves>=maxMoves){over=true;alertInStage('Out of moves! Press Restart to try again.');}});
 gen();draw();cleanup=()=>{};}
function engMaze(g){const c=g.cfg||{};const N=c.n||11;let grid=[],px=0,py=0,moves=0,over=false,t0=Date.now();
 function gen(){grid=Array.from({length:N},()=>Array(N).fill(1));const stack=[[0,0]];grid[0][0]=0;
  while(stack.length){const[cx,cy]=stack[stack.length-1];const opts=[[2,0],[-2,0],[0,2],[0,-2]].map(([dx,dy])=>[cx+dx,cy+dy,dx,dy]).filter(([nx,ny])=>nx>=0&&nx<N&&ny>=0&&ny<N&&grid[ny][nx]===1);
   if(!opts.length){stack.pop();continue;}const[nx,ny,dx,dy]=rand(opts);grid[cy+dy/2][cx+dx/2]=0;grid[ny][nx]=0;stack.push([nx,ny]);}
  grid[N-1][N-1]=0;}
 setStage(`${hud(['Moves: <b id="mzM">0</b>','Goal: 🏁 bottom-right'])}<div id="mzB" style="display:grid;gap:2px"></div><div class="touch always"><button data-m="l">←</button><button data-m="u">↑</button><button data-m="d">↓</button><button data-m="r">→</button></div><p class="help">${g.help}</p>`);
 const board=stage.querySelector('#mzB');const cell=Math.max(20,Math.min(34,Math.floor(340/N)));
 board.style.gridTemplateColumns=`repeat(${N},${cell}px)`;
 function draw(){board.innerHTML=grid.map((row,y)=>row.map((v,x)=>`<div style="height:${cell}px;border-radius:4px;background:${x===N-1&&y===N-1?'#22c55e':v?'#1e293b':'#e2e8f0'};display:grid;place-items:center;font-size:${cell-6}px">${x===px&&y===py?'🧍':x===N-1&&y===N-1?'🏁':''}</div>`).join('')).join('');stage.querySelector('#mzM').textContent=moves;}
 function move(dx,dy){if(over||paused)return;const nx=px+dx,ny=py+dy;if(nx<0||nx>=N||ny<0||ny>=N||grid[ny][nx])return;px=nx;py=ny;moves++;draw();
  if(px===N-1&&py===N-1){over=true;alertInStage('🎉 Escaped in '+moves+' moves and '+Math.round((Date.now()-t0)/1000)+'s! Press Restart for a new maze.');}}
 const kd=e=>{const mm={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key]||{w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]}[e.key.toLowerCase()];if(mm){e.preventDefault();move(mm[0],mm[1]);}};
 document.addEventListener('keydown',kd);
 stage.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const d={l:[-1,0],r:[1,0],u:[0,-1],d:[0,1]}[b.dataset.m];move(d[0],d[1]);});
 gen();draw();cleanup=()=>document.removeEventListener('keydown',kd);}
function engSnake2(g){const c=g.cfg||{};setStage(`${hud(['Score: <b id="s2S">0</b>'])}<canvas width="400" height="400"></canvas><button class="pbtn primary" id="s2Go">▶ Start</button><div class="touch"><button data-d="l">←</button><button data-d="u">↑</button><button data-d="d">↓</button><button data-d="r">→</button></div><p class="help">${g.help}</p>`);
 const ctx=stage.querySelector('canvas').getContext('2d'),N=20,S=20;let snake,dir,queue,food,score=0,timer=null,alive=false,running=false;
 const cv=stage.querySelector('canvas');
 const _lw=cv.width,_lh=cv.height,HDS=Math.min(3,1280/Math.max(_lw,_lh));cv.style.width=_lw+'px';cv.width=Math.round(_lw*HDS);cv.height=Math.round(_lh*HDS);ctx.setTransform(HDS,0,0,HDS,0,0);
 const walls=c.walls||[];
 function isWall(x,y){return walls.some(w=>w[0]===x&&w[1]===y);}
 function place(){const free=[];for(let x=0;x<N;x++)for(let y=0;y<N;y++)if(!snake.some(p=>p.x===x&&p.y===y)&&!isWall(x,y))free.push({x,y});food=rand(free);}
 function turn(d){const last=queue.length?queue[queue.length-1]:dir;if(!last||(d.x!==-last.x||d.y!==-last.y)&&(d.x!==last.x||d.y!==last.y)&&queue.length<3)queue.push(d);}
 function draw(){ctx.fillStyle='#0f172a';ctx.fillRect(0,0,400,400);ctx.fillStyle='#64748b';walls.forEach(w=>ctx.fillRect(w[0]*S+1,w[1]*S+1,18,18));ctx.fillStyle='#ef4444';ctx.fillRect(food.x*S+2,food.y*S+2,16,16);snake.forEach((p,i)=>{ctx.fillStyle=i?'#22c55e':'#bbf7d0';ctx.fillRect(p.x*S+1,p.y*S+1,18,18);});}
 function reset(){snake=[{x:9,y:10},{x:8,y:10},{x:7,y:10}];dir={x:1,y:0};queue=[];score=0;alive=true;place();stage.querySelector('#s2S').textContent=0;draw();}
 function step(){if(paused||!alive)return;if(queue.length)dir=queue.shift();let h={x:snake[0].x+dir.x,y:snake[0].y+dir.y};
  if(c.wrap){h.x=(h.x+N)%N;h.y=(h.y+N)%N;}
  const willEat=h.x===food.x&&h.y===food.y;const body=willEat?snake:snake.slice(0,-1);
  if((!c.wrap&&(h.x<0||h.y<0||h.x>=N||h.y>=N))||isWall(h.x,h.y)||body.some(p=>p.x===h.x&&p.y===h.y)){alive=false;running=false;alertInStage('Game Over! Score: '+score+' — press Start to retry.');clearInterval(timer);timer=null;return;}
  snake.unshift(h);if(willEat){score+=10;stage.querySelector('#s2S').textContent=score;place();}else snake.pop();draw();}
 function start(){reset();clearInterval(timer);timer=setInterval(step,c.speed||130);running=true;}
 const DIRS={arrowup:{x:0,y:-1},w:{x:0,y:-1},arrowdown:{x:0,y:1},s:{x:0,y:1},arrowleft:{x:-1,y:0},a:{x:-1,y:0},arrowright:{x:1,y:0},d:{x:1,y:0}};
 const kd=e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName))return;const k=e.key.toLowerCase();if(DIRS[k]){if(!running)start();turn(DIRS[k]);e.preventDefault();}};
 document.addEventListener('keydown',kd);stage.querySelector('#s2Go').onclick=start;
 stage.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{if(!running)start();turn({l:{x:-1,y:0},r:{x:1,y:0},u:{x:0,y:-1},d:{x:0,y:1}}[b.dataset.d]);});
 reset();cleanup=()=>{clearInterval(timer);document.removeEventListener('keydown',kd);};}
function engFlappy2(g){const c=g.cfg||{};setStage(`${hud(['Score: <b id="f2S">0</b>'])}<canvas width="400" height="480"></canvas><button class="pbtn primary" id="f2Go">▶ Start / Flap</button><p class="help">${g.help}</p>`);
 const cv=stage.querySelector('canvas'),ctx=cv.getContext('2d');let y=220,v=0,pipes=[],score=0,raf,run=false,frame=0;
 const _lw=cv.width,_lh=cv.height,HDS=Math.min(3,1280/Math.max(_lw,_lh));cv.style.width=_lw+'px';cv.width=Math.round(_lw*HDS);cv.height=Math.round(_lh*HDS);ctx.setTransform(HDS,0,0,HDS,0,0);
 function reset(){y=220;v=0;pipes=[];score=0;frame=0;run=true;stage.querySelector('#f2S').textContent=0;}
 function loop(){ctx.fillStyle=c.bg||'#1e1b4b';ctx.fillRect(0,0,400,480);ctx.fillStyle='#334155';ctx.fillRect(0,440,400,40);
  if(run&&!paused){v+=0.45;y+=v;if(y<16){y=16;v=0;}frame++;if(frame%(c.gapRate||95)===0)pipes.push({x:400,top:60+Math.random()*220,passed:false});
   pipes.forEach(p=>{p.x-=(c.speed||2.6);if(!p.passed&&p.x+52<110){p.passed=true;score++;stage.querySelector('#f2S').textContent=score;}});
   pipes=pipes.filter(p=>p.x>-60);
   if(y>424||pipes.some(p=>110+16>p.x&&110-16<p.x+52&&(y-16<p.top||y+16>p.top+(c.gap||130)))){run=false;alertInStage('Game Over! Score: '+score+' — tap Start / Flap.');}}
  ctx.fillStyle=c.pipe||'#7c3aed';pipes.forEach(p=>{ctx.fillRect(p.x,0,52,p.top);ctx.fillRect(p.x,p.top+(c.gap||130),52,480);});
  ctx.font='30px serif';ctx.fillText(c.icon||'🚀',94,y+10);
  raf=requestAnimationFrame(loop);}
 function flap(){if(!run)reset();v=-7.5;}
 cv.addEventListener('pointerdown',flap);stage.querySelector('#f2Go').onclick=flap;
 const kd=e=>{if(e.key===' '){e.preventDefault();flap();}};document.addEventListener('keydown',kd);
 loop();cleanup=()=>{cancelAnimationFrame(raf);document.removeEventListener('keydown',kd);};}
function engBreakout2(g){const c=g.cfg||{};const rows=c.rows||6;setStage(`${hud(['Score: <b id="bbS">0</b>','Lives: <b id="bbL">3</b>'])}<canvas width="480" height="360"></canvas><p class="help">${g.help}</p>`);
 const cv=stage.querySelector('canvas'),ctx=cv.getContext('2d');let px=190,bx=240,by=330,dx=c.speed||3.6,dy=-(c.speed||3.6),score=0,lives=3,raf,started=false,over=false;
 const _lw=cv.width,_lh=cv.height,HDS=Math.min(3,1280/Math.max(_lw,_lh));cv.style.width=_lw+'px';cv.width=Math.round(_lw*HDS);cv.height=Math.round(_lh*HDS);ctx.setTransform(HDS,0,0,HDS,0,0);
 let bricks=[];for(let r=0;r<rows;r++)for(let col=0;col<8;col++)bricks.push({x:12+col*57,y:30+r*24,w:50,h:16,on:true,c:['#ef4444','#f59e0b','#22c55e','#3b82f6','#ec4899','#a855f7'][r%6]});
 function draw(){ctx.fillStyle='#0f172a';ctx.fillRect(0,0,480,360);bricks.forEach(br=>{if(br.on){ctx.fillStyle=br.c;ctx.fillRect(br.x,br.y,br.w,br.h);}});ctx.fillStyle='#fff';ctx.fillRect(px,340,100,12);ctx.beginPath();ctx.arc(bx,by,8,0,7);ctx.fill();
  if(!paused&&started&&!over){bx+=dx;by+=dy;if(bx<8){bx=8;dx=Math.abs(dx);}if(bx>472){bx=472;dx=-Math.abs(dx);}if(by<8){by=8;dy=Math.abs(dy);}
   if(dy>0&&by>=332&&by<=352&&bx>px-8&&bx<px+108){const rel=Math.max(-1,Math.min(1,(bx-(px+50))/50));const sp=Math.hypot(dx,dy);dx=sp*rel*0.9;dy=-Math.sqrt(Math.max(4,sp*sp-dx*dx));by=332;}
   for(const br of bricks){if(br.on&&bx+8>br.x&&bx-8<br.x+br.w&&by+8>br.y&&by-8<br.y+br.h){br.on=false;dy*=-1;score+=10;stage.querySelector('#bbS').textContent=score;break;}}
   if(by>368){lives--;stage.querySelector('#bbL').textContent=lives;if(lives<=0){over=true;alertInStage('Game Over! Score: '+score+' — press Restart.');}else{bx=px+50;by=330;started=false;}}
   else if(bricks.every(b2=>!b2.on)){over=true;alertInStage('🎉 All bricks cleared! Score: '+score);}}
  raf=requestAnimationFrame(draw);}
 const mm=e=>{const r=cv.getBoundingClientRect();const x=(e.touches?e.touches[0].clientX:e.clientX)-r.left;px=Math.max(0,Math.min(380,x*(480/r.width)-50));if(!started&&!over){bx=px+50;by=330;}};
 cv.addEventListener('mousemove',mm);cv.addEventListener('touchmove',mm,{passive:true});cv.addEventListener('click',()=>{if(!over)started=true;});
 draw();cleanup=()=>cancelAnimationFrame(raf);}

function engTiles(g){let tiles=[],score=0,miss=0,raf,last=0,over=false;const SPEED=2600;
 setStage(`${hud(['Score: <b id="ptS">0</b>','Missed: <b id="ptM">0</b>/3'])}<div id="ptB" style="position:relative;width:288px;height:400px;background:#0f172a;border-radius:14px;overflow:hidden;border:1px solid #334155"></div><p class="help">${g.help}</p>`);
 const board=stage.querySelector('#ptB');
 function spawn(){const col=Math.floor(Math.random()*4);const el=document.createElement('button');el.style.cssText=`position:absolute;width:70px;height:96px;left:${col*72+1}px;top:-98px;background:#f8fafc;border:0;border-radius:8px;cursor:pointer;font-size:26px`;el.textContent='🎵';el.dataset.y=-98;el.onclick=()=>{if(paused||over)return;score++;stage.querySelector('#ptS').textContent=score;el.remove();tiles=tiles.filter(t=>t!==el);};
  board.appendChild(el);tiles.push(el);}
 let spawnT=null;spawnT=setInterval(()=>{if(!paused&&!over)spawn();},900);
 function loop(ts){if(!paused&&!over){tiles.forEach(el=>{let y=+el.dataset.y+2.6;el.dataset.y=y;el.style.top=y+'px';});tiles.filter(el=>+el.dataset.y>402).forEach(el=>{el.remove();tiles=tiles.filter(t=>t!==el);miss++;stage.querySelector('#ptM').textContent=miss;if(miss>=3){over=true;alertInStage('Three tiles missed! Score: '+score+' — press Restart.');}});}
  raf=requestAnimationFrame(loop);}
 raf=requestAnimationFrame(loop);cleanup=()=>{cancelAnimationFrame(raf);clearInterval(spawnT);};}
function engStroop(g){const COLORS=[['RED','#ef4444'],['BLUE','#3b82f6'],['GREEN','#22c55e'],['YELLOW','#eab308'],['PINK','#ec4899']];let score=0,time=30,cur=null,over=false;
 setStage(`${hud(['Score: <b id="stS">0</b>','Time: <b id="stT">30</b>s'])}<div id="stW" style="font-size:52px;font-weight:900"></div><div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">${COLORS.map(c2=>`<button class="pbtn" data-c="${c2[0]}" style="background:${c2[1]};border-color:${c2[1]}">${c2[0]}</button>`).join('')}</div><p class="help">${g.help}</p>`);
 const wEl=stage.querySelector('#stW');
 function next(){const word=rand(COLORS);let ink=rand(COLORS);cur=g.cfg&&g.cfg.mode==='word'?word[0]:ink[0];wEl.textContent=word[0];wEl.style.color=ink[1];}
 stage.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{if(over||paused)return;if(b.dataset.c===cur){score++;stage.querySelector('#stS').textContent=score;}else{score=Math.max(0,score-1);stage.querySelector('#stS').textContent=score;}next();});
 next();const iv=setInterval(()=>{if(paused||over)return;time--;stage.querySelector('#stT').textContent=time;if(time<=0){over=true;alertInStage('Time up! Score: '+score+' — press Restart.');clearInterval(iv);}},1000);
 cleanup=()=>clearInterval(iv);}
function engReflex(g){const c=g.cfg||{};let score=0,time=c.secs||30,cur=null,over=false;
 setStage(`${hud(['Score: <b id="rfS">0</b>','Time: <b id="rfT">${c.secs||30}</b>s'])}<div id="rfQ" style="font-size:46px;font-weight:900;min-height:64px"></div><div id="rfBtns" style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"></div><p class="help">${g.help}</p>`);
 const qEl=stage.querySelector('#rfQ'),bEl=stage.querySelector('#rfBtns');
 function next(){cur=c.gen();qEl.textContent=cur.q;bEl.innerHTML=cur.opts.map((o,i)=>`<button class="pbtn" data-i="${i}" style="font-size:18px;padding:12px 20px">${o}</button>`).join('');
  bEl.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(over||paused)return;if(+b.dataset.i===cur.a){score++;}else{score=Math.max(0,score-1);}stage.querySelector('#rfS').textContent=score;next();});}
 next();const iv=setInterval(()=>{if(paused||over)return;time--;stage.querySelector('#rfT').textContent=time;if(time<=0){over=true;alertInStage('Time up! Score: '+score+' — press Restart.');clearInterval(iv);}},1000);
 cleanup=()=>clearInterval(iv);}
function engOdd(g){const c=g.cfg||{};let round=1,score=0,over=false;const total=c.rounds||10;
 setStage(`${hud(['Round: <b id="odR">1</b>/'+total,'Score: <b id="odS">0</b>'])}<div id="odB" style="display:grid;grid-template-columns:repeat(5,58px);gap:7px"></div><p class="help">${g.help}</p>`);
 const board=stage.querySelector('#odB');
 function next(){if(round>total){over=true;board.innerHTML='';alertInStage('Finished! Score: '+score+' / '+total+' — press Restart.');return;}
  stage.querySelector('#odR').textContent=round;const oddIdx=Math.floor(Math.random()*25);board.innerHTML=Array.from({length:25},(_,i)=>`<button data-i="${i}" style="height:58px;font-size:30px;border-radius:10px;border:0;background:#1e293b;cursor:pointer">${i===oddIdx?c.odd:c.same}</button>`).join('');
  board.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(over||paused)return;if(+b.dataset.i===oddIdx){score++;stage.querySelector('#odS').textContent=score;}round++;setTimeout(next,250);});}
 next();cleanup=()=>{};}
function engPop(g){const c=g.cfg||{};const N=c.n||8,COLS=['#ef4444','#3b82f6','#22c55e','#facc15','#a855f7'];let b=[],score=0;
 function gen(){b=Array.from({length:N*N},()=>Math.floor(Math.random()*(c.colors||4)));}
 setStage(`${hud(['Score: <b id="ppS">0</b>'])}<div id="ppB" style="display:grid;grid-template-columns:repeat(${N},40px);gap:4px"></div><p class="help">${g.help}</p>`);
 const board=stage.querySelector('#ppB');
 function draw(){board.innerHTML=b.map((v,i)=>v<0?'<div></div>':`<button data-i="${i}" style="height:40px;border-radius:50%;border:0;background:${COLS[v]};cursor:pointer"></button>`).join('');
  board.querySelectorAll('button').forEach(bt=>bt.onclick=()=>pop(+bt.dataset.i));}
 function group(i){const col=b[i];if(col<0)return[];const seen=new Set([i]),stack=[i];while(stack.length){const cur=stack.pop();const r=Math.floor(cur/N),c2=cur%N;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dr,dc])=>{const rr=r+dr,cc=c2+dc,ni=rr*N+cc;if(rr>=0&&rr<N&&cc>=0&&cc<N&&!seen.has(ni)&&b[ni]===col){seen.add(ni);stack.push(ni);}});}return[...seen];}
 function pop(i){if(paused)return;const grp=group(i);if(grp.length<2)return;grp.forEach(x=>b[x]=-1);score+=grp.length*(grp.length-1);stage.querySelector('#ppS').textContent=score;
  for(let c2=0;c2<N;c2++){const stack=[];for(let r=N-1;r>=0;r--)if(b[r*N+c2]>=0)stack.push(b[r*N+c2]);for(let r=N-1;r>=0;r--)b[r*N+c2]=stack.length?stack.shift():Math.floor(Math.random()*(c.colors||4));}
  draw();}
 gen();draw();cleanup=()=>{};}
function engStack(g){const c=g.cfg||{};let x=0,dir=1,level=0,blockW=180,baseX=110,raf,over=false,locked=false;
 setStage(`${hud(['Blocks: <b id="skL">0</b>'])}<canvas width="440" height="380"></canvas><button class="pbtn primary" id="skBtn">⬇ Drop Block</button><p class="help">${g.help}</p>`);
 const cv=stage.querySelector('canvas'),ctx=cv.getContext('2d');let stackArr=[{x:110,w:220}];
 const _lw=cv.width,_lh=cv.height,HDS=Math.min(3,1280/Math.max(_lw,_lh));cv.style.width=_lw+'px';cv.width=Math.round(_lw*HDS);cv.height=Math.round(_lh*HDS);ctx.setTransform(HDS,0,0,HDS,0,0);
 function draw(){ctx.fillStyle='#0f172a';ctx.fillRect(0,0,440,380);stackArr.forEach((s,i)=>{ctx.fillStyle=['#ef4444','#f59e0b','#22c55e','#3b82f6','#ec4899','#a855f7'][i%6];ctx.fillRect(s.x,348-i*26,s.w,24);});
  if(!over){ctx.fillStyle='#f8fafc';ctx.fillRect(x,348-stackArr.length*26,blockW,24);}}
 function loop(){if(!paused&&!over&&!locked){x+=dir*(c.speed||3.2);if(x<0||x+blockW>440)dir*=-1;x=Math.max(0,Math.min(440-blockW,x));}draw();raf=requestAnimationFrame(loop);}
 stage.querySelector('#skBtn').onclick=()=>{if(over||locked||paused)return;locked=true;const below=stackArr[stackArr.length-1];const left=Math.max(x,below.x),right=Math.min(x+blockW,below.x+below.w);const nw=right-left;
  if(nw<=8){over=true;alertInStage('Missed! Tower height: '+level+' blocks. Press Restart.');return;}
  stackArr.push({x:left,w:nw});blockW=nw;level++;stage.querySelector('#skL').textContent=level;x=0;locked=false;
  if(level>=15)alertInStage('Amazing — 15+ blocks! Keep going or press Restart.');};
 cv.addEventListener('pointerdown',()=>stage.querySelector('#skBtn').click());
 loop();cleanup=()=>cancelAnimationFrame(raf);}
function engPenalty(g){let you=0,keeper=0,round=0,over=false;const zones=['Top Left','Top Right','Bottom Left','Bottom Right','Centre'];
 setStage(`${hud(['Goals: <b id="pnY">0</b>','Saved: <b id="pnK">0</b>','Shots: <b id="pnR">0</b>/5'])}<div style="font-size:60px">🥅</div><div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">${zones.map((z,i)=>`<button class="pbtn" data-z="${i}" style="padding:12px 16px">${z}</button>`).join('')}</div><p class="help" id="pnMsg">${g.help}</p>`);
 stage.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{if(over||paused)return;const pick=+b.dataset.z,dive=Math.floor(Math.random()*5);round++;stage.querySelector('#pnR').textContent=round;
  if(pick===dive){keeper++;stage.querySelector('#pnMsg').textContent='🧤 Saved! The keeper dived to '+zones[dive]+'.';}
  else{you++;stage.querySelector('#pnMsg').textContent='⚽ GOAL! Keeper went to '+zones[dive]+'.';}
  stage.querySelector('#pnY').textContent=you;stage.querySelector('#pnK').textContent=keeper;
  if(round>=5){over=true;stage.querySelector('#pnMsg').textContent+=' Final: '+you+' goals from 5. Press Restart.';}});
 cleanup=()=>{};}
function engCoin(g){let streak=0,best=0;
 setStage(`${hud(['Streak: <b id="cnS">0</b>','Best: <b id="cnB">0</b>'])}<div style="font-size:70px" id="cnF">🪙</div><div style="display:flex;gap:10px"><button class="pbtn" data-g="heads" style="font-size:17px;padding:13px 20px">Heads</button><button class="pbtn" data-g="tails" style="font-size:17px;padding:13px 20px">Tails</button></div><p class="help" id="cnMsg">${g.help}</p>`);
 stage.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{if(paused)return;const res=Math.random()<0.5?'heads':'tails';stage.querySelector('#cnF').textContent=res==='heads'?'👑':'🪙';
  if(b.dataset.g===res){streak++;best=Math.max(best,streak);stage.querySelector('#cnMsg').textContent='✅ It was '+res+'! Streak grows.';}
  else{streak=0;stage.querySelector('#cnMsg').textContent='❌ It was '+res+'. Streak reset — guess again!';}
  stage.querySelector('#cnS').textContent=streak;stage.querySelector('#cnB').textContent=best;});
 cleanup=()=>{};}
function engWar(g){const suits=['♠','♥','♦','♣'];const disp=v=>v===11?'J':v===12?'Q':v===13?'K':v===14?'A':''+v;let you=26,cpu=26,over=false;
 setStage(`${hud(['Your cards: <b id="wrY">26</b>','CPU cards: <b id="wrC">26</b>'])}<div style="font-size:56px" id="wrF">🂠 vs 🂠</div><button class="pbtn primary" id="wrGo">⚔ Draw Battle Card</button><p class="help" id="wrMsg">${g.help}</p>`);
 stage.querySelector('#wrGo').onclick=()=>{if(over)return;const a=2+Math.floor(Math.random()*13),b=2+Math.floor(Math.random()*13);stage.querySelector('#wrF').textContent=disp(a)+rand(suits)+' vs '+disp(b)+rand(suits);
  if(a>b){you++;cpu--;stage.querySelector('#wrMsg').textContent='You win the battle and take a card!';}
  else if(b>a){cpu++;you--;stage.querySelector('#wrMsg').textContent='CPU wins the battle.';}
  else stage.querySelector('#wrMsg').textContent='Tie — no cards change hands.';
  stage.querySelector('#wrY').textContent=you;stage.querySelector('#wrC').textContent=cpu;
  if(you>=52){over=true;stage.querySelector('#wrMsg').textContent='🎉 You captured the whole deck — you win the war! Press Restart.';}
  if(cpu>=52){over=true;stage.querySelector('#wrMsg').textContent='CPU captured the whole deck. Press Restart.';}};
 cleanup=()=>{};}
function engBlackjack(g){let hand=[],dealer=[],over=false;const draw=()=>2+Math.floor(Math.random()*13)>10?10:(2+Math.floor(Math.random()*11));
 function val(h){let s=h.reduce((a,b)=>a+b,0);let aces=h.filter(v=>v===11).length;while(s>21&&aces){s-=10;aces--;}return s;}
 function deal(){hand=[newCard(),newCard()];dealer=[newCard(),newCard()];over=false;show();}
 function newCard(){const r=1+Math.floor(Math.random()*13);return r===1?11:r>10?10:r;}
 setStage(`${hud(['Your hand: <b id="bjY">0</b>','Dealer: <b id="bjD">?</b>'])}<div id="bjCards" style="font-size:21px;font-weight:800;text-align:center"></div><div style="display:flex;gap:10px"><button class="pbtn primary" id="bjHit">Hit</button><button class="pbtn" id="bjStand">Stand</button><button class="pbtn" id="bjNew">New Round</button></div><p class="help" id="bjMsg">${g.help}</p>`);
 function show(end){stage.querySelector('#bjY').textContent=val(hand);stage.querySelector('#bjD').textContent=end?val(dealer):'?';stage.querySelector('#bjCards').innerHTML='You: '+hand.join(' · ')+'<br>Dealer: '+(end?dealer.join(' · '):dealer[0]+' · 🂠');}
 deal();show();
 stage.querySelector('#bjHit').onclick=()=>{if(over)return;hand.push(newCard());show();if(val(hand)>21){over=true;show(true);stage.querySelector('#bjMsg').textContent='💥 Bust with '+val(hand)+'! Dealer wins. Press New Round.';}};
 stage.querySelector('#bjStand').onclick=()=>{if(over)return;over=true;while(val(dealer)<17)dealer.push(newCard());show(true);const y=val(hand),d=val(dealer);
  stage.querySelector('#bjMsg').textContent=d>21?('🎉 Dealer busts with '+d+' — you win!'):y>d?('🎉 You win '+y+' vs '+d+'!'):y<d?('Dealer wins '+d+' vs '+y+'.'):('Push — tie at '+y+'.');};
 stage.querySelector('#bjNew').onclick=()=>{deal();stage.querySelector('#bjMsg').textContent='New round dealt. Hit or Stand?';};
 cleanup=()=>{};}
function engWordle(g){const words=g.cfg.words;const target=rand(words);let row=0,over=false;
 setStage(`${hud(['Tries: <b id="wdT">0</b>/6'])}<div id="wdB" style="display:grid;grid-template-columns:repeat(5,52px);gap:6px">${Array.from({length:30},()=>'<div style="height:52px;border-radius:10px;background:#1e293b;display:grid;place-items:center;font-size:24px;font-weight:900;color:#fff"></div>').join('')}</div><div style="display:flex;gap:8px"><input id="wdIn" maxlength="5" placeholder="5-letter word" style="padding:11px 14px;border-radius:10px;border:1.5px solid #334155;background:#0f172a;color:#fff;text-transform:uppercase;width:180px"><button class="pbtn primary" id="wdGo">Guess</button></div><p class="help" id="wdMsg">${g.help}</p>`);
 const cells=[...stage.querySelector('#wdB').children];
 stage.querySelector('#wdGo').onclick=()=>{if(over)return;const v=stage.querySelector('#wdIn').value.trim().toUpperCase();if(v.length!==5){stage.querySelector('#wdMsg').textContent='Enter exactly 5 letters.';return;}
  const tArr=target.split('');const res=Array(5).fill('#475569');const used=Array(5).fill(false);
  for(let i=0;i<5;i++)if(v[i]===target[i]){res[i]='#16a34a';used[i]=true;}
  for(let i=0;i<5;i++){if(res[i]==='#16a34a')continue;const j=tArr.findIndex((ch,k)=>!used[k]&&ch===v[i]);if(j>=0){res[i]='#ca8a04';used[j]=true;}}
  for(let i=0;i<5;i++){const cell=cells[row*5+i];cell.textContent=v[i];cell.style.background=res[i];}
  row++;stage.querySelector('#wdT').textContent=row;stage.querySelector('#wdIn').value='';
  if(v===target){over=true;stage.querySelector('#wdMsg').textContent='🎉 You got "'+target+'" in '+row+' tries! Press Restart.';}
  else if(row>=6){over=true;stage.querySelector('#wdMsg').textContent='Out of tries — the word was "'+target+'". Press Restart.';}
  else stage.querySelector('#wdMsg').textContent='Green = right spot, yellow = wrong spot, grey = not in word.';};
 cleanup=()=>{};}
function engSeq(g){const qs=shuffle(g.cfg.q);let i=0,score=0;
 setStage(`${hud(['Puzzle: <b id="sqN">1</b>/'+qs.length,'Score: <b id="sqS">0</b>'])}<div style="font-size:30px;font-weight:900" id="sqQ"></div><div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center" id="sqOpts"></div><p class="help" id="sqMsg">${g.help}</p>`);
 function show(){if(i>=qs.length){stage.querySelector('#sqQ').textContent='🏁 Done';stage.querySelector('#sqOpts').innerHTML='';stage.querySelector('#sqMsg').textContent='Score: '+score+' / '+qs.length+'. Press Restart.';return;}
  stage.querySelector('#sqN').textContent=i+1;stage.querySelector('#sqQ').textContent=qs[i][0];stage.querySelector('#sqMsg').textContent='';
  stage.querySelector('#sqOpts').innerHTML=qs[i][1].map((o,j)=>`<button class="pbtn" data-j="${j}" style="font-size:18px">${o}</button>`).join('');
  stage.querySelectorAll('#sqOpts button').forEach(b=>b.onclick=()=>{if(+b.dataset.j===qs[i][2]){score++;stage.querySelector('#sqS').textContent=score;stage.querySelector('#sqMsg').textContent='✅ Correct!';}else stage.querySelector('#sqMsg').textContent='❌ Answer was '+qs[i][1][qs[i][2]]+'.';setTimeout(()=>{i++;show();},800);});}
 show();cleanup=()=>{};}
function engClicker(g){const c=g.cfg||{};let pts=0,per=c.per||1,cost=25,autos=0,iv=null;
 setStage(`${hud(['<span id="ckL">'+(c.label||'Points')+': </span><b id="ckP">0</b>','Per click: <b id="ckPer">'+per+'</b>'])}<button id="ckBtn" style="width:170px;height:170px;border-radius:50%;border:0;font-size:76px;background:#1e293b;cursor:pointer">${c.icon||'🍪'}</button><div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center"><button class="pbtn" id="ckUp">⬆ Upgrade click (25)</button><button class="pbtn" id="ckAuto">🤖 Auto +1/s (60)</button></div><p class="help">${g.help}</p>`);
 function upd(){stage.querySelector('#ckP').textContent=Math.floor(pts);stage.querySelector('#ckPer').textContent=per;stage.querySelector('#ckUp').textContent='⬆ Upgrade click ('+cost+')';}
 stage.querySelector('#ckBtn').onclick=()=>{if(paused)return;pts+=per;upd();};
 stage.querySelector('#ckUp').onclick=()=>{if(pts>=cost){pts-=cost;per+=1;cost=Math.round(cost*1.7);upd();}};
 stage.querySelector('#ckAuto').onclick=()=>{if(pts>=60){pts-=60;autos++;upd();}};
 iv=setInterval(()=>{if(!paused&&autos){pts+=autos;upd();}},1000);
 upd();cleanup=()=>clearInterval(iv);}

openGame('snake',true);
/* --- App download bar (added 2026-11-26) --- */
(function(){try{
  function addBar(){
    if(document.getElementById('appDlBar'))return;
    var bar=document.createElement('div');
    bar.id='appDlBar';
    bar.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:9999;background:#111827;color:#fff;display:flex;align-items:center;justify-content:center;gap:10px;padding:9px 12px;font-family:system-ui,sans-serif;font-size:14px;box-shadow:0 -2px 10px rgba(0,0,0,.25)';
    var txt=document.createElement('span');
    txt.textContent='\uD83D\uDCF1 Get the App \u2014 All 509 Games, Works Without WiFi';
    var a=document.createElement('a');
    a.href='https://github.com/ub520117-wq/html5-games/releases/download/v1.0/html5-games.apk';
    a.textContent='Download';
    a.style.cssText='background:#22c55e;color:#fff;font-weight:700;padding:6px 14px;border-radius:999px;text-decoration:none;white-space:nowrap';
    var x=document.createElement('button');
    x.textContent='\u00D7';
    x.setAttribute('aria-label','Close');
    x.style.cssText='background:transparent;border:0;color:#fff;font-size:20px;line-height:1;cursor:pointer;padding:2px 6px';
    x.onclick=function(){bar.remove();};
    bar.appendChild(txt);bar.appendChild(a);bar.appendChild(x);
    document.body.appendChild(bar);
  }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',addBar);}else{addBar();}
}catch(e){}})();
