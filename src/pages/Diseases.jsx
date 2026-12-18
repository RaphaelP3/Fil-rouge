import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

export const Diseases = () => {
    const [diseases, setDiseases] = useState({});
    const [modal, setModal] = useState(null)

    useEffect(() => {
        fetch(`${import.meta.env.BASE_URL}data/Diseases.json`)
            .then((response) => response.json())
            .then((data) => setDiseases(data))
            .catch((error) => console.error(error));
    }, []);

    return (

        <div className="flex flex-col items-center w-full max-w-7xl mx-auto gap-12">
            <p className="text-3xl">Ceci est une liste des pathologies que l’on retrouve le plus dans le monde, elle n’est pas classée en terme d’importance / de gravité :</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-10">
                <div className="flex flex-col w-3xs p-2 gap-2 rounded-[10px] bg-white ">
                    <h2 className="text-2xl">Maladies cardiovasculaires</h2>
                    <ul>{diseases.cardiovasculaires?.map((name) => (
                        <li className="underline cursor-pointer hover:text-hover" key={name.nom} onClick={() => setModal(name)}>{name.nom}</li>))}

                    </ul>
                </div>


                <div className="flex flex-col w-3xs p-2 gap-2 rounded-[10px] bg-white ">
                    <h2 className="text-2xl">Cancers</h2>
                    <ul>
                        {diseases.cancers?.map((name) => (
                            <li className="underline cursor-pointer hover:text-hover" key={name.nom} onClick={() => setModal(name)}>{name.nom}</li>))}

                    </ul>
                </div>

                <div className="flex flex-col w-3xs p-2 gap-2 rounded-[10px] bg-white ">
                    <h2 className="text-2xl">Maladies infectieuses</h2>
                    <ul>
                        {diseases.infections?.map((name) => (
                            <li className="underline cursor-pointer hover:text-hover" key={name.nom} onClick={() => setModal(name)}>{name.nom}</li>))}

                    </ul>
                </div>

                <div className="flex flex-col w-3xs p-2 gap-2 rounded-[10px] bg-white ">
                    <h2 className="text-2xl">Maladies neurologiques</h2>
                    <ul>
                        {diseases.neurologiques?.map((name) => (
                            <li className="underline cursor-pointer hover:text-hover" key={name.nom} onClick={() => setModal(name)}>{name.nom}</li>))}

                    </ul>
                </div>

                <div className="flex flex-col w-3xs p-2 gap-2 rounded-[10px] bg-white ">
                    <h2 className="text-2xl">Maladies métaboliques et endocriniennes</h2>
                    <ul>
                        {diseases.endocriniens?.map((name) => (
                            <li className="underline cursor-pointer hover:text-hover" key={name.nom} onClick={() => setModal(name)}>{name.nom}</li>))}

                    </ul>
                </div>

                <div className="flex flex-col w-3xs p-2 gap-2 rounded-[10px] bg-white ">
                    <h2 className="text-2xl">Maladies respiratoires</h2>
                    <ul>
                        {diseases.respiratoires?.map((name) => (
                            <li className="underline cursor-pointer hover:text-hover" key={name.nom} onClick={() => setModal(name)}>{name.nom}</li>))}

                    </ul>
                </div>

                <div className="flex flex-col w-3xs p-2 gap-2 rounded-[10px] bg-white ">
                    <h2 className="text-2xl">Troubles psychiques</h2>
                    <ul>
                        {diseases.psychiques?.map((name) => (
                            <li className="underline cursor-pointer hover:text-hover" key={name.nom} onClick={() => setModal(name)}>{name.nom}</li>))}

                    </ul>
                </div>

                <div className="flex flex-col w-3xs p-2 gap-2 rounded-[10px] bg-white ">
                    <h2 className="text-2xl">Maladies auto-immunes</h2>
                    <ul>
                        {diseases.autoimmunes?.map((name) => (
                            <li className="underline cursor-pointer hover:text-hover" key={name.nom} onClick={() => setModal(name)}>{name.nom}</li>))}

                    </ul>
                </div>

                <div className="flex flex-col w-3xs p-2 gap-2 rounded-[10px] bg-white ">
                    <h2 className="text-2xl">Pathologies du système digestif</h2>
                    <ul>
                        {diseases.digestif?.map((name) => (
                            <li className="underline cursor-pointer hover:text-hover" key={name.nom} onClick={() => setModal(name)}>{name.nom}</li>))}

                    </ul>
                </div>

            </div>

            {/*Modal*/}
            {modal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setModal(null)}>
                    <div className="  bg-white rounded-xl p-6 w-[90%] max-w-md shadow-xl" onClick={(e) => e.stopPropagation()}>
                        <p className="mb-6">
                            {modal.description || "Description à venir."}
                        </p>
                        <button onClick={() => setModal(null)} className="px-4 py-2 bg-button text-white rounded-lg cursor-pointer">Fermer
                        </button>
                    </div>
                </div>
            )}
        </div>

    )
}