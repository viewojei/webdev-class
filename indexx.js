let success = false
const myPromise = new Promise((resolve, reject) => {
    if (success) {
        resolve("Database connected!")
    } else {
        reject("Connection failed!")
    }
})
myPromise.then((result) => 
    console.log(result)
)
.catch((error) => 
    console.error(error)
)

async function getItem() {
    try { const response = await fetch("https://jsonplaceholder.typicode.com/posts/1")
        const data = await response.json()
        console.log(data.items)
        const items = data.items
        items.map((item,index)=> console.log(item.name))
    } catch (err) {
        console.error(err)
    }
}

