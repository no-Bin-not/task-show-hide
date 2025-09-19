import { useState } from "react"

export default function Show(){
    // const handleShow=()=>{
    //     const contentDiv=document.getElementById('my-info')
    //     contentDiv.classList.remove('hide')
    //     // contentDiv.classList.add('show')
    // }
    // const handleHide=()=>{
    //     const contentDiv=document.getElementById('my-info')
    //     contentDiv.classList.add('hide')
    // }
    const[isVisible,setVisible] = useState(false)
    const handleShow=()=>setVisible(true)
    const handleHide=()=>setVisible(false)

    return(
        <>
            <div className="design">
                <button onClick={handleShow}>Show</button>
                <button onClick={handleHide}>Hide</button>
            </div>
            {
                isVisible && (
                    <div id='my-info'>
                        <h3>Nobin Chandra</h3>
                        <h5>Istitute of Information Technology</h5>
                    </div>
                )
            }
        
        </>
    )
}