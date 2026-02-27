const posts = document.getElementById("post")

function getuser(url){
    fetch(url)
    .then(res => res.json())
    .then(data => {

        data.forEach(obyekt => {
             const newli = document.createElement("li");


    newli.className = `w-[300px] bg-sky-500 p-4 rounded-lg`

    newli.innerHTML = 
    `
    <h2 class="text-xl font-bold mb-2">${obyekt.name}</h2>

<p><strong>ID:</strong> ${obyekt.id}</p>
<p><strong>Username:</strong> ${obyekt.username}</p>
<p><strong>Email:</strong> ${obyekt.email}</p>
<p><strong>Phone:</strong> ${obyekt.phone}</p>
<p><strong>Website:</strong> ${obyekt.website}</p>

    <p>${obyekt.address.street}</p>
    <p>${obyekt.address.suite}</p>
    <p>${obyekt.address.city}</p>
    <p>${obyekt.address.zipcode}</p>



    <p>Lat: ${obyekt.address.geo.lat}</p>
    <p>Lng: ${obyekt.address.geo.lng}</p>



    <p><strong>Name:</strong> ${obyekt.company.name}</p>
    <p><strong>CatchPhrase:</strong> ${obyekt.company.catchPhrase}</p>
    <p><strong>BS:</strong> ${obyekt.company.bs}</p>

    
    `


    posts.append(newli)
        });
    })
}


getuser("https://jsonplaceholder.typicode.com/users");