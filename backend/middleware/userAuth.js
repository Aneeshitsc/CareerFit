// import jwt from "jsonwebtoken";

// const userAuth = async (req, res, next)=>{
//     const {token} = req.cookies;

//     if(!token){
//         return res.json({success: false, message: 'Not Authorized.Login Again'})
//     }

//     try {

//         const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);

//         if(tokenDeecode.id){
//             req.body.userId = tokenDecode.id
//         }else{
//             return res.json({success: false, message: 'Not Authorized.Login Again'});
//         }

//         next();
        

//     } catch (error) {
//         res.json({success: false, message: error.messsage});
//     }
// }

// export default userAuth;

// import jwt from "jsonwebtoken";

// const userAuth = async (req, res, next) => {
//     const { token } = req.cookies;

//     if (!token) {
//         return res.json({ success: false, message: 'Not Authorized. Login Again' });
//     }

//     try {
//         const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);

//         if (tokenDecode.id) {
//             req.body.userId = tokenDecode.id;
//         } else {
//             return res.json({ success: false, message: 'Not Authorized. Login Again' });
//         }

//         next();
//     } catch (error) {
//         res.json({ success: false, message: error.message });
//     }
// };

// export default userAuth;
import jwt from 'jsonwebtoken';

const userAuth = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Store user info here, NOT in req.body
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Invalid Token' });
  }
};

export default userAuth;
