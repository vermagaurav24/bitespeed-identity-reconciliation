// import type { Request, Response } from "express";

// const identifyController = (req: Request, res: Response) => {
//   res.json({
//     message: "Identify API working"
//   });
// };

// export default identifyController;

import type { Request, Response } from "express";
import identifyService from "../services/identifyService.js";

const identifyController = async (req: Request, res: Response) => {
  try {
    const { email, phoneNumber } = req.body;

    const result = await identifyService(email, phoneNumber);

    res.status(200).json(result);
  } catch (error) {
    console.error("Error in identifyController:", error);
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export default identifyController;