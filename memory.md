# Project Memory

## Current Status
- Successfully redesigned NeurroxAI landing page matching the Autonix reference light aesthetic.
- Engineered a custom native 3D companion robot in Three.js / React Three Fiber matching the reference character design (structure, texture, gloss, dual ear stripes, chest ring, inverted-U eyes, smile, and real-time mouse-driven head tracking).
- Verified production build and live Vite development server running on `http://localhost:8080/`.
- **Latest Action**: Completely removed the hand wave animation per the user's request, leaving the robot in its default safe pose to permanently resolve all mesh detachment issues. Head-tracking and chest ring glow animations are preserved.


- Redesigned FeaturesSection to use a 3D animated coverflow carousel based on user-provided reference.
- Implemented framer-motion based interactive sliding cards with blur, scale, and layout animations.

- Redesigned IntegrationsSection ('All Your Tools, Perfectly Connected') to use a scattered, orbiting layout of 3D floating bubbles around central text, matching a user-provided image. Applied neumorphic CSS shadows and infinite gentle floating animations via framer-motion.

- Refactored ServicesSection ('AI Solutions That Scale Your Business') to use the vertical timeline layout (mobile style) across all screen sizes globally, removing the complex wavy horizontal grid.

- Audited and optimized website responsiveness for mobile layout.
- Hid navigation arrows on mobile in FeaturesSection to prevent UI overlaps with content.
- Adjusted padding in FeaturesSection to ensure cards don't horizontally overflow the screen width constraints.
- Verified global horizontal overflow hidden rules on html/body.

- Scaled up the 3D GreetingRobot specifically in the mobile HeroSection by adding a scale prop and adjusting its mobile container dimensions.

- Removed excessive vertical padding/spacing on mobile devices across the entire website.
- Optimized global '.section-padding' in index.css from py-20 to py-12 on mobile.
- Reduced bottom margins and redundant spacing on section headers globally.

- Applied mobile-app-ui-design skill principles to the Hero section:
  - Hid social proof/ratings on mobile devices to reduce clutter and focus on the primary action.
  - Redesigned the mobile CTA button to be a full-width block with a 56px height and rounded squircle shape, optimizing the thumb zone interactions.
  - Kept all tablet and laptop styling intact.
- Removed the CaseStudySection (Testimonial from Sarah Johnson) and CtaSection (Schedule a free strategy call) from the landing page as requested by the user.
- Implemented left hand waving animation after a 2-second delay per user request. Modified GreetingRobot.tsx to animate ARM_L and start the cycle after t > 2.0s.
- Reverted the waving animation from the left arm back to the right arm (using the 'NULL for Animation arm' object with the pivot compensator), while maintaining the 2-second start delay per user request.
