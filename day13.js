//1D
var arr=
[
    1, //0th
    2, //1st
    3, //2nd
]
//2D
var arr=
[
    //0th
    [
        1, //0th
        2, //1st
    ], 
    //1st
    [
        3, //0th
        4, //1st
    ],
    //2nd
    [
        5, //0th
        6, //1st
    ],
]
//3D array
var arr=
[
    //0th
    [
        [1,2], //0th
        [3,4], //1st
        [5,6], //2nd
    ],
    //1st
    [
        [13,14], //0th
        [15,16], //1st
        [17,18], //2nd
    ],
]
console.log(arr);
console.log(arr[0][1]);
 var a=[]
for(var i=0;i<1;i++)
{
    for(var j=0;j<3;j++)
    {
        for(var k=0;k<2;k++)
        {
            a.push(arr[i][j][k]);
        }
    }
}
console.log(a);
 var a=[]
for(var i=0;i<1;i++)
{
    for(var j=0;j<3;j++)
    {
       a.push(arr[i][j])
        console.log(arr[i][j]);
    }
}
console.log(a);