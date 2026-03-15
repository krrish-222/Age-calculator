const inputage=document.getElementById(`inputage`);
const display=document.querySelector(`h3`);
const calculatebutton=document.getElementById(`calculatebutton`);

calculatebutton.addEventListener(`click`,calculateage);
function calculateage(){
    if(inputage.value===``) return;
    const today = new Date();
    const birthdate = new Date(inputage.value);
    
    let years = today.getFullYear() - birthdate.getFullYear();
    let months = today.getMonth() - birthdate.getMonth();
    let days = today.getDate() - birthdate.getDate();
    if(birthdate>today){
        alert(`invalid DOB`)
        return;
    }

    if(days<0){
        const lastMonthDays = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
        days += lastMonthDays;
        months--;
    }
    if(months<0){
        years--;
        months+=12;
    }
    display.textContent = `You are ${years} years, ${months} months and ${days} days old`;
}
