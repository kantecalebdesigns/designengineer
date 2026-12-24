export interface ImageMedia {
  type: "image";
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface VideoMedia {
  type: "video";
  src: string;
  poster?: string;
  alt: string;
  width: number;
  height: number;
}

export type Media =
  | ImageMedia
  | VideoMedia
  /** A phone clip on a plain color, with stills beside it if needed. */
  | { type: "phones"; background: string; clip: VideoMedia; stills?: ImageMedia[] }
  /** Images side by side. "phone" rounds the corners and caps the width. */
  | { type: "row"; items: ImageMedia[]; shape?: "phone" }
  /** Two aligned shots of the same screen that fade into each other. */
  | {
      type: "switch";
      on: ImageMedia;
      off: ImageMedia;
      onSmall: ImageMedia;
      offSmall: ImageMedia;
      turnOff: string;
      turnOn: string;
    };

export interface Section {
  heading: string;
  body: string[];
  media?: Media;
  caption?: string;
}

export type CategorySlug = "stores" | "products" | "websites";

export interface Category {
  slug: CategorySlug;
  title: string;
  description: string;
}

export interface Project {
  slug: string;
  category: CategorySlug;
  title: string;
  year: string;
  /** Homepage card copy */
  summary: string;
  /** Hidden when not set */
  role?: string;
  /** e.g. "Live", "In development", "Concept". Hidden when not set. */
  status?: string;
  tools: string[];
  liveUrl?: string;
  /** Link text for liveUrl. Defaults to "Visit the live site". */
  liveLabel?: string;
  cardImage?: string;
  /** Fades in over cardImage on hover */
  cardHoverImage?: string;
  cardVideo?: string;
  /** The case study title: says what the project is about, not its name */
  headline: string;
  intro: string;
  hero: Media;
  heroCaption?: string;
  sections: Section[];
}

const image = (
  src: string,
  alt: string,
  width: number,
  height: number,
): ImageMedia => ({ type: "image", src, alt, width, height });

export const projects: Project[] = [
  {
    slug: "moth",
    category: "stores",
    title: "Moth",
    year: "2026",
    summary:
      "A lamp shop with one light switch. Turn it off and every lamp comes on.",
    tools: ["Next.js", "React", "Plain CSS"],
    liveUrl: "https://moth-lamps.vercel.app",
    cardImage: "/screens/moth/home-on.webp",
    cardHoverImage: "/screens/moth/home-off.webp",
    headline: "A lamp shop with one light switch",
    intro:
      "Moth is a lamp shop for people who hate the big light. Flip the switch in the header and the whole shop goes dark, then every lamp in it comes on.",
    hero: {
      type: "switch",
      on: image(
        "/screens/moth/home-on.webp",
        "Moth home page in daylight: a red lamp, switched off, against a pale blue wall. The headline reads Turn off the big light.",
        2160,
        1350,
      ),
      off: image(
        "/screens/moth/home-off.webp",
        "The same page in the dark: the red lamp is lit and the wall glows. The headline reads There. Much better.",
        2160,
        1350,
      ),
      onSmall: image("/screens/moth/m-home-on.webp", "", 1170, 2532),
      offSmall: image("/screens/moth/m-home-off.webp", "", 1170, 2532),
      turnOff: "Turn off the big light",
      turnOn: "Turn it back on",
    },
    sections: [
      {
        heading: "Lamps are sold with the lights on",
        body: [
          "A lamp on a white background shows you its shape. It doesn't show you the thing you're buying it for, which is what it does to a dark room.",
          "I wanted the shop itself to answer that. So the interface has one idea: a switch in the header called Big light. It works on every page, and the shop remembers how you left it.",
        ],
      },
      {
        heading: "Two states, one layout",
        body: [
          "When the light goes off, only the colour and the photograph change. Nothing moves. The lamp stays exactly where it was, so the only thing you notice is the light.",
          "That puts the weight on the pictures. Every finish needs two, from exactly the same angle, one off and one lit. If they don't line up, the lamp jumps when the page fades between them.",
          "Lamps warm up in 620 milliseconds and go out in 260.",
        ],
        media: {
          type: "video",
          src: "/screens/moth/switch.mp4",
          poster: "/screens/moth/shop-on.webp",
          alt: "The Moth shop page. The header switch is pressed, the page goes dark and all the lamps light up, then it is pressed again.",
          width: 1440,
          height: 900,
        },
        caption: "The shop page. Same grid, same lamps, one switch.",
      },
      {
        heading: "Each lamp has its own switch",
        body: [
          "On a product page the lamp follows the big light, until you use its own controls. From then on it does what you told it.",
          "So you can light one lamp in a bright shop, or leave the shop dark and see that lamp switched off. A third photo shows it at home, in a room.",
        ],
        media: image(
          "/screens/moth/pdp-own.webp",
          "The Pom product page with the big light on. The page is white, but the lamp photo is dark and the lamp is lit.",
          2160,
          1350,
        ),
        caption: "Big light on, Pom lit by its own switch.",
      },
      {
        heading: "The palette is a temperature scale",
        body: [
          "The colours come from light: cool blues for daylight, warm yellows for a bulb, and a deep oxblood for the room at night. Components ask for a role, such as background or action, and the roles swap when the switch flips. That's how one set of components covers both states.",
          "On the home page the same idea becomes something to play with. A slider runs from 1800K, “A candle, about to go out,” to 6500K, “The big light in a rented flat.”",
        ],
        media: {
          type: "row",
          items: [
            image(
              "/screens/moth/kelvin-1800.webp",
              "The slider at 1800K on an orange background.",
              2160,
              1244,
            ),
            image(
              "/screens/moth/kelvin-6500.webp",
              "The slider at 6500K on a pale blue background.",
              2160,
              1244,
            ),
          ],
        },
        caption: "Both ends of the slider. It explains kelvin without a chart.",
      },
      {
        heading: "If it's round, you can press it",
        body: [
          "Photos have square corners and buttons are pills, so you can tell what's clickable without being told. Thin lines divide the grid instead of cards and shadows, which leaves the lamps to do the work.",
          "The small moments got the same care. If you miss something at checkout, the message says what to type and the cursor goes to the first problem.",
        ],
        media: {
          type: "row",
          shape: "phone",
          items: [
            image(
              "/screens/moth/m-home-off.webp",
              "Moth home page on a phone with the big light off.",
              1170,
              2532,
            ),
            image(
              "/screens/moth/m-shop-off.webp",
              "Moth shop page on a phone with every lamp lit.",
              1170,
              2532,
            ),
            image(
              "/screens/moth/m-pdp-on.webp",
              "Moth product page on a phone with the big light on.",
              1170,
              2532,
            ),
          ],
        },
        caption: "Home, shop and product pages on a phone.",
      },
    ],
  },
  {
    slug: "skybridge",
    category: "websites",
    title: "Skybridge Villa and Suites",
    year: "2026",
    summary: "A hotel website that takes bookings through WhatsApp.",
    tools: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://skybridge-sable.vercel.app",
    cardImage: "/screens/skybridge/home.webp",
    headline: "A hotel website that takes bookings through WhatsApp",
    intro:
      "Skybridge is a hotel in Ado-Ekiti, Nigeria. I designed and built its website. You pick a room and your dates, and it opens WhatsApp with your booking request already typed.",
    hero: image(
      "/screens/skybridge/home.webp",
      "Skybridge home page: an aerial view of the hotel behind the headline Luxury That Feels Like Home, with a booking bar for dates and guests.",
      2160,
      1350,
    ),
    sections: [
      {
        heading: "Bookings happen on WhatsApp",
        body: [
          "Skybridge confirms rates and availability on WhatsApp. The easy option was a button that opens a chat, but then guests have to work out what to write, and the hotel has to ask for whatever they left out.",
          "So the site asks for the room, dates, guests and a name, and turns them into one message. You can read it before you send it. There's no online payment or instant confirmation. The hotel still answers each request itself.",
        ],
        media: {
          type: "video",
          src: "/screens/skybridge/booking.mp4",
          poster: "/screens/skybridge/rooms-page.webp",
          alt: "Dates are chosen on the Skybridge home page, the rooms page opens with those dates, and the reservation form opens already filled in.",
          width: 1440,
          height: 900,
        },
        caption: "Picking dates, choosing a room and getting to the filled-in form.",
      },
      {
        heading: "Only asking for your dates once",
        body: [
          "If you pick dates on the home page, they're still there on the rooms page and in the form. Pressing Reserve Now on a room fills in the room too, so all you have to type is your name.",
        ],
        media: image(
          "/screens/skybridge/reserve.webp",
          "The Reserve Your Stay form with the room, dates, rooms and guests already filled in and an empty field for the guest's name.",
          2160,
          1350,
        ),
        caption: "The form when it opens.",
      },
      {
        heading: "Two dates, one calendar",
        body: [
          "Check-in and check-out share a calendar, so it's easy to lose track of which one you're picking. A line at the bottom tells you. Past days are switched off, and if you pick a day before your check-in, that becomes the new check-in.",
        ],
        media: image(
          "/screens/skybridge/cal.webp",
          "The booking calendar showing two months, with 11 January selected and the prompt Now pick your check-out date.",
          2160,
          1350,
        ),
      },
      {
        heading: "A smaller booking bar on phones",
        body: [
          "On a computer, the booking bar shows dates, guests and a button in one row. On a phone, all of that would take over the first screen, before you've even seen the hotel. So it starts as one line, “When are you coming?”, and opens when you tap it.",
        ],
        media: {
          type: "row",
          shape: "phone",
          items: [
            image(
              "/screens/skybridge/m-home.webp",
              "Skybridge home page on a phone with a single bar that reads When are you coming?",
              780,
              1688,
            ),
            image(
              "/screens/skybridge/m-cal.webp",
              "The booking bar open on a phone, showing check-in, check-out and a one-month calendar.",
              780,
              1688,
            ),
            image(
              "/screens/skybridge/m-reserve.webp",
              "The Reserve Your Stay form filling a phone screen.",
              780,
              1688,
            ),
          ],
        },
        caption: "The bar closed, the bar open, and the request form.",
      },
      {
        heading: "Rooms in two cities",
        body: [
          "Skybridge has rooms in Ado-Ekiti and a suite in Osogbo. I kept them on one page so you can see everything the hotel offers, with a filter for the city you're going to. Each room is labelled with its city, and so is the booking message.",
        ],
        media: image(
          "/screens/skybridge/rooms-page.webp",
          "The Skybridge rooms page with the chosen dates in the booking bar, city filters and the Classic Room.",
          2160,
          1350,
        ),
        caption: "The rooms page, with the dates carried over.",
      },
    ],
  },
  {
    slug: "finlake-website",
    category: "websites",
    title: "Finlake website",
    year: "2026",
    summary: "A website that explains nine banking products to banks and fintechs.",
    tools: ["Next.js", "React", "TypeScript"],
    liveUrl: "https://finlakeweb.vercel.app/",
    cardImage: "/screens/finlake-website/home.webp",
    headline: "Explaining nine banking products on one website",
    intro: "Finlake sells the software behind a bank: accounts, loans, cards, a mobile app and more. I designed and built the website that explains what each part does.",
    hero: image("/screens/finlake-website/home.webp", "The Finlake homepage with the headline Banking-as-a-Service for Africa between two columns of folded blue ribbons.", 2160, 1350),
    sections: [
      {
        heading: "Showing the software",
        body: [
          "Some of the product names, like Core Banking and TMS, don't tell you much if you haven't bought this kind of software before. I could have written a paragraph for each one, but nine paragraphs is a lot to get through.",
          "So each product gets a sentence or two and a picture of what it looks like in use. Most of the pictures move. In KYC, the checks pass one after the other until the account is approved. In Cards, you see a card get blocked.",
        ],
        media: { type: "video", src: "/screens/finlake-website/modules.mp4", poster: "/screens/finlake-website/modules.webp", alt: "Scrolling through the products on the Finlake site: identity checks pass one by one, loan repayments fill in, and a bank card changes from active to blocked.", width: 1440, height: 900 },
        caption: "KYC, loans and cards, each showing what the software does.",
      },
      {
        heading: "Keeping your place in a long list",
        body: [
          "Nine products make a long page, and it's easy to forget how much is left. On a computer the full list stays beside you as you scroll and marks the one you're on, so you can also jump straight to the one you came for.",
          "There's no room for that list on a phone. There, each product becomes a card with the picture first and the text under it.",
        ],
        media: { type: "row", shape: "phone", items: [image("/screens/finlake-website/phone-home.webp", "The Finlake homepage on a phone.", 780, 1688), image("/screens/finlake-website/phone-modules.webp", "The start of the product list on a phone, with Core Banking first.", 780, 1688), image("/screens/finlake-website/phone-kyc.webp", "The KYC and Loan Management cards on a phone, each with a picture above the text.", 780, 1688)] },
      },
      {
        heading: "Helping people pick a first one",
        body: [
          "A bank doesn't need all nine on day one, and a small lender may never need most of them. Seeing the whole list could make Finlake look bigger than what they came for.",
          "So one section starts from who you are. You choose commercial bank, microfinance bank, fintech or a brand adding finance, and it suggests the products to begin with. Each suggestion links to more about that product.",
        ],
        media: image("/screens/finlake-website/start.webp", "The Find your starting point section with Commercial banks open, showing its recommended modules, and three other types of business beside it.", 2160, 1350),
      },
    ],
  },
  {
    slug: "thumbly",
    category: "products",
    title: "Thumbly",
    year: "2026",
    summary: "A thumbnail maker for YouTubers who play EA SPORTS FC 27.",
    tools: ["React", "TypeScript", "Konva", "Supabase"],
    liveUrl: "https://thumbly.world",
    cardImage: "/screens/thumbly/editor.webp",
    headline: "Making FC 27 thumbnails without opening Photoshop",
    intro:
      "I built Thumbly for people who make EA SPORTS FC 27 videos on YouTube. You pick the type of video, swap in your own card, face and headline, and download the thumbnail.",
    hero: image(
      "/screens/thumbly/editor.webp",
      "The Thumbly editor with a player review layout: a gold Haaland card, the headline Is he broken, a red arrow and a space marked Add your face.",
      2160,
      1350,
    ),
    sections: [
      {
        heading: "Every video needs one",
        body: [
          "FC creators can post several times a week, and every video needs a thumbnail. Doing it by hand means searching for the player card, cutting out your face, finding a background, then putting it all together in Photoshop or Canva. Then the next video comes and you do it again.",
          "General design tools can handle all of that, but they don't come with player cards, and they can't tell a pack opening from a player review. I wanted to make one that could.",
        ],
        media: {
          type: "video",
          src: "/screens/thumbly/make.mp4",
          poster: "/screens/thumbly/editor.webp",
          alt: "A player review layout is opened in Thumbly, the headline is changed to Best striker, the thumbnail is previewed at YouTube sizes and the export menu opens.",
          width: 1440,
          height: 900,
        },
        caption:
          "Making a player review thumbnail, from picking the layout to downloading it.",
      },
      {
        heading: "Starting from the type of video",
        body: [
          "Most design tools open on a blank canvas. But FC thumbnails follow patterns: a pack opening hides one card, and a player review is mostly the card and your face. So Thumbly asks what kind of video you made, then opens a layout with those pieces already in place.",
          "I based the layouts on 54 real thumbnails from FC channels. If none of them fit, you can still start from a blank canvas.",
        ],
        media: image(
          "/screens/thumbly/types.webp",
          "Thumbly home screen asking What are you making, with 14 video types such as Player Review, Pack Opening and Versus, each shown as a finished thumbnail.",
          2160,
          1350,
        ),
      },
      {
        heading: "My first version was too loud",
        body: [
          "The first design had a football mascot, confetti, thick outlines and a different colour for every video type. The trouble is that FC thumbnails are loud already. Put one inside an app that's just as loud and they fight for your attention.",
          "So I dropped the mascot and the confetti and cut the colour back to off-white, black and one green. The green goal is about as playful as it gets now. When you're editing, the thumbnail is the brightest thing on the screen.",
        ],
        media: {
          type: "row",
          items: [
            image(
              "/screens/thumbly/first-version.webp",
              "First Thumbly design: a cream page with a cartoon football mascot, confetti, thick outlines and brightly coloured cards.",
              1620,
              1013,
            ),
            image(
              "/screens/thumbly/second-version.webp",
              "Second Thumbly design: an off-white page with black text, thin lines and one small drawing of a ball going into a green goal.",
              1620,
              1013,
            ),
          ],
        },
        caption: "The first version, and the one I went with.",
      },
      {
        heading: "Checking it small",
        body: [
          "Most people will see your thumbnail much smaller than you made it. Preview puts it in a mock YouTube feed at three sizes: the home page, search, and the little one beside a video. If you can't read the headline in the smallest one, it needs to be shorter or bigger.",
        ],
        media: image(
          "/screens/thumbly/preview.webp",
          "Thumbly preview showing a Haaland versus Mbappé thumbnail at three sizes: home feed, search and up next, on a dark background.",
          2160,
          1620,
        ),
      },
      {
        heading: "Two checks before you download",
        body: [
          "YouTube doesn't accept thumbnails over 2 MB, and it puts the video length over the bottom right corner. Both are easy to forget, so Thumbly checks them when you export. If the file is too big it switches you to a smaller one, and if a layer might be behind the video length, it says so.",
        ],
        media: image(
          "/screens/thumbly/checks.webp",
          "The Thumbly export menu with PNG and JPG options, file sizes and two passed checks: under the 2 MB limit and nothing behind the timestamp.",
          1760,
          1100,
        ),
      },
      {
        heading: "What I still don't know",
        body: [
          "The 54 thumbnails show what FC creators do. They don't show what gets more clicks, because only the channel owner can see those numbers. So I can't say a Thumbly layout will get you more views. It gets you to a finished thumbnail quicker, with the pieces FC viewers are used to seeing.",
        ],
      },
    ],
  },
  {
    slug: "finlake",
    category: "products",
    title: "Finlake",
    year: "2026",
    role: "Design",
    summary: "A mobile banking app for sending money, paying bills and managing cards.",
    tools: ["Figma"],
    liveUrl: "https://aws.amazon.com/marketplace/pp/prodview-2xoactjkvitee",
    liveLabel: "See Finlake on AWS Marketplace",
    cardImage: "/screens/finlake/overview.webp",
    headline: "A banking app for sending money and paying bills",
    intro: "Finlake makes software for banks, microfinance banks and fintechs. I designed the mobile app their customers use to move money, pay bills and manage their cards.",
    hero: image("/screens/finlake/overview.webp", "Three Finlake app screens on a blue background: bank cards, the home page with a balance and payment buttons, and biometric settings.", 2160, 1350),
    sections: [
      {
        heading: "What people open it for",
        body: [
          "Most of the time you open a bank app to check your balance, send money or buy airtime. So the balance is at the top of the home page with your last transactions under it, and Transfer, Top Up, Data and Pay Bills come right after. Your spending is further down, because it can wait.",
          "Some transfers happen again and again, like rent. You can set one to repeat on the same page you send it from, so you don't have to know there's a separate feature for it.",
        ],
        media: { type: "phones", background: "#0f93d9", clip: { type: "video", src: "/screens/finlake/transfer.mp4", poster: "/screens/finlake/transfer.webp", alt: "The Finlake prototype. From the home page, Transfer opens a new transfer, a bank is picked, and the recurring switch shows fields for how often and when it ends.", width: 780, height: 1688 } },
        caption: "The prototype, going from the home page to a transfer set to repeat.",
      },
      {
        heading: "Lock or block",
        body: [
          "You might want to stop a card because you can't find it, or because you know it's gone. Lock is for the first one. It's a switch in the card's details, and you can turn it off when the card shows up. Block is permanent.",
          "The trouble is that the two words sound almost the same. So before either one goes through, the app says what will happen to the card. Block gets a red button and Lock doesn't.",
        ],
        media: { type: "phones", background: "#0f93d9", clip: { type: "video", src: "/screens/finlake/cards.mp4", poster: "/screens/finlake/cards.webp", alt: "The Finlake prototype. A card is locked from its details after a message saying it is temporary, then blocked after a message saying it is permanent.", width: 780, height: 1688 } },
        caption: "Locking a card in the prototype, then blocking it.",
      },
      {
        heading: "Fingerprint for login, transfers or both",
        body: [
          "You might be happy to open the app with your fingerprint but still want to type a PIN before money leaves. One switch for everything would force you to choose, so login and transfers have their own.",
          "Fingerprints also fail. If yours isn't recognised you can try again or use your PIN, and after three tries the app asks for the PIN anyway. If your phone doesn't have a fingerprint or face set up yet, the page says so and takes you to the phone's settings.",
        ],
        media: { type: "phones", background: "#0f93d9", clip: { type: "video", src: "/screens/finlake/bio.mp4", poster: "/screens/finlake/bio.webp", alt: "The Finlake prototype. Biometrics is turned on for login and transfers, then turned off for transfers only.", width: 780, height: 1688 }, stills: [image("/screens/finlake/bioerr.webp", "A message saying We didn't recognise that, with buttons to try again or use a PIN.", 780, 1688), image("/screens/finlake/bioset.webp", "A notice that biometrics isn't set up on this phone, with a button to open phone settings.", 780, 1688)] },
        caption: "Turning it on, then off for transfers only. The other two are what you see when it fails or isn't set up.",
      },
      {
        heading: "Checking who you are",
        body: [
          "A bank has to check your identity before it raises your limits, and that means a lot of questions. I split them up so each page asks about one thing, then put all your answers on one page to check before you send them.",
          "The last page shows your new daily limits. That's what you were answering the questions for, so it should be the first thing you see when you finish.",
        ],
        media: { type: "row", shape: "phone", items: [image("/screens/finlake/kycok.webp", "A message confirming the National Identification Number was verified.", 780, 1688), image("/screens/finlake/attest.webp", "A review page listing nationality, ID check and address, each with an edit button.", 780, 1688), image("/screens/finlake/limits.webp", "The final page showing the new daily credit, daily debit and single debit limits.", 780, 1688)] },
      },
    ],
  },
  {
    slug: "wearhouse",
    category: "products",
    title: "WearHouse",
    year: "2026",
    role: "Design",
    summary: "A shopping app for buying clothes from many Nigerian sellers in one place.",
    tools: ["Figma"],
    cardImage: "/screens/wearhouse/overview.webp",
    headline: "Buying clothes from sellers you don't know yet",
    intro: "WearHouse is a shopping app that brings Nigerian clothing sellers into one place. I designed how you find clothes, ask the seller about them and pay for everything together.",
    hero: image("/screens/wearhouse/overview.webp", "Three WearHouse screens on a dark green background: the home page with clothes to buy, a chat with a seller about a T-shirt, and a cart split by seller.", 2160, 1350),
    sections: [
      {
        heading: "Who are you buying from?",
        body: [
          "In a normal shop app, everything comes from one shop. On WearHouse, two shirts next to each other can come from two different people. That gives you more to choose from, but you may not have heard of either of them.",
          "So the seller's name is on the clothes from the home page. When you open something, you can see the seller's rating and message them from the same page.",
        ],
        media: { type: "phones", background: "#2b4640", clip: { type: "video", src: "/screens/wearhouse/browse.mp4", poster: "/screens/wearhouse/browse.webp", alt: "The WearHouse prototype. The home page scrolls through clothes with their sellers, a product opens, and the Message button beside the seller's rating opens a chat.", width: 780, height: 1688 } },
        caption: "The prototype, from the home page to a product and then its seller.",
      },
      {
        heading: "Asking before you pay",
        body: [
          "Photos don't tell you if the cotton is any good. In a market you'd pick it up and ask. Here you message the seller, and the item you're asking about stays at the top of the chat, so you never have to explain which one you mean.",
          "You can also send the seller something else from the app and ask if they have it. I made that a proper step because the other way is taking a screenshot, leaving the chat and coming back with it.",
        ],
        media: { type: "phones", background: "#2b4640", clip: { type: "video", src: "/screens/wearhouse/ask.mp4", poster: "/screens/wearhouse/ask.webp", alt: "The WearHouse prototype. In a chat with a seller, Send A Product opens the clothes, a red jacket is picked and sent with the message Do you have this.", width: 780, height: 1688 }, stills: [image("/screens/wearhouse/chat.webp", "A chat with a seller. A black T-shirt is pinned at the top and the buyer asks if it is real cotton.", 780, 1688)] },
        caption: "Sending an item to a seller, and a chat with the item pinned at the top.",
      },
      {
        heading: "One cart, more than one delivery",
        body: [
          "If you buy from two sellers, two packages are coming and you're paying for both deliveries. A normal cart would add that up at the end and leave you wondering why delivery costs so much.",
          "So the cart is split by seller, and each one has its own subtotal and delivery fee. You still check out once. The order page keeps the same groups, so you can tell what's coming from whom.",
        ],
        media: { type: "row", shape: "phone", items: [image("/screens/wearhouse/cart.webp", "The cart split by seller, with a subtotal and delivery fee under Lagos Vendor and Mainland Vendor below it.", 780, 1688), image("/screens/wearhouse/order.webp", "An order page with its items grouped by seller.", 780, 1688), image("/screens/wearhouse/orders.webp", "The orders list with one order shipped, one delivered and one failed.", 780, 1688)] },
      },
      {
        heading: "Paying a stranger",
        body: [
          "Asking questions helps, but you're still sending money to someone you've never met. WearHouse is designed to hold your payment in escrow until the order is delivered.",
          "That's easy to miss if it only shows up when you pay. So it's one of the first things you read when you open the app, before you've picked anything.",
        ],
      },
    ],
  },
  {
    slug: "codey",
    category: "products",
    title: "Codey",
    year: "2025",
    summary:
      "A coding app for children aged 3 to 6 that teaches one idea at a time.",
    role: "Product design, mobile app",
    tools: ["Figma", "Prototyping"],
    cardImage: "/screens/codey/codey%20mockup%20main%20page.png",
    headline: "Teaching code to kids who are still learning to read",
    intro:
      "Codey is a coding app for children aged 3 to 6. It teaches one idea at a time, through play, so it feels like a game first and a lesson second.",
    hero: image(
      "/screens/codey/Codey%201.webp",
      "Two Codey screens: a welcome screen with a waving robot, and a home screen with progress, a daily streak and the next lesson.",
      2048,
      1869,
    ),
    sections: [
      {
        heading: "Made for seven, handed to three",
        body: [
          "Tools like Scratch and Tynker bring in too much, too soon, for a child who is still learning to read. Kids lose interest fast, and parents give up.",
          "I compared the leading kids' coding platforms on onboarding, lesson structure, visual language and rewards. The pattern was clear. They were designed for children of 7 and up, then adjusted for younger ones. Nothing felt built for the attention span or motor skills of a 3 to 6 year old.",
        ],
      },
      {
        heading: "One idea per level",
        body: [
          "I borrowed the shape of Duolingo: short lessons, instant feedback, streaks and a clear sense of moving forward. Each level teaches a single concept, such as loops, and the child learns it by doing it.",
          "Code is something you drag. Each kind of block has its own colour, and there's one place to drop it. A path of finished lessons shows how far you've come.",
        ],
        media: image(
          "/screens/codey/Codey%20Design%20Portfolio.webp",
          "Two Codey screens: a loops lesson with coloured code blocks to drag, and a challenges screen with badges and a learning path.",
          2048,
          1869,
        ),
        caption:
          "A lesson on loops, and the path of what's done and what's next.",
      },
      {
        heading: "Finishing feels like winning",
        body: [
          "Every lesson ends on a celebration. The trophy and the badge say well done before any words do, and the points and streak underneath give a reason to come back tomorrow.",
          "One big button leads to the next lesson, so there's never a question about where to go.",
        ],
        media: image(
          "/screens/codey/Codey%20Design%20Portfolio%20%281%29.webp",
          "Codey lesson complete screen with a trophy, a Loop Master badge, points gained and a Next Lesson button.",
          2048,
          1931,
        ),
        caption: "The end of a lesson: a trophy, a badge and one next step.",
      },
      {
        heading: "A friend, not an instructor",
        body: [
          "The robot greets you, sits beside your progress and offers hints during a lesson. Around it, the interface leans on icons, colour and touch-friendly controls, for small hands and new readers.",
        ],
        media: image(
          "/screens/codey/Onboarding%20Codey.webp",
          "Codey splash screen in deep blue beside the welcome screen with the robot, a rocket and a Get Started button.",
          2048,
          1869,
        ),
        caption: "The first two screens a child sees.",
      },
    ],
  },
  {
    slug: "plug",
    category: "products",
    title: "Plug",
    year: "2025",
    summary: "One place for the films, music and shows your friends recommend.",
    role: "Product design and prototype, mobile app",
    tools: ["Figma", "Prototyping"],
    cardVideo: "/screens/Plug/plug-demo.mp4",
    headline: "A home for the things your friends tell you to watch",
    intro:
      "Friends recommend things all the time, and most of it gets lost in the chat. Plug gives those films, songs and shows one place to land.",
    hero: {
      type: "video",
      src: "/screens/Plug/plug-demo.mp4",
      poster: "/screens/Plug/plug-poster.webp",
      alt: "A walkthrough of the Plug prototype: browsing the inbox, sending a film to two friends, sending a song, then the activity and profile screens.",
      width: 1660,
      height: 1080,
    },
    heroCaption: "The working prototype, running in the iPhone simulator.",
    sections: [
      {
        heading: "The sharing part isn't broken",
        body: [
          "A film tip is buried in WhatsApp. A song gets screenshotted and forgotten. A show someone swore by months ago is lost to the scroll.",
          "I looked at how recommendations move between friends: group chats, story replies, screenshots, voice notes. People share plenty. The part that fails is holding onto it.",
        ],
      },
      {
        heading: "Two kinds of app, half the job each",
        body: [
          "Letterboxd and Goodreads are good at keeping a catalogue, but not at one friend handing something to another. Messaging apps handle the handoff, then lose it in the noise.",
          "Plug sits between them. It's a direct message that stays put.",
        ],
      },
      {
        heading: "Pick it, send it, say why",
        body: [
          "Sending takes three steps: choose the thing, choose the friends, add a note. You can send to several people at once.",
          "The note is optional. There are quick tags such as Weekend Watch and Gym Vibe for when a full sentence is too much effort.",
        ],
        media: {
          type: "row",
          shape: "phone",
          items: [
            image(
              "/screens/Plug/plug-pick.webp",
              "Plug screen titled What are you recommending, with search and tabs for music, movie and TV.",
              524,
              1030,
            ),
            image(
              "/screens/Plug/plug-friends.webp",
              "Plug screen titled Who is this for, with two friends selected and a Continue button.",
              524,
              1030,
            ),
            image(
              "/screens/Plug/plug-note.webp",
              "Plug screen titled Add a Note, with a text field and three quick tags.",
              524,
              1030,
            ),
          ],
        },
        caption: "The whole sending flow.",
      },
      {
        heading: "An inbox, not a catalogue",
        body: [
          "What your friends send arrives in an inbox. The person comes first, then the thing, then their note. You're not browsing a library. You're working through what your people think is worth your time.",
          "Each one asks for a simple decision, accept or ignore, so the list doesn't become another pile. A separate activity screen keeps track of what you sent, to whom and when.",
        ],
        media: {
          type: "row",
          shape: "phone",
          items: [
            image(
              "/screens/Plug/plug-inbox.webp",
              "Plug inbox showing a film recommended by a friend, with their note and Ignore and Accept buttons.",
              524,
              1030,
            ),
            image(
              "/screens/Plug/plug-inbox-song.webp",
              "Plug inbox showing a song recommended by a friend, with Ignore and Accept buttons.",
              524,
              1030,
            ),
            image(
              "/screens/Plug/plug-activity.webp",
              "Plug activity screen listing sent songs and films, who they went to and when.",
              524,
              1030,
            ),
          ],
        },
        caption:
          "A film and a song waiting in the inbox, and the record of what was sent.",
      },
    ],
  },
  {
    slug: "wallify",
    category: "products",
    title: "Wallify",
    year: "2025",
    summary: "A calm wallpaper app where the pictures do the talking.",
    role: "Interface design",
    status: "Personal exploration",
    tools: ["Figma", "Prototyping"],
    cardImage: "/screens/Wallify/Wallify%20Background.webp",
    headline: "A wallpaper app that gets out of the way",
    intro:
      "Wallify is a small personal exploration. I wanted to see how calm a wallpaper app could be if the pictures were the interface.",
    hero: image(
      "/screens/Wallify/Wallify%20Home%20Page%20Design%20Portfolio.webp",
      "Wallify home page: six large wallpaper collections in a grid under a simple header.",
      1749,
      1413,
    ),
    sections: [
      {
        heading: "Too much app, not enough picture",
        body: [
          "Most wallpaper apps drown you in endless scrolling and cluttered menus. They bury the one thing you came for.",
          "I flipped it. The home page is a handful of large collections. Search, favourites and settings are still there, but they stay quiet in the header.",
        ],
      },
      {
        heading: "One picture, one main button",
        body: [
          "Open a wallpaper and the picture takes most of the space. Set as Wallpaper is the only coloured button, because it's the reason you're there. Saving, downloading and sharing sit underneath as icons.",
          "The details stop at resolution and category. That's enough to decide.",
        ],
        media: image(
          "/screens/Wallify/Wallpaper%20from%20Design%20Portfolio.webp",
          "Wallify wallpaper page: a large aerial photo of a boat beside its details and an orange Set as Wallpaper button.",
          1749,
          1413,
        ),
      },
      {
        heading: "An empty page that points somewhere",
        body: [
          "Before you've saved anything, favourites would be a dead end. It says what the page is for and sends you back to the pictures.",
        ],
        media: image(
          "/screens/Wallify/Favourite%20Wallpaper%20from%20Design%20Portfolio.webp",
          "Wallify favourites page with nothing saved yet and a Browse Wallpapers button.",
          2048,
          1655,
        ),
      },
    ],
  },
];

const allCategories: Category[] = [
  {
    slug: "stores",
    title: "E-commerce stores",
    description: "Online shops I've designed and built.",
  },
  {
    slug: "products",
    title: "Products",
    description:
      "Apps and product design, from the first idea to the prototype.",
  },
  {
    slug: "websites",
    title: "Websites",
    description: "Sites I've designed and built.",
  },
];

/** Categories with their projects. Empty ones stay hidden until they have work. */
export const categories = allCategories
  .map((category) => ({
    ...category,
    projects: projects.filter((p) => p.category === category.slug),
  }))
  .filter((category) => category.projects.length > 0);
