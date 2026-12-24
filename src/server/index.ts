import { serve } from "bun";
import chokidar from "chokidar";
import { CSSPath, CSSget, HTMLPath, HTMLget } from "@utils";
import userdata from "@userdata";
import html from "./html";

const

  {

    username,
    port = 2604,

  } = userdata

  // TODO: un-hardcode dis
, url = `https://${username}.itch.io`
;

console.log(`Starting dev server for ${url}...`);

let currentWs: Bun.ServerWebSocket;

interface DevWSData {
  type: "css" | "html" | "assets",
  content?: string,
}

chokidar.watch(
  [
    HTMLPath,
    CSSPath,
  ],
  {
    ignoreInitial: true,
    // awaitWriteFinish: true,
  },
).on("change", path => {
  if (currentWs) {
    if (path === CSSPath) {

      console.log("CSS changed...");

      currentWs.send(JSON.stringify(<DevWSData>{
        type: "css",
        content: CSSget(),
      }));

    } else if (path === HTMLPath) {

      console.log("HTML changed...");

      currentWs.send(JSON.stringify(<DevWSData>{
        type: "html",
        content: HTMLget(),
      }));

    }
  }
});

const sewvew = serve({
  routes: {

    "/": {
      async GET() {
        console.log(`Fetching ${url}...`);

        const
          // TODO: maybe cache this?? idk
          res = await fetch(url)
        ;

        if (!res.ok) throw new Error(
          `Error getting ${url}: ${res.statusText} - ${res.statusText}`,
        );

        const
          body = await res.text()
        , htmlTransformed: string = html(sewvew.url.host).transform(body)
        ;

        return new Response(
          htmlTransformed,
          {
            headers: {
              "Content-Type": "text/html",
            },
          },
        );
      },
    },

    "/dev/ws": {
      async GET(req, server) {
        if (server.upgrade(req)) {
          return;
        }
      },
    },

  },

  websocket: {
    open(ws) {
      currentWs = ws;
    },
  },

  port,
});

console.log(
  "-".repeat(42) +
  `\nServer is running at ${sewvew.url.origin}\n`
  + "-".repeat(42),
);
