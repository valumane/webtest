import {useEffect, useState} from "react";

export default ({message})=>{

    const [valeur, setValeur] = useState("");

    const chargerData = ()=>{
        fetch("/api/message")
            .then(res=>res.text())
            .then(mess=>{
                setValeur(mess);
            })
    }

    useEffect(() => {
    }, []);

    return (
        <div>
        <div>{message}</div>
        <div>{valeur}</div>
            <button onClick={chargerData}>Charger</button>
        </div>
            )
}
