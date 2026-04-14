# Aero-Pressure Pro (Universal)

A professional-grade tire pressure calculator engineered for competitive road cyclists, offering parametric control over all calculation variables with preset management for multiple bike configurations.

**Experience Qualities**:
1. **Precise** - Every calculation is based on proven SILCA/SRAM algorithms with width and temperature compensation for race-ready accuracy
2. **Technical** - A dashboard-style interface with engineering-grade parametric controls that give users complete transparency into the calculation engine
3. **Tactical** - Quick-access preset system enables instant switching between bike setups, with one-tap briefing exports for race-day readiness

**Complexity Level**: Light Application (multiple features with basic state)
The app manages multiple presets via localStorage, performs real-time calculations based on multiple parameters, and includes environmental integrations (weather API), but maintains a focused single-view interface without complex routing or workflows.

## Essential Features

### Parametric Calculation Engine
- **Functionality**: Real-time tire pressure calculation using industry-standard SRAM/SILCA power-law formula: `Pressure = 0.10 × Weight^2.50 / TireWidth^1.25`, with measured width compensation (Actual_Width = Nominal_Width + (Internal_Rim_Width - 19) * 0.4), temperature compensation (-1 PSI per 10°C drop from 20°C baseline), surface/condition modifiers (Professional: 1.0x, Coarse: 0.94x, Wet: 0.90x, Gravel: 0.82x), rim-type specific multipliers (Hooked: 1.0x, Hookless: 0.93x, Semi-hooked: 0.95x), and wheel diameter compensation (700c: 1.0x baseline, 650b: 1.02x for reduced air volume). Weight is distributed 45% front / 55% rear.
- **Purpose**: Provides professional-grade precision for competitive cyclists who need optimized tire pressures for varying conditions, rim types, and wheel sizes using scientifically validated formulas
- **Trigger**: Any input change (weight, rim width, tire width, surface, temperature, rim type, wheel diameter)
- **Progression**: User adjusts parameter → Calculate measured width → Apply power-law formula to front/rear weights → Apply surface modifier → Apply temperature compensation → Apply rim-type multiplier → Apply wheel diameter multiplier → Front/Rear pressure updates instantly → Safety limits enforced → Results display in HUD
- **Success criteria**: Calculated pressures align with SRAM/SILCA professional recommendations; hookless hard cap enforced at 72.5 PSI with RED alert; semi-hooked advisory warning at 72.5 PSI; hooked displays sidewall check reminder; 650b wheels show +2% pressure increase vs 700c; typical 70kg rider with 28mm tires on 25mm rims yields ~75-85 PSI range

### Preset Manager
- **Functionality**: Save/load complete bike configurations (wheelset, rim widths, tire model, bike weight) with named presets stored in **browser localStorage** (private to each user)
- **Purpose**: Enables instant switching between multiple bike setups without re-entering all parameters; data is stored locally on the user's device for privacy
- **Trigger**: Click "Save Preset" button or select from preset dropdown
- **Progression**: Click Save → Enter preset name → Stores current config → Appears in dropdown | Select preset → Loads all parameters → Recalculates pressures
- **Success criteria**: Presets persist across sessions, default "My Main Rig" (Canyon Aeroad CFR) loads on first visit, all parameters restore correctly; data remains private to the user's browser

### Rim-Type Specific Safety Logic
- **Functionality**: Branching calculation logic based on rim type selection with distinct safety enforcement:
  - **Hooked (Traditional)**: 1.0x multiplier, no hard cap, displays "Check tire sidewall for MAX PSI" advisory
  - **Hookless (TSS)**: 0.93x multiplier, hard-caps at 72.5 PSI (5.0 Bar), displays RED "ISO-72.5 PSI LIMIT" alert when capped
  - **Semi-hooked (Mini-hook)**: 0.95x multiplier, advisory warning (not hard-capped) when exceeding 72.5 PSI, labeled "Semi-hooked Safety Margin"
- **Purpose**: Ensures tire pressure recommendations comply with rim manufacturer safety specifications and ISO standards
- **Trigger**: User selects rim type from dropdown or loads preset with specific rim type
- **Progression**: Select rim type → Calculation applies appropriate multiplier → Safety limits checked → Visual alert displayed if applicable → Pressure capped/warned as needed
- **Success criteria**: Hookless pressures never exceed 72.5 PSI with prominent RED alert; semi-hooked shows yellow warning above 72.5 PSI without capping; hooked displays general sidewall check message

### Briefing Mode Export
- **Functionality**: Generates copyable text summary in format "Aeroad CFR | F: 58.2 PSI | R: 61.5 PSI | Professional Asphalt, 20°C"
- **Purpose**: Quick race-day reference that can be copied to notes or messaging apps
- **Trigger**: Click "Copy Briefing" button
- **Progression**: Click Copy → Format string with current config → Copy to clipboard → Toast confirmation appears
- **Success criteria**: Text copies successfully, format is concise and readable, includes all critical parameters

### Environmental Auto-Fetch
- **Functionality**: Optional temperature auto-detection via weather API based on user location
- **Purpose**: Eliminates manual temperature entry for convenience while maintaining override option
- **Trigger**: Click "Auto" button next to temperature input
- **Progression**: Click Auto → Request location permission → Fetch weather data → Populate temperature field → Recalculate
- **Success criteria**: Temperature populates within 2 seconds, falls back gracefully if API fails, manual override always available

## Edge Case Handling
- **Extreme weight values** - Clamp rider weight between 40kg-150kg with validation warnings
- **Invalid rim/tire combinations** - Alert when tire width is narrower than 1.5x internal rim width (unsafe)
- **Temperature extremes** - Cap compensation at -40°C to +50°C range
- **Empty preset name** - Require non-empty preset names, suggest auto-generated names
- **Deleted default preset** - Always maintain "My Main Rig" as restorable factory default
- **Hookless violation** - Visual warning indicator when pressure would exceed safe limit
- **API failure** - Graceful fallback to manual temperature entry with error toast

## Design Direction
The interface should evoke a precision engineering workstation—think race team pit display or aerospace control panel. Clean, clinical, data-focused with military-grade reliability. Every element should feel engineered rather than designed, with monospace typography reinforcing the technical authority. SRAM RED accents provide the only splash of color against a stealth-black workspace.

## Color Selection
A high-contrast technical palette inspired by carbon fiber race equipment and professional pit telemetry displays.

- **Primary Color**: SRAM RED `oklch(0.56 0.26 27)` - Aggressive, racing heritage, commands attention for CTA buttons and critical values
- **Secondary Colors**: 
  - Stealth Carbon `oklch(0.15 0.01 270)` - Deep near-black with slight blue tint for main background
  - Engineering Gray `oklch(0.35 0.01 270)` - Mid-tone for secondary surfaces and input backgrounds
- **Accent Color**: Racing White `oklch(0.98 0 0)` - Pure, clinical white for primary text and numerical displays
- **Foreground/Background Pairings**:
  - Stealth Carbon `oklch(0.15 0.01 270)`: Racing White `oklch(0.98 0 0)` - Ratio 11.2:1 ✓
  - SRAM RED `oklch(0.56 0.26 27)`: Racing White `oklch(0.98 0 0)` - Ratio 4.9:1 ✓
  - Engineering Gray `oklch(0.35 0.01 270)`: Racing White `oklch(0.98 0 0)` - Ratio 7.8:1 ✓
  - Hookless Warning `oklch(0.75 0.20 85)`: Stealth Carbon `oklch(0.15 0.01 270)` - Ratio 8.1:1 ✓

## Font Selection
Monospace typography establishes the engineering/R&D aesthetic, treating all numerical data with laboratory precision while maintaining excellent readability.

- **Primary Font**: JetBrains Mono - Technical authority with excellent number differentiation (1/I/l clarity)
- **Secondary Font**: Space Grotesk - Geometric sans for labels and UI text, complements monospace without competing

- **Typographic Hierarchy**:
  - H1 (App Title): Space Grotesk Bold/32px/tight tracking (-0.02em)
  - H2 (Section Headers): Space Grotesk Medium/18px/normal tracking
  - Pressure Display (HUD): JetBrains Mono Bold/64px/tabular-nums
  - Input Values: JetBrains Mono Medium/16px/tabular-nums
  - Labels: Space Grotesk Regular/14px/normal tracking
  - Body Text: Space Grotesk Regular/14px/relaxed leading (1.6)

## Animations
Animations should feel mechanical and precise—like calibrated instrument movements. Use quick, snappy timing (100-200ms) with ease-out curves for button presses. The pressure HUD should use a brief number counter animation when values update (200ms) to draw attention to changes. Preset loading should show a subtle fade-in (150ms) to confirm state change. Avoid floaty or bouncy animations; everything should feel tight and responsive like a high-end piece of equipment.

## Component Selection
- **Components**:
  - Input: Number inputs for rim width, tire width, bike weight, temperature with stepper controls
  - Slider: Rider weight adjustment with live value display
  - Select: Dropdown for surface type selection, rim type selection, wheel diameter selection (700c/650b), and preset loading
  - Switch: Hookless safety toggle with clear ON/OFF states
  - Button: Primary (SRAM RED fill) for Save/Copy actions, Secondary (outlined) for utility functions
  - Card: Surface groups for input modules (Gear Setup, Rider Metrics, Environment)
  - Dialog: Preset save modal with name input
  - Separator: Divide functional zones
  - Sonner Toast: Confirmation feedback for save/copy/API actions
  
- **Customizations**:
  - HUD Display Component: Custom pressure readout with large tabular numbers, unit labels, F/R indicators
  - Pressure Gauge Visualization: Semi-circular arc gauge showing pressure within safe range
  - Warning Badge: Custom indicator for hookless cap violations
  
- **States**:
  - Buttons: Default (subtle shadow), Hover (SRAM RED glow), Active (depressed shadow), Disabled (40% opacity)
  - Inputs: Default (gray border), Focus (SRAM RED ring), Filled (white text), Invalid (yellow warning border)
  - Switch: OFF (gray), ON (SRAM RED with glow)
  - HUD: Normal (white), Warning (yellow), Capped (red indicator badge)
  
- **Icon Selection**:
  - Floppy/FloppyDisk - Save preset
  - Download/DownloadSimple - Load preset
  - Copy - Briefing export
  - Warning/WarningCircle - Hookless cap warning
  - Gauge - Pressure display
  - Thermometer - Temperature input
  - Bicycle - Bike weight
  - User - Rider weight
  - Road - Surface type
  - LockKey - Hookless safety lock
  
- **Spacing**:
  - Section gaps: gap-6 (24px)
  - Input groups: gap-4 (16px)
  - Label-to-input: gap-2 (8px)
  - Card padding: p-6 (24px)
  - Button padding: px-6 py-3 (24px/12px)
  - HUD padding: p-8 (32px)
  
- **Mobile**:
  - Stack all input modules vertically on <768px
  - Reduce HUD font size from 64px to 48px
  - Compress card padding from p-6 to p-4
  - Stack Front/Rear pressure displays vertically instead of side-by-side
  - Preset selector becomes full-width dropdown
  - Reduce section gaps from gap-6 to gap-4
