import { useContext } from "react";
import { ContextProviderData } from "../store/context-provider";

const ListComponent = () => {
    const list = useContext(ContextProviderData);
    // let list = [context.item];
    // let list = [props.list];

    return <>
        <h1>ListComponent {list.length}</h1>
        {list.map(item => <p>Items ={item}</p>)}
    </>

}

// const ListComponent = (props) => {
//     let list = [props.list];
//     return <>
//         {list.map(item => <p>{item}</p>)}
//     </>

// }

export default ListComponent;  