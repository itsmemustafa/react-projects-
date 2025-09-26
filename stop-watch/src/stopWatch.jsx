import React,{useState,useEffect} from "react";

function StopWatch()
{  const [time,setTime]=useState(0);
   const [isRunning,setisRunning]=useState(false);
     
   useEffect(()=>{
    console.log('c is rendered')
 if(isRunning)
 { const interval=setInterval(() => {
    setTime(t=>t+1);
 }, 1000);
 return ()=>{
    clearInterval(interval);
 }

 }



   },[isRunning])


   function handleStop()
   {setisRunning(false)}
   function handleStart()
   {setisRunning(true)}
   function handleReset()
   {setisRunning(false);
    setTime(0);
   }

  

   const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

return (
    <div className="stopwatch-container">
      <p className="time">{formatTime(time)}</p>
      <div className="buttons">
        <button className="btn start" onClick={handleStart} disabled={isRunning}>
          Start
        </button>
        <button className="btn stop" onClick={handleStop} disabled={!isRunning}>
          Stop
        </button>
        <button className="btn reset" onClick={handleReset}>
          Reset
        </button>
      </div>
    </div>);
}
export default StopWatch;