//Homework 1
//Name: Lejla Lukacevic
//Date: 1/31/26
//part one of homework 1
console.log("part 1 of homework 1");
//array of numbers that gets sum,average,min and max
const arr_of_numbers = [10, 5, 8, 12, 3, 7, 15, 2, 9, 6];
//function to get the total numbers in the array
function sum(arr){
    //decalre and intialized total to 0
    let total=0;
    //for loop to go throught the array
    for(const n of arr){
        //adds the numbers to the total
        total+=n;

    }
    //returns the total
    return total;
}
//function to get the average (mean) of the array
function average(arr){
    //returns the sum of the array divided by the length of the array
    return sum(arr)/arr.length;
}
//function to get the min of the array
function min(arr){
    //declare and intialized m to the first element of the array
    let m=arr[0];
    //for loop to go throught the array
    for(const n of arr){
        //if n is less than m, then m is equal to n
        if(n<m){
            m=n;
        }
    }
    //returns the min (aka m)
    return m;
}
//function to get the max of the array
function max(arr){
    //declare and intialized m to the first element of the array
    let m=arr[0];
    //for loop to go throught the array
    for(const n of arr){

        if(n>m){
            m=n;
        }
    }
    //returns the max (aka m)
    return m;
}
//prints out the results of the sum, average, min, and the max
console.log(sum(arr_of_numbers));
console.log(average(arr_of_numbers));
console.log(min(arr_of_numbers));
console.log(max(arr_of_numbers));
//part 2 of homework 1
console.log("part 2 of homework 1");
//declared and initialized word as hello
let word="hello";
//function cpaitalizes the first letter in the word
function capitalize(str){
    //if statement checks the length of the word
    if(str.length==0){
        return str;
    }
    //uppercases the string
    return str[0].toUpperCase()+str.slice(1);
}
//function reverse reverse the word hello
function reverse(str){
    //if statement checks the length of the word
    if(str.length==0){
        return str;
    }
    //returns the word by spilting the string and reverses the word
    return str.split('').reverse().join('');
}
//function countvowels counts the vowels in the word
function countVowels(str){
    //delares and intilaized count by 0
    let count=0;
    //makes vowls immutable 
    const vowels="aeiouAEIOU";
    //for loop
    for(const char of str){
        //if theirs a vowel in the word it will increment count by 1
        if(vowels.includes(char)){
            count++;
        }
    }
    //returns count
    return count;
}
//prints out the results of the capitalize, reverse, and countVowels
console.log(capitalize(word));
console.log(reverse(word));
console.log(countVowels(word));
//part 3 of homework 1
console.log("part 3 of homework 1");
//creates a const object
const student={
    //properties: name,age,and grades
    name:"Lejla",
    age:20,
    grades:[85, 92, 78, 90, 88],
    //function getAverage gets the average grades
    getAverage:function(){
        //declare and initialzed total by 0
        let total=0;
        //for loop
        for(const grade of this.grades){
            //if the for loop statement is correct then total will be added by grade
            total+=grade;
        }
        //returns the average by getting the total and divding the grades array length (which is 5)
        return total/this.grades.length;
    },
    //isHonorRoll checks if the student is in the honor roll
    isHonorRoll:function(){
        //returns the average and if it's greater than 85 then it would be true
        //else it's false
        return this.getAverage()>85;
    }
};
//prints out the name,age,average grade,and if the student is in the honor roll
console.log("Name:", student.name);
console.log("Age:",student.age);
console.log("Average:",student.getAverage());
console.log("Are You In The Honors Roll:",student.isHonorRoll());
