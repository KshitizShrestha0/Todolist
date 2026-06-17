

export const setData = (element) =>{
    localStorage.setItem("todo", JSON.stringify(element));
}

export const getData = ()=>{
    const data = localStorage.getItem("todo");
    return data ? JSON.parse(data) : [];
}
