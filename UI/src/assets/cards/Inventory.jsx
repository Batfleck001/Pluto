const Inventory = ({loading, error, data}) => {
    if (loading) return (<>Loading ......</>)
    if(error) return (<>{error}</>) 
    if (!data || data.length === 0) return <>No categories found.</>;
    return(
        <>      
    <div  className = "inventory-card" >

        <input className="inventory-input" type="text" placeholder="search"></input>

        {data.map((category,index) => (

            <div key={index} >
            <h3 className="title-3" >{category.name}</h3>
            {category.items.length === 0 ? (
             <>no items available</>   
            ) : 
            (
                <ul className="item-line">
                    {category.items.map((item) => (
                        <li key={item.id}>
                            {item.in_stock ? <span className="green-circle"/> : <span className="red-circle"/>}
                            <b>{item.name}</b>
                            {item.quantity > 0 && `${item.quantity} ${item.unit || ""}`}
                        
                        </li>
                    ))}
                </ul>
            )}
            </div>
        ))}
    
    </div>
        </>
    )
}


export default Inventory