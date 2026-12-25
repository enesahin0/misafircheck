# File format

A packet file is plain text (UTF-8). No JSON, no copying of the card, no headings or remarks. Every piece starts with `@ID`. The words before the colon (`name:`, `steps:`, `learns` ...) are fixed. Write them exactly like this.

## Dialogue (HD, AD)

```
@HD-00000
A: Speech.
B: Speech.
* {A} pushes the plate toward {B}.
A: Speech.
~ bond B>A +1: softened when somebody asked after them
~ remembers B: that {A} paid for the soup
```

- Speakers are only the letters on the card (A, B, C, D). Each of them speaks at least once or appears by placeholder in a `*` line.
- A `*` line is a movement or a silence. Present tense, one sentence, at most three per conversation. People in it are always written as `{A}`, never as a bare letter.
- A single speech is at most 120 words. If it is longer, break it up and let somebody interrupt.
- **Lengths** (speech only):

| length | speeches | total words | also |
|---|---|---|---|
| short | 2-6 | 25-110 | |
| medium | 4-10 | 75-230 | |
| long | 6-16 | 160-400 | at least one speech of 35+ words |
| tale | 5-16 | 240-560 | the teller has 150+ words in all, the listeners break in |

- In medium, long and tale, at most a third of the speeches may be 4 words or fewer.

### Effect lines `~`

These are the game's memory. Every dialogue has 1-4 of them, and one must be of the "effect" type on the card.

| written | meaning |
|---|---|
| `~ learns A: ...` | knowledge. If it is wrong, put `(wrong)` first |
| `~ remembers A: ...` | something they will remember later |
| `~ bond A>B +2: reason` | how A sees B, from -3 to +3, never 0 |
| `~ news: ...` | news or a rumor that can spread, one sentence |
| `~ intends A: ...` | something they mean to do |
| `~ promises A: ...` | a promise they made |
| `~ secret A: ...` | A's secret, told or sensed |

Effects are short, concrete and usable by the game: not "not to trust people", but "never to pay a Saltmere trader in advance".

## Names

**Never invent a name for anyone.** The game gives the names. You may use:

- `{A}` `{B}` `{C}` ... : the people in the conversation
- `{X}` : a man who isn't there, `{Y}` : a woman who isn't there. When you use one, the game really creates that person, so write about them as if they were real.
- `{VILLAGE}` : the speaker's own village or home town (inn only)
- `{INN}` : the name of the inn. The player chooses it, you never do (inn only)

The only other form is the possessive: `{A's}` `{X's}` `{INN's}`.

People rarely use names. They say "friend", "boss", "girl", "old man", "neighbor", or nothing at all. People who have just met don't know each other's names.

## Chore (HG, AG)

```
@HG-00000
name: A short name of its own for this chore
steps: walk well; pull rope; drop bucket; look well; tie rope
result: What the diary says when it is done. 1-3 sentences, past tense, with {A}.
fails: What it says if it goes wrong. 1-2 sentences.
~ intends A: ...
```

- `steps`: 3-8 steps separated by semicolons. Each step **starts with one of these verbs**, followed by an object or place if needed. They will be animated, so no other verbs:
  `walk run stop sit rise bend reach lie sleep wake look listen talk whisper shout laugh cry hug push hit fall flee hide wait give take hold drop carry place open close pull light snuff pour fill drink eat cook stir cut chop dig plant water gather reap sweep wipe wash hang sew hammer carve count write read play sing dance groom tie untie mount dismount search find show shiver cough`
- `says:` is optional: something they say to themselves or to whoever is next to them while working.
- If the card has a second person, `{B}` joins in, and the step is written `B: hold ladder`.
- `name` doesn't repeat the chore, it says how it was that day: not "Drawing water", but "Tying a snapped rope with a sock".
- At most two `~` lines, and none is fine. An everyday chore may stay an everyday chore.

## Event (HO, AO)

```
@HO-00000
name: Name of the event
steps: A: open door; B: fall threshold; A: hold B; C: rise table
result: The event itself, 3-6 sentences, past tense.
way 1: One way it could go on, 1-3 sentences.
way 2: A completely different way.
~ ...
```

- Someone who is not on the card but is needed by the event (a prisoner, a judge, a lost mother) is `{X}` or `{Y}`, and in steps `X: walk door`. A, B and C are the ones who live through it and see it. If the card allows, let one of them be the person the event needs.
- Two or three `way` lines. The game picks one. Don't make one good and one bad, make both like life.
- If the card says ASK THE PLAYER, add four lines:
  `ask:` the innkeeper's question to the player (on the island: the household's), spoken, one sentence.
  `yes:` what happens. `no:` what happens. `own:` what they decide by themselves if no answer comes, and why.
- At least one `~` line in every event.

## News (HB)

Five pieces of news are one chain: the same event at five moments. Think all five through together so that they agree.

```
@HB-00000
name: Name of the news
truth: What really happened at this stage, 1-2 sentences. Never told to the player.
first: In the words of the first person to bring it to the inn, 2-5 sentences, spoken.
later: The same news three mouths later. Changed, grown or cut short. 1-4 sentences.
brings: Who may come to the inn because of it, or what changes, 1 sentence.
~ news: a one-sentence summary
```

- The teller knows only what they could know. A gatekeeper can't know what the king thinks, but can talk as if he did.
- `truth` agrees with the "truth" on the card. If it says "it really is so", don't invent an explanation, just say what is there.
