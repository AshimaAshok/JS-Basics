function Palindromee(str)
{
    let len=str.length
    for(i=0;i<len/2;i++)
    {
        if(str[i]!=str[len-1-i])
        {
            console.log('Not a Palindrome.')
        }
        else
        {
            console.log('Palindrome')
        }
    }
}
console.log(Palindromee("madam"))