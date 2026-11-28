import { useState, useEffect } from "react";

function ColorSwitcher(){
    const [selectedColor, setSelectedColor] = useState('');

    useEffect(() => {
        if(selectedColor){
            console.log(`div container color: ${selectedColor}`)
        }
    }, [selectedColor]);


    return (
        <>
        <div>
            <button onClick={() => setSelectedColor('red')}>red</button>
            <button onClick={() => setSelectedColor('yellow')}>yellow</button>
            <button onClick={() => setSelectedColor('blue')}>blue</button>
        </div>

        <div style={{backgroundColor: selectedColor}}>
            <p>{selectedColor}</p>
        </div>
        </>


    )
};
export default ColorSwitcher;