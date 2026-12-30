# Architectural & Design Decisions

## 2026-09-12: Redesigning Landing Page to Light Mode AI Agent Aesthetic
- Adopted the Autonix-inspired clean light-mode visual layout with soft glowing central AI visual artwork.
- Preserved brand identity as "NeurroxAI" while modernizing navbar, hero section, interactive agent preview widget, social proof ratings, and enterprise integration marquee.

## 2026-09-22: Native 3D Companion Robot Architecture
- Designed and engineered a custom native Three.js / React Three Fiber interactive 3D model mirroring the reference companion robot design.
- Features obsidian piano-black physical material with high clearcoat, dual glowing vertical stripes on ear modules, un-tonemapped pure HDR white emissive facial features (inverted-U eyes, smiling mouth, chest ring), and real-time cursor-tracking head orientation with smooth lerp physics.

## 2026-10-01: 3D Companion Robot Hand Wave & Shoulder Pivot Compensator
- Implemented hand wave gesture matching reference video timing, featuring smooth arm elevation, palm-forward orientation, dynamic side-to-side sway, and emissive color transitions (`#ffffff` <-> `#ff4b6e`).
- Engineered a pristine mathematical shoulder pivot offset compensator (`BASE_ARM_POS` and `PIVOT_OFFSET` derived from GLTF matrix definitions) to calculate shoulder joint position dynamically across all rotations, ensuring zero joint detachment.
