let data = document.getElementById('data')



axios.get('https://jsonplaceholder.typicode.com/todos')
    .then(res => {
        console.log('malumotingiz tugri');
        console.log(res.data);
        data.innerHTML = ''
        res.data.forEach(items => {
            data.innerHTML += `
                 <tr class="bg-gray-200 text-gray-700">
                    <th class="border px-4 py-2">${items.userId}</th>
                    <th class="border px-4 py-2">${items.id}</th>
                    <th class="border px-4 py-2">${items.title}</th>
                    <th class="border px-4 py-2">${items.completed}</th>
                    

                </tr>
       
       `
        });


    })
    .catch(err => {
        console.log('malumotingiz xato');

    })