import { Container, Row, Col } from "react-bootstrap";
import { ProjectCard } from "./ProjectCard";
import colorSharp2 from "../assets/img/color-sharp2.png";
import netflixImg from "../assets/img/covers/netflix.svg";
import devboardImg from "../assets/img/covers/devboard.svg";
import shortlinkImg from "../assets/img/covers/shortlink.svg";
import cardiologiaImg from "../assets/img/covers/cardiologia.svg";
import calculadoraImg from "../assets/img/covers/calculadora.svg";
import climaImg from "../assets/img/covers/clima.svg";
import piedraImg from "../assets/img/covers/piedra.svg";
import dragDropImg from "../assets/img/covers/dragdrop.svg";
import estudiantesImg from "../assets/img/covers/estudiantes.svg";

export const Projects = () => {
    const projects = [
        {
            title: "DevBoard",
            description: "Tablero de tareas full stack con auth JWT, refresh rotativo, tests de integración y CI.",
            tags: ["React 19", ".NET 10", "PostgreSQL"],
            imgUrl: devboardImg,
            repoUrl: "https://github.com/mpaucas/devboard",
        },
        {
            title: "Netflix Clone",
            description: "Clon de Netflix con autenticación, catálogo y reproducción. Desplegado en Firebase.",
            tags: ["React", "Firebase", "Tailwind"],
            imgUrl: netflixImg,
            repoUrl: "https://github.com/mpaucas/netflix-clon",
            demoUrl: "https://prueba1-1579557187583.web.app/Home",
        },
        {
            title: "ShortLink",
            description: "Acortador de URLs con SSR, base de datos PostgreSQL y panel de enlaces.",
            tags: ["React Router 7", "Prisma", "PostgreSQL"],
            imgUrl: shortlinkImg,
            isPrivate: true,
        },
        {
            title: "Página Cardiología",
            description: "Sitio web para una clínica de cardiología, con secciones informativas y diseño responsive.",
            tags: ["HTML", "CSS"],
            imgUrl: cardiologiaImg,
            repoUrl: "https://github.com/mpaucas/PaginaCardiologia",
        },
        {
            title: "Calculadora",
            description: "Calculadora web con operaciones básicas y manejo de estado en JavaScript.",
            tags: ["JavaScript", "HTML", "CSS"],
            imgUrl: calculadoraImg,
            repoUrl: "https://github.com/mpaucas/Calculadora",
        },
        {
            title: "Página del Clima",
            description: "Consulta del clima por ciudad consumiendo una API pública y actualización dinámica.",
            tags: ["JavaScript", "API", "CSS"],
            imgUrl: climaImg,
            repoUrl: "https://github.com/mpaucas/PaginaClima",
        },
        {
            title: "Piedra, Papel o Tijeras",
            description: "Juego clásico contra la máquina con marcador y animaciones en CSS.",
            tags: ["JavaScript", "CSS"],
            imgUrl: piedraImg,
            repoUrl: "https://github.com/mpaucas/Piedra-Papel-y-Tijeras",
        },
        {
            title: "Drag & Drop",
            description: "Interfaz para arrastrar y soltar elementos con HTML5, JavaScript y estilos CSS.",
            tags: ["HTML", "CSS", "JavaScript"],
            imgUrl: dragDropImg,
            repoUrl: "https://github.com/mpaucas/Drag-Drop",
        },
        {
            title: "Estudiantes App",
            description: "Aplicación MVC por capas para la gestión de estudiantes, con migraciones y SQL Server.",
            tags: ["C#", ".NET 7", "SQL Server"],
            imgUrl: estudiantesImg,
            isPrivate: true,
        },
    ];

    return (
        <section className="project" id="projects">
            <Container>
                <Row>
                    <Col size={12}>
                        <h2>Proyectos</h2>
                        <p>
                            Una selección de aplicaciones y sistemas que he construido: frontend con React,
                            backends en .NET y PHP, y proyectos personales donde pruebo nuevas tecnologías.
                        </p>
                        <Row>
                            {projects.map((project) => (
                                <ProjectCard key={project.title} {...project} />
                            ))}
                        </Row>
                    </Col>
                </Row>
            </Container>
            <img className="background-image-right" src={colorSharp2} alt="" />
        </section>
    );
};
