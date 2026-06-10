import { Link } from "react-router-dom";
import { useState } from "react";

export default function Header() {
    const [menuBurger, setMenuBurger] = useState(false);

    return (
        <header className="bg-white fixed top-0 left-0 inset-x-0 border-b px-6 py-4 z-50">
            <nav className="flex justify-between items-center">

                {/*Logo*/}
                <h1 className="text-3xl md:text-4xl ">
                    Anatomis
                </h1>

                {/*Navigation Desktop*/}
                <ul className="hidden md:flex gap-8 text-2xl">
                    <li>
                        <Link
                            className="hover:text-hover transition"
                            to="/"
                        >
                            Accueil
                        </Link>
                    </li>

                    <li>
                        <Link
                            className="hover:text-hover transition"
                            to="/anatomy"
                        >
                            Anatomie
                        </Link>
                    </li>

                    <li>
                        <Link
                            className="hover:text-hover transition"
                            to="/diseases"
                        >
                            Pathologies
                        </Link>
                    </li>

                    <li>
                        <Link
                            className="hover:text-hover transition"
                            to="/quizz"
                        >
                            Quizz
                        </Link>
                    </li>
                </ul>

                {/*Menu burger*/}
                <button
                    className="md:hidden flex flex-col gap-2 cursor-pointer"
                    onClick={() => setMenuBurger(!menuBurger)}
                >
                    <span className="w-6 h-0.5 bg-black"></span>
                    <span className="w-6 h-0.5 bg-black"></span>
                    <span className="w-6 h-0.5 bg-black"></span>
                </button>
            </nav>

            {/*Navigation Mobile*/}
            {menuBurger && (
                <div className="fixed inset-0 bg-text-footer-second_button z-50 flex flex-col items-center justify-center">
                    <button
                        className="absolute top-6 right-6 text-white text-4xl"
                        onClick={() => setMenuBurger(false)}
                    >
                        ✕
                    </button>

                    <ul className="flex flex-col text-white items-center gap-32 text-4xl ">
                        <li>
                            <Link to="/" onClick={() => setMenuBurger(false)}>
                                Accueil
                            </Link>
                        </li>

                        <li>
                            <Link to="/anatomy" onClick={() => setMenuBurger(false)}>
                                Anatomie
                            </Link>
                        </li>

                        <li>
                            <Link to="/diseases" onClick={() => setMenuBurger(false)}>
                                Pathologies
                            </Link>
                        </li>

                        <li>
                            <Link to="/quizz" onClick={() => setMenuBurger(false)}>
                                Quizz
                            </Link>
                        </li>
                    </ul>
                </div>
            )}
        </header>
    );
}