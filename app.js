// // STEP 1:
// // var school = "GIC"

// // let year = 2025;
// // const maxScore = 100;

// // school = "WIS"
// // year = 2026
// // maxScore = 99

// // this causes error maxScore is a const value which we can change the value once we declared 



// // STEP : 2 
// function letterGrade(score) {
//     if (score <= 100 && score >= 90){
//         return "A"
//     } 
//     else if (score >= 80){
//         return "B"
//     }

//     else if (score >= 70){
//         return "C"
//     }


//     else if (score >= 60){
//         return "D"
//     }

//     else if(score >= 50){
//         return "E"
//     }

//     else {
//         return "F"
//     }

//   }



// let x = letterGrade(80)
// console.log(x)


// // switch case 


// function mood(emoji){
//     switch(emoji){
        
//         case ":)":
//             return "HAPPY"

//         case ":(":
//             return "SAD"


//         case ":|":
//             return "neutral"
//         default:
//             return "unknown"
//     }

// }


// let c = mood(":)")

// console.log(c)

// let ct = mood(":)adfe")
// console.log(ct)

// // step 3 Loop:

// n = 5; 
// let result_1 = 0;

// let result_2 = 0;
// let result_3 = 0;
// for(let i = 0; i <= n ; i++){
//     result_1 +=i;
// }


// var j =1;
// while( j <= n){
//     result_2 +=j;
//     j++;
// }

// console.log(result_1)

// console.log(result_2)

// const nums = [1,2,3,4,5]

// for(const num of nums){
//     result_3 +=num; 
// }
// console.log(result_3)
// //step 4: ARRAY
// const scores = [88, 95, 62];
// scores.push(74)
// scores.pop(0)

// for(const score of scores){
//     console.log(score)
// }
// console.log(Math.max(...scores))
// //step 5: Functions 

// function square1(num){
//     return num*num
// }

// const square2 = function(num){
//     return num*num
// }
// const square3 = (num) => num*num;

// let answer_1  = square1(2);
// let answer_2  = square2(2);
// let answer_3  = square3(2);

// console.log(answer_1)

// console.log(answer_2)
// console.log(answer_3)

// // step 6: Objects 

// const student = { name: "Dana", score: 84, passed : false};
// student.passed = student.score >=60;
// // TODO: add "passed" boolean (score >= 60)

// function describeStudent(s) {
//     return `${s.name} scored ${s.score} (${s.passed})`
// }

// console.log(describeStudent(student));


// # step 7 : DOM : selecting & updatng 

const output = document.getElementById("output");
// TODO: also get nameInput, scoreInput, addBtn, clearBtn, list, stats

const scoreInput= document.getElementById("scoreInput");
const addBtn = document.getElementById("addBtn");
const clearBtn= document.getElementById("clearBtn");
const list= document.getElementById("list");
const stats= document.getElementById("stats");
const nameInput = document.getElementById("nameInput")
const mean = document.getElementById("mean")

output.textContent = "Ready to practice DOM!";
// step 8  : DOM : events , creating element , rendering (Mini App)

const state = { students: [] }; // { name: string, score: number }


function computeAverage(arr){
    if(arr.length >0){
        let arrayTotal = 0;
        let cont = 0;
       for(const student of arr) {
        arrayTotal += student.score;
        cont += 1;
       }

        return arrayTotal/cont;
    } else {
        return 0;
    }
}

function renderList(){
    list.innerHTML = ""
    
    for(let student of state.students){
        const li = document.createElement("li")
        li.textContent = `${student.name} ~ ${student.score} ~ ${student.grade}` 
        list.appendChild(li)
    }
    average = computeAverage(state.students)
    mean.textContent = average;
}

addBtn.addEventListener("click", function(){
    const name = nameInput.value;
    const score = Number(scoreInput.value);

    let grade;
    if (score >= 90) grade = "A";
    else if (score >= 80) grade = "B";
    else if (score >= 70) grade = "C";
    else if (score >= 60) grade = "D";
    else if (score >= 50) grade = "E";
    else grade = "F";

    if(name !== ""){
        state.students.push({name, score, grade})
    }

    renderList();
 
})

clearBtn.addEventListener("click", function(){
    state.students = []
    renderList();
})

renderList();

// function computeAverage(arr){
//     if(arr.length >0){
//         let arrayTotal = 0;
//         let mean =0;
//         let cont = 0;
//        for(const ar of arr) {
//         arrayTotal += ar;
//         cont += 1;
//        }

//         mean = arrayTotal /cont;
//         return mean;
//     } else {
//         return 0;
//     }
// }

// mean = computeAverage(state.students)
// mean.value = mean;
// arr = []

// x = computeAverage(arr)
// console.log(x)

// renderList();

// function render() {
//     list.innerHTML = ""
//     const li = document.createElement("li")
//     li.textContent = `${state} `
//     li.textContent = "Data - 80"
//     list.appendChild(li)
//     // 2) For each student create <li> "Name — score"
//     //    - class: pass if score>=60 else fail
//     //    - add a small remove button to delete by index
//     // 3) Update stats: "Count: X | Avg: Y | Pass: P | Fail: F"
//   }