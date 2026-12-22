/// <reference lib="webworker" />

import init, * as cards from "./wasm/open_porker_crypto.js";
import type {
  CryptoWorkerRequest,
  CryptoWorkerResponse,
} from "./worker-protocol.ts";

const MAX_CONTEXT_BYTES = 4_096;
const MAX_AGGREGATE_BYTES = 2_048;
const MAX_DECK_BYTES = 16_384;
const MAX_HELLO_BYTES = 512;
const MAX_REVEAL_BYTES = 512;
const MAX_SHUFFLE_BYTES = 16_384;
const keys = new Map<
  string,
  { readonly key: InstanceType<typeof cards.PlayerKeypair>; readonly context: Uint8Array }
>();
const ready = init(new URL("./wasm/open_porker_crypto_bg.wasm", import.meta.url));

function payloadRecord(payload: unknown): Record<string, unknown> {
  if (!payload || typeof payload !== "object") throw new Error("INVALID_PAYLOAD");
  return payload as Record<string, unknown>;
}

function contextBytes(value: unknown): Uint8Array {
  if (!(value instanceof Uint8Array) || value.length === 0 || value.length > MAX_CONTEXT_BYTES) {
    throw new Error("INVALID_CONTEXT");
  }
  return value;
}

function boundedBytes(value: unknown, maximum: number, code: string): Uint8Array {
  if (!(value instanceof Uint8Array) || value.length === 0 || value.length > maximum) {
    throw new Error(code);
  }
  return value;
}

function boundedInteger(value: unknown, maximum: number, code: string): number {
  if (!Number.isSafeInteger(value) || (value as number) < 0 || (value as number) > maximum) {
    throw new Error(code);
  }
  return value as number;
}

function u32le(value: number): Uint8Array {
  const bytes = new Uint8Array(4);
  new DataView(bytes.buffer).setUint32(0, value, true);
  return bytes;
}

function concat(chunks: readonly Uint8Array[]): Uint8Array {
  const output = new Uint8Array(chunks.reduce((sum, chunk) => sum + chunk.length, 0));
  let offset = 0;
  for (const chunk of chunks) {
    output.set(chunk, offset);
    offset += chunk.length;
  }
  return output;
}

async function sha256Hex(bytes: Uint8Array): Promise<string> {
  const input = new Uint8Array(bytes.length);
  input.set(bytes);
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", input.buffer));
  return [...digest].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function aggregateFromBytes(value: unknown) {
  return cards.AggregatedPublicKeys.deserialize(
    boundedBytes(value, MAX_AGGREGATE_BYTES, "INVALID_AGGREGATE"),
  );
}

function deckFromBytes(value: unknown) {
  const deck = cards.MaskedCards.deserialize(boundedBytes(value, MAX_DECK_BYTES, "INVALID_DECK"));
  if (deck.len() !== 52) {
    deck.free();
    throw new Error("INVALID_DECK_SIZE");
  }
  return deck;
}

function handleId(value: unknown): string {
  if (typeof value !== "string" || !/^wasm-key-[0-9a-f-]{36}$/u.test(value)) {
    throw new Error("INVALID_HANDLE");
  }
  return value;
}

function requireKey(value: unknown) {
  const id = handleId(value);
  const record = keys.get(id);
  if (!record) throw new Error("KEY_NOT_FOUND");
  return { id, record };
}

async function execute(request: CryptoWorkerRequest): Promise<unknown> {
  await ready;
  const payload = payloadRecord(request.payload);
  switch (request.operation) {
    case "BUILD_AGGREGATE": {
      if (!Array.isArray(payload.players) || payload.players.length < 2 || payload.players.length > 6) {
        throw new Error("INVALID_ROSTER");
      }
      const chunks = [u32le(payload.players.length)];
      for (const player of payload.players) {
        const entry = payloadRecord(player);
        const hello = boundedBytes(entry.proof, MAX_HELLO_BYTES, "INVALID_PLAYER_PROOF");
        const context = contextBytes(entry.context);
        chunks.push(u32le(hello.length), hello, u32le(context.length), context);
      }
      const aggregate = cards.AggregatedPublicKeys.buildFromHellos(concat(chunks));
      try {
        return { bytes: aggregate.serialize(), playerCount: payload.players.length };
      } finally {
        aggregate.free();
      }
    }
    case "CREATE_DECK": {
      const deck = cards.open_porker_zero_mask_deck();
      try {
        const bytes = deck.serialize();
        return { bytes, hash: await sha256Hex(bytes), cardCount: deck.len() };
      } finally {
        deck.free();
      }
    }
    case "CARD_HASH": {
      const deck = deckFromBytes(payload.deck);
      try {
        const cardIndex = boundedInteger(payload.cardIndex, 51, "INVALID_CARD_INDEX");
        return { hash: await sha256Hex(deck.get_card(cardIndex)) };
      } finally {
        deck.free();
      }
    }
    case "CREATE_KEY": {
      const context = contextBytes(payload.context).slice();
      const id = `wasm-key-${crypto.randomUUID()}`;
      keys.set(id, { key: new cards.PlayerKeypair(), context });
      return { handleId: id };
    }
    case "PROVE_KEY": {
      const { record } = requireKey(payload.handleId);
      return { bytes: record.key.prove_player(record.context) };
    }
    case "SHUFFLE": {
      const { record } = requireKey(payload.handleId);
      const aggregate = aggregateFromBytes(payload.aggregate);
      try {
        const deck = deckFromBytes(payload.deck);
        try {
          const signerIndex = boundedInteger(payload.signerIndex, 5, "INVALID_SIGNER_INDEX");
          const proofContext = contextBytes(payload.context);
          const inputBytes = deck.serialize();
          const message = aggregate.shuffle_and_remask(record.key, deck, proofContext);
          const output = aggregate.verify_shuffle(signerIndex, deck, message, proofContext);
          try {
            const outputBytes = output.serialize();
            return {
              message,
              output: outputBytes,
              inputHash: await sha256Hex(inputBytes),
              outputHash: await sha256Hex(outputBytes),
              cardCount: output.len(),
            };
          } finally {
            output.free();
          }
        } finally {
          deck.free();
        }
      } finally {
        aggregate.free();
      }
    }
    case "VERIFY_SHUFFLE": {
      const aggregate = aggregateFromBytes(payload.aggregate);
      try {
        const deck = deckFromBytes(payload.deck);
        try {
          const signerIndex = boundedInteger(payload.signerIndex, 5, "INVALID_SIGNER_INDEX");
          const proofContext = contextBytes(payload.context);
          const message = boundedBytes(payload.message, MAX_SHUFFLE_BYTES, "INVALID_SHUFFLE");
          const output = aggregate.verify_shuffle(signerIndex, deck, message, proofContext);
          try {
            const outputBytes = output.serialize();
            return {
              output: outputBytes,
              outputHash: await sha256Hex(outputBytes),
              cardCount: output.len(),
            };
          } finally {
            output.free();
          }
        } finally {
          deck.free();
        }
      } finally {
        aggregate.free();
      }
    }
    case "MAKE_SHARE": {
      const { record } = requireKey(payload.handleId);
      const deck = deckFromBytes(payload.deck);
      const cardIndex = boundedInteger(payload.cardIndex, 51, "INVALID_CARD_INDEX");
      const proofContext = contextBytes(payload.context);
      try {
        return { message: record.key.prove_reveal(deck.get_card(cardIndex), proofContext) };
      } finally {
        deck.free();
      }
    }
    case "RECOVER_CARD": {
      const aggregate = aggregateFromBytes(payload.aggregate);
      try {
        const deck = deckFromBytes(payload.deck);
        try {
          const cardIndex = boundedInteger(payload.cardIndex, 51, "INVALID_CARD_INDEX");
          const proofContext = contextBytes(payload.context);
          if (!Array.isArray(payload.shares) || payload.shares.length < 2 || payload.shares.length > 6) {
            throw new Error("INVALID_SHARE_SET");
          }
          const reveals = aggregate.accumulate_reveals(deck.get_card(cardIndex));
          try {
            for (const share of payload.shares) {
              const entry = payloadRecord(share);
              reveals.add_reveal_with_context(
                boundedBytes(entry.message, MAX_REVEAL_BYTES, "INVALID_REVEAL"),
                proofContext,
              );
            }
            if (!reveals.is_completed()) throw new Error("INCOMPLETE_SHARE_SET");
            return { cardId: reveals.completed_position() };
          } finally {
            reveals.free();
          }
        } finally {
          deck.free();
        }
      } finally {
        aggregate.free();
      }
    }
    case "DESTROY_KEY": {
      const { id, record } = requireKey(payload.handleId);
      record.key.destroy();
      record.key.free();
      record.context.fill(0);
      keys.delete(id);
      return {};
    }
    case "DESTROY_ALL": {
      for (const record of keys.values()) {
        record.key.destroy();
        record.key.free();
        record.context.fill(0);
      }
      keys.clear();
      return {};
    }
  }
}

function publicError(error: unknown): { code: string; message: string } {
  const code = error instanceof Error && /^[A-Z_]+$/u.test(error.message)
    ? error.message
    : "CRYPTO_OPERATION_FAILED";
  return { code, message: code };
}

let queue = Promise.resolve();
self.addEventListener("message", (event: MessageEvent<CryptoWorkerRequest>) => {
  const request = event.data;
  queue = queue.then(async () => {
    let response: CryptoWorkerResponse;
    try {
      if (!request || request.kind !== "request" || typeof request.requestId !== "string") {
        throw new Error("INVALID_REQUEST");
      }
      response = {
        kind: "response",
        requestId: request.requestId,
        ok: true,
        payload: await execute(request),
      };
    } catch (error) {
      response = {
        kind: "response",
        requestId: typeof request?.requestId === "string" ? request.requestId : "invalid",
        ok: false,
        error: publicError(error),
      };
    }
    self.postMessage(response);
  });
});
