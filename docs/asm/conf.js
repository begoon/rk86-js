// This file provides custom configuration for the playground.

// This should be enabled if the emulator runs on the same origin,
// so "?handoff" can be used to pass large programs to the emulator
// without hitting URL length limits.
window.asm8EmulatorUrl = "../";

let inlineEmulator;

window.asm8InlineEmulator = async (mount, program) => {
  if (!inlineEmulator) {
    await import("../radio86-emulator.js");
    if (!inlineEmulator) {
      inlineEmulator = document.createElement("radio86-emulator");
      inlineEmulator.setAttribute("focusable", "");
      inlineEmulator.setAttribute("aria-label", "Radio-86RK keyboard and screen");
      mount.append(inlineEmulator);
    }
  }
  await inlineEmulator.loadProgram(program);
  return inlineEmulator;
};
