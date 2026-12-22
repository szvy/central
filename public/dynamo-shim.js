// cuz im lazy
(function () {
  var dy = new Dynamo();
  window.dy = dy;
  window.__uv$config = {
    prefix: "",
    encodeUrl: function (url) { return dy.encode(url); },
    decodeUrl: function (url) { return dy.decode(url) || url; },
  };
  window.registerSW = function () { return dy.ready; };
})();
