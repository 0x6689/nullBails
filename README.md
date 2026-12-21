# xrelly-baileys

Baileys fork by **xrelly** — WhatsApp Web & Multi-device library dengan **WhatsApp 2.27.2.2** futureproof message types.

Fork dari [wbails-v2 (Xazepysk)](https://github.com/XazepysK/wbails-v2). WAProto diambil langsung dari Xazepysk (tidak ditulis ulang). Diganti nama jadi `xrelly-baileys` (baileys milik xrelly).

## Protocol Version

- **WhatsApp 2.27.2.2** (versionCode `270200200`, targetSdk 37)
- Di-analisis via `adb` + smali/dex pada `com.whatsapp` dan `com.whatsapp.w4b` (keduanya 2.27.2.2 di device)
- WAProto base: `Xazepysk/wbails-v2` (WAProto v2.3000.1052536159)

## WAProto (bawaan Xazepysk, tidak diubah)

File-file di bawah `WAProto/` diunduh langsung dari `Xazepysk/wbails-v2` dan **tidak ditimpa**:

| File | Ukuran | Sumber |
|------|--------|--------|
| `WAProto/WAProto.proto` | 275,635 bytes | https://github.com/XazepysK/wbails-v2 |
| `WAProto/index.js` | 7,341,067 bytes | https://github.com/XazepysK/wbails-v2 |
| `WAProto/index.d.ts` | 1,262,525 bytes | https://github.com/XazepysK/wbails-v2 |

## Futureproof Baru di 2.27.2.2 (ditambahkan di atas WAProto Xazepysk)

File `WAProto/futureproof.proto` + `src/futureproof.ts` menambahkan type/type berikut di atas base Xazepysk:

### Message (LX/DAz) — field baru

| Field | Nama | Tipe | Keterangan |
|-------|------|------|------------|
| 139 | `vpcRequestMessage` | Message | Baru |
| 140 | `instantVideoMessage` | Message | Baru |
| 141 | `paymentDetailsMessage` | Message | Baru |
| 142 | `audioStickerPackMessage` | `FutureProofMessage` | **Baru — wrapper futureproof** |

Field `95` (`statusAddYours`) **dihapus** di 2.27.2.2.

### MessageContextInfo (LX/DAx) — field baru

| Field | Nama | Tipe | Keterangan |
|-------|------|------|------------|
| 23 | `chatModeFutureProof` | int32 | Enum: NOTIFIED=1, READ_ONLY=2, BLOCKED=3 |

### WebMessageInfo (LX/DAr) — field baru

| Field | Nama | Tipe | Keterangan |
|-------|------|------|------------|
| 85 | `groupHistoryLastCountedMessageTimestamp` | uint64 | Baru |

### Tipe baru (tidak ada di base Xazepysk)

- `FutureProofMessage` — wrapper (field 1 = inner `Message`)
- `ChatModeFutureProof` — enum NOTIFIED / READ_ONLY / BLOCKED
- `ChatFutureProofSignal` — record DB (`chat_future_proof_signal`)
- `IncomingChatFutureProofValues` — nilai dari stanza `chat-future-proof/`

## Sistem Chat Future Proof Baru (2.27.2.2, 0 hit di baseline 2495)

- Tabel SQLite `chat_future_proof_signal`: `chat_row_id, fp_version, fp_type, chat_mode, fp_blob, parsable`
- Tabel `message_future`: `version, data, future_message_type, future_proof_stanza, edit_version, message_stanza_data`
- XMPP stanza `future_proof_stanza` / `chat-future-proof/`
- `ChatFutureProofManager`, `ChatFutureProofIncomingListener`, `FutureProofXmppStateObserver`
- Future message store / `FutureProofMessageHandler`
- Enum mode: `NOTIFIED`, `READ_ONLY`, `BLOCKED`

## Penggunaan

```ts
import makeWASocket from 'xrelly-baileys'
import type { AugmentedMessage, FutureProofMessage, FUTUREPROOF_FIELD_NUMBERS } from 'xrelly-baileys'

const sock = makeWASocket({ printQRInTerminal: true })

// Contoh pesan dengan futureproof type baru (field 142)
const msg: AugmentedMessage = {
  conversation: 'Halo dari xrelly-baileys',
  audioStickerPackMessage: {
    message: { conversation: 'pesan futureproof di dalam' },
  } as FutureProofMessage,
}

await sock.relayMessage('62882000005655@s.whatsapp.net', msg, { isSecret: true })

// Akses WAProto base dari Xazepysk
import { proto } from 'xrelly-baileys/WAProto'
console.log(proto.Message)
```

## Build

```bash
cd xrelly-baileys
npm install
npm run build
```

## Struktur Proyek

```
xrelly-baileys/
├── package.json              # Fork dari wbails-v2, nama xrelly-baileys
├── tsconfig.json
├── .gitignore
├── README.md
├── WAProto/                  # Base dari Xazepysk/wbails-v2 (tidak diubah)
│   ├── WAProto.proto         # Proto asli Xazepysk
│   ├── index.js              # Protobuf runtime asli Xazepysk
│   ├── index.d.ts            # TypeScript declarations asli Xazepysk
│   └── futureproof.proto     # Tambahan futureproof 2.27.2.2
├── src/
│   ├── index.ts              # Entry point: re-export WAProto + futureproof
│   └── futureproof.ts        # Type augmentation untuk field 2.27.2.2
└── lib/                      # Output build (tsc)
```

## Disclaimer

Kode ini untuk **penelitian keamanan dan analisis crash** pada perangkat milik sendiri. Tidak untuk digunakan untuk menyerang orang lain tanpa izin.
