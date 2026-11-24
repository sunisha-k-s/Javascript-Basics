const unavailableFinancialDetail = null;
let pendingExpense;

const users = [
  {
    userId: 101,
    name: "Anu",
    monthlyIncome: 50000,
    savingsGoal: 15000,
    expenses: [
      { expenseId: "A101", category: "Rent", amount: 12000, paymentMode: "UPI" },
      { expenseId: "A102", category: "Food", amount: 5000, paymentMode: "UPI" },
      { expenseId: "A103", category: "Transportation", amount: 3000, paymentMode: "Cash" },
      { expenseId: "A104", category: "Shopping", amount: 8000, paymentMode: "Debit Card" },
    ],
  },
  {
    userId: 102,
    name: "Rahul",
    monthlyIncome: 40000,
    savingsGoal: 10000,
    expenses: [
      { expenseId: "R101", category: "Rent", amount: 10000, paymentMode: "UPI" },
      { expenseId: "R102", category: "Food", amount: 6000, paymentMode: "Cash" },
      { expenseId: "R103", category: "Entertainment", amount: 5000, paymentMode: "Credit Card" },
      { expenseId: "R104", category: "Transportation", amount: 3000, paymentMode: "UPI" },
    ],
  },
  {
    userId: 103,
    name: "Meera",
    monthlyIncome: 60000,
    savingsGoal: 20000,
    expenses: [
      { expenseId: "M101", category: "Rent", amount: 15000, paymentMode: "UPI" },
      { expenseId: "M102", category: "Food", amount: 7000, paymentMode: "UPI" },
      { expenseId: "M103", category: "Healthcare", amount: 4000, paymentMode: "Debit Card" },
      { expenseId: "M104", category: "Shopping", amount: 9000, paymentMode: "Credit Card" },
    ],
  },
  {
    userId: 104,
    name: "Arun",
    monthlyIncome: 35000,
    savingsGoal: 12000,
    expenses: [
      { expenseId: "AR101", category: "Rent", amount: 10000, paymentMode: "UPI" },
      { expenseId: "AR102", category: "Food", amount: 5000, paymentMode: "Cash" },
      { expenseId: "AR103", category: "Shopping", amount: 8000, paymentMode: "Credit Card" },
      { expenseId: "AR104", category: "Entertainment", amount: 4000, paymentMode: "UPI" },
    ],
  },
  {
    userId: 105,
    name: "Neha",
    monthlyIncome: 75000,
    savingsGoal: 25000,
    expenses: [
      { expenseId: "N101", category: "Rent", amount: 18000, paymentMode: "UPI" },
      { expenseId: "N102", category: "Food", amount: 8000, paymentMode: "UPI" },
      { expenseId: "N103", category: "Transportation", amount: 4000, paymentMode: "Cash" },
      { expenseId: "N104", category: "Shopping", amount: 10000, paymentMode: "Debit Card" },
    ],
  },
];

function formatCurrency(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function displayExpenses(user) {
  console.log(`\nExpenses for ${user.name}:`);
  if (user.expenses.length === 0) {
    console.log("  No expenses recorded.");
    return;
  }

  for (const expense of user.expenses) {
    console.log(
      `  ${expense.expenseId} | ${expense.category} | ${formatCurrency(expense.amount)} | ${expense.paymentMode}`,
    );
  }
}

function calculateTotalExpenses(user) {
  return user.expenses.reduce((total, expense) => total + expense.amount, 0);
}

function calculateSavings(user) {
  return user.monthlyIncome - calculateTotalExpenses(user);
}

function checkSavingsGoal(user) {
  const savings = calculateSavings(user);
  user.savingsGoalAchieved = savings >= user.savingsGoal;

  if (savings < 0) {
    return "Overspending Alert";
  }

  return user.savingsGoalAchieved
    ? "Savings Goal Achieved"
    : "Savings Goal Not Achieved";
}

function findHighestExpenseCategory(user) {
  const categoryTotals = new Map();

  for (const expense of user.expenses) {
    categoryTotals.set(
      expense.category,
      (categoryTotals.get(expense.category) || 0) + expense.amount,
    );
  }

  let highestCategory = "None";
  let highestAmount = 0;
  for (const [category, amount] of categoryTotals) {
    if (amount > highestAmount) {
      highestCategory = category;
      highestAmount = amount;
    }
  }
  return highestCategory;
}

function identifyHighSpendingUsers() {
  console.log("\nHigh-Spending Users (expenses over 70% of income):");
  const highSpendingUsers = users.filter((user) => {
    const expensePercentage = (calculateTotalExpenses(user) / user.monthlyIncome) * 100;
    if (expensePercentage > 70) {
      console.log(`  ${user.name}: ${expensePercentage.toFixed(1)}% of income`);
      return true;
    }
    return false;
  });

  if (highSpendingUsers.length === 0) {
    console.log("  No users exceed the 70% spending threshold.");
  }
}

function filterExpensesByCategory(user, category) {
  const matchingExpenses = user.expenses.filter(
    (expense) => expense.category.toLowerCase() === category.toLowerCase(),
  );

  console.log(`\n${category} expenses for ${user.name}:`);
  if (matchingExpenses.length === 0) {
    console.log("  No expenses found in this category.");
    return 0;
  }

  const total = matchingExpenses.reduce((sum, expense) => {
    console.log(`  ${expense.expenseId}: ${formatCurrency(expense.amount)}`);
    return sum + expense.amount;
  }, 0);
  console.log(`  Category total: ${formatCurrency(total)}`);
  return total;
}

function generateFinancialReport() {
  console.log("PERSONAL FINANCE – MONTHLY FINANCIAL REPORT");

  for (const user of users) {
    const totalExpenses = calculateTotalExpenses(user);
    const savings = calculateSavings(user);
    const expensePercentage = user.monthlyIncome === 0
      ? 0
      : (totalExpenses / user.monthlyIncome) * 100;
    const savingsGoalStatus = checkSavingsGoal(user);
    const highestExpenseCategory = findHighestExpenseCategory(user);

    console.log(`\nUser ID: ${user.userId} | Name: ${user.name}`);
    console.log(`Monthly Income: ${formatCurrency(user.monthlyIncome)}`);
    console.log(`Total Expenses: ${formatCurrency(totalExpenses)}`);
    console.log(`Remaining Savings: ${formatCurrency(savings)}`);
    console.log(`Expense Percentage: ${expensePercentage.toFixed(1)}%`);
    console.log(`Savings Goal Status: ${savingsGoalStatus}`);
    console.log(
      `Savings Goal: ${formatCurrency(user.savingsGoal)} | Actual Savings: ${formatCurrency(savings)}`,
    );
    console.log(`Highest Expense Category: ${highestExpenseCategory}`);
  }
}


console.log(`Optional financial detail: ${unavailableFinancialDetail}`);
console.log(`Pending expense value: ${pendingExpense}`);

for (const user of users) {
  displayExpenses(user);
  console.log(`Total expenses for ${user.name}: ${formatCurrency(calculateTotalExpenses(user))}`);
}

generateFinancialReport();
identifyHighSpendingUsers();
filterExpensesByCategory(users[0], "Food");
