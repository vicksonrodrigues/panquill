import type { NextConfig } from 'next'
import './src/data/env/client'
import './src/data/env/server'
import './src/data/env/database'

const nextConfig: NextConfig = {
    /* config options here */
    /* experimental: {
        globalNotFound: true,
    }, */
    reactStrictMode: true,
    cacheComponents: true,
    turbopack: {
        rules: {
            '*.svg': {
                loaders: ['@svgr/webpack'],
                as: '*.js',
            },
        },
    },
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
            },
            {
                protocol: 'https',
                hostname: 'unsplash.com',
            },
        ],
    },
}

export default nextConfig
