// for(i=100; i>=1; i--){
//     // console.log(i);
//     if(i>=1){
//         display.innerHTML += `<p>${i-1} bottles of beer on the wall,${i-1} bottles of beer </p> <p>Take one down and pass it around,${i-2} bottles of beer on the wall</p>`;
//     }
//     else if(i = 1 ){
//         display.innerHTML += `no more bottles of beer on the wall, no more bottles of beer<p>Take one down and pass it around, no more bottles of beer on the wall.</p>`
//     }
//     else{
//         display.innerHTML = 'No more bottles of berr on the wall,no more bottles of beer.Go to the store and buy some more, 99 bottles of beer on the wall.'
//     }
    
// }

// for(i=5; i>=1; i--){
//     console.log(i);
    
// }


for(i=99; i>=0; i--){
    if(i<=99 && i>=2){
        display.innerHTML += `<p>${i} bottles of beer on the wall,${i} bottles of beer </p><p>Take one down and pass it around,${i-1} bottles of beer on the wall</p>`
    }else if (i==1){
        display.innerHTML += `${i} bottles of beer on the wall,${i} bottles of beer<p>Take one down and pass it around, no more bottles of beer on the wall.</p>`
    }else {
        display.innerHTML += `no more bottles of beer on the wall, no more bottles of beer<p>Take one down and pass it around, no more bottles of beer on the wall.</p>`
    }
}