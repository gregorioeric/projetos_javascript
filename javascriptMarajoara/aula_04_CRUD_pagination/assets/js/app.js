const newMemberAddBtn = document.querySelector("#addMemberBtn");
const darkBg = document.querySelector("#dark_bg");
const popupForm = document.querySelector("#popup");
const closeBtn = document.querySelector("#closeBtn");
const submitBtn = document.querySelector("#submitBtn");
const modalTitle = document.querySelector("#modalTitle");
const popupFooter = document.querySelector("#popupFooter");
const imgInput = document.querySelector("#img");
const form = document.querySelector("#myForm");
const uploadImg = document.querySelector("#uploadImg");
const fName = document.querySelector("#fName");
const lName = document.querySelector("#lName");
const age = document.querySelector("#age");
const city = document.querySelector("#city");
const position = document.querySelector("#position");
const salary = document.querySelector("#salary");
const sDate = document.querySelector("#sDate");
const email = document.querySelector("#email");
const phone = document.querySelector("#phone");
const msg = document.querySelector("#msg");
const fieldFname = document.querySelector("#field-fname");
const msgErrorFname = document.querySelector("#msg-error-fName");
const labelFname = document.querySelector("#field-fname label");

let originalData = localStorage.getItem("userProfile") ? JSON.parse(localStorage.getItem("userProfile")) : []
// let getData = [...originalData]

let isEdit = false, editId

newMemberAddBtn.addEventListener("click", () => {
  submitBtn.innerHTML = "Submit";
  modalTitle.innerHTML = "Fill the Form";
  popupFooter.style.display = "block";
  imgInput.src = "./assets/img/pic1.png"
  darkBg.classList.add("active");
  popupForm.classList.add("active");
})

closeBtn.addEventListener("click", () => {
  // msg.innerHTML = ""
  // msg.classList.remove("msg-error");
  // msg.classList.remove("msg-success");
  // msg.classList.remove("msg-info");
  // msg.classList.remove("msg-warning");
  darkBg.classList.remove("active");
  popupForm.classList.remove("active");
  form.reset()
})

uploadImg.onchange = function () {
  if (uploadImg.files[0].size < 4000000) {
    let fileReader = new FileReader();

    fileReader.onload = function (e) {
      let imgUrl = e.target.result;
      imgInput.src = imgUrl;
    }

    fileReader.readAsDataURL(uploadImg.files[0])
  }
  else {
    alert("Imagem é muito grande!")
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault()

  if (!fName.value) {
    msgErrorFname.classList.remove("hide");
    msgErrorFname.classList.add("show");
    fName.style.borderColor = "red";
    labelFname.style.color = "red";
    return
  }

  const newId = originalData.length === 0 ? 1 : originalData[0].id + 1;

  const information = {
    id: newId,
    picture: imgInput.src == undefined ? "./assets/img/pic1.png" : imgInput.src,
    fName: fName.value,
    lName: lName.value,
    age: age.value,
    city: city.value,
    position: position.value,
    salary: salary.value,
    sDate: sDate.value,
    phone: phone.value
  }

  if (!isEdit) {
    originalData.unshift(information);
  }
  else {
    originalData[editId] = information;
  }

  // getData = [...originalData]

  localStorage.setItem("userProfile", JSON.stringify(originalData))

  submitBtn.innerHTML = "Submit";
  modalTitle.innerHTML = "Fill the Form";
  darkBg.classList.remove("active");
  popupForm.classList.remove("active");
  form.reset()
})

fName.addEventListener("focusout", () => {
  if (!fName.value) {
    msgErrorFname.classList.remove("hide");
    msgErrorFname.classList.add("show");
    fName.style.borderColor = "red";
    labelFname.style.color = "red";
    return
  }

  msgErrorFname.classList.add("hide");
  msgErrorFname.classList.remove("show");
  fName.style.borderColor = "var(--dark8)";
  labelFname.style.color = "var(--dark8)";
})

// fName.addEventListener("focusin", () => {
//   if (!fName.value) {
//     msgErrorFname.classList.remove("hide");
//     msgErrorFname.classList.add("show");
//     fName.style.borderColor = "red";
//     labelFname.style.color = "red";
//     return
//   }

//   msgErrorFname.classList.add("hide");
//   msgErrorFname.classList.remove("show");
//   fName.style.borderColor = "var(--dark8)";
//   labelFname.style.color = "var(--dark8)";
// })

fName.addEventListener("input", () => {
  if (fName.value.length < 3) {
    console.log("teste");

    msgErrorFname.classList.remove("hide");
    msgErrorFname.classList.add("show");
    fName.style.borderColor = "red";
    labelFname.style.color = "red";
    return
  }

  if (!fName.value) {
    msgErrorFname.classList.remove("hide");
    msgErrorFname.classList.add("show");
    fName.style.borderColor = "red";
    labelFname.style.color = "red";
    return
  }

  msgErrorFname.classList.add("hide");
  msgErrorFname.classList.remove("show");
  fName.style.borderColor = "var(--dark8)";
  labelFname.style.color = "var(--dark8)";


})