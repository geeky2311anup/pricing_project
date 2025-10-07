let slider = document.getElementById('toggleSwitch')

slider.addEventListener('change', (e) => {
    const listItems = document.querySelector('.value1')
    const listItems2= document.querySelector('.value2')
    const listItems3 = document.querySelector('.value3')

    listItems.innerHTML = e.target.checked ? '19.99' : '199.99'
    listItems2.innerHTML = e.target.checked ? '24.99' : '249.99'
    listItems3.innerHTML = e.target.checked ? '39.99' : '399.99'




})


