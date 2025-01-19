const inputslider = document.querySelector("[data-lengthSlider]");
const lengthDisplay = document.querySelector("[data-lengthNumber]");

const paswwordDisplay = document.querySelector("[data-passwordDisplay]");
const copyBtn = document.querySelector("[data-copy]");
const copyMsg = document.querySelector("[data-copyMsg]");
const upperCaseCheck = document.querySelector("#uppercase");
const lowerCaseCheck = document.querySelector("#lowercase");
const numberCheck = document.querySelector("#numbers");
const symbolCheck = document.querySelector("#symbols");
const indicator = document.querySelector("[dataindicator]");
const generateBtn = document.querySelector(".generateButton");
const allCheckBox = document.querySelectorAll("input[type=checkbox]");
const symbols = '~`!@#$%^&*()_-+={[}]|:;"<,>.?/';


let password = "";
let passwordLength = 10;
let checkCountor = 0;
handleslider();
//str strength color to grey
setindicator("#ccc");

//set passwordLength

function handleslider() {
    inputslider.value = passwordLength;

    lengthDisplay.innerText = passwordLength;
    const min = inputslider.min;
    const max = inputslider.max;

    inputslider.style.backgroundSize =
        ((passwordLength - min) * 100) / (max - min) + "%100%";
}

//color set
//shadow set

function setindicator(color) {
    indicator.style.backgroundColor = color;

    indicator.style.boxShadow = `0px 0px 12px 1px ${color} `;
}

//find the random integer between min abd max

function getRandomInteger(min, max) {

    return Math.floor(Math.random() * (max - min)) + min;
}

function generateRandomInteger() {
    return getRandomInteger(0, 9);
}

function generateLowerCase() {
    //a assci value 97 and z have ascii value 123
    return String.fromCharCode(getRandomInteger(97, 123));
}

function generateUpperCase() {
    //A assci value 65 and z have ascii value 91
    return String.fromCharCode(getRandomInteger(65, 91));
}


function generateSymbols() {
    //string len find in order to find max
    const randNum = getRandomInteger(0, symbols.length);

    return symbols[randNum];
}

//to calulate stength of password on basis of some rules
function calculateStrength() {
    let hasupper = false;
    let haslower = false;
    let hasNum = false;
    let hasSymbol = false;

    if (upperCaseCheck.checked) {
        hasupper = true;
    }
    if (lowerCaseCheck.checked) {
        haslower = true;
    }
    if (numberCheck.checked) {
        hasNum = true;
    }
    if (symbolCheck.checked) {
        hasSymbol = true;
    }

    if (hasupper && haslower && (hasNum || hasSymbol) && passwordLength >= 8) {
        setindicator("#0f0");
    } else if (
        (haslower || hasupper) &&
        (hasNum || hasSymbol) &&
        passwordLength >= 6
    ) {
        setindicator("#ff0");
    } else {
        setindicator("#f00");
    }
}



//write text method jo promise return krta haiclipboard
async function copyContent() {

    try {
        await navigator.clipboard.writeText(paswwordDisplay.value);
        copyMsg.innerText = "Copied";
    } catch (error) {
        copyMsg.innerText = "Failed";
    }

    copyMsg.classList.add("active");

    setTimeout(() => {
        copyMsg.classList.remove("active");
    }, 2000);
}

inputslider.addEventListener("input", (e) => {
    //update password length
    passwordLength = e.target.value;

    handleslider();
});

copyBtn.addEventListener("click", () => {
    if (paswwordDisplay.value) {
        copyContent();
    }
});

function handleCheckBoxChange() {
    checkCountor = 0;
    allCheckBox.forEach((checkbox) => {
        if (checkbox.checked) {
            checkCountor++;
        }
    });

    //special condition of password length< no of checkbocx count
    if (passwordLength < checkCountor) {
        passwordLength = checkCountor;
        handleslider();
    }
}

//to go and check how many checkboxes are checked
allCheckBox.forEach((checkbox) => {
    checkbox.addEventListener("change", handleCheckBoxChange);
});

//to genrate a shuffle paswword
function shufflePassword(array) {
    //Fisher Yates Method
    for (let i = array.length - 1; i > 0; i--) {
        //random J, find out using random function
        const j = Math.floor(Math.random() * (i + 1));
        //swap number at i index and j index
        const temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
    let str = "";
    array.forEach((el) => (str += el));
    return str;
}
//generate password
//if all boxes are unchecked then we cant show generate button

generateBtn.addEventListener("click", () => {
    if (checkCountor == 0) {
        return;
    }

    if (passwordLength < checkCountor) {
        passwordLength = checkCountor;
        handleslider();
    }

    //remove old password
    password = "";

    let funcArr = [];
    if (upperCaseCheck.checked) {
        funcArr.push(generateUpperCase);
    }
    if (lowerCaseCheck.checked) {
        funcArr.push(generateLowerCase);
    }
    if (numberCheck.checked) {
        funcArr.push(generateRandomInteger);
    }
    if (symbolCheck.checked) {
        funcArr.push(generateSymbols);
    }


    for (let i = 0; i < funcArr.length; i++) {
        password += funcArr[i]();
    }

    //remaining addition

    for (let i = 0; i < passwordLength - funcArr.length; i++) {
        let randIndex = getRandomInteger(0, funcArr.length);

        password += funcArr[randIndex]();
    }


    //shuffle 
    password = shufflePassword(Array.from(password));
    // console.log("Shuffling done");
    paswwordDisplay.value = password;
    // console.log("Ui addition done");
    calculateStrength();
});