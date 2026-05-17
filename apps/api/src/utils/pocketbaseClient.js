import dotenv from 'dotenv';
dotenv.config();

import Pocketbase from 'pocketbase';
import logger from './logger.js';

const POCKETBASE_HOST = 'http://localhost:8090';

async function waitForHealth({ retries = 10, delayMs = 1000 } = {}) {
    for (let i = 1; i <= retries; i++) {
        try {
            const response = await fetch(
                `${POCKETBASE_HOST}/api/health`,
                { method: 'HEAD' }
            );

            if (response.ok) {
                return;
            }
        } catch {
            // ignore and retry
        }

        logger.warn(`PocketBase not ready, retrying (${i}/${retries})...`);

        await new Promise((r) => setTimeout(r, delayMs));
    }

    throw new Error(
        `PocketBase health check failed after ${retries} retries`
    );
}

const pocketbaseClient = new Pocketbase(POCKETBASE_HOST);

pocketbaseClient.autoCancellation(false);

// Disable automatic superuser login for now
pocketbaseClient.beforeSend = async function (url, options) {
    return { url, options };
};

(async () => {
    try {
        await waitForHealth();

        logger.info('PocketBase client initialized successfully');
    } catch (err) {
        logger.error(
            'Failed to initialize PocketBase client:',
            err
        );

        process.exit(1);
    }
})();

export default pocketbaseClient;
export { pocketbaseClient };