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