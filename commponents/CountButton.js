import react, { useState } from "react";

const CountButton = (props) => {
    console.log(props)

    const [currentCount, setCurrentCount] = useState(0)

    const handleClick = () => {
        setCurrentCount(currentCount + props.incrementBy)
    }
    const buttonStyle = {
        backgroundColor: 'lightblue',
        margin: '10px'
    }

    return(
        <div>
            <button style= {buttonStyle} onClick={handleClick}>+1</button>
            <div>{currentCount}</div>
        </div> 
    )
}

export default CountButton