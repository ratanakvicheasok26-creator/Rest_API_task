//API helper: every request to the backend goes through here 
const API_URL = '/api';

async function apiRequest (path, options = {}){
    const headers = {};
    if(options.body !== undefined){
        headers['Content-Type'] = 'application/json'
    }
    const response = await fetch(`${API_URL}${path}`, {
        method : options.method ?? 'GET',
        headers : headers,
        body : options.body !== undefined ? JSON.stringify(options.body) : undefined

    });

    const data = await response.json();

    if(!response.ok){
        const error = new Error(data.error ?? `Request failed (status ${response.status}).`)
        error.status = response.status
        throw error;
    }
    
    return data;
}


