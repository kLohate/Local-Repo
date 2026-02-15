function MainCont(list) {
    return (
        <>
        <h1>{list.name}</h1>
        {list.listItem.map(item => <li key={item}>{item}</li>)}
        </>
    );
}

export default MainCont;