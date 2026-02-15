import Button from "./component/Button";
import Heading from "./component/Heading";
import ListCom from "./component/ListCom";
import Calculator from "./component/Calculator";
import InputHandle from "./component/InputHandle";
import ListComponent from "./component/ListComponent";
import { use, useReducer, useRef, useState } from "react";
import FormDataCom from "./component/FormDataCom";
import { ContextProviderData } from "./store/context-provider";


const HandleItemInputes = (initialState, action) => {

  let finalState = initialState;
  if (action.type === "ADD") {
    finalState = [...finalState, action.payload.item1, action.payload.item2];
    console.log("Item ADD");
  } else {
    finalState = initialState.filter(item => item!=action.payload.item1 || item!=action.payload.item2);
    console.log("Item remove");
  }

  return finalState;
}

function App() {

  const [item, setItem] = useState([]);
  const [val, setVal] = useState("");
  const nameRef = useRef();

  const nameDataRef = useRef();
  const dateRef = useRef();

  const [useItms, setUseItems] = useReducer(HandleItemInputes, [])

  let tem = "";

  function addItem() {
    item.push(val)
    setItem(item);
    console.log("Total Items = ", item)
  }

  function handleInput(event) {
    tem = event.target.value;
    setVal(tem)
    console.log(tem)
  }

  function submitChanges(event) {
    event.preventDefault();
    console.log("Value = ", nameRef.current.value)
  }

  function saveFormData(event) {
    event.preventDefault();
    // console.log(nameDataRef.current.value, dateRef.current.value)
    // setItem([...item, nameDataRef.current.value, dateRef.current.value])
    const data = {
      type: "ADD",
      payload: {
        item1: nameDataRef.current.value,
        item2: dateRef.current.value
      }
    };
    setUseItems(data);
  }

  function deleteSaveFormData(event) {
    console.log("Req. for deletions")
     const data = {
      type: "remove",
      payload: {
        item1: nameDataRef.current.value,
        item2: dateRef.current.value
      }
    };
     setUseItems(data);
  }

  return (
    <>
      <ContextProviderData.Provider value={useItms}>
        <Heading />
        <InputHandle handleInput={handleInput} />
        <Button add={addItem} />
        <h1>{val}</h1>
        {/* {item.map(i => <p>{i}</p>)} */}
        <ListComponent />
        <div>
          <form onSubmit={submitChanges}>
            <input type="text" ref={nameRef} placeholder="Enter any Input" />
            <button>Enter</button>
          </form>
        </div>

        <div>
          <h1>Enter The Inputes</h1>
          <form onSubmit={saveFormData}>
            <input type="text" ref={nameDataRef} placeholder="Enter the name" />
            <input type="date" ref={dateRef} placeholder="Enter the Date" />
            <button>Submit</button>
          </form>
           <button onSubmit={deleteSaveFormData}>remove</button>
          {/* <FormDataCom dataList={dataList}/> */}
        </div>
      </ContextProviderData.Provider>
    </>
  );
}

export default App;