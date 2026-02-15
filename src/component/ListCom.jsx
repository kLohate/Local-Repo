import MainCont from "./MainCont";

function ListCom() {

    let list = ["kartik", "Rozy", "and", "our", "children"];
    let name = "kartik Lohate";
    let visible = true;

    return <>
        <h1>List</h1>
        <MainCont listItem = {list} name={name}></MainCont>
        {visible && <h1>Hello Dear</h1>}
    </>

}

export default ListCom;