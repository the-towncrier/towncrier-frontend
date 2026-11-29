/**
 * Gangan's commentary.
 * - `general`: said anywhere in a story when tapped.
 * - `sections`: said when the reader scrolls into that chapter (keyed by chapter id).
 */
export interface GanganStoryScript {
  general: string[];
  sections: Record<string, string[]>;
}

export const ganganStories: Record<string, GanganStoryScript> = {
  'night-nigeria-became-independent': {
    general: ['Scroll slowly near midnight. Trust me.', 'Fun fact: a 23-year-old student designed the flag.', 'I was there. Okay, my great-great-grandfather drum was.'],
    sections: {
      hero: ['Shh… it’s almost midnight in 1960.', 'Grab a seat. The Race Course is packed.'],
      before: ['1914: Britain glued North and South together. Nobody asked the glue.', '250+ languages, one colony. Group chat would be chaos.'],
      road: ['46 years of meetings. I’d have fallen asleep in year two.', 'So many constitutions. They kept rewriting the homework.'],
      cast: ['Hover a face. Everybody here had OPINIONS.', 'Zik, Awo, Balewa, Ahmadu Bello. The Avengers, but with agbada.'],
      drama: ['“As soon as practicable.” Four words. Maximum drama.', 'Walkouts! Heckling! Parliament was giving Nollywood.'],
      moment: ['Lights off. Flag down. Flag up. GOOSEBUMPS.', 'The Queen didn’t come. Princess Alexandra did. Still counts.'],
      after: ['The party ended. The paperwork did not.', 'Independence: day one of a very long group project.']
    }
  },
  'festac-77': {
    general: ['Ooh, I LOVE this one. Turn it up!', '16,000 artists. One city. Zero chill.', 'Lagos in ’77 was the main character.'],
    sections: {
      hero: ['Postponed four times. Worth the wait? Absolutely.', 'The guest list? The whole Black world.'],
      stage: ['The theatre looks like a general’s cap. Totally a coincidence. Sure.', 'Built fast. Still standing. Respect.'],
      look: ['The fits in 1977? Unmatched. Take notes.', 'Wrappers, agbadas, afros. Fashion week who?'],
      sound: ['Tap the pads. Be the festival.', 'Fela skipped it and threw his own party. Of course he did.']
    }
  },
  'aba-womens-war': {
    general: ['I’ll keep my drumming quiet for this one.', 'Tens of thousands of women. One message: no.', 'They sang. They organised. They won changes.'],
    sections: {
      hero: ['It started with one question. Watch.', 'Imagine being asked to count your mother’s goats. For tax.'],
      question: ['“Was your mother counted?” Wrong question, sir.', 'Nwanyeruwa said no. Then everyone said no.'],
      sitting: ['“Sitting on a man”: a very real, very effective protest move.', 'Palm fronds were their group chat. Genius.'],
      changed: ['Warrant chiefs? Out. Women on courts? In.', 'They didn’t just protest. They changed the system.']
    }
  },
  'how-nollywood-began': {
    general: ['Lights, camera… VHS!', 'Theme songs used to spoil the whole plot. Iconic.', 'Nollywood once out-produced Hollywood. Wild.'],
    sections: {
      hero: ['Please be kind. Rewind.', 'Blow on the tape first. Tradition.'],
      before: ['Cinema existed before VHS. Your uncle just won’t admit it.', 'Travelling theatre legends walked so Nollywood could run.'],
      bondage: ['A trader with too many blank tapes had an idea. Chaos followed.', 'Living in Bondage: the sequel your mum still talks about.'],
      new: ['From market stalls to Netflix. Glow-up of the century.', 'Try the title generator. I got “Blood Oath Part 3”.']
    }
  },
  'story-of-lagos': {
    general: ['Welcome to Eko! Hold your bag.', 'Go-slow is a lifestyle, not a speed.', 'Eko o ni baje!'],
    sections: {
      hero: ['Lagos: named after a town in Portugal. Became bigger than Portugal.', 'Deep breath. It’s about to get loud.'],
      eko: ['Drag the slider. Watch 70 years vanish.', 'Returnees from Brazil brought the architecture. And the vibes.'],
      daily: ['7 AM and the go-slow is already winning.', 'Balogun market sells everything. Including things you didn’t know existed.'],
      night: ['Lagos sleeps? Since when?', 'Afrobeat at the Shrine. Your playlist owes them royalties.']
    }
  },
  'great-emu-war': {
    general: ['Army 0. Emus 1. I don’t make the rules.', 'The emu is on Australia’s coat of arms now. Petty? Maybe.', 'Machine guns vs birds. Birds said “no thanks”.'],
    sections: {
      hero: ['This is a real war. Against birds. That the birds won.', 'Spoiler: the birds win. Keep scrolling anyway.'],
      problem: ['20,000 emus ate the wheat. The farmers were NOT amused.', 'Fences? Emus walked through them like doors.'],
      major: ['Major Meredith had a plan. The emus had legs.', 'Tap through the scoreboard. It’s embarrassing.'],
      rounds: ['The gun jammed. The emus strolled off. Iconic.', 'They mounted a gun on a truck. The emus outran the truck.'],
      after: ['Nobody asked for a rematch. Wise.', 'Somewhere, an emu is still laughing.']
    }
  },
  'dancing-plague': {
    general: ['I’m a drum. This story makes me nervous.', 'Don’t tap your feet. Just in case.', 'The cure was… more dancing? Bold.'],
    sections: {
      hero: ['She started dancing. She did not stop. For DAYS.', 'Strasbourg, 1518. Worst party ever.'],
      troffea: ['Frau Troffea: accidental founder of the longest dance-off in history.', 'No music. No party. Just vibes. Scary vibes.'],
      prescription: ['The doctors said: dance it out. The doctors were wrong.', 'They hired a BAND. It made things worse.'],
      end: ['They banned music. It worked. Finally.', 'Red shoes and a mountain shrine. Medieval problem-solving.'],
      theories: ['Poisoned bread? Mass stress? Curse? Pick your fighter.', 'Historians still argue. Nobody’s dancing though.']
    }
  },
  'mansa-musa': {
    general: ['Richest man ever. Also an excellent tipper.', 'Mansa means king. Musa means… Musa.', 'He went shopping. Economies felt it.'],
    sections: {
      hero: ['Pack light, they said. He brought 60,000 people.', 'Mali: salt up north, gold down south, Musa in the middle.'],
      empire: ['Timbuktu was a university town before it was a saying.', 'Imagine owning half the world’s gold. Casual.'],
      caravan: ['Months across the Sahara. Snacks: essential.', 'Staff-bearers in silk. The drip was intercontinental.'],
      cairo: ['Drag the scale. Break an economy. Oops.', 'He gave away so much gold, he had to borrow money going home.'],
      map: ['Europe drew him on a map with gold in his hand. Message received.', 'From Mali to Majorca: word travels fast.']
    }
  },
  'groundnut-pyramids': {
    general: ['Pyramids? In Kano? Made of peanuts? Yes, yes, and yes.', 'I’m not hungry. I’m just looking.', 'Egypt: stone. Kano: snacks.'],
    sections: {
      hero: ['Nigeria had pyramids. Tell your friends.', 'Every block was a sack. Every sack was carried by hand.'],
      gold: ['The railway reached Kano in 1912. The pyramids followed.', 'Groundnuts once paid for schools and roads up North.'],
      build: ['Go on, stack some sacks. I’ll supervise.', 'No architect needed. Just very strong necks.'],
      oil: ['Then oil arrived and groundnuts got ghosted.', 'Drought plus rosette disease. Rough decade.']
    }
  },
  'operation-keep-right': {
    general: ['Keep right. Keep right. Keep RIGHT.', 'A whole country changed lanes. On a Sunday.', 'Driving instructors had the best year ever.'],
    sections: {
      hero: ['Left… no, RIGHT!', 'Millions of drivers. One Sunday morning. What could go wrong?'],
      why: ['Every border meant switching sides. Exhausting.', 'The neighbours all drove right. Peer pressure, but make it policy.'],
      campaign: ['Posters. Jingles. Ads. Everyone knew one word.', 'Tap “Right” to flip the whole country. Feel powerful.'],
      zero: ['6:00 AM. Deep breath. MOVE.', 'Buses suddenly had doors on the wrong side. Chaos.'],
      after: ['Ghana did it two years later. Copycats.', 'Sweden did it first, in 1967. Show-offs.']
    }
  }
};

export const ganganSiteLines = {
  home: [
  'Can’t decide? Tap me and I’ll pick.',
  'Psst. The Nollywood one has a title generator.',
  'Every story here has its own sound.',
  'The emus won. Go read it. I’ll wait.',
  'I’ve read every story. Twice. I’m a drum, I have time.',
  'Real life has better plots. We’re not even exaggerating.'],

  about: [
  'Hi! I’m Gangan. I carry the news.',
  'Talking drums sent messages between towns. I just do it in speech bubbles.',
  'Yes, I’m made of wood and leather. No, I don’t need snacks.',
  'Tap me again. I have lots to say.'],

  request: [
  'What do you want to know? Anything goes.',
  'The best requests start with “Wait, is it true that…”',
  'Popular requests get researched first. Rally your friends.',
  'I’ll pass it to the researchers. They love homework.'],

  research: [
  'I’m still gathering drums for this one.',
  'Researchers are in the archives. It’s dusty in there.',
  'Want it sooner? You can help fund it.',
  'Almost there. Probably. Researchers never give dates.'],

  faq: [
  'Ask me anything. Well, ask the FAQ. I’m a drum.',
  'Yes, the stories are real. Yes, the emus really won.',
  'Short answers, promise.']

};

export const ganganHomeLines = ganganSiteLines.home;