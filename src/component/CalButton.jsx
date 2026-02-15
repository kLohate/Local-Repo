const CalButtons = () => {

    let buttonList = ["C", "1", "2", "+", "3", "5", "6", "*", "7", "8", "/", "=", "9", "0", "."];

    return(
        <>
        {buttonList.map(button => <button>{button}</button>)}
        </>
    )

}
export default CalButtons;