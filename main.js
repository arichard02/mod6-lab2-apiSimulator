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
