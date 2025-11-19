import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost/book-tracker/backend/",
  headers: {
    "Content-Type": "application/json",
  },
});

export default {
  getBooks: () => API.get("books.php"),
  addBook: (data) => API.post("books.php", data),
  updateBook: (id, data) => API.put(`books.php?id=${id}`, data),
  deleteBook: (id) => API.delete(`books.php?id=${id}`),
};
