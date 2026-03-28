let a = Math.floor(Math.random()*100)+1;
let i=0;

function deviner(){
    let x = document.getElementById("z").value;
    i++;
    if(x > 100 || x < 0 ){
        alert('3awed da5al nbr bin 1 et 100')        
    }else if( x > a ){
        alert('n9aaaaaaaaaaaaaas 🔽')
    } else if(x < a){
        alert('ziiiiiiiiiiid 🔼')        
    }
    else{
        alert(`nadi, jebtih f ${i} mo7awalat`)
    }
}