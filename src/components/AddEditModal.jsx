import React, { useEffect, useRef, useState } from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";

const STATUS_OPTIONS = ["To Read", "Reading", "Completed"];

export default function AddEditModal({ show, onClose, onSave, editing }) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    cover: "",
    coverName: "",
    rating: 0,
    notes: "",
    tags: "",
    status: "To Read",
  });

  const fileRef = useRef();

  useEffect(() => {
    if (editing) {
      setForm({
        ...editing,
        coverName: editing.coverName || "",
      });
    } else {
      setForm({
        title: "",
        author: "",
        cover: "",
        coverName: "",
        rating: 0,
        notes: "",
        tags: "",
        status: "To Read",
      });
    }
  }, [editing, show]);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert("Image must be under 2MB.");
      return;
    }
    setForm((s) => ({ ...s, coverName: file.name }));

    const reader = new FileReader();
    reader.onload = (ev) => setForm((s) => ({ ...s, cover: ev.target.result }));
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    if (!form.title.trim()) {
      alert("Title is required.");
      return;
    }
    onSave(form);
  };

  return (
    <Modal show={show} onHide={onClose} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title className="modal-title-custom">
          {editing ? "Edit Book" : "Add New Book"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="addedit-modal-body">
        <Form className="addedit-form">
          <Row className="mb-3">
            <Col>
              <Form.Group>
                <Form.Label>Title *</Form.Label>
                <Form.Control
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Enter book title"
                />
              </Form.Group>
            </Col>
            <Col>
              <Form.Group>
                <Form.Label>Author</Form.Label>
                <Form.Control
                  value={form.author}
                  onChange={(e) => setForm({ ...form, author: e.target.value })}
                  placeholder="Enter author's name"
                />
              </Form.Group>
            </Col>
          </Row>

          <Row className="mb-3">
            <Col>
              <Form.Group>
                <Form.Label>Status</Form.Label>
                <Form.Select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col>
              <Form.Group>
                <Form.Label>Rating</Form.Label>
                <Form.Select
                  value={form.rating}
                  onChange={(e) =>
                    setForm({ ...form, rating: Number(e.target.value) })
                  }
                >
                  <option value={0}>No rating</option>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>
                      {n} ★
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <Row className="mb-3">
            <Col>
              <Form.Group>
                <Form.Label>Tags</Form.Label>
                <Form.Control
                  placeholder="e.g. Mystery, Classic, Fantasy"
                  value={form.tags}
                  onChange={(e) => setForm({ ...form, tags: e.target.value })}
                />
              </Form.Group>
            </Col>
            <Col>
              <Form.Group>
                <Form.Label>Cover Image</Form.Label>
                <Form.Control
                  type="file"
                  onChange={handleFile}
                  ref={fileRef}
                  accept="image/*"
                />
                {form.coverName && (
                  <small className="file-info">📎 {form.coverName}</small>
                )}
              </Form.Group>
            </Col>
          </Row>

          <Form.Group>
            <Form.Label>Notes</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Write a short description or thoughts about this book..."
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer className="addedit-footer">
        <Button
          variant="outline-secondary"
          onClick={onClose}
          className="btn-cancel"
        >
          Cancel
        </Button>
        <Button onClick={handleSave} className="btn-save">
          Save
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
