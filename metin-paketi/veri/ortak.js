// Shared material for both worlds. One item per line.
const L = s => s.trim().split('\n').map(x => x.trim()).filter(Boolean);
exports.L = L;
exports.huy = `impatient|patient
timid|fearless
grave|cheerful
thick-skinned|easily hurt
lazy|unable to sit still
an easy liar|honest
humble|proud
tight-fisted|generous
unenvious|jealous
yielding|stubborn
slovenly|fussy about order
hard-hearted|soft-hearted
distant from family|devoted to family
rooted|hungry for freedom
careless about possessions|greedy for possessions
indifferent to gossip|worried about reputation
open to new ways|set in the old ways
untroubled|full of worries
gloomy|hopeful
never plans|always calculating
self-controlled|impulsive
quick to forget|slow to forgive
down-to-earth|a dreamer
incurious|nosy`.split('\n').map(x => x.split('|'));
exports.hal = L(`
tired
hungry
short of sleep
a little drunk
in good spirits
out of sorts
in a hurry
chilled to the bone
sore about something
bursting with something
far away in thought
has a headache
ashamed
waiting for news
fresh from a quarrel
looks lost
pleased with themselves
wilting from the heat
knows they forgot something, not what
has broken a promise
just over an illness
had a bad dream last night
has just come into money
penniless
wants to talk to nobody
looking for somebody to talk to
made themselves a promise today
homesick
suspicious
relieved`);
exports.istek = L(`
to ask for money without managing to say it
to be proven right
to be forgiven
to be left alone
not to be alone
to make the other laugh
not to let a secret slip
to finally tell a secret
to be praised
to hand off a chore
to keep the other from leaving
to find an excuse to leave
to learn the truth
not to hear the truth
to have a debt forgotten
to call in a debt
to prove themselves
to ask for help while looking strong
to test the other
to share an old memory
to soften bad news
to get bad news over with
to apologize without using the word
to hear an apology
to buy something cheap
to sell something dear
to change the subject
not to let the subject drop
to protect someone
to complain about someone
to get advice
to give advice
to hide their anger
to show their anger
to hide their admiration
to hide how scared they are
to take back something they said
to get a promise out of the other
for things to be the way they were
to finish work and go to bed
to put a mistake right
to put the blame on somebody else
to clear their name
to say thank you, and they are bad at it
to be sure someone is all right
to tell their own story
to hear the other's story
to find something out without seeming curious
to win the game
to forget for a while
a warm place
a fair share
to see something one last time
to talk the other out of it
to give the other courage
to teach what they know
to learn without admitting they don't know
not to break the peace
to say nothing
just to sit`);
// the way into the topic
exports.aci = L(`
told by someone it happened to for the first time
a wrong belief is corrected, and they accept it
a wrong belief is corrected, and they dig in
a wrong belief passes to the other person and nobody notices
opens through a childhood memory
happens in the middle of haggling
one exaggerates, the other knows it
one makes light of it, the other takes it to heart
two people remember the same event differently
one asks for advice they clearly won't follow
one teaches, the learner turns out better at it
the talk is about whose fault it was
the thing nobody will say sits in plain sight
one is joking, the other takes it seriously
one is serious, the other thinks it is a joke
an old debt gets in the way
someone dead is remembered
bad news comes out from inside good news
something good comes out from inside bad news
one is lying, and the listener loves the lie
one is telling the truth, and nobody believes it
an eavesdropper joins in
there is work in hand, and they talk without stopping it
they are waiting, and talking to pass the time
one uses a new word, the other asks about it
a comparison keeps growing longer
one hides a need out of pride, the other sees it
a small kindness is repaid
a small cruelty comes back around
one changes their mind and says why
one hides the fact that they changed their mind
a promise made years ago comes up
two ways of doing things, two customs, are compared
the money is being counted
they notice how much time has passed
one belittles the other's work
one brags about their work
one tells of their own mistake and it is funny
one tells of their own mistake and nobody laughs
a bet is made
a rule is being argued over
one gives a warning, and it comes too late
one asks too many questions
one answers with something else entirely
the history of an object is told
the reason for a habit is asked
a scar or an injury opens the subject
where someone comes from opens the subject
rain, cold or heat opens the subject
a smell or a taste opens the subject
a sound is heard and the talk starts there
one is on the eve of a decision
the decision is made, they talk about what follows
one regrets it
one knows they should regret it and doesn't
one says "a friend of mine" and means themselves
jealousy lies underneath
admiration lies underneath
fear lies underneath
poverty lies underneath
loneliness lies underneath
two people want the same thing
they misunderstand each other, and it clears up in the end
they misunderstand each other, and it never clears up
the old one learns from the young one
the young one learns from the old one
the knack of the job is explained
a superstition gets mixed in
seen as strange through a stranger's eyes
one is only now hearing what everyone knows
a rumor gets tangled in it
an offer is made and turned down
an offer is made and accepted
an old unfinished conversation goes on
it may be their last conversation, and one of them knows it
it is their first conversation, and they are weighing each other up
it would get worse if a third person didn't step in
it gets worse because a third person steps in
the one trying to comfort makes it worse
someone comforts by saying nothing useful at all
an everyday chore suddenly means something
a great matter is shrunk to an everyday chore
one has learned to keep quiet
one is only learning to speak up
a secret dream slips out
a sense of justice wakes up
a cunning trick works
a cunning trick backfires
someone's patience runs out
someone is unexpectedly gentle
someone is unexpectedly harsh
a thank-you lands
an apology fails to land`);
exports.bicim = L(`
small talk
one person tells it at length, the others break in
haggling
argument
teaching, showing how
pouring out one's troubles
gossip
teasing
questioning, pressing
bringing news
misunderstanding
confession
making up
saying goodbye
remembering
dividing up work
advice and what it gets in return
boasting and deflating
dithering
two people talking about a third`);
exports.son = L(`
a question goes unanswered
one gets up and leaves
work interrupts, the subject is left hanging
they laugh together
they part on bad terms
they agree, but not quite
it ends with an unexpected kindness
nobody says anything
one does the opposite of what they said at the start
the talk drifts somewhere else
one realizes what it was really about and doesn't say so
a promise is made
something is learned and used at once
something is learned, but wrongly
each keeps their own opinion
the quietest person has the last word
it ends on an ordinary sentence
it ends on a small gesture
the door goes, or somebody calls
it returns to the first subject, which now means something else
it is put off until tomorrow
one gives way and lowers their voice`);
exports.gorev = [ // [what changes, required effect, weight]
  ['someone learns something, rightly or wrongly', 'learns', 26], ['something shifts between two people', 'bond', 24], ['someone will not forget this', 'remembers', 18],
  ['a piece of news or a rumor changes hands', 'news', 14], ['someone makes up their mind to do something', 'intends', 10], ['a promise is made', 'promises', 5], ['a secret comes out, or is sensed', 'secret', 3] ];
exports.kivilcim = L(`
a cracked jug
the smell of wet wool
a missing button
a burnt crust
one glove of a pair
a rusty key
the bottom of the oil jar
a patched quilt
a notched knife
a bowl of soup gone cold
a pressed flower
dirt under the fingernails
a coat that smells of smoke
a creaking stair
a bucket on too short a rope
moldy cheese
the smell of fresh-cut wood
a crooked chair
a handful of walnuts
a fly on the windowpane
a split sack
salt-stained boots
a cobweb
a swallow's nest
a broken comb
a half-eaten apple
a tobacco pouch
an old bell
a pair of children's shoes
a candle about to go out
a whistle
a limping dog
a spoon with teeth marks
a scabbed knee
footsteps
a letter scratched into stone
a lock of hair
a fogged window
a dropped spoon
a pot tied shut with cloth
a door banging in the wind
a full moon
a trail of ants
milk still warm
mint
hands that smell of garlic
a cut finger
a dry cough
a blue bead
an extra plate set out
a face reflected in a bucket
a tree's lengthening shadow
a callus
a handful of cherry stones
an old hat
a muddy hem
beeswax
a mouse the cat brought in
soap suds
a half-knitted sweater
one light far off
a warm stone
snow on the doorstep
the eye of a needle
fig milk
a scale with a missing weight
a cardigan worn inside out
a bawling calf
a drawing in charcoal
fish scales
a rotten tooth
an egg on the windowsill
a pinch of salt
a shard of mirror
fresh-mown grass
a rusty nail
a rope knotted three times
dough gone sour
an old lullaby
a shirt buttoned wrong
a penknife
a sooty pot
cheese wrapped in leaves
a stone in the shoe
notches on a doorframe
an echo in the well
butter left in the sun
a gift never opened
dried-up ink
cabbages under snow
an egg with two yolks
a broom handle
wingbeats
a fistful of flour
wet straw
a single oar
a cradle being carried
a horn comb
a yawning cat
firewood on someone's back
a potato buried in hot ash
the last bite on the plate
worms after rain
a runny nose
a letter held at arm's length to read
spilled milk
a new pair of socks
a broken wheel
a trembling hand
a stone warmed in the palm
a ladder put up the wrong way round
ice clear as glass
the hum of bees
a dish of olives
a rusted lock
a yellowed letter
a child's odd question
an arm's length of rope
the forgotten words of an old song
fog
a falling star
wet paint
burn salve
a nail driven in crooked`);
// Three-part series: same people, three moments. How a person learns.
exports.dizi = L(`
that swearing does not count as a greeting everywhere|manners
that silence is not the same as agreeing|people
which mushroom is not for eating|nature
that someone they trusted does not keep their word|people
that work takes longer the more you rush it|work
how to hold a tool|work
that apologizing does not make you smaller|self
that nobody listens when they shout|self
that a so-called foreigner is much like them|prejudice
that something everyone believes is wrong|belief
that something they were sure of is wrong, though they deny it|belief
how to approach an animal|nature
that money does not settle everything|people
what being poor does to a person|people
that a kindness done to them came with a price|people
that some kindness really is free|people
how a lie gets caught|people
where a joke stops|manners
what not to say to someone in mourning|manners
how to sit at someone's table|manners
why people knock|manners
how to tell the weather is about to turn|nature
how to clean a wound|work
why the bread won't rise|work
what reading is good for|self
the letters|work
how to do sums|work
how to swim|work
one way to show someone they are loved|self
to accept not being loved back|self
that their jealousy makes them small|self
that they are like their father|self
why their mother was the way she was|people
that they miss the person they fell out with|self
why warnings are given|danger
that you can't win a rigged game|danger
that nobody should take the road alone|danger
that the thing they feared is not so frightening|danger
that they ought to fear something they don't|danger
not to brag before the job is done|self
that somebody else's work is harder than it looks|people
the reason behind a custom|work
how a dish is made|work
that drink only puts trouble off|self
that listening is harder than talking|self
the weight of keeping a secret|people
the real meaning of a word|word
to say how they want to be called|self
to say no|self
to ask for help|self
that the loudest talker does not know the most|people
what a quiet person knows|people
slowly, who can be trusted|people
to speak up against an injustice|self
what speaking up costs|danger
that forgiving is not forgetting|self
that not everything is settled with fists|manners
that some people never take a warning|people
how a small lie grows|people
how to treat a child|people
that they are getting old|self
that they have outgrown their master|work
that their master can be wrong too|people
that what is lost will not come back|self
to get used to a new place|self
that home is not the way it was|self
that a bad omen was no omen|belief
that the song did not call the storm|belief
that a certain herb kills pain|nature
to read what is in someone's face|people
how to haggle|work
to put a price on their own labor|self
how much being compared to others hurts|people
that things look different in the morning|self`).map(x => x.split('|'));
exports.vakit = ['early morning', 'before noon', 'midday', 'late afternoon', 'evening', 'night', 'after midnight'];
exports.mevsim = ['spring', 'summer', 'autumn', 'winter'];
exports.hava = ['rain', 'snow', 'storm', 'fog', 'blazing heat', 'hard frost', 'full moon'];
exports.tepki = L(`
doesn't understand it, finds out later what it meant
laughs, back home that is a greeting
warns once, twice, and stands up on the third
hits without a warning
stays quiet now, pays it back months later
smiles to their face, tells everyone behind their back
gives a sly answer the other only gets much later
is hurt and shows nobody
complains to whoever is in charge
waits for an apology
answers in kind, then they both laugh
the one who swore is astonished, it is the first time in their life anyone has minded`);
// the twist in chores and events
exports.kivrim = L(`
everything goes well, and that is the pleasure of it
the tool breaks
somebody calls them away halfway through
someone comes to help and it takes longer
someone comes to help and it goes faster
their mind is elsewhere
finishing it uncovers another job
something unexpected turns up
an animal gets involved
the weather spoils it
done by someone who has never done it before
done by someone doing it for the last time
there is a bet on it
it is being done in secret
two people who aren't speaking have to do it together
something is missing and they make do
their teacher is watching
they think nobody is watching, somebody is
it is left half done
it comes out beautifully and nobody notices
it comes out beautifully and everybody notices
it comes out badly and is hidden
it comes out badly and gets a laugh
there is a small injury
they hum a tune while doing it
it reminds them of someone
a new way is tried and works
a new way is tried and fails
it is rushed and paid for
done by someone whose turn it wasn't
something is asked in return
nothing is asked in return
an old habit makes them do it differently
two people defend two ways of doing it
it is taught to somebody else
they fall asleep over it
it is misunderstood and something else gets done
it is too late for it
it is done too early
it is done to win someone over`);
exports.gercek = [['it has an ordinary cause', 35], ['somebody is fooling people', 25], ['a misunderstanding', 15], ['true, but exaggerated', 15], ['it really is so, and never explained', 10]];
// The only movements allowed in "steps". Each one will be animated.
exports.eylem = L(`walk run stop sit rise bend reach lie sleep wake look listen talk whisper shout laugh cry hug push hit fall flee hide wait give take hold drop carry place open close pull light snuff pour fill drink eat cook stir cut chop dig plant water gather reap sweep wipe wash hang sew hammer carve count write read play sing dance groom tie untie mount dismount search find show shiver cough`.replace(/ /g, '\n'));
