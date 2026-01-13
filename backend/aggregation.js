db.orders.aggregate([
  {
    // Step 1: Filter orders where quantity sold is greater than 5
    $match: {
      quantity: { $gt: 5 }
    }
  },
  {
    // Step 2: Group by category and calculate total revenue
    $group: {
      _id: "$category",
      totalRevenue: {
        $sum: {
          $multiply: ["$price", "$quantity"]
        }
      }
    }
  }
]);
