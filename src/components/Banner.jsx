import { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { ArrowRightCircle } from "react-bootstrap-icons";
import headerImg from "../assets/img/header-img.svg";
import 'animate.css';
import TrackVisibility from 'react-on-screen';

const ROLES = ["Desarrollador Full Stack", "React & React Router", "Backend .NET / PHP"];

export const Banner = () => {
    const [loopNum, setLoopNum] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [text, setText] = useState("");

    useEffect(() => {
        const fullText = ROLES[loopNum % ROLES.length];

        if (!isDeleting && text === fullText) {
            const pause = setTimeout(() => setIsDeleting(true), 2000);
            return () => clearTimeout(pause);
        }

        if (isDeleting && text === "") {
            const next = setTimeout(() => {
                setIsDeleting(false);
                setLoopNum((current) => current + 1);
            }, 300);
            return () => clearTimeout(next);
        }

        const timer = setTimeout(() => {
            setText(fullText.substring(0, text.length + (isDeleting ? -1 : 1)));
        }, isDeleting ? 40 : 110);

        return () => clearTimeout(timer);
    }, [text, isDeleting, loopNum]);

    const scrollToContact = () => {
        document.getElementById("connect")?.scrollIntoView({ behavior: "smooth" });
    }

    return (
        <section className="banner" id="home">
            <Container>
                <Row className="align-items-center">
                    <Col xs={12} md={6} xl={7}>
                        <TrackVisibility>
                            {({ isVisible }) =>
                                <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
                                    <span className="tagline">Bienvenido a mi portafolio</span>
                                    <h1>{`Hola, soy Michael Paucas `}<br></br><span className="wrap">{text}</span></h1>
                                    <p>
                                        Construyo aplicaciones web de punta a punta: interfaces con React,
                                        APIs y servicios con .NET o PHP, y bases de datos relacionales.
                                    </p>
                                    <button onClick={scrollToContact} type="button">
                                        Hablemos <ArrowRightCircle size={25} />
                                    </button>
                                </div>
                            }
                        </TrackVisibility>
                    </Col>
                    <Col xs={12} md={6} xl={5}>
                        <img src={headerImg} alt="Ilustración de desarrollo web" />
                    </Col>
                </Row>
            </Container>
        </section>
    )
}
