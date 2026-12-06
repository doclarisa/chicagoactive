import type { FaqItem } from "./schema";

// Stage 2 Wave 1 — cities with 2+ own listings, cleared for a /city/[slug]
// page. Below this bar, a city stays filter-only on /directory (no URL) —
// "we do not build a page we can't fill." intro is hand-written from each
// city's actual own listings (see lib/cities.ts's sibling — this file has
// no auto-generated content). county is the majority county among a city's
// own listings, used for breadcrumbs/badges; some border cities (Barrington)
// genuinely span more than one county, which the intro text reflects instead
// of the single county field.
export type CityDef = {
  name: string;
  slug: string;
  county: string;
  intro: string;
  // Hand-authored, named-entity FAQs that answer a specific real query
  // (e.g. "is there a senior center in Schaumburg") rather than the generic
  // computed "Is it free?" / "Do I need to register?" pair every city page
  // gets from buildPageFaq -- reserved for cities worth the extra research,
  // not filled in by default.
  extraFaqs?: FaqItem[];
};

export const CITIES: CityDef[] = [
  {
    name: "Wheaton",
    slug: "wheaton",
    county: "DuPage",
    intro:
      "Cantigny Park sells a discounted 65+ membership ($50 single/$90 dual) to its gardens and museums, and the Wheaton Park District runs open pickleball nights plus a beginner-friendly hybrid class at Central Athletic Complex.",
  },
  {
    name: "Yorkville",
    slug: "yorkville",
    county: "Kendall",
    intro:
      "The Beecher Center runs a free weekday senior-services program that includes a Fit & Strong exercise class, and Yorkville Public Library runs chair yoga, computer classes, one-on-one tech help, a walking club, and tabletop-gaming nights (Dungeons & Dragons, Magic: The Gathering) alongside its book clubs.",
  },
  {
    name: "Park Ridge",
    slug: "park-ridge",
    county: "Cook",
    intro:
      "Maine Township's MaineStreamers runs yoga, Zumba Gold, bingo nights, and day trips out of the Feldman Center, and the Park District's S.T.A.R. program at the Centennial Activity Center runs Sound Bath relaxation sessions, two levels of Mah Jongg, and tap dance alongside line dancing. Park Ridge Public Library runs Doorstep Delivery and a Museum Pass program, and the Park Ridge History Center opens its 1908 Solomon Cottage location on the 2nd and 4th Saturday of the month for local-history exhibits.",
  },
  {
    name: "Niles",
    slug: "niles",
    county: "Cook",
    intro:
      "Niles Senior Center runs luncheons, exercise and dance classes, computer training, and clubs for adults 55+ out of its Civic Center Drive facility, Niles-Maine District Library offers homebound delivery and Chair Yoga for Adults alongside its Museum Adventure Pass program, and the Niles Historical and Cultural Center is a free stop for local history in the village's former police station.",
  },
  {
    name: "Wilmette",
    slug: "wilmette",
    county: "Cook",
    intro:
      "Mallinckrodt is Wilmette Park District's community center for adults 50+, with drop-in Humanities Discussion, Canasta, and Mah Jongg groups plus day trips and Sunday concerts in the park. Wilmette Public Library delivers books to homebound patrons and keeps a hearing loop and other assistive technology on hand, Wilmette History Museum is free to visit, and the Wilmette Police Department runs a free daily wellness call-in program for independent seniors.",
  },
  {
    name: "Des Plaines",
    slug: "des-plaines",
    county: "Cook",
    intro:
      "GENCenter (formerly Frisbie Senior Center) runs more than 65 ongoing programs for older adults out of a 20,000-square-foot activity center open to everyone, resident or not, and Center of Concern runs case management, a Senior Companion Program, and a Memory Café for the wider Maine Township area. Des Plaines Public Library offers home delivery and technology classes, Des Plaines History Center is free to visit with guided tours of the 1907 Kinder House Museum, and the Park District's Prairie Lakes Fitness gives residents 55+ free access to its indoor walking track.",
  },
  {
    name: "Rolling Meadows",
    slug: "rolling-meadows",
    county: "Cook",
    intro:
      "Rolling Meadows Park District's Adult Activity Center runs day trips, a woodshop, and a hobby room, with a discounted membership rate for members 90+, Rolling Meadows Library offers Technology Help sessions and a Museum Adventure Pass, the city's Aging and Disability Services team provides free case management for older residents, and the Rolling Meadows Historical Museum is a free Sunday-only stop inside a replica 1950s ranch home.",
  },
  {
    name: "Mount Prospect",
    slug: "mt-prospect",
    county: "Cook",
    intro:
      "Mount Prospect Park District runs a $1 Bingo Bonanza, free senior walking, and a ballet class for older adults, the Village's Human Services Department runs a Senior Hub, free seated exercise classes, and home-safety assessments, Mount Prospect Public Library offers home delivery and museum passes, and the Mount Prospect Historical Society gives free weekly tours of the 1906 Dietrich Friedrichs House.",
  },
  {
    name: "Palatine",
    slug: "palatine",
    county: "Cook",
    intro:
      "Palatine Township Senior Citizens Council, one of three state-accredited senior centers in Illinois, runs a full slate of recreation, fitness, and social programs for members 50+, Palatine Library District offers Chair Yoga and museum-pass access, and Clayson House Museum gives free tours of an 1890s home furnished with more than 1,000 pieces of Palatine history.",
  },
  {
    name: "Prospect Heights",
    slug: "prospect-heights",
    county: "Cook",
    intro:
      "Prospect Heights Park District's Active Adults program runs day trips out of its Camp McDonald Road center, and Prospect Heights Public Library runs book clubs and tech classes plus homebound delivery.",
  },
  {
    name: "Hoffman Estates",
    slug: "hoffman-estates",
    county: "Cook",
    intro:
      "Hoffman Estates Park District's 50+ Active Adults Center at the Triphahn Center runs a daily hot lunch, bingo, and craft classes for about $5 a month, and the Palatine Library District's North Hoffman Branch serves the area's north side alongside Schaumburg Township's Disability & Senior Services.",
  },
  {
    name: "Northbrook",
    slug: "northbrook",
    county: "Cook",
    intro:
      "North Suburban YMCA's Active Older Adults program runs Chair Yoga, Balance for Walking, and Parkinson's Exercise Plus, and Northbrook Park District's Senior Center rounds out the recreation side. Northbrook Public Library runs a dedicated Senior Services and Outreach program with home delivery and tech help, and Northbrook Historical Society Museum is a free first-Sunday stop for local history.",
  },
  {
    name: "Northfield",
    slug: "northfield",
    county: "Cook",
    intro:
      "North Shore Senior Center, headquartered in Northfield, is open to everyone with no age or residency requirement — Lifelong Learning classes, fitness, caregiver support, and counseling all run from its campus. The Northfield Branch of the Winnetka-Northfield Public Library District has partnered with NSSC on book clubs and book donations for more than 17 years.",
  },
  {
    name: "Glenview",
    slug: "glenview",
    county: "Cook",
    intro:
      "The East Wing Glenview Senior Center anchors the Park District's senior programming, and the Village's Senior Services office, working with North Shore Senior Center, runs a free medical equipment loan closet and Medicare guidance. Glenview Public Library delivers materials to homebound residents and lends dementia-care Memory Kits, and The Grove National Historic Landmark is a free 150-acre nature preserve with docent-led weekend tours.",
  },
  {
    name: "River Forest",
    slug: "river-forest",
    county: "Cook",
    intro:
      "River Forest Public Library runs Coffee Monday, Craft and Chat, and a Celebrating Seniors program, and the Park District's Adult Variety Programs cover Bridge, Improv, and DSLR photography. Senior Citizens' Center of Oak Park and River Forest (SCCOPRF) and the Park District of Oak Park jointly run a Lifelong Learning membership open to River Forest residents too, based just over the border at Oak Park's Dole Center. Trailside Museum of Natural History, run by the Forest Preserves of Cook County, is free to visit with live native animals and nearly 5 miles of trails through Thatcher Woods.",
  },
  {
    name: "Oak Lawn",
    slug: "oak-lawn",
    county: "Cook",
    intro:
      "Oak Lawn Park District runs senior programming alongside the Village's own Oak Lawn Senior Center at the Memorial Activity Center, which offers exercise classes, arts & crafts, and a monthly box lunch. Oak Lawn Public Library rounds it out with Tech Help sessions and AgeOptions-funded Chromebook lending for adults 60 and up.",
  },
  {
    name: "Tinley Park",
    slug: "tinley-park",
    county: "Cook",
    intro:
      "The STARS Senior Drop-In Center gives Tinley Park's older adults a dedicated recreation space, and Tinley Park Public Library runs a monthly Memory Café plus a Memory Care Collection for people with dementia and their caregivers. Tinley Park Historical Society opens its Landmark Chapel and Schoolhouse Museums, free, out of an 1884 church building.",
  },
  {
    name: "Palos Heights",
    slug: "palos-heights",
    county: "Cook",
    intro:
      "Palos Heights Senior & Adult Programs runs the city's recreational offerings for older residents, and Palos Heights Public Library adds a Vinyl Record Listening Club and Museum Adventure Pass access to the mix.",
  },
  {
    name: "Riverside",
    slug: "riverside",
    county: "Cook",
    intro:
      "Riverside Township Senior Citizens Society runs free exercise classes for older residents, and the free Riverside Historical Museum, run by the Village's Historical Commission, covers Frederick Law Olmsted and Calvert Vaux's 1868 landscape design for the village — a National Historic Landmark.",
  },
  {
    name: "Brookfield",
    slug: "brookfield",
    county: "Cook",
    intro:
      "Brookfield Zoo Chicago offers senior admission discounts and free days, and the Linda Sokol Francis Brookfield Library runs senior fitness classes, Medicare workshops, and home delivery for residents who can't get to the library in person.",
  },
  {
    name: "Homewood",
    slug: "homewood",
    county: "Cook",
    intro:
      "Homewood-Flossmoor Park District's Adult & Senior (VIP) Programs anchor the recreation side, and the Village of Homewood's Senior Services connects residents with service and care coordinators for assessments and referrals. Homewood Public Library rounds it out with home delivery, tech classes, and genealogy and mahjong groups.",
  },
  {
    name: "Flossmoor",
    slug: "flossmoor",
    county: "Cook",
    intro:
      "Flossmoor Public Library runs Senior Bagels & Bingo alongside gentle yoga and computer classes for adults, and the Homewood-Flossmoor Park District's Adult & Senior (VIP) Programs give Flossmoor residents the same shared recreation access as their Homewood neighbors.",
  },
  {
    name: "Palos Hills",
    slug: "palos-hills",
    county: "Cook",
    intro:
      "The 39ers Club and Horizons Club at Palos Hills Community Center run bingo-and-lunch gatherings for residents 55+ and 60+, Green Hills Public Library District adds Doorside Delivery and a Career Online High School program for adults, and Moraine Valley Community College's 50+ Ageless Learning offers non-credit courses for adults 50 and up.",
  },
  {
    name: "Evergreen Park",
    slug: "evergreen-park",
    county: "Cook",
    intro:
      "The Evergreen Park Office of Citizens' Services runs the village's senior center, and Evergreen Park Public Library connects residents 60+ to the 24-hour Friendship Line and free Telephone Topics calls on Medicare fraud prevention and falls prevention.",
  },
  {
    name: "La Grange Park",
    slug: "la-grange-park",
    county: "Cook",
    intro:
      "Community Park District's Prime Time Club and Pinochle Club serve residents 55+, and La Grange Park Public Library adds book clubs, free Mango Languages access, and museum passes covering 17 area attractions including Brookfield Zoo and Cantigny.",
  },
  {
    name: "Hillside",
    slug: "hillside",
    county: "Cook",
    intro:
      "Proviso Township's Senior Services runs a free Senior Ride Program, congregate meals, and a Handyman Service for Hillside residents, the Memorial Park District Senior Club adds recreation, and Hillside Public Library rounds it out with Friday Chair and Floor Yoga plus a monthly book discussion.",
  },
  {
    name: "La Grange",
    slug: "la-grange",
    county: "Cook",
    intro:
      "Park District of La Grange runs weekly Pinochle and monthly Senior Socials for residents 55+, La Grange Public Library adds streaming, language, and career resources, and the La Grange Area Historical Society opens the free Vial House Museum out of an 1874 home.",
  },
  {
    name: "Western Springs",
    slug: "western-springs",
    county: "Cook",
    intro:
      "The Western Springs Senior Center runs mahjong, scrabble, canasta, and Tai Chi for members 55+, Thomas Ford Memorial Library adds Mah Jongg meetups and a Village-partnered Social Worker at the Library, and the free Water Tower Museum covers local history inside the 1892 village water tower.",
  },
  {
    name: "Palos Park",
    slug: "palos-park",
    county: "Cook",
    intro:
      "The Village's Ages 55 & Better Club meets monthly with a packaged lunch and entertainment, and Palos Historical Society preserves local history by appointment for Palos Township residents.",
  },
  {
    name: "Morton Grove",
    slug: "morton-grove",
    county: "Cook",
    intro:
      "Morton Grove Senior Center (Family and Senior Services) anchors the village's senior programming, and Morton Grove Public Library adds homebound delivery, Healthy Living programs, and museum passes.",
  },
  {
    name: "Geneva",
    slug: "geneva",
    county: "Kane",
    intro:
      "Geneva Park District's adult/senior catalog runs from meditation and pickleball to golf and martial arts through the Geneva Friendly Senior Club, and the public library hosts a monthly Memory Café for residents living with memory loss and their caregivers.",
  },
  {
    name: "Oswego",
    slug: "oswego",
    county: "Kendall",
    intro:
      "The Oswego Senior & Community Center runs free computer and international cooking classes, and Oswego Public Library hosts a Dungeons & Dragons group, a Magic: The Gathering meetup, and a Thursday-evening knitting circle at its Montgomery campus.",
  },
  {
    name: "Plainfield",
    slug: "plainfield",
    county: "Will",
    intro:
      "Plainfield Township runs a Senior Shuttle bus for residents out of its Community Center, and Plainfield Area Public Library sets aside priority hours for seniors Monday, Wednesday, and Friday mornings, with quarterly tech classes and home book/audiobook delivery arranged through its Outreach Services Coordinator.",
  },
  {
    name: "Zion",
    slug: "zion",
    county: "Lake",
    intro:
      "Zion Park District's 55 & Over Club ($15/year) runs a packed calendar of dominoes and card games, a Monday walking group, Senior Fit aerobics, and day trips to spots like the Milwaukee County Zoo, while Zion-Benton Public Library hosts a recurring Senior Social Hour with games and refreshments.",
  },
  {
    name: "Lemont",
    slug: "lemont",
    county: "Cook",
    intro:
      "Lemont Township's senior center runs a weekday Community Café and a monthly Senior Citizen Association meeting, and The CORE Fitness & Aquatic Complex — run by the Lemont Park District — is a SilverSneakers location with an indoor pool and fitness classes at no extra cost for qualifying Medicare plans.",
  },
  {
    name: "Park Forest",
    slug: "park-forest",
    county: "Cook",
    intro:
      "Rich Township's Shirley J. Green Senior Center in downtown Park Forest runs about 14 activities including Tai Chi, chair Zumba, and card games, plus a $5 sit-down lunch every Wednesday, while the public library hosts a free drop-in knitting and crocheting circle every Thursday.",
  },
  {
    name: "Schaumburg",
    slug: "schaumburg",
    county: "Cook",
    intro:
      "Schaumburg Park District's Senior Center runs daily drop-in games (bocce, billiards, canasta, bridge), weekly pickleball, a 50+ indoor softball league, and a 55+ golf league, and the township library hosts a monthly Memory Café for people living with dementia and their caregivers. Schaumburg Township District Library runs well over a thousand adult programs a year, and the Village of Schaumburg's Senior Center — The Barn — serves daily meals and activities for seniors from Schaumburg and nearby communities.",
    extraFaqs: [
      {
        question: "Is there a senior center in Schaumburg, IL?",
        answer:
          "Yes, two. The Village of Schaumburg runs The Barn at 231 S Civic Drive, with daily meals and activities (sign up by the day or month). Separately, the Schaumburg Park District runs its own Senior Center at 505 N. Springinsguth Road, with daily drop-in games, pickleball, and fitness classes — no meals, but no sign-up required either.",
      },
      {
        question: "What is The Barn senior center in Schaumburg?",
        answer:
          "The Barn is the Village of Schaumburg's senior center at 231 S Civic Drive. It welcomes seniors and residents with disabilities from Schaumburg, Hoffman Estates, Schaumburg Township, and nearby communities for daily meals and activities — joining an activity requires signing up for that day's lunch too.",
      },
      {
        question: "What is the Schaumburg Memory Café?",
        answer:
          "A free monthly gathering run by Schaumburg Township District Library at the Central Library (130 S. Roselle Road), for people living with dementia or memory loss along with a caregiver. It meets the first Tuesday of the month, 10-11:30am, and pairs social time with a themed activity and light refreshments.",
      },
      {
        question: "Does Schaumburg Township's Disability & Senior Services serve Schaumburg residents?",
        answer:
          "Yes — despite the office being based in Hoffman Estates, Schaumburg Township's Disability & Senior Services covers the whole township, including Schaumburg, Hoffman Estates, Hanover Park, Roselle, and Elk Grove Village. It runs $5 drop-in fitness classes (Zumba Gold, Chair Yoga, Tai Chi, and more), a walking group, and day trips.",
      },
    ],
  },
  {
    name: "Franklin Park",
    slug: "franklin-park",
    county: "Cook",
    intro:
      "Leyden Township's Leyden United Senior Club runs luncheons, movie days, and arts & crafts days out of its Franklin Park office, and the Village's weekday senior lunch program at the Centre at North Park gives you a free first lunch and pairs the meal with daily bingo and monthly health fairs.",
  },
  {
    name: "Skokie",
    slug: "skokie",
    county: "Cook",
    intro:
      "Skokie Park District's Active Adults hub at Oakton Community Center runs water aerobics, Tai Chi Chih, Mah Jong, and a full slate of day trips, and the public library offers free one-on-one tech help along with Mango Languages access covering more than 60 languages. Oakton College's Emeritus Program runs weekly lectures for adults 55+, Mather's — More Than a Café serves a low-cost weekday lunch for 60+, the Village of Skokie runs free senior benefit and Medicare counseling, and Devonshire Cultural Center teaches dance, culinary, and fine arts classes for adults.",
  },
  {
    name: "Evanston",
    slug: "evanston",
    county: "Cook",
    intro:
      "Evanston's Levy Senior Center runs cultural arts classes and a weekday congregate lunch, the public library hosts a weekly Language Café and free one-on-one Tech Trainer sessions in English or Spanish, and Ridgeville Park District offers a seated-friendly Zoom yoga class for those who'd rather join from home. Evanston Art Center teaches adult studio classes across seven departments with financial aid available, the Block Museum of Art at Northwestern is free every day it's open, and McGaw YMCA runs open pickleball on six indoor courts for members.",
  },
  {
    name: "Bolingbrook",
    slug: "bolingbrook",
    county: "Will",
    intro:
      "DuPage Township's Levy Senior Center in Bolingbrook runs named clubs for line dancing, ceramics, machine embroidery, and a Thursday choir, plus Meals on Wheels lunches, and the Bolingbrook Park District organizes extended bus trips like a Smoky Mountains tour.",
  },
  {
    name: "Lake Zurich",
    slug: "lake-zurich",
    county: "Lake",
    intro:
      "Ela Township's 50+ senior center offers free membership for residents, a men's-only program, and a subsidized bus, Ela Area Public Library runs a monthly Senior Scrabble Club and Zoom chair yoga, and Keenagers at St. Francis de Sales Parish welcomes anyone 55+ in the area, parishioner or not.",
  },
  {
    name: "Crystal Lake",
    slug: "crystal-lake",
    county: "McHenry",
    intro:
      "Grand Oaks Active Senior Center, run by the Crystal Lake Park District, has named fitness classes like Sit, Stand and Swing and Move It, Shake It, Lift It alongside Beanbag Baseball and open card games, plus fee-based day trips to shows, concerts, and casinos.",
  },
  {
    name: "Berwyn",
    slug: "berwyn",
    county: "Cook",
    intro:
      "North Berwyn Park District's Club 55 runs weekly tai chi, chair yoga, and a bingo/movie night out of its Community Center, and the Berwyn Park District's broader Active Adult program spans fitness, arts, and game days across Proksa Park and the Liberty Cultural Center. Berwyn Public Library runs a free weekly Senior Yoga class and lends tablets to residents 60+, and the Berwyn Historical Society Museum is a free monthly stop for local history.",
  },
  {
    name: "Mundelein",
    slug: "mundelein",
    county: "Lake",
    intro:
      "The Regent Center, run by Mundelein Park & Recreation District, charges a $30 resident/$45 nonresident membership for adults 50-61 to join its weekday programs, and Fremont Public Library cardholders get free access to GetSetUp, an online live-class platform built specifically for adults 55 and up.",
  },
  {
    name: "Arlington Heights",
    slug: "arlington-heights",
    county: "Cook",
    intro:
      "The Arlington Heights Senior Center houses the park district, library, and Catholic Charities under one roof with no residency requirement, and the Park District's Active Adult Program runs a certified woodshop, pickleball conditioning classes, and more than 50 one-day bus tours a year.",
  },
  {
    name: "Waukegan",
    slug: "waukegan",
    county: "Lake",
    intro:
      "Waukegan Public Library's Maker Space teaches embroidery, jewelry-making, and t-shirt printing alongside free GED tutoring, and the Patricia A. Jones Center runs exercise classes, a woodshop, and Medicare counseling for Waukegan Township's 55-and-better residents.",
  },
  {
    name: "Oak Park",
    slug: "oak-park",
    county: "Cook",
    intro:
      "The Park District of Oak Park's Lifelong Learning catalog at the Dole Center covers ceramics, stained glass, weaving, and language classes, run in partnership with the independent nonprofit Senior Citizens' Center of Oak Park and River Forest, while Oak Park Township runs a separate weekday dine-in lunch program and monthly Memory Café. Oak Park Public Library runs a free weekly Chair Yoga class over Zoom and a dedicated Older Adults program, Oak Park Conservatory is a free greenhouse and garden, Oak Park River Forest Museum covers local history for a low resident admission, and West Cook YMCA's Healthy Aging Program serves members 62 and up with fitness classes and free chronic-disease-prevention programs.",
  },
  {
    name: "Barrington",
    slug: "barrington",
    county: "Cook",
    intro:
      "The Barrington Area Council on Aging (BACOA) runs a Monday lunch-and-bingo gathering at the park district's Fitness & Recreation Center and a twice-monthly Game Club, plus a Senior Planet tech series from AARP, and the Barrington Area Library runs recurring Game-O-Rama and Senior Scrabble sessions along with home delivery for homebound patrons. Barrington itself straddles Cook and Lake counties, and these programs serve the whole area regardless of which side you're on. The Barrington Preservation Society's Town Museum, on the library's lower level, is a free Wednesday-morning stop for local history.",
  },
  {
    name: "Forest Park",
    slug: "forest-park",
    county: "Cook",
    intro:
      "Howard Mohr Community Center runs Monday/Thursday shopping trips for anyone 55 and up alongside weekly day trips and a Senior Citizens Club with bingo, and the Park District of Forest Park offers a free hospital-sponsored Zumba Gold class along with in-person and virtual yoga. Forest Park Public Library covers the cost of the AARP Driver Safety Course for residents with a library card and runs home delivery for patrons who can't visit in person.",
  },
  {
    name: "Lombard",
    slug: "lombard",
    county: "DuPage",
    intro:
      "Helen Plum Library runs monthly Senior Socials and hands-on Technology Classes, plus sewing, laser-cutting, and Cricut drop-in hours at Studio 411, its makerspace, and York Township's Senior Activity Center pairs a packed dance and fitness schedule with an on-site hair salon and free Tuesday movie afternoons.",
  },
  {
    name: "Elgin",
    slug: "elgin",
    county: "Kane",
    intro:
      "Gail Borden Public Library's older-adult programming includes a standing Pinochle Club, one-on-one \"Device Advice\" tech help, and a bilingual Memory Café (\"Cafecito entre Amigos\"), and Senior Services Associates staffs Kane County's Area Agency on Aging office with in-person hours every Thursday morning at The Centre of Elgin.",
  },
  {
    name: "Highland Park",
    slug: "highland-park",
    county: "Lake",
    intro:
      "Highland Park's Division of Senior Services runs bridge, canasta, and mah-jongg alongside fitness classes like Nia and a bone-and-balance booster, and the Highland Park Park District hosts a monthly 55+ potluck gathering at Lincoln Community Center from April through October.",
  },
  {
    name: "Downers Grove",
    slug: "downers-grove",
    county: "DuPage",
    intro:
      "The Downers Grove Park District's Active Adults program at Lincoln Center runs a Cinema Club, a monthly Lunch Bunch outing, and the Scarlett Bloomers women's club, the public library runs several senior-focused book discussion groups, and Downers Grove Township pairs computer classes with a $3-a-ride Dial-A-Ride service.",
  },
  {
    name: "Chicago Heights",
    slug: "chicago-heights",
    county: "Cook",
    intro:
      "Chicago Heights Park District sells a discounted \"Senior/Tercer Edad\" membership for access to the Recreation Center's pool and fitness room, Bloom Township runs a free twice-weekly Stronger Seniors chair-exercise class (a doctor's waiver is required to start), and the Harold Colbert Jones Memorial Community Center hosts a recurring Golden Ager lunch gathering.",
  },
  {
    name: "West Chicago",
    slug: "west-chicago",
    county: "DuPage",
    intro:
      "West Chicago Park District's 50+ program runs joint events with the Warrenville and Winfield Park Districts, including a river boat cruise and a visit to the alpacas at Magic Meadows, and Wayne Township's senior center runs a full weekly fitness lineup alongside a medical equipment lending closet.",
  },
  {
    name: "Grayslake",
    slug: "grayslake",
    county: "Lake",
    intro:
      "The Grayslake Senior Activity Center runs Bingocize, ceramics classes, and lifelong-learning talks with free membership for the 60030 zip code, and the Grayslake Park District hosts a monthly Nifty Fifty+ Bingo social for $5 at the door.",
  },
  {
    name: "Orland Park",
    slug: "orland-park",
    county: "Cook",
    intro:
      "Orland Township Senior Services runs a full activity center with trips, luncheons, and dinner dances for residents 55+, and Orland Park Public Library runs a Memory Café for people with dementia and their care partners, a caregiver support group, book clubs, and tech classes.",
  },
  {
    name: "Wheeling",
    slug: "wheeling",
    county: "Cook",
    intro:
      "The Village of Wheeling runs a Senior Congregate Dining Program with a nutritious weekday lunch, and the Wheeling Park District's Active Adults program adds drop-in games and crafts, classes, and organized day trips for residents 55+.",
  },
  {
    name: "Glencoe",
    slug: "glencoe",
    county: "Cook",
    intro:
      "The Village of Glencoe's Older Adult Services program runs wellbeing checks and a House Watch program alongside Family Service of Glencoe's older-adult consultations and Vibrant Living discussion group, and the Chicago Botanic Garden — just inside Glencoe — offers a discounted Senior Tuesday.",
  },
  {
    name: "Norridge",
    slug: "norridge",
    county: "Cook",
    intro:
      "The Norridge Park District runs senior-specific classes and social groups including Bingo, brunches, and Pinochle, and the Seniors Assistance Center (now part of Aging Care Connections) adds home-delivered and dine-in meals plus caregiver support groups and a Memory Café.",
  },
  {
    name: "Hanover Park",
    slug: "hanover-park",
    county: "Cook",
    intro:
      "Hanover Park Park District runs adult and senior art and music lessons, and Hanover Township's Senior Center in nearby Bartlett — the township-wide resource for Hanover Park's older residents — adds fitness classes, day trips, tech classes, cards, and Bingo.",
  },
  {
    name: "Bridgeview",
    slug: "bridgeview",
    county: "Cook",
    intro:
      "Bridgeview Park District's 55 and Better program runs alongside the Village's own Enjoying the Good Life in Bridgeview, a free 55+ series of recreational events with food, music, and dancing established by Mayor Steve Landek.",
  },
  {
    name: "Calumet City",
    slug: "calumet-city",
    county: "Cook",
    intro:
      "Thornton Township's Calumet City Senior Center runs a full slate of senior services, and Calumet Memorial Park District — a separate organization — runs its own Senior Programs and Senior Fitness classes through its registration catalog.",
  },
  {
    name: "Naperville",
    slug: "naperville",
    county: "DuPage",
    intro:
      "Naperville Park District's Active Adults program runs alongside Naperville Public Library's Senior Tech Club (cloud storage to AI) and a full slate of adult book clubs across its three branches.",
  },
  {
    name: "Elmhurst",
    slug: "elmhurst",
    county: "DuPage",
    intro:
      "Elmhurst Park District's Senior Program runs alongside Elmhurst YMCA's Chair Yoga and senior fitness classes, and Elmhurst Public Library adds Homebound Delivery and a Caregiver's Corner collection.",
  },
  {
    name: "Deerfield",
    slug: "deerfield",
    county: "Lake",
    intro:
      "Deerfield Park District's Patty Turner Senior Center runs a full activity slate, and West Deerfield Township's Senior Services adds a Hospital Taxi program, daily Senior Call check-ins, and medical transportation for homebound residents.",
  },
  {
    name: "Hinsdale",
    slug: "hinsdale",
    county: "DuPage",
    intro:
      "The Community House's Active Adults program runs alongside Hinsdale Public Library's job-skills training, digital literacy classes, and book clubs.",
  },
  {
    name: "Lake Forest",
    slug: "lake-forest",
    county: "Lake",
    intro:
      "Dickinson Hall Senior Center anchors the city's senior programming, and Lake Forest Library adds GetSetUp — a free online learning platform for adults 55+ — plus One-on-One Tech Help and Homebound Delivery.",
  },
  {
    name: "Aurora",
    slug: "aurora",
    county: "Kane",
    intro:
      "Fox Valley Park District's Active Adults program at Prisco Community Center runs alongside Aurora Public Library's Huayun Aurora Seniors, a cultural, wellness, and lifelong-learning meetup for adults 55+.",
  },
  {
    name: "St. Charles",
    slug: "st-charles",
    county: "Kane",
    intro:
      "St. Charles Park District's Adult Activity Center runs a full slate of trips, fitness, and card games, and St. Charles Public Library adds computer classes, book clubs, and a weekly American Mahjong open-play session.",
  },
  {
    name: "Batavia",
    slug: "batavia",
    county: "Kane",
    intro:
      "Batavia Park District's Senior & Adult Variety Programs run alongside Batavia Public Library's Home Delivery and technology support.",
  },
  {
    name: "Libertyville",
    slug: "libertyville",
    county: "Lake",
    intro:
      "Libertyville Senior Center anchors the city's senior programming, and Cook Memorial Public Library's downtown Cook Park Library branch adds book clubs, ESL classes, one-on-one tech help, and outreach to area senior centers and homebound patrons.",
  },
  {
    name: "Vernon Hills",
    slug: "vernon-hills",
    county: "Lake",
    intro:
      "Vernon Hills Park District's Pickleball program runs alongside Cook Memorial Public Library's Aspen Drive branch, which adds book clubs, tech help, ESL classes, and outreach to area senior centers and homebound patrons.",
  },
  {
    name: "Clarendon Hills",
    slug: "clarendon-hills",
    county: "DuPage",
    intro:
      "Clarendon Hills Park District's 60+ Social Club runs alongside Clarendon Hills Public Library's American Mahjong instruction, Google Suite classes, and nature walks.",
  },
  {
    name: "Westmont",
    slug: "westmont",
    county: "DuPage",
    intro:
      "Westmont Park District's Senior Programs run alongside Westmont Public Library's monthly homebound delivery and dementia-friendly presentations for people with dementia and their caregivers.",
  },
  {
    name: "Woodstock",
    slug: "woodstock",
    county: "McHenry",
    intro:
      "SOAR@Dorr (Serving Older Active Residents) runs Woodstock's senior programming, and Woodstock Public Library's monthly Community Hub adds drop-in tech help and free health screenings.",
  },
  {
    name: "Gurnee",
    slug: "gurnee",
    county: "Lake",
    intro:
      "Gurnee Park District's Monthly Mixer (55+) runs alongside Warren-Newport Public Library's outreach to retirement, assisted living, and memory care communities, with monthly Lobby Stops and staff-led book discussions.",
  },
  {
    name: "Addison",
    slug: "addison",
    county: "DuPage",
    intro:
      "Addison Park District's Active Adults & Senior Club runs alongside Addison Public Library's Adult Services, including a Genealogy Club and one-on-one appointments with a dedicated Social Services Librarian.",
  },
  {
    name: "Darien",
    slug: "darien",
    county: "DuPage",
    intro:
      "Darien Park District's Senior Programs run alongside Indian Prairie Public Library's three monthly book clubs (Nonfiction at Night, Crime Readers, Novel Idea), homebound delivery, and ESL instruction.",
  },
  {
    name: "New Lenox",
    slug: "new-lenox",
    county: "Will",
    intro:
      "New Lenox Community Park District's Active Adult Exercise Classes run alongside a Senior Center inside New Lenox Public Library's Adult Services Department, with a coffee-and-treats meetup every other month.",
  },
  {
    name: "Homer Glen",
    slug: "homer-glen",
    county: "Will",
    intro:
      "Homer Township Public Library's Adults & Seniors programs run alongside Homer Township Senior Services' Founders Activity Center, which hosts a monthly Bingo game — two separately run organizations that share the Homer Township name.",
  },
  {
    name: "Glendale Heights",
    slug: "glendale-heights",
    county: "DuPage",
    intro:
      "The Linda Jackson Center for Senior Citizens runs Glendale Heights' senior programming, and Glenside Public Library adds a heavy slate of adult programming, including job-skills training, digital literacy, and book clubs.",
  },
  {
    name: "Villa Park",
    slug: "villa-park",
    county: "DuPage",
    intro:
      "The Villa Park Recreation Center's Adults & Seniors (60+) program runs alongside Villa Park Public Library, which offers home delivery every other Wednesday and access to the Illinois Talking Book Outreach Center.",
  },
  {
    name: "Bloomingdale",
    slug: "bloomingdale",
    county: "DuPage",
    intro:
      "The Michael A. Miliotti Senior Center (Bloomingdale Township) anchors the village's senior programming, and Bloomingdale Public Library adds job-skills training, digital literacy classes, and book clubs.",
  },
  {
    name: "Oak Brook",
    slug: "oak-brook",
    county: "DuPage",
    intro:
      "Oak Brook Park District's Pioneer Programs (60+) anchors the village's senior calendar with luncheons, trips, and classes, and Oak Brook Public Library adds book clubs and tech help. Graue Mill and Museum, a free 1852 water-powered gristmill run by the Forest Preserve District of DuPage County, is a short trip from the village center.",
  },
  {
    name: "Itasca",
    slug: "itasca",
    county: "DuPage",
    intro:
      "Itasca Senior Club, run by the Itasca Park District, hosts a monthly luncheon plus organized trips, and Itasca Community Library's Adult Services runs a crafting group, tech classes, and a chess club. The Itasca Historical Depot Museum, a restored 1873 train depot, is a free local-history stop.",
  },
  {
    name: "Wood Dale",
    slug: "wood-dale",
    county: "DuPage",
    intro:
      "Wood Dale Park District's Senior Programs & Trips runs a rotating seasonal menu — Sip & Stroll, Strong & Steady, and more — and Wood Dale Public Library adds a Thursday Mix drop-in social for adults 55+. Yesterday's Farm Museum, run by the Wood Dale Historical Society, is a free local-history stop on a restored 1800s farm.",
  },
  {
    name: "Antioch",
    slug: "antioch",
    county: "Lake",
    intro:
      "Antioch Township Senior Services runs the village's senior center for $7 a day including breakfast and lunch, and the Lakes Region Historical Society's Schoolhouse Museum is a free local-history stop in an 1892 schoolhouse. Antioch Public Library District runs a free monthly Fireside Fridays social hour.",
  },
  {
    name: "Johnsburg",
    slug: "johnsburg",
    county: "McHenry",
    intro:
      "McHenry Township Senior Center, physically located in Johnsburg, runs case management, transportation, and computer classes, and Johnsburg Public Library District adds chair yoga, a book club, and a photography club.",
  },
  {
    name: "Alsip",
    slug: "alsip",
    county: "Cook",
    intro:
      "Worth Township Senior Center is a busy weekday drop-in hub for card games, chair exercise, and bingo, the Alsip Park District runs its own Senior Club bingo-and-social gathering out of the Apollo Recreation Center, and the Alsip-Merrionette Park Public Library adds an AARP Smart Driver course, SilverSneakers-certified chair yoga, and AgeOptions benefits enrollment.",
  },
  {
    name: "Warrenville",
    slug: "warrenville",
    county: "DuPage",
    intro:
      "Warrenville Public Library runs Book-a-Librarian tech help alongside book clubs, ESL, and a genealogy club, and the Warrenville Park District's PrimeTimers (50+) program adds Mahjong Mondays, a Tuesday Lunch Bunch, day trips, and pickleball.",
  },
  {
    name: "Shorewood",
    slug: "shorewood",
    county: "Will",
    intro:
      "Troy Township Senior Program runs a twice-weekly drop-in center with card games and a Friday bridge group, and the newly opened Village of Shorewood YMCA adds an Active Older Adults fitness class with a waived joiner's fee for residents.",
  },
  {
    name: "Wauconda",
    slug: "wauconda",
    county: "Lake",
    intro:
      "Wauconda Park District's Active Seniors (55+) program runs a biweekly Coffee, Cards and More morning and a free Senior Walking Club, and Wauconda Township adds a free weekly Cards and Game Players Club plus a Zumba Gold class out of Township Hall.",
  },
  {
    name: "Bensenville",
    slug: "bensenville",
    county: "DuPage",
    intro:
      "The Village of Bensenville's Heritage Center runs daily drop-in activities from chair yoga to bingo, the Park District's Young at Heart program adds trips and an Oak Room social lounge at Deer Grove Leisure Center, and Bensenville Community Public Library's WITS Workout covers brain-health programming for older adults.",
  },
  {
    name: "Country Club Hills",
    slug: "country-club-hills",
    county: "Cook",
    intro:
      "The OAK senior program runs a full weekly lineup of cards, line dancing, and crochet out of City Hall, and the City's own Fitness Center adds a discounted self-directed gym membership for residents 55 and older.",
  },
  {
    name: "Hazel Crest",
    slug: "hazel-crest",
    county: "Cook",
    intro:
      "The Village of Hazel Crest runs a senior room with Bid Whist, Keno, and Chess afternoons, the Hazel Crest Park District adds its own Seniors (60+) program and a discounted Fitness Center membership, and the South Suburban Genealogical & Historical Society offers free genealogy research assistance and classes.",
  },
  {
    name: "Crestwood",
    slug: "crestwood",
    county: "Cook",
    intro:
      "Andrew Biela Senior Center, run directly by the Village of Crestwood, packs fitness classes, bingo, card games, and weekly reserved lunches into a weekday-only schedule, and Crestwood Public Library adds a book club and weekly Tech Help Tuesdays drop-in sessions.",
  },
  {
    name: "Northlake",
    slug: "northlake",
    county: "Cook",
    intro:
      "Veterans Park District runs a full weekly calendar for active adults 55 and better, including Aquacize and indoor open-play pickleball, and Northlake Public Library adds a recurring Senior Meetup social afternoon alongside its general adult programming.",
  },
  {
    name: "Summit",
    slug: "summit",
    county: "Cook",
    intro:
      "Summit Public Library runs a virtual Senior Strength Training class over Zoom, and Summit Park District partners with Aging Care Connections on a +55 Seniors series covering Chair Yoga, line dancing, and a free drop-in Senior Walking Club.",
  },
  {
    name: "Worth",
    slug: "worth",
    county: "Cook",
    intro:
      "Worth Park District's Social Seniors Program runs cards, lunches, and a Friendship Club, and Worth Public Library adds free museum admission passes and recurring programs like Bingo with Bob.",
  },
  {
    name: "Berkeley",
    slug: "berkeley",
    county: "Cook",
    intro:
      "Berkeley Public Library runs senior-focused programming, the Park District's Mid Day Fitness class at Lind Park Field House rounds out the active-adult options, and the Village of Berkeley offers residents 62+ a discounted taxi-ride coupon program.",
  },
  {
    name: "Lindenhurst",
    slug: "lindenhurst",
    county: "Lake",
    intro:
      "Lindenhurst Park District's Active Adult Programs cover fitness and pickleball, Hastings Lake YMCA adds SilverSneakers-eligible classes like Tai Chi for Arthritis and Rock Steady Boxing, and Lake Villa District Library rounds out the options with book clubs and tech help.",
  },
  {
    name: "Steger",
    slug: "steger",
    county: "Cook",
    intro:
      "The Village of Steger's own Louis Sherman Community Center runs an Over 50 Club, Chair Fitness, and a Pinochle Club, and the Steger-South Chicago Heights Library adds Senior Bingo and Chair Yoga.",
  },
  {
    name: "Harvard",
    slug: "harvard",
    county: "McHenry",
    intro:
      "Harvard Community Senior Center runs the area's dedicated senior programming, and Harvard Diggins Library adds general adult programs including book clubs and a monthly craft night.",
  },
  {
    name: "Manhattan",
    slug: "manhattan",
    county: "Will",
    intro:
      "The Village of Manhattan's Senior Luncheons bring residents together for a co-sponsored meal, and Manhattan-Elwood Public Library adds a free weekly Senior Social Hour for coffee and conversation.",
  },
  {
    name: "Marengo",
    slug: "marengo",
    county: "McHenry",
    intro:
      "Marengo Park District offers a discounted senior fitness center membership for 62+ residents, and the Marengo Society for Historic Preservation adds monthly meetings and community history events.",
  },
];

export function cityBySlug(slug: string): CityDef | undefined {
  return CITIES.find((c) => c.slug === slug);
}
