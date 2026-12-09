# Hosteliyaz

A responsive React + Vite service-provider directory with individual photo/video portfolio libraries and WhatsApp contact links.

## Run locally

```bash
npm install
npm run dev
```

Open the forwarded port shown by Codespaces (usually 5173).

## Add your own providers

Edit `src/providers.js`. Each provider has:
- `id`: unique number
- `name`: person's or business's name
- `service` and `category`
- `rate` and `rateUnit`
- `location` and `description`
- `whatsapp`: country code + phone number, digits only
- `cover`: profile/card image path or image URL
- `gallery`: list of `{ type: "image" | "video", src, caption }` items

For local files, put media inside `public/media/` and reference them like `/media/my-photo.jpg` or `/media/my-video.mp4`. For videos, optionally add `poster` as a thumbnail image.

Replace the demo providers and demo media URLs with information and media you have permission to publish. Use a unique `id` for every provider.

## Build for deployment

```bash
npm run build
```

The production site is generated in `dist/`.
