const posts = document.getElementById("post");
function getAPI(url){
    fetch(url)
    .then(res => res.json())
    .then(data => {

        data.forEach(obyekt => {
             const newli = document.createElement("li");


    newli.className = `w-[300px] bg-blue-500 p-4 rounded-lg`

    newli.innerHTML = 
    `
    <p class="text-red-700 text-[30px] font-bold text-center mb-[20px]"> ID: ${obyekt.id}</p>
    <h2 class="text--700 mb-[20px]">title: ${obyekt.title}</h2>
    <p>body: ${obyekt.body}</p>
    `


    posts.append(newli)
        });
    })
}

getAPI("https://jsonplaceholder.typicode.com/posts");