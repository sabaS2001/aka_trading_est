interface NewsArticle {
  id: number;
  date_num: string;
  date_year: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  imageLeft: boolean;
}

const newsData: NewsArticle[] = [
  {
    id: 1,
    date_num: "11",
    date_year: "SEPT 2023",
    title: "2023 Window Door & Glass Exhibition Istanbul - Turkey",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    imageSrc: "/assets/images/news/firstNews.png",
    imageAlt: "2023 Window Door & Glass Exhibition Istanbul - Turkey",
    imageLeft: false,
  },
  {
    id: 2,
    date_num: "11",
    date_year: "SEPT 2023",
    title: "Training in Koronospan Design Center Sofia",
    description:
      "The company AKA Trading, which is the distributor of Kronoshpan for Jordan, was with us. The purpose of their visit was to train their sales team. Presented were: Our Kronobuild raw non-laminated board collection, Kronodesign laminated boards, our new global collection Trends Origin Stories, as well as an introduction to the company as a global producer of wood-based materials.",
    imageSrc: "/assets/images/news/secondNews.png",
    imageAlt: "Training in Koronospan Design Center Sofia",
    imageLeft: true,
  },
  {
    id: 3,
    date_num: "11",
    date_year: "SEPT 2023",
    title: "Amman Event AKA Trading Est - Koronospan 2023",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    imageSrc: "/assets/images/news/thirdNews.png",
    imageAlt: "Amman Event AKA Trading Est - Koronospan 2023",
    imageLeft: false,
  },

  // Add more news items here and pagination will automatically update
];

export default newsData;
export type { NewsArticle };
