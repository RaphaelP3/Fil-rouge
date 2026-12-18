import { Link, useNavigate, Navigate } from "react-router-dom"
import { useState, useEffect } from "react"

export const QuizzBody = () => {
    const [questions, setQuestions] = useState([]);
    const [reponsesUtilisateur, setReponsesUtilisateur] = useState({});
    const [correction, setCorrection] = useState(false);;

    useEffect(() => {
        fetch(`${import.meta.env.BASE_URL}data/Quizz.json`)
            .then((response) => response.json())
            .then((data) => setQuestions(data.questions))
    }, []);


    const handleRadio = (questionId, reponse) => {
        setReponsesUtilisateur((prev) => ({
            ...prev,
            [questionId]: reponse
        }));
    };

    const calculScore = () => {

        let score = 0;

        questions.forEach((question) => {

            question.reponses.forEach((rep) => {

                const coche =
                    reponsesUtilisateur[question.id] === rep.texte;

                if (coche && rep.correcte) {
                    score++;
                }

            });

        });

        return score;
    };

    const resetQuiz = () => {

        setReponsesUtilisateur({});
        setCorrection(false);

    };



    return (
        <div className="flex flex-col w-full max-w-7xl mx-auto gap-12">
            {/*Fil d'Arianne */}
            <div className="flex gap-2 text-[18px]">
                <Link className="border-b duration-300 hover:scale-110 hover:text-hover" to="/">
                    Accueil
                </Link>

                <span>{">"}</span>

                <Link className="border-b duration-300 hover:scale-110 hover:text-hover" to="/quizz">
                    Quizz</Link>

                <span>{">"}</span>

                <h3>Anatomie visible à l'oeil nu</h3>
            </div>
            {/*Titre page*/}
            <div className="flex justify-center">
                <h1 className="flex text-3xl">Quizz "Anatomie visible à l'oeil nu"</h1>
            </div>
            {/*Formulaire de réponse*/}
            <form className="flex flex-col w-full max-w-7xl mx-auto p-10 bg-white border-none rounded-2xl gap-3" action="">
                <div className="flex flex-col gap-10">
                    <div className="flex flex-col gap-3">
                        {questions.map((question) => (
                            <div key={question.id}>
                                <h2>{question.question}</h2>
                                {question.reponses.map((rep) => {

                                    const coche =
                                        reponsesUtilisateur[question.id]?.includes(rep.texte);

                                    return (
                                        <div key={rep.id}>
                                            <label className="flex gap-1 ">
                                                <input 
                                                    type="radio"
                                                    name={`question-${question.id}`}
                                                    checked={reponsesUtilisateur[question.id] === rep.texte}
                                                    onChange={() => handleRadio(question.id, rep.texte)}
                                                    disabled={correction}
                                                />

                                                {rep.texte}

                                                {correction && coche && (
                                                    rep.correcte
                                                        ? <span className="text-green-500"> ✔ Correct </span>
                                                        : <span className="text-red-500"> ✘ Faux <span className="text-black">, la bonne réponse est : </span> <span className="text-green-500">{question.reponses.find(r => r.correcte).texte}</span> </span> 
                                                )}
                                            </label>
                                        </div>
                                    );
                                })}

                            </div>
                        ))}
                    </div>

                </div>
                <div className="flex justify-center">
                    <button type="button" onClick={() => setCorrection(true)} className="flex justify-center text-2xl text-white bg-button rounded-2xl p-1 w-40" >Envoyer</button>
                </div>
            </form>

            {correction && (
                <h2 className="">
                    Résultat quizz : {calculScore()}/10
                </h2>
            )}

            <button className="flex justify-center text-2xl text-white bg-button rounded-2xl px-2 py-2 w-46" type="button" onClick={resetQuiz}>
                Recommencer
            </button>
        </div>
    )

}