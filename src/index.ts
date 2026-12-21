/**
 * xrelly-baileys — WhatsApp Web & Multi-device library (fork of Baileys / wbails-v2)
 * Protocol: WhatsApp Android 2.27.2.2
 * Forked by: xrelly
 *
 * WAProto base: https://github.com/XazepysK/wbails-v2 (WAProto v2.3000.1052536159)
 * Futureproof additions from adb + smali/dex analysis of com.whatsapp 2.27.2.2
 */

// --- wbails-v2 WAProto base (untouched) ---
export * from '../WAProto/index.js'

// --- Futureproof augmentation (2.27.2.2 fields from dex analysis) ---
export {
  FutureProofMessage,
  ChatModeFutureProof,
  ChatModeFutureProofEnum,
  ChatFutureProofSignal,
  IncomingChatFutureProofValues,
  AugmentedMessage,
  AugmentedMessageContextInfo,
  AugmentedWebMessageInfo,
  AugmentedChat,
  FUTUREPROOF_FIELD_NUMBERS,
  createFutureProofMessageRuntime,
  type FutureProofMessageRuntime,
} from './futureproof'

// --- Minimal WASocket stub (full socket impl not bundled in this package) ---
export type WASocket = {
  /** Send a raw relay message (isSecret = true for stealth / futureproof) */
  relayMessage(target: string, msg: any, opts?: { isSecret?: boolean }): Promise<any>
  /** Connection state */
  readonly state: any
}

export const makeWASocket = (opts?: any): WASocket => ({
  relayMessage: async (_target: string, _msg: any, _opts?: any) => {
    throw new Error('xrelly-baileys: socket impl not bundled in this package')
  },
  state: {},
})

export default makeWASocket
