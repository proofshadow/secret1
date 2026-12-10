/**
 * ============================================================================
 * CURLS → MEMORY IMAGE CONFIGURATION
 * ============================================================================
 *
 * Easily replace or add memory images below by updating the `image` path or URL
 * for each curl:
 *
 *   Curl 01 → Memory Image 01  (Crown Crest Curl)
 *   Curl 02 → Memory Image 02  (Upper Temple Coil)
 *   Curl 03 → Memory Image 03  (Cheek-Frame Spiral)
 *   Curl 04 → Memory Image 04  (Mid-Left Cascade)
 *   Curl 05 → Memory Image 05  (Shoulder Ringlet)
 *   Curl 06 → Memory Image 06  (Right Crown Curl)
 *
 * Coordinates are defined in the portrait's native 552 × 960 coordinate space
 * so every SVG curl path stays locked to the exact curl at any viewport size.
 */

export const PORTRAIT_CONFIG = {
  src: './images/portrait.jpg',
  width: 552,
  height: 960,
  alt: 'Warm portrait photograph with curly hair holding hidden memories',
};

export const CURL_MEMORIES = [
  {
    id: 'curl-01',
    label: 'Curl 01',
    memoryLabel: 'Memory 01',
    title: 'Made My Day',
    caption: 'Quiet laughter, warm company, and soft white fur.',
    image: './images/memories/memory-01.jpg',
    origin: { x: 294, y: 120 },
    svgPath:
      'M 224 148 C 214 106, 254 74, 304 76 C 344 78, 368 102, 358 134 C 348 162, 314 166, 282 162 C 254 158, 232 172, 224 148 Z',
    spinePath: 'M 236 142 C 252 104, 304 90, 346 118',
    warmTint: 'rgba(246, 178, 120, 0.34)',
  },
  {
    id: 'curl-02',
    label: 'Curl 02',
    memoryLabel: 'Memory 02',
    title: 'Three-Finger Salute',
    caption: 'Playful poses caught between seconds.',
    image: './images/memories/memory-02.jpg',
    origin: { x: 174, y: 184 },
    svgPath:
      'M 120 206 C 108 158, 144 114, 194 122 C 228 128, 240 166, 226 202 C 212 238, 172 252, 142 238 C 126 230, 124 218, 120 206 Z',
    spinePath: 'M 136 210 C 148 164, 184 138, 216 156',
    warmTint: 'rgba(242, 165, 110, 0.34)',
  },
  {
    id: 'curl-03',
    label: 'Curl 03',
    memoryLabel: 'Memory 03',
    title: 'Motion & Laughter',
    caption: 'Blurred peace signs and an unguarded smile.',
    image: './images/memories/memory-03.jpg',
    origin: { x: 244, y: 292 },
    svgPath:
      'M 218 232 C 248 214, 282 232, 284 268 C 286 304, 270 342, 242 356 C 216 368, 198 340, 204 306 C 210 276, 198 244, 218 232 Z',
    spinePath: 'M 244 238 C 268 264, 260 314, 232 342',
    warmTint: 'rgba(255, 168, 108, 0.38)',
  },
  {
    id: 'curl-04',
    label: 'Curl 04',
    memoryLabel: 'Memory 04',
    title: 'Plaid & Smiles',
    caption: 'Heads tilted close in a quiet doorway frame.',
    image: './images/memories/memory-04.jpg',
    origin: { x: 136, y: 404 },
    // Sweeping mid-left outer & cascade curl cluster (strictly left of cheek/jaw)
    svgPath:
      'M 48 308 C 78 260, 142 268, 172 318 C 202 366, 250 388, 246 446 C 242 496, 192 522, 140 510 C 86 496, 40 454, 34 396 C 30 358, 34 330, 48 308 Z',
    spinePath: 'M 116 296 C 98 354, 134 432, 196 474',
    warmTint: 'rgba(240, 158, 112, 0.35)',
  },
  {
    id: 'curl-05',
    label: 'Curl 05',
    memoryLabel: 'Memory 05',
    title: 'Park Afternoon',
    caption: 'Green grass, iced coffee, and a wide-open laugh.',
    image: './images/memories/memory-05.jpg',
    origin: { x: 214, y: 598 },
    // Lower ringlets cascading down toward the shoulder
    svgPath:
      'M 64 522 C 98 486, 160 510, 198 534 C 244 532, 284 568, 286 616 C 288 666, 246 702, 194 692 C 148 682, 104 636, 62 598 C 44 576, 44 542, 64 522 Z',
    spinePath: 'M 104 546 C 166 576, 224 590, 236 656',
    warmTint: 'rgba(224, 156, 180, 0.34)',
  },
  {
    id: 'curl-06',
    label: 'Curl 06',
    memoryLabel: 'Memory 06',
    title: 'Late Fries & Laughs',
    caption: 'Warm neon overhead and smiles across the table.',
    image: './images/memories/memory-06.jpg',
    origin: { x: 466, y: 158 },
    // Right crown curl above left eyebrow/temple (strictly above y=220)
    svgPath:
      'M 398 134 C 412 100, 468 94, 508 118 C 538 138, 536 184, 508 208 C 482 228, 434 220, 408 192 C 392 174, 390 154, 398 134 Z',
    spinePath: 'M 418 134 C 454 122, 496 140, 506 182',
    warmTint: 'rgba(248, 174, 120, 0.36)',
  },
];
