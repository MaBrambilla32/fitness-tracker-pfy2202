
const { TextEncoder, TextDecoder } = require('node:util');
const {
  ReadableStream,
  WritableStream,
  TransformStream
} = require('node:stream/web');
const {
  MessageChannel,
  MessagePort,
  BroadcastChannel
} = require('node:worker_threads');
const { Blob, File } = require('node:buffer');

Object.assign(globalThis, {
  TextEncoder,
  TextDecoder,
  ReadableStream,
  WritableStream,
  TransformStream,
  MessageChannel,
  MessagePort,
  BroadcastChannel,
  Blob,
  File
});

const { Request, Response, Headers, fetch } = require('undici');

Object.assign(globalThis, {
  Request,
  Response,
  Headers,
  fetch
});
