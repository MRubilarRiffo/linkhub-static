import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/global.css';
import profilesData from './data/profiles.json';
import siteData from './data/site.json';
import { App, resolveRoute } from './App.jsx';

const pathname = window.location.pathname;
const route = resolveRoute(pathname, profilesData, siteData);
document.documentElement.dataset.theme = route.theme.themeMode;

const rootElement = document.getElementById('root');
const appElement = (
    <StrictMode>
        <App pathname={pathname} profiles={profilesData} site={siteData} />
    </StrictMode>
);

const hasPrerenderedContent =
    rootElement.hasChildNodes() && rootElement.firstChild?.nodeType !== Node.COMMENT_NODE;

if (hasPrerenderedContent) {
    hydrateRoot(rootElement, appElement);
} else {
    document.title = route.meta.title;
    createRoot(rootElement).render(appElement);
}
