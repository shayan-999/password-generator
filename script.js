let passBox = document.querySelector("#password");
let lenSlider = document.querySelector("#length");
let lenValue = document.querySelector("#lengthValue");
let upper = document.querySelector("#upper");
let lower = document.querySelector("#lower");
let number = document.querySelector("#number");
let special = document.querySelector("#special");
let generate = document.querySelector("#generate");

let upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lowerCase = "abcdefghijklmnopqrstuvwxyz";

let numbers = "0123456789";

let specialChar = "!@#$%^&*()_+-={}[]<>?/";

lenSlider.addEventListener("input", function(){
     lenValue.innerHTML = lenSlider.value;
});

generate.addEventListener("click", function(){

    let allChar = "";
    let password = "";

    if(upper.checked){
      allChar += upperCase;
    }

    if(lower.checked){
      allChar += lowerCase;
    }

    if(number.checked){
      allChar += numbers;
    }

    if(special.checked){
     allChar += specialChar;
    }

    if(allChar == ""){
     alert("Please select at least one option.");
     return;
 }

    for(let i = 0; i < lenSlider.value; i++){
    let random = Math.floor(Math.random() * allChar.length);
     password += allChar[random];

    }
    passBox.value = password;

});

passBox.addEventListener("click", function(){
      if(passBox.value == ""){
     return;

    }

    navigator.clipboard.writeText(passBox.value);
    alert("Password Copied");

});

generate.click();