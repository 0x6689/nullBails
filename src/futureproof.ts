/**
 * xrelly-baileys — Futureproof augmentation for WAProto (wbails-v2 base)
 * WhatsApp Android 2.27.2.2 futureproof fields added on top of Xazepysk's WAProto.
 *
 * These types extend wbails-v2's proto.Message, proto.MessageContextInfo,
 * and proto.WebMessageInfo with the new 2.27.2.2 futureproof fields found via
 * adb + smali/dex analysis.
 */

import type { proto } from '../WAProto/index.js'

type BaseMessage = proto.Message
type BaseMessageContextInfo = proto.MessageContextInfo
type BaseWebMessageInfo = proto.WebMessageInfo

// ============================================================================
// New futureproof message types (not in wbails-v2 base)
// ============================================================================

export interface FutureProofMessage {
  message?: BaseMessage
}

export interface ChatModeFutureProof {
  chatMode?: ChatModeFutureProofEnum
}

export type ChatModeFutureProofEnum = 'NOTIFIED' | 'READ_ONLY' | 'BLOCKED'

export interface ChatFutureProofSignal {
  chatRowId?: number | bigint
  fpVersion?: number
  fpType?: number
  chatMode?: number
  fpBlob?: Uint8Array
  parsable?: boolean
}

export interface IncomingChatFutureProofValues {
  fpVersion?: number
}

// ============================================================================
// Augmented Message — add futureproof fields to wbails-v2's Message
// ============================================================================
export interface AugmentedMessage extends BaseMessage {
  // Field 139: vpcRequestMessage (NEW in 2.27.2.2)
  vpcRequestMessage?: any
  // Field 140: instantVideoMessage (NEW in 2.27.2.2)
  instantVideoMessage?: any
  // Field 141: paymentDetailsMessage (NEW in 2.27.2.2)
  paymentDetailsMessage?: any
  // Field 142: audioStickerPackMessage (NEW in 2.27.2.2 — FutureProofMessage wrapper)
  audioStickerPackMessage?: FutureProofMessage
  // Field 95 statusAddYours — REMOVED in 2.27.2.2 (kept for reference, optional)
  statusAddYours?: any
}

// ============================================================================
// Augmented MessageContextInfo — add field 23 chatModeFutureProof
// ============================================================================
export interface AugmentedMessageContextInfo extends BaseMessageContextInfo {
  // Field 23: chatModeFutureProof (NEW in 2.27.2.2)
  chatModeFutureProof?: ChatModeFutureProofEnum
}

// ============================================================================
// Augmented WebMessageInfo — add field 85 groupHistoryLastCountedMessageTimestamp
// ============================================================================
export interface AugmentedWebMessageInfo extends BaseWebMessageInfo {
  // Field 85: groupHistoryLastCountedMessageTimestamp (NEW in 2.27.2.2)
  groupHistoryLastCountedMessageTimestamp?: number | bigint
}

// ============================================================================
// Augmented Chat — add chatModeFutureProof
// ============================================================================
export interface AugmentedChat {
  chatModeFutureProof?: ChatModeFutureProofEnum
}

// ============================================================================
// Field number reference (from smali/dex analysis)
// ============================================================================
export const FUTUREPROOF_FIELD_NUMBERS = {
  // Message (LX/DAz) — baseline goes to 138 in older builds, 2.27.2.2 adds:
  MESSAGE_VPC_REQUEST: 139,
  MESSAGE_INSTANT_VIDEO: 140,
  MESSAGE_PAYMENT_DETAILS: 141,
  MESSAGE_AUDIO_STICKER_PACK: 142, // FutureProofMessage wrapper
  // MessageContextInfo (LX/DAx)
  MESSAGE_CONTEXT_INFO_CHAT_MODE_FUTURE_PROOF: 23,
  // WebMessageInfo (LX/DAr)
  WEB_MESSAGE_INFO_GROUP_HISTORY_LAST_COUNTED_TIMESTAMP: 85,
} as const

// ============================================================================
// Protobuf runtime registration helpers (for protobufjs dynamic encoding)
// ============================================================================

export interface FutureProofMessageRuntime {
  encode(obj: { message?: Uint8Array }): Uint8Array
  decode(bytes: Uint8Array): { message?: Uint8Array }
}

export function createFutureProofMessageRuntime(protobuf: any): FutureProofMessageRuntime {
  const FPM = protobuf.Type.create('FutureProofMessage', {
    fields: {
      message: { id: 1, type: 'Message', rule: 'optional' },
    },
  })
  return {
    encode: (obj) => FPM.encode(FPM.create(obj)).finish(),
    decode: (bytes) => FPM.decode(bytes),
  }
}
