import type { Difficulty, RhymeScheme } from '../types/hunt';

export interface StanzaSet {
  aabb: [string, string, string, string][];
  abab: [string, string, string, string][];
  limerick: [string, string, string, string, string][];
}

export interface CampusArchetype {
  id: string;
  label: string;
  keywords: string[];
  hints: Record<Difficulty, string[]>;
  stanzas: StanzaSet;
}

/**
 * Handcrafted campus location archetypes so freshers' treasure hunt clues
 * read with genuine rhythm, clever meter, and accurate rhymes out of the box.
 */
export const CAMPUS_ARCHETYPES: CampusArchetype[] = [
  {
    id: 'library',
    label: 'Library & Reading Hall',
    keywords: ['library', 'lib', 'reading', 'book', 'books', 'archive', 'stacks', 'study hall', 'central library'],
    hints: {
      easy: [
        'Look where thousands of books wait quietly on tall shelves.',
        'Shh! Check the main spot where students borrow textbooks and study.',
      ],
      classic: [
        'Where whispered pages outnumber loud hellos across the campus.',
        'Bring your ID card and follow the scent of paper and ink.',
      ],
      tricky: [
        'A silent kingdom ruled by call numbers and Dewey dreams.',
        'Seek the hall where spines stand straight yet never feel a breeze.',
      ],
    },
    stanzas: {
      aabb: [
        [
          'Hush your footsteps, drop the campus cheer,',
          'A thousand paper worlds are waiting near.',
          'Seek the shelves where borrowed wisdom stays,',
          'And freshers lose themselves for quiet days.',
        ],
        [
          'No whistle blows inside this solemn hall,',
          'Where inked horizons line each wooden wall.',
          'Turn toward the place where late-night notes are kept,',
          'And every whispered secret calmly slept.',
        ],
        [
          'Before your first exam brings mild despair,',
          'Go find the quiet desks and steady chair.',
          'Where spines align like soldiers in a row,',
          'Your very next bright ribbon starts to glow.',
        ],
      ],
      abab: [
        [
          'Where footsteps soften on the polished floor,',
          'And stories rest behind a gentle sigh,',
          'Slip past the quiet welcome of the door,',
          'Beneath the towering stacks that brush the sky.',
        ],
        [
          'No coffee spills allowed upon this ground,',
          'Only the hush of pages turning slow,',
          'Where clever answers quietly are found,',
          'And borrowed tales prepare the seeds you sow.',
        ],
      ],
      limerick: [
        [
          'A fresher once raced with a shout,',
          'Till a librarian signaled, "No doubt!"',
          'Seek the quietest hall,',
          'With books wall to wall,',
          'Where silence helps clues tumble out.',
        ],
      ],
    },
  },
  {
    id: 'canteen',
    label: 'Canteen & Food Court',
    keywords: ['canteen', 'cafeteria', 'cafe', 'coffee', 'mess', 'food', 'chai', 'tea', 'bakery', 'bistro', 'diner', 'tuck', 'snack', 'dining', 'nescafe'],
    hints: {
      easy: [
        'Follow your nose to the busiest place for lunch and chai.',
        'Where plates clatter and freshers grab snacks between lectures.',
      ],
      classic: [
        'Trade your lecture notes for a tray and follow the aroma of spice.',
        'The unofficial headquarters of every campus gossip session.',
      ],
      tricky: [
        'Where empty wallets still purchase a warm cup of courage.',
        'Listen for steel spoons chiming louder than the morning bell.',
      ],
    },
    stanzas: {
      aabb: [
        [
          'Follow the steam that drifts across the lane,',
          'Where chai revives the tired student brain.',
          'Amidst the chatter, trays, and friendly bite,',
          'Your next hidden envelope sits in plain sight.',
        ],
        [
          'When lectures stretch a little bit too long,',
          'This bustling hub invites the hungry throng.',
          'Between the sizzling pan and steaming cup,',
          'Pick up the trail before it fills right up.',
        ],
        [
          'Here samosas vanish quicker than a blink,',
          'And friendships deepen over every drink.',
          'No silent rule applies within this room—',
          'Just spice, loud laughter, and a plate in bloom.',
        ],
      ],
      abab: [
        [
          'When midday hunger steals your focus clean,',
          'And belly rumbles echo through the class,',
          'Walk where the kettles hiss a cheerful sheen,',
          'And steel trays shimmer as the freshers pass.',
        ],
        [
          'Follow the scent of toast and cardamom,',
          'Where queues grow tall at quarter past eleven,',
          'This lively corner beats a ticking drum,',
          'A humble student feast, a lunchtime heaven.',
        ],
      ],
      limerick: [
        [
          'When lectures begin to drag slow,',
          'There is only one spot you should go:',
          'Where chai fills the air,',
          'And friends pull a chair—',
          'Grab snacks and the clue right below!',
        ],
      ],
    },
  },
  {
    id: 'clocktower',
    label: 'Clock Tower',
    keywords: ['clock', 'clocktower', 'clock tower', 'bell tower', 'tower', 'chime', 'sundial'],
    hints: {
      easy: [
        'Look straight up for the tallest landmark that tells the time.',
        'Meet beneath the iconic tower whose bell rings on the hour.',
      ],
      classic: [
        'Two hands wave constantly from high above the quad, yet never get tired.',
        'Find the stone guardian that reminds everyone they are late.',
      ],
      tricky: [
        'It owns a face with no expression and numbers that chase each other forever.',
        'Look for the needle that pierces the sky while counting every class.',
      ],
    },
    stanzas: {
      aabb: [
        [
          'Look to the sky where sweeping shadows bend,',
          'And brass hands march with hours that never end.',
          'Stand by the stone that counts each fleeting chime,',
          'For every fresher races against time.',
        ],
        [
          'It holds a face yet never blinks an eye,',
          'And greets the morning clouds that drift on by.',
          'Beneath its toll that marks the passing day,',
          'Wait where the campus compass points the way.',
        ],
      ],
      abab: [
        [
          'Above the roofs its steady heartbeat rings,',
          'To tell the latecomers they need to sprint,',
          'Two slender arms trace circles as it swings,',
          'And catches golden sunbeams in a glint.',
        ],
        [
          'You cannot read a book upon its face,',
          'Yet every student checks it as they run,',
          'Beneath its shadow keep a lively pace,',
          'To find your mark before the hour is done.',
        ],
      ],
      limerick: [
        [
          'A landmark that never sleeps late,',
          'Keeps watch on the campus’s fate.',
          'Its hands spin around,',
          'With a resonant sound—',
          'Check beneath it before it strikes eight!',
        ],
      ],
    },
  },
  {
    id: 'auditorium',
    label: 'Auditorium & Stage',
    keywords: ['auditorium', 'audi', 'stage', 'theater', 'theatre', 'hall', 'seminar', 'convocation', 'opera', 'assembly'],
    hints: {
      easy: [
        'Head to the grand hall with rows of seats and a big stage.',
        'Where orientation speeches, concerts, and cultural nights happen.',
      ],
      classic: [
        'Curtains part and spotlights wake where freshers take their first bow.',
        'Count the plush rows facing the wooden floor where echoes play.',
      ],
      tricky: [
        'A room built to swallow silence and return applause.',
        'Seek the velvet horizon where nerves turn into spotlights.',
      ],
    },
    stanzas: {
      aabb: [
        [
          'Red curtains wait behind a hush of seats,',
          'Where spotlight glow and nervous thunder meets.',
          'Walk to the hall where every drama starts,',
          'And applause echoes back from eager hearts.',
        ],
        [
          'No chalk or blackboard sits upon this rise,',
          'Just microphone stands beneath theatrical skies.',
          'Find the grand room where orientation shone,',
          'And bow once more before you hurry on.',
        ],
      ],
      abab: [
        [
          'A hundred seats lean forward in the dim,',
          'Where speeches swell and festival bands ignite,',
          'Step toward the wooden stage’s polished rim,',
          'And chase the echo of the opening night.',
        ],
      ],
      limerick: [
        [
          'Where singers and speakers take flight,',
          'Beneath a dramatic bright light,',
          'Rows curve to the floor,',
          'Wait right by the door—',
          'Your clue takes center stage tonight!',
        ],
      ],
    },
  },
  {
    id: 'amphitheatre',
    label: 'Amphitheatre & Steps',
    keywords: ['amphitheatre', 'amphitheater', 'oat', 'open air', 'steps', 'stairs', 'bleachers'],
    hints: {
      easy: [
        'Look for the outdoor curved seating made for open-air shows.',
        'Head to the sunny stone steps where clubs gather for rehearsals.',
      ],
      classic: [
        'A stage without a ceiling, ringed by arcs of stone.',
        'Where guitars strum under evening stars and cheers float up.',
      ],
      tricky: [
        'Concentric crescents carved to hold a crowd beneath the sky.',
        'Seek the bowl of steps where sunsets play the opening act.',
      ],
    },
    stanzas: {
      aabb: [
        [
          'No ceiling hides the stars above this stage,',
          'Where music clubs perform without a cage.',
          'Descend the curved stone tiers out in the air,',
          'Your next bright clue is waiting somewhere there.',
        ],
        [
          'Half-circle steps embrace an open space,',
          'Where evening breezes cool the hurried pace.',
          'Seek out the seats beneath the shifting sky,',
          'Where freshers sing as golden hours drift by.',
        ],
      ],
      abab: [
        [
          'Stone crescents wrap around an open floor,',
          'Where sunset paints the cheering crowd in gold,',
          'Step off the lawn and linger at the core,',
          'To find the story waiting to unfold.',
        ],
      ],
      limerick: [
        [
          'With steps curving down in a ring,',
          'And no roof above while you sing,',
          'It’s breezy and wide,',
          'And outdoors with pride—',
          'Go see what the stone terraces bring!',
        ],
      ],
    },
  },
  {
    id: 'garden',
    label: 'Garden & Courtyard Greens',
    keywords: ['garden', 'botanical', 'park', 'lawn', 'banyan', 'tree', 'grove', 'orchard', 'green', 'meadow', 'flora', 'nursery', 'eco'],
    hints: {
      easy: [
        'Walk to the leafy green garden filled with trees and flowers.',
        'Look where students relax on the lawn between afternoon classes.',
      ],
      classic: [
        'Follow the shade of ancient branches and buzzing petals.',
        'Where concrete yields to chlorophyll and quiet stone benches.',
      ],
      tricky: [
        'A living textbook printed in roots, bark, and morning dew.',
        'Seek the canopy that wears green in spring and gold in autumn.',
      ],
    },
    stanzas: {
      aabb: [
        [
          'Leave brick and mortar softly out of view,',
          'And step where morning leaves still hold the dew.',
          'Beneath the rooted shade and blooming bed,',
          'A fresh green trail reveals the path ahead.',
        ],
        [
          'No lecture bell outranks the sparrow’s song,',
          'Where tangled branches shelter all day long.',
          'Stroll past the blossoms swaying in the breeze,',
          'Your riddle hides among the campus trees.',
        ],
      ],
      abab: [
        [
          'Where concrete yields to petal, leaf, and fern,',
          'And sunlight filters down in dappled lace,',
          'Pause for a breath before the next sharp turn,',
          'And trace the roots inside this tranquil space.',
        ],
      ],
      limerick: [
        [
          'Leave hallways of concrete behind,',
          'A shadier spot you will find:',
          'With petals and shade,',
          'Where freshers have laid—',
          'Your clue is with nature entwined!',
        ],
      ],
    },
  },
  {
    id: 'fountain',
    label: 'Fountain & Reflection Pool',
    keywords: ['fountain', 'pond', 'lake', 'pool', 'water', 'stream', 'bridge', 'lily', 'well', 'splash'],
    hints: {
      easy: [
        'Listen for splashing water at the center of the courtyard.',
        'Head straight to the campus fountain or pond.',
      ],
      classic: [
        'Where silver arcs dance upward and ripples catch wishful coins.',
        'Follow the steady sound of falling water that never runs dry.',
      ],
      tricky: [
        'A glassless mirror broken every second by a tumbling song.',
        'Seek the circle where sky and stone ripple side by side.',
      ],
    },
    stanzas: {
      aabb: [
        [
          'Listen closely—past the chatter bright,',
          'A sparkling splash climbs upward toward the light.',
          'Go find the circle where the ripples play,',
          'And catch the mist before you dash away.',
        ],
        [
          'It never rains, yet droplets always fall,',
          'In silver loops beside the garden wall.',
          'Walk to the edge where wishes sink below,',
          'Your next bright clue awaits the water’s flow.',
        ],
      ],
      abab: [
        [
          'Though cloudless blue stretches overhead,',
          'A bright cascade keeps dancing through the day,',
          'Around the cool stone rim your hunt is led,',
          'Beside the gentle mist and silver spray.',
        ],
      ],
      limerick: [
        [
          'It sparkles without any rain,',
          'Repeating its splashy refrain.',
          'Go stand by the rim,',
          'Where bright ripples swim—',
          'Don’t soak your fresh clue in the drain!',
        ],
      ],
    },
  },
  {
    id: 'sports',
    label: 'Sports Ground & Court',
    keywords: ['sports', 'ground', 'field', 'stadium', 'cricket', 'football', 'soccer', 'basketball', 'court', 'track', 'tennis', 'badminton', 'volleyball', 'pitch', 'athletic', 'gym', 'gymnasium', 'fitness', 'pool'],
    hints: {
      easy: [
        'Head to the main sports ground, track, or court where matches are played.',
        'Follow the painted lines where campus athletes train.',
      ],
      classic: [
        'Chalk lines divide the turf where victory earns a roaring cheer.',
        'Lace your sneakers—this stop belongs to sprints, dribbles, and sweat.',
      ],
      tricky: [
        'A rectangle of rules where chalk beats ink and whistles rule the clock.',
        'Seek the field of painted goals where freshers chase their breath.',
      ],
    },
    stanzas: {
      aabb: [
        [
          'Trade heavy textbooks for a quicker stride,',
          'And sprint across the campus boundary wide.',
          'Where white lines gleam and roaring echoes fly,',
          'Your next bright clue meets open sunlit sky.',
        ],
        [
          'Here whistles shriek and sneakers squeak with glee,',
          'As teams compete for campus victory.',
          'Beside the cheering stand and painted goal,',
          'Claim the next card and keep the hunt on roll.',
        ],
      ],
      abab: [
        [
          'No quiet desk sits underneath the floodlight,',
          'Only the rush of breath and ringing cheer,',
          'Follow the chalk-drawn borders crisp and bright,',
          'Where champions train throughout the busy year.',
        ],
      ],
      limerick: [
        [
          'Lace sneakers and run like a pro,',
          'Where painted white boundaries glow.',
          'With whistles and cheers,',
          'And rivals for peers—',
          'Your clue waits right where players go!',
        ],
      ],
    },
  },
  {
    id: 'lab',
    label: 'Laboratory & Tech Wing',
    keywords: ['lab', 'laboratory', 'computer', 'coding', 'science', 'physics', 'chemistry', 'biology', 'robotics', 'maker', 'engineering', 'electronics', 'workshop', 'research', 'innovation', 'tech', 'cs', 'it'],
    hints: {
      easy: [
        'Go to the campus laboratory or computer/tech wing.',
        'Where experiments, circuits, or glowing monitors fill the room.',
      ],
      classic: [
        'Where hypotheses face reality and keyboards click like rain.',
        'Put on your mental goggles and seek the spark of discovery.',
      ],
      tricky: [
        'A modern alchemist’s den filled with logic, wires, or glass.',
        'Seek the bench where errors teach more than straight A’s.',
      ],
    },
    stanzas: {
      aabb: [
        [
          'Where questions simmer until answers spark,',
          'And clever minds illuminate the dark,',
          'Seek out the wing of tests and careful craft,',
          'Where wild ideas become a working draft.',
        ],
        [
          'Here wires hum and curious dials spin,',
          'While bold experiments are tucked within.',
          'Walk to the door where breakthroughs come alive,',
          'And keep your focus sharp to reach stop five.',
        ],
      ],
      abab: [
        [
          'Behind this door each theory meets its proof,',
          'Through steady hands and glowing screens that hum,',
          'No guesswork lingers underneath this roof,',
          'Just formulas and sparks of things to come.',
        ],
      ],
      limerick: [
        [
          'Where circuits and beakers reside,',
          'And bugs take a moment to hide,',
          'Put curiosity on,',
          'Before seconds are gone—',
          'A clever new clue waits inside!',
        ],
      ],
    },
  },
  {
    id: 'hostel',
    label: 'Hostel & Residence',
    keywords: ['hostel', 'dorm', 'dormitory', 'residence', 'hall of residence', 'bhawan', 'bhavan', 'quarters', 'common room'],
    hints: {
      easy: [
        'Walk toward the student hostel or residential block.',
        'Where students live, hang laundry, and share midnight Maggi.',
      ],
      classic: [
        'Where lights burn past two in the morning and every hallway holds a tale.',
        'Home away from home—seek the door where freshers truly meet.',
      ],
      tricky: [
        'A hive of numbered doors where slippers guard the threshold.',
        'Seek the castle built of bunk beds, inside jokes, and late alarms.',
      ],
    },
    stanzas: {
      aabb: [
        [
          'When classes fade and dusk begins to creep,',
          'Here students laugh long past the hour of sleep.',
          'Find the tall block of doors and balcony lights,',
          'Where roommates bond through endless campus nights.',
        ],
        [
          'No ticket needed for this home away,',
          'Where suitcases unpack on opening day.',
          'Check by the lively gate and buzzing hall,',
          'Your hidden envelope waits beside the wall.',
        ],
      ],
      abab: [
        [
          'Rows of bright windows sparkle after dark,',
          'With midnight noodles simmering down the wing,',
          'Step toward the home that holds the fresher spark,',
          'Where corridors with endless banter ring.',
        ],
      ],
      limerick: [
        [
          'Where midnight alarms start to chime,',
          'And noodles are ready in time,',
          'It’s home on this ground,',
          'With friends all around—',
          'Go gather the next tricky rhyme!',
        ],
      ],
    },
  },
  {
    id: 'gate',
    label: 'Main Gate & Archway',
    keywords: ['gate', 'main gate', 'entrance', 'arch', 'archway', 'portal', 'entry', 'exit', 'security'],
    hints: {
      easy: [
        'Head to the main entrance gate or archway of the campus.',
        'Where everyone arrives every morning and waves goodbye.',
      ],
      classic: [
        'The threshold where the outside city turns into campus ground.',
        'Stand beneath the arch that welcomed you on your very first day.',
      ],
      tricky: [
        'A stone promise standing between two worlds: street and scholar.',
        'Return to the mouth that greets every freshman and bids seniors farewell.',
      ],
    },
    stanzas: {
      aabb: [
        [
          'Between the busy road and leafy lane,',
          'This proud stone frame remembers every name.',
          'Walk to the threshold where your journey grew,',
          'And greet the arch that first invited you.',
        ],
        [
          'Two steady pillars guard the campus line,',
          'Beneath the crest and bold engraved design.',
          'Return once more to where the morning flows,',
          'Your next bright clue awaits where traffic slows.',
        ],
      ],
      abab: [
        [
          'Outside the hustle rushes swiftly by,',
          'Inside the campus welcomes every pace,',
          'Stand right beneath the archway broad and high,',
          'Where every fresher’s story finds its place.',
        ],
      ],
      limerick: [
        [
          'It welcomed you first on day one,',
          'And watches each semester run.',
          'Go stand by the guard,',
          'And look not too hard—',
          'The entrance makes treasure-hunt fun!',
        ],
      ],
    },
  },
  {
    id: 'admin',
    label: 'Admin Block & Reception',
    keywords: ['admin', 'administration', 'office', 'registrar', 'dean', 'principal', 'reception', 'chancellor', 'hq', 'academic block'],
    hints: {
      easy: [
        'Go to the main administration building or reception area.',
        'Where official stamps, notices, and the registrar’s office are located.',
      ],
      classic: [
        'Where signatures settle everything and notice boards stay packed.',
        'The formal heart of campus paperwork—march straight to the main desk.',
      ],
      tricky: [
        'A fortress of folders where one ink stamp outweighs ten speeches.',
        'Seek the polished lobby where rules are filed in neat rows.',
      ],
    },
    stanzas: {
      aabb: [
        [
          'With stamped decrees and notice boards aligned,',
          'Here campus rules are carefully designed.',
          'Approach the lobby calm and neatly dressed,',
          'Where official seals put paperwork to rest.',
        ],
        [
          'Before you claim your degree years from now,',
          'This grand facade will see your final bow.',
          'Walk past the polished doors with steady stride,',
          'Your next clue waits right at the formal side.',
        ],
      ],
      abab: [
        [
          'Rows of neat files wait quietly inside,',
          'With signatures that guide the busy year,',
          'Approach the central steps with freshman pride,',
          'Your next bright marker waits somewhere near.',
        ],
      ],
      limerick: [
        [
          'Where notices cling to the board,',
          'And rubber stamps loudly accord,',
          'Walk smartly right in,',
          'With a polite little grin—',
          'This clue beats filling forms on record!',
        ],
      ],
    },
  },
  {
    id: 'quad',
    label: 'Quad & Central Plaza',
    keywords: ['quad', 'quadrangle', 'plaza', 'square', 'courtyard', 'atrium', 'hub', 'circle', 'roundabout', 'center', 'centre', 'commons', 'student union', 'clubhouse'],
    hints: {
      easy: [
        'Meet at the central open square or courtyard where all paths cross.',
        'The main hangout plaza right in the heart of campus.',
      ],
      classic: [
        'Where every walkway converges like spokes on a compass wheel.',
        'Stand at the open crossroads where students pause between bells.',
      ],
      tricky: [
        'Four buildings look inward to keep an eye on this lively heart.',
        'Seek the open compass where North meets South between lectures.',
      ],
    },
    stanzas: {
      aabb: [
        [
          'All campus footpaths curve and gather here,',
          'At the bright heart where friendly voices cheer.',
          'Stand in the open square of sunlit stone,',
          'Where every fresher feels a little known.',
        ],
        [
          'Four corridors gaze down upon the ground,',
          'As students crisscross with a lively sound.',
          'Step to the center where the journeys meet,',
          'Your next clue rests beneath familiar feet.',
        ],
      ],
      abab: [
        [
          'Like spokes upon a compass drawn in brick,',
          'The busy walkways mingle in this space,',
          'Look round the benches while the moments tick,',
          'And catch the trail before it shifts its place.',
        ],
      ],
      limerick: [
        [
          'All sidewalks appear to agree,',
          'This open-air hub is the key.',
          'From east and from west,',
          'Walk straight to the crest—',
          'Your clue is where crowds love to be!',
        ],
      ],
    },
  },
  {
    id: 'art',
    label: 'Art Studio & Music Room',
    keywords: ['art', 'studio', 'gallery', 'music', 'dance', 'museum', 'design', 'paint', 'pottery', 'craft', 'exhibition', 'cultural'],
    hints: {
      easy: [
        'Head to the art studio, gallery, or music/cultural room.',
        'Look where canvases, brushes, or instruments live.',
      ],
      classic: [
        'Where melodies drift from the doorway and paint stains tell stories.',
        'Seek the corner where imagination ignores the syllabus.',
      ],
      tricky: [
        'A room where silence is broken in colors and chords.',
        'Follow the trail of bright pigment and steady tempo.',
      ],
    },
    stanzas: {
      aabb: [
        [
          'Where splatters turn to beauty on the wall,',
          'And melodies drift softly down the hall,',
          'Step toward the creative haven warm and bright,',
          'Where colors sing and rhythm takes its flight.',
        ],
        [
          'No calculator solves a stroke of blue,',
          'Nor measures how a chord can carry through.',
          'Seek out the room where artists dream out loud,',
          'And find the clue tucked neatly from the crowd.',
        ],
      ],
      abab: [
        [
          'Bright splashes dance upon the studio floor,',
          'While strings hum softly through the afternoon,',
          'Slip quietly beside the painted door,',
          'And let the hidden clue supply your tune.',
        ],
      ],
      limerick: [
        [
          'With brushes and palettes in sight,',
          'And music rehearsed every night,',
          'Forget taking notes,',
          'Roll up your coats—',
          'A colorful clue shines out bright!',
        ],
      ],
    },
  },
  {
    id: 'bookstore',
    label: 'Bookstore & Stationery Shop',
    keywords: ['bookstore', 'bookshop', 'stationery', 'print', 'xerox', 'photocopy', 'shop', 'store', 'coop', 'co-op', 'merch'],
    hints: {
      easy: [
        'Go to the campus bookstore, stationery, or print shop.',
        'Where notebooks, pens, and assignment printouts happen.',
      ],
      classic: [
        'Rescue headquarters for last-minute pens and crisp white sheets.',
        'Follow the whir of printers and rows of fresh notebooks.',
      ],
      tricky: [
        'Where empty pages wait for ink and deadlines fuel the queue.',
        'Seek the counter where staples bind midnight panic together.',
      ],
    },
    stanzas: {
      aabb: [
        [
          'When pens run dry five minutes past the bell,',
          'This trusty counter rescues freshers well.',
          'Between the crisp blank pages stacked with care,',
          'Look sharp—your next bright clue is waiting there.',
        ],
      ],
      abab: [
        [
          'Fresh notebooks wait in colorful display,',
          'While hurried printers hum a steady beat,',
          'Step in where supplies save a hectic day,',
          'And claim your marker right before the street.',
        ],
      ],
      limerick: [
        [
          'Whenever your pen fades to gray,',
          'This shop saves your homework each day.',
          'Past hoodies and pads,',
          'And glittery scads—',
          'A printed clue points out the way!',
        ],
      ],
    },
  },
  {
    id: 'parking',
    label: 'Parking & Cycle Stand',
    keywords: ['parking', 'cycle', 'bicycle', 'bike', 'garage', 'lot', 'stand', 'bus', 'shuttle', 'stop', 'station'],
    hints: {
      easy: [
        'Walk to the campus parking lot, cycle stand, or shuttle stop.',
        'Where wheels rest patiently while students attend lectures.',
      ],
      classic: [
        'Rows of pedals, helmets, and handlebars waiting for the final bell.',
        'Head where journeys pause on rubber tires instead of footsteps.',
      ],
      tricky: [
        'A quiet stable built for horses made of steel and spokes.',
        'Seek the shade where kickstands guard the morning commute.',
      ],
    },
    stanzas: {
      aabb: [
        [
          'No engines roar once morning bells begin,',
          'While rows of wheels stay parked in neat lines in.',
          'Walk past the shaded rails where riders pause,',
          'And chase the clue without a moment’s loss.',
        ],
      ],
      abab: [
        [
          'Steel spokes gleam softly underneath the shed,',
          'While helmets rest against the handle grip,',
          'Leave walking paths for rubber wheels instead,',
          'And spot the clue before you start to skip.',
        ],
      ],
      limerick: [
        [
          'Two wheels or four parked in a row,',
          'All waiting for five o’clock’s glow.',
          'Check right by the rail,',
          'And stay on the trail—',
          'A spoke-worthy clue waits below!',
        ],
      ],
    },
  },
  {
    id: 'terrace',
    label: 'Rooftop & Terrace',
    keywords: ['rooftop', 'roof', 'terrace', 'balcony', 'deck', 'viewpoint', 'observatory', 'skywalk', 'veranda', 'pavilion'],
    hints: {
      easy: [
        'Climb up to the rooftop, terrace, or high overlook deck.',
        'Where you can see the whole campus skyline from above.',
      ],
      classic: [
        'Take the stairs until the breeze picks up and treetops sit below.',
        'Seek the high perch reserved for sunset views and deep breaths.',
      ],
      tricky: [
        'The flat crown of a building where clouds drift at eye level.',
        'Climb till walls end and the horizon begins.',
      ],
    },
    stanzas: {
      aabb: [
        [
          'Climb upward past the chatter of the floor,',
          'Until the open breeze greets at the door.',
          'From this high perch where campus roofs lie low,',
          'Look close to see which way the trail will go.',
        ],
      ],
      abab: [
        [
          'The stairwells lift you closer to the blue,',
          'Above the bustling courtyard far below,',
          'Step out beneath the sweeping skyline view,',
          'And catch the marker where the cool winds blow.',
        ],
      ],
      limerick: [
        [
          'Climb upward and look at the sky,',
          'With treetops well under your eye.',
          'The breezes blow neat,',
          'Above every street—',
          'You’ve found a clue sitting up high!',
        ],
      ],
    },
  },
  {
    id: 'clinic',
    label: 'Health Center & Clinic',
    keywords: ['clinic', 'medical', 'health', 'hospital', 'infirmary', 'pharmacy', 'nurse', 'doctor', 'wellness'],
    hints: {
      easy: [
        'Head to the campus health center or medical clinic.',
        'The calm building with the first-aid sign.',
      ],
      classic: [
        'Where bandages, thermometers, and kind reassurance cure campus scrapes.',
        'Follow the quiet cross that promises care when you feel worn out.',
      ],
      tricky: [
        'A sanctuary of gentle hands where fevers lose their argument.',
        'Seek the door marked with care where rest is officially prescribed.',
      ],
    },
    stanzas: {
      aabb: [
        [
          'When dizzy heads or scraped-up knees appear,',
          'A calm and steady helping hand waits near.',
          'Walk to the quiet door of rest and care,',
          'Your next healthy clue awaits right there.',
        ],
      ],
      abab: [
        [
          'A gentle pause inside the busy week,',
          'Where soothing advice chases colds away,',
          'No stethoscope is needed as you seek,',
          'Just pause beside the sign of care today.',
        ],
      ],
      limerick: [
        [
          'If sprinting should give you a bruise,',
          'This spot offers comforting news.',
          'With bandages neat,',
          'And chairs off the street—',
          'No cure works quite faster than clues!',
        ],
      ],
    },
  },
  {
    id: 'lecture',
    label: 'Lecture Hall & Classroom',
    keywords: ['lecture', 'classroom', 'class', 'room', 'lt', 'block', 'wing', 'building', 'department', 'dept', 'faculty', 'tower'],
    hints: {
      easy: [
        'Head to the main lecture hall or academic building named in your route.',
        'Look where students gather with notebooks for daily classes.',
      ],
      classic: [
        'Where chalk dust drifts, slides click forward, and attendance matters.',
        'Seek the rows of desks that turn freshers into scholars.',
      ],
      tricky: [
        'An echo chamber of bright ideas and hastily scribbled margins.',
        'Walk to the doorway guarded by timetables and ticking clocks.',
      ],
    },
    stanzas: {
      aabb: [
        [
          'Where chalk lines dance and marker caps click loud,',
          'And morning slides greet every sleepy crowd,',
          'Find the neat rows where daily notes unfold,',
          'Your next bright clue awaits there, crisp and bold.',
        ],
        [
          'Past timetables pinned neatly on the wall,',
          'Echoes of wisdom drift along the hall.',
          'Slip to the entrance where attendance counts,',
          'And watch how fast your fresher spirit mounts.',
        ],
      ],
      abab: [
        [
          'Bright whiteboards wipe yesterday clean away,',
          'As students scramble for the corner seat,',
          'Pause at the hall where lessons guide the day,',
          'And spot the marker tucked in quiet retreat.',
        ],
      ],
      limerick: [
        [
          'Sit up in the front or the back,',
          'With highlighters stacked in your pack.',
          'Between slide one and ten,',
          'Drop your notebook and pen—',
          'This clue keeps the hunt right on track!',
        ],
      ],
    },
  },
];

export const FINALE_CODAS: Record<RhymeScheme, string[]> = {
  aabb: [
    'Congratulations—five stops won at last,\nYour campus legend now is growing fast!',
    'You solved the path and beat the ticking race,\nA freshers’ crown awaits you in this place!',
  ],
  abab: [
    'Five riddles solved, the final mark is found,\nNow claim your prize and celebrate the crown!',
  ],
  limerick: [
    'Five stops and your hunt is complete—\nGive every tired teammate a treat!',
  ],
};
