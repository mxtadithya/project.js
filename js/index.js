async function getproducts() {
    const res = await fetch('https://dummyjson.com/products')
    const{products}=await res.json()
    let str='';
    products.forEach((product) => {
        str+=`
        <a href='./pages/product.html?id=${product.id}' class="product">
        <h2>${product.title}</h2>
        <img src="${product.thumbnail}"alt="">
        <p>${product.description}</p>
        <h3>${product.price}</h3>
        </a>        
        `
    })
    document.getElementById('products').innerHTML=str

    
}
getproducts();