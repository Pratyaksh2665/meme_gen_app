import React from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { useNavigate } from "react-router-dom";

function MemeCard(props) {
  const navigate = useNavigate();
  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
      <Card className="h-100">
        <Card.Img
          variant="top"
          src={props.img}
          style={{ height: "220px", objectFit: "cover" }}
        />
        <Card.Body>
          <Card.Title>{props.title}</Card.Title>
          <Button
            onClick={(e) => navigate(`/edit?url=${props.img}`)}
            variant="primary"
          >
            Edit
          </Button>
        </Card.Body>
      </Card>
    </div>
  );
}

export default MemeCard;
