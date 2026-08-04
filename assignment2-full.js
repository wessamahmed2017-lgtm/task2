/* ================================================================
   JAVASCRIPT ASSIGNMENT - MINI PROJECTS & CODING PROBLEMS
   ================================================================ */

/* ============================================================
   PROJECT 1: ONLINE STORE ORDER PROCESSING SYSTEM
   ============================================================ */

/**
 * Processes a list of orders one by one and returns a summary.
 *
 * Rules:
 * - Skip an order if status is "cancelled"/"invalid" OR stock is unavailable.
 * - Process an order (add amount to revenue, count as successful) only if
 *   status is "valid" AND stock is available.
 * - Stop completely if 3 skipped orders happen in a row,
 *   OR if stock failures (stockAvailable === false) reach 3 in total.
 *
 * @param {Array<{id: number, status: string, stockAvailable: boolean, amount: number}>} orders
 * @returns {{totalRevenue: number, successfulOrders: number, processedOrders: number, stopMessage: string|null}}
 */
function processOrders(orders) {
  let totalRevenue = 0;
  let successfulOrders = 0;
  let processedOrders = 0; // total orders examined before stopping (skipped + successful)
  let consecutiveSkips = 0;
  let stockFailures = 0;
  let stopMessage = null;

  for (let i = 0; i < orders.length; i++) {
    const order = orders[i];
    processedOrders++;

    const hasBadStatus = order.status === "cancelled" || order.status === "invalid";
    const isOutOfStock = order.stockAvailable === false;
    const shouldSkip = hasBadStatus || isOutOfStock;

    if (shouldSkip) {
      consecutiveSkips++;
      if (isOutOfStock) stockFailures++;

      console.log(
        `Order #${order.id} skipped (status: ${order.status}, stockAvailable: ${order.stockAvailable})`
      );

      const tooManyConsecutiveSkips = consecutiveSkips >= 3;
      const tooManyStockFailures = stockFailures >= 3;

      if (tooManyConsecutiveSkips || tooManyStockFailures) {
        stopMessage = "System stopped due to critical failure";
        break;
      }

      continue; // move to next order
    }

    // Order is valid and in stock -> process it
    consecutiveSkips = 0; // reset streak since this order succeeded
    totalRevenue += order.amount;
    successfulOrders++;
    console.log(`Order #${order.id} processed successfully (amount: ${order.amount})`);
  }

  return { totalRevenue, successfulOrders, processedOrders, stopMessage };
}

function printOrderSummary(orders) {
  console.log("========== ORDER PROCESSING SUMMARY ==========");
  const result = processOrders(orders);

  console.log(`Total Revenue:      ${result.totalRevenue}`);
  console.log(`Successful Orders:  ${result.successfulOrders}`);
  console.log(`Processed Orders:   ${result.processedOrders}`);

  if (result.stopMessage) {
    console.log(`⚠️  ${result.stopMessage}`);
  }
  console.log("===============================================\n");
}

// ---------- Test Runs ----------

// 1. Normal flow: mix of valid, cancelled, and invalid orders, no early stop
printOrderSummary([
  { id: 1, status: "valid", stockAvailable: true, amount: 100 },
  { id: 2, status: "cancelled", stockAvailable: true, amount: 50 },
  { id: 3, status: "valid", stockAvailable: true, amount: 200 },
  { id: 4, status: "invalid", stockAvailable: true, amount: 30 },
  { id: 5, status: "valid", stockAvailable: true, amount: 150 },
]);

// 2. Stop due to 3 consecutive skips in a row
printOrderSummary([
  { id: 1, status: "valid", stockAvailable: true, amount: 100 },
  { id: 2, status: "cancelled", stockAvailable: true, amount: 40 },
  { id: 3, status: "invalid", stockAvailable: true, amount: 60 },
  { id: 4, status: "valid", stockAvailable: false, amount: 70 }, // 3rd skip in a row -> stop
  { id: 5, status: "valid", stockAvailable: true, amount: 500 }, // never reached
]);

// 3. Stop due to 3 total stock failures (not necessarily consecutive)
printOrderSummary([
  { id: 1, status: "valid", stockAvailable: false, amount: 100 }, // stock failure #1
  { id: 2, status: "valid", stockAvailable: true, amount: 80 },   // resets consecutive streak
  { id: 3, status: "valid", stockAvailable: false, amount: 120 }, // stock failure #2
  { id: 4, status: "valid", stockAvailable: true, amount: 90 },   // resets consecutive streak
  { id: 5, status: "valid", stockAvailable: false, amount: 60 },  // stock failure #3 -> stop
  { id: 6, status: "valid", stockAvailable: true, amount: 999 },  // never reached
]);


/* ============================================================
   CODING PROBLEM 1: CHECK IF ARRAY IS SORTED
   (Ascending order — non-decreasing, using loops only)
   ============================================================ */

/**
 * Checks whether an array of numbers is sorted in ascending order.
 * An array with 0 or 1 elements is considered sorted.
 *
 * @param {number[]} arr
 * @returns {boolean}
 */
function isArraySorted(arr) {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[i - 1]) {
      return false;
    }
  }
  return true;
}

// ---------- Test Runs ----------
console.log(isArraySorted([1, 2, 3, 4, 5]));   // true
console.log(isArraySorted([5, 3, 8, 1]));      // false
console.log(isArraySorted([1, 1, 2, 2, 3]));   // true (equal values allowed)
console.log(isArraySorted([]));                // true
console.log(isArraySorted([10]));              // true
console.log(isArraySorted([10, 9]));            // false


/* ============================================================
   CODING PROBLEM 2: RETURN NUMBERS GREATER THAN A VALUE
   (Using loops only)
   ============================================================ */

/**
 * Returns a new array containing only the numbers from `arr`
 * that are strictly greater than `value`.
 *
 * @param {number[]} arr
 * @param {number} value
 * @returns {number[]}
 */
function getNumbersGreaterThan(arr, value) {
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > value) {
      result.push(arr[i]);
    }
  }

  return result;
}

// ---------- Test Runs ----------
console.log(getNumbersGreaterThan([1, 5, 10, 3, 8], 5));  // [10, 8]
console.log(getNumbersGreaterThan([1, 2, 3], 10));        // []
console.log(getNumbersGreaterThan([], 5));                // []
console.log(getNumbersGreaterThan([-5, 0, 5, 10], -1));   // [0, 5, 10]
console.log(getNumbersGreaterThan([7, 7, 7], 7));         // [] (strictly greater, not equal)


