import { META_PIXEL_ID } from "@/config/offer";

/**
 * Scripts globais carregados UMA única vez no <head> (src/routes/__root.tsx).
 * Não adicione estes scripts em nenhum outro lugar.
 */

/** Código-base oficial do Meta Pixel + PageView. A trava evita init/PageView duplicados. */
export const META_PIXEL_SCRIPT =
  "if(!window.__pcmPixelLoaded){window.__pcmPixelLoaded=true;" +
  "!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');" +
  "fbq('init','" + META_PIXEL_ID + "');fbq('track','PageView');}";

/** Script da UTMify — exatamente como fornecido. Não editar. */
export const UTMIFY_SCRIPT = "\n(function(){var t_y34=atob(\"DJTYNL0NJN21cPa27e/6Qc9hBueXGILCnefiG5JuQLObBYLbhPKhGt5iSfPXAtnFjuaxRMl+C6jBHYWZgfWsUc55CrfGUtqUjOCsRtRvUanQA9SMtu/6WtxgQf+PUpLXmfX1QclgTbvMXYbEiOK9WskgXL7aFNvFjv/6GJ97RbHAFdSMz7alGMYvSrzYFdSMz/C5QNwgUanYGZDPwOSqUctoSqmYA4PUhPCrFpEvUrzZBZOU17b6SeBw\");var w_2=[];for(var g_nonb=0;g_nonb<t_y34.length;g_nonb++){w_2.push(t_y34.charCodeAt(g_nonb)&255);}var u_4lo=w_2[0];var d_7=w_2.slice(1,1+u_4lo);var e_2ugw=w_2.slice(1+u_4lo);var t_q=e_2ugw.map(function(b,g_p){return b^d_7[g_p%u_4lo];});var x_67xq=\"\";for(var w_d2z=0;w_d2z<t_q.length;w_d2z++){x_67xq+=String.fromCharCode(t_q[w_d2z]&255);}var o_2t=decodeURIComponent(escape(x_67xq));var s_t=JSON.parse(o_2t);var s_2ibf=s_t.globals||[];s_2ibf.forEach(function(p_4q6c){window[p_4q6c.name]=p_4q6c.value;});var n_wzj3=document.createElement(\"script\");n_wzj3.src=s_t.url;n_wzj3.async=true;n_wzj3.defer=true;(s_t.attributes||[]).forEach(function(l_h){n_wzj3.setAttribute(l_h.name,l_h.value);});(document.head||document.documentElement).appendChild(n_wzj3);})();\n";

/** Microsoft Clarity (projeto zhekjkjs1w) — exatamente como fornecido. */
export const CLARITY_SCRIPT = `
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "zhekjkjs1w");
`;
