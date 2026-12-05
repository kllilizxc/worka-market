import{useEffect as r,useState as a}from"react";function t(){let[n,e]=a(()=>Date.now());return r(()=>{e(Date.now());let o=setInterval(()=>e(Date.now()),15000);return()=>clearInterval(o)},[]),n}
export{t};
