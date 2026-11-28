export interface ColorSwatch {
  id: string;
  code: string;
  src: string;
}

const modules = import.meta.glob<string>("../assets/colors/color_*.png", {
  eager: true,
  import: "default",
});

export const colors: ColorSwatch[] = Object.entries(modules)
  .map(([path, src]) => {
    const match = path.match(/color_(\d+)\.png$/);
    const code = match ? match[1] : path;
    return {
      id: `color-${code}`,
      code,
      src,
    };
  })
  .sort((a, b) => Number(a.code) - Number(b.code));
