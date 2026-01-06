// // // // // import mongoose from "mongoose";

// // // // // const connectDB = async ()=>{

// // // // //     mongoose.connection.on('connected',()=>console.log("Database Connected ✅"));

// // // // //     await mongoose.connect(`${process.env.MONGODB_URL}/RAJM`);
// // // // // };

// // // // // export default connectDB;

// import mongoose from "mongoose";

// const connectDB = async () => {
//   try {
//     mongoose.connection.on("connected", () => {
//       console.log("✅ MongoDB Connected Successfully");
//     });

//     await mongoose.connect(process.env.MONGODB_URL, {
//       useNewUrlParser: true,
//       // useUnifiedTopology: true,
//     });
//   } catch (error) {
//     console.error("❌ MongoDB Connection Error:", error.message);
//     process.exit(1);
//   }
// };

// export default connectDB;
// // // import mongoose from "mongoose";
// // // import dotenv from "dotenv";
// // // dotenv.config();

// // // const connectDB = async () => {
// // //   try {
// // //     // Runtime event listeners
// // //     mongoose.connection.on("connected", () => {
// // //       console.log("✅ MongoDB Connected Successfully");
// // //     });

// // //     mongoose.connection.on("error", (err) => {
// // //       console.error("❌ MongoDB Runtime Error:", err.message);
// // //     });

// // //     mongoose.connection.on("disconnected", () => {
// // //       console.warn("⚠️ MongoDB Disconnected. Retrying...");
// // //     });

// // //     // Initial connection
// // //     await mongoose.connect(process.env.MONGODB_URL, {
// // //       useNewUrlParser: true,
// // //       useUnifiedTopology: true,
// // //     });

// // //   } catch (error) {
// // //     console.error("❌ MongoDB Initial Connection Error:", error.message);

// // //     // Retry connection after 5 seconds instead of exiting
// // //     setTimeout(connectDB, 5000);
// // //   }
// // // };

// // // export default connectDB;
// // import mongoose from "mongoose";
// // import dotenv from "dotenv";
// // dotenv.config();

// // const connectDB = async () => {
// //   try {
// //     // Runtime events
// //     mongoose.connection.on("connected", () => {
// //       console.log("✅ MongoDB Connected Successfully");
// //     });

// //     mongoose.connection.on("error", (err) => {
// //       console.error("❌ MongoDB Runtime Error:", err.message);
// //     });

// //     mongoose.connection.on("disconnected", () => {
// //       console.warn("⚠️ MongoDB Disconnected. Retrying...");
// //     });

// //     // Initial connection
// //     await mongoose.connect(process.env.MONGODB_URL);

// //   } catch (error) {
// //     console.error("❌ MongoDB Initial Connection Error:", error.message);

// //     // Retry after 5 seconds instead of exiting
// //     setTimeout(connectDB, 5000);
// //   }
// // };

// // export default connectDB;
// // import mongoose from "mongoose";
// // import dotenv from "dotenv";
// // dotenv.config();

// // const connectDB = async () => {
// //   try {
// //     // Runtime events
// //     mongoose.connection.on("connected", () => {
// //       console.log("✅ MongoDB Connected Successfully");
// //     });

// //     mongoose.connection.on("error", (err) => {
// //       console.error("❌ MongoDB Runtime Error:", err.message);
// //     });

// //     mongoose.connection.on("disconnected", () => {
// //       console.warn("⚠️ MongoDB Disconnected. Retrying...");
// //     });

// //     // Initial connection
// //     await mongoose.connect(process.env.MONGODB_URL);

// //   } catch (error) {
// //     console.error("❌ MongoDB Initial Connection Error:", error.message);
// //     setTimeout(connectDB, 5000); // Retry after 5 seconds
// //   }
// // };

// // export default connectDB;
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
  try {
    // Runtime events
    mongoose.connection.on("connected", () => {
      console.log("✅ MongoDB Connected Successfully");
    });

    mongoose.connection.on("error", (err) => {
      console.error("❌ MongoDB Runtime Error:", err.message);
    });

    mongoose.connection.on("disconnected", () => {
      console.warn("⚠️ MongoDB Disconnected. Retrying...");
    });

    // Initial connection
    await mongoose.connect(process.env.MONGODB_URL, {
      useNewUrlParser: true, // still recommended
      // useUnifiedTopology is deprecated in Mongoose v6+, no need to include
    });

  } catch (error) {
    console.error("❌ MongoDB Initial Connection Error:", error.message);

    // Retry after 5 seconds instead of crashing
    setTimeout(connectDB, 5000);
  }
};

export default connectDB;
