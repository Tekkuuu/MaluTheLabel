import no1MiniImg from "#lib/assets/bags/No1Mini.png";
import no2Img from "#lib/assets/bags/No2.png";

export interface BagInfoItem {
  property: string;
  value: string;
}

export interface BagItem {
  id: string;
  name: string;
  price: number;
  description: string;
  image?: string;
  info?: BagInfoItem[];
}

export function formatPrice(amount: number): string {
  return `${amount} zł`;
}

export const bags: BagItem[] = [
  {
    id: "no-1-standard",
    name: "No. 1 Standard",
    price: 230,
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    info: [
      { property: "Szerokość", value: "36 cm" },
      { property: "Wysokość", value: "21 cm" },
    ],
  },
  {
    id: "no-1-mini",
    name: "No. 1 Mini",
    price: 170,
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
    price: 170,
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
    price: 300,
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.",
    info: [
      { property: "Szerokość", value: "40 cm" },
      { property: "Wysokość", value: "26 cm" },
    ],
  },
];
