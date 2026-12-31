import avatar from '../assets/images/franchises/avatar.jpg';
import marvel from '../assets/images/franchises/marvel.jpeg';
import dune from '../assets/images/franchises/dune.jpg';
import fnf from '../assets/images/franchises/fnf.png';

// Bulletin biasa (daftar singkat)
export const bulletins = [
  {
    no: '01',
    title: 'Focus',
    bar: 'bg-d11',
    items: ['Learning new things', 'Exploring creative ideas', 'Building personal projects', 'Improving skills'],
  },
  {
    no: '02',
    title: 'Current activity',
    bar: 'bg-d9',
    items: [
      'Engaging in personal projects that align with my interests and goals',
      'Exploring creative ideas and improving skills in various areas',
      'Joining an organization or community',
    ],
  },
]

// Bulletin 03: Interests (lebih kaya, dirender oleh InterestsSection)
export const interests = {
  no: '03',
  bar: 'bg-d3',
  // TODO: tulis ulang dengan kata-katamu sendiri
  intro:
    'Technology, web projects, movies, music and games. A lot of what I build starts with something I love watching, listening to or playing.',


  franchises: [
    {
      name: 'Avatar',
      type: 'Science fiction movie',
      image: avatar,
      note: 'What I love most about Avatar is how beautifully developed Pandora is. Every region has its own landscapes, cultures, and even unique languages, making the entire world feel alive. The breathtaking CGI and vibrant visuals make it even more fascinating to explore, while the Sully family’s story adds an emotional touch that makes the franchise even more special to me.',
      characters: [
        {
          name: 'Lo’ak',
          note: 'I love how Lo’ak challenges expectations and grows beyond being seen as the less conventional Sully child. His friendship with Payakan helps challenge the Tulkun’s long-standing traditions, showing that sometimes questioning old beliefs is necessary to create change.'
        },
        {
          name: 'Kiri',
          note: 'Her mysterious connection to Eywa makes her one of the most fascinating characters in the franchise. I especially love her unique ability to connect with and influence Pandora’s living ecosystem. The glowing visual effects that accompany her abilities make those moments even more beautiful.'
        },
      ],
    },
    {
      name: 'Marvel',
      type: 'Superhero movie universe',
      image: marvel,
      note: 'I love how interconnected the Marvel universe is, especially how different movies and characters can connect through crossovers, post-credit scenes, and alternate universes. The fight sequences and character development are always something I look forward to. I am also fascinated by its science-inspired concepts, from Pym Particles, nanotechnology, and gamma radiation to the Quantum Realm, alternate Earths, and cosmic locations. There is always something new to discover, and I genuinely enjoy the actors and actresses who bring these characters to life.',
      characters: [
        {
          name: 'Natasha Romanoff',
          note: 'Natasha is one of my favorite characters because her strength goes far beyond her combat skills. She has no superpowers, yet her intelligence, adaptability, and ability to read people make her one of the most capable Avengers. What inspires me most is her integrity and determination to take responsibility for her past instead of letting it define her. In Captain America: The Winter Soldier, she chooses to expose S.H.I.E.L.D. and HYDRA’s secrets, even knowing that her own past will become public. I also admire how deeply she cares for the people she considers family. During the five-year aftermath of the Snap, she keeps the remaining Avengers connected and focused on bringing everyone back. Her words to Clint, "I don’t judge people by their worst mistakes," perfectly capture her compassion. And her partnership with Steve, built on trust, sharp banter, and mutual respect, remains one of my favorite dynamics in the MCU.'
        },
        {
          name: 'Steve Rogers',
          note: 'What I admire most about Steve is that his courage has always come from his willingness to put others before himself. Even before becoming Captain America, he stood up for people who were being bullied, and that sense of compassion never really left him. His words, "We don’t trade lives, Vision," in Avengers: Infinity War perfectly capture his belief that no one should be considered expendable. This is also reflected in Avengers: Doomsday, when he offers his own life to Doctor Doom, saying, "Then kill me. But please, save everyone else." To me, these moments show that his instinct to protect others has remained consistent throughout his journey. I also love his partnership with Natasha in Captain America: The Winter Soldier. Their chemistry, trust, and teamwork are simply unmatched, and honestly, I still think they could have been endgame.'
        },
      ],
    },
    {
      name: 'Dune',
      type: 'Science fiction movie',
      image: dune,
      note: 'The political conflicts in Dune are incredibly fascinating, especially when you understand the history and motivations behind each faction. I also love its rich worldbuilding and Fremen culture, particularly the influences drawn from Arab and broader Middle Eastern cultures. The cinematography, sound design, and overall scale are absolutely stunning, especially on an IMAX screen. And watching the Fremen ride sandworms is a whole experience of its own. Otheym’s sandworm drift in Dune: Part Three? Absolutely iconic.',
      characters: [
        {
          name: 'Paul Atreides',
          note: 'Paul fascinates me because of his complex transformation from a young heir into someone who carries enormous political and religious power. His journey raises interesting questions about destiny, prophecy, leadership, and the consequences of power. What makes him compelling is that he is not simply a traditional hero; his decisions and the consequences that follow make his character much more complicated.'
        },
        {
          name: 'Duncan Idaho',
          note: 'What I admire most about Duncan is his unwavering loyalty to House Atreides. Even after being brought back as Hayt, a ghola without his conscious memories of being Duncan, his bond with the Atreides eventually resurfaces. His loyalty goes beyond his identity or circumstances, and I find that aspect of his character incredibly meaningful.'
        },
      ],
    },
    {
      name: 'Fast & Furious',
      type: 'Action movie series',
      image: fnf,
      note: 'I might not know much about cars, but I absolutely love the cars featured in this franchise, especially Brian’s Skyline and Suki’s pink Honda S2000. The drifting scenes, street races, and action sequences are always exciting to watch. However, what I love most is the found-family dynamic between the characters. No matter how complicated their conflicts become, their loyalty and trust in one another remain at the heart of the story. And after the cliffhanger in Fast X, I am genuinely excited to find out what happens to Dom’s crew next!',
      characters: [
        {
          name: 'Brian O’Connor',
          note: 'Brian is one of my favorites because of his character development and the way he gradually becomes part of Dom’s family. I love his easygoing personality, loyalty, and the bond he builds with the rest of the crew. He represents the emotional heart of the franchise, and his iconic Skyline makes him even more memorable.'
        },
        {
          name: 'Deckard Shaw',
          note: 'I find Deckard interesting because of his transformation from a formidable antagonist into an unlikely ally. His confidence, sharp instincts, and dry sense of humor make him stand out, especially when things get chaotic. I also enjoy how his complicated relationship with the crew gradually develops into something closer to family.'
        },
      ],
    },
  ],

  songs: [
    { title: 'UNETHICAL', artist: 'Faouzia' },
    { title: 'Bye Bye Bye', artist: '*NSYNC' },
    { title: 'Towards The Sun', artist: 'Rihanna' },
    { title: 'Capital Letters', artist: 'Hailee Steinfeld, BloodPop' },
    { title: 'Circus', artist: 'Britney Spears' },
    { title: 'Alejandro', artist: 'Lady Gaga' },
    { title: 'Pray For Me', artist: 'The Weeknd, Kendrick Lamar' },
    { title: 'Thunder', artist: 'Imagine Dragons' },
    { title: 'Love Me Like You Do', artist: 'Ellie Goulding' },
    { title: 'Kiss It Better', artist: 'Rihanna' },
    { title: 'Maria', artist: 'Justin Bieber' },
    { title: 'Cant Catch Me Now', artist: 'Olivia Rodrigo' },
  ],

  artists: ['Rihanna', 'Justin Bieber', 'Lady Gaga', 'The Weeknd', 'NCT', 'Olivia Rodrigo', 'One Direction'],

  others: ['Technology and innovation', 'Web projects', 'Movies', 'Music', 'Playing games'],
}