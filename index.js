async function getData() {
    try {
        let res = await fetch("https://fakestoreapi.com/products")
        if(!res.ok) {
            throw new Error("Something Error");
        }
        let data = await res.json()
        fetchData(data)
    } catch (error) {
        console.log(error.message);
    }
}

function fetchData(data) {
    let div = document.getElementById("ID");
    data.forEach(ele => {
        let p = document.createElement("p")
        p.innerHTML = `<image src = ${ele.image}> 
        <p><b>Name : </b> ${ele.title}</p> 
        <p><b>Role : </b> ${ele.price}</p>`
        div.appendChild(p)
    });
}
getData()