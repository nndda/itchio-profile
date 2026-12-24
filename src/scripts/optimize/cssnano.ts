import postcss from "postcss";
import autoprefixer from "autoprefixer";
import cssnano from "cssnano";
import preset from "cssnano/presets/default";

export default async function (
  src: string,
): Promise<string> {
  return (
    await postcss([
        cssnano({ preset }),
        autoprefixer,
      ])
      .process(src, { from: undefined })
    ).css
  ;
}
