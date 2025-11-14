// cypress.config.js
import { defineConfig } from "cypress";

let lastUserId = null;

 export default {
  e2e: {
    baseUrl: 'http://localhost:5173'
  }
}

