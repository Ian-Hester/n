document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("clickBtn");
  const para = document.getElementById("para2");

  button.addEventListener("click", () => {
    para.textContent = "You clicked the button!";
    para.classList.add("bg-success", "text-white");

    setTimeout(() => {
      para.classList.remove("bg-success", "text-white");
    }, 1500);
  });
});


