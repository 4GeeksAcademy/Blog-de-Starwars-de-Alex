import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Navbar = () => {
    const { store, dispatch } = useGlobalReducer();

    return (
        <nav className="navbar navbar-dark bg-dark mb-3 px-5">
            <Link to="/">
                <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/6/6c/Star_Wars_Logo.svg" 
                    alt="Star Wars Logo" 
                    style={{ width: "80px" }} 
                />
            </Link>
            <div className="ml-auto">
                <div className="dropdown">
                    <button 
                        className="btn btn-warning dropdown-toggle d-flex align-items-center gap-2 fw-bold" 
                        type="button" 
                        id="dropdownMenuButton" 
                        data-bs-toggle="dropdown" 
                        aria-expanded="false"
                    >
                        <span>Favorites</span>
                        <span className="badge bg-dark text-warning px-2 py-1 rounded">{store.favorites.length}</span>
                    </button>
                    <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownMenuButton" style={{ minWidth: "200px" }}>
                        {store.favorites.length === 0 ? (
                            <li className="dropdown-item text-center text-muted">Empty</li>
                        ) : (
                            store.favorites.map((favName, index) => (
                                <li key={index} className="dropdown-item d-flex justify-content-between align-items-center gap-2">
                                    <span>{favName}</span>
                                    <i 
                                        className="fas fa-trash text-danger" 
                                        style={{ cursor: "pointer" }}
                                        onClick={() => dispatch({ type: "delete_favorite", payload: favName })}
                                    ></i>
                                </li>
                            ))
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
};