const FormDataCom = ([dataList]) => {
    let list = dataList;
    <>
        {
            list.length === 0 && <h1>List is Empty</h1>
        }
        {list.length > 0 && list.map(item => <p>{item}</p>)}
    </>
}

export default FormDataCom;