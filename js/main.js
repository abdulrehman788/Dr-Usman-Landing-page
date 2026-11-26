(function () {
  var photo = document.querySelector(".avatar__photo");
  if (!photo) return;

  photo.addEventListener("error", function () {
    var frame = photo.closest(".avatar");
    if (!frame) return;
    frame.classList.add("avatar--fallback");
    photo.remove();
  });
})();
