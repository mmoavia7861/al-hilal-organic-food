
(function(){function fix(root){(root.querySelectorAll?root.querySelectorAll('img,video,source'):[]).forEach(function(el){['src','poster'].forEach(function(a){var v=el.getAttribute&&el.getAttribute(a);if(v){var m=v.match(/(?:images|videos)\/([a-z0-9.-]+)/);if(m&&window.__AH_ASSETS__&&window.__AH_ASSETS__[m[1]]&&v.indexOf('data:')!==0){el.setAttribute(a,window.__AH_ASSETS__[m[1]]);}}});if(el.getAttribute&&el.getAttribute('srcset'))el.removeAttribute('srcset');});}
function run(){fix(document);}document.addEventListener('DOMContentLoaded',run);run();
new MutationObserver(function(){run();}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['src','poster']});
var n=0;var iv=setInterval(function(){run();if(++n>20)clearInterval(iv);},500);})();
