import {useState, useEffect} from 'react';
import App from './App.jsx';
import Add from './add.jsx';
import ShopList from './shop-list.jsx';



function AddToShopingList() {
    const [showApp, setShowApp] = useState(false)    
    const [showAdd, setShowAdd] = useState(false)
    const [length, setLength] = useState('');
    let [visible, setVisible] = useState(true);
    const listItems = localStorage.getItem('shopItems') || undefined;
    function vis(){
        if(listItems){
        setVisible(prev => !prev);
        toggleAdd(); 
        }else{
            alert('Please add some items to your inventory first')
        }
        
    }

    function update(newLength){
        setLength(newLength)
    }

    const toggleAdd = () => {
        setShowAdd(prev => !prev)
    };
    const toggleApp = () => {
        setShowApp(prev => !prev)
    };


    const [isAppVisible, setAppIsVisible] = useState(false)
    const [isAddVisible, setIsAddVisible] = useState(false)
    useEffect(()=>{
        if(showApp) {
            
            setAppIsVisible(true);
        } else {
            const timer = setTimeout(() => setAppIsVisible(false), 400);
            return () => clearTimeout(timer);
        }
    }, [setAppIsVisible, showApp])

    

    useEffect(() => {
        if(showAdd) {
            
            setIsAddVisible(true);
        } else {
            const timer = setTimeout(() => setIsAddVisible(false), 400);
            return () => clearTimeout(timer);            
        }
    }, [setIsAddVisible, showAdd])







    return (
        <>
            <div id='button-container'>
                <button onClick={() => {vis()}} className="app-btn">
                    {listItems ? 'Inventory' : 'Your inventory is empty'}
                    </button>
                <button id='create-item' onClick={toggleApp} className="app-btn">Add to inventory</button>
                <div className={`main-container ${showApp ? "slide-in" : "slide-out"}`} >
                    {isAppVisible && <App />}
                </div>
                <div className={`add-container ${showAdd ? "slide-in" : "slide-out"}`}>
                    {isAddVisible && <Add />}
                </div>
                {visible &&<ShopList length={length} update={update}/>}
                
            </div>
        </>
    )
}

export default AddToShopingList