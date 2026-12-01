// Click a screenshot to view it full size
(function () {
  var dlg = document.createElement("dialog");
  dlg.className = "lb";
  dlg.innerHTML = '<img alt="">';
  document.body.appendChild(dlg);
  var big = dlg.querySelector("img");
  dlg.addEventListener("click", function () { dlg.close(); });
  document.querySelectorAll(".shots button").forEach(function (b) {
    b.addEventListener("click", function () {
      var img = b.querySelector("img");
      big.src = img.src; big.alt = img.alt;
      if (dlg.showModal) dlg.showModal();
    });
  });
})();