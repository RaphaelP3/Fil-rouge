import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import squelette from "../assets/corps-squelette.png";

export const Skeleton = () => {
    const [squelettePoints, setSquelettePoints] = useState([]);
    const [partieActive, setPartieActive] = useState(null);
    const gauche = [
        "Crâne",
        "Manubrium",
        "Côtes",
        "Radius",
        "Os illiaque",
        "Os de la main",
        "Fémur",
        "Péroné",
        "Os du pied"
    ];
    const droite = [
        "Mandibule",
        "Clavicule",
        "Sternum",
        "Humérus",
        "Cubitus",
        "Rotule",
        "Tibia",
    ]

    useEffect(() => {
        fetch(`${import.meta.env.BASE_URL}data/AnatomieData.json`)
            .then((response) => response.json())
            .then((data) => setSquelettePoints(data.squelettePoints))
            .catch((error) => console.error(error));
    }, []);

    return (
        <div className="flex flex-col w-full max-w-7xl mx-auto gap-12">

            {/* Fil d'Ariane */}
            <div className="flex flex-wrap gap-2 text-sm md:text-base">
                <Link
                    className="border-b transition duration-300 hover:scale-110 hover:text-hover"
                    to="/"
                >
                    Accueil
                </Link>

                <span>{">"}</span>

                <Link
                    className="border-b transition duration-300 hover:scale-110 hover:text-hover"
                    to="/anatomy"
                >
                    Corps
                </Link>

                <span>{">"}</span>
                <h3>Squelette antérieure</h3>

            </div>

            {/* Bloc anatomie */}
            <div className="flex flex-col lg:flex-row items-center justify-center gap-8 p-5 bg-white rounded-2xl">
                {/* Eléments à gauche */}
                <div className="flex flex-col items-center lg:items-start gap-8 lg:gap-10 text-lg md:text-xl lg:text-2xl">
                    {squelettePoints
                        .filter((point) => gauche.includes(point.nom))
                        .map((point) => (
                            <h3
                                key={point.nom}
                                onClick={() => setPartieActive(point)}
                                className="hidden lg:inline-block cursor-pointer transition-all duration-300 hover:scale-110 hover:text-hover"
                            >
                                {point.nom}
                            </h3>
                        ))}
                </div>

                {/* Image */}
                <div className="relative">
                    <img className="w-full max-w-55 md:max-w-70 lg:max-w-[320px] h-auto rounded-xl"
                        src={squelette}
                        alt="Vue antérieure des muscles humain"
                    />
                    {squelettePoints.map((point) => (
                        <button
                            key={point.nom}
                            onClick={() => setPartieActive(point)}
                            style={{
                                top: point.top,
                                left: point.left,
                                bottom: point.bottom,
                                right: point.right
                            }}
                            className="lg:hidden absolute w-3 h-3 bg-green-500 rounded-full -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                    ))}
                </div>

                {/* Eléments à droite */}
                <div className="flex flex-col items-center lg:items-start gap-8 lg:gap-8 text-lg md:text-xl lg:text-2xl">
                    {squelettePoints
                        .filter((point) => droite.includes(point.nom))
                        .map((point) => (
                            <h3
                                key={point.nom}
                                onClick={() => setPartieActive(point)}
                                className="hidden lg:inline-block cursor-pointer transition-all duration-300 hover:scale-110 hover:text-hover"
                            >
                                {point.nom}
                            </h3>
                        ))}
                </div>

            </div>
            <div className="flex flex-col md:flex-row w-full justify-center items-center gap-12 md:gap-24">
                <Link to="/bskeleton"><button className="w-52 p-2 h-auto border-none rounded-[50px] bg-text-footer-second_button text-2xl text-white shadow-form transition hover:bg-gray-400 hover:scale-110 cursor-pointer">Vue de dos</button></Link>
                <button className="w-52 p-2 h-auto border-none rounded-[50px] bg-button text-2xl text-white shadow-form transition hover:bg-hover hover:scale-110 cursor-pointer">Voir le quizz</button>
            </div>
            {/*Modal*/}
            {partieActive && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setPartieActive(null)}>
                    <div className=" bg-white rounded-xl p-6 w-[90%] max-w-md shadow-xl" onClick={(e) => e.stopPropagation()}>
                        <p className="mb-6">
                            {partieActive.description || "Description à venir."}
                        </p>
                        <button onClick={() => setPartieActive(null)} className="px-4 py-2 bg-button text-white rounded-lg cursor-pointer">Fermer
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};