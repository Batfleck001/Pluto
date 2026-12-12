import { useState, useEffect } from "react";
import Inventory from "../assets/cards/inventory";

const GetAll = () =>{

    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
    const fetchData = async() => {
        try{    
            const response = await fetch("http://127.0.0.1:8000/all")

            if (!response.ok){
                throw new Error(`Http error! status: ${response.status}`)
            }

            const result = await response.json()

            setData(result)
        }
        catch(err){
            setError(err.message)
        }
        finally {
            setLoading(false)
        }
    };

    fetchData();

},[])

    return(
        <Inventory loading={loading}  error={error} data={data}/>
    )
}

export default GetAll


