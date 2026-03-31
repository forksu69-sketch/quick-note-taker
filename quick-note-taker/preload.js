const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("api", {
  saveNote: (note) => {
    localStorage.setItem("note", note);
  },
  getNote: () => {
    return localStorage.getItem("note") || "";
  },
});