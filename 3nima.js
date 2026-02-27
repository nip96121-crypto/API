const posts = document.getElementById("post")
function getalbums(url){

    fetch(url)
    .then(res => res.json())
    .then(data => {

        data.forEach(obyekt => {
             const newli = document.createElement("li");


    newli.className = `w-[300px] bg-green-500 p-4 rounded-lg`

    newli.innerHTML = 
    `
    <p class="text-red-700 text-[30px] font-bold text-center mb-[20px]"> ID: ${obyekt.id}</p>
    <h2 class="text--700 mb-[20px]">name: ${obyekt.title}</h2>
    `


    posts.append(newli)
        });
    })
}



getalbums("https://jsonplaceholder.typicode.com/albums");

