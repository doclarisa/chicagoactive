// Business listings (business link pilot, Dec 2026). Private businesses are
// listed free, labelled operatorType "business" (shown as a "Business" badge),
// and carry only what their own site (or the noted source) says.
// Safe to re-run any time -- it upserts by slug and touches nothing else:
//   npx tsx prisma/business-listings/all.ts
import "dotenv/config";
import { PrismaClient, Prisma } from "../../app/generated/prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";

const VERIFIED = new Date("2026-12-15");

type Biz = {
  name: string;
  slug: string;
  description: string;
  category: string;
  activities: string[];
  neighborhood: string;
  county: string;
  city: string;
  citySlug: string;
  sourceUrl: string;
  registration: string;
  registrationUrl: string;
  beginnerFriendly: boolean;
  // Optional details, set only when the business itself confirmed them.
  days?: string[];
  time?: string;
  ageEligibility?: string;
  perk?: string;
  dropIn?: boolean;
  registrationRequired?: boolean;
  verified?: Date;
};

const LISTINGS: Biz[] = [
  // ---------- Tai chi ----------
  {
    name: "Chicago Tai Chi",
    slug: "chicago-tai-chi",
    description:
      'A downtown Chicago tai chi and qigong school led by head instructor Chris Cinnamon. Its "Tai Chi for Balance" online course is aimed at people concerned about balance or who have had a recent fall, and it also offers a free video lesson series, an in-person membership and private instruction. Classes are available in person and online, so it works even if getting downtown is hard. Check the website for the current class schedule and prices.',
    category: "pickleball-fitness",
    activities: ["tai-chi"],
    neighborhood: "Downtown Chicago (and online)",
    county: "Cook",
    city: "Chicago",
    citySlug: "chicago",
    sourceUrl: "https://www.chicagotaichi.org/",
    registration: "See class schedule and online courses at chicagotaichi.org",
    registrationUrl: "https://www.chicagotaichi.org/",
    beginnerFriendly: true,
  },
  {
    name: "Body & Brain Yoga Tai Chi - Skokie",
    slug: "body-and-brain-yoga-tai-chi-skokie",
    description:
      "A Skokie studio on Dempster Street (between Crawford and McCormick) teaching Qigong & Tai Chi classes for all levels, alongside its yoga, core and energy-movement classes. Many classes are offered both in the studio and online. Call or check the studio page for the current weekly schedule.",
    category: "pickleball-fitness",
    activities: ["tai-chi"],
    neighborhood: "Skokie",
    county: "Cook",
    city: "Skokie",
    citySlug: "skokie",
    sourceUrl: "https://www.bodynbrain.com/tai-chi/il/skokie",
    registration: "3421 Dempster St, Skokie. Call (847) 562-9642 or book on the studio page",
    registrationUrl: "https://www.bodynbrain.com/tai-chi/il/skokie",
    beginnerFriendly: true,
  },
  {
    name: "Chenjiagou Taijiquan USA - Chicago",
    slug: "chenjiagou-taijiquan-usa-chicago",
    description:
      "A traditional Chen-style tai chi (Taijiquan) school, formerly known as Hyde Park Taijiquan, teaching in Chicago since 1996. Instructors include Andy Loria and Julie Stauffer, with evening classes in Hyde Park and North Park covering silk-reeling exercises, forms and push hands. Contact the school to confirm the current class nights.",
    category: "pickleball-fitness",
    activities: ["tai-chi"],
    neighborhood: "Hyde Park and North Park",
    county: "Cook",
    city: "Chicago",
    citySlug: "chicago",
    sourceUrl: "https://www.mapquest.com/us/illinois/chenjiagou-taijiquan-367258825",
    registration: "1525 E 55th St, Suite 302, Chicago. Contact the school for current class times",
    registrationUrl: "https://www.mapquest.com/us/illinois/chenjiagou-taijiquan-367258825",
    beginnerFriendly: false,
  },
  {
    // Details confirmed by the instructor (Ron) by email, Dec 15, 2026.
    // He asked that only "north Arlington Heights" be shown -- no street address.
    name: "Ageless Energy Qigong (Curative Hands)",
    slug: "ageless-energy-qigong-curative-hands",
    description:
      "A small qigong group for adults 40 and over, led by Ron of Curative Hands at a private studio in north Arlington Heights. Classes meet Tuesday and Friday mornings, 7:30-8:30 AM. Your first two sessions are free, then it's $15 per session. There are no drop-ins: sign up first through the contact page on the Curative Hands website (you can email or text from there). The studio address isn't published.",
    category: "pickleball-fitness",
    activities: ["tai-chi"],
    neighborhood: "North Arlington Heights",
    county: "Cook",
    city: "Arlington Heights",
    citySlug: "arlington-heights",
    sourceUrl: "https://www.curativehands.com/",
    registration: "Sign up through the contact page at curativehands.com (email or text). No drop-ins",
    registrationUrl: "https://www.curativehands.com/",
    beginnerFriendly: true,
    days: ["Tuesday", "Friday"],
    time: "7:30-8:30 AM",
    ageEligibility: "Adults 40+",
    perk: "First two sessions free, then $15 per session",
    dropIn: false,
    registrationRequired: true,
    verified: new Date("2026-12-15"),
  },
  // ---------- Water aerobics ----------
  {
    name: "Chicago Athletic Clubs - Pool Classes",
    slug: "chicago-athletic-clubs-pool-classes",
    description:
      "Chicago Athletic Clubs runs pool group fitness classes at five of its clubs: Evanston, Lincoln Square, Lakeview, Lincoln Park and West Loop. Its lineup includes Aqua Zumba and Aqua: Movement, which the club describes as a good water workout for seniors, people with minor injuries, or anyone getting back in shape. Classes are part of club membership; see the pool class schedules on its site.",
    category: "pickleball-fitness",
    activities: ["water-aerobics"],
    neighborhood: "Evanston, Lincoln Square, Lakeview, Lincoln Park and West Loop",
    county: "Cook",
    city: "Chicago",
    citySlug: "chicago",
    sourceUrl: "https://www.chicagoathleticclubs.com/services/pool-classes",
    registration: "Membership club; see pool class schedules on its website",
    registrationUrl: "https://www.chicagoathleticclubs.com/services/pool-classes",
    beginnerFriendly: true,
  },
  {
    name: "FFC (Fitness Formula Clubs) - Aquatics",
    slug: "ffc-fitness-formula-clubs-aquatics",
    description:
      "FFC's Chicago-area clubs include indoor and outdoor pools with aqua fitness classes, swim lessons and lap swimming. The club pitches swimming and water workouts as low-impact, full-body exercise for all ages and fitness levels. Classes are a club membership benefit; check which locations have a pool.",
    category: "pickleball-fitness",
    activities: ["water-aerobics"],
    neighborhood: "Chicago and suburbs (several clubs)",
    county: "Cook",
    city: "Chicago",
    citySlug: "chicago",
    sourceUrl: "https://ffc.com/aquatics",
    registration: "Membership club; see the aquatics page for pool locations and classes",
    registrationUrl: "https://ffc.com/aquatics",
    beginnerFriendly: true,
  },
  {
    name: "Midtown Chicago - Aqua Fitness",
    slug: "midtown-chicago-aqua-fitness",
    description:
      "Midtown Chicago has heated indoor and outdoor pools (the outdoor pool is open May through October) and offers aqua fitness classes that use the water's resistance to build strength, endurance and mobility. Classes are for members; see the club's aquatics page for details.",
    category: "pickleball-fitness",
    activities: ["water-aerobics"],
    neighborhood: "Chicago",
    county: "Cook",
    city: "Chicago",
    citySlug: "chicago",
    sourceUrl: "https://www.midtown.com/help-center/chicago-aquatics/",
    registration: "Membership club; see the aquatics page",
    registrationUrl: "https://www.midtown.com/help-center/chicago-aquatics/",
    beginnerFriendly: true,
  },
  {
    name: "Lakeshore Sport & Fitness - Aqua Classes",
    slug: "lakeshore-sport-fitness-aqua-classes",
    description:
      "Lakeshore Sport & Fitness offers water fitness classes using water dumbbells for extra resistance, with friendly instructors and all fitness levels welcome. The club advertises your first class as free. Swimwear required; see the club's site for locations with pools and the class schedule.",
    category: "pickleball-fitness",
    activities: ["water-aerobics"],
    neighborhood: "Chicago",
    county: "Cook",
    city: "Chicago",
    citySlug: "chicago",
    sourceUrl: "https://lakeshoresf.com/?p=54220",
    registration: "First class free; see website for schedule",
    registrationUrl: "https://lakeshoresf.com/?p=54220",
    beginnerFriendly: true,
  },
  // ---------- Cooking classes ----------
  {
    name: "The Chopping Block",
    slug: "the-chopping-block-cooking-school",
    description:
      "A Lincoln Square recreational cooking school with hands-on cooking classes, multi-day boot camps, and wine, spirits and cocktail classes led by sommeliers and mixologists. A good pick for learning new skills with a group, or for a special outing with family. It also posts free how-to videos and recipes online.",
    category: "arts-culture",
    activities: ["cooking-classes"],
    neighborhood: "Lincoln Square",
    county: "Cook",
    city: "Chicago",
    citySlug: "chicago",
    sourceUrl: "https://www.thechoppingblock.com/",
    registration: "4747 N Lincoln Ave, Chicago. Book online or call 773-472-6700",
    registrationUrl: "https://www.thechoppingblock.com/",
    beginnerFriendly: true,
  },
  {
    name: "Marcel's Culinary Experience",
    slug: "marcels-culinary-experience",
    description:
      "A Glen Ellyn cooking school and housewares shop offering classes for every skill level: hands-on technique classes, chef demonstrations, baking workshops, cocktail-party classes and private events. Demonstration classes are a good option if you'd rather watch and taste than stand at a stove the whole time.",
    category: "arts-culture",
    activities: ["cooking-classes"],
    neighborhood: "Glen Ellyn",
    county: "DuPage",
    city: "Glen Ellyn",
    citySlug: "glen-ellyn",
    sourceUrl: "https://www.marcelsculinaryexperience.com/pages/about-our-classes",
    registration: "490 N Main St, Glen Ellyn. Register online",
    registrationUrl: "https://www.marcelsculinaryexperience.com/pages/about-our-classes",
    beginnerFriendly: true,
  },
  {
    name: "Sur La Table - Cooking Classes (Chicago)",
    slug: "sur-la-table-cooking-classes-chicago",
    description:
      "Sur La Table's Michigan Avenue kitchen store (3rd floor of the 900 North Michigan Shops) runs hands-on cooking classes for all levels in its in-store kitchen, and you go home with detailed recipes to recreate the dishes. It's easy to reach by CTA. Private classes are also available.",
    category: "arts-culture",
    activities: ["cooking-classes"],
    neighborhood: "Gold Coast / Magnificent Mile",
    county: "Cook",
    city: "Chicago",
    citySlug: "chicago",
    sourceUrl: "https://www.surlatable.com/locations/il/chicago/cooking-classes-126.html",
    registration: "900 N Michigan Ave, Chicago. Browse and book classes online",
    registrationUrl: "https://www.surlatable.com/locations/il/chicago/cooking-classes-126.html",
    beginnerFriendly: true,
  },
  {
    name: "Sur La Table - Cooking Classes (Naperville)",
    slug: "sur-la-table-cooking-classes-naperville",
    description:
      "Sur La Table's Naperville store offers immersive, hands-on cooking classes where everyone participates, whether you come on your own or with a guest. Browse the class calendar online.",
    category: "arts-culture",
    activities: ["cooking-classes"],
    neighborhood: "Downtown Naperville",
    county: "DuPage",
    city: "Naperville",
    citySlug: "naperville",
    sourceUrl: "https://www.surlatable.com/store-details?StoreID=35",
    registration: "Browse and book classes online",
    registrationUrl: "https://www.surlatable.com/store-details?StoreID=35",
    beginnerFriendly: true,
  },
  {
    name: "Whole Foods Market Lincoln Park - Cooking Classroom",
    slug: "whole-foods-lincoln-park-cooking-classroom",
    description:
      "The Whole Foods Market Lincoln Park store has its own cooking classroom teaching classes for all skill levels, focused on making real food with ease and confidence. Register online or at the store's Customer Service Desk next to the bar.",
    category: "arts-culture",
    activities: ["cooking-classes"],
    neighborhood: "Lincoln Park",
    county: "Cook",
    city: "Chicago",
    citySlug: "chicago",
    sourceUrl: "https://www.wholefoodsmarket.com/departments/unique-offerings/lincoln-park-cooking-school",
    registration: "Register online or at the Lincoln Park store's Customer Service Desk",
    registrationUrl: "https://www.wholefoodsmarket.com/departments/unique-offerings/lincoln-park-cooking-school",
    beginnerFriendly: true,
  },
  // Added Dec 17, 2026 -- each checked on the business's own site that day.
  {
    name: "Fox Den Cooking School",
    slug: "fox-den-cooking-school-st-charles",
    description:
      "A hands-on cooking school in downtown St. Charles with classes for adults, kids and families. Most adult classes run in the evening, about 6:30-8:30 PM, with menus like Beef Wellington, Thai takeout from scratch and Indian dishes, plus longer workshops such as Sourdough 101. Classes are held in its two kitchens at 131 and 141 S. 1st Street. Browse the calendar and register online.",
    category: "arts-culture",
    activities: ["cooking-classes"],
    neighborhood: "Downtown St. Charles",
    county: "Kane",
    city: "St. Charles",
    citySlug: "st-charles",
    sourceUrl: "https://www.foxdencooking.com/",
    registration: "131 S 1st St, St. Charles. Register online or call (630) 394-4109",
    registrationUrl: "https://www.foxdencooking.com/",
    beginnerFriendly: true,
  },
  {
    name: "Taste Buds Kitchen - Bannockburn",
    slug: "taste-buds-kitchen-bannockburn",
    description:
      "An independently owned cooking studio near Deerfield, Lake Forest and Highland Park. Its adult classes (18+, from $80) have you cook and then sit down to a multi-course menu made from scratch, and they work just as well with friends as with a date. The kitchen is nut-free, offers gluten-free and dairy- and egg-free menus, and events are BYOB.",
    category: "arts-culture",
    activities: ["cooking-classes"],
    neighborhood: "Bannockburn (near Deerfield)",
    county: "Lake",
    city: "Bannockburn",
    citySlug: "bannockburn",
    sourceUrl: "https://tastebudskitchen.com/bannockburn/",
    registration: "2521 Waukegan Rd, Bannockburn. Book online or call (847) 230-0330",
    registrationUrl: "https://tastebudskitchen.com/bannockburn/adult-cooking-classes/",
    beginnerFriendly: true,
  },
  {
    name: "Cooking with Cass",
    slug: "cooking-with-cass-chicago",
    description:
      "A locally owned, women-owned Lakeview spot that pairs hands-on cooking with entertainment such as comedy, live music and dancing. Besides private parties, it hosts public social events throughout the year (seasonal and holiday themes among them) that you can join on your own or with a group. Tickets are sold on its Eventbrite page.",
    category: "arts-culture",
    activities: ["cooking-classes"],
    neighborhood: "Lakeview",
    county: "Cook",
    city: "Chicago",
    citySlug: "chicago",
    sourceUrl: "https://www.cookingwithcassllc.com/",
    registration: "3617 N Broadway, Chicago. Email info@cookingwithcassllc.com or call (773) 270-4976",
    registrationUrl: "https://www.cookingwithcassllc.com/",
    beginnerFriendly: true,
  },
  {
    name: "Weber Grill Cooking School",
    slug: "weber-grill-cooking-school",
    description:
      "Grill-focused cooking classes held at the Weber Grill Restaurants in Lombard, Schaumburg and Orland Park. The regular public class calendar ranges from hands-on date nights and global flavors to BBQ masterclasses, and the school says its chef-led classes are designed for every skill level. Book from the class calendar on its website.",
    category: "arts-culture",
    activities: ["cooking-classes"],
    neighborhood: "Lombard, Schaumburg and Orland Park",
    county: "DuPage",
    city: "Lombard",
    citySlug: "lombard",
    sourceUrl: "https://webergrillrestaurant.com/cooking-classes/",
    registration: "Book from the class calendar online",
    registrationUrl: "https://webergrillrestaurant.com/cooking-classes/",
    beginnerFriendly: true,
  },
  // Small local tai chi and water-fitness businesses, added Dec 17, 2026 --
  // each checked on the business's own site that day.
  {
    name: "Taichi Tao Center",
    slug: "taichi-tao-center-oak-park",
    description:
      "One of the oldest tai chi schools in North America, founded in Oak Park in 1971 and the teaching headquarters of Master Waysun Liao. Newcomers of any level start in beginner classes with individual attention. Group classes meet on weeknights and weekends, and you can book a trial class ($60, paid in advance) during the Monday or Friday evening class at 7:00 PM. Email first to reserve a spot.",
    category: "pickleball-fitness",
    activities: ["tai-chi"],
    neighborhood: "Oak Park",
    county: "Cook",
    city: "Oak Park",
    citySlug: "oak-park",
    sourceUrl: "https://taichitaocenter.com/taichi-classes/",
    registration: "433 South Blvd, Oak Park. Email info@taichitaocenter.com or call 708-386-0266 to book a trial class",
    registrationUrl: "https://taichitaocenter.com/taichi-classes/",
    beginnerFriendly: true,
  },
  {
    name: "Traditional Taoist Martial Arts Academy",
    slug: "traditional-taoist-martial-arts-academy",
    description:
      "Sifu Stephen Vick, who has studied for over 30 years under Grand Master Key Chun Song, teaches tai chi, Hsing I and qigong to adults. Group classes are $25 an hour: Wednesday mornings at 8:00 AM on the Evanston lakefront (at Grateful Yoga, 1108 Davis St, in bad weather) and Tuesday afternoons at The Aux Wellness Collective in Evanston. The academy has also added an Oak Park location at 40 Lake Street; see the site for its class times. Your first class is free; call or text to ask.",
    category: "pickleball-fitness",
    activities: ["tai-chi"],
    neighborhood: "Evanston and Oak Park",
    county: "Cook",
    city: "Evanston",
    citySlug: "evanston",
    sourceUrl: "https://ttmaa.com/",
    registration: "Call or text (773) 401-2704. First class free",
    registrationUrl: "https://ttmaa.com/",
    beginnerFriendly: true,
  },
  {
    name: "Glass Court Swim & Fitness - Water Aerobics",
    slug: "glass-court-swim-fitness-water-aerobics",
    description:
      "An independent, family-friendly Lombard health club that has served the western suburbs for decades. It has an indoor pool open year-round and a heated outdoor pool with a sundeck (May to September), plus water aerobics and group fitness classes for members of all fitness levels and ages. Call or email for the current water aerobics schedule and guest options.",
    category: "pickleball-fitness",
    activities: ["water-aerobics"],
    neighborhood: "Lombard",
    county: "DuPage",
    city: "Lombard",
    citySlug: "lombard",
    sourceUrl: "https://glasscourt.com/",
    registration: "830 E Roosevelt Rd, Lombard. Call 630-629-3390 or email info@glasscourt.com",
    registrationUrl: "https://glasscourt.com/",
    beginnerFriendly: true,
  },
  {
    name: "Wheaton Sport Center - Water Fitness",
    slug: "wheaton-sport-center-water-fitness",
    description:
      "A neighborhood health club in Wheaton with two indoor pools: a six-lane lap pool and a warm therapy pool, plus a hot tub. Its water group fitness classes offer a low-impact workout that is easy on the joints, for all fitness levels. Classes are for members; book a tour to try the club.",
    category: "pickleball-fitness",
    activities: ["water-aerobics"],
    neighborhood: "Wheaton",
    county: "DuPage",
    city: "Wheaton",
    citySlug: "wheaton",
    sourceUrl: "https://www.wheatonsportcenter.com/aquatics",
    registration: "1000 W Prairie Ave, Wheaton. Call 630-690-0887 or email aquatics@wheatonsportcenter.com",
    registrationUrl: "https://www.wheatonsportcenter.com/aquatics",
    beginnerFriendly: true,
  },
  // ---------- Dance classes (from the "Dance and art studios to approve"
  // sheet, Dec 18, 2026 -- only the rows marked "Add"; "Maybe" rows and
  // the Skipped sheet were left out). Several fields are genuinely
  // unconfirmed from the business's own site, not an oversight -- see the
  // per-listing notes below, which match what's going out by email.
  {
    name: "Hyde Park School of Dance",
    slug: "hyde-park-school-of-dance",
    description:
      "A Hyde Park dance school with Silver Swans, a beginner ballet class for ages 40+ on Wednesdays at 10am, alongside general adult classes for ages 19 to 70+. Drop-in is $22. The studios are on the 2nd floor or in the basement, reached by stairs only -- there's no elevator noted on the school's site.",
    category: "arts-culture",
    activities: ["dance"],
    neighborhood: "Hyde Park",
    county: "Cook",
    city: "Chicago",
    citySlug: "chicago",
    sourceUrl: "https://www.hydeparkdance.org/adults",
    registration: "5650 S Woodlawn Ave, Chicago. Email admin@hydeparkdance.org or call (773) 493-8498",
    registrationUrl: "https://www.hydeparkdance.org/adults",
    beginnerFriendly: true,
  },
  {
    name: "Glenwood Dance Studio",
    slug: "glenwood-dance-studio",
    description:
      "An adults-only dance studio in Rogers Park teaching beginner line dance, tap and ballet, mostly on a drop-in basis. Your first class is $6, then $16 per class ($13 for those on a limited income). Most weekday classes start at 4:30pm or later.",
    category: "arts-culture",
    activities: ["dance"],
    neighborhood: "Rogers Park",
    county: "Cook",
    city: "Chicago",
    citySlug: "chicago",
    sourceUrl: "https://glenwooddancestudio.com/",
    registration: "7017 N Glenwood Ave, Chicago. Email info@glenwooddancestudio.com or call (773) 769-7715",
    registrationUrl: "https://glenwooddancestudio.com/",
    beginnerFriendly: true,
    dropIn: true,
  },
  {
    name: "May I Have This Dance",
    slug: "may-i-have-this-dance",
    description:
      "A Northwest Side studio teaching social partner dancing -- ballroom, swing and line dancing -- with a beginner series and no partner required. A 4-week series is $65 if you register early, $75 at the regular rate.",
    category: "arts-culture",
    activities: ["dance"],
    neighborhood: "Northwest Side",
    county: "Cook",
    city: "Chicago",
    citySlug: "chicago",
    sourceUrl: "https://www.mayihavethisdance.com/",
    registration: "5941 N Milwaukee Ave, Chicago. Email info@mayihavethisdance.com or call (773) 635-3000",
    registrationUrl: "https://www.mayihavethisdance.com/",
    beginnerFriendly: true,
  },
  {
    // Price not found on the studio's own site -- asking by email.
    name: "Ballroom Dance Chicago",
    slug: "ballroom-dance-chicago",
    description:
      "A ballroom dance studio with Lakeview and West Loop locations. Its group classes need no partner or prior experience, and its blog has a post specifically about dancing in retirement. Current group-class pricing isn't posted on the home page -- call or email to confirm before you go.",
    category: "arts-culture",
    activities: ["dance"],
    neighborhood: "Lakeview and West Loop",
    county: "Cook",
    city: "Chicago",
    citySlug: "chicago",
    sourceUrl: "https://www.ballroomdancechicago.com/",
    registration: "4039b N Ravenswood Ave or 845 W Fulton Market #213, Chicago. Email info@ballroomdancechicago.com or call (312) 504-5866",
    registrationUrl: "https://www.ballroomdancechicago.com/",
    beginnerFriendly: true,
  },
  {
    name: "Old Town School of Folk Music - Adult Dance",
    slug: "old-town-school-of-folk-music-dance",
    description:
      "Old Town School of Folk Music's Lincoln Square campus runs a wide choice of adult beginner dance classes: ballroom, line dance, tap, swing and hula. Most 8-week sessions run $168-$280; shorter 4-week sessions run about $92. Start dates for the next session aren't posted on the dance page -- confirm by phone or email before you plan around one.",
    category: "arts-culture",
    activities: ["dance"],
    neighborhood: "Lincoln Square",
    county: "Cook",
    city: "Chicago",
    citySlug: "chicago",
    sourceUrl: "https://www.oldtownschool.org/classes/adults/dance/",
    registration: "4544 N Lincoln Ave, Chicago. Email customerservice@oldtownschool.org or call (773) 728-6000",
    registrationUrl: "https://www.oldtownschool.org/classes/adults/dance/",
    beginnerFriendly: true,
  },
  {
    // Drop-in price not found on the studio's own site -- asking by email.
    name: "Ruth Page Center for the Arts",
    slug: "ruth-page-center-for-the-arts",
    description:
      "A Near North dance school whose Adult Basic/Foundations class is built for people brand new to dance -- the site's own line is you can start \"at age 3 or 83.\" Classes run on a drop-in or class-card basis; the current drop-in price isn't posted, so call or email to confirm before you go.",
    category: "arts-culture",
    activities: ["dance"],
    neighborhood: "Near North",
    county: "Cook",
    city: "Chicago",
    citySlug: "chicago",
    sourceUrl: "https://www.ruthpage.org/dance-with-us",
    registration: "1016 N Dearborn St, Chicago. Email info@ruthpage.org or call (312) 337-6543",
    registrationUrl: "https://www.ruthpage.org/dance-with-us",
    beginnerFriendly: true,
    dropIn: true,
  },
  {
    // The studio's own pages give two different suburb addresses (Brookfield
    // and Countryside) -- asking by email which is current before we publish
    // a street address. Listed with city-level detail only in the meantime.
    // Price also not found.
    name: "Duet Dance Studio",
    slug: "duet-dance-studio",
    description:
      "A ballroom dance studio serving Chicago and the west suburbs, with group classes and private lessons for singles and couples. Current pricing isn't posted on the site. The studio's own pages list two different suburban addresses (Brookfield and Countryside) -- call ahead to confirm which location is current.",
    category: "arts-culture",
    activities: ["dance"],
    neighborhood: "Chicago and west suburbs",
    county: "Cook",
    city: "Chicago",
    citySlug: "chicago",
    sourceUrl: "https://duetdancestudio.com",
    registration: "Call ahead to confirm your nearest location (Brookfield or Countryside). Email info@duetdancestudio.com or call (312) 823-8199",
    registrationUrl: "https://duetdancestudio.com",
    beginnerFriendly: true,
  },
  {
    // No email published on the studio's site -- phone or the contact form
    // on its site is the only way to reach it. Price not found either.
    name: "Arthur Murray Naperville",
    slug: "arthur-murray-naperville",
    description:
      "A Naperville ballroom studio in the Arthur Murray franchise, focused on beginners -- no partner or prior experience needed. It fills in one of the few western-suburb options on this page. Current pricing isn't posted on the site; call to ask.",
    category: "arts-culture",
    activities: ["dance"],
    neighborhood: "Naperville",
    county: "DuPage",
    city: "Naperville",
    citySlug: "naperville",
    sourceUrl: "https://arthurmurraynaperville.com/",
    registration: "2811 Patriots Lane #117, Naperville. Call (630) 355-6240 (no email published)",
    registrationUrl: "https://arthurmurraynaperville.com/",
    beginnerFriendly: true,
  },
  // ---------- Art & pottery classes (same sheet, Dec 18, 2026) ----------
  {
    // Storytelling workshop start date (Jan 13, 2027) means spots may fill --
    // asking by email whether any are still open.
    name: "Hyde Park Art Center",
    slug: "hyde-park-art-center",
    description:
      "Hyde Park Art Center runs its own 65+ program, Artful Aging, with free art talks and monthly films, plus free storytelling workshops for adults 55+ starting January 13, 2027. Those specific programs are free; pricing for its regular studio classes isn't posted, so ask when you register.",
    category: "arts-culture",
    activities: ["art-classes"],
    neighborhood: "Hyde Park",
    county: "Cook",
    city: "Chicago",
    citySlug: "chicago",
    sourceUrl: "https://www.hydeparkart.org/education/65plus/",
    registration: "5020 S Cornell Ave, Chicago. Email generalinfo@hydeparkart.org or call (773) 324-5520",
    registrationUrl: "https://www.hydeparkart.org/education/65plus/",
    beginnerFriendly: true,
  },
  {
    name: "Naperville Art League",
    slug: "naperville-art-league",
    description:
      "Naperville Art League runs daytime weekday adult classes each season, including a basic watercolor class on Thursdays, 9-11am, in January. A 4-week watercolor session is $120; a one-day art class is $25.",
    category: "arts-culture",
    activities: ["art-classes"],
    neighborhood: "Naperville",
    county: "DuPage",
    city: "Naperville",
    citySlug: "naperville",
    sourceUrl: "https://www.napervilleartleague.com/adult-classes.html",
    registration: "508 N Center St, Naperville. Email naperartleague@aol.com or call (630) 355-2530",
    registrationUrl: "https://www.napervilleartleague.com/adult-classes.html",
    beginnerFriendly: true,
  },
  {
    name: "Penguin Foot Pottery",
    slug: "penguin-foot-pottery",
    description:
      "A Logan Square pottery studio running 4-week beginner classes with afternoon time slots, materials included. A 4-week session is $155. Studio visits are by appointment.",
    category: "arts-culture",
    activities: ["art-classes"],
    neighborhood: "Logan Square",
    county: "Cook",
    city: "Chicago",
    citySlug: "chicago",
    sourceUrl: "https://www.penguinfoot.com/",
    registration: "2514 W Armitage Ave, Chicago. Email info@penguinfoot.com or call (773) 227-3575",
    registrationUrl: "https://www.penguinfoot.com/",
    beginnerFriendly: true,
  },
  {
    // The business has studios in both Forest Park and Oak Park; its site
    // doesn't say which one holds the beginner classes -- asking by email.
    // Listed at the Forest Park address given on its site; no phone published.
    name: "Slowfire Art Studios",
    slug: "slowfire-art-studios",
    description:
      "A pottery studio with locations in Forest Park and Oak Park, running multi-week classes for complete beginners with clay and glaze included. Pricing is $60 a week for a set block of weeks. The site doesn't say which of the two studios holds the beginner classes -- ask when you email.",
    category: "arts-culture",
    activities: ["art-classes"],
    neighborhood: "Forest Park and Oak Park",
    county: "Cook",
    city: "Forest Park",
    citySlug: "forest-park",
    sourceUrl: "https://www.slowfireceramics.com/adultclasses",
    registration: "7405 Madison St, Forest Park. Email noelle@slowfireceramics.com (no phone published)",
    registrationUrl: "https://www.slowfireceramics.com/adultclasses",
    beginnerFriendly: true,
  },
  {
    // Price not found on the studio's own site -- asking by email.
    name: "Lillstreet Art Center",
    slug: "lillstreet-art-center",
    description:
      "A Ravenswood art center teaching ceramics, painting, jewelry, textiles and printmaking for adults 18+. Winter session starts January 4, 2027, in 5- and 10-week formats. Pricing isn't posted for the winter session -- ask when you register.",
    category: "arts-culture",
    activities: ["art-classes"],
    neighborhood: "Ravenswood",
    county: "Cook",
    city: "Chicago",
    citySlug: "chicago",
    sourceUrl: "https://lillstreet.com/classes",
    registration: "4401 N Ravenswood Ave, Chicago. Email lillstreet@lillstreet.com or call (773) 769-4226",
    registrationUrl: "https://lillstreet.com/classes",
    beginnerFriendly: true,
  },
  {
    // No email published -- its site only offers a contact form.
    name: "Discovery Center",
    slug: "discovery-center-irving-park",
    description:
      "An Irving Park arts center running low-cost beginner classes: drawing or painting ($119), stained glass ($85), and knitting or crochet ($39). The center has no public email -- use the contact form on its site, or call.",
    category: "arts-culture",
    activities: ["art-classes"],
    neighborhood: "Irving Park",
    county: "Cook",
    city: "Chicago",
    citySlug: "chicago",
    sourceUrl: "https://www.discoverycenter.cc/",
    registration: "4318 N Elston Ave, Chicago. Call (773) 348-8120 or use the contact form on its site (no email published)",
    registrationUrl: "https://www.discoverycenter.cc/",
    beginnerFriendly: true,
  },
  {
    // 8-week hand-building class price not found -- asking by email.
    name: "Thrown Elements Pottery",
    slug: "thrown-elements-pottery-arlington-heights",
    description:
      "A walk-in pottery-painting studio in Arlington Heights, one of the few options in the northwest suburbs -- no appointment needed, just a $5 studio fee plus the cost of the piece. It also runs an 8-week hand-building class for beginners, meeting Sundays 6-8:30pm; that class's price isn't posted, so ask when you register.",
    category: "arts-culture",
    activities: ["art-classes"],
    neighborhood: "Arlington Heights",
    county: "Cook",
    city: "Arlington Heights",
    citySlug: "arlington-heights",
    sourceUrl: "https://www.thrownelementspottery.com/",
    registration: "260 N Evergreen Ave, Arlington Heights. Email info@thrownelementspottery.com or call (847) 818-1313",
    registrationUrl: "https://www.thrownelementspottery.com/",
    beginnerFriendly: true,
    dropIn: true,
  },
];

async function main() {
  const db = new PrismaClient({
    adapter: new PrismaNeon({ connectionString: process.env.POSTGRES_URL_NON_POOLING! }),
  });
  for (const { verified, days, time, ...b } of LISTINGS) {
    const row = {
      ...b,
      operatorType: "business",
      neighborhoodSlug: "",
      cost: "PAID" as const,
      days: days ?? Prisma.DbNull,
      time: time ?? null,
      lastVerified: verified ?? VERIFIED,
    };
    await db.listing.upsert({ where: { slug: b.slug }, update: row, create: row });
    console.log("upserted", b.slug);
  }
  console.log(`done: ${LISTINGS.length} business listings`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
