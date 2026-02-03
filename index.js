// const {
//     fetchProductCatalog,
//     fetchProductReviews,
//     fetchSalesReport,
// } =  required ("./apiSimulator");

// function apiCalls() {
//     // product catalog
//    fetchProductCatalog()
//     .then((products) => {
//     console.log("Fetched products: ",  products);

//     //   product reviews
//         return fetchProductReviews(
//             product[0].id);
//     })
//     .then((reviews) => {
//         console.log("Fetched reviews", reviews);

//     // sales report
//     return fetchSalesReport();
//     })

//        .then((salesReport) => {

//        }
//     )
//     )
//     })
// }

// apiCalls();;

// Import functions from apiSimulator.js

const { fetchProductCatalog, fetchProductReviews, fetchSalesReport } = require("./apiSimulator");

// Function runs all API calls
function apiCalls() {
  console.log("Index.js is running...");

  // Fetch product catalog
  fetchProductCatalog()
    .then(async (products) => {
      console.log("Fetched products:", products);

      // Fetch reviews for each product sequentially
      for (const product of products) {
        try {
          const reviews = await fetchProductReviews(product.id);
          console.log(`Reviews for ${product.name}:`, reviews);
        } catch (error) {
          console.error(
            `Error fetching reviews for ${product.name}:`,
            error.message,
          );
        }
      }

      // Fetch sales report
      return fetchSalesReport();
    })
    .then((salesReport) => {
      console.log("Fetched sales report:", salesReport);
    })
    .catch((error) => {
      console.error("An error occurred:", error.message);
    })
    .finally(() => {
      console.log("All API calls have been attempted.");
    });
}

// function call
apiCalls();
