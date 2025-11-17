import React from "react";

import CountButton from "./commponents/CountButton";
import SearchBar from "./commponents/searchBar";

const App = () => {
    return (
        <div> 
            <CountButton incrementBy={7} /> 
            <CountButton incrementBy={2.9} /> 
            <SearchBar /> 
        </div>
    )
}

export default App