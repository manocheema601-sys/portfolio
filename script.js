document.addEventListener("DOMContentLoaded", () => {
  // Navigation elements
  const btnNext = document.getElementById("btnNext");
  const btnBack = document.getElementById("btnBack");
  const progressLine = document.getElementById("progressLine");
  const wizardFooter = document.getElementById("wizardFooter");
  
  const steps = [
    document.getElementById("step1"),
    document.getElementById("step2"),
    document.getElementById("step3")
  ];
  
  const nodes = [
    document.getElementById("node1"),
    document.getElementById("node2"),
    document.getElementById("node3")
  ];

  let currentStep = 0;

  function updateWizard() {
    // Update screens
    steps.forEach((step, index) => {
      if (index === currentStep) {
        step.classList.add("active");
      } else {
        step.classList.remove("active");
      }
    });

    // Update nodes & progress line
    nodes.forEach((node, index) => {
      node.classList.remove("active", "completed");
      if (index < currentStep) {
        node.classList.add("completed");
      } else if (index === currentStep) {
        node.classList.add("active");
      }
    });

    const progressPercent = (currentStep / (steps.length - 1)) * 100;
    progressLine.style.width = `${progressPercent}%`;

    // Update Buttons
    btnBack.style.visibility = currentStep > 0 ? "visible" : "hidden";
    
    if (currentStep === steps.length - 1) {
      btnNext.innerHTML = 'Generate Website <span class="btn-icon">⚡</span>';
      btnNext.classList.add("btn-primary");
    } else {
      btnNext.innerHTML = 'Continue <span class="btn-icon">→</span>';
    }
  }

  btnNext.addEventListener("click", () => {
    if (currentStep < steps.length - 1) {
      currentStep++;
      updateWizard();
    } else {
      startDeployment();
    }
  });

  btnBack.addEventListener("click", () => {
    if (currentStep > 0) {
      currentStep--;
      updateWizard();
    }
  });

  // Real-time Input Syncing
  const inputName = document.getElementById("inputName");
  const inputTitle = document.getElementById("inputTitle");
  const inputSummary = document.getElementById("inputSummary");

  const prevName = document.getElementById("prevName");
  const prevTitle = document.getElementById("prevTitle");
  const prevSummary = document.getElementById("prevSummary");
  const previewContent = document.getElementById("previewContent");

  function debounceSync(func, delay = 150) {
    let timeout;
    return (...args) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), delay);
    };
  }

  const syncData = () => {
    prevName.textContent = inputName.value || "Your Name";
    prevTitle.textContent = inputTitle.value || "Your Title";
    prevSummary.textContent = inputSummary.value || "Summary goes here...";
  };

  inputName.addEventListener("input", debounceSync(syncData));
  inputTitle.addEventListener("input", debounceSync(syncData));
  inputSummary.addEventListener("input", debounceSync(syncData));

  // Theme Switching
  const themeCards = document.querySelectorAll(".theme-card");
  
  themeCards.forEach(card => {
    card.addEventListener("click", () => {
      // Remove active class from all cards
      themeCards.forEach(c => c.classList.remove("active"));
      // Add active to clicked card
      card.classList.add("active");
      
      const theme = card.getAttribute("data-theme");
      
      // Visual feedback on preview
      previewContent.classList.add("updating");
      
      setTimeout(() => {
        previewContent.className = `preview-content theme-${theme}`;
        setTimeout(() => {
          previewContent.classList.remove("updating");
        }, 150);
      }, 200);
    });
  });

  // Deployment Animation Sequence
  function startDeployment() {
    wizardFooter.style.display = "none";
    const overlay = document.getElementById("deployOverlay");
    const successOverlay = document.getElementById("successOverlay");
    const consoleOut = document.getElementById("consoleOutput");
    const statusSub = document.getElementById("deployStatusSub");
    
    overlay.classList.add("active");

    const logs = [
      "Parsing semantic structure from CV...",
      "Mapping variables to selected theme layout...",
      "Optimizing typography ratios and margins...",
      "Compressing and caching layout assets...",
      "Generating static HTML/CSS bundle...",
      "Securing SSL certificates...",
      "Deploying to Edge CDN globally...",
      "Verifying deployment health..."
    ];

    let delay = 500;
    logs.forEach((log, index) => {
      setTimeout(() => {
        statusSub.textContent = log;
        const line = document.createElement("div");
        line.className = "console-line";
        line.textContent = `> ${log}`;
        consoleOut.appendChild(line);
        consoleOut.scrollTop = consoleOut.scrollHeight;
        
        if(index === logs.length - 1) {
          setTimeout(() => {
            const finalLine = document.createElement("div");
            finalLine.className = "console-line success";
            finalLine.textContent = `> Deployment successful! Live in 0.4s.`;
            consoleOut.appendChild(finalLine);
            consoleOut.scrollTop = consoleOut.scrollHeight;
            
            setTimeout(() => {
              overlay.classList.remove("active");
              successOverlay.classList.add("active");
            }, 800);
          }, 800);
        }
      }, delay);
      delay += 600 + Math.random() * 400; // random offset for realism
    });
  }
});
