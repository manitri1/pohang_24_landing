import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

const config = [
  {
    ignores: [".next/**", "node_modules/**", ".nodeenv/**", "data/**"],
  },
  ...nextCoreWebVitals,
];

export default config;
