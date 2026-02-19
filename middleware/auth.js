
const User =require('../models/userModel.js')

const isLogin = async (req, res, next) => {
  try {
    if (!req.session.user_id) {
      return res.redirect('/login');
    }

    const user = await User.findById(req.session.user_id);
    
    if (!user) {
      req.session.destroy(() => {
        return res.redirect('/login'); 
      });
    } else {
      res.set("Cache-Control", "no-store");
      next();
    }
  } catch (error) {
    console.log(error.message);
    res.redirect('/login');
  }
};



const isLogout = async (req, res, next) => {
  try {
    if (req.session.user_id) {
      return res.redirect('/users/home');
    }

    res.set("Cache-Control", "no-store");
    next();
  } catch (error) {
    console.log(error.message);
  }
};

module.exports = {
  isLogin,
  isLogout,
};
