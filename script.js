window.onload = function() {
    const button=document.querySelector('#btn');
    button.addEventListener('click', calculatebmi) 


    }
function calculatebmi() {
    const height= document.querySelector('#height').value;
    const weight= document.querySelector('#weight').value;

    if(height==="" || weight===""|| height<=0 || weight<=0||isNaN(height)||isNaN(weight)){ 
        // alert("Please fill in all fields");
        result.innerHTML="Please fill in all fields";
        result.style.color="red";
        return;
    }
    const bmi= (weight/((height*height)/10000)).toFixed(2);
    if(bmi<18.5){
        result.innerHTML=`Your BMI is ${bmi}, you are underweight`;
        result.style.color="blue";
    }
    else if(bmi>=18.5 && bmi<24.9){
        result.innerHTML=`Your BMI is ${bmi}, you are normal weight`;
        result.style.color="brown";
    }
    else if(bmi>=25 && bmi<29.9){
        result.innerHTML=`Your BMI is ${bmi}, you are overweight`;
        result.style.color="orange";
    }
    else{
        result.innerHTML=`Your BMI is ${bmi}, you are obese`;
        result.style.color="levender";
    }


}

