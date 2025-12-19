import axios from 'axios';

export const api = axios.create({
    baseURL: "http://localhost.3000/api"
});

export const getDecks = (format) => {
    return api.get(`./decks${format ? `?format=${format}` : ""}`);
};