import axios from 'axios';
import { BaseURL } from '../utilities/CommonService'

const client = axios.create({
    baseURL: BaseURL
});

const fetchAPI = async ({ ...options }) => {
    client.defaults.withCredentials = true;
    client.defaults.signal = options?.signal ? options.signal : undefined;
    const onSuccess = (response) => response;
    const onError = (error) => {
        return error;
    }

    return client(options).then(onSuccess).catch(onError);
}

export default fetchAPI;