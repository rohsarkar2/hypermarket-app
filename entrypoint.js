// Import required polyfills first
import "fast-text-encoding";
import "react-native-get-random-values";
import "@ethersproject/shims";

// Buffer polyfill for Solana
import { Buffer } from "buffer";
global.Buffer = Buffer;

// Then import the main entry point
import "./index.js";
