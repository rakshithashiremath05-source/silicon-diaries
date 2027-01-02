// Add a new post by copying one object below and putting it at the top of the list.
// content is simple HTML: use <p>, <h3>, <ul><li>, <strong>, <code>.
const POSTS = [
  {
    slug: "routing-why-wires-travel-in-layers",
    title: "Routing: Why Wires on a Chip Travel in Layers",
    date: "2027-01-02",
    category: "Routing",
    tags: ["Routing", "Metal Layers", "Vias", "Layout"],
    excerpt: "A chip has far too many connections to draw on one flat surface. So its wires travel on stacked metal layers, joined by tiny connections called vias.",
    content: `
      <p>Imagine trying to connect every pin in a busy city using roads drawn on a single sheet of paper. Roads would cross each other everywhere, and at every crossing it would be unclear whether they join or simply pass over one another. A chip has the same problem, with millions of connections. The answer is <strong>routing in layers</strong>: the wires are drawn on several stacked sheets of metal, one above another.</p>
      <h3>What is a metal layer?</h3>
      <p>Above the transistors, a chip is built up layer by layer. Each <strong>metal layer</strong> is a thin sheet of metal in which wires are patterned, separated from the layers above and below by insulating material. The lowest layers, closest to the transistors, are thin and tightly spaced, which suits short local connections. The higher layers are usually thicker and more widely spaced, which suits long connections and power lines that must carry more current.</p>
      <h3>How does a wire change layers?</h3>
      <p>A wire that needs to move from one layer to another uses a <strong>via</strong>: a small vertical connection through the insulation between two layers. Think of a building with several floors. The metal layers are the floors, the wires are corridors on each floor, and the vias are the staircases between them. A single connection on a chip may travel along one layer, climb through a via, travel further on another layer, and climb again before it arrives.</p>
      <h3>Why layers also help with direction</h3>
      <p>On many chips, neighbouring metal layers are given preferred directions: one layer runs mostly horizontally, the next mostly vertically. This simple rule keeps wires organised, reduces unnecessary crossings on the same layer, and makes it far easier for both engineers and routing tools to find a clear path.</p>
      <h3>What can go wrong</h3>
      <ul>
        <li><strong>Congestion.</strong> If too many wires want the same area, there is no clear path left. Good floorplanning leaves routing space where it will be needed.</li>
        <li><strong>Resistance.</strong> Thin, long wires resist the flow of current, which can slow signals and drop voltage. Long routes often move up to thicker layers to reduce this.</li>
        <li><strong>Too many vias.</strong> Every via adds a little resistance too, so a route that keeps changing layers for no reason is slower than a direct one.</li>
      </ul>
      <h3>A simple way to remember</h3>
      <p><strong>Routing is a city built in storeys: wires run along metal layers, and vias are the staircases between them.</strong> Layers turn an impossible flat tangle into an organised three-dimensional network.</p>
    `
  },
  {
    slug: "floorplanning-noisy-and-quiet-blocks",
    title: "Floorplanning: Why Noisy and Quiet Blocks Need Their Own Corners",
    date: "2027-01-01",
    category: "Floorplanning",
    tags: ["Floorplanning", "Analog Layout", "Noise", "Placement"],
    excerpt: "Digital blocks switch fast and make electrical noise. Analog blocks listen to tiny signals. A good floorplan keeps them apart before routing even begins.",
    content: `
      <p>Not all blocks on a chip behave the same way. <strong>Digital blocks</strong> switch on and off very fast, thousands or millions of times a second. <strong>Analog blocks</strong> often work with very small, delicate signals. If the two sit too close together, the busy digital side can disturb the quiet analog side. Deciding where each block sits, so this does not happen, is part of <strong>floorplanning</strong>.</p>
      <h3>Why does switching make noise?</h3>
      <p>Every time a digital circuit switches, it suddenly pulls current from the power supply. That sudden pull can make the supply voltage wobble a little, and it can also send small disturbances through the silicon itself, which is shared by everything on the chip. These disturbances are tiny — but an analog circuit that is measuring a very small signal can still notice them.</p>
      <h3>What a good floorplan does about it</h3>
      <ul>
        <li><strong>Give sensitive blocks distance.</strong> The most delicate analog blocks are placed away from fast digital logic and from busy input-output pins, so noise has further to travel and becomes weaker on the way.</li>
        <li><strong>Keep related quiet blocks together.</strong> Analog blocks that work with each other sit near each other, so their sensitive connections stay short.</li>
        <li><strong>Plan separate power paths.</strong> Analog and digital supplies are often routed separately and only joined carefully, so digital current surges do not flow through the analog supply.</li>
        <li><strong>Leave room for protection.</strong> Space is kept around sensitive areas for guard rings and other structures that help block disturbances travelling through the silicon.</li>
      </ul>
      <h3>Why this must be decided early</h3>
      <p>Once blocks are placed and wires are routed, moving a block means redoing a lot of work. Noise problems found late are painful to fix. That is why the noisy-versus-quiet question is answered on the first map of the chip, not at the end.</p>
      <h3>A simple way to remember</h3>
      <p><strong>Let the noisy blocks be noisy in their own corner, and give the quiet blocks a calm corner of their own.</strong> Good floorplanning is partly about distance — and distance is cheapest before anything is drawn.</p>
    `
  },
  {
    slug: "semiconductor-physics-pn-junction",
    title: "The PN Junction: Where Two Types of Silicon Meet",
    date: "2026-12-31",
    category: "Semiconductor Physics",
    tags: ["Semiconductor Physics", "PN Junction", "Diode", "Depletion Region"],
    excerpt: "Put p-type and n-type silicon together and something useful happens at the border. That border is the pn junction, and it sits inside almost every device on a chip.",
    content: `
      <p>Silicon can be made <strong>p-type</strong>, with extra holes, or <strong>n-type</strong>, with extra electrons. On their own, both simply conduct electricity. The interesting part begins when the two are placed side by side in one piece of silicon. The border between them is called a <strong>pn junction</strong>.</p>
      <h3>What happens at the border?</h3>
      <p>Electrons from the n-side and holes from the p-side are attracted towards each other, so some of them cross the border and cancel each other out. This leaves a thin region near the border with almost no free electrons or holes. It is called the <strong>depletion region</strong>, because it is depleted — emptied — of charge carriers.</p>
      <p>The depletion region also creates a small built-in electric field. That field pushes back against more carriers crossing, so the movement soon balances itself. The junction then sits quietly, with a barrier in the middle.</p>
      <h3>Forward bias: the barrier comes down</h3>
      <p>If we apply a voltage that pushes electrons from the n-side towards the p-side, the barrier becomes smaller. Once the voltage is high enough — around 0.7 volts for a typical silicon junction — carriers cross easily and current flows. This is called <strong>forward bias</strong>.</p>
      <h3>Reverse bias: the barrier grows</h3>
      <p>If we apply the voltage the other way, the barrier becomes larger and the depletion region becomes wider. Almost no current flows, apart from a very small leakage. This is called <strong>reverse bias</strong>. A device that conducts in one direction and blocks in the other is a <strong>diode</strong> — and a diode is, at its heart, one pn junction.</p>
      <h3>Why this matters for every chip</h3>
      <ul>
        <li><strong>Transistors contain pn junctions.</strong> The source and drain of a transistor form junctions with the well or substrate around them, and those junctions must stay reverse biased in normal operation.</li>
        <li><strong>Junctions have capacitance.</strong> The depletion region behaves a little like a capacitor, and that capacitance slows switching. Layout choices, such as the size of a diffusion area, change it.</li>
        <li><strong>Junctions must be protected.</strong> Guard rings and correct well connections in a layout exist partly to keep these junctions safe and to stop unwanted current paths.</li>
      </ul>
      <h3>A simple way to remember</h3>
      <p><strong>A pn junction is a one-way door built into silicon.</strong> Forward bias opens the door, reverse bias closes it — and almost every device on a chip is built around that simple idea.</p>
    `
  },
  {
    slug: "industry-news-why-chip-factories-in-more-places",
    title: "Industry News: Why New Chip Factories Are Coming Up in More Places",
    date: "2026-12-30",
    category: "Industry News",
    tags: ["Industry News", "Fab", "Supply Chain", "Manufacturing"],
    excerpt: "Chip factories used to be concentrated in a few places. Now new fabs are being planned in more countries — here is why that matters.",
    content: `
      <p>One of the biggest stories in the semiconductor industry is not a new chip. It is <strong>where chips are made</strong>. For many years, most advanced chip factories, called <strong>fabs</strong>, were concentrated in a small number of places. Now, new fabs are being planned and built in more countries than before.</p>
      <h3>Why is this happening?</h3>
      <ul>
        <li><strong>Supply security.</strong> Chips go into phones, cars, medical devices and defence equipment. Countries do not want all of that supply to depend on one region, because a disruption there can stop production everywhere.</li>
        <li><strong>Growing demand.</strong> Artificial intelligence, electric vehicles and connected devices all need more chips, and more advanced ones. Existing fabs alone cannot meet that demand.</li>
        <li><strong>Government support.</strong> Many governments now offer incentives to attract fabs, because a fab brings skilled jobs and pulls a whole ecosystem of suppliers along with it.</li>
      </ul>
      <h3>Why a fab takes so long</h3>
      <p>A fab is not an ordinary factory. It needs extremely clean rooms, stable power and water, and machines that can print patterns far smaller than a human hair. Building one and bringing it to full production takes <strong>years, not months</strong>. That is why announcements today are really about chip supply several years from now.</p>
      <h3>What it means for engineers</h3>
      <p>More fabs in more places means more work across the whole chain — design, layout, verification, packaging and testing all grow together. It also means the skills behind a chip, from device physics to careful layout, are becoming valuable in more parts of the world.</p>
      <h3>A simple way to remember</h3>
      <p><strong>The industry is spreading out so that chip supply is safer and closer to demand.</strong> When you see news of a new fab, remember: it is a long-term bet on where the next generation of chips will be made.</p>
    `
  },
  {
    slug: "semiconductor-physics-doping-n-type-p-type",
    title: "Doping: How a Tiny Impurity Changes Silicon Completely",
    date: "2026-12-29",
    category: "Semiconductor Physics",
    tags: ["Semiconductor Physics", "Doping", "N-Type", "P-Type"],
    excerpt: "Pure silicon does not conduct electricity very well. Adding a tiny, controlled amount of another element changes that — and makes every transistor possible.",
    content: `
      <p>Silicon is called a <strong>semiconductor</strong> because it sits in between: it does not conduct electricity as easily as a metal, but it is not a complete insulator either. On its own, pure silicon is actually a poor conductor. The trick that makes it useful is called <strong>doping</strong>.</p>
      <h3>What is doping?</h3>
      <p>Doping means adding a very small, carefully controlled amount of another element into the silicon. The amount is tiny — often around one impurity atom for every million silicon atoms, or even less — but the effect on how the silicon behaves is huge.</p>
      <h3>N-type: extra electrons</h3>
      <p>When silicon is doped with an element such as phosphorus, each impurity atom brings one <strong>extra electron</strong> that is free to move. Electrons carry negative charge, so this is called <strong>n-type</strong> silicon. The electrons are the main charge carriers, and the silicon now conducts much better.</p>
      <h3>P-type: missing electrons, called holes</h3>
      <p>When silicon is doped with an element such as boron, each impurity atom has one electron too few. That missing spot is called a <strong>hole</strong>. A hole behaves like a positive charge that can move, because a neighbouring electron can jump in and leave a new hole behind. This is called <strong>p-type</strong> silicon, and holes are its main charge carriers.</p>
      <h3>Why this matters for every chip</h3>
      <ul>
        <li><strong>Transistors are built from n-type and p-type regions.</strong> The source and drain of a transistor, and the well it sits in, are all made by doping different areas in different ways.</li>
        <li><strong>The amount of doping sets the behaviour.</strong> More doping generally means lower resistance and changes the voltage at which a transistor turns on.</li>
        <li><strong>Layout depends on it too.</strong> Wells, guard rings and substrate connections in a layout all exist because different doped regions must be kept separate, biased correctly and protected from unwanted paths.</li>
      </ul>
      <h3>A simple way to remember</h3>
      <p><strong>N-type has extra electrons. P-type has extra holes. Doping is how we choose which one silicon becomes.</strong> Almost everything in a chip — every transistor, diode and well — starts with that one simple idea.</p>
    `
  },
  {
    slug: "packaging-why-a-chip-needs-a-package",
    title: "Chip Packaging: Why a Tiny Die Needs a Home",
    date: "2026-12-27",
    category: "Packaging",
    tags: ["Packaging", "Die", "Wire Bonding", "Flip Chip"],
    excerpt: "The silicon die is the brain of a chip, but it is small, fragile and hard to connect. The package protects it and connects it to the outside world.",
    content: `
      <p>When a wafer is finished, it is cut into many small pieces. Each piece is called a <strong>die</strong>. The die holds the actual circuit, but by itself it is not yet a chip you can put on a board. It is tiny, fragile, and its connection points are far too small for normal soldering. That is why every die needs a <strong>package</strong>.</p>
      <h3>What does a package do?</h3>
      <ul>
        <li><strong>It protects the die.</strong> The package shields the silicon from dust, moisture, handling and small mechanical shocks.</li>
        <li><strong>It connects the die to the board.</strong> Inside, fine connections join the die to the package. Outside, larger pins or balls join the package to the circuit board.</li>
        <li><strong>It helps remove heat.</strong> A working chip produces heat, and the package gives that heat a path to escape.</li>
      </ul>
      <h3>Two common ways to connect the die</h3>
      <p>In <strong>wire bonding</strong>, the die sits face-up in the package and very thin wires connect its edge pads to the package leads. It is simple, well understood and widely used.</p>
      <p>In <strong>flip-chip</strong> packaging, the die is turned face-down and connected through many small solder bumps spread across its surface. This gives shorter connections and more connection points, which helps when a chip needs many signals or fast performance.</p>
      <h3>Why packaging is not just a box</h3>
      <p>The package is part of the electrical path. Long or poorly planned connections can add resistance and unwanted coupling, and poor heat removal can limit how hard the chip can work. So packaging choices affect speed, power, size and cost — not just appearance.</p>
      <h3>A simple way to remember</h3>
      <p><strong>The die does the thinking, and the package protects it, connects it and helps it stay cool.</strong> A chip is only ready for the real world when both parts work together.</p>
    `
  },
  {
    slug: "fabrication-photolithography-how-patterns-are-printed",
    title: "Photolithography: How Patterns Are Printed on Silicon",
    date: "2026-12-26",
    category: "Fabrication",
    tags: ["Fabrication", "Photolithography", "Wafer", "Manufacturing"],
    excerpt: "A chip is not carved in one step. It is printed layer by layer, using light, a mask and a light-sensitive coating.",
    content: `
      <p>A finished chip looks like one solid piece, but it was built <strong>layer by layer</strong> on a round silicon wafer. The step that defines the shapes on each layer is called <strong>photolithography</strong>. In simple words, it is printing with light.</p>
      <h3>The three things it needs</h3>
      <ul>
        <li><strong>A mask:</strong> a plate with the pattern for one layer, like a stencil. Each layer of the chip has its own mask.</li>
        <li><strong>Photoresist:</strong> a light-sensitive coating spread evenly over the wafer.</li>
        <li><strong>Light:</strong> shone through the mask so the pattern falls on the coating below.</li>
      </ul>
      <h3>What happens, step by step</h3>
      <p>First, the wafer is coated with photoresist. Then light is shone through the mask. The parts of the coating that receive light change their chemical nature. After that, a developer washes away either the exposed parts or the unexposed parts, depending on the type of resist. What remains is the pattern, standing on the wafer like a tiny stencil.</p>
      <p>With that stencil in place, the next step can work only on the open areas — for example, etching material away, adding a new material, or implanting atoms to change how the silicon behaves. Then the remaining resist is removed, and the whole cycle repeats for the next layer.</p>
      <h3>Why alignment matters so much</h3>
      <p>Every layer must line up almost perfectly with the layers below it. A via that lands slightly off its metal below may connect poorly or not at all. That is why the machines check alignment marks on the wafer before printing each new layer, and why layout rules keep a safety margin around every shape.</p>
      <h3>A simple way to remember</h3>
      <p><strong>The mask holds the pattern, the resist receives it, and light does the printing.</strong> Repeat that for layer after layer, and a plain silicon wafer slowly becomes a chip with billions of transistors.</p>
    `
  },

{
    slug: "tape-out-what-it-means",
    title: "Tape-Out: What Happens When a Chip Design Is Finally Sent Out",
    date: "2026-12-25",
    category: "Tape-Out Process",
    tags: ["Tape-Out Process", "Layout", "Verification", "Manufacturing"],
    excerpt: "Tape-out is the day the design leaves the design team and goes to the factory. After that, even a small change becomes slow and costly.",
    content: `
      <p>Every chip design has one big day: <strong>tape-out</strong>. It is the day the finished design is sent to the factory, called the foundry, so that real silicon can be made. The name comes from long ago, when designs were sent on magnetic tape. Today the files are sent digitally, but the name stayed.</p>
      <h3>What is actually sent?</h3>
      <p>The main file is usually in <strong>GDSII</strong> format. It contains the final layout shapes of every layer of the chip — where the transistors, wires and vias will be. The foundry uses this file to make the masks, which are like stencils used to print each layer on the wafer.</p>
      <h3>What must be finished before tape-out?</h3>
      <ul>
        <li><strong>DRC and LVS clean:</strong> the layout follows the manufacturing rules and matches the schematic.</li>
        <li><strong>Timing and power checks passed:</strong> the chip should run at the required speed without using too much power.</li>
        <li><strong>Final reviews done:</strong> the team checks the full chip once more, because mistakes found after tape-out are very costly to fix.</li>
      </ul>
      <h3>Why is tape-out such a big moment?</h3>
      <p>Before tape-out, a mistake can be fixed by editing the design. After tape-out, the masks are made and wafers are started. If a serious mistake is found then, the team may need a <strong>re-spin</strong> — making new masks and starting again. That costs a lot of money and many weeks of time.</p>
      <h3>A simple way to remember</h3>
      <p><strong>Tape-out is the point of no easy return.</strong> It means the design team is saying: this design is complete, checked, and ready to become real silicon.</p>
    `
  },
{
    slug: "verification-drc-vs-lvs",
    title: "Verification Basics: DRC vs LVS, in Simple Words",
    date: "2026-12-24",
    category: "Verification",
    tags: ["Verification", "DRC", "LVS", "Layout"],
    excerpt: "DRC asks, can this layout be manufactured? LVS asks, is this layout the same circuit as the schematic? Both must pass.",
    content: `
      <p>When a layout looks finished, it is not finished yet. Before it can go for manufacturing, it must pass checks. Two of the most basic checks are <strong>DRC</strong> and <strong>LVS</strong>. They sound similar, but they ask two very different questions.</p>
      <h3>DRC: Can this be made?</h3>
      <p><strong>DRC</strong> means <strong>Design Rule Check</strong>. It checks the shapes in the layout against the rules of the manufacturing process. Is every wire wide enough? Is the spacing between two wires enough? Is a via placed correctly inside its metal?</p>
      <p>Think of DRC like building rules for a house. The walls must have a minimum thickness, and doors must not be too close to each other. If a rule is broken, the chip may not manufacture correctly, even if the circuit idea is perfect.</p>
      <h3>LVS: Is this the same circuit?</h3>
      <p><strong>LVS</strong> means <strong>Layout Versus Schematic</strong>. It takes the layout, extracts the devices and connections from it, and compares them with the schematic. Are all the transistors there? Are they connected to the right nets? Is anything shorted or missing?</p>
      <p>Think of LVS like checking a built house against its plan. The walls may follow every building rule, but if a room is connected to the wrong place, the house is still wrong.</p>
      <h3>Why both are needed</h3>
      <ul>
        <li><strong>DRC clean, LVS failing:</strong> the layout can be manufactured, but it is not the circuit that was designed.</li>
        <li><strong>LVS clean, DRC failing:</strong> the circuit connections are right, but the shapes break manufacturing rules.</li>
        <li><strong>Both clean:</strong> the layout is the right circuit, drawn in a way the process can make.</li>
      </ul>
      <h3>A simple way to remember</h3>
      <p><strong>DRC checks the drawing. LVS checks the circuit.</strong> One protects manufacturability, the other protects correctness. A good layout needs both, every time, before it moves to the next stage.</p>
    `
  },
{
    slug: "routing-sensitive-nets-shielding-spacing-symmetry",
    title: "Routing Sensitive Nets: Shielding, Spacing and Symmetry",
    date: "2026-12-23",
    category: "Routing",
    tags: ["Routing", "Shielding", "Crosstalk", "Analog Layout"],
    excerpt: "A sensitive net is not just a wire. Its neighbours, its length and its symmetry can change how the circuit behaves.",
    content: `
      <p>In analog layout, <strong>routing is part of the circuit</strong>. Two wires that look the same in a schematic can behave very differently on silicon if one runs beside a noisy digital line and the other does not.</p>
      <h3>Why sensitive nets need care</h3>
      <p>Some nets carry very small signals, set a reference voltage, or connect the inputs of a sensitive pair. Even a tiny amount of extra noise or resistance on such a net can shift the output. That is why these nets are routed first, and routed with a plan.</p>
      <h3>Three simple rules</h3>
      <ul>
        <li><strong>Give it space.</strong> Keep sensitive nets away from fast, noisy signals. More spacing means less unwanted coupling from a neighbour switching nearby.</li>
        <li><strong>Shield it when needed.</strong> A quiet line tied to a stable supply or ground, placed beside the sensitive net, can block coupling from noisy lines on the other side. The shield must be a truly quiet net, not another switching signal.</li>
        <li><strong>Keep pairs symmetric.</strong> If two nets should match, route them with the same length, the same width, the same number of vias and the same surroundings. Symmetry keeps their resistance and capacitance close, so neither side is favoured.</li>
      </ul>
      <h3>Short and direct wins</h3>
      <p>Every extra length adds resistance and capacitance. For a sensitive net, the shortest clean route is usually the best route. Avoid long detours, avoid crossing noisy lines where possible, and if a crossing cannot be avoided, cross at a right angle instead of running parallel for a long distance.</p>
      <h3>The simple check before you finish</h3>
      <p>Before calling routing done, ask three questions: <strong>What runs beside this net? How long is it? Does its pair look the same?</strong> If those three answers are good, the routing is protecting the circuit instead of quietly fighting it.</p>
    `
  },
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
