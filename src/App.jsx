import {useState, useRef} from 'react';



function App() {
  const [name, setName] = useState('')
  const [unit, setUnit] = useState('')
  const [category, setCategory] = useState('')
  const formRef = useRef();
  const confirmRef = useRef()
  function loadItems() {
    const raw = localStorage.getItem('shopListItems')

    if (!raw) return {};

    try {
      const parsed = JSON.parse(raw);
      return typeof parsed === 'object' && !Array.isArray(parsed)
        ? parsed : {}
    } catch {
      return {}
    }
  };
  const [itemList, setItemList] = useState(loadItems());

  
function handleSubmit(e) {
    e.preventDefault();
    const newItem = {
      key:`${name}-${Date.now()}`,
      itemName: name,
      itemUnit: unit,
      itemCategory: category,
    };
  
    const list = {...itemList};
    
    if(!list[category]) {
      list[category] = [];
    }

    const exists = list[category].some(item => item.itemName.toLowerCase() === name.toLowerCase());

    if(exists) {
      alert('Item already exists!')
      return;
    }

    list[category].push(newItem);

    setItemList(list);
    localStorage.setItem('shopItems', JSON.stringify(list))

  setName('')
  setUnit('')
  setCategory('')
    console.log(newItem)
    console.log(itemList)
    return newItem;
  }


  

  return (
    <div className='app'>
      <h1>Create item</h1>
      <form ref={formRef} id='form-container' onSubmit={handleSubmit}>
        <label>
          Name:<input className='app-input' type='text' value={name} onChange={e => setName(e.target.value)} required/>
        </label>
        <label>
          Unit:<input className='app-input' type='text' value={unit} onChange={e => setUnit(e.target.value)} required />
        </label>
        <label id="app-category">
          Category:<input className='app-input' type='text' value={category} onChange={e => setCategory(e.target.value)} required placeholder='Type or select below'/>
          <select className='app-select' id='category-select' onChange={e => setCategory(e.target.value)}>
            <option></option>          
            {Object.keys(itemList).map(cat =>(
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </label>
        <button type='submit' className="app-btn">Create Item</button>
        <p ref={confirmRef} hidden>{name ? name[0].toUpperCase() + name.slice(1) : ""} added to items list.</p>
      </form>
    </div>
  )
}

export default App


