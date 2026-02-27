
const posts = document.getElementById("post")

function getphotos(url){
    fetch(url)
    .then(res => res.json())
    .then(data => {

        data.forEach(obyekt => {
             const newli = document.createElement("li");


    newli.className = `w-[300px] bg-black p-4 rounded-lg text-white`

    newli.innerHTML = 
    `
    <p class="text-red-700 text-[30px] font-bold text-center mb-[20px]"> ID: ${obyekt.id}</p>
    <h2 class="text--700 mb-[20px]">name: ${obyekt.title}</h2>
    <h2> url : ${obyekt.url}</h2>
    `


    posts.append(newli)
        });
    })
}

getphotos("https://jsonplaceholder.typicode.com/photos");