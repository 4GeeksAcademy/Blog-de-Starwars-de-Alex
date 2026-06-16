import { useEffect } from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Home = () => {
    const { store, dispatch } = useGlobalReducer();

    useEffect(() => {
        const cargarDatos = async () => {
            try {
                const resPeople = await fetch("https://www.swapi.tech/api/people");
                const dataPeople = await resPeople.json();
                dispatch({ type: "set_people", payload: dataPeople.results || [] });

                const resPlanets = await fetch("https://www.swapi.tech/api/planets");
                const dataPlanets = await resPlanets.json();
                dispatch({ type: "set_planets", payload: dataPlanets.results || [] });

                const resVehicles = await fetch("https://www.swapi.tech/api/vehicles");
                const dataVehicles = await resVehicles.json();
                dispatch({ type: "set_vehicles", payload: dataVehicles.results || [] });
            } catch (error) {
                console.error(error);
            }
        };

        cargarDatos();
    }, [dispatch]);

    return (
        <div className="container mt-5">
            <h2 className="text-danger mb-4">Characters</h2>
            <div className="d-flex flex-row flex-nowrap overflow-auto mb-5 gap-3 pb-2">
                {store.people?.map((item) => (
                    <div className="card" style={{ minWidth: "18rem", maxWidth: "18rem" }} key={item.uid}>
                        <img 
                            src={`https://raw.githubusercontent.com/breatheco-de/swapi-images/master/public/images/people/${item.uid}.jpg`} 
                            className="card-img-top" 
                            alt={item.name} 
                            style={{ height: "320px", objectFit: "cover" }}
                        />
                        <div className="card-body d-flex flex-column justify-content-between">
                            <h5 className="card-title text-warning">{item.name}</h5>
                            <div className="d-flex justify-content-between mt-3">
                                <Link to={`/single/people/${item.uid}`} className="btn btn-outline-primary">
                                    Learn more!
                                </Link>
                                <button 
                                    className="btn btn-outline-warning"
                                    onClick={() => dispatch({ type: "add_favorite", payload: item.name })}
                                >
                                    ♡
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <h2 className="text-danger mb-4">Planets</h2>
            <div className="d-flex flex-row flex-nowrap overflow-auto mb-5 gap-3 pb-2">
                {store.planets?.map((item) => (
                    <div className="card" style={{ minWidth: "18rem", maxWidth: "18rem" }} key={item.uid}>
                        <img 
                            src={`https://raw.githubusercontent.com/breatheco-de/swapi-images/master/public/images/planets/${item.uid}.jpg`} 
                            className="card-img-top" 
                            alt={item.name} 
                            style={{ height: "320px", objectFit: "cover" }}
                        />
                        <div className="card-body d-flex flex-column justify-content-between">
                            <h5 className="card-title text-warning">{item.name}</h5>
                            <div className="d-flex justify-content-between mt-3">
                                <Link to={`/single/planets/${item.uid}`} className="btn btn-outline-primary">
                                    Learn more!
                                </Link>
                                <button 
                                    className="btn btn-outline-warning"
                                    onClick={() => dispatch({ type: "add_favorite", payload: item.name })}
                                >
                                    ♡
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <h2 className="text-danger mb-4">Vehicles</h2>
            <div className="d-flex flex-row flex-nowrap overflow-auto mb-5 gap-3 pb-2">
                {store.vehicles?.map((item) => (
                    <div className="card" style={{ minWidth: "18rem", maxWidth: "18rem" }} key={item.uid}>
                        <img 
                            src={`https://raw.githubusercontent.com/breatheco-de/swapi-images/master/public/images/vehicles/${item.uid}.jpg`} 
                            className="card-img-top" 
                            alt={item.name} 
                            style={{ height: "320px", objectFit: "cover" }}
                        />
                        <div className="card-body d-flex flex-column justify-content-between">
                            <h5 className="card-title text-warning">{item.name}</h5>
                            <div className="d-flex justify-content-between mt-3">
                                <Link to={`/single/vehicles/${item.uid}`} className="btn btn-outline-primary">
                                    Learn more!
                                </Link>
                                <button 
                                    className="btn btn-outline-warning"
                                    onClick={() => dispatch({ type: "add_favorite", payload: item.name })}
                                >
                                    ♡
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};