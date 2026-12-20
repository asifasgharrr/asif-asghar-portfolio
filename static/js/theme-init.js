document.documentElement.classList.add("js");
try {
  var t = localStorage.getItem("asif-portfolio-theme");
  document.documentElement.dataset.theme = t || "midnight";
} catch (e) {}
