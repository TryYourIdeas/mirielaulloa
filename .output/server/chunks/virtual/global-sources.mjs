const sources = [
    {
        "context": {
            "name": "@nuxt/content@v3:urls",
            "description": "Generated from your markdown files.",
            "tips": [
                "No collections found. Make sure your content collections have a `path` field."
            ]
        },
        "fetch": "/__sitemap__/nuxt-content-urls.json",
        "sourceType": "app"
    },
    {
        "context": {
            "name": "nuxt:pages",
            "description": "Generated from your static page files.",
            "tips": [
                "Can be disabled with `{ excludeAppSources: ['nuxt:pages'] }`."
            ]
        },
        "urls": [
            {
                "loc": "/admin/articles"
            },
            {
                "loc": "/admin/authenticated"
            },
            {
                "loc": "/admin/login"
            },
            {
                "loc": "/admin/not-authenticated"
            },
            {
                "loc": "/admin"
            },
            {
                "loc": "/articles"
            },
            {
                "loc": "/"
            }
        ],
        "sourceType": "app"
    }
];

export { sources };
//# sourceMappingURL=global-sources.mjs.map
