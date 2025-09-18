let url='http://localhost:3000/animales';
let tbody=document.querySelector('tbody');
updateTable();
function updateTable(){
    tbody.innerHTML='';
    fetch(url)
    .then (res => res.json())
    .then (data => {
        console.log(data);
        for(let value of data){
            let {id, nombre, especie, familia, orden, clase, peso} = value;
            let tr = document.createElement('tr');
            let td0 = document.createElement('td');
            td0.textContent = id;
            td0.classList.add('id');
            let td1 = document.createElement('td');
            td1.textContent = nombre;
            let td2 = document.createElement('td');
            td2.textContent = especie;
            let td3 = document.createElement('td');
            td3.textContent = familia;
            let td4 = document.createElement('td');
            td4.textContent = orden;
            let td5 = document.createElement('td');
            td5.textContent = clase;
            let td6 = document.createElement('td');
            td6.textContent = peso;
            tr.appendChild(td0);
            tr.appendChild(td1);
            tr.appendChild(td2);
            tr.appendChild(td3);
            tr.appendChild(td4);
            tr.appendChild(td5);
            tr.appendChild(td6);
            tbody.append(tr);
        }
    });
}

function handleSubmit(e){
    e.preventDefault();
    let form = e.target;
    let values = {
        'nombre': form.nombre.value,
        'especie': form.especie.value,
        'familia': form.familia.value,
        'orden': form.orden.value,
        'clase': form.clase.value,
        'peso': form.peso.value
    }
    console.log(values);
    fetch(url, {
        method:'POST',
        body: JSON.stringify(values),
        headers: {
            'Content-Type': 'application/json'
        }
    })
        .then(res=> res.json())
        .then(data => console.log(data));
    setTimeout(updateTable, 100);
}

function handleClick(e){
    let tr = e.target.parentElement;
    let id = tr.querySelector('.id').textContent;
    console.log(id);
    fetch(url+'/'+id, {
        method:'DELETE',
        headers: {
            'Content-Type': 'application/json'
        }
    })
        .then(res=> res.json())
        .then(data => console.log(data));
    setTimeout(updateTable, 100);
}
