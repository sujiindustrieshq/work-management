import Pocketbase from 'pocketbase';

const POCKETBASE_API_URL = "http://localhost:8090";

const pocketbaseClient = new Pocketbase(POCKETBASE_API_URL);

pocketbaseClient.autoCancellation(false);

export default pocketbaseClient;
export { pocketbaseClient };