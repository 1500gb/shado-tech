window.__I=window.__I||{};
window.fix=function(u){var m=/([\w-]+\.webp)$/.exec(u||"");return m&&window.__I[m[1]]||u};
(function(){var d=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,"src");Object.defineProperty(HTMLImageElement.prototype,"src",{get:d.get,set:function(v){d.set.call(this,window.fix(v))}})})();
