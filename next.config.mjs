// Send /api requests to the Express server, so cookies stay on one domain
export default {
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${process.env.SERVER_URL}/api/:path*` }];
  },
};
