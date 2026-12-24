(() => {
  window.addEventListener("DOMContentLoaded", () => {
    const
      devws = new WebSocket("ws://HOST/dev/ws")
    , customCSSEl = document.getElementById("custom_css")
    , HTMLEl = document.querySelector(".user_profile")
    ;

    devws.addEventListener("message", ev => {
      const data = JSON.parse(ev.data);

      if (data?.type === "css") {

        requestAnimationFrame(() => {
          customCSSEl.innerHTML = data.content;
        });

      } else if (data?.type === "html") {

        requestAnimationFrame(() => {
          HTMLEl.innerHTML = data.content;
        });

      }
    });
  });
})();
