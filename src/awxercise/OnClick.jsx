// function ClickExample() {
//   const handleClick = () => {
//     alert('Button was clicked!');
//   };

//   return (<button onClick={handleClick}>Click Me</button>
// )}
// export default ClickExample;

function ClickExample(){
    const handleClick=()=>{
        alert(" Button clickked Now!")
    }
    return(
        <>
        <button onClick={handleClick}>Click ME</button>
        </>
    )
}
 export default ClickExample
