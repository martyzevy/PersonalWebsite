export type Photo = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

/** Order matters: the gallery fills columns top to bottom, left to right. */
export const personal = {
  heading: "Off the clock",
  blurb: "afk: snow, sea, old ruins, cardinal-and-gold football, and a very good dog.",
  photos: [
    {
      src: "/personal/ski-group.jpg",
      alt: "Four skiers posing in front of a snowy mountain peak",
      caption: "Ski day",
      width: 1024,
      height: 768,
    },
    {
      src: "/personal/petra.jpg",
      alt: "The Treasury carved into the sandstone cliffs at Petra, Jordan",
      caption: "Petra, Jordan",
      width: 768,
      height: 1024,
    },
    {
      src: "/personal/coliseum.jpg",
      alt: "The USC Coliseum packed with fans on a rainy night",
      caption: "Fight On, rain and all",
      width: 768,
      height: 1024,
    },
    {
      src: "/personal/ski-summit.jpg",
      alt: "A crowd of skiers on a sunny mountain summit",
      caption: "Top of the run",
      width: 1024,
      height: 768,
    },
    {
      src: "/personal/dog.jpg",
      alt: "A smiling black, white and tan dog looking at the camera",
      caption: "Chief morale officer",
      width: 768,
      height: 1024,
    },
    {
      src: "/personal/seaside.jpg",
      alt: "A sandy beach with palm trees at sunset, seen from a grassy hill above the sea",
      caption: "Golden hour by the sea",
      width: 1024,
      height: 768,
    },
  ] satisfies Photo[],
};
