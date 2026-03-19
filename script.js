const samplePreset = {
  offer: "Homepage teardown plus 14-day landing page sprint",
  buyer: "Seed-stage SaaS founders with self-serve funnels",
  risk:
    "They worry the sprint will take time and money without producing a clear improvement path.",
  outcome: "A prioritized conversion action plan and clearer homepage messaging",
  trigger: "If the final deliverable does not surface at least three concrete improvement opportunities",
  remedy: "I revise the work or refund a defined portion of the fee",
  boundary: "Buyer must provide access, feedback, and source materials on time",
  exclusion: "No guarantee on downstream revenue because implementation and traffic quality sit outside the scope",
  proof: "Lifted trial-to-demo conversion by 18% after tightening homepage and onboarding copy",
  tone: "measured"
};

const toneMap = {
  measured: {
    angle: "Use a calm guarantee that lowers risk without sounding desperate or legally sloppy.",
    opener: "A grounded guarantee works best here",
    cta: "If the buyer wants less downside, this makes the first yes easier"
  },
  confident: {
    angle: "Lead with a strong but bounded risk-reversal that signals confidence and control.",
    opener: "The guarantee should feel commercially strong",
    cta: "The point is to reduce hesitation, not overpromise"
  },
  practical: {
    angle: "Keep the guarantee tied to deliverables you can actually control.",
    opener: "The safest guarantee is output-based, not fantasy-based",
    cta: "This gives the buyer a clear protection mechanism"
  },
  sharp: {
    angle: "Frame the guarantee as a clean decision tool for buyers who hate vague service risk.",
    opener: "A tighter guarantee can move the deal faster",
    cta: "It removes one more excuse to delay"
  }
};

const form = document.getElementById("guaranteeForm");
const sampleButton = document.getElementById("sampleButton");
const resetButton = document.getElementById("resetButton");
const copyButton = document.getElementById("copyButton");
const walletButton = document.getElementById("walletButton");
const walletAddress = document.getElementById("walletAddress");

const angle = document.getElementById("angle");
const headline = document.getElementById("headline");
const guaranteeBlock = document.getElementById("guaranteeBlock");
const boundaryLine = document.getElementById("boundaryLine");
const exclusionLine = document.getElementById("exclusionLine");
const salesBlurb = document.getElementById("salesBlurb");
const cta = document.getElementById("cta");

function clean(value) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim();
}

function setMuted(element, text) {
  element.textContent = text;
  element.classList.add("muted");
}

function setActive(element, text) {
  element.textContent = text;
  element.classList.remove("muted");
}

function getValues() {
  const data = new FormData(form);

  return {
    offer: clean(data.get("offer")),
    buyer: clean(data.get("buyer")),
    risk: clean(data.get("risk")),
    outcome: clean(data.get("outcome")),
    trigger: clean(data.get("trigger")),
    remedy: clean(data.get("remedy")),
    boundary: clean(data.get("boundary")),
    exclusion: clean(data.get("exclusion")),
    proof: clean(data.get("proof")),
    tone: clean(data.get("tone"))
  };
}

function buildHeadline(data, tone) {
  return `${tone.opener}: ${data.offer} with a clearer downside cap for ${data.buyer.toLowerCase()}.`;
}

function buildGuaranteeBlock(data) {
  const lines = [
    `What the buyer fears: ${data.risk}`,
    `What you stand behind: ${data.outcome}.`,
    `Trigger: ${data.trigger}.`,
    `Remedy: ${data.remedy}.`
  ];

  return lines.join("\n");
}

function buildBoundaryLine(data) {
  return `Boundary: ${data.boundary}. The guarantee only applies when those inputs are in place.`;
}

function buildExclusionLine(data) {
  return `Exclusion: ${data.exclusion}. Keep the promise attached to work you actually control.`;
}

function buildSalesBlurb(data, tone) {
  const lines = [
    `${tone.opener}.`,
    ``,
    `${data.offer} is built for ${data.buyer.toLowerCase()} who worry that ${data.risk.toLowerCase()}.`,
    ``,
    `Instead of promising magic, the guarantee stays concrete: ${data.trigger.toLowerCase()}, then ${data.remedy.toLowerCase()}.`,
    ``,
    `Why this is credible: ${data.proof}.`
  ];

  return lines.join("\n");
}

function buildCta(data, tone) {
  return `${tone.cta}. If ${data.risk.toLowerCase()} is the main objection, use this guarantee to make the next step into ${data.offer.toLowerCase()} feel safer and more specific.`;
}

function render() {
  const data = getValues();
  const tone = toneMap[data.tone];

  setActive(angle, tone.angle);
  setActive(headline, buildHeadline(data, tone));
  setActive(guaranteeBlock, buildGuaranteeBlock(data));
  setActive(boundaryLine, buildBoundaryLine(data));
  setActive(exclusionLine, buildExclusionLine(data));
  setActive(salesBlurb, buildSalesBlurb(data, tone));
  setActive(cta, buildCta(data, tone));
}

function resetOutput() {
  setMuted(angle, "A clearer guarantee angle will appear here.");
  setMuted(headline, "A guarantee headline will appear here.");
  setMuted(guaranteeBlock, "The guarantee block will appear here.");
  setMuted(boundaryLine, "A boundary line will appear here.");
  setMuted(exclusionLine, "An exclusion line will appear here.");
  setMuted(salesBlurb, "A short sales blurb will appear here.");
  setMuted(cta, "A CTA will appear here.");
}

function fillSample() {
  Object.entries(samplePreset).forEach(([key, value]) => {
    const field = form.elements.namedItem(key);
    if (field) {
      field.value = value;
    }
  });

  render();
}

async function copyText(value, button, idleLabel, successLabel) {
  try {
    await navigator.clipboard.writeText(value);
    button.textContent = successLabel;
  } catch (error) {
    button.textContent = "Copy failed";
  }

  window.setTimeout(() => {
    button.textContent = idleLabel;
  }, 1400);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  render();
});

resetButton.addEventListener("click", () => {
  window.setTimeout(resetOutput, 0);
});

sampleButton.addEventListener("click", fillSample);

copyButton.addEventListener("click", () => {
  const text = [
    "GuaranteeFrame Lab",
    "",
    `Guarantee angle: ${angle.textContent}`,
    "",
    `Headline: ${headline.textContent}`,
    "",
    "Guarantee block:",
    guaranteeBlock.textContent,
    "",
    `Boundary line: ${boundaryLine.textContent}`,
    "",
    `Exclusion line: ${exclusionLine.textContent}`,
    "",
    "Sales blurb:",
    salesBlurb.textContent,
    "",
    `CTA: ${cta.textContent}`
  ].join("\n");

  copyText(text, copyButton, "Copy all", "Copied");
});

walletButton.addEventListener("click", () => {
  copyText(walletAddress.textContent.trim(), walletButton, "Copy wallet", "Copied");
});

fillSample();
