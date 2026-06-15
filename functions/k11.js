function duplicate(arr)
{
    let result=[]
    for(i=0;i<arr.length;i++)
    {
if (!result.includes(arr[i])) {
            result.push(arr[i]);
        }
    }

    return result;
}

console.log(duplicate([1, 2, 2, 3, 4, 4, 5]));
    
