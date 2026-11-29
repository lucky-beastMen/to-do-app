const arr = [1, 2];
for(let i = 0; i < arr.length; i++){
    if(arr[i] == 2){
        console.log('found')
        break;
    }else{
        continue;
    }
}
