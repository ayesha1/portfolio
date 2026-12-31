/* The prompt used in Google Flow. The last line changes for each emotion or state. */
export const videoPrompt = `**Character and camera consistency:**

Keep the exact same bird character, proportions, facial features, colors, materials, lighting, and background throughout the animation.

**Camera constraints:**
- Camera must remain completely stationary.
- No zooming, panning, tilting, rotating, or reframing.
- Maintain the exact same camera angle, perspective, and distance.
- Keep the bird centered in the exact same position.
- No camera cuts or transitions.

**Character movement constraints:**
- Keep the bird's head in approximately the same position throughout the animation.
- Avoid large head tilts, rotations, or sudden movements.
- Keep body position, scale, and silhouette consistent.
- Prioritize facial expressions, eye movements, blinking, beak movement, and subtle wing gestures.
- Use very small, controlled movements with smooth easing.
- Avoid bouncing, jumping, spinning, or excessive body movement unless explicitly requested.
- Maintain natural breathing and subtle feather movement.

**Animation style:**
Minimal, polished, expressive micro-animations. The character should feel alive through small, intentional gestures rather than exaggerated cartoon movements.

**Technical requirements:**
- Duration: 1–3 seconds.
- Smooth animation with natural easing.
- Seamless return to the neutral idle pose.
- Fixed composition and framing.
- No changes to the environment or lighting.

**Seamless Loop Requirements:**

- Use the provided starting image as the exact first frame and visual reference.
- The animation must begin from the exact original starting pose.
- Animate only the specified facial features or subtle body parts.
- Gradually return every animated feature to its original position and expression.
- The final frame must visually match the starting image exactly.
- Create a perfectly seamless, continuous loop with no visible transition, jump, flicker, or reset.
- Maintain identical camera angle, framing, character scale, lighting, and background throughout.
- Do not move the character's overall position.
- Keep head movement extremely minimal or completely stationary.
- Ensure the animation can repeat indefinitely without a noticeable interruption.

**Important:** Frame 1 and the final frame must match in composition, character positioning, and expression. The animation should feel like a temporary expression that naturally returns to the original idle state.


Gently wave one wing without moving the body or head as if waving goodbye`
