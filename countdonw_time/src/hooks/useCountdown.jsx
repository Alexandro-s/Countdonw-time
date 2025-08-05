import React, { useEffect } from "react";

import { useState } from "react";


const useCountdown = (date) => {
   
    // Manipular esses dados de tempo com o useStates 
    const [days, setDay] = useState(0);
    const [hours, setHours] = useState(0);
    const [minute, setMinute] = useState(0);
    const [second, setSecond] = useState(0);

// funcao de intervalo
const countdouwn= () => {
    
    // pega a data futura em milisegundos
    const countDate = new Date(date).getTime();

    // Pega a data atual em milisegundos 
    const now = new Date().getTime();

    // calcular o intervalo entre as datas 

    const interval =  countDate - now;

    // Pega os dias, horas, segundos 
    const second = 1000;
    const minute = second * 60;
    const hours = minute * 60;
    const days = hours * 24;

   const dayNumber = Math.floor(interval / days);
   const hoursNumber = Math.floor((interval % days) / hours);
   const minuteNumber = Math.floor((interval % hours) / minute);
   const secondNumber = Math.floor((interval % minute) / second);
   

   // set nas variaveis temporais 
   setDay(dayNumber);
   setHours(hoursNumber);
   setMinute(minuteNumber);
   setSecond(secondNumber);
}; 



useEffect(() => {
    countdouwn(); // chama ele a funcao imediatamente

    // Temporizador
    const intervalId = setInterval(countdouwn, 1000);

    return () => clearInterval(intervalId); // limpar o interval anterior 
}, [date]);

// Retornar o state em formade array
    return [days, hours, minute, second];
};

export default useCountdown;