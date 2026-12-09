import { Container, Row, Col } from "react-bootstrap";
import { Github, Linkedin, EnvelopeFill } from "react-bootstrap-icons";
import logo from "../assets/img/logo.svg";

export const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row className="align-items-center">
          <Col size={12} sm={6}>
            <img src={logo} alt="Logo Michael Paucas" />
          </Col>
          <Col size={12} sm={6} className="text-center text-sm-end">
            <div className="social-icon">
              <a href="https://github.com/mpaucas" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
              <a href="https://www.linkedin.com/in/michael-paucas-895695192/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              <a href="mailto:mpaucas@gmail.com" aria-label="Correo electrónico"><EnvelopeFill /></a>
            </div>
            <p>© {new Date().getFullYear()} Michael Paucas. Todos los derechos reservados.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}
