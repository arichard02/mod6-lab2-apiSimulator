// // https://javascript.info/custom-errors
// // Custom Error Classes
// class NetworkError extends Error {
//   constructor(message) {
//     super(message);
//     this.name = "NetworkError";
//   }
// }


// class DataError extends Error {
//   constructor(message) {
//     super(message);
//     this.name = "DataError";
//   }
// }


// /// Fetch product catalog
// function fetchProductCatalog() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (Math.random() < 0.8) {
//         resolve([
//           { id: 1, name: "Laptop", price: 1200 },
//           { id: 2, name: "Headphones", price: 200 },
//           { id: 3, name: "Cellphone", price: 800 },
//         ]);
//       } else {
//         reject(new NetworkError("Failed to fetch product catalog"));
//       }
//     }, 1000);
//   });
// }

// // Fetch product reviews
// function fetchProductReviews(productId) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (Math.random() < 0.8) {
//         resolve([
//           { productId, review: "Great Product" },
//           { productId, review: "Not worth the money" },
//         ]);
//       } else {
//         reject(
//           new NetworkError(
//             `Failed to fetch reviews from product ID ${productId}`
//           )
//         );
//       }
//     }, 1500);
//   });
// }


// // Fetch sales report
// function fetchSalesReport() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (Math.random() < 0.8) {
//         resolve({
//           totalSales: 100,
//           unitsSold: 5,
//           averagePrice: 20.99,
//         });
//       } else {
//         reject(new NetworkError("Failed to fetch sales report"));
//       }
//     }, 1000);
//   });
// }

// // export functions and classes
// module.exports = {
//   fetchProductCatalog,
//   fetchProductReviews,
//   fetchSalesReport,
//   NetworkError,
//   DataError,
// };

//Create Custom Error Classes
//   export class NetworkError extends Error {
//   constructor(message = “Network connection error”) {
//     super(message);
//     this.name = “NetworkError”;
//   }
// }
// export class DataError extends Error {
//   constructor(message = “Invalid or missing data”) {
//     super(message);
//     this.name = “DataError”;
//   }
// }


// Custom Error Classes
export class NetworkError extends Error {
  constructor(message = "Network Connection Error") {
    super(message);
    this.name = "NetworkError";
  }
}


export class DataError extends Error {
  constructor(message = "Invalid or missing data") {
    super(message);
    this.name = "DataError";
  }
}
// Fetch Product Catalog
 export function fetchProductCatalog() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.8) {
        resolve([
          { id: 1, name: "Laptop", price: 1200, reviews: [] },
          { id: 2, name: "Headphones", price: 200, reviews: [] },
          { id: 3, name: "cellphone", price: 800, reviews: [] },
        ]);
      } else {
        reject(new NetworkError("Failed to fetch product catalog"));
      }
    }, 1000);
  });
}

// Fetch Product Reviews
export function fetchProductReviews(productId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.8) {
        // let productReviwes = { productId: 1234 };
        resolve([
          {reviewer: "Sally", rating: 3, comment: "Needs Improvment"},
         {reviewer: "John", rating: 1, comment: "Terrible Product"},
         {reviewer: "Nancy", rating: 5, comment: "Excellent Product"},
        ]);
       } else {
        reject(new DataError(`Failed to fetch reviews for product ID ${productId} `));
      }
    }, 1500);
  });
}

// Fetch Sales Report
 export function fetchSalesReport() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.8) {
        resolve({ totalSales: 100, unitsSold: 5, averagePrice: 20 });
      } else {
        reject(new NetworkError("Failed to fetch sales report"));
      }
    }, 1000);
  });
}

