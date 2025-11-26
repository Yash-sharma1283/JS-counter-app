let h1 = document.querySelector("h2");
let minus = document.querySelector("#minus");
let reset = document.querySelector("#reset");
let plus = document.querySelector("#plus");
minus.addEventListener("click", () => {
  if (h1.innerHTML > 0) {
    h1.innerHTML--;
  }
});
plus.addEventListener("click", () => {
  if (h1.innerHTML >= 0) {
    h1.innerHTML++;
  }
});
reset.addEventListener("click", () => {
  h1.innerHTML = 0;
});
