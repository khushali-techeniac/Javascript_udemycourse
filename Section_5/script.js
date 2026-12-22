/* 

function calcAge1(birthYear){
    return 2037 - birthYear;
}

const age1= calcAge1(1991);
console.log(age);

const calcAge2 = function(birthYear) {
    return 2037 - birthYear;
}

const age2 = calcAge2(1991);

console.log(age1,age2);

*/


//  "use strict";

// const temperature = [3, -2, -6, -1, 'error', 9, 13, 17, 15, 14, 9, 5];

// const calcTempAmplitude = function (temps) {
//     let max = temps[0];
//     let min = temps[0];

//     for (let i = 0; i < temps.length; i++) {
//         const curTemp = temps[i];

//         if (typeof curTemp !== 'number') continue;

//         if (curTemp > max) max = curTemp;
//         if (curTemp < min) min = curTemp;
//     }

//     console.log(max, min);
//     return max - min;
// };

// const amplitude = calcTempAmplitude(temperature);
// console.log(amplitude);

// // merging 2 arrays 

// const array1= ['a', 'b', 'c'];
// const array2= ['d', 'e' , 'f'];
// const array3= array1.concat(array2);

// const measureKelvin = function() {
//     const measurement = {
//         type: 'temp',
//         unit: 'celsius',
//         value: value(prompt('Degrees celsius')),

//     };

//     //console.log(measurement);
//     console.table(measurement);

//     const kelvin = measurement.value + 273;
//     return kelvin;
// };

// console.log(measureKelvin());


//CHALLANGE 

const data1 = [17,21,23];
const data2 = [12, 5,-5, 0, 4];

console.log(`...${data1[0]} C ...${data1[1]} C ... ${data1[2]} C`);

const printForecast = function (arr) {
    let str = '';
    for (let i=0 ; i< arr.length; i++){
        str = str + `${arr[i]}ºC in ${i + 1} days ... `;
    }
    console.log(str);
};
printForecast(data1);
