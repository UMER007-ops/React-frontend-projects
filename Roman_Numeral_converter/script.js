const convertButton = document.getElementById("convert-btn")
const numberInput = document.getElementById("number")
const result = document.getElementById("output")

const Numerals = [
  { value: 1000, numeral: "M" },
  { value: 900, numeral: "CM" },
  { value: 500, numeral: "D" },
  { value: 400, numeral: "CD" },
  { value: 100, numeral: "C" },
  { value: 90, numeral: "XC" },
  { value: 50, numeral: "L" },
  { value: 40, numeral: "XL" },
  { value: 10, numeral: "X" },
  { value: 9, numeral: "IX" },
  { value: 5, numeral: "V" },
  { value: 4, numeral: "IV" },
  { value: 1, numeral: "I" }
];

let numeralConverter = (num) => {
  let arabicNumerals = "";
  let i;
  for (i=0;i<Numerals.length;i++){
    let {value, numeral} = Numerals[i];
    while(num>=value ){
      arabicNumerals += numeral;
      num-=value;
    }
  }
  return arabicNumerals;
}



convertButton.addEventListener("click", () => {
  let inputNum = numberInput.value;
  if(inputNum===""){
    result.textContent = "Please enter a valid number";
    // Show the div
    result.style.display = "flex";

    // Center text horizontally & vertically
    result.style.justifyContent = "center"; 
    result.style.alignItems = "center";

    // Optional: bigger font for clarity
    result.style.fontSize = "1.5em";
    result.style.color = "#850000";
    result.style.border = "2px solid #850000";
    result.style.height = "2em"
    result.style.width = "16.8em"
    result.style.backgroundColor = "#FFADAD"
  }
  else if(inputNum>3999){
    result.textContent = "Please enter a number less than or equal to 3999";
    // Show the div
    result.style.display = "flex";

    // Center text horizontally & vertically
    result.style.justifyContent = "center"; 
    result.style.alignItems = "center";
    result.style.height = "3em";
  }
  else if(inputNum<1){
    result.textContent = "Please enter a number greater than or equal to 1";
    // Show the div
    result.style.display = "flex";

    // Center text horizontally & vertically
    result.style.justifyContent = "center"; 
    result.style.alignItems = "center";
    result.style.height = "3em";
  }
  else{
    // Show the div
    result.style.display = "flex";

    // Center text horizontally & vertically
    result.style.justifyContent = "center"; 
    result.style.alignItems = "center";
    result.style.border = "2px solid #F5F6F7"
    result.style.backgroundColor = "#3B3B4F";
    result.style.color = "#ffff";
    result.style.height = "2.5em";

    // Numeral converter function call
    result.textContent = numeralConverter(inputNum);
  }
})


