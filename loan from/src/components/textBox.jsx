function TextBox({label,value,func})
{
    return (
  <>
  <label>{label}</label>
  <input type="text" value={value} onChange={func} />
  <br></br>
  </>
    );
 


}
export default TextBox;