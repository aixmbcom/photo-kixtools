import { CONFIG } from './config.js';

const root = `${CONFIG.website}/`;

export const SITE_IDENTITY = {
    projectId: `${root}#project`,
    websiteId: `${root}#website`,
    maintainerId: `${root}about/#maintainer`,
    repository: 'https://aixmb.com/',
    issues: 'https://aixmb.com/',
    maintainerProfile: 'https://aixmb.com/',
    socialProfile: 'https://aixmb.com/',
    updatedDate: '2026-09-17'
};

export const siteGraph = [
    {
        '@type': 'Organization',
        '@id': SITE_IDENTITY.projectId,
        name: 'ShotEasy',
        description: 'ShotEasy free online photo editor and screenshot tools by AI星码.',
        url: root,
        logo: `${root}favicon.svg`,
        sameAs: [SITE_IDENTITY.repository],
        member: { '@id': SITE_IDENTITY.maintainerId }
    },
    {
        '@type': 'Person',
        '@id': SITE_IDENTITY.maintainerId,
        name: 'AI星码',
        url: SITE_IDENTITY.maintainerProfile
    },
    {
        '@type': 'WebSite',
        '@id': SITE_IDENTITY.websiteId,
        name: 'ShotEasy',
        url: root,
        publisher: { '@id': SITE_IDENTITY.projectId },
        about: { '@id': SITE_IDENTITY.projectId }
    }
];

// Prevent user-authored article metadata from closing a JSON-LD script tag.
export const serializeJsonLd = value => JSON.stringify(value).replace(/</g, '\\u003c');
