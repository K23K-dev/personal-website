export interface Place {
  name: string;
  shortName: string;
  location: string;
  link: string;
  photo: {
    src: string;
    alt: string;
    photographer: string;
    url: string;
  };
}

export const favoritePlaces: Place[] = [
  {
    name: "Shibuya Crossing",
    shortName: "Shibuya",
    location: "Tokyo, Japan",
    link: "https://maps.app.goo.gl/4qsqbo6VURqq4SSe6",
    photo: {
      src: "https://images.unsplash.com/photo-1752818567857-a8c0d3cf21e5",
      alt: "The lights and zebra crossings of Shibuya seen from above at night.",
      photographer: "Evan Nguyen",
      url: "https://unsplash.com/photos/people-cross-a-busy-shibuya-scramble-crossing-at-night-Je5oDPu09Bk",
    },
  },
  {
    name: "Lofoten Islands",
    shortName: "Lofoten",
    location: "Norway",
    link: "https://maps.app.goo.gl/3tgeZR2ojJeFf4Zb7",
    photo: {
      src: "https://images.unsplash.com/photo-1518124880777-cf8c82231ffb",
      alt: "Mountains rising over the village of Reine on the waterfront.",
      photographer: "Vidar Nordli-Mathisen",
      url: "https://unsplash.com/photos/village-on-coast-of-reine-norway-641pLhGEEyg",
    },
  },
  {
    name: "Dolomites",
    shortName: "Dolomites",
    location: "Italy",
    link: "https://maps.app.goo.gl/N7yBWBxaibjzjhVH7",
    photo: {
      src: "https://images.unsplash.com/photo-1677696393693-d158fbef7d4b",
      alt: "Peaks of the Dolomites in rose-colored light.",
      photographer: "Daniel Mirlea",
      url: "https://unsplash.com/photos/a-view-of-a-mountain-range-at-sunset-u5QzsKvu7YA",
    },
  },
  {
    name: "Sannenzaka",
    shortName: "Kyoto",
    location: "Kyoto, Japan",
    link: "https://maps.app.goo.gl/tVfsbCvPAAHSY3vV7",
    photo: {
      src: "https://images.unsplash.com/photo-1767334850740-62890ad85152",
      alt: "Lanterns glowing along a narrow Kyoto street at dusk.",
      photographer: "Mahesh Ranaweera",
      url: "https://unsplash.com/photos/traditional-japanese-buildings-illuminated-at-dusk-s_M8gcVvaMc",
    },
  },
];

export const savedPlacesUrl = "https://maps.app.goo.gl/UB2jyB1Fv6vVFX3a6";
