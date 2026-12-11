export const MODE_KEY = "aurevyn-mode";

export const modeScript = `(function(){var d=document.documentElement;try{var m=localStorage.getItem('${MODE_KEY}');if(m!=='morning'&&m!=='evening'){var h=+new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Dhaka',hour:'2-digit',hourCycle:'h23'}).format(new Date());m=h>=6&&h<18?'morning':'evening'}d.dataset.mode=m}catch(e){d.dataset.mode='morning'}})();`;

export const firstLightScript = `(function(){try{var d=document.documentElement;if(location.pathname!=='/')return;if(sessionStorage.getItem('aurevyn-first-light'))return;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('first-light')}catch(e){}})();`;
