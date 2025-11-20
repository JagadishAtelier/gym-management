import { useEffect } from "react";

export default function WebflowLoader() {
  useEffect(() => {
    const loadScript = (src) => {
      return new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = src;
        script.onload = resolve;
        document.body.appendChild(script);
      });
    };

    async function loadAll() {
      await loadScript("https://cdnjs.cloudflare.com/ajax/libs/jquery/3.5.1/jquery.min.js");
      await loadScript("/assets/js/webflow.b5d99643.072e72eab88b7111.js");
      await loadScript("/assets/js/webflow.d68b1fd6.cbce267740eac53b.js");
      await loadScript("/assets/js/webflow.schunk.36b8fb49256177c8.js");
      await loadScript("/assets/js/webflow.schunk.0086638d689dd641.js");
      await loadScript("/assets/js/webflow.schunk.b4435221be879eb3.js");
    }

    loadAll();
  }, []);

  return null; // nothing visible
}
