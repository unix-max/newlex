import { defineConfig } from '@rsbuild/core';
import { pluginTypeCheck } from '@rsbuild/plugin-type-check';
import { pluginReact } from '@rsbuild/plugin-react';

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  plugins: [
    pluginReact(),
    pluginTypeCheck({
      tsCheckerOptions: {
        typescript: {
          tsgo: true, // ⚡ Enables the Go-native checker binary
        },
      },
    }),
  ],
  output: {
    cssModules: {
      // Customize the generated class name format
      localIdentName: '[local]-[hash:base64:12]',
      
      // Export class names in camelCase format (e.g., my-class -> myClass)
      exportLocalsConvention: 'camelCase',
    },
  }
});
