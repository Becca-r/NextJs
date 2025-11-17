import React from "react";
import "./searchBar.css";

const product = fetch('https://fakestoreapi.com/products/1')
            .then(res=>res.json())            
            .then(json=>console.log(json))

const SearchBar = () => {
    const[searchTerm, setSearchTerm] = useState('')
    const handleInputChange = (event) => {
        setSearchTerm(event.target.value)
    }
    const handleClearClick = () => {
        setSearchTerm('')
    }

    const shouldDisplayButton = searchValue.length > 0

    const filteredProducts = products.filter((product) => {
        return product.title.toLowerCase().includes(searchTerm.toLowerCase())
    })

    return (
        <div>
            <input type="text" value={searchTerm} onChange={handleInputChange}/>
            {shouldDisplayButton && <button onClick={handleClearClick}>Clear</button>}

            <ul>
                {filteredProducts.map((product) => {
                    return <li key={product.id}>{product.title}</li>
                })}
            </ul>
        
        </div>
    );
};