import { Col } from "react-bootstrap";

export const ProjectCard = ({
    title,
    description,
    imgUrl,
    tags = [],
    demoUrl,
    repoUrl,
    isPrivate = false,
}) => {
    return (
        <Col sm={6} md={4}>
            <div className="proj-imgbx">
                <img src={imgUrl} alt={`Portada del proyecto ${title}`} loading="lazy" />
                <div className="proj-txtx">
                    <h4>{title}</h4>
                    <span className="proj-desc">{description}</span>
                    {tags.length > 0 && (
                        <div className="proj-tags">
                            {tags.map((tag) => (
                                <span className="proj-tag" key={tag}>
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}
                    <div className="proj-links">
                        {demoUrl && (
                            <a href={demoUrl} target="_blank" rel="noreferrer">
                                Ver demo
                            </a>
                        )}
                        {repoUrl && (
                            <a href={repoUrl} target="_blank" rel="noreferrer">
                                Código
                            </a>
                        )}
                        {isPrivate && <span className="proj-private">Proyecto privado</span>}
                    </div>
                </div>
            </div>
        </Col>
    );
};

