// import userModel from "../models/userModels.js";

// export const getUserData = async (req, res) => {
//     try {
//         const { userId } = req.params; // ✅ Get userId from URL params

//         const user = await userModel.findById(userId);

//         if (!user) {
//             return res.status(404).json({ success: false, message: 'User not found' });
//         }

//         res.status(200).json({
//             success: true,
//             userData: {
//                 name: user.name,
//                 isAccountVerified: user.isAccountVerified
//             }
//         });
//     } catch (error) {
//         console.error("Error in getUserData:", error);
//         res.status(500).json({ success: false, message: 'Internal Server Error' });
//     }
// };
import userModel from '../models/userModels.js';

export const getUserData = async (req, res) => {
  try {
    const userId = req.user.id; // ✅ Using req.user from middleware

    const user = await userModel.findById(userId);

    if (!user) {
      return res.json({ success: false, message: 'User not found' });
    }

    return res.json({
      success: true,
      userData: {
        name: user.name,
        isAccountVerified: user.isAccountVerified
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
