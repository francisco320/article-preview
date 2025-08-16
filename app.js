const shareElement = document.querySelector(".share-icons");
function displayShare() {
  shareElement.classList.toggle("display");
}

function shareReady() {
  const shareOptions = document.querySelectorAll(".icon");
  shareOptions.forEach((option) => {
    option.addEventListener("click", () => {
      shareElement.classList.remove("display");

      const network = option.dataset.share;
      if (network) {
        alert("shared on " + network);
      } else {
        alert("thanks for shared");
      }
    });
  });
}
document.addEventListener("DOMContentLoaded", shareReady);
