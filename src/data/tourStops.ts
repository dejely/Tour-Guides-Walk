export type LanguageCode = "en" | "hil" | "fil";

export type TourImage = {
  src: string;
  alt: string;
  credit: string;
  creditUrl: string;
};

export type TourStop = {
  id: string;
  title: string;
  category: string;
  coordinates: [number, number];
  summary: Record<LanguageCode, string>;
  narration: Record<LanguageCode, string>;
  image: TourImage;
  hotspotPosition: {
    x: number;
    y: number;
  };
  routeOrder: number;
  sourceUrl: string;
};

const rawTourStops: TourStop[] = [
  {
    id: "heritage-intro",
    title: "Silay Heritage Welcome",
    category: "Orientation",
    coordinates: [10.79985, 122.97525],
    summary: {
      en: "Start at the heritage core of Silay, a city known for preserved ancestral houses, culture, and food traditions in Negros Occidental.",
      hil: "",
      fil: "",
    },
    narration: {
      en: "Welcome to Silay City. Think of this as opening a living brochure. We begin near the old city center, where grand houses, plazas, churches, and family-run food shops tell the story of Negros sugar heritage and local creativity.",
      hil: "",
      fil: "",
    },
    image: {
      src: "https://upload.wikimedia.org/wikipedia/commons/2/2d/Silay_City_Hall_%28Zamora%2C_Silay%2C_Negros_Occidental%3B_10-27-2022%29.jpg",
      alt: "Silay City Hall facade",
      credit: "Wikimedia Commons",
      creditUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&search=Silay%20City%20Hall",
    },
    hotspotPosition: { x: 29, y: 43 },
    routeOrder: 1,
    sourceUrl: "https://www.silaycity.gov.ph/about.html",
  },
  {
    id: "san-diego-pro-cathedral",
    title: "San Diego Pro-Cathedral",
    category: "Church Landmark",
    coordinates: [10.80035, 122.97586],
    summary: {
      en: "A prominent Silay landmark facing the plaza, with a distinctive domed form that anchors the city center.",
      hil: "",
      fil: "",
    },
    narration: {
      en: "Our first stop is San Diego Pro-Cathedral. From the plaza, its dome and twin towers make the church an easy landmark for beginning a heritage walk. It sets the tone for Silay's civic and religious center.",
      hil: "",
      fil: "",
    },
    image: {
      src: "https://upload.wikimedia.org/wikipedia/commons/2/24/San_Diego_Pro-cathedral_in_Silay.jpg",
      alt: "San Diego Pro-Cathedral in Silay City",
      credit: "Wikimedia Commons",
      creditUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&search=San%20Diego%20Pro-Cathedral%20Silay",
    },
    hotspotPosition: { x: 33, y: 30 },
    routeOrder: 2,
    sourceUrl: "https://www.silaycity.gov.ph/about.html",
  },
  {
    id: "cinco-de-noviembre",
    title: "Cinco de Noviembre Marker",
    category: "Revolution History",
    coordinates: [10.79906, 122.97303],
    summary: {
      en: "A historic marker tied to the 1898 Negros revolution, adding political history to the heritage walk.",
      hil: "",
      fil: "",
    },
    narration: {
      en: "A short walk leads to the Cinco de Noviembre marker. This stop brings the route from architecture into revolutionary memory, recalling the local movement that helped shape Negros history in 1898.",
      hil: "",
      fil: "",
    },
    image: {
      src: "https://upload.wikimedia.org/wikipedia/commons/9/96/Cinco_de_Noviembre_marker_Silay_City_Philippines.jpg",
      alt: "Cinco de Noviembre historical marker in Silay City",
      credit: "Wikimedia Commons",
      creditUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&search=Cinco%20de%20Noviembre%20marker%20Silay",
    },
    hotspotPosition: { x: 47, y: 49 },
    routeOrder: 3,
    sourceUrl:
      "https://www.gmanetwork.com/news/lifestyle/travel/943731/5-ways-to-experience-silay-city-the-cultural-and-intellectual-hub-of-negros-occidental/story/",
  },
  {
    id: "balay-negrense",
    title: "Balay Negrense",
    category: "Heritage House",
    coordinates: [10.79873, 122.97208],
    summary: {
      en: "One of Silay's best-known ancestral houses, now associated with the city's heritage-house museum experience.",
      hil: "",
      fil: "",
    },
    narration: {
      en: "Next is Balay Negrense, one of the names visitors most often connect with Silay. Its scale, woodwork, and period rooms help visitors imagine the domestic life and social world of old Negros families.",
      hil: "",
      fil: "",
    },
    image: {
      src: "https://upload.wikimedia.org/wikipedia/commons/3/31/Balay_Negrense%2C_Silay_City%2C_Negros_Occidental.jpg",
      alt: "Balay Negrense ancestral house in Silay City",
      credit: "Wikimedia Commons",
      creditUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&search=Balay%20Negrense%20Silay",
    },
    hotspotPosition: { x: 58, y: 67 },
    routeOrder: 4,
    sourceUrl:
      "https://www.gmanetwork.com/news/lifestyle/travel/943731/5-ways-to-experience-silay-city-the-cultural-and-intellectual-hub-of-negros-occidental/story/",
  },
  {
    id: "hofilena-jalandoni",
    title: "Hofileña and Jalandoni Houses",
    category: "Living Heritage",
    coordinates: [10.80193, 122.97431],
    summary: {
      en: "A paired heritage-house stop for Silay's preserved family homes, art collections, and architecture.",
      hil: "",
      fil: "",
    },
    narration: {
      en: "This stop groups the Hofileña and Bernardino Jalandoni heritage houses. Together they show how Silay's old homes can work as cultural archives, preserving family stories, art, furniture, and the craft of the period.",
      hil: "",
      fil: "",
    },
    image: {
      src: "https://upload.wikimedia.org/wikipedia/commons/c/c4/Hofile%C3%B1a_Museum_%28Cinco_De_Noviembre%2C_Silay%2C_Negros_Occidental%3B_10-27-2022%29.jpg",
      alt: "Hofileña Museum heritage house in Silay City",
      credit: "Wikimedia Commons",
      creditUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&search=Bernardino%20Jalandoni%20Museum%20Silay",
    },
    hotspotPosition: { x: 73, y: 42 },
    routeOrder: 5,
    sourceUrl:
      "https://www.gmanetwork.com/news/lifestyle/travel/943731/5-ways-to-experience-silay-city-the-cultural-and-intellectual-hub-of-negros-occidental/story/",
  },
  {
    id: "el-ideal",
    title: "El Ideal and Local Pasalubong",
    category: "Food Stop",
    coordinates: [10.79948, 122.97642],
    summary: {
      en: "A classic food stop for Silay delicacies and pasalubong, rounding out the walk with local flavor.",
      hil: "",
      fil: "",
    },
    narration: {
      en: "We end with Silay's food culture. El Ideal is a familiar stop for delicacies and pasalubong, turning the heritage walk into something visitors can taste and bring home.",
      hil: "",
      fil: "",
    },
    image: {
      src: "https://upload.wikimedia.org/wikipedia/commons/8/82/Bakery_Fair_2023_of_Philippines_07.jpg",
      alt: "Filipino bakery display representing a pasalubong stop",
      credit: "Wikimedia Commons",
      creditUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&search=Philippines%20bakery",
    },
    hotspotPosition: { x: 83, y: 72 },
    routeOrder: 6,
    sourceUrl:
      "https://www.gmanetwork.com/news/lifestyle/travel/943731/5-ways-to-experience-silay-city-the-cultural-and-intellectual-hub-of-negros-occidental/story/",
  },
];

export const tourStops = [...rawTourStops].sort((a, b) => a.routeOrder - b.routeOrder);
