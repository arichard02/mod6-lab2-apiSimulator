// // Import functions from apiSimulator.js

// const { fetchProductCatalog, fetchProductReviews, fetchSalesReport } = require("./apiSimulator");

// // Function runs all API calls
// function apiCalls() {
//   console.log("Index.js is running...");

//   // Fetch product catalog
//   fetchProductCatalog()
//     .then(async (products) => {
//       console.log("Fetched products:", products);

//       // Fetch reviews for each product sequentially
//       for (const product of products) {
//         try {
//           const reviews = await fetchProductReviews(product.id);
//           console.log(`Reviews for ${product.name}:`, reviews);
//         } catch (error) {
//           console.error(
//             `Error fetching reviews for ${product.name}:`,
//             error.message,
//           );
//         }
//       }

//       // Fetch sales report
//       return fetchSalesReport();
//     })
//     .then((salesReport) => {
//       console.log("Fetched sales report:", salesReport);
//     })
//     .catch((error) => {
//       console.error("An error occurred:", error.message);
//     })
//     .finally(() => {
//       console.log("All API calls have been attempted.");
//     });
// }

// // function call
// apiCalls();

import {
  fetchProductCatalog,
  fetchProductReviews,
  fetchSalesReport,
  DataError,
  NetworkError,
} from "./apiSimulator.js";

fetchProductCatalog()
  .then((products) => {
    console.log("Product details:", products);

    // Fetch reviews for each product an attach to product
    const reviewPromises = products.map((product) =>
      fetchProductReviews(product.id).then((reviews) => {
        product.reviews = reviews;
        return product;
      }),
    );

    // Wait for all reviews to finish
    return Promise.all(reviewPromises);
    //return new promise
  })

  .then((productsWithReviews) => {
    productsWithReviews.forEach(product => {
       console.log(`\nProduct: ${product.name} (ID: ${product.id}, Price: $${product.price})`);
    console.log("Reviews:");
    product.reviews.forEach(review => {
      console.log(`- ${review.reviewer}: Rating ${review.rating}, Comment: ${review.comment}`);
     });
  });

    // console.log("Products and Reviews:", JSON.stringify(productsWithReviews, null, 2));

    // Fetch Sale Report
    return fetchSalesReport();
  })
  .then((salesReport) => {
    console.log("Sales Report:", salesReport);
  })
  //handleing errors
  .catch((error) => {
    if (error instanceof DataError) {
      console.error("Data Error:", error.message);
    } else if (error instanceof NetworkError) {
      console.error("Network Error:", error.message);
    } else {
      console.error("Unknown Error:", error);
    }
  })
  .finally(() => {
    console.log("All API calls  attempted");
  });
