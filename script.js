let img = document.querySelector("img");
let para = document.querySelector("p");
let btn = document.querySelector("button");

btn.addEventListener("click", () => {
  let num = Math.floor(Math.random() * 2);

  if (num === 1) {
    para.innerHTML = "<pre>Head</pre>";
    img.src = "./assets/Head.png";
  } else {
    para.innerHTML = "<pre>Tail</pre>";
    img.src = "./assets/Tail.png";
  }
});
