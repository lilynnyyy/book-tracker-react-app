import React from "react";
import { Modal, Button } from "react-bootstrap";

export default function ConfirmModal({ show, onClose, onConfirm, message }) {
  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title className="modal-title-custom">Confirm Action</Modal.Title>
      </Modal.Header>
      <Modal.Body style={{ fontSize: "1rem", color: "#3e2f2a" }}>
        {message || "Are you sure?"}
      </Modal.Body>
      <Modal.Footer className="addedit-footer">
        <Button
          variant="outline-secondary"
          onClick={onClose}
          className="btn-cancel"
        >
          Cancel
        </Button>
        <Button onClick={onConfirm} className="btn-delete-small">
          Yes, Delete
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
