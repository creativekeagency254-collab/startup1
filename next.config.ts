/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'yganovmwgdgmxsymqult.supabase.co',
            },
        ],
    },
};

export default nextConfig;
