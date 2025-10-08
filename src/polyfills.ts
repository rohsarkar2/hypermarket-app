// Essential polyfills for React Native compatibility
import "react-native-get-random-values";
import "react-native-url-polyfill/auto";

// Suppress specific util errors that might still appear
const originalConsoleError = console.error;
console.error = (...args: any[]) => {
  const message = args.join(" ");
  if (message.includes('The "original" argument must be of type Function')) {
    // Suppress this specific error message
    return;
  }
  originalConsoleError.apply(console, args);
};
// Temporarily disabling other polyfills to troubleshoot TypeError
// import { Buffer } from "buffer";
// import * as crypto from "crypto-js";

// Declare global types for TypeScript
declare const global: any;

// Temporarily disabled - Simple Buffer polyfill for React Native
// if (typeof global.Buffer === "undefined") {
//   global.Buffer = Buffer;
// }

// Temporarily disabled - Crypto polyfill for React Native
// if (typeof global.crypto === "undefined") {
//   global.crypto = {
//     getRandomValues: (arr: any) => {
//       if (global.expo && global.expo.Random) {
//         const bytes = global.expo.Random.getRandomBytes(arr.length);
//         for (let i = 0; i < arr.length; i++) {
//           arr[i] = bytes[i];
//         }
//       } else {
//         // Fallback for crypto-js
//         for (let i = 0; i < arr.length; i++) {
//           arr[i] = Math.floor(Math.random() * 256);
//         }
//       }
//       return arr;
//     },
//   };
// }

// Add Node.js module polyfills - temporarily disabled to troubleshoot TypeError
// if (typeof global.require === "undefined") {
//   global.require = (name: string) => {
//     if (name === "crypto") {
//       return crypto;
//     }
//     if (name === "util") {
//       // Provide a minimal util polyfill with deprecate function
//       return {
//         deprecate: (fn: Function, msg?: string) => {
//           // Simple deprecate that just returns the original function
//           return fn;
//         }
//       };
//     }
//     throw new Error(`Module ${name} not found`);
//   };
// }

// Suppress Solana package warnings during development - temporarily disabled
// const originalWarn = console.warn;
// if (typeof originalWarn === 'function') {
//   console.warn = (...args) => {
//     const message = args.join(" ");
//     // Filter out known Solana package warnings that don't affect functionality
//     if (
//       message.includes("@noble/hashes/crypto.js") ||
//       message.includes("rpc-websockets") ||
//       message.includes("Attempted to import the module")
//     ) {
//       return; // Suppress these warnings
//     }
//     originalWarn.apply(console, args);
//   };
// }

export {};
