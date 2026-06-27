// Cooking To-Do & Meal Planner - Application Logic

document.addEventListener("DOMContentLoaded", () => {
  // --- APP STATE ---
  let state = {
    mealPlan: {
      monday: { breakfast: "poha", lunch: "dal-tadka-chawal", dinner: "moong-dal-khichdi" },
      tuesday: { breakfast: "aloo-paratha", lunch: "rajma-chawal", dinner: "egg-curry-roti" },
      wednesday: { breakfast: "paneer-bhurji-toast", lunch: "bhindi-masala-roti", dinner: "veg-pulao-raita" },
      thursday: { breakfast: null, lunch: null, dinner: null },
      friday: { breakfast: null, lunch: null, dinner: null },
      saturday: { breakfast: null, lunch: null, dinner: null },
      sunday: { breakfast: null, lunch: null, dinner: null }
    },
    customRecipes: [],
    groceryStatus: {}, // stores checked status: { "Paneer (Cottage Cheese)": true }
    weeklyBudget: 1500,
    pricingTier: "tier2", // tier1, tier2, local
    theme: "light",
    selectedDay: "monday", // active planner tab
    activeSlot: { day: null, slot: null } // modal context
  };

  // Days list mapping
  const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
  const DAY_LABELS = {
    monday: "Monday",
    tuesday: "Tuesday",
    wednesday: "Wednesday",
    thursday: "Thursday",
    friday: "Friday",
    saturday: "Saturday",
    sunday: "Sunday"
  };

  // --- LOCALSTORAGE PERSISTENCE ---
  function loadState() {
    const saved = localStorage.getItem("rasoi_todo_state");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Deep copy loaded items to ensure structure
        state.mealPlan = parsed.mealPlan || state.mealPlan;
        state.customRecipes = parsed.customRecipes || [];
        state.groceryStatus = parsed.groceryStatus || {};
        state.weeklyBudget = Number(parsed.weeklyBudget) || 1500;
        state.pricingTier = parsed.pricingTier || "tier2";
        state.theme = parsed.theme || "light";
      } catch (e) {
        console.error("Error loading localStorage state:", e);
      }
    }
    
    // Set theme on body
    if (state.theme === "dark") {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }

  function saveState() {
    localStorage.setItem("rasoi_todo_state", JSON.stringify(state));
  }

  // --- RECTIVITY & STATE GETTERS ---
  // Returns unified list of built-in and custom recipes
  function getAllRecipes() {
    return [...window.RECIPE_DATA.recipes, ...state.customRecipes];
  }

  function getRecipeById(id) {
    return getAllRecipes().find(r => r.id === id);
  }

  // Get current active day based on system day
  function setTodayAsActive() {
    const dayOfWeek = new Date().getDay(); // 0 is Sunday, 1 is Monday...
    const dayIndexMap = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
    const systemDay = dayIndexMap[dayOfWeek];
    
    state.selectedDay = systemDay;
    
    // Update active tab class
    document.querySelectorAll(".day-tab").forEach(tab => {
      if (tab.getAttribute("data-day") === systemDay) {
        tab.classList.add("active");
      } else {
        tab.classList.remove("active");
      }
    });
  }

  // Cost calculation adjusted by regional pricing tier multiplier
  function getAdjustedCost(baseCost) {
    let multiplier = 1.0;
    if (state.pricingTier === "tier1") multiplier = 1.15; // 15% markup in Metros
    if (state.pricingTier === "local") multiplier = 0.8;  // 20% discount at Mandi
    return Math.round(baseCost * multiplier);
  }

  // --- TOAST NOTIFIER ---
  function showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast`;
    toast.style.borderLeftColor = type === "success" ? "var(--secondary)" : "var(--primary)";
    
    // Simple icon
    const icon = type === "success" ? "✅" : "ℹ️";
    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    
    container.appendChild(toast);
    
    // Auto remove after 3s
    setTimeout(() => {
      toast.style.animation = "slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) reverse forwards";
      toast.addEventListener("animationend", () => {
        toast.remove();
      });
    }, 2700);
  }

  // --- DOM ELEMENT BINDINGS ---
  const welcomeTitle = document.getElementById("welcome-title");
  const currentDateStr = document.getElementById("current-date-str");
  const statPlannedMeals = document.getElementById("stat-planned-meals");
  const statTotalCost = document.getElementById("stat-total-cost");
  const themeToggleBtn = document.getElementById("theme-toggle");
  
  // Navigation Links
  const navItems = document.querySelectorAll(".nav-item");
  const views = document.querySelectorAll(".view-section");

  // Dashboard today variables
  const todayBreakfastName = document.getElementById("today-breakfast-name");
  const todayLunchName = document.getElementById("today-lunch-name");
  const todayDinnerName = document.getElementById("today-dinner-name");
  const todayInstructionsList = document.getElementById("today-instructions-list");
  const whatsappPreview = document.getElementById("whatsapp-message-preview");
  const copyMenuBtn = document.getElementById("copy-menu-btn");
  const sendWhatsappBtn = document.getElementById("send-whatsapp-btn");

  // Weekly planner variables
  const activeDayInstructionsList = document.getElementById("active-day-instructions-list");

  // Grocery variables
  const groceryCategoriesContainer = document.getElementById("grocery-categories-container");
  const summaryTotalItems = document.getElementById("summary-total-items");
  const summaryCheckedItems = document.getElementById("summary-checked-items");
  const summaryUncheckedCost = document.getElementById("summary-unchecked-cost");
  const summaryTotalCost = document.getElementById("summary-total-cost");
  const weeklyBudgetInput = document.getElementById("weekly-budget-input");
  const clearBoughtBtn = document.getElementById("clear-bought-btn");

  // Budget variables
  const budgetRing = document.getElementById("budget-ring");
  const budgetPctText = document.getElementById("budget-pct-text");
  const budgetStatusBadge = document.getElementById("budget-status-badge");
  const budgetSummaryVerdict = document.getElementById("budget-summary-verdict");
  const configWeeklyBudget = document.getElementById("config-weekly-budget");
  const configRegion = document.getElementById("config-region");
  const resetPlannerBtn = document.getElementById("reset-planner-btn");

  // Modal variables
  const mealSelectorModal = document.getElementById("meal-selector-modal");
  const modalSlotTitle = document.getElementById("modal-slot-title");
  const recipeSearchInput = document.getElementById("recipe-search-input");
  const recipeModalList = document.getElementById("recipe-modal-list");
  const saveCustomMealBtn = document.getElementById("save-custom-meal-btn");
  const customMealName = document.getElementById("custom-meal-name");
  const customMealCost = document.getElementById("custom-meal-cost");
  const customMealIngredients = document.getElementById("custom-meal-ingredients");

  // Substitutions variables
  const subSearchInput = document.getElementById("sub-search-input");
  const substitutionsGrid = document.getElementById("substitutions-grid");

  // --- SETUP ROUTING & EVENT HANDLERS ---
  
  // Tab Routing
  navItems.forEach(item => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const targetView = item.getAttribute("data-view");
      
      navItems.forEach(n => n.classList.remove("active"));
      item.classList.add("active");
      
      views.forEach(view => {
        if (view.id === `${targetView}-view`) {
          view.classList.add("active");
        } else {
          view.classList.remove("active");
        }
      });
      
      // Render view-specific content if needed when switched
      renderActiveView(targetView);
    });
  });

  // Dark/Light Theme toggler
  themeToggleBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-mode");
    state.theme = isDark ? "dark" : "light";
    
    // Update theme button text/icon
    document.getElementById("theme-icon").textContent = isDark ? "☀️" : "🌙";
    document.getElementById("theme-text").textContent = isDark ? "Light Mode" : "Dark Mode";
    
    saveState();
    showToast(`Switched to ${state.theme} mode`);
  });

  // Weekly budget updates
  weeklyBudgetInput.addEventListener("input", (e) => {
    const val = Number(e.target.value) || 0;
    state.weeklyBudget = val;
    configWeeklyBudget.value = val;
    saveState();
    recalculateBudgetFeasibility();
  });

  configWeeklyBudget.addEventListener("input", (e) => {
    const val = Number(e.target.value) || 0;
    state.weeklyBudget = val;
    weeklyBudgetInput.value = val;
    saveState();
    recalculateBudgetFeasibility();
  });

  // Region tier selector updates
  configRegion.addEventListener("change", (e) => {
    state.pricingTier = e.target.value;
    saveState();
    recalculateAllCostsAndGroceries();
    showToast("Pricing updated based on selected region");
  });

  // Reset Weekly planner button
  resetPlannerBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to clear your entire weekly meal plan?")) {
      DAYS.forEach(d => {
        state.mealPlan[d] = { breakfast: null, lunch: null, dinner: null };
      });
      state.groceryStatus = {};
      saveState();
      recalculateAllCostsAndGroceries();
      renderActiveView("budget");
      showToast("Cleared weekly planner", "info");
    }
  });

  // Reset groceries checklist
  clearBoughtBtn.addEventListener("click", () => {
    state.groceryStatus = {};
    saveState();
    renderGroceryList();
    showToast("Grocery checklist reset");
  });

  // Search recipe modal input
  recipeSearchInput.addEventListener("input", (e) => {
    renderRecipeChoices(e.target.value);
  });

  // Custom meal save
  saveCustomMealBtn.addEventListener("click", () => {
    const name = customMealName.value.trim();
    const cost = Number(customMealCost.value) || 30;
    const ingredientsRaw = customMealIngredients.value.trim();

    if (!name) {
      alert("Please provide a meal name.");
      return;
    }

    // Parse ingredients: e.g. "Eggs (2 pcs), Onion (1 pc)"
    const ingredients = [];
    if (ingredientsRaw) {
      const parts = ingredientsRaw.split(",");
      parts.forEach(part => {
        const cleaned = part.trim();
        if (!cleaned) return;
        
        // Regex to parse "Name (Amount Unit)" or just "Name"
        const regex = /([^(]+)\s*(?:\(([\d.]+)\s*(\w+)\))?/;
        const match = cleaned.match(regex);
        
        if (match) {
          const ingName = match[1].trim();
          const amount = match[2] ? Number(match[2]) : 1;
          const unit = match[3] ? match[3].trim() : "unit";
          
          ingredients.push({
            name: ingName,
            amount: amount,
            unit: unit,
            category: guessIngredientCategory(ingName),
            estCost: Math.round(cost * 0.15) // approximation for custom recipe ingredients
          });
        }
      });
    }

    const recipeId = "custom-" + Date.now();
    const newRecipe = {
      id: recipeId,
      name: name,
      category: state.activeSlot.slot,
      prepTime: 10,
      cookTime: 15,
      costPerServing: cost,
      ingredients: ingredients,
      instructions: ["Prepare ingredients as detailed.", "Cook and serve warm according to preferences."]
    };

    state.customRecipes.push(newRecipe);
    selectRecipe(recipeId);
    
    // Reset custom meal fields
    customMealName.value = "";
    customMealCost.value = 40;
    customMealIngredients.value = "";
  });

  // Helper to place ingredient in standard categories
  function guessIngredientCategory(name) {
    const n = name.toLowerCase();
    if (n.includes("paneer") || n.includes("milk") || n.includes("curd") || n.includes("dahi") || n.includes("cream") || n.includes("butter") || n.includes("cheese") || n.includes("ghee")) {
      return "dairy";
    }
    if (n.includes("potato") || n.includes("aloo") || n.includes("onion") || n.includes("tomato") || n.includes("chilli") || n.includes("coriander") || n.includes("bhindi") || n.includes("gobi") || n.includes("vegetable") || n.includes("garlic") || n.includes("ginger") || n.includes("lemon")) {
      return "vegetables";
    }
    if (n.includes("rice") || n.includes("atta") || n.includes("bread") || n.includes("dal") || n.includes("flour") || n.includes("poha") || n.includes("oats") || n.includes("peanut") || n.includes("rajma") || n.includes("chana")) {
      return "staples";
    }
    if (n.includes("spices") || n.includes("jeera") || n.includes("powder") || n.includes("mustard") || n.includes("cloves") || n.includes("cinnamon") || n.includes("methi") || n.includes("hing")) {
      return "spices";
    }
    if (n.includes("chicken") || n.includes("egg") || n.includes("mutton") || n.includes("fish")) {
      return "meat";
    }
    return "others";
  }

  // Day Selector tabs click
  const dayTabsContainer = document.getElementById("planner-day-tabs");
  if (dayTabsContainer) {
    dayTabsContainer.addEventListener("click", (e) => {
      const tab = e.target.closest(".day-tab");
      if (!tab) return;
      
      document.querySelectorAll(".day-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      state.selectedDay = tab.getAttribute("data-day");
      renderPlannerDay(state.selectedDay);
    });
  }

  // Share with Cook WhatsApp/Copy Handlers
  copyMenuBtn.addEventListener("click", () => {
    const text = whatsappPreview.textContent.trim();
    navigator.clipboard.writeText(text)
      .then(() => showToast("Menu copied to clipboard!"))
      .catch(err => {
        console.error("Clipboard copy failed: ", err);
        showToast("Failed to copy menu", "error");
      });
  });

  sendWhatsappBtn.addEventListener("click", () => {
    const text = encodeURIComponent(whatsappPreview.textContent.trim());
    window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank");
  });

  // Substitution search input
  subSearchInput.addEventListener("input", (e) => {
    renderSubstitutions(e.target.value);
  });


  // --- VIEW RENDERING ENGINE ---
  
  function renderActiveView(viewName) {
    updateCommonHeader();
    switch (viewName) {
      case "dashboard":
        renderDashboard();
        break;
      case "planner":
        renderPlannerDay(state.selectedDay);
        break;
      case "groceries":
        renderGroceryList();
        break;
      case "substitutions":
        renderSubstitutions(subSearchInput.value);
        break;
      case "budget":
        recalculateBudgetFeasibility();
        break;
    }
  }

  // Update dates, greetings, and global quick stats header
  function updateCommonHeader() {
    // Current Local Day Formatting
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateObj = new Date();
    currentDateStr.textContent = dateObj.toLocaleDateString("en-IN", options);

    // Calculate Planned Meals stats
    let totalMealsCount = 0;
    let totalWeeklyCost = 0;
    DAYS.forEach(day => {
      ["breakfast", "lunch", "dinner"].forEach(slot => {
        const recipeId = state.mealPlan[day][slot];
        if (recipeId) {
          totalMealsCount++;
          const recipe = getRecipeById(recipeId);
          if (recipe) {
            totalWeeklyCost += getAdjustedCost(recipe.costPerServing);
          }
        }
      });
    });

    statPlannedMeals.textContent = `${totalMealsCount}/21`;
    statTotalCost.textContent = `₹${totalWeeklyCost}`;
  }

  // Today's Date representation in string
  function getSystemTodayDay() {
    const dayOfWeek = new Date().getDay();
    const dayIndexMap = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
    return dayIndexMap[dayOfWeek];
  }

  // Renders the Dashboard Today panel
  function renderDashboard() {
    const today = getSystemTodayDay();
    const menu = state.mealPlan[today];
    
    // Set Slot Titles
    const bRecipe = menu.breakfast ? getRecipeById(menu.breakfast) : null;
    const lRecipe = menu.lunch ? getRecipeById(menu.lunch) : null;
    const dRecipe = menu.dinner ? getRecipeById(menu.dinner) : null;

    todayBreakfastName.innerHTML = bRecipe 
      ? `${bRecipe.name} <span style="font-size: 0.8rem; font-weight: normal; color: var(--text-secondary); display:block; margin-top:0.25rem;">(₹${getAdjustedCost(bRecipe.costPerServing)})</span>` 
      : `<span class="slot-meal-empty">No meal planned</span>`;
    
    todayLunchName.innerHTML = lRecipe 
      ? `${lRecipe.name} <span style="font-size: 0.8rem; font-weight: normal; color: var(--text-secondary); display:block; margin-top:0.25rem;">(₹${getAdjustedCost(lRecipe.costPerServing)})</span>` 
      : `<span class="slot-meal-empty">No meal planned</span>`;
      
    todayDinnerName.innerHTML = dRecipe 
      ? `${dRecipe.name} <span style="font-size: 0.8rem; font-weight: normal; color: var(--text-secondary); display:block; margin-top:0.25rem;">(₹${getAdjustedCost(dRecipe.costPerServing)})</span>` 
      : `<span class="slot-meal-empty">No meal planned</span>`;

    // Active Prep checklist aggregation for today
    todayInstructionsList.innerHTML = "";
    const activeInstructions = [];

    [
      { name: "Breakfast", recipe: bRecipe },
      { name: "Lunch", recipe: lRecipe },
      { name: "Dinner", recipe: dRecipe }
    ].forEach(item => {
      if (item.recipe && item.recipe.instructions) {
        // Collect first 2 instructions of each planned meal for daily checklist brevity
        item.recipe.instructions.slice(0, 2).forEach((step, idx) => {
          activeInstructions.push({
            meal: item.name,
            step: `${idx + 1}. [${item.recipe.name}] ${step}`
          });
        });
      }
    });

    if (activeInstructions.length === 0) {
      todayInstructionsList.innerHTML = `
        <li class="cook-instruction-item" style="border-left-color: var(--text-muted)">
          <span>No meals scheduled for today. Add breakfast/lunch/dinner in the planner to see instructions.</span>
        </li>
      `;
    } else {
      activeInstructions.forEach(instr => {
        const li = document.createElement("li");
        li.className = "cook-instruction-item";
        li.innerHTML = `
          <div>
            <strong style="color: var(--primary); font-size: 0.75rem; text-transform: uppercase; display: block;">${instr.meal}</strong>
            <span style="font-size: 0.9rem;">${instr.step}</span>
          </div>
        `;
        todayInstructionsList.appendChild(li);
      });
    }

    // Compile WhatsApp preview text
    let messageText = `*🍛 RASOI DAILY PLANNER - ${DAY_LABELS[today].toUpperCase()}*\n\n`;
    messageText += `*🍳 Breakfast:* ${bRecipe ? bRecipe.name : "Not Planned"}\n`;
    messageText += `*🍚 Lunch:* ${lRecipe ? lRecipe.name : "Not Planned"}\n`;
    messageText += `*🍲 Dinner:* ${dRecipe ? dRecipe.name : "Not Planned"}\n\n`;
    
    messageText += `*👨‍🍳 Preparation Guidelines for Cook:*\n`;
    if (activeInstructions.length > 0) {
      let counter = 1;
      [bRecipe, lRecipe, dRecipe].forEach(r => {
        if (r) {
          messageText += `\n_${r.name}_:\n`;
          r.instructions.forEach(step => {
            messageText += `${counter}. ${step}\n`;
            counter++;
          });
        }
      });
    } else {
      messageText += `No meals scheduled today. Please rest or confirm with owner!`;
    }

    whatsappPreview.textContent = messageText;
  }

  // Global exposes for template slots triggers
  window.openMealSelector = function(day, slot) {
    const activeDay = day === "today" ? getSystemTodayDay() : day;
    state.activeSlot.day = activeDay;
    state.activeSlot.slot = slot;
    
    // Update Modal Header
    modalSlotTitle.textContent = `Set Meal for ${DAY_LABELS[activeDay]} - ${slot.charAt(0).toUpperCase() + slot.slice(1)}`;
    
    // Reset search query
    recipeSearchInput.value = "";
    renderRecipeChoices("");

    mealSelectorModal.classList.add("active");
  };

  window.closeMealSelector = function() {
    mealSelectorModal.classList.remove("active");
  };

  // Render recipe selections in modal
  function renderRecipeChoices(query = "") {
    recipeModalList.innerHTML = "";
    const filtered = getAllRecipes().filter(r => 
      r.name.toLowerCase().includes(query.toLowerCase())
    );

    if (filtered.length === 0) {
      recipeModalList.innerHTML = `<p style="padding: 1rem; color: var(--text-secondary); text-align: center;">No matching recipes found. Add details below to cook a custom dish.</p>`;
      return;
    }

    filtered.forEach(recipe => {
      const row = document.createElement("div");
      row.className = "recipe-select-row";
      row.onclick = () => selectRecipe(recipe.id);
      row.innerHTML = `
        <div class="recipe-select-details">
          <span class="recipe-select-name">${recipe.name}</span>
          <span class="recipe-select-cost">${recipe.prepTime + recipe.cookTime} mins • Est. cost ₹${getAdjustedCost(recipe.costPerServing)}</span>
        </div>
        <span style="font-size: 1.25rem;">➕</span>
      `;
      recipeModalList.appendChild(row);
    });
  }

  // Handle recipe assignment
  function selectRecipe(recipeId) {
    const { day, slot } = state.activeSlot;
    if (day && slot) {
      state.mealPlan[day][slot] = recipeId;
      saveState();
      recalculateAllCostsAndGroceries();
      
      const recipe = getRecipeById(recipeId);
      showToast(`Scheduled ${recipe.name} for ${DAY_LABELS[day]} ${slot}`);
      closeMealSelector();
      
      // Refresh current view
      const activeNav = document.querySelector(".nav-item.active");
      if (activeNav) {
        renderActiveView(activeNav.getAttribute("data-view"));
      }
    }
  }

  // Recalculates cost state values on pricing config updates
  function recalculateAllCostsAndGroceries() {
    updateCommonHeader();
    saveState();
  }

  // Getter for planner's currently displayed day
  window.getSelectedDay = function() {
    return state.selectedDay;
  };

  // Renders the Day selection planner boxes
  function renderPlannerDay(day) {
    const menu = state.mealPlan[day];
    
    ["breakfast", "lunch", "dinner"].forEach(slot => {
      const recipeId = menu[slot];
      const card = document.getElementById(`planner-${slot}-card`);
      const titleEl = document.getElementById(`p-${slot}-title`);
      const metaEl = document.getElementById(`p-${slot}-meta`);
      const ingredientsEl = document.getElementById(`p-${slot}-ingredients`);

      if (recipeId) {
        const recipe = getRecipeById(recipeId);
        if (recipe) {
          card.classList.add("filled");
          titleEl.textContent = recipe.name;
          
          metaEl.innerHTML = `
            <div class="meta-item">⏱️ <strong>${recipe.prepTime + recipe.cookTime}m</strong></div>
            <div class="meta-item">💰 <strong>₹${getAdjustedCost(recipe.costPerServing)}</strong></div>
          `;
          
          // Print abbreviated preview list of ingredients
          const ingList = recipe.ingredients.map(ing => ing.name).join(", ");
          ingredientsEl.innerHTML = `
            <div style="font-weight: 600; margin-bottom: 0.25rem; color: var(--text-primary);">Ingredients:</div>
            <div style="display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; text-overflow: ellipsis;">
              ${ingList}
            </div>
            <button class="btn btn-outline" style="padding: 0.2rem 0.5rem; font-size: 0.75rem; margin-top: 0.75rem;" onclick="removeMealSlot('${day}', '${slot}')">🧹 Clear Slot</button>
          `;
        }
      } else {
        card.classList.remove("filled");
        titleEl.textContent = "Empty Slot";
        metaEl.innerHTML = "";
        ingredientsEl.innerHTML = `
          <button class="btn btn-primary change-meal-btn" onclick="openMealSelector('${day}', '${slot}')">➕ Add Meal</button>
        `;
      }
    });

    // Populate active day's cook instructions list
    activeDayInstructionsList.innerHTML = "";
    let totalSteps = 0;

    ["breakfast", "lunch", "dinner"].forEach(slot => {
      const recipeId = menu[slot];
      if (recipeId) {
        const recipe = getRecipeById(recipeId);
        if (recipe && recipe.instructions) {
          recipe.instructions.forEach((step, index) => {
            totalSteps++;
            const li = document.createElement("li");
            li.className = "cook-instruction-item";
            li.innerHTML = `
              <div>
                <strong style="color: var(--secondary); font-size: 0.75rem; text-transform: uppercase; display: block;">${slot} • Step ${index + 1} (${recipe.name})</strong>
                <span style="font-size: 0.9rem;">${step}</span>
              </div>
            `;
            activeDayInstructionsList.appendChild(li);
          });
        }
      }
    });

    if (totalSteps === 0) {
      activeDayInstructionsList.innerHTML = `
        <li class="cook-instruction-item" style="border-left-color: var(--text-muted)">
          <span>No meals scheduled for this day yet. Select meals above to generate preparation steps.</span>
        </li>
      `;
    }
  }

  // Clear slot function
  window.removeMealSlot = function(day, slot) {
    if (state.mealPlan[day] && state.mealPlan[day][slot]) {
      const rName = getRecipeById(state.mealPlan[day][slot]).name;
      state.mealPlan[day][slot] = null;
      saveState();
      recalculateAllCostsAndGroceries();
      renderPlannerDay(day);
      showToast(`Removed ${rName} from planner`, "info");
    }
  };

  // --- GROCERY LIST GENERATION AND INTERACTIVE LOGIC ---
  
  function renderGroceryList() {
    groceryCategoriesContainer.innerHTML = "";
    
    // Aggregation maps
    const listMap = {}; // name_unit: { name, amount, unit, category, estCost }
    
    DAYS.forEach(day => {
      ["breakfast", "lunch", "dinner"].forEach(slot => {
        const recipeId = state.mealPlan[day][slot];
        if (recipeId) {
          const recipe = getRecipeById(recipeId);
          if (recipe && recipe.ingredients) {
            recipe.ingredients.forEach(ing => {
              const key = `${ing.name.toLowerCase().trim()}_${ing.unit.toLowerCase().trim()}`;
              if (listMap[key]) {
                listMap[key].amount += ing.amount;
                listMap[key].estCost += ing.estCost;
              } else {
                listMap[key] = {
                  name: ing.name,
                  amount: ing.amount,
                  unit: ing.unit,
                  category: ing.category,
                  estCost: ing.estCost
                };
              }
            });
          }
        }
      });
    });

    const items = Object.values(listMap);

    if (items.length === 0) {
      groceryCategoriesContainer.innerHTML = `<p style="padding: 2rem; color: var(--text-secondary); text-align: center; border: 2px dashed var(--border-color); border-radius: var(--border-radius-md);">Your grocery checklist is empty. Add dishes to your weekly planner to automatically compile your grocery requirements.</p>`;
      
      summaryTotalItems.textContent = "0";
      summaryCheckedItems.textContent = "0";
      summaryUncheckedCost.textContent = "₹0";
      summaryTotalCost.textContent = "₹0";
      return;
    }

    // Group items by category
    const categorized = {
      vegetables: [],
      dairy: [],
      staples: [],
      spices: [],
      meat: [],
      others: []
    };

    items.forEach(item => {
      const cat = item.category || "others";
      if (categorized[cat]) {
        categorized[cat].push(item);
      } else {
        categorized.others.push(item);
      }
    });

    // Compute Stats
    let totalItems = items.length;
    let checkedItemsCount = 0;
    let totalCost = 0;
    let uncheckedCost = 0;

    items.forEach(item => {
      const cost = getAdjustedCost(item.estCost);
      totalCost += cost;
      if (state.groceryStatus[item.name]) {
        checkedItemsCount++;
      } else {
        uncheckedCost += cost;
      }
    });

    // Update Summary boxes
    summaryTotalItems.textContent = totalItems;
    summaryCheckedItems.textContent = checkedItemsCount;
    summaryUncheckedCost.textContent = `₹${uncheckedCost}`;
    summaryTotalCost.textContent = `₹${totalCost}`;

    // Render Category Containers
    const catLabels = {
      vegetables: "🥦 Fresh Vegetables & Herbs",
      dairy: "🧀 Dairy & Curd Products",
      staples: "🌾 Staples, Flour & Rice",
      spices: "🌶️ Dry Spices & Cooking Oils",
      meat: "🥩 Eggs & Protein",
      others: "📦 Miscellaneous Grocery Items"
    };

    Object.keys(categorized).forEach(cat => {
      const list = categorized[cat];
      if (list.length === 0) return;

      const catCard = document.createElement("div");
      catCard.className = "grocery-category-card";
      
      let html = `
        <div class="category-header">${catLabels[cat]}</div>
        <ul class="grocery-item-list">
      `;

      list.forEach(item => {
        const isChecked = state.groceryStatus[item.name] ? "checked" : "";
        const cost = getAdjustedCost(item.estCost);
        html += `
          <li class="grocery-item-row">
            <label class="grocery-check-label">
              <input type="checkbox" class="grocery-checkbox" data-name="${item.name}" ${isChecked}>
              <span class="grocery-name">${item.name}</span>
            </label>
            <span class="grocery-qty">${item.amount} ${item.unit}</span>
            <span class="grocery-cost">₹${cost}</span>
          </li>
        `;
      });

      html += `</ul>`;
      catCard.innerHTML = html;
      groceryCategoriesContainer.appendChild(catCard);
    });

    // Bind event listeners to new checkboxes
    document.querySelectorAll(".grocery-checkbox").forEach(box => {
      box.addEventListener("change", (e) => {
        const name = e.target.getAttribute("data-name");
        state.groceryStatus[name] = e.target.checked;
        saveState();
        
        // Quick update values instead of full redraw to avoid losing scroll
        recalculateGrocerySums();
      });
    });
  }

  // Update summary cost variables on checkbox clicking
  function recalculateGrocerySums() {
    // Recompute based on active items
    const listMap = {};
    DAYS.forEach(day => {
      ["breakfast", "lunch", "dinner"].forEach(slot => {
        const recipeId = state.mealPlan[day][slot];
        if (recipeId) {
          const recipe = getRecipeById(recipeId);
          if (recipe && recipe.ingredients) {
            recipe.ingredients.forEach(ing => {
              const key = `${ing.name.toLowerCase().trim()}_${ing.unit.toLowerCase().trim()}`;
              if (listMap[key]) {
                listMap[key].estCost += ing.estCost;
              } else {
                listMap[key] = {
                  name: ing.name,
                  estCost: ing.estCost
                };
              }
            });
          }
        }
      });
    });

    const items = Object.values(listMap);
    let totalItems = items.length;
    let checkedItemsCount = 0;
    let totalCost = 0;
    let uncheckedCost = 0;

    items.forEach(item => {
      const cost = getAdjustedCost(item.estCost);
      totalCost += cost;
      if (state.groceryStatus[item.name]) {
        checkedItemsCount++;
      } else {
        uncheckedCost += cost;
      }
    });

    summaryTotalItems.textContent = totalItems;
    summaryCheckedItems.textContent = checkedItemsCount;
    summaryUncheckedCost.textContent = `₹${uncheckedCost}`;
    summaryTotalCost.textContent = `₹${totalCost}`;
    
    // Sync headers
    statTotalCost.textContent = `₹${totalCost}`;
  }

  // --- SUBSTITUTIONS DIRECTORY RENDERER ---
  
  function renderSubstitutions(query = "") {
    substitutionsGrid.innerHTML = "";
    const filtered = window.RECIPE_DATA.substitutions.filter(sub => 
      sub.original.toLowerCase().includes(query.toLowerCase()) ||
      sub.substitute.toLowerCase().includes(query.toLowerCase()) ||
      sub.reason.toLowerCase().includes(query.toLowerCase())
    );

    if (filtered.length === 0) {
      substitutionsGrid.innerHTML = `<p style="grid-column: 1/-1; padding: 2rem; color: var(--text-secondary); text-align: center;">No matching ingredient substitutions found. Try typing a generic ingredient like 'Tomato' or 'Cream'.</p>`;
      return;
    }

    filtered.forEach(sub => {
      const card = document.createElement("div");
      card.className = "sub-card";
      card.innerHTML = `
        <div>
          <div class="sub-swap">
            <span>${sub.original}</span>
            <span class="sub-swap-arrow">➡️</span>
            <span style="color: var(--secondary);">${sub.substitute}</span>
          </div>
          <p class="sub-reason" style="margin-top: 0.5rem;">${sub.reason}</p>
        </div>
        <div class="sub-ratio">
          <strong>Swap Ratio:</strong> ${sub.ratio}
        </div>
      `;
      substitutionsGrid.appendChild(card);
    });
  }

  // --- BUDGET FEASIBILITY RING UPDATING ---
  
  function recalculateBudgetFeasibility() {
    let totalCost = 0;
    DAYS.forEach(day => {
      ["breakfast", "lunch", "dinner"].forEach(slot => {
        const recipeId = state.mealPlan[day][slot];
        if (recipeId) {
          const recipe = getRecipeById(recipeId);
          if (recipe) {
            totalCost += getAdjustedCost(recipe.costPerServing);
          }
        }
      });
    });

    // Pct calculation
    const budgetTarget = state.weeklyBudget || 1500;
    const percent = Math.round((totalCost / budgetTarget) * 100);

    // Render Circle Ring
    // Circumference = 440
    const circumference = 440;
    let offset = circumference;
    if (percent > 0) {
      const capPercent = Math.min(percent, 100);
      offset = circumference - (circumference * capPercent / 100);
    }
    
    budgetRing.style.strokeDashoffset = offset;
    budgetPctText.textContent = `${percent}%`;

    // Color ring and badges based on limits
    budgetRing.classList.remove("status-good", "status-warning", "status-danger");
    budgetStatusBadge.className = "budget-status-label";
    
    let summaryText = "";

    if (percent <= 75) {
      budgetRing.style.stroke = "var(--budget-good)";
      budgetStatusBadge.classList.add("status-good");
      budgetStatusBadge.textContent = "Budget-Friendly";
      summaryText = `Your weekly planned meals cost (₹${totalCost}) is well below your target of ₹${budgetTarget}. Your wallet and cook are in perfect harmony!`;
    } else if (percent <= 100) {
      budgetRing.style.stroke = "var(--budget-warning)";
      budgetStatusBadge.classList.add("status-warning");
      budgetStatusBadge.textContent = "Moderate Spend";
      summaryText = `You are approaching your budget limit (₹${totalCost} spent out of ₹${budgetTarget}). Consider swapping 1-2 premium dishes (like Paneer or Chicken) for lentils or green veggies.`;
    } else {
      budgetRing.style.stroke = "var(--budget-danger)";
      budgetStatusBadge.classList.add("status-danger");
      budgetStatusBadge.textContent = "Over Budget";
      const extra = totalCost - budgetTarget;
      summaryText = `Alert! You are over budget by ₹${extra} (₹${totalCost} spent out of ₹${budgetTarget}). Look at our substitutions list to swap out expensive ingredients (e.g. using Tamarind for tomatoes) and optimize grocery bills.`;
    }

    budgetSummaryVerdict.textContent = summaryText;
    
    // Sync configuration values
    weeklyBudgetInput.value = budgetTarget;
    configWeeklyBudget.value = budgetTarget;
    configRegion.value = state.pricingTier;
  }

  // --- INITIAL APP STARTUP ---
  loadState();
  setTodayAsActive();
  recalculateAllCostsAndGroceries();
  renderActiveView("dashboard");
});
