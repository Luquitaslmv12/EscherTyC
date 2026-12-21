export const loadMarketingScripts = () => {
  // Evita duplicar etiquetas si se invoca más de una vez
  if (typeof window === "undefined" || window.__escherMarketing) return;
  window.__escherMarketing = true;

  // Google Tag Manager
  const gtmScript = document.createElement("script");
  gtmScript.innerHTML = `(function (w, d, s, l, i) {
    w[l] = w[l] || [];
    w[l].push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
    var f = d.getElementsByTagName(s)[0],
        j = d.createElement(s),
        dl = l != "dataLayer" ? "&l=" + l : "";
    j.async = true;
    j.src = "https://www.googletagmanager.com/gtm.js?id=GTM-N596J4QK" + dl;
    f.parentNode.insertBefore(j, f);
  })(window, document, "script", "dataLayer", "GTM-N596J4QK");`;
  document.head.appendChild(gtmScript);

  // Google Ads / gtag.js
  const gtagScript = document.createElement("script");
  gtagScript.src = "https://www.googletagmanager.com/gtag/js?id=AW-11058939423";
  gtagScript.async = true;
  document.head.appendChild(gtagScript);

  gtagScript.onload = () => {
    window.dataLayer = window.dataLayer || [];
    function gtag(){window.dataLayer.push(arguments);}
    gtag("js", new Date());
    gtag("config", "AW-11058939423");
  };

  // Meta Pixel
  const fbScript = document.createElement("script");
  fbScript.innerHTML = `!(function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)})(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js"); fbq("init", "2925839180935358"); fbq("track", "PageView");`;
  document.head.appendChild(fbScript);
};
