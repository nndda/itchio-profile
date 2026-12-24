import { CSSget, HTMLget } from "@utils";
// @ts-ignore
import devjs from "./dev.js" with { type: "text" };

const asHTML = {
  html: true,
};

export default function (
  host: string,
) {
  return new HTMLRewriter()

    .on("head > style#custom_css", {
      element(el) {
        el.remove();
      }
    })

    .on("head", {
      element(el) {
        el.append(`<style id="custom_css">${CSSget()}</style>`, asHTML );
        el.append(`<script>${<string>devjs.replace("HOST", host)}</script>`, asHTML );
      }
    })

    .on(".user_profile.formatted", {
      element(el) {
        el.setInnerContent(
          HTMLget(),
          asHTML,
        );
      }
    })

    // .on(".user_profile.formatted *:not([src^=\"https://\"])", {
    //   element(el) {
    //     el.setAttribute("src", "host");
    //   },
    // })
}
