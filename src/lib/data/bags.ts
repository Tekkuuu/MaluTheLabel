import no1MiniImg from "#lib/assets/bags/No1Mini.png";
import no2Img from "#lib/assets/bags/No2.png";

export interface BagInfoItem {
  property: string;
  value: string;
}

export interface BagItem {
  id: string;
  name: string;
  description: string;
  image?: string;
  info?: BagInfoItem[];
  comingSoon?: boolean;
}

export const bags: BagItem[] = [
  {
    id: "no-1-mini",
    name: "No. 1 Mini",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    image: no1MiniImg,
    info: [
      { property: "Szerokość", value: "31 cm" },
      { property: "Wysokość", value: "17 cm" },
      { property: "Szerokość góry", value: "11 cm" },
    ],
  },
  {
    id: "no-2",
    name: "No. 2",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    image: no2Img,
    info: [
      { property: "Szerokość", value: "28 cm" },
      { property: "Wysokość", value: "19 cm" },
      { property: "Wysokość środka", value: "17 cm" },
    ],
  },
  {
    id: "no-3",
    name: "No. 3",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    comingSoon: true,
  },
  {
    id: "no-4",
    name: "No. 4",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    comingSoon: true,
  },
];
