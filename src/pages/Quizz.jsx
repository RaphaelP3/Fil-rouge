import { Link, useNavigate } from "react-router-dom"
import { Navigate } from "react-router-dom";

export const Quizz = () => {

    const navigate = useNavigate()

    return (

    <div className="flex flex-col w-full max-w-7xl mx-auto gap-12">
        <div className="flex justify-center text-3xl">
            <h1>Les différents quizz :</h1>
        </div>

        <div className="flex justify-between">
            <div className="flex flex-col gap-4">
                <h2 className="text-2xl">Quizz anatomie :</h2>
                <div className="flex flex-col gap-2">
                    <h3 className="text-xl hover:text-hover cursor-pointer" onClick={()=> navigate("/quizzbody")} >Anatomie visible à l'oeil nu</h3>
                    <h3 className="text-xl hover:text-hover cursor-pointer">Anatomie des muscles</h3>
                    <h3 className="text-xl hover:text-hover cursor-pointer">Anatomie du squelette</h3>
                    <h3 className="text-xl hover:text-hover cursor-pointer">Anatomie des organes</h3>
                </div>
            </div>
            
            <div className="flex flex-col gap-4">
                <h2 className="text-2xl">Quizz pathologies :</h2>
                <div className="flex flex-col gap-2">
                    <h3 className="text-xl hover:text-hover cursor-pointer">Maladies cardiiovasculaires</h3>
                    <h3 className="text-xl hover:text-hover cursor-pointer">Cancers</h3>
                    <h3 className="text-xl hover:text-hover cursor-pointer">Maladies infectieuses</h3>
                    <h3 className="text-xl hover:text-hover cursor-pointer">Maladies neurologiques</h3>
                    <h3 className="text-xl hover:text-hover cursor-pointer">Maladies métaboliques et endocriniennes</h3>
                    <h3 className="text-xl hover:text-hover cursor-pointer">Maladies respiratoires</h3>
                    <h3 className="text-xl hover:text-hover cursor-pointer">Troubles psychiques</h3>
                    <h3 className="text-xl hover:text-hover cursor-pointer">Maladies auto-immunes</h3>
                    <h3 className="text-xl hover:text-hover cursor-pointer">Pathologies du système digestif</h3>
                </div>
            </div>
        </div>

    </div>

    );

}

