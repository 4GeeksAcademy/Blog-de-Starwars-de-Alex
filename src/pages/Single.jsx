import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export const Single = () => {
    const { type, theId } = useParams();
    const [elemento, setElemento] = useState(null);

    useEffect(() => {
        const cargarDetalle = async () => {
            try {
                const response = await fetch(`https://www.swapi.tech/api/${type}/${theId}`);
                const data = await response.json();
                setElemento(data.result);
            } catch (error) {
                console.error(error);
            }
        };

        cargarDetalle();
    }, [type, theId]);

    if (!elemento) {
        return (
            <div className="container text-center mt-5">
                <div className="spinner-border text-danger" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    const { properties } = elemento;

    return (
        <div className="container mt-5 text-white">
            <div className="row align-items-center mb-5 g-5">
                <div className="col-md-5 d-flex justify-content-center">
                    <img 
                        src={`https://raw.githubusercontent.com/breatheco-de/swapi-images/master/public/images/${type}/${theId}.jpg`} 
                        className="rounded shadow-lg border border-secondary" 
                        alt={properties.name}
                        style={{ 
                            width: "100%", 
                            maxWidth: "18rem",
                            height: "320px",
                            objectFit: "cover"
                        }}
                    />
                </div>
                <div className="col-md-7 d-flex flex-column justify-content-center text-center text-md-start">
                    <h1 className="display-4 fw-bold mb-3 text-warning">{properties.name}</h1>
                    <p className="lead text-secondary fs-4">{properties.description || "Ficha técnica oficial del banco de datos de Star Wars."}</p>
                </div>
            </div>

            <hr className="text-danger border-2 my-5" />

            <div className="row text-danger text-center fw-bold g-4 bg-dark py-4 rounded border border-secondary mx-1">
                <div className="col-6 col-md-2">
                    <div className="text-muted small text-uppercase tracking-wider mb-1">Name</div>
                    <div className="text-white fs-5">{properties.name}</div>
                </div>
                {type === "people" && (
                    <>
                        <div className="col-6 col-md-2">
                            <div className="text-muted small text-uppercase tracking-wider mb-1">Birth Year</div>
                            <div className="text-white fs-5">{properties.birth_year}</div>
                        </div>
                        <div className="col-6 col-md-2">
                            <div className="text-muted small text-uppercase tracking-wider mb-1">Gender</div>
                            <div className="text-white fs-5">{properties.gender}</div>
                        </div>
                        <div className="col-6 col-md-2">
                            <div className="text-muted small text-uppercase tracking-wider mb-1">Height</div>
                            <div className="text-white fs-5">{properties.height} cm</div>
                        </div>
                        <div className="col-6 col-md-2">
                            <div className="text-muted small text-uppercase tracking-wider mb-1">Skin Color</div>
                            <div className="text-white fs-5">{properties.skin_color}</div>
                        </div>
                        <div className="col-6 col-md-2">
                            <div className="text-muted small text-uppercase tracking-wider mb-1">Eye Color</div>
                            <div className="text-white fs-5">{properties.eye_color}</div>
                        </div>
                    </>
                )}
                {type === "planets" && (
                    <>
                        <div className="col-6 col-md-2">
                            <div className="text-muted small text-uppercase tracking-wider mb-1">Climate</div>
                            <div className="text-white fs-5">{properties.climate}</div>
                        </div>
                        <div className="col-6 col-md-2">
                            <div className="text-muted small text-uppercase tracking-wider mb-1">Population</div>
                            <div className="text-white fs-5">{properties.population}</div>
                        </div>
                        <div className="col-6 col-md-2">
                            <div className="text-muted small text-uppercase tracking-wider mb-1">Orbital Period</div>
                            <div className="text-white fs-5">{properties.orbital_period} d</div>
                        </div>
                        <div className="col-6 col-md-2">
                            <div className="text-muted small text-uppercase tracking-wider mb-1">Rotation Period</div>
                            <div className="text-white fs-5">{properties.rotation_period} h</div>
                        </div>
                        <div className="col-6 col-md-2">
                            <div className="text-muted small text-uppercase tracking-wider mb-1">Diameter</div>
                            <div className="text-white fs-5">{properties.diameter} km</div>
                        </div>
                    </>
                )}
                {type === "vehicles" && (
                    <>
                        <div className="col-6 col-md-2">
                            <div className="text-muted small text-uppercase tracking-wider mb-1">Model</div>
                            <div className="text-white fs-5">{properties.model}</div>
                        </div>
                        <div className="col-6 col-md-2">
                            <div className="text-muted small text-uppercase tracking-wider mb-1">Vehicle Class</div>
                            <div className="text-white fs-5">{properties.vehicle_class}</div>
                        </div>
                        <div className="col-6 col-md-2">
                            <div className="text-muted small text-uppercase tracking-wider mb-1">Cost</div>
                            <div className="text-white fs-5">{properties.cost_in_credits} c.</div>
                        </div>
                        <div className="col-6 col-md-2">
                            <div className="text-muted small text-uppercase tracking-wider mb-1">Passengers</div>
                            <div className="text-white fs-5">{properties.passengers}</div>
                        </div>
                        <div className="col-6 col-md-2">
                            <div className="text-muted small text-uppercase tracking-wider mb-1">Length</div>
                            <div className="text-white fs-5">{properties.length} m</div>
                        </div>
                    </>
                )}
            </div>

            <div className="mt-5 text-center text-md-end">
                <Link to="/" className="btn btn-warning btn-lg fw-bold px-4">
                    Back home
                </Link>
            </div>
        </div>
    );
};