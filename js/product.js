const searchParams = new URLSearchParams(window.location.search)
const id = (searchParams.get('id'));
async function fetchProduct() {
    const res = await fetch(`https://dummyjson.com/products/${id}`)
    const product = await res.json()
    document.getElementById('p-container').innerHTML=`
    <div class="left">
    <img src="${product.images[0]}" alt="" id='main-img' class="product-image">
    <div class="pimages" id="pimages">
    </div>
    </div>
    <div class="right">
    <h1 class="title">${product.title}</h1>
    <p>${product.description}</p>
    <h2>${product.price}</h2>
    </div>
    `
    let pimages='';
    product.images?.forEach((image) => {
        pimages+=`<img src="${image}" alt="" class="psimage" onmouseover="handleImageChange('${image}')">`    
    });
    document.getElementById('pimages').innerHTML=pimages
}
fetchProduct()

function handleImageChange(img){
    console.log(img);

    document.getElementById('main-img').src=img
}