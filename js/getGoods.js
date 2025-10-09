const getGoods = () => {
    const links = document.querySelectorAll('.navigation-link')

    const getData = () => {
        fetch('https://test-5a3f3-default-rtdb.firebaseio.com/db.json')
            .then((res) => res.json())
            .then((data) => {
                localStorage.setItem('goods', JSON.stringify(data))
            })
    }

    links.forEach((item) => {
        item.addEventListener('click', (event) => {
            event.preventDefault()
            getData()
        })
    })
}

getGoods()