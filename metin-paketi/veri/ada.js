const { L } = require('./ortak.js');
const G = (g, o, t) => ({ g, ...o, t: L(t) });
// On the island the past matters more than the trade: background | class | sex
exports.rol = L(`
the first to settle the island|first|*
born and raised on the island|native|*
came later and stayed|newcomer|*
staying one winter, then leaving|newcomer|*
washed ashore in a storm|newcomer|*
married into the island|newcomer|*
used to be a carpenter|skilled|*
used to be a sailor|skilled|*
used to be a farmer|skilled|*
used to be a cook|skilled|*
used to be a soldier|skilled|*
used to be a teacher|skilled|*
used to be a tailor|skilled|*
used to be a blacksmith|skilled|*
used to be a physician's helper|skilled|*
used to be a merchant|skilled|*
used to be a shepherd|skilled|*
used to be a fisher|skilled|*
used to be a musician|skilled|*
used to be a thief, and hides it|skilled|*
used to be rich|skilled|*
not really good at any one thing|skilled|*
ran away from the city|newcomer|*
ran away from someone|newcomer|*
came after losing someone close|newcomer|*
came for a reason they don't give|newcomer|*
left the island once and came back|native|*
wants to leave the island|native|*
has never left the island|native|*
trader who calls in by boat|visitor|*
friend who calls in by boat|visitor|*
married and moved away, back for a visit|visitor|*`).map(x => { const [ad, s, c] = x.split('|'); return { ad, s, c }; });
exports.ahlak = [['good-hearted', 30], ['ordinary', 42], ['looks after number one', 12], ['ill-meaning', 4], ['seems bad, is good', 7], ['seems good, is not', 5]];
exports.yore = [['islander', 40], ['seafaring', 20], ['farm country', 20], ['city', 20]];
exports.iliski = {
  karma: ['live in the same house', 'live in the same house', 'neighbors', 'neighbors', 'one has just come to the island', 'old friends', 'fell out long ago', 'came here together', 'neighbors for years', 'one is teaching the other a job'],
  cift: ['newlyweds', 'married for years', 'one is in love, the other has no idea', 'secret lovers', 'a married couple trying to make up', 'the island\'s two lonely ones, slowly growing closer', 'an old couple'],
  aile: ['father and grown son', 'mother and grown daughter', 'two grown siblings', 'grandfather and grown grandchild', 'grandmother and grown grandchild', 'mother-in-law and daughter-in-law', 'father-in-law and son-in-law', 'father and grown daughter'],
  cocuklu: ['mother and her child', 'father and his child', 'grandfather and grandchild', 'grandmother and grandchild', 'big sister and little brother or sister', 'a child and a grown-up neighbor', 'two children with a grown-up nearby'] };
const HER = ['in the house', 'in the house', 'kitchen', 'outside the house', 'garden', 'field', 'shore', 'jetty', 'by the well', 'the grove', 'by the mill', 'the hill'];
const EV = ['in the house', 'in the house', 'kitchen', 'outside the house'];
exports.konu = [
G('building a house', { yer: ['outside the house', 'in the house', 'the hill'], c: 1 }, `
where the house should stand
which way the door should face
sleeping the first night without a roof
a leaking roof
a crooked wall
how big the window should be
adding another room
the spot in the house that creaks
the first stone laid for the threshold
whether a house should have a name
the smoke filling the room when the fire is first lit
making one's own bed
who gets which room
the one who built it thinking the house is theirs
taking down the old house
feeling strange inside once the house is finished`),
G('things newly made', { yer: ['outside the house', 'garden', 'shore', 'the hill', 'jetty'], c: 1 }, `
a fence that wasn't there yesterday
where a newly planted tree stands
not liking the way the bench faces
being shy of using the new bridge
the lantern shining into the window
the well being in the wrong place
a path that wanders
what the statue is supposed to look like
loving the new thing and showing it to everyone
not wanting the new thing and moving it
taking the new thing apart for firewood
missing the old corner
getting used to the new thing
making the jetty longer
who the swing was made for
the coop being too close to the house`),
G('food and table', { yer: ['kitchen', 'in the house', 'outside the house'], c: 1 }, `
being sick of fish every day
the last sack of flour
the first loaf coming out like a stone
who is going to cook
not being able to make it taste like mother's
one person missing at the table
running out of salt
borrowing something from the neighbor
cooking too much and giving it away
burning the food
arguing over a recipe
trying a new herb
craving something sweet
the thing nobody brings up at supper
giving the guest the last bite`),
G('housework', { yer: EV, c: 1 }, `
whose turn it is to wash up
the washing blowing away
the missing broom
ashes from the stove
patched trousers
the chore nobody wants
a thing that keeps moving from its place
a job promised and not done
the day the house gets cleaned
wet firewood
learning to sew
a forgotten bucket of water
a mouse in the house`),
G('field and garden', { yer: ['field', 'garden'], c: 1 }, `
stony ground
the first shoot
arguing over what to plant
waiting for rain
birds eating the seed
the biggest pumpkin
a poor harvest
too good a harvest
the tree's first fruit
weeds
earthworms
letting the ground rest
whether planting flowers is a waste
breaking a sapling and not being able to say so`),
G('sea and fishing', { yer: ['shore', 'jetty'], c: 1 }, `
the big one that got away
a torn net
the color of the sea
something washed ashore
a boat that leaks
learning to swim
falling asleep to the sound of the waves
taking the boat out too far
the tide
someone who never goes fishing
not liking the sea
a paper in a bottle
seagulls
skipping stones`),
G('animals', { yer: ['garden', 'outside the house', 'shore'], c: 1 }, `
the chickens getting out
the goat eating the washing
whose cat it is
the dog choosing one person
counting eggs
giving an animal a name
whether an animal with a name can be eaten
a sick animal
the bees
the death of an animal
a newborn lamb
a bird's nest
the hour the rooster crows`),
G('weather and seasons', { yer: HER, c: 1 }, `
getting ready for a storm
counting the damage after a storm
the first snow
winter on the island
how they know spring has come
doing no work in the heat
a voice in the fog
whether the firewood will last
a rainbow
which way the wind blows
the cold two winters ago
a starry night`),
G('loneliness and longing', { yer: HER, ton: ['warm', 'painful', 'everyday'] }, `
the people left behind
a street back home
the boat that doesn't come
having nobody to talk to
being alone even among people
how the house sounds with someone gone
writing to an old address
telling why they came to the island
whether they want to go back
realizing this place is home
a dead person's song
the question nobody asked`),
G('marriage and love', { yer: ['in the house', 'shore', 'garden', 'jetty', 'the hill'], kadro: 'cift' }, `
not being able to say it
a chore done without a word
a small gift
a forgotten day that mattered
jealousy
having the same quarrel for the tenth time
the first word after a quarrel
a marriage proposal
growing old together
suspecting they have been cheated on
confessing to an affair
starting to sleep apart
the day they first met
one of them wanting to leave the island
getting used to each other's ways
whether to have a child
things not being what they were
a quiet evening
the other one's snoring`),
G('family', { yer: EV, kadro: 'aile' }, `
being like one's father
a mother who interferes too much
a brother or sister who was favored
wanting to move out and build one's own house
a grown child who wants to leave the island
an old father who won't stop working
the new bride's way and the mother-in-law's way
an inherited tool
a family secret nobody told
two siblings who won't make up
who the grandchild takes after
what the father was like when young
the mother's illness
a thank-you left unsaid for years`),
G('with children', { yer: HER, kadro: 'cocuklu', c: 1, ton: ['warm', 'everyday', 'funny'] }, `
a child's endless questions
first steps, first words
a lost toy
refusing to go to sleep
asking for a story
what lies across the sea
a small fib
a broken jug
doing a job alone for the first time
being afraid of the dark
jealousy between siblings
naming the animals
playing in the mud
learning letters
the first fish
what they'll be when they grow up
showing a picture they drew
climbing a tree
a tooth falling out
misbehaving at the table
letting slip a grown-up's secret
a wonky thing they made themselves`),
G('neighbors', { yer: ['outside the house', 'garden', 'by the well', 'jetty'], c: 1 }, `
a borrowed tool that never came back
where the boundary runs
noise
trying to outdo each other in favors
not liking the neighbor's way of doing things
three days without a greeting
an excuse to make up
the queue at the well
walking into the neighbor's house unannounced
soup for a sick neighbor
a new neighbor
the empty house of a neighbor who left
a neighbor who sees everything`),
G('quarrels and hurt', { yer: HER, ton: ['everyday', 'funny', 'painful', 'dark'], sert: 1 }, `
a big fight over a small thing
a promise that wasn't kept
finding out they were talked about behind their back
feeling cheated out of what's theirs
damaging something that was lent
having the past thrown in their face
a harsh word that slipped out
always being belittled
a quarrel without raised voices
being forced to take sides
waiting for an apology
going to bed angry
coming within an inch of hitting someone`),
G('crime and secrets', { yer: HER, ton: ['dark', 'painful', 'everyday', 'funny'] }, `
supplies going missing
a theft everyone knows about and nobody mentions
a boat landing at night
a newcomer hiding their past
finding something buried
accusing the wrong person
whether a death was an accident
talk of driving someone off the island
confessing an old crime
what the one who knows the secret wants for keeping quiet
who the found purse belongs to`),
G('illness, old age, death', { yer: ['in the house', 'garden', 'the hill', 'shore'], ton: ['painful', 'warm', 'everyday'] }, `
a fever that won't break
a wound where there is no physician
hands and legs that don't do what they used to
starting to forget
where the grave should be
how the island changed after the first death
the dead person's chair
last wishes
a night of birth
getting well and being surprised by it
talking calmly about one's own death
getting someone in mourning to sit down and eat`),
G('work and craft', { yer: HER, c: 1 }, `
the handle of the axe
two people doing one job two ways
being no good with one's hands
a teacher's patience
turning the millstone
work that isn't appreciated
a job left half done
mend it or make a new one
making one's own tool
sharing out the work
someone who has a say in everything
being called a master for the first time`),
G('the outside world', { yer: ['jetty', 'shore', 'in the house'], c: 1 }, `
what the boat brought
haggling with the trader
news from outside
someone who wants to settle on the island
going to the mainland for a day
describing the noise of the city
a visitor who finds the island small
a visitor who is enchanted by the island
a letter
a visit from someone who married and left
saying goodbye`),
G('the island growing', { yer: ['the hill', 'outside the house', 'in the house', 'jetty'], c: 1 }, `
whether the island is too small or just enough
building a second house
not liking that it is getting crowded
the birth of the first child
whether there have to be rules
who gets to decide
a shared storehouse
the difference between the first to come and the last
giving the island a name
how a custom got started
this place being empty three years ago
children knowing this place differently from us`),
G('pleasure and play', { yer: ['outside the house', 'shore', 'in the house', 'the hill'], c: 1 }, `
the sound of the lute
a made-up song
a game of stones
who can throw farther
a joke nobody laughs at
a fall everybody laughs at
watching the sunset
a celebration
dancing
a lying contest
a story by the fire
sitting and doing nothing`),
G('dreams and thoughts', { yer: HER, c: 1, ton: ['warm', 'everyday', 'funny', 'painful'] }, `
something they want to do one day
another life
being forgotten on the island
what they'll leave behind
a strange dream
what the stars are
luck
wondering whether they are happy
days that all look the same
noticing they have changed`)];
exports.is = [
['one of the household', 'kitchen', `kneading bread
simmering soup
cleaning fish
boiling water
laying the table
washing dishes
making jam
counting supplies
chopping onions
making cheese
lighting the fire
hanging herbs to dry
getting breakfast
having a midnight snack`],
['one of the household', 'in the house', `making the bed
sweeping the floor
patching clothes
opening a window
lighting a candle
rummaging through a chest
reading a book
knitting socks
fixing the table
putting a pot under the leak
warming up by the fire
dozing
writing a letter
moving something to another place
combing hair in front of the mirror
hanging something on the wall`],
['someone from the island', 'garden', `weeding
watering
planting seedlings
picking tomatoes
feeding the chickens
collecting eggs
hanging out washing
mending the fence
sweeping leaves
pruning a tree
picking fruit
closing up the coop
planting flowers
sleeping in the shade
milking the goat`],
['someone from the island', 'field', `plowing
picking out stones
sowing seed
putting up a scarecrow
reaping
tying sheaves
winnowing
digging a water channel
carrying manure
carrying sacks`],
['someone from the island', 'shore', `casting a line
mending a net
gathering mussels
swimming
hauling in the boat
tarring the boat
collecting driftwood
skipping stones
dipping their feet in the water
drying fish
gathering shells
watching the sea
repairing the jetty`],
['someone from the island', 'the grove', `cutting wood
carrying wood
picking mushrooms
picking blackberries
listening to birds
stripping bark
choosing a green branch
clearing a path
digging up a sapling
sitting on a stump to rest`],
['someone from the island', 'by the mill', `grinding wheat
repairing a sail of the mill
sifting flour
waiting for wind
sewing a sack
dressing the millstone`],
['someone from the island', 'outside the house', `drawing water from the well
sharpening an axe
planing a board
oiling a hinge
climbing onto the roof
shoveling snow
sitting on the bench
making a chair
replacing a step of the ladder
giving the dog a bone
playing the lute
calling the neighbor over
putting oil in the lantern
looking out for the boat
whitewashing the wall`],
['child', 'outside the house', `building a tower of stones
chasing the cat
dropping a stone in the well to hear it
making mud pies
skipping rope
trying to help with the grown-ups' work
chasing a butterfly
telling a story to a little brother or sister
counting shells
drawing on the ground with a stick`]].map(([kim, yer, t]) => ({ kim, yer, t: L(t) }));
exports.olay = L(`
a storm takes the roof
someone swims to the island
a boat sinks, the one in it is saved
the first harvest
half the harvest rots
a small fire in the house
a birth
a death
a marriage
a separation
someone leaves the island in secret
someone who left returns years later
the well runs dry
something comes up out of the well
a chest washes ashore
a person washes ashore
supplies are stolen
it comes out who the thief is
two neighbors fall out over the boundary
people who fell out make up in a disaster
someone's past comes to light
a trader brings an odd object
winter drags on and the firewood runs out
a sickness on the island
a child goes missing and is found safe
the goat gets into the storehouse
a tree comes down
a new custom is born
a custom is given up
a great celebration
a joke goes too far
a quarrel gets out of hand
somebody wounds somebody
somebody confesses to a crime
somebody is falsely accused
an old letter is found
a new house is built
an old house is taken down
another room is added
something newly made pleases nobody
something newly made becomes everyone's meeting place
someone starts going to the same spot every day
a secret spreads to three people
an animal chooses its owner
the sea half freezes and nobody can come
a strange ship anchors offshore
the ship's people come ashore
something old and buried is found on the shore
an old person hands their work over to a young one
a young person wants to leave the island
a grandchild returns to the island
a forgotten birthday
something odd seen in the sky
someone whose dream came true
a fog that lasts a week
two people love the same person
a marriage proposal is turned down
an affair comes to light
a forgiveness nobody expected
a tool breaks and the work stops
one big job everybody does together
one lie runs the whole island
the island is given a name
birds descend on the crops
a glut of fish
a month without fish
a child reads for the first time
an old enemy comes to the island
the oldest person on the island leaves a story behind
one night everybody stays awake`);
exports.kivilcim = L(`
the creaking of the mill
wet sand
a gull's feather
water in the bottom of the boat
a salty rope
driftwood
a crab
a missing plank in the jetty
soot on the lantern glass
the goat's bell
wind on the hill
a sail far off
sea foam
fish hung up to dry
a crab in the bucket
potatoes that smell of earth
the door knocker of the first house
a gap in the garden fence`);
