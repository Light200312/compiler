import axios from "axios";
import url from "../url";
// Define the endpoint once
const SERVER_ENDPOINT = import.meta.env.VITE_SERVER_ENDPOINT;

class ProgessService {
  constructor() {}

  getProgress = async () => {
    try {
      const userProgress = await axios.get(
        `${url}/progress/get`, // <-- Fixed
        { withCredentials: true }
      );
      return userProgress;
    } catch (error) {
      throw error;
    }
  };
}

export const progressService = new ProgessService();