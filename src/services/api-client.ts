// src/services/api-client.ts
import axios from "axios";

export default axios.create({
  baseURL: "https://api.rawg.io/api",  
  params: { key: "33e14a94f9e24f058097af10be2e3cc0" },
});
