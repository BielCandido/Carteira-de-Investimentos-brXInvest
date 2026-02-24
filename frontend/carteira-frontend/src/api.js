import axios from 'axios';

// Aqui dizemos para o React onde o nosso Java está rodando
export const api = axios.create({
    baseURL: 'http://localhost:8080/investments'
});