import { useState } from "react";

function PopUp({formInfo,SetpopUpshow})
{  let popUpMessage,color;
   
    if (formInfo.phoneNumber.length < 10 || formInfo.phoneNumber.length > 12) {
        popUpMessage = "Phone number is not valid";
        color = "red";
      } else if (formInfo.age < 18 || formInfo.age > 60) {
        popUpMessage = "This age is not valid";
        color = "red";
      } else {
        popUpMessage = "Form info is submitted!";
        color = "green";
      }
    
      return (
        <div onClick={()=>SetpopUpshow(false)}
          className="popup"
          style={{
            backgroundColor: "white",
            border: `2px solid ${color}`,
            padding: "20px",
            width: "300px",
            textAlign: "center",
            borderRadius: "10px",
            boxShadow: "0px 0px 10px rgba(0,0,0,0.2)",
            cursor: "pointer",
            margin: "20px auto",
          }}
        >
          <p style={{ color: color, fontWeight: "bold", fontSize: "18px" }}>
            {popUpMessage}
          </p>
        </div>
      );
    }
    
    export default PopUp;