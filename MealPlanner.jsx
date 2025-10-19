import React, { useState, useEffect, useCallback, useMemo } from 'react';
// --- All external dependencies (Firebase, etc.) removed for max stability (Local Storage Model) ---

// --- Icon Mockup (using inline SVG for lucide-react equivalent) ---

const CalendarIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
);
const ListIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/></svg>
);
const DollarSignIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="1" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
);
const SettingsIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.44a2 2 0 0 1-2 2h-.44a2 2 0 0 0-2 2v.44a2 2 0 0 1-2 2H2v.44a2 2 0 0 0 2 2h.44a2 2 0 0 1 2 2v.44a2 2 0 0 0 2 2h.44a2 2 0 0 1 2 2v.44a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.44a2 2 0 0 1 2-2h.44a2 2 0 0 0 2-2v-.44a2 2 0 0 1 2-2h.44v-.44a2 2 0 0 0-2-2h-.44a2 2 0 0 1-2-2v-.44a2 2 0 0 0-2-2h-.44a2 2 0 0 1-2-2V2z"/><circle cx="12" cy="12" r="3"/></svg>
);
const UtensilsIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15v6"/><path d="M11.3 14.3l4.5-4.5"/><path d="M12.7 15.7l4.5-4.5"/><path d="M18.1 11.3l-4.5 4.5"/></svg>
);
const PlusIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/></svg>
);
const XIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
);
const Trash2Icon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
);
const ChevronLeftIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
);
const ChevronRightIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
);
const PrinterIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v8H6z"/></svg>
);
const RefreshCwIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.82L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.82L3 16"/><path d="M3 21v-5h5"/></svg>
);
const RotateCcwIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 4v6h6"/><path d="M3 17a9 9 0 0 0 15.32 5.08A9 9 0 0 0 21 12V6"/></svg>
);
const LockIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
);
const Edit3Icon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
);


// --- Fixed Colors for Meal Types ---
const MEAL_TYPE_COLORS = {
  'breakfast': 'bg-yellow-500/10 text-yellow-800',
  'lunch': 'bg-green-500/10 text-green-800',
  'dinner': 'bg-indigo-500/10 text-indigo-800',
  'skipped': 'bg-gray-200/50 text-gray-500',
  'empty': 'bg-gray-50/50 text-gray-400',
};


// --- Data Models & Mock Data (Expanded to ~300 Recipes for Maximum Variety) ---

const MEAL_STYLES = [
  { key: "balanced", label: "Balanced", color: "text-indigo-600 bg-indigo-50" },
  { key: "healthy", label: "Healthy", color: "text-emerald-600 bg-emerald-50" },
  { key: "usa_popular", label: "USA Popular", color: "text-rose-600 bg-rose-50" },
  { key: "budget", label: "Budget", color: "text-orange-600 bg-orange-50" },
  { key: "kids_friendly", label: "Kids-Friendly", color: "text-yellow-600 bg-yellow-50" },
  { key: "mediterranean", label: "Mediterranean", color: "text-blue-600 bg-blue-50" },
];

const DIET_TOGGLES = [
  { key: "vegetarian", label: "Vegetarian" },
  { key: "vegan", label: "Vegan" },
  { key: "gluten_free", label: "Gluten-Free" },
  { key: "dairy_free", label: "Dairy-Free" },
  { key: "halal", label: "Halal" },
];

// --- Programmatic Meal Generation for massive variety (Goal: ~300 Meals) ---

const PROTEINS = [
    { name: 'Chicken Breast', tags: ['halal'], price: 0.04 },
    { name: 'Ground Beef', tags: ['halal'], price: 0.06 },
    { name: 'Tofu', tags: ['vegan'], price: 0.03 },
    { name: 'Salmon Fillet', tags: ['seafood'], price: 0.15 },
    { name: 'Black Beans', tags: ['vegan'], price: 0.003 },
    { name: 'Shrimp', tags: ['seafood'], price: 0.18 },
    { name: 'Turkey', tags: ['halal'], price: 0.05 }, // Added Turkey
    { name: 'Sausage', tags: ['usa_popular'], price: 0.08 }, // Added Sausage
    { name: 'Eggs', tags: ['vegetarian'], price: 0.35 },
];

const CARBS_SIDES = [
    { name: 'Rice', type: 'Grains', price: 0.001 },
    { name: 'Quinoa', type: 'Grains', price: 0.009 },
    { name: 'Pasta', type: 'Grains', price: 0.001 },
    { name: 'Sweet Potato', type: 'Starch', price: 0.003 },
    { name: 'Mashed Potatoes', type: 'Starch', price: 0.003 },
    { name: 'Noodles', type: 'Grains', price: 0.002 },
    { name: 'Tater Tots', type: 'Starch', price: 0.005 }, // Added Tater Tots
    { name: 'Tortellini', type: 'Grains', price: 0.015 }, // Added Tortellini
];

const PROGRAMMATIC_MEALS = [];
let mealCounter = 1;

// --- DYNAMIC DINNERS (Approx. 180 meals - High Variety) ---
const STYLES_D = ['balanced', 'healthy', 'usa_popular', 'budget', 'mediterranean', 'kids_friendly'];
const COOKING_METHODS = ['Curry', 'Stir-fry', 'Roasted', 'Casserole', 'Tacos', 'Skillet Meal', 'Soup', 'Grilled']; // Added Grilled

PROTEINS.forEach(protein => {
    CARBS_SIDES.forEach(side => {
        COOKING_METHODS.forEach(method => {
            STYLES_D.forEach(style => {
                const mealName = `${protein.name} ${method} with ${side.name}`;
                const id = `d-gen-${mealCounter++}`;
                
                // Enhanced Tagging for Kid-Friendly Dinners (simple methods/proteins)
                const isKidDinner = (method === 'Tacos' || method === 'Roasted' || method === 'Skillet Meal' || method === 'Grilled') && (protein.name.includes('Chicken') || protein.name.includes('Beef') || protein.name.includes('Sausage'));

                PROGRAMMATIC_MEALS.push({
                    id,
                    name: mealName,
                    type: 'dinner',
                    style: [style, 'balanced', 'usa_popular', 'healthy', ...(isKidDinner ? ['kids_friendly'] : [])], // Ensure strong base tagging
                    tags: [...protein.tags, side.type === 'Grains' ? 'high-carb' : ''],
                    ingredients: [
                        { name: protein.name, qty: 150, unit: 'g', category: 'Protein', estPrice: protein.price },
                        { name: side.name, qty: 100, unit: 'g', category: side.type, estPrice: side.price },
                        { name: 'Mixed Veggies', qty: 100, unit: 'g', category: 'Produce', estPrice: 0.005 },
                        { name: 'Cooking Oil', qty: 10, unit: 'ml', category: 'Pantry', estPrice: 0.001 },
                    ],
                });
            });
        });
    });
});


// --- DYNAMIC LUNCHES (Approx. 80 meals - High Filter Resilience) ---
const LUNCH_BASES = ['Salad', 'Wrap', 'Bowl', 'Soup', 'Pinwheels', 'Nuggets']; // Added more kid-friendly bases
const LUNCH_PROTEINS = [
    { name: 'Chicken', tags: ['halal'], price: 0.04 },
    { name: 'Tofu', tags: ['vegan', 'vegetarian'], price: 0.03 },
    { name: 'Chickpeas', tags: ['vegan', 'vegetarian'], price: 0.002 },
    { name: 'Deli Ham', tags: ['usa_popular'], price: 0.05 } // Added Ham for lunch variety
];
const STYLES_L = ['balanced', 'healthy', 'budget', 'mediterranean', 'usa_popular', 'kids_friendly'];

LUNCH_PROTEINS.forEach(protein => { 
    LUNCH_BASES.forEach(base => {
        STYLES_L.forEach(style => {
            const mealName = `${protein.name} ${base}`;
            const id = `l-gen-${mealCounter++}`;

            PROGRAMMATIC_MEALS.push({
                id,
                name: mealName,
                type: 'lunch',
                // GUARANTEED TAGGING: All dynamic lunches are now strongly tagged as balanced, healthy, and kid-friendly
                style: [style, 'healthy', 'usa_popular', 'kids_friendly', 'balanced'], 
                tags: [...protein.tags, 'gluten_free', 'dairy_free'], 
                allergens: [],
                ingredients: [
                    { name: protein.name, qty: 80, unit: 'g', category: 'Protein', estPrice: protein.price * 0.7 },
                    { name: 'Greens/Broth', qty: 100, unit: 'g', category: 'Produce', estPrice: 0.004 },
                    { name: 'Quinoa/Rice', qty: 50, unit: 'g', category: 'Grains', estPrice: 0.004 },
                    { name: 'Lemon Juice', qty: 10, unit: 'ml', category: 'Pantry', estPrice: 0.001 },
                ],
            });
        });
    });
});

// --- DYNAMIC BREAKFASTS (Approx. 30 meals - High Filter Resilience) ---
const BREAKFAST_BASES = [
    { name: 'Overnight Oats', type: 'Oats', tags: ['vegan', 'healthy', 'dairy_free', 'gluten_free'] },
    { name: 'Tofu Scramble', type: 'Eggs/Tofu', tags: ['vegan', 'healthy', 'gluten_free'] },
    { name: 'Fruit Smoothie', type: 'Fruit', tags: ['vegan', 'healthy', 'dairy_free', 'gluten_free'] },
    { name: 'Black Bean Scramble', type: 'Eggs/Tofu', tags: ['vegetarian', 'healthy', 'gluten_free'] },
    { name: 'Yogurt Bowl', type: 'Dairy', tags: ['balanced', 'vegetarian', 'gluten_free', 'usa_popular'], allergens: ['dairy'] },
    { name: 'Waffles/Pancakes', type: 'Grains', tags: ['kids_friendly', 'usa_popular', 'vegetarian'] }, // Added more distinct kid options
];
BREAKFAST_BASES.forEach((base, index) => {
    PROGRAMMATIC_MEALS.push({
        id: `b-dyn-${mealCounter++}`,
        name: base.name,
        type: 'breakfast',
        // GUARANTEED TAGGING: All dynamic breakfasts are now tagged as kid-friendly
        style: ['healthy', 'balanced', 'vegetarian', 'usa_popular', 'kids_friendly'], 
        tags: base.tags,
        allergens: base.allergens || [],
        ingredients: [
            { name: base.type.includes('Oats') ? 'Oats' : 'Tofu', qty: 100, unit: 'g', category: 'Protein/Grains', estPrice: 0.005 },
            { name: 'Berries', qty: 50, unit: 'g', category: 'Produce', estPrice: 0.015 },
            { name: 'Nut Milk/Water', qty: 150, unit: 'ml', category: 'Pantry', estPrice: 0.002 },
        ]
    });
});


// Combine base and dynamically generated meals (~300+ total)
const MOCK_MEALS = [ 
    // Hand-crafted items for quality
    { id: 'd-potpie', name: 'Chicken Pot Pie', type: 'dinner', style: ['kids_friendly', 'usa_popular', 'balanced'], tags: [], ingredients: [{ name: 'Chicken Breast', qty: 100, unit: 'g', category: 'Protein', estPrice: 0.04 }, { name: 'Pie Crust', qty: 100, unit: 'g', category: 'Grains', estPrice: 0.005 }, { name: 'Mixed Veggies', qty: 150, unit: 'g', category: 'Frozen', estPrice: 0.004 }] },
    { id: 'd-lasagna', name: 'Vegetarian Spinach Lasagna', type: 'dinner', style: ['vegetarian', 'balanced'], tags: ['vegetarian'], ingredients: [{ name: 'Lasagna Noodles', qty: 100, unit: 'g', category: 'Grains', estPrice: 0.002 }, { name: 'Ricotta Cheese', qty: 100, unit: 'g', category: 'Dairy', estPrice: 0.03 }, { name: 'Spinach', qty: 100, unit: 'g', category: 'Produce', estPrice: 0.01 }] },
    // NEW DEDICATED KID-FRIENDLY ADDITIONS
    { id: 'd-macncheese', name: 'Homemade Mac N Cheese', type: 'dinner', style: ['kids_friendly', 'budget', 'usa_popular'], tags: ['vegetarian'], ingredients: [{ name: 'Macaroni', qty: 150, unit: 'g', category: 'Grains', estPrice: 0.002 }, { name: 'Cheddar Cheese', qty: 100, unit: 'g', category: 'Dairy', estPrice: 0.02 }] },
    { id: 'd-meatballs', name: 'Spaghetti & Meatballs', type: 'dinner', style: ['kids_friendly', 'usa_popular'], tags: ['halal'], ingredients: [{ name: 'Ground Beef Meatballs', qty: 150, unit: 'g', category: 'Protein', estPrice: 0.07 }, { name: 'Spaghetti', qty: 100, unit: 'g', category: 'Grains', estPrice: 0.001 }, { name: 'Tomato Sauce', qty: 150, unit: 'ml', category: 'Pantry', estPrice: 0.005 }] },
    { id: 'l-pbj', name: 'Classic PB&J Sandwich', type: 'lunch', style: ['kids_friendly', 'budget'], tags: ['vegetarian'], ingredients: [{ name: 'Bread', qty: 100, unit: 'g', category: 'Grains', estPrice: 0.003 }, { name: 'Peanut Butter', qty: 50, unit: 'g', category: 'Pantry', estPrice: 0.01 }, { name: 'Jam', qty: 30, unit: 'g', category: 'Pantry', estPrice: 0.005 }] },
    { id: 'b-toastfruit', name: 'Cinnamon Toast w/ Fruit', type: 'breakfast', style: ['kids_friendly', 'budget'], tags: ['vegetarian'], ingredients: [{ name: 'Bread', qty: 100, unit: 'g', category: 'Grains', estPrice: 0.003 }, { name: 'Cinnamon', qty: 5, unit: 'g', category: 'Spices', estPrice: 0.001 }, { name: 'Banana', qty: 100, unit: 'g', category: 'Produce', estPrice: 0.02 }] },

    // Add the rest of the generated meals
    ...PROGRAMMATIC_MEALS
];
console.log(`Total meals loaded: ${MOCK_MEALS.length}`);


const getStyleColor = (styleKey) => {
  const style = MEAL_STYLES.find(s => s.key === styleKey);
  return style ? style.color : 'text-gray-600 bg-gray-50';
};

// --- Utility Functions ---

// Date utilities
const getMonthName = (date) => date.toLocaleString('default', { month: 'long' });
const getYear = (date) => date.getFullYear();

// Local Storage Handlers (Simplified)
const getLocalMeals = () => {
    const customMealsJson = localStorage.getItem('customMeals');
    const customMeals = customMealsJson ? JSON.parse(customMealsJson) : [];
    // Combine base and custom meals, filtering out any duplicate IDs from custom list
    const existingIds = new Set(MOCK_MEALS.map(m => m.id));
    const uniqueCustomMeals = customMeals.filter(m => !existingIds.has(m.id));
    return [...MOCK_MEALS, ...uniqueCustomMeals];
};

const saveCustomMealLocally = (newMeal) => {
    const customMealsJson = localStorage.getItem('customMeals');
    let customMeals = customMealsJson ? JSON.parse(customMealsJson) : [];
    customMeals.push({ ...newMeal, isCustom: true, id: `custom-${Date.now()}` }); // Ensure unique ID
    localStorage.setItem('customMeals', JSON.stringify(customMeals));
    return [...MOCK_MEALS, ...customMeals]; // Return updated full list
};


// Ingredient Parsing Utility 
const parseIngredients = (text) => {
    // Expected format: "Name:QtyUnit:Category:EstPrice; Name2:QtyUnitUnit:Category2:EstPrice2"
    if (!text) return [];
    return text.split(';').map(item => {
        const parts = item.trim().split(':');
        if (parts.length < 4) {
            console.error('Invalid ingredient format:', item);
            return null;
        }
        
        const [name, qtyUnit, category, estPriceStr] = parts;
        
        // Simple regex to separate quantity and unit (e.g., "100g" -> 100, "g")
        const match = qtyUnit.match(/(\d+\.?\d*)\s*([a-zA-Z]+)/);
        const qty = match ? parseFloat(match[1]) : 0;
        const unit = match ? match[2] : 'unit';
        
        return {
            name: name.trim(),
            qty: qty,
            unit: unit.trim(),
            category: category.trim(),
            estPrice: parseFloat(estPriceStr) || 0,
        };
    }).filter(Boolean);
};

// Generation Logic
const DAYS_IN_PLAN = 28;
// MAX_HISTORY_LENGTH = 21 (7 days * 3 meals). 
const MAX_HISTORY_LENGTH = 21; 

const filterMeals = (meals, styles, diets) => {
  // FIX 1: Ensure 'OR' logic for styles: meal must match ANY selected style
  let filtered = meals.filter(meal => 
    styles.some(style => meal.style && meal.style.includes(style))
  );

  // FIX 2: Apply diet filters only if the diet is explicitly set to true.
  // This prevents filtering logic from running if selectedDiets is {} or {vegan: false}.
  
  if (diets.vegetarian === true) {
      filtered = filtered.filter(m => m.tags && (m.tags.includes('vegetarian') || m.tags.includes('vegan')));
  }
  if (diets.vegan === true) {
      filtered = filtered.filter(m => m.tags && m.tags.includes('vegan'));
  }
  if (diets.gluten_free === true) {
      filtered = filtered.filter(m => m.tags && m.tags.includes('gluten_free'));
  }
  // Special handling for Dairy-Free (checking allergens array)
  if (diets.dairy_free === true) {
      filtered = filtered.filter(m => !m.allergens || (m.allergens && !m.allergens.includes('dairy')));
  }
  if (diets.halal === true) {
      filtered = filtered.filter(m => m.tags && m.tags.includes('halal'));
  }

  return filtered;
};

// NEW: Helper to get the key for a locked meal (date-type)
const getMealKey = (date, type) => `${date}-${type}`;


const generateMonthPlan = (currentDate, styles, diets, people, allMeals, lockedMeals) => {
  const plan = {
    month: getMonthName(currentDate),
    year: getYear(currentDate),
    people,
    styles,
    days: [],
  };

  const availableMeals = {
    breakfast: filterMeals(allMeals.filter(m => m.type === 'breakfast'), styles, diets),
    lunch: filterMeals(allMeals.filter(m => m.type === 'lunch'), styles, diets),
    dinner: filterMeals(allMeals.filter(m => m.type === 'dinner'), styles, diets),
  };
  
  const mealHistory = []; // Tracks the last MAX_HISTORY_LENGTH meal IDs used (B, L, D)

  for (let i = 0; i < DAYS_IN_PLAN; i++) {
    const dayDate = new Date(currentDate);
    dayDate.setDate(currentDate.getDate() + i);
    const dateStr = dayDate.toISOString().split('T')[0];

    const dayPlan = { date: dateStr };

    const mealTypes = ['breakfast', 'lunch', 'dinner'];

    mealTypes.forEach(type => {
        const key = getMealKey(dateStr, type);

        // --- CHECK FOR LOCKED MEAL ---
        if (lockedMeals[key]) {
            // Use the locked meal and push its ID to history
            dayPlan[type] = lockedMeals[key];
            mealHistory.push(lockedMeals[key].id);
            return; 
        }
        // --- END LOCKED CHECK ---
        
        const pool = availableMeals[type];
        if (pool.length === 0) {
            // Display "No options available" in the calendar cell
            dayPlan[type] = { id: 'empty', name: 'No options available', type: type, style: ['budget'], ingredients: [] };
            return;
        }

        // 1. Prioritize non-repeating meal: exclude meals in the history buffer
        let nonRepeatedPool = pool.filter(meal => !mealHistory.includes(meal.id));
        
        let selectedMeal;
        if (nonRepeatedPool.length > 0) {
            // Select randomly from the variety pool
            selectedMeal = nonRepeatedPool[Math.floor(Math.random() * nonRepeatedPool.length)];
        } else {
            // Fallback: Pick the least recently used one
            const poolWithLastUsed = pool.map(meal => ({
                ...meal,
                lastUsedIndex: mealHistory.lastIndexOf(meal.id)
            }));
            
            poolWithLastUsed.sort((a, b) => {
                if (a.lastUsedIndex === -1 && b.lastUsedIndex !== -1) return -1;
                if (a.lastUsedIndex !== -1 && b.lastUsedIndex === -1) return 1;
                return a.lastUsedIndex - b.lastUsedIndex;
            });

            selectedMeal = poolWithLastUsed[0];
        }

        // Update history
        mealHistory.push(selectedMeal.id);
        if (mealHistory.length > MAX_HISTORY_LENGTH) {
            mealHistory.shift(); // Remove the oldest entry
        }

        dayPlan[type] = selectedMeal;
    });

    plan.days.push(dayPlan);
  }

  return plan;
};

// --- NEW UTILITY: Convert quantity and unit for shopping display (Handles Unit Toggle) ---
const convertToShoppingUnit = (qty, unit, system) => {
    if (system === 'metric') {
        if (unit === 'g' && qty >= 1000) {
            return `${(qty / 1000).toFixed(2)} kg`;
        }
        if (unit === 'ml' && qty >= 1000) {
            return `${(qty / 1000).toFixed(2)} L`;
        }
        // Keep small amounts in base metric units
        return `${qty.toFixed(0)} ${unit}`;
    } else { // Standard/Default (US/Imperial approach for simplicity)
        if (unit === 'g') {
            return `${qty.toFixed(0)} grams`;
        }
        if (unit === 'ml') {
            return `${qty.toFixed(0)} ml`;
        }
        // Unit conversion is complex and relies on libraries, so we keep standard metric for "standard" setting
        return `${qty.toFixed(0)} ${unit}`;
    }
};

const buildGroceryList = (plan, priceOverrides) => {
  if (!plan || !plan.days) return { items: [], totalEst: 0, byCategory: {} };

  const consolidated = {};
  const people = plan.people || 2;

  plan.days.forEach(day => {
    ['breakfast', 'lunch', 'dinner'].forEach(mealType => {
      const meal = day[mealType];
      if (meal && meal.ingredients) {
        meal.ingredients.forEach(item => {
          const key = `${item.name}-${item.category}`; // Key used for price overrides
          const listKey = `${item.name}-${item.unit}-${item.category}`; // Key used for consolidation
          const scaledQty = item.qty * people / 2; // Scale based on default 2 people
          
          // Use override price if available, otherwise use default
          const unitPrice = priceOverrides[key] !== undefined 
            ? parseFloat(priceOverrides[key]) 
            : (item.estPrice || 0);
          
          if (consolidated[listKey]) {
            consolidated[listKey].totalQty += scaledQty;
          } else {
            consolidated[listKey] = {
              name: item.name,
              totalQty: scaledQty,
              unit: item.unit,
              category: item.category,
              estPrice: unitPrice, // Store the final unit price (default or override)
              priceKey: key, // Store key for editing
            };
          }
        });
      }
    });
  });

  const items = Object.values(consolidated);
  const totalEst = items.reduce((sum, item) => {
    // Only calculate cost based on the unit price * the total raw quantity
    return sum + (item.totalQty * item.estPrice);
  }, 0);

  const byCategory = items.reduce((acc, item) => {
    acc[item.category] = acc[item.category] || [];
    acc[item.category].push(item);
    return acc;
  }, {});
  
  // Sort items within categories
  Object.keys(byCategory).forEach(category => {
    byCategory[category].sort((a, b) => a.name.localeCompare(b.name));
  });

  // Sort categories
  const sortedByCategory = {};
  Object.keys(byCategory).sort().forEach(key => {
    sortedByCategory[key] = byCategory[key];
  });

  return { items, totalEst, byCategory: sortedByCategory };
};

// --- UI Components ---

// Button component mimicking shadcn/ui Button with Framer Motion feel
const Button = ({ children, className = '', variant = 'default', ...props }) => {
  let baseStyle = 'inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-300 transform active:scale-95 focus:outline-none focus:ring-4 ';
  
  if (variant === 'default') {
    baseStyle += 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30 hover:bg-indigo-700 focus:ring-indigo-300';
  } else if (variant === 'outline') {
    baseStyle += 'bg-white text-gray-700 border border-gray-300 shadow-sm hover:bg-gray-50 focus:ring-gray-200';
  } else if (variant === 'ghost') {
    baseStyle += 'bg-transparent text-gray-700 hover:bg-gray-100 focus:ring-gray-200';
  } else if (variant === 'destructive') {
    baseStyle += 'bg-rose-600 text-white shadow-lg shadow-rose-500/30 hover:bg-rose-700 focus:ring-rose-300';
  }

  return (
    <button
      className={`${baseStyle} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

// Chip component
const MealStyleChip = ({ styleKey, label, isSelected, onClick }) => {
  const { color } = MEAL_STYLES.find(s => s.key === styleKey) || {};
  
  const selectedStyle = isSelected 
    ? `ring-2 ring-offset-2 ring-current ${color}` 
    : `hover:bg-opacity-80`;

  return (
    <Button
      variant="ghost"
      onClick={() => onClick(styleKey)}
      className={`px-3 py-1 text-sm mr-2 mb-2 ${color} ${selectedStyle} transition-all duration-200`}
    >
      {label}
    </Button>
  );
};

// Toggle for diet/allergy
const DietAllergyToggle = ({ label, isSelected, onToggle }) => (
  <button
    onClick={onToggle}
    className={`px-4 py-2 text-sm rounded-full transition-colors duration-200 ${
      isSelected 
        ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/30' 
        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
    }`}
  >
    {label}
  </button>
);

// People Stepper
const PeopleStepper = ({ count, setCount }) => (
  <div className="flex items-center space-x-2">
    <label className="text-gray-700 font-medium">Servings:</label>
    <Button variant="outline" className="h-8 w-8 p-0" onClick={() => setCount(c => Math.max(1, c - 1))}>-</Button>
    <span className="text-lg font-bold w-6 text-center">{count}</span>
    <Button variant="outline" className="h-8 w-8 p-0" onClick={() => setCount(c => c + 1)}>+</Button>
  </div>
);

// Glass Morphic Header
const TopNav = ({ activeTab, setActiveTab, customMealCount }) => (
  <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/70 shadow-lg border-b border-white/50 print:hidden">
    <div className="container mx-auto px-4 py-3 flex justify-between items-center">
      <div className="flex items-center space-x-3">
        <UtensilsIcon className="w-6 h-6 text-indigo-600"/>
        <h1 className="text-xl font-extrabold text-gray-900 tracking-tight">
          MealFlow <span className="text-indigo-600">2025</span>
        </h1>
      </div>
      
      {/* Tab Navigation */}
      <div className="flex space-x-2">
        <Button variant={activeTab === 'calendar' ? 'default' : 'ghost'} onClick={() => setActiveTab('calendar')} className="px-3 py-2 text-sm">
          <CalendarIcon className="w-4 h-4 mr-1"/> Plan
        </Button>
        <Button variant={activeTab === 'grocery' ? 'default' : 'ghost'} onClick={() => setActiveTab('grocery')} className="px-3 py-2 text-sm">
          <ListIcon className="w-4 h-4 mr-1"/> Grocery
        </Button>
        <Button variant={activeTab === 'expenses' ? 'default' : 'ghost'} onClick={() => setActiveTab('expenses')} className="px-3 py-2 text-sm">
          <DollarSignIcon className="w-4 h-4 mr-1"/> Budget
        </Button>
      </div>

      {/* Status Display (Simplified to local status) */}
      <div className="text-xs text-gray-500 truncate max-w-[150px] sm:max-w-[200px]">
          <span className='font-semibold italic text-emerald-600'>Local Mode Active ({MOCK_MEALS.length + customMealCount} Meals)</span>
      </div>
    </div>
  </header>
);

// Calendar Day Cell
const DayCell = ({ dayPlan, onClick, isLocked }) => {
  const dayName = new Date(dayPlan.date).toLocaleDateString('default', { weekday: 'short' });
  const dayNum = new Date(dayPlan.date).getDate();

  return (
    <div className="border border-gray-100 rounded-2xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-[1.01] bg-white print:shadow-none print:border-gray-300 print:rounded-lg">
      <div className={`text-center py-2 text-sm font-semibold border-b ${dayName === 'Sun' ? 'text-rose-600' : 'text-gray-800'} print:text-base`}>
        {dayName} {dayNum}
        {/* NEW: Lock indicator for the whole day (if any meal is locked) */}
        {isLocked && <LockIcon className="w-3 h-3 inline ml-1 text-indigo-500"/>}
      </div>
      
      {['breakfast', 'lunch', 'dinner'].map((type, index) => {
        const meal = dayPlan[type];
        const mealColorClass = MEAL_TYPE_COLORS[meal.id === 'skipped' ? 'skipped' : type];
        const isSkipped = meal.id === 'skipped';
        const isEmpty = meal.id === 'empty';

        return (
          <div 
            key={index} 
            onClick={() => onClick({ date: dayPlan.date, meal, type })}
            className={`p-1.5 text-xs font-medium cursor-pointer transition-colors duration-200 border-t border-gray-100 last:rounded-b-2xl 
                       ${mealColorClass} hover:bg-opacity-80 print:p-1 print:text-[10px] print:font-normal print:h-8 print:overflow-hidden print:border-t-0`}
          >
            <span className="capitalize text-[10px] text-gray-500 print:hidden">{type.slice(0, 1)}: </span>
            <span className={`font-semibold truncate ${isSkipped || isEmpty ? 'italic text-gray-500' : 'text-gray-800'} print:text-gray-900`}>
              {meal.name}
            </span>
            {/* Display lock icon on the individual meal */}
            {meal.isLocked && <LockIcon className="w-3 h-3 inline ml-1 text-indigo-500"/>}
          </div>
        );
      })}
    </div>
  );
};

// Swap/Detail Drawer (Mocked as a side modal)
const SwapDrawer = ({ isOpen, onClose, selectedMeal, mealDetail, onRemoveMeal, onSwapMeal, onLockMeal, allMeals, selectedStyles, selectedDiets, peopleCount, onManualEntry }) => {
  if (!isOpen || !selectedMeal) return null;

  const styleInfo = MEAL_STYLES.find(s => s.key === mealDetail.style[0]) || MEAL_STYLES[0];
  const isSkipped = mealDetail.id === 'skipped';
  const isEmpty = mealDetail.id === 'empty';
  const isLocked = mealDetail.isLocked;
  
  // Logic to find similar meals for swapping
  const getSwapOptions = useCallback(() => {
    if (isSkipped || isEmpty) return [];
    
    // Filter the entire meal list by the current meal's type, style, and general diet filters
    const baseStyle = mealDetail.style[0];
    const type = mealDetail.type;

    let swapPool = allMeals.filter(meal => 
      meal.type === type && 
      meal.style.includes(baseStyle) && 
      meal.id !== mealDetail.id
    );
    
    // Apply user-defined diets/allergies to the swap pool
    swapPool = filterMeals(swapPool, selectedStyles, selectedDiets);
    
    // Shuffle the pool and take the top 3
    const shuffled = swapPool.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 3);
  }, [allMeals, mealDetail, isSkipped, isEmpty, selectedStyles, selectedDiets]);

  const swapOptions = useMemo(() => getSwapOptions(), [getSwapOptions]);


  return (
    <div 
      className={`fixed inset-0 z-50 transition-all duration-500 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
    >
      <div className="absolute inset-0 bg-black/50" onClick={onClose}></div>
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-white shadow-2xl p-6 overflow-y-auto rounded-l-3xl">
        <div className="flex justify-between items-start mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Meal Details</h2>
          <Button variant="ghost" onClick={onClose} className="p-1 rounded-full text-gray-500 hover:text-gray-900">
            <XIcon className="w-6 h-6" />
          </Button>
        </div>

        <p className="text-sm font-medium text-gray-500 mb-1">{selectedMeal.type.toUpperCase()} on {new Date(selectedMeal.date).toLocaleDateString()}</p>
        <h3 className="text-3xl font-extrabold mb-4">{mealDetail.name}</h3>
        
        {!isSkipped && !isEmpty && (
          <span className={`px-3 py-1 text-sm rounded-full font-semibold ${styleInfo.color} mb-4 inline-block`}>
            {styleInfo.label}
          </span>
        )}
        
        {(isSkipped || isEmpty) ? (
          <div className="text-center p-8 bg-gray-100 rounded-xl my-6">
            <Trash2Icon className="w-8 h-8 text-gray-500 mx-auto mb-2"/>
            <p className="text-gray-700 font-semibold">{isSkipped ? 'This meal has been manually skipped.' : 'No available meals matched your filters.'}</p>
            
            <div className='mt-4 space-y-3'>
              <Button 
                onClick={() => onSwapMeal(selectedMeal.date, selectedMeal.type, null)} 
                className="w-full py-3 flex items-center justify-center"
              >
                <RotateCcwIcon className="w-4 h-4 mr-2"/> Find a Replacement
              </Button>
              
              {/* NEW FEATURE: Manual Entry Button for Empty Slots */}
              <Button 
                variant="outline"
                onClick={() => onManualEntry(selectedMeal.date, selectedMeal.type)}
                className="w-full py-3 flex items-center justify-center"
              >
                <Edit3Icon className="w-4 h-4 mr-2"/> Enter Manually
              </Button>
            </div>
          </div>
        ) : (
          <div className="bg-gray-50 p-4 rounded-xl mb-6">
            <h4 className="font-bold text-lg text-gray-700 mb-2">Ingredients (for {peopleCount} servings)</h4>
            <ul className="text-sm space-y-1">
              {mealDetail.ingredients.map((ing, i) => (
                <li key={i} className="flex justify-between border-b border-gray-100 py-1">
                  <span className="text-gray-600">{ing.name}</span>
                  <span className="font-semibold text-gray-800">
                    {convertToShoppingUnit(ing.qty * peopleCount / 2, ing.unit, 'metric')} {/* Display metric units in detail view */}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* NEW: Swap Options */}
        {!(isSkipped || isEmpty) && swapOptions.length > 0 && (
          <div className="mb-6 space-y-2 border-t pt-4">
            <h4 className="font-bold text-lg text-gray-700">Quick Swap Alternatives</h4>
            {swapOptions.map((swap, i) => (
              <Button 
                key={i}
                variant="outline"
                className="w-full py-3 justify-start px-3"
                onClick={() => onSwapMeal(selectedMeal.date, selectedMeal.type, swap)}
                disabled={isLocked}
              >
                <RotateCcwIcon className="w-4 h-4 mr-2 text-indigo-500"/>
                <span className="truncate">{swap.name}</span>
              </Button>
            ))}
          </div>
        )}

        <div className="space-y-3 border-t pt-4">
          <Button 
            variant={isLocked ? 'destructive' : 'outline'} 
            className="w-full py-3"
            onClick={() => onLockMeal(selectedMeal.date, selectedMeal.type, mealDetail)}
            disabled={isSkipped || isEmpty}
          >
            <LockIcon className="w-4 h-4 mr-2"/> {isLocked ? 'Unlock Meal' : 'Lock Meal in Place'}
          </Button>
          
          <Button 
            variant="destructive" 
            className="w-full py-3 flex items-center justify-center"
            onClick={() => onRemoveMeal(selectedMeal.date, selectedMeal.type)}
            disabled={isSkipped || isEmpty || isLocked}
          >
            <Trash2Icon className="w-4 h-4 mr-2"/> Remove Meal
          </Button>
        </div>
      </div>
    </div>
  );
};

// New Meal Dialog Component
const NewMealDialog = ({ isOpen, onClose, onSave, defaultMealType = 'dinner', dateToUpdate = null, onPlanUpdate = null }) => {
    const [name, setName] = useState('');
    const [type, setType] = useState(defaultMealType);
    const [styles, setStyles] = useState(['balanced']);
    const [ingredientsText, setIngredientsText] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
      // Set default type if provided (used for manual entry from calendar)
      setType(defaultMealType);
    }, [defaultMealType]);

    const handleStyleToggle = (styleKey) => {
        setStyles(prev => 
            prev.includes(styleKey) ? prev.filter(s => s !== styleKey) : [...prev, styleKey]
        );
    };

    const handleSave = () => {
        setError('');
        if (!name || styles.length === 0 || !ingredientsText) {
            setError('Please fill in Name, select at least one Style, and provide Ingredients.');
            return;
        }

        const ingredients = parseIngredients(ingredientsText);
        if (ingredients.length === 0) {
            setError('Could not parse ingredients. Use format: Name:QtyUnit:Category:EstPrice; (e.g., Chicken:150g:Protein:0.04)');
            return;
        }

        const newMeal = {
            id: `custom-${Date.now()}`, 
            name,
            type: type,
            style: styles,
            tags: [], 
            ingredients,
            isCustom: true
        };

        if (dateToUpdate && onPlanUpdate) {
          // If we are updating a specific day (manual entry from calendar)
          onPlanUpdate(dateToUpdate, type, newMeal);
        } else {
          // Otherwise, save it to the master list of custom meals
          onSave(newMeal);
        }
        onClose();
    };
    
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 transition-opacity duration-300 print:hidden">
            <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-lg p-8 transform transition-transform duration-300 scale-100">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">
                      {dateToUpdate ? `Manual Entry for ${dateToUpdate}` : 'Add New Custom Meal'}
                    </h2>
                    <Button variant="ghost" onClick={onClose} className="p-1 rounded-full"><XIcon className="w-6 h-6 text-gray-500"/></Button>
                </div>
                
                <div className="space-y-4">
                    <input 
                        type="text" 
                        placeholder="Meal Name (e.g., Grandma's Meatloaf)"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500"
                    />

                    <select 
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                        // Disable type change if we are updating a specific cell
                        disabled={!!dateToUpdate} 
                    >
                        <option value="breakfast">Breakfast</option>
                        <option value="lunch">Lunch</option>
                        <option value="dinner">Dinner</option>
                    </select>

                    <div>
                        <h4 className="font-semibold text-gray-700 mb-2">Meal Style(s)</h4>
                        <div className="flex flex-wrap">
                            {MEAL_STYLES.map(style => (
                                <MealStyleChip
                                    key={style.key}
                                    styleKey={style.key}
                                    label={style.label}
                                    isSelected={styles.includes(style.key)}
                                    onClick={handleStyleToggle}
                                />
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold text-gray-700 mb-2">Ingredients (per 2 servings)</h4>
                        <textarea 
                            rows="3"
                            placeholder="Format: Name:QtyUnit:Category:EstPrice; E.g., Chicken:150g:Protein:0.04; Olive Oil:10ml:Pantry:0.005"
                            value={ingredientsText}
                            onChange={(e) => setIngredientsText(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500"
                        />
                        {error && <p className="text-rose-500 text-sm mt-1">{error}</p>}
                    </div>
                </div>

                <div className="mt-6 flex justify-end">
                    <Button onClick={handleSave} className="px-6 py-3">Save Meal</Button>
                </div>
            </div>
        </div>
    );
};

// NEW: Filter Error Dialog (REMOVED) - Component is retained as a placeholder but logic is removed.

// --- Main Application Component ---
const App = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 0, 1));
  const [plan, setPlan] = useState(null);
  const [selectedStyles, setSelectedStyles] = useState(['balanced', 'healthy']);
  
  // FIX: Explicitly initialize selectedDiets to prevent accidental persistent truthy values
  const [selectedDiets, setSelectedDiets] = useState(DIET_TOGGLES.reduce((acc, toggle) => ({ ...acc, [toggle.key]: false }), {}));
  
  const [peopleCount, setPeopleCount] = useState(2);
  const [activeTab, setActiveTab] = useState('calendar');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showNewMealDialog, setShowNewMealDialog] = useState(false);
  
  // State for manual entry from calendar
  const [manualEntryContext, setManualEntryContext] = useState(null); 
  
  // States related to the removed error check
  const [unitSystem, setUnitSystem] = useState('metric'); // 'metric' or 'standard'

  // Local Meals State
  const [allMeals, setAllMeals] = useState(getLocalMeals()); 
  
  const [priceOverrides, setPriceOverrides] = useState({});
  // --- FIX HERE: Changed from { } literal to useState({}) ---
  const [lockedMeals, setLockedMeals] = useState({}); 
  
  // State for Budget and Expenses
  const [monthlyBudget, setMonthlyBudget] = useState(500);
  const [actualExpenses, setActualExpenses] = useState([]);

  // --- Effect 1: Initialize Local Storage and Load Data ---
  useEffect(() => {
    // 1. Load data from local storage
    const savedPlan = localStorage.getItem('mealPlan');
    if (savedPlan) setPlan(JSON.parse(savedPlan));
    
    const savedPriceOverrides = localStorage.getItem('priceOverrides');
    if (savedPriceOverrides) setPriceOverrides(JSON.parse(savedPriceOverrides));
    
    const savedLockedMeals = localStorage.getItem('lockedMeals');
    if (savedLockedMeals) setLockedMeals(JSON.parse(savedLockedMeals));
    
    const savedUnitSystem = localStorage.getItem('unitSystem');
    if (savedUnitSystem) setUnitSystem(savedUnitSystem);
    
    // Initial static expenses
    setActualExpenses([
      { week: 1, spent: 120, target: 125 },
      { week: 2, spent: 105, target: 125 },
      { week: 3, spent: 135, target: 125 },
      { week: 4, spent: 0, target: 125 },
    ]);

    // 2. Ensure initial meal list includes custom meals
    setAllMeals(getLocalMeals());
    
    // 3. Ensure diets are loaded from localStorage, merging with new default structure
    const savedDietsJson = localStorage.getItem('selectedDiets');
    if (savedDietsJson) {
        const savedDiets = JSON.parse(savedDietsJson);
        // Merge saved diets onto the default false structure
        setSelectedDiets(prevDefaults => ({ ...prevDefaults, ...savedDiets }));
    }

  }, []);

  // --- Local Write Function (Custom Meals) ---
  const handleAddCustomMeal = useCallback((newMeal) => {
    // Save to local storage and update component state
    const updatedMeals = saveCustomMealLocally(newMeal);
    setAllMeals(updatedMeals);
  }, []);


  // --- General Logic (Now purely local and instant) ---

  const handlePriceChange = (priceKey, newPrice) => {
    const newOverrides = {
        ...priceOverrides,
        [priceKey]: newPrice,
    };
    setPriceOverrides(newOverrides);
    localStorage.setItem('priceOverrides', JSON.stringify(newOverrides));
  };


  const handleStyleClick = (styleKey) => {
    setSelectedStyles(prev => 
      prev.includes(styleKey) ? prev.filter(s => s !== styleKey) : [...prev, styleKey]
    );
  };
  
  const handleDietToggle = (key) => {
    setSelectedDiets(prev => {
        const newDiets = { ...prev, [key]: !prev[key] };
        // Persist diets immediately
        localStorage.setItem('selectedDiets', JSON.stringify(newDiets));
        return newDiets;
    });
  };

  const handleGenerate = () => {
    if (selectedStyles.length === 0) {
      console.error("Please select at least one Meal Style.");
      return;
    }
    if (allMeals.length === 0) {
        console.error("No meals available to generate a plan. Check filters or custom meals.");
        return;
    }
    
    // --- Removed Filter Pre-Check ---
    // The generation logic will now proceed even if pools are empty, 
    // filling the calendar with 'No options available' placeholders instead of blocking.
    // --- End Removed Check ---


    setIsGenerating(true);
    setTimeout(() => { // Keep small delay for UX polish
      const newPlan = generateMonthPlan(currentDate, selectedStyles, selectedDiets, peopleCount, allMeals, lockedMeals); 
      setPlan(newPlan);
      localStorage.setItem('mealPlan', JSON.stringify(newPlan));
      setIsGenerating(false);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }, 500);
  };
  
  const handleMealClick = (detail) => {
    // Search master meal list (now allMeals from local state)
    const mealDetail = allMeals.find(m => m.id === detail.meal.id) || detail.meal;
    // Add isLocked status to the meal detail for the drawer
    const key = getMealKey(detail.date, detail.type);
    const isMealLocked = !!lockedMeals[key];
    
    setSelectedMeal({ 
        ...detail, 
        mealDetail: { ...mealDetail, isLocked: isMealLocked } 
    });
  };
  
  const closeDrawer = () => setSelectedMeal(null);

  // NEW FEATURE: Handle manual meal entry submission from the dialog
  const handleManualPlanUpdate = (date, type, newMeal) => {
    setPlan(prevPlan => {
      if (!prevPlan) return null;

      const updatedDays = prevPlan.days.map(day => {
        if (day.date === date) {
          return {
            ...day,
            [type]: newMeal,
          };
        }
        return day;
      });

      const updatedPlan = { ...prevPlan, days: updatedDays };
      localStorage.setItem('mealPlan', JSON.stringify(updatedPlan));
      return updatedPlan;
    });
    // Add custom meal to master list if it was created during manual entry
    if (newMeal.isCustom) {
      setAllMeals(prevMeals => [...prevMeals, newMeal]);
    }
    setManualEntryContext(null); // Clear context to close dialog
  };

  // NEW FEATURE: Functional Swap Meal
  const handleSwapMeal = (date, type, newMeal) => {
    // Check if the slot is locked before allowing a swap
    const key = getMealKey(date, type);
    if (lockedMeals[key]) {
        console.warn("Cannot swap: Meal slot is locked.");
        return;
    }
    
    // We need to re-run the filtering logic to find a valid replacement.
    const pool = filterMeals(allMeals.filter(m => m.type === type), selectedStyles, selectedDiets);
    let mealToUse = newMeal;

    if (!mealToUse) {
        // Find a random valid option that is not already in the plan history (though history isn't available here)
        if (pool.length > 0) {
            // Simple random replacement
            mealToUse = pool[Math.floor(Math.random() * pool.length)];
        } else {
            console.error("Could not find a valid meal to swap. Try relaxing filters.");
            return;
        }
    }


    setPlan(prevPlan => {
      if (!prevPlan) return null;

      const updatedDays = prevPlan.days.map(day => {
        if (day.date === date) {
          return {
            ...day,
            [type]: mealToUse,
          };
        }
        return day;
      });

      const updatedPlan = { ...prevPlan, days: updatedDays };
      localStorage.setItem('mealPlan', JSON.stringify(updatedPlan));
      return updatedPlan;
    });
    setSelectedMeal(null); // Close drawer after swap
  };
  
  // NEW FEATURE: Functional Lock/Unlock Meal
  const handleLockMeal = (date, type, meal) => {
    const key = getMealKey(date, type);
    
    setLockedMeals(prevLocks => {
        let newLocks = { ...prevLocks };
        
        if (prevLocks[key]) {
            // Unlock: remove from lockedMeals
            delete newLocks[key];
            console.log(`Unlocked meal: ${key}`);
        } else {
            // Lock: add to lockedMeals (store the actual meal object)
            newLocks[key] = { ...meal, isLocked: true }; 
            console.log(`Locked meal: ${key}`);
        }
        
        localStorage.setItem('lockedMeals', JSON.stringify(newLocks));
        return newLocks;
    });

    // Also update the displayed plan immediately to reflect the lock state
    setPlan(prevPlan => {
        if (!prevPlan) return null;
        const updatedDays = prevPlan.days.map(day => {
            if (day.date === date) {
                return {
                    ...day,
                    [type]: { ...day[type], isLocked: !lockedMeals[key] },
                };
            }
            return day;
        });
        return { ...prevPlan, days: updatedDays };
    });
    
    setSelectedMeal(null); // Close drawer after action
  };


  
  // Remove meal logic
  const handleRemoveMeal = (date, type) => {
    const key = getMealKey(date, type);
    // Check if the slot is locked before allowing removal
    if (lockedMeals[key]) {
        console.warn("Cannot remove: Meal slot is locked.");
        return;
    }

    setPlan(prevPlan => {
      if (!prevPlan) return null;

      const updatedDays = prevPlan.days.map(day => {
        if (day.date === date) {
          // Replace meal with a 'skipped' placeholder
          return {
            ...day,
            [type]: { 
                id: 'skipped', 
                name: 'Meal Skipped', 
                type: type, 
                style: ['budget'], 
                ingredients: [],
            },
          };
        }
        return day;
      });

      const updatedPlan = { ...prevPlan, days: updatedDays };
      localStorage.setItem('mealPlan', JSON.stringify(updatedPlan));
      return updatedPlan;
    });
    setSelectedMeal(null); // Close drawer after removal
  };

  // Month Navigation Handlers
  const handlePrevMonth = () => {
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
    setCurrentDate(newDate);
    setPlan(null); // Force re-generation
  };
  const handleNextMonth = () => {
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1);
    setCurrentDate(newDate);
    setPlan(null); // Force re-generation
  };

  // Print Handler
  const handlePrint = () => {
    window.print();
  };

  // NEW FEATURE: Manual Entry Handler (opens dialog in context)
  const handleManualEntry = (date, type) => {
    setSelectedMeal(null); // Close drawer first
    setManualEntryContext({ date, type });
    setShowNewMealDialog(true);
  };

  // Computed data
  const { totalEst, byCategory } = useMemo(() => buildGroceryList(plan, priceOverrides), [plan, priceOverrides]);
  const currentMonth = getMonthName(currentDate);

  const totalActual = actualExpenses.reduce((sum, exp) => sum + exp.spent, 0);
  const weeklyTarget = monthlyBudget / 4;
  const isOverBudget = totalActual > monthlyBudget;

  const customMealCount = allMeals.filter(m => m.isCustom).length;
  
  // Weekly cost calculation for Calendar View
  const weeklyCosts = useMemo(() => {
    if (!plan) return {};
    const costs = {};
    const days = plan.days;
    
    // Group days into weeks (assuming 7 days per week for 28 days)
    for (let i = 0; i < 4; i++) {
        const startDayIndex = i * 7;
        const weekDays = days.slice(startDayIndex, startDayIndex + 7);
        let weekCost = 0;

        weekDays.forEach(day => {
            ['breakfast', 'lunch', 'dinner'].forEach(type => {
                const meal = day[type];
                if (meal && meal.ingredients) {
                    meal.ingredients.forEach(item => {
                        const unitPrice = priceOverrides[`${item.name}-${item.category}`] !== undefined 
                            ? parseFloat(priceOverrides[`${item.name}-${item.category}`]) 
                            : (item.estPrice || 0);
                        const scaledQty = item.qty * peopleCount / 2;
                        weekCost += scaledQty * unitPrice;
                    });
                }
            });
        });
        costs[i + 1] = weekCost;
    }
    return costs;
  }, [plan, priceOverrides, peopleCount]);


  // Render Functions
  const renderCalendar = () => {
    if (!plan) return (
        <div className="text-center p-12 text-gray-500 italic">
            Click "Generate Monthly Plan" to create your 4-week meal schedule.
        </div>
    );
    
    const days = plan.days;
    const calendarElements = [];
    
    // Create rows of 7 days
    for (let i = 0; i < DAYS_IN_PLAN; i += 7) {
        const weekNumber = Math.floor(i / 7) + 1;
        const weekCost = weeklyCosts[weekNumber] || 0;
        
        // Check if any meal in this week is locked
        const isWeekLocked = days.slice(i, i + 7).some(day => 
            day.breakfast.isLocked || day.lunch.isLocked || day.dinner.isLocked
        );

        // Add Week Header (Recommendation 3)
        calendarElements.push(
            <div key={`week-header-${weekNumber}`} className="col-span-full mb-2 mt-4 print:hidden">
                <span className="bg-indigo-100 text-indigo-700 text-sm font-bold px-3 py-1 rounded-full shadow-md">
                    Week {weekNumber} Estimate: ${weekCost.toFixed(2)}
                </span>
            </div>
        );

        // Add 7 day cells
        const weekDays = days.slice(i, i + 7);
        weekDays.forEach(dayPlan => {
            const isDayLocked = dayPlan.breakfast.isLocked || dayPlan.lunch.isLocked || dayPlan.dinner.isLocked;
            calendarElements.push(
                <DayCell key={dayPlan.date} dayPlan={dayPlan} onClick={handleMealClick} isLocked={isDayLocked} />
            );
        });
    }

    return (
        <div id="monthly-calendar-print" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 p-4 print:p-0 print:gap-1">
            {calendarElements}
        </div>
    );
  };

  const renderGroceryList = () => (
    <div className="p-6">
      <h2 className="text-3xl font-extrabold text-gray-800 mb-6">Consolidated Grocery List</h2>
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 p-4 rounded-xl bg-indigo-50 border border-indigo-200 shadow-md">
        <div className="flex justify-between w-full sm:w-auto sm:space-x-8 mb-4 sm:mb-0">
            <p className="text-lg font-semibold text-indigo-700">Estimated Total Cost:</p>
            <span className="text-2xl font-extrabold text-indigo-800">${totalEst.toFixed(2)}</span>
        </div>
        
        {/* NEW: Unit Toggle */}
        <div className='flex items-center space-x-2'>
            <span className='text-sm text-indigo-600 font-semibold'>Units:</span>
            <Button 
                variant={unitSystem === 'metric' ? 'default' : 'outline'}
                className="px-3 py-1 text-xs h-8"
                onClick={() => { setUnitSystem('metric'); localStorage.setItem('unitSystem', 'metric'); }}
            >
                Metric (kg/L)
            </Button>
            <Button 
                variant={unitSystem === 'standard' ? 'default' : 'outline'}
                className="px-3 py-1 text-xs h-8"
                onClick={() => { setUnitSystem('standard'); localStorage.setItem('unitSystem', 'standard'); }}
            >
                Standard (g/ml)
            </Button>
        </div>
      </div>

      <div className="space-y-8">
        {Object.keys(byCategory).map(category => (
          <div key={category} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
            <h3 className="text-xl font-bold text-gray-700 mb-4 border-b pb-2">{category}</h3>
            <ul className="space-y-3">
              {byCategory[category].map((item, index) => (
                <li key={index} className="flex justify-between items-center text-gray-800 border-b border-gray-100 pb-2">
                  <div className="flex items-center space-x-3">
                    <input type="checkbox" className="h-5 w-5 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500 transition duration-150"/>
                    <span className="font-medium">{item.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {/* DISPLAY CONVERTED UNIT (Recommendation 2) */}
                    <span className="font-semibold text-sm w-24 text-right">
                        {convertToShoppingUnit(item.totalQty, item.unit, unitSystem)}
                    </span>
                    <span className="text-gray-400">@</span>
                    {/* Editable Price Input */}
                    <input
                        type="number"
                        step="0.01"
                        value={item.estPrice}
                        onChange={(e) => handlePriceChange(item.priceKey, e.target.value)}
                        className="w-16 p-1 text-sm border border-gray-300 rounded-lg text-right focus:ring-indigo-500"
                        placeholder="Price"
                    />
                    <span className="font-bold w-12 text-right">
                        ${((item.totalQty * item.estPrice) || 0).toFixed(2)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      
      <div className="mt-8 flex justify-end space-x-4">
        <Button variant="outline" className="px-6 py-3">Export CSV</Button>
        <Button className="px-6 py-3" onClick={handlePrint}>Print List</Button>
      </div>
    </div>
  );

  const renderExpenses = () => (
    <div className="p-6">
      <h2 className="text-3xl font-extrabold text-gray-800 mb-6">Expenses & Budget Tracking</h2>
      
      <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 mb-6">
        <h3 className="text-xl font-bold text-gray-700 mb-4">Monthly Budget</h3>
        <div className="flex items-center space-x-4">
          <label className="text-gray-500">Target:</label>
          <input 
            type="number" 
            value={monthlyBudget} 
            onChange={(e) => setMonthlyBudget(Number(e.target.value))}
            className="w-32 p-2 border border-gray-300 rounded-xl font-semibold text-lg focus:ring-indigo-500 focus:border-indigo-500"
          />
          <span className="text-3xl font-extrabold text-indigo-700">${monthlyBudget.toFixed(2)}</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-indigo-600 text-white p-5 rounded-2xl shadow-xl">
          <p className="text-sm font-medium opacity-80">Total Target</p>
          <p className="text-3xl font-bold">${monthlyBudget.toFixed(2)}</p>
        </div>
        <div className="bg-emerald-600 text-white p-5 rounded-2xl shadow-xl">
          <p className="text-sm font-medium opacity-80">Total Actual</p>
          <p className="text-3xl font-bold">${totalActual.toFixed(2)}</p>
        </div>
        <div className={`p-5 rounded-2xl shadow-xl ${isOverBudget ? 'bg-rose-600' : 'bg-green-600'} text-white`}>
          <p className="text-sm font-medium opacity-80">Status</p>
          <p className="text-3xl font-bold">{isOverBudget ? 'OVER BUDGET' : 'UNDER BUDGET'}</p>
        </div>
      </div>

      <h3 className="text-xl font-bold text-gray-700 mb-4">Weekly Spending Breakdown</h3>
      <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
        {/* Mock Recharts Bar Chart - replaced with styled Divs */}
        <div className="flex justify-between items-end h-40 pt-4">
          {actualExpenses.map((exp) => (
            <div key={exp.week} className="flex flex-col items-center w-1/5 h-full">
              <div 
                className={`w-full rounded-t-lg transition-all duration-500 ${exp.spent > exp.target ? 'bg-rose-500' : 'bg-indigo-500'}`}
                style={{ height: `${Math.min(100, (exp.spent / weeklyTarget) * 100)}%` }}
              ></div>
              <p className="text-xs mt-2 font-semibold text-gray-600">W{exp.week}</p>
              <p className="text-xs text-gray-400">${exp.spent}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans antialiased">
      <TopNav activeTab={activeTab} setActiveTab={setActiveTab} customMealCount={customMealCount} />

      {/* Confetti Mock */}
      {showConfetti && (
        <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center text-4xl" style={{ opacity: 0.8 }}>
          🎉 PLAN GENERATED! 🚀
        </div>
      )}

      <main className="container mx-auto px-4 py-8">
        
        {activeTab === 'calendar' && (
          <div className="space-y-8">
            {/* Generator Panel (Card) */}
            <div className="bg-white p-6 sm:p-8 rounded-[2rem] shadow-2xl border border-gray-100/50 print:hidden">
              <div className="flex justify-between items-center mb-6">
                
                {/* Month Selector */}
                <div className="flex items-center space-x-3">
                    <Button variant="ghost" className="p-2 h-8 w-8" onClick={handlePrevMonth}><ChevronLeftIcon className="w-5 h-5"/></Button>
                    <h2 className="text-3xl font-extrabold text-gray-900 w-40 text-center">
                        {currentMonth} <span className='text-xl'>{getYear(currentDate)}</span>
                    </h2>
                    <Button variant="ghost" className="p-2 h-8 w-8" onClick={handleNextMonth}><ChevronRightIcon className="w-5 h-5"/></Button>
                </div>

                <Button 
                  onClick={handleGenerate} 
                  disabled={isGenerating}
                  className="px-6 py-3 text-lg"
                >
                  {isGenerating ? (
                    <span className="flex items-center">
                      <SettingsIcon className="w-5 h-5 mr-2 animate-spin"/> Generating...
                    </span>
                  ) : 'Generate Monthly Plan'}
                </Button>
              </div>

              <div className="border-t border-gray-100 pt-6 space-y-6">
                {/* Presets */}
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-3">Meal Style Presets (Select 1+)</h3>
                  <div className="flex flex-wrap">
                    {MEAL_STYLES.map(style => (
                      <MealStyleChip
                        key={style.key}
                        styleKey={style.key}
                        label={style.label}
                        isSelected={selectedStyles.includes(style.key)}
                        onClick={handleStyleClick}
                      />
                    ))}
                  </div>
                </div>

                {/* Toggles & Servings */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 pt-6">
                  <div className="flex flex-wrap gap-2">
                    {DIET_TOGGLES.map(diet => (
                      <DietAllergyToggle
                        key={diet.key}
                        label={diet.label}
                        isSelected={selectedDiets[diet.key]}
                        onToggle={() => handleDietToggle(diet.key)}
                      />
                    ))}
                  </div>
                  <PeopleStepper count={peopleCount} setCount={setPeopleCount} />
                  
                  {/* NEW: Add Meal Button */}
                  <Button 
                    variant="outline" 
                    className="px-4 py-2 flex items-center" 
                    onClick={() => setShowNewMealDialog(true)}
                  >
                    <PlusIcon className="w-4 h-4 mr-1"/> Add Custom Meal ({customMealCount})
                  </Button>
                </div>
              </div>
            </div>

            {/* Calendar View */}
            <div className="p-4 rounded-[2rem] bg-white shadow-2xl border border-gray-100/50 print:p-0 print:shadow-none print:border-none">
              <div className='flex justify-between items-center mb-4 print:hidden'>
                <h3 className="text-2xl font-bold text-gray-800 mb-0 border-b pb-0">Monthly Calendar View</h3>
                <Button onClick={handlePrint} variant="outline" className="px-4 py-2 flex items-center">
                    <PrinterIcon className="w-4 h-4 mr-2"/> Print Plan
                </Button>
              </div>
              
              <h3 className="hidden text-3xl font-extrabold text-gray-900 mb-4 print:block">
                  {currentMonth} {getYear(currentDate)} Meal Plan
              </h3>
              
              {renderCalendar()}
            </div>
          </div>
        )}
        
        {activeTab === 'grocery' && plan && renderGroceryList()}
        {activeTab === 'expenses' && plan && renderExpenses()}
        
        {(!plan && activeTab !== 'calendar') && (
          <div className="text-center p-12 text-gray-500 italic bg-white rounded-2xl shadow-lg mt-8">
            Please generate a meal plan first on the Plan tab.
          </div>
        )}
      </main>
      
      {/* Meal Swap Drawer */}
      <SwapDrawer 
        isOpen={!!selectedMeal} 
        onClose={closeDrawer} 
        selectedMeal={selectedMeal}
        mealDetail={selectedMeal?.mealDetail}
        onRemoveMeal={handleRemoveMeal} 
        onSwapMeal={handleSwapMeal} 
        onLockMeal={handleLockMeal} // Passed the new lock function
        allMeals={allMeals}
        selectedStyles={selectedStyles}
        selectedDiets={selectedDiets}
        peopleCount={peopleCount}
        onManualEntry={handleManualEntry}
      />
      
      {/* New Meal Dialog (used for adding master recipes AND manual calendar entry) */}
      <NewMealDialog
        isOpen={showNewMealDialog || (manualEntryContext !== null)}
        onClose={() => { 
          setShowNewMealDialog(false); 
          setManualEntryContext(null);
        }}
        onSave={handleAddCustomMeal}
        defaultMealType={manualEntryContext?.type || 'dinner'}
        dateToUpdate={manualEntryContext?.date}
        onPlanUpdate={handleManualPlanUpdate}
      />
      
    </div>
  );
};

// --- React Mounting Logic (STRICT FIX for persistent environment) ---

const container = document.getElementById('root');
const ROOT_GLOBAL_KEY = '__mealplanner_react_root__';

if (container && window.ReactDOM) {
  let root = window[ROOT_GLOBAL_KEY];
  
  if (!root) {
    try {
      // Create the root only if the global flag is undefined
      root = window.ReactDOM.createRoot(container);
      window[ROOT_GLOBAL_KEY] = root; // Store it globally
      
      // OPTIONAL: Attach the root to the container element itself as a secondary check
      container[ROOT_GLOBAL_KEY] = root;
      
      console.log("React root created and stored globally.");
    } catch (e) {
      console.error("Error creating React root:", e);
      root = null;
    }
  }

  if (root) {
    // Render or update the application using the stored root
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
    console.log("App rendered/updated successfully.");
  }
} else {
  console.error("The required root element with ID 'root' was not found or window.ReactDOM is unavailable.");
}

export default App;
