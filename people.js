let data = document.getElementById('data')

axios.get("https://jsonplaceholder.typicode.com/posts")
    .then(res => {
     data.innerHTML=''

        res.data.forEach(item => {
            data.innerHTML += `
                <tr class="hover:bg-gray-100">
                    <td class="border px-4 py-2 text-center">${item.userId}</td>
                    <td class="border px-4 py-2 text-center">${item.id}</td>
                    <td class="border px-4 py-2">${item.title}</td>
                    <td class="border px-4 py-2">${item.body}</td>
                </tr>
            `
        })

        
    })
    .catch(err => {
        console.log("Xatolik bor", err)
    })
