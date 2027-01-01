// Necessary Back-End Configuration Properties (using NPM "config")
export default {
  backendServerPort: Number(process.env.BACKEND_PORT),
  backendServerUrl: `http://localhost:${process.env.BACKEND_PORT}`,
  frontendClientPort: Number(process.env.FRONTEND_PORT),
  frontendClientUrl: `http://localhost:${process.env.FRONTEND_PORT}`,
  logLevel: "trace"
};
