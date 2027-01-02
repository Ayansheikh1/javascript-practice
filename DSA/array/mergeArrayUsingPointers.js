// First sorted array
let arr1 = [1,2, 3, 4, 8];

// Second sorted array
let arr2 = [5, 6, 7, 9];

let merge = new Array(arr1.length+arr2.length);


let i = 0;
let j = 0;
let k = 0;

while(i<arr1.length && j<arr2.length){
    if(arr1[i]<arr2[j]){
        merge[k] = arr1[i];
        k++;
        i++;
    }else{
        merge[k] = arr2[j];
        k++;
        j++;
    }
}

while(i<arr1.length){
    merge[k] = arr1[i];
    k++;
    i++;
}


while(j<arr2.length){
    merge[k] = arr2[j];
    k++;
    j++;
}

console.log(merge)