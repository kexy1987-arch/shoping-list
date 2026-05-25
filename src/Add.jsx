import {useRef, useState} from 'react'

const Add = () => {

    
    const unitRefs = useRef({})
    const [itemList, setItemList] = useState(JSON.parse(localStorage.getItem('shopListItems')));
    

    let items;

    items = JSON.parse(localStorage.getItem('shopItems'))
    if (!items) {
        console.log(itemList)
        return
    }    

    function handleClick (item){
        
        const cat = item.itemCategory;
        const listName = item.itemName;
        const key = items.key;

        const newItem = {
            key: key,
            itemName: listName,
            itemUnit: item.itemUnit.toUpperCase(),
            itemCategory: cat,
        };

        const list = { ...itemList };

        if (!list[cat]) {
            list[cat] = [];
        }

        const exists = list[cat].some(item => item.itemName.toLowerCase() === listName.toLowerCase());

        if (exists) {
            alert(`${item.itemName[0].toUpperCase() + item.itemName.slice(1)} already in the list!`)
            return;
        }


        
        list[cat].push(newItem);

        setItemList(list);
        localStorage.setItem('shopListItems', JSON.stringify(list))
        alert(`${item.itemName[0].toUpperCase() + item.itemName.slice(1)} added to your Shopping List`)
        
    }
    
    return(
        <div id='add'>
           {Object.keys(items).map((cat) => (
               <ul className="add-cat-container" key={cat}><strong className="strong-cat">{cat[0].toUpperCase()+cat.slice(1)}</strong>
                {items[cat].map((item, index) => (
                    <li className="add-li" key={item.itemName+index}>
                        <span>{item.itemName[0].toUpperCase()+item.itemName.slice(1)}</span>
                        <span>
                            <input 
                                ref={el => (unitRefs.current[item.key] = el)}
                                className='add-num-input' 
                                type='number'
                            />{item.itemUnit}
                        </span>
                        <button onClick={() => handleClick(item)}className="add-btn">Add</button>
                    </li>
                ))}
            </ul>
           ))
        }
        </div>
    )
}

export default Add