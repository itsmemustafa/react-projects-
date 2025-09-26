import React, { useState } from "react";

import TextBox from "./components/textBox";
import PopUp from "./submitState";
function Form() {

const [formInfo,SetFormInfo]=useState(
  {name : '',
    phoneNumber:'',
    age:18,
    isEmployee:false,
    salary:''
  }
)

const [popUpShow,setpopUpShow]=useState(false);

function handleSubmit(e)
{e.preventDefault();
  setpopUpShow(true);
}

  // نتحقق: هل كل الحقول مليانة؟
  const isFormFilled = formInfo.name&&formInfo.phoneNumber&&formInfo.age&&formInfo.isEmployee&&formInfo.salary;



  function  handelNameChange(e)
  {
    SetFormInfo({...formInfo,name:e.target.value})
  }
    
    
  function  handelphoneNumberChange(e)
  {
    SetFormInfo({...formInfo,phoneNumber:e.target.value})
  }
  function  handelAGEChange(e)
  {
    SetFormInfo({...formInfo,age:e.target.value})
  }
    
  function  handelisEmployeeChange(e)
  {
    SetFormInfo({...formInfo,isEmployee:e.target.checked})
  }
    
  function  handelSalaryChange(e)
  {
    SetFormInfo({...formInfo,salary:e.target.value})
  }


  


  // Function to close the popup
  function closePopup() {
    setShowPopup(false);
  }

  if(!popUpShow)
  {
  return (
     
    <form onSubmit={handleSubmit} >
       <h2>Requesting a loan</h2>
      
      <TextBox label={'Name'} value={formInfo.name} func={handelNameChange}></TextBox>
      <TextBox label={'Phone number'} value={formInfo.phoneNumber} func={handelphoneNumberChange}></TextBox>
      
      <label>Age</label>
      <input type="number"  value={formInfo.age} onChange={handelAGEChange}/>
      <br></br>

      <label>are you an employee ?</label>
      <input type="checkBox" checked={formInfo.isEmployee} onChange={handelisEmployeeChange} /><br></br>


      <label htmlFor="" >Salary</label>
      <select   value={formInfo.salary} onChange={handelSalaryChange}>
        <option value="10000">less than 500</option>
        <option value="20000">between 500 to 2000</option>
        <option value="30000">more than 2000</option>
      </select>

        <br></br>
        
        <input type="Submit" disabled={!isFormFilled} />


    </form>
  );
}
else{ return (<PopUp formInfo={formInfo} SetpopUpshow={setpopUpShow}></PopUp>)}}
export default Form;
