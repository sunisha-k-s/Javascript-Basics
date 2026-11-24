//Exception
//it is an error that occurs at runtime due to an illegal operation 
//----->>Try    check the code
//----->>catch  will handle the error
//----->> throw custom msgs
// ----->>finally finaly block code will be run... never mind the try catch block
function verify(){
    let num = document.getElementById('num');
    let errmsg=document.getElementById('errmsg');

    try{
        let x=num.value;
        if(x<5) throw 'Number is too low'
        if(x>10) throw 'Number is too high'
    }catch (error){
       // console.log(`The error is ${error}`);
        errmsg.textContent=`The error is ${error}`;
    }

}