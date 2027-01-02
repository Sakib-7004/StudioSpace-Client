const nextConfig={
  async rewrites(){
    return[
      {
        source:"/api/:path*",
        destination:`${process.env.SERVER_URL}/api/:path*`,
      },
    ];
  },
};
export default nextConfig;
