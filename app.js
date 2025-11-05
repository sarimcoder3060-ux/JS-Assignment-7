//Chapter 17-20

//Question1:
let firstName = "Muhammad"
let lastName = "Sarim"
let fulName = firstName + " " + lastName
console.log("Hello ",fulName)

//Question2:
let favMobile = prompt("Fav mobile?")
console.log(favMobile.length)

//Question3:
let word = "pakistani"
console.log(word.indexOf("n"))

//Question4:
let lafz = "Hello World"
console.log(lafz.lastIndexOf("l"))

//Question5:
let pak = "pakistani"
console.log(pak[3])

//Question7:
let city1 = "hyderabad"
let sec = city1.slice(5)
console.log(city1)
console.log("islam"+sec)

//Question8:
var message = "Ali and Sami are best friends. They play cricket and football together.";

//Question10:
let userInput = "peanut"
console.log(userInput.toUpperCase())

//Question11:
let useInput = "javasript"
let first = useInput[0].toUpperCase()
let rem = useInput.slice(1)
console.log(first+rem)

//Question13:
let userName = "dkojkd!l"
for (let i = 0; i < userName.length; i++){
    if (userName[i] == userName){
        
    }
}

//Question14:
let flag = false;
let A = ["cake","apple pie","cookie","chips","patties"]
let userItem = prompt("Enter item")
let lowCase = userItem.toLowerCase()
for (let i = 0; i < A.length; i++) {
    if (lowCase == A[i]) {
        console.log(userItem,"is available at index",i,"in our bakery")
        flag = true
    }
}
if (flag == false) {
    console.log(userItem," is not available")
}

//Question17:
let use = "pakistan"
let lastA = use[use.length - 1]
console.log(lastA)