const imgBox = document.querySelector(".img-box");
const qrImg = document.getElementById("qrImg");
const qrText = document.getElementById("qrText");
const btnElm = document.getElementById("btn");

const URL = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=";

function genarateQR() {
  if (qrText.value.length > 0) {
    qrImg.src = URL + qrText.value;
    imgBox.classList.add("show-img");
  } else {
    qrText.classList.add("error");

    setTimeout(() => {
        qrText.classList.remove("error");
    }, 1000);
  }
  console.log(error);
  
}

btnElm.addEventListener("click", genarateQR);
