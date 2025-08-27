const name = document.getElementById('name').value
const description = document.getElementById('description').value
const number = document.getElementById('price').value
const image = document.getElementById('image').value
const category = document.getElementById('category').value
const product = document.getElementById('available_quantity').value

function handleSubmit(e){
    e.preventDefault()
    const products = {
        name,
        description,
        number,
        image,
        category,
        product
    }
    console.log(products)
}

