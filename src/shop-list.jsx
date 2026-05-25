import {useState} from 'react'



function ShopList(){
  
    const [items, setItems] = useState(JSON.parse(localStorage.getItem('shopListItems')) || {});


    function resetList() {
        localStorage.removeItem('shopListItems');

        
    }

    function itemDone(e) {
        e.target.classList.toggle('done')
        
    }



    return(
        <div id="shop-list">
            <h1 id="shop-list-h1" >Shopping List</h1>
            <button className='delete-btn' onClick={() => {resetList(); setItems({})}}>Clear list</button>
            {Object.keys(items).map(cat => (
                <ul className='add-cat-container' key={cat}><strong className="strong-cat">{cat[0].toUpperCase() + cat.slice(1)}</strong>
                {items[cat].map((item, index) => (
                    <li className='list-item' onClick={itemDone} key={index}>{item.itemName[0].toUpperCase()+item.itemName.slice(1)}</li>
                ))}
                </ul>
            ))}

        </div>
    )
}

export default ShopList