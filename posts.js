// Add a new post by copying one object below and putting it at the top of the list.
// content is simple HTML: use <p>, <h3>, <ul><li>, <strong>, <code>.
const POSTS = [
  {
    slug: "matching-pattern-gradients",
    title: "Matching Patterns: Why Gradients Decide Your Layout",
    date: "2026-12-22",
    category: "Floorplanning",
    tags: ["Floorplanning", "Routing", "Matching", "Gradients"],
    excerpt: "First-order gradients should cancel to zero, second-order tells you how evenly devices share the centre — and a pattern you cannot route is not a good pattern.",
    content: `
      <p>Today I spent time thinking deeply about <strong>matching patterns</strong> — how we arrange unit devices so that process gradients affect every device equally.</p>
      <h3>First-order gradient: aim for zero</h3>
      <p>The first-order (linear) gradient in X and Y tells us where the centre of each device group sits. If the X and Y values are <strong>zero</strong>, every device group shares the same centre, so a linear process variation across the die affects all of them equally. That is the first thing I check in any pattern.</p>
      <h3>Second-order gradient: share the centre and the edges</h3>
      <p>Zero first-order is not enough. A device placed only in the centre and another placed only at the edges will still mismatch when the variation is quadratic. The second-order (X² and Y²) values should be <strong>close to each other</strong> for all devices. That means every device should have some units near the centre and some units away from it — not rings where one device owns the centre and another owns the boundary.</p>
      <h3>What worked for me today</h3>
      <ul>
        <li><strong>Keep the most sensitive small devices in the middle</strong> of the array, surrounded by the larger devices.</li>
        <li><strong>Group devices into segments of about 8</strong> and distribute those segments evenly, instead of scattering single units everywhere.</li>
        <li><strong>Think in 4 quadrants.</strong> If each quadrant gets an equal share of every device, symmetry does most of the gradient cancellation for you.</li>
        <li><strong>Mirror the second half</strong> of the array. A mirrored section makes the X and Y gradients cancel naturally for even device counts.</li>
        <li><strong>Dummy devices belong at the edges</strong>, not in the middle where they break the symmetry of the active array.</li>
      </ul>
      <h3>The routing lesson</h3>
      <p>The biggest lesson: <strong>a mathematically perfect pattern that you cannot route is not a good pattern.</strong> Fully scattered single units look great in a gradient calculator, but routing them is painful and the extra routing resistance can destroy the matching you were trying to protect. Grouped segments of 8, distributed symmetrically, give clean gradients <em>and</em> a layout you can actually finish.</p>
      <p>Matching is not just about the pattern — it is about the pattern, the gradients, and the routing together.</p>
    `
  }
];
