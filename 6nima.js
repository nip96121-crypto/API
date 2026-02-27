const posts = document.getElementById("post")
function getcoment(url){
    fetch(url)
    .then(res => res.json())
    .then(data => {

        data.forEach(obyekt => {
             const newli = document.createElement("li");


    newli.className = `w-[300px] bg-red-500 p-4 rounded-lg`

    newli.innerHTML = 
    `
    <p class="text-green-600 text-[30px] font-bold text-center mb-[20px]"> ID: ${obyekt.id}</p>
    <h2 class="text--700 mb-[20px]">name: ${obyekt.name}</h2>
    <p>body: ${obyekt.body}</p>
    `


    posts.append(newli)
        });
    })
}

getcoment("https://jsonplaceholder.typicode.com/comments");