const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const getValue = btn.getAttribute("data-value");
    console.log(getValue);
  });
});

// buttons.forEach((button) => {
//   button.addEventListener("click", () => {
//     const value = button.getAttribute("data-value");

//     if (value) {
//       display.value += value;
//     } else if (button.id === "equal") {
//       try {
//         display.value = eval(display.value);
//       } catch {
//         display.value = "Erro";
//       }
//     } else if (button.id === "clear") {
//       display.value = "";
//     }
//   });
// });
