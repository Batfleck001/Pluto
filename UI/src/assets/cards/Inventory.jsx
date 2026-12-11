const Inventory = ({loading, error, data}) => {
    if (loading) return (<>Loading ......</>)
    if(error) return (<>{error}</>) 
    if (!data || data.length === 0) return <>No categories found.</>;
    return(
        <>      

        {data.map((category,index) => (

            <div key={index}>
            <h3>{category.name}</h3>
            {category.items.length === 0 ? (
             <>no items available</>   
            ) : 
            (
                <ul>
                    {category.items.map((item) => (
                        <li key={item.id}>
                            <b>{item.name}</b>
                            {item.in_stock ? "In Stock" : "Out of Stock"}
                            {item.quantity > 0 && ` ( ${item.quantity} ${item.unit || ""})`}
                        
                        </li>
                    ))}
                </ul>
            )}
            </div>
        ))}
    
        </>
    )
}


export default Inventory