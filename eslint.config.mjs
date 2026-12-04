import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import prettier from 'eslint-config-prettier/flat'
import clerkNext from '@clerk/eslint-plugin/next'

const eslintConfig = defineConfig([
    ...nextVitals,
    ...nextTs,
    prettier,
    {
        plugins: {
            '@clerk/next': clerkNext,
        },
        rules: {
            '@clerk/next/require-auth-protection': [
                'error',
                {
                    protected: [
                        // Protected application pages
                        'src/app/(app)/(protected)/**',

                        // Protected API endpoints
                        'src/app/api/ai/**',
                        'src/app/api/recipes/**',
                    ],
                    public: ['src/app/sign-in/**', 'src/app/sign-up/**'],
                },
            ],
        },
    },
    // Override default ignores of eslint-config-next.
    globalIgnores([
        // Default ignores of eslint-config-next:
        '.next/**',
        'out/**',
        'build/**',
        'next-env.d.ts',
    ]),
])

export default eslintConfig
