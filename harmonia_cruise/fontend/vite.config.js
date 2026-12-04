import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    fs: {
      allow: [
        fileURLToPath(new URL('.', import.meta.url)),
        fileURLToPath(new URL('../harmonia_cruise_mua_t_u', import.meta.url)),
        fileURLToPath(new URL('../harmonia_cruise_mua_t_u_mobile', import.meta.url)),
        fileURLToPath(new URL('../harmonia_38_chi_ti_t_du_thuy_n', import.meta.url)),
        fileURLToPath(new URL('../harmonia_38_chi_ti_t_mobile', import.meta.url))
      ]
    }
  }
});
