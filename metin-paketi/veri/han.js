const { L } = require('./ortak.js');
const G = (g, o, t) => ({ g, ...o, t: L(t) });
// role | class | F, M or * (either)
exports.rol = L(`
innkeeper|inn|*
cook|inn|*
kitchen hand|inn|*
server|inn|*
server|inn|*
cleaner|inn|*
stablehand|inn|*
bard|inn|*
hostess|inn|F
old drunk who sits in the same chair every night|inn|*
farmer|soil|*
field hand|soil|*
shepherd|soil|*
vine grower|soil|*
miller|soil|*
milkmaid|soil|F
egg seller|soil|*
gardener|soil|*
beekeeper|soil|*
landowner|soil|*
landless peasant|soil|*
village head|soil|*
blacksmith|craft|*
farrier|craft|*
carpenter|craft|*
stonemason|craft|*
potter|craft|*
weaver|craft|*
tailor|craft|*
shoemaker|craft|*
tanner|craft|*
cooper|craft|*
candlemaker|craft|*
baker|craft|*
butcher|craft|*
dyer|craft|*
goldsmith|craft|*
glazier|craft|*
instrument maker|craft|*
wheelwright|craft|*
locksmith|craft|*
apprentice|craft|*
journeyman|craft|*
woodcutter|forest|*
charcoal burner|forest|*
hunter|forest|*
fur trapper|forest|*
hermit of the woods|forest|*
herb gatherer|forest|*
miner|mine|*
mine foreman|mine|*
miner's wife|mine|F
quarry worker|mine|*
fisher|sea|*
sailor|sea|*
retired ship's captain|sea|*
shipwright|sea|*
lighthouse keeper|sea|*
salt maker|sea|*
merchant|road|*
peddler|road|*
caravan driver|road|*
carter|road|*
messenger|road|*
letter carrier|road|*
hired guard|road|*
horse dealer|road|*
cloth merchant|road|*
spice seller|road|*
traveling barber|road|*
acrobat|stage|*
traveling actor|stage|*
puppeteer|stage|*
fortune-teller|stage|*
storyteller|stage|*
wanderer who gave up keeping a dancing bear|stage|*
dancer|stage|*
poet|stage|*
soldier|soldier|*
old soldier|soldier|*
deserter|soldier|*
soldier who came home maimed|soldier|*
captain|soldier|*
border sentry|soldier|*
sellsword|soldier|*
archer|soldier|*
recruiting clerk|soldier|*
fallen knight|soldier|*
army cook|soldier|*
physician|learning|*
traveling healer|learning|*
midwife|learning|F
scribe|learning|*
teacher|learning|*
student|learning|*
mapmaker|learning|*
bookseller|learning|*
stargazer|learning|*
petition writer|learning|*
one who thinks they know everything|learning|*
hearth keeper|faith|*
hearth keeper who broke the vow|faith|*
pilgrim to the Hearth|faith|*
mourner|faith|*
gravedigger|faith|*
one fulfilling a vow|faith|*
tax collector|state|*
judge|state|*
jailer|state|*
prisoner|state|*
palace servant|state|*
envoy|state|*
patrol guard|state|*
bridge keeper|state|*
border clerk|state|*
executioner|state|*
spy|state|*
noble|noble|*
noble family's youngest|noble|*
ruined rich man or woman|noble|*
steward|noble|*
chambermaid or valet|noble|*
noble's bodyguard|noble|*
someone important in disguise|noble|*
thief|shadow|*
pickpocket|shadow|*
swindler|shadow|*
dice player|shadow|*
bandit|shadow|*
smuggler|shadow|*
moneylender|shadow|*
horse thief|shadow|*
fake physician|shadow|*
fake pilgrim|shadow|*
killer for hire|shadow|*
fresh out of prison|shadow|*
former bandit, not anymore|shadow|*
beggar|margin|*
false beggar|margin|*
homeless wanderer|margin|*
migrant|margin|*
one who lost everything in a fire|margin|*
widowed traveler|margin|*
one searching for a lost brother or sister|margin|*
young adult who ran away from home|margin|*
stranger who won't talk about themselves|margin|*
washerwoman|margin|F
ragpicker|margin|*
deaf or mute traveler|margin|*
blind traveler|margin|*
newlywed|family|*
engaged to be married|family|*
parent traveling with children|family|*
on the way to see a grandchild|family|*
pregnant traveler|family|F
mother looking for a bride for her son|family|F
father taking his grown daughter to her wedding|family|M
one of a pair of twins|family|*
on the last journey of their life|family|*`).map(x => { const [ad, s, c] = x.split('|'); return { ad, s, c }; });
exports.ahlak = [['good-hearted', 24], ['ordinary', 34], ['looks after number one', 16], ['ill-meaning', 9], ['seems bad, is good', 9], ['seems good, is not', 8]];
exports.yore = [['Crownhold', 14], ['Saltmere', 14], ['the mountains', 10], ['the Hushwood', 9], ['Dustwick', 9], ['Crookbrook', 14], ['Blackpit', 9], ['Wolfgate', 8], ['the road', 9], ['the Farside', 4]];
exports.iliski = {
  karma: ['meeting for the first time', 'meeting for the first time', 'meeting for the first time', 'got to know each other at the inn', 'old friends', 'traveling companions', 'one is the other\'s customer', 'rivals in the same trade', 'one owes the other money', 'old enemies', 'distant relatives', 'from neighboring villages', 'meeting again after years', 'one has recognized the other and hides it'],
  calisan: ['have worked at the same inn a good while', 'one has just started', 'get along well', 'on frosty terms today', 'one is teaching the other the job', 'like brother and sister', 'don\'t trust each other'],
  cift: ['newlyweds', 'married twenty years', 'secret lovers', 'former lovers', 'engaged', 'one is in love, the other has no idea', 'a married couple about to part', 'an old couple'],
  aile: ['father and grown son', 'mother and grown daughter', 'two siblings', 'grandfather and grown grandchild', 'mother-in-law and daughter-in-law', 'uncle and grown nephew or niece', 'stepsiblings', 'father and grown daughter'],
  cocuklu: ['mother and her child', 'father and his child', 'grandfather and grandchild', 'grandmother and grandchild', 'a traveler\'s child and someone who works at the inn', 'a child apprentice and the master', 'siblings, one still a child', 'a child and a traveler they don\'t know'] };
const S = ['common room'], M = ['kitchen', 'cellar'], B = ['garden', 'by the well'], HER = ['common room', 'common room', 'common room', 'common room', 'kitchen', 'garden', 'stable', 'front door', 'guest room'];
exports.konu = [
G('food', { yer: ['common room', 'common room', 'kitchen'], c: 1 }, `
too much salt in the soup
the dish everyone's mother made and nobody can get right
the last piece of meat
tasting something for the first time
whether the bread is stale or fresh
what to eat on the road
sending a plate back
arriving hungry and hiding it
a custom before the meal
not trusting the mushroom dish
setting an extra plate
someone who has sworn off a certain food
what people ate in the famine
whose region has the better cheese
someone who eats an astonishing amount`),
G('drink and coffee', { yer: S }, `
whether the wine has been watered
someone who changes when they drink
someone trying to give up drink
a serious argument about beer foam
coffee being new, and not getting used to it
how they take their tea
the first time they got drunk
whose name to raise a glass to
reaching the bottom of the barrel
a drinking debt
saying drunk what they can't say sober
sitting down with someone who drinks alone`),
G('rooms and sleep', { yer: ['guest room', 'upstairs hallway', 'common room'], c: 1 }, `
no rooms left, what now
a roommate who snores
something found under the pillow
a noise in the night
haggling over the room price
two strangers forced to share a room
a guest who always wants the same room
the locked room nobody is ever given
telling a dream
someone who can't sleep and comes down at midnight
not enough blankets
the room facing the road and the room facing the garden
asking to be woken early`),
G('the road', { yer: ['common room', 'front door', 'stable'], c: 1 }, `
which road is safer
a cart stuck in the mud
getting lost
the long way round because of a broken bridge
how many days they have been traveling
a companion who suddenly disappeared
something strange seen on the road
a wrong signpost
a traveler who won't say where they are going
someone who died on the way and the grave they dug
blistered feet
leaving at night or in the morning
someone out of their village for the first time
someone who makes the same journey every year
a destination that isn't there anymore
the way home feeling longer`),
G('animals', { yer: ['stable', 'stable', 'garden', 'front door'], c: 1 }, `
a lame horse
a dog that lost its owner
what to look for when buying a horse
the inn's cat
a stubborn mule
someone who has to sell their horse
grieving for an animal
wolves howling
a hen that won't lay
animals sensing things before people do
whether to keep an old horse or put it down
a thrown horseshoe
a difficult horse that is calm with only one person
a bird that got inside
one sheep short in the count`),
G('money and debt', { yer: S }, `
asking to pay later
who pays the bill
being short-changed
a false coin
someone who comes to repay a debt years later
where borrowing at interest ends
someone whose purse was stolen
leaving something as a pledge
prices going up
finding a small fortune
a fight over an inheritance
a tip that is too small or too large
letting slip where they keep their money
a worker who was never paid
being rich once and poor now
a stranger who buys everyone dinner`),
G('work and craft', { yer: ['common room', 'common room', 'front door'], c: 1 }, `
the hardest part of the job
bad blood between master and apprentice
not wanting the father's trade
doing work nobody sees
coming across something they made years ago
a worse craftsman who earns more
an injury from the work
asking for a trade secret
being refused work for being a woman, or young, or a foreigner
finishing the last job and giving it up
turning down a job
a wrong measurement
the smell of the trade that won't wash off
a master whose hands have begun to shake
working even in one's dreams
an order nobody came to collect`),
G('land and harvest', { yer: ['common room', 'common room', 'front door', 'garden'], rolS: ['soil'], c: 1 }, `
no rain
losing the field to the landowner
neighbors helping at harvest
having to eat the seed grain
a boundary stone that moved
locusts, hail, frost
leaving the land for good
trying a new kind of seed
the death of the ox
something old turned up by the plow
whose tree it is
a tax bigger than the harvest
city people not understanding the village, and the other way round
a fight over whose turn it is for the water`),
G('the forest', { yer: S, rolS: ['forest'], c: 1 }, `
getting lost in the woods and the rules of the woods
feeling sorry for an animal they shot
nursing a wounded animal
talking about someone who lives in the forest
which side of the tree the moss grows on
poisonous plants
the tree that must not be cut
spending a night in the woods
the wrong animal in the trap
how quiet the forest is
months alone beside a charcoal kiln
finding a human footprint in the forest`),
G('the mine', { yer: S, rolS: ['mine'] }, `
getting out of a cave-in alive
the friend who didn't get out
the air down there, and the cough
telling time in the dark
wages being cut
miners who put down their tools and walked out
sounds heard underground
not wanting a son to go down
the first time down
a rumor of a small vein of gold`),
G('the sea', { yer: S, rolS: ['sea'], c: 1 }, `
describing the sea to someone who has never seen it
cargo thrown overboard in a storm
a sunken ship
customs of faraway countries
the ones who wait on shore
the smell of fish
not being able to sleep on land
the punishment for stealing on a ship
finding the way by chart and stars
what is done with those who die at sea
someone left behind in a port
a sailor who can't swim`),
G('soldiers and war', { yer: ['common room', 'common room', 'stable', 'front door'], rolS: ['soldier'] }, `
coming home and not being recognized
not wanting to talk about the war
talking about the war too much
a moment shared with an enemy soldier
signing up
whether to run or stay
taking a dead friend's things to the family
disobeying an order
falling asleep on watch
people who got rich from the war
an army passing through the village
the jokes of someone who lost an arm or a leg
the commander's mistake
nobody knowing why the war started
no letters from a soldier
soldiers without work now that there is peace
two people who once faced each other across a battlefield sharing a table`),
G('palace and power', { yer: S }, `
people who have never seen the king describing him
a new decree
who pays the taxes and who doesn't
what it is like to work in the palace
bribes
an honest judge
an unjust sentence
someone who talks rebellion being hushed
a noble sitting at a peasant's table
a petition to the king
whether the old king was better or the new one
a bet on who will take the throne
what the guard at the door thinks
an official ashamed of his duty
being thrown out of the palace`),
G('crime', { yer: S, ton: ['everyday', 'funny', 'dark', 'painful'] }, `
a purse gone from the table
a thief explaining why they steal
trying to sell stolen goods
running into an old accomplice
being mistaken for a wanted person
recognizing a wanted person
paying bandits to be left alone
a good story told about a bandit
realizing they have been swindled
a swindler getting swindled
loaded dice
the silence of someone who watched a hanging
years spent in prison
someone else taking the blame
who was behind a murder
an old criminal trying to live honestly
carrying contraband
turning down a crooked offer`),
G('fights and tension', { yer: ['common room', 'common room', 'front door', 'stable'], sert: 1, ton: ['everyday', 'funny', 'dark', 'painful'] }, `
taking someone's seat
a look that was taken the wrong way
a spilled drink
an insult to someone's home
an insult to someone's mother or father
a song cut short
being accused of cheating
being made to wait
an old score reopened
a drunk picking on people
a slap on the back that went too far
a knife laid on the table
trying to pull two people apart
picking up the broken pieces after a fight
the morning after a beating
choosing not to fight
how far an insult may go
waiting for an apology`),
G('matters of the heart', { yer: ['common room', 'garden', 'front door', 'stable'], kadro: 'cift' }, `
liking someone at first sight
not being able to say it
telling the wrong person
realizing they are not wanted
falling for someone who is only passing through
someone waiting for them back home
having to marry somebody else
seeing an old love with a new husband or wife
finding out they were cheated on
hiding that they have cheated
a plan to run away together
the first words after a quarrel
a marriage proposal
a habit still being discovered after twenty years of marriage
seeing off the one they love
two friends in love with the same person
someone who shows love by doing chores
love that comes in old age
a small lie to a loved one that keeps growing`),
G('the hostesses and their tables', { yer: S, kadro: 'eglence' }, `
a customer who only wants to talk
that good company has its price
putting a customer who goes too far in his place
teaching someone to dance
the money put aside, and what it is for
hiding what she does for a living in letters home
the weight of a secret a customer told her
two hostesses looking out for each other
thinking of giving up this work
an answer to someone who looks down on her
a customer who shows respect
the end of a long night
a mend in the dress
an old acquaintance finding her here`),
G('family', { yer: HER, kadro: 'aile' }, `
what the father never said
one child being favored over another
running away from home and coming back
who will look after the old parents
the new bride and the mother-in-law
the dead mother's cooking, sayings, songs
being the stepchild
paying a brother's debts
the only thing they inherited
making peace after years
a marriage the family doesn't want
finding out what the father did
being the last of the family trade
the first journey they have taken together`),
G('with children', { yer: ['common room', 'garden', 'stable', 'kitchen'], kadro: 'cocuklu', c: 1, ton: ['warm', 'everyday', 'funny'] }, `
a child's endless questions
a lost toy
wanting to pet the horse
being afraid of the dark
not liking the food
a child repeating a word in the wrong place
spilled milk
asking for a story
the first tooth to fall out
counting the stars
wanting to hide an animal and take it home
a child's honesty embarrassing the grown-ups
being bored of traveling
the first day helping a craftsman
sharing with a brother or sister
learning letters
a snowball
a lost child who has been found`),
G('grief and death', { yer: ['common room', 'garden', 'guest room', 'front door'], ton: ['painful', 'warm', 'dark'] }, `
saying the dead person's name for the first time
not knowing where the grave is
not knowing what to do with their things
being ashamed that the grieving is over
admitting they can't grieve
last words
a traveler who died at the inn
asking how to tell a child about a death
coming back to the same place years later
a sick person working out how long they have
a funeral reached too late
paying a dead person's debt
a funeral where nobody cried`),
G('illness and the body', { yer: ['common room', 'guest room', 'kitchen'], rolS: ['learning', 'inn', 'margin'], c: 1 }, `
a tooth that has to come out
a traveler with a fever
whether it is catching or not
an old wives' remedy that works
an expensive medicine that doesn't
stitching a wound
eyes growing old
getting used to a disability
not trusting physicians
hot water for a birth
people who don't want a sick person at the inn
forty cures for a headache
corns, backs and knees`),
G('weather and seasons', { yer: HER, c: 1 }, `
the road closed by snow
stranded by rain
too hot to sleep
who can tell a storm is coming
the first snow
spring cleaning
finding the way in fog
a tree struck by lightning
a winter that won't end
the temper of the wind
a place in the shade
a frozen well`),
G('rumors and strange things', { yer: ['common room', 'common room', 'stable'], soylenti: 1 }, `
a light that walks in the forest
someone said to know the future
a child whose touch heals
the ghost of the inn
a well that talks
a knight who says he killed a dragon
what an eclipse means
a cursed object
that the king is really dead
treasure buried in the old ruin
a lonely man taken for a werewolf
knocking heard in the mine
a dream that came true
not believing in fortunes but listening anyway
a woman driven out as a witch
something odd seen in the sky`),
G('beliefs and customs', { yer: ['common room', 'front door', 'kitchen'], c: 1 }, `
never spitting in the hearth
not standing on the threshold
getting ready for Hearthnight
whose name to say on Naming Night
keeping a vow
breaking an oath
the keepers who stay silent for seven years
losing one's faith
laughing at another place's custom, then feeling ashamed
a lucky charm
telling a bad dream to running water
the rules of being a guest`),
G('music, tales and games', { yer: S, c: 1 }, `
a song everyone knows with different words
asking for a song nobody wants to hear
not liking how the story ends
the bard and a listener trading barbs
hearing your own story in a song
arm wrestling
a slow, serious board game
a trick taught over a game of stones
a riddle
someone with a fine voice who is too shy to sing
a string that snaps
a lying contest
not knowing how to dance`),
G('among the inn staff', { yer: ['kitchen', 'kitchen', 'cellar', 'garden', 'stable', 'common room'], kadro: 'calisan' }, `
who was late today
who broke the plate
sharing out the tips
passing a difficult customer to each other
the innkeeper's mood today
playing a prank on the new one
asking for time off
a meal eaten standing up
a workmate who cries in secret
wages that come late
someone thinking of leaving
getting ready in the morning
closing-time talk
whose turn it is to wash up
naming customers by their habits
what the inn was like in the old days
covering for a sick workmate
a former worker waiting at the door
counting stock in the cellar
a customer who says the same thing every day`),
G('the innkeeper\'s business', { yer: S, kadro: 'han' }, `
a customer who disputes the bill
sending away someone who starts fights
someone who wants to buy the inn
whether to open the door to a fugitive
a traveler with no money
how far the inn's name has spread
officials coming to count things
being compared to another inn
someone looking for work
something left behind
closing time
someone wanting the whole common room for an occasion
a stranger asking about the inn's former owner
fear of fire
keeping up with everyone on a crowded night`),
G('cleaning, laundry, the bathhouse', { yer: ['bathhouse', 'garden', 'by the well', 'upstairs hallway'], ton: ['everyday', 'funny', 'warm', 'painful'] }, `
a stain that won't come out
something found in the laundry
a traveler who hasn't washed in months
running short of soap
walking in with muddy boots
gossip at the well
pretending not to see a tear in someone's clothes
clothes stolen during a bath
nobody knowing who does the sweeping
wine spilled in the bed
a lice scare`),
G('the past and regret', { yer: ['common room', 'common room', 'garden', 'stable'] }, `
regretting something they never did
regretting something they did
who they wanted to be when young
changing one's name
walking past the old house
trying to put right a wrong done to someone
a place they can't go back to
someone they never forgave
a brave thing they never told anyone about
admitting cowardice
a question answered years later
a promise to come back one day`),
G('dreams for the future', { yer: ['common room', 'garden', 'front door'], c: 1, ton: ['warm', 'everyday', 'funny', 'painful'] }, `
the shop they'll open one day
a place they want to see
someone who belittles their dream
getting what they dreamed of and not being happy
drawing the plan of their own house
what they'd do if they were rich
wanting to learn to read
wanting to be remembered
someone who says they have no dreams at all
an abandoned dream coming up again`),
G('strangers and prejudice', { yer: S }, `
someone found out to be from the Farside
being laughed at for an accent
what people say about mountain folk
misreading a foreigner's custom
talking to someone from another country for the first time
someone looked down on for looking poor
someone hated for looking rich
an honest person taken for a bandit
making fun of someone who reads books
trying so hard not to look at a disability that one stares
living next door to an old enemy after the war`),
G('friendship', { yer: HER, c: 1, ton: ['warm', 'everyday', 'funny', 'painful'] }, `
not recognizing a friend after years
a friend who has gone wrong
telling a friend a hard truth
borrowing from a friend
getting two friends to make up
a friendship made on the road
being jealous of a friend's success
laughing at the same joke for forty years
doing a favor and hiding it
seeing a friend off
a friendship between old and young
two people who can sit together without talking`),
G('letters and news', { yer: ['common room', 'front door'], ton: ['everyday', 'warm', 'painful', 'funny'] }, `
reading a letter to someone who can't read
softening what the letter says while reading it aloud
a letter that never came
a letter that reached the wrong person
having a letter written
news that is long out of date
being angry at the one who brings the news
news changing from mouth to mouth
a paper on the notice board
having good news and nobody to tell`),
G('garden and trees', { yer: B, c: 1, ton: ['warm', 'everyday', 'funny', 'painful'] }, `
a tree that won't bear fruit
who ate the tomatoes
a traveler asleep in the shade
names carved into the tree
planting a seedling and not being there to see it grow
the taste of the well water
a bee sting
the first shoot
naming a flower
not liking something new in the garden
how pointless it is to sweep up leaves`)];
// Everyday chores: who | where | what
exports.is = [
['cook', 'kitchen', `kneading dough
baking bread
simmering soup
cutting up meat
gutting fish
peeling onions
scrubbing pots
putting up pickles
setting cheese
boiling jam
pounding spices
feeding the kitchen fire
fetching supplies from the cellar
tasting the food
picking over greens
plucking a chicken
smoking meat
rendering fat
carrying a cauldron
sorting lentils
cracking eggs
sharpening knives
setting the staff table
putting leftovers aside`],
['server', 'common room', `taking an order
carrying a tray
wiping a table
lining up glasses
mopping up a spilled drink
collecting the bill
lighting candles
greeting a new arrival
pushing tables together
clearing empty plates
getting a drunk to sit down
talking a fight down
straightening chairs
pouring wine
running after someone with something they forgot
rolling a barrel up from the cellar
having a debt written down
shutting the door against the cold`],
['cleaner', 'upstairs', `sweeping a room
changing sheets
airing pillows
washing the stairs
cleaning a window
finding things under a bed
collecting candle stubs
polishing a door handle
carrying buckets
beating a mattress
putting a forgotten thing in the chest
dusting
shaking out a rug
blocking a mouse hole`],
['stablehand', 'stable', `grooming a horse
feeding the horses
carrying straw
checking a hoof
mending a saddle
walking a horse
filling the trough
sweeping the stable
calming a difficult horse
washing a cart
greasing a wheel
bringing in a new horse
saddling a departing horse
waking a traveler in the hayloft
hanging a lantern
sitting up with a mare in foal`],
['innkeeper', 'common room', `counting the takings
checking a barrel
opening up the inn
tending the hearth
greeting customers
handing over a room key
going through the debt book
mending a broken chair
straightening the sign
walking a troublemaker to the door
haggling with a supplier
putting out the candles at night
pinning a paper on the notice board
hearing out a traveler's troubles
walking round the garden
paying the staff`],
['bard', 'common room', `tuning the lute
singing a song
trying out a new song
replacing a broken string
taking a request
passing the hat
going from table to table
quietly writing lyrics
keeping time for the dancers
drinking linden tea to rest the voice`],
['hostess', 'common room', `chatting with a customer
dancing
joining in a song
listening to someone's troubles
mending a dress
combing her hair
joining a game
seeing off someone who goes too far
counting her money
braiding a friend's hair
resting her feet in the garden
practicing a dance step alone`],
['old drunk', 'common room', `settling into the chair
watching the door
getting the cup refilled
talking to nobody in particular
falling asleep at the table
counting old coins
giving a young person advice
looking at the weather through the window
breaking the bread in two`],
['traveler', 'common room', `warming up by the hearth
drying boots
eating soup
dipping bread in broth
digging through a saddlebag
unfolding a map
writing a letter
dozing at the table
playing dice
playing a game of stones
arm wrestling
waiting for a friend
bandaging a wound
counting the coins in a purse
drinking coffee
asking for water
reading the notice board
chatting up the next table
sharing a meal
joining in a song
rubbing a sore foot
guarding their baggage
haggling over a room
drying a hat`],
['traveler', 'garden', `drinking from the well
washing their face
sleeping in the shade
washing clothes
picking a pear
looking at the stars
watering a horse
smelling a flower
petting the cat
stepping out for air
watching the rain
skipping stones
carving a name in the tree
reading a letter on the bench`],
['traveler', 'guest room', `testing the bed
opening the window
unpacking
wedging the door shut from inside
darning a sock
keeping a diary
lighting a candle and sitting quietly
pacing, unable to sleep
packing in the morning
hiding something under the pillow
hanging a shirt to dry`],
['traveler', 'front door', `unloading
tying down a load
saying goodbye
asking the way
looking at the sky
waiting for a cart
changing a wheel
feeding the dog at the door
scraping mud off boots
setting off`],
['one of the inn staff', 'garden', `watering vegetables
picking tomatoes
weeding
collecting eggs
feeding the chickens
hanging out washing
taking in washing
chopping wood
stacking wood
sweeping leaves
drawing water from the well
mending the fence
planting seedlings
cleaning the coop
shoveling snow
scattering ash on ice
heating water for the bathhouse
checking the beehive
laying pears in a basket
turning the compost`],
['a craftsman', 'front door', `sewing up a broken strap
painting the sign
laying a roof tile
changing a door hinge
shoeing a horse
hooping a barrel
making a chair
sharpening and selling knives
cleaning the chimney
fitting a windowpane
straightening the signpost
setting out wares`]].map(([kim, yer, t]) => ({ kim, yer, t: L(t) }));
// Events at the inn (outcome is never fixed)
exports.olay = L(`
a wanted person hides at the inn while guards stand at the door
snow closes the road for three days
two feuding families in the same room on the same night
a birth begins
an old traveler doesn't wake up
the takings come up short
the hearth almost goes out
a small fire breaks out
a fight gets out of hand and a table is smashed
a judge holds court in the common room
a wedding party is stranded
someone important in disguise is recognized
the tax collector counts the barrels
a traveler who can't pay offers to work
a caravan takes every room
the bard and a rival bard compete
a chest nobody claims
the owner of the unclaimed chest arrives
the inn's cat goes missing
the well water turns cloudy
mice overrun the cellar
a customer thinks they have been poisoned
a fake physician goes into business
recruiters arrive
a wounded soldier collapses at the door
a mother asks after her son
someone fleeing their betrothed takes shelter
the abandoned betrothed arrives
two travelers claim the same object
a big loss at dice
a thief is caught in the act
the wrong person is taken for a thief
bandits demand protection money
a bandit eats supper and harms nobody
what the fortune-teller said comes true
a storm takes part of the roof
a foal is born in the stable
a horse is stolen
a secret letter is dropped and somebody finds it
someone missing for years turns up
one of the staff quits
a new worker is tried out
the inn tries to impress a noble with its food
a caravan driver falls ill and people fear it is catching
traveling actors put on a play in the common room
a truth is spoken inside the play
a drunk tells everybody's secrets
a couple makes up
a couple parts
someone comes to repay a debt
a child goes missing and is found safe
an envoy and a peasant end up at the same table
a traveler wanted because of a book
something old is dug up in the garden
a sound comes from the locked room
an army's vanguard reserves beds
the king is said to be passing, and doesn't
the king is said not to be passing, and does
an offer to buy the inn
a rival inn spreads gossip
a traveler pays for a lifetime of meals in advance
Hearthnight is celebrated
Naming Night, the names are spoken
the Long Table is laid
Threshold Day, the doors are painted
an evening when everybody falls silent
a joke goes too far
someone taken for a beggar turns out to be rich
someone taken for rich turns out to be penniless
a prisoner and the guard have supper
a prisoner escapes
a prisoner could escape and doesn't
a dog won't leave the doorstep
terrible news arrives
wonderful news arrives
hungry people crowd the door in the famine
migrant families spend the night in the garden
a flood gets into the cellar
one of the staff falls ill
a relative of one of the staff comes
a staff member's secret is sensed
every candle runs out and the room goes dark
too much food is cooked and shared with the neighbors
a traveler badmouths the inn
a painter draws the inn
an unlikely winner at arm wrestling
customers share their bread with striking miners
a weapon is laid on the table during supper
three knocks after midnight
a traveler is hauling their own gravestone
contraband is found in the cellar
a traveler won't set out because of a dream
two liars catch each other
the former owner's grandchild turns up
a traveler is gone in the morning
a notebook is left in the common room
an instrument is broken
a gift goes to the wrong person
something stolen is put back
an egg fight between two villages
a bird gets in and they argue whether it is lucky
puppies left at the door on a freezing night
an old soldier recognizes his commander`);
// News from outside: source | seed
exports.haber = L(`
Crownhold|the king has not been seen for a month
Crownhold|a new tax
Crownhold|suspicion of a poisoning at the palace
Crownhold|the queen's lost ring
Crownhold|a fire in the great library
Crownhold|a judge removed from office
Crownhold|a riot over the price of bread
Crownhold|a tower collapses
Crownhold|a duel between nobles
Crownhold|the palace is looking for a cook
Crownhold|whom the king is said to be marrying
Crownhold|a pardon for someone about to be executed
Crownhold|the foreign envoy's odd gift
Crownhold|a tournament
Crownhold|a beggar turns out to be a prince
Crownhold|a quarrel between the guilds
Crownhold|the great bell rings at the wrong hour
Crownhold|what the night watch saw
Saltmere|a missing ship came back without its crew
Saltmere|one man controls all the salt
Saltmere|a strange fruit from a faraway country
Saltmere|a whale washed up in the harbor
Saltmere|talk of pirates
Saltmere|a raid on the dice houses
Saltmere|the lighthouse keeper has disappeared
Saltmere|a merchant goes bankrupt
Saltmere|a ship held off shore for fear of disease
Saltmere|the dockers stop work
Saltmere|a statue pulled out of the sea
Saltmere|the richest merchant marries
Saltmere|someone selling false maps
Saltmere|the great storm
the Hushwood|hunters found tracks nobody can name
the Hushwood|bandits stopped the tax wagon
the Hushwood|a woodcutter who vanished
the Hushwood|the light that walks at night
the Hushwood|wolves came down to the village
the Hushwood|a secret village in the forest
the Hushwood|the great fire
the Hushwood|a sacred tree cut down
the Hushwood|someone came out of the forest and does not speak
the Hushwood|treasure hunters
the Hushwood|hunters and charcoal burners at odds
Wolfgate|a sentry shot at the border
Wolfgate|peace talks
Wolfgate|word that soldiers will be called up
Wolfgate|a gang taking people across the border
Wolfgate|a couple from both sides of the border marry
Wolfgate|an avalanche closes the pass
Wolfgate|the commander disobeys an order
Wolfgate|an exchange of prisoners
Wolfgate|Farside villagers take refuge in the fort
Wolfgate|soldiers of both sides play ball together
Fordwater|the bridge is to be rebuilt
Fordwater|the river floods
Fordwater|old war gear found in a field
Fordwater|voices heard at the ruined bridge
Fordwater|the ferryman doubles his price
Fordwater|a chest pulled from the river
Blackpit|a cave-in at the mine
Blackpit|the miners' march
Blackpit|a new vein is found
Blackpit|a foreman who refuses to let children work underground
Blackpit|the coughing sickness
Blackpit|the mine owner runs off
Blackpit|knocking from inside the wall
Blackpit|an old chamber found underground
Dustwick|the landowner and the villagers go to court
Dustwick|the village well runs dry
Dustwick|strangely colored rain on the village
Dustwick|a hundred-year-old woman gets married
Dustwick|a wrestling match between villages ends in a brawl
Dustwick|locusts on the fields
Crookbrook|the mill burns down
Crookbrook|two neighbors and their ten-year lawsuit
Crookbrook|a gold ring found at the butcher's
Crookbrook|the man they called the village fool turns out to be right
Crookbrook|a bride who vanished at her wedding
Crookbrook|a pumpkin of record size
Crookbrook|the village head's donkey is stolen
Crookbrook|a voice that speaks from the well
the Silents|the keepers break their silence
the Silents|the flame of the Hearth changes color
the Silents|a new high keeper is chosen
the Silents|a much-disputed new keeper
the Silents|the offering money goes missing
the roads|the bridge keeper's bribes
the roads|a caravan robbed
the roads|a false checkpoint on the road
the roads|a sickness going round, villages shutting their gates
the roads|someone who helps everybody and gives no name
the roads|masterless soldiers holding up travelers
the roads|the traveling actors' banned play
the roads|a fortune-teller whose three predictions came true
the roads|a messenger who vanished
the roads|two inns fighting over customers
the roads|false coins going round
the roads|families on the move
the Farside|a struggle for the throne in the Farside
the Farside|famine in the Farside
the Farside|a Farside physician stops an epidemic
the Farside|what they say about us in the Farside
the Farside|a Farside noble who fled to us`).map(x => x.split('|'));
exports.asama = ['first heard', 'growing', 'at its height', 'outcome', 'echo, months later'];
exports.kivilcim = L(`
the debt book
an empty wine barrel
an ember in the hearth
the bell over the door
a torn paper on the notice board
dregs at the bottom of the cup
candle soot
a name carved into the table
the smell of saddle leather
footsteps in the hallway
the rattle of dice
a broken lute string
a notch in the counter
a forgotten umbrella
road dust
a horse neighing outside
a freshly swept corner
the door of Room Four
the pear tree
a broken seal
a rusty helmet
a cup left half full
a draft under the door
a sack of lentils
a hoofprint`);
