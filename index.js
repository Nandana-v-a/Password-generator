let inputSlider = document.getElementById('inputSlider');
let sliderValue = document.getElementById('sliderValue')
let passBox = document.getElementById("passBox");
let lowercase = document.getElementById("lowercase");
let uppercase = document.getElementById("uppercase");
let numbers = document.getElementById("number");
let symbols = document.getElementById("special");
let genBtn = document.getElementById("genBtn");
let copyIcon = document.getElementById("copyBtn");

//showing input slider value
sliderValue.innerHTML = inputSlider.value;
inputSlider.addEventListener('input',()=>{
    sliderValue.innerHTML = inputSlider.value;
})
genBtn.addEventListener('click', ()=>{
    passBox.value= generatePassword();
    genBtn.innerText="Password Generated";
    genBtn.style.backgroundColor="#006400FF";
    setTimeout(()=>{
        genBtn.innerText="Generate Password";
        genBtn.style.backgroundColor="#2c619e";
    },3000)
});
let lowerChars = "abcdefghijklmnopqrstuvwxyz"
let upperChars = "ABCDEFGHIGKLMNOPQRSTUVWXYZ"
let allNumbers = "0123456789"
let allSymbols = "~!@#$%^&*"

function generatePassword() {
    let genPassword = ""
    let allChars = ""

    allChars += lowercase.checked? lowerChars : "";
    allChars += uppercase.checked?upperChars : "";
    allChars += symbols.checked? allSymbols : "";
    allChars += numbers.checked? allNumbers : "";

    if (allChars === "" || allChars.length === 0) {
        return genPassword;
    }

    let i = 1;
    while (i <= inputSlider.value) {
        genPassword += allChars.charAt(Math.floor(Math.random() * allChars.length));
        i++;

    }

    return genPassword;


}

copyIcon.addEventListener('click', ()=>{
    if(passBox.value !== "" ||passBox.value.length >= 0){
        navigator.clipboard.writeText(passBox.value);
        copyIcon.innerText="check"
        copyIcon.title="password Copied"
        copyIcon.style.color="#006400FF"
        setTimeout(()=>{
            copyIcon.innerText="content_copy"
            copyIcon.title=""
            copyIcon.style.color="#e11818"
        },3000)
    }
})
