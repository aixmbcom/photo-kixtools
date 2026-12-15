import { CONFIG } from './config.js';

const root = `${CONFIG.website}/`;

export const SITE_IDENTITY = {
    projectId: `${root}#project`,
    websiteId: `${root}#website`,
    maintainerId: `${root}about/#maintainer`,
    repository: 'https://github.com/aixmbcom/photo-kixtools',
    issues: 'https://github.com/aixmbcom/photo-kixtools/issues',
    maintainerProfile: 'https://github.com/aixmbcom',
    socialProfile: 'https://aixmb.com/',
    updatedDate: '2026-12-15'
};

export const siteGraph = [
    {
        '@type': 'Organization',
        '@id': SITE_IDENTITY.projectId,
        name: 'KixTools Photo',
        description: 'KixTools Photo is a free, local-first browser toolkit by AI星码 for photo editing, screenshots, image compression, file conversion, PDF tools, OCR, and video or GIF tasks.',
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
        name: 'KixTools Photo',
        url: root,
        publisher: { '@id': SITE_IDENTITY.projectId },
        about: { '@id': SITE_IDENTITY.projectId }
    }
];

// Prevent user-authored article metadata from closing a JSON-LD script tag.
export const serializeJsonLd = value => JSON.stringify(value).replace(/</g, '\\u003c');
