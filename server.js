// import cluster from "cluster";
// import os from "os";
// import process from "process";

// const totalCpus = os.availableParallelism();

// if (cluster.isPrimary) {
//   console.log(`Primary ${process.pid} is running`);
//   // Fork workers.
//   for (let i = 0; i < totalCpus; i++) {
//     cluster.fork();
//   }

//   cluster.on("exit", (worker, code, signal) => {
//     console.log(
//       `worker ${worker.process.pid} died (code=${code}, signal=${signal})`,
//     );
//   });
// } else {
//   (async () => {
//     try {
        
//         console.log(`Worker ${process.pid} ready`);
//     } catch (err) {
//         console.error("Worker failed to start:", err);
//         process.exit(1);
//     }
// })();
// }


import appInitiate from "./app.js";

await appInitiate(process);
