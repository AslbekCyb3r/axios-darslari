let data = document.getElementById('data')


axios.get('https://jsonplaceholder.typicode.com/comments')

    .then(res => {
        console.log('malumotingiz tuggri');
        console.log(res.data);
        data.innerHTML = ''
        res.data.forEach(items => {
            data.innerHTML += `
        
                <tr class="bg-gray-200 text-gray-700">
                    <th class="border px-4 py-2">${items.postId}</th>
                    <th class="border px-4 py-2">${items.id}</th>
                    <th class="border px-4 py-2">${items.email}</th>
                    <th class="border px-4 py-2">${items.body}</th>
                </tr>
        
        `
        });



    })
    .catch(err => {
        console.log('malumotingiz xato');

    })