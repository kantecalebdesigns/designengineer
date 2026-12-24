// Personal details. Anything left empty is hidden on the site,
// so visitors never see a placeholder or a dead link.
export const site = {
  name: "Kante",
  domain: "kante.world",
  email: "hello@kante.world",
  availability: "Open to full-time roles and freelance projects.",
  // Country code first, digits only
  whatsapp: "2349011105383",
  // Put the file in /public and set this to e.g. "/resume.pdf"
  resume: "",
  github: "https://github.com/kantecalebdesigns",
  linkedin: "https://www.linkedin.com/in/caleb-kante-51671b233",
  x: "",
};

export interface Topic {
  title: string;
  text: string;
  /** Silent 4:5 clip. Without one, the row is plain text. */
  clip?: { src: string; poster: string; alt: string };
}

/** Life outside client work, shown in About. */
export const topics: Topic[] = [
  {
    title: "Making videos",
    text: "I film myself talking about things I find interesting online.",
    clip: {
      src: "/about/intro.mp4",
      poster: "/about/intro.webp",
      alt: "Kante talking to the camera at a desk, introducing themself as a designer and streamer.",
    },
  },
  {
    title: "Streaming",
    text: "I stream EA SPORTS FC 27. The game is useless, so I'm looking to get into other games.",
    clip: {
      src: "/about/stream.mp4",
      poster: "/about/stream.webp",
      alt: "Kante on webcam with a big grin, above a Didier Drogba card just opened in EA SPORTS FC.",
    },
  },
  {
    title: "Tennis",
    text: "I love tennis, Jannik Sinner especially.",
    clip: {
      src: "/about/tennis.mp4",
      poster: "/about/tennis.webp",
      alt: "Jannik Sinner smiling with both arms in the air after winning Wimbledon in 2025.",
    },
  },
];
