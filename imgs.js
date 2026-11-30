window.__I=window.__I||{};
window.fix=function(u){var m=/([\w-]+\.webp)$/.exec(u||"");var A={"step-05-ar.webp": "start-4-ar.webp", "step-05-en.webp": "start-4-en.webp", "step-06-ar.webp": "gal-1-ar.webp", "step-06-en.webp": "gal-1-en.webp", "step-27-ar.webp": "gal-12-ar.webp", "step-27-en.webp": "gal-12-en.webp"};return m&&(window.__I[m[1]]||window.__I[A[m[1]]])||u};
(function(){var d=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,"src");Object.defineProperty(HTMLImageElement.prototype,"src",{get:d.get,set:function(v){d.set.call(this,window.fix(v))}})})();
