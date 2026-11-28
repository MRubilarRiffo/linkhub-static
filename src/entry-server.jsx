import { prerenderToNodeStream } from 'react-dom/static';
import { App } from './App.jsx';

/**
 * Renders the React 19 application to static HTML using prerenderToNodeStream.
 */
export async function renderApp(pathname, { profiles, site }) {
    const { prelude } = await prerenderToNodeStream(
        <App pathname={pathname} profiles={profiles} site={site} />,
    );

    const chunks = [];
    for await (const chunk of prelude) {
        chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
    }
    return Buffer.concat(chunks).toString('utf8');
}
