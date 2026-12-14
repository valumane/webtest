import {useEffect, useState} from "react";
import "./app.scss";
import toast from "react-hot-toast";

export default ({message}) => {

    const [tirages, setTirages] = useState([]);

    const chargerData = () => {
        fetch("/api/tirages")
            .then(res => res.json())
            .then(mess => {
                setTirages(mess);
            })

    }

    const addTirage = () => {
        toast.promise(()=>{
            return fetch("/api/tirages", {method: "POST"})
                .then(res => {
                    if (res.status !== 200) {
                        if (res.status === 423) {
                            throw new Error("Il n'y a plus de sujet disponible !");
                        }
                    }
                    chargerData();
                })
        }, {
            loading: "Tirage en cours...",
            error: (e) => e.message,
        });

    }

    useEffect(() => {
        chargerData();
    }, []);

    const sortedTirages = tirages
        .filter(tirage => tirage.groupe && tirage.groupe.id);

    sortedTirages.sort((a, b) => {
        console.log(a, tirages[a], b, tirages[b])
        console.log(tirages[a] > tirages[b])
        return Number(a.groupe.id) - Number(b.groupe.id);
    });
    console.log(sortedTirages);

    return (
        <div className="app">
            <h1>{message}</h1>
            {
                sortedTirages && sortedTirages.length > 0 ?
                    <table>
                        <thead>
                        <tr>
                            <th>GROUPE</th>
                            <th>SUJET</th>
                        </tr>
                        </thead>
                        <tbody>

                        {
                            sortedTirages
                                .map(tirage => <tr key={tirage.groupe.id} className="tirage">
                                    <td>{tirage.groupe.id} - {tirage.groupe.label}</td>
                                    <td>{tirage.sujet.id} - {tirage.sujet.label}</td>
                                </tr>)
                        }
                        </tbody>
                    </table>
                    :
                    <div>Aucun tirage pour l'instant</div>
            }
            <button onClick={addTirage}>Nouveau tirage</button>
        </div>
    )
}
