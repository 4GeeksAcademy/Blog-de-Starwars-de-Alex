import React from "react";

export const Footer = () => (
    <footer className="footer mt-auto py-4 bg-dark border-top border-secondary text-center text-secondary">
        <div className="container">
            <p className="mb-1">
                Hecho con <span className="text-danger">❤️</span> por {" "}
                <a 
                    href="https://github.com/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-warning text-decoration-none fw-bold"
                >
                    Alex
                </a>
            </p>
            <p className="small text-muted mb-0">
                &copy; {new Date().getFullYear()} Star Wars Databank · Proyecto de 4Geeks Academy
            </p>
        </div>
    </footer>
);