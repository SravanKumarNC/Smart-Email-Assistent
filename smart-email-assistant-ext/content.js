// function createAIButton() {
//   const button = document.createElement("div");
//   button.className = "T-I J-J5-Ji aoO v7 T-I-atl L3 T-I-JW";
//   button.style.marginRight = "8px";
//   button.style.borderRadius = "40px";
//   button.style.backgroundColor = "#18d644";
//   button.style.padding = "8px 20px";
//   button.style.fontSize = "14px";
//   button.style.fontWeight = "500";
//   button.innerHTML = "Smart Reply⚡";
//   button.setAttribute("role", "button");
//   button.setAttribute("data-tooltip", "Generate Smart AI Reply");
//   return button;
// }

// function getEmailContent() {
//   const selectors = [
//     ".h7",
//     ".a3s.aiL",
//     ".gmail_quote",
//     '[role="presentation"]',
//   ];
//   for (const selector of selectors) {
//     const content = document.querySelector(selector);
//     if (content) return content.innerText.trim();
//   }
//   return "";
// }

// function findComposeToolbar() {
//   const selectors = [".btC", ".aDh", '[role="toolbar"]', ".gU.Up"];
//   for (const selector of selectors) {
//     const toolbar = document.querySelector(selector);
//     if (toolbar) return toolbar;
//   }
//   return null;
// }

// function injectButtom() {
//   const existingButtom = document.querySelector(".ai-assistant-button");

//   if (existingButtom) existingButtom.remove();
//   const toolbar = findComposeToolbar();

//   if (!toolbar) {
//     console.log("Toolbar bot found");
//     return;
//   }
//   console.log("Toolbar found creating button");
//   const button = createAIButton();
//   button.classList.add("smart-reply-button");

//   button.addEventListener("click", async () => {
//     try {
//       button.innerHTML = "Generating...";
//       button.disable = true;

//       const emailContent = getEmailContent();
//       const response = await fetch(
//         "http://localhost:8080/api/v1/email/generate",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             emailContent: emailContent,
//             tone: "professional",
//           }),
//         }
//       );
//       if (!response.ok) {
//         throw new Error("API Request failed");
//       }
//       const generatedReply = await response.text();
//       const composeBox = document.querySelector(
//         '[role="textbox"][g_editable="true"]'
//       );
//       if (composeBox) {
//         composeBox.focus();
//         document.execCommand("insertText", false, generatedReply);
//       } else {
//         console.error("Compose box not found");
//       }
//     } catch (error) {
//       console.error(error);
//       alert("Failed to generate reply");
//     } finally {
//       button.innerHTML = "Smart Reply";
//       button.disable = false;
//     }
//   });
//   toolbar.insertBefore(button, toolbar.firstChild);
// }

// const observer = new MutationObserver((mutations) => {
//   for (const mutation of mutations) {
//     const addedNodes = Array.from(mutation.addedNodes);
//     const hasComposeElements = addedNodes.some(
//       (node) =>
//         node.nodeType === Node.ELEMENT_NODE &&
//         (node.matches('.aDh, .btC, .nH, .bkK,  [role="dialog"]') ||
//           node.querySelector('.aDh, .btC, .nH, .bkK, [role="dialog"]'))
//     );
//     if (hasComposeElements) {
//       console.log("Compose window Detected");
//       setTimeout(injectButtom, 500);
//     }
//   }
// });

// observer.observe(document.body, {
//   childList: true,
//   subtree: true,
// });

// function createAIButton() {
//   const button = document.createElement("div");
//   button.className = "T-I J-J5-Ji aoO v7 T-I-atl L3 T-I-JW";
//   button.style.marginRight = "8px";
//   button.style.borderRadius = "40px";
//   button.style.backgroundColor = "#18d644";
//   button.style.padding = "8px 20px";
//   button.style.fontSize = "14px";
//   button.style.fontWeight = "500";
//   button.innerHTML = "Smart Reply⚡";
//   button.setAttribute("role", "button");
//   button.setAttribute("data-tooltip", "Generate Smart AI Reply");
//   return button;
// }

// function createAISummarizeButton() {
//   const button = document.createElement("div");
//   button.className = "T-I J-J5-Ji aoO v7 T-I-atl L3 T-I-JW";
//   button.style.marginRight = "8px";
//   button.style.borderRadius = "40px";
//   button.style.backgroundColor = "#18d644";
//   button.style.padding = "8px 20px";
//   button.style.fontSize = "14px";
//   button.style.fontWeight = "500";
//   button.innerHTML = "Summarize Loop⚡";
//   button.setAttribute("role", "button");
//   button.setAttribute("data-tooltip", "Summarize with Smart AI");
//   return button;
// }

// function getEmailContent() {
//   const selectors = [
//     ".h7",
//     ".a3s.aiL",
//     ".gmail_quote",
//     '[role="presentation"]',
//   ];
//   for (const selector of selectors) {
//     const content = document.querySelector(selector);
//     if (content) return content.innerText.trim();
//   }
//   return "";
// }

// function findComposeToolbar() {
//   const selectors = [".btC", ".aDh", '[role="toolbar"]', ".gU.Up"];
//   for (const selector of selectors) {
//     const toolbar = document.querySelector(selector);
//     if (toolbar) return toolbar;
//   }
//   return null;
// }
// function findMainComposeToolbar() {
//   const selectors = [".acV", ".nr", ".wR"];
//   for (const selector of selectors) {
//     const mainToolbar = document.querySelector(selector);
//     if (mainToolbar) return mainToolbar;
//   }
//   return null;
// }

// function injectButtom() {
//   const existingButtom = document.querySelector(".ai-assistant-button");
//   const existingSummarizeButton = document.querySelector(
//     ".ai-summarize-button"
//   );
//   if (existingButtom) existingButtom.remove();
//   if (existingSummarizeButton) existingSummarizeButton.remove();
//   const mainToolbar = findMainComposeToolbar();
//   const toolbar = findComposeToolbar();
//   if (!mainToolbar) {
//     console.log("MainToolbar not found");
//   }
//   if (!toolbar) {
//     console.log("Toolbar bot found");
//     return;
//   }
//   console.log("Main Toolbar found creating button");
//   console.log("Toolbar found creating button");
//   const summarizeButtom = createAISummarizeButton();
//   const button = createAIButton();
//   button.classList.add("smart-reply-button");
//   summarizeButtom.classList.add("smart-summarize-button");

//   button.addEventListener("click", async ()=>{
//     try {
//         summarizeButtom.innerHTML = "Generating...";
//         summarizeButtom.disable = true;
//         const emailContent = getEmailContent();
//         const response = await fetch(
//         "http://localhost:8080/api/v1/email/generate",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             emailContent: emailContent,
//             tone: "professional",
//           }),
//         }
//       );
//       if (!response.ok) {
//         throw new Error("API Request failed");
//       }
//       const generatedReply = await response.text();
//     } catch (error) {

//     }
//   })

//   button.addEventListener("click", async () => {
//     try {
//       button.innerHTML = "Generating...";
//       button.disable = true;

//       const emailContent = getEmailContent();
//       const response = await fetch(
//         "http://localhost:8080/api/v1/email/generate",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             emailContent: emailContent,
//             tone: "professional",
//           }),
//         }
//       );
//       if (!response.ok) {
//         throw new Error("API Request failed");
//       }
//       const generatedReply = await response.text();
//       const composeBox = document.querySelector(
//         '[role="textbox"][g_editable="true"]'
//       );
//       if (composeBox) {
//         composeBox.focus();
//         document.execCommand("insertText", false, generatedReply);
//       } else {
//         console.error("Compose box not found");
//       }
//     } catch (error) {
//       console.error(error);
//       alert("Failed to generate reply");
//     } finally {
//       button.innerHTML = "Smart Reply";
//       button.disable = false;
//     }
//   });
//   toolbar.insertBefore(button, toolbar.firstChild);
// }

// const observer = new MutationObserver((mutations) => {
//   for (const mutation of mutations) {
//     const addedNodes = Array.from(mutation.addedNodes);
//     const hasComposeElements = addedNodes.some(
//       (node) =>
//         node.nodeType === Node.ELEMENT_NODE &&
//         (node.matches('.aDh, .btC, .nH, .bkK,  [role="dialog"]') ||
//           node.querySelector('.aDh, .btC, .nH, .bkK, [role="dialog"]'))
//     );
//     if (hasComposeElements) {
//       console.log("Compose window Detected");
//       setTimeout(injectButtom, 500);
//     }
//   }
// });

// observer.observe(document.body, {
//   childList: true,
//   subtree: true,
// });

function createAIButton() {
  const button = document.createElement("div");
  button.className = "T-I J-J5-Ji aoO v7 T-I-atl L3 T-I-JW ai-assistant-button";
  button.style.marginRight = "8px";
  button.style.borderRadius = "40px";
  button.style.backgroundColor = "#18d644";
  button.style.padding = "8px 20px";
  button.style.fontSize = "14px";
  button.style.fontWeight = "500";
  button.style.color = "#fff";
  button.innerHTML = "Smart Reply⚡";
  button.setAttribute("role", "button");
  button.setAttribute("data-tooltip", "Generate Smart AI Reply");
  return button;
}

function createAISummarizeButton() {
  const button = document.createElement("div");
  button.className = "T-I J-J5-Ji aoO v7 T-I-atl L3 T-I-JW ai-summarize-button";
  button.style.marginRight = "8px";
  button.style.borderRadius = "40px";
  button.style.backgroundColor = "#18d644";
  button.style.padding = "8px 20px";
  button.style.fontSize = "14px";
  button.style.fontWeight = "500";
  button.style.color = "#fff";
  button.innerHTML = "Summarize Loop⚡";
  button.setAttribute("role", "button");
  button.setAttribute("data-tooltip", "Summarize with Smart AI");
  return button;
}

function getEmailContent() {
  const selectors = [
    ".h7",
    ".a3s.aiL",
    ".gmail_quote",
    '[role="presentation"]',
  ];
  for (const selector of selectors) {
    const content = document.querySelector(selector);
    if (content) return content.innerText.trim();
  }
  return "";
}

function findComposeToolbar() {
  const selectors = [".btC", ".aDh", '[role="toolbar"]', ".gU.Up"];
  for (const selector of selectors) {
    const toolbar = document.querySelector(selector);
    if (toolbar) return toolbar;
  }
  return null;
}

function findMainComposeToolbar() {
  const selectors = [".acV", ".nr", ".wR"];
  for (const selector of selectors) {
    const mainToolbar = document.querySelector(selector);
    if (mainToolbar) return mainToolbar;
  }
  return null;
}

function injectButtom() {
  // remove old buttons if already injected
  document.querySelector(".ai-assistant-button")?.remove();
  document.querySelector(".ai-summarize-button")?.remove();

  const toolbar = findComposeToolbar();
  if (!toolbar) {
    console.log("Toolbar not found");
    return;
  }

  console.log("Toolbar found - injecting buttons...");

  const replyButton = createAIButton();
  const summarizeButton = createAISummarizeButton();

  // ---- REPLY button ----
  replyButton.addEventListener("click", async () => {
    try {
      replyButton.innerHTML = "Generating...";
      replyButton.disabled = true;

      const emailContent = getEmailContent();
      const response = await fetch(
        "http://localhost:8080/api/v1/email/generate",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ emailContent, tone: "professional" }),
        }
      );

      if (!response.ok) throw new Error("API Request failed");

      const generatedReply = await response.text();
      const composeBox = document.querySelector(
        '[role="textbox"][g_editable="true"]'
      );
      if (composeBox) {
        composeBox.focus();
        document.execCommand("insertText", false, generatedReply);
      } else {
        console.error("Compose box not found");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to generate reply");
    } finally {
      replyButton.innerHTML = "Smart Reply⚡";
      replyButton.disabled = false;
    }
  });

  // ---- SUMMARIZE button ----
  summarizeButton.addEventListener("click", async () => {
    try {
      summarizeButton.innerHTML = "Summarizing...";
      summarizeButton.disabled = true;

      const summaryContent = getEmailContent();
      const response = await fetch(
        "http://localhost:8080/api/v1/email/summarize",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ summaryContent }),
        }
      );

      if (!response.ok) throw new Error("API Request failed");

      const summary = await response.text();
      alert("📌 Email Summary:\n\n" + summary);
    } catch (error) {
      console.error(error);
      alert("Failed to summarize email");
    } finally {
      summarizeButton.innerHTML = "Summarize Loop⚡";
      summarizeButton.disabled = false;
    }
  });

  // inject both buttons
  toolbar.insertBefore(summarizeButton, toolbar.firstChild);
  toolbar.insertBefore(replyButton, toolbar.firstChild);
}

const observer = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    const addedNodes = Array.from(mutation.addedNodes);
    const hasComposeElements = addedNodes.some(
      (node) =>
        node.nodeType === Node.ELEMENT_NODE &&
        (node.matches(".aDh, .btC,  [role='dialog']") ||
          node.querySelector(".aDh, .btC, [role='dialog']"))
    );
    if (hasComposeElements) {
      console.log("Compose window Detected");
      setTimeout(injectButtom, 500);
    }
  }
});

observer.observe(document.body, { childList: true, subtree: true });
